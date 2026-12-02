"use client";
import {useEffect,useRef} from "react";
import {usePathname} from "next/navigation";
import {useStore} from "@/lib/store";
import {widgetsFor} from "@/lib/widget-placement";
const SRC="https://widgetflow.co/widget.min.js";
// WidgetFlow's script installs document-wide listeners. Removing the script tag
// alone is not a teardown. Use a document navigation when leaving an embedded
// page, rather than allowing old widget instances to leak to other routes.
export default function CampusWidgets(){
 const path=usePathname(),{ownerId}=useStore();
 const mounted=useRef<{path:string;owner:string|null}|null>(null);
 useEffect(()=>{
  if(mounted.current&&(mounted.current.path!==path||mounted.current.owner!==ownerId)){window.location.reload();return;}
  const ids=widgetsFor(path,!!ownerId);
  if(!ids.length||mounted.current)return;
  mounted.current={path,owner:ownerId};
  for(const id of ids){
   if(document.querySelector('script[data-campus-widget="'+id+'"]'))continue;
   const script=document.createElement("script");script.src=SRC;script.async=true;script.dataset.widgetId=id;script.dataset.campusWidget=id;script.referrerPolicy="strict-origin-when-cross-origin";
   script.onerror=()=>{script.remove();window.dispatchEvent(new CustomEvent("campus:widget-unavailable",{detail:{id}}));};
   document.head.appendChild(script);
  }
 },[path,ownerId]);
 return null;
}
