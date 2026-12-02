"use client";
import Link from "next/link";
import {publicPage} from "@/lib/access-policy";
import {usePathname} from "next/navigation";
import {useEffect,useRef,useState} from "react";
import {useStore} from "@/lib/store";
import {useCloudSync} from "@/lib/cloud-sync";
import {NAV_GROUPS,NAV,MOBILE_NAV,activeRoute,searchNavigation,type NavItem} from "@/lib/navigation";

const ICONS:Record<string,string>={
 home:"M3 10l9-7 9 7v10h-6v-6H9v6H3z",route:"M5 5h4v4H5z M15 15h4v4h-4z M7 9v4a4 4 0 0 0 4 4h4 M17 15V9a4 4 0 0 0-4-4h-2",calendar:"M4 6h16v15H4z M8 3v6 M16 3v6 M4 11h16",book:"M12 6c-3-3-7-3-9-2v15c3-1 6-1 9 2 3-3 6-3 9-2V4c-2-1-6-1-9 2z M12 6v15",layers:"M3 8l9-5 9 5-9 5z M3 12l9 5 9-5 M3 16l9 5 9-5",file:"M6 3h8l4 4v14H6z M14 3v5h4 M9 13h6 M9 17h6",spark:"M12 3l2 7 7 2-7 2-2 7-2-7-7-2 7-2z",link:"M10 7l2-2a4 4 0 0 1 6 6l-2 2 M14 17l-2 2a4 4 0 0 1-6-6l2-2 M9 15l6-6",code:"M8 6l-6 6 6 6 M16 6l6 6-6 6 M14 4l-4 16",terminal:"M3 5h18v14H3z M7 9l4 3-4 3 M13 15h4",math:"M6 5h12 M7 12h10 M6 19h12 M12 8v8",folder:"M3 7h7l2 2h9v11H3z",people:"M9 11a4 4 0 1 0 0-8 4 4 0 0 0 0 8z M2 21v-3a7 7 0 0 1 14 0v3 M17 5a3 3 0 0 1 0 6 M18 14a5 5 0 0 1 4 5v2",check:"M4 12l5 5L20 6",clock:"M12 22a10 10 0 1 0 0-20 10 10 0 0 0 0 20z M12 6v6l4 2",refresh:"M20 8a8 8 0 0 0-14-3L3 8 M3 3v5h5 M4 16a8 8 0 0 0 14 3l3-3 M21 21v-5h-5",chart:"M4 3v17h17 M8 16v-4 M13 16V8 M18 16V5",briefcase:"M3 8h18v12H3z M8 8V4h8v4 M3 12h18",user:"M12 11a4 4 0 1 0 0-8 4 4 0 0 0 0 8z M4 21v-2a8 8 0 0 1 16 0v2",settings:"M4 6h16 M4 12h16 M4 18h16 M8 4v4 M16 10v4 M10 16v4",search:"M10 18a8 8 0 1 0 0-16 8 8 0 0 0 0 16z M16 16l6 6",menu:"M4 6h16 M4 12h16 M4 18h16"
};
function Icon({name,className=""}:{name:string;className?:string}){return <svg className={className+" shrink-0"} width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.65" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d={ICONS[name]??ICONS.file}/></svg>;}
function Logo(){return <Link href="/dashboard" className="flex min-w-0 items-center gap-3"><svg width="36" height="36" className="shrink-0" viewBox="0 0 64 64" aria-hidden="true"><rect width="64" height="64" rx="14" fill="#d1aa3a"/><path d="M20 14v30h24" fill="none" stroke="#0f1730" strokeWidth="7" strokeLinecap="round" strokeLinejoin="round"/><circle cx="44" cy="20" r="4" fill="#0f1730"/></svg><span className="min-w-0"><span className="block truncate text-base font-semibold tracking-tight text-white">Lordic Campus</span><span className="block text-[10px] font-medium uppercase tracking-[0.16em] text-ink-300">Engineering school</span></span></Link>;}
function NavLink({item,path,onNavigate}:{item:NavItem;path:string;onNavigate?:()=>void}){
 const active=activeRoute(path,item.href)&&!NAV.some(other=>other.href!==item.href&&other.href.startsWith(item.href+"/")&&activeRoute(path,other.href));
 return <Link href={item.href} aria-current={active?"page":undefined} onClick={onNavigate} className={"flex min-h-10 items-center gap-3 rounded-lg px-3 py-2 text-sm transition "+(active?"bg-gold-400 font-semibold text-ink-950":"text-ink-200 hover:bg-ink-800 hover:text-white")}><Icon name={item.icon}/><span>{item.label}</span></Link>;
}
function Navigation({path,onNavigate}:{path:string;onNavigate?:()=>void}){
 return <nav aria-label="Primary navigation" className="space-y-5">{NAV_GROUPS.map(g=><section key={g.label} aria-label={g.label}><p className="mb-1.5 px-3 text-[10px] font-semibold uppercase tracking-widest text-ink-400">{g.label}</p><div className="space-y-0.5">{g.items.map(n=><NavLink key={n.href} item={n} path={path} onNavigate={onNavigate}/>)}</div></section>)}</nav>;
}
export default function Shell({children}:{children:React.ReactNode}){
 const path=usePathname(),isIde=path==="/ide";
 const {ownerId,state,storageWarning}=useStore();
 const sync=useCloudSync();
 const menu=useRef<HTMLDialogElement>(null),search=useRef<HTMLDialogElement>(null),searchInput=useRef<HTMLInputElement>(null);
 const [query,setQuery]=useState("");
 const current=NAV.filter(n=>activeRoute(path,n.href)).sort((a,b)=>b.href.length-a.href.length)[0];
 const openSearch=()=>{setQuery("");if(search.current&&!search.current.open)search.current.showModal();requestAnimationFrame(()=>searchInput.current?.focus());};
 const openMenu=()=>{if(menu.current&&!menu.current.open)menu.current.showModal();};
 useEffect(()=>{menu.current?.close();search.current?.close();},[path]);
 useEffect(()=>{const handler=(e:KeyboardEvent)=>{if((e.ctrlKey||e.metaKey)&&e.key.toLowerCase()==="k"){e.preventDefault();menu.current?.close();openSearch();}};window.addEventListener("keydown",handler);return()=>window.removeEventListener("keydown",handler);},[]);
 useEffect(()=>{if(!ownerId&&!publicPage(path)){window.location.replace("/account?next="+encodeURIComponent(window.location.pathname+window.location.search));}},[ownerId,path]);
 if(!ownerId){
  if(!publicPage(path))return <main id="main" className="p-6 text-center" role="status">Opening sign-in…</main>;
  return <div className="min-h-dvh bg-paper"><header className="border-b border-slate-200 bg-white"><div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-3 px-4 py-3"><Link href="/" className="flex items-center gap-2 font-semibold tracking-tight"><span className="grid h-9 w-9 place-items-center rounded-lg bg-gold-400 text-ink-950">L</span>Lordic Campus</Link><nav aria-label="Public navigation" className="flex items-center gap-3 text-sm"><Link href="/courses">Courses</Link><Link href="/help">Help</Link><Link href="/account" className="btn btn-sm btn-primary">Sign in</Link></nav></div></header><main id="main" className="mx-auto max-w-6xl px-4 py-6 sm:py-10">{children}</main></div>;
 }
 const status=ownerId?(sync.enabled?"Cloud sync · "+sync.status:sync.status==="conflict"?"Sync conflict":"Local student workspace"):"Guest workspace";
 return <div className="min-h-screen bg-paper lg:grid lg:grid-cols-[248px_minmax(0,1fr)]">
  <aside className="no-print sticky top-0 hidden h-[100dvh] min-h-0 flex-col border-r border-ink-800 bg-ink-950 px-3 py-5 lg:flex">
   <div className="px-2"><Logo/><button type="button" onClick={openSearch} className="mt-6 flex w-full items-center gap-2 rounded-lg border border-ink-700 bg-ink-900 px-3 py-2.5 text-left text-sm text-ink-200"><Icon name="search"/><span className="flex-1">Find a page</span><kbd className="rounded border border-ink-700 px-1 text-[10px]">Ctrl K</kbd></button></div>
   <div className="mt-6 min-h-0 flex-1 overflow-y-auto overscroll-contain pr-1"><Navigation path={path}/></div>
   <Link href="/account" className="mt-4 flex min-w-0 items-center gap-3 rounded-xl border border-ink-700 bg-ink-900 p-3"><span className="grid h-9 w-9 shrink-0 place-items-center rounded-full bg-gold-400 font-semibold text-ink-950">{state.profile.name.trim().slice(0,1).toUpperCase()||<Icon name="user"/>}</span><span className="min-w-0 flex-1"><span className="block truncate text-sm font-medium text-white">{state.profile.name||"Student workspace"}</span><span className="block truncate text-xs text-ink-300">{status}</span></span></Link>
  </aside>
  <div className="min-w-0">
   <header className="no-print sticky top-0 z-30 flex min-h-14 items-center justify-between gap-2 border-b border-slate-200 bg-white px-3 sm:px-6 lg:min-h-16">
    <div className="hidden min-w-0 lg:block"><p className="text-xs text-ink-500">Your workspace</p><p className="truncate text-sm font-semibold">{current?.label??"Study space"}</p></div>
    <div className="flex min-w-0 items-center gap-2 lg:hidden"><button type="button" aria-label="Open navigation" onClick={openMenu} className="grid h-10 w-10 shrink-0 place-items-center rounded-lg text-ink-800 hover:bg-ink-50"><Icon name="menu"/></button><span className="truncate text-sm font-semibold">{current?.label??"Lordic Campus"}</span></div>
    <div className="flex shrink-0 items-center gap-2"><button type="button" onClick={openSearch} aria-label="Find a page" className="grid h-10 w-10 place-items-center rounded-lg text-ink-800 hover:bg-ink-50"><Icon name="search"/></button>{path!=="/account"&&<Link href="/account" aria-label={ownerId?"Student account":"Sign in"} className="grid h-10 w-10 place-items-center rounded-full bg-ink-50 text-ink-800"><Icon name="user"/></Link>}</div>
   </header>
   <main id="main" className={"min-w-0 "+(isIde?"px-2 pb-5 pt-3 sm:px-4":"px-3 pb-[calc(5rem+env(safe-area-inset-bottom,0px))] pt-4 sm:px-6 lg:pb-10 lg:pt-7")}><div className={isIde?"mx-auto max-w-[1800px]":"mx-auto max-w-6xl"}>
    {storageWarning&&<p role="alert" className="mb-4 rounded-lg border border-amber-300 bg-amber-50 p-3 text-sm">{storageWarning} <Link href="/settings" className="underline">Export data</Link></p>}
    {ownerId&&sync.status==="conflict"&&<p role="alert" className="mb-4 rounded-lg border border-amber-300 bg-amber-50 p-3 text-sm">Cloud sync needs your attention. <Link href="/account" className="underline">Review both copies</Link></p>}
    {children}</div></main>
  </div>
  {!isIde&&<nav aria-label="Quick navigation" className="no-print fixed inset-x-0 bottom-0 z-30 grid grid-cols-5 border-t border-slate-200 bg-white px-2 pt-1 lg:hidden" style={{paddingBottom:"env(safe-area-inset-bottom, 0px)"}}>{MOBILE_NAV.map(n=><Link key={n.href} href={n.href} aria-current={activeRoute(path,n.href)?"page":undefined} className={"flex min-h-12 flex-col items-center justify-center gap-0.5 rounded-md text-[10px] "+(activeRoute(path,n.href)?"font-semibold text-ink-950 bg-gold-50":"text-ink-500")}><Icon name={n.icon}/>{n.short??n.label}</Link>)}<button type="button" onClick={openMenu} className="flex min-h-12 flex-col items-center justify-center gap-0.5 text-[10px] text-ink-500"><Icon name="menu"/>More</button></nav>}
  <dialog ref={menu} aria-label="Campus navigation" className="fixed inset-y-0 left-0 right-auto m-0 h-[100dvh] max-h-none w-[min(320px,90vw)] max-w-none bg-ink-950 p-4 text-white backdrop:bg-black/55"><div className="mb-5 flex items-center justify-between gap-2"><Logo/><button type="button" aria-label="Close navigation" className="min-h-10 px-2 text-sm" onClick={()=>menu.current?.close()}>Close</button></div><button className="mb-5 flex w-full items-center gap-2 rounded-lg border border-ink-700 px-3 py-3 text-sm" onClick={()=>{menu.current?.close();openSearch();}}><Icon name="search"/>Find a page</button><Navigation path={path} onNavigate={()=>menu.current?.close()}/></dialog>
  <dialog ref={search} aria-label="Find a campus page" className="w-[calc(100%-2rem)] max-w-xl rounded-2xl border border-ink-100 bg-white p-4 shadow-xl backdrop:bg-black/50"><div className="flex items-center justify-between gap-2"><h2 className="font-semibold">Find a page</h2><button className="btn btn-sm" onClick={()=>search.current?.close()}>Close</button></div><input ref={searchInput} aria-label="Search campus navigation" value={query} onChange={e=>setQuery(e.target.value)} placeholder="Search courses, code, exams…" className="input mt-3"/><div className="mt-3 max-h-[55dvh] space-y-1 overflow-y-auto">{searchNavigation(query).map(n=><Link key={n.href} href={n.href} onClick={()=>search.current?.close()} className="flex min-h-12 items-center gap-3 rounded-lg border border-ink-100 p-3 hover:bg-ink-50"><Icon name={n.icon}/><span><span className="block text-sm font-semibold">{n.label}</span><span className="block text-xs text-ink-500">{n.description}</span></span></Link>)}{!searchNavigation(query).length&&<p className="muted p-3">No matching pages. Try another term.</p>}</div></dialog>
 </div>;
}
