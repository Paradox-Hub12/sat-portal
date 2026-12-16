// Chapter: Circles, radians and circle equations (Math, Unit 4: Geometry and Trigonometry, chapter 6). Drawn by assets/chapter.js.
// All wording and examples are original to this site.
const M = (s) => `<span class="ls-math">${s}</span>`;

module.exports = {
  h1: "Circles, radians and circle equations",
  unit: "Math · Unit 4: Geometry and Trigonometry · Chapter 6",
  minutes: 12,
  lesson: "circles",
  intro: "Circle questions come in three kinds: pieces of a circle (arcs and sectors), angles (including radians), and circles on a graph. One idea runs through the first two: a part of the circle is a fraction of the whole.",
  inShort: [
    "Circumference 2πr, area πr². An arc or sector is (angle / 360°) of the whole.",
    "π radians = 180°. Arc length = r × θ when θ is in radians.",
    "(x − h)² + (y − k)² = r² has center (h, k) and radius r. Complete the square to get there."
  ],
  keys: [
    { big: "θ/360", t: "Part of the circle", d: "Arcs and sectors are fractions." },
    { big: "π = 180°", t: "Radians", d: "Convert by multiplying." },
    { big: "(h, k), r", t: "Circle equation", d: "Watch the signs." }
  ],
  sections: [
    {
      id: "parts", title: "Arcs and sectors",
      short: "Fraction of the circle = central angle / 360°. Use it on circumference or area.",
      body: `<p>Radius 9 and an 80° central angle is ${M("80/360 = 2/9")} of the circle. Arc length ${M("2/9 × 18π = 4π")}. Sector area ${M("2/9 × 81π = 18π")}.</p>
<p>An inscribed angle (vertex on the circle) is half the central angle on the same arc. An angle inscribed in a half circle is 90°, and a tangent line meets the radius at 90°.</p>`
    },
    {
      id: "radians", title: "Radians",
      short: "π radians = 180°. Multiply by 180/π to get degrees, by π/180 to get radians.",
      body: `<p>${M("5π/6")} radians is ${M("5/6 × 180 = 150°")}. 210° is ${M("210 × π/180 = 7π/6")} radians.</p>
<p>In radians, arc length is just ${M("s = rθ")}: radius 5 and ${M("θ = 2")} gives an arc of 10.</p>`
    },
    {
      id: "equation", title: "Circle equations",
      short: "Center (h, k) and radius r. The signs inside the parentheses flip.",
      body: `<p>${M("(x + 6)² + (y − 1)² = 16")} has center ${M("(−6, 1)")} and radius 4.</p>`,
      lab: { type: "steps", title: "Complete-the-square walkthrough",
        intro: "Rewrite x² + y² + 8x − 4y = 5 in center-radius form.",
        sets: [
          { name: "x terms", steps: [
            ["x² + 8x", "Half of 8 is 4; 4² = 16."],
            ["x² + 8x + 16 = (x + 4)²", "Add 16 to both sides."]] },
          { name: "y terms", steps: [
            ["y² − 4y", "Half of −4 is −2; (−2)² = 4."],
            ["y² − 4y + 4 = (y − 2)²", "Add 4 to both sides."]] },
          { name: "Finish", steps: [
            ["(x + 4)² + (y − 2)² = 5 + 16 + 4 = 25", "r² = 25."],
            ["Center (−4, 2), radius 5", "Don't forget the signs flip."]] }
        ] },
      trap: { title: "Trap: r² is not r", html: `<p>In ${M("(x − 2)² + y² = 49")}, the radius is 7. <span class="ch-no">Wrong:</span> radius 49. And after completing the square, add the same numbers to the right side.</p>` }
    }
  ],
  check: [
    { lvl: "Easy", stem: "A circle has a radius of 11. What is its circumference?", choices: ["22π", "121π", "11π", "44π"], answer: 0,
      why: ["2πr = 22π.", "That's the area.", "That's πr, missing the 2.", "That's twice the circumference."] },
    { lvl: "Easy", stem: "What are the center and radius of the circle (x + 1)² + (y − 5)² = 36?", choices: ["Center (−1, 5), radius 6", "Center (1, −5), radius 6", "Center (−1, 5), radius 36", "Center (1, 5), radius 18"], answer: 0,
      why: ["The signs flip, and r = √36 = 6.", "Those signs weren't flipped.", "36 is r², not r.", "The x sign wasn't flipped, since x + 1 means x = −1, and 18 is half of 36, not its square root."] },
    { lvl: "Medium", stem: "A sector of a circle with radius 6 has a central angle of 120°. What is the area of the sector?", choices: ["12π", "4π", "18π", "36π"], answer: 0,
      why: ["120/360 × 36π = 12π.", "That's the arc length.", "That's half the circle.", "That's the whole circle."] },
    { lvl: "Medium", stem: "How many degrees are in an angle of 3π/4 radians?", num: 135,
      exp: "3/4 × 180 = 135." },
    { lvl: "Medium", stem: "An inscribed angle in a circle intercepts an arc of 110°. What is the measure of the inscribed angle, in degrees?", num: 55,
      exp: "An inscribed angle is half its arc: 110 ÷ 2 = 55." },
    { lvl: "Hard", stem: "The equation x² + y² − 10x + 2y + 1 = 0 defines a circle in the xy-plane. What is the radius of the circle?", num: 5,
      exp: "(x − 5)² + (y + 1)² = −1 + 25 + 1 = 25, so the radius is 5." }
  ],
  takeaway: "Treat arcs and sectors as fractions of the circle, convert with π radians = 180°, and read circle equations as center (h, k) with flipped signs and radius √(right side). Complete the square when the equation is expanded."
};
