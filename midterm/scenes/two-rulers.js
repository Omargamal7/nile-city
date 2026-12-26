const TRB=mathsKit,TRS=scienceKit,TRP='tr-';


const _q=(L,sel)=>L&&L.one?L.one(sel):null;
const _put=(L,sel,props)=>{const e=_q(L,sel);if(!e)return;if('opacity' in props)e.style.opacity=props.opacity;if('transform' in props)e.style.transform=props.transform;};
const trEsc=v=>String(v??'').replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;');

// Inverse cubic-bezier so the engine's outer easing does not compress mid-motion timing.
const trEase=u=>{
 let a=0,b=1;
 const B3=(t,p,q)=>3*(1-t)*(1-t)*t*p+3*(1-t)*t*t*q+t*t*t;
 for(let i=0;i<28;i++){const m=(a+b)/2;B3(m,.4,.3)<u?a=m:b=m}
 return B3(a,0,1);
};
const trTimed=frames=>frames.map(([u,f])=>({...f,offset:u<=0?0:u>=1?1:trEase(u),easing:'ease-in-out'}));

function trParseLength(text){
 const s=String(text??'').trim();
 const m=s.match(/-?[\d,]+(?:\.\d+)?/);
 const raw=m?parseFloat(m[0].replace(/,/g,'')):0;
 const n=Number.isFinite(raw)&&raw>=0?raw:0;
 const unit=s.replace(m?m[0]:'','').trim();
 const u=unit.toLowerCase();
 let mult=1;
 if(u==='km'||u==='kilometer'||u==='kilometers')mult=100000;
 else if(u==='m'||u==='meter'||u==='meters'||u==='metre'||u==='metres')mult=100;
 else if(u==='cm'||u==='centimeter'||u==='centimeters')mult=1;
 else if(u==='mm'||u==='millimeter'||u==='millimeters')mult=0.1;
 return {text:s,val:n,unit,u,mult,cm:n*mult};
}

function trNiceMax(val){
 if(val<=0)return 100;
 const target=val*1.12;
 const pow=Math.pow(10,Math.floor(Math.log10(target)));
 const steps=[1,1.2,1.5,1.6,2,2.5,3,4,5,6,8,10];
 for(const s of steps){
  const cand=s*pow;
  if(cand>=target-1e-9)return cand;
 }
 return 10*pow;
}

function trFmtTick(v){
 const r=Math.round(v*10000)/10000;
 if(Math.abs(r-Math.round(r))<1e-6){
  const n=Math.round(r);
  return n>=10000?n.toLocaleString('en-US'):String(n);
 }
 return String(r);
}

function trDefs(p){
 return '<defs>'+
  TRS.grad(p+'bg',[[0,'#112433'],[100,'#0a1721']],'x2="0" y2="1"')+
  TRS.grad(p+'r1',[[0,'#ffe7a8'],[50,'#f0b35c'],[100,'#c98332']],'x2="1" y2="0"')+
  TRS.grad(p+'r2',[[0,'#c6f5f9'],[50,'#63c4db'],[100,'#2b7ea6']],'x2="1" y2="0"')+
  TRS.grad(p+'shirt',[[0,'#5fd4a9'],[100,'#1e8a72']],'x2="0" y2="1"')+
  TRS.grad(p+'pants',[[0,'#3b6988'],[100,'#213f55']],'x2="0" y2="1"')+
  TRS.grad(p+'skin',[[0,'#f6c99f'],[100,'#dea06f']],'x2="0" y2="1"')+
  TRS.grad(p+'hair',[[0,'#3a271c'],[100,'#1f140e']],'x2="0" y2="1"')+
 '</defs>';
}

