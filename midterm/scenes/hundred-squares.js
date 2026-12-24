// 10x10 ceramic hundred-squares mat: exact scale (1 column = 1 tenth = 10x a hundredth cube).
// Reusable for any integer {a: 0..100, b: 0..100}. Automatically uses 2 squares when a + b > 100.
// Zero sentences, answer-free in 'empty' state.
// Source: Maths Grade 5 Term 1, Lesson 1.7, pages P31-35, A13-14 (0.13 + 0.23, 0.97 + 0.42).
const hsMk=mathsKit;

function hsVals(set){
 const a=Math.max(0,Math.min(100,Math.round(Number(set.a)||0)));
 const b=Math.max(0,Math.min(100,Math.round(Number(set.b)||0)));
 const sum=a+b;
 const two=sum>100;
 return {a,b,sum,two};
}

function hsBuildSquare(sqIdx,size,aCount,bCount){
 // Column-major grid (grid-auto-flow: column, 10 rows): cell index i fills top-to-bottom per tenth column!
 const cells=Array.from({length:100},(_,i)=>{
  const gIdx=sqIdx*100+i;
  const kind=gIdx<aCount?'A':gIdx<aCount+bCount?'B':'';
  return `<div class="hsCell">${kind?`<span class="hsCube hsCube${kind}" id="hsC${gIdx}"></span>`:''}</div>`;
 }).join('');
 const tag=sqIdx===0
  ?`<span class="hsWholeTag" id="hsTag0">1</span>`
  :`<span class="hsWholeTag hsWholeTagB" id="hsTag1">${hsMk.fmtHundredths(Math.max(0,aCount+bCount-100))}</span>`;
 return `<div class="hsMatWrap">
  ${tag}
  <div class="hsMat" style="width:${size}cqw;height:${size}cqw">
   <div class="hsWholeRing" id="hsRing${sqIdx}"></div>
   <div class="hsGrid">${cells}</div>
  </div>
 </div>`;
}

function hsDraw(L,set){
 const {a,b,sum,two}=hsVals(set);
 const size=two?31:34;
 const mats=two
  ?hsBuildSquare(0,size,a,b)+`<span class="hsArrow" aria-hidden="true">+</span>`+hsBuildSquare(1,size,a,b)
  :hsBuildSquare(0,size,a,b);
 return `<img class="hsPlate" src="${hsMk.plates.math}" alt="" aria-hidden="true"/>
 <div class="hsMats" style="padding-top:${two?7:4.5}cqw">${mats}</div>
 <div class="hsEqBar">
  <span class="hsPill hsPillA"><i class="hsSwatch hsSwatchA"></i>${hsMk.fmtHundredths(a)}</span>
  <span>+</span>
  <span class="hsPill hsPillB"><i class="hsSwatch hsSwatchB"></i>${hsMk.fmtHundredths(b)}</span>
  <span class="hsSumWrap" id="hsSum"><span>=</span><span class="hsSumPill">${hsMk.fmtHundredths(sum)}</span></span>
 </div>`;
}

function hsSetState(L,set,mode){
 const q=s=>L.one(s);
 const {sum,two}=hsVals(set);
 const isFull=mode==='full';
 for(let i=0;i<sum;i++){
  const el=q('#hsC'+i);
  if(el){el.style.opacity=isFull?'1':'0';el.style.transform=isFull?'scale(1)':'scale(0.2)';}
 }
 const r0=q('#hsRing0'),r1=q('#hsRing1'),t0=q('#hsTag0'),t1=q('#hsTag1'),eq=q('#hsSum');
 if(r0){r0.style.opacity=(isFull&&sum>=100)?'1':'0';r0.style.transform='scale(1)';}
 if(r1){r1.style.opacity=(isFull&&sum===200)?'1':'0';r1.style.transform='scale(1)';}
 if(t0){t0.style.opacity=(isFull&&sum>=100)?'1':'0';t0.style.transform=isFull?'scale(1)':'scale(0.6)';}
 if(t1){t1.style.opacity=(isFull&&two)?'1':'0';t1.style.transform=isFull?'scale(1)':'scale(0.6)';}
 if(eq){eq.style.opacity=isFull?'1':'0';eq.style.transform=isFull?'scale(1)':'scale(0.65)';}
}

