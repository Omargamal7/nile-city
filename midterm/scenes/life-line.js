// Human growth: the same face, hair curl and clothing motif persist through five ages.
// Artwork only; lesson text, answers and navigation belong to the lesson engine.
;(()=>{
 const P='life-line-', U=x=>`url(#${P+x})`;
 const names=['Infancy','Childhood','Youth','Adulthood','Old age'];
 const C=(x,y,r,f,e='')=>`<circle cx="${x}" cy="${y}" r="${r}" fill="${f}" ${e}/>`;
 const E=(x,y,rx,ry,f,e='')=>`<ellipse cx="${x}" cy="${y}" rx="${rx}" ry="${ry}" fill="${f}" ${e}/>`;
 const R=(x,y,w,h,f,e='')=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${f}" ${e}/>`;
 const D=(d,f,e='')=>`<path d="${d}" fill="${f}" ${e}/>`;
 const S=(d,c,w=3)=>D(d,'none',`stroke="${c}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"`);
 const G=(id,b)=>`<g data-life="${id}" style="transform-origin:0 0;transform-box:view-box;opacity:0">${b}</g>`;
 const T=(x,y,b)=>`<g transform="translate(${x} ${y})">${b}</g>`;
 const grad=(id,a,b)=>`<linearGradient id="${P+id}" x1="0" y1="0" x2="1" y2="1"><stop stop-color="${a}"/><stop offset="1" stop-color="${b}"/></linearGradient>`;
 const defs=()=>`<defs>${grad('sky','#e4f3e9','#8bbab6')}${grad('ground','#c5d8c0','#769c94')}${grad('skin','#f4c59c','#bb7958')}${grad('shirt','#55bcb0','#176c74')}${grad('cloth','#617d9c','#30455f')}${grad('hair','#50392d','#241e24')}${grad('silver','#e8e3d6','#969a99')}${grad('gold','#ffda8e','#c98c47')}${grad('leaf','#a3d16e','#377b55')}<radialGradient id="${P}shade"><stop stop-color="#254b50" stop-opacity=".34"/><stop offset="1" stop-color="#254b50" stop-opacity="0"/></radialGradient></defs>`;
 const shadow=(w=40)=>E(0,0,w,8,U('shade'));
 function face(age){
  const old=age===4,baby=age===0,hair=U(old?'silver':'hair'),r=baby?21:19;
  return E(-r+1,0,5,7,U('skin'))+E(r-1,0,5,7,U('skin'))+E(0,0,r,r+3,U('skin'))+
   D(baby?'M-16 -12 Q-16 -26 1 -22 Q12 -26 14 -14 Q3 -19 -2 -13 Q-8 -17 -16 -12Z':'M-19 0 Q-26 -25 -8 -25 Q5 -31 19 -19 Q24 -13 17 -4 L13 -14 Q4 -10 -2 -19 Q-8 -10 -17 -13Z',hair)+
   S('M-5 -21 Q2 -29 7 -22 Q11 -17 4 -16',old?'#aaa9a4':'#654735',2.3)+
   S('M-12 -5 Q-8 -8 -4 -5 M4 -5 Q8 -8 12 -5',old?'#79736b':'#5c4036',1.8)+
   C(-8,0,2.2,'#283b3b')+C(8,0,2.2,'#283b3b')+C(-8.6,-.7,.65,'#fff')+C(7.4,-.7,.65,'#fff')+
   S('M0 0 L-2 6 L1 7','#a86f55',1.2)+S('M-5 12 Q0 16 6 11','#864f43',1.6)+
   (old?S('M-14 5l3 2 M14 5l-3 2 M-9 18q9 3 18 0','#a77e68',1):'');
 }
 const motif=(y)=>D(`M-5 ${y} l5 -4 5 4 -5 5Z`,'#f5cd78');
 function person(a,pose=0,rig=false){
  if(a===0)return shadow(36)+T(0,-35,D('M-27 2 Q-29 -20 -12 -25 Q9 -31 25 -10 Q36 8 17 26 Q-3 37 -22 22Z',U('shirt'))+S('M-22 8 Q0 25 23 8 M-14 21 Q2 27 16 20','#b1e1cf',3)+motif(15)+T(-5,-20,face(0)));
  const h=[0,123,159,177,163][a],head=-h+24,shoulder=head+23,hip=-Math.round(h*.38),w=[0,15,22,25,22][a],old=a===4;
  const dx=pose?11:0,leg=old?10:13;
  const back=a===1?D(`M-${w} ${shoulder+2} Q-${w+17} ${shoulder-2} -${w+17} ${shoulder+17} L-${w+14} ${hip} Q-${w+7} ${hip+5} -${w} ${hip-2}Z`,U('gold')):'';
  const stick=old?S(`M${w+20} ${hip-10} Q${w+32} ${hip-17} ${w+32} ${hip-5} L${w+25} -3`,'#775943',5):'';
  const limb=(side)=>{const x=side*leg, anchor=side*9;return `<g ${rig?`data-life-limb="${side}" style="transform-origin:${anchor}px ${hip}px;transform-box:view-box"`:''}>`+S(`M${anchor} ${hip} L${x} -24 L${x} -6`,U('cloth'),a===1?12:17)+E(x+2,-4,12,5,'#344854')+'</g>'};
  return shadow(32)+back+limb(-1)+limb(1)+
   S(`M-${w-2} ${shoulder+7} L-${w+9} ${shoulder+30} L-${w+10+dx} ${hip-2} M${w-2} ${shoulder+7} L${w+8} ${shoulder+31} L${w+13-dx} ${hip-5}`,U('skin'),a===1?9:12)+stick+
   D(`M-${w} ${shoulder+3} Q0 ${shoulder-8} ${w} ${shoulder+3} L${w-2} ${hip} Q0 ${hip+7} -${w+1} ${hip}Z`,U('shirt'))+
   S(`M-${w-4} ${shoulder+10} L-${w-6} ${hip-5}`,'#90d3c5',2)+motif(shoulder+14)+
   (a===1?S(`M-12 ${shoulder+1} L-12 ${hip-4}`,'#d69e53',3):'')+
   T(old?3:0,head,face(a));
 }
 function mother(){return shadow(36)+S('M-11 -72 L-15 -7 M11 -72 L15 -7',U('cloth'),18)+E(-15,-5,13,5,'#354c54')+E(17,-5,13,5,'#354c54')+D('M-28 -138 Q0 -151 28 -138 L36 -58 Q0 -46 -34 -58Z',U('gold'))+T(0,-163,face(3))+D('M-22 -168 Q-26 -192 0 -191 Q27 -191 24 -165 L28 -148 L18 -150 L16 -172 Q-2 -158 -18 -173 L-21 -148 L-29 -148Z',U('hair'))+S('M-20 -131 Q-32 -107 -4 -94 M21 -132 Q32 -109 7 -93',U('skin'),12);}
 const plant=(big)=>shadow(20)+R(-18,-16,36,16,U('gold'),'rx="4"')+S(`M0 -15 V-${big?63:38}`,'#387c56',4)+D(big?'M0 -40 Q-30 -64 -31 -40 Q-18 -24 0 -37 M0 -48 Q30 -76 32 -51 Q21 -33 0 -45 M0 -59 Q-7 -88 9 -78 Q21 -65 0 -59':'M0 -25 Q-22 -44 -24 -30 Q-15 -18 0 -25 M0 -30 Q21 -51 23 -35 Q15 -23 0 -30',U('leaf'));
 const cat=(big)=>shadow(27)+E(-5,-17,big?25:19,big?18:13,U('gold'))+S('M-24 -19 Q-43 -34 -33 -43','#b68146',5)+E(17,-30,big?16:13,big?16:13,U('gold'))+D('M4 -38 L5 -57 L16 -44 M23 -44 L33 -55 L32 -34',U('gold'))+C(13,-31,2,'#33494a')+C(24,-31,2,'#33494a')+S('M17 -25q3 4 6 0','#764f3b',1.5)+S('M-13 -10v9 M12 -10v9','#a66f3e',5);
 const text=(x,y,s,size=15)=>`<text x="${x}" y="${y}" text-anchor="middle" font-family="system-ui,sans-serif" font-weight="650" font-size="${size}" fill="#264e52" stroke="none">${s}</text>`;
 const arrow=(x,y)=>D(`M${x-8} ${y-5}l9 5-9 5Z`,'#528481');
 const xs=[58,169,280,391,502];
 // Labels are staggered below the rail; 20 SVG units = 12 CSS px on the 336px phone stage.
 const labelSize=20, labelY=i=>i%2?22:0;
 const lanes=[['plant',84,.7,.85],['cat',173,.68,1],['kid',279,.55,.64]];
 const rail=(y)=>S(`M26 ${y} H534`,'#528481',3)+arrow(534,y)+xs.map(x=>C(x,y,4,'#f4e9cc','stroke="#528481" stroke-width="1.5"')).join('');
 const school=R(-58,-100,116,100,'#d4b28a','rx="4"')+D('M-68 -100 L0 -143 L68 -100Z','#a56f58')+R(-14,-58,28,58,'#537a7d','rx="4"')+[-40,40].map(x=>R(x-11,-78,22,25,'#a9d0cb','rx="3"')).join('');
 const ids=['rail','labels','newrail','rows','school','mother','newbaby','plant0','plant1','cat0','cat1','kid0','kid1',...Array.from({length:5},(_,i)=>'a'+i)];
 function art(s){return defs()+R(0,0,560,300,U('sky'))+D('M0 225 Q150 207 285 225 T560 219 V300 H0Z',U('ground'))+R(9,9,542,282,'none','rx="15" stroke="#f3faf0" stroke-opacity=".75"')+
  G('rail',rail(0))+G('labels',xs.map((x,i)=>text(x,labelY(i),names[i],labelSize)).join(''))+
  G('newrail',S('M391 0 V4 Q391 10 400 10 H441 Q451 10 451 20 V88 Q451 112 475 112 H532','#528481',3)+arrow(532,112)+C(485,112,4,'#f4e9cc'))+
  G('rows',[0,89,195].map(y=>S(`M75 ${y} H485`,'#528481',2)+arrow(485,y)).join(''))+
  G('school',school)+G('mother',mother())+G('newbaby',person(0))+
  G('plant0',plant(false))+G('plant1',plant(true))+G('cat0',cat(false))+G('cat1',cat(true))+G('kid0',person(0))+G('kid1',person(1))+
  names.map((_,i)=>G('a'+i,person(i,0,i===1))).join('')+
  names.map((n,i)=>G('tag'+i,text(0,0,n,19))).join('');}
 ids.push(...names.map((_,i)=>'tag'+i));
 const rnd=x=>Math.round(x*10000)/10000;
 const v=(x=0,y=0,z=1,o=1,r=0)=>({transform:`translate(${rnd(x)}px,${rnd(y)}px) rotate(${rnd(r)}deg) scale(${rnd(z)})`,opacity:rnd(o)});
 const blank=()=>Object.fromEntries(ids.map(k=>[k,v(0,0,1,0)]));
 const place=(o,k,x,y,z=1,a=1,r=0)=>o[k]=v(x,y,z,a,r);
 function timeline(o,s,y=225,z=.85){place(o,'rail',0,y+9); if(s.words)place(o,'labels',0,y+30);xs.forEach((x,i)=>place(o,'a'+i,x,y,z));return o;}
 function state(s,k){let o=blank(),a=s.stage==='infancy'?0:s.stage==='childhood'?1:s.stage==='youth'?2:s.stage==='adulthood'?3:s.stage==='old age'?4:2;
  if(k==='mixed'){place(o,'a4',102,248,1);place(o,'a1',280,248,1.12);place(o,'a0',458,248,1.35);}
  if(k==='ordered')timeline(o,s);
  if(k==='one'){place(o,'a'+a,280,250,a===0?2:1.22);}
  if(k==='visited'){
   if(a===0){place(o,'mother',280,250,1.08);place(o,'a0',277,171,.97,1,-29);}
   else if(a===1){place(o,'school',393,250,1.15);place(o,'a1',316,250,1.18);}
   else if(s.stage==='later'){[2,3,4].forEach((j,i)=>{let x=138+142*i;place(o,'a'+j,x,247,1.04);if(s.words)place(o,'tag'+j,x,280);});}
   else {place(o,'a'+a,280,250,1.22);}
   if(s.words&&s.stage!=='later')place(o,'tag'+a,280,284);
  }
  if(k==='newline'){timeline(o,s,145,.67);place(o,'newrail',0,154);place(o,'newbaby',485,262,.76);}
  if(k==='three'){place(o,'rows',0,89);place(o,'plant0',102,84,.7);place(o,'plant1',444,84,.85);place(o,'cat0',102,173,.68);place(o,'cat1',444,173,1);place(o,'kid0',102,279,.55);place(o,'kid1',444,279,.64);}
  return o;
 }
 const node=(L,k)=>L.one(`[data-life="${k}"]`);
 function setState(L,s,k){for(const [id,props] of Object.entries(state(s,k)))Object.assign(node(L,id).style,props);const b=L.one('#baby');b.style.visibility=k==='mixed'?'visible':'hidden';for(const side of [-1,1])L.one(`[data-life-limb="${side}"]`).style.transform='rotate(0deg)';}
 const clamp=x=>Math.min(1,Math.max(0,x));
 const ease=t=>{t=clamp(t);return t*t*(3-2*t)};
 const mix=(a,b,t)=>a+(b-a)*t;
 function morph(a,b,t){const nums=x=>x.transform.match(/-?\d+(?:\.\d+)?/g).map(Number),A=nums(a),B=nums(b);return v(mix(A[0],B[0],t),mix(A[1],B[1],t),mix(A[3],B[3],t),mix(a.opacity,b.opacity,t),mix(A[2],B[2],t));}
 function offset(t){let lo=0,hi=1;for(let i=0;i<24;i++){let q=(lo+hi)/2,w=1-q,x=3*w*w*q*.4+3*w*q*q*.3+q*q*q;if(x<t)lo=q;else hi=q}let q=(lo+hi)/2;return t===0?0:t===1?1:3*(1-q)*q*q+q*q*q;}
 function motion(L,s,name,from,to,ms){const A=state(s,from),B=state(s,to),frames=Object.fromEntries(ids.map(k=>[k,[]]));
  for(let i=0;i<=100;i++){let t=i/100,o=blank();
   if(name==='order'){
    // The three scrambled portraits slide to their own positions; the remaining ages are revealed as the same person moves along the rail.
    const q=ease(t/.34);o.rail=morph(A.rail,B.rail,q);[0,1,4].forEach(j=>{const x=morph(A['a'+j],B['a'+j],q);const n=x.transform.match(/-?\d+(?:\.\d+)?/g).map(Number);place(o,'a'+j,n[0],n[1]-(j===0?76:j===4?0:33)*Math.sin(q*Math.PI),n[3],1);});
    for(const j of [2,3]){let p=ease((t-(j===2?.36:.55))/.19);place(o,'a'+j,mix(xs[j-1],xs[j],p),225,mix(.70,.85,p),p);}
    if(s.words)place(o,'labels',0,255,1,ease((t-.75)/.17));
   }else if(name==='visit'){
    let a=s.stage==='infancy'?0:s.stage==='childhood'?1:s.stage==='youth'?2:s.stage==='adulthood'?3:s.stage==='old age'?4:2;
    if(a===0){let q=ease((t-.12)/.60);place(o,'mother',280,250,1.08,ease(t/.28));place(o,'a0',mix(280,277,q),mix(250,171,q),mix(2,.97,q),1,-29*q);}
    else if(a===1){let q=ease((t-.15)/.66);place(o,'school',393,250,1.15,ease(t/.3));place(o,'a1',mix(280,316,q),250-Math.abs(Math.sin(q*Math.PI*6))*5,1.22-.04*q,1,Math.sin(q*Math.PI*6)*2);}
    else if(s.stage==='later'){
     // Sequential fades with a dead band: two centre tags (or figures) never share the same space.
     if(t<.70){let p=clamp((t-.04)/.58)*2,j=Math.min(3,Math.floor(p)+2),f=p-Math.floor(p);
      if(p===2){place(o,'a4',280,250,1.22);if(s.words)place(o,'tag4',280,284);}
      else {let a0=1-ease((f-.28)/.16),a1=ease((f-.56)/.16);place(o,'a'+j,280,250,1.22,a0);place(o,'a'+(j+1),280,250,1.22,a1);if(s.words){place(o,'tag'+j,280,284,1,a0*ease(t/.08));place(o,'tag'+(j+1),280,284,1,a1);}}
     }else{let q=ease((t-.70)/.14),show=ease((t-.84)/.12);[2,3,4].forEach((j,i)=>{let x=138+142*i,px=j===4?mix(280,x,q):x,y=j===4?mix(250,247,q):247,z=j===4?mix(1.22,1.04,q):1.04;place(o,'a'+j,px,y,z,j===4?1:show);if(s.words)place(o,'tag'+j,px,j===4?mix(284,280,q):280,1,j===4?1:show);});}
    }
    else place(o,'a'+a,280,250,1.22,1,Math.sin(t*Math.PI*2)*2);
    if(s.words&&s.stage!=='later')place(o,'tag'+a,280,284,1,ease((t-.75)/.18));
   }else if(name==='next'){
    let q=ease(t/.32);for(let k of ['rail','labels',...names.map((_,j)=>'a'+j)])o[k]=morph(A[k],B[k],q);
    let p=ease((t-.33)/.42);place(o,'newrail',0,154,1,p);place(o,'newbaby',485,262,mix(.58,.76,p),ease((t-.50)/.26));
   }else{
    let q=ease(t/.28);for(let k of ['rail','labels',...names.map((_,j)=>'a'+j)]){o[k]={...A[k],opacity:A[k].opacity*(1-q)};}
    let appear=ease((t-.28)/.12);place(o,'rows',0,89,1,appear);for(let [k,y,z0,z1] of lanes){let p=ease((t-.30)/.58);place(o,k+'0',102,y,z0,appear);place(o,k+'1',mix(102,444,p),y,mix(z0*.45,z1,p),appear*ease((p-.25)/.22));}
   }
   if(i===0)o=A;if(i===100)o=B;
   for(const id of ids)frames[id].push({...o[id],offset:offset(t)});
  }
  const out=ids.map(k=>[node(L,k),frames[k],0,ms]);if(name==='visit'&&s.stage==='childhood'){for(const side of [-1,1]){let f=[];for(let i=0;i<=60;i++){let t=i/60,p=clamp((t-.15)/.66),a=side*22*Math.sin(p*Math.PI*6)*Math.sin(Math.PI*p);f.push({transform:`rotate(${a}deg)`,offset:offset(t)});}out.push([L.one(`[data-life-limb="${side}"]`),f,0,ms]);}}return out;
 }
 const moves={order:['mixed','ordered',5200],visit:['one','visited',3200],next:['ordered','newline',3800],others:['ordered','three',3800]};
 const svg=b=>`<svg viewBox="0 0 560 300" aria-hidden="true">${b}</svg>`;
 scene('life-line',{set:{stage:'infancy',words:true},things:['baby'],draw:(L,s)=>L.full(art(s))+L.piece('baby','<svg viewBox="0 0 100 100" aria-hidden="true"><rect width="100" height="100" fill="transparent" stroke="none"/></svg>',[458,136,104,116],{tap:'The baby',also:'disabled'}),states:Object.fromEntries(['mixed','ordered','one','visited','newline','three'].map(k=>[k,(L,s)=>setState(L,s,k)])),moves:Object.fromEntries(Object.entries(moves).map(([k,[from,to,ms]])=>[k,{from,to,ms,play:(L,s)=>motion(L,s,k,from,to,ms)}])),cover:s=>svg(defs()+R(0,0,560,300,U('sky'))+[[4,102,1],[1,280,1.12],[0,458,1.35]].map(([i,x,z])=>T(x,248,`<g transform="scale(${z})">${person(i)}</g>`)).join('')).replaceAll(P,P+'cover-')});
})();
