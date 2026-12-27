// Reusable visual inference illustrations and line finder. No story text is embedded in the renderer.
;(()=>{
const E=t=>String(t??'').replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const R=(x,y,w,h,c,r=7,z='none',sw=1)=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${c}" stroke="${z}" stroke-width="${sw}"/>`;
const P=(d,c,z='none',w=1)=>`<path d="${d}" fill="${c}" stroke="${z}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"/>`;
const C=(x,y,r,c,z='none',w=1)=>`<circle cx="${x}" cy="${y}" r="${r}" fill="${c}" stroke="${z}" stroke-width="${w}"/>`;
const T=(x,y,t,n=29,c='#f1f5e9')=>`<text x="${x}" y="${y}" text-anchor="middle" font-family="system-ui,sans-serif" font-weight="700" font-size="${n}" style="fill:${c};stroke:none;stroke-width:0;paint-order:normal">${E(t)}</text>`;
const A='#f7d48a',B='#a5dce9',G='#a5e3be',F='#f0b6ad',I='#263e46';
const board=s=>'<defs><linearGradient id="escl-wall" x2="0" y2="1"><stop stop-color="#6c9ca8"/><stop offset="1" stop-color="#416b7d"/></linearGradient><linearGradient id="escl-paper" x2="0" y2="1"><stop stop-color="#fff4d1"/><stop offset="1" stop-color="#d9c49f"/></linearGradient></defs>'+R(3,3,554,294,'#102a38',17,'#5c8791',2)+R(12,12,536,276,'#284e60',13)+R(22,17,516,36,'#215568',10)+T(280,43,s.title);
function person(x,y,c,scale=1){return '<g transform="translate('+x+' '+y+') scale('+scale+')">'+P('M-30 38L-21-2Q0-16 21-2L30 38Z',c,I,1.5)+C(0,-26,22,'#d6a47c','#845c47')+P('M-22-30Q-9-53 13-40l9 15Q4-35-22-24Z','#4d413a')+C(-7,-25,2,I)+C(7,-25,2,I)+P('M-7-15q7 5 14 0','none',I,1.5)+'</g>'}
function bag(y){return '<g data-clue-move="" transform="translate(0 '+y+')">'+R(242,89,76,50,'#c4a77f',11,'#76604d',2)+R(253,101,54,29,'#d7bb8c',7,'#9f845f')+P('M267 88q0-19 13-19t13 19','none','#8b7257',5)+'</g>'}
function art(s,on){let o=board(s),m=s.kind;
 if(s.variant==='practice'&&!on)return o+R(138,68,284,176,'url(#escl-paper)',10,'#bda571',2)+T(280,178,'?',50,I)
 if(m==='linefinder'){
  o+=R(34,64,292,200,'url(#escl-paper)',9,'#c4ad84',2);
  for(let i=0;i<6;i++){let y=75+i*29;if(on&&i>=0)o+=R(44,y,271,26,'#e1cd9f',4);o+=T(66,y+22,String((s.start||25)+i),29,I)+P('M94 '+(y+13)+'h196','none','#b2a083',3)}
  o+=C(407,136,46,'#a8cace','#ebd9aa',4)+P('M438 171l37 39','none','#d5af72',13)+P('M389 136h37m-37 13h32','none','#edf2d9',4);
  if(on)o+=T(422,243,s.labels[0]||'',29,G);return o
 }
 o+=R(36,62,488,151,'url(#escl-wall)',10,'#9bc3ca',1.5)+P('M36 184H524V213H36Z','#a68b72');
 if(m==='thud'){o+=R(151,161,258,24,'#c7a879',6,'#8e765b')+R(172,185,15,27,'#8e735d')+R(384,185,15,27,'#8e735d')+bag(on?22:-12);if(on)o+=P('M226 141l-24-11m22 27-28 5m138-21 23-11m-21 27 27 5','none',A,4);}
 else if(m==='allies'){[-1,0,1].forEach(k=>o+=person(133+k*40,147,'#8bc2ca',.72));[-1,0,1].forEach(k=>o+=person(427+k*40,147,'#d7a485',.72));if(on)o+=P('M205 150H350m-15-10 15 10-15 10','none',A,5)}
 else if(m==='absorbed'){o+=person(214,144,'#9bc4c8')+R(113,169,205,18,'#bba47f',5)+P('M168 169l-16-36 34 5 20-5 20 36-33 3z','url(#escl-paper)','#9f8966',2);[0,1,2].forEach(i=>{o+=P('M'+(367+i*31)+' '+(146+i*13)+'q-7-13-15 0t15 10z','#e6c9a0')});if(on)o+=P('M366 108q12-11 24 0m3-10q20 9 0 19','none',G,3)}
 else if(m==='car'){o+=R(49,170,460,22,'#737477',5)+P('M55 180H506','none','#e5d5ab',2)+P('M82 149l24-26 23 4 15 27-17 20-35-3z','#b9a17c','#866c58',2)+P('M103 167l-4 15m26-15 11 15','none','#866c58',4)+P('M338 164v-23l27-25h61l23 25v23Z','#d4a96b','#856543',2)+C(355,164,12,I)+C(430,164,12,I)+R(371,122,45,21,'#9fcbd6',3);if(on)o+=P('M170 143h140l-15-10v20z',A)}
 else if(m==='milk'){o+=person(170,139,'#d7a984',.9)+R(244,158,100,34,'#e6d4b2',6)+P('M305 107l-24 28 34 28 24-28z','#f3e7cd','#8b7a63',2)+P('M313 154q32 9 48 26t-37 12-62-1q-17-11 51-37z','#f4eed6');if(on)o+=C(413,136,28,G)+P('M402 136l8 9 16-19','none',I,4)}
 else{o+=R(124,77,310,116,'url(#escl-paper)',8)+P('M279 82V187M142 105h110M142 124h96M305 105h110M305 125h90','none','#9b8968',3)+C(280,132,24,B)+P('M271 132h18m-9-9v18','none',I,3)}
 if(on){let l=s.labels||[];if(l.length>1)o+=T(151,243,l[0],29,B)+T(409,243,l[1],29,G);else o+=T(280,243,l[0]||'',29,G);if(s.tag)o+=T(280,281,s.tag,29,A)}
 return o
}
const render=(L,s,on)=>L.one('[data-story-clue]').innerHTML=art(s,on);
const target=(L,s)=>L.piece('target','<svg viewBox="0 0 100 100"><rect width="100" height="100" fill="transparent"/></svg>',s.kind==='linefinder'?[179,69,260,182]:[280,73,230,127],{tap:'Explore the clue',also:'disabled'});
function play(L,s){let e=L.one('[data-clue-move]');return e?[[e,[{transform:'translateY(-12px)'},{transform:'translateY(22px)',offset:.75},{transform:'translateY(19px)',offset:.9},{transform:'translateY(22px)'}],140,1020]]:[]}
scene('english-story-clues',{set:{kind:'document',title:'',labels:[],tag:'',start:25,variant:''},things:['target'],draw:(L,s)=>L.full('<g data-story-clue="">'+art(s,false)+'</g>')+target(L,s),states:{neutral:(L,s)=>render(L,s,false),shown:(L,s)=>render(L,s,true)},moves:{show:{from:'neutral',to:'shown',ms:2100,play,cues:(L,s)=>[[1300,()=>render(L,s,true)]]}},cover:s=>'<svg viewBox="0 0 560 300">'+art(s,false)+'</svg>'});
})();
