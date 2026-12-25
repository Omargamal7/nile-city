// All the places on the maps of the sheet, pages 1 and 2. The words of every name: the school's printed key, pages 1 and 2. Book pages 15 to 19, 27, 69, 77, 85.
// A place: its name as in the key, what it is, its recording, and how it is drawn.
const places={
 nile:['نهر النيل','the Nile','ar-ss10L1',()=>tag(309,205,'نهر النيل','l')],
 lake:['بحيرة ناصر','Lake Nasser: fresh water','ar-ss12Lake',()=>tag(398,425,'بحيرة ناصر','l')],
 westD:['الصحراء الغربية','the Western Desert','ar-ss12WestD',()=>tag(165,300,'الصحراء الغربية','t',false)],
 eastD:['الصحراء الشرقية','the Eastern Desert','ar-ss12EastD',()=>tag(452,212,'الصحراء الشرقية','b',false)],
 med:['البحر المتوسط','the Mediterranean Sea','ar-ss10L2',()=>tag(170,12,'البحر المتوسط','t',false)],
 red:['البحر الأحمر','the Red Sea','ar-ss12Red',()=>tag(640,380,'البحر الأحمر','b',false)],
 sinai:['سيناء','the Sinai Peninsula','ar-ss12Sinai',()=>tag(442,96,'سيناء','b',false)],
 marma:['هضبة مارمريكا','Marmarica: a plateau','ar-ss12Marma',()=>tag(108,72,'هضبة مارمريكا','r')],
 siwa:['واحة سيوة','Siwa: an oasis','ar-ss12Siwa',()=>tag(66,140,'واحة سيوة','l')],
 qattara:['منخفض القطارة','Qattara: a depression, very low land','ar-ss12Qattara',()=>`<ellipse cx="160" cy="125" rx="34" ry="17" fill="#d1a55c" stroke="${ink}" stroke-width="2.500"/>`+tag(160,125,'منخفض القطارة','r')],
 sand:['بحر الرمال العظيم','the Great Sand Sea: sand dunes','ar-ss12Sand',()=>p('M48 215q10-10 20 0t20 0M44 235q10-10 20 0t20 0M52 255q10-10 20 0t20 0','none',3,'#a8682a')+tag(70,235,'بحر الرمال العظيم','l')],
 bahar:['الواحات البحرية','the Bahariya Oasis: iron','ar-ss12Bahar',()=>tag(214,205,'الواحات البحرية','b')],
 tartur:['أبو طرطور','Abu Tartur: phosphate','ar-ss12Tartur',()=>tag(230,322,'أبو طرطور','r')],
 gilf:['هضبة الجلف الكبير','Gilf Kebir: a plateau','ar-ss12Gilf',()=>tag(105,392,'هضبة الجلف الكبير','t')],
 uwein:['جبل العوينات','Uweinat: a mountain','ar-ss12Uwein',()=>p('M44 456L58 430 66 442 74 432 88 456Z','#b96d38',2.5)+tag(66,447,'جبل العوينات','r')],
 tropic:['مدار السرطان','the Tropic of Cancer: a line','ar-ss12Tropic',()=>p('M-420 402H900','none',4,'#7a35c9','stroke-dasharray="4 9"')+tag(290,402,'مدار السرطان','t',false)],
 climate:['الإقليم الصحراوي','the desert climate','ar-ss12Climate',()=>tag(180,232,'الإقليم الصحراوي','b',false)],
 rashid:['فرع رشيد','Rashid: a branch of the Nile','ar-ss12Rashid',()=>p(left,'none',8,'#d7263d')+tag(306,62,'فرع رشيد','l')],
 ghal:['بركة غليون','Birket Ghalioun: a fish farm','ar-ss11Ghalioun',()=>tag(303,30,'بركة غليون','t')],
 canal:['قناة السويس','the Suez Canal','ar-ss11Suez',()=>p('M376 40L377 75 383 88 386 98','none',8,'#d7263d')+tag(377,68,'قناة السويس','r')],
 gulf:['خليج السويس','the Gulf of Suez','ar-ss12Gulf',()=>tag(400,142,'خليج السويس','l')],
 bard:['بحيرة البردويل','Lake Bardawil: salty','ar-ss12Bard',()=>tag(425,44,'بحيرة البردويل','t')],
 magh:['جبل المغارة','Maghara: coal','ar-ss12Magh',()=>tag(428,82,'جبل المغارة','r')],
 bogma:['أم بجمة','Umm Bogma: manganese','ar-ss12Bogma',()=>tag(436,158,'أم بجمة','r')],
 zeit:['جبل الزيت','Jabal El Zeit: electricity from wind','ar-ss12Zeit',()=>tag(428,206,'جبل الزيت','l')],
 dam:['السد العالي','the High Dam: electricity from water','ar-ss12Dam',()=>tag(401,384,'السد العالي','l')],
 benban:['بنبان','Benban: electricity from sunlight','ar-ss12Benban',()=>tag(388,350,'بنبان','l')],
 sukari:['منجم السكري','the Sukari mine: gold','ar-ss12Sukari',()=>tag(488,345,'منجم السكري','r')],
 ababda:['هضبة العبابدة','Ababda: a plateau','ar-ss12Ababda',()=>tag(470,412,'هضبة العبابدة','b')]
}
// The windows of the map, all 560 by 300 in shape.
const views={all:'-216.500 -52 1033 553',west:'-130 -8 523 280',south:'-60 222 485 260',coast:'213 -14 336 180',sinai:'218 -14 448 240',aswan:'200 250 467 250'}
// Coloured land goes under the river and under every name.
const tints={westD:()=>western,eastD:()=>eastern,sinai:()=>sinai,climate:()=>desert}
// The names are as big as the window allows; on a school map (no window named) they are biggest.
const draw=(k,view)=>{tagSize=({all:27,west:21,south:19,coast:13.5,sinai:18,aswan:18.5})[view]||34;return places[k][3]()}
const chip=k=>`<div data-place="${k}"><span lang="ar" dir="rtl">${places[k][0]}</span><small>${places[k][1]}</small></div>`
const pic=(id,view,body)=>pairKit.box(views[view],body,'aria-hidden="true"')
const at=[280,0,560,300]
const stage=(L,view,ids)=>L.full(map,views[view])+ids.filter(k=>tints[k]).map(k=>L.piece('land'+k,pic(k,view,tints[k]()),at,{shown:false})).join('')+L.piece('water',pic('water',view,sea+nile+canal+shores+borders),at)+ids.map(k=>L.piece('at'+k,pic(k,view,draw(k,view)),at,{shown:false})).join('')+L.piece('mark',pic('mark',view,''),at,{shown:false})
// When a word is said, near enough: its place in the line, on the length of the recording.
const said=(key,word)=>{const t=pilotEn[key.slice(3)],i=t.indexOf(word);if(i<0)throw Error(key+': '+word);return Math.round((pairTimes[key]||500+65*t.length)*i/t.length)}
const name=(L,k,on=true,now=false)=>{L.show('at'+k,on);if(L.one('#land'+k))L.show('land'+k,on);const c=L.one(`[data-place="${k}"]`);if(c){c.classList.toggle('on',on);c.classList.toggle('now',now)}}
const pick=ids=>Object.fromEntries(ids.map(k=>[k,`<span lang="ar" dir="rtl">${places[k][0]}</span><small>${places[k][1].split(':')[0]}</small>`]))
const where={nile:[309,205],lake:[395,425],westD:[165,290],eastD:[405,245],med:[170,5],red:[530,310],sinai:[442,100],marma:[108,72],siwa:[66,140],qattara:[160,125],sand:[70,235],bahar:[214,205],tartur:[230,322],gilf:[105,392],uwein:[66,447],rashid:[306,60],ghal:[303,30],canal:[377,68],gulf:[400,142],bard:[425,44],magh:[428,82],bogma:[436,158],zeit:[428,206],dam:[401,384],benban:[388,350],sukari:[488,345],ababda:[470,412]}
// One part of the map: the places come with the voice, he hears every name and points, then two question marks.
const walk=(n,view,ids,lines,asks,next)=>async L=>{
 L.screen(n,stage(L,view,ids),`<div class="mpNames">${ids.map(chip).join('')}</div>`)
 const quiz=async()=>{
  L.next();ids.forEach(k=>name(L,k,false));L.lines('')
  for(const [k,wrong] of asks){
   const [x,y]=where[k];L.one('#mark svg').innerHTML=ask(x,y,({coast:.6,all:1.5})[view]||.85);L.show('mark')
   ids.forEach(i=>name(L,i,false))
   await L.choose(k,L.buttons(pick([k,...wrong]),'one'),k,{ask:'en-ss12Ask',wrong:'en-ss12There',oops:i=>name(L,i)})
   L.show('mark',0);ids.forEach(i=>name(L,i,i===k));await L.play(places[k][2],{lead:200,tail:500,say:''})
  }
  ids.forEach(i=>name(L,i))
  L.next(...next(L))
 }
 L.run(async()=>{
  L.next();ids.forEach(k=>name(L,k,false))
  for(const [key,cues] of lines)await L.play(key,{lead:200,tail:350,cues:cues.map(([word,k])=>[200+said(key,word),()=>name(L,k)])})
  await L.play('en-ss12Point')
  for(const k of ids)await L.play(places[k][2],{lead:150,tail:450,say:'<b>Point to it.</b>',before:()=>ids.forEach(i=>name(L,i,true,i===k))})
  ids.forEach(i=>name(L,i));L.say('Look once more. Then the names go away.')
  L.next('Hide the names',quiz)
 })
}
const go=(text,to)=>L=>[text+' '+icon('next',19),()=>L.to(to)]
const line=(n,text)=>`<div class="pkLine" lang="ar" dir="rtl">${n}- ${text} ......</div>`

