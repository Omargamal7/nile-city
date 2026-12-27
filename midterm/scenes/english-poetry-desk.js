// Reusable poetry reading desk: visual verse order, rhyme links and illustrative imagery. Text supplied by lesson settings.
;(()=>{
const E=t=>String(t??'').replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const R=(x,y,w,h,c,r=8,z='none',sw=1)=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${c}" stroke="${z}" stroke-width="${sw}"/>`;
const P=(d,c,z='none',w=1)=>`<path d="${d}" fill="${c}" stroke="${z}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"/>`;
const C=(x,y,r,c,z='none',w=1)=>`<circle cx="${x}" cy="${y}" r="${r}" fill="${c}" stroke="${z}" stroke-width="${w}"/>`;
const T=(x,y,t,n=29,c='#f1f6e9')=>`<text x="${x}" y="${y}" text-anchor="middle" font-family="system-ui,sans-serif" font-weight="700" font-size="${n}" style="fill:${c};stroke:none;stroke-width:0;paint-order:normal">${E(t)}</text>`;
const A='#f6d183',B='#a3dce8',G='#a0e5bd',F='#f0b7af',I='#263c46',tones=[A,B,G,F];
const patternMark=(k,x,y)=>k===0?C(x,y,7,I):k===1?R(x-7,y-7,14,14,I,2):k===2?P('M'+x+' '+(y-9)+'l9 16h-18z',I):P('M'+x+' '+(y-9)+'l9 9-9 9-9-9z',I);
const board=s=>'<defs><linearGradient id="epd-paper" x2="0" y2="1"><stop stop-color="#fff2d2"/><stop offset="1" stop-color="#e2c9a0"/></linearGradient><linearGradient id="epd-sky" x2="0" y2="1"><stop stop-color="#9fcbd7"/><stop offset="1" stop-color="#7aadc2"/></linearGradient></defs>'+R(3,3,554,294,'#102b39',17,'#68949d',2)+R(12,12,536,276,'#294f60',13)+R(22,17,516,36,'#205568',10)+T(280,43,s.title);
function landscape(k,x,y,scale=1,on=false){let o=R(-105,-63,210,126,'url(#epd-sky)',9)+P('M-105 28Q-54-1 4 24T105 18V63H-105Z','#8fb791');
 if(k==='flower'){o+=P('M-15 54V-18m0 30q-28-34-30-11 10 18 30 11m0-7q31-25 32-4-15 19-32 4','none','#638f73',5)+[[-34,-22],[-15,-40],[4,-22],[-15,-5]].map(([a,b])=>C(a,b,18,'#e8a4a8','#c88384')).join('')+C(-15,-22,12,'#e7bc6f');}
 else if(k==='bird'||k==='wings'){o+=P('M-38 16q-12-36 22-41 36-3 42 32-12 22-36 20z','#83b8cb','#477985',2)+C(19,-28,19,'#a1cbd6')+P('M35-27l17 8-17 5z','#dfb16b')+C(22,-31,2,I)+P(on?'M-16-8q-20-34-43-16l23 34z':'M-16-8q-14 9-29 16l39 7z','#dce1c3','#83a59e',2)+P('M-10 26l-6 17m18-18 5 18','none','#d9a65d',3);}
 else if(k==='mountain'||k==='river'||k==='sunrise'){o+=P('M-105 30L-62-39-27-5 14-53 54-22 105 30Z','#a29cba')+P('M-62-39L-82-5-47-6-27-5ZM14-53L-9-18 30-19 54-22Z','#8178a9')+P('M-30 27Q0 4 30 24T105 34V63H-105V45Q-50 35-30 27Z','#64b2d1')+P('M-67 48q62-24 112 0','none','#cae5df',4);if(k==='sunrise')o+=C(69,on?-35:-2,20,'#f4d182');}
 else if(k==='winter'){o=R(-105,-63,210,126,'#9cb6c7',9)+P('M-105 30q63-25 110-1t100-1V63H-105Z','#e6ece7')+P('M-47 48V-36m0 16-25-15m25 40 35-30m-35 5-23 2','none','#8b8378',5)+'<g data-poem-motion="">'+P('M-2-23q30-21 60 0t46 0m-108 21q33-18 60 0t46 0','none','#f0f1e4',4)+'</g>';}
 else if(k==='summer'){o+=C(46,-22,29,'#f4d17e')+P('M46-60V-55M46 18V25M8-22H1M84-22H92M17-51l-10-8M75-51l10-8','none','#f6dab4',4);}
 else if(k==='fruit'){o+=R(-12,-5,24,66,'#a08564',3)+C(0,-22,49,'#84b889')+C(-40,0,31,'#91bf8a')+C(35,0,31,'#91bf8a')+[[-38,-8],[-7,-36],[28,-8],[5,11]].map(([u,v])=>C(u,v,10,'#e4a56a','#a4774f',1.5)).join('');}
 else{o+=C(60,-37,14,'#f4d080')+P('M-65 34L-23-20 24 35Z','#a599b3')+P('M-21 52V18','none','#638f73',4)+C(-21,15,13,'#e8aaa9')+C(-21,15,4,'#ead18a');}
 return '<g transform="translate('+x+' '+y+') scale('+scale+')">'+o+'</g>'}
function art(s,on){let o=board(s),m=s.kind,words=s.words||[],labels=s.labels||[];
 if(s.variant==='practice'&&!on)return o+R(138,68,284,176,'url(#epd-paper)',10,'#bca67f',2)+T(280,178,'?',50,I)
 if(m==='rhyme'){
  let n=Math.min(3,words.length),w=n===3?165:237,x0=(560-n*w-(n-1)*12)/2;
  words.slice(0,n).forEach((t,i)=>{let x=x0+i*(w+12);o+=R(x,89,w,74,'url(#epd-paper)',8,'#c7ad80',1.5)+T(x+w/2,135,on||i===0?t:'?',29,I);if(on)o+=P('M'+(x+15)+' 151h'+(w-30),'none',i===0?A:G,3)});
  if(on){o+=P('M90 185H470','none',G,3)+P('M90 179v12M470 179v12','none',G,3);o+=T(280,229,s.tag||'',29,A)}return o
 }
 if(m==='schemeCompare'){
  for(let j=0;j<2;j++){let x=38+j*252;o+=R(x,66,232,175,'url(#epd-paper)',8,'#c7af85',2)+T(x+116,92,words[j]||'',29,I);for(let i=0;i<4;i++){let k=(s.groups[j]||[])[i]??0,y=101+i*32;o+=R(x+25,y,182,25,on?tones[k]:'#c4c9be',5);if(on)o+=patternMark(k,x+116,y+12.5)}}
  if(on)o+=T(280,279,s.tag||'',29,A);return o
 }
 if(m==='verse'||m==='order'||m==='scheme'){
  const n=Math.min(4,words.length),order=m==='order'&&!on?s.shuffle||[2,0,3,1]:words.map((_,i)=>i);
  o+=R(31,64,498,211,'url(#epd-paper)',8,'#c4ac83',2);
  order.slice(0,n).forEach((idx,i)=>{let y=72+i*48,g='';g+=R(43,y,474,43,m==='scheme'&&on?tones[(s.groups||[])[idx]??0]:m==='verse'&&on?'#dbe7cc':'#e8dbc0',5,'#c4b38f');g+=T(75,y+30,['order','verse'].includes(m)&&!on?'?':String((s.start||1)+idx),29,I)+T(290,y+30,words[idx]||'',29,I);if(on&&m==='scheme')g+=patternMark((s.groups||[])[idx]??0,492,y+21.5);if(m==='order'&&!on)o+='<g data-poem-order="'+idx+'" data-row="'+i+'">'+g+'</g>';else o+=g});
  return o
 }
 if((s.icons||[]).length>1){o+=landscape(s.icons[0],151,130,1.04,on)+landscape(s.icons[1],409,130,1.04,on);if(on)o+=T(151,236,labels[0]||'',29,B)+T(409,236,labels[1]||'',29,G)}
 else{o+=landscape(s.icons?.[0]||'flower',280,130,1.08,on);if(on)o+=T(280,236,labels[0]||'',29,G)}
 if(on&&s.tag)o+=T(280,279,s.tag,29,A);return o
}
const render=(L,s,on)=>L.one('[data-poem-desk]').innerHTML=art(s,on);
const hit=s=>['verse','order','scheme'].includes(s.kind)?[280,73,462,190]:s.kind==='rhyme'?(s.words.length>2?[102,86,150,82]:[155,86,210,82]):s.kind==='schemeCompare'?[151,94,205,128]:s.icons?.length>1?[151,69,190,118]:[280,70,200,120];
function play(L,s){if(s.kind==='order')return L.all('[data-poem-order]').map(e=>{let d=(+e.dataset.poemOrder-+e.dataset.row)*48;return [e,[{transform:'translateY(0px)'},{transform:'translateY('+d+'px)'}],100,1150]});let e=L.one('[data-poem-motion]');return e?[[e,[{transform:'translateX(0px)'},{transform:'translateX(12px)'},{transform:'translateX(0px)'}],120,1050]]:[]}
scene('english-poetry-desk',{set:{kind:'imagery',title:'',icons:[],labels:[],words:[],tag:'',start:1,shuffle:[],groups:[],variant:''},things:['target'],draw:(L,s)=>L.full('<g data-poem-desk="">'+art(s,false)+'</g>')+L.piece('target','<svg viewBox="0 0 100 100"><rect width="100" height="100" fill="transparent"/></svg>',hit(s),{tap:'Explore the poem',also:'disabled'}),states:{neutral:(L,s)=>render(L,s,false),shown:(L,s)=>render(L,s,true)},moves:{show:{from:'neutral',to:'shown',ms:2200,play,cues:(L,s)=>[[1400,()=>render(L,s,true)]]}},cover:s=>'<svg viewBox="0 0 560 300">'+art(s,false)+'</svg>'});
})();
