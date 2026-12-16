import { TOPIC_SOURCES } from '../sources'
import type { Question } from '../types'
import { mcq, text } from './helpers'

/**
 * Maths questions for the five chapters. The topics and methods follow BBC Bitesize KS2 Maths and the GOV.UK national curriculum
 * (see data/sources.ts). Every number in an answer or in a worked explanation is calculated by this file, never typed by hand, and the
 * working-out text is cross-checked against the real result, so a wrong answer cannot slip in. If anything does not add up the file
 * throws an error when the app loads and the problem is caught straight away.
 */

// ───────── helpers ─────────
const f = (n: number): string => { const s = Math.abs(n).toString().replace(/\B(?=(\d{3})+(?!\d))/g, ','); return n < 0 ? `-${s}` : s }
const digits = (n: number) => String(n).split('').map(Number)
const PLACE = ['ones', 'tens', 'hundreds', 'thousands', 'ten-thousands']
const cap = (s: string) => s[0].toUpperCase() + s.slice(1)
const gcd = (a: number, b: number): number => (b === 0 ? a : gcd(b, a % b))
const factorsOf = (n: number) => Array.from({ length: n }, (_, i) => i + 1).filter((i) => n % i === 0)
const must = (ok: boolean, msg: string) => { if (!ok) throw new Error(`maths question check failed: ${msg}`) }

const noCarryAdd = (a: number, b: number) => { const da = digits(a).reverse(), db = digits(b).reverse(); return da.reduce((s, x, i) => s + ((x + (db[i] ?? 0)) % 10) * 10 ** i, 0) }
const noExchangeSub = (a: number, b: number) => { const da = digits(a).reverse(), db = digits(b).reverse(); return da.reduce((s, x, i) => s + Math.abs(x - (db[i] ?? 0)) * 10 ** i, 0) }
const noCarryMul = (a: number, m: number) => digits(a).reverse().reduce((s, x, i) => s + ((x * m) % 10) * 10 ** i, 0)

function addWorking(a: number, b: number): string {
  const da = digits(a).reverse(), db = digits(b).reverse(), n = Math.max(da.length, db.length)
  let carry = 0, val = 0
  const steps: string[] = []
  for (let i = 0; i < n; i++) {
    const x = da[i] ?? 0, y = db[i] ?? 0, t = x + y + carry
    steps.push(`${cap(PLACE[i])}: ${x} + ${y}${carry ? ' + 1' : ''} = ${t}${t >= 10 ? `, write ${t % 10} and carry 1` : ''}`)
    val += (t % 10) * 10 ** i
    carry = t >= 10 ? 1 : 0
  }
  if (carry) val += 10 ** n
  must(val === a + b, `add ${a}+${b}`)
  return `${steps.join('. ')}${carry ? '. The carried 1 becomes a new digit' : ''}. Answer: ${f(a + b)}.`
}

function subWorking(a: number, b: number): string {
  const top = digits(a).reverse(), bot = digits(b).reverse(), res: number[] = [], steps: string[] = []
  for (let i = 0; i < top.length; i++) {
    const y = bot[i] ?? 0
    if (top[i] < y) {
      let j = i + 1
      while (top[j] === 0) j++
      top[j] -= 1
      for (let k = j - 1; k > i; k--) top[k] = 9
      const before = top[i]
      top[i] += 10
      steps.push(`${cap(PLACE[i])}: ${before} is smaller than ${y}, so exchange from the ${PLACE[j]}${j > i + 1 ? ' (the zeros in between become 9)' : ''}: ${top[i]} − ${y} = ${top[i] - y}`)
    } else steps.push(`${cap(PLACE[i])}: ${top[i]} − ${y} = ${top[i] - y}`)
    res.push(top[i] - y)
  }
  must(Number(res.slice().reverse().join('')) === a - b, `sub ${a}-${b}`)
  return `${steps.join('. ')}. Answer: ${f(a - b)}. Check: ${f(a - b)} + ${f(b)} = ${f(a)}.`
}

function mulWorking(a: number, m: number): string {
  const ds = digits(a), parts = ds.map((d, i) => d * 10 ** (ds.length - 1 - i)).filter((v) => v > 0)
  must(parts.reduce((s, v) => s + v, 0) === a, `partition ${a}`)
  return `Partition ${f(a)} into ${parts.map(f).join(' + ')}. ${parts.map((p) => `${f(p)} × ${m} = ${f(p * m)}`).join('; ')}. Add: ${parts.map((p) => f(p * m)).join(' + ')} = ${f(a * m)}.`
}

function divWorking(a: number, d: number): string {
  let rem = 0
  const q: number[] = [], steps: string[] = []
  for (const dig of digits(a)) {
    const cur = rem * 10 + dig, qd = Math.floor(cur / d), r = cur % d
    q.push(qd)
    steps.push(`${cur} ÷ ${d} = ${qd}${r ? ` remainder ${r}` : ''}`)
    rem = r
  }
  must(Number(q.join('')) === Math.floor(a / d) && rem === a % d, `div ${a}/${d}`)
  const quo = Math.floor(a / d)
  return `Short division from the left: ${steps.join('; ')}. Answer: ${f(quo)}${rem ? ` remainder ${rem}` : ''}. Check: ${f(quo)} × ${d}${rem ? ` + ${rem}` : ''} = ${f(a)}.`
}

const ONES = ['zero', 'one', 'two', 'three', 'four', 'five', 'six', 'seven', 'eight', 'nine', 'ten', 'eleven', 'twelve', 'thirteen', 'fourteen', 'fifteen', 'sixteen', 'seventeen', 'eighteen', 'nineteen']
const TENS = ['', '', 'twenty', 'thirty', 'forty', 'fifty', 'sixty', 'seventy', 'eighty', 'ninety']
function words(n: number): string {
  if (n < 20) return ONES[n]
  if (n < 100) return TENS[Math.floor(n / 10)] + (n % 10 ? `-${ONES[n % 10]}` : '')
  if (n < 1000) return `${ONES[Math.floor(n / 100)]} hundred${n % 100 ? ` and ${words(n % 100)}` : ''}`
  const r = n % 1000
  return `${ONES[Math.floor(n / 1000)]} thousand${r ? (r < 100 ? ' and ' : ', ') + words(r) : ''}`
}

const ROM: [number, string][] = [[1000, 'M'], [900, 'CM'], [500, 'D'], [400, 'CD'], [100, 'C'], [90, 'XC'], [50, 'L'], [40, 'XL'], [10, 'X'], [9, 'IX'], [5, 'V'], [4, 'IV'], [1, 'I']]
const toRoman = (n: number) => { let s = ''; for (const [v, r] of ROM) while (n >= v) { s += r; n -= v } return s }
const fromRoman = (s: string) => { const val: Record<string, number> = { I: 1, V: 5, X: 10, L: 50, C: 100, D: 500, M: 1000 }; let t = 0; for (let i = 0; i < s.length; i++) { const a = val[s[i]], b = val[s[i + 1]] ?? 0; t += a < b ? -a : a } return t }
const rom = (n: number) => { const r = toRoman(n); must(fromRoman(r) === n, `roman ${n}`); return r }

const roundTo = (n: number, base: number) => Math.floor((n + base / 2) / base) * base

/** A question bank for one topic. Ids are ma-<abbr>-<n>. The right answer is moved to a mixed-up place. */
function bank(topic: string, abbr: string) {
  const out: Question[] = []
  let n = 0
  const place = () => ((n * 2654435761) >>> 0) % 4
  /** multiple choice: correct answer, plus wrong answers (the first three different ones are used) */
  const mc = (prompt: string, correct: string, wrong: string[], why: string) => {
    n++
    const uniq = [...new Set(wrong)].filter((w) => w !== correct)
    must(uniq.length >= 3, `${abbr}-${n} needs 3 different wrong answers (${prompt})`)
    const p = place()
    const options = uniq.slice(0, 3)
    options.splice(p, 0, correct)
    out.push(mcq(`ma-${abbr}-${n}`, topic, 'maths', prompt, options, p, why))
  }
  /** multiple choice where a rule decides which options are right. Exactly one option must satisfy it. */
  const pick = (prompt: string, options: string[], right: (o: string) => boolean, why: string) => {
    const good = options.filter(right)
    must(good.length === 1, `${abbr}-${n + 1} must have exactly one right option, found ${good.length} (${prompt})`)
    mc(prompt, good[0], options.filter((o) => o !== good[0]), why)
  }
  const tx = (prompt: string, answer: string, why: string) => { n++; out.push(text(`ma-${abbr}-${n}`, topic, 'maths', prompt, answer, why)) }
  return { out, mc, pick, tx }
}

const near = (c: number, ...d: number[]) => d.map((x) => c + x).filter((x) => x > 0 && x !== c).map(f)

// ───────── ARITHMETIC ─────────
const ar = (() => {
  const b = bank('arithmetic', 'ar')
  const add = (x: number, y: number) => b.mc(`Work out ${f(x)} + ${f(y)}`, f(x + y), [f(noCarryAdd(x, y)), ...near(x + y, 10, -10, 100, -100)], addWorking(x, y))
  const sub = (x: number, y: number) => b.mc(`Work out ${f(x)} − ${f(y)}`, f(x - y), [f(noExchangeSub(x, y)), ...near(x - y, 10, -10, 100, -100)], subWorking(x, y))
  add(478, 256); add(369, 487); add(5718, 2694); add(6785, 2648)
  sub(502, 267); sub(743, 586); sub(6005, 2478); sub(7254, 3899)
  b.tx(`Work out ${f(3846)} + ${f(1975)}`, String(3846 + 1975), addWorking(3846, 1975))
  b.tx(`Work out ${f(9000)} − ${f(4356)}`, String(9000 - 4356), subWorking(9000, 4356))
  b.tx(`Work out ${f(6000)} − ${f(2748)}`, String(6000 - 2748), subWorking(6000, 2748))
  b.mc('A school library has 1,248 books. It buys 376 more. How many books does it have now?', f(1248 + 376), [f(1248 - 376), ...near(1248 + 376, 100, -100, 10)], `"Buys more" means add. ${addWorking(1248, 376)}`)
  b.mc('Sam walks 5,420 m on Saturday and 3,897 m on Sunday. How much further did he walk on Saturday?', `${f(5420 - 3897)} m`, [`${f(5420 + 3897)} m`, `${f(noExchangeSub(5420, 3897))} m`, `${f(5420 - 3897 + 100)} m`], `"How much further" means subtract. ${subWorking(5420, 3897)}`)
  b.pick('Which calculation could you use to check that 6,205 − 3,478 = 2,727?', ['2,727 + 3,478 = 6,205', '6,205 + 3,478 = 2,727', '3,478 − 2,727 = 6,205', '2,727 − 3,478 = 6,205'],
    (o) => o === '2,727 + 3,478 = 6,205' && 2727 + 3478 === 6205 && 6205 - 3478 === 2727, 'Adding the answer to the number you took away should give the starting number back: 2,727 + 3,478 = 6,205. ✓')
  b.mc('Which is the best estimate for 4,562 + 2,379?', f(roundTo(4562, 1000) + roundTo(2379, 1000)), [f(6000), f(8000), f(9000)], `Round each number to the nearest 1,000: 4,562 ≈ 5,000 and 2,379 ≈ 2,000. 5,000 + 2,000 = 7,000. The exact answer is ${f(4562 + 2379)}, which is close.`)
  add(386, 547); add(7396, 1875); add(2468, 3759); sub(812, 495); sub(5031, 2764); sub(9402, 6718)
  b.tx(`Work out ${f(5689)} + ${f(2734)}`, String(5689 + 2734), addWorking(5689, 2734))
  b.tx(`Work out ${f(7000)} − ${f(3645)}`, String(7000 - 3645), subWorking(7000, 3645))
  b.mc('A shop sold 2,475 apples on Monday and 1,938 on Tuesday. How many apples were sold altogether?', f(2475 + 1938), [f(2475 - 1938), ...near(2475 + 1938, 100, -100, 10)], `"Altogether" means add. ${addWorking(2475, 1938)}`)
  b.mc('A train journey is 8,300 m. After 4,675 m the train stops. How much further does it have to go?', `${f(8300 - 4675)} m`, [`${f(8300 + 4675)} m`, `${f(noExchangeSub(8300, 4675))} m`, `${f(8300 - 4675 + 100)} m`], `"How much further" means subtract. ${subWorking(8300, 4675)}`)
  return b.out
})()

// ───────── MULTIPLICATION ─────────
const mu = (() => {
  const b = bank('multiplication', 'mu')
  const mul = (x: number, m: number) => b.mc(`Work out ${f(x)} × ${m}`, f(x * m), [f(noCarryMul(x, m)), ...near(x * m, 10, -10, 100, -100, 1000)], mulWorking(x, m))
  mul(126, 4); mul(347, 6); mul(508, 7); mul(285, 8); mul(419, 5)
  mul(1215, 4); mul(2306, 3); mul(1478, 6); mul(3125, 8)
  b.tx(`Work out ${f(234)} × 7`, String(234 * 7), mulWorking(234, 7))
  b.tx(`Work out ${f(1356)} × 3`, String(1356 * 3), mulWorking(1356, 3))
  b.mc('A box holds 235 pencils. How many pencils are in 6 boxes?', f(235 * 6), [...near(235 * 6, 10, -10, 100, 1000)], `6 groups of 235 means multiply: ${mulWorking(235, 6)}`)
  b.mc('There are 1,125 stickers on each sheet. How many stickers are on 4 sheets?', f(1125 * 4), [...near(1125 * 4, 100, -100, 10, 1000)], `${mulWorking(1125, 4)}`)
  b.mc('Which is the best estimate for 4,086 × 6?', f(4000 * 6), [f(2400), f(240000), f(30000)], `Round 4,086 to 4,000. 4,000 × 6 = 24,000. The exact answer is ${f(4086 * 6)}.`)
  mul(163, 5); mul(472, 3); mul(609, 8); mul(2431, 4); mul(1907, 5); mul(3264, 2)
  b.tx(`Work out ${f(2718)} × 3`, String(2718 * 3), mulWorking(2718, 3))
  b.tx(`Work out ${f(486)} × 9`, String(486 * 9), mulWorking(486, 9))
  b.mc('A bus carries 48 passengers. How many passengers can 7 buses carry?', f(48 * 7), near(48 * 7, 10, -10, 7, 100), `7 groups of 48: ${mulWorking(48, 7)}`)
  b.mc('A packet has 1,250 beads. How many beads are in 6 packets?', f(1250 * 6), near(1250 * 6, 100, -100, 10, 1000), mulWorking(1250, 6))
  return b.out
})()

