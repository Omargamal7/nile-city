// Two woven cotton towels hanging in a shaded 3D Egyptian veranda (scienceKit.plates.veranda).
// Wooden pegs clamp right on the real twisted hemp clothesline. Answer-free in 'wet': BOTH towels are identically dark, wet and heavy!
// Reusable for any {left: 'wind'|'still', right: 'wind'|'still'}.
// Source: Science Grade 5 Term 1, pages M93, A55 (wind makes evaporation faster; still air dries too, only slower).
const twSk=scienceKit;

const twRibbonSVG=`<svg viewBox="0 0 32 54" aria-hidden="true">
 <path d="M16 2 C13 15 23 28 14 49 L22 45 C26 28 20 15 18 2 Z" fill="#e95842" stroke="#8f2516" stroke-width="1.2" stroke-linejoin="round"/>
 <circle cx="16" cy="4" r="3.4" fill="#fffdf4" stroke="#526270" stroke-width="1.2"/>
</svg>`;

function twSideWinds(side,idPrefix){
 const baseX=side==='left'?3:51;
 return [0,1,2].map(i=>`<span class="twWindBand" id="${idPrefix}W${i}" style="left:${baseX+i*2.2}%;top:${34+i*15}%"><svg viewBox="0 0 164 30" aria-hidden="true">${twSk.windRibbon({x:0,y:4,w:152,tint:'#f2fdff',accent:'#68d0f2'})}</svg></span>`).join('');
}

function twSideVapors(side,idPrefix){
 const baseX=side==='left'?29:71;
 return Array.from({length:6},(_,i)=>`<span class="twVapor" id="${idPrefix}V${i}" style="left:${baseX+((i%3)-1)*5}%;top:${42+(i%3)*12}%">${twSk.vaporDot({r:5.6})}</span>`).join('');
}

function twDraw(L){
 return `<img class="twPlate" src="${twSk.plates.veranda}" alt="" aria-hidden="true"/>
  <div class="twShadeVeil"></div>
  <div class="twShadow twShadowL" id="twShL"></div>
  <div class="twShadow twShadowR" id="twShR"></div>
  <div class="twRibbon" id="twRibL" style="left:8.8%">${twRibbonSVG}</div>
  <div class="twRibbon" id="twRibR" style="left:85.8%">${twRibbonSVG}</div>
  <div class="twItem twLeft" id="twL">${twSk.towelSVG({base:'#fff5df',stripe:'#e66c4c'})}</div>
  <div class="twItem twRight" id="twR">${twSk.towelSVG({base:'#fff5df',stripe:'#e66c4c'})}</div>
  <div class="twLayer">${twSideWinds('left','twL')}${twSideWinds('right','twR')}</div>
  <div class="twLayer">${twSideVapors('left','twL')}${twSideVapors('right','twR')}</div>`;
}

function twSetState(L,set,mode){
 const q=s=>L.one(s);
 [
  {el:q('#twL'),sh:q('#twShL'),wet:q('#twL .twWetLayer'),rib:q('#twRibL'),pre:'twL',wind:set.left==='wind'},
  {el:q('#twR'),sh:q('#twShR'),wet:q('#twR .twWetLayer'),rib:q('#twRibR'),pre:'twR',wind:set.right==='wind'}
 ].forEach(s=>{
  if(!s.el)return;
  if(mode==='wet'){
   s.wet.style.opacity='1';
   s.el.style.transform='rotateZ(0deg) rotateY(0deg)';
   if(s.sh)s.sh.style.transform='translateX(0%) rotateZ(0deg)';
   s.rib.style.transform=s.wind?'rotate(-28deg)':'rotate(0deg)';
  }else{
   s.wet.style.opacity=s.wind?'0':'0.82';
   s.el.style.transform=s.wind?'rotateZ(-5deg) rotateY(8deg)':'rotateZ(0deg) rotateY(0deg)';
   if(s.sh)s.sh.style.transform=s.wind?'translateX(-6%) rotateZ(-4deg)':'translateX(0%) rotateZ(0deg)';
   s.rib.style.transform=s.wind?'rotate(-32deg)':'rotate(0deg)';
  }
  for(let i=0;i<3;i++){
   const wb=q('#'+s.pre+'W'+i);
   if(wb){wb.style.opacity=s.wind?'0.86':'0';wb.style.transform='translateX(0%)';}
  }
  for(let i=0;i<6;i++){
   const v=q('#'+s.pre+'V'+i);
   if(v){v.style.opacity='0';v.style.transform='translate(0,0)';}
  }
 });
}

