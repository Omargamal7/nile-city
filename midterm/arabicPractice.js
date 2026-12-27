// Practice-only accessibility. Existing account/guest course shelves already isolate and save settings.
const arabicPractice=(()=>{
 const defaults={read:true,hints:true};let current=null,serial=0;
 const settings=()=>{const s=courseShelf().arabicPractice;return{read:s?.read!==false,hints:s?.hints!==false}};
 function change(key,on){if(!Object.hasOwn(defaults,key)||typeof on!=='boolean')return false;const s=settings();s[key]=on;courseShelf().arabicPractice=s;saveClub();if(key==='read'&&!on)stop();return true}
 function stop(){serial++;if(!current)return;const c=current;current=null;if(c.audio){c.audio.pause();c.audio.removeAttribute('src');c.audio.load()}if(c.utterance&&window.speechSynthesis)window.speechSynthesis.cancel();c.notify('')}
 const normal=t=>String(t??'').normalize('NFC').replace(/\s+/g,' ').trim();
 const arText=t=>String(t??'').match(/[\u0600-\u06FF\u0750-\u077F\u08A0-\u08FF](?:[\u0600-\u06FF\u0750-\u077F\u08A0-\u08FF\s،؛؟.!…«»ـ]*)/g)?.map(s=>s.trim()).filter(Boolean).join('، ')||'';
 function keyFor(text){const exact=normal(text);if(!exact)return null;
  if(typeof revBank==='object')for(const [page,entry] of Object.entries(revBank))if(page.startsWith('ar'))for(const [i,item] of (entry.items||[]).entries()){const k='mid-ar-'+page+'-q'+i;if(tracks[k]&&normal(item[0])===exact)return k}
  if(typeof pilotAr==='object')for(const [name,line] of Object.entries(pilotAr)){const k='mid-ar-pilot-'+name;if(tracks[k]&&normal(line)===exact)return k}
  for(const [k,v] of Object.entries(tracks))if(k.startsWith('ar-')&&v.text&&normal(v.text)===exact)return k;
  return null;
 }
 function read({text,key,owner,notify=()=>{}}){
  if(!settings().read){notify('Read aloud is off.');return false}
  stop();if(typeof stopVoice==='function')stopVoice();const ticket=serial,clip=(key&&/^mid-ar-|^ar-/.test(key)&&tracks[key])||tracks[keyFor(text)];
  const finish=msg=>{if(ticket!==serial)return;current=null;notify(msg)};
  if(clip?.audio){const audio=new Audio();current={audio,owner,notify};audio.src=/^a\/[0-9a-f]{12}\.mp3$/.test(clip.audio)?clip.audio:'data:audio/mpeg;base64,'+clip.audio;audio.onended=()=>finish('Finished reading.');audio.onerror=()=>finish('Recording could not play.');notify('Playing recorded question…');audio.play()?.catch(()=>finish('Audio could not play. Tap Read aloud again.'));return true}
  const words=arText(text),speak=window.speechSynthesis,voice=speak?.getVoices().find(v=>v.localService===true&&/^ar(?:[-_]|$)/i.test(v.lang));
  if(!words){notify('No Arabic question text to read.');return false}
  if(!voice||typeof SpeechSynthesisUtterance!=='function'){notify('No local Arabic voice or exact recording available.');return false}
  const utterance=new SpeechSynthesisUtterance(words);utterance.voice=voice;utterance.lang=voice.lang;utterance.rate=.9;current={utterance,owner,notify};utterance.onend=()=>finish('Finished reading.');utterance.onerror=()=>finish('Local Arabic voice could not play.');notify('Reading with device Arabic voice…');speak.speak(utterance);return true;
 }
 function mount(parent,{text,key,hint,onHint=()=>{},onChange=()=>{}}={}){
  const panel=document.createElement('div');panel.className='apPractice';panel.innerHTML='<div class="apControls"><button type="button" data-ap="read-toggle"></button><button type="button" data-ap="hints-toggle"></button><button type="button" data-ap="read">Read aloud</button><button type="button" data-ap="hint">Hint</button></div><p role="status" aria-live="polite" class="apStatus"></p>';
  const b=k=>panel.querySelector('[data-ap="'+k+'"]'),status=panel.querySelector('.apStatus'),value=x=>typeof x==='function'?x():x;
  const update=()=>{const s=settings();for(const k of ['read','hints']){const x=b(k+'-toggle');x.textContent=(k==='read'?'Read aloud':'Hints')+': '+(s[k]?'On':'Off');x.setAttribute('aria-pressed',String(s[k]))}b('read').hidden=!s.read;b('hint').hidden=!s.hints||!hint;onChange(s)};
  for(const k of ['read','hints'])b(k+'-toggle').onclick=()=>{change(k,!settings()[k]);status.textContent='';update()};
  b('read').onclick=()=>read({text:value(text),key:value(key),owner:panel,notify:m=>status.textContent=m});
  b('hint').onclick=()=>{if(!settings().hints)return;onHint();status.textContent=value(hint)||'Read the question again and look for the clue word.'};
  parent.prepend(panel);update();return panel;
 }
 function stopOwner(owner){if(current?.owner===owner)stop()}
 // Stop only practice playback when its screen/frame disappears, not explanation narration.
 const observer=new MutationObserver(()=>{if(current&&!current.owner?.isConnected)stop()});observer.observe(document.documentElement,{childList:true,subtree:true});
 window.addEventListener('pagehide',stop);document.addEventListener('visibilitychange',()=>{if(document.hidden)stop()});
 return{settings,change,mount,read,stop,stopOwner,keyFor,arText};
})();
