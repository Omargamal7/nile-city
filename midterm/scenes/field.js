// field: a field in the Nile valley, seen from the side with a cut through the soil. Dots in the soil are nutrients.
// Contract: handoff/scene-contracts/scenes.md. The scene knows no lesson and no right answer.
// States: before, mud, poor, fed. Movements: flood (before -> mud), feed (poor -> fed).
// Continuous Nile flood water rises straight up from the channel with NO dry gap, spills across the field,
// deposits dark silt on both the bank and field, and recedes. When river:false, flood does NOT conjure water or silt.
const P='field-';
const f2=v=>Math.round(v*100)/100;
const ease=u=>{if(u<=0)return 0;if(u>=1)return 1;let a=0,b=1,t=.5;for(let i=0;i<28;i++){t=(a+b)/2;const x=3*(1-t)*(1-t)*t*.4+3*(1-t)*t*t*.3+t*t*t;if(x<u)a=t;else b=t}return 3*(1-t)*t*t+t*t*t};
const T=({x=0,y=0,r=0,sx=1,sy=1,ox=0,oy=0}={})=>'translate('+f2(x+ox)+'px,'+f2(y+oy)+'px) rotate('+f2(r)+'deg) scale('+f2(sx)+','+f2(sy)+') translate('+f2(-ox)+'px,'+f2(-oy)+'px)';

const GROUND_Y=186;
const LOW_WATER_Y=218;
const FLOOD_WATER_Y=148;
const lg=(p,id,stops,a='x1="0" y1="0" x2="0" y2="1"')=>'<linearGradient id="'+p+id+'" '+a+'>'+stops.map(([o,c,op=1])=>'<stop offset="'+o+'%" stop-color="'+c+'" stop-opacity="'+op+'"/>').join('')+'</linearGradient>';
const rg=(p,id,stops)=>'<radialGradient id="'+p+id+'">'+stops.map(([o,c,op=1])=>'<stop offset="'+o+'%" stop-color="'+c+'" stop-opacity="'+op+'"/>').join('')+'</radialGradient>';
const U=(p,id)=>'url(#'+p+id+')';
const defs=p=>'<defs>'+
 lg(p,'sky',[[0,'#69bff0'],[65,'#c7ecff'],[100,'#f5ebd2']])+
 lg(p,'river',[[0,'#459fd4',.94],[100,'#1e6496',.96]])+
 lg(p,'floodGrad',[[0,'#4c96c2',.88],[52,'#3d6f85',.88],[100,'#2c4e66',.92]])+
 lg(p,'gsoilOld',[[0,'#a67b52'],[50,'#8c623d'],[100,'#68462a']])+
 lg(p,'gsoilPoor',[[0,'#c9ae86'],[50,'#b39770'],[100,'#927855']])+
 lg(p,'gmud',[[0,'#3c281a'],[100,'#26180f']])+
 rg(p,'sunGlow',[[0,'#fff3a8',.95],[100,'#fff3a8',0]])+
 '</defs>';

const G=(ps,id,inner,extra='')=>{const v=ps.m[id]||{};return '<g id="'+id+'" style="transform-origin:0 0;transform:'+(v.t||'none')+';opacity:'+(v.o??1)+'"'+extra+'>'+inner+'</g>'};

const SPARSE_DOTS=[[190,214],[270,248],[370,224],[456,258],[518,218]];
const POOR_DOTS=[[218,236],[394,256],[502,228]];
const RICH_DOTS=[];
for(let r=0;r<4;r++){
 for(let c=0;c<11;c++){
  const x=166+c*34+((r%2)*14)+((c*7+r*13)%9)-4;
  const y=198+r*22+((c*11+r*5)%10)-4;
  if(x>150&&x<546&&y>192&&y<292)RICH_DOTS.push([x,y,2.3+((c+r)%2)*.8]);
 }
}
const MUD_DOTS=[];
for(let c=0;c<18;c++){
 const x=156+c*22+((c*5)%7)-3;
 const y=194+((c*7)%12);
 MUD_DOTS.push([x,y,2.4+(c%2)*.9]);
}

