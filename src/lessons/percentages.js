// Lesson: Percentages (Problem-Solving and Data Analysis). Drawn by assets/lesson.js; built by tools/build-pages.js.
// `answer` is the index of the right choice as written; the page moves it to a random, balanced position on every visit.
const M = (s) => `<span class="ls-math">${s}</span>`;

module.exports = {
  h1: "Percentages: percent of, percent change and multipliers",
  intro: "Percent questions get easy once you think in multipliers. Learn to find a percent of a number, turn any increase or decrease into one multiplication, find percent change, stack changes, and work backward to an original amount.",
  hook: { stem: "A store raises the price of a jacket by 20%. A month later, it puts the jacket on sale at 20% off the new price. How does the sale price compare with the original price?",
    choices: ["It is 4% less.", "It is the same.", "It is 20% less.", "It is 2% more."], answer: 0,
    why: ["Multiply: 1.20 × 0.80 = 0.96. The sale price is 96% of the original, so 4% less. Try $100: up to $120, then 20% off is $96.", "The 20% off is taken from a bigger number, so it removes more than the 20% that was added.", "The two changes don't add up like that. Multiply the multipliers: 1.20 × 0.80.", "The result is below the original, not above it."] },
  basics: [
    { title: "Percent means \"out of 100\"",
      html: "<p>35% means 35 out of 100, or 0.35. To find a <b>percent of</b> a number, multiply by the decimal:</p><p class=\"ls-big\">35% of 260 = 0.35 × 260 = 91</p><p>The general form: <b>part = percent × whole</b>. If you know two of them, you can find the third. \"What percent of 80 is 18?\" → 18 ÷ 80 = 0.225 = 22.5%.</p>",
      visual: '<svg class="ls-svgfig" viewBox="0 0 220 220" role="img" aria-label="A 10 by 10 grid with 35 squares shaded"><g>' + Array.from({ length: 100 }, (_, i) => `<rect x="${10 + (i % 10) * 20}" y="${10 + Math.floor(i / 10) * 20}" width="18" height="18" rx="3" fill="${i < 35 ? "var(--ls-line)" : "var(--ls-grid)"}"/>`).join("") + '</g></svg>',
      check: { stem: "What is 35% of 260?", choices: ["91", "169", "9.1", "225"], answer: 0,
        why: ["0.35 × 260 = 91.", "That's 65% of 260, the part that's left over.", "The decimal point is off: 35% is 0.35, not 0.035.", "This subtracts 35 from 260 instead of taking 35%."] } },
    { title: "Turn any change into one multiplication",
      html: "<p>To <b>increase</b> by r%, multiply by <b>1 + r/100</b>. To <b>decrease</b> by r%, multiply by <b>1 − r/100</b>.</p><ul><li>Up 25% → × 1.25</li><li>Down 15% → × 0.85</li><li>Up 8% sales tax → × 1.08</li></ul><p>This one step replaces \"find the percent, then add or subtract it.\"</p>",
      check: { stem: "A $45 shirt is on sale for 20% off. What is the sale price?", choices: ["$36", "$9", "$25", "$54"], answer: 0,
        why: ["45 × 0.80 = 36.", "$9 is the discount, not the sale price.", "This subtracts 20 dollars instead of 20 percent.", "This adds 20% instead of taking it off."] } },
    { title: "Percent change",
      html: "<p class=\"ls-big\">percent change = (new − old) ÷ old × 100</p><p>Always divide by the <b>original</b> (old) amount. A price going from $50 to $65 changes by 15, and 15 ÷ 50 = 0.30, a <b>30% increase</b>.</p><p>The trap: dividing by the new amount (15 ÷ 65 ≈ 23%).</p>",
      visual: { scene: "percent", alt: "Bars for the original and new amounts", start: { base: 50, p: 30 } },
      check: { stem: "A town's population grew from 2,400 to 2,700. What was the percent increase?", choices: ["12.5%", "300%", "11.1%", "112.5%"], answer: 0,
        why: ["The change is 300, and 300 ÷ 2,400 = 0.125 = 12.5%.", "300 is the amount of change, not the percent.", "This divides by the new amount, 2,700. Always divide by the original.", "That's the new amount as a percent of the old. The increase is 12.5%."] } },
    { title: "Changes stack by multiplying",
      html: "<p>Two changes in a row: multiply the multipliers. You can't just add the percents.</p><ul><li>Up 20%, then down 20%: 1.2 × 0.8 = 0.96 → down 4% overall.</li><li>Up 10% two years in a row: 1.1 × 1.1 = 1.21 → up 21%, not 20%.</li></ul><p>Repeated growth over many steps is exponential: " + M("P(1.05)<sup>t</sup>") + ".</p>",
      check: { stem: "A stock's price falls 25% one week and rises 25% the next. What is the overall change?", choices: ["A 6.25% decrease", "No change", "A 6.25% increase", "A 50% decrease"], answer: 0,
        why: ["0.75 × 1.25 = 0.9375, which is 93.75% of the start: a 6.25% decrease.", "The 25% gain is taken from a smaller number than the 25% loss.", "The result is below the start, not above.", "This adds the two 25% changes as if both were decreases; one is an increase."] } },
    { title: "Work backward to the original",
      html: "<p>If you know the amount <b>after</b> a change, divide by the multiplier to undo it.</p><p>After a 15% discount, a jacket costs $68. Original × 0.85 = 68, so original = 68 ÷ 0.85 = <b>$80</b>.</p><p>The trap: adding 15% of $68 back on ($78.20). The 15% was of the original price, not the sale price.</p>",
      check: { stem: "After an 8% sales tax, a total bill is $54. What was the price before tax?", choices: ["$50.00", "$49.68", "$46.00", "$58.32"], answer: 0,
        why: ["Price × 1.08 = 54, so price = 54 ÷ 1.08 = 50.", "This takes 8% off $54. The tax was 8% of the price before tax, not of $54.", "This subtracts 8 dollars.", "This adds 8% on top of $54."] } }
  ],
  glossary: [
    ["Percent", "Out of 100: 35% = 35/100 = 0.35."], ["Part, whole, percent", "part = percent × whole."],
    ["Multiplier", "The number you multiply by for a change: 1 + r/100 to increase, 1 − r/100 to decrease."], ["Percent change", "(new − old) ÷ old × 100."],
    ["Percent increase / decrease", "A percent change that's positive / negative."], ["Original amount", "The amount before a change; percent change is always measured from it."],
    ["Successive changes", "Changes one after another; multiply their multipliers."], ["Percentage points", "The plain difference between two percents: 40% to 45% is 5 percentage points."]
  ],
  practice: { type: "explore", label: "Change it", title: "Practice: see the multiplier", scene: "percent", alt: "Bars for the original and new amounts", start: { base: 100, p: 0 },
    intro: "<p>Set the original amount and the percent change. Watch the multiplier.</p>",
    targets: [{ set: { base: 80, p: 25 }, txt: "An $80 ticket goes up 25%. Set it up and read the new price." },
      { set: { base: 120, p: -35 }, txt: "A $120 bike is 35% off. What do you multiply by?" },
      { set: { base: 200, p: -50 }, txt: "Something loses half its value. Set an original of 200 and the matching percent." }],
    done: "Up r% → × (1 + r/100). Down r% → × (1 − r/100)." },
  worked: { stem: "After a 15% discount, a jacket costs $68. What was the original price of the jacket?",
    choices: ["$80.00", "$78.20", "$57.80", "$83.00"], answer: 0,
    steps: [["Write the change as a multiplier.", "15% off means you pay 85%: × 0.85."],
      ["Set up the equation.", M("original × 0.85 = 68")],
      ["Undo the multiplier by dividing.", M("original = 68 ÷ 0.85 = 80"), "reveal"],
      ["Check it.", "15% of $80 is $12, and $80 − $12 = $68 ✓"],
      ["Why the traps fail.", "$78.20 adds 15% of $68, but the 15% was of the original. $57.80 takes another 15% off. $83 adds 15 dollars instead of 15 percent.", "eliminate"]] },
  yourTurnIntro: "Your turn.",
  yourTurn: [
    { type: "fill", stem: "Find each percent.",
      rows: [{ pre: "18 is what percent of 80?", label: "Percent", answer: 22.5, hint: "part ÷ whole: 18 ÷ 80, then × 100.", ok: "22.5%." },
        { pre: "A membership went from $250 to $290. Percent increase =", label: "Percent increase", answer: 16, hint: "Change is 40. Divide by the original, 250.", ok: "16%." }],
      done: "Divide by the whole, or by the original amount." },
    { type: "mc", stem: "Now one that compares two unknowns.", q: { stem: `The number ${M("p")} is 40% greater than the number ${M("q")}. Which equation is true?`,
      choices: [M("p = 1.4q"), M("p = 0.4q"), M("p = q + 40"), M("q = 1.4p")], answer: 0,
      why: ["40% greater means 100% + 40% = 140% of q.", "That would make p only 40% of q, which is smaller.", "40% is a percent of q, not 40 units.", "This says q is the larger one, but p is the larger one."] } }
  ],
  checks: [
    { stem: "A price goes from $50 to $65. What is the percent increase?", choices: ["30%", "15%", "23%", "130%"], answer: 0,
      why: ["(65 − 50) ÷ 50 = 0.30.", "15 is the dollar change, not the percent.", "This divides by the new price, 65.", "$65 is 130% of $50, but the increase is 30%."] },
    { stem: "48 of the 60 students in a grade passed a test. What percent passed?", choices: ["80%", "48%", "125%", "12%"], answer: 0,
      why: ["48 ÷ 60 = 0.8 = 80%.", "48 is the number of students, not the percent.", "This divides 60 by 48, upside down.", "12 is the number who didn't pass."] },
    { stem: `${M("x")} is 30% of ${M("y")}, and ${M("y")} is 50% of ${M("z")}. ${M("x")} is what percent of ${M("z")}?`, choices: ["15%", "80%", "20%", "60%"], answer: 0,
      why: ["x = 0.3y and y = 0.5z, so x = 0.3 × 0.5z = 0.15z.", "This adds the percents. Chained percents multiply.", "This subtracts them.", "This divides 30 by 50."] }
  ],
  drill: [
    { skill: "Percent of", lvl: "Easy", stem: "What is 15% of 240?", answer: 36, exp: "0.15 × 240 = 36." },
    { skill: "Discount", lvl: "Easy", stem: "A $72 backpack is on sale for 25% off. What is the sale price?", choices: ["$54", "$18", "$47", "$90"], answer: 0, exp: "72 × 0.75 = 54. ($18 is the discount.)" },
    { skill: "Percent", lvl: "Easy", stem: "A team won 27 of its 36 games. What percent of its games did it win?", choices: ["75%", "27%", "133%", "9%"], answer: 0, exp: "27 ÷ 36 = 0.75 = 75%." },
    { skill: "Percent change", lvl: "Medium", stem: "The cost of a monthly bus pass rose from $60 to $69. By what percent did the cost increase?", answer: 15, exp: "The change is 9, and 9 ÷ 60 = 0.15 = 15%." },
    { skill: "Successive", lvl: "Medium", stem: "A price is increased by 10% and then the new price is increased by another 10%. What is the total percent increase from the original price?", choices: ["21%", "20%", "11%", "1%"], answer: 0, exp: "1.1 × 1.1 = 1.21, a 21% increase. The second 10% is taken on the bigger price." },
    { skill: "Backward", lvl: "Medium", stem: "A phone's price was cut by 30%, and it now sells for $210. What was the price before the cut?", choices: ["$300", "$273", "$147", "$240"], answer: 0, exp: "Original × 0.70 = 210, so original = 210 ÷ 0.7 = 300. ($273 adds 30% of $210.)" },
    { skill: "Growth", lvl: "Medium", stem: "A town's population is 12,000 and grows by 5% each year. If this continues, what will the population be after 2 years?", answer: 13230, exp: "12,000 × 1.05 × 1.05 = 12,000 × 1.1025 = 13,230." },
    { skill: "Chained", lvl: "Hard", stem: `${M("a")} is 120% of ${M("b")}, and ${M("b")} is 25% of ${M("c")}. ${M("a")} is what percent of ${M("c")}?`, choices: ["30%", "145%", "95%", "480%"], answer: 0, exp: "a = 1.2b and b = 0.25c, so a = 1.2 × 0.25c = 0.3c." },
    { skill: "Percent change", lvl: "Hard", stem: `A price of $80 increased by ${M("p")}%. Then the new price was decreased by 10%, and the final price was $82.80. What is the value of ${M("p")}?`, answer: 15, exp: "80 × (1 + p/100) × 0.9 = 82.80. Since 80 × 0.9 = 72, 72(1 + p/100) = 82.80, so 1 + p/100 = 1.15 and p = 15." },
    { skill: "Backward", lvl: "Hard", stem: "A club's membership increased by 25% to 175 members. If membership then increases by another 20%, how many more members will the club have than it had before the first increase?", choices: ["70", "35", "60", "45"], answer: 0, exp: "Original: 175 ÷ 1.25 = 140. After 20% more: 175 × 1.2 = 210. 210 − 140 = 70." }
  ],
  takeaway: "Turn every percent change into a multiplier: up r% is × (1 + r/100), down r% is × (1 − r/100). Percent change divides by the original. Stacked changes multiply, and dividing by the multiplier takes you back to the start.",
  sheet: "<b>Percentages:</b> part = % × whole. Up r% → × (1 + r/100); down r% → × (1 − r/100). % change = (new − old) ÷ old. Two changes: multiply. Original = new ÷ multiplier."
};
