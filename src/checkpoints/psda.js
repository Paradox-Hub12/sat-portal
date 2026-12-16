// Checkpoint: Problem-Solving and Data Analysis. Drawn by assets/checkpoint.js; built into /study/checkpoints/problem-solving-and-data-analysis/.
// All questions are original to this site.
const M = (s) => `<span class="ls-math">${s}</span>`;
const table = `<div class="ch-table" role="table" aria-label="Club members by grade">
<div role="row" class="ch-th"><span role="columnheader"></span><span role="columnheader">Grade 10</span><span role="columnheader">Grade 11</span><span role="columnheader">Total</span></div>
<div role="row"><span role="cell"><b>Chess club</b></span><span role="cell">12</span><span role="cell">18</span><span role="cell">30</span></div>
<div role="row"><span role="cell"><b>Debate club</b></span><span role="cell">20</span><span role="cell">10</span><span role="cell">30</span></div>
<div role="row"><span role="cell"><b>Total</b></span><span role="cell">32</span><span role="cell">28</span><span role="cell">60</span></div></div>`;

module.exports = {
  h1: "Problem-Solving and Data Analysis checkpoint",
  eyebrow: "Math · Unit 3 · Checkpoint",
  intro: "Twelve questions on rates, percents, data, probability and studies, from easy to hard. See which data skills you can count on.",
  minutes: 18,
  skills: [["ratios-rates-and-units", "Ratios, rates and units"], ["percentages", "Percentages"], ["one-variable-data", "One-variable data"], ["two-variable-data", "Two-variable data"], ["probability", "Probability"], ["sample-statistics-and-margin-of-error", "Sample statistics and margin of error"], ["studies-and-experiments", "Studies and experiments"]],
  items: [
    { skill: "ratios-rates-and-units", lvl: "Easy", stem: "A recipe uses 3 cups of flour to make 2 dozen muffins. At this rate, how many cups of flour are needed to make 5 dozen muffins?", num: 7.5,
      exp: "3 cups per 2 dozen is 1.5 cups per dozen. 1.5 × 5 = 7.5 cups." },
    { skill: "percentages", lvl: "Easy", stem: "18 is 40% of what number?", choices: ["45", "7.2", "25.2", "30"], answer: 0,
      why: ["0.40 × n = 18, so n = 18 ÷ 0.40 = 45.", "7.2 is 40% of 18, the reverse question.", "This adds 40% to 18.", "This divides 18 by 0.60, the 60% that is left, instead of by 0.40."] },
    { skill: "one-variable-data", lvl: "Easy", stem: "What is the mean of the data set 4, 7, 7, 9, 13?", choices: ["8", "7", "9", "40"], answer: 0,
      why: ["The values add to 40, and 40 ÷ 5 = 8.", "7 is the median and the mode, not the mean.", "9 is the range (13 − 4).", "40 is the sum; divide by the 5 values."] },
    { skill: "probability", lvl: "Easy", stem: "A bag holds 5 red, 3 blue and 2 green marbles. One marble is picked at random. What is the probability that it is not red?", choices: ["1/2", "1/5", "3/10", "1/3"], answer: 0,
      why: ["5 of the 10 marbles are not red: 5/10 = 1/2.", "1/5 is the chance of green.", "3/10 is the chance of blue.", "This divides the 5 other marbles by 15."] },
    { skill: "ratios-rates-and-units", lvl: "Medium", stem: "A train travels at 72 kilometers per hour. What is this speed in meters per second? (1 kilometer = 1,000 meters)", num: 20,
      exp: "72 km/h × 1,000 m/km ÷ 3,600 s/h = 72,000 ÷ 3,600 = 20 m/s." },
    { skill: "percentages", lvl: "Medium", stem: "The price of a bike fell from $250 to $215. By what percent did the price decrease?", num: 14,
      exp: "The drop is 250 − 215 = 35, and 35 ÷ 250 = 0.14, so 14%. Always divide by the starting price." },
    { skill: "two-variable-data", lvl: "Medium", stem: `A line of best fit for the height of a plant, in centimeters, ${M("x")} weeks after planting is ${M("y = 2.4x + 15")}. What height does the line predict 10 weeks after planting?`, choices: ["39 centimeters", "24 centimeters", "17.4 centimeters", "15 centimeters"], answer: 0,
      why: ["2.4(10) + 15 = 24 + 15 = 39.", "24 is only the growth over 10 weeks; add the starting 15.", "This puts in x = 1 instead of 10.", "15 is the predicted height at planting (x = 0)."] },
    { skill: "one-variable-data", lvl: "Medium", stem: "A data set of 8 numbers has a mean of 15. When a ninth number, 42, is added, what is the mean of the 9 numbers?", num: 18,
      exp: "The 8 numbers add to 8 × 15 = 120. With 42 the sum is 162, and 162 ÷ 9 = 18." },
    { skill: "probability", lvl: "Medium", stem: `The table shows the members of two school clubs by grade. No student is in both clubs.${table}If one grade 11 student from these clubs is chosen at random, what is the probability that the student is in the chess club?`, choices: ["9/14", "3/10", "3/5", "5/14"], answer: 0,
      why: ["Only grade 11 students count: 18 of the 28 are in chess, and 18/28 = 9/14.", "This divides by all 60 students.", "This divides by the 30 chess club members.", "5/14 is 10/28, the chance a grade 11 student is in the debate club, not chess."] },
    { skill: "sample-statistics-and-margin-of-error", lvl: "Hard", stem: "A random sample of 400 residents of a city found that 62% support a new bus route, with a margin of error of 4.5%. Which conclusion is best supported?", choices: ["It is plausible that between 57.5% and 66.5% of the city's residents support the route.", "Exactly 62% of the city's residents support the route.", "It is plausible that between 57.5% and 66.5% of residents of the whole state support the route.", "A random sample of 800 residents would have a larger margin of error."], answer: 0,
      why: ["The estimate is 62% ± 4.5% for the population the sample came from: the city.", "A sample gives an estimate, not an exact value.", "The sample was drawn from the city only, so it can't speak for the state.", "Larger random samples give smaller margins of error."] },
    { skill: "studies-and-experiments", lvl: "Hard", stem: "Researchers chose 300 adults at random from a city and randomly assigned half of them to take a 20-minute walk each evening. After 8 weeks, the walking group reported falling asleep faster, on average, than the other group. Which conclusion is best supported?", choices: ["Evening walks likely help adults in that city fall asleep faster.", "Evening walks likely help all adults everywhere fall asleep faster.", "No conclusion about cause can be made, because the study was not a survey.", "Falling asleep quickly makes adults more likely to go for walks."], answer: 0,
      why: ["Random assignment supports cause and effect, and random selection lets the result apply to the city's adults.", "The sample came from one city, so the result applies to that city.", "Random assignment is exactly what lets a study show cause.", "The researchers assigned the walking, so the walking came first."] },
    { skill: "ratios-rates-and-units", lvl: "Hard", stem: "Pump A can fill a tank in 6 hours. Pump B can fill the same tank in 3 hours. How many hours will it take to fill the empty tank if both pumps work together?", num: 2,
      exp: "Pump A fills 1/6 of the tank per hour and pump B fills 1/3. Together: 1/6 + 2/6 = 1/2 of the tank per hour, so 2 hours." }
  ]
};
