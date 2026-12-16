import type { SubjectId } from './types'

export type SchoolType = 'grammar' | 'super-selective' | 'faith-grammar' | 'independent-day' | 'independent-boarding'
export type SchoolGender = 'boys' | 'girls' | 'mixed'
export type Tier = 'top' | 'outstanding' | 'excellent'

export const TYPE_INFO: Record<SchoolType, { label: string; emoji: string; blurb: string }> = {
  grammar: { label: 'Grammar school', emoji: '🏫', blurb: 'State-funded and free. Selective by an entrance test at age 11.' },
  'super-selective': { label: 'Super-selective grammar', emoji: '🚀', blurb: 'State grammar where only the very highest scorers get places, often from a wide area, so you need a top score, not just a pass.' },
  'faith-grammar': { label: 'Faith grammar school', emoji: '⛪', blurb: 'State grammar with a faith element. You sit the test and usually also complete a faith supplementary form.' },
  'independent-day': { label: 'Independent day school', emoji: '🎓', blurb: 'Fee-paying (bursaries and scholarships exist). Own entrance exam and often an interview.' },
  'independent-boarding': { label: 'Independent boarding school', emoji: '🛏️', blurb: 'Fee-paying with boarding. Own exam, interview, and often day or flexi options.' },
}

export interface Pattern {
  id: string
  name: string
  board: string
  subjects: SubjectId[]
  summary: string
  when: string
  register: string[]
  results: string
}

const ALL: SubjectId[] = ['maths', 'english', 'vr', 'nvr']
const GRAMMAR_STEPS = (who: string, tail: string[] = []): string[] => [
  `Register for the test ${who}. This usually opens in early summer (about June to early July) before Year 6. A missed deadline means no test place.`,
  'Sit the test in September of Year 6.',
  'Results arrive in about mid-October.',
  'Name the school on your home council\'s secondary application (the Common Application Form), due 31 October.',
  ...tail,
  'Offers are sent on National Offer Day, 1 March.',
]

