import {isObject,readJson,reply,sameOrigin} from "@/lib/campus-cloud";
import {deleteBackup,getBackup,putBackup} from "@/lib/campus-data";
import {configured,requireUser} from "@/lib/campus-session";
import {validateWorkspace} from "@/lib/workspace-validation";
export const dynamic="force-dynamic";
export async function GET(req:Request){
 if(!configured())return reply({error:"Cloud is not configured."},503);
 try{
  const user=await requireUser(req);if(!user)return reply({error:"Sign in again."},401);
  return reply({backup:await getBackup(user.id)});
 }catch{return reply({error:"Cloud service unavailable."},502);}
}
export async function PUT(req:Request){
 if(!configured())return reply({error:"Cloud is not configured."},503);
 if(!sameOrigin(req))return reply({error:"Invalid request origin."},403);
 try{
  const user=await requireUser(req);if(!user)return reply({error:"Sign in again."},401);
  let body:unknown;try{body=await readJson(req,1048576);}catch{return reply({error:"Invalid or oversized backup."},400);}
  if(!isObject(body)||!validateWorkspace(body.workspace)||typeof body.revision!=="number"||!Number.isSafeInteger(body.revision)||body.revision<0)return reply({error:"Invalid workspace format or revision."},400);
  const backup=await putBackup(user.id,body.workspace,body.revision);
  if(!backup)return reply({error:"The cloud backup changed. Refresh and review it before saving."},409);
  return reply({backup});
 }catch{return reply({error:"Cloud service unavailable."},502);}
}
export async function DELETE(req:Request){
 if(!configured())return reply({error:"Cloud is not configured."},503);
 if(!sameOrigin(req))return reply({error:"Invalid request origin."},403);
 try{
  const user=await requireUser(req);if(!user)return reply({error:"Sign in again."},401);
  let body:unknown;try{body=await readJson(req,1024);}catch{return reply({error:"Invalid request."},400);}
  if(!isObject(body)||typeof body.revision!=="number"||!Number.isSafeInteger(body.revision)||body.revision<1)return reply({error:"Invalid revision."},400);
  if(!await deleteBackup(user.id,body.revision))return reply({error:"Backup changed. Refresh before deleting."},409);
  return reply({ok:true});
 }catch{return reply({error:"Cloud service unavailable."},502);}
}
