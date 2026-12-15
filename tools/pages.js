// Every page on sat.myroughpage.com, with what search engines and link previews see.
// To add a page: add an entry here, then run `node tools/build-pages.js`.
// SEO checklist for each new page: real address, unique title (about 60 characters or less),
// a description that says what the page gives the reader (about 150 characters),
// breadcrumbs, and links to and from related pages. No thin or keyword-stuffed pages.

const SITE = "https://sat.myroughpage.com";
const BRAND = "My Rough Page";

// Main site pages. `page` is the view the shared script shows (<body data-page>).
const PAGES = [
  {
    path: "/", page: "home", nav: "home",
    title: "Free SAT Prep: Lessons and Practice Tests | My Rough Page",
    description: "Free digital SAT prep for everyone: simple lessons for every skill, practice questions with explanations, and full-length timed practice tests with a score report.",
    crumbs: [],
  },
  {
    path: "/sat-guide/", page: "intro", nav: "intro",
    title: "About the SAT: Digital SAT Guide and FAQ | My Rough Page",
    description: "What the digital SAT is, how long it takes, how scoring and the adaptive format work, and how to prepare, with quick answers to common questions.",
    crumbs: [["About the SAT", "/sat-guide/"]],
    faq: true,
  },
  {
    path: "/study/", page: "study", nav: "study",
    title: "Study for the SAT: Every Skill, Area by Area | My Rough Page",
    description: "Study every skill on the digital SAT, area by area. Each of the 8 areas has a quick guide, strategies, a worked example and practice questions with explanations.",
    crumbs: [["Study", "/study/"]],
  },
  {
    path: "/study/plan/", page: "plan", nav: "study",
    title: "Free SAT Study Plan Built From Your Results | My Rough Page",
    description: "A free SAT study plan that ranks the skills to study next from your practice tests and lesson drills, then spreads them week by week up to your test date.",
    crumbs: [["Study", "/study/"], ["Study plan", "/study/plan/"]],
  },
  {
    path: "/study/information-and-ideas/", page: "topic-info", nav: "study", area: "Information and Ideas",
    title: "SAT Information and Ideas: Guide and Practice | My Rough Page",
    description: "Central ideas, command of evidence and inferences on the SAT: what each question type asks, strategies, a worked example and free practice questions.",
  },
  {
    path: "/study/craft-and-structure/", page: "topic-craft", nav: "study", area: "Craft and Structure",
    title: "SAT Craft and Structure: Guide and Practice | My Rough Page",
    description: "Words in context, text structure and purpose, and cross-text connections on the SAT: strategies, a worked example and free practice questions with explanations.",
  },
  {
    path: "/study/expression-of-ideas/", page: "topic-expr", nav: "study", area: "Expression of Ideas",
    title: "SAT Expression of Ideas: Transitions and Synthesis | My Rough Page",
    description: "Transitions and rhetorical synthesis on the SAT: how to pick the logical transition and use notes to meet a goal, with strategies and free practice questions.",
  },
  {
    path: "/study/standard-english-conventions/", page: "topic-conv", nav: "study", area: "Standard English Conventions",
    title: "SAT Grammar: Standard English Conventions Guide | My Rough Page",
    description: "SAT grammar made simple: sentence boundaries, punctuation, agreement, verb tense and modifiers, with strategies, a worked example and free practice questions.",
  },
  {
    path: "/study/chapters/", page: "chapters", nav: "study",
    title: "SAT Chapters: Every Topic Explained from Scratch | My Rough Page",
    description: "Free SAT chapters for every Math and Reading and Writing topic, from the basics up: clear explanations, interactive labs, worked examples and practice questions.",
    crumbs: [["Study", "/study/"], ["Chapters", "/study/chapters/"]],
  },
  {
    path: "/study/algebra/", page: "topic-alg", nav: "study", area: "Algebra",
    title: "SAT Algebra: Guide and Practice Questions | My Rough Page",
    description: "Linear equations, inequalities, systems and linear functions on the SAT Math section: strategies, a worked example and free practice questions with explanations.",
  },
  {
    path: "/study/advanced-math/", page: "topic-adv", nav: "study", area: "Advanced Math",
    title: "SAT Advanced Math: Guide and Practice Questions | My Rough Page",
    description: "Quadratics, exponentials, polynomials and equivalent expressions on the SAT: what to expect, strategies, a worked example and free practice questions.",
  },
  {
    path: "/study/problem-solving-and-data-analysis/", page: "topic-psda", nav: "study", area: "Problem-Solving and Data Analysis",
    title: "SAT Problem-Solving and Data Analysis Guide | My Rough Page",
    description: "Ratios, percentages, unit rates, probability and statistics on the SAT Math section: strategies, a worked example and free practice questions with explanations.",
  },
  {
    path: "/study/geometry-and-trigonometry/", page: "topic-geo", nav: "study", area: "Geometry and Trigonometry",
    title: "SAT Geometry and Trigonometry: Guide and Practice | My Rough Page",
    description: "Area and volume, angles, triangles, circles and right-triangle trig on the SAT: the formulas you need, strategies and free practice questions with explanations.",
  },
  {
    path: "/practice-tests/", page: "test", nav: "test",
    title: "36 Free SAT Practice Tests: Full-Length, Adaptive and Mini | My Rough Page",
    description: "Free digital SAT practice tests: 12 non-adaptive and 12 adaptive full-length tests with an estimated score, plus 12 mini tests for 30-minute revision. Every answer explained.",
    crumbs: [["Practice tests", "/practice-tests/"]],
  },
  {
    path: "/practice-tests/non-adaptive/", page: "test-linear", nav: "test",
    title: "12 Free Full-Length SAT Practice Tests (Non-Adaptive) | My Rough Page",
    description: "Twelve free full-length digital SAT practice tests where everyone gets the same questions: 98 timed questions each, a built-in calculator, an estimated score and explanations.",
    crumbs: [["Practice tests", "/practice-tests/"], ["Non-adaptive tests", "/practice-tests/non-adaptive/"]],
  },
  {
    path: "/practice-tests/adaptive/", page: "test-adaptive", nav: "test",
    title: "12 Free Adaptive SAT Practice Tests, Full-Length | My Rough Page",
    description: "Twelve free full-length adaptive SAT practice tests: Module 2 gets easier or harder like the real digital SAT. 98 timed questions, an estimated score and explanations.",
    crumbs: [["Practice tests", "/practice-tests/"], ["Adaptive tests", "/practice-tests/adaptive/"]],
  },
  {
    path: "/mock-tests/", page: "mock", nav: "test",
    title: "Free SAT Mini Mock Tests: 30-Minute Practice | My Rough Page",
    description: "Twelve free 30-minute SAT mini mock tests at easy, medium and hard levels: 12 Reading and Writing and 10 Math questions each, timed, with every answer explained.",
    crumbs: [["Practice tests", "/practice-tests/"], ["Mini mock tests", "/mock-tests/"]],
  },
  {
    path: "/practice-tests/results/", page: "results", nav: "test", noindex: true, prerender: false,
    title: "Your SAT Score Report | My Rough Page",
    description: "Your estimated SAT score, section scores and the areas to study next.",
    crumbs: [["Practice tests", "/practice-tests/"], ["Score report", "/practice-tests/results/"]],
  },
  {
    path: "/strategies/", page: "strat-hub", nav: "strategies", strategy: true,
    title: "SAT Strategies: Pacing, Desmos and Adaptive Tips | My Rough Page",
    description: "Free digital SAT strategy guides: how to pace each module, how to use the built-in Desmos calculator, and how the adaptive modules work.",
    crumbs: [["Strategies", "/strategies/"]],
  },
  {
    path: "/strategies/pacing/", page: "strat-pacing", nav: "strategies", strategy: true,
    title: "Digital SAT Pacing: Time Per Question Guide | My Rough Page",
    description: "How much time you get per digital SAT question, where to check the clock, when to skip and come back, plus a pace planner for each module.",
    crumbs: [["Strategies", "/strategies/"], ["Pacing", "/strategies/pacing/"]],
    article: { headline: "Digital SAT pacing: how much time per question" },
  },
  {
    path: "/strategies/desmos/", page: "strat-desmos", nav: "strategies", strategy: true,
    title: "How to Use Desmos on the Digital SAT | My Rough Page",
    description: "When the built-in Desmos calculator beats algebra on the SAT, with five step-by-step walkthroughs: systems, equations, vertices, regression and sliders.",
    crumbs: [["Strategies", "/strategies/"], ["Desmos", "/strategies/desmos/"]],
    article: { headline: "How to use Desmos on the digital SAT" },
  },
  {
    path: "/strategies/adaptive-sat/", page: "strat-adaptive", nav: "strategies", strategy: true,
    title: "How the Adaptive Digital SAT Works | My Rough Page",
    description: "How the digital SAT's two modules work, how Module 1 decides your second module, how scoring works, and what it means for your test strategy.",
    crumbs: [["Strategies", "/strategies/"], ["Adaptive SAT", "/strategies/adaptive-sat/"]],
    article: { headline: "How the adaptive digital SAT works" },
  },
  {
    path: "/calculator/", page: "calculator", nav: "calculator",
    title: "SAT Calculator and Math Formula Sheet | My Rough Page",
    description: "A free calculator for SAT math practice, the formulas you are given on test day, and the extra formulas worth memorizing for the digital SAT.",
    crumbs: [["Calculator and formulas", "/calculator/"]],
  },
  {
    path: "/404.html", page: "404", nav: "", noindex: true, file: "404.html",
    title: "Page not found | My Rough Page SAT",
    description: "This page doesn't exist. Find SAT lessons, an overview of the SAT and free practice tests from the home page.",
    crumbs: [],
  },
];

