from pathlib import Path
exec(Path(__file__).with_name('audit.py').read_text().split('summary=')[0])
p=json.load(open(Path(__file__).resolve().parents[2]/'src/data/nationalMetricPointers.json'))
def key(r): return (r['referenceDate'],r['url'].split('#')[0],norm(r['territorialScope']))
for iso,x in p.items():
 for keys in [('labour_force','employed','unemployed'),('population_total','male_population','female_population'),('population_total','urban_population','rural_population')]:
  if not all(k in x for k in keys):continue
  a,b,c=[byid[x[k]] for k in keys]
  if len(set(key(r) for r in [a,b,c]))==1 and len(set(norm(r['unit']) for r in [a,b,c]))==1 and a['value'] and abs(b['value']+c['value']-a['value'])/a['value']>.0005:
   print('MISMATCH',iso,keys,[(r['id'],r['value'],fr(r['indicator']),r['pageTable']) for r in [a,b,c]])
 for keys in [('labour_force','unemployed','unemployment_rate'),('population_total','female_population','female_population_share'),('population_total','urban_population','urban_share')]:
  if not all(k in x for k in keys):continue
  a,b,c=[byid[x[k]] for k in keys]
  if len(set(key(r) for r in [a,b,c]))==1 and norm(a['unit'])==norm(b['unit']) and a['value'] and abs(b['value']/a['value']*100-c['value'])>.15:
   print('RATIO MISMATCH',iso,keys,[(r['id'],r['value'],fr(r['indicator']),r['pageTable']) for r in [a,b,c]])
