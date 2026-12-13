import {describe,it,expect,beforeAll} from "vitest";
import {
 hashPassword,verifyPassword,newRecoveryCode,hashRecoveryCode,recoveryCodeMatches,
 newSessionToken,hashToken,passwordProblem,normalizeEmail,
} from "@/lib/campus-auth-core";

describe("campus auth core",()=>{
 it("hashes passwords with salt and verifies only the right one",async()=>{
  const a=await hashPassword("correct horse battery");
  const b=await hashPassword("correct horse battery");
  expect(a).not.toBe(b);
  expect(a).not.toContain("correct horse");
  expect(await verifyPassword("correct horse battery",a)).toBe(true);
  expect(await verifyPassword("wrong horse battery",a)).toBe(false);
  expect(await verifyPassword("correct horse battery","garbage")).toBe(false);
 });
 it("recovery codes are grouped, hashed and case tolerant",()=>{
  const code=newRecoveryCode();
  expect(code).toMatch(/^[A-Z0-9]{4}(-[A-Z0-9]{4}){4}$/);
  const hash=hashRecoveryCode(code);
  expect(hash).not.toContain(code.replaceAll("-",""));
  expect(recoveryCodeMatches(code.toLowerCase(),hash)).toBe(true);
  expect(recoveryCodeMatches(code.replaceAll("-",""),hash)).toBe(true);
  expect(recoveryCodeMatches(newRecoveryCode(),hash)).toBe(false);
 });
 it("session tokens are opaque and stored hashed",()=>{
  const token=newSessionToken();
  expect(token.length).toBeGreaterThanOrEqual(43);
  expect(hashToken(token)).toHaveLength(64);
  expect(hashToken(token)).not.toContain(token);
  expect(newSessionToken()).not.toBe(token);
 });
 it("rejects short and guessable passwords, normalizes email",()=>{
  expect(passwordProblem("a@example.test","short")).toBeTruthy();
  expect(passwordProblem("a@example.test","password123")).toBeTruthy();
  expect(passwordProblem("student@example.test","student")).toBeTruthy();
  expect(passwordProblem("a@example.test","a long phrase here")).toBeNull();
  expect(normalizeEmail("  Student@Example.TEST ")).toBe("student@example.test");
 });
});

