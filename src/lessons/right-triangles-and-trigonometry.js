// Lesson: Right triangles and trigonometry (Geometry and Trigonometry). Drawn by assets/lesson.js; built by tools/build-pages.js.
// `answer` is the index of the right choice as written; the page moves it to a random, balanced position on every visit.
const M = (s) => `<span class="ls-math">${s}</span>`;

module.exports = {
  h1: "Right triangles and trigonometry: sides and ratios",
  intro: "Find missing sides of right triangles with the Pythagorean theorem and the special 45-45-90 and 30-60-90 triangles, and use sine, cosine and tangent to connect an angle to the ratio of two sides.",
  hook: { stem: "A ladder 13 feet long leans against a wall. Its foot is 5 feet from the base of the wall. How high up the wall does the ladder reach?",
    choices: ["12 feet", "8 feet", "18 feet", "13.9 feet"], answer: 0,
    why: ["The wall, the ground and the ladder make a right triangle with hypotenuse 13: 5² + h² = 13², so h² = 169 − 25 = 144 and h = 12.", "8 is 13 − 5. Sides of a right triangle don't subtract like that; their squares do.", "18 is 13 + 5. The ladder is the longest side, so the height must be less than 13.", "This adds the squares (25 + 169) instead of subtracting. The ladder is the hypotenuse, so its square is the total."] },
  basics: [
    { title: "The Pythagorean theorem",
      html: "<p>In a right triangle with legs <b>a</b> and <b>b</b> and hypotenuse <b>c</b>:</p><p class=\"ls-big\">" + M("a² + b² = c²") + "</p><ul><li>The <b>hypotenuse</b> is the longest side, across from the right angle.</li><li>To find a leg, subtract: " + M("b² = c² − a²") + ".</li></ul><p>Common whole-number sets: <b>3-4-5</b>, <b>5-12-13</b>, <b>8-15-17</b>, <b>7-24-25</b>, and their multiples like 6-8-10.</p>",
      visual: '<div class="ls-vis"><div class="ls-flow"><span class="a">6² + 8²</span><span class="ls-arr">=</span><span class="a">36 + 64</span><span class="ls-arr">=</span><span class="g">100 = 10²</span></div></div>',
      check: { stem: "A right triangle has legs of length 9 and 12. How long is the hypotenuse?", choices: ["15", "21", "√63", "10.5"], answer: 0,
        why: ["81 + 144 = 225, and √225 = 15. It's a 3-4-5 triangle scaled by 3.", "21 adds the legs. Add their squares, then take the square root.", "√63 subtracts the squares (144 − 81). Subtract only when finding a leg.", "10.5 is the average of the legs. The hypotenuse is always longer than each leg."] } },
    { title: "Two special right triangles",
      html: "<p>The reference sheet gives these. Their sides always come in the same ratio:</p><ul><li><b>45°-45°-90°</b>: " + M("x : x : x√2") + ". Half of a square, cut along the diagonal.</li><li><b>30°-60°-90°</b>: " + M("x : x√3 : 2x") + ". The short leg is across from 30°, and the hypotenuse is twice the short leg.</li></ul>",
      visual: '<div class="ls-vis"><div class="ls-box"><b>45-45-90</b><br>legs 5 and 5, hypotenuse 5√2</div><div class="ls-box"><b>30-60-90</b><br>short leg 4, long leg 4√3, hypotenuse 8</div></div>',
      check: { stem: "In a 30°-60°-90° triangle, the hypotenuse is 14. How long is the side across from the 30° angle?", choices: ["7", "7√3", "14√3", "28"], answer: 0,
        why: ["The short leg (across from 30°) is half the hypotenuse: 14 ÷ 2 = 7.", "7√3 is the long leg, across from 60°.", "This multiplies instead of dividing. Every leg is shorter than the hypotenuse.", "28 doubles the hypotenuse. The hypotenuse is double the short leg, not the other way around."] } },
    { title: "SOH CAH TOA",
      html: "<p>Stand at an acute angle A. The side across from it is <b>opposite</b>, the leg touching it is <b>adjacent</b>, and the longest side is the <b>hypotenuse</b>.</p><ul><li>" + M("sin A = opposite / hypotenuse") + " (SOH)</li><li>" + M("cos A = adjacent / hypotenuse") + " (CAH)</li><li>" + M("tan A = opposite / adjacent") + " (TOA)</li></ul><p class=\"ls-muted ls-small\">Change the hypotenuse: the sides grow, but the ratios for the same angle don't change. That's why trig works.</p>",
      visual: { scene: "trig", alt: "A right triangle with angle A and its three sides labeled", start: { A: 30, c: 10 } },
      check: { stem: "In right triangle ABC, angle C is the right angle, AC = 8, BC = 6 and AB = 10. What is tan A?", choices: ["3/4", "4/3", "3/5", "4/5"], answer: 0,
        why: ["From A, the opposite side is BC = 6 and the adjacent leg is AC = 8: 6/8 = 3/4.", "4/3 is adjacent over opposite, which is tan B.", "3/5 is opposite over hypotenuse, which is sin A.", "4/5 is adjacent over hypotenuse, which is cos A."] } },
    { title: "Sine of one angle = cosine of the other",
      html: "<p>The two acute angles of a right triangle add to 90°. The side <b>opposite</b> one is <b>adjacent</b> to the other, so:</p><p class=\"ls-big\">" + M("sin x° = cos(90° − x°)") + "</p><p>The SAT loves this: if " + M("sin 25° = k") + ", then " + M("cos 65° = k") + " too.</p>",
      check: { stem: `In a right triangle, ${M("sin A = 0.6")}. If B is the other acute angle, what is ${M("cos B")}?`, choices: ["0.6", "0.4", "0.8", "1.6"], answer: 0,
        why: ["A and B add to 90°, so the side opposite A is adjacent to B. cos B = sin A = 0.6.", "0.4 is 1 − 0.6. Sine and cosine don't add to 1.", "0.8 would be cos A (from a 3-4-5 triangle), not cos B.", "No sine or cosine in a right triangle can be more than 1."] } }
  ],
  glossary: [
    ["Hypotenuse", "The longest side of a right triangle, across from the right angle."], ["Legs", "The two sides that form the right angle."],
    ["Pythagorean theorem", "a² + b² = c² for legs a, b and hypotenuse c."], ["Opposite side", "The side across from the angle you're working with."],
    ["Adjacent side", "The leg that touches the angle you're working with."], ["Sine / cosine / tangent", "opp/hyp, adj/hyp and opp/adj for an acute angle."],
    ["45-45-90 triangle", "Sides in the ratio x : x : x√2."], ["30-60-90 triangle", "Sides in the ratio x : x√3 : 2x."],
    ["Complementary angles", "Two angles that add to 90°; sin of one equals cos of the other."]
  ],
  practice: { type: "explore", label: "Tilt it", title: "Practice: steer the triangle", scene: "trig", alt: "A right triangle you can reshape", start: { A: 50, c: 6 },
    intro: "<p>Change the angle and the hypotenuse to meet each goal. Watch the readout of sin, cos and tan.</p>",
    targets: [{ want: { opp: 5 }, tol: 0.01, txt: "Make the side opposite angle A exactly 5 units long." },
      { want: { tan: 1 }, tol: 0.001, txt: "Make the two legs the same length, so tan A = 1." },
      { want: { cos: 0.5 }, tol: 0.001, txt: "Make the adjacent side exactly half the hypotenuse: cos A = 0.5." }],
    done: "30° makes the opposite side half the hypotenuse, 45° makes the legs equal, and 60° makes the adjacent side half." },
  worked: { stem: "In right triangle PQR, angle R is the right angle, PQ = 20 and sin P = 3/5. What is the length of QR?",
    choices: ["12", "16", "15", "100/3"], answer: 0,
    steps: [["Label the sides from angle P.", "The hypotenuse is PQ (across from the right angle R). The side opposite P is QR."],
      ["Write sin P with those sides.", M("sin P = QR / PQ = QR / 20") + "."],
      ["Set it equal to 3/5.", M("QR / 20 = 3/5") + ", so " + M("QR = 20 × 3/5 = 12") + "."],
      ["QR = 12.", "Check: it's a 3-4-5 triangle scaled by 4: 12, 16, 20 ✓", "reveal"],
      ["Why the others fail.", "16 is PR, the side adjacent to P. 15 uses 3/4, which is tan P, not sin P. 100/3 divides 20 by 3/5 instead of multiplying.", "eliminate"]] },
  yourTurnIntro: "Your turn: use a special triangle, then a trig ratio in a real situation.",
  yourTurn: [
    { type: "fill", stem: `A square has a diagonal of length ${M("8√2")}. Find its side and its area.`,
      rows: [{ pre: "The diagonal cuts it into two 45-45-90 triangles, with hypotenuse x√2 = 8√2, so the side x =", label: "Side", answer: 8, hint: "Match x√2 with 8√2.", ok: "Each side is 8." },
        { pre: "Area of the square: 8 × 8 =", label: "Area", answer: 64, hint: "Side times side.", ok: "The area is 64." }],
      done: "Side 8, area 64." },
    { type: "mc", stem: "Now a trig ratio in context.", q: { stem: "A ramp rises at an angle of x° from the ground. The ramp is 10 meters long, and cos x° = 0.96. How far does the ramp extend along the ground?",
      choices: ["9.6 meters", "0.96 meters", "10.4 meters", "2.8 meters"], answer: 0,
      why: ["The ground is adjacent to the angle, and the ramp is the hypotenuse: adjacent = 10 × 0.96 = 9.6.", "0.96 is a ratio, not a length. Multiply it by the hypotenuse.", "This divides 10 by 0.96. The ground distance must be shorter than the ramp.", "2.8 is the height of the ramp (from √(100 − 92.16)), the opposite side, not the ground."] } }
  ],
  checks: [
    { stem: "A right triangle has a hypotenuse of 17 and one leg of 8. How long is the other leg?", choices: ["15", "9", "√353", "25"], answer: 0,
      why: ["289 − 64 = 225, and √225 = 15.", "9 is 17 − 8. Subtract the squares, not the sides.", "√353 adds the squares. 17 is the hypotenuse, so subtract.", "25 adds the sides."] },
    { stem: `Angles A and B are the acute angles of a right triangle. If ${M("cos A = 5/13")}, what is ${M("sin B")}?`, choices: ["5/13", "12/13", "13/5", "5/12"], answer: 0,
      why: ["A and B add to 90°, so sin B = cos A = 5/13.", "12/13 is sin A, not sin B.", "13/5 is upside down. A sine is never more than 1.", "5/12 is a tangent ratio, not a sine."] },
    { stem: "An isosceles right triangle has legs of length 6. What is the length of the hypotenuse?", choices: [M("6√2"), M("12"), M("6√3"), M("3√2")], answer: 0,
      why: ["An isosceles right triangle is 45-45-90, so the hypotenuse is leg × √2 = 6√2.", "12 is 6 + 6. Check: 6² + 6² = 72, and √72 = 6√2 ≈ 8.5.", "√3 belongs to the 30-60-90 triangle.", "3√2 is shorter than the legs, but the hypotenuse is the longest side."] }
  ],
  drill: [
    { skill: "Pythagorean theorem", lvl: "Easy", stem: "A right triangle has legs of length 7 and 24. What is the length of its hypotenuse?", answer: 25, exp: "49 + 576 = 625, and √625 = 25." },
    { skill: "SOH CAH TOA", lvl: "Easy", stem: "In a right triangle, the side opposite angle A is 5 and the hypotenuse is 13. What is sin A?", choices: ["5/13", "12/13", "5/12", "13/5"], answer: 0, exp: "sin = opposite/hypotenuse = 5/13." },
    { skill: "Special triangles", lvl: "Easy", stem: "In a 30°-60°-90° triangle, the shortest side is 9. What is the hypotenuse?", answer: 18, exp: "The hypotenuse is twice the short leg: 2 × 9 = 18." },
    { skill: "Complementary angles", lvl: "Medium", stem: `If ${M("sin 32° = a")}, which must also equal ${M("a")}?`, choices: [M("cos 58°"), M("cos 32°"), M("sin 58°"), M("tan 58°")], answer: 0, exp: "32 + 58 = 90, so sin 32° = cos 58°." },
    { skill: "Trig in context", lvl: "Medium", stem: "From a point on the ground 40 feet from the base of a building, the angle up to the top has tan x° = 1.5. How tall is the building, in feet?", answer: 60, exp: "tan = opposite/adjacent: height/40 = 1.5, so height = 60." },
    { skill: "Pythagorean theorem", lvl: "Medium", stem: "A rectangle is 20 inches long and 15 inches wide. How long is its diagonal?", choices: ["25 inches", "35 inches", "√175 inches", "17.5 inches"], answer: 0, exp: "400 + 225 = 625, √625 = 25 (a 3-4-5 triangle times 5)." },
    { skill: "Special triangles", lvl: "Medium", stem: "An equilateral triangle has sides of length 10. What is its height?", choices: [M("5√3"), M("5"), M("10√3"), M("5√2")], answer: 0, exp: "The height splits it into two 30-60-90 triangles with hypotenuse 10 and short leg 5, so the height (long leg) is 5√3." },
    { skill: "SOH CAH TOA", lvl: "Hard", stem: `In right triangle ABC, angle C is 90° and ${M("tan A = 8/15")}. What is ${M("cos A")}?`, choices: ["15/17", "8/17", "8/15", "17/15"], answer: 0, exp: "Opposite 8, adjacent 15, so the hypotenuse is √(64 + 225) = 17. cos A = adjacent/hypotenuse = 15/17." },
    { skill: "Special triangles", lvl: "Hard", stem: `The diagonal of a square is ${M("10")}. What is the area of the square?`, answer: 50, exp: "Side = 10/√2, so area = (10/√2)² = 100/2 = 50." },
    { skill: "Similar right triangles", lvl: "Hard", stem: "Triangles ABC and DEF are right triangles with right angles at C and F, and angle A = angle D. If AB = 26, BC = 10 and DE = 13, what is sin D?", choices: ["5/13", "12/13", "5/12", "10/13"], answer: 0, exp: "The triangles are similar, so sin D = sin A = BC/AB = 10/26 = 5/13. DE isn't needed." }
  ],
  takeaway: "In a right triangle, a² + b² = c². Know the 45-45-90 (x, x, x√2) and 30-60-90 (x, x√3, 2x) patterns. SOH CAH TOA turns an angle into a side ratio, and sin of one acute angle equals cos of the other.",
  sheet: "<b>Right triangles:</b> a² + b² = c² (3-4-5, 5-12-13, 8-15-17). 45-45-90: x, x, x√2. 30-60-90: x, x√3, 2x. sin = opp/hyp, cos = adj/hyp, tan = opp/adj. sin x° = cos(90° − x°). Similar triangles have equal trig ratios."
};
