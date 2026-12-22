/* ---------- Content bank ----------
   Every fact and answer below comes from the Grade 5 books and the school's
   first-term revision sheets (sources are named on each item). */

const GAMES = [
  { id: 'egypt',  title: 'Egypt Craft', subject: 'Social Studies', sub: 'social', mins: 6,
    blurb: 'Find each mine on the map of Egypt, dig it, craft with it, then power the city.' },
  { id: 'glitch', title: 'Time Glitch', subject: 'Social Studies', sub: 'social', mins: 5,
    blurb: 'The time machine scrambled ancient Egypt. Spot the glitches and fix them.' },
  { id: 'kit',    title: 'Kit Room',    subject: 'Arabic', sub: 'arabic', mins: 6,
    blurb: 'Every word is a player. Scout it, then give it the right kit.' },
  { id: 'mine',   title: 'Word Mine',   subject: 'Arabic', sub: 'arabic', mins: 5,
    blurb: 'The paragraph is a rock wall. Dig out exactly the word each job asks for.' }
];

const MS = {
  egypt: [
    { id: 'm1', t: 'I can find Egypt’s regions on the map' },
    { id: 'm2', t: 'I can say where each mineral is mined' },
    { id: 'm3', t: 'I can say what each mineral is used for' },
    { id: 'm4', t: 'I can tell renewable from non-renewable energy' }
  ],
  glitch: [
    { id: 'm1', t: 'I can match each era to its nickname' },
    { id: 'm2', t: 'I can match kings to what they did' },
    { id: 'm3', t: 'I can tell the Old and New Stone Ages apart' },
    { id: 'm4', t: 'I can put big events in order' }
  ],
  kit: [
    { id: 'm1', t: 'I can find the <span lang="ar">فاعل</span>, <span lang="ar">مفعول به</span> and <span lang="ar">مفعول لأجله</span>' },
    { id: 'm2', t: 'I can say if a word is <span lang="ar">مرفوع</span> or <span lang="ar">منصوب</span>' },
    { id: 'm3', t: 'I can pick the sign for pairs and plurals' },
    { id: 'm4', t: 'I can spot a wrong ending and fix it' }
  ],
  mine: [
    { id: 'm1', t: 'I can find a <span lang="ar">فاعل</span> in a paragraph' },
    { id: 'm2', t: 'I can find a <span lang="ar">مفعول به</span> in a paragraph' },
    { id: 'm3', t: 'I can find the <span lang="ar">مفعول لأجله</span> (the why-word)' },
    { id: 'm4', t: 'I can tell a pair (<span lang="ar">ـَيْنِ</span>) from a plural (<span lang="ar">ـِينَ</span>)' }
  ]
};

