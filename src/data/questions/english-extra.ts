import { mcq, text } from './helpers'

// Extra English questions. Every fact was checked against the sources named in `src` (keys of data/sources.ts).
// The wording of each question is our own. Nothing is copied from the sources.
const x = (id: string, topic: string, prompt: string, options: string[], a: number, why: string, src?: string[]) =>
  mcq(id, topic, 'english', prompt, options, a, why, src ? { sources: src } : {})
const xt = (id: string, topic: string, prompt: string, answer: string, why: string, src?: string[]) =>
  text(id, topic, 'english', prompt, answer, why, src ? { sources: src } : {})
const xp = (id: string, topic: string, passage: string, prompt: string, options: string[], a: number, why: string) =>
  mcq(id, topic, 'english', prompt, options, a, why, { passage, sources: ['bbc-comprehension', 'own-passage'] })

const SHELF = 'THE SECRET SHELF\n\nMaya had been going to Hartley Library every Saturday since she was six, but she had never noticed the narrow door at the back of the children\'s section. Today, a gust of wind from the open window blew a bookmark across the floor, and there, half hidden behind a tall plant, was a small blue door with a brass handle shaped like an owl.\n\nShe glanced around. The librarian, Mr Okafor, was stamping books at his desk with his back to her. Heart thumping, Maya turned the handle. Inside was a tiny room lined with old, dusty books, and a lamp that glowed softly on its own. On the shelf at eye level sat one book with a silver cover. Its title was written in curly gold letters: The Map of Everywhere.\n\nMaya reached out, then froze. A creaking floorboard behind her made her jump. "Ah," said Mr Okafor with a smile, "I wondered when somebody would find our secret."'

