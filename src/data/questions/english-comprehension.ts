import { mcq } from './helpers'

// All passages below are original texts written for this site.
const TIDE_POOL = 'THE TIDE POOL\n\nAt the bottom of the cliff path, where the waves had carved a hollow in the rocks, lay a tide pool as clear as glass. Priya knelt beside it with her net and her notebook. Every summer she and her grandfather came to the coast of Cornwall for two weeks, and every summer the pool held something new.\n\nThis morning she counted three red starfish, a hermit crab dragging a spiral shell and a tiny silver fish that darted away from her shadow. Limpets clung to the stones like small grey hats. A strand of green seaweed swayed in the water. "Remember," said Grandpa, "we only look. Nothing leaves the pool." Priya nodded and wrote down everything she saw. When the tide began to creep back in at noon, they packed up and climbed the 86 steps to the top of the cliff for a picnic.'

const PARTY = 'THE BIRTHDAY PARTY\n\nZara checked the clock for the fifth time. The cake sat on the table, its candles unlit, and a pile of colourful balloons bobbed in the corner. Through the window she watched the empty street. Her best friend Leila had promised to arrive at two o\'clock, and now it was almost three. Zara\'s sister, Hana, put a hand on her shoulder. "She\'ll come," she said softly, but Zara noticed that Hana kept glancing at the road, too.\n\nAt last a taxi pulled up. Leila stepped out, her coat soaked and her hair dripping, clutching a crumpled paper bag. "I\'m so sorry!" she panted. "My bus broke down and I ran the last two miles. I wasn\'t going to miss it." Zara\'s frown vanished at once and she flung open the door.'

const LIGHTHOUSE = 'THE OLD LIGHTHOUSE\n\nThe abandoned lighthouse loomed above the village, its white paint peeling like old sunburn. For decades no one had dared to climb it. Locals said the tower was haunted, but Ben was sceptical; he believed in facts, not ghost stories. One gloomy afternoon he gathered his courage, pushed open the rusty door and began to ascend the spiral stairs. Each step creaked ominously. At the summit he found a vast glass lantern, thick with dust, and beyond it a breathtaking view of the glittering bay. Ben grinned. The only thing haunting this place, he decided, was the silence.'

const NEW_SCHOOL = 'THE NEW BOY\n\nOn his first day at his new school, Dev felt like a fish out of water. The corridors were a maze, and the clock seemed to crawl. At break, a boy called Sam walked over with a grin as wide as a banana. "You look as lost as a sheep in a supermarket," he laughed, "but don\'t worry. I\'ll show you the ropes." By the end of the week Dev was so busy with football, chess club and homework that he was run off his feet, and he had never been happier.'

const c = (id: string, topic: string, passage: string, prompt: string, options: string[], a: number, why: string) => mcq(id, topic, 'english', prompt, options, a, why, { passage })

