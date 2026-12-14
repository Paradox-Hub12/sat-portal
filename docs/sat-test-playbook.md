# SAT Portal: how we make full-length SAT practice tests

This is the complete method behind the 20 practice tests on sat.myroughpage.com (Free 1-10, Adaptive 1-10).
It is written so that any person or AI chat, even years from now and with no other context, can make new
tests at the same level from scratch, check them the same way, and publish them on this site.

Read it top to bottom once. Then use section 13 (the step-by-step workflow) and the checklists.

Contents

1. Non-negotiable rules
2. The real digital SAT (what we copy, and what to re-check every year)
3. Our two test types, routing and scoring
4. Module blueprints (question slots, domains, difficulty)
5. What "hard" really means, and how we rate difficulty
6. Writing Reading and Writing questions
7. Writing Math questions
8. Originality, copyright and topic overlap
9. Answer keys, choice order and explanations
10. The quality gates (every test must pass all of them)
11. The test file format (JSON schema)
12. Putting a test on the site (build, checks, PR, sitemap)
13. Step-by-step workflow from request to live
14. Adapting a draft made somewhere else (for example ChatGPT)
15. Mistakes we have already made (do not repeat them)
16. Appendix A: scripts (copy and run)
17. Appendix B: prompts for blind solvers and the difficulty rater
18. Appendix C: topics, books and templates already used

---

## 1. Non-negotiable rules

1. **Full-length only.** Every practice test is a complete digital SAT: 98 questions a student sees
   (2 Reading and Writing modules of 27, 2 Math modules of 22) at full time. An adaptive test holds 147
   questions (Module 1 plus an easier and a harder Module 2 in each section). Never make a mini test,
   a short test, a "sample" test or a section-only test.
2. **Realistic.** Same structure, timing, question types, wording of question stems, passage lengths and
   difficulty spread as the real digital SAT (Bluebook).
3. **Quality first, and aim harder from the start.** Every time we wrote "hard" items without
   calibration, independent solvers rated them medium. Write harder than you think you need, then
   calibrate (section 5).
4. **Free.** Every test, adaptive ones included, is free with no sign-up. No paywall.
5. **Original.** Official College Board material is used only to learn format, difficulty and distractor
   style. Never copy or lightly paraphrase an official question or passage (section 8).
6. **Correct.** Zero wrong keys and zero questions with two defensible answers. Every Math key is checked
   in code, and every question is solved blind by independent solvers (section 10).
7. **Balanced keys.** In every module no answer letter is correct more than 35% of the time, and the
   same letter is never correct 3 times in a row. The site also reshuffles choices on every attempt.
8. **Confirm with the owner first.** The site owner (ParadoX) wants back and forth before anything is
   built or changed. Propose the plan (which tests, topics, difficulty, anything new) and wait for a clear
   yes. Show the finished test (preview or summary) before it goes live unless they said "just launch".
9. **Plan SEO before anything new.** Tests have no pages of their own, but the practice tests page
   description and sitemap date must be updated when tests are added (section 12).
10. **Ship through a pull request** to the repo `Paradox-Hub12/sat-portal`. The site is GitHub Pages
    from `main`.
11. **Report honestly.** Lead every report with weaknesses. Give each check a status: PASS, FAIL, NOT RUN
    or PROVISIONAL. Never claim a check that was not actually run, and never call a test "verified"
    because a script agrees with the stored key (that only shows the file is self-consistent).
12. **Never silently overwrite a live test.** A fix to a live test is its own reviewed change (PR) with a
    list of the items changed, before and after. Never use an old test as the source of "new" items.

---

## 2. The real digital SAT

These facts were true from 2024 through 2026. **Re-check them on satsuite.collegeboard.org at the start
of any new batch** (search "digital SAT test specifications" and "assessment framework for the digital
SAT suite"). If the College Board changed anything, update this file first.

### Official source register (recheck and update the date each time)

Checked 2026-12-14. Record the URL, the date you checked and anything that changed.

- Structure: https://satsuite.collegeboard.org/sat/whats-on-the-test/structure
- How scores are calculated: https://satsuite.collegeboard.org/scores/what-scores-mean/how-scores-calculated
  (real scoring uses item response theory and unscored pretest items; our simple router and score
  estimate are not that system and must never be called official)
- Reading and Writing skills: https://satsuite.collegeboard.org/k12-educators/about/alignment/reading
- Math skills: https://satsuite.collegeboard.org/k12-educators/about/alignment/math
- Domains, skills and difficulty: https://satsuite.collegeboard.org/practice/content-domains
- Grid-in rules: https://satsuite.collegeboard.org/sat/whats-on-the-test/math/student-produced
- Official example questions (for calibration, never copying):
  https://satsuite.collegeboard.org/practice/student-question-bank/reading-writing and the Bluebook
  practice tests

### Structure and timing

| Section | Modules | Questions per module | Time per module | Total |
|---|---|---|---|---|
| Reading and Writing (RW) | 2 | 27 | 32 min | 54 q, 64 min |
| Math | 2 | 22 | 35 min | 44 q, 70 min |

- Order: RW Module 1, RW Module 2, 10-minute break, Math Module 1, Math Module 2.
- On the real test, 2 questions per module are unscored pretest items. We score all questions.
- Calculator (Desmos) is allowed on all of Math. A reference sheet is available.
- Scores: 200-800 per section, 400-1600 total.
- Multistage adaptive: Module 1 in each section is a broad mix (easy, medium, hard). Performance on
  Module 1 decides whether Module 2 is the easier or the harder version. Only the harder Module 2 can
  reach the top scores.

### Reading and Writing

- Every question has its own short passage (25-150 words) or a pair of short texts, and one question.
- Four content domains, always in this order inside a module, with question types grouped:

| Domain | Share of RW | Skills (official names) |
|---|---|---|
| Craft and Structure | ~28% (13-15 of 54) | Words in Context, Text Structure and Purpose, Cross-Text Connections |
| Information and Ideas | ~26% (12-14) | Central Ideas and Details, Command of Evidence: Textual, Command of Evidence: Quantitative, Inferences |
| Standard English Conventions | ~26% (11-15) | Boundaries, Form, Structure, and Sense |
| Expression of Ideas | ~20% (8-12) | Transitions, Rhetorical Synthesis |

- Passages cover literature (prose, poetry, older texts), history/social studies, the humanities and
  science. Quantitative evidence uses tables, bar graphs and line graphs.
- All RW questions are 4-option multiple choice.

### Math

| Domain | Share of Math | Skills (official names) |
|---|---|---|
| Algebra | ~35% (13-15 of 44) | Linear equations in one variable; Linear equations in two variables; Linear functions; Systems of two linear equations in two variables; Linear inequalities in one or two variables |
| Advanced Math | ~35% (13-15) | Equivalent expressions; Nonlinear equations in one variable and systems of equations in two variables; Nonlinear functions |
| Problem-Solving and Data Analysis | ~15% (5-7) | Ratios, rates, proportional relationships, and units; Percentages; One-variable data: distributions and measures of center and spread; Two-variable data: models and scatterplots; Probability and conditional probability; Inference from sample statistics and margin of error; Evaluating statistical claims: observational studies and experiments |
| Geometry and Trigonometry | ~15% (5-7) | Area and volume; Lines, angles, and triangles; Right triangles and trigonometry; Circles |

- About 75% multiple choice (4 options) and about 25% student-produced response ("grid-in", SPR).
- SPR rules (real test): up to 5 characters for a positive answer, 6 with a minus sign; fractions and
  decimals both accepted; a decimal that does not fit must be truncated or rounded to fill the space
  (for 2/3: 2/3, .6666, .6667, 0.666, 0.667 are accepted; 0.66, .67 are not); no mixed numbers.
- About 30% of Math questions are set in context (word problems); the rest are pure math.

### Official reference material we used (for format and calibration only)

- College Board "SAT Practice Test 4-11" PDFs with answer explanations (uploaded by ParadoX; these are
  printed linear versions with 33 RW / 27 Math per module, so do NOT copy their sizes; Bluebook sizes
  above are the truth). Practice Test 11 answers and the "digital-sat-sample-questions.pdf" are kept in
  the project files.
- An old 2023 paper SAT answer key was also uploaded. It is excluded (outdated format and probably leaked
  secure material). Never use leaked or secure test material.
- Bluebook's free official practice tests are the best calibration source. Get the newest ones from
  the College Board when calibrating.

---

## 3. Our two test types, routing and scoring

### Free (non-adaptive) test: 4 modules, 98 questions

- RW Module 1 (27, 32 min), RW Module 2 (27), Math Module 1 (22, 35 min), Math Module 2 (22).
- Module 1 is a full mix like a real routing module. **Module 2 is at the level of the real harder
  Module 2** (since Free Test 4). Everyone gets the same questions.

### Adaptive test: 6 modules, 147 questions

- `rw 1 routing`, `rw 2 easier`, `rw 2 harder`, `math 1 routing`, `math 2 easier`, `math 2 harder`.
- Routing: a student who answers **60% or more** of Module 1 correctly gets the harder Module 2,
  otherwise the easier one. Because the site checks `correct / total >= 0.6`, that means **17+ of 27 in RW**
  (16/27 is 59.3%) and **14+ of 22 in Math**. ChatGPT drafts route RW at 16; our site does not. These are
  house thresholds, not calibrated against real SAT data. Set in `assets/sat.js` as `ROUTE_AT = 0.6` and
  stored in the JSON as `"routing": {"rw": {"threshold": 0.6}, "math": {"threshold": 0.6}}`.

### Score estimate (assets/sat.js, `sectionScore()`; since 2026-12-14)

The site uses a simplified version of the item response theory (IRT) the real SAT uses. We have no student
data, so question difficulties come from our labels, and the score scale comes from official tables.

- **Each question's difficulty** comes from its label and module: easy -1, medium 0, hard +1 (3-parameter
  model, slope 0.8 x 1.7, guessing 0.2 for multiple choice and 0 for grid-ins). In the easier Module 2 every
  label counts 0.25 easier, in the harder Module 2 0.25 harder. Free tests use the labels only.
