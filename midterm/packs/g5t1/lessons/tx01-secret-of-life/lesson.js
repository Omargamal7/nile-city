// The Nile gives drink and food, so it needs clean water. The text: book page 146. School questions: sheet pages 13 and 2.
const plan=L=>L.full(land+dryBed+nile+wet)+layer(L,'w1',toWheat,false)+layer(L,'w2',toBottle,false)+layer(L,'gate',gate)+L.full(works)+layer(L,'dry',wheat(476,80,1,'#c4b48f'))+layer(L,'green',wheat(476,80,1),false)+layer(L,'empty',bottle(476,226,1.05,false))+layer(L,'full',bottle(476,226,1.05),false)
const shut=L=>{at(L,'gate',0,0);['w1','w2','green','full'].forEach(k=>L.show(k,0));['dry','empty'].forEach(k=>L.show(k,1))}
course({id:'tx01',order:111,title:'What does the river ask us?',label:'سِرُّ الْحَيَاةِ',page:'ar2',practicePages:["ar2","ar3","ar13"],
 cover:cover(river+farmer(120,110,.9)+wheat(210,140,1)+girl(420,112,.85)+bottle(486,130,.9)),
 asks:{guess:'Who needs the river?',use:'Keeping the wrapper out',fresh:'The full bucket'},names:{wheat:'Only the wheat',mine:'Only my bottle',both:'Both',shout:'Leave it, the Nile is big',big:'Let it run'},
 listen:'“The Nile gives us water to drink and food to eat. So we keep it clean.”',
 guess:{stage:plan,buttons:{wheat:'Only the wheat',mine:'Only my bottle',both:'Both'},kind:'three',right:'both',ask:'en-tx01Guess'},
 test:{say:'Open the gate and follow the water.',button:'Open the gate',line:'en-tx01Try',set:shut,move:L=>[go(L,'gate',[0,0],[0,-86],200,1100)],
  cues:[[1100,L=>{at(L,'gate',0,-86);L.show('w1',1)}],[2000,L=>{L.show('green',1);L.show('dry',0)}],[3200,L=>L.show('w2',1)],[4300,L=>{L.show('full',1);L.show('empty',0)}]]},
 scene:L=>L.full(river),
 story:[
  {art:farmer(96,112,.8)+wheat(168,140,.9)+girl(262,108,.8)+bottle(318,128,.7),line:'en-tx01S1',say:'ar-tx01S1',words:[['يَسْقِي الْمِصْرِيِّينَ','gives Egyptians a drink'],['وَيَرْوِي حُقُولَهُمْ','and waters their fields']]},
  {art:wrapper(300,232,.9,12)+wrapper(380,244,.9,-20)+bottle(446,226,.55,false)+p('M172 224 196 216 204 238 178 246Z','#8a94a6'),line:'en-tx01S2',say:'ar-tx01S2',words:[['بِالتَّلَوُّثِ','by pollution'],['مِنَ الْمُخَلَّفَاتِ','from waste']]},
  {art:bubble(446,132,206,72,text('Please keep',424-424,-6,24)+text('my water clean!',0,22,24)),line:'en-tx01S3',say:'ar-tx01S3',words:[['أَصْدِقَاءَ لِلنِّيلِ','friends of the Nile']]}
 ],idea:'en-tx01Idea',
 use:{stage:L=>L.full(canal+rug+ball(170,262,1)+bin(64,186,1.1))+layer(L,'wrap',wrapper(236,214,1.1,-14))+L.piece('kid',box('0 0 170 200',boy(80,96,1)),[140,60,150,176]),set:L=>at(L,'wrap',0,0),
  ask:'en-tx01Use',buttons:{bin:'Put it in the bin',shout:'Leave it, the Nile is big'},right:'bin',wrong:'en-tx01UseNo',yes:'en-tx01UseYes',oops:L=>at(L,'wrap',150,44),
  move:L=>[go(L,'wrap',[0,0],[-172,-52],200,1300)],cues:[[1300,L=>at(L,'wrap',-172,-52)]]},
 fresh:{stage:L=>L.full(tap(false))+layer(L,'run',tap(true)),ask:'en-tx01Fresh',buttons:{off:'Turn off the tap',big:'Let it run, there is a whole river'},right:'off',wrong:'en-tx01FreshNo',yes:'en-tx01FreshYes',cues:[[300,L=>L.show('run',0)]]},
 // Source-anchored Nile Newsroom evidence practice; school prompts and voice remain unchanged.
 practiceLabel:'Practice in Nile Newsroom',
 games:[{game:'mine',items:["tx01-nile-both","tx01-nile-pollution"],label:'Nile Newsroom'}],
 school:[
  {page:13,lines:['ما أهمية نهر النيل للمِصريِّين؟'],hear:'ar-tx01Q1',mean:'en-tx01Means1',intro:'en-tx01Strips',strips:[['نشرب من مائه،','we drink its water','ar-tx01A'],['ونسقي به الزرع الذي نأكل منه.','and with it we water the plants that we eat','ar-tx01B']],names:['To drink','To eat'],source:'There is no printed answer. This is one good answer, from the text in your Arabic book, page 146.'},
  {page:2,lines:['ما التهديد الذي يواجه نهر النيل؟'],hear:'ar-tx01Q2',mean:'en-tx01Means2',strips:[['يُهَدِّدُ نهرَ النيل التلوّثُ','pollution threatens the Nile','ar-tx01C'],['بسبب المخلّفات التي يُلقيها بعض الناس في مياهه.','because of the waste that some people throw into its water','ar-tx01D']],names:['The danger','Its cause'],source:'There is no printed answer. This is one good answer, from the text in your Arabic book, page 146.'}
 ],
 later:{page:3,lines:['ما الخطر الذي يُهدِّد نهر النيل؟'],mean:'en-tx01Later',strips:[['يُهدِّدُ النيلَ تلوّثُ مياهه بالمخلّفات.','its water is polluted with waste','ar-tx01E']],names:['The danger'],source:'One good answer, from your Arabic book, page 146.'}
})
