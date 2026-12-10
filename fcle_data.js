/* ===== FCLE PREP DATA — Daniel Towns Jr. (10th grade, band 912) =====
   Workstream 7 of the Dec 10, 2026 gap-closing build. STAGING ONLY.
   Do NOT edit preview/index.html directly; see INTEGRATION.md.

   THE TEST (FLDOE): Florida Civic Literacy Exam. About 80 multiple-choice
   questions, one 160-minute session, passing 48/80 (60%). Four domains,
   20 questions each:
     d1  American Democracy
     d2  U.S. Constitution
     d3  Founding Documents
     d4  Landmark Supreme Court cases / legislation / executive actions
   Route decision (fcle-route-options.md) still governs WHEN he sits the
   exam: POLS 2413 (SEU) in Summer 2027 first, then the FCLE — fall 2027
   K-12 window through Escambia County (Option A) or by appointment at
   Pensacola State College (Option B). NOTHING in this build schedules
   the exam, and no exam date is shown to the student.

   SOURCES (all read Dec 10, 2026):
   - FCLE Sample Items (FLDOE, Apr 6, 2022, 40 items + answer key):
     https://www.fldoe.org/core/fileparse.php/5663/urlt/FCLESampleItem.pdf
     Domain split below is the PDF's own grouping: items 1-10 = Democracy,
     11-20 = Constitution, 21-30 = Founding Documents, 31-40 = Landmark
     cases/legislation/executive actions. FLDOE states each outcome is
     ~25% of the sample, matching the real test's 20/20/20/20 split.
     Copyright: State of Florida 2022; reproduction authorized within
     the Florida K-20 education system. This is a private family study
     tool, not a commercial distribution.
   - Civics EOC Assessment, Spring 2024 Released Test Items (48 items)
     + 2024 Test Release Support Document answer keys (flfast.org).
     44 items are usable here; items 1, 26, 32, 39 are EXCLUDED because
     their stimulus is a figure/cartoon/poster that cannot be rendered
     from text (see README.md). Every included key was read from the
     official support document, not inferred.
   - USCIS 100 Civics Questions and Answers for the Naturalization Test
     (2008 test, rev. 01/19 — the base the FCLE is built on; the newer
     2025 128-question test does NOT apply to the FCLE):
     https://www.uscis.gov/sites/default/files/document/questions-and-answers/100q.txt
     These are ORAL recall questions, so they are stored as flashcards
     with accepted answers, NOT converted into multiple choice — writing
     distractors for them would be inventing test questions.
   - FLDOE Supplemental Guide for the FCLE (Mar 31, 2022): competency
     lists, core/additional founding documents, and the 26 landmark
     cases named in the guide. Study cards below come from the guide.

   WHAT IS ORIGINAL HERE: the `why` one-liners on FCLE items (short
   factual explanations of the official key), the study-card summaries
   of public-domain founding documents and landmark cases, the
   diagnostic/practice-run composition logic, and the engine. NO test
   question was invented. Where the official pool runs short, the engine
   says so instead of filling the gap with made-up items.
*/

var FCLE_DOMAINS = {
  d1: { label: 'American Democracy', short: 'Democracy' },
  d2: { label: 'U.S. Constitution', short: 'Constitution' },
  d3: { label: 'Founding Documents', short: 'Founding Docs' },
  d4: { label: 'Landmark Cases, Legislation & Executive Actions', short: 'Landmark Cases' }
};

/* Item shape: { id, src:'fcle'|'eoc', domain, q, choices:[A,B,C,D],
   answer: 0-3, why, pct (EOC only: % of FL students answering correctly,
   Spring 2024, from the official support document), note }.
   `q` may carry a short stimulus in plain text (excerpt/scenario). */
