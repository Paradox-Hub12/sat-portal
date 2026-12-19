// Chapter: Exponential models (Math, Unit 2: Advanced Math, chapter 6). Drawn by assets/chapter.js.
// All wording and examples are original to this site.
const M = (s) => `<span class="ls-math">${s}</span>`;

module.exports = {
  h1: "Exponential models",
  unit: "Math · Unit 2: Advanced Math · Chapter 6",
  minutes: 22,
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
<p>That is the difference between <b>linear</b> and <b>exponential</b> change. Linear change adds a fixed amount each step. Exponential change multiplies by a fixed <b>factor</b> each step. Anything that changes by a percent, such as interest, population growth or depreciation, is exponential, because a percent of a changing amount is a multiplication.</p>`,
      labs: [ { type: "explore", title: "The race: adding versus multiplying",
        intro: "Both plans start with $500. Plan L adds $40 a year (that's 8% of the start, every year). Plan E grows 6% a year on whatever is there. Drag the years and watch who leads.",
        params: [ { k: "T", label: "Years", min: 1, max: 25, v: 5 } ],
        calc: "const m=n=>'$'+Math.round(n).toLocaleString('en-US'); const L=500+40*T, E=500*Math.pow(1.06,T), jE=E-500*Math.pow(1.06,T-1); return {m,L,E,jE};",
        read: [ ["k1", "Plan L: ${m(L)}"], ["k2", "Plan E: ${m(E)}"] ],
        note: "In year ${T}, Plan L gains $40 as always; Plan E gains ${m(jE)}. ${E>L?'Plan E has taken the lead (it first does in year 11) and the gap only widens from here.':'Plan L is ahead for now, but Plan E\u2019s yearly gain keeps growing.'}",
        graph: { x: [0, 25], y: [0, 2200], sx: 5, sy: 500, vl: "[[T,2,1]]", fns: [ { f: "500+40*x", c: 1 }, { f: "500*Math.pow(1.06,x)", c: 2 } ], pts: "[[T,L,'L','k1'],[T,E,'E','k2']]" } } ]
    },
    {
      id: "spot", title: "Linear or exponential?",
      short: "Look at how the outputs change for equal steps in x: the same difference means linear, the same ratio means exponential.",
      body: `<p>In the table 5, 15, 45, 135, each value is 3 times the one before, so it is exponential: ${M("y = 5 · 3ˣ")}. In 5, 15, 25, 35, each value is 10 more, so it is linear: ${M("y = 5 + 10x")}.</p>
<p>On a graph, linear change is a straight line. Exponential growth is a curve that starts flat and then rises faster and faster; exponential decay drops quickly at first and then levels off toward zero without ever reaching it. Exponential growth starts slowly and then outpaces any linear model eventually.</p>`,
      labs: [ { type: "views", title: "Differences or ratios?",
        intro: "For each table, look at the differences, then the ratios. Whichever stays constant tells you the model.",
        views: [ { name: "Trout in a pond", html: `<p>A pond is stocked with trout and counted each spring.</p><div class="ch-wrap"><table class="ch-data"><thead><tr><th scope="col">Step</th><th scope="col">Value</th><th scope="col">Difference</th><th scope="col">Ratio</th></tr></thead><tbody><tr><td>0</td><td>40</td><td>—</td><td>—</td></tr><tr><td>1</td><td>52</td><td>+12</td><td>× 1.30</td></tr><tr><td>2</td><td>68</td><td>+16</td><td>× 1.31</td></tr><tr><td>3</td><td>88</td><td>+20</td><td>× 1.29</td></tr><tr><td>4</td><td>114</td><td>+26</td><td>× 1.30</td></tr></tbody></table></div><button class="btn ghost ch-small" type="button" data-reveal>Show the verdict</button><div class="ch-hide"><p><b>Exponential growth.</b> The differences keep growing, but the ratio holds at about 1.3: roughly 30% growth per step. Model: y ≈ 40(1.3)ˣ.</p></div>` },
          { name: "Savings jar", html: `<p>Money in a jar after each month.</p><div class="ch-wrap"><table class="ch-data"><thead><tr><th scope="col">Step</th><th scope="col">Value</th><th scope="col">Difference</th><th scope="col">Ratio</th></tr></thead><tbody><tr><td>0</td><td>300</td><td>—</td><td>—</td></tr><tr><td>1</td><td>345</td><td>+45</td><td>× 1.15</td></tr><tr><td>2</td><td>390</td><td>+45</td><td>× 1.13</td></tr><tr><td>3</td><td>435</td><td>+45</td><td>× 1.12</td></tr><tr><td>4</td><td>480</td><td>+45</td><td>× 1.10</td></tr></tbody></table></div><button class="btn ghost ch-small" type="button" data-reveal>Show the verdict</button><div class="ch-hide"><p><b>Linear.</b> The difference is always +45, while the ratio drifts down. Model: y = 300 + 45x.</p></div>` },
          { name: "Caffeine", html: `<p>Milligrams of caffeine left in the body.</p><div class="ch-wrap"><table class="ch-data"><thead><tr><th scope="col">Step</th><th scope="col">Value</th><th scope="col">Difference</th><th scope="col">Ratio</th></tr></thead><tbody><tr><td>0 h</td><td>200</td><td>—</td><td>—</td></tr><tr><td>5 h</td><td>100</td><td>−100</td><td>× 0.5</td></tr><tr><td>10 h</td><td>50</td><td>−50</td><td>× 0.5</td></tr><tr><td>15 h</td><td>25</td><td>−25</td><td>× 0.5</td></tr><tr><td>20 h</td><td>12.5</td><td>−12.5</td><td>× 0.5</td></tr></tbody></table></div><button class="btn ghost ch-small" type="button" data-reveal>Show the verdict</button><div class="ch-hide"><p><b>Exponential decay.</b> The drops shrink, but each value is half the one before: a half-life of 5 hours. Model: y = 200(0.5)^(t/5).</p></div>` } ] } ]
    },
    {
      id: "write", title: "Writing and reading the model",
      short: "Start value times (1 ± rate) to the power of the number of periods.",
      body: `<p>Every exponential model has the shape ${M("y = a · bᵗ")}. When ${M("t = 0")}, ${M("b⁰ = 1")}, so ${M("y = a")}: <b>a is the starting value</b>, which is also the y-intercept of the graph. <b>b is the growth factor</b>, what you multiply by each period. If ${M("b > 1")}, the amount grows by ${M("(b − 1) × 100%")} each period; if ${M("b < 1")}, it shrinks by ${M("(1 − b) × 100%")} each period.</p>
<p>In ${M("V(t) = 1,200(0.9)ᵗ")}, 1,200 is the value at ${M("t = 0")} and 0.9 means each year's value is 90% of the year before, a 10% decrease.</p>
<p><b>Reading a model in context.</b> A hiking club has ${M("C(t) = 250(1.12)ᵗ")} members t years after it was founded. What does 250 represent? Put in t = 0: ${M("C(0) = 250")}, so 250 is the number of members when the club was founded. What percent does 1.12 show? ${M("1.12 − 1 = 0.12")}, so membership grows by 12% each year.</p>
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
          ["Compute.", `${M("200 · 2⁴ = 200 · 16 = 3,200")}.`]] },
      labs: [ { type: "explore", title: "Growth or decay?",
        intro: "Set the starting value a and the percent change r. The base b = 1 + r is what you multiply by each step.",
        params: [ { k: "a", label: "Starting value a", min: 10, max: 500, step: 10, v: 150 }, { k: "r", label: "Percent change per step", min: -50, max: 100, v: 12 } ],
        presets: [ ["+12%", { a: 150, r: 12 }], ["+3% (slow)", { a: 300, r: 3 }], ["−35%", { a: 400, r: -35 }], ["−50% (halving)", { a: 240, r: -50 }], ["+100% (doubling)", { a: 20, r: 100 }] ],
        calc: "const b=1+r/100, y10=a*Math.pow(b,10), top=Math.max(a,a*Math.pow(b,15))*1.1, y10s=y10>=100?fmt(y10,1):String(Number(y10.toPrecision(3))); return {b,y10,top,y10s};",
        read: [ ["k0", "y = ${fmt(a)}(${fmt(b,3)})ᵗ"], ["k1", "b = 1 ${r<0?'−':'+'} ${fmt(Math.abs(r)/100,3)} = ${fmt(b,3)}"], ["k2", "at t = 10: ${y10s}"] ],
        note: "${r>0?'b > 1, so it grows: each step keeps 100% and adds '+fmt(r)+'%.':r<0?'0 < b < 1, so it decays: each step keeps '+fmt(100+r)+'% and loses '+fmt(-r)+'%. The curve sinks toward 0 but never reaches it.':'b = 1 means no change at all: a flat line.'} The y-intercept is a = ${fmt(a)}.",
        graph: { x: [0, 15], y: "[0, top]", sx: 3, fns: [ { f: "a*Math.pow(b,x)", c: 0 } ], vl: "[]", segs: "[[0,a,15,a,'fn f1 dash']]", pts: "[[0,a,'a','k2'],[10,y10,'','k3']]" } },
        { type: "choices", title: "Base or percent?",
        intro: "Ask how far the base is from 1, because 1 stands for the whole current amount. Tap every choice.",
        sets: [
          { name: "b = 0.64", stem: `<p>A model is y = 900(0.64)ᵗ. What happens each step?</p>`, choices: [["It decreases by 36%", true, "1 − 0.64 = 0.36. Each step leaves 64% of the amount, so 36% is gone."], ["It decreases by 64%", false, "0.64 is the share that remains, not the share that disappears."], ["It increases by 64%", false, "A base below 1 means decay."], ["It decreases by 0.64", false, "Exponential change is a percent of the current amount, not a fixed amount."]] },
          { name: "b = 1.025", stem: `<p>A model is y = 60(1.025)ᵗ. What happens each step?</p>`, choices: [["It increases by 2.5%", true, "1.025 − 1 = 0.025 = 2.5%."], ["It increases by 25%", false, "0.025 is 2.5%, not 25%. A 25% increase would be 1.25."], ["It increases by 102.5%", false, "That treats the whole base as the change. The 1 is the amount already there."], ["It increases by 1.025", false, "That is an amount, not a percent."]] },
          { name: "−7% to b", stem: `<p>A car loses 7% of its value each year. What is the base of the model?</p>`, choices: [["0.93", true, "Keep 100% − 7% = 93% each year."], ["0.07", false, "That would keep only 7%, a 93% loss."], ["1.07", false, "That is 7% growth."], ["−0.07", false, "A base must be positive. Subtract the rate from 1."]] }
        ] }
      ]
    },
    {
      id: "cycles", title: "When one change takes several time units", short: "Divide the elapsed time by the length of one cycle; that quotient is the exponent.",
      body: `<p>Many problems describe a change that takes more than one unit of t: a medicine that "loses half its strength every 3 days" with t in days, or a town that "quadruples every 10 years" with t in years. The exponent has to count how many of those cycles fit into the elapsed time. If one cycle lasts k units, then t units hold <span class="ls-math">t/k</span> cycles, and the model is <span class="ls-math">y = a · b^(t/k)</span>.</p>
<p><b>Test it at the end of one cycle.</b> At t = k the exponent t/k equals 1, so you should see a single factor of b, exactly one cycle's change. A model written as <span class="ls-math">b^(kt)</span> would show b to the power k² at that moment, which is many cycles too many.</p>
<p><b>Match the units first.</b> If the half-life is 18 hours but the time is given as 3 days, convert before you divide: 3 days = 72 hours = 4 half-lives, so ${M("(1/2)⁴ = 1/16")} of the starting amount is left.</p>
<p>When the change happens several times <b>inside</b> each unit, multiply instead: 3% every month with t in years is <span class="ls-math">(1.03)^(12t)</span>, since there are 12 months in each year.</p>`,
      labs: [ { type: "explore", title: "Cycle counter",
        intro: "Pick a situation, then drag the cycle length k and the time t. The dots mark each cycle completed by time t.",
        params: [ { k: "k", label: "Cycle length k", min: 1, max: 24, v: 5 }, { k: "t", label: "Elapsed time t", min: 0, max: 60, v: 15 } ],
        presets: [ ["Caffeine: 120 mg, halves every 5 h", { a: 120, b: 0.5, k: 5, t: 15, u: 0 }], ["Bacteria: 30, doubles every 4 h", { a: 30, b: 2, k: 4, t: 20, u: 0 }], ["Isotope: 64 g, halves every 12 yr", { a: 64, b: 0.5, k: 12, t: 36, u: 1 }] ], init: { a: 120, b: 0.5, u: 0 },
        calc: "const n=t/k, mult=Math.pow(b,n), amt=a*mult, X=Math.max(t,4*k), top=Math.max(a,a*Math.pow(b,X/k))*1.1, un=['hours','years'][u]; const sci=v=>(v>=1e6||(v>0&&v<1e-3))?v.toExponential(2).replace(/e\\+?/,' × 10^').replace('-','−'):fmt(v,4); const dots=Array.from({length:Math.floor(t/k)+1},(_,i)=>[i*k,a*Math.pow(b,i),'']); const amtS=sci(amt), multS=sci(mult), lab=amt>=1e6?'':fmt(amt,1); return {n,mult,amt,X,top,un,dots,amtS,multS,lab};",
        read: [ ["k0", "y = ${fmt(a)}(${fmt(b)})^(t/${fmt(k)})"], ["k2", "cycles: ${fmt(t)}/${fmt(k)} = ${fmt(n)}"], ["k1", "amount: ${amtS}"] ],
        note: "After ${fmt(t)} ${un}, there have been ${fmt(n)} cycles, so the start is multiplied by ${fmt(b)}^${fmt(n)} = ${multS}.",
        graph: { x: "[0, X]", y: "[0, top]", fns: [ { f: "a*Math.pow(b,x/k)", c: 0 } ], vl: "[[t,2,1]]", pts: "dots.concat([[t,amt,lab,'k2']])" } } ]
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
<li><b>Decay that never reaches zero.</b> A half-life model halves forever; it gets close to 0 but never gets there.</li></ul>
<p><b>A fixed share of the start is still a fixed amount.</b> If a gym raises its fee each year by 4% of the first year's fee, the raise is the same number of dollars every year, so the fee grows linearly. The model is exponential only when the 4% is taken from the current fee.</p>
<p><b>Divide by the cycle length.</b> "Triples every 8 years" is <span class="ls-math">3^(t/8)</span>, not <span class="ls-math">3^(8t)</span>. Try t = 16: two cycles should give 3², and t/8 = 2 does, while 8t would give 3 to the 128th power.</p>`,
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
<p>For \"after how many years will it first exceed…\", graph the model and the target line in Desmos and read the crossing, or make a table with whole-number t values. The same works for comparing a linear and an exponential model.</p>
<div class="ch-wrap"><table class="ch-data"><thead><tr><th scope="col">Situation</th><th scope="col">Desmos move</th></tr></thead><tbody>
<tr><td>A table and "which exponential model fits"</td><td>Enter the table (x₁, y₁), then type y₁ ~ a·b^x₁. Desmos finds a and b.</td></tr>
<tr><td>"When does it reach 800?"</td><td>Graph the model and y = 800, tap the crossing. No logarithms needed.</td></tr>
<tr><td>"What does 0.85 mean?"</td><td>Skip the calculator: read it as 1 − 0.15, a 15% decrease.</td></tr>
</tbody></table></div>`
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
    { lvl: "Medium", stem: `The value, in dollars, of a used piano ${M("t")} years after it was bought is ${M("P(t) = 3,200(0.75)ᵗ")}. Which statement is true?`, choices: ["The value decreases by 25% each year.", "The value decreases by 75% each year.", "The value decreases by $800 each year.", "The value increases by 25% each year."], answer: 0,
      why: ["0.75 keeps 75% each year, so 25% is lost each year.", "75% is the share that remains; a 75% drop would use 0.25.", "$800 is only the first year's drop (25% of 3,200); later drops are smaller.", "A factor below 1 means a decrease."] },
    { lvl: "Medium", stem: `The balance, in dollars, of a savings account ${M("t")} years after it was opened is ${M("B(t) = 1,800(1.05)ᵗ")}. What is the best interpretation of 1,800 in this context?`, choices: ["The balance when the account was opened", "The amount the balance grows each year", "The balance after one year in the account", "The percent the balance grows each year"], answer: 0,
      why: ["At t = 0 the model gives 1,800, the starting balance.", "The yearly growth changes; it's 5% of the current balance.", "After one year the balance is 1,800 × 1.05 = 1,890.", "The percent comes from 1.05, not 1,800."] },
    { lvl: "Medium", stem: "On day 0, 75 people have heard a rumor, and the number who have heard it triples every 6 days. Which expression gives the number who have heard it d days later?", choices: [`${M("75(3)^(d/6)")}`, `${M("75(1/3)^(d/6)")}`, `${M("75(4)^(d/6)")}`, `${M("225(3)^(d/6)")}`], answer: 0,
      why: ["d/6 counts the 6-day cycles, and each cycle multiplies by 3. At d = 6 this gives 75 × 3 = 225.", "A base of 1/3 makes the number shrink to a third each cycle; tripling needs 3.", "This reads \"triples\" as a 300% increase added to 1. Tripling means 3 times as many, a 200% increase.", "This uses the count after the first cycle as the start; at d = 0 it gives 225, not 75."] },
    { lvl: "Medium", stem: "A substance has a half-life of 8 hours. What fraction of the original amount remains after 2 days?", choices: ["1/64", "1/4", "1/6", "63/64"], answer: 0,
      why: ["2 days = 48 hours, and 48/8 = 6 half-lives: (1/2)⁶ = 1/64.", "This counts 2 days as 2 half-lives without converting days to hours.", "This divides by the 6 half-lives instead of halving 6 times.", "63/64 is the fraction that has decayed, not the fraction left."] },
    { lvl: "Hard", stem: `A model is ${M("P(t) = 40(1.44)ᵗ")}, where t is in years. Which equivalent model shows the growth rate per half-year?`, choices: [`${M("40(1.2)²ᵗ")}`, `${M("40(1.22)²ᵗ")}`, `${M("40(1.44)^(t/2)")}`, `${M("40(1.12)²ᵗ")}`], answer: 0,
      why: ["1.2² = 1.44, so this is equal, and it shows 20% growth each half-year.", "1.22² ≈ 1.488, not 1.44: halving the rate doesn't work.", "This is not equivalent; it grows more slowly.", "1.12² ≈ 1.254, not 1.44."] },
    { lvl: "Hard", stem: "Plan A starts at 500 and increases by 60 each year. Plan B starts at 500 and increases by 10% each year. After how many whole years will plan B's value first be greater than plan A's?", num: 5,
      exp: "Plan A: 500 + 60t. Plan B: 500(1.1)ᵗ. Year 4: A = 740, B ≈ 732.05. Year 5: A = 800, B ≈ 805.26. Plan B first pulls ahead after 5 years." },
    { lvl: "Hard", stem: "The value of a painting doubles every 12 years. It was worth $3,500 in 1990. In what year was it first worth $28,000?", num: 2026, exp: "28,000 / 3,500 = 8 = 2³, so three doubling cycles have passed: 3 × 12 = 36 years. 1990 + 36 = 2026." }
  ],
  takeaway: "Adding the same amount is linear; multiplying by the same factor is exponential. Write start × factor^(periods), with the factor 1 + r or 1 − r, and put the period length in the exponent. To show another time unit, rewrite the factor so the model stays equal."
};
