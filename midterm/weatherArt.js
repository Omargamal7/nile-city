// Lesson illustrations. All geometry is local so two scenes may appear side by side.
function weatherPitch(mode='start'){
 const labels={
  start:'A football boot and a zipped kit bag beside the pitch. A cloud is moving across the sun.',
  rain:'Raindrops ripple in puddles on the pitch. A yellow hooded raincoat is ready to wear.',
  dry:'Bright sun above the dry pitch. A football and a bottle of water wait beside the goal.',
  years:'Several years of summer records. Sunshine appears again and again, with an occasional rainy day.',
  kite:'A striped kite flies above the beach. Ribbons and waving palm leaves show the direction of the wind.',
  snow:'Snow falls on a mountain range. Snow rests on evergreen branches beside a small cabin.'
 };
 if(!Object.hasOwn(labels,mode))mode='start';
 const ink='#163553', paper='#fffdf4', lemon='#ffdc50', melon='#ff7163', 
  list=(n,f)=>Array.from({length:n},(_,i)=>f(i)).join(''),
  p=(d,c='none',w=3,s=ink)=>`<path d="${d}" fill="${c}" stroke="${s}" stroke-width="${w}"/>`,
  r=(x,y,w,h,c,b=0,t=3,s=ink)=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${b}" fill="${c}" stroke="${s}" stroke-width="${t}"/>`,
  dot=(x,y,a,c,t=0,b=a)=>`<ellipse cx="${x}" cy="${y}" rx="${a}" ry="${b}" fill="${c}" stroke="${ink}" stroke-width="${t}"/>`,
  g=(x,y,k,art,ang=0)=>`<g transform="translate(${x} ${y}) rotate(${ang}) scale(${k})">${art}</g>`,
  sun=(x,y,k)=>g(x,y,k,list(12,i=>g(0,0,1,p('M0-30v-7','none',5,'#ffad2c'),i*30))+dot(0,0,23,'#ffab29',3.5)+dot(-2,-3,19,lemon)+p('M-14-6Q-11-13-5-14','none',4,paper)),
  cloud=(x,y,k,dark=false)=>g(x,y,k,p('M-43 14C-64 14-66-17-43-18Q-38-36-17-28C-4-58 35-43 34-18C57-20 64 14 41 14Z',dark?'#7da2c9':'#cbebfc',3)+p('M-46 5C-61 5-61-16-41-15Q-36-32-15-25C-2-54 33-40 30-13C53-18 60 5 40 5Z',dark?'#b3cfe2':paper,0)),
  wind=(x,y,k)=>g(x,y,k,p('M0 0h52c17 0 14-20 3-16q-5 2-4 7M19 10h77q13 0 13 10c0 11-15 12-16 2M77 0h44','none',4,paper)),
  sky=r(0,0,560,212,mode==='rain'?'#77a8cf':mode==='snow'?'#7eb3d6':'#8ee2f6',0,0),
  shadows=(x,y,a)=>dot(x,y,a,'#108869',0,8),
  ball=(x,y,k)=>g(x,y,k,dot(0,0,29,'#ccddee',3.5)+dot(-3,-4,24,paper)+p('M-11-2L-3-12L9-7L9 5L-4 9Z M-15-24L-4-28L7-27L-1-22Z M25-13L28 1L22-4Z M9 27L16 17L23 17L18 23Z M-22 17L-11 17L-9 26Z M-27-8L-22-2L-28 7Z',ink,1.6)+p('M-1-22L-3-12M9-7L22-4M9 5L16 17M-4 9L-11 17M-11-2L-22-2','none',1.9),-13),
  bag=g(360,102,1,p('M-30-8C-30-65 30-65 30-8','none',12)+p('M-30-8C-30-65 30-65 30-8','none',5,lemon)+r(-83,-18,168,83,'#6044c4',18,4)+r(-78,-14,157,60,'#9a81f8',14,0)+r(-92,2,44,61,'#7b63d8',11,3)+r(51,0,42,63,'#7b63d8',11,3)+p('M-45 2H48M32 2V13M-90 18H-51M53 18H91','none',3)+r(-47,-17,13,82,'#283c67',4)+r(31,-17,13,82,'#283c67',4)+p('M-14 16Q0 21 14 16V32Q13 43 0 49Q-14 42-14 32Z',lemon,2.5)+p('M-6 31l5 5 9-11','none',4)),
  boot=g(439,166,.82,p('M-45-26L-22-29Q-9-9 24-3Q44-1 43 12Q42 21 29 21H-43Q-53 15-45-26Z',melon,4)+r(-47,13,90,10,paper,5)+p('M-33 23v5M-15 23v5M19 23v5M34 23v5','none',6)+p('M-15-17l-6 8M-5-10l-5 7M5-6l-4 6','none',4,paper)),
  coat=g(392,113,.94,p('M-39-50Q-44-98 0-98Q44-98 39-50L63-36L89 34L62 46L46 9L48 77H-48L-46 9L-62 46L-89 34L-63-36Z',lemon,4)+p('M-39-50Q-34-82 0-82Q34-82 39-50L0-26Z','#f39132',3)+p('M-24-52Q0-62 24-52L0-34Z',ink,1)+p('M-45-27L-48 67H47L46 77H-48L-46 9L-62 46L-89 34L-86 25L-65 32Z M45-27L67 31L85 23L89 34L62 46L45 8Z','#ffac33',0)+p('M0-25V76M-26 21L-39 37M26 21L39 37M-11-31V-13M11-31V-13','none',4)+p('M-84 19L-56 30M84 19L56 30M-44 53H-5M44 53H5','none',7,paper)+r(14,-4,20,13,'#14bba7',4),4),
  flag=(x,y)=>g(x,y,1,p('M0 0V-39')+p('M0-40L29-33L0-24Z',melon,2));
 function field(){
  const wet=mode==='rain';
  const ground=r(0,115,560,97,wet?'#2ab799':'#47d99e',0,0)+list(5,i=>g(122*i,0,1,p('M0 115H56L37 212H-26Z',wet?'#2cae99':'#32c38e',0)))+
   p('M0 123H560M0 192H197L159 131H0M0 171H106L95 131M260 123L252 212','none',3.5,'#e8fff6')+
   '<ellipse cx="258" cy="158" rx="51" ry="22" fill="none" stroke="#effffa" stroke-width="3"/>';
  const goal=g(47,84,1,p('M-18 50L0 0H98L115 50Z','#c4e6e5',3)+list(9,i=>g(i*12,0,1,p('M0 0V54','none',1.7,paper)))+list(4,i=>g(0,11*i,1,p('M-2 10H100','none',1.8,paper)))+p('M0 57V0H98V57','none',10)+p('M0 57V0H98V57','none',5,paper));
  const distant=list(17,i=>g(i*36,110,1,r(-12,-14-(i%5)*5,34,25+(i%5)*5,'#5da2bd',3,0)+r(-6,-9-(i%5)*5,7,8,'#97cbe0',1,0)+r(5,-9-(i%5)*5,7,8,'#97cbe0',1,0)))+
   list(13,i=>dot(i*47,112,33,i%2?'#168d71':'#11786d',0,17+(i%3)*3));
  const puddles=list(4,i=>g(62+i*154,167+(i%2)*28,1,dot(0,0,46,'#87e3ee',0,7)+p('M-26-2H3M-2 3h23','none',2.5,paper)));
  const drips=list(34,i=>g((i*67+17)%560,39+(i*37)%116,1,p('M0 0l-6 13','none',2.8,'#c8f5ff')));
  const kit=wet?coat:mode==='start'?bag+boot:g(412,140,.9,r(-14,-47,28,20,'#cf593f',4)+p('M-14-28Q-25-24-25-9V39Q-25 51-13 51H13Q25 51 25 39V-9Q25-25 14-28Z','#6de0fa',4)+r(-25,-4,50,32,'#3268c4',5)+p('M2-2L-8 13H0L-2 24L12 8H4Z',paper,0)+p('M-13-18v7','none',4,paper),6);
  return sky+(wet?cloud(91,30,1.45,true)+cloud(270,20,1.5,true)+cloud(460,34,1.7,true):sun(104,45,1)+cloud(485,35,.75)+cloud(mode==='start'?164:221,55,mode==='start'?1:.56)+wind(306,33,.68))+
   distant+ground+goal+flag(191,126)+flag(523,126)+(wet?puddles+drips:'')+shadows(389,180,wet?66:101)+shadows(236,187,40)+kit+ball(233,159,.98);
 }
 function records(){
  const card=(x,y,a,i)=>g(x,y,1,r(-72,-70,147,154,'#5587ae',14,0)+r(-74,-78,146,151,paper,13,3.5)+r(-74,-78,146,36,['#9070ec',melon,'#2dbb9b'][i],10)+p('M-73-55V-43H71V-55', ['#9070ec',melon,'#2dbb9b'][i],0)+p('M-74-43H72')+
    [ -41,0,41 ].map(n=>r(n-5,-86,10,21,'#dfedf6',5,2.6)).join('')+sun(-1,-6,.74)+(i===1?cloud(16,5,.44):'')+
    list(4,j=>g(-50+33*j,44,1,r(-14,-15,28,31,'#dff5f3',5,0)+(i===j&&i!==0?cloud(0,-2,.2,true)+p('M-4 3l-2 6M4 3L2 9','none',2,'#347bd7'):sun(0,0,.32)))),a);
  return sky+cloud(20,60,1.3)+cloud(545,129,1.4)+card(105,108,-5,0)+card(455,108,5,2)+card(280,103,0,1);
 }
 function coast(){
  return sky+sun(207,53,.83)+cloud(78,37,.95)+cloud(543,48,.68)+wind(226,85,.8)+wind(445,77,1)+wind(85,107,.44)+
   r(0,126,560,86,'#1acaca',0,0)+p('M0 126H560','none',3,'#007c9e')+
   list(8,i=>g(6+77*i,138+6*(i%3),.8,p('M0 0q9 7 18 0q9 7 18 0','none',3,paper)))+
   p('M0 145Q135 156 236 173T560 175V212H0Z','#ffdb8e',7,paper)+
   p('M30 185Q48 119 86 79L93 82Q58 133 52 185Z','#cf8550',3)+
   g(88,79,.85,p('M0 0Q48-49 109-19Q75-19 39-3Q99-5 115 46Q65 20 26 15Q50 34 48 56Q20 31 0 11Q-25 29-59 34Q-43-2-13-6Q-31-12-63-12Q-37-37 0 0Z','#22b577',3.3))+
   p('M133 203C203 95 284 210 389 124','none',2)+g(374,64,1,p('M0 62C26 93 116 42 130 95S160 132 191 107','none',4)+
   p('M0-51L61-6L0 62L-61-6Z',melon,4)+p('M0-50V-6H-59Z M0-6V60L60-6Z',lemon,1)+p('M0-50V60M-60-6H60','none',2.8)+p('M16 52L33 68L20 87Z M82 53L97 75L79 88Z M143 98L157 115L129 122Z','#985cee',3),-14);
 }
 function peaks(){
  const mountain=(x,y,k)=>g(x,y,k,p('M-170 156L-7 0Q-2-6 5 0L160 156Z','#4777a0',3)+p('M0 0L20 92L-33 87L0 153L155 154Z','#31577c',0)+p('M-84 74L-7 0Q-2-6 5 0L87 82L42 65L31 90L2 58L-23 82L-36 59Z',paper,3)+p('M1 0L5 47L31 83L43 60L77 76Z','#bfdbee',0));
  const pine=(x,y,k)=>g(x,y,k,r(-5,-28,10,32,'#ac6847',0,2)+p('M0-104L-24-62H-15L-34-40H-21L-43-12H43L21-40H34L15-62H24Z','#168b87',3)+p('M-21-65L0-104L21-65L6-70L0-64L-9-71Z',paper,2)+p('M-28-40L-12-43L2-37L15-43L27-42','none',6,paper));
  return sky+cloud(60,58,.73)+cloud(420,52,1)+mountain(102,52,.88)+mountain(410,55,.92)+mountain(244,16,1.02)+
   p('M0 144Q177 121 324 156Q460 171 560 137V212H0Z','#cfeaf8',0)+p('M0 181Q193 143 297 171T560 155V212H0Z',paper,0)+
   pine(36,186,1.3)+pine(101,172,.68)+pine(512,173,1.37)+
   g(389,165,1,r(-41,-47,82,58,'#d8774f',4)+r(17,-78,16,39,'#cf794e',2)+p('M-58-43L-1-93L58-43Z',melon,3)+p('M-56-44L-1-93L56-44','none',14,ink)+p('M-56-44L-1-93L56-44','none',9,paper)+r(-29,-28,22,22,lemon,2)+r(7,-27,20,36,'#714452',3))+pine(311,190,.83)+
   list(53,i=>dot((i*83+24)%560,(i*59+17)%195,1.5+i%3,paper));
 }
 const art=mode==='years'?records():mode==='kite'?coast():mode==='snow'?peaks():field();
 return `<svg viewBox="0 0 560 212" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="${labels[mode]}" style="display:block;width:100%;height:auto;overflow:hidden" stroke-linecap="round" stroke-linejoin="round"><title>${labels[mode]}</title>${art}</svg>`;
}