function trPill(cx,cy,text,opts={}){
 const raw=String(text??'');
 if(!raw)return '';
 const fs=opts.fs||22;
 const pad=opts.pad||24;
 const w=Math.max(opts.minW||72,Math.min(opts.maxW||126,raw.length*fs*0.56+pad));
 const h=opts.h||34;
 const fill=opts.fill||'#0d202d';
 const stroke=opts.stroke||'#f4be66';
 const col=opts.color||'#fff7e2';
 const x=Math.max(6,Math.min(554-w,cx-w/2));
 const y=Math.max(8,Math.min(292-h,cy-h/2));
 return '<g>'+
  '<rect x="'+x.toFixed(1)+'" y="'+y.toFixed(1)+'" width="'+w.toFixed(1)+'" height="'+h+'" rx="10" fill="'+fill+'" stroke="'+stroke+'" stroke-width="2.2"/>'+
  '<text x="'+(x+w/2).toFixed(1)+'" y="'+(y+h/2+fs*0.35).toFixed(1)+'" text-anchor="middle" font-size="'+fs+'" font-weight="800" fill="'+col+'">'+trEsc(raw)+'</text>'+
 '</g>';
}

function trBuildRuler(x,yTop,yBase,w,maxInUnit,unit,gradId,side,valInUnit){
 const H=yBase-yTop;
 const majorCount=4;
 const ticks=[];
 // Fine/medium ticks (20 subdivisions)
 for(let i=0;i<=20;i++){
  const frac=i/20;
  const yy=yBase-frac*H;
  const isMajor=(i%5===0);
  const isMed=(i%2===0);
  const tLen=isMajor?18:(isMed?11:7);
  const x1=side==='left'?x+w-tLen:x;
  const x2=side==='left'?x+w:x+tLen;
  ticks.push('<line x1="'+x1.toFixed(1)+'" y1="'+yy.toFixed(1)+'" x2="'+x2.toFixed(1)+'" y2="'+yy.toFixed(1)+'" stroke="#162835" stroke-width="'+(isMajor?2.2:1.2)+'" stroke-linecap="round"/>');
  if(isMajor){
   const lbl=trFmtTick(frac*maxInUnit);
   const tx=side==='left'?x-6:x+w+6;
   const anchor=side==='left'?'end':'start';
   ticks.push('<text x="'+tx.toFixed(1)+'" y="'+(yy+4.5).toFixed(1)+'" text-anchor="'+anchor+'" font-size="21" font-weight="700" fill="#b8d9e8">'+trEsc(lbl)+'</text>');
  }
 }
 // Highlighted unit-block indicator for the bigger unit vs smaller unit feel
 const markFrac=maxInUnit>0?Math.max(0,Math.min(1,valInUnit/maxInUnit)):0;
 const yMark=yBase-markFrac*H;
 const unitTop=unit?
  '<text x="'+(x+w/2).toFixed(1)+'" y="'+(yTop-10).toFixed(1)+'" text-anchor="middle" font-size="21" font-weight="800" fill="'+(side==='left'?'#ffe39e':'#b6f1fb')+'">'+trEsc(unit)+'</text>':'';
 return '<g>'+
  '<rect x="'+x+'" y="'+yTop+'" width="'+w+'" height="'+H+'" rx="5" fill="url(#'+gradId+')" stroke="#10222f" stroke-width="2"/>'+
  '<rect x="'+(x+2)+'" y="'+(yTop+2)+'" width="'+(w-4)+'" height="6" rx="2" fill="#ffffff" opacity="0.22"/>'+
  ticks.join('')+
  unitTop+
  '<circle cx="'+(side==='left'?x+w:x)+'" cy="'+yMark.toFixed(1)+'" r="5.5" fill="#fff7e2" stroke="#10222f" stroke-width="2"/>'+
 '</g>';
}

