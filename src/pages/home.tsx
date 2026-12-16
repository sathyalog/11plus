import { ArrowRight } from 'lucide-react'
import { Link } from 'react-router-dom'
import { WeeklyGoal } from '@/components/weekly-goal'
import { PageTitle } from '@/components/layout'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Progress } from '@/components/ui/progress'
import { countyById } from '@/data/counties'
import { QUESTIONS, questionById } from '@/data/questions'
import { SUBJECTS, subjectById } from '@/data/subjects'
import { ALL_COUNTIES, subjectsFor } from '@/lib/plan'
import { isCorrect } from '@/lib/marking'
import { useStore } from '@/lib/store'

export default function HomePage() {
  const { me, state } = useStore()
  if (!me) return null
  const county = countyById(me.countyId)
  const mine = state.attempts.filter((a) => a.profileId === me.id)
  const plan = state.plans[me.id]
  const planDone = plan ? Math.round((plan.done.length / Math.max(1, plan.weeks.reduce((n, w) => n + w.items.length, 0))) * 100) : 0
  const focus = subjectsFor(me.countyId ?? ALL_COUNTIES)
  const exams = mine.filter((a) => a.kind === 'exam').slice(-4).reverse()

  const score = (a: (typeof mine)[number]) => a.questionIds.filter((id) => { const q = questionById(id); return q && isCorrect(q, a.answers[id]) }).length

  return (
    <>
      <PageTitle emoji={me.avatar} title={`Welcome back, ${me.name}!`} sub={county ? `Working towards: ${county.name}` : me.countyId === ALL_COUNTIES ? 'Working towards: all counties' : 'Pick a county to get started'} />
      <div className="grid gap-4 md:grid-cols-3">
        <Card className="border-[#5b6bf0] bg-gradient-to-br from-[#3a2c8f] to-[#1f5fbf] shadow-[0_0_40px_#4cc9f030] md:col-span-2"><CardContent className="flex items-center gap-5 pt-5">
          <div className="hidden text-7xl drop-shadow-[0_0_18px_#ffd16688] sm:block">🪐</div>
          <div className="flex-1 space-y-3"><h2 className="text-2xl font-black">Today's mission</h2>
          {plan ? (<><Progress value={planDone} /><p>Your mission plan is {planDone}% complete.</p><Button asChild><Link to="/plan">Launch mission plan <ArrowRight className="h-4 w-4" /></Link></Button></>)
            : (<><p>No mission plan yet. Build one in a minute!</p><Button asChild><Link to="/plan">Create my plan</Link></Button></>)}</div>
        </CardContent></Card>
        <Card><CardHeader><CardTitle>My exam subjects</CardTitle></CardHeader><CardContent className="flex flex-wrap gap-1">
          {focus.map((s) => <Badge key={s} variant="yellow">{subjectById(s).emoji} {subjectById(s).short}</Badge>)}
          <Link to="/counties" className="mt-2 block w-full text-sm font-bold text-primary">Change county</Link>
        </CardContent></Card>
      </div>
      {!mine.some((a) => a.refId === 'baseline') && (
        <Card className="mt-4 border-primary"><CardContent className="flex flex-wrap items-center justify-between gap-3 pt-5">
          <div><div className="text-lg font-black">🧭 Where am I now?</div><p className="text-muted-foreground">Take a 30-minute test across all four subjects to see where to start.</p></div>
          <Button asChild><Link to="/exams/baseline">Find out</Link></Button>
        </CardContent></Card>
      )}
      <WeeklyGoal />
      <h2 className="mb-3 mt-8 text-2xl font-black">Explore the planets</h2>
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {SUBJECTS.map((s) => (
          <Link key={s.id} to="/learn"><Card className="h-full text-center transition hover:-translate-y-0.5 hover:border-primary"><CardContent className="pt-5">
            <div className={`mx-auto mb-3 flex h-20 w-20 items-center justify-center rounded-full text-4xl ${s.color}`}>{s.emoji}</div>
            <div className="font-extrabold">{s.name}</div>
            <div className="text-sm text-muted-foreground">{QUESTIONS.filter((q) => q.subject === s.id).length} questions</div>
          </CardContent></Card></Link>
        ))}
      </div>
      <h2 className="mb-3 mt-8 text-2xl font-black">Recent exams</h2>
      {exams.length === 0 ? <p className="text-muted-foreground">No exams yet. Try one from the Exams page!</p> : (
        <div className="grid gap-3 sm:grid-cols-2">
          {exams.map((a) => (
            <Link key={a.id} to={`/exams/review/${a.id}`}><Card className="hover:border-primary"><CardContent className="flex items-center justify-between pt-5">
              <div><div className="font-extrabold">{a.title}</div><div className="text-sm text-muted-foreground">{new Date(a.finishedAt).toLocaleDateString('en-GB')}</div></div>
              <Badge variant="success">{score(a)} / {a.questionIds.length}</Badge>
            </CardContent></Card></Link>
          ))}
        </div>
      )}
    </>
  )
}