- **Skill** is estimated from exactly which questions the student got right (the most likely skill, with a
  weak pull toward average). A wrong answer on an easy question costs more than one on a hard question. The
  pattern can move the score by **at most 50 points** either way from the typical score for that number
  right, because our labels are careful judgments, not difficulties measured on real students.
- **The 200-800 scale** is fitted to the College Board's official raw-to-score tables for the paper versions
  of digital Practice Tests 4, 5, 7, 9 and 11 (mean of each range; `SCORE.REF`). A skill is turned into the
  share an average-mix (30/40/30) official form would have right at that skill, then read off that table.
  So 50% right on a 30/40/30 test is about 450-460, like the official tables, and 50% right on one of our
  harder tests is worth more (about 500-550).
- All right = 800, none right = 200. Near the guessing floor the score leans on the actual share right.
- **The easier path tops out around 600-650** and the harder path reaches 800. Nothing is hard-coded: it
  follows from the difficulty of the questions on each path.
- **Routing cutoff checked 2026-12-14:** 2,000+ simulated students per adaptive test at every cutoff from 40%
  to 70%. The score error hardly changed (about ±31-33 points per section at every cutoff), so we kept 60%.
  Simulated error is about ±31 on adaptive tests and ±35 on free tests, close to the real SAT's own
  margin (about ±30-40 per section).
- Because the score depends on the difficulty labels, **labels must be honest** (section 5). A test with
  mislabelled questions gets wrong scores.
- Scores students saved before 2026-12-14 keep the old numbers (the old formula was a straight line:
  weights 1/1.25/1.5, free 200+600·s, easier 200+400·s, harder 300+500·s).

**Every new test must pass `node tools/check-scoring.js`** (add `--table` for a score table per path,
`--sim` for simulated accuracy and routing share). It fails a test when the score ever drops as more
answers are right, when the easier path's best possible score is above 680 or below 520, or when the
weakest harder-path result (just routed, nothing right in Module 2) is above 520. If it fails, the
difficulty labels or the module mix are off: fix the test, not the scoring. Change `SCORE` in
`assets/sat.js` only on purpose, for every test at once, and re-run the check on all tests.

### Answer order on the site

- `makeOrder()` shuffles the choices of every multiple-choice question for each new attempt, redrawing
  until every module has no letter above 35% and no run longer than 2, and a retry never puts a key
  under the same letter as the last attempt. `qv()` relabels "Choice X" / "choice X" / "Choices A and C"
  inside explanations to match. This is why explanations must name choices only as "Choice X".

---

## 4. Module blueprints

### Reading and Writing: 27 slots (use this order)

| Slots | Skill | Count |
|---|---|---|
| 1-4 | Words in Context | 4 |
| 5-6 | Text Structure and Purpose | 2 |
| 7 (or 7-8) | Cross-Text Connections | 1-2 |
| next | Central Ideas and Details | 2 |
| next | Command of Evidence: Textual | 1-2 |
| next | Command of Evidence: Quantitative (table or graph) | 1-2 |
| next | Inferences | 1-2 |
| next | Boundaries | 3-4 |
| next | Form, Structure, and Sense | 3-4 |
| next | Transitions | 2-3 |
| 25-27 (or 26-27) | Rhetorical Synthesis (student notes) | 2-3 |

Per module: Craft and Structure 7-8, Information and Ideas 7, Conventions 7, Expression of Ideas 5-6
(total 27). Each module must have at least one quantitative item with a real graph or table.
Within each skill group, put easier items first and harder items later (the real test roughly does this).

### Math: 22 slots

- Domains per module: Algebra 7-9, Advanced Math 7-9, PSDA 3-4, Geometry and Trigonometry 3-4.
- 5-6 SPR (grid-in) per module, spread through the module (not all at the end).
- Every Math module has at least 2 data displays (graph, scatterplot, table or figure), at least one
  trigonometry or circle item, and a mix of context and pure items.
- Order: roughly easiest to hardest across the module, domains mixed.

### Difficulty mix per module (labels after honest calibration)

| Module | Easy | Medium | Hard |
|---|---|---|---|
| Free Module 1 / adaptive routing Module 1 | 4-8 | 9-12 | 5-10 |
| Adaptive easier Module 2 | 6-13 | 9-16 | 0-6 |
| Free Module 2 / adaptive harder Module 2 | 0-1 | 9-16 | 11+ labelled, of which Math has **7+ items rated 4-5** on the anchored rater (aim for 9-10) |

Extra targets: the adaptive easier Module 2 still has **4-6 genuinely hard items**; Module 1 has real hard
items, not mostly easy ones; the hard RW Module 2 aims for **8+ truly top-band items** (9-10 is better),
knowing that RW rates low on the rater (section 5), so label honestly and say when it falls short. A
shortfall is a weakness to fix by replacing weak items, not by relabelling.

Look at the live tests for reference: `node tools/check-tests.js` prints the mix of every path.
Adaptive Test 10 and Free Test 10 are good current models.

Easier Module 2 is still a real SAT module: it is not trivially easy. A student on the easier path can
reach about 600.

---

## 5. What "hard" really means, and how we rate difficulty

This is the part we got wrong most often. Lessons learned:

- **Writers overrate their own items.** Labels on batches 1-3 were inflated: "hard" items were 1-2 step
  template math (isosceles area, infinite-solutions system, f(x−3)+1) and short, plain RW passages with
  one or two obviously off-topic distractors.
- **An AI solver's raw "easy/medium/hard" rating is not comparable across runs** and rates even the
  official late-module items mostly "medium". Calibrate against official anchor items, never the raw
  rating.
- **The anchored rater (method we settled on, 2026-12-04):**
  1. Use one fresh rater (an independent AI agent) for the whole job.
  2. First give it an official anchor: the last ~10 questions of an official harder Math Module 2 (we used
     College Board Practice Test 11 Module 2). It rates each on a 1-5 scale. On this scale the official
     anchor module gets 7 items at 4+ with a top-8 average of about 3.9.
  3. Then give it your items mixed with a few control items from live tests, with all names and labels
     hidden (each item gets a random id like S407; keep a separate id-to-source key file).
  4. It returns, per item: its answer, a 1-5 difficulty, a short note and any issue.
- **Pass mark for a hard Math Module 2: 7 or more items rated 4-5** and top-8 average about 3.9 or more
  ("match the official module"). Every live hard Math M2 passes this.
- **Labels:** rating 1 = easy, 2-3 = medium, 4-5 = hard. Label honestly. If a "hard" item rates 3, either
  replace it or relabel it medium.
- **What rates 4-5 in Math:** counting / integer-constraint items (how many lattice points, area equals
  perimeter with integer sides), parameter items (for what k does the system have no solution, exactly one
  intersection, a quadratic with a given property), two-idea geometry (similar triangles plus a circle,
  trig plus area), structure insight (seeing that x + 1/x = 5 gives x² + 1/x² = 23), combined
  percent-change with an unknown, extraneous roots, max/min with constraints on data (greatest possible
  largest value given mean and median), and items that resist a quick Desmos solve.
- **What stays at 3 even when it looks hard:** plain vertex form, discriminant plug-in, single percent
  change, plain line-circle chord, Thales circle, f(ax + b) linear shifts, reading a value off a graph.
