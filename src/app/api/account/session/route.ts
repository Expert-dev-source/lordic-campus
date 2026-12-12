import {NextRequest} from "next/server";
import {ACCESS_COOKIE,REFRESH_COOKIE} from "@/lib/access-policy";
import { authenticatedUser, cloudFetch, config, isObject, readJson, reply, sameOrigin, tokenFrom } from "@/lib/campus-cloud";
import {authFailure} from "@/lib/auth-errors";
export const dynamic="force-dynamic";
const cookieOptions={httpOnly:true,secure:process.env.NODE_ENV==="production",sameSite:"lax" as const,path:"/"};
function clearSession(){const r=reply({ok:true});r.cookies.set(ACCESS_COOKIE,"",{...cookieOptions,maxAge:0});r.cookies.set(REFRESH_COOKIE,"",{...cookieOptions,maxAge:0});return r;}
function sessionReply(data:{access_token:string;refresh_token:string;expires_in:number},user:{id:string;email:string}){
 const r=reply({token:"",refreshToken:"",expiresIn:data.expires_in,user});
 r.cookies.set(ACCESS_COOKIE,data.access_token,{...cookieOptions,maxAge:Math.max(1,Math.floor(data.expires_in))});
 r.cookies.set(REFRESH_COOKIE,data.refresh_token,{...cookieOptions,maxAge:60*60*24*30});
 return r;
}
function remaining(token:string){try{return Math.floor(JSON.parse(Buffer.from(token.split(".")[1],"base64url").toString("utf8")).exp-Date.now()/1000);}catch{return 0;}}

