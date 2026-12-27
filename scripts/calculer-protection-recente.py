"""Recompute two newer UNHCR snapshots from complete frozen API responses.
2025 = end-year; 2026 = latest available period, end June (Mid-Year Trends).
Never interpret a country absent from the extract as zero.
"""
import gzip,json,hashlib,collections,argparse
from pathlib import Path
root=Path(__file__).resolve().parent.parent
fixture=json.loads((root/'scripts/fixtures/proof-003-hcr-2025.json').read_text())
codes=fixture['codes']
europe=set(fixture['europe'])
africa=set(codes.values())
assert len(africa)==54 and len(europe)==51 and not africa & europe
fields=dict(refugees='refugees',asylum='asylum_seekers',stateless='stateless',idps='idps')
snapshots={}
for year,date in [(2025,'2025-12-31'),(2026,'2026-06-30')]:
    archive=root/'donnees-sources'/f'unhcr-{year}-population.json.gz'
    raw=gzip.decompress(archive.read_bytes())
    data=json.loads(raw)
    rows=data['items']
    assert data['maxPages']==1 and rows and all(r['year']==year for r in rows)
    assert len({(r['coo_iso'],r['coa_iso']) for r in rows})==len(rows)
    source=f'https://api.unhcr.org/population/v1/population/?yearFrom={year}&yearTo={year}&coa_all=true&coo_all=true&limit=10000'
    totals={k:collections.Counter() for k in fields}
    for row in rows:
        for k,field in fields.items():
            # The four fields contain nonnegative integer counts, including
            # source-reported 0; any new nonnumeric category stops generation.
            n=int(row[field]); assert n>=0
            totals[k][row['coa_iso']]+=n
    countries={i:{k:totals[k].get(code) for k in fields} for i,code in sorted(codes.items())}
    origins=[r for r in rows if r['coo_iso'] in africa]
    origin_total=sum(int(r['refugees']) for r in origins)
    origin_in=sum(int(r['refugees']) for r in origins if r['coa_iso'] in africa)
    origin_eu=sum(int(r['refugees']) for r in origins if r['coa_iso'] in europe)
    snapshots[year]=dict(date=date,source=source,rows=len(rows),rawSha256=hashlib.sha256(raw).hexdigest(),
        world={k:sum(totals[k].values()) for k in fields},
        africa={k:sum(v[k] for v in countries.values() if v[k] is not None) for k in fields},
        coverage={k:sum(v[k] is not None for v in countries.values()) for k in fields},
        origins=dict(total=origin_total,inScope=origin_in,europe=origin_eu,other=origin_total-origin_in-origin_eu),
        countries=countries)
out=root/'src/data/protectionRecentData.js'
content='// Generated from the frozen UNHCR API extracts; do not edit by hand.\nexport const protectionRecentData='+json.dumps(snapshots,ensure_ascii=False,separators=(',',':'))+';\n'
parser=argparse.ArgumentParser()
parser.add_argument('--write',action='store_true')
args=parser.parse_args()
if args.write: out.write_text(content)
else: assert out.read_text()==content,'Latest protection series differs from frozen source'
for year,x in snapshots.items():
    print(year,x['date'],x['rows'],x['world'],x['africa'],x['coverage'],x['origins'])
