const SGB=mathsKit,SGS=scienceKit,SGP='sg-';

const _sgq=(L,sel)=>L&&L.one?L.one(sel):null;
const _sgp=(L,sel,props)=>{
 const e=_sgq(L,sel);if(!e)return;
 if('opacity' in props)e.style.opacity=props.opacity;
 if('transform' in props)e.style.transform=props.transform;
};
const sgEsc=v=>String(v??'').replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;');

// Inverse cubic-bezier so the engine's outer easing does not compress mid-motion timing.
const sgEase=u=>{
 let a=0,b=1;
 const B3=(t,p,q)=>3*(1-t)*(1-t)*t*p+3*(1-t)*t*t*q+t*t*t;
 for(let i=0;i<28;i++){const m=(a+b)/2;B3(m,.4,.3)<u?a=m:b=m}
 return B3(a,0,1);
};
const sgTimed=frames=>frames.map(([u,f])=>({...f,offset:u<=0?0:u>=1?1:sgEase(u),easing:'ease-in-out'}));

// Exact decimal arithmetic using BigInt so large/decimal text inputs never lose precision.
function sgParseDec(tok){
 const raw=String(tok??'').trim().replace(/,/g,'');
 const m=/^([+-]?)(\d+)(?:\.(\d+))?$/.exec(raw);
 if(!m)return {v:0n,d:0,ok:false,num:0};
 const sign=m[1]==='-'?-1n:1n;
 const whole=m[2];
 const frac=m[3]||'';
 const v=sign*BigInt(whole+frac);
 const num=parseFloat(raw);
 return {v,d:frac.length,ok:true,num:Number.isFinite(num)?num:0};
}
function sgAddDec(a,b){
 const d=Math.max(a.d,b.d);
 const av=a.v*(10n**BigInt(d-a.d));
 const bv=b.v*(10n**BigInt(d-b.d));
 return {v:av+bv,d};
}
function sgMulDec(a,b){
 return {v:a.v*b.v,d:a.d+b.d};
}
function sgFmtDec(obj){
 const neg=obj.v<0n;
 let s=(neg?-obj.v:obj.v).toString();
 const d=obj.d;
 if(d>0){
  while(s.length<=d)s='0'+s;
  let intPart=s.slice(0,s.length-d);
  let fracPart=s.slice(s.length-d).replace(/0+$/,'');
  intPart=intPart.replace(/\B(?=(\d{3})+(?!\d))/g,',');
  return (neg?'-':'')+(fracPart?intPart+'.'+fracPart:intPart);
 }
 return (neg?'-':'')+s.replace(/\B(?=(\d{3})+(?!\d))/g,',');
}

function sgLayout(set){
 const groupsRaw=Array.isArray(set.groups)&&set.groups.length?set.groups.map(String):['402','753'];
 const groups=groupsRaw.slice(0,4);
 const eachStr=String(set.each??'83').trim()||'1';
 const look=['kebab','nuts','pencils'].includes(set.look)?set.look:'kebab';

 const gDecs=groups.map(sgParseDec);
 const eDec=sgParseDec(eachStr);
 const sumDec=gDecs.reduce((acc,g)=>sgAddDec(acc,g),{v:0n,d:0});
 const totalStr=String(set.total??'').trim()||sgFmtDec(sumDec);

 const partsIn=Array.isArray(set.parts)?set.parts.map(String):[];
 const parts=groups.map((_,i)=>{
  const given=(partsIn[i]||'').trim();
  return given||sgFmtDec(sgMulDec(gDecs[i],eDec));
 });
 const resultStr=String(set.result??'').trim()||sgFmtDec(sgMulDec(sumDec,eDec));

 const nums=gDecs.map(g=>Math.max(0,g.num));
 const maxN=Math.max(1,...nums);
 const sumN=nums.reduce((a,b)=>a+b,0);
 const n=groups.length;

 // Compute readable, non-overlapping card widths for the separate piles within x=[26..534] (508px span).
 const gap=n>=4?10:(n===3?14:20);
 const avail=508-gap*(n-1);
 const minW=n>=4?92:(n===3?104:116);
 const rawW=nums.map(v=>sumN<=0?avail/n:avail*(v/sumN));
 // Allocate minW floor first, then distribute remaining width proportionally to quantities.
 const rem=Math.max(0,avail-minW*n);
 const ws=nums.map((v,i)=>minW+(sumN>0?rem*(v/sumN):(rem/n)));
 const usedW=ws.reduce((a,b)=>a+b,0)+gap*(n-1);
 let curX=(560-usedW)/2;
 const piles=groups.map((lbl,i)=>{
  const w=ws[i];
  const x=curX;
  curX+=w+gap;
  const ratio=maxN>0?Math.max(0.22,Math.min(1,nums[i]/maxN)):0.5;
  return {i,lbl,num:nums[i],part:parts[i],x,w,cx:x+w/2,ratio};
 });

 // Joined bar: strictly proportional, strictly nonnegative segment widths using cumulative boundaries.
 // Zero piles contribute 0 colored width (no colored rect). Positive piles sum to exact joinedW.
 const joinedW=440;
 const joinedX=60;
 let cumNum=0;
 const mergedPiles=piles.map(pl=>{
  if(sumN<=0||pl.num<=0){
   const mx=joinedX+(sumN>0?(joinedW*(cumNum/sumN)):joinedW/2);
   return {...pl,segW:0,mx,dxJoin:mx-pl.cx};
  }
  const x0=joinedX+joinedW*(cumNum/sumN);
  cumNum+=pl.num;
  const x1=joinedX+joinedW*(cumNum/sumN);
  const segW=Math.max(0,x1-x0);
  return {...pl,segW,mx:x0,dxJoin:(x0+segW/2)-pl.cx};
 });

 return {
  groups,eachStr,look,totalStr,parts,resultStr,
  piles:mergedPiles,n,joinedX,joinedW,sumN
 };
}

