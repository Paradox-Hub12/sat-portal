// Chapter: Polynomials and multiplying binomials (Math, Unit 2: Advanced Math, chapter 1). Drawn by assets/chapter.js.
// All wording and examples are original to this site.
const M = (s) => `<span class="ls-math">${s}</span>`;

module.exports = {
  h1: "Polynomials and multiplying binomials",
  unit: "Math · Unit 2: Advanced Math · Chapter 1",
  minutes: 22,
  lesson: "equivalent-expressions",
  next: ["exponent-and-radical-rules", "Exponent and radical rules"],
  intro: "Adding, subtracting and multiplying polynomials is the groundwork for every quadratic and \"equivalent expression\" question on the SAT. This chapter starts with the vocabulary, explains why each move works, and then makes those moves automatic, including the shortcut of finding one coefficient without expanding everything.",
  inShort: [
    "A polynomial is a sum of terms like 4x² − 3x + 2. Its degree is the highest power of x.",
    "Add or subtract polynomials by combining like terms. Subtracting a polynomial flips the sign of every one of its terms.",
    "To multiply, every term in the first factor multiplies every term in the second.",
    "Learn the special products: (a + b)², (a − b)² and (a + b)(a − b).",
    "If two polynomials are equal for all x, their matching coefficients are equal."
  ],
  keys: [
    { big: "−(a − b + c)", t: "Subtracting", d: "Flips every sign: −a + b − c." },
    { big: "every × every", t: "Multiplying", d: "2 terms × 3 terms makes 6 products before combining." },
    { big: "a² − b²", t: "Special product", d: "(a + b)(a − b): the middle terms cancel." }
  ],
  sections: [
    {
      id: "why", title: "The words you need",
      short: "Terms, coefficients, constants, degree and like terms.",
      body: `<p>A <b>term</b> is a number, a variable, or a product of them, like ${M("7x²")}, ${M("−3x")} or ${M("5")}. The number in front is the <b>coefficient</b> (7 and −3 here), and a term with no variable is the <b>constant</b>. A <b>polynomial</b> is a sum of terms with whole-number powers. Written from the highest power down, ${M("7x² − 3x + 5")} is in <b>standard form</b>, and its <b>degree</b> is 2.</p>
<p><b>Like terms</b> have exactly the same variable part: ${M("4x²")} and ${M("−x²")} are like terms, but ${M("4x²")} and ${M("4x")} are not. Only like terms can be combined, the same way 4 apples and 3 apples make 7 apples, but 4 apples and 3 oranges stay as they are.</p>
<p>Keep each term's sign attached to it. In ${M("7x² − 3x + 5")}, the middle term is ${M("−3x")}, not ${M("3x")}. Almost every polynomial mistake is a lost sign.</p>
<div class="ch-wrap"><table class="ch-data"><thead><tr><th scope="col">Name</th><th scope="col">Terms</th><th scope="col">Example</th><th scope="col">Degree</th></tr></thead><tbody>
<tr><th scope="row">Monomial</th><td>1</td><td>−9k</td><td>1</td></tr>
<tr><th scope="row">Binomial</th><td>2</td><td>4y² − 1</td><td>2</td></tr>
<tr><th scope="row">Trinomial</th><td>3</td><td>x² + 5x − 6</td><td>2</td></tr>
<tr><th scope="row">Polynomial</th><td>any number</td><td>2x⁴ − x³ + 8</td><td>4</td></tr>
</tbody></table></div>
<p><b>Degree with more than one variable.</b> A single term's degree is the sum of its exponents, so ${M("5x²y³")} has degree 5. A polynomial's degree is the largest degree among its terms.</p>
<p><b>Combining.</b> Add the coefficients and leave the variable part alone: ${M("2y + 5y + y = 8y")}, because a bare y means 1y. But ${M("3x²")} and ${M("3x")} stay apart even though their coefficients match: the powers are different.</p>`,
      labs: [ { type: "sort", title: "Group the like terms", intro: "Expression: 3x² + 5x − 8 − x² − 9x + 2. Decide which group each term belongs to.", bins: ["x² terms", "x terms", "Constants"],
        items: [
          ["3x²", 0, "Variable part x²."], ["+5x", 1, "Variable part x (power 1)."], ["−8", 2, "No variable: a constant."], ["−x²", 0, "Hidden coefficient −1, variable part x²."], ["−9x", 1, "Variable part x."], ["+2", 2, "A constant."]
        ], end: "Groups: 3x² − x² = 2x², 5x − 9x = −4x, −8 + 2 = −6. Standard form: 2x² − 4x − 6, degree 2." } ]
    },
    {
      id: "add", title: "Adding and subtracting",
      short: "Line up like terms. When you subtract, change the sign of every term in the second polynomial first.",
      body: `<p>To add, drop the parentheses and combine like terms: ${M("(4x² − 3x + 2) + (x² + 5x − 6) = 5x² + 2x − 4")}.</p>
<p>To subtract, distribute the minus first. Subtracting a polynomial means subtracting <i>every</i> term in it, so every sign inside flips: ${M("(4x² − 3x + 2) − (x² + 5x − 6) = 4x² − 3x + 2 − x² − 5x + 6 = 3x² − 8x + 8")}.</p>
<p>When a number multiplies a polynomial, it reaches every term too: ${M("3(2x² − x + 4) = 6x² − 3x + 12")}.</p>
<p><b>Two variables work the same way.</b> Like terms must match in every letter and every power: ${M("(3a²b + 4ab − 2b) − (a²b − 5ab) = 2a²b + 9ab − 2b")}. Here ${M("a²b")} and ${M("ab")} are different terms, so they never combine.</p>
<p class="ch-warn"><b>"Subtract A from B" means B − A.</b> "Subtract x³ + 2 from 4x³ − x" is (4x³ − x) − (x³ + 2) = 3x³ − x − 2. The thing after "from" goes first.</p>`,
      trap: { title: "Trap: only flipping the first sign", html: `<p><span class="ch-no">Wrong:</span> ${M("4x² − 3x + 2 − x² + 5x − 6")}.<br><span class="ch-yes">Right:</span> ${M("4x² − 3x + 2 − x² − 5x + 6")}. The minus reaches every term in the parentheses.</p>` },
      labs: [ { type: "explore", title: "Subtraction, one step at a time",
        intro: "Pick two polynomials and an operation. Subtracting flips every sign in the second one before you combine.",
        presets: [ ["(4x³ − x) and (x³ + 2)", { s: 0 }], ["(5x² − 3x + 8) and (2x² − 6x + 1)", { s: 1 }], ["(x² + 9x − 4) and (−3x² + 2x − 7)", { s: 2 }] ], init: { s: 0 },
        toggles: [ { k: "sub", label: "Subtract (A − B)", v: true } ],
        calc: "const VS=['x³','x²','x','']; const ps=a=>{ let s='', first=true; a.forEach((c,i)=>{ if(!c) return; const v=VS[4-a.length+i]; s+=first?tm(c,v):' '+sg(c,v); first=false; }); return s||'0'; }; const PR=[[[4,0,-1,0],[1,0,0,2]],[[0,5,-3,8],[0,2,-6,1]],[[0,1,9,-4],[0,-3,2,-7]]][s]; const A=PR[0], B=PR[1], Bs=B.map(c=>sub?-c:c), R=A.map((c,i)=>c+Bs[i]); return {a:ps(A),b:ps(B),bs:ps(Bs),r:ps(R)};",
        read: [ ["k0", "(${a}) ${sub?'−':'+'} (${b})"], ["k2", "step 1: ${a} ${bs.startsWith('−')?'− '+bs.slice(1):'+ '+bs}"], ["k1", "= ${r}"] ],
        note: "${sub?'Every term of the second group changed sign, not just the first one.':'Adding: the parentheses just drop away.'} Then combine the terms that have the same power." } ]
    },
    {
      id: "multiply", title: "Multiplying",
      short: "Multiply each term of one factor by each term of the other, then combine like terms.",
      body: `<p>Multiplying polynomials is the distributive property used again and again. When you multiply, the coefficients multiply and the exponents add: ${M("3x · 2x = 6x²")} and ${M("x · x² = x³")}.</p>
<p>For two binomials, there are four products. ${M("(3x − 2)(2x + 5)")}: ${M("3x · 2x")}, ${M("3x · 5")}, ${M("−2 · 2x")}, ${M("−2 · 5")}. Then combine the middle two. Some people remember this as FOIL (first, outer, inner, last), but the real rule is simply \"every term times every term\".</p>
<p>The same idea works for longer factors; just keep track of every pair. A 2-term factor times a 3-term factor makes 6 products. A grid with one factor along the top and the other down the side helps you not miss any.</p>
<p><b>Count before you combine.</b> The number of products is the number of terms in one factor times the number in the other: 2 × 2 = 4, 2 × 3 = 6. If your list is shorter than that, a product is missing.</p>
<p><b>A leading minus.</b> −(x² + 2)(x − 3): multiply the two brackets first (x³ − 3x² + 2x − 6), then flip every sign: −x³ + 3x² − 2x + 6.</p>`,
      lab: { type: "steps", title: "Multiply it out",
        intro: "Step through each product.",
        sets: [
          { name: "Two binomials", steps: [
            ["(3x − 2)(2x + 5)", "Four products: first, outer, inner, last."],
            ["6x² + 15x − 4x − 10", "3x · 2x, 3x · 5, −2 · 2x, −2 · 5."],
            ["6x² + 11x − 10", "Combine the x-terms: 15x − 4x."]] },
          { name: "A square", steps: [
            ["(x − 4)²", "This means (x − 4)(x − 4), not x² − 16."],
            ["x² − 4x − 4x + 16", "Four products."],
            ["x² − 8x + 16", "Pattern: (a − b)² = a² − 2ab + b²."]] },
          { name: "2 × 3 terms", steps: [
            ["(x + 2)(x² − 3x + 1)", "Six products: x times each of three terms, then 2 times each."],
            ["x³ − 3x² + x + 2x² − 6x + 2", "Keep every sign with its term."],
            ["x³ − x² − 5x + 2", "Combine: −3x² + 2x² = −x² and x − 6x = −5x."]] }
        ] },
      labs: [ { type: "explore", title: "Area box multiplier",
        intro: "Set (ax + b)(cx + d). Each cell of the grid holds one product; the two shaded cells are the x-terms that combine into the middle term.",
        params: [ { k: "a", label: "a", min: 1, max: 5, v: 2 }, { k: "b", label: "b", min: -9, max: 9, v: -3 }, { k: "c", label: "c", min: 1, max: 5, v: 1 }, { k: "d", label: "d", min: -9, max: 9, v: 4 } ],
        presets: [ ["(x + 2)(x + 5)", { a: 1, b: 2, c: 1, d: 5 }], ["(2x − 3)(x + 4)", { a: 2, b: -3, c: 1, d: 4 }], ["(3x − 1)(3x − 4)", { a: 3, b: -1, c: 3, d: -4 }] ],
        calc: "const VS=['x³','x²','x','']; const ps=a=>{ let s='', first=true; a.forEach((c,i)=>{ if(!c) return; const v=VS[4-a.length+i]; s+=first?tm(c,v):' '+sg(c,v); first=false; }); return s||'0'; }; const F=a*c, O=a*d, I=b*c, Lt=b*d; const lhs='('+ps([a,b])+')('+ps([c,d])+')'; return {F,O,I,Lt,lhs,res:ps([F,O+I,Lt]),fx:tm(F,'x²'),ox:O?tm(O,'x'):'0',ix:I?tm(I,'x'):'0',lt:fmt(Lt),hx:tm(a,'x'),hb:fmt(b),vx:tm(c,'x'),vd:fmt(d)};",
        read: [ ["k0", "${lhs}"], ["k2", "F ${fx}, O ${ox}, I ${ix}, L ${lt}"], ["k1", "= ${res}"] ],
        note: "Middle term: outer ${ox} + inner ${ix} = ${O+I?tm(O+I,'x'):'0'}. ${O+I===0?'They cancel, so there is no x term.':''}",
        svg: { w: 320, h: 220, alt: "Area box with four products", t: "${R(80,40,110,80,'ch-fillB')}${R(190,40,110,80,'ch-fillA')}${R(80,120,110,80,'ch-fillA')}${R(190,120,110,80,'ch-fillB')}${T(135,30,vx,'k0','middle')}${T(245,30,(d<0?'':'+')+vd,'k0','middle')}${T(72,84,hx,'k0','end')}${T(72,164,(b<0?'':'+')+hb,'k0','end')}${T(135,85,fx,'k0','middle')}${T(245,85,ox,'k1','middle')}${T(135,165,ix,'k1','middle')}${T(245,165,lt,'k0','middle')}${T(135,110,'F','k2','middle')}${T(245,110,'O','k2','middle')}${T(135,190,'I','k2','middle')}${T(245,190,'L','k2','middle')}" } } ]
    },
    {
      id: "special", title: "Special products and matching",
      short: "Recognize the three patterns, and match coefficients when two expressions are equal for every x.",
      body: `<p>Three products appear so often that it pays to know them on sight:</p>
<ul><li>${M("(a + b)² = a² + 2ab + b²")}</li><li>${M("(a − b)² = a² − 2ab + b²")}</li><li>${M("(a + b)(a − b) = a² − b²")}</li></ul>
<p>The middle term ${M("2ab")} is the one people forget. ${M("(x + 9)²")} is ${M("x² + 18x + 81")}, not ${M("x² + 81")}. In the third pattern, the middle terms cancel: ${M("(2x + 7)(2x − 7) = 4x² − 49")}.</p>
<p>To divide a polynomial by a single term, divide <b>each</b> term: ${M("(6x³ − 9x² + 12x) / (3x) = 2x² − 3x + 4")}.</p>
<p>If two polynomials are equal for all x, their matching coefficients are equal. That turns a hard-looking question into a one-line equation.</p>
<p><b>Run the patterns backward.</b> 16x² − 49y² = (4x + 7y)(4x − 7y). x³ + 10x² + 25x = x(x² + 10x + 25) = x(x + 5)².</p>`,
      worked: { title: "Worked example: find the constant",
        stem: `If ${M("(x + a)(x − 5) = x² + 2x − 35")} for all values of x, what is the value of a?`,
        steps: [
          ["Expand the left side.", `${M("x² − 5x + ax − 5a = x² + (a − 5)x − 5a")}.`],
          ["Match the x-coefficients.", `${M("a − 5 = 2")}, so a = 7.`],
          ["Check the constants.", "−5(7) = −35 ✓."]] },
      labs: [ { type: "explore", title: "Squares and conjugates in the grid",
        intro: "Pick a pattern and watch the two shaded x-cells: in one pattern they are opposites, in the other two they are twins.",
        params: [ { k: "a", label: "a (coefficient of x)", min: 1, max: 6, v: 2 }, { k: "b", label: "b", min: 1, max: 9, v: 7 } ],
        presets: [ ["(ax − b)²", { m: 2 }], ["(ax + b)(ax − b)", { m: 0 }], ["(ax + b)²", { m: 1 }] ], init: { m: 2 },
        calc: "const VS=['x³','x²','x','']; const ps=a=>{ let s='', first=true; a.forEach((c,i)=>{ if(!c) return; const v=VS[4-a.length+i]; s+=first?tm(c,v):' '+sg(c,v); first=false; }); return s||'0'; }; const s1=m===2?-1:1, s2=m===0?-1:m===1?1:-1; const F=a*a, O=a*b*s2, I=a*b*s1, Lt=b*b*s1*s2; const lhs=m===0?'('+ps([a,b])+')('+ps([a,-b])+')':m===1?'('+ps([a,b])+')²':'('+ps([a,-b])+')²'; return {F,O,I,Lt,lhs,res:ps([F,O+I,Lt]),fx:tm(F,'x²'),ox:tm(O,'x'),ix:tm(I,'x'),lt:fmt(Lt)};",
        read: [ ["k0", "${lhs}"], ["k1", "= ${res}"] ],
        note: "${m===0?'Outer '+ox+' and inner '+ix+' are opposites, so they cancel: a difference of squares, '+res+'.':'Outer and inner are both '+ox+', so the middle term is double: '+(m===1?'+2ab':'−2ab')+'. The last term, b², is always positive. Writing just '+fx+' + '+(b*b)+' forgets the middle.'}",
        svg: { w: 320, h: 200, alt: "Area box showing the special product", t: "${R(80,30,110,80,'ch-fillB')}${R(190,30,110,80,m===0?'ch-ghost':'ch-fillA')}${R(80,110,110,80,m===0?'ch-ghost':'ch-fillA')}${R(190,110,110,80,'ch-fillB')}${T(135,75,fx,'k0','middle')}${T(245,75,ox,'k1','middle')}${T(135,155,ix,'k1','middle')}${T(245,155,lt,'k0','middle')}${m===0?T(190,198,'outer + inner = 0','k2','middle'):''}" } } ]
    },
    {
      id: "sat", title: "How the SAT makes it harder",
      short: "Answer choices that are all close, one coefficient asked for, and constants hidden in the factors.",
      body: `<ul><li><b>Choices that differ by one sign.</b> All four choices look alike, so a single dropped sign lands on a wrong answer. Write every term with its sign before combining.</li>
<li><b>Only one coefficient asked for.</b> \"What is the coefficient of x?\" You don't need the whole product, just the pairs that make an x-term. In ${M("(2x − 1)(x² + 5x − 3)")}, the x-terms come from ${M("2x · (−3)")} and ${M("−1 · 5x")}, so the coefficient is ${M("−6 − 5 = −11")}.</li>
<li><b>Unknown constants.</b> \"For all x\" with letters like a, b and k in the factors: expand, then match the x², x and constant parts one at a time.</li>
<li><b>Combinations of functions.</b> Given ${M("p(x)")} and ${M("q(x)")}, find ${M("p(x) − 2q(x)")}. Multiply all of q by 2 first, then subtract every term.</li></ul>`
    },
    {
      id: "timing", title: "Timing and Desmos",
      short: "Expand carefully by hand, then use Desmos or a test value to check equivalence.",
      body: `<p>Most of these take 30 to 60 seconds by hand. If you're unsure whether two expressions are equivalent, there are two quick checks:</p>
<ul><li><b>Test a value.</b> Put ${M("x = 2")} into the original and into a choice. Equivalent expressions give the same number. (Avoid 0 and 1, which can make different expressions agree by accident.)</li>
<li><b>Graph both in Desmos.</b> Equivalent expressions draw exactly the same curve, so the second graph sits right on top of the first.</li></ul>`,
      labs: [ { type: "explore", title: "The Desmos overlap check",
        intro: "Line 1 is y = 3(x + 2)² − 5. Pick a choice for line 2. The equivalent one lies exactly on top of it.",
        presets: [ ["A) 3x² + 12x + 7", { c: 0 }], ["B) 3x² + 6x + 7", { c: 1 }], ["C) 3x² + 12x − 1", { c: 2 }], ["D) 9x² + 36x + 31", { c: 3 }] ], init: { c: 0 },
        calc: "const Cs=[[3,12,7],[3,6,7],[3,12,-1],[9,36,31]][c]; const good=c===0; return {Cs,good};",
        read: [ ["", "${ok(good,'Perfect overlap: equivalent','Two different curves: not equivalent')}"] ],
        note: "${good?'3(x + 2)² − 5 = 3(x² + 4x + 4) − 5 = 3x² + 12x + 12 − 5 = 3x² + 12x + 7.':c===1?'This one forgot to double the middle term of (x + 2)².':c===2?'This one multiplied the 3 into the x² and x terms but not into the 4.':'This one squared the 3 along with (x + 2): 9(x + 2)² − 5 = 9x² + 36x + 31.'} Use this check for one-variable questions; with x and y in the same expression, do the algebra.",
        graph: { x: [-6, 3], y: [-8, 20], sx: 1, sy: 4, fns: [ { f: "3*(x+2)*(x+2)-5", c: 0 }, { f: "Cs[0]*x*x+Cs[1]*x+Cs[2]", c: 1, dash: true } ] } } ]
    }
  ],
  check: [
    { lvl: "Easy", stem: `Which expression is equivalent to ${M("(5x² − 2x + 7) − (2x² + 4x − 3)")}?`, choices: [`${M("3x² − 6x + 10")}`, `${M("3x² + 2x + 4")}`, `${M("3x² − 6x + 4")}`, `${M("7x² + 2x + 4")}`], answer: 0,
      why: ["Flip every sign in the second polynomial: 5x² − 2x² − 2x − 4x + 7 + 3.", "This subtracts only the x² term and adds the rest.", "This doesn't flip the sign of −3.", "This adds the polynomials instead of subtracting."] },
    { lvl: "Easy", stem: `When ${M("(2x + 3)(x − 7)")} is written as ${M("ax² + bx + c")}, what is the value of b?`, num: -11,
      exp: "2x · (−7) = −14x and 3 · x = 3x, so b = −14 + 3 = −11. (The full product is 2x² − 11x − 21.)" },
    { lvl: "Medium", stem: `Which expression is equivalent to ${M("(5x − 3)²")}?`, choices: [`${M("25x² − 30x + 9")}`, `${M("25x² + 9")}`, `${M("25x² − 15x + 9")}`, `${M("10x² − 30x + 9")}`], answer: 0,
      why: ["(5x)² − 2(5x)(3) + 3² = 25x² − 30x + 9.", "This squares each term and loses the middle term.", "The middle term is 2 · 5x · 3 = 30x.", "(5x)² is 25x², not 10x²."] },
    { lvl: "Medium", stem: `Which expression is equivalent to ${M("(8x³ + 12x² − 4x) / (4x)")}, for ${M("x ≠ 0")}?`, choices: [`${M("2x² + 3x − 1")}`, `${M("2x³ + 3x² − x")}`, `${M("2x² + 12x − 4")}`, `${M("8x² + 12x − 4")}`], answer: 0,
      why: ["Divide each term by 4x: 2x², 3x, −1.", "This divides the coefficients but not the x's.", "This divides only the first term.", "This divides by x but not by 4."] },
    { lvl: "Medium", stem: `If ${M("(x + a)(x + 6) = x² + 2x − 24")} for all values of ${M("x")}, what is the value of ${M("a")}?`, num: -4,
      exp: "The x-coefficient is a + 6 = 2, so a = −4. Check the constant: 6(−4) = −24 ✓." },
    { lvl: "Medium", stem: `When ${M("(x + 3)(x² − 2x + 4)")} is expanded and simplified, what is the coefficient of ${M("x")}?`, num: -2,
      exp: "The x-terms come from x · 4 = 4x and 3 · (−2x) = −6x. Together 4x − 6x = −2x, so the coefficient is −2. (The full product is x³ + x² − 2x + 12.)" },
    { lvl: "Medium", stem: `Which expression is the result when ${M("3xy − 2y² + 5")} is subtracted from ${M("4xy + y² − 1")}?`, choices: [`${M("xy + 3y² − 6")}`, `${M("xy − y² + 4")}`, `${M("−xy − 3y² + 6")}`, `${M("xy + 3y² + 4")}`], answer: 0,
      why: ["(4xy + y² − 1) − (3xy − 2y² + 5) = 4xy − 3xy + y² + 2y² − 1 − 5 = xy + 3y² − 6.", "This flips only the first sign of the subtracted group.", "This subtracts in the wrong order: (3xy − 2y² + 5) − (4xy + y² − 1).", "This flips the y² term but not the +5: −1 + 5 instead of −1 − 5."] },
    { lvl: "Hard", stem: `If ${M("(ax + 3)(2x − b) = 6x² − 9x − 15")} for all values of ${M("x")}, where ${M("a")} and ${M("b")} are constants, what is the value of ${M("a + b")}?`, num: 8,
      exp: "x² terms: 2a = 6, so a = 3. Constants: −3b = −15, so b = 5. Check x-terms: −ab + 6 = −15 + 6 = −9 ✓. a + b = 8." },
    { lvl: "Hard", stem: `Given ${M("p(x) = 2x² − 3x + 1")} and ${M("q(x) = x² + 4x − 5")}, which expression is equivalent to ${M("p(x) − 2q(x)")}?`, choices: [`${M("−11x + 11")}`, `${M("−11x + 6")}`, `${M("5x − 9")}`, `${M("4x² + 5x − 9")}`], answer: 0,
      why: ["2q(x) = 2x² + 8x − 10. Then 2x² − 3x + 1 − 2x² − 8x + 10 = −11x + 11.", "This doesn't multiply the −5 by 2.", "This flips only the first sign of 2q(x).", "This adds 2q(x) instead of subtracting it."] },
    { lvl: "Hard", stem: `Which expression is equivalent to ${M("(x − 4)(x + 4) − (2x − 1)²")}?`, choices: [`${M("−3x² + 4x − 17")}`, `${M("−3x² − 17")}`, `${M("−3x² − 4x − 15")}`, `${M("−3x² + 4x − 15")}`], answer: 0,
      why: ["(x − 4)(x + 4) = x² − 16 and (2x − 1)² = 4x² − 4x + 1. Then x² − 16 − 4x² + 4x − 1 = −3x² + 4x − 17.", "This squares 2x − 1 term by term and loses its middle term, −4x.", "This flips only the first sign of (4x² − 4x + 1) when subtracting.", "This flips the x² and x terms but not the +1: −16 + 1 instead of −16 − 1."] }
  ],
  takeaway: "Combine only like terms, let a minus sign reach every term, and multiply every term by every term. Know the three special products, match coefficients when expressions are equal for all x, and find a single coefficient by multiplying only the pairs that make it."
};
