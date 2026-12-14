import ts from "typescript";
export type TypeDiagnostic={line:number;column:number;message:string;code:number};
export function checkTypeScript(source:string,lib:string,jsx=false):{diagnostics:TypeDiagnostic[];javascript:string}{
 const options:ts.CompilerOptions={strict:true,target:ts.ScriptTarget.ES2022,module:ts.ModuleKind.ESNext,noResolve:true,types:[],noLib:true,skipLibCheck:true,jsx:jsx?ts.JsxEmit.React:undefined};
 const file=jsx?"student.tsx":"student.ts",library="lib.d.ts";
 const host:ts.CompilerHost={
  getSourceFile:(name,version)=>name===file?ts.createSourceFile(name,source,version,true):name===library?ts.createSourceFile(name,lib,version,true):undefined,
  getDefaultLibFileName:()=>library,writeFile:()=>{},getCurrentDirectory:()=>"",getDirectories:()=>[],fileExists:name=>name===file||name===library,readFile:name=>name===file?source:name===library?lib:undefined,getCanonicalFileName:name=>name,useCaseSensitiveFileNames:()=>true,getNewLine:()=>"\n"
 };
 const program=ts.createProgram([file,library],options,host);
 const diagnostics=ts.getPreEmitDiagnostics(program).filter(d=>d.category===ts.DiagnosticCategory.Error).map(d=>{
  const pos=d.file&&d.start!==undefined?d.file.getLineAndCharacterOfPosition(d.start):null;
  return {line:pos?pos.line+1:0,column:pos?pos.character+1:0,message:ts.flattenDiagnosticMessageText(d.messageText,"\n"),code:d.code};
 });
 const emitted=ts.transpileModule(source,{compilerOptions:options,reportDiagnostics:true,fileName:file});
 const syntax=(emitted.diagnostics??[]).filter(d=>d.category===ts.DiagnosticCategory.Error).map(d=>{const pos=d.file&&d.start!==undefined?d.file.getLineAndCharacterOfPosition(d.start):null;return {line:pos?pos.line+1:0,column:pos?pos.character+1:0,message:ts.flattenDiagnosticMessageText(d.messageText,"\n"),code:d.code}});
 return {diagnostics:(jsx?syntax:diagnostics).slice(0,60),javascript:emitted.outputText};
}
