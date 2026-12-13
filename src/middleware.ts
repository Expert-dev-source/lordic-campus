import {NextRequest,NextResponse} from "next/server";
import {SESSION_COOKIE,protectedPage} from "./lib/access-policy";
import {hashToken} from "./lib/campus-auth-core";
import {isOperator,sessionUser} from "./lib/campus-data";
import {fixtureMode} from "./lib/campus-db";

export const runtime="nodejs";

export async function middleware(req:NextRequest){
 const path=req.nextUrl.pathname;
 const examApi=path.startsWith("/api/exams/");
 if(!examApi&&!protectedPage(path))return NextResponse.next();
 const token=req.cookies.get(SESSION_COOKIE)?.value;
 const deny=(status:number)=>{
  if(examApi)return NextResponse.json({error:status===403?"Access denied.":"Sign in to continue."},{status,headers:{"Cache-Control":"no-store"}});
  const url=req.nextUrl.clone();
  url.pathname=status===403?"/dashboard":"/account";
  url.search="";
  if(status!==403)url.searchParams.set("next",path+req.nextUrl.search);
  const res=NextResponse.redirect(url);
  res.headers.set("Cache-Control","private, no-store");
  return res;
 };
 if(!token||!/^[A-Za-z0-9_-]{40,64}$/.test(token))return deny(401);
 if(fixtureMode()){
  if(path==="/admin"||path.startsWith("/admin/")){
   const fixtureUser=await sessionUser(hashToken(token));
   if(!fixtureUser||!await isOperator(fixtureUser.id))return deny(403);
  }
  const res=NextResponse.next();
  res.headers.set("Cache-Control","private, no-store");
  return res;
 }
 try{
  const user=await sessionUser(hashToken(token));
  if(!user)return deny(401);
  if(user.mustChangePassword&&path!=="/account"){
   if(examApi)return NextResponse.json({error:"Change your temporary password first."},{status:403,headers:{"Cache-Control":"no-store"}});
   const url=req.nextUrl.clone();url.pathname="/account";url.search="";url.searchParams.set("change","1");
   const res=NextResponse.redirect(url);res.headers.set("Cache-Control","private, no-store");return res;
  }
  if((path==="/admin"||path.startsWith("/admin/"))&&!await isOperator(user.id))return deny(403);
  const res=NextResponse.next();
  res.headers.set("Cache-Control","private, no-store");
  return res;
 }catch{
  return examApi
   ?NextResponse.json({error:"Account service unavailable."},{status:503,headers:{"Cache-Control":"no-store"}})
   :new NextResponse("Account service temporarily unavailable. Reconnect and reload.",{status:503,headers:{"Cache-Control":"no-store"}});
 }
}
export const config={
 matcher:["/api/exams/:path*","/((?!api/|_next/static/|_next/image/|favicon\\.ico|.*\\..*).*)"],
};
