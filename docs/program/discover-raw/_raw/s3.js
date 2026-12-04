
const fs=require('fs');
const r=JSON.parse(fs.readFileSync('/workspace/dummy/docs/program/discover-raw/_raw/atc_enriched.json','utf8'));
for(const o of r.objects) for(const f of o.findings) if(/Usage of APIs|Critical|deprecated|API Release|WHERE Condition|cluster|pool/.test(f.check+f.message)) console.log(o.name, 'L'+f.line, 'P'+f.priority, f.check.slice(0,20), '|', f.message.slice(0,70), '|', f.sapObjectsInStatement.join(','), '|', (f.statement||'').slice(0,110));
