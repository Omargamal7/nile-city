// Sentence transformations and visible time relationships; all school text is passed from lesson JSON.
;(()=>{
const D={kind:'edit',title:'',before:[],after:[],beforeFocus:[],afterFocus:[],action:'',variant:'',mode:'duration',labels:[],events:[],icon:'',mark:0};
const E=x=>String(x??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const R=(x,y,w,h,f,s='none',rx=7)=>'<rect x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" rx="'+rx+'" fill="'+f+'" stroke="'+s+'" stroke-width="2"/>';
const T=(x,y,t,size=30,color='#243849',anchor='start',weight=750)=>'<text stroke="none" x="'+x+'" y="'+y+'" font-family="system-ui,sans-serif" font-weight="'+weight+'" font-size="'+size+'" text-anchor="'+anchor+'" fill="'+color+'">'+E(t)+'</text>';
const L=(x,y,u,v,c='#a67a42',w=5)=>'<path fill="none" stroke="'+c+'" stroke-width="'+w+'" stroke-linecap="round" d="M'+x+' '+y+'L'+u+' '+v+'"/>';
const C=(x,y,r,f)=>'<circle cx="'+x+'" cy="'+y+'" r="'+r+'" fill="'+f+'" stroke="none"/>';
const P=(d,f,s='none',w=3)=>'<path d="'+d+'" fill="'+f+'" stroke="'+s+'" stroke-width="'+w+'" stroke-linecap="round" stroke-linejoin="round"/>';
const ctx=document.createElement('canvas').getContext('2d');const font='system-ui,sans-serif';
const board=()=>R(0,0,560,300,'#182d3d','none',0)+R(8,8,544,284,'#2b5266','#60879b',19)+R(22,16,516,270,'#fff7e3','#cbab6d',10)+R(35,24,490,5,'#d5ad60','none',2);
function rowLayout(words,max=454,size=30){ctx.font='750 '+size+'px '+font;let rows=[],r=[],w=0;for(let [i,t] of words.entries()){let z=ctx.measureText(String(t)).width+10;if(w+z+6>max&&r.length){rows.push(r);r=[];w=0}r.push({i,t,w:z});w+=z+6}if(r.length)rows.push(r);return rows}
function words(a,x,y,focus=[],accent=false){const rows=rowLayout(a);let out='';rows.slice(0,2).forEach((r,j)=>{let u=x;for(let t of r){let hi=focus.includes(t.i);if(hi)out+=R(u-3,y+j*35-27,t.w+3,34,accent?'#2c6255':'#eac77e',accent?'#3d7767':'#ac8048',5);out+=T(u+2,y+j*35,t.t,30,hi&&accent?'#fff7df':'#263a48');u+=t.w+6}});return out}
function edit(s,on){let o=board()+T(42,55,s.title,30);const practice=s.variant==='practice';o+=R(39,68,482,78,'#efe2c9','#c3aa85',9)+words(s.before,52,100,practice?[]:s.beforeFocus,false);
 if(s.action&&!practice&&!on)o+='<g data-repair-chip="">'+R(148,153,264,38,'#e9c47f','#ad7e41',8)+T(280,180,s.action,29,'#263a48','middle',800)+'</g>';
 else o+=L(280,151,280,185,'#a67a42',4)+P('M268 171H292L280 186Z','#a67a42');
 if(on)o+=R(39,196,482,78,'#dce9d9','#77a18a',9)+words(s.after,52,230,s.afterFocus,true);
 else o+=R(39,196,482,78,'#eee9d5','#bfae8e',9)+T(280,245,'?',40,'#365853','middle',800);
 return o}
function miniIcon(name,x,y){let a='';if(name==='rain'){a=C(-13,-9,13,'#9ab6c4')+C(7,-15,19,'#9ab6c4')+C(27,-7,12,'#9ab6c4')+R(-24,-7,63,14,'#9ab6c4','none',6)+L(-14,14,-21,30,'#6399b5',4)+L(4,14,-3,30,'#6399b5',4)+L(22,14,15,30,'#6399b5',4)}
 else if(name==='bell'){a=P('M-22 14Q-14 5 -14 -7Q-14 -27 0 -29Q14 -27 14 -7Q14 5 22 14Z','#d4a153','#986d46',3)+C(0,20,6,'#a67b49')+P('M-29 -13q-12 10 0 20M29 -13q12 10 0 20','none','#bc8e4f',3)}
 else if(name==='meal'){a=C(0,0,30,'#cfdfd6')+C(0,0,19,'#f6ecd5')+R(-8,-10,19,23,'#c68f56','none',5)+C(17,-10,9,'#80aa6d')+L(-40,-18,-40,22,'#718c95',4)+L(40,-18,40,22,'#718c95',4)}
 else if(name==='walk'||name==='cycle'){a=C(0,-27,9,'#ddb487')+P('M-11 -14H11L13 10H-13Z','#4a8b82')+L(-7,8,-21,32,'#425e6a',7)+L(7,8,24,21,'#425e6a',7)+L(-9,-8,-25,3,'#dda97d',5)+L(9,-9,28,-21,'#dda97d',5);if(name==='cycle')a+=C(-27,27,18,'#647b85')+C(29,27,18,'#647b85')+C(-27,27,13,'#fff7df')+C(29,27,13,'#fff7df')+L(-27,27,4,4,'#57928c',4)+L(4,4,29,27,'#57928c',4)+L(-27,27,29,27,'#57928c',4)}
 else a=C(0,0,27,'#eee3bd')+L(0,0,0,-17,'#335863',4)+L(0,0,15,10,'#335863',4);
 return '<g transform="translate('+x+' '+y+')" stroke="none">'+a+'</g>'}
function timeline(s,on){let o=board()+T(42,55,s.title,30);const practice=s.variant==='practice';
 o+=R(40,68,480,129,'#e1ecdf','#98b6a6',10)+L(65,145,495,145,'#6f8c96',4)+P('M493 136L508 145L493 154Z','#6f8c96');
 const x=s.mark?Math.max(100,Math.min(460,s.mark)):285;
 if(s.labels?.[0])o+=T(66,185,s.labels[0],29,'#405c69');if(s.labels?.[1])o+=T(494,185,s.labels[1],29,'#405c69','end');
 if(!practice||on){
  if(s.mode==='duration'||s.mode==='interrupt'||s.mode==='parallel'){o+=R(90,106,350,20,'#4c9683','none',9);if(s.events[0])o+=T(245,96,s.events[0],29,'#2b6157','middle');if(s.mode==='parallel'&&on)o+=R(90,152,350,15,'#7aabbe','none',7)}
  if(s.mode==='point'||s.mode==='interrupt'){if(on)o+='<g data-time-marker="">'+L(x,101,x,159,'#b97f3e',4)+C(x,145,10,'#d8a35e')+miniIcon(s.icon,459,93)+'</g>';if(on&&s.events[1])o+=T(280,186,s.events[1],29,'#795b3d','middle')}
  if(s.mode==='duration'&&on)o+=miniIcon(s.icon,460,93);
 }
 if(!practice&&!on)o+='<g data-time-cursor=>'+C(90,145,8,'#d8a35e')+'</g>';
 if(on){o+=R(40,210,480,61,'#dbe8d8','#82a68b',8)+words(s.after,52,237,s.afterFocus,true)}
 else o+=R(40,210,480,61,'#eee9d4','#c2b194',8)+T(280,251,'?',36,'#365853','middle',800);
 return o}
const art=(s,on)=>'<g stroke="none">'+(s.kind==='time'?timeline(s,on):edit(s,on))+'</g>';
const get=L=>L.one('[data-sentence-repair]'),render=(L,s,on)=>get(L).innerHTML=art(s,on);
scene('english-sentence-repair',{set:D,things:['target'],draw:(L,s)=>L.full('<g data-sentence-repair="">'+art(s,false)+'</g>')+L.piece('target','<svg viewBox="0 0 100 100" aria-hidden="true"><rect width="100" height="100" fill="transparent"/></svg>',s.kind==='time'?[280,68,480,129]:[280,129,448,85],{tap:'Inspect the sentence',also:'disabled'}),states:{neutral:(L,s)=>render(L,s,false),shown:(L,s)=>render(L,s,true)},moves:{show:{from:'neutral',to:'shown',ms:1000,play:(L,s)=>{let c=L.one('[data-repair-chip]'),t=L.one('[data-time-cursor]');if(t){let x=s.mode==='duration'||s.mode==='parallel'?440:(s.mark||285);return [[t,[{transform:'translateX(0px)'},{transform:'translateX('+(x-90)+'px)'}],0,730]]}return c?[[c,[{transform:'translateY(0px)'},{transform:'translateY(32px)',opacity:0}],0,760]]:[[get(L),[{opacity:1},{opacity:.78},{opacity:1}],0,650]]},cues:(L,s)=>[[780,()=>render(L,s,true)]]}},cover:s=>'<svg viewBox="0 0 560 300" aria-hidden="true" stroke="none">'+art(s,false)+'</svg>'});
})();
