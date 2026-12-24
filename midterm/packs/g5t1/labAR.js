// Arabic mini-scenes. The page number selects a question and two or three
// possible versions of the scene. The same highlight links the two languages.
const arLabPages = {
  2: ['Where did a drop of Nile water go after the match?',
    ['My bottle', 'drop bottle', 'أَشْرَبُ *الْمَاءَ* بَعْدَ اللَّعِبِ.', 'I drink *water* after playing.', 'Water from the river is treated first. Then it can fill your bottle.'],
    ['My lunch', 'drop sprout', 'يَسْقِي الْفَلَّاحُ *الزَّرْعَ*.', 'The farmer waters *the crops*.', 'Even the tomato in your sandwich needed water. Does the river help only farmers?']],
  3: ['Make a poster to keep litter out of the Nile. Who speaks?',
    ['You', 'bottle wave', 'لَا تَرْمِ *الزُّجَاجَةَ* فِي النِّيلِ.', 'Don’t throw *the bottle* in the Nile.', 'You give one clear instruction. Someone with an empty bottle knows what to do.'],
    ['The river', 'wave voice', 'أَنَا النِّيلُ. *أَنْقِذُونِي* مِنَ التَّلَوُّثِ!', 'I’m the Nile. *Save me* from pollution!', 'A river can’t shout. Giving it a voice makes us picture someone who needs our help.']],
  4: ['Your friend missed lunch. What would show that you’re generous?',
    ['Say it', 'voice bread', 'أَنَا *كَرِيمٌ*.', 'I am *generous*.', 'That tells your friend what you think about yourself. Is anyone less hungry yet?'],
    ['Show it', 'bread bread', '*قَسَمْتُ* رَغِيفِي بَيْنِي وَبَيْنَ صَدِيقِي.', 'I *split* my loaf with my friend.', 'Now you each have half. When a story asks what someone is like, use an action as your proof.']],
  5: ['Call a goal on the radio. Two players celebrate. Which word comes first?',
    ['Players first', 'pair ball', 'اللَّاعِبَانِ *يَفْرَحَانِ*.', 'The two players *celebrate*.', 'Start with the pair. You can hear the long “aan” sound on the players and again on the action.'],
    ['Action first', 'ball pair', '*يَفْرَحُ* اللَّاعِبَانِ.', 'The two players *celebrate*.', 'The action comes first, so use the short verb here. The word for players still tells us there are two.']],
  6: ['Read the team list aloud. What happens to the first sound when you say “and”?',
    ['Start a line', 'kid', '*اِبْنِي* يَلْعَبُ.', '*My son* plays.', 'Say “ib-nee”. The plain alif at the start helps you get going with a short i sound.'],
    ['Join two names', 'pair', 'أَخِي *وَابْنِي* يَلْعَبَانِ.', 'My brother *and my son* play.', 'Say “wab-nee” in one go. Keep the alif on paper, but skip its starting sound when you join. That’s hamzat al-wasl.']],
  7: ['The plants look thirsty. Follow the water to find a fix.',
    ['See the problem', 'sun sprout', '*ذَبُلَتِ* النَّبَاتَاتُ.', 'The plants *wilted*.', 'Drooping leaves show something is wrong. Check the hose before you turn the tap up.'],
    ['Check the hose', 'hose drop', '*يَتَسَرَّبُ* الْمَاءُ مِنَ الْخُرْطُومِ.', 'Water *leaks* from the hose.', 'There’s a hole. That explains why so little water reaches the plants.'],
    ['Patch it', 'drop sprout', 'وَصَلَ الْمَاءُ إِلَى *الْجُذُورِ*.', 'Water reached *the roots*.', 'Feel the soil near the roots. Damp soil is a clue that your repair worked.']],
  8: ['Ask the principal for a class trip. Pick a place and see how the reason changes.',
    ['High Dam', 'wave wall', 'نَرْجُو زِيَارَةَ السَّدِّ الْعَالِي *لِنَفْهَمَ كَيْفَ نُخَزِّنُ الْمَاءَ*.', 'We’d like to visit the High Dam *to see how we store water*.', 'The dam holds water back. Your reason tells the principal what the class can learn there.'],
    ['Pharaonic Village', 'scroll sun', 'نَرْجُو زِيَارَةَ الْقَرْيَةِ الْفِرْعَوْنِيَّةِ *لِنَعْرِفَ كَيْفَ عَاشَ الْمِصْرِيُّونَ الْقُدَمَاءُ*.', 'We’d like to visit the Pharaonic Village *to learn how ancient Egyptians lived*.', 'Keep the polite opening. A new destination needs a new reason for going.']],
  9: ['Who brings a drink to a thirsty team?',
    ['A teammate', 'kid bottle', 'يَسْقِي صَدِيقِي *اللَّاعِبِينَ*.', 'My friend gives *the players* water.', 'Picture your friend handing out bottles. A water carrier brings water to people.'],
    ['A poet’s river', 'wave sprout', 'يَسْقِي النِّيلُ *النَّاسَ وَالزَّرْعَ*.', 'The Nile gives *people and crops* water.', 'Now give that same job to a whole river. The poet helps you picture a gift big enough for a country.']],
  10: ['Write a postcard from the riverbank. How excited do you sound?',
    ['Describe it', 'wave sprout', 'شَاطِئُ النِّيلِ *أَخْضَرُ*.', 'The bank of the Nile is *green*.', 'A friend could draw the scene from your words. Can they tell how much you love it?'],
    ['Add a picture', 'wave flower rose', 'شَاطِئُ النِّيلِ *جَنَّةٌ*.', 'The bank of the Nile is *paradise*.', 'Calling it paradise shows how wonderful it feels. Which place would your friend want to visit?']],
  11: ['Why would a poet call the Nile a loom? Make a cotton shirt.',
    ['Water', 'drop cotton', 'نَمَا *الْقُطْنُ* بِمَاءِ النِّيلِ.', '*Cotton* grew with water from the Nile.', 'Start with the soft white fibres on a cotton plant.'],
    ['Spin', 'cotton spool', 'غَزَلْنَا الْقُطْنَ *خُيُوطًا*.', 'We spun the cotton into *threads*.', 'Twist fibres together to make long threads. Now you have something to weave.'],
    ['Weave', 'spool shirt', 'نَسَجْنَا الْقُمَاشَ عَلَى *النَّوْلِ*.', 'We wove cloth on *a loom*.', 'Cut and sew the cloth into a shirt. Calling the Nile a loom links your shirt all the way back to the river.']],
  12: ['Draw a brown riverbank. Who holds the paintbrush?',
    ['An artist', 'brush wave', 'لَوَّنَ *الرَّسَّامُ* الشَّاطِئَ.', '*The artist* coloured the bank.', 'An artist really can dip a brush into brown paint.'],
    ['The Nile', 'wave brush', 'لَوَّنَ *النِّيلُ* الشَّاطِئَ.', '*The Nile* coloured the bank.', 'Imagine the river painting with the brown mud it carries. Giving it an artist’s job is a figure of speech.']],
  13: ['Two captains have one pitch. Put the action in slow motion.',
    ['Who shared?', 'pair', 'تَقَاسَمَ *الْقَائِدَانِ* الْمَلْعَبَ.', '*The two captains* shared the pitch.', 'The pair did the sharing. Hear the “aan” ending for two people doing the action.'],
    ['Shared what?', 'pitch', 'تَقَاسَمَ الْقَائِدَانِ *الْمَلْعَبَ*.', 'The two captains shared *the pitch*.', 'The pitch is what they shared. It’s the object, so this word ends with a little a sound.']],
  14: ['Your team agreed that “mango” means pass left. Who hears you?',
    ['Other team', 'voice mango', 'سَمِعْتُ كَلِمَةَ *مَانْجُو*.', 'I heard the word *mango*.', 'They picture a fruit. They heard the sound but missed the plan.'],
    ['Our team', 'left ball', 'مَرِّرِ الْكُرَةَ *يَسَارًا*.', 'Pass the ball *left*.', 'You know the plan. In the history passage, the senders and receivers understood Nubian, a real language.']],
  15: ['Help a new teammate understand a pass. Follow one message.',
    ['Hear it', 'kid voice', '*مَرِّرِ* الْكُرَةَ!', '*Pass* the ball!', 'The captain calls in Arabic. Your new teammate speaks English and looks puzzled.'],
    ['Translate it', 'pair ball', '*مَرِّرِ* الْكُرَةَ!', '*Pass* the ball!', 'Say the English line aloud. A translator carries the same idea across languages so the player can act on it.']],
  16: ['Where should the driver take your team? Change one tiny word.',
    ['Going there', 'bus pitch', 'نَذْهَبُ *إِلَى الْمَلْعَبِ*.', 'We go *to the pitch*.', 'The pitch is your destination. The little word for “to” gives this place name a final i sound.'],
    ['Going home', 'pitch bus', 'نَعُودُ *مِنَ الْمَلْعَبِ*.', 'We return *from the pitch*.', 'Now the pitch is your starting point. Both “from” and “to” are prepositions. Hear the same i on the place name.']],
  17: ['The match time changed. How will your friend in another town find out?',
    ['Pigeon', 'letter bird', 'حَمَلَتِ *الْحَمَامَةُ* رِسَالَةً صَغِيرَةً.', '*The pigeon* carried a tiny message.', 'A homing pigeon must fly back to its loft. A storm on the way could slow it down.'],
    ['Email', 'letter screen', 'وَصَلَتِ الرِّسَالَةُ *فِي ثَوَانٍ*.', 'The message arrived *in seconds*.', 'An email can travel almost instantly. Your friend still needs to check it before leaving home.']],
  18: ['Track the same two letters. Listen to the ending as their job changes.',
    ['Send them', 'kid letter letter', 'أَرْسَلْتُ *الرِّسَالَتَيْنِ*.', 'I sent *the two letters*.', 'What did I send? The letters are the object. Say the ending “ayni” and hold up two fingers.'],
    ['They arrive', 'letter letter home', 'وَصَلَتِ *الرِّسَالَتَانِ*.', '*The two letters* arrived.', 'What arrived? Those same two letters are now the subject. Keep two fingers up and say “aani”.']],
  19: ['The prize ceremony starts. Who gives the awards?',
    ['Teachers give', 'pair cup kid', 'كَرَّمَ *الْمُعَلِّمُونَ* التِّلْمِيذَ.', '*The teachers* honoured the pupil.', 'The teachers do the action. Listen for “oona” at the end of their name.'],
    ['Teachers receive', 'kid cup pair', 'كَرَّمَ الْمُدِيرُ *الْمُعَلِّمِينَ*.', 'The principal honoured *the teachers*.', 'The teachers receive the honour. Say “eena” instead. The ending tells you who gets the applause.']],
  20: ['Build a bridge from two towers and a strip of card. Try it both ways.',
    ['One builder', 'wall kid', 'أَبْنِي الْجِسْرَ *وَحْدِي*.', 'I’m building the bridge *alone*.', 'Both hands are holding up the towers. How will you lay the card across them?'],
    ['Two builders', 'pair bridge', 'نَبْنِي الْجِسْرَ *مَعًا*.', 'We’re building the bridge *together*.', 'One holds the towers. One lays the card. This is what the poet’s call to help each other looks like.']],
  21: ['Lead the team chant. How does the captain get everyone moving?',
    ['Share the idea', 'pair', 'نَتَعَاوَنُ *مَعًا*.', 'We work *together*.', 'Say “together” twice with a friend. A repeated word can make the message stick.'],
    ['Call the team', 'voice pair', '*هَيَّا* نَتَعَاوَنْ!', '*Come on*, let’s help each other!', 'Call out the first word like a captain. Now the line invites everyone to start right away.']],
  22: ['The fans are too loud. Send a message across the pitch.',
    ['Shout', 'voice ball', 'مَرِّرِ الْكُرَةَ *يَمِينًا*!', 'Pass the ball *right*!', 'Try saying this while a friend drums on the table. Can they hear which way to pass?'],
    ['Point', 'ball right', 'أُشِيرُ *بِيَدِي* إِلَى الْيَمِينِ.', 'I point right *with my hand*.', 'Now point without speaking. A gesture can carry the whole message, but the other team can see it too.']],
  23: ['The ball hit the post. Turn a match report into a diary.',
    ['Report', 'ball goal', '*اِصْطَدَمَتِ* الْكُرَةُ بِالْقَائِمِ.', 'The ball *hit* the post.', 'A camera could show this. Your diary can tell us something the camera missed.'],
    ['Feeling', 'kid heart', '*حَزِنْتُ* لِضَيَاعِ الْفُرْصَةِ.', '*I felt sad* about missing the chance.', 'Only you know how it felt. Write that down in your own voice.'],
    ['Next time', 'pair ball', '*سَأَتَدَرَّبُ* غَدًا مَعَ صَدِيقِي.', '*I’ll practise* with my friend tomorrow.', 'Now your future self can remember what you decided to do about it.']],
  24: ['You’re reading a comic. Cover the name and listen for who draws.',
    ['Omar', 'kid brush', 'عُمَرُ *يَرْسُمُ* عَلَمًا.', 'Omar *draws* a flag.', 'The action begins with “ya”. Here it has a hidden “he” that points back to Omar.'],
    ['Salma', 'girl brush', 'سَلْمَى *تَرْسُمُ* عَلَمًا.', 'Salma *draws* a flag.', 'Now the action begins with “ta”. Here the hidden “she” points back to Salma.']],
  25: ['Freeze the keeper just before a penalty. How is he standing?',
    ['Ready', 'kid goal', 'وَقَفَ الْحَارِسُ *مُنْتَبِهًا*.', 'The keeper stood *alert*.', 'His eyes are on the ball. The last word tells you his state at that moment.'],
    ['Distracted', 'bird goal', 'وَقَفَ الْحَارِسُ *شَارِدًا*.', 'The keeper stood *distracted*.', 'He’s watching a bird instead. Ask “how?” to spot the word that changed your picture.']],
  26: ['Same flowers, different reason. What would you write on the card?',
    ['Thank you', 'flower letter', 'قَدَّمْتُ الزُّهُورَ *شُكْرًا لِمُعَلِّمِي*.', 'I gave flowers *to thank my teacher*.', 'What did you give? Flowers. Why? To say thanks. The reason helps you write the card.'],
    ['Well done', 'flower cup', 'قَدَّمْتُ الزُّهُورَ *احْتِفَالًا بِالْفَوْزِ*.', 'I gave flowers *to celebrate the win*.', 'The gift stayed the same. The word for celebrating gives a new reason for giving it.']],
  27: ['The florist has two flowers. Which one should go in your vase?',
    ['By the window', 'window flower', 'أُرِيدُ الزَّهْرَةَ *الَّتِي* بِجَانِبِ النَّافِذَةِ.', 'I want the flower *that* is by the window.', '“That” joins the flower to a clue about where it is. Now the florist can pick the right one.'],
    ['By the door', 'rose door', 'أُرِيدُ الزَّهْرَةَ *الَّتِي* بِجَانِبِ الْبَابِ.', 'I want the flower *that* is by the door.', 'The linking word stays put. Change the clue after it to point to a different flower.']],
  28: ['Decorate one table with a friend. Can both of you get your favourite?',
    ['My pick', 'rose rose', 'أُحِبُّ الزُّهُورَ *الْحَمْرَاءَ*.', 'I like *red* flowers.', 'That’s my taste. It tells you what I like, without deciding what everyone else should like.'],
    ['Your pick', 'flower flower', 'أَنْتَ تُحِبُّ الزُّهُورَ *الصَّفْرَاءَ*.', 'You like *yellow* flowers.', 'You prefer a different colour. Can we find room for both ideas?'],
    ['Mix them', 'rose flower rose', 'نَضَعُهَا *مَعًا* فِي مِزْهَرِيَّةٍ وَاحِدَةٍ.', 'We put them *together* in one vase.', 'We didn’t have to agree on a favourite to make something together.']],
  29: ['Build the poet’s shelter before the rain starts. What does each part do?',
    ['Walls', 'wall wall', '*الْجُدْرَانُ* تَحْمِلُ السَّقْفَ.', '*The walls* hold up the roof.', 'Stand two books upright. They make sturdy walls, but rain can still fall between them.'],
    ['Add roof', 'home', '*السَّقْفُ* يَحْمِينَا مِنَ الْمَطَرِ.', '*The roof* protects us from rain.', 'Lay a card across the books. Now each part needs the other. The poet uses that picture to explain teamwork.']],
  30: ['Design shirts for two teams. Can you tell who to pass to?',
    ['One colour', 'blue ball blue', 'لِلْفَرِيقَيْنِ *لَوْنٌ وَاحِدٌ*.', 'Both teams wear *one colour*.', 'A quick glance won’t tell you much. Imagine spotting a teammate in a crowd.'],
    ['Two designs', 'blue ball shirt', 'لِكُلِّ فَرِيقٍ *قَمِيصٌ مُخْتَلِفٌ*.', 'Each team has *a different shirt*.', 'One shirt has stripes. Now you can pick out a teammate. Like colours in the story’s painting, differences can help.']],
  31: ['The playground was crowded today. Who will read your words?',
    ['My diary', 'kid scroll', '*شَعَرْتُ بِالضِّيقِ* مِنَ الزِّحَامِ فِي الْفِنَاءِ.', '*I felt upset* by the crowd in the playground.', 'Your diary is private. Tell it what happened and how you felt.'],
    ['School supervisor', 'letter pair', 'سَيِّدِي الْمُشْرِفَ، *أَرْجُو تَنْظِيمَ* اللَّعِبِ فِي الْفِنَاءِ.', 'Dear supervisor, *please help organise* games in the playground.', 'The same event becomes a polite request. Tell the reader what they can do to help.']],
  32: ['Two classes want the pitch. Try two different plans for the supervisor.',
    ['Split the time', 'clock pitch', 'نَقْتَرِحُ أَنْ نَلْعَبَ *بِالتَّنَاوُبِ*.', 'We suggest playing *in turns*.', 'Each class gets the whole pitch for half of break. What if everyone wants to play now?'],
    ['Split the space', 'pitch pitch', 'نَقْتَرِحُ *تَقْسِيمَ الْمَلْعَبِ* إِلَى نِصْفَيْنِ.', 'We suggest *dividing the pitch* in half.', 'Everyone can start now, with less space. Check that each side is big enough to play safely.']],
  33: ['You filmed a farm visit. Find three clues in one sentence.',
    ['Who?', 'kid', 'زَارَ *عُمَرُ* الْمَزْرَعَةَ صَبَاحًا.', '*Omar* visited the farm in the morning.', 'Who made the visit? Omar did. He’s the subject of this action.'],
    ['Visited what?', 'sprout home', 'زَارَ عُمَرُ *الْمَزْرَعَةَ* صَبَاحًا.', 'Omar visited *the farm* in the morning.', 'The farm is the place he visited. Here it’s the direct object of the verb “visited”.'],
    ['When?', 'sun', 'زَارَ عُمَرُ الْمَزْرَعَةَ *صَبَاحًا*.', 'Omar visited the farm *in the morning*.', 'The final word tells you when to film. A time word can save you a trip in the dark.']]
};

