import { FileDown, KeyRound, Shuffle } from 'lucide-react'
import { useMemo, useState } from 'react'
import { PageTitle } from '@/components/layout'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { QUESTIONS } from '@/data/questions'
import { SUBJECTS } from '@/data/subjects'
import { chaptersOf, TOPICS } from '@/data/topics'
import type { Question } from '@/data/types'
import { useStore } from '@/lib/store'
import { Gate } from './parent'

const slug = (s: string) => s.replace(/[^A-Za-z0-9]+/g, '-').replace(/^-|-$/g, '')
const shuffle = <T,>(a: T[]) => { const b = [...a]; for (let i = b.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [b[i], b[j]] = [b[j], b[i]] } return b }
const code = () => Math.random().toString(36).slice(2, 6).toUpperCase()

interface Built { code: string; title: string; base: string; qs: Question[] }

export default function WorksheetsPage() {
  const { parentUnlocked } = useStore()
  const [picked, setPicked] = useState<string[]>([])
  const [count, setCount] = useState(0) // 0 = all
  const [mix, setMix] = useState(false)
  const [built, setBuilt] = useState<Built | null>(null)
  const [busy, setBusy] = useState('')
  const [showGate, setShowGate] = useState(false)

  const withQ = useMemo(() => TOPICS.filter((t) => QUESTIONS.some((q) => q.topicId === t.id)), [])
  const pool = useMemo(() => QUESTIONS.filter((q) => picked.includes(q.topicId)), [picked])
  const toggle = (id: string) => { setBuilt(null); setPicked((p) => (p.includes(id) ? p.filter((x) => x !== id) : [...p, id])) }
  const toggleSubject = (sid: string) => {
    setBuilt(null)
    const ids = withQ.filter((t) => t.subject === sid).map((t) => t.id)
    setPicked((p) => (ids.every((i) => p.includes(i)) ? p.filter((x) => !ids.includes(x)) : [...new Set([...p, ...ids])]))
  }

  function build() {
    let qs = mix ? shuffle(pool) : pool
    if (count > 0) qs = (mix ? qs : shuffle(qs)).slice(0, count)
    const names = [...new Set(qs.map((q) => TOPICS.find((t) => t.id === q.topicId)?.name ?? ''))]
    const subs = [...new Set(qs.map((q) => q.subject))]
    const title = names.length === 1 ? names[0] : subs.length === 1 ? `${SUBJECTS.find((s) => s.id === subs[0])?.name} mixed topics` : 'Mixed topics'
    const c = code()
    const date = new Date().toISOString().slice(0, 10)
    setBuilt({ code: c, title, qs, base: `Brainy11_${slug(title)}_${c}_${date}` })
    setShowGate(false)
  }

  async function save(kind: 'worksheet' | 'key') {
    if (!built) return
    setBusy(kind)
    try {
      const { worksheetPdf, answerKeyPdf } = await import('@/lib/pdf')
      const opts = { title: built.title, subtitle: `Set ${built.code}. ${built.qs.length} questions. Circle or tick the best answer. Show your working in the margin.` }
      const doc = kind === 'worksheet' ? await worksheetPdf(built.qs, opts) : await answerKeyPdf(built.qs, { ...opts, subtitle: `Set ${built.code}. For parents and tutors only. Do not hand this to the student before the worksheet is finished.` })
      doc.save(`${built.base}_${kind === 'worksheet' ? 'Worksheet' : 'AnswerKey'}.pdf`)
    } finally { setBusy('') }
  }

  return (
    <>
      <PageTitle emoji="🖨️" title="Worksheets" sub="Pick topics, then download a printable worksheet. The answer key is a separate PDF for parents." />
      <div className="grid gap-4 lg:grid-cols-[2fr_1fr]">
        <Card><CardHeader><CardTitle>1. Choose topics</CardTitle></CardHeader><CardContent className="space-y-5">
          {SUBJECTS.map((s) => {
            const ts = withQ.filter((t) => t.subject === s.id)
            if (!ts.length) return null
            const all = ts.every((t) => picked.includes(t.id))
            return (
              <div key={s.id}>
                <div className="mb-2 flex items-center justify-between gap-2"><h3 className="font-extrabold">{s.emoji} {s.name}</h3>
                  <Button size="sm" variant="outline" onClick={() => toggleSubject(s.id)}>{all ? 'Clear' : 'Select all'}</Button></div>
                {chaptersOf(ts).map((ch) => (
                  <div key={ch.chapter ?? 'all'} className="mb-3">
                    {ch.chapter && <div className="mb-1 text-sm font-extrabold text-secondary">{ch.chapter}</div>}
                    <div className="flex flex-wrap gap-2">
                      {ch.topics.map((t) => {
                        const on = picked.includes(t.id); const n = QUESTIONS.filter((q) => q.topicId === t.id).length
                        return <button key={t.id} type="button" aria-pressed={on} onClick={() => toggle(t.id)}
                          className={`min-h-10 rounded-full border px-3 py-1.5 text-sm font-bold transition ${on ? 'border-primary bg-primary text-background' : 'border-border bg-muted hover:border-primary'}`}>{t.name} <span className="opacity-70">({n})</span></button>
                      })}
                    </div>
                  </div>
                ))}
              </div>
            )
          })}
        </CardContent></Card>

        <Card className="h-fit lg:sticky lg:top-24"><CardHeader><CardTitle>2. Make the sheet</CardTitle></CardHeader><CardContent className="space-y-4">
          <p className="text-sm">{picked.length ? <><b>{picked.length}</b> topic{picked.length > 1 ? 's' : ''}, <b>{pool.length}</b> questions available.</> : 'No topics chosen yet.'}</p>
          <div>
            <label className="mb-1 block text-sm font-bold" htmlFor="cnt">How many questions?</label>
            <select id="cnt" className="h-11 w-full rounded-xl border border-border bg-muted px-3" value={count} onChange={(e) => { setCount(Number(e.target.value)); setBuilt(null) }}>
              <option value={0}>All available</option>{[5, 10, 15, 20, 30].filter((n) => n < pool.length).map((n) => <option key={n} value={n}>{n}</option>)}
            </select>
          </div>
          <label className="flex items-center gap-2 text-sm font-bold"><input type="checkbox" className="h-5 w-5" checked={mix} onChange={(e) => { setMix(e.target.checked); setBuilt(null) }} /><Shuffle className="h-4 w-4" />Shuffle the order</label>
          <Button className="w-full" disabled={!pool.length} onClick={build}>Build worksheet</Button>

          {built && (
            <div className="space-y-3 border-t border-border pt-4">
              <div><div className="font-extrabold">{built.title}</div><div className="text-sm text-muted-foreground">{built.qs.length} questions</div><Badge variant="yellow" className="mt-1">Set {built.code}</Badge></div>
              <Button className="w-full" disabled={!!busy} onClick={() => void save('worksheet')}><FileDown className="h-4 w-4" />{busy === 'worksheet' ? 'Making PDF…' : 'Download worksheet PDF'}</Button>
              {parentUnlocked
                ? <Button className="w-full" variant="secondary" disabled={!!busy} onClick={() => void save('key')}><KeyRound className="h-4 w-4" />{busy === 'key' ? 'Making PDF…' : 'Download answer key PDF'}</Button>
                : <Button className="w-full" variant="outline" onClick={() => setShowGate((v) => !v)}><KeyRound className="h-4 w-4" />Answer key (parents)</Button>}
              <p className="break-all text-xs text-muted-foreground">Files are named<br /><b>{built.base}_Worksheet.pdf</b><br /><b>{built.base}_AnswerKey.pdf</b></p>
            </div>
          )}
        </CardContent></Card>
      </div>
      {built && showGate && !parentUnlocked && <div className="mt-4"><Gate /></div>}
      <Card className="mt-6"><CardHeader><CardTitle>📄 A full practice paper from another site</CardTitle></CardHeader><CardContent className="space-y-3">
        <p>Explore Learning publishes a free multiple-choice sample test covering English, maths, verbal reasoning and non-verbal reasoning. No sign-up needed. Print the test, and keep the answers for marking it together afterwards.</p>
        <ul className="ml-5 list-disc space-y-1 text-sm"><li>Do it untimed the first time, so the question types become familiar.</li><li>Time the next paper once the format is comfortable.</li><li>Talk through the questions that went wrong, then practise those topics here.</li></ul>
        <div className="flex flex-wrap gap-3">
          <Button asChild><a href="https://assets.ctfassets.net/aj53l2bs72uc/6f09ocdw1mI9H6gklGPxsB/fb724ca65de1ed9b8caed2223cc4c0f9/Multiple_Choice_Sample_Test_Book.pdf" target="_blank" rel="noreferrer"><FileDown className="h-4 w-4" />Practice test (PDF)</a></Button>
          <Button asChild variant="outline"><a href="https://assets.ctfassets.net/aj53l2bs72uc/4XC5Exi2QFsBjIqXgvlnIF/204823be2a803ab019841a219538fe68/Sample_Test_Book_Answers.pdf" target="_blank" rel="noreferrer"><KeyRound className="h-4 w-4" />Answers, for parents (PDF)</a></Button>
        </div>
        <p className="text-xs text-muted-foreground">Source: <a className="underline" href="https://www.explorelearning.co.uk/past-papers/11-plus" target="_blank" rel="noreferrer">Explore Learning, 11 Plus practice papers</a></p>
      </CardContent></Card>
    </>
  )
}
