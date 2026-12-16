// Checkpoint: Geometry and Trigonometry. Drawn by assets/checkpoint.js; built into /study/checkpoints/geometry-and-trigonometry/.
// All questions are original to this site.
const M = (s) => `<span class="ls-math">${s}</span>`;

module.exports = {
  h1: "Geometry and Trigonometry checkpoint",
  eyebrow: "Math · Unit 4 · Checkpoint",
  intro: "Twelve questions on angles, triangles, area and volume, trigonometry and circles, from easy to hard. See which geometry skills are ready for test day.",
  minutes: 18,
  skills: [["area-and-volume", "Area and volume"], ["lines-angles-and-triangles", "Lines, angles and triangles"], ["right-triangles-and-trigonometry", "Right triangles and trigonometry"], ["circles", "Circles"]],
  items: [
    { skill: "lines-angles-and-triangles", lvl: "Easy", stem: `Two angles form a straight line. One measures ${M("3x°")} and the other measures ${M("(2x + 30)°")}. What is the value of ${M("x")}?`, num: 30,
      exp: "Angles on a straight line add to 180°: 3x + 2x + 30 = 180, so 5x = 150 and x = 30." },
    { skill: "area-and-volume", lvl: "Easy", stem: "A circle has a diameter of 12. What is its area?", choices: [`${M("36π")}`, `${M("144π")}`, `${M("12π")}`, `${M("24π")}`], answer: 0,
      why: ["The radius is 6, and πr² = 36π.", "This uses the diameter as the radius.", "12π is the circumference.", "This uses 2πr with the diameter, 12, as the radius."] },
    { skill: "right-triangles-and-trigonometry", lvl: "Easy", stem: "A right triangle has legs of length 9 and 12. What is the length of its hypotenuse?", num: 15,
      exp: "9² + 12² = 81 + 144 = 225, and √225 = 15. (It is the 3-4-5 triangle times 3.)" },
    { skill: "area-and-volume", lvl: "Easy", stem: "A box shaped like a rectangular prism measures 4 by 5 by 6 inches. What is its volume, in cubic inches?", choices: ["120", "15", "148", "74"], answer: 0,
      why: ["4 × 5 × 6 = 120.", "This adds the edges.", "148 is the surface area, 2(20 + 24 + 30).", "74 is half the surface area, 20 + 24 + 30; volume multiplies all three edges."] },
    { skill: "lines-angles-and-triangles", lvl: "Medium", stem: "An isosceles triangle has a vertex angle of 40°. What is the measure, in degrees, of each base angle?", num: 70,
      exp: "The base angles are equal and the three angles add to 180°: 40 + 2b = 180, so b = 70." },
    { skill: "right-triangles-and-trigonometry", lvl: "Medium", stem: `In right triangle ABC, angle C is the right angle and ${M("sin A = 5/13")}. What is ${M("cos A")}?`, choices: [`${M("12/13")}`, `${M("5/12")}`, `${M("13/12")}`, `${M("13/5")}`], answer: 0,
      why: ["The opposite side is 5 and the hypotenuse 13, so the adjacent side is √(169 − 25) = 12. cos A = 12/13.", "5/12 is tan A.", "13/12 is the reciprocal of cos A.", "13/5 is the reciprocal of sin A."] },
    { skill: "circles", lvl: "Medium", stem: `What are the center and radius of the circle ${M("(x − 3)² + (y + 2)² = 49")}?`, choices: ["Center (3, −2), radius 7", "Center (−3, 2), radius 7", "Center (3, −2), radius 49", "Center (−3, 2), radius 49"], answer: 0,
      why: ["In (x − h)² + (y − k)² = r², h = 3, k = −2 and r² = 49, so r = 7.", "The signs in the equation are the opposite of the center's coordinates.", "49 is r², not r.", "Both the signs and the radius are off."] },
    { skill: "lines-angles-and-triangles", lvl: "Medium", stem: "Triangle P has sides of length 4, 6 and 8. Triangle Q is similar to triangle P, and its shortest side has length 10. What is the length of the longest side of triangle Q?", num: 20,
      exp: "The scale factor is 10 ÷ 4 = 2.5, so the longest side is 8 × 2.5 = 20." },
    { skill: "circles", lvl: "Medium", stem: "A circle has a radius of 9. What is the length of an arc cut off by a central angle of 120°?", choices: [`${M("6π")}`, `${M("27π")}`, `${M("3π")}`, `${M("18π")}`], answer: 0,
      why: ["120° is 1/3 of the circle. The circumference is 18π, and 18π ÷ 3 = 6π.", "27π is the area of the sector, not the arc length.", "This uses the radius in place of the diameter.", "18π is the whole circumference."] },
    { skill: "right-triangles-and-trigonometry", lvl: "Hard", stem: `For an angle measure ${M("x")} with ${M("0 < x < 60")}, ${M("sin(x°) = cos((2x − 30)°)")}. What is the value of ${M("x")}?`, num: 40,
      exp: "sin of an angle equals cos of its complement, so x + (2x − 30) = 90. Then 3x = 120 and x = 40." },
    { skill: "area-and-volume", lvl: "Hard", stem: "The radius of a cylinder is doubled and its height is cut in half. The new volume is how many times the original volume?", choices: ["2", "1", "4", "8"], answer: 0,
      why: ["V = πr²h. Doubling r multiplies the volume by 4; halving h divides by 2. 4 ÷ 2 = 2.", "This treats doubling and halving as cancelling out, but the radius is squared.", "This forgets to halve the height.", "This cubes the 2 as if every length doubled."] },
    { skill: "circles", lvl: "Hard", stem: `The equation ${M("x² + y² − 6x + 10y = 2")} defines a circle in the xy-plane. What is the radius of the circle?`, num: 6,
      exp: "Complete the square: (x² − 6x + 9) + (y² + 10y + 25) = 2 + 9 + 25, so (x − 3)² + (y + 5)² = 36. The radius is √36 = 6." }
  ]
};
