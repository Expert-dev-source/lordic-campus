"use client";
import React,{createContext,useCallback,useContext,useEffect,useMemo,useRef,useState} from "react";
import {validateWorkspace} from "./workspace-validation";
import {DEFAULT_STATE,merge,type State} from "./state";
import {getSession,subscribeSession,resumeSession} from "./account-client";
export * from "./state";
export const GUEST_KEY="lordic-campus-v1";
export const workspaceKey=(id:string|null)=>id?GUEST_KEY+":student:"+id:GUEST_KEY;
type Ctx={state:State;ready:boolean;ownerId:string|null;storageWarning:string|null;update:(fn:(s:State)=>State)=>void;reset:()=>void;importJson:(json:string)=>string|null;exportJson:()=>string;recoverRaw:()=>string|null};
const StoreCtx=createContext<Ctx|null>(null);
export function StoreProvider({children}:{children:React.ReactNode}){
 const [owner,setOwner]=useState<string|null|undefined>(undefined);
 useEffect(()=>{let live=true;const read=()=>{if(live)setOwner(getSession()?.user.id??null);};const unsubscribe=subscribeSession(read);void resumeSession().catch(()=>{}).finally(read);return()=>{live=false;unsubscribe();};},[]);
 if(owner===undefined)return <div className="p-8 text-center text-ink-500" role="status">Opening your workspace…</div>;
 return <ScopedStore key={owner??"guest"} ownerId={owner}>{children}</ScopedStore>;
}
function ScopedStore({children,ownerId}:{children:React.ReactNode;ownerId:string|null}){
 const key=workspaceKey(ownerId);
 const [state,setState]=useState<State>(DEFAULT_STATE),[ready,setReady]=useState(false),[storageWarning,setStorageWarning]=useState<string|null>(null);
 const latest=useRef(state);latest.current=state;
 const lastWrite=useRef<string|null>(null),blocked=useRef(false),initialized=useRef(false),rawRecovery=useRef<string|null>(null);
 const flush=useCallback(()=>{
  if(!initialized.current||blocked.current)return;
  try{
   if(localStorage.getItem(key)!==lastWrite.current){blocked.current=true;setStorageWarning("Another tab changed this workspace. Export your work and reload.");return;}
   const raw=JSON.stringify(latest.current);
   if(raw!==lastWrite.current){localStorage.setItem(key,raw);lastWrite.current=raw;}
   setStorageWarning(null);
  }catch{setStorageWarning("Could not save to this browser. Export your work before leaving.");}
 },[key]);
 useEffect(()=>{
  if(!initialized.current){
   try{
    const raw=localStorage.getItem(key);lastWrite.current=raw;
    if(raw){
     rawRecovery.current=raw;
     const value=JSON.parse(raw);
     if(validateWorkspace(value)){const restored=merge(value);latest.current=restored;setState(restored);rawRecovery.current=null;}
     else{blocked.current=true;setStorageWarning("Stored data has an unsupported format. Download the original stored data in Settings before resetting.");}
    }
   }catch{blocked.current=true;setStorageWarning("Stored data could not be opened. Download the original stored data if available, or export your current work.");}
   initialized.current=true;setReady(true);
  }
  const changed=(e:StorageEvent)=>{if(e.key===key||e.key===null){if(e.newValue!==lastWrite.current){blocked.current=true;setStorageWarning("This workspace changed in another tab. Export unsaved work and reload before saving again.");}}};
  const visibility=()=>{if(document.visibilityState==="hidden")flush();};
  window.addEventListener("storage",changed);window.addEventListener("pagehide",flush);document.addEventListener("visibilitychange",visibility);
  return()=>{flush();window.removeEventListener("storage",changed);window.removeEventListener("pagehide",flush);document.removeEventListener("visibilitychange",visibility);};
 },[key,flush]);
 useEffect(()=>{if(!ready)return;const timer=window.setTimeout(flush,300);return()=>window.clearTimeout(timer);},[ready,state,flush]);
 const update=useCallback((fn:(s:State)=>State)=>setState(s=>fn(s)),[]);
 const reset=useCallback(()=>{
  // Reset is invoked only after explicit confirmation in Settings.
  try{localStorage.removeItem(key);lastWrite.current=null;blocked.current=false;rawRecovery.current=null;latest.current=DEFAULT_STATE;setState(DEFAULT_STATE);setStorageWarning(null);}
  catch{setStorageWarning("Browser storage could not be cleared. Clear site data manually if needed.");}
 },[key]);
 const exportJson=useCallback(()=>JSON.stringify(latest.current,null,2),[]);
 const recoverRaw=useCallback(()=>rawRecovery.current,[]);
 const importJson=useCallback((json:string)=>{
  try{const v=JSON.parse(json);if(!validateWorkspace(v))return "This file is not a supported Lordic Campus export.";if(blocked.current)return "Local storage is blocked. Export the original data and clear or reload this workspace before importing.";setState(merge(v));return null;}catch{return "The file could not be read.";}
 },[]);
 const value=useMemo(()=>({state,ready,ownerId,storageWarning,update,reset,exportJson,importJson,recoverRaw}),[state,ready,ownerId,storageWarning,update,reset,exportJson,importJson,recoverRaw]);
 return <StoreCtx.Provider value={value}>{ready?children:<div className="p-8 text-center text-ink-500" role="status">Loading your workspace…</div>}</StoreCtx.Provider>;
}
export function useStore(){const c=useContext(StoreCtx);if(!c)throw new Error("useStore must be used inside StoreProvider");return c;}
