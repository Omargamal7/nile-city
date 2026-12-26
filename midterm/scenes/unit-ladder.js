const ULB=mathsKit,ULS=scienceKit,ULP='ul-';


const _q=(L,sel)=>L&&L.one?L.one(sel):null;
const _put=(L,sel,props)=>{const e=_q(L,sel);if(!e)return;if('opacity' in props)e.style.opacity=props.opacity;if('transform' in props)e.style.transform=props.transform;};
const ulEsc=v=>String(v??'').replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;');

// Inverse cubic-bezier so the engine's outer easing does not compress mid-motion timing.
const ulEase=u=>{
 let a=0,b=1;
 const B3=(t,p,q)=>3*(1-t)*(1-t)*t*p+3*(1-t)*t*t*q+t*t*t;
 for(let i=0;i<28;i++){const m=(a+b)/2;B3(m,.4,.3)<u?a=m:b=m}
 return B3(a,0,1);
};
const ulTimed=frames=>frames.map(([u,f])=>({...f,offset:u<=0?0:u>=1?1:ulEase(u),easing:'ease-in-out'}));

function ulFmtFactor(f){
 const n=Number(f);
 if(Number.isFinite(n)&&Math.abs(n)>=1000)return Math.round(n).toLocaleString('en-US');
 return String(f??'');
}

function ulParseAmount(text){
 const s=String(text??'').trim();
 if(!s)return null;
 const m=s.match(/^([+-]?[\d,]+(?:\.\d+)?)\s*(.*)$/);
 if(!m)return {text:s,numStr:'',unit:s};
 return {text:s,numStr:m[1],unit:m[2].trim()};
}

// Exact string decimal shift (zero floating-point rounding) for digit-stepping display.
function ulShiftDecimal(numStr,shift){
 const clean=String(numStr||'0').replace(/,/g,'').trim();
 if(!clean)return '0';
 const neg=clean.startsWith('-');
 const body=neg?clean.slice(1):clean;
 const parts=body.split('.');
 const intP=parts[0]||'0';
 const fracP=parts[1]||'';
 let digits=(intP+fracP).replace(/^0+/,'');
 if(!digits)return '0';
 let decPos=intP.length-((intP+fracP).length-digits.length)+shift;
 while(decPos<=0){digits='0'+digits;decPos++;}
 while(decPos>digits.length){digits=digits+'0';}
 let intOut=digits.slice(0,decPos).replace(/^0+(?=\d)/,'')||'0';
 let fracOut=digits.slice(decPos).replace(/0+$/,'');
 if(intOut.length>3){
  intOut=intOut.replace(/\B(?=(\d{3})+(?!\d))/g,',');
 }
 return (neg?'-':'')+intOut+(fracOut?'.'+fracOut:'');
}

function ulDefs(p){
 return '<defs>'+
  ULS.grad(p+'bg',[[0,'#112433'],[100,'#0a1721']],'x2="0" y2="1"')+
  ULS.grad(p+'rail',[[0,'#7ba2b8'],[50,'#4f758b'],[100,'#325063']],'x2="1" y2="0"')+
  ULS.grad(p+'rung0',[[0,'#ffe7a8'],[55,'#f0b35c'],[100,'#c67e2d']],'x2="0" y2="1"')+
  ULS.grad(p+'rung1',[[0,'#d4f5df'],[55,'#6bd4a5'],[100,'#278e6d']],'x2="0" y2="1"')+
  ULS.grad(p+'rung2',[[0,'#c6f5f9'],[55,'#63c4db'],[100,'#2b7ea6']],'x2="0" y2="1"')+
  ULS.grad(p+'rung3',[[0,'#e1d9ff'],[55,'#9b8cf0'],[100,'#5d4ec2']],'x2="0" y2="1"')+
 '</defs>';
}

