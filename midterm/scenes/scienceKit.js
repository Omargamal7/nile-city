// Shared pictures of the Science lessons: plants, animals, bones, clouds, beakers. Used in more than one lesson, so they stand here once.
// Plain functions that return SVG or HTML strings, and a few helpers for movement. The scenes' own pictures stay in their own file.
// The look: one warm light from the upper left, soft contact shadows, glass and water with highlights. Only position, turn and fade
// move, so that a slow tablet stays smooth: no filter is ever animated.
const scienceKit=(()=>{
 const f=n=>+n.toFixed(2)
 // A repeatable random row, so that the same scene always looks the same.
 const rand=seed=>()=>{seed=(seed*16807)%2147483647;return (seed-1)/2147483646}
 // One movement for the game's clock: [element, frames, from ms, to ms]. The element keeps the last frame afterwards,
 // because the clock only shows a movement between its own times. play() is not called with motion switched off, so this never runs then.
 const go=(el,frames,start,end)=>{
  if(!el)return null
  const last={...frames[frames.length-1]};delete last.offset;delete last.easing
  Object.assign(el.style,last)
  return [el,frames,Math.round(start),Math.round(Math.max(end,start+1))]
 }
 // The clock eases every movement with cubic-bezier(.4,0,.3,1). For a movement with many steps at given times, each step is put where
 // the eased clock will be at that time, so that it happens on time: track(el, [[ms, style], …]) runs from the first ms to the last.
 const eased=u=>{let a=0,b=1,t=u;for(let i=0;i<22;i++){t=(a+b)/2;const x=3*(1-t)*(1-t)*t*.4+3*(1-t)*t*t*.3+t*t*t;if(x<u)a=t;else b=t}return 3*(1-t)*t*t+t*t*t}
 const track=(el,steps)=>{
  const s=steps[0][0],e=steps[steps.length-1][0]
  return go(el,steps.map(([ms,style,easing])=>({...style,offset:+eased((ms-s)/Math.max(1,e-s)).toFixed(4),...(easing?{easing}:{})})),s,e)
 }
 // A steady turn or change, made of many small steps: from a to b, as style(value).
 const steady=(el,style,a,b,start,end,n=24)=>track(el,Array.from({length:n+1},(_,i)=>[start+(end-start)*i/n,style(a+(b-a)*i/n),'linear']))
 // Styles for a state, on one element or a list.
 const set=(els,style)=>[].concat(els).forEach(el=>el&&Object.assign(el.style,style))
 // A layer over the whole stage that lets taps through. Each layer is its own picture, so a change in one does not redraw the others.
 const layer=(cls,body,view='0 0 560 300')=>`<div class="${cls}" style="position:absolute;inset:0;pointer-events:none"><svg xmlns="http://www.w3.org/2000/svg" viewBox="${view}" style="position:absolute;inset:0;width:100%;height:100%;overflow:visible" aria-hidden="true">${body}</svg></div>`
 // A soft shadow on the ground, made with a gradient, not a filter.
 const shadowDef=id=>`<radialGradient id="${id}"><stop offset="0" stop-color="#14202c" stop-opacity=".75"/><stop offset=".55" stop-color="#14202c" stop-opacity=".35"/><stop offset="1" stop-color="#14202c" stop-opacity="0"/></radialGradient>`
 const shadow=(id,cx,cy,rx,ry,o=.45,cls='')=>`<ellipse class="${cls}" cx="${cx}" cy="${cy}" rx="${rx}" ry="${ry}" fill="url(#${id})" opacity="${o}"/>`
 // A soft cloud of overlapping puffs, lit from above.
 const cloudDef=id=>`<linearGradient id="${id}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ffffff"/><stop offset=".62" stop-color="#e8edf2"/><stop offset="1" stop-color="#b3bfcb"/></linearGradient>`
 const cloud=(id,x,y,s=1,cls='',o=1)=>`<g class="${cls}" opacity="${o}"><g transform="translate(${x} ${y}) scale(${s})"><ellipse cx="2" cy="20" rx="60" ry="9" fill="#7f91a3" opacity=".25"/><g fill="url(#${id})"><circle cx="-34" cy="4" r="20"/><circle cx="-8" cy="-10" r="28"/><circle cx="24" cy="-4" r="24"/><circle cx="46" cy="6" r="16"/><rect x="-52" y="2" width="110" height="20" rx="10"/></g><path d="M-28 -18Q-12 -36 10 -32" fill="none" stroke="#fff" stroke-width="4" stroke-linecap="round" opacity=".85"/></g></g>`
 // The sun: a glow, twelve rays (the class <p>Rays can turn) and a disc.
 const sunDefs=p=>`<radialGradient id="${p}Glow"><stop offset="0" stop-color="#fff6c8" stop-opacity=".95"/><stop offset=".35" stop-color="#ffd54a" stop-opacity=".55"/><stop offset="1" stop-color="#ffb300" stop-opacity="0"/></radialGradient><radialGradient id="${p}Disc" cx=".38" cy=".35" r=".7"><stop offset="0" stop-color="#fffbe0"/><stop offset=".45" stop-color="#ffd84d"/><stop offset="1" stop-color="#f29a12"/></radialGradient>`
 const sun=(p,cx,cy,r)=>`<circle class="${p}Glow" cx="${cx}" cy="${cy}" r="${f(r*2.1)}" fill="url(#${p}Glow)"/><g class="${p}Rays" style="transform-box:view-box;transform-origin:${cx}px ${cy}px">${Array.from({length:12},(_,i)=>{const a=i*Math.PI/6,c=Math.cos(a),s=Math.sin(a);return `<path d="M${f(cx+c*r*1.28)} ${f(cy+s*r*1.28)}L${f(cx+c*r*1.66)} ${f(cy+s*r*1.66)}" stroke="#ffcf33" stroke-width="${f(r*.17)}" stroke-linecap="round"/>`}).join('')}</g><circle cx="${cx}" cy="${cy}" r="${r}" fill="url(#${p}Disc)"/><circle cx="${f(cx-r*.32)}" cy="${f(cy-r*.34)}" r="${f(r*.22)}" fill="#fff" opacity=".55"/>`
 // A stopwatch: it shows how much time passes. Its hand (class <p>Hand) turns about (x, y).
 const watchDefs=p=>`<linearGradient id="${p}Bezel" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#f4f7fa"/><stop offset=".5" stop-color="#9aa8b4"/><stop offset="1" stop-color="#55636f"/></linearGradient><radialGradient id="${p}Face" cx=".4" cy=".35"><stop offset="0" stop-color="#ffffff"/><stop offset="1" stop-color="#d9e2ea"/></radialGradient>`
 const watch=(p,x,y,r=24)=>`<g><circle cx="${x+2}" cy="${y+5}" r="${r+3}" fill="#0c1824" opacity=".22"/><rect x="${x-5}" y="${y-r-10}" width="10" height="9" rx="2" fill="#7d8b97"/><circle cx="${x}" cy="${y}" r="${r+3}" fill="url(#${p}Bezel)"/><circle cx="${x}" cy="${y}" r="${r-1}" fill="url(#${p}Face)"/>${Array.from({length:12},(_,i)=>{const a=i*Math.PI/6,c=Math.sin(a),s=-Math.cos(a),l=i%3?.8:.66;return `<path d="M${f(x+c*r*l)} ${f(y+s*r*l)}L${f(x+c*r*.9)} ${f(y+s*r*.9)}" stroke="#30404f" stroke-width="${i%3?1.3:2.4}" stroke-linecap="round"/>`}).join('')}<g class="${p}Hand" style="transform-box:view-box;transform-origin:${x}px ${y}px"><path d="M${x} ${y+4}L${x} ${f(y-r*.76)}" stroke="#d7263d" stroke-width="2.6" stroke-linecap="round"/></g><circle cx="${x}" cy="${y}" r="3.2" fill="#30404f"/><path d="M${f(x-r*.55)} ${f(y-r*.62)}A${f(r*.8)} ${f(r*.8)} 0 0 1 ${f(x+r*.2)} ${f(y-r*.8)}" fill="none" stroke="#fff" stroke-width="2.4" stroke-linecap="round" opacity=".75"/></g>`
 // Water vapor as tiny round drops. Each is a plain HTML dot, because a dot that only moves and fades costs a tablet almost nothing.
 // x and y are the middle of the dot on the 560 by 300 stage, d is its width. It moves in units of its own width.
 const dot=(cls,x,y,d=6)=>`<i class="${cls}" data-d="${d}" style="position:absolute;left:${f((x-d/2)/5.6)}%;top:${f((y-d/2)/3)}%;width:${f(d/5.6)}%;height:${f(d/3)}%;border-radius:50%;opacity:0;will-change:transform,opacity;background:radial-gradient(circle at 34% 30%,#ffffff 0 20%,#e6f5ff 42%,#a9d8f5 66%,#5e9fd0 70%,#5e9fd000 73%)"></i>`
 const shift=(el,dx,dy,s=1)=>`translate(${f(dx/el.dataset.d*100)}%,${f(dy/el.dataset.d*100)}%) scale(${s})`
 // One dot rises: it appears at (x, y) from its own place, drifts up and to the side, grows a little and fades until it can't be seen.
 const rise=(el,start,ms,up,side,{x=0,y=0,o=.95}={})=>go(el,[
  {transform:shift(el,x,y,.4),opacity:0},
  {transform:shift(el,x+side*.12,y-up*.14,.9),opacity:o,offset:.14},
  {transform:shift(el,x+side*.55,y-up*.6,1.25),opacity:o*.55,offset:.6},
  {transform:shift(el,x+side,y-up,1.6),opacity:0}],start,start+ms)
 // The same, but under a lid: the dot rises, bumps against the lid at the height up, falls back a little and stays there as a small drop.
 const bump=(el,start,ms,up,side,{x=0,y=0}={})=>go(el,[
  {transform:shift(el,x,y,.4),opacity:0},
  {transform:shift(el,x+side*.3,y-up*.5,.9),opacity:.95,offset:.3},
  {transform:shift(el,x+side*.7,y-up,1),opacity:.95,offset:.55,easing:'ease-out'},
  {transform:shift(el,x+side*.8,y-up+6,1),opacity:.95,offset:.72,easing:'ease-in'},
  {transform:shift(el,x+side*.85,y-up,1.15),opacity:.85}],start,start+ms)
 return {f,rand,go,track,steady,eased,set,layer,shadow,shadowDef,cloud,cloudDef,sun,sunDefs,watch,watchDefs,dot,shift,rise,bump}
})();