/* ---------- Egypt Craft: Social Studies Unit 1 Lesson 2 + Unit 3 Lesson 1 ---------- */
const EG = {
  /* Simplified block map: 0.5° blocks, 25–37°E, 31.75–22.25°N.
     N Nile Valley & Delta, W Western Desert, E Eastern Desert, S Sinai,
     L Lake Nasser, M Mediterranean, R Red Sea, X other countries.
     Region colours follow the map key on page 15 of the book. */
  map: __MAP__,
  regions: {
    N: { ar: 'وادي النيل والدلتا', lab: 'وادي النيل\nوالدلتا', en: 'Nile Valley and Delta', at: [2, 12] },
    W: { ar: 'الصحراء الغربية', en: 'Western Desert', at: [10, 5] },
    E: { ar: 'الصحراء الشرقية', lab: 'الصحراء\nالشرقية', en: 'Eastern Desert', at: [18, 18] },
    S: { ar: 'سيناء', en: 'Sinai Peninsula', at: [3, 16] }
  },
  seas: [
    { ar: 'البحر المتوسط', at: [0, 5] },
    { ar: 'البحر\nالأحمر', at: [10, 21] }
  ],
  missions: [
    { id: 'iron', ar: 'الحديد', en: 'Iron', site: 'الواحات البحرية', siteEn: 'Bahariya Oases', reg: 'W', cell: [7, 7],
      hint: 'It’s an oasis in the biggest desert, on the west side of the Nile.',
      miss: 'It’s in the Western Desert (الصحراء الغربية), the biggest region, west of the Nile.',
      craft: { ok: ['Railways and heavy machines', 'السكك الحديدية والآلات الثقيلة'],
               no: [['Jewellery', 'الحلي'], ['Fertiliser', 'الأسمدة']] },
      why: 'Iron is the base of modern industry: railways and heavy machines are made from it.',
      src: 'Social Studies book p.70' },
    { id: 'gold', ar: 'الذهب', en: 'Gold', site: 'منجم السكري', siteEn: 'Sukari mine', reg: 'E', cell: [14, 19],
      hint: 'Look in the desert of mountains between the Nile and the Red Sea.',
      miss: 'It’s in the Eastern Desert (الصحراء الشرقية), between the Nile and the Red Sea.',
      craft: { ok: ['Jewellery', 'الحلي'],
               no: [['Electric wires', 'أسلاك الكهرباء'], ['Steel and paint', 'الصلب والدهانات']] },
      why: 'Gold is a rare metal. It’s used to make jewellery, and in treating some illnesses.',
      src: 'Social Studies book p.70' },
    { id: 'phos', ar: 'الفوسفات', en: 'Phosphate', site: 'أبو طرطور', siteEn: 'Abu Tartur', reg: 'W', cell: [13, 10],
      hint: 'Same big desert as the iron: west of the Nile, further south.',
      miss: 'It’s in the Western Desert (الصحراء الغربية), west of the Nile.',
      craft: { ok: ['Fertiliser and pesticides', 'الأسمدة الكيماوية والمبيدات الحشرية'],
               no: [['Railways', 'السكك الحديدية'], ['Jewellery', 'الحلي']] },
      why: 'Phosphate is used to make chemical fertilisers and pesticides for farms.',
      src: 'Social Studies book p.70' },
    { id: 'mang', ar: 'المنجنيز', en: 'Manganese', site: 'أم بجمة', siteEn: 'Umm Bogma', reg: 'S', cell: [5, 16],
      hint: 'Find the triangle of land between the two gulfs, in the north-east.',
      miss: 'It’s in the Sinai Peninsula (شبه جزيرة سيناء), the triangle between the two gulfs.',
      craft: { ok: ['Steel and paint', 'الصلب والدهانات'],
               no: [['Fertiliser', 'الأسمدة'], ['Jewellery', 'الحلي']] },
      why: 'Manganese goes into making steel and paints.',
      src: 'Social Studies book p.70' }
  ],
  energy: [
    { id: 'coal',  ar: 'الفحم', en: 'Coal', at: 'جبل المغارة', ren: false },
    { id: 'oil',   ar: 'البترول', en: 'Oil', at: 'خليج السويس', ren: false },
    { id: 'gas',   ar: 'الغاز الطبيعي', en: 'Natural gas', at: 'حقل ظُهر', ren: false },
    { id: 'sun',   ar: 'الطاقة الشمسية', en: 'Solar', at: 'محطة بنبان', ren: true },
    { id: 'wind',  ar: 'طاقة الرياح', en: 'Wind', at: 'محطة جبل الزيت', ren: true },
    { id: 'hydro', ar: 'الطاقة الكهرومائية', en: 'Hydro (falling water)', at: 'محطة السد العالي', ren: true }
  ],
  energySrc: 'Social Studies book p.72–73',
  why: { q: 'Why does Egypt build solar and wind stations?',
         ok: 'They’re clean: they don’t pollute and they never run out',
         no: ['They’re dug up from under the ground, like minerals', 'They only work at night'],
         hint: 'Think about what happened to your coal, oil and gas.',
         why: 'Renewable energy is clean, doesn’t pollute and never runs out. That’s the answer in the school’s revision sheet.',
         src: 'Social Studies revision answers' },
  recall: [
    { q: 'Where is <span lang="ar">الذهب</span> (gold) mined?', ok: 'منجم السكري', no: ['الواحات البحرية', 'أم بجمة'],
      hint: 'It’s the mine in the Eastern Desert.', why: 'Gold comes from منجم السكري (Sukari mine) in the Eastern Desert.', src: 'Social Studies book p.70' },
    { q: 'Where is <span lang="ar">الفوسفات</span> (phosphate) mined?', ok: 'أبو طرطور', no: ['منجم السكري', 'جبل المغارة'],
      hint: 'It’s in the Western Desert, like the iron.', why: 'Phosphate comes from أبو طرطور (Abu Tartur) in the Western Desert.', src: 'Social Studies book p.70' }
  ]
};

