// Chapter: Exponential models (Math, Unit 2: Advanced Math, chapter 6). Drawn by assets/chapter.js.
// All wording and examples are original to this site.
const M = (s) => `<span class="ls-math">${s}</span>`;

module.exports = {
  h1: "Exponential models",
  unit: "Math · Unit 2: Advanced Math · Chapter 6",
  minutes: 12,
  lesson: "nonlinear-functions",
  next: ["nonlinear-systems-and-transformations", "Nonlinear systems and transformations"],
  intro: "Populations, savings, medicine in the bloodstream and car values all change by a percent, not a fixed amount. This chapter shows how to spot exponential change, write the model, and read what each number means.",
  inShort: [
    "Linear change adds the same amount each step; exponential change multiplies by the same factor.",
    "Growth: a(1 + r)ᵗ. Decay: a(1 − r)ᵗ. A 15% drop uses 0.85.",
    "Doubling every d years is a · 2^(t/d); halving every d hours is a · (1/2)^(t/d)."
  ],
  keys: [
    { big: "a · bᵗ", t: "The model", d: "a is the start, b is the factor each step." },
    { big: "b > 1 · b < 1", t: "Grow or shrink", d: "1.06 is 6% growth; 0.94 is 6% decay." },
    { big: "2^(t/d)", t: "Doubling", d: "t/d counts how many doubling periods have passed." }
  ],
  sections: [
    {
      id: "spot", title: "Linear or exponential?",
      short: "Look at how the outputs change for equal steps in x: the same difference means linear, the same ratio means exponential.",
      body: `<p>In the table 5, 15, 45, 135, each value is 3 times the one before, so it is exponential: ${M("y = 5 · 3ˣ")}. In 5, 15, 25, 35, each value is 10 more, so it is linear: ${M("y = 5 + 10x")}.</p>
<p>Exponential growth starts slowly and then outpaces any linear model eventually.</p>`
    },
    {
      id: "write", title: "Writing and reading the model",
      short: "Start value times (1 ± rate) to the power of the number of periods.",
      body: `<p>In ${M("V(t) = 1,200(0.9)ᵗ")}, 1,200 is the value at ${M("t = 0")} and 0.9 means each year's value is 90% of the year before, a 10% decrease.</p>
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
      trap: { title: "Trap: the rate is not the factor", html: `<p>A 15% decrease is ${M("× 0.85")}. <span class="ch-no">Wrong:</span> ${M("24,000(0.15)ᵗ")}, which would keep only 15% each year.</p>` }
    },
    {
      id: "rewrite", title: "Changing the time unit",
      short: "Rewrite the exponent to show the rate per month, per half-year or per decade.",
      body: `<p>The SAT sometimes asks for an equivalent model that shows a different period. ${M("50(1.69)ᵗ")} per year equals ${M("50(1.3)²ᵗ")}, because ${M("1.3² = 1.69")}. That form shows 30% growth every half-year.</p>
<p>Similarly, ${M("a(1.08)ᵗ")} per year is ${M("a(1.08^(1/12))^(12t)")} per month: about 0.64% a month, not 8/12 %.</p>`,
      worked: { title: "Worked example: doubling",
        stem: "A culture starts with 200 bacteria and doubles every 5 hours. How many bacteria are there after 20 hours?",
        steps: [
          ["Write the model.", `${M("N = 200 · 2^(t/5)")}.`],
          ["Count doubling periods.", "20/5 = 4."],
          ["Compute.", `${M("200 · 2⁴ = 200 · 16 = 3,200")}.`]] }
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
      why: ["1.2² = 1.44, so this is equal, and it shows 20% growth each half-year.", "1.22² ≈ 1.488, not 1.44: halving the rate doesn't work.", "This is not equivalent; it grows more slowly.", "1.12² ≈ 1.254, not 1.44."] }
  ],
  takeaway: "Equal ratios mean exponential. Write start × factor^(periods), with the factor 1 + r or 1 − r, and put the period length in the exponent. To show another time unit, rewrite the factor so the model stays equal."
};
