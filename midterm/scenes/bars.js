const B=mathsKit,S=scienceKit,BP='bars-';
const BAR_X=62,BAR_W=436,BAR_H=42,TOP_Y=106,SOLVED_Y=166,STORY_Y=182;

// Exact text is always preserved for display; numeric parsing is strictly for proportional scale.
const parseVal=v=>{
 const n=parseFloat(String(v??'').replace(/,/g,'').trim());
 return Number.isFinite(n)&&n>0?n:0;
};
const esc=v=>String(v??'').replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;');
const unknownText=s=>s.hidden&&s.result?s.hidden+' = '+s.result:s.result||s.hidden||'?';
const isCutCompare=s=>s.kind==='compare'&&s.look==='bridge';

// Easing helper matching columns.js so multi-keyframe sequences share a smooth even clock.
const bEase=u=>{
 let a=0,b=1;
 const B3=(t,p,q)=>3*(1-t)*(1-t)*t*p+3*(1-t)*t*t*q+t*t*t;
 for(let i=0;i<28;i++){const m=(a+b)/2;B3(m,.4,.3)<u?a=m:b=m}
 return B3(a,0,1);
};
const bTimed=frames=>frames.map(([u,f])=>({...f,offset:u<=0?0:u>=1?1:bEase(u),easing:'ease-in-out'}));

function barsDefs(p){
 return '<defs>'+
  S.grad(p+'coral',[[0,'#ffd0b8'],[38,'#ef8f6b'],[100,'#c6583e']],'x2="0" y2="1"')+
  S.grad(p+'cut',[[0,'#b8d8e6'],[50,'#6e9fb6'],[100,'#3b6980']],'x2="0" y2="1"')+
  S.grad(p+'mint',[[0,'#c5fae0'],[36,'#5fd4a9'],[100,'#1e9378']],'x2="0" y2="1"')+
  S.grad(p+'sky',[[0,'#1e4662'],[100,'#132e42']],'x2="0" y2="1"')+
  S.grad(p+'water',[[0,'#2a6e8c'],[100,'#14425c']],'x2="0" y2="1"')+
  S.grad(p+'wood',[[0,'#c48e58'],[50,'#9e6838'],[100,'#724722']],'x2="0" y2="1"')+
  S.grad(p+'sand',[[0,'#e8c78d'],[100,'#c3985a']],'x2="0" y2="1"')+
  S.radial(p+'halo',[[0,'#6ef0c2',.36],[100,'#6ef0c2',0]])+
 '</defs>';
}