var FCLE_SAMPLE_ITEMS = [
{ id:'fcle-01', src:'fcle', domain:'d1', q:'Which of the following ancient civilizations established a republican form of government?',
  choices:['Roman','Egyptian','Greek','Persian'], answer:0,
  why:'Rome created the republic: a Senate, consuls, and citizen assemblies.' },
{ id:'fcle-02', src:'fcle', domain:'d1', q:'During the 6th century B.C.E., the ancient Athenians divided the powers of their government between two assemblies and guaranteed certain political rights to all male citizens. How do these political reforms best illustrate how societies develop?',
  choices:['by limiting government authority','by choosing government leaders','by improving government services','by reducing government expenditures'], answer:0,
  why:'Athens split power and extended political rights, limiting any one group\u2019s authority.' },
{ id:'fcle-03', src:'fcle', domain:'d1', q:'A certain country is characterized by the following traits: (1) power achieved through inheritance; (2) same ruling family for over a century; (3) finite freedoms and rights; (4) hierarchical social status; (5) single established state religion. The establishment and maintenance of these traits is based on which of the following principles?',
  choices:['popular sovereignty','due process of law','social contract theory','divine right of kings'], answer:3,
  why:'Hereditary rule under one state religion rests on the divine right of kings.' },
{ id:'fcle-04', src:'fcle', domain:'d1', q:'Which modern democratic concept practiced in the United States is most like the democratic process of ancient Greece?',
  choices:['the referendum','the presidential election','the primary election','the nominating convention'], answer:0,
  why:'A referendum is citizens voting directly on a law, as in the Athenian assembly.' },
{ id:'fcle-05', src:'fcle', domain:'d1', q:'What is the principal function of a written constitution?',
  choices:['resolving disagreements between competing parties','confirming resistance to civil disobedience','declaring the independence of a state','outlining the structure and powers of a government'], answer:3,
  why:'A written constitution lays out how the government is structured and what powers it has.' },
{ id:'fcle-06', src:'fcle', domain:'d1', q:'Which of the following objectives best describes the purpose of the system of checks and balances, as defined in the U.S. Constitution?',
  choices:['establishing accountability for the government when levying taxes','maintaining a healthy economy and establishing trade with other governments','keeping any one of the three branches of government from becoming too powerful','assuring that the government spends only as much money as it takes in'], answer:2,
  why:'Checks and balances keep any one branch from becoming too powerful.' },
{ id:'fcle-07', src:'fcle', domain:'d1', q:'Which modern process would be supported by the ancient Greeks?',
  choices:['electing governors','hiring press secretaries','nominating an ambassador','appointing a majority leader'], answer:0,
  why:'Greeks voted directly; electing governors is citizens choosing their leaders.' },
{ id:'fcle-08', src:'fcle', domain:'d1', q:'Laws against defamation, including libel and slander, property damage and breach of contract represent which legal concern underlying most Western nations?',
  choices:['criminal law','military law','civil law','juvenile law'], answer:2,
  why:'Libel, property damage, and broken contracts are disputes between private parties: civil law.' },
{ id:'fcle-09', src:'fcle', domain:'d1', q:'Use the passage below, from an exchange between former president Nixon and a television interviewer, to answer the question that follows. \u201cWell, when the president does it, that means that it is not illegal\u201d \u2014 Richard M. Nixon. Which constitutional principle does the statement from President Nixon contradict?',
  choices:['separation of powers','republicanism','rule of law','equality'], answer:2,
  why:'Claiming the president cannot break the law puts the president above the law, against the rule of law.' },
{ id:'fcle-10', src:'fcle', domain:'d1', q:'Which form of government is based on popular sovereignty?',
  choices:['communism','dictatorship','monarchy','republic'], answer:3,
  why:'Popular sovereignty is power from the people; a republic is government by the people through representatives.' },
{ id:'fcle-11', src:'fcle', domain:'d2', q:'Use the provided Preamble to the United States Constitution to answer the question. \u201cWe the People of the United States, in Order to form a more perfect Union, establish Justice, insure domestic Tranquility, provide for the common defence, promote the general Welfare, and secure the Blessings of Liberty to ourselves and our Posterity, do ordain and establish this Constitution for the United States of America.\u201d Which of the following statements best describes the Preamble of the U.S. Constitution?',
  choices:['Governments are accountable to the citizens over whom they rule.','States will ensure that all citizens are granted certain freedoms.','People allow representatives to speak on behalf of all citizens.','Courts will elect officials to represent the people and ensure liberty.'], answer:0,
  why:'The Preamble opens \u201cWe the People\u201d and states the purposes of a government ordained by citizens.' },
{ id:'fcle-12', src:'fcle', domain:'d2', q:'The U.S. Congress fulfilled which of the following purposes of government when it declared war on Japan after the attack on Pearl Harbor?',
  choices:['ensuring domestic tranquillity','promoting the general welfare','providing for the common defense','establishing a system of justice'], answer:2,
  why:'Declaring war after an attack is providing for the common defense.' },
{ id:'fcle-13', src:'fcle', domain:'d2', q:'Which circumstance would require a search warrant?',
  choices:['searching persons with reasonable suspicion','examining evidence that is in plain view','searching school lockers for contraband','examining the contents of a hotel room'], answer:3,
  why:'A hotel room carries a reasonable expectation of privacy, so a warrant is required.' },
{ id:'fcle-14', src:'fcle', domain:'d2', q:'In the United States, which of the following is permitted to citizens by the right of freedom of assembly?',
  choices:['the right to demonstrate','the right to riot','the right to immigrate','the right to work'], answer:0,
  why:'Freedom of assembly protects peaceful demonstration.' },
{ id:'fcle-15', src:'fcle', domain:'d2', q:'A man is walking down a public street window-shopping. A robbery is reported in that same area. Police officers stop and search the man who is shopping. On what Constitutional grounds could this man contest this search as a violation of his rights?',
  choices:['Second Amendment','Third Amendment','Fourth Amendment','Fifth Amendment'], answer:2,
  why:'A search without probable cause violates the Fourth Amendment.' },
{ id:'fcle-16', src:'fcle', domain:'d2', q:'In the United States, how are conflicts between state laws and federal laws generally resolved?',
  choices:['The conflict must be resolved by the U.S. attorney general.','The conflict must be resolved by a national referendum.','The conflict must be resolved using the Supremacy Clause.','The conflict must be resolved using the Tenth Amendment.'], answer:2,
  why:'The Supremacy Clause (Article VI) makes federal law supreme over conflicting state law.' },
{ id:'fcle-17', src:'fcle', domain:'d2', q:'Which article of the U.S. Constitution grants the power to coin money, make treaties, and levy import duties?',
  choices:['Article I','Article II','Article III','Article IV'], answer:0,
  why:'Article I gives those powers to Congress (treaties with Senate advice and consent).' },
{ id:'fcle-18', src:'fcle', domain:'d2', q:'Use the scenario below to answer the question that follows. A suspect is accused of a crime in one state and flees to another state where they are apprehended. The state is very slow in returning the suspect to the state of origin and keeps them imprisoned. Which of the following represents a suitable petition for the suspect in this situation, in regard to their constitutional rights?',
  choices:['petition for a writ of extradition','petition for a writ of habeas corpus','petition for release into their custody','petition for overturning of the charges'], answer:1,
  why:'Habeas corpus is the petition that challenges unlawful imprisonment.' },
{ id:'fcle-19', src:'fcle', domain:'d2', q:'Which phrase best describes the power of impeachment?',
  choices:['the ability of the U.S. House to charge federal officers with a crime or violation','the ability of the U.S. Supreme Court to determine constitutionality of laws','the power of the U.S. Senate to remove federal officers for a crime or violation','the power of the U.S. President to enforce decisions of federal courts'], answer:0,
  why:'Impeachment is the House charging; the Senate then tries the case and may remove.' },
{ id:'fcle-20', src:'fcle', domain:'d2', q:'Use the excerpt below, from the Declaration of Independence, to answer the question that follows. \u201cHe has kept among us, in times of peace, Standing Armies without the Consent of our legislatures.\u201d Which constitutional provision was inspired by the above complaint?',
  choices:['The president has the power to declare war under Article II.','The Second Amendment ensures that citizens have the right to keep and bear arms.','The Third Amendment limits the quartering of soldiers to specific circumstances.','The president has the power to determine the deployment and use of soldiers under Article II.'], answer:2,
  why:'The complaint about standing armies led to the Third Amendment\u2019s limits on quartering soldiers.' },
{ id:'fcle-21', src:'fcle', domain:'d3', q:'Use the passage below, from a historical document, to answer the question that follows. \u201cWe the People of the United States, in Order to form a more perfect Union, establish Justice, insure domestic Tranquility, provide for the common defence, promote the general Welfare, and secure the Blessings of Liberty to ourselves and our Posterity, do ordain and establish this Constitution for the United States of America.\u201d Which philosophical movement best reflects the ideals in the passage?',
  choices:['Transcendentalism','Reformation','Progressivism','Enlightenment'], answer:3,
  why:'Government by consent and natural rights are Enlightenment ideas.' },
{ id:'fcle-22', src:'fcle', domain:'d3', q:'Use the passage below, which was included in the Declaration of Sentiments adopted at the Seneca Falls Convention in 1848, to answer the question that follows. \u201cWe hold these truths to be self-evident: that all men and women are created equal; that they are endowed by their Creator with certain inalienable rights; that among these are life, liberty, and the pursuit of happiness.\u201d Which of the following documents influenced the aims and strategies of the authors of the Declaration of Sentiments?',
  choices:['Northwest Ordinance','Articles of Confederation','U.S. Constitution','Declaration of Independence'], answer:3,
  why:'The Declaration of Sentiments deliberately echoes the Declaration of Independence, adding \u201cand women.\u201d' },
{ id:'fcle-23', src:'fcle', domain:'d3', q:'Which political philosopher\u2019s ideas are best represented in the Declaration of Independence?',
  choices:['Thomas Hobbes','Ethan Allen','John Locke','James Madison'], answer:2,
  why:'Locke\u2019s natural rights (life, liberty, property) shape the Declaration.' },
{ id:'fcle-24', src:'fcle', domain:'d3', q:'Why did colonists living under British rule protest British tax policies?',
  choices:['The colonists claimed that the tax policies violated their political rights.','The colonists claimed that the monetary policies prohibited them from developing industries.','The colonists claimed that the commercial policies hindered westward expansion of the colonies.','The colonists claimed that the regulatory policies caused widespread criminal activity in the colonies.'], answer:0,
  why:'Colonists argued taxation without representation violated their political rights.' },
{ id:'fcle-25', src:'fcle', domain:'d3', q:'In the Mayflower Compact, Plymouth settlers pledged to unite into \u201ca civil body politic\u201d and agreed to make and abide by laws that \u201cinsured the general Good of the Colony.\u201d What founding document did this set a precedent for?',
  choices:['Declaration of Independence','U.S. Constitution','Magna Carta','Bill of Rights'], answer:1,
  why:'The Compact was an early agreement by the people to form a government, a precedent for the Constitution.' },
{ id:'fcle-26', src:'fcle', domain:'d3', q:'Which person is considered to be the principal author of the U.S. Constitution?',
  choices:['Thomas Jefferson','Richard Henry Lee','Benjamin Franklin','James Madison'], answer:3,
  why:'Madison is called the Father of the Constitution.' },
{ id:'fcle-27', src:'fcle', domain:'d3', q:'Government by the people and the separation of powers are the main principles of which founding document?',
  choices:['Bill of Rights','U.S. Constitution','Mayflower Compact','Northwest Ordinances'], answer:1,
  why:'Government by the people and separation of powers are the Constitution\u2019s main principles.' },
{ id:'fcle-28', src:'fcle', domain:'d3', q:'Use the excerpt below, from the Thirteenth Amendment, to answer the question that follows. \u201cNeither slavery nor involuntary servitude, except as a punishment for crime whereof the party shall have been duly convicted, shall exist within the United States, or any place subject to their jurisdiction.\u201d Which of the following contains a clause that may have served as an inspiration for the above language?',
  choices:['Declaration of Independence','Articles of Confederation','Northwest Ordinances','Federalist Papers'], answer:2,
  why:'The Northwest Ordinance banned slavery in the Northwest Territory; its language inspired the Thirteenth Amendment.' },
{ id:'fcle-29', src:'fcle', domain:'d3', q:'The Mayflower Compact includes a pledge to ensure that all citizens look out for the general good of the colony. Based on this, what impact has the Mayflower Compact had on modern understanding of the purpose of government in the United States?',
  choices:['The government should protect the property of influential citizens.','The government should provide equal protection under the law.','The government should advance the goals of the elite.','The government should establish religious unity.'], answer:1,
  why:'The Compact\u2019s \u201cgeneral Good\u201d points to government serving everyone: equal protection under law.' },
{ id:'fcle-30', src:'fcle', domain:'d3', q:'At the Constitutional Convention, there was a major debate between large states and small states about representation in the new Congress. This debate was resolved by the Great Compromise. What was the result of this compromise?',
  choices:['The number of citizens in a state would determine how many seats that state had in Congress, but slaves and other noncitizens would not be counted for this purpose.','Congress would have two houses, one in which state representation was based on population and one in which all states had equal representation.','The number of seats each state would have in both houses of Congress would be based on the state\u2019s population.','Congress would be made up of two houses in which all states had an equal number of representatives in each house.'], answer:1,
  why:'The Great Compromise: House seats by population, Senate seats equal per state.' },
{ id:'fcle-31', src:'fcle', domain:'d4', q:'Which of the following reflects the most important consequence of the Watergate break-in?',
  choices:['legalization of capital punishment','creation of levees around coastal cities','resignation of the president of the United States','integration of surveillance technology in society'], answer:2,
  why:'Watergate\u2019s most important consequence was President Nixon\u2019s resignation.' },
{ id:'fcle-32', src:'fcle', domain:'d4', q:'Which legislation reflects federal efforts to regulate transportation?',
  choices:['Interstate Commerce Act','Sherman Anti-Trust Act','Bland-Allison Act','Pendleton Act'], answer:0,
  why:'The Interstate Commerce Act (1887) regulated railroads: federal regulation of transportation.' },
{ id:'fcle-33', src:'fcle', domain:'d4', q:'The U.S. Supreme Court enabled which government practices to continue in its ruling in Plessy v. Ferguson?',
  choices:['prohibiting monopoly formation','segregating public facilities','establishing immigration quotas','regulating financial markets'], answer:1,
  why:'Plessy allowed \u201cseparate but equal,\u201d so segregated public facilities continued.' },
{ id:'fcle-34', src:'fcle', domain:'d4', q:'Which of the following statements regarding the Monroe Doctrine is accurate?',
  choices:['The Monroe Doctrine prohibited future European colonization in the Western Hemisphere.','Debates over the Monroe Doctrine heightened sectional divisions in the United States.','The United States used the Monroe Doctrine to justify the annexation of overseas territories.','Great Britain\u2019s opposition to the Monroe Doctrine was a major cause of the War of 1812.'], answer:0,
  why:'The Monroe Doctrine (1823) warned Europe against new colonization in the Americas.' },
{ id:'fcle-35', src:'fcle', domain:'d4', q:'By what process were eighteen-year-olds fully granted the right to vote?',
  choices:['resolution of Congress','voter initiative','Supreme Court decision','constitutional amendment'], answer:3,
  why:'The Twenty-Sixth Amendment (1971) lowered the voting age to 18.' },
{ id:'fcle-36', src:'fcle', domain:'d4', q:'Use the passage below, taken from a presidential nomination speech, to answer the question that follows. \u201cWhat do the people of America want more than anything else? To my mind, they want two things: work, . . . and with work, a reasonable measure of security . . .\u201d Based on the passage, which government program would the speaker support?',
  choices:['Great Society','Fair Deal','New Deal','Brain Trust'], answer:2,
  why:'FDR\u2019s 1932 nomination speech points to the New Deal\u2019s jobs-and-security programs.' },
{ id:'fcle-37', src:'fcle', domain:'d4', q:'In order to attract investment and business and reduce expenses, a state legislature proposes passing a law that removes the need for certain federal regulatory features relating to office and factory environments. Which legislative action would most likely cause the U.S. Supreme Court to decide that this violated the Supremacy Clause?',
  choices:['Pendleton Act','Fair Housing Act','Social Security Act','Occupational Safety and Health Act'], answer:3,
  why:'OSHA is federal workplace-safety law; a state law gutting it would clash with the Supremacy Clause.' },
{ id:'fcle-38', src:'fcle', domain:'d4', q:'Use the passage below, from a landmark Supreme Court case opinion, to answer the question that follows. \u201cSo if a law be in opposition to the constitution; if both the law and the constitution apply to a particular case, so that the court must either decide that case conformably to the law, disregarding the constitution; or conformably to the constitution, disregarding the law; the court must determine which of these conflicting rules governs the case.\u201d Which Supreme Court case established the precedent described in the opinion?',
  choices:['Bush v. Gore','Miranda v. Arizona','Marbury v. Madison','Dred Scott v. Sandford'], answer:2,
  why:'Marbury established judicial review: courts decide whether a law conflicts with the Constitution.' },
{ id:'fcle-39', src:'fcle', domain:'d4', q:'Which of the following cases resulted in a decision that undermined civil rights and liberties in prioritization of national security?',
  choices:['Regents of the University of California v. Bakke','Brown v. Board of Education','District of Columbia v. Heller','Korematsu v. United States'], answer:3,
  why:'Korematsu upheld Japanese-American internment: civil liberties set aside for claimed national security.' },
{ id:'fcle-40', src:'fcle', domain:'d4', q:'A person is charged with felony breaking and entering. During the court proceedings, the defendant requested an attorney and was denied the right to counsel. Which Supreme Court case overturned the trial court\u2019s decision, due to lack of counsel?',
  choices:['Miranda v. Arizona','Plessy v. Ferguson','McCulloch v. Maryland','Gideon v. Wainwright'], answer:3,
  why:'Gideon: the right to counsel. The trial court had denied it.' }
];

