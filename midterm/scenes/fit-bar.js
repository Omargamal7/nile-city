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
  intP=intP.replace(/^0+(?=\d)/,'')||'0';
  decP=decP.replace(/0+$/,'');
  if(intP==='0'&&!decP)return '0';
  const out=(neg?'-':'')+intP+(decP?'.'+decP:'');
  if(raw.includes(',')&&intP.length>=4){
   const withCommas=intP.replace(/\B(?=(\d{3})+(?!\d))/g,',');
   return (neg?'-':'')+withCommas+(decP?'.'+decP:'');
  }
  return out;
 }
 const v=parseFloat(clean)*t;
 return Number.isFinite(v)?String(Number(v.toPrecision(12))):raw;
}

function fParseRaw(text){
 const n=parseFloat(String(text??'').replace(/,/g,''));
 return Number.isFinite(n)?n:NaN;
}

function fFormatQuotient(q){
 if(!Number.isFinite(q))return '—';
 if(Math.abs(q)<1e-12)return '0';
 const r=Math.round(q);
 if(Math.abs(q-r)<1e-9)return String(r);
 return String(Number(q.toPrecision(10)));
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

// High-legibility pill (>= 20-23 SVG px -> >= 12-13.8 actual CSS px on 360px phone!)
function fbPill(cx,cy,text,opts={}){
 const raw=String(text??'');
 if(!raw)return '';
 const fs=opts.fs||21;
 const maxW=opts.maxW||180;
 const minW=opts.minW||64;
 const w=Math.max(minW,Math.min(maxW,raw.length*fs*0.58+22));
 const h=opts.h||34;
 const x=Math.max(8,Math.min(552-w,cx-w/2));
 const y=Math.max(4,Math.min(296-h,cy-h/2));
 const fill=opts.bad?'#3a1919':opts.lit?'#0f352f':'#0c2233';
 const stroke=opts.bad?'#ff8673':opts.lit?'#7ef4c8':opts.accent||'#8cc8dc';
 const ink=opts.bad?'#ffd4cc':opts.lit?'#dcfff2':'#eef9fa';
 const fitFs=raw.length*fs*0.58+16>w?Math.max(14,(w-16)/(raw.length*0.58)):fs;
 return '<rect x="'+x.toFixed(1)+'" y="'+y.toFixed(1)+'" width="'+w.toFixed(1)+'" height="'+h+'" rx="9" fill="'+fill+'" stroke="'+stroke+'" stroke-width="'+(opts.lit||opts.bad?2:1.5)+'"/>'+
  FB.type(x+w/2,y+h*.69,fEsc(raw),fitFs,ink);
}

function fbLayout(s){
 const wholeTxt=String(s.whole??'26.4').trim()||'0';
 const pieceTxt=String(s.piece??'2.2').trim()||'0';
 const times=Math.max(1,Number(s.times)||10);
 const wholeVal=fParseRaw(wholeTxt);
 const pieceVal=fParseRaw(pieceTxt);
 const validDiv=Number.isFinite(wholeVal)&&Number.isFinite(pieceVal)&&wholeVal>=0&&pieceVal>0;
 const exactQ=validDiv?(wholeVal===0?0:wholeVal/pieceVal):NaN;
 // Only honor explicit s.fits if caller provided one that matches the exact quotient
 const explicitFits=s.fits!==null&&s.fits!==undefined&&s.fits!==''?Number(s.fits):NaN;
 const qVal=(validDiv&&Number.isFinite(explicitFits)&&Math.abs(explicitFits-exactQ)<1e-6)?explicitFits:exactQ;
 const fitsText=validDiv?fFormatQuotient(qVal):'—';
 const scaledWhole=fScaleText(wholeTxt,times);
 const scaledPiece=fScaleText(pieceTxt,times);

 // Bar geometry: x=24..424 (width=400, height=38), leaving x=440..548 for large right-side quotient pills
 const barX=24,barW=400,barH=38;
 const topY=50,botY=208;
 const pieceW=(validDiv&&wholeVal>0)?Math.min(barW,barW*(pieceVal/wholeVal)):0;
 const fullTiles=(validDiv&&wholeVal>0&&pieceW>0)?Math.floor(qVal+1e-9):0;
 const fracPart=(validDiv&&wholeVal>0&&pieceW>0)?Math.max(0,qVal-fullTiles):0;
 const hasFrac=fracPart>1e-6;
 const drawFull=Math.min(fullTiles,48);
 const drawFrac=hasFrac&&drawFull<48?fracPart:0;
 const tileSpecs=[];
 if(pieceW>0&&drawFull>0){
  // If fullTiles <= 48, every tile has exact proportional width pieceW
  // If fullTiles > 48, show 48 equal proportional bands filling the bar cleanly
  const stepW=fullTiles<=48?pieceW:barW/48;
  for(let i=0;i<drawFull;i++){
   tileSpecs.push({x:barX+i*stepW,w:stepW,partial:false});
  }
  if(drawFrac>0&&fullTiles<48){
   tileSpecs.push({x:barX+drawFull*stepW,w:stepW*drawFrac,partial:true});
  }
 }else if(validDiv&&wholeVal>0&&fullTiles===0&&hasFrac){
  // whole < piece: show one partial piece scaled cleanly inside bar
  tileSpecs.push({x:barX,w:barW,partial:true});
 }
 return {wholeTxt,pieceTxt,times,wholeVal,pieceVal,validDiv,qVal,fitsText,scaledWhole,scaledPiece,barX,barW,barH,topY,botY,pieceW,tileSpecs};
}

function drawFbBack(p,s){
 const d=fbLayout(s);
 const {barX,barW,barH,topY,botY,pieceW,tileSpecs}=d;
 const barMid=barX+barW/2;

 // Top bar frame & large whole label (always visible, fs=22 -> 13.2 CSS px at 360)
 const topWholeLbl=fbPill(barMid,22,d.wholeTxt,{fs:22,h:34,minW:74,accent:'#f3ae5b'});
 const topBracket='<path d="M'+barX+' 47Q'+barX+' 41 '+(barX+8)+' 41H'+(barMid-44)+'M'+(barMid+44)+' 41H'+(barX+barW-8)+'Q'+(barX+barW)+' 41 '+(barX+barW)+' 47" fill="none" stroke="#f3ae5b" stroke-opacity=".55" stroke-width="1.5"/>';
 const topTrack='<rect x="'+barX+'" y="'+topY+'" width="'+barW+'" height="'+barH+'" rx="8" fill="'+FS.url(p+'bar')+'" stroke="#8ec8db" stroke-width="1.8"/>';

 // Sample strip below top bar in empty state (exact proportional width, or clean 0-marker when empty/zero)
 const sampleStripW=pieceW>0?Math.max(6,Math.min(barW*0.35,pieceW)):0;
 const sampleStrip=sampleStripW>0
  ?FS.group('sampleStrip',
    '<rect x="'+barX+'" y="'+(topY+barH+8)+'" width="'+sampleStripW.toFixed(2)+'" height="16" rx="'+Math.min(5,sampleStripW/2).toFixed(1)+'" fill="'+FS.url(p+'goldA')+'" stroke="#fff1cc" stroke-width="1.1"/>',
    'style="opacity:1"')
  :'';

 // Separate, large contrasting piece label on left below top bar — ALWAYS visible (including whole=0 or narrow tiles!)
 const topPieceLbl=fbPill(68,122,d.pieceTxt,{fs:21,h:32,minW:66,maxW:106,accent:'#f3ae5b'});

 // Top bar tiling strips (pure proportional geometry, no tiny text crammed inside!)
 const topTiles=tileSpecs.map((t,i)=>{
  const fill=t.partial?FS.url(p+'goldB'):(i%2===0?FS.url(p+'goldA'):FS.url(p+'goldB'));
  const w=Math.max(1.5,t.w-1.2);
  return FS.group('topTile'+i,
   '<rect x="'+(t.x+0.6).toFixed(2)+'" y="'+(topY+3)+'" width="'+w.toFixed(2)+'" height="'+(barH-6)+'" rx="'+Math.min(5,w/2.5).toFixed(1)+'" fill="'+fill+'" stroke="#fff4d6" stroke-opacity=".65" stroke-width=".9"'+(t.partial?' stroke-dasharray="3 2"':'')+'/>',
   'style="opacity:0;transform-box:fill-box;transform-origin:left center"');
 }).join('');

 // Top quotient badge on right (cx: 492, fs=22 -> 13.2 CSS px at 360)
 const topCount=FS.group('topCount',
  fbPill(492,topY+barH/2,'= '+d.fitsText,{fs:22,h:38,minW:94,maxW:114,lit:d.validDiv,bad:!d.validDiv}),
  'style="opacity:0;transform-box:fill-box;transform-origin:center"');

 // Center × times key (generous tap target + large 23 SVG px label)
 const keyX=270,keyY=148;
 const keyVisual=FS.group('keyBtn',
  '<rect x="'+(keyX-50)+'" y="'+(keyY-22)+'" width="100" height="44" rx="12" fill="'+FS.url(p+'key')+'" stroke="#7ef4c8" stroke-width="2.2"/>'+
  FB.type(keyX,keyY+8,'× '+fEsc(d.times),23,'#e2fff4'),
  'style="transform-box:fill-box;transform-origin:center"');

 // Dual scaling arrows showing BOTH piece and whole multiply by times (large 20 SVG px pills -> 12 CSS px at 360)
 const scaleArrows=FS.group('scaleArrows',
  // Small connector arrow directly between top piece label and bottom piece label
  '<path d="M68 140v18M63 153l5 6 5-6" fill="none" stroke="#7ef4c8" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/>'+
  // Left × times arrow
  '<path d="M164 108v78M158 179l6 7 6-7" fill="none" stroke="#7ef4c8" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/>'+
  fbPill(164,148,'× '+d.times,{fs:20,h:32,minW:68,maxW:92,lit:true})+
  // Right × times arrow
  '<path d="M378 108v78M372 179l6 7 6-7" fill="none" stroke="#7ef4c8" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/>'+
  fbPill(378,148,'× '+d.times,{fs:20,h:32,minW:68,maxW:92,lit:true}),
  'style="opacity:0"');

 // Bottom scaled bar + BOTH scaled labels (scaledWhole below bar, scaledPiece above left of bar — always readable even when whole=0!)
 const botTrack=FS.group('botBar',
  fbPill(68,180,d.scaledPiece,{fs:21,h:32,minW:66,maxW:106,lit:true})+
  '<rect x="'+barX+'" y="'+botY+'" width="'+barW+'" height="'+barH+'" rx="8" fill="'+FS.url(p+'bar')+'" stroke="#7ef4c8" stroke-width="1.8"/>'+
  fbPill(barMid,botY+barH+28,d.scaledWhole,{fs:22,h:34,minW:74,lit:true}),
  'style="opacity:0"');

 const botTiles=tileSpecs.map((t,i)=>{
  const fill=t.partial?FS.url(p+'mintB'):(i%2===0?FS.url(p+'mintA'):FS.url(p+'mintB'));
  const w=Math.max(1.5,t.w-1.2);
  return FS.group('botTile'+i,
   '<rect x="'+(t.x+0.6).toFixed(2)+'" y="'+(botY+3)+'" width="'+w.toFixed(2)+'" height="'+(barH-6)+'" rx="'+Math.min(5,w/2.5).toFixed(1)+'" fill="'+fill+'" stroke="#e4fff4" stroke-opacity=".65" stroke-width=".9"'+(t.partial?' stroke-dasharray="3 2"':'')+'/>',
   'style="opacity:0;transform-box:fill-box;transform-origin:left center"');
 }).join('');

 const botCount=FS.group('botCount',
  fbPill(492,botY+barH/2,'= '+d.fitsText,{fs:22,h:38,minW:94,maxW:114,lit:d.validDiv,bad:!d.validDiv})+
  '<path d="M492 '+(topY+barH+4)+'V'+(botY-4)+'" stroke="#7ef4c8" stroke-width="2" stroke-dasharray="4 3" opacity=".75"/>'+
  '<circle cx="492" cy="'+((topY+barH+botY)/2)+'" r="14" fill="#0f352f" stroke="#7ef4c8" stroke-width="1.8"/>'+
  FB.type(492,(topY+barH+botY)/2+7,'=',21,'#e2fff4'),
  'style="opacity:0;transform-box:fill-box;transform-origin:center"');

 return FB.board(p)+fbDefs(p)+topWholeLbl+topBracket+topTrack+sampleStrip+topPieceLbl+topTiles+topCount+scaleArrows+keyVisual+botTrack+botTiles+botCount;
}

function applyFbState(L,s,stateName){
 const d=fbLayout(s);
 const grown=stateName==='grown';
 if(FS.find(L,'sampleStrip'))FS.opacity(L,'sampleStrip',grown?0:1);
 FS.opacity(L,'topCount',grown?1:0);FS.scale(L,'topCount','scale(1)');
 FS.opacity(L,'scaleArrows',grown?1:0);
 FS.scale(L,'keyBtn','scale(1)');
 FS.opacity(L,'botBar',grown?1:0);
 FS.opacity(L,'botCount',grown?1:0);FS.scale(L,'botCount','scale(1)');
 for(let i=0;i<d.tileSpecs.length;i++){
  FS.opacity(L,'topTile'+i,grown?1:0);FS.scale(L,'topTile'+i,'scaleX(1)');
  FS.opacity(L,'botTile'+i,grown?1:0);FS.scale(L,'botTile'+i,'scaleX(1)');
 }
}

const FB_MS=6200;
function playGrow(L,s){
 const d=fbLayout(s),moves=[];
 const n=d.tileSpecs.length;
 if(FS.find(L,'sampleStrip')){
  moves.push(FS.key(L,'sampleStrip',fTimed([[0,{opacity:1}],[.05,{opacity:1}],[.16,{opacity:0}],[1,{opacity:0}]]),0,FB_MS));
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

 moves.push(FS.key(L,'keyBtn',fTimed([
  [0,{transform:'scale(1)'}],
  [.46,{transform:'scale(1)'}],
  [.52,{transform:'scale(1.12)'}],
  [.58,{transform:'scale(1)'}],
  [1,{transform:'scale(1)'}]
 ]),0,FB_MS));
 moves.push(FS.key(L,'scaleArrows',fTimed([[0,{opacity:0}],[.48,{opacity:0}],[.58,{opacity:1}],[1,{opacity:1}]]),0,FB_MS));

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
 set:{whole:'26.4',piece:'2.2',times:10,fits:null},
 things:['key'],
 draw:(L,s)=>{
  const d=fbLayout(s);
  return L.full('<g stroke="none">'+drawFbBack(FP,s)+'</g>')+
   L.piece('key',FB.svg('<rect width="120" height="80" fill="none"/>','0 0 120 80'),[270,108,120,80],{tap:'The key × '+d.times,also:'disabled'});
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
