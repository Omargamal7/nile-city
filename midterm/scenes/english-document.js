// Generic document reading desk. Text and selected evidence come from lesson settings, not this scene.
;(()=>{
const E=x=>String(x??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const D={kind:'document',title:'',subtitle:'',body:[],caption:'',byline:'',pages:[],focus:'page',tag:'',image:'',imageLabel:'',events:[],selected:0,labels:[],layout:'',word:'',context:[],clueIndex:0,icons:[],prefix:1,variant:'',beforeText:'',afterText:'',chip:''};
const R=(x,y,w,h,f,s='none',rx=12)=>'<rect x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" rx="'+rx+'" fill="'+f+'" stroke="'+s+'" stroke-width="2"/>';
const T=(x,y,t,size=30,color='#233445',anchor='start',weight=650)=>'<text stroke="none" x="'+x+'" y="'+y+'" font-family="system-ui,sans-serif" font-weight="'+weight+'" text-anchor="'+anchor+'" font-size="'+size+'" fill="'+color+'">'+E(t)+'</text>';
const L=(x,y,u,v,c='#e5b963',w=5)=>'<path fill="none" stroke="'+c+'" stroke-width="'+w+'" stroke-linecap="round" d="M'+x+' '+y+'L'+u+' '+v+'"/>';
const circle=(x,y,r,f)=>'<circle cx="'+x+'" cy="'+y+'" r="'+r+'" fill="'+f+'" stroke="none"/>';
const font='system-ui,sans-serif',ctx=document.createElement('canvas').getContext('2d');
const wrap=(s,w,size=30,weight=650)=>{ctx.font=weight+' '+size+'px '+font;let a=[],line='';for(let word of String(s||'').split(/\s+/).filter(Boolean)){let q=line?line+' '+word:word;if(line&&ctx.measureText(q).width>w){a.push(line);line=word}else line=q}if(line)a.push(line);return a};
function lines(s,x,y,w,size=30,color='#233445',limit=3,weight=650){let a=wrap(s,w,size,weight);return a.slice(0,limit).map((q,i)=>T(x,y+i*(size+8),q,size,color,'start',weight)).join('')}
const board=()=>R(0,0,560,300,'#182939','none',0)+R(8,8,544,284,'#254759','#54788a',20)+L(18,280,540,280,'#305567',2);
function paper(x,y,w,h){return R(x+4,y+6,w,h,'#071e2d','none',10)+R(x,y,w,h,'#fff8e7','#d3b579',10)+R(x+8,y+8,w-16,6,'#d2a650','none',3)}
const mark=(x,y,w,h)=>R(x,y,w,h,'#eed39a','#ac752a',8);
function housing(x,y,w,h){let out=R(x,y,w,h,'#b8d8e6','#a27b4b',7)+circle(x+w*.82,y+19,12,'#f3cc74')+
 '<path d="M'+x+' '+(y+h*.54)+' Q'+(x+w*.25)+' '+(y+h*.17)+' '+(x+w*.5)+' '+(y+h*.5)+' T'+(x+w)+' '+(y+h*.43)+' V'+(y+h)+' H'+x+'Z" fill="#e7c990" stroke="none"/>'+
 '<path d="M'+x+' '+(y+h*.7)+' Q'+(x+w*.5)+' '+(y+h*.54)+' '+(x+w)+' '+(y+h*.73)+' V'+(y+h)+' H'+x+'Z" fill="#d0a96d" stroke="none"/>';
 for(let i=0;i<3;i++){let a=x+14+i*(w-22)/3,b=y+h*.38+(i%2)*7,bw=(w-60)/3,bh=h*.44;out+=R(a,b,bw,bh,'#f5e7d0','#9b7854',3)+'<path d="M'+(a-3)+' '+b+'L'+(a+bw*.5)+' '+(b-13)+'L'+(a+bw+3)+' '+b+'Z" fill="#b78350" stroke="#896544" stroke-width="1.4"/>'+R(a+bw*.18,b+8,bw*.25,bh*.27,'#7498a3','none',2)+R(a+bw*.59,b+bh*.49,bw*.19,bh*.49,'#95714b','none',1)}
 return out}
function doc(s,on){
 let out=board()+paper(22,16,516,270),x=43,w=474;
 if(on&&s.focus==='heading')out+=mark(36,72,488,50);
 out+=lines(s.title,x,58,w,31,'#233445',1,800);
 if(s.subtitle)out+=lines(s.subtitle,x,101,w,29,'#315066',2,750);
 if(s.image==='housing'){out+=housing(44,124,206,84);if(s.imageLabel)out+=T(147,236,s.imageLabel,29,'#725737','middle',650);if(on&&s.focus==='caption')out+=mark(266,126,252,104);out+=lines(s.caption,278,159,230,29,'#233445',3,700);if(on&&s.focus==='caption')out+=L(251,169,270,169,'#ac752a',5);}
 else if(s.image==='sun'){let cx=103,cy=156;out+=circle(cx,cy,30,'#e6af43')+R(147,133,90,66,'#397ab6','#284f78',5)+L(176,136,176,196,'#a5d4e9',2)+L(205,136,205,196,'#a5d4e9',2)+L(150,165,234,165,'#a5d4e9',2);out+=lines((s.body||[]).join(' '),255,145,260,29,'#233445',3,650)}
 else out+=lines((s.body||[]).join(' '),x,145,w,29,'#233445',3,650);
 if(s.byline&&!(on&&s.tag))out+=lines(s.byline,x,244,w,29,'#315066',1,650);
 if(on&&s.tag)out+=R(36,244,488,36,'#275b57','none',8)+T(280,270,s.tag,29,'#fff6e0','middle',800);
 return out;
}
function compare(s,on){
 let out=board();const a=(s.pages||[]).slice(0,2);
 a.forEach((p,i)=>{let x=14+i*273,y=24,w=260;out+=paper(x,y,w,252);
 out+=lines(p.title,x+15,60,w-30,30,'#233445',p.byline?1:2,800);let y2=154;
 if(p.byline){if(on&&s.focus==='writer')out+=mark(x+9,76,w-18,42);out+=lines(p.byline,x+15,106,w-30,29,'#315066',1,750)}
 else y2=133;
 if(on&&s.focus==='writer'&&p.byline)out+=L(x+12,118,x+12,143,'#a66d31',4);out+=lines((p.body||[]).join(' '),x+15,y2,w-30,29,'#233445',p.byline?2:3,650);
 if(on&&p.tag)out+=R(x+10,230,w-20,36,i===s.selected?'#275b57':'#426576','none',8)+T(x+w/2,256,p.tag,29,'#fff6e0','middle',800);
 });return out;
}
function sequence(s,on){let out=board()+paper(22,16,516,270);out+=lines(s.title,42,55,476,31,'#233445',1,800);(s.events||[]).slice(0,3).forEach((q,i)=>{let y=72+i*66;out+=R(46,y,468,55,on?'#dce8dc':'#f1e9d4','#b8b6a3',9)+circle(76,y+27,18,on?'#275b57':'#688594')+T(76,y+37,i+1,29,'#fff8e7','middle',800)+lines(q,109,y+35,390,29,'#233445',1,700);if(i<2&&on)out+=L(76,y+55,76,y+65,'#275b57',4)});return out;}
function features(s,on){let out=board()+paper(22,16,516,270);out+=lines(s.title,42,55,474,31,'#233445',1,800);(s.labels||[]).slice(0,4).forEach((t,i)=>{let y=72+i*49;out+=R(43,y,475,41,on?'#e2e8d6':'#f3ead8','#b7af95',8)+lines(t,57,y+29,443,29,'#233445',1,750)});return out;}
function structure(s,on){
 let out=board()+paper(22,16,516,270);out+=lines(s.title,42,54,477,31,'#233445',1,800);const a=(s.events||[]).slice(0,3),layout=s.layout||'time';
 if((layout==='compare'||layout==='link')&&a.length===2){const gap=layout==='link'?74:24,w=(474-gap)/2;a.forEach((t,i)=>{const x=43+i*(w+gap);out+=R(x,87,w,122,'#e6e9d8','#a8b2a2',10)+lines(t,x+12,127,w-24,29,'#233445',3,700)});if(on&&layout==='link'){out+=L(244,151,314,151,'#8e6936',6)+'<path d="M314 151l-14 -10v20z" fill="#8e6936" stroke="none"/>'}else if(on)out+=L(268,151,290,151,'#8e6936',5)}
 else if(layout==='describe'&&s.icons?.length){out+=icon(s.icons[0],130,132);a.forEach((t,i)=>{let y=73+i*50;out+=R(215,y,303,42,'#e9ead7','#b3b8a6',8)+lines(t,225,y+30,283,29,'#233445',1,700);if(on)out+=L(177,132,211,y+21,'#a66d31',3)})}
 else{a.forEach((t,i)=>{let y=72+i*52;out+=R(43,y,474,44,'#e9ead7','#b3b8a6',8);
  const x=layout==='time'?92:60;if(layout==='time')out+=circle(67,y+22,15,on?'#275b57':'#688594')+T(67,y+31,i+1,29,'#fff8e7','middle',800);
  out+=lines(t,x,y+31,476-(x-43)-14,29,'#233445',1,700);
  if(on&&i<a.length-1&&layout!=='describe')out+=L(280,y+44,280,y+51,'#a66d31',5)});
 }
 if(on&&s.tag)out+=R(36,240,488,39,'#275b57','none',8)+T(280,268,s.tag,29,'#fff8e7','middle',800);
 return out;
}
function clue(s,on){
 let out=board()+paper(22,16,516,270);const a=(s.context||[]).slice(0,3);out+=lines(s.title||s.word,42,54,474,31,'#233445',1,800);
 a.forEach((t,i)=>{let y=71+i*54;if(on&&i===s.clueIndex)out+=mark(40,y,480,47);out+=lines(t,51,y+32,456,29,'#233445',1,700)});
 if(on&&s.tag)out+=R(36,240,488,39,'#275b57','none',8)+T(280,268,s.tag,29,'#fff8e7','middle',800);
 return out;
}
function icon(name,x,y){
 let o='<g transform="translate('+x+' '+y+')" stroke="none">';
 const c=(u,v,r,f)=>circle(u,v,r,f),r=(u,v,w,h,f,st='none',rx=5)=>R(u,v,w,h,f,st,rx),l=(u,v,a,b,f,w)=>L(u,v,a,b,f,w);
 if(name==='smile'||name==='sick'||name==='whisper'){o+=c(0,0,48,name==='sick'?'#b8cf96':'#edc07e')+c(-16,-10,4,'#334856')+c(16,-10,4,'#334856');o+=name==='smile'?'<path d="M-22 12Q0 38 22 12" stroke="#734c3e" stroke-width="5" fill="none" stroke-linecap="round"/>':name==='whisper'?c(12,17,9,'#805645')+'<path d="M45 0q20 -12 30 0M45 18q20 -12 30 0" stroke="#9a6f38" stroke-width="4" fill="none"/>':'<path d="M-20 25Q0 6 20 25" stroke="#734c3e" stroke-width="5" fill="none"/>';}
 else if(name==='sun'){o+=c(0,0,37,'#e4ad42');for(let i=0;i<8;i++){const a=i*Math.PI/4;o+=l(Math.cos(a)*45,Math.sin(a)*45,Math.cos(a)*57,Math.sin(a)*57,'#cf8a31',4)}}
 else if(name==='classroom'){o+=r(-60,-48,120,94,'#e2cab0','#a58c71',7)+r(-47,-36,94,27,'#315b5b');for(let i=0;i<2;i++)o+=r(-42+i*51,5,39,20,'#b68a53','#876541',3)+l(-31+i*51,26,-31+i*51,43,'#806550',3)}
 else if(name==='zoo'||name==='horse'){o+=r(-64,43,128,8,'#b99264')+'<ellipse cx="-14" cy="0" rx="43" ry="23" fill="#b77b4a"/><path d="M15 -10L29 -42L47 -39L51 -9L26 13Z" fill="#b77b4a"/><path d="M29 -43l-5 -17 16 11 10 -10 1 16z" fill="#9e6940"/><path d="M30 -38Q43 -37 64 -27L62 -13L39 -15Z" fill="#b77b4a"/><path d="M23 -42Q14 -26 12 -10" fill="none" stroke="#765035" stroke-width="8" stroke-linecap="round"/><path d="M-50 -8Q-70 -17 -64 5" fill="none" stroke="#765035" stroke-width="7" stroke-linecap="round"/>';
 o+=c(46,-33,3,'#233445');for(let i of [-42,-24,9,25])o+=l(i,13,i-3,44,'#7e563a',7);
 if(name==='zoo')for(let i=0;i<5;i++)o+=l(-66+i*33,-47,-66+i*33,45,'#8e9a8b',2)}
 else if(name==='kite'){o+='<path d="M0 -58L-42 -7L0 50L42 -7Z" fill="#d64b48" stroke="#843b38" stroke-width="3"/><path d="M0 -58V50M-42 -7H42" stroke="#f8e5b0" stroke-width="3"/><path d="M0 50q-28 11 0 25t-9 22" stroke="#ae793d" stroke-width="4" fill="none"/><path d="M-12 65l-15 -10 3 20zM3 79l18 -10-4 20z" fill="#438a79"/>'}
 else if(name==='wind'||name==='pine'){o+=r(-8,2,16,46,'#9b7753');for(let i=0;i<3;i++)o+='<path d="M0 '+(-55+i*23)+'L-37 '+(-9+i*24)+'H37Z" fill="'+['#477e61','#42735a','#34664f'][i]+'"/>';if(name==='wind')for(let i=0;i<3;i++)o+='<path d="M-68 '+(-28+i*23)+'q26 -15 55 0t49 0" stroke="#729db2" fill="none" stroke-width="4" stroke-linecap="round"/>'}
 else if(name==='plate'){o+=c(0,0,49,'#e4e6dc')+c(0,0,34,'#f8f1d8')+r(-8,-17,24,39,'#ba8350','none',8)+c(17,-11,11,'#7a9c65')+l(-61,-29,-61,36,'#738896',5)+l(61,-29,61,36,'#738896',5)}
 else if(name==='clock'){o+=c(0,0,47,'#f7f1dc')+c(0,0,5,'#365565')+l(0,0,0,-28,'#365565',5)+l(0,0,25,17,'#365565',5)}
 else if(name==='fire'){o+='<path d="M0 -55Q37 -5 22 1Q52 4 45 32Q10 63 -30 36Q-52 4 -25 -20Q-13 5 0 -55Z" fill="#e19b46"/><path d="M3 -10Q25 24 10 43Q-15 45 -21 22Z" fill="#f7d77e"/>'+r(-46,39,92,12,'#9b6d4e','none',4)}
 else if(name==='cloud'){o+=c(-24,-7,24,'#a5bbca')+c(4,-20,33,'#a5bbca')+c(35,-3,22,'#a5bbca')+r(-45,-5,100,28,'#a5bbca','none',10);for(let i=0;i<3;i++)o+=l(-30+i*30,31,-38+i*30,49,'#729db2',5)}
 else if(name==='speaker'||name==='quiet'){o+=r(-49,-19,31,38,'#6a8899')+'<path d="M-20 -20L18 -42V42L-20 19Z" fill="#6a8899"/>';if(name==='speaker')o+='<path d="M32 -23Q68 0 32 23M43 -39Q97 0 43 39" fill="none" stroke="#a66d31" stroke-width="5"/>';else o+=l(30,-25,70,25,'#a66d31',5)+l(30,25,70,-25,'#a66d31',5)}
 else if(name==='sound'){o+='<path d="M-60 0h17l9 -22 14 47 14 -63 14 60 10 -22h42" stroke="#8c6236" stroke-width="5" fill="none" stroke-linejoin="round"/>';}
 else if(name==='pet'||name==='cat'||name==='dog'){
  const fur=name==='cat'?'#a67c58':'#c99866';o+=c(0,4,39,fur);
  if(name==='cat')o+='<path d="M-32 -14L-38 -56L-4 -27M32 -14L38 -56L4 -27" fill="#a67c58" stroke="none"/>';
  else o+=r(-48,-36,23,54,'#81593e','none',14)+r(25,-36,23,54,'#81593e','none',14);
  o+=c(-13,-5,4,'#233445')+c(13,-5,4,'#233445')+c(0,15,8,'#523e35')+'<path d="M-15 23q15 16 30 0" stroke="#523e35" stroke-width="3" fill="none"/>';
 }
 else if(name==='school'){o+=r(-60,-18,120,72,'#f1d5a7','#af956f',6)+'<path d="M-67 -18L0 -55L67 -18Z" fill="#b35e51" stroke="#7b5142" stroke-width="3"/>'+r(-13,15,26,39,'#8f6750')+r(-49,-2,25,24,'#82abc1','#5d8193',3)+r(24,-2,25,24,'#82abc1','#5d8193',3)+c(0,-11,10,'#f7ecd0')}
 else if(name==='box'||name==='donation'){o+=r(-53,-14,106,66,'#c49a65','#8c6947',5)+'<path d="M-53 -14L-38 -43L48 -43L53 -14M-38 -43L-16 -14M48 -43L22 -14" fill="#deb582" stroke="#957348" stroke-width="3"/>';if(name==='donation')for(let j=0;j<3;j++){let a=-34+j*34;o+=r(a,-38,27,34,'#8caeba','#496f7d',5)+r(a,-25,27,8,'#f2db9a','none',1)}}
 else if(name==='person'||name==='runner'||name==='dancer'){o+=c(0,-39,15,'#d5aa7d')+r(-13,-21,26,40,'#3f7d79','none',8);if(name==='runner'){o+=l(-8,-14,-34,7,'#567787',8)+l(8,-14,34,-24,'#567787',8)+l(-7,14,-32,43,'#344d60',10)+l(6,14,36,29,'#344d60',10)}else if(name==='dancer'){o+=l(-8,-14,-42,-38,'#567787',8)+l(8,-14,42,-38,'#567787',8)+l(-7,14,-30,46,'#344d60',10)+l(6,14,19,46,'#344d60',10)}else o+=l(-12,-10,-34,19,'#567787',8)+l(12,-10,34,19,'#567787',8)+l(-7,14,-12,49,'#344d60',10)+l(6,14,12,49,'#344d60',10)}
 else if(name==='owl'){o+=c(0,5,43,'#9a744d')+'<path d="M-35 -18L-42 -51L-10 -31M35 -18L42 -51L10 -31" fill="#9a744d"/>'+c(-17,-4,15,'#e4d9ae')+c(17,-4,15,'#e4d9ae')+c(-17,-4,5,'#283a41')+c(17,-4,5,'#283a41')+'<path d="M-8 9L8 9L0 23Z" fill="#d8a64d"/>'}
 else if(name==='rabbit'){o+=c(0,20,35,'#e4d2b6')+c(-18,-29,12,'#e4d2b6')+c(18,-29,12,'#e4d2b6')+r(-29,-58,21,47,'#e4d2b6','none',12)+r(8,-58,21,47,'#e4d2b6','none',12)+c(-11,12,3,'#283a41')+c(11,12,3,'#283a41')+c(0,24,5,'#a96e67')}
 else if(name==='rocket'){o+='<path d="M0 -58Q-41 -15 -22 26H22Q41 -15 0 -58Z" fill="#d9e4de" stroke="#527884" stroke-width="2"/><path d="M-24 12L-42 38H-16L-10 25M24 12L42 38H16L10 25" fill="#b55c4a"/>'+c(0,-17,12,'#6faec6')+'<path d="M-10 27L0 55L10 27Z" fill="#e6af47"/>'}
 else if(name==='pearl'){o+=c(0,4,43,'#e5e4d8')+c(-13,-10,16,'#fffdf2')+c(8,15,8,'#becbd1')}
 else if(name==='candle'){o+=r(-12,-3,24,53,'#ddbf75','#9e7e45',3)+'<path d="M0 -55Q22 -24 10 -10Q-16 5 -18 -23Q-8 -27 0 -55Z" fill="#e7ac43"/>'}
 else if(name==='splash'){o+='<path d="M-63 30Q-21 5 -9 25Q-16 -18 -42 -30Q-4 -25 3 7Q18 -37 45 -25Q20 -12 15 24Q39 10 63 30Z" fill="#79b1cf" stroke="#5687ae" stroke-width="3"/>'+c(-17,-37,6,'#79b1cf')+c(34,-48,6,'#79b1cf')}
 else if(name==='beans'){o+=r(-48,-6,67,35,'#c09f7b','#8d6f50',6);for(let i=0;i<5;i++)o+='<ellipse cx="'+(-24+i*18)+'" cy="'+(20+(i%2)*15)+'" rx="11" ry="7" transform="rotate(20)" fill="#9e6b4e"/>'}
 else if(name==='speech'){o+=r(-55,-34,110,67,'#dce7d9','#8ca3a5',12)+'<path d="M-25 33L-36 51L7 33Z" fill="#dce7d9"/>'+c(-24,-1,7,'#6c8d8d')+c(0,-1,7,'#6c8d8d')+c(24,-1,7,'#6c8d8d')}
 else if(name==='road'){o+='<path d="M-36 -61Q28 -24 -27 7Q-65 29 -30 60H35Q-8 27 37 0Q80 -32 36 -61Z" fill="#657886"/><path d="M0 -61Q56 -26 5 4Q-36 29 3 60" stroke="#e9d993" stroke-width="4" fill="none" stroke-dasharray="10 10"/>'}
 else if(name==='ribbon'){o+='<path d="M-34 -56Q67 -35 -20 0Q-66 23 27 56" stroke="#c0c9d3" stroke-width="26" fill="none" stroke-linecap="round"/><path d="M-34 -56Q67 -35 -20 0Q-66 23 27 56" stroke="#eef2e9" stroke-width="7" fill="none"/>'}
 else o+=r(-47,-43,94,86,'#d8e2da','#9caea2',8);
 return o+'</g>';
}
function device(s,on){
 let out=board()+paper(22,16,516,270);out+=lines(s.title,42,54,474,31,'#233445',1,800);const a=(s.icons||[]).slice(0,3),n=Math.max(1,a.length);
 a.forEach((v,i)=>{let x=48+(i+.5)*464/n;out+=icon(v,x,142);if(s.labels?.[i])out+=T(x,214,s.labels[i],29,'#233445','middle',750)});
 if(on&&s.tag)out+=R(36,240,488,39,'#275b57','none',8)+T(280,268,s.tag,29,'#fff8e7','middle',800);
 return out;
}

function soundwords(s,on){let out=board()+paper(22,16,516,270);out+=lines(s.title,42,54,474,31,'#233445',1,800);(s.events||[]).slice(0,4).forEach((word,i)=>{let x=43+(i%2)*246,y=78+Math.floor(i/2)*69;out+=R(x,y,225,56,'#e9ead7','#b3b8a6',8);const n=Math.max(1,s.prefix||1),a=String(word).slice(0,n),b=String(word).slice(n);out+='<text stroke="none" x="'+(x+112.5)+'" y="'+(y+38)+'" text-anchor="middle" font-family="system-ui,sans-serif" font-size="31" font-weight="750" fill="#233445"><tspan fill="'+(on?'#a46b25':'#233445')+'">'+E(a)+'</tspan>'+E(b)+'</text>'});if(on&&s.tag)out+=R(36,240,488,39,'#275b57','none',8)+T(280,268,s.tag,29,'#fff8e7','middle',800);return out;}
// Plot and revision tools: all displayed phases and words come from lesson settings.
function plotPoints(s){
 const n=Math.min(5,(s.labels||[]).length),y=s.kind==='process'?[143,143,143,143,143]:[184,137,99,137,184];
 return Array.from({length:n},(_,i)=>[72+i*104,y[i]]);
}
function plotArt(s,on){
 let out=board()+paper(22,16,516,270);out+=lines(s.title,42,54,474,31,'#233445',1,800);
 const p=plotPoints(s),n=p.length,i=Math.max(0,Math.min(n-1,s.selected||0)),j=on?i:Math.max(0,i-1);
 if(n){const shape='M'+p.map(a=>a.join(' ')).join('L');if(s.kind==='plot')out+='<path d="'+shape+'L510 228H52Z" fill="#cddcce" stroke="none"/><path d="'+shape+'" stroke="#548575" stroke-width="6" fill="none" stroke-linecap="round" stroke-linejoin="round"/>';else out+='<path d="'+shape+'" stroke="#9fbcb2" stroke-width="6" fill="none" stroke-linecap="round"/>';
 p.forEach(([x,y],k)=>{out+=circle(x,y,17,on&&k===i?'#b7792c':'#47786e')+T(x,y+10,k+1,29,'#fff8df','middle',800)+T(x,y+48,s.labels[k],29,'#233445','middle',750)});
 if(on||s.variant!=='practice'){const [x,y]=p[j];out+='<g data-plot-marker="" transform="translate('+x+' '+(y-27)+')"><circle r="11" fill="#d89d42" stroke="#fff4d2" stroke-width="3"/><path d="M0 9l-6 10h12z" fill="#d89d42"/></g>'}
 }
 if(on&&s.events?.[i])out+=R(36,240,488,39,'#275b57','none',8)+T(280,268,s.events[i],29,'#fff8e7','middle',800);
 else out+=R(36,240,488,39,'#e9ead7','#b3b8a6',8)+T(280,268,'?',29,'#233445','middle',800);
 return out
}
function editArt(s,on){
 let out=board()+paper(22,16,516,270);out+=lines(s.title,42,54,474,31,'#233445',1,800);
 out+=R(40,69,480,77,'#f0e1c7','#bda78a',8)+lines(s.beforeText,53,102,452,29,'#233445',2,700);
 // A strip is the visual action; its wording is set by the lesson, never the scene.
 if(s.chip&&!on)out+='<g data-edit-strip="">'+R(155,151,250,40,'#e8c583','#a66d31',8)+T(280,179,s.chip,29,'#233445','middle',800)+'</g>';
 else out+=L(280,148,280,183,'#a66d31',5)+'<path d="M280 185l-10-14h20z" fill="#a66d31"/>';
 if(on)out+=R(40,196,480,78,'#dce8d8','#71967d',8)+lines(s.afterText,53,231,452,29,'#213f38',2,750);
 else out+=R(40,196,480,78,'#eee8d5','#bda78a',8)+T(280,260,'?',36,'#395350','middle',800);
 return out
}

const art=(s,on)=>'<g stroke="none">'+(s.kind==='compare'?compare(s,on):s.kind==='sequence'?sequence(s,on):s.kind==='features'?features(s,on):s.kind==='structure'?structure(s,on):s.kind==='clue'?clue(s,on):s.kind==='device'?device(s,on):s.kind==='soundwords'?soundwords(s,on):s.kind==='plot'||s.kind==='process'?plotArt(s,on):s.kind==='edit'?editArt(s,on):doc(s,on))+'</g>';
const get=L=>L.one('[data-engdoc]');
const render=(L,s,on)=>{get(L).innerHTML=art(s,on)};
const hit=s=>s.kind==='plot'||s.kind==='process'?(()=>{let p=plotPoints(s),i=Math.max(0,Math.min(p.length-1,s.selected||0));return [p[i][0],p[i][1]-40,100,85]})():s.kind==='edit'?(s.chip?[280,128,270,75]:[280,144,270,83]):s.kind==='clue'?[280,65+s.clueIndex*54,480,85]:s.kind==='structure'?[280,64,474,150]:s.kind==='device'||s.kind==='soundwords'?[280,75,472,155]:s.kind==='compare'?[140+s.selected*273,52,252,220]:s.kind==='sequence'?[280,70,470,165]:s.focus==='heading'?[280,47,500,89]:s.focus==='caption'?[395,118,245,132]:[280,42,500,230];
scene('english-document',{set:D,things:['target'],draw:(L,s)=>L.full('<g data-engdoc="">'+art(s,false)+'</g>')+L.piece('target','<svg viewBox="0 0 100 100" aria-hidden="true"><rect width="100" height="100" fill="transparent"/></svg>',hit(s),{tap:'Inspect the picture',also:'disabled'}),states:{neutral:(L,s)=>render(L,s,false),shown:(L,s)=>render(L,s,true)},moves:{show:{from:'neutral',to:'shown',ms:1000,play:(L,s)=>{let m=L.one('[data-plot-marker]'),e=L.one('[data-edit-strip]');if(m){let p=plotPoints(s),i=Math.max(0,Math.min(p.length-1,s.selected||0)),j=Math.max(0,i-1),from=p[j],to=p[i];return [[m,[{transform:'translate('+from[0]+'px,'+(from[1]-27)+'px)'},{transform:'translate('+to[0]+'px,'+(to[1]-27)+'px)'}],10,800]]}if(e)return [[e,[{transform:'translateY(0px)'},{transform:'translateY(32px)',opacity:0}],100,780]];return [[get(L),[{opacity:1},{opacity:.85},{opacity:1}],0,600]]},cues:(L,s)=>[[(s.kind==='plot'||s.kind==='process'||s.kind==='edit')?850:600,()=>render(L,s,true)]]}},cover:s=>'<svg viewBox="0 0 560 300" stroke="none" aria-hidden="true">'+art(s,false)+'</svg>'});
})();
