export type WebProject={name:string;html:string;css:string;js:string;updatedAt:number};
export const STARTER:Omit<WebProject,"updatedAt">={name:"My first website",html:'<main>\n  <h1>My first website</h1>\n  <p>Build something today.</p>\n  <button id="counter">Count: 0</button>\n</main>',css:'body { font-family: system-ui; margin: 0; padding: 24px; background: #f5f7fa; }\nmain { max-width: 640px; margin: auto; padding: 24px; background: white; border-radius: 16px; }\nbutton { padding: 12px 18px; border: 0; border-radius: 8px; background: #183d65; color: white; }',js:'let count = 0;\nconst button = document.querySelector("#counter");\nbutton.addEventListener("click", () => {\n  button.textContent = "Count: " + ++count;\n  console.log("Count:", count);\n});'};
export const FILES=[{key:"html",name:"index.html"},{key:"css",name:"style.css"},{key:"js",name:"script.js"}] as const;
export const MAX_FILE=20000;
export function validProject(value:unknown):value is WebProject{
 if(!value||typeof value!=="object"||Array.isArray(value))return false;
 const p=value as WebProject;
 return typeof p.name==="string"&&p.name.trim().length>0&&p.name.length<=80&&FILES.every(f=>typeof p[f.key]==="string"&&p[f.key].length<=MAX_FILE)&&Number.isFinite(p.updatedAt)&&p.updatedAt>=0;
}
// The export is intentionally executable when opened locally; it is never used as
// the Campus preview document. Escape closing raw-text tags to retain boundaries.
export function exportWebsite(p:WebProject){
 return '<!doctype html>\n<html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Student project</title><style>'+p.css.replace(/<\/style/gi,"\\3c /style")+'</style></head><body>'+p.html+'<script>'+p.js.replace(/<\/script/gi,"<\\/script")+'</script></body></html>';
}
