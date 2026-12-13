import {LESSONS} from "@/data/lessons";
import {EXERCISES} from "@/data/exercises";
import {ACADEMIC_LESSONS} from "@/data/academic-lessons";
import {UNITS} from "@/data/engineering-path";
import type {PlanItem,State} from "./state";
import {uid} from "./state";
export const isoDate=(d:Date)=>new Date(d.getTime()-d.getTimezoneOffset()*60000).toISOString().slice(0,10);
export const addDays=(iso:string,n:number)=>{const d=new Date(iso+"T12:00:00");d.setDate(d.getDate()+n);return isoDate(d);};
export function suggestPlan(s:State,date:string):PlanItem[]{
 const budget=Math.max(10,Math.min(600,s.profile.dailyMinutes));
 const items:PlanItem[]=[];
 let used=s.plan.filter(p=>p.date===date).reduce((n,p)=>n+p.minutes,0);
 const add=(title:string,subject:string,desired:number,link:string)=>{
  const remaining=budget-used;
  if(remaining<10||s.plan.some(p=>p.date===date&&(p.title===title||p.link===link))||items.some(p=>p.link===link))return;
  const minutes=Math.min(desired,remaining);
  items.push({id:uid("p"),title,subject,minutes,date,done:false,link});used+=minutes;
 };
 const mine=[...s.semester.courses].sort((a,b)=>b.credits-a.credits||(a.examDate||"9999").localeCompare(b.examDate||"9999"));
 for(const c of mine){if(!c.campusId)continue;const l=ACADEMIC_LESSONS.find(x=>x.courseId===c.campusId&&(s.academic[x.id]?.best??0)<x.questions.length);if(l){add((c.code?c.code+" ":"")+l.title,c.code||c.title,Math.max(20,l.minutes),"/academic/"+l.id);break;}if(c.campusId==="prog1"){const l=LESSONS.find(x=>!s.done[x.id]);if(l){add((c.code?c.code+" ":"")+l.title,c.code||c.title,Math.max(20,l.minutes),"/lessons/"+l.id);break;}}}
 const weak=ACADEMIC_LESSONS.find(l=>(s.academic[l.id]?.attempts??0)>0&&(s.academic[l.id]?.best??0)<l.questions.length);
 if(s.mistakes.some(m=>!m.resolved))add("Correct mistakes from your notebook","Revision",15,"/revision");
 if(weak)add("Review: "+weak.title,"Academic revision",25,"/academic/"+weak.id);
 const next=LESSONS.find(l=>!s.done[l.id]);
 if(next)add("Learn: "+next.title,"Programming",Math.max(10,next.minutes),"/lessons/"+next.id);
 const exercise=EXERCISES.find(e=>!s.exercises[e.id]?.passed);
 if(exercise)add("Code: "+exercise.title,"Programming",20,"/coding-lab/"+exercise.id);
 const unit=UNITS.find(u=>!s.engineering[u.id]?.passed||!s.engineering[u.id]?.reviewed);
 if(unit)add("Engineering journey: "+unit.title,"Engineering",30,"/engineering");
 const academic=ACADEMIC_LESSONS.find(l=>s.academic[l.id]?.best!==l.questions.length);
 if(academic)add("Study: "+academic.title,"Academic study",academic.minutes,"/academic/"+academic.id);
 add("Build or improve a web project","Project",25,"/ide");
 add("Practice mathematics and logic","Mathematics",20,"/math-lab");
 return items;
}
export function reschedule(s:State,today:string):PlanItem[]{
 const budget=Math.max(10,Math.min(600,s.profile.dailyMinutes));
 const occupied=new Map<string,number>();
 for(const p of s.plan)if(p.date>=today)occupied.set(p.date,(occupied.get(p.date)??0)+p.minutes);
 return s.plan.map(p=>{
  if(p.done||p.date>=today)return p;
  // Oversized manual sessions remain intact and get their own day.
  const capacity=Math.max(budget,p.minutes);
  let offset=0,day=today;
  while((occupied.get(day)??0)+p.minutes>capacity){day=addDays(today,++offset);}
  occupied.set(day,(occupied.get(day)??0)+p.minutes);
  return {...p,date:day,missed:false};
 });
}