// ───────── TIMES TABLES ─────────
const tt = (() => {
  const b = bank('times-tables', 'tt')
  const mul = (x: number, y: number) => b.mc(`What is ${x} × ${y}?`, String(x * y), near(x * y, y, -y, x, -x, 1, -1).map((s) => s.replace(/,/g, '')), x === y ? `${x} × ${y} = ${x * y}, so ${x * y} ÷ ${x} = ${x}.` : `${x} × ${y} = ${x * y}. Also ${y} × ${x} = ${x * y}, ${x * y} ÷ ${x} = ${y} and ${x * y} ÷ ${y} = ${x}.`)
  mul(7, 8); mul(6, 9); mul(8, 8); mul(6, 7)
  b.tx('What is 9 × 9?', String(81), '9 × 10 = 90, take away one 9: 90 − 9 = 81.')
  b.tx('What is 7 × 7?', String(49), '7 × 7 = 49. (5 × 7 = 35 and 2 × 7 = 14. 35 + 14 = 49.)')
  b.tx('What is 8 × 9?', String(72), '8 × 10 = 80, take away one 8: 80 − 8 = 72.')
  const div = (t: number, d: number) => b.mc(`What is ${t} ÷ ${d}?`, String(t / d), near(t / d, 1, -1, 2, -2).map((s) => s.replace(/,/g, '')), `Think of the ${d} times table: ${d} × ${t / d} = ${t}, so ${t} ÷ ${d} = ${t / d}.`)
  div(63, 9); div(48, 6); div(72, 8); div(56, 7)
  b.tx('What is 54 ÷ 6?', String(54 / 6), '6 × 9 = 54, so 54 ÷ 6 = 9.')
  b.mc('Find the missing number: □ × 7 = 42', String(42 / 7), ['5', '7', '8'], `42 ÷ 7 = 6, because 7 × 6 = 42.`)
  b.mc('Find the missing number: 9 × □ = 81', '9', ['8', '10', '7'], '9 × 9 = 81.')
  b.pick('Which of these numbers is NOT in the 6 times table?', ['24', '36', '40', '54'], (o) => Number(o) % 6 !== 0, '6 × 4 = 24, 6 × 6 = 36 and 6 × 9 = 54. There is no whole number × 6 that makes 40, because 6 × 6 = 36 and 6 × 7 = 42.')
  b.pick('Which calculation has the same answer as 7 × 6?', ['6 × 7', '7 × 7', '6 × 6', '7 + 6'], (o) => o === '6 × 7' && 6 * 7 === 7 * 6, 'Multiplying can be done in either order. 7 × 6 = 42 and 6 × 7 = 42.')
  b.mc('Each of 8 children has 7 stickers. How many stickers are there altogether?', String(8 * 7), ['54', '63', '48'], `8 groups of 7: 8 × 7 = ${8 * 7}.`)
  b.mc('Eggs are sold in boxes of 6. Mia buys 9 boxes. How many eggs does she buy?', String(6 * 9), ['56', '63', '45'], `9 × 6 = ${6 * 9}. (10 × 6 = 60, take away 6.)`)
  b.mc('Use 10 × 7 = 70 to help you work out 9 × 7.', String(9 * 7), ['61', '65', '77'], `9 × 7 is one 7 less than 10 × 7: 70 − 7 = ${9 * 7}.`)
  mul(9, 7); mul(6, 8); mul(7, 9); mul(8, 6); mul(4, 9); mul(7, 6)
  div(81, 9); div(42, 7); div(64, 8); div(36, 6); div(45, 9)
  b.tx('What is 8 × 6?', String(48), '8 × 6 = 48. (5 × 6 = 30 and 3 × 6 = 18. 30 + 18 = 48.)')
  b.tx('What is 7 × 9?', String(63), '7 × 10 = 70, take away one 7: 70 − 7 = 63.')
  b.mc('Find the missing number: □ × 8 = 56', '7', ['6', '8', '9'], '56 ÷ 8 = 7, because 8 × 7 = 56.')
  b.mc('Find the missing number: 6 × □ = 48', '8', ['7', '9', '6'], '48 ÷ 6 = 8, because 6 × 8 = 48.')
  b.mc('There are 9 rows of 8 chairs. How many chairs are there?', String(72), ['63', '81', '64'], '9 × 8 = 72. (10 × 8 = 80, take away 8.)')
  return b.out
})()

// ───────── DIVISION ─────────
const dv = (() => {
  const b = bank('division', 'dv')
  const exact = (x: number, d: number) => { must(x % d === 0, `exact ${x}/${d}`); b.mc(`Work out ${f(x)} ÷ ${d}`, f(x / d), near(x / d, 1, -1, 10, -10, 100), divWorking(x, d)) }
  exact(756, 6); exact(3648, 4); exact(584, 2); exact(906, 3); exact(735, 7); exact(1284, 6); exact(5208, 8); exact(7203, 7)
  b.tx(`Work out ${f(2430)} ÷ 5`, String(2430 / 5), divWorking(2430, 5))
  b.tx(`Work out ${f(9036)} ÷ 9`, String(9036 / 9), divWorking(9036, 9))
  const rem = (x: number, d: number) => {
    const q = Math.floor(x / d), r = x % d
    b.mc(`Work out ${f(x)} ÷ ${d}. Give the answer with a remainder.`, `${f(q)} r${r}`, [`${f(q)} r${r + 1}`, `${f(q + 1)} r${r}`, `${f(q - 1)} r${r}`], divWorking(x, d))
  }
  rem(157, 5); rem(2345, 6); rem(829, 4)
  b.mc('There are 245 cupcakes. They are packed in boxes of 4. How many boxes can be filled completely?', String(Math.floor(245 / 4)), [String(Math.floor(245 / 4) + 1), String(245 / 4), String(Math.floor(245 / 4) - 1)], `245 ÷ 4 = ${Math.floor(245 / 4)} remainder ${245 % 4}. Only full boxes count, so the answer is ${Math.floor(245 / 4)}. The ${245 % 4} cupcake left over cannot fill a box.`)
  b.mc('4 friends share 1,264 stickers equally. How many stickers does each friend get?', String(1264 / 4), near(1264 / 4, 10, -10, 100).map((s) => s.replace(/,/g, '')), `Share equally means divide: ${divWorking(1264, 4)}`)
  exact(834, 6); exact(4515, 5); exact(2376, 8); exact(6424, 4); exact(861, 3)
  rem(467, 6); rem(3912, 7)
  b.tx(`Work out ${f(8127)} ÷ 3`, String(8127 / 3), divWorking(8127, 3))
  b.mc('A rope is 100 cm long. It is cut into pieces of 8 cm. How many whole pieces are there?', String(Math.floor(100 / 8)), [String(Math.ceil(100 / 8)), '11', '14'], `100 ÷ 8 = 12 remainder 4. Only whole pieces count, so 12. The 4 cm left over is too short.`)
  b.mc('3 friends share 2,751 points equally. How many points does each friend get?', String(2751 / 3), near(2751 / 3, 10, -10, 100).map((x) => x.replace(/,/g, '')), divWorking(2751, 3))
  return b.out
})()

// ───────── FACTORS & MULTIPLES ─────────
const fm = (() => {
  const b = bank('factors-multiples', 'fm')
  const lst = (a: number[]) => a.join(', ')
  const f24 = factorsOf(24)
  b.mc('Which list shows ALL the factors of 24?', lst(f24), [lst(f24.filter((x) => x !== 8)), lst([...f24, 5].sort((p, q) => p - q)), lst([24, 48, 72, 96])], `Test 1, 2, 3, 4 ... in turn. The pairs are 1 × 24, 2 × 12, 3 × 8 and 4 × 6, so the factors are ${lst(f24)}. The last list is the multiples of 24.`)
  b.pick('Which of these is a factor pair of 28?', ['4 and 7', '3 and 9', '2 and 12', '5 and 6'], (o) => { const [p, q] = o.split(' and ').map(Number); return p * q === 28 }, 'A factor pair multiplies to make the number. 4 × 7 = 28. The factor pairs of 28 are 1 × 28, 2 × 14 and 4 × 7.')
  b.pick('Which number is a factor of 36 AND a multiple of 4?', ['6', '9', '12', '18'], (o) => 36 % Number(o) === 0 && Number(o) % 4 === 0, '12 × 3 = 36, so 12 is a factor of 36. 4 × 3 = 12, so 12 is a multiple of 4. 6, 9 and 18 are factors of 36 but not multiples of 4.')
  b.mc('What is the highest common factor of 12 and 18?', String(gcd(12, 18)), ['3', '2', '12'], `Factors of 12: ${lst(factorsOf(12))}. Factors of 18: ${lst(factorsOf(18))}. The factors they share are ${lst(factorsOf(12).filter((x) => 18 % x === 0))}. The highest one is ${gcd(12, 18)}.`)
  b.pick('Which of these is a multiple of 7?', ['45', '49', '52', '58'], (o) => Number(o) % 7 === 0, '7 × 7 = 49, so 49 is in the 7 times table. The other numbers are not.')
  b.mc('What are the first four multiples of 9?', lst([9, 18, 27, 36]), [lst([9, 19, 29, 39]), lst([1, 3, 9, 18]), lst([9, 18, 27, 35])], 'Multiples of 9 are in the 9 times table: 9, 18, 27, 36.')
  b.pick('Which of these numbers is NOT a factor of 30?', ['5', '6', '8', '10'], (o) => 30 % Number(o) !== 0, '30 ÷ 5 = 6, 30 ÷ 6 = 5 and 30 ÷ 10 = 3. But 30 ÷ 8 leaves a remainder, so 8 is not a factor.')
  b.mc('How many factors does 12 have?', String(factorsOf(12).length), ['4', '5', '8'], `The factors of 12 are ${lst(factorsOf(12))}. That is ${factorsOf(12).length} factors.`)
  b.pick('24 children are split into teams of equal size with nobody left over. Which team size is NOT possible?', ['3', '4', '5', '6'], (o) => 24 % Number(o) !== 0, '24 ÷ 3 = 8, 24 ÷ 4 = 6 and 24 ÷ 6 = 4. But 24 ÷ 5 = 4 remainder 4, so 5 is not a factor of 24.')
  b.pick('Which number has exactly these factors: 1, 2, 4, 8, 16?', ['8', '16', '32', '24'], (o) => lst(factorsOf(Number(o))) === '1, 2, 4, 8, 16', 'The factors of 16 are 1, 2, 4, 8 and 16.')
  b.pick('Which of these numbers is a multiple of both 3 and 4?', ['12', '18', '20', '21'], (o) => Number(o) % 3 === 0 && Number(o) % 4 === 0, '12 is in the 3 times table (3 × 4) and in the 4 times table (4 × 3).')
  b.tx('What is the 6th multiple of 7?', String(6 * 7), 'The multiples of 7 are 7, 14, 21, 28, 35, 42. The 6th is 42.')
  b.tx('What is the biggest factor of 45 that is smaller than 45?', String(Math.max(...factorsOf(45).filter((x) => x < 45))), `The factors of 45 are ${lst(factorsOf(45))}. The biggest one smaller than 45 is 15.`)
  b.mc('Which list shows ALL the factors of 18?', lst(factorsOf(18)), [lst(factorsOf(18).filter((x) => x !== 9)), lst([...factorsOf(18), 4].sort((p, q) => p - q)), lst([18, 36, 54, 72])], `The pairs are 1 × 18, 2 × 9 and 3 × 6, so the factors are ${lst(factorsOf(18))}.`)
  b.mc('Which list shows ALL the factors of 20?', lst(factorsOf(20)), [lst(factorsOf(20).filter((x) => x !== 4)), lst([...factorsOf(20), 3].sort((p, q) => p - q)), lst([20, 40, 60, 80])], `The pairs are 1 × 20, 2 × 10 and 4 × 5, so the factors are ${lst(factorsOf(20))}.`)
  b.pick('Which of these is a multiple of 8?', ['36', '44', '52', '56'], (o) => Number(o) % 8 === 0, '8 × 7 = 56, so 56 is in the 8 times table.')
  b.pick('Which number is a factor of both 20 and 30?', ['4', '5', '6', '8'], (o) => 20 % Number(o) === 0 && 30 % Number(o) === 0, '20 ÷ 5 = 4 and 30 ÷ 5 = 6, so 5 divides into both.')
  b.mc('What is the highest common factor of 16 and 24?', String(gcd(16, 24)), ['4', '2', '6'], `Factors of 16: ${lst(factorsOf(16))}. Factors of 24: ${lst(factorsOf(24))}. The highest they share is ${gcd(16, 24)}.`)
  b.pick('Which of these is NOT a multiple of 9?', ['27', '45', '56', '72'], (o) => Number(o) % 9 !== 0, '9 × 3 = 27, 9 × 5 = 45 and 9 × 8 = 72. 56 is not in the 9 times table.')
  b.mc('What are the first five multiples of 6?', lst([6, 12, 18, 24, 30]), [lst([6, 12, 18, 24, 32]), lst([1, 2, 3, 6, 12]), lst([6, 16, 26, 36, 46])], 'The multiples of 6 are in the 6 times table: 6, 12, 18, 24, 30.')
  b.tx('What is the 8th multiple of 5?', String(40), 'The multiples of 5 are 5, 10, 15, 20, 25, 30, 35, 40. The 8th is 40.')
  b.mc('How many factors does 20 have?', String(factorsOf(20).length), ['4', '5', '8'], `The factors of 20 are ${lst(factorsOf(20))}. That is ${factorsOf(20).length} factors.`)
  b.pick('Which number has exactly these factors: 1, 3, 9, 27?', ['9', '27', '18', '81'], (o) => lst(factorsOf(Number(o))) === '1, 3, 9, 27', 'The factors of 27 are 1, 3, 9 and 27.')
  return b.out
})()

