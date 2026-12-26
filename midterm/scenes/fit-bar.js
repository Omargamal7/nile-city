const FB=mathsKit,FS=scienceKit,FP='fb-';

const fEsc=v=>String(v??'').replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;');

// Inverse cubic-bezier timing so the engine's outer easing does not compress the middle of movements.
const fEase=u=>{
 let a=0,b=1;
 const B3=(t,p,q)=>3*(1-t)*(1-t)*t*p+3*(1-t)*t*t*q+t*t*t;
 for(let i=0;i<28;i++){const m=(a+b)/2;B3(m,.4,.3)<u?a=m:b=m}
 return B3(a,0,1);
};
const fTimed=frames=>frames.map(([u,f])=>({...f,offset:u<=0?0:u>=1?1:fEase(u),easing:'ease-in-out'}));

// Exact decimal text scaling (no IEEE-754 rounding drift for powers of 10).
function fScaleText(text,times){
 const raw=String(text??'0').trim();
 const t=Number(times)||10;
 const clean=raw.replace(/,/g,'');
 const neg=clean.startsWith('-');
 const body=neg?clean.slice(1):clean;
 if(!/^\d+(?:\.\d+)?$/.test(body)){
  const v=parseFloat(clean)*t;
  return Number.isFinite(v)?String(Number(v.toPrecision(12))):raw;
 }
 // Exact shift for powers of 10 (10, 100, 1000, ...)
 const pow=Math.round(Math.log10(t));
 if(t>0&&Math.abs(Math.pow(10,pow)-t)<1e-9&&pow>=0){
  const parts=body.split('.');
  let intP=parts[0],decP=parts[1]||'';
  if(pow===0)return raw;
  if(decP.length<=pow){
   intP=intP+decP+'0'.repeat(pow-decP.length);
   decP='';
  }else{
   intP=intP+decP.slice(0,pow);
   decP=decP.slice(pow);
  }
  intP=intP.replace(/^0+(?=\d)/,'');
  decP=decP.replace(/0+$/,'');
  const out=(neg?'-':'')+intP+(decP?'.'+decP:'');
  // Preserve comma formatting only if input had commas and integer part >= 1000
  if(raw.includes(',')&&intP.length>=4){
   const withCommas=intP.replace(/\B(?=(\d{3})+(?!\d))/g,',');
   return (neg?'-':'')+withCommas+(decP?'.'+decP:'');
  }
  return out;
 }
 const v=parseFloat(clean)*t;
 return Number.isFinite(v)?String(Number(v.toPrecision(12))):raw;
}

function fParseNum(text){
 const n=parseFloat(String(text??'0').replace(/,/g,''));
 return Number.isFinite(n)&&n>0?n:0;
}

function fbDefs(p){
 return '<defs>'+
  FS.grad(p+'bar',[[0,'#17384f'],[100,'#0c2130']],'x2="0" y2="1"')+
  FS.grad(p+'goldA',[[0,'#ffe8a6'],[45,'#f3b155'],[100,'#c97b28']],'x2="0" y2="1"')+
  FS.grad(p+'goldB',[[0,'#ffd888'],[45,'#e5983b'],[100,'#b5661a']],'x2="0" y2="1"')+
  FS.grad(p+'mintA',[[0,'#c6fae2'],[45,'#5ad3a7'],[100,'#1d8f74']],'x2="0" y2="1"')+
  FS.grad(p+'mintB',[[0,'#a6f2d0'],[45,'#40be92'],[100,'#177862']],'x2="0" y2="1"')+
  FS.grad(p+'key',[[0,'#225870'],[50,'#163e54'],[100,'#0f2c3d']],'x2="0" y2="1"')+
 '</defs>';
}

