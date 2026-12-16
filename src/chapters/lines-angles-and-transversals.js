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
  minutes: 16,
  lesson: "lines-angles-and-triangles",
  next: ["triangles-congruence-and-similarity", "Triangles, congruence and similarity"],
  intro: "Angle questions use only a handful of rules. This chapter builds them from zero: what an angle measures, why straight lines and crossing lines behave the way they do, the pattern parallel lines make, and how to chain the rules together when the SAT hides an angle several steps away.",
  inShort: [
    "Angles on a straight line add to 180°. Angles all the way around a point add to 360°.",
    "Vertical angles (across an X) are equal.",
    "When a line crosses two parallel lines, every angle is one of just two sizes, and those two add to 180°.",
    "A triangle's angles add to 180°, and an exterior angle equals the two far interior angles added together.",
    "A polygon with n sides has interior angles adding to (n − 2) × 180°; its exterior angles always add to 360°."
  ],
  keys: [
    { big: "180°", t: "Straight line", d: "Neighbors on a line add to 180°." },
    { big: "=", t: "Vertical angles", d: "Opposite angles at an X match." },
    { big: "2", t: "Parallel lines", d: "Only two angle sizes appear." }
  ],
  sections: [
    {
      id: "why", title: "What an angle measures",
      short: "An angle is an amount of turn. A full turn is 360°, a half turn 180°, a quarter turn 90°.",
      body: `<p>An angle measures how far one ray has to turn to land on another. A full turn is ${M("360°")}, so a half turn, which points you the opposite way along a straight line, is ${M("180°")}, and a quarter turn, a corner like the edge of a page, is ${M("90°")}. Every rule in this chapter comes from these three facts.</p>
<p>A few words appear constantly. An <b>acute</b> angle is less than 90°, a <b>right</b> angle is exactly 90° (marked with a small square), and an <b>obtuse</b> angle is between 90° and 180°. Two angles are <b>complementary</b> if they add to 90° and <b>supplementary</b> if they add to 180°. A simple memory hook: C comes before S in the alphabet, and 90 comes before 180.</p>
<p>On the SAT, angle questions are rarely about measuring. They give you one or two angles, often as algebra like ${M("(3x + 12)°")}, and ask you to find another. Your job is to find the rule that links them, write one equation, and solve.</p>`
    },
    {
      id: "basics", title: "Straight lines, crossing lines and full turns",
      short: "Neighbors on a line add to 180°. Opposite angles at an X are equal. Angles around a point add to 360°.",
      body: `<p><b>Straight line.</b> Angles that sit side by side on a straight line fill a half turn, so they add to ${M("180°")}. If one is ${M("128°")}, its neighbor is ${M("52°")}.</p>
<p><b>Vertical angles.</b> When two lines cross they make an X with four angles. The angles <i>across</i> from each other are equal. Why? Each one is supplementary to the same neighbor, so they must be the same size. If two lines cross and one angle is ${M("(5x − 8)°")} while the angle across from it is ${M("67°")}, then ${M("5x − 8 = 67")} and ${M("x = 15")}. The other two angles are each ${M("180 − 67 = 113°")}.</p>
<p><b>Around a point.</b> Angles that fill the whole space around one point add to ${M("360°")}. Three angles meeting at a point with measures ${M("100°")}, ${M("130°")} and ${M("x°")} give ${M("x = 130")}.</p>`
    },
    {
      id: "parallel", title: "Parallel lines cut by a transversal",
      short: "Every angle is either the small size or the big size. Small + big = 180° (or all 90° if the transversal is perpendicular).",
      body: `${FIG}<p>A <b>transversal</b> is a line that crosses two other lines. When those two lines are parallel, the transversal meets both of them at the same tilt, so the four angles at the top crossing are an exact copy of the four at the bottom crossing.</p>
<p>Textbooks name the pairs: <b>corresponding</b> angles sit in the same position at each crossing (equal), <b>alternate interior</b> angles sit between the parallel lines on opposite sides of the transversal (equal), and <b>same-side interior</b> angles sit between the lines on the same side (they add to 180°). You don't need the names to solve SAT questions. All of them come down to one rule: angles in the same size class (both acute or both obtuse) are equal, and a small one plus a big one is ${M("180°")}.</p>`,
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
            ["x = 25", "The angles are 80° and 100°."]] },
          { name: "Corresponding angles", steps: [
            ["Corresponding angles: (7x − 6)° and (4x + 33)°.", "Same position at each crossing, so they are equal."],
            ["7x − 6 = 4x + 33", "Subtract 4x and add 6: 3x = 39."],
            ["x = 13", "Each angle is 85°, and the other size is 95°."]] }
        ] },
      trap: { title: "Trap: assuming lines are parallel", html: `<p>The angle pattern works only when the problem says the lines are parallel (or marks them with arrows). <span class="ch-no">Don't</span> trust how a figure looks. If the figure says \"not drawn to scale\", that is a warning that your eyes will mislead you.</p>` }
    },
    {
      id: "triangles", title: "Angles in a triangle",
      short: "The three angles add to 180°. An exterior angle equals the two far interior angles.",
      body: `<p>Draw a line through the top of any triangle parallel to its base. The two parallel-line angles at the top copy the two base angles, and together with the top angle they make a straight line. That is why every triangle's angles add to ${M("180°")}.</p>
<p>Extend one side of a triangle past a corner and you get an <b>exterior angle</b>. It sits on a straight line with the interior angle beside it, so it equals ${M("180°")} minus that angle, which is the same as the <b>sum of the other two interior angles</b>. A triangle with angles ${M("40°")} and ${M("65°")} has an exterior angle of ${M("105°")} at the third corner, no subtraction needed.</p>
<p>Two shortcuts help: an isosceles triangle (two equal sides) has two equal base angles, and an equilateral triangle has three ${M("60°")} angles.</p>
<figure class="ch-fig" style="margin:12px 0"><svg viewBox="0 0 320 200" width="320" style="max-width:100%;height:auto" role="img" aria-label="Parallel lines l and m with a bent path from l to a point P between them and on to m. The first segment makes 38 degrees with l, the second makes 47 degrees with m. A dashed helper line through P is parallel to both."><g stroke="currentColor" stroke-width="2" fill="none" stroke-linecap="round"><line x1="20" y1="30" x2="300" y2="30"/><line x1="20" y1="170" x2="300" y2="170"/><polyline points="110.4,30 200,100 134.7,170" stroke-linejoin="round"/><line x1="60" y1="100" x2="300" y2="100" stroke-dasharray="5 5" stroke-width="1.4"/></g><circle cx="200" cy="100" r="3.5" fill="currentColor"/><g fill="currentColor" font-size="12" font-family="inherit"><text x="130" y="46">38°</text><text x="152" y="162">47°</text><text x="207" y="96">P</text><text x="168" y="96">?</text><text x="290" y="24" font-size="12">ℓ</text><text x="290" y="164" font-size="12">m</text><text x="232" y="94" font-size="10">helper line</text></g></svg><figcaption style="font-size:.85rem;opacity:.75">The zigzag from the worked example below. The dashed helper line through P is parallel to ℓ and m.</figcaption></figure>`,
      worked: { title: "Worked example: the zigzag",
        stem: "Lines ℓ and m are parallel. A bent path runs from line ℓ to a point P between the lines and then on to line m. The first segment makes a 38° angle with ℓ and the second makes a 47° angle with m, both measured on the side facing P. What is the angle at P?",
        steps: [
          ["Add a helper line.", "Draw a third line through P, parallel to ℓ and m. It splits the angle at P into two parts."],
          ["Upper part.", "It forms alternate interior angles with the 38° angle, so it is 38°."],
          ["Lower part.", "Likewise, it matches the 47° angle."],
          ["Add.", "The angle at P is 38 + 47 = 85°. The rule: in a zigzag between parallel lines, the angle at the bend equals the two outer angles added."]] }
    },
    {
      id: "polygons", title: "Angles in polygons",
      short: "Interior sum (n − 2) × 180°. Exterior sum always 360°.",
      body: `<p>Pick one corner of a polygon and draw lines to every other corner. A polygon with ${M("n")} sides splits into ${M("n − 2")} triangles, so its interior angles add to ${M("(n − 2) × 180°")}. A pentagon has ${M("3 × 180 = 540°")} inside.</p>
<p>Now walk around the outside of any polygon. At each corner you turn by the exterior angle, and after one lap you've turned exactly once: ${M("360°")}, whatever the number of sides. In a regular polygon (all sides and angles equal) each exterior angle is ${M("360 / n")}. A regular decagon has exterior angles of ${M("36°")} and interior angles of ${M("180 − 36 = 144°")}.</p>`,
      worked: { title: "Worked example: count the sides",
        stem: "Each interior angle of a regular polygon is 162°. How many sides does it have?",
        steps: [
          ["Find the exterior angle.", "180 − 162 = 18°."],
          ["Exterior angles add to 360°.", "360 ÷ 18 = 20."],
          ["Answer.", "20 sides."]] }
    },
    {
      id: "sat", title: "How the SAT makes it harder",
      short: "Angle chains, algebra in the angles, extra lines and figures not drawn to scale.",
      body: `<p>Single-rule questions are easy points. Harder ones stack the rules:</p>
<ul><li><b>Angle chains.</b> The angle you want is two or three steps from the one you're given: a vertical angle, then a parallel-line copy, then a triangle sum. Write each angle you find <i>on the figure</i> as you go.</li>
<li><b>Algebra in every angle.</b> Two expressions in x, linked by \"equal\" or \"add to 180\". Decide which before writing anything, then check that your x gives sensible angles (no negative or zero angles).</li>
<li><b>Answering the wrong angle.</b> You solve for x = 25, but the question wants the angle, ${M("(4x + 10)° = 110°")}, or the angle beside it.</li>
<li><b>Hidden helper lines.</b> Zigzags and bent shapes need a parallel line you draw yourself, as in the worked example.</li>
<li><b>Words instead of a figure.</b> Sketch it. A 10-second drawing prevents most mistakes.</li></ul>`
    },
    {
      id: "timing", title: "Timing and checks",
      short: "Sketch, label, then write one equation. Plug x back in to check.",
      body: `<p>Most angle questions should take 30 to 60 seconds. The steady routine is: label every known angle on the figure, find the rule that links the known angle to the unknown one, write one equation, solve, and reread the question.</p>
<p>A quick sense check catches most slips. Acute angles should look acute, an exterior angle must be bigger than either far interior angle, and every angle must be positive. Desmos is rarely needed here. The arithmetic is light, and the work is in seeing the relationship.</p>`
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
      exp: "An interior and an exterior angle add to 180°, so e + 5e = 180 and e = 30°. Exterior angles add to 360°, so 360 ÷ 30 = 12." },
    { lvl: "Medium", stem: "Two parallel lines are cut by a transversal. Two alternate interior angles measure (3x + 15)° and (5x − 25)°. What is the measure, in degrees, of each obtuse angle formed by the transversal?", num: 105,
      exp: "Alternate interior angles are equal: 3x + 15 = 5x − 25, so x = 20 and each of those angles is 75°. The obtuse angles are 180 − 75 = 105°." },
    { lvl: "Hard", stem: "In a triangle, two interior angles measure (2x)° and (x + 15)°. The exterior angle at the third vertex measures (4x − 20)°. What is the value of x?", num: 35,
      exp: "An exterior angle equals the two far interior angles: 2x + x + 15 = 4x − 20, so x = 35. Check: the angles are 70° and 50°, and the exterior angle is 120° = 70 + 50." }
  ],
  takeaway: "A full turn is 360°, a straight line 180°, and vertical angles match. Parallel lines give only two angle sizes that add to 180°, a triangle's angles add to 180° with each exterior angle equal to the two far ones, and polygons follow (n − 2) × 180° inside and 360° outside. Chain the rules one step at a time and label as you go."
};
