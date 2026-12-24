const K=scienceKit;
const P='pdl-';
const sky=(p,s)=>K.light(p)+'<defs>'+K.radial(p+'sunlight',[[0,'#ffdf8a',.6],[100,'#ffdf8a',0]],'cx=".88" cy=".15" r=".88"')+K.grad(p+'wall',[[0,'#6d8e8e'],[100,'#2b4d59']],'x2="0" y2="1"')+K.grad(p+'water',[[0,'#b4ecf0'],[30,'#528fa8'],[67,'#1d526b'],[100,'#102c45']],'x2=".2" y2="1"')+K.grad(p+'reflection',[[0,'#edf9ef',.72],[100,'#a4daed',0]],'x2="1" y2="1"')+K.radial(p+'stoneGlow',[[0,'#f5e1b8',.48],[100,'#192d40',.1]])+K.grad(p+'cloud',[[0,'#e6efec',.7],[100,'#426a84',.15]],'x2="0" y2="1"')+'</defs>'+
'<rect width="560" height="300" fill="'+K.url(p+'sky')+'"/><g fill="'+K.url(p+'cloud')+'"><path d="M74 56Q62 37 88 35Q93 18 122 22Q140 4 166 25Q195 18 209 42Q230 39 248 56Z"/><path d="M272 31Q272 15 297 17Q305 6 327 16Q345 10 366 31Z"/></g>'+ '<g fill="#456e7d" opacity=".46">'+Array.from({length:17},(_,i)=>'<path d="M'+(i*35-12)+' 112V'+(64+(i*19%35))+'h'+(18+i%3*6)+'v48Z"/>').join('')+'</g><path d="M195 93V62H254V91M195 62H254" fill="none" stroke="#d3e1d5" stroke-opacity=".7" stroke-width="3"/><path d="M0 116L560 102V300H0Z" fill="'+K.url(p+'floor')+'"/>'+
'<path d="M0 94L560 78V119L0 134Z" fill="'+K.url(p+'wall')+'"/><path d="M0 94L560 78" stroke="#c9ddd4" stroke-width="4"/>'+
'<ellipse cx="310" cy="245" rx="270" ry="104" fill="'+K.url(p+'stoneGlow')+'"/><g fill="#a5c0b3" opacity=".13">'+Array.from({length:85},(_,i)=>'<ellipse cx="'+(i*67%560)+'" cy="'+(129+i*43%171)+'" rx="'+(1+(i%5)*.5)+'" ry=".75"/>').join('')+'</g><g stroke="#524c47" stroke-opacity=".48" fill="none" stroke-width="1.5">'+[-420,-240,-60,100,260,430,610,800,985].map(x=>'<path d="M280 108L'+x+' 300"/>').join('')+[142,166,197,236,283].map(y=>'<path d="M0 '+(y+5)+'L560 '+(y-5)+'"/>').join('')+'</g>'+
'<g fill="#29485a" opacity=".62"><path d="M0 112L0 46H22V88H47V56H73V128Z"/><path d="M560 101V34H538V78H517V54H492V111Z"/></g>'+
'<rect width="560" height="300" fill="'+K.url(p+'sunlight')+'" data-art="warm" opacity="0"/>';
const shape='M105 206C108 186 151 179 192 182C232 159 273 171 300 175C338 159 395 172 397 187C442 191 456 211 420 225C405 242 361 242 337 239C301 254 235 248 207 247C167 254 119 241 121 228C98 223 91 216 105 206Z';
function view(p,cover=false){
 const water=K.group('water','<path d="'+shape+'" transform="translate(0 4)" fill="#162c35" opacity=".55"/><path d="'+shape+'" fill="'+K.url(p+'water')+'" stroke="#bce8e4" stroke-width="1.4"/><path d="M130 200Q220 172 308 190T416 199L355 220Q257 206 175 220Z" fill="'+K.url(p+'reflection')+'"/><path d="M142 211Q205 200 260 209M280 230Q344 222 391 221M225 185Q257 180 289 184" fill="none" stroke="#d5f7f7" stroke-opacity=".7" stroke-width="2.1" stroke-linecap="round"/>','style="transform-box:fill-box;transform-origin:center"');
 const dots=K.group('vapour',K.dust(20,150,153,262,54),'style="opacity:0;transform-box:fill-box;transform-origin:center"');
 const wind=K.group('wind','<path d="M44 151Q90 131 126 146T201 141M65 162Q102 147 135 159M356 126Q411 109 464 119T532 118" fill="none" stroke="#d5f7f7" stroke-width="2.3" stroke-linecap="round" opacity=".7"/>','style="opacity:0"');
 return sky(p)+K.group('wetmark','<path d="'+shape+'" fill="#303b3e" opacity=".17"/>')+water+dots+wind;
}
const sunArt=(p,lit)=>'<defs>'+K.radial(p+'orb',[[0,'#fff9cf'],[55,'#ffd16a'],[100,'#f39731']])+'</defs><g data-art="rays" opacity="'+(lit?1:.35)+'" stroke="#ffd77d" stroke-width="4" stroke-linecap="round">'+Array.from({length:12},(_,i)=>'<path d="M45 6v9" transform="rotate('+i*30+' 45 45)"/>').join('')+'</g><circle cx="45" cy="45" r="24" fill="'+K.url(p+'orb')+'" stroke="#fff5c6" stroke-width="2"/><circle cx="39" cy="37" r="9" fill="#fff7d2" opacity=".52"/>';
const state=(L,s,k)=>{
 K.scale(L,'water','scale('+(k==='wet'?1:k==='smaller'?.62:0)+')');K.opacity(L,'water',k==='dry'?0:1);K.opacity(L,'wetmark',k==='dry'?.20:1);
 K.scale(L,'vapour','translate(0px,0px) scale(1)');K.opacity(L,'vapour',0);
 K.opacity(L,'warm',s.sun&&k!=='wet'?1:0);K.opacity(L,'wind',s.wind?1:0);
 K.opacity(L,'rays',s.sun&&k!=='wet'?1:.35);L.one('#sun').style.visibility=s.sun?'visible':'hidden';L.one('.scScene').style.transform='none';
};
const move=(kind)=>({from:'wet',to:kind==='rise'?'smaller':'dry',
 ms:kind==='slow'?7600:kind==='rise'?3600:5000,
 play:(L,s)=>{
  const ms=kind==='slow'?7600:kind==='rise'?3600:s.sun&&s.wind?2900:s.sun||s.wind?4100:5000;
  const total=kind==='rise'?0.62:0,frames=[{transform:'scale(1)',opacity:1},{transform:'scale('+((1+total)/2)+')',opacity:.92,offset:.48},{transform:'scale('+total+')',opacity:total?1:0}];
  const v=s.wind&&kind!=='slow'?86:36;
  const moves=[[L.one('.scScene'),[{transform:'scale(1)'},{transform:'scale(1.06)',offset:.4},{transform:'scale(1)'}],0,ms],K.key(L,'water',frames,0,ms),K.key(L,'vapour',[{opacity:0,transform:'translate(0,0) scale(.7)'},{opacity:.82,transform:'translate(5px,-17px) scale(1)',offset:.18},{opacity:.46,transform:'translate('+v+'px,-65px) scale(1.5)',offset:.62},{opacity:0,transform:'translate('+v*1.5+'px,-115px) scale(2)'}],100,ms),K.key(L,'wetmark',[{opacity:1},{opacity:total?1:.2}],0,ms)];
  if(s.sun&&kind!=='slow')moves.push(K.key(L,'warm',[{opacity:0},{opacity:1}],0,ms/4),K.key(L,'rays',[{opacity:.35},{opacity:1}],0,ms/4));
  if(s.wind&&kind!=='slow')moves.push(K.key(L,'wind',[{transform:'translateX(-12px)',opacity:.45},{transform:'translateX(12px)',opacity:.85},{transform:'translateX(22px)',opacity:.45}],0,ms));
  return moves;
 },
 cues:(L,s)=>{
  if(kind!=='dry'||!(s.sun||s.wind))return [];
  const ms=s.sun&&s.wind?2900:4100;
  return [...(s.sun?[[ms/4,()=>{K.opacity(L,'warm',1);K.opacity(L,'rays',1)}]]:[]),[ms,()=>state(L,s,'dry')]];
 }
});
scene('puddle',{
 set:{sun:false,wind:false},things:['sun'],
 draw:(L,s)=>L.full('<g stroke="none">'+view(P)+'</g>')+L.piece('sun',K.svg(sunArt(P,false),'0 0 90 90'),[493,8,90,90],{tap:'Sun',also:'disabled'}),
 states:Object.fromEntries(['wet','smaller','dry'].map(k=>[k,(L,s)=>state(L,s,k)])),
 moves:{rise:move('rise'),dry:move('dry'),slow:move('slow')},
 cover:s=>K.svg(view(P+'c')+'<g transform="translate(448 7)">'+sunArt(P+'c',true)+'</g>')
});