function trBuildChild(cx,yBase,heightPx,p){
 if(heightPx<4){
  // Zero height: clean floor marker only, never a fake tall child.
  return '<g>'+
   '<circle cx="'+cx+'" cy="'+yBase+'" r="6" fill="#7ef4c8" stroke="#0d202d" stroke-width="2"/>'+
  '</g>';
 }
 // Draw a friendly, proportional Grade-5 child whose crown touches yBase - heightPx exactly.
 const s=heightPx/156;
 const yHead=yBase-heightPx;
 return '<g transform="translate('+cx+','+yBase+') scale('+s.toFixed(4)+') translate(0,-156)">'+
  // Shoes
  '<ellipse cx="-11" cy="153" rx="10" ry="4" fill="#233747"/>'+
  '<ellipse cx="11" cy="153" rx="10" ry="4" fill="#233747"/>'+
  // Legs / trousers
  '<rect x="-17" y="102" width="13" height="50" rx="5" fill="url(#'+p+'pants)"/>'+
  '<rect x="4" y="102" width="13" height="50" rx="5" fill="url(#'+p+'pants)"/>'+
  '<rect x="-19" y="96" width="38" height="16" rx="6" fill="url(#'+p+'pants)"/>'+
  // Arms
  '<rect x="-30" y="54" width="11" height="44" rx="5.5" fill="url(#'+p+'skin)"/>'+
  '<rect x="19" y="54" width="11" height="44" rx="5.5" fill="url(#'+p+'skin)"/>'+
  // Shirt
  '<path d="M-23 54 Q-23 44 -10 44 L10 44 Q23 44 23 54 L20 100 L-20 100 Z" fill="url(#'+p+'shirt)" stroke="#113c36" stroke-width="1.5"/>'+
  '<rect x="-31" y="48" width="13" height="18" rx="6" fill="url(#'+p+'shirt)"/>'+
  '<rect x="18" y="48" width="13" height="18" rx="6" fill="url(#'+p+'shirt)"/>'+
  // Neck
  '<rect x="-6" y="36" width="12" height="11" rx="4" fill="url(#'+p+'skin)"/>'+
  // Head (top of hair at y=0 exactly!)
  '<circle cx="0" cy="21" r="18" fill="url(#'+p+'skin)" stroke="#9f6a43" stroke-width="1"/>'+
  // Hair cap reaching exactly y=0
  '<path d="M-18 18 C-19 5 -11 0 0 0 C12 0 19 6 18 18 C13 10 5 8 -3 9 C-10 10 -15 13 -18 18 Z" fill="url(#'+p+'hair)"/>'+
  // Eyes & smile
  '<circle cx="-6" cy="21" r="2.1" fill="#1b2630"/>'+
  '<circle cx="6" cy="21" r="2.1" fill="#1b2630"/>'+
  '<path d="M-6 28 Q0 33 6 28" fill="none" stroke="#6d3e24" stroke-width="2" stroke-linecap="round"/>'+
 '</g>';
}

function trLayout(set){
 const raw=Array.isArray(set.lengths)&&set.lengths.length?set.lengths:['142 cm','1.42 m'];
 const p1=trParseLength(raw[0]);
 const has2=raw.length>1&&String(raw[1]??'').trim()!=='';
 const p2=has2?trParseLength(raw[1]):null;
 const yTop=44,yBase=266,H=yBase-yTop;
 // Compute common physical scale in cm (or in p1's unit if custom)
 const cmMax=p1.cm>0?trNiceMax(p1.cm):(p2&&p2.cm>0?trNiceMax(p2.cm):160);
 const max1=p1.mult>0?cmMax/p1.mult:trNiceMax(p1.val||100);
 const max2=p2?(p2.mult>0?cmMax/p2.mult:trNiceMax(p2.val||100)):max1;
 const frac=cmMax>0?Math.max(0,Math.min(1,p1.cm/cmMax)):0;
 const childH=frac*H;
 const yHead=yBase-childH;
 return {p1,p2,has2,yTop,yBase,H,cmMax,max1,max2,childH,yHead};
}

