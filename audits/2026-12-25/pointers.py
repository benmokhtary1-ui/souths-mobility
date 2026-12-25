from pathlib import Path
exec(Path(__file__).with_name('audit.py').read_text().split('summary=')[0])
p=json.load(open(Path(__file__).resolve().parents[2]/'src/data/nationalMetricPointers.json')); print('pointers',sum(map(len,p.values())))
for iso,x in p.items():
 for k,id in x.items():
  r=byid[id]; 
  if k in ['population_total','foreign_citizens_count','foreign_birth_count','international_migrant_stock','foreign_citizens_share','foreign_birth_share']:
   print(iso,k,id,r['value'],fr(r['unit']),r['referenceDate'],fr(r['indicator']),r['pageTable'])
for iso,x in p.items():
 if not all(k in x for k in ['population_total','male_population','female_population']):continue
 a,b,c=[byid[x[k]] for k in ['population_total','male_population','female_population']]
 if len(set((r['referenceDate'],norm(r['unit']),norm(r['territorialScope'])) for r in [a,b,c]))==1:
  if a['value'] and abs(b['value']+c['value']-a['value'])/a['value']>.001:print('SEX_MISMATCH',iso,a['value'],b['value'],c['value'],[r['id'] for r in [a,b,c]])
