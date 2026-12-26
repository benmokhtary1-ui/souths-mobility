"""Validate comparable world denominators against original public source files."""
import csv,gzip,json,collections,subprocess,openpyxl
from pathlib import Path
root=Path(__file__).resolve().parent.parent
ds=root/'donnees-sources'
node="import {WORLD_CONTEXT} from './src/data/globalContext.js';import {scopeCountries} from './src/data/atlasScope.js';import {usdAt} from './src/data/pairedIndicators.js';console.log(JSON.stringify({world:WORLD_CONTEXT,countries:scopeCountries('all').map(c=>({...c,usd:usdAt(c.iso2,2024)}))}));"
data=json.loads(subprocess.check_output(['node','--input-type=module','-e',node],cwd=root,text=True))
g,c=data['world'],data['countries'];assert len(c)==54
# Extract World and same exact source series; retain platform scope.
w=openpyxl.load_workbook(ds/'undesa-2024-stock-par-destination.xlsx',read_only=True,data_only=True)
row=next(r for r in w['Table 1'].values if len(r)>12 and r[1]=='World')
assert row[12]==g['migration']['world'] and row[28]==g['migration']['worldWomen']
row=next(r for r in w['Table 2'].values if len(r)>12 and r[1]=='World')
assert round(row[11]*1000)==g['migration']['population'],row
assert sum(int(x['stock']) for x in c)==g['migration']['resident']
assert sum(x['female_count'] for x in c)==g['migration']['residentWomen']
assert sum(x['population_2024'] for x in c)==g['migration']['africanPopulation']
w=openpyxl.load_workbook(ds/'undesa-2024-stock-par-origine-et-destination.xlsx',read_only=True,data_only=True)
codes={int(x['id']) for x in c}|{732}
rows=[r for r in w['Table 1'].iter_rows(min_row=12,max_col=15,values_only=True) if r[6] in codes and isinstance(r[14],(int,float))]
assert sum(r[14] for r in rows if r[4]==900)==g['migration']['origin']
assert sum(r[14] for r in rows if r[4] in codes and r[4]!=r[6])==g['migration']['intra']
w=openpyxl.load_workbook(ds/'oit-population-active-par-statut-migratoire.xlsx',read_only=True,data_only=True)
rows={(r[2],r[5]):round(r[6]*1000) for r in w['2. Labour force by sex'].values if r[3]==2022 and r[4]=='Total'}
l=g['labour']
assert (rows['World','Migrants'],rows['Africa','Migrants'],rows['World','Total'],rows['Africa','Total'])==(l['world'],l['africa'],l['worldWorkforce'],l['africanWorkforce'])
with open(ds/'banque-mondiale-transferts-usd.csv',encoding='utf-8-sig') as f:
 for _ in range(4):next(f)
 wld=next(float(r['2024']) for r in csv.DictReader(f) if r['Country Code']=='WLD')
assert wld==g['remittances']['world']
values=[x['usd'] for x in c if x['usd'] is not None]
assert len(values)==g['remittances']['coverage'] and abs(sum(values)-g['remittances']['africa'])<.01
with gzip.open(ds/'unhcr-2024-population.json.gz','rt') as f:h=json.load(f)
assert h['maxPages']==1
afr=set('DZA EGY LBY MAR SDN TUN BEN BFA CPV CIV GMB GHA GIN GNB LBR MLI MRT NER NGA SEN SLE TGO AGO BWA SWZ LSO MOZ NAM ZAF ZMB ZWE BDI COM DJI ERI ETH KEN MDG MWI MUS RWA SYC SOM SSD UGA TZA CMR CAF TCD COG COD GNQ GAB STP'.split());assert len(afr)==54
r=collections.Counter()
for x in h['items']:assert x['year']==2024;r[x['coa_iso']]+=int(x['refugees'])
assert sum(r.values())==g['refugees']['world'] and sum(r[k] for k in afr)==g['refugees']['africa']
assert len(r.keys()&afr)==g['refugees']['coverage']
w=openpyxl.load_workbook(ds/'idmc-deplacement-conflit-et-catastrophes.xlsx',read_only=True,data_only=True)
rows=list(w.worksheets[0].values)[1:]
for k,j,field in [('conflict',3,'idp_conflict'),('disasters',9,'idp_disaster')]:
 values=[r[j] for r in rows if len(r)>j and isinstance(r[j],(int,float))]
 local=[x[field] for x in c if x[field] is not None]
 assert len(values)==g[k]['worldCoverage'] and sum(values)==g[k]['world']
 assert len(local)==g[k]['coverage'] and sum(local)==g[k]['africa']
print('World/ Africa: 7 comparable measures, exact original source denominators checked.')