/* ---- Civics EOC, Spring 2024 released test items (FLDOE / flfast.org) ----
   Keys read from the official 2024 Test Release Support Document
   (answer key + % of Florida students answering correctly + benchmark).
   Domain is this workstream's mapping of each item to the FCLE domain it
   best practices. EXCLUDED (figure cannot be rendered from text):
   EOC 1 (bill-to-law flowchart), 26 (foreign-policy chart), 32 (1910
   political cartoon), 39 (1943 poster). */
var CIVICS_EOC_ITEMS = [
{ id:'eoc-02', src:'eoc', domain:'d2', q:'Which is one constitutional requirement to be eligible to be elected as President of the United States?',
  choices:['a resident for at least 20 years','previous government service','a member of a political party','at least 35 years of age'], answer:3, pct:83 },
{ id:'eoc-03', src:'eoc', domain:'d4', q:'The excerpt below is about the U.S. Supreme Court decision in Gideon v. Wainwright (1963). The Court held that the Sixth Amendment\u2019s guarantee of counsel is a fundamental right essential to a fair trial and, as such, applies to the states through the Due Process Clause of the Fourteenth Amendment. How does this U.S. Supreme Court decision protect individual rights?',
  choices:['It provides defendants a jury of their peers.','It allows lawyers to call witnesses for defendants.','It allows defendants to set aside fines they cannot pay.','It provides defendants legal representation if they cannot afford it.'], answer:3, pct:61 },
{ id:'eoc-04', src:'eoc', domain:'d1', q:'Which statement describes separation of powers?',
  choices:['Civil servants are not subject to political pressure.','Presidential power is not subject to congressional oversight.','Civilian authorities have control over the branches of the military.','Political authority is divided among the branches of the government.'], answer:3, pct:81 },
{ id:'eoc-05', src:'eoc', domain:'d3', q:'The excerpt below was written by Noah Webster in 1785. \u201cIn the first place, there must be a supreme power at the head of the union, vested with authority to make laws that respect the states in general and to compel obedience to these laws. Such a power must exist in every society or no man is safe.\u201d According to the excerpt, which problem did the Articles of Confederation create?',
  choices:['a lack of checks on legislative powers','a lack of powers given to state legislatures','the lack of authority to enforce congressional acts','the lack of authority to apportion congressional districts'], answer:2, pct:46 },
{ id:'eoc-06', src:'eoc', domain:'d2', q:'The excerpt below is from the Fifteenth Amendment to the U.S. Constitution. \u201cThe right of citizens of the United States to vote shall not be denied or abridged by the United States or by any State on account of race, color, or previous condition of servitude.\u201d When it was first ratified, which group of people did this amendment address?',
  choices:['Chinese immigrants','Mexican immigrants','Asian-American men','African-American men'], answer:3, pct:88 },
{ id:'eoc-07', src:'eoc', domain:'d1', q:'Which statement describes the intent of checks and balances?',
  choices:['The government receives revenue from the people.','The government receives authority from the people.','No branch of government can become too powerful.','No branch of government can apply concurrent powers.'], answer:2, pct:75 },
{ id:'eoc-08', src:'eoc', domain:'d2', q:'The diagram below illustrates the structure of courts of Florida, from highest to lowest: (1) Supreme Court; (2) District Courts of Appeal; (3) Circuit Courts; (4) County Courts. Which numbered court has only original jurisdiction?',
  choices:['1','2','3','4'], answer:3, pct:29,
  note:'Diagram rendered as a text list: Supreme Court, District Courts of Appeal, Circuit Courts, County Courts.' },
{ id:'eoc-09', src:'eoc', domain:'d4', q:'What was the main reason President Harry S. Truman went to the United Nations in response to the Communist invasion of South Korea in 1950?',
  choices:['to advance U.S. political goals in the United Nations','to justify U.S. economic support for the United Nations','to seek international support for the defense of South Korea','to ask troops to prevent a political overthrow of South Korea'], answer:2, pct:50 },
{ id:'eoc-10', src:'eoc', domain:'d2', q:'What role does the Cabinet serve at the federal level?',
  choices:['It advises the president on national issues and assists in operating the government.','It works with the political party in power to ensure members support the president\u2019s agenda.','It works with the major news organizations to ensure public support for upcoming legislation.','It advises government leaders on procedural matters and assists in the passage of legislation.'], answer:0, pct:55 },
{ id:'eoc-11', src:'eoc', domain:'d2', q:'Which statement describes a difference between the duties of state and federal governments?',
  choices:['The federal government builds roads.','The federal government mints coins.','State governments establish courts.','State governments levy taxes.'], answer:1, pct:42 },
{ id:'eoc-12', src:'eoc', domain:'d3', q:'The excerpt below is from the Declaration of Rights and Grievances of the First Continental Congress on October 14, 1774. \u201c. . . the British parliament, claiming a power of right to bind the people of America by statutes in all cases . . . imposed taxes on them . . . To these grievous acts and measures, Americans cannot submit . . . we have for the present, only resolved to pursue the following peaceable measures: (1) To enter into a non-importation, non-consumption, and non-exportation agreement or association.\u201d How did King George III respond to the action described in the excerpt?',
  choices:['He approved the colonists\u2019 decision to use a trade boycott.','He supported the election of colonial representatives to Parliament.','He ignored the colonists\u2019 demands for change in government policy.','He repealed the law declaring Parliament could pass laws for the colonies.'], answer:2, pct:60 },
{ id:'eoc-13', src:'eoc', domain:'d1', q:'The diagram below shows some activities in the political process: donate money to election campaigns; meet with members of Congress. Which title completes the diagram?',
  choices:['Ways that Corporations Influence Consumers','Ways that Citizens Support Personal Businesses','Ways that Interest Groups Influence Lawmakers','Ways that Public Officials Support Government Reforms'], answer:2, pct:49,
  note:'Diagram activities rendered as a text list.' },
{ id:'eoc-14', src:'eoc', domain:'d2', q:'The chart below compares the constitutions of the United States and Florida. U.S. Constitution: Article I Legislative, Article II Executive, Article III Judicial. Florida Constitution: Article III Legislative, Article IV Executive, Article V Judiciary. What do these two constitutions have in common?',
  choices:['They both include the sharing of powers.','They both include the separation of powers.','They both are examples of government processes.','They both are examples of government regulations.'], answer:1, pct:68,
  note:'Chart rendered as a text list.' },
{ id:'eoc-15', src:'eoc', domain:'d1', q:'The excerpt below was published in 1788. \u201cIn the . . . republic of America, the power surrendered by the people is first divided between two distinct governments . . . The different governments will control each other, at the same time that each will be controlled by itself.\u201d Which principle of government is described in this excerpt?',
  choices:['direct democracy','judicial review','rule of law','federalism'], answer:3, pct:36 },
{ id:'eoc-16', src:'eoc', domain:'d4', q:'Which action did the U.S. government take to help make the world a safer place to live?',
  choices:['It helped found the North American Free Trade Agreement (NAFTA) in 1994.','It withdrew from the International Red Cross in 1863.','It helped found the United Nations (UN) in 1945.','It withdrew from the European Union in 1993.'], answer:2, pct:60 },
{ id:'eoc-17', src:'eoc', domain:'d2', q:'The Venn diagram below compares two types of federal courts. Left circle (U.S. District Court): case begins; evidence and witnesses are presented; jury can decide. Right circle (?): case is reviewed; judges decide; decision is final. Which federal court replaces the question mark?',
  choices:['U.S. Bankruptcy Court','U.S. Territorial Court','U.S. Supreme Court','U.S. Tax Court'], answer:2, pct:86,
  note:'Venn diagram rendered as text: trial court vs. reviewing court.' },
{ id:'eoc-18', src:'eoc', domain:'d3', q:'What was the significance of Thomas Paine\u2019s pamphlet Common Sense?',
  choices:['It was a published document outlining personal rights in Great Britain.','It was an influential work calling for independence from Great Britain.','It was a popular almanac instructing colonial farmers.','It was a written framework of colonial government.'], answer:1, pct:61 },
{ id:'eoc-19', src:'eoc', domain:'d2', q:'The list of questions below is used to determine whether a candidate meets the constitutional requirements to run for a seat in the U.S. House of Representatives. What is the candidate\u2019s age? How long has the candidate been a U.S. citizen? ? Which question completes this list?',
  choices:['Which state is the candidate a resident of?','Does the candidate have a college degree?','Does the candidate have a political background?','Which branch of the U.S. Armed Forces is the candidate a veteran of?'], answer:0, pct:51 },
{ id:'eoc-20', src:'eoc', domain:'d1', q:'The diagram below shows outcomes of a civic obligation: improving roads; funding police and firefighters; maintaining public parks; funding public schools. Which title describes the civic obligation that would result in these outcomes?',
  choices:['Responsibility of Government to Enforce Laws','Role of Voting in Controlling Government','Role of Taxation in Providing Services','Importance of Education in Society'], answer:2, pct:69,
  note:'Diagram outcomes rendered as a text list.' },
{ id:'eoc-21', src:'eoc', domain:'d1', q:'The list below describes types of local governments. The U.S. Census Bureau reported that in 2012 there were 89,004 local governments in the United States: 3,031 counties; 19,522 municipalities; 16,364 townships; 37,203 special districts; 12,884 independent school districts. Which generalization can be made about governments in the United States based on this list?',
  choices:['Local governments collect more taxes than the federal government does.','Local governments serve fewer people than the federal government does.','The federal government has many more full-time employees than local governments do.','The federal government has less direct interaction with the people than local governments do.'], answer:3, pct:46 },
{ id:'eoc-22', src:'eoc', domain:'d2', q:'The diagram below describes a political process: A vacancy occurs for the position of Secretary of Commerce. The president nominates an individual to serve. ? Which statement completes the diagram?',
  choices:['The Senate votes to confirm or deny the appointment.','The federal courts vote to confirm or deny the appointment.','The state governors vote to confirm or deny the appointment.','The House of Representatives votes to confirm or deny the appointment.'], answer:0, pct:51,
  note:'Diagram steps rendered as a text list.' },
{ id:'eoc-23', src:'eoc', domain:'d3', q:'The timeline below details a series of events that occurred in the American colonies: 1770 British soldiers fire on a crowd of colonists protesting the soldiers\u2019 presence in Boston; 1773 Colonists protest the Tea Act by dumping tea into Boston Harbor; 1775 Shots are fired between the British army and the colonists at Lexington and Concord in Massachusetts. Based on this timeline, which conclusion can be drawn about English policies for colonial rule?',
  choices:['English policies attempted to provoke the colonists into a war against the king.','English policies compelled the colonists to acknowledge the sovereignty of the king.','English policies were unable to address the economic downturn experienced by the colonies.','English policies were unable to peacefully resolve the growing political tensions in the colonies.'], answer:3, pct:47,
  note:'Timeline rendered as a text list.' },
{ id:'eoc-24', src:'eoc', domain:'d2', q:'Which situation is an example of double jeopardy?',
  choices:['A person is put on trial without a lawyer and found guilty.','A person is found guilty after a trial and convicted of multiple crimes.','A person is found guilty after a trial and receives an unreasonable sentence.','A person is put on trial and found guilty of a crime for which he or she has already been tried.'], answer:3 },
{ id:'eoc-25', src:'eoc', domain:'d1', q:'How does a federal system of government differ from a unitary system?',
  choices:['The central government passes laws in a federal system.','States hold some government powers in a federal system.','The central government collects taxes in a federal system.','Voters elect some government leaders in a federal system.'], answer:1 },
{ id:'eoc-27', src:'eoc', domain:'d1', q:'Why are people required to pass a U.S. citizenship test as part of the naturalization process?',
  choices:['to create a safer society','to create a healthier society','to encourage a more informed citizenry','to encourage a more privileged citizenry'], answer:2 },
{ id:'eoc-28', src:'eoc', domain:'d1', q:'The photograph below was taken during the March on Washington for Jobs and Freedom in 1963. Based on this photograph, which generalization can be made about how participating in this type of activity influences government?',
  choices:['Participation demonstrates public concerns to elected officials.','Participation restricts civil rights through organized assemblies.','Participation discourages multiple perspectives about pending legislation.','Participation increases money spent on advertising during election campaigns.'], answer:0,
  note:'The event is named in the stem; the photograph itself is not reproduced.' },
{ id:'eoc-29', src:'eoc', domain:'d1', q:'The excerpt below is from President Abraham Lincoln\u2019s Gettysburg Address. \u201c. . . government of the people by the people for the people . . .\u201d Which form of government does this excerpt describe?',
  choices:['autocratic','communist','oligarchy','republic'], answer:3 },
{ id:'eoc-30', src:'eoc', domain:'d1', q:'The excerpt below is from a speech delivered by Alexander Hamilton in 1788. \u201cGood constitutions are formed upon a comparison of the liberty of the individual with the strength of government: If the tone of either be too high, the other will be weakened too much.\u201d How is Hamilton\u2019s opinion evident in the U.S. Constitution?',
  choices:['by protecting individuals from strong leaders','by sheltering government from social influences','by joining the powers of individuals and government','by balancing the powers of individuals and government'], answer:3 },
{ id:'eoc-31', src:'eoc', domain:'d4', q:'Which action is an example of a foreign-policy decision?',
  choices:['Congress passes a bill establishing Italian heritage month.','Congress approves funds to modernize housing on a military base in Florida.','The State Department honors a former U.S. ambassador to India with a Distinguished Service Award.','The State Department issues a U.S. presidential permit for a bridge to be built from Michigan to Canada.'], answer:3 },
{ id:'eoc-33', src:'eoc', domain:'d3', q:'Which document was an agreement by early American settlers that provided for self-government?',
  choices:['The U.S. Constitution','The Mayflower Compact','The Articles of Confederation','The Declaration of Independence'], answer:1 },
{ id:'eoc-34', src:'eoc', domain:'d2', q:'The excerpt below is from Article II of the U.S. Constitution. Article II, Section 4: \u201cThe President, Vice President and all civil Officers of the United States, shall be removed from Office on Impeachment for, and Conviction of, Treason, Bribery, or other high Crimes and Misdemeanors.\u201d How has the excerpt affected society in the United States?',
  choices:['No one is outside the law.','No one is without legal representation.','Everyone is subject to a grand jury indictment.','Everyone is guaranteed equal representation in government.'], answer:0 },
{ id:'eoc-35', src:'eoc', domain:'d1', q:'The scenario below describes a local problem. (1) A storm destroys the bleachers at the local high school\u2019s football field. (2) The school board announces that it does not have the funds to replace the bleachers. (3) Student leaders announce their desire to have the bleachers replaced. (4) ? (5) Students attend a town council meeting to discuss the replacement of the bleachers. (6) The town council votes to fund replacement of the bleachers. Which course of action should replace the question mark?',
  choices:['Students call on athletes to boycott practices.','Students collect signatures on a petition.','Students organize a boycott of classes.','Students disrupt a public meeting.'], answer:1 },
{ id:'eoc-36', src:'eoc', domain:'d2', q:'Which statement describes a difference between civil law and criminal law?',
  choices:['Only civil cases can be appealed to the highest court.','Criminal cases involve offenses harmful to the public.','Civil cases involve offenses punishable by jail time.','Only criminal cases are ruled on by a jury.'], answer:1 },
{ id:'eoc-37', src:'eoc', domain:'d3', q:'The actions described below are from the Declaration of Independence. \u201cHe has called together legislative bodies at places unusual, uncomfortable, and distant . . . He has dissolved Representative Houses repeatedly . . .\u201d How did these actions affect the colonists?',
  choices:['Colonists were unable to pay their taxes.','Colonists were unable to petition the king.','Colonists were unable to participate in their government.','Colonists were unable to play a part in community service.'], answer:2 },
{ id:'eoc-38', src:'eoc', domain:'d2', q:'How was the demand for women\u2019s suffrage settled?',
  choices:['A petition was addressed to the U.S. Supreme Court.','An amendment was added to the U.S. Constitution.','The U.S. President issued an executive order.','The U.S. Congress passed a law.'], answer:1 },
{ id:'eoc-40', src:'eoc', domain:'d4', q:'The passage below describes an event from the 1940s. In 1947, the House Committee on Un-American Activities held hearings regarding suspected communist propaganda in Hollywood films. A group of ten writers and directors labeled \u201cunfriendly witnesses\u201d refused to answer the question \u201cAre you now or have you ever been a member of the Communist Party?\u201d or name the names of other possible Communist Party members. They became known as the Hollywood Ten. Which protection from the Bill of Rights did the Hollywood Ten attempt to use during these hearings?',
  choices:['No person shall be compelled to testify against himself or herself.','The accused shall be confronted with the witnesses against him or her.','No person shall be subject for the same offense to be twice put in jeopardy.','The accused shall have the compulsory process for obtaining witnesses in his or her favor.'], answer:0 },
{ id:'eoc-41', src:'eoc', domain:'d2', q:'The diagram below illustrates a process outlined in the U.S. Constitution: an amendment may be proposed by a two-thirds majority of each house of Congress or by a national convention called by Congress at the request of two-thirds of the state legislatures; it is ratified by three-fourths of the state legislatures or by three-fourths of the state conventions. Which title describes this process?',
  choices:['The Amendment Process','The Nomination Process','The Lawmaking Process','The Appellate Process'], answer:0, pct:54,
  note:'Amendment-process table rendered as a text list.' },
{ id:'eoc-42', src:'eoc', domain:'d4', q:'Which constitutional issue is associated with the 1966 U.S. Supreme Court case of Miranda v. Arizona?',
  choices:['rights of the government','rights of the accused','freedom of religion','freedom of speech'], answer:1, pct:58 },
{ id:'eoc-43', src:'eoc', domain:'d2', q:'Why do both the U.S. President and the U.S. Senate have the power to approve judges to the federal courts?',
  choices:['to ensure that the branches work together','to expand the power of the executive branch','to increase the power of the legislative branch','to ensure that the branches seek voter support'], answer:0, pct:64 },
{ id:'eoc-44', src:'eoc', domain:'d4', q:'The information below is about the Marshall Plan. When World War II ended in 1945, Europe lay in ruins. To meet this emergency, Secretary of State George Marshall proposed that European nations create a plan for their economic reconstruction and that the United States provide economic assistance. Congress passed the Economic Cooperation Act of 1948, and on April 3, 1948, President Truman signed the act that became known as the Marshall Plan. Which was a long-term result of the Marshall Plan on these European countries?',
  choices:['Many have economies that are dependent on the United States.','Many have been strong allies of the United States.','Most have been strong supporters of communists.','Most have parliamentary governments.'], answer:1, pct:52 },
{ id:'eoc-45', src:'eoc', domain:'d3', q:'During the ratification process, which complaint did the Anti-Federalists have with the U.S. Constitution?',
  choices:['It failed to protect individual rights.','It failed to recognize regional differences.','It failed to provide for fair local representation.','It failed to create a strong central government.'], answer:0, pct:46 },
{ id:'eoc-46', src:'eoc', domain:'d4', q:'Why is it important to understand that U.S. domestic and foreign policies can be closely linked?',
  choices:['Many U.S. government regulations influence both national and international businesses.','Many U.S. government decisions influence both national and international actions.','Many U.S. government laws involve both national and international procedures.','Many U.S. government actions involve both national and international citizens.'], answer:1, pct:45 },
{ id:'eoc-47', src:'eoc', domain:'d1', q:'The excerpt below was published by Montesquieu in 1748. \u201cWhen the legislative and executive powers are united in the same person . . . there can be no liberty . . . Again, there is no liberty, if the power of judging be not separated from the legislative and executive powers.\u201d How did these ideas influence the writers of the U.S. Constitution?',
  choices:['The Constitution establishes a two-house legislature.','The Constitution grants executive power over foreign policy.','The Constitution makes the legislature the strongest branch of government.','The Constitution distributes power among the three branches of government.'], answer:3, pct:68 },
{ id:'eoc-48', src:'eoc', domain:'d2', q:'Which purpose of the government as stated in the Preamble to the U.S. Constitution influenced the creation of a national court system?',
  choices:['establish justice','insure domestic tranquility','promote the general welfare','secure the blessings of liberty'], answer:0, pct:61 }
];

