// Chapter: Ratios and proportions (Math, Unit 3: Problem-Solving and Data Analysis, chapter 1). Drawn by assets/chapter.js.
// All wording and examples are original to this site.
const M = (s) => `<span class="ls-math">${s}</span>`;

module.exports = {
  h1: "Ratios and proportions",
  unit: "Math · Unit 3: Problem-Solving and Data Analysis · Chapter 1",
  minutes: 22,
  lesson: "ratios-rates-and-units",
  next: ["rates-and-unit-conversions", "Rates and unit conversions"],
  intro: "Ratios compare amounts, and proportions say two ratios are equal. Together they solve recipe, map, mixture and \"how many of each\" questions in a line or two. This chapter starts with what a ratio really means, then builds up to the harder versions: ratios that change, ratios that share a term, and mixtures.",
  inShort: [
    "A ratio a : b compares parts. The whole is a + b parts.",
    "Part : part (3 : 5) is not the same as part : whole (3/8). Decide which one the question uses.",
    "In a proportion a/b = c/d, cross-multiply: ad = bc. Keep the same units in the same positions.",
    "When a ratio changes, write the amounts as 3k and 5k and build an equation.",
    "To link two ratios that share a quantity, scale them so the shared quantity matches."
  ],
  keys: [
    { big: "a : b", t: "Parts", d: "a + b parts make the whole." },
    { big: "a/b = c/d", t: "Proportion", d: "Cross-multiply to solve: ad = bc." },
    { big: "Match the middle", t: "Linked ratios", d: "Make the shared term equal, then compare the ends." }
  ],
  sections: [
    {
      id: "why", title: "What a ratio tells you",
      short: "A ratio is a recipe for sizes, not a count. 3 : 5 could be 3 and 5, or 30 and 50.",
      body: `<p>A ratio compares two amounts by how many times bigger one is than the other. Saying the ratio of sand to cement is ${M("3 : 1")} means \"for every 1 bucket of cement, use 3 buckets of sand\". It doesn't say how many buckets you have. You might have 3 and 1, or 12 and 4, or 1.5 and 0.5.</p>
<p>That is the most important idea in this chapter: a ratio describes <b>shape</b>, not <b>size</b>. Multiplying or dividing both numbers by the same amount gives an equivalent ratio, just as with fractions. ${M("12 : 8")}, ${M("6 : 4")} and ${M("3 : 2")} are the same ratio, and ${M("3 : 2")} is its simplest form.</p>
<p>A ratio can be written as ${M("3 : 2")}, as \"3 to 2\", or as the fraction ${M("3/2")}. All three mean the same thing. To get real amounts, you need one more fact: a total, or the size of one of the parts.</p>
<p><b>Part to part, or part to whole?</b> A fruit bowl has 6 apples, 9 pears and 3 plums. Apples to pears is 6 : 9 = 2 : 3. Apples to <i>all the fruit</i> is 6 : 18 = 1 : 3. Same apples, two different ratios. Before you write anything, decide which one the question wants. Mixing them up is the most common ratio mistake on the test.</p>`,
      labs: [ { type: "explore", title: "Part to part vs part to whole",
        intro: "Set the two groups. Doubling both changes the counts but not the ratios or the bar.",
        params: [ { k: "a", label: "Group A", min: 1, max: 20, v: 4 }, { k: "b", label: "Group B", min: 1, max: 20, v: 6 } ],
        presets: [ ["4 and 6", { a: 4, b: 6 }], ["Double: 8 and 12", { a: 8, b: 12 }], ["14 and 13", { a: 14, b: 13 }], ["5 and 15", { a: 5, b: 15 }] ],
        calc: "const g=gcd(a,b), t=a+b, g2=gcd(a,t); return {g,t,g2,wa:260*a/t};",
        read: [ ["k1", "A : B = ${a/g} : ${b/g}"], ["k2", "A : total = ${a/g2} : ${t/g2}"], ["k0", "A is ${fmt(100*a/t,1)}% of the total"] ],
        note: "Raw counts ${a} and ${b}, total ${t}. Part to part compares A with B; part to whole compares A with all ${t}.",
        svg: { w: 320, h: 90, alt: "Bar split into group A and group B", t: "${R(30,20,wa,36,'ch-fillA')}${R(30+wa,20,260-wa,36,'ch-fillB')}${T(30+wa/2,43,'A: '+a,'k0','middle')}${T(30+wa+(260-wa)/2,43,'B: '+b,'k0','middle')}${T(160,78,'total = '+t,'k2','middle')}" } } ]
    },
    {
      id: "ratios", title: "Ratios and parts of a whole",
      short: "Add the ratio numbers to get the total parts, then find the size of one part.",
      body: `<p>If the ratio of boys to girls in a class of 32 is 3 : 5, there are 3 + 5 = 8 parts, so each part is 32 ÷ 8 = 4 students: 12 boys and 20 girls.</p>
<p>A ratio can also be written as a fraction of the whole: boys are ${M("3/8")} of the class. Don't confuse ${M("3/5")} (boys to girls) with ${M("3/8")} (boys to everyone).</p>
<p>The same method works with three parts. Money shared in the ratio ${M("2 : 3 : 7")} has 12 parts, so if the total is $360, one part is $30 and the shares are $60, $90 and $210.</p>
<p><b>The multiplier k.</b> "The ratio of red to blue is 3 : 5" does not mean 3 red and 5 blue. Write <b>red = 3k</b>, <b>blue = 5k</b>, so the <b>total = 8k</b> and the <b>difference = 2k</b>. The question always gives one real number (a total, one part, or a difference). Match it to the right k-expression, solve for k, and multiply back.</p>
<p><b>A free check.</b> If the items are whole things, the total must be a multiple of 3 + 5 = 8. A choice like 50 can be crossed out at a glance.</p>`,
      lab: { type: "steps", title: "Ratio walkthrough",
        intro: "Step through each one.",
        sets: [
          { name: "Parts", steps: [
            ["Boys : girls = 3 : 5, 32 students", "Total parts: 3 + 5 = 8."],
            ["32 ÷ 8 = 4 per part", "One part is 4 students."],
            ["12 boys, 20 girls", "3 × 4 and 5 × 4. Check: 12 + 20 = 32 ✓"]] }
        ] },
      labs: [ { type: "explore", title: "Blocks of k",
        intro: "Each block holds k items. Grow k and the counts grow, but the number of blocks, and so the ratio, never changes.",
        params: [ { k: "k", label: "Items per block k", min: 1, max: 12, v: 4 } ],
        presets: [ ["3 : 4", { p: 3, q: 4 }], ["2 : 5", { p: 2, q: 5 }], ["5 : 6", { p: 5, q: 6 }], ["7 : 2", { p: 7, q: 2 }] ], init: { p: 3, q: 4 },
        calc: "let s=''; for(let i=0;i<p;i++) s+=R(30+i*36,20,32,32,'ch-fillA')+T(46+i*36,41,k,'k0','middle'); for(let i=0;i<q;i++) s+=R(30+i*36,70,32,32,'ch-fillB')+T(46+i*36,91,k,'k0','middle'); return {blocks:s};",
        read: [ ["k1", "A = ${p}k = ${p*k}"], ["k2", "B = ${q}k = ${q*k}"], ["k0", "total = ${p+q}k = ${(p+q)*k}"] ],
        note: "Difference |A − B| = ${Math.abs(p-q)}k = ${Math.abs(p-q)*k}. Any total must be a multiple of ${p+q}.",
        svg: { w: 320, h: 120, alt: "Rows of blocks for each group", t: "${blocks}" } } ],
      worked: { title: "Worked example: a difference clue",
        stem: "In a choir, the ratio of altos to sopranos is 3 : 7. There are 20 more sopranos than altos. How many singers are in the choir?",
        steps: [
          ["Attach k.", "Altos = 3k, sopranos = 7k."],
          ["Match the clue.", "The difference is 7k − 3k = 4k = 20, so k = 5."],
          ["Answer what's asked.", "Total = 10k = 50 singers (15 altos, 35 sopranos)."],
          ["Check.", "35 − 15 = 20 ✓ and 15 : 35 = 3 : 7 ✓."]] }
    },
    {
      id: "proportions", title: "Setting up proportions",
      short: "Write the same kind of quantity on top in both fractions, and the same kind on the bottom.",
      body: `<p>A proportion is an equation that says two ratios are equal. It's the tool for scaling: \"if this much makes that, how much makes this other amount?\"</p>
<p>If 3 liters of blue paint mix with 2 liters of yellow, then for 4.5 liters of blue: ${M("3/2 = 4.5/y")}, so ${M("3y = 9")} and y = 3 liters of yellow. Before cross-multiplying, check that the units line up: blue over yellow on both sides.</p>
<p><b>Three ways to solve.</b> Cross-multiplying always works. A <b>scale factor</b> is often faster: in ${M("4/7 = x/63")}, 63 is 7 × 9, so x is 4 × 9. A <b>unit rate</b> is best for real-world amounts: if 6 notebooks cost $15, one costs $2.50, so 14 cost $35.</p>
<p>When two quantities are always in the same ratio, they are <b>proportional</b>: ${M("y = kx")} for a constant ${M("k")}. Doubling one doubles the other, and the graph is a straight line through the origin.</p>
<p><b>Cross-products test a proportion.</b> 2/3 = 8/12 because 2 × 12 = 3 × 8 = 24. But 3/4 and 4/8 are not equal: 24 ≠ 16.</p>
<p><b>Two habits.</b> Keep the units in the same places on both sides (miles over hours = miles over hours), and put the unknown on top where you can, so one multiplication finishes it.</p>
<p><b>Chaining units.</b> For a two-step conversion, multiply by fractions that are each worth 1, arranged so the unwanted units cancel: 2 gallons × (3.785 liters / 1 gallon) × (1,000 mL / 1 liter) = 7,570 mL.</p>
<div class="ch-wrap"><table class="ch-data"><thead><tr><th scope="col">Kind</th><th scope="col">Facts worth knowing</th></tr></thead><tbody>
<tr><th scope="row">Metric length</th><td>1 m = 100 cm = 1,000 mm; 1 km = 1,000 m</td></tr>
<tr><th scope="row">US length</th><td>1 ft = 12 in; 1 yd = 3 ft; 1 mile = 5,280 ft</td></tr>
<tr><th scope="row">Volume</th><td>1 L = 1,000 mL; 1 gallon ≈ 3.785 L</td></tr>
<tr><th scope="row">Time</th><td>1 hour = 60 minutes = 3,600 seconds</td></tr>
</tbody></table></div>`,
      trap: { title: "Trap: mixing part and whole", html: `<p>If juice and water are mixed 2 : 3, juice is ${M("2/5")} of the drink, not ${M("2/3")}. Use part : part or part : whole consistently.</p>` },
      lab: { type: "steps", title: "Proportion walkthrough",
        intro: "Step through each one.",
        sets: [
          { name: "Proportion", steps: [
            ["4/7 = x/63", "Cross-multiply."],
            ["7x = 252", "4 × 63 = 252."],
            ["x = 36", "Or notice 63 = 7 × 9, so x = 4 × 9."]] },
          { name: "Map scale", steps: [
            ["1 cm on a map = 2.5 km. Two towns are 7.2 cm apart.", "Set up map / real with the same units in the same places."],
            ["1/2.5 = 7.2/d", "cm over km on both sides."],
            ["d = 18 km", "7.2 × 2.5 = 18."]] }
        ] },
      labs: [ { type: "explore", title: "Line up the units",
        intro: "Pick a situation, then try both setups. A flipped fraction gives a nonsense answer.",
        presets: [ ["Drive: 120 km in 2 h → 5 h", { s: 0 }], ["Notebooks: 3 for $4.50 → 8", { s: 1 }], ["Rain: 2.4 cm in 6 h → 15 h", { s: 2 }], ["Feet: 1 ft = 12 in → 7.5 ft", { s: 3 }] ], init: { s: 0 },
        toggles: [ { k: "fl", label: "Flip the second fraction (trap)", v: false } ],
        calc: "const S=[[120,'km',2,'h',5],[4.5,'dollars',3,'notebooks',8],[2.4,'cm',6,'h',15],[12,'in',1,'ft',7.5]][s]; const [top,tu,bot,bu,giv]=S; const good=top*giv/bot, bad=top/(bot*giv); return {top,tu,bot,bu,giv,good,bad,x:fl?bad:good};",
        read: [ ["k1", "${fmt(top)} ${tu} / ${fmt(bot)} ${bu}"], ["${fl?'k3':'k2'}", "${fl?fmt(giv)+' '+bu+' / x':'x / '+fmt(giv)+' '+bu}"], ["k0", "x = ${fmt(x,4)}"] ],
        note: "${fl?'<span class=ch-no>The right side has '+bu+' on top and the left has '+tu+' on top. Cross-multiplying gives x = '+fmt(bad,4)+', which makes no sense.</span>':'Units match: '+tu+' over '+bu+' on both sides. Multiply both sides by '+fmt(giv)+': x = '+fmt(top)+' × '+fmt(giv)+' ÷ '+fmt(bot)+' = <b>'+fmt(good)+' '+tu+'</b>.'}" } ]
    },
    {
      id: "changing", title: "Ratios that change",
      short: "Call the amounts ak and bk, apply the change, and set the new ratio equal to the new fraction.",
      body: `<p>Some questions give a ratio, then add or remove something and give a new ratio. Since the original amounts are unknown multiples of the ratio, write them as ${M("2k")} and ${M("3k")}.</p>
<p>Example: a club has members and guests in the ratio 2 : 3. After 5 more members and 5 more guests arrive, the ratio is 3 : 4. So ${M("(2k + 5)/(3k + 5) = 3/4")}. Cross-multiply: ${M("8k + 20 = 9k + 15")}, so ${M("k = 5")}. There were 10 members and 15 guests at first, and 15 and 20 after (15 : 20 = 3 : 4 ✓).</p>
<p>Notice that adding the same number to both parts changes the ratio. Ratios stay the same only when both parts are <i>multiplied</i> by the same number.</p>
<p class="ch-warn"><b>Never add straight onto the ratio numbers.</b> Adding 6 to the first group of a 2 : 3 ratio does not make 8 : 3. If there were really 20 and 30, adding 6 gives 26 : 30 = 13 : 15. Always attach k first.</p>
<p><b>Read the time frame.</b> After solving for k, check whether the question wants the count <i>before</i> the change (2k) or <i>after</i> it (2k + 6). Both are usually among the choices.</p>`,
      labs: [ { type: "explore", title: "Ratio shift: trap vs reality",
        intro: "The starting ratio is 3 : 4, with a hidden multiplier k. Add or remove items from each group and compare the naive answer with the real one.",
        params: [ { k: "k", label: "Hidden k", min: 1, max: 12, v: 5 }, { k: "da", label: "Change to group A", min: -10, max: 10, v: 5 }, { k: "db", label: "Change to group B", min: -10, max: 10, v: 0 } ],
        presets: [ ["A + 5", { k: 5, da: 5, db: 0 }], ["Both + 4", { k: 8, da: 4, db: 4 }], ["A − 3, B + 3", { k: 6, da: -3, db: 3 }] ],
        calc: "const A0=3*k,B0=4*k,A1=A0+da,B1=B0+db; const g=gcd(A1,B1)||1; const n1=3+da,n2=4+db; return {A0,B0,A1,B1,g,n1,n2};",
        read: [ ["k3", "naive: ${n1} : ${n2}"], ["k1", "real: ${A1} : ${B1} = ${A1/g} : ${B1/g}"] ],
        note: "${A1<0||B1<0?'<span class=ch-no>A group cannot go below zero.</span>':'The groups started at 3k = '+A0+' and 4k = '+B0+' and ended at '+A1+' and '+B1+'. A question would give you the new ratio '+(A1/g)+' : '+(B1/g)+' and you would solve (3k '+sg(da)+') / (4k '+sg(db)+') = '+(A1/g)+'/'+(B1/g)+' to get back k = '+k+'.'}" } ]
    },
    {
      id: "linked", title: "Linked ratios and mixtures",
      short: "When two ratios share a quantity, scale them to the same value for it.",
      body: `<p>If ${M("a : b = 2 : 5")} and ${M("b : c = 3 : 4")}, make b the same in both: multiply the first by 3 and the second by 5. Then ${M("a : b : c = 6 : 15 : 20")}, so ${M("a : c = 6 : 20 = 3 : 10")}.</p>
<p><b>Mixtures</b> are ratios in disguise. The key is to track the ingredient that <b>doesn't change</b>. Add water to a salt solution and the salt stays the same while the total grows. Add pure juice to a drink and the water stays the same.</p>
<p><b>Why you can't just glue them.</b> In a : b = 2 : 5 the b-group is 5 units; in b : c = 3 : 4 it is 3 units. Those are different unit sizes. Scale both so b becomes the least common multiple (15), and every part is measured in the same units.</p>
<p><b>With a total.</b> Laptops : tablets = 2 : 3 and tablets : monitors = 4 : 5, 70 devices in all. Make tablets 12: 8 : 12 : 15. That's 35k = 70, so k = 2 and there are 16 laptops.</p>`,
      worked: { title: "Worked example: strengthen a mixture",
        stem: "A 10-liter drink is 30% juice. How many liters of pure juice must be added to make the drink 50% juice?",
        steps: [
          ["Juice now.", "30% of 10 = 3 liters."],
          ["Add x liters of juice.", `Juice becomes 3 + x and the total 10 + x: ${M("(3 + x) / (10 + x) = 0.5")}.`],
          ["Solve.", `${M("3 + x = 5 + 0.5x")}, so ${M("0.5x = 2")} and x = 4.`],
          ["Check.", "7 liters of juice in 14 liters is 50% ✓. Shortcut: the water, 7 liters, never changes, and at the end it must be half the drink, so the total is 14."]] },
      labs: [ { type: "explore", title: "Bridge the shared term",
        intro: "Two ratios share the middle term B. Turn on the bridge to scale both so B matches.",
        presets: [ ["3 : 2 and 5 : 4", { a: 3, b1: 2, b2: 5, c: 4 }], ["4 : 5 and 3 : 7", { a: 4, b1: 5, b2: 3, c: 7 }], ["1 : 4 and 6 : 5", { a: 1, b1: 4, b2: 6, c: 5 }], ["5 : 6 and 4 : 3", { a: 5, b1: 6, b2: 4, c: 3 }] ], init: { a: 3, b1: 2, b2: 5, c: 4 },
        toggles: [ { k: "br", label: "Bridge B (scale to the LCM)", v: false } ],
        calc: "const L=b1*b2/gcd(b1,b2), m1=L/b1, m2=L/b2; const A=a*m1, C=c*m2; const g3=gcd(gcd(A,L),C), g2=gcd(A,C); return {L,m1,m2,A,C,g3,g2};",
        read: [ ["k1", "${br?'A : B = '+A+' : '+L+' (×'+m1+')':'A : B = '+a+' : '+b1}"], ["k2", "${br?'B : C = '+L+' : '+C+' (×'+m2+')':'B : C = '+b2+' : '+c}"], ["k0", "${br?'A : B : C = '+A/g3+' : '+L/g3+' : '+C/g3:'B is '+b1+' units in one, '+b2+' in the other'}"] ],
        note: "${br?'Now B is '+L+' in both. A : C = '+A/g2+' : '+C/g2+'. Notice A was multiplied by '+m1+' along with its B, and C by '+m2+'.':'Gluing them as '+a+' : '+b1+' : '+c+' would be wrong, because the two Bs use different unit sizes.'}" } ]
    },
    {
      id: "scale", title: "Maps, models and similar shapes",
      short: "A scale is a ratio of lengths. Areas use the scale squared and volumes the scale cubed.",
      body: `<p>A map key like 1 cm : 25 km is a ratio, so map questions are proportions: 3.2 cm on the map is 3.2 × 25 = 80 km.</p>
<p>Similar shapes work the same way: each length of the bigger shape is k times the matching length of the smaller one. The catch comes with area and volume. If every length is multiplied by k:</p>
<ul><li>lengths, perimeters, heights: × k</li><li>areas: × k²</li><li>volumes: × k³</li></ul>
<p>So if two similar triangles have sides in the ratio 1 : 3, their areas are in the ratio 1 : 9. The geometry chapter on area and volume has labs for this.</p>`,
      lab: { type: "choices", title: "Which power of k?", intro: "Tap each answer to see why it works or fails.",
        sets: [
          { name: "Area", stem: `<p>Triangle DEF is similar to triangle ABC, and each side of DEF is 4 times as long as the matching side of ABC. The area of ABC is 11 square inches. What is the area of DEF?</p>`,
            choices: [["176 square inches", true, "Area scales by k² = 16: 11 × 16 = 176."], ["44 square inches", false, "That scales area by k = 4. Areas need k²."], ["704 square inches", false, "That's k³ = 64, the rule for volume."], ["15 square inches", false, "Adding 4 never scales anything."]] },
          { name: "Map", stem: `<p>On a map, 2 centimeters represent 15 kilometers. Two lakes are 9 centimeters apart on the map. How far apart are they in real life?</p>`,
            choices: [["67.5 kilometers", true, "15/2 = 7.5 km per cm, and 9 × 7.5 = 67.5."], ["135 kilometers", false, "That uses 15 km per centimeter, ignoring the 2."], ["1.2 kilometers", false, "That divides the wrong way: 2 × 9 ÷ 15 = 1.2. The real distance must be bigger than the map distance."], ["22 kilometers", false, "That adds instead of scaling."]] }
        ] }
    },
    {
      id: "sat", title: "How the SAT makes it harder",
      short: "Part versus whole, units that don't match, and ratios of ratios.",
      body: `<ul><li><b>Part : part versus part : whole.</b> \"The ratio of red to blue is 2 : 7\" versus \"2 out of every 7 are red\". The second means red : blue = 2 : 5 (if every item is red or blue).</li>
<li><b>Mismatched units.</b> A recipe in cups and a question in tablespoons, or a scale in centimeters and a distance in meters. Convert so each position in the proportion has one unit.</li>
<li><b>The answer is a different part.</b> You find one part, but the question asks for the total, or the difference between two parts.</li>
<li><b>Ratio in a table.</b> Two-way tables hide ratios: \"what is the ratio of students who chose art to students who chose music among seniors only?\" Read only the row asked about.</li>
<li><b>Changing totals.</b> Items added or removed after the first ratio. Use the ${M("k")} method above.</li></ul>
<p><b>Four traps in one list.</b></p>
<ol><li><b>Part vs whole.</b> Is the second number the other group, or everything?</li>
<li><b>Adding to ratio numbers.</b> Attach k before you add or subtract.</li>
<li><b>Flipped units.</b> Label each fraction; mismatched units jump out.</li>
<li><b>Area with k.</b> Lengths use k, areas k², volumes k³.</li></ol>`
    },
    {
      id: "timing", title: "Timing and checks",
      short: "Write the units next to every number. Check the answer against the original ratio.",
      body: `<p>Most ratio questions take under a minute. The mistakes come from setup, not arithmetic, so label every number with its unit or category before you write a proportion.</p>
<p>Always check: put your answer back into the ratio and see that it simplifies correctly, and make sure the parts add to the total if one was given. Desmos helps with messy proportions: type ${M("3/2 = 4.5/y")} and it solves for ${M("y")} straight away.</p>`
    }
  ],
  check: [
    { lvl: "Easy", stem: "At a shelter, the ratio of cats to dogs is 2 : 3. There are 45 cats and dogs in all. How many cats are there?", num: 18,
      exp: "5 parts make 45, so one part is 9. Cats: 2 × 9 = 18." },
    { lvl: "Easy", stem: `If ${M("5/8 = x/40")}, what is the value of ${M("x")}?`, choices: ["25", "64", "37", "8"], answer: 0,
      why: ["40 is 8 × 5, so x = 5 × 5 = 25.", "This cross-multiplies the wrong pair: 8 × 40 ÷ 5.", "This adds 32 to the top because 40 − 8 = 32.", "8 is the denominator of the first fraction; the scale factor is 5."] },
    { lvl: "Medium", stem: "A paint color mixes blue and yellow in the ratio 5 : 2. How many liters of yellow are needed with 7.5 liters of blue?", num: 3,
      exp: "5/2 = 7.5/y, so 5y = 15 and y = 3." },
    { lvl: "Medium", stem: "On a map, 1 inch represents 12 miles. Two towns are 54 miles apart. How far apart are they on the map, in inches?", choices: ["4.5", "648", "42", "66"], answer: 0,
      why: ["54 ÷ 12 = 4.5 inches.", "This multiplies instead of dividing.", "This subtracts 12.", "This adds 12."] },
    { lvl: "Medium", stem: `If ${M("a : b = 3 : 4")} and ${M("b : c = 6 : 5")}, what is ${M("a : c")}?`, choices: ["9 : 10", "3 : 5", "3 : 4", "5 : 8"], answer: 0,
      why: ["Make b equal 12 in both: a : b : c = 9 : 12 : 10, so a : c = 9 : 10.", "This uses 3 : 5 without matching b.", "This repeats a : b.", "This multiplies across in the wrong way: 3 × 5 and 4 × 6 give 15 : 24, which is 5 : 8."] },
    { lvl: "Hard", stem: "A 12-liter solution is 25% salt. How many liters of water must be added to make it 20% salt?", num: 3,
      exp: "Salt: 0.25 × 12 = 3 liters, which doesn't change. 3 / (12 + w) = 0.20 gives 12 + w = 15, so w = 3." },
    { lvl: "Medium", stem: "A bakery uses 4 cups of flour for every 30 rolls it makes. How many cups of flour does it need to make 75 rolls?", num: 10,
      exp: "The rolls go from 30 to 75, a factor of 2.5, so the flour is 4 × 2.5 = 10 cups. Or: 4/30 = f/75 gives 30f = 300 and f = 10." },
    { lvl: "Hard", stem: "A bag holds red and green tokens in the ratio 3 : 5. After 8 red tokens are added, the bag holds equal numbers of red and green tokens. How many green tokens are in the bag?", num: 20,
      exp: "Write the amounts as 3k and 5k. Then 3k + 8 = 5k, so k = 4. Green tokens: 5 × 4 = 20 (and red goes from 12 to 20)." },
    { lvl: "Hard", stem: "A shelf holds fiction and nonfiction books in the ratio 5 : 3. After 6 fiction books are removed and 6 nonfiction books are added, the shelf holds equal numbers of each. How many fiction books are on the shelf after the change?", num: 24,
      exp: "Fiction = 5k, nonfiction = 3k. After the change, 5k − 6 = 3k + 6, so k = 6. Fiction started at 30 and is now 30 − 6 = 24. (30 is the count before the change.)" },
    { lvl: "Medium", stem: "A jar holds red, blue and green beads. The ratio of red to blue is 3 : 2, and the ratio of blue to green is 3 : 4. There are 92 beads in all. How many blue beads are there?", choices: ["36", "24", "32", "23"], answer: 1,
      why: ["That's the red count.", "Make blue 6 in both: red : blue : green = 9 : 6 : 8, so 23k = 92, k = 4 and blue = 24.", "That's the green count.", "That's 9 + 6 + 8, the number of parts, not a bead count."] }
  ],
  takeaway: "A ratio describes shape, not size: turn it into parts of a whole, line up units before cross-multiplying, and use 3k and 5k when amounts change. Scale linked ratios to share a value, and in mixtures track the amount that stays fixed."
};
