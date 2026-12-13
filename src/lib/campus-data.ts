import "server-only";
import {randomUUID} from "node:crypto";
import {fixtureMode,query,queryOne} from "./campus-db";
import {hashPassword,hashRecoveryCode,newRecoveryCode} from "./campus-auth-core";

export type CampusUser={id:string;email:string;createdAt?:string;mustChangePassword?:boolean};
export type UserRecord=CampusUser&{passwordHash:string;recoveryHash:string};
type Row={id:string;email:string;password_hash:string;recovery_code_hash:string;created_at?:string;must_change_password?:boolean};
const toUser=(r:Row):UserRecord=>({id:r.id,email:r.email,passwordHash:r.password_hash,recoveryHash:r.recovery_code_hash,createdAt:r.created_at?new Date(r.created_at).toISOString():undefined,mustChangePassword:r.must_change_password===true});

type Fixture={
 users:Map<string,UserRecord>;
 sessions:Map<string,{userId:string;expiresAt:number}>;
 attempts:{kind:string;subject:string;at:number}[];
 workspaces:Map<string,{workspace:unknown;revision:number;updated_at:string}>;
 posts:{id:string;channel:string;parent:string|null;body:string;display_name:string;created_at:string;owner:string;removed?:boolean}[];
 seeded:boolean;
};
const g=globalThis as typeof globalThis&{__campusFixture?:Fixture};
function fixture():Fixture{
 if(!g.__campusFixture)g.__campusFixture={users:new Map(),sessions:new Map(),attempts:[],workspaces:new Map(),posts:[],seeded:false};
 return g.__campusFixture;
}
async function seedFixture(){
 const f=fixture();
 if(f.seeded)return f;
 f.seeded=true;
 for(const [id,email,createdAt] of [["11111111-1111-4111-8111-111111111111","student@example.test","2026-12-13T00:24:00.000Z"],["22222222-2222-4222-8222-222222222222","peer@example.test","2026-12-14T00:00:00.000Z"]] as const){
  f.users.set(email,{id,email,createdAt,mustChangePassword:false,passwordHash:await hashPassword("fixture-password"),recoveryHash:hashRecoveryCode(newRecoveryCode())});
 }
 return f;
}