/* ---------- Time Glitch: Social Studies Unit 2, plus the book's term review (p.93) ---------- */
const TG = {
  eras: [
    { ar: 'العصر الحجري القديم', en: 'Old Stone Age' },
    { ar: 'العصر الحجري الحديث', en: 'New Stone Age' },
    { ar: 'العصر العتيق', en: 'Archaic Age' },
    { ar: 'الدولة القديمة', en: 'Old Kingdom' },
    { ar: 'الدولة الوسطى', en: 'Middle Kingdom' },
    { ar: 'الدولة الحديثة', en: 'New Kingdom' },
    { ar: 'البطالمة', en: 'Ptolemies' }
  ],
  facts: [
    { era: 0, ms: 'm3', ar: 'في العصر الحجري القديم نزل المصري القديم من الهضاب إلى نهر النيل.',
      en: 'In the Old Stone Age, ancient Egyptians came down from the plateaus to the Nile.',
      bad: 'العصر الحجري القديم', fix: 'العصر الحجري الحديث', alt: ['عصر الدولة القديمة', 'عصر البطالمة'],
      jh: 'Where did people live in the Old Stone Age: by the Nile, or up on the plateaus?',
      fh: 'Which age came right after the Old Stone Age?',
      why: 'In the Old Stone Age they lived on the plateaus, in caves. They came down to the Nile in the New Stone Age.',
      src: 'Social Studies book p.47 and review p.93' },
    { era: 1, ms: 'm3', ar: 'في العصر الحجري الحديث عرف المصري القديم الزراعة، وبدأ في بناء منازل من الطوب اللبن.',
      en: 'In the New Stone Age, ancient Egyptians learned farming and began building houses from mud bricks.',
      jh: 'Look again: every part of this one matches the book.',
      why: 'That’s right: farming and mud-brick houses began in the New Stone Age, by the Nile.',
      src: 'Social Studies book p.47' },
    { era: 2, ms: 'm2', ar: 'قام الملك رمسيس بتوحيد مصر العليا والسفلى في بداية عصر الأسرات.',
      en: 'King Ramses united Upper and Lower Egypt at the start of the age of dynasties.',
      bad: 'الملك رمسيس', fix: 'الملك مينا', alt: ['الملك أحمس', 'الملك سنوسرت الثالث'],
      jh: 'Who was the first king to unite Egypt?',
      fh: 'He also built the city of Memphis («من نفر»).',
      why: 'King Narmer (Menes) united Egypt in 3200 BC and built Memphis as its capital.',
      src: 'Social Studies book p.49 and review p.93' },
    { era: 3, ms: 'm1', ar: 'عُرف عصر الدولة الحديثة بعصر بناة الأهرامات.',
      en: 'The New Kingdom was known as the age of the pyramid builders.',
      bad: 'الدولة الحديثة', fix: 'الدولة القديمة', alt: ['الدولة الوسطى', 'العصر العتيق'],
      jh: 'Which kingdom built so many pyramids?',
      fh: 'The pyramids came early: in the first of the three kingdoms.',
      why: 'The Old Kingdom is the age of the pyramid builders, because so many pyramids were built then.',
      src: 'Social Studies book p.53 and review p.93' },
    { era: 4, ms: 'm1', ar: 'سُمّي عصر الدولة الوسطى بعصر الرخاء الاقتصادي.',
      en: 'The Middle Kingdom was called the age of economic prosperity.',
      jh: 'Look again: every part of this one matches the book.',
      why: 'That’s right: its kings built up farming, industry, trade and building.',
      src: 'Social Studies book p.54' },
    { era: 5, ms: 'm2', ar: 'قاد تحتمس الثالث ثورة ضد الهكسوس وأسس الدولة الحديثة.',
      en: 'Thutmose III led a revolt against the Hyksos and founded the New Kingdom.',
      bad: 'تحتمس الثالث', fix: 'أحمس', alt: ['مينا', 'رمسيس الثاني'],
      jh: 'Was Thutmose III really the king who drove out the Hyksos?',
      fh: 'His mother, Queen Ahhotep (إياح حتب), encouraged him.',
      why: 'King Ahmose defeated the Hyksos and drove them out. Thutmose III is the king of the Battle of Megiddo.',
      src: 'Social Studies book p.54–55 and review p.93' },
    { era: 6, ms: 'm2', ar: 'خطط بطليموس الأول لبناء مدينة الإسكندرية لتكون عاصمة لمصر.',
      en: 'Ptolemy I planned to build Alexandria as Egypt’s capital.',
      bad: 'بطليموس الأول', fix: 'الإسكندر الأكبر', alt: ['رمسيس الثاني', 'كليوباترا السابعة'],
      jh: 'Who planned Alexandria, and who only finished it?',
      fh: 'The city is named after him.',
      why: 'Alexander the Great planned Alexandria in 331 BC. Ptolemy I finished building it.',
      src: 'Social Studies book p.59–60 and review p.93' },
    { era: 6, ms: 'm4', ar: 'بعد هزيمة كليوباترا السابعة في موقعة أكتيوم البحرية عام ٣١ ق.م تحولت مصر إلى ولاية رومانية.',
      en: 'After Cleopatra VII lost the sea battle of Actium in 31 BC, Egypt became a Roman province.',
      jh: 'Look again: every part of this one matches the book.',
      why: 'That’s right: the Ptolemies’ rule ended and Egypt became a Roman province.',
      src: 'Social Studies book p.61' }
  ],
  timeline: [
    { ar: 'الملك مينا يوحّد مصر', en: 'Menes unites Egypt', when: '3200 BC' },
    { ar: 'بناء الأهرامات', en: 'The pyramids are built', when: 'Old Kingdom' },
    { ar: 'حفر قناة سيزوستريس', en: 'The Sesostris Canal is dug', when: 'Middle Kingdom' },
    { ar: 'أحمس يطرد الهكسوس', en: 'Ahmose drives out the Hyksos', when: 'After the Middle Kingdom' },
    { ar: 'الإسكندر الأكبر يدخل مصر', en: 'Alexander the Great takes Egypt', when: '332 BC' },
    { ar: 'موقعة أكتيوم البحرية', en: 'The sea battle of Actium', when: '31 BC' }
  ],
  timelineSrc: 'Social Studies book p.49–61'
};

