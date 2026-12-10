/* David Towns — Morphology sets (word-parts work), grades 3-5 band.
   Staging only. Source of truth lives in
   ~/workspace/launch-pad-fix/gap-work/david-morphology-nos/ until the
   coordinator merges it into preview/index.html (see INTEGRATION.md).

   Gap closed: FAST ELA Reading Grade 5, largest category (35-50%,
   Reading Across Genres and Vocabulary) includes morphology; David's
   vocabulary work teaches meaning and use, not word-part analysis.

   Shape: 24 sessions, Tue + Thu, Jan 5 - Mar 25, 2027 (12 weeks),
   about 5 minutes inside the existing vocabulary routine. Each session
   teaches ONE word part, from a word in that week's 52-week vocabulary
   list (mm_weeks_35.js, weeks 9-20; Week 9 = Jan 4-8, 2027), with two
   quick items: (1) break a word into its parts, (2) use the part to
   guess the meaning of a new word. Four choices per item, matching the
   FAST four-option format. All items are original.

   Conventions: `part` is the word part as taught; `kind` is
   prefix | suffix | root. `weekWord` is the week's vocabulary word the
   part is taught from. `teach` is the one-paragraph teaching line shown
   on the card. `tutorTopic` feeds the tutor call (no answer key is
   ever sent to the tutor — stem plus choices only, same rule as the
   FAST tests).
*/
const DAVID_MORPHOLOGY_SETS = [
  {
    id: 'morph-01', date: '2027-01-05', weekday: 'Tue', contentWeek: 9,
    part: 'pro-', kind: 'prefix', meaning: 'forward, before',
    weekWord: 'producer',
    title: 'pro- means forward',
    teach: 'The word producer comes from pro- (forward) + duce (lead). A producer leads something forward — it makes something. When you see pro- at the start of a word, think forward.',
    examples: ['produce', 'progress', 'protect'],
    items: [
      { q: 'Break the word produce into its parts. Which part means forward?',
        choices: ['pro-', 'duce', '-duce', 'prod-'], answer: 0,
        why: 'Produce is pro- (forward) + duce (lead). The pro- part carries the forward meaning.' },
      { q: 'Progress means to move forward, step by step. Which part of progress tells you it is about moving forward?',
        choices: ['-gress', 'pro-', '-ss', 'prog-'], answer: 1,
        why: 'Pro- means forward, and -gress means step. Pro- + gress is a step forward.' }
    ],
    tutorTopic: 'The prefix pro- (forward) in producer and progress'
  },
  {
    id: 'morph-02', date: '2027-01-07', weekday: 'Thu', contentWeek: 9,
    part: '-er / -or', kind: 'suffix', meaning: 'one who does something',
    weekWord: 'consumer',
    title: '-er and -or mean one who does it',
    teach: 'Producer and consumer both end in a part that means one who does something: a producer is one who produces, a consumer is one who consumes. -er and -or do the same job — they turn an action into the person (or thing) that does it.',
    examples: ['teacher', 'inventor', 'farmer'],
    items: [
      { q: 'Break the word teacher into its parts. Which part means one who does it?',
        choices: ['-cher', 'teach', '-er', 'tea-'], answer: 2,
        why: 'Teacher is teach + -er. The -er part means one who teaches.' },
      { q: 'An inventor is one who invents new things. Which part of inventor means one who does it?',
        choices: ['in-', '-vent', 'invent', '-or'], answer: 3,
        why: 'Inventor is invent + -or. The -or part works just like -er: one who invents.' }
    ],
    tutorTopic: 'The suffixes -er and -or (one who does it) in consumer and inventor'
  },
  {
    id: 'morph-03', date: '2027-01-12', weekday: 'Tue', contentWeek: 10,
    part: 'con-', kind: 'prefix', meaning: 'together, with',
    weekWord: 'convert',
    title: 'con- means together',
    teach: 'Convert comes from con- (together) + vert (turn). To convert something is to turn it together into something new — like turning grapes into juice. When you see con- at the start of a word, think together or with.',
    examples: ['connect', 'construct', 'combine'],
    items: [
      { q: 'Break the word connect into its parts. Which part means together?',
        choices: ['conn-', 'nect', 'con-', '-nect'], answer: 2,
        why: 'Connect is con- (together) + nect (bind). To connect is to bind things together.' },
      { q: 'Construct means to build something. Which part of construct tells you the building happens together, piece by piece?',
        choices: ['cons-', '-truct', '-struct', 'con-'], answer: 3,
        why: 'Construct is con- (together) + struct (build). The con- part is the together piece.' }
    ],
    tutorTopic: 'The prefix con- (together) in convert and construct'
  },
  {
    id: 'morph-04', date: '2027-01-14', weekday: 'Thu', contentWeek: 10,
    part: '-ion / -tion', kind: 'suffix', meaning: 'the act or state of',
    weekWord: 'mission',
    title: '-ion and -tion mean the act of',
    teach: 'Mission comes from miss (send) + -ion (the act of). A mission is the act of sending someone to do a job. -ion and -tion turn an action into a thing: the act of doing it.',
    examples: ['action', 'celebration', 'invention'],
    items: [
      { q: 'Break the word action into its parts. Which part means the act of?',
        choices: ['act', '-ion', 'ac-', '-tion'], answer: 1,
        why: 'Action is act + -ion. The -ion part turns the action act into the thing: the act of doing it.' },
      { q: 'A celebration is a party for a special day. Which part of celebration means the act of?',
        choices: ['-tion', 'cele-', '-brat', 'celebrate'], answer: 0,
        why: 'Celebration is celebrate + -tion. The -tion part means the act of celebrating.' }
    ],
    tutorTopic: 'The suffixes -ion and -tion (the act of) in mission and celebration'
  },
  {
    id: 'morph-05', date: '2027-01-19', weekday: 'Tue', contentWeek: 11,
    part: '-ant / -ent', kind: 'suffix', meaning: 'one who',
    weekWord: 'merchant',
    title: '-ant and -ent mean one who',
    teach: 'A merchant is one who trades — merch (trade) + -ant (one who). -ant and -ent do the same job as -er: they turn an action into the person who does it.',
    examples: ['student', 'assistant', 'president'],
    items: [
      { q: 'Break the word student into its parts. Which part means one who?',
        choices: ['-ent', 'stud-', '-dent', 'study'], answer: 0,
        why: 'Student is study + -ent. The -ent part means one who studies.' },
      { q: 'An assistant is one who assists, or helps. Which part of assistant means one who?',
        choices: ['assist', '-ant', 'assis-', '-tant'], answer: 1,
        why: 'Assistant is assist + -ant. The -ant part means one who assists.' }
    ],
    tutorTopic: 'The suffixes -ant and -ent (one who) in merchant and student'
  },
  {
    id: 'morph-06', date: '2027-01-21', weekday: 'Thu', contentWeek: 11,
    part: 'trad-', kind: 'root', meaning: 'give, hand over',
    weekWord: 'trade',
    title: 'The root trad- means give',
    teach: 'Trade and tradition share the root trad-, which means give or hand over. A trade hands one thing over for another. A tradition is something handed down from one generation to the next.',
    examples: ['trade', 'tradition', 'traitor'],
    items: [
      { q: 'Break the word tradition into its parts. Which part means give or hand over?',
        choices: ['tra-', '-dition', 'trad-', '-ition'], answer: 2,
        why: 'Tradition is trad- (hand over) + -ition. A tradition is something handed over, or handed down, over time.' },
      { q: 'A traitor is one who hands over a secret or a friend to the enemy. Which part of traitor tells you about handing over?',
        choices: ['-tor', '-or', 'trai-', 'trad-'], answer: 3,
        why: 'Traitor is trad- (hand over) + -or (one who). The trad- part is the handing-over piece.' }
    ],
    tutorTopic: 'The root trad- (give, hand over) in trade and tradition'
  },
  {
    id: 'morph-07', date: '2027-01-26', weekday: 'Tue', contentWeek: 12,
    part: '-er', kind: 'suffix', meaning: 'one who does something',
    weekWord: 'settler',
    title: '-er again: watch the spelling',
    teach: 'A settler is one who settles — settle + -er. Remember the spelling rule: when a word ends in a short vowel plus one consonant, double the consonant before -er. Settle ends in -le, so it becomes settler with a double t.',
    examples: ['builder', 'farmer', 'runner'],
    items: [
      { q: 'Break the word builder into its parts. Which part means one who does it?',
        choices: ['-der', 'build', '-er', 'buil-'], answer: 2,
        why: 'Builder is build + -er. The -er part means one who builds.' },
      { q: 'A farmer is one who farms the land. Which part of farmer means one who does it?',
        choices: ['far-', '-mer', 'farm', '-er'], answer: 3,
        why: 'Farmer is farm + -er. The -er part means one who farms.' }
    ],
    tutorTopic: 'The suffix -er (one who does it) in settler and builder'
  },
  {
    id: 'morph-08', date: '2027-01-28', weekday: 'Thu', contentWeek: 12,
    part: '-ing', kind: 'suffix', meaning: 'happening now; the act of',
    weekWord: 'starving time',
    title: '-ing means happening now',
    teach: 'This week’s word is starving time — a time when people went without enough food. Starving comes from starve + -ing: it means going without food right now. -ing turns an action into something happening now, or the act of doing it.',
    examples: ['reading', 'swimming', 'building'],
    items: [
      { q: 'Break the word reading into its parts. Which part means happening now?',
        choices: ['read', '-ing', 'rea-', '-ding'], answer: 1,
        why: 'Reading is read + -ing. The -ing part means the reading is happening now.' },
      { q: 'Swimming is the act of moving through water. Which part of swimming means the act of?',
        choices: ['-ing', 'swi-', '-mming', 'swim'], answer: 0,
        why: 'Swimming is swim + -ing. The -ing part turns the action swim into the act of swimming.' }
    ],
    tutorTopic: 'The suffix -ing (happening now) in starving and reading'
  },
  {
    id: 'morph-09', date: '2027-02-02', weekday: 'Tue', contentWeek: 13,
    part: 'ad-', kind: 'prefix', meaning: 'to, toward',
    weekWord: 'adapt',
    title: 'ad- means toward',
    teach: 'Adapt comes from ad- (toward) + apt (fit). To adapt is to fit yourself toward a new situation — like an animal adapting to a cold winter. When you see ad- at the start of a word, think toward.',
    examples: ['admit', 'advance', 'advertise'],
    items: [
      { q: 'Break the word admit into its parts. Which part means toward?',
        choices: ['ad-', '-mit', 'adm-', 'mit'], answer: 0,
        why: 'Admit is ad- (toward) + mit (send). To admit someone is to send them toward the inside — to let them in.' },
      { q: 'Advance means to move forward. Which part of advance tells you about moving toward something?',
        choices: ['-vance', 'ad-', 'adv-', '-ance'], answer: 1,
        why: 'Advance is ad- (toward) + vance (go). The ad- part is the toward piece.' }
    ],
    tutorTopic: 'The prefix ad- (toward) in adapt and advance'
  },
  {
    id: 'morph-10', date: '2027-02-04', weekday: 'Thu', contentWeek: 13,
    part: 'per-', kind: 'prefix', meaning: 'through, thoroughly',
    weekWord: 'persevere',
    title: 'per- means through',
    teach: 'Persevere comes from per- (through) + severe (serious, hard). To persevere is to keep going through something hard until the end. When you see per- at the start of a word, think through or completely.',
    examples: ['perfect', 'persist', 'perform'],
    items: [
      { q: 'Break the word perfect into its parts. Which part means through or completely?',
        choices: ['perf-', 'fect', 'per-', '-fect'], answer: 2,
        why: 'Perfect is per- (through) + fect (make). Something perfect is made all the way through — complete.' },
      { q: 'Persist means to keep going and not give up. Which part of persist tells you about going through?',
        choices: ['pers-', '-ist', '-sist', 'per-'], answer: 3,
        why: 'Persist is per- (through) + sist (stand). To persist is to stand through something hard.' }
    ],
    tutorTopic: 'The prefix per- (through) in persevere and persist'
  },
  {
    id: 'morph-11', date: '2027-02-09', weekday: 'Tue', contentWeek: 14,
    part: '-ment', kind: 'suffix', meaning: 'the act or result of',
    weekWord: 'settlement',
    title: '-ment means the act or result of',
    teach: 'A settlement is the result of settling in a place — settle + -ment. -ment turns an action into the thing that comes from it: the act of doing it, or the result.',
    examples: ['movement', 'enjoyment', 'agreement'],
    items: [
      { q: 'Break the word movement into its parts. Which part means the act or result of?',
        choices: ['-ement', 'move', '-ment', 'mov-'], answer: 2,
        why: 'Movement is move + -ment. The -ment part means the act or result of moving.' },
      { q: 'Enjoyment is the good feeling that comes from enjoying something. Which part of enjoyment means the result of?',
        choices: ['enjo-', '-yment', 'enjoy', '-ment'], answer: 3,
        why: 'Enjoyment is enjoy + -ment. The -ment part means the result of enjoying.' }
    ],
    tutorTopic: 'The suffix -ment (the act or result of) in settlement and movement'
  },
  {
    id: 'morph-12', date: '2027-02-11', weekday: 'Thu', contentWeek: 14,
    part: 'dis-', kind: 'prefix', meaning: 'not, the opposite of',
    weekWord: 'disguise',
    title: 'dis- means not or opposite',
    teach: 'A disguise hides what something really looks like — dis- (not) + guise (appearance). To disguise is to make the appearance not the real one. When you see dis- at the start of a word, think not or the opposite.',
    examples: ['disagree', 'dishonest', 'disappear'],
    items: [
      { q: 'Break the word disagree into its parts. Which part means not or the opposite?',
        choices: ['agree', 'dis-', '-agree', 'disa-'], answer: 1,
        why: 'Disagree is dis- (not) + agree. To disagree is to not agree.' },
      { q: 'Dishonest means not honest. Which part of dishonest tells you it means not?',
        choices: ['dis-', 'dish-', '-nest', 'honest'], answer: 0,
        why: 'Dishonest is dis- (not) + honest. The dis- part flips honest to its opposite.' }
    ],
    tutorTopic: 'The prefix dis- (not, opposite) in disguise and dishonest'
  },
  {
    id: 'morph-13', date: '2027-02-16', weekday: 'Tue', contentWeek: 15,
    part: 'jour', kind: 'root', meaning: 'day',
    weekWord: 'journey',
    title: 'The root jour means day',
    teach: 'Journey comes from jour (day) — long ago, a journey was how far you could travel in one day. Journal comes from the same root: a daily record. When you see jour in a word, think day.',
    examples: ['journey', 'journal', 'adjourn'],
    items: [
      { q: 'Break the word journal into its parts. Which part means day?',
        choices: ['jour', '-nal', 'journ-', '-al'], answer: 0,
        why: 'Journal is jour (day) + -nal. A journal is a record kept day by day.' },
      { q: 'A journey is a trip. What does the jour part of journey tell you about the word?',
        choices: ['It is about water', 'It is about a day of travel', 'It is about a group', 'It is about speed'], answer: 1,
        why: 'Jour means day. A journey was first a day of travel — how far you could go in one day.' }
    ],
    tutorTopic: 'The root jour (day) in journey and journal'
  },
  {
    id: 'morph-14', date: '2027-02-18', weekday: 'Thu', contentWeek: 15,
    part: '-man', kind: 'suffix', meaning: 'a person who',
    weekWord: 'journeyman',
    title: '-man means a person who',
    teach: 'A journeyman is a person who has finished training in a craft and works for pay by the day — journey + man. The -man part means a person who does the job. You saw it in craftsman too: a person who works at a craft.',
    examples: ['craftsman', 'fireman', 'fisherman'],
    items: [
      { q: 'Break the word craftsman into its parts. Which part means a person who?',
        choices: ['-sman', 'craft', '-man', 'crafts-'], answer: 2,
        why: 'Craftsman is craft + -man. The -man part means a person who works at the craft.' },
      { q: 'A fireman is a person who fights fires. Which part of fireman means a person who?',
        choices: ['fir-', '-eman', 'fire', '-man'], answer: 3,
        why: 'Fireman is fire + -man. The -man part means a person who works with fire.' }
    ],
    tutorTopic: 'The suffix -man (a person who) in journeyman and craftsman'
  },
  {
    id: 'morph-15', date: '2027-02-23', weekday: 'Tue', contentWeek: 16,
    part: '-ance / -ence', kind: 'suffix', meaning: 'the state of',
    weekWord: 'alliance',
    title: '-ance and -ence mean the state of',
    teach: 'An alliance is the state of being allies — ally + -ance. -ance and -ence turn a word into the state of being that way: the condition it describes.',
    examples: ['importance', 'patience', 'silence'],
    items: [
      { q: 'Break the word importance into its parts. Which part means the state of?',
        choices: ['-tance', 'important', '-ance', 'import-'], answer: 2,
        why: 'Importance is important + -ance. The -ance part means the state of being important.' },
      { q: 'Patience is the state of being patient. Which part of patience means the state of?',
        choices: ['pati-', '-ience', 'patient', '-ence'], answer: 3,
        why: 'Patience is patient + -ence. The -ence part means the state of being patient.' }
    ],
    tutorTopic: 'The suffixes -ance and -ence (the state of) in alliance and patience'
  },
  {
    id: 'morph-16', date: '2027-02-25', weekday: 'Thu', contentWeek: 16,
    part: '-ier / -eer', kind: 'suffix', meaning: 'one who; a place for',
    weekWord: 'frontier',
    title: '-ier and -eer mean one who',
    teach: 'A frontier is the far edge of settled land — front + -ier. The -ier part marks a place, or the person connected to it. An engineer is one who works with engines; a pioneer is one who goes first.',
    examples: ['pioneer', 'engineer', 'cashier'],
    items: [
      { q: 'Break the word pioneer into its parts. Which part means one who?',
        choices: ['pion-', '-eer', 'pio-', '-neer'], answer: 1,
        why: 'Pioneer is pion + -eer. The -eer part means one who goes first, ahead of the rest.' },
      { q: 'An engineer is one who designs and builds engines and machines. Which part of engineer means one who?',
        choices: ['-eer', 'engin-', '-neer', 'engine'], answer: 0,
        why: 'Engineer is engine + -eer. The -eer part means one who works with engines.' }
    ],
    tutorTopic: 'The suffixes -ier and -eer (one who) in frontier and pioneer'
  },
  {
    id: 'morph-17', date: '2027-03-02', weekday: 'Tue', contentWeek: 17,
    part: 're-', kind: 'prefix', meaning: 'again, back',
    weekWord: 'repeal',
    title: 're- means again or back',
    teach: 'To repeal a law is to call it back — re- (back) + peal (call out). Re- at the start of a word means again or back: do it again, or bring it back.',
    examples: ['replay', 'return', 'rebuild'],
    items: [
      { q: 'Break the word replay into its parts. Which part means again?',
        choices: ['re-', '-play', 'rep-', 'play'], answer: 0,
        why: 'Replay is re- (again) + play. To replay is to play again.' },
      { q: 'Return means to turn back and come again. Which part of return tells you about going back?',
        choices: ['-turn', 're-', 'ret-', '-urn'], answer: 1,
        why: 'Return is re- (back) + turn. The re- part is the back piece.' }
    ],
    tutorTopic: 'The prefix re- (again, back) in repeal and return'
  },
  {
    id: 'morph-18', date: '2027-03-04', weekday: 'Thu', contentWeek: 17,
    part: '-dom', kind: 'suffix', meaning: 'the state of; the land of',
    weekWord: 'freedom',
    title: '-dom means the state of',
    teach: 'Freedom is the state of being free — free + -dom. -dom turns a word into a state or a place: a kingdom is the land of a king, wisdom is the state of being wise.',
    examples: ['kingdom', 'wisdom', 'boredom'],
    items: [
      { q: 'Break the word kingdom into its parts. Which part means the land of?',
        choices: ['-om', 'king', '-dom', 'kingd-'], answer: 2,
        why: 'Kingdom is king + -dom. The -dom part means the land of the king.' },
      { q: 'Wisdom is the state of being wise. Which part of wisdom means the state of?',
        choices: ['wis-', '-om', 'wise', '-dom'], answer: 3,
        why: 'Wisdom is wise + -dom. The -dom part means the state of being wise.' }
    ],
    tutorTopic: 'The suffix -dom (the state of) in freedom and wisdom'
  },
  {
    id: 'morph-19', date: '2027-03-09', weekday: 'Tue', contentWeek: 18,
    part: 're-', kind: 'prefix', meaning: 'again, back',
    weekWord: 'rebel',
    title: 're- again: fight back',
    teach: 'You met re- last week in repeal. A rebel fights back — re- (back) + bel (war). Rebels fight back against a ruler they will not obey. Same part, new word: re- still means back or again.',
    examples: ['rebel', 'rebuild', 'recall'],
    items: [
      { q: 'Break the word rebuild into its parts. Which part means again?',
        choices: ['reb-', 'build', 're-', '-build'], answer: 2,
        why: 'Rebuild is re- (again) + build. To rebuild is to build again.' },
      { q: 'Recall means to call something back to mind. Which part of recall tells you about calling back?',
        choices: ['rec-', '-all', '-call', 're-'], answer: 3,
        why: 'Recall is re- (back) + call. The re- part is the back piece.' }
    ],
    tutorTopic: 'The prefix re- (again, back) in rebel and recall — second pass'
  },
  {
    id: 'morph-20', date: '2027-03-11', weekday: 'Thu', contentWeek: 18,
    part: '-ance / -ence', kind: 'suffix', meaning: 'the state of',
    weekWord: 'defiance',
    title: '-ance again: the state of defying',
    teach: 'You met -ance in alliance. Defiance is the state of defying — de- + fy + -ance. Someone who shows defiance is standing in open opposition. Same ending, new word: -ance still means the state of.',
    examples: ['resistance', 'silence', 'defiance'],
    items: [
      { q: 'Break the word resistance into its parts. Which part means the state of?',
        choices: ['resist', '-ance', 'resis-', '-tance'], answer: 1,
        why: 'Resistance is resist + -ance. The -ance part means the state of resisting.' },
      { q: 'Silence is the state of being silent. Which part of silence means the state of?',
        choices: ['-ence', 'sil-', '-lence', 'silent'], answer: 0,
        why: 'Silence is silent + -ence. The -ence part means the state of being silent.' }
    ],
    tutorTopic: 'The suffixes -ance and -ence (the state of) in defiance and resistance — second pass'
  },
  {
    id: 'morph-21', date: '2027-03-16', weekday: 'Tue', contentWeek: 19,
    part: 'in- / im-', kind: 'prefix', meaning: 'not',
    weekWord: 'independence',
    title: 'in- means not',
    teach: 'Independence is not depending on others — in- (not) + dependence. The colonists wanted independence: not being ruled by Britain. When in- or im- starts a word, it often means not. (Careful: in- has a second job, into — that comes next week.)',
    examples: ['incorrect', 'impossible', 'incomplete'],
    items: [
      { q: 'Break the word incorrect into its parts. Which part means not?',
        choices: ['in-', '-correct', 'inc-', 'correct'], answer: 0,
        why: 'Incorrect is in- (not) + correct. To be incorrect is to be not correct.' },
      { q: 'Impossible means not possible. Which part of impossible tells you it means not?',
        choices: ['possible', 'im-', 'imp-', '-sible'], answer: 1,
        why: 'Impossible is im- (not) + possible. Im- is the form in- takes before p — it still means not.' }
    ],
    tutorTopic: 'The prefixes in- and im- (not) in independence and impossible'
  },
  {
    id: 'morph-22', date: '2027-03-18', weekday: 'Thu', contentWeek: 19,
    part: '-ity', kind: 'suffix', meaning: 'the state or quality of',
    weekWord: 'equality',
    title: '-ity means the state of',
    teach: 'Equality is the state of being equal — equal + -ity. The Declaration says all people are created equal, and equality is the state where everyone counts the same. -ity turns a describing word into the state it describes.',
    examples: ['activity', 'curiosity', 'honesty'],
    items: [
      { q: 'Break the word activity into its parts. Which part means the state of?',
        choices: ['-ivity', 'active', '-ity', 'act-'], answer: 2,
        why: 'Activity is active + -ity. The -ity part means the state of being active.' },
      { q: 'Curiosity is the quality of being curious. Which part of curiosity means the quality of?',
        choices: ['curi-', '-osity', 'curious', '-ity'], answer: 3,
        why: 'Curiosity is curious + -ity. The -ity part means the quality of being curious.' }
    ],
    tutorTopic: 'The suffix -ity (the state of) in equality and curiosity'
  },
  {
    id: 'morph-23', date: '2027-03-23', weekday: 'Tue', contentWeek: 20,
    part: 're-', kind: 'prefix', meaning: 'again, back',
    weekWord: 'retreat',
    title: 're- once more: draw back',
    teach: 'A retreat is a drawing back — re- (back) + treat (pull). In the war, an army retreats when it pulls back from the fight. This is your third meeting with re-: again or back, every time.',
    examples: ['retreat', 'review', 'return'],
    items: [
      { q: 'Break the word retreat into its parts. Which part means back?',
        choices: ['ret-', 'treat', 're-', '-treat'], answer: 2,
        why: 'Retreat is re- (back) + treat (pull). To retreat is to pull back.' },
      { q: 'Review means to look at something again. Which part of review tells you about doing it again?',
        choices: ['rev-', '-iew', '-view', 're-'], answer: 3,
        why: 'Review is re- (again) + view. The re- part is the again piece.' }
    ],
    tutorTopic: 'The prefix re- (again, back) in retreat and review — third pass'
  },
  {
    id: 'morph-24', date: '2027-03-25', weekday: 'Thu', contentWeek: 20,
    part: 'in-', kind: 'prefix', meaning: 'into, in',
    weekWord: 'inhale',
    title: 'in- has a second job: into',
    teach: 'Inhale means to breathe in — in- (into) + hale (breathe). Careful: last week in- meant not, as in independence. The same letters do two jobs. How do you tell? Try both meanings: inhale as not-breathe makes no sense, but breathe-into does. Meaning decides.',
    examples: ['inhale', 'inject', 'income'],
    items: [
      { q: 'Break the word inject into its parts. Which part means into?',
        choices: ['ject', 'in-', '-ject', 'inj-'], answer: 1,
        why: 'Inject is in- (into) + ject (throw). To inject is to throw something into the body.' },
      { q: 'Income is the money that comes in. Which part of income tells you about coming in?',
        choices: ['in-', 'inc-', 'come', '-come'], answer: 0,
        why: 'Income is in- (in) + come. The in- part means in — money that comes in.' }
    ],
    tutorTopic: 'The prefix in- (into) in inhale and inject — in- has two meanings'
  }
];
if (typeof module !== 'undefined') module.exports = { DAVID_MORPHOLOGY_SETS };
