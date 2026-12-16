// Lesson: Ratios, rates and units (Problem-Solving and Data Analysis). Drawn by assets/lesson.js; built by tools/build-pages.js.
// `answer` is the index of the right choice as written; the page moves it to a random, balanced position on every visit.
const M = (s) => `<span class="ls-math">${s}</span>`;

module.exports = {
  h1: "Ratios, rates and units",
  intro: "Ratios compare amounts, rates compare different units, and proportions keep a ratio the same as things scale up. Learn to set up proportions, find unit rates, and convert units by making them cancel.",
  hook: { stem: "A recipe uses 3 cups of flour for every 2 cups of sugar. For a larger batch that uses 12 cups of flour, how many cups of sugar are needed?",
    choices: ["8", "18", "11", "6"], answer: 0,
    why: ["12 is 4 times 3, so the sugar is 4 times 2: 8 cups. Or set up 3/2 = 12/s, so 3s = 24 and s = 8.", "This puts the ratio upside down: 2/3 = 12/s. Keep flour with flour and sugar with sugar.", "This adds 9 cups to each amount. Ratios scale by multiplying, not adding.", "This halves the flour. The ratio of sugar to flour is 2 to 3, not 1 to 2."] },
  basics: [
    { title: "A ratio compares amounts",
      html: "<p>A <b>ratio</b> like 4 : 5 says \"for every 4 of one thing, there are 5 of the other.\" It can compare <b>part to part</b> (boys to girls) or <b>part to whole</b> (boys to all students).</p><p>With 4 boys for every 5 girls, each \"group\" has 4 + 5 = 9 students. So 4/9 of the class are boys and 5/9 are girls.</p>",
      visual: '<div class="ls-vis"><div class="ls-flow"><span class="a">● ● ● ●</span><span class="g">● ● ● ● ●</span></div><p class="ls-muted ls-small" style="text-align:center;margin:0">4 boys : 5 girls → each group of 9 has 4 boys</p></div>',
      check: { stem: "The ratio of boys to girls in a club is 4 : 5, and the club has 36 members. How many girls are in the club?", choices: ["20", "16", "45", "9"], answer: 0,
        why: ["Each group of 9 has 5 girls. 36 ÷ 9 = 4 groups, so 4 × 5 = 20 girls.", "16 is the number of boys.", "This treats 36 as the number of boys (36 × 5/4). 36 is the whole club.", "9 is the size of one group, not the number of girls."] } },
    { title: "Proportions: two equal ratios",
      html: "<p>A <b>proportion</b> sets two ratios equal: " + M("3/2 = 12/s") + ". Keep the <b>same kind of thing in the same place</b> (flour on top both times, sugar on the bottom both times).</p><p>Solve by <b>cross-multiplying</b>: 3 × s = 2 × 12, so s = 8.</p><p>Shortcut: find the scale factor. 12 is 4 × 3, so everything is multiplied by 4.</p>",
      check: { stem: `If ${M("x/8 = 15/12")}, what is the value of ${M("x")}?`, choices: ["10", "22.5", "11", "96"], answer: 0,
        why: ["Cross-multiply: 12x = 8 × 15 = 120, so x = 10.", "This multiplies the wrong pair: 8x = 12 × 15 would come from x/12 = 15/8.", "This adds instead: 8 + 3 = 11. Ratios scale by multiplying.", "This multiplies 8 × 12, the numbers that sit diagonally the wrong way, and forgets to divide."] } },
    { title: "Unit rates: how much for one",
      html: "<p>A <b>rate</b> compares two different units, like miles per hour or dollars per pound. A <b>unit rate</b> is the amount for <b>one</b> unit: divide.</p><p>150 miles on 6 gallons is 150 ÷ 6 = <b>25 miles per gallon</b>. Once you have the unit rate, any amount is one multiplication away.</p><p>To compare deals, compare unit rates: $4.50 for 3 pounds ($1.50 per pound) beats $6.40 for 4 pounds ($1.60 per pound).</p>",
      check: { stem: "Which is the lowest price per ounce?", choices: ["$3.60 for 12 ounces", "$2.00 for 5 ounces", "$5.40 for 15 ounces", "$1.20 for 3 ounces"], answer: 0,
        why: ["3.60 ÷ 12 = $0.30 per ounce, the lowest.", "2.00 ÷ 5 = $0.40 per ounce.", "5.40 ÷ 15 = $0.36 per ounce.", "1.20 ÷ 3 = $0.40 per ounce."] } },
    { title: "Converting units: make them cancel",
      html: "<p>To convert, multiply by a <b>conversion factor</b>, a fraction equal to 1, like " + M("1,000 m / 1 km") + ". Choose the version that puts the unit you want to get rid of on the <b>opposite</b> side, so it cancels.</p><p class=\"ls-big\">90 km/h × (1,000 m / 1 km) × (1 h / 3,600 s) = 25 m/s</p><p>km cancels km, h cancels h, and you're left with m/s. If units don't cancel, flip the factor.</p>",
      check: { stem: "Which factor converts 72 kilometers per hour into meters per hour?", choices: [M("× (1,000 m / 1 km)"), M("× (1 km / 1,000 m)"), M("× (60 min / 1 h)"), M("× (1 h / 3,600 s)")], answer: 0,
        why: ["km on the bottom cancels the km on top, leaving meters: 72,000 m/h.", "This leaves km² on top and m on the bottom, so nothing cancels. Flip it.", "This changes hours, not kilometers.", "This changes hours to seconds, not kilometers to meters."] } },
    { title: "Square and cubic units",
      html: "<p>Area and volume units convert with the factor <b>squared</b> or <b>cubed</b>.</p><ul><li>1 yard = 3 feet, so 1 square yard = 3 × 3 = <b>9</b> square feet.</li><li>1 foot = 12 inches, so 1 square foot = <b>144</b> square inches.</li><li>1 meter = 100 cm, so 1 cubic meter = <b>1,000,000</b> cubic cm.</li></ul><p>A common trap: multiplying by 3 instead of 9 when converting square yards to square feet.</p>",
      visual: '<svg class="ls-svgfig" viewBox="0 0 200 200" role="img" aria-label="A 1 yard by 1 yard square split into 9 one-foot squares"><g fill="none" stroke="var(--ls-line)" stroke-width="2"><rect x="20" y="20" width="160" height="160"/><line x1="73.3" y1="20" x2="73.3" y2="180"/><line x1="126.6" y1="20" x2="126.6" y2="180"/><line x1="20" y1="73.3" x2="180" y2="73.3"/><line x1="20" y1="126.6" x2="180" y2="126.6"/></g><text x="100" y="196" text-anchor="middle">1 yd = 3 ft</text><text x="100" y="108" text-anchor="middle">9 sq ft</text></svg>',
      check: { stem: "A rug covers 6 square yards. How many square feet is that?", choices: ["54", "18", "2", "216"], answer: 0,
        why: ["1 square yard = 9 square feet, so 6 × 9 = 54.", "This multiplies by 3, the length factor. Area needs 3 × 3 = 9.", "This divides instead of multiplying. Square feet are smaller, so there are more of them.", "This multiplies by 36 (6 × 6) instead of 9."] } }
  ],
  glossary: [
    ["Ratio", "A comparison of two amounts, like 4 : 5 or 4/5."], ["Part-to-part / part-to-whole", "Comparing one group with another group, or one group with the total."],
    ["Proportion", "An equation saying two ratios are equal."], ["Cross-multiply", "In a/b = c/d, write ad = bc."],
    ["Rate", "A ratio of two different units, like miles per hour."], ["Unit rate", "A rate for one unit, like 25 miles per 1 gallon."],
    ["Conversion factor", "A fraction equal to 1 that changes units, like 12 in / 1 ft."], ["Density", "Mass per unit of volume, like grams per cubic centimeter."]
  ],
  practice: { type: "balance", label: "Convert", title: "Practice: make the units cancel",
    intro: "<p>Convert <b>90 kilometers per hour</b> into <b>meters per second</b>. Pick the factor that cancels the unit you don't want.</p>",
    stages: [
      { L: "90 km/h", R: "", moves: [["× (1,000 m / 1 km)", 1, "90,000 m/h", "", "km cancels: 90 km/h is 90,000 meters per hour."], ["× (1 km / 1,000 m)", 0, 0, 0, "km is already on top, so this puts a second km on top instead of canceling it."], ["× (60 min / 1 h)", 0, 0, 0, "Hours are on the bottom, and this puts a second hour on the bottom instead of canceling it. Start with the kilometers."]] },
      { L: "90,000 m/h", R: "", moves: [["× (1 h / 3,600 s)", 1, "25 m/s", "", "h cancels, and 90,000 ÷ 3,600 = 25 meters per second."], ["× (3,600 s / 1 h)", 0, 0, 0, "Hours are on the bottom, so the factor needs hours on top to cancel them."], ["× (1 h / 60 s)", 0, 0, 0, "An hour is 3,600 seconds, not 60. 60 is the number of minutes in an hour."]] }],
    done: " 90 km/h = 25 m/s. Every factor equals 1, so the speed is the same, just in new units." },
  worked: { stem: "A car travels 150 miles on 6 gallons of gas. At this rate, how many gallons will it use to travel 425 miles?",
    choices: ["17", "70.8", "25", "2.1"], answer: 0,
    steps: [["Find the unit rate.", "150 miles ÷ 6 gallons = 25 miles per gallon."],
      ["Use it.", "425 miles ÷ 25 miles per gallon = 17 gallons."],
      ["Or set up a proportion.", M("150/6 = 425/g") + ", so 150g = 2,550 and g = 17. Miles on top both times."],
      ["The car uses 17 gallons.", "Check: 17 × 25 = 425 ✓", "reveal"],
      ["Why the traps fail.", "70.8 is 425 ÷ 6, which mixes trips. 25 is the miles per gallon, not gallons. 2.1 pairs the numbers wrongly (150/g = 425/6, so g = 6 × 150 ÷ 425).", "eliminate"]] },
  yourTurnIntro: "Your turn.",
  yourTurn: [
    { type: "fill", stem: "A printer prints 42 pages in 3 minutes.",
      rows: [{ pre: "Unit rate: pages per minute =", label: "Pages per minute", answer: 14, hint: "42 ÷ 3 = ?", ok: "14 pages per minute." },
        { pre: "Pages in 20 minutes =", label: "Pages", answer: 280, hint: "14 pages each minute, for 20 minutes.", ok: "280 pages." }],
      done: "Divide to get the rate for one, multiply to scale up." },
    { type: "mc", stem: "Now a square-unit conversion.", q: { stem: "A garden is 450 square feet. How many square yards is that?",
      choices: ["50", "150", "4,050", "1,350"], answer: 0,
      why: ["1 square yard = 9 square feet, so 450 ÷ 9 = 50.", "This divides by 3, the length factor. Area needs 9.", "This multiplies by 9. Square yards are bigger, so there are fewer of them.", "This multiplies by 3."] } }
  ],
  checks: [
    { stem: "A train travels at 72 kilometers per hour. What is its speed in meters per second?", choices: ["20", "259.2", "1.2", "72,000"], answer: 0,
      why: ["72 × 1,000 ÷ 3,600 = 20 m/s.", "This multiplies by 3.6 instead of dividing.", "This divides 72 by 60, which gives kilometers per minute. It skips converting km to m and uses minutes instead of seconds.", "That's meters per hour; you still need to divide by 3,600."] },
    { stem: "Lena reads 45 pages in 1.5 hours. At this rate, how many pages will she read in 4 hours?", choices: ["120", "67.5", "180", "30"], answer: 0,
      why: ["45 ÷ 1.5 = 30 pages per hour, and 30 × 4 = 120.", "This multiplies 45 by 1.5 instead of finding the hourly rate.", "This multiplies 45 by 4, as if she read 45 pages each hour.", "30 is the pages per hour, not the answer."] },
    { stem: "On a map, 2 centimeters represent 15 kilometers. Two towns are 7 centimeters apart on the map. How far apart are they in kilometers?", choices: ["52.5", "105", "20", "3.5"], answer: 0,
      why: ["2/15 = 7/d, so 2d = 105 and d = 52.5 km.", "105 is 7 × 15. Divide by 2, since 15 km goes with 2 cm, not 1 cm.", "This adds 5 to 15 (because 7 is 5 more than 2). Scale by multiplying.", "This divides 7 by 2 without using the 15 km."] }
  ],
  drill: [
    { skill: "Unit rate", lvl: "Easy", stem: "Five notebooks cost $8.75. At the same price per notebook, what is the cost, in dollars, of one notebook?", answer: 1.75, exp: "8.75 ÷ 5 = 1.75." },
    { skill: "Ratio", lvl: "Easy", stem: "A bag has red and blue marbles in a ratio of 3 : 7. There are 50 marbles. How many are red?", choices: ["15", "35", "30", "10"], answer: 0, exp: "Each group of 10 has 3 red. 50 ÷ 10 = 5 groups, so 5 × 3 = 15 red. (35 is the number of blue.)" },
    { skill: "Conversion", lvl: "Easy", stem: "One inch is 2.54 centimeters. About how many inches are in 30 centimeters?", choices: ["11.8", "76.2", "27.5", "32.5"], answer: 0, exp: "30 cm × (1 in / 2.54 cm) ≈ 11.8 inches. Inches are bigger, so the number should be smaller." },
    { skill: "Scale", lvl: "Easy", stem: "On a map, 1 centimeter represents 4 kilometers. Two lakes are 6.5 centimeters apart on the map. How many kilometers apart are they?", answer: 26, exp: "6.5 × 4 = 26 km." },
    { skill: "Proportion", lvl: "Medium", stem: "A pump fills a 600-gallon tank in 40 minutes. At the same rate, how many minutes will it take to fill a 900-gallon tank?", choices: ["60", "22.5", "26.7", "1.5"], answer: 0, exp: "Rate: 600 ÷ 40 = 15 gallons per minute. 900 ÷ 15 = 60 minutes." },
    { skill: "Rate", lvl: "Medium", stem: "A bus travels at an average speed of 48 miles per hour for 3 hours and 15 minutes. How many miles does it travel?", choices: ["156", "151.2", "144", "195"], answer: 0, exp: "15 minutes is 0.25 hour, so 3.25 × 48 = 156. (151.2 treats 3 h 15 min as 3.15 hours.)" },
    { skill: "Density", lvl: "Medium", stem: "A block of metal has a mass of 270 grams and a volume of 100 cubic centimeters. What is the mass, in grams, of a block of the same metal with a volume of 40 cubic centimeters?", answer: 108, exp: "Density = 270 ÷ 100 = 2.7 g per cm³. 2.7 × 40 = 108 grams." },
    { skill: "Square units", lvl: "Medium", stem: "A room's floor has an area of 15 square yards. Carpet costs $3 per square foot. What is the cost to carpet the floor?", choices: ["$405", "$135", "$45", "$1,215"], answer: 0, exp: "15 square yards × 9 = 135 square feet. 135 × $3 = $405. ($135 uses 3 square feet per square yard.)" },
    { skill: "Conversion", lvl: "Hard", stem: "A cheetah runs at 30 meters per second. What is this speed in kilometers per hour?", answer: 108, exp: "30 m/s × 3,600 s/h = 108,000 m/h, and 108,000 ÷ 1,000 = 108 km/h." },
    { skill: "Ratio", lvl: "Hard", stem: `If ${M("a : b = 2 : 3")} and ${M("b : c = 4 : 5")}, what is ${M("a : c")}?`, choices: ["8 : 15", "2 : 5", "3 : 4", "10 : 12"], answer: 0, exp: "Make b the same in both: a : b = 8 : 12 and b : c = 12 : 15. So a : c = 8 : 15." }
  ],
  takeaway: "Keep like with like in a proportion and cross-multiply. Divide to get a unit rate, then multiply to scale. Convert units with factors equal to 1 that make the old units cancel, and square or cube the factor for area or volume.",
  sheet: "<b>Ratios and rates:</b> a : b → parts of a + b. Proportion: same units in the same spot, cross-multiply. Unit rate = divide. Convert so units cancel; 1 yd² = 9 ft², 1 ft² = 144 in²."
};
