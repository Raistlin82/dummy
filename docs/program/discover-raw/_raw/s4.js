
const fs=require('fs');
const rel=JSON.parse(fs.readFileSync('/workspace/dummy/docs/program/discover-raw/_raw/relations.json','utf8'));
const objs=JSON.parse(fs.readFileSync('/workspace/dummy/docs/program/objects.json','utf8'));
const ROOT='/workspace/dummy/.nova-work/abap-mirror/S4H/src';
const files={}; for(const d of fs.readdirSync(ROOT)) for(const f of fs.readdirSync(ROOT+'/'+d)) files[f.toLowerCase()]=ROOT+'/'+d+'/'+f;
function srcFiles(o){ const n=o.name.toLowerCase(); return Object.keys(files).filter(f=>f===n+'.clas.abap'||f===n+'.intf.abap'||f===n+'.prog.abap'||f.startsWith(n+'.')&&f.endsWith('.func.abap')||f===n+'.fugr.abap'||(o.parts||[]).some(p=>f===p.split(' ')[1].toLowerCase()+'.prog.abap')).map(f=>files[f]); }
const uniq={}; const per={};
const tset=new Set(['TABL/DT','TABL/DS','VIEW/DV','FUGR/FF','FUNC','CLAS/OC','INTF/OI','DDLS/DF','PROG/P','TRAN/T','ENHS/XS','SXSD','TTYP/DA','STOB','FUGR/F']);
for(const o of objs){ const k=o.type+' '+o.name; per[k]={relations:[],static:[]};
  const r=rel[k]; if(r&&r.ok){ const p=JSON.parse(r.r); for(const n of p.nodes.slice(1)) { per[k].relations.push(n.type+' '+n.name+' @'+n.package); if(!/^(Z|Y|\$)/.test(n.package)&&!/^Z|^Y/.test(n.name)) { const kk=n.type+' '+n.name; uniq[kk]=uniq[kk]||{pkg:n.package,users:new Set()}; uniq[kk].users.add(o.name);} } }
  for(const f of srcFiles(o)){ const txt=fs.readFileSync(f,'utf8').replace(/\r/g,''); const noC=txt.split('\n').filter(l=>!l.trim().startsWith('*')).map(l=>l.replace(/"[^']*$/,'')).join('\n'); const U=noC.toUpperCase(); let m;
    const add=(t,n)=>{ if(/^(Z|Y|LZ)/.test(n)) {per[k].static.push(t+' '+n); return;} per[k].static.push(t+' '+n); const kk='SRC:'+t+' '+n; uniq[kk]=uniq[kk]||{pkg:'?',users:new Set()}; uniq[kk].users.add(o.name);};
    const re3=/CALL\s+FUNCTION\s+'([^']+)'/gi; while(m=re3.exec(noC)) add('FUNC',m[1].toUpperCase());
    const re4=/\b((?:CL|CX|IF)_[A-Z0-9_]+)(?==>|\b)/g; while(m=re4.exec(U)) add(m[1].startsWith('IF_')?'INTF':'CLAS',m[1]);
    const re1=/\b(?:FROM|JOIN)\s+([A-Z][A-Z0-9_\/]*)(?:\s+AS\s|\s|$)/g; while(m=re1.exec(U)) { const n=m[1]; if(!/^(LT_|LS_|GT_|GS_|IT_|ET_|LV_|IV_|RT_|MT_|TABLE|DATA|MEMORY|ALL)/.test(n)) add('TABL',n);}
    const re2=/^\s*(?:UPDATE|MODIFY|INSERT\s+INTO|DELETE\s+FROM)\s+([A-Z][A-Z0-9_\/]*)/gm; while(m=re2.exec(U)) add('TABL-WRITE',m[1]);
    const re5=/\bSUBMIT\s+([A-Z0-9_\/()-]+)/g; while(m=re5.exec(U)) add('PROG',m[1]);
    const re6=/CALL\s+TRANSACTION\s+'([^']+)'/gi; while(m=re6.exec(noC)) add('TRAN',m[1].toUpperCase());
    const re7=/GET\s+BADI\s+(\S+)/gi; while(m=re7.exec(noC)) add('BADI-REF',m[1]);
    const re8=/\b(I_[A-Z0-9_]+|C_[A-Z0-9_]+)\b/g; while(m=re8.exec(U)) add('DDLS?',m[1]);
    if(/EXEC\s+SQL/i.test(noC)) add('NATIVE_SQL','EXEC SQL');
    const re9=/OPEN\s+DATASET/gi; if(re9.test(noC)) add('STATEMENT','OPEN DATASET');
    const re10=/\bCALL\s+METHOD\s+\(|\bCREATE\s+OBJECT\s+\S+\s+TYPE\s+\(|SUBMIT\s+\(/i; if(re10.test(noC)) add('STATEMENT','DYNAMIC CALL');
  }
  per[k].static=[...new Set(per[k].static)];
}
const list=Object.entries(uniq).map(([k,v])=>({k,pkg:v.pkg,users:[...v.users]}));
fs.writeFileSync('/workspace/dummy/docs/program/discover-raw/_raw/touch_pre.json',JSON.stringify({per,list},null,1));
console.log(list.map(x=>x.k+' @'+x.pkg+' ('+x.users.length+')').sort().join('\n'));