- **Reading and Writing:** the rater rates the official RW harder module at about 2.4 on average, and new
  RW items rate 1-3 even when dense. So RW "hard" is hard to reach on a rater. What makes RW truly hard:
  - long, dense passages (90-150 words) in an academic or older literary register;
  - all 4 choices plausible, with the best wrong choice true-but-not-supported, too strong, too narrow,
    or right about the wrong part of the passage;
  - harder vocabulary in Words in Context (provisional, conditioned, augmented, tempered, qualified),
    with every option a real meaning of a related word;
  - inference and evidence items that need two steps;
  - conventions items that test subtle structures (supplements with dashes, colon before an
    explanation, subject-verb agreement across a long interrupter, possessive vs plural in context);
  - rhetorical synthesis where two choices both use the notes but only one meets the stated goal.
- **Do not fake difficulty** with length, long arithmetic, messy decimals or rare words. Difficulty must
  come from the reasoning.
- **Write a one-line rationale for every hard item** (keep it in the source file): what is unknown, what
  must be connected, which tempting mistake it sets up, and why it stays hard with Desmos or careful
  reading. If you cannot write it, the item is probably not hard.
- **Method that works for rebuilding a hard module:** rate the whole module first (baseline), then replace
  the items that rate 3 at the later positions with counting/parameter/two-idea items, and re-rate only the
  new ones. Drop a replacement RW item if it rates lower than the item it replaced.

---

## 6. Writing Reading and Writing questions

### Passage rules

- 25-150 words per passage (pairs: each text shorter, total within ~150). Easy items can be 30-60 words,
  hard items 90-150. Conventions items are usually shorter than reading items. Do not pad grammar passages
  to 100+ words just to look hard.
- Target average passage length: Module 1 about 65-85 words, easier Module 2 about 55-75, harder Module 2
  about 100-120 (many hard passages 100-150). Measure the displayed text (strip HTML; for paired texts count
  both; for rhetorical synthesis count the notes). Report min, max and mean per module. Never pad to hit
  an average; write a shorter passage when the skill needs less and a fuller one elsewhere.
- Every sentence must have a job: context, a qualification, evidence, a contrast, an alternative cause, a
  literary voice, or the grammar point being tested. Delete empty description, repeated claims and
  generic "more research is needed" lines. Do not give every passage the same shape (for example
  "experiment, then a generic caution"). Read each passage aloud once.
- Every sentence must be needed and must follow from the one before. **No stuck-in filler sentences.**
  Watch pronoun and article order: "the technician" cannot appear before "a technician" is introduced;
  "They" must clearly refer to the right noun.
- Mix of subjects in each module: literature (at least 2), history/social studies, humanities/arts,
  natural science, social science. Include at least one paired-text item and one older-style text.
- At least 2 literary passages per RW module. Give the actual prose or verse, with imagery, action or
  tension, never a summary like "In an original fictional story, ...".
- Vary the argument structures: alternative mechanism, selection bias, reading of a text, limits of the
  evidence, boundary conditions, opposing models, qualified agreement, scope of a claim. Hard items
  should make the student connect details, not find one highlighted sentence.
- Keep vocabulary in the SAT range: no gratuitous rare words ("underdetermined", "incommensurable").
  Do not reuse an author, book or central topic in two modules of the same test.
- Literature: original fiction or poetry written for the test, or a short public-domain excerpt (first
  published before 1929), credited the way the SAT does: "The following text is from Thomas Hardy's 1874
  novel <i>Far from the Madding Crowd</i>. Gabriel Oak is a young farmer in an English village." Do not
  put labels like "The following is original literary prose." inside a passage.
- Made-up studies and data must look realistic and be labelled hypothetical where needed; the test's
  `note` field says so. Do not invent quotes for real living people.
- Real people and events: be factually correct. If unsure, write about an invented researcher.

### Question stems (use the real wording)

- Words in Context: "Which choice completes the text with the most logical and precise word or phrase?"
  (or "...as used in the text, what does the word X most nearly mean?")
- Text Structure: "Which choice best describes the function of the underlined sentence in the text as a
  whole?" / "Which choice best describes the overall structure of the text?" / "...main purpose of the text?"
- Cross-Text: "Based on the texts, how would the author of Text 2 most likely respond to ... in Text 1?"
- Central Ideas: "Which choice best states the main idea of the text?"
- Evidence (textual): "Which finding, if true, would most directly support the researcher's claim?" /
  "Which quotation from the poem most effectively illustrates the claim?"
- Evidence (quantitative): "Which choice most effectively uses data from the graph to complete the
  statement?"
- Inferences: "Which choice most logically completes the text?"
- Conventions: "Which choice completes the text so that it conforms to the conventions of Standard
  English?"
- Transitions: "Which choice completes the text with the most logical transition?"
- Rhetorical Synthesis: "While researching a topic, a student has taken the following notes:" then bullet
  notes, then "The student wants to [goal]. Which choice most effectively uses relevant information from
  the notes to accomplish this goal?"

### One right answer: checks per skill

- Inferences: the key must follow from the text, not merely be possible in the real world.
- Quantitative evidence: the graph or table must select exactly one choice. Check direction, absolute vs
  relative change, units, groups and denominators.
- Words in Context: every option fits the grammatical slot and is plausible alone.
- Transitions: only one logical relation fits; never two equivalent connectors among the choices.
- Conventions: insert each full option into the full sentence; check punctuation outside the blank,
  clause boundaries, tense, reference and other readings.
- Rhetorical Synthesis: the key meets the stated goal, not just "uses true facts from the notes".
- Structure/purpose: underline exactly the sentence or part the question asks about.
- Graphs in RW: 1-2 real line or bar graphs per module (a table may be extra, not a substitute). The graph
  must be needed to answer.

### Distractor rules

- All four choices must be plausible to a student who skimmed. The best wrong choice should attract strong
  students.
- Wrong-choice families: too broad / too narrow; true in the world but not supported; reverses the
  relationship; right detail, wrong part of the passage; mixes up two people or groups in the text;
  half-right; correct for a different goal (synthesis); grammatically fine but wrong meaning (transitions);
  a real error students make (conventions).
- **No length tell.** The key must not be the uniquely longest choice (ChatGPT drafts did this in 37 of 48
  reading items) and must not be the uniquely shortest either (overcorrection seen in another draft). In a
  module, the key should be uniquely longest or shortest no more often than chance (about 1 in 4).
- **No absolute-word tell.** Do not make every wrong choice the one with "always / never / entirely / must /
  every". Strong words should appear in correct choices sometimes and in wrong ones sometimes.
- **No telegraphed answers.** The passage or prompt must not repeat the key's words; the student must
  reason, not match words.
- Words in Context: every option the same part of speech and register; avoid easy pairs like
  "rapidly / quickly" where two are synonyms (two right answers).
- Conventions: test one decision per item; the other three choices each break one rule.
- Graph items: do not print all values in a caption under the chart (that removes the graph reading). Put
  data in `aria-label` for screen readers only. Values should not all sit exactly on gridlines.

### Avoid template repeats

Across a test and across our live tests, do not reuse the same frame: the same dangling-modifier item in
slot 20 of every module, the same grouped bar graph in slot 13 and two-line graph in slot 14 of every
module, the same notes-list structure, the same "inherited flawed bowl" story. Vary graph types (bar, line,
table, scatterplot), sentence structures and topics.

---

## 7. Writing Math questions

### General rules

- Plan before choosing numbers: the concept, the unknown asked for, the constraints, the representation
  and the solution chain. Never start from an old stem and swap numbers.
- State everything needed for one answer: units, exact or approximate, positive or integer constraints,
  which root is asked for. Check denominators and radicals for excluded values, extraneous roots,
  degenerate cases, integer feasibility and all possible solutions. For a one-answer question, rule out
  every other reading.
- Write the correct answer and solution first, then three wrong answers, each the computed result of a
  named mistake (wrong sign, dropped term, wrong denominator, reversed relationship, wrong root, misread
  graph, off by one, percent vs percentage point, wrong scale power, radius vs diameter, unit mix-up).
  No impossible values (a sine above 1), no two equivalent choices, no duplicates.
- Note the strongest wrong choice and why it fails (in the explanation or the source file).
- Use the official skill names (section 2) in the `skill` field; `tools/check-skills.js` maps them to lessons.
- Context items must be realistic and use units correctly. Numbers must be reasonable.
- Every multiple-choice distractor comes from a real error (sign error, wrong operation, solving for the
  wrong quantity, forgetting a step, using the diameter for the radius, percent of the wrong base, keeping
  an extraneous root). **No throwaway distractors** (like 589824, 16 − 6 for a quadratic answer, or an
  expression nobody would write).
