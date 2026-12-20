// Chapter: Words in context (Reading and Writing, Unit 3: Craft and Structure, chapter 1). Drawn by assets/chapter.js.
// All wording and examples are original to this site; people named in them are invented.
const WQ = "Which choice completes the text with the most logical and precise word or phrase?";

const CLUES = `<div class="ch-wrap"><table class="ch-data"><thead><tr><th scope="col">Clue type</th><th scope="col">Signal words</th><th scope="col">What it tells you</th></tr></thead>
<tbody>
<tr><th scope="row">Restatement</th><td style="text-align:left">colon, dash, that is, in other words</td><td style="text-align:left">The blank means the same as the explanation.</td></tr>
<tr><th scope="row">Contrast</th><td style="text-align:left">although, but, however, despite, rather than</td><td style="text-align:left">The blank means the opposite of the other idea.</td></tr>
<tr><th scope="row">Cause / result</th><td style="text-align:left">so … that, because, as a result, therefore</td><td style="text-align:left">The blank must explain or lead to the result.</td></tr>
<tr><th scope="row">Example</th><td style="text-align:left">for example, such as, including</td><td style="text-align:left">The examples show what the word means.</td></tr>
<tr><th scope="row">Pairing</th><td style="text-align:left">and, both … and, as well as</td><td style="text-align:left">The blank sits alongside its partner; look for a second clue to pin it down.</td></tr>
</tbody></table></div>`;

