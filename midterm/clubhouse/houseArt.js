// Clubhouse, garden, rooms, outfits, and all shop items in Nile City's style (thick navy lines #172e4d, warm flat colours).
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
 'golden-boots':'boots','captain-armband':'band',
 'lotus-jacket':'kit','pharaoh-headdress':'hat','trail-boots':'boots'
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
 'space-helmet':hSvg(`<circle cx="40" cy="38" r="28" fill="#eef4fa"/><rect x="20" y="24" width="40" height="26" rx="13" fill="#4aa8e0"/><path d="M26 30q8-5 14 0" fill="none" stroke="#d4f3ff" stroke-width="3.5"/><rect x="22" y="60" width="36" height="9" rx="4" fill="#c5ced6"/>`),

 // ---- 12 items of the second shop collection. The bases end near y 69, like the other room pieces.
 'table-football':hSvg(`<path d="M15 48v20M65 48v20" stroke-width="7"/><path d="M15 50v16M65 50v16" stroke="#c98448" stroke-width="3"/><path d="M14 18h52l8 24H6Z" fill="#8a4a24"/><path d="M19 22h42l6 17H13Z" fill="#35b45f"/><ellipse cx="40" cy="30" rx="6" ry="4" fill="none" stroke="#eaffdf" stroke-width="2"/><path d="M6 42h68v13H6Z" fill="#26437f"/><path d="M12 48h16M52 48h16" stroke="#ffdb58" stroke-width="3.5" stroke-dasharray=".1 5"/><path d="M25 14l-4 42M35 14l-2 42M45 14l2 42M55 14l4 42" stroke="#dfe9f2" stroke-width="2.6"/><g stroke-width="1.8"><path d="M21 22h6l-1 10h-6ZM42 25h6l1 10h-6Z" fill="#ff4b3e"/><path d="M32 25h6l-1 10h-6ZM53 22h6l1 10h-6Z" fill="#46b6ff"/><circle cx="24" cy="20" r="3" fill="#ffd9a8"/><circle cx="35" cy="23" r="3" fill="#ffd9a8"/><circle cx="45" cy="23" r="3" fill="#ffd9a8"/><circle cx="56" cy="20" r="3" fill="#ffd9a8"/></g><path d="M21 54v6M33 54v6M47 54v6M59 54v6" stroke-width="7"/><path d="M21 54v6M59 54v6M33 54v6M47 54v6" stroke="#ff9638" stroke-width="3.5"/>`),
 'framed-shirt':hSvg(`<rect x="11" y="6" width="58" height="63" rx="4" fill="#e6a92f"/><rect x="17" y="12" width="46" height="51" rx="2" fill="#174f47"/><path d="M15 10l5 5M65 10l-5 5M15 65l5-5M65 65l-5-5" stroke="#fff0b0" stroke-width="2.5"/><path d="M31 16l9 4 9-4 11 9-6 9-4-3v22H30V31l-4 3-6-9Z" fill="cornsilk" stroke-width="2.4"/><path d="M31 32h18v8H31Z" fill="#d8392f" stroke="none"/><path d="M33 17q7 8 14 0" fill="none" stroke="#d8392f" stroke-width="3.2"/><path d="M36 43h8l-5 9" fill="none" stroke-width="3"/><path d="M33 37q3-5 4-1t4-1 3 1 4-2" fill="none" stroke="#fff" stroke-width="1.8"/><rect x="29" y="56" width="22" height="6" rx="1.5" fill="#ffdb58" stroke-width="1.8"/>`),
 'winged-scarab':hSvg(`<path d="M27 69l5-9h16l5 9Z" fill="#e6a92f"/>${[0,1].map(i=>`<g transform="translate(${i*80}) scale(${1-i*2} 1)"><path d="M36 33Q18 31 3 11Q-1 34 9 47Q19 59 36 55Z" fill="#e84b3c"/><path d="M36 33Q19 31 6 17Q5 34 14 43Q23 52 36 51Z" fill="#35c2b5" stroke-width="2"/><path d="M36 33Q24 32 14 25Q15 34 21 39Q28 45 36 45Z" fill="#ffcf4d" stroke-width="2"/><path d="M6 37l12-8M11 46l12-10M20 53l8-13M29 56l3-14" stroke-width="2"/><path d="M34 36l-6-7 4-7M33 53l-7 4 1 5" fill="none" stroke-width="3.4"/></g>`).join('')}<ellipse cx="40" cy="45" rx="12" ry="15" fill="#2a5fd0"/><path d="M29 39q11 6 22 0M40 42v18" fill="none" stroke="#ffdb58" stroke-width="2.4"/><path d="M31 32q0-8 9-8t9 8q-9 5-18 0Z" fill="#1c3f94"/><path d="M33 47q0 6 3 9" fill="none" stroke="#a9d3ff" stroke-width="2.4"/><circle cx="40" cy="14" r="8.5" fill="#ff8a2b"/><path d="M36 11q2-3 5-3" fill="none" stroke="#ffe9a8" stroke-width="2.4"/>`),
 'senet-game':hSvg(`<path d="M14 25h52l9 22H5Z" fill="#8a4a24"/><path d="M17 28h46l6.5 16H10.500Z" fill="#fff0cc" stroke-width="2"/><path d="M40 39h27l2.4 5H40Z" fill="#35c2b5" stroke="none"/><path d="M14.5 33.500h51M12.5 39h55M21.6 28l-5.2 16M26.2 28l-4 16M30.8 28l-2.8 16M35.4 28l-1.6 16M40 28v16M44.6 28l1.6 16M49.2 28l2.8 16M53.8 28l4 16M58.4 28l5.2 16" stroke-width="1.5"/><path d="M5 47h70v19H5Z" fill="#c9793a"/><path d="M5 47h70" stroke="#ffdb58" stroke-width="2.5"/><rect x="36" y="51" width="33" height="11" rx="1.5" fill="#e8a45c" stroke-width="2.2"/><circle cx="52" cy="56.5" r="2.6" fill="#fff0cc" stroke-width="2"/><path d="M11 56l4-4 4 4-4 4ZM21 56l4-4 4 4-4 4Z" fill="#35c2b5" stroke-width="1.8"/><path d="M8 69v-3M72 69v-3" stroke-width="5"/><g stroke-width="2.2"><path d="M22 10l6 18H16Z" fill="#2a5fd0"/><path d="M39 7l6 18H33Z" fill="#2a5fd0"/><path d="M52 14h11l-3 6 3 8H52l3-8Z" fill="#fffdf4"/><path d="M27 24h11l-3 6 3 8H27l3-8Z" fill="#fffdf4"/></g>`),
 'koshary-cart':hSvg(`<path d="M12 38V20M68 38V20" stroke-width="5"/><path d="M8 22Q10 9 24 11Q30 2 40 2T56 11Q70 9 72 22Z" fill="#1f8f86"/><path d="M15 19Q18 14 26 15Q32 7 40 7T54 15Q62 14 65 19Z" fill="#ffdb58" stroke-width="2"/><path d="M40 9l2.3 3.5 4 .7-2.8 3 .5 4-4-1.7-4 1.7.5-4-2.8-3 4-.7Z" fill="#e84b3c" stroke-width="1.5"/><path d="M16 31q8-11 16 0Z" fill="#ffd84d"/><path d="M32 31q8-11 16 0Z" fill="#c98a4b"/><path d="M48 31q8-11 16 0Z" fill="#e2341f"/><path d="M36 28h.1M40 26h.1M44 28.500h.1" stroke="#ffe9b0" stroke-width="3"/><path d="M21 28l3-1M25 29l3-1" stroke="#c98200" stroke-width="2"/><path d="M15 31h17l-2 9H17ZM32 31h16l-2 9H34ZM48 31h17l-2 9H50Z" fill="#dfe6ee" stroke-width="2.4"/><path d="M4 39h66l6-4" fill="none" stroke-width="5"/><path d="M8 40h64v18H8Z" fill="#e2412f"/><path d="M12 49l7-6 7 6-7 6ZM33 49l7-6 7 6-7 6ZM54 49l7-6 7 6-7 6Z" fill="#ffdb58" stroke-width="2"/><circle cx="19" cy="49" r="2" fill="#1f8f86" stroke="none"/><circle cx="40" cy="49" r="2" fill="#1f8f86" stroke="none"/><circle cx="61" cy="49" r="2" fill="#1f8f86" stroke="none"/>${[21,59].map(x=>`<circle cx="${x}" cy="60" r="9.5" fill="#ffdb58"/><path d="M${x-8} 60h16M${x} 52v16M${x-5.5} 54.500l11 11M${x+5.5} 54.500l-11 11" stroke-width="1.8"/><circle cx="${x}" cy="60" r="3" fill="#e2412f" stroke-width="2"/>`).join('')}`),
 'jukebox':hSvg(`<path d="M13 69V33a27 27 0 0 1 54 0v36Z" fill="#8c2f39"/><path d="M19 65V33a21 21 0 0 1 42 0v32" fill="none" stroke-width="8"/><path d="M19 65V33a21 21 0 0 1 42 0v32" fill="none" stroke="#ff9a2e" stroke-width="4.5"/><path d="M19 48V33a21 21 0 0 1 42 0v15" fill="none" stroke="#5fe3c5" stroke-width="4.5"/><path d="M25.5 15.500a21 21 0 0 1 29 0" fill="none" stroke="#fff27a" stroke-width="4.5"/><path d="M25 40v-7a15 15 0 0 1 30 0v7Z" fill="#233b6b"/><circle cx="40" cy="31" r="10" fill="#14182a" stroke="#93a7cc" stroke-width="1.5"/><circle cx="40" cy="31" r="4" fill="#ff5a7a" stroke-width="1.5"/><path d="M53 21l-6 7" stroke="#eef4fa" stroke-width="2.6"/><path d="M34 26q2-2 4-2" fill="none" stroke="#fff" stroke-width="1.6"/><path d="M24 41h32v7H24Z" fill="#fff0cc" stroke-width="2.2"/><path d="M28 44.500h.1M33 44.500h.1M38 44.500h.1" stroke="#e2412f" stroke-width="4"/><path d="M43 44.500h.1M48 44.500h.1M53 44.500h.1" stroke="#1f8f86" stroke-width="4"/><path d="M26 51h28v14H26Z" fill="#ffcf4d" stroke-width="2.2"/><path d="M31 51v14M36 51v14M44 51v14M49 51v14" stroke="#8c5a12" stroke-width="2"/><path d="M40 53l4 5-4 5-4-5Z" fill="#e2412f" stroke-width="1.8"/><path d="M9 69h62" stroke-width="5"/>`),
 'microscope-bench':hSvg(`<path d="M12 56v13M68 56v13" stroke-width="7"/><path d="M12 56v11M68 56v11" stroke="#9fb4c8" stroke-width="3"/><path d="M5 50h70v8H5Z" fill="#38b6a4"/><path d="M12 50q0-6 7-6h22q7 0 7 6Z" fill="#33445f"/><path d="M33 13q18 6 14 22-2 9-12 10" fill="none" stroke-width="11"/><path d="M33 13q18 6 14 22-2 9-12 10" fill="none" stroke="#f4f8fc" stroke-width="5.5"/><path d="M13 36h24v5H13Z" fill="#33445f" stroke-width="2.4"/><path d="M18 34h12" stroke="#6ff0ff" stroke-width="3"/><g transform="rotate(18 28 20)"><rect x="22" y="9" width="13" height="19" rx="2.5" fill="#ffc83d"/><rect x="24" y="1" width="9" height="9" rx="2" fill="#33445f" stroke-width="2.4"/><path d="M25 28h7v5h-7Z" fill="#dfe6ee" stroke-width="2.4"/><path d="M26 13v10" stroke="#fff6cf" stroke-width="2.4"/></g><circle cx="46" cy="31" r="4.5" fill="#e84b3c" stroke-width="2.4"/><path d="M60 24v9l9 14q1 3-2 3H52q-3 0-2-3l6-10V24Z" fill="#e2f7ff"/><path d="M55 40h9.500l4.5 7q1 3-2 3H52q-3 0-2-3Z" fill="#b14ee0" stroke-width="2"/><path d="M53.5 23h9" stroke-width="4"/><circle cx="59" cy="44" r="1.8" fill="#f3d2ff" stroke="none"/><circle cx="63" cy="47" r="1.3" fill="#f3d2ff" stroke="none"/><circle cx="60" cy="15" r="2.5" fill="#d58bf5" stroke-width="1.6"/><circle cx="65" cy="8" r="3.3" fill="#d58bf5" stroke-width="1.6"/>`),
 // Each half turn: the far strand, then the rungs, then the near strand. The near one climbs to the right, as in real DNA.
 'dna-model':hSvg(`<path d="M40 2v62" stroke="#9fb4c8" stroke-width="3"/>${[0,1].map(i=>{const y=6+i*27,far=`M22 ${y}C22 ${y+13} 58 ${y+14} 58 ${y+27}`,near=`M58 ${y}C58 ${y+13} 22 ${y+14} 22 ${y+27}`,c=['#ff5a4a','#2f9bff'],r=[[1,16,0],[7,13,1],[20,13,2],[26,16,3]];return `<path d="${far}" fill="none" stroke-width="10"/><path d="${far}" fill="none" stroke="${c[1-i]}" stroke-width="5.5"/>${r.map(([d,w,k])=>`<path d="M${40-w} ${y+d}h${2*w}" stroke-width="7"/><path d="M${40-w} ${y+d}h${w}" stroke="${['#ffdb58','#5fe08a','#c084ff','#ffb04a'][k]}" stroke-width="3.6" stroke-linecap="butt"/><path d="M40 ${y+d}h${w}" stroke="${['#ffb04a','#c084ff','#5fe08a','#ffdb58'][k]}" stroke-width="3.6" stroke-linecap="butt"/>`).join('')}<path d="${near}" fill="none" stroke-width="10"/><path d="${near}" fill="none" stroke="${c[i]}" stroke-width="5.5"/>`}).join('')}<path d="M20 69q0-8 20-8t20 8Z" fill="#33445f"/><path d="M29 65.500h22" stroke="#6ff0ff" stroke-width="2.5"/>`),
 'lotus-jacket':hSvg(`<path d="M27 13L12 21 5 58l11 4 8-26ZM53 13l15 8 7 37-11 4-8-26Z" fill="#ffe9bd"/><path d="M5 55l12 4-1.5 7L4 62ZM75 55l-12 4 1.5 7L76 62Z" fill="#ffc83d" stroke-width="2.4"/><path d="M28 12h24l6 10v44H22V22Z" fill="#26437f"/><path d="M33 12l7 12 7-12Z" fill="#fff3d6" stroke-width="2.4"/><path d="M27 12l13 16 13-16-5-4q-8 5-16 0Z" fill="#ffc83d" stroke-width="2.4"/><path d="M34 10.500l6 8 6-8q-6 3-12 0Z" fill="#16294f" stroke-width="2"/><path d="M40 28v34" stroke="#ffc83d" stroke-width="3"/><path d="M22 60h36v9H22Z" fill="#ffc83d" stroke-width="2.4"/><path d="M28 61v7M34 61v7M46 61v7M52 61v7" stroke="#b57c12" stroke-width="2"/><path d="M49 47q-8-2-7-11l4 3 3-7 3 7 4-3q1 9-7 11Z" fill="#ff8fb4" stroke-width="2"/><path d="M44 50q5 4 10 0" fill="none" stroke="#5fe3c5" stroke-width="2.5"/><path d="M26 50l8 3" stroke="#ffc83d" stroke-width="3"/>`),
 'pharaoh-headdress':hSvg(`<path d="M40 6Q17 6 14 30L4 58Q12 66 20 64V74H33V62Q22 52 22 32Q40 25 58 32Q58 52 47 62V74H60V64Q68 66 76 58L66 30Q63 6 40 6Z" fill="#ffd04a"/><path d="M40 8v17M30 9l-4 18M50 9l4 18M21 14l-3 15M59 14l3 15M13 40l10 2M9 49l15 2M9 58l19 0M67 40l-10 2M71 49l-15 2M71 58l-19 0M22 68h9M49 68h9" stroke="#2456b8" stroke-width="4.2" stroke-linecap="butt"/><path d="M17 25q23-9 46 0v8q-23-10-46 0Z" fill="#f0a92c" stroke-width="2.6"/><path d="M40 28q-9-6-4-15 4-5 8 0 5 9-4 15Z" fill="#35c2b5" stroke-width="2.4"/><path d="M38 14h.1M42 14h.1" stroke="#c3281c" stroke-width="2.8"/><path d="M37 21h6" stroke="#ffdb58" stroke-width="2.4"/>`),
 'trail-boots':hSvg(`<path d="M34 12h18l2 22q14 4 15 18H31Z" fill="#8f4a1f"/><path d="M12 14h22l1 22q19 4 21 24H11Z" fill="#c9732f"/><path d="M10 12q12-6 25 0v8q-13-4-25 0Z" fill="#2f8f77"/><path d="M42 60q1-10 7-15 6 5 7 15Z" fill="#7b3d18" stroke-width="2.4"/><path d="M8 58h50v6l-3 5h-6l-2-3-3 3h-7l-2-3-3 3h-7l-2-3-3 3H9Z" fill="#33445f"/><path d="M10 59h47" stroke="#ffdb58" stroke-width="2.5"/><path d="M24 25l11 2M24 32l12 2M27 40l11-1M32 46l9-4" stroke="#ff4b3e" stroke-width="4"/><path d="M16 26v26" stroke="#eaa25e" stroke-width="3"/><path d="M57 55h11v5l-3 3h-7" fill="#33445f" stroke-width="2.4"/>`),
 'fennec-fox':hSvg(`<path d="M50 66q24 2 24-16 0-10-9-15-1 9-6 14-6 5-12 6Z" fill="#f0c88c"/><path d="M74 48q-1-9-9-13-1 5-3 9 6 1 12 4Z" fill="#33283a"/><path d="M27 69q-3-20 11-24 16 3 14 24Z" fill="#f7d7a2"/><path d="M34 69q-1-13 5-17 7 4 6 17Z" fill="#fffaf0" stroke="none"/><path d="M33 69v-7M46 69v-7" stroke-width="2.5"/><path d="M27 33Q8 20 9 3q17 4 24 21ZM52 33Q71 20 70 3 53 7 46 24Z" fill="#f0c88c"/><path d="M26 27Q15 18 14.5 9q9 4 13.5 14ZM53 27Q64 18 64.5 9q-9 4-13.5 14Z" fill="#ff9f9a" stroke="none"/><path d="M39.5 21q15 0 16 14-4 12-16 16-12-4-16-16 1-14 16-14Z" fill="#f7d7a2"/><path d="M24 37q8-3 15.5 5 7.5-8 15.5-5-4 10-15.5 14Q28 47 24 37Z" fill="#fffaf0" stroke="none"/><circle cx="32.5" cy="34" r="3.2" fill="#231725" stroke="none"/><circle cx="46.5" cy="34" r="3.2" fill="#231725" stroke="none"/><path d="M31.5 33h.1M45.5 33h.1" stroke="#fff" stroke-width="1.8"/><path d="M36.5 43h6l-3 4Z" fill="#231725" stroke-width="2"/>`)
}