function sgDefs(p){
 return '<defs>'+
  SGS.grad(p+'bg',[[0,'#112433'],[100,'#091520']],'x2="0" y2="1"')+
  SGS.grad(p+'card0',[[0,'#1f465e'],[100,'#132e40']],'x2="0" y2="1"')+
  SGS.grad(p+'card1',[[0,'#245158'],[100,'#15353a']],'x2="0" y2="1"')+
  SGS.grad(p+'card2',[[0,'#2e4663'],[100,'#1a2b40']],'x2="0" y2="1"')+
  SGS.grad(p+'card3',[[0,'#3b405e'],[100,'#22263c']],'x2="0" y2="1"')+
  SGS.grad(p+'joined',[[0,'#25576b'],[50,'#1a4052'],[100,'#122e3c']],'x2="0" y2="1"')+
  SGS.grad(p+'each',[[0,'#ffd98a'],[55,'#efb049'],[100,'#c67e1f']],'x2="0" y2="1"')+
  SGS.grad(p+'res',[[0,'#53d9a8'],[55,'#2ab084'],[100,'#1a7c5c']],'x2="0" y2="1"')+
  SGS.grad(p+'part',[[0,'#6ad4f2'],[55,'#359ec4'],[100,'#206a8a']],'x2="0" y2="1"')+
  SGS.grad(p+'sweep',[[0,'rgba(255,222,128,0)'],[50,'rgba(255,222,128,0.65)'],[100,'rgba(255,222,128,0)']],'x2="1" y2="0"')+
 '</defs>';
}

