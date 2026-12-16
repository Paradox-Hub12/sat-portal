// Chapter: Scatterplots, lines of fit and residuals (Math, Unit 3: Problem-Solving and Data Analysis, chapter 5). Drawn by assets/chapter.js.
// All wording and examples are original to this site.
const M = (s) => `<span class="ls-math">${s}</span>`;

module.exports = {
  h1: "Scatterplots, lines of fit and residuals",
  unit: "Math · Unit 3: Problem-Solving and Data Analysis · Chapter 5",
  minutes: 12,
  lesson: "two-variable-data",
  next: ["probability-and-two-way-tables", "Probability and two-way tables"],
  intro: "A scatterplot shows how two things move together. The SAT asks you to describe that pattern, use a line of fit to predict, read what the slope means, and say how far a real point sits from the line.",
  inShort: [
    "Describe a scatterplot by direction (positive or negative), form (linear or curved) and strength (tight or loose).",
    "A line of fit predicts: plug in x. Its slope is the predicted change in y for each 1-unit increase in x.",
    "Residual = actual − predicted. A point above the line has a positive residual; below, negative."
  ],
  keys: [
    { big: "↗ ↘", t: "Direction", d: "Up to the right is positive, down is negative." },
    { big: "slope", t: "Predicted change", d: "Per 1 unit of x, in the units of y." },
    { big: "y − ŷ", t: "Residual", d: "Actual minus predicted." }
  ],
  sections: [
    {
      id: "read", title: "Reading a scatterplot",
      short: "Look for direction, form and strength, and spot any point far from the rest.",
      body: `<p>If the points rise from left to right, the association is <b>positive</b>; if they fall, it is <b>negative</b>. If they hug a straight line, the association is <b>strong and linear</b>; if they form a loose cloud, it is weak. A curve that bends upward faster and faster suggests a nonlinear (often exponential) pattern.</p>
<p>Association is not cause. Two things can rise together because a third thing drives both.</p>`
    },
    {
      id: "fit", title: "Lines of fit and what the numbers mean",
      short: "Plug in to predict. Slope is the rate; the y-intercept is the predicted value at x = 0.",
      body: `<p>Suppose a line of fit for plant height ${M("y")} (cm) after ${M("x")} weeks is ${M("y = 3.2x + 10")}.</p>
<ul><li>Prediction at week 6: ${M("3.2(6) + 10 = 29.2")} cm.</li>
<li>Slope 3.2: each additional week, the plant is predicted to grow about 3.2 cm.</li>
<li>Intercept 10: the predicted height at week 0.</li></ul>
<p>Say \"predicted\" or \"about\": a line of fit describes the trend, not every point.</p>`,
      trap: { title: "Trap: reading too much into the line", html: `<p>Predicting far outside the data (week 60 for data from weeks 1 to 10) is risky, and the slope never means \"every plant grows exactly 3.2 cm\". <span class="ch-no">Wrong:</span> \"the plant grows 3.2 cm per week.\" <span class="ch-yes">Right:</span> \"predicted to grow about 3.2 cm per week.\"</p>` }
    },
    {
      id: "residual", title: "Residuals",
      short: "Residual = actual − predicted. Positive means the point is above the line.",
      body: `<p>A residual says how far a real point is from the line, measured straight up or down.</p>`,
      lab: { type: "steps", title: "Residual walkthrough",
        intro: "Model y = 3.2x + 10. Step through two points.",
        sets: [
          { name: "Point (5, 30)", steps: [
            ["Predicted: 3.2(5) + 10 = 26", "Now compare with the actual y, 30."],
            ["Residual = 30 − 26 = 4", "Positive: the point sits 4 cm above the line."]] },
          { name: "Point (8, 33)", steps: [
            ["Predicted: 3.2(8) + 10 = 35.6", "Now compare with the actual y, 33."],
            ["Residual = 33 − 35.6 = −2.6", "Negative: the point sits 2.6 cm below the line."]] }
        ] }
    },
    {
      id: "model", title: "Linear or exponential?",
      short: "Equal differences mean linear; equal ratios mean exponential.",
      body: `<p>Check the y-values at equal x-steps. If they go 5, 9, 13, 17, the differences are all 4, so a line fits. If they go 5, 10, 20, 40, each value doubles, so ${M("y = 5(2)ˣ")} fits.</p>`,
      worked: { title: "Worked example: choosing a model",
        stem: "A table shows x = 0, 1, 2, 3 and y = 300, 270, 243, 218.7. Which kind of model fits?",
        steps: [
          ["Differences.", "−30, −27, −24.3: not equal, so not linear."],
          ["Ratios.", "270/300 = 0.9, 243/270 = 0.9, 218.7/243 = 0.9."],
          ["Model.", "Exponential decay: y = 300(0.9)ˣ."]] }
    }
  ],
  check: [
    { lvl: "Easy", stem: "A line of fit for a data set is y = 0.8x + 12. What is the predicted value of y when x = 20?", num: 28,
      exp: "0.8(20) + 12 = 16 + 12 = 28." },
    { lvl: "Easy", stem: "In a scatterplot, the points fall steadily from upper left to lower right and lie close to a straight line. Which describes the association?", choices: ["Strong negative linear", "Strong positive linear", "Weak negative linear", "No association"], answer: 0,
      why: ["Falling to the right is negative, and points close to a line make it strong.", "Positive would rise to the right.", "The points lie close to the line, so it is strong.", "There is a clear pattern."] },
    { lvl: "Medium", stem: "A line of fit is y = 1.5x + 4. One data point is (10, 21). What is the residual for this point?", num: 2,
      exp: "Predicted: 1.5(10) + 4 = 19. Residual: 21 − 19 = 2." },
    { lvl: "Medium", stem: "A model for a town's monthly water use y (thousand gallons) based on average temperature x (°F) is y = 12.5x − 300. What does 12.5 mean?", choices: ["For each 1°F increase, predicted monthly water use increases by about 12.5 thousand gallons.", "When the average temperature is 0°F, the predicted monthly water use is about 12.5 thousand gallons.", "Each degree causes exactly 12.5 thousand more gallons to be used.", "For each 1,000-gallon increase in monthly water use, the predicted average temperature increases by about 12.5°F."], answer: 0,
      why: ["The slope is the predicted change in y per 1-unit change in x.", "That would be the y-intercept, which here is −300.", "A model predicts; it doesn't say every month changes exactly that much.", "That swaps the two variables."] },
    { lvl: "Medium", stem: "A data point lies below the line of fit. Which must be true about its residual?", choices: ["It is negative.", "It is positive.", "It is zero.", "It is larger than the slope."], answer: 0,
      why: ["Below the line means actual is less than predicted, so actual − predicted < 0.", "Positive residuals belong to points above the line.", "Only points on the line have a residual of 0.", "The residual and the slope aren't compared this way."] },
    { lvl: "Hard", stem: "For x = 0, 1, 2, 3, 4, the values of y are 64, 96, 144, 216, 324. Which equation fits the data exactly?", choices: ["y = 64(1.5)ˣ", "y = 32x + 64", "y = 64(0.5)ˣ", "y = 96(1.5)ˣ"], answer: 0,
      why: ["It is 64 at x = 0, and each value is 1.5 times the one before: 96/64 = 144/96 = 1.5.", "That gives 64, 96, 128, ...; the differences here are 32, 48, 72, 108, not equal.", "A factor of 0.5 halves each value. Each value here is 50% more than the one before, so the factor is 1 + 0.5 = 1.5.", "That gives 96 at x = 0, but y is 64 there; 96 is the value at x = 1."] }
  ],
  takeaway: "Describe a scatterplot by direction, form and strength. Use the line of fit to predict, read its slope as a predicted rate, and find residuals as actual minus predicted. Equal differences mean linear; equal ratios mean exponential."
};