function ulPill(cx,cy,text,opts={}){
 const raw=String(text??'');
 if(!raw)return '';
 const fs=opts.fs||22;
 const pad=opts.pad||24;
 const w=Math.max(opts.minW||78,Math.min(opts.maxW||210,raw.length*fs*0.56+pad));
 const h=opts.h||38;
 const fill=opts.fill||'#0d202d';
 const stroke=opts.stroke||'#f4be66';
 const col=opts.color||'#fff7e2';
 const x=Math.max(6,Math.min(554-w,cx-w/2));
 const y=Math.max(6,Math.min(294-h,cy-h/2));
 return '<g>'+
  '<rect x="'+x.toFixed(1)+'" y="'+y.toFixed(1)+'" width="'+w.toFixed(1)+'" height="'+h+'" rx="11" fill="'+fill+'" stroke="'+stroke+'" stroke-width="2.4"/>'+
  '<text x="'+(x+w/2).toFixed(1)+'" y="'+(y+h/2+fs*0.35).toFixed(1)+'" text-anchor="middle" font-size="'+fs+'" font-weight="800" fill="'+col+'">'+ulEsc(raw)+'</text>'+
 '</g>';
}

function ulBuildArrow(x,y1,y2,dir,label,color,side,compact){
 // Vertical curved/straight arrow between rung y1 and rung y2 with readable factor pill beside it.
 const yTop=Math.min(y1,y2)+16;
 const yBot=Math.max(y1,y2)-16;
 const midY=(yTop+yBot)/2;
 const isDown=(dir==='down');
 const head=isDown
  ?'M'+(x-7)+','+(yBot-10)+' L'+x+','+yBot+' L'+(x+7)+','+(yBot-10)
  :'M'+(x-7)+','+(yTop+10)+' L'+x+','+yTop+' L'+(x+7)+','+(yTop+10);
 const fs=21;
 const pillW=compact?Math.max(68,Math.min(86,label.length*11.2+10)):Math.max(68,Math.min(108,label.length*fs*0.56+18));
 const pillH=32;
 const px=compact?(x-pillW/2):(side==='left'?(x-12-pillW):(x+12));
 const safePx=Math.max(4,Math.min(556-pillW,px));
 const py=midY-pillH/2;
 return '<g>'+
  '<line x1="'+x+'" y1="'+yTop.toFixed(1)+'" x2="'+x+'" y2="'+yBot.toFixed(1)+'" stroke="'+color+'" stroke-width="3.2" stroke-linecap="round"/>'+
  '<path d="'+head+'" fill="none" stroke="'+color+'" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round"/>'+
  '<rect x="'+safePx.toFixed(1)+'" y="'+py.toFixed(1)+'" width="'+pillW.toFixed(1)+'" height="'+pillH+'" rx="8" fill="#0d202d" stroke="'+color+'" stroke-width="2"/>'+
  '<text x="'+(safePx+pillW/2).toFixed(1)+'" y="'+(py+pillH/2+fs*0.35).toFixed(1)+'" text-anchor="middle" font-size="'+fs+'" font-weight="800" fill="'+color+'">'+ulEsc(label)+'</text>'+
 '</g>';
}