function fbPill(cx,cy,text,opts={}){
 const raw=String(text??'');
 if(!raw)return '';
 const fs=opts.fs||14.5;
 const w=Math.max(opts.minW||50,Math.min(opts.maxW||150,raw.length*fs*0.6+20));
 const h=opts.h||26;
 const x=Math.max(12,Math.min(548-w,cx-w/2));
 const y=cy-h/2;
 const fill=opts.lit?'#0f352f':'#0c2233';
 const stroke=opts.lit?'#7ef4c8':opts.accent||'#8cc8dc';
 const ink=opts.lit?'#dcfff2':'#eef9fa';
 const fitFs=raw.length*fs*0.6+14>w?Math.max(10,(w-14)/(raw.length*0.6)):fs;
 return '<rect x="'+x.toFixed(1)+'" y="'+y.toFixed(1)+'" width="'+w.toFixed(1)+'" height="'+h+'" rx="8" fill="'+fill+'" stroke="'+stroke+'" stroke-width="'+(opts.lit?1.9:1.3)+'"/>'+
  FB.type(x+w/2,y+h*.69,fEsc(raw),fitFs,ink);
}

function fbLayout(s){
 const wholeTxt=String(s.whole??'26.4').trim()||'0';
 const pieceTxt=String(s.piece??'2.2').trim()||'0';
 const times=Math.max(1,Number(s.times)||10);
 const wholeVal=fParseNum(wholeTxt);
 const pieceVal=fParseNum(pieceTxt);
 const exactRatio=(wholeVal>0&&pieceVal>0)?wholeVal/pieceVal:0;
 const fits=Math.max(0,Math.round(Number(s.fits)>0?Number(s.fits):exactRatio));
 const scaledWhole=fScaleText(wholeTxt,times);
 const scaledPiece=fScaleText(pieceTxt,times);
 // Bar geometry: x=36..444 (width=408), leaving x=458..540 for the right-side count pills
 const barX=36,barW=408,barH=44;
 const topY=62,botY=204;
 // Strict proportionality inside each bar: pieceW = barW * (pieceVal / wholeVal)
 const pieceW=(wholeVal>0&&pieceVal>0)?Math.min(barW,barW*(pieceVal/wholeVal)):0;
 // Draw individual tiles when fits <= 48; if huge, draw up to 48 clean proportional bands
 const drawCount=pieceW>0?Math.min(fits,Math.floor(barW/Math.max(pieceW,0.1)+1e-6),48):0;
 return {wholeTxt,pieceTxt,times,wholeVal,pieceVal,fits,scaledWhole,scaledPiece,barX,barW,barH,topY,botY,pieceW,drawCount};
}

