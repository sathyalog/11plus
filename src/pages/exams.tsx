import { Clock } from 'lucide-react'
import { useEffect, useRef, useState } from 'react'
import { Link, useNavigate, useParams } from 'react-router-dom'
import { PageTitle } from '@/components/layout'
import { QuestionCard } from '@/components/question-card'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Progress } from '@/components/ui/progress'
import { EXAMS, examById, questionById } from '@/data/questions'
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

  const finish = () => {
    if (!exam || done.current) return
    done.current = true
    const id = addAttempt({ kind: 'exam', refId: exam.id, title: exam.title, startedAt: new Date(startedAt.current).toISOString(), finishedAt: new Date().toISOString(), seconds: Math.round((Date.now() - startedAt.current) / 1000), answers: answersRef.current, questionIds: qs.map((q) => q.id) })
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
        <ul className="list-disc pl-5"><li>{qs.length} questions in {exam.minutes} minutes</li><li>You can move back and forward and change answers</li><li>When time is up, your exam is handed in automatically</li><li>At the end you see every answer with explanations</li></ul>
        <Button size="lg" onClick={() => { startedAt.current = Date.now(); setBegun(true) }}>I'm ready, start!</Button>
      </CardContent></Card>
    )
  }
  const q = qs[idx]
  const answered = qs.filter((x) => answers[x.id]).length
  const mm = String(Math.floor(left / 60)).padStart(2, '0'), ss = String(left % 60).padStart(2, '0')

  return (
    <div className="mx-auto max-w-3xl space-y-4">
      <div className="flex items-center gap-4">
        <div className="flex-1"><div className="mb-1 text-sm font-bold">Question {idx + 1} of {qs.length} · {answered} answered</div><Progress value={((idx + 1) / qs.length) * 100} /></div>
        <Badge variant={left < 60 ? 'danger' : 'yellow'} className="px-4 py-2 text-lg"><Clock className="mr-1 h-4 w-4" />{mm}:{ss}</Badge>
      </div>
      <Card><CardContent className="pt-5"><QuestionCard key={q.id} q={q} number={idx + 1} value={answers[q.id] ?? ''} onChange={(v) => setAnswers((a) => ({ ...a, [q.id]: v }))} /></CardContent></Card>
      <div className="flex flex-wrap items-center gap-2">
        <Button variant="outline" disabled={idx === 0} onClick={() => setIdx(idx - 1)}>Back</Button>
        <Button variant="outline" disabled={idx === qs.length - 1} onClick={() => setIdx(idx + 1)}>Next</Button>
        <div className="ml-auto"><Button variant="success" onClick={() => { if (answered === qs.length || confirm(`You have answered ${answered} of ${qs.length}. Hand in now?`)) finish() }}>Hand in exam</Button></div>
      </div>
      <div className="flex flex-wrap gap-1.5">
        {qs.map((x, i) => (
          <button key={x.id} onClick={() => setIdx(i)} aria-label={`Go to question ${i + 1}`}
            className={`h-8 w-8 cursor-pointer rounded-lg border-2 text-xs font-bold ${i === idx ? 'border-primary bg-primary text-primary-foreground' : answers[x.id] ? 'border-primary/40 bg-primary/10' : 'border-border bg-background'}`}>{i + 1}</button>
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

  return (
    <>
      <PageTitle emoji={pct >= 80 ? '🏆' : pct >= 50 ? '👍' : '💪'} title={a.title} sub={`You scored ${score} out of ${qs.length} (${pct}%)`} />
      <Card className="mb-6"><CardContent className="space-y-3 pt-5">
        <Progress value={pct} />
        {wrongTopics.length > 0 ? (
          <div><p className="mb-2 font-extrabold">Topics to revise:</p>
            <div className="flex flex-wrap gap-2">{wrongTopics.map((id) => <Button key={id} asChild size="sm" variant="secondary"><Link to={`/learn/${id}`}>{topicById(id)?.name}</Link></Button>)}</div></div>
        ) : <p className="font-extrabold text-success">Perfect score! Amazing work! 🌟</p>}
        <p className="text-sm text-muted-foreground">Time taken: {Math.floor(a.seconds / 60)} min {a.seconds % 60} s</p>
      </CardContent></Card>
      <div className="space-y-5">
        {results.map(({ q, ok }, i) => (
          <Card key={q.id} className={ok ? 'border-success/50' : 'border-danger/50'}><CardContent className="space-y-3 pt-5">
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
