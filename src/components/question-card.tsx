import { Check, X } from 'lucide-react'
import type { Choice, Question } from '@/data/types'
import { SOURCES } from '@/data/sources'
import { cn } from '@/lib/utils'
import { FigureBox, FigureSvg } from './figure'
import { Input } from './ui/input'

function Visual({ q }: { q: Question }) {
  const f = q.figures
  if (!f?.length) return null
  if (q.layout === 'grid2') {
    return (
      <div className="inline-grid grid-cols-2 gap-2 rounded-xl border-2 border-border bg-muted/40 p-2">
        <FigureBox figure={f[0]} /><FigureBox figure={f[1]} /><FigureBox figure={f[2]} /><FigureBox unknown />
      </div>
    )
  }
  if (q.layout === 'analogy') {
    const t = 'text-sm font-bold text-muted-foreground'
    return (
      <div className="flex flex-wrap items-center gap-2">
        <FigureBox figure={f[0]} /><span className={t}>is to</span><FigureBox figure={f[1]} /><span className={t}>as</span><FigureBox figure={f[2]} /><span className={t}>is to</span><FigureBox unknown />
      </div>
    )
  }
  return (
    <div className="flex flex-wrap items-end gap-2">
      {f.map((x, i) => <FigureBox key={i} figure={x} />)}
      {q.missingLast && <FigureBox unknown />}
    </div>
  )
}

function ChoiceView({ c }: { c: Choice }) {
  return typeof c === 'string' ? <span className="text-base font-semibold">{c}</span> : <span className="rounded-lg bg-white p-0.5"><FigureSvg figure={c} size={60} /></span>
}

function Citation({ q }: { q: Question }) {
  const list = (q.sources ?? []).map((k) => SOURCES[k]).filter(Boolean)
  if (!list.length) return null
  return (
    <p className="text-[10px] leading-snug text-muted-foreground/70">
      Source: {list.map((s, i) => <span key={s.url + i}>{i > 0 && '; '}<a href={s.url} target="_blank" rel="noreferrer" className="underline decoration-dotted hover:text-primary">{s.label}</a></span>)}
    </p>
  )
}

interface Props {
  q: Question
  number?: number
  value: string
  onChange?: (v: string) => void
  /** review mode shows right/wrong colours and explanation (exam review, parent view) */
  review?: boolean
  showKey?: boolean
}

export function QuestionCard({ q, number, value, onChange, review, showKey }: Props) {
  const correctIdx = q.type === 'mcq' ? Number(q.answer) : -1
  const textOk = q.type === 'text' && value.toLowerCase().replace(/[^a-z0-9]/g, '') === q.answer.toLowerCase().replace(/[^a-z0-9]/g, '')
  return (
    <div className="space-y-4">
      {q.passage && <div className="whitespace-pre-line rounded-xl border border-secondary/40 bg-secondary/10 p-4 text-base leading-relaxed">{q.passage}</div>}
      <div className="flex gap-3">
        {number !== undefined && <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-primary text-sm font-extrabold text-primary-foreground">{number}</div>}
        <p className="pt-0.5 text-lg font-bold">{q.prompt}</p>
      </div>
      <Visual q={q} />
      <Citation q={q} />
      {q.type === 'mcq' && (
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
          {q.options!.map((c, i) => {
            const selected = value === String(i)
            const isRight = i === correctIdx
            return (
              <button
                key={i} type="button" disabled={!onChange}
                onClick={() => onChange?.(String(i))}
                className={cn(
                  'flex min-h-14 cursor-pointer items-center gap-3 rounded-xl border-2 bg-background px-3 py-2 text-left transition',
                  onChange && 'hover:border-primary',
                  selected && !review && 'border-primary bg-primary/10',
                  review && isRight && 'border-success bg-success/10',
                  review && selected && !isRight && 'border-danger bg-danger/10',
                  !selected && !(review && isRight) && 'border-border',
                  showKey && !review && isRight && 'border-success bg-success/10',
                )}
              >
                <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-muted text-sm font-extrabold">{String.fromCharCode(65 + i)}</span>
                <ChoiceView c={c} />
                {review && isRight && <Check className="ml-auto h-5 w-5 text-success" />}
                {review && selected && !isRight && <X className="ml-auto h-5 w-5 text-danger" />}
              </button>
            )
          })}
        </div>
      )}
      {q.type === 'text' && (
        <div className="max-w-sm">
          <Input
            value={value} disabled={!onChange} placeholder="Type your answer"
            onChange={(e) => onChange?.(e.target.value)}
            className={cn(review && (textOk ? 'border-success bg-success/10' : 'border-danger bg-danger/10'))}
          />
          {review && !textOk && <p className="mt-1 text-sm font-bold text-success">Correct answer: {q.answer.toUpperCase()}</p>}
        </div>
      )}
    </div>
  )
}
