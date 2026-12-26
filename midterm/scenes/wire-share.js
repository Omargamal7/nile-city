const WSB=mathsKit,WSS=scienceKit,WSP='ws-';

const _wsq=(L,sel)=>L&&L.one?L.one(sel):null;
const _wsp=(L,sel,props)=>{
 const e=_wsq(L,sel);if(!e)return;
 if('opacity' in props)e.style.opacity=props.opacity;
 if('transform' in props)e.style.transform=props.transform;
};
const wsEsc=v=>String(v??'').replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;');

const wsEase=u=>{
 let a=0,b=1;
 const B3=(t,p,q)=>3*(1-t)*(1-t)*t*p+3*(1-t)*t*t*q+t*t*t;
 for(let i=0;i<28;i++){const m=(a+b)/2;B3(m,.4,.3)<u?a=m:b=m}
 return B3(a,0,1);
};
const wsTimed=frames=>frames.map(([u,f])=>({...f,offset:u<=0?0:u>=1?1:wsEase(u),easing:'ease-in-out'}));

// Exact decimal arithmetic so "3" + "0.7" + "0.05" === "3.75" without float drift.
function wsParseDec(tok){
 const raw=String(tok??'').trim().replace(/,/g,'');
 const m=/^([+-]?)(\d+)(?:\.(\d+))?$/.exec(raw);
 if(!m)return {v:0n,d:0,num:0};
 const sign=m[1]==='-'?-1n:1n;
 const whole=m[2],frac=m[3]||'';
 const v=sign*BigInt(whole+frac);
 const num=parseFloat(raw);
 return {v,d:frac.length,num:Number.isFinite(num)?num:0};
}
function wsAddDec(a,b){
 const d=Math.max(a.d,b.d);
 return {v:a.v*(10n**BigInt(d-a.d))+b.v*(10n**BigInt(d-b.d)),d};
}
function wsFmtDec(obj){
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

// Derive exact wholes/tenths/hundredths rounds when caller provides custom length/parts without explicit arrays.
function wsDeriveRounds(lenStr,partsStr){
 const L=wsParseDec(lenStr),P=wsParseDec(partsStr);
 if(P.v<=0n)return {each:['0','0','0'],rest:['0','0','0']};
 const d=Math.max(L.d,P.d);
 const Lv=L.v*(10n**BigInt(d-L.d));
 const Pv=P.v*(10n**BigInt(d-P.d));
 const q0=Lv/Pv;
 const r0=Lv%Pv;
 const q1=(r0*10n)/Pv;
 const r1=(r0*10n)%Pv;
 const q2=(r1*10n)/Pv;
 const r2=(r1*10n)%Pv;
 return {
  each:[wsFmtDec({v:q0,d:0}),wsFmtDec({v:q1,d:1}),wsFmtDec({v:q2,d:2})],
  rest:[wsFmtDec({v:r0,d}),wsFmtDec({v:r1,d:d+1}),wsFmtDec({v:r2,d:d+2})]
 };
}

function wsLayout(set){
 const lengthStr=String(set.length??'150').trim()||'150';
 const partsStr=String(set.parts??'40').trim()||'40';
 const derived=wsDeriveRounds(lengthStr,partsStr);
 const hasExplicitEach=Array.isArray(set.each)&&set.each.length>0;
 const hasExplicitRest=Array.isArray(set.rest)&&set.rest.length>0;
 const eachArr=hasExplicitEach?set.each.map(String):derived.each;
 const restArr=hasExplicitRest?set.rest.map(String):derived.rest;

 const e0=eachArr[0]||'0';
 const e1=eachArr[1]||'0';
 const e2=eachArr[2]||'0';
 const r0=restArr[0]||'0';
 const r1=restArr[1]!==undefined?restArr[1]:'0';
 const r2=restArr[2]!==undefined?restArr[2]:'0';

 const d0=wsParseDec(e0),d1=wsParseDec(e1),d2=wsParseDec(e2);
 const cum0=wsFmtDec(d0);
 const cum1=wsFmtDec(wsAddDec(d0,d1));
 const cum2=wsFmtDec(wsAddDec(wsAddDec(d0,d1),d2));

 // Strictly linear proportional recipient bar widths (no nonlinear inflation of tiny segments).
 const totEach=Math.max(0,d0.num+d1.num+d2.num);
 const barMaxW=250;
 const w0=totEach>0&&d0.num>0?(barMaxW*(d0.num/totEach)):0;
 const w1=totEach>0&&d1.num>0?(barMaxW*(d1.num/totEach)):0;
 const w2=totEach>0&&d2.num>0?(barMaxW*(d2.num/totEach)):0;

 // Strictly linear proportional remainder bar widths (e.g. 2/30 = 6.67% of rw0, never sqrt).
 const r0n=Math.max(0,wsParseDec(r0).num);
 const r1n=Math.max(0,wsParseDec(r1).num);
 const r2n=Math.max(0,wsParseDec(r2).num);
 const rBase=Math.max(r0n,r1n,r2n);
 const restMaxW=136;
 const rw0=rBase>0&&r0n>0?(restMaxW*(r0n/rBase)):0;
 const rw1=rBase>0&&r1n>0?(restMaxW*(r1n/rBase)):0;
 const rw2=rBase>0&&r2n>0?(restMaxW*(r2n/rBase)):0;

 // Render min(actual parts, 4) recipient rows; show ellipsis ONLY when actual parts > 4.
 const partsNum=Math.max(1,Math.round(wsParseDec(partsStr).num||1));
 const hasEllipsis=partsNum>4;
 const rows=[];
 if(!hasEllipsis){
  const ysMap={1:[128],2:[104,158],3:[84,128,172],4:[74,108,142,176]};
  const ys=ysMap[partsNum]||[128];
  for(let i=0;i<partsNum;i++){
   rows.push({idx:i,y:ys[i],label:'#'+(i+1)});
  }
 }else{
  const ys=[74,108,142,190];
  ys.forEach((y,i)=>rows.push({idx:i,y,label:i<3?('#'+(i+1)):('#'+partsStr)}));
 }

 return {
  lengthStr,partsStr,partsNum,hasEllipsis,rows,
  e0,e1,e2,r0,r1,r2,
  cum0,cum1,cum2,
  w0,w1,w2,rw0,rw1,rw2,r0n,r1n,r2n,
  hasTenth:d1.num>0,hasHund:d2.num>0
 };
}

function wsDefs(p){
 return '<defs>'+
  WSS.grad(p+'bg',[[0,'#112433'],[100,'#091520']],'x2="0" y2="1"')+
  WSS.grad(p+'w0',[[0,'#80e2f7'],[50,'#32a4cc'],[100,'#1d6f8f']],'x2="0" y2="1"')+
  WSS.grad(p+'w1',[[0,'#ffe194'],[50,'#efb145'],[100,'#b8731b']],'x2="0" y2="1"')+
  WSS.grad(p+'w2',[[0,'#7ef2c4'],[50,'#34bd8d'],[100,'#1a7c5a']],'x2="0" y2="1"')+
  WSS.grad(p+'rest',[[0,'#ffad85'],[50,'#e06e42'],[100,'#a33f1c']],'x2="0" y2="1"')+
  WSS.grad(p+'blade',[[0,'#ffffff'],[50,'#ffd875'],[100,'#d48a20']],'x2="0" y2="1"')+
  WSS.grad(p+'card',[[0,'#173549'],[100,'#0e2230']],'x2="0" y2="1"')+
 '</defs>';
}

function wsMarkup(set,p,state){
 const d=wsLayout(set);
 const st=state||'wholes';
 const isThings=st==='things';
 const showTenth=st==='tenths'||st==='hundredths';
 const showHund=st==='hundredths';

 const barX=70;
 let rowsSvg='';
 d.rows.forEach(row=>{
  const ry=row.y,idx=row.idx;
  rowsSvg+='<text font-family="Nunito,system-ui,sans-serif" font-weight="800" x="46" y="'+(ry+18)+'" text-anchor="middle" font-size="21" fill="#9bc2d6">'+wsEsc(row.label)+'</text>';
  if(d.w0>0){
   rowsSvg+='<rect x="'+barX+'" y="'+ry+'" width="'+d.w0.toFixed(2)+'" height="22" rx="'+(d.w0>=8?4:1.5)+'" fill="url(#'+p+'w0)" stroke="#c7f5ff" stroke-width="1.2"/>';
  }
  if(d.w1>0){
   rowsSvg+='<rect id="wsSeg1_'+idx+'" x="'+(barX+d.w0).toFixed(2)+'" y="'+ry+'" width="'+d.w1.toFixed(2)+'" height="22" rx="'+(d.w1>=8?3:1)+'" fill="url(#'+p+'w1)" stroke="#fff1c2" stroke-width="'+(d.w1>=6?1.2:0.7)+'" style="opacity:'+(showTenth?1:0)+'"/>';
  }
  if(d.w2>0){
   rowsSvg+='<rect id="wsSeg2_'+idx+'" x="'+(barX+d.w0+d.w1).toFixed(2)+'" y="'+ry+'" width="'+d.w2.toFixed(2)+'" height="22" rx="'+(d.w2>=8?2.5:0.8)+'" fill="url(#'+p+'w2)" stroke="#dcfff0" stroke-width="'+(d.w2>=6?1.1:0.6)+'" style="opacity:'+(showHund?1:0)+'"/>';
  }
 });
 if(d.hasEllipsis){
  rowsSvg+='<circle cx="136" cy="176" r="2.8" fill="#89b5cc"/><circle cx="152" cy="176" r="2.8" fill="#89b5cc"/><circle cx="168" cy="176" r="2.8" fill="#89b5cc"/>';
 }

 // Only emit flying strips when that round actually distributes a nonzero quantity.
 let fly1Svg='';
 let fly2Svg='';
 if(d.hasTenth&&d.w1>0){
  d.rows.forEach(row=>{
   fly1Svg+='<rect id="wsFly1_'+row.idx+'" x="410" y="132" width="'+d.w1.toFixed(2)+'" height="18" rx="'+(d.w1>=8?3:1)+'" fill="url(#'+p+'w1)" stroke="#fff3c7" stroke-width="'+(d.w1>=6?1.2:0.7)+'" style="opacity:0"/>';
  });
 }
 if(d.hasHund&&d.w2>0){
  d.rows.forEach(row=>{
   fly2Svg+='<rect id="wsFly2_'+row.idx+'" x="410" y="132" width="'+d.w2.toFixed(2)+'" height="18" rx="'+(d.w2>=8?2.5:0.8)+'" fill="url(#'+p+'w2)" stroke="#dcfff0" stroke-width="'+(d.w2>=6?1.1:0.6)+'" style="opacity:0"/>';
  });
 }

 const restBoxX=362,restBoxW=180;
 const restBarX=384;
 const r0Label=d.r0n>0?(d.r0+' m left'):'0 left';
 const r1Label=d.r1n>0?(d.r1+' m left'):'0 left';
 const r2Label=d.r2n>0?(d.r2+' m left'):'0 left';

 let ticksSvg='';
 if(d.rw0>0){
  for(let t=1;t<10;t++){
   const tx=restBarX+(d.rw0*t)/10;
   ticksSvg+='<line x1="'+tx.toFixed(1)+'" y1="122" x2="'+tx.toFixed(1)+'" y2="156" stroke="#fff0b8" stroke-width="2"/>';
  }
 }

 const restZoneSvg='<g id="wsRestZone">'+
  '<rect x="'+restBoxX+'" y="62" width="'+restBoxW+'" height="158" rx="14" fill="url(#'+p+'card)" stroke="#e6895e" stroke-width="2"/>'+
  '<text font-family="Nunito,system-ui,sans-serif" font-weight="800" x="'+(restBoxX+restBoxW/2)+'" y="88" text-anchor="middle" font-size="21" fill="#ffd2bc">Rest</text>'+
  '<g id="wsRest0" style="opacity:'+(st==='wholes'?1:0)+'">'+
   (d.rw0>0?'<rect x="'+restBarX+'" y="124" width="'+d.rw0.toFixed(2)+'" height="28" rx="'+(d.rw0>=10?6:2)+'" fill="url(#'+p+'rest)" stroke="#ffd6c2" stroke-width="1.5"/>':'')+
   '<text font-family="Fredoka,system-ui,sans-serif" font-weight="700" x="'+(restBoxX+restBoxW/2)+'" y="192" text-anchor="middle" font-size="22" fill="#ffd9c2">'+wsEsc(r0Label)+'</text>'+
  '</g>'+
  '<g id="wsRest1" style="opacity:'+(st==='tenths'?1:0)+'">'+
   (d.rw1>0?'<rect x="'+restBarX+'" y="124" width="'+d.rw1.toFixed(2)+'" height="28" rx="'+(d.rw1>=10?5:1.5)+'" fill="url(#'+p+'rest)" stroke="#ffd6c2" stroke-width="'+(d.rw1>=8?1.4:0.9)+'"/>':'')+
   '<text font-family="Fredoka,system-ui,sans-serif" font-weight="700" x="'+(restBoxX+restBoxW/2)+'" y="192" text-anchor="middle" font-size="22" fill="#ffe194">'+wsEsc(r1Label)+'</text>'+
  '</g>'+
  '<g id="wsRest2" style="opacity:'+(st==='hundredths'?1:0)+'">'+
   (d.rw2>0?'<rect x="'+restBarX+'" y="124" width="'+d.rw2.toFixed(2)+'" height="28" rx="'+(d.rw2>=10?5:1.5)+'" fill="url(#'+p+'rest)" stroke="#ffd6c2" stroke-width="'+(d.rw2>=8?1.4:0.9)+'"/>':'')+
   '<text font-family="Fredoka,system-ui,sans-serif" font-weight="700" x="'+(restBoxX+restBoxW/2)+'" y="192" text-anchor="middle" font-size="23" fill="#7ef2c4">'+wsEsc(r2Label)+'</text>'+
  '</g>'+
  '<g id="wsCutTicks" style="opacity:0">'+ticksSvg+'</g>'+
  '<g id="wsRestBlade" style="opacity:0">'+
   '<line x1="'+restBarX+'" y1="112" x2="'+restBarX+'" y2="164" stroke="url(#'+p+'blade)" stroke-width="4" stroke-linecap="round"/>'+
  '</g>'+
 '</g>';

 const read1Txt=d.hasTenth?('Each: '+d.cum0+' + '+d.e1+' = '+d.cum1+' m'):('Each: '+d.cum1+' m');
 const eachReadoutSvg=
  '<g id="wsRead0" style="opacity:'+(st==='wholes'?1:0)+'">'+
   '<rect x="20" y="234" width="328" height="48" rx="12" fill="#132e40" stroke="#62c4e8" stroke-width="1.8"/>'+
   '<text font-family="Fredoka,system-ui,sans-serif" font-weight="700" x="184" y="266" text-anchor="middle" font-size="23" fill="#e8f9ff">Each: '+wsEsc(d.cum0)+' m</text>'+
  '</g>'+
  '<g id="wsRead1" style="opacity:'+(st==='tenths'?1:0)+'">'+
   '<rect x="20" y="234" width="328" height="48" rx="12" fill="#173444" stroke="#f5c25b" stroke-width="2"/>'+
   '<text font-family="Fredoka,system-ui,sans-serif" font-weight="700" x="184" y="266" text-anchor="middle" font-size="22" fill="#ffe7a6">'+wsEsc(read1Txt)+'</text>'+
  '</g>'+
  '<g id="wsRead2" style="opacity:'+(st==='hundredths'?1:0)+'">'+
   '<rect x="20" y="234" width="328" height="48" rx="12" fill="#123836" stroke="#53d9a8" stroke-width="2.2"/>'+
   '<text font-family="Fredoka,system-ui,sans-serif" font-weight="700" x="184" y="266" text-anchor="middle" font-size="23" fill="#b3ffdf">Each: '+wsEsc(d.cum2)+' m</text>'+
  '</g>';

 const shareStageSvg='<g id="wsShareStage" style="opacity:'+(isThings?0:1)+'">'+
  '<rect x="20" y="14" width="522" height="36" rx="18" fill="#143144" stroke="#4f8eab" stroke-width="1.5"/>'+
  '<text font-family="Fredoka,system-ui,sans-serif" font-weight="700" x="281" y="39" text-anchor="middle" font-size="21" fill="#eaf8ff">'+wsEsc(d.lengthStr)+' m  ÷  '+wsEsc(d.partsStr)+' equal parts</text>'+
  '<rect x="20" y="62" width="328" height="158" rx="14" fill="url(#'+p+'card)" stroke="#4c8fb0" stroke-width="1.8"/>'+
  rowsSvg+
  restZoneSvg+
  fly1Svg+
  fly2Svg+
  eachReadoutSvg+
 '</g>';

 const thingsStageSvg='<g id="wsThingsStage" style="opacity:'+(isThings?1:0)+'">'+
  '<rect x="26" y="34" width="244" height="232" rx="16" fill="url(#'+p+'card)" stroke="#53d9a8" stroke-width="2.2"/>'+
  '<text font-family="Fredoka,system-ui,sans-serif" font-weight="700" x="148" y="72" text-anchor="middle" font-size="24" fill="#d8fff0">Wire</text>'+
  '<g id="wsWireLeft"><rect x="52" y="138" width="94" height="16" rx="6" fill="url(#'+p+'w1)" stroke="#fff0c4" stroke-width="1.4"/></g>'+
  '<g id="wsWireRight"><rect x="150" y="138" width="94" height="16" rx="6" fill="url(#'+p+'w1)" stroke="#fff0c4" stroke-width="1.4"/></g>'+
  '<g id="wsWireBlade" style="opacity:'+(isThings?1:0)+'">'+
   '<line x1="148" y1="104" x2="148" y2="186" stroke="url(#'+p+'blade)" stroke-width="4" stroke-linecap="round"/>'+
   '<polygon points="140,94 156,94 148,108" fill="#ffe599"/>'+
  '</g>'+
  '<g id="wsWireOk" style="opacity:'+(isThings?1:0)+'">'+
   '<rect x="82" y="206" width="132" height="40" rx="20" fill="#1b5e49" stroke="#7ef2c4" stroke-width="2"/>'+
   '<text font-family="Fredoka,system-ui,sans-serif" font-weight="700" x="148" y="234" text-anchor="middle" font-size="22" fill="#d9fff0">Can cut</text>'+
  '</g>'+
  '<rect x="290" y="34" width="244" height="232" rx="16" fill="url(#'+p+'card)" stroke="#f0786c" stroke-width="2.2"/>'+
  '<text font-family="Fredoka,system-ui,sans-serif" font-weight="700" x="412" y="72" text-anchor="middle" font-size="24" fill="#ffe0dc">Football</text>'+
  '<g id="wsBall">'+
   '<circle cx="424" cy="146" r="34" fill="#f5f8fa" stroke="#223542" stroke-width="2.5"/>'+
   '<polygon points="424,132 436,141 431,155 417,155 412,141" fill="#1c2c38"/>'+
   '<line x1="424" y1="112" x2="424" y2="132" stroke="#1c2c38" stroke-width="2"/>'+
   '<line x1="436" y1="141" x2="455" y2="135" stroke="#1c2c38" stroke-width="2"/>'+
   '<line x1="412" y1="141" x2="393" y2="135" stroke="#1c2c38" stroke-width="2"/>'+
   '<line x1="431" y1="155" x2="443" y2="173" stroke="#1c2c38" stroke-width="2"/>'+
   '<line x1="417" y1="155" x2="405" y2="173" stroke="#1c2c38" stroke-width="2"/>'+
  '</g>'+
  '<g id="wsBallBlade" style="opacity:'+(isThings?1:0)+'">'+
   '<line x1="364" y1="110" x2="364" y2="182" stroke="url(#'+p+'blade)" stroke-width="4" stroke-linecap="round"/>'+
   '<line x1="376" y1="118" x2="376" y2="174" stroke="#ff6b6b" stroke-width="4" stroke-linecap="round"/>'+
  '</g>'+
  '<g id="wsBallNo" style="opacity:'+(isThings?1:0)+'">'+
   '<rect x="336" y="206" width="152" height="40" rx="20" fill="#632222" stroke="#ff8a80" stroke-width="2"/>'+
   '<text font-family="Fredoka,system-ui,sans-serif" font-weight="700" x="412" y="234" text-anchor="middle" font-size="22" fill="#ffe5e2">Cannot cut</text>'+
  '</g>'+
 '</g>';

 return wsDefs(p)+
  '<rect x="0" y="0" width="560" height="300" fill="url(#'+p+'bg)"/>'+
  shareStageSvg+
  thingsStageSvg;
}

function wsApplyState(L,st){
 const isThings=st==='things';
 const showTenth=st==='tenths'||st==='hundredths';
 const showHund=st==='hundredths';
 _wsp(L,'#wsShareStage',{opacity:isThings?'0':'1'});
 _wsp(L,'#wsThingsStage',{opacity:isThings?'1':'0'});
 _wsp(L,'#wsRest0',{opacity:st==='wholes'?'1':'0'});
 _wsp(L,'#wsRest1',{opacity:st==='tenths'?'1':'0'});
 _wsp(L,'#wsRest2',{opacity:st==='hundredths'?'1':'0'});
 _wsp(L,'#wsRead0',{opacity:st==='wholes'?'1':'0'});
 _wsp(L,'#wsRead1',{opacity:st==='tenths'?'1':'0'});
 _wsp(L,'#wsRead2',{opacity:st==='hundredths'?'1':'0'});
 _wsp(L,'#wsCutTicks',{opacity:'0'});
 _wsp(L,'#wsRestBlade',{opacity:'0',transform:'translate(0px,0px)'});
 for(let i=0;i<4;i++){
  _wsp(L,'#wsSeg1_'+i,{opacity:showTenth?'1':'0'});
  _wsp(L,'#wsSeg2_'+i,{opacity:showHund?'1':'0'});
  _wsp(L,'#wsFly1_'+i,{opacity:'0',transform:'translate(0px,0px)'});
  _wsp(L,'#wsFly2_'+i,{opacity:'0',transform:'translate(0px,0px)'});
 }
 _wsp(L,'#wsWireLeft',{transform:isThings?'translate(-8px,0px)':'translate(0px,0px)'});
 _wsp(L,'#wsWireRight',{transform:isThings?'translate(8px,0px)':'translate(0px,0px)'});
 _wsp(L,'#wsWireBlade',{opacity:isThings?'1':'0',transform:'translate(0px,0px)'});
 _wsp(L,'#wsWireOk',{opacity:isThings?'1':'0'});
 _wsp(L,'#wsBallBlade',{opacity:isThings?'1':'0',transform:'translate(0px,0px)'});
 _wsp(L,'#wsBallNo',{opacity:isThings?'1':'0'});
}

scene('wire-share',{
 set:{length:'150',parts:'40',each:['3','0.7','0.05'],rest:['30','2','0']},
 things:['rest'],
 draw:(L,set)=>{
  const tapX=452,tapY=56,tapW=192,tapH=170;
  const tapSvg=WSB.svg(
   '<rect x="6" y="6" width="'+(tapW-12)+'" height="'+(tapH-12)+'" rx="16" fill="none" stroke="#7ef4c8" stroke-width="3" stroke-dasharray="8 6"/>',
   '0 0 '+tapW+' '+tapH
  );
  return L.full(wsMarkup(set,WSP,'wholes'))+
   L.piece('rest',tapSvg,[tapX,tapY,tapW,tapH],{tap:'The rest of the wire',also:'disabled'});
 },
 states:{
  wholes:L=>wsApplyState(L,'wholes'),
  tenths:L=>wsApplyState(L,'tenths'),
  hundredths:L=>wsApplyState(L,'hundredths'),
  things:L=>wsApplyState(L,'things')
 },
 moves:{
  tenths:{
   from:'wholes',to:'tenths',ms:5200,
   play:(L,set)=>{
    const d=wsLayout(set);
    const anims=[
     [_wsq(L,'#wsRest0'),wsTimed([
      [0,{opacity:1}],[0.52,{opacity:1}],[0.68,{opacity:0}],[1,{opacity:0}]
     ]),0,5200],
     [_wsq(L,'#wsRest1'),wsTimed([
      [0,{opacity:0}],[0.60,{opacity:0}],[0.78,{opacity:1}],[1,{opacity:1}]
     ]),0,5200],
     [_wsq(L,'#wsRead0'),wsTimed([
      [0,{opacity:1}],[0.66,{opacity:1}],[0.76,{opacity:0}],[1,{opacity:0}]
     ]),0,5200],
     [_wsq(L,'#wsRead1'),wsTimed([
      [0,{opacity:0}],[0.70,{opacity:0}],[0.88,{opacity:1}],[1,{opacity:1}]
     ]),0,5200]
    ];
    // Never cut empty space or fly phantom strips on a zero round.
    if(d.hasTenth&&d.w1>0&&d.r0n>0){
     const targetX=70+d.w0;
     anims.push(
      [_wsq(L,'#wsRestBlade'),wsTimed([
       [0,{opacity:0,transform:'translate(0px,0px)'}],
       [0.06,{opacity:1,transform:'translate(0px,0px)'}],
       [0.30,{opacity:1,transform:'translate('+d.rw0.toFixed(1)+'px,0px)'}],
       [0.36,{opacity:0,transform:'translate('+d.rw0.toFixed(1)+'px,0px)'}],
       [1,{opacity:0,transform:'translate('+d.rw0.toFixed(1)+'px,0px)'}]
      ]),0,5200],
      [_wsq(L,'#wsCutTicks'),wsTimed([
       [0,{opacity:0}],[0.12,{opacity:1}],[0.42,{opacity:1}],[0.54,{opacity:0}],[1,{opacity:0}]
      ]),0,5200]
     );
     d.rows.forEach((row,i)=>{
      const dx=targetX-410;
      const dy=row.y-132;
      const t0=0.32+i*0.06;
      const tArr=t0+0.22;
      const flyEl=_wsq(L,'#wsFly1_'+row.idx);
      if(flyEl){
       anims.push([flyEl,wsTimed([
        [0,{opacity:0,transform:'translate(0px,0px)'}],
        [t0,{opacity:1,transform:'translate(0px,0px)'}],
        [tArr,{opacity:1,transform:'translate('+dx.toFixed(1)+'px,'+dy.toFixed(1)+'px)'}],
        [Math.min(0.95,tArr+0.05),{opacity:0,transform:'translate('+dx.toFixed(1)+'px,'+dy.toFixed(1)+'px)'}],
        [1,{opacity:0,transform:'translate('+dx.toFixed(1)+'px,'+dy.toFixed(1)+'px)'}]
       ]),0,5200]);
      }
      const segEl=_wsq(L,'#wsSeg1_'+row.idx);
      if(segEl){
       anims.push([segEl,wsTimed([
        [0,{opacity:0}],[tArr-0.02,{opacity:0}],[tArr+0.04,{opacity:1}],[1,{opacity:1}]
       ]),0,5200]);
      }
     });
    }
    return anims;
   }
  },
  hundredths:{
   from:'tenths',to:'hundredths',ms:5200,
   play:(L,set)=>{
    const d=wsLayout(set);
    const anims=[
     [_wsq(L,'#wsRest1'),wsTimed([
      [0,{opacity:1}],[0.52,{opacity:1}],[0.68,{opacity:0}],[1,{opacity:0}]
     ]),0,5200],
     [_wsq(L,'#wsRest2'),wsTimed([
      [0,{opacity:0}],[0.60,{opacity:0}],[0.78,{opacity:1}],[1,{opacity:1}]
     ]),0,5200],
     [_wsq(L,'#wsRead1'),wsTimed([
      [0,{opacity:1}],[0.66,{opacity:1}],[0.76,{opacity:0}],[1,{opacity:0}]
     ]),0,5200],
     [_wsq(L,'#wsRead2'),wsTimed([
      [0,{opacity:0}],[0.70,{opacity:0}],[0.88,{opacity:1}],[1,{opacity:1}]
     ]),0,5200]
    ];
    // Never cut empty space or fly phantom strips on a zero round.
    if(d.hasHund&&d.w2>0&&d.r1n>0){
     const targetX=70+d.w0+d.w1;
     anims.push(
      [_wsq(L,'#wsRestBlade'),wsTimed([
       [0,{opacity:0,transform:'translate(0px,0px)'}],
       [0.06,{opacity:1,transform:'translate(0px,0px)'}],
       [0.30,{opacity:1,transform:'translate('+d.rw1.toFixed(1)+'px,0px)'}],
       [0.36,{opacity:0,transform:'translate('+d.rw1.toFixed(1)+'px,0px)'}],
       [1,{opacity:0,transform:'translate('+d.rw1.toFixed(1)+'px,0px)'}]
      ]),0,5200]
     );
     d.rows.forEach((row,i)=>{
      const dx=targetX-410;
      const dy=row.y-132;
      const t0=0.32+i*0.06;
      const tArr=t0+0.22;
      const flyEl=_wsq(L,'#wsFly2_'+row.idx);
      if(flyEl){
       anims.push([flyEl,wsTimed([
        [0,{opacity:0,transform:'translate(0px,0px)'}],
        [t0,{opacity:1,transform:'translate(0px,0px)'}],
        [tArr,{opacity:1,transform:'translate('+dx.toFixed(1)+'px,'+dy.toFixed(1)+'px)'}],
        [Math.min(0.95,tArr+0.05),{opacity:0,transform:'translate('+dx.toFixed(1)+'px,'+dy.toFixed(1)+'px)'}],
        [1,{opacity:0,transform:'translate('+dx.toFixed(1)+'px,'+dy.toFixed(1)+'px)'}]
       ]),0,5200]);
      }
      const segEl=_wsq(L,'#wsSeg2_'+row.idx);
      if(segEl){
       anims.push([segEl,wsTimed([
        [0,{opacity:0}],[tArr-0.02,{opacity:0}],[tArr+0.04,{opacity:1}],[1,{opacity:1}]
       ]),0,5200]);
      }
     });
    }
    return anims;
   }
  },
  things:{
   from:'wholes',to:'things',ms:3400,
   play:(L)=>{
    return [
     [_wsq(L,'#wsShareStage'),wsTimed([
      [0,{opacity:1}],[0.14,{opacity:0}],[1,{opacity:0}]
     ]),0,3400],
     [_wsq(L,'#wsThingsStage'),wsTimed([
      [0,{opacity:0}],[0.12,{opacity:0}],[0.24,{opacity:1}],[1,{opacity:1}]
     ]),0,3400],
     [_wsq(L,'#wsWireBlade'),wsTimed([
      [0,{opacity:0,transform:'translate(0px,-34px)'}],
      [0.24,{opacity:1,transform:'translate(0px,-34px)'}],
      [0.52,{opacity:1,transform:'translate(0px,0px)'}],
      [1,{opacity:1,transform:'translate(0px,0px)'}]
     ]),0,3400],
     [_wsq(L,'#wsWireLeft'),wsTimed([
      [0,{transform:'translate(0px,0px)'}],
      [0.44,{transform:'translate(0px,0px)'}],
      [0.62,{transform:'translate(-8px,0px)'}],
      [1,{transform:'translate(-8px,0px)'}]
     ]),0,3400],
     [_wsq(L,'#wsWireRight'),wsTimed([
      [0,{transform:'translate(0px,0px)'}],
      [0.44,{transform:'translate(0px,0px)'}],
      [0.62,{transform:'translate(8px,0px)'}],
      [1,{transform:'translate(8px,0px)'}]
     ]),0,3400],
     [_wsq(L,'#wsWireOk'),wsTimed([
      [0,{opacity:0}],[0.54,{opacity:0}],[0.70,{opacity:1}],[1,{opacity:1}]
     ]),0,3400],
     [_wsq(L,'#wsBallBlade'),wsTimed([
      [0,{opacity:0,transform:'translate(-36px,0px)'}],
      [0.44,{opacity:1,transform:'translate(-36px,0px)'}],
      [0.66,{opacity:1,transform:'translate(6px,0px)'}],
      [0.78,{opacity:1,transform:'translate(0px,0px)'}],
      [1,{opacity:1,transform:'translate(0px,0px)'}]
     ]),0,3400],
     [_wsq(L,'#wsBallNo'),wsTimed([
      [0,{opacity:0}],[0.72,{opacity:0}],[0.88,{opacity:1}],[1,{opacity:1}]
     ]),0,3400]
    ];
   }
  }
 },
 cover:set=>WSB.svg(wsMarkup(set,'wsc-','hundredths'))
});
