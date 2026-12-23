#!/usr/bin/env python3
"""Compare country source fields to the committed UN DESA and IDMC workbooks.

Usage: python scripts/verifier-pays-sources.py [--apply]
Requires openpyxl (used by the existing data extraction utilities).
Default is read-only. --apply updates only the three source-backed fields.
"""
import argparse
import json
import re
import subprocess
from pathlib import Path

import openpyxl

ROOT = Path(__file__).resolve().parents[1]
PATH = ROOT / "src/data/countries.js"
ISO3 = dict(x.split(":") for x in """
dz:DZA ao:AGO bj:BEN bw:BWA bf:BFA bi:BDI cv:CPV cm:CMR cf:CAF td:TCD
km:COM cg:COG ci:CIV cd:COD dj:DJI eg:EGY gq:GNQ er:ERI sz:SWZ et:ETH
ga:GAB gm:GMB gh:GHA gn:GIN gw:GNB ke:KEN ls:LSO lr:LBR ly:LBY mg:MDG
mw:MWI ml:MLI mr:MRT mu:MUS ma:MAR mz:MOZ na:NAM ne:NER ng:NGA rw:RWA
st:STP sn:SEN sc:SYC sl:SLE so:SOM za:ZAF ss:SSD sd:SDN tz:TZA tg:TGO
tn:TUN ug:UGA zm:ZMB zw:ZWE
""".split())
YEARS = (1990,1995,2000,2005,2010,2015,2020,2024)

def base():
    js = "import {countryData} from './src/data/countries.js'; console.log(JSON.stringify(Object.values(countryData).flat()))"
    return json.loads(subprocess.check_output(["node","--input-type=module","-e",js],cwd=ROOT,text=True))

def source_values(countries):
    un = openpyxl.load_workbook(ROOT/"donnees-sources/undesa-2024-stock-par-destination.xlsx",read_only=True,data_only=True)
    stocks = {str(r[4]):r for r in un["Table 1"].iter_rows(min_row=12,values_only=True)}
    shares = {str(r[4]):r for r in un["Table 3"].iter_rows(min_row=12,values_only=True)}
    idmc = openpyxl.load_workbook(ROOT/"donnees-sources/idmc-deplacement-conflit-et-catastrophes.xlsx",read_only=True,data_only=True)
    displacement = {r[0]:r for r in idmc["1_Displacement_data"].iter_rows(min_row=2,max_col=11,values_only=True) if r[2]==2025}
    result = {}
    for c in countries:
        iso=c["iso2"]
        # Use exactly the workbook's country code and values. Missing cells
        # stay None; they do not assert that a country has no displaced people.
        r=displacement.get(ISO3[iso],(None,)*11)
        t=stocks[c["id"]]
        assert int(c["stock"])==t[12], (iso,"stock",c["stock"],t[12])
        assert abs(float(c["female"])-100*t[28]/t[12])<=.051, (iso,"female")
        for datum in c["history"]:
            assert int(datum["value"])==t[5+YEARS.index(datum["year"])], (iso,"history",datum)
        result[iso]={"evolution":f"{shares[c['id']][12]:.1f}","idp_conflict":r[3],"idp_disaster":r[9]}
    return result

def apply(expected):
    s=PATH.read_text()
    for iso,fields in expected.items():
        for key,value in fields.items():
            encoded=json.dumps(value,ensure_ascii=False)
            pattern=r'("iso2":\s*"'+iso+r'"(?:(?!"iso2":)[\s\S])*?"'+key+r'":\s*)(?:"[^"]*"|\d+|null)'
            s,n=re.subn(pattern,lambda m:m.group(1)+encoded,s,count=1)
            assert n==1,(iso,key)
    PATH.write_text(s)

def check(expected,countries):
    assert len(countries)==54 and set(expected)==set(ISO3)
    errors=[]
    for c in countries:
        for field,val in expected[c["iso2"]].items():
            if c[field]!=val: errors.append((c["iso2"],field,c[field],val))
    assert not errors, errors
    # Explicit regression checks for the previously fabricated zeroes/omitted 8.
    assert expected["cg"]["idp_disaster"]==8
    assert expected["dz"]["idp_conflict"] is None
    for field,total,n in [("idp_conflict",28995700,19),("idp_disaster",2756304,33)]:
        vals=[c[field] for c in countries if c[field] is not None]
        assert len(vals)==n,(field,len(vals))
        assert sum(vals)==total,(field,sum(vals))
    print("54 countries: UN DESA stocks, history, shares and IDMC end-2025 values checked; missing IDMC data remain null. Congo disaster=8.")

if __name__=="__main__":
    parser=argparse.ArgumentParser()
    parser.add_argument("--apply",action="store_true")
    args=parser.parse_args()
    data=base()
    expected=source_values(data)
    if args.apply:
        changed=[(c["iso2"],k,c[k],v) for c in data for k,v in expected[c["iso2"]].items() if c[k]!=v]
        apply(expected)
        print("Corrections:",len(changed),"fields", {k:sum(1 for row in changed if row[1]==k) for k in ("evolution","idp_conflict","idp_disaster")})
    check(expected,base())
