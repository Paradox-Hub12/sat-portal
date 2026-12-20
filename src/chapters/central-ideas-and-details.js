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
<p><b>Only the page counts.</b> In class you may get credit for bringing in what you already know or for arguing an unusual reading. Here, what you know from outside is no help at all. The text in front of you is the whole case: a right answer repeats or restates it, and adds nothing of its own.</p>
<p><b>Ask for proof.</b> If two choices are still standing, look for the words in the text that back each one. A choice you can only defend with \"that's usually true\" or \"everyone knows\" has no proof on the page. Drop it.</p>`,
      labs: [ { type: "sort", title: "In the text, or in your head?",
        intro: "The text: Many home gardeners mix used coffee grounds into the soil around tomato plants. A university trial grew 60 tomato plants, half with coffee grounds and half without. The two groups produced about the same weight of tomatoes, but the plants grown with coffee grounds had slightly yellower leaves. Sort each statement.",
        bins: ["In the text", "Outside leap"],
        items: [
          ["The trial grew 60 tomato plants.", 0, "The second sentence gives this number."],
          ["Coffee grounds make soil more acidic, which turns leaves yellow.", 1, "A possible reason from outside the text. The trial reports the yellow leaves but never explains them."],
          ["Both groups of plants produced about the same weight of tomatoes.", 0, "The third sentence says so."],
          ["Coffee grounds are bad for every kind of garden plant.", 1, "The trial tested only tomatoes, and it found the harvest was about the same."],
          ["Plants grown with coffee grounds had slightly yellower leaves.", 0, "The last clause of the text says this."],
          ["Gardeners who use coffee grounds are wasting their money.", 1, "Cost never comes up in the text, so nothing on the page supports this."]
        ], end: "Each \"in the text\" card matches a line you can find. Each outside leap depends on something the reader adds." } ]
    },
    {
      id: "turn", title: "Find the turn",
      short: "Many SAT texts set up one idea, then turn with but, however or yet. The main idea usually lives after the turn.",
      body: `<p>Science and history texts on the SAT often follow a pattern: <i>People used to think X. <b>But</b> new research shows Y.</i> The main idea is Y, and how it changes our understanding of X. Background before the turn is there to set up the point, not to be the point.</p>
<p>Look for turn words: <i>but, however, yet, although, in fact, actually, surprisingly, instead</i>. When you see one, slow down. The sentence after it is usually the most important one in the text.</p>
<p><b>The point and its support.</b> The main idea is the one claim the whole text works toward. Everything else (numbers, examples, dates, quotes) is support for it. A choice that states a piece of support correctly is still wrong when the question asks for the main idea.</p>
<svg viewBox="0 0 520 150" class="ch-svg ch-geo" role="img" aria-label="Diagram: one main idea box on top, three supporting detail boxes below connected to it">
<rect x="100" y="12" width="320" height="40" rx="10" class="ch-fillA"/><text x="260" y="37" class="ch-lbl k0" text-anchor="middle">Main idea: desert plants outlast dry spells</text>
<line x1="260" y1="52" x2="90" y2="92" class="ch-aux"/><line x1="260" y1="52" x2="260" y2="92" class="ch-aux"/><line x1="260" y1="52" x2="430" y2="92" class="ch-aux"/>
<rect x="10" y="92" width="160" height="44" rx="8" class="ch-fillB"/><text x="90" y="112" class="ch-lbl" text-anchor="middle">Ocotillo drops</text><text x="90" y="128" class="ch-lbl" text-anchor="middle">its leaves</text>
<rect x="180" y="92" width="160" height="44" rx="8" class="ch-fillB"/><text x="260" y="112" class="ch-lbl" text-anchor="middle">Creosote roots</text><text x="260" y="128" class="ch-lbl" text-anchor="middle">spread wide</text>
<rect x="350" y="92" width="160" height="44" rx="8" class="ch-fillB"/><text x="430" y="112" class="ch-lbl" text-anchor="middle">Wildflower seeds</text><text x="430" y="128" class="ch-lbl" text-anchor="middle">wait for rain</text></svg>
<p><b>Before you look at the choices,</b> notice what the text keeps returning to, find the place where it turns, and then say its point to yourself in one short sentence, short enough to say in a single breath. Now you have something to compare the choices against.</p>
<p><b>Three ways the question is asked.</b> <i>Which choice best states the main idea of the text?</i> wants the whole point. <i>According to the text, …</i> wants one fact the text states about the thing named. <i>Which choice best states the main purpose of the text?</i> looks similar but asks why the author wrote it, not what it says; that is a separate skill, covered in the Text structure chapter.</p>`,
      lab: { type: "steps", title: "Main idea walkthrough",
        intro: "Text: A neighborhood bakery began selling its day-old bread at half price instead of throwing it out. Six months later, it was discarding about 80 percent less bread, and many shoppers who came for the cheap loaves also bought full-price pastries.",
        sets: [
          { name: "Build it", steps: [
            ["What is it about? A bakery's half-price shelf for day-old bread.", "What point does it make about it?"],
            ["The shelf cut waste and also brought in extra sales.", "That's the main idea."],
            ["Too narrow: \"The bakery sells day-old bread at half price.\" Too broad: \"Every store should sell old food at a discount.\"", "Neither covers the whole text at the right size."]] }
        ] },
      trap: { title: "Trap: the true detail", html: `<p>A choice that repeats a fact from the text is tempting because it's true. If it covers only one sentence, it isn't the main idea.</p>` },
      labs: [ { type: "tap", title: "Main idea or support?",
        intro: "Four sentences from one text. The main idea isn't always the first sentence. Tap the one that states it.",
        rolesBtn: "Show every role",
        sets: [ { name: "Desert plants", ask: "Which sentence states the central idea?", parts: [
          ["The ocotillo, a spiny desert shrub, drops all its leaves during dry spells and grows a new set within days of a good rain.", "Support", false, "One example of a plant coping with drought."],
          [" "], ["The roots of the creosote bush spread wide just under the surface, so they catch rainwater before it can evaporate.", "Support", false, "A second example, with a different method."],
          [" "], ["Seeds of some desert wildflowers can rest in the soil for years and sprout only after a heavy rain.", "Support", false, "A third example."],
          [" "], ["Each of these plants, in its own way, is built to survive long stretches with almost no water.", "Main idea", true, "It pulls the three examples together. Every other sentence supports it."]],
          done: "A good prediction: desert plants have different ways of getting through long dry periods. Not \"creosote roots spread wide\": true, but only one example." } ] } ]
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
        sets: [ { name: "Ship logs", stem: `<p>Historian Leonie Hartwell hoped to count how often severe storms struck a busy whaling port in the 1800s by reading the logbooks of ships that sailed from it. She soon noticed that some captains wrote \"gale\" for almost any strong wind, while others saved the word for the very worst storms. After checking the logs against weather notes kept at a nearby lighthouse, Hartwell concluded that the logbooks alone would make severe storms seem far more common than they were.</p><p><b>Which choice best states the main idea of the text?</b></p>`, choices: [
          ["Because captains used the word \"gale\" in different ways, a historian decided that ship logs alone would overstate how often severe storms came.", true, "Covers the whole text: her plan, the problem she found, and her conclusion."],
          ["A lighthouse near the whaling port kept its own notes about the weather.", false, "Too narrow. True, but it is only the tool she used to check the logs."],
          ["Hartwell found that the lighthouse notes made severe storms seem more common than they really were.", false, "Twisted. It was the logbooks, not the lighthouse notes, that overstated the storms."],
          ["Written records from the past can never be trusted as evidence about the weather.", false, "Too broad. The text is about one set of logs, and the lighthouse notes were trusted enough to check them."]] } ] } ]
    },
    {
      id: "details", title: "Detail questions",
      short: "\"According to the text\" means the answer is stated. Find it and match it.",
      body: `<p>Detail questions ask about something the text says directly: <i>According to the text, why did the team change its method?</i> Don't answer from memory or outside knowledge. Go back, find the sentence, and choose the option that restates it.</p>
<p>The right answer is usually a <b>paraphrase</b>, not a copy. \"Collected droplets from fog\" might become \"gathered water from mist\". Wrong answers often copy exact words from the text but attach them to the wrong idea, so a choice with familiar words isn't automatically right.</p>`,
      worked: { title: "Worked example: an \"according to the text\" question",
        stem: "Text: In 2021 the town of Marrow Creek replaced its white streetlights with amber ones, even though the amber bulbs cost a little more. Town planners chose amber because it draws far fewer night-flying insects than white light does, and those insects are the main food of a bat colony that lives under the town's old mill.<br><b>According to the text, why did Marrow Creek choose amber streetlights?</b>",
        steps: [
          ["Pick a key word from the question.", "\"Chose amber.\" The second sentence has it, followed by \"because\"."],
          ["Say the answer in your own words.", "Amber light pulls in fewer insects, and the town's bats eat those insects."],
          ["Check a trap: \"Amber bulbs are cheaper than white ones.\"", "Twisted: the text says they cost a little more."],
          ["Check a trap: \"Bright white light keeps bats awake.\"", "Outside: the text says nothing about light disturbing the bats."],
          ["Match.", "\"Amber light attracts fewer of the insects that local bats feed on.\" Different words, same fact. ✓"]] },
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
      labs: [ { type: "choices", title: "Comparing characters",
        intro: "\"Based on the text\" can ask for a small step of reasoning, but the step still has to rest on words in the passage. Look at what each character does.",
        sets: [ { name: "After the hail", stem: `<p>The hail lasted only ten minutes, but it flattened every row of beans. For a long while Grandpa Kwabena stood at the garden gate with his hat in his hands, saying nothing. Efua was already on her knees in the mud, sorting the stems that could still be tied to stakes from the ones that were broken, and calling the count over her shoulder to him.</p><p><b>Based on the text, how do Grandpa Kwabena and Efua react differently to the damage?</b></p>`, choices: [
          ["Grandpa Kwabena quietly takes in the loss, while Efua sets to work saving what she can.", true, "Standing silent with his hat in his hands versus kneeling in the mud and counting the plants that can be saved."],
          ["Efua is more upset than Grandpa Kwabena and refuses to look at the garden.", false, "Twisted. She is the one looking closely at every plant."],
          ["Grandpa Kwabena blames Efua for not covering the beans before the storm.", false, "Outside. He says nothing at all, and no blame appears in the text."],
          ["Both of them decide to dig up the beans and plant something else.", false, "Outside. Efua is trying to save the beans, not replace them."]] } ] } ]
    },
    {
      id: "sat", title: "How the SAT makes it harder",
      short: "Academic language, long setups before the turn, and choices that are almost right.",
      body: `<p><b>Dense wording.</b> Translate hard sentences into plain words as you read. \"The data were inconsistent with the prevailing hypothesis\" becomes \"the results didn't fit what most people thought\".</p>
<p><b>Long setups.</b> Some texts spend three sentences on background before a one-sentence turn. Don't let the length fool you into thinking the background is the point.</p>
<p><b>Almost-right choices.</b> Hard questions have one choice that's slightly too strong (\"proved\" instead of \"suggested\"). Match the text's level of certainty.</p>
<p><b>What to expect.</b> Each passage is short, usually about 25 to 150 words, and comes with a single question. Topics range across science, history, social studies and literature, so you will rarely know the subject already, and you don't need to.</p>
<p><b>Timing.</b> About 60 seconds. State the main idea in your head before you read the choices.</p>`
    }
  ],
  check: [
    { lvl: "Easy", passage: "<p>When the city of Greenvale planted 5,000 trees along its streets, officials mainly hoped to make neighborhoods more attractive. A follow-up study found additional benefits: summer street temperatures fell by an average of 2°C, and shops on tree-lined blocks reported more customers than shops on bare blocks.</p>", stem: "Which choice best states the main idea of the text?", choices: ["A tree-planting program brought benefits beyond the one officials mainly hoped for.", "Planting trees lowers street temperatures more than any other method does.", "Shop owners in Greenvale asked the city to plant trees to attract customers.", "Officials in Greenvale planted trees mainly to increase the number of customers visiting local shops."], answer: 0,
      why: ["It covers the goal and the extra benefits.", "The text doesn't compare trees with other methods.", "The text never says shop owners asked for trees.", "The text says officials mainly wanted attractive neighborhoods."] },
    { lvl: "Easy", passage: "<p>Baobab trees grow in dry regions of mainland Africa and Madagascar, where rain may not fall for months. During the short rainy season, a baobab soaks up water and stores it in its thick, spongy trunk, which can swell noticeably. The tree then draws on this supply through the long dry season.</p>", stem: "According to the text, how do baobab trees survive long dry seasons?", choices: ["By storing water in their trunks", "By collecting water from morning fog", "By growing only beside rivers", "By sending roots down to underground lakes"], answer: 0,
      why: ["The text says they store water in their trunks.", "The text doesn't mention fog.", "The text doesn't mention rivers.", "The text doesn't mention underground lakes."] },
    { lvl: "Easy", passage: "<p>For decades, beekeepers in the Orrin Valley moved their hives to the hills each summer. In 2015, a group of younger beekeepers tried keeping their hives in the valley year-round, planting wildflowers along the river to feed the bees. Their hives produced as much honey as the hill hives, and the beekeepers saved the cost of moving them.</p>", stem: "Which choice best states the main idea of the text?", choices: ["A new way of keeping bees in the valley worked as well as the old one and cost less.", "Beekeepers in the Orrin Valley have always kept their hives in the hills each summer.", "Wildflowers are the most important food source for honeybees in every region.", "Younger beekeepers produce more honey than older beekeepers do."], answer: 0,
      why: ["It covers the new method, its equal honey and its lower cost.", "That's only the background, and \"always\" is no longer true.", "Too broad: the text is about one valley.", "Twisted: the hives produced as much honey, not more."] },
    { lvl: "Easy", passage: "<p>Engineers once assumed that the ancient stone bridge over the Teal River had survived for centuries because of its thick walls. A new study suggests a different reason. Sensors placed inside the bridge show that its arches flex slightly when floods push against them, spreading the force instead of resisting it.</p>", stem: "According to the text, what does the new study suggest about the bridge?", choices: ["Its arches survive floods by flexing slightly and spreading the force.", "Its thick stone walls are the main reason it has lasted for centuries.", "It was rebuilt several times after being badly damaged by spring floods.", "Its sensors were placed there when the bridge was first built."], answer: 0,
      why: ["The sensors show the arches flex and spread the force.", "That's the old assumption the study disputes.", "The text never says it was rebuilt.", "The sensors are part of the new study, not the original bridge."] },
    { lvl: "Medium", passage: "<p>Noor had practiced the piece every evening for a month, but when she sat down with her cello in front of the three judges, her hands felt like someone else's. She closed her eyes, pictured the cluttered living room where she had practiced, with its creaking floor and the cat asleep on the sofa, and began to play.</p>", stem: "Which choice best states the main idea of the text?", choices: ["A nervous performer steadies herself by recalling a familiar place.", "A cellist regrets that she didn't practice enough before a competition.", "A panel of judges criticizes a young cellist's performance.", "A young cellist describes the house where she grew up."], answer: 0,
      why: ["She feels strange, then pictures her practice room and begins.", "She practiced every evening for a month.", "The judges don't say anything in the text.", "The room is a memory she uses to calm down, not the point of the text."] },
    { lvl: "Medium", passage: "<p>Most studies of how children learn new words have taken place in quiet labs, with one adult reading to one child. Linguist Hana Dragan recorded children at crowded family dinners instead. She found that children picked up many new words not from adults speaking to them directly, but from overhearing conversations between adults, especially when those conversations were lively.</p>", stem: "Which choice best states the main idea of the text?", choices: ["Dragan's research suggests that children learn many words by overhearing adults talk to each other.", "Dragan argues that children learn more words in quiet labs than they do at crowded family dinners.", "Most earlier research on how children learn new words has been carried out with one adult reading aloud to one child.", "Dragan found that adults speak more slowly to children than they do to other adults at dinners."], answer: 0,
      why: ["It names her new setting and what she found.", "Twisted: her study points to learning in busy, lively settings.", "Too narrow: that's the background before her study.", "Outside: the text says nothing about how fast adults speak."] },
    { lvl: "Hard", passage: "<p>Economist Tomasz Wilk studied why some small farms in his region switched to drip irrigation while neighboring farms did not. Cost turned out not to be the deciding factor: many farms that could easily afford the systems never installed them. Instead, the strongest predictor was whether a farmer personally knew someone who already used drip irrigation and could show how it worked.</p>", stem: "Which choice best states the main idea of the text?", choices: ["Wilk found that personal connections did more than cost to explain which farms adopted a new irrigation method.", "Wilk found that drip irrigation systems are too expensive for most of the small farms in his region to install and maintain.", "Wilk argued that local governments should require small farms to switch to drip irrigation.", "Wilk found that farmers learn about most new methods through government training programs."], answer: 0,
      why: ["Knowing a user mattered more than cost.", "The text says many farms could easily afford it.", "Wilk makes no argument about requirements.", "The text points to personal contacts, not government programs."] },
    { lvl: "Hard", passage: "<p>For decades, historians treated the diary of shopkeeper Abel Crane, dated 1851 to 1856, as a day-by-day record of life in his river town. Archivist Dana Whitlock has pointed out, however, that the ink and handwriting hardly change across entries dated months apart, which suggests that Crane wrote large sections in a few sittings, perhaps years afterward. Whitlock does not claim that the events Crane describes are invented, but she cautions that the dates he gives them may not be reliable.</p>", stem: "Which choice best states the main idea of the text?", choices: ["Whitlock found signs that much of Crane's diary was written later than its dates claim, so those dates may be less reliable than historians assumed.", "Whitlock showed that Crane's diary was written years after the 1850s and that the events it describes never took place in his town.", "Whitlock noticed that the ink and handwriting in Crane's diary hardly change across entries that are dated months apart.", "Whitlock argues that historians should stop using diaries from the 1800s as evidence about everyday life in small towns."], answer: 0,
      why: ["It covers the old view, her evidence and her limited conclusion about the dates.", "Too strong and twisted: she says the dates may be unreliable, and she does not claim the events are invented.", "Too narrow: that is her evidence, not the point she draws from it.", "Too broad: she discusses one diary and makes no claim about all diaries."] }
  ],
  takeaway: "State what the text is about and the point it makes, find the turn, and reject choices that are too narrow, too broad, twisted or outside the text. For details, find the sentence and match its meaning, not its words."
};
