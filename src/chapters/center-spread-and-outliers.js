// Chapter: Center, spread and outliers (Math, Unit 3: Problem-Solving and Data Analysis, chapter 4). Drawn by assets/chapter.js.
// All wording and examples are original to this site.
const M = (s) => `<span class="ls-math">${s}</span>`;

module.exports = {
  h1: "Center, spread and outliers",
  unit: "Math · Unit 3: Problem-Solving and Data Analysis · Chapter 4",
  minutes: 17,
  lesson: "one-variable-data",
  next: ["scatterplots-and-residuals", "Scatterplots, lines of fit and residuals"],
  intro: "The SAT rarely asks you to compute a standard deviation, but it often asks how the mean, median or spread would change, or which of two data sets is more spread out. This chapter builds the intuition for those questions, shows how to read the common data displays, and gives you the shortcuts for working backward from a mean.",
  inShort: [
    "Mean = sum ÷ count. Median = middle value when sorted (average the two middle values if the count is even).",
    "An outlier pulls the mean toward it but barely moves the median.",
    "Range, interquartile range and standard deviation measure spread.",
    "Adding the same number to every value doesn't change the spread. Multiplying every value by k multiplies the spread by k.",
    "In data with a long tail to the right, the mean is bigger than the median."
  ],
  keys: [
    { big: "sum ÷ n", t: "Mean", d: "Total = mean × count. Use it to work backward." },
    { big: "middle", t: "Median", d: "Resistant to outliers." },
    { big: "+ k: same SD", t: "Shifting data", d: "Shifts change center, not spread." }
  ],
  sections: [
    {
      id: "why", title: "Two questions about any data set",
      short: "Where is the middle? How spread out is it? Center and spread answer those.",
      body: `<p>A list of numbers, such as the daily high temperatures for a month, is hard to take in all at once. Statistics boils it down to two ideas. <b>Center</b> answers \"what is a typical value?\" <b>Spread</b> answers \"how much do the values vary?\"</p>
<p>Two towns might both have a typical July high of 28°C. In one, every day is between 26° and 30°; in the other, days swing from 18° to 38°. Same center, very different spread, and very different packing lists.</p>
<p>The SAT tests these ideas more with reasoning than with arithmetic: which measure changes, which set is more spread out, what a display shows. Knowing what each measure <i>means</i> matters more than any formula.</p>`
    },
    {
      id: "center", title: "Mean, median and mode",
      short: "Sort the data for the median. Use total = mean × count to work backward.",
      body: `<p>The <b>mean</b> is the sum divided by the count. Think of it as the value everyone would have if the total were shared out equally. The <b>median</b> is the middle value once the data is sorted; with an even count, it's the average of the two middle values. The <b>mode</b> is the most common value.</p>
<p>For 7, 2, 9, 4, 11, 3: sorted, 2, 3, 4, 7, 9, 11. The median is ${M("(4 + 7)/2 = 5.5")} and the mean is ${M("36/6 = 6")}.</p>
<p><b>Working backward:</b> the mean gives you the total, since ${M("sum = mean × count")}. If 6 numbers have a mean of 14, they add to 84. If one is removed and the other 5 have a mean of 12 (sum 60), the removed number was ${M("84 − 60 = 24")}. This one trick solves most \"missing value\" and \"new score\" questions.</p>`,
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
      id: "displays", title: "Reading data displays",
      short: "Dot plots and frequency tables show every value. Histograms group values into bins. Box plots show five numbers.",
      body: `<ul><li><b>Dot plots and frequency tables</b> show how many times each value appears. Treat them like the frequency-table walkthrough above: multiply for the sum, and count up to the middle position for the median.</li>
<li><b>Histograms</b> group values into bars, like 10 to 20 and 20 to 30. You can find which bar holds the median by counting, but not the exact value.</li>
<li><b>Box plots</b> show five numbers: minimum, first quartile (Q1), median, third quartile (Q3) and maximum. The box covers the middle half of the data. Its width, ${M("Q3 − Q1")}, is the <b>interquartile range</b> (IQR).</li></ul>
<p>For a box plot with Q1 = 40 and Q3 = 65, the middle half of the data lies between 40 and 65, and the IQR is 25. A box plot doesn't show the mean.</p>`
    },
    {
      id: "spread", title: "Spread",
      short: "Range is max − min. Standard deviation is roughly the typical distance from the mean.",
      body: `<ul><li><b>Range</b> is the maximum minus the minimum. It's quick, but one extreme value can blow it up.</li>
<li><b>IQR</b> is the range of the middle half. Like the median, it ignores the extremes.</li>
<li><b>Standard deviation</b> (SD) is roughly the typical distance of values from the mean. Data bunched close to the mean has a <b>small</b> SD; spread-out data has a <b>large</b> one. You will almost never calculate it; you compare it.</li></ul>
<p>Two rules about changing every value: adding the same number to every value shifts the mean and median but leaves the range, IQR and SD unchanged. Multiplying every value by a positive number ${M("k")} multiplies the mean, median, range and SD by ${M("k")}.</p>
<p>On a dot plot or histogram, compare spreads by eye: which set has more values far from its center? Tall in the middle with short tails means a small SD.</p>`,
      trap: { title: "Trap: same mean, same data?", html: `<p>Two classes can both average 78 while one has scores from 70 to 86 and the other from 55 to 98. Same center, very different spread.</p>` }
    },
    {
      id: "outliers", title: "Outliers, skew and which measure to use",
      short: "With outliers or skewed data, the median describes a typical value better than the mean.",
      body: `<p>An <b>outlier</b> is a value far from the rest. Because the mean uses every value's size, an outlier drags it along. The median uses only position, so it barely moves.</p>
<p>Home prices, incomes and wait times often have a few very large values, giving a long tail to the right (<b>skewed right</b>). Those pull the mean above the median, so the median is the better \"typical\" value. A long tail to the left pulls the mean below the median. When a question asks which measure changes more when an outlier is removed, it is almost always the mean.</p>`,
      worked: { title: "Worked example: removing a value",
        stem: "The data set 12, 15, 15, 18, 20, 95 has its largest value removed. What happens to the mean and median?",
        steps: [
          ["Before.", "Mean = 175/6 ≈ 29.2. Median = (15 + 18)/2 = 16.5."],
          ["After.", "Mean = 80/5 = 16. Median = 15."],
          ["Compare.", "The mean drops about 13; the median drops 1.5. The mean decreases more."]] }
    },
    {
      id: "sat", title: "How the SAT makes it harder",
      short: "Changes to the data, two displays to compare, and missing values to find.",
      body: `<ul><li><b>\"What happens if…\"</b> A value is added, removed or changed. Ask: does it change the total (mean)? Does it change the middle position (median)? Does it move values away from or toward the center (SD)?</li>
<li><b>Comparing two sets.</b> Two dot plots or histograms side by side, and four statements about their means, medians and spreads. Check each one quickly; usually one is clearly supported and the rest are not.</li>
<li><b>Missing values.</b> \"The mean of five scores is 82. Four are 78, 85, 90 and 74. What's the fifth?\" Total 410, known 327, missing 83.</li>
<li><b>Even counts.</b> The median of an even-sized set averages the two middle values, which may not be in the data at all.</li>
<li><b>Weighted means.</b> Combining two groups of different sizes: add the totals, not the means.</li></ul>`
    },
    {
      id: "timing", title: "Timing and Desmos",
      short: "Reason first; most questions need no arithmetic. Desmos has mean, median and stdev built in.",
      body: `<p>Many data questions can be answered without calculating anything: an outlier removed lowers the mean more than the median; values added near the center shrink the SD. Ask what changes before you compute.</p>
<p>When you do need numbers, Desmos can help. Type a list like ${M("L = [12, 15, 15, 18, 20, 95]")} and then ${M("mean(L)")}, ${M("median(L)")} or ${M("stdev(L)")}. For a frequency table, it's usually faster to multiply by hand than to type every repeated value.</p>`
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
      exp: "Total before: 7 × 15 = 105. Total after: 6 × 13 = 78. Removed: 105 − 78 = 27." },
    { lvl: "Medium", stem: "A box plot of a data set shows a minimum of 12, a first quartile of 18, a median of 24, a third quartile of 31 and a maximum of 45. What is the interquartile range of the data set?", num: 13,
      exp: "IQR = Q3 − Q1 = 31 − 18 = 13. (33, the range, is a common slip.)" },
    { lvl: "Hard", stem: "A data set has 9 different positive integers. The largest value is increased by 20, and all other values stay the same. Which statement must be true?", choices: ["The mean increases and the median stays the same.", "Both the mean and the median increase.", "The median increases and the mean stays the same.", "The standard deviation decreases."], answer: 0,
      why: ["The total rises by 20, so the mean rises by 20/9. The middle (5th) value doesn't change.", "The 5th value in order is still the same number, so the median can't change.", "This reverses the two measures.", "The largest value moves farther from the center, so the spread grows."] }
  ],
  takeaway: "Find the median by sorting, use total = mean × count to work backward, and remember that outliers and skew move the mean far more than the median. Shifting every value changes the center but not the spread; scaling changes both."
};
