import { mcq, text } from './helpers'

const s = (id: string, topic: string, prompt: string, options: string[], a: number, why: string) => mcq(id, topic, 'english', prompt, options, a, why)
const w = (id: string, topic: string, prompt: string, answer: string, why: string) => text(id, topic, 'english', prompt, answer, why)
const which = 'Which word is spelt correctly?'

export const SPELLING = [
  // Rules & suffixes
  s('en-sr-1', 'spell-rules', 'Add -ing to "run". Which spelling is correct?', ['runing', 'running', 'runeing', 'runniing'], 1, 'Run has a short vowel and one consonant at the end, so double the n: running.'),
  s('en-sr-2', 'spell-rules', 'Add -ing to "make". Which spelling is correct?', ['makeing', 'makking', 'making', 'makin'], 2, 'Drop the silent e before -ing: making.'),
  s('en-sr-3', 'spell-rules', 'Add -ness to "happy". Which spelling is correct?', ['happyness', 'happiness', 'happynes', 'hapiness'], 1, 'Change the y to i before -ness: happiness.'),
  s('en-sr-4', 'spell-rules', 'Add -ed to "hop". Which spelling is correct?', ['hoped', 'hopd', 'hoppped', 'hopped'], 3, 'Short vowel + one consonant: double it. Hopped. (Hoped is from "hope".)'),
  s('en-sr-5', 'spell-rules', which, ['recieve', 'riceive', 'receive', 'receeve'], 2, 'After c, the rule is e before i: receive.'),
  s('en-sr-6', 'spell-rules', 'Add -ed to "cry". Which spelling is correct?', ['cryed', 'cried', 'criyed', 'cryd'], 1, 'Consonant + y: change the y to i before -ed.'),
  w('en-sr-7', 'spell-rules', 'Add -ly to "happy". Write the new word.', 'happily', 'Change the y to i, then add -ly: happily.'),
  w('en-sr-8', 'spell-rules', 'Add -ing to "forget". Write the new word.', 'forgetting', 'The stress is on the last syllable (for-GET), so double the t: forgetting.'),
  w('en-sr-9', 'spell-rules', 'Add the prefix un- to "happy". Write the new word.', 'unhappy', 'A prefix does not change the root word: un + happy = unhappy.'),

  // Tricky words
  s('en-tw-1', 'spell-tricky', which, ['libary', 'library', 'librery', 'liberary'], 1, 'Library has two r sounds: lib-rar-y.'),
  s('en-tw-2', 'spell-tricky', which, ['Febuary', 'Feburary', 'February', 'Februery'], 2, 'February has an r after the b: Feb-ru-ar-y.'),
  s('en-tw-3', 'spell-tricky', which, ['probly', 'probaby', 'probably', 'probabley'], 2, 'Say it in syllables: prob-ab-ly.'),
  s('en-tw-4', 'spell-tricky', which, ['suprise', 'surprise', 'surprize', 'supprise'], 1, 'Surprise has an r after the first u: sur-prise.'),
  s('en-tw-5', 'spell-tricky', which, ['strenth', 'strengh', 'strength', 'strengthe'], 2, 'Strength has a g in the middle: streng-th.'),
  s('en-tw-6', 'spell-tricky', which, ['favorite', 'favourite', 'favourit', 'favrite'], 1, 'British spelling has -our: favourite.'),
  s('en-tw-7', 'spell-tricky', which, ['knowlege', 'knowledge', 'nowledge', 'knoledge'], 1, 'Knowledge: silent k, and a d before the g.'),
  s('en-tw-8', 'spell-tricky', which, ['hieght', 'heigth', 'height', 'hight'], 2, 'Height ends in -ght: height.'),
  s('en-tw-9', 'spell-tricky', 'Which sentence has a spelling mistake?', ['The weather was different today.', 'We celebrated the special occassion.', 'Remember to bring your library book.', 'I promise to be careful.'], 1, 'Occasion has one s in the middle: occ-a-sion. Two c, one s.'),
  w('en-tw-10', 'spell-tricky', 'Write the correct spelling of: "enuff" (as in "I have had ___ to eat").', 'enough', 'Enough ends in -ough.'),
  w('en-tw-11', 'spell-tricky', 'Write the day that comes after Tuesday. Spell it correctly.', 'Wednesday', 'Say it as Wed-nes-day to remember the d and the n.'),

  // Homophones
  s('en-hm-1', 'spell-homophones', 'Choose the correct word: "The children packed ___ bags."', ['there', 'their', "they're", 'thair'], 1, 'Their shows the bags belong to the children.'),
  s('en-hm-2', 'spell-homophones', 'Choose the correct word: "I can see the lighthouse over ___."', ['their', "they're", 'there', 'thare'], 2, 'There is a place.'),
  s('en-hm-3', 'spell-homophones', 'Choose the correct word: "___ going to be late."', ['Their', 'There', "They're", 'Thare'], 2, "They're means they are: They are going to be late."),
  s('en-hm-5', 'spell-homophones', 'Choose the correct word: "She wanted to come ___."', ['to', 'two', 'too', 'tu'], 2, 'Too means also.'),
  s('en-hm-6', 'spell-homophones', 'Choose the correct word: "I do not know ___ it will rain."', ['weather', 'whether', 'wether', 'wheather'], 1, 'Whether means if. Weather is the sun, rain or wind.'),
  s('en-hm-7', 'spell-homophones', 'Choose the correct word: "Press the ___ to stop the bike."', ['break', 'brake', 'braik', 'breke'], 1, 'The brake stops the bike. A break is a rest or a snap.'),
  s('en-hm-8', 'spell-homophones', 'Choose the correct word: "The ___ in shining armour rode across the field."', ['night', 'knite', 'knight', 'nite'], 2, 'Knight, with a silent k, is a medieval soldier.'),
  s('en-hm-4', 'spell-homophones', 'Choose the correct word: "We swam in the ___."', ['see', 'sea', 'cee', 'sie'], 1, 'The sea is salty water. See means to look.'),
  s('en-hm-9', 'spell-homophones', 'Choose the correct word: "Please be ___ in the library."', ['quite', 'quiet', 'quiat', 'qiuet'], 1, 'Quiet means making little noise. Quite means fairly or very.'),
  s('en-hm-10', 'spell-homophones', 'Choose the correct word: "___ coat is this?"', ["Who's", 'Whose', 'Whos', 'Hoos'], 1, 'Whose asks who owns it. Who\'s means who is.'),
]
