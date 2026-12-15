import { createElement } from 'react'
import { renderToStaticMarkup } from 'react-dom/server'
import { FigureSvg } from '@/components/figure'
import { SOURCES } from '@/data/sources'
import { topicById } from '@/data/topics'
import type { Choice, Figure, Question } from '@/data/types'
import { correctAnswerText } from './marking'

type Doc = import('jspdf').jsPDF

const PAGE_W = 210, PAGE_H = 297, M = 15, W = PAGE_W - 2 * M, BOTTOM = PAGE_H - 18
const INK: [number, number, number] = [31, 27, 58], GREY: [number, number, number] = [110, 110, 140], PURPLE: [number, number, number] = [76, 60, 200]

/** jsPDF's built-in fonts only cover Latin-1, so swap common maths symbols for safe ones. */
const clean = (s: string) => s.replace(/[−–—]/g, '-').replace(/□/g, '[ ]').replace(/→/g, '->').replace(/[‘’]/g, "'").replace(/[“”]/g, '"')
  .replace(/≈/g, '~').replace(/[^\x20-\x7E -ÿ]/g, '')

/** like clean(), but keeps line breaks (used for reading passages) */
const cleanLines = (s: string) => s.split('\n').map(clean).join('\n')

const cache = new Map<string, string>()
async function figPng(f: Figure): Promise<string> {
  const key = JSON.stringify(f.shapes)
  const hit = cache.get(key)
  if (hit) return hit
  const svg = renderToStaticMarkup(createElement(FigureSvg, { figure: f, size: 300 })).replace('<svg', '<svg xmlns="http://www.w3.org/2000/svg"')
  const img = new Image()
  img.src = 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(svg)
  await img.decode()
  const c = document.createElement('canvas'); c.width = c.height = 300
  const ctx = c.getContext('2d')!; ctx.fillStyle = '#fff'; ctx.fillRect(0, 0, 300, 300); ctx.drawImage(img, 0, 0, 300, 300)
  const url = c.toDataURL('image/png'); cache.set(key, url); return url
}

class Pen {
  y = M
  doc: Doc
  constructor(doc: Doc) { this.doc = doc }
  ensure(h: number) { if (this.y + h > BOTTOM) { this.doc.addPage(); this.y = M + 4 } }
  text(t: string, o: { size?: number; bold?: boolean; color?: [number, number, number]; x?: number; w?: number; lh?: number } = {}) {
    const { size = 11, bold = false, color = INK, x = M, w = W, lh = size * 0.5 } = o
    this.doc.setFont('helvetica', bold ? 'bold' : 'normal').setFontSize(size).setTextColor(...color)
    const lines = this.doc.splitTextToSize(clean(t), w) as string[]
    this.ensure(lines.length * lh)
    lines.forEach((l) => { this.y += lh; this.doc.text(l, x, this.y - lh * 0.25) })
    return lines.length * lh
  }
}

function addFooters(doc: Doc, footer: string) {
  const n = doc.getNumberOfPages()
  for (let i = 1; i <= n; i++) {
    doc.setPage(i); doc.setFont('helvetica', 'normal').setFontSize(8).setTextColor(...GREY)
    doc.text(footer, M, PAGE_H - 8); doc.text(`Page ${i} of ${n}`, PAGE_W - M, PAGE_H - 8, { align: 'right' })
  }
}

function header(pen: Pen, title: string, sub: string, studentLines: boolean) {
  const d = pen.doc
  d.setFillColor(...PURPLE).rect(0, 0, PAGE_W, 22, 'F')
  d.setFont('helvetica', 'bold').setFontSize(18).setTextColor(255, 255, 255).text(clean(title), M, 14)
  d.setFont('helvetica', 'normal').setFontSize(10).text('Brainy 11+', PAGE_W - M, 14, { align: 'right' })
  pen.y = 30
  pen.text(sub, { size: 10, color: GREY })
  if (studentLines) {
    pen.y += 4
    d.setDrawColor(...GREY).setLineWidth(0.3)
    d.setFont('helvetica', 'bold').setFontSize(10).setTextColor(...INK)
    d.text('Name:', M, pen.y + 4); d.line(M + 14, pen.y + 4, M + 90, pen.y + 4)
    d.text('Date:', M + 100, pen.y + 4); d.line(M + 112, pen.y + 4, M + 150, pen.y + 4)
    d.text('Score:', M + 155, pen.y + 4); d.line(M + 167, pen.y + 4, PAGE_W - M, pen.y + 4)
    pen.y += 10
  }
  pen.y += 3
}

