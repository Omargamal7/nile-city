// Reusable focused anatomy demonstrations. Big direct labels, one causal picture per screen.
// Lesson prose and assessment choices remain in their lesson JSONs.
;(()=>{
 const esc=s=>String(s).replace(/&/g,'&amp;').replace(/</g,'&lt;');
 const T=(x,y,text,c='#17324a',n=24,anchor='middle')=>`<text x="${x}" y="${y}" font-family="system-ui,sans-serif" font-weight="750" font-size="${n}" text-anchor="${anchor}" style="fill:${c};stroke:none;stroke-width:0;paint-order:normal">${esc(text)}</text>`;
 const R=(x,y,w,h,fill,stroke='#c4d9e3',rx=12)=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${rx}" fill="${fill}" stroke="${stroke}" stroke-width="2"/>`;
 const C=(x,y,r,fill,stroke='none')=>`<circle cx="${x}" cy="${y}" r="${r}" fill="${fill}" stroke="${stroke}" stroke-width="2"/>`;
 const L=(d,c,w=5)=>`<path d="${d}" stroke="${c}" stroke-width="${w}" fill="none" stroke-linejoin="round" stroke-linecap="round"/>`;
 const arrow=(d,c,end)=>L(d,c,5)+`<path d="${end}" fill="${c}"/>`;
 const blue='#075985',red='#a61d35',green='#166534',gold='#a35a08',purple='#6b21a8';
 const token=(id,x,y,r,c)=>`<g data-focus="${id}">${C(x,y,r,c,'#fff')}</g>`;
 const frame=(title)=>R(9,9,542,282,'#f2f8fa','#94b9c8',18)+R(20,20,520,40,'#dceff4','#b8d5e1',11)+T(280,48,title,'#143a51',27);
 const panel=(x,y,w,h)=>R(x,y,w,h,'#fff','#c4d9e3',13);
 const lungs=(x,y,s=1)=>`<g transform="translate(${x} ${y}) scale(${s})"><path d="M-13 -8C-53 -10 -90 29 -90 75C-90 118 -42 136 -14 107Z" fill="#f8a5b6" stroke="#a61d35" stroke-width="3"/><path d="M13 -8C53 -10 90 29 90 75C90 118 42 136 14 107Z" fill="#f8a5b6" stroke="#a61d35" stroke-width="3"/>${L('M0 -45V0M0 0Q-27 20 -48 52M0 0Q27 20 48 52','#a61d35',6)}</g>`;
 const kidney=(x,y,s=1,mirror=false)=>`<g transform="translate(${x} ${y}) scale(${mirror?-s:s} ${s})"><path d="M0 -52C-43 -52 -61 -18 -49 19C-37 58 9 59 33 29C51 5 22 6 20 -9C18 -24 46 -29 24 -43C16 -50 6 -52 0 -52Z" fill="#d38a66" stroke="#783128" stroke-width="3"/>${L('M-22 -40Q-43 -21 -31 12','#f5c6a2',6)}${L('M19 -8Q2 -2 12 22','#f5dab4',4)}</g>`;
 function airway(k){let o=frame('Air pathway')+panel(26,71,508,207);
  o+=R(37,94,168,53,'#e0f2fe','#7dd3fc')+T(121,126,'Nose / mouth',blue,23);
  o+=L('M205 121H222V146','#7dd3fc',13)+L('M222 146V195','#7dd3fc',13)+T(235,167,'Trachea',blue,24,'start');
  o+=L('M222 195Q178 207 155 235M222 195Q274 207 320 235','#eaa0b1',10)+T(113,205,'Bronchi',red,24);
  o+=L('M155 235L122 253M155 235L182 253M320 235L287 253M320 235L356 253','#eaa0b1',5)+T(233,265,'Bronchioles',red,24);
  o+=panel(386,98,126,145)+T(449,126,'Alveoli',red,24)+[[-23,-10],[5,-25],[25,7],[-9,19]].map(([a,b])=>C(449+a,171+b,18,'#ffe4e6','#a61d35')).join('');
  o+=L('M360 243Q390 223 403 192','#a61d35',3);o+=token('air',k?449:121,k?171:121,9,'#0284c7');
  if(k)o+=arrow('M205 121H222V183','#075985','M222 194l-8 -12h16Z');return o;
 }
 function swap(k){let o=frame('Gas exchange')+panel(26,71,508,207);
  o+=C(145,174,67,'#ffe4e6','#a61d35')+T(145,177,'Air sac',red,25);
  o+=R(389,104,110,143,'#fee2e2','#a61d35',35)+T(444,178,'Blood',red,25);
  o+=arrow('M214 145H377','#be123c','M388 145l-14 -9v18Z')+T(301,132,'O₂ to blood',red,24)+arrow('M389 208H225','#075985','M213 208l14 -9v18Z')+T(301,236,'CO₂ to air sac',blue,24);
  o+=token('oxygen',k?403:201,145,9,'#dc2626')+token('carbon',k?201:403,208,9,'#0284c7');return o;
 }
 function diaphragm(mode,k){const inhaling=mode==='inhale',expanded=inhaling?!!k:!k;let o=frame(inhaling?'Inhalation':'Exhalation')+panel(27,70,506,209);
  const d=expanded?'M128 243Q280 262 432 243':'M128 243Q280 201 432 243';
  o+=R(102,86,356,166,'#f8fafc','#a5c7d2',28)+`<g data-focus="lungPair" style="transform-origin:280px 125px">${lungs(280,127,expanded?1.02:.88)}</g>`;
  o+=`<path data-focus="diaph" d="${d}" stroke="#7c3aed" stroke-width="9" fill="none" stroke-linecap="round"/>`+T(280,274,'Diaphragm',purple,25);
  o+=T(64,140,expanded?'More':'Less',blue,23)+T(64,168,'space',blue,23);
  if(k)o+=inhaling?arrow('M280 73V113','#075985','M280 125l-9 -14h18Z')+T(467,126,'Air in',blue,24):arrow('M280 113V74','#075985','M280 63l-9 14h18Z')+T(467,126,'Air out',blue,24);return o;
 }
 function gills(k){let o=frame('Breathing in water and air')+panel(28,77,246,195)+panel(286,77,246,195);
  o+=T(151,108,'Fish · gills',blue,24)+`<ellipse cx="143" cy="182" rx="72" ry="39" fill="#7dd3fc" stroke="#075985" stroke-width="3"/><path d="M204 182L250 151V213Z" fill="#7dd3fc" stroke="#075985" stroke-width="3"/>${L('M114 156Q98 182 114 206M125 156Q109 182 125 206',red,4)}`+C(92,173,5,'#17324a');
  o+=T(409,108,'Cat · lungs',red,24)+lungs(405,147,.60);
  o+=T(151,249,'Dissolved O₂',blue,23)+T(409,259,'O₂ from air',red,23);
  o+=token('fishO',k?113:45,183,8,'#0284c7')+token('catO',405,k?150:124,8,'#0284c7');return o;
 }
 function absorb(k){let o=frame('Absorption and villi')+panel(27,72,245,206)+panel(288,72,245,206);
  o+=T(150,104,'Smooth wall',gold,24)+T(411,104,'Folded villi',gold,24);
  o+=R(46,146,208,50,'#f9dc8c','#a35a08',6)+L('M49 151H251','#a35a08',4)+L('M55 212H246','#b91c1c',8);
  const folded='M306 196V176Q327 121 348 176Q369 121 390 176Q411 121 432 176Q453 121 474 176Q495 121 516 176V196Z';
  o+=`<path d="${folded}" fill="#f9dc8c" stroke="#a35a08" stroke-width="4"/>`+L('M309 212H515','#b91c1c',8);
  o+=T(280,255,'Blood vessels',red,24)+T(280,283,'Nutrients',green,24);
  [327,369,411,453,495].forEach((x,i)=>o+=token('n'+i,x,k?212:132,7,'#16a34a'));
  [100,196].forEach((x,i)=>o+=token('smooth'+i,x,k?212:132,7,'#16a34a'));return o;
 }
 function liver(k){let o=frame('Nutrients and the liver')+panel(27,73,508,205);
  o+=R(56,113,126,88,'#f8e3a7','#a35a08',21)+T(119,146,'Small','#784307',24)+T(119,173,'intestine','#784307',24);
  o+=arrow('M182 156H290','#b91c1c','M306 156l-15 -9v18Z')+T(242,132,'Blood',red,23);
  o+=`<path d="M305 125Q400 75 484 109C514 139 504 200 438 212C355 226 310 188 305 159Z" fill="#9b4c2d" stroke="#783128" stroke-width="3"/>`+T(411,153,'Liver','#fff',29);
  o+=T(407,232,'Store / process',red,23)+T(280,256,'Absorbed nutrients',green,24);
  o+=token('nut',k?401:186,k?174:156,10,'#16a34a');if(k)o+=C(436,174,7,'#85e092')+C(451,174,7,'#85e092');return o;
 }
 function bile(k){let o=frame('Bile and fat droplets')+panel(28,75,504,202);
  o+=T(143,113,'Large fat droplet',gold,23)+C(143,184,48,'#f6b73e','#a35a08');
  o+=arrow('M206 184H347','#4d7c0f','M359 184l-15 -9v18Z')+T(280,163,'Bile',green,25);
  o+=T(418,113,k?'Smaller droplets':'Fat droplets',gold,23);
  o+=`<g data-focus="fatLarge" style="opacity:${k?0:1}">${C(418,184,42,'#f6b73e','#a35a08')}</g>`;
  o+=`<g data-focus="fatSmall" style="opacity:${k?1:0};transform-origin:418px 184px">${[[385,156],[431,155],[460,186],[399,199],[440,220]].map(([x,y])=>C(x,y,17,'#f6b73e','#a35a08')).join('')}</g>`;
  o+=token('bile',k?418:280,k?184:119,10,'#65a30d')+T(280,258,'Fat is not fully digested',gold,23);return o;
 }
 function filter(k){let o=frame('Kidneys filter blood')+panel(27,73,506,207);
  o+=kidney(280,150,1.1)+arrow('M58 139H213','#b91c1c','M224 139l-14 -9v18Z')+T(133,119,'Blood in',red,24);
  o+=arrow('M337 139H497','#b91c1c','M511 139l-14 -9v18Z')+T(425,119,'Blood returns',red,24);
  o+=arrow('M280 208V244','#a35a08','M280 256l-9 -14h18Z')+T(156,241,'Waste + water',gold,23)+T(420,241,'Extra salts',gold,23);
  o+=token('good',k?492:63,139,9,'#b91c1c')+token('waste',k?280:76,k?244:139,9,'#eab308');return o;
 }
 function urine(k){let o=frame('Urine pathway')+panel(27,72,506,206);
  o+=kidney(167,126,.7)+kidney(393,126,.7,true)+T(280,102,'Kidneys',red,25);
  o+=L('M184 155Q197 184 250 208','#c58d16',6)+L('M376 155Q363 184 310 208','#c58d16',6)+T(126,189,'Ureters',gold,24)+T(433,189,'Ureters',gold,24);
  o+=`<ellipse cx="280" cy="216" rx="54" ry="23" fill="${k?'#f4cb45':'#fff4c4'}" stroke="#a35a08" stroke-width="3"/>`+T(280,224,'Bladder',gold,24)+L('M280 239V261','#c58d16',7)+T(371,267,'Urethra',gold,24);
  o+=token('u1',k?260:184,k?234:155,5,'#eab308')+token('u2',k?300:376,k?234:155,5,'#eab308');return o;
 }
 function co2(k){let o=frame('Another excreted waste')+panel(27,73,506,206)+lungs(280,145,.93);
  o+=arrow('M280 127V83','#075985','M280 72l-9 14h18Z')+T(420,116,'CO₂ leaves',blue,24)+T(420,145,'via lungs',blue,24)+T(111,251,'Not urine',gold,24);
  o+=token('gas',280,k?82:152,10,'#0284c7');return o;
 }
 function art(s,k){return ({airway,swap,inhale:q=>diaphragm('inhale',q),exhale:q=>diaphragm('exhale',q),gills,absorb,liver,bile,filter,urine,co2})[s.mode]?.(k)||airway(k)}
 const move=(L,id,points,ms=2200)=>{const e=L.one('[data-focus="'+id+'"]');return e?[e,points.map(([x,y],i)=>({transform:`translate(${x}px,${y}px)`,offset:i/(points.length-1)})),0,ms]:null};
 function tracks(L,s){let plans={airway:[['air',[[0,0],[110,0],[110,74],[245,130],[328,50]]]],swap:[['oxygen',[[0,0],[202,0]]],['carbon',[[0,0],[-202,0]]]],gills:[['fishO',[[0,0],[68,0]]],['catO',[[0,0],[0,26]]]],absorb:[...Array.from({length:5},(_,i)=>['n'+i,[[0,0],[0,80]]]),...Array.from({length:2},(_,i)=>['smooth'+i,[[0,0],[0,80]]])],liver:[['nut',[[0,0],[115,0],[215,18]]]],bile:[['bile',[[0,0],[0,48],[138,65]]]],filter:[['good',[[0,0],[217,0],[429,0]]],['waste',[[0,0],[204,0],[204,105]]]],urine:[['u1',[[0,0],[37,33],[76,79]]],['u2',[[0,0],[-37,33],[-76,79]]]],co2:[['gas',[[0,0],[0,-70]]]]};
  if(s.mode==='inhale'||s.mode==='exhale'){const inb=s.mode==='inhale',e=L.one('[data-focus="lungPair"]'),d=L.one('[data-focus="diaph"]');return [[e,[{transform:'scale(1)'},{transform:inb?'scale(1.16)':'scale(.86)'}],0,2200],[d,[{d:inb?'path("M128 243Q280 201 432 243")':'path("M128 243Q280 262 432 243")'},{d:inb?'path("M128 243Q280 262 432 243")':'path("M128 243Q280 201 432 243")'}],0,2200]].filter(a=>a[0])}
  const parts=(plans[s.mode]||[]).map(([id,points])=>move(L,id,points)).filter(Boolean);
  if(s.mode==='bile'){
   const big=L.one('[data-focus="fatLarge"]'),small=L.one('[data-focus="fatSmall"]');
   if(big&&small){parts.push([big,[{opacity:1,offset:0},{opacity:1,offset:.55},{opacity:0,offset:1}],0,2200]);parts.push([small,[{opacity:0,transform:'scale(.35)',offset:0},{opacity:0,transform:'scale(.35)',offset:.5},{opacity:1,transform:'scale(1)',offset:1}],0,2200]);}
  }return parts;
 }
 function render(L,s,k){L.one('[data-focused-body]').innerHTML=art(s,k)}
 const transparent='<svg viewBox="0 0 100 100" aria-hidden="true"><rect width="100" height="100" fill="transparent"/></svg>';
 scene('g6sc-focused-body',{set:{mode:'airway'},things:['diaphragm','villus','kidney'],draw:(L,s)=>L.full('<g data-focused-body>'+art(s,0)+'</g>')+
  L.piece('diaphragm',transparent,[280,211,300,58],{tap:'Diaphragm',also:'disabled'})+
  L.piece('villus',transparent,[411,119,215,85],{tap:'Villi surface',also:'disabled'})+
  L.piece('kidney',transparent,[280,99,125,112],{tap:'Kidney',also:'disabled'}),
  states:{neutral:(L,s)=>render(L,s,0),shown:(L,s)=>render(L,s,1)},moves:{focus:{from:'neutral',to:'shown',ms:2200,play:tracks}},cover:s=>'<svg viewBox="0 0 560 300">'+art(s,0)+'</svg>'});
})();