- Choices in numeric order when they are numbers.
- Do not say "two real solutions" in a prompt when the point is to check for an extraneous root.
- A multiple-choice prompt must not say "select its category number" or other leftover grid-in wording.
- Use `<i>x</i>` for variables, `<sup>` for exponents, the real minus sign "−" in displayed math,
  "&lt;" for "<" in HTML.

### SPR (grid-in) rules

- `answer` is a list of accepted strings. The first one is the main answer and must fit: 5 characters,
  6 with a leading minus. Add accepted equivalents: for 35/6 add "5.833"; for 2/3 add ".6666", ".6667",
  "0.666", "0.667". The site compares numbers within 1e-6, so list each rounding you accept.
- Use fraction and negative answers sometimes (real hard items do). Never ask for an irrational exact
  grid-in answer or one that cannot be entered. Test the accepted forms and a few rejected ones (wrong
  rounding like 0.66 for 2/3, a mixed number, a nearby wrong value).
- Explanation starts "The correct answer is X."

### Hard Math recipes that rate 4-5

- How many integer / lattice solutions; greatest or least value under constraints.
- Parameter conditions: no solution / infinitely many / exactly one intersection (line and parabola,
  two lines), a quadratic whose roots satisfy a condition, a circle equation with a given radius after
  completing the square plus a second condition.
- Structure: x + 1/x given, find x² + 1/x²; sum and product of roots without solving; equivalent
  exponential forms with a growth rate per different time unit.
- Two-idea geometry: similar triangles inside a circle, arc length plus sector area, trig ratio of a
  complementary angle used in an area, an inscribed angle plus a chord.
- Data: mean/median with a missing value and a constraint; a change in mean when a value is added; margin
  of error interpretation that needs care; conditional probability from a two-way table with a twist.
- Rational and radical equations with an extraneous root; systems with a nonlinear equation.

### Figures

- Each Math module has 2-3 real data displays (for example a scatterplot with a drawn line of best fit, a
  bar or line graph, a two-way table). Each Math module also has at least one function graph or geometry
  figure, and each test path has trigonometry, angle and circle items.
- Clean tick spacing (0, 10, 20 ...), no value labels printed on bars, axes and units labelled, legends
  that do not cover data, and series told apart by marker or line style, not only by shade.
- In geometry figures mark right angles, equal sides, parallels and given angles. Never let a drawing
  suggest a property the text does not state.
- Check every figure in a real browser at desktop and phone widths.
- Inline SVG using `currentColor` (so it works in light and dark mode), `role="img"` and an
  `aria-label` that describes the figure and holds the data. No hard-coded colors and no `fill="white"`
  (use `fill="none"`). Shading with `fill="currentColor" fill-opacity=".18"`.
- Not drawn to scale only when you say "Note: Figure not drawn to scale."
- Check figures do not overlap labels, do not show a duplicate letter, and label every side the question
  needs. Do not put the figure in the middle of the question sentence.
- Python helpers that draw bar graphs, line graphs, scatterplots, triangles and circles in this style are
  kept in the project files at `sat-portal/tests/source/batch-7/figs7.py` and `batch-10/figs9.py`
  (see Appendix A for the style).

### Templates to avoid (already used, some several times)

8-15-17 and 7-24-25 and 20-21-29 triangles (pick other triples or non-integer cases); line through a point
with integer intercepts; roots-difference k; x² + kx + 12 with integer roots; dice and marble probability;
(2x − 3)²; x + 1/x = 5; f(1) = 12, f(4) = 96 exponential; chords 16 and 30 in a circle of radius 17;
"18 every 45 seconds" rates; pigment 36%/64% mixture; sum of zeros of a shifted function. Before using a
number set, grep the live tests for it (Appendix A, overlap script).

---

## 8. Originality, copyright and topic overlap

- Never copy or closely paraphrase official questions or passages. Use them only to learn style.
- **Coverage grid with fingerprints, before writing.** For every planned item note: module, skill,
  setting, reasoning mechanism, representation, unknown, intended trap and a one-line structural
  fingerprint (for example "recover two functions from their sum and difference, then impose a ratio").
  Compare fingerprints with the live tests before writing and again after revising. A reworded item with
  the same fingerprint, or the same numbers, is a near-copy: replace it with an independent design.
  For RW compare topic, study design, evidence relationship and passage shape. Sharing a syllabus skill or
  standard stem wording is not a duplicate.
- Automated similarity is only a screen. Read the closest matches yourself and record each decision
  (kept, reason / replaced).
- **8-gram check:** no 8-word run (and few 6-word runs) shared with the official tests or our live tests,
  except standard question stems (Appendix A).
- **Topic check:** a new passage must not use a topic the official practice tests use (examples we had to
  drop: honeybees, Atacama/Mars, narwhals, hiccups, torpor, Octavia Butler, Photo 51, Kwolek/Kevlar, O
  Pioneers!, House of Mirth) or one already used in our live tests (Appendix C has the method to list them).
  Grep the live tests for the key nouns of every new passage before writing it out fully.
- **Public-domain excerpts:** allowed since batch 4 (ParadoX chose this on 2026-12-03) for a few
  literature items per test: works first published before 1929, short excerpt, credited. Never reuse a book
  already used (Appendix C) or one used in official practice tests.
- Uploaded reference files are for knowledge only. Never copy them into the site.
- Each test JSON has a `note` that says the questions are original (and, for adapted drafts, that they
  were drafted with an AI tool and then checked and rewritten).

---

## 9. Answer keys, choice order and explanations

- Write each question with the key wherever it naturally goes, then **place the keys at build time** with
  a balancing function (Appendix A `balance()`): per module, no letter above 35%, no run longer than 2,
  letter counts within 2 of each other, and no "blocks of 4" that use each letter once (a pattern ChatGPT
  drafts had). The function permutes choices and rewrites letters in the explanation.
- Also reject visible patterns such as strict alternation (A-B-A-B) or repeated blocks. Record the seed
  used so the build can be reproduced. Never move key positions to hide a length tell: fix the wording.
- The site reshuffles again on every attempt, so the file's order matters only for the first attempt and
  for the balance check, but both must pass.
- **Explanation format (required, checked by `tools/check-tests.js`):**
  - Multiple choice starts with `Choice X is the best answer` (RW) or `Choice X is correct` (Math), where
    X is the key. Then the reasoning. Then one sentence for **every** wrong choice: `Choice B is incorrect
    because ...` or `Choice B results from ...`.
  - Name choices only as "Choice X" or "Choices A and C". Never a bare letter ("B divides 45 by 9") and
    never "option B" or "the second answer", because the site relabels letters after shuffling.
  - Quote the choice text where it helps ("“detect” fits the context").
  - SPR starts with `The correct answer is X.`
- Explanations must be correct. The 2026-12-04 review found 32 explanation errors in otherwise correct
  questions (wrong-choice rationales in Math especially). Check each wrong-choice reason by computing it.

---

## 10. The quality gates (every test must pass all of them)

Run these in order. Fix, then re-run only what failed.

1. **Blueprint check:** module sizes, minutes, domain counts, SPR count, skill order, difficulty mix,
   graphs/figures present. `node tools/check-tests.js` (sizes, minutes, keys, explanation format, SPR
   length, path mix; `--all` lists passages outside 25-150 words). `node tools/check-skills.js` (every
   question maps to a lesson in the right area). `node tools/check-scoring.js` (score estimate for every
   path, section 3).
2. **Math keys in code:** every Math key computed with sympy (Appendix A). Every SPR accepted string
   equal to the answer. Every wrong-choice reason recomputed.
3. **Overlap:** 8-gram check against official tests and all live tests; topic grep; number-set grep
   (Appendix A).
4. **Blind solvers:** independent fresh AI agents (or people) take each module cold, without keys or
   labels, and return answer + confidence + note per item (Appendix B). Use at least 2 solvers per module. Solvers must be truly separate: a script that evaluates the same
   expression the author wrote is not a blind solve. Export a question-only copy (no key, explanation,
   difficulty or notes), commit all answers, then compare. If no independent solver was used, say so.
   **Every key must match.** Any disagreement means either our key is wrong or the item has two defensible
   answers: fix the item, never argue the solver down. Re-solve fixed items.
5. **Difficulty gate:** anchored rater on the hard modules (section 5). Hard Math Module 2: 7+ items at 4-5.
   Relabel or replace items whose rating does not match the label.
6. **Tells:** key letter balance and runs (after balancing); key uniquely longest/shortest count per RW
   module; absolute words in wrong choices; repeated templates; captions that give away graph data
   (Appendix A).
7. **Shuffle check:** simulate 30 retakes per test: no module over 35%, no run over 2, a retry never keeps
   a key under the same letter, and every explanation still names the right letter after relabelling
   (Appendix A `shuf.js`).
