// Time relationships and verb transformations. All words and labels come from lesson data.
;(()=>{
 const esc=t=>String(t??'').replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
 const R=(x,y,w,h,c,r=8,z='none',sw=1)=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${c}" stroke="${z}" stroke-width="${sw}"/>`;
 const T=(x,y,t,n=22,c='#f1f6f4')=>`<text x="${x}" y="${y}" text-anchor="middle" font-family="system-ui,sans-serif" font-weight="700" font-size="${n}" style="fill:${c};stroke:none;stroke-width:0;paint-order:normal">${esc(t)}</text>`;
 const P=(d,c,z='none',w=1)=>`<path d="${d}" fill="${c}" stroke="${z}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"/>`;
 const C=(x,y,r,c,z='none',w=1)=>`<circle cx="${x}" cy="${y}" r="${r}" fill="${c}" stroke="${z}" stroke-width="${w}"/>`;
 const G=(id,s)=>`<g data-tense="${id}">${s}</g>`;
 const B='#90dbf2',A='#ffda87',M='#83ebbc',F='#f8c2b0',ink='#173443',dim='#789caf';
 function board(s){return '<defs><linearGradient id="etl-room" x2="0" y2="1"><stop stop-color="#326681"/><stop offset="1" stop-color="#17394e"/></linearGradient><linearGradient id="etl-floor" x2="0" y2="1"><stop stop-color="#9e8266"/><stop offset="1" stop-color="#5e5147"/></linearGradient><linearGradient id="etl-card" x2="0" y2="1"><stop stop-color="#f0dfbd"/><stop offset="1" stop-color="#c4aa84"/></linearGradient></defs>'+R(3,3,554,294,'#091f2b',18,'#477c91',2)+R(12,12,536,276,'#173e52',14)+R(20,17,520,32,'#234f67',10)+T(280,40,s.title,23)}
 function room(x,y,w,h,object,lit=true){let q=R(x,y,w,h,lit?'url(#etl-room)':'#172b38',10,'#8db9c5',1.2)+P(`M${x} ${y+h*.70}H${x+w}V${y+h}H${x}Z`,'url(#etl-floor)')+R(x+9,y+12,w*.29,h*.26,'#477b90',3,'#bbe0da')+P(`M${x+9+w*.145} ${y+12}v${h*.26}M${x+9} ${y+12+h*.13}h${w*.29}`,'none','#d5e6db',2);
  let px=x+w*.59,py=y+h*.62,sc=Math.min(w/153,h/95);
  const human=(xx,yy,shirt)=>`<g transform="translate(${xx} ${yy}) scale(${sc})">`+P('M-24 26L-17-4Q0-15 17-4L24 26Z',shirt,'#183142',1.6)+C(0,-28,17,'#d8a37d','#825f48')+P('M-17-31Q-6-50 13-36L17-26Q5-34-17-26Z','#413b38')+C(-5,-27,1.4,ink)+C(5,-27,1.4,ink)+'</g>';
  if(object==='phone'||object==='dinner'){q+=human(px-21*sc,py,'#dd9f60')+human(px+27*sc,py,'#76bdca')+R(px-46*sc,py+5*sc,96*sc,18*sc,'#cda46a',6)+C(px-15*sc,py+12*sc,13*sc,'#eef5d6')+C(px+22*sc,py+12*sc,13*sc,'#eef5d6');}
  else if(object==='football'){q+=human(px,py,'#56a8bf')+C(px+34*sc,py+29*sc,15*sc,'#f0eee6',ink,1.4)+P(`M${px+34*sc} ${py+17*sc}l7 12-7 8-7-8z`,ink);}
  else if(object==='baby'){q+=R(px-47*sc,py-10*sc,93*sc,40*sc,'#b4d2d5',9,'#e2e4d5')+C(px-20*sc,py,15*sc,'#d4a07c')+P(`M${px-5*sc} ${py-12*sc}h35v23h-35z`,'#a1b7e9');}
  else if(object==='tv'){q+=human(px+6*sc,py,'#cba9dc')+R(x+9,y+h*.48,w*.34,h*.30,'#1b283b',5,'#759ba4',2)+R(x+14,y+h*.51,w*.28,h*.23,'#85bfd3',3);}
  else if(object==='cook'){q+=human(px,py,'#8ec2b2')+R(px-46*sc,py+8*sc,100*sc,14*sc,'#aa8365',4)+R(px+12*sc,py-4*sc,36*sc,17*sc,'#c8d7db',4)+P(`M${px+20*sc} ${py-8*sc}q-5-13 2-20m8 20q-4-13 4-20`,'none','#f2edda',2);}
  else {q+=human(px,py,'#83b8d0')+R(px-42*sc,py+8*sc,90*sc,12*sc,'#b38d63',4)+P(`M${px-10*sc} ${py+8*sc}l-18-23 18 4 17-4 16 23-19 2z`,'#e8e3c5','#8d8b75',1.4);}
  if(!lit)q+='<g opacity=".78">'+R(x,y,w,h,'#0b1a32',10)+'</g>';
  return q
 }
 function pill(x,y,w,t,c=B){return R(x,y,w,36,'#234f65',8,c,1.5)+T(x+w/2,y+25,t,Math.min(23,(w-10)/Math.max(1,String(t).length*.56)),c)}
 function panel(s,k){
  let out=board(s),labels=s.labels,mode=s.mode,practice=s.variant==='practice',reveal=k>0;
  if(mode==='forms'){
   const before=s.before,after=s.after,n=Math.max(before.length,after.length);
   for(let i=0;i<n;i++){if(n>4){let x=24+Math.floor(i/3)*259,y=67+(i%3)*65;out+=pill(x,y,100,before[i]||'?',B)+P(`M${x+105} ${y+18}h26l-8-5v10l8-5`,'none',A,2.5)+pill(x+136,y,100,reveal?after[i]:'?',M)}else{let y=63+i*48;out+=pill(46,y,166,before[i]||'?',B)+P(`M230 ${y+18}h62l-11-7v14l11-7`,'none',A,2.7)+pill(310,y,205,reveal?after[i]:'?',M)}}
   return out;
  }
  if(mode==='sentence'){
   let b=s.before,a=s.after,n=Math.max(b.length,a.length),w=Math.min(165,480/n);for(let i=0;i<n;i++){let x=280-n*w/2+i*w;out+=pill(x+3,76,w-6,b[i]||'?',B);if(reveal)out+=P(`M${x+w/2} 116v33`,'none',A,2)+pill(x+3,157,w-6,a[i]||'',M);}
   if(reveal&&s.event)out+=T(280,254,s.event,22,A);return out;
  }
  if(mode==='parallel'){
   out+=room(35,63,228,110,s.variant==='practice'?'dinner':'cook')+room(297,63,228,110,'tv');
   out+=T(149,198,labels[0]||'',25,B)+T(411,198,labels[1]||'',25,A);
   out+=P('M75 221H485M75 252H485','none','#92b8c4',3);
   if(reveal)out+=P('M92 221H461','none',B,9)+P('M92 252H461','none',A,9);return out;
  }
  const object=s.variant==='practice'?s.event==='phone'?'dinner':s.event==='football'?'football':'read':s.event==='baby'?'baby':s.event==='football'?'football':'read';
  if(mode==='interrupt'){
   out+=room(36,60,228,124,object,true)+room(296,60,228,124,object,s.event!=='lights'||!reveal);
   if(s.event==='phone'&&reveal){let x=492,y=78;out+=G('event',R(x-14,y-9,27,40,'#e1e6da',5,'#425b63',2)+P(`M${x-26} ${y-4}q-10 12 0 22m52-22q10 12 0 22`,'none',A,3));}
   if(s.event==='lights'&&reveal){out+=G('event',C(488,77,12,'#5b7380','#b6cbd0',1.5)+P('M479 68l19 18M498 68l-19 18','none','#f3b8a5',3));}
   if(s.event==='entry'&&reveal)out+=G('event',R(479,69,29,60,'#a78165',3,'#ecd3af')+C(489,88,9,'#d5a17e')+P('M478 122l2-21q9-8 19 0l5 21z','#d5a2b2','#314757',1.4));
   out+=P('M45 221H516','none','#b8d4df',3)+P('M86 221H470','none',B,9);
   out+=T(280,205,labels[0]||'',25,B);
   if(reveal){out+=P('M335 196V248','none',A,4)+C(335,221,8,A,'#fdefcb',2)+T(335,269,labels[1]||'',25,A);if(s.after[0])out+=pill(35,244,165,s.after[0],M);}
   return out;
  }
  out+=room(44,64,217,125,object)+R(301,65,215,125,'#224d65',10,'#89b4c5');
  out+=C(408,108,32,'#f5e5c5','#c4a36f',2)+P('M408 108V88M408 108l14 8','none','#294656',3)+T(408,169,labels[0]||'',25,A);
  out+=P('M50 236H510','none','#b6ced7',3)+T(95,268,labels[1]||'',25,B)+T(486,268,labels[2]||'',25,M);
  if(reveal){const x=178;out+=C(x,236,11,A,'#f6e4ac',2)+P(`M${x-5} 235l4 4 8-9`,'none',ink,2.5);if(s.after[0])out+=pill(219,195,172,s.after[0],M);}
  return out
 }
 function target(L,s){const q=s.mode==='forms'?[120,84,138,78]:s.mode==='sentence'?[145,104,125,82]:[149,117,150,96];return L.piece('target','<svg viewBox="0 0 100 100"><rect width="100" height="100" fill="transparent"/></svg>',q,{tap:'Explore the picture',also:'disabled'})}
 function render(L,s,k){L.one('[data-english-tense]').innerHTML=panel(s,k)}
 scene('english-tense-lab',{set:{mode:'point',title:'',labels:[],before:[],after:[],event:'',variant:''},things:['target'],draw:(L,s)=>L.full('<g data-english-tense="">'+panel(s,0)+'</g>')+target(L,s),states:{neutral:(L,s)=>render(L,s,0),reveal:(L,s)=>render(L,s,1)},moves:{show:{from:'neutral',to:'reveal',ms:2300,play:()=>[],cues:(L,s)=>[[1500,()=>render(L,s,1)]]}},cover:s=>'<svg viewBox="0 0 560 300">'+panel(s,0)+'</svg>'});
})();
