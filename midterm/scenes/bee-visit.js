// Luffa pollination, Ministry M61–63 and A35–36. A bee forages; pollen sticks and transfers incidentally.
// Four flowers stay in the garden for every setting (two male, two female). No target/outcome cue at start.
const BV='bee-visit-';
const R=n=>Math.round(n*1000)/1000;
const T=(x=0,y=0,sx=1,sy=sx,a=0)=>`translate(${R(x)}px,${R(y)}px) rotate(${a}deg) scale(${R(sx)},${R(sy)})`;
const G=(k,s)=>`<g data-art="${k}" style="transform-origin:0 0">${s}</g>`;
const F=k=>`url(#${BV}${k})`;
const config=s=>({bees:s.bees!==false,to:s.to==='male'?'male':'female'});
const spots=[{x:82,type:'male'},{x:211,type:'male'},{x:349,type:'female'},{x:478,type:'female'}], Y=85;
function defs(){return `<defs>
<linearGradient id="${BV}sky" x2="0" y2="1"><stop stop-color="#c6e7f1"/><stop offset=".65" stop-color="#f6edce"/><stop offset="1" stop-color="#bed9a2"/></linearGradient>
<linearGradient id="${BV}earth" x2="0" y2="1"><stop stop-color="#9b7148"/><stop offset="1" stop-color="#4f3527"/></linearGradient>
<linearGradient id="${BV}leaf" x2=".9" y2="1"><stop stop-color="#b6d66c"/><stop offset=".5" stop-color="#509448"/><stop offset="1" stop-color="#215d3f"/></linearGradient>
<radialGradient id="${BV}petal" cx=".48" cy=".78"><stop stop-color="#cd8e19"/><stop offset=".48" stop-color="#f4be2e"/><stop offset="1" stop-color="#fff2a3"/></radialGradient>
<linearGradient id="${BV}green"><stop stop-color="#245a3b"/><stop offset=".38" stop-color="#a7cf5a"/><stop offset=".7" stop-color="#4c9144"/><stop offset="1" stop-color="#214d37"/></linearGradient>
<linearGradient id="${BV}dry"><stop stop-color="#9a642b"/><stop offset=".48" stop-color="#dcad48"/><stop offset="1" stop-color="#a46930"/></linearGradient>
<radialGradient id="${BV}bee" cx=".25" cy=".22"><stop stop-color="#ffe096"/><stop offset=".55" stop-color="#efa833"/><stop offset="1" stop-color="#a5661b"/></radialGradient>
<linearGradient id="${BV}wing" x2=".7" y2="1"><stop stop-color="#f6ffff" stop-opacity=".94"/><stop offset="1" stop-color="#a8cfd9" stop-opacity=".76"/></linearGradient>
<radialGradient id="${BV}sun"><stop stop-color="#fff7c3"/><stop offset="1" stop-color="#fff7c3" stop-opacity="0"/></radialGradient>
</defs>`;}
function leaf(x,y,a,scale=1){return `<g transform="translate(${x} ${y}) rotate(${a}) scale(${scale})"><path d="M0 0Q5 -18 20 -19L24 -9Q40 -25 53 -13L48 -5Q65 -5 71 4Q59 25 41 18L41 25Q23 24 15 12L8 15Q0 10 0 0Z" fill="${F('leaf')}" stroke="#397746" stroke-width="1.4"/><path d="M1 0Q36 8 65 3M22 5L23 -9M38 7L43 18M48 6L54 -5" fill="none" stroke="#c7df90" stroke-width="1.4" opacity=".85"/></g>`;}
function petals(dry=false){return Array.from({length:5},(_,i)=>`<g transform="rotate(${72*i})"><path d="M0 2C-15 -4 -26 -21 -22 -31Q-17 -45 -6 -41Q0 -36 7 -41Q19 -46 23 -30C26 -19 13 -3 0 2Z" fill="${F(dry?'dry':'petal')}" stroke="${dry?'#98612a':'#c58b27'}" stroke-width="1.15"/><path d="M0 -1Q-5 -17 0 -34" stroke="${dry?'#d39a46':'#e5a822'}" stroke-width="1.4" fill="none"/></g>`).join('');}
function core(type){if(type==='male')return `<circle r="11" fill="#c5942b" stroke="#9b6b23" stroke-width="1.3"/><ellipse cx="-6" cy="-3" rx="5.2" ry="8" fill="#efbf49" stroke="#b47c22"/><ellipse cx="6" cy="-3" rx="5.2" ry="8" fill="#efbf49" stroke="#b47c22"/><ellipse cy="-6" rx="5" ry="8" fill="#ffcf58" stroke="#b47c22"/><g fill="#fff3a0">${Array.from({length:14},(_,i)=>`<circle cx="${(i*7)%18-9}" cy="${(i*5)%15-10}" r="1.25"/>`).join('')}</g>`;
return `<circle r="12" fill="#e0a82d"/><path d="M-4 9Q-5 -2 -2 -7Q-12 -8 -10 -15Q-4 -18 0 -11Q5 -18 10 -15Q13 -8 3 -7Q6 -2 4 9Z" fill="#bad66e" stroke="#638b3e" stroke-width="1.7"/><ellipse cy="-2" rx="4" ry="7" fill="#e1eea0"/>`;}
function ovary(){return `<path d="M-5 0Q-12 4 -11 13Q-10 22 0 25Q10 22 11 13Q12 4 5 0Z" fill="${F('green')}" stroke="#397243" stroke-width="1.5"/><path d="M-3 3Q-6 12 -2 22" stroke="#d1e58c" stroke-width="1.7" fill="none"/>`;}
function fruit(){return `<path d="M-8 0Q-22 5 -21 19L-16 77Q-13 86 0 87Q13 86 16 77L21 19Q22 5 8 0Z" fill="${F('green')}" stroke="#326a42" stroke-width="1.8"/><path d="M-8 4Q-13 42 -7 80M0 3V83M9 4Q14 42 8 80" stroke="#c0d979" stroke-width="2" fill="none" opacity=".8"/><path d="M-4 5Q-8 15 -5 28" fill="none" stroke="#f4f7bc" stroke-width="2.3" stroke-linecap="round" opacity=".6"/>`;}
function pollen(x=0,y=0,s=1,count=8){return `<g transform="translate(${x} ${y}) scale(${s})" fill="#ffe54c" stroke="#a9731a" stroke-width=".42">${Array.from({length:count},(_,i)=>`<circle cx="${(i*7)%15-7}" cy="${(i*11)%10-5}" r="${1.48+(i%2)*.25}"/>`).join('')}</g>`;}
function bee(){return `<g><path d="M-11 2L-20 14L-13 19M0 5L-5 19L3 23M12 3L15 16L24 18M-11 -3L-20 -14L-13 -19M0 -5L-5 -19L3 -23M12 -3L15 -16L24 -18" stroke="#503921" stroke-width="2.5" stroke-linecap="round" fill="none"/><ellipse cx="8" rx="23" ry="15" fill="${F('bee')}" stroke="#68451f" stroke-width="1.7"/><path d="M-8 -12Q-1 0 -8 12M5 -15Q13 0 5 15M17 -12Q24 0 17 12" fill="none" stroke="#573a23" stroke-width="6"/><ellipse cx="-14" rx="15" ry="13" fill="#8c592a" stroke="#4d3323" stroke-width="1.7"/><circle cx="-27" r="9" fill="#513b27" stroke="#372b24"/><ellipse cx="-31" cy="-3" rx="3.5" ry="4.5" fill="#272b2c"/><path d="M-32 -6Q-39 -16 -43 -13M-34 -3Q-43 -8 -45 -4" fill="none" stroke="#463326" stroke-width="1.7" stroke-linecap="round"/><path d="M-16 11L-20 16" stroke="#e4a742" stroke-width="2" stroke-linecap="round"/></g>`;}
const wings=()=>`<path d="M-13 -7Q-27 -32 -13 -37Q9 -41 12 -14Q5 -5 -13 -7Z M-11 7Q-26 32 -12 37Q9 40 13 14Q5 5 -11 7Z" fill="${F('wing')}" stroke="#759eaa" stroke-width="1.5"/><path d="M-10 -10L-10 -31M-9 10L-8 31" stroke="#e8f6f4" stroke-width="1.4"/>`;
function artwork(c){let a=defs()+`<rect width="560" height="300" fill="${F('sky')}"/><circle cx="285" cy="34" r="75" fill="${F('sun')}"/><path d="M0 177Q90 113 190 162T385 159T560 153V260H0Z" fill="#a3c59c" opacity=".65"/><path d="M0 209Q138 169 280 211T560 203V260H0Z" fill="#c1d3a3"/><rect y="260" width="560" height="40" fill="${F('earth')}"/><path d="M0 260Q70 256 140 260T280 260T420 260T560 260" fill="none" stroke="#cfac69" stroke-width="3"/><path d="M18 53H541M35 53V261M525 53V261" stroke="#b99e70" stroke-width="5" opacity=".83" fill="none"/><path d="M12 48Q65 24 140 48T268 46T396 48T548 46" fill="none" stroke="#347746" stroke-width="8" stroke-linecap="round"/><path d="M12 48Q65 24 140 48T268 46T396 48T548 46" fill="none" stroke="#82b659" stroke-width="3.4" stroke-linecap="round"/>
${leaf(36,46,-28,.68)}${leaf(149,45,185,.65)}${leaf(255,45,-20,.66)}${leaf(391,44,165,.66)}${leaf(520,45,180,.72)}`;
a+=G('dusk',`<rect width="560" height="260" fill="#4d7393" opacity=".37"/><circle cx="285" cy="27" r="15" fill="#fbf3cd"/><circle cx="292" cy="23" r="14" fill="#a1b9bf"/><g fill="#fff4cd"><circle cx="245" cy="24" r="1.8"/><circle cx="314" cy="36" r="2"/><circle cx="330" cy="17" r="1.5"/></g>`);
for(let i=0;i<spots.length;i++){let {x,type}=spots[i],f=type==='female';
 a+=`<path d="M${x} 40Q${x-4} 64 ${x} ${Y+4}" fill="none" stroke="#3b784b" stroke-width="6" stroke-linecap="round"/><path d="M${x} 40Q${x-4} 64 ${x} ${Y+4}" fill="none" stroke="#90bd65" stroke-width="2.6"/>`;
 a+=`<g transform="translate(${x} ${Y})">`+
 G('ov'+i,f?ovary():`<path d="M-3 0L-3 31H3L3 0" fill="${F('green')}" stroke="#3b784a"/>`)+
 G('fruit'+i,f?fruit():'')+G('dryov'+i,f?' <path d="M-5 0Q-10 4 -9 13Q-8 20 0 23Q8 20 9 13Q10 4 5 0Z" fill="#bb9443" stroke="#8b6732" stroke-width="1.6"/>':'')+
 G('bloom'+i,`<g transform="translate(0 35)">${petals()} ${core(type)}</g>`)+
 G('wilt'+i,`<g transform="translate(0 35) scale(.75)">${petals(true)}<circle r="8" fill="#a57631"/></g>`)+
 G('pollen'+i,`<g transform="translate(0 26)">${pollen(0,0,1.05,10)}</g>`)+
 '</g>';
}
if(c.bees)a+=G('bee',bee()+wings().replace('<path','<g data-wing="1"><path')+'</g>')+G('beeDust',pollen(8,9,.85,12)+pollen(-6,11,.8,7));
// Local-coordinate inset shows the same transferred pollen on the actual flower centre, not a second flower.
a+=G('zoom',`<g transform="translate(280 218)"><circle r="37" fill="#fff8de" stroke="#4c7760" stroke-width="2.5"/><circle r="31" fill="#f8d96a" stroke="#c69c41" stroke-width="1.3"/><g transform="scale(1.52)">${core(c.to)}${pollen(0,-9,1.08,9)}</g></g>`);
return a;}
const keys=['dusk','bee','beeDust','zoom',...spots.flatMap((_,i)=>['ov','fruit','dryov','bloom','wilt','pollen'].map(k=>k+i))];
const on=(t=T(),o=1)=>({t,o}),off=(t=T())=>on(t,0);
const target=c=>c.to==='male'?1:2,beeAt=i=>T(spots[i].x+22,Y+28,.88,.88,0),beeStart=()=>T(31,87,.82,.82,180),beeAway=()=>T(527,68,.65,.65,0);
function pose(c,state){
 let p=Object.fromEntries(keys.map(k=>[k,off()]));for(let i=0;i<4;i++){p['ov'+i]=on();p['bloom'+i]=on();}
 if(c.bees){p.bee=on(beeStart());p.beeDust=off(beeStart());}
 if(state==='carried'&&c.bees){let i=target(c);p.bee=on(beeAt(i));p.beeDust=on(beeAt(i));p['pollen'+i]=on();p.zoom=on();}
 if(state==='after'){
  p.bee=off(beeAway());p.beeDust=off(beeAway());
  for(let i=2;i<4;i++){
   const yes=c.bees&&i===target(c);
   p['ov'+i]=off(yes?T():T(0,138,.72,.72,18));
   p['bloom'+i]=off(T(0,140,.52,.52,18));p['wilt'+i]=on(T(0,yes?138:140,.52,.52,18));
   if(yes)p['fruit'+i]=on();else p['dryov'+i]=on(T(0,140,.72,.72,18));
  }
 }
 return p;
}
function apply(L,c,n){let p=pose(c,n);for(let [k,v] of Object.entries(p)){let e=L.one('[data-art="'+k+'"]');if(e){e.style.transform=v.t;e.style.opacity=v.o;}}}
const bz=(s,p,q)=>3*(1-s)**2*s*p+3*(1-s)*s*s*q+s*s*s;
function ease(u){if(u<=0||u>=1)return Math.min(1,Math.max(0,u));let lo=0,hi=1;for(let i=0;i<22;i++){let m=(lo+hi)/2;bz(m,.4,.3)<u?lo=m:hi=m;}return bz((lo+hi)/2,0,1);}
function frames(L,c,ms,start,end,steps){let from=pose(c,start),last=from,poses=[[0,from]];for(let [t,p] of steps){last={...last,...p};poses.push([t,last]);}poses.push([ms,pose(c,end)]);return keys.map(k=>{let e=L.one('[data-art="'+k+'"]');return e?[e,poses.map(([t,p])=>({offset:ease(t/ms),transform:p[k].t,opacity:p[k].o,easing:'linear'})),0,ms]:null}).filter(Boolean);}
function route(c,scale=1){if(!c.bees)return [];let i=target(c),at=beeAt(i),s=(t,p)=>[Math.round(t*scale),p];return [
 s(150,{bee:on(beeStart()),beeDust:off(beeStart())}),
 s(800,{bee:on(T(73,78,.88,.88,110)),beeDust:off(T(73,78,.88,.88,110))}),
 s(1150,{bee:on(beeAt(0)),beeDust:off(beeAt(0))}),
 s(1550,{bee:on(beeAt(0)),beeDust:on(beeAt(0),.92)}),
 s(1900,{bee:on(T(117,75,.88,.88,25)),beeDust:on(T(117,75,.88,.88,25))}),
 s(2650,{bee:on(T((spots[0].x+spots[i].x)/2,68,.88,.88,180)),beeDust:on(T((spots[0].x+spots[i].x)/2,68,.88,.88,180))}),
 s(3250,{bee:on(at),beeDust:on(at),['pollen'+i]:off()}),
 s(3650,{bee:on(at),beeDust:on(at,.85),['pollen'+i]:on(),zoom:off(T(0,0,.98,.98))}),
 s(4000,{bee:on(at),beeDust:on(at),['pollen'+i]:on(),zoom:on()}),
 s(4300,pose(c,'carried'))
 ];}
