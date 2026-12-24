// Small, independent experiments. Each copy keeps its state in its own element.
const ssLabLessons = {
  1: {
    prompt: 'Start at the Nile. Which way did your ball roll?',
    choices: [
      ['West','غَرْب','الكُرَةُ في الصَّحْرَاءِ الغَرْبِيَّةِ.','The ball is in the Western Desert. With north at the top, look left of the Nile.'],
      ['East','شَرْق','الكُرَةُ في الصَّحْرَاءِ الشَّرْقِيَّةِ.','The ball is in the Eastern Desert. Look between the Nile and the Red Sea.']
    ]
  },
  2: {
    prompt: 'Build a stadium. Tap to add or remove each part.',
    start: ['مَاذَا نَحْتَاجُ لِلْمُبَارَاةِ؟','What do we need for a match? Try all three switches.'],
    choices: [
      ['Goals','مَرْمَيَانِ','نَصْنَعُ المَرْمَيَيْنِ مِنَ الحَدِيدِ.','We can make the goal frames from iron. The Bahariya Oases have iron ore.'],
      ['Lights','أَضْوَاء','الرِّيَاحُ تُوَلِّدُ الكَهْرَبَاءَ لِلْإِضَاءَةِ.','Wind can power the lights. At Gebel El Zeit, wind turns turbines to make electricity.'],
      ['Grass','عُشْب','نَسْقِي العُشْبَ بِمِيَاهِ النِّيلِ.','We can water the grass with Nile water. The Nile is Egypt’s main source of fresh water.']
    ]
  },
  3: {
    prompt: 'The museum lost its labels. Tap each exhibit to put a label back.',
    start: ['مَنْ وَحَّدَ مِصْرَ؟','Who united Egypt? Try the two pieces that fit together.'],
    choices: [
      ['Pieces','قِطْعَتَانِ','وَحَّدَ المَلِكُ مِينَا مِصْرَ.','King Menes united Egypt. Picture two pieces fitting together to make one country.'],
      ['Pyramid','هَرَم','بُنِيَتِ الأَهْرَامُ في عَصْرِ الدَّوْلَةِ القَدِيمَةِ.','The pyramids were built in the Old Kingdom. Imagine all the blocks those builders had to move!'],
      ['Shield','دِرْع','طَرَدَ المَلِكُ أَحْمَسُ الهِكْسُوسَ.','King Ahmose drove out the Hyksos. Use the shield to remember how he defended Egypt.']
    ]
  },
  4: {
    prompt: 'Pick a material for your craft table. What could you make?',
    choices: [
      ['Papyrus','بَرْدِيّ','صَنَعَ المِصْرِيُّ القَدِيمُ الوَرَقَ مِنَ البَرْدِيِّ.','Ancient Egyptians made writing sheets from papyrus. You could write your team list on one!'],
      ['Reeds','بُوص','نَنْسُجُ البُوصَ لِنَصْنَعَ حَصِيرًا.','Weave reeds together to make a mat. Lay it on the grass for a team picnic.'],
      ['Gold','ذَهَب','نَصْنَعُ الحُلِيَّ مِنَ الذَّهَبِ.','We make jewellery from gold. A jeweller could turn gold from the Sukari mine into a ring.']
    ]
  },
  5: {
    prompt: 'What changes in one day? What takes a whole year?',
    choices: [
      ['One spin','حَوْلَ نَفْسِهَا','تَدُورُ الأَرْضُ حَوْلَ نَفْسِهَا فَيَتَعَاقَبُ اللَّيْلُ وَالنَّهَارُ.','Earth spins once in 24 hours. When your side turns away from the Sun, night falls and your team needs lights.'],
      ['One orbit','حَوْلَ الشَّمْسِ','تَدُورُ الأَرْضُ حَوْلَ الشَّمْسِ فَتَتَعَاقَبُ الفُصُولُ الأَرْبَعَةُ.','Earth takes a year to go around the Sun. Its tilt changes how much sunlight we get as we travel. That gives us four seasons.']
    ]
  },
  6: {
    prompt: 'Your club plays outside. Look at one day, then zoom out.',
    choices: [
      ['Today','اليَوْم','الطَّقْسُ مُمْطِرٌ اليَوْمَ.','It’s raining today. Pack a raincoat for the match. One day tells you about the weather.'],
      ['A whole season','فَصْلٌ أَوْ سَنَةٌ','المُنَاخُ هُنَا جَافٌّ عَادَةً في الصَّيْفِ.','Imagine the club’s records for the whole summer. Almost every day is dry. A long time, like a season or a year, tells you about the climate. It helps you plan summer camp.']
    ]
  },
  7: {
    prompt: 'Both are lakes. Would a salt test give the same result?',
    choices: [
      ['Lake Nasser','بُحَيْرَةُ نَاصِر','مِيَاهُ بُحَيْرَةِ نَاصِرٍ عَذْبَةٌ.','Lake Nasser has fresh water. That means very little salt. Water still needs to be made safe before drinking.'],
      ['Lake Bardawil','بُحَيْرَةُ البَرْدَوِيل','مِيَاهُ بُحَيْرَةِ البَرْدَوِيلِ مَالِحَةٌ.','Lake Bardawil has salt water. The word “lake” alone can’t tell you how salty the water is.']
    ]
  }
};

