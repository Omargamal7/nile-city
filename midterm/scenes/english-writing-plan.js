// Reusable writing organizer and weighted rubric visualization. Language and marks are lesson parameters.
;(()=>{
 const E=t=>String(t??'').replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
 const R=(x,y,w,h,c,r=8,z='none',sw=1)=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${c}" stroke="${z}" stroke-width="${sw}"/>`;
 const T=(x,y,t,n=29,c='#f2f6e9')=>`<text x="${x}" y="${y}" text-anchor="middle" font-family="system-ui,sans-serif" font-weight="700" font-size="${n}" style="fill:${c};stroke:none;stroke-width:0;paint-order:normal">${E(t)}</text>`;
 const P=(d,c,z='none',w=1)=>`<path d="${d}" fill="${c}" stroke="${z}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"/>`;
 const C=(x,y,r,c,z='none',w=1)=>`<circle cx="${x}" cy="${y}" r="${r}" fill="${c}" stroke="${z}" stroke-width="${w}"/>`;
 const A='#f5d38a',B='#a8dce6',G='#a4e2bd',F='#eeb3ad',I='#243d47',shades=[A,B,G,F];
 function board(s){return '<defs><linearGradient id="ewp-paper" x2="0" y2="1"><stop stop-color="#fff1d2"/><stop offset="1" stop-color="#ddc79d"/></linearGradient><linearGradient id="ewp-desk" x2="0" y2="1"><stop stop-color="#447381"/><stop offset="1" stop-color="#284e5c"/></linearGradient></defs>'+R(3,3,554,294,'#102b38',16,'#6b969a',2)+R(12,12,536,276,'url(#ewp-desk)',14)+R(22,17,516,36,'#205467',10)+T(280,43,s.title)}
 function sheet(x,y,w,h,labels,c){let o=R(x+3,y+4,w,h,'#163540',7)+R(x,y,w,h,'url(#ewp-paper)',7,'#e8d6b5',1.5);for(let i=0;i<labels.length;i++){let yy=y+9+i*39;o+=R(x+8,yy,w-16,33,c,5)+T(x+w/2,yy+24,labels[i],29,I)}return o}
 function art(s,on){let o=board(s),labels=s.labels||[],vals=s.values||[];
  if(s.kind==='rubric'){
   const max=Math.max(...vals,1),n=Math.min(4,labels.length);
   for(let i=0;i<n;i++){let y=66+i*46;o+=T(125,y+31,labels[i],29,shades[i])+R(240,y+2,238,35,'#1f4355',5,'#75949f');
    o+='<g data-ewp-bar="'+i+'" style="'+(on?'':'opacity:0;')+'transform-box:fill-box;transform-origin:left center">'+R(240,y+2,238*vals[i]/max,35,shades[i],5)+'</g>';
    if(on)o+=T(510,y+30,String(vals[i]),29,shades[i]);else o+=T(510,y+30,'?',29,'#cfdfda')
   }
   if(on&&s.tag)o+=T(280,279,s.tag,29,A);
   return o
  }
  if(s.kind==='review'){
   const a=s.before||[],b=s.after||[];
   o+=sheet(36,68,226,178,a,B)+sheet(298,68,226,178,on?b:Array.from({length:b.length},()=>'?'),on?G:'#d1d8c6');
   o+=P('M265 157h33','none',A,5)+P('M299 157l-12-8v16z',A);
   if(on&&s.tag)o+=T(280,279,s.tag,29,A);return o
  }
  // Four actual paper sections hold the blueprint; the reveal places each named section in order.
  const n=Math.min(labels.length,4),w=241,h=94;
  for(let i=0;i<n;i++){let x=31+(i%2)*257,y=64+Math.floor(i/2)*108;o+=R(x+4,y+5,w,h,'#15333c',6)+R(x,y,w,h,'url(#ewp-paper)',6,'#eddfc2',1)+R(x,y,w,36,shades[i],6)+T(x+w/2,y+26,on?labels[i]:'?',29,I);
   if(on&&s.after?.[i])o+=T(x+w/2,y+72,s.after[i],29,I);else o+=P('M'+(x+28)+' '+(y+66)+'h'+(w-56),'none','#b5a480',3)
  }return o
 }
 const render=(L,s,on)=>L.one('[data-writing-plan]').innerHTML=art(s,on);
 const target=(L,s)=>L.piece('target','<svg viewBox="0 0 100 100"><rect width="100" height="100" fill="transparent"/></svg>',s.kind==='rubric'?[359,68,232,182]:s.kind==='review'?[150,76,220,150]:[151,70,205,86],{tap:'Explore the plan',also:'disabled'});
 scene('english-writing-plan',{set:{kind:'organizer',title:'',labels:[],values:[],before:[],after:[],tag:''},things:['target'],draw:(L,s)=>L.full('<g data-writing-plan="">'+art(s,false)+'</g>')+target(L,s),states:{neutral:(L,s)=>render(L,s,false),shown:(L,s)=>render(L,s,true)},moves:{show:{from:'neutral',to:'shown',ms:2300,play:(L,s)=>s.kind==='rubric'?L.all('[data-ewp-bar]').map((e,i)=>[e,[{opacity:0,transform:'scaleX(0)'},{opacity:1,transform:'scaleX(1)'}],100+i*85,1050]):[],cues:(L,s)=>[[1450,()=>render(L,s,true)]]}},cover:s=>'<svg viewBox="0 0 560 300">'+art(s,false)+'</svg>'});
})();
