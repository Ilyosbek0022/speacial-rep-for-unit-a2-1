import { Section } from './types';

export const TEST_DATA: Section[] = [
  {
    id: 'grammar-1',
    title: 'Grammar',
    instruction: '1 Complete the conversations with the correct positive or negative form of be.',
    questions: [
      { id: 'g1-1', type: 'fill', instruction: '', text: 'A: Hi, I 1 [blank] Anna. What’s your name?', correctAnswers: ['’m', 'am'], isExample: true },
      { id: 'g1-2', type: 'fill', instruction: '', text: 'B: Rika. Where 2 [blank] you from, Anna?', correctAnswers: ['are'] },
      { id: 'g1-3', type: 'fill', instruction: '', text: 'A: A small town. It 3 [blank] far from here – about 2km. And you?', correctAnswers: ['isn’t', 'is not'] },
      { id: 'g1-4', type: 'fill', instruction: '', text: 'B: I’m from Kyoto. It 4 [blank] a big city in Japan.', correctAnswers: ['is'] },
      { id: 'g1-5', type: 'fill', instruction: '', text: 'A: Hello. My name 5 [blank] Julia and this is Max.', correctAnswers: ['is'] },
      { id: 'g1-6', type: 'fill', instruction: '', text: 'A: ...We 6 [blank] new students.', correctAnswers: ['are'] },
      { id: 'g1-7', type: 'fill', instruction: '', text: 'B: Nice to meet you. I’m Faye. 7 [blank] you from the UK?', correctAnswers: ['Are'] },
      { id: 'g1-8', type: 'fill', instruction: '', text: 'A: No, we 8 [blank]. We’re from Canada.', correctAnswers: ['aren’t', 'are not'] },
    ]
  },
  {
    id: 'grammar-2',
    title: 'Grammar',
    instruction: '2 Complete the questions and answers with the words in the box.',
    options: ['aren’t', 'he', 'Is', 'is', 'they', 'What', 'What', 'Where'],
    questions: [
      { id: 'g2-1', type: 'fill', instruction: '', text: '1 [blank] is your phone number?', correctAnswers: ['What'], isExample: true },
      { id: 'g2-2', type: 'fill', instruction: '', text: '2 A: [blank] this your bag? B: No, it isn’t.', correctAnswers: ['Is'] },
      { id: 'g2-3', type: 'fill', instruction: '', text: '3 A: Are you on the English course? B: No, we [blank].', correctAnswers: ['aren’t'] },
      { id: 'g2-4', type: 'fill', instruction: '', text: '4 A: Are Tom and Andy your friends? B: Yes, [blank] are.', correctAnswers: ['they'] },
      { id: 'g2-5', type: 'fill', instruction: '', text: '5 [blank] are you from?', correctAnswers: ['Where'] },
      { id: 'g2-6', type: 'fill', instruction: '', text: '6 A: Is Emma a teacher? B: Yes, she [blank].', correctAnswers: ['is'] },
      { id: 'g2-7', type: 'fill', instruction: '', text: '7 Is [blank] from Italy?', correctAnswers: ['he'] },
      { id: 'g2-8', type: 'fill', instruction: '', text: '8 [blank]’s your email address?', correctAnswers: ['What'] },
    ]
  },
  {
    id: 'grammar-3',
    title: 'Grammar',
    instruction: '3 Tick (✓) the correct sentences.',
    questions: [
      { id: 'g3-1', type: 'choice', instruction: '1 That lamp is big.', options: ['✓', 'X'], correctAnswers: ['✓'], isExample: true },
      { id: 'g3-2', type: 'choice', instruction: '2 This are my new books.', options: ['✓', 'X'], correctAnswers: ['X'] },
      { id: 'g3-3', type: 'choice', instruction: '3 I like that shop over there.', options: ['✓', 'X'], correctAnswers: ['✓'] },
      { id: 'g3-4', type: 'choice', instruction: '4 These pictures are very nice.', options: ['✓', 'X'], correctAnswers: ['✓'] },
      { id: 'g3-5', type: 'choice', instruction: '5 Are those sunglasses new?', options: ['✓', 'X'], correctAnswers: ['✓'] },
      { id: 'g3-6', type: 'choice', instruction: '6 Is those your bike?', options: ['✓', 'X'], correctAnswers: ['X'] },
      { id: 'g3-7', type: 'choice', instruction: '7 Those are our tennis rackets.', options: ['✓', 'X'], correctAnswers: ['✓'] },
      { id: 'g3-8', type: 'choice', instruction: '8 How old is those skateboard?', options: ['✓', 'X'], correctAnswers: ['X'], points: 0 },
      { id: 'g3-9', type: 'choice', instruction: '9 How much are these books?', options: ['✓', 'X'], correctAnswers: ['✓'], points: 0 },
      { id: 'g3-10', type: 'choice', instruction: '10 This printer costs £90.', options: ['✓', 'X'], correctAnswers: ['✓'], points: 0 },
    ]
  },
  {
    id: 'vocabulary-4',
    title: 'Vocabulary',
    instruction: '4 Complete the sentences with the correct country or nationality.',
    questions: [
      { id: 'v4-1', type: 'fill', instruction: '', text: '1 Jaime comes from Mexico. He’s [blank].', correctAnswers: ['Mexican'], isExample: true },
      { id: 'v4-2', type: 'fill', instruction: '', text: '2 Mei is Chinese. She lives in [blank].', correctAnswers: ['China'] },
      { id: 'v4-3', type: 'fill', instruction: '', text: '3 Agata is from [blank]. She’s Polish.', correctAnswers: ['Poland'] },
      { id: 'v4-4', type: 'fill', instruction: '', text: '4 Mary and Ann are from the US. They’re [blank].', correctAnswers: ['American'] },
      { id: 'v4-5', type: 'fill', instruction: '', text: '5 I am from [blank]. I’m Greek.', correctAnswers: ['Greece'] },
      { id: 'v4-6', type: 'fill', instruction: '', text: '6 My parents are British. They’re from the [blank].', correctAnswers: ['UK', 'United Kingdom'] },
      { id: 'v4-7', type: 'fill', instruction: '', text: '7 Zeyna lives in Istanbul in Turkey. She’s [blank].', correctAnswers: ['Turkish'] },
    ]
  },
  {
    id: 'vocabulary-5',
    title: 'Vocabulary',
    instruction: '5 Choose the correct word in the sentences.',
    questions: [
      { id: 'v5-1', type: 'choice', instruction: '1 I\'m from Delhi, in Indian / India.', options: ['Indian', 'India'], correctAnswers: ['India'], isExample: true },
      { id: 'v5-2', type: 'choice', instruction: '2 My favourite colour / food is purple.', options: ['colour', 'food'], correctAnswers: ['colour'] },
      { id: 'v5-3', type: 'choice', instruction: '3 My birthday is in November / dancing.', options: ['November', 'dancing'], correctAnswers: ['November'] },
      { id: 'v5-4', type: 'choice', instruction: '4 Lina\'s favourite food is Italian / Italy.', options: ['Italian', 'Italy'], correctAnswers: ['Italian'] },
      { id: 'v5-5', type: 'choice', instruction: '5 Viktor is feeling tired / interested in today.', options: ['tired', 'interested in'], correctAnswers: ['tired'] },
      { id: 'v5-6', type: 'choice', instruction: '6 My brother\'s favourite actor / hobby is Tom Hardy.', options: ['actor', 'hobby'], correctAnswers: ['actor'] },
      { id: 'v5-7', type: 'choice', instruction: '7 Samuel is from Chinese / China.', options: ['Chinese', 'China'], correctAnswers: ['China'] },
      { id: 'v5-8', type: 'choice', instruction: '8 My hobbies / feelings are football and reading.', options: ['hobbies', 'feelings'], correctAnswers: ['hobbies'] },
    ]
  },
  {
    id: 'vocabulary-6',
    title: 'Vocabulary',
    instruction: '6 Complete each sentence with a word for an object. The first letter is given.',
    questions: [
      { id: 'v6-1', type: 'spelling', clue: 'p r i n t e r', instruction: '', text: '1 There is a [blank] in the office.', correctAnswers: ['printer'], isExample: true },
      { id: 'v6-2', type: 'spelling', clue: 'u _ _ _ _ _ _ _', instruction: '', text: '2 Look at the rain. I’ll take an [blank].', correctAnswers: ['umbrella'] },
      { id: 'v6-3', type: 'spelling', clue: 'b _ _ _ _  g _ _ _ _', instruction: '', text: '3 I play [blank] with my sister.', correctAnswers: ['board games'] },
      { id: 'v6-4', type: 'spelling', clue: 'b _ _ _ _', instruction: '', text: '4 I like to read [blank] in the evening.', correctAnswers: ['books'] },
      { id: 'v6-5', type: 'spelling', clue: 's _ _ _ _ _ _ _ _ _', instruction: '', text: '5 In the summer I wear [blank].', correctAnswers: ['sunglasses'] },
      { id: 'v6-6', type: 'spelling', clue: 'b _ _ _', instruction: '', text: '6 Jon rides his [blank] to the office.', correctAnswers: ['bike'] },
      { id: 'v6-7', type: 'spelling', clue: 'p _ _ _ _ _ _', instruction: '', text: '7 Look at this [blank] of my family.', correctAnswers: ['picture'] },
      { id: 'v6-8', type: 'spelling', clue: 'l _ _ _ _ _', instruction: '', text: '8 Sonia uses her [blank] for her work.', correctAnswers: ['laptop'] },
    ]
  },
  {
    id: 'function-7',
    title: 'Function',
    instruction: '7 Tick (✓) the correct answers, a or b.',
    questions: [
      { id: 'f7-1', type: 'choice', instruction: '1 [blank] 9.15 a.m.', options: ['This is', 'It’s'], correctAnswers: ['It’s'], isExample: true },
      { id: 'f7-2', type: 'choice', instruction: '2 What time is it [blank] London?', options: ['in', 'at'], correctAnswers: ['in'] },
      { id: 'f7-3', type: 'choice', instruction: '3 What’s [blank] time?', options: ['the', 'a'], correctAnswers: ['the'] },
      { id: 'f7-4', type: 'choice', instruction: '4 It’s [blank] quarter to three.', options: ['the', 'a'], correctAnswers: ['a'] },
      { id: 'f7-5', type: 'choice', instruction: '5 [blank] nine forty-five.', options: ['It’s', 'There is'], correctAnswers: ['It’s'] },
      { id: 'f7-6', type: 'choice', instruction: '6 It’s ten [blank].', options: ['clock', 'o’clock'], correctAnswers: ['o’clock'] },
      { id: 'f7-7', type: 'choice', instruction: '7 It’s half [blank] seven.', options: ['past', 'to'], correctAnswers: ['past'] },
      { id: 'f7-8', type: 'choice', instruction: '8 It’s twelve [blank] in Paris.', options: ['half', 'thirty'], correctAnswers: ['thirty'] },
      { id: 'f7-9', type: 'choice', instruction: '9 It’s six thirty [blank] the morning.', options: ['for', 'in'], correctAnswers: ['in'] },
      { id: 'f7-10', type: 'choice', instruction: '10 It’s four [blank] in Madrid.', options: ['p.m.', 'in p.m.'], correctAnswers: ['p.m.'] },
      { id: 'f7-11', type: 'choice', instruction: '11 It’s [blank] in the afternoon.', options: ['two forty-five', 'forty-five past two'], correctAnswers: ['two forty-five'] },
    ]
  }
];
