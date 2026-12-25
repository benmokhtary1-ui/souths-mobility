import {useEffect,useState} from 'react';
import {loadNationalRecord,loadNationalFile,peekNationalFile} from './data/nationalTransport.js';
export {loadNationalRecord} from './data/nationalTransport.js';
export function useRecord(file,initialData){
 const [state,setState]=useState({file,data:peekNationalFile(file)||null,error:false});
 useEffect(()=>{
  if(initialData||!file)return;
  let active=true;
  if(peekNationalFile(file)!==undefined){setState({file,data:peekNationalFile(file),error:false});return;}
  setState({file,data:null,error:false});
  // Coalesce concurrent reads across the profile, export and thematic view.
  // Do not let a slower response overwrite a newer country selection.
  (/^([a-z]{2})\.json$/.test(file)?loadNationalRecord(file.slice(0,2)):loadNationalFile(file)).then(data=>{if(active)setState({file,data,error:false});})
   .catch(()=>{if(active)setState({file,data:null,error:true});});
  return ()=>{active=false;};
 },[file,initialData]);
 if(initialData)return {file,data:initialData,error:false};
 return state.file===file?state:{file,data:peekNationalFile(file)||null,error:false};
}
export function useNationalProfile(iso2,initialData){return useRecord(iso2?iso2+'.json':null,initialData)}
