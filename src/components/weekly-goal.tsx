import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { DEFAULT_GOAL, weekly } from '@/lib/goal'
import { useStore } from '@/lib/store'

export function WeeklyGoal() {
  const { me, state, updateProfile } = useStore()
  if (!me) return null
  const goal = me.weekGoal ?? DEFAULT_GOAL
  const { done, stars } = weekly(state.attempts.filter((a) => a.profileId === me.id), me.spellRuns, goal)
  const left = Math.max(0, goal - done)
  return (
    <Card className="mt-4"><CardHeader><CardTitle>⭐ My week</CardTitle></CardHeader><CardContent className="space-y-3">
      <div className="flex flex-wrap items-center gap-2" role="img" aria-label={`${done} of ${goal} sessions done this week`}>
        {Array.from({ length: goal }, (_, i) => (
          <span key={i} className={`flex h-11 w-11 items-center justify-center rounded-full border-2 text-xl ${i < done ? 'border-[#ffd166] bg-[#ffd166]/20' : 'border-dashed border-border'}`}>{i < done ? '🚀' : ''}</span>
        ))}
      </div>
      <p className="font-bold">{left === 0 ? 'You did it! You earned a star this week. 🌟' : `${done} of ${goal} sessions done. ${left} more to earn a star!`}</p>
      <p className="text-sm text-muted-foreground">A session is a practice set, a mock exam (at least 5 questions answered) or a spelling round. The week starts on Monday.</p>
      <div className="flex flex-wrap items-center justify-between gap-2 text-sm">
        <span className="font-bold">My stars: {stars === 0 ? 'none yet' : stars <= 12 ? '🌟'.repeat(stars) : `🌟 × ${stars}`}</span>
        <label className="flex items-center gap-2">Sessions a week
          <select value={goal} onChange={(e) => updateProfile({ weekGoal: Number(e.target.value) })} className="rounded-lg border-2 border-border bg-background px-2 py-1 font-bold">
            {[2, 3, 4, 5, 6, 7].map((n) => <option key={n}>{n}</option>)}
          </select>
        </label>
      </div>
    </CardContent></Card>
  )
}
