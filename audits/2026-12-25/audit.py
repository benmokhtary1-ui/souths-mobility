import gzip,json,pathlib,collections,re,math,urllib.parse,sys
D=pathlib.Path(sys.argv[1]); rows=[]; countries={}; categories=['census','migration_survey_report','administrative']; C=collections.Counter
for f in sorted((D/'records').glob('*.json*')):
 d=json.load(gzip.open(f,'rt') if f.suffix=='.gz' else open(f));iso=d['iso2'];assert iso==f.name[:2] and iso not in countries
 countries[iso]=d
 for cat in categories:
  for i,r in enumerate(d[cat]['sources']):
   rows.append(dict(r,id=f'{iso}-{cat}-{i}',iso=iso,cat=cat))
def fr(v):return v.get('fr','') if isinstance(v,dict) else str(v or '')
def en(v):return v.get('en','') if isinstance(v,dict) else str(v or '')
def norm(v):return re.sub(r'\s+',' ',fr(v).lower().strip())
def unique(groups):
 return {k:x for k,x in groups.items() if len(x)>1}
def details(x):return {k:x.get(k) for k in ['id','indicator','value','unit','referenceDate','pageTable','url','definition','limitation','duplicateOf','valueDomain','sourceOrigin']}
numeric=[r for r in rows if isinstance(r['value'],(int,float))]
invalid=[r for r in rows if r['value'] is not None and (not isinstance(r['value'],(int,float)) or not math.isfinite(r['value']))]
missing={k:[r['id'] for r in numeric if not fr(r.get(k)).strip() or not en(r.get(k)).strip()] for k in ['title','institution','url','referenceDate','publicationDate','pageTable','indicator','unit','definition','method','territorialScope','limitation']}
units=C(norm(r['unit']) for r in numeric)
percent=[r for r in numeric if norm(r['unit']) in {'%','pourcentage','percent','percentage','pour cent'}]
badpct=[r for r in percent if (r['value']<0 or r['value']>100) and r.get('valueDomain')!='signed']
money=[r for r in numeric if r['value']<0]
byid={r['id']:r for r in rows}
dup=collections.defaultdict(list); contra=collections.defaultdict(list); cross=collections.defaultdict(list)
for r in numeric:
 key=(r['iso'],r['referenceDate'],norm(r['indicator']),norm(r['unit']),norm(r['definition']),norm(r['territorialScope']),r['url'],r['pageTable'])
 dup[key+(r['value'],)].append(r)
 contra[key].append(r)
 cross[key[:-2]+(r['value'],)].append(r)
contradictions=[x for x in contra.values() if len({r['value'] for r in x})>1]
badurls=[r for r in rows if urllib.parse.urlsplit(r['url']).scheme not in ('https','http') or not urllib.parse.urlsplit(r['url']).netloc]
dup_links=[r for r in rows if r.get('duplicateOf')]
vlinks=[r for r in dup_links if r['duplicateOf'] not in byid or byid[r['duplicateOf']]['value']!=r['value']]
assert len(countries)==54
summary={'countries':len(countries),'rows':len(rows),'numeric':len(numeric),'notices':len(rows)-len(numeric),'country_status':C(d['status'] for d in countries.values()),'category_status':{k:C(d[k]['status'] for d in countries.values()) for k in categories},'source_status':C(r.get('sourceStatus') for r in rows),'source_origin':C(r.get('sourceOrigin') for r in numeric),'comparability':C(r.get('comparability') for r in numeric),'invalid':len(invalid),'missing':{k:len(x) for k,x in missing.items()},'units':units.most_common(35),'percentage_checks':len(percent),'percentage_outlier':len(badpct),'negative':len(money),'exact_duplicate_groups':len(unique(dup)),'exact_duplicate_rows':sum(len(x) for x in unique(dup).values()),'contradictions':len(contradictions),'raw_repeated_groups':len(unique(cross)),'badurls':len(badurls),'duplicate_links':len(dup_links),'invalid_links':len(vlinks)}
out={'summary':summary,'percentage_outliers':[details(r) for r in badpct],'negative':[details(r) for r in money],'exact_duplicate_groups':[[details(r) for r in x] for x in unique(dup).values()],'same_cell_contradictions':[[details(r) for r in x] for x in contradictions],'missing':missing,'country_counts':{i:{'all':sum(len(d[k]['sources']) for k in categories),'numeric':sum(sum(r['value'] is not None for r in d[k]['sources']) for k in categories)} for i,d in countries.items()}}
pathlib.Path('audit-machine.json').write_text(json.dumps(out,ensure_ascii=False,indent=2))
print(json.dumps(summary,ensure_ascii=False,indent=2))