lesson({id:'ss12',order:212.5,subject:'ss',title:'The numbers change, the places stay',label:'خرائط مصر',page:'ss1',steps:8,
 cover:()=>pairKit.box('0 0 560 300',`<g transform="translate(117 28) scale(.542)">${map+draw('siwa','west')+draw('benban','west')+ask(442,100,1.6)}</g>`),
 asks:{guess:'Is number one the same place on two maps',eastD:'The Eastern Desert',sinai:'Sinai',siwa:'Siwa',sand:'The Great Sand Sea',uwein:'Jabal El Uweinat',tartur:'Abu Tartur',rashid:'The Rashid branch',gulf:'The Gulf of Suez',bogma:'Umm Bogma',zeit:'Jabal El Zeit',benban:'Benban',ababda:'The Ababda Plateau',five:'Sheet map 4, number five',four:'Sheet map 4, number four',one:'Sheet map 5, number one'},
 names:{yes:'Yes, the same',no:'No, two places',...Object.fromEntries(Object.entries(places).map(([k,v])=>[k,v[1].split(':')[0]]))},
 listen:'“The numbers change on every map, but the places stay. I start at the Nile.”',
 screens:{
  async guess(L){
   const two=m=>`<g transform="translate(${m?283:7} 34) scale(.45)" clip-path="url(#mpCut)">${school(m,[1])}<rect width="600" height="500" fill="none" stroke="${ink}" stroke-width="7"/></g>`
   L.screen(1,L.full('<rect width="560" height="300" fill="#cdeaf5" stroke="none"/><clipPath id="mpCut"><rect width="600" height="500"/></clipPath>'+two(0)+two(1)))
   await L.choose('guess',L.buttons({yes:'Yes, the same',no:'No, two places'}),'no',{ask:'en-ss12Guess',free:true})
   await L.play('en-ss12Change')
   L.next('Learn the places '+icon('next',19),()=>L.to('frame'))
  },
  frame:walk(2,'all',['nile','lake','westD','eastD','med','red','sinai'],[['en-ss12Nile',[['Nile','nile'],['Lake Nasser','lake']]],['en-ss12Sides',[['Western','westD'],['Eastern','eastD']]],['en-ss12Seas',[['Mediterranean','med'],['Red Sea','red'],['triangle','sinai']]]],[['eastD',['westD','sinai']],['sinai',['eastD','lake']]],go('Go west','west')),
  west:walk(3,'west',['marma','siwa','qattara','sand','bahar'],[['en-ss12West1',[['Marmarica','marma'],['Siwa','siwa']]],['en-ss12West2',[['Qattara','qattara']]],['en-ss12West3',[['Great Sand','sand'],['Bahariya','bahar']]]],[['siwa',['qattara','bahar']],['sand',['marma','siwa']]],go('Go south','south')),
  south:walk(4,'south',['tartur','gilf','uwein','tropic','climate'],[['en-ss12South1',[['Abu Tartur','tartur'],['Gilf','gilf'],['Jabal','uwein']]],['en-ss12South2',[['Tropic','tropic']]],['en-ss12South3',[['one climate','climate']]]],[['uwein',['gilf','tartur']],['tartur',['uwein','gilf']]],go('Go to the coast','coast')),
  coast:walk(5,'coast',['rashid','ghal','canal','gulf'],[['en-ss12Coast1',[['branch','rashid']]],['en-ss12Coast2',[['Birket','ghal'],['Suez Canal','canal'],['Gulf','gulf']]]],[['rashid',['canal','gulf']],['gulf',['canal','rashid']]],go('Go to Sinai','sinai')),
  sinai:walk(6,'sinai',['bard','magh','bogma','zeit'],[['en-ss12Sinai1',[['Lake Bardawil','bard']]],['en-ss12Sinai2',[['Jabal El Maghara','magh'],['Umm Bogma','bogma']]],['en-ss12Sinai3',[['Jabal El Zeit','zeit']]]],[['bogma',['magh','bard']],['zeit',['bogma','magh']]],go('Back to the Nile','aswan')),
  aswan:walk(7,'aswan',['dam','benban','sukari','ababda'],[['en-ss12Aswan1',[['High Dam','dam'],['Benban','benban']]],['en-ss12Aswan2',[['Sukari','sukari'],['Ababda','ababda']]]],[['benban',['dam','sukari']],['ababda',['sukari','benban']]],go('Use the school map','use')),
  // Two maps of the sheet, with the sheet's own numbers and words.
  async use(L){
   const ids=['gilf','marma','ababda','magh','bogma','sukari']
   L.screen(8,L.full(school(3,[5]),paperView)+ids.map(k=>L.piece('at'+k,pairKit.box(paperView,draw(k),'aria-hidden="true"'),at,{shown:false})).join('')+L.piece('second',pairKit.box(paperView,school(3,[4]),'aria-hidden="true"'),at,{shown:false}),line('٥','هضبة'))
   await L.choose('five',L.buttons(pick(['gilf','marma','ababda']),'one'),'gilf',{ask:'en-ss12Use1',wrong:'en-ss12Number',oops:k=>L.show('at'+k)})
   ids.forEach(k=>L.show('at'+k,0));await L.play('ar-ss12Gilf',{lead:200,tail:500,say:'',before:()=>L.show('atgilf')});L.show('atgilf',0)
   L.show('second');ids.forEach(k=>L.one('#at'+k).style.zIndex=2)
   L.lines(line('٤','منطقة لأستخراج الفحم'))
   await L.choose('four',L.buttons(pick(['magh','bogma','sukari']),'one'),'magh',{ask:'en-ss12Use2',wrong:'en-ss12Number',oops:k=>L.show('at'+k)})
   ids.forEach(k=>L.show('at'+k,k==='magh'));await L.play('ar-ss12Magh',{lead:200,tail:300,say:''})
   await L.play('en-ss12Done')
   L.next(L.data.run.wrong?'One more '+icon('next',19):'The school question '+icon('next',19),()=>L.data.run.wrong?L.to('fresh'):L.finish())
  },
  async fresh(L){
   const ids=['siwa','bahar']
   L.screen(8,L.full(school(4,[1]),paperView)+ids.map(k=>L.piece('at'+k,pairKit.box(paperView,draw(k),'aria-hidden="true"'),at,{shown:false})).join(''),line('١','واحة'))
   await L.choose('one',L.buttons(pick(ids),'one'),'siwa',{ask:'en-ss12Fresh',wrong:'en-ss12Number',oops:k=>L.show('at'+k)})
   ids.forEach(k=>L.show('at'+k,k==='siwa'));await L.play('en-ss12FreshYes')
   L.next('The school question '+icon('next',19),()=>L.finish())
  }
 },
 games:[{game:'egypt-treasure-map',items:['m1-1','m1-2','m1-3','m1-4','m1-5','m1-6','m2-1','m2-2','m2-3','m2-4','m2-5','m2-6','m3-1','m3-2','m3-3','m3-4','m3-5','m3-6','m4-1','m4-2','m4-3','m4-4','m4-5','m4-6','m5-1','m5-2','m5-3','m5-4','m5-5','m5-6'],label:'خرائط مصر'}],
 school:[
  {page:1,stage:()=>pairFull(school(2,[1,2,4]),paperView),lines:['١- ممر ملاحى عالمى','٢- هضبة','٤- بحيرة للمياه المالحة'],mean:'en-ss12Means1',intro:'en-ss12Strips1',
   strips:[['قناة السويس','the Suez Canal','ar-ss11Suez'],['هضبة مارمريكا','the Marmarica Plateau','ar-ss12Marma'],['بحيرة البردويل','Lake Bardawil','ar-ss12Bard']],names:['Number one','Number two','Number four'],source:'The school’s printed key, page 1, third map.'},
  {page:2,stage:()=>pairFull(school(4,[4,5,6]),paperView),lines:['٤- محطة لتوليد الكهرباء من الرياح','٥- منجم لأستخراج معدن المنجنيز','٦- محطة لتوليد الكهرباء من المساقط المائية'],mean:'en-ss12Means2',
   strips:[['جبل الزيت','Jabal El Zeit','ar-ss12Zeit'],['أم بجمة','Umm Bogma','ar-ss12Bogma'],['السد العالي','the High Dam','ar-ss12Dam']],names:['Number four','Number five','Number six'],source:'The school’s printed key, page 2, second map. All thirty numbers are on exam pages 1 and 2.'}
 ],
 later:{page:1,stage:()=>pairFull(school(1,[2,4,5]),paperView),lines:['٢- منخفض','٤- جبل','٥- منطقة لأستخراج الحديد'],mean:'en-ss12Later',
  strips:[['منخفض القطارة','the Qattara Depression','ar-ss12Qattara'],['جبل العوينات','Jabal El Uweinat','ar-ss12Uwein'],['الواحات البحرية','the Bahariya Oasis','ar-ss12Bahar']],names:['Number two','Number four','Number five'],source:'The school’s printed key, page 1, second map.'}
})
