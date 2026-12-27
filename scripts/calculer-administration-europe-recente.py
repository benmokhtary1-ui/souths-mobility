"""Recompute same-year 2025 administrative indicators, separate from 2024 stock."""
from pathlib import Path
import openpyxl,json,collections,csv,argparse
root=Path(__file__).resolve().parent.parent
ds=root/'donnees-sources'
countries=json.loads((ds/'national-sources/countries.json').read_text())
euro=json.loads((ds/'eurostat-2025-premiers-titres-ue27.json').read_text())
assert euro['dimension']['geo']['category']['index']=={'EU27_2020':0}
assert euro['dimension']['time']['category']['index']=={'2025':0}
assert euro['dimension']['reason']['category']['index']=={'TOTAL':0}
assert euro['dimension']['duration']['category']['index']=={'TOTAL':0}
idx=euro['dimension']['citizen']['category']['index'];vals=euro['value'];states=euro.get('status',{})
frontex=openpyxl.load_workbook(ds/'frontex-20261202-detections.xlsx',read_only=True,data_only=True)
rows=list(frontex['Detections_of_IBC'].values); h=next(x for x in rows if x[0]=='Route');hi=rows.index(h)
cols=[i for i,x in enumerate(h) if isinstance(x,str) and x.endswith('2025')]
assert len(cols)==12 and len(countries)==54
by_name=collections.Counter()
for r in rows[hi+1:]:
 if r[2]:by_name[r[2]]+=sum(x for i in cols if isinstance(x:=r[i],(int,float)))
fix={'CV':'Cape Verde','CG':'Congo (Brazzaville)','CD':'Congo (Kinshasa)','CI':"Côte d'Ivoire",'SZ':'Swaziland','ST':'Sao Tome and Principe'}
admin=[]
eu='https://ec.europa.eu/eurostat/api/dissemination/statistics/1.0/data/migr_resfirst?lang=en&geo=EU27_2020&time=2025&reason=TOTAL&duration=TOTAL'
fr='https://www.frontex.europa.eu/assets/Migratory_routes/2026/Monthly_detections_of_IBC_20261202.xlsx'
for c in sorted(countries,key=lambda c:c['iso2']):
 iso=c['iso2'].upper();k=str(idx[iso]);foreign=fix.get(iso,c['en'])
 assert k in vals and foreign in by_name,(iso,foreign)
 admin.append(dict(iso=iso,country=c['en'],firstPermits=vals[k],eurostatFlag=states.get(k,''),detections=by_name[foreign],frontexName=foreign,year=2025,permit_scope='EU27_2020',permit_definition='first residence permits; all reasons and durations; citizenship',permit_source=eu,detection_scope='EU and Schengen-associated external borders',detection_definition='detections on entry; repeated detections possible; citizenship',detection_source=fr,detection_revision='2026-12-02'))
result=dict(year=2025,firstPermits=sum(r['firstPermits'] for r in admin),allFirstPermits=vals[str(idx['TOTAL'])],detections=sum(r['detections'] for r in admin),allDetections=sum(by_name.values()),coverage=54,unknownDetections=by_name['Unknown'],frontexAsOf='2026-12-02',eurostatUpdated=euro['updated'],eurostatRetrieved='2026-12-27',eurostatURL=eu,frontexURL=fr,csv='/data/amh-europe-administration-2025.csv')
content='// Generated from the frozen official Eurostat and Frontex extracts.\nexport const EURO_ADMIN_2025='+json.dumps(result,ensure_ascii=False,separators=(',',':'))+';\n'
p=argparse.ArgumentParser();p.add_argument('--write',action='store_true');args=p.parse_args()
out=root/'src/data/europeAdministration2025.js'; csvfile=root/'public/data/amh-europe-administration-2025.csv'
if args.write:
 out.write_text(content)
 with csvfile.open('w',encoding='utf-8',newline='') as f:
  w=csv.DictWriter(f,list(admin[0]));w.writeheader();w.writerows(admin)
else:
 assert out.read_text()==content
 with csvfile.open(encoding='utf-8',newline='') as f: assert list(csv.DictReader(f))==[{k:str(v) for k,v in r.items()} for r in admin]
print(json.dumps(result,ensure_ascii=False,indent=2))
