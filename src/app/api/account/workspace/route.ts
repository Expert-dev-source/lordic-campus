import { authenticatedUser, cloudFetch, config, isObject, readJson, reply, sameOrigin, tokenFrom } from "@/lib/campus-cloud";
import { validateWorkspace } from "@/lib/workspace-validation";
export const dynamic="force-dynamic";
const table="/rest/v1/student_workspaces";
async function identity(req:Request) {
  const token=tokenFrom(req);
  if(!token)return null;
  const user=await authenticatedUser(token);if(user&&req.headers.get("x-campus-user")!==user.id)return null;
  return user?{token,user}:null;
}
export async function GET(req:Request) {
 if(!config())return reply({error:"Cloud is not configured."},503);
 try {
  const auth=await identity(req);if(!auth)return reply({error:"Sign in again."},401);
  const res=await cloudFetch(table+"?select=workspace,revision,updated_at&user_id=eq."+encodeURIComponent(auth.user.id),{},auth.token);
  if(!res.ok)return reply({error:"Could not read backup."},502);
  const rows=await res.json();return reply({backup:rows[0]??null});
 }catch{return reply({error:"Cloud service unavailable."},502);}
}
export async function PUT(req:Request) {
 if(!config())return reply({error:"Cloud is not configured."},503);
 if(!sameOrigin(req))return reply({error:"Invalid request origin."},403);
 try {
  const auth=await identity(req);if(!auth)return reply({error:"Sign in again."},401);
  let body:unknown;try{body=await readJson(req,1048576);}catch{return reply({error:"Invalid or oversized backup."},400);}
  if(!isObject(body)||!validateWorkspace(body.workspace)||typeof body.revision!=="number"||!Number.isSafeInteger(body.revision)||body.revision<0)return reply({error:"Invalid workspace format or revision."},400);
  const creating=body.revision===0;
  const path=creating?table:table+"?user_id=eq."+encodeURIComponent(auth.user.id)+"&revision=eq."+body.revision;
  const res=await cloudFetch(path,{method:creating?"POST":"PATCH",headers:{Prefer:"return=representation"},body:JSON.stringify(creating?{user_id:auth.user.id,workspace:body.workspace}:{workspace:body.workspace})},auth.token);
  if(res.status===409)return reply({error:"The cloud backup changed. Refresh and review it before saving."},409);
  if(!res.ok)return reply({error:"Could not save backup. Check its size and retry."},502);
  const rows=await res.json();
  if(!rows.length)return reply({error:"The cloud backup changed. Refresh and review it before saving."},409);
  return reply({backup:rows[0]});
 }catch{return reply({error:"Cloud service unavailable."},502);}
}
export async function DELETE(req:Request) {
 if(!config())return reply({error:"Cloud is not configured."},503);
 if(!sameOrigin(req))return reply({error:"Invalid request origin."},403);
 try {
  const auth=await identity(req);if(!auth)return reply({error:"Sign in again."},401);
  let body:unknown;try{body=await readJson(req,1024);}catch{return reply({error:"Invalid request."},400);}
  if(!isObject(body)||typeof body.revision!=="number"||!Number.isSafeInteger(body.revision)||body.revision<1)return reply({error:"Invalid revision."},400);
  const res=await cloudFetch(table+"?user_id=eq."+encodeURIComponent(auth.user.id)+"&revision=eq."+body.revision,{method:"DELETE",headers:{Prefer:"return=representation"}},auth.token);
  if(!res.ok)return reply({error:"Could not delete backup."},502);
  const rows=await res.json();if(!rows.length)return reply({error:"Backup changed. Refresh before deleting."},409);
  return reply({ok:true});
 }catch{return reply({error:"Cloud service unavailable."},502);}
}
