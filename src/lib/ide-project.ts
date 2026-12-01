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

export const WEB_TEMPLATES:Record<string,Omit<WebProject,"updatedAt">>={
 counter:STARTER,
 blank:{name:"Blank website",html:"<main>\n  <h1>Hello world</h1>\n</main>",css:"* { box-sizing: border-box; }\nbody { font-family: system-ui; margin: 24px; }",js:"// Add your JavaScript here.\n"},
 portfolio:{name:"Portfolio",html:'<header><h1>My engineering portfolio</h1><p>Software engineering student</p></header>\n<main><section><h2>Selected projects</h2><div class="grid"><article><h3>Project one</h3><p>Describe the problem, solution and tests.</p></article><article><h3>Project two</h3><p>Describe what you built and learned.</p></article></div></section></main>',css:'* { box-sizing: border-box; }\nbody { font-family: system-ui; margin: 0; color: #16233a; }\nheader { padding: 40px 24px; background: #16233a; color: white; }\nmain { max-width: 960px; margin: auto; padding: 24px; }\n.grid { display: grid; gap: 16px; grid-template-columns: repeat(auto-fit, minmax(min(100%, 220px), 1fr)); }\narticle { padding: 20px; border: 1px solid #c9d1dd; border-radius: 12px; }',js:'// Add interactions after the content and layout are correct.\n'},
 calculator:{name:"Grade calculator",html:'<main><h1>Grade calculator</h1><form id="grade-form"><label for="score">Score (0–100)</label><input id="score" type="number" min="0" max="100" step="1" required><button>Calculate</button></form><output id="result" aria-live="polite"></output></main>',css:'body { font-family: system-ui; background: #f3f5f8; padding: 24px; }\nmain { background: white; padding: 24px; max-width: 480px; margin: auto; border-radius: 16px; }\nform { display: grid; gap: 12px; }\ninput,button { font: inherit; padding: 12px; }\noutput { display: block; margin-top: 16px; }',js:'const form = document.querySelector("#grade-form");\nform.addEventListener("submit", event => {\n  event.preventDefault();\n  const raw = document.querySelector("#score").value;\n  const score = Number(raw);\n  const valid = raw.trim() !== "" && Number.isInteger(score) && score >= 0 && score <= 100;\n  const grade = score >= 70 ? "A" : score >= 60 ? "B" : score >= 50 ? "C" : score >= 45 ? "D" : score >= 40 ? "E" : "F";\n  document.querySelector("#result").textContent = valid ? "Grade: " + grade : "Enter a valid score.";\n});'}
};
export function parseProject(raw:string):WebProject|null{
 try{const p=JSON.parse(raw);if(!validProject(p))return null;return {name:p.name,html:p.html,css:p.css,js:p.js,updatedAt:p.updatedAt};}catch{return null;}
}
export function indentForLine(source:string,position:number){
 const line=source.slice(0,position).split("\n").pop()??"";
 return "\n"+(line.match(/^\s*/)?.[0]??"")+( /[{:]\s*$/.test(line)?"  ":"");
}
export function findCode(source:string,query:string,from:number){
 if(!query)return -1;
 const start=source.toLowerCase().indexOf(query.toLowerCase(),Math.max(0,from));
 return start>=0?start:source.toLowerCase().indexOf(query.toLowerCase());
}
