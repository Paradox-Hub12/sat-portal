// Chapter: Ratios and proportions (Math, Unit 3: Problem-Solving and Data Analysis, chapter 1). Drawn by assets/chapter.js.
// All wording and examples are original to this site.
const M = (s) => `<span class="ls-math">${s}</span>`;

module.exports = {
  h1: "Ratios and proportions",
  unit: "Math · Unit 3: Problem-Solving and Data Analysis · Chapter 1",
  minutes: 17,
  lesson: "ratios-rates-and-units",
  next: ["rates-and-unit-conversions", "Rates and unit conversions"],
  intro: "Ratios compare amounts, and proportions say two ratios are equal. Together they solve recipe, map, mixture and \"how many of each\" questions in a line or two. This chapter starts with what a ratio really means, then builds up to the harder versions: ratios that change, ratios that share a term, and mixtures.",
  inShort: [
    "A ratio a : b compares parts. The whole is a + b parts.",
    "Part : part (3 : 5) is not the same as part : whole (3/8). Decide which one the question uses.",
    "In a proportion a/b = c/d, cross-multiply: ad = bc. Keep the same units in the same positions.",
    "When a ratio changes, write the amounts as 3k and 5k and build an equation.",
    "To link two ratios that share a quantity, scale them so the shared quantity matches."
  ],
  keys: [
    { big: "a : b", t: "Parts", d: "a + b parts make the whole." },
    { big: "a/b = c/d", t: "Proportion", d: "Cross-multiply to solve: ad = bc." },
    { big: "Match the middle", t: "Linked ratios", d: "Make the shared term equal, then compare the ends." }
  ],
  sections: [
    {
      id: "why", title: "What a ratio tells you",
      short: "A ratio is a recipe for sizes, not a count. 3 : 5 could be 3 and 5, or 30 and 50.",
      body: `<p>A ratio compares two amounts by how many times bigger one is than the other. Saying the ratio of sand to cement is ${M("3 : 1")} means \"for every 1 bucket of cement, use 3 buckets of sand\". It doesn't say how many buckets you have. You might have 3 and 1, or 12 and 4, or 1.5 and 0.5.</p>
<p>That is the most important idea in this chapter: a ratio describes <b>shape</b>, not <b>size</b>. Multiplying or dividing both numbers by the same amount gives an equivalent ratio, just as with fractions. ${M("12 : 8")}, ${M("6 : 4")} and ${M("3 : 2")} are the same ratio, and ${M("3 : 2")} is its simplest form.</p>
<p>A ratio can be written as ${M("3 : 2")}, as \"3 to 2\", or as the fraction ${M("3/2")}. All three mean the same thing. To get real amounts, you need one more fact: a total, or the size of one of the parts.</p>`
    },
    {
      id: "ratios", title: "Ratios and parts of a whole",
      short: "Add the ratio numbers to get the total parts, then find the size of one part.",
      body: `<p>If the ratio of boys to girls in a class of 32 is 3 : 5, there are 3 + 5 = 8 parts, so each part is 32 ÷ 8 = 4 students: 12 boys and 20 girls.</p>
<p>A ratio can also be written as a fraction of the whole: boys are ${M("3/8")} of the class. Don't confuse ${M("3/5")} (boys to girls) with ${M("3/8")} (boys to everyone).</p>
<p>The same method works with three parts. Money shared in the ratio ${M("2 : 3 : 7")} has 12 parts, so if the total is $360, one part is $30 and the shares are $60, $90 and $210.</p>`,
      lab: { type: "steps", title: "Ratio walkthrough",
        intro: "Step through each one.",
        sets: [
          { name: "Parts", steps: [
            ["Boys : girls = 3 : 5, 32 students", "Total parts: 3 + 5 = 8."],
            ["32 ÷ 8 = 4 per part", "One part is 4 students."],
            ["12 boys, 20 girls", "3 × 4 and 5 × 4. Check: 12 + 20 = 32 ✓"]] }
        ] }
    },
    {
      id: "proportions", title: "Setting up proportions",
      short: "Write the same kind of quantity on top in both fractions, and the same kind on the bottom.",
      body: `<p>A proportion is an equation that says two ratios are equal. It's the tool for scaling: \"if this much makes that, how much makes this other amount?\"</p>
<p>If 3 liters of blue paint mix with 2 liters of yellow, then for 4.5 liters of blue: ${M("3/2 = 4.5/y")}, so ${M("3y = 9")} and y = 3 liters of yellow. Before cross-multiplying, check that the units line up: blue over yellow on both sides.</p>
<p><b>Three ways to solve.</b> Cross-multiplying always works. A <b>scale factor</b> is often faster: in ${M("4/7 = x/63")}, 63 is 7 × 9, so x is 4 × 9. A <b>unit rate</b> is best for real-world amounts: if 6 notebooks cost $15, one costs $2.50, so 14 cost $35.</p>
<p>When two quantities are always in the same ratio, they are <b>proportional</b>: ${M("y = kx")} for a constant ${M("k")}. Doubling one doubles the other, and the graph is a straight line through the origin.</p>`,
      trap: { title: "Trap: mixing part and whole", html: `<p>If juice and water are mixed 2 : 3, juice is ${M("2/5")} of the drink, not ${M("2/3")}. Use part : part or part : whole consistently.</p>` },
      lab: { type: "steps", title: "Proportion walkthrough",
        intro: "Step through each one.",
        sets: [
          { name: "Proportion", steps: [
            ["4/7 = x/63", "Cross-multiply."],
            ["7x = 252", "4 × 63 = 252."],
            ["x = 36", "Or notice 63 = 7 × 9, so x = 4 × 9."]] },
          { name: "Map scale", steps: [
            ["1 cm on a map = 2.5 km. Two towns are 7.2 cm apart.", "Set up map / real with the same units in the same places."],
            ["1/2.5 = 7.2/d", "cm over km on both sides."],
            ["d = 18 km", "7.2 × 2.5 = 18."]] }
        ] }
    },
    {
      id: "changing", title: "Ratios that change",
      short: "Call the amounts ak and bk, apply the change, and set the new ratio equal to the new fraction.",
      body: `<p>Some questions give a ratio, then add or remove something and give a new ratio. Since the original amounts are unknown multiples of the ratio, write them as ${M("2k")} and ${M("3k")}.</p>
<p>Example: a club has members and guests in the ratio 2 : 3. After 5 more members and 5 more guests arrive, the ratio is 3 : 4. So ${M("(2k + 5)/(3k + 5) = 3/4")}. Cross-multiply: ${M("8k + 20 = 9k + 15")}, so ${M("k = 5")}. There were 10 members and 15 guests at first, and 15 and 20 after (15 : 20 = 3 : 4 ✓).</p>
<p>Notice that adding the same number to both parts changes the ratio. Ratios stay the same only when both parts are <i>multiplied</i> by the same number.</p>`
    },
    {
      id: "linked", title: "Linked ratios and mixtures",
      short: "When two ratios share a quantity, scale them to the same value for it.",
      body: `<p>If ${M("a : b = 2 : 5")} and ${M("b : c = 3 : 4")}, make b the same in both: multiply the first by 3 and the second by 5. Then ${M("a : b : c = 6 : 15 : 20")}, so ${M("a : c = 6 : 20 = 3 : 10")}.</p>
<p><b>Mixtures</b> are ratios in disguise. The key is to track the ingredient that <b>doesn't change</b>. Add water to a salt solution and the salt stays the same while the total grows. Add pure juice to a drink and the water stays the same.</p>`,
      worked: { title: "Worked example: strengthen a mixture",
        stem: "A 10-liter drink is 30% juice. How many liters of pure juice must be added to make the drink 50% juice?",
        steps: [
          ["Juice now.", "30% of 10 = 3 liters."],
          ["Add x liters of juice.", `Juice becomes 3 + x and the total 10 + x: ${M("(3 + x) / (10 + x) = 0.5")}.`],
          ["Solve.", `${M("3 + x = 5 + 0.5x")}, so ${M("0.5x = 2")} and x = 4.`],
          ["Check.", "7 liters of juice in 14 liters is 50% ✓. Shortcut: the water, 7 liters, never changes, and at the end it must be half the drink, so the total is 14."]] }
    },
    {
      id: "sat", title: "How the SAT makes it harder",
      short: "Part versus whole, units that don't match, and ratios of ratios.",
      body: `<ul><li><b>Part : part versus part : whole.</b> \"The ratio of red to blue is 2 : 7\" versus \"2 out of every 7 are red\". The second means red : blue = 2 : 5 (if every item is red or blue).</li>
<li><b>Mismatched units.</b> A recipe in cups and a question in tablespoons, or a scale in centimeters and a distance in meters. Convert so each position in the proportion has one unit.</li>
<li><b>The answer is a different part.</b> You find one part, but the question asks for the total, or the difference between two parts.</li>
<li><b>Ratio in a table.</b> Two-way tables hide ratios: \"what is the ratio of students who chose art to students who chose music among seniors only?\" Read only the row asked about.</li>
<li><b>Changing totals.</b> Items added or removed after the first ratio. Use the ${M("k")} method above.</li></ul>`
    },
    {
      id: "timing", title: "Timing and checks",
      short: "Write the units next to every number. Check the answer against the original ratio.",
      body: `<p>Most ratio questions take under a minute. The mistakes come from setup, not arithmetic, so label every number with its unit or category before you write a proportion.</p>
<p>Always check: put your answer back into the ratio and see that it simplifies correctly, and make sure the parts add to the total if one was given. Desmos helps with messy proportions: type ${M("3/2 = 4.5/y")} and it solves for ${M("y")} straight away.</p>`
    }
  ],
  check: [
    { lvl: "Easy", stem: "At a shelter, the ratio of cats to dogs is 2 : 3. There are 45 cats and dogs in all. How many cats are there?", num: 18,
      exp: "5 parts make 45, so one part is 9. Cats: 2 × 9 = 18." },
    { lvl: "Easy", stem: `If ${M("5/8 = x/40")}, what is the value of ${M("x")}?`, choices: ["25", "64", "37", "8"], answer: 0,
      why: ["40 is 8 × 5, so x = 5 × 5 = 25.", "This cross-multiplies the wrong pair: 8 × 40 ÷ 5.", "This adds 32 to the top because 40 − 8 = 32.", "8 is the denominator of the first fraction; the scale factor is 5."] },
    { lvl: "Medium", stem: "A paint color mixes blue and yellow in the ratio 5 : 2. How many liters of yellow are needed with 7.5 liters of blue?", num: 3,
      exp: "5/2 = 7.5/y, so 5y = 15 and y = 3." },
    { lvl: "Medium", stem: "On a map, 1 inch represents 12 miles. Two towns are 54 miles apart. How far apart are they on the map, in inches?", choices: ["4.5", "648", "42", "66"], answer: 0,
      why: ["54 ÷ 12 = 4.5 inches.", "This multiplies instead of dividing.", "This subtracts 12.", "This adds 12."] },
    { lvl: "Medium", stem: `If ${M("a : b = 3 : 4")} and ${M("b : c = 6 : 5")}, what is ${M("a : c")}?`, choices: ["9 : 10", "3 : 5", "3 : 4", "5 : 8"], answer: 0,
      why: ["Make b equal 12 in both: a : b : c = 9 : 12 : 10, so a : c = 9 : 10.", "This uses 3 : 5 without matching b.", "This repeats a : b.", "This multiplies across in the wrong way: 3 × 5 and 4 × 6 give 15 : 24, which is 5 : 8."] },
    { lvl: "Hard", stem: "A 12-liter solution is 25% salt. How many liters of water must be added to make it 20% salt?", num: 3,
      exp: "Salt: 0.25 × 12 = 3 liters, which doesn't change. 3 / (12 + w) = 0.20 gives 12 + w = 15, so w = 3." },
    { lvl: "Medium", stem: "A bakery uses 4 cups of flour for every 30 rolls it makes. How many cups of flour does it need to make 75 rolls?", num: 10,
      exp: "The rolls go from 30 to 75, a factor of 2.5, so the flour is 4 × 2.5 = 10 cups. Or: 4/30 = f/75 gives 30f = 300 and f = 10." },
    { lvl: "Hard", stem: "A bag holds red and green tokens in the ratio 3 : 5. After 8 red tokens are added, the bag holds equal numbers of red and green tokens. How many green tokens are in the bag?", num: 20,
      exp: "Write the amounts as 3k and 5k. Then 3k + 8 = 5k, so k = 4. Green tokens: 5 × 4 = 20 (and red goes from 12 to 20)." }
  ],
  takeaway: "A ratio describes shape, not size: turn it into parts of a whole, line up units before cross-multiplying, and use 3k and 5k when amounts change. Scale linked ratios to share a value, and in mixtures track the amount that stays fixed."
};
