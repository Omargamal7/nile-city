// Generic document reading desk. Text and selected evidence come from lesson settings, not this scene.
;(()=>{
const E=x=>String(x??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const D={kind:'document',title:'',subtitle:'',body:[],caption:'',byline:'',pages:[],focus:'page',tag:'',image:'',imageLabel:'',events:[],selected:0,labels:[]};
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
const art=(s,on)=>'<g stroke="none">'+(s.kind==='compare'?compare(s,on):s.kind==='sequence'?sequence(s,on):s.kind==='features'?features(s,on):doc(s,on))+'</g>';
const get=L=>L.one('[data-engdoc]');
const render=(L,s,on)=>{get(L).innerHTML=art(s,on)};
const hit=s=>s.kind==='compare'?[140+s.selected*273,52,252,220]:s.kind==='sequence'?[280,70,470,165]:s.focus==='heading'?[280,47,500,89]:s.focus==='caption'?[395,118,245,132]:[280,42,500,230];
scene('english-document',{set:D,things:['target'],draw:(L,s)=>L.full('<g data-engdoc="">'+art(s,false)+'</g>')+L.piece('target','<svg viewBox="0 0 100 100" aria-hidden="true"><rect width="100" height="100" fill="transparent"/></svg>',hit(s),{tap:'Inspect the picture',also:'disabled'}),states:{neutral:(L,s)=>render(L,s,false),shown:(L,s)=>render(L,s,true)},moves:{show:{from:'neutral',to:'shown',ms:1000,play:(L,s)=>[[get(L),[{opacity:1},{opacity:.85},{opacity:1}],0,600]],cues:(L,s)=>[[600,()=>render(L,s,true)]]}},cover:s=>'<svg viewBox="0 0 560 300" stroke="none" aria-hidden="true">'+art(s,false)+'</svg>'});
})();