function sgLookIcon(look,cx,cy,count){
 const k=Math.max(1,Math.min(5,count));
 let out='';
 if(look==='kebab'){
  const gap=18;
  const sx=cx-((k-1)*gap)/2;
  for(let i=0;i<k;i++){
   const x=sx+i*gap;
   out+='<line x1="'+x.toFixed(1)+'" y1="'+(cy-16)+'" x2="'+x.toFixed(1)+'" y2="'+(cy+18)+'" stroke="#dce9f2" stroke-width="2" stroke-linecap="round"/>';
   out+='<rect x="'+(x-5).toFixed(1)+'" y="'+(cy-12)+'" width="10" height="7" rx="3" fill="#c96f32" stroke="#6c310f" stroke-width="1"/>';
   out+='<rect x="'+(x-5).toFixed(1)+'" y="'+(cy-2)+'" width="10" height="7" rx="3" fill="#b45922" stroke="#6c310f" stroke-width="1"/>';
   out+='<rect x="'+(x-5).toFixed(1)+'" y="'+(cy+8)+'" width="10" height="6" rx="2.5" fill="#d4803d" stroke="#6c310f" stroke-width="1"/>';
  }
 }else if(look==='nuts'){
  const gap=19;
  const sx=cx-((k-1)*gap)/2;
  for(let i=0;i<k;i++){
   const x=sx+i*gap;
   out+='<ellipse cx="'+x.toFixed(1)+'" cy="'+(cy+2)+'" rx="7.5" ry="10" fill="#d59445" stroke="#6e4416" stroke-width="1.4"/>';
   out+='<path d="M'+(x-3).toFixed(1)+','+(cy-5)+' Q'+x.toFixed(1)+','+(cy+2)+' '+(x-2).toFixed(1)+','+(cy+9)+'" fill="none" stroke="#8a561e" stroke-width="1.2"/>';
   out+='<ellipse cx="'+(x+2).toFixed(1)+'" cy="'+(cy-3)+'" rx="2" ry="3.5" fill="#f7cf86" opacity="0.55"/>';
  }
 }else{
  const gap=15;
  const sx=cx-((k-1)*gap)/2;
  for(let i=0;i<k;i++){
   const x=sx+i*gap;
   out+='<rect x="'+(x-4).toFixed(1)+'" y="'+(cy-12)+'" width="8" height="22" rx="1.5" fill="#f4c74c" stroke="#805e12" stroke-width="1.2"/>';
   out+='<rect x="'+(x-4).toFixed(1)+'" y="'+(cy-16)+'" width="8" height="5" rx="1.5" fill="#ea7a88"/>';
   out+='<polygon points="'+(x-4).toFixed(1)+','+(cy+10)+' '+(x+4).toFixed(1)+','+(cy+10)+' '+x.toFixed(1)+','+(cy+18)+'" fill="#f3d4a5"/>';
   out+='<polygon points="'+(x-1.6).toFixed(1)+','+(cy+15)+' '+(x+1.6).toFixed(1)+','+(cy+15)+' '+x.toFixed(1)+','+(cy+18)+'" fill="#233745"/>';
  }
 }
 return out;
}

function sgEachBadge(d,p,cx,cy,id,opacity){
 const txt='× '+d.eachStr;
 const bw=Math.max(106,txt.length*13+28);
 const x=Math.round(cx-bw/2);
 const y=Math.round(cy-20);
 return '<g id="'+id+'" style="opacity:'+opacity+'">'+
  '<rect x="'+x+'" y="'+y+'" width="'+bw+'" height="40" rx="20" fill="url(#'+p+'each)" stroke="#fff0c4" stroke-width="2"/>'+
  '<text font-family="Fredoka,system-ui,sans-serif" font-weight="700" x="'+cx+'" y="'+(cy+8)+'" text-anchor="middle" font-size="23" fill="#231604">'+sgEsc(txt)+'</text>'+
 '</g>';
}