// Story header banner (y: 16..88) tailored to each look without giving away any answer.
function storyArt(p,look){
 const frame='<rect x="24" y="16" width="512" height="72" rx="12" fill="#0d2233" fill-opacity=".62" stroke="#85bcd0" stroke-opacity=".22"/>';
 if(look==='bridge'){
  return frame+
   '<rect x="25" y="54" width="510" height="33" rx="0" fill="'+S.url(p+'water')+'" opacity=".85"/>'+
   '<path d="M25 63q32-4 64 0t64 0t64 0t64 0t64 0t64 0t64 0t62 0" fill="none" stroke="#8adbf0" stroke-width="1.3" opacity=".35"/>'+
   '<path d="M56 58V28M168 58V28M392 58V28M504 58V28" stroke="#d5e6ef" stroke-width="3" stroke-linecap="round"/>'+
   '<path d="M44 56H516" stroke="#f0c87d" stroke-width="4.5" stroke-linecap="round"/>'+
   '<path d="M56 31Q112 56 168 31M168 31Q280 62 392 31M392 31Q448 56 504 31" fill="none" stroke="#a6d8e8" stroke-width="1.5" opacity=".75"/>'+
   '<path d="M84 44v12M112 48v8M140 44v12M224 47v9M280 50v6M336 47v9M420 44v12M448 48v8M476 44v12" stroke="#c3e7f2" stroke-width="1.1" opacity=".5"/>';
 }
 if(look==='fish'){
  const fish=(cx,cy,s,c1,c2)=>'<g transform="translate('+cx+' '+cy+') scale('+s+')">'+
   '<path d="M-28 0Q-10-16 18-11Q30-8 36 0Q30 8 18 11Q-10 16-28 0Z" fill="'+c1+'" stroke="'+c2+'" stroke-width="1.4"/>'+
   '<path d="M-26 0L-42-11L-38 0L-42 11Z" fill="'+c2+'"/>'+
   '<circle cx="20" cy="-3" r="2.6" fill="#0d2334"/><circle cx="21" cy="-3.8" r=".9" fill="#fff"/>'+
   '<path d="M2-9Q-4 0 2 9" fill="none" stroke="'+c2+'" stroke-width="1.2" opacity=".6"/>'+
  '</g>';
  return frame+
   '<rect x="25" y="17" width="510" height="70" rx="11" fill="'+S.url(p+'water')+'" opacity=".72"/>'+
   '<path d="M32 31q30-4 60 0t60 0t60 0t60 0t60 0t60 0t60 0t60 0" fill="none" stroke="#9be4f5" stroke-width="1.2" opacity=".28"/>'+
   fish(182,53,1.15,'#f5c56e','#b8742a')+fish(374,55,.88,'#78d2e6','#2f7fa6')+
   '<circle cx="242" cy="36" r="3" fill="#c7f4ff" opacity=".45"/><circle cx="250" cy="27" r="2" fill="#c7f4ff" opacity=".35"/>'+
   '<circle cx="424" cy="39" r="2.6" fill="#c7f4ff" opacity=".45"/>';
 }
 if(look==='gulf'){
  return frame+
   '<rect x="25" y="17" width="510" height="70" rx="11" fill="'+S.url(p+'water')+'" opacity=".8"/>'+
   '<path d="M25 87V42Q92 34 152 50Q212 66 248 28L280 56L312 28Q366 64 434 48Q486 36 535 44V87Z" fill="'+S.url(p+'sand')+'" opacity=".75"/>'+
   '<path d="M25 46Q92 38 152 54Q212 70 248 32L280 60L312 32Q366 68 434 52Q486 40 535 48" fill="none" stroke="#fff3d2" stroke-width="1.4" opacity=".5"/>'+
   '<path d="M74 29q18-3 36 0M418 28q18-3 36 0" stroke="#9de6f5" stroke-width="1.4" stroke-linecap="round" opacity=".5"/>';
 }
 if(look==='wood'){
  return frame+
   '<rect x="44" y="34" width="472" height="36" rx="6" fill="'+S.url(p+'wood')+'" stroke="#e4b784" stroke-opacity=".5"/>'+
   '<path d="M56 44H504M56 53H486M56 61H496" stroke="#5c3618" stroke-width="1.3" opacity=".42" stroke-linecap="round"/>'+
   '<ellipse cx="180" cy="52" rx="18" ry="5" fill="none" stroke="#5c3618" stroke-width="1.1" opacity=".35"/>'+
   '<ellipse cx="385" cy="49" rx="14" ry="4" fill="none" stroke="#5c3618" stroke-width="1.1" opacity=".35"/>'+
   '<path d="M44 77H516" stroke="#d8e9ef" stroke-width="1.4" stroke-dasharray="5 5" opacity=".45"/>';
 }
 if(look==='rain'){
  const cloud=(x,y,s)=>'<g transform="translate('+x+' '+y+') scale('+s+')"><path d="M-28 8a14 14 0 0 1 2-27a18 18 0 0 1 34-4a13 13 0 0 1 18 12a12 12 0 0 1-4 19Z" fill="#cde5f0" opacity=".82"/></g>';
  const drops=Array.from({length:12},(_,i)=>'<path d="M'+(84+i*36)+' '+(58+(i%2)*8)+'l-3 10" stroke="#85dcf2" stroke-width="2" stroke-linecap="round" opacity=".7"/>').join('');
  return frame+cloud(156,40,.9)+cloud(280,36,1.05)+cloud(404,40,.9)+drops;
 }
 if(look==='walk'){
  return frame+
   '<path d="M36 74Q156 44 280 60T524 44" fill="none" stroke="#d9c095" stroke-width="14" stroke-linecap="round" opacity=".55"/>'+
   '<path d="M36 74Q156 44 280 60T524 44" fill="none" stroke="#fff3d4" stroke-width="1.6" stroke-dasharray="6 8" opacity=".6"/>'+
   '<circle cx="96" cy="59" r="5" fill="#f3ae5b"/><circle cx="280" cy="60" r="5" fill="#65c7dd"/><circle cx="464" cy="51" r="5" fill="#5fd4a9"/>'+
   '<path d="M138 35l8-13l8 13Z" fill="#4aa37d" opacity=".75"/><rect x="145" y="35" width="2" height="7" fill="#8b623c"/>'+
   '<path d="M410 34l9-14l9 14Z" fill="#4aa37d" opacity=".75"/><rect x="418" y="34" width="2" height="7" fill="#8b623c"/>';
 }
 if(look==='plant'){
  return frame+
   '<path d="M25 72H535" stroke="#9b7853" stroke-width="3" opacity=".55"/>'+
   '<path d="M252 72l6-22h44l6 22Z" fill="#c76e4a" stroke="#f0b090" stroke-width="1.2"/>'+
   '<rect x="247" y="46" width="66" height="7" rx="3" fill="#d9815d"/>'+
   '<path d="M280 46V24" stroke="#62c98e" stroke-width="3.2" stroke-linecap="round"/>'+
   '<path d="M280 37Q262 28 258 39Q268 45 280 39Z" fill="#6fd49a"/>'+
   '<path d="M280 31Q298 21 304 33Q292 39 280 33Z" fill="#4eb97f"/>'+
   '<g stroke="#c6e5ee" stroke-width="1.2" opacity=".45">'+Array.from({length:6},(_,i)=>'<path d="M342 '+(24+i*8)+'h'+(i%2?8:14)+'"/>').join('')+'</g>';
 }
 if(look==='child'){
  return frame+
   '<g stroke="#cbe6ef" stroke-width="1.3" opacity=".5"><path d="M352 22V82"/>'+Array.from({length:7},(_,i)=>'<path d="M352 '+(26+i*9)+'h'+(i%2?8:15)+'"/>').join('')+'</g>'+
   '<circle cx="280" cy="34" r="9" fill="#f5c694" stroke="#ffe7cc" stroke-width="1.2"/>'+
   '<path d="M266 78L270 50Q280 45 290 50L294 78Z" fill="#65c7dd" stroke="#c2f3fc" stroke-width="1.2"/>'+
   '<path d="M270 54L259 64M290 54L301 64" stroke="#f5c694" stroke-width="3.2" stroke-linecap="round"/>'+
   '<path d="M274 78V84M286 78V84" stroke="#e4b482" stroke-width="3" stroke-linecap="round"/>';
 }
 if(look==='cloth'){
  const bolt=(x,c1,c2)=>'<g transform="translate('+x+' 25)">'+
   '<rect x="0" y="6" width="94" height="36" rx="8" fill="'+c1+'" stroke="'+c2+'" stroke-width="1.3"/>'+
   '<ellipse cx="8" cy="24" rx="7" ry="18" fill="'+c2+'" opacity=".85"/>'+
   '<ellipse cx="8" cy="24" rx="3" ry="9" fill="#0d2233" opacity=".55"/>'+
   '<path d="M22 14h62M22 24h62M22 34h62" stroke="#fff" stroke-width="1.1" opacity=".25"/>'+
  '</g>';
  return frame+bolt(88,'#f3ae5b','#c87a35')+bolt(233,'#65c7dd','#3287b5')+bolt(378,'#ef8f6b','#c6583e');
 }
 // plain: neutral geometry grid header
 return frame+
  '<g stroke="#92c9d9" stroke-opacity=".18" stroke-width="1">'+
   Array.from({length:13},(_,i)=>'<path d="M'+(48+i*38)+' 18V86"/>').join('')+
   '<path d="M26 40H534M26 64H534"/>'+
  '</g>';
}

const BAR_ACCENT={gold:'#f3ae5b',blue:'#65c7dd',coral:'#ef8f6b',cut:'#9de6f2',mint:'#5fd4a9'};

