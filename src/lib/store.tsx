"use client";
import React,{createContext,useCallback,useContext,useEffect,useMemo,useRef,useState} from "react";
import { validateWorkspace } from "./workspace-validation";
import { DEFAULT_STATE,merge,type State } from "./state";
import { getSession,subscribeSession } from "./account-client";

export * from "./state";
export const GUEST_KEY="lordic-campus-v1";
export const workspaceKey=(id:string|null)=>id?GUEST_KEY+":student:"+id:GUEST_KEY;
type Ctx={state:State;ready:boolean;ownerId:string|null;storageWarning:string|null;update:(fn:(s:State)=>State)=>void;reset:()=>void;importJson:(json:string)=>string|null;exportJson:()=>string};
const StoreCtx=createContext<Ctx|null>(null);
export function StoreProvider({children}:{children:React.ReactNode}){
 const [owner,setOwner]=useState<string|null|undefined>(undefined);
 useEffect(()=>{
  const read=()=>setOwner(getSession()?.user.id??null);
  const unsubscribe=subscribeSession(read);read();
  return unsubscribe;
 },[]);
 if(owner===undefined)return <div className="p-8 text-center text-ink-500">Opening your workspace…</div>;
 return <ScopedStore key={owner??"guest"} ownerId={owner}>{children}</ScopedStore>;
}
function ScopedStore({children,ownerId}:{children:React.ReactNode;ownerId:string|null}){
 const key=workspaceKey(ownerId);
 const [state,setState]=useState<State>(DEFAULT_STATE);
 const [ready,setReady]=useState(false);
 const [storageWarning,setStorageWarning]=useState<string|null>(null);
 const lastWrite=useRef<string|null>(null);
 const blocked=useRef(false);
 useEffect(()=>{
  try{
   const raw=localStorage.getItem(key);lastWrite.current=raw;
   if(raw){const value=JSON.parse(raw);if(validateWorkspace(value))setState(merge(value));else{blocked.current=true;setStorageWarning("Stored data has an unsupported format. Export or recover it before replacing it.");}}
  }catch{blocked.current=true;setStorageWarning("Local storage is unavailable. Export your work before leaving.");}
  setReady(true);
  const changed=(e:StorageEvent)=>{if(e.key===key||e.key===null){if(e.newValue!==lastWrite.current){blocked.current=true;setStorageWarning("This workspace changed in another tab. Export any unsaved work and reload before continuing to save.");}}};
  window.addEventListener("storage",changed);return()=>window.removeEventListener("storage",changed);
 },[key]);
 useEffect(()=>{
  if(!ready||blocked.current)return;
  try{
   if(localStorage.getItem(key)!==lastWrite.current){blocked.current=true;setStorageWarning("Another tab changed this workspace. Export your work and reload.");return;}
   const raw=JSON.stringify(state);
   if(raw!==lastWrite.current){localStorage.setItem(key,raw);lastWrite.current=raw;}
  }catch{setStorageWarning("Could not save to this browser. Export your work before leaving.");}
 },[key,ready,state]);
 const update=useCallback((fn:(s:State)=>State)=>setState(s=>fn(s)),[]);
 const reset=useCallback(()=>setState(DEFAULT_STATE),[]);
 const exportJson=useCallback(()=>JSON.stringify(state,null,2),[state]);
 const importJson=useCallback((json:string)=>{
  try{const v=JSON.parse(json);if(!validateWorkspace(v))return "This file is not a supported Lordic Campus export.";setState(merge(v));return null;}catch{return "The file could not be read.";}
 },[]);
 const value=useMemo(()=>({state,ready,ownerId,storageWarning,update,reset,exportJson,importJson}),[state,ready,ownerId,storageWarning,update,reset,exportJson,importJson]);
 return <StoreCtx.Provider value={value}>{ready?children:<div className="p-8 text-center text-ink-500">Loading your workspace…</div>}</StoreCtx.Provider>;
}
export function useStore(){const c=useContext(StoreCtx);if(!c)throw new Error("useStore must be used inside StoreProvider");return c;}