export const PATTERNS: Record<string, Pattern> = {
  kent: { id: 'kent', name: 'Kent Test', board: 'GL Assessment', subjects: ALL,
    summary: 'Multiple-choice English, Maths and Reasoning (verbal, non-verbal, spatial) papers of about an hour each, plus a writing task that is only marked for appeals or headteacher assessment.',
    when: 'September of Year 6 (results in October)', results: 'Pass mark is a combined standardised score. Borderline children can be reviewed by a Headteacher Assessment panel.',
    register: GRAMMAR_STEPS('online with Kent County Council', ['If you are just under the pass mark, ask your primary school about the Headteacher Assessment.']) },
  sutton: { id: 'sutton', name: 'Sutton SET', board: 'GL style (Selective Eligibility Test)', subjects: ['english', 'maths'],
    summary: 'Stage 1: two multiple-choice papers, English and Maths (KS2 level). Children who pass sit a Stage 2 set by each school.',
    when: 'Stage 1 in September, Stage 2 in September (girls\' schools) or October (boys\' schools)', results: 'Only those who pass Stage 1 are invited to Stage 2, and places are given by Stage 2 rank.',
    register: GRAMMAR_STEPS('with Sutton Council or the school (check the school\'s 11+ page)', ['Register separately for Stage 2 at each school you want if invited.']) },
  bucks: { id: 'bucks', name: 'Buckinghamshire Secondary Transfer Test', board: 'GL Assessment', subjects: ['vr', 'maths', 'nvr'],
    summary: 'Verbal Reasoning (about 50%), Numerical/Maths (25%) and Non-Verbal (25%), multiple choice.',
    when: 'September of Year 6 (results in October)', results: 'You need to pass (reach the eligibility standard) first. After that, places are offered by catchment and priority rules.',
    register: GRAMMAR_STEPS('with Buckinghamshire Council') },
  essex: { id: 'essex', name: 'CSSE (Consortium of Selective Schools in Essex)', board: 'CSSE', subjects: ['english', 'maths'],
    summary: 'Two papers: English (comprehension, creative writing) and Maths (KS2 curriculum). One test for all consortium schools.',
    when: 'September of Year 6', results: 'Score is ranked among candidates. Offers follow the school\'s oversubscription rules.',
    register: GRAMMAR_STEPS('with the consortium (CSSE), which is optional and by registration') },
  birmingham: { id: 'birmingham', name: 'Birmingham grammar entrance (GL)', board: 'GL Assessment', subjects: ALL,
    summary: 'Shared West Midlands test: two multiple choice papers of about an hour covering English comprehension, verbal reasoning, maths and non-verbal / spatial reasoning.',
    when: 'September of Year 6', results: 'Ranked by standardised score, then school admissions rules.',
    register: GRAMMAR_STEPS('directly with the school or consortium') },
  warwickshire: { id: 'warwickshire', name: 'Warwickshire grammar entrance (GL)', board: 'GL Assessment', subjects: ALL,
    summary: 'The shared West Midlands test: English comprehension, verbal reasoning, maths and non-verbal / spatial reasoning, all multiple choice.',
    when: 'September of Year 6', results: 'Ranked by score, with priority rules such as catchment.',
    register: GRAMMAR_STEPS('with the school or Warwickshire County Council') },
  kingston: { id: 'kingston', name: 'Tiffin / Kingston two-stage test', board: 'School set', subjects: ALL,
    summary: 'A first-round paper then a second-round paper set by the school. Content has covered Maths, English and reasoning, so check the latest year.',
    when: 'Round 1 in September or October, Round 2 in November', results: 'Highest second-round scores get places, usually across a wide area.',
    register: GRAMMAR_STEPS('directly with the school (summer deadline)', ['Register again for round two if you pass round one.']) },
  slough: { id: 'slough', name: 'Slough consortium test', board: 'GL Assessment (Quest from September 2027)', subjects: ALL,
    summary: 'One test for four grammar schools: verbal and non-verbal reasoning, English and maths. GL in September 2026, Quest Assessments from September 2027.',
    when: 'September of Year 6', results: 'Ranked score plus admissions rules.',
    register: GRAMMAR_STEPS('with the consortium or Slough Borough Council') },
  medway: { id: 'medway', name: 'Medway Test', board: 'GL style', subjects: ['vr', 'maths', 'english'],
    summary: 'Verbal Reasoning, Maths and English multiple-choice papers.', when: 'September of Year 6', results: 'Pass mark then admissions rules.',
    register: GRAMMAR_STEPS('with Medway Council') },
  bexley: { id: 'bexley', name: 'Bexley Selection Test', board: 'Quest Assessments', subjects: ALL,
    summary: 'Two multiple choice booklets: verbal ability and comprehension, numerical reasoning and non-verbal reasoning.', when: 'September of Year 6', results: 'Ranked by score; Bexley priority rules apply.',
    register: GRAMMAR_STEPS('with Bexley Council or the consortium') },
  redbridge: { id: 'redbridge', name: 'Redbridge grammar test (GL)', board: 'GL Assessment', subjects: ALL,
    summary: 'GL multiple-choice papers for the two Redbridge grammar schools.', when: 'September of Year 6', results: 'Highest scorers receive places.',
    register: GRAMMAR_STEPS('directly with the school') },
  barnet: { id: 'barnet', name: 'Barnet school-set test', board: 'School set (not a shared test)', subjects: ALL,
    summary: 'Each school sets its own format and may run two rounds. Expect Maths, English and reasoning-style tasks, with a high pass bar.',
    when: 'September to October of Year 6', results: 'Strict rank order of scores, often from a very wide area.',
    register: GRAMMAR_STEPS('directly with the school (deadlines are early, often by the summer)', ['Register for round two if invited.']) },
  bromley: { id: 'bromley', name: 'Bromley grammar tests', board: 'School set', subjects: ALL,
    summary: 'St Olave\'s has a Stage 1 test in English, reasoning and maths and a Stage 2 in November. Newstead Wood tests verbal and non-verbal reasoning.',
    when: 'Stage 1 September, Stage 2 November', results: 'Stage 2 rank decides places.',
    register: GRAMMAR_STEPS('with the school', ['Register for Stage 2 if you qualify.']) },
  glos: { id: 'glos', name: 'Gloucestershire grammar test (FSCE)', board: 'FSCE (from the July 2027 test)', subjects: ALL,
    summary: 'Curriculum-based FSCE test run by the grammar schools. It is moving from September of Year 6 to early July of Year 5. Catchment priority applies for some schools.',
    when: 'Early July of Year 5 (from 2027)', results: 'Pass the test, then catchment and other priority rules.',
    register: GRAMMAR_STEPS('with Gloucestershire County Council or the school') },
  trafford: { id: 'trafford', name: 'Trafford grammar test (FSCE)', board: 'FSCE (from September 2027)', subjects: ALL,
    summary: 'Curriculum-based test: one paper on English and maths, one on other Key Stage 2 subjects. Moves to the summer of Year 5 for 2029 entry onwards.', when: 'September of Year 6; summer of Year 5 for 2029 entry onwards', results: 'Ranked score then admissions rules.',
    register: GRAMMAR_STEPS('with the Trafford grammar consortium') },
  devon: { id: 'devon', name: 'Devon grammar tests', board: 'Varies by school', subjects: ALL,
    summary: 'There is no single Devon test. Colyton tests English, maths and extended writing; Torquay Girls uses GL English and maths. Check each school.', when: 'September of Year 6', results: 'Pass mark then admissions rules.',
    register: GRAMMAR_STEPS('with the school or your local council') },
  berkshire: { id: 'berkshire', name: 'Berkshire grammar tests', board: 'GL (Kendrick), FSCE (Reading School)', subjects: ALL,
    summary: 'Kendrick uses GL: verbal and non-verbal reasoning, English and maths. Reading School uses FSCE and tests in July of Year 5. Check each school.',
    when: 'September of Year 6 (Kendrick), July of Year 5 (Reading School)', results: 'Ranked score then admissions rules.', register: GRAMMAR_STEPS('directly with the school') },
  faith: { id: 'faith', name: 'Faith grammar test', board: 'School set or GL', subjects: ALL,
    summary: 'A selective test plus a faith supplementary form (often a priest or minister\'s reference). Check each year\'s format.',
    when: 'September of Year 6', results: 'Places follow the school\'s faith and score criteria.', register: GRAMMAR_STEPS('directly with the school', ['Return the faith supplementary information form by the school\'s deadline.']) },
  'ind-day': { id: 'ind-day', name: 'Independent school 11+ entrance', board: 'School set (some use ISEB / CEM style)', subjects: ALL,
    summary: 'The school\'s own papers, usually English (comprehension and writing), Maths and reasoning, followed by an interview or group activity for those shortlisted.',
    when: 'Between November and January of Year 6 (for Year 7 entry the next September)', results: 'Offers are normally sent in January to February, often before state offers on 1 March.',
    register: [
      'Look at the school\'s admissions page and book an open day in the summer or autumn of Year 5 or early Year 6.',
      'Register online and pay the registration fee. Deadlines are usually October to November of Year 6; some are earlier.',
      'Sit the entrance exam (November to January). Some schools also run a first-round screening test.',
      'Attend the interview or group assessment if invited, and the school will request a report from your primary school.',
      'Accept or decline by the deadline (usually with a deposit). Also complete your state school application by 31 October as a safety net.',
    ] },
  'ind-boarding': { id: 'ind-boarding', name: 'Independent boarding 11+ entrance', board: 'School set', subjects: ALL,
    summary: 'Own exam (English, Maths, reasoning), interview and a school report. Some offer day, weekly or flexi-boarding.',
    when: 'Often autumn of Year 6 (check the school, dates vary)', results: 'Offers in winter, then a deposit to secure the place.',
    register: [
      'Visit an open day or a private tour (Year 5 or Year 6) and ask about day, weekly or full boarding.',
      'Register by the school\'s deadline (often October to November of Year 6) and pay the registration fee.',
      'Sit the exam and attend the interview.',
      'If offered, accept by the deadline and pay the deposit. Ask about bursaries early, because those forms have their own deadline.',
    ] },
}

