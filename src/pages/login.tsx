import { useState } from 'react'
import { Navigate, useNavigate } from 'react-router-dom'
import { Button } from '@/components/ui/button'
import { Card, CardContent } from '@/components/ui/card'
import { Input, Label } from '@/components/ui/input'
import { AVATARS, useStore } from '@/lib/store'
import { cn } from '@/lib/utils'

const LAST_NAME = 'brainy11:lastname'

export default function LoginPage() {
  const { me, ready, login, setAvatar } = useStore()
  const nav = useNavigate()
  const [name, setName] = useState(() => localStorage.getItem(LAST_NAME) ?? '')
  const [pin, setPin] = useState('')
  const [err, setErr] = useState('')
  const [busy, setBusy] = useState(false)
  /** after a first sign-in the child picks an icon before going on */
  const [choosing, setChoosing] = useState(false)
  const [avatar, setPicked] = useState(AVATARS[0])

  if (ready && me && !choosing) return <Navigate to="/" replace />

  async function doLogin() {
    setErr(''); setBusy(true)
    const res = await login(name.trim(), pin)
    setBusy(false)
    if (!res.ok) { setErr(res.error); setPin(''); return }
    localStorage.setItem(LAST_NAME, name.trim())
    if (res.needsAvatar) setChoosing(true)
    else nav('/')
  }
  async function saveIcon() {
    setBusy(true)
    try { await setAvatar(avatar); nav('/') } catch { setErr('Could not save your icon. Please try again.') }
    setBusy(false)
  }

  return (
    <div className="flex min-h-screen items-center justify-center bg-gradient-to-br from-primary/15 via-background to-secondary/30 p-4">
      <div className="w-full max-w-xl">
        <div className="mb-6 text-center">
          <div className="text-6xl">🎓</div>
          <h1 className="text-4xl font-black text-primary">Brainy 11+</h1>
          <p className="text-lg text-muted-foreground">Learn it. Practise it. Ace the exam.</p>
        </div>
        <Card><CardContent className="p-6">
          {!choosing ? (
            <form className="space-y-4" onSubmit={(e) => { e.preventDefault(); void doLogin() }}>
              <h2 className="text-xl font-extrabold">Who is learning today?</h2>
              <div><Label>Your name</Label>
                <Input value={name} autoFocus maxLength={30} autoComplete="username" onChange={(e) => setName(e.target.value)} placeholder="e.g. Vihaan" /></div>
              <div><Label>Your 4-digit PIN</Label>
                <Input type="password" inputMode="numeric" maxLength={4} value={pin} autoComplete="current-password" onChange={(e) => setPin(e.target.value.replace(/\D/g, ''))} /></div>
              <Button type="submit" size="lg" disabled={busy || !name.trim() || pin.length !== 4}>{busy ? 'Checking…' : "Let's go!"}</Button>
            </form>
          ) : (
            <div className="space-y-4">
              <h2 className="text-xl font-extrabold">Welcome! Pick your icon</h2>
              <div className="flex flex-wrap gap-2">
                {AVATARS.map((a) => (
                  <button type="button" key={a} onClick={() => setPicked(a)} aria-label={`Icon ${a}`}
                    className={cn('h-14 w-14 cursor-pointer rounded-xl border-2 text-3xl', avatar === a ? 'border-primary bg-primary/10' : 'border-border hover:border-primary')}>{a}</button>
                ))}
              </div>
              <Button size="lg" disabled={busy} onClick={() => void saveIcon()}>{busy ? 'Saving…' : 'Start learning'}</Button>
            </div>
          )}
          {err && <p className="mt-3 font-bold text-danger" role="alert">{err}</p>}
        </CardContent></Card>
        <p className="mt-4 text-center text-sm text-muted-foreground">Ask a parent if you need a PIN. Your progress is saved safely online.</p>
      </div>
    </div>
  )
}
