import { BookA, Search, Trash2, Volume2, X } from 'lucide-react'
import { useEffect, useRef, useState } from 'react'
import { lookup, speak, type Entry } from '@/lib/dictionary'
import { useStore } from '@/lib/store'
import { cn } from '@/lib/utils'
import { Button } from './ui/button'
import { Input } from './ui/input'

function EntryView({ e }: { e: Entry }) {
  return (
    <div className="space-y-3">
      <div className="flex items-center gap-2">
        <h3 className="text-2xl font-black">{e.word}</h3>
        {e.phonetic && <span className="text-muted-foreground">{e.phonetic}</span>}
        <Button variant="ghost" size="icon" aria-label={`Say ${e.word}`} onClick={() => speak(e.word)}><Volume2 className="h-5 w-5" /></Button>
      </div>
      {e.simple && <p className="rounded-xl bg-muted p-3 text-lg font-semibold">{e.simple}</p>}
      {e.meanings.map((m, i) => (
        <div key={i}>
          <div className="text-sm font-extrabold uppercase tracking-wide text-secondary">{m.pos}</div>
          <ol className="ml-5 list-decimal space-y-1">
            {m.defs.map((d, j) => <li key={j}>{d.def}{d.example && <div className="text-sm italic text-muted-foreground">“{d.example}”</div>}</li>)}
          </ol>
        </div>
      ))}
      {e.synonyms.length > 0 && <p className="text-sm"><b>Similar words:</b> {e.synonyms.join(', ')}</p>}
    </div>
  )
}

export function DictionaryDialog({ onClose }: { onClose: () => void }) {
  const { me, saveWord, forgetWord } = useStore()
  const [q, setQ] = useState('')
  const [tab, setTab] = useState<'search' | 'saved'>('search')
  const [entry, setEntry] = useState<Entry | null>(null)
  const [state, setState] = useState<'idle' | 'loading' | 'missing'>('idle')
  const box = useRef<HTMLInputElement>(null)
  useEffect(() => { box.current?.focus() }, [])
  useEffect(() => { const k = (e: KeyboardEvent) => { if (e.key === 'Escape') onClose() }; window.addEventListener('keydown', k); return () => window.removeEventListener('keydown', k) }, [onClose])

  async function open(word: string) {
    setQ(word); setTab('search'); setState('loading'); setEntry(null)
    const e = await lookup(word)
    if (e) { setEntry(e); setState('idle'); saveWord(e.word) } else setState('missing')
  }
  const saved = me?.words ?? []

  return (
    <div className="no-print fixed inset-0 z-50 flex items-start justify-center bg-black/60 p-3 pt-16" onClick={onClose}>
      <div role="dialog" aria-modal="true" aria-label="Dictionary" className="max-h-[85vh] w-full max-w-xl overflow-y-auto rounded-2xl border-2 border-border bg-card p-4 shadow-2xl" onClick={(e) => e.stopPropagation()}>
        <div className="mb-3 flex items-center justify-between">
          <h2 className="flex items-center gap-2 text-xl font-black"><BookA className="h-6 w-6 text-primary" />Dictionary</h2>
          <Button variant="ghost" size="icon" aria-label="Close dictionary" onClick={onClose}><X className="h-5 w-5" /></Button>
        </div>
        <form className="flex gap-2" onSubmit={(e) => { e.preventDefault(); if (q.trim()) void open(q) }}>
          <Input ref={box} value={q} onChange={(e) => setQ(e.target.value)} placeholder="Type a word, e.g. conscience" aria-label="Word to look up" autoCapitalize="off" autoCorrect="off" spellCheck={false} />
          <Button type="submit" aria-label="Look up"><Search className="h-5 w-5" /></Button>
        </form>
        <div className="mt-3 flex gap-2">
          {(['search', 'saved'] as const).map((t) => (
            <button key={t} onClick={() => setTab(t)} className={cn('cursor-pointer rounded-lg px-3 py-1.5 text-sm font-bold', tab === t ? 'bg-primary text-primary-foreground' : 'bg-muted')}>
              {t === 'search' ? 'Meaning' : `My words (${saved.length})`}
            </button>
          ))}
        </div>
        <div className="mt-4">
          {tab === 'search' ? (
            <>
              {state === 'loading' && <p className="text-muted-foreground">Looking it up…</p>}
              {state === 'missing' && <p role="alert" className="font-semibold text-danger">Could not find “{q}”. Check the spelling, or you may be offline.</p>}
              {entry && <><EntryView e={entry} /><p className="mt-3 text-sm text-muted-foreground">Saved to My words ✓</p></>}
              {!entry && state === 'idle' && <p className="text-muted-foreground">Every word you look up is saved in <b>My words</b> so you can read it again.</p>}
            </>
          ) : saved.length === 0 ? <p className="text-muted-foreground">No words yet. Look one up and it will appear here.</p> : (
            <ul className="divide-y divide-border">
              {saved.map((w) => (
                <li key={w} className="flex items-center justify-between py-1.5">
                  <button className="cursor-pointer text-left text-lg font-bold hover:text-primary" onClick={() => void open(w)}>{w}</button>
                  <Button variant="ghost" size="icon" aria-label={`Remove ${w}`} onClick={() => forgetWord(w)}><Trash2 className="h-4 w-4" /></Button>
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>
    </div>
  )
}