export const EXTRA = [
  // ───── Proper & common nouns
  x('en-pc-8', 'nouns-proper-common', 'Which of these is a proper noun?', ['Monday', 'morning', 'week', 'holiday'], 0, 'Days of the week are proper nouns and always start with a capital letter.', ['bbc-noun']),
  x('en-pc-9', 'nouns-proper-common', 'Which sentence is correct?', ['My Sister lives in Wales.', 'My sister lives in wales.', 'My sister lives in Wales.', 'my sister lives in Wales.'], 2, 'Wales is the name of a place, so it needs a capital letter. Sister is a common noun, so it does not.', ['bbc-capitals']),
  x('en-pc-10', 'nouns-proper-common', 'Which pair are BOTH proper nouns?', ['Belfast, Tuesday', 'city, river', 'Belfast, mountain', 'teacher, September'], 0, 'Belfast is a place name and Tuesday is a day. Both are proper nouns.', ['bbc-noun']),
  x('en-pc-11', 'nouns-proper-common', 'Which sentence is correct?', ['When i grow up, I would like to be a dancer.', 'When I grow up, I would like to be a dancer.', 'when I grow up, I would like to be a dancer.', 'When I grow up, i would like to be a dancer.'], 1, 'The pronoun I is always a capital letter, even in the middle of a sentence.', ['bbc-capitals']),
  x('en-pc-12', 'nouns-proper-common', 'Which words are the proper nouns? "Michael walked his dog Spot to the park."', ['Michael and Spot', 'dog and park', 'Michael and park', 'dog and Spot'], 0, 'Michael and Spot are the exact names of a person and a pet. Dog and park are common nouns.', ['bbc-noun']),
  x('en-pc-13', 'nouns-proper-common', 'Which of these is a common noun?', ['puppy', 'Belfast', 'September', 'Bitesize'], 0, 'Puppy is an everyday name for an animal. The others are exact names of a place, a month and a brand.', ['bbc-noun']),

  // ───── Abstract & concrete nouns
  x('en-ac-9', 'nouns-abstract-concrete', 'Which of these is a concrete noun?', ['pizza', 'anger', 'surprise', 'friendship'], 0, 'You can see, smell and taste pizza. Anger, surprise and friendship are feelings and ideas, so they are abstract.', ['bbc-noun']),
  x('en-ac-10', 'nouns-abstract-concrete', 'Which of these is an abstract noun?', ['motorbike', 'archway', 'bravery', 'pizza'], 2, 'Bravery is a quality that you cannot see, hear, touch, taste or smell.', ['bbc-noun']),
  x('en-ac-11', 'nouns-abstract-concrete', 'What makes a noun abstract?', ['You cannot see, hear, touch, taste or smell it', 'It starts with a capital letter', 'It names a group', 'It ends in -s'], 0, 'Abstract nouns are thoughts, feelings and ideas that cannot be detected with our five senses.', ['bbc-noun']),
  x('en-ac-12', 'nouns-abstract-concrete', 'Which sentence contains an abstract noun?', ['The motorbike roared past.', 'Anger filled the room.', 'The pizza was hot.', 'The archway was old.'], 1, 'Anger is a feeling, so it is an abstract noun. The nouns in the other sentences can all be sensed.', ['bbc-noun']),

  // ───── Collective nouns
  x('en-co-9', 'nouns-collective', 'A pod of ___', ['dolphins', 'lions', 'sheep', 'crows'], 0, 'A group of dolphins is a pod.', ['gm-collective']),
  x('en-co-10', 'nouns-collective', 'A murder of ___', ['crows', 'owls', 'geese', 'bees'], 0, 'A group of crows is a murder. (Owls are a parliament.)', ['gm-collective']),
  x('en-co-11', 'nouns-collective', 'A parliament of ___', ['owls', 'crows', 'wolves', 'fish'], 0, 'A group of owls is a parliament.', ['bbc-noun', 'gm-collective']),
  x('en-co-12', 'nouns-collective', 'A fleet of ___', ['ships', 'birds', 'bees', 'flowers'], 0, 'A group of ships is a fleet.', ['bbc-noun', 'gm-collective']),
  x('en-co-13', 'nouns-collective', 'A choir of ___', ['singers', 'sailors', 'soldiers', 'players'], 0, 'A group of singers is a choir.', ['gm-collective']),
  x('en-co-14', 'nouns-collective', 'An army of ___', ['ants', 'lions', 'geese', 'dolphins'], 0, 'A group of ants can be called an army of ants. (A colony of ants is also used.)', ['gm-collective']),
  x('en-co-15', 'nouns-collective', 'A ___ of sailors.', ['crew', 'pack', 'herd', 'swarm'], 0, 'A group of sailors is a crew.', ['gm-collective']),
  x('en-co-16', 'nouns-collective', 'A class of ___', ['students', 'geese', 'wolves', 'flowers'], 0, 'A group of students is a class.', ['gm-collective']),

  // ───── Plurals
  x('en-pl-9', 'plurals', 'What is the plural of "country"?', ['countrys', 'countries', 'countryes', 'countrees'], 1, 'Consonant + y: change the y to i and add -es. Countries.', ['bbc-noun']),
  x('en-pl-10', 'plurals', 'What is the plural of "knife"?', ['knifes', 'knives', 'knifs', 'knifves'], 1, 'Words ending in -fe change to -ves: knives.', ['bbc-noun']),
  x('en-pl-11', 'plurals', 'What is the plural of "toy"?', ['toies', 'toys', 'toyes', 'toyz'], 1, 'There is a vowel (o) before the y, so just add -s: toys.', ['bbc-noun']),
  x('en-pl-12', 'plurals', 'What is the plural of "half"?', ['halfs', 'halfes', 'halves', 'halfves'], 2, 'Words ending in -f change to -ves: halves.', ['bbc-noun']),
  x('en-pl-13', 'plurals', 'What is the plural of "fly"?', ['flys', 'flies', 'flyes', 'flees'], 1, 'The y is changed to i before -es is added: flies.', ['gov-spelling']),
  x('en-pl-14', 'plurals', 'What is the plural of "stomach"?', ['stomachs', 'stomaches', 'stomachies', 'stomachen'], 0, 'Stomach is an exception. It ends in ch but the ch sounds like k, so it takes just -s: stomachs.', ['bbc-noun']),
  x('en-pl-15', 'plurals', 'What is the plural of "tomato"?', ['tomatos', 'tomatoes', 'tomatoies', 'tomatoz'], 1, 'Tomato adds -es: tomatoes.', ['bbc-noun']),

  // ───── Irregular nouns
  x('en-ir-10', 'nouns-irregular', 'What is the plural of "foot"?', ['foots', 'feets', 'feet', 'footes'], 2, 'The vowel sound changes completely: foot becomes feet.', ['bbc-noun']),
  x('en-ir-11', 'nouns-irregular', 'What is the plural of "man"?', ['mans', 'men', 'manes', 'mens'], 1, 'The vowel changes: man becomes men.', ['bbc-noun']),
  x('en-ir-12', 'nouns-irregular', 'Which word does NOT change in the plural?', ['deer', 'child', 'foot', 'mouse'], 0, 'One deer, two deer. Sheep and deer stay the same.', ['bbc-noun']),

  // ───── Verbs
  x('en-vb-11', 'verbs', 'What is the past tense of "eat"?', ['eated', 'ate', 'eaten', 'eats'], 1, 'Eat is irregular. The past tense is ate. (Eaten is used with have: I have eaten.)', ['bbc-verbs']),
  x('en-vb-12', 'verbs', 'Complete the sentence: "I have ___ my lunch."', ['ate', 'eat', 'eaten', 'eated'], 2, 'After have/has we use the past participle: I have eaten.', ['bbc-verbs']),
  x('en-vb-13', 'verbs', 'What is the past tense of "go"?', ['goed', 'gone', 'went', 'going'], 2, 'Go is irregular: went. (Gone is used with have: I have gone.)', ['bbc-verbs']),
  x('en-vb-14', 'verbs', 'Which sentence is in the past progressive tense?', ['She was reading.', 'She reads.', 'She will read.', 'She has read.'], 0, 'Past progressive: was/were + verb + ing, for an ongoing action in the past.', ['bbc-verbs']),
  x('en-vb-15', 'verbs', 'Which tense is "She had finished her work"?', ['past perfect', 'present perfect', 'future', 'present progressive'], 0, 'Had + past participle makes the past perfect tense.', ['bbc-verbs']),
  x('en-vb-16', 'verbs', 'What is the past tense of "listen"?', ['listen', 'listened', 'listent', 'lissened'], 1, 'Many regular verbs add -ed to make the past tense: listened.', ['bbc-verbs']),
  x('en-vb-17', 'verbs', 'Which is the past tense of "write"?', ['writed', 'written', 'wrote', 'writ'], 2, 'Write becomes wrote. (Written is used after have: I have written.)', ['bbc-verbs']),

  // ───── Synonyms
  x('en-sy-10', 'synonyms', 'Which word is a synonym of "nice"?', ['pleasant', 'horrible', 'angry', 'heavy'], 0, 'Pleasant, delightful, enjoyable and lovely are more interesting words for nice.', ['bbc-synonyms']),
  x('en-sy-11', 'synonyms', 'Which word could replace "went" in "They went to the park"?', ['wandered', 'sat', 'slept', 'ate'], 0, 'Went can be replaced by travelled, rushed, wandered or marched.', ['bbc-synonyms']),
  x('en-sy-12', 'synonyms', 'Which word is a synonym of "big"?', ['immense', 'tiny', 'narrow', 'quiet'], 0, 'Enormous, vast, gigantic and immense all mean very big.', ['bbc-synonyms']),
  x('en-sy-13', 'synonyms', 'Which pair are antonyms (opposites)?', ['hot / cold', 'big / large', 'smart / clever', 'nice / lovely'], 0, 'Antonyms have opposite meanings. The other pairs are synonyms.', ['bbc-synonyms']),
  x('en-sy-14', 'synonyms', 'Which word is an antonym of "happy"?', ['sad', 'glad', 'merry', 'cheerful'], 0, 'Sad is the opposite of happy. The others mean about the same.', ['bbc-synonyms']),

  // ───── Full stops & capitals
  x('en-fs-8', 'punct-sentences', 'Which sentence is correct?', ['On Tuesdays, I go to drama club.', 'on tuesdays, i go to drama club.', 'On tuesdays, I go to drama club.', 'On Tuesdays, i go to drama club.'], 0, 'The first word, the day Tuesdays and the pronoun I all need capital letters.', ['bbc-capitals']),
  x('en-fs-9', 'punct-sentences', 'Which of these needs a capital letter?', ['chester street', 'teacher', 'magic trick', 'dinner'], 0, 'Chester Street is the name of a particular place. Teacher, magic trick and dinner are common nouns.', ['bbc-capitals']),
  x('en-fs-10', 'punct-sentences', 'Which word does NOT need a capital letter?', ['Fatima', 'Monday', 'teacher', 'September'], 2, 'Teacher is a common noun. Names, days and months need capitals.', ['bbc-capitals']),
  x('en-fs-11', 'punct-sentences', 'Which is a complete sentence?', ['The cat slept on the sofa.', 'On the sofa.', 'Slept on the.', 'The cat on.'], 0, 'It has a subject and a verb and makes complete sense.', ['gov-grammar']),
  x('en-fs-12', 'punct-sentences', 'Which sentence should end with a full stop?', ['Tom picked up his bag', 'Is it time to go', 'What a goal', 'Where is my bag'], 0, 'It is a plain statement. The others are a question and exclamations.', ['bbc-capitals', 'bbc-question']),
  x('en-fs-13', 'punct-sentences', 'How many capital letters are needed in: "last friday, ravi and i visited cardiff."', ['3', '4', '5', '6'], 2, 'Last (start of sentence), Friday, Ravi, I and Cardiff. That is five.', ['bbc-capitals']),

  // ───── Commas
  x('en-cm-9', 'punct-commas', 'Which sentence means "we are going to eat WITH Callum"?', ["Let's eat Callum!", "Let's eat, Callum!", "Lets eat Callum!", "Let's eat Callum?"], 1, 'The comma shows that Callum is being spoken to. Without it, Callum is the food!', ['bbc-commas']),
  x('en-cm-10', 'punct-commas', 'Which sentence has the extra information punctuated correctly?', ['Edinburgh, the capital city of Scotland, is famous for its castle.', 'Edinburgh the capital city of Scotland, is famous for its castle.', 'Edinburgh, the capital city of Scotland is famous for its castle.', 'Edinburgh the capital, city of Scotland is famous for its castle.'], 0, 'A pair of commas goes round the extra information (parenthesis).', ['bbc-commas']),
  x('en-cm-11', 'punct-commas', 'Which sentence is correct?', ['When Albert saw the food, his tummy started to rumble.', 'When Albert saw the food his tummy, started to rumble.', 'When, Albert saw the food his tummy started to rumble.', 'When Albert saw, the food his tummy started to rumble.'], 0, 'The opening clause "When Albert saw the food" cannot stand alone, so a comma separates it from the main clause.', ['bbc-commas']),
  x('en-cm-12', 'punct-commas', 'Two clauses that each make sense alone are best written as:', ['two separate sentences', 'one sentence with a comma only', 'one sentence with no punctuation', 'a list'], 0, 'If both clauses can stand alone, write separate sentences: "Albert was excited about eating. He wanted to use a knife and fork."', ['bbc-commas']),
  x('en-cm-13', 'punct-commas', 'Which sentence has a fronted adverbial followed by a comma?', ['Later that day, we went home.', 'Later, that day we went home.', 'Later that day we, went home.', 'Later that day we went, home.'], 0, 'The fronted adverbial "Later that day" is followed by a comma.', ['bbc-fronted', 'gov-grammar']),

  // ───── Question & exclamation marks
  x('en-eq-9', 'punct-questions', 'Which sentence needs a question mark?', ['Why is there a brain on a trampoline', 'There is a brain on a trampoline', 'Look at that brain', 'A brain on a trampoline'], 0, 'A question mark goes at the end of every question.', ['bbc-question']),
  x('en-eq-10', 'punct-questions', 'What is an exclamation mark used for?', ['To show surprise or strong feeling', 'To end every statement', 'To show who owns something', 'To join two words'], 0, 'An exclamation mark shows that something is surprising or forceful.', ['bbc-exclaim']),
  x('en-eq-11', 'punct-questions', 'Which sentence is best ended with an exclamation mark?', ['Watch out', 'I like apples', 'The shop is open', 'We live here'], 0, 'Watch out is a shout of warning. Use ! for strong feeling.', ['bbc-exclaim']),
  x('en-eq-12', 'punct-questions', 'Which is punctuated correctly?', ['Who keeps talking?', 'Who keeps talking.', 'Who keeps talking!', 'Who keeps talking,'], 0, 'It is a question, so it ends in a question mark.', ['bbc-question']),

  // ───── Apostrophes
  x('en-ap-10', 'punct-apostrophes', 'Which is correct?', ["I could of guessed.", "I could've guessed.", "I could'of guessed.", "I couldof guessed."], 1, "Could've is the contraction of could have. \"Could of\" is a common mistake.", ['bbc-contractions']),
  x('en-ap-11', 'punct-apostrophes', 'Which is correct?', ["I would'nt let anyone in.", "I wouldn't let anyone in.", "I wou'ldnt let anyone in.", "I wouldnt' let anyone in."], 1, "The apostrophe goes where the letter o was left out of not: wouldn't.", ['bbc-contractions']),
  x('en-ap-12', 'punct-apostrophes', 'More than one puppy owns the toys. Which is correct?', ["the puppy's toys", "the puppies' toys", 'the puppies toys', "the puppies's toys"], 1, "For plurals that end in s, add the apostrophe after the s: puppies' toys.", ['bbc-possessive']),
  x('en-ap-13', 'punct-apostrophes', 'Choose the correct word: "The puppy chewed the controller! ___ teeth must be very sharp!"', ['Its', "It's", "Its'", 'Its is'], 0, "Its (no apostrophe) shows possession. It's means it is or it has.", ['bbc-possessive', 'bbc-contractions']),

  // ───── Speech marks
  x('en-sm-9', 'punct-speech', 'If the speaker is named BEFORE the speech, what comes before the first speech mark?', ['a comma', 'a full stop', 'a question mark', 'nothing'], 0, 'For example: Mum said, "Put your coat on."', ['bbc-speech']),
  x('en-sm-10', 'punct-speech', 'Which sentence is punctuated correctly?', ['"I\'m cold," said Tom.', '"I\'m cold." said Tom.', '"I\'m cold" said Tom.', '"I\'m cold"; said Tom.'], 0, 'If the speaker is named after the speech, use a comma before the closing speech mark, because the sentence is not finished.', ['bbc-speech']),
  x('en-sm-11', 'punct-speech', 'Where does a question mark go if it is part of what the speaker says?', ['Inside the speech marks', 'Outside the speech marks', 'After the speaker\'s name', 'It is left out'], 0, 'Question marks and exclamation marks that belong to the speech stay inside the speech marks.', ['bbc-speech']),
  x('en-sm-12', 'punct-speech', 'Which sentence is punctuated correctly?', ['The conductor shouted, "Sit down!"', 'The conductor shouted "Sit down"!', 'The conductor shouted, "sit down!"', 'The conductor shouted. "Sit down!"'], 0, 'A comma follows the reporting clause and the end punctuation is inside the speech marks.', ['gov-grammar', 'bbc-speech']),

  // ───── Comprehension: a second passage
  xp('en-re-8', 'comp-retrieval', SHELF, 'How long had Maya been visiting the library?', ['Since she was ten', 'For one year', 'Since she was six', 'Since last summer'], 2, 'Retrieval: "every Saturday since she was six".'),
  xp('en-re-9', 'comp-retrieval', SHELF, 'What was the door handle shaped like?', ['A key', 'An owl', 'A book', 'A star'], 1, 'Retrieval: "a brass handle shaped like an owl".'),
  xp('en-re-10', 'comp-retrieval', SHELF, 'What was the title of the silver book?', ['The Secret Shelf', 'The Owl Door', 'The Map of Everywhere', 'The Blue Room'], 2, 'Retrieval: the title was "The Map of Everywhere".'),
  xp('en-re-11', 'comp-retrieval', SHELF, 'What was Mr Okafor doing when Maya first noticed him?', ['Reading a map', 'Stamping books at his desk', 'Watering the plant', 'Closing the window'], 1, 'Retrieval: "was stamping books at his desk".'),
  xp('en-in-7', 'comp-inference', SHELF, 'Why did Maya glance around before turning the handle?', ['She was not sure she was allowed to open it', 'She was looking for a pencil', 'She wanted to go home', 'She was counting the books'], 0, 'Inference: she checks that nobody is watching, which suggests she thinks she might get into trouble.'),
  xp('en-in-8', 'comp-inference', SHELF, 'How did Maya feel as she turned the handle?', ['Calm and bored', 'Nervous and excited', 'Sleepy', 'Angry'], 1, 'Inference: her heart was thumping, which shows she was nervous and excited.'),
  xp('en-in-9', 'comp-inference', SHELF, 'What do Mr Okafor\'s smile and his last words suggest?', ['He knew about the room already', 'He was cross with Maya', 'He had lost a book', 'He did not see Maya'], 0, 'Inference: he says he wondered when somebody would find "our secret", so he knew about the room all along.'),
  xp('en-in-10', 'comp-inference', SHELF, 'What does "a lamp that glowed softly on its own" suggest about the room?', ['Something magical is going on', 'The room is very modern', 'The room is cold', 'The lamp is broken'], 0, 'Inference: a lamp that lights itself hints that the room is magical.'),
  xp('en-vo-8', 'comp-vocabulary', SHELF, 'What does "gust" mean in "a gust of wind"?', ['a sudden strong rush', 'a gentle breeze that never stops', 'a loud noise', 'a type of cloud'], 0, 'A gust is a short, sudden rush of wind.'),
  xp('en-vo-9', 'comp-vocabulary', SHELF, 'What does "froze" mean in "Maya reached out, then froze"?', ['she became icy cold', 'she stopped moving suddenly', 'she ran away', 'she fell asleep'], 1, 'Here froze means she stopped moving suddenly, because of surprise or fear. She did not turn into ice.'),
  xp('en-vo-10', 'comp-vocabulary', SHELF, 'What does "narrow" mean in "the narrow door"?', ['not wide', 'very old', 'painted blue', 'very heavy'], 0, 'Narrow means thin from side to side, not wide.'),
  xp('en-ph-8', 'comp-phrases', SHELF, 'What does "Heart thumping" tell us about Maya?', ['She felt nervous or excited', 'She was ill', 'She was running', 'She was bored'], 0, 'A thumping heart is a sign of strong feeling such as nerves or excitement.'),
  xp('en-ph-9', 'comp-phrases', SHELF, '"with his back to her" tells us that Mr Okafor was...', ['facing away from Maya', 'looking at Maya', 'hiding', 'asleep'], 0, 'If his back was to her, he was facing the other way and could not see her.'),

  // ───── Spelling rules
  x('en-sr-10', 'spell-rules', 'Add -ing to "swim". Which spelling is correct?', ['swiming', 'swimming', 'swimmming', 'swimeing'], 1, 'Short vowel + one consonant: double the last consonant. Swimming.', ['gov-spelling']),
  x('en-sr-11', 'spell-rules', 'Add -ful to "care". Which spelling is correct?', ['carefull', 'careful', 'carful', 'careeful'], 1, '-ful has one l when it is a suffix. Care + ful = careful. (Then careful + ly = carefully.)', ['bbc-spelling', 'gov-spelling']),
  x('en-sr-12', 'spell-rules', 'Add -ness to "sad". Which spelling is correct?', ['sadnes', 'sadness', 'saddness', 'sadnness'], 1, 'A suffix starting with a consonant is added straight on: sad + ness = sadness.', ['gov-spelling']),
  x('en-sr-13', 'spell-rules', 'Add -ing to "cry". Which spelling is correct?', ['criing', 'crying', 'cring', 'cryeing'], 1, 'The y stays before -ing, because changing it would give ii: crying.', ['gov-spelling']),
  xt('en-sr-14', 'spell-rules', 'Add -ed to "copy". Write the new word.', 'copied', 'Consonant + y: change the y to i before -ed. Copied.', ['gov-spelling']),
  xt('en-sr-15', 'spell-rules', 'Add -ment to "enjoy". Write the new word.', 'enjoyment', 'The suffix -ment is added straight on to the root word: enjoyment.', ['gov-spelling']),
  xt('en-sr-16', 'spell-rules', 'Add the prefix ir- to "responsible". Write the new word.', 'irresponsible', 'A prefix does not change the root word. ir + responsible has two r letters: irresponsible.', ['bbc-spelling', 'gov-spelling']),
  x('en-sr-17', 'spell-rules', 'Which word is spelt correctly? (i before e, except after c)', ['peice', 'piece', 'peece', 'pieice'], 1, 'Piece follows the rule: i before e. (After c it is e before i: receive.)', ['bbc-spelling']),

  // ───── Tricky words (Year 3/4 list and commonly misspelt words)
  x('en-tw-12', 'spell-tricky', 'Which word is spelt correctly?', ['beleive', 'believe', 'belive', 'beliive'], 1, 'Believe: i before e.', ['owl-y34']),
  x('en-tw-13', 'spell-tricky', 'Which word is spelt correctly?', ['calender', 'calendar', 'calandar', 'callendar'], 1, 'Calendar ends in -ar.', ['owl-y34']),
  x('en-tw-14', 'spell-tricky', 'Which word is spelt correctly?', ['diffrent', 'different', 'diferent', 'differant'], 1, 'Different has three syllables in writing: dif-fer-ent. Two f, ends -ent.', ['owl-y34']),
  x('en-tw-15', 'spell-tricky', 'Which word is spelt correctly?', ['populer', 'popular', 'populare', 'popullar'], 1, 'Popular ends in -ar.', ['owl-y34']),
  x('en-tw-16', 'spell-tricky', 'Which word is spelt correctly?', ['minite', 'minut', 'minute', 'minnute'], 2, 'Minute ends in -ute.', ['owl-y34']),
  x('en-tw-17', 'spell-tricky', 'Which word is spelt correctly?', ['norty', 'naughty', 'naughtey', 'nawty'], 1, 'Naughty has the letters augh: n-augh-ty.', ['owl-y34']),
  x('en-tw-18', 'spell-tricky', 'Which word is spelt correctly?', ['ordinery', 'ordinary', 'ordinairy', 'ordnary'], 1, 'Ordinary ends in -ary.', ['owl-y34']),
  x('en-tw-19', 'spell-tricky', 'Which word is spelt correctly?', ['peculier', 'peculiar', 'pecular', 'peculliar'], 1, 'Peculiar ends in -iar.', ['owl-y34']),
  x('en-tw-20', 'spell-tricky', 'Which word is spelt correctly?', ['sentance', 'sentense', 'sentence', 'sentanse'], 2, 'Sentence ends in -ence.', ['owl-y34']),
  x('en-tw-21', 'spell-tricky', 'Which word is spelt correctly?', ['straigt', 'straight', 'stright', 'straite'], 1, 'Straight has the letters aigh: str-aigh-t.', ['owl-y34']),
  x('en-tw-22', 'spell-tricky', 'Which word is spelt correctly?', ['actualy', 'actully', 'actually', 'actuly'], 2, 'Actual + ly = actually. The l is doubled because actual already ends in l.', ['owl-y34']),
  x('en-tw-23', 'spell-tricky', 'Which word is spelt correctly?', ['beutiful', 'beautiful', 'beautifull', 'beatiful'], 1, 'Beautiful starts beau-. It is one of the words BBC Bitesize lists as often misspelt.', ['bbc-spelling']),
  x('en-tw-24', 'spell-tricky', 'Which word is spelt correctly?', ['necesary', 'neccessary', 'necessary', 'nessecary'], 2, 'Necessary has one c and two s. One collar, two sleeves.', ['bbc-spelling']),
  x('en-tw-25', 'spell-tricky', 'Which word is spelt correctly?', ['definately', 'definitely', 'definitly', 'defanitely'], 1, 'Definitely is built from the word finite. Say it in four parts: def-in-ite-ly.', ['bbc-spelling']),
  x('en-tw-26', 'spell-tricky', 'Which word is spelt correctly?', ['becuase', 'becase', 'because', 'becausse'], 2, 'Because: big elephants can always understand small elephants.', ['bbc-spelling']),
  xt('en-tw-27', 'spell-tricky', 'Write the correct spelling of "diffcult" (not easy).', 'difficult', 'Difficult has two f and a letter i after the second f.', ['owl-y34']),
  xt('en-tw-28', 'spell-tricky', 'Write the correct spelling of "busines" (a shop or company).', 'business', 'Business comes from busy, with -ness. Busy + ness = business.', ['owl-y34']),

  // ───── Homophones
  x('en-hm-11', 'spell-homophones', 'Choose the correct word: "Everyone came ___ Sam."', ['accept', 'except', 'expect', 'excerpt'], 1, 'Except means apart from. Accept means to take something that is offered.', ['gov-spelling']),
  x('en-hm-12', 'spell-homophones', 'Choose the correct word: "The rain did not ___ our plans."', ['affect', 'effect', 'afect', 'effact'], 0, 'Affect is a verb meaning to change or influence. Effect is a noun (the result).', ['gov-spelling']),
  x('en-hm-13', 'spell-homophones', 'Choose the correct word: "Would you like a ___ of cake?"', ['peace', 'piece', 'peice', 'pece'], 1, 'A piece is a part of something. Peace means calm and quiet with no fighting.', ['gov-spelling']),
  x('en-hm-14', 'spell-homophones', 'Choose the correct word: "The ___ landed at the airport."', ['plain', 'plane', 'plaine', 'plan'], 1, 'A plane is an aeroplane. Plain means simple or ordinary.', ['gov-spelling']),
  x('en-hm-15', 'spell-homophones', 'Choose the correct word: "Have you ___ my coat?"', ['scene', 'seen', 'sene', 'seene'], 1, 'Seen is from the verb see. A scene is a part of a play or a view.', ['gov-spelling']),
  x('en-hm-16', 'spell-homophones', 'Choose the correct word: "Let us ___ at the park."', ['meat', 'meet', 'mete', 'meit'], 1, 'Meet means to come together. Meat is what you eat.', ['gov-spelling']),
  x('en-hm-17', 'spell-homophones', 'Choose the correct word: "We ___ the bus."', ['mist', 'missed', 'misst', 'mised'], 1, 'Missed is the past tense of miss. A mist is a thin fog.', ['gov-spelling']),
  x('en-hm-18', 'spell-homophones', 'Choose the correct word: "The bus ___ was two pounds."', ['fair', 'fare', 'fayre', 'faer'], 1, 'A fare is the money you pay for a journey. Fair means just or equal.', ['gov-spelling']),
  x('en-hm-19', 'spell-homophones', 'Choose the correct word: "That was a ___ film!"', ['grate', 'great', 'grait', 'greit'], 1, 'Great means very good. To grate is to shred cheese.', ['gov-spelling']),
  x('en-hm-20', 'spell-homophones', 'Choose the correct word: "The queen\'s ___ lasted many years."', ['rain', 'reign', 'rein', 'rane'], 1, 'A reign is the time a king or queen rules. Rain falls from clouds. A rein controls a horse.', ['gov-spelling']),
]
