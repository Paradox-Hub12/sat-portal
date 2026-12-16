// Chapter: Number types (Math basics). Drawn by assets/chapter.js; built by tools/build-pages.js.
// All wording and examples are original to this site.
// In `check`, `answer` is the index of the right choice as written; the page reshuffles choices on every visit.
const M = (s) => `<span class="ls-math">${s}</span>`;

module.exports = {
  h1: "Number types",
  unit: "Math · Basics · Chapter 1",
  minutes: 14,
  next: ["order-of-operations", "Order of operations"],
  intro: "SAT questions use words like integer, rational, prime and factor without explaining them, and a single misread word can turn a right method into a wrong answer. This chapter makes sure each one means something exact to you, shows the divisibility shortcuts that save time, and explains how these words set hidden limits in SAT questions.",
  inShort: [
    "Integers are whole numbers and their negatives. Rational numbers can be written as a fraction of integers.",
    "A prime has exactly two factors: 1 and itself. 1 is not prime, and 2 is the only even prime.",
    "Factors divide into a number; multiples are what you get when you multiply it."
  ],
  keys: [
    { big: "…, −2, −1, 0, 1, 2, …", t: "Integers", d: "No fractions or decimals. Zero is an integer, and it is even." },
    { big: "2, 3, 5, 7, 11", t: "First primes", d: "Exactly two factors each. 1 has only one factor, so it isn't prime." },
    { big: "GCF · LCM", t: "Factor tools", d: "Greatest common factor shrinks things; least common multiple lines them up." }
  ],
  sections: [
    {
      id: "families", title: "The number families",
      short: "Each family sits inside the next: whole numbers, integers, rationals, then all real numbers.",
      body: `<ul><li><b>Whole numbers:</b> 0, 1, 2, 3, … (no negatives, no fractions).</li>
<li><b>Integers:</b> the whole numbers and their negatives: …, −3, −2, −1, 0, 1, 2, 3, …</li>
<li><b>Rational numbers:</b> anything you can write as one integer over another (not over 0). That includes ${M("3/4")}, ${M("−5")} (which is ${M("−5/1")}), ${M("0.25")} and repeating decimals like ${M("0.333…")}.</li>
<li><b>Irrational numbers:</b> decimals that never end and never repeat, such as ${M("π")} and ${M("√2")}. The square root of any whole number that isn't a perfect square is irrational.</li></ul>
<p>A quick test for square roots: ${M("√49 = 7")} is rational because 49 is a perfect square. ${M("√50")} is irrational because 50 isn't.</p>`,
      trap: { title: "Trap: \"looks like a fraction\" isn't the test", html: `<p>${M("√9 / 2")} looks messy but equals ${M("3/2")}, which is rational. ${M("π/1")} looks like a fraction, but π itself is irrational, and dividing by 1 doesn't change that. Simplify first, then decide.</p>` }
    },
    {
      id: "divide", title: "Divisibility shortcuts",
      short: "Quick tests tell you whether a number divides evenly, without long division.",
      body: `<p>These tests check whether one number is a factor of another in seconds:</p>
<ul><li><b>2:</b> the last digit is even (0, 2, 4, 6, 8).</li>
<li><b>3:</b> the digits add to a multiple of 3. For 4,281: ${M("4 + 2 + 8 + 1 = 15")}, so yes.</li>
<li><b>4:</b> the last two digits form a multiple of 4. 3,716 ends in 16, so yes.</li>
<li><b>5:</b> the last digit is 0 or 5.</li>
<li><b>6:</b> it passes the tests for both 2 and 3.</li>
<li><b>9:</b> the digits add to a multiple of 9.</li>
<li><b>10:</b> the last digit is 0.</li></ul>
<p>These help with prime checks, simplifying fractions and remainder questions. They also help in reverse: if a question says a number is divisible by 6, you know it's even and a multiple of 3.</p>`
    },
    {
      id: "even-odd-prime", title: "Even, odd and prime",
      short: "Even numbers divide by 2 with nothing left over. Primes have exactly two factors.",
      body: `<p>An <b>even</b> number can be written as ${M("2k")} for some integer k; an <b>odd</b> number as ${M("2k + 1")}. Zero is even, and negative numbers can be even or odd too: −4 is even, −7 is odd.</p>
<ul><li>even ± even = even, odd ± odd = even, even ± odd = odd</li><li>even × anything = even, odd × odd = odd</li></ul>
<p>A <b>prime</b> number has exactly two positive factors, 1 and itself: 2, 3, 5, 7, 11, 13, 17, 19, 23, 29, … A number with more factors, like 12, is <b>composite</b>. To check whether a number is prime, try dividing it by the primes up to its square root. For 91, try 2, 3, 5, 7: ${M("91 = 7 × 13")}, so it isn't prime.</p>`,
      lab: { type: "steps", title: "Prime or not?",
        intro: "Step through each check. You only need to test primes up to the square root.",
        sets: [
          { name: "97", steps: [
            ["Is 97 prime?", "√97 is a little under 10, so test the primes 2, 3, 5 and 7."],
            ["97 ÷ 2, 97 ÷ 3, 97 ÷ 5", "Odd, digits add to 16 (not a multiple of 3), doesn't end in 0 or 5. None divide evenly."],
            ["97 ÷ 7 = 13 r 6", "Not even. No prime up to √97 divides it."],
            ["97 is prime", "Its only factors are 1 and 97."]] },
          { name: "119", steps: [
            ["Is 119 prime?", "√119 is just under 11, so test 2, 3, 5 and 7."],
            ["119 ÷ 2, 3, 5", "Odd, digits add to 11, ends in 9. None work."],
            ["119 ÷ 7 = 17", "It divides evenly."],
            ["119 = 7 × 17", "Composite. It looks prime, which is why the SAT likes numbers like this."]] }
        ] }
    },
    {
      id: "factors", title: "Factors, multiples and remainders",
      short: "Break a number into primes to find its factors, the GCF and the LCM. A remainder is what is left after dividing.",
      body: `<p>The <b>factors</b> of 18 are 1, 2, 3, 6, 9 and 18: the numbers that divide it evenly. The <b>multiples</b> of 18 are 18, 36, 54, …</p>
<p>Every whole number above 1 breaks into primes in exactly one way: ${M("60 = 2 × 2 × 3 × 5 = 2² · 3 · 5")}. That makes two tools easy:</p>
<ul><li><b>Greatest common factor (GCF):</b> the primes both numbers share. ${M("60 = 2² · 3 · 5")} and ${M("84 = 2² · 3 · 7")} share ${M("2² · 3")}, so the GCF is 12.</li>
<li><b>Least common multiple (LCM):</b> every prime either number needs, at its highest power. LCM of 60 and 84 is ${M("2² · 3 · 5 · 7 = 420")}. You'll use it for common denominators.</li></ul>
<p>A <b>remainder</b> is what is left over: ${M("23 ÷ 5 = 4")} remainder 3, because ${M("23 = 5 · 4 + 3")}.</p>`,
      worked: { title: "Worked example: when do they line up?",
        stem: "One light blinks every 6 seconds and another blinks every 8 seconds. They blink together now. After how many seconds will they next blink together?",
        steps: [
          ["This is an LCM question.", "You want the first time that is a multiple of both 6 and 8."],
          ["Break into primes.", `${M("6 = 2 · 3")} and ${M("8 = 2³")}.`],
          ["Take every prime at its highest power.", `${M("2³ · 3 = 24")}.`],
          ["Answer.", "24 seconds. (48 also works, but it isn't the next time. 6 × 8 = 48 is the usual slip.)"]] }
    },
    {
      id: "sat", title: "How these words set limits on the SAT",
      short: "Words like positive, integer, distinct and consecutive narrow the possible answers. Read them as rules.",
      body: `<p>Many SAT questions hide a condition in one word. Treat each as a rule your answer must obey:</p>
<ul><li><b>Positive</b> means greater than 0, so 0 doesn't count. <b>Nonnegative</b> means 0 or more.</li>
<li><b>Integer</b> rules out fractions and decimals. If x must be an integer and ${M("x < 4.6")}, the greatest x is 4.</li>
<li><b>Distinct</b> means all different from each other.</li>
<li><b>Consecutive integers</b> follow one after another, like ${M("n, n + 1, n + 2")}. Consecutive even integers go up by 2: ${M("n, n + 2, n + 4")}.</li>
<li><b>Digit</b> means one of 0 to 9.</li></ul>
<p>When a question asks \"which could be the value\" or \"which must be true\", test each choice against every rule. For \"must be true\", one counterexample rules a choice out.</p>`
    },
    {
      id: "timing", title: "Timing and checks",
      short: "Use small examples to test rules about even, odd and primes.",
      body: `<p>When a question is about even, odd or sign rules with letters, plug in small numbers. If ${M("n")} is odd, try ${M("n = 3")}: then ${M("n + 1 = 4")} is even and ${M("3n = 9")} is odd. One example can't prove a \"must be true\", but it can quickly rule choices out.</p>
<p>For factor and multiple questions, break numbers into primes on scrap paper. It takes 10 seconds and makes the GCF and LCM almost automatic. Desmos has ${M("gcd(48, 72)")} and ${M("lcm(6, 8)")} built in if you want to check.</p>`
    }
  ],
  check: [
    { lvl: "Easy", stem: "Which of the following is an irrational number?", choices: [`${M("√12")}`, `${M("√49")}`, `${M("0.333…")} (the 3s repeat)`, `${M("−8/3")}`], answer: 0,
      why: ["12 is not a perfect square, so √12 (about 3.464…) never ends or repeats.", "√49 = 7, an integer, so it is rational.", "A repeating decimal is rational: 0.333… = 1/3.", "A fraction of two integers is rational, even when negative."] },
    { lvl: "Easy", stem: "What is the least common multiple of 6 and 15?", choices: ["30", "90", "3", "15"], answer: 0,
      why: ["6 = 2 · 3 and 15 = 3 · 5. Take each prime once at its highest power: 2 · 3 · 5 = 30.", "6 × 15 = 90 is a common multiple, but not the least one.", "3 is the greatest common factor, not the least common multiple.", "15 isn't a multiple of 6."] },
    { lvl: "Medium", stem: "How many prime numbers are between 20 and 40?", num: 4,
      exp: "23, 29, 31 and 37. The others are even, or divide by 3, 5 or 7 (21, 25, 27, 33, 35, 39)." },
    { lvl: "Medium", stem: `If ${M("n")} is an odd integer, which of the following must be even?`, choices: [`${M("n + 1")}`, `${M("3n")}`, `${M("n²")}`, `${M("2n + 1")}`], answer: 0,
      why: ["odd + odd = even, and 1 is odd.", "odd × odd = odd.", "n² = n × n, which is odd × odd = odd.", "2n is even, and even + 1 is odd."] },
    { lvl: "Hard", stem: `When the positive integer ${M("k")} is divided by 7, the remainder is 4. What is the remainder when ${M("2k")} is divided by 7?`, num: 1,
      exp: "Write k = 7q + 4. Then 2k = 14q + 8 = 7(2q + 1) + 1, so the remainder is 1. Check with k = 11: 22 ÷ 7 = 3 remainder 1 ✓" },
    { lvl: "Easy", stem: "Which of the following numbers is divisible by 9?", choices: ["2,754", "3,562", "4,128", "6,301"], answer: 0,
      why: ["2 + 7 + 5 + 4 = 18, a multiple of 9.", "3 + 5 + 6 + 2 = 16, not a multiple of 9.", "4 + 1 + 2 + 8 = 15, a multiple of 3 but not 9.", "6 + 3 + 0 + 1 = 10, not a multiple of 9."] },
    { lvl: "Medium", stem: "What is the greatest common factor of 48 and 72?", num: 24,
      exp: "48 = 2⁴ · 3 and 72 = 2³ · 3². They share 2³ · 3 = 24." },
    { lvl: "Medium", stem: "How many positive integers less than 50 are multiples of both 6 and 8?", num: 2,
      exp: "A multiple of both 6 and 8 is a multiple of their LCM, 24. Below 50, those are 24 and 48." }
  ],
  takeaway: "Know the families (integers, rationals, irrationals), the even and odd rules, and what makes a number prime. Break numbers into primes to find factors, the GCF and the LCM."
};
