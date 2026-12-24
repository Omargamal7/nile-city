def cue(page,i,t,q):
 key=page,i
 special={
 (2,5):'What threatens the Nile?',(3,0):'What threatens the Nile?',(3,8):'What danger does the river face?',
 (4,3):'What did the ancient Egyptian say he had done?',(5,3):'What did the ancient Egyptian say he had done?',(6,3):'What kind of person was the speaker? Use clues from his actions.',
 (7,2):'How can you help a farmer who needs more water for crops?',(7,5):'Ask your principal for a trip to the High Dam.',(7,10):'Name the farmer’s problem and suggest a solution.',
 (8,2):'Ask your principal for a trip to the Pharaonic Village.',(8,7):'Who is the real hero in this lesson?',(8,10):'Request a trip to visit historic sites in Luxor and Aswan.',
 (9,7):'Read the poem on the sheet before moving on.',(11,8):'Read the verses for the next page.',
 (13,2):'Why is the Nile important to Egyptians?',(13,7):'Describe the steps you use to solve a problem.',(13,8):'Name a problem at school or home. How did you solve it?',(13,9):'Name the poet and tell us something about him.',
 (13,13):'Quote beautiful phrases. What makes them special?',(13,14):'Find a singular object. Give its job, case and ending.',(13,15):'Find a plural object and name its type of plural.',
 (14,1):'Ask your teacher for a play about the Nile through history. Aim for 70 words.',
 (17,12):'Name two ways people communicate in the passage.',
 (18,12):'When did messages start travelling “faster than lightning”?',(19,12):'When did messages start travelling “faster than lightning”?',
 (20,10):'Why are we here, according to the poet?',(20,11):'What might change if we follow the poet’s advice?',
 (21,4):'What is our purpose, according to the poem?',(21,5):'How can people live together in peace?',(21,10):'How can we enjoy life together?',(21,11):'How does the poet urge us to act quickly?',
 (22,2):'Why do we need family or friends?',(22,9):'How did using Nubian affect the outcome of the October War?',(22,10):'Tell us what you know about the poet.',(22,11):'Choose three beautiful phrases and explain each one.',(22,12):'Find two words in the poem with the same meaning.',(22,13):'Give the job, case and ending of the word for teachers.',(22,14):'Complete “Do not befriend …” with a masculine plural. Explain its ending.',(22,15):'Complete “I saw … at the building site”. Explain the ending.',
 (23,0):'Write a diary entry about a special day in about 50 words. Use paragraphs and punctuation.',
 (26,13):'Find a time expression and explain its grammatical role and ending.',(26,14):'Find a broken plural used as an object with a fatḥa.',
 (28,6):'Find a word that tells where.',(29,6):'Check the claim that the rhyme ends in the letter ي.',(29,7):'What kinds of diversity appear in the first line?',(29,8):'Find an expression of time or place and say which it is.',(29,11):'What do walls and a roof help the poet show?',
 (28,15):'How does the poet feel about different tastes?',(30,4):'What does the poet ask people to do?',(30,10):'Why should we respect differences?',(30,19):'What makes one people distinct from another?',(30,20):'How can different cultures help countries develop?',
 (31,1):'Pick out beautiful phrases from the poem.',(31,2):'Which values does the poem teach?',(31,9):'Find a broken plural in the passage on page 30.',(31,10):'Imagine attending the world science festival in New York. Write three connected diary paragraphs.',(31,13):'List three ways to communicate mentioned in the text.',(31,14):'Write 70 words to the student supervisor about a playground problem. Use the template on page 32.',
 (32,0):'Address the supervisor politely and add a greeting.',(32,1):'Say why you are writing.',(32,2):'Describe the problem and propose solutions.',(32,3):'Show how the idea has more than one benefit.',(32,4):'Close politely and sign as a Grade 5 pupil.',(32,10):'What is your first step after you spot a problem?',(32,11):'Describe a problem you faced and your first step towards solving it.',(32,15):'Finish the quotation using the exact words from the passage.',
 (33,3):'What do the two words have in common that makes them sound musical?',(33,6):'Find two objects. One must be a sound masculine plural and one must be a pair.'}
 if key in special:return special[key]
 if 'أعرب «' in q:return 'Explain the quoted word’s job in the sentence and the mark or ending that shows it.'
 if t=='kind':
  if 'صديقك' in q:return 'What makes your friend special?'
  if 'مصر' in q:return 'How can people’s different ideas and skills help Egypt?'
  if 'الزهور' in q:return 'What lesson can we learn from the flowers?'
  return 'Name ways people differ in this passage.'
 if t=='evidence':
  if '...' in q:return 'Fill the gap using what you heard or read. Read the whole sentence again to check it.'
  return 'Check the statement against the story. Is it true or false?'
 return {
 'correct':'Check the claim. Fix the words that disagree with the story.',
 'wasl':'Correct the spelling and rewrite the sentence.' if page in [14,22,33] else 'Find a joining hamza. Show its starting vowel.',
 'same':'Find a word with the same meaning.','opp':'Find the opposite meaning.','one':'Give the singular form.','many':'Give the plural form.',
 'root':'Find a word in the verse made from the given root letters.','crew':'Rewrite in the plural. Check every word that needs to change.',
 'verb':'Put the action first and check the word endings.','pair':'Find a dual noun. Explain its role and ending.',
 'men':'Find a sound masculine plural. Explain its role and ending.','women':'Find a sound feminine plural used as an object with a kasra.',
 'when':'Find a word that tells when.','prep':'Find a preposition.' if 'حرف' in q else 'Find a noun in the genitive case. Look after a preposition.',
 'join':'Find a connecting word or letter.' if 'حرف' in q else 'Find the noun joined to another noun.',
 'relative':'Find a word like “who” or “that” linking a noun to its description.',
 'pronoun':'Look for a pronoun referring to someone or something being talked about.',
 'tense':'Find a past verb.' if 'ماض' in q else 'Find a present tense verb.',
 'subject':'Find the doer of an action.','object':'Find the object and explain its role and ending.','topic':'Find the starting topic of a noun sentence.',
 'end':'Find a word with a final hamza on the line and explain why it sits there.','point':'Find a pointing word like “this”.',
 'copy':'Open the school sheet and copy the line neatly.','dict':'Listen to the practice sentence and write what you hear.',
 'image':'Find a phrase that paints a picture instead of giving a literal description.','poem':'Explain the verse in your own words.',
 'opinion':'What should we do for the Nile? Give your own view.','because':'Use clues from the passage to give two reasons for victory in the October War.',
 'diary':'Imagine you are the postman. Write about your day in about 70 words.','paragraph':'Write about 50 words on how languages help people communicate.',
 'idea':'What is the main idea? Use one sentence that fits the whole text.'
 }[t]
