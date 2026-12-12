import {isObject,readJson,reply,sameOrigin} from "@/lib/campus-cloud";
import {listBlocks,listReviews,reviewAction} from "@/lib/campus-data";
import {dbErrorCode} from "@/lib/campus-db";
import {configured,requireUser} from "@/lib/campus-session";
export const dynamic="force-dynamic";
const uuid=(v:unknown):v is string=>typeof v==="string"&&/^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i.test(v);
const str=(v:unknown,max:number,min=0):v is string=>typeof v==="string"&&v.length<=max&&v.trim().length>=min;
export async function GET(req:Request){
 if(!configured())return reply({error:"Cloud unavailable."},503);
 try{
  const user=await requireUser(req);if(!user)return reply({error:"Sign in first."},401);
  const url=new URL(req.url);const offset=Number(url.searchParams.get("offset")??0);
  if(!Number.isSafeInteger(offset)||offset<0||offset>10000)return reply({error:"Invalid page."},400);
  if(url.searchParams.get("view")==="blocks")return reply({blocks:await listBlocks(user.id)});
  return reply({reviews:await listReviews(user.id,offset)});
 }catch{return reply({error:"Cloud unavailable."},502);}
}
export async function POST(req:Request){
 if(!configured())return reply({error:"Cloud unavailable."},503);
 if(!sameOrigin(req))return reply({error:"Invalid origin."},403);
 try{
  const user=await requireUser(req);if(!user)return reply({error:"Sign in first."},401);
  let b:unknown;try{b=await readJson(req,16384);}catch{return reply({error:"Invalid request."},400);}
  if(!isObject(b))return reply({error:"Invalid request."},400);
  const valid=
   b.action==="request"?uuid(b.reviewer)&&b.reviewer!==user.id&&str(b.title,120,1)&&str(b.summary,2000,1)&&str(b.evidence,1000):
   b.action==="block"||b.action==="unblock"?uuid(b.peer)&&b.peer!==user.id:
   b.action==="report"?uuid(b.id)&&str(b.reason,1000,1):
   b.action==="respond"?uuid(b.id)&&["reviewed","declined"].includes(String(b.status))&&str(b.review,3000,b.status==="reviewed"?1:0)&&!(b.status==="declined"&&b.review!==""):
   b.action==="remove"?uuid(b.id):false;
  if(!valid)return reply({error:"Invalid review action."},400);
  if(!await reviewAction(user.id,b))return reply({error:"Review action rejected or no longer available."},409);
  return reply({ok:true});
 }catch(e){
  if(dbErrorCode(e)==="P0001")return reply({error:"Daily review request limit reached."},429);
  if(dbErrorCode(e)==="23505")return reply({error:"Request already exists."},409);
  return reply({error:"Cloud unavailable."},502);
 }
}
