// Different jobs, equal people. The poem: book page 132. School questions: sheet pages 28, 30 and 31.
const start=L=>{at(L,'roof',0,0);L.show('in',1);L.show('pool',1)}
course({id:'tx12',order:122,title:'Walls need a roof',label:'جَمَالُ التَّنَوُّعِ',page:'ar28',practicePages:["ar28","ar29","ar30","ar31"],
 cover:cover(grey+walls+roof+rainOut+boy(60,176,.85)+girl(500,176,.85)),
 asks:{guess:'Can walls alone keep the rain out?',use:'Two painters, one picture',fresh:'The covered letter'},names:{yes:'Yes',no:'No',away:'Paint only in green'},
 listen:'“People are like the walls and the roof. They are different, they need each other, and they are equal.”',
 guess:{stage:L=>L.full(grey+walls+pool+rainIn+rainOut),buttons:{yes:'Yes, they can',no:'No, they need help'},right:'no',ask:'en-tx12Guess'},
 test:{stage:L=>L.full(grey+walls+rainOut)+layer(L,'pool',pool)+layer(L,'in',rainIn)+layer(L,'roof',g(0,-150,roof)),say:'Something is missing. Put it on.',button:'Put the roof on',line:'en-tx12Try',set:start,move:L=>[go(L,'roof',[0,0],[0,150],200,1200)],
  cues:[[1200,L=>{at(L,'roof',0,150);L.show('in',0)}],[2200,L=>L.show('pool',0)]]},
 scene:L=>L.full(field),
 story:[
  {art:easel(126,green+blue),line:'en-tx12S1',say:'ar-tx12S1',words:[['مَا بَيْنَ لَوْنٍ وَلَوْنٍ','from one colour to another'],['لَوْحَةٌ كَمُلَتْ','a painting became complete']]},
  {art:boy(270,140,.9)+girl(364,140,.9)+edge('M292 164 342 164','#152b50',15)+edge('M292 164 316 164','#e89b60',9)+edge('M318 164 342 164','#b76a48',9),line:'en-tx12S2',say:'ar-tx12S2',words:[['تَكَاتَفُوا','help each other'],['يَدًا بِيَدٍ','hand in hand']]},
  {art:g(330,110,walls+roof,.5),line:'en-tx12S3',say:'ar-tx12S3',words:[['كَمَا الْجُدْرَانُ وَالسُّقُفُ','like the walls and the roofs'],['لَا تَمْيِيزَ بَيْنَهُمُ','nobody is treated as less']]}
 ],idea:'en-tx12Idea',
 use:{stage:L=>L.full(room+boy(80,140,1.05)+girl(480,140,1.05)+easel(280,''))+layer(L,'g',easel(280,green),false)+layer(L,'gb',easel(280,green+blue),false),set:L=>{L.show('g',0);L.show('gb',0)},
  ask:'en-tx12Use',buttons:{both:'Paint green fields and blue water',away:'Paint only in green'},kind:'one',right:'both',wrong:'en-tx12UseNo',yes:'en-tx12UseYes',oops:L=>L.show('g',1),cues:[[300,L=>L.show('gb',1)]]},
 fresh:{stage:L=>L.full(pitch)+layer(L,'part',letters(1))+layer(L,'all',letters(0),false),ask:'en-tx12Fresh',buttons:{no:'No, every letter counts',yes:'Yes, three are enough'},right:'no',wrong:'en-tx12FreshNo',yes:'en-tx12FreshYes',cues:[[300,L=>L.show('all',1)]]},
 practiceLabel:'Practice in Nile Newsroom',
 games:[{game:'mine',items:["tx12-colours-picture","tx12-equal-parts"],label:'Nile Newsroom'}],
 school:[
  {page:28,lines:['كيف يرى الشاعر اختلاف الأذواق؟'],hear:'ar-tx12Q1',mean:'en-tx12Means1',intro:'en-tx12Strips',strips:[['يراه سببًا للألفة والتكامل بين الناس،','he sees it as a reason why people get along and complete each other','ar-tx12A'],['مثل الألوان المختلفة التي تُكمل لوحة الطبيعة.','like the different colours that complete the painting of nature','ar-tx12B']],names:['What it does','Like what?'],source:'There is no printed answer. This is one good answer, from the poem in your Arabic book, page 132.'},
  {page:30,lines:['ماذا يطلب الشاعر في البيتين السابقين؟'],hear:'ar-tx12Q2',mean:'en-tx12Means2',strips:[['أن نتعاون يدًا بيد،','that we work together, hand in hand','ar-tx12C'],['ونساعد بعضنا بعضًا،','help each other','ar-tx12D'],['ونعامل الناس بالمساواة دون تمييز.','and treat all people as equals','ar-tx12E']],names:['First','Then','And also'],source:'One good answer. The two lines are the last two of the poem, your Arabic book, page 132.'}
 ],
 later:{page:31,lines:['ما القِيَم التي تضمَّنها النص؟'],mean:'en-tx12Later',strips:[['احترام الاختلاف والتعاون','respect for differences, and teamwork','ar-tx12F'],['والاتحاد والمساواة وعدم التمييز.','standing together, being equal, and nobody treated as less','ar-tx12G']],names:['Two values','More values'],source:'One good answer, from the poem in your Arabic book, page 132.'}
})