function ulLayout(set){
 const ladders=Array.isArray(set.ladders)&&set.ladders.length?set.ladders:[['km','m','cm','mm']];
 const steps=Array.isArray(set.steps)&&set.steps.length?set.steps:ladders.map(L=>L.slice(1).map(()=>1000));
 const fromAmt=ulParseAmount(set.from);
 const intoAmt=ulParseAmount(set.into);
 const twoLadders=ladders.length>=2;
 const hasConvert=!!fromAmt&&!twoLadders;

 // Ladder centers
 const centers=twoLadders?[140,420]:(hasConvert?[172]:[280]);

 const models=ladders.slice(0,2).map((units,li)=>{
  const n=units.length;
  const cx=centers[li];
  const yStart=n>=4?42:(n===3?52:74);
  const yEnd=n>=4?258:(n===3?248:226);
  const ys=units.map((_,i)=>n<=1?150:yStart+(yEnd-yStart)*(i/(n-1)));
  // Biggest unit at top -> rung width steps down gently from wide to compact
  const maxRW=twoLadders?66:(hasConvert?114:120);
  const minRW=twoLadders?56:(hasConvert?90:92);
  const rws=units.map((_,i)=>n<=1?maxRW:maxRW-(maxRW-minRW)*(i/(n-1)));
  const st=Array.isArray(steps[li])?steps[li]:[];
  return {li,units,cx,ys,rws,steps:st};
 });

 // Conversion geometry for single ladder with from/into
 let conv=null;
 if(hasConvert){
  const m=models[0];
  const findIdx=amt=>{
   if(!amt||!amt.unit)return -1;
   const u=amt.unit.toLowerCase();
   return m.units.findIndex(x=>String(x).toLowerCase()===u);
  };
  let fi=findIdx(fromAmt);
  let ti=findIdx(intoAmt);
  if(fi<0)fi=0;
  if(ti<0)ti=fi===0?Math.min(1,m.units.length-1):0;
  const dir=ti>fi?'down':'up';
  const lo=Math.min(fi,ti),hi=Math.max(fi,ti);
  let totalFactor=1;
  for(let k=lo;k<hi;k++)totalFactor*=(Number(m.steps[k])||10);
  const zeros=Math.max(0,Math.round(Math.log10(totalFactor)));
  const midSteps=[];
  if(zeros>=2&&fromAmt.numStr){
   for(let z=1;z<zeros;z++){
    midSteps.push(ulShiftDecimal(fromAmt.numStr,dir==='down'?z:-z));
   }
  }
  const intoDisplay=intoAmt&&intoAmt.text
   ?intoAmt.text
   :(ulShiftDecimal(fromAmt.numStr,dir==='down'?zeros:-zeros)+(m.units[ti]?' '+m.units[ti]:''));
  conv={
   fi,ti,dir,lo,hi,totalFactor,zeros,midSteps,
   fromText:fromAmt.text,
   intoText:intoDisplay,
   fromY:m.ys[fi],
   toY:m.ys[ti],
   badgeX:416,
   arrowX:m.cx+78
  };
 }

 return {models,twoLadders,hasConvert,conv};
}

function ulDrawLadderSvg(m,p,opts={}){
 const railOff=Math.max(...m.rws)/2+6;
 const y0=m.ys[0]-22,y1=m.ys[m.ys.length-1]+22;
 const rails=
  '<rect x="'+(m.cx-railOff-4).toFixed(1)+'" y="'+y0.toFixed(1)+'" width="7" height="'+(y1-y0).toFixed(1)+'" rx="3.5" fill="url(#'+p+'rail)"/>'+
  '<rect x="'+(m.cx+railOff-3).toFixed(1)+'" y="'+y0.toFixed(1)+'" width="7" height="'+(y1-y0).toFixed(1)+'" rx="3.5" fill="url(#'+p+'rail)"/>';
 const rungs=m.units.map((u,i)=>{
  const rw=m.rws[i],rh=34,rx=m.cx-rw/2,ry=m.ys[i]-rh/2;
  const gi=Math.min(3,i);
  const darkText=(gi<=2);
  return '<g>'+
   '<rect x="'+rx.toFixed(1)+'" y="'+ry.toFixed(1)+'" width="'+rw.toFixed(1)+'" height="'+rh+'" rx="9" fill="url(#'+p+'rung'+gi+')" stroke="#0f2230" stroke-width="2"/>'+
   '<text x="'+m.cx+'" y="'+(m.ys[i]+8).toFixed(1)+'" text-anchor="middle" font-size="23" font-weight="800" fill="'+(darkText?'#102330':'#ffffff')+'">'+ulEsc(u)+'</text>'+
  '</g>';
 }).join('');
 // Neutral center step factors (shown in top state without × or ÷)
 const centerFactors=m.steps.map((f,i)=>{
  const midY=(m.ys[i]+m.ys[i+1])/2;
  const lbl=ulFmtFactor(f);
  const fs=21;
  const pw=Math.max(54,lbl.length*fs*0.58+16);
  return '<g>'+
   '<rect x="'+(m.cx-pw/2).toFixed(1)+'" y="'+(midY-14).toFixed(1)+'" width="'+pw.toFixed(1)+'" height="28" rx="7" fill="#13293a" stroke="#4f758b" stroke-width="1.6"/>'+
   '<text x="'+m.cx+'" y="'+(midY+7).toFixed(1)+'" text-anchor="middle" font-size="'+fs+'" font-weight="800" fill="#d7eef9">'+ulEsc(lbl)+'</text>'+
  '</g>';
 }).join('');
 return rails+centerFactors+rungs;
}

