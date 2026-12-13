import { Check, ExternalLink } from 'lucide-react'
import { useState } from 'react'
import { Link } from 'react-router-dom'
import { PageTitle } from '@/components/layout'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Input, Label } from '@/components/ui/input'
import { Progress } from '@/components/ui/progress'
import { COUNTIES } from '@/data/counties'
import { ALL_COUNTIES, buildPlan, defaultExamDate } from '@/lib/plan'
import { useStore } from '@/lib/store'
import { cn } from '@/lib/utils'

export default function PlanPage() {
  const { me, state, savePlan, toggleDone } = useStore()
  const plan = me ? state.plans[me.id] : undefined
  const [county, setCounty] = useState(me?.countyId ?? ALL_COUNTIES)
  const [date, setDate] = useState(plan?.examDate ?? defaultExamDate(me?.yearGroup ?? 4))
  const [hours, setHours] = useState(plan?.hoursPerWeek ?? 3)
  const [editing, setEditing] = useState(!plan)

  const doneCount = plan?.done.length ?? 0
  const total = plan?.weeks.reduce((n, w) => n + w.items.length, 0) ?? 0
  const route = (t: string, r: string) => (t === 'learn' ? `/learn/${r}` : t === 'practice' ? `/practice/${r}` : `/exams/${r}`)
  const now = Date.now()

  return (
    <>
      <PageTitle emoji="📅" title="Mission plan" sub="A week-by-week plan: learn the theory, practise, then take mock exams." />
      {(editing || !plan) ? (
        <Card className="mb-6"><CardHeader><CardTitle>Plan settings</CardTitle></CardHeader><CardContent className="space-y-4">
          <div className="grid gap-4 sm:grid-cols-3">
            <div><Label>Exam style</Label>
              <select value={county} onChange={(e) => setCounty(e.target.value)} className="h-11 w-full rounded-xl border-2 border-border bg-background px-3">
                <option value={ALL_COUNTIES}>All counties (everything)</option>
                {COUNTIES.map((c) => <option key={c.id} value={c.id}>{c.name}</option>)}</select></div>
            <div><Label>Exam date</Label><Input type="date" value={date} onChange={(e) => setDate(e.target.value)} /></div>
            <div><Label>Hours of study per week</Label><Input type="number" min={1} max={20} value={hours} onChange={(e) => setHours(Number(e.target.value))} /></div>
          </div>
          <Button size="lg" onClick={() => { savePlan(buildPlan(county, date, hours)); setEditing(false) }}>{plan ? 'Rebuild my plan' : 'Create my plan'}</Button>
          {plan && <Button variant="ghost" size="lg" onClick={() => setEditing(false)}>Cancel</Button>}
          {plan && <p className="text-sm text-muted-foreground">Rebuilding starts from today and clears ticks.</p>}
        </CardContent></Card>
      ) : (
        <Card className="mb-6"><CardContent className="flex flex-wrap items-center gap-4 pt-5">
          <div className="min-w-48 flex-1"><div className="mb-1 font-extrabold">{doneCount} of {total} tasks done</div><Progress value={total ? (doneCount / total) * 100 : 0} /></div>
          <Badge variant="yellow">{plan.countyId === ALL_COUNTIES ? 'All counties' : COUNTIES.find((c) => c.id === plan.countyId)?.name}</Badge>
          <Badge variant="muted">Exam: {new Date(plan.examDate).toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric' })}</Badge>
          <Badge variant="muted">{plan.hoursPerWeek} h/week</Badge>
          <Button variant="outline" size="sm" onClick={() => setEditing(true)}>Change plan</Button>
        </CardContent></Card>
      )}
      {plan && !editing && (
        <div className="space-y-4">
          {plan.weeks.map((w) => {
            const current = new Date(w.start).getTime() <= now && now < new Date(w.start).getTime() + 7 * 864e5
            return (
              <Card key={w.week} className={cn(current && 'border-primary ring-2 ring-primary/30')}>
                <CardHeader className="flex-row items-center justify-between">
                  <CardTitle>Week {w.week} <span className="text-sm font-semibold text-muted-foreground">from {new Date(w.start).toLocaleDateString('en-GB', { day: 'numeric', month: 'short' })}</span></CardTitle>
                  <div className="flex gap-1">{current && <Badge variant="success">This week</Badge>}<Badge variant={w.phase === 'Learn' ? 'default' : w.phase === 'Practice' ? 'yellow' : 'pink'}>{w.phase}</Badge></div>
                </CardHeader>
                <CardContent><ul className="space-y-2">
                  {w.items.map((it) => {
                    const done = plan.done.includes(it.id)
                    return (
                      <li key={it.id} className="flex items-center gap-3">
                        <button aria-label={done ? 'Mark not done' : 'Mark done'} onClick={() => toggleDone(it.id)}
                          className={cn('flex h-7 w-7 shrink-0 cursor-pointer items-center justify-center rounded-lg border-2', done ? 'border-success bg-success text-background' : 'border-border bg-background')}>{done && <Check className="h-4 w-4" />}</button>
                        <span className={cn('flex-1 font-semibold', done && 'text-muted-foreground line-through')}>{it.label}</span>
                        <Button asChild size="sm" variant="outline"><Link to={route(it.type, it.refId)}>Open <ExternalLink className="h-3 w-3" /></Link></Button>
                      </li>
                    )
                  })}
                </ul></CardContent>
              </Card>
            )
          })}
        </div>
      )}
    </>
  )
}
