// These choices control presentation of existing series only. They do not
// compute or substitute statistical observations.
export const READING_CHOICES={
 population:['conflict','disaster','refugees','stateless','asylum'],
 displacement:['tous','domine','nonRenseigne','sansConflit'],
 stayview:['table','details']
};
export function readChoice(key,search){
 const v=new URLSearchParams(search).get(key);
 return READING_CHOICES[key].includes(v)?v:READING_CHOICES[key][0];
}
export function writeChoice(key,value,url){
 const next=new URL(url);
 if(!READING_CHOICES[key].includes(value)||value===READING_CHOICES[key][0])next.searchParams.delete(key);
 else next.searchParams.set(key,value);
 return next.pathname+next.search+next.hash;
}
