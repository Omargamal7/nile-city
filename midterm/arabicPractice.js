// Practice-only accessibility. Existing account/guest course shelves isolate and save settings.
// A read request is a queue of displayed parts, never a correctness or score object.
const arabicPractice=(()=>{
 const defaults={read:true,hints:true};let current=null,serial=0;
 const settings=()=>{const s=courseShelf().arabicPractice;return{read:s?.read!==false,hints:s?.hints!==false}};
 function change(key,on){if(!Object.hasOwn(defaults,key)||typeof on!=='boolean')return false;const s=settings();s[key]=on;courseShelf().arabicPractice=s;saveClub();if(key==='read'&&!on)stop();return true}
 function releaseAudio(c){const a=c.audio;if(!a)return;c.audio=null;a.onended=a.onerror=null;a.pause();a.removeAttribute('src');a.load()}
 function stop(){serial++;if(!current)return;const c=current;current=null;releaseAudio(c);if(c.utterance&&window.speechSynthesis)window.speechSynthesis.cancel();c.notify('')}
 const normal=t=>String(t??'').normalize('NFC').replace(/\s+/g,' ').trim();
 const arText=t=>String(t??'').match(/[\u0600-\u06FF\u0750-\u077F\u08A0-\u08FF](?:[\u0600-\u06FF\u0750-\u077F\u08A0-\u08FF\s،؛؟.!…«»ـ]*)/g)?.map(s=>s.trim()).filter(Boolean).join('، ')||'';
 const asset=k=>typeof k==='string'&&/^(?:mid-)?(?:ar|en)-/.test(k)&&tracks[k]?.audio?tracks[k]:null;
 function keyFor(text){const exact=normal(text);if(!exact)return null;
  // Future filename suggestions are never playable until explicitly promoted to reviewed keys.
  const map=typeof arabicPracticeAudioMap==='object'?arabicPracticeAudioMap:null,m=map&&Object.hasOwn(map,exact)?map[exact]:null;
  if(m)for(const k of (m.keys||[]))if(asset(k))return k;
  if(typeof pilotAr==='object')for(const [name,line] of Object.entries(pilotAr)){const k='mid-ar-pilot-'+name;if(asset(k)&&normal(line)===exact)return k}
  if(typeof pilotEn==='object')for(const [name,line] of Object.entries(pilotEn)){const k='mid-en-pilot-'+name;if(asset(k)&&normal(line)===exact)return k}
  for(const [k,v] of Object.entries(tracks))if(/^(?:ar|en)-/.test(k)&&v.text&&normal(v.text)===exact&&asset(k))return k;
  return null;
 }
 // Split only on a change of displayed script; retain the original spelling, vowel marks,
 // punctuation and numbers. No inferred Arabic vocalization and no cloud voice.
 function segments(text){const t=normal(text),out=[];let lang='',buf='';const flush=()=>{if(buf.trim())out.push({text:buf.trim(),lang:lang||'en'});buf=''};
  for(const ch of t){const next=/\p{Letter}/u.test(ch)?(/\p{Script=Arabic}/u.test(ch)?'ar':/\p{Script=Latin}/u.test(ch)?'en':''):'';
   if(next&&lang&&next!==lang){flush();lang=next}else if(next&&!lang)lang=next;buf+=ch
  }flush();return out;
 }
 const voiceFor=(lang)=>window.speechSynthesis?.getVoices?.().find(v=>v.localService===true&&new RegExp('^'+lang+'(?:[-_]|$)','i').test(v.lang));
 const mediaURL=clip=>/^a\/[0-9a-f]{12}\.mp3$/.test(clip.audio)?clip.audio:'data:audio/mpeg;base64,'+clip.audio;
 function readParts({parts,owner,notify=()=>{},localOnly=false,enabled=()=>settings().read}){
  if(!enabled()){notify('Read aloud is off.');return false}
  stop();if(typeof stopVoice==='function')stopVoice();
  const items=(Array.isArray(parts)?parts:[]).filter(p=>p&&normal(p.text)).map((p,i)=>({text:normal(p.text),key:p.key,label:p.label||'Part '+(i+1)}));
  if(!items.length){notify('No visible text to read.');return false}
  const c={owner,notify,ticket:serial,audio:null,utterance:null,unavailable:[],played:0};current=c;
  const valid=()=>current===c&&serial===c.ticket&&enabled();
  const mark=(label,lang,reason)=>{const key=(lang==='ar'?'Arabic':lang==='en'?'English':'Recording')+': '+reason;let row=c.unavailable.find(x=>x.key===key);if(!row){row={key,labels:[]};c.unavailable.push(row)}if(!row.labels.includes(label))row.labels.push(label)};
  const finished=()=>{if(!valid())return;current=null;notify(c.unavailable.length?(c.played?'Read available parts. ':'')+'Unavailable: '+c.unavailable.map(x=>x.labels.join(', ')+' ('+x.key+')').join('; '):'Finished reading.')};
  function clipPlay(clip,label,done,failed){if(!valid())return;releaseAudio(c);const audio=new Audio();c.audio=audio;audio.src=mediaURL(clip);let ended=false;const finish=ok=>{if(ended||!valid())return;ended=true;releaseAudio(c);if(ok){c.played++;done()}else failed()};audio.onended=()=>finish(true);audio.onerror=()=>finish(false);notify('Reading '+label+' (recording)…');try{audio.play()?.catch(()=>finish(false))}catch{finish(false)}}
  function speakSegment(seg,label,done){if(!valid())return;const clip=localOnly?null:asset(keyFor(seg.text));if(clip){clipPlay(clip,label,done,()=>local(seg,label,done));return}local(seg,label,done)}
  function local(seg,label,done){if(!valid())return;const voice=voiceFor(seg.lang),speak=window.speechSynthesis;if(!voice||!speak||typeof SpeechSynthesisUtterance!=='function'){mark(label,seg.lang,'No local '+(seg.lang==='ar'?'Arabic':'English')+' voice or exact recording available');done();return}
   const u=new SpeechSynthesisUtterance(seg.text);u.voice=voice;u.lang=voice.lang;u.rate=.9;c.utterance=u;let ended=false;
   const finish=ok=>{if(ended||!valid())return;ended=true;c.utterance=null;if(ok)c.played++;else mark(label,seg.lang,'device voice could not play');done()};u.onend=()=>finish(true);u.onerror=()=>finish(false);notify('Reading '+label+' with local '+(seg.lang==='ar'?'Arabic':'English')+' voice…');try{speak.speak(u)}catch{finish(false)}
  }
  function fallback(item,done){const seg=segments(item.text);let j=0;const next=()=>{if(!valid())return;if(j===seg.length){done();return}speakSegment(seg[j++],item.label,next)};next()}
  let i=0;const next=()=>{if(!valid())return;if(i===items.length){finished();return}const item=items[i++],clip=localOnly?null:asset(item.key)||asset(keyFor(item.text));if(clip)clipPlay(clip,item.label,next,()=>fallback(item,next));else fallback(item,next)};next();return true;
 }
 function read({text,key,owner,notify=()=>{}}){return readParts({parts:[{text,key,label:'Question'}],owner,notify})}
 // DOM text only, not answer flags. A full aria-label is allowed specifically for the writing slip preview.
 function choiceText(value){if(typeof value==='string')return normal(value);if(!value||!value.getClientRects?.().length||value.closest?.('[hidden]'))return '';return normal(value.closest?.('.mwChoices')?value.getAttribute('aria-label')||value.innerText||value.textContent:value.innerText||value.textContent)}
 function mount(parent,{text,key,choices,uniformChoices=false,hint,onHint=()=>{},onChange=()=>{}}={}){
  const panel=document.createElement('div');panel.className='apPractice';panel.innerHTML='<div class="apControls"><button type="button" data-ap="read-toggle"></button><button type="button" data-ap="hints-toggle"></button><button type="button" data-ap="read">Read aloud</button><button type="button" data-ap="choices">Read choices</button><button type="button" data-ap="hint">Hint</button></div><p role="status" aria-live="polite" class="apStatus"></p>';
  const b=k=>panel.querySelector('[data-ap="'+k+'"]'),status=panel.querySelector('.apStatus'),value=x=>typeof x==='function'?x():x;
  const visibleChoices=()=>Array.from(value(choices)||[]).map(choiceText).filter(Boolean);
  const update=()=>{const s=settings();for(const k of ['read','hints']){const x=b(k+'-toggle');x.textContent=(k==='read'?'Read aloud':'Hints')+': '+(s[k]?'On':'Off');x.setAttribute('aria-pressed',String(s[k]))}b('read').hidden=!s.read;b('choices').hidden=!s.read||!choices;b('hint').hidden=!s.hints||!hint;onChange(s)};
  for(const k of ['read','hints'])b(k+'-toggle').onclick=()=>{change(k,!settings()[k]);status.textContent='';update()};
  b('read').onclick=()=>read({text:value(text),key:value(key),owner:panel,notify:m=>status.textContent=m});
  b('choices').onclick=()=>{const texts=visibleChoices();readParts({parts:texts.map((text,i)=>({text,label:'Choice '+(i+1)})),owner:panel,notify:m=>status.textContent=m,localOnly:uniformChoices&&texts.some(t=>!asset(keyFor(t)))})};
  b('hint').onclick=()=>{if(!settings().hints)return;onHint();status.textContent=value(hint)||'Read the question again and look for the clue word.'};
  parent.prepend(panel);update();return panel;
 }
 function stopOwner(owner){if(current?.owner===owner)stop()}
 const observer=new MutationObserver(()=>{if(current&&!current.owner?.isConnected)stop()});observer.observe(document.documentElement,{childList:true,subtree:true});
 window.addEventListener('pagehide',stop);document.addEventListener('visibilitychange',()=>{if(document.hidden)stop()});
 return{settings,change,mount,read,readParts,readEnglishParts:opts=>readParts({...opts,localOnly:true,enabled:()=>true}),stop,stopOwner,keyFor,arText,segments};
})();
