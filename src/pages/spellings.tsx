import { CheckCircle2, Volume2, XCircle } from 'lucide-react'
import { useMemo, useRef, useState } from 'react'
import { Link, useNavigate, useParams } from 'react-router-dom'
import { PageTitle } from '@/components/layout'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { clue, pickRound, ROUND_SIZE, SPELL_LEVELS, SPELL_YEARS, spellingsFor, type SpellLevel, type SpellWord } from '@/data/spellings'
import { speak } from '@/lib/dictionary'
import { useStore } from '@/lib/store'

export function SpellingsPage() {
  const { me } = useStore()
  const runs = me?.spellRuns ?? []
  const missed = me?.spellMiss ?? []
  return (
    <>
      <PageTitle emoji="🔤" title="Spellings" sub={`Listen, read the clue and type the spelling. Each round has ${ROUND_SIZE} words.`} />
      <Tabs defaultValue={String(me?.yearGroup && me.yearGroup >= 4 && me.yearGroup <= 6 ? me.yearGroup : 4)}>
        <TabsList>{SPELL_YEARS.map((y) => <TabsTrigger key={y} value={String(y)}>Year {y}</TabsTrigger>)}</TabsList>
        {SPELL_YEARS.map((y) => (
          <TabsContent key={y} value={String(y)}>
            <div className="grid gap-4 md:grid-cols-3">
              {SPELL_LEVELS.map((l) => {
                const words = spellingsFor(y, l.id)
                const best = Math.max(0, ...runs.filter((r) => r.year === y && r.level === l.id).map((r) => r.score))
                const tried = runs.some((r) => r.year === y && r.level === l.id)
                const miss = words.filter((w) => missed.includes(w.word)).length
                return (
                  <Card key={l.id}>
                    <CardHeader><CardTitle>{l.emoji} {l.label}</CardTitle></CardHeader>
                    <CardContent className="space-y-3">
                      <p className="text-muted-foreground">{l.blurb}</p>
                      <div className="flex flex-wrap gap-1">
                        <Badge variant="muted">{words.length} words</Badge>
                        {tried && <Badge variant="success">best {best}/{ROUND_SIZE}</Badge>}
                        {miss > 0 && <Badge variant="yellow">{miss} to retry</Badge>}
                      </div>
                      <Button asChild className="w-full"><Link to={`/spellings/${y}/${l.id}`}>Start 20 words</Link></Button>
                    </CardContent>
                  </Card>
                )
              })}
            </div>
          </TabsContent>
        ))}
      </Tabs>
    </>
  )
}

interface Answer { word: SpellWord; typed: string; ok: boolean }

export function SpellingRun() {
  const { year, level } = useParams()
  const y = Number(year)
  const lv = level as SpellLevel
  const valid = SPELL_YEARS.some((v) => v === y) && SPELL_LEVELS.some((l) => l.id === lv)
  if (!valid) return <PageTitle title="Spellings" sub="That list does not exist." />
  return <Round key={`${y}-${lv}`} y={y} lv={lv} />
}