describe("campus account routes on the fixture",()=>{
 let POST:(req:Request)=>Promise<Response>;
 let workspaceGET:(req:Request)=>Promise<Response>;
 let workspacePUT:(req:Request)=>Promise<Response>;
 const origin="http://localhost:3100";
 const call=(body:unknown,cookie="")=>POST(new Request(origin+"/api/account/session",{
  method:"POST",headers:{"Content-Type":"application/json",origin,...(cookie?{cookie}:{})},
  body:JSON.stringify(body),
 }));
 const cookieOf=(res:Response)=>res.headers.get("set-cookie")?.split(";")[0]??"";
 beforeAll(async()=>{
  process.env.DATABASE_URL="fixture";
  delete process.env.VERCEL;
  POST=(await import("@/app/api/account/session/route")).POST as unknown as typeof POST;
  const ws=await import("@/app/api/account/workspace/route");
  workspaceGET=ws.GET as typeof workspaceGET;
  workspacePUT=ws.PUT as typeof workspacePUT;
 });
 it("registers with immediate sign-in and a one-time recovery code, no email step",async()=>{
  const email="new-"+Date.now()+"@example.test";
  const res=await call({action:"signup",email,password:"a long phrase here"});
  expect(res.status).toBe(200);
  const data=await res.json();
  expect(data.user.email).toBe(email);
  expect(data.recoveryCode).toMatch(/^[A-Z0-9]{4}(-[A-Z0-9]{4}){4}$/);
  expect(JSON.stringify(data)).not.toContain("a long phrase");
  expect(cookieOf(res)).toContain("campus_session_v1=");
  const again=await call({action:"signup",email,password:"a long phrase here"});
  expect(again.status).toBe(409);
  const out=await call({action:"logout"},cookieOf(res));
  expect(out.status).toBe(200);
  const resume=await call({action:"resume"},cookieOf(res));
  expect(resume.status).toBe(401);
 });
 it("login errors do not reveal whether the account exists",async()=>{
  const missing=await call({action:"login",email:"nobody-"+Date.now()+"@example.test",password:"a long phrase here"});
  const wrong=await call({action:"login",email:"student@example.test",password:"not the password"});
  expect(missing.status).toBe(401);
  expect(wrong.status).toBe(401);
  expect((await missing.json()).error).toBe((await wrong.json()).error);
 });
 it("recovery code resets the password, rotates the code and revokes sessions",async()=>{
  const email="recover-"+Date.now()+"@example.test";
  const signup=await call({action:"signup",email,password:"first long phrase"});
  const {recoveryCode}=await signup.json();
  const oldCookie=cookieOf(signup);
  const bad=await call({action:"recover",email,recoveryCode:"AAAA-AAAA-AAAA-AAAA-AAAA",password:"second long phrase"});
  expect(bad.status).toBe(401);
  expect((await bad.json()).error).not.toContain(email);
  const reset=await call({action:"recover",email,recoveryCode,password:"second long phrase"});
  expect(reset.status).toBe(200);
  const data=await reset.json();
  expect(data.recoveryCode).not.toBe(recoveryCode);
  expect((await call({action:"resume"},oldCookie)).status).toBe(401);
  expect((await call({action:"login",email,password:"first long phrase"})).status).toBe(401);
  expect((await call({action:"login",email,password:"second long phrase"})).status).toBe(200);
  expect((await call({action:"recover",email,recoveryCode,password:"third long phrase"})).status).toBe(401);
 });
 it("rate limits repeated failed logins without blocking normal sign-in first",async()=>{
  const email="limited-"+Date.now()+"@example.test";
  await call({action:"signup",email,password:"a long phrase here"});
  let status=0;
  for(let i=0;i<12;i++)status=(await call({action:"login",email,password:"wrong wrong wrong"})).status;
  expect(status).toBe(429);
 });
 it("cloud backup is only visible to its owner",async()=>{
  const a="owner-a-"+Date.now()+"@example.test";
  const b="owner-b-"+Date.now()+"@example.test";
  const signupA=await call({action:"signup",email:a,password:"a long phrase here"});
  const userA=(await signupA.json()).user;
  const cookieA=cookieOf(signupA);
  const workspace={version:1};
  const put=await workspacePUT(new Request(origin+"/api/account/workspace",{
   method:"PUT",headers:{"Content-Type":"application/json",origin,cookie:cookieA,"x-campus-user":userA.id},
   body:JSON.stringify({workspace,revision:0}),
  }));
  expect(put.status).toBe(200);
  const signupB=await call({action:"signup",email:b,password:"a long phrase here"});
  const userB=(await signupB.json()).user;
  const cookieB=cookieOf(signupB);
  const readB=await workspaceGET(new Request(origin+"/api/account/workspace",{headers:{cookie:cookieB,"x-campus-user":userB.id}}));
  expect((await readB.json()).backup).toBeNull();
  const forged=await workspaceGET(new Request(origin+"/api/account/workspace",{headers:{cookie:cookieB,"x-campus-user":userA.id}}));
  expect(forged.status).toBe(401);
 });
});

