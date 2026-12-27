
;(()=>{
'use strict';
const VERSION=1,MAX=230000,ids={5:['island','park','neighbourhood','divers','shipwreck','farm','camping'],6:['online-exams','sports','social-media']},fields={5:['hook','who','setting','problem','events','climax','feelings','actions','transitions','solution','lesson','final'],6:['general','thesis','proTopic','proReason','proExplain','proExample','proClose','conTopic','conReason','conExplain','conExample','conClose','restate','call']};
const isObject=v=>!!v&&typeof v==='object'&&!Array.isArray(v);
const clip=(v,n)=>typeof v==='string'?v.slice(0,n):'';
function clean(g,v){
 if(!ids[g]||!isObject(v)||v.v!==VERSION||v.grade!==g||!isObject(v.work))return null;
 const result={v:VERSION,grade:g,active:ids[g].includes(v.active)?v.active:ids[g][0],work:{}};
 for(const id of ids[g]){const w=v.work[id];if(!isObject(w))continue;let plan={};
  if(isObject(w.plan))for(const k of fields[g])plan[k]=clip(w.plan[k],600);
  result.work[id]={plan,draft:Array.from({length:4},(_,i)=>clip(w.draft?.[i],2500)),title:g===5?clip(w.title,140):'',checked:Array.isArray(w.checked)?[...new Set(w.checked.filter(x=>Number.isInteger(x)&&x>=0&&x<9))]:[]};
 }
 return result
}
function identity(grade,guestSlot){
 let a=window.NileAccount,gen=typeof a?.gen==='function'?a.gen():0,profile=typeof a?.getProfile==='function'?a.getProfile():null;
 if(profile){
  if(Number(profile.grade)!==grade||typeof profile.id!=='string'||profile.id.length>120||!profile.id.trim())return {key:null,gen};
  return {key:'nilecity:writing-studio:v1:g'+grade+':profile:'+encodeURIComponent(profile.id),gen};
 }
 const slot=typeof guestSlot==='function'?guestSlot():null;
 if(slot!==null&&(!Number.isInteger(slot)||slot<0||slot>1))return {key:null,gen};
 return {key:'nilecity:writing-studio:v1:g'+grade+':guest'+(slot===null?'':':player'+slot),gen}
}
function nonce(){
 const buf=new Uint8Array(16);window.crypto.getRandomValues(buf);return Array.from(buf,b=>b.toString(16).padStart(2,'0')).join('')
}
const encoded=v=>JSON.stringify(v).replace(/</g,'\\u003c').replace(/\u2028/g,'\\u2028').replace(/\u2029/g,'\\u2029');
function mount({host,grade,html,onClose,guestSlot}){
 grade=Number(grade);if(!ids[grade]||!host||typeof host.replaceChildren!=='function'||typeof html!=='string'||!html.includes('<head>'))throw Error('Invalid writing studio mount');
 const id=identity(grade,guestSlot),token=nonce();let saved=null,enabled=!!id.key,closed=false;
 try{if(id.key){const raw=localStorage.getItem(id.key);if(raw&&raw.length<=MAX)saved=clean(grade,JSON.parse(raw))}}catch{enabled=false}
 const frame=document.createElement('iframe');frame.title='Writing Studio · Grade '+grade;frame.setAttribute('sandbox','allow-scripts');frame.style.cssText='display:block;width:100%;height:calc(100dvh - 90px);min-height:460px;border:0;background:#102a3b;border-radius:14px;';
 const config={grade,nonce:token,saved,enabled};
 frame.srcdoc=html.replace('<head>','<head><script>window.NileWritingConfig='+encoded(config)+';<\/script>');
 function dispose(){if(closed)return;closed=true;window.removeEventListener('message',receive);observer.disconnect()}
 function receive(e){const m=e.data;if(closed||!frame.isConnected||e.source!==frame.contentWindow||!isObject(m)||m.nonce!==token)return;
  const now=identity(grade,guestSlot);if(now.gen!==id.gen||now.key!==id.key){dispose();return}
  if(m.type==='nile-writing-save'){
   let ok=false,note='Local storage unavailable. Copy your draft before leaving.';
   if(enabled&&id.key&&typeof m.payload==='string'&&m.payload.length<=MAX)try{const value=clean(grade,JSON.parse(m.payload));if(value){localStorage.setItem(id.key,JSON.stringify(value));ok=true}}catch{}
   frame.contentWindow.postMessage({type:'nile-writing-status',nonce:token,ok,note:ok?'':note},'*')
  }else if(m.type==='nile-writing-close'){dispose();if(typeof onClose==='function')onClose();else if(frame.isConnected)frame.remove()}
 }
 const observer=new MutationObserver(()=>{if(!frame.isConnected)dispose()});
 window.addEventListener('message',receive);host.replaceChildren(frame);observer.observe(document.body,{childList:true,subtree:true});
 return {frame,dispose}
}
window.NileWritingStudio=Object.freeze({mount});
})();