function afterFrames(c){let a=c.bees?route(c,.44):[[140,pose(c,'start')]],p=pose(c,'carried');const i=target(c);
 a.push([2100,{...p,zoom:off(),bee:c.bees?on(beeAway(),.8):off(),beeDust:c.bees?on(beeAway(),.7):off()}],
 [2450,{bee:off(beeAway()),beeDust:off(beeAway()),dusk:on(T(),.8)}],
 [2950,{dusk:on(T(),.8)}],[3300,{dusk:off()}]);
 let prep={},mid={},late={},end=pose(c,'after');
 for(let j=2;j<4;j++){const yes=c.bees&&i===j;
  if(yes){
   prep['fruit'+j]=off(T(0,0,.27,.27));prep['ov'+j]=on();prep['bloom'+j]=on();
   mid['fruit'+j]=on(T(0,0,.63,.63));mid['ov'+j]=off();mid['bloom'+j]=on(T(0,34,.72,.72),.68);mid['wilt'+j]=on(T(0,34,.72,.72),.32);mid['pollen'+j]=off();
   late['fruit'+j]=on();late['bloom'+j]=off(T(0,62,.55,.55));late['wilt'+j]=on(T(0,62,.55,.55));late['pollen'+j]=off();
  }else{
   prep['ov'+j]=on();prep['bloom'+j]=on();prep['wilt'+j]=off();
   mid['ov'+j]=off(T(0,0,.8,.8));mid['dryov'+j]=on(T(0,0,.8,.8));mid['bloom'+j]=off(T(0,0,.82,.82));mid['wilt'+j]=on(T(0,0,.82,.82));mid['pollen'+j]=off();
   late['ov'+j]=off(T(0,70,.72,.72,10));late['dryov'+j]=on(T(0,70,.72,.72,10));late['wilt'+j]=on(T(0,70,.72,.72,10));late['bloom'+j]=off(T(0,70,.72,.72,10));
  }
 }
 a.push([3350,prep],[3990,mid],[4550,late],[5050,end]);return a;
}
function cover(s){let c=config(s),p=pose(c,'start'),art=artwork(c).replace(/data-art="([^"]+)" style="transform-origin:0 0"/g,(_,k)=>`style="transform-origin:0 0;transform:${p[k].t};opacity:${p[k].o}"`).replaceAll(BV,BV+'cover-');return '<svg viewBox="0 0 560 300"><g stroke="none">'+art+'</g></svg>';}
scene('bee-visit',{set:{bees:true,to:'female'},things:[],cover,
 draw:(L,s)=>L.full('<g stroke="none">'+artwork(config(s))+'</g>'),
 states:Object.fromEntries(['start','carried','after'].map(n=>[n,(L,s)=>apply(L,config(s),n)])),
 moves:{carry:{from:'start',to:'carried',ms:4600,play:(L,s)=>frames(L,config(s),4600,'start','carried',route(config(s)))},days:{from:'start',to:'after',ms:5400,play:(L,s)=>frames(L,config(s),5400,'start','after',afterFrames(config(s)))}}});
