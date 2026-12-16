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
    { lvl: "Easy", stem: "A school wants to estimate how many of its 2,400 students bike to school. Which method is most likely to give an unbiased sample?", choices: ["Selecting 150 students with a random number generator from the full student list", "Surveying the 150 students who arrive first in the morning", "Asking students to answer an optional online poll", "Surveying every student on the track team"], answer: 0,
      why: ["Every student has an equal chance of being chosen.", "Early arrivals may travel differently from others.", "Volunteers choose themselves and may differ from others.", "One team doesn't represent the school."] },
    { lvl: "Easy", stem: "A poll estimates that 42% of residents support a new park, with a margin of error of 5%. Which range of values is plausible for the true percent?", choices: ["37% to 47%", "40% to 44%", "42% to 47%", "32% to 52%"], answer: 0,
      why: ["42 − 5 = 37 and 42 + 5 = 47.", "That uses a margin of 2%.", "The range goes both below and above the estimate.", "That uses a margin of 10%."] },
    { lvl: "Medium", stem: "Two random samples are drawn from the same population. Sample 1 has 300 people and sample 2 has 1,200. Which is most likely true?", choices: ["Sample 2's estimate has a smaller margin of error.", "Sample 1's estimate has a smaller margin of error.", "Both have the same margin of error.", "Sample 2's estimate must equal the true value."], answer: 0,
      why: ["Larger random samples give smaller margins of error.", "Smaller samples give larger margins.", "Sample size affects the margin.", "No sample guarantees the exact true value."] },
    { lvl: "Medium", stem: "Researchers surveyed adults about how much tea they drink and how many hours they sleep, and found that heavier tea drinkers slept less. Which conclusion is best supported?", choices: ["Among adults like those surveyed, drinking more tea is associated with sleeping less.", "Drinking more tea causes adults to sleep less.", "Sleeping less causes adults to drink more tea.", "Tea has no effect on sleep."], answer: 0,
      why: ["An observational study shows a link, not a cause.", "There was no random assignment, so cause can't be concluded.", "Same problem in the other direction.", "The data do show a link, so this goes too far."] },
    { lvl: "Medium", stem: "A survey estimates that 38% of drivers in a county use a navigation app daily, with a margin of error of 3%. Which statement is supported?", choices: ["It is plausible that 40% of the county's drivers use the app daily.", "Exactly 38% of the county's drivers use the app daily.", "It is plausible that 30% of the county's drivers use the app daily.", "Most drivers in the county use the app daily."], answer: 0,
      why: ["40% is inside 35% to 41%.", "The estimate comes with a margin, so we can't say exactly.", "30% is outside the plausible range.", "Even the top of the range, 41%, is under half."] },
    { lvl: "Hard", stem: "A researcher asks for volunteers to test a typing program. The 90 volunteers are randomly assigned to use the program or not, and program users type faster on a later test. Which conclusion is appropriate?", choices: ["The program likely causes faster typing for people similar to the volunteers.", "The program likely causes faster typing for everyone.", "The program is associated with faster typing, but no cause can be concluded.", "No conclusion can be drawn because the volunteers weren't selected at random."], answer: 0,
      why: ["Random assignment supports cause, but volunteers limit who it applies to.", "Without random selection, it can't be applied to everyone.", "Random assignment does allow a cause claim.", "A cause claim is still allowed for this group."] }
  ],
  takeaway: "Random selection tells you who the result applies to. Random assignment tells you whether you can claim cause. Margin of error turns an estimate into a range, and bigger samples make that range narrower."
};
