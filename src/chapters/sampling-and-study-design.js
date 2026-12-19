// Chapter: Sampling, margin of error and study design (Math, Unit 3: Problem-Solving and Data Analysis, chapter 7). Drawn by assets/chapter.js.
// All wording and examples are original to this site.
const M = (s) => `<span class="ls-math">${s}</span>`;

module.exports = {
  h1: "Sampling, margin of error and study design",
  unit: "Math · Unit 3: Problem-Solving and Data Analysis · Chapter 7",
  minutes: 20,
  lesson: "sample-statistics-and-margin-of-error",
  intro: "These questions have almost no arithmetic. They test two judgment calls: who a result can be applied to, and whether it shows cause or only a link. A third skill, reading a margin of error, adds one subtraction and one addition. This chapter explains the reasoning behind each rule so the answer choices stop looking alike.",
  inShort: [
    "A random sample lets you generalize to the population it was drawn from, and only that population.",
    "Volunteers, convenient groups and people who choose to reply are not random samples.",
    "Estimate ± margin of error gives a range of plausible values. Bigger samples give smaller margins.",
    "Random assignment to groups is needed to conclude cause and effect. Without it, you only have an association.",
    "Strong-sounding words (\"proves\", \"all\", \"exactly\") are almost always wrong in these answer choices."
  ],
  keys: [
    { big: "random sample", t: "Generalize", d: "To the group it was drawn from." },
    { big: "± MOE", t: "Plausible range", d: "Estimate minus to plus the margin." },
    { big: "random assignment", t: "Cause", d: "Needed to say one thing causes another." }
  ],
  sections: [
    {
      id: "why", title: "Why we sample at all",
      short: "Asking everyone is usually impossible, so we ask some and use them to estimate the whole.",
      body: `<p>A <b>population</b> is the whole group you want to learn about: every student at a school, every voter in a state, every battery a factory makes. Measuring all of them is usually too slow or too expensive, so researchers measure a <b>sample</b>, a smaller group, and use it to estimate something about the population.</p>
<p>A number that describes the sample (such as \"38% of the 400 people asked said yes\") is used to estimate the matching number for the population. That only works if the sample looks like the population. The whole topic comes down to two questions: <b>is the sample fair?</b> and <b>how far off might the estimate be?</b> Then, for studies that compare groups, a third: <b>can we say one thing caused another?</b></p>`
    },
    {
      id: "samples", title: "Good and bad samples",
      short: "Random selection avoids bias. Volunteers and convenient groups don't represent everyone.",
      body: `<p>To learn about all 2,400 students at a school, picking 150 names with a random number generator works. Surveying the chess club, people who reply to an online poll, or the first 150 students at the gym door does not: those groups may differ from the school in ways that matter.</p>
<p>A sample is <b>biased</b> when the way it was chosen makes some answers more likely than they are in the population. Common causes:</p>
<ul><li><b>Convenience:</b> asking whoever is easy to reach, like people at one location.</li>
<li><b>Self-selection:</b> letting people choose to respond. People with strong opinions reply more.</li>
<li><b>Wrong population:</b> surveying a group that isn't the one the question is about.</li></ul>
<p>A result can be applied only to the population that was sampled. A random sample of a city's bus riders says nothing reliable about people who drive. A bigger sample doesn't fix bias: 10,000 online poll replies are still self-selected.</p>
<div class="ch-wrap"><table class="ch-data"><thead><tr><th scope="col">Flaw</th><th scope="col">What it looks like</th><th scope="col">Why it fails</th></tr></thead><tbody>
<tr><th scope="row">Convenience</th><td style="text-align:left">Asking shoppers at one grocery store about a citywide bus tax</td><td style="text-align:left">Only people in that place had a chance</td></tr>
<tr><th scope="row">Voluntary response</th><td style="text-align:left">An online poll anyone can answer</td><td style="text-align:left">People with strong opinions reply more</td></tr>
<tr><th scope="row">Access</th><td style="text-align:left">A phone survey of households with landlines only</td><td style="text-align:left">Whole groups can't be reached</td></tr>
<tr><th scope="row">Too small</th><td style="text-align:left">5 people in a city of 80,000</td><td style="text-align:left">Luck swings the result wildly</td></tr>
</tbody></table></div>
<p><b>The scope rule.</b> Results generalize only to the group the sample was randomly drawn from. A random sample of a hospital's night-shift nurses speaks for that hospital's night-shift nurses: not for all its staff, and not for nurses everywhere.</p>`,
      labs: [ { type: "explore", title: "Watch bias distort a survey",
        intro: "100 residents. The north district (top 4 rows) mostly supports a new park; the rest mostly doesn't. True support is 44%. Draw samples different ways.",
        params: [ { k: "dr", label: "Draw number", min: 1, max: 20, v: 1 } ],
        presets: [ ["Random 25", { md: 0 }], ["North only", { md: 1 }], ["Voluntary poll", { md: 2 }], ["Random 4", { md: 3 }] ], init: { md: 0 },
        calc: "let sd=dr*7919+md*104729; const rnd=()=>{ sd=(sd*9301+49297)%233280; return sd/233280; }; const yes=i=>i<40?(i*13)%40<32:((i-40)*7)%60<12; const order=[...Array(100).keys()]; for(let i=99;i>0;i--){ const j=Math.floor(rnd()*(i+1)); [order[i],order[j]]=[order[j],order[i]]; } let S=[]; if(md===0) S=order.slice(0,25); else if(md===1) S=order.filter(i=>i<40).slice(0,25); else if(md===2){ for(const i of order){ if(S.length>=25) break; if(yes(i)||rnd()<0.3) S.push(i); } } else S=order.slice(0,4); const k=S.filter(yes).length, est=100*k/S.length; const inS=new Set(S); let g=''; for(let i=0;i<100;i++){ const x=22+(i%10)*26, y=16+Math.floor(i/10)*22; g+=O(x,y,6,yes(i)?'ch-dot':'ch-ghost'); if(inS.has(i)) g+=A(x,y,10,0,180,'ch-hia')+A(x,y,10,180,360,'ch-hia'); } g+=L(10,93,268,93,'ch-aux')+T(274,52,'north','k2','start')+T(274,160,'rest','k2','start'); return {g,k,n:S.length,est};",
        read: [ ["k1", "estimate ${k}/${n} = ${fmt(est,1)}%"], ["${Math.abs(est-44)>10?'k3':'k2'}", "truth 44% (${est>=44?'+':'−'}${fmt(Math.abs(est-44),1)} points)"] ],
        note: "${md===0?'Every resident had an equal chance. Change the draw number: estimates bounce around 44% but stay near it.':md===1?'Only the north had a chance, so the estimate lands far above 44% on every draw. Bias does not average out.':md===2?'Supporters were more likely to answer, so the estimate runs high.':'Random, but only 4 people: the estimate jumps all over the place from draw to draw.'}",
        svg: { w: 320, h: 236, alt: "Grid of 100 residents with supporters filled and sampled residents circled", t: "${g}" } } ]
    },
    {
      id: "moe", title: "Margin of error",
      short: "Estimate ± margin gives a range. Values inside it are plausible; values outside are unlikely.",
      body: `<p>Even a perfectly random sample won't match the population exactly, because a different random sample would give a slightly different answer. The <b>margin of error</b> says how far off the estimate could reasonably be.</p>
<p>A poll estimates that 42% of voters favor a plan, with a margin of error of 5%. The plausible range is ${M("37% to 47%")}. It would be reasonable to say the true share could be 45%; it would not be reasonable to say it is definitely 42%, or that it is above 50%.</p>
<p>A larger random sample gives a smaller margin of error, because more data means less luck in who was chosen. Doubling the sample does not halve the margin, but it does shrink it. More variable data gives a larger margin.</p>
<p><b>The square-root rule.</b> For a simple random sample, the margin of error shrinks with the square root of n. A rough 95% benchmark is ME ≈ 98% ÷ √n. Quadrupling the sample cuts the margin of error in half; doubling it only cuts it by about 29%.</p>
<p>Only a bigger <i>random</i> sample helps. Moving the survey to a different place, or surveying a smaller population, doesn't shrink the margin of error.</p>`,
      lab: { type: "steps", title: "Margin of error walkthrough",
        intro: "Step through each poll.",
        sets: [
          { name: "Build the range", steps: [
            ["Estimate 38%, margin 3%", "Subtract and add."],
            ["38 − 3 = 35, 38 + 3 = 41", "Plausible range: 35% to 41%."],
            ["Is 40% plausible?", "Yes, it's inside the range."]] },
          { name: "Compare two polls", steps: [
            ["Poll A: 400 people. Poll B: 1,600 people.", "Both chosen at random from the same population."],
            ["Which has the smaller margin of error?", "Poll B, because it's larger."]] },
          { name: "Means work the same way", steps: [
            ["Estimated mean commute: 27 minutes, margin 2.5 minutes", "Same rule for a mean as for a percent."],
            ["Plausible range: 24.5 to 29.5 minutes", "Values inside are plausible."],
            ["Is 31 minutes plausible?", "No, it's above the range."]] }
        ] },
      labs: [ { type: "explore", title: "Sample size vs margin of error",
        intro: "Drag the sample size. The margin of error falls fast at first, then slowly.",
        params: [ { k: "n", label: "Sample size n", min: 25, max: 2500, step: 25, v: 400 } ],
        presets: [ ["n = 100", { n: 100 }], ["n = 400", { n: 400 }], ["n = 900", { n: 900 }], ["n = 1,600", { n: 1600 }] ],
        calc: "const me=98/Math.sqrt(n); return {me};",
        read: [ ["k1", "ME ≈ ±${fmt(me,1)}%"], ["k2", "on a 55% result: ${fmt(55-me,1)}% to ${fmt(55+me,1)}%"] ],
        note: "To halve this margin of error you'd need n = ${4*n}. ${55-me>50?'The whole band on a 55% result stays above 50%.':'The band on a 55% result dips below 50%, so a majority is not certain.'}",
        graph: { x: [0, 2600], y: [0, 22], sx: 500, sy: 5, fns: [ { f: "98/Math.sqrt(x)", c: 0, from: 25, to: 2500 } ], pts: "[[n,me,'±'+fmt(me,1)+'%']]" } } ]
    },
    {
      id: "interval", title: "Plausible values and counts",
      short: "Estimate ± margin of error gives a range of plausible values. Work it forward, backward, and up to the whole population.",
      body: `<p>A poll says 40% with a 3% margin of error. Every value from 37% to 43% is plausible, and the true value could be any of them. 40% is just the middle.</p>
<ul><li><b>Backward.</b> A range of 46% to 54% means the estimate is the midpoint, 50%, and the margin of error is half the width, 4%.</li>
<li><b>Up to counts.</b> For a population of N, multiply both ends of the range by N. 46% to 54% of 30,000 is 13,800 to 16,200.</li>
<li><b>Overlapping ranges.</b> If two candidates' ranges overlap, the poll can't say who is ahead.</li></ul>`,
      lab: { type: "explore", title: "Plausible-value explorer",
        intro: "Set the estimate and margin of error, then test a value. Inside the band is plausible; outside is not.",
        params: [ { k: "p", label: "Estimate", min: 20, max: 80, step: 0.5, v: 55, unit: "%" }, { k: "me", label: "Margin of error", min: 1, max: 10, step: 0.5, v: 3, unit: "%" }, { k: "N", label: "Population (thousands)", min: 10, max: 500, step: 10, v: 200 }, { k: "t", label: "Test value", min: 20, max: 80, step: 0.5, v: 54, unit: "%" } ],
        presets: [ ["55% ± 3%", { p: 55, me: 3, N: 200, t: 54 }], ["Range 46% to 54%", { p: 50, me: 4, N: 30, t: 45 }], ["38% ± 5%", { p: 38, me: 5, N: 120, t: 44 }] ],
        calc: "const lo=p-me, hi=p+me, ok=t>=lo&&t<=hi, X=v=>20+(v-20)*4.67; return {lo,hi,ok,X};",
        read: [ ["k1", "${fmt(lo,1)}% to ${fmt(hi,1)}%"], ["k2", "${fmt(lo*N*10,0)} to ${fmt(hi*N*10,0)} people"], ["${ok?'k1':'k3'}", "${fmt(t,1)}% is ${ok?'plausible':'not plausible'}"] ],
        note: "Midpoint ${fmt(p,1)}% = (${fmt(lo,1)} + ${fmt(hi,1)}) ÷ 2. Margin = (${fmt(hi,1)} − ${fmt(lo,1)}) ÷ 2 = ${fmt(me,1)}. Counts: ${fmt(lo/100,3)} × ${N},000 and ${fmt(hi/100,3)} × ${N},000.",
        svg: { w: 320, h: 80, alt: "Number line with the plausible band and a test value", t: "${L(20,40,300,40,'ch-aux')}${R(X(lo),28,X(hi)-X(lo),24,'ch-fillA')}${L(X(p),22,X(p),58,'ch-hi')}${O(X(t),40,6,ok?'ch-dot':'poi k3')}${T(X(p),16,fmt(p,1)+'%','k1','middle')}${[20,40,60,80].map(v=>T(X(v),72,v,'k2','middle')).join('')}" } },
      worked: { title: "Worked example: the remaining-sample trap",
        stem: "A ranger randomly checks 80 of the 600 deer in a park and finds 12 with ear tags. How many of the remaining deer, R, must have tags for more than 25% of all 600 deer to be tagged?",
        steps: [
          ["The target.", "25% of 600 = 150, so the total tagged must be more than 150."],
          ["Count what's known.", "12 tagged deer were already found, so the total is 12 + R."],
          ["Solve.", "12 + R > 150, so R > 138."],
          ["Trap check.", "R > 150 forgets the 12 already counted; R > 130 takes 25% of only the 520 unchecked deer."]] }
    },
    {
      id: "design", title: "Observational studies and experiments",
      short: "Only a randomized experiment supports a cause-and-effect claim.",
      body: `<p>In an <b>observational study</b>, researchers just record what people already do, such as how much tea they drink and how well they sleep. Even a strong link could come from something else, like age or stress, so it shows association only.</p>
<p>In an <b>experiment</b>, researchers randomly assign subjects to treatments. Random assignment balances the other factors, so a difference in outcomes can be credited to the treatment. If 80 volunteers are split by coin flip into a group that uses a new study app and a group that doesn't, any difference in test scores is likely due to the app.</p>`,
      trap: { title: "Trap: mixing up the two kinds of random", html: `<p>Random <b>selection</b> decides who you can generalize to. Random <b>assignment</b> decides whether you can claim cause. Volunteers who are randomly assigned support a cause claim, <span class="ch-no">but</span> only for people like those volunteers.</p>` }
    },
    {
      id: "grid", title: "Putting both rules together",
      short: "Two yes-or-no questions give four kinds of conclusion.",
      body: `<div class="ch-wrap"><table class="ch-data"><thead><tr><th scope="col"></th><th scope="col">Randomly assigned</th><th scope="col">Not randomly assigned</th></tr></thead>
<tbody><tr><th scope="row">Randomly selected</th><td>Cause, for the whole population</td><td>Association, for the whole population</td></tr>
<tr><th scope="row">Not randomly selected</th><td>Cause, only for people like the sample</td><td>Association, only for people like the sample</td></tr></tbody></table></div>
<p>To answer any \"which conclusion is appropriate?\" question, ask the two questions in order: Was the sample chosen at random from a population? Were the treatments assigned at random? Then pick the choice that matches the box, and reject anything stronger.</p>`,
      labs: [ { type: "explore", title: "Ten-second study check",
        intro: "Answer the two yes-or-no questions, or load a study, to see the strongest conclusion allowed.",
        presets: [ ["Tea and sleep survey", { rs: true, ra: false, nm: 'A random sample of 600 adults in a state reported their tea habits and sleep.' }], ["Volunteer sleep lab", { rs: false, ra: true, nm: '40 volunteers were randomly assigned to a blue-light filter or none.' }], ["District tutoring trial", { rs: true, ra: true, nm: '500 students chosen at random from a district were randomly assigned to tutoring or study hall.' }], ["Gym member poll", { rs: false, ra: false, nm: 'Members who chose to answer a gym poll reported their exercise and mood.' }] ], init: { nm: '' },
        toggles: [ { k: "rs", label: "Randomly selected from the population?", v: true }, { k: "ra", label: "Treatments randomly assigned?", v: false } ],
        read: [ ["${rs?'k1':'k3'}", "Generalize: ${rs?'yes, to the population sampled':'no, only people like these'}"], ["${ra?'k1':'k3'}", "Cause: ${ra?'yes, the treatment caused the difference':'no, association only'}"] ],
        note: "${nm?nm+' ':''}${rs&&ra?'Gold standard: a cause-and-effect conclusion for the whole population.':rs?'A link for the whole population, but something else (age, stress) could explain it.':ra?'The treatment caused the effect, but only for people like these volunteers.':'Weakest: a description of this group, with no cause and no generalizing.'}" } ]
    },
    {
      id: "sat", title: "How the SAT makes it harder",
      short: "Answer choices that go one step too far.",
      body: `<ul><li><b>Overgeneralizing.</b> A random sample of high school seniors in one county, and a choice about \"all teenagers in the country\".</li>
<li><b>Upgrading a link to a cause.</b> \"Causes\", \"leads to\", \"will improve\" after an observational study.</li>
<li><b>Treating the estimate as exact.</b> \"Exactly 54%\" or \"must be more than half\" when the range crosses 50%.</li>
<li><b>Comparing two estimates.</b> If two candidates' ranges overlap, the poll doesn't clearly show who is ahead.</li>
<li><b>Fixing bias with size.</b> A choice that says a larger voluntary sample would remove bias. It wouldn't.</li></ul>
<div class="ch-wrap"><table class="ch-data"><thead><tr><th scope="col">Ask</th><th scope="col">If yes</th><th scope="col">If no</th></tr></thead><tbody>
<tr><th scope="row">Randomly selected?</th><td>generalize to that exact population</td><td>describe only the people studied</td></tr>
<tr><th scope="row">Randomly assigned?</th><td>cause and effect</td><td>association only</td></tr>
<tr><th scope="row">Bigger random sample?</th><td>smaller margin of error</td><td>a bigger biased sample is still biased</td></tr>
<tr><th scope="row">Value inside estimate ± ME?</th><td>plausible</td><td>not supported by the poll</td></tr>
</tbody></table></div>`
    },
    {
      id: "timing", title: "Timing and checks",
      short: "Answer the two random questions, then choose the most modest conclusion that fits.",
      body: `<p>These questions should take under a minute. Underline how the sample was chosen and whether treatments were assigned. The right answer is usually the most carefully worded one: \"likely\", \"is associated with\", \"for people similar to those studied\". Strong absolute words are a warning sign.</p>`
    }
  ],
  check: [
    { lvl: "Easy", stem: "A library wants to estimate how many of its 5,000 cardholders use its e-book service. Which method is most likely to give an unbiased sample?", choices: ["Choosing 200 cardholders at random from the library's full list of cardholders", "Surveying the first 200 cardholders who visit the library on a Monday morning", "Posting an optional poll on the library website and using the first 200 replies", "Surveying the 200 cardholders who come to the library's weekly book club"], answer: 0,
      why: ["Every cardholder has an equal chance of being chosen.", "People who visit the building early may use the library differently from others.", "People who choose to answer may differ from those who don't, and website visitors may favor online services.", "Book club members are not typical of all cardholders."] },
    { lvl: "Easy", stem: "A poll estimates that 61% of a town's households recycle glass, with a margin of error of 4%. Which range of values is plausible for the true percent?", choices: ["57% to 65%", "59% to 63%", "61% to 65%", "53% to 69%"], answer: 0,
      why: ["61 − 4 = 57 and 61 + 4 = 65.", "That uses a margin of 2%.", "The range goes both below and above the estimate.", "That uses a margin of 8%."] },
    { lvl: "Medium", stem: "Two random samples are drawn from the same population. Sample 1 has 300 people and sample 2 has 1,200. Which is most likely true?", choices: ["Sample 2's estimate has a smaller margin of error.", "Sample 1's estimate has a smaller margin of error.", "Both have the same margin of error.", "Sample 2's estimate must equal the true value."], answer: 0,
      why: ["Larger random samples give smaller margins of error.", "Smaller samples give larger margins.", "Sample size affects the margin.", "No sample guarantees the exact true value."] },
    { lvl: "Medium", stem: "Researchers recorded how many hours a week a group of teenagers spent playing video games and measured their reaction times. Teens who played more had faster reaction times. Which conclusion is best supported?", choices: ["Among teens like those studied, more gaming is associated with faster reaction times.", "Playing more video games causes teenagers like those studied to react faster.", "Having faster reaction times causes teenagers to play more video games each week.", "Video games have no link to reaction times for teenagers who play them."], answer: 0,
      why: ["An observational study shows a link, not a cause.", "There was no random assignment, so cause can't be concluded.", "Same problem in the other direction.", "The data do show a link, so this goes too far."] },
    { lvl: "Medium", stem: "A survey estimates that 54% of commuters in a city ride the bus at least once a week, with a margin of error of 6%. Which statement is supported?", choices: ["It is plausible that 49% of the city's commuters ride the bus weekly.", "Exactly 54% of the city's commuters ride the bus weekly.", "It is plausible that 62% of the city's commuters ride the bus weekly.", "More than half of the city's commuters must ride the bus weekly."], answer: 0,
      why: ["49% is inside the plausible range, 48% to 60%.", "The estimate comes with a margin, so we can't say exactly.", "62% is above the top of the range, 60%.", "The range starts at 48%, below half, so this isn't certain."] },
    { lvl: "Hard", stem: "A researcher asks for volunteers to test a typing program. The 90 volunteers are randomly assigned to use the program or not, and program users type faster on a later test. Which conclusion is appropriate?", choices: ["The program likely causes faster typing for people similar to the volunteers.", "The program likely causes faster typing for everyone.", "The program is associated with faster typing, but no cause can be concluded.", "No conclusion can be drawn because the volunteers weren't selected at random."], answer: 0,
      why: ["Random assignment supports cause, but volunteers limit who it applies to.", "Without random selection, it can't be applied to everyone.", "Random assignment does allow a cause claim.", "A cause claim is still allowed for this group."] },
    { lvl: "Medium", stem: "A researcher surveys a random sample of 500 adults who live in State X about how many hours of sleep they get. To which group can the results most reasonably be applied?", choices: ["All adults in State X", "All adults in the country", "Only the 500 adults surveyed", "All residents of State X, including children"], answer: 0,
      why: ["The sample was drawn at random from adults in State X.", "Adults in other states weren't sampled.", "A random sample lets you go beyond the people surveyed, to the population it came from.", "Children weren't part of the population sampled."] },
    { lvl: "Hard", stem: "A random poll of a city's voters found that 48% support candidate A and 44% support candidate B. Each estimate has a margin of error of 3%. Which statement is best supported?", choices: ["The poll doesn't clearly show which candidate has more support.", "Candidate A has more support than candidate B among all voters.", "Candidate B has more support than candidate A among all voters.", "Exactly 8% of all voters in the city support neither candidate."], answer: 0,
      why: ["A's range is 45% to 51% and B's is 41% to 47%. They overlap, so B could be ahead.", "A's lead is inside the margins of error.", "The estimates point the other way, and the ranges overlap.", "8% comes from the sample, not the whole city, and it has a margin of error too."] },
    { lvl: "Medium", stem: "Based on a random sample, a city estimates that between 34% and 42% of its 50,000 residents walk to work at least once a week. Which of the following gives the estimate and its margin of error?", choices: ["38% ± 4%", "38% ± 8%", "34% ± 8%", "42% ± 4%"], answer: 0,
      why: ["Midpoint (34 + 42) ÷ 2 = 38; half the width (42 − 34) ÷ 2 = 4.", "8 is the full width of the range, not half of it.", "The estimate is the middle of the range, not its low end.", "The estimate is the middle of the range, not its high end."] },
    { lvl: "Hard", stem: "A ranger randomly checks 50 of the 400 trees in a grove and finds 9 with a fungus. How many of the remaining trees, F, must have the fungus for more than 20% of all 400 trees to have it?", choices: ["F > 80", "F > 71", "F > 70", "F > 89"], answer: 1,
      why: ["That forgets the 9 trees already found.", "20% of 400 is 80, and 9 + F > 80 gives F > 71.", "That takes 20% of only the 350 unchecked trees.", "That adds the 9 instead of subtracting it."] }
  ],
  takeaway: "Random selection tells you who the result applies to. Random assignment tells you whether you can claim cause. Margin of error turns an estimate into a range, bigger samples make that range narrower, and overlapping ranges mean the poll can't pick a winner. Choose the most modest conclusion the design supports."
};
