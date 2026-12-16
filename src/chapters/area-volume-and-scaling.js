// Chapter: Area, volume and scaling (Math, Unit 4: Geometry and Trigonometry, chapter 1). Drawn by assets/chapter.js.
// All wording and examples are original to this site.
const M = (s) => `<span class="ls-math">${s}</span>`;

module.exports = {
  h1: "Area, volume and scaling",
  unit: "Math · Unit 4: Geometry and Trigonometry · Chapter 1",
  minutes: 18,
  lesson: "area-and-volume",
  next: ["lines-angles-and-transversals", "Lines, angles and parallel lines"],
  intro: "Most area and volume formulas are printed on the reference sheet the SAT gives you, so this chapter is not about memorizing. It is about what the test really checks: picking the right height, breaking odd shapes into simple ones, working backward from a volume, handling units, and knowing exactly what happens when a shape is scaled.",
  inShort: [
    "Area counts square units and uses two lengths. Volume counts cubic units and uses three.",
    "The height of a triangle, parallelogram or trapezoid is perpendicular to the base, never a slanted side.",
    "Split odd shapes into rectangles, triangles and circles, then add or subtract.",
    "Prisms and cylinders: base area × height. Cones and pyramids: one third of that.",
    "Scale every length by k and area scales by k², volume by k³."
  ],
  keys: [
    { big: "⊥", t: "Use the true height", d: "Perpendicular to the base." },
    { big: "k²", t: "Area scaling", d: "Two lengths multiply." },
    { big: "k³", t: "Volume scaling", d: "Three lengths multiply." }
  ],
  sections: [
    {
      id: "why", title: "What these questions test",
      short: "Area is how many unit squares cover a shape. Volume is how many unit cubes fill it.",
      body: `<p>Area measures how much flat surface a shape covers, counted in unit squares. A rectangle 5 units long and 3 units wide is covered by 3 rows of 5 squares, so its area is ${M("5 × 3 = 15")} square units. That picture explains every area formula: you are always multiplying <b>two lengths</b> that meet at a right angle.</p>
<p>Volume measures how much space a solid fills, counted in unit cubes. A box 5 by 3 by 2 holds 2 layers of 15 cubes, so its volume is ${M("30")} cubic units. Every volume multiplies <b>three lengths</b>. Keep this \"two lengths versus three lengths\" idea in mind; it is the whole secret of the scaling section later.</p>
<p>Geometry and trigonometry make up roughly 5 to 7 of the 44 Math questions. During each Math module you can open a <b>reference sheet</b> at any time with the area of a circle, rectangle and triangle, the Pythagorean theorem, the special right triangles, and the volumes of a box, cylinder, sphere, cone and pyramid. The trapezoid is <b>not</b> on it, and neither is surface area, so those two are worth knowing by heart.</p>`
    },
    {
      id: "area", title: "Area formulas and the height trap",
      short: "Rectangle lw, triangle ½bh, parallelogram bh, trapezoid ½h(b₁ + b₂), circle πr².",
      body: `<p>Here are the five flat shapes you need, and where each formula comes from:</p>
<ul><li><b>Rectangle:</b> ${M("A = lw")}. Rows times columns of unit squares.</li>
<li><b>Parallelogram:</b> ${M("A = bh")}. Slice a triangle off one end and slide it to the other, and you get a rectangle with the same base and height.</li>
<li><b>Triangle:</b> ${M("A = ½bh")}. Two copies of any triangle fit together into a parallelogram, so one triangle is half of it.</li>
<li><b>Trapezoid:</b> ${M("A = ½h(b₁ + b₂)")}. Average the two parallel sides, then multiply by the height. Parallel sides 9 and 15 with height 4 give ${M("4 × 12 = 48")}.</li>
<li><b>Circle:</b> ${M("A = πr²")}, and the distance around is ${M("C = 2πr")}.</li></ul>
<p>In every one of these, the <b>height</b> is the straight-up distance from the base to the opposite side or vertex, at a right angle to the base. On the SAT it is often drawn as a dashed line with a small square marking the right angle. In an obtuse triangle the height can even fall outside the shape.</p>
<figure class="ch-fig" style="margin:12px 0"><svg viewBox="0 0 320 180" width="320" style="max-width:100%;height:auto" role="img" aria-label="A parallelogram with base 9 and slanted side 5. A dashed vertical segment of length 4 shows the height."><g stroke="currentColor" stroke-width="2" fill="none" stroke-linecap="round" stroke-linejoin="round"><polygon points="60,150 222,150 276,78 114,78"/><line x1="114" y1="78" x2="114" y2="150" stroke-dasharray="5 4" stroke-width="1.5"/><polyline points="114,140 124,140 124,150" stroke-width="1.3"/></g><g fill="currentColor" font-size="12" font-family="inherit"><text x="132" y="168">base 9</text><text x="94" y="120">4</text><text x="254" y="122">5</text><text x="120" y="116" font-size="11">height</text></g></svg><figcaption style="font-size:.85rem;opacity:.75">Area = base × height = 9 × 4 = 36. The slanted side, 5, is not the height.</figcaption></figure>`,
      trap: { title: "Trap: the slanted side is not the height", html: `<p>A parallelogram with base 9, slanted side 5 and height 4 has area ${M("9 × 4 = 36")}. <span class="ch-no">Wrong:</span> ${M("9 × 5 = 45")}. If a figure gives you a slanted side and no height, you usually have to find the height first, often with the Pythagorean theorem.</p>` },
      more: `<p><b>Finding a missing height.</b> An isosceles triangle has two sides of 17 and a base of 16. The height from the top vertex splits the base into two halves of 8, making two right triangles with hypotenuse 17. So ${M("h² + 8² = 17²")}, which gives ${M("h² = 225")} and ${M("h = 15")}, and the area is ${M("½ × 16 × 15 = 120")}. Expect the SAT to hide a right triangle like this inside many area questions.</p>`
    },
    {
      id: "composite", title: "Odd shapes: add or subtract",
      short: "Split a strange shape into simple pieces, or start with a big shape and cut away what isn't there.",
      body: `<p>When a shape isn't on the list, there are two moves. <b>Add:</b> cut it into rectangles, triangles and circle parts, find each area, and add them. <b>Subtract:</b> draw the simple shape that surrounds it, find that area, and take away the missing pieces. Shaded-region questions almost always want subtraction.</p>
<p>A 10-by-6 rectangle with a half circle of radius 3 attached to one short side has area ${M("60 + ½ · π · 3² = 60 + 4.5π")}. Leave π as π until the end; the answer choices usually do.</p>
<figure class="ch-fig" style="margin:12px 0"><svg viewBox="0 0 320 170" width="320" style="max-width:100%;height:auto" role="img" aria-label="A 10 by 6 rectangle with a half circle of radius 3 attached to its right-hand short side."><g stroke="currentColor" stroke-width="2" fill="none" stroke-linecap="round" stroke-linejoin="round"><path d="M 40,40 H 220 A 54 54 0 0 1 220,148 H 40 Z"/><line x1="220" y1="40" x2="220" y2="148" stroke-dasharray="4 4" stroke-width="1.3"/><line x1="220" y1="94.0" x2="274" y2="94.0" stroke-width="1.3"/></g><g fill="currentColor" font-size="12" font-family="inherit"><text x="124.0" y="32">10</text><text x="22" y="98.0">6</text><text x="236" y="88.0" font-size="11">r = 3</text><text x="94.0" y="98.0" font-size="11">60 (rectangle)</text></g></svg><figcaption style="font-size:.85rem;opacity:.75">Cut the shape into pieces: rectangle 10 × 6 = 60, plus half of a circle with radius 3, which is 4.5π.</figcaption></figure>`,
      lab: { type: "steps", title: "Two odd shapes, step by step",
        intro: "Step through each shape and watch it break into simple pieces.",
        sets: [
          { name: "Lawn around a pond", steps: [
            ["A yard is 12 m by 9 m. A 5 m by 4 m rectangular pond sits in it, and grass covers the rest.", "The grass is the yard with a hole in it: subtract."],
            ["Whole yard: 12 × 9 = 108", "The surrounding rectangle."],
            ["Pond: 5 × 4 = 20", "The part that isn't grass."],
            ["Grass: 108 − 20 = 88 m²", "Adding up strips of grass gives the same 88, with more work."]] },
          { name: "Square with a circle cut out", steps: [
            ["A circle of radius 4 sits inside a square, touching all four sides.", "The circle's diameter equals the square's side."],
            ["Square side = 2 × 4 = 8, so square area = 64", "This is the step most people miss."],
            ["Circle area = π · 4² = 16π", "Use the radius, not the diameter."],
            ["Shaded corners: 64 − 16π", "That's about 13.7 square units."]] }
        ] }
    },
    {
      id: "volume", title: "Volume and surface area",
      short: "Prism and cylinder: base area × height. Cone and pyramid: one third of that. Surface area: add the faces.",
      body: `<p>One idea covers most solids: a <b>prism</b> or <b>cylinder</b> is a flat base stacked up to a height, so its volume is ${M("(base area) × h")}. A box is ${M("lwh")}, a cylinder is ${M("πr²h")}, and a triangular prism is ${M("½bh")} (the triangle) times its length.</p>
<p>Solids that come to a point hold exactly one third as much as the matching prism: a cone is ${M("⅓πr²h")} and a pyramid is ${M("⅓ × (base area) × h")}. A sphere is ${M("⁴⁄₃πr³")}. These are all on the reference sheet.</p>
<p><b>Surface area</b> is the total area of the outside, as if you unfolded the solid flat and added up the pieces. A box has three pairs of matching faces: ${M("2lw + 2lh + 2wh")}. A closed cylinder is two circles plus a rectangle that wraps around: ${M("2πr² + 2πrh")}.</p>`,
      worked: { title: "Worked example: how high does the water rise?",
        stem: "An aquarium has a rectangular base 40 cm long and 25 cm wide. A rock is dropped in and sinks completely under the water, and the water level rises by 0.6 cm. What is the volume of the rock?",
        steps: [
          ["Picture the change.", "The extra water height is a thin box with the aquarium's base and a height of 0.6 cm."],
          ["Base area.", `${M("40 × 25 = 1,000")} cm².`],
          ["Volume of the thin box.", `${M("1,000 × 0.6 = 600")} cm³.`],
          ["Answer.", "The rock takes up 600 cm³. The aquarium's height and the starting water level never mattered."]] }
    },
    {
      id: "scale", title: "Scaling shapes",
      short: "Lengths × k, areas × k², volumes × k³.",
      body: `<p>Go back to the two-lengths, three-lengths idea. If every length of a shape is multiplied by ${M("k")}, then each area (two lengths) is multiplied by ${M("k × k = k²")} and each volume (three lengths) by ${M("k³")}. Double every edge of a cube and it needs 4 times the paint and holds 8 times the water.</p>
<p>It also works backward. If two similar shapes have areas in the ratio 9 : 25, their lengths are in the ratio 3 : 5 (take the square root). If their volumes are in the ratio 8 : 27, their lengths are in the ratio 2 : 3 (take the cube root).</p>
<p>If only <b>some</b> lengths change, don't use the powers. Look at the formula and multiply only the parts that changed.</p>`,
      lab: { type: "steps", title: "Scaling walkthrough",
        intro: "Step through each change.",
        sets: [
          { name: "All lengths × 3", steps: [
            ["Every length triples.", "Perimeter and edges: × 3."],
            ["Area: × 3² = × 9", "Each area uses two lengths."],
            ["Volume: × 3³ = × 27", "Each volume uses three lengths."]] },
          { name: "Similar solids 2 : 5", steps: [
            ["Length ratio 2 : 5", "Cube it for volume."],
            ["Volume ratio 8 : 125", "If the small one holds 24, the large one holds 24 × 125/8."],
            ["24 × 125 / 8 = 375", "Done."]] },
          { name: "Only the width doubles", steps: [
            ["A box is 6 × 4 × 5, volume 120.", "Only one length changes."],
            ["New box: 6 × 8 × 5 = 240", "Volume × 2, not × 8."],
            ["Rule: one length × k means volume × k.", "Powers are only for scaling every length."]] }
        ] },
      worked: { title: "Worked example: changing two parts",
        stem: "A cone's radius is multiplied by 3 and its height is multiplied by 1/3. How does its volume change?",
        steps: [
          ["Look at the formula.", "V = ⅓πr²h. The radius is squared; the height is not."],
          ["Radius effect.", "3² = 9."],
          ["Height effect.", "× 1/3."],
          ["Combine.", "9 × 1/3 = 3. The volume triples."]] }
    },
    {
      id: "sat", title: "How the SAT makes it harder",
      short: "Units that need converting, answers that ask for a different measure, and volumes you work backward from.",
      body: `<p>The formulas stay simple. The difficulty comes from what surrounds them:</p>
<ul><li><b>Square and cubic units.</b> 1 yard = 3 feet, but 1 square yard = ${M("3 × 3 = 9")} square feet and 1 cubic yard = ${M("27")} cubic feet. Convert the lengths <i>first</i>, then multiply, and you can't get this wrong.</li>
<li><b>Working backward.</b> You are given the volume or area and asked for a length. Write the formula, put in what you know, and solve for the missing piece.</li>
<li><b>The question asks for something else.</b> You find the radius, but they want the diameter, the circumference, or the surface area. Underline the last few words of the question.</li>
<li><b>Percent changes to dimensions.</b> Increasing each side by 20% multiplies lengths by 1.2 and area by ${M("1.2² = 1.44")}, a 44% increase, not 40%.</li>
<li><b>Hidden right triangles.</b> A slant height, a diagonal or an isosceles side often needs the Pythagorean theorem before any area or volume step.</li></ul>`,
      trap: { title: "Trap: converting after you multiply", html: `<p>A floor is 4 yd by 3 yd. Its area is 12 square yards, which is ${M("12 × 9 = 108")} square feet. <span class="ch-no">Wrong:</span> ${M("12 × 3 = 36")}. Safer: convert first, ${M("12 ft × 9 ft = 108 ft²")}.</p>` }
    },
    {
      id: "timing", title: "Timing and the calculator",
      short: "Open the reference sheet, keep π as a symbol, and let Desmos do the ugly arithmetic.",
      body: `<p>Most of these questions take under a minute once you've drawn or labeled the figure. A few habits keep you fast:</p>
<ul><li><b>Label the figure</b> with every number from the question before you calculate. Missing lengths often appear once you see the picture.</li>
<li><b>Keep π as a symbol</b> until the end. If the choices are decimals, type the final expression into Desmos, which knows π.</li>
<li><b>Use Desmos to work backward.</b> For ${M("⁴⁄₃πr³ = 288π")}, typing ${M("y = (4/3)πx³")} and ${M("y = 288π")} and clicking the crossing gives ${M("x = 6")} without any cube roots by hand.</li>
<li><b>Check reasonableness.</b> A doubled cube should hold 8 times as much, not twice as much. A quick sense check catches most scaling slips.</li></ul>`
    }
  ],
  check: [
    { lvl: "Easy", stem: "A triangle has a base of 14 and a height of 9. What is its area?", num: 63,
      exp: "½ × 14 × 9 = 63." },
    { lvl: "Easy", stem: "A cylinder has a radius of 4 and a height of 10. What is its volume?", choices: ["160π", "40π", "80π", "640π"], answer: 0,
      why: ["π × 4² × 10 = 160π.", "This forgets to square the radius.", "That's 2πrh, the side surface area.", "This uses the diameter, 8, as the radius."] },
    { lvl: "Medium", stem: "Each side of a square is increased by 50%. By what percent does the area increase?", num: 125,
      exp: "The area is multiplied by 1.5² = 2.25, an increase of 125%." },
    { lvl: "Medium", stem: "A trapezoid has parallel sides of length 7 and 13 and a height of 6. What is its area?", choices: ["60", "120", "78", "42"], answer: 0,
      why: ["½ × 6 × (7 + 13) = 60.", "This forgets the ½.", "That's 13 × 6, a rectangle on the longer side.", "That's 7 × 6, a rectangle on the shorter side."] },
    { lvl: "Medium", stem: "Two similar solids have corresponding lengths in the ratio 3 : 4. The smaller solid has a volume of 54 cubic units. What is the volume of the larger solid?", num: 128,
      exp: "The volume ratio is 3³ : 4³ = 27 : 64, so 54 × 64/27 = 128." },
    { lvl: "Hard", stem: "A sphere has a volume of 36π cubic units. A cylinder has the same radius as the sphere and the same volume. What is the height of the cylinder?", num: 4,
      exp: "⁴⁄₃πr³ = 36π gives r³ = 27, so r = 3. The cylinder's volume is π · 3² · h = 9πh, and 9πh = 36π gives h = 4." },
    { lvl: "Medium", stem: "A closed cylinder has a radius of 3 and a height of 5. What is its total surface area?", choices: ["48π", "39π", "45π", "30π"], answer: 0,
      why: ["Two circles, 2 × 9π = 18π, plus the side, 2π × 3 × 5 = 30π. Total 48π.", "This counts only one circular end: 9π + 30π.", "That's the volume, π × 3² × 5.", "That's only the curved side, with no ends."] },
    { lvl: "Hard", stem: "A rectangular garden bed is 12 yards long and 5 yards wide. Soil is spread evenly over it to a depth of 4 inches. How many cubic feet of soil are needed?", num: 180,
      exp: "Convert first: 12 yd = 36 ft, 5 yd = 15 ft, 4 in = 1/3 ft. Volume: 36 × 15 × 1/3 = 180 cubic feet." }
  ],
  takeaway: "Area uses two lengths and volume uses three, which is why scaling every length by k multiplies area by k² and volume by k³. Use the perpendicular height, split or subtract odd shapes, convert units before you multiply, and reread what the question actually asks for."
};
