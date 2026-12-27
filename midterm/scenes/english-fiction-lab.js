// Reusable fiction illustration, plot and character-evidence workshop. Content and vocabulary are parameters.
;(()=>{
 const E=t=>String(t??'').replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
 const R=(x,y,w,h,c,r=7,z='none',sw=1)=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${c}" stroke="${z}" stroke-width="${sw}"/>`;
 const P=(d,c,z='none',w=1)=>`<path d="${d}" fill="${c}" stroke="${z}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"/>`;
 const C=(x,y,r,c,z='none',w=1)=>`<circle cx="${x}" cy="${y}" r="${r}" fill="${c}" stroke="${z}" stroke-width="${w}"/>`;
 const T=(x,y,t,n=29,c='#f2f5e8')=>`<text x="${x}" y="${y}" text-anchor="middle" font-family="system-ui,sans-serif" font-weight="700" font-size="${n}" style="fill:${c};stroke:none;stroke-width:0;paint-order:normal">${E(t)}</text>`;
 const A='#f7d38a',B='#a4dce9',G='#a1e3bc',F='#edb2ad',I='#263e45';
 function board(s){return '<defs><linearGradient id="efl-sky" x2="0" y2="1"><stop stop-color="#a7d1d9"/><stop offset="1" stop-color="#6d9eaf"/></linearGradient><linearGradient id="efl-paper" x2="0" y2="1"><stop stop-color="#fff2ce"/><stop offset="1" stop-color="#d9bf94"/></linearGradient></defs>'+R(3,3,554,294,'#102b39',17,'#6c97a1',2)+R(12,12,536,276,'#294f60',14)+R(22,17,516,36,'#235467',10)+T(280,43,s.title)}
 function person(x,y,shirt='#91bac5',scale=1){return '<g transform="translate('+x+' '+y+') scale('+scale+')">'+P('M-30 38L-21-2Q0-16 21-2L30 38Z',shirt,I,1.5)+C(0,-26,22,'#d4a47f','#835f47')+P('M-22-31Q-10-53 12-41l10 17Q4-35-22-24Z','#4c403a')+C(-7,-25,2,I)+C(7,-25,2,I)+P('M-7-15Q0-9 7-15','none',I,1.3)+'</g>'}
 function house(x,y,scale=1){return '<g transform="translate('+x+' '+y+') scale('+scale+')">'+R(-34,-5,68,49,'#e4c68b',3,'#a38860')+P('M-44-5L0-40 44-5Z','#b5826b','#865e4b',2)+R(-12,15,24,29,'#8f755d',2)+R(-28,5,15,13,'#8ab8c7',1)+R(14,5,15,13,'#8ab8c7',1)+'</g>'}
 function cricket(x,y,scale=1){return '<g transform="translate('+x+' '+y+') scale('+scale+')">'+P('M-13 15l-19 13 18 2 12-19M6 15l15 14 17-1','none','#234f46',4)+P('M-18 4Q-23-16-5-16Q17-21 26 0Q6 17-18 4Z','#65a983','#315c51',2)+C(22,-12,12,'#88be91',I)+C(26,-15,2,I)+P('M27-22l5-16m-14 15-5-15','none','#d8e5b1',2)+'</g>'}
 function jaguar(x,y,scale=1){return '<g transform="translate('+x+' '+y+') scale('+scale+')">'+P('M-55 6Q-67-25-39-28H35Q53-22 47 5L-45 10Z','#d0a05c','#7e5b40',2)+R(-43,-2,15,28,'#c79559',4)+R(22,-2,15,28,'#c79559',4)+P('M-50-16Q-81-33-68-48','none','#c79559',9)+C(40,-30,26,'#d2a05d','#8b6043',2)+C(22,-50,9,'#d2a05d','#8b6043')+C(56,-50,9,'#d2a05d','#8b6043')+C(32,-32,2,I)+C(48,-32,2,I)+P('M35-20q6 5 11 0','none',I,2)+[-38,-17,5,25].map((v,i)=>C(v,-14+i%2*7,4,'#845e43')).join('')+'</g>'}
 function sceneIcon(k,x,y,sc=1,active=false){let o=R(-100,-62,200,125,'url(#efl-sky)',8)+P('M-100 27Q-45-2 8 25T100 16V63H-100Z','#8db89a')+C(70,-40,12,'#f3d18b');
 switch(k){
 case 'school':o+=R(-69,-22,138,54,'#e1c8a0',4,'#9f8972')+P('M-74-22L0-53 74-22Z','#b17f68')+R(-13,6,26,26,'#8b7662',2)+R(-51,-10,22,18,'#88b7ce')+R(29,-10,22,18,'#88b7ce')+person(-50,27,'#8fbdd1',.6)+person(46,28,'#d5ae86',.6);break;
 case 'magic':o+=P('M-100 29L-51-41-20 4 25-56 100 21Z','#829bb4')+P('M-41 15q10-29 32-23l16-19 15 26q34 5 32 30-28-12-41 9-35 16-54-23Z','#96c8b1','#4c837c',2)+C(30,-1,2,I)+P('M42-21l5-14 6 14 14 4-14 5-6 12-5-12-14-5z','#f4d68e');break;
 case 'oral':o+=house(-68,10,.65)+person(-23,20,'#d8ab82',.75)+person(45,25,'#90bfc2',.65)+R(-10,-57,77,35,'#e9e4c7',11)+P('M7-22l-14 13 24-13z','#e9e4c7')+P('M7-42h44M7-32h34','none','#6a8c91',3);break;
 case 'myth':o+=P('M-100 29L-63-44-25 14 15-53 100 24Z','#7c96a8')+C(-50,-35,18,'#f4d38d')+C(57,-40,16,'#f4e2bc')+C(63,-45,13,'#8eafbb')+P('M-70 39q45-34 76 0t80-6','none','#76c1d0',7);break;
 case 'space':o=R(-100,-62,200,125,'#22394f',8)+[[-80,-40],[35,-50],[76,12],[-42,29],[87,-29]].map(([u,v])=>C(u,v,3,'#f2e7b9')).join('')+C(58,30,25,'#a3bacb')+'<g data-fiction-motion="">'+P('M-27 40q-9-53 21-81 29 28 22 81l-22-13z','#e7e6cc','#7795a5',2)+C(-7,-8,9,'#82b6cc')+P('M-18 36l11 23 11-23','#e9b36a')+'</g>';break;
 case 'history':o+=house(-55,0,.65)+house(47,6,.8)+P('M-84 48H80','none','#b89b71',7)+C(-4,34,19,'none','#725c47',4)+C(40,34,19,'none','#725c47',4)+R(-18,6,69,20,'#b58a65',4)+person(-5,-3,'#a4b9b0',.5);break;
 case 'fairy':o+=R(-66,-9,132,56,'#e0c38b',3)+R(-67,-36,24,74,'#e7c894',3)+R(43,-36,24,74,'#e7c894',3)+P('M-76-36l21-25 22 25zM34-36l21-25 22 25z','#b98778')+R(-12,8,24,38,'#8c725c',3)+P('M-25-11L-38-32-13-24 0-39 13-24 38-32 25-11Z','#f2cf7e','#b69865',2);break;
 case 'tall':o+=house(-55,30,.45)+person(38,8,'#d0b097',1.45);break;
 case 'cricket':o+=cricket(-54,26,1)+jaguar(42,16,.7);break;
 case 'threat':o+=cricket(-57,28,.8)+jaguar(27,2,1)+P('M-15-32l-15-16 8 19-14 7z','#f0cf7f');break;
 case 'insects':o+=jaguar(42,14,.7)+[[-65,-15],[-44,24],[-31,-29],[-65,42]].map(([u,v])=>cricket(u,v,.47)).join('');break;
 case 'victory':o+=cricket(-35,19,1.2)+cricket(-67,39,.6)+jaguar(75,-10,.55)+P('M34 33h42l-10-7v14z',A);break;
 case 'greeting':o+=person(-44,20,'#e2ac83',.95)+person(47,20,'#8ebbc8',.95)+P('M-21-1l25 16 17-12','none','#ead3ac',5)+R(-19,-58,50,30,'#f4e5bd',10)+P('M3-28l-9 10 20-10z','#f4e5bd');break;
 case 'origami':o+=person(-50,0,'#dfa882',.78)+person(50,0,'#8bbbd0',.78)+R(-91,28,182,18,'#b39a77',5)+P('M-43 30L-3-14 37 30 0 40Z','#e9d6a2','#987f59',2)+P('M-3-14L0 40','none','#987f59',2);break;
 case 'car':o+=person(-65,16,'#d7a783',.7)+person(60,16,'#91bec1',.7)+P('M-38 31V5l19-23h43L44 4v27Z','#d2a36c','#896543',2)+C(-21,31,10,I)+C(27,31,10,I);break;
 default:o+=house(0,12,1)
 }return '<g transform="translate('+x+' '+y+') scale('+sc+')">'+o+'</g>'}
 const pos=[[56,235],[168,203],[280,174],[392,203],[504,235]];
 function art(s,on){let o=board(s),icons=s.icons||[],labels=s.labels||[];if(s.variant==='practice'&&!on)return o+R(138,68,284,176,'url(#efl-paper)',10,'#bca16f',2)+T(280,177,'?',50,I);
  if(s.kind==='plot'){
   o+=sceneIcon(icons[0]||'cricket',280,112,.8)+P('M56 235L168 203 280 174 392 203 504 235','none','#b5d5d5',4);
   pos.forEach(([x,y],i)=>{o+=C(x,y,17,on&&i===s.stage?A:'#739aa7','#c3e1d9',1.5)+T(x,y+10,String(i+1),29,on&&i===s.stage?I:'#f5f1db')});
   if(on)o+=T(280,280,labels[0]||'',29,A);else o+='<g data-plot-marker="" style="opacity:0">'+C(pos[0][0],pos[0][1],12,A,'#fff4d0',2)+'</g>';return o
  }
  if(icons.length>1){o+=sceneIcon(icons[0],151,131,1)+sceneIcon(icons[1],409,131,1);if(on)o+=T(151,235,labels[0]||'',29,B)+T(409,235,labels[1]||'',29,G)}
  else{o+=sceneIcon(icons[0]||'school',280,134,1.07);if(on)o+=T(280,235,labels[0]||'',29,G)}
  if(on&&s.tag)o+=T(280,278,s.tag,29,A);return o
 }
 const render=(L,s,on)=>L.one('[data-fiction-lab]').innerHTML=art(s,on);
 const hit=s=>s.kind==='plot'?[280,69,174,100]:s.icons.length>1?[151,75,175,115]:[280,73,185,118];
 function play(L,s){let marker=L.one('[data-plot-marker]');if(marker){let end=Math.max(0,Math.min(4,s.stage)),frames=pos.slice(0,end+1).map(([x,y])=>({opacity:1,transform:'translate('+(x-pos[0][0])+'px,'+(y-pos[0][1])+'px)'}));if(frames.length===1)frames.unshift({opacity:0,transform:'translate(0,0)'});return [[marker,frames,120,1100]]}let e=L.one('[data-fiction-motion]');return e?[[e,[{transform:'translate(0,0)'},{transform:'translate(0,-14px)'},{transform:'translate(0,0)'}],120,1100]]:[]}
 scene('english-fiction-lab',{set:{kind:'genre',title:'',icons:[],labels:[],tag:'',stage:0,variant:''},things:['target'],draw:(L,s)=>L.full('<g data-fiction-lab="">'+art(s,false)+'</g>')+L.piece('target','<svg viewBox="0 0 100 100"><rect width="100" height="100" fill="transparent"/></svg>',hit(s),{tap:'Explore the story picture',also:'disabled'}),states:{neutral:(L,s)=>render(L,s,false),shown:(L,s)=>render(L,s,true)},moves:{show:{from:'neutral',to:'shown',ms:2100,play,cues:(L,s)=>[[1300,()=>render(L,s,true)]]}},cover:s=>'<svg viewBox="0 0 560 300">'+art(s,false)+'</svg>'});
})();
