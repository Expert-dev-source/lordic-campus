import {isObject,readJson,reply,sameOrigin} from "@/lib/campus-cloud";
import {foundationExam} from "@/lib/campus-data";
import {dbErrorCode} from "@/lib/campus-db";
import {configured,requireUser} from "@/lib/campus-session";
export const dynamic="force-dynamic";
async function handle(req:Request,action:string,body?:Record<string,unknown>){
 if(!configured())return reply({error:"Cloud unavailable."},503);
 try{
  const user=await requireUser(req);if(!user)return reply({error:"Sign in again."},401);
  return reply({data:await foundationExam(user.id,action,body)});
 }catch(e){
  const code=dbErrorCode(e);
  return reply({error:code==="P0001"?"Daily assessment limit reached.":code==="42501"?"Attempt not available.":"Assessment operation failed."},code==="P0001"?429:code==="42501"?403:400);
 }
}
export async function GET(req:Request){return handle(req,"history");}
export async function POST(req:Request){
 if(!sameOrigin(req))return reply({error:"Invalid origin."},403);
 let b:unknown;try{b=await readJson(req,8192);}catch{return reply({error:"Invalid request."},400);}
 if(!isObject(b))return reply({error:"Invalid request."},400);
 if(b.action==="start")return handle(req,"start");
 if(b.action==="submit"&&typeof b.id==="string"&&/^[0-9a-f-]{36}$/i.test(b.id)&&isObject(b.answers))return handle(req,"submit",{attempt_id:b.id,answers:b.answers});
 return reply({error:"Invalid assessment action."},400);
}