function cropSvg(x,hScale,col,stroke,rootScale=1){
 const h=42*hScale,rw=16*rootScale,rd=46*rootScale;
 const roots='<path d="M0 2C-3 '+f2(rd*.35)+' 4 '+f2(rd*.65)+' -1 '+f2(rd)+
  'M0 10L'+f2(-rw)+' '+f2(rd*.55)+'M0 12L'+f2(rw)+' '+f2(rd*.5)+
  'M-2 22L'+f2(-rw*.8)+' '+f2(rd*.82)+'M1 24L'+f2(rw*.75)+' '+f2(rd*.85)+'" stroke="#ead9b5" stroke-width="1.8" fill="none" stroke-linecap="round"/>';
 const leaf=(y,dir,len)=>'<path d="M0 '+f2(-y)+'C'+f2(dir*len*.4)+' '+f2(-y-10)+' '+f2(dir*len*.9)+' '+f2(-y-6)+' '+f2(dir*len)+' '+f2(-y+2)+'C'+f2(dir*len*.6)+' '+f2(-y+1)+' '+f2(dir*len*.25)+' '+f2(-y+2)+' 0 '+f2(-y)+'" fill="'+col+'" stroke="'+stroke+'" stroke-width=".9"/>';
 const stem='<path d="M0 0V'+f2(-h)+'" stroke="'+stroke+'" stroke-width="'+(2.4*hScale)+'" fill="none" stroke-linecap="round"/>';
 const grain=hScale>0.9?'<ellipse cx="0" cy="'+f2(-h-5)+'" rx="4.2" ry="8.5" fill="#e6c458" stroke="#9e7a22" stroke-width=".9"/>':'';
 return '<g transform="translate('+x+' '+GROUND_Y+')">'+roots+stem+
  leaf(h*.32,-1,16*hScale)+leaf(h*.36,1,16*hScale)+
  leaf(h*.64,-1,14*hScale)+leaf(h*.68,1,14*hScale)+
  leaf(h*.9,-1,10*hScale)+leaf(h*.92,1,10*hScale)+grain+'</g>';
}

function palmSvg(x,y,s){
 return '<g transform="translate('+x+' '+y+') scale('+s+')">'+
  '<path d="M0 0Q-4 -26 2 -52" stroke="#7a5434" stroke-width="5" fill="none" stroke-linecap="round"/>'+
  '<path d="M2 -52Q-18 -64 -28 -48M2 -52Q-12 -74 -20 -66M2 -52Q18 -68 28 -52M2 -52Q22 -56 26 -38M2 -52Q4 -72 14 -72" stroke="#467a3e" stroke-width="3.6" fill="none" stroke-linecap="round"/></g>';
}

