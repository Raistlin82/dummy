
const fs=require('fs'),path=require('path');
const D='/workspace/dummy/docs/program/discover-raw';
const ROOT='/workspace/dummy/.nova-work/abap-mirror/S4H/src';
const enr=JSON.parse(fs.readFileSync(D+'/_raw/atc_enriched.json','utf8'));
const rel=JSON.parse(fs.readFileSync(D+'/_raw/relations.json','utf8'));
const pre=JSON.parse(fs.readFileSync(D+'/_raw/touch_pre.json','utf8'));
const api=JSON.parse(fs.readFileSync(D+'/_raw/api_state.json','utf8'));
const ver=JSON.parse(fs.readFileSync(D+'/_raw/versions_meta.json','utf8'));
const files={}; for(const d of fs.readdirSync(ROOT)) for(const f of fs.readdirSync(ROOT+'/'+d)) files[f.toLowerCase()]=ROOT+'/'+d+'/'+f;
const cache={}; function lines(f){ if(!cache[f]) cache[f]=fs.readFileSync(f,'utf8').replace(/\r/g,'').split('\n'); return cache[f]; }
function lineObjs(txt){ const U=txt.toUpperCase(); const out=[]; let m;
  const r1=/\b(?:FROM|JOIN)\s+([A-Z][A-Z0-9_\/]*)/g; while(m=r1.exec(U)) if(!/^(LT_|LS_|GT_|GS_|TABLE|DATA|ALL|MEMORY)/.test(m[1])) out.push('TABL '+m[1]);
  const r2=/^\s*(?:UPDATE|MODIFY|INSERT\s+INTO|DELETE\s+FROM)\s+([A-Z][A-Z0-9_\/]*)/g; while(m=r2.exec(U)) out.push('TABL '+m[1]);
  const r3=/CALL\s+FUNCTION\s+'([^']+)'/gi; while(m=r3.exec(txt)) out.push('FUNC '+m[1].toUpperCase());
  const r4=/\b((?:CL|CX)_[A-Z0-9_]+)/g; while(m=r4.exec(U)) out.push('CLAS '+m[1]);
  const r5=/CALL\s+TRANSACTION\s+'([^']+)'/gi; while(m=r5.exec(txt)) out.push('TRAN '+m[1].toUpperCase());
  const r6=/\bSUBMIT\s+([A-Z0-9_\/()-]+)/g; while(m=r6.exec(U)) out.push('PROG '+m[1]);
  return [...new Set(out)]; }