// ───────── DOUBLING & HALVING ─────────
const dh = (() => {
  const b = bank('doubling-halving', 'dh')
  const dbl = (x: number) => b.mc(`What is double ${f(x)}?`, f(x * 2), near(x * 2, 10, -10, 100, -100, 1), `Partition and double each part. ${mulWorking(x, 2)}`)
  const half = (x: number) => { must(x % 2 === 0, `half ${x}`); b.mc(`What is half of ${f(x)}?`, f(x / 2), near(x / 2, 10, -10, 100, 1), `Partition and halve each part. ${digits(x).map((d, i, a) => d * 10 ** (a.length - 1 - i)).filter((v) => v > 0).map((p) => `half of ${f(p)} is ${f(p / 2)}`).join('; ')}. Add the halves: ${f(x / 2)}.`) }
  dbl(365); dbl(1425); dbl(89); dbl(3250)
  half(1846); half(748); half(1264); half(5600)
  b.tx('Double 2,750.', String(2750 * 2), `2,000 → 4,000, 700 → 1,400, 50 → 100. 4,000 + 1,400 + 100 = ${f(5500)}.`)
  b.tx('What is half of 536?', String(268), 'Half of 500 is 250 and half of 36 is 18. 250 + 18 = 268.')
  b.mc('Work out 36 × 4 by doubling twice.', f(36 * 4), near(36 * 4, 10, -10, 20, -12), `Double 36 = ${36 * 2}. Double ${36 * 2} = ${36 * 4}.`)
  b.mc('Work out 64 × 5 by multiplying by 10 and then halving.', f(64 * 5), near(64 * 5, 10, -10, 40, 320), `64 × 10 = 640. Half of 640 = ${64 * 5}.`)
  b.tx('Work out 48 × 5 by multiplying by 10 and then halving.', String(48 * 5), `48 × 10 = 480. Half of 480 = ${48 * 5}.`)
  b.mc('A shop has 1,350 apples and sells half of them. How many apples are left?', f(1350 / 2), near(1350 / 2, 100, -100, 50, 1350), `Half of 1,350 = ${f(1350 / 2)}. Selling half leaves half, so ${f(1350 / 2)} are left.`)
  dbl(4718); dbl(675); dbl(1380); dbl(46)
  half(386); half(2574); half(918); half(7300)
  b.tx('Double 1,260.', String(2520), '1,000 → 2,000, 200 → 400, 60 → 120. 2,000 + 400 + 120 = 2,520.')
  b.tx('What is half of 1,350?', String(675), 'Half of 1,000 is 500, half of 300 is 150 and half of 50 is 25. 500 + 150 + 25 = 675.')
  b.mc('Work out 72 × 5 by multiplying by 10 and then halving.', f(72 * 5), near(72 * 5, 10, -10, 36, 40), `72 × 10 = 720. Half of 720 = ${72 * 5}.`)
  b.mc('Work out 28 × 4 by doubling twice.', f(28 * 4), near(28 * 4, 10, -10, 4, 28), `Double 28 = 56. Double 56 = ${28 * 4}.`)
  b.mc('Half of a number is 425. What is the number?', f(850), ['212.5', '430', '425'], 'Halving and doubling are opposites. Double 425: 400 → 800 and 25 → 50. 800 + 50 = 850.')
  return b.out
})()

// ───────── SHARING & GROUPING ─────────
const sg = (() => {
  const b = bank('sharing-grouping', 'sg')
  b.pick('Which of these is a GROUPING problem?', ['Share 20 sweets equally between 5 children.', 'How many bags of 5 sweets can be made from 20 sweets?', 'Divide 20 stickers equally among 4 friends.', 'Split 20 pencils equally into 2 pots.'],
    (o) => o.startsWith('How many bags'), 'Grouping means finding how many equal groups fit: 20 ÷ 5 = 4 bags. The other problems share a number into a set number of equal parts.')
  b.pick('Which of these is a SHARING problem?', ['How many boxes of 6 eggs can be filled from 30 eggs?', 'How many teams of 4 can be made from 24 children?', 'Share 36 cards equally between 4 players.', 'How many cars holding 5 people are needed for 20 people?'],
    (o) => o.startsWith('Share'), 'Sharing means splitting into a set number of equal parts: 36 ÷ 4 = 9 cards each. The other problems find how many groups there are.')
  b.mc('84 sweets are shared equally between 4 children. How many sweets does each child get?', String(84 / 4), near(84 / 4, 1, -1, 4).map((s) => s.replace(/,/g, '')), divWorking(84, 4))
  b.mc('84 sweets are put into bags of 4. How many bags are needed?', String(84 / 4), near(84 / 4, 1, -1, 4).map((s) => s.replace(/,/g, '')), `This is grouping, but it is still 84 ÷ 4. ${divWorking(84, 4)}`)
  b.mc('13 children each need a party hat. Hats come in packets of 3. How many packets are needed?', String(Math.ceil(13 / 3)), [String(Math.floor(13 / 3)), String(Math.ceil(13 / 3) + 1), '3'], `13 ÷ 3 = ${Math.floor(13 / 3)} remainder ${13 % 3}. The remaining ${13 % 3} child still needs a hat, so round up to ${Math.ceil(13 / 3)} packets.`)
  b.mc('How many pairs of socks can be made from 17 single socks?', String(Math.floor(17 / 2)), [String(Math.ceil(17 / 2)), '10', String(Math.floor(17 / 2) - 1)], `17 ÷ 2 = ${Math.floor(17 / 2)} remainder 1. The spare sock cannot make a pair, so the answer is ${Math.floor(17 / 2)}.`)
  b.mc('A farmer has 50 eggs. Egg boxes hold 6 eggs. How many boxes can she fill completely?', String(Math.floor(50 / 6)), [String(Math.ceil(50 / 6)), '10', String(Math.floor(50 / 6) - 1)], `50 ÷ 6 = ${Math.floor(50 / 6)} remainder ${50 % 6}. Only complete boxes count, so ${Math.floor(50 / 6)} boxes.`)
  b.mc('38 pupils are going on a trip. Each minibus seats 8 pupils. How many minibuses are needed?', String(Math.ceil(38 / 8)), [String(Math.floor(38 / 8)), String(Math.ceil(38 / 8) + 1), '3'], `38 ÷ 8 = ${Math.floor(38 / 8)} remainder ${38 % 8}. The ${38 % 8} pupils left need a minibus too, so round up to ${Math.ceil(38 / 8)}.`)
  b.mc('52 playing cards are shared equally between 5 players. How many cards are left over?', String(52 % 5), ['0', '1', '3'], `52 ÷ 5 = ${Math.floor(52 / 5)} remainder ${52 % 5}. Each player gets ${Math.floor(52 / 5)} and ${52 % 5} cards are left over.`)
  b.mc('A year has 365 days. How many full weeks is that?', String(Math.floor(365 / 7)), [String(Math.ceil(365 / 7)), '51', '54'], `365 ÷ 7 = ${Math.floor(365 / 7)} remainder ${365 % 7}. There are ${Math.floor(365 / 7)} full weeks and ${365 % 7} day left over.`)
  b.tx('There are 72 cards. They are shared equally between 9 players. How many does each player get?', String(72 / 9), '72 ÷ 9 = 8, because 9 × 8 = 72.')
  b.tx('Cakes are packed in trays of 8. There are 96 cakes. How many trays are needed?', String(96 / 8), `96 ÷ 8 = ${96 / 8}. ${divWorking(96, 8)}`)
  b.mc('45 children are put into teams of 6. How many full teams can be made?', String(Math.floor(45 / 6)), ['8', '6', '9'], `45 ÷ 6 = ${Math.floor(45 / 6)} remainder ${45 % 6}. Only full teams count, so ${Math.floor(45 / 6)}.`)
  b.mc('29 people need seats in cars that hold 4 people. How many cars are needed?', String(Math.ceil(29 / 4)), ['7', '9', '6'], `29 ÷ 4 = ${Math.floor(29 / 4)} remainder ${29 % 4}. The last person still needs a seat, so round up to ${Math.ceil(29 / 4)} cars.`)
  b.mc('95 sweets are shared equally between 6 children. How many sweets are left over?', String(95 % 6), ['0', '3', '4'], `95 ÷ 6 = ${Math.floor(95 / 6)} remainder ${95 % 6}.`)
  b.mc('63 pencils are shared equally between 7 pots. How many pencils are in each pot?', String(63 / 7), ['8', '10', '7'], '63 ÷ 7 = 9, because 7 × 9 = 63.')
  b.mc('How many full weeks are there in 100 days?', String(Math.floor(100 / 7)), ['15', '13', '7'], `100 ÷ 7 = ${Math.floor(100 / 7)} remainder ${100 % 7}. So ${Math.floor(100 / 7)} full weeks.`)
  b.mc('42 buns are packed in bags of 5. How many bags are needed to hold ALL the buns?', String(Math.ceil(42 / 5)), ['8', '10', '7'], `42 ÷ 5 = ${Math.floor(42 / 5)} remainder ${42 % 5}. The ${42 % 5} extra buns need a bag too, so ${Math.ceil(42 / 5)} bags.`)
  b.pick('In which problem do you round the answer UP?', ['How many full boxes of 6 can be filled from 20 eggs?', 'How many buses holding 30 are needed for 70 children?', 'How many pairs can be made from 9 gloves?', 'How many whole 5p stamps can you buy with 23p?'], (o) => o.startsWith('How many buses'), '70 ÷ 30 = 2 remainder 10. The 10 children still need a bus, so you round up to 3. In the other problems only complete groups count, so you round down.')
  b.tx('48 stickers are shared equally between 6 children. How many does each child get?', String(8), '48 ÷ 6 = 8, because 6 × 8 = 48.')
  return b.out
})()

// ───────── PLACE VALUE ─────────
const pv = (() => {
  const b = bank('place-value', 'pv')
  const val = (num: number, d: number) => {
    const s = f(num), idx = String(num).indexOf(String(d)), v = d * 10 ** (String(num).length - 1 - idx)
    b.mc(`What is the value of the digit ${d} in ${s}?`, f(v), [...new Set([d, d * 10, d * 100, d * 1000].map(f))], `In ${s} the ${d} is in the ${PLACE[String(num).length - 1 - idx]} column, so it is worth ${f(v)}.`)
  }
  val(4792, 7); val(6794, 6); val(3158, 5); val(8421, 4)
  b.mc('What is 6,000 + 500 + 7 as a number?', f(6507), ['6,570', '657', '6,057'], '6 thousands, 5 hundreds, 0 tens and 7 ones make 6,507.')
  b.mc('Write 5 thousands, 0 hundreds, 3 tens and 8 ones as a number.', f(5038), ['5,308', '538', '5,380'], 'The 0 keeps the hundreds place empty: 5,038.')
  b.mc('Which digit is in the hundreds place in 7,248?', '2', ['7', '4', '8'], 'Reading from the right: 8 ones, 4 tens, 2 hundreds, 7 thousands.')
  b.mc('What is 10 more than 4,995?', f(5005), ['5,095', '4,905', '5,000'], '4,995 + 10 = 5,005. Adding the ten carries over, so the tens, hundreds and thousands digits all change.')
  b.mc('What is 100 less than 3,050?', f(2950), ['3,040', '2,050', '3,150'], '3,050 − 100 = 2,950.')
  b.mc('What is 1,000 more than 6,708?', f(7708), ['6,808', '7,708', '16,708'].filter((x) => x !== '7,708').concat(['7,608']), '6,708 + 1,000 = 7,708. Only the thousands digit changes.')
  b.mc('What is 340 × 10?', f(3400), ['34', '3,040', '34,000'], 'Multiplying by 10 moves every digit one place to the left: 340 × 10 = 3,400.')
  b.mc('Which shows 6,794 correctly partitioned?', '6,000 + 700 + 90 + 4', ['600 + 70 + 9 + 4', '6,000 + 70 + 90 + 4', '6,000 + 700 + 9 + 4'], 'Each digit keeps its place value: 6 thousands, 7 hundreds, 9 tens, 4 ones.')
  b.mc('Which is the number "four thousand, seven hundred and ninety-two"?', f(4792), ['4,972', '47,092', '4,709'], `${words(4792)} = ${f(4792)}.`)
  b.tx('Write this number in digits: five thousand and thirty-eight.', '5038', '5 thousands, 0 hundreds, 3 tens and 8 ones make 5,038. The 0 holds the empty hundreds place.')
  b.mc('What is 856 partitioned as 800 + □ + 6?', '50', ['5', '500', '60'], '856 = 800 + 50 + 6. The 5 is in the tens column, so it is worth 50.')
  val(9316, 3); val(2547, 5); val(7830, 8); val(1962, 6); val(4085, 8); val(6319, 1)
  b.mc('What is 10 less than 5,000?', f(4990), ['4,900', '5,010', '4,999'], '5,000 − 10 = 4,990.')
  b.mc('What is 100 more than 8,950?', f(9050), ['8,960', '9,950', '8,850'], '8,950 + 100 = 9,050.')
  b.mc('What is 1,000 less than 4,300?', f(3300), ['4,200', '3,400', '4,290'], '4,300 − 1,000 = 3,300.')
  b.mc('What is 260 × 10?', f(2600), ['26', '2,060', '26,000'], 'Multiplying by 10 moves every digit one place to the left: 2,600.')
  b.mc('Which number is made of 3 thousands, 4 hundreds, 0 tens and 9 ones?', f(3409), ['3,490', '349', '3,049'], 'The 0 tens means the tens place is empty: 3,409.')
  b.mc('What is 7,000 + 60 + 2 as a number?', f(7062), ['7,602', '762', '7,260'], '7 thousands, 0 hundreds, 6 tens and 2 ones make 7,062.')
  return b.out
})()

