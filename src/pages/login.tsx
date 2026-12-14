import { Plus, Trash2 } from 'lucide-react'
import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { Button } from '@/components/ui/button'
import { Card, CardContent } from '@/components/ui/card'
import { Input, Label } from '@/components/ui/input'
import { AVATARS, useStore } from '@/lib/store'
import { cn } from '@/lib/utils'

export default function LoginPage() {
  const { state, login, createProfile, deleteProfile } = useStore()
  const nav = useNavigate()
  const [picked, setPicked] = useState<string | null>(null)
  const [mode, setMode] = useState<'pick' | 'new'>(state.profiles.length ? 'pick' : 'new')
  const [pin, setPin] = useState('')
  const [err, setErr] = useState('')
  const [name, setName] = useState('')
  const [avatar, setAvatar] = useState(AVATARS[0])
  const [year, setYear] = useState(4)
  const [newPin, setNewPin] = useState('')

  async function doLogin() {
    if (!picked) return
    if (await login(picked, pin)) nav('/')
    else { setErr('That PIN is not right, try again!'); setPin('') }
  }
  async function doCreate() {
    if (!name.trim()) return setErr('Please type a name.')
    if (!/^\d{4}$/.test(newPin)) return setErr('Choose a 4-digit PIN (numbers only).')
    await createProfile({ name: name.trim(), avatar, pin: newPin, yearGroup: year })
    nav('/welcome')
  }

  return (
    <div className="flex min-h-screen items-center justify-center bg-gradient-to-br from-primary/15 via-background to-secondary/30 p-4">
      <div className="w-full max-w-2xl">
        <div className="mb-6 text-center">
          <div className="text-6xl">🎓</div>
          <h1 className="text-4xl font-black text-primary">Brainy 11+</h1>
          <p className="text-lg text-muted-foreground">Learn it. Practise it. Ace the exam.</p>
        </div>
        <Card><CardContent className="p-6">
          {mode === 'pick' && (
            <>
              <h2 className="mb-4 text-xl font-extrabold">Who is learning today?</h2>
              <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
                {state.profiles.map((p) => (
                  <div key={p.id} className="relative">
                    <button onClick={() => { setPicked(p.id); setErr(''); setPin('') }}
                      className={cn('flex w-full cursor-pointer flex-col items-center gap-1 rounded-xl border-2 p-4 hover:border-primary', picked === p.id ? 'border-primary bg-primary/10' : 'border-border')}>
                      <span className="text-5xl">{p.avatar}</span><span className="font-extrabold">{p.name}</span>
                    </button>
                    {picked === p.id && (
                      <button aria-label={`Delete ${p.name}`} className="absolute right-1 top-1 cursor-pointer rounded p-1 text-muted-foreground hover:text-danger"
                        onClick={() => { if (confirm(`Delete ${p.name} and all their progress?`)) { deleteProfile(p.id); setPicked(null) } }}><Trash2 className="h-4 w-4" /></button>
                    )}
                  </div>
                ))}
                <button onClick={() => { setMode('new'); setErr('') }} className="flex cursor-pointer flex-col items-center justify-center gap-1 rounded-xl border-2 border-dashed border-border p-4 text-muted-foreground hover:border-primary hover:text-primary">
                  <Plus className="h-10 w-10" /><span className="font-bold">New player</span>
                </button>
              </div>
              {picked && (
                <form className="mt-5 flex items-end gap-3" onSubmit={(e) => { e.preventDefault(); void doLogin() }}>
                  <div className="flex-1"><Label>Enter your 4-digit PIN</Label>
                    <Input type="password" inputMode="numeric" maxLength={4} value={pin} autoFocus onChange={(e) => setPin(e.target.value.replace(/\D/g, ''))} /></div>
                  <Button type="submit" size="lg">Let's go!</Button>
                </form>
              )}
            </>
          )}
          {mode === 'new' && (
            <form className="space-y-4" onSubmit={(e) => { e.preventDefault(); void doCreate() }}>
              <h2 className="text-xl font-extrabold">Create your profile</h2>
              <div><Label>Your name</Label><Input value={name} onChange={(e) => setName(e.target.value)} maxLength={20} placeholder="e.g. Vihaan" /></div>
              <div><Label>Pick your icon</Label>
                <div className="flex flex-wrap gap-2">
                  {AVATARS.map((a) => (
                    <button type="button" key={a} onClick={() => setAvatar(a)} aria-label={`Icon ${a}`}
                      className={cn('h-14 w-14 cursor-pointer rounded-xl border-2 text-3xl', avatar === a ? 'border-primary bg-primary/10' : 'border-border hover:border-primary')}>{a}</button>
                  ))}
                </div></div>
              <div className="grid grid-cols-2 gap-3">
                <div><Label>School year now</Label>
                  <select value={year} onChange={(e) => setYear(Number(e.target.value))} className="h-11 w-full rounded-xl border-2 border-border bg-background px-3">
                    {[3, 4, 5, 6].map((y) => <option key={y} value={y}>Year {y}</option>)}</select></div>
                <div><Label>Make a 4-digit PIN</Label>
                  <Input type="password" inputMode="numeric" maxLength={4} value={newPin} onChange={(e) => setNewPin(e.target.value.replace(/\D/g, ''))} /></div>
              </div>
              <div className="flex gap-3">
                <Button type="submit" size="lg">Start learning</Button>
                {state.profiles.length > 0 && <Button type="button" variant="outline" size="lg" onClick={() => { setMode('pick'); setErr('') }}>Back</Button>}
              </div>
            </form>
          )}
          {err && <p className="mt-3 font-bold text-danger" role="alert">{err}</p>}
        </CardContent></Card>
        <p className="mt-4 text-center text-sm text-muted-foreground">Profiles are saved in this browser only.</p>
      </div>
    </div>
  )
}
