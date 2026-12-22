// ================= Scene 2: step back =================
// One whole season. 13 weeks across, 7 days down, one square for each day. Today is the last square.
const WX=8,WY=6,GG=4,SW=(560-2*WX-12*GG)/13,SH=34,WETDAYS=[90,37],GROUPS={w1:[90,91],w7:[84,90],w30:[61,84],w91:[0,61]};
const cell=i=>({x:WX+Math.floor(i/7)*(SW+GG),y:WY+(i%7)*(SH+GG)});
const day=i=>{const c=cell(i),w=WETDAYS.includes(i),x=c.x+SW/2,y=c.y+SH/2;return `<rect x="${c.x}" y="${c.y}" width="${SW}" height="${SH}" rx="5" fill="${w?'#1e5bb8':'#ffe9a8'}" stroke="none"/>`+(w?`<path d="M${x} ${y-13}C${x+4} ${y-6} ${x+10} ${y} ${x+10} ${y+4}A10 9 0 0 1 ${x-10} ${y+4}C${x-10} ${y} ${x-4} ${y-6} ${x} ${y-13}Z" fill="#fff" stroke="none"/>`:`<circle cx="${x}" cy="${y}" r="7.5" fill="#f59a12" stroke="none"/>`)};
const wall=(id,[a,b])=>svg(id,Array.from({length:b-a},(_,k)=>day(a+k)).join(''));
const WEEK=['1 day','1 week','1 month','the whole summer'],LAYER=['w1','w7','w30','w91'];
const strip=k=>`<div class="ruler" id="s${k}"><span>${WEEK[k]}</span><b>${k<3?'weather':'climate'} <span lang="ar" style="color:${k<3?'#a9ceff':'#ffe48a'}">${k<3?'الطَّقْس':'الْمُنَاخ'}</span></b></div>`;
const SAY={0:{key:'rain',dur:3000,en:'The weather is rainy today.'},3:{key:'years',dur:4280,en:'The climate here is usually dry in summer.'}};
const EN2=[SAY[0].en,'A week is a short time. Still weather.','A month is a short time. Still weather.',SAY[3].en];
const rainy=()=>weatherPitch('rain').replace('style="display:block;width:100%;height:auto;overflow:hidden"','class="L" preserveAspectRatio="xMidYMid slice"');
const bar=k=>k===0?`<span class="endB">الطَّقْسُ</span> مُمْطِرٌ الْيَوْمَ.`:k===3?`<span style="color:#ffe48a">الْمُنَاخُ</span> هُنَا جَافٌّ عَادَةً فِي الصَّيْفِ.`:`<span class="endB">الطَّقْس</span>`;
let stop=0,zfree=false;
function back(){halt();clear();stop=0;zfree=false;rate=1;
 $('#m').innerHTML=head(2)+`<div class="stage" role="img" aria-label="Today's rainy pitch, then one square for every day of the summer" style="background:#182f4e">${Object.entries(GROUPS).map(([id,g])=>wall(id,g)).join('')}${svg('ring',(c=>`<rect x="${c.x-2}" y="${c.y-2}" width="${SW+4}" height="${SH+4}" rx="7" stroke="#fff" stroke-width="5"/>`)(cell(90)))}<div class="L" id="today" style="background:#77a8cf;overflow:hidden">${rainy()}</div>${[0,1,2,3].map(strip).join('')}</div>
 <div class="line wbar" lang="ar">${[0,1,2,3].map(k=>`<span id="b${k}">${bar(k)}</span>`).join('')}</div>
 <p class="eng" id="en"></p><p class="q" id="q">Your teammate said, “It never rains here in summer.”</p><div class="row" id="r">${btn('▶ Start','today1()')}</div><p class="chip" id="g" hidden></p><p class="note">Made-up numbers, for practice.</p>`;setStop(0)}
const small=()=>{const c=cell(90);return `translate(${((c.x+SW/2-280)/5.6).toFixed(2)}%,${((c.y+SH/2-150)/3).toFixed(2)}%) scale(${(SW/560).toFixed(4)},${(SH/300).toFixed(4)})`};
function setStop(k){stop=k;LAYER.forEach((id,i)=>$('#'+id).style.opacity=k>0&&i<=k?1:0);$('#ring').style.opacity=0;$('#today').style.opacity=k?0:1;$('#today').style.transform=k?small():'none';[0,1,2,3].forEach(i=>{$('#s'+i).style.opacity=i===k?1:0;$('#b'+i).style.opacity=i===k?1:0})}
// from one stop to another. Only moving, scaling and fading
function stepTimeline(a,b,D,o={}){clear();const at=ms=>Math.min(1,Math.max(0,ms/D)),go=o.go??60,len=(a===0||b===0)?(o.len??1200):0,land=go+len;
 const flip=(id,x,y,ms,f=200)=>{if(x!==y)add('#'+id,[{opacity:x,offset:0},{opacity:x,offset:at(ms)},{opacity:y,offset:at(ms+f)},{opacity:y,offset:1}],D)};
 if(a===0||b===0){const A=a===0?'translate(0%,0%) scale(1,1)':small(),B=a===0?small():'translate(0%,0%) scale(1,1)';add('#today',[{transform:A,opacity:1,offset:0},{transform:A,opacity:1,offset:at(go),easing:'cubic-bezier(.4,0,.2,1)'},{transform:B,opacity:1,offset:at(land)},{transform:B,opacity:a===0?0:1,offset:at(land+1)},{transform:B,opacity:a===0?0:1,offset:1}],D)}
 LAYER.forEach((id,i)=>{const x=a>0&&i<=a?1:0,y=b>0&&i<=b?1:0;flip(id,x,y,y>x?(i===0?land-40:(o.squares??land+80)+(i-Math.max(a,1))*260):go,i===0?40:260)});
 const sw=o.word??(b===0?go:land+120);[0,1,2,3].forEach(i=>{const x=i===a?1:0,y=i===b?1:0;flip('s'+i,x,y,sw,60);flip('b'+i,o.bar0??x,y,sw,60)});
 if(o.ring)add('#ring',[{opacity:0,offset:0},{opacity:0,offset:at(o.ring)},{opacity:1,offset:at(o.ring+120)},{opacity:1,offset:1}],D);
 document.querySelectorAll('.probe').forEach(e=>e.classList.remove('probe'));$('#b'+b).classList.add('probe')}
