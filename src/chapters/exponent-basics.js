// Chapter: Exponent basics (Math basics). Drawn by assets/chapter.js; built by tools/build-pages.js.
// All wording and examples are original to this site.
const M = (s) => `<span class="ls-math">${s}</span>`;

module.exports = {
  h1: "Exponent basics",
  unit: "Math · Basics · Chapter 6",
  minutes: 16,
  next: ["word-problems-into-algebra", "Turning word problems into algebra"],
  intro: "Exponents show up in growth models, quadratics and radicals. A handful of rules handles nearly all of them, and each rule comes from one idea: an exponent counts how many times you multiply. This chapter builds the rules from that idea, then covers negative bases, fractional exponents, solving by matching bases, and the traps the SAT sets.",
  inShort: [
    "Same base: multiply means add the exponents, divide means subtract them.",
    "A power of a power multiplies the exponents: (x³)² = x⁶.",
    "x⁰ = 1, and a negative exponent means a reciprocal: x⁻² = 1/x²."
  ],
  keys: [
    { big: "xᵃ · xᵇ = xᵃ⁺ᵇ", t: "Multiply", d: "Only when the bases match." },
    { big: "(xᵃ)ᵇ = xᵃᵇ", t: "Power of a power", d: "Multiply the exponents." },
    { big: "x⁻ⁿ = 1/xⁿ", t: "Negative", d: "A negative exponent flips, it doesn't make the number negative." }
  ],
  sections: [
    {
      id: "meaning", title: "What an exponent means",
      short: "The exponent counts how many copies of the base are multiplied together.",
      body: `<p>${M("2⁵ = 2 · 2 · 2 · 2 · 2 = 32")}. The 2 is the <b>base</b> and the 5 is the <b>exponent</b>. Every rule below follows from counting copies:</p>
<ul><li>${M("x³ · x⁴")} is 3 copies times 4 copies, so 7 copies: ${M("x⁷")}.</li>
<li>${M("x⁶ / x²")}: 2 copies cancel from 6, leaving ${M("x⁴")}.</li>
<li>${M("(x³)²")} is ${M("x³ · x³ = x⁶")}.</li>
<li>${M("(2x)³ = 2³x³ = 8x³")}: the exponent applies to every factor inside the parentheses.</li></ul>
<p><b>Repeated multiplication, not multiplication.</b> ${M("6²")} is ${M("6 · 6 = 36")}. It is not ${M("6 × 2 = 12")}: the exponent tells you how many 6s to multiply together, not what to multiply 6 by. A letter with no exponent showing, like ${M("y")}, has exponent 1.</p>`,
      labs: [ { type: "explore", title: "Count the factors",
        intro: "Choose a base and an exponent, then decide whether the minus sign is inside the parentheses.",
        params: [ { k: "b", label: "Base b", min: 1, max: 6, v: 3 }, { k: "n", label: "Exponent n", min: 0, max: 5, v: 4 } ],
        toggles: [ { k: "ng", label: "Negative base", v: false }, { k: "par", label: "Parentheses around it", v: true } ],
        calc: "const SU=n=>String(n).split('').map(ch=>({'0':'⁰','1':'¹','2':'²','3':'³','4':'⁴','5':'⁵','6':'⁶','7':'⁷','8':'⁸','9':'⁹','-':'⁻','/':'ᐟ'})[ch]||ch).join(''); const base=ng&&par?'(−'+b+')':String(b); const ex=(ng&&!par?'−':'')+base+SU(n); const v=ng?(par?Math.pow(-b,n):-Math.pow(b,n)):Math.pow(b,n); const exp=n===0?(ng&&!par?b+'⁰ = 1, then the minus sign: −1':'no factors at all, which is 1'):Array(n).fill(base).join(' × '); return {ex,v,exp};",
        read: [ ["k0", "${ex}"], ["k2", "${exp}"], ["k1", "= ${fmt(v)}"] ],
        note: "${n===0?(ng&&!par?'The 0 power of '+b+' is 1, but the minus sign sits outside the power, so the value is −1.':'Any nonzero base to the 0 power is 1.'):ng&&!par?'Only '+b+' touches the exponent, so the minus sign is applied last.':ng?'The parentheses put the minus sign inside every factor: '+(n%2?'an odd count stays negative.':'an even count is positive.'):b+' × '+n+' would be '+(b*n)+'; the exponent instead says how many factors of '+b+' to multiply.'}" } ]
    },
    {
      id: "rules", title: "All the rules in one place",
      short: "Multiply: add exponents. Divide: subtract. Power of a power: multiply. Each one only works with the same base.",
      body: `<div class="ch-wrap"><table class="ch-data"><thead><tr><th>Rule</th><th>Pattern</th><th>Example</th></tr></thead><tbody>
<tr><td>Multiply, same base</td><td>${M("xᵃ · xᵇ = xᵃ⁺ᵇ")}</td><td>${M("y² · y⁵ = y⁷")}</td></tr>
<tr><td>Divide, same base</td><td>${M("xᵃ / xᵇ = xᵃ⁻ᵇ")}</td><td>${M("y⁹ / y⁴ = y⁵")}</td></tr>
<tr><td>Power of a power</td><td>${M("(xᵃ)ᵇ = xᵃᵇ")}</td><td>${M("(y⁴)³ = y¹²")}</td></tr>
<tr><td>Power of a product</td><td>${M("(xy)ᵃ = xᵃyᵃ")}</td><td>${M("(5y)² = 25y²")}</td></tr>
<tr><td>Zero</td><td>${M("x⁰ = 1")} (x ≠ 0)</td><td>${M("(7y)⁰ = 1")} (y ≠ 0)</td></tr>
<tr><td>Negative</td><td>${M("x⁻ᵃ = 1/xᵃ")}</td><td>${M("y⁻³ = 1/y³")}</td></tr>
<tr><td>Negative on the bottom</td><td>${M("1/x⁻ᵃ = xᵃ")}</td><td>${M("1/y⁻³ = y³")}</td></tr>
<tr><td>Fraction</td><td>${M("x^(1/n) = ⁿ√x")}</td><td>${M("8^(1/3) = 2")}</td></tr></tbody></table></div>
<p>Every rule needs the <b>same base</b>. ${M("2³ · 3²")} can't be combined into one power; you just work it out: ${M("8 · 9 = 72")}. Letters work the same way: ${M("a³b²")} stays as it is, and it is not ${M("(ab)⁵")}.</p>
<p><b>Numbers and letters are handled separately.</b> In ${M("4m³ · 5n · m²")}, multiply the numbers (${M("4 · 5 = 20")}) and add exponents only on matching letters: ${M("20m⁵n")}. In ${M("5b⁸ ÷ 9b³")}, the b's divide to ${M("b⁵")}, but 5 and 9 share no factor, so the answer is ${M("5b⁵/9")}.</p>
<p>The bases can also be written to match. ${M("4 = 2²")} and ${M("8 = 2³")}, so ${M("4³ · 8 = 2⁶ · 2³ = 2⁹")}. Spotting that 4, 8, 16 and 32 are all powers of 2 (and 9, 27, 81 powers of 3) unlocks many SAT questions.</p>`,
      labs: [ { type: "explore", title: "Why each rule works",
        intro: "Pick a rule and set the exponents. The shortcut sits next to the long way, written out factor by factor.",
        params: [ { k: "a", label: "a", min: 1, max: 5, v: 3 }, { k: "c", label: "b", min: 1, max: 4, v: 2 } ],
        presets: [ ["Multiply", { r: 0 }], ["Divide", { r: 1 }], ["Power of a power", { r: 2 }], ["Zero", { r: 3 }], ["Negative", { r: 4 }], ["Fraction", { r: 5 }] ], init: { r: 0 },
        calc: "const SU=n=>String(n).split('').map(ch=>({'0':'⁰','1':'¹','2':'²','3':'³','4':'⁴','5':'⁵','6':'⁶','7':'⁷','8':'⁸','9':'⁹','-':'⁻','/':'ᐟ'})[ch]||ch).join(''); const F=k=>k<=0?'1':Array(k).fill('3').join(' · '); const T3=k=>k===1?'1 three':k+' threes'; let sc, lw, nt; if(r===0){ sc='3'+SU(a)+' · 3'+SU(c)+' = 3'+SU(a+c); lw='('+F(a)+') · ('+F(c)+')'; nt='There are '+a+' + '+c+' = '+T3(a+c)+' in all, so add the exponents.'; } else if(r===1){ sc='3'+SU(a+c)+' ÷ 3'+SU(c)+' = 3'+SU(a); lw='('+F(a+c)+') ÷ ('+F(c)+')'; nt=T3(c)+(c===1?' cancels':' cancel')+' from the top and bottom, leaving '+T3(a)+'. Subtract the exponents.'; } else if(r===2){ sc='(3'+SU(a)+')'+SU(c)+' = 3'+SU(a*c); lw=Array(c).fill('('+F(a)+')').join(' · '); nt=c+(c===1?' group':' groups')+' of '+T3(a)+' makes '+T3(a*c)+'. Multiply the exponents.'; } else if(r===3){ sc='3'+SU(a)+' ÷ 3'+SU(a)+' = 3⁰ = 1'; lw='('+F(a)+') ÷ ('+F(a)+')'; nt='Anything nonzero divided by itself is 1, and the subtraction rule gives exponent '+a+' − '+a+' = 0. So 3⁰ = 1. (This one uses only a; b is not used.)'; } else if(r===4){ sc='3'+SU(c)+' ÷ 3'+SU(a+c)+' = 3'+SU(-a)+' = 1/3'+SU(a); lw='('+F(c)+') ÷ ('+F(a+c)+')'; nt='The bottom has '+a+' more '+(a===1?'three':'threes')+' than the top, so '+(a===1?'1 is':a+' are')+' left on the bottom. A negative exponent means \u201cmove to the other side of the fraction bar\u201d.'; } else { sc='16^('+a+'/4) = (∜16)'+SU(a)+' = '+Math.pow(2,a); lw='∜16 = 2 because 2 · 2 · 2 · 2 = 16, then 2'+SU(a)+' = '+Math.pow(2,a); nt='In x^(m/n), the bottom n is the root and the top m is the power. (This one uses base 16 and exponent '+a+'/4; b is not used.)'; } return {sc,lw,nt};",
        read: [ ["k1", "${sc}"] ],
        note: "<b>Long way:</b> ${lw}<br>${nt}" } ]
    },
    {
      id: "zero-negative", title: "Zero and negative exponents",
      short: "Anything (except 0) to the power 0 is 1. A negative exponent means take the reciprocal.",
      body: `<p>Follow the pattern down: ${M("2³ = 8, 2² = 4, 2¹ = 2")}. Each step divides by 2, so ${M("2⁰ = 1")} and ${M("2⁻¹ = 1/2")}, ${M("2⁻² = 1/4")}.</p>
<p>A negative exponent never makes the answer negative. ${M("3⁻² = 1/9")}, not −9.</p>`,
      lab: { type: "steps", title: "Simplify with the rules",
        intro: "Step through each one and name the rule used.",
        sets: [
          { name: "Mixed rules", steps: [
            ["(2x³)² · x⁴ / (4x⁵)", "Start with (2x³)²: it is a power of a product (the 2 gets squared) and a power of a power (x³ squared)."],
            ["4x⁶ · x⁴ / (4x⁵)", "(2x³)² = 2² · x⁶ = 4x⁶. The 2 gets squared too."],
            ["4x¹⁰ / (4x⁵)", "Multiply same base: add exponents, 6 + 4 = 10."],
            ["x⁵", "Divide: 4/4 = 1 and 10 − 5 = 5."]] },
          { name: "Negative", steps: [
            ["2⁻³ × 2⁵", "Same base, so add the exponents: −3 + 5."],
            ["2²", "The negative exponent didn't need its own step."],
            ["4", "Check: 1/8 × 32 = 4 ✓"]] }
        ] }
    },
    {
      id: "negative-base", title: "Negative bases and parentheses",
      short: "(−3)² = 9 but −3² = −9. Parentheses decide whether the minus gets squared.",
      body: `<p>${M("(−3)²")} means ${M("(−3)(−3) = 9")}. But ${M("−3²")} means \"the negative of 3²\", which is ${M("−9")}. The exponent only touches what it is right next to.</p>
<p>A negative base to an <b>even</b> power is positive; to an <b>odd</b> power it stays negative: ${M("(−2)⁴ = 16")} and ${M("(−2)³ = −8")}.</p>
<p>This matters most when you substitute. If ${M("x = −4")}, then ${M("x² = (−4)² = 16")}. Always put a substituted negative in parentheses before you square it.</p>`
    },
    {
      id: "roots", title: "Square roots",
      short: "√x undoes squaring. Simplify a root by pulling out perfect squares.",
      body: `<p>${M("√49 = 7")} because ${M("7² = 49")}. Learn the perfect squares up to ${M("15² = 225")}: they make roots quick.</p>
<p>A root is also an exponent: ${M("√x = x^(1/2)")}. So ${M("√x · √x = x")}.</p>
<p>${M("√(a · b) = √a · √b")}, but ${M("√(a + b)")} is <b>not</b> ${M("√a + √b")}: ${M("√(9 + 16) = √25 = 5")}, not 3 + 4 = 7.</p>`,
      trap: { title: "Trap: adding exponents when you add", html: `<p>The exponent rules are for multiplying and dividing. ${M("x² + x³")} can't be combined, and ${M("2³ + 2³ = 2 · 2³ = 2⁴")}, not ${M("2⁶")}.</p>` },
      lab: { type: "steps", title: "Simplify a square root",
        intro: "Step through it.",
        sets: [
          { name: "Square root", steps: [
            ["√72", "Look for the biggest perfect square that divides 72."],
            ["√(36 · 2)", "36 is a perfect square."],
            ["√36 · √2", "The root of a product is the product of the roots."],
            ["6√2", "Simplified radical form."]] }
        ] }
    },
    {
      id: "fractional", title: "Fractional exponents",
      short: "The bottom of the fraction is the root; the top is the power.",
      body: `<p>${M("x^(m/n)")} means take the n-th root, then raise it to the m-th power (or the other way round; you get the same answer).</p>
<div class="ch-worked"><p><b>Example.</b> Find ${M("27^(2/3)")}.</p>
<p>The bottom is 3, so take the cube root first: ${M("∛27 = 3")}. Then square it: ${M("3² = 9")}.</p>
<p>Taking the root first keeps the numbers small. Squaring first gives ${M("∛729")}, the same 9 but harder to see.</p></div>
<p>The SAT often asks which expression is equivalent to a radical. ${M("∛(x⁵)")} is ${M("x^(5/3)")}: the power goes on top, the root on the bottom.</p>
<p><b>Solving with a fractional exponent.</b> To undo a power, raise both sides to its reciprocal. If ${M("x^(3/2) = 64")} with x positive, then ${M("x = 64^(2/3) = (∛64)² = 4² = 16")}. Check: ${M("16^(3/2) = (√16)³ = 4³ = 64")} ✓. A negative exponent works the same way: ${M("x^(−1/2) = 1/5")} means ${M("√x = 5")}, so ${M("x = 25")}.</p>`
    },
    {
      id: "sat", title: "Solving by matching bases",
      short: "If both sides are powers of the same base, set the exponents equal.",
      body: `<p>When an equation looks like ${M("3ˣ = 81")}, rewrite 81 as a power of 3: ${M("81 = 3⁴")}, so ${M("x = 4")}.</p>
<div class="ch-worked"><p><b>Example.</b> If ${M("4ˣ⁺¹ = 8ˣ")}, find ${M("x")}.</p>
<p>Write both bases as powers of 2: ${M("(2²)ˣ⁺¹ = (2³)ˣ")}, so ${M("2²ˣ⁺² = 2³ˣ")}.</p>
<p>The bases match, so the exponents must too: ${M("2x + 2 = 3x")}, giving ${M("x = 2")}.</p>
<p>Check: ${M("4³ = 64")} and ${M("8² = 64")}. ✓</p></div>
<p>The SAT also asks you to rewrite expressions, for example ${M("9ˣ")} as ${M("3²ˣ")}, or ${M("x⁻²")} as ${M("1/x²")}. The rules above do all the work.</p>
<p><b>Exponential models.</b> In ${M("y = a · bˣ")}, a is the starting value (at ${M("x = 0")}, ${M("b⁰ = 1")}, so ${M("y = a")}) and b is what y is multiplied by at each step. If ${M("b > 1")}, y grows: ${M("b = 1.06")} means 6% growth per step. If ${M("0 < b < 1")}, y decays: ${M("b = 0.75")} means a 25% drop per step.</p>`
    },
    {
      id: "timing", title: "Timing and Desmos",
      short: "Test a number to check a rewrite. Desmos handles big powers instantly.",
      body: `<p>Not sure two expressions are equivalent? Pick ${M("x = 2")} and evaluate both. If they give different values, they are not equivalent. If they match, try one more number to be safe.</p>
<p>In Desmos, type the caret for an exponent: ${M("2^10")} gives 1024. For a fractional exponent, put the fraction in parentheses: ${M("27^(2/3)")}. Watch where the cursor is: everything you type while it sits in the exponent becomes part of the power, so press the right arrow to leave the exponent before typing more.</p>
<p>Learn the small powers by heart, along with the squares up to 15². Recognising them is faster than any calculator.</p>
<div class="ch-wrap"><table class="ch-data"><thead><tr><th scope="col">n</th><th scope="col">1</th><th scope="col">2</th><th scope="col">3</th><th scope="col">4</th><th scope="col">5</th><th scope="col">6</th><th scope="col">10</th></tr></thead><tbody>
<tr><td>2ⁿ</td><td>2</td><td>4</td><td>8</td><td>16</td><td>32</td><td>64</td><td>1024</td></tr>
<tr><td>3ⁿ</td><td>3</td><td>9</td><td>27</td><td>81</td><td>243</td><td>729</td><td></td></tr>
<tr><td>5ⁿ</td><td>5</td><td>25</td><td>125</td><td>625</td><td></td><td></td><td></td></tr></tbody></table></div>`
    }
  ],
  check: [
    { lvl: "Easy", stem: `Which expression is equivalent to ${M("x⁶ · x²")}?`, choices: [`${M("x⁸")}`, `${M("x¹²")}`, `${M("2x⁸")}`, `${M("x⁴")}`], answer: 0,
      why: ["Same base: add the exponents, 6 + 2 = 8.", "This multiplies the exponents, which is the rule for a power of a power.", "Nothing doubles the coefficient; it is still 1.", "This subtracts the exponents, which is the rule for dividing."] },
    { lvl: "Easy", stem: `What is the value of ${M("5⁻² × 5⁴")}?`, num: 25,
      exp: "Add the exponents: −2 + 4 = 2, and 5² = 25." },
    { lvl: "Easy", stem: `What is the value of ${M("−3⁴ ÷ 9")}?`, num: -9,
      exp: "The exponent touches only the 3: 3⁴ = 81, so −3⁴ = −81. Then −81 ÷ 9 = −9. Squaring in the minus sign would give +9." },
    { lvl: "Medium", stem: `Which expression is equivalent to ${M("(3x²)³")}?`, choices: [`${M("27x⁶")}`, `${M("9x⁶")}`, `${M("27x⁵")}`, `${M("3x⁶")}`], answer: 0,
      why: ["3³ = 27 and (x²)³ = x⁶.", "This squares the 3 instead of cubing it.", "This adds the exponents 2 + 3 instead of multiplying.", "The 3 inside the parentheses has to be cubed too."] },
    { lvl: "Medium", stem: `Which expression is equal to ${M("√48")}?`, choices: [`${M("4√3")}`, `${M("2√6")}`, `${M("6√2")}`, `${M("16√3")}`], answer: 0,
      why: ["48 = 16 · 3, and √16 = 4.", "2√6 = √24.", "6√2 = √72.", "This pulls out 16 without taking its square root."] },
    { lvl: "Medium", stem: `What is the value of ${M("81^(3/4)")}?`, choices: [`${M("27")}`, `${M("60.75")}`, `${M("729")}`, `${M("3")}`], answer: 0,
      why: ["The fourth root of 81 is 3, and 3³ = 27.", "This multiplies 81 by 3/4.", "This cubes 9, taking the square root instead of the fourth root.", "This stops after the fourth root and forgets the power 3."] },
    { lvl: "Medium", stem: "Which expression is equivalent to (2x⁴y)³ ÷ (4x⁵y²), where x and y are nonzero?", choices: ["(3/2)x⁷y", "2x⁷y", "2x⁷y⁵", "8x⁷y"], answer: 1,
      why: ["This multiplies 2 × 3 = 6 instead of cubing the 2 (which gives 8), and 6 ÷ 4 = 3/2.", "(2x⁴y)³ = 8x¹²y³. Then 8 ÷ 4 = 2, x¹² ÷ x⁵ = x⁷ and y³ ÷ y² = y.", "Dividing subtracts exponents: y³ ÷ y² = y¹, not y⁵.", "That forgets to divide the 8 by 4."] },
    { lvl: "Medium", stem: `The value of a machine, in dollars, is modeled by ${M("V = 2,500(0.92)ᵗ")}, where t is the number of years since it was bought. Which statement is true?`, choices: ["The value drops by 8% each year.", "The value drops by 92% each year.", "The value drops by $8 each year.", "The machine was bought for $2,300."], answer: 0,
      why: ["Each year the value is multiplied by 0.92, which keeps 92% and loses 8%.", "0.92 is the part that is kept each year, not the part lost.", "Exponential models change by a percent each year, not by a fixed number of dollars.", "At t = 0, (0.92)⁰ = 1, so the starting value is $2,500. $2,300 is the value after one year."] },
    { lvl: "Hard", stem: `If ${M("2ˣ = 32")}, what is the value of ${M("2ˣ⁻¹")}?`, num: 16,
      exp: "2ˣ⁻¹ = 2ˣ / 2 = 32 / 2 = 16. (Or: 2⁵ = 32, so x = 5 and 2⁴ = 16.)" },
    { lvl: "Hard", stem: `If ${M("9ˣ = 27ˣ⁻¹")}, what is the value of ${M("x")}?`, num: 3,
      exp: "Write both as powers of 3: 3²ˣ = 3³ˣ⁻³. Set the exponents equal: 2x = 3x − 3, so x = 3. Check: 9³ = 729 and 27² = 729." },
    { lvl: "Hard", stem: "If 8ˣ · 2³ = 4ˣ⁺⁵, what is the value of x?", num: 7, exp: "Write every base as a power of 2: 8ˣ = 2³ˣ and 4ˣ⁺⁵ = 2²ˣ⁺¹⁰. The left side is 2³ˣ⁺³. Match exponents: 3x + 3 = 2x + 10, so x = 7." },
    { lvl: "Hard", stem: `If ${M("a^(2/3) = 25")} and ${M("a > 0")}, what is the value of ${M("a")}?`, num: 125,
      exp: "Raise both sides to the reciprocal power 3/2: a = 25^(3/2) = (√25)³ = 5³ = 125. Check: 125^(2/3) = (∛125)² = 5² = 25 ✓" }
  ],
  takeaway: "Multiply: add exponents. Divide: subtract. Power of a power: multiply. Zero gives 1 and negative means reciprocal. Simplify roots by pulling out perfect squares."
};
