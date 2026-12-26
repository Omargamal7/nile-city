// The lesson supplies every word, mathematical block and result. The scene transforms and arranges, never evaluates.
;(()=>{
const P='word-blocks-',K=mathsKit,D={words:['Subtract 3.1 from 4.62','then multiply by 2'],blocks:[],fence:-1,result:'',extra:[]},esc=x=>String(x).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;');
const R=(x,y,w,h,f,a='')=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="9" fill="${f}" ${a}/>`,G=(id,b)=>`<g data-wb="${id}" style="opacity:0;transform-origin:0 0;transform-box:view-box">${b}</g>`;
const colors=['#a3ddd5','#f5cf88','#adcaef','#ebc4e7','#c5dca5'];
const txt=(x,y,t,f=27,c='#203b43',w=240,mono=false)=>{t=String(t);let q=Math.min(f,w/Math.max(1,t.length*(mono?.61:.54)));return `<text x="${x}" y="${y}" text-anchor="middle" font-family="${mono?'ui-monospace,Consolas,monospace':'system-ui,sans-serif'}" font-size="${q}" font-weight="700" fill="${c}" stroke="none">${esc(t)}</text>`};
const clamp=t=>Math.min(1,Math.max(0,t)),E=t=>{t=clamp(t);return t*t*(3-2*t)},V=(x=0,y=0,z=1,o=1)=>({transform:`translate(${x}px,${y}px) scale(${z})`,opacity:o});
function context(s){let words=(s.words||[]).map(String),blocks=(s.blocks||[]).map(String),n=Math.max(1,words.length),sign=blocks.length>=3&&blocks.every(v=>v.length<4),row=sign||n>2,positions=words.map((_,i)=>row?{x:186,y:43+i*(172/Math.max(1,n-1)),w:290,h:Math.min(50,205/n)}:{x:24+(i+.5)*(512/n),y:75,w:512/n-12,h:84});
 let lens=blocks.map((v,i)=>Math.max(2,v.length)+(s.fence===i?2:0)),result=s.result!==''?'= '+s.result:'',tot=lens.reduce((a,b)=>a+b,0)+(result?result.length+1:0),f=Math.min(32,465/Math.max(1,tot*.62)),cw=f*.62,widths=lens.map(x=>x*cw+14),rw=result?result.length*cw+15:0,total=widths.reduce((a,b)=>a+b,0)+rw+Math.max(0,blocks.length-1)*4;
 if(total>516){let q=516/total;f*=q;cw*=q;widths=widths.map(w=>w*q);rw*=q;total=516}
 let x=280-total/2;let bs=blocks.map((v,i)=>{let w=widths[i],q={x:x+w/2,y:191,w,f};x+=w+4;return q});return {words,blocks,n,sign,row,positions,bs,result,rw,rx:x+rw/2-4,f}}
function word(t,w,h,i){let f=27,wrap=[t];const split=q=>{let a=[''];for(let v of t.split(/\s+/)){let k=a.length-1;if(a[k]&&(a[k].length+v.length+1)*.54*q>w-20)a.push(v);else a[k]+=(a[k]?' ':'')+v}return a};
 for(let q=27;q>=20;q--){let a=split(q);if(a.length*q*1.42<=h-5&&a.every(v=>v.length*.54*q<=w-18)){f=q;wrap=a;break}if(q===20){f=Math.min(20,(w-18)/Math.max(1,t.length*.54));wrap=[t]}}
 return R(-w/2,-h/2,w,h,'#254a57','stroke="'+colors[i%colors.length]+'" stroke-width="2"')+R(-w/2+3,-h/2+3,5,h-6,colors[i%colors.length])+wrap.map((v,j)=>txt(0,(j-(wrap.length-1)/2)*f*1.42+f*.35,v,f,'#f2f9ea',w-16)).join('')}
function math(s,c,i){let b=c.bs[i],w=b.w,v=c.blocks[i],color=colors[i%colors.length];return R(-w/2,-30,w,60,color,'data-wb-fill="'+i+'" stroke="#ecf4de" stroke-width="1.5"')+txt(0,10,v,b.f,'#203c44',w-(s.fence===i?29:10),true)}
function art(s){let c=context(s),a=K.board(P)+R(20,16,520,268,'#143544','stroke="#83a7b0"')+R(28,24,504,252,'#193d4b','stroke="#456d7b"');
 if(!c.row)a+=R(28,133,504,115,'#102e3c','stroke="#759299"');
 c.words.forEach((v,i)=>{let p=c.positions[i];a+=G('word'+i,word(v,p.w,p.h,i))});
 c.blocks.forEach((v,i)=>{let p=c.positions[i]||c.positions[0],b=c.bs[i];let d=c.row?`M${p.x+p.w/2+5} ${p.y}H400`:`M${p.x} ${p.y+p.h/2+4}Q${p.x} 145 ${b.x} 156`;a+=G('guide'+i,`<path d="${d}" fill="none" stroke="${colors[i%colors.length]}" stroke-width="3" stroke-linecap="round" stroke-dasharray="5 5"/>`);a+=G('math'+i,math(s,c,i));if(s.fence===i){let w=c.bs[i].w;a+=G('fence'+i,`<path d="M${-w/2+12} -24Q${-w/2-3} 0 ${-w/2+12} 24 M${w/2-12} -24Q${w/2+3} 0 ${w/2-12} 24" fill="none" stroke="#244751" stroke-width="3.3" stroke-linecap="round"/>`)}})
 if(c.result)a+=G('result',R(-c.rw/2,-30,c.rw,60,'#87d3b1','stroke="#c8f2d7" stroke-width="1.5"')+txt(0,10,c.result,c.f,'#203f43',c.rw-8,true));
 let ex=(s.extra||[]).map(String);ex.forEach((v,i)=>{let w=Math.min(244,492/Math.max(1,ex.length)-8);a+=G('extra'+i,R(-w/2,-18,w,36,'#e7c47b','stroke="#fff1bb" stroke-width="1.3"')+txt(0,7,v,23,'#34433a',w-10))});return a
}
const node=(L,k)=>L.one('[data-wb="'+k+'"]');
function ids(s,c){return [...c.words.map((_,i)=>'word'+i),...c.blocks.flatMap((_,i)=>['guide'+i,'math'+i,...(s.fence===i?['fence'+i]:[])]),...(c.result?['result']:[]),...(s.extra||[]).map((_,i)=>'extra'+i)]}
function model(s,k){let c=context(s),o=Object.fromEntries(ids(s,c).map(id=>[id,V(0,0,1,0)]));c.positions.forEach((p,i)=>o['word'+i]=V(p.x,p.y));
 if(k==='maths'||k==='swapped'){c.bs.forEach((b,i)=>{o['math'+i]=V(b.x,b.y);if(s.fence===i)o['fence'+i]=V(b.x,b.y)});if(c.result)o.result=V(c.rx,191)}
 if(k==='signs'){c.bs.forEach((b,i)=>o['math'+i]=V(436,c.positions[i]?.y||40,Math.min(.85,65/b.w)));(s.extra||[]).forEach((_,i)=>o['extra'+i]=V(280+(i-((s.extra||[]).length-1)/2)*Math.min(246,490/Math.max(1,s.extra.length)),275))}
 return o}
function hue(L,s,swap){(s.blocks||[]).forEach((_,i)=>L.one('[data-wb-fill="'+i+'"]').style.fill=colors[(swap&&(s.blocks||[]).length===2?1-i:i)%colors.length])}
function set(L,s,k){hue(L,s,k==='swapped');for(let [id,v] of Object.entries(model(s,k)))Object.assign(node(L,id).style,v);L.one('#block').style.visibility=k==='words'?'visible':'hidden'}
function offset(t){let l=0,h=1;for(let i=0;i<24;i++){let q=(l+h)/2,w=1-q;if(3*w*w*q*.4+3*w*q*q*.3+q*q*q<t)l=q;else h=q}let q=(l+h)/2;return t===0?0:t===1?1:3*(1-q)*q*q+q*q*q}
function play(L,s,k,ms,to){hue(L,s,k==='swap');let c=context(s),A=model(s,'words'),B=model(s,to),F=Object.fromEntries(ids(s,c).map(id=>[id,[]]));
 const U=(x,y,sx,sy,o)=>({transform:`translate(${x}px,${y}px) scale(${sx},${sy})`,opacity:o});
 for(let j=0;j<=100;j++){let t=j/100,o={...A};
  c.bs.forEach((b,i)=>{let p=c.positions[i]||c.positions[0],delay=.08+i*.48/Math.max(1,c.blocks.length),q=E((t-delay)/(.38/Math.max(1,c.blocks.length)+.15)),dx=k==='signs'?436:b.x,dy=k==='signs'?p.y:b.y,scale=k==='signs'?Math.min(.85,65/b.w):1;
   if(k==='swap'&&c.blocks.length===2){
    // First put each coloured block immediately below the words it came from.
    // Then move through two separate lanes. The tiles cannot collide or cross labels.
    let wi=1-i,src=c.positions[wi],sx=Math.max(30+b.w*.39,Math.min(530-b.w*.39,src.x)),show=E((t-.06-wi*.035)/.14),step1=E((t-.24)/.16),step2=E((t-.40)/.30),step3=E((t-.72)/.18),lane=wi===0?236:151,
     x=sx+(b.x-sx)*step2,y=191+(lane-191)*step1+(191-lane)*step3,z=.78+.22*step3;
    o['math'+i]=U(x,y,z,z*(.08+.92*show),show);
   }else{
    // Follow the source colour and guide into the exact destination; turn the card over IN its slot.
    // The original word stays legible and no two mathematical labels ever overlap during transit.
    let a=E((t-delay)/.10),flip=E((t-delay-.11)/(.26/Math.max(1,c.blocks.length)+.15));
    o['guide'+i]=V(0,0,1,a*(1-E((t-delay-.25)/.12)));
    o['math'+i]=U(dx,dy,scale,scale*(.06+.94*flip),E((t-delay-.10)/.13));
   }
   if(s.fence===i&&k==='turn')o['fence'+i]=V(b.x,b.y,1,E((t-.72)/.16))
  });
  if(c.result&&k==='turn')o.result=V(c.rx,191,1,E((t-.86)/.12));if(k==='signs')(s.extra||[]).forEach((_,i)=>o['extra'+i]={...B['extra'+i],opacity:E((t-.72-i*.06)/.18)});
  if(j===0)o=A;if(j===100)o=B;for(let id of ids(s,c))F[id].push({...o[id],offset:offset(t)})
 }return ids(s,c).map(id=>[node(L,id),F[id],0,ms])}
const moves={turn:['maths',5200],signs:['signs',4200],swap:['swapped',3800]};
scene('word-blocks',{set:D,things:['block'],draw:(L,s)=>{let p=context(s).positions[0]||{x:150,y:75,w:180,h:86};return L.full(art(s))+L.piece('block','<svg viewBox="0 0 100 100"><rect width="100" height="100" fill="transparent"/></svg>',[p.x,p.y-43,Math.min(200,p.w),90],{tap:'The first words',also:'disabled'})},states:Object.fromEntries(['words','maths','signs','swapped'].map(k=>[k,(L,s)=>set(L,s,k)])),moves:Object.fromEntries(Object.entries(moves).map(([k,[to,ms]])=>[k,{from:'words',to,ms,play:(L,s)=>play(L,s,k,ms,to)}])),cover:s=>`<svg viewBox="0 0 560 300" aria-hidden="true">${K.board(P)}${context(s).positions.map((p,i)=>`<g transform="translate(${p.x} ${p.y})">${word(s.words[i],p.w,p.h,i)}</g>`).join('')}</svg>`});
})();
