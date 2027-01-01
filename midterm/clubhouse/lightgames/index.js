// Calm offline puzzles. This module intentionally never reads or writes the bank,
// account, inventory, lessons or saves. Progress lasts for the current page session.
;(()=>{'use strict'
 const WATERS=[
  [[0,2,1,1],[0,2,2,1],[1,0,2,0],[],[]],
  [[0,2,3,1],[0,3,2,1],[2,1,1,0],[2,0,3,3],[],[]],
  [[3,1,4,0],[3,2,3,2],[0,1,0,1],[4,4,4,0],[1,3,2,2],[],[]],
  [[2,1,2,4],[3,3,4,1],[0,3,2,5],[1,1,3,0],[5,2,4,0],[5,5,0,4],[],[]]
 ]
 const COLORS=[['Amber','◆'],['Aqua','●'],['Orchid','✚'],['Coral','▲'],['Leaf','≋'],['Blue','★']]
 const BLOCKS=[
  ['AAAB','ACBB','CCDB','CDDD'],
  ['AABBC','ADBCC','ADDEC','FFDEE','FFFEE'],
  ['AABBC','AABCC','DDEEC','DDFEG','FFFGG'],
  ['AABCCD','AABCDD','EEBCDF','EGBHFF','EGHHIF','GGHIII']
 ]
 const copy=b=>b.map(t=>t.slice())
 const waterWon=b=>b.every(t=>!t.length||(t.length===4&&t.every(c=>c===t[0])))
 function pour(b,i,j){
  if(!Number.isInteger(i)||!Number.isInteger(j)||i===j||!b[i]?.length||!b[j]||b[j].length===4)return null
  const source=b[i],dest=b[j],c=source.at(-1)
  if(dest.length&&dest.at(-1)!==c)return null
  let k=0
  while(k<source.length&&source[source.length-1-k]===c&&dest.length+k<4)k++
  const next=copy(b);next[j].push(...next[i].splice(-k))
  return {board:next,count:k,color:c}
 }
 function norm(cells){const minX=Math.min(...cells.map(c=>c[0])),minY=Math.min(...cells.map(c=>c[1]));return cells.map(([x,y])=>[x-minX,y-minY]).sort((a,b)=>a[1]-b[1]||a[0]-b[0])}
 const rotate=cells=>norm(cells.map(([x,y])=>[-y,x]))
 const shape=(cells,r)=>{let a=cells;for(let i=0;i<r;i++)a=rotate(a);return a}
 function pieces(level){
  const rows=BLOCKS[level],ids=[...new Set(rows.join(''))]
  return ids.map((id,i)=>{
   const cells=[];rows.forEach((row,y)=>[...row].forEach((v,x)=>{if(v===id)cells.push([x,y])}))
   return {id,label:i+1,cells:norm(cells),initial:(i+level+1)%4}
  })
 }
 function fit(size,placed,id,cells,x,y){
  if(!Number.isInteger(x)||!Number.isInteger(y))return false
  const occ=new Set(placed.filter(p=>p.id!==id).flatMap(p=>p.cells.map(([cx,cy])=>[cx+p.x,cy+p.y].join(','))))
  return cells.every(([cx,cy])=>x+cx>=0&&x+cx<size&&y+cy>=0&&y+cy<size&&!occ.has([cx+x,cy+y].join(',')))
 }
 const water=()=>({level:0,board:copy(WATERS[0]),selected:null,history:[],cleared:new Set()})
 const block=()=>({level:0,placed:[],selected:null,rotations:{},history:[],cleared:new Set()})
 let W=water(),B=block(),active='menu',mounted=null
 const colorName=c=>COLORS[c][0]
 const btn=(label,action,attrs='')=>`<button type="button" data-action="${action}" ${attrs}>${label}</button>`
 const title=(name,kicker)=>`<div class="lg-heading"><span class="lg-kicker">${kicker}</span><h2>${name}</h2></div>`
 const status=(msg)=>`<p class="lg-status" role="status" aria-live="polite">${msg}</p>`
 function waterHTML(msg){
  const won=waterWon(W.board),count=W.board.filter(t=>t.length===4&&t.every(c=>c===t[0])).length
  return `${title('Water Sort','COLOR LAB')}<p class="lg-sub">Tap a tube, then tap another tube with the same top color or an empty one. Fill each tube with one color.</p>
  <div class="lg-meter"><span>Level ${W.level+1} / ${WATERS.length}</span><span>${count} / ${WATERS[W.level].length-2} sorted</span></div>
  <div class="lg-water-board" data-count="${W.board.length}">${W.board.map((t,i)=>{
   const isFull=t.length===4&&t.every(c=>c===t[0]),sel=W.selected===i
   const units=Array.from({length:4},(_,k)=>{const c=t[3-k];return c===undefined?'<span class="lg-water-unit lg-empty"></span>':`<span class="lg-water-unit lg-color-${c}"><span>${COLORS[c][1]}</span></span>`}).join('')
   return btn(`<span class="lg-tube ${isFull?'lg-complete':''}">${units}</span><span class="lg-tube-label">${i+1} ${isFull?'✓':''}</span>`,'tube',`class="lg-bottle ${sel?'lg-selected':''}" data-i="${i}" aria-pressed="${sel}" aria-label="Tube ${i+1}: ${t.length?t.slice().reverse().map(colorName).join(', ')+' from top to bottom':'empty'}${isFull?', sorted':''}"`)
  }).join('')}</div>
  <div class="lg-legend">${COLORS.slice(0,WATERS[W.level].length-2).map(([name,symbol],i)=>`<span><i class="lg-color-${i}">${symbol}</i>${name}</span>`).join('')}</div>
  ${status(msg||(won?'Beautiful! Every color has a home.':W.selected===null?'Choose any non-empty tube.':'Selected tube '+(W.selected+1)+'. Choose where to pour.'))}
  <div class="lg-actions">${btn('Undo','undo',W.history.length?'':'disabled')} ${btn('Restart','restart')} ${won?btn(W.level===WATERS.length-1?'Play again':'Next puzzle →','next','class="lg-primary"'):''}</div>`
 }
 function mini(cells,i){const w=Math.max(...cells.map(c=>c[0]))+1,h=Math.max(...cells.map(c=>c[1]))+1,occupied=new Set(cells.map(c=>c.join(',')))
  return `<span class="lg-mini lg-block-${i%9}" style="--cols:${w};--rows:${h}">${Array.from({length:w*h},(_,k)=>`<i ${occupied.has([k%w,Math.floor(k/w)].join(','))?'class="lg-mini-cell"':''}></i>`).join('')}</span>`
 }
 function blockHTML(msg){
  const list=pieces(B.level),n=BLOCKS[B.level].length,won=B.placed.length===list.length,sel=list.find(p=>p.id===B.selected)
  const occupy=new Map();for(const p of B.placed)for(const [x,y] of p.cells)occupy.set((x+p.x)+','+(y+p.y),list.find(q=>q.id===p.id))
  const rot=p=>B.rotations[p.id]??p.initial
  const cells=Array.from({length:n*n},(_,i)=>{
   const x=i%n,y=Math.floor(i/n),p=occupy.get(x+','+y),v=sel?fit(n,B.placed,sel.id,shape(sel.cells,rot(sel)),x,y):false
   return btn(p?p.label:'','cell',`class="lg-cell ${p?'lg-block-'+((p.label-1)%9):''} ${v?'lg-valid':''}" data-x="${x}" data-y="${y}" aria-label="Row ${y+1}, column ${x+1}${p?', piece '+p.label:''}${v?', valid placement':''}"`)
  }).join('')
  return `${title('Block Fit','SHAPE STUDIO')}<p class="lg-sub">Choose a piece, rotate it, then tap a highlighted square for its upper-left corner. Cover the whole board.</p>
  <div class="lg-meter"><span>Level ${B.level+1} / ${BLOCKS.length}</span><span>${B.placed.length} / ${list.length} fitted</span></div>
  <div class="lg-grid" style="--size:${n}" aria-label="${n} by ${n} puzzle board">${cells}</div>
  <div class="lg-tray" aria-label="Puzzle pieces">${list.map(p=>{
   const placed=B.placed.some(q=>q.id===p.id)
   return btn(`${mini(shape(p.cells,rot(p)),p.label-1)}<span>${p.label}${placed?' ✓':''}</span>`,'piece',`class="lg-piece ${p.id===B.selected?'lg-selected':''} ${placed?'lg-fitted':''}" data-id="${p.id}" aria-label="Piece ${p.label}${placed?', placed':''}" aria-pressed="${p.id===B.selected}"`)
  }).join('')}</div>
  <div class="lg-actions">${btn('↻ Rotate','rotate',sel?'':'disabled')} ${btn('Lift piece','lift',sel&&B.placed.some(p=>p.id===sel.id)?'':'disabled')}</div>
  ${status(msg||(won?'A perfect fit! Every square is filled.':sel?'Piece '+sel.label+' selected. Highlighted squares are valid starting points.':'Choose a piece below the board.'))}
  <div class="lg-actions">${btn('Undo','undo',B.history.length?'':'disabled')} ${btn('Restart','restart')} ${won?btn(B.level===BLOCKS.length-1?'Play again':'Next puzzle →','next','class="lg-primary"'):''}</div>`
 }
 function menuHTML(){
  return `${title('Light Games','TAKE A BREATHER')}<p class="lg-sub">Puzzles and a free daily Zoo adventure for a relaxed break. No clock, no coins at stake.</p>
  <div class="lg-menu">${btn('<span class="lg-icon lg-water-icon" aria-hidden="true"><i></i><i></i><i></i></span><span><strong>Water Sort</strong><small>Pour, match, relax</small><em>'+W.cleared.size+' / 4 puzzles cleared</em></span>','water','class="lg-card"')} ${btn('<span class="lg-icon lg-block-icon" aria-hidden="true"><i></i><i></i><i></i><i></i><i></i></span><span><strong>Block Fit</strong><small>Turn pieces, fill the board</small><em>'+B.cleared.size+' / 4 puzzles cleared</em></span>','block','class="lg-card"')} ${typeof NileZoo!=='undefined'?btn('<span class="lg-icon" aria-hidden="true">🦒</span><span><strong>Zoo Surprise</strong><small>Two free daily adventures · collect or continue</small></span>','zoo','class="lg-card"'):''}</div><p class="lg-note">Water Sort and Block Fit can be played as often as you like, without spending or earning coins. Your puzzles stay open until this page is reloaded.</p>`
 }
 function mount(root,{onBack}){
  dispose()
  let busy=false,timer=0,alive=true
  active='menu';root.className='lg-root'
  function draw(msg='',focus=null){
   if(!alive)return
   root.innerHTML=`<div class="lg-shell"><div class="lg-top">${btn('← '+(active==='menu'?'Clubhouse':'Light Games'),'back','class="lg-back"')}<span>PLAY AT YOUR PACE</span></div>${active==='water'?waterHTML(msg):active==='block'?blockHTML(msg):menuHTML()}</div>`
   if(focus)root.querySelector(focus)?.focus({preventScroll:true})
  }
  function changeBlock(){B.history.push({placed:B.placed.map(p=>({...p,cells:copy(p.cells)})),rotations:{...B.rotations},selected:B.selected})}
  function action(e){
   const b=e.target.closest('button[data-action]');if(!b||!root.contains(b)||busy||b.disabled)return
   const a=b.dataset.action
   if(a==='back'){if(active==='menu')onBack();else{active='menu';draw();root.querySelector('.lg-card')?.focus()}return}
   if(a==='zoo'&&typeof NileZoo!=='undefined'){active='zoo';NileZoo.mount(root,{onBack:()=>{NileZoo.dispose();active='menu';draw()}});return}
   if(a==='water'||a==='block'){active=a;draw();root.querySelector('.lg-back')?.focus();return}
   let msg='',focus=null
   if(active==='water'){
    if(a==='tube'){
     const i=Number(b.dataset.i),prev=W.selected
     focus=`[data-action="tube"][data-i="${i}"]`
     if(prev===null||prev===i){
      W.selected=prev===i?null:W.board[i].length?i:null
      if(prev===null&&!W.board[i].length)msg='This tube is empty. Choose one with water first.'
     }else{
      const move=pour(W.board,prev,i)
      if(!move){msg='That pour does not fit. Try a tube with the same top color or an empty one.';draw(msg,focus);return}
      W.history.push(copy(W.board));W.board=move.board;W.selected=null
      if(waterWon(W.board))W.cleared.add(W.level)
      if(!matchMedia('(prefers-reduced-motion: reduce)').matches){
       busy=true
       const source=root.querySelector(`[data-action="tube"][data-i="${prev}"] .lg-tube`),dest=b.querySelector('.lg-tube')
       const s=source.getBoundingClientRect(),d=dest.getBoundingClientRect()
       source.animate([{transform:'none'},{transform:`translate(${d.left-s.left}px,${d.top-s.top-28}px) rotate(${d.left<s.left?-60:60}deg)`,zIndex:2},{transform:'none'}],{duration:460,easing:'ease-in-out'})
       dest.animate([{filter:'brightness(1)'},{filter:'brightness(1.25)'},{filter:'brightness(1)'}],{duration:460})
       const stream=document.createElement('i');stream.className='lg-stream lg-color-'+move.color;dest.append(stream)
       stream.animate([{opacity:0,transform:'scaleY(0)'},{opacity:1,transform:'scaleY(1)'},{opacity:0,transform:'scaleY(0)'}],{duration:460})
       timer=setTimeout(()=>{busy=false;draw('',focus)},470);return
      }
     }
    }else if(a==='undo'){if(W.history.length){W.board=W.history.pop();W.selected=null}}
    else if(a==='restart'){W.board=copy(WATERS[W.level]);W.history=[];W.selected=null}
    else if(a==='next'&&waterWon(W.board)){W.level=(W.level+1)%WATERS.length;W.board=copy(WATERS[W.level]);W.history=[];W.selected=null}
   }else if(active==='block'){
    const list=pieces(B.level),sel=list.find(p=>p.id===B.selected)
    if(a==='piece'){B.selected=b.dataset.id===B.selected?null:b.dataset.id;focus=`[data-action="piece"][data-id="${b.dataset.id}"]`}
    else if(a==='rotate'&&sel){changeBlock();B.placed=B.placed.filter(p=>p.id!==sel.id);B.rotations[sel.id]=((B.rotations[sel.id]??sel.initial)+1)%4}
    else if(a==='lift'&&sel&&B.placed.some(p=>p.id===sel.id)){changeBlock();B.placed=B.placed.filter(p=>p.id!==sel.id)}
    else if(a==='cell'){
     const x=Number(b.dataset.x),y=Number(b.dataset.y),n=BLOCKS[B.level].length
     focus=`[data-x="${x}"][data-y="${y}"]`
     if(sel){
      const cells=shape(sel.cells,B.rotations[sel.id]??sel.initial)
      if(fit(n,B.placed,sel.id,cells,x,y)){
       changeBlock();B.placed=B.placed.filter(p=>p.id!==sel.id);B.placed.push({id:sel.id,cells,x,y});B.selected=null
       if(B.placed.length===list.length)B.cleared.add(B.level)
      }else msg='Not enough room here. Choose a highlighted square or rotate the piece.'
     }else{
      const p=B.placed.find(p=>p.cells.some(([cx,cy])=>cx+p.x===x&&cy+p.y===y))
      if(p)B.selected=p.id;else msg='Choose a piece before placing it.'
     }
    }else if(a==='undo'&&B.history.length){const last=B.history.pop();Object.assign(B,last)}
    else if(a==='restart'){B.placed=[];B.rotations={};B.selected=null;B.history=[]}
    else if(a==='next'&&B.placed.length===list.length){B.level=(B.level+1)%BLOCKS.length;B.placed=[];B.rotations={};B.selected=null;B.history=[]}
   }
   draw(msg,focus||`[data-action="${a}"]`)
  }
  root.addEventListener('click',action);draw()
  mounted=()=>{alive=false;clearTimeout(timer);root.removeEventListener('click',action);root.replaceChildren()}
 }
 function dispose(){if(typeof NileZoo!=='undefined')NileZoo.dispose();if(mounted){mounted();mounted=null}}
 window.NileLightGames=Object.freeze({mount,dispose,_core:Object.freeze({waterBoards:()=>WATERS.map(copy),blockRows:()=>BLOCKS.map(rows=>rows.slice()),waterWon,pour,norm,rotate,shape,pieces,fit})})
})()
