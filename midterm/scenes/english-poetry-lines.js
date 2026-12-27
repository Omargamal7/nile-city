// Poetry reading desk: all words, lines, rhyme groups and selected comparisons are lesson data.
;(()=>{
const D={kind:'rhyme',title:'',rows:[],ends:[],groups:[],tag:'',icons:[],labels:[],line:'',focus:[],variant:''};
const E=x=>String(x??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const R=(x,y,w,h,f,s='none',rx=7)=>'<rect x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" rx="'+rx+'" fill="'+f+'" stroke="'+s+'" stroke-width="2"/>';
const T=(x,y,t,size=29,c='#263b49',anchor='start',w=750)=>'<text stroke="none" x="'+x+'" y="'+y+'" font-family="system-ui,sans-serif" font-size="'+size+'" text-anchor="'+anchor+'" font-weight="'+w+'" fill="'+c+'">'+E(t)+'</text>';
const C=(x,y,r,f)=>'<circle cx="'+x+'" cy="'+y+'" r="'+r+'" fill="'+f+'" stroke="none"/>';
const P=(d,f,s='none',w=3)=>'<path d="'+d+'" fill="'+f+'" stroke="'+s+'" stroke-width="'+w+'" stroke-linejoin="round" stroke-linecap="round"/>';
const L=(x,y,u,v,c='#b48649',w=4)=>P('M'+x+' '+y+'L'+u+' '+v,'none',c,w);
const ctx=document.createElement('canvas').getContext('2d');
const board=()=>R(0,0,560,300,'#1b3343','none',0)+R(8,8,544,284,'#2f586d','#6d8fa3',19)+R(21,16,518,270,'#fff8e4','#d2b57a',10)+R(35,24,490,5,'#d4ad60','none',2);
const palette=['#d6e6d9','#e8d39f','#d6e4ef','#e3d8f0'];
function lineWords(w,x,y,max,focus,on){ctx.font='750 29px system-ui';let out='',u=x,j=0;for(let [i,t] of w.entries()){const z=ctx.measureText(t).width+9;if(u+z>x+max&&u>x){j++;u=x}if(j>=2)break;let hi=on&&focus.includes(i);if(hi)out+=R(u-3,y+j*33-25,z+3,31,'#73a38c','#437766',5);out+=T(u+2,y+j*33,t,29,hi?'#fff7e1':'#263b49');u+=z+5}return out}
function endpoint(words,x,y,max){ctx.font='750 29px system-ui';let u=x,j=0,z=0;for(let t of words){z=ctx.measureText(t).width+9;if(u+z>x+max&&u>x){j++;u=x}u+=z+5}return [u-z/2-5,y+j*33+6]}
function rhyme(s,on){let o=board()+T(42,55,s.title,30);if(s.variant==='practice'&&!on)return o+R(41,69,478,166,'#eee8d5','#b7b5a1',9)+T(280,158,'?',42,'#607a78','middle',800);(s.rows||[]).slice(0,2).forEach((r,i)=>{let y=69+i*84;o+=R(41,y,478,76,on?'#dce8da':'#efe5cb','#b0b9a3',8)+lineWords(r,53,y+29,454,[r.length-1],on)});if(!on&&s.rows?.length===2){let [x,y]=endpoint(s.rows[0],53,98,454);o+='<g data-rhyme-pointer=>'+C(x,y,5,'#c29142')+'</g>'}if(on&&s.tag)o+=R(36,246,488,33,'#2c6255','none',7)+T(280,270,s.tag,29,'#fff7df','middle',800);else o+=R(36,246,488,33,'#e9e4ce','#b9b09a',7)+T(280,270,'?',29,'#587476','middle',800);return o}
function scheme(s,on){let o=board()+T(42,55,s.title,30);(s.ends||[]).slice(0,8).forEach((x,i)=>{let col=Math.floor(i/4),y=66+(i%4)*43,xx=41+col*242,g=s.groups?.[i]||'',n='ABCD'.indexOf(g);o+=R(xx,y,232,37,on&&n>=0?palette[n]:'#eee9d4','#bac4b5',7)+T(xx+38,y+27,x,29)+T(xx+8,y+27,i+1,29,'#637b81');if(on&&g)o+=C(xx+207,y+18,15,n>=0?'#43776b':'#788b91')+T(xx+207,y+27,g,29,'#fff6dd','middle',800)});if(on&&s.tag)o+=R(36,246,488,33,'#2c6255','none',7)+T(280,270,s.tag,29,'#fff7df','middle',800);return o}
const artIcon=(name,x,y)=>{
 let a='';if(name==='cloud'){a=C(-25,0,27,'#f8f6e7')+C(4,-17,38,'#f7f5e6')+C(36,0,25,'#f5f3e8')+R(-56,0,115,34,'#f9f7e9','none',16)}
 else if(name==='sheep'){a=C(-27,0,27,'#e9e6d9')+C(0,-10,32,'#f5f1df')+C(26,0,26,'#e9e6d9')+R(-40,8,78,22,'#f1eddf','none',15)+C(44,-3,18,'#9a826d')+C(50,-8,3,'#263b49')+L(-25,23,-25,42,'#9a826d',7)+L(24,23,24,42,'#9a826d',7)}
 else if(name==='star'){a=P('M0 -48L13 -15L48 -15L21 8L32 43L0 23L-32 43L-21 8L-48 -15L-13 -15Z','#efd170','#d6ab58',3)}
 else if(name==='candle'){a=R(-14,-8,28,56,'#debd75','#a87d44',4)+P('M0 -55Q22 -24 12 -13Q-9 3 -16 -28Q-6 -26 0 -55Z','#f3bb59')}
 else if(name==='moon'){a=C(0,0,46,'#efd68b')+C(20,-17,42,'#4b6584')}
 else if(name==='key'){a=C(-14,-17,25,'#e5c373')+C(-14,-17,11,'#4b6584')+L(3,1,45,42,'#e5c373',13)+L(29,26,40,15,'#e5c373',10)}
 else if(name==='sky'){a=C(0,0,44,'#55718e')+C(-17,-12,6,'#edd47c')+C(13,15,10,'#efd89c')+C(23,-15,5,'#e9d18c')}
 else if(name==='coat'){a=P('M-18 -43L18 -43L44 -16L31 7L20 -5L24 48H-24L-20 -5L-31 7L-44 -16Z','#91abb4','#56777e',3)+L(0,-41,0,46,'#456873',3)+C(8,-11,3,'#e6dcba')+C(8,9,3,'#e6dcba')+C(8,29,3,'#e6dcba')}
 return '<g transform="translate('+x+' '+y+')" stroke="none">'+a+'</g>';
};
function image(s,on){let o=board()+T(42,55,s.title,30);if(s.variant==='practice'&&!on){o+=R(41,82,478,156,'#eee8d4','#b6b5a0',9)+lineWords(s.line.split(' '),53,119,454,[],false)+T(280,222,'?',38,'#62817e','middle',800);return o}const a=s.icons||[];a.slice(0,2).forEach((name,i)=>{let x=i?408:151;o+=R(x-107,70,214,150,'#4b6584','#657e91',10)+artIcon(name,x,130)+T(x,208,s.labels[i]||'',29,'#f9f4e2','middle',800)});if(on){o+=L(263,142,295,142,'#bb8c4e',5)+P('M295 132L311 142L295 152Z','#bb8c4e');if(s.tag)o+=R(36,246,488,33,'#2c6255','none',7)+T(280,270,s.tag,29,'#fff7df','middle',800)}else o+=R(36,246,488,33,'#e9e4ce','#b9b09a',7)+T(280,270,'?',29,'#587476','middle',800);return o}
function stress(s,on){let o=board()+T(42,55,s.title,30)+R(41,88,478,115,'#efe5ca','#bca983',9)+lineWords(s.line.split(' '),53,121,454,s.focus,on);if(on&&s.tag)o+=R(36,246,488,33,'#2c6255','none',7)+T(280,270,s.tag,29,'#fff7df','middle',800);return o}
const art=(s,on)=>'<g stroke="none">'+(s.kind==='scheme'?scheme(s,on):s.kind==='image'?image(s,on):s.kind==='stress'?stress(s,on):rhyme(s,on))+'</g>';
const get=L=>L.one('[data-poetry-lines]'),render=(L,s,on)=>get(L).innerHTML=art(s,on);
scene('english-poetry-lines',{set:D,things:['target'],draw:(L,s)=>L.full('<g data-poetry-lines="">'+art(s,false)+'</g>')+L.piece('target','<svg viewBox="0 0 100 100" aria-hidden="true"><rect width="100" height="100" fill="transparent"/></svg>',[280,69,478,169],{tap:'Explore the poem',also:'disabled'}),states:{neutral:(L,s)=>render(L,s,false),shown:(L,s)=>render(L,s,true)},moves:{show:{from:'neutral',to:'shown',ms:1000,play:(L,s)=>{let m=L.one('[data-rhyme-pointer]');if(m){let a=endpoint(s.rows[0],53,98,454),b=endpoint(s.rows[1],53,182,454);return [[m,[{transform:'translate(0px,0px)'},{transform:'translate('+(b[0]-a[0])+'px,'+(b[1]-a[1])+'px)'}],0,690]]}return [[get(L),[{opacity:1},{opacity:.75},{opacity:1}],0,650]]},cues:(L,s)=>[[720,()=>render(L,s,true)]]}},cover:s=>'<svg viewBox="0 0 560 300" aria-hidden="true" stroke="none">'+art(s,false)+'</svg>'});
})();