export interface School {
  id: string
  name: string
  type: SchoolType
  gender: SchoolGender
  town: string
  region: string
  tier: Tier
  pattern: string
  entry: string
  note?: string
  strengths?: string[]
}

const slug = (s: string) => s.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '')
type Row = [name: string, type: SchoolType, gender: SchoolGender, town: string, region: string, tier: Tier, pattern: string, note?: string, strengths?: string[]]
const mk = (rows: Row[], entry = 'Year 7 (age 11)'): School[] => rows.map(([name, type, gender, town, region, tier, pattern, note, strengths]) => ({ id: slug(name), name, type, gender, town, region, tier, pattern, entry, note, strengths }))

const T10 = (n: number) => `Sunday Times Parent Power 2027: number ${n} state secondary in England`

export const SCHOOLS: School[] = [
  // ───── State: Sunday Times top 10 ─────
  ...mk([
    ['Queen Elizabeth\'s School, Barnet', 'super-selective', 'boys', 'Barnet', 'London', 'top', 'barnet', T10(1)],
    ['Wilson\'s School', 'grammar', 'boys', 'Wallington', 'London', 'top', 'sutton', T10(2)],
    ['The Henrietta Barnett School', 'super-selective', 'girls', 'Hampstead Garden Suburb', 'London', 'top', 'barnet', T10(3)],
    ['St Olave\'s Grammar School', 'super-selective', 'boys', 'Orpington', 'London', 'top', 'bromley', T10(4)],
    ['Pate\'s Grammar School', 'grammar', 'mixed', 'Cheltenham', 'South West', 'top', 'glos', T10(5)],
    ['Tiffin Girls\' School', 'super-selective', 'girls', 'Kingston upon Thames', 'London', 'top', 'kingston', T10(6)],
    ['Tiffin School', 'super-selective', 'boys', 'Kingston upon Thames', 'London', 'top', 'kingston', T10(7)],
    ['Sutton Grammar School', 'grammar', 'boys', 'Sutton', 'London', 'top', 'sutton', T10(8)],
    ['King Edward VI Grammar School, Chelmsford', 'grammar', 'boys', 'Chelmsford', 'East of England', 'top', 'essex', T10(9)],
    ['Wallington County Grammar School', 'grammar', 'boys', 'Wallington', 'London', 'top', 'sutton', T10(10)],
  ]),
  // ───── State: outstanding (Sunday Times Top 100 / strong results) ─────
  ...mk([
    ['Colchester Royal Grammar School', 'grammar', 'boys', 'Colchester', 'East of England', 'outstanding', 'essex', 'Sunday Times Parent Power 2026 top 5 state school'],
    ['Altrincham Grammar School for Girls', 'grammar', 'girls', 'Altrincham', 'North West', 'outstanding', 'trafford', 'Sunday Times Parent Power 2026 top 10 state school'],
    ['King Edward VI School, Stratford', 'grammar', 'boys', 'Stratford-upon-Avon', 'West Midlands', 'outstanding', 'warwickshire', 'Sunday Times Parent Power 2026 top 15 state school'],
    ['Tonbridge Grammar School', 'grammar', 'girls', 'Tonbridge', 'South East', 'outstanding', 'kent', 'Sunday Times Parent Power 2026 top 15 state school'],
    ['Dartford Grammar School', 'grammar', 'boys', 'Dartford', 'South East', 'outstanding', 'kent', 'Sunday Times Parent Power 2026 top 20 state school'],
    ['Colyton Grammar School', 'grammar', 'mixed', 'Colyton', 'South West', 'outstanding', 'devon', 'Sunday Times Parent Power 2026 top 25 state school'],
    ['St Michael\'s Catholic Grammar School', 'faith-grammar', 'girls', 'Finchley', 'London', 'outstanding', 'faith', 'Sunday Times Parent Power 2026 top 25 state school'],
    ['Stratford Girls\' Grammar School', 'grammar', 'girls', 'Stratford-upon-Avon', 'West Midlands', 'outstanding', 'warwickshire', 'Sunday Times Parent Power 2026 top 30 state school'],
    ['Kendrick School', 'super-selective', 'girls', 'Reading', 'South East', 'outstanding', 'berkshire', 'Sunday Times Parent Power 2026 top 30 state school'],
    ['Langley Grammar School', 'grammar', 'mixed', 'Slough', 'South East', 'outstanding', 'slough', 'Sunday Times Parent Power 2026 top 30 state school'],
    ['Altrincham Grammar School for Boys', 'grammar', 'boys', 'Altrincham', 'North West', 'outstanding', 'trafford', 'Sunday Times Parent Power 2026 top 35 state school'],
    ['Sale Grammar School', 'grammar', 'mixed', 'Sale', 'North West', 'outstanding', 'trafford', 'Sunday Times Parent Power 2026 top 40 state school'],
    ['Dr Challoner\'s Grammar School', 'grammar', 'boys', 'Amersham', 'South East', 'outstanding', 'bucks', 'Sunday Times Parent Power 2026 top 40 state school'],
    ['Bishop Vesey\'s Grammar School', 'grammar', 'mixed', 'Sutton Coldfield', 'West Midlands', 'outstanding', 'birmingham', 'Sunday Times Parent Power 2026 top 45 state school'],
    ['Chesham Grammar School', 'grammar', 'mixed', 'Chesham', 'South East', 'outstanding', 'bucks', 'Sunday Times Parent Power 2026 top 45 state school'],
    ['Royal Grammar School, High Wycombe', 'grammar', 'boys', 'High Wycombe', 'South East', 'outstanding', 'bucks', 'Sunday Times Parent Power 2026 top 50 state school'],
    ['Sutton Coldfield Grammar School for Girls', 'grammar', 'girls', 'Sutton Coldfield', 'West Midlands', 'outstanding', 'birmingham', 'Sunday Times Parent Power 2026 top 50 state school'],
    ['Bexley Grammar School', 'grammar', 'mixed', 'Welling', 'London', 'outstanding', 'bexley', 'Sunday Times Parent Power 2026 top 50 state school'],
    ['Sir William Borlase\'s Grammar School', 'grammar', 'mixed', 'Marlow', 'South East', 'outstanding', 'bucks', 'Sunday Times Parent Power 2026 top 60 state school'],
  ]),
  // ───── State: excellent (strong grammar schools in the county guide) ─────
  ...mk([
    ['The Judd School, Tonbridge', 'grammar', 'boys', 'Tonbridge', 'South East', 'excellent', 'kent'],
    ['Tunbridge Wells Grammar School for Boys', 'grammar', 'boys', 'Tunbridge Wells', 'South East', 'excellent', 'kent'],
    ['Tunbridge Wells Girls\' Grammar School', 'grammar', 'girls', 'Tunbridge Wells', 'South East', 'excellent', 'kent'],
    ['Dartford Grammar School for Girls', 'grammar', 'girls', 'Dartford', 'South East', 'excellent', 'kent'],
    ['Simon Langton Grammar School for Boys', 'grammar', 'boys', 'Canterbury', 'South East', 'excellent', 'kent'],
    ['Simon Langton Girls\' Grammar School', 'grammar', 'girls', 'Canterbury', 'South East', 'excellent', 'kent'],
    ['Maidstone Grammar School', 'grammar', 'boys', 'Maidstone', 'South East', 'excellent', 'kent'],
    ['Maidstone Grammar School for Girls', 'grammar', 'girls', 'Maidstone', 'South East', 'excellent', 'kent'],
    ['Invicta Grammar School', 'grammar', 'girls', 'Maidstone', 'South East', 'excellent', 'kent'],
    ['Weald of Kent Grammar School', 'grammar', 'girls', 'Tonbridge', 'South East', 'excellent', 'kent'],
    ['Sir Roger Manwood\'s School', 'grammar', 'mixed', 'Sandwich', 'South East', 'excellent', 'kent'],
    ['Dane Court Grammar School', 'grammar', 'mixed', 'Broadstairs', 'South East', 'excellent', 'kent'],
    ['Nonsuch High School for Girls', 'grammar', 'girls', 'Cheam', 'London', 'excellent', 'sutton'],
    ['Wallington High School for Girls', 'grammar', 'girls', 'Wallington', 'London', 'excellent', 'sutton'],
    ['Greenshaw High School', 'grammar', 'mixed', 'Sutton', 'London', 'excellent', 'sutton', 'Partly selective'],
    ['Wycombe High School', 'grammar', 'girls', 'High Wycombe', 'South East', 'excellent', 'bucks'],
    ['John Hampden Grammar School', 'grammar', 'boys', 'High Wycombe', 'South East', 'excellent', 'bucks'],
    ['Dr Challoner\'s High School', 'grammar', 'girls', 'Little Chalfont', 'South East', 'excellent', 'bucks'],
    ['Aylesbury Grammar School', 'grammar', 'boys', 'Aylesbury', 'South East', 'excellent', 'bucks'],
    ['Aylesbury High School', 'grammar', 'girls', 'Aylesbury', 'South East', 'excellent', 'bucks'],
    ['Beaconsfield High School', 'grammar', 'girls', 'Beaconsfield', 'South East', 'excellent', 'bucks'],
    ['Burnham Grammar School', 'grammar', 'mixed', 'Slough', 'South East', 'excellent', 'bucks'],
    ['Chelmsford County High School for Girls', 'grammar', 'girls', 'Chelmsford', 'East of England', 'excellent', 'essex'],
    ['Colchester County High School for Girls', 'grammar', 'girls', 'Colchester', 'East of England', 'excellent', 'essex'],
    ['Southend High School for Boys', 'grammar', 'boys', 'Southend-on-Sea', 'East of England', 'excellent', 'essex'],
    ['Southend High School for Girls', 'grammar', 'girls', 'Southend-on-Sea', 'East of England', 'excellent', 'essex'],
    ['Westcliff High School for Boys', 'grammar', 'boys', 'Westcliff-on-Sea', 'East of England', 'excellent', 'essex'],
    ['Westcliff High School for Girls', 'grammar', 'girls', 'Westcliff-on-Sea', 'East of England', 'excellent', 'essex'],
    ['King Edward VI Camp Hill School for Boys', 'grammar', 'boys', 'Birmingham', 'West Midlands', 'excellent', 'birmingham'],
    ['King Edward VI Camp Hill School for Girls', 'grammar', 'girls', 'Birmingham', 'West Midlands', 'excellent', 'birmingham'],
    ['King Edward VI Aston School', 'grammar', 'boys', 'Birmingham', 'West Midlands', 'excellent', 'birmingham'],
    ['King Edward VI Handsworth School', 'grammar', 'girls', 'Birmingham', 'West Midlands', 'excellent', 'birmingham'],
    ['King Edward VI Five Ways School', 'grammar', 'mixed', 'Birmingham', 'West Midlands', 'excellent', 'birmingham'],
    ['Lawrence Sheriff School, Rugby', 'grammar', 'boys', 'Rugby', 'West Midlands', 'excellent', 'warwickshire'],
    ['Rugby High School', 'grammar', 'girls', 'Rugby', 'West Midlands', 'excellent', 'warwickshire'],
    ['Alcester Grammar School', 'grammar', 'mixed', 'Alcester', 'West Midlands', 'excellent', 'warwickshire', 'Partly selective'],
    ['Herschel Grammar School', 'grammar', 'mixed', 'Slough', 'South East', 'excellent', 'slough'],
    ['St Bernard\'s Catholic Grammar School', 'faith-grammar', 'mixed', 'Slough', 'South East', 'excellent', 'slough'],
    ['Upton Court Grammar School', 'grammar', 'mixed', 'Slough', 'South East', 'excellent', 'slough'],
    ['Rochester Grammar School', 'grammar', 'girls', 'Rochester', 'South East', 'excellent', 'medway'],
    ['Fort Pitt Grammar School', 'grammar', 'girls', 'Chatham', 'South East', 'excellent', 'medway'],
    ['Sir Joseph Williamson\'s Mathematical School', 'grammar', 'boys', 'Rochester', 'South East', 'excellent', 'medway'],
    ['Chatham & Clarendon Grammar School', 'grammar', 'mixed', 'Ramsgate', 'South East', 'excellent', 'kent'],
    ['Holcombe Grammar School', 'grammar', 'mixed', 'Chatham', 'South East', 'excellent', 'medway'],
    ['Rainham Mark Grammar School', 'grammar', 'mixed', 'Gillingham', 'South East', 'excellent', 'medway'],
    ['Beths Grammar School', 'grammar', 'boys', 'Bexley', 'London', 'excellent', 'bexley'],
    ['Townley Grammar School', 'grammar', 'girls', 'Bexleyheath', 'London', 'excellent', 'bexley'],
    ['Chislehurst and Sidcup Grammar School', 'grammar', 'mixed', 'Sidcup', 'London', 'excellent', 'bexley'],
    ['Ilford County High School', 'grammar', 'boys', 'Barkingside', 'London', 'excellent', 'redbridge'],
    ['Woodford County High School', 'grammar', 'girls', 'Woodford Green', 'London', 'excellent', 'redbridge'],
    ['Sir Thomas Rich\'s School', 'grammar', 'boys', 'Gloucester', 'South West', 'excellent', 'glos'],
  ]),
  // ───── Independent day schools with 11+ entry ─────
  ...mk([
    ['St Paul\'s Girls\' School', 'independent-day', 'girls', 'Hammersmith', 'London', 'top', 'ind-day', 'Consistently among the highest-ranked independent schools for results', ['Academic scholarships', 'Music (music is a famous strength)']],
    ['North London Collegiate School', 'independent-day', 'girls', 'Edgware', 'London', 'top', 'ind-day', 'Consistently among the highest-ranked independent schools for results', ['Academic, music and sport scholarships']],
    ['City of London School', 'independent-day', 'boys', 'City of London', 'London', 'top', 'ind-day', 'Highly selective independent day school', ['Music', 'Academic scholarships']],
    ['City of London School for Girls', 'independent-day', 'girls', 'Barbican', 'London', 'top', 'ind-day', 'Highly selective independent day school', ['Music', 'Academic scholarships']],
    ['King\'s College School, Wimbledon', 'independent-day', 'boys', 'Wimbledon', 'London', 'top', 'ind-day', 'Highly selective independent day school', ['Sport', 'Music']],
    ['Wimbledon High School', 'independent-day', 'girls', 'Wimbledon', 'London', 'outstanding', 'ind-day', 'Strong academic results', ['Sport', 'Music']],
    ['Haberdashers\' Boys\' School', 'independent-day', 'boys', 'Elstree', 'South East', 'top', 'ind-day', 'Highly selective independent day school', ['Sport', 'Music']],
    ['Haberdashers\' Girls\' School', 'independent-day', 'girls', 'Elstree', 'South East', 'top', 'ind-day', 'Highly selective independent day school', ['Sport', 'Music']],
    ['Latymer Upper School', 'independent-day', 'mixed', 'Hammersmith', 'London', 'outstanding', 'ind-day', 'Strong academic results', ['Music', 'Drama', 'Sport']],
    ['Highgate School', 'independent-day', 'mixed', 'Highgate', 'London', 'outstanding', 'ind-day', 'Strong academic results', ['Sport', 'Music']],
    ['Dulwich College', 'independent-day', 'boys', 'Dulwich', 'London', 'outstanding', 'ind-day', 'Well known for academics and sport', ['Sport scholarships', 'Music']],
    ['Alleyn\'s School', 'independent-day', 'mixed', 'Dulwich', 'London', 'outstanding', 'ind-day', 'Strong academic results', ['Sport', 'Music']],
    ['Whitgift School', 'independent-day', 'boys', 'Croydon', 'London', 'outstanding', 'ind-day', 'Well known for sport', ['Sport scholarships', 'Music']],
    ['Merchant Taylors\' School, Northwood', 'independent-day', 'boys', 'Northwood', 'South East', 'outstanding', 'ind-day', 'Strong academic results', ['Sport', 'Music']],
    ['St Albans School', 'independent-day', 'boys', 'St Albans', 'South East', 'outstanding', 'ind-day', 'Strong academic results', ['Music', 'Sport']],
    ['Guildford High School', 'independent-day', 'girls', 'Guildford', 'South East', 'outstanding', 'ind-day', 'Strong academic results'],
    ['Oxford High School', 'independent-day', 'girls', 'Oxford', 'South East', 'outstanding', 'ind-day', 'Strong academic results'],
    ['Manchester Grammar School', 'independent-day', 'boys', 'Manchester', 'North West', 'top', 'ind-day', 'Highly selective independent day school; one of the largest in the country', ['Academic bursaries', 'Sport', 'Music']],
    ['Withington Girls\' School', 'independent-day', 'girls', 'Manchester', 'North West', 'outstanding', 'ind-day', 'Strong academic results'],
    ['King Edward\'s School, Birmingham', 'independent-day', 'boys', 'Birmingham', 'West Midlands', 'outstanding', 'ind-day', 'Strong academic results'],
    ['King Edward VI High School for Girls', 'independent-day', 'girls', 'Birmingham', 'West Midlands', 'outstanding', 'ind-day', 'Strong academic results'],
  ]),
  ...mk([
    ['Wycombe Abbey', 'independent-boarding', 'girls', 'High Wycombe', 'South East', 'top', 'ind-boarding', 'Consistently among the highest-ranked girls\' boarding schools', ['Sport', 'Music', 'Academic scholarships']],
  ]),
]

