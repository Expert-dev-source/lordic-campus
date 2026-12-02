// CI-only synthetic identity service. No production account or credentials.
import http from "node:http";
const users=[{id:"11111111-1111-4111-8111-111111111111",email:"student@example.test",email_confirmed_at:"2026-01-01T00:00:00Z"},{id:"22222222-2222-4222-8222-222222222222",email:"peer@example.test",email_confirmed_at:"2026-01-01T00:00:00Z"}];
const jwt=u=>"fixture."+Buffer.from(JSON.stringify({sub:u.id,exp:Math.floor(Date.now()/1000)+3600})).toString("base64url")+".fixture-signature";
const tokens=new Map(),refresh=new Map(),posts=[];
function session(u){const access_token=jwt(u),refresh_token="fixture-refresh-"+u.id;tokens.set(access_token,u);refresh.set(refresh_token,u);return {access_token,refresh_token,expires_in:3600};}
http.createServer(async(req,res)=>{const path=new URL(req.url,"http://localhost").pathname;let b={};try{let raw="";for await(const c of req)raw+=c;if(raw)b=JSON.parse(raw);}catch{}const u=tokens.get((req.headers.authorization??"").replace(/^Bearer /,""));const send=(status,data)=>{res.writeHead(status,{"Content-Type":"application/json"});res.end(JSON.stringify(data));};
if(path==="/auth/v1/token"){const user=req.url.includes("refresh_token")?refresh.get(b.refresh_token):users.find(x=>x.email===b.email&&b.password==="fixture-password");return user?send(200,session(user)):send(400,{error:"invalid"});}
if(path==="/auth/v1/signup"||path==="/auth/v1/recover")return send(200,{});
if(path==="/auth/v1/user")return u?send(200,u):send(401,{});
if(path==="/auth/v1/logout"){if(u)for(const [k,v] of tokens)if(v.id===u.id)tokens.delete(k);return send(200,{});}
if(!u)return send(401,{});
if(path==="/rest/v1/student_workspaces")return send(200,[]);
if(path.endsWith("/campus_operator_overview"))return send(403,{code:"42501"});
if(path.endsWith("/campus_community")){const p=b.payload??{};if(b.action==="post"||b.action==="reply"){posts.push({id:crypto.randomUUID(),channel:p.channel??posts.find(x=>x.id===p.id)?.channel,parent:p.id??null,body:p.body,display_name:p.name,created_at:new Date().toISOString(),owner:u.id});return send(200,{ok:true});}if(b.action==="feed"||b.action==="replies")return send(200,{posts:posts.filter(x=>b.action==="feed"?x.channel===p.channel&&!x.parent:x.parent===p.id).map(x=>({id:x.id,body:x.body,display_name:x.display_name,created_at:x.created_at,mine:x.owner===u.id,reply_count:posts.filter(y=>y.parent===x.id).length})),operator:false});return send(403,{code:"42501"});}
if(path.includes("campus_foundation_exam_history")||path.includes("project_peer_reviews"))return send(200,[]);
send(404,{});
}).listen(3101,"127.0.0.1");
