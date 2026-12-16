import raw from './vocabulary.txt?raw'
import { shuffle } from './spellings'

export interface VocabWord { word: string; pos: string; meaning: string; synonyms: string[]; example: string; gap: string }
export interface VocabSet { id: number; title: string; words: VocabWord[]; source?: string }

const site = (week: number) => `https://bright-start.uk/brightstart-11-vocabulary-5-words-week-${week}/`

export const VOCAB_SETS: VocabSet[] = raw.split(/^#/m).filter((b) => b.trim()).map((block, i) => {
  const [title, ...lines] = block.trim().split('\n')
  return {
    id: i + 1, title,
    // the word choices for the first five sets follow BrightStart's weekly series; meanings and sentences are our own
    source: i < 5 ? site(i + 1) : undefined,
    words: lines.filter(Boolean).map((l) => {
      const [word, pos, meaning, syn, example, gap] = l.split('|')
      return { word, pos, meaning, synonyms: syn.split(',').map((s) => s.trim()), example, gap }
    }),
  }
})

export const vocabSetById = (id: number) => VOCAB_SETS.find((s) => s.id === id)

export interface VocabQuestion { kind: 'Meaning' | 'Similar word' | 'Fill the gap'; prompt: string; options: string[]; answer: string; word: VocabWord }

/** 15 questions per set: each word is asked three ways, and every option comes from the same set. */
export function quizFor(set: VocabSet): VocabQuestion[] {
  const names = set.words.map((w) => w.word)
  const others = (w: VocabWord) => shuffle(names.filter((n) => n !== w.word)).slice(0, 3)
  const meaning = shuffle(set.words).map((w): VocabQuestion => ({ kind: 'Meaning', prompt: `Which word means “${w.meaning}”?`, options: shuffle([w.word, ...others(w)]), answer: w.word, word: w }))
  const similar = shuffle(set.words).map((w): VocabQuestion => ({ kind: 'Similar word', prompt: `Which word is closest in meaning to “${w.synonyms[0]}”?`, options: shuffle([w.word, ...others(w)]), answer: w.word, word: w }))
  const gap = shuffle(set.words).map((w): VocabQuestion => ({ kind: 'Fill the gap', prompt: w.gap, options: shuffle(names), answer: w.word, word: w }))
  return [...meaning, ...similar, ...gap]
}