8. **End-to-end in a browser** (also test the routing boundaries: 16 vs 17 correct in RW Module 1, 13 vs
   14 in Math Module 1; a few grid-in entries that must be accepted and rejected; timer expiry; a phone-size
   viewport): serve the repo (`python3 -m http.server 8765` from the repo root) and run
   Playwright (Appendix A `e2e.js`): an all-correct run scores 1600 and routes to the harder modules; an
   all-wrong run routes to the easier modules; no console errors. Take screenshots of a few figure items in
   light and dark mode and look at them.
9. **Human-readable review:** read every passage once more for filler sentences, broken references,
   wording slips, wrong facts and HTML that renders oddly (an underline that renders bold, etc.).

Keep the evidence with the sources in the project files (`sat-portal/tests/source/<batch>/`): blind
solver answers, the rater's ratings, the overlap hits and decisions, the tell statistics, and the e2e
output. A report without these files behind it is not proof.

### Release checklist (all must be true before the PR)

- [ ] Right module count, sizes, minutes, domain mix, 5-6 grid-ins per Math module; unique ids.
- [ ] Every passage original (or credited public domain), 25-150 words, sensible averages, no filler.
- [ ] Every Math key computed; every module blind-solved by independent solvers with all keys matching;
      no double answers; every wrong choice a real, computed mistake.
- [ ] Key letters: no letter over 35%, no run over 2, no blocks or alternation; length tells within target.
- [ ] Difficulty: easier Module 2 has 4-6 hard items; hard Math Module 2 has 7+ items rated 4-5 on the
      anchored rater; labels honest; every hard item has a rationale.
- [ ] Graphs: RW line/bar graphs, Math data displays, trig, circles, figures; rendered and checked in
      light, dark and phone widths; no answer-giving captions.
- [ ] Overlap: 8-gram, topic, number-set and fingerprint checks done against all live tests and the
      official references; every close match decided.
- [ ] `check-tests.js`, `check-skills.js`, `check-scoring.js`, shuffle simulation and e2e (both routes, boundaries, 1600
      all-correct, no console errors) pass.
- [ ] Report to the owner lists weaknesses first and marks anything NOT RUN.

---

## 11. The test file format (JSON schema)

File: `tests/<id>.json`, id like `free-test-11` or `adaptive-test-11`.

```json
{
 "id": "adaptive-test-11",
 "title": "Adaptive Full-Length Practice Test 11",
 "adaptive": true,
 "routing": {"rw": {"threshold": 0.6}, "math": {"threshold": 0.6}},
 "note": "All questions are original. Some passages describe hypothetical studies; data labeled hypothetical are invented for practice.",
 "modules": [
  {"section": "rw", "module": 1, "tier": "routing", "minutes": 32, "questions": [ ... 27 ... ]},
  {"section": "rw", "module": 2, "tier": "easier", "minutes": 32, "questions": [ ... 27 ... ]},
  {"section": "rw", "module": 2, "tier": "harder", "minutes": 32, "questions": [ ... 27 ... ]},
  {"section": "math", "module": 1, "tier": "routing", "minutes": 35, "questions": [ ... 22 ... ]},
  {"section": "math", "module": 2, "tier": "easier", "minutes": 35, "questions": [ ... 22 ... ]},
  {"section": "math", "module": 2, "tier": "harder", "minutes": 35, "questions": [ ... 22 ... ]}
 ]
}
```

A free test has `"adaptive": false` (or omits it), no `routing`, no `tier`, and 4 modules
(`rw 1`, `rw 2`, `math 1`, `math 2`).

Question ids: `rw1-01` ... `rw1-27`, `rw2-01` (free) or `rw2e-01` / `rw2h-01` (adaptive), `math1-01`,
`math2-01` or `math2e-01` / `math2h-01`. `number` is the position 1-27 or 1-22.

Multiple-choice question:

```json
{
 "id": "rw1-01", "number": 1, "type": "mc",
 "domain": "Craft and Structure", "skill": "Words in Context", "difficulty": "easy",
 "passage": "At a workshop where ... the conservator ______ damage that ...",
 "prompt": "Which choice completes the text with the most logical and precise word?",
 "choices": {"A": "detect", "B": "classify", "C": "conceal", "D": "prevent"},
 "answer": "A",
 "explanation": "Choice A is the best answer because “detect” fits the context. ... Choice B is incorrect. ... Choice C is incorrect. ... Choice D is incorrect. ..."
}
```

Grid-in question:

```json
{
 "id": "math1-05", "number": 5, "type": "spr",
 "domain": "Algebra", "skill": "Linear equations in one variable", "difficulty": "medium",
 "prompt": "A roll of fabric has 82 meters remaining. After a tailor cuts out 6 identical lengths, 47 meters remain. What is the length, in meters, of each cut piece?",
 "answer": ["35/6", "5.833", "5.833333333333"],
 "explanation": "The correct answer is 35/6. The amount removed is 82−47=35 meters, divided among 6 pieces."
}
```

Field notes:

- `domain`: one of the 8 official domain names exactly. `skill`: official skill name (section 2).
  `difficulty`: `easy`, `medium` or `hard`.
- `passage` (RW): plain text with HTML snippets allowed (`<i>`, `<u>` for underlined sentences, `<sup>`,
  `<br>`). Paragraphs separated by a blank line (`\n\n`). Paired texts: a paragraph that starts with a line
  `Text 1` and another with `Text 2`. Notes for rhetorical synthesis: lines that start with `• `. A blank to
  fill: 4 or more underscores (`______`).
- `prompt`: the question (Math puts the whole problem here; use `<br><br>` before the question line when an
  equation is shown on its own).
- `table` (optional): `{"title": "...", "headers": [...], "rows": [[...], ...]}`.
- `figure` (optional): inline SVG string (section 7 figure rules).
- Count of words in an RW passage plus table should be 25-150.

---

## 12. Putting a test on the site

Repo: `Paradox-Hub12/sat-portal` (GitHub Pages, custom domain sat.myroughpage.com; DNS at Hostinger).

1. Add `tests/<id>.json`.
2. In `assets/sat.js`, add an entry to `FULL_TESTS` (free tests together, then adaptive tests, in number
   order):
   ```js
   {id:"adaptive-test-11", name:"Adaptive Full-Length Test 11", file:"/tests/adaptive-test-11.json", adaptive:true,
    note:"As hard as Test 4", blurb:"One or two sentences on what is special about this test."},
   ```
   Free tests use `free:true` instead of `adaptive:true`.
3. In `tools/pages.js`, update the `/practice-tests/` description so the counts are right (it still said
   "Thirteen ... seven of them adaptive" on 2026-12-14 while 20 tests were live; fix it with the next test
   PR after checking with the owner).
4. Run from the repo root:
   ```
   node tools/check-tests.js
   node tools/check-skills.js
   node tools/check-scoring.js
   node tools/build-pages.js      # rebuilds pages and sitemap.xml (lastmod dates)
   ```
5. Run the end-to-end check (section 10, gate 8).
6. Branch, commit, push, open a pull request. The PR body says what was added, how it was checked
   (keys, solvers, rater numbers, e2e) and anything the owner should look at. Squash-merge once checks
   pass and the owner agrees (since 2026-12-04 the owner said Claude may merge test PRs itself; an
   automated safety mode sometimes blocks that, then ask the owner to approve the merge).
7. After merge, GitHub Pages deploys in a minute or two. Check the deploy succeeded
   (`gh api repos/Paradox-Hub12/sat-portal/pages/builds/latest`).
8. Update the project's notes (memory) with the batch: tests added, PR number, topics and books used.

Keep sources (the Python files that build the JSON) in the project files under
`sat-portal/tests/source/<batch>/` so later fixes can be rebuilt. Anything in `/tmp` is lost.

---

## 13. Step-by-step workflow from request to live

1. **Confirm the ask.** Which tests (for example "Free Test 11 and Adaptive Test 11"), how hard, anything
   new. Write a short plan (blueprint, difficulty targets, topic list, literature sources, checks) and get
   a clear yes from the owner.
2. **Re-check the real SAT** specs (section 2). Note any change.
3. **List what is used:** dump topics and number sets of all live tests (Appendix C). Pick fresh topics:
   for each RW module list 27 topics across literature / history / humanities / science / social science.
4. **Write the blueprint table** for each module: slot, skill, domain, intended difficulty, topic or
   math idea, item type (MC/SPR), graph or not.
5. **Write the items** in Python source files, one file per module (for example `a11_rw_r.py`,
   `a11_rw_e.py`, `a11_rw_h.py`, `a11_m_r.py`, `a11_m_e.py`, `a11_m_h.py`), each with a list `Q` of
   dicts in the JSON schema plus a `chk` expression for Math (Appendix A). Write the hard modules first,
   harder than you think.