/* ---------- Kit Room: Arabic grammar ---------- */
const KIT = {
  signs: { 'الضمة': 'ـُ', 'الفتحة': 'ـَ', 'الكسرة': 'ـِ', 'الألف': 'ا', 'الواو': 'و', 'الياء': 'ي' },
  guide: [
    { t: 'مفرد / جمع تكسير', en: 'One, or a broken plural', home: 'الضمة', away: 'الفتحة' },
    { t: 'مثنى', en: 'A pair (two)', home: 'الألف', away: 'الياء' },
    { t: 'جمع مذكر سالم', en: 'Plural ending ـون / ـين', home: 'الواو', away: 'الياء' },
    { t: 'جمع مؤنث سالم', en: 'Plural ending ـات', home: 'الضمة', away: 'الكسرة', odd: true }
  ],
  cards: [
    { s: ['كَتَبَ', 'الطَّالِبَانِ', 'رِسَالَتَيْنِ.'], t: 1, role: 'فاعل', kase: 'رفع', sign: 'الألف', type: 'مثنى',
      en: 'The two students wrote two letters.', src: 'Arabic first-term revision, week 7',
      traps: { 0: 'كتب is the verb: the action itself.', 2: 'رسالتين is what they wrote. Who wrote?' } },
    { s: ['كَتَبَ', 'الطَّالِبَانِ', 'رِسَالَتَيْنِ.'], t: 2, role: 'مفعول به', kase: 'نصب', sign: 'الياء', type: 'مثنى',
      en: 'The two students wrote two letters.', src: 'Arabic first-term revision, week 7',
      traps: { 0: 'كتب is the verb: the action itself.', 1: 'الطالبان did the writing: that’s the فاعل. What did they write?' } },
    { s: ['قَرَأَ', 'المُعَلِّمُونَ', 'مُحْتَوَاهُمَا', 'بِعِنَايَةٍ.'], t: 1, role: 'فاعل', kase: 'رفع', sign: 'الواو', type: 'جمع مذكر سالم',
      en: 'The teachers read what was in them carefully.', src: 'Arabic first-term revision, week 7',
      traps: { 0: 'قرأ is the verb.', 2: 'محتواهما is what they read. Who read?', 3: 'بعناية tells how: carefully.' } },
    { s: ['كَرَّمَ', 'المُدِيرُ', 'المُعَلِّمِينَ', 'عَلَى', 'جُهُودِهِمْ.'], t: 2, role: 'مفعول به', kase: 'نصب', sign: 'الياء', type: 'جمع مذكر سالم',
      en: 'The principal honoured the teachers for their efforts.', src: 'Arabic first-term revision, week 7',
      traps: { 0: 'كرّم is the verb.', 1: 'المدير did the honouring: that’s the فاعل. Who was honoured?', 3: 'على is a small joining word (حرف جر).', 4: 'جهودهم comes after على.' } },
    { s: ['حَصَدَ', 'الفَلَّاحُ', 'الثَّمَرَاتِ.'], t: 2, role: 'مفعول به', kase: 'نصب', sign: 'الكسرة', type: 'جمع مؤنث سالم',
      en: 'The farmer harvested the fruits.', src: 'Feminine plural worksheet (29 Oct)',
      traps: { 0: 'حصد is the verb.', 1: 'الفلاح did the harvesting: that’s the فاعل. What did he harvest?' } },
    { s: ['نَزُورُ', 'المَكْتَبَةَ', 'حُبًّا', 'فِي', 'القِرَاءَةِ.'], t: 2, role: 'مفعول لأجله', kase: 'نصب', sign: 'الفتحة', type: 'مفرد',
      en: 'We visit the library out of love for reading.', src: 'Arabic book, purpose-object lesson',
      traps: { 0: 'نزور is the verb.', 1: 'المكتبة is what we visit (مفعول به). Ask: why do we visit?', 3: 'في is a small joining word (حرف جر).', 4: 'القراءة comes after في.' } }
  ],
  ref: [
    { bad: 'يَطِيرَانِ العُصْفُورَيْنِ فِي السَّمَاءِ.', ok: 'يَطِيرُ العُصْفُورَانِ فِي السَّمَاءِ.',
      no: ['يَطِيرَانِ العُصْفُورَانِ فِي السَّمَاءِ.', 'يَطِيرُ العُصْفُورَيْنِ فِي السَّمَاءِ.'],
      en: 'The two sparrows fly in the sky.',
      hint: 'Who is doing the flying? A pair doing the action wears the home kit.',
      why: 'العصفوران does the action, so it wears the home kit: a pair takes ألف. And when the verb comes first, it stays singular: يطير.',
      src: 'Dual subject and object worksheet' },
    { bad: 'كَرَّمَ المُدِيرُ الفَائِزَاتُ.', ok: 'كَرَّمَ المُدِيرُ الفَائِزَاتِ.',
      no: ['كَرَّمَ المُدِيرُ الفَائِزَاتَ.', 'كَرَّمَ المُدِيرِ الفَائِزَاتِ.'],
      en: 'The principal honoured the winners (girls).',
      hint: 'الفائزات is the away player. Check the odd row of the kit guide.',
      why: 'الفائزات is the مفعول به, so it plays away. An ـات plural’s away kit is a كسرة, never a فتحة. And المدير, the doer, keeps its ضمة.',
      src: 'Feminine plural worksheet (29 Oct)' },
    { bad: 'يَقِفُ التَّلَامِيذُ فِي صُفُوفٍ؛ حِرْصٌ عَلَى النِّظَامِ.', ok: 'يَقِفُ التَّلَامِيذُ فِي صُفُوفٍ؛ حِرْصًا عَلَى النِّظَامِ.',
      no: ['يَقِفُ التَّلَامِيذُ فِي صُفُوفٍ؛ حِرْصٍ عَلَى النِّظَامِ.', 'يَقِفُ التَّلَامِيذَ فِي صُفُوفٍ؛ حِرْصٌ عَلَى النِّظَامِ.'],
      en: 'The pupils stand in lines, because they care about order.',
      hint: 'Ask لماذا؟: why do they stand in lines? That word is the away player.',
      why: 'حرصًا answers لماذا؟, so it’s the مفعول لأجله and plays away: حِرْصًا.',
      src: 'Purpose-object answer sheet' }
  ]
};

