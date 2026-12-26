// Exact decimal coordinates and nearest-stop comparison; labels retain their source spellings.
;(()=>{
const P='number-line-', K=mathsKit, S=scienceKit;
const D={from:'50',to:'51',points:['50.90'],middle:false,stops:[]}, esc=v=>String(v).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;');
const R=(x,y,w,h,f,a='')=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="8" fill="${f}" ${a}/>`, Ln=(x,y,z,w,c='#a5c2c8',sw=2,a='')=>`<path d="M${x} ${y}L${z} ${w}" fill="none" stroke="${c}" stroke-width="${sw}" stroke-linecap="round" ${a}/>`;
const G=(id,b)=>`<g data-nl="${id}" style="transform-origin:0 0;transform-box:view-box;opacity:0">${b}</g>`;
const txt=(x,y,v,max=26,color='#f4faf7',w=180)=>{let t=String(v),f=Math.min(max,w/(Math.max(1,t.length)*.62));return `<text x="${x}" y="${y}" text-anchor="middle" font-size="${f}" font-family="ui-monospace,Consolas,monospace" font-weight="700" fill="${color}" stroke="none">${esc(t)}</text>`};
const circle=(x,y,r,f,a='')=>`<circle cx="${x}" cy="${y}" r="${r}" fill="${f}" ${a}/>`;
const plain=v=>String(v).replace(/,/g,'').trim(), decimals=v=>(plain(v).split('.')[1]||'').length;
const power=p=>10n**BigInt(p), int=(v,p)=>{let t=plain(v),neg=t.startsWith('-');t=t.replace(/^[+-]/,'');let [a,b='']=t.split('.');return (neg?-1n:1n)*BigInt((a||'0')+b.padEnd(p,'0'))};
const fmt=(x,p,trim=false)=>{let neg=x<0n,t=(neg?-x:x).toString().padStart(p+1,'0');let z=(neg?'-':'')+(p?t.slice(0,-p)+'.'+t.slice(-p):t);return trim&&p?z.replace(/0+$/,'').replace(/\.$/,''):z};
function context(s){let p=Math.max(2,...[s.from,s.to,...s.points,...s.stops].map(decimals))+2,lo=int(s.from,p),hi=int(s.to,p);if(hi<=lo)hi=lo+1n;const pos=v=>58+444*Number((int(v,p)-lo)*1000000000n/(hi-lo))/1e9;
 let stops=s.stops.length?s.stops:[s.from,s.to], sorted=stops.slice().sort((a,b)=>int(a,p)<int(b,p)?-1:1);
 const nearest=v=>{let n=int(v,p);return sorted.reduce((best,w)=>{let a=int(best,p)-n,b=int(w,p)-n;return (b<0n?-b:b)<=(a<0n?-a:a)?w:best},sorted[0])};
 return {p,lo,hi,pos,nearest,mid:fmt((lo+hi)/2n,p,true),stops:sorted};
}
const px=v=>Math.max(58,Math.min(502,v));
function board(){return K.board(P)+R(20,15,520,270,'#143040','stroke="#9cb5bf" stroke-opacity=".42"')+R(27,22,506,256,'#1a394a','stroke="#7297ab" stroke-opacity=".15"')+Ln(33,270,527,270,'#7ba7b0',1,'opacity=".25"')}
function rail(from,to,stops=[],middle=false,compact=false){let a=Ln(58,0,502,0,'#e1eee9',4),c=context({...D,from,to,stops,points:[]});for(let i=0;i<=10;i++)a+=Ln(58+i*44.4,-(i===0||i===10?13:7),58+i*44.4,11,'#a9c5c9',i===0||i===10?3:1.8);
 a+=txt(58,35,from,23,'#f4faf7',106)+txt(502,35,to,23,'#f4faf7',106);
 if(middle&&!stops.length)a+=Ln(280,-27,280,12,'#ffd382',3,'stroke-dasharray="5 4"')+txt(280,35,c.mid,23,'#ffe4a4',155);
 for(let stop of stops){let x=px(c.pos(stop));if(x>58.01&&x<501.99)a+=Ln(x,-20,x,12,'#ffd382',3)+txt(x,35,stop,23,'#ffe4a4',110)}
 return a
}
const color=['#a9e5d0','#ffdb8d','#b8ceff','#f9bdd4'];
function tag(i,v){let w=Math.min(178,Math.max(89,String(v).length*15+16));return R(-w/2,-22,w,41,'#102b38','stroke="'+color[i%4]+'" stroke-width="1.7"')+R(-w/2+4,-18,w-8,31,color[i%4],'opacity=".92"')+txt(0,7,v,25,'#142e3d',w-9)}
const mark=(i)=>circle(0,0,6.5,color[i%4],'stroke="#112a36" stroke-width="2"');
function cards(s,xs){return s.points.map((v,i)=>G('card'+i,tag(i,v))).join('')+s.points.map((v,i)=>G('pin'+i,mark(i))).join('')+s.points.map((v,i)=>G('ghost'+i,circle(0,0,5.5,'none','stroke="'+color[i%4]+'" stroke-width="2" stroke-dasharray="3 2"'))).join('')}
function bounds(v,level){let p=Math.max(decimals(v),level)+2,n=int(v,p),u=power(p-level),f=n/u*u;if(n<0n&&n%u)f-=u;return [fmt(f/power(p-level),level),fmt((f+u)/power(p-level),level)]}
function zoomArt(s,i){let v=s.points[0], [a,b]=bounds(v,i),c=context({...D,from:a,to:b,points:[v]});let x=px(c.pos(v)),cardX=Math.max(100,Math.min(460,x));return G('z'+i,rail(a,b,[],false,true)+Ln(x,-20,x,0,color[0],2)+circle(x,0,6,color[0],'stroke="#112a36" stroke-width="2"')+`<g transform="translate(${cardX} -22)">${tag(0,v)}</g>`+Ln(cardX,-4,x,0,color[0],1.5))}
function digitArt(s,c){let v=plain(s.points[0]),u=c.hi-c.lo,k=c.p;while(k>0&&u%10n===0n){u/=10n;k--}let d=k===0?(v.split('.')[1]||'')[0]:(v.split('.')[1]||'')[k],fraction=v.split('.')[1]||'',idx=v.indexOf('.')<0?-1:v.indexOf('.')+k+1;
 if(!d||idx<0)return '';let f=Math.min(36,460/(v.length*.64)),width=v.length*f*.62,xx=280-width/2+(idx+.5)*f*.62;
 return R(32,31,496,103,'#0f293a','stroke="#7995ad"')+R(xx-f*.34,41,f*.68,48,'#f4ca73')+[...v].map((z,i)=>txt(280-width/2+(i+.5)*f*.62,76,z,f,i===idx?'#1d333a':'#e8f7f1',f)).join('')+txt(280,116,d+(Number(d)>=5?' ≥ 5':' < 5'),24,'#ffe3a1',190)
}
function art(s){let c=context(s);return board()+G('rail',rail(s.from,s.to,s.stops,false))+G('mid',Ln(280,-28,280,9,'#ffd382',3,'stroke-dasharray="5 4"')+txt(280,35,c.mid,23,'#ffe4a4',156))+G('stem',s.points.map((n,i)=>{let x=px(c.pos(n)), y=s.points.length>1&&i%2?112:157;return Ln(dock(s,x,i),y+19,x,200,color[i%4],1.9)}).join(''))+G('rstem',s.points.map((n,i)=>{let x=px(c.pos(c.nearest(n))),y=s.points.length>1&&i%2?112:157;return Ln(dock(s,x,i),y+19,x,200,color[i%4],1.9)}).join(''))+cards(s)+[0,1,2].map(i=>zoomArt(s,i)).join('')+G('digit',digitArt(s,c))}
const T=(x=0,y=0,z=1)=>`translate(${x}px,${y}px) scale(${z})`, v=(x=0,y=0,z=1,o=1)=>({transform:T(x,y,z),opacity:Number(o)}), node=(L,id)=>L.one('[data-nl="'+id+'"]');
function slots(s){let ids=['rail','mid','stem','rstem','z0','z1','z2','digit'];s.points.forEach((_,i)=>ids.push('card'+i,'pin'+i,'ghost'+i));return ids}
const origin=(s,i)=>s.points.length===1?280:90+i*380/Math.max(1,s.points.length-1);
function dock(s,x,i){let w=Math.min(178,Math.max(89,String(s.points[i]).length*15+16));return Math.max(w/2+30,Math.min(530-w/2,x))}
function model(s,k){let c=context(s),p=Object.fromEntries(slots(s).map(id=>[id,v(0,0,1,0)]));if(k==='zoomed'){[0,1,2].forEach(i=>p['z'+i]=v(0,58+91*i,.999));return p}
 p.rail=v(0,200);p.mid=v(0,200,1,k==='rolled'||k==='digit'?!s.stops.length:0);
 s.points.forEach((n,i)=>{let start=k==='empty',roll=k==='rolled'||k==='digit',x=start?origin(s,i):px(c.pos(roll?c.nearest(n):n)), y=start?60:(k==='digit'?158:(s.points.length>1&&i%2?112:157));if(k!=='digit')p['card'+i]=v(start?x:dock(s,x,i),y);p['pin'+i]=v(x,200,1,!start);p['ghost'+i]=v(px(c.pos(n)),200,1,roll&&px(c.pos(n))!==x)});
 if(k==='digit')p.digit=v();else if(k==='placed')p.stem=v();else if(k==='rolled')p.rstem=v();return p}
const parse=t=>t.match(/-?\d+(?:\.\d+)?/g).map(Number);
function blend(a,b,t){let A=parse(a.transform),B=parse(b.transform),u=A.map((x,i)=>x+(B[i]-x)*t);return v(...u,a.opacity+(b.opacity-a.opacity)*t)}
const ease=t=>{t=Math.max(0,Math.min(1,t));return t*t*(3-2*t)};
function offset(t){let l=0,h=1;for(let i=0;i<24;i++){let q=(l+h)/2,w=1-q;if(3*w*w*q*.4+3*w*q*q*.3+q*q*q<t)l=q;else h=q}let q=(l+h)/2;return t===0?0:t===1?1:3*(1-q)*q*q+q*q*q}
const specs={drop:['empty','placed',3200],round:['empty','rolled',4600],zoom:['empty','zoomed',5000],digit:['rolled','digit',3400]};
function motion(L,s,k){let [from,to,ms]=specs[k],A=model(s,from),B=model(s,to),M=model(s,'placed'),ids=slots(s),frames=Object.fromEntries(ids.map(id=>[id,[]]));for(let i=0;i<=100;i++){let t=i/100,o={};for(let id of ids){if(k==='drop'){let q=ease((t-.12)/.65);o[id]=blend(A[id],B[id],q);if(id.startsWith('pin'))o[id].opacity=ease((t-.65)/.18)}
 else if(k==='round'){let q=ease((t-.10)/.38),r=ease((t-.55)/.34);o[id]=t<.5?blend(A[id],M[id],q):blend(M[id],B[id],r);if(id==='mid')o[id]=v(0,200,1,s.stops.length?0:ease(t/.16));if(id.startsWith('pin'))o[id].opacity=ease((t-.36)/.14);if(id.startsWith('ghost'))o[id].opacity=B[id].opacity*ease((t-.50)/.13)}
 else if(k==='zoom'){let q=ease((t-.02)/.16);o[id]=blend(A[id],B[id],q);if(id.startsWith('z')){let j=Number(id[1]),q=ease((t-(.17+j*.24))/.19);if(j===0)o[id]=v(0,58+142*(1-q),1,q);else{let value=s.points[0],ends=bounds(value,j-1),focus=px(context({...D,from:ends[0],to:ends[1],points:[value]}).pos(value)),scale=.14+.86*q,shift=(focus-280*.14)*(1-q);o[id]={transform:`translate(${shift}px,${58+91*j}px) scale(${scale},1)`,opacity:ease((q-.30)/.65)}}}else o[id].opacity=A[id].opacity*(1-q)}
 else{o[id]=blend(A[id],B[id],ease((t-.12)/.65))}}
 if(i===0)o=A;if(i===100)o=B;for(let id of ids)frames[id].push({...o[id],offset:offset(t)})}
 return ids.map(id=>[node(L,id),frames[id],0,ms])}
const set=(L,s,k)=>{for(let [id,props] of Object.entries(model(s,k)))Object.assign(node(L,id).style,props)};
scene('number-line',{set:D,things:['ball'],draw:(L,s)=>L.full(art(s))+L.piece('ball','<svg viewBox="0 0 100 100" aria-hidden="true"><rect width="100" height="100" fill="transparent"/></svg>',[origin(s,0),20,112,102],{tap:'The number',also:'disabled'}),states:Object.fromEntries(['empty','placed','rolled','zoomed','digit'].map(k=>[k,(L,s)=>set(L,s,k)])),moves:Object.fromEntries(Object.entries(specs).map(([k,[from,to,ms]])=>[k,{from,to,ms,play:(L,s)=>motion(L,s,k)}])),cover:s=>`<svg viewBox="0 0 560 300" aria-hidden="true">${board()}<g transform="translate(0 200)">${rail(s.from,s.to,s.stops)}</g><g transform="translate(280 60)">${tag(0,s.points[0])}</g></svg>`});})();