/* All multiple-choice items in one pool, for practice-run composition. */
var FCLE_ALL_MC = FCLE_SAMPLE_ITEMS.concat(CIVICS_EOC_ITEMS);

/* ---- USCIS 100 Civics Questions (2008 test, rev. 01/19) ----
   Flashcard shape: { n, q, a:[accepted answers], d (FCLE domain),
   vol (only when the answer changes with elections/appointments:
   the note tells the student to check the current officeholder) }.
   Current-officeholder answers were verified Dec 10, 2026; see README.
   Q43 (Florida governor) is the one that WILL change before Summer
   2027 study: Gov. DeSantis's term ends January 2027. */
var USCIS_100 = [
{ n:1, q:'What is the supreme law of the land?', a:['the Constitution'], d:'d1' },
{ n:2, q:'What does the Constitution do?', a:['sets up the government','defines the government','protects basic rights of Americans'], d:'d1' },
{ n:3, q:'The idea of self-government is in the first three words of the Constitution. What are these words?', a:['We the People'], d:'d1' },
{ n:4, q:'What is an amendment?', a:['a change (to the Constitution)','an addition (to the Constitution)'], d:'d1' },
{ n:5, q:'What do we call the first ten amendments to the Constitution?', a:['the Bill of Rights'], d:'d1' },
{ n:6, q:'What is one right or freedom from the First Amendment?', a:['speech','religion','assembly','press','petition the government'], d:'d1' },
{ n:7, q:'How many amendments does the Constitution have?', a:['twenty-seven (27)'], d:'d1' },
{ n:8, q:'What did the Declaration of Independence do?', a:['announced our independence (from Great Britain)','declared our independence (from Great Britain)','said that the United States is free (from Great Britain)'], d:'d1' },
{ n:9, q:'What are two rights in the Declaration of Independence?', a:['life','liberty','pursuit of happiness'], d:'d1' },
{ n:10, q:'What is freedom of religion?', a:['You can practice any religion, or not practice a religion.'], d:'d1' },
{ n:11, q:'What is the economic system in the United States?', a:['capitalist economy','market economy'], d:'d1' },
{ n:12, q:'What is the \u201crule of law\u201d?', a:['Everyone must follow the law.','Leaders must obey the law.','Government must obey the law.','No one is above the law.'], d:'d1' },
{ n:13, q:'Name one branch or part of the government.', a:['Congress','legislative','President','executive','the courts','judicial'], d:'d2' },
{ n:14, q:'What stops one branch of government from becoming too powerful?', a:['checks and balances','separation of powers'], d:'d2' },
{ n:15, q:'Who is in charge of the executive branch?', a:['the President'], d:'d2' },
{ n:16, q:'Who makes federal laws?', a:['Congress','Senate and House (of Representatives)','(U.S. or national) legislature'], d:'d2' },
{ n:17, q:'What are the two parts of the U.S. Congress?', a:['the Senate and House (of Representatives)'], d:'d2' },
{ n:18, q:'How many U.S. Senators are there?', a:['one hundred (100)'], d:'d2' },
{ n:19, q:'We elect a U.S. Senator for how many years?', a:['six (6)'], d:'d2' },
{ n:20, q:'Who is one of your state\u2019s U.S. Senators now?', a:['Rick Scott','Ashley Moody'], d:'d2',
  vol:'Verified Dec 10, 2026. Florida\u2019s senators are Rick Scott and Ashley Moody; check again before the exam, since senators change by election.' },
{ n:21, q:'The House of Representatives has how many voting members?', a:['four hundred thirty-five (435)'], d:'d2' },
{ n:22, q:'We elect a U.S. Representative for how many years?', a:['two (2)'], d:'d2' },
{ n:23, q:'Name your U.S. Representative.', a:['Jimmy Patronis (Florida District 1)'], d:'d2',
  vol:'Verified Dec 10, 2026: Pensacola is in Florida\u2019s 1st congressional district, represented by Jimmy Patronis. Confirm your district by address before the exam.' },
{ n:24, q:'Who does a U.S. Senator represent?', a:['all people of the state'], d:'d2' },
{ n:25, q:'Why do some states have more Representatives than other states?', a:['(because of) the state\u2019s population','(because) they have more people'], d:'d2' },
{ n:26, q:'We elect a President for how many years?', a:['four (4)'], d:'d2' },
{ n:27, q:'In what month do we vote for President?', a:['November'], d:'d2' },
{ n:28, q:'What is the name of the President of the United States now?', a:['Donald J. Trump'], d:'d2',
  vol:'Verified Dec 10, 2026. President Trump\u2019s term runs through January 20, 2029.' },
{ n:29, q:'What is the name of the Vice President of the United States now?', a:['JD Vance'], d:'d2',
  vol:'Verified Dec 10, 2026. Vice President Vance\u2019s term runs through January 20, 2029.' },
{ n:30, q:'If the President can no longer serve, who becomes President?', a:['the Vice President'], d:'d2' },
{ n:31, q:'If both the President and the Vice President can no longer serve, who becomes President?', a:['the Speaker of the House'], d:'d2' },
{ n:32, q:'Who is the Commander in Chief of the military?', a:['the President'], d:'d2' },
{ n:33, q:'Who signs bills to become laws?', a:['the President'], d:'d2' },
{ n:34, q:'Who vetoes bills?', a:['the President'], d:'d2' },
{ n:35, q:'What does the President\u2019s Cabinet do?', a:['advises the President'], d:'d2' },
{ n:36, q:'What are two Cabinet-level positions?', a:['Secretary of Agriculture','Secretary of Commerce','Secretary of Defense','Secretary of Education','Secretary of Energy','Secretary of Health and Human Services','Secretary of Homeland Security','Secretary of Housing and Urban Development','Secretary of the Interior','Secretary of Labor','Secretary of State','Secretary of Transportation','Secretary of the Treasury','Secretary of Veterans Affairs','Attorney General','Vice President'], d:'d2' },
{ n:37, q:'What does the judicial branch do?', a:['reviews laws','explains laws','resolves disputes (disagreements)','decides if a law goes against the Constitution'], d:'d2' },
{ n:38, q:'What is the highest court in the United States?', a:['the Supreme Court'], d:'d2' },
{ n:39, q:'How many justices are on the Supreme Court?', a:['nine (9)'], d:'d2' },
{ n:40, q:'Who is the Chief Justice of the United States now?', a:['John Roberts (John G. Roberts, Jr.)'], d:'d2',
  vol:'Verified Dec 10, 2026. Chief Justice Roberts has served since 2005; confirm before the exam.' },
{ n:41, q:'Under our Constitution, some powers belong to the federal government. What is one power of the federal government?', a:['to print money','to declare war','to create an army','to make treaties'], d:'d2' },
{ n:42, q:'Under our Constitution, some powers belong to the states. What is one power of the states?', a:['provide schooling and education','provide protection (police)','provide safety (fire departments)','give a driver\u2019s license','approve zoning and land use'], d:'d2' },
{ n:43, q:'Who is the Governor of your state now?', a:['Ron DeSantis'], d:'d2',
  vol:'CHECK BEFORE STUDYING: Gov. DeSantis\u2019s term ends in January 2027. Florida elected a new governor on November 3, 2026, who takes office in January 2027. Do not study this name as-is in Summer 2027; look up the current governor first.' },
{ n:44, q:'What is the capital of your state?', a:['Tallahassee'], d:'d2' },
{ n:45, q:'What are the two major political parties in the United States?', a:['Democratic and Republican'], d:'d2' },
{ n:46, q:'What is the political party of the President now?', a:['Republican'], d:'d2',
  vol:'Verified Dec 10, 2026. President Trump is a Republican.' },
{ n:47, q:'What is the name of the Speaker of the House of Representatives now?', a:['Mike Johnson'], d:'d2',
  vol:'CHECK BEFORE STUDYING: Mike Johnson was Speaker of the 119th Congress. The 120th Congress elects a Speaker in January 2027; verify the name before Summer 2027 study.' },
{ n:48, q:'There are four amendments to the Constitution about who can vote. Describe one of them.', a:['Citizens eighteen (18) and older (can vote).','You don\u2019t have to pay (a poll tax) to vote.','Any citizen can vote. (Women and men can vote.)','A male citizen of any race (can vote).'], d:'d1' },
{ n:49, q:'What is one responsibility that is only for United States citizens?', a:['serve on a jury','vote in a federal election'], d:'d1' },
{ n:50, q:'Name one right only for United States citizens.', a:['vote in a federal election','run for federal office'], d:'d1' },
{ n:51, q:'What are two rights of everyone living in the United States?', a:['freedom of expression','freedom of speech','freedom of assembly','freedom to petition the government','freedom of religion','the right to bear arms'], d:'d1' },
{ n:52, q:'What do we show loyalty to when we say the Pledge of Allegiance?', a:['the United States','the flag'], d:'d1' },
{ n:53, q:'What is one promise you make when you become a United States citizen?', a:['give up loyalty to other countries','defend the Constitution and laws of the United States','obey the laws of the United States','serve in the U.S. military (if needed)','serve (do important work for) the nation (if needed)','be loyal to the United States'], d:'d1' },
{ n:54, q:'How old do citizens have to be to vote for President?', a:['eighteen (18) and older'], d:'d1' },
{ n:55, q:'What are two ways that Americans can participate in their democracy?', a:['vote','join a political party','help with a campaign','join a civic group','join a community group','give an elected official your opinion on an issue','call Senators and Representatives','publicly support or oppose an issue or policy','run for office','write to a newspaper'], d:'d1' },
{ n:56, q:'When is the last day you can send in federal income tax forms?', a:['April 15'], d:'d1' },
{ n:57, q:'When must all men register for the Selective Service?', a:['at age eighteen (18)','between eighteen (18) and twenty-six (26)'], d:'d1' }
];

