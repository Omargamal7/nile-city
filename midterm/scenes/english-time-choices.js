// Reusable visual time/conditional connections. All words and examples supplied by lesson data.
;(()=>{
 const E=t=>String(t??'').replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
 const R=(x,y,w,h,c,r=8,z='none',sw=1)=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${c}" stroke="${z}" stroke-width="${sw}"/>`;
 const T=(x,y,t,n=29,c='#f4f6ed')=>`<text x="${x}" y="${y}" text-anchor="middle" font-family="system-ui,sans-serif" font-weight="700" font-size="${n}" style="fill:${c};stroke:none;stroke-width:0;paint-order:normal">${E(t)}</text>`;
 const C=(x,y,r,c,z='none',w=1)=>`<circle cx="${x}" cy="${y}" r="${r}" fill="${c}" stroke="${z}" stroke-width="${w}"/>`;
 const P=(d,c,z='none',w=1)=>`<path d="${d}" fill="${c}" stroke="${z}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"/>`;
 const B='#9ddced',M='#a3ebbd',A='#f9d581',F='#f9b4a6',ink='#243d48';
 function board(s){return '<defs><linearGradient id="etc-sky" x2="0" y2="1"><stop stop-color="#4e8393"/><stop offset="1" stop-color="#214c65"/></linearGradient><linearGradient id="etc-paper" x2="0" y2="1"><stop stop-color="#fbecd0"/><stop offset="1" stop-color="#d7c297"/></linearGradient></defs>'+R(3,3,554,294,'#0d283b',17,'#75a4b2',2)+R(12,12,536,276,'#1b4257',13)+R(20,18,520,36,'#2b596a',9)+T(280,43,s.title,29)}
 function arrow(x,y,X,Y,c=A){return P(`M${x} ${y}L${X} ${Y}`,'none',c,4)+P(`M${X} ${Y}l-12-8v16z`,c)}
 function cloud(x,y,sc=1,rain=false){return `<g transform="translate(${x} ${y}) scale(${sc})">`+C(-29,0,18,'#b4c7ce')+C(-6,-15,29,'#b4c7ce')+C(22,-2,22,'#b4c7ce')+R(-44,-2,88,26,'#b4c7ce',13)+(rain?P('M-29 32l-9 14M0 32l-9 14M29 32l-9 14','none','#77d5ed',4):'')+'</g>'}
 function icon(k,x,y,sc=1,on=false){let q='';switch(k){
 case 'house':q=P('M-47-5L0-46 47-5V41H-47Z','#e2b875','#f2e0bd',2)+R(-13,12,26,29,'#785b4b',3)+R(-36,-2,17,16,'#8ed6e7',3)+R(19,-2,17,16,'#8ed6e7',3);break;
 case 'phone':q=R(-31,-52,62,104,'#d3e0dc',9,'#c0b89c',2)+R(-24,-42,48,74,'#477c9c',4)+C(0,42,5,ink);break;
 case 'book':q=P('M-57-34Q-20-45 0-30Q20-45 57-34V35Q20 28 0 42Q-20 28-57 35Z','#efe2bc','#caa777',2)+P('M0-30V42M-46-17L-13-10M13-10L46-17','none','#ad9675',2);break;
 case 'arm':q=C(-22,-30,20,'#d8a780')+P('M-40-6Q-20-18 0-6L22 9 48-9 57 3 25 31-3 16-3 39H-39Z','#77b5ca','#274d5a',1.5)+P('M22 9L48-9 57 3 25 31Z','#ece7d8','#abaaa0',1.5);break;
 case 'check':q=R(-50,-40,100,80,'#f4e1b3',8,'#d0b07b')+P('M-25 0l17 20 36-40','none','#397f69',8);break;
 case 'cloud':q=cloud(0,-7,1,on);break;
 case 'umbrella':q=P('M-55 2Q0-70 55 2Q37-13 18 2Q0-13-18 2Q-37-13-55 2Z','#efa997','#f8e3d2',2)+P('M0 2v49q0 20 15 14','none','#d4be83',4);break;
 case 'calendar':q=R(-51,-43,102,89,'url(#etc-paper)',8,'#d9caaf',2)+R(-51,-43,102,24,'#d59b70',8)+P('M-28-52v17M28-52v17','none','#ccd4d1',5)+C(0,12,18,'#69b6b4')+P('M-8 12l6 6 12-14','none','#f1ecd7',3);break;
 case 'ice':q=on?P('M-52 29Q-38-12 4 8Q49-11 54 29Q5 46-52 29Z','#8ccbdc','#d5f3ef',2):P('M-44-20L0-44 47-19 47 30 1 51-44 28Z','#8bc5df','#ddf0e8',2)+P('M-44-20L1 6 47-19M1 6V51','none','#e8f7f5',3);break;
 case 'water':q=R(-40,-29,80,65,'#c6d4d0',10,'#edf1d9')+P('M-40 5H40V28Q0 44-40 28Z','#6ec1df')+P('M-50-29H50M-37-32L-47-38M37-32L47-38','none','#e6daac',3);if(on)q+=P('M-20-35q-10-16 5-26m12 26q-10-16 5-26m12 26q-10-16 5-26','none','#e8f4f1',3);break;
 case 'colors':q=on?C(0,0,42,'#9468bd','#f7dce7',3):C(-25,0,33,'#de706a')+C(25,0,33,'#71aeea');break;
 case 'exam':q=R(-45,-49,90,98,'url(#etc-paper)',6,'#c9af80',2)+P('M-31-23h62M-31-4h62M-31 15h62','none','#af9772',2);if(on)q+=P('M13 20l10 13 22-32','none','#407d64',6);break;
 case 'bus':q=R(-59,-30,118,66,'#e7b97a',8,'#f2e6d0',2)+R(-47,-20,94,24,'#83c4d9',3)+C(-31,38,12,'#273d47')+C(31,38,12,'#273d47');break;
 default:q=C(0,0,42,'#d8d9bd','#f2ead7',2)+P('M0 0v-27M0 0l21 13','none','#324e60',4)}
 return `<g transform="translate(${x} ${y}) scale(${sc})">`+q+'</g>'}
 function art(s,k){let o=board(s),show=k>0,kind=s.kind,lab=s.labels||[];
  if(kind==='duration'||kind==='result'){
   o+=R(32,65,225,92,'url(#etc-sky)',12,'#80a7b5')+icon(s.icons[0]||'house',144,110,.8,show)+R(302,65,226,92,'url(#etc-sky)',12,'#80a7b5')+icon(s.icons[1]||s.icons[0]||'house',415,110,.8,show);
   o+=P('M49 216H510','none','#9dbdcb',3)+C(100,216,8,A)+C(480,216,8,M)+T(100,250,lab[0]||'',29,A)+T(480,250,lab[1]||'',29,M);
   if(show){if(kind==='duration')o+=P('M100 216H480','none',M,8)+P('M100 211v-6H480v6','none',A,3)+T(280,191,lab[2]||'',29,A);else o+=arrow(110,216,472,216)+T(280,191,lab[2]||'',29,A);if(s.result)o+=T(280,280,s.result,29,M);}
   return o
  }
  const special=kind==='future';
  o+=R(34,70,222,156,'url(#etc-sky)',12,'#84b3c0')+icon(s.icons[0]||'cloud',145,136,1.0,false)+T(145,211,lab[0]||'',29,A);
  o+=R(304,70,222,156,'url(#etc-sky)',12,'#84b3c0');
  if(show){o+=icon(s.icons[1]||s.icons[0]||'check',415,136,1.0,true)+T(415,211,lab[1]||'',29,M)+arrow(263,148,296,148);}
  else o+=T(415,156,'?',42,M);
  if(show&&s.result)o+=T(280,269,s.result,29,M);
  return o
 }
 function target(L,s){return L.piece('target','<svg viewBox="0 0 100 100"><rect width="100" height="100" fill="transparent"/></svg>',(['duration','result'].includes(s.kind)?[145,67,180,82]:[145,75,175,98]),{tap:'Explore the picture',also:'disabled'})}
 function render(L,s,k){L.one('[data-time-choice]').innerHTML=art(s,k)}
 scene('english-time-choices',{set:{kind:'duration',title:'',labels:[],icons:[],result:'',variant:''},things:['target'],draw:(L,s)=>L.full('<g data-time-choice="">'+art(s,0)+'</g>')+target(L,s),states:{neutral:(L,s)=>render(L,s,0),shown:(L,s)=>render(L,s,1)},moves:{show:{from:'neutral',to:'shown',ms:2400,play:()=>[],cues:(L,s)=>[[1400,()=>render(L,s,1)]]}},cover:s=>'<svg viewBox="0 0 560 300">'+art(s,0)+'</svg>'});
})();
