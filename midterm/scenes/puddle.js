// A football training ground. A real 3D-rendered pitch is behind the reusable water and wind simulation.
const K=scienceKit,P='pdl2-';
const PUDDLE='M-108 0C-113-15-75-29-45-26C-13-36 12-29 31-29C64-32 80-22 87-15C112-10 119 7 99 16C83 29 64 28 39 26C-1 35-14 27-35 29C-62 32-102 20-99 12C-109 10-113 5-108 0Z';
function view(p){
 const defs='<defs>'+K.grad(p+'water',[[0,'#c5f4ec'],[19,'#88c2d1'],[58,'#467e83'],[100,'#283f58']],'x2=".22" y2="1"')+K.grad(p+'ref',[[0,'#dbeadf',.55],[100,'#31576b',0]],'x2=".5" y2="1"')+K.radial(p+'sunlight',[[0,'#ffe497',.56],[100,'#ffc874',0]],'cx=".9" cy=".07" r=".95"')+K.radial(p+'cool',[[0,'#6a8ea4',.08],[100,'#253e6b',.4]])+K.radial(p+'waterShadow',[[0,'#0d2d2e',.6],[100,'#0d2d2e',0]])+'</defs>';
 const water=K.group('water','<g transform="translate(280 213) scale(.94 .69)"><ellipse cx="0" cy="4" rx="110" ry="35" fill="'+K.url(p+'waterShadow')+'"/><path d="'+PUDDLE+'" fill="'+K.url(p+'water')+'" stroke="#dae8cf" stroke-opacity=".55" stroke-width="1.1"/><path d="M-95 -7Q-37-28 23-18T91 -12L59 2Q-12-12-75 4Z" fill="'+K.url(p+'ref')+'"/><g fill="none" stroke="#ebf8e9" opacity=".64"><ellipse cx="-19" cy="-5" rx="23" ry="6"/><ellipse cx="-19" cy="-5" rx="34" ry="9" opacity=".4"/><path stroke-linecap="round" stroke-width="1.3" d="M-82 4Q-51-1-28 3M19 12Q48 8 78 10M-4-19Q23-20 45-16"/></g></g>','style="transform-box:fill-box;transform-origin:center"');
 const dots=Array.from({length:3},(_,i)=>K.group('vapour'+i,K.dust(9,204+i*12,200,135,18,'#e7ffff'),'style="opacity:0;transform-box:fill-box;transform-origin:center"')).join('');
 const sun=K.group('warm','<rect width="560" height="300" fill="'+K.url(p+'sunlight')+'"/>','style="opacity:0"');
 const cool=K.group('cool','<rect width="560" height="300" fill="'+K.url(p+'cool')+'"/>');
 const wind=K.group('wind','<path d="M25 183Q67 160 117 177T190 166M362 159Q409 141 450 153T540 144M55 198Q98 189 135 196" fill="none" stroke="#dcefeb" stroke-width="2.1" stroke-linecap="round" opacity=".8"/>','style="opacity:0"');
 return defs+K.plate('pitch')+cool+sun+water+dots+wind;
}
const sunArt=p=>'<defs>'+K.radial(p+'orb',[[0,'#fff8cf'],[55,'#ffd16a'],[100,'#f39731']])+'</defs><g data-art="rays" opacity=".35" stroke="#ffd77d" stroke-width="4" stroke-linecap="round">'+Array.from({length:12},(_,i)=>'<path d="M45 6v9" transform="rotate('+i*30+' 45 45)"/>').join('')+'</g><circle cx="45" cy="45" r="24" fill="'+K.url(p+'orb')+'" stroke="#fff5c6" stroke-width="2"/><circle cx="39" cy="37" r="9" fill="#fff7d2" opacity=".52"/>';
const elapsed=s=>s.sun||s.wind?85:255;
function state(L,s,k){
 K.scale(L,'water','scale('+(k==='wet'?1:k==='smaller'?.63:0)+')');K.opacity(L,'water',k==='dry'?0:1);
 for(let i=0;i<3;i++){K.scale(L,'vapour'+i,'translate(0,0) scale(1)');K.opacity(L,'vapour'+i,0)}
 K.opacity(L,'cool',s.sun&&k!=='wet'?0:1);K.opacity(L,'warm',s.sun&&k!=='wet'?1:0);K.opacity(L,'wind',s.wind?1:0);
 K.opacity(L,'rays',s.sun&&k!=='wet'?1:.35);L.one('#sun').style.visibility=s.sun?'visible':'hidden';
 L.one('#watch').style.opacity=k==='wet'?0:1;K.scale(L,'clockHand','rotate('+(k==='dry'?elapsed(s):k==='smaller'?38:0)+'deg)');
 L.one('.pkBack').style.transform='none';
}
function movement(kind,ms){
 return {from:'wet',to:kind==='rise'?'smaller':'dry',ms,
 play:(L,s)=>{
  const to=kind==='rise'?.63:0,fast=kind==='dry'&&(s.sun||s.wind);
  const spread=kind==='rise'?48:fast?105:30;
  const moves=[[L.one('.pkBack'),[{transform:'scale(1)'},{transform:'scale(1.23) translateY(-4%)',offset:.30},{transform:'scale(1.23) translateY(-4%)',offset:.72},{transform:'scale(1)'}],0,ms],
  K.key(L,'water',[{transform:'scale(1)',opacity:1},{transform:'scale(.92)',opacity:1,offset:.18},{transform:'scale('+((1+to)/2)+')',opacity:.92,offset:.55},{transform:'scale('+to+')',opacity:to?1:0}],0,ms),
  [L.one('#watch'),[{opacity:0},{opacity:1,offset:.10},{opacity:1}],0,ms],
  K.key(L,'clockHand',[{transform:'rotate(0deg)'},{transform:'rotate('+(kind==='rise'?38:fast?85:255)+'deg)'}],0,ms)];
  for(let i=0;i<3;i++){const begin=ms*(.03+i*.22),end=ms*(.46+i*.25);moves.push(K.key(L,'vapour'+i,[{opacity:0,transform:'translate(0,0) scale(.75)'},{opacity:.95,transform:'translate(0,-10px) scale(1)',offset:.2},{opacity:.61,transform:'translate('+spread*.35+'px,-38px) scale(1.5)',offset:.48},{opacity:0,transform:'translate('+spread+'px,-100px) scale(2.1)'}],begin,end))}
  if(fast&&s.sun)moves.push(K.key(L,'warm',[{opacity:0},{opacity:1,offset:.19},{opacity:1}],0,ms),K.key(L,'cool',[{opacity:1},{opacity:0,offset:.19},{opacity:0}],0,ms),K.key(L,'rays',[{opacity:.35},{opacity:1,offset:.19},{opacity:1}],0,ms));
  if(fast&&s.wind)moves.push(K.key(L,'wind',[{transform:'translateX(-10px)',opacity:.45},{transform:'translateX(16px)',opacity:1,offset:.34},{transform:'translateX(26px)',opacity:.45,offset:.67},{transform:'translateX(35px)',opacity:.8}],0,ms));
  return moves;
 }};
}
scene('puddle',{
 set:{sun:false,wind:false},things:['sun'],
 draw:(L,s)=>L.full('<g stroke="none">'+view(P)+'</g>')+L.piece('watch',K.svg(K.watch(P+'w'),'0 0 88 88'),[48,8,80,80],{shown:false})+L.piece('sun',K.svg(sunArt(P),'0 0 90 90'),[493,8,90,90],{tap:'Sun',also:'disabled'}),
 states:Object.fromEntries(['wet','smaller','dry'].map(k=>[k,(L,s)=>state(L,s,k)])),
 moves:{rise:movement('rise',4800),dry:movement('dry',4300),slow:movement('slow',8400)},
 cover:s=>K.svg(view(P+'c'))
});