// Miniature stage using the same shapes, colours and players as the main game.
function arLabIcon(name) {
  const sky = '#69d4f5', leaf = '#6ada8e', red = '#fc735d', sand = '#f4b679';
  const box = (fill) => rect(-31,-24,62,48,fill,5);
  const shirt = fill => path('M-12-27q12 17 24 0l21 11-8 15-6-4v32h-38V-5l-6 4-8-15Z',fill);
  switch (name) {
    case 'kid': return group(0,33,.38,kid(0,true));
    case 'girl': return group(0,33,.39,kid(1,true));
    case 'pair': return group(-16,33,.36,kid(2,false))+group(14,33,.36,kid(1,true));
    case 'drop': return path('M0-31Q22-3 22 7a22 22 0 0 1-44 0Q-22-3 0-31Z',sky)+path('M-12 6q-1 9 7 11');
    case 'bottle': return rect(-9,-30,18,11,lilac,3)+path('M-8-19h16q9 9 9 16v28q0 6-5 6h-24q-5 0-5-6V-3q0-7 9-16Z',sky)+rect(-17,-3,34,20,paper,3)+circ(0,7,5,mint);
    case 'sprout': return path('M0 26V2Q-31 5-31-22Q0-22 0 2Q0-26 31-26Q31 4 0 2',leaf)+path('M-20 28q20-16 40 0Z',sand);
    case 'voice': return path('M-29-23h58v39H1l-17 13 2-13h-15Z',paper)+path('M-12-8V1M0-16V8M12-9V1');
    case 'wave': return path('M-33 4Q-15-34 23-26Q4-10 22 2l11-5v27h-66Z',sky)+path('M-26 14q8-7 16 0t16 0t16 0');
    case 'bread': return group(0,0,1,path('M-34 12Q-38-19 0-19T34 12Q31 19 0 19T-34 12Z',sand)+path('M-19-15l7 11M-3-18l7 11M13-16l7 11'),-23);
    case 'ball': return circ(0,0,29,paper)+path('M0-12 12-3 7 10H-7L-12-3Z',ink)+path('M0-12V-28M12-3 27-8M7 10 16 23M-7 10-16 23M-12-3-27-8');
    case 'sun': return circ(0,0,19,yellow)+path('M0-31v4M0 31v-4M31 0h-4M-31 0h4M22 22l-3-3M-22-22l3 3M-22 22l3-3M22-22l-3 3');
    case 'hose': return path('M-30 18h21Q-27-24 3-24T30 7H18Q21-12 3-12T6 18H21V30H-30Z',leaf)+rect(16,14,12,18,yellow,2);
    case 'wall': return box(sand)+path('M-31-8h62M-31 8h62M-12-24v16M12-24v16M0-8V8M-12 8v16M12 8v16');
    case 'scroll': return rect(-23,-29,46,58,paper,3)+path('M-14-17h28M-14-6h18M-14 5h28M-14 16h21')+rect(-27,24,54,9,sand,4);
    case 'rose': case 'flower': return path('M0 30v-39M0 23Q0 4 23 4Q23 24 0 23Z',leaf)+path('M0-23C21-45 40-8 19-7Q32 14 7 9Q-13 25-15 4Q-41 2-23-16Q-19-33 0-23Z',name==='rose'?red:yellow)+circ(0,-7,8,paper);
    case 'cotton': return path('M0 29V3M0 18Q1 0 24 2Q24 23 0 18Z',leaf)+path('M-13-19Q0-43 14-19Q38-18 23 4Q6 14 0 5Q-28 15-27-6Q-27-18-13-19Z',paper);
    case 'spool': return rect(-23,-27,46,54,sand,7)+rect(-19,-19,38,38,lilac,3)+path('M-18-11l36 2M-18-2l36 3M-18 6l36 5q15 1 14 16');
    case 'shirt': return shirt(yellow)+path('M-18 1h36v8h-36Z',red)+path('M-18 16h36v8h-36Z',red);
    case 'blue': return shirt(sky);
    case 'brush': return group(0,0,1,rect(-6,-9,12,46,red,6)+path('M-10-3Q-24-29 2-35Q0-24 10-20Q22-11 10-3Z',sand)+rect(-11,-4,22,10,sky,4),44);
    case 'pitch': return box(leaf)+path('M0-24v48M-31-12h10v24h-10M31-12H21v24h10')+circ(0,0,10,'none');
    case 'mango': return path('M4-21Q32-21 23 5T-12 29Q-39 24-19-1Q-16-20 4-21Z',yellow)+path('M4-21Q-16-19-23-33Q2-38 4-21Z',leaf);
    case 'left': case 'right': return group(0,0,1,path('M-29-9H4V-24L31 0 4 24V9H-29Z',red),name==='left'?180:0);
    case 'bus': return box(yellow)+rect(-24,-17,31,23,paper,3)+rect(13,-17,18,23,sky,3)+circ(-17,23,8,ink)+circ(17,23,8,ink);
    case 'letter': return rect(-32,-20,64,40,paper,3)+path('M-31-17L0 6 31-17')+circ(0,5,7,red);
    case 'bird': return path('M14-12Q22-24 31-11L24-6Q18 21-15 17L-31 24L-24 4L-5 1Q-26-5-20-29Q4-23 14-12Z',paper)+path('M21-10h.2M-5 1l10 1');
    case 'screen': return box(sky)+path('M-30 29h60')+group(0,0,.63,arLabIcon('letter'));
    case 'home': return rect(-25,-10,50,39,sand,3)+path('M-34-8L0-32 34-8Z',red)+rect(-8,5,16,24,paper,2);
    case 'bridge': return rect(-33,-10,17,40,sand,2)+rect(16,-10,17,40,sand,2)+rect(-37,-21,74,12,red,3);
    case 'goal': return path('M-32 22v-44h64v44M-16-21v43M0-21v43M16-21v43M-32-8h64M-32 6h64')+path('M-35 22h70');
    case 'window': return box(sky)+path('M0-24v48M-31 0h62');
    case 'door': return rect(-22,-30,44,60,sand,4)+circ(10,3,5,yellow);
    case 'clock': return circ(0,0,28,paper)+path('M0-19V0l14 9')+circ(0,0,3,red);
    case 'heart': case 'cup': return group(0,0,.86,prop(name));
  }
}

