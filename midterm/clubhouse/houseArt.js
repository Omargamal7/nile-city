// Clubhouse, garden, rooms, outfits, and all 67 shop items in Nile City's style (thick navy lines #172e4d, warm flat colours).
const hInk='#172e4d'
const hSvg=(body,vb='0 0 80 80',cls='')=>`<svg class="${cls}" viewBox="${vb}" stroke="${hInk}" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">${body}</svg>`
const hCube=(top,left,right,extra='',alpha=1)=>`<g opacity="${alpha}">`+
 `<polygon points="40,14 68,28 40,42 12,28" fill="${top}"/>`+
 `<polygon points="12,28 40,42 40,68 12,54" fill="${left}"/>`+
 `<polygon points="40,42 68,28 68,54 40,68" fill="${right}"/>`+extra+`</g>`

const houseBlockColors={
 grass:{top:'#7ad962',left:'#a66c3e',right:'#8a562f',lip:'#58ba4a',kind:'grass'},
 earth:{top:'#b37444',left:'#945c34',right:'#784928',kind:'earth'},
 sand:{top:'#f9db82',left:'#e6be5e',right:'#cfa548',kind:'sand'},
 water:{top:'#62d0f7',left:'#38aee0',right:'#2691c4',alpha:.86,kind:'water'},
 stone:{top:'#c5ced6',left:'#9aa6b2',right:'#7d8a96',kind:'stone'},
 wood:{top:'#d49a5d',left:'#b37940',right:'#945f2d',kind:'wood'},
 'mud-brick':{top:'#c99564',left:'#a87447',right:'#8c5c34',kind:'brick'},
 glass:{top:'#dbf6ff',left:'#a7e5fa',right:'#7ccfec',alpha:.74,kind:'glass'},
 lamp:{top:'#ffe678',left:'#5c6c82',right:'#445266',kind:'lamp'},
 fence:{top:'#d49a5d',left:'#b37940',right:'#945f2d',kind:'fence'},
 limestone:{top:'#f4ead3',left:'#dfd2b6',right:'#c6b797',kind:'limestone'},
 'gold-block':{top:'#ffe666',left:'#f2b724',right:'#d49412',kind:'gold'}
}

const houseWearSlot={
 'red-kit':'kit','blue-kit':'kit','goalkeeper-kit':'kit','doctor-coat':'kit',
 'chef-hat':'hat','explorer-hat':'hat','space-helmet':'hat',
 'golden-boots':'boots','captain-armband':'band'
}

const houseCoinIcon=(size=22)=>hSvg(`<circle cx="40" cy="40" r="30" fill="#ffdb58"/><circle cx="40" cy="40" r="21" fill="#f5b822" stroke-width="2.5"/><path d="M40 25l4 10 11 1-8 7 3 11-10-6-10 6 3-11-8-7 11-1Z" fill="#fff6c2" stroke-width="2"/>`.replace('<svg','<svg'),'0 0 80 80',size?`hCoin`:'').replace('>',` width="${size}" height="${size}">`)

