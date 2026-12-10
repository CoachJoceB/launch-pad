/* David Towns — Nature of Science weekly drills, Grade 5.
   Staging only. Source of truth lives in
   ~/workspace/launch-pad-fix/gap-work/david-morphology-nos/ until the
   coordinator merges it into preview/index.html (see INTEGRATION.md).

   Gap closed: Nature of Science is 17% of the Grade 5 Statewide
   Science Assessment (testable questions, variables and control
   groups, observations vs. inferences, repeatability) and appears
   explicitly only in the final two weeks of David's 52-week science
   sequence. The SSA is scenario-based: items share one experiment
   setup, table, or graph.

   Shape: 12 drills, one per week, Wednesdays, Jan 6 - Mar 24, 2027
   (12 weeks), about 10 minutes each. First drill is Wed Jan 6, 2027 —
   the first Wednesday after lessons resume Jan 4, and after the Dec 16
   science diagnostic, so the diagnostic's Nature of Science domain
   score can set the starting level. Each drill is one short experiment
   scenario plus 3 items. Four choices per item, matching the FAST/SSA
   four-option format. All scenarios and items are original; the skill
   families follow the SSA blueprint (FLDOE Statewide Science
   Assessment Test Design Summary and Blueprint, Grade 5).

   Skill arc:
   1-2  testable questions, independent variable
   3-4  dependent variable, control group
   5-6  observation vs. inference, prediction vs. inference
   7-8  fair test (constants), repeatability
   9-10 reading a data table, reading a graph
   11   conclusions from evidence
   12   mixed review (all three families)

   Tutor: `tutorTopic` feeds the tutor call. The payload carries the
   scenario and the question only — never the answer key (same rule as
   the FAST tests).
*/
const DAVID_NOS_DRILLS = [
  {
    id: 'nos-01', date: '2027-01-06', weekday: 'Wed', contentWeek: 9,
    skill: 'Testable questions',
    title: 'What makes a question testable?',
    scenario: 'Maya wonders about her bean plants. She has two ideas: some plants sit in sunlight on the windowsill, and some sit in shade on the bookshelf. She wants to find out which group grows taller.',
    items: [
      { q: 'Which question can Maya test with an investigation?',
        choices: ['Do plants grow taller in sunlight than in shade?', 'Are plants in sunlight prettier than plants in shade?', 'Do plants like the sun?', 'Is sunlight the best thing for plants?'], answer: 0,
        why: 'A testable question can be answered by measuring something. Plant height can be measured; prettier, like, and best are opinions, not measurements.' },
      { q: 'Why is "Are plants in sunlight prettier?" NOT a testable question?',
        choices: ['It is too short', 'Prettier is an opinion, and opinions cannot be measured', 'It uses the word plants', 'It is about sunlight'], answer: 1,
        why: 'Pretty is a matter of opinion. Different people would give different answers, and there is no measurement that settles it.' },
      { q: 'A testable question is one you can answer by...',
        choices: ['taking a vote', 'doing an investigation and measuring', 'guessing three times', 'asking your friend'], answer: 1,
        why: 'A testable question is answered with evidence from an investigation — something you observe or measure.' }
    ],
    tutorTopic: 'What makes a science question testable, using Maya and her bean plants'
  },
  {
    id: 'nos-02', date: '2027-01-13', weekday: 'Wed', contentWeek: 10,
    skill: 'Independent variable',
    title: 'What the scientist changes on purpose',
    scenario: 'Leo wants to know which soil holds the most water. He takes three cups: one with sand, one with clay, and one with potting soil. He pours the same amount of water into each cup and measures how much water drips out the bottom.',
    items: [
      { q: 'What is the independent variable in Leo’s test?',
        choices: ['The type of soil', 'The amount of water that drips out', 'The size of the cups', 'The amount of water he pours in'], answer: 0,
        why: 'The independent variable is what the scientist changes on purpose. Leo changes the soil: sand, clay, potting soil.' },
      { q: 'What does the scientist change on purpose in an investigation?',
        choices: ['The dependent variable', 'The independent variable', 'The control group', 'The conclusion'], answer: 1,
        why: 'The independent variable is the one thing the scientist changes on purpose to see what happens.' },
      { q: 'Sara tests three amounts of water on identical bean plants: 10 mL, 20 mL, and 30 mL a day. What is her independent variable?',
        choices: ['The height of the plants', 'The type of bean plant', 'The amount of water each day', 'The number of days'], answer: 2,
        why: 'Sara changes the amount of water on purpose — 10, 20, and 30 mL — so the amount of water is the independent variable.' }
    ],
    tutorTopic: 'The independent variable: what the scientist changes on purpose, using the soil and water test'
  },
  {
    id: 'nos-03', date: '2027-01-20', weekday: 'Wed', contentWeek: 11,
    skill: 'Dependent variable',
    title: 'What the scientist measures',
    scenario: 'Priya grows bean plants under three different amounts of light: 2 hours, 4 hours, and 6 hours a day. Every plant gets the same soil, the same water, and the same kind of pot. After two weeks, she measures each plant’s height with a ruler.',
    items: [
      { q: 'What is the dependent variable in Priya’s test?',
        choices: ['The amount of light each day', 'The height of the plants', 'The type of soil', 'The kind of pot'], answer: 1,
        why: 'The dependent variable is what the scientist measures. Priya measures plant height — it depends on the amount of light.' },
      { q: 'How does Priya measure her dependent variable?',
        choices: ['By counting the pots', 'By measuring height with a ruler in centimeters', 'By guessing which plant looks best', 'By watering the plants'], answer: 1,
        why: 'Height is measured with a ruler. A dependent variable needs a measurement, not a guess.' },
      { q: 'If Priya counted leaves instead of measuring height, what would her dependent variable be?',
        choices: ['The number of leaves', 'The amount of light', 'The type of soil', 'The size of the pots'], answer: 0,
        why: 'Whatever the scientist measures is the dependent variable. If she counts leaves, the leaf count is what depends on the light.' }
    ],
    tutorTopic: 'The dependent variable: what the scientist measures, using the bean plants and light test'
  },
  {
    id: 'nos-04', date: '2027-01-27', weekday: 'Wed', contentWeek: 12,
    skill: 'Control group',
    title: 'Why you need a group that changes nothing',
    scenario: 'Marcus wants to know whether fertilizer helps tomato plants grow taller. He grows two groups of tomato plants. Group A gets plain water. Group B gets water mixed with fertilizer. Everything else — soil, pots, sunlight, and water amount — is the same.',
    items: [
      { q: 'Which group is the control group?',
        choices: ['Group A, the plants with plain water', 'Group B, the plants with fertilizer', 'Both groups together', 'Neither group'], answer: 0,
        why: 'The control group is the one that does NOT get the change being tested. Group A gets no fertilizer, so it shows what happens without fertilizer.' },
      { q: 'Why does Marcus need a control group?',
        choices: ['So he has more plants to water', 'So he can compare and see whether the fertilizer made a difference', 'So the plants grow faster', 'So he can skip measuring'], answer: 1,
        why: 'Without a control group, Marcus could not tell whether the fertilizer caused the growth or the plants would have grown that tall anyway.' },
      { q: 'In a test of a new plant food, the control group gets...',
        choices: ['double the plant food', 'no plant food at all', 'a different kind of plant food', 'plant food only on weekends'], answer: 1,
        why: 'The control group gets none of the thing being tested. That is what makes it the fair comparison.' }
    ],
    tutorTopic: 'The control group: the group that does not get the change, using the tomato plants and fertilizer test'
  },
  {
    id: 'nos-05', date: '2027-02-03', weekday: 'Wed', contentWeek: 13,
    skill: 'Observation vs. inference',
    title: 'What you see vs. what you think it means',
    scenario: 'Ana checks her class garden after the weekend. She sees: the soil in one pot feels wet, one plant is bent over, and there are small footprints in the mud near the pot.',
    items: [
      { q: 'Which of these is an observation?',
        choices: ['The soil in the pot feels wet', 'Someone watered the plant too much', 'The plant is sad', 'The garden needs a fence'], answer: 0,
        why: 'An observation is what you see, hear, touch, smell, or measure. Feeling wet soil is an observation; the other choices are explanations or opinions.' },
      { q: '"The plant bent over because it got too much water" is...',
        choices: ['an observation', 'an inference', 'a measurement', 'a testable question'], answer: 1,
        why: 'An inference is an explanation of what you observed. Ana saw the bent plant and inferred a reason — she did not see the water do it.' },
      { q: 'Which tool helps a scientist make a better observation?',
        choices: ['A guess', 'A hand lens', 'An opinion', 'A wish'], answer: 1,
        why: 'A hand lens helps you see details you would miss with your eyes alone. Guesses and opinions are not observations.' }
    ],
    tutorTopic: 'Observations versus inferences, using the class garden after the weekend'
  },
  {
    id: 'nos-06', date: '2027-02-10', weekday: 'Wed', contentWeek: 14,
    skill: 'Prediction vs. inference',
    title: 'Before the test vs. after the test',
    scenario: 'Ben puts two ice cubes on a tray: one in sunlight and one in shade. Before he starts, he says, "I think the ice in the sun will melt first." After ten minutes, he sees the sunny ice is half melted and the shady ice is still whole.',
    items: [
      { q: '"The ice in the sun will melt first" is a...',
        choices: ['prediction', 'observation', 'conclusion', 'measurement'], answer: 0,
        why: 'A prediction says what you think will happen BEFORE the test. Ben said it before he started watching.' },
      { q: 'After ten minutes, Ben says, "The sun makes ice melt faster." That is...',
        choices: ['a prediction', 'an inference', 'a control group', 'an independent variable'], answer: 1,
        why: 'Ben is explaining what he observed after the test. An explanation of observations is an inference.' },
      { q: 'What is the difference between a prediction and an inference?',
        choices: ['A prediction comes before the test; an inference explains what you observed', 'A prediction is always right; an inference is always wrong', 'A prediction uses tools; an inference does not', 'There is no difference'], answer: 0,
        why: 'A prediction is a guess about the future, made before the test. An inference is an explanation of what you already observed.' }
    ],
    tutorTopic: 'Predictions versus inferences, using the ice cubes in sun and shade'
  },
  {
    id: 'nos-07', date: '2027-02-17', weekday: 'Wed', contentWeek: 15,
    skill: 'Fair test (constants)',
    title: 'Keep everything else the same',
    scenario: 'Ella tests paper airplane designs. She folds three designs from the same kind of paper. She throws each plane herself, from the same line, with the same hard throw, and measures how far each one flies.',
    items: [
      { q: 'In Ella’s test, what must stay the same?',
        choices: ['The paper, the thrower, the throwing line, and how hard she throws', 'The airplane designs', 'The distance each plane flies', 'The wind outside'], answer: 0,
        why: 'Everything except the one thing being tested must stay the same. Those kept-the-same things are called constants.' },
      { q: 'If Ella changed the thrower AND the airplane design at the same time, why would the test be unfair?',
        choices: ['The planes would fly too far', 'She could not tell which change caused the difference', 'The paper would tear', 'The test would take too long'], answer: 1,
        why: 'A fair test changes only one thing. Change two things and you cannot tell which one made the difference.' },
      { q: 'Which is a constant in Priya’s bean-plant light test from two weeks ago?',
        choices: ['The amount of light', 'The height of the plants', 'The same soil and the same water for every plant', 'The number of hours'], answer: 2,
        why: 'Priya changed only the light. The soil and water stayed the same for every plant, so they are constants.' }
    ],
    tutorTopic: 'Fair tests and constants: keep everything the same except what you test, using the paper airplanes'
  },
  {
    id: 'nos-08', date: '2027-02-24', weekday: 'Wed', contentWeek: 16,
    skill: 'Repeatability',
    title: 'Do it again to check',
    scenario: 'A class tests whether fertilizer helps bean plants grow. In the first try, the plants with fertilizer grew 2 centimeters taller. The class repeats the whole test three more times with new plants. The extra tries show the fertilizer plants grew 2 centimeters, 3 centimeters, and 1 centimeter taller.',
    items: [
      { q: 'Why did the class repeat the test?',
        choices: ['To use up the extra fertilizer', 'To check whether the first result was reliable', 'To make the plants grow faster', 'To change the independent variable'], answer: 1,
        why: 'One try could be luck or a mistake. Repeating the test checks whether the result holds up.' },
      { q: 'The repeats showed 2 cm, 3 cm, and 1 cm taller. What does that tell the class?',
        choices: ['The first result was probably about right — fertilizer helps a little', 'Fertilizer makes plants grow exactly 2 cm taller', 'The test was a waste of time', 'Fertilizer does not work at all'], answer: 0,
        why: 'The repeats cluster around the first result (1 to 3 cm taller), so the first result looks reliable: fertilizer helps a little.' },
      { q: 'If the repeats gave very different results every time, what should the class do?',
        choices: ['Pick the biggest number and report it', 'Trust the first try and stop', 'Repeat again and look for what went wrong', 'Change the question to match the answer'], answer: 2,
        why: 'Results that jump around mean something is off. Good scientists repeat the test and look for the problem instead of picking a favorite number.' }
    ],
    tutorTopic: 'Repeatability: why scientists repeat a test, using the fertilizer bean plants'
  },
  {
    id: 'nos-09', date: '2027-03-03', weekday: 'Wed', contentWeek: 17,
    skill: 'Reading a data table',
    title: 'Let the table answer',
    scenario: 'A class grows bean plants with different amounts of sunlight and measures height after two weeks. Here is their data table. Hours of sunlight each day: 0 hours — 4 cm tall. 2 hours — 7 cm tall. 4 hours — 11 cm tall. 6 hours — 12 cm tall.',
    items: [
      { q: 'According to the table, which amount of sunlight gave the tallest plants?',
        choices: ['0 hours', '2 hours', '4 hours', '6 hours'], answer: 3,
        why: 'The 6-hour plants measured 12 cm, the tallest height in the table.' },
      { q: 'How much taller were the 4-hour plants than the 0-hour plants?',
        choices: ['4 cm', '7 cm', '11 cm', '15 cm'], answer: 1,
        why: 'The 4-hour plants were 11 cm and the 0-hour plants were 4 cm. 11 minus 4 is 7 cm taller.' },
      { q: 'What pattern does the table show?',
        choices: ['More sunlight always makes plants much taller, with no limit', 'Taller plants need less sunlight', 'More sunlight means taller plants, but the gain slows down after 4 hours', 'Sunlight makes no difference'], answer: 2,
        why: 'Height climbs fast from 0 to 4 hours (4 to 11 cm) and then only 1 cm more from 4 to 6 hours. More sun helps, but the gain slows down.' }
    ],
    tutorTopic: 'Reading a data table: hours of sunlight and plant height'
  },
  {
    id: 'nos-10', date: '2027-03-10', weekday: 'Wed', contentWeek: 18,
    skill: 'Reading a graph',
    title: 'Let the graph answer',
    scenario: 'A bar graph shows the temperature outside a school at noon for five days. Monday: 68 degrees. Tuesday: 72 degrees. Wednesday: 75 degrees. Thursday: 71 degrees. Friday: 66 degrees.',
    items: [
      { q: 'According to the graph, which day was the hottest at noon?',
        choices: ['Monday', 'Tuesday', 'Wednesday', 'Friday'], answer: 2,
        why: 'Wednesday’s bar is the tallest at 75 degrees — hotter than Tuesday’s 72 and Thursday’s 71.' },
      { q: 'What was the temperature at noon on Thursday?',
        choices: ['66 degrees', '68 degrees', '71 degrees', '75 degrees'], answer: 2,
        why: 'Thursday’s bar reaches 71 degrees on the graph.' },
      { q: 'What does the graph show overall?',
        choices: ['The temperature rose all week', 'The temperature fell all week', 'The temperature rose until Wednesday, then fell', 'The temperature stayed the same every day'], answer: 2,
        why: 'The bars climb from Monday (68) to Wednesday (75) and then fall on Thursday (71) and Friday (66).' }
    ],
    tutorTopic: 'Reading a bar graph: noon temperatures for five school days'
  },
  {
    id: 'nos-11', date: '2027-03-17', weekday: 'Wed', contentWeek: 19,
    skill: 'Conclusions from evidence',
    title: 'Say only what the evidence shows',
    scenario: 'A class tests three magnets by counting how many paper clips each one can pick up. The weak magnet picks up 3 clips. The medium magnet picks up 7 clips. The strong magnet picks up 15 clips. All three magnets are the same size and shape.',
    items: [
      { q: 'Which conclusion fits the evidence?',
        choices: ['Stronger magnets pick up more paper clips', 'Bigger magnets pick up more paper clips', 'Red magnets are stronger than blue magnets', 'Magnets work better on wood than on metal'], answer: 0,
        why: 'The number of clips rises with magnet strength: 3, then 7, then 15. That is what the evidence shows.' },
      { q: 'Which claim is NOT supported by this test?',
        choices: ['The strong magnet picked up the most clips', 'The medium magnet picked up more clips than the weak magnet', 'Bigger magnets are always stronger', 'The weak magnet picked up the fewest clips'], answer: 2,
        why: 'All three magnets are the same size. The test never changed size, so it says nothing about bigger magnets.' },
      { q: 'What should the class do next?',
        choices: ['Ask a new question, such as whether magnet strength changes with distance', 'Throw the magnets away', 'Say the test proves magnets can do anything', 'Change the numbers in the table'], answer: 0,
        why: 'A conclusion leads to the next question. The class could test a new variable, like distance, or repeat the test to check the result.' }
    ],
    tutorTopic: 'Conclusions from evidence: what the magnet and paper clip test does and does not show'
  },
  {
    id: 'nos-12', date: '2027-03-24', weekday: 'Wed', contentWeek: 20,
    skill: 'Mixed review',
    title: 'Put it all together',
    scenario: 'A class tests how fast water moves sand. They pour water down a tray of sand at three speeds: slow, medium, and fast. They keep the amount of sand, the tray, and the amount of water the same. They measure how far the sand moves. Slow water moves the sand 2 cm. Medium water moves it 5 cm. Fast water moves it 9 cm.',
    items: [
      { q: 'Which is a testable question for this investigation?',
        choices: ['Does faster water move sand farther?', 'Is fast water prettier than slow water?', 'Do rivers like fast water?', 'Is sand the best thing in a river?'], answer: 0,
        why: 'It can be answered by measuring: pour water at different speeds and measure how far the sand moves. The other choices are opinions.' },
      { q: 'In this test, the speed of the water is the...',
        choices: ['dependent variable', 'independent variable', 'control group', 'conclusion'], answer: 1,
        why: 'The class changes the water speed on purpose — slow, medium, fast — so speed is the independent variable.' },
      { q: 'A student says, "The tray with fast water has the most sand at the bottom, so fast water carries sand farther." Is that an observation or an inference?',
        choices: ['An observation — it is only what was seen', 'An inference — it explains what was seen', 'A prediction — it is about the future', 'A control group — it is the group with no change'], answer: 1,
        why: 'Seeing the sand at the bottom is the observation. Saying fast water carried it farther is the explanation — an inference.' }
    ],
    tutorTopic: 'Mixed review: testable questions, variables, and inferences, using the water and sand tray'
  }
];
if (typeof module !== 'undefined') module.exports = { DAVID_NOS_DRILLS };
