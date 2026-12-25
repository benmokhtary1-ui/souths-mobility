from pathlib import Path
exec(Path(__file__).with_name('audit.py').read_text().split('summary=')[0])
p=json.load(open(Path(__file__).resolve().parents[2]/'src/data/nationalMetricPointers.json'))
future=[r for r in numeric if re.match(r'^20(?:2[7-9]|[3-9][0-9])',str(r['referenceDate']))]
bad=[r for r in future if not re.search('proje[cct]|forecast|prévision|scénario|scenario', ' '.join(str(r.get(k,'')) for k in ['title','indicator','definition','method','limitation']),re.I)]
print('future nonprojection label in metadata',len(bad));print([(r['id'],r['indicator'],r['referenceDate'],r['title']) for r in bad[:10]])
for i,x in p.items():
 for k,id in x.items():
  r=byid[id]
  if r in future: print('future pointer',i,k,id)
