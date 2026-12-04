
const fs=require('fs'),path=require('path');
const ROOT='/workspace/dummy/.nova-work/abap-mirror/S4H/src';
const files={}; for(const d of fs.readdirSync(ROOT)) for(const f of fs.readdirSync(ROOT+'/'+d)) files[f.toLowerCase()]=ROOT+'/'+d+'/'+f;
const objs=JSON.parse(fs.readFileSync('/workspace/dummy/docs/program/objects.json','utf8'));
const runs=JSON.parse(fs.readFileSync('/workspace/dummy/docs/program/discover-raw/_raw/atc_runs.json','utf8'));
function fileFor(uri){
  let m;
  if(m=uri.match(/\/programs\/programs\/([^\/#?]+)\/source\/main/)) return files[m[1]+'.prog.abap'];
  if(m=uri.match(/\/programs\/includes\/([^\/#?]+)\/source\/main/)) return files[m[1]+'.prog.abap'];
  if(m=uri.match(/\/oo\/classes\/([^\/#?]+)\/source\/main/)) return files[m[1]+'.clas.abap'];
  if(m=uri.match(/\/oo\/interfaces\/([^\/#?]+)\/source\/main/)) return files[m[1]+'.intf.abap'];
  if(m=uri.match(/\/functions\/groups\/([^\/#?]+)\/fmodules\/([^\/#?]+)\/source\/main/)) return files[m[1]+'.'+m[2]+'.func.abap'];
  if(m=uri.match(/\/functions\/groups\/([^\/#?]+)\/includes\/([^\/#?]+)\/source\/main/)) return files[m[2]+'.prog.abap']||null;
  return null;
}
const cache={};
function lines(f){ if(!cache[f]) cache[f]=fs.readFileSync(f,'utf8').replace(/\r/g,'').split('\n'); return cache[f]; }
function stmt(f,line){ const L=lines(f); let s=line-1; if(s<0||s>=L.length) return null;
  let b=s; while(b>0){ const p=L[b-1].replace(/".*$/,'').trim(); if(p.endsWith('.')||p.startsWith('*')&&false) break; if(L[b-1].trim().startsWith('*')) break; b--; }
  let e=s; while(e<L.length-1 && !L[e].replace(/".*$/,'').trim().endsWith('.')) e++;
  return {from:b+1,to:e+1,text:L.slice(b,e+1).map(x=>x.trim()).join(' ')}; }
const KW=new Set(['TABLE','@DATA','DATA','CORRESPONDING','FIELDS','OF','INTO','WHERE','SINGLE','UP','TO','ROWS','ALL','ENTRIES','IN','FOR','DATABASE','@INLINE','VALUE','TABLES']);
function sapObjs(text){
  const t=text.replace(/'[^']*'/g, m=>m).toUpperCase(); const out=new Set();
  const lit=text; let m;
  const re1=/\b(?:FROM|JOIN)\s+(@?\(?[A-Z0-9_\/]+)/g; while(m=re1.exec(t)){ const n=m[1].replace(/^@/,''); if(!KW.has(n)&&!n.startsWith('@')&&!/^(LT_|LS_|GT_|GS_|IT_|ET_|LV_|IV_|RT_|MT_)/.test(n)&&!n.startsWith('(')) out.add('TABL '+n);}
  const re2=/\b(?:UPDATE|MODIFY|INSERT\s+INTO|INSERT|DELETE\s+FROM)\s+([A-Z][A-Z0-9_\/]+)/g; while(m=re2.exec(t)){ const n=m[1]; if(!/^(LT_|LS_|GT_|GS_|IT_|ET_|LV_|TABLE|LINES|REPORT|INITIAL|ADJACENT|CT_|CS_|MT_|RT_)/.test(n)&&!KW.has(n)) out.add('TABL? '+n);}
  const re3=/CALL\s+FUNCTION\s+'([^']+)'/gi; while(m=re3.exec(lit)) out.add('FUNC '+m[1].toUpperCase());
  const re4=/\b((?:CL|CX|IF)_[A-Z0-9_]+)/g; while(m=re4.exec(t)) out.add((m[1].startsWith('IF_')?'INTF ':'CLAS ')+m[1]);
  const re5=/\bSUBMIT\s+([A-Z0-9_\/()]+)/g; while(m=re5.exec(t)) out.add('PROG '+m[1]);
  const re6=/CALL\s+TRANSACTION\s+'([^']+)'/gi; while(m=re6.exec(lit)) out.add('TRAN '+m[1].toUpperCase());
  const re7=/GET\s+BADI\s+\S+\s*(?:TYPE\s+)?/gi; if(re7.test(lit)) out.add('BADI (GET BADI)');
  if(/EXEC\s+SQL/i.test(lit)) out.add('NATIVE_SQL');
  return [...out];
}
const objIndex={}; for(const o of objs) objIndex[o.type+' '+o.name]=o;
const result={generatedAt:new Date().toISOString(), variant:'Z_CLEAN_CORE', system:'S4H', source:'SAPDiagnose action=atc variant=Z_CLEAN_CORE resultFormat=structured (Nova ARC-1), batches of <=6 objects; TTYP one by one (not accepted in objects[])', objects:[]};
const byObj={};
for(const o of objs){ byObj[o.type+' '+o.name]={type:o.type,name:o.name,package:o.package,parts:o.parts||[],atcStatus:null,worklistId:null,resultDisplayId:null,findingCount:null,findings:[]}; }
for(const x of runs){ const p=JSON.parse(x.raw);
  if(!p.coverage){ const k=x.objects[0]; byObj[k].atcStatus=p.complete?'reported':'incomplete'; byObj[k].findingCount=p.findingCount; byObj[k].worklistId=p.worklistId; byObj[k].resultDisplayId=p.resultDisplayId; continue;}
  const disp=p.runs[0].resultDisplayId;
  for(const c of p.coverage){ const k=c.type+' '+c.name; byObj[k].atcStatus=c.status; byObj[k].findingCount=c.findingCount; byObj[k].worklistId=c.worklistId; byObj[k].resultDisplayId=disp; }
  for(const f of p.findings){ const k=f.object.type+' '+f.object.name; const file=fileFor(f.uri); let st=null, so=[];
    if(file && f.line>1){ st=stmt(file,f.line); if(st) so=sapObjs(st.text);} else if(file && f.line===1 && !/Prerequisites for the extended/.test(f.checkTitle)){ st=stmt(file,1); if(st) so=sapObjs(st.text);} 
    const m=f.uri.match(/\/(programs\/includes|fmodules|oo\/classes|oo\/interfaces|programs\/programs|functions\/groups)\/([^\/#?]+)/g);
    byObj[k].findings.push({check:f.checkTitle,message:f.messageTitle,priority:f.priority,line:f.line,uri:f.uri,sourceUnit:file?path.basename(file):null,statementLines:st?[st.from,st.to]:null,statement:st?st.text.slice(0,400):null,sapObjectsInStatement:so,hasQuickfix:f.hasQuickfix});
  }
}
result.objects=Object.values(byObj);
fs.writeFileSync('/workspace/dummy/docs/program/discover-raw/_raw/atc_enriched.json',JSON.stringify(result,null,1));
let tot=0; const byCheck={}; const byPrio={}; let noFind=[]; let unresolved=0;
for(const o of result.objects){ if(!o.findingCount) noFind.push(o.type+' '+o.name); for(const f of o.findings){tot++; byCheck[f.check]=(byCheck[f.check]||0)+1; byPrio[f.priority]=(byPrio[f.priority]||0)+1; if(/Usage of APIs|Critical/.test(f.check)&&f.sapObjectsInStatement.length===0) {unresolved++; console.log('UNRES',o.name,f.line,f.message,'|',f.statement);} }}
console.log('total',tot,JSON.stringify(byCheck,null,0),JSON.stringify(byPrio)); console.log('nofind',noFind.length,noFind.join(', ')); console.log('unresolved',unresolved);
console.log('missing status', result.objects.filter(o=>!o.atcStatus).map(o=>o.name));
