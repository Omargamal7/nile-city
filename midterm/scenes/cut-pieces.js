const CPB=mathsKit,CPS=scienceKit,CPP='cp-';

const _cpq=(L,sel)=>L&&L.one?L.one(sel):null;
const _cpp=(L,sel,props)=>{
 const e=_cpq(L,sel);if(!e)return;
 if('opacity' in props)e.style.opacity=props.opacity;
 if('transform' in props)e.style.transform=props.transform;
};
const cpEsc=v=>String(v??'').replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;');

const cpEase=u=>{
 let a=0,b=1;
 const B3=(t,p,q)=>3*(1-t)*(1-t)*t*p+3*(1-t)*t*t*q+t*t*t;
 for(let i=0;i<28;i++){const m=(a+b)/2;B3(m,.4,.3)<u?a=m:b=m}
 return B3(a,0,1);
};
const cpTimed=frames=>frames.map(([u,f])=>({...f,offset:u<=0?0:u>=1?1:cpEase(u),easing:'ease-in-out'}));

function cpFmt(n){
 return Math.round(n).toLocaleString('en-US');
}

function cpLayout(set){
 const barsRaw=Number(set.bars);
 const bars=Number.isFinite(barsRaw)?Math.max(0,Math.min(6,Math.round(barsRaw))):2;
 const intoRaw=Number(set.into);
 const into=Number.isFinite(intoRaw)&&intoRaw>=1?Math.round(intoRaw):10;
 const total=bars*into;
 const twinStr=String(set.twin??'').trim();

 let divLine='';
 if(into===10)divLine=bars+' ÷ 0.1 = '+cpFmt(total);
 else if(into===100)divLine=bars+' ÷ 0.01 = '+cpFmt(total);
 else if(into===1000)divLine=bars+' ÷ 0.001 = '+cpFmt(total);
 else divLine=bars+' × '+cpFmt(into)+' = '+cpFmt(total);

 // Bars fit strictly below the header (y=12..46) inside y=[56..286] (230px height),
 // with count pills placed to the right of the bars so no piece is covered.
 const barX=24,barW=284;
 const countForLayout=Math.max(1,bars);
 const gap=bars<=2?20:(bars===3?14:(bars===4?10:8));
 const availH=226;
 const maxBarH=Math.floor((availH-gap*(countForLayout-1))/countForLayout);
 const prefH=bars<=1?78:(bars===2?72:(bars===3?56:44));
 const barH=Math.max(28,Math.min(prefH,maxBarH));
 const stackH=countForLayout*barH+(countForLayout-1)*gap;
 const startY=Math.max(56,Math.round(172-stackH/2));

 const barList=[];
 for(let b=0;b<bars;b++){
  barList.push({b,x:barX,y:startY+b*(barH+gap),w:barW,h:barH});
 }

 // Draw exact equal divisions up to 25; above 25, use truthful factor grouping (never wrong sub-tick count).
 let drawCols=into,subTicks=0,isGrouped=false,groupLabel='';
 if(into>25){
  isGrouped=true;
  if(into%10===0){
   drawCols=10;
   const per=into/10;
   subTicks=per<=10?per:0;
   groupLabel='10 × '+cpFmt(per);
  }else if(into%5===0){
   drawCols=5;
   const per=into/5;
   subTicks=per<=10?per:0;
   groupLabel='5 × '+cpFmt(per);
  }else{
   drawCols=10;
   subTicks=0;
   groupLabel=cpFmt(into)+' equal';
  }
 }

 return {bars,into,total,twinStr,divLine,barX,barW,barH,barList,drawCols,subTicks,isGrouped,groupLabel};
}

function cpDefs(p){
 return '<defs>'+
  CPS.grad(p+'bg',[[0,'#112433'],[100,'#091520']],'x2="0" y2="1"')+
  CPS.grad(p+'choc',[[0,'#9d6338'],[45,'#754321'],[100,'#4e2a12']],'x2="0" y2="1"')+
  CPS.grad(p+'piece',[[0,'#b87846'],[50,'#885129'],[100,'#5d3316']],'x2="0" y2="1"')+
  CPS.grad(p+'blade',[[0,'#fff8d6'],[50,'#f6c959'],[100,'#d49024']],'x2="0" y2="1"')+
  CPS.grad(p+'twin',[[0,'#53d9a8'],[55,'#2ab084'],[100,'#1a7c5c']],'x2="0" y2="1"')+
  CPS.grad(p+'count',[[0,'#ffd98a'],[55,'#efb049'],[100,'#c67e1f']],'x2="0" y2="1"')+
 '</defs>';
}

