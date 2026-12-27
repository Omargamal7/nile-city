// As the way of sending changes, the wait gets shorter. The text: book pages 71 and 72. School questions: sheet pages 17 and 18.
course({id:'tx07',order:117,title:'A letter jumps through time',label:'الرِّسَالَةُ عَبْرَ الزَّمَنِ',page:'ar17',practicePages:["ar17","ar18","ar19","ar20"],
 cover:cover(hills+pigeon(150,90,1.4)+postman(320,130,1.05)+laptop(464,190,.95,paper(0,-9,.8))),
 asks:{guess:'Where does the note ride?',use:'The news must be fast',fresh:'The museum label'},names:{foot:'On its foot',beak:'In its beak',post:'Post a letter',months:'months'},
 listen:'“First a pigeon, then a postman, then email. Months became seconds.”',
 guess:{stage:L=>L.full(hills+pigeon(230,120,2,false)+note(420,232,1.4)),buttons:{foot:'On the pigeon’s foot',beak:'In the pigeon’s beak'},right:'foot',ask:'en-tx07Guess'},
 test:{stage:L=>L.full(rows)+layer(L,'mon',months,false)+layer(L,'sec',seconds,false),say:'Send the same news in two ways. How long is the wait?',button:'Send both',line:'en-tx07Try',
  set:L=>{L.show('mon',0);L.show('sec',0)},cues:[[300,L=>L.show('mon',1)],[2600,L=>L.show('sec',1)]]},
 scene:L=>L.full(hills),
 story:[
  {art:pigeon(96,70,1.25),line:'en-tx07S1',say:'ar-tx07S1',words:[['مَرْبُوطَةً بِقَدَمِ','tied to the foot of'],['حَمَامَةٍ زَاجِلَةٍ','a carrier pigeon']]},
  {art:door(356,204)+postman(262,164,1),line:'en-tx07S2',say:'ar-tx07S2',words:[['فِي حَقِيبَةِ','in the bag of'],['سَاعِي بَرِيدٍ شُجَاعٍ','a brave postman']]},
  {art:laptop(474,214,.95,paper(0,-9,.8))+p('M470 60 446 108H468L456 146 498 92H476L488 60Z','#ffd23f'),line:'en-tx07S3',say:'ar-tx07S3',words:[['أَسْرَعَ مِنَ الْبَرْقِ','faster than lightning'],['خِلَالَ ثَوَانٍ','within seconds']]}
 ],idea:'en-tx07Idea',
 use:{stage:L=>L.full(field+house(450,140,1.35)+boy(96,120,1)+clock(200,62,1.2)+label('10 minutes',306,62))+layer(L,'mail',paper(180,150,1.1)),set:L=>at(L,'mail',0,0),
  ask:'en-tx07Use',buttons:{mail:'Send an email',post:'Post a letter'},right:'mail',wrong:'en-tx07UseNo',yes:'en-tx07UseYes',move:L=>[go(L,'mail',[0,0],[250,-6],200,800)],cues:[[800,L=>at(L,'mail',250,-6)]]},
 fresh:{stage:L=>L.full(room+r(170,214,220,60,'#c9d8ee',6,4)+laptop(280,166,1.2,paper(0,-9,.8))+sign('Email',88,110)),ask:'en-tx07Fresh',buttons:{sec:'<span lang="ar">ثَوَانٍ</span><small>seconds</small>',months:'<span lang="ar">أَشْهُرًا</span><small>months</small>'},right:'sec',wrong:'en-tx07FreshNo',yes:'en-tx07FreshYes'},
 practiceLabel:'Practice in Nile Newsroom',
 games:[{game:'mine',items:["tx07-postman-bag","tx07-lightning-speed"],label:'Nile Newsroom'}],
 school:[
  {page:17,lines:['اكتب وسيلتَين للاتصال بين البَشر من خلال فَهْمك للنص.'],hear:'ar-tx07Q1',mean:'en-tx07Means1',intro:'en-tx07Strips',strips:[['الحمام الزاجل','carrier pigeons','ar-tx07A'],['وساعي البريد.','and the postman','ar-tx07B']],names:['The first way','The second way'],source:'There is no printed answer. This is one good answer, from the text in your Arabic book, page 71.'},
  {page:18,lines:['متى أصبحت سرعة وصول الرسالة أسرع من البرق، كما فهمت من النص؟'],hear:'ar-tx07Q2',mean:'en-tx07Means2',strips:[['عندما انتقلت الرسالة إلى شاشة الحاسوب','when the letter moved to the computer screen','ar-tx07C'],['مع ظهور البريد الإلكترونيّ.','when email came','ar-tx07D']],names:['Where it moved','What came'],source:'One good answer, from the text in your Arabic book, page 72.'}
 ],
 later:{page:17,lines:['تطور الرسائل لم يكن وليد اللحظة.'],mean:'en-tx07Later',strips:[['صواب','true: it did not happen in one moment','ar-tx07E']],names:['Right or wrong?'],source:'The text shows the steps: pigeon, postman, computer. Your Arabic book, pages 71 and 72.'}
})