// Area pages sit under Study in the breadcrumbs.
for (const p of PAGES) if (p.area) p.crumbs = [["Study", "/study/"], [p.area, p.path]];

// Lesson pages: one per skill, at /lessons/<slug>.html. Their words live in src/lessons/<slug>.js;
// the build adds the page frame, head tags and breadcrumbs (Study > area > skill) and puts them in the sitemap.
// Keep titles about 60 characters or less and descriptions about 150.
const LESSONS = [
  { slug: "words-in-context",
    title: "Words in Context: SAT Lesson | My Rough Page",
    description: "A free interactive SAT lesson on words in context: use clues in the text to pick the most precise word, with practice and a 10-question drill." },
  { slug: "text-structure-and-purpose",
    title: "Text Structure and Purpose: SAT Lesson | My Rough Page",
    description: "A free interactive SAT lesson on text structure and purpose: say what a text or sentence is doing, how its parts fit, and practice with a drill." },
  { slug: "cross-text-connections",
    title: "Cross-Text Connections: SAT Lesson | My Rough Page",
    description: "A free interactive SAT lesson on cross-text connections: compare two short texts, predict how one author would answer the other, and practice." },
  { slug: "central-ideas-and-details",
    title: "Central Ideas and Details: SAT Lesson | My Rough Page",
    description: "A free interactive SAT lesson on central ideas and details: find the main point of a text, spot details it states, and practice with a drill." },
  { slug: "command-of-evidence-textual",
    title: "Command of Evidence (Textual): SAT Lesson | My Rough Page",
    description: "A free interactive SAT lesson on textual evidence: pick the quotation or finding that supports or weakens a claim, with step-by-step practice." },
  { slug: "command-of-evidence-quantitative",
    title: "Command of Evidence (Data): SAT Lesson | My Rough Page",
    description: "A free interactive SAT lesson on quantitative evidence: read tables and graphs, match data to a claim, and practice SAT-style questions." },
  { slug: "inferences",
    title: "Inferences: SAT Lesson | My Rough Page",
    description: "A free interactive SAT lesson on inferences: complete a text with the conclusion its evidence supports, avoid choices that go too far, and practice." },
  { slug: "boundaries",
    title: "Boundaries (Punctuation): SAT Lesson | My Rough Page",
    description: "A free interactive SAT lesson on boundaries: periods, semicolons, colons, commas and dashes, with a sentence-joining lab and a 10-question drill." },
  { slug: "form-structure-and-sense",
    title: "Form, Structure, and Sense: SAT Lesson | My Rough Page",
    description: "A free interactive SAT lesson on form, structure and sense: subject-verb agreement, verb tense, pronouns, possessives and modifiers, with practice." },
  { slug: "transitions",
    title: "Transitions: SAT Lesson | My Rough Page",
    description: "A free interactive SAT lesson on transitions: how contrast, cause and effect, addition and other transition words link ideas, with SAT-style practice." },
  { slug: "rhetorical-synthesis",
    title: "Rhetorical Synthesis: SAT Lesson | My Rough Page",
    description: "A free interactive SAT lesson on rhetorical synthesis: use a student's notes to write a sentence that meets a stated goal, with practice and a drill." },
  { slug: "linear-equations-one-variable",
    title: "Linear Equations in One Variable: SAT Lesson | My Rough Page",
    description: "A free interactive SAT lesson on linear equations in one variable: solve step by step with a balance, set up word problems, and practice." },
  { slug: "linear-equations-two-variables",
    title: "Two-Variable Linear Equations: SAT Lesson | My Rough Page",
    description: "A free interactive SAT lesson on linear equations in two variables: write equations like 3x + 2y = 12 from word problems, read their graphs and practice." },
  { slug: "linear-functions",
    title: "Linear Functions: SAT Lesson | My Rough Page",
    description: "A free interactive SAT lesson on linear functions: slope, intercepts, f(x) notation and what they mean in context, with a graph lab and a drill." },
  { slug: "systems-of-linear-equations",
    title: "Systems of Linear Equations: SAT Lesson | My Rough Page",
    description: "A free interactive SAT lesson on systems of linear equations: solve by substitution or elimination and tell one, none or infinite solutions." },
  { slug: "linear-inequalities",
    title: "Linear Inequalities: SAT Lesson | My Rough Page",
    description: "A free interactive SAT lesson on linear inequalities: solve them, flip the sign when needed, turn word problems into inequalities, and practice." },
  { slug: "equivalent-expressions",
    title: "Equivalent Expressions: SAT Lesson | My Rough Page",
    description: "A free interactive SAT lesson on equivalent expressions: expand, factor, combine like terms and rewrite exponents, with practice and a drill." },
  { slug: "nonlinear-equations-and-systems",
    title: "Nonlinear Equations and Systems: SAT Lesson | My Rough Page",
    description: "A free interactive SAT lesson on nonlinear equations: solve quadratics by factoring or formula, use the discriminant, and solve line-curve systems." },
  { slug: "nonlinear-functions",
    title: "Nonlinear Functions: SAT Lesson | My Rough Page",
    description: "A free interactive SAT lesson on nonlinear functions: parabolas, vertex form and exponential growth and decay, with a graph lab and practice." },
  { slug: "ratios-rates-and-units",
    title: "Ratios, Rates and Units: SAT Lesson | My Rough Page",
    description: "A free interactive SAT lesson on ratios, rates and units: set up proportions, find unit rates and convert units step by step, with a drill." },
  { slug: "percentages",
    title: "Percentages: SAT Lesson | My Rough Page",
    description: "A free interactive SAT lesson on percentages: percent of a number, percent change, discounts and back-to-the-original problems, with practice." },
  { slug: "one-variable-data",
    title: "One-Variable Data: SAT Lesson | My Rough Page",
    description: "A free interactive SAT lesson on one-variable data: mean, median, range, outliers and spread, with a dot-plot lab and a 10-question drill." },
  { slug: "two-variable-data",
    title: "Two-Variable Data: SAT Lesson | My Rough Page",
    description: "A free interactive SAT lesson on two-variable data: scatterplots, lines of best fit, predictions and linear vs. exponential models, with practice." },
  { slug: "probability",
    title: "Probability: SAT Lesson | My Rough Page",
    description: "A free interactive SAT lesson on probability: find probabilities from counts and two-way tables, including conditional probability, with a drill." },
  { slug: "sample-statistics-and-margin-of-error",
    title: "Margin of Error and Samples: SAT Lesson | My Rough Page",
    description: "A free interactive SAT lesson on sample statistics: what a random sample says about a population and how sample size changes the margin of error." },
  { slug: "studies-and-experiments",
    title: "Studies and Experiments: SAT Lesson | My Rough Page",
    description: "A free interactive SAT lesson on studies and experiments: random sampling vs. random assignment and which conclusions a study supports." },
  { slug: "area-and-volume",
    title: "Area and Volume: SAT Lesson | My Rough Page",
    description: "A free interactive SAT lesson on area and volume: area, surface area and volume of common shapes, scale changes, and a 3D box lab with practice." },
  { slug: "lines-angles-and-triangles",
    title: "Lines, Angles, and Triangles: SAT Lesson | My Rough Page",
    description: "A free interactive SAT lesson on lines, angles and triangles: parallel-line angles, triangle angle sums and similar triangles, with practice." },
  { slug: "right-triangles-and-trigonometry",
    title: "Right Triangles and Trig: SAT Lesson | My Rough Page",
    description: "A free interactive SAT lesson on right triangles and trigonometry: the Pythagorean theorem, special triangles, and sine, cosine and tangent." },
  { slug: "circles",
    title: "Circles: SAT Lesson | My Rough Page",
    description: "A free interactive SAT lesson on circles: arc length, sector area, radians and the equation of a circle, with a circle lab and a 10-question drill." },
];

