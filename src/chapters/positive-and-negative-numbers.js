// Chapter: Positive and negative numbers (Math basics). Drawn by assets/chapter.js; built by tools/build-pages.js.
// All wording and examples are original to this site.
const M = (s) => `<span class="ls-math">${s}</span>`;

module.exports = {
  h1: "Positive and negative numbers",
  unit: "Math · Basics · Chapter 3",
  minutes: 13,
  next: ["like-terms-and-distributing", "Like terms and distributing"],
  intro: "Most wrong answers on SAT Math aren't wrong ideas, they're lost minus signs. This chapter explains what negative numbers mean, gives you rules for signs that you can use without thinking, and shows where signs quietly change inside algebra: in front of parentheses, in fractions, and when you compare numbers.",
  inShort: [
    "Subtracting a negative is the same as adding: 5 − (−3) = 8.",
    "Multiplying or dividing: same signs give a positive, different signs give a negative.",
    "Absolute value is distance from 0, so it is never negative. The distance between a and b is |a − b|."
  ],
  keys: [
    { big: "− (−) = +", t: "Subtracting", d: "Change subtraction to adding the opposite, then add." },
    { big: "(−)(−) = +", t: "Multiplying", d: "An even number of negatives gives a positive; odd gives a negative." },
    { big: "|a − b|", t: "Distance", d: "How far apart two numbers are on the number line." }
  ],
  sections: [
    {
      id: "why", title: "What a negative number means",
      short: "A negative number is a position or change in the opposite direction from positive.",
      body: `<p>Negative numbers describe things that go below a starting point: temperatures below zero, depths below sea level, money owed, a loss instead of a gain. On a number line, 0 is the starting point, positives go right, and negatives go the same distances to the left.</p>
<p>Every number has an <b>opposite</b> the same distance from 0 on the other side: the opposite of 6 is −6, and the opposite of −6 is 6. A number plus its opposite is always 0. That one fact is behind every sign rule in this chapter: subtracting a number is the same as adding its opposite, and multiplying by −1 turns a number into its opposite.</p>`
    },
    {
      id: "line", title: "The number line and absolute value",
      short: "Numbers grow to the right. Absolute value is how far a number is from 0.",
      body: `<p>On a number line, numbers get bigger as you move right. So ${M("−2 > −7")}, even though 7 looks bigger: −2 is further right.</p>
<p>The <b>absolute value</b> ${M("|x|")} is the distance from x to 0, so ${M("|−6| = 6")} and ${M("|6| = 6")}. The distance between any two numbers a and b is ${M("|a − b|")}: from −4 to 9 is ${M("|−4 − 9| = 13")}.</p>
<p>An equation like ${M("|x − 2| = 5")} has two answers, because there are two numbers 5 away from 2: ${M("x = 7")} and ${M("x = −3")}.</p>`
    },
    {
      id: "add", title: "Adding and subtracting",
      short: "Same signs: add and keep the sign. Different signs: subtract the sizes and take the sign of the number farther from 0.",
      body: `<ul><li><b>Same signs:</b> ${M("−5 + (−8) = −13")}. You owe 5, then owe 8 more.</li>
<li><b>Different signs:</b> ${M("−5 + 8 = 3")}. Subtract the sizes (8 − 5) and keep the sign of the larger one (8 is positive).</li>
<li><b>Subtracting:</b> turn it into adding the opposite. ${M("4 − 9 = 4 + (−9) = −5")} and ${M("4 − (−9) = 4 + 9 = 13")}.</li></ul>`,
      lab: { type: "steps", title: "Sign walkthrough",
        intro: "Step through each one and watch the signs.",
        sets: [
          { name: "Add and subtract", steps: [
            ["−7 − (−12) + (−3)", "Start. Rewrite each subtraction as adding the opposite."],
            ["−7 + 12 + (−3)", "Subtracting −12 is adding 12."],
            ["5 + (−3)", "−7 + 12: different signs, 12 − 7 = 5, and 12 wins, so positive."],
            ["2", "5 + (−3) = 2."]] },
          { name: "Multiply and divide", steps: [
            ["(−4)(−3)(−2) ÷ (−6)", "Count the negatives first: there are four."],
            ["Four negatives: positive", "An even count of negatives gives a positive answer."],
            ["4 × 3 × 2 ÷ 6", "Now ignore the signs and do the arithmetic."],
            ["4", "24 ÷ 6 = 4, and the sign is positive."]] },
          { name: "Absolute value", steps: [
            ["|3 − 11| − |−5|", "Absolute value bars group, like parentheses. Work inside them first."],
            ["|−8| − |−5|", "3 − 11 = −8."],
            ["8 − 5", "Take the distance from 0 of each."],
            ["3", "The bars only make what is inside them positive. The minus sign between them stays."]] }
        ] }
    },
    {
      id: "multiply", title: "Multiplying, dividing and powers",
      short: "Count the negatives. Even means positive, odd means negative.",
      body: `<p>${M("(−6)(4) = −24")}, ${M("(−6)(−4) = 24")}, ${M("−24 ÷ (−4) = 6")}. With several factors, count the negative signs: an even number gives a positive result.</p>
<p>Powers follow the same rule. A negative number to an even power is positive: ${M("(−2)⁴ = 16")}. To an odd power it stays negative: ${M("(−2)³ = −8")}.</p>`,
      trap: { title: "Trap: \"must be negative\" questions", html: `<p>If ${M("x < 0")}, then ${M("x²")} is positive and ${M("−x")} is positive. Test one easy number, like x = −2, in every choice before you decide.</p>` }
    },
    {
      id: "algebra", title: "Signs inside algebra",
      short: "A minus in front of parentheses flips every sign inside. A negative fraction can carry its sign anywhere.",
      body: `<p>Signs cause the most trouble once letters are involved:</p>
<ul><li><b>Minus in front of parentheses.</b> ${M("−(3x − 7) = −3x + 7")}. The minus multiplies every term inside, so every sign flips.</li>
<li><b>Fractions.</b> ${M("−6/2")}, ${M("6/(−2)")} and ${M("−(6/2)")} are all ${M("−3")}. But ${M("−6/(−2)")} is ${M("+3")}: two negatives.</li>
<li><b>Opposites.</b> ${M("−x")} means \"the opposite of x\". It's negative only when x is positive. If ${M("x = −5")}, then ${M("−x = 5")}.</li>
<li><b>Ordering.</b> When numbers are negative, bigger size means smaller value: ${M("−0.2 > −0.5")}, and ${M("−1/3 > −1/2")}.</li></ul>`
    },
    {
      id: "sat", title: "How the SAT tests signs",
      short: "\"Must be\" questions, negative inputs, and distances between temperatures, elevations or scores.",
      body: `<ul><li><b>\"Which must be positive / negative?\"</b> Pick easy test values that follow the rules, like ${M("x = −2")} and ${M("y = 3")}, and check every choice.</li>
<li><b>Negative inputs.</b> \"What is f(−3)?\" Wrap −3 in parentheses everywhere x appears.</li>
<li><b>Real contexts.</b> A temperature that falls from 4°C to −9°C dropped ${M("4 − (−9) = 13")} degrees. A diver at −30 m rises to −12 m: a change of ${M("−12 − (−30) = 18")} m up.</li>
<li><b>Absolute value equations.</b> ${M("|x + 1| = 6")} has two solutions, 5 and −7. ${M("|x + 1| = −6")} has none, since a distance can't be negative.</li></ul>`
    },
    {
      id: "timing", title: "Timing and checks",
      short: "Decide the sign first, then do the arithmetic.",
      body: `<p>With products and quotients, settle the sign before touching the numbers: count the negatives, write the sign down, then multiply the sizes. With sums, picture the number line: are you moving left or right, and how far?</p>
<p>Desmos handles signs perfectly, so if a long sign-heavy expression worries you, type it in with parentheses around each negative, such as ${M("(−4)(−3)(−2)/(−6)")}.</p>`
    }
  ],
  check: [
    { lvl: "Easy", stem: `What is the value of ${M("−8 − (−5)")}?`, choices: ["−3", "−13", "3", "13"], answer: 0,
      why: ["Subtracting −5 is adding 5: −8 + 5 = −3.", "This subtracts 5 instead of adding it.", "Right size, wrong sign: 8 is bigger than 5, so the answer keeps 8's negative sign.", "This subtracts 5 instead of adding it, then drops the minus sign: −8 − 5 = −13 becomes 13."] },
    { lvl: "Easy", stem: `What is the value of ${M("(−2)³ × (−3)")}?`, num: 24,
      exp: "(−2)³ = −8, and −8 × −3 = 24. Three negatives from the cube plus one more makes four: positive." },
    { lvl: "Medium", stem: "What is the distance between −6 and 9 on the number line?", choices: ["15", "3", "−15", "54"], answer: 0,
      why: ["|−6 − 9| = |−15| = 15.", "This adds −6 and 9 instead of finding the gap.", "A distance can't be negative.", "This multiplies the sizes."] },
    { lvl: "Medium", stem: `If ${M("x < 0")} and ${M("y > 0")}, which of the following must be negative?`, choices: [`${M("xy")}`, `${M("x²y")}`, `${M("y − x")}`, `${M("−x / y")}`], answer: 0,
      why: ["A negative times a positive is negative.", "x² is positive, so x²y is positive.", "Subtracting a negative adds, so y − x is positive.", "−x is positive, and positive ÷ positive is positive."] },
    { lvl: "Hard", stem: `What is the sum of all solutions to ${M("|2x − 5| = 9")}?`, num: 5,
      exp: "2x − 5 = 9 gives x = 7. 2x − 5 = −9 gives x = −2. The sum is 7 + (−2) = 5." },
    { lvl: "Easy", stem: "At 6 a.m. the temperature was −7°F. By noon it was 12°F. By how many degrees did the temperature rise?", num: 19,
      exp: "The change is 12 − (−7) = 12 + 7 = 19 degrees." },
    { lvl: "Medium", stem: `Which expression is equivalent to ${M("5 − (2x − 9)")}?`, choices: [`${M("14 − 2x")}`, `${M("−4 − 2x")}`, `${M("14 + 2x")}`, `${M("−2x − 14")}`], answer: 0,
      why: ["The minus flips both signs inside: 5 − 2x + 9 = 14 − 2x.", "This flips the sign of 2x but not of −9.", "This flips the sign of −9 but forgets to flip the sign of 2x.", "This makes both numbers negative."] },
    { lvl: "Medium", stem: "Which list shows the numbers in order from least to greatest?", choices: [`${M("−3/4, −1/2, −1/3, 1/4")}`, `${M("−1/3, −1/2, −3/4, 1/4")}`, `${M("1/4, −1/3, −1/2, −3/4")}`, `${M("−1/2, −3/4, −1/3, 1/4")}`], answer: 0,
      why: ["−0.75 < −0.5 < −0.33 < 0.25.", "This orders the negatives by size, not by value.", "This is greatest to least.", "−3/4 is less than −1/2, so it should come first."] }
  ],
  takeaway: "Rewrite subtraction as adding the opposite, count negatives when you multiply, and treat absolute value as a distance. When in doubt, test a small negative number."
};
