// Reusable action/state lab. All language comes from lesson settings; illustrations are neutral before reveal.
;(()=>{
 const E=t=>String(t??'').replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
 const R=(x,y,w,h,c,r=9,z='none',sw=1)=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${c}" stroke="${z}" stroke-width="${sw}"/>`;
 const T=(x,y,t,n=29,c='#f2f6e9')=>`<text x="${x}" y="${y}" text-anchor="middle" font-family="system-ui,sans-serif" font-weight="700" font-size="${n}" style="fill:${c};stroke:none;stroke-width:0;paint-order:normal">${E(t)}</text>`;
 const P=(d,c,z='none',w=1)=>`<path d="${d}" fill="${c}" stroke="${z}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"/>`;
 const C=(x,y,r,c,z='none',w=1)=>`<circle cx="${x}" cy="${y}" r="${r}" fill="${c}" stroke="${z}" stroke-width="${w}"/>`;
 const A='#f7d385',B='#a2deed',G='#a2e5ba',I='#243e45',F='#f6b9ae';
 function board(s){return '<defs><linearGradient id="eas-paper" x2="0" y2="1"><stop stop-color="#fff3c8"/><stop offset="1" stop-color="#e2c99d"/></linearGradient><linearGradient id="eas-sky" x2="0" y2="1"><stop stop-color="#9fcbd8"/><stop offset="1" stop-color="#6c9eb0"/></linearGradient></defs>'+R(3,3,554,294,'#102a37',17,'#5d8790',2)+R(12,12,536,276,'#274d60',13)+R(22,17,516,36,'#20566a',9)+T(280,43,s.title)}
 function person(x,y,shirt='#78bdbb'){return '<g transform="translate('+x+' '+y+')">'+P('M-32 43L-23-2Q0-17 23-2L32 43Z',shirt,I,1.5)+C(0,-30,22,'#d8a77c','#855e45',1.5)+P('M-22-34Q-10-58 15-41l7 16Q4-37-22-26Z','#4f423c')+C(-7,-29,2,I)+C(7,-29,2,I)+P('M-7-20Q0-15 7-20','none',I,1.4)+'</g>'}
 function icon(kind,on,x,y){let a='';switch(kind){
 case 'work':case 'write':case 'book': a=person(-6,-1)+R(-77,29,154,20,'#b59165',5)+P('M-43 30l-13-33 31 5 22-7 13 35-29 1z','url(#eas-paper)','#96846b',2)+P('M-25 2l16 26','none','#96846b',1.5);if(kind!=='book')a+='<g data-action-motion="">'+P('M5 13l27-34 6 5-28 34z','#eab256','#604c3d',1.5)+'</g>';else a+=P('M30-14q12-24 25 0-13 12-25 0z','#e7a6a2');break;
 case 'trip': a=R(-81,-54,162,109,'url(#eas-sky)',8)+P('M-81 24Q-25-13 30 26T81 17V55H-81Z','#9cb991')+P('M-63 29H60','none','#f4eed6',3)+'<g data-action-motion="" transform="translate('+(on?26:-27)+' -8)">'+P('M-36-2l31-2 11-25 10 0-3 25 30 4 5 7-40 4-22 22-9 0 9-22-23-3z','#f0e7cd','#5a7283',2)+'</g>';break;
 case 'growth': for(let i=0;i<4;i++){let h=18+i*(on?19:7);a+=R(-78+i*41,49-h,28,h,i===3?G:B,4)}a+=P('M-83 52H82','none','#f5e5b6',3);break;
 case 'drive': a=R(-81,23,162,28,'#746c6f',3)+P('M-76 40H74','none','#eee6cd',2)+'<g data-action-motion="" transform="translate('+(on?13:-13)+' 0)">'+P('M-55 25v-20l19-23h67l24 22v21z','#e6b46b','#754f42',2)+R(-26,-12,43,17,'#9dd2e3',3)+C(-30,24,10,I)+C(32,24,10,I)+'</g>';break;
 case 'watch': a=person(20,0,'#a9b4d5')+R(-83,-46,65,54,'#203b4d',5,'#d1e5e3',2)+R(-77,-40,53,42,'#80bbce',3)+P('M-60-28l18 10-18 10z','#eee7c8');break;
 case 'listen': a=person(0,0,'#99c4ae')+P('M-27-30Q-26-64 0-64T27-30','none','#e2bd79',6)+R(-30,-32,13,29,'#b8d6d2',5)+R(17,-32,13,29,'#b8d6d2',5)+'<g data-action-motion="">'+P('M42-23q19 11 0 22m13-32q31 21 0 41','none','#f3d48b',4)+'</g>';break;
 case 'flower': a=R(-31,22,62,34,'#b59574',5)+P('M0 27V-35M0 3Q-35-18-29 3Q-13 17 0 3M0-5Q29-23 31-8Q17 7 0-5','none','#6d9878',5)+[-1,0,1].map(k=>C(k*15,-35+Math.abs(k)*8,16,'#eaaaac','#d48883')).join('')+C(0,-33,10,'#e6c078');if(on)a+=P('M14-52q21-14 27-1m-22 13q22-13 30 2','none','#f2dbbc',3);break;
 case 'bird': a=P('M-80 32Q-20 12 78 34','none','#9f7f61',11)+P('M-38 2q-4-30 29-34 30 5 43 32-22 25-56 14z','#78b6c4','#537879',2)+C(15,-28,15,'#84c1cf')+P('M26-29l18 7-17 5z','#d9a55a')+C(18,-31,2,I)+P('M-11 16l-4 16m22-17l-4 16','none','#d9a55a',3);break;
 case 'students':a='<g transform="translate(-64 0) scale(.72)">'+person(0,-8,'#9bbad9')+R(-49,28,98,15,'#bc9a69',5)+P('M-21 28l-11-26 27 4 22-4 10 26z','#f1e1b7','#927b55',2)+'</g><g transform="translate(64 0) scale(.72)">'+person(0,-8,'#85bda9')+R(-49,28,98,15,'#bc9a69',5)+P('M-21 28l-11-26 27 4 22-4 10 26z','#f1e1b7','#927b55',2)+'</g>';if(on)a+=P('M-48-38q8-9 16 0M79-38q8-9 16 0','none','#f6d385',3);break;
 case 'opinion':a=person(-20,2,'#a0b4d6')+R(6,-60,65,40,'#e5edd7',12)+P('M14-20l-11 12 22-12z','#e5edd7');if(on)a+=P('M18-42l7 8 14-15','none','#438a6c',4);break;
 case 'think': a=person(-20,2,'#a0b4d6')+C(25,-47,20,'#e6edd5')+C(42,-35,17,'#e6edd5')+C(18,-27,13,'#e6edd5')+C(8,-12,5,'#e6edd5');if(on)a+=P('M16-43l7 8 14-15','none','#438a6c',4);break;
 case 'pizza': a=person(0,-10,'#d1a58b')+R(-75,25,150,20,'#9e8363',6)+C(0,28,27,'#dca45d','#aa7643',2)+C(0,28,21,'#e4ba63')+[-1,0,1].map(k=>C(k*12,25+(k===0?10:-4),4,'#bb7359')).join('');break;
 case 'state': a=person(0,0,'#8abac7')+P('M31-38q18-15 31 0-10 14-31 26-20-15-31-26 13-15 31 0z','#e7a9a8');break;
 default:a=person(0,0)+R(-65,34,130,14,'#a99078',4)
 }return '<g transform="translate('+x+' '+y+')">'+a+'</g>'}
 function art(s,on){let o=board(s),pair=(s.icons||[]).length>1,icons=s.icons||[],labels=s.labels||[],i0=icons[0]||'work';
   if(pair){[0,1].forEach(i=>{let x=28+i*258;o+=R(x,61,246,151,'#355f6a',10,'#88abb5',1.5)+icon(icons[i],on,x+123,135);if(on)o+=T(x+123,245,labels[i]||'',29,i?G:B);});}
   else {o+=R(36,62,488,151,'#355f6a',10,'#88abb5',1.5)+icon(i0,on,280,135);if(on)o+=T(280,245,labels[0]||'',29,G)}
   if(on&&s.tag)o+=T(280,281,s.tag,29,A);return o
 }
 const render=(L,s,on)=>L.one('[data-action-state]').innerHTML=art(s,on);
 const target=(L,s)=>L.piece('target','<svg viewBox="0 0 100 100"><rect width="100" height="100" fill="transparent"/></svg>',s.icons.length>1?[151,75,170,120]:[280,74,180,122],{tap:'Explore the illustration',also:'disabled'});
 function play(L,s){let e=L.one('[data-action-motion]');if(!e)return [];let k=s.icons[0],frames=k==='trip'?[{transform:'translate(-27px,-8px)'},{transform:'translate(26px,-8px)'}]:k==='drive'?[{transform:'translate(-13px,0)'},{transform:'translate(13px,0)'}]:[{transform:'translate(0,0)'},{transform:'translate(8px,-6px)'},{transform:'translate(0,0)'}];return [[e,frames,180,1100]]}
 scene('english-action-state',{set:{title:'',icons:[],labels:[],tag:''},things:['target'],draw:(L,s)=>L.full('<g data-action-state="">'+art(s,false)+'</g>')+target(L,s),states:{neutral:(L,s)=>render(L,s,false),shown:(L,s)=>render(L,s,true)},moves:{show:{from:'neutral',to:'shown',ms:2100,play,cues:(L,s)=>[[1350,()=>render(L,s,true)]]}},cover:s=>'<svg viewBox="0 0 560 300">'+art(s,false)+'</svg>'});
})();
