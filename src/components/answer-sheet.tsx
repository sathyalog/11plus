import { FigureSvg } from '@/components/figure'
import { QuestionCard } from '@/components/question-card'
import { Card, CardContent } from '@/components/ui/card'
import type { Question } from '@/data/types'

const letter = (i: number) => String.fromCharCode(65 + i)

/** The question as it appears in a test booklet: the options can be read but not answered here. */
export function BookletQuestion({ q, number }: { q: Question; number: number }) {
  return (
    <div className="space-y-4">
      {/* prompt, passage and pictures, without the answer buttons */}
      <QuestionCard q={{ ...q, type: 'mcq', options: [] }} number={number} value="" />
      {q.type === 'mcq' ? (
        <ol className="grid gap-2 sm:grid-cols-2">
          {q.options?.map((o, i) => (
            <li key={i} className="flex items-center gap-3 rounded-xl border border-border p-3">
              <b>{letter(i)}</b>
              {typeof o === 'string' ? <span>{o}</span> : <span className="rounded-lg bg-white p-0.5"><FigureSvg figure={o} size={60} /></span>}
            </li>
          ))}
        </ol>
      ) : <p className="font-bold text-muted-foreground">Write your answer on the answer sheet.</p>}
    </div>
  )
}

/** The separate answer sheet: one row per question, with a circle to shade for each option. */
export function AnswerSheet({ qs, answers, flags, onChange, onGo }: {
  qs: Question[]; answers: Record<string, string>; flags: string[]
  onChange: (id: string, value: string) => void; onGo: (index: number) => void
}) {
  return (
    <Card><CardContent className="pt-5">
      <h2 className="text-lg font-black">Answer sheet</h2>
      <p className="mb-3 text-sm text-muted-foreground">Shade one circle for each question. Check that the number matches the question. Tap a shaded circle to rub it out.</p>
      <div className="max-h-[60vh] space-y-1 overflow-y-auto pr-1">
        {qs.map((q, n) => (
          <div key={q.id} className="flex items-center gap-2 border-b border-border/60 py-1.5">
            <button type="button" onClick={() => onGo(n)} aria-label={`Read question ${n + 1}`} className="w-9 shrink-0 cursor-pointer text-right font-black">{n + 1}{flags.includes(q.id) ? '⚑' : ''}</button>
            {q.type === 'mcq' ? q.options?.map((_, i) => {
              const on = answers[q.id] === String(i)
              return (
                <button key={i} type="button" aria-pressed={on} aria-label={`Question ${n + 1}, answer ${letter(i)}`} onClick={() => onChange(q.id, on ? '' : String(i))}
                  className={`flex h-9 w-9 shrink-0 cursor-pointer items-center justify-center rounded-full border-2 text-sm font-bold ${on ? 'border-foreground bg-foreground text-background' : 'border-border hover:border-primary'}`}>{letter(i)}</button>
              )
            }) : (
              <input value={answers[q.id] ?? ''} onChange={(e) => onChange(q.id, e.target.value)} aria-label={`Question ${n + 1}, written answer`} autoComplete="off" autoCorrect="off" autoCapitalize="off" spellCheck={false}
                className="h-9 min-w-0 flex-1 rounded-lg border-2 border-border bg-background px-2 font-bold" placeholder="write answer" />
            )}
          </div>
        ))}
      </div>
    </CardContent></Card>
  )
}