const houseArt={
 // ---- 12 garden blocks
 grass:hSvg(hCube('#7ad962','#a66c3e','#8a562f',`<path d="M12 28l10 12 6-5 12 10 10-7 8 4 10-14" fill="#58ba4a" stroke="${hInk}" stroke-width="2.5"/>`)),
 earth:hSvg(hCube('#b37444','#945c34','#784928',`<g stroke="none" fill="#6b3e1f" opacity=".55"><circle cx="24" cy="46" r="2.6"/><circle cx="52" cy="50" r="2.8"/><circle cx="34" cy="58" r="2.2"/><circle cx="58" cy="39" r="2.1"/></g>`)),
 sand:hSvg(hCube('#f9db82','#e6be5e','#cfa548',`<path d="M22 28q8-4 16 0t18 0" fill="none" stroke="#fff3c4" stroke-width="2.5"/>`)),
 water:hSvg(hCube('#62d0f7','#38aee0','#2691c4',`<path d="M24 26q8-5 16 0t16 0M20 45q8-4 16 0" fill="none" stroke="#e0f8ff" stroke-width="2.5"/>`,.9)),
 stone:hSvg(hCube('#c5ced6','#9aa6b2','#7d8a96',`<path d="M12 41l28 14 28-14M26 35v14M54 35v14" fill="none" stroke="${hInk}" stroke-width="2"/>`)),
 wood:hSvg(hCube('#d49a5d','#b37940','#945f2d',`<path d="M22 20l28 14M32 16l26 14M12 42l28 14M40 56l28-14" fill="none" stroke="#784820" stroke-width="2"/>`)),
 'mud-brick':hSvg(hCube('#c99564','#a87447','#8c5c34',`<path d="M12 41l28 14 28-14M25 35v13M40 42v13M55 35v13M18 48v9M47 50v9" fill="none" stroke="#6c4322" stroke-width="2"/>`)),
 glass:hSvg(hCube('#dbf6ff','#a7e5fa','#7ccfec',`<path d="M24 24l12-6M20 38l8 16M50 38l10-6" fill="none" stroke="#fff" stroke-width="3"/>`,.82)),
 lamp:hSvg(`<polygon points="40,50 62,61 40,72 18,61" fill="#5c6c82"/><rect x="36" y="34" width="8" height="26" rx="3" fill="#445266"/><rect x="26" y="14" width="28" height="24" rx="7" fill="#ffe678"/><circle cx="40" cy="26" r="6" fill="#fffdf0" stroke="none"/><path d="M18 26h4M58 26h4M40 7v4" stroke="#f5b822" stroke-width="3"/>`),
 fence:hSvg(`<path d="M18 22h8v42h-8ZM36 18h8v46h-8ZM54 22h8v42h-8Z" fill="#d49a5d"/><rect x="12" y="31" width="56" height="8" rx="3" fill="#b37940"/><rect x="12" y="47" width="56" height="8" rx="3" fill="#b37940"/>`),
 limestone:hSvg(hCube('#f4ead3','#dfd2b6','#c6b797',`<path d="M26 24q6 4 12 0M12 44l28 14M40 50l28-14" fill="none" stroke="#b3a17e" stroke-width="2"/>`)),
 'gold-block':hSvg(hCube('#ffe666','#f2b724','#d49412',`<path d="M28 24l10-5 6 4M18 36l6 14" fill="none" stroke="#fff8c4" stroke-width="3"/><circle cx="57" cy="40" r="2.5" fill="#fffdf0" stroke="none"/>`)),

 // ---- 9 garden plants
 papyrus:hSvg(`<path d="M40 68V26M26 68Q28 48 22 30M54 68Q52 48 58 30" fill="none" stroke="#2f8f53" stroke-width="4.5"/><path d="M40 28l-10-12m10 12l0-16m0 16l10-12m-10 12l-13-4m13 4l13-4" stroke="#58c25c" stroke-width="3.5"/><path d="M22 32l-7-9m7 9l2-11m34 11l7-9m-7 9l-2-11" stroke="#48b051" stroke-width="3"/>`),
 lotus:hSvg(`<ellipse cx="40" cy="54" rx="28" ry="12" fill="#46bd6e"/><path d="M40 54l16-6" stroke="#2a8c4e" stroke-width="2.5"/><path d="M40 52Q20 46 18 32Q30 34 40 52ZM40 52Q60 46 62 32Q50 34 40 52Z" fill="#ff9cc2"/><path d="M40 52Q26 36 30 22Q40 30 40 52ZM40 52Q54 36 50 22Q40 30 40 52Z" fill="#ffb8d4"/><path d="M40 52Q32 30 40 16Q48 30 40 52Z" fill="#ff80b2"/><circle cx="40" cy="46" r="4" fill="#ffdb58" stroke="none"/>`),
 sunflower:hSvg(`<path d="M40 68V34" stroke="#2f8f53" stroke-width="5"/><path d="M40 52Q22 50 22 40Q32 42 40 52ZM40 54Q58 52 58 42Q48 44 40 54Z" fill="#58c25c"/><g fill="#ffdb58">${Array.from({length:10},(_,i)=>`<ellipse cx="40" cy="14" rx="5.5" ry="10" transform="rotate(${i*36} 40 28)"/>`).join('')}</g><circle cx="40" cy="28" r="11" fill="#7a4420"/>`),
 'tomato-plant':hSvg(`<path d="M40 68V28M40 54L24 44M40 46L56 38" stroke="#2f8f53" stroke-width="4.5"/><path d="M22 40Q14 26 28 24Q34 36 22 40ZM58 34Q66 20 52 18Q46 30 58 34ZM40 24Q32 10 48 12Q48 24 40 24Z" fill="#4fbf5a"/><circle cx="28" cy="48" r="9" fill="#f04a38"/><circle cx="52" cy="48" r="9" fill="#f04a38"/><circle cx="40" cy="34" r="8" fill="#ff614d"/>`),
 clover:hSvg(`<path d="M40 68V40" stroke="#2f8f53" stroke-width="4"/><circle cx="29" cy="34" r="11" fill="#58c963"/><circle cx="51" cy="34" r="11" fill="#58c963"/><circle cx="40" cy="22" r="11" fill="#72de6d"/><circle cx="40" cy="42" r="8" fill="#47b355" stroke="none"/><path d="M31 32l9 8 9-8M40 24v16" stroke="#2f8f53" stroke-width="2" fill="none"/>`),
 'palm-tree':hSvg(`<path d="M36 68Q34 44 42 24L49 26Q41 46 44 68Z" fill="#c78247"/><path d="M36 56l7-2M37 44l7-2M40 34l6 1" stroke="#7d4f2c" stroke-width="2.5"/><path d="M44 25Q22 10 12 28Q28 22 44 25ZM44 25Q18 28 18 46Q32 34 44 25ZM44 25Q64 8 72 28Q56 22 44 25ZM44 25Q68 28 66 46Q52 34 44 25ZM44 25Q42 4 28 10Q38 18 44 25ZM44 25Q48 4 62 10Q52 18 44 25Z" fill="#3eb56d"/><circle cx="40" cy="28" r="4" fill="#d9932c"/><circle cx="48" cy="28" r="4" fill="#b87320"/>`),
 'mango-tree':hSvg(`<rect x="34" y="42" width="12" height="26" rx="4" fill="#9c6238"/><circle cx="40" cy="26" r="19" fill="#4ec263"/><circle cx="24" cy="34" r="13" fill="#3ca856"/><circle cx="56" cy="34" r="13" fill="#3ca856"/><ellipse cx="32" cy="30" rx="5" ry="6.5" fill="#ffb82e" stroke-width="2.2"/><ellipse cx="49" cy="24" rx="5" ry="6.5" fill="#ff942e" stroke-width="2.2"/><ellipse cx="44" cy="38" rx="4.5" ry="6" fill="#ffdb4d" stroke-width="2.2"/>`),
 'cotton-plant':hSvg(`<path d="M40 68V30M40 50L22 38M40 46L58 34" stroke="#5f7a3e" stroke-width="4"/><path d="M22 42l-7-4 5 8ZM58 38l7-4-5 8Z" fill="#6ca346"/><g fill="#fffdf7"><circle cx="40" cy="24" r="10"/><circle cx="24" cy="34" r="9"/><circle cx="56" cy="30" r="9"/><circle cx="34" cy="28" r="6" stroke="none"/><circle cx="46" cy="28" r="6" stroke="none"/></g>`),
 wheat:hSvg(`<path d="M26 68Q24 44 20 20M40 68V14M54 68Q56 44 60 20" fill="none" stroke="#c99326" stroke-width="3.5"/><g fill="#ffdb58" stroke-width="2">${[20,30,40].map(y=>`<ellipse cx="35" cy="${y}" rx="6" ry="3.5" transform="rotate(-30 35 ${y})"/><ellipse cx="45" cy="${y}" rx="6" ry="3.5" transform="rotate(30 45 ${y})"/>`).join('')}<ellipse cx="20" cy="26" rx="5" ry="3" transform="rotate(-35 20 26)"/><ellipse cx="60" cy="26" rx="5" ry="3" transform="rotate(35 60 26)"/></g>`),

 // ---- 12 garden animals
 chicken:hSvg(`<path d="M32 58v10M46 58v10" stroke="#e8941c" stroke-width="4"/><ellipse cx="40" cy="46" rx="20" ry="15" fill="#fffdf4"/><circle cx="27" cy="30" r="11" fill="#fffdf4"/><path d="M21 20q3-8 7-3q4-8 8-1" fill="#f04a38" stroke-width="2.5"/><polygon points="16,30 8,34 17,37" fill="#ffae2e"/><circle cx="24" cy="28" r="2.2" fill="${hInk}" stroke="none"/><path d="M38 42q10 2 10 10q-10 2-14-4Z" fill="#ede4cc" stroke-width="2.5"/><path d="M58 42l8-6-2 12Z" fill="#fffdf4"/>`),
 duck:hSvg(`<path d="M12 58q14-6 28 0t28 0" fill="none" stroke="#62d0f7" stroke-width="4"/><ellipse cx="42" cy="48" rx="22" ry="13" fill="#fffdf4"/><circle cx="26" cy="28" r="11" fill="#52b86d"/><path d="M16 30L6 34l10 4Z" fill="#ffae2e"/><circle cx="24" cy="26" r="2.2" fill="${hInk}" stroke="none"/><path d="M38 45q12-2 16 7q-12 4-18-2Z" fill="#d9d1b8" stroke-width="2.5"/>`),
 pigeon:hSvg(`<path d="M34 58v9M46 58v9" stroke="#e06f66" stroke-width="3.5"/><path d="M22 48q6-20 26-14l18 14-20 12Q26 60 22 48Z" fill="#aebcc9"/><circle cx="28" cy="28" r="10" fill="#8ea1b5"/><path d="M22 36q6 4 12 0" fill="#58bd8a" stroke="none"/><polygon points="19,28 11,31 19,33" fill="#465263"/><circle cx="26" cy="26" r="2" fill="${hInk}" stroke="none"/><path d="M34 44q14-4 18 6l-18 4Z" fill="#7c8f9f" stroke-width="2.5"/>`),
 rabbit:hSvg(`<ellipse cx="32" cy="18" rx="5.5" ry="13" fill="#f7ede2"/><ellipse cx="46" cy="18" rx="5.5" ry="13" fill="#f7ede2"/><ellipse cx="32" cy="19" rx="2.5" ry="8" fill="#ffb8c6" stroke="none"/><ellipse cx="46" cy="19" rx="2.5" ry="8" fill="#ffb8c6" stroke="none"/><ellipse cx="42" cy="52" rx="20" ry="14" fill="#f7ede2"/><circle cx="38" cy="36" r="13" fill="#f7ede2"/><circle cx="62" cy="52" r="6" fill="#fffdf7"/><circle cx="33" cy="34" r="2.2" fill="${hInk}" stroke="none"/><circle cx="28" cy="39" r="2.2" fill="#ff8fa8" stroke="none"/><ellipse cx="34" cy="64" rx="9" ry="4" fill="#f7ede2"/>`),
 cat:hSvg(`<path d="M58 54q14-6 10-20" fill="none" stroke="#f5a65b" stroke-width="6"/><rect x="26" y="42" width="32" height="22" rx="10" fill="#f5a65b"/><rect x="28" y="58" width="7" height="10" rx="3" fill="#f5a65b"/><rect x="49" y="58" width="7" height="10" rx="3" fill="#f5a65b"/><polygon points="20,28 24,12 34,24" fill="#f5a65b"/><polygon points="34,24 44,12 46,28" fill="#f5a65b"/><circle cx="33" cy="32" r="13" fill="#f5a65b"/><circle cx="28" cy="30" r="2.2" fill="${hInk}" stroke="none"/><circle cx="38" cy="30" r="2.2" fill="${hInk}" stroke="none"/><path d="M31 36l2 2 2-2" fill="none" stroke-width="2"/><path d="M16 33h8m-8 4h8m24-4h8m-8 4h8" stroke-width="1.8"/>`),
 goat:hSvg(`<path d="M26 52v15M35 52v15M51 52v15M58 52v15" stroke="${hInk}" stroke-width="4.5"/><rect x="24" y="36" width="36" height="20" rx="9" fill="#f2ead9"/><path d="M26 24q-6-10 2-12M32 22q0-10 8-10" fill="none" stroke="#857564" stroke-width="4"/><circle cx="24" cy="30" r="11" fill="#f2ead9"/><path d="M16 38l4 8" stroke="#cfc1a9" stroke-width="4"/><circle cx="20" cy="29" r="2.2" fill="${hInk}" stroke="none"/><path d="M60 39l6-4" stroke="#f2ead9" stroke-width="4"/>`),
 donkey:hSvg(`<path d="M26 52v16M34 52v16M50 52v16M58 52v16" stroke="#64707d" stroke-width="5"/><rect x="22" y="34" width="40" height="22" rx="10" fill="#99a5b0"/><rect x="18" y="20" width="14" height="24" rx="7" fill="#99a5b0" transform="rotate(-18 25 32)"/><ellipse cx="22" cy="14" rx="4" ry="10" fill="#99a5b0" transform="rotate(-15 22 14)"/><ellipse cx="29" cy="13" rx="4" ry="10" fill="#99a5b0" transform="rotate(8 29 13)"/><ellipse cx="14" cy="34" rx="6" ry="5" fill="#d9dfe6"/><circle cx="21" cy="26" r="2" fill="${hInk}" stroke="none"/><path d="M62 40l8 12" stroke="#535d69" stroke-width="3.5"/>`),
 turtle:hSvg(`<rect x="22" y="54" width="10" height="10" rx="4" fill="#5aa864"/><rect x="48" y="54" width="10" height="10" rx="4" fill="#5aa864"/><circle cx="18" cy="46" r="9" fill="#63b86e"/><circle cx="15" cy="44" r="2" fill="${hInk}" stroke="none"/><path d="M24 54Q24 24 44 24T64 54Z" fill="#46854d"/><path d="M34 40h20M44 25v29M28 48l16-8 16 8" fill="none" stroke="#ffdb58" stroke-width="2.5"/>`),
 camel:hSvg(`<path d="M26 50v18M34 50v18M52 50v18M60 50v18" stroke="#c98e46" stroke-width="4.5"/><path d="M22 44q6-14 14-4q10-20 20 0q8 4 8 12H22Z" fill="#e6b163"/><path d="M24 46Q14 44 14 26L14 20" fill="none" stroke="#e6b163" stroke-width="11"/><ellipse cx="16" cy="20" rx="10" ry="6.5" fill="#e6b163"/><circle cx="14" cy="19" r="2" fill="${hInk}" stroke="none"/><path d="M64 46l5 9" stroke="#b57a34" stroke-width="3"/>`),
 ibis:hSvg(`<path d="M36 52v16M46 52v16" stroke="#303845" stroke-width="3.5"/><ellipse cx="42" cy="44" rx="17" ry="11" fill="#fffdf7"/><path d="M53 38q10 2 10 12q-10 2-14-4Z" fill="#2d3542"/><path d="M32 42Q24 34 26 22" fill="none" stroke="#fffdf7" stroke-width="9"/><circle cx="26" cy="20" r="8" fill="#2d3542"/><path d="M18 20Q6 24 4 36" fill="none" stroke="#2d3542" stroke-width="4"/>`),
 buffalo:hSvg(`<path d="M24 52v16M33 52v16M51 52v16M60 52v16" stroke="#383f4a" stroke-width="5.5"/><rect x="20" y="30" width="44" height="26" rx="12" fill="#4f5966"/><path d="M14 24q-8-10 2-12M30 24q8-10-2-12" fill="none" stroke="#cfc6b4" stroke-width="4.5"/><circle cx="22" cy="30" r="11" fill="#3f4854"/><circle cx="18" cy="29" r="2" fill="#fffdf7" stroke="none"/><path d="M64 38l6 10" stroke="#383f4a" stroke-width="3.5"/>`),
 horse:hSvg(`<path d="M26 52v16M35 52v16M51 52v16M60 52v16" stroke="#6b4024" stroke-width="4.5"/><rect x="22" y="34" width="42" height="22" rx="10" fill="#a86234"/><path d="M26 36Q16 26 20 14l12 8Z" fill="#a86234"/><path d="M24 14l6 14" stroke="#4a2b17" stroke-width="6"/><ellipse cx="16" cy="18" rx="9" ry="5.5" fill="#a86234" transform="rotate(-24 16 18)"/><circle cx="19" cy="15" r="2" fill="${hInk}" stroke="none"/><path d="M64 38q8 4 6 20" fill="none" stroke="#4a2b17" stroke-width="5"/>`),

 // ---- 7 pitch items
 'match-ball':hSvg(`<circle cx="40" cy="40" r="26" fill="#fffdf7"/><polygon points="40,26 51,34 47,47 33,47 29,34" fill="${hInk}" stroke-width="2"/><path d="M40 26V14M51 34l11-4M47 47l8 10M33 47l-8 10M29 34l-11-4" stroke-width="2.5"/>`),
 'boots-shelf':hSvg(`<rect x="10" y="36" width="60" height="9" rx="3" fill="#c78247"/><rect x="10" y="60" width="60" height="9" rx="3" fill="#c78247"/><path d="M18 36V22h9v8l11 3v3ZM46 36V22h9v8l11 3v3Z" fill="#ff6b4a"/><path d="M18 60V46h9v8l11 3v3ZM46 60V46h9v8l11 3v3Z" fill="#46b6ff"/>`),
 'corner-flag':hSvg(`<rect x="24" y="12" width="6" height="58" rx="2" fill="#ffdb58"/><polygon points="30,14 64,22 30,34" fill="#ff5a45"/><ellipse cx="27" cy="68" rx="14" ry="5" fill="#58ba4a"/>`),
 scoreboard:hSvg(`<rect x="8" y="16" width="64" height="44" rx="8" fill="#1b3252"/><rect x="16" y="24" width="20" height="24" rx="4" fill="#0d1b30"/><rect x="44" y="24" width="20" height="24" rx="4" fill="#0d1b30"/><text x="26" y="42" text-anchor="middle" fill="#ffdb58" font-size="18" font-weight="800" stroke="none">2</text><text x="54" y="42" text-anchor="middle" fill="#79e2c1" font-size="18" font-weight="800" stroke="none">1</text><path d="M22 60v10M58 60v10" stroke-width="4"/>`),
 'locker-bench':hSvg(`<ellipse cx="40" cy="65" rx="33" ry="6" fill="#172e4d" opacity=".13" stroke="none"/><path d="M19 39l-4 23h8l5-23m29 0l3 23h8l-5-23" fill="#677e8e"/><path d="M21 55h42" stroke="#455d71" stroke-width="4"/><path d="M12 32l8-10h48l-8 10Z" fill="#e5ad68"/><path d="M12 32h48v11H12Z" fill="#a86a37"/><path d="M60 32l8-10v11l-8 10Z" fill="#855328"/><path d="M16 28h47M20 25h46" stroke="#b87b42" stroke-width="1.8"/><path d="M17 36h38" stroke="#d89a56" stroke-width="1.8"/>`),
 'trophy-cabinet':hSvg(`<rect x="12" y="12" width="56" height="58" rx="6" fill="#c78247"/><rect x="18" y="18" width="44" height="46" rx="4" fill="#e6f5ff"/><path d="M18 42h44" stroke-width="3"/><path d="M30 22h20v6q0 9-10 9t-10-9ZM40 37v4M34 41h12" fill="#ffdb58" stroke-width="2.2"/><path d="M26 48h10v7q0 5-5 5t-5-5ZM46 48h10v7q0 5-5 5t-5-5Z" fill="#ffcf40" stroke-width="2"/>`),
 'tactics-board':hSvg(`<rect x="10" y="14" width="60" height="48" rx="6" fill="#46a868"/><rect x="16" y="20" width="48" height="36" fill="none" stroke="#fffdf7" stroke-width="2"/><circle cx="40" cy="38" r="8" fill="none" stroke="#fffdf7" stroke-width="2"/><circle cx="28" cy="30" r="4" fill="#ff6b4a" stroke-width="2"/><circle cx="52" cy="46" r="4" fill="#ffdb58" stroke-width="2"/><path d="M31 32l16 11" stroke="#fffdf7" stroke-width="2" stroke-dasharray="4 3"/><path d="M26 62l-4 10M54 62l4 10" stroke-width="4"/>`),

 // ---- 6 museum items
 'clay-pot':hSvg(`<path d="M28 16h24v8l-4 4q18 12 10 34q-4 8-18 8t-18-8q-8-22 10-34l-4-4Z" fill="#cf7648"/><path d="M20 44h40M23 52l8-4 9 4 9-4 8 4" fill="none" stroke="#fff0d4" stroke-width="2.5"/>`),
 'papyrus-scroll':hSvg(`<rect x="18" y="16" width="44" height="48" rx="4" fill="#f5dfb0"/><rect x="12" y="12" width="56" height="10" rx="5" fill="#d9a85c"/><rect x="12" y="58" width="56" height="10" rx="5" fill="#d9a85c"/><path d="M26 32h28M26 40h22M26 48h26" stroke="#855b2a" stroke-width="2.5"/>`),
 'stone-tools':hSvg(`<path d="M20 62l22-30" stroke="#946036" stroke-width="6"/><polygon points="34,18 58,24 46,40 32,32" fill="#9aa6b2"/><polygon points="18,44 36,34 32,54" fill="#c5ced6"/>`),
 'model-boat':hSvg(`<path d="M12 46h56l-10 18H22Z" fill="#c98448"/><path d="M40 46V16" stroke-width="4"/><path d="M40 18Q64 26 54 42H40Z" fill="#fffdf4"/><path d="M10 66q10-6 20 0t20 0 20 0" fill="none" stroke="#4db7ec" stroke-width="4"/>`),
 'model-pyramid':hSvg(`<rect x="10" y="60" width="60" height="10" rx="4" fill="#d9b372"/><polygon points="40,12 14,60 40,60" fill="#ffdb70"/><polygon points="40,12 40,60 66,60" fill="#e0a938"/><path d="M28 34h12m0 12h18m-36 0h18" stroke="#b58322" stroke-width="2"/>`),
 'lighthouse-model':hSvg(`<rect x="18" y="60" width="44" height="10" rx="3" fill="#c5ced6"/><polygon points="28,26 52,26 56,60 24,60" fill="#f4ead3"/><rect x="30" y="14" width="20" height="14" rx="3" fill="#ffe678"/><polygon points="26,16 40,6 54,16" fill="#ff6b4a"/><path d="M14 20l10 2M66 20l-10 2" stroke="#ffdb58" stroke-width="3.5"/>`),

 // ---- 6 cafe items
 'juice-stand':hSvg(`<rect x="14" y="42" width="52" height="26" rx="4" fill="#ffcb65"/><path d="M10 24h60l-4-12H14Z" fill="#ff7452"/><path d="M22 24v18M58 24v18" stroke-width="3.5"/><rect x="30" y="30" width="12" height="14" rx="2" fill="#ffa82e"/><circle cx="50" cy="37" r="6" fill="#ffdb58"/>`),
 'menu-board':hSvg(`<rect x="16" y="10" width="48" height="60" rx="6" fill="#c78247"/><rect x="22" y="16" width="36" height="48" rx="3" fill="#233b59"/><path d="M28 26h24M28 36h18M28 46h22M28 56h14" stroke="#ffdb58" stroke-width="3"/>`),
 'table-and-chairs':hSvg(`<rect x="22" y="30" width="36" height="8" rx="3" fill="#f4a853"/><path d="M36 38v28M44 38v28" stroke-width="3.5"/><path d="M10 38v28M10 50h10v16M70 38v28M70 50H60v16" fill="none" stroke="#cf7648" stroke-width="4.5"/>`),
 'bread-oven':hSvg(`<rect x="12" y="18" width="56" height="50" rx="10" fill="#cf7648"/><path d="M24 68V44a16 16 0 0 1 32 0v24Z" fill="#30262b"/><path d="M32 64q4-16 8-6q4-10 8 6Z" fill="#ff9638" stroke="none"/><ellipse cx="40" cy="60" rx="9" ry="5" fill="#f2c47d"/>`),
 'neon-sign':hSvg(`<rect x="8" y="20" width="64" height="36" rx="10" fill="#172e4d"/><rect x="14" y="26" width="52" height="24" rx="6" fill="none" stroke="#79f2d8" stroke-width="3.5"/><path d="M24 38h12m6 0h14" stroke="#ff86d8" stroke-width="4"/><circle cx="40" cy="56" r="4" fill="#c5ced6"/>`),
 'delivery-bike':hSvg(`<circle cx="20" cy="56" r="12" fill="none" stroke-width="4"/><circle cx="60" cy="56" r="12" fill="none" stroke-width="4"/><path d="M20 56l14-20h20l6 20M34 36l-4-12h-8" fill="none" stroke="#ff6b4a" stroke-width="4"/><rect x="12" y="28" width="18" height="16" rx="3" fill="#ffdb58"/>`),

 // ---- 6 clinic items
 'first-aid-box':hSvg(`<rect x="10" y="22" width="60" height="44" rx="8" fill="#fffdf7"/><path d="M30 22v-6q0-4 4-4h12q4 0 4 4v6" fill="none" stroke-width="4"/><path d="M40 32v24M28 44h24" stroke="#e84b3c" stroke-width="8"/>`),
 'weighing-scale':hSvg(`<rect x="14" y="18" width="52" height="48" rx="10" fill="#8ad8ec"/><circle cx="40" cy="34" r="11" fill="#fffdf7"/><path d="M40 34l5-6" stroke="#e84b3c" stroke-width="3"/><rect x="22" y="50" width="12" height="10" rx="3" fill="#469ab8"/><rect x="46" y="50" width="12" height="10" rx="3" fill="#469ab8"/>`),
 'skeleton-model':hSvg(`<circle cx="40" cy="20" r="11" fill="#fffdf7"/><circle cx="36" cy="19" r="2" fill="${hInk}" stroke="none"/><circle cx="44" cy="19" r="2" fill="${hInk}" stroke="none"/><path d="M40 31v22M26 38h28M28 45h24M32 52h16M40 53l-10 15M40 53l10 15" stroke="#fffdf7" stroke-width="5"/><path d="M40 31v22M26 38h28M28 45h24M32 52h16M40 53l-10 15M40 53l10 15" stroke="${hInk}" stroke-width="2"/>`),
 'water-cooler':hSvg(`<rect x="24" y="34" width="32" height="36" rx="5" fill="#fffdf7"/><rect x="26" y="10" width="28" height="26" rx="8" fill="#62d0f7"/><path d="M32 18h10" stroke="#e0f8ff" stroke-width="3"/><circle cx="34" cy="46" r="3" fill="#46b6ff" stroke="none"/><circle cx="46" cy="46" r="3" fill="#ff6b4a" stroke="none"/>`),
 'x-ray-screen':hSvg(`<rect x="10" y="14" width="60" height="44" rx="6" fill="#172e4d"/><rect x="16" y="20" width="48" height="32" rx="3" fill="#1b4965"/><path d="M40 24v24M30 30h20M31 36h18M33 42h14" stroke="#a6f0ff" stroke-width="3.5"/><path d="M28 58l-4 10M52 58l4 10" stroke-width="4"/>`),
 'exercise-bike':hSvg(`<circle cx="24" cy="54" r="13" fill="#e6f5ff"/><path d="M24 54l16-20 14 20M40 34l8-14h10M30 30h-10" fill="none" stroke="#ff6b4a" stroke-width="4"/><rect x="14" y="64" width="52" height="6" rx="3" fill="#5c6c82"/>`),

 // ---- 9 wear items
 'red-kit':hSvg(`<path d="M22 14L40 22 58 14 70 28 58 38 54 32V66H26V32L22 38 10 28Z" fill="#e34545"/><path d="M32 18q8 9 16 0" fill="none" stroke="#fffdf7" stroke-width="4"/><text x="40" y="53" text-anchor="middle" fill="#fffdf7" font-size="18" font-weight="800" stroke="none">10</text>`),
 'blue-kit':hSvg(`<path d="M22 14L40 22 58 14 70 28 58 38 54 32V66H26V32L22 38 10 28Z" fill="#2d76d6"/><path d="M32 18q8 9 16 0" fill="none" stroke="#ffdb58" stroke-width="4"/><text x="40" y="53" text-anchor="middle" fill="#ffdb58" font-size="18" font-weight="800" stroke="none">9</text>`),
 'goalkeeper-kit':hSvg(`<path d="M22 14L40 22 58 14 70 28 58 38 54 32V66H26V32L22 38 10 28Z" fill="#32c77f"/><path d="M26 42h28M26 52h28" stroke="#188753" stroke-width="4"/><text x="40" y="38" text-anchor="middle" fill="#fffdf7" font-size="15" font-weight="800" stroke="none">1</text>`),
 'doctor-coat':hSvg(`<path d="M22 14L40 22 58 14 70 28 58 38 54 32V68H26V32L22 38 10 28Z" fill="#fffdf7"/><path d="M40 24v44" stroke-width="2.5"/><path d="M48 36h6m-3-3v6" stroke="#e84b3c" stroke-width="3"/><path d="M31 20q0 16 9 16t9-16" fill="none" stroke="#469ab8" stroke-width="3"/>`),
 'chef-hat':hSvg(`<rect x="20" y="48" width="40" height="16" rx="4" fill="#fffdf7"/><path d="M20 48q-12-8-6-22q12-8 18 0q8-12 16 0q10-8 18 0q6 14-6 22Z" fill="#fffdf7"/>`),
 'explorer-hat':hSvg(`<ellipse cx="40" cy="48" rx="32" ry="11" fill="#c9934f"/><path d="M20 46q0-24 20-24t20 24Z" fill="#e0aa63"/><path d="M20 40h40" stroke="#7a4c26" stroke-width="5"/>`),
 'golden-boots':hSvg(`<path d="M12 24h16v22l26 8q14 4 12 14H12Z" fill="#ffdb58"/><path d="M12 56h54" stroke="#d49412" stroke-width="4"/><circle cx="22" cy="66" r="3" fill="${hInk}" stroke="none"/><circle cx="40" cy="66" r="3" fill="${hInk}" stroke="none"/><circle cx="58" cy="66" r="3" fill="${hInk}" stroke="none"/>`),
 'captain-armband':hSvg(`<rect x="14" y="24" width="52" height="32" rx="8" fill="#ffdb58"/><rect x="14" y="34" width="52" height="12" fill="#e34545" stroke="none"/><text x="40" y="48" text-anchor="middle" fill="#172e4d" font-size="24" font-weight="900" stroke="none">C</text>`),
 'space-helmet':hSvg(`<circle cx="40" cy="38" r="28" fill="#eef4fa"/><rect x="20" y="24" width="40" height="26" rx="13" fill="#4aa8e0"/><path d="M26 30q8-5 14 0" fill="none" stroke="#d4f3ff" stroke-width="3.5"/><rect x="22" y="60" width="36" height="9" rx="4" fill="#c5ced6"/>`)
}

