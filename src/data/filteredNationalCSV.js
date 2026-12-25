// Lossless subset of the existing, canonical country CSV. Parse only enough
// CSV to identify observation_id, and retain the exact header/record bytes
// (including quotes, commas, line endings and embedded newlines).
export function selectNationalCSV(raw,ids){
 const text=String(raw),body=text.charCodeAt(0)===0xfeff?text.slice(1):text;
 const wanted=new Set(ids);if(!wanted.size)throw Error('No observations selected');
 let quoted=false,field='',fields=[],column=0,id='',begin=0,header=null,idColumn=-1,selected=[],found=new Set();
 const append=ch=>{if(header===null||column===idColumn)field+=ch};
 const finishField=()=>{
  if(header===null)fields.push(field);
  else if(column===idColumn)id=field;
  field='';column++;
 };
 function finish(end){
  finishField();
  if(header===null){
   header=body.slice(begin,end);idColumn=fields.indexOf('observation_id');
   if(idColumn<0)throw Error('Observation identifier column absent');
  }else{
   if(column!==fields.length)throw Error('Invalid canonical CSV row');
   if(wanted.has(id)){
    if(found.has(id))throw Error('Duplicate observation identifier');
    found.add(id);selected.push(body.slice(begin,end));
   }
  }
  begin=end;column=0;id='';field='';
 }
 for(let i=0;i<body.length;i++){
  const ch=body[i];
  if(ch==='"'){
   if(quoted&&body[i+1]==='"'){append('"');i++;}
   else quoted=!quoted;
  }else if(ch===','&&!quoted)finishField();
  else if((ch==='\r'||ch==='\n')&&!quoted){
   if(ch==='\r'&&body[i+1]==='\n')i++;
   finish(i+1);
  }else append(ch);
 }
 if(quoted)throw Error('Unclosed quoted field');
 if(begin<body.length)finish(body.length);
 if(!header||found.size!==wanted.size)throw Error('Incomplete canonical CSV selection');
 return '\ufeff'+header+selected.join('');
}
