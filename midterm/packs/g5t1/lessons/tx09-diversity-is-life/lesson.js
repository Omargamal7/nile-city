// A different opinion can show you what you did not see. The text: book page 148. School questions: sheet pages 30, 24 and 25.
const stream=L=>L.full(water)+layer(L,'sail',sail)+layer(L,'low',low)+layer(L,'high',high,false)+layer(L,'bump',bump,false)
const start=L=>{at(L,'sail',0,0);L.show('low',1);L.show('high',0);L.show('bump',0)}
course({id:'tx09',order:119,title:'Why listen to another idea?',label:'التَّنَوُّعُ حَيَاةٌ',page:'ar23',practicePages:["ar23","ar24","ar25","ar30"],
 cover:cover(water+sail+high),
 asks:{guess:'Why does the friend want it higher?',use:'Two plans for the school yard',fresh:'What makes this friend special?'},names:{boat:'A boat goes under it',nice:'It looks nicer',copy:'Say yes, and drop my plan',agree:'He always agrees with me'},
 listen:'“Everyone is different and special. If I listen, I can see something that I missed.”',
 guess:{stage:stream,buttons:{boat:'A boat must go under it',nice:'It looks nicer'},right:'boat',ask:'en-tx09Guess'},
 test:{say:'Try your low bridge first.',button:'Sail the boat',line:'en-tx09Try',set:start,move:L=>[go(L,'sail',[0,0],[52,0],200,1400),go(L,'sail',[52,0],[250,0],3900,5600)],
  cues:[[1400,L=>{at(L,'sail',52,0);L.show('bump',1)}],[3000,L=>{L.show('bump',0);L.show('low',0);L.show('high',1)}],[5600,L=>at(L,'sail',250,0)]]},
 scene:L=>L.full(field),
 story:[
  {art:boy(80,160,.95)+girl(180,160,.95)+person(280,160,.95,1,'#2a9d6f','#1c6e4e')+person(380,160,.95,0,'#ffb01f','#c97f00'),line:'en-tx09S1',say:'ar-tx09S1',words:[['كُلُّ شَخْصٍ','every person'],['مُخْتَلِفٌ عَنِ الْآخَرِ','is different from the other']]},
  {art:[[104,42,'#ffd23f'],[356,42,'#4db7ec']].map(([x,y,c])=>bubble(x,y,72,46,o(0,-4,11,11,c,3)+edge('M-5 12H5','#152b50',3.5),1)).join('')+edge('M170 42H290M186 30 172 42 186 54M274 30 288 42 274 54','#152b50',5),line:'en-tx09S2',say:'ar-tx09S2',words:[['نَتَعَلَّمَ مِنْ بَعْضِنَا','we learn from each other'],['وَنَتَبَادَلَ الْفِكَرَ','and share ideas']]},
  {art:flower(460,176,'rose',.95)+flower(500,186,'daisy',.95)+heart(480,110,.9),line:'en-tx09S3',say:'ar-tx09S3',words:[['نَحْتَرِمَ هَذَا الِاخْتِلَافَ','we respect this difference'],['التَّعَايُشِ بِسَلَامٍ','living together in peace']]}
 ],idea:'en-tx09Idea',
 use:{stage:L=>L.full(room+board(130,yardA)+board(430,trees)+label('My plan',130,214)+label('My friend’s plan',430,214))+layer(L,'mix',r(188,46,184,140,'#fff6d8',8,5)+g(280,116,both)+label('Our plan',280,214,'#ffd23f'),false),set:L=>L.show('mix',0),
  ask:'en-tx09Use',buttons:{why:'Ask why the trees are important',copy:'Say yes, and drop my own plan'},kind:'one',right:'why',wrong:'en-tx09UseNo',yes:'en-tx09UseYes',cues:[[900,L=>L.show('mix',1)]]},
 fresh:{stage:L=>L.full(room+boy(80,150,1)+girl(480,150,1))+layer(L,'bad',sum('2'))+layer(L,'ok',sum('20'),false),ask:'en-tx09Fresh',buttons:{eye:'She sees small details',agree:'She always agrees with me'},kind:'one',right:'eye',wrong:'en-tx09FreshNo',yes:'en-tx09FreshYes',cues:[[300,L=>{L.show('ok',1);L.show('bad',0)}]]},
 school:[
  {page:30,lines:['لماذا يجب علينا أن نحترم الاختلاف؟'],hear:'ar-tx09Q1',mean:'en-tx09Means1',intro:'en-tx09Strips',strips:[['لِنُصْبِحَ أَكْثَرَ قُدْرَةً','so that we become better able','ar-tx09A'],['عَلَى التَّعَايُشِ بِسَلَامٍ مَعَ بَعْضِنَا.','to live together in peace','ar-tx09B']],names:['What we become','What we can do'],source:'These words stand in the text itself: your Arabic book, page 148.'},
  {page:24,lines:['بماذا يتميَّز صديقكَ؟'],hear:'ar-tx09Q2',mean:'en-tx09Means2',strips:[['يتميّز صديقي بحسن الاستماع،','my friend is a good listener','ar-tx09C'],['فهو يترك لي وقتًا لأشرح فكرتي.','he gives me time to explain my idea','ar-tx09D']],names:['What is special','How I know'],source:'This is only an example. Write about your own friend.'}
 ],
 later:{page:25,lines:['سرُّ جمال الحياة هو ..........'],mean:'en-tx09Later',strips:[['التنوّع والاختلاف.','variety and difference','ar-tx09E']],names:['The secret'],source:'One good answer, from the text in your Arabic book, page 148.'}
})
