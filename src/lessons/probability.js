// Lesson: Probability (Problem-Solving and Data Analysis). Drawn by assets/lesson.js; built by tools/build-pages.js.
// `answer` is the index of the right choice as written; the page moves it to a random, balanced position on every visit.
const M = (s) => `<span class="ls-math">${s}</span>`;
const two = (cols, rows) => `<div class="ls-scroll"><table class="ls-dtable"><tr><th></th>${cols.map((c) => `<th>${c}</th>`).join("")}</tr>${rows.map((r) => `<tr><th>${r[0]}</th>${r.slice(1).map((x) => `<td>${x}</td>`).join("")}</tr>`).join("")}</table></div>`;
const SCHOOL = two(["Plays a sport", "No sport", "Total"], [["Grade 10", 45, 55, 100], ["Grade 11", 60, 40, 100], ["Total", 105, 95, 200]]);
const cell = (t, ok, why) => ({ t, ok, why });

module.exports = {
  h1: "Probability and two-way tables",
  intro: "SAT probability is mostly counting: what you want over what's possible. Learn to read two-way tables, handle \"given that\" questions by shrinking the group you count from, use \"not\" and \"or,\" and turn a probability into an expected count.",
  hook: { stem: "The table shows 200 students by grade and whether they play a sport. A student who plays a sport is chosen at random. What is the probability that the student is in grade 10?" + SCHOOL,
    choices: ["45/105", "45/100", "45/200", "105/200"], answer: 0,
    why: ["\"Who plays a sport\" limits the group to 105 students. 45 of them are in grade 10.", "100 is all grade 10 students, but the chosen student must play a sport. The group is the 105 sport players.", "200 is everyone. The question already says the student plays a sport.", "This is the probability that any student plays a sport, not the grade 10 part."] },
  basics: [
    { title: "Probability = what you want ÷ what's possible",
      html: "<p>When every outcome is equally likely:</p><p class=\"ls-big\">P(event) = favorable outcomes ÷ total outcomes</p><p>A probability is between 0 (impossible) and 1 (certain). It can be written as a fraction, a decimal or a percent: 3/10 = 0.3 = 30%.</p><p>A bag with 5 red, 3 blue and 2 green marbles has 10 marbles, so P(blue) = 3/10.</p>",
      visual: '<div class="ls-vis"><div class="ls-flow"><span>5 red ●●●●●</span><span>3 blue ●●●</span><span>2 green ●●</span></div><p class="ls-muted ls-small" style="text-align:center;margin:0">5 red · 3 blue · 2 green → P(blue) = 3 of 10</p></div>',
      check: { stem: "A fair six-sided die is rolled. What is the probability of rolling a number greater than 4?", choices: ["1/3", "1/2", "2/3", "1/6"], answer: 0,
        why: ["Greater than 4 means 5 or 6: 2 of 6 outcomes, which is 1/3.", "That would be 3 outcomes, like 4, 5 and 6. But 4 is not greater than 4.", "That's the probability of 4 or less.", "That's only one outcome, like rolling exactly 5."] } },
    { title: "Two-way tables",
      html: "<p>A <b>two-way table</b> sorts the same people (or things) two ways at once. Each inside cell counts people in <b>both</b> categories; the totals add along rows and columns.</p>" + SCHOOL + "<p>60 students are in grade 11 <b>and</b> play a sport. P(grade 11 and sport) = 60/200 = 0.3.</p>",
      check: { stem: "Using the table, what is the probability that a randomly chosen student does not play a sport?", choices: ["95/200", "55/200", "40/100", "95/105"], answer: 0,
        why: ["95 of the 200 students don't play a sport (the column total).", "55 is only the grade 10 students who don't play.", "40/100 is only grade 11.", "105 is the number who do play, not the total."] } },
    { title: "\"Given that\" shrinks the group",
      html: "<p>A <b>conditional probability</b> tells you something about the chosen person first: \"given that the student is in grade 11,\" \"if a sport player is chosen.\"</p><p>That information <b>shrinks the denominator</b> to just that group. Then count the favorable ones inside it.</p><p class=\"ls-big\">P(sport | grade 11) = 60 ÷ 100</p><p class=\"ls-big\">P(grade 11 | sport) = 60 ÷ 105</p><p>Same numerator, different groups. Read which group the question puts you in.</p>",
      check: { stem: "Using the table, a grade 10 student is chosen at random. What is the probability that the student does not play a sport?", choices: ["0.55", "0.275", "0.579", "0.45"], answer: 0,
        why: ["Given grade 10, the group is 100 students. 55 don't play: 55/100.", "That's 55/200, out of all students. The question puts you in grade 10.", "That's 55/95, the share of non-players who are in grade 10.", "That's the probability a grade 10 student does play."] } },
    { title: "\"Not\" and \"or\"",
      html: "<p><b>Not</b>: P(not A) = 1 − P(A). If P(rain) = 0.35, then P(no rain) = 0.65.</p><p><b>Or</b>: count everything in A or B, but don't count the overlap twice:</p><p class=\"ls-big\">P(A or B) = P(A) + P(B) − P(A and B)</p><p>In a class of 30, 12 play piano, 10 play guitar and 4 play both: 12 + 10 − 4 = 18 play at least one, so P = 18/30.</p>",
      check: { stem: "In a group of 50 people, 20 own a cat, 25 own a dog and 8 own both. What is the probability that a randomly chosen person owns a cat or a dog?", choices: ["37/50", "45/50", "8/50", "13/50"], answer: 0,
        why: ["20 + 25 − 8 = 37 own at least one.", "This counts the 8 people who own both twice.", "8 own both, but \"or\" includes those who own just one.", "13 is the number who own neither."] } },
    { title: "Expected counts",
      html: "<p>A probability also predicts how many times something will happen over many tries:</p><p class=\"ls-big\">expected count = probability × number of tries</p><p>If 15% of items from a machine are defective, out of 400 items you'd expect 0.15 × 400 = 60 defective.</p><p>You can also go the other way: if 3/8 of a jar's marbles are red and there are 15 red, the jar has 15 ÷ (3/8) = 40 marbles.</p>",
      check: { stem: "The probability that a seed sprouts is 0.85. If 240 seeds are planted, about how many are expected to sprout?", choices: ["204", "36", "85", "282"], answer: 0,
        why: ["0.85 × 240 = 204.", "36 is the number expected not to sprout.", "85 is the percent, not the count.", "This divides 240 by 0.85. Multiply instead."] } }
  ],
  glossary: [
    ["Probability", "How likely an event is: favorable outcomes ÷ total outcomes, from 0 to 1."], ["Outcome", "One possible result, like rolling a 3."],
    ["Event", "A set of outcomes you're interested in, like rolling an even number."], ["Two-way table", "A table that counts items by two categories at once."],
    ["Conditional probability", "The probability of A given that B is true: count A inside group B only."], ["Complement", "Not A. P(not A) = 1 − P(A)."],
    ["Or / and", "Or: in at least one of the groups. And: in both."], ["Expected count", "Probability × number of tries."]
  ],
  practice: { type: "tap", label: "Tap", title: "Practice: pick the right numbers", layout: "grid",
    intro: "<p>Use this table for every round. Tap the numbers you'd divide.</p>" + SCHOOL,
    rounds: [
      { prompt: "P(a random student is in grade 11 <b>and</b> plays a sport) = ? ÷ 200. Tap the top number.",
        segments: [cell("Grade 10 · sport: 45", 0, "That's grade 10."), cell("Grade 11 · sport: 60", 1, "Grade 11 and plays a sport: 60 students."), cell("Total · sport: 105", 0, "That's everyone who plays, in both grades."), cell("Grade 11 · total: 100", 0, "That includes grade 11 students who don't play."), cell("Grade 11 · no sport: 40", 0, "These students don't play a sport.")] },
      { prompt: "P(plays a sport <b>given</b> grade 11). Tap the top number and the bottom number.",
        segments: [cell("Grade 11 · sport: 60", 1, "Top: grade 11 students who play."), cell("Grade 11 · total: 100", 1, "Bottom: \"given grade 11\" makes the group all 100 grade 11 students."), cell("Total · sport: 105", 0, "That would be the group for \"given plays a sport.\""), cell("Everyone: 200", 0, "\"Given\" shrinks the group below 200."), cell("Grade 10 · sport: 45", 0, "Grade 10 isn't part of this question.")] },
      { prompt: "P(grade 11 <b>given</b> plays a sport). Tap the top number and the bottom number.",
        segments: [cell("Grade 11 · sport: 60", 1, "Top: sport players in grade 11."), cell("Total · sport: 105", 1, "Bottom: \"given plays a sport\" makes the group all 105 players."), cell("Grade 11 · total: 100", 0, "That's the group for \"given grade 11.\" Here the group is sport players."), cell("Everyone: 200", 0, "\"Given\" shrinks the group below 200."), cell("No sport · total: 95", 0, "These students don't play.")] }],
    done: "The \"given\" group is always the denominator." },
  worked: { stem: "A survey asked 300 people whether they prefer seeing movies in a theater or streaming them at home. If a person who prefers theaters is chosen at random, what is the probability that the person is 30 or older?" + two(["Theater", "Streaming", "Total"], [["Under 30", 40, 110, 150], ["30 or older", 70, 80, 150], ["Total", 110, 190, 300]]),
    choices: ["7/11", "7/15", "7/30", "11/30"], answer: 0,
    steps: [["Find the \"given\" group.", "\"A person who prefers theaters\": the Theater column, 110 people."],
      ["Count inside it.", "Of those 110, 70 are 30 or older."],
      ["Divide.", M("70/110 = 7/11") + ".", "reveal"],
      ["Why the traps fail.", "7/15 is 70/150, which uses the 30-or-older row as the group. 7/30 is 70/300, out of everyone. 11/30 is 110/300, the chance of preferring theaters.", "eliminate"]] },
  yourTurnIntro: "Your turn.",
  yourTurn: [
    { type: "fill", stem: "A bag has 5 red, 3 blue and 2 green marbles. One is drawn at random.",
      rows: [{ pre: "P(blue), as a decimal:", label: "P(blue)", answer: [0.3, "3/10"], hint: "3 blue out of 10 marbles.", ok: "0.3." },
        { pre: "P(not green), as a decimal:", label: "P(not green)", answer: [0.8, "4/5", "8/10"], hint: "1 − P(green) = 1 − 2/10.", ok: "0.8." }],
      done: "Favorable ÷ total; \"not\" is 1 minus." },
    { type: "mc", stem: "Now an expected count.", q: { stem: "A factory finds that 3% of the light bulbs it makes are faulty. In a shipment of 2,500 bulbs, how many faulty bulbs should be expected?",
      choices: ["75", "750", "7.5", "2,425"], answer: 0,
      why: ["0.03 × 2,500 = 75.", "This uses 0.3 instead of 0.03.", "This uses 0.003.", "That's the number expected to work."] } }
  ],
  checks: [
    { stem: "A spinner has 8 equal sections numbered 1 to 8. What is the probability of spinning an even number?", choices: ["1/2", "1/4", "1/8", "3/8"], answer: 0,
      why: ["2, 4, 6 and 8: 4 of 8 sections.", "That's 2 of 8. There are 4 even numbers from 1 to 8.", "That's just one section.", "That's 3 of 8; count again: 2, 4, 6, 8."] },
    { stem: "The table shows the 200 students from this lesson's school." + SCHOOL + "What is the probability that a randomly chosen grade 11 student does not play a sport?", choices: ["0.4", "0.2", "0.421", "0.6"], answer: 0,
      why: ["40 of the 100 grade 11 students don't play.", "That's 40/200, out of all students.", "That's 40/95, the share of non-players who are in grade 11.", "That's the probability a grade 11 student does play."] },
    { stem: "The probability that a train is late is 0.12. What is the probability that it is not late?", choices: ["0.88", "0.12", "1.12", "0.24"], answer: 0,
      why: ["1 − 0.12 = 0.88.", "That's the probability it is late.", "A probability can't be more than 1.", "Doubling doesn't give the complement. Subtract from 1."] }
  ],
  drill: [
    { skill: "Basic", lvl: "Easy", stem: "A bag contains 4 red tiles and 6 blue tiles. One tile is chosen at random. What is the probability that it is red? Write your answer as a decimal.", answer: [0.4, "2/5", "4/10"], exp: "4 red out of 10 tiles: 4/10 = 0.4." },
    { skill: "Complement", lvl: "Easy", stem: "The probability of rain tomorrow is 0.35. What is the probability that it will not rain?", choices: ["0.65", "0.35", "0.5", "1.35"], answer: 0, exp: "1 − 0.35 = 0.65." },
    { skill: "Basic", lvl: "Easy", stem: "A number is chosen at random from the whole numbers 1 through 20. What is the probability that it is a multiple of 5?", choices: ["1/5", "1/4", "1/20", "1/10"], answer: 0, exp: "5, 10, 15 and 20: 4 of 20, which is 1/5." },
    { skill: "Expected count", lvl: "Medium", stem: "Each ticket in a raffle has a 0.08 probability of winning a prize. If 250 tickets are sold, how many prizes are expected to be won?", answer: 20, exp: "0.08 × 250 = 20." },
    { skill: "Conditional", lvl: "Medium", stem: "A store's shirts are sorted by color and size. A blue shirt is chosen at random. What is the probability that it is large?" + two(["Small", "Large", "Total"], [["Red", 18, 12, 30], ["Blue", 22, 28, 50], ["Total", 40, 40, 80]]), choices: ["28/50", "28/40", "28/80", "50/80"], answer: 0, exp: "Given blue: 50 shirts. 28 of them are large." },
    { skill: "Conditional", lvl: "Medium", stem: "A store's shirts are sorted by color and size. A small shirt is chosen at random. What is the probability that it is red?" + two(["Small", "Large", "Total"], [["Red", 18, 12, 30], ["Blue", 22, 28, 50], ["Total", 40, 40, 80]]), choices: ["0.45", "0.6", "0.225", "0.5"], answer: 0, exp: "Given small: 40 shirts. 18 are red: 18/40 = 0.45. (0.6 is 18/30, which uses the red row as the group.)" },
    { skill: "Or", lvl: "Medium", stem: "In a class of 30 students, 12 play piano, 10 play guitar and 4 play both. What is the probability that a randomly chosen student plays piano or guitar? Write your answer as a decimal.", answer: [0.6, "3/5", "18/30"], exp: "12 + 10 − 4 = 18 play at least one. 18/30 = 0.6." },
    { skill: "Conditional", lvl: "Hard", stem: "Of 500 voters, 60% are under 50 years old. Of the voters under 50, 30% support a measure; of the others, 55% support it. A voter who supports the measure is chosen at random. What is the probability that the voter is under 50?", choices: ["0.45", "0.30", "0.18", "0.60"], answer: 0, exp: "Under 50: 300 voters, 90 supporters. 50 or older: 200 voters, 110 supporters. Supporters: 200. P(under 50 | supporter) = 90/200 = 0.45." },
    { skill: "Expected count", lvl: "Hard", stem: "A jar has only red and blue marbles. The probability of drawing a red marble is 3/8, and there are 15 red marbles. How many blue marbles are in the jar?", answer: 25, exp: "15 is 3/8 of the total, so the total is 15 ÷ 3/8 = 40. Blue: 40 − 15 = 25." },
    { skill: "Conditional", lvl: "Hard", stem: "At a school with 120 students, 70 take Spanish. Of those, 28 also take art. Another 30 students take art but not Spanish. A student who does not take Spanish is chosen at random. What is the probability that the student takes art?", choices: ["0.6", "0.25", "0.48", "0.4"], answer: 0, exp: "Not Spanish: 120 − 70 = 50 students. 30 of them take art: 30/50 = 0.6." }
  ],
  takeaway: "Probability = what you want ÷ the group you're choosing from. \"Given\" shrinks that group. Not A = 1 − P(A). For \"or,\" don't count the overlap twice. Expected count = probability × number of tries.",
  sheet: "<b>Probability:</b> favorable ÷ total. Given B → denominator = group B. P(not A) = 1 − P(A). P(A or B) = P(A) + P(B) − P(both). Expected = P × n."
};
