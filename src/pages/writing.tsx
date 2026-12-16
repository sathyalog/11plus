import { ExternalLink, Shuffle, Timer } from 'lucide-react'
import { useEffect, useState } from 'react'
import { PageTitle } from '@/components/layout'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'

const BBC = {
  structure: { label: 'BBC Bitesize: How to create a story structure', url: 'https://www.bbc.co.uk/bitesize/articles/zk8qnrd' },
  setting: { label: 'BBC Bitesize: What is a setting?', url: 'https://www.bbc.co.uk/bitesize/articles/z8mqsrd' },
  effect: { label: 'BBC Bitesize: How to use language for effect', url: 'https://www.bbc.co.uk/bitesize/articles/zfnsn9q' },
  narrative: { label: 'BBC Bitesize: Creative and narrative writing', url: 'https://www.bbc.co.uk/bitesize/articles/zk972v4' },
}

function Source({ s }: { s: { label: string; url: string } }) {
  return <p className="mt-4 text-xs text-muted-foreground">Read more: <a className="inline-flex items-center gap-1 underline" href={s.url} target="_blank" rel="noreferrer">{s.label}<ExternalLink className="h-3 w-3" /></a></p>
}

const MOUNTAIN = [
  ['1. Opening', 'Who is the story about, and where are we?', 'Mina had never liked the lighthouse, and she liked it even less in the dark.'],
  ['2. Build-up', 'Something starts to happen. Add a mystery or a worry.', 'Halfway up the stairs she heard it: slow footsteps, coming down to meet her.'],
  ['3. Problem', 'The top of the mountain. The most exciting moment.', 'The lamp went out. Out at sea, a fishing boat was heading straight for the rocks. Dad’s boat.'],
  ['4. Resolution', 'Your character does something to solve it.', 'She grabbed her torch, climbed the last steps and flashed it through the glass until her arms ached.'],
  ['5. Ending', 'Show how things are now. A small twist is a bonus.', 'Dad never found out who had guided him in. But the next morning, there were two sets of wet footprints on the stairs.'],
]

const OPENINGS = [
  ['Start with action', 'I ran.'],
  ['Start with speech', '“Whatever you do,” whispered Grandad, “do not open that box.”'],
  ['Start with a question', 'How do you tell your mother there is a penguin in the bath?'],
  ['Start with the setting', 'Fog had swallowed the street, the lamp posts and most of the church.'],
  ['Start with a surprise', 'On the day I turned ten, my shadow resigned.'],
]

const BETTER: { skill: string; plain: string; better: string }[] = [
  { skill: 'Choose a stronger verb', plain: 'He walked up the hill.', better: 'He trudged up the hill.' },
  { skill: 'Use the senses', plain: 'The kitchen was nice.', better: 'The kitchen smelled of burnt toast, and the kettle shrieked for attention.' },
  { skill: 'Simile (like or as)', plain: 'The lake was still.', better: 'The lake was as smooth as glass.' },
  { skill: 'Metaphor (say it is something)', plain: 'There were lots of stars.', better: 'The sky was a black blanket full of pinholes.' },
  { skill: 'Personification (make a thing act like a person)', plain: 'It was windy.', better: 'The wind hammered on the door and demanded to be let in.' },
  { skill: 'Show, don’t tell', plain: 'Sam was scared.', better: 'Sam counted his breaths and kept his eyes away from the window.' },
  { skill: 'Start with an adverbial', plain: 'The door opened slowly.', better: 'Without a sound, the door opened.' },
]

const CHECKLIST = ['My story has a beginning, a problem and an ending', 'My first sentence makes someone want to read on', 'I used at least two of the five senses', 'I included a simile or a metaphor', 'I showed a feeling instead of naming it', 'I started my sentences in different ways', 'I used paragraphs', 'Capital letters, full stops and speech marks are in the right places', 'I stayed in the same tense', 'I read it through and fixed at least three things']

const PROMPTS = [
  'Write a story that begins: “The letter was addressed to me, but it was dated fifty years ago.”', 'Describe a fairground after everyone has gone home.', 'Write a story called The Wrong Bus.', 'Describe your classroom as if you were a spider on the ceiling.',
  'Write a story that ends: “And that is why we never talk about the biscuit tin.”', 'Describe a storm arriving at the seaside.', 'Write about a time someone had to be brave.', 'You find a door at the back of the school library. Write what happens.',
  'Write a diary entry by the first child to live on the Moon.', 'Describe a busy market using all five senses.', 'Write a story called The Last Train.', 'Your pet can talk for one hour. Write the conversation.',
  'Write a letter persuading your head teacher to add ten minutes to break.', 'Describe an old person you know, or invent one, so clearly that we could draw them.', 'Write a story that takes place during a power cut.', 'You wake up and every clock in the house says 25 o’clock.',
  'Describe a forest in summer, then the same forest in winter.', 'Write a story about a friendship that almost ended.', 'Explain to a visitor from another planet how to make a perfect cup of tea.', 'Write a story called What the Painting Saw.',
]

