import { Clock, Flag } from 'lucide-react'
import { useEffect, useRef, useState } from 'react'
import { Link, useNavigate, useParams } from 'react-router-dom'
import { PageTitle } from '@/components/layout'
import { QuestionCard } from '@/components/question-card'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Progress } from '@/components/ui/progress'
import { AnswerSheet, BookletQuestion } from '@/components/answer-sheet'
import { BASELINE, EXAMS, examById, questionById } from '@/data/questions'
import { SUBJECTS } from '@/data/subjects'
import { topicById } from '@/data/topics'
import type { Question } from '@/data/types'
import { correctAnswerText, isCorrect } from '@/lib/marking'
import { useStore } from '@/lib/store'

export function ExamsPage() {
  const { state, me } = useStore()
  const mine = state.attempts.filter((a) => a.profileId === me?.id && a.kind === 'exam').reverse()
  return (
    <>
      <PageTitle emoji="⏱️" title="Mock exams" sub="Answer every question, then see what you got right and learn from your mistakes." />
      <Card className="mb-4 border-primary"><CardContent className="flex flex-wrap items-center justify-between gap-3 pt-5">
        <div><div className="text-lg font-black">🧭 {BASELINE.title}</div><p className="text-muted-foreground">{BASELINE.description}</p></div>
        <Button asChild><Link to={`/exams/${BASELINE.id}`}>Find out</Link></Button>
      </CardContent></Card>
      <div className="grid gap-4 md:grid-cols-2">
        {EXAMS.map((e) => (
          <Card key={e.id}><CardHeader><CardTitle>{e.title}</CardTitle></CardHeader><CardContent className="space-y-3">
            <p className="text-muted-foreground">{e.description}</p>
            <div className="flex items-center justify-between"><div className="flex gap-1"><Badge variant="muted">{e.questionIds.length} questions</Badge><Badge variant="yellow"><Clock className="mr-1 h-3 w-3" />{e.minutes} min</Badge></div>
              <Button asChild><Link to={`/exams/${e.id}`}>Start exam</Link></Button></div>
          </CardContent></Card>
        ))}
      </div>
      <h2 className="mb-3 mt-8 text-2xl font-black">My past exams</h2>
      {mine.length === 0 ? <p className="text-muted-foreground">Nothing yet.</p> : (
        <div className="grid gap-3 sm:grid-cols-2">
          {mine.map((a) => {
            const sc = a.questionIds.filter((id) => { const q = questionById(id); return q && isCorrect(q, a.answers[id]) }).length
            return <Link key={a.id} to={`/exams/review/${a.id}`}><Card className="hover:border-primary"><CardContent className="flex items-center justify-between pt-5">
              <div><div className="font-extrabold">{a.title}</div><div className="text-sm text-muted-foreground">{new Date(a.finishedAt).toLocaleString('en-GB')}</div></div>
              <Badge variant="success">{sc} / {a.questionIds.length}</Badge></CardContent></Card></Link>
          })}
        </div>
      )}
    </>
  )
}

