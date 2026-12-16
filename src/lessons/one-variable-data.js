// Lesson: One-variable data (Problem-Solving and Data Analysis). Drawn by assets/lesson.js; built by tools/build-pages.js.
// `answer` is the index of the right choice as written; the page moves it to a random, balanced position on every visit.
const M = (s) => `<span class="ls-math">${s}</span>`;
const freq = (h, rows) => `<div class="ls-scroll"><table class="ls-dtable"><tr><th>${h[0]}</th><th>${h[1]}</th></tr>${rows.map(([a, b]) => `<tr><td>${a}</td><td>${b}</td></tr>`).join("")}</table></div>`;

module.exports = {
  h1: "One-variable data: center, spread and outliers",
  intro: "SAT data questions ask what's typical and how spread out a set of numbers is. Learn mean, median and range, how an outlier pulls the mean, what standard deviation measures, and how to read dot plots and frequency tables.",
  hook: { stem: "A student's first five quiz scores are 82, 88, 90, 94 and 96. The sixth score is 40. Compared with the first five scores, how do the mean and median of all six scores change?",
    choices: ["The mean drops much more than the median.", "The median drops much more than the mean.", "They drop by the same amount.", "Neither one changes."], answer: 0,
    why: ["The mean goes from 90 to 81.7 (a drop of about 8). The median goes from 90 to 89 (a drop of 1). One extreme value pulls the mean a lot and the median only a little.", "The median only moves to the next middle value, 89. The mean feels every point's full size.", "The mean uses every value's size; the median only uses the order. They react very differently.", "Any new value changes the mean, and this one also shifts the middle."] },
  basics: [
    { title: "Mean: the balance point",
      html: "<p>The <b>mean</b> (average) is the sum of the values divided by how many there are.</p><p class=\"ls-big\">mean = sum ÷ count</p><p>Turn it around when a value is missing: <b>sum = mean × count</b>. If 5 numbers have a mean of 12, they add up to 60.</p><p class=\"ls-muted ls-small\">Move the slider to move the larger dot. The solid gray line (mean) moves every time; the dashed median line moves only when the order changes.</p>",
      visual: { scene: "dots", data: [4, 6, 7, 7, 9, 12], alt: "Dot plot with a movable value", start: { x: 10 } },
      check: { stem: "The mean of five numbers is 12. Four of them are 10, 14, 9 and 15. What is the fifth number?", choices: ["12", "60", "48", "9.6"], answer: 0,
        why: ["The five numbers add to 5 × 12 = 60. The four known ones add to 48, so the fifth is 12.", "60 is the total of all five.", "48 is the total of the four known numbers.", "This divides the four-number total, 48, by 5. Use sum = mean × count instead."] } },
    { title: "Median: the middle value",
      html: "<p>The <b>median</b> is the middle value once the data is <b>in order</b>.</p><ul><li>Odd count: the one in the middle. (3, 5, <b>8</b>, 9, 20) → 8.</li><li>Even count: the mean of the two middle values. (3, 5, <b>6, 9</b>, 11, 14) → 7.5.</li></ul><p>Always sort first. For n values in order, the median is at position (n + 1) ÷ 2.</p>",
      check: { stem: "What is the median of 5, 14, 3, 9, 11, 6?", choices: ["7.5", "8", "6", "11"], answer: 0,
        why: ["In order: 3, 5, 6, 9, 11, 14. The middle two are 6 and 9, and their mean is 7.5.", "8 is the mean (48 ÷ 6), not the median.", "This uses the middle of the unsorted list. Sort first.", "11 is the range (14 − 3)."] } },
    { title: "Spread: range and standard deviation",
      html: "<p><b>Range</b> = largest − smallest. Quick, but it only uses two values.</p><p><b>Standard deviation</b> measures how far values typically are from the mean. You won't need to calculate it on the SAT, only compare it:</p><ul><li>Values bunched close to the mean → <b>small</b> standard deviation.</li><li>Values spread far from the mean → <b>large</b> standard deviation.</li></ul>",
      visual: '<div class="ls-vis"><div class="ls-box"><b>Set A:</b> 48, 49, 50, 51, 52 → bunched near 50 → small spread</div><div class="ls-box"><b>Set B:</b> 30, 40, 50, 60, 70 → far from 50 → large spread</div><p class="ls-muted ls-small" style="margin:0">Same mean (50), very different standard deviations.</p></div>',
      check: { stem: "Set A is 10, 10, 10, 10. Set B is 4, 8, 12, 16. Which has the larger standard deviation?", choices: ["Set B", "Set A", "They're equal because both have mean 10", "They're equal because both have 4 values"], answer: 0,
        why: ["Set B's values sit 2 to 6 away from the mean of 10. Set A's are all exactly 10, so its standard deviation is 0.", "Set A has no spread at all: every value equals the mean.", "Equal means don't mean equal spread.", "The number of values doesn't decide the spread."] } },
    { title: "Outliers pull the mean",
      html: "<p>An <b>outlier</b> is a value far from the rest. It pulls the <b>mean</b> toward it, but barely moves the <b>median</b>.</p><p>So when data has an outlier or is <b>skewed</b> (a long tail on one side), the median describes a typical value better. In a set with a long tail to the right, like incomes, the mean is bigger than the median.</p>",
      check: { stem: "The data set 12, 13, 14, 15, 95 has an outlier. If 95 is removed, what happens?", choices: ["The mean decreases a lot; the median decreases slightly.", "The median decreases a lot; the mean decreases slightly.", "Both decrease by the same amount.", "The mean increases."], answer: 0,
        why: ["The mean drops from 29.8 to 13.5. The median drops from 14 to 13.5.", "It's the other way around: the median hardly moves.", "The outlier affects the mean far more.", "Removing a large value lowers the mean."] } },
    { title: "Reading dot plots and frequency tables",
      html: "<p>A <b>frequency table</b> tells how many times each value occurs. Don't treat the frequencies as data values.</p>" + freq(["Number of pets", "Students"], [[0, 4], [1, 6], [2, 7], [3, 3]]) + "<p>This is 4 + 6 + 7 + 3 = <b>20</b> students. Total pets = 0(4) + 1(6) + 2(7) + 3(3) = 29, so the mean is 29 ÷ 20 = 1.45. For the median, count to the 10th and 11th values.</p>",
      check: { stem: "Using the table, how many students have at least 2 pets?", choices: ["10", "7", "3", "17"], answer: 0,
        why: ["At least 2 means 2 or 3 pets: 7 + 3 = 10 students.", "7 is only the students with exactly 2 pets.", "3 is only the students with 3 pets.", "17 adds 4 + 6 + 7: everyone with 2 or fewer pets."] } }
  ],
  glossary: [
    ["Mean", "The sum of the values divided by the number of values."], ["Median", "The middle value of the ordered data (or the mean of the two middle values)."],
    ["Mode", "The value that appears most often."], ["Range", "Largest value minus smallest value."],
    ["Standard deviation", "A measure of how far values typically are from the mean. Bigger means more spread out."], ["Outlier", "A value much larger or smaller than the rest."],
    ["Skewed", "Having a long tail on one side; the mean is pulled toward the tail."], ["Frequency", "How many times a value occurs."],
    ["Dot plot / histogram", "Graphs that show how often each value (or range of values) occurs."]
  ],
  practice: { type: "explore", label: "Move it", title: "Practice: move the data", scene: "dots", data: [4, 6, 7, 7, 9, 12], alt: "Dot plot with a movable value", start: { x: 15 },
    intro: "<p>The data set is <b>4, 6, 7, 7, 9, 12</b> plus one value you control (the larger dot). Use the slider to meet each challenge.</p>",
    targets: [{ want: { mean: 8 }, tol: 1e-6, txt: "Make the mean exactly 8." },
      { want: { range: 20 }, txt: "Make the range 20." },
      { want: { mean: 7, med: 7 }, tol: 1e-6, txt: "Make the mean and the median both equal 7." }],
    done: "One value can drag the mean anywhere, but the median only moves to the next middle value." },
  worked: { stem: "The table shows how many pets each of 20 students has. What is the median number of pets?" + freq(["Number of pets", "Students"], [[0, 4], [1, 6], [2, 7], [3, 3]]),
    choices: ["1.5", "2", "1", "1.45"], answer: 0,
    steps: [["Count the values.", "4 + 6 + 7 + 3 = 20 values, so the median is the mean of the 10th and 11th values."],
      ["Count up through the table.", "Values 1–4 are 0. Values 5–10 are 1. Values 11–17 are 2."],
      ["Find the two middle values.", "The 10th value is 1 and the 11th value is 2."],
      ["The median is (1 + 2) ÷ 2 = 1.5.", "", "reveal"],
      ["Why the traps fail.", "2 is the most common value (the mode). 1 is only the 10th value. 1.45 is the mean.", "eliminate"]] },
  yourTurnIntro: "Your turn.",
  yourTurn: [
    { type: "fill", stem: "Data set: 2, 5, 9, 9, 15.",
      rows: [{ pre: "Mean =", label: "Mean", answer: 8, hint: "2 + 5 + 9 + 9 + 15 = 40. Divide by 5.", ok: "Mean 8." },
        { pre: "Median =", label: "Median", answer: 9, hint: "It's already in order. Which value is in the middle?", ok: "Median 9." },
        { pre: "Range =", label: "Range", answer: 13, hint: "Largest minus smallest.", ok: "Range 13." }],
      done: "Mean 8, median 9, range 13." },
    { type: "mc", stem: "Now compare spread.", q: { stem: "Two classes took the same quiz. Both had a mean of 75. In class X most scores were between 70 and 80. In class Y, scores ranged from 40 to 100 and were spread across that range. Which is true?",
      choices: ["Class Y has the larger standard deviation.", "Class X has the larger standard deviation.", "The standard deviations are equal because the means are equal.", "You can't compare spread without every score."], answer: 0,
      why: ["Class Y's scores are much farther from 75, so its standard deviation is larger.", "Class X's scores are bunched near the mean, so its spread is smaller.", "Equal means say nothing about spread.", "The description is enough to compare which is more spread out."] } }
  ],
  checks: [
    { stem: "What is the median of 11, 4, 8, 15, 6?", choices: ["8", "8.8", "11", "4"], answer: 0,
      why: ["In order: 4, 6, 8, 11, 15. The middle value is 8.", "8.8 is the mean.", "11 is the 4th value in order, one past the middle.", "4 is the smallest value."] },
    { stem: "The mean of 8 numbers is 15. A ninth number is added and the mean becomes 16. What is the ninth number?", choices: ["24", "16", "1", "31"], answer: 0,
      why: ["Old sum 8 × 15 = 120, new sum 9 × 16 = 144. The new number is 144 − 120 = 24.", "16 is the new mean. To raise the mean, the new value must be bigger than 16.", "1 is how much the mean changed.", "This adds 15 and 16."] },
    { stem: "Every value in a data set is increased by 5. What happens to the mean and the standard deviation?", choices: ["The mean increases by 5; the standard deviation stays the same.", "Both increase by 5.", "The mean stays the same; the standard deviation increases by 5.", "Neither changes."], answer: 0,
      why: ["Everything shifts together, so the center moves up 5 but the distances between values don't change.", "Spread measures distances between values, and those don't change.", "The center moves when every value moves.", "The mean must go up when every value goes up."] }
  ],
  drill: [
    { skill: "Mean", lvl: "Easy", stem: "What is the mean of 6, 9, 10 and 15?", answer: 10, exp: "(6 + 9 + 10 + 15) ÷ 4 = 40 ÷ 4 = 10." },
    { skill: "Median", lvl: "Easy", stem: "What is the median of 7, 2, 12, 9, 4, 10, 1?", choices: ["7", "6.4", "9", "12"], answer: 0, exp: "In order: 1, 2, 4, 7, 9, 10, 12. The middle (4th) value is 7. (6.4 is the mean.)" },
    { skill: "Range", lvl: "Easy", stem: "What is the range of 23, 17, 31, 9, 26?", choices: ["22", "14", "31", "21.2"], answer: 0, exp: "31 − 9 = 22. (21.2 is the mean.)" },
    { skill: "Missing value", lvl: "Medium", stem: `The data set 4, 7, ${M("x")}, 10, 12 has a mean of 8. What is the value of ${M("x")}?`, answer: 7, exp: "Sum = 5 × 8 = 40. The known values add to 33, so x = 7." },
    { skill: "Spread", lvl: "Medium", stem: "Set A is 48, 49, 50, 51, 52. Set B is 30, 40, 50, 60, 70. Which statement is true?", choices: ["Set B has a greater standard deviation than Set A.", "Set A has a greater standard deviation than Set B.", "The sets have equal standard deviations because their means are equal.", "The sets have equal standard deviations because they have the same number of values."], answer: 0, exp: "Both have mean 50, but Set B's values are much farther from 50." },
    { skill: "Frequency table", lvl: "Medium", stem: "The table shows the ratings 20 customers gave a café. What is the median rating?" + freq(["Rating", "Customers"], [[1, 2], [2, 5], [3, 8], [4, 5]]), choices: ["3", "2.8", "2.5", "8"], answer: 0, exp: "20 values: the 10th and 11th. Ratings 1 cover values 1–2, rating 2 covers 3–7, rating 3 covers 8–15. Both middle values are 3. (2.8 is the mean.)" },
    { skill: "Combined mean", lvl: "Medium", stem: "Class A has 20 students with a mean score of 78. Class B has 30 students with a mean score of 88. What is the mean score of all 50 students?", answer: 84, exp: "Total = 20 × 78 + 30 × 88 = 1,560 + 2,640 = 4,200. 4,200 ÷ 50 = 84. (Not 83, the plain average of the two means: class B is bigger.)" },
    { skill: "Outliers", lvl: "Hard", stem: "The prices of 7 houses on a street are listed. Six of the prices are between $300,000 and $360,000, and the seventh is $1,900,000. If the $1,900,000 house is removed from the list, which statement must be true?", choices: ["The mean decreases more than the median.", "The median decreases more than the mean.", "The mean and median decrease by the same amount.", "The range increases."], answer: 0, exp: "The mean drops from more than $528,000 to at most $360,000, a fall of well over $150,000. The median only moves between two of the other six prices, which are all within $60,000 of each other. The range gets smaller." },
    { skill: "Missing value", lvl: "Hard", stem: "The mean of 6 numbers is 20. When one number is removed, the mean of the remaining numbers is 18. What number was removed?", answer: 30, exp: "Sum of 6 = 120. Sum of 5 = 90. Removed number = 120 − 90 = 30." },
    { skill: "Median", lvl: "Hard", stem: "A data set of 9 values has a median of 20. Two more values, 5 and 40, are added. What is the median of the 11 values?", choices: ["20", "22.5", "25", "It cannot be determined."], answer: 0, exp: "The median of 9 values is the 5th in order. Adding one value below 20 and one above 20 makes the old median the 6th of 11: still the middle. So it stays 20." }
  ],
  takeaway: "Mean = sum ÷ count (and sum = mean × count). Median = middle of the sorted list. Outliers pull the mean, not the median. Standard deviation is about spread from the mean: bunched is small, scattered is large.",
  sheet: "<b>One-variable data:</b> sum = mean × count. Sort before finding the median. Outlier → mean moves, median barely. Add a constant to every value: mean shifts, SD same. Frequency tables: count positions."
};