export const COMPREHENSION = [
  // Retrieval
  c('en-re-1', 'comp-retrieval', TIDE_POOL, 'Where did Priya and her grandfather go every summer?', ['The coast of Wales', 'A lake in Scotland', 'The coast of Cornwall', 'The Isle of Wight'], 2, 'Retrieval: the text says they came to the coast of Cornwall.'),
  c('en-re-2', 'comp-retrieval', TIDE_POOL, 'How many red starfish did Priya count?', ['Two', 'Three', 'Four', 'Five'], 1, 'Retrieval: "she counted three red starfish".'),
  c('en-re-3', 'comp-retrieval', TIDE_POOL, 'What was the hermit crab doing?', ['Hiding under a rock', 'Eating seaweed', 'Dragging a spiral shell', 'Swimming away'], 2, 'Retrieval: "a hermit crab dragging a spiral shell".'),
  c('en-re-4', 'comp-retrieval', TIDE_POOL, 'What colour was the seaweed?', ['Brown', 'Green', 'Red', 'Silver'], 1, 'Retrieval: "A strand of green seaweed".'),
  c('en-re-5', 'comp-retrieval', TIDE_POOL, "What was Grandpa's rule at the pool?", ['Only look and take nothing', 'Collect one shell each', 'Stay for two hours', 'Never touch the water'], 0, 'Retrieval: "we only look. Nothing leaves the pool."'),
  c('en-re-6', 'comp-retrieval', TIDE_POOL, 'When did the tide begin to come back in?', ['At dawn', 'At noon', 'At sunset', 'At midnight'], 1, 'Retrieval: "When the tide began to creep back in at noon".'),
  c('en-re-7', 'comp-retrieval', TIDE_POOL, 'How many steps did they climb to the top of the cliff?', ['68', '16', '86', '88'], 2, 'Retrieval: "climbed the 86 steps".'),

  // Inference
  c('en-in-1', 'comp-inference', PARTY, 'How did Zara feel while she waited?', ['Calm and relaxed', 'Worried and impatient', 'Proud and excited', 'Sleepy and bored'], 1, 'Inference: she checks the clock five times and watches the empty street, which shows she is worried and impatient.'),
  c('en-in-2', 'comp-inference', PARTY, 'What event is being held?', ['A wedding', 'A school concert', 'A picnic', 'A birthday party'], 3, 'Inference: a cake with candles, balloons and a friend arriving with a bag suggest a birthday party.'),
  c('en-in-3', 'comp-inference', PARTY, 'How can you tell that Hana was worried too?', ['She kept glancing at the road', 'She told Zara to relax', 'She ate some cake', 'She phoned a taxi'], 0, 'Inference: even though she says "She\'ll come", she keeps glancing at the road.'),
  c('en-in-4', 'comp-inference', PARTY, 'What was the weather most likely like?', ['Hot and sunny', 'Rainy', 'Dry but windy', 'Frosty'], 1, 'Inference: Leila\'s coat was soaked and her hair was dripping, which suggests it was raining.'),
  c('en-in-5', 'comp-inference', PARTY, 'What does "Zara\'s frown vanished at once" suggest?', ['She was angrier than before', 'She did not care', 'She was happy and relieved to see Leila', 'She felt confused'], 2, 'Inference: when her friend arrived, her worry disappeared.'),
  c('en-in-6', 'comp-inference', PARTY, 'What does Leila\'s journey tell us about her?', ['She ran two miles so she would not miss the party', 'She forgot about the party', 'She did not like parties', 'She was always late'], 0, 'Inference: she ran two miles after her bus broke down, showing she is a loyal friend.'),

  // Vocabulary in context
  c('en-vo-1', 'comp-vocabulary', LIGHTHOUSE, 'What does "abandoned" mean in the first sentence?', ['crowded', 'famous', 'deserted', 'tall'], 2, 'Abandoned means left empty. No one had climbed it for decades.'),
  c('en-vo-2', 'comp-vocabulary', LIGHTHOUSE, 'What does "loomed" suggest about the lighthouse?', ['It shone brightly', 'It towered over the village in a way that felt a little threatening', 'It was being painted', 'It was falling down'], 1, 'To loom is to appear large and slightly menacing.'),
  c('en-vo-3', 'comp-vocabulary', LIGHTHOUSE, 'What does "sceptical" mean?', ['frightened', 'excited', 'delighted', 'doubtful'], 3, 'Ben did not believe the ghost stories. He was doubtful.'),
  c('en-vo-4', 'comp-vocabulary', LIGHTHOUSE, 'What does "ascend" mean?', ['climb up', 'fall down', 'look at', 'whisper'], 0, 'To ascend is to go up.'),
  c('en-vo-5', 'comp-vocabulary', LIGHTHOUSE, 'What does "ominously" suggest about the creaking steps?', ['They sounded cheerful', 'They sounded quiet', 'They sounded as if something bad might happen', 'They sounded new'], 2, 'Ominously means in a way that suggests danger.'),
  c('en-vo-6', 'comp-vocabulary', LIGHTHOUSE, 'What does "summit" mean?', ['bottom', 'top', 'middle', 'door'], 1, 'The summit is the highest point.'),
  c('en-vo-7', 'comp-vocabulary', LIGHTHOUSE, 'What does "vast" mean in "a vast glass lantern"?', ['huge', 'broken', 'tiny', 'dull'], 0, 'Vast means very large.'),

  // Phrases & figurative language
  c('en-ph-1', 'comp-phrases', NEW_SCHOOL, 'What does "a fish out of water" mean?', ['Someone who loves swimming', 'Someone who feels uncomfortable in a new place', 'Someone who is hungry', 'Someone who is lost at sea'], 1, 'The idiom means feeling out of place.'),
  c('en-ph-2', 'comp-phrases', NEW_SCHOOL, '"The corridors were a maze." What technique is this?', ['A simile', 'A metaphor', 'A question', 'A rhyme'], 1, 'It says the corridors ARE a maze, without using like or as. That is a metaphor.'),
  c('en-ph-3', 'comp-phrases', NEW_SCHOOL, '"a grin as wide as a banana" is an example of...', ['a metaphor', 'a command', 'a simile', 'a question'], 2, 'It compares using the word as, which makes it a simile.'),
  c('en-ph-4', 'comp-phrases', NEW_SCHOOL, 'What does "show you the ropes" mean?', ['Tie you up', 'Take you sailing', 'Teach you how things are done', 'Tell you a story'], 2, 'To show someone the ropes is to teach them how things work.'),
  c('en-ph-5', 'comp-phrases', NEW_SCHOOL, 'What does "run off his feet" suggest?', ['He was running a race', 'He was extremely busy', 'He was ill', 'He was late'], 1, 'It means very busy, with lots to do.'),
  c('en-ph-6', 'comp-phrases', NEW_SCHOOL, '"The clock seemed to crawl." What does this suggest?', ['Time was passing slowly', 'The clock was broken', 'The clock was alive', 'It was late'], 0, 'This is personification. The clock is described as crawling, so time felt slow because Dev was anxious.'),
  c('en-ph-7', 'comp-phrases', NEW_SCHOOL, '"As lost as a sheep in a supermarket" tells us Dev looked...', ['very confused and out of place', 'hungry', 'very clever', 'happy'], 0, 'A sheep in a supermarket would be confused and out of place. The simile shows how Dev looked.'),
]
