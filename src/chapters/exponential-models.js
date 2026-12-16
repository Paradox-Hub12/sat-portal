// Chapter: Exponential models (Math, Unit 2: Advanced Math, chapter 6). Drawn by assets/chapter.js.
// All wording and examples are original to this site.
const M = (s) => `<span class="ls-math">${s}</span>`;

module.exports = {
  h1: "Exponential models",
  unit: "Math · Unit 2: Advanced Math · Chapter 6",
  minutes: 17,
  lesson: "nonlinear-functions",
  next: ["nonlinear-systems-and-transformations", "Nonlinear systems and transformations"],
  intro: "Populations, savings, medicine in the bloodstream and car values all change by a percent, not a fixed amount. This chapter explains why that makes them exponential, shows how to spot exponential change in a table or graph, how to write the model, and how to read what each number in it means.",
  inShort: [
    "Linear change adds the same amount each step; exponential change multiplies by the same factor.",
    "Growth: a(1 + r)ᵗ. Decay: a(1 − r)ᵗ. A 15% drop uses 0.85.",
    "a is the starting value (the y-intercept); b is the factor for each step.",
    "Doubling every d years is a · 2^(t/d); halving every d hours is a · (1/2)^(t/d).",
    "Exponential growth always overtakes linear growth eventually."
  ],
  keys: [
    { big: "a · bᵗ", t: "The model", d: "a is the start, b is the factor each step." },
    { big: "b > 1 · b < 1", t: "Grow or shrink", d: "1.06 is 6% growth; 0.94 is 6% decay." },
    { big: "2^(t/d)", t: "Doubling", d: "t/d counts how many doubling periods have passed." }
  ],
  sections: [
    {
      id: "why", title: "Adding versus multiplying",
      short: "If each step adds the same amount, it's linear. If each step multiplies by the same factor, it's exponential.",
      body: `<p>Two friends each start with $100. One adds $10 every month: 100, 110, 120, 130. The other's money grows 10% every month: 100, 110, 121, 133.10. At first they look almost the same. But the second friend's 10% is taken on a bigger amount each time, so the gains grow: after 2 years, the first has $340 and the second has about $985.</p>
<p>That is the difference between <b>linear</b> and <b>exponential</b> change. Linear change adds a fixed amount each step. Exponential change multiplies by a fixed <b>factor</b> each step. Anything that changes by a percent, such as interest, population growth or depreciation, is exponential, because a percent of a changing amount is a multiplication.</p>`
    },
    {
      id: "spot", title: "Linear or exponential?",
      short: "Look at how the outputs change for equal steps in x: the same difference means linear, the same ratio means exponential.",
      body: `<p>In the table 5, 15, 45, 135, each value is 3 times the one before, so it is exponential: ${M("y = 5 · 3ˣ")}. In 5, 15, 25, 35, each value is 10 more, so it is linear: ${M("y = 5 + 10x")}.</p>
<p>On a graph, linear change is a straight line. Exponential growth is a curve that starts flat and then rises faster and faster; exponential decay drops quickly at first and then levels off toward zero without ever reaching it. Exponential growth starts slowly and then outpaces any linear model eventually.</p>`
    },
    {
      id: "write", title: "Writing and reading the model",
      short: "Start value times (1 ± rate) to the power of the number of periods.",
      body: `<p>Every exponential model has the shape ${M("y = a · bᵗ")}. When ${M("t = 0")}, ${M("b⁰ = 1")}, so ${M("y = a")}: <b>a is the starting value</b>, which is also the y-intercept of the graph. <b>b is the growth factor</b>, what you multiply by each period. If ${M("b > 1")}, the amount grows by ${M("(b − 1)")} as a percent; if ${M("b < 1")}, it shrinks by ${M("(1 − b)")}.</p>
<p>In ${M("V(t) = 1,200(0.9)ᵗ")}, 1,200 is the value at ${M("t = 0")} and 0.9 means each year's value is 90% of the year before, a 10% decrease.</p>
<p>When the period isn't 1 unit, put it in the exponent: a medicine with a half-life of 6 hours follows ${M("A = 80(1/2)^(t/6)")}.</p>`,
      lab: { type: "steps", title: "Build the model",
        intro: "Step through each situation.",
        sets: [
          { name: "Half-life", steps: [
            ["80 mg of a medicine, half-life 6 hours", "Every 6 hours the amount halves."],
            ["A = 80(1/2)^(t/6)", "t/6 counts the 6-hour periods."],
            ["After 18 hours: 80(1/2)³", "18/6 = 3 half-lives."],
            ["80 × 1/8 = 10 mg", "80 → 40 → 20 → 10."]] },
          { name: "Percent decay", steps: [
            ["A $24,000 car loses 15% of its value each year", "Each year it keeps 100% − 15% = 85%."],
            ["V = 24,000(0.85)ᵗ", "The factor is 0.85, not 0.15."],
            ["After 2 years: 24,000 × 0.7225 = 17,340", "0.85² = 0.7225."]] },
          { name: "From a table", steps: [
            ["x: 0, 1, 2, 3 · y: 64, 48, 36, 27", "Check the differences: −16, −12, −9. Not linear."],
            ["48/64 = 36/48 = 27/36 = 0.75", "Same ratio each step: exponential."],
            ["y = 64(0.75)ˣ", "A 25% decrease each step."]] }
        ] },
      trap: { title: "Trap: the rate is not the factor", html: `<p>A 15% decrease is ${M("× 0.85")}. <span class="ch-no">Wrong:</span> ${M("24,000(0.15)ᵗ")}, which would keep only 15% each year.</p>` },
      worked: { title: "Worked example: doubling",
        stem: "A culture starts with 200 bacteria and doubles every 5 hours. How many bacteria are there after 20 hours?",
        steps: [
          ["Write the model.", `${M("N = 200 · 2^(t/5)")}.`],
          ["Count doubling periods.", "20/5 = 4."],
          ["Compute.", `${M("200 · 2⁴ = 200 · 16 = 3,200")}.`]] }
    },
    {
      id: "rewrite", title: "Changing the time unit",
      short: "Rewrite the exponent to show the rate per month, per half-year or per decade.",
      body: `<p>The SAT sometimes asks for an equivalent model that shows a different period. ${M("50(1.69)ᵗ")} per year equals ${M("50(1.3)²ᵗ")}, because ${M("1.3² = 1.69")}. That form shows 30% growth every half-year.</p>
<p>Similarly, ${M("a(1.08)ᵗ")} per year is ${M("a(1.08^(1/12))^(12t)")} per month: about 0.64% a month, not 8/12 %.</p>
<p>Going the other way, if a model is written per month as ${M("a(1.01)^(12t)")} with ${M("t")} in years, the yearly factor is ${M("1.01¹² ≈ 1.127")}, about 12.7% a year. The exponent rules from earlier make every one of these rewrites possible.</p>`
    },
    {
      id: "sat", title: "How the SAT makes it harder",
      short: "Interpretation questions, rate versus factor, and models with unusual periods.",
      body: `<ul><li><b>\"What does this number represent?\"</b> The number in front is the starting amount. The base is the factor per period; subtract it from 1 (or 1 from it) to get the percent.</li>
<li><b>Factor versus rate.</b> Choices like ${M("(0.06)ᵗ")}, ${M("(1.6)ᵗ")} and ${M("(1.06)ᵗ")} for 6% growth. Only ${M("1.06")} is right.</li>
<li><b>Odd periods.</b> \"Increases by 3% every 4 months, t in years\" means ${M("(1.03)^(3t)")}, since there are 3 four-month periods in a year.</li>
<li><b>Linear versus exponential comparisons.</b> A table with two columns, and a question about which grows by a percent and which by an amount.</li>
<li><b>Decay that never reaches zero.</b> A half-life model halves forever; it gets close to 0 but never gets there.</li></ul>`,
      worked: { title: "Worked example: an unusual period",
        stem: "A town's population was 9,000 at the start of 2020 and has grown by 2% every 6 months since then. Which expression gives the population t years after the start of 2020?",
        steps: [
          ["Find the factor per period.", "2% growth means × 1.02 each 6-month period."],
          ["Count periods in t years.", "There are 2 six-month periods in a year, so 2t periods in t years."],
          ["Write the model.", `${M("9,000(1.02)^(2t)")}.`],
          ["Check with t = 1.", "Two periods: 9,000 × 1.02 × 1.02 = 9,363.6. A common wrong choice, 9,000(1.02)^(t/2), would give only half a period of growth in a whole year."]] }
    },
    {
      id: "timing", title: "Timing and Desmos",
      short: "Interpretation questions take seconds. Use Desmos for \"when does it reach…\" and \"which is bigger\".",
      body: `<p>Questions that ask what a number means need no calculation, just the model's anatomy. Questions that ask for a value at a time are one calculation; use parentheses in the calculator: ${M("24000(0.85)^2")}.</p>
<p>For \"after how many years will it first exceed…\", graph the model and the target line in Desmos and read the crossing, or make a table with whole-number t values. The same works for comparing a linear and an exponential model.</p>`
    }
  ],
  check: [
    { lvl: "Easy", stem: `A quantity starts at 650 and increases by 4% each year. Which expression gives the quantity after ${M("t")} years?`, choices: [`${M("650(1.04)ᵗ")}`, `${M("650(0.04)ᵗ")}`, `${M("650 + 4t")}`, `${M("650(1.4)ᵗ")}`], answer: 0,
      why: ["Each year is 104% of the year before.", "This keeps only 4% each year.", "This adds 4 per year: linear, not a percent.", "1.4 is a 40% increase."] },
    { lvl: "Easy", stem: `If ${M("f(x) = 3 · 2ˣ")}, what is the value of ${M("f(4)")}?`, num: 48,
      exp: "2⁴ = 16, and 3 × 16 = 48. (Not 6⁴: the exponent applies only to the 2.)" },
    { lvl: "Medium", stem: "A population of 300 fish in a lake triples every 5 years. What will the population be after 15 years?", num: 8100,
      exp: "15/5 = 3 tripling periods: 300 × 3³ = 300 × 27 = 8,100." },
    { lvl: "Medium", stem: "The table shows values of y for x = 0, 1, 2, 3: 81, 54, 36, 24. Which equation fits the table?", choices: [`${M("y = 81(2/3)ˣ")}`, `${M("y = 81 − 27x")}`, `${M("y = 81(1/3)ˣ")}`, `${M("y = 81(3/2)ˣ")}`], answer: 0,
      why: ["Each value is 2/3 of the one before.", "The differences are −27, −18, −12: not constant.", "81(1/3) = 27, not 54.", "3/2 would make the values grow."] },
    { lvl: "Medium", stem: `The value, in dollars, of a delivery van ${M("t")} years after purchase is ${M("V(t) = 2,500(0.8)ᵗ")}. Which statement is true?`, choices: ["The value decreases by 20% each year.", "The value decreases by 80% each year.", "The value decreases by $500 each year.", "The value increases by 20% each year."], answer: 0,
      why: ["0.8 keeps 80% each year: a 20% decrease.", "That would be a factor of 0.2.", "$500 is only the first year's drop; later drops are smaller.", "A factor below 1 means a decrease."] },
    { lvl: "Hard", stem: `A model is ${M("P(t) = 40(1.44)ᵗ")}, where t is in years. Which equivalent model shows the growth rate per half-year?`, choices: [`${M("40(1.2)²ᵗ")}`, `${M("40(1.22)²ᵗ")}`, `${M("40(1.44)^(t/2)")}`, `${M("40(1.12)²ᵗ")}`], answer: 0,
      why: ["1.2² = 1.44, so this is equal, and it shows 20% growth each half-year.", "1.22² ≈ 1.488, not 1.44: halving the rate doesn't work.", "This is not equivalent; it grows more slowly.", "1.12² ≈ 1.254, not 1.44."] },
    { lvl: "Medium", stem: `The balance, in dollars, of a savings account ${M("t")} years after it was opened is ${M("B(t) = 1,800(1.05)ᵗ")}. What is the best interpretation of 1,800 in this context?`, choices: ["The balance when the account was opened", "The amount the balance grows each year", "The balance after one year in the account", "The percent the balance grows each year"], answer: 0,
      why: ["At t = 0 the model gives 1,800, the starting balance.", "The yearly growth changes; it's 5% of the current balance.", "After one year the balance is 1,800 × 1.05 = 1,890.", "The percent comes from 1.05, not 1,800."] },
    { lvl: "Hard", stem: "Plan A starts at 500 and increases by 60 each year. Plan B starts at 500 and increases by 10% each year. After how many whole years will plan B's value first be greater than plan A's?", num: 5,
      exp: "Plan A: 500 + 60t. Plan B: 500(1.1)ᵗ. Year 4: A = 740, B ≈ 732.05. Year 5: A = 800, B ≈ 805.26. Plan B first pulls ahead after 5 years." }
  ],
  takeaway: "Adding the same amount is linear; multiplying by the same factor is exponential. Write start × factor^(periods), with the factor 1 + r or 1 − r, and put the period length in the exponent. To show another time unit, rewrite the factor so the model stays equal."
};
