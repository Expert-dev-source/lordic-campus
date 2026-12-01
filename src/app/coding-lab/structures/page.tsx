"use client";
import {useState} from "react";
import Link from "next/link";
import {PageHeader,Badge} from "@/components/ui";
type Tree={value:number;left:Tree|null;right:Tree|null};
function insert(root:Tree|null,value:number):Tree{
 if(!root)return {value,left:null,right:null};
 if(value===root.value)return root;
 return value<root.value?{...root,left:insert(root.left,value)}:{...root,right:insert(root.right,value)};
}
function traverse(root:Tree|null):number[]{return root?[...traverse(root.left),root.value,...traverse(root.right)]:[];}
function find(root:Tree|null,value:number):number[]{const path:number[]=[];let node=root;while(node){path.push(node.value);if(node.value===value)break;node=value<node.value?node.left:node.right;}return path;}
function TreeView({node,path}:{node:Tree|null;path:number[]}){
 if(!node)return <span className="text-xs text-ink-400">∅</span>;
 return <div className="flex min-w-max flex-col items-center gap-2"><span className={`rounded-full border px-3 py-2 font-mono text-sm ${path.includes(node.value)?"border-gold-500 bg-gold-50":"border-ink-200 bg-white"}`}>{node.value}</span>{(node.left||node.right)&&<div className="flex items-start gap-4 border-t border-ink-200 pt-2"><div><span className="block text-center text-xs text-ink-500">L</span><TreeView node={node.left} path={path}/></div><div><span className="block text-center text-xs text-ink-500">R</span><TreeView node={node.right} path={path}/></div></div>}</div>;
}
export default function Structures(){
 const [kind,setKind]=useState<"stack"|"queue"|"tree">("stack");
 const [items,setItems]=useState<number[]>([]);
 const [tree,setTree]=useState<Tree|null>(null);
 const [input,setInput]=useState("5");
 const [path,setPath]=useState<number[]>([]);
 const [note,setNote]=useState("Choose an operation to begin.");
 const number=()=>{if(!/^-?\d+$/.test(input.trim())||!Number.isInteger(Number(input))||Math.abs(Number(input))>99){setNote("Enter an integer between -99 and 99.");return null;}return Number(input);};
 const add=()=>{const n=number();if(n===null)return;if(kind==="tree"){const values=traverse(tree);if(values.includes(n)){setNote("Duplicate ignored by this tree's unique-key rule.");return;}if(values.length>=12){setNote("This visualizer is limited to 12 nodes.");return;}setTree(insert(tree,n));setPath([]);setNote("Inserted "+n+" using comparisons with parent values.");}else{if(items.length>=12){setNote("This visualizer holds at most 12 items.");return;}setItems([...items,n]);setNote((kind==="stack"?"Pushed ":"Enqueued ")+n+".");}};
 const remove=()=>{if(!items.length){setNote("Underflow: the structure is empty.");return;}const index=kind==="stack"?items.length-1:0;setNote("Removed "+items[index]+".");setItems(kind==="stack"?items.slice(0,-1):items.slice(1));};
 const search=()=>{const n=number();if(n===null)return;const route=find(tree,n);setPath(route);setNote((route[route.length-1]===n?"Found ":"Not found: ")+n+". Visited "+(route.join(" → ")||"no nodes")+".");};
 return <div className="space-y-5"><PageHeader title="Data structures laboratory" subtitle="Operate on real structures and see how their rules affect behaviour." actions={<Link className="btn" href="/coding-lab">All labs</Link>}/>
 <section className="card"><div className="flex flex-wrap gap-2">{(["stack","queue","tree"] as const).map(k=><button key={k} className={kind===k?"btn btn-primary":"btn"} onClick={()=>{setKind(k);setItems([]);setTree(null);setPath([]);setNote("Structure reset.");}}>{k==="tree"?"Binary search tree":k==="stack"?"Stack":"Queue"}</button>)}</div><h2 className="h2 mt-4">{kind==="stack"?"Last in, first out":kind==="queue"?"First in, first out":"Ordered keys"}</h2><p className="mt-2 leading-7">{kind==="stack"?"A stack adds and removes at the same end. Undo history and function call stacks are common examples.":kind==="queue"?"A queue adds at the rear and removes from the front. A proper linked or circular queue supports efficient endpoint operations; this teaching array copies its contents.":"Smaller keys go left and larger keys go right. A balanced tree can search in O(log n), while an unbalanced tree can degrade to O(n). Duplicate keys are ignored here."}</p><div className="mt-3 flex flex-wrap gap-2"><Badge>{kind==="tree"?"Search/insert O(height)":"Abstract endpoint operations O(1) with suitable implementation"}</Badge></div>
 <label className="label mt-5" htmlFor="structure-value">Value</label><input id="structure-value" className="input max-w-xs" value={input} maxLength={4} onChange={e=>setInput(e.target.value)}/><div className="mt-3 flex flex-wrap gap-2"><button className="btn btn-gold" onClick={add}>{kind==="stack"?"Push":kind==="queue"?"Enqueue":"Insert"}</button>{kind==="tree"?<button className="btn" onClick={search}>Search</button>:<><button className="btn" onClick={remove}>{kind==="stack"?"Pop":"Dequeue"}</button><button className="btn" onClick={()=>setNote(items.length?"Next removal: "+items[kind==="stack"?items.length-1:0]:"Empty structure.")}>Peek</button></>}<button className="btn" onClick={()=>{setItems([]);setTree(null);setPath([]);setNote("Structure cleared.");}}>Clear</button></div></section>
 <section className="card"><h2 className="h3">Current state</h2><div className="mt-4 overflow-x-auto">{kind==="tree"?<TreeView node={tree} path={path}/>:<div className="flex min-w-max gap-2">{items.length?items.map((v,i)=><div key={i} className="rounded-lg border border-ink-200 p-4 text-center"><span className="block font-mono">{v}</span><span className="text-xs text-ink-500">{kind==="stack"?i===items.length-1?"top":"":i===0?"front":i===items.length-1?"rear":""}</span></div>):<p className="muted">Empty</p>}</div>}</div>{kind==="tree"&&<p className="mt-4 text-sm">In-order traversal: {traverse(tree).join(", ")||"empty"}</p>}<p role="status" className="mt-4 rounded-lg bg-ink-50 p-3 text-sm">{note}</p></section>
 <section className="card"><h2 className="h3">Predict before clicking</h2><p className="mt-2 text-sm">{kind==="tree"?"Insert 8, 3, 10, 1, 6. Predict the search path for 6 and 9, then try inserting increasing values into an empty tree.":kind==="stack"?"Push 1, 2, 3. Predict the order of three pop operations.":"Enqueue 1, 2, 3. Predict the order of three dequeue operations."}</p><Link href="/coding-lab/algorithms" className="btn mt-3">Continue to algorithm visualizer</Link></section></div>;
}