function ulStatic(set,mode,p){
 const d=ulLayout(set);
 const bg='<rect width="560" height="300" fill="url(#'+p+'bg)"/>';
 const laddersSvg=d.models.map(m=>ulDrawLadderSvg(m,p)).join('');
 let extra='';
 if(mode==='walked'){
  d.models.forEach(m=>{
   const aOff=d.twoLadders?88:(Math.max(...m.rws)/2+22);
   m.steps.forEach((f,i)=>{
    const fl=ulFmtFactor(f);
    extra+=ulBuildArrow(m.cx-aOff,m.ys[i],m.ys[i+1],'down','× '+fl,'#ffcb6b','left',d.twoLadders);
    extra+=ulBuildArrow(m.cx+aOff,m.ys[i],m.ys[i+1],'up','÷ '+fl,'#7ef4c8','right',d.twoLadders);
   });
  });
 }else if(d.conv){
  const c=d.conv,m=d.models[0];
  if(mode==='top'){
   extra+=
    '<line x1="'+(m.cx+m.rws[c.fi]/2+6).toFixed(1)+'" y1="'+c.fromY.toFixed(1)+'" x2="'+(c.badgeX-80)+'" y2="'+c.fromY.toFixed(1)+'" stroke="#ffcb6b" stroke-width="2.5" stroke-dasharray="6 5"/>'+
    ulPill(c.badgeX,c.fromY,c.fromText,{stroke:'#ffcb6b',color:'#fff7df'});
  }else if(mode==='changed'){
   const col=c.dir==='down'?'#ffcb6b':'#7ef4c8';
   const sym=c.dir==='down'?'× ':'÷ ';
   for(let k=c.lo;k<c.hi;k++){
    extra+=ulBuildArrow(c.arrowX,m.ys[k],m.ys[k+1],c.dir,sym+ulFmtFactor(m.steps[k]),col,'right');
   }
   extra+=
    '<g opacity="0.35">'+ulPill(c.badgeX,c.fromY,c.fromText,{stroke:'#6c90a6',color:'#b8d2e0'})+'</g>'+
    ulPill(c.badgeX,c.toY,c.intoText,{stroke:col,color:'#ffffff'});
  }
 }
 return ulDefs(p)+bg+laddersSvg+extra;
}

