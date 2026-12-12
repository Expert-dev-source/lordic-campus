import "server-only";
import {Pool,type QueryResultRow} from "pg";

export function fixtureMode(){
 return process.env.DATABASE_URL==="fixture"&&!process.env.VERCEL;
}
export function dbConfigured(){
 if(fixtureMode())return true;
 const url=process.env.DATABASE_URL;
 if(!url)return false;
 try{const u=new URL(url);return (u.protocol==="postgres:"||u.protocol==="postgresql:")&&!!u.hostname;}catch{return false;}
}
let pool:Pool|null=null;
function getPool(){
 if(pool)return pool;
 const url=process.env.DATABASE_URL;
 if(!url||fixtureMode())throw new Error("Database not configured");
 const local=/localhost|127\.0\.0\.1/.test(url);
 pool=new Pool({connectionString:url,max:5,idleTimeoutMillis:30000,connectionTimeoutMillis:10000,ssl:local?undefined:{rejectUnauthorized:false}});
 pool.on("error",()=>{});
 return pool;
}
export async function query<T extends QueryResultRow=QueryResultRow>(text:string,params:unknown[]=[]):Promise<T[]>{
 const res=await getPool().query<T>(text,params as never[]);
 return res.rows;
}
export async function queryOne<T extends QueryResultRow=QueryResultRow>(text:string,params:unknown[]=[]):Promise<T|null>{
 const rows=await query<T>(text,params);
 return rows[0]??null;
}
export function dbErrorCode(e:unknown):string{
 const code=(e as {code?:unknown})?.code;
 return typeof code==="string"&&/^[A-Z0-9]{5}$/.test(code)?code:"unknown";
}
