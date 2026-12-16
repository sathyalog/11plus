import { Link } from 'react-router-dom'
import { PageTitle } from '@/components/layout'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'

const FEATURES: { emoji: string; name: string; to: string; when: string; how: string }[] = [
  { emoji: '🧭', name: 'Where am I now?', to: '/exams/baseline', when: 'First, and again every term or so', how: 'A 30-minute test with a bit of all four subjects. It tells you which subject to start with and begins filling in My progress.' },
  { emoji: '📖', name: 'Learn', to: '/learn', when: 'When a topic is new', how: 'Read the theory, go through the worked examples, then try one yourself on paper.' },
  { emoji: '✏️', name: 'Practise', to: '/practice', when: 'Every day', how: 'Press Smart 10 for ten questions picked for you. Press Save my answers at the end, or nothing is recorded.' },
  { emoji: '🎯', name: 'My mistakes', to: '/mistakes', when: 'Twice a week', how: 'Every question you got wrong waits here. Get it right twice in a row and it goes away.' },
  { emoji: '🚦', name: 'My progress', to: '/progress', when: 'Every weekend', how: 'Red topics need practice, amber are getting there, green are strong. Pick next week’s topics from the red ones.' },
  { emoji: '🔤', name: 'Spellings', to: '/spellings', when: '3 times a week', how: 'Hear the word, read the clue, type it. 20 words a round, and missed words come back.' },
  { emoji: '💬', name: 'Vocabulary', to: '/vocabulary', when: 'One set a week', how: 'Learn five words, take the quiz, then use three of them in a short story.' },
  { emoji: '🖊️', name: 'Creative writing', to: '/writing', when: 'Once a fortnight', how: 'Plan with the story mountain for 5 minutes, write for 20, then go through the checklist together.' },
  { emoji: '⏱️', name: 'Exams', to: '/exams', when: 'Once or twice a month', how: 'A timed paper with no help. Try it on the separate answer sheet, like many real tests. Afterwards, look at the score by subject and the questions that took too long.' },
  { emoji: '🖨️', name: 'Worksheets', to: '/worksheets', when: 'For a screen-free day', how: 'Print questions and work on paper. The real exam is usually on paper too, so this matters.' },
  { emoji: '📅', name: 'Mission plan', to: '/plan', when: 'At the start', how: 'Builds a week-by-week list of topics and lets you tick them off.' },
]

const DAILY = [
  ['Monday', 'Maths: Smart 10 on a red or amber topic (15 min)', 'Vocabulary: learn this week’s 5 words (10 min)'],
  ['Tuesday', 'English: Smart 10 on grammar or punctuation (15 min)', 'Spellings: one round (10 min)'],
  ['Wednesday', 'Verbal reasoning: Smart 10 (15 min)', 'Vocabulary: the quiz (10 min)'],
  ['Thursday', 'Maths: a new topic. Learn it first, then Smart 10 (20 min)', 'Spellings: one round (10 min)'],
  ['Friday', 'Non-verbal reasoning: Smart 10 (15 min)', 'Vocabulary: write the story (10 min)'],
  ['Saturday', 'My mistakes (15 min)', 'Comprehension, or an exam every other week (20–45 min)'],
  ['Sunday', 'Rest', 'Read a book for fun, and chat about any new words'],
]

const PHASES: { when: string; goal: string; time: string; do: string[] }[] = [
  { when: 'Year 4', goal: 'Build the foundations', time: '20–30 minutes a day', do: ['Times tables to 12 × 12 until they are instant', 'Work through every Maths and English topic once: theory, then Smart 10', 'Read for 20 minutes every day, fiction and non-fiction', 'Easy and medium spellings, one vocabulary set a week', 'Start verbal and non-verbal reasoning gently, so the question types feel familiar', 'No timer and no pressure yet'] },
  { when: 'Year 5: September to Easter', goal: 'Close the gaps', time: '30–40 minutes a day', do: ['Check My progress each weekend and work on the red topics first', 'Clear My mistakes every week', 'Year 5 spellings, then Year 6', 'One comprehension a week, answering in full sentences', 'One story or description a fortnight', 'One timed topic exam a month'] },
  { when: 'Year 5: Easter to July', goal: 'Get faster', time: '40–45 minutes a day', do: ['A timed exam every two weeks', 'Practise skipping a hard question and coming back to it', 'Start past papers or familiarisation papers for your target schools, on paper', 'Find out the exact test format and registration dates for each school'] },
  { when: 'Summer before Year 6', goal: 'Rehearse', time: '45 minutes, 5 days a week', do: ['One full mock paper a week in exam conditions', 'Go through every wrong answer the next day', 'Keep topics green with Smart 10', 'Take a proper week off for a holiday'] },
  { when: 'The last two weeks', goal: 'Stay calm and confident', time: '20 minutes a day', do: ['Nothing new', 'Short rounds on things they already do well, plus My mistakes', 'Good sleep and normal routines', 'Visit the test venue or plan the journey', 'Tell them you are proud of them whatever the result'] },
]