function labSS(n) {
  n=Number(n);
  const lesson=ssLabLessons[n];
  if(!lesson) return '';
  const choice=lesson.start ? -1 : 0;
  return `<div class="demoss" lang="en" dir="ltr" data-page="${n}" data-parts="0">
    <div class="demoss-prompt">${lesson.prompt}</div>
    <div class="demoss-art" aria-hidden="true">${ssLabScene(n,choice,0)}</div>
    <div class="demoss-options" role="group" aria-label="${lesson.prompt}">
      ${lesson.choices.map(([en,ar],i)=>`<button type="button" aria-pressed="${i===choice}" onclick="ssLabTap(this,${i})"><span>${en}</span><span lang="ar" dir="rtl">${ar}</span></button>`).join('')}
    </div>
    <div class="demoss-caption" aria-live="polite" aria-atomic="true">${ssLabCaption(lesson,choice)}</div>
  </div>`;
}
function ssLabCaption(lesson,i) {
  const [ar,en]=i===-1 ? lesson.start : lesson.choices[i].slice(2);
  return `<div lang="ar" dir="rtl">${ar}</div><div>${en}</div>`;
}
function ssLabTap(button,i) {
  const root=button.closest('.demoss'), n=Number(root.dataset.page);
  let parts=Number(root.dataset.parts);
  if(n===2) parts ^= 1 << i;
  if(n===3) parts |= 1 << i;
  root.dataset.parts=parts;
  root.querySelectorAll('.demoss-options button').forEach((el,k)=>{
    el.setAttribute('aria-pressed',String(n===2 ? Boolean(parts & (1<<k)) : k===i));
  });
  root.querySelector('.demoss-art').innerHTML=ssLabScene(n,i,parts);
  root.querySelector('.demoss-caption').innerHTML=ssLabCaption(ssLabLessons[n],i);
}

