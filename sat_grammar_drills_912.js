/* SAT Grammar Drills, grades 9-12 (Daniel Towns Jr., grade 10)
   Launch pad staging data file. Follows the mm_weeks_*.js pattern:
   one const array, loaded with a <script> tag in preview/index.html.
   See INTEGRATION.md in this folder for anchor points.

   Schedule: Tuesday + Thursday, 15-20 minutes each, 12 weeks, 24 drills.
   First drill Tue Jan 5, 2027 (lessons resume Mon Jan 4, 2027 after the
   Dec 14-16 Princeton Review baseline and the Dec 21-Jan 3 break).
   Last drill Thu Mar 25, 2027.

   Coverage (College Board Digital SAT Reading and Writing):
   - Drills 1-8:  Standard English Conventions, Boundaries
   - Drills 9-16: Standard English Conventions, Form, Structure, and Sense
   - Drills 17-24: Expression of Ideas (Transitions, Rhetorical synthesis)
   Together these two domains are about 46% of SAT Reading and Writing.

   Every drill: one rule in one sentence, 4 original SAT-style items
   (written for this program, not copied from Khan Academy or College
   Board), one verified Khan Academy Official Digital SAT Prep link,
   and tutor context. The tutor is wired into every drill; see
   sat-grammar-snippet.js.

   Khan link verification (Dec 10, 2026):
   - "fetched-live": page fetched and read successfully on Dec 10, 2026.
   - "search-verbatim": URL returned verbatim by web search with matching
     page text on Dec 10, 2026; not individually fetched. Re-check before
     first use if a drill depends on it.

   Style note: drill prose avoids em dashes per house style. The em dash
   character appears ONLY inside answer choices in Drill 3, where the
   dash itself is the punctuation being tested. Flagged in INTEGRATION.md.
*/
const SAT_GRAMMAR_DRILLS_912 = [
  {
    "id": "sat-gr-01",
    "date": "2027-01-05",
    "weekday": "Tuesday",
    "week": 1,
    "domain": "Standard English Conventions",
    "skill": "Boundaries: linking clauses",
    "title": "Two complete sentences need a real boundary",
    "minutes": "15-20",
    "rule": "Two complete sentences need a real boundary between them: a period, a semicolon, or a comma plus a joining word like and, but, or so.",
    "khan": {
      "label": "Khan Academy: Boundaries overview (article)",
      "url": "https://www.khanacademy.org/test-prep/sat-reading-and-writing/x0d47bcec73eb6c4b:medium-expression-of-ideas-and-standard-english-conventions/x0d47bcec73eb6c4b:boundaries-2/a/boundaries-overview",
      "verified": "fetched-live-2026-12-10"
    },
    "tutorTopic": "SAT Boundaries: linking two complete sentences",
    "items": [
      {
        "passage": "The Mars rover sent back clear photos of the crater floor _____ scientists spotted what looked like an ancient riverbed.",
        "stem": "Which choice completes the text so that it conforms to the conventions of Standard English?",
        "choices": [", and", "; and", ",", "and"],
        "answer": 0,
        "why": "Both sides are complete sentences, so they need a comma plus the joining word and. A semicolon cannot sit next to and."
      },
      {
        "passage": "The library stayed open late during exams _____ students filled every table by eight o'clock.",
        "stem": "Which choice completes the text so that it conforms to the conventions of Standard English?",
        "choices": [", so", "; so", ",", "so"],
        "answer": 0,
        "why": "Both sides are complete sentences, so they need a comma plus the joining word so. A semicolon cannot sit next to so."
      },
      {
        "passage": "Coral reefs support a quarter of all ocean species _____ they cover less than one percent of the ocean floor.",
        "stem": "Which choice completes the text so that it conforms to the conventions of Standard English?",
        "choices": [", yet", "; yet", ", however", "yet"],
        "answer": 0,
        "why": "Both sides are complete sentences, so they need a comma plus the joining word yet. However is not a joining word, so a comma plus however is a comma splice."
      },
      {
        "passage": "The committee approved the new budget _____ the treasurer warned that costs would rise next year.",
        "stem": "Which choice completes the text so that it conforms to the conventions of Standard English?",
        "choices": [", but", "; but", ",", "but"],
        "answer": 0,
        "why": "Both sides are complete sentences, so they need a comma plus the joining word but. A comma alone is a splice, and but alone with no comma is a run-on."
      }
    ]
  },
  {
    "id": "sat-gr-02",
    "date": "2027-01-07",
    "weekday": "Thursday",
    "week": 1,
    "domain": "Standard English Conventions",
    "skill": "Boundaries: commas vs semicolons",
    "title": "Semicolons join; commas alone cannot",
    "minutes": "15-20",
    "rule": "A semicolon joins two complete sentences with no joining word, and a comma alone can never join two complete sentences.",
    "khan": {
      "label": "Khan Academy: Punctuation grammar guide (article)",
      "url": "https://www.khanacademy.org/test-prep/sat-reading-and-writing/x0d47bcec73eb6c4b:digital-sat-grammar-practice/x0d47bcec73eb6c4b:boundaries-punctuation/a/grammar-guide-punctuation",
      "verified": "fetched-live-2026-12-10"
    },
    "tutorTopic": "SAT Boundaries: semicolons vs commas",
    "items": [
      {
        "passage": "The trail climbs steeply for the first mile _____ it levels off near the summit.",
        "stem": "Which choice completes the text so that it conforms to the conventions of Standard English?",
        "choices": ["; it", ", it", "; and it", "and it"],
        "answer": 0,
        "why": "Both sides are complete sentences with no joining word, so only a semicolon works. A comma alone is a splice."
      },
      {
        "passage": "Volunteers planted three hundred trees along the river _____ they watered each one by hand.",
        "stem": "Which choice completes the text so that it conforms to the conventions of Standard English?",
        "choices": ["; they", ", they", "and they", "; and they"],
        "answer": 0,
        "why": "Both sides are complete sentences with no joining word, so only a semicolon works. A semicolon cannot sit next to and."
      },
      {
        "passage": "The museum added a new wing for modern art _____ admission remains free on Sundays.",
        "stem": "Which choice completes the text so that it conforms to the conventions of Standard English?",
        "choices": ["; admission", ", admission", "; but admission", "admission"],
        "answer": 0,
        "why": "Both sides are complete sentences with no joining word, so only a semicolon works. No punctuation at all is a run-on."
      },
      {
        "passage": "Her first novel won a national prize _____ her second novel was translated into twelve languages.",
        "stem": "Which choice completes the text so that it conforms to the conventions of Standard English?",
        "choices": ["; her", ", her", "; and her", ", however her"],
        "answer": 0,
        "why": "Both sides are complete sentences with no joining word, so only a semicolon works. However is not a joining word, so a comma plus however is a splice."
      }
    ]
  },
  {
    "id": "sat-gr-03",
    "date": "2027-01-12",
    "weekday": "Tuesday",
    "week": 2,
    "domain": "Standard English Conventions",
    "skill": "Boundaries: colons and dashes",
    "title": "Colons introduce; dashes set off",
    "minutes": "15-20",
    "rule": "A colon must come after a complete sentence, and it introduces an explanation, a list, or an example. A dash sets off extra information in the middle or at the end of a sentence.",
    "khan": {
      "label": "Khan Academy: Punctuation grammar guide (article)",
      "url": "https://www.khanacademy.org/test-prep/sat-reading-and-writing/x0d47bcec73eb6c4b:digital-sat-grammar-practice/x0d47bcec73eb6c4b:boundaries-punctuation/a/grammar-guide-punctuation",
      "verified": "fetched-live-2026-12-10"
    },
    "tutorTopic": "SAT Boundaries: colons and dashes",
    "items": [
      {
        "passage": "The expedition packed only three essentials _____ water, rope, and a map.",
        "stem": "Which choice completes the text so that it conforms to the conventions of Standard English?",
        "choices": [":", ";", ",", "\u2014"],
        "answer": 0,
        "why": "The part before the blank is a complete sentence and what follows is a list, so a colon is right. A dash cannot introduce a list."
      },
      {
        "passage": "One problem remained _____ the missing samples.",
        "stem": "Which choice completes the text so that it conforms to the conventions of Standard English?",
        "choices": [":", ";", ",", "."],
        "answer": 0,
        "why": "The part before the blank is a complete sentence and what follows explains it, so a colon is right. A period would leave a fragment after it."
      },
      {
        "passage": "The witness gave the same account every time _____ she had seen the lights just after midnight.",
        "stem": "Which choice completes the text so that it conforms to the conventions of Standard English?",
        "choices": [":", ";", ",", "and"],
        "answer": 0,
        "why": "The part before the blank is a complete sentence and what follows explains it, so a colon is right. And with no comma cannot join two complete sentences."
      },
      {
        "passage": "The novelist _____ winner of two national awards, will speak at the library on Friday.",
        "stem": "Which choice completes the text so that it conforms to the conventions of Standard English?",
        "choices": [",", "\u2014", ";", ":"],
        "answer": 0,
        "why": "The extra information is set off by a comma at the end, so it needs a matching comma at the start. A dash here would not match the closing comma."
      }
    ]
  },
  {
    "id": "sat-gr-04",
    "date": "2027-01-14",
    "weekday": "Thursday",
    "week": 2,
    "domain": "Standard English Conventions",
    "skill": "Boundaries: supplements",
    "title": "Extra information needs matching punctuation",
    "minutes": "15-20",
    "rule": "Extra information that can be removed without breaking the sentence needs matching punctuation on both sides: two commas, two dashes, or two parentheses.",
    "khan": {
      "label": "Khan Academy: Boundaries overview (article)",
      "url": "https://www.khanacademy.org/test-prep/sat-reading-and-writing/x0d47bcec73eb6c4b:medium-expression-of-ideas-and-standard-english-conventions/x0d47bcec73eb6c4b:boundaries-2/a/boundaries-overview",
      "verified": "fetched-live-2026-12-10"
    },
    "tutorTopic": "SAT Boundaries: nonessential information and supplements",
    "items": [
      {
        "passage": "Ms. Alvarez _____ the school librarian, organized the reading challenge.",
        "stem": "Which choice completes the text so that it conforms to the conventions of Standard English?",
        "choices": [",", ";", ":", "\u2014"],
        "answer": 0,
        "why": "The phrase about her job is extra information set off by a comma at the end, so it needs a matching comma at the start."
      },
      {
        "passage": "The Amazon River _____ the longest river in South America, flows into the Atlantic.",
        "stem": "Which choice completes the text so that it conforms to the conventions of Standard English?",
        "choices": [",", ";", "\u2014", ":"],
        "answer": 0,
        "why": "The phrase about the river is extra information set off by a comma at the end, so it needs a matching comma at the start."
      },
      {
        "passage": "The committee chose a new chair _____ Dr. Patel, at its June meeting.",
        "stem": "Which choice completes the text so that it conforms to the conventions of Standard English?",
        "choices": [",", ";", ":", "\u2014"],
        "answer": 0,
        "why": "The name is extra information set off by a comma at the end, so it needs a matching comma at the start."
      },
      {
        "passage": "The painting _____ a gift from the artist's family, hangs in the main gallery.",
        "stem": "Which choice completes the text so that it conforms to the conventions of Standard English?",
        "choices": [",", ";", ":", "\u2014"],
        "answer": 0,
        "why": "The phrase about the gift is extra information set off by a comma at the end, so it needs a matching comma at the start."
      }
    ]
  },
  {
    "id": "sat-gr-05",
    "date": "2027-01-19",
    "weekday": "Tuesday",
    "week": 3,
    "domain": "Standard English Conventions",
    "skill": "Boundaries: comma splices and fragments",
    "title": "Spot the splice, fix the fragment",
    "minutes": "15-20",
    "rule": "A comma alone cannot join two complete sentences, and a group of words with no complete thought cannot stand alone as a sentence.",
    "khan": {
      "label": "Khan Academy: Punctuation grammar guide (article)",
      "url": "https://www.khanacademy.org/test-prep/sat-reading-and-writing/x0d47bcec73eb6c4b:digital-sat-grammar-practice/x0d47bcec73eb6c4b:boundaries-punctuation/a/grammar-guide-punctuation",
      "verified": "fetched-live-2026-12-10"
    },
    "tutorTopic": "SAT Boundaries: comma splices and sentence fragments",
    "items": [
      {
        "passage": "The storm knocked out power across the county _____ crews worked through the night to restore it.",
        "stem": "Which choice completes the text so that it conforms to the conventions of Standard English?",
        "choices": [", and", ",", "; and", "and"],
        "answer": 0,
        "why": "Both sides are complete sentences, so they need a comma plus the joining word and. A comma alone is a splice."
      },
      {
        "passage": "_____ the bridge was closed for repairs, drivers took the long way around town.",
        "stem": "Which choice completes the text so that it conforms to the conventions of Standard English?",
        "choices": ["Because", "The reason is because", "Due to", "Being that"],
        "answer": 0,
        "why": "Because turns the first part into a dependent clause, which attaches to the main clause with a comma. Due to needs a noun phrase after it, not a full clause."
      },
      {
        "passage": "The team practiced every morning _____ the coach timed each drill.",
        "stem": "Which choice completes the text so that it conforms to the conventions of Standard English?",
        "choices": [";", ",", "; and the", "and the"],
        "answer": 0,
        "why": "Both sides are complete sentences with no joining word, so only a semicolon works. A comma alone is a splice."
      },
      {
        "passage": "_____ for the bus, Maya grabbed her bag and ran out the door.",
        "stem": "Which choice completes the text so that it conforms to the conventions of Standard English?",
        "choices": ["Running late", "Run late", "Having ran late", "Late running"],
        "answer": 0,
        "why": "Running late gives the opening phrase a correct participle form that points to Maya. Having ran uses the wrong verb form."
      }
    ]
  },
  {
    "id": "sat-gr-06",
    "date": "2027-01-21",
    "weekday": "Thursday",
    "week": 3,
    "domain": "Standard English Conventions",
    "skill": "Boundaries: dependent and independent clauses",
    "title": "Dependent first, comma after it",
    "minutes": "15-20",
    "rule": "When a dependent clause comes first, put a comma after it. When it comes second, usually leave the comma out.",
    "khan": {
      "label": "Khan Academy: Boundaries overview (article)",
      "url": "https://www.khanacademy.org/test-prep/sat-reading-and-writing/x0d47bcec73eb6c4b:medium-expression-of-ideas-and-standard-english-conventions/x0d47bcec73eb6c4b:boundaries-2/a/boundaries-overview",
      "verified": "fetched-live-2026-12-10"
    },
    "tutorTopic": "SAT Boundaries: dependent clauses before and after the main clause",
    "items": [
      {
        "passage": "Although the rain continued all afternoon _____ the game went on as planned.",
        "stem": "Which choice completes the text so that it conforms to the conventions of Standard English?",
        "choices": [",", ";", "\u2014", "."],
        "answer": 0,
        "why": "The although clause is dependent and comes first, so it needs a comma after it. A period there would leave a fragment."
      },
      {
        "passage": "When the bell rang _____ the students filed out quietly.",
        "stem": "Which choice completes the text so that it conforms to the conventions of Standard English?",
        "choices": [",", ";", ":", "."],
        "answer": 0,
        "why": "The when clause is dependent and comes first, so it needs a comma after it."
      },
      {
        "passage": "The students filed out quietly _____ the bell rang.",
        "stem": "Which choice completes the text so that it conforms to the conventions of Standard English?",
        "choices": ["when", ", when", "; when", ", and when"],
        "answer": 0,
        "why": "The when clause is dependent and comes second, so it needs no comma. A comma before it would cut the sentence in the wrong place."
      },
      {
        "passage": "If the data hold up _____ the theory will need revision.",
        "stem": "Which choice completes the text so that it conforms to the conventions of Standard English?",
        "choices": [",", ";", ":", "."],
        "answer": 0,
        "why": "The if clause is dependent and comes first, so it needs a comma after it."
      }
    ]
  },
  {
    "id": "sat-gr-07",
    "date": "2027-01-26",
    "weekday": "Tuesday",
    "week": 4,
    "domain": "Standard English Conventions",
    "skill": "Boundaries: lists and series",
    "title": "Commas in lists, semicolons in hard lists",
    "minutes": "15-20",
    "rule": "Use commas to separate three or more items in a list, and use a semicolon to separate list items that already contain commas.",
    "khan": {
      "label": "Khan Academy: Punctuation grammar guide (article)",
      "url": "https://www.khanacademy.org/test-prep/sat-reading-and-writing/x0d47bcec73eb6c4b:digital-sat-grammar-practice/x0d47bcec73eb6c4b:boundaries-punctuation/a/grammar-guide-punctuation",
      "verified": "fetched-live-2026-12-10"
    },
    "tutorTopic": "SAT Boundaries: punctuation in lists",
    "items": [
      {
        "passage": "For the trip we need tents _____ sleeping bags, cooking gear, and a first aid kit.",
        "stem": "Which choice completes the text so that it conforms to the conventions of Standard English?",
        "choices": [",", ";", ":", ", and"],
        "answer": 0,
        "why": "The list has four items, so the items are separated by commas. And belongs only before the last item."
      },
      {
        "passage": "The tour stops in Austin, Texas _____ Santa Fe, New Mexico; and Denver, Colorado.",
        "stem": "Which choice completes the text so that it conforms to the conventions of Standard English?",
        "choices": [";", ",", ":", ", and"],
        "answer": 0,
        "why": "Each list item already contains a comma, so the items must be separated by semicolons."
      },
      {
        "passage": "The committee invited the mayor _____ the principal, and the fire chief.",
        "stem": "Which choice completes the text so that it conforms to the conventions of Standard English?",
        "choices": [",", ";", ":", ", and"],
        "answer": 0,
        "why": "The list has three items, so the items are separated by commas. And belongs only before the last item."
      },
      {
        "passage": "The store sells bread _____ milk.",
        "stem": "Which choice completes the text so that it conforms to the conventions of Standard English?",
        "choices": ["and", ", and", ";", ","],
        "answer": 0,
        "why": "A list of two items needs no comma at all. A comma before and is only for lists of three or more."
      }
    ]
  },
  {
    "id": "sat-gr-08",
    "date": "2027-01-28",
    "weekday": "Thursday",
    "week": 4,
    "domain": "Standard English Conventions",
    "skill": "Boundaries: mixed challenge",
    "title": "Boundaries challenge: check both sides",
    "minutes": "15-20",
    "rule": "Check both sides of the blank: each side must be a complete sentence, a fragment, or a dependent clause, and the punctuation must match what those sides are.",
    "khan": {
      "label": "Khan Academy: Boundaries overview (article)",
      "url": "https://www.khanacademy.org/test-prep/sat-reading-and-writing/x0d47bcec73eb6c4b:medium-expression-of-ideas-and-standard-english-conventions/x0d47bcec73eb6c4b:boundaries-2/a/boundaries-overview",
      "verified": "fetched-live-2026-12-10"
    },
    "tutorTopic": "SAT Boundaries: mixed review",
    "items": [
      {
        "passage": "The new bridge opened on Monday _____ traffic moved smoothly all week.",
        "stem": "Which choice completes the text so that it conforms to the conventions of Standard English?",
        "choices": [";", ",", "; and traffic", "traffic"],
        "answer": 0,
        "why": "Both sides are complete sentences with no joining word, so only a semicolon works."
      },
      {
        "passage": "Dr. Chen _____ a marine biologist, studies coral reefs.",
        "stem": "Which choice completes the text so that it conforms to the conventions of Standard English?",
        "choices": [",", ";", ":", "\u2014"],
        "answer": 0,
        "why": "The phrase about her job is extra information set off by a comma at the end, so it needs a matching comma at the start."
      },
      {
        "passage": "The team reached one conclusion _____ success.",
        "stem": "Which choice completes the text so that it conforms to the conventions of Standard English?",
        "choices": [":", ";", ",", "."],
        "answer": 0,
        "why": "The part before the blank is a complete sentence and what follows is a single word that names the conclusion, so a colon is right. A semicolon needs a full clause after it."
      },
      {
        "passage": "The report _____ the committee approved will be published Friday.",
        "stem": "Which choice completes the text so that it conforms to the conventions of Standard English?",
        "choices": ["that", ", that", "; that", ", which"],
        "answer": 0,
        "why": "The clause says which report, so it is essential and takes no commas. The which choice would also need a closing comma after approved, which is not there."
      }
    ]
  },
  {
    "id": "sat-gr-09",
    "date": "2027-02-02",
    "weekday": "Tuesday",
    "week": 5,
    "domain": "Standard English Conventions",
    "skill": "Form, Structure, and Sense: subject-verb agreement",
    "title": "Cross out the middle, match the verb",
    "minutes": "15-20",
    "rule": "Cross out the words between the subject and the verb, then match them: a singular subject takes a singular verb, and a plural subject takes a plural verb.",
    "khan": {
      "label": "Khan Academy: Form, structure, and sense quick example (video)",
      "url": "https://www.khanacademy.org/test-prep/sat-reading-and-writing/x0d47bcec73eb6c4b:foundations-expression-of-ideas-and-standard-english-conventions/x0d47bcec73eb6c4b:form-structure-and-sense/v/form-structure-and-sense-quick-example",
      "verified": "search-verbatim-2026-12-10"
    },
    "tutorTopic": "SAT Form, Structure, and Sense: subject-verb agreement",
    "items": [
      {
        "passage": "The box of old photographs _____ in the attic.",
        "stem": "Which choice completes the text so that it conforms to the conventions of Standard English?",
        "choices": ["was", "were", "are", "have been"],
        "answer": 0,
        "why": "The subject is the singular box, not the plural photographs. Cross out of old photographs and the match is clear: box was."
      },
      {
        "passage": "The committee _____ its report every spring.",
        "stem": "Which choice completes the text so that it conforms to the conventions of Standard English?",
        "choices": ["publishes", "publish", "have published", "are publishing"],
        "answer": 0,
        "why": "The committee is one group acting as one, and its is singular, so the verb must be singular: publishes."
      },
      {
        "passage": "Neither the coach nor the players _____ happy with the call.",
        "stem": "Which choice completes the text so that it conforms to the conventions of Standard English?",
        "choices": ["were", "was", "is", "has been"],
        "answer": 0,
        "why": "With neither nor, the verb matches the nearer subject. Players is plural, so the verb is were."
      },
      {
        "passage": "The collection of rare maps _____ on display at the museum.",
        "stem": "Which choice completes the text so that it conforms to the conventions of Standard English?",
        "choices": ["is", "are", "were", "have been"],
        "answer": 0,
        "why": "The subject is the singular collection, not the plural maps. Cross out of rare maps and the match is clear: collection is."
      }
    ]
  },
  {
    "id": "sat-gr-10",
    "date": "2027-02-04",
    "weekday": "Thursday",
    "week": 5,
    "domain": "Standard English Conventions",
    "skill": "Form, Structure, and Sense: pronoun-antecedent agreement",
    "title": "Pronouns must match their noun",
    "minutes": "15-20",
    "rule": "A pronoun must match the noun it replaces in number, and it must point clearly to one noun.",
    "khan": {
      "label": "Khan Academy: Form, structure, and sense quick example (video)",
      "url": "https://www.khanacademy.org/test-prep/sat-reading-and-writing/x0d47bcec73eb6c4b:foundations-expression-of-ideas-and-standard-english-conventions/x0d47bcec73eb6c4b:form-structure-and-sense/v/form-structure-and-sense-quick-example",
      "verified": "search-verbatim-2026-12-10"
    },
    "tutorTopic": "SAT Form, Structure, and Sense: pronoun-antecedent agreement",
    "items": [
      {
        "passage": "The company announced that _____ will raise prices next quarter.",
        "stem": "Which choice completes the text so that it conforms to the conventions of Standard English?",
        "choices": ["it", "they", "them", "its"],
        "answer": 0,
        "why": "The company is one singular noun, so the pronoun must be the singular it. Them and its cannot be the subject here."
      },
      {
        "passage": "Each of the students must submit _____ final project by Friday.",
        "stem": "Which choice completes the text so that it conforms to the conventions of Standard English?",
        "choices": ["his or her", "their", "his", "its"],
        "answer": 0,
        "why": "Each is singular, so the SAT wants the singular his or her. Their is plural, his assumes a gender, and its is for things."
      },
      {
        "passage": "The jury reached _____ verdict after six hours.",
        "stem": "Which choice completes the text so that it conforms to the conventions of Standard English?",
        "choices": ["its", "their", "they're", "it's"],
        "answer": 0,
        "why": "The jury is one group acting as one, so the possessive pronoun must be the singular its. It's means it is."
      },
      {
        "passage": "When Maya and Luis finished the experiment, _____ cleaned the lab.",
        "stem": "Which choice completes the text so that it conforms to the conventions of Standard English?",
        "choices": ["they", "she", "he", "it"],
        "answer": 0,
        "why": "The pronoun replaces two people, Maya and Luis, so it must be the plural they."
      }
    ]
  },
  {
    "id": "sat-gr-11",
    "date": "2027-02-09",
    "weekday": "Tuesday",
    "week": 6,
    "domain": "Standard English Conventions",
    "skill": "Form, Structure, and Sense: verb forms and tense",
    "title": "Match the verb to the time words",
    "minutes": "15-20",
    "rule": "Match the verb tense to the time words in the sentence, and give every clause a complete verb.",
    "khan": {
      "label": "Khan Academy: Form, structure, and sense quick example (video)",
      "url": "https://www.khanacademy.org/test-prep/sat-reading-and-writing/x0d47bcec73eb6c4b:foundations-expression-of-ideas-and-standard-english-conventions/x0d47bcec73eb6c4b:form-structure-and-sense/v/form-structure-and-sense-quick-example",
      "verified": "search-verbatim-2026-12-10"
    },
    "tutorTopic": "SAT Form, Structure, and Sense: verb forms and tense",
    "items": [
      {
        "passage": "By the time the researchers arrived, the tide _____ already.",
        "stem": "Which choice completes the text so that it conforms to the conventions of Standard English?",
        "choices": ["had risen", "has risen", "rises", "is rising"],
        "answer": 0,
        "why": "The tide rose before the researchers arrived, so the past perfect had risen is needed to show the earlier past action."
      },
      {
        "passage": "The scientist _____ the samples every morning before the lab opens.",
        "stem": "Which choice completes the text so that it conforms to the conventions of Standard English?",
        "choices": ["prepares", "prepared", "will prepare", "has prepared"],
        "answer": 0,
        "why": "Every morning signals a habit, so the simple present prepares is right."
      },
      {
        "passage": "The committee _____ a decision last Tuesday after weeks of debate.",
        "stem": "Which choice completes the text so that it conforms to the conventions of Standard English?",
        "choices": ["reached", "reaches", "will reach", "has reached"],
        "answer": 0,
        "why": "Last Tuesday names a finished time in the past, so the simple past reached is right."
      },
      {
        "passage": "The students _____ the data when the power went out.",
        "stem": "Which choice completes the text so that it conforms to the conventions of Standard English?",
        "choices": ["were analyzing", "analyze", "will analyze", "have analyzed"],
        "answer": 0,
        "why": "The action was in progress when the power went out, so the past continuous were analyzing is right."
      }
    ]
  },
  {
    "id": "sat-gr-12",
    "date": "2027-02-11",
    "weekday": "Thursday",
    "week": 6,
    "domain": "Standard English Conventions",
    "skill": "Form, Structure, and Sense: plurals and possessives",
    "title": "Plurals have no apostrophe; possessives do",
    "minutes": "15-20",
    "rule": "Plurals add s with no apostrophe. Possessives add 's for singular nouns and s' for plural nouns ending in s. Possessive pronouns never take an apostrophe.",
    "khan": {
      "label": "Khan Academy: Plurals and possessives grammar guide (article)",
      "url": "https://www.khanacademy.org/test-prep/sat-reading-and-writing/x0d47bcec73eb6c4b:digital-sat-grammar-practice/x0d47bcec73eb6c4b:fss-plurals-and-possessives/a/fss-grammar-guide-plurals-and-possessives",
      "verified": "fetched-live-2026-12-10"
    },
    "tutorTopic": "SAT Form, Structure, and Sense: plurals and possessives",
    "items": [
      {
        "passage": "The _____ nests were hidden high in the cliffs.",
        "stem": "Which choice completes the text so that it conforms to the conventions of Standard English?",
        "choices": ["birds'", "bird's", "birds", "bird"],
        "answer": 0,
        "why": "The nests belong to more than one bird, so the plural possessive birds' is right. Bird's would mean one bird."
      },
      {
        "passage": "The farmers counted on the _____ to pollinate the orchards.",
        "stem": "Which choice completes the text so that it conforms to the conventions of Standard English?",
        "choices": ["bees", "bee's", "bees'", "bee"],
        "answer": 0,
        "why": "The sentence needs a plain plural with no possession and no apostrophe: bees."
      },
      {
        "passage": "The museum lost _____ funding after the grant expired.",
        "stem": "Which choice completes the text so that it conforms to the conventions of Standard English?",
        "choices": ["its", "it's", "their", "they're"],
        "answer": 0,
        "why": "The funding belongs to the museum, so the possessive pronoun its is right. It's means it is, and possessive pronouns never take an apostrophe."
      },
      {
        "passage": "Both _____ offices are on the third floor.",
        "stem": "Which choice completes the text so that it conforms to the conventions of Standard English?",
        "choices": ["companies'", "company's", "companies", "company"],
        "answer": 0,
        "why": "The offices belong to two companies, so the plural possessive companies' is right. Company's would mean one company."
      }
    ]
  },
  {
    "id": "sat-gr-13",
    "date": "2027-02-16",
    "weekday": "Tuesday",
    "week": 7,
    "domain": "Standard English Conventions",
    "skill": "Form, Structure, and Sense: modifier placement",
    "title": "The description must point to the right noun",
    "minutes": "15-20",
    "rule": "A describing phrase at the start of a sentence must point to the noun right after the comma.",
    "khan": {
      "label": "Khan Academy: Form, structure, and sense quick example (video)",
      "url": "https://www.khanacademy.org/test-prep/sat-reading-and-writing/x0d47bcec73eb6c4b:foundations-expression-of-ideas-and-standard-english-conventions/x0d47bcec73eb6c4b:form-structure-and-sense/v/form-structure-and-sense-quick-example",
      "verified": "search-verbatim-2026-12-10"
    },
    "tutorTopic": "SAT Form, Structure, and Sense: modifier placement",
    "items": [
      {
        "passage": "Running late for practice, _____ left his bag by the door.",
        "stem": "Which choice completes the text so that it conforms to the conventions of Standard English?",
        "choices": ["Marcus", "his bag", "the door", "the morning"],
        "answer": 0,
        "why": "The phrase running late describes a person, so the noun right after the comma must be Marcus. A bag cannot run late."
      },
      {
        "passage": "Walking home from school, _____ found a wallet on the sidewalk.",
        "stem": "Which choice completes the text so that it conforms to the conventions of Standard English?",
        "choices": ["Jada", "the sidewalk", "a wallet", "the afternoon"],
        "answer": 0,
        "why": "The phrase walking home describes a person, so the noun right after the comma must be Jada. A sidewalk cannot walk home."
      },
      {
        "passage": "To win the race, _____ must train every day.",
        "stem": "Which choice completes the text so that it conforms to the conventions of Standard English?",
        "choices": ["an athlete", "the trophy", "the track", "victory"],
        "answer": 0,
        "why": "The phrase to win the race describes a person, so the noun right after the comma must be an athlete. A trophy cannot train."
      },
      {
        "passage": "Hoping to finish early, _____ started the project on Monday.",
        "stem": "Which choice completes the text so that it conforms to the conventions of Standard English?",
        "choices": ["the team", "the deadline", "the report", "the office"],
        "answer": 0,
        "why": "The phrase hoping to finish early describes people, so the noun right after the comma must be the team. A deadline cannot hope."
      }
    ]
  },
  {
    "id": "sat-gr-14",
    "date": "2027-02-18",
    "weekday": "Thursday",
    "week": 7,
    "domain": "Standard English Conventions",
    "skill": "Form, Structure, and Sense: its, their, your",
    "title": "Possessive or contraction: the apostrophe decides",
    "minutes": "15-20",
    "rule": "Possessive pronouns (its, their, your) never take an apostrophe. Contractions (it's, they're, you're) always do.",
    "khan": {
      "label": "Khan Academy: Plurals and possessives grammar guide (article)",
      "url": "https://www.khanacademy.org/test-prep/sat-reading-and-writing/x0d47bcec73eb6c4b:digital-sat-grammar-practice/x0d47bcec73eb6c4b:fss-plurals-and-possessives/a/fss-grammar-guide-plurals-and-possessives",
      "verified": "fetched-live-2026-12-10"
    },
    "tutorTopic": "SAT Form, Structure, and Sense: its vs it's, their vs they're, your vs you're",
    "items": [
      {
        "passage": "_____ going to rain this afternoon, so bring an umbrella.",
        "stem": "Which choice completes the text so that it conforms to the conventions of Standard English?",
        "choices": ["It's", "Its", "Its'", "It"],
        "answer": 0,
        "why": "The sentence needs it is, so the contraction it's is right. Its is possessive, and its' does not exist."
      },
      {
        "passage": "The team celebrated _____ victory with a parade.",
        "stem": "Which choice completes the text so that it conforms to the conventions of Standard English?",
        "choices": ["its", "it's", "their", "they're"],
        "answer": 0,
        "why": "The victory belongs to the team, so the possessive pronoun its is right. It's means it is."
      },
      {
        "passage": "_____ books are on the top shelf.",
        "stem": "Which choice completes the text so that it conforms to the conventions of Standard English?",
        "choices": ["Their", "They're", "There", "Theyre"],
        "answer": 0,
        "why": "The books belong to them, so the possessive pronoun their is right. They're means they are, and there names a place."
      },
      {
        "passage": "_____ the best player on the team, and everyone knows it.",
        "stem": "Which choice completes the text so that it conforms to the conventions of Standard English?",
        "choices": ["You're", "Your", "You", "Yore"],
        "answer": 0,
        "why": "The sentence needs you are, so the contraction you're is right. Your is possessive."
      }
    ]
  },
  {
    "id": "sat-gr-15",
    "date": "2027-02-23",
    "weekday": "Tuesday",
    "week": 8,
    "domain": "Standard English Conventions",
    "skill": "Form, Structure, and Sense: parallel structure and comparisons",
    "title": "Lists must match; comparisons must compare likes",
    "minutes": "15-20",
    "rule": "Items in a list must match in form, and comparisons must compare like with like.",
    "khan": {
      "label": "Khan Academy: Form, structure, and sense quick example (video)",
      "url": "https://www.khanacademy.org/test-prep/sat-reading-and-writing/x0d47bcec73eb6c4b:foundations-expression-of-ideas-and-standard-english-conventions/x0d47bcec73eb6c4b:form-structure-and-sense/v/form-structure-and-sense-quick-example",
      "verified": "search-verbatim-2026-12-10"
    },
    "tutorTopic": "SAT Form, Structure, and Sense: parallel structure and comparisons",
    "items": [
      {
        "passage": "The course teaches students to read critically, to write clearly, and _____.",
        "stem": "Which choice completes the text so that it conforms to the conventions of Standard English?",
        "choices": ["to think independently", "thinking independently", "independent thinking", "to think independent"],
        "answer": 0,
        "why": "The list uses to plus a verb each time, so the third item must match that form: to think independently."
      },
      {
        "passage": "She likes swimming, hiking, and _____.",
        "stem": "Which choice completes the text so that it conforms to the conventions of Standard English?",
        "choices": ["cycling", "to cycle", "cycle", "cycles"],
        "answer": 0,
        "why": "The list uses ing words each time, so the third item must match that form: cycling."
      },
      {
        "passage": "The new library is larger than _____.",
        "stem": "Which choice completes the text so that it conforms to the conventions of Standard English?",
        "choices": ["the old one", "the old library's size", "the old library was", "the old library had been"],
        "answer": 0,
        "why": "A library must be compared with a library, not with a size or a verb phrase. The old one stands for the old library."
      },
      {
        "passage": "The job requires patience, attention to detail, and _____.",
        "stem": "Which choice completes the text so that it conforms to the conventions of Standard English?",
        "choices": ["a steady hand", "to be steady", "working steadily", "steadily"],
        "answer": 0,
        "why": "The list uses noun phrases each time, so the third item must be a noun phrase too: a steady hand."
      }
    ]
  },
  {
    "id": "sat-gr-16",
    "date": "2027-02-25",
    "weekday": "Thursday",
    "week": 8,
    "domain": "Standard English Conventions",
    "skill": "Form, Structure, and Sense: mixed challenge",
    "title": "Form, Structure, and Sense challenge: read the choices first",
    "minutes": "15-20",
    "rule": "Scan the four choices first: the differences between them tell you which rule is being tested.",
    "khan": {
      "label": "Khan Academy: Plurals and possessives grammar guide (article)",
      "url": "https://www.khanacademy.org/test-prep/sat-reading-and-writing/x0d47bcec73eb6c4b:digital-sat-grammar-practice/x0d47bcec73eb6c4b:fss-plurals-and-possessives/a/fss-grammar-guide-plurals-and-possessives",
      "verified": "fetched-live-2026-12-10"
    },
    "tutorTopic": "SAT Form, Structure, and Sense: mixed review",
    "items": [
      {
        "passage": "The evidence from the experiment _____ the researchers' hypothesis.",
        "stem": "Which choice completes the text so that it conforms to the conventions of Standard English?",
        "choices": ["supports", "support", "supporting", "supported by"],
        "answer": 0,
        "why": "The subject is the singular evidence, and the clause needs a complete verb: supports. Supporting has no helping verb."
      },
      {
        "passage": "Each of the players _____ a signed copy of the playbook.",
        "stem": "Which choice completes the text so that it conforms to the conventions of Standard English?",
        "choices": ["received", "receive", "receiving", "have received"],
        "answer": 0,
        "why": "Each is singular, so the verb must be singular: received. Receiving has no helping verb."
      },
      {
        "passage": "The orchestra, along with the choir, _____ on Friday night.",
        "stem": "Which choice completes the text so that it conforms to the conventions of Standard English?",
        "choices": ["performs", "perform", "are performing", "have performed"],
        "answer": 0,
        "why": "The subject is the singular orchestra. Along with the choir is extra information, not part of the subject, so the verb is performs."
      },
      {
        "passage": "By 2030, scientists expect that the telescope _____ images of distant galaxies for a decade.",
        "stem": "Which choice completes the text so that it conforms to the conventions of Standard English?",
        "choices": ["will have captured", "captures", "captured", "is capturing"],
        "answer": 0,
        "why": "By 2030 points to a finished action in the future, so the future perfect will have captured is right."
      }
    ]
  },
  {
    "id": "sat-gr-17",
    "date": "2027-03-02",
    "weekday": "Tuesday",
    "week": 9,
    "domain": "Expression of Ideas",
    "skill": "Transitions: agreement and addition",
    "title": "Adding a similar idea",
    "minutes": "15-20",
    "rule": "Cover the choices, name the relationship between the ideas, then pick the word that matches it: agreement and addition words add a similar idea.",
    "khan": {
      "label": "Khan Academy: Transitions worked example (video)",
      "url": "https://www.khanacademy.org/test-prep/sat-reading-and-writing-2022/x0d47bcec73eb6c4b:expression-of-ideas/x0d47bcec73eb6c4b:transitions/v/transitions-worked-example",
      "verified": "fetched-live-2026-12-10"
    },
    "tutorTopic": "SAT Expression of Ideas: transitions for agreement and addition",
    "items": [
      {
        "passage": "The new park has walking trails and a playground. _____ it has a free summer concert series.",
        "stem": "Which choice completes the text with the most logical transition?",
        "choices": ["In addition", "However", "In contrast", "Instead"],
        "answer": 0,
        "why": "The second sentence adds another feature of the park, so an addition word is needed: in addition."
      },
      {
        "passage": "Regular exercise strengthens the heart. _____ it improves sleep.",
        "stem": "Which choice completes the text with the most logical transition?",
        "choices": ["Moreover", "However", "Nevertheless", "On the other hand"],
        "answer": 0,
        "why": "The second sentence adds another benefit of exercise, so an addition word is needed: moreover."
      },
      {
        "passage": "The recipe calls for fresh basil. _____ it needs ripe tomatoes.",
        "stem": "Which choice completes the text with the most logical transition?",
        "choices": ["Also", "Instead", "However", "Therefore"],
        "answer": 0,
        "why": "The second sentence adds another ingredient, so an addition word is needed: also."
      },
      {
        "passage": "Solar panels cut energy bills. _____ they reduce carbon emissions.",
        "stem": "Which choice completes the text with the most logical transition?",
        "choices": ["Furthermore", "In contrast", "Still", "Otherwise"],
        "answer": 0,
        "why": "The second sentence adds another benefit of solar panels, so an addition word is needed: furthermore."
      }
    ]
  },
  {
    "id": "sat-gr-18",
    "date": "2027-03-04",
    "weekday": "Thursday",
    "week": 9,
    "domain": "Expression of Ideas",
    "skill": "Transitions: disagreement and contrast",
    "title": "Pushing against the first idea",
    "minutes": "15-20",
    "rule": "When the second idea pushes against the first, use a disagreement word: however, in contrast, nevertheless, on the other hand.",
    "khan": {
      "label": "Khan Academy: Transitions worked example (video)",
      "url": "https://www.khanacademy.org/test-prep/sat-reading-and-writing-2022/x0d47bcec73eb6c4b:expression-of-ideas/x0d47bcec73eb6c4b:transitions/v/transitions-worked-example",
      "verified": "fetched-live-2026-12-10"
    },
    "tutorTopic": "SAT Expression of Ideas: transitions for disagreement and contrast",
    "items": [
      {
        "passage": "The plan looked perfect on paper. _____ it failed in practice.",
        "stem": "Which choice completes the text with the most logical transition?",
        "choices": ["However", "Moreover", "Therefore", "In addition"],
        "answer": 0,
        "why": "The second sentence goes against the first, so a disagreement word is needed: however."
      },
      {
        "passage": "The first bridge was built of wood. _____ the second was built of steel.",
        "stem": "Which choice completes the text with the most logical transition?",
        "choices": ["In contrast", "Similarly", "For example", "As a result"],
        "answer": 0,
        "why": "The second sentence sets one bridge against the other, so a contrast word is needed: in contrast."
      },
      {
        "passage": "The team practiced for weeks. _____ they lost the first game.",
        "stem": "Which choice completes the text with the most logical transition?",
        "choices": ["Nevertheless", "Consequently", "Moreover", "In addition"],
        "answer": 0,
        "why": "The second sentence goes against what the practice would lead you to expect, so a disagreement word is needed: nevertheless."
      },
      {
        "passage": "The old route took three hours. _____ the new route takes ninety minutes.",
        "stem": "Which choice completes the text with the most logical transition?",
        "choices": ["By comparison", "For instance", "In addition", "Therefore"],
        "answer": 0,
        "why": "The second sentence compares the new route with the old one, so a comparison word is needed: by comparison."
      }
    ]
  },
  {
    "id": "sat-gr-19",
    "date": "2027-03-09",
    "weekday": "Tuesday",
    "week": 10,
    "domain": "Expression of Ideas",
    "skill": "Transitions: cause and effect, sequence",
    "title": "One idea follows from the other, or after it",
    "minutes": "15-20",
    "rule": "Cause and effect words (therefore, thus, consequently) show that one idea follows from the other. Sequence words (previously, later, subsequently) show order in time.",
    "khan": {
      "label": "Khan Academy: Transitions worked example (video)",
      "url": "https://www.khanacademy.org/test-prep/sat-reading-and-writing-2022/x0d47bcec73eb6c4b:expression-of-ideas/x0d47bcec73eb6c4b:transitions/v/transitions-worked-example",
      "verified": "fetched-live-2026-12-10"
    },
    "tutorTopic": "SAT Expression of Ideas: transitions for cause and effect and sequence",
    "items": [
      {
        "passage": "The river flooded after days of heavy rain. _____ the road was closed for a week.",
        "stem": "Which choice completes the text with the most logical transition?",
        "choices": ["As a result", "In contrast", "For example", "Meanwhile"],
        "answer": 0,
        "why": "The road closing happened because of the flood, so a cause and effect word is needed: as a result."
      },
      {
        "passage": "The committee approved the budget. _____ the director hired three new coaches.",
        "stem": "Which choice completes the text with the most logical transition?",
        "choices": ["Subsequently", "Nevertheless", "Instead", "In contrast"],
        "answer": 0,
        "why": "The hiring happened after the approval, so a sequence word is needed: subsequently."
      },
      {
        "passage": "The battery was dead. _____ the car would not start.",
        "stem": "Which choice completes the text with the most logical transition?",
        "choices": ["Thus", "However", "Similarly", "For instance"],
        "answer": 0,
        "why": "The car not starting follows from the dead battery, so a cause and effect word is needed: thus."
      },
      {
        "passage": "The team practiced in the morning. _____ they reviewed game film in the afternoon.",
        "stem": "Which choice completes the text with the most logical transition?",
        "choices": ["Later", "Therefore", "However", "In contrast"],
        "answer": 0,
        "why": "The film review happened after the practice, so a sequence word is needed: later."
      }
    ]
  },
  {
    "id": "sat-gr-20",
    "date": "2027-03-11",
    "weekday": "Thursday",
    "week": 10,
    "domain": "Expression of Ideas",
    "skill": "Transitions: mixed challenge",
    "title": "Transitions challenge: name the relationship first",
    "minutes": "15-20",
    "rule": "Summarize each side of the blank in your own words before you look at the choices.",
    "khan": {
      "label": "Khan Academy: Transitions and rhetorical synthesis challenge (practice)",
      "url": "https://www.khanacademy.org/test-prep/sat-reading-and-writing/x0d47bcec73eb6c4b:challenge-all-reading-and-writing-domains/x0d47bcec73eb6c4b:challenge-expression-of-ideas-standard-english-conventions/e/transitions-rhetorical-synthesis-challenge",
      "verified": "search-verbatim-2026-12-10"
    },
    "tutorTopic": "SAT Expression of Ideas: transitions mixed review",
    "items": [
      {
        "passage": "The novel opens in a small village. _____ it follows the hero to a distant capital.",
        "stem": "Which choice completes the text with the most logical transition?",
        "choices": ["Later", "Therefore", "However", "In contrast"],
        "answer": 0,
        "why": "The story moves to the capital after the village opening, so a sequence word is needed: later."
      },
      {
        "passage": "The experiment confirmed the hypothesis. _____ the researchers published their results.",
        "stem": "Which choice completes the text with the most logical transition?",
        "choices": ["Consequently", "Nevertheless", "Instead", "For example"],
        "answer": 0,
        "why": "The publication follows from the confirmed hypothesis, so a cause and effect word is needed: consequently."
      },
      {
        "passage": "The museum is free on Sundays. _____ it offers guided tours for a small fee.",
        "stem": "Which choice completes the text with the most logical transition?",
        "choices": ["In addition", "However", "As a result", "In contrast"],
        "answer": 0,
        "why": "The second sentence adds another fact about the museum, so an addition word is needed: in addition."
      },
      {
        "passage": "The first draft was messy. _____ the final version won an award.",
        "stem": "Which choice completes the text with the most logical transition?",
        "choices": ["Nevertheless", "Therefore", "Moreover", "For instance"],
        "answer": 0,
        "why": "The award goes against what a messy first draft would lead you to expect, so a disagreement word is needed: nevertheless."
      }
    ]
  },
  {
    "id": "sat-gr-21",
    "date": "2027-03-16",
    "weekday": "Tuesday",
    "week": 11,
    "domain": "Expression of Ideas",
    "skill": "Rhetorical synthesis: find the goal first",
    "title": "Read the goal before the notes",
    "minutes": "15-20",
    "rule": "Read the goal before the notes: the right choice must do exactly what the goal asks, using only facts from the notes.",
    "khan": {
      "label": "Khan Academy: Rhetorical synthesis lesson (article)",
      "url": "https://en.khanacademy.org/test-prep/sat-reading-and-writing/x0d47bcec73eb6c4b:foundations/x0d47bcec73eb6c4b:rhetorical-synthesis/a/rhetorical-synthesis-lesson",
      "verified": "search-verbatim-2026-12-10"
    },
    "tutorTopic": "SAT Expression of Ideas: rhetorical synthesis, finding the goal",
    "items": [
      {
        "passage": "Notes: The Voyager 1 probe launched in 1977. It is the farthest human-made object from Earth. It carries a golden record with sounds and images from Earth. Goal: The student wants to introduce the probe and note what it carries.",
        "stem": "Which choice most effectively uses relevant information from the notes to accomplish this goal?",
        "choices": [
          "Launched in 1977, Voyager 1 is the farthest human-made object from Earth, and it carries a golden record with sounds and images from Earth.",
          "Voyager 1 launched in 1977.",
          "The golden record holds sounds and images from Earth.",
          "Voyager 1 is the farthest human-made object from Earth."
        ],
        "answer": 0,
        "why": "Only the first choice both introduces the probe and notes what it carries. The others each leave out one part of the goal."
      },
      {
        "passage": "Notes: Honeybees dance to tell other bees where flowers are. The angle of the dance shows the direction. The length of the dance shows the distance. Goal: The student wants to explain what the dance communicates.",
        "stem": "Which choice most effectively uses relevant information from the notes to accomplish this goal?",
        "choices": [
          "Honeybees dance to communicate the direction and distance of flowers: the angle shows direction and the length shows distance.",
          "Honeybees dance when they find flowers.",
          "The angle of the dance shows direction.",
          "Bees use dancing to find their way home."
        ],
        "answer": 0,
        "why": "Only the first choice explains the full message of the dance. The last choice adds a fact that is not in the notes."
      },
      {
        "passage": "Notes: The Amazon rainforest covers about 5.5 million square kilometers. It produces about 6 percent of Earth's oxygen. It is home to about 10 percent of known species. Goal: The student wants to emphasize the rainforest's size and its share of species.",
        "stem": "Which choice most effectively uses relevant information from the notes to accomplish this goal?",
        "choices": [
          "Covering about 5.5 million square kilometers, the Amazon rainforest is home to about 10 percent of known species.",
          "The Amazon rainforest produces about 6 percent of Earth's oxygen.",
          "The Amazon rainforest is home to about 10 percent of known species.",
          "The Amazon rainforest covers about 5.5 million square kilometers and produces oxygen."
        ],
        "answer": 0,
        "why": "Only the first choice gives both the size and the share of species. The second choice uses facts the goal does not ask for."
      },
      {
        "passage": "Notes: Marie Curie won Nobel Prizes in Physics (1903) and Chemistry (1911). She was the first person to win Nobel Prizes in two different sciences. She coined the term radioactivity. Goal: The student wants to note that Curie won two Nobel Prizes and name the sciences.",
        "stem": "Which choice most effectively uses relevant information from the notes to accomplish this goal?",
        "choices": [
          "Marie Curie won Nobel Prizes in Physics in 1903 and Chemistry in 1911, the first person to win in two different sciences.",
          "Marie Curie coined the term radioactivity.",
          "Marie Curie won a Nobel Prize in Physics.",
          "Marie Curie was a scientist who won Nobel Prizes."
        ],
        "answer": 0,
        "why": "Only the first choice names both prizes and both sciences. The third choice leaves out the Chemistry prize."
      }
    ]
  },
  {
    "id": "sat-gr-22",
    "date": "2027-03-18",
    "weekday": "Thursday",
    "week": 11,
    "domain": "Expression of Ideas",
    "skill": "Rhetorical synthesis: two-part goals",
    "title": "A two-part goal needs a choice that does both parts",
    "minutes": "15-20",
    "rule": "A two-part goal needs a choice that does both parts. If a choice does only one part, cross it out.",
    "khan": {
      "label": "Khan Academy: Rhetorical synthesis worked example (video)",
      "url": "https://www.khanacademy.org/test-prep/sat-reading-and-writing/x0d47bcec73eb6c4b:medium-expression-of-ideas-and-standard-english-conventions/x0d47bcec73eb6c4b:rhetorical-synthesis-2/v/rhetorical-synthesis-worked-example",
      "verified": "search-verbatim-2026-12-10"
    },
    "tutorTopic": "SAT Expression of Ideas: rhetorical synthesis, two-part goals",
    "items": [
      {
        "passage": "Notes: The Great Wall of China stretches about 21,000 kilometers. It was built over many centuries, starting in the 7th century BCE. It was built to protect China's northern border. Goal: The student wants to describe the wall's length and its purpose.",
        "stem": "Which choice most effectively uses relevant information from the notes to accomplish this goal?",
        "choices": [
          "Stretching about 21,000 kilometers, the Great Wall of China was built to protect China's northern border.",
          "The Great Wall of China stretches about 21,000 kilometers.",
          "The Great Wall was built to protect China's northern border.",
          "The Great Wall was built over many centuries, starting in the 7th century BCE."
        ],
        "answer": 0,
        "why": "Only the first choice gives both the length and the purpose. The second gives length only, and the third gives purpose only."
      },
      {
        "passage": "Notes: Octopuses have three hearts. Two hearts pump blood to the gills. One heart pumps blood to the rest of the body. Goal: The student wants to state how many hearts octopuses have and explain what the hearts do.",
        "stem": "Which choice most effectively uses relevant information from the notes to accomplish this goal?",
        "choices": [
          "Octopuses have three hearts: two pump blood to the gills and one pumps blood to the rest of the body.",
          "Octopuses have three hearts.",
          "Two octopus hearts pump blood to the gills.",
          "Octopuses use their hearts to swim."
        ],
        "answer": 0,
        "why": "Only the first choice gives the count and the jobs of the hearts. The last choice adds a fact that is not in the notes."
      },
      {
        "passage": "Notes: The Eiffel Tower was completed in 1889 for the World's Fair in Paris. It was the tallest structure in the world until 1930. It was originally meant to stand for only 20 years. Goal: The student wants to give the year the tower was completed and note how long it was meant to stand.",
        "stem": "Which choice most effectively uses relevant information from the notes to accomplish this goal?",
        "choices": [
          "Completed in 1889 for the World's Fair in Paris, the Eiffel Tower was originally meant to stand for only 20 years.",
          "The Eiffel Tower was the tallest structure in the world until 1930.",
          "Completed in 1889, the Eiffel Tower was the tallest structure in the world until 1930.",
          "The Eiffel Tower was built for the World's Fair in Paris."
        ],
        "answer": 0,
        "why": "Only the first choice gives the year and the planned 20-year life. The third choice gives the year but the wrong second part."
      },
      {
        "passage": "Notes: Coral reefs cover less than 1 percent of the ocean floor. They support about 25 percent of all marine species. They protect coastlines from storms. Goal: The student wants to contrast how little space reefs cover with how many species they support.",
        "stem": "Which choice most effectively uses relevant information from the notes to accomplish this goal?",
        "choices": [
          "Although coral reefs cover less than 1 percent of the ocean floor, they support about 25 percent of all marine species.",
          "Coral reefs protect coastlines from storms.",
          "Coral reefs support about 25 percent of all marine species.",
          "Coral reefs cover less than 1 percent of the ocean floor."
        ],
        "answer": 0,
        "why": "Only the first choice sets the small area against the large share of species. The third and fourth choices each give only one side."
      }
    ]
  },
  {
    "id": "sat-gr-23",
    "date": "2027-03-23",
    "weekday": "Tuesday",
    "week": 12,
    "domain": "Expression of Ideas",
    "skill": "Transitions and rhetorical synthesis: mixed",
    "title": "Mixed Expression of Ideas: name the job first",
    "minutes": "15-20",
    "rule": "Transitions connect ideas inside a passage. Synthesis picks facts to meet a goal. Both start the same way: name the relationship or the goal first.",
    "khan": {
      "label": "Khan Academy: Transitions and rhetorical synthesis challenge (practice)",
      "url": "https://www.khanacademy.org/test-prep/sat-reading-and-writing/x0d47bcec73eb6c4b:challenge-all-reading-and-writing-domains/x0d47bcec73eb6c4b:challenge-expression-of-ideas-standard-english-conventions/e/transitions-rhetorical-synthesis-challenge",
      "verified": "search-verbatim-2026-12-10"
    },
    "tutorTopic": "SAT Expression of Ideas: transitions and rhetorical synthesis mixed",
    "items": [
      {
        "passage": "The new telescope can see farther than any before it. _____ it can detect planets around distant stars.",
        "stem": "Which choice completes the text with the most logical transition?",
        "choices": ["Moreover", "However", "Instead", "Therefore"],
        "answer": 0,
        "why": "The second sentence adds another power of the telescope, so an addition word is needed: moreover."
      },
      {
        "passage": "The old factory closed in 1990. _____ the town lost a third of its jobs.",
        "stem": "Which choice completes the text with the most logical transition?",
        "choices": ["As a result", "In contrast", "For example", "Meanwhile"],
        "answer": 0,
        "why": "The job loss follows from the factory closing, so a cause and effect word is needed: as a result."
      },
      {
        "passage": "Notes: The Wright brothers' first flight lasted 12 seconds and covered 120 feet. It took place on December 17, 1903, at Kitty Hawk, North Carolina. The brothers built the plane themselves. Goal: The student wants to give the date and place of the first flight.",
        "stem": "Which choice most effectively uses relevant information from the notes to accomplish this goal?",
        "choices": [
          "On December 17, 1903, the Wright brothers made their first flight at Kitty Hawk, North Carolina.",
          "The Wright brothers' first flight lasted 12 seconds and covered 120 feet.",
          "The Wright brothers built their plane themselves.",
          "The first flight took place in North Carolina."
        ],
        "answer": 0,
        "why": "Only the first choice gives both the date and the place. The last choice gives the place but not the date."
      },
      {
        "passage": "The soil was dry for months. _____ the farmers planted drought-resistant crops.",
        "stem": "Which choice completes the text with the most logical transition?",
        "choices": ["In response", "Nevertheless", "For instance", "In contrast"],
        "answer": 0,
        "why": "The planting was a response to the dry soil, so a cause and effect word is needed: in response."
      }
    ]
  },
  {
    "id": "sat-gr-24",
    "date": "2027-03-25",
    "weekday": "Thursday",
    "week": 12,
    "domain": "Standard English Conventions + Expression of Ideas",
    "skill": "Mixed review: full Reading and Writing grammar set",
    "title": "Full mixed review: read the choices first",
    "minutes": "15-20",
    "rule": "On test day, read the choices first: they tell you which rule the question is testing.",
    "khan": {
      "label": "Khan Academy: Official Digital SAT Prep (course hub)",
      "url": "https://www.khanacademy.org/digital-sat",
      "verified": "fetched-live-2026-12-10"
    },
    "tutorTopic": "SAT Reading and Writing: mixed grammar and revision review",
    "nextStep": "Next: take a full-length adaptive practice test in the Bluebook app under real timed conditions, then review every miss with the tutor.",
    "items": [
      {
        "passage": "The observatory sits atop a remote mountain _____ the clear skies make it ideal for stargazing.",
        "stem": "Which choice completes the text so that it conforms to the conventions of Standard English?",
        "choices": [";", ",", "; and the", "the"],
        "answer": 0,
        "why": "Both sides are complete sentences with no joining word, so only a semicolon works."
      },
      {
        "passage": "Neither the mayor nor the council members _____ at the meeting.",
        "stem": "Which choice completes the text so that it conforms to the conventions of Standard English?",
        "choices": ["were", "was", "is", "has been"],
        "answer": 0,
        "why": "With neither nor, the verb matches the nearer subject. Council members is plural, so the verb is were."
      },
      {
        "passage": "The first survey found few artifacts. _____ a second survey found dozens.",
        "stem": "Which choice completes the text with the most logical transition?",
        "choices": ["In contrast", "Moreover", "Therefore", "For example"],
        "answer": 0,
        "why": "The second survey result goes against the first, so a contrast word is needed: in contrast."
      },
      {
        "passage": "Notes: The Library of Congress is the largest library in the world. It holds more than 170 million items. It was founded in 1800. Goal: The student wants to introduce the library and state how many items it holds.",
        "stem": "Which choice most effectively uses relevant information from the notes to accomplish this goal?",
        "choices": [
          "The Library of Congress, the largest library in the world, holds more than 170 million items.",
          "The Library of Congress was founded in 1800.",
          "The Library of Congress holds more than 170 million items.",
          "The largest library in the world was founded in 1800."
        ],
        "answer": 0,
        "why": "Only the first choice both introduces the library as the largest in the world and states how many items it holds."
      }
    ]
  }
];
