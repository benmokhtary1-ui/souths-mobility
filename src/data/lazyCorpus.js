// Long editorial collections are fetched only when read or searched.
// Reuse the same promise and immutable data across page changes.
const load={
  evidence:()=>import('../narrativesData.js').then(m=>m.evidenceCheckData),
  library:()=>import('./library.js').then(m=>m.libraryData),
  glossary:()=>import('./glossary.js').then(m=>m.glossaryData),
  corridors:()=>import('../BilateralExplorer.jsx'),
  authorWorks:()=>import('./authorWorks.js'),
};
const records=new Map();
const pending=new Map();

export const peekCorpus=key=>records.get(key);
export function loadCorpus(key){
  if(records.has(key))return Promise.resolve(records.get(key));
  if(pending.has(key))return pending.get(key);
  const loader=load[key];
  if(!loader)return Promise.reject(new Error('Unknown corpus: '+key));
  const task=loader().then(data=>{records.set(key,data);pending.delete(key);return data;},
    error=>{pending.delete(key);throw error;});
  pending.set(key,task);
  return task;
}
export function cachedSearchCorpus(){
  const evidenceCheckData=peekCorpus('evidence'),libraryData=peekCorpus('library'),glossaryData=peekCorpus('glossary');
  return evidenceCheckData&&libraryData&&glossaryData?{evidenceCheckData,libraryData,glossaryData}:null;
}
export async function loadSearchCorpus(){
  const [evidenceCheckData,libraryData,glossaryData]=await Promise.all(['evidence','library','glossary'].map(loadCorpus));
  return {evidenceCheckData,libraryData,glossaryData};
}
