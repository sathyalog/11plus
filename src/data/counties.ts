import type { County } from './types'

/**
 * County / consortium guide. Patterns are summarised from published exam-board and council information
 * (Kent Test, Sutton SET, GL, CEM, CSSE, Bucks SET...). They change between years, so the UI tells the family to
 * confirm with each school and council before applying. Add or edit entries here as you learn more.
 */
export const COUNTIES: County[] = [
  {
    id: 'kent', name: 'Kent', region: 'South East', board: 'GL Assessment (Kent Test)',
    subjects: ['english', 'maths', 'vr', 'nvr'],
    format: 'Two papers of about one hour each, all multiple choice. Paper 1: English and Maths. Paper 2: Reasoning (verbal, non-verbal and spatial).',
    stages: 'One stage (the Kent Test). Headteacher assessment panels can review borderline children.',
    writing: 'A 40 minute creative writing task is sat but is only marked if a school panel needs it (appeals / headteacher assessment).',
    examMonth: 'September (Year 6)',
    tips: ['Kent is the biggest grammar area in England (about 30 schools), so practise all four subjects.', 'Time management matters: lots of short questions in a tight time.', 'Keep a neat creative writing habit going, it can matter at appeal.'],
    schools: [
      { name: 'The Judd School, Tonbridge', gender: 'boys' }, { name: 'Tonbridge Grammar School', gender: 'girls' },
      { name: 'Tunbridge Wells Grammar School for Boys', gender: 'boys' }, { name: 'Tunbridge Wells Girls\' Grammar School', gender: 'girls' },
      { name: 'Dartford Grammar School', gender: 'boys' }, { name: 'Dartford Grammar School for Girls', gender: 'girls' },
      { name: 'Simon Langton Grammar School for Boys', gender: 'boys' }, { name: 'Simon Langton Girls\' Grammar School', gender: 'girls' },
      { name: 'Maidstone Grammar School', gender: 'boys' }, { name: 'Maidstone Grammar School for Girls', gender: 'girls' },
      { name: 'Invicta Grammar School', gender: 'girls' }, { name: 'Weald of Kent Grammar School', gender: 'girls' },
      { name: 'Sir Roger Manwood\'s School', gender: 'mixed' }, { name: 'Dane Court Grammar School', gender: 'mixed' },
      { name: 'Chatham & Clarendon Grammar School', gender: 'mixed' },
    ],
  },
  {
    id: 'sutton', name: 'Sutton (London)', region: 'London', board: 'Sutton SET (Selective Eligibility Test, GL style)',
    subjects: ['english', 'maths'],
    format: 'Two multiple-choice papers of about 40 to 50 minutes each: English (spelling, punctuation, comprehension, word meanings, language) and Maths (KS2 curriculum).',
    stages: 'Stage 1 is the shared SET. Children who pass sit a Stage 2 set by each school (girls\' schools in September, boys\' schools in October).',
    writing: 'No separate writing paper in Stage 1; English includes grammar, punctuation and comprehension questions.',
    examMonth: 'September (Stage 1), September or October (Stage 2)',
    tips: ['Sutton is English and Maths based, so verbal and non-verbal reasoning are a lower priority here.', 'Stage 2 papers differ by school, check each school\'s website for its format.', 'Practise careful reading of comprehension passages and punctuation spotting.'],
    schools: [
      { name: 'Wilson\'s School', gender: 'boys' }, { name: 'Sutton Grammar School', gender: 'boys' },
      { name: 'Wallington County Grammar School', gender: 'boys' }, { name: 'Nonsuch High School for Girls', gender: 'girls' },
      { name: 'Wallington High School for Girls', gender: 'girls' }, { name: 'Greenshaw High School', gender: 'mixed', note: 'Partly selective' },
    ],
  },
  {
    id: 'buckinghamshire', name: 'Buckinghamshire', region: 'South East', board: 'GL Assessment (Secondary Transfer Test)',
    subjects: ['vr', 'maths', 'nvr'],
    format: 'Secondary Transfer Test with Verbal Reasoning, Numerical (Maths) and Non-Verbal reasoning papers. Weighting is about 50% verbal, 25% numerical, 25% non-verbal.',
    stages: 'One stage test; the standardised score decides eligibility for a grammar school place.',
    writing: 'No writing paper.',
    examMonth: 'September (Year 6)',
    tips: ['Verbal reasoning counts for half of the score, so make it the strongest subject.', 'Wide vocabulary and wordplay practice pays off every week.'],
    schools: [
      { name: 'Royal Grammar School, High Wycombe', gender: 'boys' }, { name: 'Wycombe High School', gender: 'girls' },
      { name: 'John Hampden Grammar School', gender: 'boys' }, { name: 'Dr Challoner\'s Grammar School', gender: 'boys' },
      { name: 'Dr Challoner\'s High School', gender: 'girls' }, { name: 'Aylesbury Grammar School', gender: 'boys' },
      { name: 'Aylesbury High School', gender: 'girls' }, { name: 'Beaconsfield High School', gender: 'girls' },
      { name: 'Chesham Grammar School', gender: 'mixed' }, { name: 'Sir William Borlase\'s Grammar School', gender: 'mixed' },
      { name: 'Burnham Grammar School', gender: 'mixed' },
    ],
  },
  {
    id: 'essex', name: 'Essex (CSSE)', region: 'East of England', board: 'CSSE (Consortium of Selective Schools in Essex)',
    subjects: ['english', 'maths'],
    format: 'Two papers: English (comprehension and creative writing) and Maths (KS2 national curriculum). Reasoning is not the main focus.',
    stages: 'One combined test for ten grammar schools; the exam is optional and children register for it.',
    writing: 'Creative writing is part of the English paper, so it carries real marks here.',
    examMonth: 'September (Year 6)',
    tips: ['Practise timed creative writing with vivid description and tidy punctuation.', 'Check the latest English paper structure, it changed in recent years.'],
    schools: [
      { name: 'Chelmsford County High School for Girls', gender: 'girls' }, { name: 'King Edward VI Grammar School, Chelmsford', gender: 'boys' },
      { name: 'Colchester Royal Grammar School', gender: 'boys' }, { name: 'Colchester County High School for Girls', gender: 'girls' },
      { name: 'Southend High School for Boys', gender: 'boys' }, { name: 'Southend High School for Girls', gender: 'girls' },
      { name: 'Westcliff High School for Boys', gender: 'boys' }, { name: 'Westcliff High School for Girls', gender: 'girls' },
    ],
  },
  {
    id: 'birmingham', name: 'Birmingham', region: 'West Midlands', board: 'CEM (Cambridge)',
    subjects: ['vr', 'nvr', 'maths', 'english'],
    format: 'CEM style: papers mix Verbal Reasoning (with English style items such as comprehension, cloze and spelling), Numerical Reasoning and Non-Verbal Reasoning in timed sections.',
    stages: 'One shared test for the King Edward VI group and other grammar schools in the area.',
    writing: 'No writing paper.',
    examMonth: 'September (Year 6)',
    tips: ['CEM papers are timed in short sections, so practise switching quickly between question types.', 'Reading widely helps the vocabulary and comprehension parts.'],
    schools: [
      { name: 'King Edward VI Camp Hill School for Boys', gender: 'boys' }, { name: 'King Edward VI Camp Hill School for Girls', gender: 'girls' },
      { name: 'King Edward VI Aston School', gender: 'boys' }, { name: 'King Edward VI Handsworth School', gender: 'girls' },
      { name: 'King Edward VI Five Ways School', gender: 'mixed' }, { name: 'Bishop Vesey\'s Grammar School', gender: 'mixed' },
      { name: 'Sutton Coldfield Grammar School for Girls', gender: 'girls' },
    ],
  },
  {
    id: 'warwickshire', name: 'Warwickshire', region: 'West Midlands', board: 'CEM (Cambridge)',
    subjects: ['vr', 'nvr', 'maths', 'english'],
    format: 'CEM format covering Verbal Reasoning (including English style questions), Numerical Reasoning and Non-Verbal Reasoning.',
    stages: 'One stage for the five Warwickshire grammar schools.',
    writing: 'No writing paper.',
    examMonth: 'September (Year 6)',
    tips: ['Practise mixed-subject timed papers instead of long single-subject blocks.'],
    schools: [
      { name: 'Lawrence Sheriff School, Rugby', gender: 'boys' }, { name: 'Rugby High School', gender: 'girls' },
      { name: 'King Edward VI School, Stratford', gender: 'boys' }, { name: 'Stratford Girls\' Grammar School', gender: 'girls' },
      { name: 'Alcester Grammar School', gender: 'mixed', note: 'Partly selective' },
    ],
  },
  {
    id: 'kingston', name: 'Kingston (Tiffin)', region: 'London / Surrey', board: 'School set (two stages)',
    subjects: ['maths', 'english', 'vr', 'nvr'],
    format: 'A first-round paper, then a second-round paper set by the school. Content has covered Maths, English and reasoning in different years.',
    stages: 'Stage 1 in September or October, Stage 2 in November for children who pass.',
    writing: 'Can appear in later rounds, check the school site each year.',
    examMonth: 'September to November (Year 6)',
    tips: ['Competitive entry, so aim for accuracy under time pressure in all four subjects.', 'Confirm the current stage 1 and stage 2 format on the Tiffin school websites.'],
    schools: [{ name: 'Tiffin School', gender: 'boys' }, { name: 'Tiffin Girls\' School', gender: 'girls' }],
  },
  {
    id: 'slough', name: 'Slough', region: 'South East', board: 'CEM (Cambridge)',
    subjects: ['vr', 'nvr', 'maths', 'english'],
    format: 'CEM format: Verbal Reasoning (with English style items), Non-Verbal Reasoning and Numerical Reasoning.',
    stages: 'One shared test for four grammar schools.',
    writing: 'No writing paper.',
    examMonth: 'September (Year 6)',
    tips: ['Even coverage of reasoning and maths, with strong vocabulary.'],
    schools: [
      { name: 'Langley Grammar School', gender: 'mixed' }, { name: 'Herschel Grammar School', gender: 'mixed' },
      { name: 'St Bernard\'s Catholic Grammar School', gender: 'mixed' }, { name: 'Upton Court Grammar School', gender: 'mixed' },
    ],
  },
  {
    id: 'medway', name: 'Medway', region: 'South East', board: 'Medway Test (GL style)',
    subjects: ['vr', 'maths', 'english'],
    format: 'Verbal Reasoning, Maths and English papers, multiple choice.',
    stages: 'One stage test for the six Medway grammar schools.',
    writing: 'Check each year whether a writing task is included.',
    examMonth: 'September (Year 6)',
    tips: ['Similar to Kent but without non-verbal reasoning in the main test.'],
    schools: [
      { name: 'Rochester Grammar School', gender: 'girls' }, { name: 'Fort Pitt Grammar School', gender: 'girls' },
      { name: 'Sir Joseph Williamson\'s Mathematical School', gender: 'boys' },
      { name: 'Holcombe Grammar School', gender: 'mixed' }, { name: 'Rainham Mark Grammar School', gender: 'mixed' },
    ],
  },
  {
    id: 'bexley', name: 'Bexley', region: 'London', board: 'CEM (Cambridge)',
    subjects: ['vr', 'nvr', 'maths', 'english'],
    format: 'CEM format: Verbal Reasoning (with English style items), Numerical Reasoning and Non-Verbal Reasoning.',
    stages: 'One shared test for four Bexley grammar schools.',
    writing: 'No writing paper.',
    examMonth: 'September (Year 6)',
    tips: ['Practise timed mixed papers and wide vocabulary.'],
    schools: [
      { name: 'Beths Grammar School', gender: 'boys' }, { name: 'Townley Grammar School', gender: 'girls' },
      { name: 'Bexley Grammar School', gender: 'mixed' }, { name: 'Chislehurst and Sidcup Grammar School', gender: 'mixed' },
    ],
  },
  {
    id: 'redbridge', name: 'Redbridge', region: 'London', board: 'GL Assessment',
    subjects: ['vr', 'nvr', 'maths', 'english'],
    format: 'GL multiple-choice papers for the two Redbridge grammar schools.',
    stages: 'One stage test.',
    writing: 'Check school sites for any writing component.',
    examMonth: 'September (Year 6)',
    tips: ['Practise all four GL subjects and keep an eye on speed.'],
    schools: [{ name: 'Ilford County High School', gender: 'boys' }, { name: 'Woodford County High School', gender: 'girls' }],
  },
]

export const countyById = (id: string | null | undefined) => COUNTIES.find((c) => c.id === id)

export const GLOSSARY = [
  { term: 'GL Assessment', text: 'A big test publisher. Tests are multiple choice with five answers (A to E). Used by Kent, Buckinghamshire and many others.' },
  { term: 'CEM', text: 'A test from Cambridge. Mixes verbal reasoning (with English style questions), maths and non-verbal reasoning in short timed sections.' },
  { term: 'SET', text: 'Selective Eligibility Test. In Sutton it is Stage 1 of entry (English and Maths).' },
  { term: 'Standardised score', text: 'Your mark is compared with every child that year, so the pass mark changes each year.' },
  { term: 'Super-selective', text: 'Schools where only the very top scores get in, even within the pass mark.' },
]
