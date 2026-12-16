// Lesson: Sample statistics and margin of error (Problem-Solving and Data Analysis). Drawn by assets/lesson.js; built by tools/build-pages.js.
// `answer` is the index of the right choice as written; the page moves it to a random, balanced position on every visit.
const M = (s) => `<span class="ls-math">${s}</span>`;

module.exports = {
  h1: "Samples, estimates and margin of error",
  intro: "Nobody can ask everyone, so surveys ask a sample. Learn when a sample can speak for a whole population, how to scale a sample result up to an estimate, what a margin of error means, and why bigger random samples give tighter estimates.",
  hook: { stem: "A random sample of 400 of a city's 60,000 adults found that 35% favor building a new park. The margin of error is 5 percentage points. Which conclusion is most reasonable?",
    choices: ["Between 30% and 40% of all adults in the city likely favor the park.", "Exactly 35% of all adults in the city favor the park.", "Between 30% and 40% of the 400 adults surveyed favor the park.", "Fewer than 5% of the city's adults were asked, so nothing can be concluded."], answer: 0,
    why: ["The estimate 35% ± 5 gives a range of plausible values for the whole population: 30% to 40%.", "A sample gives an estimate with uncertainty, not an exact population value.", "For the 400 surveyed, the share is known exactly: 35%. The margin of error is about the whole city.", "A random sample of 400 is enough to estimate; that's what the margin of error accounts for."] },
  basics: [
    { title: "Population and sample",
      html: "<p>The <b>population</b> is the whole group you want to know about. A <b>sample</b> is the part you actually measure.</p><p>If the sample is chosen <b>at random</b> from the population, its results can be <b>generalized</b> to that population, with some uncertainty. They can't be generalized to a different, larger group.</p><p>A random sample of students at one school tells you about that school, not about all students in the country.</p>",
      visual: '<div class="ls-vis"><div class="ls-flow"><span class="a">Population: all 60,000 adults</span></div><div class="ls-flow"><span class="ls-arr">random sample ↓</span></div><div class="ls-flow"><span class="g">Sample: 400 adults</span></div><div class="ls-flow"><span class="ls-arr">estimate ↑ back to the population</span></div></div>',
      check: { stem: "A researcher randomly selects 300 of the 5,000 members of a running club and asks how many races they ran last year. What is the population?", choices: ["All 5,000 members of the running club", "The 300 members who were asked", "All runners in the country", "The races run last year"], answer: 0,
        why: ["The researcher wants to learn about the club, and the sample was drawn from its 5,000 members.", "That's the sample.", "Only club members could be chosen, so results apply to the club.", "Races are what's measured, not the group of people."] } },
    { title: "From a sample to an estimate",
      html: "<p>A number from a sample (a <b>sample statistic</b>) estimates the same number for the population.</p><p>To estimate a <b>count</b> in the population, apply the sample proportion to the population size:</p><p class=\"ls-big\">estimate = (sample count ÷ sample size) × population size</p><p>If 36 of 150 randomly chosen students walk to school, and the school has 2,400 students: 36/150 = 0.24, and 0.24 × 2,400 = 576 students.</p>",
      check: { stem: "In a random sample of 80 of the 1,200 trees in a park, 12 have a disease. About how many trees in the whole park are likely to have the disease?", choices: ["180", "12", "15", "1,020"], answer: 0,
        why: ["12/80 = 0.15, and 0.15 × 1,200 = 180.", "12 is the count in the sample, not the park.", "15 is the percent, not the number of trees.", "That's the estimate of healthy trees."] } },
    { title: "Margin of error: a range, not a point",
      html: "<p>Different random samples give slightly different results, so an estimate comes with a <b>margin of error</b>. The estimate ± the margin gives an interval of plausible values for the population.</p><p class=\"ls-big\">52% ± 3% → between 49% and 55%</p><p>The SAT's safe wording: the true value is \"plausibly\" or \"likely\" in that interval. Not \"certainly,\" and not \"exactly\" the estimate.</p>",
      check: { stem: "A poll estimates that 52% of voters support a plan, with a margin of error of 3 percentage points. Which value is plausible for the true percent?", choices: ["54%", "47%", "57%", "45%"], answer: 0,
        why: ["The interval is 49% to 55%, and 54% is inside it.", "47% is below 49%.", "57% is above 55%.", "45% is far below the interval."] } },
    { title: "Bigger samples, smaller margins",
      html: "<p>A <b>larger random sample</b> gives a <b>smaller margin of error</b>: the estimate is more precise.</p><p>But it isn't proportional. The margin shrinks with the square root of the sample size, so to cut the margin in <b>half</b>, you need about <b>4 times</b> as many people.</p><p>More spread out data (a larger standard deviation) gives a larger margin of error for the same sample size.</p>",
      visual: { scene: "margin", ns: [25, 100, 400, 900, 1600, 2500, 10000, 40000], est: 52, alt: "An estimate with its margin of error band", start: { i: 1 } },
      after: "<p class=\"ls-muted ls-small\">This picture uses a simple rule of thumb, margin ≈ 100 ÷ √n percentage points, to show the pattern. Real polls compute it from their data.</p>",
      check: { stem: "A survey's margin of error is too large. About how many times larger must the random sample be to cut the margin of error in half?", choices: ["4 times", "2 times", "Half as large", "8 times"], answer: 0,
        why: ["The margin shrinks with the square root of n: √4 = 2, so 4 times the sample halves the margin.", "Doubling n only shrinks the margin by about 30%.", "A smaller sample makes the margin larger.", "8 times would shrink it to about 35% of the original, more than needed."] } },
    { title: "When a sample can't be trusted",
      html: "<p>A sample is <b>biased</b> if the way it was chosen favors some answers:</p><ul><li><b>Convenience</b>: asking whoever is easy to reach (people at a gym about exercise).</li><li><b>Voluntary response</b>: only people who choose to answer (an online poll), often those with strong opinions.</li></ul><p>A biased sample gives a misleading estimate, and a bigger biased sample doesn't fix it. Only random selection from the population lets you generalize.</p>",
      check: { stem: "To estimate how often adults in a town exercise, a researcher surveys 500 people at the town's gyms. Why is the estimate unreliable?", choices: ["People at gyms likely exercise more than the town's adults overall.", "500 people is too many.", "The margin of error would be zero.", "Gyms are open only some hours."], answer: 0,
        why: ["The sample favors people who exercise, so it isn't representative of all adults in the town.", "Size isn't the problem; the way people were chosen is.", "Every sample estimate has some margin of error, and bias isn't measured by it.", "Opening hours aren't the main issue; who gets picked is."] } }
  ],
  glossary: [
    ["Population", "The whole group a question is about."], ["Sample", "The part of the population that is actually measured."],
    ["Random sample", "A sample where every member of the population has an equal chance of being chosen."], ["Sample statistic", "A number calculated from a sample, like a sample mean or proportion."],
    ["Parameter", "The true number for the whole population, usually unknown."], ["Margin of error", "How far the population value plausibly is from the sample estimate."],
    ["Interval estimate", "Estimate ± margin of error: a range of plausible values."], ["Bias", "A flaw in how a sample is chosen that pushes results in one direction."],
    ["Generalize", "Apply a sample result to the population it was drawn from."]
  ],
  practice: { type: "explore", label: "Sample size", title: "Practice: shrink the margin", scene: "margin", ns: [25, 100, 400, 900, 1600, 2500, 10000, 40000], est: 52, alt: "An estimate with its margin of error band", start: { i: 1 },
    intro: "<p>A poll estimates 52%. Change the sample size and watch the band of plausible values. (This uses the rule of thumb margin ≈ 100 ÷ √n.)</p>",
    targets: [{ want: { me: 5 }, tol: 0.01, txt: "Find the sample size that gives a margin of error of 5 points." },
      { want: { me: 2.5 }, tol: 0.01, txt: "Now cut that margin in half. How many times bigger is the sample?" }],
    done: "From 400 to 1,600 people: 4 times the sample, half the margin." },
  worked: { stem: "A random sample of 150 of the 2,400 students at a school found that 36 walk to school. Based on this sample, about how many students at the school walk to school?",
    choices: ["576", "36", "1,824", "240"], answer: 0,
    steps: [["Find the sample proportion.", M("36 ÷ 150 = 0.24") + ", so 24% of the sample walks."],
      ["Check it can be generalized.", "The sample was random and drawn from this school, so it can estimate this school's students."],
      ["Scale it to the population.", M("0.24 × 2,400 = 576") + ".", "reveal"],
      ["Why the traps fail.", "36 is just the sample count. 1,824 is the estimate of students who don't walk. 240 uses 10% of 2,400 with no reason.", "eliminate"]] },
  yourTurnIntro: "Your turn.",
  yourTurn: [
    { type: "fill", stem: "In a random sample of 250 voters, 140 support a new bus line. The margin of error is 4 percentage points.",
      rows: [{ pre: "Sample percent who support it:", label: "Percent", answer: 56, hint: "140 ÷ 250, then × 100.", ok: "56%." },
        { pre: "Lowest plausible percent for all voters:", label: "Lower end", answer: 52, hint: "56 − 4.", ok: "52%." },
        { pre: "Highest plausible percent:", label: "Upper end", answer: 60, hint: "56 + 4.", ok: "60%. The interval is 52% to 60%." }],
      done: "Estimate ± margin = interval of plausible values." },
    { type: "mc", stem: "Now compare two surveys.", q: { stem: "Survey A randomly sampled 500 people and Survey B randomly sampled 2,000 people from the same population, asking the same question. Which is most likely true?",
      choices: ["Survey B has a smaller margin of error.", "Survey A has a smaller margin of error.", "Both have the same margin of error.", "Survey B's estimate is exactly right."], answer: 0,
      why: ["A larger random sample gives a more precise estimate. Here 4 times the sample size means about half the margin.", "The smaller sample has the larger margin.", "Sample size changes the margin of error.", "Every sample estimate has some uncertainty."] } }
  ],
  checks: [
    { stem: "A random sample of 9th graders at Hillview High was asked how much homework they do. To which group can the results be generalized?", choices: ["All 9th graders at Hillview High", "All students at Hillview High", "All 9th graders in the country", "Only the students who answered"], answer: 0,
      why: ["The sample was random from Hillview's 9th graders, so that's the population.", "Only 9th graders could be chosen, so other grades weren't represented.", "Students from other schools weren't sampled.", "A random sample can speak for the population it was drawn from."] },
    { stem: "A radio show asked listeners to call in and say whether they like a new law. Of the 800 callers, 70% said no. Why can't this be used to estimate the opinion of all the city's residents?", choices: ["Callers chose to respond, so the sample likely over-represents strong opinions.", "800 is too small a sample.", "70% is too high to be accurate.", "Radio shows aren't allowed to run polls."], answer: 0,
      why: ["This is a voluntary response sample, which is biased.", "800 could be plenty if the sample were random.", "Any percent can be accurate; the problem is how people were chosen.", "Anyone can run a poll; the issue is bias."] },
    { stem: "A random sample estimates the mean commute time of a city's workers as 28.5 minutes, with a margin of error of 1.5 minutes. Which interval contains the plausible values of the true mean?", choices: ["27 to 30 minutes", "28.5 to 30 minutes", "27 to 28.5 minutes", "25.5 to 31.5 minutes"], answer: 0,
      why: ["28.5 − 1.5 = 27 and 28.5 + 1.5 = 30.", "The margin goes both ways, below and above.", "The margin goes above the estimate too.", "This doubles the margin."] }
  ],
  drill: [
    { skill: "Population", lvl: "Easy", stem: "A city manager randomly selects 200 of the city's 8,000 bus riders and asks how long they wait for buses. Which describes the 200 riders?", choices: ["The sample", "The population", "The margin of error", "The parameter"], answer: 0, exp: "The 200 who were asked are the sample; the 8,000 riders are the population." },
    { skill: "Estimate", lvl: "Easy", stem: "In a random sample of 80 of the 1,600 apartments in a complex, 6 had a broken heater. Based on the sample, how many apartments in the complex are likely to have a broken heater?", answer: 120, exp: "6/80 = 0.075, and 0.075 × 1,600 = 120." },
    { skill: "Interval", lvl: "Easy", stem: "A survey estimates that 40% of a town's residents own a bike, with a margin of error of 6 percentage points. Which interval gives the plausible values for all residents?", choices: ["34% to 46%", "40% to 46%", "37% to 43%", "34% to 40%"], answer: 0, exp: "40 − 6 = 34 and 40 + 6 = 46." },
    { skill: "Sample size", lvl: "Medium", stem: "A researcher increases the size of a random sample from 300 to 1,200, with everything else the same. What will most likely happen to the margin of error?", choices: ["It will decrease to about half.", "It will decrease to about one-fourth.", "It will increase.", "It will stay the same."], answer: 0, exp: "4 times the sample size means √4 = 2, so the margin is about half as large." },
    { skill: "Bias", lvl: "Medium", stem: "Which method gives the most reliable estimate of the average sleep time of all students at a school?", choices: ["Randomly choose 100 students from the school's full list", "Ask the first 100 students who arrive in the morning", "Post an online survey and use the first 100 replies", "Ask 100 students in the library after school"], answer: 0, exp: "Only random selection from the whole school avoids favoring some kinds of students." },
    { skill: "Interval", lvl: "Medium", stem: "A random sample estimates that the mean weight of apples from an orchard is 152 grams, with a margin of error of 6 grams. What is the greatest plausible value, in grams, for the mean weight of all the orchard's apples?", answer: 158, exp: "152 + 6 = 158." },
    { skill: "Compare", lvl: "Medium", stem: "Two random samples were taken from the same population. Sample 1 had 400 people and a margin of error of 5 percentage points. Sample 2 had 1,600 people. What is the most likely margin of error for Sample 2?", choices: ["2.5 percentage points", "1.25 percentage points", "5 percentage points", "10 percentage points"], answer: 0, exp: "4 times as many people halves the margin: 5 ÷ 2 = 2.5 percentage points." },
    { skill: "Generalize", lvl: "Hard", stem: "A random sample of adults who visited a city's public library last month found that 65% read at least one book a month. Which conclusion is best supported?", choices: ["About 65% of adults who visited the library last month read at least one book a month.", "About 65% of all adults in the city read at least one book a month.", "About 65% of all adults in the country read at least one book a month.", "Library visitors read more than other adults."], answer: 0, exp: "The sample came from library visitors only, so it can be generalized only to them. Nothing was measured about non-visitors." },
    { skill: "Estimate", lvl: "Hard", stem: "In a random sample of 300 households in a town, 54 had a home garden. The margin of error for the sample percent is 4 percentage points. The town has 12,500 households. Based on the sample, what is the greatest plausible number of households in the town that have a home garden?", answer: 2750, exp: "54 ÷ 300 = 0.18, or 18%. The greatest plausible percent is 18 + 4 = 22%, and 0.22 × 12,500 = 2,750." },
    { skill: "Margin of error", lvl: "Hard", stem: "A poll found that 48% of voters support Candidate A and 45% support Candidate B, each with a margin of error of 4 percentage points. Which conclusion is supported?", choices: ["It is not clear which candidate has more support among all voters.", "Candidate A has more support among all voters.", "Candidate B has more support among all voters.", "The candidates have exactly equal support."], answer: 0, exp: "A's plausible range is 44% to 52% and B's is 41% to 49%. The ranges overlap, so the poll can't tell who leads." }
  ],
  takeaway: "A random sample can be generalized to the population it came from, as an estimate with a margin of error. Estimate ± margin gives the plausible values. Bigger random samples give smaller margins (4 times the size for half the margin), and no sample size fixes a biased method.",
  sheet: "<b>Samples:</b> random sample → generalize only to the population sampled. Count estimate = sample proportion × population size. Interval = estimate ± margin. 4× sample ≈ ½ margin. Convenience or voluntary samples are biased."
};
