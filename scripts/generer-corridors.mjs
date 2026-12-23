// Reproduce the AMH directed intra-African matrix from the deposited official workbook.
// Usage: node scripts/generer-corridors.mjs [workbook] [output]
import { readFileSync, writeFileSync } from 'node:fs';
import {dirname,join} from 'node:path';
import { countryData } from '../src/data/countries.js';

const fichier=process.argv[2]||'donnees-sources/undesa-2024-stock-par-origine-et-destination.xlsx';

// --- Lecture minimale d'un .xlsx -------------------------------------------
// Un classeur est un zip de XML. Plutôt que d'ajouter une dépendance pour lire
// trois colonnes, on décompresse à la main : les seules pièces nécessaires sont
// la table des chaînes partagées et la feuille du tableau 1.
const zip = readFileSync(fichier);

const finDuCentral = (() => {
  for (let i = zip.length - 22; i >= 0; i--) {
    if (zip.readUInt32LE(i) === 0x06054b50) return i;
  }
  throw new Error('archive illisible : fin de répertoire introuvable');
})();

const entrees = new Map();
{
  let p = zip.readUInt32LE(finDuCentral + 16);
  const n = zip.readUInt16LE(finDuCentral + 10);
  for (let k = 0; k < n; k++) {
    const nl = zip.readUInt16LE(p + 28);
    const el = zip.readUInt16LE(p + 30);
    const cl = zip.readUInt16LE(p + 32);
    const nom = zip.toString('utf8', p + 46, p + 46 + nl);
    entrees.set(nom, {
      methode: zip.readUInt16LE(p + 10),
      taille: zip.readUInt32LE(p + 20),
      brute: zip.readUInt32LE(p + 24),
      offset: zip.readUInt32LE(p + 42),
    });
    p += 46 + nl + el + cl;
  }
}

const { inflateRawSync } = await import('node:zlib');
const lire = (nom) => {
  const e = entrees.get(nom);
  if (!e) throw new Error('pièce absente de l’archive : ' + nom);
  const nl = zip.readUInt16LE(e.offset + 26);
  const el = zip.readUInt16LE(e.offset + 28);
  const debut = e.offset + 30 + nl + el;
  const brut = zip.subarray(debut, debut + e.taille);
  return e.methode === 0 ? brut.toString('utf8') : inflateRawSync(brut).toString('utf8');
};