function houseAvatar(wear={},size=96){
 const kit=wear.kit||'default',hat=wear.hat||'',boots=wear.boots||'',band=wear.band||''
 const kc={default:'#ff865f','red-kit':'#e34545','blue-kit':'#2d76d6','goalkeeper-kit':'#32c77f','doctor-coat':'#fffdf7'}[kit]||'#ff865f'
 const num={'red-kit':'10','blue-kit':'9','goalkeeper-kit':'1'}[kit]||''
 const bc=boots==='golden-boots'?'#ffdb58':'#fffdf4'
 const hatSvg=hat==='chef-hat'?`<rect x="34" y="18" width="32" height="12" rx="3" fill="#fffdf7"/><path d="M34 18q-10-6-4-15q10-6 14 0q6-7 12 0q10-6 14 0q6 9-4 15Z" fill="#fffdf7"/>`
  :hat==='explorer-hat'?`<ellipse cx="50" cy="24" rx="28" ry="8" fill="#c9934f"/><path d="M34 23q0-16 16-16t16 16Z" fill="#e0aa63"/><path d="M34 19h32" stroke="#7a4c26" stroke-width="4"/>`
  :hat==='space-helmet'?`<circle cx="50" cy="40" r="25" fill="#eef4fa" fill-opacity=".35"/><rect x="31" y="29" width="38" height="22" rx="11" fill="#4aa8e0" fill-opacity=".32"/><path d="M36 33q7-4 12 0" fill="none" stroke="#fff" stroke-width="3"/>`:''
 const bandSvg=band==='captain-armband'?`<rect x="17" y="70" width="12" height="9" rx="2" fill="#ffdb58" stroke-width="2"/><text x="23" y="78" text-anchor="middle" fill="#e34545" font-size="8" font-weight="900" stroke="none">C</text>`:''
 const doctorCross=kit==='doctor-coat'?`<path d="M50 61v32" stroke-width="2.5"/><path d="M57 73h6m-3-3v6" stroke="#e84b3c" stroke-width="2.5"/>`:''
 return hSvg(`<rect x="34" y="88" width="13" height="22" rx="5" fill="#325078"/><rect x="53" y="88" width="13" height="22" rx="5" fill="#325078"/>
 <rect x="29" y="106" width="19" height="10" rx="5" fill="${bc}"/><rect x="52" y="106" width="19" height="10" rx="5" fill="${bc}"/>
 <rect x="19" y="61" width="12" height="28" rx="6" fill="#f0b07a"/><rect x="69" y="61" width="12" height="28" rx="6" fill="#f0b07a"/>${bandSvg}
 <rect x="29" y="58" width="42" height="36" rx="12" fill="${kc}"/>${doctorCross}${num?`<text x="50" y="83" text-anchor="middle" fill="${kit==='blue-kit'?'#ffdb58':'#fffdf7'}" font-size="18" font-weight="800" stroke="none">${num}</text>`:''}
 <circle cx="50" cy="40" r="21" fill="#f0b07a"/>
 <path d="M29 36q0-20 21-19t21 19q-12-9-22-4q-10-4-20 4Z" fill="#422923"/>
 <circle cx="43" cy="40" r="2.6" fill="${hInk}" stroke="none"/><circle cx="57" cy="40" r="2.6" fill="${hInk}" stroke="none"/>
 <path d="M44 49q6 5 12 0" fill="none" stroke-width="2.8"/>${hatSvg}`,'0 0 100 120','hAvatar').replace('>',` width="${size}" height="${Math.round(size*1.2)}">`)
}