function cell(doc: Doc, x: number, y: number, s: number, img: string | null, label?: string) {
  doc.setDrawColor(150, 150, 180).setLineWidth(0.3)
  if (img) { doc.setLineDashPattern([], 0); doc.rect(x, y, s, s); doc.addImage(img, 'PNG', x + 0.8, y + 0.8, s - 1.6, s - 1.6) }
  else {
    doc.setDrawColor(...PURPLE).setLineDashPattern([1.5, 1.5], 0); doc.rect(x, y, s, s); doc.setLineDashPattern([], 0)
    doc.setFont('helvetica', 'bold').setFontSize(16).setTextColor(...PURPLE).text('?', x + s / 2, y + s / 2 + 2.5, { align: 'center' })
  }
  if (label) { doc.setFont('helvetica', 'bold').setFontSize(9).setTextColor(...INK).text(clean(label), x + s / 2, y + s + 4, { align: 'center' }) }
}

async function drawQuestion(pen: Pen, q: Question, n: number, prevPassage: string | undefined) {
  const d = pen.doc
  const CELL = 22
  const figs = await Promise.all((q.figures ?? []).map(async (f) => ({ img: await figPng(f), label: f.label })))
  const opts: { img?: string; text?: string }[] = await Promise.all((q.options ?? []).map(async (c: Choice) => (typeof c === 'string' ? { text: c } : { img: await figPng(c) })))

  // heights
  d.setFont('helvetica', 'bold').setFontSize(11)
  const qLines = d.splitTextToSize(clean(`${n}.  ${q.prompt}`), W) as string[]
  const qH = qLines.length * 5.4
  const figH = !figs.length ? 0 : q.layout === 'grid2' ? CELL * 2 + 4 : CELL + 9
  const picOpts = opts.some((o) => o.img)
  const longOpts = opts.some((o) => (o.text?.length ?? 0) > 38)
  const optH = q.type === 'text' ? 12 : picOpts ? CELL + 10 : Math.ceil(opts.length / (longOpts ? 1 : 2)) * 6.5 + 2
  let pH = 0
  const newPassage = q.passage && q.passage !== prevPassage
  if (newPassage) { d.setFont('helvetica', 'normal').setFontSize(10.5); pH = (d.splitTextToSize(cleanLines(q.passage!), W - 8) as string[]).length * 5 + 8 }
  pen.ensure(pH + qH + figH + optH + 8)

  if (newPassage) {
    const h = pH - 2
    d.setFillColor(255, 247, 214).setDrawColor(230, 200, 100).setLineWidth(0.3).roundedRect(M, pen.y, W, h, 2, 2, 'FD')
    d.setFont('helvetica', 'normal').setFontSize(10.5).setTextColor(...INK)
    ;(d.splitTextToSize(cleanLines(q.passage!), W - 8) as string[]).forEach((l, i) => d.text(l, M + 4, pen.y + 6 + i * 5))
    pen.y += pH + 1
  }
  d.setFont('helvetica', 'bold').setFontSize(11).setTextColor(...INK)
  qLines.forEach((l, i) => d.text(l, M, pen.y + 5 + i * 5.4)); pen.y += qH + 2

  if (figs.length) {
    const y = pen.y
    if (q.layout === 'grid2') {
      const x0 = M + 4
      cell(d, x0, y, CELL, figs[0].img); cell(d, x0 + CELL + 2, y, CELL, figs[1].img)
      cell(d, x0, y + CELL + 2, CELL, figs[2].img); cell(d, x0 + CELL + 2, y + CELL + 2, CELL, null)
    } else if (q.layout === 'analogy') {
      let x = M + 4; const word = (t: string) => { d.setFont('helvetica', 'italic').setFontSize(9).setTextColor(...GREY).text(t, x + 1, y + CELL / 2 + 1); x += 13 }
      cell(d, x, y, CELL, figs[0].img); x += CELL + 1; word('is to'); cell(d, x, y, CELL, figs[1].img); x += CELL + 1; word('as')
      cell(d, x, y, CELL, figs[2].img); x += CELL + 1; word('is to'); cell(d, x, y, CELL, null)
    } else {
      let x = M + 4
      figs.forEach((f) => { cell(d, x, y, CELL, f.img, f.label); x += CELL + 3 })
      if (q.missingLast) cell(d, x, y, CELL, null)
    }
    pen.y += figH
  }

  d.setTextColor(...INK)
  if (q.type === 'text') {
    d.setDrawColor(...GREY).setLineWidth(0.3); d.setFont('helvetica', 'normal').setFontSize(10).text('Answer:', M + 4, pen.y + 7); d.line(M + 22, pen.y + 7.5, M + 90, pen.y + 7.5)
    pen.y += optH
  } else if (picOpts) {
    let x = M + 4
    opts.forEach((o, i) => { cell(d, x, pen.y, CELL, o.img!); d.setFont('helvetica', 'bold').setFontSize(10).setTextColor(...INK).text(String.fromCharCode(65 + i), x + CELL / 2, pen.y + CELL + 5.5, { align: 'center' }); x += CELL + 5 })
    pen.y += optH
  } else {
    const cols = longOpts ? 1 : 2
    opts.forEach((o, i) => {
      const col = i % cols, row = Math.floor(i / cols)
      const x = M + 6 + col * (W / 2)
      d.setFont('helvetica', 'bold').setFontSize(10).text(`${String.fromCharCode(65 + i)}.`, x, pen.y + 5 + row * 6.5)
      d.setFont('helvetica', 'normal').text(clean(o.text ?? ''), x + 6, pen.y + 5 + row * 6.5)
    })
    pen.y += optH
  }
  pen.y += 6
}

