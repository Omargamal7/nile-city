// Each culture brings something of its own. The text: book pages 102 and 103. School questions: sheet pages 23, 24 and 30.
const start=L=>{['c','k','j'].forEach(k=>at(L,k,0,0));L.show('frame',0)}
course({id:'tx10',order:120,title:'What makes the world beautiful?',label:'كَيْفَ يُصْبِحُ الْعَالَمُ أَجْمَلَ؟',page:'ar23',practicePages:["ar23","ar24","ar25","ar30"],
 cover:cover(stalls+cloth(100,146,1.1)+kimono(280,150,1.1)+jug(460,156,1.1)),
 asks:{guess:'Can they make one picture?',use:'Two classes, two skills',fresh:'Who helps the new cook?'},names:{yes:'Yes',no:'No, too different',same:'Everyone makes the same pot',one:'Only the baker'},
 listen:'“Every culture has its own customs, clothes, language and things it makes. Together they make something more beautiful.”',
 guess:{stage:L=>L.full(stalls+cloth(100,146)+kimono(280,150)+jug(460,156)),buttons:{yes:'Yes, together',no:'No, too different'},right:'yes',ask:'en-tx10Guess'},
 test:{stage:L=>L.full(stalls)+layer(L,'frame',frame,false)+layer(L,'c',cloth(100,146))+layer(L,'k',kimono(280,150))+layer(L,'j',jug(460,156)),say:'Bring all three to the middle.',button:'Put them in one frame',line:'en-tx10Try',set:start,
  move:L=>[go(L,'c',[0,0],[72,0],700,1700),go(L,'j',[0,0],[-72,-6],700,1700)],cues:[[300,L=>L.show('frame',1)],[1700,L=>{at(L,'c',72,0);at(L,'j',-72,-6)}]]},
 scene:L=>L.full(stalls+cloth(100,132,.9)+kimono(280,134,.9)+jug(460,140,.9)),
 story:[
  {art:boy(190,176,.95)+person(108,170,1.05,1,'#335c9b','#1f3d6d'),line:'en-tx10S1',say:'ar-tx10S1',words:[['كُلَّ ثَقَافَةٍ','every culture'],['لَهَا عَادَاتُهَا الْخَاصَّةُ','has its own customs']]},
  {art:tick(100,56,.8)+tick(280,56,.8)+tick(460,56,.8),line:'en-tx10S2',say:'ar-tx10S2',words:[['وَمَلَابِسُهَا','and its clothes'],['وَلُغَتُهَا','and its language'],['وَمُنْتَجَاتُهَا','and its products']]},
  {art:heart(370,146,.95),line:'en-tx10S3',say:'ar-tx10S3',words:[['عِنْدَمَا نَحْتَرِمُ اخْتِلَافَاتِنَا','when we respect our differences'],['يُصْبِحُ الْعَالَمُ أَجْمَلَ','the world becomes more beautiful']]}
 ],idea:'en-tx10Idea',
 use:{stage:L=>L.full(room+girl(86,130,1.05)+boy(474,130,1.05))+layer(L,'b',basket(190,180,1))+layer(L,'p',pot(370,190,1))+layer(L,'pp',pot(190,190,1),false)+layer(L,'mix',pot(280,154,.95)+plantIn(280,106,.9)+basket(280,180,1.2),false),
  set:L=>{L.show('b',1);L.show('p',1);L.show('pp',0);L.show('mix',0)},ask:'en-tx10Use',buttons:{both:'A woven basket that holds a pot',same:'Everyone makes the same pot'},kind:'one',right:'both',wrong:'en-tx10UseNo',yes:'en-tx10UseYes',oops:L=>{L.show('b',0);L.show('pp',1)},cues:[[600,L=>{L.show('b',0);L.show('p',0);L.show('mix',1)}]]},
 fresh:{stage:L=>L.full(room+person(100,130,1.05,0,'#fffdf4','#d5dbe6')+girl(460,130,1.05)+g(100,82,p('M-30-10Q-44-36-14-40 0-56 16-40 44-36 30-10Z','#fff'),1.05)+label('baker',100,266)+label('artist',460,266)+r(200,110,160,106,'#fffdf4',5))+layer(L,'q',text('?',280,180,48))+layer(L,'steps',edge('M280 118V208','#152b50',3)+p('M214 176Q214 146 240 146T266 176Z','#f0c27a',3)+edge('M224 192H258','#8a5a3c',5)+p('M294 184Q292 140 322 140T346 184Z','#c98242',3)+edge('M308 158 314 166M324 154 330 162','#8a4a1c',4),false),ask:'en-tx10Fresh',buttons:{both:'Both: one shows, one draws the steps',one:'Only the baker'},kind:'one',right:'both',wrong:'en-tx10FreshNo',yes:'en-tx10FreshYes',cues:[[300,L=>{L.show('q',0);L.show('steps',1)}]]},
 school:[
  {page:23,lines:['اذكر بعض أوجه الاختلاف بين الناس كما فهمتَ من الفِقْرة.'],hear:'ar-tx10Q1',mean:'en-tx10Means1',intro:'en-tx10Strips',strips:[['تختلف العادات والملابس','customs and clothes are different','ar-tx10A'],['واللغات والمنتجات التقليديّة.','and languages and traditional products too','ar-tx10B']],names:['Two differences','Two more'],source:'There is no printed answer. This is one good answer, from the text in your Arabic book, page 103.'},
  {page:24,lines:['في رأيك: كيف يمكِن أن يساعد اختلاف تفكيرنا وصفاتنا في تقدُّم بلدنا الحبيب مصر؟'],hear:'ar-tx10Q2',mean:'en-tx10Means2',strips:[['قد يقترح أحدنا فكرةً لتوفير الماء،','one of us may have an idea for saving water','ar-tx10C'],['ويصمّم آخر وسيلةً لتنفيذها،','another one designs a way to do it','ar-tx10D'],['فيفيد العمل المشترك مصر.','so the teamwork helps Egypt','ar-tx10E']],names:['One person','Another person','The result'],source:'This is only an example. The question asks what you think.'}
 ],
 later:{page:30,lines:['ما الذي يميِّز شعبًا عن آخَر كما فهمتَ من النص؟'],mean:'en-tx10Later',strips:[['لكلّ شعب عاداته الخاصّة وملابسه المميّزة','every people has its own customs and special clothes','ar-tx10F'],['ولغته الجميلة ومنتجاته التقليديّة.','its beautiful language and its traditional products','ar-tx10G']],names:['Two things','Two more'],source:'One good answer, from the text in your Arabic book, page 103.'}
})
