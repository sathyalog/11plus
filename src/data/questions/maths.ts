import { mcq } from './helpers'

const m = (id: string, topic: string, prompt: string, options: string[], a: number, why: string) => mcq(id, topic, 'maths', prompt, options, a, why)

export const MATHS = [
  m('ma-ar-1', 'arithmetic', 'Work out 4,562 + 2,379', ['6,831', '6,941', '7,041', '6,931'], 1, 'Ones 2+9=11 (write 1, carry 1). Tens 6+7+1=14 (write 4, carry 1). Hundreds 5+3+1=9. Thousands 4+2=6. Answer 6,941.'),
  m('ma-ar-2', 'arithmetic', 'Work out 8,003 − 4,567', ['3,446', '3,536', '3,436', '4,436'], 2, 'Exchange across the zeros: 8,003 − 4,567 = 3,436. Check: 3,436 + 4,567 = 8,003.'),
  m('ma-mu-1', 'multiplication', 'Work out 347 × 6', ['1,982', '2,082', '2,182', '2,042'], 1, '300×6=1,800; 40×6=240; 7×6=42. 1,800+240+42 = 2,082.'),
  m('ma-mu-2', 'multiplication', 'Work out 1,215 × 4', ['4,760', '4,860', '4,960', '4,806'], 1, '1,000×4=4,000; 200×4=800; 10×4=40; 5×4=20. Total 4,860.'),
  m('ma-di-1', 'division', 'Work out 756 ÷ 6', ['116', '126', '136', '124'], 1, '7÷6=1 r1; 15÷6=2 r3; 36÷6=6. So 126. Check: 126 × 6 = 756.'),
  m('ma-di-2', 'division', 'Work out 3,648 ÷ 4', ['902', '912', '922', '812'], 1, '36÷4=9; 4÷4=1; 8÷4=2 giving 912. Check: 912 × 4 = 3,648.'),
  m('ma-fm-1', 'factors-multiples', 'Which number is both a factor of 36 and a multiple of 4?', ['6', '9', '12', '18'], 2, '12 × 3 = 36 so 12 is a factor of 36, and 4 × 3 = 12 so it is a multiple of 4. 6, 9 and 18 are not multiples of 4.'),
  m('ma-fm-2', 'factors-multiples', 'What is half of 1,846?', ['823', '913', '923', '932'], 2, 'Half of 1,800 is 900 and half of 46 is 23. 900 + 23 = 923.'),
  m('ma-nu-1', 'numbers', 'What is the value of the digit 7 in 4,792?', ['7', '70', '700', '7,000'], 2, '4,792 has 4 thousands, 7 hundreds, 9 tens, 2 ones. The 7 is in the hundreds column, so it is worth 700.'),
  m('ma-nu-2', 'numbers', 'Round 6,481 to the nearest 100.', ['6,400', '6,500', '6,480', '6,000'], 1, 'Look at the tens digit, which is 8. 5 or more rounds up, so 6,481 rounds to 6,500.'),
  m('ma-pa-1', 'patterns-algebra', 'A function machine multiplies the input by 3, then adds 2. The input is 6. What is the output?', ['18', '20', '24', '26'], 1, 'Do the steps in order: 6 × 3 = 18, then 18 + 2 = 20.'),
  m('ma-pa-2', 'patterns-algebra', 'Find the missing number: □ + 7 = 3 × 5', ['6', '8', '15', '22'], 1, '3 × 5 = 15. So □ + 7 = 15. Do the opposite: 15 − 7 = 8.'),
  m('ma-fr-1', 'fractions', 'What is 3/4 of 24?', ['6', '12', '18', '21'], 2, 'Divide by the bottom number: 24 ÷ 4 = 6. Multiply by the top number: 6 × 3 = 18.'),
  m('ma-fr-2', 'fractions', 'Which fraction is equivalent to 2/3?', ['3/6', '4/6', '4/9', '5/6'], 1, 'Multiply top and bottom of 2/3 by 2 to get 4/6.'),
]
