import "server-only";
import {SESSION_COOKIE} from "./access-policy";
import {attemptSubject,hashToken,newSessionToken} from "./campus-auth-core";
import {createSession,recentAttempts,recordAttempt,sessionUser,type CampusUser} from "./campus-data";
import {dbConfigured} from "./campus-db";

export const SESSION_DAYS=30;
export function configured(){return dbConfigured();}
export function sessionToken(request:Request):string|null{
 const cookie=request.headers.get("cookie")?.split(";").map(v=>v.trim()).find(v=>v.startsWith(SESSION_COOKIE+"="))?.slice(SESSION_COOKIE.length+1);
 if(!cookie||!/^[A-Za-z0-9_-]{40,64}$/.test(cookie))return null;
 try{return decodeURIComponent(cookie);}catch{return null;}
}
export async function currentUser(request:Request):Promise<(CampusUser&{expiresAt:Date})|null>{
 const token=sessionToken(request);
 if(!token)return null;
 return sessionUser(hashToken(token));
}
export async function requireUser(request:Request):Promise<CampusUser|null>{
 const user=await currentUser(request);
 if(!user)return null;
 const expected=request.headers.get("x-campus-user");
 if(expected&&expected!==user.id)return null;
 return user;
}
export async function startSession(userId:string){
 const token=newSessionToken();
 const expiresAt=new Date(Date.now()+SESSION_DAYS*86400000);
 await createSession(userId,hashToken(token),expiresAt);
 return {token,expiresAt};
}
export function setSessionCookie(response:{cookies:{set:(name:string,value:string,options:Record<string,unknown>)=>void}},token:string,expiresAt:Date){
 response.cookies.set(SESSION_COOKIE,token,{
  httpOnly:true,secure:process.env.NODE_ENV==="production",sameSite:"lax",path:"/",
  maxAge:Math.max(1,Math.floor((expiresAt.getTime()-Date.now())/1000)),
 });
}
export function clearSessionCookie(response:{cookies:{set:(name:string,value:string,options:Record<string,unknown>)=>void}}){
 response.cookies.set(SESSION_COOKIE,"",{httpOnly:true,secure:process.env.NODE_ENV==="production",sameSite:"lax",path:"/",maxAge:0});
}
export function clientIp(request:Request){
 const forwarded=request.headers.get("x-forwarded-for")?.split(",")[0]?.trim();
 return forwarded||request.headers.get("x-real-ip")||"unknown";
}
type Limit={kind:string;subject:string;max:number;windowMinutes:number};
export async function overLimit(limits:Limit[]):Promise<boolean>{
 for(const limit of limits){
  if(await recentAttempts(limit.kind,attemptSubject(limit.subject),limit.windowMinutes)>=limit.max)return true;
 }
 return false;
}
export async function noteFailure(limits:Pick<Limit,"kind"|"subject">[]){
 for(const limit of limits)await recordAttempt(limit.kind,attemptSubject(limit.subject)).catch(()=>{});
}