export function ExamRun() {
  const { examId } = useParams()
  const exam = examById(examId ?? '')
  const { addAttempt } = useStore()
  const nav = useNavigate()
  const qs = (exam?.questionIds ?? []).map(questionById).filter(Boolean) as Question[]
  const [begun, setBegun] = useState(false)
  const [idx, setIdx] = useState(0)
  const [answers, setAnswers] = useState<Record<string, string>>({})
  const [left, setLeft] = useState((exam?.minutes ?? 0) * 60)
  const startedAt = useRef(0)
  const answersRef = useRef(answers)
  const done = useRef(false)
  const [sheet, setSheet] = useState(false)
  const [flags, setFlags] = useState<string[]>([])
  const times = useRef<Record<string, number>>({})
  const shownAt = useRef(0)
  const currentId = qs[idx]?.id
  /** add the time spent on the question now on screen */
  const clockQuestion = () => {
    const now = Date.now()
    if (currentId && shownAt.current) times.current[currentId] = (times.current[currentId] ?? 0) + (now - shownAt.current) / 1000
    shownAt.current = now
  }
  const go = (i: number) => { clockQuestion(); setIdx(i) }
  const toggleFlag = (id: string) => setFlags((f) => (f.includes(id) ? f.filter((x) => x !== id) : [...f, id]))

  const finish = () => {
    if (!exam || done.current) return
    done.current = true
    clockQuestion()
    const id = addAttempt({ kind: 'exam', refId: exam.id, title: exam.title, startedAt: new Date(startedAt.current).toISOString(), finishedAt: new Date().toISOString(), seconds: Math.round((Date.now() - startedAt.current) / 1000), answers: answersRef.current, questionIds: qs.map((q) => q.id), times: Object.fromEntries(Object.entries(times.current).map(([k, v]) => [k, Math.round(v)])), sheet: sheet || undefined })
    nav(`/exams/review/${id}`, { replace: true })
  }
  const finishRef = useRef(finish)
  useEffect(() => { answersRef.current = answers; finishRef.current = finish })

  useEffect(() => {
    if (!begun) return
    const t = setInterval(() => setLeft((l) => { if (l <= 1) { clearInterval(t); setTimeout(() => finishRef.current(), 0); return 0 } return l - 1 }), 1000)
    return () => clearInterval(t)
  }, [begun])

  if (!exam) return <p>Exam not found.</p>
  if (!begun) {
    return (
      <Card className="mx-auto max-w-xl"><CardHeader><CardTitle className="text-2xl">{exam.title}</CardTitle></CardHeader><CardContent className="space-y-3">
        <p>{exam.description}</p>
        <ul className="list-disc pl-5"><li>{qs.length} questions in {exam.minutes} minutes</li><li>You can move back and forward and change answers</li><li>Stuck? Press "Come back to this" and move on</li><li>When time is up, your exam is handed in automatically</li><li>At the end you see every answer with explanations</li></ul>
        <fieldset className="space-y-2"><legend className="mb-1 font-extrabold">How do you want to answer?</legend>
          {[[false, '🖱️ On the question', 'Tap the answer under each question.'], [true, '📝 On a separate answer sheet', 'Like many real 11+ tests: read the question in the booklet, then shade your answer on the answer sheet. Only the sheet is marked.']].map(([v, label, text]) => (
            <label key={String(v)} className={`flex cursor-pointer gap-3 rounded-xl border-2 p-3 ${sheet === v ? 'border-primary bg-primary/10' : 'border-border'}`}>
              <input type="radio" name="mode" className="mt-1.5" checked={sheet === v} onChange={() => setSheet(v as boolean)} />
              <span><b>{label}</b><span className="block text-sm text-muted-foreground">{text}</span></span>
            </label>
          ))}
        </fieldset>
        <Button size="lg" onClick={() => { startedAt.current = shownAt.current = Date.now(); setBegun(true) }}>I'm ready, start!</Button>
      </CardContent></Card>
    )
  }
  const q = qs[idx]
  const answered = qs.filter((x) => answers[x.id]).length
  const mm = String(Math.floor(left / 60)).padStart(2, '0'), ss = String(left % 60).padStart(2, '0')

  return (
    <div className={`mx-auto space-y-4 ${sheet ? 'max-w-6xl' : 'max-w-3xl'}`}>
      <div className="flex items-center gap-4">
        <div className="flex-1"><div className="mb-1 text-sm font-bold">Question {idx + 1} of {qs.length} · {answered} answered</div><Progress value={((idx + 1) / qs.length) * 100} /></div>
        <Badge variant={left < 60 ? 'danger' : 'yellow'} className="px-4 py-2 text-lg"><Clock className="mr-1 h-4 w-4" />{mm}:{ss}</Badge>
      </div>
      <div className={sheet ? 'grid items-start gap-4 lg:grid-cols-[1fr_22rem]' : ''}>
        <Card><CardContent className="pt-5">{sheet
          ? <BookletQuestion key={q.id} q={q} number={idx + 1} />
          : <QuestionCard key={q.id} q={q} number={idx + 1} value={answers[q.id] ?? ''} onChange={(v) => setAnswers((a) => ({ ...a, [q.id]: v }))} />}</CardContent></Card>
        {sheet && <AnswerSheet qs={qs} answers={answers} flags={flags} onChange={(id, v) => setAnswers((a) => ({ ...a, [id]: v }))} onGo={go} />}
      </div>
      <div className="flex flex-wrap items-center gap-2">
        <Button variant="outline" disabled={idx === 0} onClick={() => go(idx - 1)}>Back</Button>
        <Button variant="outline" disabled={idx === qs.length - 1} onClick={() => go(idx + 1)}>Next</Button>
        <Button variant={flags.includes(q.id) ? 'secondary' : 'outline'} aria-pressed={flags.includes(q.id)} onClick={() => toggleFlag(q.id)}><Flag className="h-4 w-4" />{flags.includes(q.id) ? 'Marked to come back to' : 'Come back to this'}</Button>
        <div className="ml-auto"><Button variant="success" onClick={() => { const f = flags.length ? ` You marked ${flags.length} to come back to.` : ''; if ((answered === qs.length && !f) || confirm(`You have answered ${answered} of ${qs.length}.${f} Hand in now?`)) finish() }}>Hand in exam</Button></div>
      </div>
      <div className="flex flex-wrap gap-1.5">
        {qs.map((x, i) => (
          <button key={x.id} onClick={() => go(i)} aria-label={`Go to question ${i + 1}${flags.includes(x.id) ? ', marked to come back to' : ''}`}
            className={`h-8 w-8 cursor-pointer rounded-lg border-2 text-xs font-bold ${flags.includes(x.id) ? 'ring-2 ring-[#ffd166] ring-offset-1' : ''} ${i === idx ? 'border-primary bg-primary text-primary-foreground' : answers[x.id] ? 'border-primary/40 bg-primary/10' : 'border-border bg-background'}`}>{i + 1}</button>
        ))}
      </div>
    </div>
  )
}

