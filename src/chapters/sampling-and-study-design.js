// Chapter: Sampling, margin of error and study design (Math, Unit 3: Problem-Solving and Data Analysis, chapter 7). Drawn by assets/chapter.js.
// All wording and examples are original to this site.
const M = (s) => `<span class="ls-math">${s}</span>`;

module.exports = {
  h1: "Sampling, margin of error and study design",
  unit: "Math · Unit 3: Problem-Solving and Data Analysis · Chapter 7",
  minutes: 11,
  lesson: "sample-statistics-and-margin-of-error",
  intro: "These questions have almost no arithmetic. They test two judgment calls: who a result can be applied to, and whether it shows cause or only a link. Learn the two rules and they become quick points.",
  inShort: [
    "A random sample lets you generalize to the population it was drawn from, and only that population.",
    "Estimate ± margin of error gives a range of plausible values. Bigger samples give smaller margins.",
    "Random assignment to groups is needed to conclude cause and effect. Without it, you only have an association."
  ],
  keys: [
    { big: "random sample", t: "Generalize", d: "To the group it was drawn from." },
    { big: "± MOE", t: "Plausible range", d: "Estimate minus to plus the margin." },
    { big: "random assignment", t: "Cause", d: "Needed to say one thing causes another." }
  ],
  sections: [
    {
      id: "samples", title: "Good and bad samples",
      short: "Random selection avoids bias. Volunteers and convenient groups don't represent everyone.",
      body: `<p>To learn about all 2,400 students at a school, picking 150 names with a random number generator works. Surveying the chess club, people who reply to an online poll, or the first 150 students at the gym door does not: those groups may differ from the school in ways that matter.</p>
<p>A result can be applied only to the population that was sampled. A random sample of a city's bus riders says nothing reliable about people who drive.</p>`
    },
    {
      id: "moe", title: "Margin of error",
      short: "Estimate ± margin gives a range. Values inside it are plausible; values outside are unlikely.",
      body: `<p>A poll estimates that 42% of voters favor a plan, with a margin of error of 5%. The plausible range is ${M("37% to 47%")}. It would be reasonable to say the true share could be 45%; it would not be reasonable to say it is definitely 42%, or that it is above 50%.</p>
<p>A larger random sample gives a smaller margin of error. Doubling the sample does not halve the margin, but it does shrink it.</p>`,
      lab: { type: "steps", title: "Margin of error walkthrough",
        intro: "Step through each poll.",
        sets: [
          { name: "Build the range", steps: [
            ["Estimate 38%, margin 3%", "Subtract and add."],
            ["38 − 3 = 35, 38 + 3 = 41", "Plausible range: 35% to 41%."],
            ["Is 40% plausible?", "Yes, it's inside the range."]] },
          { name: "Compare two polls", steps: [
            ["Poll A: 400 people. Poll B: 1,600 people.", "Both chosen at random from the same population."],
            ["Which has the smaller margin of error?", "Poll B, because it's larger."]] }
        ] }
    },
    {
      id: "design", title: "Observational studies and experiments",
      short: "Only a randomized experiment supports a cause-and-effect claim.",
      body: `<p>In an <b>observational study</b>, researchers just record what people already do, such as how much tea they drink and how well they sleep. Even a strong link could come from something else, like age or stress, so it shows association only.</p>
<p>In an <b>experiment</b>, researchers randomly assign subjects to treatments. Random assignment balances the other factors, so a difference in outcomes can be credited to the treatment.</p>`,
      trap: { title: "Trap: mixing up the two kinds of random", html: `<p>Random <b>selection</b> decides who you can generalize to. Random <b>assignment</b> decides whether you can claim cause. Volunteers who are randomly assigned support a cause claim, <span class="ch-no">but</span> only for people like those volunteers.</p>` }
    }
  ],
  check: [
    { lvl: "Easy", stem: "A library wants to estimate how many of its 5,000 cardholders use its e-book service. Which method is most likely to give an unbiased sample?", choices: ["Choosing 200 cardholders at random from the library's full list of cardholders", "Surveying the first 200 cardholders who visit the library on a Monday morning", "Posting an optional poll on the library website and using the first 200 replies", "Surveying the 200 cardholders who come to the library's weekly book club"], answer: 0,
      why: ["Every cardholder has an equal chance of being chosen.", "People who visit the building early may use the library differently from others.", "People who choose to answer may differ from those who don't, and website visitors may favor online services.", "Book club members are not typical of all cardholders."] },
    { lvl: "Easy", stem: "A poll estimates that 61% of a town's households recycle glass, with a margin of error of 4%. Which range of values is plausible for the true percent?", choices: ["57% to 65%", "59% to 63%", "61% to 65%", "53% to 69%"], answer: 0,
      why: ["61 − 4 = 57 and 61 + 4 = 65.", "That uses a margin of 2%.", "The range goes both below and above the estimate.", "That uses a margin of 8%."] },
    { lvl: "Medium", stem: "Two random samples are drawn from the same population. Sample 1 has 300 people and sample 2 has 1,200. Which is most likely true?", choices: ["Sample 2's estimate has a smaller margin of error.", "Sample 1's estimate has a smaller margin of error.", "Both have the same margin of error.", "Sample 2's estimate must equal the true value."], answer: 0,
      why: ["Larger random samples give smaller margins of error.", "Smaller samples give larger margins.", "Sample size affects the margin.", "No sample guarantees the exact true value."] },
    { lvl: "Medium", stem: "Researchers recorded how many hours a week a group of teenagers spent playing video games and measured their reaction times. Teens who played more had faster reaction times. Which conclusion is best supported?", choices: ["Among teenagers like those studied, playing more video games is associated with faster reaction times.", "Playing more video games causes teenagers to react faster.", "Having faster reaction times causes teenagers to play more video games.", "Video games have no link to reaction times."], answer: 0,
      why: ["An observational study shows a link, not a cause.", "There was no random assignment, so cause can't be concluded.", "Same problem in the other direction.", "The data do show a link, so this goes too far."] },
    { lvl: "Medium", stem: "A survey estimates that 54% of commuters in a city ride the bus at least once a week, with a margin of error of 6%. Which statement is supported?", choices: ["It is plausible that 49% of the city's commuters ride the bus weekly.", "Exactly 54% of the city's commuters ride the bus weekly.", "It is plausible that 62% of the city's commuters ride the bus weekly.", "More than half of the city's commuters must ride the bus weekly."], answer: 0,
      why: ["49% is inside the plausible range, 48% to 60%.", "The estimate comes with a margin, so we can't say exactly.", "62% is above the top of the range, 60%.", "The range starts at 48%, below half, so this isn't certain."] },
    { lvl: "Hard", stem: "A researcher asks for volunteers to test a typing program. The 90 volunteers are randomly assigned to use the program or not, and program users type faster on a later test. Which conclusion is appropriate?", choices: ["The program likely causes faster typing for people similar to the volunteers.", "The program likely causes faster typing for everyone.", "The program is associated with faster typing, but no cause can be concluded.", "No conclusion can be drawn because the volunteers weren't selected at random."], answer: 0,
      why: ["Random assignment supports cause, but volunteers limit who it applies to.", "Without random selection, it can't be applied to everyone.", "Random assignment does allow a cause claim.", "A cause claim is still allowed for this group."] }
  ],
  takeaway: "Random selection tells you who the result applies to. Random assignment tells you whether you can claim cause. Margin of error turns an estimate into a range, and bigger samples make that range narrower."
};
