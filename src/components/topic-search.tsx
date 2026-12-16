import { Search, X } from 'lucide-react'
import { useEffect, useMemo, useRef, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { SUBJECTS } from '@/data/subjects'
import { TOPICS } from '@/data/topics'
import { Button } from './ui/button'
import { Input } from './ui/input'

interface Hit { key: string; label: string; sub: string; to: string }
type Searchable = Hit & { hay: string }

const PAGES: Hit[] = [
  { key: 'p-spell', label: 'Spellings', sub: 'Year 4, 5 and 6 spelling practice', to: '/spellings' },
  { key: 'p-vocab', label: 'Vocabulary', sub: 'New words, meanings, synonyms and quizzes', to: '/vocabulary' },
  { key: 'p-mist', label: 'My mistakes', sub: 'Questions to try again', to: '/mistakes' },
  { key: 'p-prog', label: 'My progress', sub: 'Strong and weak topics', to: '/progress' },
  { key: 'p-guide', label: 'How to use', sub: 'Guide and preparation plan', to: '/guide' },
  { key: 'p-write', label: 'Creative writing', sub: 'Story planning, openings, description and prompts', to: '/writing' },
  { key: 'p-exams', label: 'Exams', sub: 'Timed practice papers', to: '/exams' },
  { key: 'p-ws', label: 'Worksheets', sub: 'Printable sheets', to: '/worksheets' },
  { key: 'p-plan', label: 'Mission plan', sub: 'Your weekly study plan', to: '/plan' },
  { key: 'p-sch', label: 'Schools', sub: 'Schools and entry tests', to: '/schools' },
  { key: 'p-cty', label: 'Counties', sub: 'What each county tests', to: '/counties' },
]

export function TopicSearch({ onClose }: { onClose: () => void }) {
  const [q, setQ] = useState('')
  const [i, setI] = useState(0)
  const nav = useNavigate()
  const box = useRef<HTMLInputElement>(null)
  useEffect(() => { box.current?.focus() }, [])
  useEffect(() => { const k = (e: KeyboardEvent) => { if (e.key === 'Escape') onClose() }; window.addEventListener('keydown', k); return () => window.removeEventListener('keydown', k) }, [onClose])

  const hits = useMemo(() => {
    const topics: Searchable[] = TOPICS.flatMap((t) => {
      const subj = SUBJECTS.find((s) => s.id === t.subject)?.name ?? t.subject
      const sub = `${subj}${t.chapter ? ` · ${t.chapter}` : ''}`
      return [
        { key: `l-${t.id}`, label: `${t.name} — learn`, sub, to: `/learn/${t.id}`, hay: `${t.name} ${t.blurb} ${subj} ${t.chapter ?? ''} learn theory` },
        { key: `q-${t.id}`, label: `${t.name} — practise`, sub, to: `/practice/${t.id}`, hay: `${t.name} ${subj} ${t.chapter ?? ''} practise practice questions` },
      ]
    })
    const all: Searchable[] = [...topics, ...PAGES.map((p) => ({ ...p, hay: `${p.label} ${p.sub}` }))]
    const words = q.toLowerCase().split(/\s+/).filter(Boolean)
    if (!words.length) return all.filter((h) => h.key.startsWith('p-')).map(({ key, label, sub, to }) => ({ key, label, sub, to }))
    return all.filter((h) => words.every((w) => h.hay.toLowerCase().includes(w))).slice(0, 12).map(({ key, label, sub, to }) => ({ key, label, sub, to }))
  }, [q])

  const go = (h: Hit) => { onClose(); nav(h.to) }

  return (
    <div className="no-print fixed inset-0 z-50 flex items-start justify-center bg-black/60 p-3 pt-16" onClick={onClose}>
      <div role="dialog" aria-modal="true" aria-label="Search topics" className="max-h-[80vh] w-full max-w-xl overflow-y-auto rounded-2xl border-2 border-border bg-card p-4 shadow-2xl" onClick={(e) => e.stopPropagation()}>
        <div className="mb-3 flex items-center gap-2">
          <Search className="h-5 w-5 shrink-0 text-primary" />
          <Input ref={box} value={q} onChange={(e) => { setQ(e.target.value); setI(0) }} placeholder="Search a topic, e.g. fractions or punctuation" aria-label="Search topics"
            onKeyDown={(e) => {
              if (e.key === 'ArrowDown') { e.preventDefault(); setI((v) => Math.min(v + 1, hits.length - 1)) }
              if (e.key === 'ArrowUp') { e.preventDefault(); setI((v) => Math.max(v - 1, 0)) }
              if (e.key === 'Enter' && hits[i]) go(hits[i])
            }} />
          <Button variant="ghost" size="icon" aria-label="Close search" onClick={onClose}><X className="h-5 w-5" /></Button>
        </div>
        {hits.length === 0 ? <p className="py-3 text-muted-foreground">Nothing found. Try a shorter word.</p> : (
          <ul>
            {hits.map((h, n) => (
              <li key={h.key}>
                <button onClick={() => go(h)} onMouseEnter={() => setI(n)} className={`flex w-full cursor-pointer flex-col rounded-xl px-3 py-2 text-left ${n === i ? 'bg-muted' : ''}`}>
                  <span className="font-bold">{h.label}</span><span className="text-sm text-muted-foreground">{h.sub}</span>
                </button>
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  )
}
