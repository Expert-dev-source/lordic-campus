import { validProject } from "./ide-project";
// Validate imported/cloud workspaces before they reach UI state. Accept older v1
// backups without newer fields, but reject invalid known fields and untrusted keys.
const record=(v:unknown):v is Record<string,unknown> => !!v&&typeof v==="object"&&!Array.isArray(v);
const text=(v:unknown):v is string => typeof v==="string";
const num=(v:unknown):v is number => typeof v==="number"&&Number.isFinite(v)&&v>=0;
const bool=(v:unknown):v is boolean => typeof v==="boolean";
const optional=(v:unknown,f:(v:unknown)=>boolean)=>v===undefined||f(v);
const list=(v:unknown,f:(v:unknown)=>boolean)=>Array.isArray(v)&&v.every(f);
const map=(v:unknown,f:(v:unknown)=>boolean)=>record(v)&&Object.entries(v).every(([k,x])=>!["__proto__","constructor","prototype"].includes(k)&&f(x));
const shape=(v:unknown,fields:Record<string,(v:unknown)=>boolean>)=>record(v)&&Object.entries(fields).every(([key,f])=>f(v[key]));
const score=(v:unknown)=>shape(v,{score:num,max:num});
const note=(v:unknown)=>shape(v,{id:text,title:text,body:text,at:num,courseId:v=>optional(v,text),lessonId:v=>optional(v,text)});
const examResult=(v:unknown)=>shape(v,{id:text,correct:bool,marksAwarded:num,marks:num,topic:text,lessonId:text,prompt:text,submitted:text,correctAnswer:text,explanation:text,code:v=>optional(v,text)});
const fields:Record<string,(v:unknown)=>boolean>={
 ide:v=>record(v)&&Object.keys(v).length<=8&&map(v,validProject),
 profile:v=>shape(v,{name:text,dailyMinutes:x=>num(x)&&x>=10&&x<=600,institution:text}),
 opened:v=>map(v,num),done:v=>map(v,num),checks:v=>map(v,x=>shape(x,{correct:num,total:num,at:num})),
 notes:v=>list(v,note),bookmarks:v=>list(v,x=>shape(x,{id:text,kind:y=>typeof y==="string"&&["lesson","code","formula"].includes(y),ref:text,label:text,body:y=>optional(y,text)})),
 exercises:v=>map(v,x=>shape(x,{attempts:num,passed:bool,bestPassed:num,total:num,code:text,hintsUsed:num,history:y=>list(y,z=>shape(z,{at:num,passed:num,total:num}))})),
 classwork:v=>map(v,x=>shape(x,{score:num,max:num,at:num,attempts:num,answers:y=>map(y,text)})),
 assignments:v=>map(v,x=>shape(x,{submissions:y=>list(y,z=>shape(z,{at:num,code:a=>optional(a,text),text:a=>optional(a,text),auto:a=>map(a,num),self:a=>map(a,num),total:num}))})),
 exams:v=>list(v,x=>shape(x,{id:text,examId:text,at:num,durationSec:num,score:num,max:num,percent:num,passed:bool,byTopic:y=>map(y,score),byLesson:y=>map(y,score),results:y=>list(y,examResult)})),
 mistakes:v=>list(v,x=>shape(x,{id:text,kind:y=>typeof y==="string"&&["check","exam","classwork","exercise"].includes(y),question:text,submitted:text,at:num,resolved:bool,code:y=>optional(y,text),correct:y=>optional(y,text),explanation:y=>optional(y,text),lessonId:y=>optional(y,text)})),
 cards:v=>map(v,x=>shape(x,{box:y=>num(y)&&Number.isInteger(y)&&y<=5,due:num,seen:num})),
 plan:v=>list(v,x=>shape(x,{id:text,title:text,subject:text,minutes:y=>num(y)&&Number.isInteger(y)&&y>=1&&y<=1440,date:y=>typeof y==="string"&&/^\d{4}-\d{2}-\d{2}$/.test(y)&&Number.isFinite(Date.parse(y+"T12:00:00Z")),done:bool,missed:y=>optional(y,bool),link:y=>optional(y,z=>typeof z==="string"&&/^\/(?![\/\\])[a-zA-Z0-9/_-]+$/.test(z)),source:y=>optional(y,z=>z==="semester"),courseRef:y=>optional(y,text),kind:y=>optional(y,z=>typeof z==="string"&&["study","revision","mock"].includes(z))})),
 projects:v=>map(v,x=>map(x,bool)), reports:v=>list(v,x=>shape(x,{id:text,at:num,where:text,text:text})),enrolled:v=>map(v,bool),
 engineering:v=>map(v,x=>shape(x,{passed:bool,best:num,evidence:text,reviewed:bool,at:num})),
 javascript:v=>map(v,x=>shape(x,{code:text,attempts:num,best:num,passed:bool})),
 expert:v=>optional(v,y=>map(y,x=>shape(x,{code:text,attempts:num,best:num,passed:bool}))),
 workshop:v=>map(v,x=>shape(x,{passed:bool,evidence:text})),
 frontend:v=>map(v,x=>shape(x,{html:text,css:text,reviewed:bool,at:num})),
 sql:v=>map(v,x=>shape(x,{code:text,attempts:num,best:num,passed:bool})),
 academic:v=>map(v,x=>shape(x,{best:num,attempts:num,evidence:text})),
 semester:v=>shape(v,{level:y=>y===null||[100,200,300,400,500].includes(y as number),term:y=>y===null||y===1||y===2,university:text,courses:y=>list(y,z=>shape(z,{id:text,campusId:a=>a===null||text(a),code:text,title:text,credits:a=>num(a)&&a<=12,lecturer:text,examDate:a=>typeof a==="string"&&(a===""||/^\d{4}-\d{2}-\d{2}$/.test(a))}))})
};
export function validateWorkspace(v:unknown):boolean {
 if(!record(v)||v.version!==1)return false;
 for(const [key,value] of Object.entries(v)){
   if(key==="version")continue;
   if(!Object.prototype.hasOwnProperty.call(fields,key)||!fields[key](value))return false;
 }
 return true;
}