function WritePad() {
  const [prompt, setPrompt] = useState(() => PROMPTS[Math.floor(Math.random() * PROMPTS.length)])
  const [text, setText] = useState('')
  const [left, setLeft] = useState<number | null>(null)
  const [ticked, setTicked] = useState<string[]>([])
  const running = left !== null && left > 0
  useEffect(() => {
    if (!running) return
    const t = setInterval(() => setLeft((s) => (s === null ? s : Math.max(0, s - 1))), 1000)
    return () => clearInterval(t)
  }, [running])
  const words = text.trim() ? text.trim().split(/\s+/).length : 0
  const another = () => setPrompt((p) => { const rest = PROMPTS.filter((x) => x !== p); return rest[Math.floor(Math.random() * rest.length)] })
  return (
    <div className="grid gap-4 lg:grid-cols-[2fr_1fr]">
      <Card><CardContent className="space-y-4 pt-5">
        <p className="rounded-xl bg-muted p-3 text-lg font-bold">{prompt}</p>
        <div className="flex flex-wrap items-center gap-2">
          <Button size="sm" variant="outline" onClick={another}><Shuffle className="h-4 w-4" />Another idea</Button>
          <Button size="sm" variant="outline" onClick={() => setLeft(5 * 60)}><Timer className="h-4 w-4" />Plan: 5 min</Button>
          <Button size="sm" variant="outline" onClick={() => setLeft(20 * 60)}><Timer className="h-4 w-4" />Write: 20 min</Button>
          {left !== null && <Badge variant={left === 0 ? 'success' : 'yellow'}>{left === 0 ? 'Time!' : `${Math.floor(left / 60)}:${String(left % 60).padStart(2, '0')}`}</Badge>}
        </div>
        <textarea value={text} onChange={(e) => setText(e.target.value)} rows={14} aria-label="Your writing" placeholder="Type here, or write on paper and use the checklist." className="w-full rounded-xl border-2 border-border bg-background p-3 text-lg outline-none focus:border-primary" />
        <p className="text-sm text-muted-foreground">{words} words. This is not saved, so copy it somewhere if you want to keep it. Handwriting it is even better, because the real task is on paper.</p>
      </CardContent></Card>
      <Card className="h-fit"><CardHeader><CardTitle>Check your work ({ticked.length}/{CHECKLIST.length})</CardTitle></CardHeader><CardContent className="space-y-2">
        {CHECKLIST.map((c) => (
          <label key={c} className="flex cursor-pointer items-start gap-2 text-sm font-semibold">
            <input type="checkbox" className="mt-0.5 h-5 w-5 shrink-0" checked={ticked.includes(c)} onChange={() => setTicked((t) => (t.includes(c) ? t.filter((x) => x !== c) : [...t, c]))} />{c}
          </label>
        ))}
      </CardContent></Card>
    </div>
  )
}

export default function WritingPage() {
  return (
    <>
      <PageTitle emoji="🖊️" title="Creative writing" sub="Some 11+ tests include a story or description. Learn the steps, then have a go." />
      <Tabs defaultValue="plan">
        <TabsList>
          <TabsTrigger value="plan">1. Plan</TabsTrigger>
          <TabsTrigger value="open">2. Openings</TabsTrigger>
          <TabsTrigger value="describe">3. Describe</TabsTrigger>
          <TabsTrigger value="write">4. Write</TabsTrigger>
        </TabsList>
        <TabsContent value="plan">
          <p className="mb-3">Most good stories follow a <b>story mountain</b>: you climb up to the problem, then come down the other side. Spend five minutes noting one line for each step before you write. Keep it small: one or two characters, one place, one problem.</p>
          <div className="space-y-2">
            {MOUNTAIN.map(([step, ask, eg]) => (
              <Card key={step}><CardContent className="pt-5"><b className="text-primary">{step}</b> <span className="font-semibold">{ask}</span><p className="mt-1 italic text-muted-foreground">{eg}</p></CardContent></Card>
            ))}
          </div>
          <Source s={BBC.structure} />
        </TabsContent>
        <TabsContent value="open">
          <p className="mb-3">You do not need a clever opening, just one that makes the reader ask a question. Try these five, then write your own version of each.</p>
          <div className="space-y-2">
            {OPENINGS.map(([kind, eg]) => (
              <Card key={kind}><CardContent className="pt-5"><b className="text-primary">{kind}</b><p className="mt-1 text-lg italic">{eg}</p></CardContent></Card>
            ))}
          </div>
          <Source s={BBC.narrative} />
        </TabsContent>
        <TabsContent value="describe">
          <p className="mb-3">Read the plain sentence, say how <i>you</i> would improve it, then compare.</p>
          <div className="space-y-2">
            {BETTER.map((b) => (
              <Card key={b.skill}><CardContent className="space-y-1 pt-5"><b className="text-secondary">{b.skill}</b><p><span className="text-muted-foreground">Plain:</span> {b.plain}</p><p><span className="text-muted-foreground">Better:</span> <b>{b.better}</b></p></CardContent></Card>
            ))}
          </div>
          <Source s={BBC.effect} />
          <Source s={BBC.setting} />
        </TabsContent>
        <TabsContent value="write"><WritePad /></TabsContent>
      </Tabs>
    </>
  )
}