/* USCIS 58-100 appended to the same array (split across writes only). */
USCIS_100.push(
{ n:58, q:'What is one reason colonists came to America?', a:['freedom','political liberty','religious freedom','economic opportunity','practice their religion','escape persecution'], d:'d3' },
{ n:59, q:'Who lived in America before the Europeans arrived?', a:['American Indians','Native Americans'], d:'d3' },
{ n:60, q:'What group of people was taken to America and sold as slaves?', a:['Africans','people from Africa'], d:'d3' },
{ n:61, q:'Why did the colonists fight the British?', a:['because of high taxes (taxation without representation)','because the British army stayed in their houses (boarding, quartering)','because they didn\u2019t have self-government'], d:'d3' },
{ n:62, q:'Who wrote the Declaration of Independence?', a:['(Thomas) Jefferson'], d:'d3' },
{ n:63, q:'When was the Declaration of Independence adopted?', a:['July 4, 1776'], d:'d3' },
{ n:64, q:'There were 13 original states. Name three.', a:['New Hampshire','Massachusetts','Rhode Island','Connecticut','New York','New Jersey','Pennsylvania','Delaware','Maryland','Virginia','North Carolina','South Carolina','Georgia'], d:'d3' },
{ n:65, q:'What happened at the Constitutional Convention?', a:['The Constitution was written.','The Founding Fathers wrote the Constitution.'], d:'d3' },
{ n:66, q:'When was the Constitution written?', a:['1787'], d:'d3' },
{ n:67, q:'The Federalist Papers supported the passage of the U.S. Constitution. Name one of the writers.', a:['(James) Madison','(Alexander) Hamilton','(John) Jay','Publius'], d:'d3' },
{ n:68, q:'What is one thing Benjamin Franklin is famous for?', a:['U.S. diplomat','oldest member of the Constitutional Convention','first Postmaster General of the United States','writer of \u201cPoor Richard\u2019s Almanac\u201d','started the first free libraries'], d:'d3' },
{ n:69, q:'Who is the \u201cFather of Our Country\u201d?', a:['(George) Washington'], d:'d3' },
{ n:70, q:'Who was the first President?', a:['(George) Washington'], d:'d3' },
{ n:71, q:'What territory did the United States buy from France in 1803?', a:['the Louisiana Territory','Louisiana'], d:'d3' },
{ n:72, q:'Name one war fought by the United States in the 1800s.', a:['War of 1812','Mexican-American War','Civil War','Spanish-American War'], d:'d3' },
{ n:73, q:'Name the U.S. war between the North and the South.', a:['the Civil War','the War between the States'], d:'d3' },
{ n:74, q:'Name one problem that led to the Civil War.', a:['slavery','economic reasons','states\u2019 rights'], d:'d3' },
{ n:75, q:'What was one important thing that Abraham Lincoln did?', a:['freed the slaves (Emancipation Proclamation)','saved (or preserved) the Union','led the United States during the Civil War'], d:'d3' },
{ n:76, q:'What did the Emancipation Proclamation do?', a:['freed the slaves','freed slaves in the Confederacy','freed slaves in the Confederate states','freed slaves in most Southern states'], d:'d3' },
{ n:77, q:'What did Susan B. Anthony do?', a:['fought for women\u2019s rights','fought for civil rights'], d:'d3' },
{ n:78, q:'Name one war fought by the United States in the 1900s.', a:['World War I','World War II','Korean War','Vietnam War','(Persian) Gulf War'], d:'d4' },
{ n:79, q:'Who was President during World War I?', a:['(Woodrow) Wilson'], d:'d4' },
{ n:80, q:'Who was President during the Great Depression and World War II?', a:['(Franklin) Roosevelt'], d:'d4' },
{ n:81, q:'Who did the United States fight in World War II?', a:['Japan, Germany, and Italy'], d:'d4' },
{ n:82, q:'Before he was President, Eisenhower was a general. What war was he in?', a:['World War II'], d:'d4' },
{ n:83, q:'During the Cold War, what was the main concern of the United States?', a:['Communism'], d:'d4' },
{ n:84, q:'What movement tried to end racial discrimination?', a:['civil rights (movement)'], d:'d4' },
{ n:85, q:'What did Martin Luther King, Jr. do?', a:['fought for civil rights','worked for equality for all Americans'], d:'d4' },
{ n:86, q:'What major event happened on September 11, 2001, in the United States?', a:['Terrorists attacked the United States.'], d:'d4' },
{ n:87, q:'Name one American Indian tribe in the United States.', a:['Cherokee','Navajo','Sioux','Chippewa','Choctaw','Pueblo','Apache','Iroquois','Creek','Blackfeet','Seminole','Cheyenne','Arawak','Shawnee','Mohegan','Huron','Oneida','Lakota','Crow','Teton','Hopi','Inuit'], d:'d4' },
{ n:88, q:'Name one of the two longest rivers in the United States.', a:['Missouri (River)','Mississippi (River)'], d:'d1' },
{ n:89, q:'What ocean is on the West Coast of the United States?', a:['Pacific (Ocean)'], d:'d1' },
{ n:90, q:'What ocean is on the East Coast of the United States?', a:['Atlantic (Ocean)'], d:'d1' },
{ n:91, q:'Name one U.S. territory.', a:['Puerto Rico','U.S. Virgin Islands','American Samoa','Northern Mariana Islands','Guam'], d:'d1' },
{ n:92, q:'Name one state that borders Canada.', a:['Maine','New Hampshire','Vermont','New York','Pennsylvania','Ohio','Michigan','Minnesota','North Dakota','Montana','Idaho','Washington','Alaska'], d:'d1' },
{ n:93, q:'Name one state that borders Mexico.', a:['California','Arizona','New Mexico','Texas'], d:'d1' },
{ n:94, q:'What is the capital of the United States?', a:['Washington, D.C.'], d:'d1' },
{ n:95, q:'Where is the Statue of Liberty?', a:['New York (Harbor)','Liberty Island'], d:'d1' },
{ n:96, q:'Why does the flag have 13 stripes?', a:['because there were 13 original colonies','because the stripes represent the original colonies'], d:'d1' },
{ n:97, q:'Why does the flag have 50 stars?', a:['because there is one star for each state','because each star represents a state','because there are 50 states'], d:'d1' },
{ n:98, q:'What is the name of the national anthem?', a:['The Star-Spangled Banner'], d:'d1' },
{ n:99, q:'When do we celebrate Independence Day?', a:['July 4'], d:'d1' },
{ n:100, q:'Name two national U.S. holidays.', a:['New Year\u2019s Day','Martin Luther King, Jr. Day','Presidents\u2019 Day','Memorial Day','Independence Day','Labor Day','Columbus Day','Veterans Day','Thanksgiving','Christmas'], d:'d1' }
);

