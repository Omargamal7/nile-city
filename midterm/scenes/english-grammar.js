// Reusable hands-on word workbench. All words and actions are provided by the lesson JSON.
;(()=>{
const D={kind:'tokens',title:'',before:[],after:[],action:'',focus:0,chip:'',labels:[],icons:[],tag:'',beforeLabel:'',afterLabel:'',examples:[]};
const E=x=>String(x??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const R=(x,y,w,h,f,s='none',rx=12)=>'<rect x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" rx="'+rx+'" fill="'+f+'" stroke="'+s+'" stroke-width="2"/>';
const C=(x,y,r,f,s='none')=>'<circle cx="'+x+'" cy="'+y+'" r="'+r+'" fill="'+f+'" stroke="'+s+'" stroke-width="2"/>';
const T=(x,y,t,size=32,col='#f9f3e0',anchor='middle',weight=700)=>'<text stroke="none" x="'+x+'" y="'+y+'" font-family="system-ui,sans-serif" font-size="'+size+'" text-anchor="'+anchor+'" font-weight="'+weight+'" fill="'+col+'">'+E(t)+'</text>';
const L=(x,y,u,v,c='#e1bc75',w=5)=>'<path fill="none" stroke="'+c+'" stroke-linecap="round" stroke-width="'+w+'" d="M'+x+' '+y+'L'+u+' '+v+'"/>';
const arrow=(x,y,u,v)=>L(x,y,u,v)+'<path fill="#e1bc75" stroke="none" d="M'+u+' '+v+'l-8 -12h16z"/>';
const ctx=document.createElement('canvas').getContext('2d');
const board=()=>R(0,0,560,300,'#182939','none',0)+R(8,8,544,284,'#254759','#54788a',20);
const title=s=>T(280,44,s.title,32,'#fbf3df','middle',800);
function tokenLayout(a){
 ctx.font='750 32px system-ui,sans-serif';
 let rows=[],row=[],sum=0;
 for(let t of a){let w=Math.max(75,ctx.measureText(String(t)).width+32);
 if(sum+w+14>508&&row.length){rows.push(row);row=[];sum=0}row.push({t,w});sum+=w+14}
 if(row.length)rows.push(row);return rows.slice(0,2);
}
function tokens(a,y,focus,accent=false){let out='',rows=tokenLayout(a);rows.forEach((row,j)=>{let w=row.reduce((s,r)=>s+r.w+14,-14),x=(560-w)/2;row.forEach((r,i)=>{let f=i===focus&&j===0;out+=R(x,y+j*53,r.w,48,f?(accent?'#286f62':'#e6bc67'):'#e3efe7',f?'#ffe7ad':'#9eb5b3',8)+T(x+r.w/2,y+33+j*53,r.t,32,f&&accent?'#fff5dd':'#203744','middle',750);x+=r.w+14})});return out}
function tokenArt(s,on){let out=board()+title(s);out+=tokens(s.before||[],65,s.focus,false);
 if(s.beforeLabel)out+=T(280,136,s.beforeLabel,28,'#d8e6e5');
 if(s.chip){out+='<g data-egchip="">'+R(196,142,168,44,'#e0ba72','#f4df9e',9)+T(280,174,s.chip,31,'#233445','middle',800)+'</g>';}
 else out+=arrow(280,145,280,186);
 if(on){out+=tokens(s.after||[],197,s.focus,true);if(s.afterLabel)out+=T(280,280,s.afterLabel,28,'#f8dfab')}
 else out+=R(66,197,428,62,'#1d384a','#668c94',10)+T(280,239,'?',35,'#c2d8dc','middle',800);
 return out}
function calendar(s,on){let out=board()+title(s),labels=s.labels||[],n=Math.min(labels.length,7),w=500/Math.max(n,1);labels.slice(0,n).forEach((t,i)=>{let x=30+i*w;const active=on&&i<=4;out+=R(x,86,w-8,111,active?'#dcebd8':'#e8e5d3',active?'#d7b968':'#9ab0b7',8)+T(x+(w-8)/2,122,t,29,'#253a44')+R(x+16,139,w-40,40,active?'#3b7668':'#648298','none',7);if(active)out+=T(x+(w-8)/2,168,'✓',30,'#fff8de')});if(on&&s.tag)out+=T(280,254,s.tag,31,'#f9df9f');return out}
function facts(s,on){let out=board()+title(s);
 if(s.icons?.[0]==='orbit'){out+=C(140,155,47,'#e8af43')+'<ellipse cx="140" cy="155" rx="106" ry="70" fill="none" stroke="#88a8bd" stroke-width="3"/>'+C(218,108,24,'#5b9ccf')+L(222,103,211,114,'#c2e1db',5)}
 else out+=C(140,155,66,'#f7f1dc','#bd9f68')+L(140,155,140,113,'#263c49',5)+L(140,155,180,181,'#263c49',5);
 const t=(s.before||[]).join(' ');ctx.font='750 32px system-ui,sans-serif';let words=t.split(/\s+/),line='',lines=[];words.forEach(w=>{const a=line?line+' '+w:w;if(line&&ctx.measureText(a).width>242){lines.push(line);line=w}else line=a});if(line)lines.push(line);lines.slice(0,4).forEach((r,i)=>out+=T(404,112+i*40,r,32,'#f5ecd5'));
 if(on&&s.tag)out+=T(280,274,s.tag,30,'#e8c681');return out}
function examples(s,on){let out=board()+title(s);(s.examples||[]).slice(0,3).forEach((q,i)=>{let y=68+i*67;out+=R(32,y,496,55,'#e7eddd','#a6b7ac',9)+T(116,y+38,q[0],31,'#233445')+L(196,y+27,255,y+27,'#b28140',4)+T(393,y+38,on?q[1]:'?',32,'#264e45')});return out}
const art=(s,on)=>'<g stroke="none">'+(s.kind==='calendar'?calendar(s,on):s.kind==='facts'?facts(s,on):s.kind==='examples'?examples(s,on):tokenArt(s,on))+'</g>';
const get=L=>L.one('[data-enggrammar]'),render=(L,s,on)=>get(L).innerHTML=art(s,on);
const hit=s=>s.kind==='calendar'?[280,80,500,120]:s.kind==='facts'?[140,86,220,160]:s.kind==='examples'?[280,64,500,194]:s.chip?[280,132,180,80]:[280,60,480,90];
scene('english-grammar',{set:D,things:['target'],draw:(L,s)=>L.full('<g data-enggrammar="">'+art(s,false)+'</g>')+L.piece('target','<svg viewBox="0 0 100 100" aria-hidden="true"><rect width="100" height="100" fill="transparent"/></svg>',hit(s),{tap:'Change the words',also:'disabled'}),states:{neutral:(L,s)=>render(L,s,false),shown:(L,s)=>render(L,s,true)},moves:{show:{from:'neutral',to:'shown',ms:1250,play:(L,s)=>{let e=L.one('[data-egchip]');return e?[[e,[{transform:'translateY(0px)'},{transform:'translateY(37px)',opacity:.4}],100,850]]:[]},cues:(L,s)=>[[900,()=>render(L,s,true)]]}},cover:s=>'<svg viewBox="0 0 560 300" aria-hidden="true" stroke="none">'+art(s,false)+'</svg>'});
})();