// Crisp beveled bar with true proportional width: zero-length renders as a point/tick marker
// (never a positive-width bar), and narrow slivers keep exact width + callout pill for legibility.
function barBody(p,x,y,w,h,label,color,opts={}){
 const rw=Math.max(0,Number(w)||0),txt=esc(label);
 const accent=BAR_ACCENT[color]||'#65c7dd';
 const stroke=opts.lit?'#d7fff0':opts.dashed?'#c7e7f2':'#e4f7f4';
 const fs=opts.small?14:17;
 const estW=String(label||'').length*fs*0.62+14;
 const fitsInside=rw>=estW&&h>=20;
 const cx=x+rw/2;
 const minX=opts.inPiece?0:18,maxX=opts.inPiece?460:542;
 let labelSvg='';
 if(label){
  if(fitsInside){
   labelSvg=B.type(cx,y+h*.67,txt,Math.min(fs,h*.55),opts.ink||'#0e2230');
  }else{
   const pw=Math.max(40,estW+6),ph=22;
   const py=opts.labelAbove?y-ph-7:y+h+8;
   const px=Math.max(minX,Math.min(maxX-pw,cx-pw/2));
   const lineY1=opts.labelAbove?y-1:y+h+1;
   const lineY2=opts.labelAbove?py+ph:py;
   const pillStroke=rw===0?accent:stroke;
   labelSvg='<path d="M'+cx+' '+lineY1+'L'+cx+' '+lineY2+'" stroke="'+pillStroke+'" stroke-width="1.5" opacity=".88"/>'+
    '<rect x="'+px+'" y="'+py+'" width="'+pw+'" height="'+ph+'" rx="7" fill="#0d2233" stroke="'+pillStroke+'" stroke-width="1.3"/>'+
    B.type(px+pw/2,py+15.5,txt,13.5,opts.lit?'#b8ffe4':'#eef9fa');
  }
 }
 if(rw===0){
  const midY=y+h/2;
  const ring=opts.lit?'<circle cx="'+x+'" cy="'+midY+'" r="6.5" fill="none" stroke="#85f7ce" stroke-width="1.8" opacity=".8"/>':'';
  return ring+
   '<path d="M'+x+' '+y+'v'+h+'" stroke="'+accent+'" stroke-width="1.8" stroke-linecap="round" stroke-dasharray="4 3" opacity=".92"/>'+
   '<circle cx="'+x+'" cy="'+midY+'" r="3.6" fill="'+accent+'" stroke="#0d2233" stroke-width="1.2"/>'+
   labelSvg;
 }
 const rx=Math.min(8,rw/2,h/2);
 if(rw<3){
  const glow=opts.lit?'<path d="M'+cx+' '+(y-2)+'v'+(h+4)+'" stroke="#85f7ce" stroke-width="2" opacity=".75"/>':'';
  return glow+
   '<rect x="'+x+'" y="'+y+'" width="'+rw+'" height="'+h+'" rx="'+rx+'" fill="'+accent+'" stroke="none"/>'+
   labelSvg;
 }
 const fill=color==='mint'?S.url(p+'mint'):color==='coral'?S.url(p+'coral'):color==='cut'?S.url(p+'cut'):S.url(p+color);
 const dash=opts.dashed?' stroke-dasharray="5 4"':'';
 const sheen=rw>14?'<path d="M'+(x+5)+' '+(y+4.5)+'h'+(rw-10)+'" stroke="#fff" stroke-width="1.4" stroke-opacity=".58" stroke-linecap="round"/>':'';
 const glow=opts.lit?'<rect x="'+(x-3)+'" y="'+(y-3)+'" width="'+(rw+6)+'" height="'+(h+6)+'" rx="10" fill="none" stroke="#85f7ce" stroke-width="2.2" opacity=".8"/>':'';
 return glow+
  '<rect x="'+x+'" y="'+(y+4)+'" width="'+rw+'" height="'+h+'" rx="'+rx+'" fill="#06121d" opacity=".52"/>'+
  '<rect x="'+x+'" y="'+y+'" width="'+rw+'" height="'+h+'" rx="'+rx+'" fill="'+fill+'" stroke="'+stroke+'" stroke-opacity="'+(opts.lit?.95:.5)+'" stroke-width="'+(opts.lit?1.8:1.2)+'"'+dash+'/>'+
  sheen+labelSvg;
}

// Bracket spanning [x1, x2] at y (dir: -1 curves up, +1 curves down) with centered label.
function bracket(x1,x2,y,dir,label,color='#9ef5d4'){
 const mid=(x1+x2)/2,tip=y+dir*11,txtY=dir>0?tip+17:tip-7;
 return '<path d="M'+x1+' '+y+'Q'+x1+' '+tip+' '+(x1+Math.min(14,(x2-x1)/4))+' '+tip+'H'+(mid-8)+'L'+mid+' '+(tip+dir*5)+'L'+(mid+8)+' '+tip+'H'+(x2-Math.min(14,(x2-x1)/4))+'Q'+x2+' '+tip+' '+x2+' '+y+'" fill="none" stroke="'+color+'" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>'+
  (label?B.type(mid,txtY,esc(label),15,color):'');
}

function equationPill(line){
 if(!line)return '';
 const txt=esc(line),w=Math.max(190,Math.min(480,String(line).length*12+46));
 return '<rect x="'+(280-w/2)+'" y="250" width="'+w+'" height="32" rx="10" fill="#0a1c2b" fill-opacity=".92" stroke="#7feec6" stroke-width="1.5"/>'+
  B.type(280,271.5,txt,17,'#e7fff6');
}