// Chapters: the long-form "read it properly" companion to each lesson, at /study/chapters/<slug>/.
// The words live in src/chapters/<slug>.js; `area` is the Study area page id (as in SKILLS in assets/sat.js).
// Cheat sheets at /study/cheat-sheets/<slug>/, drawn by assets/cheatsheet.js from src/cheatsheets/<slug>.js.
const CHEATSHEETS = [
  { slug: "math", name: "Math cheat sheet", title: "Digital SAT Math Cheat Sheet: Formulas, Rules and Desmos Tips | My Rough Page",
    description: "A free one-page digital SAT Math cheat sheet: the algebra, quadratic, exponent, percent, statistics, geometry and trig rules that aren't on the reference sheet, plus Desmos moves and common traps. Printable." },
  { slug: "reading-writing", name: "Reading and Writing cheat sheet", title: "Digital SAT Reading and Writing Cheat Sheet: Grammar, Transitions, Question Types | My Rough Page",
    description: "A free one-page digital SAT Reading and Writing cheat sheet: punctuation and grammar rules, transition words by meaning, how to answer each question type, common traps and pacing. Printable." }
];

const CHAPTERS = [
  { slug: "linear-equations-one-variable", area: "alg",
    title: "Linear Equations in One Variable, Explained: SAT Chapter | My Rough Page",
    description: "A full SAT chapter on linear equations in one variable: balancing, clearing fractions, solution counts, word problems and Desmos, with labs and 6 practice questions." },
];

module.exports = { SITE, BRAND, PAGES, LESSONS, CHAPTERS, CHEATSHEETS };