export async function findUserByEmail(email:string):Promise<UserRecord|null>{
 if(fixtureMode()){const f=await seedFixture();return f.users.get(email)??null;}
 const row=await queryOne<Row>("select id,email,password_hash,recovery_code_hash,created_at,must_change_password from campus_private.campus_users where lower(email)=$1",[email]);
 return row?toUser(row):null;
}
export async function createUser(email:string,passwordHash:string,recoveryHash:string):Promise<CampusUser>{
 if(fixtureMode()){
  const f=await seedFixture();
  if(f.users.has(email))throw Object.assign(new Error("exists"),{code:"23505"});
  const user={id:randomUUID(),email,passwordHash,recoveryHash,createdAt:new Date().toISOString(),mustChangePassword:false};
  f.users.set(email,user);
  return {id:user.id,email,createdAt:user.createdAt,mustChangePassword:false};
 }
 const row=await queryOne<{id:string;email:string;created_at:string}>(
  "insert into campus_private.campus_users(email,password_hash,recovery_code_hash) values($1,$2,$3) returning id,email,created_at",
  [email,passwordHash,recoveryHash]);
 if(row)return {id:row.id,email:row.email,createdAt:new Date(row.created_at).toISOString(),mustChangePassword:false};
 if(!row)throw new Error("create failed");
 return row;
}
export async function updateCredentials(userId:string,passwordHash:string,recoveryHash:string){
 if(fixtureMode()){
  const f=await seedFixture();
  for(const u of f.users.values())if(u.id===userId){u.passwordHash=passwordHash;u.recoveryHash=recoveryHash;u.mustChangePassword=false;}
  return;
 }
 await query("update campus_private.campus_users set password_hash=$2,recovery_code_hash=$3,must_change_password=false,updated_at=now() where id=$1",[userId,passwordHash,recoveryHash]);
}
export async function createSession(userId:string,tokenHash:string,expiresAt:Date){
 if(fixtureMode()){const f=await seedFixture();f.sessions.set(tokenHash,{userId,expiresAt:expiresAt.getTime()});return;}
 await query("insert into campus_private.campus_sessions(token_hash,user_id,expires_at) values($1,$2,$3)",[tokenHash,userId,expiresAt]);
 await query("delete from campus_private.campus_sessions where expires_at<now()-interval '7 days'").catch(()=>{});
}
export async function sessionUser(tokenHash:string):Promise<(CampusUser&{expiresAt:Date})|null>{
 if(fixtureMode()){
  const f=await seedFixture();
  const s=f.sessions.get(tokenHash);
  if(!s||s.expiresAt<=Date.now())return null;
  const user=[...f.users.values()].find(u=>u.id===s.userId);
  return user?{id:user.id,email:user.email,createdAt:user.createdAt,mustChangePassword:user.mustChangePassword===true,expiresAt:new Date(s.expiresAt)}:null;
 }
 const row=await queryOne<{id:string;email:string;created_at:string;must_change_password:boolean;expires_at:string;last_seen_at:string}>(
  `select u.id,u.email,u.created_at,u.must_change_password,s.expires_at,s.last_seen_at from campus_private.campus_sessions s
   join campus_private.campus_users u on u.id=s.user_id
   where s.token_hash=$1 and s.revoked_at is null and s.expires_at>now()`,[tokenHash]);
 if(!row)return null;
 if(Date.now()-new Date(row.last_seen_at).getTime()>3600000){
  await query("update campus_private.campus_sessions set last_seen_at=now() where token_hash=$1",[tokenHash]).catch(()=>{});
 }
 return {id:row.id,email:row.email,createdAt:new Date(row.created_at).toISOString(),mustChangePassword:row.must_change_password===true,expiresAt:new Date(row.expires_at)};
}
export async function revokeSession(tokenHash:string){
 if(fixtureMode()){const f=await seedFixture();f.sessions.delete(tokenHash);return;}
 await query("update campus_private.campus_sessions set revoked_at=now() where token_hash=$1 and revoked_at is null",[tokenHash]);
}
export async function revokeAllSessions(userId:string,exceptTokenHash?:string){
 if(fixtureMode()){
  const f=await seedFixture();
  for(const [hash,s] of f.sessions)if(s.userId===userId&&hash!==exceptTokenHash)f.sessions.delete(hash);
  return;
 }
 await query("update campus_private.campus_sessions set revoked_at=now() where user_id=$1 and revoked_at is null and ($2::text is null or token_hash<>$2)",[userId,exceptTokenHash??null]);
}
export async function recentAttempts(kind:string,subject:string,windowMinutes:number):Promise<number>{
 if(fixtureMode()){
  const f=await seedFixture();
  const since=Date.now()-windowMinutes*60000;
  return f.attempts.filter(a=>a.kind===kind&&a.subject===subject&&a.at>since).length;
 }
 const row=await queryOne<{n:string}>(
  "select count(*)::text as n from campus_private.campus_auth_attempts where kind=$1 and subject_hash=$2 and created_at>now()-($3||' minutes')::interval",
  [kind,subject,String(windowMinutes)]);
 return Number(row?.n??0);
}
export async function recordAttempt(kind:string,subject:string){
 if(fixtureMode()){const f=await seedFixture();f.attempts.push({kind,subject,at:Date.now()});return;}
 await query("insert into campus_private.campus_auth_attempts(kind,subject_hash) values($1,$2)",[kind,subject]);
 await query("delete from campus_private.campus_auth_attempts where created_at<now()-interval '2 days'").catch(()=>{});
}
export async function isOperator(userId:string):Promise<boolean>{
 if(fixtureMode()){const f=await seedFixture();return f.users.get("student@example.test")?.id===userId;}
 const row=await queryOne("select 1 as ok from campus_private.campus_operators where user_id=$1",[userId]);
 return !!row;
}

