const scienceKit=(function kit(){
 const svg=(b,v='0 0 560 300')=>`<svg xmlns="http://www.w3.org/2000/svg" viewBox="${v}" fill="none" stroke="none" aria-hidden="true">${b}</svg>`;
 const full=(L,b)=>L.full(`<g stroke="none" fill="none">${b}</g>`);
 const r=(x,y,w,h,f,rx=0)=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${rx}" fill="${f}" stroke="none"/>`;
 const e=(x,y,rx,ry,f,o=1)=>`<ellipse cx="${x}" cy="${y}" rx="${rx}" ry="${ry}" fill="${f}" opacity="${o}" stroke="none"/>`;
 const p=(d,f,s='none',w=1)=>`<path d="${d}" fill="${f}" stroke="${s}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"/>`;
 const g=(id,b,s='')=>`<g id="${id}" style="${s}">${b}</g>`;
 const seq=(n,f)=>Array.from({length:n},(_,i)=>f(i)).join('');
 const grad=(id,colors,h=false)=>`<linearGradient id="${id}" x2="${h?'100%':'0%'}" y2="${h?'0%':'100%'}">${colors.map((c,i)=>`<stop offset="${100*i/(colors.length-1)}%" stop-color="${c}"/>`).join('')}</linearGradient>`;
 const defs=b=>`<defs>${b}</defs>`;
 const el=(L,id)=>L.one('#'+id),sty=(L,id,s)=>Object.assign(el(L,id).style,s),show=(L,id,on)=>sty(L,id,{opacity:on?1:0}),a=(L,id,frames,t,end)=>[el(L,id),frames,t,end];
 const dots=(id,x,y,n)=>seq(n,i=>`<circle id="${id}${i}" cx="${x+(i%7-3)*13}" cy="${y-Math.floor(i/7)*4}" r="${2.6+i%3*.5}" fill="#e9fcff" stroke="#51879b" stroke-width=".7" opacity="0"/>`);
 const clear=(L,id,n)=>{for(let i=0;i<n;i++)sty(L,id+i,{opacity:0})};
 const drift=(L,id,n,ms,wind=false,dy=90)=>Array.from({length:n},(_,i)=>{let t=80+i*ms*.48/n;return a(L,id+i,[{opacity:0,transform:'translate(0,0)'},{opacity:.95,offset:.2},{opacity:.5,offset:.6},{opacity:0,transform:`translate(${(i%7-3)*13+(wind?95:0)}px,${-dy-i%4*9}px)`}],t,Math.min(ms,t+ms*.48))});
 const yard=()=>defs(grad('sky',['#4e829e','#bdd7d9'])+grad('stone',['#b5b7a7','#bd9e7c','#756d62'])+grad('wall',['#e2cbb0','#968675']))+r(0,0,560,300,'url(#sky)')+r(0,45,560,104,'url(#wall)')+seq(8,i=>r(i*80-15,54,61,70,'#aeb5ab',4)+r(i*80-10,59,51,60,'#547a82',3))+r(0,125,560,24,'#6c6255')+r(0,149,560,151,'url(#stone)')+seq(11,i=>p(`M${280+(i-5)*37} 149L${280+(i-5)*119} 300`,'none','#83776a',1.2))+[160,179,205,244,293].map(y=>p(`M0 ${y}H560`,'none','#877b6c',1.3)).join('')+seq(45,i=>e((i*97)%560,155+(i*43)%140,1+i%4*.6,.7,'#655a4e',.24));
 return {svg,full,r,e,p,g,seq,grad,defs,el,sty,show,a,dots,clear,drift,yard};
})();