function glide(D){if(RM()){seek(D);return Promise.resolve(true)}const t=token,s=now();return new Promise(ok=>{const f=()=>{if(t!==token)return ok(false);const m=Math.min(D,now()-s);seek(m);if(m<D)tick=requestAnimationFrame(f);else ok(true)};tick=requestAnimationFrame(f)})}
async function today1(){$('#r').innerHTML='';if(!await say('rain'))return;$('#en').textContent=EN2[0];$('#q').textContent='So was your teammate wrong? Say what you think. Then step back.';$('#r').innerHTML=btn('Yes',"think('yes')")+btn('No',"think('no')");say('T2a')}
// Today shrinks into one square. "Each square is one day": the rest of the week appears. "Blue means rain": the blue square gets a ring.
async function think(v){halt();$('#g').hidden=false;$('#g').textContent='You said: '+v;$('#r').innerHTML='';$('#en').textContent='';$('#q').textContent='That was one day. Each square is one day. Blue means rain.';stepTimeline(0,1,5410,{go:250,len:1250,squares:2050,word:2050,ring:RING});stop=1;if(!await drive('T2b2',5410))return;clear();setStop(1);$('#en').textContent=EN2[1];more()}
function more(){$('#q').textContent=stop===1?'One wet day in this week.':'Still only one wet day.';$('#r').innerHTML=btn('⇤ Step back',"onward()")}
async function onward(){$('#r').innerHTML='';$('#en').textContent='';halt();
 if(stop===1){stepTimeline(1,2,700);if(!await glide(700))return;clear();setStop(2);$('#en').textContent=EN2[2];more();return}
 $('#q').textContent='The whole summer.';stepTimeline(2,3,4280,{squares:60,word:80});stop=3;if(!await drive('years',4280))return;clear();setStop(3);$('#en').textContent=EN2[3];
 $('#q').textContent='A short time is weather. A long time, like a whole season, is climate.';if(!await say('T2c2'))return;$('#q').textContent='The longer we record, the clearer the pattern.';if(!await say('T2e'))return;zfree=true;$('#g').hidden=true;stops();say('T2d')}
function stops(){$('#q').textContent='Step in and out. Then tell someone the difference.';$('#r').innerHTML=`<div class="stops">${['1 day','1 week','1 month','summer'].map((t,k)=>btn(t,`zg(${k})`,`aria-pressed="${k===stop}"`)).join('')}</div>`+btn('See both','both2()')}
async function zg(k){halt();const a=stop;$('#en').textContent='';document.querySelectorAll('.stops button').forEach((b,i)=>b.setAttribute('aria-pressed',i===k));const s=SAY[k];
 if(a===k){if(s)await say(s.key);$('#en').textContent=EN2[k];return}
 const D=s?s.dur:(a===0?1700:700);stepTimeline(a,k,D,s?{go:60,len:900,word:k===3?80:60}:{len:900});stop=k;const ok=s?await drive(s.key,D):await glide(D);if(!ok)return;clear();setStop(k);$('#en').textContent=EN2[k]}
function both2(){halt();clear();const pic=k=>`<div class="stage" style="background:#182f4e">${k?Object.values(GROUPS).map(g=>wall('',g)).join(''):`<div class="L" style="overflow:hidden">${rainy()}</div>`}${strip(k)}</div>`;
 $('#m').innerHTML=head(2)+`<div class="both">${[0,3].map(k=>`<figure>${pic(k)}<figcaption><b lang="ar" dir="rtl">${k?'<span style="color:#8a5a00">الْمُنَاخُ</span> هُنَا جَافٌّ عَادَةً فِي الصَّيْفِ.':'<span style="color:var(--blue)">الطَّقْسُ</span> مُمْطِرٌ الْيَوْمَ.'}</b>${EN2[k]}</figcaption></figure>`).join('')}</div><p class="q">Tell someone the difference.</p><div class="row">${btn('Back','back2()')}</div>`}
function back2(){back();zfree=true;setStop(3);$('#en').textContent=EN2[3];stops()}
