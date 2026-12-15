import { mcq } from './helpers'

const g = (id: string, topic: string, prompt: string, options: string[], a: number, why: string) => mcq(id, topic, 'english', prompt, options, a, why)

export const GRAMMAR = [
  // Proper & common nouns
  g('en-pc-1', 'nouns-proper-common', 'Which word is a proper noun?', ['river', 'Thames', 'city', 'bridge'], 1, 'Thames is the name of one particular river, so it is a proper noun and has a capital letter. River, city and bridge are common nouns.'),
  g('en-pc-2', 'nouns-proper-common', 'Which sentence uses capital letters correctly?', ['We visited paris in august.', 'We visited Paris in august.', 'We visited paris in August.', 'We visited Paris in August.'], 3, 'Paris is a place name and August is a month. Both are proper nouns and need capitals.'),
  g('en-pc-3', 'nouns-proper-common', 'How many proper nouns are in this sentence? "On Tuesday, Amira and her dog Biscuit walked to Hyde Park."', ['2', '3', '4', '5'], 2, 'The proper nouns are Tuesday, Amira, Biscuit and Hyde Park. That is four. Hyde Park counts as one name.'),
  g('en-pc-4', 'nouns-proper-common', 'Which word would NOT need a capital letter in the middle of a sentence?', ['Saturday', 'Scotland', 'mountain', 'Everest'], 2, 'Mountain is a common noun. Saturday, Scotland and Everest are proper nouns.'),
  g('en-pc-5', 'nouns-proper-common', 'Which word is a common noun in this sentence? "Maya read a book about Africa."', ['Maya', 'read', 'Africa', 'book'], 3, 'Book is a general name for a thing. Maya and Africa are proper nouns, and read is a verb.'),
  g('en-pc-6', 'nouns-proper-common', 'Which pair has one common noun and one proper noun?', ['cat, dog', 'Max, Bella', 'teacher, Mr Jones', 'Mr Jones, Mrs Brown'], 2, 'Teacher is a common noun and Mr Jones is a proper noun. The other pairs are both common or both proper.'),
  g('en-pc-7', 'nouns-proper-common', 'In this sentence, which word (not the first word) needs a capital letter? "my aunt lives near the sea in cornwall."', ['aunt', 'sea', 'cornwall', 'near'], 2, 'Cornwall is the name of a place, so it needs a capital letter. Aunt and sea are common nouns here.'),

  // Abstract & concrete nouns
  g('en-ac-1', 'nouns-abstract-concrete', 'Which of these is an abstract noun?', ['window', 'pencil', 'mountain', 'freedom'], 3, 'Freedom is an idea you cannot touch. The others are things you can see and touch (concrete).'),
  g('en-ac-2', 'nouns-abstract-concrete', 'Which of these is a concrete noun?', ['happiness', 'honesty', 'biscuit', 'courage'], 2, 'You can see and touch (and eat) a biscuit. The others are feelings or qualities.'),
  g('en-ac-3', 'nouns-abstract-concrete', 'Which word is the abstract noun in this sentence? "Her kindness made the whole class feel welcome."', ['class', 'kindness', 'welcome', 'whole'], 1, 'Kindness is a quality, not something you can touch. Class is a concrete (group of people) noun.'),
  g('en-ac-4', 'nouns-abstract-concrete', 'Which abstract noun comes from the adjective "brave"?', ['bravely', 'braver', 'bravery', 'braves'], 2, 'Brave becomes the noun bravery. Bravely is an adverb and braver is a comparative adjective.'),
  g('en-ac-5', 'nouns-abstract-concrete', 'Which word is NOT an abstract noun?', ['danger', 'wisdom', 'friendship', 'pillow'], 3, 'A pillow can be touched, so it is concrete. Danger, wisdom and friendship are ideas.'),
  g('en-ac-6', 'nouns-abstract-concrete', 'Which sentence has two concrete nouns and one abstract noun?', ['The boy and the girl kicked the ball.', 'Joy and love filled the room.', 'Fear gripped the boy as he saw the dog.', 'Truth and honesty matter.'], 2, 'In "Fear gripped the boy as he saw the dog", fear is abstract and boy and dog are concrete. The others have different mixes.'),
  g('en-ac-7', 'nouns-abstract-concrete', 'Which word completes the sentence with an abstract noun? "The explorers showed great ___ when they crossed the icy river."', ['courage', 'boots', 'rope', 'canoe'], 0, 'Courage is a quality. Boots, rope and canoe are things you can touch, so they are concrete.'),
  g('en-ac-8', 'nouns-abstract-concrete', 'Which word can be turned into an abstract noun by adding -ness (and changing y to i)?', ['table', 'London', 'happy', 'run'], 2, 'Happy becomes happiness. Table and London are already nouns and run does not take -ness.'),

  // Collective nouns
  g('en-co-1', 'nouns-collective', 'Choose the correct collective noun: a ___ of sheep.', ['flock', 'pack', 'shoal', 'swarm'], 0, 'A group of sheep is a flock. A pack is wolves, a shoal is fish and a swarm is bees.'),
  g('en-co-2', 'nouns-collective', 'Choose the correct collective noun: a ___ of fish.', ['herd', 'litter', 'shoal', 'gaggle'], 2, 'A group of fish is a shoal.'),
  g('en-co-3', 'nouns-collective', 'Choose the correct collective noun: a ___ of kittens.', ['pride', 'crew', 'troop', 'litter'], 3, 'Kittens born together are a litter of kittens.'),
  g('en-co-4', 'nouns-collective', 'A pride of ___', ['wolves', 'lions', 'geese', 'whales'], 1, 'A group of lions is a pride. Wolves are a pack, geese a gaggle and whales a pod.'),
  g('en-co-5', 'nouns-collective', 'Choose the correct collective noun: a ___ of wasps.', ['flock', 'herd', 'pack', 'swarm'], 3, 'A swarm of wasps. (Swarm is also used for flies, insects and rats.)'),
  g('en-co-6', 'nouns-collective', 'Choose the correct collective noun: a ___ of flowers.', ['bouquet', 'pack', 'team', 'shoal'], 0, 'A bouquet of flowers. (Flowers are also called a bunch, but there is no "bunch" among these choices.)'),
  g('en-co-7', 'nouns-collective', 'Choose the correct collective noun: a ___ of geese.', ['troop', 'gaggle', 'crew', 'set'], 1, 'A gaggle of geese.'),
  g('en-co-8', 'nouns-collective', 'Which collective noun is correct for cattle or elephants?', ['pack', 'herd', 'litter', 'swarm'], 1, 'Cattle and elephants form a herd.'),

  // Plurals
  g('en-pl-1', 'plurals', 'What is the plural of "box"?', ['boxs', 'boxes', 'boxies', 'boxen'], 1, 'Words ending in x add -es: boxes.'),
  g('en-pl-2', 'plurals', 'What is the plural of "baby"?', ['babys', 'babyes', 'babies', 'babyies'], 2, 'Consonant + y: change the y to i and add -es. Babies.'),
  g('en-pl-3', 'plurals', 'What is the plural of "monkey"?', ['monkies', 'monkeys', 'monkeyes', 'monkeis'], 1, 'There is a vowel (e) before the y, so just add -s: monkeys.'),
  g('en-pl-4', 'plurals', 'What is the plural of "leaf"?', ['leafs', 'leafes', 'leaves', 'leafves'], 2, 'Many words ending in -f change to -ves: leaves.'),
  g('en-pl-5', 'plurals', 'What is the plural of "potato"?', ['potatos', 'potatoes', 'potatoies', 'potatoz'], 1, 'Potato adds -es: potatoes.'),
  g('en-pl-6', 'plurals', 'What is the plural of "church"?', ['churchs', 'churchies', 'churches', 'churchen'], 2, 'Words ending in -ch add -es: churches.'),
  g('en-pl-7', 'plurals', 'What is the plural of "photo"?', ['photoes', 'photos', 'photoz', 'photies'], 1, 'Photo just adds -s: photos. (Photo is short for photograph.)'),
  g('en-pl-8', 'plurals', 'Which plural is spelt WRONG?', ['wolves', 'shelves', 'lifes', 'knives'], 2, 'The plural of life is lives. Wolves, shelves and knives are all correct.'),

  // Irregular nouns
  g('en-ir-1', 'nouns-irregular', 'What is the plural of "child"?', ['childs', 'childen', 'children', 'childrens'], 2, 'Child has an irregular plural: children.'),
  g('en-ir-2', 'nouns-irregular', 'What is the plural of "mouse"?', ['mouses', 'mice', 'mices', 'meese'], 1, 'Mouse changes inside: mice.'),
  g('en-ir-3', 'nouns-irregular', 'What is the plural of "tooth"?', ['teeth', 'tooths', 'teeths', 'toothes'], 0, 'Tooth changes to teeth.'),
  g('en-ir-4', 'nouns-irregular', 'Which word stays the same in the singular and the plural?', ['dog', 'cat', 'sheep', 'bird'], 2, 'One sheep, two sheep.'),
  g('en-ir-5', 'nouns-irregular', 'Which sentence is correct?', ['I need some advices.', 'I need an advice.', 'I need many advices.', 'I need some advice.'], 3, 'Advice is uncountable. It has no plural and no "an".'),
  g('en-ir-6', 'nouns-irregular', 'Which of these is an uncountable noun?', ['chair', 'information', 'coin', 'table'], 1, 'You cannot say "two informations". Information is uncountable.'),
  g('en-ir-7', 'nouns-irregular', 'What is the usual plural of "person"?', ['persons', 'peoples', 'people', 'personies'], 2, 'The usual plural of person is people.'),
  g('en-ir-8', 'nouns-irregular', 'Which sentence is correct?', ['Many deers ran across the field.', 'Many deer ran across the field.', 'Many deeres ran across the field.', 'Many deeren ran across the field.'], 1, 'Deer is the same in singular and plural.'),
  g('en-ir-9', 'nouns-irregular', 'Which singular and plural pair is correct?', ['foot / foots', 'tooth / tooths', 'ox / oxes', 'woman / women'], 3, 'Woman becomes women. Feet, teeth and oxen are the correct plurals of the others.'),

  // Verbs
  g('en-vb-1', 'verbs', 'Which word is the verb? "The tired dog slept under the table."', ['tired', 'dog', 'slept', 'table'], 2, 'Slept is the action (in the past tense).'),
  g('en-vb-2', 'verbs', 'What is the past tense of "swim"?', ['swimmed', 'swam', 'swum', 'swimed'], 1, 'Swim is irregular: swam. (Swum is used with have: I have swum.)'),
  g('en-vb-3', 'verbs', 'What is the past tense of "buy"?', ['buyed', 'boughten', 'bought', 'brung'], 2, 'Buy becomes bought.'),
  g('en-vb-4', 'verbs', 'Choose the correct verb: "The children ___ playing in the park."', ['is', 'am', 'are', 'be'], 2, 'Children is plural, so use are.'),
  g('en-vb-5', 'verbs', 'Which sentence is in the past tense?', ['She runs to school.', 'She ran to school.', 'She will run to school.', 'She is running to school.'], 1, 'Ran is the past tense of run.'),
  g('en-vb-6', 'verbs', 'Which sentence is in the future tense?', ['We walked home.', 'We walk home.', 'We will walk home.', 'We are walking home.'], 2, 'Will + verb makes the future tense.'),
  g('en-vb-7', 'verbs', 'Complete: "Last week Ali ___ a letter."', ['wrote', 'written', 'writed', 'write'], 0, 'The past tense of write is wrote.'),
  g('en-vb-8', 'verbs', 'Which sentence has the verb that agrees with its subject?', ['The boys was late.', 'The boy were late.', 'The boys were late.', 'The boy are late.'], 2, 'Plural subject (boys) takes were.'),
  g('en-vb-9', 'verbs', 'What is the past tense of "bring"?', ['brang', 'brought', 'bringed', 'brung'], 1, 'Bring becomes brought.'),
  g('en-vb-10', 'verbs', 'Which sentence is correct?', ['She have eaten lunch.', 'They has eaten lunch.', 'He have ate lunch.', 'She has eaten lunch.'], 3, 'With she, he or it, use has + eaten.'),

  // Synonyms
  g('en-sy-1', 'synonyms', 'Which word is closest in meaning to ENORMOUS? "The enormous whale swam past the boat."', ['tiny', 'gigantic', 'friendly', 'noisy'], 1, 'Gigantic means extremely large. So does enormous.'),
  g('en-sy-2', 'synonyms', 'Which word is closest in meaning to RELUCTANT? "He was reluctant to jump into the cold lake."', ['eager', 'brave', 'unwilling', 'tired'], 2, 'Reluctant means not wanting to do something. Unwilling is the closest.'),
  g('en-sy-3', 'synonyms', 'Which word is closest in meaning to FRAGILE? "Be careful with the fragile vase."', ['heavy', 'delicate', 'colourful', 'expensive'], 1, 'Fragile means easily broken. Delicate is the closest.'),
  g('en-sy-4', 'synonyms', 'Choose the best word for extremely cold weather: "The weather was ___."', ['chilly', 'freezing', 'cool', 'mild'], 1, 'Freezing is the best choice when the weather is extremely cold. Chilly, cool and mild are all less cold.'),
  g('en-sy-5', 'synonyms', 'Choose the best word: "Be quiet," she ___ so nobody else could hear.', ['shouted', 'whispered', 'yelled', 'cheered'], 1, 'The context says nobody else could hear, so whispered is the best fit. Shouted and yelled mean the opposite.'),
  g('en-sy-6', 'synonyms', 'Which word is closest in meaning to CONCEAL? "The thief tried to conceal the jewels."', ['count', 'hide', 'steal', 'polish'], 1, 'Conceal means to hide.'),
  g('en-sy-7', 'synonyms', 'Which word is a synonym of SMART?', ['clever', 'slow', 'messy', 'loud'], 0, 'Smart and clever mean much the same thing.'),
  g('en-sy-8', 'synonyms', 'Which phrase is closest in meaning to ABANDON? "They had to abandon the sinking ship."', ['repair', 'paint', 'leave behind', 'follow'], 2, 'To abandon a thing or place is to leave it, especially because it is impossible or dangerous to stay.'),
  g('en-sy-9', 'synonyms', 'Which word is NOT a synonym of "big"?', ['large', 'huge', 'tiny', 'vast'], 2, 'Tiny means very small, which is the opposite (an antonym).'),
]
