// Side/front schematic: each vertebra is a rigid solid; only the joints change angle.
;(()=>{
 const P='backbone-',U=k=>`url(#${P+k})`,N=x=>+x.toFixed(3),D=Math.PI/180;
 const G=(id,a)=>`<g data-bb="${id}" style="transform-box:view-box;transform-origin:0 0">${a}</g>`,path=(d,f,e='')=>`<path d="${d}" fill="${f}" ${e}/>`,rect=(x,y,w,h,f,e='')=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${f}" ${e}/>`,ell=(x,y,rx,ry,f,e='')=>`<ellipse cx="${x}" cy="${y}" rx="${rx}" ry="${ry}" fill="${f}" ${e}/>`;
 const grad=(k,a,b)=>`<linearGradient id="${P+k}" x2=".2" y2="1"><stop stop-color="${a}"/><stop offset="1" stop-color="${b}"/></linearGradient>`;
 const bg=()=>`<defs>${grad('bg','#294a58','#142533')}${grad('bone','#fff4d6','#c1a17e')}${grad('shirt','#87d8cc','#317a88')}${grad('skin','#f3c6a0','#c78973')}${grad('shorts','#547c99','#263c55')}${grad('shoe','#f2e5c9','#b89d7d')}</defs>`+rect(0,0,560,300,U('bg'))+rect(12,10,536,280,'none','rx="15" stroke="#73929b" opacity=".55"')+path('M28 278H532','none','stroke="#789ca4" opacity=".5"');
 const tr=(x,y,a=0)=>`translate(${N(x)}px,${N(y)}px) rotate(${N(a)}deg)`;
 const count=10,LEN=12,base=[250,182];
 // A forward kinematic chain with fixed separation. No scale or deformation is applied to a vertebra.
 function chain(bend){let q=[...base],out=[];for(let i=0;i<count;i++){let a=bend*(i+1)/count,dx=Math.sin(a*D)*LEN,dy=-Math.cos(a*D)*LEN;out.push({x:q[0]+dx/2,y:q[1]+dy/2,a});q=[q[0]+dx,q[1]+dy]}return {bones:out,top:q,a:bend}}
 const vertebra=()=>path('M-9 -4 Q-11 -1 -8 3 L-5 5 L5 5 L9 3 Q11 -1 9 -4 L5 -5 L-5 -5Z',U('bone'),'stroke="#9b8068" stroke-width=".8"')+path('M-7 -2H7','none','stroke="#fff4db" stroke-width="1" opacity=".8"');
 const long=()=>path('M-10 0 Q-13 -4 -9 -8 L-6 -114 Q-11 -122 -5 -124 H5 Q11 -122 6 -114 L9 -8 Q13 -4 10 0Z',U('bone'),'stroke="#9b8068" stroke-width="1.3"');
 const shoe=(x,y)=>path(`M${x-13} ${y-12}L${x+9} ${y-12} Q${x+19} ${y-4} ${x+34} ${y-3} L${x+37} ${y+5} Q${x+10} ${y+9} ${x-15} ${y+5}Z`,U('shoe'),'stroke="#947e69" stroke-width="1.5"');
 const headSide=()=>ell(10,-19,19,24,U('skin'),'stroke="#9a7266" stroke-width="1.2"')+path('M-5 -32 Q4 -49 25 -37 L29 -27 Q16 -34 -4 -25Z','#394a54')+path('M27 -23l7 7 -7 3','none','stroke="#9a7266" stroke-width="2" stroke-linecap="round"')+ell(23,-21,2,2,'#293e4a');
 const headFront=()=>ell(0,-19,19,24,U('skin'),'stroke="#9a7266" stroke-width="1.2"')+path('M-17 -32Q0 -48 17 -32L18 -25Q0 -33 -18 -25Z','#394a54')+ell(-7,-21,2,2,'#293e4a')+ell(7,-21,2,2,'#293e4a');
 const line=(d,w,f)=>path(d,'none',`stroke="${f}" stroke-width="${w}" stroke-linejoin="round" stroke-linecap="round"`);
 function art(){return bg()+G('legsSide',line('M257 179L265 220L270 263',23,U('shorts'))+line('M259 226L270 264',14,U('skin'))+shoe(270,266))+G('legsFront',line('M234 179L225 220L222 263 M266 179L275 220L278 263',20,U('shorts'))+line('M225 230L222 263 M275 230L278 263',13,U('skin'))+shoe(215,266)+shoe(270,266))+G('shirt',path('M0 0L1 1',U('shirt'),'stroke="none"'))+G('headSide',headSide())+G('headFront',headFront())+G('arm',line('M0 0L1 1',13,U('skin')))+G('park',rect(417,45,89,152,'#122330','rx="10" stroke="#9baeb5" stroke-dasharray="5 4" opacity=".85"'))+G('long',long())+G('longPark',long())+Array.from({length:count},(_,i)=>G('v'+i,vertebra())).join('')+G('lace',line('M278 260q-15 -14 -21 -6q-2 9 17 7q12 -13 19 -5q6 9 -13 5',2.4,'#eee7cd'))+G('laceTied',line('M278 260q-13 -11 -11 -2q2 6 11 2q13 -11 11 -2q-2 6 -11 2l-5 6m5 -6l6 6',2.4,'#eee7cd'))}
 const ids=['legsSide','legsFront','shirt','headSide','headFront','arm','long','longPark','park',...Array.from({length:count},(_,i)=>'v'+i),'lace','laceTied','tap'];
 const clamp=x=>Math.max(0,Math.min(1,x)),lerp=(a,b,t)=>a+(b-a)*t;
 function config(k){return k==='stiff'?{bend:0,front:0,seg:0,park:0,show:1,tie:0,laced:0}:k==='bent'?{bend:66,front:0,seg:1,park:1,show:1,tie:0,laced:0}:k==='upright'?{bend:0,front:0,seg:1,park:0,show:0,tie:0,laced:0}:{bend:110,front:0,seg:1,park:0,show:1,tie:1,laced:1}}
 function pose(o){let {bend,front,seg,park,show,tie,laced}=o,c=chain(bend),p=Object.fromEntries(ids.map(id=>[id,{opacity:0,transform:tr(0,0)}]));let put=(id,opacity,transform=tr(0,0))=>p[id]={opacity,transform};let top=c.top,dx=Math.cos(bend*D),dy=Math.sin(bend*D),shoulder=[top[0]+18*dx,top[1]+18*dy],hip=[base[0]+19,base[1]],q=c.bones.map(b=>[b.x,b.y]);
  // Shirt follows the articulated centerline, not a stretching bone.
  let edge=sign=>[base,...q,top].map((v,i)=>{let a=bend*i/(q.length+1)*D,w=18+8*front;return [v[0]+sign*w*Math.cos(a),v[1]+sign*w*Math.sin(a)]});let points=[...edge(-1),...edge(1).reverse()];let shirtD='M'+points.map(v=>v.map(N).join(' ')).join('L')+'Z';
  put('legsSide',1-front);put('legsFront',front);put('shirt',1);p.shirt.d=`path("${shirtD}")`;put('headSide',1-front,tr(top[0],top[1],bend));put('headFront',front,tr(top[0],top[1],bend));
  let restElbow=[shoulder[0]+21,shoulder[1]+38],restHand=[restElbow[0]+5-10*front,restElbow[1]+31],laceHand=[278,260],laceElbow=[(shoulder[0]+laceHand[0])/2+25,(shoulder[1]+laceHand[1])/2],elbow=restElbow.map((x,i)=>lerp(x,laceElbow[i],tie)),hand=restHand.map((x,i)=>lerp(x,laceHand[i],tie));put('arm',1);p.arm.d=`path("M${N(shoulder[0])} ${N(shoulder[1])}L${N(elbow[0])} ${N(elbow[1])}L${N(hand[0])} ${N(hand[1])}")`;
  put('long',park?1:(1-seg)*show,tr(lerp(base[0],462,park),lerp(base[1],177,park)));put('longPark',0);put('park',park);for(let i=0;i<count;i++){let b=c.bones[i];put('v'+i,seg*show,tr(b.x,b.y,b.a))}put('lace',1-laced);put('laceTied',laced);put('tap',1);p.tap.transform='translate(0%,0%)';return p;
 }
 // Apply CSS path data to the actual path, while the group handles opacity/transform.
 const node=(L,id)=>id==='tap'?L.one('#bone'):L.one(`[data-bb="${id}"]`);
 const target=(L,id)=>['shirt','arm'].includes(id)?node(L,id).querySelector('path'):node(L,id);
 function state(L,k){let p=pose(config(k));for(let id of ids){let {d,...v}=p[id];Object.assign(node(L,id).style,v);if(d)target(L,id).style.d=d}}
 function offset(t){let lo=0,hi=1;for(let i=0;i<22;i++){let q=(lo+hi)/2,v=1-q;if(3*v*v*q*.4+3*v*q*q*.3+q*q*q<t)lo=q;else hi=q}let q=(lo+hi)/2;return t===0?0:t===1?1:3*(1-q)*q*q+q*q*q}
 function interpolate(a,b,t){return Object.fromEntries(Object.keys(a).map(k=>[k,lerp(a[k],b[k],t)]))}
 function animate(L,name,ms){let a=config(name==='swap'?'stiff':'upright'),b=config(name==='swap'?'bent':'tied'),frames=Object.fromEntries(ids.map(id=>[id,[]]));let ds={shirt:[],arm:[]};
  // Replacing the single rigid model precedes four deliberate bend directions. Frontal view is only for lateral bending.
  const keys=name==='swap'?[[0,a],[.12,{...a,seg:1,park:1}],[.20,{...b,bend:0}],[.34,{...b,bend:66}],[.48,{...b,bend:-22}],[.58,{...b,bend:0,front:1}],[.69,{...b,bend:-38,front:1}],[.80,{...b,bend:38,front:1}],[.88,{...b,bend:0,front:0}],[.98,b],[1,b]]:[[0,a],[.10,a],[.82,{...b,laced:0}],[.90,{...b,laced:0}],[.98,b],[1,b]];
  for(let i=0;i<=100;i++){let t=i/100,j=keys.findIndex(k=>k[0]>=t);if(j<1)j=1;let [x,u]=keys[j-1],[y,v]=keys[j];let q=clamp((t-x)/(y-x)),o=interpolate(u,v,q),p=pose(o),off=offset(t);for(let id of ids){let {d,...v}=p[id];frames[id].push({...v,offset:off});if(d)ds[id].push({d,offset:off})}}
  return [...ids.map(id=>[node(L,id),frames[id],0,ms]),...Object.entries(ds).map(([id,f])=>[target(L,id),f,0,ms])];
 }
 const button='<svg viewBox="0 0 92 92" aria-hidden="true"><rect width="92" height="92" fill="transparent" stroke="none"/></svg>';
 scene('backbone',{set:{},things:['bone'],draw:L=>L.full('<g stroke="none">'+art()+'</g>')+L.piece('bone',button,[250,72,92,92],{tap:'The long bone',also:'disabled'}),states:Object.fromEntries(['stiff','bent','upright','tied'].map(k=>[k,L=>state(L,k)])),moves:{swap:{from:'stiff',to:'bent',ms:10400,play:L=>animate(L,'swap',10400)},tie:{from:'upright',to:'tied',ms:2800,play:L=>animate(L,'tie',2800)}},cover:()=>`<svg viewBox="0 0 560 300" aria-hidden="true"><g stroke="none">${bg()}${rect(229,60,43,123,U('shirt'),'rx="20"')}${`<g transform="translate(250 60)">${headSide()}</g>`}${Array.from({length:count},(_,i)=>`<g transform="translate(250 ${176-i*LEN})">${vertebra()}</g>`).join('')}${shoe(270,266)}${line('M255 183L270 263',16,U('shorts'))}</g></svg>`});
})();
