// What the screens know about the pack that is open: `openPack` is its pack.json, put here by the build. See midterm/packs/README.md.
// Coins, clubhouse and garden belong to the player and stay the same in every pack. Lessons, exam pages and game records belong to one pack.
// The first pack keeps them where they always were, so nothing that was saved before is lost.
const courseShelf=()=>{if(openPack.first)return shelf();const s=shelf();s.packs??={};return s.packs[openPack.id]??={}}
// The colours and the building of a subject: 0 Arabic, 1 maths, 2 Social Studies, 3 science, 4 English. Another subject borrows one with "look".
const courseLook=s=>({ar:0,ma:1,ss:2,sc:3,en:4})[openPack.subjects[s]?.look||s]??-1
const gamesLabel=()=>openPack.games.length+(openPack.games.length===1?' game':' games')
// The other packs of the website. web_build.py fills the list; in a single file it stays empty.
const courseOthers=[]
const courseSwitch=()=>location.origin==='https://nilecity.pages.dev'?`<div class="pModes coursePick"><span>Grade ${openPack.grade}</span><a class="link" href="${Number(openPack.grade)===6?'https://g6f.pages.dev/':'https://g5a.pages.dev/'}">Study Hub</a></div>`:courseOthers.length?`<div class="pModes coursePick"><span>${openPack.name}</span>${courseOthers.map(o=>`<a class="link" href="${o.href}">${o.name}</a>`).join('')}</div>`:''
// Arabic runs from right to left, everything else from left to right.
const tongue=text=>/[\u0600-\u06FF]/.test(text)?'lang="ar" dir="rtl"':'lang="en" dir="ltr"'
