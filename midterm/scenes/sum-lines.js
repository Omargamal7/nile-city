// A reusable written calculation board. It displays the supplied characters only;
// no computed answer is introduced, no wrapping and no hidden-line count in a question.
;(()=>{
const P='sum-lines-',K=mathsKit,D={lines:['8 × 3 = 24','0.8 × 3 = 2.4'],pairs:[],wrong:[],columns:1,align:'left'};
const R=(x,y,w,h,f,a='')=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="8" fill="${f}" ${a}/>`, G=(id,b)=>`<g data-sl="${id}" style="transform-origin:0 0;transform-box:view-box;opacity:0">${b}</g>`, esc=t=>String(t).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;');
const palettes=['#a6e4ce','#ffd98c','#c3ceff','#f4b7d3','#abe4f2'];
function layout(s){let n=s.lines.length,two=s.columns===2,half=two?Math.ceil(n/2):n,rows=half,h=Math.min(69,245/Math.max(1,rows)),y0=30+(245-rows*h)/2,w=two?240:498;
 // Fixed char cells preserve alignment exactly. Very long formulae compress only the
 // glyph width, not the font height; the 360px view still gets >=12px-high letters.
 const max=Math.max(1,...s.lines.map(t=>String(t).length)),f=Math.max(20,Math.min(32,h*.54,w/(max*.62))),cw=Math.min(f*.62,(w-26)/max);
 const maxLeft=Math.max(0,...s.lines.map(t=>{let i=String(t).indexOf('.');return i<0?String(t).length:i})),maxRight=Math.max(0,...s.lines.map(t=>{let i=String(t).indexOf('.');return i<0?0:String(t).length-i}));
 let pointCell=s.align==='point'?Math.min(cw,(w-28)/Math.max(1,maxLeft+maxRight)):cw;
 return s.lines.map((v,i)=>{let t=String(v),col=two&&i>=half?1:0,j=col?i-half:i,left=two?30+col*260:31,y=y0+j*h,base=y+h*.67,x=left+13;
  if(s.align==='point'){let k=t.indexOf('.');if(k<0)k=t.length;x=left+(w-(maxLeft+maxRight)*pointCell)/2+pointCell*(maxLeft-k)}
  return {i,t,col,left,w,y,h,base,x,cw:pointCell,f}});
}
function text(x,y,t,f,cw,c='#edf8ed'){if(!t.length)return '';return `<text xml:space="preserve" x="${x}" y="${y}" font-family="ui-monospace,Consolas,monospace" font-weight="700" font-size="${f}" textLength="${t.length*cw}" lengthAdjust="spacingAndGlyphs" fill="${c}" stroke="none">${esc(t)}</text>`}
const board=()=>K.board(P)+R(19,16,522,270,'#112e3e','stroke="#95bac6" stroke-opacity=".45"')+R(25,22,510,258,'#173c48','stroke="#638c96" stroke-opacity=".34"');
function diff(a,b){let l=0,r=0;while(l<a.length&&l<b.length&&a[l]===b[l])l++;while(r<a.length-l&&r<b.length-l&&a[a.length-1-r]===b[b.length-1-r])r++;return [l,b.length-r]}
function art(s){let L=layout(s),parts=board();for(let o of L){let {i,t,left,w,y,h,base,x,cw,f,col}=o, eq=t.indexOf('='),cut=i===0&&eq>=0?eq+1:t.length,head=t.slice(0,cut),tail=t.slice(cut);
 // No visual boxes or row-number labels for lines that have not appeared yet.
 const total=s.align==='point'&&L.length>1&&i===L.length-1&&L.every(q=>/^[+-]?[\d,.]+$/.test(q.t));
 parts+=G('head'+i,R(left,y+3,w,h-6,total?'#204f54':'#0e2c3a','stroke="#7aabb0" stroke-opacity=".42"')+(total?`<path d="M${left+9} ${y+3}H${left+w-9}" stroke="#a7e5d3" stroke-width="2.5" stroke-linecap="round"/>`:'')+text(x,base,head,f,cw,total?'#caffdd':'#edf8ed'));
 parts+=G('tail'+i,text(x+cut*cw,base,tail,f,cw));
 const prev=i&&L[i-1].col===col?L[i-1].t:'', [a,b]=i?diff(prev,t):[cut,t.length];
 parts+=G('hi'+i,b>a?R(x+a*cw-2,base-f*.86,(b-a)*cw+4,f*1.02,'#f2d18b','opacity=".32"'):'');
 parts+=G('cross'+i,`<path d="M${x} ${base-f*.32}H${Math.min(left+w-13,x+t.length*cw)}" stroke="#fa8589" stroke-width="3" stroke-linecap="round"/>`);
 }
 for(let [i,p] of s.pairs.entries()){let c=palettes[i%palettes.length],a=L[p[0]],b=L[p[1]];if(!a||!b){parts+=G('pair'+i,'');continue}let x=a.left+a.w-5-i*2,up=a.y+a.h/2,dn=b.y+b.h/2;
 let bracket=a.col===b.col?`<path d="M${x-4} ${up}H${x}V${dn}H${x-4}" stroke="${c}" fill="none" stroke-width="3" stroke-linejoin="round"/>`:`<path d="M${a.left+a.w-7} ${up}H280V${dn}H${b.left+7}" stroke="${c}" fill="none" stroke-width="3" stroke-linejoin="round"/>`;
 parts+=G('pair'+i,R(a.left+4,a.y+5,a.w-8,a.h-10,'none','stroke="'+c+'" stroke-width="2"')+R(b.left+4,b.y+5,b.w-8,b.h-10,'none','stroke="'+c+'" stroke-width="2"')+bracket)}
 return parts}
const v=(x=0,y=0,z=1,o=1)=>({transform:`translate(${x}px,${y}px) scale(${z})`,opacity:o}), node=(L,id)=>L.one('[data-sl="'+id+'"]');
function ids(s){return [...s.lines.flatMap((_,i)=>['head'+i,'tail'+i,'hi'+i,'cross'+i]),...s.pairs.map((_,i)=>'pair'+i)]}
function model(s,k){let p=Object.fromEntries(ids(s).map(id=>[id,v(0,0,1,0)]));p.head0=v();if(k!=='first')s.lines.forEach((_,i)=>{p['head'+i]=v();p['tail'+i]=v();if(s.wrong.includes(i))p['cross'+i]=v()});if(k==='paired')s.pairs.forEach((_,i)=>p['pair'+i]=v());return p}
const E=t=>{t=Math.max(0,Math.min(1,t));return t*t*(3-2*t)};
function offset(t){let l=0,h=1;for(let i=0;i<24;i++){let q=(l+h)/2,w=1-q;if(3*w*w*q*.4+3*w*q*q*.3+q*q*q<t)l=q;else h=q}let q=(l+h)/2;return t===0?0:t===1?1:3*(1-q)*q*q+q*q*q}
const spec={reveal:['first','all',5600],pair:['all','paired',3000]};
function play(L,s,name){let [from,to,ms]=spec[name],A=model(s,from),B=model(s,to),keys=ids(s),frames=Object.fromEntries(keys.map(k=>[k,[]])),count=s.lines.length,slot=.82/Math.max(1,count);for(let j=0;j<=120;j++){let t=j/120,p={...A};if(name==='reveal')s.lines.forEach((_,i)=>{let a=.10+i*slot,q=E((t-a)/(slot*.40)),h=E((t-a-slot*.08)/(slot*.24))*(1-E((t-a-slot*.46)/(slot*.35)));p['head'+i]=v(0,i===0?0:8*(1-q),1,i===0?1:q);p['tail'+i]=v(0,i===0?0:8*(1-q),1,q);p['hi'+i]=v(0,0,1,h);if(s.wrong.includes(i))p['cross'+i]=v(0,0,1,E((t-a-slot*.53)/(slot*.28)))});
 else s.pairs.forEach((_,i)=>{let q=E((t-.10-i*.8/Math.max(1,s.pairs.length))/(.65/Math.max(1,s.pairs.length)));p['pair'+i]=v(0,0,1,q)});
 if(j===0)p=A;if(j===120)p=B;for(let k of keys)frames[k].push({...p[k],offset:offset(t)})}
 return keys.map(k=>[node(L,k),frames[k],0,ms])}
const set=(L,s,k)=>{for(let [id,p] of Object.entries(model(s,k)))Object.assign(node(L,id).style,p)};
function cover(s){let a=layout(s)[0],t=a.t.split('=')[0]+(a.t.includes('=')?'=':'');return `<svg viewBox="0 0 560 300" aria-hidden="true">${board()}${R(35,103,490,92,'#0e2c3a','stroke="#7aabb0"')}${text(45,154,t,Math.max(20,a.f),Math.min(a.cw,470/Math.max(1,t.length)))}</svg>`}
scene('sum-lines',{set:D,things:[],draw:(L,s)=>L.full(art(s)),states:Object.fromEntries(['first','all','paired'].map(k=>[k,(L,s)=>set(L,s,k)])),moves:Object.fromEntries(Object.entries(spec).map(([k,[from,to,ms]])=>[k,{from,to,ms,play:(L,s)=>play(L,s,k)}])),cover});
})();
