import { Lightbulb } from 'lucide-react'
import { Link, useParams } from 'react-router-dom'
import { PageTitle } from '@/components/layout'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { questionsForTopic } from '@/data/questions'
import { SUBJECTS, subjectById } from '@/data/subjects'
import { chaptersOf, topicById, topicsBySubject } from '@/data/topics'
import { ALL_COUNTIES, subjectsFor } from '@/lib/plan'
import { useStore } from '@/lib/store'

export function LearnPage() {
  const { me } = useStore()
  const mine = subjectsFor(me?.countyId ?? ALL_COUNTIES)
  return (
    <>
      <PageTitle emoji="📖" title="Learn the theory" sub="Short lessons with worked examples. Read, then go and practise." />
      <div className="space-y-8">
        {SUBJECTS.map((s) => (
          <section key={s.id}>
            <h2 className="mb-3 flex items-center gap-2 text-2xl font-black">{s.emoji} {s.name} {mine.includes(s.id) && <Badge variant="yellow">in my exam</Badge>}</h2>
            {chaptersOf(topicsBySubject(s.id)).map((ch) => (
              <div key={ch.chapter ?? 'all'} className="mb-5">
                {ch.chapter && <h3 className="mb-2 text-lg font-extrabold text-secondary">{ch.chapter} <span className="text-sm font-semibold text-muted-foreground">· {ch.topics.length} topics</span></h3>}
                <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
                  {ch.topics.map((t) => (
                    <Link key={t.id} to={`/learn/${t.id}`}><Card className="h-full transition hover:-translate-y-0.5 hover:border-primary">
                      <CardHeader><CardTitle>{t.name}</CardTitle></CardHeader>
                      <CardContent><p className="mb-2 text-sm text-muted-foreground">{t.blurb}</p>
                        <div className="flex gap-1"><Badge variant="muted">{t.year}</Badge>{!t.inSyllabus && <Badge variant="pink">extra</Badge>}<Badge variant="default">{questionsForTopic(t.id).length} questions</Badge></div></CardContent>
                    </Card></Link>
                  ))}
                </div>
              </div>
            ))}
          </section>
        ))}
      </div>
    </>
  )
}

export function TopicPage() {
  const { topicId } = useParams()
  const t = topicById(topicId ?? '')
  if (!t) return <p>Topic not found. <Link to="/learn" className="text-primary underline">Back</Link></p>
  const s = subjectById(t.subject)
  const n = questionsForTopic(t.id).length
  return (
    <>
      <Link to="/learn" className="text-sm font-bold text-primary">← All topics</Link>
      <PageTitle emoji={s.emoji} title={t.name} sub={`${s.name}${t.chapter ? ` · ${t.chapter}` : ''} · ${t.year}`} />
      <div className="grid gap-4 lg:grid-cols-3">
        <div className="space-y-4 lg:col-span-2">
          <Card><CardContent className="pt-5 text-lg">{t.theory.intro}</CardContent></Card>
          <Card><CardHeader><CardTitle>Key ideas</CardTitle></CardHeader><CardContent>
            <ol className="list-decimal space-y-2 pl-5 text-base">{t.theory.points.map((p) => <li key={p}>{p}</li>)}</ol></CardContent></Card>
          <Card><CardHeader><CardTitle>Worked examples</CardTitle></CardHeader><CardContent className="space-y-3">
            {t.theory.examples.map((e) => (
              <div key={e.q} className="rounded-xl bg-muted p-3"><div className="font-extrabold">{e.q}</div><div>{e.a}</div></div>
            ))}</CardContent></Card>
        </div>
        <div className="space-y-4">
          <Card className="border-secondary bg-secondary/20"><CardHeader><CardTitle><Lightbulb className="mr-1 inline h-5 w-5" />Top tips</CardTitle></CardHeader>
            <CardContent><ul className="list-disc space-y-1 pl-5">{t.theory.tips.map((x) => <li key={x}>{x}</li>)}</ul></CardContent></Card>
          <Card><CardContent className="space-y-3 pt-5">
            <p className="font-bold">Ready to try it?</p>
            {n > 0 ? <Button asChild size="lg" className="w-full"><Link to={`/practice/${t.id}`}>Practise ({n} questions)</Link></Button>
              : <p className="text-sm text-muted-foreground">Practice questions for this topic are coming soon.</p>}
          </CardContent></Card>
        </div>
      </div>
    </>
  )
}
