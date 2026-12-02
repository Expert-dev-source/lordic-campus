"use client";
import {useEffect,useRef,useState} from "react";
import Link from "next/link";
import {useStore,uid} from "@/lib/store";
import {FILES,WEB_TEMPLATES,MAX_FILE,exportWebsite,parseProject,indentForLine,findCode,type WebProject} from "@/lib/ide-project";
type FileKey=typeof FILES[number]["key"];
type Log={level:string;message:string};
const WIDTHS=[{label:"Fit",width:0},{label:"Phone",width:375},{label:"Tablet",width:768},{label:"Desktop",width:1280}];
export default function WebIDE(){
 const {state,update,storageWarning}=useStore();
 const [selected,setSelected]=useState("");
 const [file,setFile]=useState<FileKey>("html");
 const [pane,setPane]=useState<"code"|"preview"|"console">("code");
 const [width,setWidth]=useState(0);
 const [logs,setLogs]=useState<Log[]>([]);
 const [run,setRun]=useState<{id:string;project:WebProject;owner:string}|null>(null);
 const [notice,setNotice]=useState("");
 const [template,setTemplate]=useState("counter"),[query,setQuery]=useState(""),[focus,setFocus]=useState(false),[showFind,setShowFind]=useState(false);
 const projectMenu=useRef<HTMLDetailsElement>(null),createMenu=useRef<HTMLDetailsElement>(null);
 const upload=useRef<HTMLInputElement>(null),ack=useRef<string|null>(null);
 const [previewReady,setPreviewReady]=useState(false);
 const sent=useRef<string|null>(null);
 const frame=useRef<HTMLIFrameElement>(null);
 const editor=useRef<HTMLTextAreaElement>(null);
 const gutter=useRef<HTMLDivElement>(null);
 const projects=Object.entries(state.ide);
 const id=state.ide[selected]?selected:projects[0]?.[0];
 const project=id?state.ide[id]:undefined;
 const dirty=!!run&&!!project&&(run.owner!==id||run.project.html!==project.html||run.project.css!==project.css||run.project.js!==project.js);
 const edit=(patch:Partial<WebProject>)=>{if(!id)return;update(s=>s.ide[id]?{...s,ide:{...s.ide,[id]:{...s.ide[id],...patch,updatedAt:Date.now()}}}:s);};
 function create(imported?:WebProject){
  if(projects.length>=8){setNotice("Eight projects maximum. Export and remove an older project first.");return;}
  const key=uid("web");
  update(s=>({...s,ide:{...s.ide,[key]:{...(imported??WEB_TEMPLATES[template]),name:imported?.name??WEB_TEMPLATES[template].name+" "+(projects.length+1),updatedAt:Date.now()}}}));
  setSelected(key);setFile("html");setRun(null);setLogs([]);setPane("code");setNotice("");createMenu.current?.removeAttribute("open");projectMenu.current?.removeAttribute("open");
 }
 function execute(){
  if(!project||!id)return;
  sent.current=null;ack.current=null;setNotice("");setLogs([]);setPreviewReady(false);setRun({id:uid("preview"),project:{...project},owner:id});setPane("preview");
 }
 function stop(){setRun(null);setPreviewReady(false);setNotice("Preview stopped.");}
 function saveFile(contents:string,name:string,mime:string){const url=URL.createObjectURL(new Blob([contents],{type:mime}));const a=document.createElement("a");a.href=url;a.download=name;a.click();setTimeout(()=>URL.revokeObjectURL(url),1000);}
 function download(){
  if(!project)return;
  const url=URL.createObjectURL(new Blob([exportWebsite(project)],{type:"text/html"}));
  const a=document.createElement("a");a.href=url;a.download=(project.name.replace(/[^a-zA-Z0-9_-]+/g,"-").slice(0,60)||"website")+".html";a.click();setTimeout(()=>URL.revokeObjectURL(url),1000);
 }
 useEffect(()=>{
  if(!run)return;
  const listener=(event:MessageEvent)=>{
   if(event.source!==frame.current?.contentWindow||event.origin!=="null"||event.data?.kind!=="ide-console"||event.data.run!==run.id||typeof event.data.message!=="string"||!["log","info","warn","error","debug"].includes(event.data.level))return;
   if(event.data.level==="info"&&event.data.message==="Preview started."){ack.current=run.id;setPreviewReady(true);}
   setLogs(old=>old.length>=150?old:[...old,{level:event.data.level,message:event.data.message.slice(0,2000)}]);
  };
  window.addEventListener("message",listener);
  const timeout=window.setTimeout(()=>{if(ack.current!==run.id){setNotice("Preview did not acknowledge startup. Check Console, then run again.");setPreviewReady(false);}},15000);
  return()=>{window.removeEventListener("message",listener);window.clearTimeout(timeout);};
 },[run]);
 useEffect(()=>{
  const listener=(e:KeyboardEvent)=>{if((e.ctrlKey||e.metaKey)&&e.key==="Enter"){e.preventDefault();execute();}};
  window.addEventListener("keydown",listener);return()=>window.removeEventListener("keydown",listener);
 });
 function insert(text:string,offset=text.length){
  if(!project)return;
  const el=editor.current;
  if(!el)return;
  const start=el.selectionStart,end=el.selectionEnd;
  const value=project[file].slice(0,start)+text+project[file].slice(end);
  if(value.length>MAX_FILE)return;
  edit({[file]:value});
  requestAnimationFrame(()=>{el.focus();el.setSelectionRange(start+offset,start+offset);});
 }
 return <div className="min-w-0 space-y-3">
  <div className="flex items-center justify-between gap-2"><div className="min-w-0"><h1 className="text-xl font-semibold tracking-tight sm:text-2xl">Campus Code</h1><p className="hidden text-sm text-slate-500 sm:block">Your browser-based web workspace</p></div><Link href="/coding-lab" className="shrink-0 text-sm font-medium text-ink-700 underline underline-offset-4">All labs</Link></div>
  <section className={(focus?"fixed inset-0 z-50 overflow-auto rounded-none":"overflow-hidden rounded-xl")+" border border-slate-700 bg-slate-900 text-slate-100 shadow-sm"} aria-label="Web development IDE">
   <div className="border-b border-slate-700 bg-slate-800 px-2 py-2 sm:px-3">
    <div className="flex min-w-0 items-center gap-2">
     {project?<select aria-label="Open project" className="min-h-10 w-0 min-w-0 flex-1 truncate rounded-md border border-slate-600 bg-slate-900 px-2 text-base text-white sm:max-w-xs" value={id} onChange={e=>{setSelected(e.target.value);setRun(null);setLogs([]);setFile("html");setPane("code");}}>{projects.map(([k,p])=><option key={k} value={k}>{p.name}</option>)}</select>:<span className="min-w-0 flex-1 text-sm font-medium">Projects</span>}
     {project&&<button className="min-h-10 shrink-0 rounded-md bg-emerald-600 px-3 text-sm font-semibold text-white" onClick={execute}>▶ Run</button>}
     <details ref={createMenu} className="relative shrink-0"><summary aria-label="New project" className="flex min-h-10 cursor-pointer list-none items-center rounded-md border border-slate-600 px-3 text-sm font-semibold marker:content-none" title="New project">+<span className="ml-1 hidden sm:inline">New</span></summary><div className="absolute right-0 top-full z-20 mt-2 w-[min(16rem,80vw)] rounded-lg border border-slate-600 bg-slate-900 p-3 shadow-xl"><label className="block text-xs text-slate-300" htmlFor="ide-template">Starter template</label><select id="ide-template" className="mt-2 min-h-11 w-full rounded-md border border-slate-600 bg-slate-950 px-2 text-base" value={template} onChange={e=>setTemplate(e.target.value)}>{Object.entries(WEB_TEMPLATES).map(([k,v])=><option key={k} value={k}>{v.name}</option>)}</select><button className="mt-2 min-h-11 w-full rounded-md bg-amber-400 px-3 text-sm font-semibold text-slate-950" disabled={projects.length>=8} onClick={()=>create()}>Create project</button><button className="mt-2 min-h-11 w-full rounded-md border border-slate-600 px-3 text-sm" disabled={projects.length>=8} onClick={()=>{createMenu.current?.removeAttribute("open");upload.current?.click();}}>Import project</button></div></details>
     <input ref={upload} hidden type="file" accept=".json,application/json" onChange={async e=>{const f=e.target.files?.[0];e.target.value="";if(!f)return;try{if(f.size>200000)throw Error("Project file is too large.");const p=parseProject(await f.text());if(!p)throw Error("Invalid Campus Code project file.");create(p);}catch(e){setNotice(e instanceof Error?e.message:"Could not import project.");}}}/>
     {project&&<details ref={projectMenu} className="relative shrink-0"><summary aria-label="Project actions" title="Project actions" className="grid h-10 w-10 cursor-pointer list-none place-items-center rounded-md border border-slate-600 text-lg marker:content-none">⋯</summary><div className="absolute right-0 top-full z-20 mt-2 w-[min(16rem,80vw)] space-y-1 rounded-lg border border-slate-600 bg-slate-900 p-2 shadow-xl"><label className="block px-2 pt-1 text-xs text-slate-400">Rename project<input aria-label="Project name" className="mt-1 w-full rounded border border-slate-600 bg-slate-950 px-2 py-2 text-base text-white" maxLength={80} value={project.name} onChange={e=>edit({name:e.target.value.trimStart()||"Untitled"})}/></label>{[{label:"Stop preview",disabled:!run,fn:stop},{label:"Export HTML",fn:download},{label:"Export project",fn:()=>saveFile(JSON.stringify(project,null,2),"campus-project.json","application/json")},{label:focus?"Exit focus":"Focus mode",fn:()=>setFocus(x=>!x)}].map(item=><button key={item.label} disabled={item.disabled} className="block min-h-10 w-full rounded px-2 text-left text-sm hover:bg-slate-800 disabled:opacity-40" onClick={()=>{projectMenu.current?.removeAttribute("open");item.fn();}}>{item.label}</button>)}<button className="block min-h-10 w-full rounded border-t border-slate-700 px-2 text-left text-sm text-red-300" onClick={()=>{projectMenu.current?.removeAttribute("open");if(!window.confirm("Remove this project from your workspace? Export it first if needed."))return;update(s=>{const next={...s.ide};delete next[id!];return {...s,ide:next};});setRun(null);setLogs([]);setSelected("");}}>Delete project</button></div></details>}
    </div>
    {project&&<div className="mt-1.5 flex min-w-0 items-center justify-between gap-2 px-1 text-[11px] text-slate-400"><span className="truncate">{storageWarning?"Save warning":"Saved locally"} · {projects.length}/8 projects</span>{focus&&<button className="shrink-0 py-1 text-amber-200" onClick={()=>setFocus(false)}>Exit focus</button>}</div>}
   </div>
   {!project?<div className="p-6 sm:p-10"><h2 className="text-xl font-semibold">Start your first project</h2><p className="mt-3 max-w-md text-sm leading-6 text-slate-300">A ready-to-run website with HTML, CSS and JavaScript is included. Change the text, style the page, and make the button do something new.</p><button className="mt-5 rounded-lg bg-amber-400 px-4 py-3 font-semibold text-slate-950" onClick={()=>create()}>Create starter project</button></div>:<>
    <div className="flex border-b border-slate-700 xl:hidden" aria-label="Workspace panels">{(["code","preview","console"] as const).map(p=><button key={p} aria-pressed={pane===p} className={"min-h-11 flex-1 text-sm capitalize "+(pane===p?"border-b-2 border-amber-400 bg-slate-800 text-amber-200":"text-slate-300")} onClick={()=>setPane(p)}>{p}{p==="console"&&logs.length?" ("+logs.length+")":""}</button>)}</div>
    <div className="grid min-w-0 xl:grid-cols-[minmax(0,1fr)_minmax(0,1fr)]">
     <div className={(pane==="code"?"block":"hidden")+" min-w-0 xl:block xl:border-r xl:border-slate-700"}>
      <div className="flex min-w-0 overflow-x-auto border-b border-slate-700 bg-slate-800" aria-label="Files">{FILES.map(f=><button key={f.key} aria-pressed={file===f.key} onClick={()=>setFile(f.key)} className={"min-h-10 min-w-0 flex-1 truncate border-r border-slate-700 px-2 font-mono text-[11px] sm:flex-none sm:px-3 sm:text-xs "+(file===f.key?"border-t-2 border-t-amber-400 bg-slate-950 text-white":"text-slate-300")}><span className={f.key==="html"?"text-orange-300":f.key==="css"?"text-sky-300":"text-yellow-300"}>{f.key==="html"?"<>":f.key==="css"?"#":"JS"}</span> {f.name}</button>)}</div>
      <div className="flex items-center justify-between gap-2 border-b border-slate-800 px-2 text-xs text-slate-400"><span className="truncate">{FILES.find(f=>f.key===file)?.name}</span><div className="flex shrink-0 gap-1"><button className="min-h-9 px-2 text-slate-200" aria-expanded={showFind} onClick={()=>setShowFind(x=>!x)}>Find</button><button className="min-h-9 px-2 text-slate-200" onClick={()=>saveFile(project[file],FILES.find(f=>f.key===file)!.name,"text/plain")}>Download</button></div></div>{showFind&&(<div className="flex items-center gap-2 border-b border-slate-700 p-2"><input aria-label="Find in file" placeholder="Find in file" className="min-w-0 flex-1 rounded border border-slate-600 bg-slate-950 px-2 py-2 text-base" value={query} onChange={e=>setQuery(e.target.value)}/><button className="min-h-10 rounded border border-slate-600 px-3 text-xs" disabled={!query} onClick={()=>{const el=editor.current;if(!el)return;const at=findCode(project[file],query,el.selectionEnd);if(at<0){setNotice("No match in this file.");return;}el.focus();el.setSelectionRange(at,at+query.length);setNotice("Match selected.");}}>Find next</button><button className="min-h-10 rounded px-2 text-xs" onClick={()=>setShowFind(false)}>Close</button></div>)}<div className="flex h-[clamp(260px,52dvh,560px)] min-w-0 bg-slate-950">
       <div ref={gutter} aria-hidden="true" className="w-8 shrink-0 overflow-hidden border-r border-slate-800 px-2 py-3 text-right font-mono text-xs leading-6 text-slate-500">{project[file].split("\n").map((_,i)=><div key={i}>{i+1}</div>)}</div>
       <textarea ref={editor} key={id+file} aria-label={FILES.find(f=>f.key===file)?.name+" editor"} className="min-w-0 flex-1 resize-none overflow-auto bg-transparent p-2 font-mono text-[16px] leading-6 text-emerald-100 outline-none sm:text-sm" wrap="off" spellCheck={false} autoCapitalize="off" autoCorrect="off" value={project[file]} maxLength={MAX_FILE} onScroll={e=>{if(gutter.current)gutter.current.scrollTop=e.currentTarget.scrollTop;}} onChange={e=>edit({[file]:e.target.value})} onKeyDown={e=>{if(e.key==="Tab"&&!e.shiftKey){e.preventDefault();insert("  ");}else if(e.key==="Enter"&&!e.ctrlKey&&!e.metaKey&&!e.nativeEvent.isComposing){e.preventDefault();insert(indentForLine(project[file],e.currentTarget.selectionStart));}else if(e.key==="Escape"){e.currentTarget.blur();setFocus(false);}}}/>
      </div>
      <div className="flex items-center gap-1 overflow-x-auto border-t border-slate-700 bg-slate-800 p-2" aria-label="Coding shortcut keys">{["  ","<",">","{","}","(",")","[","]",";","=",'"'].map((v,i)=><button key={i} className="min-h-10 min-w-9 shrink-0 rounded border border-slate-600 px-2 font-mono text-sm" onMouseDown={e=>e.preventDefault()} onClick={()=>insert(v)}>{v==="  "?"Tab":v}</button>)}</div>
      <div className="flex flex-wrap justify-between gap-2 bg-slate-900 px-3 py-2 text-xs text-slate-300"><span>{project[file].split("\n").length} lines · {project[file].length}/{MAX_FILE} chars</span><span>{storageWarning?"Local save warning":"Autosave to workspace"}</span></div>
     </div>
     <div className={(pane==="preview"?"block":"hidden")+" min-w-0 xl:block"}>
      <div className="flex flex-wrap items-center gap-1 border-b border-slate-700 bg-slate-800 p-2">{WIDTHS.map(v=><button key={v.width} aria-pressed={width===v.width} onClick={()=>setWidth(v.width)} className={"min-h-10 rounded px-2 text-xs "+(width===v.width?"bg-slate-600 font-medium text-white":"text-slate-300")}>{v.label}</button>)}<span className="ml-auto text-xs text-slate-400">{dirty?"Changes not run":run?previewReady?"Running":"Loading":"Stopped"}</span></div>
      <div className="h-[clamp(320px,55dvh,620px)] overflow-auto bg-slate-200 p-2">
       {run?<iframe key={run.id} ref={frame} title="Interactive website preview" sandbox="allow-scripts" referrerPolicy="no-referrer" src="/ide-sandbox.html" className="block h-full border-0 bg-white" style={{width:width||"100%",maxWidth:"none",minHeight:300}} onLoad={()=>{if(sent.current===run.id){setRun(null);setNotice("Preview stopped because it navigated or reloaded.");return;}sent.current=run.id;frame.current?.contentWindow?.postMessage({kind:"ide-run",run:run.id,html:run.project.html,css:run.project.css,js:run.project.js},"*");}}/>:<div className="grid h-full place-items-center text-center text-sm text-slate-600"><div><p>Run your project to see it here.</p><button className="mt-3 rounded bg-slate-900 px-4 py-2 text-white" onClick={execute}>Run preview</button></div></div>}
      </div>
      <p className="bg-slate-800 px-3 py-2 text-xs text-slate-300">{width?width+"px viewport · horizontal scrolling stays inside preview":"Fits available width"}</p>
     </div>
    </div>
    <div className={(pane==="console"?"block":"hidden")+" border-t border-slate-700 xl:block"}><div className="flex items-center justify-between bg-slate-800 px-3 py-2"><h2 className="text-xs font-semibold uppercase tracking-wide">Console</h2><button className="min-h-9 px-2 text-xs text-slate-300" onClick={()=>setLogs([])}>Clear</button></div><div className="max-h-48 min-h-24 overflow-auto p-3 font-mono text-xs" role="log" aria-label="Preview output">{logs.length?logs.map((l,i)=><p key={i} className={"whitespace-pre-wrap break-all py-1 "+(l.level==="error"?"text-red-300":l.level==="warn"?"text-amber-300":"text-slate-200")}>{l.level}: {l.message}</p>):<p className="text-slate-400">No console output yet.</p>}</div></div>
   </>}
  </section>
  {notice&&<p role="status" className="muted">{notice}</p>}
  <details className="rounded-lg border border-ink-100 bg-white p-3 text-sm"><summary className="cursor-pointer font-medium">About this workspace</summary><p className="muted mt-2">Projects are saved to your current student or guest workspace and included in enabled cloud backups. The preview has an isolated origin; resource loading and fetch requests are restricted by CSP; JavaScript may still navigate its own preview frame. Run only code you trust: a blocking loop in DOM JavaScript may freeze your tab. Exported HTML is executable when opened separately. This browser workspace supports three web files per project, portable project backups and a standalone HTML export. No package manager, native filesystem or server terminal is provided.</p></details>
  <div className="flex flex-wrap gap-2"><Link className="btn" href="/coding-lab/frontend">Guided frontend challenges</Link><Link className="btn" href="/coding-lab/javascript">JavaScript exercises</Link><Link className="btn" href="/coding-lab/typescript">TypeScript checker</Link></div>
 </div>;
}
