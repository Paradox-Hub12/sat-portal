// Chapter: Circles, radians and circle equations (Math, Unit 4: Geometry and Trigonometry, chapter 6). Drawn by assets/chapter.js.
// All wording and examples are original to this site.
const M = (s) => `<span class="ls-math">${s}</span>`;

module.exports = {
  h1: "Circles, radians and circle equations",
  unit: "Math · Unit 4: Geometry and Trigonometry · Chapter 6",
  minutes: 18,
  lesson: "circles",
  intro: "Circle questions come in three kinds: pieces of a circle (arcs and sectors), angles (including radians), and circles on a graph. One idea runs through the first two: a part of the circle is a fraction of the whole. The third is the Pythagorean theorem wearing a new outfit. This chapter builds all three from the radius up.",
  inShort: [
    "Circumference 2πr, area πr². An arc or sector is (angle / 360°) of the whole.",
    "An inscribed angle is half the central angle on the same arc. A tangent meets the radius at 90°.",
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
      id: "basics", title: "The parts of a circle",
      short: "Everything starts from the radius. Diameter = 2r, circumference = 2πr, area = πr².",
      body: `<p>A circle is every point at the same distance from a center. That distance is the <b>radius</b> ${M("r")}. A <b>diameter</b> goes straight through the center, so it is ${M("2r")}. A <b>chord</b> is any segment joining two points on the circle; the diameter is the longest chord.</p>
<p>The distance around is the <b>circumference</b>, ${M("C = 2πr")} (or ${M("πd")}), and the space inside is the <b>area</b>, ${M("A = πr²")}. Both are on the reference sheet. The most common slip is mixing up radius and diameter, so when a question gives a diameter, halve it straight away and write ${M("r = …")}.</p>
<p>Work backward when needed: a circle with area ${M("49π")} has ${M("r² = 49")}, so ${M("r = 7")} and its circumference is ${M("14π")}.</p>`
    },
    {
      id: "parts", title: "Arcs and sectors",
      short: "Fraction of the circle = central angle / 360°. Use it on circumference or area.",
      body: `<p>A <b>central angle</b> has its vertex at the center. It cuts off an <b>arc</b> (a piece of the edge) and a <b>sector</b> (a pizza slice). Both are the same fraction of the whole circle as the angle is of 360°.</p>
<p>Radius 9 and an 80° central angle is ${M("80/360 = 2/9")} of the circle. Arc length ${M("2/9 × 18π = 4π")}. Sector area ${M("2/9 × 81π = 18π")}.</p>
<p>The same proportion runs backward. If a sector of a circle with area ${M("100π")} has area ${M("25π")}, it is a quarter of the circle, so its angle is ${M("90°")}.</p>`,
      lab: { type: "steps", title: "Fraction-of-the-circle walkthrough",
        intro: "Step through each piece.",
        sets: [
          { name: "Arc from an angle", steps: [
            ["Radius 12, central angle 150°", "Fraction: 150/360 = 5/12."],
            ["Circumference: 2π × 12 = 24π", "The whole edge."],
            ["Arc: 5/12 × 24π = 10π", "Same fraction of the edge."]] },
          { name: "Angle from an arc", steps: [
            ["Radius 5, arc length 4π", "Circumference 10π."],
            ["Fraction: 4π / 10π = 2/5", "The arc is 2/5 of the edge."],
            ["Angle: 2/5 × 360 = 144°", "Same fraction of 360°."]] }
        ] }
    },
    {
      id: "angles", title: "Inscribed angles and tangents",
      short: "Inscribed angle = half the central angle. A tangent is perpendicular to the radius.",
      body: `<p>An <b>inscribed angle</b> has its vertex <i>on</i> the circle. It is always half the central angle that cuts off the same arc. If a central angle is ${M("100°")}, every inscribed angle on that arc is ${M("50°")}. A special case: an angle inscribed in a half circle (its sides end at the two ends of a diameter) is ${M("90°")}.</p>
<p>A <b>tangent</b> line touches the circle at exactly one point, and it is perpendicular to the radius drawn to that point. That right angle is the SAT's favorite hidden right triangle in circle questions: a tangent from an outside point, the radius, and the line to the center form a right triangle you can solve with Pythagoras.</p>
<p>On a graph, perpendicular means the slopes are negative reciprocals. For a circle centered at the origin passing through ${M("(−6, 8)")}, the radius has slope ${M("−4/3")}, so the tangent there has slope ${M("3/4")}.</p>
<figure class="ch-fig" style="margin:12px 0"><svg viewBox="0 0 320 185" width="320" style="max-width:100%;height:auto" role="img" aria-label="Left: a circle with center O. A central angle of 100 degrees and an inscribed angle at P of 50 degrees cut off the same arc. Right: a tangent line touches a circle at T; the radius OT meets the tangent at a right angle, and O, T and an outside point Q form a right triangle."><g stroke="currentColor" stroke-width="2" fill="none" stroke-linecap="round" stroke-linejoin="round"><circle cx="80" cy="100" r="60"/><polyline points="34.0,138.6 80,100 126.0,138.6" stroke-width="1.6"/><polyline points="34.0,138.6 74.8,40.2 126.0,138.6" stroke-dasharray="5 4" stroke-width="1.6"/></g><circle cx="80" cy="100" r="3" fill="currentColor"/><circle cx="74.8" cy="40.2" r="3" fill="currentColor"/><g fill="currentColor" font-size="12" font-family="inherit"><text x="64" y="126">100°</text><text x="65.8" y="82.2">50°</text><text x="86" y="96" font-size="11">O</text><text x="70.8" y="33.2" font-size="11">P</text></g><g stroke="currentColor" stroke-width="2" fill="none" stroke-linecap="round" stroke-linejoin="round"><circle cx="232" cy="110" r="42"/><line x1="170" y1="68" x2="312" y2="68"/><line x1="232" y1="110" x2="232" y2="68" stroke-width="1.6"/><line x1="232" y1="110" x2="305" y2="68" stroke-width="1.6" stroke-dasharray="5 4"/><polyline points="242,68 242,78 232,78" stroke-width="1.4"/></g><circle cx="232" cy="110" r="3" fill="currentColor"/><g fill="currentColor" font-size="12" font-family="inherit"><text x="218" y="114" font-size="11">O</text><text x="220" y="60" font-size="11">T</text><text x="301" y="60" font-size="11">Q</text><text x="218" y="94" font-size="11">r</text><text x="244" y="60" font-size="11">tangent</text></g></svg><figcaption style="font-size:.85rem;opacity:.75">Left: the inscribed angle at P is half the central angle on the same arc. Right: the radius OT is perpendicular to the tangent, so triangle OTQ has a right angle at T.</figcaption></figure>`
    },
    {
      id: "radians", title: "Radians",
      short: "π radians = 180°. Multiply by 180/π to get degrees, by π/180 to get radians.",
      body: `<p>A radian is another unit for angles. One radian is the angle that cuts off an arc exactly one radius long. Since the whole circumference is ${M("2π")} radii, a full turn is ${M("2π")} radians, and a half turn is ${M("π")} radians. So ${M("π radians = 180°")}.</p>
<p>To convert, multiply by a fraction worth 1. ${M("5π/6")} radians is ${M("5/6 × 180 = 150°")}. 210° is ${M("210 × π/180 = 7π/6")} radians. A quick table to hold in your head: ${M("π/6 = 30°")}, ${M("π/4 = 45°")}, ${M("π/3 = 60°")}, ${M("π/2 = 90°")}.</p>
<p>Radians make arc length simple: ${M("s = rθ")}. Radius 5 and ${M("θ = 2")} gives an arc of 10. Check it against the degree method if you like; both always agree.</p>`
    },
    {
      id: "equation", title: "Circle equations",
      short: "Center (h, k) and radius r. The signs inside the parentheses flip.",
      body: `<p>Why does a circle have this equation? A point ${M("(x, y)")} is on the circle when its distance from the center ${M("(h, k)")} is ${M("r")}. The distance is a hypotenuse with legs ${M("x − h")} and ${M("y − k")}, so Pythagoras gives ${M("(x − h)² + (y − k)² = r²")}.</p>
<p>Reading it: ${M("(x + 6)² + (y − 1)² = 16")} has center ${M("(−6, 1)")} and radius 4. The signs flip because ${M("x + 6")} is ${M("x − (−6)")}. To test whether a point is on a circle, plug it in: it is on the circle if the left side equals ${M("r²")}, inside if smaller, outside if larger.</p>
<p>When the equation is expanded, like ${M("x² + y² + 8x − 4y = 5")}, complete the square for x and for y to get back to center-radius form.</p>`,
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
    },
    {
      id: "sat", title: "How the SAT makes it harder",
      short: "Diameter versus radius, answers in terms of π, hidden right triangles and messy equations.",
      body: `<ul><li><b>Diameter given, radius needed.</b> Or a circle inside a square, where the side of the square is the diameter.</li>
<li><b>Coefficients in front.</b> ${M("2x² + 2y² − 12x = 14")} must be divided by 2 first: ${M("x² + y² − 6x = 7")}, then ${M("(x − 3)² + y² = 16")}, radius 4.</li>
<li><b>Center from a diameter.</b> If the endpoints of a diameter are given, the center is their midpoint and the radius is half the distance between them.</li>
<li><b>Mixed units.</b> A question gives the angle in radians and asks for a sector area. Convert to a fraction of the circle: ${M("θ / 2π")}.</li>
<li><b>Tangents.</b> Look for the right angle between a tangent and the radius, then use Pythagoras or slopes.</li></ul>`,
      worked: { title: "Worked example: circle from a diameter",
        stem: "The points (−3, 1) and (5, 7) are the endpoints of a diameter of a circle. What is the equation of the circle?",
        steps: [
          ["Center: the midpoint.", "((−3 + 5)/2, (1 + 7)/2) = (1, 4)."],
          ["Diameter length.", `Gaps 8 and 6, so ${M("√(64 + 36) = 10")}.`],
          ["Radius.", "10 ÷ 2 = 5, so r² = 25."],
          ["Equation.", `${M("(x − 1)² + (y − 4)² = 25")}.`]] }
    },
    {
      id: "timing", title: "Timing and Desmos",
      short: "Write r first. Keep π as a symbol. Graph a circle equation in Desmos to see its center.",
      body: `<p>Start every circle question by writing the radius, even if the question gave you something else. Keep π as a symbol, since the choices nearly always do.</p>
<p>Desmos graphs circle equations directly. Type the equation exactly as given, even the expanded form, and you can read the center and radius off the picture, or check a point by seeing whether it lands on the curve. This is a strong backup when completing the square feels slow.</p>
<p>For radian conversions, remember that ${M("π")} is 180° and work in fractions of it. That is faster and safer than using 3.14.</p>`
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
      exp: "(x − 5)² + (y + 1)² = −1 + 25 + 1 = 25, so the radius is 5." },
    { lvl: "Medium", stem: "A circle in the xy-plane has center (2, −3) and radius 5. Which point lies on the circle?", choices: ["(5, 1)", "(5, −1)", "(4, 2)", "(7, 2)"], answer: 0,
      why: ["(5 − 2)² + (1 + 3)² = 9 + 16 = 25 = 5².", "9 + 4 = 13, so it's inside the circle.", "4 + 25 = 29, so it's just outside.", "25 + 25 = 50, so it's outside."] },
    { lvl: "Hard", stem: "A circle in the xy-plane is centered at the origin and passes through the point (3, 4). What is the slope of the line tangent to the circle at (3, 4)?", choices: ["−3/4", "4/3", "3/4", "−4/3"], answer: 0,
      why: ["The radius to (3, 4) has slope 4/3. A tangent is perpendicular to it, so its slope is the negative reciprocal, −3/4.", "That's the slope of the radius, not the tangent.", "This flips the fraction but keeps the wrong sign.", "This changes the sign but doesn't flip the fraction."] }
  ],
  takeaway: "Start from the radius. Arcs and sectors are the angle's fraction of the whole, inscribed angles are half the central angle, and a tangent meets the radius at 90°. Convert with π radians = 180°, and read circle equations as center (h, k) with flipped signs and radius √(right side), completing the square when the equation is expanded."
};
