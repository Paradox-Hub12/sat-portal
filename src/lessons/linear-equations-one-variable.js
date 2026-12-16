// Lesson: Linear equations in one variable (Algebra). Drawn by assets/lesson.js; built by tools/build-pages.js.
// `answer` is the index of the right choice as written; the page moves it to a random, balanced position on every visit.
const M = (s) => `<span class="ls-math">${s}</span>`;

module.exports = {
  h1: "Linear equations in one variable",
  intro: "Most SAT algebra starts here: find the one number that makes both sides of an equation equal. Learn to keep the equation balanced, undo operations in the right order, spot equations with no solution or infinitely many, and turn word problems into equations.",
  hook: { stem: `If ${M("2(x + 3) = 5x − 9")}, what is the value of ${M("x")}?`,
    choices: ["5", "4", "1", "−5"], answer: 0,
    why: ["Distribute: 2x + 6 = 5x − 9. Subtract 2x: 6 = 3x − 9. Add 9: 15 = 3x, so x = 5.",
      "This comes from forgetting to multiply the 3 by 2 (writing 2x + 3). Distribute to every term inside the parentheses.",
      "This comes from a sign slip: moving the 6 across without changing its sign. Do the same operation to both sides.",
      "The steps are right but the sign is flipped at the end. Check: 2(5 + 3) = 16 and 5(5) − 9 = 16."] },
  basics: [
    { title: "An equation is a balance",
      html: "<p>An <b>equation</b> says two amounts are equal, like the two pans of a balanced scale. " + M("4x + 7 = 31") + " says \"4 times a number, plus 7, equals 31.\"</p><p>To <b>solve</b> it, find the value of x that keeps the scale level. The one rule: <b>whatever you do to one side, do to the other.</b> Add, subtract, multiply or divide both sides by the same thing (but never divide by 0), and the scale stays balanced.</p>",
      visual: '<div class="ls-vis"><div class="ls-flow"><span class="a">4x + 7</span><span class="ls-arr">=</span><span class="g">31</span></div><div class="ls-flow"><span class="ls-arr">− 7 on both sides ↓</span></div><div class="ls-flow"><span class="a">4x</span><span class="ls-arr">=</span><span class="g">24</span></div><div class="ls-flow"><span class="ls-arr">÷ 4 on both sides ↓</span></div><div class="ls-flow"><span class="a">x</span><span class="ls-arr">=</span><span class="g">6</span></div></div>',
      check: { stem: `Which move keeps ${M("3x + 2 = 14")} balanced?`, choices: ["Subtract 2 from both sides", "Subtract 2 from the left side only", "Divide only the 3x by 3", "Add 2 to the left and subtract 2 from the right"], answer: 0,
        why: ["Doing the same thing to both sides keeps them equal: 3x = 12.", "Changing one side only breaks the balance. The two sides would no longer be equal.", "Dividing one term only changes the equation. You'd have to divide every term on both sides by 3.", "Opposite moves on the two sides unbalance the scale."] } },
    { title: "Undo in reverse order",
      html: "<p>Think of how x was built, then take it apart backward. In " + M("4x + 7") + ", x was multiplied by 4, then 7 was added. So undo the <b>adding first</b> (subtract 7), then undo the <b>multiplying</b> (divide by 4).</p><p>Each operation has an opposite: + and − undo each other, × and ÷ undo each other.</p><p>Always <b>check</b> by putting your answer back in: 4(6) + 7 = 31 ✓</p>",
      check: { stem: `In ${M("x/5 − 3 = 4")}, x was divided by 5 and then 3 was subtracted. Working in reverse order, which operation do you undo first?`, choices: ["The subtraction of 3", "The division by 5", "The 4 on the right side", "Neither; just guess and check"], answer: 0,
        why: ["The −3 happened last, so it comes off first: add 3 to get x/5 = 7, then multiply by 5 to get x = 35.", "The division happened first, so in reverse order it's undone last.", "Nothing was done to x with the 4. It's just the result.", "Guessing can work on easy numbers, but undoing the steps always works."] } },
    { title: "Clean up each side first",
      html: "<p>Before you move terms across, tidy each side:</p><ul><li><b>Distribute</b>: multiply the number outside the parentheses by <i>every</i> term inside. " + M("3(x − 4) = 3x − 12") + ".</li><li><b>Combine like terms</b>: x-terms with x-terms, numbers with numbers. " + M("5x + 2 − 2x + 6 = 3x + 8") + ".</li></ul><p>Then collect the x-terms on one side and the numbers on the other. A minus sign in front of parentheses changes every sign inside: " + M("−(x − 3) = −x + 3") + ".</p>",
      check: { stem: `Which expression is equal to ${M("4 − 2(x − 5)")}?`, choices: [M("14 − 2x"), M("−6 − 2x"), M("2x − 10"), M("4 − 2x + 5")], answer: 0,
        why: ["−2 times x is −2x, and −2 times −5 is +10. So 4 − 2x + 10 = 14 − 2x.", "This treats −2 × −5 as −10. A negative times a negative is positive.", "You can't subtract 4 − 2 first. Multiplication (the distributing) comes before subtraction.", "This multiplies the −5 by −1 instead of −2. The −2 multiplies both x and −5, so −2 × −5 = +10, not +5."] } },
    { title: "One solution, none, or infinitely many",
      html: "<p>Most equations have <b>exactly one</b> solution. But when the x-terms cancel, two other things can happen:</p><ul><li>You get something false, like " + M("5 = 9") + ". No value of x works: <b>no solution</b>.</li><li>You get something always true, like " + M("5 = 5") + ". Every x works: <b>infinitely many solutions</b>.</li></ul><p>Quick test: put both sides in the form <i>ax + b</i>. Different x-coefficients: one solution. Same coefficient, different numbers: no solution. Both the same: infinitely many.</p>",
      visual: '<div class="ls-vis"><div class="ls-box"><b>2x + 5 = 2x + 9</b><br>Same 2x, different numbers → no solution</div><div class="ls-box"><b>2(x + 3) = 2x + 6</b><br>Both sides identical → infinitely many</div><div class="ls-box"><b>2x + 5 = 3x + 1</b><br>Different x-coefficients → one solution (x = 4)</div></div>',
      check: { stem: `How many solutions does ${M("3(x + 2) = 3x + 7")} have?`, choices: ["None", "Exactly one", "Exactly two", "Infinitely many"], answer: 0,
        why: ["The left side is 3x + 6. Subtract 3x from both sides and you get 6 = 7, which is never true.", "That would need different x-coefficients, but both sides have 3x.", "A linear equation can never have exactly two solutions.", "That would need the sides to match exactly, but 6 ≠ 7."] } },
    { title: "Turn words into an equation",
      html: "<p>Word problems follow one recipe:</p><ol><li><b>Name the unknown.</b> Let m = number of months.</li><li><b>Translate.</b> \"is\" or \"total\" becomes =; \"per\" or \"each\" means multiply; a one-time fee is added once.</li><li><b>Solve and answer the question asked.</b> Sometimes they want 2m or the total, not m itself.</li></ol>",
      visual: '<div class="ls-vis"><div class="ls-box">"A taxi charges <b>$3</b> plus <b>$2 per mile</b>. The ride cost <b>$19</b>."</div><div class="ls-flow"><span class="g">3</span><span class="ls-arr">+</span><span class="a">2 × miles</span><span class="ls-arr">=</span><span class="g">19</span></div><div class="ls-flow"><span class="a">miles = 8</span></div></div>',
      check: { stem: "A number is tripled and then decreased by 8. The result is 25. Which equation finds the number n?", choices: [M("3n − 8 = 25"), M("3(n − 8) = 25"), M("8 − 3n = 25"), M("3n = 25 − 8")], answer: 0,
        why: ["Triple first (3n), then decrease by 8 (3n − 8), and that equals 25.", "This subtracts 8 before tripling. The order in the words is triple, then decrease.", "\"Decreased by 8\" means take 8 away from the number, not the other way around.", "The 8 should be added to 25, not subtracted: 3n = 25 + 8."] } }
  ],
  glossary: [
    ["Equation", "A statement that two expressions are equal, with an = sign."], ["Solution", "A value of the variable that makes the equation true."],
    ["Variable", "A letter, like x, that stands for an unknown number."], ["Coefficient", "The number multiplying a variable, like the 4 in 4x."],
    ["Constant", "A number on its own, like the 7 in 4x + 7."], ["Like terms", "Terms with the same variable part, like 5x and −2x, that can be combined."],
    ["Distribute", "Multiply a number outside parentheses by every term inside."], ["Inverse operation", "The operation that undoes another: + and −, × and ÷."],
    ["No solution", "No value of x makes the equation true; the x-terms cancel and leave something false."], ["Infinitely many solutions", "Every value of x works; both sides are the same expression."]
  ],
  practice: { type: "balance", label: "Balance", title: "Practice: keep it balanced",
    intro: `<p>Solve ${M("5(x − 2) = 3x + 8")} one move at a time. Pick the move that gets x closer to being alone. Wrong moves explain themselves.</p>`,
    stages: [
      { L: "5(x − 2)", R: "3x + 8", moves: [["Distribute the 5", 1, "5x − 10", "3x + 8", "Good. 5 times x is 5x and 5 times −2 is −10."], ["Divide both sides by 5", 0, 0, 0, "That's allowed, but the right side becomes (3x + 8)/5, which is messy. Clear the parentheses first."], ["Add 2 to both sides", 0, 0, 0, "The 2 is inside the parentheses, multiplied by 5. Adding 2 doesn't undo it. Distribute first."]] },
      { L: "5x − 10", R: "3x + 8", moves: [["Subtract 3x from both sides", 1, "2x − 10", "8", "Good. Now x appears on one side only."], ["Subtract 5x from both sides", 0, 0, 0, "That works, but it leaves −2x on the right with a negative coefficient. Subtracting the smaller x-term is cleaner."], ["Subtract 8 from both sides", 0, 0, 0, "That's allowed, but x is still on both sides afterward. Gathering the x-terms first is more direct."]] },
      { L: "2x − 10", R: "8", moves: [["Add 10 to both sides", 1, "2x", "18", "Good. The constant is cleared."], ["Subtract 10 from both sides", 0, 0, 0, "That gives 2x − 20 on the left. To undo − 10, add 10."], ["Divide both sides by 2", 0, 0, 0, "That's allowed (it gives x − 5 = 4), but you must divide every term. Adding 10 first is more direct."]] },
      { L: "2x", R: "18", moves: [["Divide both sides by 2", 1, "x", "9", "x = 9. Check: 5(9 − 2) = 35 and 3(9) + 8 = 35 ✓"], ["Subtract 2 from both sides", 0, 0, 0, "2x means 2 times x, so you undo it by dividing."], ["Multiply both sides by 2", 0, 0, 0, "That gives 4x. To undo times 2, divide by 2."]] }],
    done: " Distribute, gather x-terms, clear the constant, divide. That order solves almost every linear equation." },
  worked: { stem: "A phone plan charges a one-time activation fee of $45 plus $18 per month. A customer has paid $207 in total. For how many months has the customer had the plan?",
    choices: ["9", "14", "11.5", "162"], answer: 0,
    steps: [["Name the unknown.", "Let m be the number of months."],
      ["Translate the words.", "$18 per month is 18m. The $45 fee is paid once. The total is $207: " + M("18m + 45 = 207") + "."],
      ["Undo the addition.", "Subtract 45 from both sides: " + M("18m = 162") + "."],
      ["Undo the multiplication.", "Divide both sides by 18: " + M("m = 9") + ".", "reveal"],
      ["Check, and see why the traps fail.", "18(9) + 45 = 207 ✓. 14 comes from adding the fee instead of subtracting it. 11.5 ignores the fee. 162 forgets the last step.", "eliminate"]] },
  yourTurnIntro: "Same method, now you do the steps.",
  yourTurn: [
    { type: "fill", stem: `Solve ${M("7x − 4 = 3x + 20")}.`,
      rows: [{ pre: "Subtract 3x from both sides: 4x − 4 =", label: "Right side", answer: 20, hint: "Only the x-term moves. The 20 stays as it is.", ok: "4x − 4 = 20." },
        { pre: "Add 4 to both sides: 4x =", label: "Right side", answer: 24, hint: "20 + 4 = ?", ok: "4x = 24." },
        { pre: "Divide both sides by 4: x =", label: "x", answer: 6, hint: "24 ÷ 4 = ?", ok: "x = 6. Check: 7(6) − 4 = 38 and 3(6) + 20 = 38 ✓" }],
      done: "x = 6." },
    { type: "mc", stem: "Now one with a constant to find.", q: { stem: `In the equation ${M("3(x + 2) = 3x + k")}, ${M("k")} is a constant. For what value of ${M("k")} does the equation have infinitely many solutions?`,
      choices: ["6", "2", "3", "0"], answer: 0,
      why: ["The left side is 3x + 6. For the two sides to be identical, k must be 6.", "This forgets to multiply the 2 by 3 when distributing.", "3 is the coefficient of x. It already matches on both sides; the constants must match too.", "k = 0 gives 3x + 6 = 3x, which simplifies to 6 = 0: no solution."] } }
  ],
  checks: [
    { stem: `If ${M("6x − 9 = 2x + 15")}, what is the value of ${M("x")}?`, choices: ["6", "3/2", "24", "−6"], answer: 0,
      why: ["Subtract 2x: 4x − 9 = 15. Add 9: 4x = 24. Divide by 4: x = 6.", "This comes from subtracting 15 − 9 instead of adding: 4x = 6. To undo − 9, add 9 to both sides.", "24 is 4x, not x. Finish by dividing by 4.", "Check it: 6(−6) − 9 = −45, but 2(−6) + 15 = 3. The sign is off."] },
    { stem: `How many solutions does ${M("4x − 2(x − 3) = 2x + 6")} have?`, choices: ["Infinitely many", "None", "Exactly one", "Exactly two"], answer: 0,
      why: ["The left side is 4x − 2x + 6 = 2x + 6, exactly the right side. Every x works.", "That would need the constants to differ. Remember −2 × −3 = +6.", "The x-terms cancel, so there can't be exactly one.", "A linear equation can never have exactly two solutions."] },
    { stem: "A theater sold adult tickets for $12 each and had $150 in extra snack sales. Its total income was $750. How many adult tickets did it sell?", choices: ["50", "75", "62.5", "600"], answer: 0,
      why: ["12t + 150 = 750, so 12t = 600 and t = 50.", "This adds 150 instead of subtracting: 900 ÷ 12 = 75.", "This divides 750 by 12 and ignores the snack sales.", "600 is the ticket income, 12t. Divide by 12 to get the number of tickets."] }
  ],
  drill: [
    { skill: "Two-step", lvl: "Easy", stem: `If ${M("5x + 8 = 43")}, what is the value of ${M("x")}?`, answer: 7, exp: "Subtract 8: 5x = 35. Divide by 5: x = 7." },
    { skill: "Two-step", lvl: "Easy", stem: `If ${M("x/4 − 3 = 2")}, what is the value of ${M("x")}?`, choices: ["20", "5", "−4", "8"], answer: 0, exp: "Add 3: x/4 = 5. Multiply by 4: x = 20. (5 forgets the last step; 8 ignores the −3.)" },
    { skill: "Word problem", lvl: "Easy", stem: "A tutor charges a $30 booking fee plus $25 per hour. A student's bill was $130. How many hours of tutoring did the student get?", choices: ["4", "5.2", "6.4", "100"], answer: 0, exp: "25h + 30 = 130, so 25h = 100 and h = 4." },
    { skill: "Distribute", lvl: "Medium", stem: `If ${M("3(2x − 5) = 2(x + 7) + 3")}, what is the value of ${M("x")}?`, answer: 8, exp: "6x − 15 = 2x + 14 + 3 = 2x + 17. Subtract 2x: 4x − 15 = 17. Add 15: 4x = 32, so x = 8." },
    { skill: "Number of solutions", lvl: "Easy", stem: `How many solutions does ${M("4(x − 3) = 4x − 12")} have?`, choices: ["Infinitely many", "Exactly one", "None", "Exactly two"], answer: 0, exp: "4(x − 3) = 4x − 12, which is the right side exactly, so every x works." },
    { skill: "Number of solutions", lvl: "Medium", stem: `In the equation ${M("5(x + a) = 5x + 20")}, ${M("a")} is a constant. The equation has infinitely many solutions. What is the value of ${M("a")}?`, answer: 4, exp: "The left side is 5x + 5a. For the sides to match, 5a = 20, so a = 4." },
    { skill: "Fractions", lvl: "Medium", stem: `If ${M("(x + 2)/3 = (x − 4)/2")}, what is the value of ${M("x")}?`, choices: ["16", "−14", "8", "4"], answer: 0, exp: "Cross-multiply: 2(x + 2) = 3(x − 4), so 2x + 4 = 3x − 12 and x = 16. (−14 comes from crossing the wrong way: 3(x + 2) = 2(x − 4).)" },
    { skill: "Fractions", lvl: "Hard", stem: `If ${M("(2x − 1)/3 − (x + 4)/6 = x/4 + 1/2")}, what is the value of ${M("x")}?`, answer: 6, exp: "Multiply every term by 12: 4(2x − 1) − 2(x + 4) = 3x + 6. Distribute, keeping the minus on the whole second group: 8x − 4 − 2x − 8 = 3x + 6, so 6x − 12 = 3x + 6, 3x = 18 and x = 6." },
    { skill: "Expression value", lvl: "Medium", stem: `If ${M("4x − 6 = 10")}, what is the value of ${M("2x − 3")}?`, choices: ["5", "4", "8", "10"], answer: 0, exp: "2x − 3 is exactly half of 4x − 6, so it equals half of 10, which is 5. (4 is the value of x, not of 2x − 3.)" },
    { skill: "Number of solutions", lvl: "Hard", stem: `In the equation ${M("ax + 3 = 5x − b")}, ${M("a")} and ${M("b")} are constants. If the equation has infinitely many solutions, which of the following is true?`, choices: [M("a = 5 and b = −3"), M("a = 5 and b = 3"), M("a = −5 and b = −3"), M("a = 3 and b = 5")], answer: 0, exp: "Both sides must be identical: the x-coefficients match (a = 5) and the constants match (3 = −b, so b = −3)." }
  ],
  takeaway: "Keep the equation balanced: tidy each side, gather the x-terms, then undo operations in reverse order. If x cancels, a false statement means no solution and a true one means infinitely many.",
  sheet: "<b>Linear equations in one variable:</b> distribute, combine like terms, gather x on one side, undo + or − then × or ÷. If x cancels: false → no solution, true → infinitely many."
};
