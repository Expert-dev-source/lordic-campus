import {createHash,randomBytes,scrypt,timingSafeEqual} from "node:crypto";
export {RECOVERY_CODE_FIX_AT,registeredBeforeRecoveryFix} from "./recovery-cohort";

const N=32768,R=8,P=1,KEY=64;
function derive(secret:string,salt:Buffer,n=N,r=R,p=P):Promise<Buffer>{
 return new Promise((resolve,reject)=>scrypt(secret,salt,KEY,{N:n,r,p,maxmem:128*1024*1024},(e,k)=>e?reject(e):resolve(k)));
}
export async function hashPassword(password:string):Promise<string>{
 const salt=randomBytes(16);
 const key=await derive(password,salt);
 return ["scrypt",N,R,P,salt.toString("base64url"),key.toString("base64url")].join("$");
}
export async function verifyPassword(password:string,stored:string):Promise<boolean>{
 const parts=stored.split("$");
 if(parts.length!==6||parts[0]!=="scrypt")return false;
 const n=Number(parts[1]),r=Number(parts[2]),p=Number(parts[3]);
 if(![n,r,p].every(Number.isSafeInteger)||n<16384||n>131072||(n&(n-1))!==0||r<1||r>16||p<1||p>4)return false;
 let salt:Buffer,expected:Buffer;
 try{salt=Buffer.from(parts[4],"base64url");expected=Buffer.from(parts[5],"base64url");}catch{return false;}
 if(salt.length<16||expected.length!==KEY)return false;
 const actual=await derive(password,salt,n,r,p);
 return timingSafeEqual(actual,expected);
}
export const DUMMY_PASSWORD_HASH="scrypt$32768$8$1$XsXJ8k8zmq9587lw6_gqmQ$zs-wcFrDe7vj61yCsNWQeffvwpjHHO_TjiulK4eFUPltH9Alh7utSJIMNcMvnmWAT5u0AjwWhp9ucJNpWg0n8g";
export function normalizeEmail(email:string){return email.trim().toLowerCase();}
export function validEmail(email:string){return email.length<=254&&/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);}
const COMMON=new Set(["password123","password1234","1234567890","qwertyuiop","letmein123","iloveyou12","admin12345","welcome123","football12","baseball12"]);
export function passwordProblem(email:string,password:string):string|null{
 if(password.length<10||password.length>128)return "Use a password of 10 to 128 characters. A short phrase you can remember works well.";
 const lower=password.toLowerCase();
 if(COMMON.has(lower)||lower===normalizeEmail(email)||lower===normalizeEmail(email).split("@")[0])return "That password is too easy to guess. Use a short phrase you can remember.";
 return null;
}
export function newSessionToken(){return randomBytes(32).toString("base64url");}
export function hashToken(token:string){return createHash("sha256").update("campus-session:"+token).digest("hex");}
const ALPHABET="ABCDEFGHJKMNPQRSTUVWXYZ23456789";
export function newRecoveryCode(){
 const bytes=randomBytes(20);
 const chars=[...bytes].map(b=>ALPHABET[b%ALPHABET.length]).join("");
 return chars.replace(/(.{4})(?=.)/g,"$1-");
}
export function normalizeRecoveryCode(code:string){return code.toUpperCase().replace(/[^A-Z0-9]/g,"");}
export function hashRecoveryCode(code:string){return createHash("sha256").update("campus-recovery:"+normalizeRecoveryCode(code)).digest("hex");}
export function recoveryCodeMatches(code:string,storedHash:string){
 const actual=Buffer.from(hashRecoveryCode(code),"hex");
 let expected:Buffer;
 try{expected=Buffer.from(storedHash,"hex");}catch{return false;}
 return expected.length===actual.length&&timingSafeEqual(actual,expected);
}
export function attemptSubject(value:string){return createHash("sha256").update("campus-attempt:"+value).digest("hex");}

export function newTemporaryPassword(){
 const bytes=randomBytes(16);
 const chars=[...bytes].map(b=>ALPHABET[b%ALPHABET.length]).join("");
 return chars.replace(/(.{4})(?=.)/g,"$1-");
}
