import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Card, CardContent } from '@/components/ui/card'
import { COUNTIES } from '@/data/counties'
import { subjectById } from '@/data/subjects'
import type { Gender } from '@/data/types'
import { ALL_COUNTIES } from '@/lib/plan'
import { useStore } from '@/lib/store'
import { cn } from '@/lib/utils'

export default function Onboarding() {
  const { me, updateProfile } = useStore()
  const nav = useNavigate()
  const [step, setStep] = useState(0)
  const [gender, setGender] = useState<Gender>(me?.gender ?? 'any')
  const [county, setCounty] = useState<string | null>(me?.countyId ?? null)

  function finish() {
    updateProfile({ gender, countyId: county, onboarded: true })
    nav(county && county !== ALL_COUNTIES ? `/counties/${county}` : '/about')
  }
  const choice = (active: boolean) => cn('cursor-pointer rounded-xl border-2 p-4 text-left hover:border-primary', active ? 'border-primary bg-primary/10' : 'border-border bg-background')

  return (
    <div className="min-h-screen bg-gradient-to-br from-primary/15 via-background to-secondary/30 p-4">
      <div className="mx-auto max-w-3xl pt-8">
        <h1 className="text-3xl font-black">Hi {me?.name} {me?.avatar}! Let's set up your journey</h1>
        <p className="mb-6 text-muted-foreground">Step {step + 1} of 2</p>
        <Card><CardContent className="space-y-5 p-6">
          {step === 0 ? (
            <>
              <h2 className="text-xl font-extrabold">Which schools would you like to look at?</h2>
              <p className="text-muted-foreground">Many grammar schools are only for boys or only for girls. We'll show the right ones first.</p>
              <div className="grid gap-3 sm:grid-cols-3">
                {([['boy', '👦 Boys\' schools', 'Boys\' and mixed schools'], ['girl', '👧 Girls\' schools', 'Girls\' and mixed schools'], ['any', '🌈 Show everything', 'All schools']] as const).map(([g, t, d]) => (
                  <button key={g} className={choice(gender === g)} onClick={() => setGender(g)}><div className="text-lg font-extrabold">{t}</div><div className="text-sm text-muted-foreground">{d}</div></button>
                ))}
              </div>
              <Button size="lg" onClick={() => setStep(1)}>Next</Button>
            </>
          ) : (
            <>
              <h2 className="text-xl font-extrabold">Which county exam are you aiming for?</h2>
              <p className="text-muted-foreground">Each county tests different subjects. Pick one and we'll build your syllabus around it, or pick All counties to practise everything.</p>
              <button className={choice(county === ALL_COUNTIES)} onClick={() => setCounty(ALL_COUNTIES)}>
                <div className="text-lg font-extrabold">🌍 All counties (prepare for everything)</div>
                <div className="text-sm text-muted-foreground">Cover Maths, English, Verbal and Non-Verbal Reasoning</div>
              </button>
              <div className="grid gap-3 sm:grid-cols-2">
                {COUNTIES.map((c) => (
                  <button key={c.id} className={choice(county === c.id)} onClick={() => setCounty(c.id)}>
                    <div className="text-lg font-extrabold">{c.name}</div>
                    <div className="mb-1 text-sm text-muted-foreground">{c.board}</div>
                    <div className="flex flex-wrap gap-1">{c.subjects.map((s) => <Badge key={s} variant="muted">{subjectById(s).short}</Badge>)}</div>
                  </button>
                ))}
              </div>
              <div className="flex gap-3">
                <Button variant="outline" size="lg" onClick={() => setStep(0)}>Back</Button>
                <Button size="lg" disabled={!county} onClick={finish}>Show me my county</Button>
              </div>
            </>
          )}
        </CardContent></Card>
      </div>
    </div>
  )
}
