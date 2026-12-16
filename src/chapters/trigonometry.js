// Chapter: Trigonometry, SOH-CAH-TOA (Math, Unit 4: Geometry and Trigonometry, chapter 5). Drawn by assets/chapter.js.
// All wording and examples are original to this site.
const M = (s) => `<span class="ls-math">${s}</span>`;

module.exports = {
  h1: "Trigonometry: SOH-CAH-TOA",
  unit: "Math · Unit 4: Geometry and Trigonometry · Chapter 5",
  minutes: 11,
  lesson: "right-triangles-and-trigonometry",
  next: ["circles", "Circles, radians and circle equations"],
  intro: "Most SAT trigonometry stays inside right triangles (the rest, radians and arcs, is in the Circles chapter). You need three ratios, the habit of labeling sides from the angle you're using, and one identity that connects sine and cosine.",
  inShort: [
    "sin = opposite / hypotenuse, cos = adjacent / hypotenuse, tan = opposite / adjacent (SOH-CAH-TOA).",
    "Label opposite and adjacent from the angle in the question; they swap for the other acute angle.",
    "The two acute angles add to 90°, so sin x° = cos(90 − x)°."
  ],
  keys: [
    { big: "SOH", t: "Sine", d: "Opposite over hypotenuse." },
    { big: "CAH", t: "Cosine", d: "Adjacent over hypotenuse." },
    { big: "TOA", t: "Tangent", d: "Opposite over adjacent." }
  ],
  sections: [
    {
      id: "ratios", title: "The three ratios",
      short: "Stand at the angle. The side across from you is opposite; the leg touching you is adjacent.",
      body: `<p>Take a right triangle with legs 33 and 56 and hypotenuse 65. For angle ${M("K")}, across from the side of length 33:</p>
<ul><li>${M("sin K = 33/65")}</li><li>${M("cos K = 56/65")}</li><li>${M("tan K = 33/56")}</li></ul>
<p>For the other acute angle, opposite and adjacent swap, so its sine is ${M("56/65")}.</p>`,
      trap: { title: "Trap: labeling from the wrong angle", html: `<p>\"Opposite\" depends on which angle you're standing at. <span class="ch-no">Wrong:</span> using the same opposite side for both acute angles. The hypotenuse is the only side that never changes.</p>` }
    },
    {
      id: "sides", title: "Finding missing sides",
      short: "Pick the ratio that uses the side you know and the side you want.",
      body: `<p>Hypotenuse 26 and an angle of 30°: the side opposite is ${M("26 · sin 30° = 26 · ½ = 13")}.</p>`,
      lab: { type: "steps", title: "Missing side walkthrough",
        intro: "Step through each one.",
        sets: [
          { name: "From cosine", steps: [
            ["Right angle at C, AC = 24, cos A = 0.6", "AC is adjacent to A, so 24 / AB = 0.6."],
            ["AB = 24 / 0.6 = 40", "Now find BC with Pythagoras."],
            ["BC = √(1600 − 576) = 32", "Check: sin A = 32/40 = 0.8."]] },
          { name: "From tangent", steps: [
            ["tan B = 20/99", "Opposite 20, adjacent 99."],
            ["Hypotenuse = √(400 + 9801) = 101", "So cos B = 99/101."]] }
        ] }
    },
    {
      id: "cofunction", title: "Sine and cosine of complementary angles",
      short: "sin x° = cos(90 − x)°. The SAT loves to test this.",
      body: `<p>The two acute angles of a right triangle add to 90°, and the side opposite one is adjacent to the other. So ${M("sin 25° = cos 65°")}.</p>`,
      worked: { title: "Worked example: complementary angles",
        stem: "In right triangle ABC with right angle C, sin A = 0.42. What is cos B?",
        steps: [
          ["A and B add to 90°.", "So they are complementary."],
          ["The side opposite A is adjacent to B.", "sin A and cos B use the same two sides."],
          ["Answer.", "cos B = 0.42."]] }
    }
  ],
  check: [
    { lvl: "Easy", stem: "A right triangle has legs 20 and 21 and hypotenuse 29. Angle P is across from the side of length 20. What is sin P?", choices: ["20/29", "21/29", "20/21", "29/20"], answer: 0,
      why: ["Opposite over hypotenuse.", "That's cos P.", "That's tan P.", "That's hypotenuse over opposite, upside down."] },
    { lvl: "Easy", stem: "If sin(x°) = cos(25°) and 0 < x < 90, what is the value of x?", num: 65,
      exp: "sin x° = cos(90 − x)°, so 90 − x = 25 and x = 65." },
    { lvl: "Medium", stem: "In a right triangle, tan B = 28/45. What is cos B?", choices: ["45/53", "28/53", "45/28", "28/45"], answer: 0,
      why: ["Hypotenuse √(784 + 2025) = 53, and cos is adjacent/hypotenuse.", "That's sin B.", "That's adjacent over opposite.", "That's tan B."] },
    { lvl: "Medium", stem: "A right triangle has a hypotenuse of 30 and one angle of 30°. What is the length of the side opposite the 30° angle?", num: 15,
      exp: "sin 30° = ½, so the side is 30 × ½ = 15." },
    { lvl: "Medium", stem: "In right triangle RST, angle T is the right angle and sin R = 0.28. What is cos S?", num: 0.28,
      exp: "R and S are complementary, so cos S = sin R = 0.28." },
    { lvl: "Hard", stem: "In right triangle ABC, angle C is the right angle, AC = 16 and cos A = 0.8. What is the length of BC?", num: 12,
      exp: "cos A = AC/AB, so AB = 16/0.8 = 20. Then BC = √(20² − 16²) = 12." }
  ],
  takeaway: "Label sides from the angle in the question, then use SOH-CAH-TOA. Pick the ratio that links what you know to what you want, and remember sin x° = cos(90 − x)°."
};
