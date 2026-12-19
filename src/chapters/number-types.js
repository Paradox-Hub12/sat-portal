// Chapter: Number types (Math basics). Drawn by assets/chapter.js; built by tools/build-pages.js.
// All wording and examples are original to this site.
// In `check`, `answer` is the index of the right choice as written; the page reshuffles choices on every visit.
const M = (s) => `<span class="ls-math">${s}</span>`;

module.exports = {
  h1: "Number types",
  unit: "Math · Basics · Chapter 1",
  minutes: 18,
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
      body: `<ul><li><b>Natural (counting) numbers:</b> 1, 2, 3, … (no zero, no negatives).</li>
<li><b>Whole numbers:</b> 0, 1, 2, 3, … (no negatives, no fractions).</li>
<li><b>Integers:</b> the whole numbers and their negatives: …, −3, −2, −1, 0, 1, 2, 3, …</li>
<li><b>Rational numbers:</b> anything you can write as one integer over another (not over 0). That includes ${M("3/4")}, ${M("−5")} (which is ${M("−5/1")}), ${M("0.25")} and repeating decimals like ${M("0.333…")}.</li>
<li><b>Irrational numbers:</b> decimals that never end and never repeat, such as ${M("π")} and ${M("√2")}. The square root of any whole number that isn't a perfect square is irrational.</li></ul>
<p>A quick test for square roots: ${M("√49 = 7")} is rational because 49 is a perfect square. ${M("√50")} is irrational because 50 isn't.</p>
<p><b>The families nest.</b> Natural numbers (1, 2, 3, …) sit inside the whole numbers, which sit inside the integers, which sit inside the rationals. The irrationals are a separate group, and the rationals and irrationals together make up the real numbers: every point on the number line.</p>
<p><b>Label the number, not the notation.</b> Do the arithmetic first, then decide. ${M("√81")} is just 9 and ${M("−18/6")} is just −3, so both are integers even though one is written with a root and the other as a fraction. For decimals, the rule is short: if it stops or settles into a repeating block, it's rational; if it goes on forever with no repeating block, it's irrational.</p>`,
      trap: { title: "Trap: \"looks like a fraction\" isn't the test", html: `<p>${M("√9 / 2")} looks messy but equals ${M("3/2")}, which is rational. ${M("π/1")} looks like a fraction, but π itself is irrational, and dividing by 1 doesn't change that. Simplify first, then decide.</p>` },
      labs: [ { type: "sort", title: "Which family?",
        intro: "Sort each number into the smallest family it belongs to. Simplify first.", bins: ["Natural", "Whole (not natural)", "Integer (negative)", "Rational (not integer)", "Irrational"],
        items: [
          ["√81", 0, "√81 = 9, a counting number."],
          ["0", 1, "0 is whole but not natural: counting starts at 1."],
          ["−18/6", 2, "It simplifies to −3, a negative integer."],
          ["2.04", 3, "A decimal that stops: 204/100 = 51/25."],
          ["0.4545…", 3, "The block 45 repeats forever, so it is a ratio of integers (it equals 5/11)."],
          ["√7", 4, "7 isn't a perfect square, so its decimal never stops or repeats."],
          ["π/2", 4, "Half of an irrational number is still irrational."],
          ["√(25/4)", 3, "It equals 5/2, a ratio of integers that isn't whole."],
          ["−11", 2, "A negative integer; it is also rational (−11/1)."],
          ["35/7", 0, "It simplifies to 5."]
        ], end: "Simplify, then ask: counting number? zero? negative integer? ending or repeating decimal? If none of those, it's irrational." } ]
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
<p>A <b>prime</b> number has exactly two positive factors, 1 and itself: 2, 3, 5, 7, 11, 13, 17, 19, 23, 29, … A number with more factors, like 12, is <b>composite</b>. To check whether a number is prime, try dividing it by the primes up to its square root. For 91, try 2, 3, 5, 7: ${M("91 = 7 × 13")}, so it isn't prime.</p>
<p><b>1 is not prime.</b> The only positive number that divides 1 is 1 itself, so it falls one factor short of the two a prime must have. <b>2 is the only even prime</b>, because every other even number has 2 as a factor.</p>
<p><b>Two different primes with an odd sum.</b> If distinct primes p and q add to an odd number, one of them has to be 2: two odd primes would add to an even number. For example, if ${M("p + q = 25")}, the primes are 2 and 23.</p>
<p><b>Odd integers in a row are 2 apart, too.</b> Think of 11, 13, 15 or −3, −1, 1. Name them ${M("n, n + 2, n + 4")}, the same pattern you use for even integers in a row. Using ${M("n, n + 1, n + 2")} would put an even number in the middle.</p>`,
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
        ] },
      labs: [ { type: "explore", title: "Parity tester",
        intro: "Pick any two integers, including negatives and zero. The parity rules hold every time.",
        params: [ { k: "a", label: "a", min: -6, max: 6, v: -3 }, { k: "b", label: "b", min: -6, max: 6, v: 4 } ],
        calc: "const P=v=>Math.abs(v)%2===0?'even':'odd'; const r=[['a + b',a+b],['a − b',a-b],['a × b',a*b],['3a + b',3*a+b]].map(x=>x[0]+' = '+fmt(x[1])+' ('+P(x[1])+')'); return {P,r};",
        read: [ ["k0", "a = ${fmt(a)} (${P(a)}), b = ${fmt(b)} (${P(b)})"], ["k1", "${r[0]}"], ["k1", "${r[2]}"] ],
        note: "${r.join('; ')}. ${P(a)===P(b)?'Same parity: the sum and difference are even.':'Different parity: the sum and difference are odd.'} ${P(a)==='even'||P(b)==='even'?'One even factor makes the product even.':'Odd × odd is odd.'}" },
        { type: "explore", title: "Consecutive builder",
        intro: "Choose a type and a starting integer n. Watch the step size.",
        params: [ { k: "n", label: "Start n", min: -9, max: 15, v: 11 } ],
        presets: [ ["Consecutive integers", { t: 0, n: -2 }], ["Consecutive even", { t: 1, n: 10 }], ["Consecutive odd", { t: 2, n: -3 }] ], init: { t: 2 },
        calc: "const st=t===0?1:2; const ok=t===0||(t===1?Math.abs(n)%2===0:Math.abs(n)%2===1); const L=[n,n+st,n+2*st]; const pm=v=>v<0?'('+fmt(v)+')':fmt(v); return {st,ok,L,S:L[0]+L[1]+L[2],pm};",
        read: [ ["k0", "${t===0?'n, n + 1, n + 2':'n, n + 2, n + 4'}"], ["k1", "${ok?L.map(v=>fmt(v)).join(', ')+'  (sum '+fmt(S)+')':'n must be '+(t===1?'even':'odd')+' for this type'}"] ],
        note: "${ok?'The sum is always 3 times the middle number: 3 × '+pm(L[1])+' = '+fmt(S)+'. So to find three consecutive numbers from their sum, divide by 3 to get the middle one.':'Pick a starting value of the right parity.'}" }
      ]
    },
    {
      id: "factors", title: "Factors, multiples and remainders",
      short: "Break a number into primes to find its factors, the GCF and the LCM. A remainder is what is left after dividing.",
      body: `<p>The <b>factors</b> of 18 are 1, 2, 3, 6, 9 and 18: the numbers that divide it evenly. The <b>multiples</b> of 18 are 18, 36, 54, … A quick size check: a positive factor of N is never bigger than N, and a positive multiple of N is never smaller than N.</p>
<p>Every whole number above 1 breaks into primes in exactly one way: ${M("60 = 2 × 2 × 3 × 5 = 2² · 3 · 5")}. That makes two tools easy:</p>
<ul><li><b>Greatest common factor (GCF):</b> the primes both numbers share, each at the lower of its two powers. ${M("60 = 2² · 3 · 5")} and ${M("84 = 2² · 3 · 7")} share ${M("2² · 3")}, so the GCF is 12.</li>
<li><b>Least common multiple (LCM):</b> every prime either number needs, at its highest power. LCM of 60 and 84 is ${M("2² · 3 · 5 · 7 = 420")}. You'll use it for common denominators.</li></ul>
<p>A <b>remainder</b> is what is left over: ${M("23 ÷ 5 = 4")} remainder 3, because ${M("23 = 5 · 4 + 3")}.</p>`,
      worked: { title: "Worked example: when do they line up?",
        stem: "One light blinks every 6 seconds and another blinks every 8 seconds. They blink together now. After how many seconds will they next blink together?",
        steps: [
          ["This is an LCM question.", "You want the first time that is a multiple of both 6 and 8."],
          ["Break into primes.", `${M("6 = 2 · 3")} and ${M("8 = 2³")}.`],
          ["Take every prime at its highest power.", `${M("2³ · 3 = 24")}.`],
          ["Answer.", "24 seconds. (48 also works, but it isn't the next time. 6 × 8 = 48 is the usual slip.)"]] },
      labs: [ { type: "explore", title: "Factor finder",
        intro: "Pick a whole number from 1 to 100 to see its factor pairs, prime factorization and divisibility.",
        params: [ { k: "n", label: "n", min: 1, max: 100, v: 84 } ],
        calc: "const pairs=[]; for(let i=1;i*i<=n;i++) if(n%i===0) pairs.push(i+' × '+n/i); let m=n, pf=[]; for(let p=2;p<=m;p++) while(m%p===0){ pf.push(p); m/=p; } const cnt=pairs.reduce((s,x)=>{ const q=x.split(' × '); return s+(q[0]===q[1]?1:2); },0); const sq=Number.isInteger(Math.sqrt(n)); const kind=n===1?'neither prime nor composite':cnt===2?'prime':'composite'; const dv=[2,3,4,5,6,9,10].map(d=>'÷'+d+(n%d===0?' ✓':' ✗')).join('  '); return {pairs,pf,cnt,sq,kind,dv};",
        read: [ ["k0", "${fmt(n)} is ${kind}"], ["k1", "${pf.length?pf.join(' × '):'no prime factors'}"], ["k2", "${cnt} factor${cnt===1?'':'s'}"] ],
        note: "Factor pairs: ${pairs.join(', ')}. ${sq?'It is a perfect square, so one pair repeats and the factor count is odd.':'Factors come in pairs, so the count is even.'} Divisibility: ${dv}. First multiples: ${[1,2,3,4].map(k=>fmt(k*n)).join(', ')}, …" } ]
    },
    {
      id: "sat", title: "How these words set limits on the SAT",
      short: "Words like positive, integer, distinct and consecutive narrow the possible answers. Read them as rules.",
      body: `<p>Many SAT questions hide a condition in one word. Treat each as a rule your answer must obey:</p>
<ul><li><b>Positive</b> means greater than 0, so 0 doesn't count. <b>Nonnegative</b> means 0 or more. Zero itself is neither positive nor negative.</li>
<li><b>Integer</b> rules out fractions and decimals. If x must be an integer and ${M("x < 4.6")}, the greatest x is 4. Word problems often hide this rule: you can't buy part of a ticket. With $40 and tickets at $4.50 each, ${M("40 ÷ 4.5 ≈ 8.9")}, but the most you can buy is 8, not 9: nine tickets cost $40.50. Round down here, even when the decimal is close to the next whole number.</li>
<li><b>Distinct</b> means all different from each other.</li>
<li><b>Consecutive integers</b> follow one after another, like ${M("n, n + 1, n + 2")}. Consecutive even integers go up by 2: ${M("n, n + 2, n + 4")}.</li>
<li><b>Digit</b> means one of 0 to 9.</li>
<li><b>\"Where k is a constant\"</b> means k is one fixed number that doesn't change with x. You can solve for it, but it is not a second variable.</li></ul>
<p>When a question asks \"which could be the value\" or \"which must be true\", test each choice against every rule. For \"must be true\", one counterexample rules a choice out.</p>
<p><b>\"For all real numbers\" means all of them.</b> Don't test only 1, 2 and 3. Also try a negative, 0, and a fraction between 0 and 1. For example, ${M("2x > x")} looks always true, but ${M("x = 0")} gives ${M("0 > 0")} (false) and ${M("x = −1")} gives ${M("−2 > −1")} (false). It holds only when x is positive.</p>`,
      labs: [ { type: "choices", title: "Decode the filter word",
        intro: "Each equation has more than one solution until a single word removes the extras. Tap every choice.",
        sets: [
          { name: "Positive integer", stem: `<p>x² + 3x − 40 = 0, and x is a positive integer. What is x?</p>`,
            choices: [["5", true, "(x + 8)(x − 5) = 0 gives −8 or 5, and \"positive\" removes −8."], ["−8", false, "−8 solves the equation but isn't positive."], ["5 or −8", false, "The word \"positive\" leaves only one."], ["8", false, "Sign slip: x + 8 = 0 gives −8, not 8, and 8² + 3(8) − 40 = 48, not 0."]] },
          { name: "Integer", stem: `<p>(2x − 3)(x + 4) = 0, and x is an integer. What is x?</p>`,
            choices: [["−4", true, "The solutions are 3/2 and −4. Only −4 is an integer."], ["3/2", false, "3/2 is not an integer."], ["3", false, "Setting 2x − 3 = 0 gives 3/2, not 3."], ["4", false, "Sign slip: x + 4 = 0 gives −4."]] },
          { name: "Nonnegative", stem: `<p>How many nonnegative integers are less than 4?</p>`,
            choices: [["4", true, "0, 1, 2 and 3. \"Nonnegative\" includes 0."], ["3", false, "That leaves out 0, which is nonnegative."], ["5", false, "4 itself is not less than 4."], ["Infinitely many", false, "Nonnegative means 0 or greater, so there is a floor at 0."]] },
          { name: "Distinct", stem: `<p>m and n are distinct positive integers with mn = 36. What is the greatest possible value of m + n?</p>`,
            choices: [["37", true, "1 and 36 are distinct and give the largest sum."], ["12", false, "6 + 6 uses the same number twice, which \"distinct\" forbids, and it's the smallest sum anyway."], ["20", false, "2 + 18 = 20 works, but 1 + 36 is bigger."], ["36", false, "That is the product, not the sum."]] }
        ] } ]
    },
    {
      id: "timing", title: "Timing and checks",
      short: "Use small examples to test rules about even, odd and primes.",
      body: `<p>When a question is about even, odd or sign rules with letters, plug in small numbers. Suppose n is even and a choice says ${M("n/2")} is even. ${M("n = 4")} gives 2 (even), but ${M("n = 6")} gives 3 (odd), so that choice is out. One example can't prove a \"must be true\", but one counterexample rules a choice out, so try two or three different values.</p>
<p>For factor and multiple questions, break numbers into primes on scrap paper. It takes 10 seconds and makes the GCF and LCM almost automatic. Desmos has ${M("gcd(54, 90)")} and ${M("lcm(10, 12)")} built in if you want to check.</p>`
    }
  ],
  check: [
    { lvl: "Easy", stem: "Which of the following is an irrational number?", choices: [`${M("√12")}`, `${M("√49")}`, `${M("0.333…")} (the 3s repeat)`, `${M("−8/3")}`], answer: 0,
      why: ["12 is not a perfect square, so √12 (about 3.464…) never ends or repeats.", "√49 = 7, an integer, so it is rational.", "A repeating decimal is rational: 0.333… = 1/3.", "A fraction of two integers is rational, even when negative."] },
    { lvl: "Easy", stem: "What is the least common multiple of 6 and 15?", choices: ["30", "90", "3", "15"], answer: 0,
      why: ["6 = 2 · 3 and 15 = 3 · 5. Take each prime once at its highest power: 2 · 3 · 5 = 30.", "6 × 15 = 90 is a common multiple, but not the least one.", "3 is the greatest common factor, not the least common multiple.", "15 isn't a multiple of 6."] },
    { lvl: "Easy", stem: "Which of the following numbers is divisible by 9?", choices: ["2,754", "3,562", "4,128", "6,301"], answer: 0,
      why: ["2 + 7 + 5 + 4 = 18, a multiple of 9.", "3 + 5 + 6 + 2 = 16, not a multiple of 9.", "4 + 1 + 2 + 8 = 15, a multiple of 3 but not 9.", "6 + 3 + 0 + 1 = 10, not a multiple of 9."] },
    { lvl: "Medium", stem: "How many prime numbers are between 20 and 40?", num: 4,
      exp: "23, 29, 31 and 37. The others are even, or divide by 3, 5 or 7 (21, 25, 27, 33, 35, 39)." },
    { lvl: "Medium", stem: `If ${M("n")} is an odd integer, which of the following must be even?`, choices: [`${M("n + 1")}`, `${M("3n")}`, `${M("n²")}`, `${M("2n + 1")}`], answer: 0,
      why: ["odd + odd = even, and 1 is odd.", "odd × odd = odd.", "n² = n × n, which is odd × odd = odd.", "2n is even, and even + 1 is odd."] },
    { lvl: "Medium", stem: "What is the greatest common factor of 48 and 72?", num: 24,
      exp: "48 = 2⁴ · 3 and 72 = 2³ · 3². They share 2³ · 3 = 24." },
    { lvl: "Medium", stem: "How many positive integers less than 50 are multiples of both 6 and 8?", num: 2,
      exp: "A multiple of both 6 and 8 is a multiple of their LCM, 24. Below 50, those are 24 and 48." },
    { lvl: "Medium", stem: "The sum of three consecutive odd integers is 81. What is the least of the three integers?", choices: ["25", "26", "27", "23"], answer: 0,
      why: ["n + (n + 2) + (n + 4) = 81, so 3n + 6 = 81 and n = 25. Check: 25 + 27 + 29 = 81.", "That uses n, n + 1, n + 2. Odd integers step by 2, and 26 isn't odd.", "27 is the middle integer (81 ÷ 3), not the least.", "23, 25, 27 add to 75, not 81."] },
    { lvl: "Medium", stem: `If ${M("y")} is a real number and ${M("y³ < y")}, which of the following could be the value of ${M("y")}?`, choices: [`${M("1/3")}`, "1", "0", "2"], answer: 0,
      why: ["(1/3)³ = 1/27, which is less than 1/3. Cubing a fraction between 0 and 1 makes it smaller.", "1³ = 1, which equals 1 but isn't less than it.", "0³ = 0, which equals 0 but isn't less than it.", "2³ = 8, which is greater than 2."] },
    { lvl: "Hard", stem: `When the positive integer ${M("k")} is divided by 7, the remainder is 4. What is the remainder when ${M("2k")} is divided by 7?`, num: 1,
      exp: "Write k = 7q + 4. Then 2k = 14q + 8 = 7(2q + 1) + 1, so the remainder is 1. Check with k = 11: 22 ÷ 7 = 3 remainder 1 ✓" },
    { lvl: "Hard", stem: "How many positive integers less than 100 have an odd number of positive factors?", num: 9, exp: "Factors come in pairs, except when a pair repeats, which happens only for perfect squares. The perfect squares less than 100 are 1, 4, 9, 16, 25, 36, 49, 64 and 81: 9 numbers." },
    { lvl: "Hard", stem: `${M("p")} and ${M("q")} are different prime numbers, and ${M("p + q = 31")}. What is the value of ${M("pq")}?`, num: 58,
      exp: "31 is odd, so one of the primes must be 2: two odd primes would add to an even number. The other is 31 − 2 = 29, and 2 × 29 = 58." }
  ],
  takeaway: "Know the families (integers, rationals, irrationals), the even and odd rules, and what makes a number prime. Break numbers into primes to find factors, the GCF and the LCM."
};
