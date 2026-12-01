"use client";
import {createContext,useContext,useEffect,useRef,useState,type ReactNode} from "react";
import {useStore,merge} from "./store";
import {accountRequest,AccountError} from "./account-client";
import {canonicalWorkspace,syncDecision,type SyncBase} from "./sync-policy";
import {validateWorkspace} from "./workspace-validation";
export type Backup={workspace:unknown;revision:number;updated_at:string};
type Mode="paused"|"ready"|"saving"|"saved"|"offline"|"conflict"|"error";
type Sync={enabled:boolean;status:Mode;message:string;backup:Backup|null;loaded:boolean;busy:boolean;refresh:()=>Promise<void>;save:()=>Promise<void>;restore:()=>Promise<void>;remove:()=>Promise<void>;toggle:(value:boolean)=>void;forgetLocal:()=>void};
const Context=createContext<Sync|null>(null);
export function useCloudSync(){const v=useContext(Context);if(!v)throw new Error("Missing sync provider");return v;}
function checkedBackup(v:unknown):Backup|null{
 if(v===null)return null;
 const b=v as Backup;
 if(!b||!validateWorkspace(b.workspace)||!Number.isSafeInteger(b.revision)||b.revision<1||typeof b.updated_at!=="string")throw new Error("Unsupported cloud backup.");
 return b;
}
function asBase(b:Backup|null):SyncBase|null{return b?{revision:b.revision,snapshot:canonicalWorkspace(merge(b.workspace))}:null;}
export function CloudSyncProvider({children}:{children:ReactNode}){
 const {ownerId,state,storageWarning,importJson}=useStore();
 const key="lordic-campus-sync:"+ownerId;
 const [enabled,setEnabled]=useState(false);
 const [status,setStatus]=useState<Mode>("paused");
 const [message,setMessage]=useState("");
 const [backup,setBackup]=useState<Backup|null>(null);
 const [loaded,setLoaded]=useState(false);
 const [busy,setBusy]=useState(false);
 const base=useRef<SyncBase|null>(null);
 const active=useRef(false), running=useRef(false), auto=useRef(false);
 const latest=useRef({state,storageWarning,importJson});latest.current={state,storageWarning,importJson};
 const saveMeta=()=>{
  try{localStorage.setItem(key,JSON.stringify({enabled:auto.current,base:base.current}));}
  catch{auto.current=false;setEnabled(false);setStatus("error");setMessage("Sync metadata could not be stored. Export your work.");}
 };
 const remember=(b:Backup|null,snapshot?:string)=>{
  base.current=b?asBase(b):snapshot===undefined?null:{revision:0,snapshot};saveMeta();
 };
 const toggle=(value:boolean)=>{
  if(value&&(!base.current||!loaded||latest.current.storageWarning)){setMessage("Save or restore a cloud backup successfully before enabling auto-sync.");return;}
  auto.current=value;setEnabled(value);setStatus(value?"ready":"paused");setMessage(value?"Automatic sync is on.":"Automatic sync is paused.");saveMeta();
 };
 const forgetLocal=()=>{auto.current=false;base.current=null;setEnabled(false);setStatus("paused");setMessage("Local sync history cleared. Cloud backup unchanged.");try{localStorage.removeItem(key);}catch{setMessage("Could not clear local sync history; clear browser site data if using a shared device.");}};
 const run=async(task:()=>Promise<void>)=>{
  if(!ownerId||running.current||!active.current)return;
  running.current=true;setBusy(true);setMessage("");
  try{await task();}
  catch(e){if(active.current){const conflict=e instanceof AccountError&&e.status===409;setStatus(conflict?"conflict":navigator.onLine?"error":"offline");setMessage(e instanceof Error?e.message:"Cloud operation failed.");if(conflict){auto.current=false;setEnabled(false);saveMeta();}}}
  finally{running.current=false;if(active.current)setBusy(false);}
 };
 const fetchBackup=async()=>checkedBackup((await accountRequest("workspace","GET",undefined,ownerId!)).backup);
 const refresh=()=>run(async()=>{const b=await fetchBackup();if(!active.current)return;setBackup(b);setLoaded(true);setMessage("Cloud backup refreshed.");});
 const upload=async(revision:number,workspace:unknown)=>{
  if(!validateWorkspace(workspace))throw new Error("Invalid local workspace.");
  const b=checkedBackup((await accountRequest("workspace","PUT",{workspace,revision},ownerId!)).backup);
  if(!b)throw new Error("Cloud did not return a saved backup.");
  if(!active.current)return;
  setBackup(b);setLoaded(true);remember(b);setStatus("saved");setMessage("Progress saved to cloud.");
 };
 const save=()=>run(async()=>{if(!loaded)throw new Error("Refresh cloud status first.");if(latest.current.storageWarning)throw new Error("Resolve the local storage conflict first.");setStatus("saving");await upload(backup?.revision??0,latest.current.state);});
 const apply=(b:Backup)=>{
  const err=latest.current.importJson(JSON.stringify(b.workspace));if(err)throw new Error(err);
  setBackup(b);setLoaded(true);remember(b);setStatus("saved");setMessage("Cloud progress restored.");
 };
 const restore=()=>run(async()=>{const before=canonicalWorkspace(latest.current.state);if(!backup||!loaded||latest.current.storageWarning)throw new Error("No usable backup or local storage conflict.");const b=await fetchBackup();if(!active.current)return;if(!b||b.revision!==backup.revision||canonicalWorkspace(b.workspace)!==canonicalWorkspace(backup.workspace))throw new AccountError("Cloud changed. Refresh and review before restoring.",409);if(latest.current.storageWarning||before!==canonicalWorkspace(latest.current.state))throw new AccountError("Local work changed while restoring. Export it and retry.",409);apply(b);});
 const remove=()=>run(async()=>{if(!backup||!loaded)throw new Error("No cloud backup.");auto.current=false;setEnabled(false);saveMeta();await accountRequest("workspace","DELETE",{revision:backup.revision},ownerId!);if(!active.current)return;setBackup(null);setLoaded(true);remember(null);setStatus("paused");setMessage("Cloud backup deleted; local work remains.");});
 const tick=()=>run(async()=>{
  if(!auto.current||!base.current||latest.current.storageWarning)return;
  if(!navigator.onLine){setStatus("offline");return;}
  const b=await fetchBackup();if(!active.current||!auto.current||latest.current.storageWarning)return;
  setBackup(b);setLoaded(true);
  const snapshot=canonicalWorkspace(latest.current.state),remote=asBase(b);
  const decision=syncDecision(snapshot,remote,base.current);
  if(decision==="conflict"){
   auto.current=false;setEnabled(false);saveMeta();setStatus("conflict");setMessage("Local and cloud progress differ, or the cloud backup was deleted. Review both versions before choosing save or restore.");return;
  }
  if(decision==="save"){setStatus("saving");await upload(b?.revision??0,latest.current.state);}
  else if(decision==="restore"&&b){
   // An open editor can have unsaved local form drafts. Never silently replace it.
   auto.current=false;setEnabled(false);saveMeta();setStatus("conflict");setMessage("A newer cloud copy is available. Save or export open drafts, then review and restore it in Account.");
  }
  else {remember(b,snapshot);setStatus("saved");}
 });
 const tickRef=useRef(tick);tickRef.current=tick;
 const refreshRef=useRef(refresh);refreshRef.current=refresh;
 useEffect(()=>{
  active.current=true;
  if(!ownerId)return()=>{active.current=false;};
  try{const meta=JSON.parse(localStorage.getItem(key)??"null");if(meta?.base&&Number.isSafeInteger(meta.base.revision)&&typeof meta.base.snapshot==="string"){base.current=meta.base;auto.current=meta.enabled===true;setEnabled(auto.current);setStatus(auto.current?"ready":"paused");}}catch{}
  const initial=window.setTimeout(()=>{if(auto.current)void tickRef.current();else void refreshRef.current();},0);
  // Stagger checks across clients to avoid synchronized bursts.
  const interval=window.setInterval(()=>{if(auto.current&&document.visibilityState==="visible")void tickRef.current();},45000+Math.floor(Math.random()*15000));
  const online=()=>{if(auto.current)void tickRef.current();};
  window.addEventListener("online",online);
  return()=>{active.current=false;window.clearTimeout(initial);window.clearInterval(interval);window.removeEventListener("online",online);};
 },[ownerId,key]);
 useEffect(()=>{if(storageWarning&&auto.current){auto.current=false;setEnabled(false);setStatus("conflict");setMessage(storageWarning);saveMeta();}},[storageWarning]);
 return <Context.Provider value={{enabled,status,message,backup,loaded,busy,refresh,save,restore,remove,toggle,forgetLocal}}>{children}</Context.Provider>;
}
