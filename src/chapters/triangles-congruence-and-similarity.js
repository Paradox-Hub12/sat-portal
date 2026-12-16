// Chapter: Triangles, congruence and similarity (Math, Unit 4: Geometry and Trigonometry, chapter 3). Drawn by assets/chapter.js.
// All wording and examples are original to this site.
const M = (s) => `<span class="ls-math">${s}</span>`;

module.exports = {
  h1: "Triangles, congruence and similarity",
  unit: "Math · Unit 4: Geometry and Trigonometry · Chapter 3",
  minutes: 17,
  lesson: "lines-angles-and-triangles",
  next: ["right-triangles-and-special-ratios", "Right triangles and special ratios"],
  intro: "Triangle questions lean on a few facts: the angles add to 180°, equal sides face equal angles, the third side has limits, and similar triangles keep their side ratios. Similarity is the one that shows up in disguise, in shadows, ramps, maps and triangles tucked inside other triangles, so it gets the most space here.",
  inShort: [
    "Angles in a triangle add to 180°. An exterior angle equals the two far interior angles added together.",
    "Any side must be shorter than the other two added together and longer than their difference.",
    "Congruent triangles are exact copies (SSS, SAS, ASA, AAS). Similar triangles have the same shape (two matching angles is enough).",
    "In similar triangles, matching sides are in one ratio k. Perimeters scale by k and areas by k².",
    "A segment parallel to one side cuts off a smaller similar triangle."
  ],
  keys: [
    { big: "180°", t: "Angle sum", d: "All three angles together." },
    { big: "AA", t: "Similar", d: "Two matching angles is enough." },
    { big: "k, k²", t: "Scale", d: "Sides × k, areas × k²." }
  ],
  sections: [
    {
      id: "angles", title: "Angle facts",
      short: "Angles add to 180°. Exterior angle = sum of the two far angles. Equal sides face equal angles.",
      body: `<p>Every triangle's three angles add to ${M("180°")} (the previous chapter shows why). That one fact turns many questions into a single equation. If the angles are ${M("x°")}, ${M("2x°")} and ${M("3x°")}, then ${M("6x = 180")}, ${M("x = 30")} and the angles are 30°, 60° and 90°.</p>
<p>An <b>exterior angle</b> equals the two far interior angles added together. An exterior angle of 130° with one far interior angle of 45° leaves ${M("130 − 45 = 85°")} for the other far angle.</p>
<p>Sides and angles are linked: <b>equal sides face equal angles</b>, and the <b>longest side faces the largest angle</b>. In an isosceles triangle the two equal sides sit across from two equal base angles, so if the top angle is ${M("40°")}, each base angle is ${M("(180 − 40) ÷ 2 = 70°")}. An equilateral triangle has three equal sides and three ${M("60°")} angles.</p>`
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
      short: "SSS, SAS, ASA and AAS prove congruence. SSA and AAA do not.",
      body: `<p>Congruent triangles are exact copies: matching sides and matching angles are equal, even if one is flipped or turned. You don't have to check all six parts. Any of these is enough:</p>
<ul><li><b>SSS:</b> all three pairs of sides match.</li>
<li><b>SAS:</b> two sides and the angle <b>between</b> them match.</li>
<li><b>ASA</b> or <b>AAS:</b> two angles and any one side match (once two angles match, the third must too).</li></ul>
<p>Two combinations do <b>not</b> work. <b>SSA</b> (two sides and an angle that is not between them) can sometimes build two different triangles. <b>AAA</b> fixes the shape but not the size, so it proves only similarity.</p>
<p>On the SAT, congruence mostly matters as a reason: once you know two triangles are congruent, you can copy a side length or an angle from one to the other.</p>`
    },
    {
      id: "similar", title: "Similar triangles",
      short: "Match the angles, then set up a proportion between matching sides.",
      body: `<p>Similar triangles have the same shape but not necessarily the same size, like a photo and its enlargement. If two angles of one triangle match two angles of another (<b>AA</b>), the triangles are similar, and every pair of matching sides is in the same ratio. If a side of 4 matches a side of 10, the scale factor is ${M("10/4 = 2.5")}, and every side of the big triangle is 2.5 times its partner.</p>
<p>The careful part is <b>matching</b>. Matching sides sit across from matching angles. When a problem writes ${M("△ABC ∼ △DEF")}, the letters are in order: A matches D, B matches E, so side ${M("AB")} matches ${M("DE")} and ${M("BC")} matches ${M("EF")}.</p>
<p>The SAT's favorite setup: when ${M("DE")} is drawn parallel to ${M("BC")} inside triangle ${M("ABC")}, triangle ${M("ADE")} is similar to triangle ${M("ABC")}, because they share angle ${M("A")} and the parallel lines make the other angles match.</p>
<p>Real-world versions work the same way. A 1.5 m stick casts a 2 m shadow at the same moment a lamp post casts an 8 m shadow. The sun hits both at the same angle, so the triangles are similar and the post is ${M("1.5 × 8/2 = 6")} m tall.</p>
<figure class="ch-fig" style="margin:12px 0"><svg viewBox="0 0 320 200" width="320" style="max-width:100%;height:auto" role="img" aria-label="Triangle ABC with D on side AB and E on side AC. Segment DE is parallel to BC. AD is 3, DB is 5 and DE is 6."><g stroke="currentColor" stroke-width="2" fill="none" stroke-linecap="round"><polygon points="160,20 40,170 290,170" stroke-linejoin="round"/><line x1="115" y1="76.25" x2="208.75" y2="76.25"/></g><g fill="currentColor" font-size="12" font-family="inherit"><text x="155" y="14">A</text><text x="26" y="182">B</text><text x="294" y="182">C</text><text x="98" y="78">D</text><text x="214" y="78">E</text><text x="120" y="50">3</text><text x="62" y="128">5</text><text x="158" y="70">6</text><text x="148" y="190">BC = ?</text></g></svg><figcaption style="font-size:.85rem;opacity:.75">DE ∥ BC, so triangle ADE ∼ triangle ABC. Compare AD with the whole side AB = 8, not with DB.</figcaption></figure>`,
      lab: { type: "steps", title: "Similar triangle walkthrough",
        intro: "In triangle ABC, D is on AB, E is on AC and DE ∥ BC.",
        sets: [
          { name: "Find BC", steps: [
            ["AD = 3, DB = 5, DE = 6", "The whole side AB is 3 + 5 = 8."],
            ["AD/AB = DE/BC", "3/8 = 6/BC."],
            ["BC = 16", "Use the whole side AB, not DB."]] },
          { name: "Areas", steps: [
            ["Side ratio 3 : 8", "Square it for area."],
            ["Area ratio 9 : 64", "The small triangle has 9/64 of the big one's area."],
            ["The strip DBCE is the rest: 55/64 of the big triangle.", "Subtract when the question asks about the trapezoid."]] }
        ] },
      trap: { title: "Trap: using the piece instead of the whole side", html: `<p>With AD = 3 and DB = 5, <span class="ch-no">wrong:</span> ${M("3/5 = 6/BC")}. <span class="ch-yes">Right:</span> ${M("3/8 = 6/BC")}, because the big triangle's side is all of AB.</p>` },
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
    { lvl: "Medium", stem: "Which information is NOT enough to show that two triangles are congruent?", choices: ["Two pairs of matching sides and a matching angle not between them", "Three pairs of matching sides, with each pair equal in length", "Two pairs of matching sides and the matching angle formed between them", "Two pairs of matching angles and a matching side in any position"], answer: 0,
      why: ["That's SSA, which can fit two different triangles.", "SSS proves congruence.", "SAS proves congruence.", "ASA or AAS proves congruence."] },
    { lvl: "Medium", stem: "In triangle ABC, point D is on AB and point E is on AC, with DE parallel to BC. If AD = 6, AB = 10 and DE = 9, what is BC?", num: 15,
      exp: "Triangle ADE is similar to ABC with ratio 6/10 = 3/5, so BC = 9 × 5/3 = 15." },
    { lvl: "Hard", stem: "Two similar triangles have areas in the ratio 4 : 9. The smaller triangle has a perimeter of 18. What is the perimeter of the larger triangle?", num: 27,
      exp: "The side ratio is √4 : √9 = 2 : 3. Perimeters scale like sides: 18 × 3/2 = 27." },
    { lvl: "Medium", stem: "Triangle PQR is similar to triangle XYZ, with P matching X, Q matching Y and R matching Z. PQ = 8, QR = 12 and XY = 20. What is YZ?", num: 30,
      exp: "The scale factor from PQR to XYZ is 20/8 = 2.5. QR matches YZ, so YZ = 12 × 2.5 = 30." },
    { lvl: "Hard", stem: "In right triangle ABC, the right angle is at C. Point D is on AB so that CD is perpendicular to AB. If AD = 4 and DB = 9, what is the length of CD?", num: 6,
      exp: "Triangles ACD and CBD are similar, so AD/CD = CD/DB. Then CD² = 4 × 9 = 36 and CD = 6." }
  ],
  takeaway: "Angles add to 180°, an exterior angle equals the two far angles, and a third side sits between the difference and sum of the other two. Congruence needs SSS, SAS, ASA or AAS. For similar triangles, match angles first, use whole sides in the proportion, and square the ratio for area."
};