export default function GuidePage() {
  return (
    <>
      <PageTitle emoji="🧭" title="How to use Brainy 11+" sub="What each part is for, and a plan to prepare for the 11+ without cramming." />
      <Tabs defaultValue="use">
        <TabsList>
          <TabsTrigger value="use">How to use it</TabsTrigger>
          <TabsTrigger value="week">A normal week</TabsTrigger>
          <TabsTrigger value="plan">Preparation plan</TabsTrigger>
          <TabsTrigger value="parents">For parents</TabsTrigger>
        </TabsList>
        <TabsContent value="use">
          <Card className="mb-4"><CardContent className="pt-5"><p className="text-lg"><b>If you remember one thing:</b> learn it → practise it → fix your mistakes → check your progress.</p></CardContent></Card>
          <div className="grid gap-3 md:grid-cols-2">
            {FEATURES.map((f) => (
              <Card key={f.name}><CardHeader><CardTitle>{f.emoji} {f.name}</CardTitle></CardHeader><CardContent className="space-y-3">
                <p className="text-sm font-bold text-secondary">{f.when}</p>
                <p>{f.how}</p>
                <Button asChild size="sm" variant="outline"><Link to={f.to}>Open {f.name}</Link></Button>
              </CardContent></Card>
            ))}
          </div>
          <p className="mt-4 text-muted-foreground">At the top of every page, the magnifying glass finds any topic and the book icon opens the dictionary. Words you look up are saved in My words.</p>
        </TabsContent>
        <TabsContent value="week">
          <p className="mb-3 text-muted-foreground">A suggested week for Year 4. Move things around to fit school and clubs. Missing a day is fine.</p>
          <div className="space-y-2">
            {DAILY.map(([day, a, b]) => (
              <Card key={day}><CardContent className="grid gap-1 pt-5 sm:grid-cols-[8rem_1fr]">
                <b className="text-primary">{day}</b>
                <div><div>{a}</div><div>{b}</div></div>
              </CardContent></Card>
            ))}
          </div>
        </TabsContent>
        <TabsContent value="plan">
          <p className="mb-3 text-muted-foreground">Most 11+ tests are sat in September of Year 6, but dates and subjects differ by area and school. Check your <Link className="font-bold text-primary" to="/counties">county</Link> and <Link className="font-bold text-primary" to="/schools">target schools</Link>, and always confirm on the school’s own website.</p>
          <ol className="space-y-3">
            {PHASES.map((p, i) => (
              <li key={p.when}><Card><CardHeader><CardTitle>{i + 1}. {p.when}: {p.goal}</CardTitle></CardHeader><CardContent>
                <p className="mb-2 text-sm font-bold text-secondary">{p.time}</p>
                <ul className="ml-5 list-disc space-y-1">{p.do.map((d) => <li key={d}>{d}</li>)}</ul>
              </CardContent></Card></li>
            ))}
          </ol>
          <Button asChild className="mt-4"><Link to="/plan">Make my week-by-week Mission plan</Link></Button>
        </TabsContent>
        <TabsContent value="parents">
          <Card><CardContent className="pt-5"><ul className="ml-5 list-disc space-y-2">
            <li>Sit with your child for the first few sessions, then step back.</li>
            <li>Praise effort and method, not just the score.</li>
            <li>When an answer is wrong, ask “how did you work that out?” before explaining.</li>
            <li>Talk about words: why a character behaved a certain way, or a better word than “nice”. Try to use this week’s vocabulary words at dinner.</li>
            <li>Keep sessions short and stop while it is still going well.</li>
            <li>If they are tired or upset, skip the day.</li>
            <li>Ten minutes on the weekend looking at My progress together is enough to plan the next week.</li>
          </ul></CardContent></Card>
        </TabsContent>
      </Tabs>
    </>
  )
}
