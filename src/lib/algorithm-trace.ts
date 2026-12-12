export type Frame={values:number[];active:number[];sorted:number[];note:string;comparisons:number;writes:number};
export type Algorithm="bubble"|"insertion"|"linear"|"binary";
export function trace(input:number[],algorithm:Algorithm,target:number):Frame[]{
 const values=input.slice(),frames:Frame[]=[];
 let comparisons=0,writes=0;
 const push=(active:number[],sorted:number[],note:string)=>frames.push({values:values.slice(),active,sorted,note,comparisons,writes});
 const range=(n:number)=>Array.from({length:n},(_,i)=>i);
 if(algorithm==="binary")values.sort((a,b)=>a-b);
 push([],[],algorithm==="binary"?"Binary search starts with sorted input. Sorting preparation is not included in search comparisons.":"Start with the original input.");
 if(algorithm==="linear"){
  for(let i=0;i<values.length;i++){comparisons++;push([i],[],`Compare index ${i}: ${values[i]} with ${target}.`);if(values[i]===target){push([i],[i],`Found at index ${i}.`);return frames;}}
  push([],[],"Target not found.");return frames;
 }
 if(algorithm==="binary"){
  let lo=0,hi=values.length-1;
  while(lo<=hi){const mid=Math.floor((lo+hi)/2);comparisons++;push([mid],[],`Search interval [${lo}, ${hi}]. Compare middle value ${values[mid]} with ${target}.`);if(values[mid]===target){push([mid],[mid],`Found at sorted index ${mid}.`);return frames;}if(values[mid]<target)lo=mid+1;else hi=mid-1;}
  push([],[],"Empty search interval: target not found.");return frames;
 }
 if(algorithm==="bubble"){
  for(let end=values.length-1;end>0;end--){let swapped=false;const sorted=range(values.length).slice(end+1);
   for(let i=0;i<end;i++){comparisons++;push([i,i+1],sorted,`Compare ${values[i]} and ${values[i+1]}.`);if(values[i]>values[i+1]){[values[i],values[i+1]]=[values[i+1],values[i]];writes+=2;swapped=true;push([i,i+1],sorted,"Swap the out-of-order neighbours.");}}
   push([],range(values.length).slice(end),"The largest remaining value is in its final position.");if(!swapped)break;
  }
 }else{
  for(let i=1;i<values.length;i++){let j=i;while(j>0){comparisons++;push([j-1,j],range(j-1),"Compare the current item with its left neighbour.");if(values[j-1]<=values[j])break;[values[j-1],values[j]]=[values[j],values[j-1]];writes+=2;push([j-1,j],range(j-1),"Move the smaller item left.");j--;}push([],range(i+1),"The prefix is sorted.");}
 }
 push([],range(values.length),"Sorting complete.");return frames;
}
export function parseValues(raw:string):number[]|null{
 const parts=raw.split(",").map(x=>x.trim());
 if(parts.length<1||parts.length>16||parts.some(x=>!/^[-+]?\d+$/.test(x)))return null;
 const values=parts.map(Number);return values.every(n=>Number.isSafeInteger(n)&&n>=-99&&n<=99)?values:null;
}