function cpMarkup(set,p,state){
 const d=cpLayout(set);
 const isPieces=state==='pieces';

 const hdrText=d.bars===1?'1 bar':(d.bars+' bars');
 let out=cpDefs(p)+
  '<rect x="0" y="0" width="560" height="300" fill="url(#'+p+'bg)"/>'+
  '<rect x="24" y="12" width="136" height="34" rx="17" fill="#163549" stroke="#5ea7c9" stroke-width="1.6"/>'+
  '<text font-family="Fredoka,system-ui,sans-serif" font-weight="700" x="92" y="36" text-anchor="middle" font-size="21" fill="#e9f7ff">'+cpEsc(hdrText)+'</text>';

 if(d.isGrouped){
  out+='<g id="cpGroupNote" style="opacity:'+(isPieces?1:0)+'">'+
   '<rect x="172" y="12" width="136" height="34" rx="17" fill="#17384d" stroke="#ffd98a" stroke-width="1.5"/>'+
   '<text font-family="Fredoka,system-ui,sans-serif" font-weight="700" x="240" y="36" text-anchor="middle" font-size="21" fill="#ffe7a6">'+cpEsc(d.groupLabel)+'</text>'+
  '</g>';
 }

 if(d.bars===0){
  out+='<rect x="24" y="118" width="284" height="72" rx="12" fill="#102534" stroke="#537c94" stroke-width="2" stroke-dasharray="8 5"/>'+
   '<text font-family="Fredoka,system-ui,sans-serif" font-weight="700" x="166" y="162" text-anchor="middle" font-size="22" fill="#9bc2d6">0 bars</text>';
 }else{
  let wholeSvg='';
  d.barList.forEach(br=>{
   const wFs=br.h<=36?21:22;
   wholeSvg+='<g id="cpWhole'+br.b+'" style="opacity:'+(isPieces?0:1)+'">'+
    '<rect x="'+br.x+'" y="'+br.y+'" width="'+br.w+'" height="'+br.h+'" rx="9" fill="url(#'+p+'choc)" stroke="#f0c592" stroke-width="2"/>'+
    (br.h>=42?'<rect x="'+(br.x+7)+'" y="'+(br.y+7)+'" width="'+(br.w-14)+'" height="'+(br.h-14)+'" rx="5" fill="none" stroke="#c78a57" stroke-width="1.3" opacity="0.55"/>':'')+
    '<text font-family="Fredoka,system-ui,sans-serif" font-weight="700" x="'+(br.x+br.w/2)+'" y="'+(br.y+br.h/2+7)+'" text-anchor="middle" font-size="'+wFs+'" fill="#fff2de">1 whole</text>'+
   '</g>';
  });

  let piecesSvg='';
  const pieceGap=d.drawCols<=12?3:(d.drawCols<=20?2:1.2);
  const segW=(d.barW-pieceGap*(d.drawCols-1))/d.drawCols;
  const rx=segW>=8?3:1.5;
  d.barList.forEach(br=>{
   let segs='';
   for(let c=0;c<d.drawCols;c++){
    const sx=br.x+c*(segW+pieceGap);
    segs+='<rect x="'+sx.toFixed(2)+'" y="'+br.y+'" width="'+segW.toFixed(2)+'" height="'+br.h+'" rx="'+rx+'" fill="url(#'+p+'piece)" stroke="#f7d5a8" stroke-width="'+(segW>=10?1.3:0.9)+'"/>';
    if(d.subTicks>1){
     for(let sub=1;sub<d.subTicks;sub++){
      const tx=sx+(segW*sub)/d.subTicks;
      segs+='<line x1="'+tx.toFixed(2)+'" y1="'+(br.y+3)+'" x2="'+tx.toFixed(2)+'" y2="'+(br.y+br.h-3)+'" stroke="#3d1f0a" stroke-width="0.6" opacity="0.55"/>';
     }
    }
   }
   // Place per-bar count badge cleanly outside the bar to the right (x=313..357) so no piece is covered.
   const barSubLbl=cpFmt(d.into);
   const badgeH=Math.min(32,br.h);
   const badgeY=br.y+(br.h-badgeH)/2;
   piecesSvg+='<g id="cpCutBar'+br.b+'" style="opacity:'+(isPieces?1:0)+'">'+
    segs+
    '<rect x="313" y="'+badgeY.toFixed(1)+'" width="46" height="'+badgeH.toFixed(1)+'" rx="8" fill="#0d2230" stroke="#ffd98a" stroke-width="1.4"/>'+
    '<text font-family="Fredoka,system-ui,sans-serif" font-weight="700" x="336" y="'+(br.y+br.h/2+7).toFixed(1)+'" text-anchor="middle" font-size="21" fill="#ffe7a6">'+cpEsc(barSubLbl)+'</text>'+
   '</g>';
  });

  let linesSvg='';
  for(let c=1;c<d.drawCols;c++){
   const lx=d.barX+c*(segW+pieceGap)-pieceGap/2;
   let colLines='';
   d.barList.forEach(br=>{
    colLines+='<line x1="'+lx.toFixed(2)+'" y1="'+(br.y-2)+'" x2="'+lx.toFixed(2)+'" y2="'+(br.y+br.h+2)+'" stroke="#ffe394" stroke-width="2" stroke-linecap="round"/>';
   });
   linesSvg+='<g id="cpCutLine'+c+'" style="opacity:0">'+colLines+'</g>';
  }

  const topY=d.barList[0].y-8;
  const botY=d.barList[d.barList.length-1].y+d.barH+8;
  const bladeSvg='<g id="cpBlade" style="opacity:0">'+
   '<line x1="'+d.barX+'" y1="'+topY+'" x2="'+d.barX+'" y2="'+botY+'" stroke="url(#'+p+'blade)" stroke-width="4" stroke-linecap="round"/>'+
   '<polygon points="'+(d.barX-8)+','+(topY-8)+' '+(d.barX+8)+','+(topY-8)+' '+d.barX+','+(topY+2)+'" fill="#ffe599"/>'+
  '</g>';

  out+=wholeSvg+piecesSvg+linesSvg+bladeSvg;
 }

 const cntTxt=cpFmt(d.total)+' pieces';
 const cntFs=cntTxt.length>=11?21:23;
 const divFs=21;
 const twinFs=d.twinStr.length>=13?21:22;

 out+='<g id="cpResultPanel" style="opacity:'+(isPieces?1:0)+'">'+
  '<rect x="366" y="56" width="180" height="62" rx="14" fill="url(#'+p+'count)" stroke="#fff2cc" stroke-width="2"/>'+
  '<text font-family="Fredoka,system-ui,sans-serif" font-weight="700" x="456" y="95" text-anchor="middle" font-size="'+cntFs+'" fill="#241604">'+cpEsc(cntTxt)+'</text>'+
  '<rect x="366" y="132" width="180" height="48" rx="12" fill="#143245" stroke="#7dd0ef" stroke-width="1.8"/>'+
  '<text font-family="Fredoka,system-ui,sans-serif" font-weight="700" x="456" y="164" text-anchor="middle" font-size="'+divFs+'" fill="#eefaff">'+cpEsc(d.divLine)+'</text>'+
 '</g>';

 if(d.twinStr){
  out+='<g id="cpTwinCard" style="opacity:'+(isPieces?1:0)+'">'+
   '<rect x="366" y="196" width="180" height="66" rx="14" fill="url(#'+p+'twin)" stroke="#d9fff0" stroke-width="2"/>'+
   '<text font-family="Fredoka,system-ui,sans-serif" font-weight="700" x="456" y="238" text-anchor="middle" font-size="'+twinFs+'" fill="#062118">'+cpEsc(d.twinStr)+'</text>'+
  '</g>';
 }

 return out;
}

