import { CheckCircle2, ExternalLink, Volume2, XCircle } from 'lucide-react'
import { useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import { PageTitle } from '@/components/layout'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { quizFor, VOCAB_SETS, vocabSetById, type VocabQuestion, type VocabSet, type VocabWord } from '@/data/vocabulary'
import { speak } from '@/lib/dictionary'
import { useStore } from '@/lib/store'

export function VocabularyPage() {
  const { me } = useStore()
  const best = me?.vocab ?? {}
  return (
    <>
      <PageTitle emoji="💬" title="Vocabulary" sub="Five words at a time: learn them, quiz yourself, then use them in a story. One set a week works well." />
      <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
        {VOCAB_SETS.map((s) => (
          <Card key={s.id}>
            <CardHeader><CardTitle>Set {s.id}: {s.title}</CardTitle></CardHeader>
            <CardContent className="space-y-3">
              <p className="text-sm text-muted-foreground">{s.words.map((w) => w.word).join(' · ')}</p>
              <div className="flex items-center justify-between gap-2">
                {best[s.id] !== undefined ? <Badge variant="success">best {best[s.id]}/15</Badge> : <Badge variant="muted">not tried yet</Badge>}
                <Button asChild size="sm"><Link to={`/vocabulary/${s.id}`}>Start</Link></Button>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </>
  )
}

function Learn({ set, onDone }: { set: VocabSet; onDone: () => void }) {
  const [shown, setShown] = useState<string[]>([])
  return (
    <>
      <p className="mb-3 text-muted-foreground">Read each word, say it aloud and <b>guess what it means</b> before you reveal it. Guessing first helps you remember.</p>
      <div className="space-y-3">
        {set.words.map((w) => (
          <Card key={w.word}><CardContent className="pt-5">
            <div className="flex flex-wrap items-center gap-2">
              <span className="text-2xl font-black text-primary">{w.word}</span>
              <Badge variant="muted">{w.pos}</Badge>
              <Button variant="ghost" size="icon" aria-label={`Say ${w.word}`} onClick={() => speak(w.word)}><Volume2 className="h-5 w-5" /></Button>
            </div>
            {shown.includes(w.word) ? (
              <div className="mt-2 space-y-1">
                <p><b>Meaning:</b> {w.meaning}</p>
                <p><b>Example:</b> <i>{w.example}</i></p>
                <p><b>Similar words:</b> {w.synonyms.join(', ')}</p>
              </div>
            ) : <Button className="mt-2" size="sm" variant="outline" onClick={() => setShown((s) => [...s, w.word])}>Reveal meaning</Button>}
          </CardContent></Card>
        ))}
      </div>
      <Button className="mt-4" onClick={onDone}>I know them, quiz me</Button>
      {set.source && <p className="mt-4 text-sm text-muted-foreground">Word choice from <a className="inline-flex items-center gap-1 underline" href={set.source} target="_blank" rel="noreferrer">BrightStart 11+ Vocabulary, week {set.id}<ExternalLink className="h-3 w-3" /></a></p>}
    </>
  )
}

function Quiz({ set, onWrite }: { set: VocabSet; onWrite: () => void }) {
  const { recordVocab } = useStore()
  const [qs, setQs] = useState<VocabQuestion[]>(() => quizFor(set))
  const [i, setI] = useState(0)
  const [picked, setPicked] = useState<string | null>(null)
  const [score, setScore] = useState(0)
  const [wrong, setWrong] = useState<VocabWord[]>([])
  const q = qs[i]

  function pick(o: string) {
    if (picked || !q) return
    setPicked(o)
    if (o === q.answer) setScore((s) => s + 1)
    else setWrong((l) => (l.includes(q.word) ? l : [...l, q.word]))
  }
  function next() {
    if (i + 1 === qs.length) recordVocab(set.id, score)
    setPicked(null); setI(i + 1)
  }
  function again() { setQs(quizFor(set)); setI(0); setPicked(null); setScore(0); setWrong([]) }

  if (!q) return (
    <Card><CardContent className="space-y-4 pt-5">
      <h2 className="text-2xl font-black">{score >= 13 ? '🏆' : score >= 9 ? '🌟' : '💪'} You got {score} out of {qs.length}</h2>
      {wrong.length > 0 ? <>
        <p className="font-bold">Have another look at these:</p>
        {wrong.map((w) => <div key={w.word} className="rounded-xl bg-muted p-3"><b className="text-success">{w.word}</b> ({w.pos}): {w.meaning}<div className="text-sm italic text-muted-foreground">{w.example}</div></div>)}
      </> : <p className="text-lg font-bold text-success">Perfect! You know all five words.</p>}
      <div className="flex flex-wrap gap-3">
        <Button onClick={onWrite}>Now use them in a story</Button>
        <Button variant="outline" onClick={again}>Try the quiz again</Button>
      </div>
    </CardContent></Card>
  )

  return (
    <Card><CardContent className="space-y-4 pt-5">
      <div className="flex items-center justify-between"><Badge variant="yellow">{q.kind}</Badge><span className="text-sm text-muted-foreground">Question {i + 1} of {qs.length}</span></div>
      <p className="text-xl font-bold">{q.prompt}</p>
      <div className="grid gap-2 sm:grid-cols-2">
        {q.options.map((o) => (
          <button key={o} disabled={!!picked} onClick={() => pick(o)}
            className={`cursor-pointer rounded-xl border-2 px-4 py-3 text-left text-lg font-bold disabled:cursor-default ${!picked ? 'border-border hover:border-primary' : o === q.answer ? 'border-success bg-success/15' : o === picked ? 'border-danger bg-danger/15' : 'border-border opacity-50'}`}>
            {o}
          </button>
        ))}
      </div>
      {picked && (
        <div role="status" className={`rounded-xl border-2 p-4 ${picked === q.answer ? 'border-success' : 'border-danger'}`}>
          <div className="flex items-center gap-2 text-lg font-black">
            {picked === q.answer ? <><CheckCircle2 className="h-6 w-6 text-success" />Correct!</> : <><XCircle className="h-6 w-6 text-danger" />Not quite. The answer is “{q.answer}”.</>}
          </div>
          <p className="mt-2"><b>{q.answer}</b> ({q.word.pos}) means {q.word.meaning}.</p>
          <p className="mt-1 text-sm"><b>Similar words:</b> {q.word.synonyms.join(', ')}</p>
          <Button className="mt-3" autoFocus onClick={next}>{i + 1 < qs.length ? 'Next question' : 'See my score'}</Button>
        </div>
      )}
    </CardContent></Card>
  )
}

function Write({ set }: { set: VocabSet }) {
  const [text, setText] = useState('')
  const lower = text.toLowerCase()
  // match on the start of the word so endings like -ed, -ing and -s still count
  const used = set.words.filter((w) => new RegExp(`\\b${w.word.length > 4 ? w.word.slice(0, -1) : w.word}`).test(lower))
  return (
    <Card><CardContent className="space-y-4 pt-5">
      <p className="text-lg">Write 3 or 4 sentences of a story using <b>at least three</b> of this set’s words. Then read it to a grown-up.</p>
      <div className="flex flex-wrap gap-2">
        {set.words.map((w) => <Badge key={w.word} variant={used.includes(w) ? 'success' : 'muted'}>{used.includes(w) ? '✓ ' : ''}{w.word}</Badge>)}
      </div>
      <textarea value={text} onChange={(e) => setText(e.target.value)} rows={6} aria-label="Your story" placeholder="Once upon a stormy night..." className="w-full rounded-xl border-2 border-border bg-background p-3 text-lg outline-none focus:border-primary" />
      {used.length >= 3 ? <p className="font-bold text-success">🎉 Brilliant! You used {used.length} of the words.</p> : <p className="text-muted-foreground">{used.length} of 3 words used so far.</p>}
      <p className="text-sm text-muted-foreground">Your story is for practice only and is not saved.</p>
    </CardContent></Card>
  )
}

export function VocabularySetPage() {
  const set = vocabSetById(Number(useParams().setId))
  if (!set) return <PageTitle title="Vocabulary" sub="That set does not exist." />
  return <SetView key={set.id} set={set} />
}

function SetView({ set }: { set: VocabSet }) {
  const [tab, setTab] = useState('learn')
  return (
    <>
      <PageTitle emoji="💬" title={`Set ${set.id}: ${set.title}`} />
      <Tabs value={tab} onValueChange={setTab}>
        <TabsList>
          <TabsTrigger value="learn">1. Learn</TabsTrigger>
          <TabsTrigger value="quiz">2. Quiz</TabsTrigger>
          <TabsTrigger value="write">3. Write</TabsTrigger>
        </TabsList>
        <TabsContent value="learn"><Learn set={set} onDone={() => setTab('quiz')} /></TabsContent>
        <TabsContent value="quiz"><Quiz set={set} onWrite={() => setTab('write')} /></TabsContent>
        <TabsContent value="write"><Write set={set} /></TabsContent>
      </Tabs>
      <Button asChild variant="ghost" className="mt-4"><Link to="/vocabulary">← All sets</Link></Button>
    </>
  )
}
