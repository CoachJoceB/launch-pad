/* ===== DILLON CIVICS PICKUP  -  DATA =====
   Dillon Towns, 8th grade (student id 's2', band '68'), THS Academy
   (home education / PEP), Pensacola, FL. STAGING ONLY. Do NOT edit
   preview/index.html directly; see INTEGRATION.md in this folder.

   WHAT THIS IS: a pickup / continuation, NOT a first introduction.
   Jocelyn confirmed Dec 10, 2026 that Dillon HAD some civics in 7th
   grade and it needs to be picked up again. The open question in
   civics-finding.md ("did he take civics last year?") is CLOSED by her
   answer: prior exposure, refresh and extend. The six launch pad civics
   weeks (mm52 Weeks 46-51, Sep 20-Oct 29, 2027, fall of 9th grade) are
   UNCHANGED. This pickup runs ahead of them so he is not going the
   whole school year without civics.

   SCHEDULE: one session per week, Thursdays, Jan 7 - May 20, 2027
   (20 sessions, about 25 minutes each). Thu May 27, 2027 is an
   unscheduled spare Thursday (make-up slot, no session dated to it).
   Thursday was picked because the sibling timed-reading workstream
   runs Wednesdays (Jan 6 - Mar 24) and Friday is test day; Denison
   math runs daily and grammar lives inside Mon-Thu worksheets, so
   Thursday collides with neither. See INTEGRATION.md for the
   displacement flags (B.E.S.T. Writing window Apr 1 and Apr 8;
   FAST PM3 May 6, 13, 20).

   STRUCTURE: three cycles through the six mm52 civics topics
   (forms/purposes of government; Constitution and amendments; three
   branches and checks; rights and responsibilities; lawmaking;
   elections and the Electoral College), then two review sessions.
     Cycle 1 Refresh (1-6, Jan 7 - Feb 11): the six topics, refreshed.
     Cycle 2 Extend (7-12, Feb 18 - Mar 25): same six topics, deeper,
       with founding documents and Florida government.
     Cycle 3 Bridge (13-18, Apr 1 - May 6): toward the high-school
       U.S. Government bar (federalism, supremacy, landmark cases).
     Review (19-20, May 13 - May 20): mixed review and what comes next.

   EACH SESSION: a short refresher reading (original summary text),
   one founding-document excerpt (public domain, quoted verbatim) with
   a document-study question, TWO released multiple-choice items
   (official stems, choices, and keys; never invented), one short
   written response (self-marked against a model outline), two
   vocabulary words, and one tutor-guided discussion prompt. Tutor is
   available in every session (engine: subject 'civics').

   ITEM POOL  -  released items only, transcribed from the FCLE prep
   workstream's verified data (fcle_data.js, Dec 10, 2026), which read
   the keys from the official documents:
     - FLDOE FCLE Sample Items (Apr 6, 2022): 16 of the 40 used here.
     - Civics EOC, Spring 2024 Released Test Items (FLDOE / flfast.org):
       24 of the 44 usable items used here. Excluded from the pool by
       the FCLE workstream (figures that cannot be rendered from text):
       EOC 1, 26, 32, 39. Items whose stimulus is a diagram/chart are
       included only where the stimulus renders as a text list; the
       `note` field says so (eoc-13, eoc-14, eoc-28, eoc-41).
     - The `why` one-liners are original short explanations of the
       official key, written for this file.
     - `pct` (EOC only) is the share of Florida students who answered
       correctly in Spring 2024, from the official support document,
       where the FCLE workstream recorded one.
   Daniel's FCLE prep uses the same 84-item pool; Dillon is a different
   student, so reuse is not a collision, and no item is used twice
   inside THIS file (40 unique ids, checked by validate script).
   Domain split of the 40: d1 Democracy 18, d2 Constitution 13,
   d3 Founding Documents 4, d4 Landmark Cases 5. Founding Documents is
   light in multiple choice because the pool is short there; the
   document-study excerpt in every session carries that domain instead.
   INVENTED TEST QUESTIONS: 0. Where the official pool runs out, the
   session uses document study, written response, and tutor discussion.

   SOURCES:
   - FLDOE FCLE Sample Items (Apr 6, 2022):
     https://www.fldoe.org/core/fileparse.php/5663/urlt/FCLESampleItem.pdf
   - Civics EOC Assessment, Spring 2024 Released Test Items + 2024 Test
     Release Support Document (flfast.org).
   - Founding documents quoted verbatim (public domain): Declaration of
     Independence (1776); U.S. Constitution (Preamble; Art. I Sec. 7-8;
     Art. II Sec. 1; Art. VI; Amendments 1, 4, 6, 10, 14, 19);
     Federalist No. 10 and No. 51 (1787-1788); Marbury v. Madison (1803);
     Gettysburg Address (1863).
   - civics-finding.md (domain map + date math, reused not redone);
     fcle-route-options.md (high-school bar: U.S. Government course +
     FCLE; Daniel's route is SEU POLS 2413, Summer 2027).

   No em dashes anywhere in this file (house rule).
*/

