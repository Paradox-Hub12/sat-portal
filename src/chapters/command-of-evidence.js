// Chapter: Command of evidence, text and data (Reading and Writing, Unit 4: Information and Ideas, chapter 2). Drawn by assets/chapter.js.
// All wording, data and examples are original to this site; people, places, the poems and the data are invented.
const FERRIES = `<div class="ch-wrap"><table class="ch-data"><caption style="caption-side:top;text-align:left;font-weight:700;padding:0 0 6px">Average weekly riders on four ferry routes</caption><thead><tr><th scope="col">Route</th><th scope="col">2015</th><th scope="col">2023</th></tr></thead>
<tbody><tr><th scope="row">North</th><td>1,200</td><td>2,900</td></tr><tr><th scope="row">Harbor</th><td>3,400</td><td>3,600</td></tr><tr><th scope="row">Mill</th><td>800</td><td>2,100</td></tr><tr><th scope="row">East</th><td>2,500</td><td>2,300</td></tr></tbody></table></div>`;
const POWER = `<div class="ch-wrap"><table class="ch-data"><caption style="caption-side:top;text-align:left;font-weight:700;padding:0 0 6px">Average monthly electricity use per household (kWh)</caption><thead><tr><th scope="col">Neighborhood</th><th scope="col">Houses built</th><th scope="col">Before thermostats</th><th scope="col">After thermostats</th></tr></thead>
<tbody><tr><th scope="row">Ashby</th><td>1950s</td><td>980</td><td>790</td></tr><tr><th scope="row">Brook</th><td>1960s</td><td>940</td><td>770</td></tr><tr><th scope="row">Cole</th><td>2010s</td><td>720</td><td>700</td></tr><tr><th scope="row">Dale</th><td>2010s</td><td>700</td><td>690</td></tr></tbody></table></div>`;