// Separate portrait renderer shared by the wardrobe, player card and house.
let housePortraitId=0
function houseAvatar(wear={},size=96,style={}){
 const prefix='hp'+(++housePortraitId)
 const kit=wear.kit||'default',hat=wear.hat||'',boots=wear.boots||'',band=wear.band||''
 const kc={'red-kit':'#fa3a40','blue-kit':'#1886ff','goalkeeper-kit':'#32c77f','doctor-coat':'#fffdf7','lotus-jacket':'#26437f'}[kit]||'#ff865f'
 const num={'red-kit':'10','blue-kit':'9','goalkeeper-kit':'1'}[kit]||''
 const skin=['#f0b07a','#cc804f','#925033','#ffd2a4'][Number.isInteger(style?.skin)?style.skin:0]||'#f0b07a'
 const shade=(key,c)=>`<radialGradient id="${prefix+key}" cx=".35" cy=".23" r=".8"><stop stop-color="${c}"/><stop offset=".55" stop-color="${c}"/><stop offset="1" stop-color="#251a30"/></radialGradient>`
 const fill=k=>'url(#'+prefix+k+')'
 const hatSvg=hat==='chef-hat'?`<rect x="34" y="18" width="32" height="12" rx="3" fill="#fffdf7"/><path d="M34 18q-10-6-4-15q10-6 14 0q6-7 12 0q10-6 14 0q6 9-4 15Z" fill="#fffdf7"/>`
  :hat==='explorer-hat'?`<ellipse cx="50" cy="24" rx="28" ry="8" fill="#c9934f"/><path d="M34 23q0-16 16-16t16 16Z" fill="#e0aa63"/><path d="M34 19h32" stroke="#7a4c26" stroke-width="4"/>`
  :hat==='space-helmet'?`<circle cx="50" cy="40" r="25" fill="#eef4fa" fill-opacity=".35"/><rect x="31" y="29" width="38" height="22" rx="11" fill="#4aa8e0" fill-opacity=".32"/><path d="M36 33q7-4 12 0" fill="none" stroke="#fff" stroke-width="3"/>`
  :hat==='pharaoh-headdress'?`<path d="M50 4Q27 4 23 28L14 57Q20 65 30 64V81H39V64Q30 58 29 30Q50 23 71 30Q70 58 61 64V81H70V64Q80 65 86 57L77 28Q73 4 50 4Z" fill="#ffd04a"/><path d="M50 5v18M41 6l-5 20M59 6l5 20M33 11l-7 16M67 11l7 16M21 37l8 2M18 46l12 2M16 55l17 0M79 37l-8 2M82 46l-12 2M84 55l-17 0M31 69h7M31 76h7M62 69h7M62 76h7" stroke="#2456b8" stroke-width="3.6" stroke-linecap="butt"/><path d="M27 25q23-9 46 0v6q-23-9-46 0Z" fill="#f0a92c"/><path d="M50 26q-7-5-3-12 3-4 6 0 4 7-3 12Z" fill="#35c2b5"/><circle cx="50" cy="15" r="1.6" fill="#e84b3c" stroke="none"/>`:''
 const jacket=kit==='lotus-jacket',jacketSvg=jacket?`<path d="M42 58l8 9 8-9-3 32H45Z" fill="#fff3d6"/><path d="M42 58l3 32M58 58l-3 32" stroke="#ffc83d" stroke-width="2.4"/><path d="M30 83q7 3 15 3v5q-8 0-15-4ZM70 83q-7 3-15 3v5q8 0 15-4Z" fill="#ffc83d"/><path d="M64 77q-7-2-6-8l3 2 3-5 3 5 3-2q1 6-6 8Z" fill="#ff8fb4" stroke-width="1"/><path d="M33 76l7 2" stroke="#ffc83d" stroke-width="2"/>`:''
 const trail=boots==='trail-boots'?`<path d="M31 96h14v11H30Z" fill="${fill('boot')}"/><path d="M30 96h16v4H30Z" fill="#2f6f5e"/><path d="M34 102l8 1M31 106l8 1" stroke="#ff5a3c" stroke-width="2"/><path d="M22 111h24v4H22Z" fill="#2b2f3f"/>`:''
 const bandSvg=band==='captain-armband'?`<rect x="17" y="70" width="12" height="9" rx="2" fill="#ffdb58" stroke-width="2"/><text x="23" y="78" text-anchor="middle" fill="#e34545" font-size="8" font-weight="900" stroke="none">C</text>`:''
 const doctorCross=kit==='doctor-coat'?`<path d="M50 61v32" stroke-width="2.5"/><path d="M57 73h6m-3-3v6" stroke="#e84b3c" stroke-width="2.5"/>`:''
 const hair=style?.hair===1?Array.from({length:9},(_,i)=>`<circle cx="${30+i*5}" cy="${21+(i-4)**2*.55}" r="7" fill="${fill('hair')}" stroke="none"/>`).join(''):
  style?.hair===2?`<path d="M27 35q1-23 23-23t23 23Q50 24 27 35" fill="${fill('hair')}"/>`:
  `<path d="M26 40Q16 21 34 18L31 11l12 4q20-13 31 2l-6 1q13 6 5 22l-9-15q-14 12-29 5Z" fill="${fill('hair')}"/><path d="M33 24q7 3 18-4" fill="none" stroke="#945b40" stroke-width="2"/>`
 return hSvg(`<defs>${shade('skin',skin)}${shade('kit',kc)}${jacket?shade('sleeve','#ffe9bd'):''}${shade('hair','#533126')}${shade('boot',boots==='golden-boots'?'#ffdc41':trail?'#c9732f':'#f6fbff')}${shade('denim','#365685')}</defs>
 <g stroke="#291f30" stroke-width="1.3">
 <ellipse cx="50" cy="114" rx="31" ry="5" fill="#091534" stroke="none" opacity=".4"/>
 ${[0,1].map(i=>`<g transform="translate(${i*100}) scale(${1-i*2} 1)">
 <path d="M34 88h13l-3 21H31Z" fill="${fill('skin')}"/><path d="M32 98h13l-1 10H31Z" fill="#ecf7ff"/>
 <path d="M45 105q-7 2-12-2-12 1-10 10h23Z" fill="${fill('boot')}"/><path d="M25 112h19M32 106l4 2" stroke="#617897"/>${trail}
 <path d="M24 69l-6 15q-3 10 6 9l10-18" fill="${fill('skin')}"/>
 <path d="M39 59q-14-2-20 13l13 7 8-11" fill="${fill(jacket?'sleeve':'kit')}"/>
 ${jacket?`<path d="M22 68l-6 14 13 5 8-14Z" fill="${fill('sleeve')}"/><path d="M16 82l13 5-2 4-13-5Z" fill="#ffc83d"/>`:'<path d="M21 70l12 6" stroke="#fff" stroke-width="2"/>'}
 </g>`).join('')}
 <path d="M32 82h36l2 14H54l-4-6-4 6H30Z" fill="${fill('denim')}"/>
 <path d="M31 61q19-10 38 0l-1 26q-18 4-36 0Z" fill="${fill('kit')}"/>
 <path d="M39 60q11 14 22 0" stroke="#fff" stroke-width="3" fill="none"/>
 ${doctorCross}${jacketSvg}${bandSvg}${num?`<text x="50" y="83" text-anchor="middle" fill="white" font-size="18" font-weight="900" stroke="none">${num}</text>`:''}
 <circle cx="26" cy="42" r="6" fill="${fill('skin')}"/><circle cx="74" cy="42" r="6" fill="${fill('skin')}"/>
 <rect x="25" y="15" width="50" height="48" rx="22" fill="${fill('skin')}"/>${hair}
 ${[39,61].map(x=>`<g transform="translate(${x} 41)"><path d="M-5-7q5-4 10-1" fill="none" stroke-width="2.2"/><ellipse rx="5" ry="6" fill="white" stroke="none"/><ellipse rx="3.5" ry="5" fill="#231725"/><circle cx="-1" cy="-2" r="1.6" fill="white" stroke="none"/><ellipse cy="9" rx="5" ry="2" fill="#ff6249" opacity=".34" stroke="none"/></g>`).join('')}
 <path d="M43 51q7 3 14 0-7 11-14 0Z" fill="#fff"/>
 ${style?.specs===1?'<g fill="none" stroke-width="2"><circle cx="39" cy="41" r="9"/><circle cx="61" cy="41" r="9"/><path d="M48 41h4"/></g>':''}
 ${hatSvg}</g>`,'0 0 100 120','hAvatar').replace('>',` width="${size}" height="${size*1.2}">`)
}
// A fixed perspective camera. The floor widens towards the viewer, matching
// the three rows of touch targets in renderRoom. No external images or fonts.
function houseRoomBackdrop(room,light,floor,rug){
 const [wall,trim,base,accent]={
  pitch:['#08556c','#72ffd8','#138267','#e2ff8e'],
  museum:['#964b32','#ffda80','#ba7744','#ffd267'],
  cafe:['#983344','#ffb267','#ac5236','#ffe5af'],
  clinic:['#176292','#98ffff','#58a6b8','#83fff1']
 }[room]
 const wood=floor===1||(!floor&&room==='cafe')
 const ground=[base,'#af6334','#365372'][floor]
 const repeat=(n,f)=>Array.from({length:n},(_,i)=>f(i)).join('')
 const sky=['#4bbef7','#fc7962','#1c2057'][light],haze=['#ffefc2','#ffd175','#795099'][light]
 const grad=(id,a,b,x=0)=>`<linearGradient id="hr${id}" x2="${x}" y2="1"><stop stop-color="${a}"/><stop offset="1" stop-color="${b}"/></linearGradient>`
 const theme={
  pitch:`<g fill="#122e49">${repeat(2,i=>`<g transform="translate(${95+i*371} 30)">${repeat(3,j=>`<g transform="translate(${j*27})"><rect width="25" height="108" rx="3" stroke="#528595" fill="url(#hrWall)"/><path d="M6 9h13M6 14h13M6 19h13M19 46v10" stroke="#061d39" stroke-width="3"/><path d="M2 104h21" stroke="${trim}"/></g>`)}</g>`)}</g>
   <path d="M290 13h60v43q-4 18-30 28-26-10-30-28Z" fill="#143253" stroke="${accent}" stroke-width="4"/><path d="M320 23l7 15 17 2-13 12 4 16-15-8-15 8 4-16-13-12 17-2Z" fill="${accent}"/>`,
  museum:`<path d="M175 119l60-70 62 70 40-47 42 47 38-69 50 69" fill="#e5a158"/><path d="M235 49l-14 70h76M417 50l-18 69h68" fill="#994830"/>
   ${repeat(4,i=>`<g transform="translate(${[99,154,451,506][i]} 8)"><rect x="4" y="16" width="30" height="118" fill="url(#hrBrass)"/><path d="M-4 0h46l-9 27H5ZM1 129h36l6 15H-5Z" fill="url(#hrBrass)"/><path d="M3 13h32M6 23h27M6 116h27" stroke="#146071" stroke-width="6"/></g>`)}
   <circle cx="320" cy="56" r="28" fill="#ffdf69" stroke="#ffefbc" stroke-width="4"/>`,
  cafe:`<path d="M96 8h448v130H96Z" fill="url(#hrTile)" opacity=".35"/>${repeat(15,i=>`<path d="M${95+i*30} 8h30v32q-15 23-30 0Z" fill="${i%2?'#ffedd1':'#e34342'}"/>`)}
   ${repeat(2,i=>`<g transform="translate(${116+334*i} 65)"><rect width="74" height="59" rx="6" fill="#213b46" stroke="#ec9a52" stroke-width="6"/><path d="M12 14h50m-50 10h30m-30 10h44M12 44h25" stroke="#fff2bf" stroke-width="3"/></g>`)}`,
  clinic:`<rect x="97" y="18" width="446" height="119" fill="url(#hrTile)" opacity=".22"/>
   ${repeat(2,i=>`<g transform="translate(${112+334*i} 44)"><rect width="82" height="62" rx="10" fill="#eafaff"/><path d="M41 10v42M20 31h42" stroke="#ff5268" stroke-width="14"/></g>`)}
   <path d="M230 82h42l10-14 14 24 20-52 13 67 17-37 12 12h55" stroke="${trim}" stroke-width="6" fill="none"/>`
 }[room]
 const panels=repeat(2,i=>`<g transform="translate(${i*640}) scale(${1-i*2} 1)">
  <path d="M0 0h95v149L0 239Z" fill="url(#hrWall)"/>
  ${repeat(7,j=>`<path d="M${j*13} 0v${235-j*12}" stroke="#071229" stroke-opacity=".32" stroke-width="6"/>`)}
  <path d="M0 208l94-76M0 25l94 7" stroke="${trim}" stroke-width="5"/>
  <path d="M12 50l65-4v74l-65 50Z" fill="url(#hrSky)" stroke="#122338" stroke-width="8"/>
  <path d="M44 50v97M14 111l62-27" stroke="#142f45" stroke-width="5"/>
  <path d="M95 146L0 239" stroke="#0e182a" stroke-width="12"/></g>`)
 return `<svg class="hRoomBg" aria-hidden="true" viewBox="0 0 640 480">
  <defs>
   ${grad('Sky',sky,haze)}${grad('Wall',wall,'#101934',.45)}${grad('Ground','#101b31',ground,.15)}
   <linearGradient id="hrBrass"><stop stop-color="#914429"/><stop offset=".35" stop-color="#ffec9b"/><stop offset="1" stop-color="#b65e29"/></linearGradient>
   <radialGradient id="hrGlow"><stop stop-color="#fff8bf" stop-opacity=".94"/><stop offset="1" stop-color="#ffd984" stop-opacity="0"/></radialGradient>
   <radialGradient id="hrEdge" r=".66"><stop offset=".52" stop-color="#09152b" stop-opacity="0"/><stop offset="1" stop-color="#081029" stop-opacity=".73"/></radialGradient>
   <pattern id="hrTile" width="24" height="16" patternUnits="userSpaceOnUse"><path d="M0 16V0h24" stroke="#fff" stroke-width="2" fill="none"/></pattern>
   <pattern id="hrGrain" width="53" height="37" patternUnits="userSpaceOnUse">${repeat(55,i=>`<path d="M${(i*13)%53} ${(i*17)%37}h${wood?12:2}" stroke="${i%2?'white':'black'}" opacity=".12"/>`)}</pattern>
  </defs>
  <rect width="640" height="480" fill="url(#hrWall)"/>
  <rect x="202" y="17" width="236" height="108" rx="24" fill="url(#hrSky)" stroke="#152233" stroke-width="10"/>
  <circle cx="390" cy="65" r="${room==='museum'?0:13}" fill="#fff8c1"/>
  ${repeat(20,i=>`<rect x="${210+i*11}" y="${77+i*19%30}" width="11" height="38" fill="#25345c" opacity=".5"/>`)}
  <path d="M206 107h228v15H206Z" fill="#459cca"/><path d="M212 113h124m16 5h73" stroke="#ffefae" stroke-width="2"/>
  ${theme}
  <rect y="149" width="640" height="331" fill="url(#hrGround)"/>
  <path d="M0 151h640" stroke="${trim}" stroke-width="6"/>
  ${repeat(13,i=>`<path d="M${80+i*40} 155L${-160+i*80} 480h80L${120+i*40} 155Z" fill="${i%2?'#ffffff':'#020d24'}" opacity=".07"/>`)}
  ${repeat(wood?18:6,i=>`<path d="M0 ${156+(wood?1:3)*i*(10+i*(wood ? .5 : 2))}h640" stroke="#051126" stroke-width="2" opacity=".24"/>`)}
  <rect y="155" width="640" height="325" fill="url(#hrGrain)"/>
  ${room==='pitch'?`<g fill="none" stroke="#dbffdb" stroke-width="4" opacity=".62"><path d="M100 178h440l87 270H13ZM63 300h514"/><ellipse cx="320" cy="300" rx="82" ry="49"/></g>`:''}
  ${rug?`<ellipse cx="320" cy="315" rx="215" ry="115" fill="${rug===1?'#ba4143':'#11688c'}" stroke="#fcd48b" stroke-width="6"/><ellipse cx="320" cy="315" rx="196" ry="102" fill="none" stroke="#ffedb6" stroke-dasharray="4 7" stroke-width="6"/><path d="M150 315l170-81 170 81-170 81Z" fill="none" stroke="#ffdc87" stroke-width="8"/>`:''}
  ${panels}
  <path d="M0 0h640l-96 20H96Z" fill="#0f172e"/>
  <rect width="640" height="480" fill="url(#hrEdge)"/>
  <rect width="640" height="480" fill="${['#ffdc9d','#ff7244','#111055'][light]}" opacity="${[.04,.18,.36][light]}"/>
  ${repeat(2,i=>`<g transform="translate(${148+i*344})"><path d="M0 0v30" stroke="#101528" stroke-width="5"/><path d="M-13 37l-90 260H103L13 37Z" fill="url(#hrGlow)" opacity=".22"/><circle cy="43" r="76" fill="url(#hrGlow)" opacity=".72"/><circle cy="41" r="10" fill="#fffde4"/><path d="M-24 40q24-44 48 0Z" fill="url(#hrBrass)"/></g>`)}
  <path d="M5 168l152 141 273 171H69L5 246Z" fill="#fff1bc" opacity="${[.15,.11,.03][light]}"/>
 </svg>`
}
function houseFurniture(t,angle){
 const plinth=t.room==='museum',ball=t.id==='match-ball'
 const stand=plinth||t.id==='neon-sign'||t.id==='first-aid-box'
 // Share the catalogue silhouettes while giving the room models their own materials.
 const raw=houseArt[t.id],materials=new Map()
 const art=raw.slice(raw.indexOf('>')+1,raw.lastIndexOf('</svg>')).replace(/fill="(#[a-f0-9]{6})"/gi,(_,color)=>{
  if(!materials.has(color))materials.set(color,'hf-'+t.id+'-'+materials.size)
  return 'fill="url(#'+materials.get(color)+')"'
 })
 const defs=Array.from(materials,([color,id])=>`<linearGradient id="${id}" x2=".35" y2="1">
  <stop stop-color="white"/><stop offset=".17" stop-color="${color}"/>
  <stop offset=".64" stop-color="${color}"/><stop offset="1" stop-color="#2b2036"/></linearGradient>`).join('')
 const scale=ball ? .7 : stand ? .86 : 1.08
 return `<svg viewBox="0 0 100 90" aria-hidden="true">
  <defs>${defs}</defs><ellipse cx="53" cy="80" rx="${ball?23:38}" ry="7" fill="#050b22" opacity=".43"/>
  <g transform="translate(50 78) skewY(${[0,-10,10][angle]}) scale(${angle ? .88 : 1} 1) translate(-50 -78)">
   ${stand?'<path d="M15 64h70v14H15Z" fill="url(#hrBrass)"/><ellipse cx="50" cy="65" rx="35" ry="7" fill="#fff0b6"/>':''}
   <g transform="translate(50 ${stand?65:78}) scale(${scale}) translate(-40 -69)" stroke="#132039" stroke-width="2" stroke-linejoin="round" stroke-linecap="round">
    <g transform="translate(${angle===1?-5:5} 2)" style="filter:brightness(.48)">${art}</g>${art}
   </g>
  </g>
 </svg>`
}
function houseClubhouseScene({wear={},style={},readyCount=0,gardenCount=0,roomCounts={}}){
 const shine=readyCount>0?`<g class="hShine" transform="translate(500 58)"><circle r="24" fill="#ffdb58"/><path d="M0-13l4 8 9 1-6 6 2 9-9-5-9 5 2-9-6-6 9-1Z" fill="#fffdf4" stroke-width="2"/></g><text x="500" y="99" text-anchor="middle" fill="${hInk}" font-size="14" font-weight="800" stroke="none">${readyCount} ready!</text>`:''
 const door=(x,id,label,color,cnt)=>`<g class="hDoor" data-go="${id}" role="button" tabindex="0" aria-label="${label}" transform="translate(${x} 138)">`+
  `<rect x="-46" y="-4" width="92" height="74" rx="10" fill="${color}"/>`+
  `<rect x="-32" y="10" width="64" height="58" rx="18" fill="#fffdf7"/>`+
  `<circle cx="18" cy="40" r="3.8" fill="#ffdb58" stroke-width="2"/>`+
  `<rect x="-44" y="72" width="88" height="22" rx="11" fill="${hInk}" stroke="none"/>`+
  `<text x="0" y="88" text-anchor="middle" fill="#fffdf7" font-size="12.5" font-weight="700" stroke="none">${label}</text>`+
  (cnt?`<circle cx="34" cy="-6" r="12" fill="#ffdb58" stroke-width="2.5"/><text x="34" y="-2" text-anchor="middle" fill="${hInk}" font-size="12" font-weight="800" stroke="none">${cnt}</text>`:'')+`</g>`
 const av=houseAvatar(wear,94,style).replace('<svg','<g transform="translate(253 123)"><svg').replace('</svg>','</svg></g>')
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