function sgMarkup(set,p,state){
 const d=sgLayout(set);
 const st=state||'piles';
 const isPiles=st==='piles';
 const isJoined=st==='joined';
 const isTimed=st==='timed';
 const isSplit=st==='split';

 const pileY=74,pileH=108;
 const segColors=['#3898c0','#2fb299','#6d8fe0','#b37ee0'];

 let pilesSvg='';
 d.piles.forEach((pl,i)=>{
  const iconCount=pl.num<=0?0:Math.max(1,Math.min(5,Math.round(1+pl.ratio*3.6)));
  const fs=pl.lbl.length>=6?21:24;
  const dash=pl.num<=0?' stroke-dasharray="6 4"':'';
  pilesSvg+='<g id="sgPile'+i+'" style="opacity:'+(isPiles||isSplit?1:0)+'">'+
   '<rect x="'+pl.x.toFixed(1)+'" y="'+pileY+'" width="'+pl.w.toFixed(1)+'" height="'+pileH+'" rx="14" fill="url(#'+p+'card'+(i%4)+')" stroke="'+segColors[i%4]+'" stroke-width="2.2"'+dash+'/>'+
   (iconCount>0?sgLookIcon(d.look,pl.cx,pileY+36,iconCount):'<text font-family="Nunito,system-ui,sans-serif" font-weight="800" x="'+pl.cx.toFixed(1)+'" y="'+(pileY+43)+'" text-anchor="middle" font-size="21" fill="#89a7b8">empty</text>')+
   '<rect x="'+(pl.x+8).toFixed(1)+'" y="'+(pileY+64)+'" width="'+Math.max(20,pl.w-16).toFixed(1)+'" height="34" rx="10" fill="#0d2130" stroke="#42708a" stroke-width="1.4"/>'+
   '<text font-family="Fredoka,system-ui,sans-serif" font-weight="700" x="'+pl.cx.toFixed(1)+'" y="'+(pileY+89)+'" text-anchor="middle" font-size="'+fs+'" fill="#f4fbff">'+sgEsc(pl.lbl)+'</text>'+
  '</g>';
 });

 let plusSvg='';
 for(let i=0;i<d.piles.length-1;i++){
  const mx=(d.piles[i].x+d.piles[i].w+d.piles[i+1].x)/2;
  plusSvg+='<circle cx="'+mx.toFixed(1)+'" cy="'+(pileY+54)+'" r="13" fill="#17384d" stroke="#7dd0ef" stroke-width="1.8"/>'+
   '<text font-family="Fredoka,system-ui,sans-serif" font-weight="700" x="'+mx.toFixed(1)+'" y="'+(pileY+62)+'" text-anchor="middle" font-size="22" fill="#e6f7ff">+</text>';
 }

 let segsSvg='';
 let hasTinySeg=false;
 d.piles.forEach((pl,i)=>{
  if(pl.num<=0||pl.segW<=0)return;
  const rx=pl.segW>=10?4:1;
  segsSvg+='<rect x="'+pl.mx.toFixed(2)+'" y="'+(pileY+10)+'" width="'+pl.segW.toFixed(2)+'" height="42" rx="'+rx+'" fill="'+segColors[i%4]+'" opacity="0.92" stroke="#0d2230" stroke-width="'+(pl.segW>=6?1.8:0.6)+'"/>';
  if(pl.segW>=58){
   segsSvg+='<text font-family="Fredoka,system-ui,sans-serif" font-weight="700" x="'+(pl.mx+pl.segW/2).toFixed(1)+'" y="'+(pileY+39)+'" text-anchor="middle" font-size="21" fill="#081722">'+sgEsc(pl.lbl)+'</text>';
  }else{
   hasTinySeg=true;
  }
 });
 if(d.sumN<=0){
  segsSvg+='<rect x="'+d.joinedX+'" y="'+(pileY+10)+'" width="'+d.joinedW+'" height="42" rx="8" fill="#0f2534" stroke="#527b94" stroke-width="1.8" stroke-dasharray="6 4"/>';
 }
 // When any segment is too narrow for an inline label, show the full sum expression cleanly in the bottom pill.
 const joinedPillText=hasTinySeg?(d.groups.join(' + ')+' = '+d.totalStr):d.totalStr;
 const totFs=joinedPillText.length>=16?21:(joinedPillText.length>=7?22:25);
 const pillW=Math.min(436,Math.max(216,joinedPillText.length*13+34));
 const joinedSvg='<g id="sgJoined" style="opacity:'+(isJoined||isTimed?1:0)+'">'+
  '<rect x="'+(d.joinedX-10)+'" y="'+pileY+'" width="'+(d.joinedW+20)+'" height="'+pileH+'" rx="16" fill="url(#'+p+'joined)" stroke="#7ce0f5" stroke-width="2.4"/>'+
  segsSvg+
  '<rect x="'+(280-pillW/2).toFixed(1)+'" y="'+(pileY+60)+'" width="'+pillW+'" height="38" rx="12" fill="#0b1f2d" stroke="#7ce0f5" stroke-width="1.8"/>'+
  '<text font-family="Fredoka,system-ui,sans-serif" font-weight="700" x="280" y="'+(pileY+87)+'" text-anchor="middle" font-size="'+totFs+'" fill="#fff7d1">'+sgEsc(joinedPillText)+'</text>'+
 '</g>';

 const sweepSvg='<g id="sgSweep" style="opacity:0">'+
  '<rect x="'+d.joinedX+'" y="'+(pileY+4)+'" width="76" height="'+(pileH-8)+'" rx="12" fill="url(#'+p+'sweep)"/>'+
 '</g>';

 const eachTopSvg=sgEachBadge(d,p,280,34,'sgEachTop',isPiles||isJoined?1:0);

 const eqText=d.totalStr+' × '+d.eachStr;
 const resText='= '+d.resultStr;
 const resFs=resText.length>=10?22:25;
 const eqFs=eqText.length>=13?21:22;
 const timedResSvg='<g id="sgTimedRes" style="opacity:'+(isTimed?1:0)+'">'+
  '<rect x="44" y="210" width="472" height="68" rx="16" fill="#0f2838" stroke="#4ed3a3" stroke-width="2.4"/>'+
  '<text font-family="Fredoka,system-ui,sans-serif" font-weight="700" x="172" y="252" text-anchor="middle" font-size="'+eqFs+'" fill="#ffd885">'+sgEsc(eqText)+'</text>'+
  '<rect x="296" y="220" width="204" height="48" rx="12" fill="url(#'+p+'res)" stroke="#d9fff0" stroke-width="1.8"/>'+
  '<text font-family="Fredoka,system-ui,sans-serif" font-weight="700" x="398" y="253" text-anchor="middle" font-size="'+resFs+'" fill="#062118">'+sgEsc(resText)+'</text>'+
 '</g>';

 let splitPartsSvg='';
 d.piles.forEach((pl,i)=>{
  const pTxt=pl.part;
  const pFs=pTxt.length>=7?21:22;
  const bw=Math.max(88,Math.min(pl.w,160));
  const bx=pl.cx-bw/2;
  const ew=Math.min(96,Math.max(76,pl.w-4));
  splitPartsSvg+='<g id="sgSplitEach'+i+'" style="opacity:'+(isSplit?1:0)+'">'+
   '<rect x="'+(pl.cx-ew/2).toFixed(1)+'" y="22" width="'+ew.toFixed(1)+'" height="34" rx="17" fill="url(#'+p+'each)" stroke="#fff0c4" stroke-width="1.6"/>'+
   '<text font-family="Fredoka,system-ui,sans-serif" font-weight="700" x="'+pl.cx.toFixed(1)+'" y="46" text-anchor="middle" font-size="21" fill="#231604">× '+sgEsc(d.eachStr)+'</text>'+
  '</g>';
  splitPartsSvg+='<g id="sgPart'+i+'" style="opacity:'+(isSplit?1:0)+'">'+
   '<rect x="'+bx.toFixed(1)+'" y="190" width="'+bw.toFixed(1)+'" height="38" rx="11" fill="url(#'+p+'part)" stroke="#d8f5ff" stroke-width="1.6"/>'+
   '<text font-family="Fredoka,system-ui,sans-serif" font-weight="700" x="'+pl.cx.toFixed(1)+'" y="217" text-anchor="middle" font-size="'+pFs+'" fill="#071d29">'+sgEsc(pTxt)+'</text>'+
  '</g>';
 });

 const splitResSvg='<g id="sgSplitRes" style="opacity:'+(isSplit?1:0)+'">'+
  '<rect x="130" y="240" width="300" height="46" rx="14" fill="url(#'+p+'res)" stroke="#d9fff0" stroke-width="2"/>'+
  '<text font-family="Fredoka,system-ui,sans-serif" font-weight="700" x="280" y="271" text-anchor="middle" font-size="'+resFs+'" fill="#062118">'+sgEsc(resText)+'</text>'+
 '</g>';

 return sgDefs(p)+
  '<rect x="0" y="0" width="560" height="300" fill="url(#'+p+'bg)"/>'+
  '<g id="sgPlus" style="opacity:'+(isPiles?0.85:0)+'">'+plusSvg+'</g>'+
  pilesSvg+
  joinedSvg+
  sweepSvg+
  eachTopSvg+
  timedResSvg+
  splitPartsSvg+
  splitResSvg;
}

