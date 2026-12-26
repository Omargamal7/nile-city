// Plant annual cycle, Ministry M21/M25 and M61-63. A seed generation, not a revived dead plant.
const PY='plant-year-';
const Pround=n=>Math.round(n*1000)/1000;
// Canonical per-object pivot; every WA key has an identical transform function list and anchor.
// In particular a stem's soil-line point and each germinating seed remain fixed even between keys.
// A pose expressed at another pivot is rebased mathematically, without moving its static artwork.
const PT=(x=0,y=0,sx=1,sy=sx,r=0,ox=0,oy=0)=>[x,y,sx,sy,r,ox,oy];
const pivots={hand:[105,139],stem:[329,239],leaf0:[326,213],leaf1:[338,151],leaf2:[343,126],leaf3:[351,80],male:[291,126],female:[375,138],ovary:[375,105],fruit:[375,105],cut:[375,105],shellL:[375,105],shellR:[375,105],sprout0:[305,252],sprout1:[338,254],sprout2:[369,251],mercury:[514,195]};
function pyTransform(k,t){
 const [x,y,sx,sy,r,ox,oy]=t,[cx,cy]=pivots[k]||[0,0],a=r*Math.PI/180,dx=cx-ox,dy=cy-oy;
 const tx=x-dx+Math.cos(a)*sx*dx-Math.sin(a)*sy*dy,ty=y-dy+Math.sin(a)*sx*dx+Math.cos(a)*sy*dy;
 return `translate(${Pround(tx+cx)}px,${Pround(ty+cy)}px) rotate(${r}deg) scale(${Pround(sx)},${Pround(sy)}) translate(${-cx}px,${-cy}px)`;
}
const pg=(k,body)=>`<g data-art="${k}" style="transform-origin:0 0">${body}</g>`;
const season=(s)=>({plant:['luffa','tomato','pumpkin'].includes(s.plant)?s.plant:'luffa',wheel:s.wheel!==false,thermometer:s.thermometer===true});
const pdefs=()=>`<defs>
<linearGradient id="${PY}sky" x2="0" y2="1"><stop stop-color="#c6e8ef"/><stop offset=".68" stop-color="#fdf2ca"/><stop offset="1" stop-color="#afd19b"/></linearGradient>
<linearGradient id="${PY}soil" x2="0" y2="1"><stop stop-color="#9c6741"/><stop offset=".35" stop-color="#6d4128"/><stop offset="1" stop-color="#3e2b27"/></linearGradient>
<linearGradient id="${PY}leaf" x2=".8" y2="1"><stop stop-color="#b6d95a"/><stop offset=".48" stop-color="#4d993f"/><stop offset="1" stop-color="#235a37"/></linearGradient>
<linearGradient id="${PY}dryleaf" x2=".8" y2="1"><stop stop-color="#d6b767"/><stop offset=".48" stop-color="#aa7139"/><stop offset="1" stop-color="#714831"/></linearGradient>
<linearGradient id="${PY}green"><stop stop-color="#1b5836"/><stop offset=".38" stop-color="#9dc64e"/><stop offset=".63" stop-color="#498d3b"/><stop offset="1" stop-color="#164f33"/></linearGradient>
<linearGradient id="${PY}orange"><stop stop-color="#a74717"/><stop offset=".42" stop-color="#ffc352"/><stop offset=".75" stop-color="#f39420"/><stop offset="1" stop-color="#9f3715"/></linearGradient>
<radialGradient id="${PY}red" cx=".3" cy=".25"><stop stop-color="#ffb27c"/><stop offset=".48" stop-color="#ea4f38"/><stop offset="1" stop-color="#9c342b"/></radialGradient>
<linearGradient id="${PY}dry"><stop stop-color="#74502b"/><stop offset=".4" stop-color="#d0a665"/><stop offset=".7" stop-color="#9e7140"/><stop offset="1" stop-color="#503621"/></linearGradient>
<radialGradient id="${PY}petal" cx=".48" cy=".7"><stop stop-color="#eabe28"/><stop offset=".55" stop-color="#ffd84b"/><stop offset="1" stop-color="#fff0a0"/></radialGradient>
<radialGradient id="${PY}sun"><stop stop-color="#fff9cf"/><stop offset=".6" stop-color="#ffe19a" stop-opacity=".5"/><stop offset="1" stop-color="#fff8d8" stop-opacity="0"/></radialGradient></defs>`;
const fill=k=>`url(#${PY}${k})`;
function pSeed(plant,x,y,r=1,ang=0){const pumpkin=plant==='pumpkin',tom=plant==='tomato';return `<g transform="translate(${x} ${y}) rotate(${ang}) scale(${r})"><ellipse rx="${pumpkin?10:tom?5:8}" ry="${pumpkin?5:tom?4:5.5}" fill="${pumpkin?'#f4dc9e':tom?'#d8bd7b':'#3d3229'}" stroke="${pumpkin?'#a7834c':tom?'#ad8243':'#dbc99e'}" stroke-width="1.4"/><path d="M-3 -1 Q1 -3 4 -1" fill="none" stroke="${pumpkin?'#fff5ca':'#ba9c69'}" stroke-width="1.1" stroke-linecap="round"/></g>`;}
function pLeaf(x,y,a,sc=1,dry=false){return `<g transform="translate(${x} ${y}) rotate(${a}) scale(${sc})"><path d="M0 0C8 -8 15 -13 20 -19L24 -9Q36 -21 46 -13L41 -5Q58 -5 66 5Q54 23 37 17L39 26Q22 24 15 11L10 16Q0 11 0 0Z" fill="${fill(dry?'dryleaf':'leaf')}" stroke="${dry?'#875733':'#357244'}" stroke-width="1.25"/><path d="M2 1Q31 8 58 5M19 4L23 -10M28 6L34 18M42 6L47 -4" fill="none" stroke="${dry?'#e4c28a':'#b8d76e'}" stroke-width="1.4" opacity=".9"/></g>`;}
function pFlower(x,y,s=1){return `<g transform="translate(${x} ${y}) scale(${s})">${Array.from({length:5},(_,i)=>`<path transform="rotate(${i*72})" d="M0 3C-11 -1 -20 -15 -13 -24Q-5 -33 0 -25Q7 -32 14 -24C20 -14 11 -1 0 3Z" fill="${fill('petal')}" stroke="#ca9224" stroke-width=".9"/><path transform="rotate(${i*72})" d="M0 0Q-3 -12 0 -23" fill="none" stroke="#f5ad2b" stroke-width="1.6"/>`).join('')}<circle r="7" fill="#d29c31"/><circle r="3.3" fill="#f9ed91"/></g>`;}
function fruitShape(plant,dry=false){let k=dry?'dry':plant==='tomato'?'red':plant==='pumpkin'?'orange':'green';
 if(plant==='luffa')return `<path d="M-6 -4Q-21 0 -20 19L-16 68Q-14 85 0 86Q15 84 18 68L21 18Q21 0 6 -4Z" fill="${fill(k)}" stroke="${dry?'#72502e':'#32673b'}" stroke-width="2"/><path d="M-10 3Q-15 34 -8 79M0 2Q4 37 0 83M10 3Q17 40 8 79" stroke="${dry?'#efd1a0':'#bfd16b'}" stroke-width="2" opacity=".55" fill="none"/>`;
 if(plant==='tomato')return `<path d="M0 0C-31 -8 -41 13 -33 38Q-23 63 0 61Q26 64 35 38C43 13 29 -8 0 0Z" fill="${fill(k)}" stroke="${dry?'#744a2b':'#b93d2b'}" stroke-width="2"/><path d="M0 1L-10 -8L-8 5L-21 7L-2 10L9 18L8 8L22 5L5 2" fill="${dry?'#84613c':'#377a39'}"/><ellipse cx="-14" cy="14" rx="10" ry="6" fill="#fff" opacity=".18"/>`;
 return `<ellipse cy="34" rx="42" ry="32" fill="${fill(k)}" stroke="${dry?'#705033':'#a85416'}" stroke-width="2"/>${[-25,-13,0,13,25].map((x,i)=>`<ellipse cx="${x}" cy="34" rx="${i===2?18:15}" ry="${i===2?33:30}" fill="${fill(k)}" stroke="${dry?'#906538':'#cf6f1f'}" stroke-width="1.1"/>`).join('')}<path d="M-7 4Q-4 -4 3 -12L9 -9L5 4" fill="${dry?'#8a673c':'#567c3c'}"/>`;
}
function cutFruit(plant){let yy=plant==='luffa'?42:33,rx=plant==='luffa'?13:25,ry=plant==='luffa'?37:22;return `<ellipse cy="${yy}" rx="${rx}" ry="${ry}" fill="${plant==='tomato'?'#ffd59a':'#fff0bd'}" stroke="${plant==='tomato'?'#d85033':'#be9f61'}" stroke-width="2"/><ellipse cy="${yy}" rx="${rx*.7}" ry="${ry*.75}" fill="#dbb16a" opacity=".72"/>${Array.from({length:7},(_,i)=>pSeed(plant,((i%2)*2-1)*rx*.28,yy-ry*.64+i*ry*.21,.53,(i%2?26:-26))).join('')}`;}
function tiny(kind,plant,x,y){let body=kind===0?pSeed(plant,0,0,1.1):kind===1?`<path d="M0 13Q0 -9 1 -15" stroke="#438544" stroke-width="3" fill="none"/>${pLeaf(0,-8,190,.22)}${pLeaf(0,-10,-18,.22)}`:kind===2?`<path d="M0 16V-14" stroke="#438544" stroke-width="3"/>${pLeaf(0,-4,165,.33)}${pLeaf(0,-13,-15,.33)}`:kind===3?pFlower(0,0,.56):kind===4?`<g transform="translate(0 -14) scale(.34)">${fruitShape(plant)}</g>`:`<path d="M0 17Q-14 0 0 -16M0 3L15 -10" fill="none" stroke="#947046" stroke-width="3"/>${pLeaf(0,1,20,.23,true)}`;return `<g transform="translate(${x} ${y})">${body}</g>`;}
function wheelArt(plant){return `<circle cx="105" cy="139" r="94" fill="#f8f3db" stroke="#315950" stroke-width="4"/><circle cx="105" cy="139" r="77" fill="#e8f0ce" stroke="#a6c581" stroke-width="2"/>${Array.from({length:6},(_,i)=>{let a=(-90+i*60)*Math.PI/180,x=105+65*Math.cos(a),y=139+65*Math.sin(a);return `<circle cx="${x}" cy="${y}" r="22" fill="#fffdf1" stroke="#94b27d" stroke-width="1.5"/>${tiny(i,plant,x,y)}`}).join('')}<circle cx="105" cy="139" r="20" fill="#335d4a" stroke="#e9edbe" stroke-width="2"/>`;}
const soilSeeds=[[305,252,-15],[338,254,10],[369,251,20]];
function pArtwork(c){let tr=c.wheel?0:-45,stem=`M329 239Q323 190 339 149Q343 108 351 76M339 152Q313 135 291 126M342 128Q366 119 375 105M326 214Q300 192 282 194M342 107Q370 88 387 88`,st=(color,w)=>`<path d="${stem}" stroke="${color}" stroke-width="${w}" fill="none" stroke-linecap="round"/>`;
return pdefs()+`<rect width="560" height="300" fill="${fill('sky')}"/><circle cx="475" cy="49" r="87" fill="${fill('sun')}"/><path d="M0 182Q113 87 250 151Q386 116 560 162V234H0Z" fill="#9cbf89" opacity=".45"/><path d="M0 198Q125 171 268 199T560 183V238H0Z" fill="#bdd0a1"/><rect y="238" width="560" height="62" fill="${fill('soil')}"/><path d="M0 238Q55 232 113 238T224 238T335 238T446 238T560 238" fill="none" stroke="#b18d54" stroke-width="4"/>${Array.from({length:40},(_,i)=>`<ellipse cx="${(i*67+21)%560}" cy="${244+(i*19)%51}" rx="${2+i%4}" ry="1.6" fill="${i%2?'#c5945c':'#49362a'}" opacity=".42"/>`).join('')}
`+pg('frost',`<rect width="560" height="238" fill="#b0d8f1" opacity=".45"/><path d="M0 237Q60 230 120 237T240 237T360 237T480 237T560 237" stroke="#e5f1f6" stroke-width="3" fill="none"/>`)+
(c.wheel?pg('wheelFace',wheelArt(c.plant))+pg('hand',`<path d="M105 140L105 91" stroke="#254a43" stroke-width="5" stroke-linecap="round"/><path d="M97 99L105 88L113 99" fill="#254a43"/><circle cx="105" cy="139" r="7" fill="#f9d777" stroke="#294f43" stroke-width="2"/>`):'')+
`<g transform="translate(${tr} 0)">`+
pg('roots',`<path d="M329 236Q329 250 318 272M329 246Q342 256 345 280M329 250L329 288M320 260L305 272M338 259L356 270" stroke="#dfbe8b" stroke-width="2.3" fill="none" stroke-linecap="round"/>`)+pg('seed0',pSeed(c.plant,329,251,1.25,-16))+
pg('stem',st('#2d6340',8)+st('#79b651',4.5))+
pg('leaf0',pLeaf(326,213,190,1.05))+pg('leaf1',pLeaf(338,151,185,1.05))+pg('leaf2',pLeaf(343,126,-15,1.0))+pg('leaf3',pLeaf(351,80,160,.78))+
pg('male',pFlower(291,126,.64))+
pg('ovary',`<ellipse cx="375" cy="118" rx="8" ry="15" fill="${fill('green')}" stroke="#316e3c" stroke-width="1.7"/>`)+pg('female',pFlower(375,138,.78))+
pg('fruit',`<g transform="translate(375 105)">${fruitShape(c.plant)}</g>`)+
pg('cut',`<g transform="translate(375 105)">${cutFruit(c.plant)}</g>`)+
pg('dryStem',st('#765232',7)+st('#b78c54',3))+
pg('dryLeaves',pLeaf(326,213,125,.72,true)+pLeaf(338,151,135,.65,true)+pLeaf(343,126,40,.68,true)+pLeaf(351,80,115,.6,true))+
pg('dryFruit',`<g transform="translate(375 105)">${fruitShape(c.plant,true)}</g>`)+
`<defs><clipPath id="${PY}halfL"><rect x="-50" y="-20" width="50" height="120"/></clipPath><clipPath id="${PY}halfR"><rect x="0" y="-20" width="50" height="120"/></clipPath></defs>`+
pg('shellL',`<g transform="translate(375 105)" clip-path="url(#${PY}halfL)">${fruitShape(c.plant,true)}</g>`)+
pg('shellR',`<g transform="translate(375 105)" clip-path="url(#${PY}halfR)">${fruitShape(c.plant,true)}</g>`)+
soilSeeds.map(([x,y,a],i)=>pg('seed'+(i+1),pSeed(c.plant,x,y,1.16,a))).join('')+
soilSeeds.map(([x,y],i)=>pg('sprout'+i,`<path d="M${x} ${y-2}Q${x-4} 225 ${x} 210" stroke="#c7e09a" stroke-width="4" fill="none" stroke-linecap="round"/><path d="M${x} 242Q${x-7} 255 ${x-10} 262M${x} 244Q${x+4} 257 ${x+9} 267" stroke="#e0c69c" stroke-width="1.6" fill="none"/>${pLeaf(x,216,194,.27)}${pLeaf(x,211,-16,.29)}`)).join('')+
'</g>'+
(c.thermometer? `<g><rect x="487" y="54" width="55" height="166" rx="26" fill="#fbf8e8" stroke="#527381" stroke-width="2.4"/><rect x="509" y="69" width="11" height="121" rx="5" fill="#d4e5e8" stroke="#77949d" stroke-width="1.5"/><circle cx="514.5" cy="195" r="14" fill="#d9e6e7" stroke="#77949d" stroke-width="2"/><path d="M520 80H529M520 103H529M520 126H529M520 149H529M520 172H529" stroke="#617b89" stroke-width="2.4"/>`+pg('mercury','<rect x="512" y="75" width="5" height="120" rx="2.5" fill="#d64c44"/>')+`<circle cx="514.5" cy="195" r="9" fill="#d64c44"/><path d="M498 69v15M491 76h14M493 71l10 10M503 71l-10 10" stroke="#d49233" stroke-width="2"/><path d="M497 150v17M489 159h16M491 153l12 12M503 153l-12 12" stroke="#6aa0bb" stroke-width="2"/></g>`:'');
}
const pkeys=['frost','wheelFace','hand','roots','seed0','stem','leaf0','leaf1','leaf2','leaf3','male','ovary','female','fruit','cut','dryStem','dryLeaves','dryFruit','shellL','shellR','seed1','seed2','seed3','sprout0','sprout1','sprout2','mercury'];
function pyPose(name){let a=Object.fromEntries(pkeys.map(k=>[k,{t:PT(),o:0}])),put=(k,o=1,t=PT())=>a[k]={t,o},wheel=n=>put('hand',1,PT(0,0,1,1,n,105,139)),growing=(h=1)=>{put('roots');put('stem',1,PT(0,0,1,h,0,329,239));['leaf0','leaf1','leaf2','leaf3'].forEach((k,i)=>put(k,h===1?1:0,PT(0,0,h,h,0,[326,338,343,351][i],[213,151,126,80][i])));},dry=()=>{put('dryStem');put('dryLeaves');};
put('wheelFace');wheel(0);put('mercury',1,PT(0,0,1,.28,0,514,195));put('seed0');
switch(name){
case 'seed':put('sprout0',0,PT(24,0,.04,.04,0,305,252));break;
case 'sprouting':put('seed0',0);put('roots');put('sprout0',1,PT(24,0));wheel(60);put('mercury',1,PT(0,0,1,.9,0,514,195));break;
case 'leafy':put('seed0',0);growing();wheel(120);put('mercury',1,PT(0,0,1,.9,0,514,195));break;
case 'flower':put('seed0',0);growing();put('male');put('ovary');put('female');wheel(180);put('mercury',1,PT(0,0,1,.9,0,514,195));break;
case 'fruit':put('seed0',0);growing();put('fruit');put('cut');wheel(240);put('mercury',1,PT(0,0,1,.9,0,514,195));break;
case 'dry':put('seed0',0);put('frost');dry();put('dryFruit');wheel(300);break;
case 'cold':put('seed0',0);put('frost');dry();wheel(300);break;
case 'seeds':put('seed0',0);put('frost');dry();put('shellL',1,PT(-13,0,1,1,-14,375,105));put('shellR',1,PT(13,0,1,1,14,375,105));['seed1','seed2','seed3'].forEach(k=>put(k));wheel(360);break;
case 'soil':put('seed0',0);put('frost');['seed1','seed2','seed3'].forEach(k=>put(k));wheel(360);break;
case 'new':put('seed0',0);['seed1','seed2','seed3'].forEach(k=>put(k));['sprout0','sprout1','sprout2'].forEach(k=>put(k));wheel(360);put('mercury',1,PT(0,0,1,.9,0,514,195));break;
}return a;}
function pyApply(L,p){for(let [k,v] of Object.entries(p)){let e=L.one('[data-art="'+k+'"]');if(e){e.style.transform=pyTransform(k,v.t);e.style.opacity=v.o;}}}
const pb=(s,p)=>Object.fromEntries(Object.entries(s).map(([k,v])=>[k,p[k]??v]));
// Every element has one track for the entire move. Key times converted through engine's cubic clock.
const pyB=(s,p,q)=>3*(1-s)**2*s*p+3*(1-s)*s*s*q+s*s*s;
function pyEase(u){if(u<=0||u>=1)return Math.min(1,Math.max(0,u));let a=0,b=1;for(let i=0;i<22;i++){let c=(a+b)/2;pyB(c,.4,.3)<u?a=c:b=c;}return pyB((a+b)/2,0,1);}
function pyTracks(L,ms,from,to,frames){let base=pyPose(from),end=pyPose(to),last=base,poses=[[0,base]];for(let [t,patch] of frames){last=pb(last,patch);poses.push([t,last]);}poses.push([ms,end]);return pkeys.map(k=>{let el=L.one('[data-art="'+k+'"]');return el?[el,poses.map(([t,p])=>({offset:pyEase(t/ms),transform:pyTransform(k,p[k].t),opacity:p[k].o,easing:'linear'})),0,ms]:null}).filter(Boolean);}
const show=(t=PT(),o=1)=>({t,o}),hide=(t=PT())=>show(t,0);
function pyGrow(){let p=pyPose('leafy');return {...p,hand:pyPose('sprouting').hand,stem:show(PT(0,0,1,.02,0,329,239)),leaf0:hide(PT(0,0,.03,.03,0,326,213)),leaf1:hide(PT(0,0,.03,.03,0,338,151)),leaf2:hide(PT(0,0,.03,.03,0,343,126)),leaf3:hide(PT(0,0,.03,.03,0,351,80))};}
function flowerTiny(){return {ovary:hide(PT(0,0,.05,.05,0,375,105)),male:hide(PT(0,0,.05,.05,0,291,126)),female:hide(PT(0,0,.05,.05,0,375,105))};}
function fruitStart(){return {fruit:hide(PT(0,0,.14,.14,0,375,105)),cut:hide(PT(0,0,.14,.14,0,375,105))};}
function fruitSteps(t){let p=pyPose('flower');return [[t,p],[t+1,fruitStart()],[t+500,{ovary:hide(),male:hide(PT(-10,75,.4,.4,20,291,126)),female:show(PT(0,30,.6,.6,20,375,138),.65),fruit:show(PT(0,0,.34,.34,0,375,105)),cut:hide(PT())}],[t+900,{female:hide(PT(8,100,.27,.27,45,375,138)),male:hide(PT(-18,102,.25,.25,30,291,126)),fruit:show(PT(0,0,.65,.65,0,375,105))}],[t+1500,{...pyPose('fruit'),cut:hide()}],[t+1800,pyPose('fruit')]];}
function splitClosed(){let p=pyPose('dry');return {...p,dryFruit:hide(),shellL:show(),shellR:show()};}
function fallingSeeds(){let p=pyPose('seeds'),patch={};soilSeeds.forEach(([x,y],i)=>patch['seed'+(i+1)]=show(PT(375-x,160-y),.85));return {...p,...patch};}
function sproutsTiny(){let p=pyPose('new');soilSeeds.forEach(([x,y],i)=>p['sprout'+i]=hide(PT(0,0,.05,.05,0,x,y)));return p;}
const pyMoves={
year:{from:'seed',to:'seeds',ms:8400,frames:()=>[[650,pyPose('seed')],[1500,pyPose('sprouting')],[1501,{...pyGrow(),sprout0:show(PT(24,0))}],[2130,{stem:show(),leaf0:hide(PT(0,0,.03,.03,0,326,213)),leaf1:hide(PT(0,0,.03,.03,0,338,151)),leaf2:hide(PT(0,0,.03,.03,0,343,126)),leaf3:hide(PT(0,0,.03,.03,0,351,80)),sprout0:hide(PT(24,0))}],[2850,{...pyPose('leafy'),...flowerTiny()}],[3650,pyPose('flower')],...fruitSteps(3700),[6100,pyPose('dry')],[6710,pyPose('dry')],[6711,splitClosed()],[7000,fallingSeeds()],[7680,pyPose('seeds')]]},
weather:{from:'seed',to:'cold',ms:6400,frames:()=>[[550,pyPose('seed')],[1450,pyPose('sprouting')],[1451,{...pyGrow(),sprout0:show(PT(24,0))}],[2150,{stem:show(),leaf0:hide(PT(0,0,.03,.03,0,326,213)),leaf1:hide(PT(0,0,.03,.03,0,338,151)),leaf2:hide(PT(0,0,.03,.03,0,343,126)),leaf3:hide(PT(0,0,.03,.03,0,351,80)),sprout0:hide(PT(24,0))}],[2950,{...pyPose('leafy'),...flowerTiny()}],[4000,pyPose('flower')],[4650,{...pyPose('flower'),frost:show(PT(),.52),mercury:show(PT(0,0,1,.55,0,514,195))}],[5700,pyPose('cold')]]},
open:{from:'dry',to:'new',ms:4800,frames:()=>[[500,pyPose('dry')],[501,splitClosed()],[950,fallingSeeds()],[1850,pyPose('seeds')],[2300,pyPose('soil')],[2800,sproutsTiny()],[4200,pyPose('new')]]},
sprout:{from:'soil',to:'new',ms:3800,frames:()=>[[350,pyPose('soil')],[1000,sproutsTiny()],[3000,pyPose('new')]]},
fruit:{from:'flower',to:'fruit',ms:3600,frames:()=>[...fruitSteps(350),[2950,pyPose('fruit')]]}
};
function pyCover(s){let p=pyPose('flower'),art=pArtwork(season(s)).replace(/data-art="([^"]+)" style="transform-origin:0 0"/g,(_,k)=>'style="transform-origin:0 0;transform:'+pyTransform(k,p[k].t)+';opacity:'+p[k].o+'"').replaceAll(PY,PY+'cover-');return '<svg viewBox="0 0 560 300"><g stroke="none">'+art+'</g></svg>';}
scene('plant-year',{cover:pyCover,set:{plant:'luffa',wheel:true,thermometer:false},things:['wheel','fruit'],
 draw:(L,s)=>{let c=season(s),tr=c.wheel?0:-45;return L.full('<g stroke="none">'+pArtwork(c)+'</g>')+L.piece('wheel','',[105,40,190,194],{tap:'The year wheel',also:'disabled'})+L.piece('fruit','',[375+tr,97,104,112],{tap:'The dry fruit',also:'disabled'});},
 states:Object.fromEntries(['seed','flower','fruit','dry','seeds','soil','new','cold'].map(n=>[n,L=>pyApply(L,pyPose(n))])),
 moves:Object.fromEntries(Object.entries(pyMoves).map(([n,m])=>[n,{from:m.from,to:m.to,ms:m.ms,play:L=>pyTracks(L,m.ms,m.from,m.to,m.frames())}]))
});