// ==================== MODE 1: KINDS (2 or 3 small stories side by side) ====================
function drawKinds(p,s){
 const list=s.stories.length?s.stories:['join','compare','left'];
 const n=list.length,gap=n===2?28:18,cw=n===2?234:158,startX=280-(n*cw+(n-1)*gap)/2;
 const cards=list.map((kind,i)=>{
  const cx=startX+i*(cw+gap),mid=cx+cw/2,bx=cx+16,bw=cw-32;
  // Story pictogram at top of card
  let icon='';
  if(kind==='join'){
   icon='<rect x="'+(mid-42)+'" y="58" width="32" height="24" rx="5" fill="'+S.url(p+'gold')+'" stroke="#fff2cf" stroke-opacity=".5"/>'+
    '<rect x="'+(mid+10)+'" y="58" width="32" height="24" rx="5" fill="'+S.url(p+'blue')+'" stroke="#dcf8ff" stroke-opacity=".5"/>'+
    '<path d="M'+(mid-6)+' 70h12M'+(mid+2)+' 66l4 4-4 4" fill="none" stroke="#9ce6f2" stroke-width="1.8" stroke-linecap="round"/>';
  }else if(kind==='compare'){
   icon='<rect x="'+(mid-44)+'" y="52" width="88" height="14" rx="4" fill="'+S.url(p+'gold')+'" stroke="#fff2cf" stroke-opacity=".5"/>'+
    '<rect x="'+(mid-44)+'" y="72" width="52" height="14" rx="4" fill="'+S.url(p+'blue')+'" stroke="#dcf8ff" stroke-opacity=".5"/>';
  }else{
   icon='<rect x="'+(mid-44)+'" y="58" width="88" height="22" rx="5" fill="'+S.url(p+'gold')+'" stroke="#fff2cf" stroke-opacity=".5"/>'+
    '<path d="M'+(mid+14)+' 54v30" stroke="#ffb39b" stroke-width="2" stroke-dasharray="3 3"/>'+
    '<path d="M'+(mid+22)+' 69h18M'+(mid+36)+' 65l4 4-4 4" fill="none" stroke="#ffb39b" stroke-width="1.8" stroke-linecap="round"/>';
  }
  // Mini bar model at bottom of card
  let mini='';
  if(kind==='join'){
   const w1=bw*.54,w2=bw-w1;
   mini=S.group('kbar'+i+'a',barBody(p,bx,154,w1,28,'','gold',{small:true}),'style="transform-box:fill-box;transform-origin:center"')+
    S.group('kbar'+i+'b',barBody(p,bx+w1,154,w2,28,'','blue',{small:true}),'style="transform-box:fill-box;transform-origin:center"')+
    S.group('kres'+i,bracket(bx,bx+bw,188,1,'','#8ff5cf')+barBody(p,bx,210,bw,26,'?','mint',{small:true,lit:true}),'style="opacity:0"');
  }else if(kind==='compare'){
   const w1=bw,w2=bw*.56,wg=bw-w2;
   mini=S.group('kbar'+i+'a',barBody(p,bx,150,w1,26,'','gold',{small:true}),'style="transform-box:fill-box;transform-origin:center"')+
    S.group('kbar'+i+'b',barBody(p,bx,186,w2,26,'','blue',{small:true}),'style="transform-box:fill-box;transform-origin:center"')+
    S.group('kres'+i,'<path d="M'+(bx+w2)+' 146v70M'+(bx+bw)+' 146v70" stroke="#9be6f2" stroke-width="1.3" stroke-dasharray="3 3" opacity=".7"/>'+
     barBody(p,bx+w2,186,wg,26,'?','mint',{small:true,lit:true}),'style="opacity:0"');
  }else{
   const w1=bw,wCut=bw*.32,wKeep=bw-wCut;
   mini=S.group('kbar'+i+'a',barBody(p,bx,150,w1,26,'','gold',{small:true}),'style="transform-box:fill-box;transform-origin:center"')+
    S.group('kbar'+i+'b',barBody(p,bx+wKeep,186,wCut,26,'','coral',{small:true,dashed:true}),'style="transform-box:fill-box;transform-origin:center"')+
    S.group('kres'+i,'<path d="M'+(bx+wKeep)+' 146v70" stroke="#9be6f2" stroke-width="1.3" stroke-dasharray="3 3" opacity=".7"/>'+
     barBody(p,bx,186,wKeep,26,'?','mint',{small:true,lit:true}),'style="opacity:0"');
  }
  return '<g>'+
   '<rect x="'+cx+'" y="26" width="'+cw+'" height="248" rx="14" fill="#0d2233" fill-opacity=".7" stroke="#8ec4d6" stroke-opacity=".28"/>'+
   '<rect x="'+(cx+10)+'" y="36" width="'+(cw-20)+'" height="72" rx="10" fill="#143248" fill-opacity=".85" stroke="#85bcd0" stroke-opacity=".18"/>'+
   S.group('kstory'+i,icon)+
   '<path d="M'+mid+' 114v18M'+(mid-5)+' 127l5 5 5-5" fill="none" stroke="#85bcd0" stroke-width="1.8" stroke-linecap="round" opacity=".5"/>'+
   S.group('kmodel'+i,mini,'style="opacity:0"')+
  '</g>';
 }).join('');
 return B.board(p)+barsDefs(p)+cards;
}

// ==================== MODE 2: STEPS (one bar per step, then joined) ====================
function stepsLayout(s){
 const raw=s.parts.length?s.parts:['11,650','6,700','3,200'];
 const vals=raw.map(parseVal);
 const sum=vals.reduce((a,b)=>a+b,0)||1;
 const tot=Math.max(sum,parseVal(s.result)||0);
 const widths=vals.map(v=>BAR_W*(v/tot));
 const colors=['gold','blue','coral','gold'];
 const rowH=26,gap=8,y0=92;
 const xs=[];let cur=BAR_X;
 for(const w of widths){xs.push(cur);cur+=w}
 return {raw,vals,widths,colors,rowH,gap,y0,xs,tot};
}
function drawSteps(p,s){
 const d=stepsLayout(s);
 const n=d.raw.length;
 const stackY=i=>d.y0+i*(d.rowH+d.gap);
 const joinY=212;
 const guides='<path d="M'+BAR_X+' '+(d.y0-6)+'V'+(joinY+d.rowH+6)+'" stroke="#9ad5e6" stroke-width="1.5" stroke-dasharray="4 4" opacity=".55"/>';
 const tracks=d.raw.map((_,i)=>'<rect x="'+BAR_X+'" y="'+stackY(i)+'" width="'+BAR_W+'" height="'+d.rowH+'" rx="7" fill="#7998a9" fill-opacity=".08" stroke="#a7dbe8" stroke-opacity=".14"/>').join('');
 const rows=d.raw.map((txt,i)=>S.group('stepRow'+i,barBody(p,BAR_X,stackY(i),d.widths[i],d.rowH,txt,d.colors[i%4],{small:true}),'style="transform-box:fill-box;transform-origin:0% 50%"')).join('');
 const joined=d.raw.map((txt,i)=>S.group('stepJoin'+i,barBody(p,d.xs[i],joinY,d.widths[i],32,txt,d.colors[i%4],{small:true}),'style="opacity:0;transform-box:fill-box;transform-origin:center"')).join('');
 const totalBar=S.group('stepTotal',
  '<path d="M'+BAR_X+' 202H'+(BAR_X+BAR_W)+'" stroke="#96d5e3" stroke-width="1.4" opacity=".4"/>'+
  bracket(BAR_X,BAR_X+BAR_W,joinY+36,1,s.result||unknownText(s),'#8bf7cf'),
  'style="opacity:0"');
 return B.board(p)+barsDefs(p)+storyArt(p,s.look)+guides+tracks+rows+joined+totalBar;
}

