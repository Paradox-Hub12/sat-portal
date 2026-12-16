// Chapter: Turning word problems into algebra (Math basics). Drawn by assets/chapter.js; built by tools/build-pages.js.
// All wording and examples are original to this site.
const M = (s) => `<span class="ls-math">${s}</span>`;

module.exports = {
  h1: "Turning word problems into algebra",
  unit: "Math · Basics · Chapter 7",
  minutes: 10,
  next: ["sentence-building-blocks", "Subjects, verbs and sentence parts"],
  intro: "About a third of SAT Math is written in words. The math inside is usually simple; the skill is translating the sentence into an equation without flipping anything around.",
  inShort: [
    "Name the unknown with a letter and write down what it stands for.",
    "\"Is\" and \"total\" mean =. \"Per\" and \"each\" mean multiply. \"Less than\" flips the order.",
    "Most cost and amount questions are a starting value plus a rate times a count."
  ],
  keys: [
    { big: "is → =", t: "Translate", d: "Turn the sentence into math phrase by phrase." },
    { big: "x − 5", t: "\"5 less than x\"", d: "The amount after \"than\" comes first." },
    { big: "start + rate × n", t: "Linear model", d: "A one-time amount plus an amount that repeats." }
  ],
  sections: [
    {
      id: "dictionary", title: "The translation dictionary",
      short: "Most word problems are built from a short list of phrases.",
      body: `<div class="ch-table" role="table" aria-label="Words to math">
<div role="row" class="ch-th"><span role="columnheader">Words</span><span role="columnheader">Math</span><span role="columnheader">Example</span></div>
<div role="row"><span role="cell">is, equals, totals, results in</span><span role="cell">=</span><span role="cell">\"The total is 40\": … = 40</span></div>
<div role="row"><span role="cell">more than, increased by, sum</span><span role="cell">+</span><span role="cell">\"6 more than n\": n + 6</span></div>
<div role="row"><span role="cell">less than, decreased by, difference</span><span role="cell">−</span><span role="cell">\"6 less than n\": n − 6</span></div>
<div role="row"><span role="cell">times, of, per, each, product</span><span role="cell">×</span><span role="cell">\"$3 per pound\": 3p</span></div>
<div role="row"><span role="cell">twice, double, triple</span><span role="cell">× 2, × 2, × 3</span><span role="cell">\"twice a number\": 2n</span></div>
<div role="row"><span role="cell">ratio of, quotient, out of</span><span role="cell">÷</span><span role="cell">\"a out of b\": a/b</span></div>
<div role="row"><span role="cell">at least · at most</span><span role="cell">≥ · ≤</span><span role="cell">\"at least 12\": ≥ 12</span></div></div>`,
      trap: { title: "Trap: \"less than\" reverses the order", html: `<p>\"7 less than 3 times a number\" starts with 3 times the number and then takes 7 away.</p><p><span class="ch-no">Wrong:</span> ${M("7 − 3n")}.<br><span class="ch-yes">Right:</span> ${M("3n − 7")}.</p>` }
    },
    {
      id: "method", title: "A method that always works",
      short: "Name it, write the other amounts in terms of it, translate, solve, then reread the question.",
      body: `<ol><li><b>Name the unknown.</b> \"Let h = hours rented.\"</li>
<li><b>Express everything else with it.</b> \"Three more than twice h\" is ${M("2h + 3")}.</li>
<li><b>Write one equation</b> from the sentence that gives a total or a comparison.</li>
<li><b>Solve, check, and answer the actual question.</b> It may ask for the other amount.</li></ol>`,
      lab: { type: "steps", title: "From words to an answer",
        intro: "Step through each problem.",
        sets: [
          { name: "Rentals", steps: [
            ["A video service costs $9 a month plus $1.50 for each movie rental. One month's bill was $25.50. How many movies were rented?", "Name the unknown: let r = number of rentals."],
            ["9 + 1.50r = 25.50", "Fixed amount plus rate times count equals the total."],
            ["1.50r = 16.50", "Subtract 9 from both sides."],
            ["r = 11", "Divide by 1.50. Check: 9 + 16.50 = 25.50 ✓"]] },
          { name: "Ages", steps: [
            ["Maya is 4 years older than twice Leo's age. Their ages add to 31. How old is Leo?", "Let L = Leo's age."],
            ["Maya = 2L + 4", "Twice Leo's age, then 4 more."],
            ["L + (2L + 4) = 31", "Their ages add to 31."],
            ["3L + 4 = 31, so L = 9", "Leo is 9 and Maya is 22. Check: 9 + 22 = 31 ✓"]] }
        ] }
    },
    {
      id: "models", title: "Starting value plus rate",
      short: "In y = mx + b form, b is what you pay or have at the start and m is the change per unit.",
      body: `<p>A huge share of SAT word problems are linear: something starts at a value and changes by the same amount each time. A bike rental that costs $12 plus $4 per hour is ${M("C = 12 + 4h")}. A 500-liter tank that drains 15 liters a minute holds ${M("500 − 15m")} liters after m minutes.</p>
<p>When a question asks \"what does 4 represent?\", the answer is a rate (per hour). When it asks about 12, it is a starting or fixed amount.</p>`,
      worked: { title: "Worked example: consecutive numbers",
        stem: "The sum of three consecutive integers is 72. What is the largest of the three?",
        steps: [
          ["Name the smallest.", "Let n be the smallest. The others are n + 1 and n + 2."],
          ["Translate.", `${M("n + (n + 1) + (n + 2) = 72")}.`],
          ["Solve.", `${M("3n + 3 = 72")}, so n = 23.`],
          ["Answer the question.", "The integers are 23, 24, 25. The largest is 25, not n."]] }
    }
  ],
  check: [
    { lvl: "Easy", stem: `Which expression represents \"5 less than twice a number ${M("n")}\"?`, choices: [`${M("2n − 5")}`, `${M("5 − 2n")}`, `${M("2(n − 5)")}`, `${M("2n + 5")}`], answer: 0,
      why: ["Start with twice n, then take 5 away.", "\"Less than\" reverses the order: the 5 is subtracted from 2n.", "This takes 5 from n before doubling.", "\"Less than\" means subtract."] },
    { lvl: "Easy", stem: `A gym charges a $30 sign-up fee plus $18 for each month. Which equation gives the total cost ${M("C")}, in dollars, for ${M("m")} months?`, choices: [`${M("C = 30 + 18m")}`, `${M("C = 18 + 30m")}`, `${M("C = 48m")}`, `${M("C = 30 − 18m")}`], answer: 0,
      why: ["$30 once, plus $18 for each of m months.", "This charges $30 per month and $18 once.", "This charges the $30 sign-up fee every month.", "Each month adds $18 to the cost; it doesn't take it away."] },
    { lvl: "Medium", stem: `A class orders 3 pizzas for $11 each and ${M("d")} drinks for $2.50 each. The total is $43. What is the value of ${M("d")}?`, num: 4,
      exp: "33 + 2.50d = 43, so 2.50d = 10 and d = 4." },
    { lvl: "Medium", stem: "The sum of three consecutive even integers is 78. What is the largest of the three integers?", num: 28,
      exp: "Consecutive even integers are 2 apart: n + (n + 2) + (n + 4) = 78, so 3n + 6 = 78 and n = 24. The integers are 24, 26, 28, and the largest is 28." },
    { lvl: "Medium", stem: `A phone battery is at 80% charge. During use, it loses 5 percentage points of charge each hour. Which expression gives the battery's charge, in percent, after ${M("t")} hours of use?`, choices: [`${M("80 − 5t")}`, `${M("5t − 80")}`, `${M("80t − 5")}`, `${M("80 + 5t")}`], answer: 0,
      why: ["Start at 80 and lose 5 for each hour.", "This is negative at the start (t = 0), but the battery begins at 80%.", "This multiplies the starting charge by the hours.", "The battery loses charge, so the 5t is subtracted."] },
    { lvl: "Hard", stem: "Tank A holds 600 liters and drains at 20 liters per minute. At the same time, tank B starts with 150 liters and fills at 25 liters per minute. After how many minutes will the two tanks hold the same amount of water?", num: 10,
      exp: "Tank A: 600 − 20m. Tank B: 150 + 25m. Set them equal: 600 − 20m = 150 + 25m, so 450 = 45m and m = 10. Check: both hold 400 liters ✓" }
  ],
  takeaway: "Name the unknown, translate phrase by phrase (watch \"less than\"), and write a starting value plus a rate times a count. Then reread the question before you answer."
};
