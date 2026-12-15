import { ENGLISH_TOPICS } from './english-topics'
import { MATHS_TOPICS } from './maths-topics'
import type { Topic } from './types'

const T = (t: Topic) => t

/** Topics 1-to-1 with "Term 1 - Year 4" syllabus (Master Brain Academy) unless inSyllabus is false. Add more here as you send material. */
export const TOPICS: Topic[] = [
  // ───────── MATHS ─────────
  ...MATHS_TOPICS,
  ...ENGLISH_TOPICS,
  T({ id: 'creative-writing', subject: 'english', chapter: 'Writing', name: 'Creative writing', inSyllabus: false, year: 'Year 4+',
    blurb: 'Story and description writing (used in Essex, Kent appeals and some school papers).',
    theory: { intro: 'Creative writing tests imagination plus accuracy. Plan first, then write.',
      points: ['Plan in 3 minutes: setting, character, problem, solution.', 'Show, do not tell: write "her hands trembled" instead of "she was scared".', 'Use the five senses and a few strong adjectives and similes.', 'Vary sentence openers and lengths; check punctuation at the end.'],
      examples: [{ q: 'Improve: "It was a dark night."', a: 'The moonless night pressed against the windows like a heavy black blanket.' }],
      tips: ['Aim for a clear beginning, middle and end.'] } }),

  // ───────── VERBAL REASONING ─────────
  T({ id: 'odd-one-out', subject: 'vr', name: 'Odd one out', inSyllabus: true, year: 'Year 4',
    blurb: 'Four words belong together, one does not.',
    theory: { intro: 'Find the group the four words share, then spot the word that does not fit.',
      points: ['Name the category: trees, planets, metals, cheeses.', 'Beware near-misses: a daisy is a flower, not a tree.', 'The odd one may differ in type (a continent among capital cities).'],
      examples: [{ q: 'Oak, birch, willow, daisy, sycamore', a: 'daisy: the others are trees.' }],
      tips: ['Say the category aloud before choosing.'] } }),
  T({ id: 'opposites', subject: 'vr', name: 'Opposites (antonyms)', inSyllabus: true, year: 'Year 4',
    blurb: 'Pick the word that means the exact opposite.',
    theory: { intro: 'An antonym is a word with the opposite meaning.',
      points: ['Say the meaning of the word first.', 'Beware words that are related but not opposite (wealthy is not the opposite of generous).', 'Prefixes help: un-, dis-, in-, im- often flip a meaning.'],
      examples: [{ q: 'GENEROUS', a: 'stingy.' }, { q: 'TRANSPARENT', a: 'opaque.' }],
      tips: ['Build a personal list of opposite pairs.'] } }),
  T({ id: 'jumbled-words', subject: 'vr', name: 'Jumbled-up words (anagrams)', inSyllabus: true, year: 'Year 4',
    blurb: 'Rearrange the letters to make a real word using the clue.',
    theory: { intro: 'An anagram uses exactly the same letters in a new order.',
      points: ['Read the category clue first.', 'Spot common endings (-ING, -ER, -TION) and starting blends (ST, TR, CH).', 'Cross off letters as you use them to make sure none are left.'],
      examples: [{ q: 'R B Z E A (striped wild animal)', a: 'ZEBRA.' }],
      tips: ['Write the letters in a circle to see new orders.'] } }),
  T({ id: 'compound-words', subject: 'vr', name: 'Compound words', inSyllabus: true, year: 'Year 4',
    blurb: 'Join two words to make a new one.',
    theory: { intro: 'A compound word is two smaller words joined, like sun + flower = sunflower.',
      points: ['Try every choice with the given word.', 'Say it aloud: does it sound like a real word?', 'The meaning often combines both parts (a starfish is a fish shaped like a star).'],
      examples: [{ q: 'BOOK + ?', a: 'shelf: bookshelf.' }],
      tips: ['Some can go either order, so check the question wording.'] } }),
  T({ id: 'closest-meanings', subject: 'vr', name: 'Closest meanings (synonyms)', inSyllabus: false, year: 'Year 4+',
    blurb: 'GL and CEM favourite: pick the word closest in meaning.',
    theory: { intro: 'Synonyms have almost the same meaning.',
      points: ['Replace the word with each option and read the sentence.', 'Look at the shades of meaning (big, huge, gigantic).', 'Learn a few new words every week and use them.'],
      examples: [{ q: 'HAPPY', a: 'cheerful, glad, joyful.' }],
      tips: ['Reading widely is the best vocabulary builder.'] } }),

  // ───────── NON-VERBAL REASONING ─────────
  T({ id: 'codes', subject: 'nvr', name: 'Codes', inSyllabus: true, year: 'Year 4',
    blurb: 'Letters describe the shapes. Work out what each letter means.',
    theory: { intro: 'Each code letter stands for a feature of the picture such as shape, shading, size, number, angle or position.',
      points: ['Use the SPANS idea from class: Shape, Position, Angle, Number, Size (and shading).', 'Find two pictures that share a letter, then find what they have in common.', 'Rule out features that change while the letter stays the same.', 'Build the code for the missing picture from the meanings you found.'],
      examples: [{ q: 'Pictures with first letter A are all circles', a: 'So A means circle. Look at the second letter next.' }],
      tips: ['Write each letter\'s meaning next to the question.'] } }),
  T({ id: 'matrices', subject: 'nvr', name: 'Matrices', inSyllabus: true, year: 'Year 4',
    blurb: 'Find the missing square in a grid pattern.',
    theory: { intro: 'In a 2 × 2 or 3 × 3 grid the pictures change by a rule across rows and down columns.',
      points: ['Look across the row first: what changes (shading, size, number, direction)?', 'Then look down the column for another rule.', 'Combine both rules to build the missing picture.', 'Remove answer options that break a rule.'],
      examples: [{ q: 'Row 1: black circle, black square. Row 2: white circle, ?', a: 'White square: shape changes across, shading changes down.' }],
      tips: ['Check one feature at a time.'] } }),
  T({ id: 'analogy', subject: 'nvr', name: 'Analogies', inSyllabus: true, year: 'Year 4',
    blurb: 'A is to B as C is to ?',
    theory: { intro: 'Work out how the first picture changes into the second, then apply the same change to the third.',
      points: ['List the changes: shading, size, rotation, reflection, number.', 'Apply only those changes to C.', 'Features that did not change stay the same.'],
      examples: [{ q: 'White circle is to black circle as white square is to ?', a: 'Black square.' }],
      tips: ['Say it: "it gets bigger", then do that to C.'] } }),
  T({ id: 'series', subject: 'nvr', name: 'Series (sequences)', inSyllabus: true, year: 'Year 4',
    blurb: 'Find the next picture in the sequence.',
    theory: { intro: 'The pictures follow a repeating or growing rule from left to right.',
      points: ['Watch for rotation (a fixed angle each step), number growing by one, or shapes repeating in a cycle.', 'Look at one feature at a time.', 'Predict the next step before looking at the answers.'],
      examples: [{ q: 'Arrow turns 45° each step: 0°, 45°, 90°, 135°, ?', a: '180°.' }],
      tips: ['Count steps between pictures, not just the pictures.'] } }),
  T({ id: 'rotations', subject: 'nvr', name: 'Rotations & nets', inSyllabus: false, year: 'Year 4+',
    blurb: 'GL and CEM extra: turning shapes and folding nets.',
    theory: { intro: 'Rotation turns a shape round a point. Nets are flat shapes that fold into cubes.',
      points: ['A quarter turn is 90°, half turn 180°.', 'Reflection flips a shape like a mirror, rotation only turns it.', 'For nets, picture folding each face and check opposite faces.'],
      examples: [{ q: 'An arrow pointing up after a half turn', a: 'Points down.' }],
      tips: ['Turn the page itself to check.'] } }),
]

export const topicById = (id: string) => TOPICS.find((t) => t.id === id)
export const topicsBySubject = (s: string) => TOPICS.filter((t) => t.subject === s)

/** Split a subject's topics into chapters, keeping their order. Topics with no chapter share one unnamed group. */
export function chaptersOf<T extends { chapter?: string }>(topics: T[]): { chapter?: string; topics: T[] }[] {
  const out: { chapter?: string; topics: T[] }[] = []
  for (const t of topics) {
    const g = out.find((x) => x.chapter === t.chapter)
    if (g) g.topics.push(t); else out.push({ chapter: t.chapter, topics: [t] })
  }
  return out
}
