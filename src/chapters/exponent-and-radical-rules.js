// Chapter: Exponent and radical rules (Math, Unit 2: Advanced Math, chapter 2). Drawn by assets/chapter.js.
// All wording and examples are original to this site.
const M = (s) => `<span class="ls-math">${s}</span>`;

const RULES = `<div class="ch-wrap"><table class="ch-data"><thead><tr><th scope="col">Rule</th><th scope="col">Pattern</th><th scope="col">Example</th></tr></thead>
<tbody><tr><th scope="row">Multiply, same base</th><td>${M("xᵃ · xᵇ = xᵃ⁺ᵇ")}</td><td>${M("x³ · x⁴ = x⁷")}</td></tr>
<tr><th scope="row">Divide, same base</th><td>${M("xᵃ / xᵇ = xᵃ⁻ᵇ")}</td><td>${M("x⁹ / x⁵ = x⁴")}</td></tr>
<tr><th scope="row">Power of a power</th><td>${M("(xᵃ)ᵇ = xᵃᵇ")}</td><td>${M("(x²)⁵ = x¹⁰")}</td></tr>
<tr><th scope="row">Power of a product</th><td>${M("(xy)ᵃ = xᵃyᵃ")}</td><td>${M("(3x)² = 9x²")}</td></tr>
<tr><th scope="row">Zero exponent</th><td>${M("x⁰ = 1")}</td><td>${M("17⁰ = 1")}</td></tr>
<tr><th scope="row">Negative exponent</th><td>${M("x⁻ᵃ = 1 / xᵃ")}</td><td>${M("2⁻³ = 1/8")}</td></tr></tbody></table></div>`;