// ==================== MODE 3: SINGLE BAR MODEL (join / compare / left) ====================
function singleLayout(s){
 const kind=s.kind||'compare';
 const p0=s.parts[0]??'67.3',p1=s.parts[1]??'';
 const v0=parseVal(p0),v1=parseVal(p1);
 if(kind==='join'){
  const tot=(v0+v1)||1;
  const w0=BAR_W*(v0/tot),w1=BAR_W*(v1/tot);
  return {kind,p0,p1,w0,w1,tot};
 }
 if(kind==='left'){
  const wholeTxt=s.whole||p0;
  const vw=parseVal(wholeTxt)||(v0+v1)||1;
  const pVals=s.parts.map(parseVal);
  const wParts=pVals.map(v=>BAR_W*Math.min(1,v/vw));
  const sumW=Math.min(BAR_W,wParts.reduce((a,b)=>a+b,0));
  const remW=Math.max(0,BAR_W-sumW);
  return {kind,wholeTxt,parts:s.parts,wParts,sumW,remW};
 }
 // compare
 const big=Math.max(v0,v1)||1,small=Math.min(v0,v1);
 const wSmall=BAR_W*(small/big),wDiff=Math.max(0,BAR_W-wSmall);
 return {kind:'compare',p0,p1,wSmall,wDiff,cut:isCutCompare(s)};
}

function drawSingleBack(p,s){
 const d=singleLayout(s);
 const art=storyArt(p,s.look);
 const eq=S.group('eqLine',equationPill(s.line),'style="opacity:0"');
 if(d.kind==='join'){
  const bar0=S.group('bar0',barBody(p,BAR_X,TOP_Y,d.w0,BAR_H,d.p0,'gold',{labelAbove:true}));
  const seam=S.group('guides','<path d="M'+(BAR_X+d.w0)+' '+(TOP_Y-6)+'v'+(BAR_H+12)+'" stroke="#fff6d4" stroke-width="2" stroke-dasharray="4 3" opacity=".85"/>','style="opacity:0"');
  const total=S.group('unknownBar',
   bracket(BAR_X,BAR_X+BAR_W,TOP_Y+BAR_H+6,1,'','#8bf7cf')+
   barBody(p,BAR_X,SOLVED_Y+14,BAR_W,BAR_H,unknownText(s),'mint',{lit:true}),
   'style="opacity:0"');
  return B.board(p)+barsDefs(p)+art+bar0+seam+total+eq;
 }
 if(d.kind==='left'){
  const wholeBar=S.group('bar0',barBody(p,BAR_X,TOP_Y,BAR_W,BAR_H,d.wholeTxt,'gold',{labelAbove:true}));
  const guideX=BAR_X+d.sumW;
  const guides=S.group('guides',
   '<path d="M'+BAR_X+' '+(TOP_Y-4)+'v'+(SOLVED_Y-TOP_Y+BAR_H+8)+'M'+guideX+' '+(TOP_Y-4)+'v'+(SOLVED_Y-TOP_Y+BAR_H+8)+'M'+(BAR_X+BAR_W)+' '+(TOP_Y-4)+'v'+(SOLVED_Y-TOP_Y+BAR_H+8)+'" stroke="#9de6f2" stroke-width="1.5" stroke-dasharray="4 4" opacity=".68"/>',
   'style="opacity:0"');
  const groupBr=s.group?S.group('groupBracket',bracket(BAR_X,guideX,SOLVED_Y+BAR_H+5,1,s.group,'#a8e7ff'),'style="opacity:0"'):'';
  const remBar=S.group('unknownBar',barBody(p,guideX,SOLVED_Y,d.remW,BAR_H,unknownText(s),'mint',{lit:true,labelAbove:false}),'style="opacity:0"');
  return B.board(p)+barsDefs(p)+art+wholeBar+guides+groupBr+remBar+eq;
 }
 // compare
 const topBar=S.group('bar0',barBody(p,BAR_X,TOP_Y,BAR_W,BAR_H,d.p0,'gold',{labelAbove:true}));
 if(d.cut){
  const cutX=BAR_X+d.wDiff;
  const guides=S.group('guides',
   '<path d="M'+BAR_X+' '+(TOP_Y-4)+'v'+(SOLVED_Y-TOP_Y+BAR_H+8)+'M'+cutX+' '+(TOP_Y-4)+'v'+(SOLVED_Y-TOP_Y+BAR_H+8)+'M'+(BAR_X+BAR_W)+' '+(TOP_Y-4)+'v'+(SOLVED_Y-TOP_Y+BAR_H+8)+'" stroke="#9de6f2" stroke-width="1.5" stroke-dasharray="4 4" opacity=".68"/>',
   'style="opacity:0"');
  const remBar=S.group('unknownBar',barBody(p,BAR_X,SOLVED_Y,d.wDiff,BAR_H,unknownText(s),'mint',{lit:true}),'style="opacity:0"');
  const cutGhost=S.group('cutShadow',d.wSmall>0?'<rect x="'+cutX+'" y="'+SOLVED_Y+'" width="'+d.wSmall+'" height="'+BAR_H+'" rx="'+Math.min(8,d.wSmall/2)+'" fill="#8adbf0" fill-opacity=".12" stroke="#9de6f2" stroke-width="1.4" stroke-dasharray="4 4"/>':'','style="opacity:0"');
  return B.board(p)+barsDefs(p)+art+topBar+guides+cutGhost+remBar+eq;
 }
 const gapX=BAR_X+d.wSmall;
 const guides=S.group('guides',
  '<path d="M'+BAR_X+' '+(TOP_Y-4)+'v'+(SOLVED_Y-TOP_Y+BAR_H+8)+'M'+gapX+' '+(TOP_Y-4)+'v'+(SOLVED_Y-TOP_Y+BAR_H+8)+'M'+(BAR_X+BAR_W)+' '+(TOP_Y-4)+'v'+(SOLVED_Y-TOP_Y+BAR_H+8)+'" stroke="#9de6f2" stroke-width="1.5" stroke-dasharray="4 4" opacity=".68"/>',
  'style="opacity:0"');
 const gapBar=S.group('unknownBar',barBody(p,gapX,SOLVED_Y,d.wDiff,BAR_H,unknownText(s),'mint',{lit:true}),'style="opacity:0"');
 return B.board(p)+barsDefs(p)+art+topBar+guides+gapBar+eq;
}

