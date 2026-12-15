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
    { lvl: "Easy", stem: `Which expression represents \"7 less than 3 times a number ${M("n")}\"?`, choices: [`${M("3n − 7")}`, `${M("7 − 3n")}`, `${M("3(n − 7)")}`, `${M("3n + 7")}`], answer: 0,
      why: ["Start with 3 times n, then take 7 away.", "\"Less than\" reverses the order: the 7 is subtracted from 3n.", "This takes 7 from n before tripling.", "\"Less than\" means subtract."] },
    { lvl: "Easy", stem: `A bike rental costs $12 plus $4 for each hour. Which equation gives the total cost ${M("C")}, in dollars, for ${M("h")} hours?`, choices: [`${M("C = 12 + 4h")}`, `${M("C = 4 + 12h")}`, `${M("C = 16h")}`, `${M("C = 12h + 4h")}`], answer: 0,
      why: ["$12 once, plus $4 for each of h hours.", "This charges $12 per hour and $4 once.", "This charges the $12 every hour.", "The $12 is not multiplied by the hours."] },
    { lvl: "Medium", stem: `A class orders 3 pizzas for $11 each and ${M("d")} drinks for $2.50 each. The total is $43. What is the value of ${M("d")}?`, num: 4,
      exp: "33 + 2.50d = 43, so 2.50d = 10 and d = 4." },
    { lvl: "Medium", stem: "The sum of three consecutive integers is 96. What is the largest of the three integers?", num: 33,
      exp: "n + (n + 1) + (n + 2) = 96, so 3n + 3 = 96 and n = 31. The integers are 31, 32, 33." },
    { lvl: "Medium", stem: `A tank holds 500 liters of water. It drains at 15 liters per minute. Which expression gives the number of liters left after ${M("m")} minutes?`, choices: [`${M("500 − 15m")}`, `${M("15m − 500")}`, `${M("500m − 15")}`, `${M("500 + 15m")}`], answer: 0,
      why: ["Start at 500 and lose 15 for each minute.", "This is negative at the start (m = 0), but the tank begins full.", "This multiplies the starting amount by the minutes.", "Draining takes water away, so the 15m is subtracted."] },
    { lvl: "Hard", stem: "Tank A holds 500 liters and drains at 15 liters per minute. At the same time, tank B starts with 200 liters and fills at 10 liters per minute. After how many minutes will the two tanks hold the same amount of water?", num: 12,
      exp: "Tank A: 500 − 15m. Tank B: 200 + 10m. Set them equal: 500 − 15m = 200 + 10m, so 300 = 25m and m = 12. Check: both hold 320 liters ✓" }
  ],
  takeaway: "Name the unknown, translate phrase by phrase (watch \"less than\"), and write a starting value plus a rate times a count. Then reread the question before you answer."
};
