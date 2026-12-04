const a=require('/workspace/dummy/docs/program/discover-raw/atc.json');
const only=a.objects.filter(o=>o.findings.length&&o.findings.every(f=>/time zones/.test(f.message))).map(o=>o.name);
console.log('onlySysMsg',only.length,only.join(', '));
const pk={}; for(const o of a.objects){pk[o.package]=pk[o.package]||{n:0,api:0,crit:0,p1:0}; for(const f of o.findings){pk[o.package].n++; if(f.check==='Usage of APIs')pk[o.package].api++; if(f.check==='Critical Statements')pk[o.package].crit++; if(f.priority===1)pk[o.package].p1++;}}
console.log(JSON.stringify(pk));
for(const o of a.objects) for(const f of o.findings) if(f.priority===1) console.log(o.name+' L'+f.line+' '+f.check.slice(0,25)+': '+f.message.slice(0,60)+(f.sapObject?' -> '+f.sapObject:''));
