import { Download, Lock, Upload } from 'lucide-react'
import { useRef, useState } from 'react'
import { PageTitle } from '@/components/layout'
import { QuestionCard } from '@/components/question-card'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Input, Label } from '@/components/ui/input'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { EXAMS, QUESTIONS, questionById } from '@/data/questions'
import { SUBJECTS } from '@/data/subjects'
import { TOPICS, topicById } from '@/data/topics'
import { correctAnswerText, isCorrect } from '@/lib/marking'
import { useStore } from '@/lib/store'

export function Gate() {
  const { state, setParentPassword, unlockParent } = useStore()
  const [pw, setPw] = useState('')
  const [pw2, setPw2] = useState('')
  const [err, setErr] = useState('')
  const first = !state.parent
  async function go() {
    setErr('')
    if (first) {
      if (pw.length < 4) return setErr('Use at least 4 characters.')
      if (pw !== pw2) return setErr('The passwords do not match.')
      await setParentPassword(pw)
    } else if (!(await unlockParent(pw))) setErr('Wrong password.')
  }
  return (
    <Card className="mx-auto max-w-md"><CardHeader><CardTitle><Lock className="mr-1 inline h-5 w-5" />Parents only</CardTitle></CardHeader><CardContent>
      <form className="space-y-3" onSubmit={(e) => { e.preventDefault(); void go() }}>
        <p>{first ? 'Set a parent password. You will need it to see answer keys and progress.' : 'Enter the parent password to see answer keys and progress.'}</p>
        <div><Label>Password</Label><Input type="password" value={pw} onChange={(e) => setPw(e.target.value)} autoFocus /></div>
        {first && <div><Label>Repeat password</Label><Input type="password" value={pw2} onChange={(e) => setPw2(e.target.value)} /></div>}
        {err && <p className="font-bold text-danger" role="alert">{err}</p>}
        <Button type="submit">{first ? 'Set password' : 'Unlock'}</Button>
      </form>
    </CardContent></Card>
  )
}

export default function ParentPage() {
  const { parentUnlocked, lockParent, state, exportData, importData } = useStore()
  const [setId, setSetId] = useState('topic:' + (TOPICS.find((t) => QUESTIONS.some((q) => q.topicId === t.id))?.id ?? ''))
  const file = useRef<HTMLInputElement>(null)
  if (!parentUnlocked) return (<><PageTitle emoji="🔒" title="Parents area" /><Gate /></>)

  const [kind, ref] = setId.split(':')
  const ids = kind === 'exam' ? EXAMS.find((e) => e.id === ref)?.questionIds ?? [] : QUESTIONS.filter((q) => q.topicId === ref).map((q) => q.id)
  const qs = ids.map(questionById).filter(Boolean)

  function download() {
    const url = URL.createObjectURL(new Blob([exportData()], { type: 'application/json' }))
    const a = document.createElement('a'); a.href = url; a.download = 'brainy11-backup.json'; a.click(); URL.revokeObjectURL(url)
  }

  return (
    <>
      <PageTitle emoji="🔓" title="Parents area" sub="Answer keys, progress and backups." />
      <div className="mb-4"><Button variant="outline" size="sm" onClick={lockParent}><Lock className="h-4 w-4" /> Lock again</Button></div>
      <Tabs defaultValue="keys">
        <TabsList><TabsTrigger value="keys">Answer keys</TabsTrigger><TabsTrigger value="progress">Progress</TabsTrigger><TabsTrigger value="data">Backup</TabsTrigger></TabsList>
        <TabsContent value="keys">
          <Card><CardContent className="space-y-4 pt-5">
            <div className="max-w-md"><Label>Choose a practice set or exam</Label>
              <select value={setId} onChange={(e) => setSetId(e.target.value)} className="h-11 w-full rounded-xl border-2 border-border bg-background px-3">
                <optgroup label="Practice by topic">{SUBJECTS.flatMap((s) => TOPICS.filter((t) => t.subject === s.id && QUESTIONS.some((q) => q.topicId === t.id)).map((t) => <option key={t.id} value={`topic:${t.id}`}>{s.short}: {t.name}</option>))}</optgroup>
                <optgroup label="Mock exams">{EXAMS.map((e) => <option key={e.id} value={`exam:${e.id}`}>{e.title}</option>)}</optgroup>
              </select></div>
            <div className="space-y-5">
              {qs.map((q, i) => q && (
                <div key={q.id} className="rounded-xl border-2 border-border p-4">
                  <QuestionCard q={q} number={i + 1} value="" showKey />
                  <div className="mt-3 rounded-lg bg-success/10 p-3"><b>Answer: {correctAnswerText(q)}</b><p>{q.explanation}</p></div>
                </div>
              ))}
            </div>
          </CardContent></Card>
        </TabsContent>
        <TabsContent value="progress">
          <div className="space-y-4">
            {state.profiles.map((p) => {
              const at = state.attempts.filter((a) => a.profileId === p.id).reverse()
              return (
                <Card key={p.id}><CardHeader><CardTitle>{p.avatar} {p.name}</CardTitle></CardHeader><CardContent>
                  {at.length === 0 ? <p className="text-muted-foreground">No attempts yet.</p> : (
                    <div className="overflow-x-auto"><table className="w-full text-left text-sm">
                      <thead><tr className="border-b-2 border-border"><th className="py-2">When</th><th>What</th><th>Score</th><th>Weak topics</th></tr></thead>
                      <tbody>{at.map((a) => {
                        const res = a.questionIds.map((id) => ({ q: questionById(id)!, ok: isCorrect(questionById(id)!, a.answers[id]) }))
                        const weak = [...new Set(res.filter((r) => !r.ok).map((r) => topicById(r.q.topicId)?.name))].join(', ')
                        return <tr key={a.id} className="border-b border-border"><td className="py-2">{new Date(a.finishedAt).toLocaleDateString('en-GB')}</td><td>{a.title}</td>
                          <td><Badge variant="success">{res.filter((r) => r.ok).length}/{res.length}</Badge></td><td>{weak || 'none'}</td></tr>
                      })}</tbody></table></div>
                  )}
                </CardContent></Card>
              )
            })}
          </div>
        </TabsContent>
        <TabsContent value="data">
          <Card><CardContent className="space-y-3 pt-5">
            <p>Exam and practice results, the study plan, spellings and saved words are saved to your child's account, so they are there on any device they sign in on. The parent password is kept in this browser only. You can also download a backup file of what is on this device.</p>
            <div className="flex flex-wrap gap-3">
              <Button onClick={download}><Download className="h-4 w-4" /> Download backup</Button>
              <Button variant="outline" onClick={() => file.current?.click()}><Upload className="h-4 w-4" /> Restore from backup</Button>
              <input ref={file} type="file" accept="application/json" hidden onChange={async (e) => {
                const f = e.target.files?.[0]; if (!f) return
                if (confirm('Replace all current data with this backup?')) alert(importData(await f.text()) ? 'Restored!' : 'That file could not be read.')
                e.target.value = ''
              }} />
            </div>
          </CardContent></Card>
        </TabsContent>
      </Tabs>
    </>
  )
}
