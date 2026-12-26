import assert from 'node:assert/strict';
import {readFileSync,readdirSync} from 'node:fs';
import {gzipSync} from 'node:zlib';
import {join} from 'node:path';
const html=readFileSync('dist/index.html','utf8');
const entry=[...new Set([...html.matchAll(/["']\/assets\/([^"']+\.js)["']/g)].map(m=>m[1]))];
const assets=readdirSync('dist/assets');
for(const name of ['narrativesData','library','glossary','BilateralExplorer','NationalSources','searchRanking','authorWorks','PageGovernance','PageMobility','PageData','ProjectAnalysis','openingNote','PageAtlas','PageEvidence','PageLibrary','PageGlossary','PageAbout','PageProfile','nationalIndex','africaMapPaths','PdfCountryDossier','nationalMetrics','nationalIndicators','nationalSummary','nationalExportFields','profileExportSeries']){
  const chunks=assets.filter(f=>f.startsWith(name+'-')&&f.endsWith('.js'));
  assert.ok(chunks.length>0,`${name}: corpus must have its own chunk`);
  assert.ok(chunks.every(f=>!entry.includes(f)),`${name}: not required by the first HTML entry`);
}
let bytes=0,gzip=0;
for(const name of entry){
  const data=readFileSync(join('dist/assets',name));
  bytes+=data.length;
  gzip+=gzipSync(data,{level:9}).length;
}
assert.ok(bytes<790_000&&gzip<280_000,`Initial JS budget exceeded: ${bytes} bytes; gzip ${gzip}`);
console.log(`Budget du premier chargement JS : ${bytes} octets, gzip ${gzip} octets. Corpus éditoriaux, matrice bilatérale et rubriques lourdes chargés à la demande.`);
