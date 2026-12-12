import {authenticatedUser,cloudFetch,config,isObject,readJson,reply,sameOrigin,tokenFrom} from "@/lib/campus-cloud";
export const dynamic="force-dynamic";
const table="/rest/v1/project_peer_reviews";
const fields="id,author_id,reviewer_id,title,summary,evidence,status,review,created_at";
const uuid=(v:unknown):v is string=>typeof v==="string"&&/^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i.test(v);
const str=(v:unknown,max:number,min=0):v is string=>typeof v==="string"&&v.length<=max&&v.trim().length>=min;
async function identity(req:Request){const token=tokenFrom(req);if(!token)return null;const user=await authenticatedUser(token);if(user&&req.headers.get("x-campus-user")!==user.id)return null;return user?{token,user}:null;}
export async function GET(req:Request){
 if(!config())return reply({error:"Cloud unavailable."},503);
 try{const a=await identity(req);if(!a)return reply({error:"Sign in first."},401);
 const url=new URL(req.url);const offset=Number(url.searchParams.get("offset")??0);
 if(!Number.isSafeInteger(offset)||offset<0||offset>10000)return reply({error:"Invalid page."},400);
 if(url.searchParams.get("view")==="blocks"){const res=await cloudFetch("/rest/v1/peer_review_blocks?select=blocked_id,created_at&order=created_at.desc&limit=100",{},a.token);return res.ok?reply({blocks:await res.json()}):reply({error:"Could not load blocks."},502);}
 const res=await cloudFetch(table+"?select="+fields+"&order=created_at.desc,id.desc&limit=25&offset="+offset,{},a.token);
 return res.ok?reply({reviews:await res.json()}):reply({error:"Could not load reviews."},502);
 }catch{return reply({error:"Cloud unavailable."},502);}
}
export async function POST(req:Request){
 if(!config())return reply({error:"Cloud unavailable."},503);
 if(!sameOrigin(req))return reply({error:"Invalid origin."},403);
 try{
 const a=await identity(req);if(!a)return reply({error:"Sign in first."},401);
 let b:unknown;try{b=await readJson(req,16384);}catch{return reply({error:"Invalid request."},400);}
 if(!isObject(b))return reply({error:"Invalid request."},400);
 let path=table,method="POST",payload:Record<string,unknown>|undefined;
 if(b.action==="request"){
  if(!uuid(b.reviewer)||b.reviewer===a.user.id||!str(b.title,120,1)||!str(b.summary,2000,1)||!str(b.evidence,1000))return reply({error:"Provide a valid peer ID, title and summary."},400);
  payload={author_id:a.user.id,reviewer_id:b.reviewer,title:b.title.trim(),summary:b.summary.trim(),evidence:b.evidence.trim()};
 }else if(b.action==="block"||b.action==="unblock"){
  if(!uuid(b.peer)||b.peer===a.user.id)return reply({error:"Invalid peer ID."},400);
  path="/rest/v1/peer_review_blocks";
  if(b.action==="block")payload={owner_id:a.user.id,blocked_id:b.peer};
  else {method="DELETE";path+="?owner_id=eq."+a.user.id+"&blocked_id=eq."+b.peer;}
 }else if(b.action==="report"){
  if(!uuid(b.id)||!str(b.reason,1000,1))return reply({error:"Provide a reason for the report."},400);
  path="/rest/v1/peer_review_reports";payload={reporter_id:a.user.id,review_id:b.id,reason:b.reason.trim()};
 }else if(b.action==="respond"){
  if(!uuid(b.id)||!["reviewed","declined"].includes(String(b.status))||!str(b.review,3000,b.status==="reviewed"?1:0)||b.status==="declined"&&b.review!=="")return reply({error:"Invalid review response."},400);
  method="PATCH";path+="?id=eq."+b.id+"&status=eq.open";payload={status:b.status,review:b.review.trim()};
 }else if(b.action==="remove"){
  if(!uuid(b.id))return reply({error:"Invalid review ID."},400);
  method="DELETE";path+="?id=eq."+b.id;
 }else return reply({error:"Invalid action."},400);
 const res=await cloudFetch(path,{method,headers:{Prefer:"return=representation"},...(payload?{body:JSON.stringify(payload)}:{})},a.token);
 if(res.status===409)return reply({error:"Request already exists or the peer ID is invalid."},409);
 if(!res.ok){const detail=await res.json().catch(()=>null);if(detail?.code==="P0001")return reply({error:"Daily review request limit reached."},429);return reply({error:"Review action rejected."},res.status===429?429:400);}
 const rows=await res.json();if(!Array.isArray(rows)||!rows.length)return reply({error:"Review no longer available or action not permitted."},409);
 return reply({ok:true});
 }catch{return reply({error:"Cloud unavailable."},502);}
}