6. **Build** with a script that balances keys and writes `tests/<id>.json` (Appendix A `build.py`).
7. **Run the gates** in section 10. Fix and rebuild until everything passes.
8. **Preview:** run the site locally and screenshot a few items, the test list and a score report. Show the
   owner (attach screenshots, or publish a private preview) unless they asked to launch directly.
9. **Publish** (section 12). Report the PR link and the results of every gate in plain words.
10. **Save notes** for next time: what was used, what failed, new lessons. Add new lessons to section 15
    of this file in the same PR or a follow-up.

If work was interrupted, look at the actual files and notes and resume from the last step that was
verified. Do not restart, and do not assume a draft was approved.

Batches: make one free and one adaptive test per batch (245 questions). Do not start the next batch until
the owner asks.

---

## 14. Adapting a draft made somewhere else (for example ChatGPT)

ParadoX sometimes uploads full adaptive tests drafted by ChatGPT (6 modules, 147 items, a student HTML file
and a teacher HTML file with a JSON bank in `<script id="bank">`, sometimes an assessment PDF). They ask
for adaptive drafts on purpose: a free test can be made from one by dropping the weaker items.

Review first (nothing is built until the owner chooses):

1. Extract the bank. Solve all 147 blind; check every Math item by hand and in code. Count wrong keys.
2. Run the routes in Playwright (both paths, SPR forms, console errors).
3. Check letter balance, runs and blocks of 4; key uniquely longest/shortest per RW module; absolute
   words; passage lengths per module; repeated templates; captions; figure layout; wording slips.
4. Count honestly the hard items in M2H (on the anchored scale) and RW2H.
5. Check overlap with all live tests (8-gram, topics, number sets) and the reference PDFs.
6. Compare its own assessment PDF against what you found (they overstate hard counts).
7. Report: wrong keys, main problems, overlap, honest hard counts, and a recommendation (which slot it
   should fill: Adaptive N or Free N). Ask the owner with a decision.

Then adapt:

- Rewrite all explanations to the "Choice X" format; fix slips; replace overlapping items; rewrite
  distractors that create a length tell; lengthen too-short passages without filler; add graphs, trig and
  figures where missing; toughen weak hard-module items; relabel difficulty honestly; map skills to official
  names; balance keys; restyle figures for dark mode.
- For a free test from an adaptive draft: RW Module 1 = per slot the stronger of RW1 / RW2E;
  RW Module 2 = RW2H; Math Module 1 = M1 with a few M2E items swapped in; Math Module 2 = M2H.
- Then run all gates in section 10 and publish as in section 12.

ChatGPT's own "SAT Test Factory" skill (uploaded 2026-12-14) was merged into this playbook. Parts we did
not adopt, and why: separate student and teacher HTML files and a PDF report (our site is the delivery,
and the explanations are the teacher material); not showing a score estimate (the site shows one, clearly
labelled as an estimate, by the owner's choice); its bank schema (we use the JSON in section 11); a fixed
17/5 split per Math module (we allow 5-6 grid-ins); its "route RW at 16" (our site needs 17). When we
adapt a ChatGPT draft, its teacher file's fields (strongest wrong choice, distractor reasons, ratings)
are useful raw material for our explanations, but its own verification claims are not evidence: a
"verified" key in a draft has been wrong before.

Prompt ideas that improved ChatGPT drafts over time: hash keys in the student file, separate teacher file,
no A-B-C-D blocks, explanations that quote choice text, real graphs without captions, trig and figures in
every Math module, key neither longest nor shortest, 90-150 word hard passages, at least 8 truly hard M2H
items, no repeated templates, no reuse of our live items.

---

## 15. Mistakes we have already made (do not repeat them)

- Inflated difficulty labels (batches 1-3). Fix: anchored rater, honest labels.
- Straight-line score formula (until 2026-12-14): it over-scored our easiest tests by 30-50 points per section
  and under-scored our hardest adaptive tests by up to 70 (Math). Fix: IRT-style scoring fitted to official
  tables, checked by `tools/check-scoring.js` (section 3).
- Hard Math built from 1-2 step templates. Fix: counting/parameter/two-idea items (section 7).
- Keys mostly "A" in early lesson drills (all-A scored 9/10). Fix: balance rule + shuffle.
- Explanations with lower-case "choice X" broke after shuffling (fixed in the regex; still write "Choice X").
- 6 questions with two defensible answers and 5 content slips in live tests (2026-12-04 review). Fix: blind
  solvers must agree on every key; fix ambiguity rather than argue.
- 32 wrong-choice explanation errors. Fix: recompute every wrong-choice reason.
- Math templates drifting into exact repeats of earlier tests. Fix: 8-gram and number-set check before
  blind solving.
- Topics that official tests already use (honeybee, Atacama, narwhal, hiccups, torpor, Octavia Butler,
  Photo 51, Kevlar, O Pioneers!, House of Mirth). Fix: topic grep.
- About 12 passages repeated across our own tests (penguins in A1 and A4, etc.). Fix: topic dump of live tests.
- ChatGPT drafts: blocks of 4 keys, bare-letter explanations, longest-answer tell, then shortest-answer
  tell, absolute words, telegraphed answers, filler sentences, data captions, values on gridlines, split
  sentences around figures, label collisions, throwaway distractors, near-twins of our items, "original
  literary prose" labels inside passages, underlines rendering bold, teacher mode leaking keys.
- A ChatGPT draft's "verified" key was wrong (Practice Test 11, M2E-01: its own check had the same
  error). Draft verification claims are not evidence; solve every item yourself.
- The `.confirm` box showing although hidden (CSS `display:flex` beats `[hidden]`). Fixed in site v6.
- Running a check script from the wrong folder gives false problems: run scripts from the folder their
  relative paths expect.

---

## 16. Appendix A: scripts

These are trimmed copies of the scripts we used. Adjust paths. Python 3 with `sympy`; Node with Playwright.

### A1. Module source file pattern (Math)

```python
# common.py
ALG, ADV, PSDA, GEO = "Algebra", "Advanced Math", "Problem-Solving and Data Analysis", "Geometry and Trigonometry"
import re
def H(s): return re.sub(r'\{([A-Za-z]{1,3})\}', r'<i>\1</i>', s)   # {x} -> <i>x</i>
def MQ(**d):
    for k in ('prompt', 'explanation'):
        if k in d: d[k] = H(d[k])
    if 'choices' in d: d['choices'] = {a: H(b) for a, b in d['choices'].items()}
    return d

# a11_m_h.py
from common import *
Q = [
MQ(domain=GEO, skill="Circles", difficulty="hard", type="mc",
 prompt="{x}² + {y}² + 10{x} − 4{y} = {k}<br><br>In the {x}{y}-plane, the graph of the given equation is a circle with radius 7. What is the value of {k}?",
 choices={"A":"20","B":"29","C":"45","D":"49"}, answer="A", chk="49-25-4",
 explanation="Choice A is correct. Completing the square gives ... Choice B is the sum of the constants added to complete the square. Choice C ... Choice D is the square of the radius."),
MQ(domain=PSDA, skill="One-variable data: distributions and measures of center and spread", difficulty="hard", type="spr",
 prompt="A list of 5 different positive integers has a median of 10 and a mean of 9. What is the greatest possible value of the largest integer in the list?",
 answer=["21"], chk="45-1-2-10-11",
 explanation="The correct answer is 21. ..."),
]
```

### A2. Math key check with sympy

```python
import re, collections
from sympy import *
x, y, k, c, a, b, r, t = symbols('x y k c a b r t')
import m_r, m_e, m_h
def norm(s):
    s = re.sub(r'<sup>(.*?)</sup>', r'**(\1)', s); s = re.sub(r'<[^>]+>', '', s)
    s = s.replace('−', '-').replace('²', '**2').replace('³', '**3').replace('π', '*pi').replace(',', '')
    s = re.sub(r'(\d)([a-z(])', r'\1*\2', s); return s.lstrip('*')
bad = 0
for name, mod in [("M1", m_r), ("M2E", m_e), ("M2H", m_h)]:
    for i, q in enumerate(mod.Q, 1):
        if q.get('chk') is None: print(name, i, "CHECK BY HAND"); continue
        v = eval(q['chk'])
        if q['type'] == 'spr':
            ok = all(abs(float(sympify(s)) - float(v)) < 1e-3 for s in q['answer'])
            for s in q['answer'][:1]: assert len(s) <= (6 if s.startswith('-') else 5), s
        else:
            ok = simplify(sympify(norm(q['choices'][q['answer']])) - v) == 0
        if not ok: bad += 1; print(name, i, "MISMATCH", q['answer'], v)
print("bad", bad)
```

`eval` is safe here only because the `chk` expressions are written by us. Never `eval` text taken from
an uploaded draft; reconstruct the math yourself.

