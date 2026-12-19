// Chapter: Order of operations (Math basics). Drawn by assets/chapter.js; built by tools/build-pages.js.
// All wording and examples are original to this site.
const M = (s) => `<span class="ls-math">${s}</span>`;

module.exports = {
  h1: "Order of operations",
  unit: "Math · Basics · Chapter 2",
  minutes: 16,
  next: ["positive-and-negative-numbers", "Positive and negative numbers"],
  intro: "Every expression on the SAT has exactly one value, because everyone works it out in the same order. This chapter explains why the order exists, shows it step by step, covers the hidden grouping symbols people miss, and points out the three spots where students slip most: ties, negatives and substituted values.",
  inShort: [
    "Grouping first, then exponents, then × and ÷ left to right, then + and − left to right.",
    "× doesn't beat ÷, and + doesn't beat −. Ties go left to right.",
    "−3² is −9, but (−3)² is 9. When you plug in a negative, put it in parentheses."
  ],
  keys: [
    { big: "( ) → xⁿ", t: "Groups first", d: "Parentheses, brackets, fraction bars and square roots all group." },
    { big: "× ÷ then + −", t: "Two tiers", d: "Within each tier, work strictly from left to right." },
    { big: "(−3)² = 9", t: "Negatives", d: "Without parentheses, the exponent happens before the minus sign." }
  ],
  sections: [
    {
      id: "why", title: "Why the order matters on the SAT",
      short: "Answer choices are built from the common order mistakes. A calculator follows the order too, so type groups carefully.",
      body: `<p>Wrong answer choices on the SAT are rarely random. For an expression like ${M("20 − 6 × 2")}, you can expect to see 8 (the right answer) next to 28 (working left to right: ${M("14 × 2")}). Knowing the order means you won't be tempted by the trap.</p>
<p>Calculators, including Desmos, follow the same order. That's helpful, but only if you type the grouping yourself. To enter ${M("(12 + 3 × 4) / (2³ − 2)")}, type the parentheses; without them, a calculator that reads the line as written works out ${M("12 + 3 × 4 / 2³ − 2")} and gives 11.5 instead of 4. In Desmos, check that the fraction bar covers the whole top and bottom before you trust the answer.</p>`
    },
    {
      id: "order", title: "The order",
      short: "Groups, exponents, multiply and divide, add and subtract. Two steps on the same tier go left to right.",
      body: `<ol><li><b>Grouping:</b> anything in parentheses or brackets, the top and bottom of a fraction bar, and what is under a square root.</li>
<li><b>Exponents</b> (powers and roots).</li>
<li><b>Multiplication and division</b>, together, from left to right.</li>
<li><b>Addition and subtraction</b>, together, from left to right.</li></ol>
<p>Many people learn this as PEMDAS. The memory aid hides one thing: M and D are one tier, and so are A and S. In ${M("12 ÷ 3 × 2")}, divide first because it comes first: ${M("4 × 2 = 8")}, not ${M("12 ÷ 6 = 2")}.</p>
<p><b>Think in four tiers, not six letters.</b> 1: grouping, innermost first. 2: exponents, roots and absolute value. 3: multiplication and division, left to right. 4: addition and subtraction, left to right. Within a tier, nothing outranks anything else; the one further left goes first.</p>
<p>So <span class="ls-math">7 − 4 + 1 = 3 + 1 = 4</span>. Adding first, because A comes before S in PEMDAS, gives 7 − 5 = 2, which is wrong.</p>`,
      lab: { type: "steps", title: "One step at a time",
        intro: "Step through each expression and watch which operation goes next.",
        sets: [
          { name: "Ties", steps: [
            ["18 − 12 ÷ 3 × 2 + 4²", "Start. No parentheses, so do the exponent first."],
            ["18 − 12 ÷ 3 × 2 + 16", "4² = 16. Now × and ÷, left to right."],
            ["18 − 4 × 2 + 16", "12 ÷ 3 = 4 comes first because it is further left."],
            ["18 − 8 + 16", "4 × 2 = 8. Now − and +, left to right."],
            ["26", "18 − 8 = 10, then 10 + 16 = 26."]] },
          { name: "Brackets", steps: [
            ["2(5 − 8)² − 10 ÷ (4 + 1)", "Start with both sets of parentheses."],
            ["2(−3)² − 10 ÷ 5", "5 − 8 = −3 and 4 + 1 = 5."],
            ["2(9) − 10 ÷ 5", "Exponent: (−3)² = 9, because the −3 is inside the parentheses."],
            ["18 − 2", "Multiply and divide: 2 × 9 = 18 and 10 ÷ 5 = 2."],
            ["16", "Subtract last."]] },
          { name: "Fraction bar", steps: [
            ["(12 + 3 × 4) / (2³ − 2)", "A fraction bar groups the whole top and the whole bottom."],
            ["(12 + 12) / (8 − 2)", "Top: 3 × 4 first. Bottom: 2³ = 8 first."],
            ["24 / 6", "Finish each part."],
            ["4", "Divide last."]] }
        ] },
      labs: [ { type: "explore", title: "Tier-by-tier stepper",
        intro: "Pick an expression. Each line does one operation and names the tier that fired.",
        presets: [ ["7 − 4 + 1", { e: 0 }], ["50 − 36 ÷ 4 × 3 + 2", { e: 1 }], ["[18 ÷ (8 − 5) + 2] × 4", { e: 2 }], ["2³ − 5(4 + 1) − 3", { e: 3 }] ], init: { e: 1 },
        calc: "const S=[[['7 − 4 + 1','Start'],['3 + 1','Tier 4, leftmost first: 7 − 4'],['4','Tier 4: 3 + 1']],[['50 − 36 ÷ 4 × 3 + 2','Start'],['50 − 9 × 3 + 2','Tier 3, leftmost first: 36 ÷ 4'],['50 − 27 + 2','Tier 3: 9 × 3'],['23 + 2','Tier 4: 50 − 27'],['25','Tier 4: 23 + 2']],[['[18 ÷ (8 − 5) + 2] × 4','Start'],['[18 ÷ 3 + 2] × 4','Tier 1, innermost: 8 − 5'],['[6 + 2] × 4','Still inside the brackets, tier 3: 18 ÷ 3'],['8 × 4','Brackets: 6 + 2'],['32','Tier 3: 8 × 4']],[['2³ − 5(4 + 1) − 3','Start'],['2³ − 5(5) − 3','Tier 1: 4 + 1'],['8 − 5(5) − 3','Tier 2: 2³'],['8 − 25 − 3','Tier 3: 5(5) is a multiplication'],['−17 − 3','Tier 4: 8 − 25'],['−20','Tier 4: −17 − 3']]][e]; const W=['2 (adding before subtracting)','49 (multiplying 4 × 3 before dividing)','14 (dropping the brackets: 18 ÷ 3 + 2 × 4)','12 (doing 8 − 5 before multiplying)'][e]; return {S,W,ans:S[S.length-1][0]};",
        read: [ ["k1", "= ${ans}"] ],
        note: "${S.map((s,i)=>i===0?'<b>'+s[0]+'</b>':'→ '+s[0]+' <i>('+s[1]+')</i>').join('<br>')}<br>The trap answer is ${W}." } ]
    },
    {
      id: "hidden", title: "Hidden grouping symbols",
      short: "Fraction bars, square roots and absolute value bars all act like parentheses.",
      body: `<p>Parentheses are the obvious grouping symbol, but three others work the same way, even though they don't look like it:</p>
<ul><li><b>A fraction bar</b> groups everything above it and everything below it. ${M("(6 + 9) / 3")} is ${M("15 / 3 = 5")}, not ${M("6 + 3 = 9")}.</li>
<li><b>A square root sign</b> groups everything under it. ${M("√(16 + 9) = √25 = 5")}, not ${M("4 + 3 = 7")}.</li>
<li><b>Absolute value bars</b> group what's inside. ${M("|2 − 9| = |−7| = 7")}. Work out the inside first, then take the distance from zero.</li></ul>
<p>A minus sign in front of a group affects everything in it: ${M("10 − (4 − 1) = 10 − 3 = 7")}, which is the same as ${M("10 − 4 + 1")}. Dropping the parentheses without flipping the inside signs gives the wrong 5.</p>
<p><b>Nested groups work inside out.</b> In <span class="ls-math">2[10 − (3 + 4)]</span>, do 3 + 4 first, then 10 − 7, then 2 × 3 = 6. A number touching a bracket, like <span class="ls-math">5(5)</span>, is a multiplication, so it belongs to tier 3: in 9 − 4(7), multiply before you subtract.</p>`,
      worked: { title: "Three hidden groups at once", stem: "Simplify 4 − 3|2 − 6| + √(5² − 9).", steps: [
        ["Inside the absolute value bars: 2 − 6.", "4 − 3|−4| + √(5² − 9)"],
        ["Under the root: 5² − 9 = 25 − 9.", "4 − 3|−4| + √16"],
        ["Tier 2: the absolute value and the root.", "4 − 3(4) + 4"],
        ["Tier 3: 3(4).", "4 − 12 + 4"],
        ["Tier 4, left to right.", "−8 + 4 = −4"] ] }
    },
    {
      id: "negatives", title: "Negatives and exponents",
      short: "An exponent touches only what is right next to it. Parentheses decide whether the minus sign is included.",
      body: `<p>${M("−3²")} means \"the negative of 3²\", so it is ${M("−9")}. ${M("(−3)²")} means \"−3 times −3\", so it is ${M("9")}.</p>
<p>The same idea applies to letters. ${M("2x²")} squares only the x, not the 2. If x = 5, it is ${M("2 · 25 = 50")}, not ${M("10² = 100")}.</p>`,
      trap: { title: "Trap: plugging in a negative", html: `<p>If ${M("x = −4")}, what is ${M("x²")}? Write it as ${M("(−4)² = 16")}.</p><p><span class="ch-no">Wrong:</span> ${M("−4² = −16")}.<br><span class="ch-yes">Right:</span> always wrap a substituted negative in parentheses first.</p>` },
      labs: [ { type: "explore", title: "What touches the exponent?",
        intro: "Pick a number b and an exponent n, then switch the parentheses on and off. Only what touches the exponent gets raised to the power.",
        params: [ { k: "b", label: "b", min: 1, max: 6, v: 3 }, { k: "n", label: "n", min: 1, max: 4, v: 2 } ],
        toggles: [ { k: "par", label: "Parentheses: (−b)ⁿ", v: false } ],
        calc: "const sup=['⁰','¹','²','³','⁴'][n]; const p=Math.pow(b,n); const v=par?Math.pow(-b,n):-p; return {sup,p,v};",
        read: [ ["k0", "${par?'(−'+b+')'+sup:'−'+b+sup}"], ["k1", "= ${fmt(v)}"] ],
        note: "${par?'The parentheses include the minus sign, so the base is −'+b+'. Multiplying −'+b+' by itself '+n+' time'+(n===1?'':'s')+' gives '+fmt(v)+(n%2===0?': an even power of a negative is positive.':': an odd power of a negative stays negative.'):'Only '+b+' touches the exponent. First '+b+sup+' = '+fmt(p)+', then the minus sign: −'+fmt(p)+'. In Desmos, -'+b+'^'+n+' gives this too, so type (-'+b+')^'+n+' if you mean the other one.'}" } ]
    },
    {
      id: "substitute", title: "Plugging in values",
      short: "Replace each letter with its value in parentheses, then follow the order.",
      body: `<p>Many SAT questions say \"if x = …, what is the value of …?\" The method never changes: swap each letter for its value, in parentheses, then simplify in order.</p>
<p><b>Wrap every plugged-in value in parentheses.</b> For <span class="ls-math">f(x) = −x² + 4x</span> at x = −2: <span class="ls-math">−(−2)² + 4(−2) = −(4) − 8 = −12</span>. The minus in front of x² is not cancelled by the −2; the square is done first.</p>
<p><b>A minus in front of a group hits every term.</b> <span class="ls-math">−(5x − 8y) = −5x + 8y</span>. A choice like −5x − 8y comes from changing only the first sign.</p>`,
      worked: { title: "Worked example: a negative input",
        stem: `What is the value of ${M("3x² − 4x + 1")} when ${M("x = −2")}?`,
        steps: [
          ["Substitute with parentheses.", `${M("3(−2)² − 4(−2) + 1")}.`],
          ["Exponent first.", `${M("(−2)² = 4")}, so ${M("3(4) − 4(−2) + 1")}.`],
          ["Multiply.", `${M("12 + 8 + 1")}. Note that ${M("−4(−2) = +8")}.`],
          ["Add.", "21. Writing 3 · (−4) or 12 − 8 are the usual slips."]] }
    },
    {
      id: "timing", title: "Timing and checks",
      short: "Rewrite one step per line. It's faster than redoing a whole problem.",
      body: `<p>For long expressions, write a new line after each step, as in the lab above. It feels slower but is much faster than discovering a slip at the end and starting over.</p>
<p>A quick check: estimate. ${M("2(5 − 8)² − 10 ÷ 5")} has a squared part that dominates (2 × 9 = 18) and a small part taken away, so expect a positive answer; a negative one means a sign slipped somewhere.</p>
<div class="ch-wrap"><table class="ch-data"><thead><tr><th scope="col">You want</th><th scope="col">Risky typing</th><th scope="col">Safe typing</th></tr></thead><tbody>
<tr><td>A negative number squared</td><td>-4^2 gives −16</td><td>(-4)^2 gives 16</td></tr>
<tr><td>A sum divided by a number</td><td>12 + 8 / 4 gives 14</td><td>(12 + 8) / 4 gives 5</td></tr>
<tr><td>To check two expressions are equivalent</td><td>Simplifying in your head only</td><td>Graph y = original and y = choice; the curves must overlap</td></tr>
</tbody></table></div>`
    }
  ],
  check: [
    { lvl: "Easy", stem: `What is the value of ${M("20 − 6 × 2 + 8 ÷ 4")}?`, choices: ["10", "30", "9", "4"], answer: 0,
      why: ["Multiply and divide first: 20 − 12 + 2. Then left to right: 8 + 2 = 10.", "This subtracts before multiplying: (20 − 6) × 2 + 2.", "This works every step left to right, ignoring the tiers.", "This treats the whole of 20 − 12 + 8 as the top of a fraction."] },
    { lvl: "Easy", stem: `What is the value of ${M("−2² + (−2)²")}?`, num: 0,
      exp: "−2² = −4 (the square happens first) and (−2)² = 4, so the sum is 0." },
    { lvl: "Medium", stem: `If ${M("x = −3")}, what is the value of ${M("2x² − x")}?`, choices: ["21", "39", "−15", "15"], answer: 0,
      why: ["2(−3)² − (−3) = 2(9) + 3 = 21.", "This squares 2x instead of only x: (−6)² + 3.", "This makes (−3)² negative: 2(−9) + 3.", "This forgets that subtracting −3 adds 3: 18 − 3."] },
    { lvl: "Medium", stem: `What is the value of ${M("(18 − 2 × 3) / (3² − 5)")}?`, num: 3,
      exp: "The fraction bar groups the top and the bottom. Top: 2 × 3 = 6 first, then 18 − 6 = 12. Bottom: 3² = 9 first, then 9 − 5 = 4. 12 ÷ 4 = 3." },
    { lvl: "Hard", stem: `If ${M("a = 4")} and ${M("b = −2")}, what is the value of ${M("(a − 3b)² ÷ (a + b)")}?`, choices: ["50", "2", "5", "200"], answer: 0,
      why: ["a − 3b = 4 − 3(−2) = 10, so 10² = 100. a + b = 2. 100 ÷ 2 = 50.", "This uses 4 − 6 = −2 for a − 3b, losing the sign: (−2)² ÷ 2.", "This forgets to square: 10 ÷ 2.", "This multiplies by (a + b) instead of dividing."] },
    { lvl: "Easy", stem: `What is the value of ${M("5 + 3 × (8 − 6)²")}?`, choices: ["17", "32", "41", "11"], answer: 0,
      why: ["Parentheses: 2. Exponent: 4. Multiply: 12. Add: 17.", "This adds 5 + 3 first, then multiplies by 4.", "This squares 3 × 2 instead of only the 2.", "This forgets to square: 5 + 3 × 2."] },
    { lvl: "Medium", stem: `What is the value of ${M("|3 − 8| − 2 × 3")}?`, num: -1,
      exp: "The absolute value bars group 3 − 8 = −5, and |−5| = 5. Then multiply: 2 × 3 = 6. Finally 5 − 6 = −1." },
    { lvl: "Hard", stem: `What is the value of ${M("4x² − 2x")} when ${M("x = −1/2")}?`, num: 2,
      exp: "4(−1/2)² − 2(−1/2) = 4(1/4) + 1 = 1 + 1 = 2. Squaring the negative fraction gives a positive 1/4." },
    { lvl: "Medium", stem: "What is the value of 48 ÷ 4 × 2 − 6?", choices: ["0", "18", "30", "12"], answer: 1,
      why: ["That multiplies 4 × 2 first: 48 ÷ 8 − 6. Division and multiplication share a tier, so go left to right.", "Left to right: 48 ÷ 4 = 12, then 12 × 2 = 24, then 24 − 6 = 18.", "That subtracts 2 − 6 before multiplying.", "That stops after 48 ÷ 4."] },
    { lvl: "Hard", stem: "If x = −2, what is the value of −x² − 3x + (−x)³?", num: "10", exp: "Wrap each x in parentheses: −(−2)² − 3(−2) + (−(−2))³ = −4 + 6 + 2³ = −4 + 6 + 8 = 10." }
  ],
  takeaway: "Groups, then exponents, then × and ÷ left to right, then + and − left to right. Put every substituted negative in parentheses so the exponent and the signs come out right."
};