export async function GET(request:NextRequest) {
  if(!config())return reply({configured:false},503);
  const token=tokenFrom(request);
  if(!token)return reply({configured:true,user:null});
  try {
    const user=await authenticatedUser(token);
    return user?reply({configured:true,user}):reply({configured:true,user:null},401);
  } catch {return reply({error:"Account service unavailable."},502);}
}
export async function POST(request:NextRequest) {
  if(!config())return reply({error:"Cloud accounts are not configured."},503);
  if(!sameOrigin(request))return reply({error:"Invalid request origin."},403);
  let body:unknown;
  try {body=await readJson(request,8192);} catch {return reply({error:"Invalid request."},400);}
  if(!isObject(body))return reply({error:"Invalid request."},400);
  const {action,email,password}=body;
  if(action==="recover"){
    if(typeof email!=="string"||email.length>254||!/^\S+@\S+\.\S+$/.test(email))return reply({error:"Enter a valid email."},400);
    const site=process.env.CAMPUS_AUTH_SITE_URL;
    if(!site)return reply({error:"Password recovery is not configured."},503);
    try{
      const redirect=new URL("/account/reset",site);
      if(redirect.protocol!=="https:"||redirect.origin!==new URL(request.url).origin)return reply({error:"Use the official Campus address to recover your password."},400);
      const res=await cloudFetch("/auth/v1/recover?redirect_to="+encodeURIComponent(redirect.href),{method:"POST",body:JSON.stringify({email:email.trim()})});
      if(res.status===429)return reply({error:"Too many requests. Try again later."},429);
      if(!res.ok&&res.status!==404&&res.status!==400)return reply({error:"Email service unavailable."},502);
      return reply({message:"If your account exists, check your email for the reset link."});
    }catch{return reply({error:"Recovery service unavailable."},502);}
  }
  if(action==="reset"){
    const token=request.headers.get("authorization")?.match(/^Bearer ([A-Za-z0-9._-]{20,6000})$/)?.[1];
    if(!token||typeof password!=="string"||password.length<10||password.length>128)return reply({error:"Enter a new password of 10–128 characters."},400);
    try{
      const user=await authenticatedUser(token);
      if(!user)return reply({error:"Reset link expired. Request another one."},401);
      const res=await cloudFetch("/auth/v1/user",{method:"PUT",body:JSON.stringify({password})},token);
      if(!res.ok)return reply({error:"Password could not be updated. Request a new link or choose a stronger password."},400);
      try{await cloudFetch("/auth/v1/logout?scope=global",{method:"POST"},token);}catch{}
      return clearSession();
    }catch{return reply({error:"Recovery service unavailable."},502);}
  }
  if(action==="resume"||action==="refresh"){
    const access=request.cookies.get(ACCESS_COOKIE)?.value;
    if(action==="resume"&&access&&remaining(access)>60){
      try{const user=await authenticatedUser(access);if(user)return reply({token:"",refreshToken:"",expiresIn:remaining(access),user});}catch{return reply({error:"Account service unavailable."},502);}
    }
    const refresh=request.cookies.get(REFRESH_COOKIE)?.value||(typeof body.refreshToken==="string"?body.refreshToken:"");
    if(!refresh||refresh.length>4096)return reply({error:"Sign in again."},401);
    try {
      const res=await cloudFetch("/auth/v1/token?grant_type=refresh_token",{method:"POST",body:JSON.stringify({refresh_token:refresh})});
      if(!res.ok)return reply({error:res.status===429?"Too many attempts. Try again later.":"Session refresh failed."},res.status===429?429:res.status>=500?502:401);
      const data=await res.json();
      if(typeof data.access_token!=="string"||typeof data.refresh_token!=="string"||typeof data.expires_in!=="number")return reply({error:"Invalid session."},502);
      const user=await authenticatedUser(data.access_token);
      if(!user)return reply({error:"Sign in again."},401);
      return sessionReply(data,user);
    } catch {return reply({error:"Account service unavailable."},502);}
  }
  if(action==="logout"){
    const token=request.cookies.get(ACCESS_COOKIE)?.value??tokenFrom(request);
    try{if(token)await cloudFetch("/auth/v1/logout?scope=local",{method:"POST"},token);}catch{/* browser discards token even if upstream fails */}
    return clearSession();
  }
  if((action!=="signup"&&action!=="login")||typeof email!=="string"||email.length>254||!/^\S+@\S+\.\S+$/.test(email)||typeof password!=="string"||password.length>128||password.length<(action==="signup"?10:1))return reply({error:"Enter a valid email and password (10+ characters for a new account)."},400);
  try{
    let path=action==="signup"?"/auth/v1/signup":"/auth/v1/token?grant_type=password";
    if(action==="signup"){
      const site=process.env.CAMPUS_AUTH_SITE_URL;
      try{
        const redirect=site?new URL("/account",site):null;
        if(redirect&&redirect.protocol==="https:"&&redirect.origin===new URL(request.url).origin)path+="?redirect_to="+encodeURIComponent(redirect.href);
      }catch{}
    }
    const res=await cloudFetch(path,{method:"POST",body:JSON.stringify({email:email.trim(),password})});
    if(!res.ok){
      const failure=authFailure(action,res.status,await res.json().catch(()=>null));
      console.error("Campus auth "+action+" failed",{status:res.status,code:failure.code});
      return reply({error:failure.error},failure.status);
    }
    const data=await res.json();
    if(action==="signup"){
      if(typeof data.access_token==="string"&&typeof data.refresh_token==="string"&&typeof data.expires_in==="number"){
        const user=await authenticatedUser(data.access_token);
        if(user)return sessionReply(data,user);
      }
      console.error("Campus auth signup returned no session",{status:res.status,code:"no_session"});
      return reply({error:"Registration is not finishing setup right now. Try signing in with the email and password you just used, or contact us through Help and support if that fails."},502);
    }
    if(typeof data.access_token!=="string"||typeof data.refresh_token!=="string"||typeof data.expires_in!=="number")return reply({error:"Unable to sign in. Check your email and password."},401);
    const user=await authenticatedUser(data.access_token);
    if(!user)return reply({error:"Unable to sign in. Check your email and password."},401);
    return sessionReply(data,user);
  }catch{return reply({error:"Account service unavailable. Try again later."},502);}
}