Note: for SPR, the extra accepted decimals (like "5.833") are only close to the exact value; compare
with a tolerance of 1e-3 and make sure the main answer is exact.

### A3. Key balancing at build time

```python
import random, re, collections
L = "ABCD"
def keystats(ks):
    c = collections.Counter(ks); run = best = 1
    for i in range(1, len(ks)):
        run = run + 1 if ks[i] == ks[i-1] else 1; best = max(best, run)
    return max(c.values()) / len(ks), best
def remap(q, perm):
    old = q['choices']; q['choices'] = {L[i]: old[L[perm[i]]] for i in range(4)}
    inv = {L[perm[i]]: L[i] for i in range(4)}
    q['answer'] = inv[q['answer']]
    q['explanation'] = re.sub(r'\b(Choices? )([A-D](?:(?:, and |, | and | or )[A-D])*)\b',
        lambda m: m.group(1) + re.sub('[A-D]', lambda z: inv[z.group(0)], m.group(2)), q['explanation'])
def balance(Q, seed):
    mc = [q for q in Q if q.get('type', 'mc') == 'mc']; rnd = random.Random(seed)
    for _ in range(50000):
        perms = [rnd.sample(range(4), 4) for _ in mc]
        nk = [L[p.index(L.index(q['answer']))] for p, q in zip(perms, mc)]
        s, run = keystats(nk); c = collections.Counter(nk)
        blocks = sum(1 for i in range(0, len(nk) - 3, 4) if len(set(nk[i:i+4])) == 4)
        if s <= 0.35 and run <= 2 and max(c.values()) - min(c.values()) <= 2 and blocks <= 1: break
    for p, q in zip(perms, mc): remap(q, p)
```

Do not balance numeric Math choices that must stay in numeric order by permuting them blindly: either
write those keys in planned positions, or after balancing re-sort numeric choices and re-run the balance
with those items fixed. (Our earlier builds permuted all items; reading the built file once for odd orders
is part of gate 9.)

### A4. Build script outline

```python
import json
def make(tid, title, adaptive, mods, seedbase, out, note):
    test = {"id": tid, "title": title, "adaptive": adaptive}
    if adaptive: test["routing"] = {"rw": {"threshold": 0.6}, "math": {"threshold": 0.6}}
    test["note"] = note; test["modules"] = []
    for n, (sec, mn, tier, Q, mins) in enumerate(mods):
        Q = [dict(q) for q in Q]; balance(Q, seed=seedbase + n)
        qs = []
        for i, q in enumerate(Q, 1):
            suf = tier[0] if (adaptive and mn == 2) else ''
            q = {k: v for k, v in q.items() if k not in ('chk',)}
            qs.append(dict(id=f"{sec}{mn}{suf}-{i:02d}", number=i, type=q.pop("type", "mc"), **q))
        md = dict(section=sec, module=mn)
        if adaptive: md['tier'] = tier
        md.update(minutes=mins, questions=qs); test["modules"].append(md)
    json.dump(test, open(out, "w"), ensure_ascii=False, indent=1)
# mods for an adaptive test:
# [("rw",1,"routing",rw_r.Q,32),("rw",2,"easier",rw_e.Q,32),("rw",2,"harder",rw_h.Q,32),
#  ("math",1,"routing",m_r.Q,35),("math",2,"easier",m_e.Q,35),("math",2,"harder",m_h.Q,35)]
```

### A5. Overlap check (n-grams, topics, numbers)

```python
import re, glob, json, sys
def toks(s): return re.findall(r"[a-z0-9]+", re.sub(r"<[^>]+>", " ", s.lower().replace("’", "'")))
def qtext(q):   # RW: passage + choices (the stems are standard and always shared); Math: prompt + choices
    body = q.get('passage') if q.get('passage') else q.get('prompt', '')
    return " ".join([body] + list(q.get('choices', {}).values()))
N = 8
ref = {}
for f in glob.glob('tests/*.json'):                      # live tests (skip the new one)
    if sys.argv[1] in f: continue
    for m in json.load(open(f))['modules']:
        for q in m['questions']:
            t = toks(qtext(q))
            for i in range(len(t) - N + 1): ref.setdefault(tuple(t[i:i+N]), f"{f}:{q['id']}")
for f in glob.glob('refs/*.txt'):                        # official tests as text (pdftotext)
    t = toks(open(f, errors='ignore').read())
    for i in range(len(t) - N + 1): ref.setdefault(tuple(t[i:i+N]), f)
new = json.load(open(f"tests/{sys.argv[1]}.json"))
for m in new['modules']:
    for q in m['questions']:
        t = toks(qtext(q)); hits = {ref[g] for g in (tuple(t[i:i+N]) for i in range(len(t) - N + 1)) if g in ref}
        if hits: print(q['id'], sorted(hits)[:5])
```

Run with N = 8 for copying and N = 6 for a closer look. Read every hit: many are standard stems
("which expression is equivalent to", "the following text is from a short story written for this test",
"when x increases from"), which are fine; shared content (same story, same numbers) is not. For topics, list the capitalised nouns and key
terms of each new passage and grep them in `tests/*.json` and the official text files. For Math, grep the
distinctive numbers of each item (for example `"16".*"30".*"17"`).

### A6. Tell statistics (RW)

```python
import json, sys, re, collections
W = ('always', 'never', 'entirely', 'must', 'every', 'only', 'all', 'completely')
t = json.load(open(sys.argv[1]))
for m in t['modules']:
    if m['section'] != 'rw': continue
    longest = shortest = tl = ts = n = absw = 0
    for q in m['questions']:
        if q['skill'] in ('Words in Context', 'Transitions', 'Boundaries', 'Form, Structure, and Sense'): continue
        n += 1; L = {k: len(v) for k, v in q['choices'].items()}; K = q['answer']
        if L[K] == max(L.values()) and list(L.values()).count(L[K]) == 1: longest += 1
        if L[K] == min(L.values()) and list(L.values()).count(L[K]) == 1: shortest += 1
        tl += L[K] == max(L.values()); ts += L[K] == min(L.values())   # including ties
        absw += sum(1 for k, v in q['choices'].items() if k != K and any(re.search(rf'\b{w}\b', v.lower()) for w in W))
    keys = [q['answer'] for q in m['questions'] if q['type'] == 'mc']
    print(m['module'], m.get('tier', ''), f"reading items {n}: key longest {longest} ({tl} with ties), shortest {shortest} ({ts} with ties);",
          f"wrong choices with absolute words {absw};", dict(collections.Counter(keys)))
```

Target: key uniquely longest and uniquely shortest each about n/4 or less; absolute words spread across
right and wrong choices. Also count ties: in RW the key should be longest **including ties** and shortest
including ties no more than 30% of the multiple-choice items each (8 of 27). In Math, numeric options often
tie, so aim for unique extremes at or under 30% and report ties honestly. Never pad choices to pass.

### A7. Shuffle simulation (Node, run from the repo root)

```js
const fs=require('fs');const src=fs.readFileSync('assets/sat.js','utf8');
const grab=(s,e)=>{const i=src.indexOf(s);return src.slice(i,src.indexOf(e,i));};
const L="ABCD"; global.DOMAIN_ID=new Proxy({},{get:()=>1});
function passageHTML(x){return x} function tableHTML(x){return ""} function skillSlug(){return ""}
eval(grab('function adaptQ','function loadTest'));
eval(grab('const _qv={};','// The modules a student'));
for(const f of fs.readdirSync('tests')){
  const d=JSON.parse(fs.readFileSync('tests/'+f));
  const qby={},mods=d.modules.map((m,mi)=>({ids:m.questions.map(r=>{const q=adaptQ(r,m.section);q.id=mi+'|'+q.id;qby[q.id]=q;return q.id;})}));
  const ft={mods,qby}; let prev=null; const r={same:0,bal:0,streak:0,lead:0};
  for(let run=0;run<30;run++){
    const ord=makeOrder(ft,prev);
    for(const m of mods){ const keys=[];
      for(const id of m.ids){ const q=qby[id]; if(!q.c) continue; const a=ord[id].indexOf(q.a); keys.push(a);
        if(prev&&prev[id].indexOf(q.a)===a) r.same++;
        const v=qv(q,{ord}); const mm=v.e.match(/Choice ([A-D]) is (the best answer|correct)/); if(!mm||mm[1]!==L[v.a]) r.lead++; }
      const cnt=[0,0,0,0];keys.forEach(k=>cnt[k]++); if(Math.max(...cnt)>0.35*keys.length) r.bal++;
      for(let i=2;i<keys.length;i++) if(keys[i]===keys[i-1]&&keys[i]===keys[i-2]){r.streak++;break;}
    }
    prev=ord;
  }
  console.log(f,r);   // all four counts must be 0
}
```

