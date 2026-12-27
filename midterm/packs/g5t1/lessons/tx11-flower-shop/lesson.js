// Everyone has a flower inside. The text: book pages 117 and 118. School questions: sheet pages 26 and 32.
course({id:'tx11',order:121,title:'Which flower is the best?',label:'حَائِرٌ أَمَامَ مَحَلِّ الزُّهُورِ',page:'ar26',practicePages:["ar26","ar27","ar28","ar32"],
 cover:cover(shop+pots([[214,'rose'],[280,'daisy'],[346,'rose'],[412,'daisy'],[476,'rose']])+boy(80,152,1.1)),
 asks:{guess:'Is one of them wrong?',use:'Two talents on the pitch',fresh:'One comic, two friends'},names:{no:'No, both are fine',yes:'Yes, one is wrong',shoot:'Both practise shooting',draw:'Both draw'},
 listen:'“The flowers do not fight about who is best. I look after my own talent, and I respect the talent of others.”',
 guess:{stage:L=>L.full(shop+pots([[214,'rose'],[280,'daisy'],[346,'rose'],[412,'daisy'],[476,'rose']]))+layer(L,'me',boy(66,150,1)+bubble(66,40,64,50,g(0,-6,flower(0,0,'rose',.55)),1))+layer(L,'you',girl(504,204,.95)+bubble(452,112,64,50,g(0,-6,flower(0,0,'daisy',.55)),1)),buttons:{no:'No, both are fine',yes:'Yes, one is wrong'},right:'no',ask:'en-tx11Guess'},
 test:{stage:L=>L.full(table)+layer(L,'rose',flower(262,122,'rose',1.35))+layer(L,'daisy',flower(456,150,'daisy',1.35))+layer(L,'vase',vase(280,196,1.2)),say:'Put the daisy beside the rose.',button:'Put it in the vase',line:'en-tx11Try',set:L=>at(L,'daisy',0,0),
  move:L=>[go(L,'daisy',[0,0],[-152,-96],200,900),go(L,'daisy',[-152,-96],[-152,-22],900,1500)],cues:[[900,L=>at(L,'daisy',-152,-96)],[1500,L=>at(L,'daisy',-152,-22)]]},
 scene:L=>L.full(garden),
 story:[
  {art:boy(110,120,.95)+girl(230,120,.95),line:'en-tx11S1',say:'ar-tx11S1',words:[['لِكُلِّ إِنْسَانٍ','every person has'],['ذَوْقُهُ الْمُخْتَلِفُ','a different taste']]},
  {art:[[320,'rose'],[372,'daisy'],[424,'rose'],[476,'daisy']].map(([x,k])=>flower(x,168,k,.9)).join(''),line:'en-tx11S2',say:'ar-tx11S2',words:[['الزُّهُورُ الَّتِي تَتَمَيَّزُ بِبَهَائِهَا','flowers that stand out for their beauty'],['لَا تَتَنَافَسُ أَوْ تَتَعَارَكُ','do not compete or fight']]},
  {art:inside(110,152)+can,line:'en-tx11S3',say:'ar-tx11S3',words:[['نَرْوِيَ الزَّهْرَةَ','we water the flower'],['الَّتِي فِي دَاخِلِنَا','that is inside us']]}
 ],idea:'en-tx11Idea',
 use:{stage:L=>L.full(pitch+goal(280,110,1.7))+layer(L,'b',person(430,150,1.05,1,'#fa684e','#c9412a'))+layer(L,'a',boy(110,150,1.05))+layer(L,'x',ball(160,262,1.1)),set:L=>{at(L,'b',0,0);at(L,'x',0,0)},
  ask:'en-tx11Use',buttons:{both:'One shoots, the other one saves',shoot:'Both practise shooting'},kind:'one',right:'both',wrong:'en-tx11UseNo',yes:'en-tx11UseYes',move:L=>[go(L,'b',[0,0],[-150,-28],200,1100),go(L,'x',[0,0],[92,-112],1300,2100)],cues:[[1100,L=>at(L,'b',-150,-28)],[2100,L=>at(L,'x',92,-112)]]},
 fresh:{stage:L=>L.full(room+boy(80,150,1)+girl(480,150,1))+layer(L,'empty',comic(false,false))+layer(L,'done',comic(true,true),false),ask:'en-tx11Fresh',buttons:{both:'One draws, the other one writes',draw:'Both draw, nobody writes'},kind:'one',right:'both',wrong:'en-tx11FreshNo',yes:'en-tx11FreshYes',cues:[[300,L=>L.show('done',1)]]},
 practiceLabel:'Practice in Nile Newsroom',
 games:[{game:'mine',items:["tx11-no-contest","tx11-inner-flower"],label:'Nile Newsroom'}],
 school:[
  {page:26,lines:['ما الذي يمكن أن نتعلمه من الزهور؟'],hear:'ar-tx11Q1',mean:'en-tx11Means1',intro:'en-tx11Strips',strips:[['أن نحترم اختلافنا','to respect our differences','ar-tx11A'],['ونعيش معًا دون شجار','and to live together without fighting','ar-tx11B'],['أو محاولة إثبات أنّنا أفضل من غيرنا.','or trying to prove that we are better than others','ar-tx11C']],names:['Respect','No fighting','Nobody is better'],source:'There is no printed answer. This is one good answer, from the text in your Arabic book, page 118.'},
  {page:32,lines:['ما الفكرة الرئيسة التي تدور حولها الفِقْرة؟'],hear:'ar-tx11Q2',mean:'en-tx11Means2',strips:[['تنمية مواهبنا واحترام اختلاف الآخرين','to grow our talents and respect how others are different','ar-tx11D'],['لبناء مجتمع جميل متكامل،','to build a beautiful community where everyone fits','ar-tx11E'],['مثل باقة الزهور.','like a bunch of flowers','ar-tx11F']],names:['What we do','What we build','Like what?'],source:'One good answer. The paragraph stands on the sheet itself, page 32.'}
 ],
 later:{page:32,lines:['ما الدرس الأساسي الذي يَطلب منَّا الكاتب أن نتعلَّمه من الزهور؟'],mean:'en-tx11Later',strips:[['ألّا نتصارع أو نتعارك،','not to struggle or fight with each other','ar-tx11G'],['وأن نؤمن بأنّ لكلّ إنسان ما يميّزه ونحترم ذلك.','to believe that everyone has something special, and to respect it','ar-tx11H']],names:['What we do not do','What we believe'],source:'One good answer, from the paragraph on the sheet, page 32.'}
})
