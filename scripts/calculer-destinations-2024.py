"""Recalculate AMH 2024 destination and EU administrative evidence.
Requires openpyxl. Reads the checked-in source workbook and two source snapshots.
Missing continental aggregate cells are not counted as zero unless the sum of the
reported, disjoint continental totals equals every origin's published World total.
"""
from pathlib import Path
import openpyxl, json, collections, subprocess, csv
root=Path(__file__).resolve().parent.parent
country_data=json.loads(subprocess.check_output(['node','--input-type=module','-e',"import {countryData} from './src/data/countries.js'; console.log(JSON.stringify(Object.values(countryData).flat().map(c=>[Number(c.id),c.iso2.toUpperCase(),c.name.en])))"],cwd=root,text=True))
codes={c[0] for c in country_data}|{732}
ds=root/'donnees-sources'
w=openpyxl.load_workbook(ds/'undesa-2024-stock-par-origine-et-destination.xlsx',read_only=True,data_only=True)
parts={900:'world',903:'africa',935:'asia',908:'europe',904:'latin',905:'north',909:'oceania',175:'mayotte',638:'reunion',654:'st_helena'}
origins=collections.defaultdict(dict);intra=0
for r in w['Table 1'].iter_rows(min_row=12,max_col=15,values_only=True):
 d,o,v=r[4],r[6],r[14]
 if o not in codes or not isinstance(v,(int,float)):continue
 if d in parts:origins[o][parts[d]]=v
 if d in codes and d!=o:intra+=v
assert len(origins)==55
for o,row in origins.items():
 assert sum(row.get(k,0) for k in ('africa','asia','europe','latin','north','oceania'))==row['world'],(o,row)
sums={k:sum(row.get(k,0) for row in origins.values()) for k in parts.values()}
assert sums['world']==45740765 and intra==24895606
other=sums['mayotte']+sums['reunion']+sums['st_helena']
assert sums['africa']-intra==other==147513
destination=[('intra',intra),('europe',sums['europe']),('asia',sums['asia']),('americas',sums['north']+sums['latin']),('oceania',sums['oceania']),('other_africa',other)]
assert sum(v for k,v in destination)==sums['world']
euro=json.loads((ds/'eurostat-2024-premiers-titres-ue27.json').read_text())
idx=euro['dimension']['citizen']['category']['index'];vals=euro['value'];states=euro.get('status',{})
assert euro['dimension']['geo']['category']['index']=={'EU27_2020':0}
assert euro['dimension']['time']['category']['index']=={'2024':0}
assert euro['dimension']['reason']['category']['index']=={'TOTAL':0} and euro['dimension']['duration']['category']['index']=={'TOTAL':0}
frontex=openpyxl.load_workbook(ds/'frontex-20261202-detections.xlsx',read_only=True,data_only=True)
rows=list(frontex['Detections_of_IBC'].values);h=next(x for x in rows if x[0]=='Route');hi=rows.index(h);cols=[i for i,x in enumerate(h) if isinstance(x,str) and x.endswith('2024')];assert len(cols)==12
by_name=collections.Counter()
for r in rows[hi+1:]:
 if r[2]:by_name[r[2]]+=sum(x for i in cols if isinstance(x:=r[i],(int,float)))
fix={'CV':'Cape Verde','CG':'Congo (Brazzaville)','CD':'Congo (Kinshasa)','CI':"Côte d'Ivoire",'SZ':'Swaziland','ST':'Sao Tome and Principe'}
admin=[]
for _,iso,name in country_data:
 k=str(idx[iso]);foreign=fix.get(iso,name);assert k in vals and foreign in by_name
 admin.append(dict(iso=iso,country=name,firstPermits=vals[k],eurostatFlag=states.get(k,''),detections=by_name[foreign],frontexName=foreign))
permits=sum(r['firstPermits'] for r in admin);detections=sum(r['detections'] for r in admin)
assert permits==671106 and detections==113773
result=dict(year=2024,total=sums['world'],destinations=dict(destination),territories={k:sums[k] for k in ('mayotte','reunion','st_helena')},americas={'north':sums['north'],'latin':sums['latin']},euAdmin=dict(firstPermits=permits,allFirstPermits=vals[str(idx['TOTAL'])],detections=detections,allDetections=sum(by_name.values()),coverage=54,unknownDetections=by_name['Unknown'],frontexAsOf='2026-12-02',eurostatRetrieved='2026-12-25'))
print(json.dumps(result,ensure_ascii=False,indent=2))
# A precise, lightweight public CSV preserves the full denominator, raw count and source.
pub=root/'public/data';pub.mkdir(exist_ok=True)
with (pub/'amh-destinations-2024.csv').open('w',encoding='utf-8',newline='') as f:
 cw=csv.writer(f);cw.writerow(['year','destination_group','persons','denominator','share_percent','source','definition'])
 for k,v in destination:cw.writerow([2024,k,v,sums['world'],round(100*v/sums['world'],6),'UN DESA IMS 2024 Destination and origin Table 1 both sexes','estimated mid-year stock; origins 54 AMH profiles (55 statistical codes)'])
with (pub/'amh-europe-administration-2024.csv').open('w',encoding='utf-8',newline='') as f:
 fields=list(admin[0])+['year','permit_scope','permit_definition','permit_source','detection_scope','detection_definition','detection_source','detection_revision']
 cw=csv.DictWriter(f,fieldnames=fields);cw.writeheader()
 for r in admin:
  cw.writerow(dict(r,year=2024,permit_scope='EU27_2020',permit_definition='first residence permits; all reasons and durations; citizenship',permit_source='https://ec.europa.eu/eurostat/api/dissemination/statistics/1.0/data/migr_resfirst?lang=en&geo=EU27_2020&time=2024&reason=TOTAL&duration=TOTAL',detection_scope='EU and Schengen-associated external borders',detection_definition='detections on entry; repeated detections possible; citizenship',detection_source='https://www.frontex.europa.eu/assets/Migratory_routes/2026/Monthly_detections_of_IBC_20261202.xlsx',detection_revision='2026-12-02'))