function houseRoomBackdrop(room){
 const p={
  pitch:`<rect width="560" height="250" fill="#dff5e6" stroke="none"/><rect y="180" width="560" height="70" fill="#58ba4a" stroke="none"/><path d="M0 180h560" stroke-width="3"/><path d="M120 180l-50 70M280 180v70M440 180l50 70" stroke="#fffdf7" stroke-width="4" opacity=".6"/><rect x="38" y="34" width="120" height="84" rx="10" fill="#a8e7fa"/><path d="M98 34v84M38 76h120" stroke-width="2.5"/><rect x="402" y="34" width="120" height="84" rx="10" fill="#a8e7fa"/><path d="M462 34v84M402 76h120" stroke-width="2.5"/><path d="M210 180V108h140v72" fill="#e8fff0" stroke="#172e4d" stroke-width="3"/>`,
  museum:`<rect width="560" height="250" fill="#f7e9cb" stroke="none"/><rect y="180" width="560" height="70" fill="#d9a85c" stroke="none"/><path d="M0 180h560" stroke-width="3"/><rect x="46" y="42" width="38" height="138" rx="4" fill="#ead8b2"/><rect x="476" y="42" width="38" height="138" rx="4" fill="#ead8b2"/><path d="M196 180V94a84 84 0 0 1 168 0v86Z" fill="#e8cfa0" stroke-width="3"/><circle cx="280" cy="40" r="14" fill="#ffdb58" stroke-width="2.5"/>`,
  cafe:`<rect width="560" height="250" fill="#fff1d6" stroke="none"/><rect y="180" width="560" height="70" fill="#c98e54" stroke="none"/><path d="M0 180h560" stroke-width="3"/><path d="M0 0h560v40q-35 20-70 0t-70 0-70 0-70 0-70 0-70 0-70 0-70 0Z" fill="#ff7452" stroke-width="3"/><rect x="74" y="76" width="120" height="74" rx="8" fill="#a8e7fa"/><rect x="366" y="76" width="120" height="74" rx="8" fill="#a8e7fa"/>`,
  clinic:`<rect width="560" height="250" fill="#e6f7fb" stroke="none"/><rect y="180" width="560" height="70" fill="#b4dce8" stroke="none"/><path d="M0 180h560" stroke-width="3"/><circle cx="280" cy="70" r="30" fill="#fffdf7"/><path d="M280 54v32M264 70h32" stroke="#e84b3c" stroke-width="10"/><rect x="46" y="54" width="90" height="72" rx="8" fill="#fffdf7"/><rect x="424" y="54" width="90" height="72" rx="8" fill="#fffdf7"/>`
 }
 return hSvg(p[room]||p.pitch,'0 0 560 250','hRoomBg')
}

