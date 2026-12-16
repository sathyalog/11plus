export type SubjectId = 'maths' | 'english' | 'vr' | 'nvr'
export type Gender = 'boy' | 'girl' | 'any'

export interface Subject {
  id: SubjectId
  name: string
  short: string
  emoji: string
  color: string // tailwind bg class
}

export interface Topic {
  id: string
  subject: SubjectId
  name: string
  /** true if it appears in the Master Brain Academy syllabus PDF, false if added from county research */
  inSyllabus: boolean
  year: string
  /** optional chapter heading used to group topics inside a subject (English uses Grammar, Punctuation, Comprehension, Spelling) */
  chapter?: string
  blurb: string
  theory: Theory
}

export interface Theory {
  intro: string
  points: string[]
  examples: { q: string; a: string }[]
  tips: string[]
}

/** Small drawing language used to build non-verbal reasoning pictures as SVG. */
export type ShapeKind = 'circle' | 'square' | 'triangle' | 'diamond' | 'star' | 'pentagon' | 'hexagon' | 'cross' | 'arrow' | 'dot'
export interface ShapeSpec {
  k: ShapeKind
  fill?: 'none' | 'black' | 'grey'
  size?: number // 0..1 of the 100 box, default 0.6
  x?: number // centre, default 50
  y?: number
  rot?: number // degrees
  dash?: boolean
}
export interface Figure {
  shapes: ShapeSpec[]
  label?: string // text under the figure (e.g. code letters)
}

export type Choice = string | Figure

export interface Question {
  id: string
  topicId: string
  subject: SubjectId
  type: 'mcq' | 'text'
  prompt: string
  passage?: string
  figures?: Figure[] // pictures shown in the question (codes, series, matrices...)
  layout?: 'row' | 'grid2' | 'analogy' // how figures are arranged; row is the default
  missingLast?: boolean // add a '?' box after the row (series)
  figureCaption?: string
  options?: Choice[]
  answer: string // for mcq: index as string ('0'..), for text: the accepted answer (case-insensitive)
  explanation: string
  /** keys into SOURCES (data/sources.ts): where the facts in this question were checked */
  sources?: string[]
}

export interface ExamDef {
  id: string
  title: string
  description: string
  subject: SubjectId | 'mixed'
  minutes: number
  questionIds: string[]
}

export interface School {
  name: string
  gender: 'boys' | 'girls' | 'mixed'
  note?: string
}

export interface County {
  id: string
  name: string
  region: string
  board: string
  subjects: SubjectId[]
  format: string
  stages: string
  writing: string
  examMonth: string
  tips: string[]
  schools: School[]
  /** Council or school pages the guide was checked against (December 2026). */
  sources?: { label: string; url: string }[]
}
