// Chapter: Trigonometry, SOH-CAH-TOA (Math, Unit 4: Geometry and Trigonometry, chapter 5). Drawn by assets/chapter.js.
// All wording and examples are original to this site.
const M = (s) => `<span class="ls-math">${s}</span>`;

const VALUES = `<div class="ch-wrap"><table class="ch-data"><thead><tr><th scope="col">Angle</th><th scope="col">sin</th><th scope="col">cos</th><th scope="col">tan</th></tr></thead>
<tbody><tr><th scope="row">30°</th><td>${M("1/2")}</td><td>${M("√3/2")}</td><td>${M("1/√3")}</td></tr>
<tr><th scope="row">45°</th><td>${M("√2/2")}</td><td>${M("√2/2")}</td><td>${M("1")}</td></tr>
<tr><th scope="row">60°</th><td>${M("√3/2")}</td><td>${M("1/2")}</td><td>${M("√3")}</td></tr></tbody></table></div>`;

module.exports = {
  h1: "Trigonometry: SOH-CAH-TOA",
  unit: "Math · Unit 4: Geometry and Trigonometry · Chapter 5",
  minutes: 17,
  lesson: "right-triangles-and-trigonometry",
  next: ["circles", "Circles, radians and circle equations"],
  intro: "Most SAT trigonometry stays inside right triangles (the rest, radians and arcs, is in the Circles chapter). You need to understand why the three ratios work, the habit of labeling sides from the angle you're using, a handful of exact values, and two facts that connect sine and cosine. This chapter covers each from zero.",
  inShort: [
    "sin = opposite / hypotenuse, cos = adjacent / hypotenuse, tan = opposite / adjacent (SOH-CAH-TOA).",
    "Label opposite and adjacent from the angle in the question; they swap for the other acute angle.",
    "The two acute angles add to 90°, so sin x° = cos(90 − x)°.",
    "Know sin and cos of 30°, 45° and 60° from the special triangles.",
    "sin²x + cos²x = 1, and tan x = sin x / cos x."
  ],
  keys: [
    { big: "SOH", t: "Sine", d: "Opposite over hypotenuse." },
    { big: "CAH", t: "Cosine", d: "Adjacent over hypotenuse." },
    { big: "TOA", t: "Tangent", d: "Opposite over adjacent." }
  ],
  sections: [
    {
      id: "why", title: "Why trigonometry works",
      short: "Every right triangle with the same acute angle has the same shape, so its side ratios are fixed.",
      body: `<p>Draw two right triangles that both have a ${M("35°")} angle. They might be different sizes, but they have the same three angles, so they are similar (the previous chapters showed why). Similar triangles keep the same side ratios. So in <i>every</i> right triangle with a 35° angle, the side across from that angle divided by the hypotenuse is the same number, about 0.574.</p>
<p>That fixed number has a name: the <b>sine</b> of 35°. Cosine and tangent are the other two ratios. Trigonometry is just a way to name these ratios so you can go from an angle to a side, or from two sides to an angle, without measuring anything.</p>
<p>On the SAT, trig questions are usually short. The challenge is setting up the right ratio, which comes down to labeling the sides correctly.</p>`
    },
    {
      id: "ratios", title: "The three ratios",
      short: "Stand at the angle. The side across from you is opposite; the leg touching you is adjacent.",
      body: `<p>Imagine standing at one acute angle of a right triangle. The side across the triangle from you is the <b>opposite</b> side. The leg that touches your corner is the <b>adjacent</b> side. The longest side, across from the right angle, is always the <b>hypotenuse</b>. Then:</p>
<ul><li><b>SOH:</b> ${M("sin = opposite / hypotenuse")}</li><li><b>CAH:</b> ${M("cos = adjacent / hypotenuse")}</li><li><b>TOA:</b> ${M("tan = opposite / adjacent")}</li></ul>
<p>Take a right triangle with legs 33 and 56 and hypotenuse 65. For angle ${M("K")}, across from the side of length 33: ${M("sin K = 33/65")}, ${M("cos K = 56/65")} and ${M("tan K = 33/56")}. For the other acute angle, opposite and adjacent swap, so its sine is ${M("56/65")}.</p>
<p>Because the hypotenuse is the longest side, sine and cosine of an acute angle are always between 0 and 1. Tangent can be any positive number.</p>
<figure class="ch-fig" style="margin:12px 0"><svg viewBox="0 0 320 200" width="320" style="max-width:100%;height:auto" role="img" aria-label="A right triangle with angle K at the bottom left. The side across from K is labeled opposite, 33. The leg touching K is adjacent, 56. The longest side is the hypotenuse, 65."><g stroke="currentColor" stroke-width="2" fill="none" stroke-linecap="round" stroke-linejoin="round"><polygon points="40,170 264,170 264,38"/><polyline points="252,170 252,158 264,158" stroke-width="1.5"/><path d="M 74,170 A 34 34 0 0 0 69.3,152.7" stroke-width="1.5"/></g><g fill="currentColor" font-size="12" font-family="inherit"><text x="24" y="182">K</text><text x="82" y="164" font-size="11">angle K</text><text x="120" y="190">adjacent = 56</text><text x="270" y="108">opposite</text><text x="270" y="123">= 33</text><text x="92.0" y="92.0" transform="rotate(-30.5 92.0 92.0)">hypotenuse = 65</text></g></svg><figcaption style="font-size:.85rem;opacity:.75">Stand at angle K: the side across from you is opposite, the leg touching you is adjacent. sin K = 33/65, cos K = 56/65, tan K = 33/56.</figcaption></figure>`,
      trap: { title: "Trap: labeling from the wrong angle", html: `<p>\"Opposite\" depends on which angle you're standing at. <span class="ch-no">Wrong:</span> using the same opposite side for both acute angles. The hypotenuse is the only side that never changes.</p>` }
    },
    {
      id: "sides", title: "Finding missing sides",
      short: "Pick the ratio that uses the side you know and the side you want.",
      body: `<p>Write down the angle, the side you know and the side you want. Name each as opposite, adjacent or hypotenuse. The pair tells you the ratio: opposite and hypotenuse means sine, adjacent and hypotenuse means cosine, opposite and adjacent means tangent.</p>
<p>Hypotenuse 26 and an angle of 30°: the side opposite is ${M("26 · sin 30° = 26 · ½ = 13")}. If the unknown is on the bottom of the fraction, as in ${M("cos 40° = 9 / x")}, solve with ${M("x = 9 / cos 40°")}.</p>
<p>Often you're given a ratio instead of an angle. If ${M("cos A = 12/13")}, picture a triangle with adjacent side 12 and hypotenuse 13. The opposite side is ${M("√(169 − 144) = 5")}, so ${M("sin A = 5/13")} and ${M("tan A = 5/12")}. The real triangle may be bigger, but the ratios are the same.</p>`,
      lab: { type: "steps", title: "Missing side walkthrough",
        intro: "Step through each one.",
        sets: [
          { name: "From cosine", steps: [
            ["Right angle at C, AC = 24, cos A = 0.6", "AC is adjacent to A, so 24 / AB = 0.6."],
            ["AB = 24 / 0.6 = 40", "Now find BC with Pythagoras."],
            ["BC = √(1600 − 576) = 32", "Check: sin A = 32/40 = 0.8."]] },
          { name: "From tangent", steps: [
            ["tan B = 20/99", "Opposite 20, adjacent 99."],
            ["Hypotenuse = √(400 + 9801) = 101", "So cos B = 99/101."]] },
          { name: "From an angle, in context", steps: [
            ["A kite string is 50 m long and makes a 40° angle with the ground.", "Height is opposite the angle; the string is the hypotenuse."],
            ["height = 50 · sin 40°", "Sine pairs opposite with hypotenuse."],
            ["≈ 50 × 0.643 ≈ 32.1 m", "Desmos in degree mode does the sine."]] }
        ] }
    },
    {
      id: "exact", title: "Exact values and the big identity",
      short: "The special triangles give exact sines and cosines. sin² + cos² = 1 always.",
      body: `${VALUES}<p>You don't have to memorize this table. Read it off the special triangles: in a 30-60-90 triangle with sides 1, ${M("√3")} and 2, the side opposite 30° is 1, so ${M("sin 30° = 1/2")}. In a 45-45-90 with legs 1 and hypotenuse ${M("√2")}, ${M("sin 45° = 1/√2 = √2/2")}.</p>
<p><b>Pythagoras in disguise.</b> For any angle, ${M("(sin x)² + (cos x)² = 1")}. Divide ${M("a² + b² = c²")} by ${M("c²")} and that's what you get. So if you know one of sine and cosine, you know the other. Also ${M("tan x = sin x / cos x")}.</p>`
    },
    {
      id: "cofunction", title: "Sine and cosine of complementary angles",
      short: "sin x° = cos(90 − x)°. The SAT loves to test this.",
      body: `<p>The two acute angles of a right triangle add to 90°, and the side opposite one is adjacent to the other. So the sine of one angle is the cosine of the other: ${M("sin 25° = cos 65°")}. In general, ${M("sin x° = cos(90 − x)°")}.</p>
<p>Questions phrase this in many ways: \"sin(x°) = cos(y°); what is x + y?\" (answer 90, if both are acute), or \"in right triangle ABC, sin A = k; what is cos B?\" (answer k).</p>`,
      worked: { title: "Worked example: complementary angles",
        stem: "In right triangle ABC with right angle C, sin A = 0.42. What is cos B?",
        steps: [
          ["A and B add to 90°.", "So they are complementary."],
          ["The side opposite A is adjacent to B.", "sin A and cos B use the same two sides."],
          ["Answer.", "cos B = 0.42."]] }
    },
    {
      id: "sat", title: "How the SAT makes it harder",
      short: "Similar triangles, ratios with no angle, and trig hidden in word problems.",
      body: `<ul><li><b>Trig with similar triangles.</b> Two similar right triangles share the same sine, cosine and tangent for matching angles. If the small one has ${M("tan = 3/4")}, so does the big one.</li>
<li><b>A ratio but no triangle.</b> Build one: ${M("sin x = 7/25")} means opposite 7, hypotenuse 25, and the adjacent side is 24.</li>
<li><b>Word problems.</b> Angle of elevation (looking up from the ground), ramps, ladders, shadows. Sketch the triangle and mark the right angle and the given angle first.</li>
<li><b>Answers left exact.</b> Choices like ${M("10√3")} mean the angle is 30°, 45° or 60° and you should use exact values, not decimals.</li>
<li><b>The identity.</b> Expressions like ${M("(sin x)² + (cos x)²")} or ${M("1 − (cos x)²")} simplify to 1 and ${M("(sin x)²")}.</li></ul>`
    },
    {
      id: "timing", title: "Timing and Desmos",
      short: "Label, pick the ratio, solve. Check that Desmos is in degree mode.",
      body: `<p>A typical trig question takes 30 to 60 seconds: sketch, label O, A and H from the given angle, pick the ratio, and solve one small equation.</p>
<p>Desmos knows sine, cosine and tangent. Before using it, open the settings (the wrench) and make sure it is in <b>degrees</b> if the question uses degrees; radian mode gives very different numbers. It also has inverse functions: ${M("sin⁻¹(0.5)")} in degree mode returns 30, which finds an angle from a ratio.</p>
<p>Sense check: in a right triangle, the side across from the larger acute angle is the longer leg. A sine or cosine bigger than 1 means you divided the wrong way.</p>`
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
      exp: "cos A = AC/AB, so AB = 16/0.8 = 20. Then BC = √(20² − 16²) = 12." },
    { lvl: "Medium", stem: "A straight support wire is 20 feet long. It runs from the top of a vertical pole to the ground and makes a 60° angle with the ground. How tall is the pole?", choices: ["10√3 feet", "10 feet", "20√3 feet", "10√2 feet"], answer: 0,
      why: ["The pole is opposite the 60° angle: 20 · sin 60° = 20 · √3/2 = 10√3.", "That's 20 · cos 60°, the distance along the ground.", "That multiplies 20 by √3 without the ½.", "That uses the 45° value √2/2."] },
    { lvl: "Hard", stem: "For an acute angle x, sin x = 0.6. What is the value of tan x?", num: 0.75,
      exp: "cos x = √(1 − 0.36) = √0.64 = 0.8, so tan x = 0.6 / 0.8 = 0.75. (It's a 3-4-5 triangle.)" }
  ],
  takeaway: "Trig ratios are fixed because right triangles with the same angle are similar. Label sides from the angle in the question, use SOH-CAH-TOA, and pick the ratio that links what you know to what you want. Remember sin x° = cos(90 − x)°, sin² + cos² = 1, and the exact values from the special triangles."
};
