// Male and female flowers on one luffa or pumpkin plant, Ministry M53-54/M63 and A32.
// The unopened question artwork is identical except for position. No gender labels, answer colours, or hints.
const LF='luffa-flower-';
const r3=n=>Math.round(n*1000)/1000;
const LT=(x=0,y=0,sx=1,sy=sx,a=0,ox=0,oy=0)=>`translate(${r3(x+ox)}px,${r3(y+oy)}px) rotate(${a}deg) scale(${r3(sx)},${r3(sy)}) translate(${-ox}px,${-oy}px)`;
const lg=(key,html)=>`<g data-art="${key}" style="transform-origin:0 0">${html}</g>`;
const cfg=s=>({plant:s.plant==='pumpkin'?'pumpkin':'luffa',left:['male','female','none'].includes(s.left)?s.left:'male',right:['male','female','none'].includes(s.right)?s.right:'female'});
const defs=()=>`<defs>
<linearGradient id="${LF}wall" x2="0" y2="1"><stop stop-color="#d8ece4"/><stop offset=".72" stop-color="#eff2d7"/><stop offset="1" stop-color="#e8cfa2"/></linearGradient>
<linearGradient id="${LF}leaf" x2=".9" y2="1"><stop stop-color="#bad67c"/><stop offset=".45" stop-color="#579d55"/><stop offset="1" stop-color="#1b624a"/></linearGradient>
<radialGradient id="${LF}petal" cx=".49" cy=".78"><stop stop-color="#d69a21"/><stop offset=".46" stop-color="#f8bd27"/><stop offset=".80" stop-color="#ffd846"/><stop offset="1" stop-color="#ffe895"/></radialGradient>
<linearGradient id="${LF}ovary"><stop stop-color="#23594c"/><stop offset=".38" stop-color="#a1ca66"/><stop offset=".65" stop-color="#5d9c51"/><stop offset="1" stop-color="#1d654d"/></linearGradient>
<linearGradient id="${LF}stem"><stop stop-color="#286f4d"/><stop offset=".55" stop-color="#8bbf61"/><stop offset="1" stop-color="#3d8054"/></linearGradient>
<radialGradient id="${LF}stamen" cx=".3" cy=".2"><stop stop-color="#fff2a0"/><stop offset=".4" stop-color="#f5c34a"/><stop offset="1" stop-color="#b87823"/></radialGradient>
<linearGradient id="${LF}pistil"><stop stop-color="#6b8f31"/><stop offset=".4" stop-color="#cce373"/><stop offset=".73" stop-color="#94b642"/><stop offset="1" stop-color="#5d8439"/></linearGradient>
<linearGradient id="${LF}skin" x2=".85" y2="1"><stop stop-color="#ffdfb4"/><stop offset=".55" stop-color="#e6aa7f"/><stop offset="1" stop-color="#a96c52"/></linearGradient>
<radialGradient id="${LF}shadow"><stop stop-color="#254c46" stop-opacity=".28"/><stop offset="1" stop-color="#254c46" stop-opacity="0"/></radialGradient></defs>`;
const F=k=>`url(#${LF}${k})`;
function leaf(x,y,a=0,s=1){return `<g transform="translate(${x} ${y}) rotate(${a}) scale(${s})"><path d="M0 1Q13 -29 31 -43L42 -26L65 -53L79 -34L108 -40Q133 -24 146 0Q134 23 112 39L91 30L69 49L49 32L33 42Q14 29 0 1Z" fill="${F('leaf')}" stroke="#326c4d" stroke-width="1.8"/><path d="M0 1Q72 -3 137 0M35 -1L33 -27M48 1L51 24M69 -2L66 -41M86 0L90 28M108 -1L113 -28" fill="none" stroke="#d0e4a1" stroke-opacity=".68" stroke-width="1.7"/></g>`;}
function petal(plant){return plant==='pumpkin'?'<path d="M0 3C-32 -10 -50 -36 -39 -66Q-31 -86 -20 -83L-11 -75L0 -94L11 -75L20 -83Q31 -86 39 -66C50 -36 32 -10 0 3Z"':'<path d="M0 3C-25 -10 -39 -39 -36 -57Q-36 -78 -18 -82Q-8 -84 0 -76Q8 -84 18 -82Q36 -78 36 -57C39 -39 25 -10 0 3Z"';}
function petals(plant){return Array.from({length:5},(_,i)=>`<g transform="rotate(${i*72})">${petal(plant)} fill="${F('petal')}" stroke="#c18a28" stroke-width="1.3"/><path d="M0 -4Q-7 -32 0 -69M-5 -10Q-19 -33 -22 -56M5 -10Q19 -33 22 -56" fill="none" stroke="#e3a62e" stroke-width="1.7" opacity=".6"/><path d="M-23 -65Q-19 -74 -12 -75" fill="none" stroke="#fff1a4" stroke-width="3" stroke-linecap="round" opacity=".6"/></g>`).join('');}
function sepals(){return Array.from({length:5},(_,i)=>`<path transform="rotate(${i*72+36})" d="M0 -3Q-17 -26 -7 -62Q1 -46 10 -63Q20 -30 0 -3Z" fill="${F('leaf')}" stroke="#326b46" stroke-width="1.2"/>`).join('');}
function receptacle(){return `<circle r="21" fill="#b89726" stroke="#947a25" stroke-width="2"/><circle r="15" fill="#f9d65a"/>`;}
function sexual(type){if(type==='male')return `<g><path d="M-3 15Q-16 5 -13 -12M3 15Q16 5 13 -12M0 14V-17" fill="none" stroke="#dfbc66" stroke-width="7" stroke-linecap="round"/><ellipse cx="-14" cy="-12" rx="9" ry="15" transform="rotate(-24 -14 -12)" fill="${F('stamen')}" stroke="#bb7f20" stroke-width="1.5"/><ellipse cx="14" cy="-12" rx="9" ry="15" transform="rotate(24 14 -12)" fill="${F('stamen')}" stroke="#bb7f20" stroke-width="1.5"/><ellipse cy="-17" rx="10" ry="15" fill="${F('stamen')}" stroke="#bb7f20" stroke-width="1.5"/>${Array.from({length:20},(_,i)=>`<circle cx="${((i*13)%37)-18}" cy="${-25+(i*7)%26}" r="${1.2+i%2*.5}" fill="#fff18a" opacity=".9"/>`).join('')}</g>`;
return `<g><path d="M-3 15Q0 6 0 -17" stroke="#b3ce63" stroke-width="12" stroke-linecap="round"/><path d="M0 -5Q-2 -17 -15 -22Q-22 -27 -17 -32Q-9 -37 0 -25Q8 -37 17 -32Q23 -27 15 -22Q2 -17 0 -5Z" fill="${F('pistil')}" stroke="#6a913e" stroke-width="1.5"/><ellipse cy="-18" rx="7" ry="10" fill="#d4e786" stroke="#779b44" stroke-width="1.2"/></g>`;}
function sidePlant(plant,type){let w=plant==='pumpkin'?35:24,h=plant==='pumpkin'?29:47;return `<path d="M-4 109Q-7 80 -3 49L0 24Q8 68 4 109" fill="${F('stem')}" stroke="#467a48" stroke-width="2"/>${type==='female'?`<path d="M-9 30Q-${w} 35 -${w} ${30+h*.5}Q-${w} ${30+h} 0 ${32+h}Q${w} ${30+h} ${w} ${30+h*.5}Q${w} 35 9 30Z" fill="${F('ovary')}" stroke="#3b794a" stroke-width="2"/><path d="M-9 35Q-15 ${30+h*.5} -6 ${30+h-3}M5 35Q14 ${30+h*.5} 8 ${30+h-3}" stroke="#b7d47f" stroke-width="2.5" opacity=".69" fill="none"/>`:''}<path d="M-16 31Q-21 10 -37 -9L-10 6L0 -5L12 6L39 -9Q23 9 17 31Z" fill="${F('leaf')}" stroke="#427c46" stroke-width="1.6"/><path d="M-15 25Q-39 9 -54 -32Q-60 -56 -40 -69Q-21 -66 -11 -82Q0 -65 9 -80Q24 -65 43 -68Q60 -48 52 -30Q38 10 15 25Z" fill="${F('petal')}" stroke="#c78e29" stroke-width="2"/><path d="M-14 23Q-34 -11 -41 -51M0 20Q-9 -21 -10 -67M12 22Q30 -9 40 -51" stroke="#e7a82c" stroke-width="2.3" fill="none"/></g>`.replace('</g>','');}
function pointing(){return `<path d="M-42 -8Q-35 -22 -12 -28L14 -34Q23 -34 24 -28Q23 -22 13 -21L-5 -17L16 -12Q24 -9 20 -2L13 -1Q22 4 16 11L8 12Q14 17 8 22Q1 23 -8 19Q-16 17 -24 16L-42 15Z" fill="${F('skin')}" stroke="#ac7759" stroke-width="1.6"/><path d="M-40 -7V15H-66L-66 -7Z" fill="#588c93" stroke="#3a6b76" stroke-width="1.6"/><path d="M9 -15Q-1 -15 -9 -12M9 -1L-5 -3M8 11L-6 7" fill="none" stroke="#be8469" stroke-width="1.5"/>`;}
const sides=['left','right'],xFor=side=>side==='left'?150:410;
const K=['stalk','sepals','petals','cover','center','core','side','hand','zoom','powder'];
function flowerArt(c){let out=defs()+`<rect width="560" height="300" fill="${F('wall')}"/><path d="M0 48Q144 7 285 50T560 40" stroke="#8bbba0" stroke-width="3" opacity=".32" fill="none"/><path d="M0 270H560V300H0Z" fill="#d2a772"/><path d="M0 270H560M8 285H220M310 289H547" stroke="#af8459" stroke-width="2" opacity=".6"/><ellipse cx="150" cy="266" rx="126" ry="12" fill="${F('shadow')}"/><ellipse cx="410" cy="266" rx="126" ry="12" fill="${F('shadow')}"/>`;
for(let s of sides){let type=c[s],x=xFor(s),y=141;if(type==='none')continue;out+=`<g transform="translate(${x} ${y})">`+
lg(s+'-stalk',`<path d="M0 15Q-8 58 0 112" fill="none" stroke="#3f7952" stroke-width="12" stroke-linecap="round"/><path d="M0 15Q-8 58 0 112" fill="none" stroke="#80b46c" stroke-width="5" stroke-linecap="round"/>`)+
lg(s+'-sepals',sepals())+lg(s+'-petals',petals(c.plant))+
lg(s+'-center',receptacle())+lg(s+'-core',sexual(type))+
lg(s+'-side',sidePlant(c.plant,type))+
lg(s+'-cover',leaf(-71,67,-12,.86))+
lg(s+'-hand',`<g transform="translate(-15 81)">${pointing()}</g>`)+
lg(s+'-zoom',`<g transform="translate(66 67)"><circle r="43" fill="#f9f9e8" stroke="#557a68" stroke-width="2.5"/><circle r="36" fill="#eef0d4" stroke="#c3cba4" stroke-width="1"/><path d="M-3 -11Q-6 9 -3 30H4Q8 7 3 -11" fill="${F('stem')}"/>${type==='female'? `<ellipse cy="-4" rx="${c.plant==='pumpkin'?23:17}" ry="${c.plant==='pumpkin'?18:25}" fill="${F('ovary')}" stroke="#386d4a" stroke-width="2"/><path d="M-5 -25Q-11 -6 -5 16" fill="none" stroke="#c6e38c" stroke-width="2.5"/>`:''}<path d="M-10 -26Q-15 -31 -18 -36H18Q15 -31 10 -26Z" fill="${F('petal')}" stroke="#cb902b" stroke-width="1.3"/></g>`)+
lg(s+'-powder',type==='male'?`<g>${Array.from({length:32},(_,i)=>`<circle cx="${-43+(i*13)%86}" cy="${81+(i*7)%22}" r="${1.7+(i%3)*.65}" fill="${F('stamen')}" stroke="#c39a2e" stroke-width=".55"/>`).join('')}</g>`:'')+
'</g>';}
return out;}
const ON=(t=LT(),o=1)=>({t,o}),OFF=(t=LT())=>ON(t,0);
function lfPose(c,name){let p=Object.fromEntries(sides.flatMap(s=>K.map(k=>[s+'-'+k,OFF()]))),put=(s,k,o=1,t=LT())=>p[s+'-'+k]=ON(t,o);let selected=c.left!=='none'?'left':'right';for(let s of sides){if(c[s]==='none')continue;
switch(name){
case 'closed':put(s,'stalk');put(s,'sepals',1,LT(0,0,.84,.84));put(s,'petals',1,LT(0,0,.83,.83));put(s,'cover');break;
case 'inside':case 'powder':put(s,'stalk');put(s,'sepals');put(s,'petals');put(s,'center');put(s,'core');if(name==='powder'&&c[s]==='male')put(s,'powder');break;
case 'bump':case 'under':put(s,'side');if(name==='under')put(s,'zoom');break;
case 'parts':
 if(s===selected){put(s,'stalk',1,LT(0,0,.68,.78));put(s,'sepals',1,LT(-71,48,.46,.46));put(s,'petals',1,LT(68,48,.46,.46));put(s,'center');put(s,'core');}
 else{put(s,'stalk',1,LT(0,0,.8,.8));put(s,'sepals',1,LT(0,0,.77,.77));put(s,'petals',1,LT(0,0,.77,.77));put(s,'center',1,LT(0,0,.77,.77));put(s,'core',1,LT(0,0,.77,.77));}
 break;
}}return p;}
function applyFlower(L,c,n){let p=lfPose(c,n);for(let [k,v] of Object.entries(p)){let e=L.one('[data-art="'+k+'"]');if(e){e.style.transform=v.t;e.style.opacity=v.o;}}}
const mix=(a,d)=>({...a,...d});
const B=(s,p,q)=>3*(1-s)**2*s*p+3*(1-s)*s*s*q+s*s*s;
function ease(u){if(u<=0||u>=1)return Math.min(1,Math.max(0,u));let a=0,b=1;for(let i=0;i<22;i++){let m=(a+b)/2;B(m,.4,.3)<u?a=m:b=m;}return B((a+b)/2,0,1);}
function tracks(L,c,ms,from,to,keys){let initial=lfPose(c,from),last=initial,timeline=[[0,initial]];for(let [t,v] of keys){last=mix(last,v);timeline.push([t,last]);}timeline.push([ms,lfPose(c,to)]);return Object.keys(initial).map(k=>{let e=L.one('[data-art="'+k+'"]');return e?[e,timeline.map(([t,p])=>({offset:ease(t/ms),transform:p[k].t,opacity:p[k].o,easing:'linear'})),0,ms]:null}).filter(Boolean);}
function both(c,fn){let p={};for(let s of sides)if(c[s]!=='none')Object.assign(p,fn(s,c[s]));return p;}
const key=(s,k,v)=>({[s+'-'+k]:v});
function unfold(c){return [[420,lfPose(c,'closed')],[1250,both(c,s=>({...key(s,'cover',ON(LT(26,14,.79,.79,28),.78)),...key(s,'petals',ON(LT(0,0,.96,.96))),...key(s,'sepals',ON(LT(0,0,.95,.95))),...key(s,'core',OFF(LT(0,0,.38,.38))),...key(s,'center',OFF(LT(0,0,.38,.38)))}))],[2100,both(c,s=>({...key(s,'cover',OFF(LT(90,44,.62,.62,60))),...key(s,'petals',ON()),...key(s,'sepals',ON()),...key(s,'core',ON(LT(0,0,.75,.75))),...key(s,'center',ON())}))],[2700,lfPose(c,'inside')]];}
function turnUnder(c){
let narrow=both(c,s=>({...key(s,'petals',ON(LT(0,0,.10,.83),.75)),...key(s,'sepals',ON(LT(0,0,.10,.84),.75)),...key(s,'stalk',ON(LT(0,0,.10,1),.65)),...key(s,'side',OFF(LT(0,0,.10,1)))}));
let side=both(c,s=>({...key(s,'petals',OFF(LT(0,0,.10,.83))),...key(s,'sepals',OFF(LT(0,0,.10,.84))),...key(s,'stalk',OFF(LT(0,0,.10,1))),...key(s,'side',ON(LT(0,0,.56,1))),...key(s,'cover',ON(LT(0,0,.86,.86)))}));
return [[350,lfPose(c,'closed')],[800,narrow],[1150,side],[1550,both(c,s=>({...key(s,'side',ON()),...key(s,'cover',ON(LT(18,12,.86,.86,15))),...key(s,'hand',OFF(LT(-68,6,.8,.8)))}))],[2110,both(c,s=>({...key(s,'cover',OFF(LT(100,36,.6,.6,55))),...key(s,'hand',ON(LT(-19,0,.78,.78))),...key(s,'zoom',OFF(LT(-28,-11,.03,.03,0,66,67)))}))],[2680,both(c,s=>({...key(s,'hand',ON(LT(-19,0,.78,.78),.9)),...key(s,'zoom',ON())}))],[3000,lfPose(c,'under')]];
}
function takeApart(c){
let s=c.left!=='none'?'left':'right',p=lfPose(c,'parts');
if(c[s]==='none')return [[420,lfPose(c,'closed')],[3800,p]];
return [...unfold(c).filter(([t])=>t<2100),[1850,lfPose(c,'inside')],
[2400,{...key(s,'sepals',ON(LT(-71,48,.46,.46))),...key(s,'stalk',ON(LT(0,0,.68,.78)))}],
[3250,{...key(s,'petals',ON(LT(68,48,.46,.46)))}],
[4080,p]];
}
function shake(c){let a=lfPose(c,'inside'),p=lfPose(c,'powder');let wobble=offset=>both(c,(s,t)=>t==='male'?Object.fromEntries(['petals','sepals','center','core'].map(k=>[s+'-'+k,ON(LT(offset,0,1,1,offset*.42))])):{});
let grain=(x,y,op)=>both(c,(s,t)=>t==='male'?key(s,'powder',ON(LT(x,y,.44,.44),op)):{});
return [[300,a],[540,wobble(-8)],[790,wobble(8)],[1020,{...wobble(-7),...grain(0,-53,.85)}],[1260,wobble(7)],[1510,{...wobble(0),...grain(0,-18,1)}],[2200,p]];}
function lfCover(s){let c=cfg(s),p=lfPose(c,'closed'),art=flowerArt(c).replace(/data-art="([^"]+)" style="transform-origin:0 0"/g,(_,k)=>'style="transform-origin:0 0;transform:'+p[k].t+';opacity:'+p[k].o+'"').replaceAll(LF,LF+'cover-');return '<svg viewBox="0 0 560 300"><g stroke="none">'+art+'</g></svg>';}
scene('luffa-flower',{cover:lfCover,set:{plant:'luffa',left:'male',right:'female'},things:['left','right'],
 draw:(L,s)=>L.full('<g stroke="none">'+flowerArt(cfg(s))+'</g>')+sides.map(side=>L.piece(side,'',[xFor(side),42,210,224],{tap:side==='left'?'The first flower':'The other flower',also:'disabled'})).join(''),
 states:Object.fromEntries(['closed','inside','bump','under','parts','powder'].map(n=>[n,(L,s)=>applyFlower(L,cfg(s),n)])),
 moves:{open:{from:'closed',to:'inside',ms:3200,play:(L,s)=>tracks(L,cfg(s),3200,'closed','inside',unfold(cfg(s)))},under:{from:'closed',to:'under',ms:3200,play:(L,s)=>tracks(L,cfg(s),3200,'closed','under',turnUnder(cfg(s)))},apart:{from:'closed',to:'parts',ms:4800,play:(L,s)=>tracks(L,cfg(s),4800,'closed','parts',takeApart(cfg(s)))},shake:{from:'inside',to:'powder',ms:2800,play:(L,s)=>tracks(L,cfg(s),2800,'inside','powder',shake(cfg(s)))}}
});