function drawFbBack(p,s){
 const d=fbLayout(s);
 const {barX,barW,barH,topY,botY,pieceW,drawCount}=d;
 const barMid=barX+barW/2;

 // Top bar frame & whole label (always visible)
 const topWholeLbl=fbPill(barMid,30,d.wholeTxt,{fs:15.5,h:26,minW:66,accent:'#f3ae5b'});
 const topBracket='<path d="M'+barX+' 54Q'+barX+' 46 '+(barX+8)+' 46H'+(barMid-36)+'M'+(barMid+36)+' 46H'+(barX+barW-8)+'Q'+(barX+barW)+' 46 '+(barX+barW)+' 54" fill="none" stroke="#f3ae5b" stroke-opacity=".55" stroke-width="1.5"/>';
 const topTrack='<rect x="'+barX+'" y="'+topY+'" width="'+barW+'" height="'+barH+'" rx="8" fill="'+FS.url(p+'bar')+'" stroke="#8ec8db" stroke-width="1.8"/>';

 // Single sample piece shown below top bar in empty state (exact proportional width!)
 const sampleW=pieceW>0?Math.max(4,pieceW):0;
 const samplePiece=sampleW>0
  ?FS.group('samplePiece',
    '<rect x="'+barX+'" y="'+(topY+barH+12)+'" width="'+sampleW.toFixed(2)+'" height="24" rx="'+Math.min(6,sampleW/2).toFixed(1)+'" fill="'+FS.url(p+'goldA')+'" stroke="#fff1cc" stroke-width="1.2"/>'+
    fbPill(Math.max(barX+32,barX+sampleW/2),topY+barH+52,d.pieceTxt,{fs:13.5,h:24,minW:54,accent:'#f3ae5b'}),
    'style="opacity:1"')
  :FS.group('samplePiece',
    '<circle cx="'+(barX+14)+'" cy="'+(topY+barH+24)+'" r="5" fill="none" stroke="#85c4d6" stroke-width="1.5" stroke-dasharray="3 2"/>'+
    fbPill(barX+44,topY+barH+52,d.pieceTxt,{fs:13.5,h:24,minW:54,accent:'#f3ae5b'}),
    'style="opacity:1"');

 // When top tiles are too narrow for inside text (< 30px), keep the top piece value visible as a crisp pill below tile 0
 const topPieceTag=pieceW>0&&pieceW<30
  ?FS.group('topPieceTag',
    fbPill(Math.max(barX+30,barX+pieceW/2),topY+barH+18,d.pieceTxt,{fs:13,h:22,minW:46,accent:'#f3ae5b'}),
    'style="opacity:0"')
  :'';

 // Top bar tiling pieces (exact proportional width pieceW, hidden in empty, revealed sequentially in grow)
 const topTiles=Array.from({length:drawCount},(_,i)=>{
  const x=barX+i*pieceW;
  const fill=i%2===0?FS.url(p+'goldA'):FS.url(p+'goldB');
  const showLbl=pieceW>=30&&i===0;
  return FS.group('topTile'+i,
   '<rect x="'+(x+0.7).toFixed(2)+'" y="'+(topY+3)+'" width="'+Math.max(1.5,pieceW-1.4).toFixed(2)+'" height="'+(barH-6)+'" rx="'+Math.min(5,pieceW/3).toFixed(1)+'" fill="'+fill+'" stroke="#fff4d6" stroke-opacity=".65" stroke-width=".9"/>'+
   (showLbl?FB.type(x+pieceW/2,topY+barH*.64,fEsc(d.pieceTxt),Math.min(12.5,pieceW*0.36),'#102636'):''),
   'style="opacity:0;transform-box:fill-box;transform-origin:left center"');
 }).join('');

 // Top quotient badge on right (x: 498)
 const topCount=FS.group('topCount',
  fbPill(498,topY+barH/2,'= '+d.fits,{fs:16,h:32,minW:68,lit:true}),
  'style="opacity:0;transform-box:fill-box;transform-origin:center"');

 // Center × 10 key & dual scaling arrows (shows BOTH whole and piece multiply by times!)
 const keyX=280,keyY=148;
 const keyVisual=FS.group('keyBtn',
  '<rect x="'+(keyX-44)+'" y="'+(keyY-20)+'" width="88" height="40" rx="12" fill="'+FS.url(p+'key')+'" stroke="#7ef4c8" stroke-width="2"/>'+
  FB.type(keyX,keyY+6,'× '+fEsc(d.times),17,'#e2fff4'),
  'style="transform-box:fill-box;transform-origin:center"');

 const scaleArrows=FS.group('scaleArrows',
  // Left arrow: piece -> scaledPiece
  '<path d="M138 122v44M132 159l6 7 6-7" fill="none" stroke="#7ef4c8" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/>'+
  fbPill(138,144,'× '+d.times,{fs:12.5,h:22,minW:46,lit:true})+
  // Right arrow: whole -> scaledWhole
  '<path d="M396 122v44M390 159l6 7 6-7" fill="none" stroke="#7ef4c8" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/>'+
  fbPill(396,144,'× '+d.times,{fs:12.5,h:22,minW:46,lit:true}),
  'style="opacity:0"');

 // Bottom scaled bar (whole * times, piece * times, exact same count fits!)
 const botTrack=FS.group('botBar',
  '<rect x="'+barX+'" y="'+botY+'" width="'+barW+'" height="'+barH+'" rx="8" fill="'+FS.url(p+'bar')+'" stroke="#7ef4c8" stroke-width="1.8"/>'+
  fbPill(barMid,botY+barH+26,d.scaledWhole,{fs:15.5,h:26,minW:66,lit:true})+
  (pieceW>0&&pieceW<30?fbPill(Math.max(barX+30,barX+pieceW/2),botY-18,d.scaledPiece,{fs:13,h:22,minW:46,lit:true}):''),
  'style="opacity:0"');

 const botTiles=Array.from({length:drawCount},(_,i)=>{
  const x=barX+i*pieceW;
  const fill=i%2===0?FS.url(p+'mintA'):FS.url(p+'mintB');
  const showLbl=pieceW>=30&&i===0;
  return FS.group('botTile'+i,
   '<rect x="'+(x+0.7).toFixed(2)+'" y="'+(botY+3)+'" width="'+Math.max(1.5,pieceW-1.4).toFixed(2)+'" height="'+(barH-6)+'" rx="'+Math.min(5,pieceW/3).toFixed(1)+'" fill="'+fill+'" stroke="#e4fff4" stroke-opacity=".65" stroke-width=".9"/>'+
   (showLbl?FB.type(x+pieceW/2,botY+barH*.64,fEsc(d.scaledPiece),Math.min(12.5,pieceW*0.36),'#0d2622'):''),
   'style="opacity:0;transform-box:fill-box;transform-origin:left center"');
 }).join('');

 const botCount=FS.group('botCount',
  fbPill(498,botY+barH/2,'= '+d.fits,{fs:16,h:32,minW:68,lit:true})+
  '<path d="M498 '+(topY+barH+4)+'V'+(botY-4)+'" stroke="#7ef4c8" stroke-width="2" stroke-dasharray="4 3" opacity=".75"/>'+
  '<circle cx="498" cy="'+((topY+barH+botY)/2)+'" r="11" fill="#0f352f" stroke="#7ef4c8" stroke-width="1.6"/>'+
  FB.type(498,(topY+barH+botY)/2+5,'=',15,'#e2fff4'),
  'style="opacity:0;transform-box:fill-box;transform-origin:center"');

 return FB.board(p)+fbDefs(p)+topWholeLbl+topBracket+topTrack+samplePiece+topPieceTag+topTiles+topCount+scaleArrows+keyVisual+botTrack+botTiles+botCount;
}

