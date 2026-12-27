// Reusable illustrated vocabulary situations. Labels and definitions belong to the lesson data.
;(()=>{
const E=t=>String(t??'').replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const R=(x,y,w,h,c,r=8,z='none',sw=1)=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${c}" stroke="${z}" stroke-width="${sw}"/>`;
const P=(d,c,z='none',w=1)=>`<path d="${d}" fill="${c}" stroke="${z}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"/>`;
const C=(x,y,r,c,z='none',w=1)=>`<circle cx="${x}" cy="${y}" r="${r}" fill="${c}" stroke="${z}" stroke-width="${w}"/>`;
const T=(x,y,t,n=29,c='#f1f6e9')=>`<text x="${x}" y="${y}" text-anchor="middle" font-family="system-ui,sans-serif" font-weight="700" font-size="${n}" style="fill:${c};stroke:none;stroke-width:0;paint-order:normal">${E(t)}</text>`;
const A='#f6d283',B='#a0dce8',G='#9fe3ba',F='#f0b6ae',I='#253d43';
function board(s){return '<defs><linearGradient id="evw-surface" x2="0" y2="1"><stop stop-color="#679aa9"/><stop offset="1" stop-color="#406c7e"/></linearGradient><linearGradient id="evw-paper" x2="0" y2="1"><stop stop-color="#fff2d0"/><stop offset="1" stop-color="#dec39b"/></linearGradient></defs>'+R(3,3,554,294,'#102b38',17,'#67949d',2)+R(12,12,536,276,'#284e60',13)+R(22,17,516,36,'#20576b',10)+T(280,43,s.title)}
function person(x,y,shirt,scale=1,sad=false){return '<g transform="translate('+x+' '+y+') scale('+scale+')">'+P('M-30 38L-21-2Q0-16 21-2L30 38Z',shirt,I,1.5)+C(0,-26,22,'#d5a67f','#835e47')+P('M-22-30Q-9-53 13-41l9 17Q4-35-22-24Z','#4d413a')+C(-7,-25,2,I)+C(7,-25,2,I)+P(sad?'M-7-12q7-6 14 0':'M-7-15q7 6 14 0','none',I,1.6)+'</g>'}
function coin(x,y){return C(x,y,13,'#e5bb61','#b58b45',2)+C(x,y,8,'none','#f6dc9e',1.5)}
function clock(x,y,angle=0){return '<g transform="translate('+x+' '+y+')">'+C(0,0,41,'#eee5c7','#b69b70',2)+P('M0-30V-35M30 0h5M0 30v5M-30 0h-5','none','#716b5b',3)+P('M0 0V-25','none',I,4)+'<g data-vocab-turn="" transform="rotate('+angle+')">'+P('M0 0L23 10','none',I,4)+'</g>'+C(0,0,3,I)+'</g>'}
function arrow(x,y,X,Y,c=A){return P('M'+x+' '+y+'L'+X+' '+Y,'none',c,5)+P('M'+X+' '+Y+'l-11-7v14z',c)}
function controller(x,y){return '<g transform="translate('+x+' '+y+')">'+P('M-46-22Q-18-31 0-15Q18-31 46-22l16 43q-8 18-25 0L12 7H-12L-37 21q-17 18-25 0Z','#d7cbb0','#7c8c83',2)+P('M-35-3h20m-10-10v20','none',I,4)+C(25,-7,5,'#a3b7b2')+C(38,3,5,'#e1ad9e')+'</g>'}
function book(x,y){return '<g transform="translate('+x+' '+y+')">'+P('M-45-30Q-20-37 0-24Q20-37 45-30v53Q20 18 0 31Q-20 18-45 23Z','url(#evw-paper)','#a9906b',2)+P('M0-24V31M-34-15l22 4m24-4 22-4','none','#aa9068',2)+'</g>'}
function sheet(x,y,mark=''){return '<g transform="translate('+x+' '+y+')">'+R(-36,-43,72,86,'url(#evw-paper)',6,'#ae9775',2)+P('M-24-23H24M-24-9H24M-24 5H24','none','#a99572',2)+ (mark?T(0,28,mark,29,'#4e8978'):'')+'</g>'}
function meter(x,y,n,c){return R(x,y,130,43,'#264a58',7,'#9ab7b9',2)+Array.from({length:5},(_,i)=>R(x+5+i*25,y+5,21,33,i<n?c:'#63818c',4)).join('')}
function frame(s,on){let o=board(s),k=s.icon;
 if(s.variant==='practice'&&!on)return o+R(138,68,284,176,'url(#evw-paper)',10,'#bda575',2)+T(280,178,'?',50,I);
 o+=R(35,62,490,151,'url(#evw-surface)',10,'#9cb8bc',1.5)+P('M35 184H525V213H35Z','#a88f79');
 if(k==='boost'||k==='reduce'){let a=k==='boost'?2:5,z=k==='boost'?5:2;o+=meter(66,111,a,B)+meter(363,111,on?z:a,on?G:B)+arrow(218,132,340,132);if(on)o+=P(k==='boost'?'M268 111V82l-11 12h22z':'M268 151v29l-11-12h22z',A);}
 else if(k==='expense'||k==='cost'||k==='costcar'){if(k==='costcar')o+=P('M327 156v-24l25-32h84l32 32v24z','#d2a46c','#7f634b',2)+R(362,109,59,24,'#a4ced5',4)+C(348,157,14,I)+C(446,157,14,I);else o+=R(333,84,135,65,'#d3ae81',7,'#f0d0a4',2)+P('M333 84L401 64 468 84','none','#a98a6c',3)+R(375,98,53,36,'#e7d6b8',4)+T(401,124,'$',29,I);let n=k==='expense'?3:6;for(let i=0;i<n;i++)o+=coin(108+(i%3)*30,131-Math.floor(i/3)*22);if(on)o+=arrow(225,133,311,133)}
 else if(k==='vital'){o+=C(172,130,46,'#86bdc7')+C(388,130,46,'#9ecbb3')+P('M214 130H346','none',on?G:'#8babb0',12)+C(280,130,28,on?A:'#b8c1b7','#e1d4b9',2);if(on)o+=P('M266 130l10 10 18-22','none',I,4)}
 else if(k==='opponents'||k==='proponents'){[-1,0,1].forEach(i=>o+=person(143+i*38,149,B,.72));[-1,0,1].forEach(i=>o+=person(417+i*38,149,k==='opponents'?F:G,.72));if(on)o+=P(k==='opponents'?'M215 128H345m-12-8 12 8-12 8M345 145H215m12-8-12 8 12 8':'M216 128H344m-12-8 12 8-12 8','none',A,4)}
 else if(k==='time'){o+=clock(154,128,on?155:0)+sheet(396,128,on?'✓':'');if(on)o+=arrow(220,132,326,132)}
 else if(k==='exhaustion'||k==='effort'||k==='overdo'){o+=R(68,171,424,20,'#83817e',5)+P('M75 181H482','none','#e5e2ca',2)+person(on&&k==='exhaustion'?398:145,143,B,.85,k!=='effort'&&on);o+=meter(216,94,on?(k==='effort'?5:1):4,on?(k==='effort'?G:F):B);if(on&&k==='overdo')o+=P('M420 110L458 170H382Z',A,I,2)+T(420,154,'!',35,I);else if(on&&k==='exhaustion')o+=R(358,171,77,12,'#c8b18b',4)}
 else if(k==='pressure'){o+=person(280,142,B,.95,on)+C(192,104,18,A)+C(365,104,18,A)+C(280,79,18,A);if(on)o+=P('M202 117l45 30M355 117l-45 30','none',F,4)}
 else if(k==='memories'){o+=R(119,83,322,108,'url(#evw-paper)',8,'#9f9277',2)+R(132,95,296,81,on?'#84b6c4':'#c8cbb9',4);if(on){o+=person(223,144,'#e0ad87',.72)+person(296,144,'#91c0c9',.72)+person(359,144,'#99cbb0',.65)+C(400,112,11,A)}}
 else if(k==='bonds'){o+=person(150,143,B,.88)+person(410,143,G,.88)+C(245,133,38,'none',on?A:'#92aeb0',10)+C(315,133,38,'none',on?G:'#92aeb0',10);if(on)o+=P('M278 133h4','none',I,4)}
 else if(k==='thanks'||k==='gratitude'){o+=person(132,143,B,.83)+person(428,143,G,.83)+'<g data-vocab-move="" transform="translate('+(on?130:0)+' 0)">'+sheet(236,128,'♥')+'</g>';}
 else if(k==='exclusion'||k==='isolation'||k==='valued'){[-1,0,1].forEach(i=>o+=person(166+i*48,147,G,.78));o+=person(on&&k==='valued'?311:429,147,B,.78,on&&k!=='valued');if(on&&k==='valued')o+=C(311,84,15,A)+P('M302 84l6 6 12-13','none',I,3);else if(on)o+=P('M339 83V180','none',F,3)}
 else if(k==='blessings'){o+=person(280,144,B,.72)+book(132,130)+C(428,130,35,'#c8bd8b')+P('M411 129q17-28 34 0-17 20-34 0Z',F);if(on)o+=P('M121 99l8 8 15-17M417 97l8 8 16-17','none',G,4)}
 else if(k==='slow'){o+=person(128,147,B,.85,on)+R(256,80,176,104,'#243d50',9,'#bdd2d0',2)+R(268,91,152,77,'#9fc9d4',5)+R(285,121,120,17,'#5b8494',5)+R(285,121,on?32:15,17,A,5)+P('M310 184h65','none','#9ba5a0',6);if(on)o+=T(452,111,'!',38,F)}
 else if(k==='addiction'){o+=controller(280,137)+P('M204 132Q208 70 280 67Q352 70 356 132Q352 191 280 196Q208 191 204 132','none',on?F:B,7)+P('M355 119l13 14-23 7z',on?F:B)}
 else if(k==='aggression'){o+=person(173,145,B,.91,on)+person(387,145,F,.91,on)+P('M235 91l17 13-12 8 30 13-8 17 38-17-10-14 18-12-21-8','none',on?F:'#bacac6',4)}
 else if(k==='moderation'){o+=controller(142,132)+book(418,132)+P('M112 173H448','none',A,5)+P('M280 173l-28 36h56z','#cbb17e');if(on)o+=C(280,103,21,G)+P('M269 103l8 9 15-18','none',I,4)}
 else if(k==='moderationFood'){o+=C(142,137,57,'#ecdfbc','#aa9774',2)+C(418,137,57,'#ecdfbc','#aa9774',2)+P('M112 130q30-36 60 0l-30 35z','#dd9f61','#9c784b',2)+C(161,149,12,'#b8c395')+[[-1,-1],[0,-1],[1,-1],[-1,0],[0,0],[1,0]].map(([x,y])=>R(385+x*20,112+y*22,27,24,'#e2aa68',4,'#a77b4f')).join('');if(on)o+=C(203,104,18,G)+P('M194 104l6 6 12-13','none',I,3)}
 else if(k==='context'){o+=R(92,71,376,133,'url(#evw-paper)',7,'#b6a182',2)+P('M111 91h335M111 176h280','none','#b2a080',3)+T(280,139,s.clue||'',29,I);if(on)o+=P('M168 149H392','none','#ad7d43',4)}
 else if(k==='puzzle'){o+=P('M110 95h86v25q22-22 42 0v30h25v38H110z','#bfb5d8','#8d8bac',2)+P('M298 100h125v88H298v-29q-25 19-38-5v-26h38z','#a4c9cf','#6b9aa6',2)+'<g data-vocab-move="" transform="translate('+(on?-145:0)+' 0)">'+P('M422 92h37v34q18-13 31 0v38h-68z',A,'#b99b65',2)+'</g>'}
 else if(k==='quick'){o+=clock(137,126,on?30:0)+R(276,88,174,91,'#2b4d60',8,'#9eb8bc',2)+C(321,133,23,B)+C(405,133,23,on?G:'#aabcb9');if(on)o+=P('M392 133l9 10 16-21','none',I,4)}
 else if(k==='coordination'){o+=controller(140,136)+C(416,127,46,'#e6d4b3','#9d8c72',2)+C(416,127,30,F)+C(416,127,15,B)+'<g data-vocab-move="" transform="translate('+(on?208:0)+' 0)">'+C(208,127,8,A,I,2)+'</g>';}
 else if(k==='creativity'){o+=sheet(146,130)+R(322,82,125,100,'url(#evw-paper)',7,'#b6a182',2);if(on)o+=P('M330 162l40-38 31 23 34-41v68H330z','#86bac7')+C(350,103,12,A);}
 else if(k==='unwind'){o+=person(280,144,G,.9)+P('M254 118q-18-77 26-77t26 77','none','#e0bc84',6)+R(250,101,15,26,'#b5d0cb',5)+R(295,101,15,26,'#b5d0cb',5);if(on)o+=P('M116 129q20-18 40 0t40 0M365 129q20-18 40 0t40 0','none',B,4)}
 else if(k==='carried'){o+=controller(143,136)+R(314,87,120,108,'#315a6b',7,'#b8c7c1',2)+R(331,105,84,75,'#284755',4)+R(331,on?108:154,84,on?72:26,on?F:B,4);if(on)o+=P('M317 129H433','none',A,3)}
 else if(k==='smile'){o+=person(171,143,B,.9)+person(389,143,G,.9);if(on)o+=P('M235 126h90m-12-9 12 9-12 9','none',A,4)+P('M265 90q15 18 30 0','none',A,3)}
 else{o+=book(280,134)+P('M340 85l38 37','none',A,6)+C(331,75,21,'none',A,4)}
 if(on){o+=T(280,245,s.label||'',29,G);if(s.tag)o+=T(280,280,s.tag,29,A)}return o
}
const render=(L,s,on)=>L.one('[data-vocab-world]').innerHTML=frame(s,on);
function play(L,s){let move=L.one('[data-vocab-move]'),turn=L.one('[data-vocab-turn]');if(move){let x=s.icon==='thanks'||s.icon==='gratitude'?130:s.icon==='coordination'?208:-145;return [[move,[{transform:'translateX(0px)'},{transform:'translateX('+x+'px)'}],150,1050]]}return turn?[[turn,[{transform:'rotate(0deg)'},{transform:'rotate(155deg)'}],120,1100]]:[]}
scene('english-g6-vocab-world',{set:{title:'',icon:'document',label:'',tag:'',variant:'',clue:''},things:['target'],draw:(L,s)=>L.full('<g data-vocab-world="">'+frame(s,false)+'</g>')+L.piece('target','<svg viewBox="0 0 100 100"><rect width="100" height="100" fill="transparent"/></svg>',[280,75,230,120],{tap:'Explore the situation',also:'disabled'}),states:{neutral:(L,s)=>render(L,s,false),shown:(L,s)=>render(L,s,true)},moves:{show:{from:'neutral',to:'shown',ms:2100,play,cues:(L,s)=>[[1350,()=>render(L,s,true)]]}},cover:s=>'<svg viewBox="0 0 560 300">'+frame(s,false)+'</svg>'});
})();