scene('story-groups',{
 set:{groups:['402','753'],each:'83',total:'',parts:[],result:'',look:'kebab'},
 things:['piles'],
 draw:(L,set)=>{
  const tapX=280,tapY=66,tapW=520,tapH=124;
  const tapSvg=SGB.svg(
   '<rect x="6" y="6" width="'+(tapW-12)+'" height="'+(tapH-12)+'" rx="16" fill="none" stroke="#7ef4c8" stroke-width="3" stroke-dasharray="8 6"/>',
   '0 0 '+tapW+' '+tapH
  );
  return L.full(sgMarkup(set,SGP,'piles'))+
   L.piece('piles',tapSvg,[tapX,tapY,tapW,tapH],{tap:'The piles',also:'disabled'});
 },
 states:{
  piles:(L,set)=>{
   const d=sgLayout(set);
   d.piles.forEach((_,i)=>{
    _sgp(L,'#sgPile'+i,{opacity:'1',transform:'translate(0px,0px)'});
    _sgp(L,'#sgSplitEach'+i,{opacity:'0',transform:'translate(0px,0px)'});
    _sgp(L,'#sgPart'+i,{opacity:'0',transform:'translate(0px,0px)'});
   });
   _sgp(L,'#sgPlus',{opacity:'0.85',transform:'translate(0px,0px)'});
   _sgp(L,'#sgJoined',{opacity:'0',transform:'translate(0px,0px)'});
   _sgp(L,'#sgSweep',{opacity:'0',transform:'translate(0px,0px)'});
   _sgp(L,'#sgEachTop',{opacity:'1',transform:'translate(0px,0px)'});
   _sgp(L,'#sgTimedRes',{opacity:'0',transform:'translate(0px,0px)'});
   _sgp(L,'#sgSplitRes',{opacity:'0',transform:'translate(0px,0px)'});
  },
  joined:(L,set)=>{
   const d=sgLayout(set);
   d.piles.forEach((_,i)=>{
    _sgp(L,'#sgPile'+i,{opacity:'0',transform:'translate(0px,0px)'});
    _sgp(L,'#sgSplitEach'+i,{opacity:'0',transform:'translate(0px,0px)'});
    _sgp(L,'#sgPart'+i,{opacity:'0',transform:'translate(0px,0px)'});
   });
   _sgp(L,'#sgPlus',{opacity:'0',transform:'translate(0px,0px)'});
   _sgp(L,'#sgJoined',{opacity:'1',transform:'translate(0px,0px)'});
   _sgp(L,'#sgSweep',{opacity:'0',transform:'translate(0px,0px)'});
   _sgp(L,'#sgEachTop',{opacity:'1',transform:'translate(0px,0px)'});
   _sgp(L,'#sgTimedRes',{opacity:'0',transform:'translate(0px,0px)'});
   _sgp(L,'#sgSplitRes',{opacity:'0',transform:'translate(0px,0px)'});
  },
  timed:(L,set)=>{
   const d=sgLayout(set);
   d.piles.forEach((_,i)=>{
    _sgp(L,'#sgPile'+i,{opacity:'0',transform:'translate(0px,0px)'});
    _sgp(L,'#sgSplitEach'+i,{opacity:'0',transform:'translate(0px,0px)'});
    _sgp(L,'#sgPart'+i,{opacity:'0',transform:'translate(0px,0px)'});
   });
   _sgp(L,'#sgPlus',{opacity:'0',transform:'translate(0px,0px)'});
   _sgp(L,'#sgJoined',{opacity:'1',transform:'translate(0px,0px)'});
   _sgp(L,'#sgSweep',{opacity:'0',transform:'translate(0px,0px)'});
   _sgp(L,'#sgEachTop',{opacity:'0',transform:'translate(0px,0px)'});
   _sgp(L,'#sgTimedRes',{opacity:'1',transform:'translate(0px,0px)'});
   _sgp(L,'#sgSplitRes',{opacity:'0',transform:'translate(0px,0px)'});
  },
  split:(L,set)=>{
   const d=sgLayout(set);
   d.piles.forEach((_,i)=>{
    _sgp(L,'#sgPile'+i,{opacity:'1',transform:'translate(0px,0px)'});
    _sgp(L,'#sgSplitEach'+i,{opacity:'1',transform:'translate(0px,0px)'});
    _sgp(L,'#sgPart'+i,{opacity:'1',transform:'translate(0px,0px)'});
   });
   _sgp(L,'#sgPlus',{opacity:'0',transform:'translate(0px,0px)'});
   _sgp(L,'#sgJoined',{opacity:'0',transform:'translate(0px,0px)'});
   _sgp(L,'#sgSweep',{opacity:'0',transform:'translate(0px,0px)'});
   _sgp(L,'#sgEachTop',{opacity:'0',transform:'translate(0px,0px)'});
   _sgp(L,'#sgTimedRes',{opacity:'0',transform:'translate(0px,0px)'});
   _sgp(L,'#sgSplitRes',{opacity:'1',transform:'translate(0px,0px)'});
  }
 },
 moves:{
  join:{
   from:'piles',to:'joined',ms:3200,
   play:(L,set)=>{
    const d=sgLayout(set);
    const anims=[];
    d.piles.forEach((pl,i)=>{
     anims.push([_sgq(L,'#sgPile'+i),sgTimed([
      [0,{opacity:1,transform:'translate(0px,0px)'}],
      [0.14,{opacity:1,transform:'translate(0px,-6px)'}],
      [0.54,{opacity:1,transform:'translate('+pl.dxJoin.toFixed(1)+'px,0px)'}],
      [0.70,{opacity:0,transform:'translate('+pl.dxJoin.toFixed(1)+'px,0px)'}],
      [1,{opacity:0,transform:'translate('+pl.dxJoin.toFixed(1)+'px,0px)'}]
     ]),0,3200]);
    });
    anims.push(
     [_sgq(L,'#sgPlus'),sgTimed([
      [0,{opacity:0.85}],[0.38,{opacity:0.85}],[0.54,{opacity:0}],[1,{opacity:0}]
     ]),0,3200],
     [_sgq(L,'#sgJoined'),sgTimed([
      [0,{opacity:0,transform:'scale(0.96)'}],
      [0.52,{opacity:0,transform:'scale(0.96)'}],
      [0.74,{opacity:1,transform:'scale(1)'}],
      [1,{opacity:1,transform:'scale(1)'}]
     ]),0,3200],
     [_sgq(L,'#sgEachTop'),sgTimed([[0,{opacity:1}],[1,{opacity:1}]]),0,3200]
    );
    return anims;
   }
  },
  times:{
   from:'joined',to:'timed',ms:4200,
   play:(L,set)=>{
    const d=sgLayout(set);
    const sweepDist=Math.max(180,d.joinedW-60);
    return [
     [_sgq(L,'#sgJoined'),sgTimed([[0,{opacity:1}],[1,{opacity:1}]]),0,4200],
     [_sgq(L,'#sgEachTop'),sgTimed([
      [0,{opacity:1,transform:'translate(0px,0px)'}],
      [0.12,{opacity:1,transform:'translate(0px,6px)'}],
      [0.42,{opacity:1,transform:'translate(0px,100px)'}],
      [0.62,{opacity:0,transform:'translate(0px,138px)'}],
      [1,{opacity:0,transform:'translate(0px,138px)'}]
     ]),0,4200],
     [_sgq(L,'#sgSweep'),sgTimed([
      [0,{opacity:0,transform:'translate(0px,0px)'}],
      [0.36,{opacity:0,transform:'translate(0px,0px)'}],
      [0.46,{opacity:1,transform:'translate(20px,0px)'}],
      [0.70,{opacity:1,transform:'translate('+sweepDist+'px,0px)'}],
      [0.78,{opacity:0,transform:'translate('+sweepDist+'px,0px)'}],
      [1,{opacity:0,transform:'translate('+sweepDist+'px,0px)'}]
     ]),0,4200],
     [_sgq(L,'#sgTimedRes'),sgTimed([
      [0,{opacity:0,transform:'translate(0px,14px)'}],
      [0.66,{opacity:0,transform:'translate(0px,14px)'}],
      [0.88,{opacity:1,transform:'translate(0px,0px)'}],
      [1,{opacity:1,transform:'translate(0px,0px)'}]
     ]),0,4200]
    ];
   }
  },
  run:{
   from:'piles',to:'timed',ms:5800,
   play:(L,set)=>{
    const d=sgLayout(set);
    const sweepDist=Math.max(180,d.joinedW-60);
    const anims=[];
    d.piles.forEach((pl,i)=>{
     anims.push([_sgq(L,'#sgPile'+i),sgTimed([
      [0,{opacity:1,transform:'translate(0px,0px)'}],
      [0.10,{opacity:1,transform:'translate(0px,-6px)'}],
      [0.34,{opacity:1,transform:'translate('+pl.dxJoin.toFixed(1)+'px,0px)'}],
      [0.44,{opacity:0,transform:'translate('+pl.dxJoin.toFixed(1)+'px,0px)'}],
      [1,{opacity:0,transform:'translate('+pl.dxJoin.toFixed(1)+'px,0px)'}]
     ]),0,5800]);
    });
    anims.push(
     [_sgq(L,'#sgPlus'),sgTimed([
      [0,{opacity:0.85}],[0.26,{opacity:0.85}],[0.36,{opacity:0}],[1,{opacity:0}]
     ]),0,5800],
     [_sgq(L,'#sgJoined'),sgTimed([
      [0,{opacity:0}],[0.34,{opacity:0}],[0.46,{opacity:1}],[1,{opacity:1}]
     ]),0,5800],
     [_sgq(L,'#sgEachTop'),sgTimed([
      [0,{opacity:1,transform:'translate(0px,0px)'}],
      [0.48,{opacity:1,transform:'translate(0px,0px)'}],
      [0.66,{opacity:1,transform:'translate(0px,100px)'}],
      [0.78,{opacity:0,transform:'translate(0px,138px)'}],
      [1,{opacity:0,transform:'translate(0px,138px)'}]
     ]),0,5800],
     [_sgq(L,'#sgSweep'),sgTimed([
      [0,{opacity:0,transform:'translate(0px,0px)'}],
      [0.58,{opacity:0,transform:'translate(0px,0px)'}],
      [0.66,{opacity:1,transform:'translate(20px,0px)'}],
      [0.82,{opacity:1,transform:'translate('+sweepDist+'px,0px)'}],
      [0.88,{opacity:0,transform:'translate('+sweepDist+'px,0px)'}],
      [1,{opacity:0,transform:'translate('+sweepDist+'px,0px)'}]
     ]),0,5800],
     [_sgq(L,'#sgTimedRes'),sgTimed([
      [0,{opacity:0,transform:'translate(0px,14px)'}],
      [0.74,{opacity:0,transform:'translate(0px,14px)'}],
      [0.92,{opacity:1,transform:'translate(0px,0px)'}],
      [1,{opacity:1,transform:'translate(0px,0px)'}]
     ]),0,5800]
    );
    return anims;
   }
  },
  other:{
   from:'piles',to:'split',ms:5200,
   play:(L,set)=>{
    const d=sgLayout(set);
    const anims=[
     [_sgq(L,'#sgEachTop'),sgTimed([
      [0,{opacity:1}],[0.12,{opacity:0}],[1,{opacity:0}]
     ]),0,5200],
     [_sgq(L,'#sgPlus'),sgTimed([
      [0,{opacity:0.85}],[0.18,{opacity:0}],[1,{opacity:0}]
     ]),0,5200]
    ];
    const span=0.58/Math.max(1,d.n);
    d.piles.forEach((_,i)=>{
     const t0=0.10+i*span;
     const tMid=t0+span*0.45;
     const tEnd=t0+span*0.90;
     anims.push(
      [_sgq(L,'#sgSplitEach'+i),sgTimed([
       [0,{opacity:0,transform:'translate(0px,-16px)'}],
       [t0,{opacity:0,transform:'translate(0px,-16px)'}],
       [tMid,{opacity:1,transform:'translate(0px,0px)'}],
       [1,{opacity:1,transform:'translate(0px,0px)'}]
      ]),0,5200],
      [_sgq(L,'#sgPile'+i),sgTimed([
       [0,{opacity:1,transform:'translate(0px,0px)'}],
       [tMid,{opacity:1,transform:'translate(0px,0px)'}],
       [Math.min(0.95,tMid+0.06),{opacity:1,transform:'translate(0px,-5px)'}],
       [tEnd,{opacity:1,transform:'translate(0px,0px)'}],
       [1,{opacity:1,transform:'translate(0px,0px)'}]
      ]),0,5200],
      [_sgq(L,'#sgPart'+i),sgTimed([
       [0,{opacity:0,transform:'translate(0px,-10px)'}],
       [tMid,{opacity:0,transform:'translate(0px,-10px)'}],
       [tEnd,{opacity:1,transform:'translate(0px,0px)'}],
       [1,{opacity:1,transform:'translate(0px,0px)'}]
      ]),0,5200]
     );
    });
    anims.push([_sgq(L,'#sgSplitRes'),sgTimed([
     [0,{opacity:0,transform:'translate(0px,14px)'}],
     [0.72,{opacity:0,transform:'translate(0px,14px)'}],
     [0.92,{opacity:1,transform:'translate(0px,0px)'}],
     [1,{opacity:1,transform:'translate(0px,0px)'}]
    ]),0,5200]);
    return anims;
   }
  }
 },
 cover:set=>SGB.svg(sgMarkup(set,'sgc-','joined'))
});