// Group a contiguous range [start, end) into visual batches (full 10-cell tenth columns where possible, else single cubes)
// so kids clearly see tenths as groups of 10 hundredths while staying smooth on a slow tablet!
function hsBatches(start,end){
 const out=[];
 let i=start;
 while(i<end){
  if(i%10===0&&i+10<=end){out.push([i,i+10,true]);i+=10;}
  else if(end-i>20&&i%10!==0){const nxt=Math.min(end,Math.ceil(i/10)*10);out.push([i,nxt,false]);i=nxt;}
  else{out.push([i,i+1,false]);i+=1;}
 }
 return out;
}

function hsColorMove(L,set){
 const q=s=>L.one(s);
 const {a,b,sum,two}=hsVals(set);
 const total=3400;
 const frames=[];
 const animateRange=(start,end,tStart,tEnd)=>{
  const batches=hsBatches(start,end);
  if(!batches.length)return;
  const span=tEnd-tStart;
  const step=span/batches.length;
  batches.forEach(([lo,hi,isCol],bi)=>{
   const bStart=tStart+bi*step;
   const dur=Math.min(340,Math.max(150,step*(isCol?1.8:2.1)));
   for(let idx=lo;idx<hi;idx++){
    const el=q('#hsC'+idx);
    if(!el)continue;
    const micro=(idx-lo)*(isCol?12:0);
    const s=bStart+micro;
    const e=Math.min(tEnd+180,s+dur);
    frames.push([el,[
     {transform:'scale(0.15)',opacity:0,offset:0},
     {transform:'scale(1.16)',opacity:1,offset:0.58},
     {transform:'scale(0.95)',opacity:1,offset:0.82},
     {transform:'scale(1)',opacity:1,offset:1}
    ],s,e]);
    frames.push([el,[{transform:'scale(1)',opacity:1},{transform:'scale(1)',opacity:1}],e,total]);
   }
  });
 };
 if(a>0&&b>0){
  animateRange(0,a,120,1320);
  if(a<100&&sum>100){
   // Fill remainder of Square 1 first, celebrate 1 whole, then spill smoothly into Square 2!
   animateRange(a,100,1440,1720);
   animateRange(100,sum,1900,2820);
  }else if(a===100){
   animateRange(100,sum,1520,2700);
  }else{
   animateRange(a,sum,1480,2780);
  }
 }else if(a>0){
  animateRange(0,a,180,2400);
 }else if(b>0){
  animateRange(0,b,180,2400);
 }
 if(sum>=100){
  const r0=q('#hsRing0'),t0=q('#hsTag0');
  const fullAt=a>=100?1340:Math.min(2820,a<100&&sum>100?1740:2790);
  if(r0){
   frames.push([r0,[
    {transform:'scale(0.96)',opacity:0,offset:0},
    {transform:'scale(1.03)',opacity:1,offset:0.5},
    {transform:'scale(1)',opacity:1,offset:1}
   ],fullAt,fullAt+360]);
   frames.push([r0,[{transform:'scale(1)',opacity:1},{transform:'scale(1)',opacity:1}],fullAt+360,total]);
  }
  if(t0){
   frames.push([t0,[{transform:'scale(0.4)',opacity:0},{transform:'scale(1.18)',opacity:1,offset:0.6},{transform:'scale(1)',opacity:1,offset:1}],fullAt+60,fullAt+380]);
   frames.push([t0,[{transform:'scale(1)',opacity:1},{transform:'scale(1)',opacity:1}],fullAt+380,total]);
  }
 }
 if(two){
  const t1=q('#hsTag1');
  if(t1){
   frames.push([t1,[{transform:'scale(0.5)',opacity:0},{transform:'scale(1.12)',opacity:1,offset:0.6},{transform:'scale(1)',opacity:1,offset:1}],2680,2980]);
   frames.push([t1,[{transform:'scale(1)',opacity:1},{transform:'scale(1)',opacity:1}],2980,total]);
  }
 }
 if(sum===200){
  const r1=q('#hsRing1');
  if(r1){
   frames.push([r1,[{transform:'scale(0.96)',opacity:0},{transform:'scale(1.03)',opacity:1,offset:0.5},{transform:'scale(1)',opacity:1,offset:1}],2760,3080]);
   frames.push([r1,[{transform:'scale(1)',opacity:1},{transform:'scale(1)',opacity:1}],3080,total]);
  }
 }
 const eq=q('#hsSum');
 if(eq){
  frames.push([eq,[{transform:'scale(0.5)',opacity:0},{transform:'scale(1.12)',opacity:1,offset:0.6},{transform:'scale(1)',opacity:1,offset:1}],2880,3260]);
  frames.push([eq,[{transform:'scale(1)',opacity:1},{transform:'scale(1)',opacity:1}],3260,total]);
 }
 return frames;
}

