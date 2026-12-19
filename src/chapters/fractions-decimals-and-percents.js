// Chapter: Fractions, decimals and percents (Math basics). Drawn by assets/chapter.js; built by tools/build-pages.js.
// All wording and examples are original to this site.
const M = (s) => `<span class="ls-math">${s}</span>`;

module.exports = {
  h1: "Fractions, decimals and percents",
  unit: "Math · Basics · Chapter 5",
  minutes: 18,
  next: ["exponent-basics", "Exponent basics"],
  intro: "Fractions, decimals and percents are three ways to write the same thing. This chapter starts with what a fraction really is, then covers the four operations, comparing fractions, switching between the three forms, percent questions of every kind, and the fraction moves the SAT uses inside equations.",
  inShort: [
    "To add or subtract fractions, get a common denominator first. To multiply, go straight across. To divide, flip the second and multiply.",
    "Percent means \"out of 100\": 35% = 35/100 = 0.35.",
    "\"Of\" means multiply: 35% of 80 is 0.35 × 80 = 28."
  ],
  keys: [
    { big: "a/b ÷ c/d", t: "Divide", d: "Keep, change, flip: a/b × d/c." },
    { big: "% ÷ 100", t: "Convert", d: "Move the decimal two places left: 7.5% = 0.075." },
    { big: "× 1.2 · × 0.8", t: "Change", d: "Up 20% is × 1.2. Down 20% is × 0.8." }
  ],
  sections: [
    {
      id: "why", title: "What a fraction really says",
      short: "A fraction is a division: the top divided by the bottom. Equal fractions name the same number.",
      body: `<p>The fraction ${M("3/4")} means \"3 divided by 4\". Picture a pizza cut into 4 equal slices, and you take 3. The bottom (the denominator) says how many equal parts make one whole; the top (the numerator) says how many parts you have.</p>
<p>Because a fraction is a division, its decimal is just that division done out: ${M("3 ÷ 4 = 0.75")}. And a percent is a fraction with 100 on the bottom: ${M("0.75 = 75/100 = 75%")}. Three outfits, one number.</p>
<p><b>Equivalent fractions.</b> Multiplying or dividing the top and bottom by the same number never changes the value, because you are really multiplying by 1. ${M("3/4 = 6/8 = 9/12 = 75/100")}. This one idea powers common denominators, simplifying and converting to percents.</p>
<p><b>Mixed numbers.</b> ${M("2 1/3")} means ${M("2 + 1/3")}. Turn it into a single fraction before doing any math with it: ${M("2 × 3 + 1 = 7")}, so ${M("2 1/3 = 7/3")}.</p>`
    },
    {
      id: "fractions", title: "Working with fractions",
      short: "Common denominators for + and −, straight across for ×, flip and multiply for ÷.",
      body: `<p><b>Add or subtract:</b> rewrite both fractions over a common denominator (the least common multiple of the bottoms), then add the tops. ${M("2/3 + 3/4 = 8/12 + 9/12 = 17/12")}.</p>
<p><b>Multiply:</b> top times top, bottom times bottom. ${M("2/3 × 9/10 = 18/30 = 3/5")}. Cancel common factors first to keep numbers small.</p>
<p><b>Divide:</b> multiply by the reciprocal (the flipped fraction). ${M("5/6 ÷ 10/9 = 5/6 × 9/10 = 3/4")}.</p>
<p><b>Simplify</b> by dividing top and bottom by their greatest common factor: ${M("18/24 = 3/4")} (both divide by 6).</p>
<p><b>Why the bottoms have to match.</b> A denominator names a slice size. Two sevenths plus three sevenths is five sevenths, because every slice is the same size. Thirds and fifths are different sizes, so before adding them you cut both into fifteenths. Choose the <i>least</i> common multiple to keep the numbers small: for ${M("3/10 − 7/15")} it is 30 (not 150), giving ${M("9/30 − 14/30 = −5/30 = −1/6")}.</p>
<p><b>What division by a fraction means.</b> ${M("4 ÷ 2/3")} asks how many two-thirds fit into 4. Each whole holds one and a half of them, so four wholes hold ${M("4 × 3/2 = 6")}. That is why dividing means multiplying by the flipped fraction.</p>
<p><b>Mixed numbers: convert first.</b> ${M("3 1/2 × 1 1/5")} is not ${M("3 × 1")} plus ${M("1/2 × 1/5")}. As improper fractions, ${M("7/2 × 6/5 = 42/10 = 21/5")}. Division works the same way after converting: ${M("7/2 ÷ 6/5 = 7/2 × 5/6 = 35/12")}.</p>
<p><b>Going back to a mixed number.</b> Divide the top by the bottom: ${M("29/6")} is ${M("29 ÷ 6 = 4")} remainder 5, so ${M("4 5/6")}. On a grid-in answer, enter ${M("29/6")} (or the decimal) instead: the answer grid reads 4 5/6 as 45/6.</p>
<p><b>Cancel before you multiply.</b> In ${M("9/10 × 25/21")}, cancel 9 with 21 (by 3) and 25 with 10 (by 5): ${M("3/2 × 5/7 = 15/14")}. With signs and mixed numbers, settle the sign first, then convert and cancel: ${M("(−1 1/2) × 2 2/9 × (−3/5)")} has two negatives, so it is positive, and ${M("3/2 × 20/9 × 3/5")} cancels down to ${M("2")}.</p>`,
      lab: { type: "steps", title: "Fraction and percent walkthrough",
        intro: "Step through each one.",
        sets: [
          { name: "Add", steps: [
            ["2/3 + 3/4", "The denominators are 3 and 4. Their least common multiple is 12."],
            ["8/12 + 9/12", "Multiply top and bottom of each fraction to get 12 on the bottom."],
            ["17/12", "Add the tops; the bottom stays 12. (As a mixed number, 1 5/12.)"]] },
          { name: "Divide", steps: [
            ["5/6 ÷ 10/9", "Keep the first, change ÷ to ×, flip the second."],
            ["5/6 × 9/10", "Before multiplying, cancel: 5 with 10, and 9 with 6."],
            ["1/2 × 3/2", "5/10 = 1/2 and 9/6 = 3/2."],
            ["3/4", "Multiply straight across."]] },
          { name: "Percent of", steps: [
            ["35% of 80", "\"Of\" means multiply. Turn the percent into a decimal."],
            ["0.35 × 80", "35% = 35/100 = 0.35."],
            ["28", "Or: 10% of 80 is 8, so 30% is 24 and 5% is 4. 24 + 4 = 28."]] },
          { name: "Increase", steps: [
            ["$50, up 20%", "Increasing by 20% leaves 100% and adds 20%: 120% in all."],
            ["50 × 1.2", "120% = 1.2."],
            ["$60", "One multiplication. No need to find 20% and add it."]] }
        ] },
      labs: [ { type: "explore", title: "Same-size slices",
        intro: "Pick a problem and move the stage slider: first the two fractions as they are, then both cut into equal slices, then the answer.",
        params: [ { k: "st", label: "Stage", min: 1, max: 3, v: 1 } ],
        presets: [ ["2/3 + 1/4", { n1: 2, d1: 3, n2: 1, d2: 4, sb: 0, st: 1 }], ["1/6 − 3/4", { n1: 1, d1: 6, n2: 3, d2: 4, sb: 1, st: 1 }], ["2/5 + 3/10", { n1: 2, d1: 5, n2: 3, d2: 10, sb: 0, st: 1 }], ["3/10 − 7/15", { n1: 3, d1: 10, n2: 7, d2: 15, sb: 1, st: 1 }] ], init: { n1: 2, d1: 3, n2: 1, d2: 4, sb: 0 },
        calc: "const l=d1*d2/gcd(d1,d2), k1=l/d1, k2=l/d2, a=n1*k1, b=n2*k2, r=sb?a-b:a+b, g=gcd(Math.abs(r),l)||1; const bar=(y,d,n,c)=>{ let s=''; const w=260/d; for(let i=0;i<d;i++) s+=R(30+i*w,y,w,26,i<n?c:'ch-ghost'); return s; }; const s1=st===1?bar(14,d1,n1,'ch-fillA')+bar(58,d2,n2,'ch-fillB'):bar(14,l,a,'ch-fillA')+bar(58,l,b,'ch-fillB'); const s3=st===3?(r>=0?bar(102,l,r,'ch-fillA'):bar(102,l,-r,'ch-fillB')):''; const msg=st===1?'Unequal pieces: the top bar has '+d1+' pieces per whole and the bottom bar has '+d2+'. Counting them together would mix two sizes.':st===2?'LCD '+l+': '+n1+'/'+d1+' = '+a+'/'+l+' (× '+k1+') and '+n2+'/'+d2+' = '+b+'/'+l+' (× '+k2+'). Same slice size now.':a+'/'+l+(sb?' − ':' + ')+b+'/'+l+' = '+fr(r/l)+(g>1?' after dividing top and bottom by '+g:'')+(r<0?'. The result is negative, so the bottom bar shows how far below 0.':'.'); return {l,s1,s3,msg,r};",
        read: [ ["k0", "${n1}/${d1} ${sb?'−':'+'} ${n2}/${d2}"], ["k1", "${st===3?'= '+fr(r/l):st===2?'= '+(n1*l/d1)+'/'+l+' '+(sb?'−':'+')+' '+(n2*l/d2)+'/'+l:'stage 1 of 3'}"] ],
        note: "${msg}",
        svg: { w: 320, h: 140, alt: "Fraction bars cut into equal slices", t: "${T(22,32,'1','k2','end')}${T(22,76,'2','k2','end')}${s1}${st===3?T(22,120,'=','k1','end'):''}${s3}" } } ]
    },
    {
      id: "compare", title: "Comparing and ordering fractions",
      short: "Cross-multiply to compare two fractions, or turn them all into decimals.",
      body: `<p>Which is bigger, ${M("5/7")} or ${M("7/10")}? Two quick ways:</p>
<ul><li><b>Cross-multiply.</b> Multiply each top by the other bottom: ${M("5 × 10 = 50")} and ${M("7 × 7 = 49")}. The bigger product sits on the side of the bigger fraction, so ${M("5/7 > 7/10")}.</li>
<li><b>Decimals.</b> ${M("5/7 ≈ 0.714")} and ${M("7/10 = 0.7")}. With three or more fractions, this is usually the fastest way to put them in order.</li></ul>
<p>Two shortcuts help: with the same top, the smaller bottom wins (${M("3/5 > 3/8")}, because the pieces are bigger), and with the same bottom, the bigger top wins.</p>
<p>Watch negatives: ${M("−1/2")} is greater than ${M("−3/4")}, because it sits closer to zero.</p>`
    },
    {
      id: "convert", title: "Switching between the three",
      short: "Fraction to decimal: divide. Decimal to percent: × 100. Percent to decimal: ÷ 100.",
      body: `<div class="ch-table" role="table" aria-label="Common conversions">
<div role="row" class="ch-th"><span role="columnheader">Fraction</span><span role="columnheader">Decimal</span><span role="columnheader">Percent</span></div>
<div role="row"><span role="cell">1/2</span><span role="cell">0.5</span><span role="cell">50%</span></div>
<div role="row"><span role="cell">1/4 · 3/4</span><span role="cell">0.25 · 0.75</span><span role="cell">25% · 75%</span></div>
<div role="row"><span role="cell">1/5</span><span role="cell">0.2</span><span role="cell">20%</span></div>
<div role="row"><span role="cell">1/8 · 3/8</span><span role="cell">0.125 · 0.375</span><span role="cell">12.5% · 37.5%</span></div>
<div role="row"><span role="cell">1/3 · 2/3</span><span role="cell">0.333… · 0.666…</span><span role="cell">about 33.3% · 66.7%</span></div>
<div role="row"><span role="cell">2/5 · 3/5</span><span role="cell">0.4 · 0.6</span><span role="cell">40% · 60%</span></div>
<div role="row"><span role="cell">5/8 · 7/8</span><span role="cell">0.625 · 0.875</span><span role="cell">62.5% · 87.5%</span></div>
<div role="row"><span role="cell">1/10 · 1/20</span><span role="cell">0.1 · 0.05</span><span role="cell">10% · 5%</span></div></div>
<p>To turn a decimal into a fraction, read its place value: ${M("0.375")} is \"375 thousandths\", ${M("375/1000 = 3/8")}.</p>
<p><b>Percent means \"per hundred\".</b> To go from a percent to a decimal, divide by 100, which slides the point two places left: ${M("38% = 0.38")} and ${M("3.8% = 0.038")}. To go back, multiply by 100. A percent can be above 100 (${M("240% = 2.4")}, more than one whole) or below 1 (${M("0.6% = 0.006")}). Check tiny ones by size: 0.6% is less than 1%, and 1% is 0.01, so the decimal must be smaller than 0.01.</p>`,
      labs: [ { type: "explore", title: "Three ways to write it",
        intro: "Slide the percent. The grid has 100 squares, so the shaded count is the percent.",
        params: [ { k: "p", label: "Percent", min: 0, max: 200, step: 0.5, v: 37.5 } ],
        presets: [ ["40%", { p: 40 }], ["87.5%", { p: 87.5 }], ["160%", { p: 160 }], ["0.5%", { p: 0.5 }] ],
        calc: "const d=p/100; let g=''; const sh=Math.min(p,100); for(let i=0;i<100;i++){ const x=10+(i%10)*14, y=8+Math.floor(i/10)*14; const part=Math.max(0,Math.min(1,sh-i)); g+=R(x,y,13,13,part>=1?'ch-fillA':'ch-ghost'); if(part>0&&part<1) g+=R(x,y,13*part,13,'ch-fillA'); } let g2=''; if(p>100){ const ex=p-100; for(let i=0;i<100;i++){ const x=170+(i%10)*14, y=8+Math.floor(i/10)*14; const part=Math.max(0,Math.min(1,ex-i)); g2+=R(x,y,13,13,part>=1?'ch-fillB':'ch-ghost'); if(part>0&&part<1) g2+=R(x,y,13*part,13,'ch-fillB'); } } const nn=Math.round(p*2), gg=gcd(nn,200)||1, fs=nn===0?'0':(nn/gg)+'/'+(200/gg); return {d,g,g2,fs};",
        read: [ ["k0", "${fmt(p,1)}%"], ["k1", "${fmt(d,4)}"], ["k2", "${fs}"] ],
        note: "${fmt(p,1)} out of every 100. ${p>100?'Over 100% means more than one whole: the second grid holds the extra '+fmt(p-100,1)+'%.':p<1&&p>0?'Under 1%: not even one full square. As a decimal that is '+fmt(d,4)+'.':''}",
        svg: { w: 320, h: 150, alt: "Hundred-square grid", t: "${g}${g2}" } } ]
    },
    {
      id: "percents", title: "Percent questions",
      short: "Write the percent as a decimal and multiply. For a change, multiply by (1 + r) or (1 − r).",
      body: `<ul><li><b>Percent of a number:</b> 15% of 240 is ${M("0.15 × 240 = 36")}.</li>
<li><b>What percent:</b> \"12 is what percent of 48?\" ${M("12 / 48 = 0.25")}, so 25%. The \"of\" number goes on the bottom.</li>
<li><b>Increase or decrease:</b> up 8% is ${M("× 1.08")}, down 30% is ${M("× 0.70")}.</li></ul>
<p><b>Translate word for word:</b> \"is\" means =, \"of\" means ×, and \"what\" is the unknown. \"9 is 60% of what number?\" becomes ${M("9 = 0.60 × n")}, so ${M("n = 15")}. Percents over 100 work the same way: 130% of 70 is ${M("1.3 × 70 = 91")}.</p>
<p><b>Undo a percent change by dividing.</b> A shop marks a lamp up 25% and sells it for $70. The shop paid ${M("70 ÷ 1.25 = 56")} dollars, not ${M("70 × 0.75 = 52.50")}: the 25% was a share of the cost, not of the selling price.</p>`,
      trap: { title: "Trap: taking the percent off the wrong number", html: `<p>A phone costs $126 after a 10% discount. What was the original price?</p><p><span class="ch-no">Wrong:</span> ${M("126 × 1.1 = 138.60")}. The 10% was taken from the original, not from $126.<br><span class="ch-yes">Right:</span> ${M("original × 0.9 = 126")}, so the original is ${M("126 ÷ 0.9 = 140")}.</p>` },
      labs: [ { type: "explore", title: "Sentence decoder",
        intro: "Pick a sentence pattern, then set the numbers. The sentence turns into an equation word by word.",
        params: [ { k: "A", label: "A", min: 1, max: 200, v: 15 }, { k: "B", label: "B", min: 1, max: 200, v: 260 } ],
        presets: [ ["Find the part", { m: 0, A: 15, B: 260 }], ["Find the percent", { m: 1, A: 27, B: 90 }], ["Find the whole", { m: 2, A: 42, B: 35 }] ], init: { m: 0 },
        calc: "const q=m===0?'What is '+A+'% of '+B+'?':m===1?A+' is what percent of '+B+'?':A+' is '+B+'% of what number?'; const eq=m===0?'x = '+fmt(A/100,4)+' × '+B:m===1?A+' = (x/100) × '+B:A+' = '+fmt(B/100,4)+' × x'; const ans=m===0?fmt(A*B/100,2):m===1?fmt(100*A/B,2)+'%':fmt(A/(B/100),2); return {q,eq,ans};",
        read: [ ["k0", "${q}"], ["k2", "${eq}"], ["k1", "${ans}"] ],
        note: "${m===0?'\u201cWhat\u201d is x, \u201cis\u201d is =, \u201cof\u201d is ×. Multiply.':m===1?'The number after \u201cof\u201d is the whole, so it goes on the bottom: '+A+' ÷ '+B+'.':'The whole is unknown, so divide: '+A+' ÷ '+fmt(B/100,4)+'.'}" } ]
    },
    {
      id: "sat", title: "Fractions inside equations",
      short: "Multiply every term by the common denominator to clear the fractions in one move.",
      body: `<p>On the SAT, fractions usually show up inside equations rather than on their own. The fastest move is to clear them: multiply <b>every term on both sides</b> by a common denominator.</p>
<div class="ch-worked"><p><b>Example.</b> Solve ${M("x/3 + x/4 = 14")}.</p>
<p>The common denominator is 12. Multiply every term by 12: ${M("4x + 3x = 168")}, so ${M("7x = 168")} and ${M("x = 24")}.</p>
<p>Check: ${M("24/3 + 24/4 = 8 + 6 = 14")}. ✓</p></div>
<p>The slip to avoid is multiplying only the fraction terms. In ${M("x/2 + 5 = 9")}, multiplying by 2 gives ${M("x + 10 = 18")}, not ${M("x + 5 = 18")}.</p>
<p><b>Percent equations</b> work the same way. \"18 is 15% of what number?\" becomes ${M("0.15n = 18")}, so ${M("n = 120")}. Set it up as \"part = percent × whole\" and the unknown can sit in any of the three spots.</p>
<p><b>Percent change</b> is ${M("(new − old) / old")}. From 40 to 50 is ${M("10/40 = 25%")} up; from 50 to 40 is ${M("10/50 = 20%")} down. The starting value always goes on the bottom, which is why the two answers differ.</p>
<p><b>Three more traps.</b> (1) Up 40% and then down 40% does not get you back: ${M("1.4 × 0.6 = 0.84")}, a 16% drop overall. (2) A pass rate that climbs from 40% to 50% has risen 10 <i>percentage points</i>, but that is a 25% increase (${M("10 ÷ 40")}). (3) In \"what percent <i>of the cyclists</i> were children\", the whole is the number of cyclists, not everyone in the park: the group named right after \"of\" goes on the bottom.</p>
<p><b>Fractions from a chart.</b> A bar chart shows that factories A, B and C made 120, 300 and 180 units. \"What fraction of the combined output of A and C came from C?\" uses only A and C as the whole: ${M("180/(120 + 180) = 180/300 = 3/5")}. Dividing by all three factories' total (${M("180/600")}) is the trap.</p>`,
      labs: [ { type: "explore", title: "Two changes in a row",
        intro: "Apply one percent change, then another. Percent changes multiply; they don't add.",
        params: [ { k: "r1", label: "First change (%)", min: -50, max: 50, v: 40 }, { k: "r2", label: "Second change (%)", min: -50, max: 50, v: -40 } ],
        calc: "const m1=1+r1/100, m2=1+r2/100, m=m1*m2, net=(m-1)*100, end=100*m; return {m1,m2,m,net,end};",
        read: [ ["k0", "100 × ${fmt(m1,2)} × ${fmt(m2,2)}"], ["k1", "= ${fmt(end,2)}"], ["k2", "net change ${net>0?'+':''}${fmt(net,2)}%"] ],
        note: "Adding the two percents would predict ${r1+r2>0?'+':''}${fmt(r1+r2)}%, but the real change is ${net>0?'+':''}${fmt(net,2)}%. ${r1!==0&&r2!==0?'The second change is a percent of the new amount, not of the original 100.':'With one change at 0%, there is only one change to apply.'}" } ]
    },
    {
      id: "timing", title: "Timing and Desmos",
      short: "Benchmarks like 1/4 = 25% save time. Desmos turns any fraction into a decimal instantly.",
      body: `<p>Knowing the table above by heart saves real time. You'll see 1/4, 1/5, 1/8 and 1/3 constantly, and spotting \"0.125 is 1/8\" is faster than any calculation.</p>
<p>Desmos is helpful for checking: type ${M("17/12")} and it shows about 1.4167. It can also turn a decimal back into a fraction if you click the small fraction button next to the answer. Use it to check your work, not to replace the setup. Most percent mistakes happen in the setup, choosing which number goes on the bottom, and no calculator catches that.</p>
<p>Two successive changes multiply: up 10% then down 10% is ${M("1.1 × 0.9 = 0.99")}, a 1% loss overall, not \"back to where it started\".</p>`
    }
  ],
  check: [
    { lvl: "Easy", stem: `What is the value of ${M("3/5 − 1/4")}?`, choices: [`${M("7/20")}`, `${M("2/9")}`, `${M("2")}`, `${M("3/20")}`], answer: 0,
      why: ["12/20 − 5/20 = 7/20.", "This subtracts the tops and adds the bottoms.", "This subtracts the tops and the bottoms separately: 2/1.", "This multiplies instead of subtracting."] },
    { lvl: "Easy", stem: `Which fraction is equal to ${M("0.625")}?`, choices: [`${M("5/8")}`, `${M("31/50")}`, `${M("5/6")}`, `${M("625/100")}`], answer: 0,
      why: ["0.625 = 625/1000, and dividing top and bottom by 125 gives 5/8.", "31/50 = 62/100 = 0.62. This drops the last digit.", "5/6 = 0.833…, not 0.625.", "625/100 = 6.25. Three decimal places means thousandths."] },
    { lvl: "Medium", stem: "What is 45% of 260?", num: 117,
      exp: "0.45 × 260 = 117. Or: 50% of 260 is 130 and 5% is 13, so 45% is 130 − 13 = 117." },
    { lvl: "Medium", stem: "A backpack that costs $80 is on sale for 25% off. What is the sale price, in dollars?", choices: ["60", "55", "20", "100"], answer: 0,
      why: ["80 × 0.75 = 60.", "This takes $25 off instead of 25%.", "$20 is the discount, not the sale price.", "This adds 25% instead of taking it off."] },
    { lvl: "Medium", stem: `Which of the following is the greatest?`, choices: [`${M("4/7")}`, `${M("5/9")}`, `${M("0.55")}`, `${M("54%")}`], answer: 0,
      why: ["4/7 ≈ 0.571, the largest of the four.", "5/9 ≈ 0.556, a little less than 4/7.", "0.55 is less than both fractions.", "54% = 0.54, the smallest."] },
    { lvl: "Medium", stem: `If ${M("x/5 + x/2 = 21")}, what is the value of ${M("x")}?`, num: 30,
      exp: "Multiply every term by 10: 2x + 5x = 210, so 7x = 210 and x = 30. Check: 30/5 + 30/2 = 6 + 15 = 21." },
    { lvl: "Medium", stem: `What is the value of ${M("1 3/4 × 2 2/3")}?`, choices: [`${M("14/3")}`, `${M("5/2")}`, `${M("21/32")}`, "2"], answer: 0,
      why: ["Convert first: 7/4 × 8/3 = 56/12 = 14/3.", "That is 1 × 2 plus 3/4 × 2/3 = 2 + 1/2, which skips the cross terms. Mixed numbers can't be multiplied piece by piece.", "That divides 7/4 by 8/3 instead of multiplying: 7/4 × 3/8.", "That multiplies only the whole numbers."] },
    { lvl: "Medium", stem: "In a club, 20 students chose soccer, 12 chose tennis and 28 chose swimming. Each student chose one sport. What fraction of the students who chose soccer or tennis chose tennis?", choices: [`${M("3/8")}`, `${M("1/5")}`, `${M("3/5")}`, `${M("5/8")}`], answer: 0,
      why: ["The whole is only the soccer and tennis students: 12 / (20 + 12) = 12/32 = 3/8.", "This divides by all 60 students: 12/60.", "This compares tennis to soccer alone: 12/20.", "This is the fraction that chose soccer: 20/32."] },
    { lvl: "Hard", stem: "After a price increase of 20%, a ticket costs $54. What was the price before the increase, in dollars?", num: 45,
      exp: "original × 1.2 = 54, so the original is 54 ÷ 1.2 = 45. (Taking 20% off $54 gives $43.20, which is the classic slip.)" },
    { lvl: "Hard", stem: "A town's population fell from 2,500 to 2,150. By what percent did the population decrease?", choices: ["14%", "16.3%", "35%", "86%"], answer: 0,
      why: ["The drop is 350, and 350 ÷ 2,500 = 0.14, or 14%.", "This divides 350 by the new value, 2,150. The original value goes on the bottom.", "This treats the 350 drop as a percent of 1,000.", "2,150 is 86% of 2,500. That is what is left, not the decrease."] },
    { lvl: "Hard", stem: "The percent of a town's households with solar panels rose from 15% to 24%. By what percent did the share of households with solar panels increase?", num: 60, exp: "The rise is 24 − 15 = 9 percentage points. As a percent of the starting share: 9 ÷ 15 = 0.60 = 60%. (Answering 9 confuses percentage points with percent change.)" }
  ],
  takeaway: "Use a common denominator to add, flip and multiply to divide, and turn every percent into a decimal multiplier. To undo a percent change, divide by the multiplier."
};
