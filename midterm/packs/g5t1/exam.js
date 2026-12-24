// Exam Mode asks a pack for these: small scenes on a page, maps beside a question, the page with the text, listening texts and links to short lessons.
packExam.scene=(s,p)=>s==='ar'?labAR(p):labSS(p)
packExam.links=k=>k==='ar13'||k==='ar17'?`<div class="row pairLink">${revBtn(icon('next',18)+' Two of them? Which ending? Short lesson',"pilotStart('a')")}</div>`:''
packExam.story=k=>rs==='ar'&&[2,3,13,22,23,24,25,30].includes(revNum(k))?revNum(k)<=13?1:revNum(k)<=22?2:3:0
packExam.storyPages=['ar2','ar22','ar23']
packExam.map=mapArt
packExam.source=sourceLink
const mapPins=[
 [[20,57],[72,23],[65,76],[29,5],[86,61],[62,42]],
 [[78,79],[32,28],[60,75],[10,86],[31,48],[51,48]],
 [[61,18],[18,18],[80,72],[73,10],[19,92],[29,57]],
 [[66,27],[48,12],[36,65],[71,15],[20,80],[11,52]],
 [[12,26],[52,10],[37,44],[70,45],[73,31],[61,75]]
]
function mapArt(idx){
 let map=rid==='ss1'?Math.floor(idx/6):rid==='ss2'&&idx<12?Math.floor(idx/6)+3:-1
 if(map<0)return ''
 let [x,y]=mapPins[map][idx%6]
 return `<figure class="mapArt"><div><img src="${revSheets['map'+map]}" alt="Worksheet map ${map+1}"><i style="left:${x}%;top:${y}%" aria-hidden="true"></i></div><figcaption>Map ${map+1} · Find ${ar(idx%6+1)} (${idx%6+1})</figcaption></figure>`
}
function sourceLink(){
 if(rs!=='ar')return ''
 const p=revNum()
 const ranges={10:[6,9],12:[7,11],15:[2,14],16:[3,15],17:[3,16],18:[3,17],19:[3,18],20:[3,19],24:[2,23],25:[4,24],26:[4,25],29:[1,28],30:[6,29],31:[9,30]}
 let dest=ranges[p]&&rIndex<=ranges[p][0]?ranges[p][1]:0
 if(p===31&&rIndex<3)dest=29
 if(p===31&&rIndex===14)dest=32
 if(p===32&&rIndex<5)dest=31
 return dest?revBtn('Read page '+dest,"showSheet('ar"+dest+"')",'link tiny coachAsk'):''
}
