import {isObject,readJson,reply,sameOrigin} from "@/lib/campus-cloud";
import {hashPassword,hashRecoveryCode,newRecoveryCode,newTemporaryPassword,normalizeEmail,validEmail} from "@/lib/campus-auth-core";
import {findUserByEmail,isOperator,operatorCall,operatorResetCredentials,revokeAllSessions} from "@/lib/campus-data";
import {dbErrorCode} from "@/lib/campus-db";
import {clientIp,configured,noteFailure,overLimit,requireUser} from "@/lib/campus-session";
export const dynamic="force-dynamic";
async function call(req:Request,fn:string,payload:Record<string,unknown>={}){
 if(!configured())return reply({error:"Cloud service unavailable."},503);
 try{
  const user=await requireUser(req);if(!user)return reply({error:"Sign in again."},401);
  return reply({data:await operatorCall(user.id,fn,payload)});
 }catch(e){
  const code=dbErrorCode(e);
  return reply({error:code==="42501"?"Access denied.":code==="P0001"?"Daily report limit reached.":"Operation failed."},code==="42501"?403:code==="P0001"?429:400);
 }
}
// Operator-only account recovery for students locked out with no recovery
// code, including the 13 Dec 2026 pre-fix cohort whose code was never shown.
// Issues a one-time temporary password and a fresh recovery code, revokes
// every session, and forces a password change at next sign-in.
async function resetPassword(req:Request,emailValue:unknown){
 if(!configured())return reply({error:"Cloud service unavailable."},503);
 try{
  const operator=await requireUser(req);
  if(!operator)return reply({error:"Sign in again."},401);
  if(!await isOperator(operator.id))return reply({error:"Access denied."},403);
  const email=typeof emailValue==="string"?normalizeEmail(emailValue):"";
  if(!validEmail(email))return reply({error:"Enter the student's valid email address."},400);
  const limits=[
   {kind:"operator-reset-operator",subject:operator.id,max:10,windowMinutes:60},
   {kind:"operator-reset-ip",subject:clientIp(req),max:20,windowMinutes:60},
  ];
  if(await overLimit(limits))return reply({error:"Too many resets. Wait a while, then try again."},429);
  const target=await findUserByEmail(email);
  if(!target)return reply({error:"No account uses that email address."},404);
  const temporaryPassword=newTemporaryPassword();
  const recoveryCode=newRecoveryCode();
  const done=await operatorResetCredentials(operator.id,target.id,await hashPassword(temporaryPassword),hashRecoveryCode(recoveryCode));
  if(!done)return reply({error:"No account uses that email address."},404);
  await revokeAllSessions(target.id);
  await noteFailure(limits);
  return reply({data:{email:target.email,temporaryPassword,recoveryCode}});
 }catch(e){
  console.error("Campus operator reset failed",{code:dbErrorCode(e)});
  return reply({error:"Reset failed. Try again later."},502);
 }
}
export async function GET(req:Request){return call(req,"campus_operator_overview");}
export async function POST(req:Request){
 if(!sameOrigin(req))return reply({error:"Invalid origin."},403);
 let b:unknown;try{b=await readJson(req,12000);}catch{return reply({error:"Invalid request."},400);}
 if(!isObject(b))return reply({error:"Invalid request."},400);
 if(b.action==="reset-password")return resetPassword(req,b.email);
 if(b.action==="report"&&typeof b.location==="string"&&b.location.length<=200&&typeof b.description==="string"&&b.description.trim().length>0&&b.description.length<=2000)return call(req,"campus_submit_content_report",{location:b.location,description:b.description});
 if(b.action==="resolve"&&(b.kind==="content"||b.kind==="peer")&&typeof b.id==="string"&&/^[0-9a-f-]{36}$/i.test(b.id))return call(req,"campus_operator_resolve",{report_kind:b.kind,report_id:b.id});
 return reply({error:"Invalid action."},400);
}