function scenery(river,ps,p){
 const fx=river?144:0;
 const fw=560-fx;
 const sky='<rect width="560" height="190" fill="'+U(p,'sky')+'"/>'+
  '<circle cx="486" cy="48" r="38" fill="'+U(p,'sunGlow')+'"/>'+
  '<circle cx="486" cy="48" r="18" fill="#ffd54a" stroke="#d99a16" stroke-width="1.5"/>'+
  '<path d="M0 156Q110 128 240 150T560 144V190H0Z" fill="#d9c698"/>'+
  '<path d="M0 168Q140 150 290 166T560 160V190H0Z" fill="#c7b27f"/>'+
  palmSvg(220,164,.55)+palmSvg(254,162,.42)+palmSvg(422,160,.52);

 const oldSoil=G(ps,P+'soilOld','<rect x="'+fx+'" y="'+GROUND_Y+'" width="'+fw+'" height="114" fill="'+U(p,'gsoilOld')+'"/>'+
  '<rect x="'+fx+'" y="'+GROUND_Y+'" width="'+fw+'" height="6" fill="#6f4d30"/>');
 const poorSoil=G(ps,P+'soilPoor','<rect x="'+fx+'" y="'+GROUND_Y+'" width="'+fw+'" height="114" fill="'+U(p,'gsoilPoor')+'"/>'+
  '<rect x="'+fx+'" y="'+GROUND_Y+'" width="'+fw+'" height="6" fill="#9a7d58"/>'+
  '<rect x="'+fx+'" y="'+GROUND_Y+'" width="'+fw+'" height="12" fill="#2c6f94" opacity=".24"/>'+
  '<path d="M'+(fx+18)+' '+(GROUND_Y+1)+'H542" stroke="#5bb0d6" stroke-width="2" stroke-dasharray="10 12" opacity=".55"/>');
 // Mud layer covers both field top AND sloped river bank when river:true
 const bankMud=river?'<path d="M126 186H150V220L128 220Z" fill="#2e1e14"/>':'';
 const mudLayer=G(ps,P+'mudLayer',bankMud+'<rect x="'+fx+'" y="'+(GROUND_Y-2)+'" width="'+fw+'" height="28" rx="2" fill="'+U(p,'gmud')+'"/>'+
  '<path d="M'+fx+' '+(GROUND_Y+25)+'Q240 '+(GROUND_Y+32)+' 360 '+(GROUND_Y+24)+'T560 '+(GROUND_Y+27)+'" fill="#26180f"/>');

 const sparseDots=G(ps,P+'dotsSparse',SPARSE_DOTS.map(([x,y])=>'<circle cx="'+(river?x:x-80)+'" cy="'+y+'" r="2.2" fill="#ffd97a" stroke="#9e6d10" stroke-width=".7"/>').join(''));
 const poorDots=G(ps,P+'dotsPoor',POOR_DOTS.map(([x,y])=>'<circle cx="'+(river?x:x-90)+'" cy="'+y+'" r="1.9" fill="#e8d08e" stroke="#9e8240" stroke-width=".6" opacity=".8"/>').join(''));
 const mudDots=G(ps,P+'dotsMud',MUD_DOTS.map(([x,y,r])=>'<circle cx="'+(river?x:x-100)+'" cy="'+y+'" r="'+r+'" fill="#5ce0b0" stroke="#186b4e" stroke-width=".8"/>').join(''));
 const richDots=G(ps,P+'dotsRich',RICH_DOTS.map(([x,y,r])=>'<circle cx="'+(river?x:x-70)+'" cy="'+y+'" r="'+r+'" fill="#5ce0b0" stroke="#186b4e" stroke-width=".8"/>').join(''));

 // Low Nile channel bank (visible beneath water when river is low)
 const bank=river
  ?'<path d="M0 186H122L144 '+GROUND_Y+'V300H0Z" fill="#7d5938"/>'+
   '<path d="M0 220H144V300H0Z" fill="'+U(p,'river')+'"/>'+
   '<path d="M0 220Q36 216 72 220T144 220" stroke="#b8e8ff" stroke-width="2.4" fill="none"/>'
  :'';

 // CONTINUOUS unified floodwater body (river channel + bank + field surface, zero dry gap!).
 // Rendered at base y = FLOOD_WATER_Y (148) down to 300, clipped to ONLY cover:
 //   - left river channel (x=0..144, y=0..300) AND
 //   - above the field surface (x=144..560, y=0..GROUND_Y+2)
 // So when translated vertically from y=+70 (surface at 218 = low river!) -> y=0 (surface at 148 = flooded!),
 // the water rises continuously straight up from the Nile channel, over the bank, and across the field!
 const floodBody=river
  ?'<clipPath id="'+p+'floodClip"><path d="M0 0H560V'+(GROUND_Y+2)+'H144V300H0Z"/></clipPath>'+
   '<g clip-path="url(#'+p+'floodClip)">'+
   G(ps,P+'floodWave',
    '<rect x="0" y="'+FLOOD_WATER_Y+'" width="560" height="'+(300-FLOOD_WATER_Y)+'" fill="'+U(p,'floodGrad')+'"/>'+
    '<path d="M0 '+(FLOOD_WATER_Y+1)+'Q50 '+(FLOOD_WATER_Y-6)+' 100 '+(FLOOD_WATER_Y+1)+'T200 '+(FLOOD_WATER_Y+1)+'T300 '+(FLOOD_WATER_Y+1)+'T400 '+(FLOOD_WATER_Y+1)+'T500 '+(FLOOD_WATER_Y+1)+'T560 '+(FLOOD_WATER_Y+1)+'" stroke="#ccf0ff" stroke-width="2.8" fill="none"/>'+
    Array.from({length:18},(_,i)=>'<circle cx="'+(20+i*31)+'" cy="'+(FLOOD_WATER_Y+16+(i*11)%24)+'" r="2.2" fill="#5c3e26" opacity=".82"/>').join(''))+
   '</g>'
  :G(ps,P+'floodWave','');

 const xs=river?[205,275,345,415,485]:[95,185,275,365,455];
 const cropsBefore=G(ps,P+'cropsBefore',xs.map(x=>cropSvg(x,.76,'#5c9e44','#346326',.85)).join(''));
 const cropsMud=G(ps,P+'cropsMud',xs.map(x=>cropSvg(x,1.14,'#3da13d','#1f6120',1.12)).join(''));
 const cropsPoor=G(ps,P+'cropsPoor',xs.map(x=>cropSvg(x,.5,'#98a65a','#5e6b32',.65)).join(''));
 const cropsFed=G(ps,P+'cropsFed',xs.map(x=>cropSvg(x,1.16,'#36a83c','#1d5e21',1.18)).join(''));

 const fertBag=G(ps,P+'fertBag',
  '<g transform="translate(80 96)">'+
  '<path d="M0 10L12 0H48L60 10L56 58H4Z" fill="#2d7a9e" stroke="#184a61" stroke-width="2" stroke-linejoin="round"/>'+
  '<circle cx="22" cy="28" r="3" fill="#dff6ff"/><circle cx="34" cy="22" r="2.6" fill="#dff6ff"/><circle cx="38" cy="36" r="3.2" fill="#dff6ff"/><circle cx="24" cy="42" r="2.6" fill="#dff6ff"/>'+
  '</g>');
 const fertFall=G(ps,P+'fertFall',
  Array.from({length:14},(_,i)=>'<circle cx="'+((river?175:55)+i*26)+'" cy="'+(148+(i*9)%30)+'" r="2.5" fill="#7be8c4" stroke="#1c7055" stroke-width=".8"/>').join(''));
 const fertTop=G(ps,P+'fertTop',
  Array.from({length:16},(_,i)=>'<circle cx="'+((river?168:40)+i*24)+'" cy="'+(GROUND_Y-1)+'" r="2.1" fill="#7be8c4" stroke="#1c7055" stroke-width=".6"/>').join(''));
 const rootPulses=G(ps,P+'rootPulse',xs.map(x=>
  '<path d="M'+x+' '+(GROUND_Y+36)+'V'+(GROUND_Y+8)+'M'+(x-5)+' '+(GROUND_Y+14)+'L'+x+' '+(GROUND_Y+8)+'L'+(x+5)+' '+(GROUND_Y+14)+'" stroke="#5ce0b0" stroke-width="2.6" fill="none" stroke-linecap="round" stroke-linejoin="round"/>'
 ).join(''));

 return defs(p)+sky+bank+oldSoil+poorSoil+mudLayer+sparseDots+poorDots+mudDots+richDots+
  fertTop+cropsBefore+cropsMud+cropsPoor+cropsFed+rootPulses+fertFall+fertBag+floodBody;
}

