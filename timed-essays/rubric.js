/* ===== TIMED ESSAYS — B.E.S.T. WRITING RUBRIC (Workstream 4) =====
   Grades 7-10 Argumentation Rubric, FLDOE Office of Assessment.
   Transcribed from the 2026 Grade 10 B.E.S.T. Writing Test Release
   Support Document (which reprints the rubric in full) and checked
   against the standalone rubric PDF and the 2022 Grade 10 Scoring
   Sampler, Dec 10, 2026. Official source:
   https://origin.fldoe.org/file/20102/7-10BESTWritingArgumentationRubric.pdf
   Scoring: 3 domains x 1-4 points = 12 total. Responses are scored
   holistically by domain: a response earns a score point by
   demonstrating MOST of the descriptors at that point, not all.
   Score-point labels: 4 = above grade-level accomplishment
   demonstrated; 3 = within the range of grade-level performance;
   2 = approaching the range of grade-level performance;
   1 = below grade-level performance.
   THE CITATION RULE (rubric footnote, mechanical, not holistic):
   "Citation is not a holistic consideration. Without citation, the
   highest score possible in Development is 2." The scoring code in
   this file enforces it, and the workspace UI enforces it too.
   Counterclaims: in the 7-10 argumentative rubric they are scored at
   EVERY point (fully addressed at 4, sufficiently at 3,
   insufficiently at 2, absent or confusing at 1). ================ */

var BEST_WRITING_RUBRIC = {
  name: "B.E.S.T. Writing, Grades 7-10, Argumentation",
  totalPoints: 12,
  domains: ["purpose", "development", "language"],
  domainLabels: {
    purpose: "Purpose/Structure",
    development: "Development",
    language: "Language"
  },
  scoreLabels: {
    4: "Above grade-level accomplishment demonstrated",
    3: "Within the range of grade-level performance",
    2: "Approaching the range of grade-level performance",
    1: "Below grade-level performance"
  },
  citationRule: "Citation is not a holistic consideration. Without citation, the highest score possible in Development is 2.",
  descriptors: {
    purpose: {
      4: [
        "Position is focused on the task and consistently maintained throughout.",
        "Organizational structure strengthens the response and allows for the advancement of the argument.",
        "Purposeful transitional strategies connect ideas within and among paragraphs, creating cohesion.",
        "Effective introduction and conclusion enhance the essay."
      ],
      3: [
        "Position is focused on the task and generally maintained throughout.",
        "Organizational structure is logical and allows for the advancement of the argument.",
        "Purposeful transitional strategies connect ideas within and among paragraphs.",
        "Sufficient introduction and conclusion contribute to a sense of completeness."
      ],
      2: [
        "Position may be unclear, loosely related, or insufficiently sustained within the task.",
        "Organizational structure may be repetitive or inconsistent, disrupting the advancement of ideas.",
        "Transitions attempt to connect ideas but may lack purpose and/or variety.",
        "Introduction and conclusion may be present but repetitive, simplistic, or otherwise ineffective."
      ],
      1: [
        "Position may be absent, ambiguous, or confusing, demonstrating lack of awareness of task.",
        "Demonstrates little or no discernible organizational structure.",
        "Transitions may be absent or confusing.",
        "Introduction and conclusion may be unrelated to the response and/or create confusion.",
        "Too brief to demonstrate knowledge of purpose, structure, or task."
      ]
    },
    development: {
      4: [
        "Skillful development demonstrates thorough understanding of the topic.",
        "Effective elaboration may include original student writing combined with (but may not be limited to) paraphrasing, text evidence, examples, definitions, narrative, and/or rhetorical techniques as appropriate to enhance the argument.",
        "Smoothly integrated, relevant evidence from multiple sources lends credibility to the argument.",
        "Grade-level expectations for counterclaim(s) are fully addressed.",
        "Evidence is appropriately cited."
      ],
      3: [
        "Logical development demonstrates understanding of the topic.",
        "Adequate elaboration may include (but may not be limited to) a combination of original student writing with paraphrasing, text evidence, examples, definitions, narrative, and/or rhetorical techniques as appropriate to support the argument.",
        "Relevant, integrated evidence from multiple sources lends credibility to the argument.",
        "Grade-level expectations for counterclaim(s) are sufficiently addressed.",
        "Evidence is appropriately cited."
      ],
      2: [
        "Development may demonstrate partial or incomplete understanding of the topic.",
        "Elaboration may attempt to develop the argument but may rely heavily on the sources, provide loosely related information, be repetitive or otherwise ineffective.",
        "Evidence may be partially integrated and/or related to the topic but unsupportive of or disconnected from the argument.",
        "Grade-level expectations for counterclaim(s) are insufficiently addressed.",
        "Lacks appropriate citations."
      ],
      1: [
        "Response may demonstrate lack of understanding of the topic and/or lack of development.",
        "Elaboration may consist of confusing ideas or demonstrate lack of knowledge of elaborative techniques.",
        "Evidence from the sources may be absent, vague, and/or confusing.",
        "Counterclaim(s) are absent or confusing.",
        "Lacks appropriate citations.",
        "Too brief to demonstrate knowledge of elaboration, topic, or sources."
      ]
    },
    language: {
      4: [
        "Integration of academic vocabulary strengthens and furthers ideas.",
        "Skillful use of varied sentence structure contributes to fluidity of ideas.",
        "Use of standard English grammar, punctuation, capitalization, and spelling demonstrates consistent command of the communication of ideas.",
        "Tone and/or voice strengthens the overall argument."
      ],
      3: [
        "Integration of academic vocabulary demonstrates clear expression of ideas.",
        "Sentence structure is varied and demonstrates grade-appropriate language facility.",
        "Use of grammar, punctuation, capitalization, and spelling demonstrates grade-appropriate command of standard English conventions.",
        "Tone and/or voice is appropriate for the overall argument."
      ],
      2: [
        "Vocabulary and word choice may be imprecise or basic, demonstrating partial command of expression of ideas.",
        "Sentence structure may be partially controlled, somewhat simplistic, or lacking grade-appropriate language facility.",
        "Inconsistent use of correct grammar, punctuation, capitalization, and/or spelling; may contain multiple distracting errors, demonstrating partial command of standard English conventions.",
        "Tone and/or voice may be inconsistent.",
        "May be grammatically accurate but too brief to demonstrate grade-appropriate command of language skills."
      ],
      1: [
        "Vocabulary and word choice may be vague, unclear, or confusing.",
        "Sentence structure may be simplistic or confusing.",
        "Use of grammar, punctuation, capitalization, and/or spelling may contain a density and variety of severe errors, demonstrating lack of command of standard English conventions, often obscuring meaning.",
        "Tone and/or voice may be inappropriate.",
        "Brevity with errors demonstrates lack of command of language skills."
      ]
    }
  },
  /* Plain-language self-checks shown beside each domain in the
     workspace scoring panel. These are prompts for the scorer, not
     rubric text, and never replace the descriptors above. */
  selfChecks: {
    purpose: "Can a reader state your position in one sentence? Does each paragraph move the argument forward in order?",
    development: "Did you use evidence from at least two sources, explain what each piece proves, answer the counterclaim, and cite every source idea?",
    language: "Is the vocabulary academic, are sentences varied, and is the tone formal and steady all the way through?"
  }
};