module.exports = {
  h1: "Exponent and radical rules",
  unit: "Math · Unit 2: Advanced Math · Chapter 2",
  minutes: 22,
  lesson: "equivalent-expressions",
  next: ["factoring", "Factoring patterns"],
  intro: "This chapter builds on Exponent basics with the forms the SAT likes in harder questions: fractional exponents, radicals with variables, adding and multiplying radicals, and equations where the unknown is in the exponent. Each rule comes with the reason it works, so you can rebuild it under pressure instead of guessing.",
  inShort: [
    "A fractional exponent is a root: x^(m/n) means the nth root of x to the mth power.",
    "Every radical can be rewritten as an exponent, so all the exponent rules apply to roots too.",
    "Simplify a radical by pulling out perfect squares. Only like radicals can be added.",
    "If two powers of the same base are equal, their exponents are equal. Rewrite both sides with a common base first."
  ],
  keys: [
    { big: "x^(m/n) = ⁿ√xᵐ", t: "Fraction exponent", d: "The bottom is the root, the top is the power." },
    { big: "√x = x^(1/2)", t: "Roots as powers", d: "Then add, subtract and multiply exponents as usual." },
    { big: "2ᵃ = 2ᵇ → a = b", t: "Same base", d: "Rewrite 4, 8, 16 and 32 as powers of 2." }
  ],
  sections: [
    {
      id: "why", title: "The six rules, and where they come from",
      short: "An exponent counts repeated multiplication. Every rule follows from counting factors.",
      body: `<p><b>Start with the base.</b> An exponent counts how many times its base is multiplied: 5³ = 5 · 5 · 5 = 125, not 5 · 3. A number with no exponent has an invisible 1 (7 = 7¹), and any nonzero number to the 0 power is 1.</p>
<p class="ch-warn"><b>Is the minus sign part of the base?</b> −4² means −(4 · 4) = −16. (−4)² means (−4)(−4) = +16. Only parentheses put the minus sign inside the base.</p>
${RULES}<p>Each rule is just counting. ${M("x³ · x⁴")} is three x's times four x's, which is seven x's. Dividing cancels matching x's, so you subtract. ${M("(x²)⁵")} is five groups of two x's, ten in all.</p>
<p>The zero and negative rules keep the pattern going. Each step down in the exponent divides by x: ${M("x² → x¹ → x⁰ → x⁻¹")} means ${M("x² → x → 1 → 1/x")}. So ${M("x⁰ = 1")} and a negative exponent means a reciprocal, not a negative number.</p>
<p>All the rules need the <b>same base</b>. ${M("2³ · 5²")} can't be combined into one power; it's just ${M("8 × 25 = 200")}.</p>
<p><b>A memory hook.</b> With the same base: <i>multiply</i> the powers → <i>add</i> the exponents; <i>divide</i> → <i>subtract</i>; a <i>power of a power</i> → <i>multiply</i>. If you forget which is which, rebuild it from a tiny case: ${M("x² · x³ = (x · x)(x · x · x) = x⁵")}, so multiplying must add.</p>
<p><b>A negative exponent is a reciprocal.</b> It tells you to flip, never to make the answer negative: ${M("5⁻² = 1/25")} (not −25), ${M("1/4⁻³ = 4³ = 64")}, and ${M("(2/5)⁻² = (5/2)² = 25/4")}. Only the factor that carries the negative exponent changes sides: in ${M("7y⁻³/z")}, the 7 and the z stay where they are and ${M("y³")} joins z in the denominator, giving ${M("7/(y³z)")}.</p>`,
      labs: [ { type: "explore", title: "Is the minus inside the base?",
        intro: "Compare (−b)ⁿ with −bⁿ. They agree only when n is odd.",
        params: [ { k: "b", label: "b", min: 1, max: 6, v: 3 }, { k: "n", label: "n", min: 1, max: 6, v: 2 } ],
        presets: [ ["3 and 2", { b: 3, n: 2 }], ["2 and 4", { b: 2, n: 4 }], ["2 and 3", { b: 2, n: 3 }] ],
        calc: "const w=Math.pow(-b,n), wo=-Math.pow(b,n); return {w,wo,ex:Array(n).fill('('+'−'+b+')').join(' × ')};",
        read: [ ["k1", "(−${b})<sup>${n}</sup> = ${fmt(w)}"], ["k3", "−${b}<sup>${n}</sup> = ${fmt(wo)}"] ],
        note: "(−${b})<sup>${n}</sup> = ${ex}. −${b}<sup>${n}</sup> = −(${Array(n).fill(b).join(' × ')}). ${n%2?'n is odd, so both are negative and they match.':'n is even, so the minus signs pair up inside the parentheses: the results differ.'}" },
        { type: "explore", title: "Rule sandbox",
        intro: "Pick an operation and two exponents. The picture shows the x factors that are left at the end: above the bar for a positive exponent, below it for a negative one.",
        params: [ { k: "a", label: "Exponent a", min: -4, max: 6, v: 5 }, { k: "bb", label: "Exponent b", min: -4, max: 6, v: -3 } ],
        presets: [ ["Multiply xᵃ · xᵇ", { op: 0 }], ["Divide xᵃ ÷ xᵇ", { op: 1 }], ["Power (xᵃ)ᵇ", { op: 2 }] ], init: { op: 0 },
        calc: "const r=op===0?a+bb:op===1?a-bb:a*bb; const A1=fmt(a), B1=fmt(bb); const lhs=op===0?'x<sup>'+A1+'</sup> · x<sup>'+B1+'</sup>':op===1?'x<sup>'+A1+'</sup> ÷ x<sup>'+B1+'</sup>':'(x<sup>'+A1+'</sup>)<sup>'+B1+'</sup>'; const how=op===0?A1+' + '+(bb<0?'('+B1+')':B1):op===1?A1+' − '+(bb<0?'('+B1+')':B1):A1+' × '+(bb<0?'('+B1+')':B1); let g=''; const top=Math.max(r,0), bot=Math.max(-r,0), row=(n,y,c)=>{ const m=n>22?16:n; for(let i=0;i<m;i++) g+=T(20+i*12,y,'x',c,'middle'); if(n>22) g+=T(20+m*12,y,'… ('+n+' in all)','k0','start'); }; row(top,30,'k1'); g+=L(10,42,310,42,'ch-aux'); row(bot,64,'k3'); if(!top) g+=T(20,30,'1','k0','middle'); if(!bot) g+=T(20,64,'1','k0','middle'); const why=op===0?'Multiplying puts both groups of factors together, so the counts add.':op===1?'Dividing cancels matching x factors above and below the bar, so the counts subtract.':'(x<sup>a</sup>)<sup>b</sup> is b copies of x<sup>a</sup> multiplied together, so the counts multiply.'; const left=r<0?'The result is negative, so the leftover factors sit below the bar: x<sup>'+fmt(r)+'</sup> = 1/x<sup>'+(-r)+'</sup>.':r===0?'Nothing is left over: x<sup>0</sup> = 1.':r+(r===1?' factor of x is':' factors of x are')+' left on top.'; return {r,lhs,how,g,why,left};",
        read: [ ["k0", "${lhs}"], ["k1", "= x<sup>${how}</sup> = x<sup>${fmt(r)}</sup>"] ],
        note: "${why} ${left}",
        svg: { w: 320, h: 76, alt: "Factors of x above and below a fraction bar", t: "${g}" } }
      ]
    },
    {
      id: "fractional", title: "Fractional exponents",
      short: "The bottom of the fraction picks the root and the top picks the power. Doing the root first is usually easier.",
      body: `<p>Why does ${M("x^(1/2)")} mean ${M("√x")}? Use the power rule: ${M("(x^(1/2))² = x^(1/2 · 2) = x¹ = x")}. A number that squares to x is the square root of x. In the same way, ${M("x^(1/3) = ∛x")}, and in general ${M("x^(m/n) = (ⁿ√x)ᵐ")}.</p>
<p>${M("625^(3/4)")}: the fourth root of 625 is 5, and ${M("5³ = 125")}. Taking the root first is easier than computing ${M("625³")}.</p>
<p>A negative exponent still means a reciprocal: ${M("27^(−2/3) = 1 / 27^(2/3) = 1/9")}. Deal with the three parts in any order: the minus sign flips, the denominator roots, the numerator powers.</p>
<p><b>Which number does which job?</b> In x<sup>p/q</sup>, the denominator q names the root and the numerator p names the power. Either order gives the same answer, but the root usually shrinks the number, so do it first: 32<sup>3/5</sup> = (⁵√32)³ = 2³ = 8. The other order starts with 32³ = 32,768.</p>`,
      labs: [ { type: "explore", title: "Exponent ↔ radical converter",
        intro: "Pick a base, a power p and a root q. Root first, then power.",
        params: [ { k: "b", label: "Base", min: 1, max: 700, v: 125 }, { k: "p", label: "Power p", min: -3, max: 4, v: 2 }, { k: "q", label: "Root q", min: 2, max: 5, v: 3 } ],
        presets: [ ["125^(2/3)", { b: 125, p: 2, q: 3 }], ["16^(3/4)", { b: 16, p: 3, q: 4 }], ["8^(−2/3)", { b: 8, p: -2, q: 3 }], ["36^(1/2)", { b: 36, p: 1, q: 2 }], ["32^(3/5)", { b: 32, p: 3, q: 5 }] ],
        calc: "const ord=q===2?'square':q===3?'cube':q+'th'; const rt=Math.pow(b,1/q), rr=Math.round(rt), clean=Math.abs(rr-rt)<1e-9, v=Math.pow(b,p/q); return {rt,rr,clean,v,ord};",
        read: [ ["k0", "${b}<sup>${fmt(p)}/${q}</sup> = (<sup>${q}</sup>√${b})<sup>${fmt(p)}</sup>"], ["k1", "= ${clean?(p<0?'1/'+Math.pow(rr,-p):Math.pow(rr,p)):fmt(v,4)}"] ],
        note: "${clean?'The '+ord+' root of '+b+' is '+rr+'. Then '+rr+'<sup>'+fmt(p)+'</sup>'+(p<0?' = 1/'+rr+'<sup>'+(-p)+'</sup> (a negative power flips it)':'')+' = '+(p<0?'1/'+Math.pow(rr,-p):Math.pow(rr,p))+'.':'The '+ord+' root of '+b+' is not a whole number (about '+fmt(rt,3)+'), so the SAT would leave this as a radical or use Desmos.'}" } ]
    },
    {
      id: "combine", title: "Combining rules with variables",
      short: "Handle the numbers and each variable separately, applying the same rules to each.",
      body: `<p>In ${M("(2x³y⁻²)³ / (4x⁵y⁻⁴)")}, work in pieces:</p>
<ul><li>Numbers: ${M("2³ / 4 = 8 / 4 = 2")}.</li><li>x: ${M("x⁹ / x⁵ = x⁴")}.</li><li>y: ${M("y⁻⁶ / y⁻⁴ = y⁻²")}.</li></ul>
<p>So the result is ${M("2x⁴y⁻²")}, or ${M("2x⁴ / y²")}. Note that the power outside the parentheses reaches the coefficient too: ${M("(2x³)³")} is ${M("8x⁹")}, not ${M("2x⁹")}.</p>`,
      lab: { type: "steps", title: "Rewrite and solve",
        intro: "Step through each one.",
        sets: [
          { name: "Roots as powers", steps: [
            ["(x^(2/3))^(3/4) · √x", "Start: one power of a power and one root."],
            ["x^(1/2) · x^(1/2)", "Power of a power: (2/3)(3/4) = 1/2. The root becomes an exponent: √x = x^(1/2)."],
            ["x", "Add the exponents: 1/2 + 1/2 = 1."]] },
          { name: "Evaluate", steps: [
            ["8^(2/3)", "Bottom of the fraction: cube root. Top: square."],
            ["(∛8)²", "Root first."],
            ["2² = 4", "Much easier than 8² = 64 and then a cube root."]] },
          { name: "Same base", steps: [
            ["9ˣ = 27ˣ⁻¹", "Both 9 and 27 are powers of 3."],
            ["3²ˣ = 3³⁽ˣ⁻¹⁾", "9 = 3² and 27 = 3³."],
            ["2x = 3x − 3", "Same base, so the exponents are equal."],
            ["x = 3", "Check: 9³ = 729 and 27² = 729 ✓"]] }
        ] },
      trap: { title: "Trap: multiplying bases", html: `<p>${M("2³ · 4²")} is not ${M("8⁵")}. The rules only combine powers of the <b>same</b> base. Rewrite first: ${M("2³ · 2⁴ = 2⁷")}.</p>` }
    },
    {
      id: "radicals", title: "Working with radicals",
      short: "Pull out perfect squares. Add only like radicals. Multiply under one root sign.",
      body: `<p><b>Simplifying.</b> Look for the largest perfect-square factor: ${M("√48 = √(16 · 3) = 4√3")}. With variables, pull out even powers: ${M("√(50x³) = √(25x² · 2x) = 5x√(2x)")} for ${M("x ≥ 0")}.</p>
<p><b>Adding.</b> Radicals add like like terms, only when the part under the root matches: ${M("3√5 + 4√5 = 7√5")}. ${M("√9 + √16")} is ${M("3 + 4 = 7")}, not ${M("√25 = 5")}. Simplify first, and unlike-looking radicals sometimes become like: ${M("√12 + √27 = 2√3 + 3√3 = 5√3")}.</p>
<p><b>Multiplying.</b> Roots multiply under one sign: ${M("√6 · √15 = √90 = 3√10")}.</p>
<p><b>Rationalizing.</b> To clear a root from a denominator, multiply top and bottom by it: ${M("10/√5 = 10√5/5 = 2√5")}.</p>
<ul><li><b>Go for the largest square.</b> √108 = √(36 · 3) = 6√3. Starting with 9 instead leaves 3√12, and 12 still hides a 4, so you would have to simplify a second time.</li>
<li><b>Simplify, then combine what matches.</b> ∛250 − ∛16 + ∛81 = 5∛2 − 2∛2 + 3∛3 = 3∛2 + 3∛3. The ∛2 terms combine; the ∛3 term stays separate.</li>
<li><b>Coefficients and radicands are handled separately.</b> 3√2 · 4√11 = 12√22, and 15√42 ÷ 5√6 = 3√7.</li>
<li><b>Any index works the same way.</b> Roots with the same index multiply and divide under one sign: ⁵√8 · ⁵√4 = ⁵√32 = 2, and ∛54 ÷ ∛2 = ∛27 = 3.</li>
<li><b>Rationalize.</b> 6/√12 = 6√12/12 = √12/2 = √3.</li>
<li><b>Different roots?</b> Switch to exponents: √x · ⁴√x = x<sup>1/2</sup> · x<sup>1/4</sup> = x<sup>3/4</sup>.</li></ul>`,
      labs: [ { type: "explore", title: "Biggest perfect square",
        intro: "Pick a number under the square root. The tool finds the largest perfect square factor.",
        params: [ { k: "n", label: "Number under √", min: 2, max: 450, v: 108 } ],
        presets: [ ["√108", { n: 108 }], ["√45", { n: 45 }], ["√162", { n: 162 }], ["√250", { n: 250 }], ["√128", { n: 128 }] ],
        calc: "let s=1; for(let k=2;k*k<=n;k++) if(n%(k*k)===0) s=k; const rest=n/(s*s); let sm=0; for(let k=2;k<s;k++) if(n%(k*k)===0){ sm=k; break; } return {s,rest,sm};",
        read: [ ["k1", "${s===1?'√'+n+' is already simplest':rest===1?'√'+n+' = '+s:'√'+n+' = √('+(s*s)+' · '+rest+') = '+s+'√'+rest}"] ],
        note: "${s===1?'No perfect square (other than 1) divides '+n+'.':sm&&sm<s?'A smaller square, '+(sm*sm)+', also divides '+n+', but it gives '+sm+'√'+(n/(sm*sm))+', which still simplifies. Use '+(s*s)+'.':'The largest square factor is '+(s*s)+' = '+s+'².'}" } ]
    },
    {
      id: "equations", title: "Equations with exponents",
      short: "Rewrite both sides as powers of one base, then set the exponents equal.",
      body: `<p>For ${M("4ˣ⁺¹ = 8ˣ")}: ${M("4 = 2²")} and ${M("8 = 2³")}, so ${M("2²ˣ⁺² = 2³ˣ")}, which gives ${M("2x + 2 = 3x")} and ${M("x = 2")}. Know the common families: powers of 2 (2, 4, 8, 16, 32, 64), of 3 (3, 9, 27, 81, 243) and of 5 (5, 25, 125, 625).</p>
<p>For equations with a fractional exponent, undo it with the reciprocal power: if ${M("x^(3/2) = 27")}, raise both sides to the ${M("2/3")}: ${M("x = 27^(2/3) = 9")}.</p>
<p><b>When the top of the fraction is even.</b> (x + 4)<sup>2/3</sup> = 16 means (∛(x + 4))² = 16, so ∛(x + 4) is 4 or −4. Cubing gives x + 4 = 64 or x + 4 = −64, so x = 60 or x = −68. Jumping straight to the 3/2 power finds only the positive case, so think in two moves: undo the square, then undo the root.</p>
<p><b>Solving for x in terms of another letter.</b> The same move works with letters. If x<sup>−1/3</sup> = y, raise both sides to −3, the reciprocal of −1/3: x = y<sup>−3</sup> = 1/y³.</p>
<p class="ch-warn"><b>Before you choose an answer, ask two questions.</b> Did I undo an even power? Then a negative value may work too, unless the question limits x. Did I square both sides of an equation with a root? Then test each answer in the original, because squaring can add a value that doesn't fit (an extraneous solution).</p>`,
      worked: { title: "Worked example: match the exponents",
        stem: `For ${M("x > 0")}, ${M("(x³)ᵏ · x^(1/2) = √(x¹⁹)")}. What is the value of k?`,
        steps: [
          ["Write everything as a power of x.", `Left: ${M("x^(3k + 1/2)")}. Right: ${M("x^(19/2)")}.`],
          ["Set the exponents equal.", `${M("3k + 1/2 = 19/2")}.`],
          ["Solve.", `${M("3k = 9")}, so k = 3.`]] },
      labs: [ { type: "explore", title: "Solve it, then see it",
        intro: "Pick an equation. The graph shows the left side and the right side; real solutions are where they cross.",
        presets: [ ["(x + 4)^(2/3) = 16", { e: 0 }], ["√(3x + 10) = x + 2", { e: 1 }], ["2^x = 4^(x − 1)", { e: 2 }] ], init: { e: 0 },
        calc: "const S=[['The power 2/3 means cube root, then square. So ∛(x + 4) = 4 or −4, and cubing gives x + 4 = 64 or −64. Both check: x = 60 or x = −68, and the curve meets y = 16 twice.','x = 60 or x = −68'],['Square both sides: 3x + 10 = x² + 4x + 4, so x² + x − 6 = 0 and x = 2 or x = −3. Check x = −3: √1 = 1, but −3 + 2 = −1. Extraneous, and the graphs do not meet there. Only x = 2 works.','x = 2 only'],['Write 4 as 2²: 4<sup>x − 1</sup> = 2<sup>2x − 2</sup>. Same base, so x = 2x − 2 and x = 2. Both sides equal 4 there.','x = 2']][e]; return {st:S[0],ans:S[1],xr:[[-80,72],[-5,6],[-2,4]][e],yr:[[-2,24],[-4,7],[-1,10]][e]};",
        read: [ ["k1", "${ans}"] ],
        note: "${st}",
        graph: { x: "xr", y: "yr", fns: [ { f: "e===0?Math.pow(Math.cbrt(x+4),2):e===1?(x>=-10/3?Math.sqrt(3*x+10):NaN):Math.pow(2,x)", c: 0 }, { f: "e===0?16:e===1?x+2:Math.pow(4,x-1)", c: 1 } ], pts: "e===0?[[60,16,'60'],[-68,16,'−68']]:e===1?[[2,4,'(2, 4)']]:[[2,4,'(2, 4)']]" } } ]
    },
    {
      id: "sat", title: "How the SAT makes it harder",
      short: "Equivalent forms in the choices, mixed bases, and roots written as exponents.",
      body: `<ul><li><b>Equivalent forms.</b> The right answer may be ${M("x^(5/2)")} while your work gives ${M("x²√x")}. They're the same. Converting everything to exponents makes matching easy.</li>
<li><b>Mixed bases.</b> ${M("8ˣ · 4")} or ${M("27 / 9ˣ")}: rewrite every number as a power of the same small base before using any rule.</li>
<li><b>Negative and fractional together.</b> ${M("16^(−3/4)")}: root (2), power (8), reciprocal (1/8).</li>
<li><b>\"Which is equivalent for x > 0\".</b> The condition is there because roots of negative numbers misbehave; it just tells you to use the rules freely.</li></ul>`
    },
    {
      id: "timing", title: "Timing and Desmos",
      short: "Rewrite as one base, then apply rules. Desmos checks equivalence by graphing.",
      body: `<p>Most exponent questions are fast once everything is written with one base. If you're stuck between two choices, Desmos can decide: graph the original and the choice, and the right one lies exactly on top.</p>
<p>For equations like ${M("9ˣ = 27ˣ⁻¹")}, Desmos can solve them directly: graph ${M("y = 9^x")} and ${M("y = 27^(x − 1)")} and click where they cross. Type fractional exponents with parentheses, such as ${M("x^(3/2)")}, or Desmos will read them differently.</p>
<div class="ch-wrap"><table class="ch-data"><thead><tr><th scope="col">Question type</th><th scope="col">In Desmos</th></tr></thead><tbody>
<tr><th scope="row">Solve an equation</th><td>graph each side as its own y = equation and click where they meet; a fake root from squaring has no meeting point, so the graph filters it out</td></tr>
<tr><th scope="row">Equivalent expressions</th><td>graph the original and a choice; a matching choice traces the very same curve wherever x &gt; 0</td></tr>
<tr><th scope="row">Unknown written as k or t</th><td>Desmos turns any letter other than x and y into a slider, so rename the unknown x before graphing</td></tr>
</tbody></table></div>
<p><b>When to skip Desmos.</b> If both sides are already powers of 2, 3 or 5, the common-base method takes a few seconds, which is faster than typing and zooming. Keep the calculator for messy equations and for telling two look-alike choices apart.</p>`
    }
  ],
  check: [
    { lvl: "Easy", stem: `What is the value of ${M("32^(2/5)")}?`, choices: ["4", "12.8", "2", "1,024"], answer: 0,
      why: ["The fifth root of 32 is 2, and 2² = 4.", "This multiplies 32 by 2/5 instead of using the exponent as a root and a power.", "2 is the fifth root of 32; it still needs squaring.", "This squares 32 but never takes the fifth root."] },
    { lvl: "Easy", stem: `Which expression is equivalent to ${M("∛(x²)")}, for ${M("x > 0")}?`, choices: [`${M("x^(2/3)")}`, `${M("x^(3/2)")}`, `${M("x⁶")}`, `${M("x^(−1/3)")}`], answer: 0,
      why: ["The root (3) goes in the denominator and the power (2) in the numerator.", "This puts the root on top.", "This multiplies 2 and 3 instead of dividing.", "A negative exponent means a reciprocal, not a root; ∛(x²) has the positive exponent 2/3."] },
    { lvl: "Medium", stem: `Which expression is equivalent to ${M("(3x²y⁻³)² / (3x³y⁻⁵)")}, for nonzero x and y?`, choices: [`${M("3x / y")}`, `${M("3xy")}`, `${M("x / y")}`, `${M("3x / y¹¹")}`], answer: 0,
      why: ["9/3 = 3, x⁴/x³ = x, and y⁻⁶/y⁻⁵ = y⁻¹ = 1/y.", "−6 − (−5) is −1, not +1.", "The 3 inside must be squared too: 3² = 9, and 9/3 = 3.", "This subtracts 5 instead of −5: −6 − 5."] },
    { lvl: "Medium", stem: `If ${M("8ˣ⁺¹ = 16ˣ")}, what is the value of ${M("x")}?`, num: 3,
      exp: "8 = 2³ and 16 = 2⁴, so 2³ˣ⁺³ = 2⁴ˣ. Then 3x + 3 = 4x and x = 3. Check: 8⁴ = 4,096 = 16³ ✓." },
    { lvl: "Medium", stem: `For ${M("x ≥ 0")}, which expression is equivalent to ${M("√(72x³)")}?`, choices: [`${M("6x√(2x)")}`, `${M("36x√(2x)")}`, `${M("6x√(2x³)")}`, `${M("2x√(6x)")}`], answer: 0,
      why: ["72x³ = 36x² · 2x, and √(36x²) = 6x.", "This takes 36 out without its square root.", "This takes x out but leaves x³ inside: that is 6x²√(2x).", "2x√(6x) = √(24x³)."] },
    { lvl: "Medium", stem: `Which expression is equivalent to ${M("√18 + √50")}?`, choices: [`${M("8√2")}`, `${M("√68")}`, `${M("15√2")}`, `${M("8√4")}`], answer: 0,
      why: ["√18 = 3√2 and √50 = 5√2, so the sum is 8√2.", "Radicals don't add by adding what's under the root.", "This multiplies 3 and 5 instead of adding.", "This adds the radicands, 2 + 2, as well as the coefficients."] },
    { lvl: "Medium", stem: `What is the value of ${M("(−2)³ − 2⁻² · 4 + 5⁰")}?`, choices: ["−8", "8", "9", "−9"], answer: 0,
      why: ["(−2)³ = −8, 2⁻² · 4 = (1/4) · 4 = 1, and 5⁰ = 1, so −8 − 1 + 1 = −8.", "This drops the minus sign: an odd power of a negative number stays negative, so (−2)³ is −8, not 8.", "This reads 2⁻² as −4, giving −8 − (−16) + 1 = 9. A negative exponent flips; it doesn't make the number negative.", "This takes 5⁰ as 0, giving −8 − 1 + 0. Any nonzero number to the 0 power is 1."] },
    { lvl: "Medium", stem: `For positive numbers ${M("a")} and ${M("b")}, ${M("a^(2/5) = b")}. Which expression is equal to ${M("a")}?`, choices: [`${M("b^(5/2)")}`, `${M("b^(2/5)")}`, `${M("b^(−2/5)")}`, `${M("5b / 2")}`], answer: 0,
      why: ["Raise both sides to 5/2, the reciprocal of 2/5: (a^(2/5))^(5/2) = a¹ = a, so a = b^(5/2).", "This applies the same power again instead of its reciprocal.", "This changes the sign of the exponent; undoing a power needs the reciprocal 5/2, not the negative.", "This divides by the exponent as if it were a coefficient."] },
    { lvl: "Hard", stem: `For ${M("x > 0")}, ${M("4x^(−3/2) = 1/2")}. What is the value of ${M("x")}?`, num: 4,
      exp: "Divide by 4: x^(−3/2) = 1/8. Take reciprocals: x^(3/2) = 8. Raise both sides to the 2/3 power: x = 8^(2/3) = (∛8)² = 2² = 4. Check: 4^(3/2) = 8, and 4 · (1/8) = 1/2 ✓." },
    { lvl: "Hard", stem: `If ${M("2ˣ · 8ˣ⁻¹ = 4ˣ⁺³")}, what is the value of ${M("x")}?`, num: 4.5,
      exp: "Rewrite with base 2: 2ˣ · 2³⁽ˣ⁻¹⁾ = 2²⁽ˣ⁺³⁾, so 2^(4x − 3) = 2^(2x + 6). Then 4x − 3 = 2x + 6, 2x = 9 and x = 4.5." },
    { lvl: "Hard", stem: "What is the solution set of √(2x + 9) = x + 3?", choices: ["{0, −4}", "{−4}", "{0}", "{4}"], answer: 2,
      why: ["Squaring gives x² + 4x = 0, so x = 0 or −4, but x = −4 fails the original: √1 = 1, while −4 + 3 = −1.", "−4 is the extraneous solution.", "Square: 2x + 9 = x² + 6x + 9, so x(x + 4) = 0. Only x = 0 checks: √9 = 3 = 0 + 3.", "Sign slip: the roots of x² + 4x = 0 are 0 and −4."] }
  ],
  takeaway: "Every exponent rule comes from counting factors, and they only combine powers of the same base. Read x^(m/n) as root n, power m, rewrite radicals as exponents, add only like radicals, and when the unknown is in the exponent, rewrite both sides with a common base and set the exponents equal."
};
