// Shared pictures of the Maths lessons: number lines, bars, place-value blocks, grids. Used in more than one lesson, so they stand here once.
// Plain functions that return SVG strings. The helpers for movement (go, track, set, layer) are the ones of scienceKit.js,
// which the game always loads first. Pieces have their true size: a tenth is ten times a hundredth wherever both are on the screen.
const mathsKit=(()=>{
 const {f,go,track,steady,set,layer,eased}=scienceKit
 // The colours of the two numbers and of their sum, the same in every Maths scene: [face, light edge, dark side].
 const ink={a:['#2f7fd0','#8cc4f5','#1b4f86'],b:['#f07a2e','#ffc08f','#a5481a'],sum:['#23a26b','#8fe3bd','#126240'],gold:['#f5b81f','#ffe28a','#a8770a']}
 const font='Fredoka,system-ui,sans-serif'
 // A digit on a solid tile: a face, a thick side below it for depth, a bright top edge and a soft shadow.
 const tile=(cx,cy,w,h,digit,c,{cls='',style=''}={})=>{const x=f(cx-w/2),y=f(cy-h/2),d=f(h*.13)
  return `<g class="${cls}" style="transform-box:fill-box;transform-origin:50% 100%;${style}"><ellipse cx="${cx}" cy="${f(cy+h/2+d+2)}" rx="${f(w*.52)}" ry="${f(h*.1)}" fill="#0c1a2a" opacity=".22"/>
<rect x="${x}" y="${f(y+d)}" width="${w}" height="${h}" rx="${f(w*.18)}" fill="${c[2]}"/><rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${f(w*.18)}" fill="${c[0]}"/>
<rect x="${f(x+2)}" y="${f(y+2)}" width="${f(w-4)}" height="${f(h*.45)}" rx="${f(w*.15)}" fill="#fff" opacity=".18"/><path d="M${f(x+w*.18)} ${f(y+1.6)}H${f(x+w*.82)}" stroke="${c[1]}" stroke-width="2.2" stroke-linecap="round"/>
${digit===''?'':`<text x="${cx}" y="${f(cy+h*.27)}" text-anchor="middle" font-family="${font}" font-weight="700" font-size="${f(h*.72)}" fill="#fff" stroke="${c[2]}" stroke-width="${f(h*.03)}" paint-order="stroke">${digit}</text>`}</g>`}
 // An empty place: a dashed hollow where a digit could stand.
 const hollow=(cx,cy,w,h,cls='')=>`<rect class="${cls}" x="${f(cx-w/2)}" y="${f(cy-h/2)}" width="${w}" height="${h}" rx="${f(w*.18)}" fill="#ffffff" fill-opacity=".35" stroke="#d5e6f5" stroke-width="2.2" stroke-dasharray="6 5"/>`
 // A small cube seen from the front and a little from above, s wide. (x, y) is the middle of its front face.
 const cube=(x,y,s,c,cls='')=>{const h=s/2,o=s*.38
  return `<g class="${cls}" style="transform-box:fill-box;transform-origin:50% 50%"><path d="M${f(x-h)} ${f(y-h)}l${f(o)} ${f(-o)}h${s}l${f(-o)} ${f(o)}Z" fill="${c[1]}"/><path d="M${f(x+h)} ${f(y-h)}l${f(o)} ${f(-o)}v${s}l${f(-o)} ${f(o)}Z" fill="${c[2]}"/><rect x="${f(x-h)}" y="${f(y-h)}" width="${s}" height="${s}" fill="${c[0]}"/><rect x="${f(x-h)}" y="${f(y-h)}" width="${s}" height="${s}" fill="none" stroke="${c[2]}" stroke-width=".6" opacity=".6"/></g>`}
 // A label on a chip, for what belongs to the thing itself: the value of a column, a number under a picture.
 const chip=(cx,cy,text,{w=0,h=18,size=12,fill='#ffffff',color='#24384c',cls=''}={})=>{const ww=w||Math.max(h,String(text).length*size*.62+12)
  return `<g class="${cls}"><rect x="${f(cx-ww/2)}" y="${f(cy-h/2)}" width="${f(ww)}" height="${h}" rx="${f(h/2)}" fill="${fill}" opacity=".92"/><text x="${cx}" y="${f(cy+size*.36)}" text-anchor="middle" font-family="${font}" font-weight="600" font-size="${size}" fill="${color}">${text}</text></g>`}
 // A decimal number as text: its digits before and after the point. "113.39" → {int:'113', dec:'39'}.
 const parts=s=>{const [i,d='']=String(s).trim().split('.');return {int:i.replace(/^$/,'0'),dec:d}}
 return {f,go,track,steady,set,layer,eased,ink,font,tile,hollow,cube,chip,parts}
})();
