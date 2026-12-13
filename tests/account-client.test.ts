import {describe,it,expect,afterEach} from "vitest";
import {locked} from "@/lib/account-client";

const original=Object.getOwnPropertyDescriptor(globalThis,"navigator");
function stubLocks(request:unknown){
 Object.defineProperty(globalThis,"navigator",{value:{locks:{request}},configurable:true});
}
afterEach(()=>{
 if(original)Object.defineProperty(globalThis,"navigator",original);
 else delete (globalThis as Record<string,unknown>).navigator;
});

describe("account client lock",()=>{
 it("runs without the lock when another tab holds it too long",async()=>{
  stubLocks((_name:string,options:{signal:AbortSignal})=>new Promise((_resolve,reject)=>{
   options.signal.addEventListener("abort",()=>reject(Object.assign(new Error("aborted"),{name:"AbortError"})));
  }));
  let runs=0;
  const result=await locked(async()=>{runs++;return "signed-in";});
  expect(result).toBe("signed-in");
  expect(runs).toBe(1);
 },10000);
 it("does not rerun work that started and then failed",async()=>{
  stubLocks((_name:string,_options:unknown,callback:()=>Promise<unknown>)=>callback());
  let runs=0;
  await expect(locked(async()=>{runs++;throw Object.assign(new Error("aborted"),{name:"AbortError"});})).rejects.toThrow("aborted");
  expect(runs).toBe(1);
 });
 it("runs directly when Web Locks are unavailable",async()=>{
  Object.defineProperty(globalThis,"navigator",{value:{},configurable:true});
  await expect(locked(async()=>"ok")).resolves.toBe("ok");
 });
});
