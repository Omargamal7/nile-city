// The poet calls everyone his brother. The poem: book page 86. School questions: sheet pages 20 and 33.
const look=L=>L.full(pitch+ball(500,262,1.1)+fallen+helper)+layer(L,'close',close)
course({id:'tx08',order:118,title:'My brother, everywhere',label:'أَخِي الْإِنْسَانَ',page:'ar20',practicePages:["ar20","ar21","ar22","ar33"],
 cover:cover(world+crowd.map(([x,c,i])=>person(x,130,.95,i,c,'#152b50')).join('')+heart(280,110,1.4)),
 asks:{guess:'Are they on the same team?',use:'The visitor at lunch',fresh:'The oranges'},names:{same:'The same team',other:'Different teams',wait:'Wait for his friends',walk:'Walk past'},
 listen:'“He does not mean his own brother. He means every person, from east to west.”',
 guess:{stage:L=>L.full(close),buttons:{same:'The same team',other:'Different teams'},right:'other',ask:'en-tx08Guess'},
 test:{stage:look,say:'Step back and see who they are.',button:'Step back',line:'en-tx08Try',set:L=>L.show('close',1),cues:[[300,L=>L.show('close',0)]]},
 scene:L=>L.full(world),
 story:[
  {art:crowd.map(([x,c,i])=>person(x,124,.9,i,c,'#152b50')).join(''),line:'en-tx08S1',say:'ar-tx08S1',words:[['أَخِي','my brother'],['فِي الْعَالَمِ الْوَاسِعِ','in the wide world']]},
  {art:g(190,40,hands,.33),line:'en-tx08S2',say:'ar-tx08S2',words:[['أَمُدُّ يَدِي','I hold out my hand'],['فَصَافِحْهَا','so shake it']]},
  {art:heart(280,40,1.2),line:'en-tx08S3',say:'ar-tx08S3',words:[['مَعًا لِنَعِيشَ','together, so that we live'],['إِخْوَانَا','as brothers']]}
 ],idea:'en-tx08Idea',
 use:{stage:L=>L.full(room+boy(100,130,1.05)+girl(204,130,1.05))+layer(L,'new',person(490,140,1.05,1,'#2a9d6f','#1c6e4e'))+layer(L,'table',r(30,196,346,84,'#c98242',8)+[100,204,306].map(x=>g(x,186,p('M-24 0H24L17 11H-17Z','#fffdf4',3)+o(0,-3,17,6,'#ffb01f',3))).join('')),set:L=>at(L,'new',0,0),
  ask:'en-tx08Use',buttons:{wave:'Make room and wave to him',wait:'Wait for his friends to come'},kind:'one',right:'wave',wrong:'en-tx08UseNo',yes:'en-tx08UseYes',move:L=>[go(L,'new',[0,0],[-184,-10],200,1300)],cues:[[1300,L=>at(L,'new',-184,-10)]]},
 fresh:{stage:L=>L.full(field+bag+oranges+teacher(470,130,1.1,1)+boy(90,130,1))+layer(L,'thanks',bubble(400,46,140,50,text('Thank you!',0,8,23),1),false),ask:'en-tx08Fresh',buttons:{help:'Help to pick them up',walk:'Walk past. I do not know him'},kind:'one',right:'help',wrong:'en-tx08FreshNo',yes:'en-tx08FreshYes',cues:[[300,L=>L.show('thanks',1)]]},
 school:[
  {page:20,lines:['لماذا جئنا إلى الدنيا كما فهمتَ من النص؟'],hear:'ar-tx08Q1',mean:'en-tx08Means1',intro:'en-tx08Strips',strips:[['لِنعيش إخوانًا متحابّين،','to live as brothers who love each other','ar-tx08A'],['ونتعاون ونسعد بالحياة معًا.','and to help each other and enjoy life together','ar-tx08B']],names:['How we live','What we do together'],source:'There is no printed answer. This is one good answer, from the poem in your Arabic book, page 86.'},
  {page:20,lines:['ماذا يمكن أن يحدُث لو عمِلْنا بما يدعو إليه الشاعر؟'],hear:'ar-tx08Q2',mean:'en-tx08Means2',strips:[['ينتشر الحب والتعاون،','love and teamwork spread','ar-tx08C'],['ونسعد معًا،','and we are happy together','ar-tx08D'],['وتصبح دنيانا كأنها جنة.','and our world becomes like Paradise','ar-tx08E']],names:['What spreads','How we feel','What our world becomes'],source:'One good answer, from the poem in your Arabic book, page 86.'}
 ],
 later:{page:33,lines:['ما الفكرة الرئيسة للأبيات؟'],mean:'en-tx08Later',strips:[['الدعوة إلى المحبّة والأخوّة والتعاون بين الناس','he calls people to love, brotherhood and teamwork','ar-tx08F'],['لإسعاد الجميع.','to make everyone happy','ar-tx08G']],names:['What he asks for','Why'],source:'One good answer, from the poem in your Arabic book, page 86.'}
})
