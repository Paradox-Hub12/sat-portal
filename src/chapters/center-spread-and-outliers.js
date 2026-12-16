// Chapter: Center, spread and outliers (Math, Unit 3: Problem-Solving and Data Analysis, chapter 4). Drawn by assets/chapter.js.
// All wording and examples are original to this site.
const M = (s) => `<span class="ls-math">${s}</span>`;

module.exports = {
  h1: "Center, spread and outliers",
  unit: "Math · Unit 3: Problem-Solving and Data Analysis · Chapter 4",
  minutes: 12,
  lesson: "one-variable-data",
  next: ["scatterplots-and-residuals", "Scatterplots, lines of fit and residuals"],
  intro: "The SAT rarely asks you to compute a standard deviation, but it often asks how the mean, median or spread would change. This chapter builds the intuition for those questions.",
  inShort: [
    "Mean = sum ÷ count. Median = middle value when sorted (average the two middle values if the count is even).",
    "An outlier pulls the mean toward it but barely moves the median.",
    "Range and standard deviation measure spread. Adding the same number to every value doesn't change the spread."
  ],
  keys: [
    { big: "sum ÷ n", t: "Mean", d: "Total = mean × count. Use it to work backward." },
    { big: "middle", t: "Median", d: "Resistant to outliers." },
    { big: "+ k: same SD", t: "Shifting data", d: "Shifts change center, not spread." }
  ],
  sections: [
    {
      id: "center", title: "Mean, median and mode",
      short: "Sort the data for the median. Use total = mean × count to work backward.",
      body: `<p>For 7, 2, 9, 4, 11, 3: sorted, 2, 3, 4, 7, 9, 11. The median is ${M("(4 + 7)/2 = 5.5")} and the mean is ${M("36/6 = 6")}.</p>
<p><b>Working backward:</b> if 6 numbers have a mean of 14, they add to 84. If one is removed and the other 5 have a mean of 12 (sum 60), the removed number was ${M("84 − 60 = 24")}.</p>`,
      lab: { type: "steps", title: "Data walkthrough",
        intro: "Step through each one.",
        sets: [
          { name: "Frequency table", steps: [
            ["Values 1, 2, 3, 4 with frequencies 3, 5, 8, 4", "There are 3 + 5 + 8 + 4 = 20 values."],
            ["Sum = 1·3 + 2·5 + 3·8 + 4·4 = 53", "Multiply each value by how often it appears."],
            ["Mean = 53 / 20 = 2.65", "Divide by 20, not by 4."],
            ["Median: 10th and 11th values are both 3", "Count up: 3 ones, 5 twos (8 so far), then the threes."]] },
          { name: "Outlier", steps: [
            ["12, 14, 15, 15, 16, 48", "Mean = 120/6 = 20. Median = 15."],
            ["Remove 48: 12, 14, 15, 15, 16", "Mean = 72/5 = 14.4. Median = 15."],
            ["Mean dropped 5.6; median didn't move", "The outlier was pulling the mean up."]] }
        ] }
    },
    {
      id: "spread", title: "Spread",
      short: "Range is max − min. Standard deviation is roughly the typical distance from the mean.",
      body: `<ul><li>Data bunched close to the mean has a <b>small</b> standard deviation; spread-out data has a <b>large</b> one.</li>
<li>Adding the same number to every value shifts the mean and median but leaves the range and standard deviation unchanged.</li>
<li>Multiplying every value by a positive number k multiplies the mean, median, range and standard deviation by k.</li></ul>
<p>On a dot plot or histogram, compare spreads by eye: which set has more values far from its center?</p>`,
      trap: { title: "Trap: same mean, same data?", html: `<p>Two classes can both average 78 while one has scores from 70 to 86 and the other from 55 to 98. Same center, very different spread.</p>` }
    },
    {
      id: "outliers", title: "Outliers and which measure to use",
      short: "With outliers or skewed data, the median describes a typical value better than the mean.",
      body: `<p>Home prices, incomes and wait times often have a few very large values. Those pull the mean up, so the median is the better \"typical\" value. When a question asks which measure changes more when an outlier is removed, it is almost always the mean.</p>`,
      worked: { title: "Worked example: removing a value",
        stem: "The data set 12, 15, 15, 18, 20, 95 has its largest value removed. What happens to the mean and median?",
        steps: [
          ["Before.", "Mean = 175/6 ≈ 29.2. Median = (15 + 18)/2 = 16.5."],
          ["After.", "Mean = 80/5 = 16. Median = 15."],
          ["Compare.", "The mean drops about 13; the median drops 1.5. The mean decreases more."]] }
    }
  ],
  check: [
    { lvl: "Easy", stem: "What is the median of the data set 8, 3, 12, 5, 10, 6?", num: 7,
      exp: "Sorted: 3, 5, 6, 8, 10, 12. The middle two are 6 and 8, so the median is 7." },
    { lvl: "Easy", stem: "Every value in a data set is increased by 5. What happens to the standard deviation?", choices: ["It stays the same.", "It increases by 5.", "It is multiplied by 5.", "It decreases by 5."], answer: 0,
      why: ["Every value moves the same amount, so the distances between them don't change.", "The mean increases by 5, but the spread doesn't.", "That would happen if every value were multiplied by 5.", "Spread can't shrink when values all move together."] },
    { lvl: "Medium", stem: "A data set has values 1, 2, 3 and 4 with frequencies 2, 6, 7 and 5. What is the mean?", num: 2.75,
      exp: "There are 20 values with sum 2 + 12 + 21 + 20 = 55. 55 ÷ 20 = 2.75." },
    { lvl: "Medium", stem: "Two bakeries both sell a mean of 120 loaves a day. Over one month, bakery A's daily sales range from 112 to 131 loaves, and bakery B's from 85 to 160. Which statement is best supported?", choices: ["Bakery B's daily sales likely have a larger standard deviation.", "Bakery A's daily sales likely have a larger standard deviation.", "The bakeries have the same median daily sales.", "Bakery B was open on more days than bakery A."], answer: 0,
      why: ["Bakery B's sales are spread over a much wider range.", "Bakery A's sales are packed into a narrower range.", "Equal means don't make the medians equal.", "Nothing tells us how many days each bakery was open."] },
    { lvl: "Medium", stem: "Data set: 22, 25, 25, 28, 30, 110. If 110 is removed, which statement is true?", choices: ["The mean decreases more than the median.", "The median decreases more than the mean.", "Neither the mean nor the median changes.", "The mean increases."], answer: 0,
      why: ["Mean goes from 40 to 26; median from 26.5 to 25.", "The median barely moves.", "Removing a value that far from the rest changes the mean.", "Removing the largest value can only lower the mean."] },
    { lvl: "Hard", stem: "The mean of 7 numbers is 15. When one number is removed, the mean of the remaining 6 numbers is 13. What number was removed?", num: 27,
      exp: "Total before: 7 × 15 = 105. Total after: 6 × 13 = 78. Removed: 105 − 78 = 27." }
  ],
  takeaway: "Find the median by sorting, use total = mean × count to work backward, and remember that outliers move the mean far more than the median. Shifting every value changes the center but not the spread."
};