scene('cut-pieces',{
 set:{bars:2,into:10,twin:''},
 things:['bar'],
 draw:(L,set)=>{
  const tapX=166,tapY=54,tapW=300,tapH=222;
  const tapSvg=CPB.svg(
   '<rect x="6" y="6" width="'+(tapW-12)+'" height="'+(tapH-12)+'" rx="16" fill="none" stroke="#7ef4c8" stroke-width="3" stroke-dasharray="8 6"/>',
   '0 0 '+tapW+' '+tapH
  );
  return L.full(cpMarkup(set,CPP,'bars'))+
   L.piece('bar',tapSvg,[tapX,tapY,tapW,tapH],{tap:'A bar',also:'disabled'});
 },
 states:{
  bars:(L,set)=>{
   const d=cpLayout(set);
   d.barList.forEach(br=>{
    _cpp(L,'#cpWhole'+br.b,{opacity:'1',transform:'translate(0px,0px)'});
    _cpp(L,'#cpCutBar'+br.b,{opacity:'0',transform:'translate(0px,0px)'});
   });
   for(let c=1;c<d.drawCols;c++)_cpp(L,'#cpCutLine'+c,{opacity:'0'});
   _cpp(L,'#cpBlade',{opacity:'0',transform:'translate(0px,0px)'});
   _cpp(L,'#cpGroupNote',{opacity:'0'});
   _cpp(L,'#cpResultPanel',{opacity:'0',transform:'translate(0px,0px)'});
   _cpp(L,'#cpTwinCard',{opacity:'0',transform:'translate(0px,0px)'});
  },
  pieces:(L,set)=>{
   const d=cpLayout(set);
   d.barList.forEach(br=>{
    _cpp(L,'#cpWhole'+br.b,{opacity:'0',transform:'translate(0px,0px)'});
    _cpp(L,'#cpCutBar'+br.b,{opacity:'1',transform:'translate(0px,0px)'});
   });
   for(let c=1;c<d.drawCols;c++)_cpp(L,'#cpCutLine'+c,{opacity:'0'});
   _cpp(L,'#cpBlade',{opacity:'0',transform:'translate(0px,0px)'});
   _cpp(L,'#cpGroupNote',{opacity:'1'});
   _cpp(L,'#cpResultPanel',{opacity:'1',transform:'translate(0px,0px)'});
   _cpp(L,'#cpTwinCard',{opacity:'1',transform:'translate(0px,0px)'});
  }
 },
 moves:{
  cut:{
   from:'bars',to:'pieces',ms:4200,
   play:(L,set)=>{
    const d=cpLayout(set);
    const anims=[];
    if(d.bars>0){
     anims.push([_cpq(L,'#cpBlade'),cpTimed([
      [0,{opacity:0,transform:'translate(0px,0px)'}],
      [0.06,{opacity:1,transform:'translate(0px,0px)'}],
      [0.48,{opacity:1,transform:'translate('+d.barW+'px,0px)'}],
      [0.54,{opacity:0,transform:'translate('+d.barW+'px,0px)'}],
      [1,{opacity:0,transform:'translate('+d.barW+'px,0px)'}]
     ]),0,4200]);

     for(let c=1;c<d.drawCols;c++){
      const frac=c/d.drawCols;
      const tHit=0.06+frac*0.42;
      anims.push([_cpq(L,'#cpCutLine'+c),cpTimed([
       [0,{opacity:0}],
       [Math.max(0.01,tHit-0.02),{opacity:0}],
       [tHit,{opacity:1}],
       [0.54,{opacity:1}],
       [0.62,{opacity:0}],
       [1,{opacity:0}]
      ]),0,4200]);
     }

     d.barList.forEach((br,idx)=>{
      const tStart=0.52+idx*(0.16/Math.max(1,d.bars));
      const tEnd=Math.min(0.74,tStart+0.12);
      anims.push(
       [_cpq(L,'#cpWhole'+br.b),cpTimed([
        [0,{opacity:1}],[tStart,{opacity:1}],[tEnd,{opacity:0}],[1,{opacity:0}]
       ]),0,4200],
       [_cpq(L,'#cpCutBar'+br.b),cpTimed([
        [0,{opacity:0,transform:'translate(0px,0px)'}],
        [tStart,{opacity:0,transform:'translate(0px,0px)'}],
        [tEnd,{opacity:1,transform:'translate(0px,-3px)'}],
        [Math.min(0.84,tEnd+0.08),{opacity:1,transform:'translate(0px,0px)'}],
        [1,{opacity:1,transform:'translate(0px,0px)'}]
       ]),0,4200]
      );
     });
    }

    if(_cpq(L,'#cpGroupNote')){
     anims.push([_cpq(L,'#cpGroupNote'),cpTimed([
      [0,{opacity:0}],[0.54,{opacity:0}],[0.70,{opacity:1}],[1,{opacity:1}]
     ]),0,4200]);
    }

    const rStart=d.bars>0?0.64:0.22,rEnd=d.bars>0?0.82:0.52;
    const tStart2=d.bars>0?0.74:0.46,tEnd2=d.bars>0?0.92:0.76;
    anims.push([_cpq(L,'#cpResultPanel'),cpTimed([
     [0,{opacity:0,transform:'translate(16px,0px)'}],
     [rStart,{opacity:0,transform:'translate(16px,0px)'}],
     [rEnd,{opacity:1,transform:'translate(0px,0px)'}],
     [1,{opacity:1,transform:'translate(0px,0px)'}]
    ]),0,4200]);

    if(_cpq(L,'#cpTwinCard')){
     anims.push([_cpq(L,'#cpTwinCard'),cpTimed([
      [0,{opacity:0,transform:'translate(16px,0px)'}],
      [tStart2,{opacity:0,transform:'translate(16px,0px)'}],
      [tEnd2,{opacity:1,transform:'translate(0px,0px)'}],
      [1,{opacity:1,transform:'translate(0px,0px)'}]
     ]),0,4200]);
    }
    return anims;
   }
  }
 },
 cover:set=>CPB.svg(cpMarkup(set,'cpc-','pieces'))
});
