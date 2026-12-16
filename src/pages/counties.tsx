import { CalendarCheck, Check, GraduationCap, Star } from 'lucide-react'
import { useState } from 'react'
import { Link, useNavigate, useParams } from 'react-router-dom'
import { PageTitle } from '@/components/layout'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { COUNTIES, countyById } from '@/data/counties'
import { schoolByName } from '@/data/schools'
import { subjectById } from '@/data/subjects'
import { topicsBySubject } from '@/data/topics'
import { useStore } from '@/lib/store'
import { cn } from '@/lib/utils'

export default function CountiesPage() {
  const { me } = useStore()
  return (
    <>
      <PageTitle emoji="🗺️" title="County exam guide" sub="See how each area runs its 11+ and which subjects it tests." />
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {COUNTIES.map((c) => (
          <Link key={c.id} to={`/counties/${c.id}`}>
            <Card className={cn('h-full transition hover:-translate-y-0.5 hover:border-primary', me?.countyId === c.id && 'border-primary')}>
              <CardHeader><CardTitle>{c.name} {me?.countyId === c.id && <Star className="inline h-4 w-4 fill-secondary text-secondary" />}</CardTitle><CardDescription>{c.board}</CardDescription></CardHeader>
              <CardContent><div className="mb-2 flex flex-wrap gap-1">{c.subjects.map((s) => <Badge key={s}>{subjectById(s).short}</Badge>)}</div>
                <p className="text-sm text-muted-foreground">{c.schools.length} grammar schools listed</p></CardContent>
            </Card>
          </Link>
        ))}
      </div>
    </>
  )
}

export function CountyDetail() {
  const { id } = useParams()
  const c = countyById(id)
  const { me, updateProfile } = useStore()
  const nav = useNavigate()
  const [filter, setFilter] = useState<'mine' | 'all'>(me?.gender === 'any' ? 'all' : 'mine')
  if (!c) return <p>County not found. <Link className="text-primary underline" to="/counties">Back</Link></p>

  const want = me?.gender === 'boy' ? 'boys' : me?.gender === 'girl' ? 'girls' : null
  const schools = c.schools.filter((s) => filter === 'all' || !want || s.gender === want || s.gender === 'mixed')
  const chosen = me?.countyId === c.id

  return (
    <>
      <Link to="/counties" className="text-sm font-bold text-primary">← All counties</Link>
      <PageTitle emoji="📍" title={c.name} sub={c.board} />
      <div className="mb-6 flex flex-wrap gap-3">
        <Button disabled={chosen} onClick={() => updateProfile({ countyId: c.id })} variant={chosen ? 'success' : 'default'}>{chosen ? <><Check className="h-4 w-4" /> My county</> : 'Choose this county'}</Button>
        <Button variant="secondary" onClick={() => { updateProfile({ countyId: c.id }); nav('/plan') }}><CalendarCheck className="h-4 w-4" /> Make my {c.name} plan</Button>
      </div>
      <div className="grid gap-4 lg:grid-cols-2">
        <Card><CardHeader><CardTitle>What is in the exam?</CardTitle></CardHeader><CardContent className="space-y-3">
          <div className="flex flex-wrap gap-1">{c.subjects.map((s) => <Badge key={s} variant="yellow">{subjectById(s).emoji} {subjectById(s).name}</Badge>)}</div>
          <p><b>Format:</b> {c.format}</p><p><b>Stages:</b> {c.stages}</p><p><b>Writing:</b> {c.writing}</p><p><b>When:</b> {c.examMonth}</p>
        </CardContent></Card>
        <Card><CardHeader><CardTitle>Tips for {c.name}</CardTitle></CardHeader><CardContent>
          <ul className="list-disc space-y-2 pl-5">{c.tips.map((t) => <li key={t}>{t}</li>)}</ul>
          <p className="mt-3 text-sm text-muted-foreground">Dates and formats change. Check the council and school websites before you apply.</p>
        </CardContent></Card>
      </div>
      {c.sources && <p className="mt-3 text-sm text-muted-foreground">Checked in December 2026 against: {c.sources.map((s, i) => <span key={s.url}>{i > 0 && ' · '}<a className="underline" href={s.url} target="_blank" rel="noreferrer">{s.label}</a></span>)}</p>}
      <h2 className="mb-3 mt-8 text-2xl font-black">Your syllabus for {c.name}</h2>
      <div className="grid gap-4 sm:grid-cols-2">
        {c.subjects.map((s) => (
          <Card key={s}><CardHeader><CardTitle>{subjectById(s).emoji} {subjectById(s).name}</CardTitle></CardHeader><CardContent>
            <ul className="space-y-1">{topicsBySubject(s).map((t) => <li key={t.id}><Link className="font-semibold text-primary hover:underline" to={`/learn/${t.id}`}>{t.name}</Link></li>)}</ul>
          </CardContent></Card>
        ))}
      </div>
      <div className="mb-3 mt-8 flex flex-wrap items-center gap-3">
        <h2 className="text-2xl font-black"><GraduationCap className="mr-1 inline h-6 w-6" />Grammar schools</h2>
        {want && <div className="flex gap-1">
          <Button size="sm" variant={filter === 'mine' ? 'default' : 'outline'} onClick={() => setFilter('mine')}>{want === 'boys' ? 'Boys + mixed' : 'Girls + mixed'}</Button>
          <Button size="sm" variant={filter === 'all' ? 'default' : 'outline'} onClick={() => setFilter('all')}>All schools</Button></div>}
      </div>
      <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
        {schools.map((s) => (
          <Card key={s.name}><CardContent className="flex items-center justify-between gap-2 pt-5">
            {schoolByName(s.name) ? <Link to={`/schools/${schoolByName(s.name)!.id}`} className="font-bold text-primary hover:underline">{s.name}</Link> : <span className="font-bold">{s.name}</span>}
            <Badge variant={s.gender === 'boys' ? 'default' : s.gender === 'girls' ? 'pink' : 'muted'}>{s.gender}</Badge>
          </CardContent></Card>
        ))}
      </div>
      <p className="mt-3 text-sm text-muted-foreground">The list is a guide, not a ranking. Check current league tables and each school's admissions page before choosing.</p>
    </>
  )
}
