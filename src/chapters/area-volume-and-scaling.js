// Chapter: Area, volume and scaling (Math, Unit 4: Geometry and Trigonometry, chapter 1). Drawn by assets/chapter.js.
// All wording and examples are original to this site.
const M = (s) => `<span class="ls-math">${s}</span>`;

module.exports = {
  h1: "Area, volume and scaling",
  unit: "Math · Unit 4: Geometry and Trigonometry · Chapter 1",
  minutes: 11,
  lesson: "area-and-volume",
  next: ["lines-angles-and-transversals", "Lines, angles and parallel lines"],
  intro: "Most area and volume formulas are on the reference sheet the SAT gives you. What the test really checks is whether you use the right height, split odd shapes into simple ones, and know what happens when a shape is scaled.",
  inShort: [
    "The height of a triangle, parallelogram or trapezoid is always perpendicular to the base, never a slanted side.",
    "Split odd shapes into rectangles, triangles and circles, then add or subtract.",
    "Scale every length by k and area scales by k², volume by k³."
  ],
  keys: [
    { big: "⊥", t: "Use the true height", d: "Perpendicular to the base." },
    { big: "k²", t: "Area scaling", d: "Two lengths multiply." },
    { big: "k³", t: "Volume scaling", d: "Three lengths multiply." }
  ],
  sections: [
    {
      id: "area", title: "Area formulas and the height trap",
      short: "Rectangle lw, triangle ½bh, trapezoid ½h(b₁ + b₂), circle πr².",
      body: `<p>A trapezoid with parallel sides 9 and 15 and height 4 has area ${M("½ · 4 · (9 + 15) = 48")}. The height is the straight-across distance between the parallel sides.</p>
<p>For odd shapes, break them up. A 10-by-6 rectangle with a half circle of radius 3 attached to one short side has area ${M("60 + ½ · π · 3² = 60 + 4.5π")}.</p>`,
      trap: { title: "Trap: the slanted side is not the height", html: `<p>A parallelogram with base 9, slanted side 5 and height 4 has area ${M("9 × 4 = 36")}. <span class="ch-no">Wrong:</span> ${M("9 × 5 = 45")}.</p>` }
    },
    {
      id: "volume", title: "Volume formulas",
      short: "Prism and cylinder: base area × height. Cone and pyramid: one third of that.",
      body: `<p>Rectangular prism ${M("lwh")}. Cylinder ${M("πr²h")}. Cone ${M("⅓πr²h")}. Pyramid ${M("⅓lwh")}. Sphere ${M("⁴⁄₃πr³")}.</p>
<p>A cone and a cylinder with the same radius and height: the cone holds exactly one third as much.</p>`
    },
    {
      id: "scale", title: "Scaling shapes",
      short: "Lengths × k, areas × k², volumes × k³.",
      body: `<p>If one length changes and others don't, multiply only that part of the formula. If every length changes by the same factor, use the powers.</p>`,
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
            ["24 × 125 / 8 = 375", "Done."]] }
        ] },
      worked: { title: "Worked example: changing two parts",
        stem: "A cone's radius is multiplied by 3 and its height is multiplied by 1/3. How does its volume change?",
        steps: [
          ["Look at the formula.", "V = ⅓πr²h. The radius is squared; the height is not."],
          ["Radius effect.", "3² = 9."],
          ["Height effect.", "× 1/3."],
          ["Combine.", "9 × 1/3 = 3. The volume triples."]] }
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
      exp: "⁴⁄₃πr³ = 36π gives r³ = 27, so r = 3. The cylinder's volume is π · 3² · h = 9πh, and 9πh = 36π gives h = 4." }
  ],
  takeaway: "Use the perpendicular height, split odd shapes into simple ones, and remember lengths × k, areas × k², volumes × k³. When only some lengths change, multiply just the parts of the formula they touch."
};