const STATES=['before','mud','poor','fed'];
function pose(s,name){
 const river=s.river!==false;
 const m={};
 const put=(id,t,o=1)=>{m[id]={t,o}};
 const isBefore=name==='before';
 // When river:false, there is NO river source to flood the field — mud safely stays equal to before!
 const isMud=name==='mud'&&river;
 const stayBeforeNoRiver=name==='mud'&&!river;
 const isPoor=name==='poor';
 const isFed=name==='fed';
 put(P+'soilOld','none',isBefore||isMud||stayBeforeNoRiver?1:0);
 put(P+'soilPoor','none',isPoor||isFed?1:0);
 put(P+'mudLayer',T({sy:isMud?1:.01,oy:GROUND_Y}),isMud?1:0);
 put(P+'dotsSparse','none',isBefore||stayBeforeNoRiver?1:0);
 put(P+'dotsPoor','none',isPoor?1:0);
 put(P+'dotsMud',T(),isMud?1:0);
 put(P+'dotsRich',T(),isFed?1:0);
 // Flood wave rests at y = +(LOW_WATER_Y - FLOOD_WATER_Y) = +70 (exact low river level!)
 put(P+'floodWave',T({y:LOW_WATER_Y-FLOOD_WATER_Y}),river&&(isBefore||isMud)?1:0);
 put(P+'cropsBefore',T(),isBefore||stayBeforeNoRiver?1:0);
 put(P+'cropsMud',T(),isMud?1:0);
 put(P+'cropsPoor',T(),isPoor?1:0);
 put(P+'cropsFed',T(),isFed?1:0);
 put(P+'fertBag',T({x:-100,y:0}),0);
 put(P+'fertFall',T({y:-16}),0);
 put(P+'fertTop','none',isFed?1:0);
 put(P+'rootPulse',T({y:14}),0);
 return {m};
}
function apply(L,ps){
 for(const [id,v] of Object.entries(ps.m)){const e=L.one('#'+id);if(e){e.style.transform=v.t;e.style.opacity=v.o}}
}
function track(L,ms,from){
 const k={},cur=id=>{const a=k[id];return a&&a.length?a[a.length-1][1]:from.m[id]};
 return {
  go(id,t0,t1,v){if(!from.m[id])return;const c=cur(id),a=k[id]??=[];a.push([Math.max(0,t0),c],[Math.min(ms,Math.max(t0,t1)),{...c,...v}])},
  out(){return Object.entries(k).map(([id,a])=>{
   const el=L.one('#'+id);if(!el)return null;
   const keys=[[0,from.m[id]],...a.sort((x,y)=>x[0]-y[0]),[ms,a[a.length-1][1]]];
   return [el,keys.map(([t,v])=>({offset:ease(t/ms),transform:v.t,opacity:v.o})),0,ms];
  }).filter(Boolean)}
 };
}
function move(from,to,ms,build){
 return {from,to,ms,play:(L,s)=>{const tr=track(L,ms,pose(s,from));build(s,tr,pose(s,to));return tr.out()}};
}