/* ---- DOMAIN STUDY CARDS (from the FLDOE Supplemental Guide) ----
   Not questions. Short factual cards: what to know about each founding
   document, each landmark case the guide names, and the legislation /
   executive-action categories the guide lists. All documents quoted are
   public domain; excerpts are short. */
var FCLE_STUDY_DOCS = [
{ doc:'Magna Carta (1215)', d:'d3', points:['English barons forced King John to accept limits on royal power.','Ideas carried forward: rule of law, due process, no taxation without consent.','The guide lists it as an influence on the founding documents.'] },
{ doc:'Mayflower Compact (1620)', d:'d3', points:['Plymouth settlers agreed to form a \u201ccivil body politic\u201d and make laws for the \u201cgeneral Good.\u201d','First written agreement for self-government in America.','Know it for FCLE items like fcle-25 and fcle-29.'] },
{ doc:'English Bill of Rights (1689)', d:'d3', points:['Limited the English monarch: no standing army in peacetime without Parliament, no excessive bail or cruel punishment, free elections to Parliament.','Its phrases show up in the U.S. Bill of Rights, especially the Third and Eighth Amendments.'] },
{ doc:'Common Sense (1776)', d:'d3', points:['Thomas Paine\u2019s pamphlet arguing plainly for independence from Britain.','It moved public opinion toward independence; know its significance (see eoc-18).'] },
{ doc:'Virginia Declaration of Rights (1776)', d:'d3', points:['George Mason: all men are by nature equally free, with rights to life, liberty, and property.','A direct model for the Declaration of Independence and the Bill of Rights.'] },
{ doc:'Declaration of Independence (1776)', d:'d3', points:['\u201cWe hold these truths to be self-evident, that all men are created equal, that they are endowed by their Creator with certain unalienable Rights, that among these are Life, Liberty and the pursuit of Happiness.\u201d','Enlightenment ideas: natural rights (Locke), consent of the governed, the right to alter or abolish a government that destroys those rights.','The list of grievances against the king explains the break; several grievances reappear as protections in the Constitution and Bill of Rights (see fcle-20).'] },
{ doc:'Constitution of Massachusetts (1780)', d:'d3', points:['Written by John Adams; the oldest written constitution still in use.','Influenced the U.S. Constitution\u2019s structure: a bill of rights, separation of powers, and an independent judiciary.'] },
{ doc:'Articles of Confederation (1781)', d:'d3', points:['First U.S. government: a loose league of states with a weak central government.','Weaknesses: no power to tax, no power to enforce laws, no national court, amendments required all 13 states.','Those weaknesses are why the Constitution was written (see eoc-05).'] },
{ doc:'Northwest Ordinances (1784, 1785, 1787)', d:'d3', points:['Set up how new states would join the Union (equal footing) and banned slavery in the Northwest Territory.','The slavery ban\u2019s language inspired the Thirteenth Amendment (see fcle-28).'] },
{ doc:'Federalist Papers No. 10, No. 14, No. 31, No. 39, No. 51', d:'d3', points:['No. 10 (Madison): a large republic controls factions by multiplying interests.','No. 14 (Madison): a republic can work over a large territory.','No. 31 (Hamilton): the federal government needs its own taxing power.','No. 39 (Madison): the government is partly federal, partly national.','No. 51 (Madison): \u201cAmbition must be made to counteract ambition\u201d; separation of powers and checks and balances.','The guide names these five; know each author and central argument. Other Federalist papers may appear, but context is provided on the test.'] },
{ doc:'Anti-Federalist Papers (e.g., Brutus 1)', d:'d3', points:['Argued the Constitution gave the central government too much power and lacked a bill of rights.','Their complaint (no protection for individual rights) is why the Bill of Rights was added (see eoc-45).'] },
{ doc:'U.S. Constitution (1787)', d:'d3', points:['Preamble: \u201cWe the People\u201d ordain the Constitution to form a more perfect Union, establish Justice, insure domestic Tranquility, provide for the common defence, promote the general Welfare, and secure the Blessings of Liberty.','Article I: legislative (Congress). Article II: executive (President). Article III: judicial (courts). Article IV: states and full faith and credit. Article V: amendment process. Article VI: Supremacy Clause. Article VII: ratification.','Great Compromise: House by population, Senate equal per state.'] },
{ doc:'Bill of Rights (1791)', d:'d3', points:['First ten amendments. 1st: speech, religion, press, assembly, petition. 2nd: bear arms. 3rd: no quartering soldiers. 4th: searches and seizures. 5th: due process, self-incrimination, double jeopardy, takings. 6th: speedy public trial, counsel. 7th: jury in civil cases. 8th: no excessive bail or cruel punishment. 9th: rights retained by the people. 10th: powers reserved to states/the people.','Selective incorporation: the Fourteenth Amendment\u2019s Due Process Clause applies most Bill of Rights protections to the states (Gideon, Mapp, McDonald).'] }
];

