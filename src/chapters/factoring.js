// Chapter: Factoring patterns (Math, Unit 2: Advanced Math, chapter 3). Drawn by assets/chapter.js.
// All wording and examples are original to this site.
const M = (s) => `<span class="ls-math">${s}</span>`;

module.exports = {
  h1: "Factoring patterns",
  unit: "Math · Unit 2: Advanced Math · Chapter 3",
  minutes: 22,
  lesson: "equivalent-expressions",
  next: ["quadratic-forms", "Quadratic forms: standard, vertex and factored"],
  intro: "Factoring is multiplying in reverse. It solves quadratics, simplifies fractions with x in them, and reveals the x-intercepts of a graph. This chapter explains why factoring is so useful, then walks through the five patterns that cover almost every SAT case, plus grouping and the factor test for bigger polynomials.",
  inShort: [
    "Always pull out the greatest common factor first.",
    "For x² + bx + c, find two numbers that multiply to c and add to b.",
    "When the leading coefficient isn't 1, split the middle term using a · c, then group.",
    "Watch for a² − b² = (a + b)(a − b) and perfect squares like x² + 10x + 25 = (x + 5)².",
    "(x − k) is a factor of a polynomial exactly when plugging in k gives 0."
  ],
  keys: [
    { big: "GCF first", t: "Step one", d: "Take out what every term shares." },
    { big: "× c, + b", t: "Trinomials", d: "Two numbers that multiply to c and add to b." },
    { big: "a² − b²", t: "Difference of squares", d: "Factors to (a + b)(a − b) every time." }
  ],
  sections: [
    {
      id: "why", title: "Why factor at all",
      short: "A product is zero only when one of its factors is zero. Factoring turns one hard equation into easy ones.",
      body: `<p>Multiplying takes ${M("(x − 3)(x + 5)")} and gives ${M("x² + 2x − 15")}. Factoring goes the other way. Why bother? Because of one simple fact: <b>if a product equals zero, at least one of the factors is zero</b>.</p>
<p>The equation ${M("x² + 2x − 15 = 0")} looks hard. Factored, it is ${M("(x − 3)(x + 5) = 0")}, which only works if ${M("x − 3 = 0")} or ${M("x + 5 = 0")}. So ${M("x = 3")} or ${M("x = −5")}. Those are also the x-intercepts of the graph of ${M("y = x² + 2x − 15")}.</p>
<p>Factoring also simplifies fractions with x in them, the same way ${M("12/18")} simplifies to ${M("2/3")} by cancelling a common factor of 6. And you can always check a factoring by multiplying it back out.</p>`
    },
    {
      id: "gcf", title: "Common factors and simple trinomials",
      short: "Pull out the GCF, then look for two numbers with the right product and sum.",
      body: `<p><b>GCF:</b> the greatest common factor is the biggest thing every term shares, numbers and variables. ${M("12x³ − 18x² = 6x²(2x − 3)")}. Check by distributing back. Always do this first; it makes everything after it smaller.</p>
<p><b>x² + bx + c:</b> when ${M("(x + p)(x + q)")} is multiplied out, it gives ${M("x² + (p + q)x + pq")}. So you need two numbers whose <b>product is c</b> and whose <b>sum is b</b>. For ${M("x² − 3x − 28")}, find two numbers that multiply to −28 and add to −3: −7 and 4. So ${M("(x − 7)(x + 4)")}.</p>
<p>Sign hints: if c is positive, both numbers have the same sign as b. If c is negative, the numbers have opposite signs, and the bigger one (in size) takes the sign of b. List factor pairs of c in order (1 × 28, 2 × 14, 4 × 7) until one pair works.</p>
<p><b>Where the product-and-sum rule comes from.</b> Expand ${M("(x + p)(x + q)")} one piece at a time: ${M("x · x = x²")}; then ${M("x · q")} and ${M("p · x")}, which are both x-terms; and finally ${M("p · q")}, the only piece with no x. The two x-terms merge into ${M("(p + q)x")}. Line that up with ${M("x² + bx + c")}: the x-coefficient b has to be ${M("p + q")}, and the plain number c has to be ${M("p · q")}.</p>
<div class="ch-wrap"><table class="ch-data"><thead><tr><th scope="col">c is</th><th scope="col">b is</th><th scope="col">Signs in the factors</th><th scope="col">Example</th></tr></thead><tbody>
<tr><td>positive</td><td>positive</td><td>both +</td><td>x² + 8x + 15 = (x + 3)(x + 5)</td></tr>
<tr><td>positive</td><td>negative</td><td>both −</td><td>x² − 9x + 14 = (x − 2)(x − 7)</td></tr>
<tr><td>negative</td><td>either</td><td>one of each; the bigger number takes b's sign</td><td>x² − 4x − 21 = (x − 7)(x + 3)</td></tr>
</tbody></table></div>`,
      labs: [ { type: "views", title: "GCF first, then look again",
        intro: "Each expression looks stuck until the common factor comes out. Try it, then reveal.",
        views: [
          { name: "7x² − 14x − 56", html: `<p>Every coefficient is a multiple of 7.</p><button class="btn ghost ch-small" type="button" data-reveal>Show the steps</button><div class="ch-hide"><p>GCF 7: <b>7(x² − 2x − 8)</b>. Two numbers that multiply to −8 and add to −2: −4 and 2. So <b>7(x − 4)(x + 2)</b>.</p></div>` },
          { name: "2x³ + 12x² + 18x", html: `<p>After the GCF comes out, compare the first and last terms of what is left.</p><button class="btn ghost ch-small" type="button" data-reveal>Show the steps</button><div class="ch-hide"><p>GCF 2x: <b>2x(x² + 6x + 9)</b>. Now 9 = 3² and 6 = 2 × 3, a perfect square: <b>2x(x + 3)²</b>.</p></div>` },
          { name: "48 − 3t²", html: `<p>The squared term comes second, and neither 48 nor 3 is a perfect square yet.</p><button class="btn ghost ch-small" type="button" data-reveal>Show the steps</button><div class="ch-hide"><p>GCF 3: <b>3(16 − t²)</b>. Now 16 = 4², a difference of squares: <b>3(4 + t)(4 − t)</b>.</p></div>` },
          { name: "x(x − 4) + 6(x − 4)", html: `<p>The common factor doesn't have to be a number or a single letter.</p><button class="btn ghost ch-small" type="button" data-reveal>Show the steps</button><div class="ch-hide"><p>Both terms contain the whole binomial (x − 4). Pull it out: <b>(x − 4)(x + 6)</b>.</p></div>` }
        ] },
        { type: "explore", title: "Tiles of (x + p)(x + q)",
        intro: "Set p and q. The middle tiles add to b; the corner tile is c.",
        params: [ { k: "p", label: "p", min: -9, max: 9, v: 3 }, { k: "q", label: "q", min: -9, max: 9, v: 5 } ],
        presets: [ ["x² + 8x + 15", { p: 3, q: 5 }], ["x² − 9x + 14", { p: -2, q: -7 }], ["x² − 4x − 21", { p: -7, q: 3 }], ["x² + x − 12", { p: 4, q: -3 }] ],
        calc: "const VS=['x³','x²','x','']; const ps=a=>{ let s='', first=true; a.forEach((c,i)=>{ if(!c) return; const v=VS[4-a.length+i]; s+=first?tm(c,v):' '+sg(c,v); first=false; }); return s||'0'; }; const P=v=>v<0?'('+fmt(v)+')':fmt(v); const b=p+q, c=p*q; return {b,c,res:ps([1,b,c]),lhs:'('+ps([1,p])+')('+ps([1,q])+')',px:p?tm(p,'x'):'0',qx:q?tm(q,'x'):'0',pp:P(p),qq:P(q),zero:(p===0||q===0)?' With a 0, one factor is just x, its tiles are empty, and c = 0.':''};",
        read: [ ["k0", "${lhs}"], ["k1", "= ${res}"] ],
        note: "b = ${fmt(p)} ${sg(q)} = ${fmt(b)} and c = ${pp} × ${qq} = ${fmt(c)}. Going backward, you need two numbers with product ${fmt(c)} and sum ${fmt(b)}.${zero}",
        svg: { w: 320, h: 210, alt: "Area model of two binomials", t: "${R(90,30,130,110,'ch-fillB')}${R(220,30,80,110,'ch-fillA')}${R(90,140,130,60,'ch-fillA')}${R(220,140,80,60,'ch-fillB')}${T(155,22,'x','k0','middle')}${T(260,22,(q<0?'':'+')+fmt(q),'k0','middle')}${T(82,90,'x','k0','end')}${T(82,175,(p<0?'':'+')+fmt(p),'k0','end')}${T(155,90,'x²','k0','middle')}${T(260,90,qx,'k1','middle')}${T(155,175,px,'k1','middle')}${T(260,175,fmt(p*q),'k0','middle')}" } }
      ]
    },
    {
      id: "patterns", title: "Leading coefficients and special patterns",
      short: "When a ≠ 1, split the middle term using a · c. Recognize squares on sight.",
      body: `<p>For ${M("ax² + bx + c")} with ${M("a ≠ 1")}, find two numbers that multiply to ${M("a · c")} and add to b, split the middle term into those two pieces, and factor in pairs (grouping). The lab below shows each step.</p>
<p>Three special patterns are worth spotting before you start any search:</p>
<ul><li>${M("a² − b² = (a + b)(a − b)")}: ${M("4x² − 81 = (2x + 9)(2x − 9)")}. Two perfect squares with a minus between them.</li>
<li>${M("a² + 2ab + b² = (a + b)²")}: ${M("x² + 14x + 49 = (x + 7)²")}. First and last terms are squares, and the middle is twice their roots multiplied.</li>
<li>${M("a² − 2ab + b² = (a − b)²")}: ${M("9x² − 12x + 4 = (3x − 2)²")}.</li></ul>
<div class="ch-wrap"><table class="ch-data"><thead><tr><th scope="col">Pattern</th><th scope="col">Identity</th><th scope="col">Example</th></tr></thead><tbody>
<tr><th scope="row">Difference of squares</th><td>a² − b² = (a + b)(a − b)</td><td>16x² − 49y² = (4x + 7y)(4x − 7y)</td></tr>
<tr><th scope="row">Square of a sum</th><td>a² + 2ab + b² = (a + b)²</td><td>t² + 10t + 25 = (t + 5)²</td></tr>
<tr><th scope="row">Square of a difference</th><td>a² − 2ab + b² = (a − b)²</td><td>m² − 12m + 36 = (m − 6)²</td></tr>
<tr><th scope="row">Sum of cubes</th><td>a³ + b³ = (a + b)(a² − ab + b²)</td><td>x³ + 8 = (x + 2)(x² − 2x + 4)</td></tr>
<tr><th scope="row">Difference of cubes</th><td>a³ − b³ = (a − b)(a² + ab + b²)</td><td>64 − y³ = (4 − y)(16 + 4y + y²)</td></tr>
</tbody></table></div>
<p><b>Signs in the cube patterns.</b> The first sign matches the original, the middle sign is the opposite, and the last sign is always plus.</p>
<p><b>How to recognize a difference of squares.</b> Look for exactly two terms joined by subtraction, where each term is a square: its number is a perfect square and every exponent is even. After factoring, check each new factor, because one of them may be another difference of squares: ${M("x⁴ − 16y⁴ = (x² + 4y²)(x² − 4y²) = (x² + 4y²)(x + 2y)(x − 2y)")}.</p>
<p><b>Why the a · c split works.</b> Draw ${M("(3x − 1)(2x + 3)")} as a 2 × 2 box. The corner tiles are ${M("6x²")} and ${M("−3")}; the other two tiles are ${M("9x")} and ${M("−2x")}. Multiply across each diagonal: ${M("6x² · (−3) = −18x²")} and ${M("9x · (−2x) = −18x²")}. The diagonals always match, so the two middle pieces must multiply to ${M("(a · c)x²")} and add to ${M("bx")}. That is exactly the pair the search looks for.</p>`,
      lab: { type: "steps", title: "Factor it",
        intro: "Step through each pattern.",
        sets: [
          { name: "a = 1", steps: [
            ["x² + 3x − 40", "Need two numbers: product −40, sum 3."],
            ["8 and −5", "8 × (−5) = −40 and 8 − 5 = 3."],
            ["(x + 8)(x − 5)", "Check: x² − 5x + 8x − 40 ✓"]] },
          { name: "a ≠ 1", steps: [
            ["6x² + 7x − 3", "a · c = 6 × (−3) = −18. Need product −18, sum 7."],
            ["9 and −2", "9 × (−2) = −18 and 9 − 2 = 7."],
            ["6x² + 9x − 2x − 3", "Split the middle term."],
            ["3x(2x + 3) − 1(2x + 3)", "Factor each pair."],
            ["(3x − 1)(2x + 3)", "Pull out the shared (2x + 3)."]] },
          { name: "Squares", steps: [
            ["4x² − 81", "Two perfect squares with a minus between them."],
            ["(2x)² − 9²", "4x² = (2x)² and 81 = 9²."],
            ["(2x + 9)(2x − 9)", "a² − b² = (a + b)(a − b)."]] }
        ] },
      trap: { title: "Trap: a² + b² doesn't factor", html: `<p>${M("x² + 25")} is not ${M("(x + 5)(x − 5)")}, which equals ${M("x² − 25")}. A sum of two squares like x² + 25 can't be factored into real linear factors.</p>` },
      labs: [ { type: "explore", title: "The a·c split",
        intro: "For ax² + bx + c with a > 1: find two numbers with product a·c and sum b, split the middle, then factor in pairs.",
        presets: [ ["2x² + 11x + 5", { A: 2, B: 11, C: 5 }], ["6x² − 7x − 5", { A: 6, B: -7, C: -5 }], ["3x² + 4x − 4", { A: 3, B: 4, C: -4 }], ["5x² − 13x + 6", { A: 5, B: -13, C: 6 }] ], init: { A: 2, B: 11, C: 5 },
        calc: "const VS=['x³','x²','x','']; const ps=a=>{ let s='', first=true; a.forEach((c,i)=>{ if(!c) return; const v=VS[4-a.length+i]; s+=first?tm(c,v):' '+sg(c,v); first=false; }); return s||'0'; }; const P=v=>v<0?'('+fmt(v)+')':fmt(v); const ac=A*C; let m=null,n=null; for(let i=-Math.abs(ac);i<=Math.abs(ac);i++){ if(i!==0&&ac%i===0&&i+ac/i===B){ m=i; n=ac/i; break; } } const g1=gcd(A,m), g2=n*g1/A; const f1=ps([g1,g2]).replace('x',''), inner=ps([A/g1,m/g1]); const fac='('+ps([g1,g2])+')('+inner+')'; return {ac,m,n,mm:P(m),nn:P(n),g1,g2,inner,fac,eq:ps([A,B,C]),split:tm(A,'x²')+' '+sg(m,'x')+' '+sg(n,'x')+' '+sg(C)};",
        read: [ ["k0", "${eq}"], ["k2", "a·c = ${fmt(ac)}; ${mm} × ${nn} = ${fmt(ac)}, ${fmt(m)} ${sg(n)} = ${fmt(B)}"], ["k1", "= ${fac}"] ],
        note: "Split: ${split}. Pairs: ${tm(g1,'x')}(${inner}) ${sg(g2)}(${inner}). Both pieces share (${inner}), so it factors as ${fac}." } ]
    },
    {
      id: "bigger", title: "Grouping and the factor test",
      short: "Four terms: group in pairs. For any polynomial, (x − k) is a factor if p(k) = 0.",
      body: `<p><b>Grouping.</b> With four terms, factor the first pair and the last pair separately, and hope for a shared factor. ${M("x³ − 5x² + 2x − 10 = x²(x − 5) + 2(x − 5) = (x² + 2)(x − 5)")}.</p>
<p><b>The factor test.</b> For any polynomial ${M("p(x)")}, the expression ${M("(x − k)")} is a factor exactly when ${M("p(k) = 0")}. Why? If ${M("(x − k)")} is a factor, plugging in ${M("x = k")} makes that factor 0, so the whole product is 0. It also works backward. So to test whether ${M("(x + 2)")} is a factor, plug in ${M("x = −2")} (note the sign flip) and see if you get 0.</p>
<p>The SAT often states this in words: \"${M("p(4) = 0")}\" means ${M("(x − 4)")} is a factor, and the graph of ${M("y = p(x)")} crosses the x-axis at 4.</p>
<p><b>Chains of patterns.</b> Some expressions need several moves in a row. ${M("x⁴ − 16 + 4x³ − 16x")}: group the pairs, ${M("(x² − 4)(x² + 4) + 4x(x² − 4)")}; pull out the shared ${M("(x² − 4)")} to get ${M("(x² − 4)(x² + 4x + 4)")}; then the first factor is a difference of squares and the second is a perfect square: ${M("(x + 2)(x − 2)(x + 2)² = (x − 2)(x + 2)³")}. After each step, ask whether any factor still factors.</p>`
    },
    {
      id: "use", title: "Using factoring",
      short: "Set each factor to zero to solve, and cancel common factors to simplify fractions.",
      body: `<p><b>Solving:</b> if a product is 0, one of the factors is 0. ${M("3x² − 12x = 0")} becomes ${M("3x(x − 4) = 0")}, so ${M("x = 0")} or ${M("x = 4")}. Never divide both sides by x; you would lose the solution x = 0. Make sure one side is 0 before factoring: ${M("x² = 5x + 14")} must become ${M("x² − 5x − 14 = 0")} first.</p>
<p><b>Simplifying:</b> factor the top and bottom, then cancel a shared factor: ${M("(x² − x − 12) / (x − 4) = (x − 4)(x + 3) / (x − 4) = x + 3")} for ${M("x ≠ 4")}. Only whole factors cancel, never single terms.</p>
<p><b>Zero is the only number that works this way.</b> Given ${M("(x + 1)(x − 4) = 6")}, setting each factor equal to 6 is wrong: two numbers can multiply to 6 in endless ways (2 and 3, 12 and 1/2, …). Expand and subtract 6 instead: ${M("x² − 3x − 10 = 0")}, so ${M("(x − 5)(x + 2) = 0")} and x = 5 or x = −2.</p>
<p><b>Solve for a whole chunk.</b> In ${M("(3n + 1)² = 16")}, take square roots straight away: 3n + 1 = 4 or 3n + 1 = −4, so n = 1 or n = −5/3. No expanding needed. When the same chunk appears on both sides, factor it out instead of dividing by it: ${M("(2k + 3)² = 5(2k + 3)")} becomes ${M("(2k + 3)(2k + 3 − 5) = 0")}, so ${M("(2k + 3)(2k − 2) = 0")} and k = −3/2 or k = 1.</p>`,
      worked: { title: "Worked example: a perfect square",
        stem: `If ${M("4x² + bx + 49 = (2x + c)²")} for all x, where b and c are positive constants, what is the value of b?`,
        steps: [
          ["Expand the right side.", `${M("(2x + c)² = 4x² + 4cx + c²")}.`],
          ["Match the constants.", `${M("c² = 49")}, so c = 7 (c is positive).`],
          ["Match the x-terms.", `${M("b = 4c = 28")}.`]] },
      labs: [ { type: "explore", title: "Zero-product walkthrough",
        intro: "Pick an equation and follow the steps.",
        presets: [ ["4x³ = 36x", { e: 0 }], ["(n − 4)² = 3(n − 4)", { e: 1 }], ["x² − 10x = −25 (one root)", { e: 2 }] ], init: { e: 0 },
        calc: "const S=[['Move everything to one side: 4x³ − 36x = 0. Dividing by x here would lose a solution.','Pull out the GCF 4x: 4x(x² − 9) = 0.','Difference of squares: 4x(x + 3)(x − 3) = 0.','Each factor can be 0: x = 0, x = −3 or x = 3.'],['Tempting: divide both sides by (n − 4). That throws away a solution.','Instead move everything left: (n − 4)² − 3(n − 4) = 0.','Factor out the whole chunk: (n − 4)(n − 4 − 3) = (n − 4)(n − 7) = 0.','So n = 4 or n = 7. Dividing would have lost n = 4.'],['Move everything to one side: x² − 10x + 25 = 0.','Spot a perfect square: 25 = 5² and 10 = 2 × 5.','Factor: (x − 5)² = 0.','Both factors are the same, so there is only one solution, x = 5 (a double root: the graph touches the x-axis without crossing).']][e]; return {S,ans:['x = 0, −3 or 3','n = 4 or 7','x = 5 only'][e]};",
        read: [ ["k1", "${ans}"] ],
        note: "<b>1.</b> ${S[0]}<br><b>2.</b> ${S[1]}<br><b>3.</b> ${S[2]}<br><b>4.</b> ${S[3]}" } ]
    },
    {
      id: "sat", title: "How the SAT makes it harder",
      short: "Hidden GCFs, disguised squares, and questions about factors instead of solutions.",
      body: `<ul><li><b>A hidden GCF.</b> ${M("2x² − 18")} looks stuck until you pull out 2: ${M("2(x² − 9) = 2(x + 3)(x − 3)")}.</li>
<li><b>Squares in disguise.</b> ${M("81 − y⁴ = (9 + y²)(9 − y²) = (9 + y²)(3 + y)(3 − y)")}. Keep factoring until nothing more factors.</li>
<li><b>Factors versus solutions.</b> The solution ${M("x = −3")} matches the factor ${M("(x + 3)")}. The signs are opposite; a common trap choice flips them.</li>
<li><b>Sum or product of solutions.</b> Sometimes the question asks for the sum or product, not the solutions themselves. Factor, solve, then do what's asked.</li></ul>
<p><b>Matching constants.</b> If (x + k)(x − 3) = x² + 4x − 21 for all x, the corner term says −3k = −21, so k = 7; check the middle: 7 − 3 = 4 ✓.</p>`
    },
    {
      id: "timing", title: "Timing and Desmos",
      short: "Try product-and-sum for 20 seconds. If nothing comes, graph it.",
      body: `<p>Spend about 20 seconds looking for a factoring. If no pair of numbers appears, the quadratic may not factor nicely, and the next chapters' tools (the quadratic formula, or Desmos) are faster.</p>
<p>In Desmos, graph ${M("y = 6x² + 7x − 3")} and click the x-intercepts: ${M("−1.5")} and ${M("0.333")}. Those match the factors ${M("(2x + 3)")} and ${M("(3x − 1)")}. This also checks your factoring in seconds.</p>
<p><b>No calculator? Test x = 1.</b> Put x = 1 into the original and into your factored form; they must give the same number. ${M("6x² + 7x − 3")} at x = 1 is 10, and ${M("(3x − 1)(2x + 3)")} at x = 1 is ${M("2 · 5 = 10")} ✓. The value at x = 1 is also a + b + c, a quick way to find that sum when a question asks for it.</p>`
    }
  ],
  check: [
    { lvl: "Easy", stem: `Which expression is equivalent to ${M("x² + 9x + 14")}?`, choices: [`${M("(x + 2)(x + 7)")}`, `${M("(x + 1)(x + 14)")}`, `${M("(x − 2)(x − 7)")}`, `${M("(x + 2)(x − 7)")}`], answer: 0,
      why: ["2 × 7 = 14 and 2 + 7 = 9.", "1 × 14 = 14, but 1 + 14 = 15.", "This gives x² − 9x + 14.", "This gives x² − 5x − 14."] },
    { lvl: "Easy", stem: `What is the fully factored form of ${M("15x³ − 25x²")}?`, choices: [`${M("5x²(3x − 5)")}`, `${M("5x(3x² − 5)")}`, `${M("5x²(3x + 5)")}`, `${M("15x²(x − 25)")}`], answer: 0,
      why: ["5x² is the greatest common factor, and 15x³ ÷ 5x² = 3x, 25x² ÷ 5x² = 5.", "This distributes to 15x³ − 25x, not 25x².", "The sign inside should be minus.", "This takes out 15x² but leaves 25 undivided, so it distributes to 15x³ − 375x²."] },
    { lvl: "Medium", stem: `Which expression is equivalent to ${M("9x² − 25")}?`, choices: [`${M("(3x + 5)(3x − 5)")}`, `${M("(3x − 5)²")}`, `${M("(9x − 5)(x + 5)")}`, `${M("(3x − 25)(3x + 1)")}`], answer: 0,
      why: ["Difference of squares: (3x)² − 5².", "This gives 9x² − 30x + 25.", "This gives 9x² + 40x − 25.", "This gives 9x² − 72x − 25."] },
    { lvl: "Medium", stem: `For ${M("x ≠ −5")}, which expression is equivalent to ${M("(x² + 2x − 15) / (x + 5)")}?`, choices: [`${M("x − 3")}`, `${M("x + 3")}`, `${M("x + 5")}`, `${M("x − 15")}`], answer: 0,
      why: ["x² + 2x − 15 = (x + 5)(x − 3), and (x + 5) cancels.", "The factors are (x + 5)(x − 3), so the sign is minus.", "This cancels the wrong factor.", "This drops the x² and 2x terms instead of factoring."] },
    { lvl: "Medium", stem: `What is the sum of the solutions to ${M("5x² + 20x = 0")}?`, num: -4,
      exp: "5x(x + 4) = 0, so x = 0 or x = −4. The sum is −4. (Dividing by x would lose the solution 0.)" },
    { lvl: "Medium", stem: `For the polynomial ${M("p(x) = x³ − 4x² + x + 6")}, which of the following is a factor of ${M("p(x)")}?`, choices: [`${M("x − 2")}`, `${M("x + 2")}`, `${M("x − 1")}`, `${M("x + 3")}`], answer: 0,
      why: ["p(2) = 8 − 16 + 2 + 6 = 0, so (x − 2) is a factor.", "p(−2) = −8 − 16 − 2 + 6 = −20, not 0.", "p(1) = 1 − 4 + 1 + 6 = 4, not 0.", "p(−3) = −27 − 36 − 3 + 6 = −60, not 0."] },
    { lvl: "Medium", stem: `Which of the following is the fully factored form of ${M("27x² − 12y²")}?`, choices: [`${M("3(3x + 2y)(3x − 2y)")}`, `${M("3(9x² − 4y²)")}`, `${M("(3x + 2y)(3x − 2y)")}`, `${M("3(3x + 4y)(3x − 4y)")}`], answer: 0,
      why: ["GCF 3 first: 3(9x² − 4y²). Then 9x² − 4y² = (3x)² − (2y)², a difference of squares.", "This is equivalent, but 9x² − 4y² still factors, so it isn't fully factored.", "This drops the GCF: it multiplies out to 9x² − 4y².", "This uses 4y instead of the square root of 4y², which is 2y; it multiplies out to 27x² − 48y²."] },
    { lvl: "Hard", stem: `The expression ${M("2x² + 5x − 12")} can be written as ${M("(2x − 3)(x + k)")}. What is the value of ${M("k")}?`, num: 4,
      exp: "(2x − 3)(x + k) = 2x² + (2k − 3)x − 3k. Matching: −3k = −12, so k = 4. Check the middle term: 2(4) − 3 = 5 ✓." },
    { lvl: "Hard", stem: `What is the sum of all solutions to ${M("x³ + 3x² − 4x − 12 = 0")}?`, num: -3,
      exp: "Group: x²(x + 3) − 4(x + 3) = (x² − 4)(x + 3) = (x + 2)(x − 2)(x + 3). The solutions are −2, 2 and −3, which add to −3." },
    { lvl: "Hard", stem: `Which expression is equivalent to ${M("8a³ − 27b³")}?`, choices: [`${M("(2a − 3b)(4a² + 9b²)")}`, `${M("(2a − 3b)(4a² + 12ab + 9b²)")}`, `${M("(8a − 27b)(a² + ab + b²)")}`, `${M("(2a − 3b)(4a² + 6ab + 9b²)")}`], answer: 3,
      why: ["This leaves out the middle term; it multiplies out to 8a³ − 12a²b + 18ab² − 27b³.", "This uses the middle term of a perfect square, 2 · 2a · 3b = 12ab. The cube pattern uses just (2a)(3b) = 6ab.", "This skips the cube roots: 8a³ = (2a)³ and 27b³ = (3b)³, so a → 2a and b → 3b.", "a³ − b³ = (a − b)(a² + ab + b²) with a → 2a and b → 3b: (2a − 3b)(4a² + 6ab + 9b²)."] }
  ],
  takeaway: "Factoring turns one hard equation into easy ones, because a product is zero only when a factor is zero. Take out the GCF, use product-and-sum for trinomials, the a · c split when a ≠ 1, grouping for four terms, and the square patterns on sight. (x − k) is a factor exactly when p(k) = 0."
};