// Piece SVG sits at [280, 152, 460, 86] => left edge in 560x300 is 50, top edge is 152.
// So local x = global x - 50 (BAR_X -> 12), local y = global y - 152 (SOLVED_Y -> 14, STORY_Y -> 30).
const PIECE_BOX=[280,152,460,86];
const LX=BAR_X-50,LY_SOLVED=SOLVED_Y-152,LY_STORY=STORY_Y-152;

function drawPieceSvg(p,s){
 if(s.stories.length||s.kind==='steps'){
  return B.svg('<rect width="460" height="86" fill="none"/>','0 0 460 86');
 }
 const d=singleLayout(s);
 const defs='<defs>'+
  S.grad(p+'blue',[[0,'#bcf3f4'],[32,'#65c7dd'],[100,'#3287b5']],'x2="0" y2="1"')+
  S.grad(p+'coral',[[0,'#ffd0b8'],[38,'#ef8f6b'],[100,'#c6583e']],'x2="0" y2="1"')+
  S.grad(p+'cut',[[0,'#b8d8e6'],[50,'#6e9fb6'],[100,'#3b6980']],'x2="0" y2="1"')+
 '</defs>';
 if(d.kind==='join'){
  // Drawn at its solved X (LX + w0), moved by transform in story state.
  return B.svg(defs+S.group('pieceBar',barBody(p,LX+d.w0,LY_SOLVED,d.w1,BAR_H,d.p1,'blue',{labelAbove:true,inPiece:true}),'style="transform-box:view-box;transform-origin:center"'),'0 0 460 86');
 }
 if(d.kind==='left'){
  if(d.parts.length>=2){
   const w0=d.wParts[0],w1=d.wParts[1];
   return B.svg(defs+
    S.group('pieceBar',
     S.group('partA',barBody(p,LX,LY_SOLVED,w0,BAR_H,d.parts[0],'blue',{inPiece:true}),'style="transform-box:view-box;transform-origin:center"')+
     S.group('partB',barBody(p,LX+w0,LY_SOLVED,w1,BAR_H,d.parts[1],'coral',{inPiece:true}),'style="transform-box:view-box;transform-origin:center"'),
     'style="transform-box:view-box;transform-origin:center"'),
    '0 0 460 86');
  }
  return B.svg(defs+S.group('pieceBar',barBody(p,LX,LY_SOLVED,d.wParts[0]??0,BAR_H,d.parts[0]||'','blue',{inPiece:true}),'style="transform-box:view-box;transform-origin:center"'),'0 0 460 86');
 }
 // compare
 if(d.cut){
  // Cut piece sits at LX + wDiff in solved (shifted slightly right when cut off).
  return B.svg(defs+S.group('pieceBar',barBody(p,LX+d.wDiff,LY_SOLVED,d.wSmall,BAR_H,d.p1,'cut',{dashed:true,inPiece:true}),'style="transform-box:view-box;transform-origin:center"'),'0 0 460 86');
 }
 return B.svg(defs+S.group('pieceBar',barBody(p,LX,LY_SOLVED,d.wSmall,BAR_H,d.p1,'blue',{inPiece:true}),'style="transform-box:view-box;transform-origin:center"'),'0 0 460 86');
}

// Computes exact story-state offsets so piece starts clearly separated and neutral.
function pieceOffsets(s){
 const d=singleLayout(s);
 if(d.kind==='join'){
  // In solved: bar1 is at y = TOP_Y (106), so relative to LY_SOLVED (166), dy = TOP_Y - SOLVED_Y = -60.
  // In story: bar1 sits cleanly on lower track (dy = +18) and shifted left toward center if near right edge.
  const shiftX=Math.max(-d.w0*.5,Math.min(0,220-(LX+d.w0+d.w1/2)));
  return {
   story:'translate('+shiftX.toFixed(1)+'px, 16px)',
   solved:'translate(0px, '+(TOP_Y-SOLVED_Y)+'px)'
  };
 }
 if(d.kind==='left'){
  return {
   story:'translate(16px, 22px)',
   solved:'translate(0px, 0px)',
   partBStory:'translate(22px, 0px)'
  };
 }
 if(d.cut){
  // Story: sits separated & centered-left below top bar (neutral, not yet cut).
  const storyDx=Math.min(0,120-(LX+d.wDiff));
  return {
   story:'translate('+storyDx.toFixed(1)+'px, 22px)',
   align:'translate(0px, 0px)',
   solved:'translate(14px, 0px)'
  };
 }
 return {
  story:'translate(24px, 22px)',
  solved:'translate(0px, 0px)'
 };
}

// ==================== COMPLETE STATE SETTER ====================
function applyState(L,s,stateName){
 const mode=s.stories.length?'kinds':s.kind==='steps'?'steps':'single';
 const pieceBtn=L.one('#piece');
 if(pieceBtn)pieceBtn.style.visibility=mode==='single'?'visible':'hidden';

 if(mode==='kinds'){
  const list=s.stories;
  const shown=stateName==='kinds'||stateName==='solved';
  list.forEach((kind,i)=>{
   S.opacity(L,'kstory'+i,shown?.82:1);
   S.opacity(L,'kmodel'+i,shown?1:0);
   S.scale(L,'kbar'+i+'a','translate(0px,0px)');
   S.scale(L,'kbar'+i+'b',shown&&kind==='left'?'translate(8px,0px)':'translate(0px,0px)');
   S.opacity(L,'kres'+i,shown?1:0);
  });
  return;
 }
 if(mode==='steps'){
  const d=stepsLayout(s);
  const done=stateName==='steps'||stateName==='solved';
  d.raw.forEach((_,i)=>{
   S.opacity(L,'stepRow'+i,done||i===0?1:0);
   S.scale(L,'stepRow'+i,'scaleX(1)');
   S.opacity(L,'stepJoin'+i,done?1:0);
   S.scale(L,'stepJoin'+i,'translate(0px,0px)');
  });
  S.opacity(L,'stepTotal',done?1:0);
  return;
 }
 // single bar model
 const d=singleLayout(s),off=pieceOffsets(s),solved=stateName==='solved';
 S.opacity(L,'bar0',1);
 S.opacity(L,'guides',solved?1:0);
 S.opacity(L,'unknownBar',solved?1:0);
 S.scale(L,'unknownBar','scale(1)');
 if(d.kind==='compare'&&d.cut)S.opacity(L,'cutShadow',solved?1:0);
 if(s.group&&S.find(L,'groupBracket'))S.opacity(L,'groupBracket',solved?1:0);
 if(S.find(L,'eqLine'))S.opacity(L,'eqLine',solved&&s.line?1:0);
 S.scale(L,'pieceBar',solved?off.solved:off.story);
 S.opacity(L,'pieceBar',solved&&d.cut?.78:1);
 if(d.kind==='left'&&d.parts.length>=2){
  S.scale(L,'partB',solved?'translate(0px,0px)':off.partBStory);
 }
}

