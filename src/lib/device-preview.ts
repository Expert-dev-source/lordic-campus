export const DEVICES=[{id:"fit",label:"Fit",width:0,height:0},{id:"phone",label:"Phone",width:390,height:844},{id:"tablet",label:"Tablet",width:768,height:1024},{id:"desktop",label:"Desktop",width:1440,height:900}] as const;
export function previewScale(width:number,available:number,actual:boolean){return actual||!width?1:Math.min(1,Math.max(1,available)/width);}
