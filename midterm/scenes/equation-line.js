// An equation is a proposal to check. The lesson supplies x and the evaluated side;
// this scene compares the supplied texts only, never evaluates an expression.
;(()=>{
const P='equation-line-',K=mathsKit,S=scienceKit,D={line:'□ − 2.45 = 0.26',x:'2.71',gives:'0.26'};
const R=(x,y,w,h,f,a='')=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="9" fill="${f}" ${a}/>`;
const esc=t=>String(t).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;'), G=(id,b)=>`<g data-el="${id}" style="transform-origin:0 0;transform-box:view-box;opacity:0">${b}</g>`;
const txt=(x,y,t,f=30,c='#eaf7f4',w=520)=>{t=String(t);f=Math.min(f,w/(Math.max(1,t.length)*.62));return `<text xml:space="preserve" x="${x}" y="${y}" text-anchor="middle" font-family="ui-monospace,Consolas,monospace" font-weight="700" font-size="${f}" textLength="${t.length*f*.62}" lengthAdjust="spacingAndGlyphs" fill="${c}" stroke="none">${esc(t)}</text>`};
const mono=s=>String(s).trim().replace(/,/g,'').replace(/\s/g,'');
function info(s){let q=s.line.indexOf('□'),l=s.line.slice(0,q),r=s.line.slice(q+1),rhs=s.line.split(/[=≈]/).slice(-1)[0].trim(),w=Math.max(1,String(s.x).length)+.4,n=l.length+r.length+w,f=Math.min(34,500/(n*.62)),cw=f*.62,x=280-(n*cw)/2,box=x+l.length*cw;return {l,r,rhs,w:w*cw,f,cw,x,box,center:box+w*cw/2,ok:mono(rhs)===mono(s.gives)}}
const board=()=>K.board(P)+R(19,16,522,270,'#143343','stroke="#95b6c2" stroke-opacity=".55"')+R(28,23,504,256,'#183d4a','stroke="#456c78"')+R(30,84,500,83,'#0d2938','stroke="#8cabb8"')+R(30,177,500,94,'#102c3a','stroke="#638897" stroke-opacity=".5"');
function art(s){let i=info(s),bx=i.box,fw=i.w,cx=i.center,f=i.f,cw=i.cw,n=s.x.length||1;
 let expr=txt(i.x+i.l.length*cw/2,137,i.l,f,'#f4f8ee',500)+txt(bx+fw+i.r.length*cw/2,137,i.r,f,'#f4f8ee',500);
 let box=R(bx-2,102,fw+4,49,'#265469','stroke="#f2c87c" stroke-width="2" stroke-dasharray="6 4"');
 let cardW=Math.max(60,Math.min(146,fw+18));let candidate=R(-cardW/2,-24,cardW,48,'#071c29')+R(-cardW/2,-28,cardW,47,'#f1cb79','stroke="#ffe5a9" stroke-width="1.7"')+txt(0,5,s.x,32,'#223841',cardW-10);
 let filled=R(bx-2,102,fw+4,49,'#f1cb79','stroke="#ffe8b2" stroke-width="2"')+txt(cx,137,s.x,f,'#173641',fw);
 const evalcard=(x,t,fill,color)=>R(x-104,198,208,53,fill,'stroke="#d0e7e4" stroke-width="1"')+txt(x,233,t,32,color,194);
 return board()+expr+box+G('candidate',candidate)+G('guide',`<path d="M280 74Q280 87 ${cx} 97" stroke="#ffd58c" stroke-width="2.5" stroke-dasharray="4 4" fill="none"/><path d="M${cx-5} 92l5 5 5-5" fill="none" stroke="#ffd58c" stroke-width="2"/>`)+G('fill',filled)+G('left',evalcard(146,s.gives,'#c6e7e5','#20464d'))+G('right',evalcard(414,i.rhs,'#c6e7e5','#20464d'))+
 G('compare',R(252,196,55,57,i.ok?'#227d65':'#a73d48','stroke="#f2e8db" stroke-width="1.5"')+txt(279.5,233,i.ok?'=':'≠',32,'#fff7dc',51)+`<path d="M52 259H508" stroke="${i.ok?'#65d4ad':'#fb8f94'}" stroke-width="4" stroke-linecap="round"/>`)}
const ids=['candidate','guide','fill','left','right','compare'], v=(x=0,y=0,z=1,o=1)=>({transform:`translate(${x}px,${y}px) scale(${z})`,opacity:o}), node=(L,id)=>L.one('[data-el="'+id+'"]');
function model(s,k){let p=Object.fromEntries(ids.map(id=>[id,v(0,0,1,0)]));if(k==='open')p.candidate=v(280,52);else ['fill','left','right','compare'].forEach(id=>p[id]=v());return p}
const E=t=>{t=Math.max(0,Math.min(1,t));return t*t*(3-2*t)};
function offset(t){let l=0,h=1;for(let i=0;i<24;i++){let q=(l+h)/2,w=1-q;if(3*w*w*q*.4+3*w*q*q*.3+q*q*q<t)l=q;else h=q}let q=(l+h)/2;return t===0?0:t===1?1:3*(1-q)*q*q+q*q*q}
function play(L,s){let a=model(s,'open'),b=model(s,'filled'),f=Object.fromEntries(ids.map(k=>[k,[]])),x=info(s).center, boxW=info(s).w, cardW=Math.max(60,Math.min(146,boxW+18));for(let j=0;j<=100;j++){let t=j/100,q=E((t-.12)/.35),u=Object.fromEntries(ids.map(k=>[k,v(0,0,1,0)]));u.candidate=v(280+(x-280)*q,52+74*q,1+(Math.min(1,boxW/cardW)-1)*q,1-E((t-.43)/.12));u.guide=v(0,0,1,E(t/.12)*(1-E((t-.36)/.15)));u.fill=v(0,0,1,E((t-.38)/.17));u.left=v(0,-11*(1-E((t-.53)/.17)),1,E((t-.53)/.17));u.right=v(0,-11*(1-E((t-.66)/.13)),1,E((t-.66)/.13));u.compare=v(0,0,1,E((t-.82)/.13));if(j===0)u=a;if(j===100)u=b;for(let k of ids)f[k].push({...u[k],offset:offset(t)})}return ids.map(k=>[node(L,k),f[k],0,3600])}
const set=(L,s,k)=>{for(let [id,p] of Object.entries(model(s,k)))Object.assign(node(L,id).style,p)};
scene('equation-line',{set:D,things:[],draw:(L,s)=>L.full(art(s)),states:{open:(L,s)=>set(L,s,'open'),filled:(L,s)=>set(L,s,'filled')},moves:{put:{from:'open',to:'filled',ms:3600,play}},cover:s=>`<svg viewBox="0 0 560 300" aria-hidden="true">${board()}${txt(280,137,s.line,32,'#f4f8ee',490)}${txt(280,57,s.x,30,'#f1cb79',160)}</svg>`});
})();
