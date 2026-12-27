// Reusable sentence construction and relative-clause linking workshop. Content supplied by lesson data.
;(()=>{
 const E=t=>String(t??'').replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
 const R=(x,y,w,h,c,r=8,z='none',sw=1)=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${c}" stroke="${z}" stroke-width="${sw}"/>`;
 const T=(x,y,t,n=29,c='#f4f5e9')=>`<text x="${x}" y="${y}" text-anchor="middle" font-family="system-ui,sans-serif" font-weight="700" font-size="${n}" style="fill:${c};stroke:none;stroke-width:0;paint-order:normal">${E(t)}</text>`;
 const P=(d,c,z='none',w=1)=>`<path d="${d}" fill="${c}" stroke="${z}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"/>`;
 const C=(x,y,r,c,z='none')=>`<circle cx="${x}" cy="${y}" r="${r}" fill="${c}" stroke="${z}"/>`;
 const B='#a4dae8',M='#a3e5bb',A='#f6d17e',F='#f4b7b1',ink='#263e45',paper='#efdfbb';
 const measure=document.createElement('canvas').getContext('2d');
 function board(s){return '<defs><linearGradient id="esl-bg" x2="0" y2="1"><stop stop-color="#3a6c7b"/><stop offset="1" stop-color="#1b4056"/></linearGradient><linearGradient id="esl-paper" x2="0" y2="1"><stop stop-color="#fff0d5"/><stop offset="1" stop-color="#dbcba7"/></linearGradient></defs>'+R(3,3,554,294,'#0f2836',17,'#588da0',2)+R(12,12,536,276,'url(#esl-bg)',13)+R(20,18,520,36,'#255667',9)+T(280,43,s.title,29)}
 const width=t=>{measure.font='700 29px system-ui,sans-serif';return measure.measureText(String(t)).width};
 function lines(t,w){let a=[''];for(let q of String(t).split(/\s+/)){let i=a.length-1,n=(a[i]+' '+q).trim();if(a[i]&&width(n)>w-14)a.push(q);else a[i]=n}return a.slice(0,2)}
 function chip(x,y,w,h,t,c=B){let l=lines(t,w);return R(x+2,y+4,w,h,'#153543',7)+R(x,y,w,h,c,7,'#e7efe1',1.2)+l.map((v,i)=>T(x+w/2,y+h/2+(l.length===1?10:-4+i*29),v,29,ink)).join('')}
 function arrow(x,y,X,Y,c=A){return P(`M${x} ${y}L${X} ${Y}`,'none',c,3)+P(`M${X} ${Y}l-10-7v14z`,c)}
 function icon(kind,x,y,sc){let o='';switch(kind){
 case 'river':o=R(-78,-56,156,112,'#9ac6be',8)+P('M-78-12L-37-51 -1-12 30-45 78-8Z','#6d9395')+P('M-78 4Q-12-26 15 14T78 22V56H-78Z','#5da9c7')+P('M-61 30Q-7 3 41 31M-70 43Q-9 21 66 42','none','#b9e5e5',4)+C(30,41,13,'#c9b18d')+C(58,46,10,'#a0a49b');break;
 case 'person':o=C(0,-20,25,'#d9a57b')+P('M-33 47l8-36q25-17 50 0l8 36Z','#81bcd2','#355d6c',2)+P('M-25-27q9-30 47-14l7 18q-28-17-54-4Z','#51443c');break;
 case 'place':o=P('M-46-7L0-46 46-7V42H-46Z','#d9af76','#f3e3bc',2)+R(-14,7,28,35,'#745c4c',3)+R(-33,-6,17,17,'#85c9dc',3)+R(16,-6,17,17,'#85c9dc',3);break;
 case 'thing':o=P('M-41-41Q-20-50 0-34Q20-50 41-41V37Q20 26 0 43Q-20 26-41 37Z','#e9d9a8','#bea36e',2)+P('M0-34V43','none','#897c61',2);break;
 case 'time':o=C(0,0,43,'#f3e5bd','#bda56f',2)+P('M0 0V-27M0 0L20 13','none',ink,4);break;
 case 'action':o=C(0,-31,14,'#d9a77c')+P('M0-15l-14 27 24 12 M-14 12l-18 28 M-3-4L-32 4 M-3-4L27-17','none','#a7dce8',9);break;
 case 'feeling':o=C(0,0,43,'#edbf79')+C(-14,-10,5,ink)+C(14,-10,5,ink)+P('M-17 15q17 15 34 0','none',ink,4);break;
 default:o=R(-45,-35,90,70,'#c7d3b9',10)+C(0,0,19,'#72a7ab')}
 return '<g transform="translate('+x+' '+y+') scale('+sc+')">'+o+'</g>'
 }
 function art(s,on){let out=board(s),mode=s.kind,practice=s.variant==='practice',rows=s.rows||[],labels=s.labels||[],before=s.before||[],after=s.after||[];
  if(mode==='roles'){
   const n=Math.min(3,rows.length),height=70;
   for(let i=0;i<n;i++){let y=64+i*height,o=rows[i];out+=icon((s.icons||[])[i]||'thing',93,y+34,.55)+chip(148,y,175,58,o[0],B);
    if(on)out+=arrow(329,y+29,346,y+29)+chip(354,y,173,58,o[1],M);
    else out+=R(354,y,173,58,'#22485d',8,'#7fabb6')+T(440,y+38,'?',32,M);}
   return out
  }
  if(mode==='relative'){
   let a=before[0]||'',b=before[1]||'',pron=labels[0]||'',noun=labels[1]||'';
   out+=chip(35,64,235,64,a,B)+chip(290,64,235,64,b,F);
   if(s.icons?.[0])out+=icon(s.icons[0],280,170,.65);
   if(!on)return out+R(73,213,414,55,'#254e62',10,'#6e9ea9')+T(280,250,'?',36,M);
   out+=P('M153 128V148H280M407 128V148H280','none',A,3)+C(280,148,5,A);
   const w=155,left=48;[after[0]||noun,after[1]||pron,after[2]||''].forEach((t,i)=>out+=chip(left+i*155,213,w-8,58,t,i===1?A:i===0?B:M));
   return out;
  }
  // Clause construction: two or three independently coloured phrase blocks and a connector.
  const n=Math.min(3,before.length),w=Math.min(245,465/Math.max(1,n)),x0=280-n*w/2;
  for(let i=0;i<n;i++){let x=x0+i*w;out+=chip(x+3,68,w-6,66,before[i],i===0?B:i===1?M:F)}
  if(s.icons?.[0])out+=icon(s.icons[0],280,178,.65);
  if(!on)return out+R(59,211,442,58,'#234d62',9,'#7baab8')+T(280,251,'?',36,A);
  const n2=Math.min(4,after.length),w2=Math.min(228,494/Math.max(1,n2)),xx=280-n2*w2/2;
  after.slice(0,4).forEach((t,i)=>{let x=xx+i*w2;out+=chip(x+2,210,w2-4,60,t,i===s.focus?A:i===0?B:M)});
  if(labels[0])out+=T(280,154,labels[0],29,A);
  return out
 }
 function target(L,s){return L.piece('target','<svg viewBox="0 0 100 100"><rect width="100" height="100" fill="transparent"/></svg>',s.kind==='roles'?[235,98,170,88]:[145,100,175,88],{tap:'Explore the words',also:'disabled'})}
 function render(L,s,k){L.one('[data-sentence-lab]').innerHTML=art(s,k)}
 scene('english-sentence-lab',{set:{kind:'join',title:'',rows:[],labels:[],before:[],after:[],icons:[],focus:-1,variant:''},things:['target'],draw:(L,s)=>L.full('<g data-sentence-lab="">'+art(s,0)+'</g>')+target(L,s),states:{neutral:(L,s)=>render(L,s,false),shown:(L,s)=>render(L,s,true)},moves:{show:{from:'neutral',to:'shown',ms:2200,play:()=>[],cues:(L,s)=>[[1300,()=>render(L,s,true)]]}},cover:s=>'<svg viewBox="0 0 560 300">'+art(s,false)+'</svg>'});
})();