function applyFbState(L,s,stateName){
 const d=fbLayout(s);
 const grown=stateName==='grown';
 FS.opacity(L,'samplePiece',grown?0:1);
 if(d.pieceW>0&&d.pieceW<30)FS.opacity(L,'topPieceTag',grown?1:0);
 FS.opacity(L,'topCount',grown?1:0);FS.scale(L,'topCount','scale(1)');
 FS.opacity(L,'scaleArrows',grown?1:0);
 FS.scale(L,'keyBtn','scale(1)');
 FS.opacity(L,'botBar',grown?1:0);
 FS.opacity(L,'botCount',grown?1:0);FS.scale(L,'botCount','scale(1)');
 for(let i=0;i<d.drawCount;i++){
  FS.opacity(L,'topTile'+i,grown?1:0);FS.scale(L,'topTile'+i,'scaleX(1)');
  FS.opacity(L,'botTile'+i,grown?1:0);FS.scale(L,'botTile'+i,'scaleX(1)');
 }
}

const FB_MS=6200;
function playGrow(L,s){
 const d=fbLayout(s),moves=[];
 const n=d.drawCount;
 // Phase 1 (0.04..0.40): tile pieces across top bar sequentially, then show top count
 moves.push(FS.key(L,'samplePiece',fTimed([[0,{opacity:1}],[.05,{opacity:1}],[.16,{opacity:0}],[1,{opacity:0}]]),0,FB_MS));
 if(d.pieceW>0&&d.pieceW<30){
  moves.push(FS.key(L,'topPieceTag',fTimed([[0,{opacity:0}],[.06,{opacity:0}],[.16,{opacity:1}],[1,{opacity:1}]]),0,FB_MS));
 }
 for(let i=0;i<n;i++){
  const t0=0.05+(i/Math.max(1,n))*0.30;
  const t1=Math.min(0.40,t0+Math.max(0.03,0.26/Math.max(1,n)));
  moves.push(FS.key(L,'topTile'+i,fTimed([
   [0,{opacity:0,transform:'scaleX(0.1)'}],
   [t0,{opacity:0,transform:'scaleX(0.1)'}],
   [t1,{opacity:1,transform:'scaleX(1)'}],
   [1,{opacity:1,transform:'scaleX(1)'}]
  ]),0,FB_MS));
 }
 moves.push(FS.key(L,'topCount',fTimed([
  [0,{opacity:0,transform:'scale(0.85)'}],
  [.38,{opacity:0,transform:'scale(0.85)'}],
  [.45,{opacity:1,transform:'scale(1)'}],
  [1,{opacity:1,transform:'scale(1)'}]
 ]),0,FB_MS));

 // Phase 2 (0.45..0.60): pulse × 10 key and show BOTH scaling arrows
 moves.push(FS.key(L,'keyBtn',fTimed([
  [0,{transform:'scale(1)'}],
  [.46,{transform:'scale(1)'}],
  [.52,{transform:'scale(1.13)'}],
  [.58,{transform:'scale(1)'}],
  [1,{transform:'scale(1)'}]
 ]),0,FB_MS));
 moves.push(FS.key(L,'scaleArrows',fTimed([[0,{opacity:0}],[.48,{opacity:0}],[.58,{opacity:1}],[1,{opacity:1}]]),0,FB_MS));

 // Phase 3 (0.58..0.92): reveal scaled bottom bar, tile identical number of pieces, show matching quotient
 moves.push(FS.key(L,'botBar',fTimed([[0,{opacity:0}],[.56,{opacity:0}],[.64,{opacity:1}],[1,{opacity:1}]]),0,FB_MS));
 for(let i=0;i<n;i++){
  const t0=0.63+(i/Math.max(1,n))*0.24;
  const t1=Math.min(0.90,t0+Math.max(0.03,0.22/Math.max(1,n)));
  moves.push(FS.key(L,'botTile'+i,fTimed([
   [0,{opacity:0,transform:'scaleX(0.1)'}],
   [t0,{opacity:0,transform:'scaleX(0.1)'}],
   [t1,{opacity:1,transform:'scaleX(1)'}],
   [1,{opacity:1,transform:'scaleX(1)'}]
  ]),0,FB_MS));
 }
 moves.push(FS.key(L,'botCount',fTimed([
  [0,{opacity:0,transform:'scale(0.85)'}],
  [.88,{opacity:0,transform:'scale(0.85)'}],
  [.95,{opacity:1,transform:'scale(1)'}],
  [1,{opacity:1,transform:'scale(1)'}]
 ]),0,FB_MS));
 return moves;
}

function drawFbCover(s){
 return FB.svg(drawFbBack(FP+'c',s));
}

scene('fit-bar',{
 set:{whole:'26.4',piece:'2.2',times:10,fits:12},
 things:['key'],
 draw:(L,s)=>{
  const d=fbLayout(s);
  return L.full('<g stroke="none">'+drawFbBack(FP,s)+'</g>')+
   L.piece('key',FB.svg('<rect width="120" height="80" fill="none"/>','0 0 120 80'),[280,108,120,80],{tap:'The key × '+d.times,also:'disabled'});
 },
 states:{
  empty:(L,s)=>applyFbState(L,s,'empty'),
  grown:(L,s)=>applyFbState(L,s,'grown')
 },
 moves:{
  grow:{from:'empty',to:'grown',ms:FB_MS,play:(L,s)=>playGrow(L,s)}
 },
 cover:s=>drawFbCover(s)
});
