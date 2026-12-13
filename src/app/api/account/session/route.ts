import {NextRequest} from "next/server";
import {isObject,readJson,reply,sameOrigin} from "@/lib/campus-cloud";
import {
 DUMMY_PASSWORD_HASH,hashPassword,hashRecoveryCode,hashToken,normalizeEmail,
 newRecoveryCode,passwordProblem,recoveryCodeMatches,validEmail,verifyPassword,
} from "@/lib/campus-auth-core";
import {createUser,findUserByEmail,revokeAllSessions,revokeSession,updateCredentials,type CampusUser} from "@/lib/campus-data";
import {dbErrorCode} from "@/lib/campus-db";
import {
 clearSessionCookie,clientIp,configured,currentUser,noteFailure,overLimit,
 sessionToken,setSessionCookie,startSession,
} from "@/lib/campus-session";
export const dynamic="force-dynamic";

async function signedIn(user:CampusUser,extra:Record<string,unknown>={}){
 const {token,expiresAt}=await startSession(user.id);
 const response=reply({token:"",refreshToken:"",expiresIn:Math.floor((expiresAt.getTime()-Date.now())/1000),user,...extra});
 setSessionCookie(response,token,expiresAt);
 return response;
}
function limits(kind:string,email:string,ip:string){
 return [
  {kind:kind+"-email",subject:email,max:kind==="login"?10:5,windowMinutes:kind==="login"?15:60},
  {kind:kind+"-ip",subject:ip,max:kind==="login"?30:20,windowMinutes:kind==="login"?15:60},
 ];
}

export async function GET(request:NextRequest){
 if(!configured())return reply({configured:false},503);
 try{
  const user=await currentUser(request);
  return reply({configured:true,user:user?{id:user.id,email:user.email,createdAt:user.createdAt,mustChangePassword:user.mustChangePassword===true}:null});
 }catch{return reply({error:"Account service unavailable."},502);}
}

export async function POST(request:NextRequest){
 if(!configured())return reply({error:"Accounts are not configured yet."},503);
 if(!sameOrigin(request))return reply({error:"Invalid request origin."},403);
 let body:unknown;
 try{body=await readJson(request,8192);}catch{return reply({error:"Invalid request."},400);}
 if(!isObject(body)||typeof body.action!=="string")return reply({error:"Invalid request."},400);
 const action=body.action;
 const ip=clientIp(request);
 try{
  if(action==="logout"){
   const token=sessionToken(request);
   if(token)await revokeSession(hashToken(token)).catch(()=>{});
   const response=reply({ok:true});
   clearSessionCookie(response);
   return response;
  }
  if(action==="resume"||action==="refresh"){
   const user=await currentUser(request);
   if(!user)return reply({error:"Sign in again."},401);
   return reply({token:"",refreshToken:"",expiresIn:Math.max(1,Math.floor((user.expiresAt.getTime()-Date.now())/1000)),user:{id:user.id,email:user.email,createdAt:user.createdAt,mustChangePassword:user.mustChangePassword===true}});
  }
  if(action==="change"){
   const user=await currentUser(request);
   if(!user)return reply({error:"Sign in again."},401);
   const {currentPassword,password}=body;
   if(typeof currentPassword!=="string"||typeof password!=="string")return reply({error:"Enter your current and new password."},400);
   const problem=passwordProblem(user.email,password);
   if(problem)return reply({error:problem},400);
   const record=await findUserByEmail(user.email);
   if(!record||!await verifyPassword(currentPassword,record.passwordHash)){
    await noteFailure(limits("login",user.email,ip));
    return reply({error:"Current password is not correct."},401);
   }
   const recoveryCode=newRecoveryCode();
   await updateCredentials(user.id,await hashPassword(password),hashRecoveryCode(recoveryCode));
   const token=sessionToken(request);
   await revokeAllSessions(user.id,token?hashToken(token):undefined);
   const response=reply({ok:true,recoveryCode});
   const session=await startSession(user.id);
   if(token)await revokeSession(hashToken(token)).catch(()=>{});
   setSessionCookie(response,session.token,session.expiresAt);
   return response;
  }
  const email=typeof body.email==="string"?normalizeEmail(body.email):"";
  const password=typeof body.password==="string"?body.password:"";
  if(!validEmail(email))return reply({error:"Enter a valid email address."},400);

  if(action==="signup"){
   const problem=passwordProblem(email,password);
   if(problem)return reply({error:problem},400);
   const attemptLimits=limits("signup",email,ip);
   if(await overLimit(attemptLimits))return reply({error:"Too many attempts. Wait a while, then try again."},429);
   const recoveryCode=newRecoveryCode();
   try{
    const user=await createUser(email,await hashPassword(password),hashRecoveryCode(recoveryCode));
    return signedIn(user,{recoveryCode});
   }catch(e){
    await noteFailure(attemptLimits);
    if(dbErrorCode(e)==="23505")return reply({error:"That email is already registered. Try signing in, or use Forgot password with your recovery code."},409);
    throw e;
   }
  }
  if(action==="login"){
   if(!password||password.length>128)return reply({error:"Unable to sign in. Check your email and password."},401);
   const attemptLimits=limits("login",email,ip);
   if(await overLimit(attemptLimits))return reply({error:"Too many attempts. Wait a few minutes, then try again."},429);
   const record=await findUserByEmail(email);
   const ok=await verifyPassword(password,record?.passwordHash??DUMMY_PASSWORD_HASH);
   if(!record||!ok){
    await noteFailure(attemptLimits);
    return reply({error:"Unable to sign in. Check your email and password."},401);
   }
   return signedIn({id:record.id,email:record.email,createdAt:record.createdAt,mustChangePassword:record.mustChangePassword===true});
  }
  if(action==="recover"){
   const code=typeof body.recoveryCode==="string"?body.recoveryCode:"";
   const problem=passwordProblem(email,password);
   if(problem)return reply({error:problem},400);
   if(!code||code.length>64)return reply({error:"That email or recovery code is not correct."},401);
   const attemptLimits=limits("recover",email,ip);
   if(await overLimit(attemptLimits))return reply({error:"Too many attempts. Wait a while, then try again."},429);
   const record=await findUserByEmail(email);
   if(!record||!recoveryCodeMatches(code,record.recoveryHash)){
    await noteFailure(attemptLimits);
    return reply({error:"That email or recovery code is not correct."},401);
   }
   const recoveryCode=newRecoveryCode();
   await updateCredentials(record.id,await hashPassword(password),hashRecoveryCode(recoveryCode));
   await revokeAllSessions(record.id);
   return signedIn({id:record.id,email:record.email,createdAt:record.createdAt,mustChangePassword:false},{recoveryCode});
  }
  return reply({error:"Invalid request."},400);
 }catch(e){
  console.error("Campus account request failed",{action,code:dbErrorCode(e)});
  return reply({error:"Account service unavailable. Try again later."},502);
 }
}
