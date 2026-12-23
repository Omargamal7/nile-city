// Shared by the lessons about Arabic rules: a sentence with the English under every word, the small line that lands on a word, and a few pictures.
const ruleKit=(()=>{
 // words: [[Arabic, English, job], …]. A | in the Arabic stands before the end that will change or get its mark.
 const text=ar=>{const [a,b]=ar.split('|');return b===undefined?a:`${a}<u class="ruEnd">${b}</u>`}
 const line=(words,{tap=false,id='ruLine',en=true}={})=>`<div class="ruLine" id="${id}" lang="ar" dir="rtl">${words.map(([ar,gloss,job],i)=>`<${tap&&job!=='-'?'button':'span'} class="ruW ${job||''}" data-i="${i}"><b>${text(ar)}</b><small lang="en" dir="ltr">${en?gloss:''}</small></${tap&&job!=='-'?'button':'span'}>`).join('')}</div>`
 const word=(i,id='ruLine')=>pairOne(`#${id} [data-i="${i}"]`)
 const light=(i,on=true,id)=>word(i,id).classList.toggle('on',on)
 // Changes the end of a word: end(2,'ينَ')
 const end=(i,to,id)=>{word(i,id).querySelector('.ruEnd').textContent=to}
 // The small line, drawn beside the letters so that it can move. kind: top (fatha) or low (kasra). two: tanween.
 const mark=(i,kind,{two=false,id,shown=true,dy=0,dx=0}={})=>{
  const w=word(i,id).querySelector('.ruEnd');w.querySelector('.ruMark')?.remove()
  if(!kind)return null
  w.insertAdjacentHTML('beforeend',`<i class="ruMark ${kind} ${two?'two':''}" style="margin:${dy}em 0 0 ${dx}em;opacity:${+shown}"></i>`);return w.querySelector('.ruMark')
 }
 // The line falls onto the word from above.
 const drop=(m,a,b)=>[m,[{transform:'translateY(-2.4em)',opacity:0},{transform:'translateY(-2em)',opacity:1,offset:.2},{transform:'none',opacity:1}],a,b]
 const navy='#152b50',box=pairKit.box
 const p=(d,c='none',w=3.5,s=navy)=>`<path d="${d}" fill="${c}" stroke="${s}" stroke-width="${w}"/>`
 const g=(x,y,body,s=1,a=0)=>`<g transform="translate(${x} ${y}) rotate(${a}) scale(${s})">${body}</g>`
 const sky=`<rect width="560" height="300" fill="#bfeaf7" stroke="none"/><circle cx="470" cy="46" r="24" fill="#ffd23f" stroke="none"/><path d="M40 70Q52 48 74 58 88 36 112 52 134 48 138 70ZM300 58Q312 40 330 48 346 32 364 46 380 44 384 58Z" fill="#fff" stroke="none"/>`
 // People keep the same look in every lesson. A hat or a bow says who it is.
 const straw=g(0,-40,p('M-44 0Q-20-10-22-26 0-40 22-26 20-10 44 0 0 14-44 0Z','#ffe08a')+p('M-22-12Q0-4 22-12',navy==='x'?'':'none',5,'#e2653f'))
 const farmer=(x,y,s=1)=>g(x,y,pairKit.person(0,0,1,false,'#2a9d6f','#1c6e4e')+g(0,-22,straw,.86),s)
 const girl=(x,y,s=1)=>g(x,y,p('M-30-30Q-52-6-36 22L-22 8ZM30-30Q52-6 36 22L22 8Z','#392733')+pairKit.person(0,0,1,false,'#fa684e','#c9412a')+g(0,-66,p('M0 0-18-10V10ZM0 0 18-10V10Z','#ffd23f')+`<circle r="5" fill="#ffd23f"/>`),s)
 const boy=(x,y,s=1)=>g(x,y,pairKit.person(0,0,0),s)
 const teacher=(x,y,s=1,i=0)=>g(x,y,pairKit.person(0,0,i%2,false,['#335c9b','#138d89','#7552db'][i%3],['#1f3d6d','#0b6460','#5439ae'][i%3])+p('M-4 0H4L6 24 0 32-6 24Z','#ffd23f',2.5),s)
 // One big word on the dark band, with its English. A sheet of paper that fills up row by row: rows are {name:[Arabic, English, part]}.
 const big=(html,en)=>`<div class="ruBig"><b lang="ar" dir="rtl">${html}</b><small>${en}</small></div>`
 const paper=(rows,shown=[])=>`<div class="ruPaper">${Object.entries(rows).map(([k,[ar,en,part]])=>`<div class="ruRow ${part} ${shown.includes(k)?'on':''}" data-row="${k}"><b lang="ar" dir="rtl">${ar}</b><small>${en}</small></div>`).join('')}</div>`
 const row=(k,on=true)=>pairOne(`[data-row="${k}"]`).classList.toggle('on',on)
 return {line,word,light,end,mark,drop,box,p,g,sky,farmer,girl,boy,teacher,big,paper,row}
})();
