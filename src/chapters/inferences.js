// Chapter: Inferences (Reading and Writing, Unit 4: Information and Ideas, chapter 3). Drawn by assets/chapter.js.
// All wording and examples are original to this site; people and places named in them are invented.
const IQ = "Which choice most logically completes the text?";

const TRAPS = `<div class="ch-wrap"><table class="ch-data"><thead><tr><th scope="col">Trap</th><th scope="col">What it looks like</th><th scope="col">Why it's wrong</th></tr></thead>
<tbody>
<tr><th scope="row">Too strong</th><td style="text-align:left">Words like always, never, all, proves, only</td><td style="text-align:left">The evidence backs a smaller claim than this.</td></tr>
<tr><th scope="row">Not in the text</th><td style="text-align:left">Something you might know from life, or a detail the passage never gives</td><td style="text-align:left">Nothing on the page lets you check it.</td></tr>
<tr><th scope="row">Backward</th><td style="text-align:left">Has B leading to A when the text has A leading to B</td><td style="text-align:left">The order of events matters. Related slip: treating two things that simply occur together as cause and effect.</td></tr>
<tr><th scope="row">One step too far</th><td style="text-align:left">A conclusion that would need one more fact</td><td style="text-align:left">The text stops before it gets there.</td></tr>
<tr><th scope="row">Right start, wrong finish</th><td style="text-align:left">Opens with an accurate paraphrase, then adds a clause the text doesn't support or that ignores the last sentence</td><td style="text-align:left">Every clause has to hold, not just the first.</td></tr>
</tbody></table></div>`;

