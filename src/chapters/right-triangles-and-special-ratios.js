// Chapter: Right triangles and special ratios (Math, Unit 4: Geometry and Trigonometry, chapter 4). Drawn by assets/chapter.js.
// All wording and examples are original to this site.
const M = (s) => `<span class="ls-math">${s}</span>`;

const TABLE = `<div class="ch-wrap"><table class="ch-data"><thead><tr><th scope="col">Triangle</th><th scope="col">Short leg</th><th scope="col">Other leg</th><th scope="col">Hypotenuse</th></tr></thead>
<tbody><tr><th scope="row">45°-45°-90°</th><td>${M("x")}</td><td>${M("x")}</td><td>${M("x√2")}</td></tr>
<tr><th scope="row">30°-60°-90°</th><td>${M("x")}</td><td>${M("x√3")}</td><td>${M("2x")}</td></tr></tbody></table></div>`;

module.exports = {
  h1: "Right triangles and special ratios",
  unit: "Math · Unit 4: Geometry and Trigonometry · Chapter 4",
  minutes: 17,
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
<p><b>Triples worth knowing.</b> Some right triangles have whole-number sides: 3-4-5, 5-12-13, 8-15-17 and 7-24-25 are the common ones. Any multiple works too: 6-8-10, 15-20-25, 10-24-26. If the two legs of a right triangle are 16 and 30, notice it is 2 × (8-15-17), and the hypotenuse is 34 with no squaring at all.</p>
<p><b>It works backward.</b> If ${M("a² + b² = c²")} for the three sides, the triangle has a right angle. If ${M("a² + b²")} is bigger than ${M("c²")}, the largest angle is acute; if smaller, it is obtuse.</p>`,
      trap: { title: "Trap: adding when you should subtract", html: `<p>If the hypotenuse is given, the missing side is a leg: ${M("b² = c² − a²")}. <span class="ch-no">Wrong:</span> ${M("11² + 61²")}, which gives a side longer than the hypotenuse.</p>` }
    },
    {
      id: "special", title: "The two special triangles",
      short: "Learn the side patterns once; they are on the reference sheet too.",
      body: `${TABLE}<p><b>Where 45-45-90 comes from.</b> Cut a square along its diagonal. Each half has two equal legs (the sides of the square) and two 45° angles. With legs ${M("x")}, Pythagoras gives ${M("x² + x² = 2x²")}, so the hypotenuse is ${M("x√2")}. A square with side 5 has diagonal ${M("5√2")}.</p>
<p><b>Where 30-60-90 comes from.</b> Cut an equilateral triangle with side ${M("2x")} down the middle. Each half has hypotenuse ${M("2x")}, short leg ${M("x")} (half the base), and height ${M("√(4x² − x²) = x√3")}. The short leg is always across from the 30° angle, and the hypotenuse is always twice the short leg.</p>
<p>Always find the short leg first in a 30-60-90 triangle. From there, multiply by 2 for the hypotenuse or by ${M("√3")} for the long leg.</p>`,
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
          ["Area.", "½ × 10 × 5√3 = 25√3."]] }
    },
    {
      id: "distance", title: "Distance in the coordinate plane",
      short: "Draw the right triangle: horizontal gap and vertical gap are the legs.",
      body: `<p>Any two points on a grid can be joined by a slanted segment. Drop straight down from one and straight across from the other, and you get a right triangle whose legs are the horizontal gap and the vertical gap. The distance is the hypotenuse.</p>
<p>From ${M("(1, −3)")} to ${M("(6, 9)")}: the gaps are ${M("6 − 1 = 5")} and ${M("9 − (−3) = 12")}, so the distance is ${M("√(25 + 144) = 13")}. Watch the signs when a coordinate is negative; the gap is always the bigger value minus the smaller one.</p>
<p>The same idea finds the diagonal of a box. A box 2 by 3 by 6 has a floor diagonal of ${M("√(4 + 9) = √13")}, and the space diagonal from one corner to the far opposite corner is ${M("√(13 + 36) = 7")}. In one step: ${M("√(l² + w² + h²)")}.</p>`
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
    { lvl: "Hard", stem: "An equilateral triangle has a height of 6√3. What is its area?", choices: ["36√3", "72√3", "18√3", "27√3"], answer: 0,
      why: ["The height is the long leg of a 30-60-90 triangle, so the short leg is 6 and each side is 12. Area ½ × 12 × 6√3 = 36√3.", "This finds the side, 12, but forgets the ½.", "This uses half the side, 6, as the base.", "This treats the height, 6√3, as the side length."] },
    { lvl: "Medium", stem: "Which set of side lengths forms a right triangle?", choices: ["9, 12 and 15", "5, 11 and 12", "4, 6 and 8", "7, 9 and 11"], answer: 0,
      why: ["81 + 144 = 225 = 15², so it's a right triangle (3 times 3-4-5).", "25 + 121 = 146, which is close to 144 but not equal.", "16 + 36 = 52, not 64.", "49 + 81 = 130, not 121."] },
    { lvl: "Hard", stem: "A rectangular box is 3 inches wide, 4 inches long and 12 inches tall. What is the length, in inches, of a straight rod that runs from one bottom corner to the opposite top corner?", num: 13,
      exp: "The floor diagonal is √(9 + 16) = 5. The rod is the hypotenuse of a right triangle with legs 5 and 12, so it is 13. In one step: √(9 + 16 + 144) = √169 = 13." }
  ],
  takeaway: "Find the right angle, name the hypotenuse, then use a² + b² = c² (subtract when you want a leg). Spot triples to save time. In a 45-45-90 multiply a leg by √2; in a 30-60-90 work through the short leg. Any distance on a grid or across a box is a hypotenuse."
};