const states={};
STATES.forEach(n=>{states[n]=(L,s)=>apply(L,pose(s,n))});

scene('field',{
 set:{river:true},
 things:[],
 draw:(L,s)=>{
  const river=s.river!==false;
  const ps=pose(s,'before');
  return L.full('<g stroke="none">'+scenery(river,ps,P)+'</g>');
 },
 states,
 moves:{
  // The Nile rises continuously up from its channel, spills over the bank across the field,
  // settles dark silt full of nutrients, and recedes smoothly back down.
  // When river:false, there is no river to flood — nothing conjured out of nowhere!
  flood:move('before','mud',5200,(s,tr)=>{
   if(s.river===false)return;
   const lowY=LOW_WATER_Y-FLOOD_WATER_Y;
   tr.go(P+'floodWave',150,1550,{t:T({y:0}),o:1});
   tr.go(P+'floodWave',1550,2850,{t:T({y:4}),o:1});
   tr.go(P+'mudLayer',1650,3200,{t:T({oy:GROUND_Y}),o:1});
   tr.go(P+'dotsMud',2200,3600,{t:T(),o:1});
   tr.go(P+'dotsSparse',2200,3400,{o:0});
   tr.go(P+'floodWave',2850,4250,{t:T({y:lowY}),o:1});
   tr.go(P+'cropsBefore',3500,4400,{o:0});
   tr.go(P+'cropsMud',3500,4900,{t:T(),o:1});
  }),
  // Farmer spreads fertilizer, nutrients enter soil, roots take them in, and crops grow bigger.
  feed:move('poor','fed',4200,(s,tr)=>{
   tr.go(P+'fertBag',100,650,{t:T({x:40,y:-10,r:18}),o:1});
   tr.go(P+'fertBag',650,1850,{t:T({x:320,y:-10,r:32}),o:1});
   tr.go(P+'fertFall',450,1400,{t:T({y:28}),o:1});
   tr.go(P+'fertFall',1400,1900,{o:0});
   tr.go(P+'fertTop',1100,1800,{o:1});
   tr.go(P+'fertBag',1900,2350,{t:T({x:520,y:-10,r:0}),o:0});
   tr.go(P+'dotsRich',1400,2550,{t:T(),o:1});
   tr.go(P+'dotsPoor',1400,2200,{o:0});
   tr.go(P+'rootPulse',2100,2750,{t:T({y:0}),o:1});
   tr.go(P+'rootPulse',2750,3350,{t:T({y:-10}),o:0});
   tr.go(P+'cropsPoor',2450,3300,{o:0});
   tr.go(P+'cropsFed',2450,3950,{t:T(),o:1});
  })
 },
 cover:s=>{
  const river=s.river!==false;
  const ps=pose(s,'mud');
  return '<svg viewBox="0 0 560 300" stroke="none" aria-hidden="true">'+scenery(river,ps,P+'c-').replace(/id="field-(?!c-)/g,'data-was="')+'</svg>';
 }
});
