// Chapter: Right triangles and special ratios (Math, Unit 4: Geometry and Trigonometry, chapter 4). Drawn by assets/chapter.js.
// All wording and examples are original to this site.
const M = (s) => `<span class="ls-math">${s}</span>`;

const TABLE = `<div class="ch-wrap"><table class="ch-data"><thead><tr><th scope="col">Triangle</th><th scope="col">Short leg</th><th scope="col">Other leg</th><th scope="col">Hypotenuse</th></tr></thead>
<tbody><tr><th scope="row">45°-45°-90°</th><td>${M("x")}</td><td>${M("x")}</td><td>${M("x√2")}</td></tr>
<tr><th scope="row">30°-60°-90°</th><td>${M("x")}</td><td>${M("x√3")}</td><td>${M("2x")}</td></tr></tbody></table></div>`;

module.exports = {
  h1: "Right triangles and special ratios",
  unit: "Math · Unit 4: Geometry and Trigonometry · Chapter 4",
  minutes: 22,
  lesson: "right-triangles-and-trigonometry",
  next: ["trigonometry", "Trigonometry: SOH-CAH-TOA"],
  intro: "Right triangles are among the most tested shapes in SAT geometry, and they hide inside rectangles, squares, ramps, ladders, coordinate grids and boxes. Three tools cover almost every question: the Pythagorean theorem, a few whole-number triangles worth recognizing, and the two special triangles. This chapter builds each from the ground up and shows where the SAT tucks them away.",
  inShort: [
    "a² + b² = c², where c is the hypotenuse, the side across from the right angle.",
    "If the hypotenuse is given and you want a leg, subtract: b² = c² − a².",
    "Know 3-4-5, 5-12-13, 8-15-17 and 7-24-25, and their multiples.",
    "45°-45°-90°: sides x, x, x√2. 30°-60°-90°: sides x, x√3, 2x.",
    "The distance between two points is the Pythagorean theorem on the horizontal and vertical gaps."
  ],
  keys: [
    { big: "a²+b²=c²", t: "Pythagoras", d: "c is always the longest side." },
    { big: "x√2", t: "45-45-90", d: "Hypotenuse = leg × √2." },
    { big: "x, x√3, 2x", t: "30-60-90", d: "Hypotenuse = 2 × short leg." }
  ],
  sections: [
    {
      id: "why", title: "The parts of a right triangle",
      short: "Two legs meet at the right angle. The hypotenuse sits across from it and is always the longest side.",
      body: `<p>A right triangle has one ${M("90°")} angle, marked with a small square. The two sides that form that corner are the <b>legs</b>. The side across from it is the <b>hypotenuse</b>. Because the right angle is the largest angle in the triangle, the hypotenuse is always the longest side. If you ever get a leg longer than the hypotenuse, something went wrong.</p>
<p>The other two angles add to ${M("90°")}, since all three add to 180°. So once you know one acute angle, you know both.</p>
<p>Right triangles appear even when no triangle is drawn: the diagonal of a rectangle, the height of an isosceles or equilateral triangle, a plank leaning on a fence, the straight-line distance between two points on a grid. Training your eye to find the right angle is half the work.</p>`
    },
    {
      id: "pythag", title: "The Pythagorean theorem",
      short: "Legs squared add to the hypotenuse squared. When you know the hypotenuse, subtract.",
      body: `<p>The theorem says ${M("a² + b² = c²")}. Picture a square built on each side of the triangle: the two smaller squares, together, have exactly the area of the big square on the hypotenuse.</p>
<p>Legs 9 and 40: ${M("81 + 1600 = 1681")}, so the hypotenuse is 41. A leg of 11 with hypotenuse 61: ${M("61² − 11² = 3721 − 121 = 3600")}, so the other leg is 60.</p>
<p><b>Triples worth knowing.</b> Some right triangles have whole-number sides: 3-4-5, 5-12-13, 8-15-17 and 7-24-25 are the common ones. Any multiple works too, such as 6-8-10 or 50-120-130. If the two legs of a right triangle are 30 and 72, notice it is 6 × (5-12-13), and the hypotenuse is 78 with no squaring at all.</p>
<p><b>It works backward, and it sorts triangles.</b> Put the sides in order, a ≤ b ≤ c, and compare ${M("a² + b²")} with ${M("c²")}. Equal means the triangle has a right angle. Bigger means the largest angle is acute, so every angle is under 90°. Smaller means the largest angle is obtuse.</p>`,
      trap: { title: "Trap: adding when you should subtract", html: `<p>If the hypotenuse is given, the missing side is a leg: ${M("b² = c² − a²")}. <span class="ch-no">Wrong:</span> ${M("11² + 61²")}, which gives a side longer than the hypotenuse.</p>` },
      labs: [ { type: "explore", title: "Squares on the sides",
        intro: "Set the two legs. The squares on the legs always have the same total area as the square on the hypotenuse.",
        params: [ { k: "a", label: "Leg a", min: 1, max: 12, v: 3 }, { k: "b", label: "Leg b", min: 1, max: 12, v: 4 } ],
        presets: [ ["3-4-5", { a: 3, b: 4 }], ["6-8-10", { a: 6, b: 8 }], ["5-12-13", { a: 5, b: 12 }], ["7 and 7", { a: 7, b: 7 }], ["8 and 3", { a: 8, b: 3 }] ],
        toggles: [ { k: "sq", label: "Show the squares", v: true } ],
        calc: "const c2=a*a+b*b, c=Math.sqrt(c2), ci=Number.isInteger(c); let s=1; for(let k=2;k*k<=c2;k++) if(c2%(k*k)===0) s=k; const rest=c2/(s*s); const cs=ci?String(c):(s>1?s+'√'+rest:'√'+c2); const z=Math.min(300/(a+2*b),220/(2*a+b)); const P=(x,y)=>[10+(x+b)*z,10+(b+a-y)*z]; return {c2,c,ci,cs,P,z};",
        read: [ ["k1", "a² = ${a*a}"], ["k1", "b² = ${b*b}"], ["k0", "c² = ${c2}"] ],
        note: "${a*a} + ${b*b} = ${c2}, so c = √${c2}${ci?' = <b>'+c+'</b>. A whole number: this is a Pythagorean triple.':' = <b>'+cs+'</b> ≈ '+fmt(c)+'. Keep the exact radical unless the question asks for a decimal.'}",
        svg: { w: 320, h: 240, alt: "Right triangle with squares drawn on its sides", t: "${sq?G([P(0,0),P(a,0),P(a,-a),P(0,-a)],'ch-fillA')+G([P(0,0),P(0,b),P(-b,b),P(-b,0)],'ch-fillB')+G([P(a,0),P(0,b),P(b,b+a),P(a+b,a)],'ch-ghost')+T(P(a/2,-a/2)[0],P(a/2,-a/2)[1]+4,a*a,'k1','middle')+T(P(-b/2,b/2)[0],P(-b/2,b/2)[1]+4,b*b,'k1','middle')+T(P((a+b)/2,(a+b)/2)[0],P((a+b)/2,(a+b)/2)[1]+4,c2,'k0','middle'):''}${G([P(0,0),P(a,0),P(0,b)],'ch-tri')}${T(P(a/2,0)[0],P(a/2,0)[1]-5,'a','k1','middle')}${T(P(0,b/2)[0]+5,P(0,b/2)[1],'b','k1','start')}${T(P(a/2+0.08*b,b/2+0.08*a)[0],P(a/2+0.08*b,b/2+0.08*a)[1],'c','k0','start')}" } } ],
      worked: { title: "Worked example: a rectangle's perimeter from its diagonal",
        stem: "A rectangular garden is 24 meters long, and a straight path from one corner to the opposite corner is 26 meters long. What is the perimeter of the garden?",
        steps: [
          ["Find the right triangle.", "The path is a diagonal. It is the hypotenuse (26) of a right triangle whose legs are the length (24) and the unknown width."],
          ["Spot the triple.", "24 and 26 are 2 × 12 and 2 × 13, so this is 5-12-13 doubled. The width is 2 × 5 = 10."],
          ["Perimeter.", "2 × (24 + 10) = 68 meters."],
          ["Check.", "10² + 24² = 100 + 576 = 676 = 26². ✓"]] }
    },
    {
      id: "triples", title: "Pythagorean triples: answers in seconds",
      short: "A handful of whole-number right triangles, and their multiples, cover most SAT questions. Spot one and you skip the squaring.",
      body: `<div class="ch-wrap"><table class="ch-data"><thead><tr><th scope="col">Base triple</th><th scope="col">Check</th><th scope="col">One scaled copy to recognize</th></tr></thead><tbody>
<tr><th scope="row">3-4-5</th><td>9 + 16 = 25</td><td style="text-align:left">1.5-2-2.5 (half size)</td></tr>
<tr><th scope="row">5-12-13</th><td>25 + 144 = 169</td><td style="text-align:left">25-60-65 (× 5)</td></tr>
<tr><th scope="row">8-15-17</th><td>64 + 225 = 289</td><td style="text-align:left">40-75-85 (× 5)</td></tr>
<tr><th scope="row">7-24-25</th><td>49 + 576 = 625</td><td style="text-align:left">3.5-12-12.5 (half size)</td></tr>
</tbody></table></div>
<p><b>Why scaled copies still work.</b> If ${M("a² + b² = c²")}, then ${M("(ka)² + (kb)² = k²(a² + b²) = (kc)²")}. Squaring turns the factor k into k² on both sides, so the equation still balances, for whole-number k or not.</p>
<p><b>Look for a common factor.</b> Leg 33 and hypotenuse 55? Both are multiples of 11: dividing gives 3 and 5, so the triangle is 3-4-5 scaled by 11, and the other leg is 4 × 11 = 44. No squaring of 55 needed.</p>
<p><b>Check which side is the hypotenuse.</b> A triple fits only when its largest number is the hypotenuse. Legs 5 and 13 do <i>not</i> make a third side of 12: the hypotenuse is √(25 + 169) = √194 ≈ 13.93.</p>`,
      lab: { type: "explore", title: "Stretch a triple",
        intro: "Pick a base triple and scale it. The shaded triangle is the base triple; the outlined one is the scaled copy.",
        params: [ { k: "k", label: "Scale factor k", min: 0.5, max: 4, step: 0.5, v: 1.5 } ],
        presets: [ ["3-4-5", { t: 0 }], ["5-12-13", { t: 1 }], ["8-15-17", { t: 2 }], ["7-24-25", { t: 3 }] ], init: { t: 0 },
        calc: "const T=[[3,4,5],[5,12,13],[8,15,17],[7,24,25]][t]; const [p,q,r]=T; const sc=150/(q*Math.max(k,1)); return {p,q,r,sc};",
        read: [ ["k1", "${fmt(k*p)} - ${fmt(k*q)} - ${fmt(k*r)}"] ],
        note: "(${fmt(k)}·${p})² + (${fmt(k)}·${q})² = ${fmt(k*k)}·(${p*p} + ${q*q}) = ${fmt(k*k*r*r)} = (${fmt(k*r)})². Still a right triangle.",
        svg: { w: 320, h: 220, alt: "Scaled right triangle over the original", t: "${G([[40,200],[40+p*sc,200],[40,200-q*sc]],'ch-fillB')}${G([[40,200],[40+k*p*sc,200],[40,200-k*q*sc]],'ch-tri')}${T(40+k*p*sc/2,214,fmt(k*p),'k1','middle')}${T(34,200-k*q*sc/2,fmt(k*q),'k1','end')}${T(46+k*p*sc/2,196-k*q*sc/2,fmt(k*r),'k0','start')}" } },
      labs: [ { type: "sort", title: "Whole number or not?", intro: "Find the missing side x in your head. Is it a whole-number triple, or not?", bins: ["Whole number", "Not a whole number"],
        items: [
          ["Legs 21 and 28. Hypotenuse x?", 0, "Divide by 7: 3 and 4, so x = 5 × 7 = 35."],
          ["Leg 27, hypotenuse 45. Other leg x?", 0, "Divide by 9: 3 and 5, so the other leg is 4 × 9 = 36."],
          ["Legs 12 and 13. Hypotenuse x?", 1, "Both are legs, so it's not 5-12-13: x = √(144 + 169) = √313."],
          ["Leg 30, hypotenuse 50. Other leg x?", 0, "Divide by 10: 3 and 5, so 4 × 10 = 40."],
          ["Legs 8 and 17. Hypotenuse x?", 1, "64 + 289 = 353, so x = √353. (8-15-17 would need 17 as the hypotenuse.)"],
          ["Legs 18 and 24. Hypotenuse x?", 0, "Divide by 6: 3 and 4, so x = 5 × 6 = 30."]
        ] } ]
    },
    {
      id: "special", title: "The two special triangles",
      short: "Learn the side patterns once; they are on the reference sheet too.",
      body: `${TABLE}<p><b>Where 45-45-90 comes from.</b> Cut a square along its diagonal. Each half has two equal legs (the sides of the square) and two 45° angles. With legs ${M("x")}, Pythagoras gives ${M("x² + x² = 2x²")}, so the hypotenuse is ${M("x√2")}. A square with side 5 has diagonal ${M("5√2")}.</p>
<p><b>Where 30-60-90 comes from.</b> Cut an equilateral triangle with side ${M("2x")} down the middle. Each half has hypotenuse ${M("2x")}, short leg ${M("x")} (half the base), and height ${M("√(4x² − x²) = x√3")}. The short leg is always across from the 30° angle, and the hypotenuse is always twice the short leg.</p>
<p>Always find the short leg first in a 30-60-90 triangle. From there, multiply by 2 for the hypotenuse or by ${M("√3")} for the long leg.</p>
<p><b>The bridge to trigonometry.</b> The two special triangles give the exact trig values the SAT expects you to know. Draw the 1 : 1 : √2 or 1 : √3 : 2 triangle and read the ratio off it.</p>
<div class="ch-wrap"><table class="ch-data"><thead><tr><th scope="col">Angle</th><th scope="col">sin</th><th scope="col">cos</th><th scope="col">tan</th></tr></thead><tbody>
<tr><th scope="row">30°</th><td>1/2</td><td>√3/2</td><td>√3/3</td></tr>
<tr><th scope="row">45°</th><td>√2/2</td><td>√2/2</td><td>1</td></tr>
<tr><th scope="row">60°</th><td>√3/2</td><td>1/2</td><td>√3</td></tr>
</tbody></table></div>`,
      lab: { type: "steps", title: "Special triangle walkthrough",
        intro: "Step through each one.",
        sets: [
          { name: "45-45-90, hypotenuse 10", steps: [
            ["Hypotenuse = leg × √2", "So leg = 10 / √2."],
            ["10 / √2 = 10√2 / 2 = 5√2", "Both legs are 5√2."]] },
          { name: "30-60-90, hypotenuse 14", steps: [
            ["Hypotenuse = 2 × short leg", "Short leg = 7."],
            ["Long leg = short leg × √3", "Long leg = 7√3."]] },
          { name: "30-60-90, long leg 12", steps: [
            ["Long leg = short leg × √3", "So short leg = 12 / √3."],
            ["12 / √3 = 12√3 / 3 = 4√3", "Short leg 4√3."],
            ["Hypotenuse = 2 × 4√3 = 8√3", "Always go through the short leg."]] }
        ] },
      worked: { title: "Worked example: equilateral triangle area",
        stem: "An equilateral triangle has sides of length 10. What is its area?",
        steps: [
          ["Drop the height.", "It splits the base into 5 and 5 and makes two 30-60-90 triangles."],
          ["Height.", "The short leg is 5, so the height (long leg) is 5√3."],
          ["Area.", "½ × 10 × 5√3 = 25√3."],
          ["The general formula.", "Doing the same with side s gives height (s/2)√3 and area ½ · s · (s/2)√3 = s²√3/4. Check: 10²√3/4 = 25√3. ✓"]] },
      labs: [ { type: "explore", title: "Exact-ratio solver",
        intro: "Choose the triangle and which side you know. The other sides follow from the ratios.",
        params: [ { k: "g", label: "Given length", min: 1, max: 20, v: 6 } ],
        presets: [ ["45-45-90: leg given", { m: 0 }], ["45-45-90: hypotenuse given", { m: 1 }], ["30-60-90: short leg given", { m: 2 }], ["30-60-90: hypotenuse given", { m: 3 }] ], init: { m: 0 },
        calc: "const r2=Math.SQRT2, r3=Math.sqrt(3); let s1,s2,h,lab,e; if(m===0){s1=g;s2=g;h=g*r2; e=['leg = '+g,'leg = '+g,'hyp = '+g+'√2'];} else if(m===1){s1=g/r2;s2=s1;h=g; e=['leg = '+(g%2===0?(g/2)+'√2':g+'/√2'),'leg = same','hyp = '+g];} else if(m===2){s1=g;s2=g*r3;h=2*g; e=['short = '+g,'long = '+g+'√3','hyp = '+2*g];} else {s1=g/2;s2=g/2*r3;h=g; e=['short = '+fmt(g/2),'long = '+fmt(g/2)+'√3','hyp = '+g];} const sc=140/Math.max(s1,s2); return {s1,s2,h,e,sc,tri:m<2?'45°-45°-90°':'30°-60°-90°'};",
        read: [ ["k1", "${e[0]}"], ["k1", "${e[1]}"], ["k0", "${e[2]}"] ],
        note: "${m===0?'Leg × √2 = hypotenuse: '+g+'√2 ≈ '+fmt(h)+'.':m===1?'Hypotenuse ÷ √2 = leg. Multiply top and bottom by √2: '+g+'√2/2 ≈ '+fmt(s1)+'.':m===2?'Short leg x = '+g+': long leg x√3 ≈ '+fmt(s2)+', hypotenuse 2x = '+h+'.':'Hypotenuse 2x = '+g+', so x = '+fmt(g/2)+' and the long leg is x√3 ≈ '+fmt(s2)+'.'} Area = ${fmt(s1*s2/2)}.",
        svg: { w: 320, h: 220, alt: "Special right triangle with its side ratios", t: "${G([[40,200],[40+s2*sc,200],[40,200-s1*sc]],'ch-tri')}${R(40,188,12,12,'ch-aux')}${T(40+s2*sc/2,215,m<2?'leg':'long leg (x√3)','k1','middle')}${T(34,200-s1*sc/2,m<2?'leg':'short (x)','k1','end')}${T(48+s2*sc/2,192-s1*sc/2,m<2?'hyp (leg·√2)':'hyp (2x)','k0','start')}${T(40+s2*sc-40,196,m<2?'45°':'30°','','start')}${T(46,200-s1*sc+22,m<2?'45°':'60°','','start')}" } } ]
    },
    {
      id: "distance", title: "Distance in the coordinate plane",
      short: "Draw the right triangle: horizontal gap and vertical gap are the legs.",
      body: `<p>Any two points on a grid can be joined by a slanted segment. Drop straight down from one and straight across from the other, and you get a right triangle whose legs are the horizontal gap and the vertical gap. The distance is the hypotenuse.</p>
<p>From ${M("(1, −3)")} to ${M("(6, 9)")}: the gaps are ${M("6 − 1 = 5")} and ${M("9 − (−3) = 12")}, so the distance is ${M("√(25 + 144) = 13")}. Watch the signs when a coordinate is negative; the gap is always the bigger value minus the smaller one.</p>
<p>The same idea finds the diagonal of a box. A box 2 by 3 by 6 has a floor diagonal of ${M("√(4 + 9) = √13")}, and the space diagonal from one corner to the far opposite corner is ${M("√(13 + 36) = 7")}. In one step: ${M("√(l² + w² + h²)")}.</p>`,
      worked: { title: "Worked example: is it a right triangle?",
        stem: "Points A(1, 1), B(4, 5) and C(8, 2) form a triangle. Is angle B a right angle?",
        steps: [
          ["Find the sides with the distance idea.", "AB: legs 3 and 4, so AB = 5. BC: legs 4 and 3, so BC = 5. AC: legs 7 and 1, so AC = √50."],
          ["Test the converse.", "AB² + BC² = 25 + 25 = 50 = AC². So the angle opposite AC, which is angle B, is 90°."],
          ["A second check with slopes.", "Slope AB = 4/3, slope BC = −3/4. They multiply to −1, so the sides are perpendicular. ✓"],
          ["Bonus.", "AB = BC = 5, so this is a 45-45-90 triangle: AC should be 5√2 = √50. ✓"]] }
    },
    {
      id: "sat", title: "How the SAT makes it harder",
      short: "Radicals in the answers, triangles hidden inside other shapes, and two-step chains.",
      body: `<ul><li><b>Answers with radicals.</b> Simplify by pulling out square factors: ${M("√72 = √(36 × 2) = 6√2")}. To clear a root from the bottom, multiply top and bottom by it: ${M("8/√2 = 8√2/2 = 4√2")}.</li>
<li><b>Hidden triangles.</b> A rectangle's diagonal, a rhombus's halves, the height of an isosceles triangle, a plank against a fence. Draw the right angle in yourself.</li>
<li><b>Chains.</b> Find one side with Pythagoras, then use it in an area, a perimeter or a second triangle.</li>
<li><b>Multiplying versus dividing by √2.</b> Leg to hypotenuse: multiply. Hypotenuse to leg: divide. Check that the hypotenuse came out longest.</li>
<li><b>Angles given instead of sides.</b> A 60° angle in a right triangle tells you it is a 30-60-90; two equal legs tell you it is a 45-45-90.</li></ul>`,
      worked: { title: "Worked example: a plank slips",
        stem: "A 10-foot plank leans against a fence, with its bottom end 6 feet from the fence on level ground. The top end slips 2 feet down the fence. How far is the bottom end from the fence now?",
        steps: [
          ["First position.", `Height on the fence: ${M("√(100 − 36) = √64 = 8")} feet (a 6-8-10 triple).`],
          ["Slip.", "The top is now at 8 − 2 = 6 feet."],
          ["New distance.", `${M("√(100 − 36) = 8")} feet. The legs have simply swapped.`],
          ["Answer.", "8 feet. The bottom moved 2 feet out while the top slid 2 feet down, which only happens because the triangle flipped from 6-8 to 8-6."]] }
    },
    {
      id: "timing", title: "Timing and the calculator",
      short: "Spot triples first, then square by hand or in Desmos. Check the hypotenuse is longest.",
      body: `<p>Before squaring anything, check whether two sides match a triple or a multiple of one. That can turn a 40-second question into a 10-second one.</p>
<p>For ugly numbers, type the whole thing into Desmos, such as ${M("√(17.5² − 10.5²)")}, which returns 14. If the choices have radicals, Desmos can still help: compute the decimal of your answer and of each choice and match them.</p>
<p>Finish with a sense check: the hypotenuse is the longest side, and in a 30-60-90 the long leg is about 1.73 times the short leg while the hypotenuse is exactly twice it.</p>`
    }
  ],
  check: [
    { lvl: "Easy", stem: "A right triangle has legs of length 20 and 48. What is the length of the hypotenuse?", num: 52,
      exp: "20² + 48² = 400 + 2304 = 2704, and √2704 = 52. (It's 4 times a 5-12-13 triangle.)" },
    { lvl: "Easy", stem: "A square has sides of length 7. What is the length of its diagonal?", choices: ["7√2", "14", "7√3", "49"], answer: 0,
      why: ["The diagonal is the hypotenuse of a 45-45-90 triangle with legs 7.", "That adds the two sides.", "That's the 30-60-90 pattern.", "That's the area."] },
    { lvl: "Medium", stem: "In a 30°-60°-90° triangle, the hypotenuse has length 18. What is the length of the longer leg?", choices: ["9√3", "9", "18√3", "6√3"], answer: 0,
      why: ["Short leg 9, long leg 9√3.", "That's the shorter leg.", "That multiplies the hypotenuse by √3.", "That divides 18 by 3 instead of 2."] },
    { lvl: "Medium", stem: "What is the distance between the points (−2, 1) and (4, 9)?", num: 10,
      exp: "The horizontal gap is 6 and the vertical gap is 8, so √(36 + 64) = 10." },
    { lvl: "Medium", stem: "A right triangle has a hypotenuse of 29 and one leg of 20. What is the length of the other leg?", num: 21,
      exp: "29² − 20² = 841 − 400 = 441, and √441 = 21." },
    { lvl: "Medium", stem: "Which set of side lengths forms a right triangle?", choices: ["9, 12 and 15", "5, 11 and 12", "4, 6 and 8", "7, 9 and 11"], answer: 0,
      why: ["81 + 144 = 225 = 15², so it's a right triangle (3 times 3-4-5).", "25 + 121 = 146, which is close to 144 but not equal.", "16 + 36 = 52, not 64.", "49 + 81 = 130, not 121."] },
    { lvl: "Hard", stem: "An equilateral triangle has a height of 6√3. What is its area?", choices: ["36√3", "72√3", "18√3", "27√3"], answer: 0,
      why: ["The height is the long leg of a 30-60-90 triangle, so the short leg is 6 and each side is 12. Area ½ × 12 × 6√3 = 36√3.", "This finds the side, 12, but forgets the ½.", "This uses half the side, 6, as the base.", "This treats the height, 6√3, as the side length."] },
    { lvl: "Hard", stem: "A rectangular box is 3 inches wide, 4 inches long and 12 inches tall. What is the length, in inches, of a straight rod that runs from one bottom corner to the opposite top corner?", num: 13,
      exp: "The floor diagonal is √(9 + 16) = 5. The rod is the hypotenuse of a right triangle with legs 5 and 12, so it is 13. In one step: √(9 + 16 + 144) = √169 = 13." }
  ],
  takeaway: "Find the right angle, name the hypotenuse, then use a² + b² = c² (subtract when you want a leg). Spot triples to save time. In a 45-45-90 multiply a leg by √2; in a 30-60-90 work through the short leg. Any distance on a grid or across a box is a hypotenuse."
};
