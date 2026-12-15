import { Printer } from 'lucide-react'
import { useState } from 'react'
import { Link, useNavigate, useParams } from 'react-router-dom'
import { PageTitle } from '@/components/layout'
import { QuestionCard } from '@/components/question-card'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { questionsForTopic } from '@/data/questions'
import { SUBJECTS } from '@/data/subjects'
import { chaptersOf, topicById, topicsBySubject } from '@/data/topics'
import { isCorrect, correctAnswerText } from '@/lib/marking'
import { useStore } from '@/lib/store'

export function PracticePage() {
  const { state, me } = useStore()
  const done = new Set(state.attempts.filter((a) => a.profileId === me?.id && a.kind === 'practice').map((a) => a.refId))
  return (
    <>
      <PageTitle emoji="✏️" title="Practice" sub="Answer questions at your own pace. A parent checks them using the answer key." />
      <div className="space-y-8">
        {SUBJECTS.map((s) => (
          <section key={s.id}>
            <h2 className="mb-3 text-2xl font-black">{s.emoji} {s.name}</h2>
            {chaptersOf(topicsBySubject(s.id)).map((ch) => (
              <div key={ch.chapter ?? 'all'} className="mb-5">
                {ch.chapter && <h3 className="mb-2 text-lg font-extrabold text-secondary">{ch.chapter}</h3>}
                <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
                  {ch.topics.map((t) => {
                    const n = questionsForTopic(t.id).length
                    return (
                      <Card key={t.id} className={n === 0 ? 'opacity-60' : ''}><CardHeader><CardTitle>{t.name}</CardTitle></CardHeader><CardContent className="flex items-center justify-between gap-2">
                        <div className="flex gap-1"><Badge variant="muted">{n} questions</Badge>{done.has(t.id) && <Badge variant="success">done</Badge>}</div>
                        {n > 0 ? <Button asChild size="sm"><Link to={`/practice/${t.id}`}>Start</Link></Button> : <span className="text-sm text-muted-foreground">coming soon</span>}
                      </CardContent></Card>
                    )
                  })}
                </div>
              </div>
            ))}
          </section>
        ))}
      </div>
    </>
  )
}

export function PracticeRun() {
  const { topicId } = useParams()
  const t = topicById(topicId ?? '')
  const qs = questionsForTopic(topicId ?? '')
  const { addAttempt } = useStore()
  const nav = useNavigate()
  const [answers, setAnswers] = useState<Record<string, string>>({})
  const [started] = useState(() => Date.now())
  const [saved, setSaved] = useState(false)
  const [checked, setChecked] = useState<Set<string>>(new Set())
  if (!t) return <p>Topic not found.</p>

  function submit() {
    addAttempt({ kind: 'practice', refId: t!.id, title: `Practice: ${t!.name}`, startedAt: new Date(started).toISOString(), finishedAt: new Date().toISOString(), seconds: Math.round((Date.now() - started) / 1000), answers, questionIds: qs.map((q) => q.id) })
    setSaved(true)
  }
  const answered = qs.filter((q) => answers[q.id]).length
  const check = (id: string) => setChecked((c) => new Set(c).add(id))
  const markedRight = qs.filter((q) => checked.has(q.id) && isCorrect(q, answers[q.id])).length
  /** multiple choice is marked the moment a child picks an answer, and then it is locked */
  const pickAnswer = (q: (typeof qs)[number], v: string) => {
    setAnswers((a) => ({ ...a, [q.id]: v }))
    if (q.type === 'mcq') check(q.id)
  }

  return (
    <>
      <Link to="/practice" className="no-print text-sm font-bold text-primary">← All practice</Link>
      <PageTitle emoji="✏️" title={t.name} sub="Practice" />
      <div className="no-print mb-4 flex flex-wrap gap-3">
        <Button asChild variant="outline"><Link to={`/learn/${t.id}`}>Need the theory?</Link></Button>
        <Button variant="outline" onClick={() => window.print()}><Printer className="h-4 w-4" /> Print worksheet</Button>
      </div>
      <div className="space-y-5">
        {checked.size > 0 && <p className="no-print rounded-xl bg-primary/10 p-3 text-center font-extrabold">Score so far: {markedRight} right out of {checked.size} checked</p>}
        {qs.map((q, i) => {
          const isChecked = checked.has(q.id)
          const ok = isChecked && isCorrect(q, answers[q.id])
          return (
            <Card key={q.id}><CardContent className="space-y-3 pt-5">
              <QuestionCard q={q} number={i + 1} value={answers[q.id] ?? ''} review={isChecked} onChange={saved || isChecked ? undefined : (v) => pickAnswer(q, v)} />
              {q.type === 'text' && !isChecked && !saved && <Button size="sm" onClick={() => check(q.id)} disabled={!answers[q.id]?.trim()}>Check my answer</Button>}
              {isChecked && (
                <div className={`rounded-xl border-2 p-3 ${ok ? 'border-success bg-success/10' : 'border-danger bg-danger/10'}`}>
                  <p className="font-extrabold">{ok ? '✅ Correct! Well done!' : '❌ Not quite.'}{!ok && <span> The right answer is: {correctAnswerText(q)}</span>}</p>
                  <p className="mt-1 text-sm"><b>Why:</b> {q.explanation}</p>
                </div>
              )}
            </CardContent></Card>
          )
        })}
      </div>
      <div className="no-print mt-6">
        {saved ? (
          <Card className="border-success bg-success/10"><CardContent className="space-y-3 pt-5">
            <p className="text-lg font-extrabold">Brilliant! Your answers are saved. 🎉</p>
            <p>Ask a parent to check them with the answer key in the Parents area. Want to be marked straight away? Try a mock exam.</p>
            <div className="flex gap-3"><Button asChild><Link to="/exams">Take an exam</Link></Button><Button variant="outline" onClick={() => nav('/practice')}>More practice</Button></div>
          </CardContent></Card>
        ) : (
          <Button size="lg" onClick={submit} disabled={answered === 0}>Save my answers ({answered}/{qs.length})</Button>
        )}
      </div>
    </>
  )
}
