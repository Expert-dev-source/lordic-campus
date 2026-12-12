import {isObject,readJson,reply,sameOrigin} from "@/lib/campus-cloud";
import {operatorCall} from "@/lib/campus-data";
import {dbErrorCode} from "@/lib/campus-db";
import {configured,requireUser} from "@/lib/campus-session";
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
export async function GET(req:Request){return call(req,"campus_operator_overview");}
export async function POST(req:Request){
 if(!sameOrigin(req))return reply({error:"Invalid origin."},403);
 let b:unknown;try{b=await readJson(req,12000);}catch{return reply({error:"Invalid request."},400);}
 if(!isObject(b))return reply({error:"Invalid request."},400);
 if(b.action==="report"&&typeof b.location==="string"&&b.location.length<=200&&typeof b.description==="string"&&b.description.trim().length>0&&b.description.length<=2000)return call(req,"campus_submit_content_report",{location:b.location,description:b.description});
 if(b.action==="resolve"&&(b.kind==="content"||b.kind==="peer")&&typeof b.id==="string"&&/^[0-9a-f-]{36}$/i.test(b.id))return call(req,"campus_operator_resolve",{report_kind:b.kind,report_id:b.id});
 return reply({error:"Invalid action."},400);
}
