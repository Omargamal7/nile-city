// A message has arrived when the other one understands it. The text: book page 147. School questions: sheet pages 22 and 31.
const play=L=>L.full(pitch+noise+spot(110)+spot(462))+layer(L,'mate',mate)+layer(L,'ball',ball(300,264,1.25))+layer(L,'thumb',thumb,false)
const start=L=>{at(L,'mate',0,0);at(L,'ball',0,0);L.show('thumb',0)}
course({id:'tx05',order:115,title:'Can you talk without words?',label:'جِسْرُ التَّوَاصُلِ',page:'ar22',practicePages:["ar22","ar31"],
 cover:cover(sea+island(110)+island(450)+bridge+boy(110,120,.9)+girl(450,120,.9)),
 asks:{guess:'Where does the teammate want the ball?',use:'The face on the silent call',fresh:'The quiet friend'},names:{left:'To the left',right:'To the right',build:'Go on building',fine:'He said nothing, so he is fine'},
 listen:'“We can talk with words, with signals and with the face. Even silence can say something.”',
 guess:{stage:play,buttons:{left:'To the left',right:'To the right'},right:'left',ask:'en-tx05Guess'},
 test:{say:'Pass the ball where the hand points.',button:'Pass the ball',line:'en-tx05Try',set:start,move:L=>[go(L,'ball',[0,0],[-190,-16],200,1300),go(L,'mate',[0,0],[-70,0],700,1700)],
  cues:[[1300,L=>at(L,'ball',-190,-16)],[1700,L=>at(L,'mate',-70,0)],[2400,L=>L.show('thumb',1)]]},
 scene:L=>L.full(sea+island(110)+island(450)+boy(110,122,.9)+girl(450,122,.9)),
 story:[
  {art:text('?',280,176,70),line:'en-tx05S1',say:'ar-tx05S1',words:[['فِي جَزِيرَةٍ','on an island'],['مُنْفَرِدًا','all alone']]},
  {art:flat('<rect x="240" y="116" width="80" height="66" fill="#bfeaf7"/>')+bridge,line:'en-tx05S2',say:'ar-tx05S2',words:[['التَّوَاصُلُ هُوَ الْجِسْرُ','communication is the bridge'],['الَّذِي يَرْبِطُ بَيْنَ النَّاسِ','that connects people']]},
  {art:words+smile+wave,line:'en-tx05S3',say:'ar-tx05S3',words:[['بِالْكَلِمَاتِ','with words'],['أَوِ الْإِشَارَاتِ','or signals'],['أَوْ بِتَعْبِيرَاتِ الْوَجْهِ','or with the face']]}
 ],idea:'en-tx05Idea',
 use:{stage:L=>L.full(room+desk+laptop(150,182,1.5,g(12,0,face(false),1.1)))+layer(L,'tower',tower(400,228,9))+layer(L,'fall',fallen,false)+layer(L,'good',tower(400,228,0)+g(150,182,g(12,0,face(true),1.1),1.5),false),
  set:L=>{L.show('tower',1);L.show('fall',0);L.show('good',0)},ask:'en-tx05Use',buttons:{ask:'Ask: what is wrong?',build:'No words, so I go on building'},kind:'one',right:'ask',wrong:'en-tx05UseNo',yes:'en-tx05UseYes',oops:L=>{L.show('tower',0);L.show('fall',1)},cues:[[900,L=>{L.show('tower',0);L.show('good',1)}]]},
 fresh:{stage:L=>L.full(pitch+g(440,120,edge('M-60 70V-40H60V70','#fff',8))+ball(500,262,1.2)+boy(120,146,1)+g(300,190,p('M-34 22Q-40-16-6-26 30-30 36 4L40 22Z','#7552db')+o(14,-34,24,23,'#d98552')+p('M-10-40Q-6-64 20-60 42-52 38-34 24-46-10-40Z','#332943')+edge('M18-26Q24-31 30-26','#152b50',3.5),1.2))+layer(L,'talk',bubble(170,56,150,50,text('Are you OK?',0,8,22),-1),false),ask:'en-tx05Fresh',buttons:{ask:'Ask: are you OK?',fine:'He said nothing, so he is fine'},kind:'one',right:'ask',wrong:'en-tx05FreshNo',yes:'en-tx05FreshYes',cues:[[200,L=>L.show('talk',1)]]},
 practiceLabel:'Practice in Nile Newsroom',
 games:[{game:'mine',items:["tx05-bridge-meaning","tx05-communication-methods"],label:'Nile Newsroom'}],
 school:[
  {page:22,lines:['لماذا لا يستطيع الإنسان العيش بلا أهل أو أصدقاء؟'],hear:'ar-tx05Q1',mean:'en-tx05Means1',intro:'en-tx05Strips',strips:[['لأنّ الإنسان خُلِقَ ليعيش في مجتمع،','because people were made to live together','ar-tx05A'],['يتبادل فيه الفِكَر والمشاعر مع الآخرين','where they share ideas and feelings with others','ar-tx05B'],['ويتعاون معهم.','and work together','ar-tx05C']],names:['Why','What we share','What we do'],source:'There is no printed answer. This is one good answer, from the text in your Arabic book, page 147.'},
  {page:31,lines:['أكمِل: من وسائل التواصل: .......... و.......... و..........'],hear:'ar-tx05Q2',mean:'en-tx05Means2',strips:[['الكلمات','words','ar-tx05D'],['والإشارات','and signals','ar-tx05E'],['وتعبيرات الوجه.','and what the face shows','ar-tx05F']],names:['One','Two','Three'],source:'One good answer. The three ways stand in the text, your Arabic book, page 147. The word «و» is already printed on the sheet.'}
 ],
 later:{page:31,lines:['الصمت قد يعبِّر عن مشاعر صاحبه.'],mean:'en-tx05Later',strips:[['صح','true: silence can show how someone feels','ar-tx05G']],names:['Right or wrong?'],source:'The text says the same: your Arabic book, page 147.'}
})
