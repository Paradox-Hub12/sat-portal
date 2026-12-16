// Lesson: Lines, angles, and triangles (Geometry and Trigonometry). Drawn by assets/lesson.js; built by tools/build-pages.js.
// `answer` is the index of the right choice as written; the page moves it to a random, balanced position on every visit.
const M = (s) => `<span class="ls-math">${s}</span>`;

const tri = '<svg class="ls-svgfig" viewBox="0 0 320 170" role="img" aria-label="Triangle with interior angles 50, 60 and 70 degrees and an exterior angle of 110 degrees">'
  + '<polygon points="60,140 180,140 144,40" fill="var(--ls-line)" fill-opacity=".12" stroke="var(--ls-line)" stroke-width="2.5"/>'
  + '<line x1="180" y1="140" x2="270" y2="140" stroke="currentColor" stroke-width="2" stroke-dasharray="6 5"/>'
  + '<text x="84" y="132" class="ls-lab" fill="var(--ls-gold)">50°</text><text x="143" y="66" class="ls-lab" text-anchor="middle" fill="var(--ls-gold)">60°</text>'
  + '<text x="152" y="132" class="ls-lab">70°</text><text x="196" y="128" class="ls-lab" fill="var(--ls-target)">110°</text></svg>';

module.exports = {
  h1: "Lines, angles, and triangles: find the missing angle",
  intro: "Use a few angle facts to find any missing angle: straight lines, vertical angles, parallel lines cut by a transversal, the 180° triangle sum, and similar triangles with matching angles and proportional sides.",
  hook: { stem: "Two angles of a triangle measure 47° and 68°. What is the measure of the third angle?",
    choices: ["65°", "115°", "75°", "245°"], answer: 0,
    why: ["The three angles of a triangle add to 180°: 180 − 47 − 68 = 65.", "115 is 47 + 68, the exterior angle at the third corner, not the third interior angle.", "A subtraction slip: 180 − 115 is 65, not 75.", "The three angles must add to 180°, so none can be more than 180°."] },
  basics: [
    { title: "Straight lines and vertical angles",
      html: "<p>Two facts solve most angle questions:</p><ul><li>Angles that make a <b>straight line</b> add to <b>180°</b>.</li><li>When two lines cross, the angles <b>across from each other</b> (vertical angles) are <b>equal</b>.</li></ul><p>Angles around a point add to 360°.</p>",
      visual: '<div class="ls-vis"><div class="ls-box"><b>Straight line</b><br>70° and 110° sit side by side: 70 + 110 = 180</div><div class="ls-box"><b>Two lines cross</b><br>The 70° angle is across from another 70° angle</div></div>',
      check: { stem: "Two lines cross. One of the four angles they form measures 38°. What are the measures of the other three?", choices: ["38°, 142° and 142°", "38°, 52° and 52°", "142°, 142° and 142°", "52°, 128° and 142°"], answer: 0,
        why: ["The angle across from 38° is also 38°. The two angles next to it are each 180 − 38 = 142.", "52 is 90 − 38. These angles sit on a straight line, so they add to 180°, not 90°.", "The vertical angle across from 38° must also be 38°.", "Crossing lines make two pairs of equal angles, not three different measures."] } },
    { title: "Parallel lines and a transversal",
      html: "<p>When a line (a <b>transversal</b>) crosses two parallel lines, it makes 8 angles, but only <b>two sizes</b>.</p><ul><li>All the small angles are equal, and all the big angles are equal.</li><li>A small angle and a big angle add to 180°.</li></ul><p>Names you'll see: <b>corresponding</b> angles (same spot at each crossing) and <b>alternate interior</b> angles (between the lines, opposite sides) are equal. <b>Same-side interior</b> angles add to 180°.</p><p class=\"ls-muted ls-small\">Move the slider. The 8 angles always fall into two groups.</p>",
      visual: { scene: "angles", alt: "Parallel lines p and q crossed by a transversal, with 8 numbered angles", start: { a: 65 } },
      check: { stem: "Parallel lines are cut by a transversal. One angle measures 72°. Which of these could NOT be the measure of another of the eight angles?", choices: ["98°", "72°", "108°"], answer: 0,
        why: ["The only sizes are 72° and 180 − 72 = 108°. 98° isn't either one.", "Many of the angles equal 72°.", "108° = 180 − 72 is the other size."] } },
    { title: "Triangles: the angles add to 180°",
      html: "<ul><li>The three interior angles of every triangle add to <b>180°</b>.</li><li>An <b>exterior angle</b> (made by extending one side) equals the sum of the two interior angles <b>not</b> next to it.</li><li>In an <b>isosceles</b> triangle, two sides are equal and the angles opposite them are equal. An <b>equilateral</b> triangle has three 60° angles.</li></ul>",
      visual: tri,
      check: { stem: "In isosceles triangle ABC, AB = AC and angle A measures 40°. What is the measure of angle B?", choices: ["70°", "40°", "140°", "100°"], answer: 0,
        why: ["Angles B and C are opposite the equal sides, so they're equal: (180 − 40) ÷ 2 = 70.", "Angle A is the angle between the equal sides; it's the odd one out.", "140 is B + C together. Split it between the two equal angles.", "100° is 140 − 40. B and C share the 140° equally, so each is 70°."] } },
    { title: "Similar triangles: same shape, scaled",
      html: "<p>Two triangles are <b>similar</b> if their angles match. If two pairs of angles are equal, the third pair must be too (AA).</p><ul><li>Matching sides are in the <b>same ratio</b>: if one side is 3 times as long, every side is.</li><li>A line drawn <b>parallel</b> to one side of a triangle cuts off a smaller similar triangle.</li></ul><p><b>Congruent</b> triangles are the special case where the ratio is 1: same shape and same size.</p>",
      visual: '<div class="ls-vis"><div class="ls-flow"><span class="g">small: 3, 4, 5</span><span class="ls-arr">× 2 →</span><span class="a">large: 6, 8, 10</span></div><div class="ls-flow"><span>6/3 = 8/4 = 10/5 = 2</span></div></div>',
      check: { stem: "Triangle DEF is similar to triangle ABC, with D, E and F matching A, B and C. AB = 4, BC = 6 and DE = 10. What is EF?", choices: ["15", "12", "8", "24"], answer: 0,
        why: ["DE/AB = 10/4 = 2.5, so EF = 6 × 2.5 = 15.", "This adds 6 to BC (10 − 4 = 6). Similar triangles multiply by the same factor; they don't add.", "This adds 2, perhaps from 6 − 4. Use the ratio 10/4.", "This multiplies 6 by 4 instead of by the ratio 2.5."] } }
  ],
  glossary: [
    ["Supplementary angles", "Two angles that add to 180°, like angles on a straight line."], ["Complementary angles", "Two angles that add to 90°."],
    ["Vertical angles", "The equal angles across from each other where two lines cross."], ["Transversal", "A line that crosses two or more other lines."],
    ["Corresponding / alternate interior", "Angle pairs made by a transversal across parallel lines; they are equal."], ["Exterior angle", "An angle outside a triangle, made by extending a side; it equals the two remote interior angles added."],
    ["Isosceles triangle", "A triangle with two equal sides and two equal base angles."], ["Similar triangles", "Triangles with equal angles and proportional sides."],
    ["Congruent", "Exactly the same shape and size."]
  ],
  practice: { type: "explore", label: "Turn it", title: "Practice: tilt the transversal", scene: "angles", alt: "Parallel lines cut by a transversal you can tilt", start: { a: 90 },
    intro: "<p>Tilt the transversal to meet each condition. Think first: which group is each angle in?</p>",
    targets: [{ want: { b: 120 }, txt: "Make angle 6 measure 120°." },
      { want: { a: 70 }, txt: "Make angle 8 measure exactly 40° more than angle 1." },
      { want: { a: 120 }, txt: "Make angle 3 exactly twice as big as angle 6." }],
    done: "Every angle is either a or 180° − a. Name the group, then do the math." },
  worked: { stem: "In triangle PQR, angle P measures 3x°, angle Q measures (2x + 10)°, and the exterior angle at R measures 110°. What is the value of x?",
    choices: ["20", "12", "34", "22"], answer: 0,
    steps: [["Use the exterior angle fact.", "The exterior angle at R equals the two interior angles not next to it: P + Q."],
      ["Write the equation.", M("3x + (2x + 10) = 110") + ", so " + M("5x + 10 = 110") + "."],
      ["Solve.", M("5x = 100") + ", so " + M("x = 20") + ". Then P = 60° and Q = 50°."],
      ["x = 20.", "Check: angle R is 180 − 110 = 70, and 60 + 50 + 70 = 180 ✓", "reveal"],
      ["Why the others fail.", "12 sets P + Q equal to 70, the interior angle at R, instead of the exterior angle. 34 sets P + Q equal to 180. 22 forgets the + 10.", "eliminate"]] },
  yourTurnIntro: "Your turn: use the triangle sum, then a pair of similar triangles.",
  yourTurn: [
    { type: "fill", stem: `The angles of a triangle measure ${M("x°")}, ${M("2x°")} and ${M("3x°")}. Find the largest angle.`,
      rows: [{ pre: "The angles add to 180, so 6x =", label: "6x", answer: 180, hint: "x + 2x + 3x makes 6x, and a triangle's angles total 180.", ok: "6x = 180." },
        { pre: "Divide by 6: x =", label: "x", answer: 30, hint: "180 ÷ 6 = ?", ok: "x = 30." },
        { pre: "The largest angle is 3x =", label: "Largest angle", answer: 90, hint: "Multiply 3 by 30.", ok: "90°. It's a right triangle: 30°, 60°, 90°." }],
      done: "30°, 60° and 90°." },
    { type: "mc", stem: "Now a pair of similar triangles.", q: { stem: "A 6-foot person standing next to a tree casts a shadow 4 feet long. At the same time, the tree casts a shadow 18 feet long. The sun's rays make the same angle in both cases. How tall is the tree?",
      choices: ["27 feet", "12 feet", "20 feet", "24 feet"], answer: 0,
      why: ["The person and the tree make similar right triangles. 18/4 = 4.5, and 6 × 4.5 = 27.", "This finds 18 × 4 ÷ 6, setting up the ratio upside down.", "This adds 14 to 6 (18 − 4 = 14). Similar triangles scale by multiplying.", "This multiplies the height by 4, the person's shadow, instead of by the ratio 18/4."] } }
  ],
  checks: [
    { stem: "Lines m and n are parallel, and a transversal crosses both. One of the angles at line m measures (4x + 20)° and its corresponding angle at line n measures (6x − 10)°. What is x?", choices: ["15", "5", "17", "30"], answer: 0,
      why: ["Corresponding angles are equal: 4x + 20 = 6x − 10, so 30 = 2x and x = 15.", "A sign slip: moving −10 across makes +10, so 2x = 30, not 10.", "This sets the two angles to add to 180°, which is for same-side interior angles. Corresponding angles are equal.", "30 is 2x. Divide by 2."] },
    { stem: "In a right triangle, one of the acute angles measures 28°. What is the other acute angle?", choices: ["62°", "152°", "72°", "28°"], answer: 0,
      why: ["The right angle is 90°, so the acute angles share 90°: 90 − 28 = 62.", "180 − 28 forgets that 90° is already used by the right angle.", "A slip: 90 − 28 = 62, not 72.", "The two acute angles are only equal when each is 45°."] },
    { stem: "In triangle ABC, point D is on AB and point E is on AC, and DE is parallel to BC. AD = 3, DB = 6 and DE = 4. What is BC?", choices: ["12", "8", "6", "13"], answer: 0,
      why: ["DE parallel to BC makes triangle ADE similar to triangle ABC. AB = 3 + 6 = 9, so the ratio is 9/3 = 3 and BC = 4 × 3 = 12.", "This uses 6/3 = 2, but the small triangle's side AD matches the whole side AB = 9, not DB.", "6 is DB, a piece of a side, not BC.", "This adds 9 to 4. Similar triangles scale by multiplying."] }
  ],
  drill: [
    { skill: "Straight line", lvl: "Easy", stem: "Two angles form a straight line. One measures 115°. What is the measure of the other, in degrees?", answer: 65, exp: "180 − 115 = 65." },
    { skill: "Triangle sum", lvl: "Easy", stem: "In a triangle, two angles measure 35° and 90°. What is the third angle?", choices: ["55°", "65°", "125°", "45°"], answer: 0, exp: "180 − 35 − 90 = 55." },
    { skill: "Vertical angles", lvl: "Easy", stem: "Two lines cross. One angle measures (3x + 10)° and the angle across from it measures 70°. What is x?", choices: ["20", "60", "26.7", "33.3"], answer: 0, exp: "Vertical angles are equal: 3x + 10 = 70, so 3x = 60 and x = 20." },
    { skill: "Isosceles", lvl: "Medium", stem: "Each base angle of an isosceles triangle measures 52°. What is the measure of the third angle, in degrees?", answer: 76, exp: "180 − 52 − 52 = 76." },
    { skill: "Parallel lines", lvl: "Medium", stem: "Two parallel lines are cut by a transversal. Two same-side interior angles measure (2x)° and (x + 30)°. What is x?", choices: ["50", "30", "40", "70"], answer: 0, exp: "Same-side interior angles add to 180°: 3x + 30 = 180, so x = 50. They aren't equal, so setting 2x = x + 30 (which gives 30) is the trap." },
    { skill: "Exterior angle", lvl: "Medium", stem: "An exterior angle of a triangle measures 125°. One of the two interior angles not next to it measures 48°. What is the other, in degrees?", answer: 77, exp: "Exterior angle = sum of the two remote interior angles: 125 − 48 = 77." },
    { skill: "Similar triangles", lvl: "Medium", stem: "Triangle XYZ is similar to triangle RST, with X, Y and Z matching R, S and T. XY = 5, YZ = 8, RS = 15. What is ST?", choices: ["24", "18", "13", "40"], answer: 0, exp: "The ratio is 15/5 = 3, so ST = 8 × 3 = 24." },
    { skill: "Similar triangles", lvl: "Hard", stem: "In triangle ABC, DE is parallel to BC, with D on AB and E on AC. AD = 4, DB = 2 and AE = 6. What is the length of EC?", answer: 3, exp: "The parallel line splits the two sides in the same ratio: AD/DB = AE/EC, so 4/2 = 6/EC and EC = 3." },
    { skill: "Angle sums", lvl: "Hard", stem: "A quadrilateral has angles that measure x°, (2x)°, (x + 20)° and 100°. What is the measure of its largest angle, in degrees?", choices: ["120°", "60°", "80°", "30°"], answer: 0, exp: "A quadrilateral's angles add to 360°: x + 2x + (x + 20) + 100 = 360, so 4x + 120 = 360 and x = 60. The angles are 60°, 120°, 80° and 100°, so the largest is 120°. (60° is x, 80° is x + 20, and 30° is 2x if you wrongly use 180° as the sum, which gives x = 15.)" },
    { skill: "Parallel lines", lvl: "Hard", stem: "Lines p and q are parallel. A transversal makes an angle of (5x − 20)° with line p, and the alternate interior angle at line q is (3x + 16)°. What is the measure of that angle?", choices: ["70°", "18°", "110°", "36°"], answer: 0, exp: "Alternate interior angles are equal: 5x − 20 = 3x + 16, so x = 18. The angle is 5(18) − 20 = 70°. (18 is x, not the angle.)" }
  ],
  takeaway: "Straight lines make 180°, vertical angles are equal, and parallel lines cut by a transversal make only two angle sizes. A triangle's angles add to 180°. Similar triangles have equal angles and sides in one ratio.",
  sheet: "<b>Lines, angles, triangles:</b> straight line 180°; vertical angles equal; parallel + transversal: two sizes, small + big = 180°. Triangle 180°; exterior angle = two remote interior angles. Isosceles: equal base angles. Similar (AA): sides in one ratio; a line parallel to a side makes a similar triangle."
};