// ───────── NEGATIVE NUMBERS ─────────
const ng = (() => {
  const b = bank('negative-numbers', 'ng')
  b.mc('Which list is in order from smallest to greatest?', '-9, -1, 2, 5, 8', ['-1, -9, 2, 5, 8', '8, 5, 2, -1, -9', '-9, 2, -1, 5, 8'], 'On a number line the numbers get bigger as you move right: -9 < -1 < 2 < 5 < 8.')
  b.pick('Which of these numbers is the smallest?', ['-3', '-7', '0', '2'], (o) => Number(o) === Math.min(-3, -7, 0, 2), '-7 is the furthest to the left on the number line, so it is the smallest.')
  b.pick('Which temperature is the coldest?', ['-8°C', '-3°C', '0°C', '4°C'], (o) => parseInt(o) === Math.min(-8, -3, 0, 4), '-8°C is below all the others, so it is the coldest.')
  b.mc('It is 3°C. The temperature falls by 5 degrees. What is the temperature now?', f(3 - 5) + '°C', ['2°C', '-8°C', '8°C'], 'Count back 5 from 3: 2, 1, 0, -1, -2. The temperature is -2°C.')
  b.mc('The temperature is -4°C. It rises by 6 degrees. What is the temperature now?', f(-4 + 6) + '°C', ['-10°C', '-2°C', '10°C'], 'Count on 6 from -4: -3, -2, -1, 0, 1, 2. The temperature is 2°C.')
  b.mc('What number is missing? -9, ?, -3, 0, 3, 6, 9', '-6', ['-5', '-7', '-4'], 'The numbers go up by 3 each time: -9, -6, -3, 0, 3, 6, 9.')
  b.mc('Count back 3 from 1. What number do you reach?', f(1 - 3), ['2', '-3', '-1'], '1, 0, -1, -2. Three steps back from 1 gives -2.')
  b.pick('Which symbol makes this correct? -5 ◯ -2', ['<', '>', '=', 'Cannot tell'], (o) => o === (-5 < -2 ? '<' : '>'), '-5 is further left than -2 on the number line, so -5 < -2.')
  b.mc('A diver is at -12 m (12 metres below the surface). She swims up 5 m. Where is she now?', '-7 m', ['-17 m', '-5 m', '7 m'], 'Swimming up moves towards zero: -12 + 5 = -7. She is 7 metres below the surface.')
  b.mc('Which number is 4 less than 1?', f(1 - 4), ['3', '-4', '-5'], 'Count back 4 from 1: 0, -1, -2, -3. The answer is -3.')
  b.pick('Which of these is NOT a negative number?', ['-6', '-1', '0', '-10'], (o) => Number(o) >= 0, 'Zero is neither positive nor negative.')
  b.mc('Put these temperatures in order, coldest first: 2°C, -5°C, 0°C, -1°C', '-5°C, -1°C, 0°C, 2°C', ['2°C, 0°C, -1°C, -5°C', '-1°C, -5°C, 0°C, 2°C', '0°C, -1°C, -5°C, 2°C'], 'Coldest is the lowest: -5, -1, 0, 2.')
  b.mc('Which list is in order from greatest to smallest?', '6, 1, -2, -7', ['-7, -2, 1, 6', '6, -2, 1, -7', '1, 6, -2, -7'], 'The greatest is on the right of the number line and the smallest on the left: 6, 1, -2, -7.')
  b.mc('The temperature is -2°C and it falls by 4 degrees. What is the temperature now?', '-6°C', ['2°C', '-2°C', '6°C'], 'Count back 4 from -2: -3, -4, -5, -6.')
  b.mc('The temperature is -7°C and it rises by 9 degrees. What is the temperature now?', '2°C', ['-16°C', '-2°C', '16°C'], 'Count on 9 from -7. 7 steps reach 0, then 2 more reach 2.')
  b.mc('What number is 5 more than -3?', '2', ['-8', '8', '-2'], 'Count on 5 from -3: -2, -1, 0, 1, 2.')
  b.mc('What number is halfway between -4 and 4?', '0', ['-2', '2', '8'], 'On the number line, 0 is 4 steps from -4 and 4 steps from 4.')
  b.mc('What number is missing? 8, 4, 0, ?, -8', '-4', ['-2', '-6', '4'], 'Subtract 4 each time: 8, 4, 0, -4, -8.')
  b.pick('Which of these numbers is greater than -3?', ['-5', '-4', '-1', '-8'], (o) => Number(o) > -3, '-1 is to the right of -3 on the number line, so it is greater.')
  b.mc('A lift starts at floor 2 and goes down 5 floors. Floors below the ground floor are negative. Which floor is it at now?', '-3', ['3', '-5', '-2'], 'Count back 5 from 2: 1, 0, -1, -2, -3.')
  return b.out
})()

// ───────── SEQUENCES ─────────
const sq = (() => {
  const b = bank('sequences', 'sq')
  const showSeq = (a: number[]) => a.map(f).join(', ')
  const step = (start: number, d: number, len: number) => Array.from({ length: len }, (_, i) => start + i * d)
  const nextOf = (a: number[], n = 1) => { const r = [...a]; const d = r[1] - r[0]; for (let i = 0; i < n; i++) r.push(r[r.length - 1] + d); return r.slice(a.length) }
  const arith = (start: number, d: number, len: number) => {
    const a = step(start, d, len), nx = nextOf(a)[0]
    b.mc(`What is the next number in the sequence? ${showSeq(a)}, ...`, f(nx), near(nx, 1, -1, 2, -2, 10), `The rule is ${d > 0 ? 'add' : 'subtract'} ${Math.abs(d)} each time, so the next term is ${f(a[a.length - 1])} ${d > 0 ? '+' : '−'} ${Math.abs(d)} = ${f(nx)}.`)
  }
  arith(6, 6, 5); arith(78, -6, 4); arith(7, 9, 4); arith(100, -7, 4)
  b.mc('What is the next number? 1, 3, 6, 10, 15, ...', '21', ['20', '25', '22'], 'The differences are 2, 3, 4, 5, so the next difference is 6. 15 + 6 = 21.')
  b.mc('What is the next number? 1, 5, 11, 19, ...', '29', ['27', '30', '28'], 'The differences are 4, 6, 8, so the next difference is 10. 19 + 10 = 29.')
  b.mc('What is the next number? 3, 6, 12, 24, ...', '48', ['36', '30', '72'], 'Each term is double the one before: 24 × 2 = 48.')
  b.mc('What number is missing? 7, 14, ?, 28, 35', '21', ['20', '24', '22'], 'The numbers go up by 7 each time: 7, 14, 21, 28, 35.')
  b.mc('What is the rule for this sequence? 20, 18, 16, 14, 12', 'Subtract 2', ['Add 2', 'Subtract 3', 'Halve'], 'Each term is 2 less than the one before.')
  b.mc('Count on in 25s: 125, 150, 175, ...  What is the next number?', '200', ['190', '225', '185'], '175 + 25 = 200.')
  b.mc('Count on in 1,000s from 3,500. What is the next number?', f(4500), ['3,600', '13,500', '4,000'], '3,500 + 1,000 = 4,500.')
  b.mc('What are the next three numbers? 78, 72, 66, 60, ...', '54, 48, 42', ['54, 50, 46', '56, 52, 48', '54, 48, 40'], 'Subtract 6 each time: 60 − 6 = 54, 54 − 6 = 48, 48 − 6 = 42.')
  b.mc('What is the next number? 6, 3, 0, -3, ...', '-6', ['-5', '-3', '-9'], 'Subtract 3 each time: -3 − 3 = -6.')
  b.tx('Counting in 9s: 9, 18, 27, 36, ...  What is the next number?', String(45), '36 + 9 = 45. (It is also 9 × 5 = 45.)')
  b.tx('The first term is 4 and the rule is add 8 each time. What is the 5th term?', String(4 + 4 * 8), `4, 12, 20, 28, 36. The 5th term is ${4 + 4 * 8}.`)
  arith(15, 5, 5); arith(200, -25, 4); arith(8, 8, 5); arith(13, 6, 5); arith(1000, -100, 4)
  b.mc('What is the next number? 2, 4, 8, 16, ...', '32', ['24', '30', '20'], 'Each term is double the one before: 16 × 2 = 32.')
  b.mc('What is the next number? 1, 2, 4, 7, 11, ...', '16', ['15', '17', '14'], 'The differences are 1, 2, 3, 4, so the next difference is 5. 11 + 5 = 16.')
  b.mc('Count back in 50s from 400. What is the next number after 400, 350, 300?', '250', ['200', '260', '275'], '300 − 50 = 250.')
  b.mc('Count on in 100s from 2,350. What is the next number?', f(2450), ['2,360', '2,450', '3,350'].filter((x) => x !== '2,450').concat(['2,250']), '2,350 + 100 = 2,450.')
  b.tx('What is the next number? 12, 15, 18, 21, ...', String(24), 'Add 3 each time: 21 + 3 = 24.')
  b.tx('Count back in 6s: 60, 54, 48, 42, ...  What is the next number?', String(36), '42 − 6 = 36.')
  return b.out
})()

// ───────── ORDERING & COMPARING ─────────
const oc = (() => {
  const b = bank('ordering-comparing', 'oc')
  const sym = (x: number, y: number) => (x < y ? '<' : x > y ? '>' : '=')
  const cmp = (x: number, y: number, why: string) => b.mc(`Which symbol goes in the box? ${f(x)} ◯ ${f(y)}`, sym(x, y), ['<', '>', '='].filter((s) => s !== sym(x, y)).concat(['Cannot tell']), why)
  cmp(6794, 8461, 'Compare the thousands first: 6 thousands is less than 8 thousands, so 6,794 < 8,461.')
  cmp(5635, 5535, 'The thousands match. 6 hundreds is more than 5 hundreds, so 5,635 > 5,535.')
  cmp(2335, 2435, 'The thousands match. 3 hundreds is less than 4 hundreds, so 2,335 < 2,435.')
  cmp(3467, 3476, 'The thousands and hundreds match. 6 tens is less than 7 tens, so 3,467 < 3,476.')
  cmp(4090, 4009, 'The thousands and hundreds match. 9 tens is more than 0 tens, so 4,090 > 4,009.')
  cmp(4305, 4000 + 300 + 5, '4,000 + 300 + 5 = 4,305, so both sides are the same: 4,305 = 4,305.')
  b.pick('Which is the largest number?', ['3,467', '3,476', '3,667', '3,646'], (o) => Number(o.replace(',', '')) === 3667, 'All have 3 thousands. 3,667 and 3,646 have 6 hundreds, so compare tens: 6 tens > 4 tens. 3,667 is the largest.')
  const ord = [5046, 5406, 5064, 5460].sort((p, q) => p - q)
  b.mc('Which list shows these numbers in order from smallest to largest? 5,046  5,406  5,064  5,460', ord.map(f).join(', '), [[5046, 5064, 5460, 5406], [5460, 5406, 5064, 5046], [5064, 5046, 5406, 5460]].map((a) => a.map(f).join(', ')), 'Compare hundreds, then tens: 5,046 < 5,064 < 5,406 < 5,460.')
  b.pick('Which number is greater than 7,419 but less than 7,500?', ['7,409', '7,450', '7,519', '7,391'], (o) => { const v = Number(o.replace(',', '')); return v > 7419 && v < 7500 }, '7,450 is between 7,419 and 7,500.')
  b.mc('Which symbol goes in the box? 12 × 5 ◯ 6 × 11', sym(60, 66), ['>', '=', 'Cannot tell'], `12 × 5 = 60 and 6 × 11 = 66. 60 is less than 66, so 12 × 5 < 6 × 11.`)
  b.mc('Which symbol goes in the box? -8 ◯ -3', sym(-8, -3), ['>', '=', 'Cannot tell'], '-8 is further left on the number line than -3, so -8 < -3.')
  b.tx('Write the largest number you can make using the digits 4, 0, 9 and 2 once each.', String(9420), 'Put the biggest digit in the thousands place, then the next biggest, and so on: 9, 4, 2, 0 makes 9,420.')
  b.tx('Write the smallest 4-digit number you can make using the digits 4, 0, 9 and 2 once each.', String(2049), 'A 4-digit number cannot start with 0. Use the smallest non-zero digit (2) first, then 0, 4, 9: 2,049.')
  cmp(7312, 7321, 'The thousands and hundreds match. 1 ten is less than 2 tens, so 7,312 < 7,321.')
  cmp(9010, 9001, 'The thousands and hundreds match. 1 ten is more than 0 tens, so 9,010 > 9,001.')
  cmp(1234, 1243, 'The thousands and hundreds match. 3 tens is less than 4 tens, so 1,234 < 1,243.')
  cmp(8500, 8050, 'The thousands match. 5 hundreds is more than 0 hundreds, so 8,500 > 8,050.')
  cmp(2718, 2781, 'The thousands and hundreds match. 1 ten is less than 8 tens, so 2,718 < 2,781.')
  b.pick('Which is the smallest number?', ['4,805', '4,850', '4,508', '4,580'], (o) => Number(o.replace(',', '')) === 4508, 'All have 4 thousands. 4,508 and 4,580 have 5 hundreds, which is less than 8 hundreds. Then 0 tens < 8 tens, so 4,508 is the smallest.')
  const ord2 = [3201, 3021, 3120, 3210].sort((p, q) => p - q)
  b.mc('Which list shows these numbers in order from smallest to largest? 3,201  3,021  3,120  3,210', ord2.map(f).join(', '), [[3021, 3120, 3210, 3201], [3210, 3201, 3120, 3021], [3120, 3021, 3201, 3210]].map((a) => a.map(f).join(', ')), 'Compare hundreds, then tens: 3,021 < 3,120 < 3,201 < 3,210.')
  b.pick('Which number is greater than 5,230 but less than 5,300?', ['5,235', '5,320', '5,190', '5,310'], (o) => { const v = Number(o.replace(',', '')); return v > 5230 && v < 5300 }, '5,235 is between 5,230 and 5,300.')
  b.mc('Which symbol goes in the box? 25 × 4 ◯ 90 + 10', sym(100, 100), ['<', '>', 'Cannot tell'], '25 × 4 = 100 and 90 + 10 = 100. Both sides are the same.')
  b.tx('Write the largest number you can make using the digits 7, 1, 5 and 3 once each.', String(7531), 'Biggest digit first: 7, 5, 3, 1 makes 7,531.')
  b.tx('Write the smallest 4-digit number you can make using the digits 3, 0, 8 and 6 once each.', String(3068), 'A 4-digit number cannot start with 0. Use 3 first, then 0, 6, 8: 3,068.')
  return b.out
})()