function trStatic(set,showBoth,p){
 const d=trLayout(set);
 const r1X=178,rW=34,childX=280,r2X=348;
 const pillY=Math.max(46,Math.min(238,d.yHead));
 const bg=
  '<rect width="560" height="300" fill="url(#'+p+'bg)"/>'+
  '<line x1="20" y1="'+d.yBase+'" x2="540" y2="'+d.yBase+'" stroke="#39596e" stroke-width="3" stroke-linecap="round"/>'+
  '<rect x="20" y="'+d.yBase+'" width="520" height="34" fill="#09131b" opacity="0.65"/>';
 const ruler1=trBuildRuler(r1X,d.yTop,d.yBase,rW,d.max1,d.p1.unit,p+'r1','left',d.p1.val);
 const sight1='<line x1="'+(r1X+rW)+'" y1="'+d.yHead.toFixed(1)+'" x2="'+childX+'" y2="'+d.yHead.toFixed(1)+'" stroke="#ffe39e" stroke-width="2.4" stroke-dasharray="6 5"/>';
 const pill1=trPill(69,pillY,d.p1.text,{stroke:'#f4be66',color:'#fff6dd'});
 const child=trBuildChild(childX,d.yBase,d.childH,p);
 const ruler2=d.has2&&showBoth?trBuildRuler(r2X,d.yTop,d.yBase,rW,d.max2,d.p2.unit,p+'r2','right',d.p2.val):'';
 const sight2=d.has2&&showBoth?'<line x1="'+childX+'" y1="'+d.yHead.toFixed(1)+'" x2="'+r2X+'" y2="'+d.yHead.toFixed(1)+'" stroke="#8cecf9" stroke-width="2.4" stroke-dasharray="6 5"/>':'';
 const pill2=d.has2&&showBoth?trPill(491,pillY,d.p2.text,{stroke:'#65c7dd',color:'#e7fbff'}):'';
 return trDefs(p)+bg+ruler1+sight1+pill1+child+ruler2+sight2+pill2;
}