export type Backup={workspace:unknown;revision:number;updated_at:string};
export async function getBackup(userId:string):Promise<Backup|null>{
 if(fixtureMode()){const f=await seedFixture();return f.workspaces.get(userId)??null;}
 return queryOne<Backup>("select workspace,revision,updated_at from public.student_workspaces where user_id=$1",[userId]);
}
export async function putBackup(userId:string,workspace:unknown,revision:number):Promise<Backup|null>{
 if(fixtureMode()){
  const f=await seedFixture();
  const existing=f.workspaces.get(userId);
  if(revision===0&&existing)return null;
  if(revision>0&&(!existing||existing.revision!==revision))return null;
  const backup={workspace,revision:(existing?.revision??0)+1,updated_at:new Date().toISOString()};
  f.workspaces.set(userId,backup);
  return backup;
 }
 if(revision===0){
  const rows=await query<Backup>(
   `insert into public.student_workspaces(user_id,workspace) values($1,$2::jsonb)
    on conflict(user_id) do nothing returning workspace,revision,updated_at`,
   [userId,JSON.stringify(workspace)]);
  return rows[0]??null;
 }
 const rows=await query<Backup>(
  "update public.student_workspaces set workspace=$3::jsonb where user_id=$1 and revision=$2 returning workspace,revision,updated_at",
  [userId,revision,JSON.stringify(workspace)]);
 return rows[0]??null;
}
export async function deleteBackup(userId:string,revision:number):Promise<boolean>{
 if(fixtureMode()){
  const f=await seedFixture();
  const existing=f.workspaces.get(userId);
  if(!existing||existing.revision!==revision)return false;
  f.workspaces.delete(userId);
  return true;
 }
 const rows=await query("delete from public.student_workspaces where user_id=$1 and revision=$2 returning user_id",[userId,revision]);
 return rows.length>0;
}

async function rpc<T>(fn:string,params:unknown[]):Promise<T>{
 const placeholders=params.map((_,i)=>"$"+(i+1)).join(",");
 const row=await queryOne<{result:T}>(`select campus_private.${fn}(${placeholders}) as result`,params);
 return row?.result as T;
}
export async function community(userId:string,action:string,payload:Record<string,unknown>):Promise<unknown>{
 if(fixtureMode()){
  const f=await seedFixture();
  if(action==="post"||action==="reply"){
   const parent=action==="reply"?f.posts.find(p=>p.id===payload.id):undefined;
   if(action==="reply"&&!parent)throw Object.assign(new Error("unavailable"),{code:"42501"});
   f.posts.push({id:randomUUID(),channel:String(parent?.channel??payload.channel),parent:parent?.id??null,body:String(payload.body),display_name:String(payload.name),created_at:new Date().toISOString(),owner:userId});
   return {ok:true};
  }
  if(action==="feed"||action==="replies"){
   const posts=f.posts.filter(p=>!p.removed&&(action==="feed"?p.channel===payload.channel&&!p.parent:p.parent===payload.id))
    .map(p=>({id:p.id,body:p.body,display_name:p.display_name,created_at:p.created_at,mine:p.owner===userId,reply_count:f.posts.filter(y=>y.parent===p.id).length}));
   return {posts,operator:false};
  }
  throw Object.assign(new Error("unavailable"),{code:"42501"});
 }
 return rpc("campus_community",[userId,action,JSON.stringify(payload)]);
}
export async function foundationExam(userId:string,action:string,body?:Record<string,unknown>):Promise<unknown>{
 if(fixtureMode()){
  if(action==="history")return [];
  throw Object.assign(new Error("unavailable"),{code:"42501"});
 }
 if(action==="start")return rpc("campus_foundation_exam_start",[userId]);
 if(action==="history")return rpc("campus_foundation_exam_history",[userId]);
 return rpc("campus_foundation_exam_submit",[userId,body?.attempt_id,JSON.stringify(body?.answers??{})]);
}
export async function operatorCall(userId:string,fn:string,payload:Record<string,unknown>={}):Promise<unknown>{
 if(fixtureMode()){
  if(fn==="campus_operator_overview"&&await isOperator(userId)){
   const f=await seedFixture();
   return {students:f.users.size,workspaces:f.workspaces.size,assessments:0,contentReports:[],peerReports:[]};
  }
  throw Object.assign(new Error("denied"),{code:"42501"});
 }
 if(fn==="campus_operator_overview")return rpc(fn,[userId]);
 if(fn==="campus_submit_content_report")return rpc(fn,[userId,payload.location,payload.description]);
 return rpc(fn,[userId,payload.report_kind,payload.report_id]);
}
export async function reserveTutor(userId:string):Promise<void>{
 if(fixtureMode())return;
 await rpc("campus_reserve_tutor_request",[userId]);
}

