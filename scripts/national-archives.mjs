// Deterministic Node-only ZIP32 with UTF-8 names, central directory and CRC32.
import {readFileSync,writeFileSync,statSync} from 'node:fs';
import {join} from 'node:path';
import {deflateRawSync,gzipSync} from 'node:zlib';
export const RAW_LIMIT=85_000_000;
const crcTable=Uint32Array.from({length:256},(_,i)=>{for(let k=0;k<8;k++)i=(i&1)?0xedb88320^(i>>>1):i>>>1;return i>>>0;});
export function crc32(bytes){let n=0xffffffff;for(const b of bytes)n=crcTable[(n^b)&255]^(n>>>8);return (n^0xffffffff)>>>0;}
export function zipFiles(entries){
 const local=[],central=[];let offset=0,centralSize=0;
 for(const [filename,bytes] of entries){
  const name=Buffer.from(filename),compressed=deflateRawSync(bytes,{level:6}),crc=crc32(bytes);
  if(bytes.length>=0xffffffff||compressed.length>=0xffffffff||offset>=0xffffffff)throw Error('ZIP32 size exceeded');
  const h=Buffer.alloc(30),c=Buffer.alloc(46);h.writeUInt32LE(0x04034b50,0);h.writeUInt16LE(20,4);h.writeUInt16LE(0x800,6);h.writeUInt16LE(8,8);h.writeUInt16LE(33,12);h.writeUInt32LE(crc,14);h.writeUInt32LE(compressed.length,18);h.writeUInt32LE(bytes.length,22);h.writeUInt16LE(name.length,26);
  c.writeUInt32LE(0x02014b50,0);c.writeUInt16LE(20,4);c.writeUInt16LE(20,6);c.writeUInt16LE(0x800,8);c.writeUInt16LE(8,10);c.writeUInt16LE(33,14);c.writeUInt32LE(crc,16);c.writeUInt32LE(compressed.length,20);c.writeUInt32LE(bytes.length,24);c.writeUInt16LE(name.length,28);c.writeUInt32LE(offset,42);
  local.push(h,name,compressed);central.push(c,name);offset+=h.length+name.length+compressed.length;centralSize+=c.length+name.length;
 }
 const e=Buffer.alloc(22);e.writeUInt32LE(0x06054b50,0);e.writeUInt16LE(entries.length,8);e.writeUInt16LE(entries.length,10);e.writeUInt32LE(centralSize,12);e.writeUInt32LE(offset,16);
 return Buffer.concat([...local,...central,e]);
}
export function generateNationalArchives(output){
 const csv=readFileSync(join(output,'observations.csv')),coverage=readFileSync(join(output,'country-coverage.json'));
 writeFileSync(join(output,'observations.zip'),zipFiles([['observations.csv',csv],['country-coverage.json',coverage]]));
 writeFileSync(join(output,'registry.json.gz'),gzipSync(readFileSync(join(output,'registry.json')),{level:6}));
 const info=f=>({file:f,bytes:statSync(join(output,f)).size});
 const raw=f=>({...info(f),published:info(f).bytes<=RAW_LIMIT});
 const meta={zip:info('observations.zip'),gzip:info('registry.json.gz'),csv:raw('observations.csv'),json:raw('registry.json'),countryCSV:'{iso2}.csv',coverage:info('country-coverage.json')};
 writeFileSync(join(output,'exports.json'),JSON.stringify(meta)+'\n');return meta;
}
