import { mcq } from './helpers'

const e = (id: string, topic: string, prompt: string, options: string[], a: number, why: string, passage?: string) =>
  mcq(id, topic, 'english', prompt, options, a, why, passage ? { passage } : {})

const LIGHTHOUSE = 'Tom woke before dawn. The wind howled against the shutters and the sea crashed on the rocks below the lighthouse. He pulled on his thick woollen jumper, lit the lamp and climbed the 112 steps to the top, where the great light was already turning slowly.'

export const ENGLISH = [
  e('en-gr-1', 'grammar', 'Which of these is an abstract noun?', ['table', 'bravery', 'London', 'teacher'], 1, 'An abstract noun is an idea or feeling you cannot touch. Bravery is abstract. Table and teacher are concrete; London is a proper noun.'),
  e('en-gr-2', 'grammar', 'Choose the correct collective noun: a ___ of wolves.', ['herd', 'pack', 'swarm', 'bunch'], 1, 'A group of wolves is a pack. A herd is cattle, a swarm is bees.'),
  e('en-pu-1', 'punctuation', 'Which sentence uses the apostrophe correctly? (There is one dog.)', ['The dogs bone was buried.', "The dog's bone was buried.", "The dogs' bone's was buried.", "The dog's bone's was buried."], 1, "One dog owns the bone, so the apostrophe goes before the s: dog's. Bone does not need one."),
  e('en-pu-2', 'punctuation', 'Which sentence is punctuated correctly?', ['"Where are you going" asked Mum?', '"Where are you going?" asked Mum.', 'Where are you going? "asked Mum."', '"Where are you going?, asked Mum.'], 1, 'The question mark goes inside the closing speech marks and the spoken words are inside the speech marks. Then asked Mum with a full stop.'),
  e('en-co-1', 'comprehension', 'How many steps did Tom climb?', ['12', '112', '121', '211'], 1, 'This is a retrieval question. The text says he climbed the 112 steps.', LIGHTHOUSE),
  e('en-co-2', 'comprehension', 'Why did Tom put on a thick woollen jumper?', ['He was going to a party', 'It was cold and windy', 'The jumper was new', 'He wanted to look smart'], 1, 'This is an inference. The wind howled and it was before dawn by the sea, so he put on a warm jumper because it was cold.', LIGHTHOUSE),
  e('en-sp-1', 'spelling', 'Which word is spelled correctly?', ['necesary', 'necessary', 'neccessary', 'nessecary'], 1, 'Necessary has one c and two s: one collar, two sleeves.'),
  e('en-sp-2', 'spelling', 'Which word is spelled correctly?', ['seperate', 'separate', 'separete', 'sepparate'], 1, 'There is "a rat" in sepARATe.'),
]
