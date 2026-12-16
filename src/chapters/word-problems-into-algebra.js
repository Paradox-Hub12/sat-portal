// Chapter: Turning word problems into algebra (Math basics). Drawn by assets/chapter.js; built by tools/build-pages.js.
// All wording and examples are original to this site.
const M = (s) => `<span class="ls-math">${s}</span>`;

module.exports = {
  h1: "Turning word problems into algebra",
  unit: "Math · Basics · Chapter 7",
  minutes: 14,
  next: ["sentence-building-blocks", "Subjects, verbs and sentence parts"],
  intro: "About a third of SAT Math is written in words. The math inside is usually simple; the skill is translating the sentence into an equation without flipping anything around. This chapter gives you a phrase dictionary, a four-step method, the common problem types (rates, totals, two unknowns), and the reading habits that stop you answering the wrong question.",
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
      id: "why", title: "Why word problems feel hard",
      short: "The difficulty is in the reading, not the math. Slow down on the sentence and the algebra is usually one or two steps.",
      body: `<p>Most students who miss word problems can solve the equation perfectly well. They miss because they wrote the wrong equation, or because they answered a different question from the one asked.</p>
<p>So the skill splits into three parts: <b>reading</b> (what is unknown, what is given, what is asked), <b>translating</b> (turning phrases into symbols), and <b>checking</b> (does the answer make sense in the story?). The algebra in the middle is the same algebra you already know.</p>
<p>A useful habit: before writing anything, say in plain words what you are looking for. \"I need the number of hours.\" That one sentence stops a lot of mistakes.</p>`
    },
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
        ] },
      worked: { title: "Worked example: consecutive numbers",
        stem: "The sum of three consecutive integers is 72. What is the largest of the three?",
        steps: [
          ["Name the smallest.", "Let n be the smallest. The others are n + 1 and n + 2."],
          ["Translate.", `${M("n + (n + 1) + (n + 2) = 72")}.`],
          ["Solve.", `${M("3n + 3 = 72")}, so n = 23.`],
          ["Answer the question.", "The integers are 23, 24, 25. The largest is 25, not n."]] }
    },
    {
      id: "models", title: "Starting value plus rate",
      short: "In y = mx + b form, b is what you pay or have at the start and m is the change per unit.",
      body: `<p>A huge share of SAT word problems are linear: something starts at a value and changes by the same amount each time. A bike rental that costs $12 plus $4 per hour is ${M("C = 12 + 4h")}. A 500-liter tank that drains 15 liters a minute holds ${M("500 − 15m")} liters after m minutes.</p>
<p>When a question asks \"what does 4 represent?\", the answer is a rate (per hour). When it asks about 12, it is a starting or fixed amount.</p>`,
      worked: { title: "Worked example: start plus rate",
        stem: "A plant is 6 cm tall when it is repotted and grows 1.5 cm each week. Which equation gives its height h, in cm, after w weeks, and how tall is it after 10 weeks?",
        steps: [
          ["Find the start.", "At repotting (w = 0) it is 6 cm. That is the fixed part."],
          ["Find the rate.", "It adds 1.5 cm for every week, so the rate is 1.5 per week, multiplied by w."],
          ["Write the model.", `${M("h = 6 + 1.5w")}.`],
          ["Use it.", `After 10 weeks: ${M("6 + 1.5(10) = 21")} cm. In context, 1.5 is the growth per week and 6 is the height at repotting.`]] }
    },
    {
      id: "totals", title: "Totals with two kinds of things",
      short: "Count equation plus value equation. Or write the second amount as (total − x).",
      body: `<p>A classic type: two kinds of tickets, coins or items, with a total count and a total value.</p>
<div class="ch-worked"><p><b>Example.</b> A bakery sold 40 pastries, some muffins at $3 and some scones at $5, for $164 in all. How many scones were sold?</p>
<p>Let s = scones. Then the muffins are ${M("40 − s")}, since together they make 40.</p>
<p>Value: ${M("5s + 3(40 − s) = 164")}, so ${M("5s + 120 − 3s = 164")}, ${M("2s = 44")}, ${M("s = 22")}.</p>
<p>Check: 22 scones ($110) and 18 muffins ($54) make $164. ✓</p></div>
<p>You could also write a system with m for muffins: ${M("m + s = 40")} and ${M("3m + 5s = 164")}. Both routes give the same answer; writing the second amount as \"total minus x\" just saves a step.</p>`
    },
    {
      id: "rates", title: "Rates, units and per",
      short: "\"Per\" means divide when you find a rate and multiply when you use one. Let the units guide you.",
      body: `<p>A rate is one quantity per another: miles per hour, dollars per pound, pages per minute. Distance = rate × time is the model for all of them.</p>
<p>Units are a free check. If a car goes 55 miles per hour for ${M("t")} hours, then ${M("55t")} has units of (miles/hour) × hours = miles. If your expression has the wrong units, it's the wrong expression.</p>
<p>Two-step rate questions are common: a printer prints 18 pages per minute; how many minutes for 4 reports of 45 pages each? Total pages ${M("4 × 45 = 180")}, then ${M("180 ÷ 18 = 10")} minutes.</p>
<p>When two things move toward each other, their rates add; when one chases the other, they subtract. Two hikers 15 miles apart walking toward each other at 2 and 3 mph close the gap at 5 mph and meet after 3 hours.</p>`
    },
    {
      id: "sat", title: "How the SAT makes it harder",
      short: "Extra numbers, answers for the wrong quantity, and \"which equation\" questions instead of \"solve\".",
      body: `<ul><li><b>Extra information.</b> Not every number in the problem is needed. Don't force all of them into the equation.</li>
<li><b>The wrong quantity as a choice.</b> If you solve for the smaller number and the question asks for the larger, the smaller number will be sitting there as a wrong answer. Underline what the question asks.</li>
<li><b>\"Which equation models…\"</b> Many questions never ask you to solve. They ask you to pick the setup. Translate first, then match; don't solve and work backward.</li>
<li><b>Interpretation.</b> \"What does 15 represent in ${M("C = 15n + 40")}?\" A number multiplied by the variable is a rate; a number on its own is a starting or fixed amount.</li></ul>
<p><b>Timing.</b> Most of these take under a minute once the equation is right. If you are stuck, plug a choice back into the story; that often finishes the problem faster than algebra.</p>`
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
      exp: "Tank A: 600 − 20m. Tank B: 150 + 25m. Set them equal: 600 − 20m = 150 + 25m, so 450 = 45m and m = 10. Check: both hold 400 liters ✓" },
    { lvl: "Easy", stem: `Which expression represents \"the quotient of ${M("k")} and 4, increased by 6\"?`, choices: [`${M("k/4 + 6")}`, `${M("(k + 6)/4")}`, `${M("4k + 6")}`, `${M("k/(4 + 6)")}`], answer: 0,
      why: ["First divide k by 4, then add 6.", "This adds 6 before dividing.", "A quotient means divide, not multiply.", "This divides k by 10."] },
    { lvl: "Medium", stem: "A school sold 50 raffle tickets. Adult tickets cost $12 and student tickets cost $7. The total was $460. How many adult tickets were sold?", num: 22,
      exp: "Let a = adult tickets, so 50 − a are student tickets. 12a + 7(50 − a) = 460, so 5a + 350 = 460 and a = 22. Check: 22 × 12 + 28 × 7 = 264 + 196 = 460." },
    { lvl: "Hard", stem: "A bike-share service charges a fixed unlock fee plus a constant amount per mile. A 6-mile ride costs $17 and a 10-mile ride costs $25. What is the unlock fee, in dollars?", num: 5,
      exp: "The extra 4 miles cost 25 − 17 = $8, so the rate is $2 per mile. For 6 miles that's $12, so the unlock fee is 17 − 12 = $5." }
  ],
  takeaway: "Name the unknown, translate phrase by phrase (watch \"less than\"), and write a starting value plus a rate times a count. Then reread the question before you answer."
};