function twDryMove(L,set){
 const q=s=>L.one(s);
 const total=3400;
 const frames=[];
 [
  {el:q('#twL'),sh:q('#twShL'),wet:q('#twL .twWetLayer'),rib:q('#twRibL'),pre:'twL',wind:set.left==='wind'},
  {el:q('#twR'),sh:q('#twShR'),wet:q('#twR .twWetLayer'),rib:q('#twRibR'),pre:'twR',wind:set.right==='wind'}
 ].forEach(s=>{
  if(s.wind){
   frames.push([s.wet,[{opacity:1},{opacity:0.32,offset:0.55},{opacity:0,offset:1}],200,2950]);
   const sway=[
    {transform:'rotateZ(0deg) rotateY(0deg) skewX(0deg)',offset:0},
    {transform:'rotateZ(-12deg) rotateY(16deg) skewX(-5deg)',offset:0.18},
    {transform:'rotateZ(-5deg) rotateY(6deg) skewX(2deg)',offset:0.34},
    {transform:'rotateZ(-13deg) rotateY(18deg) skewX(-6deg)',offset:0.52},
    {transform:'rotateZ(-6deg) rotateY(8deg) skewX(1deg)',offset:0.7},
    {transform:'rotateZ(-10deg) rotateY(14deg) skewX(-3deg)',offset:0.86},
    {transform:'rotateZ(-5deg) rotateY(8deg) skewX(0deg)',offset:1}
   ];
   frames.push([s.el,sway,0,total]);
   if(s.sh){
    frames.push([s.sh,[
     {transform:'translateX(0%) rotateZ(0deg)',offset:0},
     {transform:'translateX(-12%) rotateZ(-10deg)',offset:0.18},
     {transform:'translateX(-5%) rotateZ(-4deg)',offset:0.34},
     {transform:'translateX(-13%) rotateZ(-11deg)',offset:0.52},
     {transform:'translateX(-6%) rotateZ(-4deg)',offset:1}
    ],0,total]);
   }
   frames.push([s.rib,[
    {transform:'rotate(-28deg)',offset:0},
    {transform:'rotate(-50deg)',offset:0.2},
    {transform:'rotate(-32deg)',offset:0.42},
    {transform:'rotate(-48deg)',offset:0.65},
    {transform:'rotate(-32deg)',offset:1}
   ],0,total]);
   for(let i=0;i<3;i++){
    const wb=q('#'+s.pre+'W'+i);
    const t0=i*180;
    frames.push([wb,[
     {transform:'translateX(-30%)',opacity:0,offset:0},
     {transform:'translateX(2%)',opacity:0.96,offset:0.25},
     {transform:'translateX(30%)',opacity:0.88,offset:0.72},
     {transform:'translateX(55%)',opacity:0,offset:1}
    ],t0,t0+1250]);
    frames.push([wb,[
     {transform:'translateX(-30%)',opacity:0,offset:0},
     {transform:'translateX(4%)',opacity:0.94,offset:0.25},
     {transform:'translateX(34%)',opacity:0.82,offset:0.75},
     {transform:'translateX(58%)',opacity:0,offset:1}
    ],t0+1250,Math.min(total,t0+2650)]);
   }
   for(let i=0;i<6;i++){
    const v=q('#'+s.pre+'V'+i);
    const t0=180+i*380;
    frames.push([v,[
     {transform:'translate(0px,0px) scale(0.5)',opacity:0,offset:0},
     {transform:'translate(32px,-14px) scale(1.04)',opacity:0.94,offset:0.3},
     {transform:'translate(80px,-32px) scale(0.45)',opacity:0,offset:1}
    ],t0,Math.min(total,t0+1050)]);
   }
  }else{
   frames.push([s.wet,[{opacity:1},{opacity:0.82}],200,total]);
   frames.push([s.el,[{transform:'rotateZ(0deg)'},{transform:'rotateZ(0.8deg)',offset:0.5},{transform:'rotateZ(0deg)',offset:1}],0,total]);
   for(let i=0;i<2;i++){
    const v=q('#'+s.pre+'V'+i);
    const t0=450+i*1250;
    frames.push([v,[
     {transform:'translate(0px,0px) scale(0.4)',opacity:0,offset:0},
     {transform:'translate(4px,-20px) scale(0.84)',opacity:0.56,offset:0.38},
     {transform:'translate(8px,-46px) scale(0.4)',opacity:0,offset:1}
    ],t0,Math.min(total,t0+1450)]);
   }
  }
 });
 return frames;
}

scene('towels',{
 set:{left:'wind',right:'still'},
 things:[],
 draw:(L,set)=>twDraw(L,set),
 states:{
  wet:(L,set)=>twSetState(L,set,'wet'),
  dry:(L,set)=>twSetState(L,set,'dry')
 },
 moves:{
  dry:{from:'wet',to:'dry',ms:3400,play:(L,set)=>twDryMove(L,set)}
 },
 cover:()=>`<svg viewBox="0 0 560 300" aria-hidden="true">
  <image href="${twSk.plates.veranda}" width="560" height="300" preserveAspectRatio="xMidYMid slice"/>
  <rect width="560" height="300" fill="#1b3048" opacity="0.14"/>
  <g transform="translate(50 74) rotate(-28 16 4)">${twRibbonSVG.replace(/^<svg[^>]*>|<\/svg>$/g,'')}</g>
  <g transform="translate(480 74)">${twRibbonSVG.replace(/^<svg[^>]*>|<\/svg>$/g,'')}</g>
  <g transform="translate(90 67) rotate(-6 71 12)">${twSk.towelSVG({base:'#fff5df',stripe:'#e66c4c'}).replace('class="twWetLayer"','class="twWetLayer" opacity="0"').replace(/^<svg[^>]*>|<\/svg>$/g,'')}</g>
  <g transform="translate(328 67)">${twSk.towelSVG({base:'#fff5df',stripe:'#e66c4c'}).replace(/^<svg[^>]*>|<\/svg>$/g,'')}</g>
  <g opacity="0.92">${twSk.windRibbon({x:18,y:106,w:152,tint:'#f2fdff',accent:'#68d0f2'})}${twSk.windRibbon({x:32,y:152,w:146,tint:'#f2fdff',accent:'#68d0f2'})}</g>
 </svg>`
});
