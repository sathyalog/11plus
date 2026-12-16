import type { Figure } from '../types'
import { dots, fig, mcq, sh } from './helpers'

const n = (id: string, topic: string, prompt: string, options: Figure[] | string[], a: number, why: string, extra = {}) =>
  mcq(id, topic, 'nvr', prompt, options, a, why, extra)

const circ = (fill: 'none' | 'black', size = 0.62) => fig([sh('circle', { fill, size })])
const sq = (fill: 'none' | 'black', size = 0.58) => fig([sh('square', { fill, size })])
const tri = (fill: 'none' | 'black', size = 0.66, rot = 0) => fig([sh('triangle', { fill, size, rot })])
const arrow = (rot: number) => fig([sh('arrow', { rot, size: 0.75 })])
const dotsFig = (k: number) => fig(dots(k))
const outerDots = (outer: 'circle' | 'square', k: number) => fig([sh(outer, { size: 0.86 }), ...dots(k, 0.62, 0.11)])

export const NVR = [
  // ── Codes ──
  n('nv-co-1', 'codes', 'Work out what each code letter means. Which code belongs to the last picture?',
    ['CX', 'CY', 'BY', 'AY', 'BX'], 1,
    'The first letter is the shape: A = circle, B = square, C = triangle. The second letter is shading: X = white, Y = black. The last picture is a black triangle: C then Y = CY.',
    { figures: [fig([sh('circle')], 'AX'), fig([sh('square', { fill: 'black' })], 'BY'), fig([sh('triangle')], 'CX'), fig([sh('circle', { fill: 'black' })], 'AY'), fig([sh('triangle', { fill: 'black' })], '??')], layout: 'row' }),
  n('nv-co-2', 'codes', 'Work out what each code letter means. Which code belongs to the last picture?',
    ['RN', 'QN', 'RM', 'PN', 'PM'], 0,
    'The first letter is the number of dots: P = 1, Q = 2, R = 3. The second letter is the outer shape: M = circle, N = square. Three dots in a square = RN.',
    { figures: [{ ...outerDots('circle', 1), label: 'PM' }, { ...outerDots('square', 2), label: 'QN' }, { ...outerDots('circle', 3), label: 'RM' }, { ...outerDots('circle', 2), label: 'QM' }, { ...outerDots('square', 3), label: '??' }] }),
  n('nv-co-3', 'codes', 'Work out what each code letter means. Which code belongs to the last picture?',
    ['DT', 'ET', 'DV', 'EV', 'EU'], 3,
    'The first letter is size: D = small, E = large. The second letter is direction: T = pointing up, V = pointing down. A large triangle pointing down = EV. Shading does not change the code.',
    { figures: [fig([sh('triangle', { size: 0.4 })], 'DT'), fig([sh('triangle', { size: 0.8 })], 'ET'), fig([sh('triangle', { size: 0.4, rot: 180 })], 'DV'), fig([sh('triangle', { size: 0.8, fill: 'grey' })], 'ET'), fig([sh('triangle', { size: 0.8, rot: 180, fill: 'black' })], '??')] }),

  // ── Matrices ──
  n('nv-ma-1', 'matrices', 'Which picture completes the grid?', [circ('none'), sq('none'), tri('none'), sq('black')], 1,
    'Across each row the shape changes from circle to square. Down each column the shading changes. Bottom row is white, so the missing square is a white square.',
    { layout: 'grid2', figures: [circ('black'), sq('black'), circ('none')] }),
  n('nv-ma-2', 'matrices', 'Which picture completes the grid?', [outerDots('circle', 1), outerDots('square', 2), outerDots('circle', 3), outerDots('circle', 2)], 3,
    'Across a row the number of dots goes from 1 to 2. Down a column the outer shape changes from square to circle. So the missing picture is a circle with 2 dots.',
    { layout: 'grid2', figures: [outerDots('square', 1), outerDots('square', 2), outerDots('circle', 1)] }),
  n('nv-ma-3', 'matrices', 'Which picture completes the grid?',
    [fig([sh('star', { size: 0.4 })]), fig([sh('triangle', { size: 0.8 })]), fig([sh('star', { size: 0.8 })]), fig([sh('circle', { size: 0.8 })])], 2,
    'Across the row the shape gets bigger (small to large). Down the column the shape changes from triangle to star. The missing picture is a large star.',
    { layout: 'grid2', figures: [fig([sh('triangle', { size: 0.4 })]), fig([sh('triangle', { size: 0.8 })]), fig([sh('star', { size: 0.4 })])] }),

  // ── Analogies ──
  n('nv-an-1', 'analogy', 'First is to second as third is to ?', [sq('none'), sq('black'), circ('black'), tri('none')], 1,
    'The change is white to black. The shape stays the same. So the white square becomes a black square.',
    { layout: 'analogy', figures: [circ('none'), circ('black'), sq('none')] }),
  n('nv-an-2', 'analogy', 'First is to second as third is to ?',
    [fig([sh('diamond', { size: 0.4 })]), fig([sh('triangle', { size: 0.8 })]), fig([sh('diamond', { size: 0.8 })]), fig([sh('square', { size: 0.4 })])], 2,
    'The shape gets bigger. The small diamond becomes a large diamond.',
    { layout: 'analogy', figures: [fig([sh('triangle', { size: 0.4 })]), fig([sh('triangle', { size: 0.8 })]), fig([sh('diamond', { size: 0.4 })])] }),
  n('nv-an-3', 'analogy', 'First is to second as third is to ?', [arrow(0), arrow(45), arrow(270), arrow(180)], 2,
    'The arrow makes a half turn, so it points the opposite way: up becomes down. In the same way, pointing right becomes pointing left.',
    { layout: 'analogy', figures: [arrow(0), arrow(180), arrow(90)] }),

  // ── Series ──
  n('nv-se-1', 'series', 'Which picture comes next in the series?', [arrow(135), arrow(180), arrow(225), arrow(90)], 1,
    'The arrow turns 45 degrees clockwise each step: 0, 45, 90, 135, so next is 180 (pointing down).',
    { missingLast: true, figures: [arrow(0), arrow(45), arrow(90), arrow(135)] }),
  n('nv-se-2', 'series', 'Which picture comes next in the series?', [dotsFig(2), dotsFig(5), dotsFig(4), dotsFig(3)], 1,
    'One more dot each step: 1, 2, 3, 4, so next has 5 dots.',
    { missingLast: true, figures: [dotsFig(1), dotsFig(2), dotsFig(3), dotsFig(4)] }),
  n('nv-se-3', 'series', 'Which picture comes next in the series?', [circ('none'), sq('none'), tri('none'), fig([sh('diamond', { size: 0.6 })])], 2,
    'The shapes repeat in a cycle of three: circle, square, triangle, circle, square, so next is a triangle.',
    { missingLast: true, figures: [circ('none'), sq('none'), tri('none'), circ('none'), sq('none')] }),
]
