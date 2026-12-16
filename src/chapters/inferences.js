// Chapter: Inferences (Reading and Writing, Unit 4: Information and Ideas, chapter 3). Drawn by assets/chapter.js.
// All wording and examples are original to this site; people and places named in them are invented.
const IQ = "Which choice most logically completes the text?";

const TRAPS = `<div class="ch-wrap"><table class="ch-data"><thead><tr><th scope="col">Trap</th><th scope="col">What it looks like</th><th scope="col">Why it's wrong</th></tr></thead>
<tbody>
<tr><th scope="row">Too extreme</th><td style="text-align:left">always, never, all, proves, only</td><td style="text-align:left">The text supports a smaller claim.</td></tr>
<tr><th scope="row">Outside fact</th><td style="text-align:left">Something true in real life but not in the text</td><td style="text-align:left">Only the text counts.</td></tr>
<tr><th scope="row">Reversed cause</th><td style="text-align:left">B causes A, when the text says A causes B</td><td style="text-align:left">Flips the direction of the logic. A close cousin: claiming a cause when the text only says A and B go together.</td></tr>
<tr><th scope="row">One step too far</th><td style="text-align:left">A conclusion that needs another fact</td><td style="text-align:left">The text stops short of it.</td></tr>
<tr><th scope="row">Half the evidence</th><td style="text-align:left">Fits the first sentence but ignores the last</td><td style="text-align:left">The answer must fit every fact.</td></tr>
</tbody></table></div>`;

