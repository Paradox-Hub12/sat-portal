// Chapter: Central ideas and details (Reading and Writing, Unit 4: Information and Ideas, chapter 1). Drawn by assets/chapter.js.
// All wording and examples are original to this site; people and places named in them are invented unless noted.
const WRONG = `<div class="ch-wrap"><table class="ch-data"><thead><tr><th scope="col">Wrong-answer type</th><th scope="col">What it looks like</th></tr></thead>
<tbody>
<tr><th scope="row">Too narrow</th><td style="text-align:left">A true detail from one sentence, presented as the whole point</td></tr>
<tr><th scope="row">Too broad</th><td style="text-align:left">A big claim about the whole world when the text is about one case</td></tr>
<tr><th scope="row">Twisted</th><td style="text-align:left">Uses the text's words but changes who did what, or reverses a result</td></tr>
<tr><th scope="row">Outside</th><td style="text-align:left">Sounds reasonable but isn't in the text at all</td></tr>
<tr><th scope="row">Wrong focus</th><td style="text-align:left">About the background the text sets aside, not the point after \"but\"</td></tr>
</tbody></table></div>`;

module.exports = {
  h1: "Central ideas and details",
  unit: "Reading and Writing · Unit 4: Information and Ideas · Chapter 1",
  minutes: 20,
  lesson: "central-ideas-and-details",
  next: ["command-of-evidence", "Command of evidence: text and data"],
  intro: "This is the full chapter on main idea and detail questions: how to state a text's point in your own words, why the point usually comes after the turn, the five kinds of wrong answer, and how to find a stated detail fast. These questions reward careful reading over clever guessing.",
  inShort: [
    "The main idea covers the whole text, no bigger and no smaller. If a choice fits only one sentence, it's too narrow; if it reaches past the text, it's too broad.",
    "Most texts turn on a word like but, however or yet. The main idea is often what comes after it.",
    "For a detail question, find the sentence that answers it. The right choice says the same thing in different words.",
    "In fiction, the main idea is usually about what a character feels, wants or realizes."
  ],
  keys: [
    { big: "Who + point", t: "Main idea", d: "What the text is about, and what it says about it." },
    { big: "but…", t: "The turn", d: "The point often comes right after it." },
    { big: "Find it", t: "Details", d: "Point to the sentence that says it." }
  ],
  sections: [
    {
      id: "why", title: "What a main idea is",
      short: "A main idea has two parts: what the text is about, and the point it makes about that thing.",
      body: `<p>\"Trees\" is a topic, not a main idea. \"A city's tree-planting program had benefits nobody planned\" is a main idea: it names what the text is about and what it says. Every main-idea answer on the SAT has both parts.</p>
<p>The right answer is also the right <b>size</b>. It covers every sentence of the text, at least loosely, but it doesn't claim more than the text shows. If the text describes one study of one lake, the main idea is about that lake, not about \"all lakes\" or \"climate change everywhere\".</p>
<p>A quick test: after you choose, ask whether each sentence of the text helps support or explain your answer. If two or three sentences have nothing to do with it, it's too narrow. If your answer says something the text never gets near, it's too broad.</p>
<p><b>Text, not brain.</b> School English often rewards bringing in background knowledge and defending a creative reading. The SAT does the opposite. Treat the passage as the only evidence that exists: the right answer says what the text says, and nothing more.</p>
<p><b>The point-your-finger test.</b> When you're down to two choices, ask: can I point to the exact words that prove this? If your reason starts with "well, in real life…", you've left the text. Cross that choice out.</p>`,
      labs: [ { type: "sort", title: "In the text, or in your head?",
        intro: "The text: For centuries, builders wondered why some old stone bridges survived floods that destroyed newer ones. A recent study found that the old bridges' piers were shaped like a boat's bow, which splits the current, while many newer piers were flat-faced. In lab tests, bow-shaped piers faced about a third less water pressure than flat ones. Sort each statement.",
        bins: ["In the text", "Outside leap"],
        items: [
          ["Bow-shaped piers faced less water pressure than flat piers in lab tests.", 0, "The third sentence says this almost word for word."],
          ["The old builders understood the physics of water pressure.", 1, "The text never says why the builders chose the shape. It might have been tradition or luck."],
          ["Some newer bridges have flat-faced piers.", 0, "The second sentence says \"many newer piers were flat-faced\"."],
          ["All new bridges should be rebuilt with bow-shaped piers.", 1, "A recommendation the text never makes, and far too broad."],
          ["The study compared pier shapes in a lab.", 0, "\"In lab tests, bow-shaped piers…\" tells you this."],
          ["Flat piers are cheaper to build.", 1, "Could be true in real life, but cost is never mentioned."]
        ], end: "Every \"in the text\" card has a line you can point to. Every outside leap needs something you brought from your own head." } ]
    },
    {
      id: "turn", title: "Find the turn",
      short: "Many SAT texts set up one idea, then turn with but, however or yet. The main idea usually lives after the turn.",
      body: `<p>Science and history texts on the SAT often follow a pattern: <i>People used to think X. <b>But</b> new research shows Y.</i> The main idea is Y, and how it changes our understanding of X. Background before the turn is there to set up the point, not to be the point.</p>
<p>Look for turn words: <i>but, however, yet, although, in fact, actually, surprisingly, instead</i>. When you see one, slow down. The sentence after it is usually the most important one in the text.</p>
<p><b>Spine and branches.</b> The central idea is the spine that runs through the whole text. Details are the branches: numbers, examples, dates that support it. A true branch is still the wrong answer to a main-idea question.</p>
<svg viewBox="0 0 520 150" class="ch-svg ch-geo" role="img" aria-label="Diagram: one main idea box on top, three detail boxes below connected to it">
<rect x="110" y="12" width="300" height="40" rx="10" class="ch-fillA"/><text x="260" y="37" class="ch-lbl k0" text-anchor="middle">Spine: city songbirds change how they sing</text>
<line x1="260" y1="52" x2="90" y2="92" class="ch-aux"/><line x1="260" y1="52" x2="260" y2="92" class="ch-aux"/><line x1="260" y1="52" x2="430" y2="92" class="ch-aux"/>
<rect x="10" y="92" width="160" height="44" rx="8" class="ch-fillB"/><text x="90" y="112" class="ch-lbl" text-anchor="middle">Sing louder</text><text x="90" y="128" class="ch-lbl" text-anchor="middle">at rush hour</text>
<rect x="180" y="92" width="160" height="44" rx="8" class="ch-fillB"/><text x="260" y="112" class="ch-lbl" text-anchor="middle">Sing at a higher</text><text x="260" y="128" class="ch-lbl" text-anchor="middle">pitch</text>
<rect x="350" y="92" width="160" height="44" rx="8" class="ch-fillB"/><text x="430" y="112" class="ch-lbl" text-anchor="middle">Young birds copy</text><text x="430" y="128" class="ch-lbl" text-anchor="middle">the louder songs</text></svg>
<p><b>Three moves before the choices:</b> (1) <b>Subject</b>: who or what keeps coming up? (2) <b>Turn</b>: what changed, or what matters? (3) <b>Predict</b>: say the spine in 10 to 15 plain words.</p>
<div class="ch-wrap"><table class="ch-data"><thead><tr><th scope="col">Question type</th><th scope="col">How it's asked</th><th scope="col">What to check</th></tr></thead><tbody>
<tr><th scope="row">Main idea</th><td style="text-align:left">Which choice best states the main idea of the text?</td><td style="text-align:left">Covers the whole text, not one fact</td></tr>
<tr><th scope="row">Detail</th><td style="text-align:left">According to the text, …</td><td style="text-align:left">Matches one stated fact about the thing named</td></tr>
<tr><th scope="row">Purpose (different skill)</th><td style="text-align:left">Which choice best states the main purpose of the text?</td><td style="text-align:left">Why it was written, not what it says. See the Text structure chapter.</td></tr>
</tbody></table></div>`,
      lab: { type: "steps", title: "Main idea walkthrough",
        intro: "Text: An old iron bridge was built to carry freight trains. When rail service ended, the town turned it into a walking path, and it now draws more visitors each year than it ever did as a rail bridge.",
        sets: [
          { name: "Build it", steps: [
            ["What is it about? An old rail bridge.", "What point does it make?"],
            ["It found a new use that is more popular than the old one.", "That's the main idea."],
            ["Too narrow: \"The bridge carried trains.\" Too broad: \"Every old structure should be reused.\"", "Neither covers the whole text."]] }
        ] },
      trap: { title: "Trap: the true detail", html: `<p>A choice that repeats a fact from the text is tempting because it's true. If it covers only one sentence, it isn't the main idea.</p>` },
      labs: [ { type: "tap", title: "Spine or branch?",
        intro: "Four sentences from one text. Tap the one that is the spine.",
        rolesBtn: "Show every role",
        sets: [ { name: "Songbirds", ask: "Which sentence states the central idea?", parts: [
          ["Several kinds of songbirds in noisy cities change the way they sing so they can still be heard over traffic.", "Spine", true, "Every other sentence is an example of this."],
          [" "], ["Recordings in one city found that robins sang noticeably louder during weekday rush hours than on quiet Sunday mornings.", "Branch", false, "One measurement that supports the spine."],
          [" "], ["Wrens in busy parks shift their songs to a higher pitch, above the low rumble of engines.", "Branch", false, "A second example of the same idea."],
          [" "], ["Even young sparrows raised near highways copy the louder, higher songs of adults more often than country chicks do.", "Branch", false, "A third example."]],
          done: "A good prediction: city songbirds change how they sing so traffic doesn't drown them out. Not \"robins sing louder at rush hour\": true, but only a branch." } ] } ]
    },
    {
      id: "wrong", title: "The five kinds of wrong answer",
      short: "Wrong choices are built in a few predictable ways. Name the type and cross it out.",
      body: `${WRONG}
<p>Practice spotting these. When you eliminate a choice, say why in a word (\"narrow\", \"broad\", \"twisted\"). That habit keeps you from switching back to a wrong answer because it sounds good.</p>`,
      worked: { title: "Worked example: three traps and the answer",
        stem: "Text: Researchers expected that a lake's frogs would vanish after a fungus arrived in 2010. Instead, a survey in 2022 found frog numbers back near their earlier level, and lab tests showed the surviving frogs' skin now resists the fungus.",
        steps: [
          ["\"Frogs everywhere have become resistant to fungus.\"", "Too broad: the text is about one lake."],
          ["\"A fungus arrived at the lake in 2010.\"", "Too narrow: just the setup."],
          ["\"Researchers created frogs that resist the fungus.\"", "Twisted: the frogs adapted; nobody created them."],
          ["\"The lake's frogs recovered unexpectedly, apparently by developing resistance.\"", "Covers the whole text at the right size. ✓"]] },
      labs: [ { type: "choices", title: "Name the trap",
        intro: "Tap each choice. One is the main idea; each of the others commits a different trap.",
        sets: [ { name: "Baskets", stem: `<p>Archaeologist Ruth Okoye first sorted the woven baskets from a desert cave by the diamond patterns on their surfaces. Under a microscope, she later found that two unrelated groups of weavers had made identical-looking diamonds using completely different knotting methods. She therefore reorganized the collection by knotting method, though she kept notes on the surface patterns for each basket.</p><p><b>Which choice best states the main idea of the text?</b></p>`, choices: [
          ["Because identical patterns can come from different weaving methods, a researcher changed how she sorted the baskets.", true, "Covers the whole text: the discovery and the reorganization it caused."],
          ["Notes on surface patterns can still be useful to people who study the baskets.", false, "Too narrow. True of the last clause, but it's a side detail."],
          ["Different knotting methods can never produce similar-looking patterns.", false, "Twisted. The text says the opposite: different methods produced identical patterns."],
          ["Every museum's basket collection is sorted wrongly and must be redone with microscopes.", false, "Too broad. The text is about one collection in one cave."]] } ] } ]
    },
    {
      id: "details", title: "Detail questions",
      short: "\"According to the text\" means the answer is stated. Find it and match it.",
      body: `<p>Detail questions ask about something the text says directly: <i>According to the text, why did the team change its method?</i> Don't answer from memory or outside knowledge. Go back, find the sentence, and choose the option that restates it.</p>
<p>The right answer is usually a <b>paraphrase</b>, not a copy. \"Collected droplets from fog\" might become \"gathered water from mist\". Wrong answers often copy exact words from the text but attach them to the wrong idea, so a choice with familiar words isn't automatically right.</p>`,
      more: `<p><b>Finding the sentence fast.</b> Pick a key word from the question, ideally a name, a number or an unusual noun, and scan for it. If the question asks \"why did the team change its method?\", look for <i>because, so, since, after</i> or <i>led to</i> near the word method. The answer is usually within a sentence of where that key word appears.</p>
<p><b>Paraphrase in your head first.</b> Before reading the choices, say the answer in your own words: \"they changed because the first method was too slow\". Then pick the choice that matches your paraphrase. This protects you from choices that borrow the text's exact words but change the meaning.</p>
<p><b>\"Based on the text\" vs \"according to the text\".</b> \"According to\" wants something stated. \"Based on\" can want a small step of reasoning, which is covered in the Inferences chapter.</p>`
    },
    {
      id: "literary", title: "Literary passages",
      short: "In fiction, the main idea is usually about a character's feelings, wants or a change in them.",
      body: `<p>When the text is from a story, poem or play, ask: what does the character want, feel or realize in this moment? Base your answer on actions, words and details in the text, not on what you imagine happens next.</p>
<p>Details in fiction are chosen to show feelings. A character who straightens the same papers twice, or can't stop looking at a door, is anxious. A character who notices every small thing about a room she's leaving may be sad to go. The main idea names that feeling and what causes it.</p>`,
      worked: { title: "Worked example: the feeling behind the details",
        stem: "Text: On her last morning in the house, Tamsin walked from room to room. She ran her hand along the dent in the hallway wall where her brother had crashed his bike, and stood for a long time in the empty kitchen, listening to the clock she was leaving behind.",
        steps: [
          ["What does she do?", "Walks slowly through the house, touches an old dent, stands listening."],
          ["What do the details show?", "She's lingering over memories, not hurrying to leave."],
          ["Name the feeling.", "Sadness or attachment to the home she's leaving."],
          ["Main idea.", "\"A character takes a slow, emotional goodbye from a house full of memories.\" Not \"Tamsin describes the layout of the house\"."]] },
      labs: [ { type: "choices", title: "Detail question in a story",
        intro: "Literary detail questions are still answered from the words on the page. Find the contrast signal.",
        sets: [ { name: "The delay", stem: `<p>When the storm kept the ferry tied up past noon, Tomas paced the dock, checking the station clock every few minutes and telling anyone nearby that the whole afternoon was wasted. His sister Ines, by contrast, sat on an upturned crate, opened her sketchbook, and began drawing the boats rocking at their ropes.</p><p><b>Based on the text, how does Ines respond differently from Tomas to the delay?</b></p>`, choices: [
          ["Unlike Tomas, who frets about lost time, Ines calmly uses the wait to draw.", true, "\"By contrast\" sets up the difference: pacing and complaining versus sitting and sketching."],
          ["Ines becomes even more upset than Tomas and asks the captain to sail.", false, "Twisted. She is calm, and no captain appears."],
          ["Ines decides to give up drawing because ferries are unreliable.", false, "Outside the text. Nothing suggests she gives anything up."],
          ["Tomas is so impressed by Ines that he sits down beside her.", false, "Invents a reaction that never happens."]] } ] } ]
    },
    {
      id: "sat", title: "How the SAT makes it harder",
      short: "Academic language, long setups before the turn, and choices that are almost right.",
      body: `<p><b>Dense wording.</b> Translate hard sentences into plain words as you read. \"The data were inconsistent with the prevailing hypothesis\" becomes \"the results didn't fit what most people thought\".</p>
<p><b>Long setups.</b> Some texts spend three sentences on background before a one-sentence turn. Don't let the length fool you into thinking the background is the point.</p>
<p><b>Almost-right choices.</b> Hard questions have one choice that's slightly too strong (\"proved\" instead of \"suggested\"). Match the text's level of certainty.</p>
<p><b>Timing.</b> About 60 seconds. State the main idea in your head before you read the choices.</p>`
    }
  ],
  check: [
    { lvl: "Easy", passage: "<p>When the city of Greenvale planted 5,000 trees along its streets, officials mainly hoped to make neighborhoods more attractive. A follow-up study found additional benefits: summer street temperatures fell by an average of 2°C, and shops on tree-lined blocks reported more customers than shops on bare blocks.</p>", stem: "Which choice best states the main idea of the text?", choices: ["A tree-planting program brought benefits beyond the one officials mainly hoped for.", "Planting trees lowers street temperatures more than any other method does.", "Shop owners in Greenvale asked the city to plant trees to attract customers.", "Officials in Greenvale planted trees mainly to increase the number of customers visiting local shops."], answer: 0,
      why: ["It covers the goal and the extra benefits.", "The text doesn't compare trees with other methods.", "The text never says shop owners asked for trees.", "The text says officials mainly wanted attractive neighborhoods."] },
    { lvl: "Easy", passage: "<p>Baobab trees grow in dry regions of mainland Africa and Madagascar, where rain may not fall for months. During the short rainy season, a baobab soaks up water and stores it in its thick, spongy trunk, which can swell noticeably. The tree then draws on this supply through the long dry season.</p>", stem: "According to the text, how do baobab trees survive long dry seasons?", choices: ["By storing water in their trunks", "By collecting water from morning fog", "By growing only beside rivers", "By sending roots down to underground lakes"], answer: 0,
      why: ["The text says they store water in their trunks.", "The text doesn't mention fog.", "The text doesn't mention rivers.", "The text doesn't mention underground lakes."] },
    { lvl: "Medium", passage: "<p>Noor had practiced the piece every evening for a month, but when she sat down with her cello in front of the three judges, her hands felt like someone else's. She closed her eyes, pictured the cluttered living room where she had practiced, with its creaking floor and the cat asleep on the sofa, and began to play.</p>", stem: "Which choice best states the main idea of the text?", choices: ["A nervous performer steadies herself by recalling a familiar place.", "A cellist regrets that she didn't practice enough before a competition.", "A panel of judges criticizes a young cellist's performance.", "A young cellist describes the house where she grew up."], answer: 0,
      why: ["She feels strange, then pictures her practice room and begins.", "She practiced every evening for a month.", "The judges don't say anything in the text.", "The room is a memory she uses to calm down, not the point of the text."] },
    { lvl: "Hard", passage: "<p>Economist Ruth Adeyemi studied why some small farms in her region switched to drip irrigation while neighboring farms did not. Cost turned out not to be the deciding factor: many farms that could easily afford the systems never installed them. Instead, the strongest predictor was whether a farmer personally knew someone who already used drip irrigation and could show how it worked.</p>", stem: "Which choice best states the main idea of the text?", choices: ["Adeyemi found that personal connections did more than cost to explain which farms adopted a new irrigation method.", "Adeyemi found that drip irrigation systems are too expensive for most of the small farms in her region to install and maintain.", "Adeyemi argued that local governments should require small farms to switch to drip irrigation.", "Adeyemi found that farmers learn about most new methods through government training programs."], answer: 0,
      why: ["Knowing a user mattered more than cost.", "The text says many farms could easily afford it.", "Adeyemi makes no argument about requirements.", "The text points to personal contacts, not government programs."] },
    { lvl: "Easy", passage: "<p>For decades, beekeepers in the Orrin Valley moved their hives to the hills each summer. In 2015, a group of younger beekeepers tried keeping their hives in the valley year-round, planting wildflowers along the river to feed the bees. Their hives produced as much honey as the hill hives, and the beekeepers saved the cost of moving them.</p>", stem: "Which choice best states the main idea of the text?", choices: ["A new way of keeping bees in the valley worked as well as the old one and cost less.", "Beekeepers in the Orrin Valley have always kept their hives in the hills each summer.", "Wildflowers are the most important food source for honeybees in every region.", "Younger beekeepers produce more honey than older beekeepers do."], answer: 0,
      why: ["It covers the new method, its equal honey and its lower cost.", "That's only the background, and \"always\" is no longer true.", "Too broad: the text is about one valley.", "Twisted: the hives produced as much honey, not more."] },
    { lvl: "Medium", passage: "<p>Engineers once assumed that the ancient stone bridge over the Teal River had survived for centuries because of its thick walls. A new study suggests a different reason. Sensors placed inside the bridge show that its arches flex slightly when floods push against them, spreading the force instead of resisting it.</p>", stem: "According to the text, what does the new study suggest about the bridge?", choices: ["Its arches survive floods by flexing slightly and spreading the force.", "Its thick stone walls are the main reason it has lasted for centuries.", "It was rebuilt several times after being badly damaged by spring floods.", "Its sensors were placed there when the bridge was first built."], answer: 0,
      why: ["The sensors show the arches flex and spread the force.", "That's the old assumption the study disputes.", "The text never says it was rebuilt.", "The sensors are part of the new study, not the original bridge."] },
    { lvl: "Hard", passage: "<p>Most studies of how children learn new words have taken place in quiet labs, with one adult reading to one child. Linguist Sara Okoye recorded children at crowded family dinners instead. She found that children picked up many new words not from adults speaking to them directly, but from overhearing conversations between adults, especially when those conversations were lively.</p>", stem: "Which choice best states the main idea of the text?", choices: ["Okoye's research suggests that children learn many words by overhearing adults talk to each other.", "Okoye argues that children learn more words in quiet labs than they do at crowded family dinners.", "Most earlier research on how children learn new words has been carried out with one adult reading aloud to one child.", "Okoye found that adults speak more slowly to children than they do to other adults at dinners."], answer: 0,
      why: ["It names her new setting and what she found.", "Twisted: her study points to learning in busy, lively settings.", "Too narrow: that's the background before her study.", "Outside: the text says nothing about how fast adults speak."] }
  ],
  takeaway: "State what the text is about and the point it makes, find the turn, and reject choices that are too narrow, too broad, twisted or outside the text. For details, find the sentence and match its meaning, not its words."
};
