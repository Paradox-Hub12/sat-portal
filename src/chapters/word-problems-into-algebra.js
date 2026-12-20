// Chapter: Turning word problems into algebra (Math basics). Drawn by assets/chapter.js; built by tools/build-pages.js.
// All wording and examples are original to this site.
const M = (s) => `<span class="ls-math">${s}</span>`;

module.exports = {
  h1: "Turning word problems into algebra",
  unit: "Math · Basics · Chapter 7",
  minutes: 16,
  next: ["sentence-building-blocks", "Subjects, verbs and sentence parts"],
  intro: "Many SAT Math questions are written in words. The math inside is usually simple; the skill is translating the sentence into an equation without flipping anything around. This chapter gives you a phrase dictionary, a four-step method, the common problem types (rates, totals, two unknowns, percents in a row), and the reading habits that stop you answering the wrong question.",
  inShort: [
    "Name the unknown with a letter and write down what it stands for.",
    "\"Is\" and \"total\" mean =. \"Per\" and \"each\" mean multiply when you use a rate. \"Less than\" flips the order.",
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
<div role="row"><span role="cell">at least · at most</span><span role="cell">≥ · ≤</span><span role="cell">\"at least 12\": ≥ 12</span></div></div>
<p><b>Limits and rounding.</b> \"At least\", \"no fewer than\" and \"a minimum of\" set the lowest value allowed, so they become ≥. \"At most\", \"no more than\" and \"a maximum of\" set the highest value allowed, so they become ≤. When the answer counts whole things, round the way that keeps the limit true. A runner with at most 50 minutes spends 6 minutes warming up and then runs laps of 7 minutes each: ${M("6 + 7L ≤ 50")} gives ${M("L ≤ 6.28…")}, so the most laps is 6. Rounding to 7 would break the time limit. With an \"at least\" limit, you round up instead.</p>`,
      trap: { title: "Trap: \"less than\" reverses the order", html: `<p>\"7 less than 3 times a number\" starts with 3 times the number and then takes 7 away.</p><p><span class="ch-no">Wrong:</span> ${M("7 − 3n")}.<br><span class="ch-yes">Right:</span> ${M("3n − 7")}.</p>` },
      labs: [ { type: "choices", title: "Phrase decoder",
        intro: "Each phrase has a word-order trap. Tap every choice.",
        sets: [
          { name: "subtracted from", stem: `<p>"p subtracted from 9"</p>`, choices: [["9 − p", true, "Start with 9 and take p away. \"Subtracted from 9\" names 9 as the starting amount."], ["p − 9", false, "Reversed: this subtracts 9 from p."], ["9 > p", false, "\"Subtracted from\" is an operation, not a comparison: there's no \"is\"."], ["−9p", false, "Nothing is multiplied."]] },
          { name: "product of a sum", stem: `<p>"The product of 4 and the sum of n and 3"</p>`, choices: [["4(n + 3)", true, "Find the sum n + 3 first, then multiply all of it by 4."], ["4n + 3", false, "This multiplies only n by 4."], ["4 + n + 3", false, "\"Product\" means multiply, not add."], ["4 · 3n", false, "This multiplies all three numbers; the n and 3 should be added."]] },
          { name: "fewer than", stem: `<p>"Ravi has 8 fewer stickers than Lena." Let R and L be their numbers of stickers.</p>`, choices: [["R = L − 8", true, "Ravi has the smaller number, so take 8 from Lena's count."], ["L = R − 8", false, "That gives Lena the smaller number."], ["R = 8 − L", false, "The order flipped: start with L, then take 8 away."], ["R + L = 8", false, "8 is the difference between them, not their total."]] },
          { name: "quotient of a difference", stem: `<p>"The quotient of 20 and the difference of m and 2"</p>`, choices: [["20/(m − 2)", true, "Find the difference m − 2 first, then divide 20 by all of it."], ["20/m − 2", false, "Without parentheses, 20 is divided by m alone."], ["(m − 2)/20", false, "The quotient of 20 and something puts 20 on top."], ["20/(2 − m)", false, "The difference of m and 2 is m − 2, in that order."]] }
        ] } ]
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
<p>When a question asks \"what does 4 represent?\", the answer is a rate (per hour). When it asks about 12, it is a starting or fixed amount.</p>
<p><b>Which part repeats?</b> The rate is the amount that comes back again for every unit, so it is the number attached to the variable; the story usually signals it with a word like \"per\", \"each\" or \"a month\". The fixed part is what you already have (or already owe) before the count begins. When two changes happen in the same period, net them into one rate: a library that buys 25 books a month and loses 10 changes by ${M("25 − 10 = 15")} books a month. To read the constant in a model like ${M("T = 250 + 35n")}, set ${M("n = 0")}: what remains, 250, is the value before any n.</p>`,
      worked: { title: "Worked example: start plus rate",
        stem: "A plant is 6 cm tall when it is repotted and grows 1.5 cm each week. Which equation gives its height h, in cm, after w weeks, and how tall is it after 10 weeks?",
        steps: [
          ["Find the start.", "At repotting (w = 0) it is 6 cm. That is the fixed part."],
          ["Find the rate.", "It adds 1.5 cm for every week, so the rate is 1.5 per week, multiplied by w."],
          ["Write the model.", `${M("h = 6 + 1.5w")}.`],
          ["Use it.", `After 10 weeks: ${M("6 + 1.5(10) = 21")} cm. In context, 1.5 is the growth per week and 6 is the height at repotting.`]] },
      labs: [ { type: "explore", title: "Fixed start plus rate",
        intro: "Set the one-time start b, the repeating rate m, and the quantity x. The point shows the total.",
        params: [ { k: "b", label: "Start b", min: 0, max: 400, step: 10, v: 30 }, { k: "m", label: "Rate m", min: -20, max: 40, v: 5 }, { k: "x", label: "Quantity x", min: 0, max: 20, v: 8 } ],
        presets: [ ["Phone plan: $30 + $5 per GB", { b: 30, m: 5, x: 8, u: 0 }], ["Library: 400 books, +25 −10 a month", { b: 400, m: 15, x: 12, u: 1 }], ["Candle: 30 cm, burns 2 cm an hour", { b: 30, m: -2, x: 10, u: 2 }] ], init: { u: 0 },
        calc: "const y=m*x+b, U=[['gigabytes','dollars'],['months','books'],['hours','centimeters']][u]; const hi=Math.max(b,b+20*m,10)*1.15, lo=Math.min(0,b+20*m); return {y,U,hi,lo};",
        read: [ ["k0", "y = ${m===0?fmt(b):tm(m,'x')+(b===0?'':' '+sg(b))}"], ["k1", "x = ${fmt(x)}: y = ${fmt(y)}"] ],
        note: "Starts at ${fmt(b)} ${U[1]} (the value when x = 0) and changes by ${fmt(m)} each ${U[0].replace(/s$/,'')}. After ${fmt(x)} ${U[0]}: ${fmt(m)} × ${fmt(x)} + ${fmt(b)} = ${fmt(y)}.${y<0?' A negative amount makes no sense here: in real life the model stops working once the total reaches 0.':''}",
        graph: { x: [0, 20], y: "[lo, hi]", sx: 4, fns: [ { f: "m*x+b", c: 0 } ], pts: "[[0,b,'b','k2'],[x,y,pt(x,y),'k3']]" } } ]
    },
    {
      id: "totals", title: "Totals with two kinds of things",
      short: "Count equation plus value equation. Or write the second amount as (total − x).",
      body: `<p>A classic type: two kinds of tickets, coins or items, with a total count and a total value.</p>
<div class="ch-worked"><p><b>Example.</b> A bakery sold 40 pastries, some muffins at $3 and some scones at $5, for $164 in all. How many scones were sold?</p>
<p>Let s = scones. Then the muffins are ${M("40 − s")}, since together they make 40.</p>
<p>Value: ${M("5s + 3(40 − s) = 164")}, so ${M("5s + 120 − 3s = 164")}, ${M("2s = 44")}, ${M("s = 22")}.</p>
<p>Check: 22 scones ($110) and 18 muffins ($54) make $164. ✓</p></div>
<p>You could also write a system with m for muffins: ${M("m + s = 40")} and ${M("3m + 5s = 164")}. Both routes give the same answer; writing the second amount as \"total minus x\" just saves a step.</p>
<p><b>With Desmos.</b> Type the two equations as they are, using x for muffins and y for scones: ${M("x + y = 40")} and ${M("3x + 5y = 164")}. Click where the lines cross: (18, 22). Then pick the coordinate the question asks for. It wants scones, so the answer is 22, the y-value; 18 is the trap.</p>`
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
      id: "percents", title: "Two percent changes in a row",
      short: "Turn each change into a multiplier and multiply them. Never add or subtract the percents.",
      body: `<p>A discount followed by sales tax, or a rise followed by a fall, is two changes in a row. Each change acts on the amount left by the one before, so write each as a multiplier: 10% off is ${M("× 0.90")}, and 8% tax is ${M("× 1.08")}.</p>
<p>A $200 bike at 10% off with 8% tax costs ${M("200 × 0.90 × 1.08 = 194.40")} dollars. The tempting shortcut, \"10% off and 8% on is 2% off overall\", gives $196, which is wrong: the tax is charged on the reduced price, not on $200. The <a href="/study/chapters/percent-change/">percent change chapter</a> covers multipliers in more depth.</p>`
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
    { lvl: "Easy", stem: `Which expression represents \"12 decreased by three times a number ${M("n")}\"?`, choices: [`${M("12 − 3n")}`, `${M("3n − 12")}`, `${M("3(12 − n)")}`, `${M("12 − n/3")}`], answer: 0,
      why: ["Start with 12, then take away three times n.", "\"Decreased by\" keeps the order: 12 comes first and 3n is taken from it.", "This triples the whole difference, so it starts from 36, not 12.", "Three times n is 3n, not n divided by 3."] },
    { lvl: "Easy", stem: `A gym charges a $30 sign-up fee plus $18 for each month. Which equation gives the total cost ${M("C")}, in dollars, for ${M("m")} months?`, choices: [`${M("C = 30 + 18m")}`, `${M("C = 18 + 30m")}`, `${M("C = 48m")}`, `${M("C = 30 − 18m")}`], answer: 0,
      why: ["$30 once, plus $18 for each of m months.", "This charges $30 per month and $18 once.", "This charges the $30 sign-up fee every month.", "Each month adds $18 to the cost; it doesn't take it away."] },
    { lvl: "Easy", stem: `Which expression represents \"the quotient of ${M("k")} and 4, increased by 6\"?`, choices: [`${M("k/4 + 6")}`, `${M("(k + 6)/4")}`, `${M("4k + 6")}`, `${M("k/(4 + 6)")}`], answer: 0,
      why: ["First divide k by 4, then add 6.", "This adds 6 before dividing.", "A quotient means divide, not multiply.", "This divides k by 10."] },
    { lvl: "Medium", stem: `A class orders 3 pizzas for $11 each and ${M("d")} drinks for $2.50 each. The total is $43. What is the value of ${M("d")}?`, num: 4,
      exp: "33 + 2.50d = 43, so 2.50d = 10 and d = 4." },
    { lvl: "Medium", stem: "The sum of three consecutive even integers is 78. What is the largest of the three integers?", num: 28,
      exp: "Consecutive even integers are 2 apart: n + (n + 2) + (n + 4) = 78, so 3n + 6 = 78 and n = 24. The integers are 24, 26, 28, and the largest is 28." },
    { lvl: "Medium", stem: `A phone battery is at 80% charge. During use, it loses 5 percentage points of charge each hour. Which expression gives the battery's charge, in percent, after ${M("t")} hours of use?`, choices: [`${M("80 − 5t")}`, `${M("5t − 80")}`, `${M("80t − 5")}`, `${M("80 + 5t")}`], answer: 0,
      why: ["Start at 80 and lose 5 for each hour.", "This is negative at the start (t = 0), but the battery begins at 80%.", "This multiplies the starting charge by the hours.", "The battery loses charge, so the 5t is subtracted."] },
    { lvl: "Medium", stem: "A school sold 50 raffle tickets. Adult tickets cost $12 and student tickets cost $7. The total was $460. How many adult tickets were sold?", num: 22,
      exp: "Let a = adult tickets, so 50 − a are student tickets. 12a + 7(50 − a) = 460, so 5a + 350 = 460 and a = 22. Check: 22 × 12 + 28 × 7 = 264 + 196 = 460." },
    { lvl: "Medium", stem: "A store has 18 jars of honey and orders cases of 24 jars so that it will have at least 150 jars. What is the least number of cases it must order?", choices: ["5", "5.5", "6", "7"], answer: 2,
      why: ["5 cases give 18 + 120 = 138 jars, short of 150.", "You can't order half a case.", "18 + 24c ≥ 150 gives c ≥ 5.5, and a count of cases rounds up: 6.", "7 works, but 6 is already enough."] },
    { lvl: "Medium", stem: "A jacket that costs $80 is marked down by 30%. Then 5% sales tax is added to the reduced price. What is the final price?", choices: ["$58.80", "$60.00", "$56.00", "$52.00"], answer: 0,
      why: ["80 × 0.70 = 56, then 56 × 1.05 = 58.80.", "This combines the changes as 30% − 5% = 25% off: 80 × 0.75 = 60. The tax is charged on the reduced price, so the percents can't be combined that way.", "This is the price after the discount, but the tax was never added.", "This treats the tax as a second discount: 80 × 0.65 = 52."] },
    { lvl: "Medium", stem: `The total amount ${M("T")}, in dollars, that a school club has raised ${M("w")} weeks after a fundraiser begins is modeled by ${M("T = 650 + 140w")}. What is the best interpretation of 650 in this context?`, choices: ["The amount raised when the fundraiser began", "The amount the club raises each week", "The amount the club has raised after 1 week", "The number of weeks until the club reaches its goal"], answer: 0,
      why: ["Put w = 0: T = 650. That is the amount at the start, before any weeks pass.", "The amount added each week is 140, the number multiplied by w.", "After 1 week the total is 650 + 140 = 790.", "The model says nothing about a goal; 650 is a dollar amount, not a number of weeks."] },
    { lvl: "Hard", stem: "Tank A holds 600 liters and drains at 20 liters per minute. At the same time, tank B starts with 150 liters and fills at 25 liters per minute. After how many minutes will the two tanks hold the same amount of water?", num: 10,
      exp: "Tank A: 600 − 20m. Tank B: 150 + 25m. Set them equal: 600 − 20m = 150 + 25m, so 450 = 45m and m = 10. Check: both hold 400 liters ✓" },
    { lvl: "Hard", stem: "A bike-share service charges a fixed unlock fee plus a constant amount per mile. A 6-mile ride costs $17 and a 10-mile ride costs $25. What is the unlock fee, in dollars?", num: 5,
      exp: "The extra 4 miles cost 25 − 17 = $8, so the rate is $2 per mile. For 6 miles that's $12, so the unlock fee is 17 − 12 = $5." }
  ],
  takeaway: "Name the unknown, translate phrase by phrase (watch \"less than\"), and write a starting value plus a rate times a count. Then reread the question before you answer."
};
