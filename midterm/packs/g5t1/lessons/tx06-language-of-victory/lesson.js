// Hearing a word and knowing what it means are two things. The text: book pages 56 and 57. School questions: sheet pages 22 and 15.
const team=L=>L.full(pitch+red(430,150,1.05)+ball(196,262,1.2))+layer(L,'me',blue(120,150,1.05))+layer(L,'call',call)+layer(L,'card',card,false)
const start=L=>{at(L,'me',0,0);L.show('card',0);L.show('call',1)}
course({id:'tx06',order:116,title:'The secret language',label:'لُغَةُ النَّصْرِ',page:'ar14',practicePages:["ar14","ar15","ar16","ar22"],
 cover:cover(desert+soldier(120,130,1,1)+radio(204,184,1)+waves+radio(340,184,1)+soldier(430,130,1,0)),
 asks:{guess:'Who knows the plan?',use:'Who can explain the message?',fresh:'The instructions nobody can read'},names:{mine:'Only my team',both:'Both teams',loud:'The one who knows only Arabic',big:'Reading it ten times'},
 listen:'“Everyone could hear the messages. Only people who knew Nubian could understand them.”',
 guess:{stage:team,buttons:{mine:'Only my team',both:'Both teams'},right:'mine',ask:'en-tx06Guess'},
 test:{say:'Look at the card that your team practised with.',button:'Open the card',line:'en-tx06Try',set:start,move:L=>[go(L,'me',[0,0],[40,0],2200,3300)],
  cues:[[200,L=>{L.show('card',1);L.show('call',0)}],[3300,L=>at(L,'me',40,0)]]},
 scene:L=>L.full(desert+soldier(96,140,.95,1)+radio(176,190,1)),
 story:[
  {art:bubble(196,54,130,54,text('Nubian!',0,8,24),-1),line:'en-tx06S1',say:'ar-tx06S1',words:[['جُنْدِيٌّ','a soldier'],['اللُّغَةُ النُّوبِيَّةُ','the Nubian language']]},
  {art:tick(276,54,1.1),line:'en-tx06S2',say:'ar-tx06S2',words:[['أَقَرَّ الرَّئِيسُ','the president agreed to'],['هَذِهِ الْفِكْرَةَ','this idea']]},
  {art:g(20,30,waves)+radio(356,190,1)+soldier(446,140,.95,0)+bubble(450,46,130,50,text('In Arabic',0,8,22),-1),line:'en-tx06S3',say:'ar-tx06S3',words:[['الرَّسَائِلُ تُرْسَلُ','the messages are sent'],['ثُمَّ تُتَرْجَمُ','and then translated']]}
 ],idea:'en-tx06Idea',
 use:{stage:L=>L.full(room+radio(280,176,1.5)+listener(110,110,1.05,'',0)+listener(450,110,1.05,'',1)+label('Nubian + Arabic',118,266,'#d7f5e6')+label('Arabic',450,266,'#ffe0d8'))+layer(L,'got',bubble(210,46,150,50,text('I know it!',0,8,22),-1),false),
  set:L=>L.show('got',0),ask:'en-tx06Use',buttons:{both:'The one who knows both languages',loud:'The one who knows only Arabic'},kind:'one',right:'both',wrong:'en-tx06UseNo',yes:'en-tx06UseYes',cues:[[300,L=>L.show('got',1)]]},
 fresh:{stage:L=>L.full(room+plan+strange+boy(130,120,1.1)),ask:'en-tx06Fresh',buttons:{friend:'A friend who can read it',big:'Reading it ten times'},right:'friend',wrong:'en-tx06FreshNo',yes:'en-tx06FreshYes'},
 school:[
  {page:22,lines:['ما أثر استخدام اللغة النوبية على نتيجة حرب أكتوبر؟'],hear:'ar-tx06Q1',mean:'en-tx06Means1',intro:'en-tx06Strips',strips:[['حافظت على سرّية الرسائل،','it kept the messages secret','ar-tx06A'],['فساعدت على تحقيق النصر.','so it helped to win','ar-tx06B']],names:['What it did','The result'],source:'There is no printed answer. This is one good answer, from the text in your Arabic book, page 57.'},
  {page:15,lines:['استنتج سببين من أسباب النصر في حرب السادس من أكتوبر.'],hear:'ar-tx06Q2',mean:'en-tx06Means2',strips:[['ابتكار شفرة باللغة النوبية،','a new code in the Nubian language','ar-tx06C'],['والتعاون في إرسال الرسائل وترجمتها إلى العربية.','and teamwork: sending the messages and translating them into Arabic','ar-tx06D']],names:['Reason one','Reason two'],source:'One good answer, from the text in your Arabic book, page 57.'}
 ],
 later:{page:14,lines:['القائد الذي قاد مصر إلى النصر هو: ..........'],mean:'en-tx06Later',strips:[['الرئيس محمد أنور السادات','President Mohamed Anwar Sadat','ar-tx06E']],names:['His name'],source:'His name stands in the text, your Arabic book, page 57.'}
})
