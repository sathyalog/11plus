import { ArrowUpRight, CalendarDays, ClipboardList, Dumbbell, FileText, Globe, Mail, MapPin, Phone, Search, Trophy } from 'lucide-react'
import { useMemo, useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import { PageTitle } from '@/components/layout'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import { EXAMS } from '@/data/questions'
import { PATTERNS, SCHOOLS, TYPE_INFO, beyondStudies, schoolById, seatTips, type School, type SchoolType, type Tier } from '@/data/schools'
import { PAPERS } from '@/data/schoolPapers'
import { CONTACTS } from '@/data/schoolContacts'
import { subjectById } from '@/data/subjects'
import { useStore } from '@/lib/store'
import { cn } from '@/lib/utils'

type GenderFilter = 'both' | 'boys' | 'girls'
const TIERS: { id: Tier; label: string; emoji: string; blurb: string }[] = [
  { id: 'top', label: 'Top performing', emoji: '⭐', blurb: 'Top 10 state schools (Sunday Times Parent Power 2027) and the most sought-after independent schools.' },
  { id: 'outstanding', label: 'Outstanding', emoji: '🌟', blurb: 'In the Sunday Times top 100 state schools, or independent schools with very strong results.' },
  { id: 'excellent', label: 'Excellent', emoji: '✅', blurb: 'Strong selective schools from the county guides.' },
]
const COUNTY_OF: Record<string, string> = { kent: 'kent', sutton: 'sutton', bucks: 'buckinghamshire', essex: 'essex', birmingham: 'birmingham', warwickshire: 'warwickshire', kingston: 'kingston', slough: 'slough', medway: 'medway', bexley: 'bexley', redbridge: 'redbridge' }
const typeBadge = (t: SchoolType) => (t.startsWith('independent') ? 'pink' : t === 'super-selective' ? 'yellow' : 'default')
const genderBadge = (g: School['gender']) => (g === 'boys' ? 'default' : g === 'girls' ? 'pink' : 'muted')

function SchoolCard({ s }: { s: School }) {
  const p = PATTERNS[s.pattern]
  return (
    <Link to={`/schools/${s.id}`}>
      <Card className="h-full transition hover:-translate-y-0.5 hover:border-primary">
        <CardContent className="space-y-2 pt-5">
          <div className="font-extrabold leading-snug">{s.name}</div>
          <div className="text-sm text-muted-foreground">{s.town}, {s.region}</div>
          <div className="flex flex-wrap gap-1">
            <Badge variant={genderBadge(s.gender)}>{s.gender}</Badge>
            <Badge variant={typeBadge(s.type)}>{TYPE_INFO[s.type].label}</Badge>
          </div>
          <div className="text-xs text-muted-foreground">Exam: {p.name}</div>
        </CardContent>
      </Card>
    </Link>
  )
}

export function SchoolsPage() {
  const { me } = useStore()
  const [gender, setGender] = useState<GenderFilter>(me?.gender === 'boy' ? 'boys' : me?.gender === 'girl' ? 'girls' : 'both')
  const [type, setType] = useState<SchoolType | 'all'>('all')
  const [region, setRegion] = useState('all')
  const [q, setQ] = useState('')

  const regions = useMemo(() => [...new Set(SCHOOLS.map((s) => s.region))].sort(), [])
  const list = SCHOOLS.filter((s) =>
    (gender === 'both' || s.gender === gender || s.gender === 'mixed') &&
    (type === 'all' || s.type === type) && (region === 'all' || s.region === region) &&
    (!q || `${s.name} ${s.town}`.toLowerCase().includes(q.toLowerCase())))
  const chip = (active: boolean) => cn('cursor-pointer rounded-full border-2 px-4 py-1.5 text-sm font-bold', active ? 'border-primary bg-primary text-primary-foreground' : 'border-border bg-card hover:border-primary')

  return (
    <>
      <PageTitle emoji="🏫" title="Schools" sub={`${SCHOOLS.length} top and outstanding schools across the UK: grammar and independent. Pick one to see how to apply.`} />
      <Card className="mb-6"><CardContent className="space-y-4 pt-5">
        <div className="flex flex-wrap items-center gap-2"><span className="w-20 text-sm font-extrabold">For</span>
          {([['both', '🌈 Both'], ['boys', '👦 Boys'], ['girls', '👧 Girls']] as const).map(([g, l]) => <button key={g} className={chip(gender === g)} onClick={() => setGender(g)}>{l}</button>)}
          <span className="text-xs text-muted-foreground">Boys and Girls also show mixed schools.</span></div>
        <div className="flex flex-wrap items-center gap-2"><span className="w-20 text-sm font-extrabold">Type</span>
          <button className={chip(type === 'all')} onClick={() => setType('all')}>All</button>
          {(Object.keys(TYPE_INFO) as SchoolType[]).map((t) => <button key={t} className={chip(type === t)} onClick={() => setType(t)}>{TYPE_INFO[t].emoji} {TYPE_INFO[t].label}</button>)}</div>
        <div className="flex flex-wrap items-center gap-3"><span className="w-20 text-sm font-extrabold">Where</span>
          <select value={region} onChange={(e) => setRegion(e.target.value)} className="h-10 rounded-xl border-2 border-border bg-background px-3">
            <option value="all">Whole UK</option>{regions.map((r) => <option key={r}>{r}</option>)}</select>
          <div className="relative min-w-52 flex-1"><Search className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" /><Input className="h-10 pl-9" placeholder="Search school or town" value={q} onChange={(e) => setQ(e.target.value)} /></div></div>
        {type !== 'all' && <p className="rounded-xl bg-muted p-3 text-sm">{TYPE_INFO[type].blurb}</p>}
      </CardContent></Card>

      {list.length === 0 && <p className="text-muted-foreground">No schools match. Try widening the filters.</p>}
      {TIERS.map((t) => {
        const items = list.filter((s) => s.tier === t.id)
        if (!items.length) return null
        return (
          <section key={t.id} className="mb-8">
            <h2 className="text-2xl font-black">{t.emoji} {t.label} <span className="text-base font-semibold text-muted-foreground">({items.length})</span></h2>
            <p className="mb-3 text-sm text-muted-foreground">{t.blurb}</p>
            <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">{items.map((s) => <SchoolCard key={s.id} s={s} />)}</div>
          </section>
        )
      })}
      <Card><CardContent className="space-y-2 pt-5 text-sm text-muted-foreground">
        <p><b className="text-foreground">Sources and care:</b> the state school ranking uses the Sunday Times Parent Power guide (2027 for the top 10, 2026 for the top 100). Independent schools are a selection of well-known schools that admit at 11+. They are not ranked, because independent results are not comparable the same way.</p>
        <p>Admissions details change every year. Always confirm dates, test format and fees on the school's own website and your council's site before you apply.</p>
      </CardContent></Card>
    </>
  )
}

export function SchoolDetail() {
  const { id } = useParams()
  const s = schoolById(id ?? '')
  const { me, updateProfile } = useStore()
  if (!s) return <p>School not found. <Link to="/schools" className="text-primary underline">Back</Link></p>
  const p = PATTERNS[s.pattern]
  const mocks = EXAMS.filter((e) => e.subject === 'mixed' || p.subjects.includes(e.subject))
  const countyId = COUNTY_OF[s.pattern]
  const indep = s.type.startsWith('independent')
  const search = `https://www.google.com/search?q=${encodeURIComponent(`${s.name} ${s.town} admissions 11+`)}`
  const tier = TIERS.find((t) => t.id === s.tier)!
  const c = CONTACTS[s.id]
  const papers = PAPERS[s.id] ?? []
  const fmtPhone = (n: string) => {
    if (!/^0\d{10}$/.test(n)) return n
    if (n.startsWith('02')) return `${n.slice(0, 3)} ${n.slice(3, 7)} ${n.slice(7)}`
    if (/^01\d1|^011\d/.test(n)) return `${n.slice(0, 4)} ${n.slice(4, 7)} ${n.slice(7)}`
    return `${n.slice(0, 5)} ${n.slice(5)}`
  }

  return (
    <>
      <Link to="/schools" className="text-sm font-bold text-primary">← All schools</Link>
      <PageTitle emoji={TYPE_INFO[s.type].emoji} title={s.name} sub={`${s.town}, ${s.region}`} />
      <div className="mb-6 flex flex-wrap gap-2">
        <Badge variant={genderBadge(s.gender)}>{s.gender === 'mixed' ? 'Boys and girls' : s.gender === 'boys' ? 'Boys only' : 'Girls only'}</Badge>
        <Badge variant={typeBadge(s.type)}>{TYPE_INFO[s.type].label}</Badge>
        <Badge variant="yellow">{tier.emoji} {tier.label}</Badge>
        <Badge variant="muted">Entry: {s.entry}</Badge>
        <Badge variant="muted">{indep ? 'Fee-paying' : 'Free (state-funded)'}</Badge>
      </div>
      {s.note && <Card className="mb-4 border-secondary/40 bg-secondary/10"><CardContent className="flex items-start gap-2 pt-5"><Trophy className="mt-0.5 h-5 w-5 shrink-0 text-secondary" /><span>{s.note}</span></CardContent></Card>}

      {c && (
        <Card className="mb-4"><CardHeader><CardTitle>📍 Address and contact</CardTitle></CardHeader><CardContent className="grid gap-4 md:grid-cols-2">
          <div className="space-y-3">
            <div className="flex gap-3"><MapPin className="mt-1 h-5 w-5 shrink-0 text-primary" /><div><div className="font-bold">{s.name}</div><div>{c.address}</div>
              <a className="text-sm font-bold text-primary hover:underline" target="_blank" rel="noreferrer" href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(`${s.name}, ${c.address}`)}`}>Open in Maps <ArrowUpRight className="inline h-3 w-3" /></a></div></div>
            {c.phone && <div className="flex gap-3"><Phone className="mt-1 h-5 w-5 shrink-0 text-primary" /><a className="font-bold hover:underline" href={`tel:${c.phone}`}>{fmtPhone(c.phone)}</a></div>}
            <div className="flex gap-3"><Mail className="mt-1 h-5 w-5 shrink-0 text-primary" />
              {c.emails?.length || c.emailsToCheck?.length ? <div className="space-y-1">
                {c.emails?.map((e) => <div key={e}><a className="break-all font-bold hover:underline" href={`mailto:${e}`}>{e}</a></div>)}
                {c.emailsToCheck?.map((e) => <div key={e}><a className="break-all font-bold hover:underline" href={`mailto:${e}`}>{e}</a> <Badge variant="yellow">please confirm</Badge></div>)}
                {!c.emails?.length && <div className="text-xs text-muted-foreground">Found by web research, not yet confirmed on the school's own page.</div>}</div>
                : <span className="text-sm text-muted-foreground">No email found on the school's site. {c.contactUrl ? <a className="font-bold text-primary hover:underline" href={c.contactUrl} target="_blank" rel="noreferrer">Use the school's contact page</a> : 'Use the school website contact form.'}</span>}</div>
          </div>
          <div className="space-y-2">
            {c.website && <Button asChild variant="outline" className="w-full justify-start"><a href={c.website} target="_blank" rel="noreferrer"><Globe className="h-4 w-4" />School website<ArrowUpRight className="h-3 w-3" /></a></Button>}
            {c.admissionsUrl && <Button asChild variant="secondary" className="w-full justify-start"><a href={c.admissionsUrl} target="_blank" rel="noreferrer"><ClipboardList className="h-4 w-4" />Official admissions page<ArrowUpRight className="h-3 w-3" /></a></Button>}
            {c.contactUrl && <Button asChild variant="outline" className="w-full justify-start"><a href={c.contactUrl} target="_blank" rel="noreferrer"><Mail className="h-4 w-4" />Contact page<ArrowUpRight className="h-3 w-3" /></a></Button>}
            <p className="pt-1 text-xs text-muted-foreground">Address and phone: UK government school register. Website, email and links: the school's own site. Please check before you call or apply.</p>
          </div>
        </CardContent></Card>
      )}

      <Card className="mb-4"><CardHeader><CardTitle>📄 Past and sample papers</CardTitle></CardHeader><CardContent className="space-y-3">
        {papers.length ? (<>
          <p className="text-sm text-muted-foreground">Links from this school's own website. They open on the school's site, so you always get the official version. Most schools only publish sample or familiarisation papers, not the real tests of the last few years.</p>
          <ul className="grid gap-2 md:grid-cols-2">
            {papers.map((p) => (
              <li key={p.url}><a href={p.url} target="_blank" rel="noreferrer" className="flex min-h-11 items-center gap-2 rounded-xl border border-border bg-muted px-3 py-2 text-sm font-bold hover:border-primary">
                <FileText className="h-4 w-4 shrink-0 text-primary" /><span className="min-w-0 flex-1 break-words">{p.label}</span>{p.pdf && <Badge variant="muted">PDF</Badge>}<ArrowUpRight className="h-3 w-3 shrink-0" /></a></li>
            ))}
          </ul>
        </>) : (
          <p className="text-sm">We did not find past or sample papers on this school's own website. Many schools only share them with registered applicants.{' '}
            {c?.admissionsUrl && <a className="font-bold text-primary hover:underline" href={c.admissionsUrl} target="_blank" rel="noreferrer">Check the admissions page</a>}
            {c?.admissionsUrl ? ' or ' : ''}<Link className="font-bold text-primary hover:underline" to="/exams">try a Brainy 11+ mock exam</Link>.</p>
        )}
      </CardContent></Card>

      <div className="grid gap-4 lg:grid-cols-2">
        <Card><CardHeader><CardTitle>📝 Exam pattern</CardTitle></CardHeader><CardContent className="space-y-3">
          <div className="font-bold">{p.name} <span className="font-normal text-muted-foreground">· {p.board}</span></div>
          <p>{p.summary}</p>
          <div className="flex flex-wrap gap-1">{p.subjects.map((x) => <Badge key={x} variant="yellow">{subjectById(x).emoji} {subjectById(x).name}</Badge>)}</div>
          <p className="text-sm text-muted-foreground">{p.results}</p>
        </CardContent></Card>
        <Card><CardHeader><CardTitle><CalendarDays className="mr-1 inline h-5 w-5" />Usual exam date</CardTitle></CardHeader><CardContent className="space-y-3">
          <p className="text-lg font-bold">{p.when}</p>
          <ul className="list-disc space-y-1 pl-5 text-sm">
            <li>{indep ? 'Offers are usually sent in January to February.' : 'Results come in October; offers on 1 March (National Offer Day).'}</li>
            <li>Exact dates change each year. Check the school page before you plan.</li>
          </ul>
          <Button asChild variant="outline" size="sm"><a href={c?.admissionsUrl ?? search} target="_blank" rel="noreferrer">{c?.admissionsUrl ? 'Official admissions page' : 'Find the official admissions page'} <ArrowUpRight className="h-3 w-3" /></a></Button>
        </CardContent></Card>
      </div>

      <div className="mt-4 grid gap-4 lg:grid-cols-2">
        <Card><CardHeader><CardTitle><ClipboardList className="mr-1 inline h-5 w-5" />How to register</CardTitle></CardHeader><CardContent>
          <ol className="list-decimal space-y-2 pl-5">{p.register.map((r) => <li key={r}>{r}</li>)}</ol></CardContent></Card>
        <Card><CardHeader><CardTitle>💺 How to get a seat</CardTitle></CardHeader><CardContent>
          <ul className="list-disc space-y-2 pl-5">{seatTips(s).map((r) => <li key={r}>{r}</li>)}</ul></CardContent></Card>
      </div>

      <h2 className="mb-3 mt-8 text-2xl font-black"><Dumbbell className="mr-1 inline h-6 w-6" />Beyond studies: sports, music and quotas</h2>
      <div className="grid gap-4 md:grid-cols-3">
        {beyondStudies(s).map((b) => <Card key={b.title}><CardHeader><CardTitle className="text-base">{b.title}</CardTitle></CardHeader><CardContent><p className="text-sm">{b.text}</p></CardContent></Card>)}
      </div>

      <h2 className="mb-3 mt-8 text-2xl font-black">⏱️ Mock exams to prepare</h2>
      <Card><CardContent className="space-y-3 pt-5">
        <p className="text-sm text-muted-foreground">These match the subjects this school tests. More will appear as you add material.</p>
        <div className="grid gap-3 sm:grid-cols-2">
          {mocks.map((e) => (
            <div key={e.id} className="flex items-center justify-between gap-3 rounded-xl border-2 border-border p-3">
              <div><div className="font-bold">{e.title}</div><div className="text-xs text-muted-foreground">{e.questionIds.length} questions · {e.minutes} min</div></div>
              <Button asChild size="sm"><Link to={`/exams/${e.id}`}>Start</Link></Button>
            </div>
          ))}
        </div>
        <div className="flex flex-wrap gap-2">
          {countyId && <Button asChild variant="secondary"><Link to={`/counties/${countyId}`} onClick={() => updateProfile({ countyId })}>See the county guide{me?.countyId === countyId ? '' : ' and aim for it'}</Link></Button>}
          <Button asChild variant="outline"><Link to="/plan">Build my mission plan</Link></Button>
        </div>
      </CardContent></Card>
      <p className="mt-4 text-sm text-muted-foreground">This is a general guide. Individual schools change their tests, dates and priorities, so always confirm on the official website.</p>
    </>
  )
}
