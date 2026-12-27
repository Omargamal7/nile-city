// The poet paints pictures with words. The poem: book page 40. School questions: sheet page 11.
const chain=L=>L.full(land+loom(346,150)+shirt(490,150,1.15))+layer(L,'gap',gap)+layer(L,'cotton',cotton(182,150,1),false)+layer(L,'wet',wetLine,false)+layer(L,'thread',thread,false)
const open=L=>{L.show('gap',1);['cotton','wet','thread'].forEach(k=>L.show(k,0));at(L,'cotton',0,0)}
course({id:'tx04',order:114,title:'Can a river make a shirt?',label:'حِكَايَةُ عَطَاءٍ',page:'ar9',practicePages:["ar9","ar10","ar11","ar12","ar13"],
 cover:cover(river+cotton(120,120,1.1)+loom(280,110,.95)+shirt(450,110,1.2)),
 asks:{guess:'How does the river help?',use:'The paint on the banks',fresh:'The garden is a rainbow'},names:{water:'It waters a plant',weave:'It weaves the cloth',tins:'The hot sun',sky:'It has just rained there'},
 listen:'“The river does not weave. It waters the cotton, and cotton becomes clothes. The poet says it like a picture.”',
 guess:{stage:chain,buttons:{water:'It waters a plant',weave:'It weaves the cloth'},right:'water',ask:'en-tx04Guess'},
 test:{say:'What grows here, between the river and the loom?',button:'Plant the cotton',line:'en-tx04Try',set:open,move:L=>[go(L,'cotton',[0,-200],[0,0],200,1100)],
  cues:[[200,L=>{L.show('gap',0);L.show('cotton',1)}],[1300,L=>L.show('wet',1)],[2700,L=>L.show('thread',1)]]},
 scene:L=>L.full(river),
 story:[
  {art:tree(60,108,1.1,'#2fae5b')+flower(130,118,'rose',.8)+tree(204,110,1,'#1f9d63')+tree(520,108,1.1,'#2fae5b'),line:'en-tx04S1',say:'ar-tx04S1',words:[['الْبَحْرُ الْفَيَّاضُ','the overflowing sea'],['الْقُدُسُ','pure and blessed']]},
  {art:farmer(296,116,.85)+cotton(372,130,.8)+bottle(244,146,.6),line:'en-tx04S2',say:'ar-tx04S2',words:[['السَّاقِي النَّاسَ','he gives people water'],['وَمَا غَرَسُوا','and what they planted']]},
  {art:loom(456,122,.8),line:'en-tx04S3',say:'ar-tx04S3',words:[['الْمِنْوَالُ لِمَا لَبِسُوا','the loom for what they wore'],['وَالْمُنْعِمُ بِالْقُطْنِ الْأَنْوَرْ','he gives the whitest cotton']]}
 ],idea:'en-tx04Idea',
 use:{stage:L=>L.full(river+mud+tree(90,112,1.1)+tree(470,112,1.1)),ask:'en-tx04Use',buttons:{mud:'The dark mud of the river',tins:'The hot sun'},right:'mud',wrong:'en-tx04UseNo',yes:'en-tx04UseYes'},
 fresh:{stage:L=>L.full(field+garden),ask:'en-tx04Fresh',buttons:{many:'It has many colours',sky:'It has just rained there'},right:'many',wrong:'en-tx04FreshNo',yes:'en-tx04FreshYes'},
 practiceLabel:'Practice in Nile Newsroom',
 games:[{game:'mine',items:["tx04-poetry-water","tx04-poetry-loom"],label:'Nile Newsroom'}],
 school:[
  {page:11,lines:['اشرح البيتَينِ الأول والثاني بأسلوبك.'],hear:'ar-tx04Q1',mean:'en-tx04Means1',intro:'en-tx04Strips',strips:[['النيل نهر مبارك كثير الماء، يشرب منه الناس ويسقون به زروعهم.','the Nile is a blessed river, full of water: people drink from it and water their plants','ar-tx04A'],['يروي النيل نبات القطن الأبيض، ومن القطن ينسج الناس ملابسهم،','it waters the white cotton, and people weave their clothes from cotton','ar-tx04B'],['فكأنّ النيل منوال ينسج لهم الثياب.','so the Nile is like a loom that weaves clothes for them','ar-tx04C']],names:['The first line','The second line','The picture in it'],source:'There is no printed answer. This is one good answer. The two lines stand in your Arabic book, page 40.'},
  {page:11,lines:['هات من الأبيات السابقة تعبيرًا مجازيًّا.'],hear:'ar-tx04Q2',mean:'en-tx04Means2',strips:[['«وَهُوَ الْمِنْوَالُ لِمَا لَبِسُوا»','“and it is the loom for what they wore”','ar-tx04D']],names:['The words of the poet'],source:'One good answer. The words stand in the poem, your Arabic book, page 40.'}
 ],
 later:{page:13,lines:['مَن قائل الأبيات؟ وماذا تعرِف عنه؟'],mean:'en-tx04Later',strips:[['أحمد شوقي،','Ahmed Shawqi','ar-tx04E'],['شاعر مصريّ وُلد في القاهرة عام ١٨٦٨،','an Egyptian poet, born in Cairo in 1868','ar-tx04F'],['ولُقِّبَ بأمير الشعراء.','people called him the Prince of Poets','ar-tx04G']],names:['His name','Where and when','His title'],source:'About the poet: your Arabic book, page 40.'}
})
