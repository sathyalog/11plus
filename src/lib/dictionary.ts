import { spellingByWord } from '@/data/spellings'

export interface Meaning { pos: string; defs: { def: string; example?: string }[] }
export interface Entry { word: string; phonetic?: string; simple?: string; meanings: Meaning[]; synonyms: string[] }

const CACHE = 'brainy11:dict'
const read = (): Record<string, Entry> => { try { return JSON.parse(localStorage.getItem(CACHE) ?? '{}') } catch { return {} } }

/**
 * Looks a word up. Words from the spelling lists have a short kid-friendly meaning that works offline;
 * everything else comes from the free Dictionary API (dictionaryapi.dev), which only receives the word typed.
 */
export async function lookup(raw: string): Promise<Entry | null> {
  const word = raw.trim().toLowerCase()
  if (!/^[a-z][a-z' -]{0,40}$/.test(word)) return null
  const local = spellingByWord(word)
  const cached = read()[word]
  if (cached) return cached
  let entry: Entry | null = null
  try {
    const res = await fetch(`https://api.dictionaryapi.dev/api/v2/entries/en/${encodeURIComponent(word)}`)
    if (res.ok) {
      const data = (await res.json()) as { phonetic?: string; phonetics?: { text?: string }[]; meanings: { partOfSpeech: string; definitions: { definition: string; example?: string }[]; synonyms?: string[] }[] }[]
      const meanings: Meaning[] = data.flatMap((d) => d.meanings.map((m) => ({ pos: m.partOfSpeech, defs: m.definitions.slice(0, 3).map((x) => ({ def: x.definition, example: x.example })) })))
      const synonyms = [...new Set(data.flatMap((d) => d.meanings.flatMap((m) => m.synonyms ?? [])))].slice(0, 8)
      const phonetic = data[0]?.phonetic ?? data[0]?.phonetics?.find((p) => p.text)?.text
      entry = { word, phonetic, simple: local?.meaning, meanings: meanings.slice(0, 4), synonyms }
    }
  } catch { /* offline: fall through to the local meaning */ }
  if (!entry && local) entry = { word: local.word.toLowerCase(), simple: local.meaning, meanings: [], synonyms: [] }
  if (entry) { try { localStorage.setItem(CACHE, JSON.stringify({ ...read(), [word]: entry })) } catch { /* storage full */ } }
  return entry
}

export function speak(text: string) {
  if (!('speechSynthesis' in window)) return
  window.speechSynthesis.cancel()
  const u = new SpeechSynthesisUtterance(text)
  u.lang = 'en-GB'; u.rate = 0.8
  window.speechSynthesis.speak(u)
}
