// Chapter: Words in context (Reading and Writing, Unit 3: Craft and Structure, chapter 1). Drawn by assets/chapter.js.
// All wording and examples are original to this site; people named in them are invented.
const WQ = "Which choice completes the text with the most logical and precise word or phrase?";

module.exports = {
  h1: "Words in context",
  unit: "Reading and Writing · Unit 3: Craft and Structure · Chapter 1",
  minutes: 10,
  lesson: "words-in-context",
  next: ["text-structure-and-purpose", "Text structure and purpose"],
  intro: "These questions aren't vocabulary tests so much as reading tests. The text always holds a clue that tells you what the missing word must mean. Find the clue, predict a word, then match.",
  inShort: [
    "Before looking at the choices, fill the blank with your own simple word based on the clues in the text.",
    "Clues come as restatements (a colon, \"that is\"), contrasts (although, but) or results (so … that).",
    "Common words can have uncommon meanings: a sound argument is a valid one."
  ],
  keys: [
    { big: "predict", t: "Your own word", d: "Say it before you read the choices." },
    { big: "clue", t: "Find the evidence", d: "Restatement, contrast or result." },
    { big: "+ / −", t: "Check the charge", d: "Positive, negative or neutral." }
  ],
  sections: [
    {
      id: "predict", title: "Predict, then match",
      short: "Cover the choices. Use the clue to say what the word must mean.",
      body: `<p><i>The guide's directions were so ______ that every hiker reached the lake without a single wrong turn.</i> The result (no wrong turns) tells you the word means <b>clear</b>. Choices like <i>precise</i> or <i>explicit</i> match; <i>lengthy</i> or <i>friendly</i> don't.</p>`,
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
            ["Predict: careful. Matches: cautious, guarded.", "Not thrilled or careless."]] }
        ] }
    },
    {
      id: "meanings", title: "Familiar words, unusual meanings",
      short: "When asked what a word \"most nearly means\", the common meaning is often the trap.",
      body: `<p>A <i>sound</i> plan is a valid one. To <i>check</i> a fire's spread is to stop it. Homes or stocks that <i>appreciate</i> grow in value. Always test the choice back in the sentence.</p>`,
      trap: { title: "Trap: the fancy word", html: `<p>A hard-sounding word is not more likely to be right. If a plain word matches your prediction, choose it.</p>` }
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
      why: ["Both sides could read it their way, so it was unclear: equivocal.", "A decisive report would have settled the question.", "Lateness wouldn't let both sides claim it.", "Careful detail wouldn't make it support both sides."] }
  ],
  takeaway: "Cover the choices, find the clue, and predict a plain word. Then pick the choice that matches your prediction, testing familiar words for their less common meanings."
};
