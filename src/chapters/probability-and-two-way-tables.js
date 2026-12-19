// Chapter: Probability and two-way tables (Math, Unit 3: Problem-Solving and Data Analysis, chapter 6). Drawn by assets/chapter.js.
// All wording and examples are original to this site.
const M = (s) => `<span class="ls-math">${s}</span>`;

const TABLE = `<div class="ch-wrap"><table class="ch-data"><thead><tr><th scope="col"></th><th scope="col">Dog</th><th scope="col">Cat</th><th scope="col">No pet</th><th scope="col">Total</th></tr></thead>
<tbody><tr><th scope="row">House</th><td>48</td><td>30</td><td>42</td><td>120</td></tr>
<tr><th scope="row">Apartment</th><td>14</td><td>26</td><td>40</td><td>80</td></tr>
<tr class="ch-total"><th scope="row">Total</th><td>62</td><td>56</td><td>82</td><td>200</td></tr></tbody></table></div>`;

module.exports = {
  h1: "Probability and two-way tables",
  unit: "Math · Unit 3: Problem-Solving and Data Analysis · Chapter 6",
  minutes: 22,
  lesson: "probability",
  next: ["sampling-and-study-design", "Sampling, margin of error and study design"],
  intro: "SAT probability is almost always counting: the part you want over the total you are choosing from. The only hard part is picking the right total, and two-way tables are where that matters most. This chapter starts from what a probability means, then covers tables, \"and\" and \"or\", drawing without replacement, and turning a probability into an expected count.",
  inShort: [
    "Probability = favorable outcomes ÷ total outcomes, a number from 0 to 1.",
    "P(not A) = 1 − P(A).",
    "\"Given\" or \"of those who\" shrinks the total to one row or column.",
    "For independent events, multiply. Without replacement, the second fraction changes.",
    "For \"A or B\", add and subtract the overlap. Expected count = probability × number of trials."
  ],
  keys: [
    { big: "part / whole", t: "Probability", d: "Count what you want over what's possible." },
    { big: "given", t: "Pick the total", d: "Use only the row or column named." },
    { big: "×", t: "And (independent)", d: "Multiply the chances." }
  ],
  sections: [
    {
      id: "why", title: "What a probability means",
      short: "The fraction of the time something would happen if you repeated the chance process many times.",
      body: `<p>A probability is a number from 0 to 1 that says how likely something is. 0 means it can't happen, 1 means it's certain, and ${M("1/2")} means it happens half the time in the long run. Probabilities can be written as fractions, decimals or percents: ${M("1/4 = 0.25 = 25%")}.</p>
<p>When every outcome is equally likely, such as a fair die or a name drawn from a hat, the probability is a simple count: ${M("P(event) = (number of outcomes you want) / (total number of outcomes)")}. On the SAT, \"selected at random\" is the signal that every person or item is equally likely.</p>
<p>That makes SAT probability a counting problem with one decision: <b>what is the total</b>? Most wrong answers come from dividing by the wrong total, not from counting the top wrong.</p>`,
      labs: [ { type: "explore", title: "Count the outcomes",
        intro: "Each box is one equally likely outcome, and the event you want is shaded. The probability is shaded boxes ÷ all boxes.",
        presets: [ ["30 students: pick a junior", { s: 0 }], ["Two coins: at least one head", { s: 1 }], ["Two dice: sum of 8", { s: 2 }], ["Two dice: doubles", { s: 3 }] ], init: { s: 0 },
        calc: "let g='', fav=0, tot=0; if(s===0){ tot=30; for(let i=0;i<30;i++){ const on=i<12; if(on) fav++; const x=20+(i%10)*28, y=20+Math.floor(i/10)*40; g+=R(x,y,24,32,on?'ch-fillA':'ch-ghost')+T(x+12,y+21,on?'J':'S',on?'k1':'k2','middle'); } } else if(s===1){ tot=4; const O=[['H','H'],['H','T'],['T','H'],['T','T']]; O.forEach((o,i)=>{ const on=o.includes('H'); if(on) fav++; g+=R(30+i*70,40,60,60,on?'ch-fillA':'ch-ghost')+T(60+i*70,76,o.join(''),on?'k1':'k2','middle'); }); } else { tot=36; for(let a=1;a<=6;a++) for(let b=1;b<=6;b++){ const on=s===2?a+b===8:a===b; if(on) fav++; g+=R(60+(b-1)*34,4+(a-1)*22,32,20,on?'ch-fillA':'ch-ghost')+T(76+(b-1)*34,18+(a-1)*22,a+','+b,on?'k1':'k2','middle'); } } return {g,fav,tot};",
        read: [ ["k1", "P = ${fav}/${tot}${fr(fav/tot)!==fav+'/'+tot?' = '+fr(fav/tot):''}"], ["k0", "≈ ${fmt(fav/tot,3)} = ${fmt(100*fav/tot,1)}%"] ],
        note: "${s===0?'12 juniors and 18 seniors: 12 of the 30 equally likely names.':s===1?'Three of the four outcomes have a head. Faster: 1 − P(no heads) = 1 − 1/4.':s===2?'(2,6), (3,5), (4,4), (5,3), (6,2): five of 36. Order matters, so (3,5) and (5,3) are different outcomes.':'Six doubles out of 36 outcomes.'}",
        svg: { w: 320, h: 140, alt: "Grid of equally likely outcomes with the event shaded", t: "${g}" } } ]
    },
    {
      id: "basics", title: "\"Not\" and chances from data",
      short: "Use 1 minus when the unwanted outcomes are easier to count, and estimate chances from real counts.",
      body: `<p>A bag has 4 red, 5 blue and 3 green marbles, 12 in all. The chance of drawing blue is ${M("5/12")}. The chance of <b>not</b> blue is ${M("1 − 5/12 = 7/12")}, which is the same as counting the 7 red and green marbles. Using \"1 minus\" is often quicker when the thing you don't want is easier to count.</p>
<p>Probabilities can also come from data. If 18 of the 60 days last spring had rain, the <b>relative frequency</b> of rain was ${M("18/60 = 0.3")}, and that is a reasonable estimate of the chance of rain on a similar spring day.</p>
<p><b>Use the complement for "not", "other than" and "at least one".</b> P(not A) = 1 − P(A). The chance of at least one six in two rolls is 1 − (5/6)(5/6) = 11/36, much quicker than listing every case.</p>`,
      labs: [ { type: "explore", title: "An event and its complement",
        intro: "Slide P(A). Whatever is left over is P(not A); together they always make 100%.",
        params: [ { k: "p", label: "P(A)", min: 0, max: 100, v: 25, unit: "%" } ],
        presets: [ ["Late bus: 25%", { p: 25 }], ["Cracked screen: 8%", { p: 8 }], ["On-time train: 92%", { p: 92 }] ],
        read: [ ["k1", "P(A) = ${p}% = ${fmt(p/100)}"], ["k2", "P(not A) = ${100-p}% = ${fmt(1-p/100)}"], ["k0", "total = 100%"] ],
        note: "P(not A) = 1 − ${fmt(p/100)} = ${fmt(1-p/100)}. ${p===0?'P(A) = 0, so not-A is certain.':p===100?'P(A) = 1, so not-A is impossible.':p<15?'A small P(A) means not-A is nearly certain.':p>85?'A large P(A) leaves not-A unlikely.':''}",
        svg: { w: 320, h: 70, alt: "Bar split between an event and its complement", t: "${R(20,14,280*p/100,36,'ch-fillA')}${R(20+280*p/100,14,280*(1-p/100),36,'ch-fillB')}${p>=10?T(20+140*p/100,37,'A','k0','middle'):''}${p<=90?T(20+280*p/100+140*(1-p/100),37,'not A','k0','middle'):''}" } } ]
    },
    {
      id: "table", title: "Reading a two-way table",
      short: "Every question names a total. Find it before you divide.",
      body: `<p>A two-way table sorts the same people by two features at once. A survey asked 200 people where they live and what pet they have:</p>${TABLE}
<p>Each inner cell counts people with both features (48 people live in a house <i>and</i> have a dog). The totals on the right and bottom add each row and column. The phrase in the question tells you which total is the whole:</p>
<ul><li>\"A person chosen from all 200\": the grand total. P(cat) = ${M("56/200 = 7/25")}.</li>
<li>\"Given apartment\", \"of the apartment residents\", \"if the person lives in an apartment\": the apartment row. P(cat, given apartment) = ${M("26/80 = 13/40")}.</li>
<li>\"Given cat\", \"of the cat owners\": the cat column. P(apartment, given cat) = ${M("26/56 = 13/28")}.</li></ul>
<p><b>Inside cells and edges.</b> An inside cell counts people with one row feature <i>and</i> one column feature. The edge cells hold totals. The corner, 200 here, is your check: the row totals ${M("120 + 80")} and the column totals ${M("62 + 56 + 82")} each come to 200.</p>
<p><b>Missing cells.</b> SAT tables often leave blanks. Every row and every column is a little addition sum, so fill whatever has only one blank, then repeat.</p>`,
      trap: { title: "Trap: the wrong total", html: `<p>\"Of the people with a cat, what fraction live in an apartment?\" <span class="ch-no">Wrong:</span> ${M("26/80")} (that's the apartment row). <span class="ch-yes">Right:</span> ${M("26/56")}, because the group is people with a cat.</p>` },
      labs: [ { type: "views", title: "Fill the missing cells",
        intro: "Try each blank yourself, then reveal the deduction.",
        views: [
          { name: "Band and choir (50 students)", html: `<div class="ch-wrap"><table class="ch-data"><thead><tr><th scope="col"></th><th scope="col">Choir</th><th scope="col">No choir</th><th scope="col">Total</th></tr></thead><tbody><tr><th scope="row">Band</th><td>9</td><td>?</td><td>21</td></tr><tr><th scope="row">No band</th><td>?</td><td>?</td><td>?</td></tr><tr class="ch-total"><th scope="row">Total</th><td>17</td><td>?</td><td>50</td></tr></tbody></table></div><button class="btn ghost ch-small" type="button" data-reveal>Show the deduction</button><div class="ch-hide"><p>Band, no choir: 21 − 9 = <b>12</b>. No band, choir: 17 − 9 = <b>8</b>. No band total: 50 − 21 = <b>29</b>. No choir total: 50 − 17 = <b>33</b>. Neither: 29 − 8 = <b>21</b> (check: 12 + 21 = 33 ✓).</p></div>` },
          { name: "Getting to work (160 commuters)", html: `<div class="ch-wrap"><table class="ch-data"><thead><tr><th scope="col"></th><th scope="col">On time</th><th scope="col">Late</th><th scope="col">Total</th></tr></thead><tbody><tr><th scope="row">Car</th><td>?</td><td>14</td><td>70</td></tr><tr><th scope="row">Bus</th><td>?</td><td>?</td><td>55</td></tr><tr><th scope="row">Walk</th><td>?</td><td>5</td><td>?</td></tr><tr class="ch-total"><th scope="row">Total</th><td>?</td><td>30</td><td>160</td></tr></tbody></table></div><button class="btn ghost ch-small" type="button" data-reveal>Show the deduction</button><div class="ch-hide"><p>Car on time: 70 − 14 = <b>56</b>. Bus late: 30 − 14 − 5 = <b>11</b>, so bus on time = 55 − 11 = <b>44</b>. Walk total: 160 − 70 − 55 = <b>35</b>, so walk on time = 35 − 5 = <b>30</b>. On time total: 160 − 30 = <b>130</b> (check: 56 + 44 + 30 = 130 ✓).</p></div>` }
        ] } ]
    },
    {
      id: "combine", title: "And, or, and not",
      short: "Independent \"and\": multiply. \"Or\": add, then subtract what you counted twice.",
      body: `<p><b>And, for independent events.</b> Two events are independent when one doesn't change the chances of the other, like a coin flip and a die roll. Then you multiply. P(heads and a 6) = ${M("1/2 × 1/6 = 1/12")}.</p>
<p><b>Or.</b> Count everything in either group, but don't count the overlap twice. A card is drawn from cards numbered 1 to 12. P(even or greater than 9): evens are 6 cards, greater than 9 is 3 cards (10, 11, 12), and 10 and 12 are in both. So ${M("(6 + 3 − 2)/12 = 7/12")}. In a two-way table, \"house or dog\" is the house row plus the dog column minus the one cell they share.</p>
<p><b>A condition picks the group.</b> In P(A given B), you already know the person is in B. So look only at B: the top of the fraction is how many members of B are also in A, and the bottom is the size of B.</p>`,
      lab: { type: "steps", title: "Conditional probability walkthrough",
        intro: "Use the pet table above.",
        sets: [
          { name: "No pet, given house", steps: [
            ["The group is \"house\": 120 people.", "Find how many in that row have no pet."],
            ["42 of them have no pet.", "Divide by the row total."],
            ["42 / 120 = 7/20", "Not 42/200 and not 42/82."]] },
          { name: "House, given dog or cat", steps: [
            ["The group: people with a dog or a cat.", "62 + 56 = 118 people."],
            ["Of those, house: 48 + 30 = 78.", "Divide by the group size."],
            ["78 / 118 = 39/59", "Reduce if the choices are reduced."]] }
        ] },
      labs: [ { type: "explore", title: "Shade the group you pick from",
        intro: "80 students by grade and sleep. Pick a question: the shaded cells are the group you choose from (the denominator), and the bright cell is the count you want (the numerator).",
        presets: [ ["11th grade AND under 8 h", { q: 0 }], ["Given under 8 h: 11th?", { q: 1 }], ["Given 11th: under 8 h?", { q: 2 }], ["Given 10th: 8 h or more?", { q: 3 }] ], init: { q: 0 },
        calc: "const V=[[22,14,36],[18,26,44],[40,40,80]]; const rl=['8 h or more','Under 8 h','Total'], cl=['10th','11th','Total']; const NUM=[[1,1],[1,1],[1,1],[0,0]][q]; const inU=(r,c)=>q===0?true:q===1?r===1:q===2?c===1:c===0; const den=[80,44,40,40][q], nm=V[NUM[0]][NUM[1]]; let g=''; const cx=[0,110,175,240], cw=[110,65,65,70]; g+=T(142,28,'10th','k0','middle')+T(207,28,'11th','k0','middle')+T(275,28,'Total','k0','middle'); for(let r=0;r<3;r++){ const y=40+r*36; g+=T(104,y+23,rl[r],'k0','end'); for(let c=0;c<3;c++){ const x=cx[c+1]; const isN=r===NUM[0]&&c===NUM[1]; const u=inU(r,c)&&!(q===0&&(r===2||c===2)); g+=R(x+2,y+2,cw[c+1]-4,32,isN?'ch-fillA':u?'ch-fillB':'ch-ghost')+T(x+cw[c+1]/2,y+23,V[r][c],isN?'k1':u?'k0':'k2','middle'); } } return {g,den,nm,qs:['No condition: you pick from all 80 students.','Given under 8 h: you pick only from that row (44).','Given 11th: you pick only from that column (40).','Given 10th: you pick only from that column (40).'][q]};",
        read: [ ["k1", "numerator ${nm}"], ["k2", "denominator ${den}"], ["k0", "P = ${nm}/${den} = ${fr(nm/den)} ≈ ${fmt(nm/den,3)}"] ],
        note: "${qs} ${q===1?'Swap the condition (given 11th) and the same 26 sits over 40 instead.':q===2?'Compare: given under 8 h, the same 26 sits over 44.':''}",
        svg: { w: 320, h: 152, alt: "Two-way table with the universe and the favorable cell highlighted", t: "${g}" } } ]
    },
    {
      id: "replace", title: "Without replacement, and expected counts",
      short: "When an item isn't put back, both the count you want and the total drop by one.",
      body: `<p>Drawing two cards from a hand, choosing two students for a committee, taking two snacks from a box: none of these put the first one back, so the second draw has one fewer item. From a jar of 6 lemon and 4 cherry candies, P(two lemons in a row) = ${M("6/10 × 5/9 = 30/90 = 1/3")}. With replacement, it would be ${M("6/10 × 6/10 = 9/25")}.</p>
<p><b>Expected counts.</b> A probability also predicts how many times something will happen. If 30% of a town's voters support a plan, then in a random sample of 250 voters you'd expect about ${M("0.3 × 250 = 75")} supporters. The SAT uses this with survey tables: \"if the results represent all 5,000 residents, about how many…?\" Multiply the table fraction by 5,000.</p>`,
      worked: { title: "Worked example: from a table to a town",
        stem: "Using the pet table, suppose the 200 people surveyed represent a neighborhood of 3,000 people. About how many people in the neighborhood live in a house and have no pet?",
        steps: [
          ["Find the fraction in the survey.", "House and no pet: 42 of 200."],
          ["Scale up.", "42/200 × 3,000 = 0.21 × 3,000."],
          ["Answer.", "About 630 people. (Using 42/120 would answer a different question: the share of house residents only.)"]] }
    },
    {
      id: "sat", title: "How the SAT makes it harder",
      short: "Totals hidden in the wording, tables with missing cells, and percents instead of counts.",
      body: `<ul><li><b>Wording that picks the total.</b> \"Given\", \"of those who\", \"if a person is known to\", \"among the\" all shrink the total to one group.</li>
<li><b>Missing cells.</b> Some tables leave cells blank. Fill them first using the row and column totals.</li>
<li><b>Percents in the table.</b> If cells are percents of each row, you can't compare across rows without the row sizes.</li>
<li><b>Overlap in \"or\".</b> Always ask whether some items are in both groups.</li>
<li><b>Reversed conditions.</b> In the commuter table, P(late given bus) = ${M("11/55")} but P(bus given late) = ${M("11/30")}: same top, different group. Read which group comes after \"given\" or \"of those\".</li>
<li><b>The top of the fraction.</b> It must be a count inside the group you picked, never a row or column total. Words like \"not\" and \"at least\" usually mean subtracting inside that group.</li>
<li><b>Answer form.</b> Choices may be reduced fractions, decimals or percents. Convert your answer to match.</li></ul>`,
      worked: { title: "Worked example: blanks, then a condition",
        stem: "Use the band and choir table from the missing-cells lab (50 students). A student who is not in the band is chosen at random. What is the probability that this student sings in the choir?",
        steps: [
          ["Name the group.", "\"A student who is not in the band\": you pick from the No band row only."],
          ["Fill that row.", "No band total: 50 − 21 = 29. No band and choir: 17 − 9 = 8."],
          ["Divide inside the row.", "8/29 ≈ 0.28."],
          ["Check the traps.", "8/50 forgets to narrow to the No band row. 8/17 answers the reverse question: of the choir singers, what fraction are not in the band."]] },
      labs: [ { type: "choices", title: "Name the bottom number",
        intro: "A gym asked 150 members two things: do they take a spin class, and do they usually train in the morning or the evening? For each question, pick the number that belongs in the denominator.",
        sets: [
          { name: "Question 1", stem: `<p>What share of the evening members take a spin class?</p>`,
            choices: [["The number of evening members", true, "\"Of the evening members\" sets the group, so the evening total goes on the bottom."], ["The number of spin-class members", false, "That reverses it: it would answer what share of the spin members train in the evening."], ["All 150 members", false, "\"Share of the evening members\" limits you to one group, so the full 150 is too big."]] },
          { name: "Question 2", stem: `<p>One member is picked at random from everyone surveyed. What is the chance the member takes spin and trains in the evening?</p>`,
            choices: [["All 150 members", true, "You pick from everyone, and \"and\" asks for one inside cell over the whole survey."], ["The number of spin-class members", false, "Nothing limits the pick to spin members; the question picks from everyone."], ["The number of evening members", false, "Nothing limits the pick to evening members; the question picks from everyone."]] },
          { name: "Question 3", stem: `<p>A member who takes a spin class is picked at random. What is the chance this member trains in the evening?</p>`,
            choices: [["The number of spin-class members", true, "You already know the member takes spin, so you pick only from that group."], ["The number of evening members", false, "That reverses it: evening is the thing you are asked about, not the group you pick from."], ["All 150 members", false, "That would be the chance of spin and evening together, a different question."]] }
        ] } ]
    },
    {
      id: "timing", title: "Timing and checks",
      short: "Underline the group in the question, find its total, then count.",
      body: `<p>Probability questions should take 30 to 60 seconds. Before dividing, underline the phrase that names the group and circle its total in the table. Then find the count inside that group.</p>
<p>Check that your answer is between 0 and 1, and that a conditional probability uses a total smaller than the grand total. Desmos is only needed to reduce or convert fractions; type ${M("42/120")} to get 0.35.</p>`
    }
  ],
  check: [
    { lvl: "Easy", passage: TABLE, stem: "Using the pet table, what is the probability that a person chosen at random from all 200 has no pet?", choices: ["41/100", "7/20", "1/2", "59/100"], answer: 0,
      why: ["82 out of 200 = 41/100.", "That's no pet given house, 42/120.", "That's no pet given apartment, 40/80.", "That's 118/200, the people who do have a pet."] },
    { lvl: "Easy", stem: "A coin is flipped and a fair six-sided die is rolled. What is the probability of heads and a 6?", choices: ["1/12", "1/8", "2/3", "1/6"], answer: 0,
      why: ["Independent events: 1/2 × 1/6 = 1/12.", "That would add the denominators.", "That adds the chances instead of multiplying.", "That's only the die."] },
    { lvl: "Medium", passage: TABLE, stem: "Using the pet table, a person with no pet is chosen at random. What is the probability that this person lives in an apartment?", choices: ["20/41", "1/2", "1/5", "21/41"], answer: 0,
      why: ["40 of the 82 people with no pet: 40/82 = 20/41.", "That's 40/80, no pet given apartment.", "That's 40/200, which uses the grand total.", "That's 42/82, house given no pet."] },
    { lvl: "Medium", passage: TABLE, stem: "Using the pet table, a dog owner is chosen at random. What is the probability that this person lives in an apartment?", choices: ["7/31", "7/40", "7/100", "24/31"], answer: 0,
      why: ["14 of the 62 dog owners: 14/62 = 7/31.", "That's 14/80, dog given apartment.", "That's 14/200, the grand total.", "That's house given dog, 48/62."] },
    { lvl: "Medium", stem: "A spinner has 10 equal sections numbered 1 to 10. What is the probability of spinning a number that is greater than 6 or odd?", choices: ["7/10", "9/10", "1/2", "2/5"], answer: 0,
      why: ["Greater than 6: 7, 8, 9, 10. Odd: 1, 3, 5, 7, 9. Together: 1, 3, 5, 7, 8, 9, 10, which is 7 numbers.", "That counts 7 and 9 twice.", "That's only the odd numbers.", "That's only greater than 6."] },
    { lvl: "Medium", stem: "A box holds 5 red pens and 3 blue pens. Two pens are taken from the box at random, one after the other, without replacement. What is the probability that both pens are blue?", choices: ["3/28", "9/64", "3/8", "3/56"], answer: 0,
      why: ["3/8 × 2/7 = 6/56 = 3/28.", "That's 3/8 × 3/8, as if the first pen were put back.", "That's only the first pen's chance of being blue. Both draws have to happen.", "That multiplies by 1/7, as if only one blue pen were left."] },
    { lvl: "Medium", stem: "A seed company tested 300 seeds of two kinds. Of the 120 kind-A seeds, 102 sprouted. Of the 180 kind-B seeds, 144 sprouted. A seed that did not sprout is chosen at random. What is the probability that it is a kind-A seed?", choices: ["3/20", "1/3", "3/50", "9/50"], answer: 1,
      why: ["That's 18/120, the chance a kind-A seed fails to sprout: the condition is reversed.", "Not sprouted: 120 − 102 = 18 of kind A and 180 − 144 = 36 of kind B, so 54 in all. Kind A: 18/54 = 1/3.", "That's 18/300, which divides by all the seeds instead of only the ones that didn't sprout.", "That's 54/300, the chance that any seed fails to sprout."] },
    { lvl: "Hard", passage: TABLE, stem: "Using the pet table, a person who lives in an apartment or has no pet (or both) is chosen at random. What is the probability that this person has a cat?", choices: ["13/61", "13/40", "13/81", "28/61"], answer: 0,
      why: ["The group is 80 + 82 − 40 = 122 people. Only the 26 apartment cat owners are in it, so 26/122 = 13/61.", "That's 26/80, cat given apartment; it leaves out the 42 house residents with no pet.", "That's 26/162: it adds 80 and 82 without taking away the 40 counted twice.", "That's 56/122: it counts all cat owners, but the 30 in houses aren't in the group."] },
    { lvl: "Hard", passage: TABLE, stem: "Using the pet table, suppose the 200 people surveyed represent a town of 15,000 people. Based on the survey, about how many people in the town live in an apartment and have a cat?", num: 1950,
      exp: "Apartment and cat: 26 of 200, or 0.13. Scaled to the town: 0.13 × 15,000 = 1,950." },
    { lvl: "Hard", stem: "A player makes 70% of her free throws, and each shot is independent of the others. She takes two free throws. What is the probability that she makes at least one? Enter your answer as a decimal.", num: 0.91,
      exp: "Use the complement. P(misses both) = 0.3 × 0.3 = 0.09, so P(at least one) = 1 − 0.09 = 0.91." }
  ],
  takeaway: "Probability is part over whole. In a two-way table, the words \"given\" or \"of those\" tell you which row or column is the whole. Multiply for independent \"and\" (changing the second fraction without replacement), subtract the overlap for \"or\", and multiply by the population to get an expected count."
};
