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
    title: "What Is the SAT? Digital SAT Guide and FAQ | My Rough Page",
    description: "A plain-language guide to the digital SAT: what's on it, how long it takes, how scoring and the adaptive format work, calculators, test dates and how to prepare.",
    crumbs: [["SAT guide", "/sat-guide/"]],
    faq: true,
  },
  {
    path: "/study/", page: "study", nav: "study",
    title: "Study for the SAT: Every Skill, Area by Area | My Rough Page",
    description: "Study every skill on the digital SAT, area by area. Each of the 8 areas has a quick guide, strategies, a worked example and practice questions with explanations.",
    crumbs: [["Study", "/study/"]],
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
    title: "Free Full-Length SAT Practice Tests | My Rough Page",
    description: "Free full-length digital SAT practice tests: 98 questions in timed modules, a built-in calculator, adaptive versions, and an estimated score with explanations.",
    crumbs: [["Practice tests", "/practice-tests/"]],
  },
  {
    path: "/practice-tests/results/", page: "results", nav: "test", noindex: true, prerender: false,
    title: "Your SAT Score Report | My Rough Page",
    description: "Your estimated SAT score, section scores and the areas to study next.",
    crumbs: [["Practice tests", "/practice-tests/"], ["Score report", "/practice-tests/results/"]],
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
    description: "This page doesn't exist. Find SAT lessons, the SAT guide and free practice tests from the home page.",
    crumbs: [],
  },
];

// Area pages sit under Study in the breadcrumbs.
for (const p of PAGES) if (p.area) p.crumbs = [["Study", "/study/"], [p.area, p.path]];

// Lesson pages are built separately (lessons/src). The build adds their head tags and fixes their links.
const LESSONS = [
  {
    file: "lessons/linear-equations-two-variables.html", area: "topic-alg",
    title: "Linear Equations in Two Variables: SAT Lesson | My Rough Page",
    description: "A free interactive SAT lesson on linear equations in two variables: write equations like 3x + 2y = 12 from word problems, read their graphs and practice.",
    crumbs: [["Study", "/study/"], ["Algebra", "/study/algebra/"], ["Linear equations in two variables", "/lessons/linear-equations-two-variables.html"]],
  },
  {
    file: "lessons/transitions.html", area: "topic-expr",
    title: "SAT Transitions: Free Interactive Lesson | My Rough Page",
    description: "A free interactive SAT lesson on transitions: how contrast, cause and effect, addition and other transition words link ideas, with SAT-style practice.",
    crumbs: [["Study", "/study/"], ["Expression of Ideas", "/study/expression-of-ideas/"], ["Transitions", "/lessons/transitions.html"]],
  },
];

module.exports = { SITE, BRAND, PAGES, LESSONS };
