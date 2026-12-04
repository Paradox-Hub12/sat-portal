// Lesson: Linear inequalities (Algebra). Drawn by assets/lesson.js; built by tools/build-pages.js.
// `answer` is the index of the right choice as written; the page moves it to a random, balanced position on every visit.
const M = (s) => `<span class="ls-math">${s}</span>`;

module.exports = {
  h1: "Linear inequalities",
  intro: "Inequalities describe a range of answers instead of one: at least, at most, more than, fewer than. Learn the four symbols, solve inequalities (and when to flip the sign), turn word limits into math, and test points in two-variable inequalities.",
  hook: { stem: "A moving truck can carry at most 1,500 pounds. The driver weighs 180 pounds, and each box weighs 35 pounds. What is the greatest number of boxes the truck can carry along with the driver?",
    choices: ["37", "38", "42", "43"], answer: 0,
    why: ["180 + 35b ≤ 1,500, so 35b ≤ 1,320 and b ≤ 37.7. The greatest whole number of boxes is 37.", "37.7 rounds to 38, but 38 boxes would be 180 + 1,330 = 1,510 pounds, over the limit. With \"at most,\" round down.", "1,500 ÷ 35 ≈ 42.9 forgets that the driver uses up 180 pounds.", "This forgets the driver and also rounds up."] },
  basics: [
    { title: "Four symbols, one idea",
      html: "<p>An <b>inequality</b> compares two amounts that may not be equal.</p><ul><li>" + M("x < 5") + ": x is <b>less than</b> 5 (5 not included)</li><li>" + M("x ≤ 5") + ": x is <b>at most</b> 5 (5 included)</li><li>" + M("x > 5") + ": x is <b>greater than</b> 5</li><li>" + M("x ≥ 5") + ": x is <b>at least</b> 5</li></ul><p>The answer is a <b>range</b> of numbers. On a number line, an open dot means the end number is not included; a filled dot means it is.</p>",
      visual: '<svg class="ls-svgfig" viewBox="0 0 320 120" role="img" aria-label="Number lines for x less than 2 and x at least 2"><line x1="20" y1="35" x2="300" y2="35" stroke="currentColor" stroke-width="2"/><line x1="20" y1="90" x2="300" y2="90" stroke="currentColor" stroke-width="2"/><g font-size="12"><text x="160" y="58" text-anchor="middle">2</text><text x="160" y="113" text-anchor="middle">2</text></g><line x1="20" y1="35" x2="154" y2="35" stroke="var(--ls-line)" stroke-width="6"/><circle cx="160" cy="35" r="7" fill="var(--surface)" stroke="var(--ls-line)" stroke-width="3"/><text x="300" y="22" text-anchor="end">x &lt; 2 (open dot)</text><line x1="160" y1="90" x2="300" y2="90" stroke="var(--ls-gold)" stroke-width="6"/><circle cx="160" cy="90" r="7" fill="var(--ls-gold)"/><text x="20" y="77">x ≥ 2 (filled dot)</text></svg>',
      check: { stem: `Which value is <b>not</b> a solution of ${M("x ≤ 4")}?`, choices: ["4.5", "4", "0", "−10"], answer: 0,
        why: ["4.5 is greater than 4, so it breaks \"at most 4.\"", "≤ includes the end number, so 4 works.", "0 is less than 4, so it works.", "Every negative number is less than 4."] } },
    { title: "Solve like an equation, with one twist",
      html: "<p>Solve an inequality with the same moves as an equation: add, subtract, multiply or divide both sides.</p><p><b>The twist:</b> when you multiply or divide both sides by a <b>negative</b> number, <b>flip</b> the inequality sign.</p><p>Why? 2 < 5 is true, but multiply both by −1 and you get −2 and −5, and now −2 > −5. Negatives reverse the order.</p>",
      visual: '<div class="ls-vis"><div class="ls-flow"><span>−2x + 1 &gt; 7</span></div><div class="ls-flow"><span class="ls-arr">− 1 ↓</span></div><div class="ls-flow"><span>−2x &gt; 6</span></div><div class="ls-flow"><span class="ls-arr">÷ (−2), flip! ↓</span></div><div class="ls-flow"><span class="a">x &lt; −3</span></div></div>',
      check: { stem: `What is the solution of ${M("−4x ≥ 12")}?`, choices: [M("x ≤ −3"), M("x ≥ −3"), M("x ≥ 3"), M("x ≤ 3")], answer: 0,
        why: ["Divide by −4 and flip the sign: x ≤ −3. Check x = −5: −4(−5) = 20 ≥ 12 ✓", "Dividing by a negative flips the sign. Check x = 0: −4(0) = 0, which is not ≥ 12.", "Both the sign of the answer and the direction are off.", "12 ÷ (−4) is −3, not 3."] } },
    { title: "Words that mean an inequality",
      html: "<p>Word problems hide the symbol in a phrase. The tricky ones are the \"no\" phrases:</p><ul><li><b>at least, no less than, a minimum of</b> → ≥</li><li><b>at most, no more than, a maximum of, cannot exceed</b> → ≤</li><li><b>more than, exceeds</b> → &gt;</li><li><b>less than, fewer than, under</b> → &lt;</li></ul><p>When the answer must be a whole number (people, tickets, boxes), round in the direction that stays inside the limit.</p>",
      check: { stem: "Maya must read for no less than 30 minutes each day. Which inequality shows the time t, in minutes, she reads each day?", choices: [M("t ≥ 30"), M("t ≤ 30"), M("t < 30"), M("t > 30")], answer: 0,
        why: ["\"No less than 30\" means 30 or more.", "That would be \"no more than 30.\"", "\"Less than\" is the opposite of what's required.", "Exactly 30 minutes is allowed, so the sign must include 30."] } },
    { title: "Inequalities in two variables",
      html: "<p>An inequality like " + M("y > 2x − 1") + " has many solution points: every point <b>above</b> the line y = 2x − 1. With ≥ or ≤ the line itself counts; with &gt; or &lt; it doesn't (drawn dashed).</p><p>The fastest SAT move: <b>test the point</b>. Put its x and y into the inequality and see if it's true.</p><p>For a <b>system</b> of inequalities, a solution must make every inequality true: it's in the region where the shadings overlap.</p>",
      visual: '<svg class="ls-svgfig" viewBox="0 0 300 300" role="img" aria-label="The region above the dashed line y = 2x − 1 is shaded"><g stroke="var(--ls-grid)">' + Array.from({ length: 13 }, (_, i) => `<line x1="${i * 25}" y1="0" x2="${i * 25}" y2="300"/><line x1="0" y1="${i * 25}" x2="300" y2="${i * 25}"/>`).join("") + '</g><line x1="0" y1="150" x2="300" y2="150" stroke="var(--ls-axis)" stroke-width="1.5"/><line x1="150" y1="0" x2="150" y2="300" stroke="var(--ls-axis)" stroke-width="1.5"/><polygon points="0,0 237.5,0 87.5,300 0,300" fill="var(--ls-line)" fill-opacity=".18"/><line x1="237.5" y1="0" x2="87.5" y2="300" stroke="var(--ls-line)" stroke-width="3" stroke-dasharray="8 6"/><circle cx="175" cy="75" r="6" fill="var(--ls-gold)"/><text x="166" y="66" text-anchor="end">(1, 3) is a solution</text></svg>',
      check: { stem: `Is the point ${M("(1, 3)")} a solution of ${M("y > 2x − 1")}?`, choices: ["Yes, because 3 > 2(1) − 1", "No, because 3 is not less than 1", "No, because the point is on the line", "Yes, because the x-value, 1, is less than the y-value, 3"], answer: 0,
        why: ["Put in x = 1: 2(1) − 1 = 1. Is 3 > 1? Yes, so the point is a solution.", "The inequality is >, not <. 3 > 1 is true.", "On the line, y would be 1. Here y is 3, above the line.", "Comparing x with y isn't the test. Put x into the right side and compare it with y."] } }
  ],
  glossary: [
    ["Inequality", "A statement that one amount is less than, greater than, at most or at least another."], ["Solution set", "All the values that make an inequality true."],
    ["≤ (at most)", "Less than or equal to; the end number is included."], ["≥ (at least)", "Greater than or equal to; the end number is included."],
    ["Flip the sign", "Reverse the inequality when you multiply or divide both sides by a negative number."], ["Boundary line", "The line that edges a two-variable inequality's region; solid for ≤ or ≥, dashed for < or >."],
    ["System of inequalities", "Two or more inequalities; solutions make all of them true at once."], ["Test point", "A point you substitute to check whether it's a solution."]
  ],
  practice: { type: "sort", label: "Sort", title: "Practice: match the words to the symbol",
    intro: "Tap a phrase, then tap the symbol it means. Watch the \"no\" phrases.",
    buckets: [{ k: "le", name: "≤", hint: "at most" }, { k: "ge", name: "≥", hint: "at least" }, { k: "lt", name: "&lt;", hint: "less than" }, { k: "gt", name: "&gt;", hint: "more than" }],
    items: [["no more than 40 people", "le", "\"No more than 40\" allows 40 or fewer."], ["a minimum of 3 credits", "ge", "A minimum of 3 means 3 or more."], ["fewer than 10 errors", "lt", "\"Fewer than 10\" means 9 or less, so 10 isn't allowed."], ["more than $50", "gt", "\"More than $50\" doesn't include $50 itself."],
      ["cannot exceed 2 hours", "le", "Exactly 2 hours is fine; more isn't."], ["no less than 18 years old", "ge", "\"No less than 18\" means 18 or older."], ["under 5 kilograms", "lt", "\"Under 5\" doesn't include 5."], ["exceeds the speed limit of 65", "gt", "Exceeding means going above 65."],
      ["at most 8 slices", "le", "At most 8 includes 8."], ["at least 70% on the quiz", "ge", "At least 70% includes 70%."]],
    done: "\"No more than\" and \"cannot exceed\" are ≤; \"no less than\" and \"a minimum of\" are ≥." },
  worked: { stem: `A school club has $600 for a trip. The bus costs $150, and each ticket to the science center costs $14. What is the greatest number of tickets the club can buy?`,
    choices: ["32", "33", "42", "450"], answer: 0,
    steps: [["Name the unknown.", "Let t be the number of tickets."],
      ["Write the limit.", "Total cost is at most $600: " + M("150 + 14t ≤ 600") + "."],
      ["Solve like an equation.", "Subtract 150: " + M("14t ≤ 450") + ". Divide by 14 (positive, so no flip): " + M("t ≤ 32.1…") + "."],
      ["Round the safe way.", "Tickets come in whole numbers and the total can't go over $600, so round down: 32.", "reveal"],
      ["Check the edge, and spot the traps.", "32 tickets: 150 + 448 = $598 ✓. 33 tickets: $612 ✗. 42 forgets the bus (600 ÷ 14). 450 is the money left for tickets, not the number of tickets.", "eliminate"]] },
  yourTurnIntro: "Your turn. Watch for the flip.",
  yourTurn: [
    { type: "fill", stem: `Solve ${M("−3x + 5 ≥ 17")}.`,
      rows: [{ pre: "Subtract 5 from both sides: −3x ≥", label: "Right side", answer: 12, hint: "17 − 5 = ?", ok: "−3x ≥ 12." },
        { pre: "Divide by −3 and flip the sign: x ≤", label: "Bound", answer: -4, hint: "12 ÷ (−3) = ? The sign flips because you divided by a negative.", ok: "x ≤ −4. Check x = −5: −3(−5) + 5 = 20 ≥ 17 ✓" }],
      done: "x ≤ −4." },
    { type: "mc", stem: "Now a system of inequalities.", q: { stem: `Which point is a solution to the system ${M("y < −x + 4")} and ${M("y > x")}?`,
      choices: [M("(1, 2)"), M("(3, 2)"), M("(0, −1)"), M("(2, 2)")], answer: 0,
      why: ["2 < −1 + 4 = 3 ✓ and 2 > 1 ✓. Both are true.", "2 < −3 + 4 = 1 is false.", "−1 > 0 is false.", "2 < −2 + 4 = 2 is false (2 is not less than 2), and 2 > 2 is false too."] } }
  ],
  checks: [
    { stem: `What is the solution of ${M("4 − 2x > 10")}?`, choices: [M("x < −3"), M("x > −3"), M("x < 3"), M("x < −7")], answer: 0,
      why: ["−2x > 6. Divide by −2 and flip: x < −3.", "This forgets to flip the sign after dividing by −2.", "6 ÷ (−2) is −3, not 3.", "This adds 4 instead of subtracting it: −2x > 14, so x < −7."] },
    { stem: "Sam has $70 saved and earns $12 per hour. He needs at least $250 for a bike. Which inequality shows the hours h he must work?", choices: [M("70 + 12h ≥ 250"), M("70 + 12h ≤ 250"), M("12 + 70h ≥ 250"), M("70h + 12 > 250")], answer: 0,
      why: ["Savings plus earnings must be $250 or more.", "\"At least\" means ≥, not ≤.", "The rate, $12 per hour, goes with h.", "The rate and the start are swapped, and exactly $250 should count."] },
    { stem: `Which point is a solution of ${M("2x − y ≥ 6")}?`, choices: [M("(4, 1)"), M("(3, 1)"), M("(2, −1)"), M("(0, −5)")], answer: 0,
      why: ["2(4) − 1 = 7 ≥ 6 ✓", "2(3) − 1 = 5, which is less than 6.", "2(2) − (−1) = 5, which is less than 6.", "2(0) − (−5) = 5, which is less than 6."] }
  ],
  drill: [
    { skill: "Integer solutions", lvl: "Easy", stem: `What is the greatest integer ${M("x")} for which ${M("3x + 2 < 20")}?`, answer: 5, exp: "3x < 18, so x < 6. The greatest integer less than 6 is 5." },
    { skill: "Solve", lvl: "Easy", stem: `Which value of ${M("x")} satisfies ${M("5x − 3 > 12")}?`, choices: ["4", "3", "2", "0"], answer: 0, exp: "5x > 15, so x > 3. Only 4 is greater than 3. (3 itself makes 5x − 3 = 12, which is not greater than 12.)" },
    { skill: "Words", lvl: "Easy", stem: "The number of guests g at a party can be no more than 40. Which inequality shows this?", choices: [M("g ≤ 40"), M("g < 40"), M("g ≥ 40"), M("g > 40")], answer: 0, exp: "\"No more than 40\" means 40 or fewer, including 40." },
    { skill: "Flip the sign", lvl: "Medium", stem: `What is the solution of ${M("−x/2 + 1 ≤ 4")}?`, choices: [M("x ≥ −6"), M("x ≤ −6"), M("x ≥ 6"), M("x ≤ 6")], answer: 0, exp: "−x/2 ≤ 3. Multiply by −2 and flip: x ≥ −6." },
    { skill: "Context", lvl: "Medium", stem: "A phone has 64 GB of storage, and 18 GB is already used. Each video takes 1.5 GB. What is the greatest number of videos that can be saved on the phone?", answer: 30, exp: "18 + 1.5v ≤ 64, so 1.5v ≤ 46 and v ≤ 30.67. Round down: 30." },
    { skill: "Two variables", lvl: "Medium", stem: "Apples cost $0.75 each and pears cost $1.25 each. Lee will spend at most $15. Which inequality shows the numbers of apples a and pears p Lee can buy?", choices: [M("0.75a + 1.25p ≤ 15"), M("0.75a + 1.25p ≥ 15"), M("1.25a + 0.75p ≤ 15"), M("2(a + p) ≤ 15")], answer: 0, exp: "Each price goes with its fruit, and the total is at most 15." },
    { skill: "Test a point", lvl: "Medium", stem: `Which point lies in the solution region of ${M("y ≥ 2x + 1")}?`, choices: [M("(0, 3)"), M("(2, 4)"), M("(1, 2)"), M("(−1, −2)")], answer: 0, exp: "Test each: 3 ≥ 1 ✓. The others give 4 ≥ 5, 2 ≥ 3 and −2 ≥ −1, all false." },
    { skill: "Systems", lvl: "Hard", stem: `A point ${M("(x, y)")} satisfies both ${M("y ≤ −2x + 10")} and ${M("y ≥ x + 1")}. What is the greatest possible value of ${M("x")}?`, answer: 3, exp: "There must be room for y between x + 1 and −2x + 10, so x + 1 ≤ −2x + 10. That gives 3x ≤ 9, so x ≤ 3. At x = 3, y = 4 works." },
    { skill: "Solve", lvl: "Hard", stem: `Which value of ${M("x")} is <b>not</b> a solution of ${M("3(2 − x) ≥ 2x − 9")}?`, choices: ["4", "3", "0", "−2"], answer: 0, exp: "6 − 3x ≥ 2x − 9, so 15 ≥ 5x and x ≤ 3. Only 4 is greater than 3." },
    { skill: "Context", lvl: "Hard", stem: "A freight elevator can carry at most 1,200 kilograms. A worker who weighs 80 kilograms rides with b boxes of 25 kilograms each and c crates of 40 kilograms each. Which inequality shows this situation?", choices: [M("25b + 40c ≤ 1,120"), M("25b + 40c ≥ 1,120"), M("25b + 40c ≤ 1,280"), M("65(b + c) ≤ 1,200")], answer: 0, exp: "80 + 25b + 40c ≤ 1,200. Subtract 80 from both sides: 25b + 40c ≤ 1,120." }
  ],
  takeaway: "Solve an inequality like an equation, but flip the sign whenever you multiply or divide by a negative. Translate \"at least\" as ≥ and \"at most\" as ≤, and test points to check.",
  sheet: "<b>Inequalities:</b> flip the sign when × or ÷ by a negative. At least ≥, at most ≤, no more than ≤, no less than ≥. Whole-number answers: round to stay inside the limit. Test points."
};
