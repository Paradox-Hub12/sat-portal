// Lesson: Words in context (Craft and Structure). Drawn by assets/lesson.js; built by tools/build-pages.js.
// In every question, `answer` is the index of the right choice as written here. The page moves it to a
// random, balanced position on every visit.
const Q = "Which choice completes the text with the most logical and precise word or phrase?";
const T = (passage) => ({ passage, stem: Q });
const N = (passage, word) => ({ passage, stem: `As used in the text, what does the word "${word}" most nearly mean?` });

module.exports = {
  h1: "Words in context: let the sentence choose the word",
  intro: "Words in context questions ask for the word that fits a blank, or what a word means in one particular sentence. The text always holds a clue. Learn to find it, say the meaning in your own words, and only then look at the choices.",
  hook: { ...T("Most of the town's residents expected the new library to sit empty, but on opening day the line of visitors stretched around the block. The library's popularity ___ the doubters, who soon became some of its most regular patrons."),
    choices: ["surprised", "confirmed", "ignored", "predicted"], answer: 0,
    why: ["The residents expected an empty building and got a long line. Their expectation was wrong, so the crowd surprised them.", "\"Confirmed\" would mean the doubters were right. They expected it to sit empty, and it didn't.", "The popularity can't ignore anyone; it's not a person. And the doubters clearly noticed it, since they started visiting.", "The doubters predicted an empty library, not a popular one."] },
  basics: [
    { title: "Two kinds of word questions",
      html: "<p>You'll see two forms:</p><ul><li><b>Fill the blank:</b> \"Which choice completes the text with the most logical and precise word or phrase?\"</li><li><b>Meaning in context:</b> \"As used in the text, what does the word <i>x</i> most nearly mean?\"</li></ul><p>Both test the same skill. The right word is the one the <b>sentence</b> needs, not the one you know best. Many SAT words have several meanings, and only one fits.</p>",
      visual: '<div class="ls-vis"><div class="ls-box">"The team will <b>address</b> the problem next week."<br>→ deal with</div><div class="ls-box">"Write the <b>address</b> on the envelope."<br>→ location</div><p class="ls-muted ls-small">Same word, two meanings. The sentence decides.</p></div>',
      check: { stem: "In the sentence \"The senator's speech was meant to <b>check</b> the spread of rumors,\" what does <i>check</i> most nearly mean?",
        choices: ["stop", "examine", "mark", "pay"], answer: 0,
        why: ["The speech aims to keep rumors from spreading, so <i>check</i> means hold back or stop.", "\"Examine\" is a common meaning of <i>check</i>, but you can't examine the spread of rumors to make it smaller.", "That's the meaning in \"check the box,\" not this sentence.", "That's a bank check, a different use of the word."] } },
    { title: "The method: Cover, Predict, Match",
      html: "<ol><li><b>Cover the choices.</b> They're designed to sound good.</li><li><b>Predict.</b> Find the clue in the text and say your own simple word for the blank, like \"careful\" or \"made worse.\"</li><li><b>Match.</b> Pick the choice that means your word. Cross out choices that are close but off in tone or strength.</li></ol>",
      visual: '<div class="ls-flow"><span>Cover</span><span class="ls-arr">→</span><span class="a">Predict</span><span class="ls-arr">→</span><span class="g">Match</span></div>',
      check: { stem: "Why should you predict a word <b>before</b> reading the choices?",
        choices: ["So the choices can't steer you toward a word that only sounds right", "Because the first choice is usually correct", "So you can skip reading the text", "Because the SAT usually rewards the choice with the hardest, rarest word"], answer: 0,
        why: ["Each wrong choice is built to sound plausible. A prediction gives you something to measure them against.", "Answer positions are random. There's no pattern to rely on.", "The prediction comes from the text, so you have to read it.", "The SAT rewards the precise word, not the hardest one."] } },
    { title: "Where the clues hide",
      html: "<p>The text always gives you a clue. Look for:</p><ul><li><b>A restatement</b>: a colon, a dash or \"that is\" often explains the blank. \"She was <i>___</i>: she checked every figure twice.\"</li><li><b>A contrast</b>: \"but,\" \"although\" or \"unlike\" means the blank is the <b>opposite</b> of another idea.</li><li><b>A cause or result</b>: \"so\" or \"because\" tells you what the blank must lead to.</li></ul>",
      visual: '<div class="ls-vis"><div class="ls-box">"Although the first draft was <b>___</b>, the final version ran only two pages."</div><div class="ls-flow"><span class="g">although</span><span class="ls-arr">→</span><span class="a">opposite of \"only two pages\"</span><span class="ls-arr">→</span><span class="a">long</span></div></div>',
      check: { stem: "\"Unlike her ___ older brother, who would talk to anyone, Mei was quiet around strangers.\" Which word fits?",
        choices: ["outgoing", "shy", "older", "strange"], answer: 0,
        why: ["\"Unlike\" signals contrast with quiet Mei, and \"would talk to anyone\" restates it: outgoing.", "\"Shy\" describes Mei. The brother is the opposite.", "\"Older\" is already in the sentence and doesn't connect to the clue.", "\"Strange\" plays on \"strangers\" but doesn't mean talkative."] } },
    { title: "Precise means the right strength and tone",
      html: "<p>Often two choices point in the right direction. The answer is the one with the <b>right strength</b>.</p><ul><li>If a study \"suggests\" something, a word like <i>proves</i> is too strong.</li><li>If a critic mildly liked a film, <i>adored</i> is too much.</li></ul><p>Read the whole text. Words like \"somewhat,\" \"slightly\" or \"may\" are a sign the answer should be careful, too.</p>",
      check: { stem: "\"The early results were promising but limited, so the researchers called them ___.\" Which word is most precise?",
        choices: ["encouraging", "conclusive", "disastrous", "irrelevant"], answer: 0,
        why: ["\"Promising but limited\" is positive but careful. \"Encouraging\" matches that strength.", "\"Conclusive\" is far too strong for results that are limited.", "\"Disastrous\" is the wrong direction; the results were promising.", "Promising results aren't irrelevant."] } }
  ],
  glossary: [
    ["Context", "The words and sentences around a word that show what it means."], ["Context clue", "A part of the text that hints at the missing word's meaning."],
    ["Prediction", "Your own simple word for the blank, chosen before reading the choices."], ["Restatement clue", "A part of the text that says the same idea another way, often after a colon or dash."],
    ["Contrast clue", "A word like but, although or unlike that shows the blank means the opposite of something."], ["Connotation", "The feeling a word carries, such as positive, negative or neutral."],
    ["Precise", "Exactly right in meaning, strength and tone, not just close."], ["Multiple-meaning word", "A word like check or address whose meaning depends on the sentence."]
  ],
  practice: { type: "tap", label: "Find it", title: "Practice: find the clue",
    intro: "Each sentence has a blank. Tap the words that tell you what the blank must mean.",
    rounds: [
      { prompt: "Which words tell you what kind of word fills the blank?",
        segments: [{ t: "The museum's new director was", why: " This just names who the sentence is about. It doesn't say what she's like." }, { t: "famously ___:", why: " That's the blank itself. Look at what comes after the colon." }, { t: "she answered every email within an hour", ok: true, why: " The part after the colon explains the blank: someone who answers every email fast is prompt or responsive." }, { t: "and never missed a meeting.", ok: true, why: " This also restates the blank. Together, the clues point to \"reliable.\"" }] },
      { prompt: "Which word tells you the blank is the opposite of something?",
        segments: [{ t: "The critic usually wrote harsh reviews,", why: " This is the idea the blank is compared with. Which word shows the blank goes the other way?" }, { t: "but", ok: true, why: " \"But\" signals contrast: this review is the opposite of harsh, so the blank means something like \"full of praise.\"" }, { t: "her review of the new play was", why: " This leads into the blank but doesn't say which way it goes." }, { t: "surprisingly ___.", why: " \"Surprisingly\" hints at a change, but the clearest signal is the contrast word." }] },
      { prompt: "Which words show what the blank must lead to?",
        segments: [{ t: "The bridge's design was so ___", why: " That's the blank. \"So ... that\" means the clue is what comes next." }, { t: "that engineers from around the world", ok: true, why: " Engineers traveling to study it is a result, so the blank must be something impressive, like \"innovative.\"" }, { t: "traveled to study it", ok: true, why: " This is the result the blank must cause: something new and worth studying." }, { t: "in person.", why: " This detail doesn't tell you much about the design itself." }] }
    ],
    done: "Every blank has a clue: a restatement, a contrast or a result." },
  worked: { ...T("Botanist Ana Reyes had expected the rare orchid to need constant care, but the plant proved remarkably ___: it survived a month of drought and a sudden frost without any help."),
    choices: ["hardy", "fragile", "colorful", "ordinary"], answer: 0,
    steps: [["Cover the choices.", "They're faded for now. Find the clue first."],
      ["Find the clue.", "After the colon: the orchid survived drought and frost without help. And \"but\" says this is the opposite of needing constant care."],
      ["Predict.", "In your own words: the plant was <b>tough</b>."],
      ["Match.", "\"Hardy\" means tough and able to survive hard conditions.", "reveal"],
      ["Check the others.", "\"Fragile\" is the opposite of what happened. \"Colorful\" and \"ordinary\" don't connect to surviving anything.", "eliminate"]] },
  yourTurnIntro: "Here the choices stay hidden until you predict the meaning. That's the habit that makes these questions easy.",
  yourTurn: [
    { type: "twostep", passage: "For years, the small bakery relied on word of mouth. When a food writer praised its rye bread in a national magazine, sales ___: the bakery sold out by noon every day for months.",
      prompt: "Say it in your own words first. What happened to sales?", options: ["They went up a lot", "They went down", "They stayed the same", "They went up a little"], answer: 0,
      okWhy: "Selling out by noon every day for months means sales rose sharply.",
      wrongWhy: [null, "Selling out every day means more sales, not fewer.", "Selling out every day is a big change.", "Selling out by noon every day for months is more than a small rise."],
      prompt2: "Now choose the word.",
      q: { stem: "", choices: ["soared", "fell", "steadied", "inched upward"], answer: 0,
        why: ["\"Soared\" means rose quickly and a lot, matching sold out every day.", "Sales went up, not down.", "\"Steadied\" means stopped changing, but sales jumped.", "\"Inched upward\" is too weak for selling out every day for months."] } },
    { type: "twostep", passage: "Although the committee's report was long, its main recommendation was ___: in a single sentence, it called for the city to plant ten thousand trees by 2030.",
      prompt: "Say it in your own words first. What was the recommendation like?", options: ["Short and clear", "Long and complicated", "Angry", "Uncertain"], answer: 0,
      okWhy: "\"Although\" contrasts with the long report, and \"in a single sentence\" restates it: short and clear.",
      wrongWhy: [null, "\"Although the report was long\" sets up a contrast, so the recommendation was the opposite of long.", "Nothing in the text suggests anger.", "A specific number and date is the opposite of uncertain."],
      prompt2: "Now choose the word.",
      q: { stem: "", choices: ["concise", "elaborate", "hostile", "tentative"], answer: 0,
        why: ["\"Concise\" means brief and clear, like a single sentence.", "\"Elaborate\" means detailed and complex, the opposite of one sentence.", "\"Hostile\" means unfriendly; the text gives no sign of that.", "\"Tentative\" means unsure, but the recommendation names an exact goal."] } }
  ],
  checks: [
    { ...T("The volunteers worked to ___ the damage from the flood, clearing mud from homes and rebuilding the town's only bridge within a week."),
      choices: ["repair", "measure", "cause", "predict"], answer: 0,
      why: ["Clearing mud and fixing the bridge are ways of fixing the damage.", "Clearing mud does more than measure the damage; it fixes it.", "The flood caused the damage, not the volunteers.", "The damage already happened, so there's nothing to predict."] },
    { ...N("The new evidence did not settle the debate among historians; if anything, it <b>fed</b> it, giving each side fresh material to argue over.", "fed"),
      choices: ["strengthened", "served a meal to", "ended", "reported"], answer: 0,
      why: ["The evidence gave each side more to argue about, so it made the debate stronger.", "That's the everyday meaning, but a debate can't eat a meal.", "The text says the evidence did not settle, or end, the debate.", "The evidence added to the debate; it didn't just describe it."] },
    { ...T("Some reviewers dismissed the novelist's first book as a minor work, but later critics have argued that it was ___, shaping how an entire generation of writers approached the form."),
      choices: ["influential", "forgettable", "lengthy", "popular"], answer: 0,
      why: ["\"Shaping how an entire generation of writers approached the form\" is what influential means.", "\"Forgettable\" agrees with the early reviewers, but \"but\" signals the later critics disagree.", "Length isn't connected to shaping other writers.", "\"Popular\" means many people liked it. Shaping other writers is about influence, not sales."] }
  ],
  drill: [
    { skill: "Fill the blank", lvl: "Easy", ...T("The hikers had planned to reach the summit by noon, but thick fog forced them to ___ their climb and return to the lodge."), choices: ["abandon", "celebrate", "begin", "extend"], answer: 0, exp: "They turned back before the summit, so they gave up, or abandoned, the climb." },
    { skill: "Meaning in context", lvl: "Easy", ...N("The coach asked the players to <b>draw</b> on their experience from last season when facing the new team.", "draw"), choices: ["use", "sketch", "pull", "tie"], answer: 0, exp: "To draw on experience means to use it. \"Sketch\" and \"pull\" are other meanings that don't fit." },
    { skill: "Fill the blank", lvl: "Easy", ...T("Unlike his ___ sister, who planned every vacation months in advance, Tomás preferred to decide where to go the morning he left."), choices: ["organized", "spontaneous", "younger", "adventurous"], answer: 0, exp: "\"Unlike\" contrasts her with Tomás, who decides at the last minute, and \"planned every vacation months in advance\" restates the blank." },
    { skill: "Precise word", lvl: "Medium", ...T("The study's authors were careful not to overstate their findings. They noted that the new drug ___ reduced symptoms in some patients but cautioned that larger trials were needed."), choices: ["appeared to have", "was proven to have", "failed to have", "was certain to have"], answer: 0, exp: "The authors were careful not to overstate, and they called for larger trials, so the phrase must be tentative. \"Was proven to\" and \"was certain to\" claim far more than they would. \"Failed to\" doesn't fit either: \"careful not to overstate\" only makes sense if there was a positive result to hold back on." },
    { skill: "Meaning in context", lvl: "Medium", ...N("Although the painting's colors have faded, its composition remains <b>striking</b>: the bold diagonal lines still pull the viewer's eye across the canvas.", "striking"), choices: ["impressive", "hitting", "protesting", "faded"], answer: 0, exp: "The bold lines that still pull the eye show the composition is impressive. \"Hitting\" and \"protesting\" are other meanings of the word." },
    { skill: "Fill the blank", lvl: "Medium", ...T("Before the invention of refrigeration, people relied on salting, smoking and drying to ___ meat, allowing it to be stored for months without spoiling."), choices: ["preserve", "cook", "sell", "flavor"], answer: 0, exp: "Storing for months without spoiling is what preserving means. Salting may add flavor, but the clue is about keeping it from spoiling." },
    { skill: "Precise word", lvl: "Easy", ...T("The city council's vote on the new park was ___: all nine members voted in favor, and no one raised an objection."), choices: ["unanimous", "divided", "delayed", "narrow"], answer: 0, exp: "All nine members voted yes, so everyone agreed. \"Divided\" and \"narrow\" mean the opposite." },
    { skill: "Precise word", lvl: "Hard", ...T("Paleontologist Amara Osei cautions that the fossil footprints, while suggestive, are too few to show how the animals moved in groups. Her interpretation is therefore ___: she offers it as a starting point for further study, not as a settled conclusion."), choices: ["provisional", "definitive", "arbitrary", "unfounded"], answer: 0, exp: "\"A starting point\" and \"not a settled conclusion\" mean the interpretation is temporary and open to change: provisional. \"Definitive\" is the opposite. \"Arbitrary\" and \"unfounded\" go too far, because the footprints are \"suggestive,\" so the idea does have some basis." },
    { skill: "Meaning in context", lvl: "Hard", ...N("Reviewers gave the new bridge design <b>qualified</b> praise. They admired its graceful shape, but they warned that its long, thin span might sway in strong winds.", "qualified"), choices: ["limited", "skilled", "certified", "eligible"], answer: 0, exp: "The reviewers praised the design but added a warning, so the praise had limits. \"Skilled,\" \"certified\" and \"eligible\" are common meanings of \"qualified,\" but they describe people, not praise." },
    { skill: "Precise word", lvl: "Hard", ...T("Historians have long debated why the ancient city was abandoned. A recent analysis of soil samples does not settle the question, but it does lend ___ support to the theory that a long drought played a role."), choices: ["some", "no", "conclusive", "unexpected"], answer: 0, exp: "\"Does not settle the question\" rules out \"conclusive,\" and \"but it does lend\" rules out \"no.\" \"Some\" has the right, limited strength, and nothing in the text says the support was surprising, so \"unexpected\" doesn't fit." }
  ],
  takeaway: "Cover the choices, find the clue (a restatement, a contrast or a result), predict a plain word, then match it. Check that the answer has the right strength and tone.",
  sheet: "<b>Words in context:</b> cover, predict, match. Clues: colon or dash (restates), but/although/unlike (opposite), so/because (result). Pick the meaning the sentence needs, with the right strength and tone."
};