// ───────── ROMAN NUMERALS ─────────
const rn = (() => {
  const b = bank('roman-numerals', 'rn')
  b.mc('What number is XIV?', f(fromRoman('XIV')), [f(fromRoman('XVI')), f(fromRoman('VI')), f(fromRoman('XXIV'))], 'XIV = X (10) + IV (4) = 14. The I is before the V, so subtract: 5 − 1 = 4.')
  b.mc('How do you write 49 in Roman numerals?', rom(49), ['IL', 'XXXXIX', 'XLVIIII'], `49 = 40 + 9 = XL + IX = ${rom(49)}.`)
  b.mc('How do you write 96 in Roman numerals?', rom(96), [rom(94), rom(116), rom(66)], `96 = 90 + 5 + 1 = XC + V + I = ${rom(96)}.`)
  b.mc('What number is LXXVII?', f(fromRoman('LXXVII')), [f(fromRoman('LXVII')), f(fromRoman('LXXXVII')), f(fromRoman('LVII'))], 'LXXVII = 50 + 10 + 10 + 5 + 1 + 1 = 77.')
  b.mc('Which is greater, CXI or CIX?', fromRoman('CXI') > fromRoman('CIX') ? 'CXI' : 'CIX', ['CIX', 'They are equal', 'You cannot tell'], `CXI = 100 + 10 + 1 = ${fromRoman('CXI')}. CIX = 100 + (10 − 1) = ${fromRoman('CIX')}. ${fromRoman('CXI')} is greater than ${fromRoman('CIX')}.`)
  b.mc('What number is CCCLXI?', f(fromRoman('CCCLXI')), [f(fromRoman('CCLXI')), f(fromRoman('CCCXI')), f(fromRoman('CCCLXVI'))], 'CCC = 300, L = 50, X = 10, I = 1. 300 + 50 + 10 + 1 = 361.')
  b.mc('In maths, how do we normally write 4 in Roman numerals?', 'IV', ['IIII', 'VI', 'IVI'], 'We write no more than three of the same letter in a row, so 4 is IV (5 − 1). Some clocks show IIII, but IV is the usual maths way.')
  b.pick('Which of these numbers has NO Roman numeral?', ['0', '1', '10', '100'], (o) => o === '0', 'The Romans had no symbol for zero. There is no Roman numeral for 0.')
  b.tx('Write 38 in Roman numerals.', rom(38), `38 = 30 + 5 + 3 = XXX + V + III = ${rom(38)}.`)
  b.tx('What number is LXXXIV?', String(fromRoman('LXXXIV')), 'LXXXIV = 50 + 10 + 10 + 10 + (5 − 1) = 84.')
  b.mc('What is IX + XI? Give the answer in Roman numerals.', rom(9 + 11), [rom(19), rom(21), rom(40)], `IX = 9 and XI = 11. 9 + 11 = 20 = ${rom(20)}.`)
  b.pick('Which Roman numeral shows the greatest number?', ['XLIV', 'XXXIX', 'XLVI', 'XLII'], (o) => fromRoman(o) === Math.max(...['XLIV', 'XXXIX', 'XLVI', 'XLII'].map(fromRoman)), `XLIV = 44, XXXIX = 39, XLVI = 46, XLII = 42. The greatest is XLVI (46).`)
  b.mc('Which letter stands for 500?', 'D', ['L', 'C', 'M'], 'I = 1, V = 5, X = 10, L = 50, C = 100, D = 500, M = 1,000.')
  b.mc('What number is XXIV?', f(fromRoman('XXIV')), [f(fromRoman('XXVI')), f(fromRoman('XIV')), f(fromRoman('XXXIV'))], 'XXIV = 10 + 10 + (5 − 1) = 24.')
  b.mc('How do you write 78 in Roman numerals?', rom(78), [rom(68), rom(88), rom(74)], `78 = 50 + 10 + 10 + 5 + 3 = ${rom(78)}.`)
  b.mc('How do you write 94 in Roman numerals?', rom(94), [rom(96), rom(106), rom(84)], `94 = 90 + 4 = XC + IV = ${rom(94)}.`)
  b.mc('How do you write 152 in Roman numerals?', rom(152), [rom(142), rom(162), rom(51)], `152 = 100 + 50 + 2 = C + L + II = ${rom(152)}.`)
  b.mc('What number is CXLII?', f(fromRoman('CXLII')), [f(fromRoman('CLII')), f(fromRoman('CXII')), f(fromRoman('CXLIII'))], 'CXLII = 100 + (50 − 10) + 2 = 142.')
  b.mc('What is XL + X? Give the answer in Roman numerals.', rom(50), ['LX', 'XC', 'XLX'], 'XL = 40 and X = 10. 40 + 10 = 50, which is L.')
  b.tx('Write 63 in Roman numerals.', rom(63), `63 = 50 + 10 + 3 = L + X + III = ${rom(63)}.`)
  b.tx('What number is XCIX?', String(fromRoman('XCIX')), 'XC = 90 and IX = 9. 90 + 9 = 99.')
  b.pick('Which Roman numeral shows the smallest number?', ['XIX', 'XXI', 'XVI', 'XXIV'], (o) => fromRoman(o) === Math.min(...['XIX', 'XXI', 'XVI', 'XXIV'].map(fromRoman)), 'XIX = 19, XXI = 21, XVI = 16, XXIV = 24. The smallest is XVI.')
  b.mc('How do you write 90 in Roman numerals?', 'XC', ['LXXXX', 'XL', 'CX'], '90 is 100 − 10, so XC.')
  return b.out
})()

// ───────── ROUNDING & ESTIMATION ─────────
const rd = (() => {
  const b = bank('rounding-estimation', 'rd')
  const unit = (base: number) => (base === 10 ? 'ten' : base === 100 ? 'hundred' : 'thousand')
  const look = (base: number) => (base === 10 ? 'ones' : base === 100 ? 'tens' : 'hundreds')
  const rnd = (x: number, base: number) => {
    const c = roundTo(x, base), lo = Math.floor(x / base) * base, hi = lo + base
    const other = [10, 100, 1000].filter((v) => v !== base).map((v) => roundTo(x, v))
    b.mc(`Round ${f(x)} to the nearest ${base === 10 ? '10' : base === 100 ? '100' : '1,000'}.`, f(c), [f(c === lo ? hi : lo), ...other.map(f), f(x), f(hi + base)], `Look at the ${look(base)} digit of ${f(x)}: ${Math.floor(x / (base / 10)) % 10}. ${Math.floor(x / (base / 10)) % 10 >= 5 ? '5 or more, so round up' : 'Less than 5, so round down'} to the nearest ${unit(base)}: ${f(c)}.`)
  }
  rnd(44, 10); rnd(67, 10); rnd(235, 10); rnd(1396, 10)
  rnd(234, 100); rnd(450, 100); rnd(3672, 100); rnd(8349, 100)
  rnd(9455, 1000); rnd(4500, 1000); rnd(7382, 1000); rnd(6501, 1000)
  const count = Array.from({ length: 11 }, (_, i) => 20 + i).filter((x) => roundTo(x, 10) === 30).length
  b.mc('How many whole numbers from 20 to 30 round to 30 when rounded to the nearest 10?', String(count), ['5', '4', '10'], '25, 26, 27, 28, 29 round up to 30, and 30 itself stays 30. That is 6 numbers. 21, 22, 23, 24 round down to 20.')
  b.pick('Which of these numbers does NOT round to 300 when rounded to the nearest 100?', ['249', '250', '349', '304'], (o) => roundTo(Number(o), 100) !== 300, '250 rounds up to 300, 349 rounds down to 300 and 304 rounds to 300. But 249 rounds down to 200.')
  b.mc('Which is the best estimate for 296 + 407?', f(roundTo(296, 100) + roundTo(407, 100)), ['600', '800', '650'], `Round to the nearest 100: 296 ≈ 300 and 407 ≈ 400. 300 + 400 = 700. The exact answer is ${296 + 407}.`)
  b.mc('Which is the best estimate for 3,987 − 1,012?', f(roundTo(3987, 1000) - roundTo(1012, 1000)), ['2,000', '4,000', '5,000'], `Round to the nearest 1,000: 3,987 ≈ 4,000 and 1,012 ≈ 1,000. 4,000 − 1,000 = 3,000. The exact answer is ${f(3987 - 1012)}.`)
  b.tx('Estimate 619 × 4 by rounding 619 to the nearest 100. Write your estimate.', String(roundTo(619, 100) * 4), `619 ≈ 600. 600 × 4 = ${f(600 * 4)}. The exact answer is ${f(619 * 4)}.`)
  b.mc('9,455 is rounded to the nearest 1,000. Which is right and why?', '9,000, because 9,455 is less than 9,500', ['10,000, because the last digit is 5', '9,500, because the 4 rounds up', '9,000, because the 9 stays the same'], 'The hundreds digit is 4, which is less than 5, so round down. 9,455 is less than the halfway point 9,500, so it is nearer to 9,000.')
  rnd(58, 10); rnd(702, 10); rnd(5555, 100); rnd(2951, 100); rnd(1250, 100); rnd(3499, 1000); rnd(8500, 1000)
  b.mc('Which is the best estimate for 612 + 289?', f(roundTo(612, 100) + roundTo(289, 100)), ['800', '1,000', '700'], `Round to the nearest 100: 612 ≈ 600 and 289 ≈ 300. 600 + 300 = 900. The exact answer is ${612 + 289}.`)
  b.mc('Which is the best estimate for 5,100 − 1,900?', f(roundTo(5100, 1000) - roundTo(1900, 1000)), ['4,000', '2,000', '7,000'], `Round to the nearest 1,000: 5,100 ≈ 5,000 and 1,900 ≈ 2,000. 5,000 − 2,000 = 3,000. The exact answer is ${f(5100 - 1900)}.`)
  b.tx('Estimate 48 × 5 by rounding 48 to the nearest 10. Write your estimate.', String(roundTo(48, 10) * 5), `48 ≈ 50. 50 × 5 = 250. The exact answer is ${48 * 5}.`)
  b.pick('Which of these does NOT round to 7,000 when rounded to the nearest 1,000?', ['6,500', '6,999', '7,499', '7,500'], (o) => roundTo(Number(o.replace(',', '')), 1000) !== 7000, '6,500, 6,999 and 7,499 all round to 7,000. 7,500 is halfway between 7,000 and 8,000 and rounds up to 8,000.')
  return b.out
})()

// ───────── REPEATING PATTERNS ─────────
const pr = (() => {
  const b = bank('patterns-repeating', 'pr')
  const rep = (unit: string[], len: number) => Array.from({ length: len }, (_, i) => unit[i % unit.length])
  const at = (unit: string[], k: number) => unit[(k - 1) % unit.length]
  const ordinal = (k: number) => `${k}${k % 100 >= 11 && k % 100 <= 13 ? 'th' : ['th', 'st', 'nd', 'rd'][k % 10 < 4 ? k % 10 : 0]}`
  const next = (unit: string[], shown: number) => {
    const c = unit[shown % unit.length]
    b.mc(`What comes next in the pattern? ${rep(unit, shown).join(' ')} ...`, c, [...new Set(unit.concat(['⬛'])) ].filter((x) => x !== c).concat(['🔶']), `The unit that repeats is ${unit.join(' ')}. After ${shown} items the next item is item ${shown + 1}, which is ${c}.`)
  }
  next(['🔴', '🔵', '🔵'], 8); next(['🟢', '🟡', '🟣', '🟡'], 9)
  b.mc('Which part of this pattern repeats? 🔴 🔵 🔵 🔴 🔵 🔵 🔴 🔵 🔵', '🔴 🔵 🔵', ['🔴 🔵', '🔵 🔵 🔴', '🔴 🔵 🔵 🔴'], 'The group 🔴 🔵 🔵 appears again and again. It has 3 items.')
  const letter = (unit: string[], k: number, why: string) => b.mc(`The pattern ${unit.join(' ')} is repeated again and again. What is the ${ordinal(k)} letter?`, at(unit, k), unit.filter((x) => x !== at(unit, k)).concat(['E']).slice(0, 4), `${k} ÷ ${unit.length} = ${Math.floor(k / unit.length)} remainder ${k % unit.length}. ${k % unit.length === 0 ? `A remainder of 0 means the last item of the unit: ${at(unit, k)}.` : `Remainder ${k % unit.length} means item number ${k % unit.length} of the unit: ${at(unit, k)}.`} ${why}`)
  letter(['A', 'B', 'C'], 10, '')
  letter(['A', 'B', 'C', 'D'], 25, '')
  letter(['P', 'Q', 'R'], 21, '')
  letter(['W', 'X', 'Y', 'Z'], 30, '')
  const rbb = ['🔴', '🔵', '🔵']
  b.mc('The pattern 🔴 🔵 🔵 is repeated. What colour is the 20th item?', at(rbb, 20), ['🔴', '🟢', '🟡'], `20 ÷ 3 = 6 remainder 2, so the 20th item is the second item of the unit: ${at(rbb, 20)}.`)
  b.mc('The pattern A B B is repeated. How many Bs are there in the first 12 letters?', String(rep(['A', 'B', 'B'], 12).filter((x) => x === 'B').length), ['4', '6', '12'], `12 letters is 4 whole units. Each unit has 2 Bs, so there are ${4 * 2} Bs.`)
  b.tx('The number pattern 2, 5, 9 repeats again and again. What is the 14th number?', String(at(['2', '5', '9'], 14)), `14 ÷ 3 = 4 remainder 2, so it is the second number in the unit: ${at(['2', '5', '9'], 14)}.`)
  b.mc('A string of beads repeats every 5 beads and bead number 5 is red. Which of these beads is also red?', '35', ['32', '36', '37'], 'Beads 5, 10, 15, 20, 25, 30, 35 ... are red. These are the multiples of 5. 35 is a multiple of 5.')
  const DAYS = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday']
  b.mc('Day 1 is a Monday. What day of the week is day 15?', at(DAYS, 15), ['Sunday', 'Tuesday', 'Friday'], `The days repeat every 7. 15 ÷ 7 = 2 remainder 1, so day 15 is the first day of the unit: Monday.`)
  b.mc('Today is Wednesday. What day will it be in 10 days?', DAYS[(2 + 10) % 7], ['Sunday', 'Friday', 'Monday'], `10 ÷ 7 = 1 remainder 3. Count on 3 days from Wednesday: Thursday, Friday, Saturday. So it will be ${DAYS[(2 + 10) % 7]}.`)
  letter(['M', 'N', 'O'], 14, ''); letter(['A', 'B', 'C', 'D', 'E'], 23, ''); letter(['A', 'B', 'B', 'C'], 18, '')
  b.mc('The pattern ▲ ● ● ■ is repeated again and again. What is the 30th shape?', ['▲', '●', '●', '■'][(30 - 1) % 4], ['▲', '■', '★'].filter((x) => x !== ['▲', '●', '●', '■'][(30 - 1) % 4]).concat(['◆', '♥']).slice(0, 3), `The unit has 4 shapes. 30 ÷ 4 = 7 remainder 2, so the 30th shape is the 2nd item of the unit: ●.`)
  b.mc('Today is Friday. What day of the week will it be in 20 days?', DAYS[(4 + 20) % 7], ['Friday', 'Wednesday', 'Saturday'], `20 ÷ 7 = 2 remainder 6. Count on 6 days from Friday: Saturday, Sunday, Monday, Tuesday, Wednesday, Thursday. It will be ${DAYS[(4 + 20) % 7]}.`)
  b.tx('The pattern 3, 1, 4 is repeated again and again. What is the 20th number?', String(at(['3', '1', '4'], 20)), `20 ÷ 3 = 6 remainder 2, so the 20th number is the 2nd in the unit: ${at(['3', '1', '4'], 20)}.`)
  b.tx('The pattern 2, 4, 6 is repeated again and again. What is the 25th number?', String(at(['2', '4', '6'], 25)), `25 ÷ 3 = 8 remainder 1, so the 25th number is the 1st in the unit: ${at(['2', '4', '6'], 25)}.`)
  b.mc('The pattern A B C D is repeated. How many times does the letter C appear in the first 30 letters?', '7', ['8', '6', '30'], '30 ÷ 4 = 7 remainder 2. There are 7 whole units, each with one C. The 2 extra letters are A and B, so no more Cs. The answer is 7.')
  return b.out
})()