/* Landmark cases named in the Supplemental Guide (26), with the holding in
   one line each. Roe v. Wade carries a note: Dobbs v. Jackson (2022)
   overturned it; the guide (2022) still lists Roe, so a 2027 student
   must know both the original holding and that it no longer stands. */
var FCLE_STUDY_CASES = [
{ c:'Marbury v. Madison (1803)', h:'Established judicial review: courts can strike down laws that conflict with the Constitution.' },
{ c:'McCulloch v. Maryland (1819)', h:'Implied powers (Necessary and Proper Clause); a state cannot tax a federal institution; federal law is supreme.' },
{ c:'Dred Scott v. Sandford (1857)', h:'Enslaved people were not U.S. citizens and Congress could not ban slavery in the territories; the Missouri Compromise was struck down.' },
{ c:'Plessy v. Ferguson (1896)', h:'\u201cSeparate but equal\u201d was allowed; segregation of public facilities continued until Brown.' },
{ c:'Schenck v. U.S. (1919)', h:'Speech creating a \u201cclear and present danger\u201d can be limited; upheld the Espionage Act in wartime.' },
{ c:'Korematsu v. United States (1944)', h:'Upheld Japanese-American internment during World War II; civil liberties set aside for claimed national security.' },
{ c:'Brown v. Board of Education (1954)', h:'School segregation is unconstitutional; overturned Plessy in public schools.' },
{ c:'Mapp v. Ohio (1961)', h:'Evidence from an illegal search cannot be used in state court (exclusionary rule applied to the states).' },
{ c:'Baker v. Carr (1962)', h:'Redistricting cases can be decided by federal courts; path to \u201cone person, one vote.\u201d' },
{ c:'Engel v. Vitale (1962)', h:'State-led prayer in public schools violates the Establishment Clause.' },
{ c:'Gideon v. Wainwright (1963)', h:'Right to an attorney for defendants who cannot afford one; applies to the states through the Fourteenth Amendment.' },
{ c:'Miranda v. Arizona (1966)', h:'People in custody must be told their rights (remain silent, attorney) before questioning; rights of the accused.' },
{ c:'Tinker v. Des Moines (1969)', h:'Students keep free-speech rights at school; symbolic speech (armbands) is protected unless it disrupts learning.' },
{ c:'New York Times v. United States (1971)', h:'The government could not block publication of the Pentagon Papers; prior restraint is almost never allowed.' },
{ c:'Wisconsin v. Yoder (1972)', h:'Amish parents could not be forced to send children to school past 8th grade; free exercise of religion.' },
{ c:'Roe v. Wade (1973)', h:'Recognized a constitutional right to abortion under the right to privacy. NOTE: Dobbs v. Jackson Women\u2019s Health Organization (2022) overturned Roe; abortion regulation returned to the states. Know both.' },
{ c:'United States v. Nixon (1974)', h:'Executive privilege is not absolute; the president had to turn over the Watergate tapes.' },
{ c:'Regents of the University of California v. Bakke (1978)', h:'Racial quotas in admissions are unconstitutional, but race could be one factor among many.' },
{ c:'Hazelwood v. Kuhlmeier (1988)', h:'Schools can limit school-sponsored student speech (school newspaper) for legitimate educational reasons.' },
{ c:'Texas v. Johnson (1989)', h:'Burning the flag is protected symbolic speech under the First Amendment.' },
{ c:'Shaw v. Reno (1993)', h:'Redistricting mainly by race can violate the Equal Protection Clause (racial gerrymandering).' },
{ c:'U.S. v. Lopez (1995)', h:'The Commerce Clause has limits; the Gun-Free School Zones Act went beyond federal power.' },
{ c:'Bush v. Gore (2000)', h:'The Florida recount was halted under the Equal Protection Clause; decided the 2000 presidential election.' },
{ c:'District of Columbia v. Heller (2008)', h:'The Second Amendment protects an individual right to keep and bear arms.' },
{ c:'McDonald v. Chicago (2010)', h:'The Second Amendment applies to the states through the Fourteenth Amendment (incorporation).' },
{ c:'Citizens United v. FEC (2010)', h:'Corporate spending on political campaigns is protected speech under the First Amendment.' }
];