export const schoolById = (id: string) => SCHOOLS.find((s) => s.id === id)
export const schoolByName = (name: string) => SCHOOLS.find((s) => s.name === name)

export function seatTips(s: School): string[] {
  const common = [
    'Start early. Work through all the subjects in the exam pattern from Year 4 or Year 5, not just before the test.',
    'Do timed mock exams on this site, then use the explanations to fix mistakes.',
    'Mark the registration deadline on a calendar. A missed registration means no test.',
    'Visit the open day (often summer or early autumn) and read the school\'s admissions policy.',
  ]
  const state = [
    'Pass first. A pass only qualifies you; places usually go in rank order of scores, then tie-breakers (looked-after children, siblings, pupil premium or free-school-meals priority, catchment or distance).',
    'List the school on your home council\'s application form by 31 October and rank safe options sensibly, because you can only be offered one school.',
    'If you miss out, accept the offered place, join the waiting list and consider an appeal.',
  ]
  const ind = [
    'Prepare for the interview: practise talking about books, hobbies and favourite subjects.',
    'Consider a scholarship (academic, sport, music, art) and ask early about bursaries, which are means-tested and have their own deadline.',
    'Apply to several schools. Independent places depend on both your exam and the interview, so spread your chances.',
  ]
  const faith = ['Complete the faith supplementary form and get the reference from your church or place of worship on time.']
  const top = s.tier === 'top' ? ['This is extremely competitive: aim for top-of-the-range scores, not just a pass.'] : []
  if (s.type.startsWith('independent')) return [...common, ...ind, ...top]
  return [...common, ...state, ...(s.type === 'faith-grammar' ? faith : []), ...(s.type === 'super-selective' ? ['Super-selective: places often go to the very highest scorers from a wide area, so a pass is not enough.'] : []), ...top]
}

export function beyondStudies(s: School): { title: string; text: string }[] {
  if (s.type.startsWith('independent')) {
    return [
      { title: 'Sport, music and art', text: `Most independent schools award scholarships for sport, music, art and drama${s.strengths ? `. Known strengths: ${s.strengths.join(', ')}` : ''}. Scholarship trials and auditions usually happen alongside the entrance exam.` },
      { title: 'Is there a sports quota?', text: 'Entry is based on the exam and interview. A scholarship in sport or music can add a place or a fee reduction but does not replace academic standard. Ask the school about the exact rules.' },
      { title: 'Bursaries and fees', text: 'Fees are charged. Bursaries (means-tested) can reduce them, in some schools up to full fees. Apply at the same time as registration.' },
    ]
  }
  return [
    { title: 'Is there a sports or music quota?', text: 'No. State grammar entry is decided by the test score and the published admissions rules. There is no sports quota, and sport or music achievement does not add marks.' },
    { title: 'Other places that can matter', text: 'Priority groups usually include children in care, siblings, pupil premium or free school meals, and sometimes catchment or distance. Check the school\'s admissions policy for the current rules.' },
    { title: 'Clubs and activities', text: 'Grammar schools run sport, music and drama, but these start after you get a place, not before.' },
  ]
}