// ───────── GROWING PATTERNS ─────────
const pg = (() => {
  const b = bank('patterns-growing', 'pg')
  const seqText = (g: (k: number) => number, upTo: number) => Array.from({ length: upTo }, (_, i) => `Pattern ${i + 1}: ${g(i + 1)}`).join(', ')
  const tri = (k: number) => 2 * k + 1, sqs = (k: number) => 3 * k + 1
  b.mc(`Matchsticks make a row of triangles. ${seqText(tri, 3)}. How many matchsticks are in Pattern 5?`, String(tri(5)), near(tri(5), 1, -1, 2, 3).map((s) => s), `The number of sticks goes up by 2 each time: 3, 5, 7, 9, ${tri(5)}.`)
  b.mc(`Matchsticks make a row of triangles. ${seqText(tri, 3)}. How many matchsticks are in Pattern 10?`, String(tri(10)), near(tri(10), 1, -1, 2, 10), `Pattern 10 is 9 steps on from Pattern 1. 3 + 9 × 2 = ${tri(10)}.`)
  b.mc(`Matchsticks make a row of squares. ${seqText(sqs, 3)}. How many matchsticks are in Pattern 6?`, String(sqs(6)), near(sqs(6), 1, -1, 3, 2), `The pattern grows by 3 each time: 4, 7, 10, 13, 16, ${sqs(6)}.`)
  b.mc(`${seqText(sqs, 4)}. How many matchsticks are in Pattern 10?`, String(sqs(10)), near(sqs(10), 3, -3, 1, 10), `Pattern 10 is 9 steps on from Pattern 1. 4 + 9 × 3 = ${sqs(10)}.`)
  b.mc('Each pattern has 3 more dots than the one before. Pattern 1 has 3 dots. How many dots are in Pattern 8?', String(3 * 8), near(24, 3, -3, 1, 8), `3, 6, 9, 12, 15, 18, 21, 24. Pattern 8 has 3 × 8 = 24 dots.`)
  b.mc('What is the next number in this pattern? 1, 4, 9, 16, 25, ...', '36', ['35', '34', '49'], 'The differences are 3, 5, 7, 9, so the next difference is 11. 25 + 11 = 36.')
  b.mc('What is the next number in this pattern? 2, 5, 10, 17, ...', '26', ['24', '25', '27'], 'The differences are 3, 5, 7, so the next difference is 9. 17 + 9 = 26.')
  b.mc('Pattern 1 uses 5 tiles. Each pattern after that uses 4 more tiles. How many tiles are in Pattern 8?', String(5 + 7 * 4), near(5 + 7 * 4, 4, -4, 5, 8), `Pattern 8 is 7 steps on from Pattern 1. 5 + 7 × 4 = ${5 + 7 * 4}.`)
  b.mc('A pattern starts at 3 sticks and grows by 2 each time. Which pattern number uses 31 sticks?', String((31 - 3) / 2 + 1), ['14', '16', '15.5'].filter((x) => x !== '15.5').concat(['13']), `From 3 to 31 is a rise of 28. 28 ÷ 2 = 14 steps. That is Pattern 14 + 1 = Pattern 15.`)
  b.tx('Pattern 1 has 4 squares, Pattern 2 has 7 and Pattern 3 has 10. How many squares are in Pattern 12?', String(4 + 11 * 3), `The pattern grows by 3. 4 + 11 × 3 = ${4 + 11 * 3}.`)
  b.mc('Which describes this pattern? 5, 9, 13, 17, 21', 'Add 4 each time', ['Add 5 each time', 'Multiply by 2', 'Add 3 each time'], '9 − 5 = 4, 13 − 9 = 4, 17 − 13 = 4, 21 − 17 = 4. The rule is add 4.')
  b.mc('Pattern 1 has 2 dots, Pattern 2 has 4, Pattern 3 has 8. If it keeps doubling, how many dots are in Pattern 5?', String(2 ** 5), ['16', '20', '24'], 'Double each time: 2, 4, 8, 16, 32. Pattern 5 has 32.')
  b.mc(`Matchsticks make a row of squares. ${seqText(sqs, 3)}. How many matchsticks are in Pattern 8?`, String(sqs(8)), near(sqs(8), 3, -3, 1, 8), `The pattern grows by 3 each time. Pattern 8 is 7 steps on from Pattern 1. 4 + 7 × 3 = ${sqs(8)}.`)
  b.mc(`Matchsticks make a row of triangles. ${seqText(tri, 3)}. How many matchsticks are in Pattern 8?`, String(tri(8)), near(tri(8), 2, -2, 1, 8), `3 + 7 × 2 = ${tri(8)}.`)
  b.mc('Pattern 1 has 5 dots. Each pattern has 3 more dots than the one before. How many dots are in Pattern 9?', String(5 + 8 * 3), near(5 + 8 * 3, 3, -3, 5, 1), `Pattern 9 is 8 steps on from Pattern 1. 5 + 8 × 3 = ${5 + 8 * 3}.`)
  b.mc('Pattern 1 has 10 tiles and each pattern has 5 more tiles than the one before. How many tiles are in Pattern 6?', String(10 + 5 * 5), near(35, 5, -5, 10, 1), '10, 15, 20, 25, 30, 35. Pattern 6 has 35 tiles.')
  b.mc('What is the next number? 3, 8, 15, 24, ...', '35', ['33', '34', '36'], 'The differences are 5, 7, 9, so the next difference is 11. 24 + 11 = 35.')
  b.mc('What is the next number? 2, 3, 5, 8, 12, ...', '17', ['16', '18', '15'], 'The differences are 1, 2, 3, 4, so the next difference is 5. 12 + 5 = 17.')
  b.mc('Pattern 1 has 6 sticks and each pattern has 4 more. Which pattern number has 38 sticks?', String((38 - 6) / 4 + 1), ['8', '10', '7'], 'From 6 to 38 is a rise of 32. 32 ÷ 4 = 8 steps, so it is Pattern 8 + 1 = Pattern 9.')
  b.tx('Pattern 1 has 7 sticks and each pattern has 5 more. How many sticks are in Pattern 15?', String(7 + 14 * 5), `Pattern 15 is 14 steps on from Pattern 1. 7 + 14 × 5 = ${7 + 14 * 5}.`)
  b.mc('What is the rule for this growing pattern? 4, 10, 16, 22', 'Add 6 each time', ['Add 4 each time', 'Multiply by 2', 'Add 5 each time'], '10 − 4 = 6, 16 − 10 = 6, 22 − 16 = 6.')
  return b.out
})()

// ───────── FUNCTION MACHINES ─────────
const fn = (() => {
  const b = bank('function-machines', 'fn')
  b.mc('A function machine does × 3 then + 2. The input is 6. What is the output?', String(6 * 3 + 2), near(20, 2, -2, 4, 8).map((s) => s), `Do the steps in order: 6 × 3 = 18, then 18 + 2 = 20.`)
  b.mc('A function machine does + 4 then × 2. The input is 9. What is the output?', String((9 + 4) * 2), near(26, 4, -4, 5, 10), `Do the steps in order: 9 + 4 = 13, then 13 × 2 = 26.`)
  b.mc('A function machine does ÷ 4 then + 7. The input is 12. What is the output?', String(12 / 4 + 7), near(10, 2, -2, 5, 3), `12 ÷ 4 = 3, then 3 + 7 = 10.`)
  b.mc('The output is 20 from the machine × 3 then + 2. What was the input?', '6', ['7', '18', '5'], 'Work backwards with the opposites. 20 − 2 = 18 and then 18 ÷ 3 = 6. Check: 6 × 3 = 18, 18 + 2 = 20.')
  b.mc('Inputs 4, 7 and 10 give outputs 12, 21 and 30. What is the rule?', '× 3', ['+ 8', '× 4', '+ 3'], '4 × 3 = 12, 7 × 3 = 21 and 10 × 3 = 30. The rule works for every pair.')
  b.pick('Input 5 gives output 13 and input 8 gives output 19. Which machine is it?', ['× 2 then + 3', '× 3 then − 2', '+ 8', '× 2 then + 5'], (o) => (o === '× 2 then + 3') && 5 * 2 + 3 === 13 && 8 * 2 + 3 === 19, '5 × 2 + 3 = 13 and 8 × 2 + 3 = 19. Another rule may work for one pair (5 × 3 − 2 = 13), but it must work for both pairs (8 × 3 − 2 = 22, which is not 19).')
  b.mc('Input 4. Which machine gives the greater output: "+ 3 then × 2" or "× 2 then + 3"?', '+ 3 then × 2', ['× 2 then + 3', 'They give the same output', 'It depends on the input'], `+ 3 then × 2: (4 + 3) × 2 = ${(4 + 3) * 2}. × 2 then + 3: 4 × 2 + 3 = ${4 * 2 + 3}. The order of the steps matters.`)
  b.mc('Machine 1 does + 3 and its output goes into Machine 2, which does × 2. The input is 3. What is the final output?', String((3 + 3) * 2), ['9', '8', '15'], 'Machine 1: 3 + 3 = 6. Machine 2: 6 × 2 = 12.')
  b.mc('A machine does × 5 then − 1. What is the output for the inputs 2, 4 and 6?', `${2 * 5 - 1}, ${4 * 5 - 1}, ${6 * 5 - 1}`, ['11, 21, 31', '10, 20, 30', '9, 19, 28'], '2 × 5 − 1 = 9, 4 × 5 − 1 = 19, 6 × 5 − 1 = 29.')
  b.mc('The output is 50 from the machine × 4 then + 10. What was the input?', String((50 - 10) / 4), ['15', '12', '9'], 'Work backwards. 50 − 10 = 40, then 40 ÷ 4 = 10. Check: 10 × 4 = 40, 40 + 10 = 50.')
  b.tx('A machine does × 7. What is the output when the input is 8?', String(56), '8 × 7 = 56.')
  b.tx('A machine does + 15 then ÷ 3. What is the output when the input is 12?', String((12 + 15) / 3), `12 + 15 = 27, then 27 ÷ 3 = ${(12 + 15) / 3}.`)
  b.mc('A function machine does × 4 then − 3. The input is 7. What is the output?', String(7 * 4 - 3), near(25, 3, -3, 4, 6), '7 × 4 = 28, then 28 − 3 = 25.')
  b.mc('A function machine does ÷ 2 then + 9. The input is 18. What is the output?', String(18 / 2 + 9), near(18, 2, -2, 9, 3), '18 ÷ 2 = 9, then 9 + 9 = 18.')
  b.mc('A function machine does − 6 then × 5. The input is 10. What is the output?', String((10 - 6) * 5), near(20, 5, -5, 10, 30), '10 − 6 = 4, then 4 × 5 = 20.')
  b.mc('The output is 31 from the machine × 5 then + 1. What was the input?', String((31 - 1) / 5), ['5', '7', '30'], 'Work backwards. 31 − 1 = 30, then 30 ÷ 5 = 6. Check: 6 × 5 = 30, 30 + 1 = 31.')
  b.mc('The output is 18 from the machine + 3 then × 2. What was the input?', String(18 / 2 - 3), ['5', '7', '15'], 'Work backwards. 18 ÷ 2 = 9, then 9 − 3 = 6. Check: (6 + 3) × 2 = 18.')
  b.mc('Inputs 3, 6 and 9 give outputs 8, 14 and 20. What is the rule?', '× 2 then + 2', ['× 2 then + 3', '+ 5', '× 3 then − 1'], '3 × 2 + 2 = 8, 6 × 2 + 2 = 14 and 9 × 2 + 2 = 20. The rule works for every pair.')
  b.mc('A machine does × 4 then − 1. What are the outputs for the inputs 3, 5 and 8?', `${3 * 4 - 1}, ${5 * 4 - 1}, ${8 * 4 - 1}`, ['12, 20, 32', '11, 19, 30', '13, 21, 33'], '3 × 4 − 1 = 11, 5 × 4 − 1 = 19, 8 × 4 − 1 = 31.')
  b.tx('A machine does × 6. What is the output when the input is 9?', String(54), '9 × 6 = 54.')
  b.tx('A machine does + 8 then × 3. What is the output when the input is 4?', String((4 + 8) * 3), `4 + 8 = 12, then 12 × 3 = ${(4 + 8) * 3}.`)
  return b.out
})()

