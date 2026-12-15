import y4e from './spellings/y4-easy.txt?raw'
import y4m from './spellings/y4-medium.txt?raw'
import y4d from './spellings/y4-difficult.txt?raw'
import y5e from './spellings/y5-easy.txt?raw'
import y5m from './spellings/y5-medium.txt?raw'
import y5d from './spellings/y5-difficult.txt?raw'
import y6e from './spellings/y6-easy.txt?raw'
import y6m from './spellings/y6-medium.txt?raw'
import y6d from './spellings/y6-difficult.txt?raw'

export type SpellLevel = 'easy' | 'medium' | 'difficult'
export interface SpellWord { word: string; meaning: string; year: 4 | 5 | 6; level: SpellLevel }

export const SPELL_LEVELS: { id: SpellLevel; label: string; emoji: string; blurb: string }[] = [
  { id: 'easy', label: 'Easy', emoji: '🌱', blurb: 'Everyday words' },
  { id: 'medium', label: 'Medium', emoji: '🌿', blurb: 'Words that need care' },
  { id: 'difficult', label: 'Difficult', emoji: '🌳', blurb: 'Tricky exam words' },
]
export const SPELL_YEARS = [4, 5, 6] as const
export const ROUND_SIZE = 20

const FILES: [4 | 5 | 6, SpellLevel, string][] = [
  [4, 'easy', y4e], [4, 'medium', y4m], [4, 'difficult', y4d],
  [5, 'easy', y5e], [5, 'medium', y5m], [5, 'difficult', y5d],
  [6, 'easy', y6e], [6, 'medium', y6m], [6, 'difficult', y6d],
]

export const SPELLINGS: SpellWord[] = FILES.flatMap(([year, level, text]) =>
  text.split('\n').filter((l) => l.includes('|')).map((l) => {
    const [word, meaning] = l.split('|')
    return { word: word.trim(), meaning: meaning.trim(), year, level }
  }))

export const spellingsFor = (year: number, level: SpellLevel) => SPELLINGS.filter((w) => w.year === year && w.level === level)
const BY_WORD = new Map(SPELLINGS.map((w) => [w.word.toLowerCase(), w]))
export const spellingByWord = (w: string) => BY_WORD.get(w.trim().toLowerCase())

export function shuffle<T>(a: T[]): T[] {
  const r = [...a]
  for (let i = r.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [r[i], r[j]] = [r[j], r[i]] }
  return r
}

/** 20 random words for a round; words the child got wrong before come first so they are practised again. */
export function pickRound(year: number, level: SpellLevel, missed: string[]): SpellWord[] {
  const pool = spellingsFor(year, level)
  const again = shuffle(pool.filter((w) => missed.includes(w.word))).slice(0, 5)
  const rest = shuffle(pool.filter((w) => !again.includes(w)))
  return shuffle([...again, ...rest].slice(0, ROUND_SIZE))
}

/** hides the word itself if its meaning happens to contain it, so the clue never gives the answer away */
export const clue = (w: SpellWord) => w.meaning.replace(new RegExp(w.word, 'gi'), '___')