// ==================== MOVEMENTS (one frame list per element!) ====================
const RUN_MS=5600;

function runPlay(L,s){
 if(s.stories.length)return kindsPlay(L,s);
 if(s.kind==='steps')return stepsPlay(L,s);
 const d=singleLayout(s),off=pieceOffsets(s),moves=[];

 if(d.kind==='join'){
  moves.push(S.key(L,'pieceBar',bTimed([
   [0,{transform:off.story}],
   [.1,{transform:off.story}],
   [.44,{transform:off.solved+' translateX(3px)'}],
   [.5,{transform:off.solved}],
   [1,{transform:off.solved}]
  ]),0,RUN_MS));
  moves.push(S.key(L,'guides',bTimed([[0,{opacity:0}],[.48,{opacity:0}],[.56,{opacity:1}],[1,{opacity:1}]]),0,RUN_MS));
  moves.push(S.key(L,'unknownBar',bTimed([
   [0,{opacity:0,transform:'translateY(-8px)'}],
   [.54,{opacity:0,transform:'translateY(-8px)'}],
   [.72,{opacity:1,transform:'translateY(0px)'}],
   [1,{opacity:1,transform:'translateY(0px)'}]
  ]),0,RUN_MS));
  if(s.line)moves.push(S.key(L,'eqLine',bTimed([[0,{opacity:0}],[.76,{opacity:0}],[.88,{opacity:1}],[1,{opacity:1}]]),0,RUN_MS));
  return moves;
 }

 if(d.kind==='left'&&d.parts.length>=2){
  // Step 1: partB docks next to partA -> group bracket lights up
  moves.push(S.key(L,'partB',bTimed([
   [0,{transform:off.partBStory}],
   [.08,{transform:off.partBStory}],
   [.3,{transform:'translate(0px,0px)'}],
   [1,{transform:'translate(0px,0px)'}]
  ]),0,RUN_MS));
  // Step 2: joined pieceBar slides up under whole
  moves.push(S.key(L,'pieceBar',bTimed([
   [0,{transform:off.story}],
   [.36,{transform:off.story}],
   [.56,{transform:off.solved}],
   [1,{transform:off.solved}]
  ]),0,RUN_MS));
  if(s.group&&S.find(L,'groupBracket')){
   moves.push(S.key(L,'groupBracket',bTimed([[0,{opacity:0}],[.54,{opacity:0}],[.64,{opacity:1}],[1,{opacity:1}]]),0,RUN_MS));
  }
  moves.push(S.key(L,'guides',bTimed([[0,{opacity:0}],[.56,{opacity:0}],[.64,{opacity:1}],[1,{opacity:1}]]),0,RUN_MS));
  moves.push(S.key(L,'unknownBar',bTimed([
   [0,{opacity:0,transform:'scaleX(.92)'}],
   [.64,{opacity:0,transform:'scaleX(.92)'}],
   [.8,{opacity:1,transform:'scaleX(1)'}],
   [1,{opacity:1,transform:'scaleX(1)'}]
  ]),0,RUN_MS));
  if(s.line)moves.push(S.key(L,'eqLine',bTimed([[0,{opacity:0}],[.82,{opacity:0}],[.91,{opacity:1}],[1,{opacity:1}]]),0,RUN_MS));
  return moves;
 }

 if(d.kind==='compare'&&d.cut){
  // Cut-off piece aligns at right end, slices off and slides 14px right; remaining left bar lights up.
  moves.push(S.key(L,'pieceBar',bTimed([
   [0,{transform:off.story,opacity:1}],
   [.08,{transform:off.story,opacity:1}],
   [.36,{transform:off.align,opacity:1}],
   [.48,{transform:off.align,opacity:1}],
   [.64,{transform:off.solved,opacity:.78}],
   [1,{transform:off.solved,opacity:.78}]
  ]),0,RUN_MS));
  moves.push(S.key(L,'guides',bTimed([[0,{opacity:0}],[.36,{opacity:0}],[.46,{opacity:1}],[1,{opacity:1}]]),0,RUN_MS));
  moves.push(S.key(L,'cutShadow',bTimed([[0,{opacity:0}],[.52,{opacity:0}],[.64,{opacity:1}],[1,{opacity:1}]]),0,RUN_MS));
  moves.push(S.key(L,'unknownBar',bTimed([
   [0,{opacity:0}],
   [.56,{opacity:0}],
   [.74,{opacity:1}],
   [1,{opacity:1}]
  ]),0,RUN_MS));
  if(s.line)moves.push(S.key(L,'eqLine',bTimed([[0,{opacity:0}],[.78,{opacity:0}],[.89,{opacity:1}],[1,{opacity:1}]]),0,RUN_MS));
  return moves;
 }

 // Standard compare (gap) & single-part left
 moves.push(S.key(L,'pieceBar',bTimed([
  [0,{transform:off.story}],
  [.08,{transform:off.story}],
  [.44,{transform:off.solved}],
  [1,{transform:off.solved}]
 ]),0,RUN_MS));
 moves.push(S.key(L,'guides',bTimed([[0,{opacity:0}],[.44,{opacity:0}],[.54,{opacity:1}],[1,{opacity:1}]]),0,RUN_MS));
 moves.push(S.key(L,'unknownBar',bTimed([
  [0,{opacity:0,transform:'translateY(6px)'}],
  [.54,{opacity:0,transform:'translateY(6px)'}],
  [.74,{opacity:1,transform:'translateY(0px)'}],
  [1,{opacity:1,transform:'translateY(0px)'}]
 ]),0,RUN_MS));
 if(s.line)moves.push(S.key(L,'eqLine',bTimed([[0,{opacity:0}],[.76,{opacity:0}],[.89,{opacity:1}],[1,{opacity:1}]]),0,RUN_MS));
 return moves;
}

