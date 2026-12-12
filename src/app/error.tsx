"use client";
import Link from "next/link";
import {useEffect} from "react";
export default function ErrorPage({error,reset}:{error:Error&{digest?:string};reset:()=>void}){
 useEffect(()=>{console.error("Campus page failed",error.digest??"client error");},[error]);
 return <section className="card mx-auto max-w-xl"><p className="h3">Something went wrong</p><h1 className="h2 mt-3">This page could not open.</h1><p className="mt-3 text-sm leading-6">Try opening it again. Your saved workspace is separate from this page. If the problem continues, return to your dashboard or export your saved data.</p><div className="mt-5 flex flex-wrap gap-2"><button className="btn btn-primary" onClick={reset}>Try again</button><Link href="/dashboard" className="btn">Dashboard</Link><Link href="/settings" className="btn">Backup settings</Link></div></section>;
}