const REVIEW_FIELDS="id,author_id,reviewer_id,title,summary,evidence,status,review,created_at";
export async function listReviews(userId:string,offset:number){
 if(fixtureMode())return [];
 return query(`select ${REVIEW_FIELDS} from public.project_peer_reviews where author_id=$1 or reviewer_id=$1 order by created_at desc,id desc limit 25 offset $2`,[userId,offset]);
}
export async function listBlocks(userId:string){
 if(fixtureMode())return [];
 return query("select blocked_id,created_at from public.peer_review_blocks where owner_id=$1 order by created_at desc limit 100",[userId]);
}
export async function reviewAction(userId:string,b:Record<string,unknown>):Promise<boolean>{
 if(fixtureMode())return false;
 if(b.action==="request"){
  const rows=await query(
   `insert into public.project_peer_reviews(author_id,reviewer_id,title,summary,evidence)
    select $1,$2,$3,$4,$5 where exists(select 1 from campus_private.campus_users where id=$2)
    returning id`,
   [userId,b.reviewer,String(b.title).trim(),String(b.summary).trim(),String(b.evidence).trim()]);
  return rows.length>0;
 }
 if(b.action==="block"){
  const rows=await query(
   `insert into public.peer_review_blocks(owner_id,blocked_id)
    select $1,$2 where exists(select 1 from campus_private.campus_users where id=$2)
    on conflict do nothing returning owner_id`,[userId,b.peer]);
  return rows.length>0;
 }
 if(b.action==="unblock"){
  const rows=await query("delete from public.peer_review_blocks where owner_id=$1 and blocked_id=$2 returning owner_id",[userId,b.peer]);
  return rows.length>0;
 }
 if(b.action==="report"){
  const rows=await query(
   `insert into public.peer_review_reports(reporter_id,review_id,reason)
    select $1,$2,$3 where exists(select 1 from public.project_peer_reviews r where r.id=$2 and $1 in(r.author_id,r.reviewer_id))
    returning id`,[userId,b.id,String(b.reason).trim()]);
  return rows.length>0;
 }
 if(b.action==="respond"){
  const rows=await query(
   "update public.project_peer_reviews set status=$3,review=$4 where id=$1 and reviewer_id=$2 and status='open' returning id",
   [b.id,userId,b.status,String(b.review).trim()]);
  return rows.length>0;
 }
 if(b.action==="remove"){
  const rows=await query("delete from public.project_peer_reviews where id=$1 and $2 in(author_id,reviewer_id) returning id",[b.id,userId]);
  return rows.length>0;
 }
 return false;
}

export async function operatorResetCredentials(operatorId:string,targetId:string,passwordHash:string,recoveryHash:string):Promise<boolean>{
 if(fixtureMode()){
  const f=await seedFixture();
  const target=[...f.users.values()].find(u=>u.id===targetId);
  if(!target)return false;
  target.passwordHash=passwordHash;target.recoveryHash=recoveryHash;target.mustChangePassword=true;
  return true;
 }
 const rows=await query<{id:string}>(
  "update campus_private.campus_users set password_hash=$2,recovery_code_hash=$3,must_change_password=true,updated_at=now() where id=$1 returning id",
  [targetId,passwordHash,recoveryHash]);
 if(!rows.length)return false;
 await query(
  "insert into campus_private.campus_operator_resets(operator_id,target_user_id) values($1,$2)",
  [operatorId,targetId]);
 return true;
}
