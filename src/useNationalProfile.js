import {useCallback,useEffect,useState} from 'react';
import {loadNationalRecord,loadNationalFile,peekNationalFile,subscribeNationalFile} from './data/nationalTransport.js';
export {loadNationalRecord} from './data/nationalTransport.js';
export function useRecord(file,initialData){
 const [state,setState]=useState({file,data:peekNationalFile(file)||null,error:false});
 const [attempt,setAttempt]=useState(0);
 const retry=useCallback(()=>{
  if(!file||initialData)return;
  setAttempt(n=>n+1);
  // Retrying the exact observation requested by a deep link re-arms the
  // existing anchor observer. A later reader interaction still cancels it.
  const hash=location.hash,iso=file.slice(0,2);
  if(/^[a-z]{2}\.json$/.test(file)&&hash.startsWith('#national-observation-'+iso+'-')){
   requestAnimationFrame(()=>{if(location.hash===hash)window.dispatchEvent(new HashChangeEvent('hashchange'));});
  }
 },[file,initialData]);
 useEffect(()=>{
  if(initialData||!file)return;
  let active=true;
  const unsubscribe=subscribeNationalFile(file,data=>{if(active)setState({file,data,error:false});});
  const cleanup=()=>{active=false;unsubscribe();};
  if(peekNationalFile(file)!==undefined){setState({file,data:peekNationalFile(file),error:false});return cleanup;}
  setState({file,data:null,error:false});
  // Coalesce concurrent reads across the profile, export and thematic view.
  // Do not let a slower response overwrite a newer country selection.
  (/^([a-z]{2})\.json$/.test(file)?loadNationalRecord(file.slice(0,2)):loadNationalFile(file)).then(data=>{if(active)setState({file,data,error:false});})
   .catch(()=>{if(active)setState({file,data:null,error:true});});
  return cleanup;
 },[file,initialData,attempt]);
 if(initialData)return {file,data:initialData,error:false,retry};
 return {...(state.file===file?state:{file,data:peekNationalFile(file)||null,error:false}),retry};
}
export function useNationalProfile(iso2,initialData){return useRecord(iso2?iso2+'.json':null,initialData)}
