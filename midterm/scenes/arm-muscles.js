// Side-view elbow model. Bone lengths stay fixed; tendon insertions rotate with the forearm.
;(function(){
 const E=[298,166], RAD=Math.PI/180, F=158;
 const p='arm-muscles-';
 const xy=(a,x,y)=>[E[0]+x*Math.cos(a*RAD)-y*Math.sin(a*RAD),E[1]+x*Math.sin(a*RAD)+y*Math.cos(a*RAD)];
 const n=x=>Math.round(x*100)/100, pt=a=>a.map(n).join(' ');
 const dval=d=>`path("${d}")`;
 const grad=(id,a,b,c)=>`<linearGradient id="${p+id}" x2=".12" y2="1"><stop stop-color="${a}"/><stop offset=".4" stop-color="${b}"/><stop offset="1" stop-color="${c}"/></linearGradient>`;
 const u=id=>`url(#${p+id})`;
 const G=(id,body)=>`<g data-arm="${id}" style="transform-origin:0 0;transform-box:view-box">${body}</g>`;
 const path=(d,fill,extra='')=>`<path d="${d}" fill="${fill}" ${extra}/>`;
 const circle=(x,y,r,f,e='')=>`<circle cx="${x}" cy="${y}" r="${r}" fill="${f}" ${e}/>`;
 const rect=(x,y,w,h,f,e='')=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${f}" ${e}/>`;
 const defs=()=>`<defs>${grad('bg','#2b4655','#192f3e','#111f2c')}${grad('bone','#fff5d7','#e4c89b','#a98b6b')}${grad('skin','#f3c6a0','#d99779','#ab6f65')}${grad('muscle','#e89b90','#b85258','#702e43')}${grad('active','#ffe0a6','#e47b50','#9b3e46')}${grad('tendon','#fff5d8','#e4d0b5','#ab9291')}${grad('bag','#eac08a','#a7754d','#5e453d')}${grad('glass','#d9fcff','#94cbd7','#6a9aaa')}${grad('shirt','#b8eee4','#5db3ac','#387f85')}<radialGradient id="${p}light"><stop stop-color="#9cc4c5" stop-opacity=".23"/><stop offset="1" stop-color="#9cc4c5" stop-opacity="0"/></radialGradient><radialGradient id="${p}ball" cx=".32" cy=".26"><stop stop-color="#fff6d5"/><stop offset="1" stop-color="#be8d50"/></radialGradient></defs>`;
 function shape(a,kind,slack=0){
  const f=Math.max(0,Math.min(1,-a/142)),inner=kind==='inner';
  const x0=inner?137:130, y0=inner?128:188;
  // The front belly shortens as the elbow closes; the rear belly lengthens.
  const x1=inner?272-41*f:245+39*f;
  const h=inner?11+12*f:22-11*f;
  const mid=(x0+x1)/2, yc=y0+(inner?-2:2);
  const belly=`M${x0} ${y0} C${n(x0+18)} ${n(yc-h*.72)} ${n(mid-16)} ${n(yc-h)} ${n(mid)} ${n(yc-h)} C${n(mid+19)} ${n(yc-h)} ${n(x1-12)} ${n(yc-h*.62)} ${n(x1)} ${y0} C${n(x1-12)} ${n(yc+h*.68)} ${n(mid+19)} ${n(yc+h)} ${n(mid)} ${n(yc+h)} C${n(mid-20)} ${n(yc+h)} ${n(x0+13)} ${n(yc+h*.55)} ${x0} ${y0}Z`;
  const fiber=`M${x0+11} ${y0} Q${n(mid)} ${n(yc-h*.68)} ${n(x1-8)} ${y0} M${x0+11} ${y0} Q${n(mid)} ${n(yc+h*.50)} ${n(x1-8)} ${y0}`;
  const end=inner?xy(a,29,-12):xy(a,-9,17);
  // Tendons attach to the bones; the posterior tendon wraps the back of the elbow.
  const q=inner?[x1+13,y0+5+slack*17]:[312,194+slack*16];
  const tendon=`M${x1} ${y0} Q${pt(q)} ${pt(end)}`;
  return {belly,fiber,tendon,anchor:end};
 }
 const statePose={straight:pose(0,'outer'),bent:pose(-142,'inner'),stuck:pose(-142,'inner',0,1,40)};
 function pose(a,active,slack=0,park=0,drop=0){return {a,active,slack,park,drop}}
 const skin=()=>path('M76 151 Q70 113 102 96 Q130 84 159 103 Q220 103 277 124 Q302 128 315 150 Q331 171 308 190 Q260 216 173 216 Q112 223 84 197 Q69 180 76 151Z',u('skin'),'opacity=".19" stroke="#e8ad91" stroke-width="1.6"');
 const humerus=()=>path('M109 142 Q88 141 91 125 Q94 109 112 110 Q130 110 137 134 Q145 147 173 149 L264 149 Q276 146 287 138 Q300 134 310 143 Q324 158 315 175 Q308 188 290 185 Q278 182 264 177 L173 174 Q146 174 136 185 Q122 199 104 188 Q88 178 96 159Z',u('bone'),'stroke="#8c795e" stroke-width="1.4"')+path('M136 155 Q207 157 274 154 L274 161 Q207 165 136 163Z','#fff8dd','opacity=".57"')+circle(299,166,17,'#d8bd96','stroke="#9f846c" stroke-width="1.5"')+circle(299,166,7,'#a28a72','opacity=".55"');
 const forearm=()=>path('M-16 -24 Q7 -34 38 -25 L125 -21 Q143 -26 157 -24 Q173 -25 183 -16 Q190 -10 188 -1 Q186 8 177 14 L162 18 Q147 28 132 19 L37 24 Q4 37 -14 22Z',u('skin'),'opacity=".24" stroke="#edb59b" stroke-width="1.6"')+
 path('M-6 -13 Q3 -22 17 -17 Q30 -11 43 -10 L126 -11 Q136 -18 147 -13 Q154 -9 151 0 Q148 6 136 4 L42 3 Q22 1 11 6 Q0 8 -6 -2Z',u('bone'),'stroke="#9e8469" stroke-width="1.1"')+
 path('M-15 12 Q-7 2 6 9 Q15 14 37 12 L130 10 Q142 6 148 13 Q153 24 139 24 L39 23 Q16 24 2 27 Q-13 27 -15 12Z',u('bone'),'stroke="#9e8469" stroke-width="1.1"')+
 path('M143 -13 Q155 -19 169 -16 L180 -12 Q191 -7 187 5 Q182 17 166 18 L151 12 Q144 7 145 -1Z',u('skin'),'stroke="#a76e60" stroke-width="1.1"')+path('M154 -4 Q160 -10 168 -5 L176 0 M166 7l8 3 M173 3l8 3','none','stroke="#985e54" stroke-width="1.5" stroke-linecap="round"');
 function load(s){switch(s.load){case 'bag':return path('M-67 23 Q-47 -7 -3 -1 Q-18 12 -27 23','none','stroke="#e3c298" stroke-width="5" stroke-linecap="round"')+path('M-75 23 Q-50 15 -25 23 L-20 75 Q-22 82 -29 83 L-71 83 Q-80 82 -80 75Z',u('bag'),'stroke="#644b3d" stroke-width="1.7"')+path('M-71 32 Q-50 41 -29 32 M-67 70H-33','none','stroke="#f7d6a4" stroke-width="1.5" opacity=".7"')+rect(-59,34,18,9,'#f2d09a','rx="3"');case 'ball':return circle(11,-12,23,u('ball'),'stroke="#d0a668" stroke-width="1.5"')+path('M-8 -22 Q15 -6 29 1 M7 -34 Q1 -13 20 9','none','stroke="#87654e" stroke-width="2" opacity=".8"');case 'glass':return path('M-15 -48 L15 -48 L11 -5 Q0 1 -11 -5Z',u('glass'),'stroke="#c4f1ef" stroke-width="1.5" opacity=".9"')+path('M-12 -25 Q0 -30 12 -25 L10 -7 Q0 -3 -10 -7Z','#6bbccc','opacity=".83"')+path('M-10 -43L-7 -10','none','stroke="#fff" stroke-width="2" opacity=".7"')+`<ellipse cx="0" cy="-48" rx="15" ry="4" fill="none" stroke="#d5f7f6" stroke-width="2"/>`;default:return ''}}
 function muscle(kind){const sh=shape(0,kind),y=kind==='inner'?128:188;return G(kind+'Group',path(`M112 ${kind==='inner'?116:196} Q124 ${y} ${kind==='inner'?137:130} ${y}`,'none',`stroke="${u('tendon')}" stroke-width="6" stroke-linecap="round"`)+`<path data-arm="${kind}Tendon" d="${sh.tendon}" fill="none" stroke="${u('tendon')}" stroke-width="5" stroke-linecap="round"/>`+`<path data-arm="${kind}Belly" d="${sh.belly}" fill="${u('muscle')}" stroke="#6d3444" stroke-width="1.5"/>`+`<path data-arm="${kind}Fiber" d="${sh.fiber}" fill="none" stroke="#ffe2c1" stroke-width="1.7" stroke-linecap="round" opacity=".52"/>`);}
 function athlete(side){let sign=side==='inner'?1:-1,x=side==='inner'?97:463;return `<g transform="translate(${x} 267) scale(${sign} 1)">`+G(side+'Athlete',circle(-12,-20,8,'#f2bf9f')+`<path data-arm="${side}Shirt" d="M-20 -8 Q-8 -14 3 -8 L7 9 L-18 12Z" fill="${u('muscle')}" stroke="#294c59" stroke-width="1.2"/>`+path('M-13 9L-26 21H-37 M0 9L13 21H23','none','stroke="#91b5bf" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"')+path('M-4 -5L13 -1L27 -3','none','stroke="#e9b49b" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"')+circle(28,-3,4,'#f8d2ad'))+'</g>'}
 const framing=s=>s.teams?{scale:.50,tx:100-113*.50,ty:100-150*.50}:{scale:.76,tx:55,ty:60};
 const tray=s=>s.teams?{x:354,y:82,w:178,h:68,scale:.70}:{x:355,y:234,w:177,h:54,scale:.65};
 function artwork(s){const {scale,tx,ty}=framing(s),box=tray(s);return defs()+rect(0,0,560,300,u('bg'))+`<ellipse cx="234" cy="116" rx="310" ry="205" fill="${u('light')}"/>`+rect(12,12,536,276,'none','rx="15" stroke="#7899a2" stroke-width="1.2" opacity=".45"')+`<path d="M28 278H532" stroke="#b1c9cc" stroke-width="1" opacity=".18"/>`+`<g transform="translate(${tx} ${ty}) scale(${scale})">`+'<g data-arm="rig" style="transform-box:view-box;transform-origin:113px 150px">'+skin()+humerus()+`<g transform="translate(${E[0]} ${E[1]})">`+G('forearm',forearm())+'</g>'+muscle('inner')+G('joint',circle(E[0],E[1],5,'#f6dfb2','stroke="#a3876e" stroke-width="1.2"'))+G('load',load(s))+'</g></g>'+G('parkTray',rect(box.x,box.y,box.w,box.h,'#122330','rx="9" stroke="#9baeb5" stroke-opacity=".6" stroke-dasharray="5 4"')).replace('data-arm="parkTray"','data-arm="parkTray" opacity="0"')+muscle('outer').replace('transform-origin:0 0;transform-box:view-box',`transform-origin:0 0;transform-box:view-box;transform:translate(${tx}px,${ty}px) scale(${scale})`)+(s.teams?rect(30,238,500,54,'#142735','rx="8" stroke="#7899a2" stroke-opacity=".4"')+`<path d="M280 243V289" stroke="#a5c5bf" stroke-dasharray="3 4" opacity=".65"/>`+`<path data-arm="rope" d="M125 264 C175 264 215 264 280 264 C345 264 385 264 435 264" fill="none" stroke="#d5bb88" stroke-width="4" stroke-linecap="round"/>`+athlete('inner')+athlete('outer'):'');}
 const tr=(x,y)=>`translate(${n(x)}px,${n(y)}px)`;
 // Convert all rig-local positions through the same stage framing, including the tap target.
 const rigPoint=(s,q,drop=0)=>{const {scale,tx,ty}=framing(s),a=(s.teams?drop:0)*RAD,x=q[0]-113,y=q[1]-150;return [tx+scale*(113+x*Math.cos(a)-y*Math.sin(a)),ty+scale*(150+x*Math.sin(a)+y*Math.cos(a))]};
 const point=(s,a,drop=0)=>rigPoint(s,xy(a,F+13,0),drop);
 // The detached muscle is in stage coordinates, outside the arm rig. It cannot rotate or stretch with the forearm.
 function rearTransform(s,drop,park){const base=framing(s),box=tray(s),angle=s.teams?drop:0,origin=rigPoint(s,[112,188],drop),target=[box.x+15,box.y+box.h/2];const x=origin[0]+(target[0]-origin[0])*park,y=origin[1]+(target[1]-origin[1])*park,z=base.scale+(box.scale-base.scale)*park;return `${tr(x,y)} rotate(${n(angle*(1-park))}deg) scale(${n(z)}) translate(-112px,-188px)`}
 const handTransform=(s,a,drop)=>{let x=point(s,a,drop),y=point(s,0);return `translate(${n((x[0]-y[0])/92*100)}%,${n((x[1]-y[1])/92*100)}%)`};
 function properties(s,o,light){let {a,active,slack,park,drop}=o,inner=shape(a,'inner',slack),outer=park>0?shape(0,'outer',1):shape(a,'outer',slack),hand=xy(a,F+13,0);
  let out={rig:{transform:`rotate(${s.teams?drop:0}deg)`},forearm:{transform:`rotate(${a}deg)`},load:{transform:tr(...hand)},joint:{opacity:1},parkTray:{opacity:park},hand:{transform:handTransform(s,a,drop)},innerGroup:{transform:tr(0,0)},outerGroup:{transform:rearTransform(s,drop,park)}};
  for(let [id,sh] of [['inner',inner],['outer',outer]]){let on=light&&active===id&&!(id==='outer'&&park);out[id+'Belly']={d:dval(sh.belly),fill:u(on?'active':'muscle')};out[id+'Fiber']={d:dval(sh.fiber),opacity:on?.86:.48};out[id+'Tendon']={d:dval(sh.tendon),opacity:1};}
  if(s.teams){let pull=active==='inner'?-1:active==='outer'?1:0;let l=125+pull*10,r=435+pull*10-park*76,y=264,dy=Math.max(slack*19,park*15);out.rope={d:dval(`M${l} ${y+slack*18} C175 ${y+dy} 215 ${y+dy} 280 ${y+dy} C345 ${y+dy} 385 ${y+dy} ${r} ${y+Math.max(slack*18,park*17)}`)};out.innerShirt={fill:u(active==='inner'?'active':'muscle')};out.outerShirt={fill:u(active==='outer'?'active':'muscle')};out.innerAthlete={transform:tr(pull*10,-slack*3)};out.outerAthlete={transform:tr(-pull*10-park*33,-slack*3)};}
  return out;
 }
 const node=(L,id)=>id==='hand'?L.one('#hand'):L.one(`[data-arm="${id}"]`);
 function setState(L,s,k){for(let [id,v] of Object.entries(properties(s,statePose[k],s.glow)))Object.assign(node(L,id).style,v)}
 // Dense synchronized samples keep every moving tendon attached throughout each elbow rotation.
 function motion(L,s,from,to,ms,alone=false){
  const source=statePose[from],dest=statePose[to];let frames={};
  const clamp=q=>Math.max(0,Math.min(1,q));
  // pairRoll applies cubic-bezier(.4,0,.3,1) to the entire animation. Map wall-clock
  // fractions through that same curve so the sampled poses retain their intended timing.
  function engineOffset(t){let lo=0,hi=1;for(let j=0;j<24;j++){let k=(lo+hi)/2,v=1-k,x=3*v*v*k*.4+3*v*k*k*.3+k*k*k;if(x<t)lo=k;else hi=k}let k=(lo+hi)/2;return t===0?0:t===1?1:3*(1-k)*k*k+k*k*k}
  const count=alone?120:64;
  for(let i=0;i<=count;i++){let t=i/count,o;
   if(!alone){let q=clamp((t-.08)/.82);o=pose(source.a+(dest.a-source.a)*q,t<.06?source.active:dest.active,0,0)}
   // Four distinct events: pull; release and hang; remove the rear muscle; pull once and hold.
   else if(t<.28){let q=clamp((t-.025)/.20);o=pose(-142*q,'inner')}
   else if(t<.53){let q=clamp((t-.30)/.18);o=pose(-142+142*q,null,clamp((t-.28)/.06),0,40*q)}
   else if(t<.72){let q=clamp((t-.54)/.14);o=pose(0,null,1,q,40)}
   else {let q=clamp((t-.74)/.20);o=pose(-142*q,'inner',1-q,1,40)}
   if(i===0)o=source;if(i===count)o=dest;
   let show=s.glow||(i>0&&i<count);let props=properties(s,o,show),offset=engineOffset(t);
   for(let [id,v] of Object.entries(props))(frames[id]??=[]).push({...v,offset});
  }
  return Object.entries(frames).map(([id,f])=>[node(L,id),f,0,ms]);
 }
 const svg=body=>`<svg viewBox="0 0 560 300" aria-hidden="true"><g stroke="none">${body}</g></svg>`;
 scene('arm-muscles',{
  set:{load:'none',glow:true,teams:false},things:['hand'],
  draw:(L,s)=>{let h=point(s,0);return L.full('<g stroke="none">'+artwork(s)+'</g>')+L.piece('hand','<svg viewBox="0 0 92 92" aria-hidden="true"><rect width="92" height="92" fill="transparent" stroke="none"/></svg>',[h[0],h[1]-46,92,92],{tap:'The hand',also:'disabled'})},
  states:Object.fromEntries(Object.keys(statePose).map(k=>[k,(L,s)=>setState(L,s,k)])),
  moves:{bend:{from:'straight',to:'bent',ms:2600,play:(L,s)=>motion(L,s,'straight','bent',2600)},stretch:{from:'bent',to:'straight',ms:2600,play:(L,s)=>motion(L,s,'bent','straight',2600)},alone:{from:'straight',to:'stuck',ms:10800,play:(L,s)=>motion(L,s,'straight','stuck',10800,true)}},
  cover:s=>svg(artwork({...s,teams:false,load:'none'}).replaceAll(p,p+'cover-'))
 });
})();
