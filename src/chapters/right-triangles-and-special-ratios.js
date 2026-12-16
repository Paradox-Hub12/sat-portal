// Chapter: Right triangles and special ratios (Math, Unit 4: Geometry and Trigonometry, chapter 4). Drawn by assets/chapter.js.
// All wording and examples are original to this site.
const M = (s) => `<span class="ls-math">${s}</span>`;

const TABLE = `<div class="ch-wrap"><table class="ch-data"><thead><tr><th scope="col">Triangle</th><th scope="col">Short leg</th><th scope="col">Other leg</th><th scope="col">Hypotenuse</th></tr></thead>
<tbody><tr><th scope="row">45°-45°-90°</th><td>${M("x")}</td><td>${M("x")}</td><td>${M("x√2")}</td></tr>
<tr><th scope="row">30°-60°-90°</th><td>${M("x")}</td><td>${M("x√3")}</td><td>${M("2x")}</td></tr></tbody></table></div>`;

module.exports = {
  h1: "Right triangles and special ratios",
  unit: "Math · Unit 4: Geometry and Trigonometry · Chapter 4",
  minutes: 11,
  lesson: "right-triangles-and-trigonometry",
  next: ["trigonometry", "Trigonometry: SOH-CAH-TOA"],
  intro: "Right triangles are among the most tested shapes in SAT geometry. Three tools cover almost every question: the Pythagorean theorem, a few whole-number triangles worth recognizing, and the two special triangles.",
  inShort: [
    "a² + b² = c², where c is the hypotenuse, the side across from the right angle.",
    "45°-45°-90°: sides x, x, x√2. 30°-60°-90°: sides x, x√3, 2x.",
    "The distance between two points is the Pythagorean theorem on the horizontal and vertical gaps."
  ],
  keys: [
    { big: "a²+b²=c²", t: "Pythagoras", d: "c is always the longest side." },
    { big: "x√2", t: "45-45-90", d: "Hypotenuse = leg × √2." },
    { big: "x, x√3, 2x", t: "30-60-90", d: "Hypotenuse = 2 × short leg." }
  ],
  sections: [
    {
      id: "pythag", title: "The Pythagorean theorem",
      short: "Legs squared add to the hypotenuse squared. When you know the hypotenuse, subtract.",
      body: `<p>Legs 9 and 40: ${M("81 + 1600 = 1681")}, so the hypotenuse is 41. A leg of 11 with hypotenuse 61: ${M("61² − 11² = 3721 − 121 = 3600")}, so the other leg is 60.</p>
<p>Whole-number sets such as 9-40-41 and 11-60-61, and multiples of any set (18-80-82), save time when you spot them.</p>`,
      trap: { title: "Trap: adding when you should subtract", html: `<p>If the hypotenuse is given, the missing side is a leg: ${M("b² = c² − a²")}. <span class="ch-no">Wrong:</span> ${M("11² + 61²")}, which gives a side longer than the hypotenuse.</p>` }
    },
    {
      id: "special", title: "The two special triangles",
      short: "Learn the side patterns once; they are on the reference sheet too.",
      body: `${TABLE}<p>A square's diagonal splits it into two 45-45-90 triangles, so a square with side 5 has diagonal ${M("5√2")}. An equilateral triangle's height splits it into two 30-60-90 triangles.</p>`,
      lab: { type: "steps", title: "Special triangle walkthrough",
        intro: "Step through each one.",
        sets: [
          { name: "45-45-90, hypotenuse 10", steps: [
            ["Hypotenuse = leg × √2", "So leg = 10 / √2."],
            ["10 / √2 = 10√2 / 2 = 5√2", "Both legs are 5√2."]] },
          { name: "30-60-90, hypotenuse 14", steps: [
            ["Hypotenuse = 2 × short leg", "Short leg = 7."],
            ["Long leg = short leg × √3", "Long leg = 7√3."]] }
        ] }
    },
    {
      id: "distance", title: "Distance in the coordinate plane",
      short: "Draw the right triangle: horizontal gap and vertical gap are the legs.",
      body: `<p>From ${M("(1, −3)")} to ${M("(6, 9)")}: the gaps are 5 and 12, so the distance is ${M("√(25 + 144) = 13")}.</p>`,
      worked: { title: "Worked example: equilateral triangle area",
        stem: "An equilateral triangle has sides of length 10. What is its area?",
        steps: [
          ["Drop the height.", "It splits the base into 5 and 5 and makes two 30-60-90 triangles."],
          ["Height.", "The short leg is 5, so the height (long leg) is 5√3."],
          ["Area.", "½ × 10 × 5√3 = 25√3."]] }
    }
  ],
  check: [
    { lvl: "Easy", stem: "A right triangle has legs of length 20 and 48. What is the length of the hypotenuse?", num: 52,
      exp: "20² + 48² = 400 + 2304 = 2704, and √2704 = 52. (It's 4 times a 5-12-13 triangle.)" },
    { lvl: "Easy", stem: "A square has sides of length 7. What is the length of its diagonal?", choices: ["7√2", "14", "7√3", "49"], answer: 0,
      why: ["The diagonal is the hypotenuse of a 45-45-90 triangle with legs 7.", "That adds the two sides.", "That's the 30-60-90 pattern.", "That's the area."] },
    { lvl: "Medium", stem: "In a 30°-60°-90° triangle, the hypotenuse has length 18. What is the length of the longer leg?", choices: ["9√3", "9", "18√3", "6√3"], answer: 0,
      why: ["Short leg 9, long leg 9√3.", "That's the shorter leg.", "That multiplies the hypotenuse by √3.", "That divides 18 by 3 instead of 2."] },
    { lvl: "Medium", stem: "What is the distance between the points (−2, 1) and (4, 9)?", num: 10,
      exp: "The horizontal gap is 6 and the vertical gap is 8, so √(36 + 64) = 10." },
    { lvl: "Medium", stem: "A right triangle has a hypotenuse of 29 and one leg of 20. What is the length of the other leg?", num: 21,
      exp: "29² − 20² = 841 − 400 = 441, and √441 = 21." },
    { lvl: "Hard", stem: "An equilateral triangle has a height of 6√3. What is its area?", choices: ["36√3", "72√3", "18√3", "27√3"], answer: 0,
      why: ["The height is the long leg of a 30-60-90 triangle, so the short leg is 6 and each side is 12. Area ½ × 12 × 6√3 = 36√3.", "This finds the side, 12, but forgets the ½.", "This uses half the side, 6, as the base.", "This treats the height, 6√3, as the side length."] }
  ],
  takeaway: "Use a² + b² = c² and subtract when the hypotenuse is given. Know 45-45-90 (x, x, x√2) and 30-60-90 (x, x√3, 2x), and turn any distance question into a right triangle."
};
