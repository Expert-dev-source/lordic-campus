import {isObject,readJson,reply,sameOrigin} from "@/lib/campus-cloud";
import {community} from "@/lib/campus-data";
import {dbErrorCode} from "@/lib/campus-db";
import {configured,requireUser} from "@/lib/campus-session";
export const dynamic="force-dynamic";
export async function POST(req:Request){
 if(!configured())return reply({error:"Community unavailable."},503);
 if(!sameOrigin(req))return reply({error:"Invalid origin."},403);
 let b:unknown;try{b=await readJson(req,12000);}catch{return reply({error:"Invalid request."},400);}
 if(!isObject(b)||typeof b.action!=="string"||!["feed","replies","post","reply","remove","block","report","reports","resolve"].includes(b.action)||!isObject(b.payload))return reply({error:"Invalid action."},400);
 try{
  const user=await requireUser(req);if(!user)return reply({error:"Sign in required."},401);
  return reply({data:await community(user.id,b.action,b.payload)});
 }catch(e){
  const code=dbErrorCode(e);
  return reply({error:code==="42501"?"Access denied or post unavailable.":code==="P0001"?"Daily activity limit reached.":"Community request rejected."},code==="42501"?403:code==="P0001"?429:400);
 }
}
