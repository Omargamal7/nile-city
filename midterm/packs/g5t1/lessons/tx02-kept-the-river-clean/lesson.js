// He kept the river clean, let the water flow, and gave. The text: book page 10. School questions: sheet pages 4 and 6.
const garden=L=>L.full(land+pipe(160)+pipe(410)+bed(160)+bed(410)+water1+row(160,false))+layer(L,'w2',water2,false)+layer(L,'brick',brick)+layer(L,'dry',row(410,true))+layer(L,'green',row(410,false),false)
const shut=L=>{at(L,'brick',0,0);L.show('w2',0);L.show('green',0);L.show('dry',1)}
course({id:'tx02',order:112,title:'I kept the river clean',label:'لَمْ أُلَوِّثْ مَاءَ النَّهْرِ',page:'ar4',practicePages:["ar4","ar5","ar6"],
 cover:cover(river+old(130,112,1)+loaf(236,150,1)+girl(420,112,.9)),
 asks:{guess:'Will the second garden get water?',use:'The same kindness',fresh:'The spare bottle'},names:{yes:'Yes',no:'No',keep:'I took nothing from you',sorry:'He is sorry that he did it'},
 listen:'“He did not hurt the river. He let the water go to others, and he gave food and water.”',
 guess:{stage:garden,buttons:{yes:'Yes, it will',no:'No, it stays dry'},right:'no',ask:'en-tx02Guess'},
 test:{say:'Take the brick away and watch the water.',button:'Lift the brick',line:'en-tx02Try',set:shut,move:L=>[go(L,'brick',[0,0],[0,-104],200,1000)],
  cues:[[1000,L=>{at(L,'brick',0,-104);L.show('w2',1)}],[2300,L=>{L.show('green',1);L.show('dry',0)}]]},
 scene:L=>L.full(river)+layer(L,'he',old(110,108,1)),
 story:[
  {art:tick(300,234,1.1),line:'en-tx02S1',say:'ar-tx02S1',words:[['لَمْ أُلَوِّثْ','I did not pollute'],['مَاءَ النَّهْرِ','the water of the river']]},
  {art:edge('M330 234H420M402 218 422 234 402 250','#fffdf4',9),line:'en-tx02S2',say:'ar-tx02S2',words:[['لَمْ أَمْنَعِ الْفَيَضَانَ','I did not stop the flood'],['فِي مَوْسِمِهِ','in its season']]},
  {art:loaf(230,138,1)+girl(330,104,.85)+boy(470,104,.85)+bottle(404,126,.7),line:'en-tx02S3',say:'ar-tx02S3',words:[['أَعْطَيْتُ الْخُبْزَ لِلْجَوْعَى','I gave bread to the hungry'],['وَأَعْطَيْتُ الْمَاءَ لِلْعَطْشَى','and water to the thirsty']]}
 ],idea:'en-tx02Idea',
 use:{stage:L=>L.full(pitch+ball(280,268,1))+layer(L,'me',boy(150,146,1.05))+layer(L,'you',person(410,146,1.05,1,'#fa684e','#c9412a'))+layer(L,'roll1',roll(212,136))+layer(L,'roll2',roll(212,166)),set:L=>at(L,'roll2',0,0),
  ask:'en-tx02Use',buttons:{give:'Give one to my teammate',keep:'Say: I took nothing from you'},kind:'one',right:'give',wrong:'en-tx02UseNo',yes:'en-tx02UseYes',move:L=>[go(L,'roll2',[0,0],[136,-24],200,1200)],cues:[[1200,L=>at(L,'roll2',136,-24)]]},
 fresh:{stage:L=>L.full(river)+layer(L,'man',person(280,120,1.15,2,'#fffdf4','#d5dbe6')),ask:'en-tx02Fresh',buttons:{clean:'He kept the river clean',sorry:'He is sorry that he did it'},kind:'one',right:'clean',wrong:'en-tx02FreshNo',yes:'en-tx02FreshYes'},
 // Source-anchored Nile Newsroom evidence practice; school prompts and voice remain unchanged.
 practiceLabel:'Practice in Nile Newsroom',
 games:[{game:'mine',items:["tx02-nile-negation","tx02-nile-kindness"],label:'Nile Newsroom'}],
 school:[
  {page:4,lines:['بم اعترف المصري القديم؟'],hear:'ar-tx02Q1',mean:'en-tx02Means1',intro:'en-tx02Strips',strips:[['اعترف بأنه لم يلوّث ماء النهر،','he said that he did not pollute the river','ar-tx02A'],['ولم يمنع الفيضان في موسمه، ولم يحجز الماء الجاري،','he did not stop the flood or hold back the running water','ar-tx02B'],['وأعطى الخبز للجوعى والماء للعطشى.','and he gave bread to the hungry and water to the thirsty','ar-tx02C']],names:['The river','The flood','What he gave'],source:'There is no printed answer. This is one good answer, from the text in your Arabic book, page 10.'},
  {page:6,lines:['ما صفات المصري القديم كما فهمتَ من النص؟'],hear:'ar-tx02Q2',mean:'en-tx02Means2',strips:[['كان كريمًا رحيمًا،','he was generous and kind','ar-tx02D'],['يحافظ على ماء النهر ويساعد المحتاجين.','he takes care of the river and helps people in need','ar-tx02E']],names:['What he is like','How we know'],source:'There is no printed answer. This is one good answer, from the text in your Arabic book, page 10.'}
 ],
 later:{page:5,lines:['في رأيك ما واجبنا نحو نهر النيل؟'],mean:'en-tx02Later',strips:[['نحمي مياهه من التلوّث','we protect its water from pollution','ar-tx02F'],['ونستخدم منها قدر حاجتنا.','and use only what we need','ar-tx02G']],names:['Keep it clean','Do not waste it'],source:'One good answer. It asks what you think, so your own answer can be different.'}
})
