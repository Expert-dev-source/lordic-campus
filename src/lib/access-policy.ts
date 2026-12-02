export function publicPage(path:string){return ["/","/courses","/preview","/account","/account/reset","/help","/getting-started","/upcoming-courses"].includes(path.replace(/\/$/,"")||"/");}
export function safeReturn(value:string|null|undefined){
 if(!value||value.length>1000||!value.startsWith("/")||value.startsWith("//")||/[\\\u0000-\u001f]/.test(value))return "/dashboard";
 try{const u=new URL(value,"https://campus.invalid");if(u.origin!=="https://campus.invalid"||publicPage(u.pathname)||u.pathname.startsWith("/api/")||u.pathname.startsWith("/_next/"))return "/dashboard";return u.pathname+u.search+u.hash;}catch{return "/dashboard";}
}
export const ACCESS_COOKIE="campus_access_v3";
export const REFRESH_COOKIE="campus_refresh_v3";