// ───────── EQUIVALENCE & BALANCED EQUATIONS ─────────
const eq = (() => {
  const b = bank('equivalence-equations', 'eq')
  b.mc('Find the missing number: 6 + □ = 15', '9', ['8', '21', '10'], 'Subtract 6 from both sides: 15 − 6 = 9. Check: 6 + 9 = 15.')
  b.mc('Find the missing number: 12 + 5 = 10 + □', String(12 + 5 - 10), ['5', '17', '8'], `The left side is 17. 17 − 10 = 7, so □ = 7. Check: 10 + 7 = 17.`)
  b.mc('Find the missing number: 3 × 8 = 6 × □', String(24 / 6), ['3', '2', '8'], 'The left side is 3 × 8 = 24. 6 × □ = 24, so □ = 24 ÷ 6 = 4.')
  b.mc('Find the missing number: 4 × □ = 2 × 18', String(36 / 4), ['8', '7', '36'], '2 × 18 = 36. 4 × □ = 36, so □ = 36 ÷ 4 = 9.')
  b.mc('Find the missing number: 8 + 7 = □ + 9', String(8 + 7 - 9), ['7', '5', '15'], '8 + 7 = 15. □ + 9 = 15, so □ = 6.')
  b.mc('Find the missing number: □ × 5 = 4 × 10', String(40 / 5), ['6', '4', '10'], '4 × 10 = 40. □ × 5 = 40, so □ = 40 ÷ 5 = 8.')
  b.mc('Find the missing number: 20 − □ = 3 × 4', String(20 - 12), ['7', '12', '9'], '3 × 4 = 12. 20 − □ = 12, so □ = 20 − 12 = 8.')
  b.mc('Find the missing number: 36 ÷ 4 = □ + 2', String(36 / 4 - 2), ['9', '6', '8'], '36 ÷ 4 = 9. □ + 2 = 9, so □ = 7.')
  b.pick('Which calculation is equal to 24 + 6?', ['20 + 10', '25 + 6', '24 + 7', '19 + 10'], (o) => { const [p, q] = o.split(' + ').map(Number); return p + q === 30 }, '24 + 6 = 30 and 20 + 10 = 30. The other sums are 31, 31 and 29.')
  b.pick('Which calculation is equal to 5 × 6?', ['3 × 10', '2 × 12', '4 × 8', '10 × 5'], (o) => { const [p, q] = o.split(' × ').map(Number); return p * q === 30 }, '5 × 6 = 30 and 3 × 10 = 30. The others make 24, 32 and 50.')
  b.mc('Which sign makes this true? 9 × 4 ◯ 6 × 6', '=', ['<', '>', 'Cannot tell'], '9 × 4 = 36 and 6 × 6 = 36. Both sides are the same, so use =.')
  b.tx('Find the missing number: 7 + 8 = 15, so 15 − 8 = ?', String(15 - 8), 'Adding and subtracting are opposites. Subtract 8 from both sides: 15 − 8 = 7.')
  b.tx('Find the missing number: 5 × □ = 6 × 10', String(60 / 5), `6 × 10 = 60. 60 ÷ 5 = ${60 / 5}. Check: 5 × 12 = 60.`)
  b.mc('Find the missing number: 15 − □ = 6', '9', ['8', '21', '10'], '15 − 6 = 9. Check: 15 − 9 = 6.')
  b.mc('Find the missing number: 4 × □ = 36', '9', ['8', '32', '10'], '36 ÷ 4 = 9. Check: 4 × 9 = 36.')
  b.mc('Find the missing number: □ + 14 = 5 × 6', String(30 - 14), ['14', '20', '30'], '5 × 6 = 30. □ + 14 = 30, so □ = 30 − 14 = 16.')
  b.mc('Find the missing number: 7 × 6 = □ × 3', String(42 / 3), ['12', '21', '13'], '7 × 6 = 42. □ × 3 = 42, so □ = 42 ÷ 3 = 14.')
  b.mc('Find the missing number: 18 + 9 = 30 − □', String(30 - 27), ['6', '9', '2'], '18 + 9 = 27. 30 − □ = 27, so □ = 30 − 27 = 3.')
  b.mc('Find the missing number: 2 × 15 = □ + 12', String(30 - 12), ['42', '12', '17'], '2 × 15 = 30. □ + 12 = 30, so □ = 18.')
  b.pick('Which of these equations is TRUE?', ['6 + 9 = 7 + 7', '5 × 4 = 3 × 7', '12 − 5 = 3 + 3', '8 × 2 = 4 × 4'], (o) => o === '8 × 2 = 4 × 4' && 8 * 2 === 4 * 4, '8 × 2 = 16 and 4 × 4 = 16. The others: 15 and 14, 20 and 21, 7 and 6 are not equal.')
  b.mc('Which sign makes this true? 6 + 7 ◯ 4 × 3', '>', ['<', '=', 'Cannot tell'], '6 + 7 = 13 and 4 × 3 = 12. 13 is greater than 12.')
  b.mc('Which sign makes this true? 30 ÷ 5 ◯ 2 × 3', '=', ['<', '>', 'Cannot tell'], '30 ÷ 5 = 6 and 2 × 3 = 6. Both sides are the same.')
  return b.out
})()

// ───────── UNKNOWN SYMBOLS ─────────
const us = (() => {
  const b = bank('unknown-symbols', 'us')
  b.mc('★ + 9 = 17. What number does ★ stand for?', String(17 - 9), ['26', '7', '9'], '★ = 17 − 9 = 8. Check: 8 + 9 = 17.')
  b.mc('6 + x = 13. What is x?', String(13 - 6), ['19', '6', '8'], 'x = 13 − 6 = 7. Check: 6 + 7 = 13.')
  b.mc('2y = 6. What is y?', String(6 / 2), ['12', '4', '2'], '2y means 2 × y. So y = 6 ÷ 2 = 3. Check: 2 × 3 = 6.')
  b.mc('n ÷ 4 = 7. What is n?', String(7 * 4), ['3', '11', '1'], 'The opposite of ÷ 4 is × 4. n = 7 × 4 = 28. Check: 28 ÷ 4 = 7.')
  b.mc('□ − 15 = 22. What is □?', String(22 + 15), ['7', '27', '33'], 'The opposite of subtracting 15 is adding 15. □ = 22 + 15 = 37. Check: 37 − 15 = 22.')
  b.mc('Polly baked 12 buns. There are 9 buns in the tray. How many are missing? Use 9 + y = 12.', String(12 - 9), ['21', '9', '4'], 'y = 12 − 9 = 3. There are 3 buns missing.')
  b.mc('A bag holds n sweets. 4 bags hold 36 sweets altogether. How many sweets are in one bag?', String(36 / 4), ['32', '40', '144'], '4 × n = 36, so n = 36 ÷ 4 = 9.')
  b.mc('🍎 + 🍎 = 14 and 🍎 + 🍌 = 11. What does 🍌 stand for?', String(11 - 14 / 2), ['7', '3', '5'], 'Two apples make 14, so 🍎 = 7. Then 7 + 🍌 = 11, so 🍌 = 4.')
  b.pick('I think of a number and add 6. The answer is 19. Which equation matches?', ['n + 6 = 19', 'n − 6 = 19', '6 − n = 19', 'n + 19 = 6'], (o) => o === 'n + 6 = 19', 'Adding 6 to the number n gives 19, so n + 6 = 19.')
  b.mc('I think of a number and add 6. The answer is 19. What is my number?', String(19 - 6), ['25', '14', '12'], 'n + 6 = 19, so n = 19 − 6 = 13.')
  b.mc('□ × □ = 49. What number does □ stand for?', '7', ['6', '8', '24.5'], '7 × 7 = 49.')
  b.tx('△ + △ + △ = 27. What number does △ stand for?', String(27 / 3), '3 × △ = 27, so △ = 27 ÷ 3 = 9.')
  b.tx('□ × 6 = 54. What is □?', String(54 / 6), '54 ÷ 6 = 9, because 6 × 9 = 54.')
  b.mc('a + 8 = 21. What is a?', String(21 - 8), ['29', '12', '14'], 'a = 21 − 8 = 13. Check: 13 + 8 = 21.')
  b.mc('5k = 35. What is k?', String(35 / 5), ['30', '8', '175'], '5k means 5 × k. k = 35 ÷ 5 = 7.')
  b.mc('m − 9 = 16. What is m?', String(16 + 9), ['7', '24', '26'], 'The opposite of subtracting 9 is adding 9. m = 16 + 9 = 25.')
  b.mc('□ ÷ 3 = 8. What is □?', String(8 * 3), ['5', '11', '2'], 'The opposite of ÷ 3 is × 3. □ = 8 × 3 = 24.')
  b.mc('Tom has some marbles. After he wins 14 more he has 30. Use x + 14 = 30. How many did he start with?', String(30 - 14), ['44', '14', '18'], 'x = 30 − 14 = 16.')
  b.mc('3 bags each hold the same number of apples, 21 apples altogether. How many apples are in one bag?', String(21 / 3), ['18', '24', '63'], '3 × n = 21, so n = 21 ÷ 3 = 7.')
  b.mc('★ + ★ + 5 = 17. What number does ★ stand for?', '6', ['12', '5', '11'], 'Take away 5 from both sides: ★ + ★ = 12, so ★ = 6. Check: 6 + 6 + 5 = 17.')
  b.mc('☆ × 4 = 28. What number does ☆ stand for?', '7', ['24', '32', '6'], '28 ÷ 4 = 7. Check: 7 × 4 = 28.')
  b.tx('■ − 8 = 8. What number does ■ stand for?', '16', 'The opposite of subtracting 8 is adding 8. ■ = 8 + 8 = 16.')
  b.mc('Challenge: 2n + 3 = 11. What is n?', '4', ['5', '8', '7'], 'Take 3 away from both sides: 2n = 8. Then n = 8 ÷ 2 = 4. Check: 2 × 4 + 3 = 11.')
  return b.out
})()

// ───────── FRACTIONS ─────────
type Fr = [number, number]
const fr = ([n, d]: Fr) => `${n}/${d}`
const bar = (shaded: number, total: number) => '🟦'.repeat(shaded) + '⬜'.repeat(total - shaded)
const cmpFr = (a: Fr, b: Fr) => a[0] * b[1] - b[0] * a[1]
const simplify = ([n, d]: Fr): Fr => { const g = gcd(n, d); return [n / g, d / g] }
const sym = (c: number) => (c < 0 ? '<' : c > 0 ? '>' : '=')

const fmo = (() => {
  const b = bank('fractions-modelling', 'fmo')
  const shade = (s: number, t: number) => b.mc(`The bar is split into equal parts. What fraction is shaded? ${bar(s, t)}`, fr([s, t]), [fr([t - s, t]), fr([s, t - s]), fr([t, s])], `Count all the equal parts for the denominator: ${t}. Count the shaded parts for the numerator: ${s}. The fraction is ${fr([s, t])}.`)
  shade(3, 4); shade(2, 3); shade(5, 8); shade(7, 10); shade(1, 6)
  b.mc('In the fraction 5/8, what is the denominator?', '8', ['5', '3', '13'], 'The denominator is the bottom number. It shows how many equal parts the whole is divided into.')
  b.mc('In the fraction 5/8, what is the numerator?', '5', ['8', '3', '13'], 'The numerator is the top number. It shows how many parts you have.')
  b.pick('Which of these is a unit fraction?', ['1/5', '2/5', '3/4', '4/9'], (o) => o.startsWith('1/'), 'A unit fraction has a numerator of 1.')
  b.mc('A set has 9 beads: 2 are yellow, 3 are red and 4 are pink. What fraction of the beads are red?', fr([3, 9]), ['3/6', '6/9', '9/3'], 'The whole set is 9 beads, so the denominator is 9. 3 of them are red, so 3/9 are red.')
  b.mc('A pizza is cut into 8 equal slices. Amy eats 3 slices. What fraction of the pizza is left?', fr([5, 8]), ['3/8', '5/3', '3/5'], '8 − 3 = 5 slices are left out of 8, so 5/8 is left.')
  b.mc('There are 15 counters and 1/5 of them are red. How many red counters are there?', String(15 / 5), ['5', '1', '10'], '15 ÷ 5 = 3, so 1/5 of 15 is 3 counters.')
  b.mc('A number line from 0 to 1 is split into 6 equal parts. What fraction is 4 parts along from 0?', fr([4, 6]), ['4/4', '1/4', '4/10'], 'Each part is 1/6. Four parts along is 4/6.')
  b.mc('On a number line from 0 to 1 split into 6 equal parts, 3/6 is the same as which fraction?', fr([1, 2]), ['1/3', '1/6', '2/3'], '3/6 is halfway along the line from 0 to 1. Dividing top and bottom by 3 gives 1/2.')
  b.mc('A shape is split into 3 parts of different sizes and one part is shaded. Why is it NOT 1/3?', 'The parts are not equal in size', ['It has too few parts', 'The shaded part is too big', 'Fractions need an even number of parts'], 'A fraction describes equal parts of a whole. If the parts are different sizes you cannot use a fraction like 1/3.')
  b.mc(`${'⭐'.repeat(5) + '🌑'.repeat(3)} What fraction of these 8 shapes are stars?`, fr([5, 8]), ['5/3', '3/8', '8/5'], '5 of the 8 shapes are stars, so 5/8 are stars.')
  b.tx('A bar is split into 10 equal parts and 9 parts are shaded. What is the denominator?', '10', 'The denominator is the number of equal parts: 10.')
  shade(4, 5); shade(3, 10); shade(2, 8); shade(6, 8)
  b.mc(`What fraction is NOT shaded? ${bar(2, 5)}`, fr([3, 5]), ['2/5', '3/2', '5/3'], '5 equal parts, 2 shaded, so 5 − 2 = 3 are not shaded. 3/5 are not shaded.')
  b.pick('Which of these is NOT a unit fraction?', ['1/2', '1/7', '3/7', '1/10'], (o) => !o.startsWith('1/'), 'A unit fraction has 1 as the numerator. 3/7 has 3, so it is not a unit fraction.')
  b.mc('A cake is cut into 6 equal slices. Ben eats 1 slice and Cara eats 2 slices. What fraction of the cake did they eat?', fr([3, 6]), ['2/6', '1/6', '3/3'], '1 + 2 = 3 slices out of 6, so 3/6.')
  b.mc('There are 12 cars: 5 red, 4 blue and 3 white. What fraction of the cars are blue?', fr([4, 12]), ['4/8', '5/12', '4/3'], 'The whole set is 12 cars. 4 are blue, so 4/12.')
  b.mc(`${'🟣'.repeat(2) + '🟡'.repeat(8)} What fraction of these counters are purple?`, fr([2, 10]), ['2/8', '8/10', '10/2'], '2 of the 10 counters are purple, so 2/10.')
  b.mc('In the fraction 7/12, what is the denominator?', '12', ['7', '5', '19'], 'The denominator is the bottom number: 12.')
  b.tx('In the fraction 7/12, what is the numerator?', '7', 'The numerator is the top number: 7.')
  return b.out
})()

