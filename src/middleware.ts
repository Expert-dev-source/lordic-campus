import {NextRequest,NextResponse} from "next/server";
import {ACCESS_COOKIE,publicPage} from "./lib/access-policy";
import {authenticatedUser,cloudFetch} from "./lib/campus-cloud";
export async function middleware(req:NextRequest){
 const path=req.nextUrl.pathname;
 const examApi=path.startsWith("/api/exams/");
 if(!examApi&&publicPage(path))return NextResponse.next();
 const token=req.cookies.get(ACCESS_COOKIE)?.value;
 const deny=(status:number)=>{
  if(examApi)return NextResponse.json({error:status===403?"Access denied.":"Sign in to continue."},{status,headers:{"Cache-Control":"no-store"}});
  const url=req.nextUrl.clone();url.pathname=status===403?"/dashboard":"/account";url.search="";if(status!==403)url.searchParams.set("next",path+req.nextUrl.search);
  const res=NextResponse.redirect(url);res.headers.set("Cache-Control","private, no-store");return res;
 };
 if(!token)return deny(401);
 try{
  const user=await authenticatedUser(token);if(!user)return deny(401);
  if(path==="/admin"||path.startsWith("/admin/")){const check=await cloudFetch("/rest/v1/rpc/campus_operator_overview",{method:"POST",body:"{}"},token);if(!check.ok)return deny(403);}
  const res=NextResponse.next();res.headers.set("Cache-Control","private, no-store");return res;
 }catch{return examApi?NextResponse.json({error:"Account service unavailable."},{status:503,headers:{"Cache-Control":"no-store"}}):new NextResponse("Account service temporarily unavailable. Reconnect and reload.",{status:503,headers:{"Cache-Control":"no-store"}});}
}
export const config={matcher:["/dashboard/:path*","/engineering/:path*","/courses/:path+","/curriculum/:path*","/academic/:path*","/lessons/:path*","/coding-lab/:path*","/ide/:path*","/math-lab/:path*","/projects/:path*","/peer-review/:path*","/community/:path*","/assessments/:path*","/classwork/:path*","/assignments/:path*","/exams/:path*","/api/exams/:path*","/revision/:path*","/progress/:path*","/grades/:path*","/schedule/:path*","/notes/:path*","/resources/:path*","/career/:path*","/settings/:path*","/tutor/:path*","/admin/:path*"]};
