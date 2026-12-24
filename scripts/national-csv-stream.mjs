import assert from 'node:assert/strict';
import {createReadStream} from 'node:fs';
// Compiler CSV always quotes every field. Decode each field with an anchored
// lexer, preserving quoted CRLF/newlines and doubled quotes. Only a partial
// field and one row survive across chunk boundaries; no full-file cell arrays.
export async function* nationalCSVRows(path,{highWaterMark=256*1024}={}){
 const input=createReadStream(path,{encoding:'utf8',highWaterMark});
 const token=/"((?:[^"]|"")*)"(,|\r\n)/y;
 let buffer='',row=[],first=true;
 for await(const chunk of input){
  if(first){assert.ok(chunk.startsWith('\ufeff'),'CSV BOM missing');buffer=chunk.slice(1);first=false;}
  else buffer+=chunk;
  let position=0;
  while(position<buffer.length){
   token.lastIndex=position;const match=token.exec(buffer);if(!match)break;
   row.push(match[1].replace(/""/g,'"'));position=token.lastIndex;
   if(match[2]==='\r\n'){yield row;row=[];}
  }
  buffer=buffer.slice(position);
  // Prevent malformed exports from allocating unbounded memory. This is not a
  // limit on valid row length; any quoted field can span multiple chunks.
  if(buffer&&!buffer.startsWith('"'))throw Error('Malformed quoted CSV field');
 }
 assert.ok(!first,'Empty CSV');assert.equal(buffer,'','Incomplete or malformed final CSV field');assert.equal(row.length,0,'Incomplete final CSV row');
}