function arLabResult([label, icons, ar, en, tip]) {
  const pieces = icons.split(' ');
  const scene = pieces.map((name,i) => group(125 + (i - (pieces.length-1)/2)*80,39,1,arLabIcon(name))).join('');
  const highlight = s => s.replace(/\*([^*]+)\*/g,'<mark>$1</mark>');
  return `<div class="demoar-card">
    ${svg(250,80,scene,'demoar-art')}
    <div class="demoar-example"><div dir="rtl" lang="ar">${highlight(ar)}</div><div>${highlight(en)}</div></div>
  </div><div class="demoar-tip">${tip}</div>`;
}

function arLabChoose(btn, n, i) {
  const container = btn.closest('.demoar');
  container.querySelectorAll('button').forEach(button => button.setAttribute('aria-pressed',button === btn));
  container.querySelector('.demoar-result').innerHTML = arLabResult(arLabPages[n][i]);
}

function labAR(n) {
  n = Number(n);
  if (!arLabPages[n]) return '';
  const [question,...examples] = arLabPages[n];
  return `<div class="demoar" dir="ltr" lang="en">
    <div class="demoar-question">${question}</div>
    <div class="demoar-options" role="group" aria-label="${question}">
      ${examples.map(([label],i) => `<button type="button" aria-pressed="${i===0}" onclick="arLabChoose(this,${n},${i+1})">${label}</button>`).join('')}
    </div>
    <div class="demoar-result" aria-live="polite" aria-atomic="true">${arLabResult(examples[0])}</div>
  </div>`;
}