var DILLON_CIVICS_PICKUP = [
{
  id: 'dcv-01', n: 1, date: '2027-01-07', cycle: 'Refresh',
  title: 'What government is for',
  topic: 'Forms and purposes of government',
  minutes: 25,
  reading: [
    'A government is the set of people and rules that run a community, a state, or a country. Governments exist for a few clear purposes: to keep order, to protect people and their property, to settle disagreements peacefully, and to provide services no one person can provide alone, such as roads, courts, and defense. When a government does these jobs well, people can live, work, and raise families in safety.',
    'Governments take many forms. In a monarchy, a king or queen rules, often by birth. In a dictatorship, one person or a small group holds all the power. In an oligarchy, a small group of wealthy or powerful people rules. In a democracy, the people rule directly or through representatives they elect. The United States is a constitutional republic: the people elect representatives, and a written Constitution limits what the government may do. That last part matters. Power in America comes from the people, and it is limited by law.'
  ],
  doc: {
    title: 'Declaration of Independence (1776)',
    source: 'Declaration of Independence, second paragraph',
    text: 'Governments are instituted among Men, deriving their just powers from the consent of the governed.',
    question: 'In your own words, what does "consent of the governed" mean?'
  },
  items: [
    { id:'fcle-10', src:'fcle', domain:'d1',
      q:'Which form of government is based on popular sovereignty?',
      choices:['communism','dictatorship','monarchy','republic'], answer:3,
      why:'Popular sovereignty is power from the people; a republic is government by the people through representatives.' },
    { id:'eoc-29', src:'eoc', domain:'d1',
      q:'The excerpt below is from President Abraham Lincoln\u2019s Gettysburg Address. "\u2026 government of the people by the people for the people \u2026" Which form of government does this excerpt describe?',
      choices:['autocratic','communist','oligarchy','republic'], answer:3,
      why:'Lincoln\u2019s words describe a republic: government of, by, and for the people.' }
  ],
  write: {
    prompt:'In two to four sentences, explain why the Declaration says governments get their power from the consent of the governed. Give one example of consent in action today.',
    model:'A government rules people, so its authority is legitimate only if the people agree to it. That agreement is consent. Voting is the clearest example: citizens choose their leaders, and leaders who lose an election step down.'
  },
  vocab: [
    { w:'republic', d:'a government in which citizens elect representatives to make laws' },
    { w:'consent', d:'agreement to be governed' }
  ],
  discuss:'Ask the tutor: what is the difference between a democracy and a republic, and why does it matter?'
},
{
  id: 'dcv-02', n: 2, date: '2027-01-14', cycle: 'Refresh',
  title: 'The Constitution: what it is and why',
  topic: 'The U.S. Constitution and amendments',
  minutes: 25,
  reading: [
    'After independence, the first American government ran under the Articles of Confederation. It was weak on purpose: the states kept most power, Congress could not tax, and it could not enforce its own laws. Within a few years the problems were obvious, so delegates met in Philadelphia in the summer of 1787 and wrote a new plan, the United States Constitution.',
    'The Constitution is the supreme law of the land. It sets up the government, divides its powers, and protects the rights of the people. It opens with the Preamble, which states its purposes in one sentence: to form a more perfect Union, establish justice, insure domestic tranquility, provide for the common defense, promote the general welfare, and secure the blessings of liberty. The states ratified it, and it took effect in 1789. It has lasted because it can be amended when the country changes its mind.'
  ],
  doc: {
    title: 'Preamble to the U.S. Constitution (1787)',
    source: 'U.S. Constitution, Preamble (full text)',
    text: 'We the People of the United States, in Order to form a more perfect Union, establish Justice, insure domestic Tranquility, provide for the common defence, promote the general Welfare, and secure the Blessings of Liberty to ourselves and our Posterity, do ordain and establish this Constitution for the United States of America.',
    question:'Which purpose in the Preamble matters most to you, and why? Answer in one or two sentences.'
  },
  items: [
    { id:'fcle-05', src:'fcle', domain:'d1',
      q:'What is the principal function of a written constitution?',
      choices:['resolving disagreements between competing parties','confirming resistance to civil disobedience','declaring the independence of a state','outlining the structure and powers of a government'], answer:3,
      why:'A written constitution lays out how the government is structured and what powers it has.' },
    { id:'fcle-11', src:'fcle', domain:'d2',
      q:'Use the provided Preamble to the United States Constitution to answer the question. \u201cWe the People of the United States, in Order to form a more perfect Union, establish Justice, insure domestic Tranquility, provide for the common defence, promote the general Welfare, and secure the Blessings of Liberty to ourselves and our Posterity, do ordain and establish this Constitution for the United States of America.\u201d Which of the following statements best describes the Preamble of the U.S. Constitution?',
      choices:['Governments are accountable to the citizens over whom they rule.','States will ensure that all citizens are granted certain freedoms.','People allow representatives to speak on behalf of all citizens.','Courts will elect officials to represent the people and ensure liberty.'], answer:0,
      why:'The Preamble opens "We the People" and states the purposes of a government ordained by citizens.' }
  ],
  write: {
    prompt:'Pick one purpose from the Preamble and explain it in your own words. Then give one example of the government doing it.',
    model:'Example: "provide for the common defence" means the government protects the country from attack. The military and the Coast Guard are examples.'
  },
  vocab: [
    { w:'preamble', d:'the introduction to the Constitution, stating its purposes' },
    { w:'ratify', d:'to formally approve, as the states approved the Constitution' }
  ],
  discuss:'Ask the tutor: why did the founders write the Preamble first, and what does "a more perfect Union" mean?'
},
{
  id: 'dcv-03', n: 3, date: '2027-01-21', cycle: 'Refresh',
  title: 'Three branches',
  topic: 'Three branches and checks and balances',
  minutes: 25,
  reading: [
    'The Constitution divides the federal government into three branches. Congress, the legislative branch, makes the laws. The president, the executive branch, carries out the laws. The courts, the judicial branch, interpret the laws and decide whether they follow the Constitution. This division is called the separation of powers: no one person or group holds all three jobs.',
    'The branches also check each other. The president can veto a bill Congress passes, but Congress can override the veto with a two-thirds vote in each house. The Senate must confirm the president\u2019s choices for judges and top officials. The courts can strike down a law that violates the Constitution, a power called judicial review. The point of all of this is simple: no branch is allowed to become too powerful.'
  ],
  doc: {
    title: 'Federalist No. 51 (1788)',
    source: 'Federalist No. 51, James Madison',
    text: 'Ambition must be made to counteract ambition.',
    question:'What does Madison mean when he says ambition must counteract ambition? Give one example.'
  },
  items: [
    { id:'eoc-04', src:'eoc', domain:'d1', pct:81,
      q:'Which statement describes separation of powers?',
      choices:['Civil servants are not subject to political pressure.','Presidential power is not subject to congressional oversight.','Civilian authorities have control over the branches of the military.','Political authority is divided among the branches of the government.'], answer:3,
      why:'Separation of powers means political authority is divided among the branches.' },
    { id:'eoc-07', src:'eoc', domain:'d1', pct:75,
      q:'Which statement describes the intent of checks and balances?',
      choices:['The government receives revenue from the people.','The government receives authority from the people.','No branch of government can become too powerful.','No branch of government can apply concurrent powers.'], answer:2,
      why:'Checks and balances exist so no branch can become too powerful.' }
  ],
  write: {
    prompt:'Pick one check between the branches and explain how it stops one branch from becoming too powerful. Two to three sentences.',
    model:'Example: the president can veto a bill, but Congress can override the veto with two-thirds of each house. So the president can slow Congress down, but cannot block a law that most of Congress strongly supports.'
  },
  vocab: [
    { w:'veto', d:'the president\u2019s power to reject a bill' },
    { w:'override', d:'Congress passing a bill again with two-thirds of each house after a veto' }
  ],
  discuss:'Ask the tutor: give me a real example of one branch checking another in the last few years.'
},
{
  id: 'dcv-04', n: 4, date: '2027-01-28', cycle: 'Refresh',
  title: 'Rights and responsibilities',
  topic: 'Rights and responsibilities of citizens',
  minutes: 25,
  reading: [
    'The first ten amendments to the Constitution are called the Bill of Rights. They protect freedoms such as speech, religion, assembly, and the press, and they protect people accused of crimes: a fair trial, a lawyer, and freedom from unreasonable searches. Later amendments extended rights further. The 13th Amendment ended slavery, the 15th said the right to vote could not be denied because of race, the 19th gave women the vote, and the 26th lowered the voting age to 18.',
    'Rights come with responsibilities. Citizens are expected to obey the law, pay taxes, serve on a jury when called, and vote in elections. Voting is both a right and a responsibility: it is how citizens choose their leaders and hold them accountable. A republic only works when its citizens take part.'
  ],
  doc: {
    title: 'First Amendment (1791)',
    source: 'U.S. Constitution, Amendment I (full text)',
    text: 'Congress shall make no law respecting an establishment of religion, or prohibiting the free exercise thereof; or abridging the freedom of speech, or of the press; or the right of the people peaceably to assemble, and to petition the Government for a redress of grievances.',
    question:'List the five freedoms in the First Amendment. Which one do you use most often?'
  },
  items: [
    { id:'fcle-14', src:'fcle', domain:'d2',
      q:'In the United States, which of the following is permitted to citizens by the right of freedom of assembly?',
      choices:['the right to demonstrate','the right to riot','the right to immigrate','the right to work'], answer:0,
      why:'Freedom of assembly protects peaceful demonstration.' },
    { id:'eoc-38', src:'eoc', domain:'d2',
      q:'How was the demand for women\u2019s suffrage settled?',
      choices:['A petition was addressed to the U.S. Supreme Court.','An amendment was added to the U.S. Constitution.','The U.S. President issued an executive order.','The U.S. Congress passed a law.'], answer:1,
      why:'Women\u2019s suffrage was settled by an amendment: the Nineteenth, in 1920.' }
  ],
  write: {
    prompt:'Name one right from the Bill of Rights and the responsibility that goes with it. Two to three sentences.',
    model:'Example: freedom of speech is a right, and the responsibility is to use it honestly and to let others speak too. A right that only one side may use is not a right at all.'
  },
  vocab: [
    { w:'suffrage', d:'the right to vote' },
    { w:'due process', d:'fair legal procedures the government must follow before punishing a person' }
  ],
  discuss:'Ask the tutor: what is the difference between a right and a responsibility?'
},
{
  id: 'dcv-05', n: 5, date: '2027-02-04', cycle: 'Refresh',
  title: 'How laws are made',
  topic: 'How laws are made',
  minutes: 25,
  reading: [
    'Most federal laws start as an idea, often from a citizen, a business, or an interest group, and become a bill introduced by a member of Congress. The bill goes to a committee, where it is studied, debated, and changed. If the committee approves it, the full House or Senate votes on it. The other chamber must pass it too, and both versions must match.',
    'Then the bill goes to the president, who can sign it into law or veto it. If the president vetoes it, Congress can still make it law by voting again with a two-thirds majority in each house. Citizens can take part at every step: writing to a representative, signing a petition, attending a public meeting, or joining a group that speaks for their cause.'
  ],
  doc: {
    title: 'U.S. Constitution, Article I, Section 7 (1787)',
    source: 'U.S. Constitution, Article I, Section 7, Clause 2 (excerpt)',
    text: 'Every Bill which shall have passed the House of Representatives and the Senate, shall, before it become a Law, be presented to the President of the United States; if he approve he shall sign it, but if not he shall return it, with his Objections to that House in which it shall have originated.',
    question:'According to this passage, what are the president\u2019s two choices when a bill reaches his desk?'
  },
  items: [
    { id:'eoc-13', src:'eoc', domain:'d1', pct:49,
      note:'Diagram activities rendered as a text list.',
      q:'The diagram below shows some activities in the political process: donate money to election campaigns; meet with members of Congress. Which title completes the diagram?',
      choices:['Ways that Corporations Influence Consumers','Ways that Citizens Support Personal Businesses','Ways that Interest Groups Influence Lawmakers','Ways that Public Officials Support Government Reforms'], answer:2,
      why:'Donating to campaigns and meeting with members of Congress are ways interest groups influence lawmakers.' },
    { id:'eoc-35', src:'eoc', domain:'d1',
      q:'The scenario below describes a local problem. (1) A storm destroys the bleachers at the local high school\u2019s football field. (2) The school board announces that it does not have the funds to replace the bleachers. (3) Student leaders announce their desire to have the bleachers replaced. (4) ? (5) Students attend a town council meeting to discuss the replacement of the bleachers. (6) The town council votes to fund replacement of the bleachers. Which course of action should replace the question mark?',
      choices:['Students call on athletes to boycott practices.','Students collect signatures on a petition.','Students organize a boycott of classes.','Students disrupt a public meeting.'], answer:1,
      why:'A petition is a peaceable way for students to ask the town council to act.' }
  ],
  write: {
    prompt:'Choose a law you would like to see, for example a rule about your town\u2019s parks. Write the four steps it would take through Congress, in order.',
    model:'1. A member of Congress introduces it as a bill. 2. A committee studies it and votes. 3. Both the House and the Senate pass the same version. 4. The president signs it, or Congress overrides a veto.'
  },
  vocab: [
    { w:'bill', d:'a proposed law introduced in Congress' },
    { w:'committee', d:'a small group in Congress that studies a bill before the full chamber votes' }
  ],
  discuss:'Ask the tutor: what happens to a bill if the president does nothing for ten days while Congress is in session?'
},
{
  id: 'dcv-06', n: 6, date: '2027-02-11', cycle: 'Refresh',
  title: 'Voting and elections',
  topic: 'Voting and elections',
  minutes: 25,
  reading: [
    'Voting is how Americans choose their leaders. Citizens register to vote, then vote in primary elections, which choose each party\u2019s candidates, and in general elections, which choose who takes office. Most elections use a simple rule: the candidate with the most votes wins. Voting for president works differently, through the Electoral College, which you will study in March.',
    'The right to vote has grown over time. The 15th Amendment (1870) said the vote could not be denied because of race. The 19th Amendment (1920) gave women the vote. The 26th Amendment (1971) lowered the voting age from 21 to 18, after young people argued that if they could be drafted to serve, they should be able to vote. Each expansion came because citizens pushed for it.'
  ],
  doc: {
    title: 'Nineteenth Amendment (1920)',
    source: 'U.S. Constitution, Amendment XIX (full text)',
    text: 'The right of citizens of the United States to vote shall not be denied or abridged by the United States or by any State on account of sex.',
    question:'Before 1920, women could not vote in most states. What changed, in one sentence?'
  },
  items: [
    { id:'fcle-35', src:'fcle', domain:'d4',
      q:'By what process were eighteen-year-olds fully granted the right to vote?',
      choices:['resolution of Congress','voter initiative','Supreme Court decision','constitutional amendment'], answer:3,
      why:'The Twenty-Sixth Amendment (1971) lowered the voting age to 18.' },
    { id:'eoc-06', src:'eoc', domain:'d2', pct:88,
      q:'The excerpt below is from the Fifteenth Amendment to the U.S. Constitution. \u201cThe right of citizens of the United States to vote shall not be denied or abridged by the United States or by any State on account of race, color, or previous condition of servitude.\u201d When it was first ratified, which group of people did this amendment address?',
      choices:['Chinese immigrants','Mexican immigrants','Asian-American men','African-American men'], answer:3,
      why:'The Fifteenth Amendment first protected the vote of African-American men.' }
  ],
  write: {
    prompt:'Why did the 26th Amendment matter to 18-year-olds? Two to three sentences.',
    model:'Before 1971, most states set the voting age at 21, but 18-year-olds could be drafted into the military. The amendment said that if you are old enough to serve, you are old enough to vote.'
  },
  vocab: [
    { w:'ballot', d:'the paper or device used to cast a vote' },
    { w:'elector', d:'a person chosen to vote for president in the Electoral College' }
  ],
  discuss:'Ask the tutor: why do we vote for president through the Electoral College instead of a direct popular vote?'
},
{
  id: 'dcv-07', n: 7, date: '2027-02-18', cycle: 'Extend',
  title: 'Forms of government, compared',
  topic: 'Forms and purposes of government',
  minutes: 25,
  reading: [
    'Two ancient peoples shaped American government. In Athens, Greece, citizens voted directly on the laws themselves. That is called a direct democracy, and it worked in a small city where citizens could gather in one place. In Rome, citizens elected representatives to make laws for them. That is a republic, and it works in a large country where everyone cannot meet in one place.',
    'Other forms of government concentrate power instead of sharing it. A monarchy puts power in a king or queen, sometimes justified by the divine right of kings, the idea that the ruler was chosen by God. A dictatorship puts power in one person who rules without real limits. An oligarchy puts power in a small group. The American founders chose a republic because they wanted power to come from the people, but they also wanted it limited, so no one person or group could take it all.'
  ],
  doc: {
    title: 'Federalist No. 10 (1787)',
    source: 'Federalist No. 10, James Madison',
    text: 'Among the numerous advantages promised by a well-constructed Union, none deserves to be more accurately developed than its tendency to break and control the violence of faction.',
    question:'What is a faction, and why did Madison think a large republic could control factions better than a small democracy?'
  },
  items: [
    { id:'fcle-01', src:'fcle', domain:'d1',
      q:'Which of the following ancient civilizations established a republican form of government?',
      choices:['Roman','Egyptian','Greek','Persian'], answer:0,
      why:'Rome built a republic with a Senate, consuls, and citizen assemblies.' },
    { id:'fcle-03', src:'fcle', domain:'d1',
      q:'A certain country is characterized by the following traits: (1) power achieved through inheritance; (2) same ruling family for over a century; (3) finite freedoms and rights; (4) hierarchical social status; (5) single established state religion. The establishment and maintenance of these traits is based on which of the following principles?',
      choices:['popular sovereignty','due process of law','social contract theory','divine right of kings'], answer:3,
      why:'Hereditary rule under one state religion rests on the divine right of kings.' }
  ],
  write: {
    prompt:'In two to three sentences, compare a republic with a direct democracy.',
    model:'In a direct democracy, citizens vote on the laws themselves. In a republic, citizens elect representatives who make the laws for them. A republic works for a large country; a direct democracy works best in a small one.'
  },
  vocab: [
    { w:'direct democracy', d:'citizens voting on laws themselves, without representatives' },
    { w:'faction', d:'a group that pushes its own interests, even at the expense of the common good' }
  ],
  discuss:'Ask the tutor: what did Madison mean by "faction," and do factions still exist today?'
},
{
  id: 'dcv-08', n: 8, date: '2027-02-25', cycle: 'Extend',
  title: 'The Constitution\u2019s structure',
  topic: 'The U.S. Constitution and amendments',
  minutes: 25,
  reading: [
    'The Constitution has seven articles. Article I sets up Congress and lists its powers, including taxing, coining money, and declaring war. Article II sets up the presidency. Article III sets up the federal courts. Articles IV through VII cover the states, the amendment process, the supremacy of federal law, and ratification. The first ten amendments, the Bill of Rights, were added in 1791.',
    'The founders wrote this structure because the Articles of Confederation had failed. Under the Articles, Congress could not tax, could not regulate trade between states, and could not enforce its laws. Noah Webster wrote in 1785 that a government needs a supreme power at the head of the union, vested with authority to make laws. The Constitution created that power, but divided it, so it would be strong enough to govern and limited enough not to threaten liberty.'
  ],
  doc: {
    title: 'U.S. Constitution, Article I, Section 8 (1787)',
    source: 'U.S. Constitution, Article I, Section 8 (abridged; "..." marks omitted clauses)',
    text: 'The Congress shall have Power To lay and collect Taxes, Duties, Imposts and Excises, to pay the Debts and provide for the common Defence and general Welfare of the United States; ... To coin Money, regulate the Value thereof, and of foreign Coin ... To declare War, grant Letters of Marque and Reprisal, and make Rules concerning Captures on Land and Water ...',
    question:'Name two powers from this list that the Articles of Confederation did NOT give Congress.'
  },
  items: [
    { id:'fcle-17', src:'fcle', domain:'d2',
      q:'Which article of the U.S. Constitution grants the power to coin money, make treaties, and levy import duties?',
      choices:['Article I','Article II','Article III','Article IV'], answer:0,
      why:'Article I gives Congress the powers to coin money, levy duties, and make treaties with Senate approval.' },
    { id:'eoc-05', src:'eoc', domain:'d3', pct:46,
      q:'The excerpt below was written by Noah Webster in 1785. \u201cIn the first place, there must be a supreme power at the head of the union, vested with authority to make laws that respect the states in general and to compel obedience to these laws. Such a power must exist in every society or no man is safe.\u201d According to the excerpt, which problem did the Articles of Confederation create?',
      choices:['a lack of checks on legislative powers','a lack of powers given to state legislatures','the lack of authority to enforce congressional acts','the lack of authority to apportion congressional districts'], answer:2,
      why:'Webster says a union needs a supreme power that can enforce its laws; the Articles had none.' }
  ],
  write: {
    prompt:'Why did the Articles of Confederation fail, and what did the Constitution change? Two to three sentences.',
    model:'Under the Articles, Congress could not tax or enforce its laws, so the government was too weak to work. The Constitution gave the national government real powers, such as taxing and regulating trade, while dividing those powers among three branches.'
  },
  vocab: [
    { w:'enumerated powers', d:'powers the Constitution specifically lists for Congress' },
    { w:'Great Compromise', d:'the 1787 agreement: House seats by population, Senate seats equal per state' }
  ],
  discuss:'Ask the tutor: what was the Great Compromise, and why did small states want it?'
},
{
  id: 'dcv-09', n: 9, date: '2027-03-04', cycle: 'Extend',
  title: 'Checks in action',
  topic: 'Three branches and checks and balances',
  minutes: 25,
  reading: [
    'Checks and balances are not just a diagram. They happen in real events. When the president vetoes a bill, Congress can override it. When the president nominates a judge, the Senate holds hearings and votes. When Congress passes a law, the courts can review it. When a president or judge abuses power, the House can impeach and the Senate can remove.',
    'The most famous check came from the courts. In Marbury v. Madison (1803), the Supreme Court said it could strike down a law that conflicts with the Constitution. That power, judicial review, is not written word for word in the Constitution. The Court read it out of Article III and Article VI, and it has shaped American government ever since. Every branch watches the others, and the Constitution watches them all.'
  ],
  doc: {
    title: 'Marbury v. Madison (1803)',
    source: 'Opinion of Chief Justice John Marshall, Marbury v. Madison',
    text: 'So if a law be in opposition to the constitution; if both the law and the constitution apply to a particular case, so that the court must either decide that case conformably to the law, disregarding the constitution; or conformably to the constitution, disregarding the law; the court must determine which of these conflicting rules governs the case.',
    question:'In your own words, what must a court do when a law and the Constitution disagree?'
  },
  items: [
    { id:'fcle-06', src:'fcle', domain:'d1',
      q:'Which of the following objectives best describes the purpose of the system of checks and balances, as defined in the U.S. Constitution?',
      choices:['establishing accountability for the government when levying taxes','maintaining a healthy economy and establishing trade with other governments','keeping any one of the three branches of government from becoming too powerful','assuring that the government spends only as much money as it takes in'], answer:2,
      why:'Checks and balances keep any one branch from becoming too powerful.' },
    { id:'eoc-43', src:'eoc', domain:'d2', pct:64,
      q:'Why do both the U.S. President and the U.S. Senate have the power to approve judges to the federal courts?',
      choices:['to ensure that the branches work together','to expand the power of the executive branch','to increase the power of the legislative branch','to ensure that the branches seek voter support'], answer:0,
      why:'The president nominates judges and the Senate confirms them, so the branches work together.' }
  ],
  write: {
    prompt:'Explain judicial review in your own words, and say why Marbury v. Madison matters. Two to three sentences.',
    model:'Judicial review is the courts\u2019 power to strike down a law that violates the Constitution. Marbury established it in 1803, so the courts became a real check on Congress and the president.'
  },
  vocab: [
    { w:'judicial review', d:'the courts\u2019 power to strike down a law that violates the Constitution' },
    { w:'impeachment', d:'the House formally charging a federal official with wrongdoing' }
  ],
  discuss:'Ask the tutor: is judicial review written in the Constitution, or did the Court create it?'
},
{
  id: 'dcv-10', n: 10, date: '2027-03-11', cycle: 'Extend',
  title: 'Rights in the Bill of Rights',
  topic: 'Rights and responsibilities of citizens',
  minutes: 25,
  reading: [
    'The Bill of Rights protects people in their daily lives, and the Fourth, Fifth, and Sixth Amendments protect people accused of crimes. The Fourth Amendment says the government needs a warrant, based on probable cause, to search a home or take property. The Fifth Amendment says no one can be tried twice for the same crime, or forced to testify against themselves, and no one can be deprived of life, liberty, or property without due process of law.',
    'The Sixth Amendment promises a speedy and public trial, an impartial jury, and a lawyer for the defense. These rights apply to everyone accused of a crime, not just to people who seem innocent. The founders believed a fair process protects the innocent and keeps the government honest.'
  ],
  doc: {
    title: 'Fourth Amendment (1791)',
    source: 'U.S. Constitution, Amendment IV (full text)',
    text: 'The right of the people to be secure in their persons, houses, papers, and effects, against unreasonable searches and seizures, shall not be violated, and no Warrants shall issue, but upon probable cause, supported by Oath or affirmation, and particularly describing the place to be searched, and the persons or things to be seized.',
    question:'What two things must a warrant describe, according to this amendment?'
  },
  items: [
    { id:'fcle-15', src:'fcle', domain:'d2',
      q:'A man is walking down a public street window-shopping. A robbery is reported in that same area. Police officers stop and search the man who is shopping. On what Constitutional grounds could this man contest this search as a violation of his rights?',
      choices:['Second Amendment','Third Amendment','Fourth Amendment','Fifth Amendment'], answer:2,
      why:'A search without probable cause violates the Fourth Amendment.' },
    { id:'eoc-24', src:'eoc', domain:'d2',
      q:'Which situation is an example of double jeopardy?',
      choices:['A person is put on trial without a lawyer and found guilty.','A person is found guilty after a trial and convicted of multiple crimes.','A person is found guilty after a trial and receives an unreasonable sentence.','A person is put on trial and found guilty of a crime for which he or she has already been tried.'], answer:3,
      why:'Double jeopardy is being tried twice for the same crime.' }
  ],
  write: {
    prompt:'A police officer wants to search your home without a warrant. Which amendment applies, and what does it require? Two to three sentences.',
    model:'The Fourth Amendment applies. It requires a warrant based on probable cause, describing the place to be searched and the things to be seized.'
  },
  vocab: [
    { w:'warrant', d:'a court order allowing a search, based on probable cause' },
    { w:'probable cause', d:'a reasonable belief, based on facts, that a crime has happened' }
  ],
  discuss:'Ask the tutor: what is probable cause, and how is it different from a hunch?'
},
{
  id: 'dcv-11', n: 11, date: '2027-03-18', cycle: 'Extend',
  title: 'From idea to law, Florida too',
  topic: 'How laws are made',
  minutes: 25,
  reading: [
    'The Constitution is hard to change on purpose. An amendment must be proposed by two-thirds of each house of Congress, or by a convention called by two-thirds of the states, and then ratified by three-fourths of the states. Only 27 amendments have made it through in more than 230 years. That difficulty protects rights from being voted away in a moment of anger.',
    'Florida has its own constitution, and it mirrors the federal one: Article III sets up the legislature, Article IV the executive, and Article V the courts. Florida\u2019s government handles the things closest to daily life, such as schools, roads, and local courts, while the federal government handles things that cross state lines, such as defense and interstate trade. When the two conflict, federal law wins, under the Supremacy Clause.'
  ],
  doc: {
    title: 'U.S. Constitution, Article I, Section 7 (1787)',
    source: 'U.S. Constitution, Article I, Section 7, Clause 2 (veto override passage)',
    text: 'If after such Reconsideration two thirds of that House shall agree to pass the Bill, it shall be sent, together with the Objections, to the other House, by which it shall likewise be reconsidered, and if approved by two thirds of that House, it shall become a Law.',
    question:'How many votes does it take in each house to override a veto?'
  },
  items: [
    { id:'eoc-41', src:'eoc', domain:'d2', pct:54,
      note:'Amendment-process table rendered as a text list.',
      q:'The diagram below illustrates a process outlined in the U.S. Constitution: an amendment may be proposed by a two-thirds majority of each house of Congress or by a national convention called by Congress at the request of two-thirds of the state legislatures; it is ratified by three-fourths of the state legislatures or by three-fourths of the state conventions. Which title describes this process?',
      choices:['The Amendment Process','The Nomination Process','The Lawmaking Process','The Appellate Process'], answer:0,
      why:'The table describes how an amendment is proposed and ratified.' },
    { id:'eoc-14', src:'eoc', domain:'d2', pct:68,
      note:'Chart rendered as a text list.',
      q:'The chart below compares the constitutions of the United States and Florida. U.S. Constitution: Article I Legislative, Article II Executive, Article III Judicial. Florida Constitution: Article III Legislative, Article IV Executive, Article V Judiciary. What do these two constitutions have in common?',
      choices:['They both include the sharing of powers.','They both include the separation of powers.','They both are examples of government processes.','They both are examples of government regulations.'], answer:1,
      why:'Both constitutions divide power among three branches: legislative, executive, and judicial.' }
  ],
  write: {
    prompt:'Why is amending the Constitution deliberately hard? Two to three sentences.',
    model:'An amendment needs two-thirds of Congress and three-fourths of the states, so it takes broad agreement, not a simple majority. That keeps basic rights from being voted away in a moment of anger.'
  },
  vocab: [
    { w:'amendment', d:'a formal change to the Constitution' },
    { w:'ratification', d:'approval by three-fourths of the states, making an amendment part of the Constitution' }
  ],
  discuss:'Ask the tutor: how many amendments have been proposed but never ratified, and why do most fail?'
},
{
  id: 'dcv-12', n: 12, date: '2027-03-25', cycle: 'Extend',
  title: 'Elections and the Electoral College',
  topic: 'Voting and elections',
  minutes: 25,
  reading: [
    'Americans do not vote for president directly. They vote for electors, who then vote for president. Each state gets as many electors as it has members of Congress: two senators plus its House seats. Florida has 28 House seats and 2 senators, so it has 30 electoral votes. There are 538 electors in all, and a candidate needs 270 to win.',
    'In almost every state, the candidate who wins the most votes in that state wins all of its electors. That is why campaigns focus on large states and close states. The system was a compromise at the 1787 Convention: some founders wanted Congress to choose the president, others wanted a direct popular vote, and the Electoral College was the middle ground. People still argue about it today, which is itself a civics lesson: the rules of elections are part of the Constitution, and changing them takes an amendment.'
  ],
  doc: {
    title: 'U.S. Constitution, Article II, Section 1 (1787)',
    source: 'U.S. Constitution, Article II, Section 1, Clause 2',
    text: 'Each State shall appoint, in such Manner as the Legislature thereof may direct, a Number of Electors, equal to the whole Number of Senators and Representatives to which the State may be entitled in the Congress.',
    question:'How many electors does a state get, and what decides the number?'
  },
  items: [
    { id:'eoc-02', src:'eoc', domain:'d2', pct:83,
      q:'Which is one constitutional requirement to be eligible to be elected as President of the United States?',
      choices:['a resident for at least 20 years','previous government service','a member of a political party','at least 35 years of age'], answer:3,
      why:'The Constitution requires the president to be at least 35 years old.' },
    { id:'eoc-27', src:'eoc', domain:'d1',
      q:'Why are people required to pass a U.S. citizenship test as part of the naturalization process?',
      choices:['to create a safer society','to create a healthier society','to encourage a more informed citizenry','to encourage a more privileged citizenry'], answer:2,
      why:'The test checks that new citizens understand American government and history.' }
  ],
  write: {
    prompt:'Florida has 30 electoral votes. Show the math and explain where the number comes from.',
    model:'Florida has 28 seats in the House of Representatives and 2 senators. 28 plus 2 is 30, and each state gets one elector for each member of Congress.'
  },
  vocab: [
    { w:'Electoral College', d:'the body of electors that formally chooses the president' },
    { w:'primary', d:'an election in which voters choose a party\u2019s candidate' }
  ],
  discuss:'Ask the tutor: what happens if no candidate for president gets 270 electoral votes?'
},
{
  id: 'dcv-13', n: 13, date: '2027-04-01', cycle: 'Bridge',
  title: 'Federalism',
  topic: 'Forms and purposes of government',
  minutes: 25,
  reading: [
    'Federalism is the division of power between the national government and the states. Some powers belong only to the national government, such as coining money and declaring war. Some belong only to the states, such as running elections and setting up local governments. Some powers are shared, such as taxing and building roads. Shared powers are called concurrent powers.',
    'The Tenth Amendment says any power the Constitution does not give to the national government, and does not forbid to the states, belongs to the states or to the people. Federalism is why your life is shaped by two governments at once: Washington handles defense and interstate trade, while Tallahassee handles schools, driver\u2019s licenses, and state courts. When the two disagree, the Supremacy Clause says federal law wins.'
  ],
  doc: {
    title: 'Tenth Amendment (1791)',
    source: 'U.S. Constitution, Amendment X (full text)',
    text: 'The powers not delegated to the United States by the Constitution, nor prohibited by it to the States, are reserved to the States respectively, or to the people.',
    question:'Where do powers go when the Constitution does not give them to the national government?'
  },
  items: [
    { id:'eoc-15', src:'eoc', domain:'d1', pct:36,
      q:'The excerpt below was published in 1788. \u201cIn the . . . republic of America, the power surrendered by the people is first divided between two distinct governments . . . The different governments will control each other, at the same time that each will be controlled by itself.\u201d Which principle of government is described in this excerpt?',
      choices:['direct democracy','judicial review','rule of law','federalism'], answer:3,
      why:'The passage describes power divided between two governments that control each other: federalism.' },
    { id:'eoc-25', src:'eoc', domain:'d1',
      q:'How does a federal system of government differ from a unitary system?',
      choices:['The central government passes laws in a federal system.','States hold some government powers in a federal system.','The central government collects taxes in a federal system.','Voters elect some government leaders in a federal system.'], answer:1,
      why:'In a federal system, states hold some government powers of their own.' }
  ],
  write: {
    prompt:'Give one power that belongs only to the federal government, one that belongs only to the states, and one that is shared. Say why each belongs where it does.',
    model:'Federal only: coining money, because the country needs one currency. State only: running elections, because the Constitution leaves that to the states. Shared: taxing, because both levels need money to operate.'
  },
  vocab: [
    { w:'federalism', d:'power shared between the national government and the states' },
    { w:'concurrent powers', d:'powers held by both the national government and the states, such as taxing' }
  ],
  discuss:'Ask the tutor: give me an example of the federal government and Florida disagreeing about a law.'
},
{
  id: 'dcv-14', n: 14, date: '2027-04-08', cycle: 'Bridge',
  title: 'The Constitution applied',
  topic: 'The U.S. Constitution and amendments',
  minutes: 25,
  reading: [
    'The Supremacy Clause, in Article VI, says the Constitution and federal laws made under it are the supreme law of the land. If a state law conflicts with a federal law, the federal law wins. The Supreme Court confirmed this early. In McCulloch v. Maryland (1819), Maryland tried to tax the national bank out of existence, and the Court said no: a state cannot tax a federal institution, and Congress can use powers that are necessary and proper to carry out its listed powers.',
    'This does not make the states powerless. States run their own courts, schools, and police, and they can give their citizens more rights than the federal Constitution requires. But they cannot take away rights the federal Constitution guarantees, and they cannot pass laws that directly contradict federal law. That balance is the daily work of federalism.'
  ],
  doc: {
    title: 'U.S. Constitution, Article VI (1787)',
    source: 'U.S. Constitution, Article VI, Clause 2 (Supremacy Clause)',
    text: 'This Constitution, and the Laws of the United States which shall be made in Pursuance thereof; and all Treaties made, or which shall be made, under the Authority of the United States, shall be the supreme Law of the Land; and the Judges in every State shall be bound thereby, any Thing in the Constitution or Laws of any State to the Contrary notwithstanding.',
    question:'If a state law and a federal law disagree, which one wins, according to this clause?'
  },
  items: [
    { id:'fcle-16', src:'fcle', domain:'d2',
      q:'In the United States, how are conflicts between state laws and federal laws generally resolved?',
      choices:['The conflict must be resolved by the U.S. attorney general.','The conflict must be resolved by a national referendum.','The conflict must be resolved using the Supremacy Clause.','The conflict must be resolved using the Tenth Amendment.'], answer:2,
      why:'The Supremacy Clause (Article VI) makes federal law supreme over conflicting state law.' },
    { id:'eoc-48', src:'eoc', domain:'d2', pct:61,
      q:'Which purpose of the government as stated in the Preamble to the U.S. Constitution influenced the creation of a national court system?',
      choices:['establish justice','insure domestic tranquility','promote the general welfare','secure the blessings of liberty'], answer:0,
      why:'A national court system serves the Preamble\u2019s purpose of establishing justice.' }
  ],
  write: {
    prompt:'If Florida passed a law that contradicted a federal law, which one would win, and why? Two to three sentences.',
    model:'The federal law would win, under the Supremacy Clause in Article VI. The Constitution says federal law is the supreme law of the land when the two conflict.'
  },
  vocab: [
    { w:'Supremacy Clause', d:'Article VI: federal law is the supreme law of the land' },
    { w:'necessary and proper', d:'the clause letting Congress pass laws needed to carry out its listed powers' }
  ],
  discuss:'Ask the tutor: what did McCulloch v. Maryland decide, and why does it still matter?'
},
{
  id: 'dcv-15', n: 15, date: '2027-04-15', cycle: 'Bridge',
  title: 'Founding documents and their ideas',
  topic: 'The U.S. Constitution and amendments',
  minutes: 25,
  reading: [
    'The Declaration of Independence did not invent its ideas. It borrowed them from the Enlightenment, a movement of thinkers who argued that people have natural rights, that governments exist to protect those rights, and that people may change a government that does not. John Locke wrote that people have rights to life, liberty, and property. Thomas Jefferson rewrote that as life, liberty, and the pursuit of happiness.',
    'Other documents carried the same ideas forward. Thomas Paine\u2019s Common Sense (1776) argued in plain language that independence was common sense, and it sold widely across the colonies. In 1848, the women at Seneca Falls wrote the Declaration of Sentiments, copying the Declaration\u2019s words and adding "and women," to demand equal rights. Founding documents are not museum pieces. Each generation has picked them up and used them to argue for a wider circle of rights.'
  ],
  doc: {
    title: 'Declaration of Independence (1776)',
    source: 'Declaration of Independence, second paragraph',
    text: 'We hold these truths to be self-evident, that all men are created equal, that they are endowed by their Creator with certain unalienable Rights, that among these are Life, Liberty and the pursuit of Happiness.',
    question:'What three rights does this passage name, and who gives them, according to Jefferson?'
  },
  items: [
    { id:'fcle-23', src:'fcle', domain:'d3',
      q:'Which political philosopher\u2019s ideas are best represented in the Declaration of Independence?',
      choices:['Thomas Hobbes','Ethan Allen','John Locke','James Madison'], answer:2,
      why:'Locke\u2019s natural rights (life, liberty, property) shape the Declaration.' },
    { id:'eoc-18', src:'eoc', domain:'d3', pct:61,
      q:'What was the significance of Thomas Paine\u2019s pamphlet Common Sense?',
      choices:['It was a published document outlining personal rights in Great Britain.','It was an influential work calling for independence from Great Britain.','It was a popular almanac instructing colonial farmers.','It was a written framework of colonial government.'], answer:1,
      why:'Common Sense argued plainly and widely for independence from Great Britain.' }
  ],
  write: {
    prompt:'Trace one idea from John Locke to the Declaration of Independence in two to three sentences.',
    model:'Locke said people have natural rights to life, liberty, and property. Jefferson used the same idea in the Declaration, writing that people have unalienable rights to life, liberty, and the pursuit of happiness.'
  },
  vocab: [
    { w:'natural rights', d:'rights people have simply by being human, such as life and liberty' },
    { w:'Enlightenment', d:'the movement of thinkers whose ideas about reason and rights shaped the founding documents' }
  ],
  discuss:'Ask the tutor: how did the Declaration of Sentiments use the Declaration of Independence to argue for women\u2019s rights?'
},
{
  id: 'dcv-16', n: 16, date: '2027-04-22', cycle: 'Bridge',
  title: 'Landmark cases I: rights of the accused',
  topic: 'Rights and responsibilities of citizens',
  minutes: 25,
  reading: [
    'Two Supreme Court cases define the rights of a person accused of a crime. In Gideon v. Wainwright (1963), Clarence Gideon was charged with a felony and asked for a lawyer, but Florida said he could not have one because he could not pay. The Supreme Court said the Sixth Amendment\u2019s promise of counsel is a fundamental right, and states must provide a lawyer to defendants who cannot afford one.',
    'In Miranda v. Arizona (1966), the Court said police must tell a person in custody of their rights before questioning them: the right to remain silent, and the right to a lawyer. Those warnings are the Miranda rights you hear in movies and on television. Both cases rest on the Fourteenth Amendment, which applies the Bill of Rights to the states through due process of law.'
  ],
  doc: {
    title: 'Sixth Amendment (1791)',
    source: 'U.S. Constitution, Amendment VI (excerpt)',
    text: 'In all criminal prosecutions, the accused shall enjoy the right to a speedy and public trial, by an impartial jury of the State and district wherein the crime shall have been committed ... and to have the Assistance of Counsel for his defence.',
    question:'Name two rights this passage promises a person accused of a crime.'
  },
  items: [
    { id:'fcle-40', src:'fcle', domain:'d4',
      q:'A person is charged with felony breaking and entering. During the court proceedings, the defendant requested an attorney and was denied the right to counsel. Which Supreme Court case overturned the trial court\u2019s decision, due to lack of counsel?',
      choices:['Miranda v. Arizona','Plessy v. Ferguson','McCulloch v. Maryland','Gideon v. Wainwright'], answer:3,
      why:'Gideon: the right to counsel. The trial court had denied it.' },
    { id:'eoc-42', src:'eoc', domain:'d4', pct:58,
      q:'Which constitutional issue is associated with the 1966 U.S. Supreme Court case of Miranda v. Arizona?',
      choices:['rights of the government','rights of the accused','freedom of religion','freedom of speech'], answer:1,
      why:'Miranda is about the rights of a person accused of a crime.' }
  ],
  write: {
    prompt:'Why does the right to a lawyer matter even for someone accused of a serious crime? Two to three sentences.',
    model:'A trial decides whether the government may punish a person, so the process must be fair. Without a lawyer, a person who cannot afford one would face the government alone, and an innocent person could be convicted.'
  },
  vocab: [
    { w:'counsel', d:'a lawyer who advises and represents a person in court' },
    { w:'Miranda rights', d:'the rights police must tell a person in custody: to remain silent and to have a lawyer' }
  ],
  discuss:'Ask the tutor: what are Miranda rights, and when must police read them?'
},
{
  id: 'dcv-17', n: 17, date: '2027-04-29', cycle: 'Bridge',
  title: 'Landmark cases II: equality',
  topic: 'Rights and responsibilities of citizens',
  minutes: 25,
  reading: [
    'The Fourteenth Amendment (1868) promises every person equal protection of the laws. But for almost a century, the Supreme Court read it narrowly. In Plessy v. Ferguson (1896), the Court said states could segregate public facilities as long as they were "separate but equal." In practice they were separate and unequal, and segregation spread across schools, buses, and public places.',
    'In Brown v. Board of Education (1954), the Court reversed itself: separate schools are inherently unequal, and segregation in public schools violates the Fourteenth Amendment. The same amendment was tested in the other direction in Korematsu v. United States (1944), when the Court upheld the internment of Japanese Americans during World War II in the name of national security. Equality under the law is a promise the country is still working to keep.'
  ],
  doc: {
    title: 'Fourteenth Amendment, Section 1 (1868)',
    source: 'U.S. Constitution, Amendment XIV, Section 1 (excerpt)',
    text: 'No State shall make or enforce any law which shall abridge the privileges or immunities of citizens of the United States; nor shall any State deprive any person of life, liberty, or property, without due process of law; nor deny to any person within its jurisdiction the equal protection of the laws.',
    question:'What three things may a state not do to any person, according to this passage?'
  },
  items: [
    { id:'fcle-33', src:'fcle', domain:'d4',
      q:'The U.S. Supreme Court enabled which government practices to continue in its ruling in Plessy v. Ferguson?',
      choices:['prohibiting monopoly formation','segregating public facilities','establishing immigration quotas','regulating financial markets'], answer:1,
      why:'Plessy allowed "separate but equal," so segregated public facilities continued.' },
    { id:'fcle-39', src:'fcle', domain:'d4',
      q:'Which of the following cases resulted in a decision that undermined civil rights and liberties in prioritization of national security?',
      choices:['Regents of the University of California v. Bakke','Brown v. Board of Education','District of Columbia v. Heller','Korematsu v. United States'], answer:3,
      why:'Korematsu upheld Japanese-American internment: civil liberties set aside for claimed national security.' }
  ],
  write: {
    prompt:'How did Brown v. Board of Education change what Plessy v. Ferguson had allowed? Two to three sentences.',
    model:'Plessy said states could keep public facilities separate as long as they were equal. Brown said separate schools are inherently unequal, so segregation in public schools violated the Fourteenth Amendment.'
  },
  vocab: [
    { w:'segregation', d:'separating people by race in public places' },
    { w:'equal protection', d:'the Fourteenth Amendment promise that laws apply equally to everyone' }
  ],
  discuss:'Ask the tutor: why did it take almost 60 years to overturn Plessy?'
},
{
  id: 'dcv-18', n: 18, date: '2027-05-06', cycle: 'Bridge',
  title: 'How government touches daily life',
  topic: 'Forms and purposes of government',
  minutes: 25,
  reading: [
    'The government you meet most often is local. Counties, cities, school boards, and special districts run the services of daily life: police and firefighters, roads and parks, water and sewers, public schools, and libraries. In 2012 the Census Bureau counted more than 89,000 local governments in the United States, and they interact with people more directly than Washington ever does.',
    'Local government is paid for mostly by taxes, especially property taxes, and it is the easiest government to influence. You can attend a school board or town council meeting, speak during public comment, sign a petition, or vote in a local election, where a handful of votes can decide the outcome. Lincoln called the American idea "government of the people, by the people, for the people." Local government is where that idea is closest to home.'
  ],
  doc: {
    title: 'Gettysburg Address (1863)',
    source: 'Abraham Lincoln, Gettysburg Address, November 19, 1863 (closing line)',
    text: '... government of the people, by the people, for the people, shall not perish from the earth.',
    question:'What three words does Lincoln use to describe American government?'
  },
  items: [
    { id:'eoc-21', src:'eoc', domain:'d1', pct:46,
      q:'The list below describes types of local governments. The U.S. Census Bureau reported that in 2012 there were 89,004 local governments in the United States: 3,031 counties; 19,522 municipalities; 16,364 townships; 37,203 special districts; 12,884 independent school districts. Which generalization can be made about governments in the United States based on this list?',
      choices:['Local governments collect more taxes than the federal government does.','Local governments serve fewer people than the federal government does.','The federal government has many more full-time employees than local governments do.','The federal government has less direct interaction with the people than local governments do.'], answer:3,
      why:'Local governments deal with people directly every day, more than the federal government does.' },
    { id:'eoc-28', src:'eoc', domain:'d1',
      note:'The event is named in the stem; the photograph itself is not reproduced.',
      q:'The photograph below was taken during the March on Washington for Jobs and Freedom in 1963. Based on this photograph, which generalization can be made about how participating in this type of activity influences government?',
      choices:['Participation demonstrates public concerns to elected officials.','Participation restricts civil rights through organized assemblies.','Participation discourages multiple perspectives about pending legislation.','Participation increases money spent on advertising during election campaigns.'], answer:0,
      why:'A march shows elected officials what the public cares about.' }
  ],
  write: {
    prompt:'Name three services your local government provides, and say where the money comes from.',
    model:'Example: police and firefighters, public schools, and parks. The money comes mostly from taxes, especially property taxes paid by people in the county or city.'
  },
  vocab: [
    { w:'municipality', d:'a city or town with its own local government' },
    { w:'special district', d:'a local government set up for one service, such as a school district or water district' }
  ],
  discuss:'Ask the tutor: what does my county commission do, and how can I find out when it meets?'
},
{
  id: 'dcv-19', n: 19, date: '2027-05-13', cycle: 'Review',
  title: 'Review I: principles that hold it together',
  topic: 'Forms and purposes of government',
  minutes: 25,
  reading: [
    'Six principles hold American government together. Popular sovereignty: power comes from the people. Limited government: the Constitution sets limits on what government may do. Separation of powers: power is divided among three branches. Checks and balances: each branch can limit the others. Federalism: power is shared between the nation and the states. Rule of law: no one, not even the president, is above the law.',
    'These principles work together. Popular sovereignty gives the government its authority, and limited government keeps that authority from growing without bound. Separation of powers divides the work, checks and balances keep the division honest, federalism spreads power across levels, and the rule of law applies to everyone equally. When one principle weakens, the others have to carry more weight.'
  ],
  doc: {
    title: 'Federalist No. 51 (1788)',
    source: 'Federalist No. 51, James Madison',
    text: 'If men were angels, no government would be necessary. If angels were to govern men, neither external nor internal controls on government would be necessary.',
    question:'If men were angels, Madison says no government would be necessary. What does that tell you about why he thought government needs checks?'
  },
  items: [
    { id:'fcle-09', src:'fcle', domain:'d1',
      q:'Use the passage below, from an exchange between former president Nixon and a television interviewer, to answer the question that follows. \u201cWell, when the president does it, that means that it is not illegal\u201d  -  Richard M. Nixon. Which constitutional principle does the statement from President Nixon contradict?',
      choices:['separation of powers','republicanism','rule of law','equality'], answer:2,
      why:'Claiming the president cannot break the law puts the president above the law, against the rule of law.' },
    { id:'eoc-47', src:'eoc', domain:'d1', pct:68,
      q:'The excerpt below was published by Montesquieu in 1748. \u201cWhen the legislative and executive powers are united in the same person . . . there can be no liberty . . . Again, there is no liberty, if the power of judging be not separated from the legislative and executive powers.\u201d How did these ideas influence the writers of the U.S. Constitution?',
      choices:['The Constitution establishes a two-house legislature.','The Constitution grants executive power over foreign policy.','The Constitution makes the legislature the strongest branch of government.','The Constitution distributes power among the three branches of government.'], answer:3,
      why:'Montesquieu\u2019s idea became the Constitution\u2019s division of power among three branches.' }
  ],
  write: {
    prompt:'Pick two of the six principles and explain how they work together. Two to three sentences.',
    model:'Example: separation of powers divides the work among three branches, and checks and balances let each branch limit the others. Dividing the power would not help much if no branch could stop another from taking more.'
  },
  vocab: [
    { w:'popular sovereignty', d:'power comes from the people' },
    { w:'limited government', d:'a government whose powers are restricted by a constitution' }
  ],
  discuss:'Ask the tutor: which of the six principles do you think is most important, and why?'
},
{
  id: 'dcv-20', n: 20, date: '2027-05-20', cycle: 'Review',
  title: 'Review II: what comes next',
  topic: 'Voting and elections',
  minutes: 25,
  reading: [
    'Over twenty Thursdays you refreshed the six topics of seventh-grade civics: what government is for, the Constitution, the three branches, rights and responsibilities, how laws are made, and voting and elections. You went further than a refresher, too: you read the founding documents themselves, studied landmark cases, and worked through how federalism and the Electoral College actually operate. That is the groundwork for high-school government.',
    'The work is not finished. In September and October 2027, the launch pad\u2019s six civics weeks will take up the same six topics again, deeper, in your ninth-grade year. After that comes a full U.S. Government course in high school, and eventually the Florida Civic Literacy Exam, which Florida\u2019s public colleges require before graduation. Your brother Daniel will take that path through a college government course first. You have a head start: you already know the documents, the cases, and the principles. Keep them.'
  ],
  doc: {
    title: 'Gettysburg Address (1863)',
    source: 'Abraham Lincoln, Gettysburg Address, November 19, 1863 (closing passage)',
    text: '... that this nation, under God, shall have a new birth of freedom, and that government of the people, by the people, for the people, shall not perish from the earth.',
    question:'Lincoln says the nation will have "a new birth of freedom." What do you think he meant, after everything you studied this year?'
  },
  items: [
    { id:'eoc-30', src:'eoc', domain:'d1',
      q:'The excerpt below is from a speech delivered by Alexander Hamilton in 1788. \u201cGood constitutions are formed upon a comparison of the liberty of the individual with the strength of government: If the tone of either be too high, the other will be weakened too much.\u201d How is Hamilton\u2019s opinion evident in the U.S. Constitution?',
      choices:['by protecting individuals from strong leaders','by sheltering government from social influences','by joining the powers of individuals and government','by balancing the powers of individuals and government'], answer:3,
      why:'Hamilton wanted a constitution that balanced individual liberty against the strength of government.' },
    { id:'eoc-37', src:'eoc', domain:'d3',
      q:'The actions described below are from the Declaration of Independence. \u201cHe has called together legislative bodies at places unusual, uncomfortable, and distant . . . He has dissolved Representative Houses repeatedly . . .\u201d How did these actions affect the colonists?',
      choices:['Colonists were unable to pay their taxes.','Colonists were unable to petition the king.','Colonists were unable to participate in their government.','Colonists were unable to play a part in community service.'], answer:2,
      why:'The king\u2019s actions kept colonists from taking part in their own government.' }
  ],
  write: {
    prompt:'Write a short paragraph: which civics topic do you feel strongest in now, and which one do you most want to revisit in the fall weeks?',
    model:'Example: I feel strongest on the three branches, because I can name a check each branch has on the others. I most want to revisit elections and the Electoral College, because I still mix up how electors are counted.'
  },
  vocab: [
    { w:'civic literacy', d:'knowing how government works and how to take part in it' },
    { w:'posterity', d:'future generations, the people who come after us' }
  ],
  discuss:'Ask the tutor: what should I focus on in the fall civics weeks to get ready for high-school government?'
}
];
