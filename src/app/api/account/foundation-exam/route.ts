import {authenticatedUser,cloudFetch,config,isObject,readJson,reply,sameOrigin,tokenFrom} from "@/lib/campus-cloud";
export const dynamic="force-dynamic";
async function handle(req:Request,action:string,body?:unknown){
 if(!config())return reply({error:"Cloud unavailable."},503);
 const token=tokenFrom(req);if(!token)return reply({error:"Sign in first."},401);
 try{
  const user=await authenticatedUser(token);if(!user||req.headers.get("x-campus-user")!==user.id)return reply({error:"Sign in again."},401);
  const res=await cloudFetch("/rest/v1/rpc/campus_foundation_exam_"+action,{method:"POST",body:JSON.stringify(body??{})},token);
  const data=await res.json();
  if(!res.ok)return reply({error:data.code==="P0001"?"Daily assessment limit reached.":data.code==="42501"?"Attempt not available.":"Assessment operation failed."},data.code==="P0001"?429:data.code==="42501"?403:400);
  return reply({data});
 }catch{return reply({error:"Assessment service unavailable."},502);}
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