function fileFromUnit(u){ return u?files[u]:null; }
// native SQL blocks
function nativeBlock(f,line){ const L=lines(f); let s=line-1; let e=s; while(e<L.length&&!/ENDEXEC/i.test(L[e])) e++; return L.slice(s,e+1).map(x=>x.trim()).join(' '); }
function apiSummary(k){ const a=api[k]; if(!a) return null; if(!a.ok) return {readError:a.r.slice(0,160)}; const p=JSON.parse(a.r); return {objectType:p.objectType, released:p.isAnyContractReleased, contracts:p.contracts.map(c=>({contract:c.contract,state:c.state,useInSAPCloudPlatform:c.useInSAPCloudPlatform,useInKeyUserApps:c.useInKeyUserApps,successors:c.successors.map(s=>s.type+' '+s.name)}))}; }
const apiKeyFor=(t,n)=>{ for(const ty of [t,'TABL','VIEW','FUNC','CLAS','DDLS','TRAN']) if(api[ty+' '+n]) return ty+' '+n; return null; };
// enrich findings
for(const o of enr.objects) for(const f of o.findings){
  const file=fileFromUnit(f.sourceUnit); let onLine=[];
  if(file && f.line>0){ const L=lines(file); onLine=lineObjs(L[f.line-1]||''); if(/Native SQL/.test(f.message)){ const b=nativeBlock(file,f.line); f.statement=b.slice(0,400); onLine=lineObjs(b).filter(x=>x.startsWith('TABL')); } }
  f.sapObjectsOnLine=onLine; 
  f.sapObject = onLine.length? onLine.join(', ') : (f.sapObjectsInStatement.length? f.sapObjectsInStatement.join(', ')+' (statement)':null);
  if(/time zones in system S4H/.test(f.message)) f.note='system-level SLIN prerequisite message (TTZCU time zone config), reported once per object at line 1; not about the object code';
}
// ATC json
const atcOut={generatedAt:new Date().toISOString(), system:'S4H (S4CORE 109 SP01, SAP_BASIS 816, on-premise)', variant:'Z_CLEAN_CORE', variantSource:'requested (variant name confirmed in atc_variants list)', tool:'Nova ARC-1 SAPDiagnose action=atc resultFormat=structured; batches of 6 objects (13 runs) + 3 TTYP one by one; every run complete=true, truncated=false, maximumVerdicts=100', howSapObjectResolved:'ATC messages do not name the SAP object; sapObject is taken from the source line/statement of the finding in the local mirror (.nova-work/abap-mirror/S4H/src), line numbers verified equal to SAP source/main', degradedEvidence:['Z_CLEAN_CORE is not ABAP_CLOUD_READINESS (the skill assessment variant); its check list is not readable via ARC-1 (description only: \"Default ATC variant for ABAP Cloud Development\"); checks observed in results listed in atc-summary.md','ZCL_NOVA_USAGE_DRIVER: active version has a syntax error (line 221) — API-release, deprecation, SLIN and several other checks could not run on it: coverage of this object is partial','DDIC objects (DOMA, DTEL, TABL, TTYP): reported with 0 findings; the variant checks on them are mostly code checks, so 0 is not proof of Level A'], objects:enr.objects};
fs.writeFileSync(D+'/atc.json',JSON.stringify(atcOut,null,1));
// touchpoints
const tps={generatedAt:new Date().toISOString(), sources:['SAPNavigate relations outgoing depth=1 (SAP relation explorer, active version) per object','static scan of the mirror sources (FROM/JOIN/UPDATE/MODIFY/INSERT/DELETE, CALL FUNCTION, CL_/CX_/IF_ classes, SUBMIT, CALL TRANSACTION, EXEC SQL)','ATC Z_CLEAN_CORE findings mapped to source line','SAPRead API_STATE on this system for the material SAP objects (C0 = extend, C1 = use in Cloud Development/key user, C3 = classic view use, C4 = use in Key User/system)'], note:'API_STATE answers the release contracts on S4H; it does NOT answer the classic-API (Level B) status of the Clean Core dataset — that is a documentation lookup (nova-researcher). SAPContext deps was tried (2 objects) and only resolves class/interface candidates (DDIC deps failed 404), so the relation explorer was used instead.', sapObjects:{}, objects:[]};
const sapUsers={};
for(const o of enr.objects){ const k=o.type+' '+o.name; const r=rel[k]; let nodes=[]; let relErr=null;
  if(r&&r.ok){ nodes=JSON.parse(r.r).nodes.slice(1);} else relErr=r?r.r.slice(0,200):'not run';
  const sap=[], cust=[];
  for(const n of nodes){ const isZ=/^(Z|Y|LZ|\$)/.test(n.name)||/^(Z|Y)/.test(n.package||''); (isZ?cust:sap).push({type:n.type,name:n.name,package:n.package,source:'relations'}); }
  const st=(pre.per[k]||{static:[]}).static;
  for(const s of st){ const [t,...rest]=s.split(' '); const n=rest.join(' '); if(/^(Z|Y|LZ)/.test(n)) { if(!cust.find(c=>c.name===n)) cust.push({type:t,name:n,source:'mirror'}); continue; }
    if(['DDLS?'].includes(t)&&!(o.name==='ZCL_NOVA_SD_ORDER_READER'||o.name==='ZCL_NOVA_FI_JOURNAL_READER')) { sap.push({type:'LITERAL',name:n,source:'mirror',note:'name appears in the source as text/constant, not as a data access'}); continue; }
    const ex=sap.find(x=>x.name===n); if(ex) ex.source+='+mirror'; else sap.push({type:t,name:n,source:'mirror'}); }
  const atcHits={}; for(const f of o.findings){ if(!f.sapObject) continue; for(const s of (f.sapObjectsOnLine.length?f.sapObjectsOnLine:f.sapObjectsInStatement)){ const n=s.split(' ').slice(1).join(' '); atcHits[n]=atcHits[n]||[]; atcHits[n].push((f.check+': '+f.message).slice(0,140)+' (L'+f.line+')'); } }
  for(const x of sap){ if(atcHits[x.name]) x.atc=[...new Set(atcHits[x.name])]; const ak=apiKeyFor(x.type.split('/')[0].replace('TABL-WRITE','TABL'),x.name); if(ak){ x.apiStateKey=ak; sapUsers[ak]=sapUsers[ak]||new Set(); sapUsers[ak].add(o.name);} if(x.type==='TABL-WRITE') x.write=true; }
  tps.objects.push({type:o.type,name:o.name,package:o.package,relationsError:relErr,sapTouchpoints:sap.filter(x=>!/^(DTEL|TYPE|FUGR\/I)/.test(x.type)),sapDataElementsAndTypes:sap.filter(x=>/^(DTEL|TYPE)/.test(x.type)).map(x=>x.name),customerDependencies:cust});
}
for(const k of Object.keys(api)) tps.sapObjects[k]={apiState:apiSummary(k), usedBy:[...(sapUsers[k]||[])]};
fs.writeFileSync(D+'/touchpoints.json',JSON.stringify(tps,null,1));
console.log('ok', tps.objects.length, Object.keys(tps.sapObjects).length);
console.log(JSON.stringify(tps.objects.find(x=>x.name==='ZNOVA_SD_ORDER_STATUS'),null,0).slice(0,2500));
