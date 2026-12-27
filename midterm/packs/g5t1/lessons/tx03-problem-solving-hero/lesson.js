// A hero finds the cause, thinks of a fix, tests it, and tries again. The text: book pages 25 and 26. School questions: sheet pages 8 and 13.
const toy=L=>L.full(table+towers)+layer(L,'bent',bentDeck)+layer(L,'flat',flatDeck,false)+layer(L,'block',block,false)+layer(L,'bus',bus)
const weak=L=>{L.show('bent',1);L.show('flat',0);L.show('block',0);at(L,'bus',0,39);at(L,'block',0,0)}
course({id:'tx03',order:113,title:'How a hero fixes a problem',label:'بَطَلُ حَلِّ الْمُشْكِلَاتِ',page:'ar7',practicePages:["ar7","ar8","ar13","ar32"],
 cover:cover(table+towers+flatDeck+block+bus),
 asks:{guess:'Where does the bridge need help?',use:'Which plan fixes the cause',fresh:'The hole in the net'},names:{ends:'At the ends',mid:'In the middle',more:'Open the tap more',soft:'Stop, I am bad at this'},
 listen:'“A hero looks for the cause. He thinks of a fix, he tries it, and if it does not work he tries another one.”',
 guess:{stage:L=>L.full(table+towers+bentDeck+g(0,39,bus)),buttons:{ends:'At the ends',mid:'In the middle'},right:'mid',ask:'en-tx03Guess'},
 test:{stage:toy,say:'Put a block where it bends, then test it.',button:'Add the block',line:'en-tx03Try',set:weak,move:L=>[go(L,'block',[0,150],[0,0],200,1000),go(L,'bus',[0,0],[158,0],2400,4000)],
  cues:[[200,L=>L.show('block',1)],[1000,L=>{L.show('bent',0);L.show('flat',1);at(L,'bus',0,0)}],[4000,L=>at(L,'bus',158,0)]]},
 scene:L=>L.full(river+cape)+layer(L,'he',boy(92,112,1)),
 story:[
  {art:wrapper(280,226,.8,14)+wrapper(306,244,.7,-24)+glass,line:'en-tx03S1',say:'ar-tx03S1',words:[['كُلُّ مُشْكِلَةٍ','every problem'],['لَهَا سَبَبٌ','has a cause']]},
  {art:sign('Use the bin',242,92)+bin(346,148,1),line:'en-tx03S2',say:'ar-tx03S2',words:[['فَكِّرْ','think'],['جَرِّبِ الْحَلَّ','try the solution']]},
  {art:girl(470,112,1)+tick(412,60,1),line:'en-tx03S3',say:'ar-tx03S3',words:[['إِنْ لَمْ يَنْجَحْ','if it does not work'],['فَانْتَقِلْ لِحَلٍّ آخَرَ','go to another solution']]}
 ],idea:'en-tx03Idea',
 use:{stage:L=>L.full(field+puddle+hose)+layer(L,'lake',lake,false)+layer(L,'spray',spray)+layer(L,'patch',patch,false)+layer(L,'dry',beds(true))+layer(L,'green',beds(false),false),
  ask:'en-tx03Use',buttons:{fix:'Close the hole and see if the water arrives',more:'Open the tap more'},kind:'one',right:'fix',wrong:'en-tx03UseNo',yes:'en-tx03UseYes',oops:L=>L.show('lake',1),
  set:L=>{L.show('lake',0)},cues:[[300,L=>{L.show('patch',1);L.show('spray',0)}],[1600,L=>{L.show('green',1);L.show('dry',0)}]]},
 fresh:{stage:L=>L.full(pitch+goal(280,130,1.9,g(0,0,hole,.55))+ball(404,250,1.1)+boy(110,150,1))+layer(L,'knot',knot,false),ask:'en-tx03Fresh',buttons:{tie:'Think of another way and try it',soft:'Stop. I am bad at this'},kind:'one',right:'tie',wrong:'en-tx03FreshNo',yes:'en-tx03FreshYes',cues:[[300,L=>L.show('knot',1)]]},
 school:[
  {page:8,lines:['مَن هو البَطل الحقيقي كما فهمتَ من الدرس؟'],hear:'ar-tx03Q1',mean:'en-tx03Means1',intro:'en-tx03Strips',strips:[['البطل الحقيقي هو مَن يرى في المشكلة فرصةً للتفكير،','the real hero sees a problem as a chance to think','ar-tx03A'],['ويجد لها حلًّا بذكاء وحكمة.','and finds a clever and wise solution','ar-tx03B']],names:['What he sees','What he finds'],source:'There is no printed answer. This is one good answer, from the text in your Arabic book, page 25.'},
  {page:13,lines:['ما خُطوات حلِّ المُشكِلات مِن وجهة نظرك؟'],hear:'ar-tx03Q2',mean:'en-tx03Means2',strips:[['أحدّد المشكلة وأسبابها،','I name the problem and its causes','ar-tx03C'],['وأفكّر في حلول، ثمّ أجرّب حلًّا.','I think of solutions, then I try one','ar-tx03D'],['إن لم ينجح أجرّب غيره، وأشارك الآخرين ما تعلّمته.','if it does not work I try another, and I share what I learned','ar-tx03E']],names:['First','Then','If it fails'],source:'One good answer, from your Arabic book, pages 25 and 26. It asks what you think, so yours can be different.'}
 ],
 later:{page:13,lines:['اذكر مُشكلة تعرَّضت لها في المدرسة أو المنزل، ثم اعرض كيف قمتَ بحلِّها.'],mean:'en-tx03Later',strips:[['أراد فريقان اللعب في الملعب نفسه وقت الفُسحة.','two teams wanted to play on the same pitch at break','ar-tx03F'],['اقترحتُ أن نقسمه نصفين، فلعب الفريقان معًا دون خلاف.','I said we should split it in two, so both teams played without a fight','ar-tx03G']],names:['The problem','What I did'],source:'This is only an example. Write about a problem that you really solved.'}
})