scene('two-rulers',{
 set:{lengths:['142 cm','1.42 m']},
 things:['ruler'],
 draw:(L,set)=>{
  const d=trLayout(set);
  const p=TRP;
  const r1X=178,rW=34,childX=280,r2X=348;
  const pillY=Math.max(46,Math.min(238,d.yHead));
  // Interactive tap prompt for the second ruler (hidden when disabled via CSS)
  const tapSvg=TRB.svg(
   '<rect x="6" y="4" width="36" height="222" rx="5" fill="#18384c" fill-opacity="0.45" stroke="#7ef4c8" stroke-width="2.5" stroke-dasharray="7 5"/>'+
   '<line x1="6" y1="59" x2="20" y2="59" stroke="#7ef4c8" stroke-width="2"/>'+
   '<line x1="6" y1="115" x2="20" y2="115" stroke="#7ef4c8" stroke-width="2"/>'+
   '<line x1="6" y1="170" x2="20" y2="170" stroke="#7ef4c8" stroke-width="2"/>'+
   '<rect x="78" y="'+(Math.max(20,Math.min(186,pillY-40-17))).toFixed(1)+'" width="92" height="34" rx="10" fill="#0d202d" stroke="#7ef4c8" stroke-width="2.2"/>'+
   '<text x="124" y="'+(Math.max(20,Math.min(186,pillY-40-17))+24).toFixed(1)+'" text-anchor="middle" font-size="22" font-weight="800" fill="#7ef4c8">?</text>',
   '0 0 206 230'
  );
  return L.full(
    trDefs(p)+
    '<rect width="560" height="300" fill="url(#'+p+'bg)"/>'+
    '<line x1="20" y1="'+d.yBase+'" x2="540" y2="'+d.yBase+'" stroke="#39596e" stroke-width="3" stroke-linecap="round"/>'+
    '<rect x="20" y="'+d.yBase+'" width="520" height="34" fill="#09131b" opacity="0.65"/>'+
    '<g id="trRuler1">'+trBuildRuler(r1X,d.yTop,d.yBase,rW,d.max1,d.p1.unit,p+'r1','left',d.p1.val)+'</g>'+
    '<g id="trSight1"><line x1="'+(r1X+rW)+'" y1="'+d.yHead.toFixed(1)+'" x2="'+childX+'" y2="'+d.yHead.toFixed(1)+'" stroke="#ffe39e" stroke-width="2.4" stroke-dasharray="6 5"/></g>'+
    '<g id="trPill1">'+trPill(69,pillY,d.p1.text,{stroke:'#f4be66',color:'#fff6dd'})+'</g>'+
    '<g id="trChild">'+trBuildChild(childX,d.yBase,d.childH,p)+'</g>'+
    '<g id="trRuler2">'+(d.has2?trBuildRuler(r2X,d.yTop,d.yBase,rW,d.max2,d.p2.unit,p+'r2','right',d.p2.val):'')+'</g>'+
    '<g id="trSight2">'+(d.has2?'<line x1="'+childX+'" y1="'+d.yHead.toFixed(1)+'" x2="'+r2X+'" y2="'+d.yHead.toFixed(1)+'" stroke="#8cecf9" stroke-width="2.4" stroke-dasharray="6 5"/>':'')+'</g>'+
    '<g id="trPill2">'+(d.has2?trPill(491,pillY,d.p2.text,{stroke:'#65c7dd',color:'#e7fbff'}):'')+'</g>'
   )+
   L.piece('ruler',tapSvg,[445,40,206,230],{tap:'The second ruler',also:'disabled'});
 },
 states:{
  first:(L)=>{
   _put(L,'#trRuler2',{opacity:0,transform:'translate(120px,0px)'});
   _put(L,'#trSight2',{opacity:0,transform:'translate(-40px,0px)'});
   _put(L,'#trPill2',{opacity:0,transform:'translate(0px,10px)'});
   _put(L,'#trPill1',{opacity:1,transform:'none'});
   _put(L,'#trChild',{opacity:1,transform:'none'});
  },
  both:(L,set)=>{
   const d=trLayout(set);
   _put(L,'#trRuler2',{opacity:d.has2?1:0,transform:'none'});
   _put(L,'#trSight2',{opacity:d.has2?1:0,transform:'none'});
   _put(L,'#trPill2',{opacity:d.has2?1:0,transform:'none'});
   _put(L,'#trPill1',{opacity:1,transform:'none'});
   _put(L,'#trChild',{opacity:1,transform:'none'});
  }
 },
 moves:{
  measure:{
   from:'first',to:'both',ms:3800,
   play:(L,set)=>{
    const d=trLayout(set);
    if(!d.has2)return [];
    return [
     [_q(L,'#trRuler2'),trTimed([
      [0,{opacity:0,transform:'translate(120px,0px)'}],
      [0.42,{opacity:1,transform:'translate(0px,0px)'}],
      [1,{opacity:1,transform:'translate(0px,0px)'}]
     ]),0,3800],
     [_q(L,'#trSight2'),trTimed([
      [0,{opacity:0,transform:'translate(-40px,0px)'}],
      [0.42,{opacity:0,transform:'translate(-40px,0px)'}],
      [0.64,{opacity:1,transform:'translate(0px,0px)'}],
      [1,{opacity:1,transform:'translate(0px,0px)'}]
     ]),0,3800],
     [_q(L,'#trPill2'),trTimed([
      [0,{opacity:0,transform:'translate(0px,10px)'}],
      [0.64,{opacity:0,transform:'translate(0px,10px)'}],
      [0.84,{opacity:1,transform:'translate(0px,0px)'}],
      [1,{opacity:1,transform:'translate(0px,0px)'}]
     ]),0,3800]
    ];
   }
  }
 },
 cover:set=>TRB.svg(trStatic(set,true,'trc-'))
});
