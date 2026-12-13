import { PageTitle } from '@/components/layout'
import { Badge } from '@/components/ui/badge'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { GLOSSARY } from '@/data/counties'
import { SUBJECTS } from '@/data/subjects'
import { topicsBySubject } from '@/data/topics'

const SUBJECT_INFO: Record<string, string> = {
  maths: 'Number, fractions, measures and problem solving from the Key Stage 2 curriculum. Fast mental arithmetic and times tables help a lot.',
  english: 'Comprehension, grammar, punctuation, spelling and sometimes creative writing. Counties like Essex and Sutton lean on English.',
  vr: 'Thinking with words: odd one out, opposites, codes, compound words, anagrams. Big in Buckinghamshire, Kent and GL tests.',
  nvr: 'Thinking with shapes and pictures: codes, matrices, analogies, series, rotations. Needs no reading, only careful looking.',
}

export default function AboutPage() {
  return (
    <>
      <PageTitle emoji="🎯" title="All about the 11+" sub="Everything you need to know before you start practising." />
      <div className="grid gap-4 md:grid-cols-2">
        <Card><CardHeader><CardTitle>What is the 11+?</CardTitle></CardHeader><CardContent className="space-y-2">
          <p>The 11+ is an entrance test taken in Year 6 (usually in September) to win a place at a selective grammar school in England. Different areas choose different subjects and different test companies.</p>
          <p>Your score is compared with every other child that year, so the best plan is steady practice over many months, not last-minute cramming.</p>
        </CardContent></Card>
        <Card><CardHeader><CardTitle>Timeline</CardTitle></CardHeader><CardContent>
          <ol className="space-y-2">
            {[['Year 4', 'Build strong foundations in maths, reading and vocabulary'], ['Year 5', 'Learn every question type and start timed practice'], ['Summer before Year 6', 'Register for the test with the council or school'], ['September, Year 6', 'Sit the test (some counties have a second stage)'], ['October to March', 'Results, then school applications and offers']].map(([a, b]) => (
              <li key={a} className="flex gap-3"><Badge variant="yellow" className="h-fit shrink-0">{a}</Badge><span>{b}</span></li>
            ))}
          </ol>
        </CardContent></Card>
      </div>
      <h2 className="mb-3 mt-8 text-2xl font-black">The four subjects</h2>
      <div className="grid gap-4 sm:grid-cols-2">
        {SUBJECTS.map((s) => (
          <Card key={s.id}><CardHeader><CardTitle>{s.emoji} {s.name}</CardTitle></CardHeader><CardContent>
            <p className="mb-2">{SUBJECT_INFO[s.id]}</p>
            <div className="flex flex-wrap gap-1">{topicsBySubject(s.id).map((t) => <Badge key={t.id} variant={t.inSyllabus ? 'default' : 'muted'}>{t.name.split('(')[0].trim()}</Badge>)}</div>
          </CardContent></Card>
        ))}
      </div>
      <h2 className="mb-3 mt-8 text-2xl font-black">Test makers</h2>
      <Card><CardContent className="space-y-3 pt-5">
        {GLOSSARY.map((g) => <div key={g.term}><span className="font-extrabold text-primary">{g.term}: </span>{g.text}</div>)}
        <p className="text-sm text-muted-foreground">Formats change from year to year. Always confirm dates, subjects and the application process on the school and council websites.</p>
      </CardContent></Card>
    </>
  )
}
