# Apply only directly confirmed metadata corrections from audit 1.
# Dry run by default, --apply explicitly writes the identified record file.
import gzip,json,pathlib,argparse,hashlib
p=argparse.ArgumentParser();p.add_argument('records',type=pathlib.Path);p.add_argument('--apply',action='store_true');args=p.parse_args()
path=next(args.records.glob('mr.json*')); compressed=path.suffix=='.gz'; data=json.loads(gzip.decompress(path.read_bytes()) if compressed else path.read_bytes())
assert data['iso2']=='mr'
rows=data['census']['sources']; changes=[]
def change(i,key,val):
 r=rows[i]; old=r.get(key)
 if old==val:return
 changes.append((f'mr-census-{i}',key,old,val))
 if val is None:r.pop(key,None)
 else:r[key]=val
assert rows[0]['value']==4927532
assert rows[10]['value']==125933 and rows[10]['indicator']['fr'].startswith('Population étrangère résidente')
assert rows[1637]['value']==100.1 and '65 et plus' in rows[1637]['indicator']['fr']
change(0,'limitation',{'fr':'Dénominateur, pas stock de migrants. Le thème 16 du RGPH5, PDF p.10, documente la nationalité déclarée (Q07) : 125 933 personnes de nationalité étrangère, soit 2,6 % de la population recensée, réfugiés compris. Cette définition diffère du statut migratoire du thème 15.','en':'Population denominator, not migrant stock. RGPH5 Theme 16, PDF p.10, records reported citizenship (Q07): 125,933 foreign nationals, 2.6% of the enumerated population, including refugees. This definition differs from migration status in Theme 15.'})
assert 'écart d’arrondi publié' in rows[1637]['limitation']['fr'] # Already explained; preserve.
# HTTP download confirmed Theme 16 to be an actual, readable PDF. Keep URLs unchanged.
for i,r in enumerate(rows):
 if r.get('documentAccess')=='direct_unconfirmed' and r['url'].split('#')[0]=='https://admin.ansade.mr/wp-content/uploads/2025/09/Theme-16-Population-etrangere-vivant-en-Mauritanie.pdf':
  change(i,'documentAccess',None)
print('Metadata changes:',len(changes),'in',len({r[0] for r in changes}),'observations; no value modifications.')
for x in changes[:4]:print(x)
if args.apply:
 payload=(json.dumps(data,ensure_ascii=False,separators=(',',':'))+'\n').encode()
 path.write_bytes(gzip.compress(payload,mtime=0) if compressed else payload)
