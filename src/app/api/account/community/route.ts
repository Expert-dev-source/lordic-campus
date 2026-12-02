import {authenticatedUser,cloudFetch,config,isObject,readJson,reply,sameOrigin,tokenFrom} from "@/lib/campus-cloud";
export const dynamic="force-dynamic";
export async function POST(req:Request){
 if(!config())return reply({error:"Community unavailable."},503);
 if(!sameOrigin(req))return reply({error:"Invalid origin."},403);
 const token=tokenFrom(req);if(!token)return reply({error:"Sign in to continue."},401);
 let b:unknown;try{b=await readJson(req,12000);}catch{return reply({error:"Invalid request."},400);}
 if(!isObject(b)||typeof b.action!=="string"||!["feed","replies","post","reply","remove","block","report","reports","resolve"].includes(b.action)||!isObject(b.payload))return reply({error:"Invalid action."},400);
 try{const user=await authenticatedUser(token);if(!user||req.headers.get("x-campus-user")!==user.id)return reply({error:"Verified student required."},401);
 const r=await cloudFetch("/rest/v1/rpc/campus_community",{method:"POST",body:JSON.stringify({action:b.action,payload:b.payload})},token);const d=await r.json();
 if(!r.ok)return reply({error:d.code==="42501"?"Access denied or post unavailable.":d.code==="P0001"?"Daily activity limit reached.":"Community request rejected."},d.code==="42501"?403:d.code==="P0001"?429:400);
 return reply({data:d});
 }catch{return reply({error:"Community temporarily unavailable."},502);}
}