function kindsPlay(L,s){
 const list=s.stories.length?s.stories:['join','compare','left'];
 const n=list.length,moves=[];
 const slot=0.84/n;
 list.forEach((kind,i)=>{
  const a=0.05+i*slot,b=a+slot*.35,c=a+slot*.72,d=a+slot*.94;
  moves.push(S.key(L,'kmodel'+i,bTimed([[0,{opacity:0}],[a,{opacity:0}],[b,{opacity:1}],[1,{opacity:1}]]),0,RUN_MS));
  if(kind==='join'){
   moves.push(S.key(L,'kbar'+i+'b',bTimed([[0,{transform:'translate(12px,14px)'}],[a,{transform:'translate(12px,14px)'}],[c,{transform:'translate(0px,0px)'}],[1,{transform:'translate(0px,0px)'}]]),0,RUN_MS));
  }else if(kind==='compare'){
   moves.push(S.key(L,'kbar'+i+'b',bTimed([[0,{transform:'translate(10px,12px)'}],[a,{transform:'translate(10px,12px)'}],[c,{transform:'translate(0px,0px)'}],[1,{transform:'translate(0px,0px)'}]]),0,RUN_MS));
  }else{
   moves.push(S.key(L,'kbar'+i+'b',bTimed([[0,{transform:'translate(0px,0px)'}],[b,{transform:'translate(0px,0px)'}],[c,{transform:'translate(8px,0px)'}],[1,{transform:'translate(8px,0px)'}]]),0,RUN_MS));
  }
  moves.push(S.key(L,'kres'+i,bTimed([[0,{opacity:0}],[c,{opacity:0}],[d,{opacity:1}],[1,{opacity:1}]]),0,RUN_MS));
 });
 return moves;
}

function stepsPlay(L,s){
 const d=stepsLayout(s),n=d.raw.length,moves=[];
 const stackY=i=>d.y0+i*(d.rowH+d.gap),joinY=212;
 d.raw.forEach((_,i)=>{
  if(i>0){
   const a=0.14+(i-1)*(0.34/Math.max(1,n-1)),b=a+0.16;
   moves.push(S.key(L,'stepRow'+i,bTimed([
    [0,{opacity:0,transform:'scaleX(.05)'}],
    [a,{opacity:0,transform:'scaleX(.05)'}],
    [a+.02,{opacity:1,transform:'scaleX(.12)'}],
    [b,{opacity:1,transform:'scaleX(1)'}],
    [1,{opacity:1,transform:'scaleX(1)'}]
   ]),0,RUN_MS));
  }
  const dx=BAR_X-d.xs[i],dy=stackY(i)-joinY;
  const ja=0.54+i*(0.24/Math.max(1,n)),jb=ja+0.12;
  moves.push(S.key(L,'stepJoin'+i,bTimed([
   [0,{opacity:0,transform:'translate('+dx.toFixed(1)+'px,'+dy.toFixed(1)+'px)'}],
   [ja,{opacity:0,transform:'translate('+dx.toFixed(1)+'px,'+dy.toFixed(1)+'px)'}],
   [ja+.02,{opacity:1,transform:'translate('+dx.toFixed(1)+'px,'+dy.toFixed(1)+'px)'}],
   [jb,{opacity:1,transform:'translate(0px,0px)'}],
   [1,{opacity:1,transform:'translate(0px,0px)'}]
  ]),0,RUN_MS));
 });
 moves.push(S.key(L,'stepTotal',bTimed([[0,{opacity:0}],[.8,{opacity:0}],[.9,{opacity:1}],[1,{opacity:1}]]),0,RUN_MS));
 return moves;
}

// ==================== COVER ====================
function drawCover(s){
 const p=BP+'c';
 if(s.stories.length)return B.svg(drawKinds(p,s));
 if(s.kind==='steps'){
  const d=stepsLayout(s);
  const rows=d.raw.map((txt,i)=>barBody(p,BAR_X,d.y0+i*(d.rowH+d.gap),d.widths[i],d.rowH,txt,d.colors[i%4],{small:true})).join('');
  return B.svg(B.board(p)+barsDefs(p)+storyArt(p,s.look)+rows);
 }
 const d=singleLayout(s);
 const top=barBody(p,BAR_X,TOP_Y,d.kind==='join'?d.w0:BAR_W,BAR_H,d.kind==='left'?d.wholeTxt:d.p0,'gold',{labelAbove:true});
 const sub=d.kind==='join'
  ?barBody(p,BAR_X+d.w0,TOP_Y,d.w1,BAR_H,d.p1,'blue',{labelAbove:true})
  :d.kind==='left'
   ?barBody(p,BAR_X,SOLVED_Y,d.wParts[0]??0,BAR_H,d.parts[0]||'','blue')
   :barBody(p,BAR_X,SOLVED_Y,d.wSmall,BAR_H,d.p1,'blue');
 return B.svg(B.board(p)+barsDefs(p)+storyArt(p,s.look)+top+sub);
}

// ==================== REGISTER SCENE ====================
scene('bars',{
 set:{kind:'compare',whole:'',parts:['67.3','11.7'],hidden:'',result:'',group:'',line:'',stories:[],look:'plain'},
 things:['piece'],
 draw:(L,s)=>{
  const back=s.stories.length?drawKinds(BP,s):s.kind==='steps'?drawSteps(BP,s):drawSingleBack(BP,s);
  return L.full('<g stroke="none">'+back+'</g>')+L.piece('piece',drawPieceSvg(BP+'p',s),PIECE_BOX,{tap:'Movable bar',also:'disabled'});
 },
 states:Object.fromEntries(['story','solved','kinds','steps'].map(k=>[k,(L,s)=>applyState(L,s,k)])),
 moves:{
  run:{from:'story',to:'solved',ms:RUN_MS,play:(L,s)=>runPlay(L,s)},
  kinds:{from:'story',to:'kinds',ms:RUN_MS,play:(L,s)=>kindsPlay(L,s)},
  steps:{from:'story',to:'steps',ms:RUN_MS,play:(L,s)=>stepsPlay(L,s)}
 },
 cover:s=>drawCover(s)
});