module.exports = {
  h1: "Inferences",
  unit: "Reading and Writing · Unit 4: Information and Ideas · Chapter 3",
  minutes: 16,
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
<p>The right answer often feels almost too obvious once you've lined up the facts. That's a good sign. Wrong answers feel more interesting because they go further, bring in outside ideas, or sound more dramatic.</p>`
    },
    {
      id: "chain", title: "Chain the facts",
      short: "Write the facts as a short chain. Ask: what must be true if all of these are?",
      body: `<p>Treat the text like a short argument. Label each fact, then connect them:</p>
<p><i>All of the tickets for the first show sold out in an hour. The theater added a second show.</i> Fact 1: high demand. Fact 2: the theater responded by adding a show. A logical conclusion: the theater expected more people to want tickets. <b>Not</b>: the second show sold out too (the text doesn't say), or the theater raised its prices (nothing about prices).</p>
<p>Pay the most attention to the sentence just before the blank. It usually contains the fact the conclusion depends on most, often introduced by <i>however</i>, <i>but</i> or <i>yet</i>.</p>`,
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
      trap: { title: "Trap: too far", html: `<p>A choice that sounds smart but goes one step further than the text, like naming a cause the text never gives, is wrong. The answer should feel almost obvious once you've lined up the facts.</p>` }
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
          ["Answer.", "\"shade may be an important reason families choose a playground on sunny summer days.\" Not \"all playgrounds without trees should be closed\" (extreme) or \"children prefer cloudy days\" (not in the text)."]] }
    },
    {
      id: "hedges", title: "Matching the strength of the evidence",
      short: "Words like may, suggests, likely and some are usually right. Proves, always and all are usually wrong.",
      body: `<p>Science texts on the SAT almost never prove anything; they suggest. So the right completion usually uses careful language: <i>may help, could explain, is likely to, some of</i>. If a choice says a study <i>proves</i> something, or that a result applies to <i>all</i> cases, check whether the text really goes that far. It almost never does.</p>
<p>The reverse can also happen: a choice so weak it says nothing (\"the results may or may not matter\") isn't a conclusion. The right answer is as strong as the evidence, no stronger and no weaker.</p>`
    },
    {
      id: "literary", title: "Inferences about characters",
      short: "Actions and details reveal feelings. Name the feeling the details point to.",
      body: `<p>Fiction questions ask what you can infer about a character. Writers rarely say \"she was nervous\"; they show it. A character who keeps checking the door and answers questions with one word is probably distracted or worried. Someone who laughs a little too loudly at a boss's joke may want approval.</p>
<p>List the details, then ask what single feeling or trait explains all of them. Pick the choice that the details support, not one that invents a backstory (\"he is late for an appointment\") the text never mentions.</p>`,
      worked: { title: "Worked example: reading a character",
        stem: "Ines read the acceptance letter twice, folded it into a tiny square and slid it under her phone case. At dinner she said nothing about it, but she kept smiling at nothing and twice forgot to pass the salt. Which choice is best supported by the text?",
        steps: [
          ["List the details.", "Reads the letter twice; hides it carefully; says nothing; smiles at nothing; is distracted at dinner."],
          ["Find one feeling that explains them all.", "Quiet, private happiness: she's thrilled but not ready to share the news."],
          ["Rule out the invented backstory.", "\"Ines expects her family to disapprove\" might explain the secrecy, but nothing in the text says so, and it doesn't explain the smiling."],
          ["Rule out the overreach.", "\"Ines has decided to turn the offer down\" goes against the smiling and the careful way she keeps the letter."],
          ["Answer.", "Ines is delighted by the news but is keeping it to herself for now."]] }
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
    { lvl: "Easy", passage: "<p>Most of the fish species in Lake Tarrow need cold water to survive. Over the past twenty years, the lake's average summer temperature has risen by 3°C. Researchers therefore expect that ______</p>", stem: IQ, choices: ["the number of cold-water fish species in the lake may decline.", "the lake will soon contain no fish of any kind, cold-water or otherwise.", "warm-water fish will be unable to live in the lake.", "the lake's summer temperature will begin to fall."], answer: 0,
      why: ["Warmer water threatens fish that need cold water.", "Too extreme: not every fish needs cold water.", "Warmer water wouldn't keep warm-water fish out.", "Nothing suggests the trend will reverse."] },
    { lvl: "Easy", passage: "<p>Theo glanced at the clock for the third time in five minutes, then straightened the same stack of papers he had already straightened twice. When his phone buzzed, he grabbed it before the first ring had finished.</p>", stem: "Based on the text, what can most reasonably be inferred about Theo?", choices: ["He is anxiously waiting for news.", "He is late for an important appointment.", "He is bored by the work on his desk.", "He is searching for a missing document."], answer: 0,
      why: ["Checking the clock and grabbing the phone show anxious waiting.", "Nothing says he has somewhere to be.", "His quick reaction to the phone doesn't suggest boredom.", "He straightens papers but isn't looking for one."] },
    { lvl: "Medium", passage: "<p>At a site in the Senna Valley, archaeologists found many tools made from obsidian, a volcanic glass. The nearest source of obsidian is a mountain range 300 kilometers away, and the valley itself has no volcanic rock. This suggests that the people who lived in the valley ______</p>", stem: IQ, choices: ["obtained obsidian through long-distance travel or trade.", "were the first people anywhere to make tools from obsidian.", "lived in the valley for only a short period of time.", "preferred obsidian to every other material for their tools."], answer: 0,
      why: ["The obsidian had to come from far away.", "The text says nothing about who was first.", "The text gives no information about how long they stayed.", "Too strong: the text doesn't compare all materials."] },
    { lvl: "Medium", passage: "<p>In a study, two groups of adults learned the names of 20 unfamiliar birds. One group took short practice quizzes while studying, and the other group reread its notes for the same amount of time. On a test the next day, both groups scored about the same, but on a test a week later, the quiz group remembered far more names. These results suggest that ______</p>", stem: IQ, choices: ["practice quizzes may help people keep information for longer.", "rereading notes helps people learn more than taking quizzes does.", "quizzes are the only effective way to learn new names.", "the quiz group spent more time studying than the rereading group."], answer: 0,
      why: ["The groups differed only in method, and the quiz group remembered more later.", "The rereading group remembered less a week later.", "Too extreme: rereading worked about as well the next day.", "The text says both groups studied for the same time."] },
    { lvl: "Hard", passage: "<p>Botanist Ines Varga noticed that a vine growing on a remote island has large, bright red, tube-shaped flowers, traits common among plants pollinated by birds. On the island, however, no bird visits the flowers; they are pollinated instead by a small lizard. Varga hypothesizes that the vine's ancestors came from the mainland, where nectar-feeding birds are plentiful, which would explain why ______</p>", stem: IQ, choices: ["the vine has flowers suited to bird pollinators even though a lizard pollinates it on the island.", "lizards on the island prefer large, bright red, tube-shaped flowers to flowers of any other color or shape.", "no birds of any kind live anywhere on the island.", "the vine's flowers have grown smaller since its ancestors reached the island."], answer: 0,
      why: ["Mainland ancestors with bird pollinators explain the bird-style flowers.", "The text says nothing about lizards' color preferences.", "The text says no bird visits the flowers, not that no birds live there.", "The text says nothing about the flowers' size changing."] },
    { lvl: "Easy", passage: "<p>The town's only grocery store closed in March. Since then, the bus route that runs to the next town, which has two grocery stores, has carried nearly twice as many riders on weekends. This pattern suggests that ______</p>", stem: IQ, choices: ["many residents may now be taking the bus to shop in the next town.", "the bus company raised its weekend fares for every rider soon after March.", "the town's grocery store will reopen within a year.", "residents of the next town have mostly stopped riding the weekend bus."], answer: 0,
      why: ["The store closed, and weekend riders to a town with stores doubled: they're likely going there to shop.", "Nothing is said about fares, and higher fares wouldn't explain more riders.", "Nothing suggests the store will reopen.", "The text is about riders from this town, and ridership went up, not down."] },
    { lvl: "Medium", passage: "<p>The Hallow Pass trail has two routes to the lake. Rangers counted hikers on each route for a month. On days when the lower route was closed for repairs, the number of hikers on the upper route doubled, but the total number of hikers reaching the lake stayed about the same. These counts suggest that ______</p>", stem: IQ, choices: ["hikers who would have used the lower route mostly switched to the upper route rather than skipping the hike.", "the upper route is shorter, flatter and easier to hike than the lower route is.", "hikers usually prefer the lower route because it has far better views of the lake and the hills.", "closing the lower route caused far fewer hikers to reach the lake each day than before."], answer: 0,
      why: ["Upper-route numbers doubled while the total held steady, so hikers switched routes.", "The text says nothing about length or difficulty.", "Nothing in the text mentions views.", "The total stayed about the same."] },
    { lvl: "Hard", passage: "<p>Researchers studying a population of songbirds found that birds living near a busy highway raised fewer chicks than birds in a quiet forest nearby. They first suspected that traffic noise was to blame. However, when they placed speakers playing recorded traffic noise in a section of the quiet forest, birds there raised just as many chicks as before. This finding suggests that ______</p>", stem: IQ, choices: ["something besides the highway's noise may explain why nearby birds raised fewer chicks.", "traffic noise is the main reason that the birds living near the highway raised fewer chicks.", "birds living in quiet forests always raise more chicks than birds anywhere else.", "the speakers placed in the quiet forest were not loud enough to affect the birds there at all."], answer: 0,
      why: ["Noise alone didn't lower chick numbers in the forest, so another feature of the highway is more likely the cause.", "The speaker test points away from noise as the main cause.", "Too extreme: the text compares only two places.", "Nothing suggests the speakers were too quiet; that's an outside assumption."] }
  ],
  takeaway: "Chain the facts and take the next small step, using every fact, especially the last one. Match the strength of the evidence with careful words, and reject choices that are extreme, outside the text, reversed or one step too far."
};
