from pathlib import Path
exec(Path(__file__).with_name('audit.py').read_text().split('summary=')[0])
from collections import Counter
for kind, vals in [('fraction_people',[r for r in numeric if norm(r['unit'])=='personnes' and isinstance(r['value'],float) and not r['value'].is_integer()]),('unknown_origin',[r for r in numeric if r.get('sourceOrigin')=='unknown']),('bad_partial',[r for r in numeric if r.get('sourceStatus')!='verified']),('future_reference',[r for r in numeric if re.match(r'^20(?:2[7-9]|[3-9][0-9])',str(r['referenceDate']))]),('future_publication',[r for r in numeric if re.match(r'^20(?:2[7-9]|[3-9][0-9])',str(r['publicationDate']))])]:
 print(kind,len(vals));print(Counter(r['iso'] for r in vals)); 
 for r in vals[:20]:print(r['id'],r['value'],fr(r['indicator']),r.get('referenceDate'),r.get('pageTable'))
