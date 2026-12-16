// Chapter: Positive and negative numbers (Math basics). Drawn by assets/chapter.js; built by tools/build-pages.js.
// All wording and examples are original to this site.
const M = (s) => `<span class="ls-math">${s}</span>`;

module.exports = {
  h1: "Positive and negative numbers",
  unit: "Math · Basics · Chapter 3",
  minutes: 9,
  next: ["like-terms-and-distributing", "Like terms and distributing"],
  intro: "Most wrong answers on SAT Math aren't wrong ideas, they're lost minus signs. This chapter gives you rules for signs that you can use without thinking.",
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
      id: "line", title: "The number line and absolute value",
      short: "Numbers grow to the right. Absolute value is how far a number is from 0.",
      body: `<p>On a number line, numbers get bigger as you move right. So ${M("−2 > −7")}, even though 7 looks bigger: −2 is further right.</p>
<p>The <b>absolute value</b> ${M("|x|")} is the distance from x to 0, so ${M("|−6| = 6")} and ${M("|6| = 6")}. The distance between any two numbers a and b is ${M("|a − b|")}: from −4 to 9 is ${M("|−4 − 9| = 13")}.</p>
<p>An equation like ${M("|x − 2| = 5")} has two answers, because there are two numbers 5 away from 2: ${M("x = 7")} and ${M("x = −3")}.</p>`
    },
    {
      id: "add", title: "Adding and subtracting",
      short: "Same signs: add and keep the sign. Different signs: subtract the sizes and take the sign of the bigger one.",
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
      exp: "2x − 5 = 9 gives x = 7. 2x − 5 = −9 gives x = −2. The sum is 7 + (−2) = 5." }
  ],
  takeaway: "Rewrite subtraction as adding the opposite, count negatives when you multiply, and treat absolute value as a distance. When in doubt, test a small negative number."
};