export interface SheetOptions { title: string; subtitle?: string }

export async function worksheetPdf(questions: Question[], opts: SheetOptions): Promise<Doc> {
  const { jsPDF } = await import('jspdf')
  const doc = new jsPDF({ unit: 'mm', format: 'a4' })
  const pen = new Pen(doc)
  header(pen, opts.title, opts.subtitle ?? `${questions.length} questions. Circle or tick the best answer. Show your working in the margin.`, true)
  let prev: string | undefined
  for (let i = 0; i < questions.length; i++) { await drawQuestion(pen, questions[i], i + 1, prev); prev = questions[i].passage ?? prev }
  addFooters(doc, 'Brainy 11+ worksheet')
  return doc
}

export async function answerKeyPdf(questions: Question[], opts: SheetOptions): Promise<Doc> {
  const { jsPDF } = await import('jspdf')
  const doc = new jsPDF({ unit: 'mm', format: 'a4' })
  const pen = new Pen(doc)
  header(pen, `${opts.title}: Answer key`, 'For parents and tutors only. Do not hand this to the student before the worksheet is finished.', false)

  // quick-check grid
  doc.setFont('helvetica', 'bold').setFontSize(11).setTextColor(...INK)
  pen.text('Quick answers', { size: 12, bold: true })
  const perRow = 5, colW = W / perRow
  const short = (q: Question) => (q.type === 'mcq' ? String.fromCharCode(65 + Number(q.answer)) : q.answer.toUpperCase())
  const rows = Math.ceil(questions.length / perRow)
  pen.ensure(rows * 7 + 4)
  questions.forEach((q, i) => {
    const x = M + (i % perRow) * colW, y = pen.y + Math.floor(i / perRow) * 7 + 5
    doc.setFont('helvetica', 'bold').setFontSize(10).setTextColor(...PURPLE).text(`${i + 1}.`, x, y)
    doc.setTextColor(...INK).text(clean(short(q)), x + 8, y)
  })
  pen.y += rows * 7 + 8

  pen.text('Explanations', { size: 12, bold: true }); pen.y += 2
  questions.forEach((q, i) => {
    doc.setFont('helvetica', 'normal').setFontSize(10)
    const exp = doc.splitTextToSize(clean(q.explanation), W - 10) as string[]
    const src = (q.sources ?? []).map((k) => SOURCES[k]?.label).filter(Boolean).join('; ')
    const srcLines = src ? (doc.setFontSize(6.5).splitTextToSize(clean(`Source: ${src}`), W - 10) as string[]) : []
    pen.ensure(7 + exp.length * 4.8 + srcLines.length * 3 + 6)
    doc.setFont('helvetica', 'bold').setFontSize(10.5).setTextColor(...INK).text(clean(`${i + 1}.  ${correctAnswerText(q)}`), M, pen.y + 5)
    doc.setFont('helvetica', 'normal').setFontSize(8.5).setTextColor(...GREY).text(clean(topicById(q.topicId)?.name ?? ''), PAGE_W - M, pen.y + 5, { align: 'right' })
    doc.setFont('helvetica', 'normal').setFontSize(10).setTextColor(...INK)
    exp.forEach((l, k) => doc.text(l, M + 8, pen.y + 10.5 + k * 4.8))
    doc.setFont('helvetica', 'normal').setFontSize(6.5).setTextColor(...GREY)
    srcLines.forEach((l, k) => doc.text(l, M + 8, pen.y + 10.5 + exp.length * 4.8 + 1.5 + k * 3))
    pen.y += 8 + exp.length * 4.8 + srcLines.length * 3 + 3
  })
  addFooters(doc, 'Brainy 11+ answer key (parents only)')
  return doc
}
