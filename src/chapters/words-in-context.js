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
  minutes: 16,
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
<p>That's the whole method: <b>find the clue, predict a plain word, then match.</b> When you know what you're looking for, even an unfamiliar choice can be judged by whether it could possibly mean your word.</p>`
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
          ["Choose precisely.", "Enthusiastic ignores the request to wait. Cautious fits both halves. ✓"]] }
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
<p>The method is the same: cover the word, predict a replacement from the context, then pick the choice that matches your replacement. Test your answer by reading it in place of the original word.</p>`,
      trap: { title: "Trap: the fancy word", html: `<p>A hard-sounding word is not more likely to be right. If a plain word matches your prediction, choose it. And never pick a word just because you don't know it; pick it only if you've ruled out the others.</p>` }
    },
    {
      id: "sat", title: "How the SAT makes it harder",
      short: "Clues far from the blank, choices with the right charge but the wrong shade, and words you may not know.",
      body: `<p><b>Distant clues.</b> In harder questions the clue may be a full sentence away from the blank. Read the whole text before predicting.</p>
<p><b>Same charge, wrong shade.</b> Hard questions often have three positive choices. Look for the exact idea: is the text about being careful, being generous, or being successful?</p>
<p><b>Unknown words.</b> If you don't know a choice, don't panic. Decide whether each word you do know fits. If you can rule out all the words you know, the unknown one is probably right. Word parts help too: <i>bene-</i> means good, <i>mal-</i> means bad, <i>-less</i> means without.</p>
<p><b>Timing.</b> Aim for about 45 seconds per question. These come first in each module, so a steady pace here protects your time later.</p>`,
      more: `<p><b>Building vocabulary that pays off.</b> The words the SAT uses are not obscure; they're the kind you meet in serious newspapers and science articles: <i>undermine, corroborate, ambivalent, pragmatic, mitigate, scrutinize, tentative, meticulous</i>. Reading a few articles a week and noting words you can't define is the most reliable way to improve. Learn each word with an example sentence, not just a definition.</p>`
    }
  ],
  check: [
    { lvl: "Easy", passage: "<p>Engineer Haruto Sato's design for the new bicycle frame was remarkably ______: it weighed half as much as earlier frames while supporting twice the load.</p>", stem: WQ, choices: ["efficient", "ornate", "temporary", "controversial"], answer: 0,
      why: ["Doing more with less weight is efficient.", "Nothing describes decoration.", "Nothing suggests it won't last.", "Nothing mentions disagreement."] },
    { lvl: "Easy", passage: "<p>The documentary presents the arguments of both sides in the long dispute over the dam without ever taking a position of its own; throughout, its tone remains carefully ______.</p>", stem: WQ, choices: ["neutral", "hostile", "nostalgic", "urgent"], answer: 0,
      why: ["Taking no side is neutral.", "Hostile would take a side against something.", "Nothing looks back fondly on the past.", "Nothing suggests pressing alarm."] },
    { lvl: "Medium", passage: "<p>Critics disagreed sharply about the historian's writing style, which some found dry. Nearly all of them agreed, however, that her central argument was sound: the court records she had gathered supported each of her claims.</p>", stem: "As used in the text, what does the word \"sound\" most nearly mean?", choices: ["valid", "noisy", "healthy", "deep"], answer: 0,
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
