// Chapter: Percentages and percent change (Math, Unit 3: Problem-Solving and Data Analysis, chapter 3). Drawn by assets/chapter.js.
// All wording and examples are original to this site.
const M = (s) => `<span class="ls-math">${s}</span>`;

module.exports = {
  h1: "Percentages and percent change",
  unit: "Math · Unit 3: Problem-Solving and Data Analysis · Chapter 3",
  minutes: 22,
  lesson: "percentages",
  next: ["center-spread-and-outliers", "Center, spread and outliers"],
  intro: "Percent questions look easy and catch careful students anyway, usually by using the wrong starting number. This chapter starts from what \"percent\" means, then turns every percent question, from discounts to repeated growth to \"what percent of\" chains, into one multiplication.",
  inShort: [
    "Percent means \"per hundred\": 35% = 35/100 = 0.35.",
    "Percent change = (new − old) / old. Always divide by the starting value.",
    "Every increase or decrease is a multiplier: up 15% is × 1.15, down 15% is × 0.85.",
    "Changes in a row multiply: up 40% then down 25% is 1.4 × 0.75 = 1.05, a 5% increase overall.",
    "To undo a change, divide by the multiplier: a price of $51 after a 15% discount started at 51 ÷ 0.85 = $60."
  ],
  keys: [
    { big: "÷ old", t: "Percent change", d: "The base is the starting value, never the new one." },
    { big: "× then ×", t: "Changes in a row", d: "Multiply the factors; don't add the percents." },
    { big: "÷ multiplier", t: "Undo it", d: "Work backward by dividing." }
  ],
  sections: [
    {
      id: "why", title: "What a percent is",
      short: "A percent is a fraction out of 100. Move the decimal point two places to switch forms.",
      body: `<p>\"Percent\" means \"per hundred\". 35% is 35 out of every 100, which is the fraction ${M("35/100")} or the decimal ${M("0.35")}. To turn a percent into a decimal, move the decimal point two places left (${M("7.5% = 0.075")}); to go back, move it two places right.</p>
<p>Percents let you compare parts of different-sized wholes. 18 out of 24 and 39 out of 52 are hard to compare as fractions, but both are 75%.</p>
<p><b>Benchmarks for mental math.</b> 10% is the number with the decimal point moved one place left (10% of 340 is 34). 1% is two places (3.4). 5% is half of 10%. So 15% of 340 is ${M("34 + 17 = 51")}. These help you check calculator answers in seconds.</p>
<div class="ch-wrap"><table class="ch-data"><thead><tr><th scope="col">From → to</th><th scope="col">Rule</th><th scope="col">Example</th></tr></thead><tbody>
<tr><th scope="row">Percent → fraction</th><td>over 100, then simplify</td><td>45% = 45/100 = 9/20</td></tr>
<tr><th scope="row">Percent → decimal</th><td>divide by 100</td><td>3.5% = 0.035</td></tr>
<tr><th scope="row">Decimal → percent</th><td>multiply by 100</td><td>0.8 = 80%</td></tr>
<tr><th scope="row">Fraction → percent</th><td>divide, then × 100</td><td>7/20 = 0.35 = 35%</td></tr>
</tbody></table></div>
<p>Because 100% = 1, a percent over 100 is a number over 1: 140% = 1.4. That is how a part can be bigger than its whole.</p>`,
      labs: [ { type: "explore", title: "A percent is parts per 100",
        intro: "Each grid has 100 squares. Set the percent and the whole to see the part.",
        params: [ { k: "p", label: "Percent", min: 0, max: 150, step: 0.5, v: 35, unit: "%" }, { k: "w", label: "Whole", min: 10, max: 1000, step: 10, v: 200 } ],
        presets: [ ["35% of 200", { p: 35, w: 200 }], ["3.5% of 600", { p: 3.5, w: 600 }], ["60% of 50", { p: 60, w: 50 }], ["140% of 90", { p: 140, w: 90 }] ],
        calc: "let g=''; const full=Math.floor(p), frac=p-full; for(let n=0;n<200;n++){ const gi=n<100?0:1, m=n%100, x=20+gi*150+(m%10)*13, y=20+Math.floor(m/10)*13; const on=n<full; g+=R(x,y,12,12,on?'ch-fillA':'ch-ghost'); } const sh=p>100; return {g,part:p/100*w,dec:p/100,sh};",
        read: [ ["k1", "${fmt(p,1)}% = ${fmt(p/100,4)}"], ["k2", "= ${fr(p/100)}"], ["k0", "${fmt(p,1)}% of ${w} = ${fmt(p/100*w)}"] ],
        note: "${fmt(p,1)} parts out of every 100. Of ${w}: ${fmt(p/100,4)} × ${w} = ${fmt(p/100*w)}.${p>100?' Over 100%, so the part is bigger than the whole; the second grid fills up.':''}",
        svg: { w: 320, h: 172, alt: "Two 10 by 10 grids with the percent shaded", t: "${g}${T(85,166,'first 100%','k2','middle')}${T(235,166,'beyond 100%','k2','middle')}" } } ]
    },
    {
      id: "basics", title: "Percent of, and what percent",
      short: "\"Of\" means multiply; \"what percent\" means divide part by whole.",
      body: `<p>Every basic percent question fits ${M("part = percent × whole")}. You know two of the three and find the third.</p>
<ul><li><b>Find the part:</b> 35% of 160 is ${M("0.35 × 160 = 56")}.</li>
<li><b>Find the percent:</b> \"What percent of 160 is 56?\" is ${M("56 / 160 = 0.35")}, or 35%.</li>
<li><b>Find the whole:</b> \"56 is 35% of what number?\" is ${M("56 / 0.35 = 160")}.</li></ul>
<p><b>Percentage points.</b> These are different from percent change: a rate rising from 4% to 6% went up 2 <b>percentage points</b>, but by ${M("2/4 = 50%")}. The SAT tests this difference directly.</p>
<p><b>Translate word by word.</b> "what" → x, "is" → =, "of" → ×, "percent" → ÷ 100.</p>
<ul><li><b>The part.</b> What is 65% of 80? x = 0.65 × 80 = 52.</li>
<li><b>The percent.</b> 18 is what percent of 24? 18 = x × 24, so x = 0.75 = 75%.</li>
<li><b>The whole.</b> 120% of what number is 66? 1.2x = 66, so x = 55. The percent is over 100, so the whole is smaller than the part.</li></ul>`
    },
    {
      id: "change", title: "Percent change and multipliers",
      short: "Every increase or decrease is a multiplier: 1 + r or 1 − r. Chain them by multiplying.",
      body: `<p><b>Percent change</b> is the change divided by the starting value. From 80 to 92 is a change of 12, and ${M("12 / 80 = 15%")}. Divide by 80, the starting value. Going back from 92 to 80 is a ${M("12 / 92 ≈ 13%")} decrease, because the base is now 92.</p>
<p><b>Multipliers</b> do the change in one step. Increasing by 15% keeps the original 100% and adds 15%, so you multiply by ${M("1.15")}. Decreasing by 15% keeps 85%, so you multiply by ${M("0.85")}. A $60 bike helmet marked up 15% costs ${M("60 × 1.15 = $69")}.</p>
<p><b>Changes in a row.</b> Multiply the multipliers. Up 30% then down 30% is ${M("1.3 × 0.7 = 0.91")}: a 9% drop overall, not zero, because the second change is taken from a bigger number.</p>
<p><b>One multiplication, not two steps.</b> Start at 100% = 1. A rise of r makes the multiplier 1 + r; a drop of r makes it 1 − r. A 7% raise is × 1.07, a 35% discount is × 0.65.</p>
<p><b>"Of", "more than", "less than".</b> With 30 and 40%: 40% <i>of</i> 30 is 12; 40% <i>more than</i> 30 is 1.4 × 30 = 42; 40% <i>less than</i> 30 is 0.6 × 30 = 18.</p>
<p><b>Over 100% change.</b> Going from 4 hours to 12 hours triples the time, but the increase is (12 − 4)/4 = 200%, not 300%.</p>
<p><b>Plug in 100 when it's all letters.</b> "A price decreases by 15% each year; the model is P = x·kⁿ. What is k?" Let x = 100 and n = 1: the price becomes 85, so 85 = 100k and k = 0.85.</p>`,
      lab: { type: "steps", title: "Percent walkthrough",
        intro: "Step through each one.",
        sets: [
          { name: "Change", steps: [
            ["80 → 92", "Find the change first."],
            ["92 − 80 = 12", "Divide by the original, 80."],
            ["12 / 80 = 0.15 = 15%", "A 15% increase."]] },
          { name: "In a row", steps: [
            ["Up 30%, then down 30%", "Write each change as a multiplier."],
            ["1.3 × 0.7", "Down 30% keeps 70%."],
            ["0.91", "91% of the original: a 9% decrease overall."]] },
          { name: "Backward", steps: [
            ["Total with 12% tax: $67.20. Price before tax?", "Tax multiplies the price by 1.12."],
            ["price × 1.12 = 67.20", "Undo it by dividing."],
            ["price = 67.20 ÷ 1.12 = $60", "Not 67.20 × 0.88 = $59.14."]] }
        ] },
      trap: { title: "Trap: reversing a percent", html: `<p>If a price after a 20% increase is $54, the original is ${M("54 ÷ 1.2 = 45")}. <span class="ch-no">Wrong:</span> ${M("54 × 0.8 = 43.20")}: taking 20% off $54 isn't undoing 20% added to $45.</p>` },
      labs: [ { type: "explore", title: "Of, more than, less than",
        intro: "Same percent, three phrases, three multipliers.",
        params: [ { k: "b", label: "Base", min: 10, max: 200, step: 5, v: 30 }, { k: "p", label: "Percent", min: 5, max: 90, step: 5, v: 40, unit: "%" } ],
        presets: [ ["40% & 30", { b: 30, p: 40 }], ["25% & 80", { b: 80, p: 25 }], ["15% & 120", { b: 120, p: 15 }] ],
        calc: "const r=p/100, o=b*r, m=b*(1+r), l=b*(1-r), z=150/(b*(1+r)); return {r,o,m,l,z};",
        read: [ ["k2", "${p}% of = × ${fmt(r)}"], ["k1", "${p}% more = × ${fmt(1+r)}"], ["k3", "${p}% less = × ${fmt(1-r)}"] ],
        note: "${p}% of ${b} = ${fmt(o)}. ${p}% more than ${b} = ${fmt(m)}. ${p}% less than ${b} = ${fmt(l)}.",
        svg: { w: 320, h: 150, alt: "Bars comparing the base with each result", t: "${R(110,10,b*z,22,'ch-ghost')}${T(104,26,'base','k2','end')}${R(110,42,o*z,22,'ch-fillB')}${T(104,58,'of','k0','end')}${R(110,74,m*z,22,'ch-fillA')}${T(104,90,'more than','k0','end')}${R(110,106,l*z,22,'ch-fillB')}${T(104,122,'less than','k0','end')}${T(114+b*z,26,fmt(b),'k2','start')}${T(114+o*z,58,fmt(o),'k0','start')}${T(114+m*z,90,fmt(m),'k0','start')}${T(114+l*z,122,fmt(l),'k0','start')}" } },
        { type: "explore", title: "Which number is the base?",
        intro: "The same jump gives a different percent depending on where you start. Swap to see it.",
        params: [ { k: "o", label: "Original", min: 1, max: 200, v: 100 }, { k: "n", label: "New", min: 1, max: 300, v: 125 } ],
        presets: [ ["100 → 125", { o: 100, n: 125 }], ["125 → 100", { o: 125, n: 100 }], ["$40 → $46", { o: 40, n: 46 }], ["4 → 12 hours", { o: 4, n: 12 }], ["15 → 12 in", { o: 15, n: 12 }] ],
        read: [ ["k0", "change = ${sg(n-o)}"], ["k1", "÷ original ${o} = ${n>=o?'+':'−'}${fmt(Math.abs(n-o)/o*100,1)}%"], ["k2", "new is ${fmt(n/o*100,1)}% of original"] ],
        note: "(new − original) ÷ original = (${n} − ${o}) ÷ ${o} = ${fmt((n-o)/o,4)}. Going back from ${n} to ${o} would be ${fmt(Math.abs(o-n)/n*100,1)}%, because the base would be ${n}." }
      ]
    },
    {
      id: "repeat", title: "The same change, again and again",
      short: "A change of r% repeated n times is the multiplier raised to the n: (1 + r)ⁿ.",
      body: `<p>If a savings account grows 5% each year, each year multiplies the balance by 1.05. After 3 years, $2,000 becomes ${M("2,000 × 1.05 × 1.05 × 1.05 = 2,000(1.05)³ ≈ $2,315.25")}. That's more than ${M("2,000 × 1.15 = $2,300")}, because each year's growth is taken on a bigger balance.</p>
<p>Decreases work the same way. A car losing 12% of its value each year keeps 88%, so after ${M("t")} years its value is ${M("V(0.88)ᵗ")}. This is exponential growth and decay, which the Advanced Math chapter on exponential models covers in depth.</p>
<p><b>Up and down don't cancel.</b> Up 20% then down 20%: 1.2 × 0.8 = 0.96, a 4% loss overall. The drop applies to the bigger number. Order doesn't matter (0.8 × 1.2 is also 0.96), which is why a discount then tax equals tax then discount.</p>`,
      labs: [ { type: "explore", title: "Two changes in a row",
        intro: "Set two percent changes. Multiply the multipliers; adding the percents is the trap.",
        params: [ { k: "r1", label: "Step 1", min: -50, max: 50, step: 5, v: 20, unit: "%" }, { k: "r2", label: "Step 2", min: -50, max: 50, step: 5, v: -20, unit: "%" } ],
        presets: [ ["+20%, −20%", { r1: 20, r2: -20 }], ["−30%, +30%", { r1: -30, r2: 30 }], ["−25% off, +5% tax", { r1: -25, r2: 5 }], ["+10%, +10%", { r1: 10, r2: 10 }] ],
        calc: "const m1=1+r1/100, m2=1+r2/100, a=100*m1, f=a*m2, add=100+r1+r2; return {m1,m2,a,f,add};",
        read: [ ["k1", "× ${fmt(m1)} × ${fmt(m2)} = × ${fmt(m1*m2,4)}"], ["k0", "100 → ${fmt(a)} → ${fmt(f)}"], ["k3", "adding: ${fmt(add)}"] ],
        note: "Net change ${f>=100?'+':'−'}${fmt(Math.abs(f-100))}%. Adding the percents would predict ${sg(r1+r2)}%, off by ${fmt(Math.abs(f-add))}.",
        graph: { x: [-0.4, 2.4], y: [40, 160], sx: 1, sy: 20, fns: [ { f: "100", c: 3, dash: true } ], segs: "[[0,100,1,a,'fn f0'],[1,a,2,f,'fn f0'],[0,100,2,add,'fn f2 dash']]", pts: "[[0,100,'start'],[1,a,fmt(a)],[2,f,fmt(f)]]" } } ]
    },
    {
      id: "compare", title: "Comparing with percents",
      short: "Turn \"p is 30% more than q\" into p = 1.3q, then chain the multipliers.",
      body: `<p>\"A is 25% less than B\" means ${M("A = 0.75B")}. \"A is what percent of B\" means ${M("A / B × 100")}. Notice the base: the number after \"than\" or \"of\" is the one you multiply.</p>
<p>The comparison isn't symmetric. If A is 25% more than B, then ${M("A = 1.25B")} and ${M("B = A ÷ 1.25 = 0.8A")}, so B is 20% <i>less</i> than A, not 25% less.</p>`,
      worked: { title: "Worked example: a chain",
        stem: "p is 30% greater than q, and q is 20% less than r. p is what percent of r?",
        steps: [
          ["Write multipliers.", `${M("p = 1.3q")} and ${M("q = 0.8r")}.`],
          ["Substitute.", `${M("p = 1.3 × 0.8r = 1.04r")}.`],
          ["Answer.", "p is 104% of r. (Adding 30 − 20 = 10% is the classic slip.)"]] }
    },
    {
      id: "reverse", title: "Undoing a percent change",
      short: "To find the original, divide the final amount by the multiplier. Never apply the opposite percent.",
      body: `<p>A jacket costs $74.52 after 8% tax. Taking 8% off $74.52 gives $68.56, which is wrong, because the 8% was worked out on the smaller, pre-tax price. Write the forward equation and undo it:</p>
<p style="text-align:center"><b>final = original × multiplier, so original = final ÷ multiplier</b></p>
<ul><li><b>Reverse a tax.</b> 74.52 = 1.08x, so x = 74.52 ÷ 1.08 = $69.00.</li>
<li><b>Reverse a discount.</b> A game is 35% off and costs $38.99. You pay 65%: x = 38.99 ÷ 0.65 = $59.98.</li>
<li><b>Reverse two changes.</b> Divide by both multipliers, or by their product.</li></ul>`,
      lab: { type: "explore", title: "Unwrap the original",
        intro: "Enter the final price and the change already applied. Dividing by the multiplier is right; the opposite percent is the trap.",
        params: [ { k: "fv", label: "Final amount", min: 10, max: 200, step: 0.5, v: 74.5 }, { k: "p", label: "Percent already applied", min: 5, max: 70, v: 8, unit: "%" } ],
        presets: [ ["$74.50 with 8% tax", { fv: 74.5, p: 8, up: true }], ["$39 at 35% off", { fv: 39, p: 35, up: false }], ["$102 after a 70% markup", { fv: 102, p: 70, up: true }], ["$68 at 20% off", { fv: 68, p: 20, up: false }] ], init: { up: true },
        toggles: [ { k: "up", label: "It was an increase (untick for a discount)", v: true } ],
        calc: "const m=up?1+p/100:1-p/100, orig=fv/m, wrong=up?fv*(1-p/100):fv*(1+p/100); return {m,orig,wrong};",
        read: [ ["k1", "original = ${fmt(fv)} ÷ ${fmt(m,3)} = ${fmt(orig)}"], ["k3", "trap: ${fmt(fv)} × ${fmt(up?1-p/100:1+p/100,3)} = ${fmt(wrong)}"] ],
        note: "Check: ${fmt(orig)} × ${fmt(m,3)} = ${fmt(orig*m)} ✓. The trap is off by ${fmt(Math.abs(orig-wrong))} because it uses the wrong base." }
    },
    {
      id: "sat", title: "How the SAT makes it harder",
      short: "The wrong base, percents in tables, percent of a percent, and backward questions.",
      body: `<ul><li><b>The wrong base.</b> \"By what percent did it decrease?\" divides by the starting value. If the question gives the new value first, it's still the old value that goes on the bottom.</li>
<li><b>Percent of a percent.</b> 40% of the students are seniors, and 25% of seniors drive. The drivers are ${M("0.4 × 0.25 = 0.10")}, or 10% of all students.</li>
<li><b>Tables.</b> \"What percent of the people who chose X are adults?\" uses the X total as the whole, not the grand total.</li>
<li><b>Backward problems.</b> A final price after a discount and tax: undo both by dividing by both multipliers.</li>
<li><b>Points versus percent.</b> A rate moving from 12% to 15% is a 3-point increase and a 25% increase.</li></ul>
<p><b>Five traps on one list.</b></p>
<ol><li><b>Shifted base.</b> If A is 25% more than B, B is 20% less than A (25 ÷ 125), not 25% less.</li>
<li><b>Adding successive changes.</b> Multiply: +20% then −20% is −4%.</li>
<li><b>Reversing with the opposite percent.</b> Divide by the multiplier instead.</li>
<li><b>"Of" vs "more than".</b> 60% more than 40 is 64, not 24.</li>
<li><b>Percent vs percentage points.</b> A rate going from 20% to 25% rose 5 percentage points, which is a 25% increase (5 ÷ 20).</li></ol>`,
      worked: { title: "Worked example: undoing two changes",
        stem: "A floor lamp was discounted 30%, and then 8% sales tax was added to the discounted price. The customer paid $75.60. What was the original price?",
        steps: [
          ["Write the multipliers.", "Discount keeps 70%: × 0.7. Tax adds 8%: × 1.08."],
          ["Build the equation.", `${M("original × 0.7 × 1.08 = 75.60")}, so ${M("original × 0.756 = 75.60")}.`],
          ["Divide.", "75.60 ÷ 0.756 = $100."],
          ["Check.", "$100 → $70 after the discount → $75.60 after tax ✓. Working forward from $75.60 instead (taking off 8%, then adding 30%) gives about $90.39, not $100."]] }
    },
    {
      id: "timing", title: "Timing and checks",
      short: "Write the multiplier first. Use the 10% benchmark to sense-check the answer.",
      body: `<p>Most percent questions take under a minute if you write the multiplier straight away. Translate \"increase by 8%\" to ${M("× 1.08")} and \"20% off\" to ${M("× 0.8")} before you touch the numbers.</p>
<p>Then check with a benchmark: a 15% discount on $80 should be about $12 off, so a final price near $68 makes sense and $92 or $12 doesn't. Desmos is useful for repeated changes like ${M("2000(1.05)^3")} and for solving backward, such as ${M("x × 1.12 = 67.2")}.</p>`
    }
  ],
  check: [
    { lvl: "Easy", stem: "A price rose from $40 to $52. By what percent did it increase?", num: 30,
      exp: "The change is 12, and 12 ÷ 40 = 0.30, so 30%. Divide by 40, the starting price." },
    { lvl: "Easy", stem: "What is 45% of 120?", choices: ["54", "66", "174", "5.4"], answer: 0,
      why: ["0.45 × 120 = 54.", "66 is 120 − 54: what is left after taking 45%.", "174 is 120 + 54.", "This moves the decimal one place too far."] },
    { lvl: "Medium", stem: "After a 20% discount, a backpack costs $68. What was the price, in dollars, before the discount?", num: 85,
      exp: "A 20% discount keeps 80%, so price × 0.8 = 68 and price = 68 ÷ 0.8 = 85. (68 × 1.2 = 81.60 is the classic slip.)" },
    { lvl: "Medium", stem: "A store raises a price by 20% and then lowers the new price by 25%. What is the overall change from the original price?", choices: ["A 10% decrease", "A 5% decrease", "No change", "A 10% increase"], answer: 0,
      why: ["1.2 × 0.75 = 0.90, so the final price is 90% of the original.", "This subtracts the percents: 20 − 25.", "The changes don't cancel.", "The final price is below the original, not above it."] },
    { lvl: "Medium", stem: "At a school, the share of students who bike to school rose from 5% to 8%. By what percent did the share increase?", choices: ["60%", "3%", "160%", "37.5%"], answer: 0,
      why: ["The change is 3 points, and 3 ÷ 5 = 60%.", "3 is the change in percentage points, not the percent change.", "160% is the new share as a percent of the old share.", "This divides by the new share, 8."] },
    { lvl: "Hard", stem: "The number of members in club A is 25% greater than in club B, and club B has 20% fewer members than club C. The number of members in club A is what percent of the number in club C?", num: 100,
      exp: "A = 1.25B and B = 0.8C, so A = 1.25 × 0.8C = 1.00C. Club A has 100% as many members as club C." },
    { lvl: "Medium", stem: "A town had 25,000 residents, and its population grew by 3% each year for 4 years. Which expression gives the population after the 4 years?", choices: ["25,000(1.03)⁴", "25,000(1.12)", "25,000(0.03)⁴", "25,000 + 4(3,000)"], answer: 0,
      why: ["Each year multiplies the population by 1.03, four times in a row.", "This adds the four 3% changes, ignoring growth on growth.", "This multiplies by 3% each year, which would shrink the town to almost nothing.", "This adds 3,000 each year, which is 12% of the start, not 3%."] },
    { lvl: "Hard", stem: "The price of item A is 60% greater than the price of item B. The price of item B is what percent less than the price of item A?", num: 37.5,
      exp: "A = 1.6B, so B = A ÷ 1.6 = 0.625A. B is 62.5% of A, which is 37.5% less." },
    { lvl: "Medium", stem: "After a 6% sales tax is added, a lamp costs $63.60. What was the price of the lamp before tax?", choices: ["$59.78", "$60.00", "$57.24", "$67.42"], answer: 1,
      why: ["That takes 6% off $63.60. The tax was 6% of the smaller, pre-tax price.", "63.60 = 1.06x, so x = 63.60 ÷ 1.06 = 60.", "That takes 10% off, not 6%.", "That adds another 6% instead of removing it."] },
    { lvl: "Medium", stem: "Attendance at a community concert grew from 240 people one year to 600 people the next. By what percent did attendance increase?", num: 150,
      exp: "Change = 600 − 240 = 360. Divide by the starting value: 360 ÷ 240 = 1.5 = 150%. (600 is 250% of 240, which is a 150% increase.)" }
  ],
  takeaway: "Write every percent as a multiplier, divide by the starting value for percent change, multiply changes in a row (raising to a power when the same change repeats), and divide to undo a change. Watch the base in every comparison."
};
