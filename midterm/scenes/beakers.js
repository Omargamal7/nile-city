const K=scienceKit,P='bk-';
const defs=p=>'<defs>'+K.grad(p+'room',[[0,'#142839'],[65,'#466271'],[100,'#78969b']],'x2="0" y2="1"')+K.grad(p+'bench',[[0,'#625c56'],[50,'#3b3b42'],[100,'#1c2635']],'x2="0" y2="1"')+K.grad(p+'glass',[[0,'#e4fbff',.68],[18,'#9ddcec',.12],[50,'#dceeff',.08],[82,'#a7dfef',.16],[100,'#e0f8f7',.7]])+K.grad(p+'water',[[0,'#9ee9ec',.8],[40,'#278eab',.86],[100,'#176b9f',.94]],'x2=".15" y2="1"')+K.grad(p+'rim',[[0,'#395c74'],[22,'#f7ffff'],[60,'#70abbc'],[100,'#c9f6f1']])+K.grad(p+'plastic',[[0,'#e0f9fa',.68],[50,'#96c8e9',.43],[100,'#d9ffff',.85]],'x2=".1" y2="1"')+K.radial(p+'shadow',[[0,'#02090e',.8],[100,'#02090e',0]])+K.radial(p+'halo',[[0,'#ffc97e',.5],[100,'#ffc97e',0]])+'</defs>';
const positions=s=>s.count===1?[280]:[158,365];
const isCovered=(s,i)=>!!s.lid&&i===positions(s).length-1;
function beaker(p,i,x){
 const water=K.group('water'+i,'<path d="M-63 153Q0 169 63 153L58 226Q0 247 -58 226Z" fill="'+K.url(p+'water')+'"/><ellipse cy="153" rx="63" ry="11" fill="#8ddde2" stroke="#c9faff" stroke-width="1.6"/><path d="M-50 172V217M-43 177V208" stroke="#dcf9ff" stroke-width="2" stroke-linecap="round" opacity=".43"/>','style="transform-box:fill-box;transform-origin:50% 100%"');
 const inner=K.group('inner'+i,K.dust(14,-48,108,96,40),'style="opacity:0;transform-box:fill-box;transform-origin:center"');
 const outer=K.group('outer'+i,K.dust(12,-45,65,90,63),'style="opacity:0;transform-box:fill-box;transform-origin:center"');
 const drops=K.group('drops'+i,Array.from({length:8},(_,n)=>'<path d="M'+(-40+n*11)+' 109q-4 7 0 9q5 -2 0 -9" fill="#bde8f5" opacity=".85"/>').join(''),'opacity="0"');
 return '<g transform="translate('+x+' 0)">'+K.shadow(0,249,92,16,p+'shadow')+'<path d="M-71 91L-64 224Q0 249 64 224L71 91Z" fill="#b8f2ff" opacity=".09"/>'+water+inner+
 '<path d="M-71 91L-64 224Q0 249 64 224L71 91Z" fill="'+K.url(p+'glass')+'" stroke="#bddfea" stroke-width="2"/><path d="M-56 102L-51 218M49 105L45 223" fill="none" stroke="#f5ffff" stroke-width="3" stroke-linecap="round" opacity=".67"/><path d="M-61 151Q0 161 61 151" fill="none" stroke="#e8c874" stroke-width="1.7" stroke-dasharray="5 5" opacity=".85"/>'+
 '<g stroke="#def0ee" stroke-width="1.7" opacity=".7">'+Array.from({length:5},(_,n)=>'<path d="M42 '+(117+n*22)+'h'+(n%2?8:14)+'"/>').join('')+'</g><ellipse cy="91" rx="71" ry="13" fill="none" stroke="'+K.url(p+'rim')+'" stroke-width="4"/><path d="M-62 227Q0 248 62 227" stroke="#effcff" stroke-opacity=".65" fill="none" stroke-width="3"/>'+drops+outer+'</g>';
}
function room(p,s){
 const bg=defs(p)+'<rect width="560" height="300" fill="'+K.url(p+'room')+'"/><rect x="184" y="8" width="192" height="67" rx="8" fill="#142d40" stroke="#789eab" stroke-width="2"/><path d="M196 17H364V66H196Z" fill="#a1d8ef"/><path d="M196 55L223 39 249 51 276 30 306 50 364 41V66H196Z" fill="#537e91"/><circle cx="338" cy="31" r="10" fill="#ffe0a0"/><path d="M280 17V66" stroke="#34495a" stroke-width="3"/><path d="M0 220L560 220V300H0Z" fill="'+K.url(p+'bench')+'"/><path d="M0 221H560" stroke="#a7a59d" stroke-width="2"/><path d="M0 275H560" stroke="#94a2a3" opacity=".18"/><ellipse cx="315" cy="135" rx="220" ry="160" fill="'+K.url(p+'halo')+'"/>';
 return bg+K.group('night','<rect width="560" height="300" fill="#091a46" opacity=".48"/><path d="M196 17H364V66H196Z" fill="#1e365a"/><path d="M338 22a11 11 0 1 0 10 16a12 12 0 0 1 -10 -16" fill="#fff1bc"/><path d="M208 27l2 0m25 9h2m37 -12h2m39 9h2" stroke="#ecf3ff" stroke-width="2"/>','style="opacity:0"')+K.group('glassGroup',positions(s).map((x,i)=>beaker(p,i,x)).join(''),'style="transform-box:fill-box;transform-origin:center"');
}
const lidArt=p=>'<defs>'+K.grad(p+'wrap',[[0,'#e3f8fa',.75],[40,'#b6dcea',.45],[100,'#e8faff',.85]],'x2="0.5" y2="1"')+'</defs><path d="M4 38Q80 16 156 38L151 65Q80 83 9 65Z" fill="'+K.url(p+'wrap')+'" stroke="#e0f7f7" stroke-width="1.5"/><ellipse cx="80" cy="39" rx="75" ry="13" fill="#dbf0f4" opacity=".52"/><path d="M10 40Q65 54 150 39M15 49Q90 66 148 48M21 62L17 45M140 60L145 42" fill="none" stroke="#f2ffff" stroke-width="1.5" opacity=".82"/><path d="M8 58Q80 76 152 58" fill="none" stroke="#c89147" stroke-width="4" stroke-linecap="round"/>';
const lidX=s=>positions(s).at(-1);
const lidTransform=s=>'translate('+((lidX(s)-470)/154*100)+'%, '+(22/86*100)+'%)';
function state(L,s,k){
 positions(s).forEach((x,i)=>{
  const covered=k!=='open'&&isCovered(s,i);
  K.scale(L,'water'+i,'scaleY('+(k==='lower'&&!covered?.42:1)+')');
  K.opacity(L,'inner'+i,k==='lower'&&covered?.65:0);K.scale(L,'inner'+i,'translate(0,0)');
  K.opacity(L,'outer'+i,0);K.scale(L,'outer'+i,'translate(0,0)');
  K.opacity(L,'drops'+i,k==='lower'&&covered?1:0);
 });
 const cap=L.one('#lid');cap.style.transform=k==='open'?'translate(0,0)':lidTransform(s);cap.style.visibility=s.lid?'visible':'hidden';
 K.opacity(L,'night',0);K.scale(L,'glassGroup','scale(1)');L.one('.scScene').style.transform='none';
}
scene('beakers',{
 set:{count:2,lid:true},things:['lid'],
 draw:(L,s)=>L.full('<g stroke="none">'+room(P,s)+'</g>')+L.piece('lid',K.svg(lidArt(P),'0 0 160 88'),[470,28,154,86],{tap:'Plastic wrap',also:'disabled'}),
 states:Object.fromEntries(['open','covered','lower'].map(k=>[k,(L,s)=>state(L,s,k)])),
 moves:{
  cover:{from:'open',to:'covered',ms:1800,play:(L,s)=>s.lid?[[L.one('#lid'),[{transform:'translate(0,0) rotate(-9deg)'},{transform:lidTransform(s)+' translateY(-14%) rotate(2deg)',offset:.7},{transform:lidTransform(s)}],0,1800]]:[]},
  days:{from:'covered',to:'lower',ms:6300,play:(L,s)=>{
   const moves=[K.key(L,'night',[{opacity:0},{opacity:.93,offset:.22},{opacity:0,offset:.45},{opacity:.93,offset:.69},{opacity:0}],0,6300)];
   positions(s).forEach((_,i)=>{
    if(!isCovered(s,i))moves.push(K.key(L,'water'+i,[{transform:'scaleY(1)'},{transform:'scaleY(.79)',offset:.38},{transform:'scaleY(.62)',offset:.72},{transform:'scaleY(.42)'}],0,6300),K.key(L,'outer'+i,[{opacity:0,transform:'translateY(0)'},{opacity:.65,transform:'translateY(-10px)',offset:.24},{opacity:.3,transform:'translateY(-36px)',offset:.61},{opacity:0,transform:'translateY(-58px)'}],300,5800));
    else moves.push(K.key(L,'inner'+i,[{opacity:0},{opacity:.65,offset:.6},{opacity:.65}],0,6300),K.key(L,'drops'+i,[{opacity:0},{opacity:1}],1500,6300));
   });return moves;
  }},
  trapped:{from:'lower',to:'lower',ms:4300,play:(L,s)=>{
   const moves=[[L.one('.scScene'),[{transform:'scale(1)'},{transform:'scale(1.05)',offset:.3},{transform:'scale(1)',offset:1}],0,4300]];
   positions(s).forEach((_,i)=>{
    if(isCovered(s,i))moves.push(K.key(L,'inner'+i,[{opacity:.6,transform:'translateY(0)'},{opacity:.96,transform:'translateY(-12px)',offset:.25},{opacity:.7,transform:'translateY(0)',offset:.49},{opacity:.96,transform:'translateY(-9px)',offset:.74},{opacity:.65,transform:'translateY(0)'}],0,4300));
    else moves.push(K.key(L,'outer'+i,[{opacity:0,transform:'translateY(12px)'},{opacity:.65,transform:'translateY(0)',offset:.2},{opacity:0,transform:'translateY(-46px)'}],0,4300));
   });return moves;
  }}
 },
 cover:s=>K.svg(room(P+'c',s)+(s.lid?'<g transform="translate('+(lidX(s)-80)+' 55)">'+lidArt(P+'c')+'</g>':''))
});
