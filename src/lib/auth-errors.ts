export type AuthFailure={error:string;status:number;code:string};
function fields(payload:unknown){
 const p=payload&&typeof payload==="object"&&!Array.isArray(payload)?payload as Record<string,unknown>:{};
 const raw=[p.error_code,p.code,p.error].find(v=>typeof v==="string") as string|undefined;
 const code=raw&&/^[a-z0-9_]{1,64}$/.test(raw)?raw:"unknown";
 const text=[p.msg,p.message,p.error_description].find(v=>typeof v==="string") as string|undefined;
 return {code,text:(text??"").toLowerCase()};
}
export function authFailure(action:"signup"|"login",status:number,payload:unknown):AuthFailure{
 const {code,text}=fields(payload);
 const has=(...parts:string[])=>parts.some(part=>text.includes(part));
 if(code==="captcha_failed"||has("captcha"))return {code,status:400,error:(action==="signup"?"Registration":"Sign-in")+" needs a security check this page cannot complete yet. Please contact us through Help and support."};
 if(status===429||code==="over_email_send_rate_limit")return {code,status:429,error:code==="over_email_send_rate_limit"?"Too many confirmation emails have been sent. Wait a while, then try again.":"Too many attempts. Wait a few minutes, then try again."};
 if(code==="over_request_rate_limit"||has("rate limit"))return {code,status:429,error:"Too many attempts. Wait a few minutes, then try again."};
 if(has("error sending","failed to send","sending confirmation","smtp","mailer"))return {code,status:502,error:"Your account could not be finished because the confirmation email failed to send. Try again later, or contact us through Help and support if it keeps happening."};
 if(code==="signup_disabled"||code==="email_provider_disabled"||has("signups not allowed","signup is disabled","signups are disabled"))return {code,status:503,error:"Registration is paused right now. Please try again later, or contact us through Help and support."};
 if(action==="signup"&&(code==="user_already_exists"||code==="email_exists"||has("already registered","already exists")))return {code,status:409,error:"That email is already registered. Try signing in, or use Forgot password if you cannot remember your password."};
 if(code==="weak_password"||has("password should","password is too weak","weak password","known to be weak","pwned","leaked"))return {code,status:400,error:"That password was rejected. Use at least 10 characters, avoid common or leaked passwords, and try a short phrase you can remember."};
 if(code==="email_address_invalid"||has("unable to validate email","invalid email","email address is invalid","invalid format"))return {code,status:400,error:"That email address was rejected. Check the spelling, or try a different email address."};
 if(action==="login"&&(code==="email_not_confirmed"||has("email not confirmed")))return {code,status:403,error:"This account did not finish setup, so sign-in is blocked. Please contact us through Help and support so we can fix the account."};
 if(code==="user_banned"||has("user is banned"))return {code,status:403,error:"This account cannot sign in. Please contact us through Help and support."};
 if(action==="login")return {code,status:401,error:"Unable to sign in. Check your email and password."};
 return {code,status:status>=500?502:400,error:"Registration failed for a reason we could not identify. Try again in a few minutes, or contact us through Help and support if it keeps happening."};
}
