// Chapter: Triangles, congruence and similarity (Math, Unit 4: Geometry and Trigonometry, chapter 3). Drawn by assets/chapter.js.
// All wording and examples are original to this site.
const M = (s) => `<span class="ls-math">${s}</span>`;

module.exports = {
  h1: "Triangles, congruence and similarity",
  unit: "Math · Unit 4: Geometry and Trigonometry · Chapter 3",
  minutes: 12,
  lesson: "lines-angles-and-triangles",
  next: ["right-triangles-and-special-ratios", "Right triangles and special ratios"],
  intro: "Triangle questions lean on a few facts: the angles add to 180°, equal sides face equal angles, and similar triangles keep their side ratios. Similarity is the one that shows up in disguise, so it gets the most space here.",
  inShort: [
    "Angles in a triangle add to 180°. An exterior angle equals the two far interior angles added together.",
    "Any side must be shorter than the other two added together and longer than their difference.",
    "Similar triangles (two matching angles) have proportional sides. A segment parallel to one side cuts off a similar triangle."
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
      body: `<p>If the angles are ${M("x°")}, ${M("2x°")} and ${M("3x°")}, then ${M("6x = 180")}, ${M("x = 30")} and the angles are 30°, 60° and 90°.</p>
<p>An exterior angle of 130° with one far interior angle of 45° leaves ${M("130 − 45 = 85°")} for the other far angle.</p>
<p>In an isosceles triangle the two equal sides sit across from two equal angles.</p>`
    },
    {
      id: "sides", title: "Which side lengths are possible",
      short: "The third side is between the difference and the sum of the other two.",
      body: `<p>With sides 4 and 9, the third side must be more than ${M("9 − 4 = 5")} and less than ${M("9 + 4 = 13")}. The longest side always faces the largest angle.</p>`
    },
    {
      id: "congruent", title: "Congruent triangles",
      short: "SSS, SAS, ASA and AAS prove congruence. SSA and AAA do not.",
      body: `<p>Congruent triangles are exact copies: matching sides and angles are equal. Two sides and the angle <b>between</b> them (SAS) is enough; two sides and an angle that is <b>not</b> between them (SSA) is not, and three angles (AAA) only gives similarity.</p>`
    },
    {
      id: "similar", title: "Similar triangles",
      short: "Match the angles, then set up a proportion between matching sides.",
      body: `<p>When ${M("DE")} is drawn parallel to ${M("BC")} inside triangle ${M("ABC")}, triangle ${M("ADE")} is similar to triangle ${M("ABC")}, because they share angle ${M("A")} and the parallel lines make the other angles match.</p>`,
      lab: { type: "steps", title: "Similar triangle walkthrough",
        intro: "In triangle ABC, D is on AB, E is on AC and DE ∥ BC.",
        sets: [
          { name: "Find BC", steps: [
            ["AD = 4, DB = 6, DE = 5", "The whole side AB is 4 + 6 = 10."],
            ["AD/AB = DE/BC", "4/10 = 5/BC."],
            ["BC = 12.5", "Use the whole side AB, not DB."]] },
          { name: "Areas", steps: [
            ["Side ratio 4 : 10 = 2 : 5", "Square it for area."],
            ["Area ratio 4 : 25", "Small triangle has 4/25 of the big one's area."]] }
        ] },
      trap: { title: "Trap: using the piece instead of the whole side", html: `<p>With AD = 4 and DB = 6, <span class="ch-no">wrong:</span> ${M("4/6 = 5/BC")}. <span class="ch-yes">Right:</span> ${M("4/10 = 5/BC")}, because the big triangle's side is all of AB.</p>` }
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
      exp: "The side ratio is √4 : √9 = 2 : 3. Perimeters scale like sides: 18 × 3/2 = 27." }
  ],
  takeaway: "Angles add to 180°, an exterior angle equals the two far angles, and a third side sits between the difference and sum of the other two. For similar triangles, match angles, use whole sides in the proportion, and square the ratio for area."
};