module.exports = {
  h1: "Inferences",
  unit: "Reading and Writing · Unit 4: Information and Ideas · Chapter 3",
  minutes: 20,
  lesson: "inferences",
  intro: "This is the full chapter on inference questions: what the SAT means by \"most logically completes\", how to chain the facts in a text into a conclusion, the five traps that catch careful readers, and how to read a character's feelings from small details. These are often the hardest questions in a module, and the method below makes them far more predictable.",
  inShort: [
    "Line up the facts in the text like steps in a proof. The answer is the next small step, not a leap.",
    "Prefer careful words (may, suggests, some) over extreme ones (always, never, all) unless the text is that strong.",
    "Reject any choice that needs information the text doesn't give, even if it's true in real life.",
    "The answer must fit every fact in the text, especially the last sentence before the blank."
  ],
  keys: [
    { big: "A + B → ?", t: "Chain the facts", d: "The answer is the next link." },
    { big: "May", t: "Careful claims", d: "Extreme words are usually wrong." },
    { big: "Only this text", t: "No outside facts", d: "Everything must come from the text." }
  ],
  sections: [
    {
      id: "why", title: "What an inference is (and isn't)",
      short: "An inference is a conclusion the text's facts force, even though the text doesn't state it. It's not a guess or a creative idea.",
      body: `<p>In everyday life, \"inference\" can mean a hunch. On the SAT it means something stricter: a conclusion that <b>must</b> follow, or very nearly must, from what the text says. If you can imagine a reasonable reader disagreeing with your answer based on the text alone, it isn't the inference the test wants.</p>
<p>Most SAT inference questions end with a blank: <i>…This suggests that ______</i>. The text has set up two or three facts, and the blank is where the writer would state the conclusion. Your job is to write that conclusion yourself, then find the choice that matches.</p>
<p>The right answer often feels almost too obvious once you've lined up the facts. That's a good sign. Wrong answers feel more interesting because they go further, bring in outside ideas, or sound more dramatic.</p>
<p><b>The next rung.</b> Think of the text as the lower rungs of a ladder. The right answer is the very next rung, resting on the ones the text has already built. A choice that skips several rungs, or needs a rung the text never supplied (an outside fact), can't hold your weight. Expect the right answer to be the <b>smallest</b> conclusion that still follows; it often looks plain next to the others, and that is fine.</p>`,
      labs: [ { type: "choices", title: "One step or a leap?",
        intro: "Each scenario has one ending that follows in a single step. Tap every ending to see why the others fail.",
        sets: [
          { name: "Museum bench", stem: `<p>When a museum moved a small landscape painting to a new wall, visitors began spending about twice as long in front of it. The new spot also had a bench facing the painting. A month later, staff removed the bench but left the painting where it was, and viewing times fell back to their old level. This suggests that <span class="ch-blank">______</span></p>`, choices: [
            ["the bench, more than the painting's new location, explains the longer viewing times.", true, "One step: with the painting unmoved, taking the bench away undid the change."],
            ["visitors were tired because the museum had recently added several new galleries.", false, "Not in the text. New galleries and tired visitors are never mentioned."],
            ["people never look closely at a painting unless they can sit down in front of it.", false, "Too strong. One painting in one museum can't support \"never\"."],
            ["staff added the bench because visitors were already lingering at the painting.", false, "Backward. The bench came with the new spot; the longer viewing followed it."]] },
          { name: "Chess club", stem: `<p>At one middle school, students in the chess club score higher on the yearly math test than students who are not in the club. School records show, however, that the club's members also scored higher on the same test in the year before they joined. This suggests that <span class="ch-blank">______</span></p>`, choices: [
            ["the club may not be the reason its members score higher on the math test.", true, "They were already ahead before joining, so the gap can't simply be credited to the club."],
            ["the members' families probably pay for private math tutoring outside school.", false, "Not in the text. Tutoring is a guess the passage never supports."],
            ["after-school clubs can never improve a student's grades in any subject.", false, "Too strong. One club and one test can't support a claim about every club and subject."],
            ["the chess club raises its members' math scores by about the same amount each year.", false, "Ignores the key fact: the members' scores were already higher before the club could affect them."]] }
        ] } ]
    },
    {
      id: "chain", title: "Chain the facts",
      short: "Write the facts as a short chain. Ask: what must be true if all of these are?",
      body: `<p>Treat the text like a short argument. Label each fact, then connect them:</p>
<p><i>All of the tickets for the first show sold out in an hour. The theater added a second show.</i> Fact 1: high demand. Fact 2: the theater responded by adding a show. A logical conclusion: the theater expected more people to want tickets. <b>Not</b>: the second show sold out too (the text doesn't say), or the theater raised its prices (nothing about prices).</p>
<p>Pay the most attention to the sentence just before the blank. It usually contains the fact the conclusion depends on most, often introduced by <i>however</i>, <i>but</i> or <i>yet</i>.</p>
<p><b>Setup, twist, conclusion.</b> Do this before you read the choices. The wrong choices reuse the passage's own words, so they will all sound familiar.</p>
<ol><li><b>Setup:</b> what does the text present as normal, expected or already believed?</li>
<li><b>Twist:</b> what new fact pushes against it? Words such as <i>but</i>, <i>even so</i>, <i>unexpectedly</i> or <i>in fact</i> often mark it.</li>
<li><b>Conclusion:</b> what is the smallest statement that fits both? Say it to yourself, then look for the choice that says that much and no more.</li></ol>`,
      more: `<p><b>Predict before you read the choices.</b> Cover the choices and finish the sentence in your own words. Your version doesn't need to be elegant: \"so the birds probably…\" is enough. Then look for the choice that says the same thing. This stops the more dramatic wrong answers from pulling you in.</p>
<p><b>Comparisons and controls.</b> Many science inference texts describe a comparison: two groups, two places, before and after. The conclusion is almost always about the one thing that differed between them. If the only difference between two groups of students was the study method, the conclusion is about the method. If a test changed one factor (adding noise) and nothing happened, the conclusion is that this factor probably isn't the cause.</p>`,
      lab: { type: "steps", title: "Inference walkthrough",
        intro: "Text: A shipwreck held coins minted in 1734 and 1736, but none from any later year. Records show the ship's port made new coins every year. This suggests that the ship sank ___",
        sets: [
          { name: "Chain it", steps: [
            ["Fact 1: newest coins are from 1736.", "Fact 2: new coins appeared every year."],
            ["If it sank much later, it would likely carry newer coins.", "So it probably sank soon after 1736."],
            ["Answer: \"in or shortly after 1736.\"", "Not \"in 1734\" (it held 1736 coins) and not \"because of a storm\" (no evidence)."]] },
          { name: "Contrast before the blank", steps: [
            ["Most plants in the meadow bloom in spring. The blue gentian, however, blooms in late autumn, when few other flowers are open. Bees visiting the meadow in autumn therefore ___", "Find the key fact: the gentian blooms when few others do."],
            ["Bees in autumn have few choices.", "So they likely depend heavily on the gentian."],
            ["Answer: \"probably rely on the gentian for much of their food.\"", "Not \"prefer blue flowers\" (the text doesn't say), and not \"never visit spring flowers\"."]] }
        ] },
      trap: { title: "Trap: too far", html: `<p>A choice that sounds smart but goes one step further than the text, like naming a cause the text never gives, is wrong. The answer should feel almost obvious once you've lined up the facts.</p>` },
      labs: [ { type: "choices", title: "Build the chain first",
        intro: "Pick a prediction before the choices appear.",
        sets: [
          { name: "Music trial", stem: `<p>Some greenhouse growers play music to their plants, saying it makes them grow faster. In one trial, tomato plants that heard music for eight hours a day grew 12 percent taller than plants kept in silence. The speakers, however, had cooling fans that blew a gentle breeze over the plants, and when the fans were run without any music, those plants grew just as tall as the music group. This suggests that the extra growth <span class="ch-blank">______</span></p>`,
            gate: { q: "Setup: the music group grew taller. Twist: fans alone gave the same growth. Prediction?", opts: [["The music made the plants grow taller.", false, "That is the growers' belief, but the fan-only plants grew just as tall without any music."], ["The breeze from the fans, not the music, likely explains it.", true, "Same growth with the fans and no music, so the moving air is the better explanation."]] },
            choices: [["may have come from the moving air rather than from the music.", true, "Matches the prediction, with a careful \"may\"."], ["proves that music has no effect on any kind of living thing.", false, "Too strong. One trial on tomatoes can't support \"proves\" or \"any\"."], ["happened because the speakers also warmed the air around the plants.", false, "Not in the text. Warmth is never mentioned; the text names a breeze."], ["shows that tomato plants grow best in complete silence.", false, "The silent plants grew the least, so this runs against the text."]] },
          { name: "Town bridge", stem: `<p>Historians long believed that a medieval town's sudden growth after 1250 began when a new bridge brought traders across the river. Tree-ring dating, however, shows that the bridge's timbers were cut around 1290, decades after the growth started. Town records also show that in 1247 the town won the right to hold a weekly market. Taken together, these findings suggest that <span class="ch-blank">______</span></p>`,
            gate: { q: "Two facts here. What do the tree-ring date and the market record add up to?", opts: [["The bridge came too late to start the growth, and the market fits the timing better.", true, "1290 is after the growth began; 1247 is just before it."], ["The bridge was probably built to replace an older, smaller bridge.", false, "Not in the text. No earlier bridge is mentioned."]] },
            choices: [["the weekly market may explain the town's early growth better than the bridge does.", true, "Uses both facts: the bridge is too late, and the market's date fits."], ["bridges never help medieval towns grow or attract new trade.", false, "Too strong. The text only says this bridge came too late to start the growth."], ["the market was created because the new bridge brought traders to the town.", false, "Backward in time: the market (1247) came decades before the bridge (about 1290)."], ["tree-ring dating gives unreliable dates for timbers that sat in rivers.", false, "Not in the text. Nothing questions the dating method."]] }
        ] } ]
    },
    {
      id: "traps", title: "The five traps",
      short: "Wrong answers are built in predictable ways. Learn to name them.",
      body: `${TRAPS}
<p>When two choices are left, check each against the trap list. The one that is more careful, stays inside the text, and uses every fact is almost always right.</p>`,
      worked: { title: "Worked example: the careful answer",
        stem: "In a survey of a city's parks, playgrounds that had shade trees were used about twice as often on sunny summer afternoons as playgrounds without them. On cloudy summer days, the two kinds of playground were used about equally. These results suggest that ______",
        steps: [
          ["Fact 1.", "On sunny summer afternoons, shaded playgrounds were used twice as much."],
          ["Fact 2.", "On cloudy days, use was about equal."],
          ["Chain.", "The difference appears only when it's sunny, so shade, not something else about those parks, likely explains it."],
          ["Answer.", "\"shade may be an important reason families choose a playground on sunny summer days.\" Not \"all playgrounds without trees should be closed\" (extreme) or \"children prefer cloudy days\" (not in the text)."]] },
      labs: [ { type: "sort", title: "Trap spotter",
        intro: "The text: A city counts walkers on Elm Street with an automatic counter mounted on a lamp post. After a cafe set out sidewalk tables beneath the post, the daily count fell by 40 percent, and planners suspected that fewer people were visiting the street. Hand counts over a full week, however, found as many people as before: many were sitting at the tables or stepping around them, out of the counter's view. Planners who rely only on the automatic counter may risk ______ Sort each possible ending.",
        bins: ["Valid", "Too strong", "Backward", "Not in the text", "Right start, wrong finish"],
        items: [
          ["\"…underestimating how many people use Elm Street while the tables are out.\"", 0, "The counter misses people the hand counts found. One step."],
          ["\"…concluding that sidewalk cafes drive every walker away from every street in the city.\"", 1, "\"Every\" twice: the text is about one street, and walkers didn't actually leave."],
          ["\"…believing that the falling count is what led the cafe to set out its tables.\"", 2, "The tables came first; the count dropped afterward."],
          ["\"…missing late-night walkers after the counter's battery runs low.\"", 3, "Batteries and late nights never come up."],
          ["\"…undercounting Elm Street's walkers, most of whom have moved to a quieter street nearby.\"", 4, "The first half fits; the second half contradicts the hand counts, which found the walkers still on Elm Street."]
        ], end: "An ending is only as strong as its weakest clause. Read each one all the way to the period." } ]
    },
    {
      id: "hedges", title: "Matching the strength of the evidence",
      short: "Words like may, suggests, likely and some are usually right. Proves, always and all are usually wrong.",
      body: `<p>Science texts on the SAT almost never prove anything; they suggest. So the right completion usually uses careful language: <i>may help, could explain, is likely to, some of</i>. If a choice says a study <i>proves</i> something, or that a result applies to <i>all</i> cases, check whether the text really goes that far. It almost never does.</p>
<p>The reverse can also happen: a choice so weak it says nothing (\"the results may or may not matter\") isn't a conclusion. The right answer is as strong as the evidence, no stronger and no weaker.</p>
<p><b>Watch the scope, too.</b> If something helped but didn't fully solve a problem, the right answer says exactly that: <i>reduced but did not prevent</i>, <i>partly offset</i>, <i>in some cases</i>.</p>`,
      worked: { title: "Worked example: each choice, one by one",
        stem: "A coastal town laid a row of sand-filled mesh tubes along one stretch of beach to slow erosion. Over five years, that stretch lost 40 percent less sand than the unprotected stretch beside it, though it still lost some sand every year. These results suggest that the tubes ______ (A) stopped erosion along the protected stretch entirely. (B) reduced erosion along the protected stretch but did not prevent it. (C) were laid because the unprotected stretch had already lost 40 percent of its sand. (D) slowed erosion and also brought more nesting birds to the beach.",
        steps: [
          ["Facts.", "40 percent less sand lost, but some sand still lost every year."],
          ["Choice A.", "Too strong: \"entirely\" is contradicted by \"still lost some sand every year\"."],
          ["Choice B.", "Matches both facts exactly: less erosion, not zero erosion. ✓"],
          ["Choice C.", "Backward, and it misreads the number: 40 percent is the difference between the stretches after the tubes, not a reason for laying them."],
          ["Choice D.", "Right start, wrong finish: birds are never mentioned."]] }
    },
    {
      id: "literary", title: "Inferences about characters",
      short: "Actions and details reveal feelings. Name the feeling the details point to.",
      body: `<p>Fiction questions ask what you can infer about a character. Writers rarely say \"she was nervous\"; they show it. A character who keeps checking the door and answers questions with one word is probably distracted or worried. Someone who laughs a little too loudly at a boss's joke may want approval.</p>
<p>List the details, then ask what single feeling or trait explains all of them. Pick the choice that the details support, not one that invents a backstory (\"he is late for an appointment\") the text never mentions.</p>`,
      worked: { title: "Worked example: reading a character",
        stem: "Noa read the acceptance letter twice, folded it into a tiny square and slid it under her phone case. At dinner she said nothing about it, but she kept smiling at nothing and twice forgot to pass the salt. Which choice is best supported by the text?",
        steps: [
          ["List the details.", "Reads the letter twice; hides it carefully; says nothing; smiles at nothing; is distracted at dinner."],
          ["Find one feeling that explains them all.", "Quiet, private happiness: she's thrilled but not ready to share the news."],
          ["Rule out the invented backstory.", "\"Noa expects her family to disapprove\" might explain the secrecy, but nothing in the text says so, and it doesn't explain the smiling."],
          ["Rule out the overreach.", "\"Noa has decided to turn the offer down\" goes against the smiling and the careful way she keeps the letter."],
          ["Answer.", "Noa is delighted by the news but is keeping it to herself for now."]] }
    },
    {
      id: "sat", title: "How the SAT makes it harder",
      short: "Dense science texts, three-fact chains, and a final sentence that changes everything.",
      body: `<p><b>Dense texts.</b> Translate each sentence into plain words before you chain them. \"The variable was positively correlated with the outcome\" becomes \"when one went up, so did the other\".</p>
<p><b>Three-fact chains.</b> Hard questions need all three facts. If your answer uses only two, look again at the one you skipped.</p>
<p><b>The last sentence.</b> The sentence before the blank often adds a twist (\"however, in one group…\"). Make sure your conclusion fits it.</p>
<p><b>Timing.</b> These deserve 75 to 90 seconds. If you're stuck, eliminate extreme and outside choices, pick from what's left, and move on.</p>`
    }
  ],
  check: [
    { lvl: "Easy", passage: "<p>Most of the fish species in Lake Tarrow need cold water to survive. Over the past twenty years, the lake's average summer temperature has risen by 3°C. Researchers therefore expect that ______</p>", stem: IQ, choices: ["the number of cold-water fish species in the lake may decline.", "the lake may soon contain no fish of any kind, cold-water or otherwise.", "warm-water fish will be unable to live in the lake.", "the lake's summer temperature will begin to fall."], answer: 0,
      why: ["Warmer water threatens fish that need cold water.", "Too extreme: not every fish needs cold water.", "Warmer water wouldn't keep warm-water fish out.", "Nothing suggests the trend will reverse."] },
    { lvl: "Easy", passage: "<p>Theo glanced at the clock for the third time in five minutes, then straightened the same stack of papers he had already straightened twice. When his phone buzzed, he grabbed it before the first ring had finished.</p>", stem: "Based on the text, what can most reasonably be inferred about Theo?", choices: ["He is anxiously waiting for news.", "He is late for an important appointment.", "He is bored by the work on his desk.", "He is searching for a missing document."], answer: 0,
      why: ["Checking the clock and grabbing the phone show anxious waiting.", "Nothing says he has somewhere to be.", "His quick reaction to the phone doesn't suggest boredom.", "He straightens papers but isn't looking for one."] },
    { lvl: "Easy", passage: "<p>The town's only grocery store closed in March. Since then, the bus route that runs to the next town, which has two grocery stores, has carried nearly twice as many riders on weekends. This pattern suggests that ______</p>", stem: IQ, choices: ["many residents may now be taking the bus to shop in the next town.", "the bus company raised its weekend fares for every rider soon after March.", "the town's grocery store may reopen within a year.", "residents of the next town have mostly stopped riding the weekend bus."], answer: 0,
      why: ["The store closed, and weekend riders to a town with stores doubled: they're likely going there to shop.", "Nothing is said about fares, and higher fares wouldn't explain more riders.", "Nothing suggests the store will reopen.", "The text is about riders from this town, and ridership went up, not down."] },
    { lvl: "Medium", passage: "<p>At a site in the Senna Valley, archaeologists found many tools made from obsidian, a volcanic glass. The nearest source of obsidian is a mountain range 300 kilometers away, and the valley itself has no volcanic rock. This suggests that the people who lived in the valley ______</p>", stem: IQ, choices: ["obtained obsidian through long-distance travel or trade.", "were the first people anywhere to make tools from obsidian.", "lived in the valley for only a short period of time.", "preferred obsidian to every other material for their tools."], answer: 0,
      why: ["The obsidian had to come from far away.", "The text says nothing about who was first.", "The text gives no information about how long they stayed.", "Too strong: the text doesn't compare all materials."] },
    { lvl: "Medium", passage: "<p>In a study, two groups of adults learned the names of 20 unfamiliar birds. One group took short practice quizzes while studying, and the other group reread its notes for the same amount of time. On a test the next day, both groups scored about the same, but on a test a week later, the quiz group remembered far more names. These results suggest that ______</p>", stem: IQ, choices: ["practice quizzes may help people keep information for longer.", "rereading notes may help people learn more than taking quizzes does.", "quizzes are the only effective way to learn new names.", "the quiz group spent more time studying than the rereading group."], answer: 0,
      why: ["The groups differed only in method, and the quiz group remembered more later.", "The rereading group remembered less a week later.", "Too extreme: rereading worked about as well the next day.", "The text says both groups studied for the same time."] },
    { lvl: "Medium", passage: "<p>Botanist Kalani Akana noticed that a vine growing on a remote island has large, bright red, tube-shaped flowers, traits common among plants pollinated by birds. On the island, however, no bird visits the flowers; they are pollinated instead by a small lizard. Akana hypothesizes that the vine's ancestors came from the mainland, where nectar-feeding birds are plentiful, which would explain why ______</p>", stem: IQ, choices: ["the vine has flowers suited to bird pollinators even though a lizard pollinates it on the island.", "lizards on the island prefer large, bright red, tube-shaped flowers to flowers of any other color or shape.", "no birds of any kind live anywhere on the island.", "the vine's flowers have grown smaller since its ancestors reached the island."], answer: 0,
      why: ["Mainland ancestors with bird pollinators explain the bird-style flowers.", "The text says nothing about lizards' color preferences.", "The text says no bird visits the flowers, not that no birds live there.", "The text says nothing about the flowers' size changing."] },
    { lvl: "Medium", passage: "<p>The Hallow Pass trail has two routes to the lake. Rangers counted hikers on each route for a month. On days when the lower route was closed for repairs, the number of hikers on the upper route doubled, but the total number of hikers reaching the lake stayed about the same. These counts suggest that ______</p>", stem: IQ, choices: ["hikers who would have used the lower route mostly switched to the upper route rather than skipping the hike.", "the upper route is shorter, flatter and easier to hike than the lower route is.", "hikers usually prefer the lower route because it has far better views of the lake and the hills.", "closing the lower route caused far fewer hikers to reach the lake each day than before."], answer: 0,
      why: ["Upper-route numbers doubled while the total held steady, so hikers switched routes.", "The text says nothing about length or difficulty.", "Nothing in the text mentions views.", "The total stayed about the same."] },
    { lvl: "Medium", passage: "<p>For decades, scientists thought that a small desert lizard survived the hottest hours of the day by burrowing underground. When a team fitted 30 of the lizards with tiny temperature tags, they found that most spent the hottest hours in the shade of thorny shrubs, and only a few ever went underground. The team's finding challenges the earlier view by showing that ______</p>", stem: IQ, choices: ["most of the lizards escaped the heat in some way other than burrowing.", "the lizards may burrow underground even more often than scientists had thought.", "the shade of thorny shrubs is the coolest place in every desert.", "the temperature tags may have made the lizards too heavy to dig burrows."], answer: 0,
      why: ["The tags showed most lizards used shrub shade, not burrows, which is what undercuts the old view.", "Backward: only a few lizards went underground, so this runs against the finding even with \"may\".", "Too strong: the text is about one lizard in one study, and it never compares every place in every desert.", "Not in the text: nothing suggests the tags affected the lizards, and \"may\" doesn't make an outside guess supported."] },
    { lvl: "Hard", passage: "<p>Researchers studying a population of songbirds found that birds living near a busy highway raised fewer chicks than birds in a quiet forest nearby. They first suspected that traffic noise was to blame. However, when they placed speakers playing recorded traffic noise in a section of the quiet forest, birds there raised just as many chicks as before. This finding suggests that ______</p>", stem: IQ, choices: ["something besides the highway's noise may explain why nearby birds raised fewer chicks.", "traffic noise is the main reason that the birds living near the highway raised fewer chicks.", "birds living in quiet forests always raise more chicks than birds anywhere else.", "the speakers placed in the quiet forest may not have been loud enough to affect the birds there at all."], answer: 0,
      why: ["Noise alone didn't lower chick numbers in the forest, so another feature of the highway is more likely the cause.", "The speaker test points away from noise as the main cause.", "Too extreme: the text compares only two places.", "Nothing suggests the speakers were too quiet; that's an outside assumption."] },
    { lvl: "Hard", passage: "<p>To decide where to build bike lanes, a city estimated how many residents bike to work by surveying people at its train stations. A later phone survey covering every neighborhood found that most of the city's bike commuters live on the east side, which has no train station. Thus, a city that relies only on the train-station survey risks ______</p>", stem: IQ, choices: ["underestimating how many residents bike to work, especially those living on the east side.", "overestimating how many east-side residents bike to work instead of taking the train.", "assuming that every resident of the east side bikes to work each day, rain or shine.", "ignoring residents who drive to work because they may find the city's streets unsafe for cycling."], answer: 0,
      why: ["East-side cyclists never pass a train station, so the station survey would miss most of them and count too few.", "Reversed: the station survey would miss east-side cyclists, so it would count too few of them, not too many.", "Too strong: the phone survey says most bike commuters live there, not that every east-side resident bikes.", "Not in the text: drivers and street safety are never mentioned."] }
  ],
  takeaway: "Chain the facts and take the next small step, using every fact, especially the last one. Match the strength of the evidence with careful words, and reject choices that are extreme, outside the text, reversed or one step too far."
};
