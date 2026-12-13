"use client";
import {useEffect,useState} from "react";
import Link from "next/link";
import {FRONTEND_LABS,type FrontendLab} from "@/data/frontend-labs";
import {previewDocument} from "@/lib/frontend-preview";
import {useStore,type FrontendProgress} from "@/lib/store";
import {PageHeader,ProgressBar,Badge} from "@/components/ui";
export default function FrontendStudio(){
 const {state,update}=useStore();
 const [id,setId]=useState("");
 const lab=FRONTEND_LABS.find(x=>x.id===id)??FRONTEND_LABS.find(x=>!state.frontend[x.id]?.reviewed)??FRONTEND_LABS[0];
 const done=FRONTEND_LABS.filter(x=>state.frontend[x.id]?.reviewed).length;
 return <div className="space-y-5"><PageHeader title="Frontend engineering studio" subtitle="Build responsive pages from scratch and inspect them at different screen widths." actions={<Link href="/ide" className="btn btn-gold">Open full IDE</Link>}/>
 <section className="card"><div className="flex justify-between gap-3"><h2 className="h3">HTML and CSS learning path</h2><Badge tone="gold">{done}/{FRONTEND_LABS.length} self-reviewed</Badge></div><div className="mt-3"><ProgressBar value={done/FRONTEND_LABS.length*100}/></div><label className="label mt-4" htmlFor="frontend-lab">Choose a challenge</label><select id="frontend-lab" className="input" value={lab.id} onChange={e=>setId(e.target.value)}>{FRONTEND_LABS.map((x,i)=><option key={x.id} value={x.id}>{i+1}. {x.title}{state.frontend[x.id]?.reviewed?" (reviewed)":""}</option>)}</select></section>
 <Editor key={lab.id} lab={lab} saved={state.frontend[lab.id]} save={v=>{setId(lab.id);update(s=>({...s,frontend:{...s.frontend,[lab.id]:v}}));}} next={()=>{setId(FRONTEND_LABS[FRONTEND_LABS.indexOf(lab)+1]?.id??lab.id);window.scrollTo({top:0});}}/>
 </div>;
}
function Editor({lab,saved,save,next}:{lab:FrontendLab;saved?:FrontendProgress;save:(v:FrontendProgress)=>void;next:()=>void}){
 const [html,setHtml]=useState(saved?.html??lab.html);
 const [css,setCss]=useState(saved?.css??lab.css);
 const [preview,setPreview]=useState("");
 useEffect(()=>{setPreview(previewDocument(saved?.html??lab.html,saved?.css??lab.css));},[lab.id]);
 const [width,setWidth]=useState(375);
 const [checks,setChecks]=useState<string[]>(saved?.reviewed?lab.criteria:[]);
 const [notice,setNotice]=useState("");
 const [tab,setTab]=useState<"html"|"css">("html");
 const edit=(value:string)=>{if(tab==="html")setHtml(value);else setCss(value);setChecks([]);setNotice("");};
 const persist=(reviewed:boolean)=>{save({html,css,reviewed,at:Date.now()});setNotice(reviewed?"Practice marked self-reviewed.":"Draft saved.");};
 return <article className="space-y-4"><section className="card"><h2 className="h2">{lab.title}</h2><p className="mt-3 leading-7">{lab.lesson}</p><h3 className="h3 mt-5">Build this</h3><p className="mt-2">{lab.task}</p></section>
 <div className="grid min-w-0 gap-4 xl:grid-cols-2"><section className="card min-w-0"><div className="flex gap-2"><button className={tab==="html"?"btn btn-primary":"btn"} onClick={()=>setTab("html")}>HTML</button><button className={tab==="css"?"btn btn-primary":"btn"} onClick={()=>setTab("css")}>CSS</button></div><label htmlFor="frontend-code" className="label mt-3">{tab.toUpperCase()} source</label><textarea id="frontend-code" className="editor min-h-80 rounded-xl" spellCheck={false} autoCapitalize="off" autoCorrect="off" value={tab==="html"?html:css} maxLength={20000} onChange={e=>edit(e.target.value)}/><div className="mt-3 flex flex-wrap gap-2"><button className="btn btn-gold" onClick={()=>{setPreview(previewDocument(html,css));setNotice("Preview updated.");}}>Run preview</button><button className="btn" onClick={()=>persist(false)}>Save draft</button><button className="btn" onClick={()=>{if(window.confirm("Reset this editor to the starter code?")){setHtml(lab.html);setCss(lab.css);setChecks([]);setPreview(previewDocument(lab.html,lab.css));setNotice("");}}}>Reset</button></div></section>
 <section className="card min-w-0"><h3 className="h3">Responsive preview</h3><div className="mt-3 flex flex-wrap gap-2">{[[375,"Phone"],[768,"Tablet"],[1200,"Desktop"]].map(([w,label])=><button key={w} className={width===w?"btn btn-primary btn-sm":"btn btn-sm"} aria-pressed={width===w} onClick={()=>setWidth(Number(w))}>{label}</button>)}</div><p className="muted mt-2">{width}px viewport. Scroll horizontally on smaller devices.</p><div className="mt-3 overflow-x-auto rounded-xl border border-ink-100 bg-ink-50 p-2"><iframe title="Static student HTML and CSS preview" sandbox="" referrerPolicy="no-referrer" srcDoc={preview} style={{width,height:480,maxWidth:"none"}} className="block border bg-white"/></div><p className="muted mt-3">Scripts, remote assets and form submission are disabled in this static preview. To test JavaScript or a Widgetflow embed, use the <Link href="/ide" className="underline">Campus Code IDE</Link>. Practise JavaScript logic in the <Link href="/coding-lab/javascript" className="underline">JavaScript laboratory</Link>.</p></section></div>
 <section className="card"><h3 className="h3">Review your work</h3><p className="muted mt-2">Run the preview and verify each criterion yourself; this is not automatic accessibility certification.</p>{lab.criteria.map(c=><label key={c} className="mt-2 flex gap-3 rounded-lg border border-ink-100 p-3 text-sm"><input type="checkbox" checked={checks.includes(c)} onChange={e=>setChecks(old=>e.target.checked?[...old,c]:old.filter(x=>x!==c))}/>{c}</label>)}<button className="btn btn-primary mt-4" disabled={checks.length!==lab.criteria.length||preview!==previewDocument(html,css)} onClick={()=>persist(true)}>Mark self-reviewed</button>{notice&&<p role="status" className="muted mt-2">{notice}</p>}</section>
 {FRONTEND_LABS.indexOf(lab)<FRONTEND_LABS.length-1&&<button className="btn btn-primary" onClick={next}>Next challenge →</button>}</article>;
}