/* Scoring with the citation rule built in. scores = { purpose, development,
   language } each 1-4 (or 0/null when not scored). hasCitation = true when
   the essay attributes evidence to a source anywhere (name, "Source 1",
   quotation with attribution). Returns { scores, total, capped, notes }.
   capped = true when the Development score was lowered by the rule. */
function bestWritingScore(scores, hasCitation){
  var out = { scores: {}, total: 0, capped: false, notes: [] };
  ["purpose", "development", "language"].forEach(function(d){
    var v = parseInt(scores[d], 10);
    if(isNaN(v) || v < 1) v = 0;
    if(v > 4) v = 4;
    out.scores[d] = v;
  });
  if(!hasCitation && out.scores.development > 2){
    out.scores.development = 2;
    out.capped = true;
    out.notes.push("Development capped at 2: the essay does not cite its sources. " + BEST_WRITING_RUBRIC.citationRule);
  }
  if(!hasCitation && out.scores.development > 0){
    out.notes.push("No citation was marked. A response without citation cannot score above 2 in Development, no matter how strong the argument is.");
  }
  out.total = out.scores.purpose + out.scores.development + out.scores.language;
  return out;
}

/* Quick citation detector for the workspace warning only (not a scorer):
   looks for "Source 1/2/3", "according to", or a quoted attribution.
   The parent/self scorer still confirms with the checkbox, because a
   detector can be fooled and the rule is too sharp to automate. */
function bestWritingLooksCited(text){
  if(!text) return false;
  return /source\s*[123]|according to|\(Source|Source [123]/i.test(text);
}

if(typeof module !== "undefined" && module.exports){
  module.exports = { BEST_WRITING_RUBRIC: BEST_WRITING_RUBRIC, bestWritingScore: bestWritingScore, bestWritingLooksCited: bestWritingLooksCited };
}
