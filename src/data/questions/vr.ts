import { mcq, text } from './helpers'

const v = (id: string, topic: string, prompt: string, options: string[], a: number, why: string) => mcq(id, topic, 'vr', prompt, options, a, why)
const odd = 'Choose the odd one out.'
const opp = (w: string) => `Which word means the OPPOSITE of ${w}?`

export const VR = [
  v('vr-oo-1', 'odd-one-out', odd, ['Oak', 'birch', 'willow', 'daisy', 'sycamore'], 3, 'A daisy is a flower. The others are trees.'),
  v('vr-oo-2', 'odd-one-out', odd, ['Mercury', 'Venus', 'Saturn', 'Orion', 'Neptune'], 3, 'Orion is a constellation. The others are planets.'),
  v('vr-oo-3', 'odd-one-out', odd, ['Copper', 'iron', 'silver', 'granite', 'bronze'], 3, 'Granite is a rock. The others are metals.'),
  v('vr-op-1', 'opposites', opp('GENEROUS'), ['wealthy', 'polite', 'stingy', 'careful'], 2, 'Generous means giving freely. The opposite is stingy.'),
  v('vr-op-2', 'opposites', opp('COURAGEOUS'), ['strong', 'nervous', 'cowardly', 'foolish'], 2, 'Courageous means brave. The opposite is cowardly.'),
  v('vr-op-3', 'opposites', opp('TRANSPARENT'), ['fragile', 'glossy', 'opaque', 'hollow'], 2, 'Transparent means you can see through it. Opaque means you cannot.'),
  text('vr-jw-1', 'jumbled-words', 'vr', 'Rearrange the letters R B Z E A to make a word. Clue: striped wild animal.', 'zebra', 'The letters R B Z E A make ZEBRA.'),
  text('vr-jw-2', 'jumbled-words', 'vr', 'Rearrange the letters T P A E L N to make a word. Clue: Earth or Mars, for example.', 'planet', 'The letters make PLANET.'),
  text('vr-jw-3', 'jumbled-words', 'vr', 'Rearrange the letters V O L C N A O to make a word. Clue: mountain that erupts with lava.', 'volcano', 'The letters make VOLCANO.'),
  v('vr-cw-1', 'compound-words', 'SUN + ? makes a new word. Which word goes after SUN?', ['moon', 'flower', 'cloud', 'warm'], 1, 'Sun + flower = sunflower.'),
  v('vr-cw-2', 'compound-words', 'BOOK + ? makes a new word. Which word goes after BOOK?', ['read', 'page', 'shelf', 'library'], 2, 'Book + shelf = bookshelf.'),
  v('vr-cw-3', 'compound-words', 'FOOT + ? makes a new word. Which word goes after FOOT?', ['shoe', 'sock', 'print', 'kick'], 2, 'Foot + print = footprint.'),
]
