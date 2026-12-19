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
<p><b>How the four choices are built.</b> The question always asks for the <i>most logical and precise</i> word. Those two words are the whole test. The writers follow two rules when they build the choices:</p>
<ul><li><b>Every choice fits the grammar.</b> If the blank needs a verb, all four are verbs of the same form. Grammar never removes a choice here.</li>
<li><b>No two choices are true synonyms in that sentence.</b> If two choices seem to mean the same thing, you've missed a clue: a contrast, or a difference in strength or tone.</li></ul>
<p>So never ask "Which word sounds most academic?" Ask two sharper questions: <b>Does it point the right way?</b> and <b>Is it exactly as strong, and in the same voice, as the text?</b></p>`,
      labs: [ { type: "views", title: "Three lenses on one set of choices",
        intro: "The text: New tree-ring data ______ the old claim that the drought lasted only two years. Look at the same four verbs through each lens.",
        views: [
          { name: "1. Grammar", html: `<p>New tree-ring data <span class="ch-blank">______</span> the old claim that the drought lasted only two years.</p><ul><li><b>support</b>: verb, takes an object</li><li><b>invent</b>: verb, takes an object</li><li><b>weaken</b>: verb, takes an object</li><li><b>belittle</b>: verb, takes an object</li></ul><p>All four fit the slot perfectly. Grammar leaves a four-way tie, so it can't be the skill being tested.</p>` },
          { name: "2. Direction", html: `<p>Does the new data agree with the old claim or work against it? The text calls it the <i>old</i> claim and brings <i>new</i> data: that sets up a challenge.</p><ul><li><b>support</b>: points the wrong way (agrees)</li><li><b>invent</b>: about making things up, not about evidence</li><li><b>weaken</b>: works against the claim ✓</li><li><b>belittle</b>: works against, but see lens 3</li></ul>` },
          { name: "3. Precision", html: `<p>Two choices point against the claim. Which is exact?</p><ul><li><b>weaken</b>: evidence makes a claim less believable. That's what data does. ✓</li><li><b>belittle</b>: to talk about something as if it doesn't matter. That's a person's attitude, not what evidence does.</li></ul><p>Right direction is not enough. The winning word also has the right <b>job</b> and the right <b>strength</b>.</p>` }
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
          { name: "Contrast", stem: `<p>Gardeners long believed that the mountain violet grew best on its own, far from other plants. Yet careful plots showed that the violet wilted within weeks unless a particular moss grew beside it, suggesting the two plants are far more <span class="ch-blank">______</span> than once thought.</p>`,
            gate: { q: "Which plain word fits the blank?", opts: [["\"dependent on each other\"", true, "The \"Yet\" flips the old belief (grows alone). The violet dies without the moss, so the plants rely on each other."], ["\"independent\"", false, "That's the old belief. \"Yet\" signals that the new evidence goes the other way."], ["\"beautiful\"", false, "Nothing in the text is about looks. The clue is about survival."]] },
            choices: [["interconnected", true, "Matches \"dependent on each other\" exactly."], ["competitive", false, "Competition means they fight for resources. The text says one needs the other."], ["self-sufficient", false, "The opposite: that's the old belief the text overturns."], ["widespread", false, "About how common the plants are, which the text never discusses."]] },
          { name: "Colon", stem: `<p>When the theater swapped its old seats for new ones, the effect on the sound was <span class="ch-blank">______</span>: even the sound engineers could not hear any difference in blind tests.</p>`,
            gate: { q: "Which plain word fits the blank?", opts: [["\"tiny\" or \"barely noticeable\"", true, "The colon explains the blank: experts couldn't hear a change, so the effect was tiny."], ["\"huge\"", false, "If the effect were huge, experts would hear it easily."], ["\"expensive\"", false, "Cost isn't mentioned. The colon is about hearing."]] },
            choices: [["negligible", true, "So small it can be ignored: exactly \"barely noticeable\"."], ["profound", false, "Means deep or large, the opposite of the clue."], ["deliberate", false, "About intention, not size."], ["temporary", false, "About time. The text says nobody could hear any change at all."]] },
          { name: "Older voice", stem: `<p>From a novel written in 1910: She crossed the crowded ballroom not with the nervous hurry of the younger guests but with a quiet, unhurried <span class="ch-blank">______</span> that seemed to calm the whole room.</p>`,
            gate: { q: "Which plain word fits the blank?", opts: [["\"calmness\"", true, "\"Not with nervous hurry but with quiet, unhurried ___\": the contrast points to calm."], ["\"speed\"", false, "Speed matches the nervous hurry she is contrasted with."], ["\"tiredness\"", false, "Close, but tiredness wouldn't \"calm the whole room\". The text praises her."]] },
            choices: [["composure", true, "Calm self-control, in a formal voice that suits a 1910 novel."], ["coolness", false, "Can mean calm, but it also suggests distance or unfriendliness, which the text never describes. \"Composure\" is the exact fit."], ["haste", false, "Means hurry: the opposite of the clue."], ["weariness", false, "Means tiredness. Calm strength, not fatigue, is what steadies a room."]] }
        ] } ]
    },
    {
      id: "roots", title: "Decode an unknown word from its parts",
      short: "Many hard SAT words are built from Latin or Greek pieces. The first part often tells you the direction, which is enough to keep or cut a choice.",
      body: `<p>You won't know every word on the test. You don't need to. Most long words split into three parts:</p>
<ul><li><b>Prefix</b> (the start) often sets the direction: <i>anti-</i> against, <i>pre-</i> before, <i>circum-</i> around, <i>sub-</i> under.</li>
<li><b>Root</b> (the middle) carries the core idea: <i>chron</i> time, <i>vis</i> see, <i>port</i> carry.</li>
<li><b>Suffix</b> (the end) tells you what kind of word it is: <i>-able</i> able to be, <i>-less</i> without, <i>-ous</i> full of.</li></ul>
<p>Use parts together with your prediction, not instead of it. If you predicted "spoke against the earlier claim", <i>contra-</i> (against) + <i>dict</i> (say) in <i>contradict</i> confirms it, while <i>corroborate</i> (<i>co-</i>, together) points the other way.</p>
<div class="ch-wrap"><table class="ch-data"><thead><tr><th scope="col">Part</th><th scope="col">Meaning</th><th scope="col">In words like</th></tr></thead><tbody>
<tr><th scope="row">anti-, contra-</th><td>against</td><td style="text-align:left">antidote, contradict, contrary</td></tr>
<tr><th scope="row">pre-, ante-</th><td>before</td><td style="text-align:left">precede, predict, antecedent</td></tr>
<tr><th scope="row">post-</th><td>after</td><td style="text-align:left">postpone, posthumous</td></tr>
<tr><th scope="row">sub-</th><td>under</td><td style="text-align:left">submerge, subordinate, subtle</td></tr>
<tr><th scope="row">circum-</th><td>around</td><td style="text-align:left">circumvent, circumspect</td></tr>
<tr><th scope="row">ambi-</th><td>both</td><td style="text-align:left">ambivalent, ambiguous</td></tr>
<tr><th scope="row">mal-</th><td>bad</td><td style="text-align:left">malfunction, malicious</td></tr>
<tr><th scope="row">bene-</th><td>good</td><td style="text-align:left">benefit, benevolent, benign</td></tr>
<tr><th scope="row">in-, im-, un-</th><td>not</td><td style="text-align:left">immutable, impervious, unfounded</td></tr>
<tr><th scope="row">co-, com-, con-</th><td>together</td><td style="text-align:left">cooperate, corroborate, convene</td></tr>
<tr><th scope="row">chron</th><td>time</td><td style="text-align:left">chronic, chronology, anachronism</td></tr>
<tr><th scope="row">dict</th><td>say</td><td style="text-align:left">dictate, verdict, contradict</td></tr>
<tr><th scope="row">vis, spec</th><td>see, look</td><td style="text-align:left">visible, inspect, spectator</td></tr>
<tr><th scope="row">port</th><td>carry</td><td style="text-align:left">transport, portable, import</td></tr>
<tr><th scope="row">mit, miss</th><td>send</td><td style="text-align:left">transmit, dismiss, intermittent</td></tr>
<tr><th scope="row">gen</th><td>birth, kind</td><td style="text-align:left">generate, genesis, homogeneous</td></tr>
<tr><th scope="row">dem</th><td>people</td><td style="text-align:left">democracy, epidemic, demographic</td></tr>
<tr><th scope="row">terr, geo</th><td>earth, land</td><td style="text-align:left">terrain, territory, geology</td></tr>
<tr><th scope="row">phon</th><td>sound</td><td style="text-align:left">symphony, phonetic</td></tr>
<tr><th scope="row">mut</th><td>change</td><td style="text-align:left">mutation, immutable</td></tr>
<tr><th scope="row">-able, -ible</th><td>able to be</td><td style="text-align:left">plausible, tenable, feasible</td></tr>
<tr><th scope="row">-less</th><td>without</td><td style="text-align:left">relentless, baseless</td></tr>
<tr><th scope="row">-ous</th><td>full of</td><td style="text-align:left">perilous, meticulous</td></tr>
<tr><th scope="row">-ify, -ize</th><td>to make</td><td style="text-align:left">clarify, solidify, minimize</td></tr>
</tbody></table></div>
<p><b>A warning.</b> Parts are a clue, not a proof. Meanings drift over centuries: <i>sub-</i> is in <i>subtle</i>, but <i>subtle</i> doesn't mean "under" today. Use parts to rule choices in or out when you're stuck, and always read your answer back in the sentence.</p>`,
      lab: { type: "views", title: "Word splitter",
        intro: "Pick a word to see its parts, and how the parts would help on a real question.",
        views: [
          { name: "contradict", html: `<p class="ch-read"><span class="k1">contra- · against</span><span class="k2">dict · say</span></p><p>To <b>contradict</b> is to say the opposite. If your prediction was "argued against", this word fits; <i>corroborate</i> (<i>co-</i>, together) does not.</p>` },
          { name: "circumspect", html: `<p class="ch-read"><span class="k1">circum- · around</span><span class="k2">spect · look</span></p><p>Someone who <b>looks around</b> before acting is careful. It fits predictions like "cautious" or "slow to commit".</p>` },
          { name: "benevolent", html: `<p class="ch-read"><span class="k1">bene- · good</span><span class="k2">vol · wish</span><span class="k3">-ent · being</span></p><p><b>Wishing good</b>: kind and generous. Its opposite twin is <i>malevolent</i>, with <i>mal-</i> (bad).</p>` },
          { name: "anachronism", html: `<p class="ch-read"><span class="k1">ana- · against</span><span class="k2">chron · time</span><span class="k3">-ism · thing</span></p><p>Something <b>out of its time</b>, like a wristwatch in a film about ancient Rome.</p>` },
          { name: "impervious", html: `<p class="ch-read"><span class="k1">im- · not</span><span class="k2">per · through</span><span class="k3">via · way</span></p><p><b>No way through</b>: not affected by something. A raincoat is impervious to water; a confident speaker may be impervious to criticism.</p>` },
          { name: "intermittent", html: `<p class="ch-read"><span class="k1">inter- · between</span><span class="k2">mitt · send</span><span class="k3">-ent · being</span></p><p>Sent with gaps between: <b>stopping and starting</b>. Intermittent rain comes and goes.</p>` }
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
<p><b>The three traps in wrong choices.</b> Wrong answers aren't random. Most are one of these:</p>
<ul><li><b>The borrowed word.</b> It echoes the passage's topic, so it feels familiar, but it doesn't fit the logic of the blank.</li>
<li><b>The near miss.</b> Right direction, wrong strength or scope: <i>destroy</i> when the text only supports <i>weaken</i>, <i>always</i> when it says <i>often</i>.</li>
<li><b>The wrong voice.</b> The meaning is roughly right, but the word is too casual, too dramatic, or too modern for the text.</li></ul>`,
      trap: { title: "Trap: the fancy word", html: `<p>A hard-sounding word is not more likely to be right. If a plain word matches your prediction, choose it. And never pick a word just because you don't know it; pick it only if you've ruled out the others.</p>` },
      labs: [ { type: "choices", title: "Trap X-ray",
        intro: "Tap each choice to see which trap it is, or why it's right.",
        sets: [
          { name: "Text 1", stem: `<p>Biologists once assumed that fireflies flash mainly to attract mates. Recent filming showed that most flashes in one species happen when the insects are disturbed by a predator, findings that <span class="ch-blank">______</span> the idea that the light is used mainly for courtship.</p>`, choices: [
            ["undermine", true, "New evidence makes the old \"mainly for courtship\" idea less believable, without proving it completely false. Right direction, right strength."],
            ["confirm", false, "The borrowed-word trap: it sounds scientific and fits \"findings\", but it points the wrong way. The new evidence goes against the old idea."],
            ["demolish", false, "The near miss: right direction, too strong. \"Most\" flashes, not all, so courtship may still play a part. The evidence weakens the idea; it doesn't wipe it out."],
            ["diss", false, "The wrong voice: roughly \"criticize\", but slang in a science text. It's also about a person's attitude, not what evidence does."]] },
          { name: "Text 2", stem: `<p>The coach's praise was <span class="ch-blank">______</span>: she said the team had played well in the first half, but she spent most of the meeting listing mistakes from the second.</p>`, choices: [
            ["qualified", true, "Praise with limits: well in one half, many mistakes in the other. A familiar word with a less familiar meaning."],
            ["lavish", false, "The opposite: lavish praise is generous and complete."],
            ["absent", false, "The near miss: too strong. She did praise the first half."],
            ["super chill", false, "The wrong voice, and the wrong meaning: the passage describes measured, mixed praise."]] }
        ] } ]
    },
    {
      id: "sat", title: "How the SAT makes it harder",
      short: "Clues far from the blank, choices with the right charge but the wrong shade, and words you may not know.",
      body: `<p><b>Distant clues.</b> In harder questions the clue may be a full sentence away from the blank. Read the whole text before predicting.</p>
<p><b>Same charge, wrong shade.</b> Hard questions often have three positive choices. Look for the exact idea: is the text about being careful, being generous, or being successful?</p>
<p><b>Unknown words.</b> If you don't know a choice, don't panic. Decide whether each word you do know fits. If you can rule out all the words you know, the unknown one is probably right. Word parts help too: <i>bene-</i> means good, <i>mal-</i> means bad, <i>-less</i> means without.</p>
<p><b>Timing.</b> Aim for about 45 seconds per question. These come first in each module, so a steady pace here protects your time later.</p>
<p><b>Four habits for test day.</b></p><ul>
<li>Hide the choices (the answer eliminator or your hand works) until you have a plain-word prediction.</li>
<li>Mark the signal: a turn word (<i>yet</i>, <i>although</i>) flips the clue; a colon or dash repeats it.</li>
<li>Stuck on a word? Split it into parts and check the direction.</li>
<li>Before you confirm, name the trap in each wrong choice: borrowed word, near miss, or wrong voice.</li></ul>`,
      more: `<p><b>Building vocabulary that pays off.</b> The words the SAT uses are not obscure; they're the kind you meet in serious newspapers and science articles: <i>undermine, corroborate, ambivalent, pragmatic, mitigate, scrutinize, tentative, meticulous</i>. Reading a few articles a week and noting words you can't define is the most reliable way to improve. Learn each word with an example sentence, not just a definition.</p>`
    }
  ],
  check: [
    { lvl: "Easy", passage: "<p>Engineer Haruto Sato's design for the new bicycle frame was remarkably ______: it weighed half as much as earlier frames while supporting twice the load.</p>", stem: WQ, choices: ["efficient", "ornate", "temporary", "controversial"], answer: 0,
      why: ["Doing more with less weight is efficient.", "Nothing describes decoration.", "Nothing suggests it won't last.", "Nothing mentions disagreement."] },
    { lvl: "Easy", passage: "<p>The documentary presents the arguments of both sides in the long dispute over the dam without ever taking a position of its own; throughout, its tone remains carefully ______.</p>", stem: WQ, choices: ["neutral", "hostile", "nostalgic", "urgent"], answer: 0,
      why: ["Taking no side is neutral.", "Hostile would take a side against something.", "Nothing looks back fondly on the past.", "Nothing suggests pressing alarm."] },
    { lvl: "Easy", passage: "<p>Critics disagreed sharply about the historian's writing style, which some found dry. Nearly all of them agreed, however, that her central argument was sound: the court records she had gathered supported each of her claims.</p>", stem: "As used in the text, what does the word \"sound\" most nearly mean?", choices: ["valid", "noisy", "healthy", "deep"], answer: 0,
      why: ["The evidence supports the claims, so the argument is valid.", "That's sound as in noise, which doesn't fit an argument.", "That's sound as in a sound body.", "That's sound as in a deep sleep."] },
    { lvl: "Medium", passage: "<p>Early reviews of the play were ______, praising the cast's energetic performances while faulting the script's slow, repetitive second act.</p>", stem: WQ, choices: ["mixed", "glowing", "scathing", "brief"], answer: 0,
      why: ["Praise plus criticism makes the reviews mixed.", "Glowing reviews wouldn't fault the script.", "Scathing reviews wouldn't praise the cast.", "Nothing describes the reviews' length."] },
    { lvl: "Hard", passage: "<p>The panel's report was supposed to settle the question of whether the old mill should be torn down. Its conclusions, however, were so ______ that both the mill's defenders and its critics claimed the report supported their position.</p>", stem: WQ, choices: ["equivocal", "decisive", "belated", "meticulous"], answer: 0,
      why: ["Both sides could read it their way, so it was unclear: equivocal.", "A decisive report would have settled the question.", "Lateness wouldn't let both sides claim it.", "Careful detail wouldn't make it support both sides."] },
    { lvl: "Easy", passage: "<p>Most of the town's residents welcomed the new park, but a few neighbors remained ______, worried that it would bring noise and traffic to their quiet street.</p>", stem: WQ, choices: ["skeptical", "grateful", "curious", "indifferent"], answer: 0,
      why: ["\"But\" and \"worried\" show doubt about the park.", "Grateful is the opposite of worried.", "Curious doesn't capture the worry.", "Indifferent means not caring, but these neighbors clearly care."] },
    { lvl: "Medium", passage: "<p>The biologist's early results were promising, but she was careful to call her conclusions ______ until other labs could repeat the experiment.</p>", stem: WQ, choices: ["tentative", "definitive", "irrelevant", "celebrated"], answer: 0,
      why: ["Waiting for other labs means the conclusions aren't final yet.", "Definitive is the opposite: final and certain.", "Nothing says the results don't matter.", "Being careful is the opposite of celebrating early."] },
    { lvl: "Hard", passage: "<p>Critics who expected the director's new film to repeat the slow, quiet style of her earlier work were surprised. The film is ______, cutting rapidly between scenes and rarely pausing for more than a few seconds.</p>", stem: WQ, choices: ["frenetic", "contemplative", "derivative", "understated"], answer: 0,
      why: ["Rapid cuts and no pauses describe a fast, frantic style.", "Contemplative means slow and thoughtful, the style critics expected.", "Derivative means copied; the text stresses that it's new for her.", "Understated means quiet and restrained, the opposite of rapid cutting."] }
  ],
  takeaway: "Find the clue (restatement, contrast, result, example or pairing), predict a plain word, check its charge, then pick the choice that matches most precisely. For \"most nearly means\" questions, the everyday meaning is often the trap."
};