describe("pre-fix cohort and operator recovery",()=>{
 it("flags only accounts created before the recovery code fix",async()=>{
  const {registeredBeforeRecoveryFix}=await import("@/lib/campus-auth-core");
  expect(registeredBeforeRecoveryFix("2026-12-13T00:24:00.000Z")).toBe(true);
  expect(registeredBeforeRecoveryFix("2026-12-13T00:36:00.000Z")).toBe(false);
  expect(registeredBeforeRecoveryFix("2026-12-13T01:32:00.000Z")).toBe(false);
  expect(registeredBeforeRecoveryFix(undefined)).toBe(false);
  expect(registeredBeforeRecoveryFix("not-a-date")).toBe(false);
 });
 it("only operators can reset, temporary password forces a change",async()=>{
  process.env.DATABASE_URL="fixture";
  delete process.env.VERCEL;
  const origin="http://localhost:3100";
  const session=(await import("@/app/api/account/session/route")).POST as unknown as (req:Request)=>Promise<Response>;
  const operator=(await import("@/app/api/account/operator/route")).POST as unknown as (req:Request)=>Promise<Response>;
  const call=(fn:(req:Request)=>Promise<Response>,path:string,body:unknown,cookie="")=>fn(new Request(origin+path,{
   method:"POST",headers:{"Content-Type":"application/json",origin,...(cookie?{cookie}:{})},
   body:JSON.stringify(body),
  }));
  const cookieOf=(res:Response)=>res.headers.get("set-cookie")?.split(";")[0]??"";
  const target="locked-"+Date.now()+"@example.test";
  const signup=await call(session,"/api/account/session",{action:"signup",email:target,password:"original long phrase"});
  expect(signup.status).toBe(200);
  const targetCookie=cookieOf(signup);
  // A normal signed-in student is not an operator.
  const denied=await call(operator,"/api/account/operator",{action:"reset-password",email:target},targetCookie);
  expect(denied.status).toBe(403);
  const anonymous=await call(operator,"/api/account/operator",{action:"reset-password",email:target});
  expect(anonymous.status).toBe(401);
  // Fixture operator account resets the locked-out student.
  const opLogin=await call(session,"/api/account/session",{action:"login",email:"student@example.test",password:"fixture-password"});
  expect(opLogin.status).toBe(200);
  const opData=await opLogin.clone().json();
  expect(opData.user.createdAt).toBe("2026-12-13T00:24:00.000Z");
  const opCookie=cookieOf(opLogin);
  const missing=await call(operator,"/api/account/operator",{action:"reset-password",email:"ghost-"+Date.now()+"@example.test"},opCookie);
  expect(missing.status).toBe(404);
  const reset=await call(operator,"/api/account/operator",{action:"reset-password",email:target},opCookie);
  expect(reset.status).toBe(200);
  const {data}=await reset.json();
  expect(data.email).toBe(target);
  expect(data.temporaryPassword).toMatch(/^[A-Z0-9]{4}(-[A-Z0-9]{4}){3}$/);
  expect(data.recoveryCode).toMatch(/^[A-Z0-9]{4}(-[A-Z0-9]{4}){4}$/);
  // Old session and old password are dead.
  expect((await call(session,"/api/account/session",{action:"resume"},targetCookie)).status).toBe(401);
  expect((await call(session,"/api/account/session",{action:"login",email:target,password:"original long phrase"})).status).toBe(401);
  // Temporary password signs in but flags a forced change.
  const tempLogin=await call(session,"/api/account/session",{action:"login",email:target,password:data.temporaryPassword});
  expect(tempLogin.status).toBe(200);
  const tempData=await tempLogin.clone().json();
  expect(tempData.user.mustChangePassword).toBe(true);
  const tempCookie=cookieOf(tempLogin);
  const changed=await call(session,"/api/account/session",{action:"change",currentPassword:data.temporaryPassword,password:"my own long phrase"},tempCookie);
  expect(changed.status).toBe(200);
  const relogin=await call(session,"/api/account/session",{action:"login",email:target,password:"my own long phrase"});
  expect(relogin.status).toBe(200);
  expect((await relogin.json()).user.mustChangePassword).toBe(false);
  expect((await call(session,"/api/account/session",{action:"login",email:target,password:data.temporaryPassword})).status).toBe(401);
 });
});