/* Legislation and executive-action categories from the Supplemental Guide. */
var FCLE_STUDY_LAWS = [
{ group:'Conflicts and compromises', items:['Compromise of 1850','Kansas-Nebraska Act (1854)'] },
{ group:'Territorial expansion; structure and function of government', items:['Homestead Act (1862)','Pendleton Act (1883)'] },
{ group:'Expansion or restriction of civil rights and liberties', items:['Civil Rights Acts (19th-21st centuries)','Alien and Sedition Acts (1798)','USA PATRIOT Act (2001)'] },
{ group:'Social programs', items:['New Deal-related acts','Great Society-related acts','Patient Protection and Affordable Care Act (2010)'] },
{ group:'Environmental protections', items:['Clean Air Act (1970)'] },
{ group:'Presidential and war powers', items:['Tonkin Gulf Resolution (1964)','Interstate Commerce Act (1887) — federal regulation of transportation','Occupational Safety and Health Act (1970) — federal workplace safety; a state law gutting it would clash with the Supremacy Clause'] }
];
var FCLE_STUDY_EXEC = [
{ group:'Foreign policy', items:['Treaties ending wars, e.g., Treaty of Paris (1898)'] },
{ group:'Territorial expansion', items:['Louisiana Purchase (1803)','Adams-Onis Treaty (1821)'] },
{ group:'Civil rights and liberties', items:['Suspensions of habeas corpus','Japanese-American internment','Enforcement of civil-rights Supreme Court decisions'] },
{ group:'Executive orders', items:['Military desegregation','Affirmative action'] },
{ group:'The presidential \u201cbully pulpit\u201d', items:['Presidential advocacy for programs and reforms, especially in the 20th and 21st centuries'] },
{ group:'Presidential war powers', items:['Commander-in-Chief actions; war-powers questions (see Tonkin Gulf Resolution, above)'] }
];

/* Competency One principles (Supplemental Guide list) — study checklist. */
var FCLE_STUDY_PRINCIPLES = [
'Social contract (Locke) and consent of the governed',
'Checks and balances / separation of powers (Montesquieu) and limited government',
'Rule of law: limits on the use of power by government',
'Due process: fair procedures within the boundaries of the law',
'Equality under the law: equal treatment and equal protection, without the guarantee of equal outcomes',
'Popular sovereignty: government created by and subject to the will of the people (\u201cWe the People\u201d)',
'Natural rights and natural law as the Founders understood them',
'Federalism: powers shared between the national government and the states, in theory and in practice',
'Individual liberty: political and religious liberty',
'Republicanism and representative democratic government: the U.S. as a constitutional republic, not a pure democracy',
'Constitutionalism: adherence to a constitutional form of government',
'Majority rule and minority rights',
'Equal protection under the Constitution and its amendments',
'Bill of Rights: civil rights and liberties, and how they may be limited',
'Elections: free, fair, and secure; how they work at the state and federal levels'
];
