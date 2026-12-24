"""Append distinct national observations. Partial lots require explicit opt-in.
Usage: python scripts/enrichir-sources-nationales.py ORIGINAL ENRICHMENTS OUTPUT [--allow-partial] [--lot LOT] [--checked-at YYYY-MM-DD]
"""
import argparse, copy, datetime, json, pathlib
p=argparse.ArgumentParser(description=__doc__)
p.add_argument('original',type=pathlib.Path);p.add_argument('enrichments',type=pathlib.Path);p.add_argument('output',type=pathlib.Path)
p.add_argument('--allow-partial',action='store_true');p.add_argument('--lot');p.add_argument('--checked-at')
args=p.parse_args()
base,enrich,out=args.original,args.enrichments,args.output
if base.resolve()==out.resolve(): raise ValueError('Output must differ from input')
countries=json.loads((base/'countries.json').read_text())
missing=[c['iso2'] for c in countries if not (enrich/(c['iso2']+'.json')).exists()]
if missing and not args.allow_partial: raise ValueError(('Unreviewed countries',missing))
(out/'records').mkdir(parents=True,exist_ok=True)
(out/'countries.json').write_text((base/'countries.json').read_text())
categories=('census','migration_survey_report','administrative')
def bi(x): return x if isinstance(x,dict) else {'fr':str(x or ''),'en':str(x or '')}
def key(s): return json.dumps([s.get('title'),s.get('url'),s.get('referenceDate'),bi(s.get('indicator')),s.get('value'),bi(s.get('unit')),s.get('valueRelation','eq')],ensure_ascii=False,sort_keys=True)
def merge_dict(old,new):
 if isinstance(old,dict) and isinstance(new,dict):
  result=copy.deepcopy(old)
  for k,v in new.items(): result[k]=merge_dict(result[k],v) if k in result else v
  return result
 if isinstance(old,list) and isinstance(new,list): return old+[v for v in new if v not in old]
 return new
total=added=0
for c in countries:
 iso=c['iso2']; r=json.loads((base/'records'/f'{iso}.json').read_text());assert r['iso2']==iso
 f=enrich/f'{iso}.json'; e=json.loads(f.read_text()) if f.exists() else {}
 if e: assert e['iso2']==iso
 added_here=0
 for category in categories:
  exists={key(s) for s in r[category]['sources']}
  for v in e.get('additions',{}).get(category,[]):
   assert isinstance(v,dict) and v.get('url','').startswith(('https://','http://')), (iso,category,v)
   assert v.get('value') is None or isinstance(v['value'],(int,float)) and not isinstance(v['value'],bool),(iso,category,v)
   for k in ['indicator','unit','definition','method','territorialScope','limitation']:
    if k not in v: raise ValueError((iso,category,k))
   if key(v) not in exists:
    r[category]['sources'].append(v);exists.add(key(v));added+=1;added_here+=1
  total+=len(r[category]['sources'])
 if e.get('comparisonOverride'):r['comparison']=e['comparisonOverride']
 if e.get('notes'):
  extra=bi(e['notes']);old=bi(r.get('notes'))
  r['notes']={l:' '.join(x for x in [old.get(l),extra.get(l) if extra.get(l) not in (old.get(l) or '') else None] if x) for l in ('fr','en')}
 if f.exists() and (args.lot or e.get('coverage') is not None or e.get('deepening')):
  # Separate query scope and chronological review log from historic source status.
  d=e.get('deepening') or {}
  date=args.checked_at or d.get('checkedAt') or e.get('checkedAt') or datetime.date.today().isoformat()
  lot=args.lot or d.get('lot') or e.get('lot') or enrich.name
  review={'lot':lot,'checkedAt':date,'status':'reviewed','coverage':e.get('coverage',d.get('coverage',{}))}
  history=r.get('deepening',{}).get('reviews',[])
  existing=next((v for v in history if v.get('lot')==lot and v.get('checkedAt')==date),None)
  if existing:
   existing['coverage']=merge_dict(existing.get('coverage',{}),review['coverage'])
   existing['addedObservations']=existing.get('addedObservations',0)+added_here
  else: history.append({**review,'addedObservations':added_here})
  r['deepening']={'status':'reviewed','lastCheckedAt':date,'lot':lot,'coverage':merge_dict(r.get('deepening',{}).get('coverage',{}),review['coverage']),'reviews':history}
  r['checkedAt']=max(date,r.get('checkedAt') or date)
 (out/'records'/f'{iso}.json').write_text(json.dumps(r,ensure_ascii=False,indent=2)+'\n')
print(f'54 pays · {added} observations ajoutées · {total} total · {54-len(missing)} dossiers du lot. Dossiers initiaux intacts.')
