import { ENGLISH_TOPICS } from './english-topics'
import type { Topic } from './types'

const T = (t: Topic) => t

/** Topics 1-to-1 with "Term 1 - Year 4" syllabus (Master Brain Academy) unless inSyllabus is false. Add more here as you send material. */
export const TOPICS: Topic[] = [
  // ───────── MATHS ─────────
  T({ id: 'arithmetic', subject: 'maths', name: 'Addition & Subtraction (column method)', inSyllabus: true, year: 'Year 4',
    blurb: 'Add and subtract big numbers by lining up the columns.',
    theory: { intro: 'The column method lines up digits by place value (ones, tens, hundreds, thousands) so you can work from right to left.',
      points: ['Write the numbers one above the other with the ones under the ones.', 'Start at the ones column and work left.', 'Adding: if a column makes 10 or more, carry the extra to the next column.', 'Subtracting: if the top digit is smaller, exchange (borrow) 1 from the next column left, which is worth 10 here.', 'Check by doing the opposite: add to check a subtraction.'],
      examples: [{ q: '4,562 + 2,379', a: '6,941. Ones 2+9=11 (write 1, carry 1), tens 6+7+1=14 (write 4, carry 1), hundreds 5+3+1=9, thousands 4+2=6.' }, { q: '8,003 − 4,567', a: '3,436. Exchange across the zeros, then subtract column by column.' }],
      tips: ['Keep digits neat in columns.', 'Estimate first: 4,500 + 2,400 is about 6,900.'] } }),
  T({ id: 'multiplication', subject: 'maths', name: 'Multiplication & Times tables', inSyllabus: true, year: 'Year 4',
    blurb: '3 and 4 digit numbers times 1 digit, and tables 2 to 10.',
    theory: { intro: 'Multiplication is fast repeated addition. Knowing the 2 to 10 times tables by heart makes everything else quicker.',
      points: ['Partition: 347 × 6 = (300×6) + (40×6) + (7×6).', 'Short multiplication: multiply the ones, carry, then tens, then hundreds.', 'Learn tricks: ×4 is double double, ×5 is half of ×10, ×9 is ×10 minus the number.', 'Answers to the 9 times table have digits that add to 9.'],
      examples: [{ q: '347 × 6', a: '2,082. 1,800 + 240 + 42.' }, { q: '1,215 × 4', a: '4,860. 4,000 + 800 + 40 + 20.' }],
      tips: ['Practise tables a little every day.', 'Check the last digit: 7 × 6 ends in 2, so should the answer.'] } }),
  T({ id: 'division', subject: 'maths', name: 'Division', inSyllabus: true, year: 'Year 4',
    blurb: '3 and 4 digit numbers divided by 1 digit (bus stop method).',
    theory: { intro: 'Division is sharing equally or grouping. The bus stop (short division) method works from left to right.',
      points: ['Divide the first digit; if it is too small, use the first two digits.', 'Write the answer above, carry any remainder to the next digit.', 'Use times tables backwards: 6 × 4 = 24 so 24 ÷ 6 = 4.', 'Check with multiplication.'],
      examples: [{ q: '756 ÷ 6', a: '126. 7÷6 = 1 r1, 15÷6 = 2 r3, 36÷6 = 6.' }, { q: '3,648 ÷ 4', a: '912.' }],
      tips: ['Write the remainder next to the next digit.', 'Answer times divisor should give the start number.'] } }),
  T({ id: 'factors-multiples', subject: 'maths', name: 'Factors, multiples, doubling & halving', inSyllabus: true, year: 'Year 4',
    blurb: 'Pairs that multiply to a number, and number families.',
    theory: { intro: 'A factor divides a number exactly. A multiple is in its times table. Doubling and halving are quick mental steps.',
      points: ['Factors of 12: 1, 2, 3, 4, 6, 12 (find pairs: 1×12, 2×6, 3×4).', 'Multiples of 4: 4, 8, 12, 16, 20...', 'Doubling: double each digit or partition (double 365 = 600 + 120 + 10 = 730).', 'Halving is the reverse. Half of 1,846: half of 1,800 is 900 and half of 46 is 23, giving 923.', 'Sharing and grouping both mean dividing.'],
      examples: [{ q: 'Which number is a factor of 36 and a multiple of 4?', a: '12.' }],
      tips: ['A number is always a factor and multiple of itself.'] } }),
  T({ id: 'numbers', subject: 'maths', name: 'Number & place value', inSyllabus: true, year: 'Year 4',
    blurb: 'Place value, negatives, sequences, ordering, <, >, Roman numerals, rounding.',
    theory: { intro: 'Where a digit sits tells you its value. This topic covers many small skills about the number system.',
      points: ['Place value: in 4,792 the 7 is worth 700.', 'Negative numbers: go below zero. -3 + 5 = 2, use a number line.', 'Sequences: find the rule (add 6, double, subtract 3...).', 'Compare with < (less than) and > (greater than): the mouth opens to the bigger number.', 'Roman numerals: I=1, V=5, X=10, L=50, C=100. IX=9, XIV=14.', 'Rounding: look at the digit to the right. 5 or more rounds up; 6,481 to the nearest 100 is 6,500.'],
      examples: [{ q: 'Round 6,481 to the nearest hundred', a: '6,500 because the tens digit 8 is 5 or more.' }, { q: 'What is XIV?', a: '14: X (10) + IV (4).' }],
      tips: ['Estimate by rounding before doing a calculation.'] } }),
  T({ id: 'patterns-algebra', subject: 'maths', name: 'Patterns & early algebra', inSyllabus: true, year: 'Year 4',
    blurb: 'Repeating and growing patterns, function machines, balanced equations, missing symbols.',
    theory: { intro: 'Patterns follow rules. Algebra uses a symbol (□ or a letter) for the unknown number.',
      points: ['A repeating pattern cycles (red, blue, red, blue...). A growing pattern adds more each time.', 'A function machine applies a rule to an input to give an output, in order.', 'An equation is balanced like scales: both sides must be equal.', 'To find □ in □ + 7 = 15, do the opposite: 15 − 7 = 8.'],
      examples: [{ q: 'Input 6, rule ×3 then +2', a: '6 × 3 = 18, 18 + 2 = 20.' }, { q: '□ + 7 = 3 × 5', a: '3 × 5 = 15, so □ = 8.' }],
      tips: ['Work out one side of an equation first.', 'Use opposite operations to undo.'] } }),
  T({ id: 'fractions', subject: 'maths', name: 'Fractions', inSyllabus: true, year: 'Year 4',
    blurb: 'Shading, comparing, simplifying, equivalent fractions, fraction of an amount.',
    theory: { intro: 'A fraction is part of a whole shared into equal parts. The bottom number (denominator) says how many parts, the top (numerator) how many you have.',
      points: ['Equivalent fractions: multiply or divide top and bottom by the same number (2/3 = 4/6).', 'Simplify by dividing top and bottom by a common factor (4/8 = 1/2).', 'Fraction of an amount: divide by the bottom, then multiply by the top (3/4 of 24: 24÷4 = 6, 6×3 = 18).', 'Compare fractions by making the denominators match.'],
      examples: [{ q: '3/4 of 24', a: '18.' }, { q: 'Which is equivalent to 2/3?', a: '4/6.' }],
      tips: ['Draw a bar and shade it.', 'Whatever you do to the top, do to the bottom.'] } }),

  // ───────── ENGLISH ─────────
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
