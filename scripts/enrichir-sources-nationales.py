"""Preserve the original 54-country register; append distinct documented observations.
Usage: python scripts/enrichir-sources-nationales.py ORIGINAL ENRICHMENTS OUTPUT.
"""
import json,pathlib,sys,hashlib,collections
base,enrich,out=map(pathlib.Path,sys.argv[1:4]);(out/'records').mkdir(parents=True,exist_ok=True)
countries=json.loads((base/'countries.json').read_text())
(out/'countries.json').write_text((base/'countries.json').read_text())
categories=('census','migration_survey_report','administrative')
def bi(x): return x if isinstance(x,dict) else {'fr':str(x or ''),'en':str(x or '')}
def key(s): return json.dumps([s.get('title'),s.get('url'),s.get('referenceDate'),bi(s.get('indicator')),s.get('value'),bi(s.get('unit')),s.get('valueRelation','eq')],ensure_ascii=False,sort_keys=True)
total=added=0;missing=[]
for c in countries:
 iso=c['iso2']; r=json.loads((base/'records'/f'{iso}.json').read_text())
 assert r['iso2']==iso
 f=enrich/f'{iso}.json'
 if not f.exists():missing.append(iso);e={}
 else:e=json.loads(f.read_text());assert e['iso2']==iso
 for category in categories:
  exists={key(s) for s in r[category]['sources']}
  for v in e.get('additions',{}).get(category,[]):
   assert isinstance(v,dict) and v.get('url','').startswith(('https://','http://')), (iso,category,v)
   assert v.get('value') is None or isinstance(v['value'],(int,float)),(iso,category,v)
   for k in ['indicator','unit','definition','method','territorialScope','limitation']:
    if k not in v: raise ValueError((iso,category,k))
   if key(v) not in exists:
    r[category]['sources'].append(v);exists.add(key(v));added+=1
  total+=len(r[category]['sources'])
 if e.get('comparisonOverride'):r['comparison']=e['comparisonOverride']
 if e.get('notes'):
  extra=bi(e['notes']);old=bi(r.get('notes'))
  r['notes']={l:' '.join(x for x in [old.get(l),extra.get(l)] if x) for l in ('fr','en')}
 (out/'records'/f'{iso}.json').write_text(json.dumps(r,ensure_ascii=False,indent=2)+'\n')
assert not missing,('Unreviewed countries',missing)
print(f'54 pays · {added} observations ajoutées · {total} total. Dossiers initiaux intacts.')