const fc = (() => {
  const b = bank('fractions-compare', 'fc')
  const sorted = (a: Fr[]) => [...a].sort(cmpFr)
  const pairQ = (x: Fr, y: Fr, why: string) => b.mc(`Which symbol goes in the box? ${fr(x)} ◯ ${fr(y)}`, sym(cmpFr(x, y)), ['<', '>', '='].filter((s) => s !== sym(cmpFr(x, y))).concat(['Cannot tell']), why)
  pairQ([3, 8], [5, 8], 'Same denominator: the bigger numerator is bigger. 3/8 < 5/8.')
  pairQ([3, 4], [5, 8], '3/4 = 6/8. Now compare 6/8 with 5/8: 6/8 > 5/8, so 3/4 > 5/8.')
  pairQ([2, 3], [3, 5], 'Use fifteenths: 2/3 = 10/15 and 3/5 = 9/15. 10/15 > 9/15, so 2/3 > 3/5.')
  pairQ([1, 2], [4, 8], '4/8 = 1/2, so the fractions are equal.')
  pairQ([7, 10], [3, 5], '3/5 = 6/10. 7/10 > 6/10, so 7/10 > 3/5.')
  pairQ([5, 6], [3, 4], 'Use twelfths: 5/6 = 10/12 and 3/4 = 9/12. 10/12 > 9/12, so 5/6 > 3/4.')
  b.pick('Which unit fraction is the biggest?', ['1/5', '1/8', '1/10', '1/12'], (o) => cmpFr([1, Number(o.slice(2))], [1, 5]) === 0, 'For unit fractions, the smaller the denominator, the bigger the fraction. 1/5 is the biggest here.')
  b.mc('Which list shows the fractions in order from smallest to largest?', sorted([[1, 2], [1, 4], [1, 5], [1, 6]]).map(fr).join(', '), ['1/2, 1/4, 1/5, 1/6', '1/4, 1/6, 1/5, 1/2', '1/5, 1/6, 1/4, 1/2'], 'With unit fractions, the larger the denominator, the smaller the fraction: 1/6 < 1/5 < 1/4 < 1/2.')
  b.mc('Which fraction is the largest?', fr([8, 9]), ['2/9', '4/9', '5/9'], 'All have the same denominator, so the one with the biggest numerator is the largest: 8/9.')
  b.pick('Which fraction is between 1/4 and 3/4?', ['2/4', '5/4', '3/4', '0/4'], (o) => cmpFr([Number(o[0]), 4], [1, 4]) > 0 && cmpFr([Number(o[0]), 4], [3, 4]) < 0, '2/4 is bigger than 1/4 and smaller than 3/4.')
  b.mc('Zara eats 3/8 of a pizza. Leo eats 1/2 of the same pizza. Who eats more?', 'Leo', ['Zara', 'They eat the same', 'You cannot tell'], '1/2 = 4/8. 4/8 is more than 3/8, so Leo ate more.')
  b.mc('A large circle and a small circle are shaded. Why can you NOT tell which shaded part is bigger just by comparing 1/4 and 1/2?', 'The two circles (wholes) are different sizes', ['1/4 is always bigger than 1/2', 'Fractions cannot be compared', 'The circles are the same colour'], 'Fractions can only be compared when they are parts of the same whole. If the wholes are different sizes, the fractions tell you nothing about which part is bigger.')
  b.mc('Which list shows the fractions in order from smallest to largest? 5/8, 1/8, 7/8, 3/8', '1/8, 3/8, 5/8, 7/8', ['7/8, 5/8, 3/8, 1/8', '1/8, 5/8, 3/8, 7/8', '3/8, 1/8, 5/8, 7/8'], 'The denominators are the same, so order the numerators: 1, 3, 5, 7.')
  pairQ([1, 3], [1, 4], 'Unit fractions: the smaller the denominator, the bigger the fraction. 1/3 > 1/4.')
  pairQ([4, 5], [7, 10], '4/5 = 8/10. 8/10 > 7/10, so 4/5 > 7/10.')
  pairQ([3, 6], [1, 2], '3/6 = 1/2, so the fractions are equal.')
  pairQ([5, 12], [1, 3], '1/3 = 4/12. 5/12 > 4/12, so 5/12 > 1/3.')
  pairQ([2, 9], [2, 5], 'Same numerator: the smaller denominator gives the bigger fraction. 2/9 < 2/5.')
  b.pick('Which unit fraction is the smallest?', ['1/3', '1/9', '1/6', '1/4'], (o) => o === '1/9', 'For unit fractions, the larger the denominator, the smaller the fraction. 1/9 is the smallest here.')
  b.mc('Which list shows the fractions in order from smallest to largest? 3/4, 1/4, 2/4, 4/4', '1/4, 2/4, 3/4, 4/4', ['4/4, 3/4, 2/4, 1/4', '2/4, 1/4, 3/4, 4/4', '1/4, 3/4, 2/4, 4/4'], 'The denominators are the same, so order the numerators: 1, 2, 3, 4.')
  b.mc('Which is larger, 5/8 or 3/4?', '3/4', ['5/8', 'They are equal', 'Cannot tell'], '3/4 = 6/8. 6/8 is more than 5/8, so 3/4 is larger.')
  return b.out
})()

const fe = (() => {
  const b = bank('fractions-equivalent', 'fe')
  const missTop = (x: Fr, d2: number) => { const m = d2 / x[1], ans = x[0] * m; must(Number.isInteger(m), `missTop ${x}`); b.mc(`Find the missing number: ${fr(x)} = ◯/${d2}`, String(ans), [String(x[0] + (d2 - x[1])), String(ans + 1), String(ans - 1)], `${x[1]} × ${m} = ${d2}, so multiply the numerator by ${m} too: ${x[0]} × ${m} = ${ans}. So ${fr(x)} = ${ans}/${d2}. (Adding to the top and bottom does not work.)`) }
  missTop([2, 3], 12); missTop([3, 4], 20)
  b.mc('Find the missing number: 5/6 = 20/◯', String(24), ['23', '25', '120'], '5 × 4 = 20, so multiply the denominator by 4 as well: 6 × 4 = 24. So 5/6 = 20/24.')
  b.mc('Find the missing number: 1/2 = 12/◯', '24', ['13', '12', '14'], '1 × 12 = 12, so multiply the denominator by 12 as well: 2 × 12 = 24. So 1/2 = 12/24.')
  b.mc('Find the missing number: 4/10 = ◯/5', '2', ['1', '4', '3'], '10 ÷ 2 = 5, so divide the numerator by 2 too: 4 ÷ 2 = 2. So 4/10 = 2/5.')
  const simp = (x: Fr) => { const s = simplify(x), g = gcd(x[0], x[1]); must(g > 1, `simp ${x}`); b.mc(`Write ${fr(x)} in its simplest form.`, fr(s), [fr([x[0] / g * 2 > x[0] ? x[0] : x[0] / g, x[1]]), fr([x[0], x[1] / g]), fr([x[0] + 1, x[1] + 1])], `Divide the numerator and the denominator by their highest common factor, ${g}: ${x[0]} ÷ ${g} = ${s[0]} and ${x[1]} ÷ ${g} = ${s[1]}. So ${fr(x)} = ${fr(s)}.`) }
  simp([4, 8]); simp([6, 9]); simp([18, 24]); simp([12, 20]); simp([10, 40])
  b.pick('Which fraction is equivalent to 2/5?', ['4/10', '2/10', '5/2', '3/6'], (o) => { const [p, q] = o.split('/').map(Number); return cmpFr([p, q], [2, 5]) === 0 }, 'Multiply the top and bottom of 2/5 by 2: 2 × 2 = 4 and 5 × 2 = 10. So 2/5 = 4/10.')
  b.pick('Which fraction is already in its simplest form?', ['4/6', '5/8', '9/12', '10/15'], (o) => { const [p, q] = o.split('/').map(Number); return gcd(p, q) === 1 }, '5 and 8 have no common factor other than 1, so 5/8 is in its simplest form. 4/6, 9/12 and 10/15 can all be simplified.')
  b.pick('Which of these is NOT equivalent to 1/2?', ['3/6', '5/10', '4/9', '6/12'], (o) => { const [p, q] = o.split('/').map(Number); return cmpFr([p, q], [1, 2]) !== 0 }, '3/6, 5/10 and 6/12 all simplify to 1/2. 4/9 does not: 4 is not half of 9.')
  b.tx('Simplify 15/25. Write the numerator of the simplest form.', String(simplify([15, 25])[0]), `15 ÷ 5 = 3 and 25 ÷ 5 = 5, so 15/25 = 3/5. The numerator is 3.`)
  b.tx('Simplify 14/21. Write the denominator of the simplest form.', String(simplify([14, 21])[1]), `14 ÷ 7 = 2 and 21 ÷ 7 = 3, so 14/21 = 2/3. The denominator is 3.`)
  missTop([1, 4], 12); missTop([3, 5], 20); missTop([5, 6], 18)
  b.mc('Find the missing number: 6/8 = ◯/4', '3', ['2', '4', '6'], '8 ÷ 2 = 4, so divide the numerator by 2 too: 6 ÷ 2 = 3. So 6/8 = 3/4.')
  simp([8, 12]); simp([15, 35]); simp([16, 24]); simp([30, 45])
  b.pick('Which fraction is equivalent to 3/4?', ['6/8', '3/8', '4/3', '6/4'], (o) => { const [p, q] = o.split('/').map(Number); return cmpFr([p, q], [3, 4]) === 0 }, 'Multiply the top and bottom of 3/4 by 2: 3 × 2 = 6 and 4 × 2 = 8. So 3/4 = 6/8.')
  b.tx('Simplify 9/27. Write the denominator of the simplest form.', String(simplify([9, 27])[1]), '9 ÷ 9 = 1 and 27 ÷ 9 = 3, so 9/27 = 1/3. The denominator is 3.')
  b.tx('Simplify 20/50. Write the numerator of the simplest form.', String(simplify([20, 50])[0]), '20 ÷ 10 = 2 and 50 ÷ 10 = 5, so 20/50 = 2/5. The numerator is 2.')
  return b.out
})()

const fa = (() => {
  const b = bank('fractions-amounts', 'fa')
  const amt = (n: number, d: number, total: number) => {
    must(total % d === 0, `fa ${n}/${d} of ${total}`)
    const one = total / d, ans = one * n
    b.mc(`What is ${n}/${d} of ${f(total)}?`, f(ans), [f(one), f(total * n), f(ans + one)].concat(near(ans, 1, -1)), `Divide by the denominator: ${f(total)} ÷ ${d} = ${f(one)}, so 1/${d} is ${f(one)}. Multiply by the numerator: ${f(one)} × ${n} = ${f(ans)}.`)
  }
  amt(3, 4, 24); amt(2, 5, 20); amt(4, 6, 54); amt(7, 9, 72); amt(9, 12, 36); amt(5, 6, 42); amt(3, 8, 56)
  b.tx('What is 1/8 of 64?', String(64 / 8), '64 ÷ 8 = 8.')
  b.tx('What is 3/10 of 90?', String(90 / 10 * 3), `90 ÷ 10 = 9 and 9 × 3 = ${90 / 10 * 3}.`)
  b.tx('What is 2/3 of 45?', String(45 / 3 * 2), `45 ÷ 3 = 15 and 15 × 2 = ${45 / 3 * 2}.`)
  b.mc('A book has 120 pages. Maya reads 3/5 of it. How many pages has she read?', String(120 / 5 * 3), ['24', '40', '60'], `120 ÷ 5 = 24 and 24 × 3 = ${120 / 5 * 3} pages.`)
  b.mc('A jug holds 800 ml of juice. It is 5/8 full. How much juice is in the jug?', `${800 / 8 * 5} ml`, ['100 ml', '160 ml', '400 ml'], `800 ÷ 8 = 100 and 100 × 5 = ${800 / 8 * 5} ml.`)
  b.mc('Lily has £36. She spends 2/9 of it. How much does she have left?', `£${36 - 36 / 9 * 2}`, ['£8', '£4', '£32'], `36 ÷ 9 = 4 and 4 × 2 = 8, so she spends £8. £36 − £8 = £${36 - 36 / 9 * 2} left.`)
  b.mc('There are 28 children in a class. 3/4 of them walk to school. How many do NOT walk?', String(28 - 28 / 4 * 3), ['21', '3', '14'], `28 ÷ 4 = 7 and 7 × 3 = 21 walk. 28 − 21 = ${28 - 28 / 4 * 3} do not walk. (Or 1/4 of 28 = 7.)`)
  amt(2, 3, 27); amt(5, 8, 40); amt(3, 5, 35); amt(4, 9, 63); amt(7, 10, 80); amt(3, 7, 42); amt(5, 12, 60)
  b.mc('Sam has 48 stickers. He gives 1/6 of them away. How many stickers does he have left?', String(48 - 48 / 6), ['8', '6', '42'], '48 ÷ 6 = 8 stickers are given away. 48 − 8 = 40 left.')
  b.mc('A lesson lasts 60 minutes. 2/5 of the time is spent reading. How many minutes is that?', `${60 / 5 * 2} minutes`, ['12 minutes', '30 minutes', '36 minutes'], '60 ÷ 5 = 12 and 12 × 2 = 24 minutes.')
  b.mc('A game costs £45. In a sale it is reduced by 1/5. How much is taken off?', `£${45 / 5}`, ['£5', '£15', '£36'], '45 ÷ 5 = 9, so £9 is taken off.')
  b.tx('What is 3/4 of 100?', String(75), '100 ÷ 4 = 25 and 25 × 3 = 75.')
  b.tx('What is 1/10 of 250?', String(25), '250 ÷ 10 = 25.')
  return b.out
})()

const topicOf = (q: Question) => q.topicId

/** All maths questions, each carrying the sources of its topic. */
export const MATHS: Question[] = [...ar, ...mu, ...tt, ...dv, ...fm, ...dh, ...sg, ...pv, ...ng, ...sq, ...oc, ...rn, ...rd, ...pr, ...pg, ...fn, ...eq, ...us, ...fmo, ...fc, ...fe, ...fa]
  .map((q) => ({ ...q, sources: q.sources ?? TOPIC_SOURCES[topicOf(q)] }))
