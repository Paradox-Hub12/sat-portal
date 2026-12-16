// Chapter: Inferences (Reading and Writing, Unit 4: Information and Ideas, chapter 3). Drawn by assets/chapter.js.
// All wording and examples are original to this site; people named in them are invented.
const IQ = "Which choice most logically completes the text?";

module.exports = {
  h1: "Inferences",
  unit: "Reading and Writing · Unit 4: Information and Ideas · Chapter 3",
  minutes: 10,
  lesson: "inferences",
  intro: "Inference questions end with a blank and ask what follows. The answer is not a creative leap. It's the one conclusion the text's facts force, usually just one small step beyond what's stated.",
  inShort: [
    "Line up the facts in the text like steps in a proof. The answer is the next step.",
    "Prefer careful words (may, suggests, some) over extreme ones (always, never, all) unless the text is that strong.",
    "Reject any choice that needs information the text doesn't give."
  ],
  keys: [
    { big: "A + B → ?", t: "Chain the facts", d: "The answer is the next link." },
    { big: "may", t: "Careful claims", d: "Extreme words are usually wrong." },
    { big: "only this text", t: "No outside facts", d: "Everything must come from the text." }
  ],
  sections: [
    {
      id: "chain", title: "Chain the facts",
      short: "Write the facts as a short chain. What must be true if they are?",
      body: `<p><i>All of the tickets for the first show sold out in an hour. The theater added a second show.</i> A logical next sentence: the theater expected demand for more tickets. Not: the second show sold out too (the text doesn't say).</p>`,
      lab: { type: "steps", title: "Inference walkthrough",
        intro: "Text: A shipwreck held coins minted in 1734 and 1736, but none from any later year. Records show the ship's port made new coins every year. This suggests that the ship sank ___",
        sets: [
          { name: "Chain it", steps: [
            ["Fact 1: newest coins are from 1736.", "Fact 2: new coins appeared every year."],
            ["If it sank much later, it would likely carry newer coins.", "So it probably sank soon after 1736."],
            ["Answer: \"in or shortly after 1736.\"", "Not \"in 1734\" (it held 1736 coins) and not \"because of a storm\" (no evidence)."]] }
        ] },
      trap: { title: "Trap: too far", html: `<p>A choice that sounds smart but goes one step further than the text, like naming a cause the text never gives, is wrong. The answer should feel almost obvious once you've lined up the facts.</p>` }
    },
    {
      id: "literary", title: "Inferences about characters",
      short: "Actions and details reveal feelings. Name the feeling the details point to.",
      body: `<p>A character who keeps checking the door and answers questions with one word is probably distracted or worried. Pick the choice that the details support, not one that invents a backstory.</p>`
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
      why: ["Mainland ancestors with bird pollinators explain the bird-style flowers.", "The text says nothing about lizards' color preferences.", "The text says no bird visits the flowers, not that no birds live there.", "The text says nothing about the flowers' size changing."] }
  ],
  takeaway: "Chain the facts and take the next small step. Prefer careful wording, and reject any choice that needs information the text doesn't give."
};
