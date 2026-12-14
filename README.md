# Brainy 11+

A kid-friendly 11+ preparation site: county guide, personal plan, theory lessons, practice, timed mock exams and a parent-only answer key area.

Stack: Vite, React, TypeScript, Tailwind CSS v4, shadcn/ui-style components (Radix + cva), React Router. No backend: profiles, plans and results live in the browser (`localStorage`).

```bash
npm install
npm run dev      # http://localhost:5173
npm run build    # outputs dist/
```

## Where to add material (all in `src/data/`)

| You send me | File to update |
|---|---|
| New syllabus topic or theory | `topics.ts` (one entry per topic, with `theory`) |
| New questions and answers | `questions/maths.ts`, `english.ts`, `vr.ts`, `nvr.ts` (use `mcq()` or `text()`) |
| Picture questions | build figures with `fig()`, `sh()`, `dots()` from `questions/helpers.ts` (shapes: circle, square, triangle, diamond, star, pentagon, hexagon, cross, arrow, dot; options for fill, size, rotation, position, dashed) |
| New mock exam | add to `EXAMS` in `questions/index.ts` |
| County pattern or schools | `counties.ts` |

Question types: `layout: 'row' | 'grid2' | 'analogy'` and `missingLast` control how picture questions are laid out (codes, matrices, analogies, series).

## Parent area and security

The parent password is hashed (SHA-256 with salt) but, because there is no server, answer keys ship inside the JavaScript. This is a family gate, not real protection. If you need real protection later, move questions/answers behind Netlify Functions or Supabase.

Progress is per browser. Use Parents > Backup to download and restore data.

## Deploy

1. Create a GitHub repo and push this folder.
2. In Netlify choose Add new site > Import from Git, pick the repo. `netlify.toml` already sets build command `npm run build`, publish dir `dist` and the single-page-app redirect.

## Worksheets (PDF)
The Worksheets page lets you pick topics and download a printable worksheet PDF plus a separate answer key PDF
(the key needs the parent password). Both files share a set code so they stay paired:
`Brainy11_<Topic>_<SetCode>_<date>_Worksheet.pdf` and `..._AnswerKey.pdf`. PDFs are built in the browser with jsPDF (`src/lib/pdf.tsx`).

## English chapters

English is split into four chapters, each with its own topics, theory page, practice questions and mock exam:

- **Grammar** (`src/data/questions/english-grammar.ts`): proper and common nouns, abstract and concrete nouns, collective nouns, plurals, irregular nouns, verbs and tenses, words with similar meaning.
- **Punctuation** (`english-punctuation.ts`): full stops and capitals, commas, question and exclamation marks, apostrophes, speech marks.
- **Comprehension** (`english-comprehension.ts`): retrieval, inference, vocabulary in context, phrases and figurative language. Four original passages.
- **Spelling** (`english-spelling.ts`): rules and suffixes, tricky words, homophones.

Topic theory lives in `src/data/english-topics.ts`. Answer options are scrambled in a fixed order per question (`scrambleOptions`) so the right answer is not always in the same position. To add questions, append a line to the right file using the same helper and give it an existing topic id.
