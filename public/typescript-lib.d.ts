// A deliberately small teaching library. No DOM, Node, or external imports.
interface Object {}
interface Function {}
interface CallableFunction extends Function {}
interface NewableFunction extends Function {}
interface IArguments { length:number; [index:number]:any; }
interface Boolean {}
interface Number { toFixed(digits?:number):string; }
interface String { length:number; trim():string; toLowerCase():string; toUpperCase():string; [index:number]:string; }
interface RegExp {}
interface Array<T> { length:number; [index:number]:T; push(...items:T[]):number; pop():T|undefined; map<U>(fn:(value:T,index:number,array:T[])=>U):U[]; filter(fn:(value:T,index:number,array:T[])=>unknown):T[]; reduce<U>(fn:(prev:U,value:T,index:number,array:T[])=>U,initial:U):U; }
interface ReadonlyArray<T> { readonly length:number; readonly [index:number]:T; }
interface PromiseLike<T> { then<TResult1=T,TResult2=never>(onfulfilled?:((value:T)=>TResult1|PromiseLike<TResult1>)|null,onrejected?:((reason:any)=>TResult2|PromiseLike<TResult2>)|null):PromiseLike<TResult1|TResult2>; }
interface Promise<T> extends PromiseLike<T> {}
interface PromiseConstructor { new<T>(executor:(resolve:(value:T|PromiseLike<T>)=>void,reject:(reason?:any)=>void)=>void):Promise<T>; resolve<T>(value:T|PromiseLike<T>):Promise<T>; }
declare var Promise:PromiseConstructor;
declare var Number:{isFinite(value:unknown):boolean;isInteger(value:unknown):boolean;new(value?:unknown):Number;(value?:unknown):number;};
declare var console:{log(...args:unknown[]):void};
declare var Math:{floor(n:number):number;round(n:number):number;max(...n:number[]):number;min(...n:number[]):number;};
declare var JSON:{parse(text:string):any;stringify(value:unknown):string|undefined;};
declare class Error { constructor(message?:string); message:string; }
type Partial<T>={ [P in keyof T]?:T[P] };
type Readonly<T>={ readonly [P in keyof T]:T[P] };
type Record<K extends keyof any,T>={ [P in K]:T };
