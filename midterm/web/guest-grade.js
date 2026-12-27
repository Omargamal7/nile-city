// Canonical Pages guest storage only. Existing shared saves are never overwritten.
// The web builder inserts pack identity before the legacy shell reads any saves.
const gradeGuestHost=location.origin==='https://nilecity.pages.dev';
const gradeGuestGrade=@GRADE@,gradeGuestPack=@PACK@,gradeGuestFirst=@FIRST@;
const gradeGuestGames=@GAMES@;
const gradeGuestKey=(prefix,p)=>gradeGuestHost?prefix+'g'+gradeGuestGrade+'.'+p:prefix+p;
function gradeGuestRead(prefix,p){
 const key=gradeGuestKey(prefix,p), existing=localStorage.getItem(key);
 if(existing!==null||!gradeGuestHost)return existing;
 // Scope only identifiable curriculum records. Legacy global coins, items, home and
 // core game history have no reliable owner; leave them untouched in the old keys.
 let next={};
 if(prefix==='nileClub.v1.')next={log:[],plays:[],shop:0};
 else if(prefix==='nileClub.extra.'||prefix==='nilePilot.'){
  const raw=localStorage.getItem(prefix+p);
  if(raw!==null){
   let old;try{old=JSON.parse(raw)}catch{old=null}
   if(old&&typeof old==='object'&&!Array.isArray(old)){
    const own=gradeGuestFirst?old:old.packs?.[gradeGuestPack];
    if(own&&typeof own==='object'&&!Array.isArray(own)){
     const kept={};
     for(const k of ['mid','pilots',...gradeGuestGames])if(Object.hasOwn(own,k))kept[k]=own[k];
     next=gradeGuestFirst?kept:{packs:{[gradeGuestPack]:kept}};
    }
    if(typeof old.sound==='boolean')next.sound=old.sound;
   }
  }
 }
 const result=JSON.stringify(next);
 // If quota prevents persistence, display the recovered curriculum anyway; the normal
 // save code reports future write failures. Never fall back to a shared mutable key.
 try{localStorage.setItem(key,result)}catch{lost=true}
 return result;
}
function gradeGuestLegacyBackup(p){
 if(!gradeGuestHost)return null;
 try{
  const core=localStorage.getItem('nileClub.v1.'+p),
   all=localStorage.getItem('nileClub.extra.'+p),
   small=localStorage.getItem('nilePilot.'+p);
  if(core===null&&all===null&&small===null)return null;
  // Preserve original bytes including malformed values instead of re-encoding them.
  return JSON.stringify({version:1,legacyPlayer:p+1,core,all,small},null,2);
 }catch{return null}
}
function gradeGuestExportLegacy(){
 const raw=gradeGuestLegacyBackup(player);if(!raw)return;
 const a=document.createElement('a');a.href=URL.createObjectURL(new Blob([raw],{type:'application/json'}));
 a.download='nile-city-legacy-guest-player-'+(player+1)+'.json';a.click();
 setTimeout(()=>URL.revokeObjectURL(a.href),4000);
}