If the engine code in `assets/sat.js` changes, update the `grab()` markers.

### A8. End-to-end run (Playwright; serve the repo with `python3 -m http.server 8765`)

```js
const {chromium}=require('playwright');
(async()=>{const b=await chromium.launch();
for (const [tid,mode] of [['free-test-11','right'],['adaptive-test-11','right'],['adaptive-test-11','wrong']]){
 const ctx=await b.newContext({viewport:{width:1200,height:900}});const p=await ctx.newPage();
 const errs=[];p.on('pageerror',e=>errs.push(String(e)));p.on('console',m=>{if(m.type()==='error')errs.push(m.text())});
 await p.goto('http://localhost:8765/practice-tests/?start='+tid);await p.waitForSelector('.exam');
 const tiers=[];
 for(let k=0;k<4;k++){
   const info=await p.evaluate(mode=>{const M=tmods()[T.mi];M.ids.forEach(id=>{const q=tq(id);
     T.ans[id]= mode==='right' ? (q.c?q.a:q.spr[0]) : (q.c?(q.a+1)%4:'99999');});saveT();
     const r={key:M.key,tier:M.tier,n:M.ids.length};finishModule(false);return r;},mode);
   tiers.push(info.key+':'+info.tier+':'+info.n);
   if(k<3){ if(await p.$('#resumeT')) await p.click('#resumeT'); } else { await p.waitForLoadState('load'); }
 }
 await p.waitForSelector('.scorehead',{timeout:15000});
 console.log(tid,mode,tiers.join(' | '),'score',(await p.textContent('.total')).trim(),'errors',errs);
 await ctx.close();}
await b.close();})();
```

Expected: all-right runs score 1600 (adaptive goes `rw:harder`, `math:harder`); the all-wrong adaptive run
goes to the easier modules; `errors []`. If the engine's function names change, update this script.

### A9. Figure style (SVG)

```python
def bars(cats, vals, ymax, ystep, aria, xlabel, ylabel, W=360, H=260):
    L, R, T, B = 52, 14, 20, 46
    Y = lambda v: H - B - v / ymax * (H - T - B)
    s = [f'<svg viewBox="0 0 {W} {H}" role="img" aria-label="{aria}" style="max-width:400px;width:100%;display:block;margin:auto;color:inherit;font-family:inherit">']
    v = 0
    while v <= ymax:
        s.append(f'<line x1="{L}" y1="{Y(v):.1f}" x2="{W-R}" y2="{Y(v):.1f}" stroke="currentColor" stroke-opacity=".15"/>'
                 f'<text x="{L-6}" y="{Y(v)+3.5:.1f}" font-size="10" text-anchor="end" fill="currentColor">{v}</text>'); v += ystep
    slot = (W - L - R) / len(cats)
    for i, (c, val) in enumerate(zip(cats, vals)):
        x = L + i * slot + slot * .2
        s.append(f'<rect x="{x:.1f}" y="{Y(val):.1f}" width="{slot*.6:.1f}" height="{Y(0)-Y(val):.1f}" fill="currentColor" fill-opacity=".38" stroke="currentColor"/>'
                 f'<text x="{x+slot*.3:.1f}" y="{H-B+15}" font-size="11" text-anchor="middle" fill="currentColor">{c}</text>')
    s.append(f'<line x1="{L}" y1="{H-B}" x2="{W-R}" y2="{H-B}" stroke="currentColor"/><line x1="{L}" y1="{T}" x2="{L}" y2="{H-B}" stroke="currentColor"/>'
             f'<text x="{(L+W-R)/2}" y="{H-6}" font-size="12" text-anchor="middle" fill="currentColor">{xlabel}</text>'
             f'<text transform="translate(13 {(T+H-B)/2}) rotate(-90)" font-size="12" text-anchor="middle" fill="currentColor">{ylabel}</text></svg>')
    return "".join(s)
```

Same pattern for line graphs (polyline + small circles), scatterplots (circles + optional line of best
fit), triangles and circles: only `currentColor`, opacity for shades, `aria-label` with the data.

---

## 17. Appendix B: prompts

### Blind solver (one fresh agent per module; give it the module JSON with `answer`, `explanation` and
`difficulty` removed)

> You are taking one module of a digital SAT practice test cold. You do not have the answer key. For every
> question, solve it carefully as a top student would (show brief working for Math; check every choice for
> Reading and Writing). Return JSON: `{"<id>": {"answer": "<letter or number>", "confidence": "high|medium|low",
> "difficulty": "easy|medium|hard", "note": "<one line; say if two choices are defensible, if the question
> is unclear, or if any fact or wording looks wrong>"}}`. Do not guess what the writer wanted: if an item
> has two defensible answers or none, say so.

Compare with the key (a short grader script: any mismatch is a problem; SPR compared as numbers within
1e-3). Low-confidence notes are worth reading even when the answer matched.

### Anchored difficulty rater (one fresh agent for the whole job)

> Step 1. Here are the last 10 questions of an official digital SAT harder Math Module 2. Solve each and rate
> its difficulty from 1 (very easy) to 5 (among the hardest on the SAT) for a strong student with Desmos.
> Step 2. Using exactly the same scale, solve and rate the following items. They come from various sources
> and are in random order. Return JSON `{"items": {"<uid>": {"answer": "...", "d": 1-5, "note": "...",
> "issue": "<anything ambiguous or wrong>"}}}`. Rate the thinking needed, not the length or the arithmetic.

Mix in 3-4 control items from live hard modules whose ratings you know. Keep the uid-to-source key in a
separate file the rater never sees. Pass mark: section 5.

---

## 18. Appendix C: topics, books and templates already used

Always generate the full current list from the live tests rather than trusting this appendix:

```python
import json, glob, re
for f in sorted(glob.glob('tests/*.json')):
    for m in json.load(open(f))['modules']:
        for q in m['questions']:
            p = re.sub(r'<[^>]+>', '', q.get('passage') or q.get('prompt'))
            print(f[6:-5], q['id'], q['skill'][:22], '|', p[:110].replace('\n', ' '))
```

Read the output (about 1,470 lines for 20 tests) and avoid every topic in it.

Public-domain books already excerpted (do not reuse): Jules Verne, <i>Around the World in Eighty Days</i>;
Edith Wharton, <i>Ethan Frome</i> and <i>The Age of Innocence</i>; George Eliot, <i>Silas Marner</i>
and <i>Middlemarch</i>; Thomas Hardy, <i>Far from the Madding Crowd</i>; Kate Chopin, <i>The
Awakening</i>; Stephen Crane; Elizabeth Gaskell, <i>North and South</i>; L. M. Montgomery; Henry James,
<i>Washington Square</i>; E. M. Forster, <i>A Room with a View</i>; Willa Cather, <i>O Pioneers!</i>
(also used by official Practice Test 10: avoid); Arnold Bennett, <i>The Old Wives' Tale</i>; Louisa May
Alcott, <i>Little Women</i>; Joseph Conrad, <i>Lord Jim</i>; Christina Rossetti, "Up-Hill". Also avoid
Edith Wharton's <i>The House of Mirth</i> (official test).

Topics used in the official practice tests that we had to drop: honeybees, Atacama/Mars, narwhals,
hiccups, torpor, Octavia Butler, Photo 51, Kwolek/Kevlar, Angkor Wat, Jacob Lawrence, Tharp and Heezen,
CRISPR/Doudna, Shackleton, Ellen Ochoa.

Some topics already in our tests (partial): mangroves, penguins, Eddystone lighthouse/Smeaton, zebrafish
heart, Lake Natron flamingos, Inge Lehmann, Velcro, Mary Rose, Franklin Chang-Díaz, electric eel, adobe,
caddisflies, J Harlen Bretz, Marie Maynard Daly, poison dart frogs, Room for the River, Goodyear,
Semmelweis, Eratosthenes, Tunguska, Trieste dive, Krakatau, Arrhenius, Thames Barrier, Nazca puquios,
banksia fire seeds, Egyptian vultures, Cataglyphis ants, iron gall ink, Jakarta sinking, Nellie Bly,
Wegener/Mesosaurus, Brooklyn Bridge, desert beetles, cuttlefish, Japanese woodblock print restoration,
clinic text reminders, trail volunteers, street trees, handwritten recipes, the inherited flawed bowl story.

Math templates already used: see the list at the end of section 7.

---

_History: method built from November to December 2026 across 20 tests (Free 1-10, Adaptive 1-10),
a full independent review on 2026-12-04 (0 wrong keys in 1,470 questions after fixes) and reviews of 8
outside drafts. On 2026-12-14 the best parts of ChatGPT's "SAT Test Factory" skill were merged in.
Update this file whenever the method changes._
