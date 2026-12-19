// Chapter: Triangles, congruence and similarity (Math, Unit 4: Geometry and Trigonometry, chapter 3). Drawn by assets/chapter.js.
// All wording and examples are original to this site.
const M = (s) => `<span class="ls-math">${s}</span>`;

module.exports = {
  h1: "Triangles, congruence and similarity",
  unit: "Math · Unit 4: Geometry and Trigonometry · Chapter 3",
  minutes: 24,
  lesson: "lines-angles-and-triangles",
  next: ["right-triangles-and-special-ratios", "Right triangles and special ratios"],
  intro: "Nearly every triangle question on the SAT comes back to a short list of laws: the angles add to 180°, an outside angle equals the two far inside angles, equal sides face equal angles, a few tests prove two triangles are exact copies, and similar triangles keep their side ratios. This chapter builds each law from a picture, lets you test it in four interactive labs, and shows where the SAT sets its traps, above all the part-versus-whole slip in nested triangles.",
  inShort: [
    "Angles in a triangle add to 180°, because a line through the top vertex parallel to the base copies the two base angles onto a straight line.",
    "An exterior angle equals the two far interior angles added together.",
    "Equal sides face equal angles, and the reverse is true too. \"One angle is 40°\" in an isosceles triangle can mean two different triangles.",
    "SSS, SAS, ASA, AAS and HL prove two triangles congruent. SSA and AAA do not.",
    "In similar triangles, matching sides share one ratio k; areas scale by k². A segment parallel to one side cuts off a smaller similar triangle: compare with the whole side."
  ],
  keys: [
    { big: "180°", t: "Angle sum", d: "All three angles together." },
    { big: "ext = a + b", t: "Exterior angle", d: "The two far angles, added." },
    { big: "AA", t: "Similar", d: "Two matching angles is enough." },
    { big: "k, k²", t: "Scale", d: "Sides × k, areas × k²." }
  ],
  sections: [
    {
      id: "why", title: "Why the angles always add to 180°",
      short: "Draw a line through the top corner parallel to the base: the three angles line up on a straight line.",
      body: `<p>Of all the triangle facts in this chapter, the test's formula sheet lists only one: the angles add to ${M("180°")}. Everything else here, from exterior angles to similar triangles, you carry in your head. Most of it follows from that one fact, so start by seeing why it holds.</p>
<p>Take any triangle ${M("ABC")} with base ${M("BC")}. Through the top corner ${M("A")}, draw a line parallel to ${M("BC")}. Now sides ${M("AB")} and ${M("AC")} are transversals crossing two parallel lines, so the alternate interior angles match: the small angle at ${M("A")} on the left equals ${M("∠B")}, and the small angle on the right equals ${M("∠C")}. Those two copies sit on either side of ${M("∠A")}, and together the three fill the straight line: ${M("180°")}.</p>
<p>The lab lets you reshape the triangle. However you drag the angles, the sum never moves.</p>
<p><b>How the SAT uses it.</b> The angles are rarely plain numbers. More often each angle is an expression in ${M("x")}, and the 180° rule gives you the one equation you need.</p>`,
      lab: { type: "anglesum", title: "Angle-sum and exterior angle explorer",
        intro: "Drag the sliders to reshape the triangle. Turn the parallel line and the exterior angle on or off.",
        presets: [["40° and 40°", 40, 40], ["Wide at B", 110, 35], ["70° and 20°", 70, 20]] },
      worked: { title: "Worked example: angles written with x",
        stem: `The angles of triangle ${M("JKL")} measure ${M("(4x + 6)°")}, ${M("(5x − 10)°")} and ${M("(3x + 4)°")}. What is the measure of the largest angle?`,
        steps: [
          ["Add them and set the total to 180.", `${M("12x = 180")}: the constants ${M("6 − 10 + 4")} cancel to 0.`],
          ["Solve.", `${M("x = 15")}.`],
          ["Find each angle.", `${M("4(15) + 6 = 66")}, ${M("5(15) − 10 = 65")}, ${M("3(15) + 4 = 49")}. Check: 66 + 65 + 49 = 180.`],
          ["Answer the question asked.", "The largest angle is 66°. Stopping at x = 15 is the classic slip, and 15 is usually one of the choices."]] }
    },
    {
      id: "exterior", title: "Exterior angles: the shortcut",
      short: "An exterior angle equals the sum of the two interior angles that are not next to it.",
      body: `<p>Extend one side of a triangle past a corner. The angle between the extension and the next side is an <b>exterior angle</b>. It equals the two far (\"remote\") interior angles added together.</p>
<p><b>Why, in two lines.</b> Call the interior angles ${M("a")}, ${M("b")} and ${M("c")}, with the exterior angle ${M("e")} next to ${M("c")}. The triangle gives ${M("a + b + c = 180")}. The straight line gives ${M("c + e = 180")}. Both equal 180, so ${M("a + b + c = c + e")}, and taking ${M("c")} away leaves ${M("e = a + b")}.</p>
<p><b>Why it saves time.</b> If the far angles are 52° and 71°, the exterior angle is ${M("52 + 71 = 123°")} in one step. The long way finds the third angle (57°) and subtracts from 180, two steps and two chances to slip. With expressions it's even better: you write one equation, far + far = exterior.</p>`,
      more: `<p><b>Seeing it with a parallel line.</b> Extend side BC of triangle ABC past C to a point D, and draw a ray from C parallel to AB. The ray splits the exterior angle ACD into two pieces. The piece next to CD copies ∠B (corresponding angles), and the piece next to CA copies ∠A (alternate interior angles). So ∠ACD = ∠A + ∠B, the exterior-angle rule, read straight off the figure. If ∠A = 48° and ∠B = 67°, then ∠ACD = 115°.</p>`,
      trap: { title: "Trap: subtracting from 180 out of habit", html: `<p>Given an exterior angle of 130°, it's tempting to write ${M("180 − 130 = 50")} and stop. That 50° is the interior angle <i>beside</i> the exterior angle. If the question asks about the far angles, their <b>sum</b> is 130°.</p>` },
      worked: { title: "Worked example: exterior angle with x",
        stem: `In a triangle, the two interior angles that are not next to an exterior angle measure ${M("(x + 20)°")} and ${M("(2x − 5)°")}. The exterior angle measures ${M("(4x − 15)°")}. What is the exterior angle?`,
        steps: [
          ["Far + far = exterior.", `${M("(x + 20) + (2x − 5) = 4x − 15")}.`],
          ["Simplify.", `${M("3x + 15 = 4x − 15")}, so ${M("x = 30")}.`],
          ["Find the angle.", `${M("4(30) − 15 = 105°")}. Check: the far angles are 50° and 55°, and 50 + 55 = 105.`]] }
    },
    {
      id: "isosceles", title: "Isosceles and equilateral triangles",
      short: "Equal sides sit across from equal angles, and it works both ways.",
      body: `<p>An <b>isosceles</b> triangle has two equal sides, called the legs. The third side is the base, and the two angles touching the base are the <b>base angles</b>. Two rules, each the reverse of the other:</p>
<ul><li><b>Equal sides → equal angles.</b> If ${M("PQ = QR")}, the angles across from those sides match: ${M("∠P = ∠R")}.</li>
<li><b>Equal angles → equal sides.</b> If ${M("∠P = ∠R")}, then ${M("PQ = QR")}.</li></ul>
<p>Either way, one known angle gives you all three. With a 40° top angle, each base angle is ${M("(180 − 40) ÷ 2 = 70°")}. With a 40° base angle, the other base angle is also 40° and the top is ${M("180 − 80 = 100°")}.</p>
<p>An <b>equilateral</b> triangle has three equal sides, so it has three equal angles of ${M("60°")}. It also has at least two equal sides, so it counts as isosceles, and every isosceles rule applies to it. The reverse fails: most isosceles triangles are not equilateral.</p>
<p><b>Hidden isosceles triangles.</b> The SAT doesn't always say \"isosceles\". Look for tick marks on two sides, the words \"${M("AB = BC")}\", or two sides that are both radii of the same circle. Any triangle with a corner at a circle's center and two corners on the circle is isosceles.</p>`,
      lab: { type: "isosceles", title: "Isosceles explorer",
        intro: "Set the top angle or a base angle and watch the other two follow. Then open the 40° trap." },
      worked: { title: "Worked example: equal angles, unknown sides",
        stem: `In triangle ${M("FGH")}, ${M("∠F")} and ${M("∠H")} each measure 52°. Side ${M("FG = 3y + 1")} and side ${M("GH = 5y − 9")}. What is the length of ${M("FG")}, and what is ${M("∠G")}?`,
        steps: [
          ["Equal angles face equal sides.", `${M("∠F")} sits across from ${M("GH")}, and ${M("∠H")} sits across from ${M("FG")}. The angles match, so ${M("FG = GH")}.`],
          ["Set them equal.", `${M("3y + 1 = 5y − 9")}, so ${M("2y = 10")} and ${M("y = 5")}.`],
          ["Find the side.", `${M("FG = 3(5) + 1 = 16")}. Check: ${M("GH = 5(5) − 9 = 16")}. ✓`],
          ["Find the third angle.", `${M("∠G = 180 − 52 − 52 = 76°")}.`]] }
    },
    {
      id: "sides", title: "Which side lengths are possible",
      short: "The third side is between the difference and the sum of the other two.",
      body: `<p>Try to build a triangle from sticks of length 2, 3 and 8. The 2 and 3 together reach only 5, so they can't meet over the 8. That is the <b>triangle inequality</b>: any two sides together must be longer than the third.</p>
<p>In practice: with sides 4 and 9, the third side must be more than ${M("9 − 4 = 5")} and less than ${M("9 + 4 = 13")}. Exactly 5 or exactly 13 fails too, because the sticks would lie flat in a straight line.</p>
<p>Questions phrase this as \"which could be the length\" or \"how many whole-number lengths are possible\". With sides 4 and 9, the whole numbers 6 through 12 work: 7 possible lengths.</p>`
    },
    {
      id: "congruent", title: "Congruent triangles",
      short: "Five tests prove two triangles are exact copies. Two look-alikes don't.",
      body: `<p>Two triangles are <b>congruent</b> when one can be slid, turned or flipped to sit exactly on the other: every side and every angle matches its partner. You never need to check all six parts. Three of the right parts are enough:</p>
<div class="ch-wrap"><table class="ch-data"><thead><tr><th scope="col">Test</th><th scope="col">What must match</th><th scope="col">Works?</th><th scope="col">Why</th></tr></thead><tbody>
<tr><th scope="row">SSS</th><td style="text-align:left">All three pairs of sides</td><td>Yes</td><td style="text-align:left">Three fixed lengths fit together in only one shape.</td></tr>
<tr><th scope="row">SAS</th><td style="text-align:left">Two sides and the angle <b>between</b> them</td><td>Yes</td><td style="text-align:left">The angle sets how wide the two sides open, which fixes the gap the third side must close.</td></tr>
<tr><th scope="row">ASA</th><td style="text-align:left">Two angles and the side <b>between</b> them</td><td>Yes</td><td style="text-align:left">From each end of the known side, a fixed angle aims a ray; the two rays cross at one point.</td></tr>
<tr><th scope="row">AAS</th><td style="text-align:left">Two angles and a side <b>not</b> between them</td><td>Yes</td><td style="text-align:left">The third angle is 180° minus the other two, which turns this into ASA.</td></tr>
<tr><th scope="row">HL</th><td style="text-align:left">Hypotenuse and one leg, right triangles only</td><td>Yes</td><td style="text-align:left">a² + b² = c² leaves only one possible length for the missing leg.</td></tr>
<tr><th scope="row">SSA</th><td style="text-align:left">Two sides and an angle <b>not</b> between them</td><td>No</td><td style="text-align:left">The side across from the known angle can often meet the base at two different points.</td></tr>
<tr><th scope="row">AAA</th><td style="text-align:left">All three angles</td><td>Similar only</td><td style="text-align:left">It fixes the shape but not the size.</td></tr></tbody></table></div>
<p><b>Where the free matches come from.</b> A side shared by two triangles matches itself. Two triangles that meet at a crossing point have equal vertical angles there. Parallel lines hand you equal alternate angles. Count these before you decide a test is missing a piece.</p>
<p>A quick memory aid: the angle has to be <b>trapped between</b> the two sides (SAS), or the side has to come with two angles (ASA, AAS). HL is the one exception, and it works only because the right angle removes the swing.</p>
<p><b>Why it matters on the SAT.</b> Congruence is usually a step, not the answer. Once two triangles are congruent, every matching part is equal, so you can copy a length or an angle from one triangle to the other.</p>`,
      lab: { type: "congruence", title: "Congruence test simulator",
        intro: "Pick a test. The highlighted sides and angles are the parts you're given. Try SSA and AAA to see why they fail." }
    },
    {
      id: "similar", title: "Similar triangles",
      short: "Two matching angles make triangles similar. Then every pair of matching sides has the same ratio k, and areas scale by k².",
      body: `<p>Similar triangles have the same shape but not necessarily the same size, like a photo and its enlargement. If two angles of one triangle match two angles of another (<b>AA</b>), the third angles match too, and the triangles are similar. Two things then hold at once:</p>
<ul><li><b>Matching angles are equal.</b></li>
<li><b>Matching sides share one ratio.</b> If a side of 4 matches a side of 10, the scale factor is ${M("k = 10/4 = 2.5")}, and every side of the big triangle is 2.5 times its partner. Perimeters scale by ${M("k")} too.</li>
<li><b>Areas scale by k².</b> Area multiplies two lengths, so it grows by ${M("k × k")}. Triple every side and the area becomes 9 times as large.</li></ul>
<p><b>Matching is the careful part.</b> Matching sides sit across from matching angles. When a problem writes ${M("△ABC ∼ △DEF")}, the letters are in order: A matches D, B matches E, so ${M("AB")} matches ${M("DE")} and ${M("BC")} matches ${M("EF")}. Trust the order of the letters over how the picture looks; SAT figures are often rotated or flipped, and some say \"not drawn to scale\".</p>
<p><b>Nested triangles.</b> The SAT's favorite setup: ${M("DE")} is drawn parallel to ${M("BC")} inside triangle ${M("ABC")}. Then triangle ${M("ADE")} is similar to triangle ${M("ABC")}: they share angle ${M("A")}, and the parallel lines make ${M("∠ADE = ∠B")} (corresponding angles). Compare the small triangle's side with the <b>whole</b> side of the big one.</p>
<figure class="ch-fig" style="margin:12px 0"><svg viewBox="0 0 320 200" width="320" style="max-width:100%;height:auto" role="img" aria-label="Triangle ABC with D on side AB and E on side AC. Segment DE is parallel to BC. AD is 3, DB is 5 and DE is 6."><g stroke="currentColor" stroke-width="2" fill="none" stroke-linecap="round"><polygon points="160,20 40,170 290,170" stroke-linejoin="round"/><line x1="115" y1="76.25" x2="208.75" y2="76.25"/></g><g fill="currentColor" font-size="12" font-family="inherit"><text x="155" y="14">A</text><text x="26" y="182">B</text><text x="294" y="182">C</text><text x="98" y="78">D</text><text x="214" y="78">E</text><text x="120" y="50">3</text><text x="62" y="128">5</text><text x="158" y="70">6</text><text x="148" y="190">BC = ?</text></g></svg><figcaption style="font-size:.85rem;opacity:.75">DE ∥ BC, so triangle ADE ∼ triangle ABC. Compare AD with the whole side AB = 8, not with DB.</figcaption></figure>
<p><b>Bowtie triangles.</b> Two segments cross at a point ${M("X")}, and the ends are joined by two parallel segments. The angles at ${M("X")} are vertical angles, and the parallel lines give matching alternate angles, so the two triangles are similar, with one flipped. Match the corners that sit at the two ends of the same straight segment.</p>
<p><b>Area left over.</b> Areas follow k², so what's left after cutting off a similar triangle is easy too. If DE ∥ BC and ${M("AD/AB = 3/4")}, triangle ADE has ${M("(3/4)² = 9/16")} of the area of triangle ABC, and the four-sided piece DECB below it has the other ${M("1 − 9/16 = 7/16")}.</p>
<p><b>Real-world versions</b> work the same way. A 1.5 m stick casts a 2 m shadow at the same moment a lamp post casts an 8 m shadow. The sun hits both at the same angle, so the triangles are similar and the post is ${M("1.5 × 8/2 = 6")} m tall.</p>`,
      lab: { type: "similar", title: "Nested and bowtie triangles",
        intro: "Change the lengths and watch the scale factor and the missing side update. The red box shows what the part-to-part slip would give." },
      trap: { title: "Trap: using the piece instead of the whole side", html: `<p>With AD = 3 and DB = 5, <span class="ch-no">wrong:</span> ${M("3/5 = 6/BC")}. <span class="ch-yes">Right:</span> ${M("3/8 = 6/BC")}, because the big triangle's side is all of AB.</p>` },
      worked: { title: "Worked example: read the matches from the letters",
        stem: `${M("△ABC ∼ △EDF")}. ${M("AB = 6")}, ${M("BC = 8")}, ${M("CA = 10")} and ${M("DE = 9")}. The second triangle is drawn turned around, so its sides don't line up with the first on the page. What is ${M("DF")}?`,
        steps: [
          ["Pair the letters in order.", "A goes with E, B with D, C with F."],
          ["Match the sides.", "AB matches ED, BC matches DF, and CA matches FE."],
          ["Find k.", `${M("ED/AB = 9/6 = 1.5")}.`],
          ["Scale the matching side.", `${M("DF = 1.5 × BC = 1.5 × 8 = 12")}. Matching DF with CA because of how the picture looks would give 15, which is wrong.`]] },
      more: `<p><b>The triangle inside a right triangle.</b> Drop a height from the right angle of a right triangle to the longest side. This makes two smaller right triangles, and all three triangles are similar (each small triangle shares an acute angle with the big one, and all three have a right angle). A useful result: the height is the geometric mean of the two pieces of the long side. If those pieces are 2 and 8, the height ${M("h")} satisfies ${M("2/h = h/8")}, so ${M("h² = 16")} and ${M("h = 4")}.</p>`
    },
    {
      id: "sat", title: "How the SAT makes it harder",
      short: "Hidden similar triangles, flipped orientation, and questions about area instead of length.",
      body: `<ul><li><b>Similarity in disguise.</b> The words \"parallel\", \"same angle\", \"the sun's rays\", or two triangles sharing a corner are all signals to look for a similar pair.</li>
<li><b>Flipped or rotated triangles.</b> The small triangle may be drawn upside down. Match by angles, not by position on the page.</li>
<li><b>Area and perimeter.</b> Perimeters scale by ${M("k")} and areas by ${M("k²")}. If the areas are in the ratio 16 : 49, the sides are 4 : 7.</li>
<li><b>Pieces versus wholes.</b> Given AD and DB, the big triangle's side is AD + DB.</li>
<li><b>Proving things in words.</b> \"Which additional piece of information would prove the triangles congruent?\" Check the choices against SSS, SAS, ASA, AAS, and reject SSA.</li></ul>`,
      worked: { title: "Worked example: a support under a ramp",
        stem: "A straight ramp rises 4 feet over a horizontal distance of 20 feet. A vertical post stands under the ramp, 15 feet (measured horizontally) from the ramp's lower end, and touches the ramp. How tall is the post?",
        steps: [
          ["Spot the similar triangles.", "The post, the ground and the ramp form a small right triangle that shares the ramp's angle with the big one."],
          ["Match sides.", "Horizontal 15 matches horizontal 20; the post matches the 4-foot rise."],
          ["Proportion.", `${M("post/4 = 15/20")}.`],
          ["Solve.", "post = 4 × 15/20 = 3 feet."]] }
    },
    {
      id: "timing", title: "Timing and checks",
      short: "Redraw the triangles side by side, matched, before you write a proportion.",
      body: `<p>Most mistakes in similarity come from matching the wrong sides, not from the arithmetic. When the triangles overlap, take 15 seconds to redraw them separately, in the same orientation, with every known length written in. Then write the proportion as small/big = small/big.</p>
<p>Check that your answer makes sense: the bigger triangle should have the bigger sides, and an area ratio should be further from 1 than the side ratio. Desmos is useful only for messy numbers; the thinking is in the setup.</p>`
    }
  ],
  check: [
    { lvl: "Easy", stem: "The angles of a triangle measure 2x°, 3x° and 4x°. What is the measure, in degrees, of the largest angle?", num: 80,
      exp: "9x = 180, so x = 20, and the largest angle is 4(20) = 80." },
    { lvl: "Easy", stem: "An exterior angle of a triangle measures 138°. One of the two interior angles not next to it measures 61°. What is the measure of the other one?", choices: ["77°", "42°", "138°", "61°"], answer: 0,
      why: ["The exterior angle equals the sum of the two far angles: 138 − 61 = 77.", "That's 180 − 138, the interior angle next to the exterior angle.", "That's the exterior angle itself.", "That's the angle you were given."] },
    { lvl: "Medium", stem: "Two sides of a triangle have lengths 6 and 11. Which could be the length of the third side?", choices: ["9", "4", "5", "17"], answer: 0,
      why: ["9 is between 5 and 17.", "4 is less than 11 − 6 = 5.", "With 5, the sides 5 + 6 = 11 would lie flat.", "With 17, the sides 6 + 11 = 17 would lie flat."] },
    { lvl: "Medium", stem: "In a triangle, the two interior angles that are not next to an exterior angle measure (3x)° and (x + 10)°. The exterior angle measures 110°. What is the value of x?", num: 25,
      exp: "Far + far = exterior: 3x + (x + 10) = 110, so 4x = 100 and x = 25. (The far angles are 75° and 35°.)" },
    { lvl: "Medium", stem: "An isosceles triangle has an angle that measures 50°. Which of the following could be the measure of another angle of the triangle?", choices: ["80°", "60°", "100°", "40°"], answer: 0,
      why: ["If 50° is a base angle, the angles are 50°, 50° and 80°.", "No isosceles triangle with a 50° angle has a 60° angle: the options are 50°-50°-80° or 50°-65°-65°.", "With 50° and 100°, the third angle is 30°, and no two angles match.", "With 50° and 40°, the third angle is 90°, and no two angles match."] },
    { lvl: "Medium", stem: "Which information is NOT enough to show that two triangles are congruent?", choices: ["Two pairs of matching sides and a matching angle not between them", "Three pairs of matching sides, with each pair equal in length", "Two pairs of matching sides and the matching angle formed between them", "Two pairs of matching angles and a matching side in any position"], answer: 0,
      why: ["That's SSA, which can fit two different triangles.", "SSS proves congruence.", "SAS proves congruence.", "ASA or AAS proves congruence."] },
    { lvl: "Medium", stem: "In triangle ABC, point D is on AB and point E is on AC, with DE parallel to BC. If AD = 6, AB = 10 and DE = 9, what is BC?", num: 15,
      exp: "Triangle ADE is similar to ABC with ratio 6/10 = 3/5, so BC = 9 × 5/3 = 15." },
    { lvl: "Medium", stem: "Triangle PQR is similar to triangle XYZ, with P matching X, Q matching Y and R matching Z. PQ = 8, QR = 12 and XY = 20. What is YZ?", num: 30,
      exp: "The scale factor from PQR to XYZ is 20/8 = 2.5. QR matches YZ, so YZ = 12 × 2.5 = 30." },
    { lvl: "Medium", stem: "Segments AE and BD intersect at point C. Segment AB is parallel to segment DE. If AC = 6, CE = 9 and AB = 8, what is the length of DE?", num: 12,
      exp: "The angles at C are vertical angles, and AB ∥ DE makes ∠BAC = ∠DEC (alternate interior angles). So triangle ABC ∼ triangle EDC, with A matching E. Then AC/EC = AB/ED: 6/9 = 8/DE, so DE = 12." },
    { lvl: "Hard", stem: "Two similar triangles have areas in the ratio 4 : 9. The smaller triangle has a perimeter of 18. What is the perimeter of the larger triangle?", num: 27,
      exp: "The side ratio is √4 : √9 = 2 : 3. Perimeters scale like sides: 18 × 3/2 = 27." },
    { lvl: "Hard", stem: "In right triangle ABC, the right angle is at C. Point D is on AB so that CD is perpendicular to AB. If AD = 4 and DB = 9, what is the length of CD?", num: 6,
      exp: "Triangles ACD and CBD are similar, so AD/CD = CD/DB. Then CD² = 4 × 9 = 36 and CD = 6." },
    { lvl: "Hard", stem: "In triangle ABC, point D is on AB and point E is on AC, with DE parallel to BC. AD = 3, DB = 6, and the area of triangle ABC is 81. What is the area of the four-sided region DECB?", choices: ["72", "54", "9", "60.75"], answer: 0,
      why: ["AD/AB = 3/9 = 1/3, so triangle ADE has (1/3)² = 1/9 of the area: 81/9 = 9. The region DECB is 81 − 9 = 72.", "That scales the area by k = 1/3 instead of k² = 1/9: 81 − 27 = 54.", "That's the area of the small triangle ADE, not the region below it.", "That uses the piece ratio AD/DB = 1/2, so 81 − 81/4 = 60.75. The ratio must use the whole side AB = 9."] }
  ],
  takeaway: "Angles add to 180°, an exterior angle equals the two far angles, and a third side sits between the difference and sum of the other two. Congruence needs SSS, SAS, ASA or AAS. For similar triangles, match angles first, use whole sides in the proportion, and square the ratio for area."
};