function ssLabScene(n,i,parts) {
  const ink='#182f4e', cream='#fffdf5', sun='#ffdc5c', sky='#b4ecff', blue='#49baf0', coral='#ff805e', mint='#68d8af', sand='#ffd88d';
  const rep=(count,draw)=>Array.from({length:count},(_,k)=>draw(k)).join('');
  const g=(x,y,body,r=0)=>`<g transform="translate(${x} ${y}) rotate(${r})">${body}</g>`;
  const p=(d,fill='none')=>`<path d="${d}" fill="${fill}"/>`;
  const c=(x,y,r,color)=>`<circle cx="${x}" cy="${y}" r="${r}" fill="${color}"/>`;
  const b=(x,y,w,h,color,r=0)=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${color}"/>`;
  const t=(x,y,label,color=ink,size=13)=>`<text stroke="none" fill="${color}" x="${x}" y="${y}" text-anchor="middle" font-size="${size}">${label}</text>`;
  const flat=(shape)=>`<g stroke="none">${shape}</g>`;
  const bg=color=>flat(b(0,0,336,112,color));
  const ball=(x,y)=>g(x,y,c(0,0,13,cream)+p('M0 -5L5 -1L3 5H-3L-5 -1Z',ink)+p('M0 -5V-12M5 -1L12 -4M3 5L7 11M-3 5L-8 10M-5 -1L-12 -5'));
  const sunshine=(x,y)=>g(x,y,c(0,0,15,sun)+rep(8,k=>g(0,0,p('M0 -21V-25'),k*45)));
  const cloud=(x,y)=>g(x,y,p('M-19 11C-39 11 -33 -10 -18 -7C-12 -29 14 -25 15 -8C35 -13 39 11 21 11Z',cream));
  const glint=(x,y)=>g(x,y,p('M0 -9L3 -3L9 0L3 3L0 9L-3 3L-9 0L-3 -3Z',sun));
  let art='';
  switch (n) {
    case 1: {
      const dx=i?1:-1;
      art=bg(sand)+p('M259 -4Q256 20 277 54L310 117H340V-4Z',blue)
        +p('M118 -4L150 26Q132 46 145 71T140 117H155Q169 88 158 69T164 24L196 -4H180L157 14L135 -4Z',blue)
        +flat(p('M-5 90Q30 53 70 83T134 76L128 116H-4ZM169 105Q186 69 218 84T282 84L298 116H170Z','#ecac5a'))
        +g(22,30,c(0,0,15,cream)+p('M0 -10L7 7L0 4L-7 7Z',coral)+t(0,-18,'N'))
        +t(81,25,'West')+t(219,25,'East')+g(304,33,t(0,0,'Red')+t(0,14,'Sea'))
        +t(150,103,'Nile')+g(151,52,`<g stroke-dasharray="4 5">${p('M0 0H'+dx*49)}</g>`+p(`M${dx*43} -6l${dx*7} 6 ${-dx*7} 6`))
        +ball(151+dx*72,52);
      break;
    }
    case 2: {
      const lights=parts&2;
      art=bg('#344e86')+flat(rep(12,k=>c(7+k*30,8+((k*17)%24),1.5,cream)))
        +p('M-4 40Q167 15 340 40V120H-4Z','#7286c0')
        +flat(rep(31,k=>c(4+11*k,37+Math.pow(k-15,2)*.06,3,[cream,coral,mint,sun][k%4])))
        +p('M47 51H289L332 119H4Z',parts&4?'#49b774':'#cd9d70')
        +`<g stroke="${cream}">${p('M58 58H278L308 104H28ZM168 58V104M44 78H71V94H35M292 78H265V94H302')+c(168,81,15,'none')}</g>`
        +rep(2,k=>g(k?287:49,0,
          (lights?flat(p('M-15 19L-53 97H53L15 19Z','#fff59349')):'')
          +b(-3,16,6,33,cream)+b(-23,5,46,18,ink,4)+flat(rep(4,j=>c(-15+j*10,14,4,lights?sun:'#95a4bb')))
          +(parts&1?b(-12,64,24,23,cream,2)+p('M-4 65V86M4 65V86M-11 72H11M-11 79H11'):'')))
        +ball(168,80);
      break;
    }
    case 3: {
      const exhibits=[
        p('M-28 -18H0V-7C17 -13 17 11 0 6V18H-28Z',coral)+p('M28 -18H0V-7C17 -13 17 11 0 6V18H28Z',mint),
        p('M-37 19L0 -24L37 19Z',sand)+p('M0 -24L12 19H37Z','#e99b55')+p('M-24 4H7M-13 -8H4M-13 4V18M-4 -8V4'),
        p('M-23 -16Q0 -17 0 -24Q3 -17 23 -16V-3Q23 17 0 25Q-23 17 -23 -3Z',blue)+glint(0,-1)
      ];
      art=bg('#f3e3c3')+flat(b(0,82,336,32,'#dcad75'))+rep(3,k=>g(56+112*k,37,
        b(-49,-30,98,64,k===i?'#fff7c2':cream,13)+exhibits[k]+b(-51,31,102,8,'#e8b973',3)
        +b(-51,42,102,26,parts&(1<<k)?mint:cream,6)+t(0,59,parts&(1<<k)?['Menes','Old Kingdom','Ahmose'][k]:'?')
        +`<rect x="-55" y="-36" width="110" height="110" fill="transparent" stroke="none" cursor="pointer" onclick="this.closest('.demoss').querySelectorAll('button')[${k}].click()"/>`
      ));
      break;
    }
    case 4: {
      const plant=rep(3,k=>g((k-1)*18,0,p('M0 27V-19')+(i?b(-4,-31,8,19,'#bb703a',4):p('M0 -15L-12 -24Q0 -35 12 -24Z',mint))+p('M0 17Q-11 11 -10 0Q0 3 0 17Z',mint),20*(k-1)));
      const ore=p('M-35 18L-31 -6L-13 -22L11 -26L30 -8L35 15L8 27Z','#8f95ae')+p('M-28 -4L-11 -19L4 -15L-6 5ZM3 17L13 -5L27 -1L22 18Z',sun);
      const crafts=[
        b(-28,-30,56,61,'#fff0b7',4)+b(-33,-35,66,10,sand,5)+b(-33,24,66,10,sand,5)+p('M-16 -12H16M-16 -2H6M-16 8H16'),
        b(-39,-23,78,46,sand,2)+rep(9,k=>g(-32+8*k,0,p('M0 -29V30')))+rep(4,k=>g(0,-15+10*k,p('M-39 0H39'))),
        c(0,6,25,sun)+c(0,6,16,cream)+p('M-14 -23L-8 -31H8L14 -23L0 -13Z',mint)+glint(30,-16)+glint(-29,20)
      ];
      art=bg('#c9e9f4')+flat(b(0,77,336,40,'#d6985b'))+g(72,53,i===2?ore:plant)
        +p('M138 47H171V36L197 55L171 74V63H138Z',coral)+g(264,54,crafts[i],i===1?-6:0);
      break;
    }
    case 5: {
      const earth=g(0,0,`<path d="M0 -28V28" stroke="${sun}"/>`+c(0,0,20,blue)+flat(p('M-19 -4Q-15 -18 -5 -18L0 -8L-3 1L6 8L1 19L-7 6Z M12 -12L18 -7L18 3L11 6L7 -3Z',mint)),23);
      art=bg('#253f6d')+flat(rep(26,k=>c(8+(k*79)%326,6+(k*53)%99,1,'#b6d4f1')))
        + (i ? `<ellipse cx="130" cy="56" rx="100" ry="36" fill="none" stroke="#fff" stroke-dasharray="4 6"/>`
            +sunshine(130,56)+g(30,56,earth)+g(230,56,earth)+p('M144 10L159 22L142 28Z',sun)
            +t(290,49,'1 year',cream,16)+t(290,69,'4 seasons',sun)
          : sunshine(52,56)+`<g stroke="${sun}">${rep(3,k=>g(97,43+k*13,p('M0 0H31M25 -5L31 0L25 5')))}</g>`
            +g(177,56,`<g transform="scale(1.42)">${earth+flat(p('M0 -20A20 20 0 0 1 0 20Z','#112041b8'))}</g>`)
            +`<g stroke="white">${p('M216 45C250 69 107 76 138 45M143 40L138 51M143 40L132 42')}</g>`
            +t(282,51,'24 hours',cream,16)+t(282,70,'Day &amp; night',sun));
      break;
    }
    case 6: {
      art=bg(i?sky:'#8eb6db')+(i?sunshine(65,34)+cloud(170,31):cloud(49,32)+cloud(144,30)+cloud(238,32))
        +p('M-4 75Q166 48 340 72V116H-4Z','#60cb89')+b(120,54,91,40,cream,3)
        +rep(8,k=>g(130+10*k,55,p('M0 0V38')))+p('M121 64H210M121 74H210M121 84H210')
        +ball(167,91)
        +(i?rep(3,k=>g(254+8*k,22+6*k,b(-18,-5,57,49,cream,6)+b(-18,-5,57,12,coral,3)+`<g transform="translate(10 25) scale(.53)">${sunshine(0,0)}</g>`))
          :`<g stroke="#d9f7ff">${rep(32,k=>g(7+(k*61)%325,45+(k*27)%55,p('M4 0L0 8')))}</g>`);
      break;
    }
    case 7: {
      const salt=rep(i?10:1,k=>g(-19+13*(k%4),-9+12*Math.floor(k/4),b(-3,-3,6,6,cream,1),24*k));
      art=bg(sky)+sunshine(41,29)+p('M-3 62Q57 25 102 51Q153 6 237 48T340 30V116H-3Z',sand)
        +p('M-5 68Q86 50 204 60T340 53V116H-5Z',blue)
        +`<g stroke="white">${rep(12,k=>g(10+k*28,73+(k%3)*13,p('M0 0Q5 3 12 0')))}</g>`
        +b(105,39,7,46,'#c78452')+b(43,35,131,29,cream,5)+t(108,54,ssLabLessons[n].choices[i][0],ink,16)
        +g(251,47,g(0,0,b(-6,28,12,46,coral,4),-44)+c(0,0,39,cream)+c(0,0,32,blue)+salt);
      break;
    }
  }
  return `<svg viewBox="0 0 336 112" fill="none" stroke="${ink}" stroke-width="2.5" stroke-linejoin="round" stroke-linecap="round" xmlns="http://www.w3.org/2000/svg">${art}</svg>`;
}
