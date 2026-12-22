from load import *
print(ev("""async()=>{let ctx=new AudioContext(),bad=[],n=0;for(let [k,v] of Object.entries(tracks)){try{let b=await ctx.decodeAudioData(Uint8Array.from(atob(v.audio),c=>c.charCodeAt(0)).buffer);if(!b.getChannelData(0).some(x=>Math.abs(x)>.01))bad.push(k);n++}catch{bad.push(k)}}return [n,bad.length,bad.slice(0,3)]}"""))
for w in [390,820,1280]:
 page.set_viewport_size(dict(width=w,height=844))
 print(w,ev("""()=>{let count=0,bad=[],check=k=>{if(document.documentElement.scrollWidth>innerWidth+1)bad.push(k)}
 for(let [k,a] of Object.entries(revBank)){
 midLesson(k);check(k);beginPlay(0);
 a.items.forEach((x,i)=>{if(i)stepRev(1);check(revKey());let bs=[...document.querySelectorAll('.ans')];if(bs.length){let yes=bs.find(b=>b.textContent===x[1]);if(innerWidth===390)bs.find(b=>b!==yes).click();yes.click()}else document.querySelector('.ansbox button').click();
 if(!document.querySelector('.feedbackbox')||!revData().marks[revKey()])throw Error(revKey());count++})}
 return [count,bad.length,bad.slice(0,10)]}"""),errors[:3])
browser.close()
