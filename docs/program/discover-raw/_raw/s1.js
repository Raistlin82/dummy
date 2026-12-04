
const fs=require('fs');
const runs=JSON.parse(fs.readFileSync('/workspace/dummy/docs/program/discover-raw/_raw/atc_runs.json','utf8'));
for(const x of runs){ if(!x.ok){console.log(x.objects.join(','),'->',x.raw.slice(0,400));continue;}
 const p=JSON.parse(x.raw);
 if(!p.coverage){console.log(x.batch,x.objects.join(','),'single complete='+p.complete,'findings='+p.findingCount,'processed='+p.processedObjectCount);continue;}
 console.log(x.batch,'complete='+p.complete,'n='+p.findingCount,'trunc='+p.runs.map(r=>r.truncated),'cov='+p.coverage.map(c=>c.name+':'+c.status+':'+c.findingCount).join(' '),'inc='+JSON.stringify(p.incompleteReasons));}