/* ---------- Word Mine: paragraphs from the school's Arabic first-term revision ---------- */
const MINE = {
  levels: [
    { name: 'The letters',
      words: ['كتب', 'الطالبان', 'رسالتَين', 'يُعبِّران', 'فيهما', 'عن', 'تقديرهما', 'وحُبِّهما', 'لمعلِّميهم،', 'وصلت', 'الرسالتان', 'إلى', 'المديرين،', 'وقد', 'قرأ', 'المعلِّمون', 'محتواهما', 'بعناية،', 'وأشاد', 'المسؤولون', 'بأسلوب', 'الكاتبَين،', 'فأرسل', 'المدير', 'العام', 'الهديتين', 'للطالبَين', 'اللذَين', 'ساهَما', 'في', 'كتابة', 'الرسالتَين،', 'وكرَّم', 'المدير', 'المعلِّمين', 'على', 'جهودهم', 'مع', 'الطلاب.'],
      en: 'The two students wrote two letters showing their respect and love for their teachers. The two letters reached the principals, and the teachers read them carefully. The officials praised the two writers’ style, so the general manager sent the two gifts to the two students who helped write the letters, and the principal honoured the teachers for their efforts with the students.',
      src: 'Arabic first-term revision, week 7',
      jobs: [
        { ms: 'm1', q: 'Mine a <span lang="ar">فاعل</span> that is a pair (<span lang="ar">مثنى</span>).', ok: [1, 10],
          hint: 'Look for a doer that ends in ـانِ.',
          traps: { 2: 'رسالتين is what they wrote, not the doer.', 26: 'للطالبين starts with لِـ: it’s a مجرور word, not a doer.', 31: 'This one comes after «كتابة», so it isn’t doing anything here.' },
          irab: 'فاعل مرفوع، وعلامة رفعه الألف؛ لأنه مثنى.' },
        { ms: 'm1', q: 'Mine a <span lang="ar">فاعل</span> that is a <span lang="ar">جمع مذكر سالم</span> (a plural ending in ـون).', ok: [15, 19],
          hint: 'Plural doers end in ـونَ.',
          traps: { 34: 'المعلمين ends in ـين: that’s the away kit. A doer wears the home kit, ـون.', 12: 'المديرين comes after إلى: it’s مجرور.' },
          irab: 'فاعل مرفوع، وعلامة رفعه الواو؛ لأنه جمع مذكر سالم.' },
        { ms: 'm2', q: 'Mine the <span lang="ar">مفعول به</span> of <span lang="ar">«فأرسل»</span> (sent): what was sent?', ok: [25],
          hint: 'What did the general manager send?',
          traps: { 23: 'المدير is who sent it: the فاعل.', 24: 'العام describes the manager.', 26: 'للطالبين is who it was sent to: it starts with لِـ.' },
          irab: 'مفعول به منصوب، وعلامة نصبه الياء؛ لأنه مثنى.' },
        { ms: 'm2', q: 'Mine the <span lang="ar">مفعول به</span> of <span lang="ar">«وكرَّم»</span> (honoured): who was honoured?', ok: [34],
          hint: 'Who did the principal honour?',
          traps: { 33: 'المدير did the honouring: the فاعل.', 8: 'لمعلميهم starts with لِـ: it’s مجرور.', 38: 'الطلاب comes after «مع».' },
          irab: 'مفعول به منصوب، وعلامة نصبه الياء؛ لأنه جمع مذكر سالم.' }
      ] },
    { name: 'The countryside',
      words: ['الريف', 'عالم', 'ساحر،', 'تُشرق', 'الشمس', 'صباحًا', 'على', 'أرضه', 'فيرى', 'الإنسان', 'الفَلَّاحِينَ', 'مستيقظين', 'مبكِّرًا', 'ذاهبين', 'للأرض', 'لزراعتها،', 'يذهب', 'الإنسان', 'للريف', 'حصولًا', 'على', 'الصفاء', 'الذهني؛', 'فيمارس', 'أَمْرَيْنِ:', 'طرد', 'الأحزان', 'وانتعاش', 'الأبدان،', 'ففي', 'الريف', 'تتناثر', 'الأشجار', 'وتغرِّد', 'العصافير', 'أصواتًا', 'عذبة', 'الألحان.'],
      en: 'The countryside is a magical world. The sun rises in the morning over its land, and a person sees the farmers awake early, heading out to farm the land. People go to the countryside to find peace of mind, so they do two things: chase away sadness and refresh the body. In the countryside, trees spread everywhere and birds sing sweet songs.',
      src: 'Arabic first-term revision, term review',
      jobs: [
        { ms: 'm4', q: 'Mine a <span lang="ar">مفعول به</span> that is a plural (<span lang="ar">جمع مذكر سالم</span>, ending <span lang="ar">ـِينَ</span>).', ok: [10],
          hint: 'Who does the person see in the morning?',
          traps: { 24: 'أمرين has a fatha before the ي (ـَيْن): that’s a pair, not a plural.', 11: 'مستيقظين tells us how the farmers were. Who does he see?', 13: 'ذاهبين tells us where the farmers were heading. Who does he see?' },
          irab: 'مفعول به منصوب، وعلامة نصبه الياء؛ لأنه جمع مذكر سالم.' },
        { ms: 'm4', q: 'Mine a <span lang="ar">مفعول به</span> that is a pair (<span lang="ar">مثنى</span>, ending <span lang="ar">ـَيْنِ</span>).', ok: [24],
          hint: 'How many things do people do in the countryside?',
          traps: { 10: 'الفلاحين has a kasra before the ي (ـِين): that’s a plural, not a pair.' },
          irab: 'مفعول به منصوب، وعلامة نصبه الياء؛ لأنه مثنى.' },
        { ms: 'm3', q: 'Mine the <span lang="ar">مفعول لأجله</span>: the word that answers <span lang="ar">لماذا؟</span> Why do people go to the countryside?', ok: [19],
          hint: 'Ask: لماذا يذهب الإنسان للريف؟',
          traps: { 5: 'صباحًا tells when, not why.', 12: 'مبكرًا tells when, not why.' },
          irab: 'مفعول لأجله منصوب، وعلامة نصبه الفتحة.' },
        { ms: 'm1', q: 'Mine the <span lang="ar">فاعل</span> of <span lang="ar">«وتغرِّد»</span> (sing): who sings?', ok: [34],
          hint: 'Who is singing in the countryside?',
          traps: { 35: 'أصواتًا is what they sing, not who sings.', 32: 'الأشجار is the doer of «تتناثر», not of «تغرِّد».' },
          irab: 'فاعل مرفوع، وعلامة رفعه الضمة.' }
      ] }
  ]
};