function Round({ y, lv }: { y: number; lv: SpellLevel }) {
  const { me, recordSpelling } = useStore()
  const nav = useNavigate()
  const [seed, setSeed] = useState(0)
  const words = useMemo(() => pickRound(y, lv, me?.spellMiss ?? []), [y, lv, seed]) // eslint-disable-line react-hooks/exhaustive-deps
  const [i, setI] = useState(0)
  const [typed, setTyped] = useState('')
  const [checked, setChecked] = useState<Answer | null>(null)
  const [done, setDone] = useState<Answer[]>([])
  const saved = useRef(false)
  const label = SPELL_LEVELS.find((l) => l.id === lv)!.label

  const cur = words[i]
  const finished = done.length === words.length && words.length > 0

  if (finished && !saved.current) {
    saved.current = true
    const score = done.filter((a) => a.ok).length
    recordSpelling({ at: new Date().toISOString(), year: y, level: lv, score, total: done.length }, done.filter((a) => !a.ok).map((a) => a.word.word), done.filter((a) => a.ok).map((a) => a.word.word))
  }

  function check() {
    if (!cur || checked) return
    const ok = typed.trim().toLowerCase() === cur.word.toLowerCase()
    setChecked({ word: cur, typed: typed.trim(), ok })
  }
  function next() {
    if (!checked) return
    setDone((d) => [...d, checked]); setChecked(null); setTyped(''); setI((n) => n + 1)
    if (i + 1 < words.length) setTimeout(() => speak(words[i + 1].word), 150)
  }
  function again() { saved.current = false; setSeed((s) => s + 1); setI(0); setTyped(''); setChecked(null); setDone([]) }

  if (finished) {
    const score = done.filter((a) => a.ok).length
    const wrong = done.filter((a) => !a.ok)
    return (
      <>
        <PageTitle emoji={score >= 18 ? '🏆' : score >= 14 ? '🌟' : '💪'} title={`You got ${score} out of ${done.length}`} sub={`Year ${y} · ${label}`} />
        {wrong.length > 0 ? (
          <Card className="mb-4"><CardHeader><CardTitle>Words to learn again</CardTitle></CardHeader><CardContent className="space-y-3">
            {wrong.map((a) => (
              <div key={a.word.word} className="rounded-xl bg-muted p-3">
                <div className="flex items-center gap-2"><span className="text-xl font-black text-success">{a.word.word}</span>
                  <Button variant="ghost" size="icon" aria-label={`Say ${a.word.word}`} onClick={() => speak(a.word.word)}><Volume2 className="h-5 w-5" /></Button>
                  <span className="text-sm text-danger line-through">{a.typed || '(blank)'}</span></div>
                <div>{a.word.meaning}</div>
              </div>
            ))}
            <p className="text-sm text-muted-foreground">These come back first in your next round.</p>
          </CardContent></Card>
        ) : <p className="mb-4 text-lg font-bold text-success">Perfect! Every spelling was right.</p>}
        <div className="flex flex-wrap gap-3">
          <Button onClick={again}>New 20 words</Button>
          <Button variant="outline" onClick={() => nav('/spellings')}>Choose another list</Button>
        </div>
      </>
    )
  }

  return (
    <>
      <PageTitle emoji="🔤" title={`Year ${y} spellings · ${label}`} sub={`Word ${i + 1} of ${words.length}`} />
      <div className="h-2 overflow-hidden rounded-full bg-muted"><div className="h-full bg-primary transition-all" style={{ width: `${(i / words.length) * 100}%` }} /></div>
      <Card className="mt-5"><CardContent className="space-y-4 pt-5">
        <div className="flex flex-wrap items-center gap-3">
          <Button variant="secondary" onClick={() => speak(cur.word)}><Volume2 className="h-5 w-5" />Hear the word</Button>
          <span className="text-sm text-muted-foreground">Press again to hear it once more</span>
        </div>
        <p className="text-lg"><b>Clue:</b> {clue(cur)}</p>
        <form onSubmit={(e) => { e.preventDefault(); if (checked) next(); else check() }} className="space-y-3">
          <Input value={typed} onChange={(e) => setTyped(e.target.value)} disabled={!!checked} autoFocus placeholder="Type the spelling here" aria-label="Your spelling"
            autoCapitalize="off" autoCorrect="off" autoComplete="off" spellCheck={false} className="h-14 text-2xl" />
          {!checked && <Button type="submit" disabled={!typed.trim()}>Check</Button>}
        </form>
        {checked && (
          <div role="status" className={`rounded-xl border-2 p-4 ${checked.ok ? 'border-success' : 'border-danger'}`}>
            <div className="flex items-center gap-2 text-lg font-black">
              {checked.ok ? <><CheckCircle2 className="h-6 w-6 text-success" />Correct!</> : <><XCircle className="h-6 w-6 text-danger" />Not quite</>}
            </div>
            {!checked.ok && <div className="mt-1">You wrote: <span className="font-bold text-danger line-through">{checked.typed || '(blank)'}</span></div>}
            <div className="mt-1 text-2xl font-black text-success">{checked.word.word}</div>
            <div className="mt-1"><b>Meaning:</b> {checked.word.meaning}</div>
            <Button className="mt-3" autoFocus onClick={next}>{i + 1 < words.length ? 'Next word' : 'See my score'}</Button>
          </div>
        )}
      </CardContent></Card>
    </>
  )
}