// --- Les chaînes partagées --------------------------------------------------
const chaines = [];
{
  const xml = lire('xl/sharedStrings.xml');
  for (const si of xml.split('<si>').slice(1)) {
    let t = '';
    for (const m of si.matchAll(/<t[^>]*>([\s\S]*?)<\/t>/g)) t += m[1];
    chaines.push(t.replace(/&amp;/g, '&').replace(/&lt;/g, '<')
                  .replace(/&gt;/g, '>').replace(/&quot;/g, '"').replace(/&#39;/g, "'"));
  }
}

// --- Quelle feuille porte le tableau 1 -------------------------------------
const nomDeFeuille = (() => {
  const wb = lire('xl/workbook.xml');
  const rels = lire('xl/_rels/workbook.xml.rels');
  const m = [...wb.matchAll(/<sheet[^>]*name="([^"]*)"[^>]*r:id="([^"]*)"/g)]
    .find(x => x[1].trim().toLowerCase() === 'table 1');
  if (!m) throw new Error('feuille « Table 1 » introuvable');
  const r = new RegExp('Id="' + m[2] + '"[^>]*Target="([^"]*)"').exec(rels);
  return 'xl/' + r[1].replace(/^\/?xl\//, '');
})();

// --- Les colonnes utiles ----------------------------------------------------
// E : code de la destination · G : code de l'origine · O : l'année 2024,
// les deux sexes (le premier des trois blocs de huit millésimes).
// H..O portent les huit millésimes des deux sexes : 1990, 1995, 2000, 2005,
// 2010, 2015, 2020, 2024. On les lit tous pour pouvoir vérifier les
// évolutions que le site annonce, et pas seulement le dernier état.
const COL = { dest: 'E', orig: 'G', valeur: 'O' };
const MILLESIMES = { 1990:'H', 1995:'I', 2000:'J', 2005:'K', 2010:'L', 2015:'M', 2020:'N', 2024:'O' };

const lignes = [];
{
  const xml = lire(nomDeFeuille);
  for (const m of xml.matchAll(/<row[^>]*r="(\d+)"[^>]*>([\s\S]*?)<\/row>/g)) {
    const num = +m[1];
    if (num < 12) continue;                       // en-têtes
    const cases = {};
    // Deux formes de cellule cohabitent, et les confondre coute cher : une
    // cellule vide s'ecrit `<c r="C13" s="122"/>`, sans fermeture. Un motif qui
    // attend `</c>` avale alors tout jusqu'a la fermeture de la cellule
    // SUIVANTE, et perd la vraie valeur au passage — c'est ce qui faisait
    // disparaitre la colonne E sur les lignes « World », donc le denominateur
    // entier. On reconnait donc les deux formes explicitement.
    for (const c of m[2].matchAll(/<c\b([^>]*?)\/>|<c\b([^>]*)>([\s\S]*?)<\/c>/g)) {
      const attrs = c[1] !== undefined ? c[1] : c[2];
      const corps = c[3];
      if (corps === undefined) continue;            // cellule vide
      const r = /r="([A-Z]+)\d+"/.exec(attrs);
      if (!r) continue;
      const col = r[1];
      if (col !== COL.dest && col !== COL.orig
          && !Object.values(MILLESIMES).includes(col)) continue;
      const type = /t="([^"]*)"/.exec(attrs);
      const v = /<v>([\s\S]*?)<\/v>/.exec(corps);
      if (!v) continue;
      cases[col] = (type && type[1] === 's') ? chaines[+v[1]] : v[1];
    }
    if (cases[COL.dest] === undefined || cases[COL.orig] === undefined) continue;
    lignes.push(cases);
  }
}

const years = Object.keys(MILLESIMES).map(Number);
const ids = [...new Set(Object.values(countryData).flat().map(c=>Number(c.id)))].sort((a,b)=>a-b);
if (ids.length!==54) throw Error('périmètre attendu : 54');
const accepted = new Set([...ids,732]);
const norm = x => x===732 ? 504 : x;
const pairs = new Map();
for (const l of lignes) {
  const o=Number(l[COL.orig]), d=Number(l[COL.dest]);
  if (!accepted.has(o) || !accepted.has(d) || norm(o)===norm(d)) continue;
  const k=norm(o)+':'+norm(d);
  const vals=pairs.get(k) ?? years.map(()=>null);
  for(let i=0;i<years.length;i++){
    const raw = l[MILLESIMES[years[i]]];
    if(raw===undefined || String(raw).trim()==='' || !Number.isFinite(Number(raw))) continue;
    const v=Number(raw); if(v<0 || !Number.isInteger(v)) throw Error('stock non entier');
    vals[i]=(vals[i]??0)+v;
  }
  pairs.set(k,vals);
}
const rows=[];
for(const o of ids) for(const d of ids) if(o!==d) rows.push([o,d,...(pairs.get(o+':'+d)??years.map(()=>null))]);
const coverage=Object.fromEntries(years.map((y,i)=>{
  const vals=rows.map(r=>r[i+2]);
  const observed=vals.filter(v=>v!==null).length;
  return [y,{total:vals.reduce((s,v)=>s+(v??0),0),observed,positive:vals.filter(v=>v>0).length,zero:vals.filter(v=>v===0).length,missing:vals.length-observed}];
}));
if(rows.length!==2862 || coverage[2024].total!==24895606 || coverage[2024].observed!==733) throw Error('contrôle de couverture/total échoué');
const meta={source:'UN DESA International Migrant Stock 2024 – Destination and origin, Table 1, both sexes',url:'https://www.un.org/development/desa/pd/content/international-migrant-stock',countryCount:ids.length,pairs:rows.length,normalization:'UN DESA area code 732 folded into Morocco (504) under platform convention; normalized same-country pairs excluded. Missing matrix rows are null, not zero. Coverage refers to numeric cells in the source, not direct empirical observations.',coverage};
const output=process.argv[3]||'src/data/bilateralCorridors.js';
writeFileSync(output,'// Generated by scripts/generer-corridors.mjs; do not edit manually.\nexport const BILATERAL_YEARS='+JSON.stringify(years)+';\nexport const BILATERAL_META='+JSON.stringify(meta)+';\nexport const BILATERAL_ROWS=[\n'+rows.map(r=>'  '+JSON.stringify(r)).join(',\n')+'\n];\n');
writeFileSync(join(dirname(output),'bilateralMeta.js'),'// Generated by scripts/generer-corridors.mjs; lightweight coverage and reference years.\nexport const BILATERAL_YEARS='+JSON.stringify(years)+';\nexport const BILATERAL_META='+JSON.stringify(meta)+';\n');
console.log(coverage);
