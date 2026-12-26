// Distances are scaled with integer arithmetic at the exact decimal precision of the supplied texts.
;(()=>{
const P='jump-line-',K=mathsKit,D={jumps:['6','9'],stop:'',times:0,mark:'',look:'jumpers'};
const R=(x,y,w,h,f,a='')=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="9" fill="${f}" ${a}/>`,G=(id,b)=>`<g data-jl="${id}" style="opacity:0;transform-origin:0 0;transform-box:view-box">${b}</g>`,C=(x,y,r,f,a='')=>`<circle cx="${x}" cy="${y}" r="${r}" fill="${f}" ${a}/>`,esc=x=>String(x).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;');
const line=(x,y,a,b,c,w=2,d='')=>`<path d="M${x} ${y}L${a} ${b}" fill="none" stroke="${c}" stroke-width="${w}" stroke-linecap="round" ${d}/>`;
const txt=(x,y,t,f=23,c='#effbf9',w=160)=>{t=String(t);let z=Math.min(f,w/Math.max(1,t.length*.61));return `<text x="${x}" y="${y}" text-anchor="middle" font-family="ui-monospace,Consolas,monospace" font-size="${z}" font-weight="700" fill="${c}" stroke="none">${esc(t)}</text>`};
const colors=['#71d4c5','#f2bb6d'],dark=['#1d665d','#a76a2e'],x0=55,x1=510,ay=160;
const plain=x=>String(x||'0').replace(/,/g,'').trim(),digits=x=>(plain(x).split('.')[1]||'').length,clamp=t=>Math.min(1,Math.max(0,t)),E=t=>{t=clamp(t);return t*t*(3-2*t)};
function ctx(s){
 let texts=(s.jumps||[]).slice(0,2).map(String),v=[...texts,s.mark,s.stop==='forever'?'':s.stop],p=Math.max(0,...v.map(digits)),n=x=>{let a=plain(x),neg=a[0]==='-';a=a.replace(/^[+-]/,'');let [l,b='']=a.split('.');return (neg?-1n:1n)*BigInt((l||'0')+b.padEnd(p,'0'))},fmt=x=>{let a=x.toString().padStart(p+1,'0'),u=p?a.slice(0,-p)+'.'+a.slice(-p):a;if(p)u=u.replace(/0+$/,'').replace(/\.$/,'');if(v.some(t=>String(t).includes(','))){let [a,b]=u.split('.');u=a.replace(/\B(?=(\d{3})+(?!\d))/g,',')+(b!==undefined?'.'+b:'')}return u};
 let js=texts.map(n),mark=s.mark!==''?n(s.mark):null,forever=s.stop==='forever',stop=s.stop!==''&&!forever?n(s.stop):null;let real=js.map(j=>j<=0n?0n:forever?5n:stop!==null?(stop>0n?stop/j:0n):BigInt(Math.max(0,Math.floor(+s.times||0))));
 // For extraordinarily long skip-count series a dotted continuation conveys that the sequence extends, rather than squeezing labels into unreadable pixels. Grade 5 lesson cases are short.
 let cut=real.some(x=>x>12n),cnt=real.map(c=>Number(c>24n?24n:c));
 // A long series is drawn in an explicitly bounded first window. All visible
 // distances retain a common scale; the skipped distance is never drawn as a
 // short jump. Exact full-series endpoints are revealed separately.
 let unit=js.filter(j=>j>0n).reduce((a,j)=>a===null||j<a?j:a,null)||1n;
 if(cut)cnt=real.map((r,i)=>Number(js[i]>0n?(r<unit*6n/js[i]?r:unit*6n/js[i]):0n));
 let end=js.reduce((m,j,i)=>{let e=j*real[i];return e>m?e:m},0n);
 if(stop!==null&&stop>end)end=stop;if(mark!==null&&mark>end)end=mark;if(!end)end=js.reduce((m,j)=>j*4n>m?j*4n:m,1n);
 let span=cut?unit*8n:end+(forever?js[0]||1n:(end/8n||1n));if(span<=0n)span=1n;
 const pos=x=>x0+(x1-x0)*Number(x*1000000000n/span)/1e9,arcs=js.flatMap((j,i)=>Array.from({length:cnt[i]},(_,k)=>({i,k,a:j*BigInt(k),b:j*BigInt(k+1)})));
 const gcd=(a,b)=>b===0n?a:gcd(b,a%b),meet=js.length===2&&js.every(j=>j>0n)?js[0]/gcd(js[0],js[1])*js[1]:null,shared=meet!==null&&js.every((j,i)=>meet<=j*BigInt(cnt[i]))?meet:null,fullShared=meet!==null&&js.every((j,i)=>meet<=j*real[i])?meet:null;
 return {texts,js,mark,forever,stop,cnt,real,cut,span,end,pos,arcs,shared,fullShared,fmt}
}
const base=(i,n)=>n===1?ay-5:i===0?ay-20:ay+20;
function icon(s,i){let c=colors[i],d=dark[i];if(s.look==='lights')return R(-13,-24,26,38,d,'stroke="#e4f5de" stroke-width="2"')+C(0,-11,8,c,'stroke="#f8ffeb" stroke-width="1.5"')+line(-8,17,8,17,c,3);
 if(s.look==='laps')return C(0,0,13,'#163747','stroke="'+c+'" stroke-width="3"')+`<path d="M-7 0A7 7 0 1 1 4 6l-4 2" fill="none" stroke="${c}" stroke-width="2"/><path d="M0 8l3-7 6 4" fill="${c}"/>`;
 if(s.look==='days')return R(-14,-19,28,32,'#173b4a','stroke="'+c+'" stroke-width="2"')+R(-10,-14,20,7,c)+line(-6,-20,-6,-12,'#e7f5dc',3)+line(6,-20,6,-12,'#e7f5dc',3)+C(0,2,4,c);
 return C(0,-9,10,c,'stroke="#f3f9dd" stroke-width="1.4"')+C(-3,-10,2,'#284b4a')+C(3,-10,2,'#284b4a')+line(-6,0,-11,8,d,5)+line(6,0,11,8,d,5)+line(-3,0,3,0,'#f8efd1',2)
}
function arc(c,a){let x=c.pos(a.a),z=c.pos(a.b),y=base(a.i,c.js.length),h=c.cnt[a.i]>10?12:Math.min(49,Math.max(17,(z-x)*.56)),sg=a.i===1?1:-1;return {x,z,y,h,sg,curve:`M${x} ${y}Q${(x+z)/2} ${y+2*h*sg} ${z} ${y}`}}
function art(s){
 let c=ctx(s),n=c.js.length,two=n===2;
 let a=K.board(P)+R(20,20,520,260,'#102d3d','stroke="#70919d" stroke-width="1.4"')+R(30,75,500,169,'#173b4b','stroke="#4f7581"')+line(x0,ay,x1,ay,'#b0cbd0',3)+`<path d="M520 ${ay}l-13 -7v14Z" fill="#b0cbd0"/>`+txt(two?x0-18:x0,two?ay+5:ay+33,'0',25,'#f5f6e5',50);
 c.texts.forEach((v,i)=>{let x=n===1?280:i===0?151:409;a+=R(x-108,27,216,39,'#193747','stroke="'+colors[i]+'" stroke-width="2"')+txt(x,54,(s.look==='days'?'Every ':s.look==='lights'?'Every ':s.look==='laps'?'Lap ':'Jump ')+v,24,colors[i],202)});
 // Only a labelled reference benchmark is visible initially; all potential landing ticks are hidden.
 if(c.mark!==null&&(!c.cut||c.mark<=c.span*6n/8n)){let x=c.pos(c.mark);a+=line(x,102,x,223,'#e0ebc8',2,'stroke-dasharray="5 5"')+R(x-24,75,48,27,'#e4e7cb')+txt(x,95,s.mark,21,'#244550',43)}
 if(c.mark!==null&&c.cut&&c.mark>c.span*6n/8n)a+=R(392,76,125,27,'#e4e7cb')+txt(454,95,'Mark '+s.mark,22,'#244550',119);
 c.arcs.forEach(q=>{let b=arc(c,q),id=q.i+'-'+q.k,ly=two?(q.i===0?93:231):202;let w=Math.min(110,Math.max(29,Math.abs(b.z-b.x)*.91));
 // For close labels alternate vertical rows. Each tick remains exactly at its landing.
 if(two&&q.i===0)ly=c.cnt[q.i]>10?(q.k%2===0?91:121):(q.k%2===0?94:112);else if(two&&c.cut)ly=q.k%2===0?216:235;else if(two)ly=c.cnt[q.i]>10?(q.k%2===0?218:248):(q.k%2===0?226:246);else ly=q.k%2===0?197:227;
 let label=(c.stop!==null&&q.b===c.stop)?s.stop:c.fmt(q.b);
 a+=G('arc'+id,`<path data-jl-dash="${id}" d="${b.curve}" pathLength="1" stroke-dasharray="1" stroke-dashoffset="1" stroke="${colors[q.i]}" stroke-width="3.2" fill="none" stroke-linecap="round"/>`)+G('land'+id,line(b.z,b.y-6,b.z,b.y+6,colors[q.i],3)+C(b.z,b.y,3.4,colors[q.i])+txt(b.z,ly,label,24,colors[q.i],Math.max(w,50,label.length*.61*20.5)))});
 if(c.forever&&!c.cut){let x=c.pos(c.js[0]*BigInt(c.cnt[0])),y=base(0,n);a+=G('more',`<path d="M${x} ${y}Q${(x+x1)/2} ${y-60} ${x1} ${y-4}" fill="none" stroke="${colors[0]}" stroke-width="3" stroke-dasharray="5 5"/><path d="M${x1} ${y-4}l-10-5v10Z" fill="${colors[0]}"/>`+txt(502,y-64,'…',30,colors[0],40))}
 if(c.cut){
  c.js.forEach((j,i)=>{if(c.real[i]<=BigInt(c.cnt[i]))return;let x=c.pos(j*BigInt(c.cnt[i])),y=base(i,n),z=x+Math.min(64,510-x);a+=G('more'+i,line(x,y,z,y,colors[i],3,'stroke-dasharray="6 5"')+txt(z+18,y-7,'…',30,colors[i],38))});
  let summary='';
  c.js.forEach((j,i)=>{let x=two?(i===0?151:409):280,w=two?230:450;let endpoint=j*c.real[i];let exact=(c.stop!==null&&endpoint===c.stop)?s.stop:c.fmt(endpoint);summary+=R(x-w/2,244,w,29,'#234754','stroke="'+colors[i]+'" stroke-width="1.2"')+txt(x,265,c.real[i].toString()+' × '+c.texts[i]+' = '+exact,24,colors[i],w-12)});
  if(c.fullShared!==null)summary+=txt(280,290,'First shared: '+c.fmt(c.fullShared),22,'#ffe29a',470);
  a+=G('summary',summary);
 }
 if(c.shared!==null){let x=c.pos(c.shared),label=(c.stop!==null&&c.shared===c.stop)?s.stop:c.fmt(c.shared),w=Math.min(150,Math.max(52,label.length*16+15)),cx=Math.max(w/2+32,Math.min(528-w/2,x));a+=G('meet',line(x,base(0,n)-8,x,base(1,n)+8,'#ffe29a',3,'stroke-dasharray="5 4"')+C(x,ay,12,'#f8cf76','stroke="#fff1be" stroke-width="3"')+C(x,base(0,n),9,'none','stroke="#ffe29a" stroke-width="3"')+C(x,base(1,n),9,'none','stroke="#ffe29a" stroke-width="3"')+(c.cut?'':R(cx-w/2,251,w,34,'#f8d28a','stroke="#ffecbf" stroke-width="1.5"')+txt(cx,276,label,26,'#203c43',w-8)))}
 c.js.forEach((_,i)=>{a+=G('jumper'+i,icon(s,i))});return a
}
const node=(L,id)=>L.one('[data-jl="'+id+'"]'),dash=(L,id)=>L.one('[data-jl-dash="'+id+'"]'),V=(x=0,y=0,o=1)=>({transform:`translate(${x}px,${y}px)`,opacity:o});
function ids(c){return [...c.arcs.flatMap(a=>['arc'+a.i+'-'+a.k,'land'+a.i+'-'+a.k]),...(c.forever&&!c.cut?['more']:[]),...(c.cut?['summary',...c.real.flatMap((r,i)=>r>BigInt(c.cnt[i])?['more'+i]:[])]:[]),...(c.shared!==null?['meet']:[]),...c.js.map((_,i)=>'jumper'+i)]}
function state(s,k){let c=ctx(s),m=Object.fromEntries(ids(c).map(id=>[id,V(0,0,0)]));if(k==='landed'){for(let id of ids(c))m[id]=V();}c.js.forEach((j,i)=>m['jumper'+i]=V(c.pos(k==='start'?0n:j*BigInt(c.cnt[i])),base(i,c.js.length)+(c.js.length===2?(i===0?-4:6):0)));return m}
function set(L,s,k){let c=ctx(s);for(let [id,v] of Object.entries(state(s,k)))Object.assign(node(L,id).style,v);for(let a of c.arcs)dash(L,a.i+'-'+a.k).style.strokeDashoffset=k==='landed'?'0':'1';L.one('#jumper').style.visibility=k==='start'?'visible':'hidden'}
function offset(t){let l=0,h=1;for(let i=0;i<24;i++){let q=(l+h)/2,w=1-q;if(3*w*w*q*.4+3*w*q*q*.3+q*q*q<t)l=q;else h=q}let q=(l+h)/2;return t===0?0:t===1?1:3*(1-q)*q*q+q*q*q}
function play(L,s){let c=ctx(s),A=state(s,'start'),B=state(s,'landed'),F=Object.fromEntries(ids(c).map(k=>[k,[]])),H=Object.fromEntries(c.arcs.map(a=>[a.i+'-'+a.k,[]]));const maxX=c.js.reduce((m,j,i)=>Math.max(m,c.pos(j*BigInt(c.cnt[i]))),x0);
 for(let z=0;z<=120;z++){let t=z/120,p=clamp((t-.07)/.79),travel=x0+(maxX-x0)*p,o={...A};for(let a of c.arcs){let id=a.i+'-'+a.k,b=arc(c,a),q=clamp((travel-b.x)/Math.max(.001,b.z-b.x));o['arc'+id]=V(0,0,q>0?1:0);o['land'+id]=V(0,0,q>=1?1:0);H[id].push({strokeDashoffset:1-q,offset:offset(t)})}
  c.js.forEach((j,i)=>{let far=c.pos(j*BigInt(c.cnt[i])),x=Math.min(travel,far),a=c.arcs.find(a=>a.i===i&&x<c.pos(a.b)-.0001);let y=base(i,c.js.length);if(a){let b=arc(c,a),q=clamp((x-b.x)/Math.max(.001,b.z-b.x));y+=4*b.h*b.sg*q*(1-q)}o['jumper'+i]=V(x,y+(c.js.length===2?(i===0?-4:6):0))});
  if(c.shared!==null){let tm=.07+.79*(c.pos(c.shared)-x0)/Math.max(1,maxX-x0);o.meet=V(0,0,E((t-tm)/.1))}if(c.forever&&!c.cut)o.more=V(0,0,E((t-.83)/.1));if(c.cut){o.summary=V(0,0,E((t-.91)/.07));c.real.forEach((r,i)=>{if(r>BigInt(c.cnt[i]))o['more'+i]=V(0,0,E((t-.83)/.09))});}
  if(z===0)o=A;if(z===120)o=B;for(let k of ids(c))F[k].push({...o[k],offset:offset(t)})
 }return [...ids(c).map(k=>[node(L,k),F[k],0,6800]),...Object.keys(H).map(k=>[dash(L,k),H[k],0,6800])]}
scene('jump-line',{set:D,things:['jumper'],draw:(L,s)=>L.full(art(s))+L.piece('jumper','<svg viewBox="0 0 100 100"><rect width="100" height="100" fill="transparent"/></svg>',[x0,112,90,90],{tap:'The first jumper',also:'disabled'}),states:{start:(L,s)=>set(L,s,'start'),landed:(L,s)=>set(L,s,'landed')},moves:{jump:{from:'start',to:'landed',ms:6800,play}},cover:s=>`<svg viewBox="0 0 560 300" aria-hidden="true">${art(s).replaceAll('data-jl="jumper0" style="opacity:0;transform-origin:0 0;transform-box:view-box"','data-jl="jumper0" transform="translate(55 155)"').replaceAll('data-jl="jumper1" style="opacity:0;transform-origin:0 0;transform-box:view-box"','data-jl="jumper1" transform="translate(55 168)"')}</svg>`});
})();