scene('unit-ladder',{
 set:{ladders:[['km','m','cm','mm']],steps:[[1000,100,10]],from:'',into:''},
 things:[],
 draw:(L,set)=>{
  const d=ulLayout(set);
  const p=ULP;
  const laddersSvg=d.models.map(m=>ulDrawLadderSvg(m,p)).join('');

  // Walk arrows & travelers for every ladder
  let walkSvg='';
  d.models.forEach((m,li)=>{
   const aOff=d.twoLadders?88:(Math.max(...m.rws)/2+22);
   m.steps.forEach((f,si)=>{
    const fl=ulFmtFactor(f);
    walkSvg+='<g id="ulDown_'+li+'_'+si+'">'+ulBuildArrow(m.cx-aOff,m.ys[si],m.ys[si+1],'down','× '+fl,'#ffcb6b','left',d.twoLadders)+'</g>';
    walkSvg+='<g id="ulUp_'+li+'_'+si+'">'+ulBuildArrow(m.cx+aOff,m.ys[si],m.ys[si+1],'up','÷ '+fl,'#7ef4c8','right',d.twoLadders)+'</g>';
   });
   walkSvg+='<g id="ulDotDown_'+li+'"><circle cx="'+(m.cx-aOff).toFixed(1)+'" cy="'+m.ys[0].toFixed(1)+'" r="8" fill="#ffcb6b" stroke="#0d202d" stroke-width="2.2"/></g>';
   walkSvg+='<g id="ulDotUp_'+li+'"><circle cx="'+(m.cx+aOff).toFixed(1)+'" cy="'+m.ys[m.ys.length-1].toFixed(1)+'" r="8" fill="#7ef4c8" stroke="#0d202d" stroke-width="2.2"/></g>';
  });

  // Convert overlays (when from is set)
  let convSvg='';
  if(d.conv){
   const c=d.conv,m=d.models[0];
   const col=c.dir==='down'?'#ffcb6b':'#7ef4c8';
   const sym=c.dir==='down'?'× ':'÷ ';
   const actArrows=[];
   for(let k=c.lo;k<c.hi;k++){
    actArrows.push(ulBuildArrow(c.arrowX,m.ys[k],m.ys[k+1],c.dir,sym+ulFmtFactor(m.steps[k]),col,'right'));
   }
   convSvg+=
    '<g id="ulConvArrow">'+actArrows.join('')+'</g>'+
    '<g id="ulFromLink"><line x1="'+(m.cx+m.rws[c.fi]/2+6).toFixed(1)+'" y1="'+c.fromY.toFixed(1)+'" x2="'+(c.badgeX-80)+'" y2="'+c.fromY.toFixed(1)+'" stroke="#ffcb6b" stroke-width="2.5" stroke-dasharray="6 5"/></g>'+
    '<g id="ulFromGhost">'+ulPill(c.badgeX,c.fromY,c.fromText,{stroke:'#6c90a6',color:'#b8d2e0'})+'</g>'+
    '<g id="ulFromBadge">'+ulPill(c.badgeX,c.fromY,c.fromText,{stroke:'#ffcb6b',color:'#fff7df'})+'</g>'+
    '<g id="ulIntoBadge">'+ulPill(c.badgeX,c.toY,c.intoText,{stroke:col,color:'#ffffff'})+'</g>';
   // Intermediate digit-step pills along the path
   c.midSteps.forEach((ms,idx)=>{
    const frac=(idx+1)/(c.midSteps.length+1);
    const my=c.fromY+(c.toY-c.fromY)*frac;
    convSvg+='<g id="ulMidStep_'+idx+'">'+ulPill(c.badgeX,my,ms,{stroke:col,color:'#ffffff',fill:'#153245'})+'</g>';
   });
  }

  return L.full(ulDefs(p)+'<rect width="560" height="300" fill="url(#'+p+'bg)"/>'+laddersSvg+walkSvg+convSvg);
 },
 states:{
  top:(L,set)=>{
   const d=ulLayout(set);
   d.models.forEach((m,li)=>{
    m.steps.forEach((_,si)=>{
     _put(L,'#ulDown_'+li+'_'+si,{opacity:0,transform:'translate(0px,-8px)'});
     _put(L,'#ulUp_'+li+'_'+si,{opacity:0,transform:'translate(0px,8px)'});
    });
    _put(L,'#ulDotDown_'+li,{opacity:0,transform:'none'});
    _put(L,'#ulDotUp_'+li,{opacity:0,transform:'none'});
   });
   if(d.conv){
    _put(L,'#ulConvArrow',{opacity:0,transform:'none'});
    _put(L,'#ulFromLink',{opacity:1,transform:'none'});
    _put(L,'#ulFromGhost',{opacity:0,transform:'none'});
    _put(L,'#ulFromBadge',{opacity:1,transform:'none'});
    _put(L,'#ulIntoBadge',{opacity:0,transform:'none'});
    d.conv.midSteps.forEach((_,idx)=>_put(L,'#ulMidStep_'+idx,{opacity:0,transform:'none'}));
   }
  },
  walked:(L,set)=>{
   const d=ulLayout(set);
   d.models.forEach((m,li)=>{
    m.steps.forEach((_,si)=>{
     _put(L,'#ulDown_'+li+'_'+si,{opacity:1,transform:'none'});
     _put(L,'#ulUp_'+li+'_'+si,{opacity:1,transform:'none'});
    });
    _put(L,'#ulDotDown_'+li,{opacity:0,transform:'none'});
    _put(L,'#ulDotUp_'+li,{opacity:0,transform:'none'});
   });
   if(d.conv){
    _put(L,'#ulConvArrow',{opacity:0,transform:'none'});
    _put(L,'#ulFromLink',{opacity:1,transform:'none'});
    _put(L,'#ulFromGhost',{opacity:0,transform:'none'});
    _put(L,'#ulFromBadge',{opacity:1,transform:'none'});
    _put(L,'#ulIntoBadge',{opacity:0,transform:'none'});
    d.conv.midSteps.forEach((_,idx)=>_put(L,'#ulMidStep_'+idx,{opacity:0,transform:'none'}));
   }
  },
  changed:(L,set)=>{
   const d=ulLayout(set);
   d.models.forEach((m,li)=>{
    m.steps.forEach((_,si)=>{
     _put(L,'#ulDown_'+li+'_'+si,{opacity:0,transform:'none'});
     _put(L,'#ulUp_'+li+'_'+si,{opacity:0,transform:'none'});
    });
    _put(L,'#ulDotDown_'+li,{opacity:0,transform:'none'});
    _put(L,'#ulDotUp_'+li,{opacity:0,transform:'none'});
   });
   if(d.conv){
    _put(L,'#ulConvArrow',{opacity:1,transform:'none'});
    _put(L,'#ulFromLink',{opacity:0,transform:'none'});
    _put(L,'#ulFromGhost',{opacity:0.35,transform:'none'});
    _put(L,'#ulFromBadge',{opacity:0,transform:'none'});
    _put(L,'#ulIntoBadge',{opacity:1,transform:'none'});
    d.conv.midSteps.forEach((_,idx)=>_put(L,'#ulMidStep_'+idx,{opacity:0,transform:'none'}));
   }
  }
 },
 moves:{
  walk:{
   from:'top',to:'walked',ms:5200,
   play:(L,set)=>{
    const d=ulLayout(set);
    const anims=[];
    d.models.forEach((m,li)=>{
     const ns=Math.max(1,m.steps.length);
     const totalDy=m.ys[m.ys.length-1]-m.ys[0];
     // Downward traveler dot (0.02..0.46)
     anims.push([_q(L,'#ulDotDown_'+li),ulTimed([
      [0,{opacity:0,transform:'translate(0px,0px)'}],
      [0.04,{opacity:1,transform:'translate(0px,0px)'}],
      [0.44,{opacity:1,transform:'translate(0px,'+totalDy.toFixed(1)+'px)'}],
      [0.48,{opacity:0,transform:'translate(0px,'+totalDy.toFixed(1)+'px)'}],
      [1,{opacity:0,transform:'translate(0px,'+totalDy.toFixed(1)+'px)'}]
     ]),0,5200]);
     // Downward × arrows appear sequentially as dot passes
     m.steps.forEach((_,si)=>{
      const t0=0.05+(si/ns)*0.36;
      const t1=Math.min(0.46,t0+0.12);
      anims.push([_q(L,'#ulDown_'+li+'_'+si),ulTimed([
       [0,{opacity:0,transform:'translate(0px,-8px)'}],
       [t0,{opacity:0,transform:'translate(0px,-8px)'}],
       [t1,{opacity:1,transform:'translate(0px,0px)'}],
       [1,{opacity:1,transform:'translate(0px,0px)'}]
      ]),0,5200]);
     });
     // Upward traveler dot (0.54..0.92)
     anims.push([_q(L,'#ulDotUp_'+li),ulTimed([
      [0,{opacity:0,transform:'translate(0px,0px)'}],
      [0.52,{opacity:0,transform:'translate(0px,0px)'}],
      [0.56,{opacity:1,transform:'translate(0px,0px)'}],
      [0.90,{opacity:1,transform:'translate(0px,'+(-totalDy).toFixed(1)+'px)'}],
      [0.94,{opacity:0,transform:'translate(0px,'+(-totalDy).toFixed(1)+'px)'}],
      [1,{opacity:0,transform:'translate(0px,'+(-totalDy).toFixed(1)+'px)'}]
     ]),0,5200]);
     // Upward ÷ arrows appear sequentially from bottom to top
     m.steps.forEach((_,si)=>{
      const rev=ns-1-si;
      const t0=0.56+(rev/ns)*0.30;
      const t1=Math.min(0.92,t0+0.12);
      anims.push([_q(L,'#ulUp_'+li+'_'+si),ulTimed([
       [0,{opacity:0,transform:'translate(0px,8px)'}],
       [t0,{opacity:0,transform:'translate(0px,8px)'}],
       [t1,{opacity:1,transform:'translate(0px,0px)'}],
       [1,{opacity:1,transform:'translate(0px,0px)'}]
      ]),0,5200]);
     });
    });
    return anims;
   }
  },
  convert:{
   from:'top',to:'changed',ms:3600,
   play:(L,set)=>{
    const d=ulLayout(set);
    if(!d.conv)return [];
    const c=d.conv;
    const dy=c.toY-c.fromY;
    const anims=[
     [_q(L,'#ulConvArrow'),ulTimed([
      [0,{opacity:0,transform:'translate(0px,'+(c.dir==='down'?-10:10)+'px)'}],
      [0.22,{opacity:1,transform:'translate(0px,0px)'}],
      [1,{opacity:1,transform:'translate(0px,0px)'}]
     ]),0,3600],
     [_q(L,'#ulFromLink'),ulTimed([
      [0,{opacity:1}],
      [0.24,{opacity:1}],
      [0.36,{opacity:0}],
      [1,{opacity:0}]
     ]),0,3600],
     [_q(L,'#ulFromGhost'),ulTimed([
      [0,{opacity:0}],
      [0.28,{opacity:0}],
      [0.42,{opacity:0.35}],
      [1,{opacity:0.35}]
     ]),0,3600]
    ];
    if(c.midSteps.length){
     // From badge leaves its rung as digit stepping begins
     const nM=c.midSteps.length;
     anims.push([_q(L,'#ulFromBadge'),ulTimed([
      [0,{opacity:1,transform:'translate(0px,0px)'}],
      [0.22,{opacity:1,transform:'translate(0px,0px)'}],
      [0.36,{opacity:0,transform:'translate(0px,'+(dy*0.25).toFixed(1)+'px)'}],
      [1,{opacity:0,transform:'translate(0px,'+(dy*0.25).toFixed(1)+'px)'}]
     ]),0,3600]);
     c.midSteps.forEach((_,idx)=>{
      const slot=(0.74-0.30)/nM;
      const tIn=0.30+idx*slot;
      const tHold=tIn+slot*0.55;
      const tOut=tIn+slot*0.95;
      anims.push([_q(L,'#ulMidStep_'+idx),ulTimed([
       [0,{opacity:0,transform:'scale(0.92)'}],
       [Math.max(0.01,tIn-0.02),{opacity:0,transform:'scale(0.92)'}],
       [tIn+0.04,{opacity:1,transform:'scale(1)'}],
       [tHold,{opacity:1,transform:'scale(1)'}],
       [tOut,{opacity:0,transform:'scale(0.94)'}],
       [1,{opacity:0,transform:'scale(0.94)'}]
      ]),0,3600]);
     });
     anims.push([_q(L,'#ulIntoBadge'),ulTimed([
      [0,{opacity:0,transform:'translate(0px,'+(-dy*0.18).toFixed(1)+'px)'}],
      [0.72,{opacity:0,transform:'translate(0px,'+(-dy*0.18).toFixed(1)+'px)'}],
      [0.86,{opacity:1,transform:'translate(0px,0px)'}],
      [1,{opacity:1,transform:'translate(0px,0px)'}]
     ]),0,3600]);
    }else{
     // Direct single-step slide
     anims.push([_q(L,'#ulFromBadge'),ulTimed([
      [0,{opacity:1,transform:'translate(0px,0px)'}],
      [0.24,{opacity:1,transform:'translate(0px,0px)'}],
      [0.72,{opacity:0,transform:'translate(0px,'+dy.toFixed(1)+'px)'}],
      [1,{opacity:0,transform:'translate(0px,'+dy.toFixed(1)+'px)'}]
     ]),0,3600]);
     anims.push([_q(L,'#ulIntoBadge'),ulTimed([
      [0,{opacity:0,transform:'translate(0px,'+(-dy*0.35).toFixed(1)+'px)'}],
      [0.58,{opacity:0,transform:'translate(0px,'+(-dy*0.35).toFixed(1)+'px)'}],
      [0.80,{opacity:1,transform:'translate(0px,0px)'}],
      [1,{opacity:1,transform:'translate(0px,0px)'}]
     ]),0,3600]);
    }
    return anims;
   }
  }
 },
 cover:set=>ULB.svg(ulStatic(set,set&&set.from?'changed':'walked','ulc-'))
});
