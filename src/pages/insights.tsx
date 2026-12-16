import { Link } from 'react-router-dom'
import { PageTitle } from '@/components/layout'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Card, CardContent } from '@/components/ui/card'
import { SUBJECTS } from '@/data/subjects'
import { topicById, topicsBySubject } from '@/data/topics'
import { CLEAR_AFTER, mistakesFor, MIN_ANSWERS, topicScores, type Light } from '@/lib/insights'
import { useStore } from '@/lib/store'

export function MistakesPage() {
  const { state, me } = useStore()
  if (!me) return null
  const open = mistakesFor(state.attempts, me.id)
  const byTopic = new Map<string, number>()
  for (const m of open) byTopic.set(m.q.topicId, (byTopic.get(m.q.topicId) ?? 0) + 1)
  return (
    <>
      <PageTitle emoji="🎯" title="My mistakes" sub={`Questions you got wrong come here. Get one right ${CLEAR_AFTER} times in a row and it disappears.`} />
      {open.length === 0 ? (
        <Card><CardContent className="space-y-3 pt-5">
          <p className="text-lg font-bold">Nothing to fix right now. 🎉</p>
          <p className="text-muted-foreground">When you get a question wrong in practice (and press Save my answers) or in an exam, it will appear here.</p>
          <Button asChild><Link to="/practice">Go to practice</Link></Button>
        </CardContent></Card>
      ) : (
        <>
          <Button asChild size="lg"><Link to="/mistakes/practise">Fix {Math.min(open.length, 20)} now</Link></Button>
          <h2 className="mb-3 mt-6 text-xl font-black">{open.length} to fix, by topic</h2>
          <div className="space-y-2">
            {[...byTopic].sort((a, b) => b[1] - a[1]).map(([id, n]) => (
              <Card key={id}><CardContent className="flex items-center justify-between gap-2 pt-5">
                <span className="font-bold">{topicById(id)?.name ?? id}</span>
                <div className="flex items-center gap-2"><Badge variant="yellow">{n}</Badge><Button asChild size="sm" variant="outline"><Link to={`/learn/${id}`}>Read the theory</Link></Button></div>
              </CardContent></Card>
            ))}
          </div>
        </>
      )}
    </>
  )
}

const LIGHTS: Record<Light, { dot: string; label: string }> = {
  red: { dot: '🔴', label: 'Needs practice' },
  amber: { dot: '🟠', label: 'Getting there' },
  green: { dot: '🟢', label: 'Strong' },
  none: { dot: '⚪', label: 'Not enough answers yet' },
}

export function ProgressPage() {
  const { state, me } = useStore()
  if (!me) return null
  const scores = topicScores(state.attempts, me.id)
  return (
    <>
      <PageTitle emoji="🚦" title="My progress" sub="How you are doing in each topic, based on your last 20 answers in it." />
      <p className="mb-6 text-sm text-muted-foreground">🟢 80% or more right · 🟠 50–79% · 🔴 under 50% · ⚪ fewer than {MIN_ANSWERS} answers so far</p>
      <div className="space-y-8">
        {SUBJECTS.map((s) => (
          <section key={s.id}>
            <h2 className="mb-3 text-2xl font-black">{s.emoji} {s.name}</h2>
            <div className="grid gap-2 md:grid-cols-2">
              {topicsBySubject(s.id).map((t) => {
                const sc = scores.get(t.id)
                const l = LIGHTS[sc?.light ?? 'none']
                return (
                  <Card key={t.id}><CardContent className="flex items-center gap-3 pt-5">
                    <span className="text-2xl" role="img" aria-label={l.label}>{l.dot}</span>
                    <div className="min-w-0 flex-1">
                      <div className="font-bold">{t.name}</div>
                      <div className="text-sm text-muted-foreground">{sc ? `${sc.right} of ${sc.answered} right${sc.light !== 'none' ? ` (${sc.percent}%) · ${l.label}` : ''}` : 'Not tried yet'}</div>
                    </div>
                    <Button asChild size="sm" variant="outline"><Link to={`/practice/${t.id}?smart=1`}>Practise</Link></Button>
                  </CardContent></Card>
                )
              })}
            </div>
          </section>
        ))}
      </div>
    </>
  )
}
