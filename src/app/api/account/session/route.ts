import { authenticatedUser, cloudFetch, config, isObject, readJson, reply, sameOrigin, tokenFrom } from "@/lib/campus-cloud";
export const dynamic="force-dynamic";
export async function GET(request:Request) {
  if(!config())return reply({configured:false},503);
  const token=tokenFrom(request);
  if(!token)return reply({configured:true,user:null});
  try {
    const user=await authenticatedUser(token);
    return user?reply({configured:true,user}):reply({configured:true,user:null},401);
  } catch {return reply({error:"Account service unavailable."},502);}
}
export async function POST(request:Request) {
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
    const token=tokenFrom(request);
    if(!token||typeof password!=="string"||password.length<10||password.length>128)return reply({error:"Enter a new password of 10–128 characters."},400);
    try{
      const user=await authenticatedUser(token);
      if(!user)return reply({error:"Reset link expired. Request another one."},401);
      const res=await cloudFetch("/auth/v1/user",{method:"PUT",body:JSON.stringify({password})},token);
      if(!res.ok)return reply({error:"Password could not be updated. Request a new link or choose a stronger password."},400);
      try{await cloudFetch("/auth/v1/logout?scope=global",{method:"POST"},token);}catch{}
      return reply({ok:true});
    }catch{return reply({error:"Recovery service unavailable."},502);}
  }
  if(action==="refresh"){
    if(typeof body.refreshToken!=="string"||!body.refreshToken||body.refreshToken.length>4096)return reply({error:"Sign in again."},401);
    try {
      const res=await cloudFetch("/auth/v1/token?grant_type=refresh_token",{method:"POST",body:JSON.stringify({refresh_token:body.refreshToken})});
      if(!res.ok)return reply({error:res.status===429?"Too many attempts. Try again later.":"Session refresh failed."},res.status===429?429:res.status>=500?502:401);
      const data=await res.json();
      if(typeof data.access_token!=="string"||typeof data.refresh_token!=="string"||typeof data.expires_in!=="number")return reply({error:"Invalid session."},502);
      const user=await authenticatedUser(data.access_token);
      if(!user)return reply({error:"Sign in again."},401);
      return reply({token:data.access_token,refreshToken:data.refresh_token,expiresIn:data.expires_in,user});
    } catch {return reply({error:"Account service unavailable."},502);}
  }
  if(action==="logout"){
    const token=tokenFrom(request);
    try{if(token)await cloudFetch("/auth/v1/logout?scope=local",{method:"POST"},token);}catch{/* browser discards token even if upstream fails */}
    return reply({ok:true});
  }
  if((action!=="signup"&&action!=="login")||typeof email!=="string"||email.length>254||!/^\S+@\S+\.\S+$/.test(email)||typeof password!=="string"||password.length>128||password.length<(action==="signup"?10:1))return reply({error:"Enter a valid email and password (10+ characters for a new account)."},400);
  try{
    const path=action==="signup"?"/auth/v1/signup":"/auth/v1/token?grant_type=password";
    const res=await cloudFetch(path,{method:"POST",body:JSON.stringify({email:email.trim(),password})});
    if(res.status===429)return reply({error:"Too many attempts. Try again later."},429);
    if(!res.ok)return reply({error:action==="login"?"Unable to sign in. Check your email confirmation and credentials.":"Unable to register. Try signing in or check your email."},400);
    const data=await res.json();
    if(action==="signup")return reply({message:"If registration is available, check your email for confirmation, then sign in."});
    if(typeof data.access_token!=="string"||typeof data.refresh_token!=="string"||typeof data.expires_in!=="number")return reply({error:"No valid session returned."},502);
    const user=await authenticatedUser(data.access_token);
    if(!user)return reply({error:"Confirm your email before signing in."},401);
    return reply({token:data.access_token,refreshToken:data.refresh_token,expiresIn:data.expires_in,user});
  }catch{return reply({error:"Account service unavailable. Try again later."},502);}
}
