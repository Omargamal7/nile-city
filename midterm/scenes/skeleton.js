// Schematic frontal anatomy. The organs stay fixed behind their protective bones.
;(()=>{
 const P='skeleton-', U=k=>`url(#${P+k})`, N=x=>+x.toFixed(3), T=(x=0,y=0,z=1)=>`translate(${N(x)}px,${N(y)}px) scale(${N(z)})`;
 const path=(d,f,e='')=>`<path d="${d}" fill="${f}" ${e}/>`, ellipse=(x,y,rx,ry,f,e='')=>`<ellipse cx="${x}" cy="${y}" rx="${rx}" ry="${ry}" fill="${f}" ${e}/>`, G=(id,a)=>`<g data-sk="${id}" style="transform-box:view-box;transform-origin:0 0">${a}</g>`;
 const grad=(k,a,b)=>`<linearGradient id="${P+k}" x2=".25" y2="1"><stop stop-color="${a}"/><stop offset="1" stop-color="${b}"/></linearGradient>`;
 const defs=()=>`<defs>${grad('bg','#294a58','#142533')}${grad('bone','#fff4d6','#c1a17e')}${grad('brain','#f2b1a9','#b96978')}${grad('lung','#e8b1aa','#ac5c69')}${grad('heart','#ef8b7d','#a33c54')}${grad('wood','#f2d8a2','#a88050')}${grad('skin','#a5d9d5','#5b879a')}</defs>`;
 const bg=()=>defs()+`<rect width="560" height="300" fill="${U('bg')}"/><rect x="12" y="10" width="536" height="280" rx="15" fill="none" stroke="#73929b" opacity=".55"/><path d="M28 280H532" stroke="#75979d" opacity=".35"/>`;
 const outline=()=>path('M280 19 C253 19 240 36 242 59 Q242 78 260 85 L260 95 Q230 99 222 121 L194 186 Q190 196 199 200 Q207 201 211 190 L244 139 L248 184 L237 268 Q236 278 248 278 L261 275 L280 198 L299 275 L312 278 Q324 278 323 268 L312 184 L316 139 L349 190 Q353 201 361 200 Q370 196 366 186 L338 121 Q330 99 300 95 L300 85 Q318 78 318 59 C320 36 307 19 280 19Z',U('skin'),'opacity=".24" stroke="#b1d2d0" stroke-width="1.6"');
 const brain=()=>path('M280 29 C267 20 253 32 253 44 Q244 54 255 64 Q252 76 266 77 Q274 81 280 73 Q286 81 294 77 Q308 76 305 64 Q316 54 307 44 C307 32 293 20 280 29Z',U('brain'),'stroke="#f8c5b6" stroke-width="1.2"')+path('M280 29V73 M262 38Q274 39 269 51T273 64 M298 38Q286 39 291 51T287 64 M254 52Q263 47 267 57 M306 52Q297 47 293 57','none','stroke="#995b69" stroke-width="1.8" stroke-linecap="round"');
 const lungs=()=>path('M274 112 Q254 103 246 120 Q233 142 239 159 Q249 169 272 157 L274 130Z',U('lung'),'stroke="#f1c0af"')+path('M286 112 Q306 103 314 120 Q327 142 321 159 Q311 169 288 157 L286 130Z',U('lung'),'stroke="#f1c0af"')+path('M280 102V125M280 119L256 138M280 119L304 138','none','stroke="#efd1b9" stroke-width="3.5" stroke-linecap="round"');
 const heart=()=>path('M283 133 C270 122 261 138 270 150 Q278 161 290 166 Q304 151 302 139 C300 130 290 129 283 133Z',U('heart'),'stroke="#f6b3a1" stroke-width="1.4"');
 const skull=()=>path('M280 21 C253 20 242 38 244 58 Q244 73 255 80 L260 87 L300 87 L305 80 Q316 73 316 58 C318 38 307 20 280 21Z',U('bone'),'fill-opacity=".86" stroke="#e9d8b6" stroke-width="2"')+ellipse(266,61,9,7,'#334754')+ellipse(294,61,9,7,'#334754')+path('M280 64l-4 8h8Z','#715d52')+path('M263 80H297M270 80v6M280 80v7M290 80v6','none','stroke="#8d7766" stroke-width="1.4"');
 const ribs=()=>{let a='';for(let i=0;i<7;i++){let y=108+i*7,w=[28,35,39,41,40,36,30][i];a+=path(`M280 ${y} C${280-w*.55} ${y-8} ${280-w} ${y-4} ${280-w} ${y+4} Q${280-w+2} ${y+12} 280 ${y+9} Q${280+w-2} ${y+12} ${280+w} ${y+4} C${280+w} ${y-4} ${280+w*.55} ${y-8} 280 ${y}`,'none','stroke="#8d7967" stroke-width="5.5" stroke-linecap="round"')+path(`M280 ${y} C${280-w*.55} ${y-8} ${280-w} ${y-4} ${280-w} ${y+4} Q${280-w+2} ${y+12} 280 ${y+9} Q${280+w-2} ${y+12} ${280+w} ${y+4} C${280+w} ${y-4} ${280+w*.55} ${y-8} 280 ${y}`,'none',`stroke="${U('bone')}" stroke-width="3.7" stroke-linecap="round"`)}return a+path('M280 106V158','none',`stroke="${U('bone')}" stroke-width="6" stroke-linecap="round"`)};
 const spine=()=>Array.from({length:12},(_,i)=>`<rect x="274" y="${91+i*7}" width="12" height="5.6" rx="2" fill="${U('bone')}" stroke="#8d7967" stroke-width=".6"/>`).join('');
 const bone=(a,b,w=6)=>{let [x,y]=a,[xx,yy]=b;return path(`M${x} ${y}L${xx} ${yy}`,'none',`stroke="#8d7967" stroke-width="${w+2}" stroke-linecap="round"`)+path(`M${x} ${y}L${xx} ${yy}`,'none',`stroke="${U('bone')}" stroke-width="${w}" stroke-linecap="round"`)+ellipse(x,y,w*.68,w*.62,U('bone'))+ellipse(xx,yy,w*.68,w*.62,U('bone'))};
 const arms=()=>bone([260,101],[234,113],5)+bone([300,101],[326,113],5)+bone([234,113],[219,155],7)+bone([219,155],[200,188],5)+bone([326,113],[341,155],7)+bone([341,155],[360,188],5);
 const legs=()=>path('M253 166Q280 177 307 166L301 190Q280 199 259 190Z',U('bone'),'stroke="#8d7967" stroke-width="1.5"')+bone([263,189],[253,228],9)+bone([253,228],[247,268],7)+bone([297,189],[307,228],9)+bone([307,228],[313,268],7);
 const ball=()=>ellipse(0,0,17,17,'#f9efd8','stroke="#a18b77" stroke-width="1.4"')+path('M0 -7L7 -2L4 6L-4 6L-7 -2Z M0 -7L0 -16M7 -2L15 -5M4 6L9 14M-4 6L-9 14M-7 -2L-15 -5','none','stroke="#263b4a" stroke-width="2" stroke-linejoin="round"');
 const beam=(x,y,xx,yy)=>{let d=Math.hypot(xx-x,yy-y),a=(yy-y)/d*4.5,b=(xx-x)/d*4.5;return path(`M${N(x+a)} ${N(y-b)}L${N(xx+a)} ${N(yy-b)}L${N(xx-a)} ${N(yy+b)}L${N(x-a)} ${N(y+b)}Z`,U('wood'),'stroke="#866d50" stroke-width=".6"')};
 const house=()=>[beam(388,252,388,114),beam(498,252,498,114),beam(388,114,443,66),beam(443,66,498,114),beam(388,114,498,114),beam(388,180,498,180),beam(388,252,498,252)].map((x,i)=>G('beam'+i,x)).join('');
 function art(s){return bg()+G('body',G('outline',outline())+G('brain',brain())+G('spine',spine())+G('lungs',lungs())+G('heart',heart())+G('skull',skull())+G('ribs',ribs())+G('arms',arms())+G('legs',legs())+G('impact',ellipse(313,139,17,27,'none','stroke="#ffd78b" stroke-width="4"')))+G('ball',ball())+house()}
 const ids=['body','outline','brain','spine','lungs','heart','skull','ribs','arms','legs','impact','ball',...Array.from({length:7},(_,i)=>'beam'+i),'tapSkull','tapRibs'];
 const boneIds=['skull','ribs','spine','arms','legs'];
 const parked={skull:T(-156,15),ribs:T(152,3),spine:T(-130,10),arms:T(0,-24),legs:T(0,0)};
 const hit=(s)=>s.ball==='head'?{x:334,y:52}:{x:338,y:139};
 function pose(s,k){let p=Object.fromEntries(ids.map(id=>[id,{opacity:0,transform:T()}]));let put=(id,o=1,transform=T())=>p[id]={opacity:o,transform};
  put('body',1,k==='breath'?T(-165,-102,1.6):k==='building'?T(-130,4,.96):['outline','skull'].includes(k)?'translate(280px,190px) rotate(-6deg) translate(-280px,-190px)':T());
  if(k!=='parts'){for(let id of ['outline','brain','lungs','heart'])put(id);}
  if(k==='outline'&&s.ball==='none')put('skull',1,parked.skull);
  if(k==='skull'){put('skull');put('ribs',1,parked.ribs)}
  if(['standing','breath','building','shielded'].includes(k))for(let id of boneIds)put(id);
  if(k==='parts')for(let id of boneIds)put(id,1,parked[id]);
  if(k==='building')for(let i=0;i<7;i++)put('beam'+i);
  if(s.ball!=='none')put('ball',1,k==='outline'?T(472,hit(s).y):T(524,262));
  if(k==='shielded'){put('impact',1,s.ball==='head'?T(-11,-89):T());if(s.ball!=='none')put('ball',1,T(473,205))}
  put('tapSkull',1);put('tapRibs',1); // The invisible hit targets track their corresponding visible bones.
  p.tapSkull.transform='translate(0%,0%)';p.tapRibs.transform=k==='standing'?'translate(-165.22%,0%)':'translate(0%,0%)';
  return p;
 }
 const el=(L,id)=>id==='tapSkull'?L.one('#skull'):id==='tapRibs'?L.one('#ribs'):L.one(`[data-sk="${id}"]`);
 function state(L,s,k){for(let [id,v] of Object.entries(pose(s,k)))Object.assign(el(L,id).style,v)}
 const clamp=x=>Math.max(0,Math.min(1,x));
 function easeOffset(t){let lo=0,hi=1;for(let i=0;i<22;i++){let q=(lo+hi)/2,v=1-q;if(3*v*v*q*.4+3*v*q*q*.3+q*q*q<t)lo=q;else hi=q}let q=(lo+hi)/2;return t===0?0:t===1?1:3*(1-q)*q*q+q*q*q}
 const spec={skull:['outline','skull',2200],ribs:['skull','standing',3800],breathe:['standing','breath',3200],join:['parts','standing',3600],frame:['standing','building',3200],shield:['outline','shielded',3400]};
 function motion(L,s,name){let [from,to,ms]=spec[name],a=pose(s,from),b=pose(s,to),frames={};for(let id of ids)frames[id]=[{...a[id],offset:0}];const mark=(id,t,v)=>frames[id].push({...v,offset:easeOffset(t)});const move=(id,start,end)=>{mark(id,start,a[id]);mark(id,end,b[id])};const show=(id,start,end)=>{mark(id,start,a[id]);mark(id,end,b[id])};
  if(name==='skull'){move('skull',.08,.83);show('ribs',.82,.98);if(s.ball!=='none'){mark('ball',.10,a.ball);mark('ball',.35,{opacity:1,transform:T(524,hit(s).y)});mark('ball',.82,b.ball)}}
  if(name==='ribs'){move('ribs',.05,.42);for(let [i,id] of ['spine','arms','legs'].entries()){let start=.43+i*.08;mark(id,start,{opacity:0,transform:parked[id]});mark(id,start+.06,{opacity:1,transform:parked[id]});mark(id,start+.30,b[id])}move('body',.70,.94)}
  if(name==='breathe'){move('body',.04,.34);for(let id of ['ribs','lungs']){mark(id,.34,a[id]);mark(id,.60,{opacity:1,transform:`translate(${id==='ribs'?-14:-11}px,${id==='ribs'?-7:-4}px) scale(${id==='ribs'?1.05:1.04})`});mark(id,.91,b[id])}}
  if(name==='join'){for(let [i,id] of boneIds.entries())move(id,.05+i*.1,.54+i*.09);for(let id of ['outline','brain','lungs','heart'])show(id,.65,.97)}
  if(name==='frame'){move('body',.03,.29);for(let i=0;i<7;i++)show('beam'+i,.30+i*.083,.38+i*.083)}
  if(name==='shield'){move('body',.04,.32);for(let id of boneIds)show(id,.04,.32);if(s.ball!=='none'){let h=hit(s);mark('ball',.34,a.ball);mark('ball',.58,{opacity:1,transform:T(h.x,h.y)});mark('ball',.92,b.ball)}show('impact',.58,.68)}
  for(let id of ids){frames[id].push({...b[id],offset:1});frames[id].sort((x,y)=>x.offset-y.offset)}return ids.map(id=>[el(L,id),frames[id],0,ms]);}
 const svg=(s)=>`<svg viewBox="0 0 560 300" aria-hidden="true"><g stroke="none">${art(s)}</g></svg>`;
 const button='<svg viewBox="0 0 92 92" aria-hidden="true"><rect width="92" height="92" fill="transparent" stroke="none"/></svg>';
 scene('skeleton',{set:{ball:'none'},things:['skull','ribs'],draw:(L,s)=>L.full('<g stroke="none">'+art(s)+'</g>')+L.piece('skull',button,[124,16,92,92],{tap:'The skull',also:'disabled'})+L.piece('ribs',button,[432,91,92,92],{tap:'The ribs',also:'disabled'}),states:Object.fromEntries(['outline','skull','standing','breath','parts','building','shielded'].map(k=>[k,(L,s)=>state(L,s,k)])),moves:Object.fromEntries(Object.entries(spec).map(([k,[from,to,ms]])=>[k,{from,to,ms,play:(L,s)=>motion(L,s,k)}])),cover:s=>`<svg viewBox="0 0 560 300" aria-hidden="true"><g stroke="none">${bg()}${outline()}${brain()}${lungs()}${heart()}${spine()}${skull()}${ribs()}${arms()}${legs()}</g></svg>`});
})();