module.exports = {
  h1: "Command of evidence: text and data",
  unit: "Reading and Writing · Unit 4: Information and Ideas · Chapter 2",
  minutes: 18,
  lesson: "command-of-evidence-textual",
  next: ["inferences", "Inferences"],
  intro: "This is the full chapter on evidence questions: how to pin down exactly what a claim says, what makes a finding support or weaken it, how to choose a quotation that proves a point about a poem or story, and how to read a table or graph so you pick the choice that is both accurate and on point.",
  inShort: [
    "Write the claim in your own words, including every part of it: who, what, and compared with what.",
    "Support means the choice makes the claim more likely; weaken means less likely. A choice can be true and still irrelevant.",
    "For a quotation, pick the one that shows the exact idea in the claim, not just the same topic.",
    "With data, a choice must be accurate to the numbers AND match the claim. Check both, in that order."
  ],
  keys: [
    { big: "Claim", t: "Pin it down", d: "Every part of it, exactly." },
    { big: "↑ / ↓", t: "Support or weaken", d: "Does it make the claim more or less likely?" },
    { big: "True + relevant", t: "Data choices", d: "Right numbers, right point." }
  ],
  sections: [
    {
      id: "why", title: "What evidence questions test",
      short: "You're given a claim and asked which piece of evidence fits it. The skill is matching evidence to the exact claim, not just the topic.",
      body: `<p>Scientists, historians and critics all make claims and back them with evidence. These questions put you in the reviewer's seat: here's a claim, which finding, quotation or data point actually backs it up (or undercuts it)?</p>
<p>The trap is that every choice is on the same topic. If the claim is about birds singing in cities, all four choices will mention birds, singing or cities. Only one will speak to the <b>specific relationship</b> the claim describes. That's why the first step is always to state the claim precisely, with all its parts.</p>
<p>A good habit: before looking at the choices, describe what the ideal evidence would look like. \"To support this, I'd want a study showing city birds sing higher than forest birds of the same species.\" Then find the choice closest to that.</p>`
    },
    {
      id: "textual", title: "Supporting and weakening a claim",
      short: "Support makes the claim more likely; weaken makes it less likely. The right choice speaks directly to the claim, not just its topic.",
      body: `<p>Claim: <i>honeybees remember the color of the flowers that gave them the most nectar</i>. Support needs bees returning to the color that rewarded them. A finding about how far bees fly, or how much nectar different flowers make, is on topic but doesn't test the claim.</p>
<p><b>To weaken</b> a claim, look for evidence that the claimed cause didn't produce the effect, that the effect happened without the cause, or that something else explains it. Claim: <i>a new reading program raised test scores</i>. Weakening evidence: scores rose just as much at schools that didn't use the program.</p>
<p>Break a cause-and-effect claim into its parts: the cause, the effect, and who it applies to. A choice that changes any one of those parts (a different group, a different effect) doesn't test the claim.</p>`,
      more: `<p><b>Three ways to weaken a cause-and-effect claim.</b> (1) The effect happened <b>without</b> the cause: scores rose at schools that never used the program. (2) The cause happened <b>without</b> the effect: schools that used the program saw no rise. (3) <b>Something else</b> explains the effect: the schools that used the program also hired more teachers that year. Strengthening evidence does the opposite: the effect appears where the cause is, and not where it isn't.</p>
<p><b>Strength matters.</b> The question asks for the finding that would <i>most directly</i> support or weaken. A finding that helps a little but needs an extra assumption loses to one that speaks to the claim head-on.</p>`,
      lab: { type: "steps", title: "Support or weaken?",
        intro: "Claim: \"A town's new bike lanes reduced car accidents on Main Street.\"",
        sets: [
          { name: "Sort the findings", steps: [
            ["Finding: accidents on Main Street fell by half after the lanes opened, while other streets saw no change.", "Supports: the drop happened where the lanes are."],
            ["Finding: accidents fell by half on every street in town, with or without lanes.", "Weakens: something else probably caused the drop."],
            ["Finding: more people bike on Main Street than on any other street.", "Irrelevant: it doesn't speak to accidents."]] }
        ] },
      trap: { title: "Trap: the opposite result", html: `<p>One wrong choice often has the right pieces but reverses the result, such as bees favoring the color that gave them the <b>least</b> nectar. Read comparisons slowly, and check which group did more.</p>` }
    },
    {
      id: "quotes", title: "Quotations from literature",
      short: "Pick the quotation that shows the exact idea in the claim, not just the same topic.",
      body: `<p>Some questions give a claim about a poem, story or play and ask which quotation illustrates it. Every quotation comes from the same work, so all four share its topic. The right one shows the <b>specific quality</b> the claim names.</p>
<p>If the claim is that a character feels out of place, the right quotation shows discomfort or not belonging, not merely a description of the setting. If the claim is that the speaker finds hope in winter, the right quotation must contain both winter and hope.</p>
<p>Method: underline the key words in the claim (often two: a subject and a quality). Then check each quotation for both. A quotation with only one of them is wrong.</p>`,
      worked: { title: "Worked example: two parts of a claim",
        stem: "Claim: in the poem, the speaker sees the storm as frightening but also beautiful. Which quotation fits best? (1) \"The thunder shook the windows in their frames\" (2) \"I could not look away from lightning's silver branches, though I shook\" (3) \"The rain fell on the garden all night long\" (4) \"By morning, the sky was a clean, pale blue\"",
        steps: [
          ["Key parts of the claim.", "Frightening AND beautiful."],
          ["Quotation 1.", "Frightening, but no beauty."],
          ["Quotation 2.", "\"Could not look away\" and \"silver branches\" (beauty) plus \"I shook\" (fear). Both parts. ✓"],
          ["Quotations 3 and 4.", "Neither shows fear or the storm's beauty."]] }
    },
    {
      id: "data", title: "Using tables and graphs",
      short: "Read the title, labels and units. Then check each choice for accuracy and for fit with the claim.",
      body: `<p>Quantitative evidence questions give a short text with a claim plus a table or graph. Work in this order:</p>
<ol><li><b>Read the title and labels.</b> What is being measured, in what units, for which groups and years?</li>
<li><b>Find the claim in the text.</b> It's usually the last sentence: \"…which suggests that…\".</li>
<li><b>Check each choice for accuracy.</b> Cross out any choice that misreads the numbers.</li>
<li><b>Check the survivors for relevance.</b> Of the accurate choices, which one speaks to the claim?</li></ol>
${FERRIES}<p>From this table: North rose by 1,700 riders a week and Harbor by only 200. East is the only route that fell. A claim about \"routes that started small\" would point you to North and Mill; a claim about \"the busiest route\" would point you to Harbor.</p>`,
      lab: { type: "steps", title: "Data walkthrough",
        intro: "Claim: \"The Harbor route stayed the busiest ferry route.\" Use the table above.",
        sets: [
          { name: "Test the claim", steps: [
            ["2015: Harbor 3,400 is the highest.", "Check 2023 too."],
            ["2023: Harbor 3,600 beats North 2,900.", "Highest both years."],
            ["The data support the claim.", "Harbor grew only 200, but the claim is about being busiest, not growing most."]] }
        ] },
      more: `<p><b>Graph tips.</b> On a line graph, check whether the vertical axis starts at zero: a line that looks steep may cover only a small change. On a bar graph with groups, find the legend first, so you know which bar is which. When a claim compares two groups, the right choice must mention both groups.</p>
<p><b>\"Most\", \"increase\" and \"all\".</b> Pay attention to these words in the claim and the choices. \"Increased the most\" is about the size of the change, not the final value. \"All four routes grew\" is false if even one fell.</p>`
    },
    {
      id: "sat", title: "How the SAT makes it harder",
      short: "True-but-irrelevant choices, claims with several parts, and data choices that are accurate about the wrong thing.",
      body: `<p><b>True but irrelevant.</b> In data questions, usually two or three choices describe the table correctly. Only one connects to the claim. Accuracy gets a choice into the final round; relevance wins it.</p>
<p><b>Multi-part claims.</b> \"Older houses saved more than newer ones\" needs both kinds of house in the answer. A choice about only the older houses is incomplete.</p>
<p><b>Hypothetical wording.</b> \"Which finding, if true, would…\" means you don't judge whether the finding is likely, only what it would mean if it were true.</p>
<p><b>Timing.</b> About 60 to 75 seconds. Data questions go faster if you read the claim before studying the table.</p>`
    }
  ],
  check: [
    { lvl: "Easy", passage: "<p>Psychologist Oren Halevi hypothesizes that office workers who take a short walk during a break come up with more new ideas afterward than workers who spend the break sitting at their desks.</p>", stem: "Which finding, if true, would most directly support Halevi's hypothesis?", choices: ["Workers who walked during a ten-minute break listed more new uses for a common object afterward than workers who sat.", "Workers who walked during breaks reported enjoying their breaks more than workers who sat did.", "Most office workers in the study said that they prefer to take their breaks in the afternoon.", "Workers who sat during a ten-minute break listed more new uses for a common object afterward than workers who walked."], answer: 0,
      why: ["It compares new ideas after walking and after sitting, as the hypothesis does.", "Enjoyment isn't the same as new ideas.", "Break timing doesn't test the hypothesis.", "This is the opposite of the hypothesis."] },
    { lvl: "Medium", passage: "<p>A team studying Lake Corrin proposes that the lake's summer algae blooms are caused mainly by fertilizer washing in from the farms that surround it.</p>", stem: "Which finding, if true, would most directly weaken the team's proposal?", choices: ["Blooms were just as frequent in years when the nearby farms used almost no fertilizer.", "Blooms were most common in the weeks after heavy rains washed fertilizer into the lake.", "The farms around the lake have grown larger over the past decade.", "Algae blooms can make the water of a lake unsafe for swimming."], answer: 0,
      why: ["If blooms happen without fertilizer, fertilizer probably isn't the main cause.", "This supports the proposal.", "Farm size doesn't test the cause of blooms.", "This is about effects of blooms, not their cause."] },
    { lvl: "Medium", passage: `<p>A transit official claims that the faster boats added in 2018 to the North and Mill routes led to large increases in ridership on those two routes.</p>${FERRIES}`, stem: "Which choice best uses data from the table to support the official's claim?", choices: ["Weekly riders more than doubled on the North and Mill routes but changed only slightly on the other two routes.", "The Harbor route had more weekly riders than any other route in both 2015 and 2023, and its ridership grew by 200 over that time.", "Weekly ridership on the East route fell by 200 between 2015 and 2023.", "In 2023, the Mill route had more weekly riders than the North route, even though Mill had fewer riders than North in 2015."], answer: 0,
      why: ["Accurate, and it shows big growth only where faster boats were added.", "True, but it says nothing about North or Mill.", "True, but it's about a route without faster boats.", "False: Mill had 2,100 and North had 2,900."] },
    { lvl: "Medium", passage: "<p>In a poem, the speaker returns to an empty house where she lived as a child. A student claims that the speaker portrays the house as still feeling alive despite being abandoned.</p>", stem: "Which quotation from the poem most effectively illustrates the student's claim?", choices: ["\"Its windows catch the morning like an eye that slowly opens\"", "\"No one has climbed the stairway since the winter of the flood\"", "\"The garden gate is rusted, and the path is thick with weeds\"", "\"I left the key beneath the stone where we had always left it\""], answer: 0,
      why: ["Comparing the windows to a waking eye makes the house seem alive.", "This shows emptiness, not life.", "This shows neglect, not life.", "This is the speaker's memory, not how the house seems."] },
    { lvl: "Medium", passage: `<p>An energy researcher claims that installing smart thermostats cut electricity use far more in neighborhoods with older houses than in neighborhoods with newer houses.</p>${POWER}`, stem: "Which choice best uses data from the table to support the researcher's claim?", choices: ["Use fell by 190 and 170 kWh in Ashby and Brook, which have older houses, but by only 20 and 10 kWh in Cole and Dale.", "Households in Ashby used more electricity than households in any other neighborhood both before and after the thermostats were installed.", "Households in Dale used less electricity than households in any other neighborhood after the thermostats were installed.", "Electricity use fell by more in Cole, where houses are newer, than in Brook, where the houses were built in the 1960s."], answer: 0,
      why: ["Accurate, and it compares older and newer neighborhoods as the claim does.", "True, but it doesn't compare how much use fell.", "True, but it says nothing about older houses or the size of the drop.", "False: Cole fell by 20 and Brook by 170."] },
    { lvl: "Medium", passage: "<p>Historian Rafael Ortega claims that the town of Larkin grew mainly because a railway reached it in 1872, bringing new businesses and workers.</p>", stem: "Which finding, if true, would most directly weaken Ortega's claim?", choices: ["Larkin's population had already doubled between 1860 and 1870, before the railway arrived.", "Most of the people who moved to Larkin after 1872 found work that was connected to the railway.", "Several new shops opened near Larkin's railway station in the years after 1872.", "The railway that reached Larkin in 1872 was later extended to two other small towns nearby."], answer: 0,
      why: ["If the town was already growing fast before 1872, the railway probably wasn't the main cause.", "This supports the claim.", "This also supports the claim.", "This is about other towns, not what caused Larkin's growth."] },
    { lvl: "Hard", passage: "<p>In a poem, the speaker describes her first week in a large city. A student claims that the speaker feels overwhelmed by the city's constant activity.</p>", stem: "Which quotation from the poem most effectively illustrates the student's claim?", choices: ["\"Every corner hurls its noise at me; I lose the edges of a thought\"", "\"The city's towers glitter in the early light like rows of folded paper\"", "\"My aunt's apartment sits above a bakery that opens long before dawn each day\"", "\"At night I write long letters home and tell my mother about the parks\""], answer: 0,
      why: ["Noise hurled at her and losing her thoughts show she's overwhelmed by activity.", "This describes the city's beauty, not feeling overwhelmed.", "This describes where she lives, not her feelings about the city.", "This shows her writing home, not how she feels about the activity."] }
  ],
  takeaway: "Pin down every part of the claim and imagine the ideal evidence before you look. Support makes the claim more likely, weaken makes it less likely, and topic alone isn't enough. For quotations, match every key word of the claim; for data, the choice must be both accurate and on point."
};