export function ExamReview() {
  const { attemptId } = useParams()
  const { state } = useStore()
  const a = state.attempts.find((x) => x.id === attemptId)
  if (!a) return <p>Result not found. <Link className="text-primary underline" to="/exams">Back</Link></p>
  const qs = a.questionIds.map(questionById).filter(Boolean) as Question[]
  const results = qs.map((q) => ({ q, ok: isCorrect(q, a.answers[q.id]) }))
  const score = results.filter((r) => r.ok).length
  const pct = Math.round((score / qs.length) * 100)
  const wrongTopics = [...new Set(results.filter((r) => !r.ok).map((r) => r.q.topicId))]
  const bySubject = SUBJECTS.map((s) => {
    const rs = results.filter((r) => r.q.subject === s.id)
    return { s, total: rs.length, score: rs.filter((r) => r.ok).length }
  }).filter((x) => x.total > 0)
  const weakest = [...bySubject].sort((x, y) => x.score / x.total - y.score / y.total)[0]
  const exam = examById(a.refId)
  const perQuestion = exam ? Math.round((exam.minutes * 60) / qs.length) : 0
  const slow = a.times && perQuestion
    ? results.map((r, i) => ({ ...r, n: i + 1, t: a.times![r.q.id] ?? 0 })).filter((r) => r.t > perQuestion * 1.5).sort((x, y) => y.t - x.t).slice(0, 5)
    : []
  const fmt = (t: number) => (t < 60 ? `${t} s` : `${Math.floor(t / 60)} min ${t % 60} s`)

  return (
    <>
      <PageTitle emoji={pct >= 80 ? '🏆' : pct >= 50 ? '👍' : '💪'} title={a.title} sub={`You scored ${score} out of ${qs.length} (${pct}%)`} />
      <Card className="mb-6"><CardContent className="space-y-3 pt-5">
        <Progress value={pct} />
        {wrongTopics.length > 0 ? (
          <div><p className="mb-2 font-extrabold">Topics to revise:</p>
            <div className="flex flex-wrap gap-2">{wrongTopics.map((id) => <Button key={id} asChild size="sm" variant="secondary"><Link to={`/learn/${id}`}>{topicById(id)?.name}</Link></Button>)}</div></div>
        ) : <p className="font-extrabold text-success">Perfect score! Amazing work! 🌟</p>}
        <p className="text-sm text-muted-foreground">Time taken: {Math.floor(a.seconds / 60)} min {a.seconds % 60} s{a.sheet ? ' · answered on an answer sheet' : ''}</p>
      </CardContent></Card>
      {a.refId === BASELINE.id && (
        <Card className="mb-6 border-primary"><CardContent className="space-y-3 pt-5">
          <h2 className="text-xl font-black">🧭 {weakest.score === weakest.total ? 'You got everything right!' : `Start with ${weakest.s.name}`}</h2>
          <p>This is only a first look, with a few questions from each subject. My progress gets more accurate every time you practise.</p>
          <div className="flex flex-wrap gap-2"><Button asChild><Link to="/progress">See my progress</Link></Button><Button asChild variant="outline"><Link to="/plan">Make my plan</Link></Button></div>
        </CardContent></Card>
      )}
      <div className="mb-6 grid gap-4 md:grid-cols-2">
        <Card><CardHeader><CardTitle>Score by subject</CardTitle></CardHeader><CardContent className="space-y-3">
          {bySubject.map(({ s, score: sc, total }) => (
            <div key={s.id}><div className="mb-1 flex justify-between text-sm font-bold"><span>{s.emoji} {s.name}</span><span>{sc} / {total}</span></div><Progress value={(sc / total) * 100} /></div>
          ))}
        </CardContent></Card>
        {a.times && perQuestion > 0 && (
          <Card><CardHeader><CardTitle>My pace</CardTitle></CardHeader><CardContent className="space-y-2">
            <p>This paper gives you about <b>{fmt(perQuestion)}</b> for each question.</p>
            {slow.length === 0 ? <p>No question held you up for long.</p> : (<>
              <p>These took the longest. Next time, mark a question like this, move on and come back to it.</p>
              <ul className="space-y-1">{slow.map((r) => <li key={r.q.id}><a className="font-bold text-primary underline" href={`#q-${r.n}`}>Question {r.n}</a>: {fmt(r.t)} {r.ok ? '(correct)' : '(not correct)'}</li>)}</ul>
            </>)}
          </CardContent></Card>
        )}
      </div>
      <div className="space-y-5">
        {results.map(({ q, ok }, i) => (
          <Card key={q.id} id={`q-${i + 1}`} className={ok ? 'border-success/50' : 'border-danger/50'}><CardContent className="space-y-3 pt-5">
            <div className="flex items-center gap-2"><Badge variant={ok ? 'success' : 'danger'}>{ok ? 'Correct' : a.answers[q.id] ? 'Not quite' : 'Not answered'}</Badge><Badge variant="muted">{topicById(q.topicId)?.name}</Badge></div>
            <QuestionCard q={q} number={i + 1} value={a.answers[q.id] ?? ''} review />
            {!ok && (
              <div className="rounded-xl bg-secondary/30 p-4">
                <p className="font-extrabold">Correct answer: {correctAnswerText(q)}</p>
                <p className="mt-1">{q.explanation}</p>
                <Button asChild size="sm" className="mt-3"><Link to={`/learn/${q.topicId}`}>Revise the theory: {topicById(q.topicId)?.name}</Link></Button>
              </div>
            )}
          </CardContent></Card>
        ))}
      </div>
      <div className="mt-6"><Button asChild variant="outline"><Link to="/exams">Back to exams</Link></Button></div>
    </>
  )
}