scene('hundred-squares',{
 set:{a:13,b:23},
 things:[],
 draw:(L,set)=>hsDraw(L,set),
 states:{
  empty:(L,set)=>hsSetState(L,set,'empty'),
  full:(L,set)=>hsSetState(L,set,'full')
 },
 moves:{
  color:{from:'empty',to:'full',ms:3400,play:(L,set)=>hsColorMove(L,set)}
 },
 cover:set=>{
  const {a,b,sum}=hsVals(set);
  // Cover defaults nicely to two squares if a+b>100, else one crisp square!
  const two=sum>100;
  const grid=(x,y,s,sq)=>{
   const cell=(s-16)/10;
   const rects=Array.from({length:100},(_,i)=>{
    const col=Math.floor(i/10),row=i%10,gi=sq*100+i;
    const fill=gi<a?'#f5b224':gi<sum?'#17baa2':'#e4ebf2';
    const hi=gi<a?'#ffe480':gi<sum?'#62eed6':'#f2f6fa';
    return `<rect x="${(x+8+col*cell).toFixed(1)}" y="${(y+8+row*cell).toFixed(1)}" width="${(cell-1.6).toFixed(1)}" height="${(cell-1.6).toFixed(1)}" rx="2" fill="${fill}"/><rect x="${(x+8+col*cell+1).toFixed(1)}" y="${(y+8+row*cell+1).toFixed(1)}" width="${(cell-3.6).toFixed(1)}" height="3" rx="1" fill="${hi}" opacity="0.8"/>`;
   }).join('');
   return `<rect x="${x}" y="${y+5}" width="${s}" height="${s}" rx="12" fill="#182f4e" opacity="0.22"/><rect x="${x}" y="${y}" width="${s}" height="${s}" rx="12" fill="#fffdf8" stroke="${sq===0&&sum>=100?'#f5b224':'#1e3554'}" stroke-width="${sq===0&&sum>=100?4:2.5}"/>${rects}`;
  };
  return `<svg viewBox="0 0 560 300" aria-hidden="true">
   <image href="${hsMk.plates.math}" width="560" height="300" preserveAspectRatio="xMidYMid slice"/>
   ${two?grid(66,30,178,0)+`<circle cx="280" cy="119" r="15" fill="#182f4e" stroke="#fff" stroke-width="2"/><text x="280" y="125" text-anchor="middle" font-family="Fredoka,system-ui,sans-serif" font-weight="700" font-size="19" fill="#ffdf6b">+</text>`+grid(316,30,178,1):grid(184,26,192,0)}
   <rect x="130" y="232" width="300" height="44" rx="22" fill="#fffdf5" stroke="#182f4e" stroke-width="3"/>
   <text x="280" y="261" text-anchor="middle" font-family="Fredoka,system-ui,sans-serif" font-weight="700" font-size="22" fill="#182f4e">${hsMk.fmtHundredths(a)} + ${hsMk.fmtHundredths(b)} = ${hsMk.fmtHundredths(sum)}</text>
  </svg>`;
 }
});