module.exports = {
  h1: "Words in context",
  unit: "Reading and Writing · Unit 3: Craft and Structure · Chapter 1",
  minutes: 22,
  lesson: "words-in-context",
  next: ["text-structure-and-purpose", "Text structure and purpose"],
  intro: "This is the full chapter on words-in-context questions: why they're really reading questions, how to find the clue every text contains, how to predict a word before you see the choices, and how to handle choices you don't know. These are the most common question type in the Reading and Writing section.",
  inShort: [
    "The text always contains a clue that tells you what the missing word must mean. Find it before you look at the choices.",
    "Predict a plain word of your own, then pick the choice closest in meaning. Clues come as restatements, contrasts, results and examples.",
    "Check the charge: is the word positive, negative or neutral? Half the choices often have the wrong charge.",
    "Common words can have uncommon meanings: a sound argument is a valid one, and to check a fire is to stop it."
  ],
  keys: [
    { big: "Predict", t: "Your own word", d: "Say it before you read the choices." },
    { big: "Clue", t: "Find the evidence", d: "Restatement, contrast, result or example." },
    { big: "+ / − / 0", t: "Check the charge", d: "Positive, negative or neutral." }
  ],
  sections: [
    {
      id: "why", title: "Why this is a reading test, not a vocabulary test",
      short: "The answer isn't the fanciest word. It's the word the text's own logic demands.",
      body: `<p>It's easy to think these questions reward a big vocabulary. They help, but they're not the main skill. Every text is written so that a careful reader could fill the blank with a simple word of their own, without knowing any of the choices. The choices then test whether you can match that meaning.</p>
<p>Take: <i>The guide's directions were so ______ that every hiker reached the lake without a single wrong turn.</i> You don't need the choices to know the word means something like \"clear\". The result (no wrong turns) proves it. Now any choice meaning clear, like <i>precise</i> or <i>explicit</i>, works, and choices like <i>lengthy</i>, <i>friendly</i> or <i>vague</i> don't.</p>
<p>That's the whole method: <b>find the clue, predict a plain word, then match.</b> When you know what you're looking for, even an unfamiliar choice can be judged by whether it could possibly mean your word.</p>
<p><b>Two checks hiding in the question.</b> The question wants the word that is <i>most logical and precise</i>. Split that into two separate checks. <i>Logical</i>: does the word agree with what the clue says? <i>Precise</i>: does it say exactly that much, no more and no less, in the kind of language this author uses? Grammar won't help you narrow things down, because every choice is the same part of speech and slots in cleanly. And when two choices look interchangeable, go back to the text: a small word such as <i>only</i>, <i>partly</i> or <i>yet</i> is usually what separates them.</p>
<p>A habit that keeps you honest: before you commit, finish the sentence <i>"The author means ___, so the word has to be ___."</i> If you can't fill in the first blank from the text, you haven't found the clue yet.</p>`,
      labs: [ { type: "views", title: "Three filters, one set of choices",
        intro: "The text: A small study found that a new bandage helped cuts heal faster. A second trial, with 600 patients, found the same faster healing, which ______ the first study's results. Run the four choices through each filter in turn.",
        views: [
          { name: "1. Does it fit?", html: `<p>A second trial, with 600 patients, found the same faster healing, which <span class="ch-blank">______</span> the first study's results.</p><ul><li><b>bolstered</b>: past-tense verb, takes an object</li><li><b>overturned</b>: past-tense verb, takes an object</li><li><b>guaranteed</b>: past-tense verb, takes an object</li><li><b>publicized</b>: past-tense verb, takes an object</li></ul><p>Every choice reads smoothly. This filter removes nothing, which is normal: the question is about meaning.</p>` },
          { name: "2. Does it agree with the clue?", html: `<p>The clue is <i>found the same faster healing</i>. The second trial agrees with the first, so the word must mean something like \"backed up\".</p><ul><li><b>overturned</b>: says the trial disproved the first study. Wrong way.</li><li><b>publicized</b>: about spreading news, not about what evidence does. Wrong job.</li><li><b>bolstered</b>: backs it up ✓</li><li><b>guaranteed</b>: backs it up, but see filter 3</li></ul>` },
          { name: "3. Is it the right amount?", html: `<p>Two choices agree with the first study. Which says exactly as much as the text?</p><ul><li><b>bolstered</b>: made the results stronger and more believable. One more trial does that. ✓</li><li><b>guaranteed</b>: means made certain beyond doubt. Two studies can't do that, so the word overstates the evidence.</li></ul><p>Agreeing with the clue gets a choice into the final two. Saying exactly the right amount wins.</p>` }
        ] } ]
    },
    {
      id: "clues", title: "The five kinds of clue",
      short: "Restatement, contrast, cause/result, example and pairing. Each one points to the meaning in a different way.",
      body: `${CLUES}
<p><b>Restatement:</b> <i>The new manager was famously ______: she answered every email within minutes and never missed a deadline.</i> The part after the colon describes the word: efficient, prompt, diligent.</p>
<p><b>Contrast:</b> <i>Although the actor seemed ______ in interviews, on stage he was loud and fearless.</i> The opposite of loud and fearless: shy, reserved.</p>
<p><b>Cause/result:</b> <i>The bridge's cables had become so ______ that engineers closed it to trucks.</i> The result (closing it) shows the cables were weak or worn.</p>
<p><b>Example:</b> <i>The chef favors ______ ingredients, such as lemon, ginger and chili.</i> The examples are all sharp, strong flavors: bold, zesty, pungent.</p>`,
      more: `<p><b>Pairing:</b> <i>The memoir is both ______ and funny, describing hard years without ever losing its humor.</i> \"Both … and funny\" pairs the blank with something that sits alongside humor, and \"hard years\" tells you what: moving, poignant, candid.</p>
<p><b>Using two clues at once.</b> Harder texts give more than one clue. In <i>Although the mayor's speech was brief, it was far from ______: she laid out a detailed, ten-step plan,</i> the contrast with \"brief\" and the restatement after the colon both point to the same word: thorough or substantial. When two clues agree, you can be confident. When they seem to disagree, reread: you've probably misread one of them.</p>
<p><b>Charged words in neutral texts.</b> Science and history texts are usually written in a neutral voice. A choice that's strongly emotional (<i>outraged, thrilled, disastrous</i>) is often too strong for that kind of text unless the text itself shows strong feeling.</p>`,
      lab: { type: "steps", title: "Clue walkthrough",
        intro: "Step through each sentence.",
        sets: [
          { name: "Contrast clue", steps: [
            ["Although the team's first season was ___, the second brought a championship.", "Find the clue word."],
            ["\"Although\" signals a contrast with a championship.", "So the first season was bad."],
            ["Predict: bad. Matches: dismal, disappointing.", "Not triumphant or brief."]] },
          { name: "Restatement clue", steps: [
            ["The scientist was ___ about the result: she refused to announce it until the test had been repeated twice.", "What does the second half say?"],
            ["She waited for more proof.", "So she was careful."],
            ["Predict: careful. Matches: cautious, guarded.", "Not thrilled or careless."]] },
          { name: "Result clue", steps: [
            ["The instructions were so ___ that most players gave up before finishing the first level.", "What happened as a result?"],
            ["Players gave up.", "So the instructions were hard to follow."],
            ["Predict: confusing. Matches: convoluted, baffling.", "Not concise or entertaining."]] }
        ] }
    },
    {
      id: "predict", title: "Predict, check the charge, then match",
      short: "Say your own word, decide if it's positive, negative or neutral, and cut choices with the wrong charge first.",
      body: `<p>Once you have a predicted word, sort it: is it <b>positive</b> (helpful, admired, successful), <b>negative</b> (harmful, criticized, failing) or <b>neutral</b> (describing without judging)? Then cross out every choice with the wrong charge. This alone often leaves only two choices.</p>
<p>Between the last two, go back to the text and ask which word fits <b>exactly</b>, not just roughly. The SAT question says \"most logical and precise\". A word can be in the right neighborhood and still be wrong: <i>surprised</i> and <i>alarmed</i> are both reactions, but alarmed adds fear. If nothing in the text suggests fear, surprised is more precise.</p>`,
      worked: { title: "Worked example: two close choices",
        stem: "The committee's response to the proposal was ______: members praised its goals but asked for a full cost estimate before voting. (Choices: cautious / hostile / enthusiastic / indifferent)",
        steps: [
          ["Find the clue.", "The colon restates: praise, but a request for more information first."],
          ["Predict.", "Careful, positive but not yet committed."],
          ["Check the charge.", "Hostile is too negative; indifferent means not caring, but they praised it. Cut both."],
          ["Choose precisely.", "Enthusiastic ignores the request to wait. Cautious fits both halves. ✓"]] },
      labs: [ { type: "choices", title: "Cover the choices: three cases",
        intro: "Predict a plain word first. The choices appear after you pick a prediction.",
        sets: [
          { name: "Contrast", stem: `<p>To first-time visitors, the city's old night market looks like a jumble of stalls. A year-long study of the market told a different story: each vendor returned to the same spot every night, opened at the same hour, and followed unwritten rules about who could sell what. Beneath its busy surface, the market is highly <span class="ch-blank">______</span>.</p>`,
            gate: { q: "Which plain word fits the blank?", opts: [["\"organized\"", true, "\"Beneath its busy surface\" sets up a contrast with the jumbled look, and the study's details (same spot, same hour, rules) all describe order."], ["\"messy\"", false, "That's how the market looks to visitors. The study, and \"Beneath its busy surface\", point the other way."], ["\"profitable\"", false, "Nothing in the text is about money. The details are about routine and rules."]] },
            choices: [["structured", true, "Matches \"organized\": fixed places, fixed hours, shared rules."], ["crowded", false, "True of a busy market, and it echoes the topic, but the clue is about order, not numbers of people."], ["chaotic", false, "The opposite: that's the first impression the study corrects."], ["lucrative", false, "About earning money, which the text never mentions."]] },
          { name: "Colon", stem: `<p>When the theater swapped its old seats for new ones, the effect on the sound was <span class="ch-blank">______</span>: even the sound engineers could not hear any difference in blind tests.</p>`,
            gate: { q: "Which plain word fits the blank?", opts: [["\"tiny\" or \"barely noticeable\"", true, "The colon explains the blank: experts couldn't hear a change, so the effect was tiny."], ["\"huge\"", false, "If the effect were huge, experts would hear it easily."], ["\"expensive\"", false, "Cost isn't mentioned. The colon is about hearing."]] },
            choices: [["negligible", true, "So small it can be ignored: exactly \"barely noticeable\"."], ["profound", false, "Means deep or large, the opposite of the clue."], ["deliberate", false, "About intention, not size."], ["temporary", false, "About time. The text says nobody could hear any change at all."]] },
          { name: "Older voice", stem: `<p>From a letter written in 1884: The new physician is a man of few words; yet his <span class="ch-blank">______</span> manner at every sickbed, where he will sit an hour to see a fever turn, has won him the trust of the whole village.</p>`,
            gate: { q: "Which plain word fits the blank?", opts: [["\"caring and attentive\"", true, "\"Yet\" turns away from \"few words\", and sitting an hour at a sickbed shows close, patient care."], ["\"short and curt\"", false, "That matches \"few words\", but \"yet\" tells you the blank goes the other way."], ["\"wealthy\"", false, "Money never comes up. The clue is how he treats the sick."]] },
            choices: [["solicitous", true, "Anxiously attentive to someone's needs: the caring, watchful manner the letter describes, in the formal voice of the time."], ["brusque", false, "Means abrupt and curt. It fits \"few words\" but ignores the turn signalled by \"yet\"."], ["garrulous", false, "Means very talkative, which contradicts \"a man of few words\"."], ["prosperous", false, "Means wealthy. Nothing in the letter is about money, and wealth wouldn't explain the village's trust."]] }
        ] } ]
    },
    {
      id: "roots", title: "Decode an unknown word from its parts",
      short: "Many hard SAT words are built from Latin or Greek pieces. The first part often tells you the direction, which is enough to keep or cut a choice.",
      body: `<p>You won't know every word on the test. You don't need to. Most long words split into three parts:</p>
<ul><li><b>Prefix</b> (the start) often sets the direction: <i>re-</i> back or again, <i>trans-</i> across, <i>inter-</i> between, <i>mis-</i> wrongly.</li>
<li><b>Root</b> (the middle) carries the core idea: <i>cred</i> believe, <i>loqu</i> speak, <i>tract</i> pull.</li>
<li><b>Suffix</b> (the end) tells you what kind of word it is: <i>-ive</i> tending to, <i>-ity</i> the state of, <i>-ous</i> full of.</li></ul>
<p>Use parts together with your prediction, not instead of it. Say you predicted \"refused to believe the report\". <i>Incredulous</i> (<i>in-</i>, not + <i>cred</i>, believe) fits. <i>Credulous</i>, which drops the <i>in-</i>, means the reverse: too quick to believe.</p>
<div class="ch-wrap"><table class="ch-data"><thead><tr><th scope="col">Part</th><th scope="col">Meaning</th><th scope="col">In words like</th></tr></thead><tbody>
<tr><th scope="row">anti-, contra-</th><td>against</td><td style="text-align:left">antibody, contrast, contravene</td></tr>
<tr><th scope="row">pre-, ante-</th><td>before</td><td style="text-align:left">preview, premature, anteroom</td></tr>
<tr><th scope="row">post-</th><td>after</td><td style="text-align:left">postwar, postscript</td></tr>
<tr><th scope="row">re-, retro-</th><td>back, again</td><td style="text-align:left">revoke, reiterate, retrospect</td></tr>
<tr><th scope="row">trans-</th><td>across</td><td style="text-align:left">transparent, transient</td></tr>
<tr><th scope="row">inter-</th><td>between</td><td style="text-align:left">interrupt, intervene</td></tr>
<tr><th scope="row">mal-</th><td>bad</td><td style="text-align:left">malnourished, malady</td></tr>
<tr><th scope="row">bene-</th><td>good</td><td style="text-align:left">benefactor, benediction</td></tr>
<tr><th scope="row">in-, im-, un-</th><td>not</td><td style="text-align:left">inept, impartial, unfounded</td></tr>
<tr><th scope="row">co-, com-, con-</th><td>together</td><td style="text-align:left">collaborate, compile, consensus</td></tr>
<tr><th scope="row">cred</th><td>believe</td><td style="text-align:left">credible, credentials, incredulous</td></tr>
<tr><th scope="row">loqu</th><td>speak</td><td style="text-align:left">eloquent, loquacious</td></tr>
<tr><th scope="row">vis, spec</th><td>see, look</td><td style="text-align:left">visible, spectator, retrospect</td></tr>
<tr><th scope="row">port</th><td>carry</td><td style="text-align:left">portable, export</td></tr>
<tr><th scope="row">tract</th><td>pull, draw</td><td style="text-align:left">tractor, retract, distract</td></tr>
<tr><th scope="row">path</th><td>feeling</td><td style="text-align:left">sympathy, apathy</td></tr>
<tr><th scope="row">ver</th><td>true</td><td style="text-align:left">verify, verdict</td></tr>
<tr><th scope="row">mut</th><td>change</td><td style="text-align:left">mutation, mutable</td></tr>
<tr><th scope="row">-able, -ible</th><td>able to be</td><td style="text-align:left">credible, feasible, durable</td></tr>
<tr><th scope="row">-less</th><td>without</td><td style="text-align:left">fearless, tireless, baseless</td></tr>
<tr><th scope="row">-ous</th><td>full of</td><td style="text-align:left">perilous, meticulous</td></tr>
<tr><th scope="row">-ify, -ize</th><td>to make</td><td style="text-align:left">clarify, solidify, minimize</td></tr>
</tbody></table></div>
<p><b>A warning.</b> Parts are a clue, not a proof. Meanings drift over centuries: <i>sub-</i> is in <i>subtle</i>, but <i>subtle</i> doesn't mean "under" today. Use parts to rule choices in or out when you're stuck, and always read your answer back in the sentence.</p>`,
      lab: { type: "views", title: "Word splitter",
        intro: "Pick a word to see its parts, and how the parts would help on a real question.",
        views: [
          { name: "incredulous", html: `<p class="ch-read"><span class="k1">in- · not</span><span class="k2">cred · believe</span><span class="k3">-ulous · inclined to</span></p><p><b>Not inclined to believe</b>: openly doubtful. It fits a prediction like \"couldn't believe it\"; <i>credulous</i>, without the <i>in-</i>, means the opposite.</p>` },
          { name: "retrospect", html: `<p class="ch-read"><span class="k1">retro- · backward</span><span class="k2">spect · look</span></p><p><b>A look back</b>. \"In retrospect\" means thinking about events after they have happened, often with a new view of them.</p>` },
          { name: "apathy", html: `<p class="ch-read"><span class="k1">a- · without</span><span class="k2">path · feeling</span><span class="k3">-y · state</span></p><p><b>Without feeling</b>: a lack of interest or concern. It fits a prediction like \"nobody cared\". Compare <i>sympathy</i>, feeling with someone.</p>` },
          { name: "eloquent", html: `<p class="ch-read"><span class="k1">e- · out</span><span class="k2">loqu · speak</span><span class="k3">-ent · being</span></p><p><b>Speaking out well</b>: fluent and persuasive. Its cousin <i>loquacious</i> just means talkative, which is not always praise.</p>` },
          { name: "benefactor", html: `<p class="ch-read"><span class="k1">bene- · good</span><span class="k2">fact · do, make</span><span class="k3">-or · one who</span></p><p><b>One who does good</b>: a person who gives money or help, such as the donor who pays for a new library.</p>` },
          { name: "retract", html: `<p class="ch-read"><span class="k1">re- · back</span><span class="k2">tract · pull</span></p><p><b>To pull back</b>. A cat retracts its claws; a newspaper retracts a story it can no longer stand behind.</p>` }
        ] }
    },
    {
      id: "meanings", title: "Familiar words, unusual meanings",
      short: "When asked what a word \"most nearly means\", the everyday meaning is often the trap.",
      body: `<p>Some questions underline a word in the text and ask what it most nearly means. The SAT picks words with more than one meaning, and the obvious meaning usually doesn't fit.</p>
<ul><li>A <i>sound</i> plan is a valid one, not a noisy one.</li>
<li>To <i>check</i> a fire's spread is to stop it.</li>
<li>A <i>novel</i> idea is a new one.</li>
<li>Someone's <i>bearing</i> is how they carry themselves.</li>
<li>To <i>entertain</i> a suggestion is to consider it.</li>
<li>A <i>qualified</i> success is a limited one.</li></ul>
<p>The method is the same: cover the word, predict a replacement from the context, then pick the choice that matches your replacement. Test your answer by reading it in place of the original word.</p>
<p><b>What wrong choices usually look like.</b> Once you've crossed out the choices that point the wrong way, the ones left over tend to fail in one of three ways:</p>
<ul><li><b>Wrong size.</b> The idea is right but the amount isn't: <i>destroy</i> where the text only supports <i>weaken</i>, <i>always</i> where it says <i>often</i>, <i>guarantee</i> where it says <i>suggest</i>.</li>
<li><b>Wrong tone.</b> The meaning is close, but the word doesn't sound like the author: chatty in a science report, overheated in a calm one, or modern slang in an old letter.</li>
<li><b>Topic echo.</b> The word belongs to the subject of the passage (glue is <i>sticky</i>, markets are <i>crowded</i>), so it feels at home, but it isn't what the blank's clue asks for.</li></ul>`,
      trap: { title: "Trap: the fancy word", html: `<p>A hard-sounding word is not more likely to be right. If a plain word matches your prediction, choose it. And never pick a word just because you don't know it; pick it only if you've ruled out the others.</p>` },
      labs: [ { type: "choices", title: "Trap X-ray",
        intro: "Tap each choice to see how it fails, or why it's right.",
        sets: [
          { name: "Text 1", stem: `<p>A materials lab tested a new glue on wood, metal and glass. The glue held firmly on wood, but on metal and glass it began to peel away within three days. In the lab's report, the glue's performance across the three surfaces was described as <span class="ch-blank">______</span>.</p>`, choices: [
            ["uneven", true, "Good on one surface, poor on two: it varied. Right meaning, right size, and the calm voice of a lab report."],
            ["disastrous", false, "Wrong size: it held firmly on wood, so calling the whole performance a disaster overstates the failure."],
            ["sticky", false, "Topic echo: glue is sticky, so the word feels at home, but the clue is about how results varied across surfaces."],
            ["all over the place", false, "Wrong tone: the idea (inconsistent) is close, but the phrase is far too casual for a lab report."]] },
          { name: "Text 2", stem: `<p>The coach's praise was <span class="ch-blank">______</span>: she said the team had played well in the first half, but she spent most of the meeting listing mistakes from the second.</p>`, choices: [
            ["qualified", true, "Praise with limits: well in one half, many mistakes in the other. A familiar word with a less familiar meaning."],
            ["lavish", false, "Wrong way: lavish praise is generous and complete, with no list of mistakes."],
            ["grudging", false, "Wrong shade: grudging praise is given unwillingly. The text shows limits on her praise, not reluctance to give it."],
            ["so-so", false, "Wrong tone, and a slightly different idea: casual, and it rates the team's play as average rather than describing praise with limits."]] }
        ] } ]
    },
    {
      id: "sat", title: "How the SAT makes it harder",
      short: "Clues far from the blank, choices with the right charge but the wrong shade, and words you may not know.",
      body: `<p><b>Distant clues.</b> In harder questions the clue may be a full sentence away from the blank. Read the whole text before predicting.</p>
<p><b>Same charge, wrong shade.</b> Hard questions often have three positive choices. Look for the exact idea: is the text about being careful, being generous, or being successful?</p>
<p><b>Unknown words.</b> If you don't know a choice, don't panic. Decide whether each word you do know fits. If you can rule out all the words you know, the unknown one is probably right. Word parts help too: <i>bene-</i> means good, <i>mal-</i> means bad, <i>-less</i> means without.</p>
<p><b>Timing.</b> Aim for about 45 seconds per question. These come first in each module, so a steady pace here protects your time later.</p>
<p><b>A test-day routine.</b></p><ul>
<li>Read to the last word of the text first: the clue may come after the blank.</li>
<li>Circle the signal in your head. A colon or dash repeats the idea; <i>yet</i>, <i>although</i> or <i>rather than</i> flips it.</li>
<li>Only now look at the choices, with your plain word ready. Cut the ones going the wrong way.</li>
<li>For the last two, ask which one is the right size and tone. An unknown word can be split into parts.</li></ul>`,
      more: `<p><b>Building vocabulary that pays off.</b> The words the SAT uses are not obscure; they're the kind you meet in serious newspapers and science articles: <i>undermine, substantiate, wary, pragmatic, mitigate, scrutinize, tentative, meticulous</i>. Reading a few articles a week and noting words you can't define is the most reliable way to improve. Learn each word with an example sentence, not just a definition.</p>`
    }
  ],
  check: [
    { lvl: "Easy", passage: "<p>Engineer Haruto Sato's design for the new bicycle frame was remarkably ______: it weighed half as much as earlier frames while supporting twice the load.</p>", stem: WQ, choices: ["efficient", "ornate", "temporary", "controversial"], answer: 0,
      why: ["Doing more with less weight is efficient.", "Nothing describes decoration.", "Nothing suggests it won't last.", "Nothing mentions disagreement."] },
    { lvl: "Easy", passage: "<p>The documentary presents the arguments of both sides in the long dispute over the dam without ever taking a position of its own; throughout, its tone remains carefully ______.</p>", stem: WQ, choices: ["neutral", "hostile", "nostalgic", "urgent"], answer: 0,
      why: ["Taking no side is neutral.", "Hostile would take a side against something.", "Nothing looks back fondly on the past.", "Nothing suggests pressing alarm."] },
    { lvl: "Easy", passage: "<p>Most of the town's residents welcomed the new park, but a few neighbors remained ______, worried that it would bring noise and traffic to their quiet street.</p>", stem: WQ, choices: ["skeptical", "grateful", "curious", "indifferent"], answer: 0,
      why: ["\"But\" and \"worried\" show doubt about the park.", "Grateful is the opposite of worried.", "Curious doesn't capture the worry.", "Indifferent means not caring, but these neighbors clearly care."] },
    { lvl: "Medium", passage: "<p>Early reviews of the play were ______, praising the cast's energetic performances while faulting the script's slow, repetitive second act.</p>", stem: WQ, choices: ["mixed", "glowing", "scathing", "brief"], answer: 0,
      why: ["Praise plus criticism makes the reviews mixed.", "Glowing reviews wouldn't fault the script.", "Scathing reviews wouldn't praise the cast.", "Nothing describes the reviews' length."] },
    { lvl: "Medium", passage: "<p>The biologist's early results were promising, but she was careful to call her conclusions ______ until other labs could repeat the experiment.</p>", stem: WQ, choices: ["tentative", "definitive", "irrelevant", "celebrated"], answer: 0,
      why: ["Waiting for other labs means the conclusions aren't final yet.", "Definitive is the opposite: final and certain.", "Nothing says the results don't matter.", "Being careful is the opposite of celebrating early."] },
    { lvl: "Medium", passage: "<p>For ten years the town's population fell steadily. The opening of a new rail line to the city helped <u>arrest</u> that decline: the number of residents has held steady for the past three years.</p>", stem: "As used in the text, what does the word \"arrest\" most nearly mean?", choices: ["halt", "capture", "attract", "speed up"], answer: 0,
      why: ["The decline stopped: the population has held steady.", "That's the police meaning, seizing a person, which doesn't fit a decline.", "That's arrest as in catching someone's attention, which doesn't fit a decline either.", "The population held steady, so the decline didn't speed up; it stopped."] },
    { lvl: "Medium", passage: "<p>The panel's report was supposed to settle the question of whether the old mill should be torn down. Its conclusions, however, were so ______ that both the mill's defenders and its critics claimed the report supported their position.</p>", stem: WQ, choices: ["equivocal", "decisive", "belated", "meticulous"], answer: 0,
      why: ["Both sides could read it their way, so it was unclear: equivocal.", "A decisive report would have settled the question.", "Lateness wouldn't let both sides claim it.", "Careful detail wouldn't make it support both sides."] },
    { lvl: "Medium", passage: "<p>Critics who expected the director's new film to repeat the slow, quiet style of her earlier work were surprised. The film is ______, cutting rapidly between scenes and rarely pausing for more than a few seconds.</p>", stem: WQ, choices: ["frenetic", "contemplative", "derivative", "understated"], answer: 0,
      why: ["Rapid cuts and no pauses describe a fast, frantic style.", "Contemplative means slow and thoughtful, the style critics expected.", "Derivative means copied; the text stresses that it's new for her.", "Understated means quiet and restrained, the opposite of rapid cutting."] },
    { lvl: "Hard", passage: "<p>Explorer Ines Corrado's journals are full of vivid detail, but historians treat her account of the 1904 river crossing with caution. She wrote it twenty years after the event, and two members of her party remembered the crossing quite differently. Her version of that day is therefore ______.</p>", stem: WQ, choices: ["debatable", "fraudulent", "definitive", "colorful"], answer: 0,
      why: ["A late account that other witnesses remember differently is open to question, and that is all the text claims.", "Too strong: nothing says she lied on purpose. Memories fade and differ.", "The opposite: conflicting accounts mean her version can't be the final word.", "True of her journals' style, but the clue (late writing, conflicting memories) is about reliability, not color."] },
    { lvl: "Hard", passage: "<p>The following text is from an 1872 novel. A stranger has stopped to ask a boy the way to the mill.</p><p>The boy did not answer at once. He <u>regarded</u> the stranger with a grave and searching look, as though to discover whether so finely dressed a gentleman could have any honest business at a country mill.</p>", stem: "As used in the text, what does the word \"regarded\" most nearly mean?", choices: ["studied", "esteemed", "classified", "greeted"], answer: 0,
      why: ["A grave, searching look meant to find something out about the man: the boy studied him.", "That's regard as in respect. The boy is suspicious of the stranger, not admiring him.", "That's \"regarded as\", meaning considered to be. Here there's no \"as\", only a long look.", "A greeting would be a hello, and the boy hasn't spoken at all."] }
  ],
  takeaway: "Find the clue (restatement, contrast, result, example or pairing), predict a plain word, check its charge, then pick the choice that matches most precisely. For \"most nearly means\" questions, the everyday meaning is often the trap."
};
