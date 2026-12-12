export function canonicalWorkspace(value:unknown):string {
 function normalize(v:unknown):unknown {
  if(Array.isArray(v))return v.map(normalize);
  if(v&&typeof v==="object")return Object.fromEntries(Object.entries(v).sort(([a],[b])=>a<b?-1:a>b?1:0).map(([k,x])=>[k,normalize(x)]));
  return v;
 }
 return JSON.stringify(normalize(value));
}
export type SyncBase={revision:number;snapshot:string};
export function syncDecision(local:string,remote:SyncBase|null,base:SyncBase|null):"idle"|"save"|"restore"|"conflict" {
 if(!base)return "conflict";
 if(!remote)return base.revision===0?(local===base.snapshot?"idle":"save"):"conflict";
 if(local===remote.snapshot)return "idle";
 if(remote.revision===base.revision&&remote.snapshot===base.snapshot)return local===base.snapshot?"idle":"save";
 if(local===base.snapshot)return "restore";
 return "conflict";
}
