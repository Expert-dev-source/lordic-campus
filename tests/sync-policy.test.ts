import {describe,it,expect} from "vitest";
import {canonicalWorkspace,syncDecision} from "@/lib/sync-policy";
describe("workspace reconciliation",()=>{
 const base={revision:2,snapshot:"base"};
 it("saves only when remote is unchanged",()=>{
  expect(syncDecision("edit",base,base)).toBe("save");
  expect(syncDecision("base",base,base)).toBe("idle");
 });
 it("restores only when local is unchanged",()=>{
  expect(syncDecision("base",{revision:3,snapshot:"remote"},base)).toBe("restore");
 });
 it("stops when both sides changed, remote deleted or baseline unknown",()=>{
  expect(syncDecision("edit",{revision:3,snapshot:"remote"},base)).toBe("conflict");
  expect(syncDecision("base",null,base)).toBe("conflict");
  expect(syncDecision("edit",base,null)).toBe("conflict");
 });
 it("recognizes identical changes and canonical JSON key order",()=>{
  expect(syncDecision("same",{revision:3,snapshot:"same"},base)).toBe("idle");
  expect(canonicalWorkspace({z:[{b:1,a:2}],a:0})).toBe(canonicalWorkspace({a:0,z:[{a:2,b:1}]}));
  expect(canonicalWorkspace([1,2])).not.toBe(canonicalWorkspace([2,1]));
 });
});
