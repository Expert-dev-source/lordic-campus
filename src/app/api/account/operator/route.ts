import {authenticatedUser,cloudFetch,config,isObject,readJson,reply,sameOrigin,tokenFrom} from "@/lib/campus-cloud";
export const dynamic="force-dynamic";
async function call(req:Request,fn:string,payload:Record<string,unknown>={}){
 if(!config())return reply({error:"Cloud service unavailable."},503);
 const token=tokenFrom(req);if(!token)return reply({error:"Sign in first."},401);
 try{
  const user=await authenticatedUser(token);if(!user||req.headers.get("x-campus-user")!==user.id)return reply({error:"Sign in again."},401);
  const res=await cloudFetch("/rest/v1/rpc/"+fn,{method:"POST",body:JSON.stringify(payload)},token);
  const data=await res.json();
  if(!res.ok)return reply({error:data.code==="42501"?"Access denied.":data.code==="P0001"?"Daily report limit reached.":"Operation failed."},data.code==="42501"?403:data.code==="P0001"?429:400);
  return reply({data});
 }catch{return reply({error:"Service temporarily unavailable."},502);}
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
