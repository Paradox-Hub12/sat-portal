// Chapter: Lines, angles and parallel lines (Math, Unit 4: Geometry and Trigonometry, chapter 2). Drawn by assets/chapter.js.
// All wording and examples are original to this site.
const M = (s) => `<span class="ls-math">${s}</span>`;

const FIG = `<figure class="ch-fig" style="margin:10px 0"><svg viewBox="0 0 320 170" width="320" style="max-width:100%;height:auto" role="img" aria-label="Two parallel lines cut by a transversal. At the top crossing the angles are 65 and 115 degrees; the same pattern repeats at the bottom crossing.">
<g stroke="currentColor" stroke-width="2" fill="none" stroke-linecap="round"><line x1="20" y1="50" x2="300" y2="50"/><line x1="20" y1="125" x2="300" y2="125"/><line x1="139" y1="160" x2="206" y2="15"/></g>
<g fill="currentColor" font-size="13" font-family="inherit"><text x="200" y="43">65°</text><text x="148" y="43">115°</text><text x="152" y="68">65°</text><text x="196" y="68">115°</text>
<text x="165" y="118">65°</text><text x="113" y="118">115°</text><text x="117" y="143">65°</text><text x="161" y="143">115°</text>
<text x="290" y="44" font-size="12">ℓ</text><text x="290" y="119" font-size="12">m</text></g></svg>
<figcaption style="font-size:.85rem;opacity:.75">Lines ℓ and m are parallel. Only two angle sizes appear, and they add to 180°.</figcaption></figure>`;

module.exports = {
  h1: "Lines, angles and parallel lines",
  unit: "Math · Unit 4: Geometry and Trigonometry · Chapter 2",
  minutes: 10,
  lesson: "lines-angles-and-triangles",
  next: ["triangles-congruence-and-similarity", "Triangles, congruence and similarity"],
  intro: "Angle questions use only a handful of rules. Once you can spot vertical angles, straight lines and the pattern parallel lines make, most of these become one short equation.",
  inShort: [
    "Angles on a straight line add to 180°. Vertical angles (across an X) are equal.",
    "When a line crosses two parallel lines, every angle is one of just two sizes, and those two add to 180° (or all eight are 90° if the transversal is perpendicular).",
    "A polygon with n sides has interior angles adding to (n − 2) × 180°; its exterior angles always add to 360°."
  ],
  keys: [
    { big: "180°", t: "Straight line", d: "Neighbors on a line add to 180°." },
    { big: "=", t: "Vertical angles", d: "Across an X, angles match." },
    { big: "2 sizes", t: "Parallel lines", d: "Big ones equal, small ones equal (all 90° if perpendicular)." }
  ],
  sections: [
    {
      id: "basics", title: "Straight lines and vertical angles",
      short: "Neighbors on a line add to 180°. Opposite angles at an X are equal.",
      body: `<p>If two lines cross and one angle is ${M("(5x − 8)°")} while the angle across from it is ${M("67°")}, they are vertical angles, so ${M("5x − 8 = 67")} and ${M("x = 15")}. The other two angles are each ${M("180 − 67 = 113°")}.</p>`
    },
    {
      id: "parallel", title: "Parallel lines cut by a transversal",
      short: "Every angle is either the small size or the big size. Small + big = 180° (or all 90° if the transversal is perpendicular).",
      body: `${FIG}<p>The names (corresponding, alternate interior, same-side interior) all come down to one rule: angles in the same size class (both acute or both obtuse) are equal, and a small one plus a big one is ${M("180°")}.</p>`,
      lab: { type: "steps", title: "Transversal walkthrough",
        intro: "Two parallel lines are cut by a transversal.",
        sets: [
          { name: "One angle known", steps: [
            ["One angle is 124°.", "It's a big angle."],
            ["Every big angle is 124°.", "Every small angle is 180 − 124."],
            ["Small angles: 56°", "Only two sizes, 124° and 56°."]] },
          { name: "Same-side interior", steps: [
            ["Same-side interior angles: (2x + 30)° and 4x°.", "One is small and one is big, so they add to 180."],
            ["2x + 30 + 4x = 180", "Combine: 6x = 150."],
            ["x = 25", "The angles are 80° and 100°."]] }
        ] },
      trap: { title: "Trap: assuming lines are parallel", html: `<p>The angle pattern works only when the problem says the lines are parallel (or marks them with arrows). <span class="ch-no">Don't</span> trust how a figure looks.</p>` }
    },
    {
      id: "polygons", title: "Angles in polygons",
      short: "Interior sum (n − 2) × 180°. Exterior sum always 360°.",
      body: `<p>A pentagon has ${M("(5 − 2) × 180 = 540°")} inside. In a regular polygon all angles match, so each exterior angle is ${M("360 / n")}: a regular decagon has exterior angles of ${M("36°")} and interior angles of ${M("144°")}.</p>`,
      worked: { title: "Worked example: count the sides",
        stem: "Each interior angle of a regular polygon is 162°. How many sides does it have?",
        steps: [
          ["Find the exterior angle.", "180 − 162 = 18°."],
          ["Exterior angles add to 360°.", "360 ÷ 18 = 20."],
          ["Answer.", "20 sides."]] }
    }
  ],
  check: [
    { lvl: "Easy", stem: "Two lines intersect. One angle measures (4x + 10)° and the angle vertical to it measures 74°. What is the value of x?", num: 16,
      exp: "Vertical angles are equal: 4x + 10 = 74, so 4x = 64 and x = 16." },
    { lvl: "Easy", stem: "Two parallel lines are cut by a transversal. One of the angles formed measures 118°. Which could be the measure of a same-side interior angle paired with it?", choices: ["62°", "118°", "59°", "28°"], answer: 0,
      why: ["Same-side interior angles add to 180°: 180 − 118 = 62.", "Those angles aren't equal; they're supplementary.", "That's half of 118. The pair adds to 180°; it doesn't split the 118° angle.", "That's 118 − 90. Same-side interior angles add to 180°, not 90°."] },
    { lvl: "Medium", stem: "Two parallel lines are cut by a transversal. Same-side interior angles measure (3x + 20)° and 5x°. What is the value of x?", num: 20,
      exp: "They add to 180: 8x + 20 = 180, so x = 20." },
    { lvl: "Medium", stem: "What is the sum of the interior angles of a hexagon, in degrees?", num: 720,
      exp: "(6 − 2) × 180 = 720." },
    { lvl: "Medium", stem: "What is the measure of each exterior angle of a regular octagon?", choices: ["45°", "135°", "60°", "40°"], answer: 0,
      why: ["360 ÷ 8 = 45.", "That's each interior angle.", "That's for a regular hexagon.", "That's for a regular nonagon (9 sides)."] },
    { lvl: "Hard", stem: "In a regular polygon, each interior angle is 5 times as large as each exterior angle. How many sides does the polygon have?", num: 12,
      exp: "An interior and an exterior angle add to 180°, so e + 5e = 180 and e = 30°. Exterior angles add to 360°, so 360 ÷ 30 = 12." }
  ],
  takeaway: "Straight lines make 180°, vertical angles are equal, and parallel lines give only two angle sizes that add to 180°. For polygons, interior angles add to (n − 2) × 180° and exterior angles to 360°."
};