function houseClubhouseScene({wear={},readyCount=0,gardenCount=0,roomCounts={}}){
 const shine=readyCount>0?`<g class="hShine" transform="translate(500 58)"><circle r="24" fill="#ffdb58"/><path d="M0-13l4 8 9 1-6 6 2 9-9-5-9 5 2-9-6-6 9-1Z" fill="#fffdf4" stroke-width="2"/></g><text x="500" y="99" text-anchor="middle" fill="${hInk}" font-size="14" font-weight="800" stroke="none">${readyCount} ready!</text>`:''
 const door=(x,id,label,color,cnt)=>`<g class="hDoor" data-go="${id}" role="button" tabindex="0" aria-label="${label}" transform="translate(${x} 138)">`+
  `<rect x="-46" y="-4" width="92" height="74" rx="10" fill="${color}"/>`+
  `<rect x="-32" y="10" width="64" height="58" rx="18" fill="#fffdf7"/>`+
  `<circle cx="18" cy="40" r="3.8" fill="#ffdb58" stroke-width="2"/>`+
  `<rect x="-44" y="72" width="88" height="22" rx="11" fill="${hInk}" stroke="none"/>`+
  `<text x="0" y="88" text-anchor="middle" fill="#fffdf7" font-size="12.5" font-weight="700" stroke="none">${label}</text>`+
  (cnt?`<circle cx="34" cy="-6" r="12" fill="#ffdb58" stroke-width="2.5"/><text x="34" y="-2" text-anchor="middle" fill="${hInk}" font-size="12" font-weight="800" stroke="none">${cnt}</text>`:'')+`</g>`
 const av=houseAvatar(wear,74).replace('<svg','<g transform="translate(263 144) scale(.74)"><svg').replace('</svg>','</svg></g>')
 return hSvg(`
  <rect width="600" height="318" fill="#82dcf5" stroke="none"/>
  <circle cx="88" cy="56" r="28" fill="#ffdb58" stroke="#f09b16" stroke-width="4"/>
  <g stroke="none" fill="#fffdf7" opacity=".92"><path d="M168 58q4-16 24-12 10-18 32-8 16 4 12 20Z"/><path d="M352 46q4-14 22-10 8-14 28-6 14 4 10 16Z"/></g>
  <ellipse cx="300" cy="242" rx="340" ry="86" fill="#7ad962"/>
  <rect x="64" y="96" width="472" height="114" rx="18" fill="#fff4db"/>
  <path d="M46 102L300 22l254 80Z" fill="#ff865f"/>
  <rect x="228" y="64" width="144" height="30" rx="15" fill="#172e4d" stroke="none"/>
  <text x="300" y="84" text-anchor="middle" fill="#ffdb58" font-size="15" font-weight="800" stroke="none">CLUBHOUSE</text>
  ${door(118,'pitch','Pitch','#58ba4a',roomCounts.pitch||0)}
  ${door(224,'museum','Museum','#e6b163',roomCounts.museum||0)}
  ${door(376,'cafe','Diner','#ff8a5b',roomCounts.cafe||0)}
  ${door(482,'clinic','Clinic','#62d0f7',roomCounts.clinic||0)}
  ${shine}
  <g class="hGardenGo" data-go="garden" role="button" tabindex="0" aria-label="Open Garden" transform="translate(300 264)">
   <polygon points="0,-32 162,0 0,36 -162,0" fill="#63cc55"/>
   <polygon points="-162,0 0,36 0,50 -162,14" fill="#a66c3e"/>
   <polygon points="0,36 162,0 162,14 0,50" fill="#8a562f"/>
   <ellipse cx="64" cy="-2" rx="32" ry="12" fill="#62d0f7"/>
   <g transform="translate(-74 -16)"><path d="M0 16V0" stroke="#c78247" stroke-width="5"/><circle cx="0" cy="-4" r="10" fill="#3eb56d"/></g>
   <rect x="-78" y="6" width="156" height="24" rx="12" fill="#172e4d" stroke="none"/>
   <text x="0" y="23" text-anchor="middle" fill="#fffdf7" font-size="13" font-weight="800" stroke="none">Garden · ${gardenCount} placed</text>
  </g>
  ${av}
 `,'0 0 600 318','hHero')
}
