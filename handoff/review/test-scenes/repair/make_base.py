import re,base64,json,pathlib
R=pathlib.Path('/home/user/repo');S=pathlib.Path('/tmp/claude-0/s/708339097026/scratchpad');T=S/'wf1/tmp-animator'
shell=(R/'nile/shell.html').read_text().split('\n');fonts='\n'.join(re.search(r'@font-face\{.*?\}',l)[0] for l in shell[3:6])
h=(S/'scene2/page.html').read_text()
def sub(a,b,n=1):
    global h
    assert h.count(a)==n,(h.count(a),a[:80]);h=h.replace(a,b)
# --- word bar: two whole sentences in natural order, ending waits as a gap, letters keep joining, bar does not clip, bigger letters
sub('.line{background:var(--ink);color:#fff;border-radius:15px;display:flex;justify-content:center;gap:.34em;padding:3px 8px;font:700 clamp(23px,7vw,34px)/1.8 var(--ar);direction:rtl;min-height:1.8em;overflow:hidden}','.line{background:var(--ink);color:#fff;border-radius:15px;display:grid;justify-items:center;padding:3px 8px;font:700 clamp(23px,7vw,34px)/1.8 var(--ar);direction:rtl;min-height:1.8em}.line.big{font-size:clamp(26px,9.2vw,46px)}.line.big>span{grid-area:1/1;white-space:nowrap}.gap{color:transparent;background:repeating-linear-gradient(90deg,#fff 0 6px,transparent 6px 10px) 0 80%/100% 4px no-repeat}.hit{background:linear-gradient(currentColor,currentColor) 0 80%/100% 4px no-repeat}#carry{position:fixed;inset:auto 0 18px;margin:auto;width:min(300px,80vw);min-height:60px;background:var(--butter);z-index:9;font-size:20px}')
i=h.index('<div class="line" lang="ar"><span class="w">${VERB}</span>');j=h.index('</span></span></div>',i)+len('</span></span></div>')
h=h[:i]+'''<div class="line big" lang="ar"><span id="gl">${VERB} ${PLAYERS}\\u200d<span class="gap">\\u200d${AAN}</span> ${CO.give}</span><span id="an">${VERB} ${PLAYERS}\\u200d<span class="end hit">\\u200d${AAN}</span> ${CO.give}</span><span id="tl">${VERB} ${CO.get} ${PLAYERS}\\u200d<span class="gap">\\u200d${AYN}</span></span><span id="yn">${VERB} ${CO.get} ${PLAYERS}\\u200d<span class="endB hit">\\u200d${AYN}</span></span></div>'''+h[j:]
# --- cues: quiet lead-in and quiet look are part of the recording, so the voice is still the only clock
sub("CUE={give:{key:'give',dur:2570,go:120,land:1640,end:1130},get:{key:'get',dur:3110,go:470,land:2240,end:2330}}","CUE={give:{key:'give',dur:4700,go:150,land:1300,end:2030},get:{key:'get',dur:4960,go:300,land:1700,end:3030}}")
# --- shirts carry colour only; card has no tail; labels sit on a dark plate
sub("return A.person(PX-50,150,0,false,L[0],L[1])+A.person(PX+50,150,1,false,L[0],L[1])+tag(PX-50)+tag(PX+50)}","return A.person(PX-50,150,0,false,L[0],L[1])+A.person(PX+50,150,1,false,L[0],L[1])}")
sub('M-56-26H56Q66-26 66-16V12Q66 22 56 22H8L0 36-8 22H-56Q-66 22-66 12V-16Q-66-26-56-26Z','M-56-26H56Q66-26 66-16V12Q66 22 56 22H-56Q-66 22-66 12V-16Q-66-26-56-26Z')
sub('<text x="${x}" y="288" text-anchor="middle" stroke="none" font-size="22"','<rect x="${x-84}" y="262" width="168" height="34" rx="12" fill="#182f4e" stroke="none"/><text x="${x}" y="287" text-anchor="middle" stroke="none" font-size="25"')
sub("SHOW={start:{pn:1,pl:1,cf:1},give:{pr:1,rpr:1,rcb:1,an:1,cf:1},get:{pb:1,rcr:1,rpb:1,yn:1,cd:1}},ALL=['rpr','rpb','rcr','rcb','pn','pr','pb','ag','at','bu','pl','an','yn','cf','cd']","SHOW={start:{pn:1,gl:1},give:{pr:1,rpr:1,rcb:1,an:1},get:{pb:1,rcr:1,rpb:1,yn:1}},ALL=['rpr','rpb','rcr','rcb','pn','pr','pb','ag','at','bu','gl','an','tl','yn']")
sub("if(RM()&&s!=='start')$(s==='give'?'#ag':'#at').style.opacity=1;place(s)}","if(s!=='start')$(s==='give'?'#ag':'#at').style.opacity=1}")
i=h.index('function gaps()');j=h.index('const pct=');h=h[:i]+h[j:]
# --- one timeline: 1 the sentence waits with a gap, 2 the card travels, 3 it lands and the job colours turn, 4 only the ending arrives
i=h.index('function timeline(from,to)');j=h.index('function rest(to)')
h=h[:i]+'''function timeline(from,to){clear();const t=CUE[to],D=t.dur,o=ms=>Math.min(1,Math.max(0,ms/D)),gx=to==='give'?PX:CX,rx=to==='give'?CX:PX,S=SHOW[from],E=SHOW[to];
 const flip=(id,steps)=>{const k=[{opacity:steps[0][1],offset:0}];for(let i=1;i<steps.length;i++)k.push({opacity:steps[i-1][1],offset:o(steps[i][0]-1)},{opacity:steps[i][1],offset:o(steps[i][0])});k.push({opacity:steps.at(-1)[1],offset:1});add('#'+id,k,D)};
 ['rpr','rpb','rcr','rcb','pn','pr','pb'].forEach(i=>{const a=S[i]||0,b=E[i]||0;if(a!==b)flip(i,[[0,a],[t.land,b]])});['ag','at'].forEach(i=>flip(i,[[0,0]]));
 ['gl','an','tl','yn'].forEach(i=>{const w=(to==='give'?'gl':'tl')===i?1:0,b=E[i]||0;flip(i,[[0,w],[t.end,b]])});
 const y=x=>`translate(${pct(x)},0%)`;
 if(RM())add('#bu',[{transform:y(rx),opacity:0,offset:0},{transform:y(rx),opacity:0,offset:o(t.land-1)},{transform:y(rx),opacity:1,offset:o(t.land)},{transform:y(rx),opacity:1,offset:1}],D);
 else add('#bu',[{transform:y(gx),opacity:0,offset:0},{transform:y(gx),opacity:1,offset:o(t.go),easing:'cubic-bezier(.4,0,.3,1)'},{transform:y(rx),opacity:1,offset:o(t.land)},{transform:y(rx),opacity:1,offset:1}],D);
 document.querySelectorAll('.probe').forEach(e=>e.classList.remove('probe'));$(to==='give'?'#an':'#yn').classList.add('probe')}
async function run(to){const f=to===side&&free?(to==='give'?'get':'give'):(free||side!=='give'||to!=='give'?side:'start');setSide(f);$('#en').textContent='';side=to;timeline(f,to);if(!await drive(CUE[to].key,CUE[to].dur))return false;clear();setSide(to);rest(to);$('#en').textContent=EN[to];return true}
'''+h[j:]
# --- sound: refused, interrupted or hidden never counts as finished
i=h.index('function say(key)');j=h.index('const svg=(id,b')
h=h[:i]+'''let cur=null,silent=false;const now=()=>performance.now();
const LEN={A3give:4362,S2b:4310,S2c:4415,S2d:5381,A4model:4127,give:4700,get:4960,rain:3004,years:4284,T2a:4989,T2b:6243,T2c:4807};
const ms=()=>!cur?0:cur.t0?Math.min(LEN[cur.key],(cur.held||now())-cur.t0)*rate:au.currentTime*1000;
function say(key){return new Promise(ok=>{const t=++token;if(cur){const c=cur;cur=null;c.ok(false)}au.onpause=null;au.pause();$('#carry')?.remove();cur={key,t,ok};au.src='data:audio/mpeg;base64,'+CLIPS[key];au.playbackRate=rate;
 au.onended=()=>{if(cur&&cur.t===t){cur=null;ok(true)}};au.onpause=()=>{if(!au.ended)hold(t)};au.onerror=()=>hold(t);if(silent)quiet(t);else au.play().catch(()=>hold(t))})}
function hold(t){if(!cur||cur.t!==t||$('#carry'))return;const b=document.createElement('button');b.id='carry';b.textContent='▶ Carry on';b.onclick=()=>{b.remove();if(!cur)return;au.currentTime=0;au.play().catch(()=>{silent=true;quiet(cur.t)})};document.body.append(b)}
function quiet(t){cur.t0=now();setTimeout(()=>{if(cur&&cur.t===t){const c=cur;cur=null;c.ok(true)}},LEN[cur.key]/rate)}      // no sound at all: the words are on screen, so run on the screen clock
document.addEventListener('visibilitychange',()=>{if(document.hidden&&cur)au.pause()});
function drive(key,dur){const p=say(key),t=token;let lastA=-1,lastN=0,prev=now();stats={frames:[],flip:null};
 const step=n=>{if(t!==token)return;let m=ms();if(!cur){seek(dur);return}
  if(!cur.t0){if(m===lastA&&!au.paused)m+=Math.min(300,(n-lastN)*au.playbackRate);else{lastA=m;lastN=n}}
  seek(Math.min(m,dur));stats.frames.push(n-prev);prev=n;const w=$('.probe');if(w&&stats.flip===null&&+getComputedStyle(w).opacity>.5)stats.flip=m;tick=requestAnimationFrame(step)};
 tick=requestAnimationFrame(step);return p.then(r=>{if(r)seek(dur);return r})}
'''+h[j:]
# --- Slower replays at once, See both is two full-width strips, Back returns to where he was
sub("function slow(b){rate=rate<1?1:.65;b.setAttribute('aria-pressed',rate<1)}","function slow(b){rate=rate<1?1:.65;b.setAttribute('aria-pressed',rate<1);go(side)}")
sub(".both figure{display:grid;grid-template-columns:42% 1fr;gap:8px;",".both figure{display:grid;gap:0;")
sub("const mini=(s)=>`<div class=\"stage\">","const mini=(s)=>`<div class=\"stage\" style=\"aspect-ratio:560/268\">")
sub(".both b{display:block;font:700 20px/1.7 var(--ar)}",".both b{display:block;font:700 clamp(24px,8vw,40px)/1.7 var(--ar)}.both .stage .L{height:auto;top:auto;bottom:0}")
sub("${btn('Back','thanks()')}","${btn('Back','again()')}")
sub("function model(b)","function again(){const s=side;thanks();free=true;side=s;setSide(s);rest(s);$('#en').textContent=EN[s];controls()}\nfunction model(b)")
sub('${PLAYERS}<span style="color:var(--red)">${AAN}</span>','${PLAYERS}\\u200d<span style="color:var(--red)">\\u200d${AAN}</span>');sub('${PLAYERS}<span style="color:var(--blue)">${AYN}</span>','${PLAYERS}\\u200d<span style="color:var(--blue)">\\u200d${AYN}</span>')
sub('token++;au.pause();clear();','halt();clear();',3)
sub('let cur=null,silent=false;','let cur=null,silent=false;const halt=()=>{token++;if(cur){const c=cur;cur=null;c.ok(false)}au.onpause=null;au.pause();$("#carry")?.remove()};')
sub('const svg=(id,b,extra=\'\')=>','const BX={rpr:[25,205,250,95],rpb:[25,205,250,95],rcr:[293,205,250,95],rcb:[293,205,250,95],pn:[40,70,220,180],pr:[40,70,220,180],pb:[40,70,220,180],co:[325,70,190,180],ag:[250,70,80,44],at:[250,70,80,44],bu:[210,28,140,56]};const svg=(id,b,extra=\'\')=>BX[id]?`<svg id="${id}" style="position:absolute;left:${BX[id][0]/5.6}%;top:${BX[id][1]/3}%;width:${BX[id][2]/5.6}%;height:${BX[id][3]/3}%" viewBox="${BX[id].join(" ")}" fill="none" stroke="${A.navy}" stroke-width="3.5" stroke-linejoin="round" stroke-linecap="round" ${extra}>${b}</svg>`:')
sub("const pct=(x,c=280)=>((x-c)/560*100).toFixed(2)+'%'","const pct=(x,c=280)=>((x-c)/140*100).toFixed(2)+'%'")

pathlib.Path('/tmp/claude-0/s/708339097026/scratchpad/scene3/base.html').write_text(h);print('base',len(h)//1024,'KB')
