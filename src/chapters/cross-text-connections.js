// Chapter: Cross-text connections (Reading and Writing, Unit 3: Craft and Structure, chapter 3). Drawn by assets/chapter.js.
// All wording and examples are original to this site; people named in them are invented.
const T = (a, b) => `<p><b>Text 1</b></p><p>${a}</p><p><b>Text 2</b></p><p>${b}</p>`;

const RELS = `<div class="ch-wrap"><table class="ch-data"><thead><tr><th scope="col">Relationship</th><th scope="col">What Text 2 does</th><th scope="col">Words you'll see in choices</th></tr></thead>
<tbody>
<tr><th scope="row">Support</th><td style="text-align:left">Gives evidence that Text 1's claim is right</td><td style="text-align:left">confirms, supports, offers evidence for</td></tr>
<tr><th scope="row">Challenge</th><td style="text-align:left">Gives evidence or reasons that Text 1 is wrong</td><td style="text-align:left">disputes, undermines, calls into question</td></tr>
<tr><th scope="row">Qualify</th><td style="text-align:left">Agrees in part but adds a limit or condition</td><td style="text-align:left">only in some cases, overlooks, partly</td></tr>
<tr><th scope="row">Extend</th><td style="text-align:left">Takes Text 1's idea further or applies it elsewhere</td><td style="text-align:left">builds on, applies, extends</td></tr>
<tr><th scope="row">Explain</th><td style="text-align:left">Offers a reason for something Text 1 only describes</td><td style="text-align:left">accounts for, explains why</td></tr>
</tbody></table></div>`;

module.exports = {
  h1: "Cross-text connections",
  unit: "Reading and Writing · Unit 3: Craft and Structure · Chapter 3",
  minutes: 16,
  lesson: "cross-text-connections",
  intro: "This is the full chapter on paired-text questions: how to boil each text down to one line, the five ways two texts can relate, how to answer \"how would the author of Text 2 respond?\", and the traps that catch students who match words instead of ideas.",
  inShort: [
    "Sum up each text in one line: Text 1 claims …; Text 2 says ….",
    "Name the relationship: support, challenge, qualify (agree in part), extend, or explain.",
    "For \"how would the author of Text 2 respond\", answer from Text 2's own evidence, not from what sounds reasonable.",
    "Match the strength. If Text 2 only adds a limit, the answer isn't that Text 1 is completely wrong."
  ],
  keys: [
    { big: "1 line each", t: "Summarize", d: "The claim of Text 1, the claim of Text 2." },
    { big: "+ / − / ±", t: "Relationship", d: "Support, challenge or qualify." },
    { big: "T2 → T1", t: "Respond", d: "Use Text 2's own reasons." }
  ],
  sections: [
    {
      id: "why", title: "What these questions test",
      short: "Two short texts about one topic. The question asks how the ideas in one relate to the ideas in the other.",
      body: `<p>Cross-text questions give you two short texts, usually by different people, about the same topic. Text 1 often presents a common view or an earlier study. Text 2 often responds to it, by agreeing, disagreeing, or saying \"yes, but\". The question asks you to describe that relationship, or to predict how one author would react to the other.</p>
<p>The skill is comparing <b>claims</b>, not topics. Both texts will mention the same things (highways, wolves, a poet), so choices that repeat those words all sound relevant. Only one choice gets the <b>stance</b> right: whether Text 2 agrees, disagrees, or partly agrees, and why.</p>
<p>That's why the first move is to write each text's claim in a short line of your own. Once you have \"Text 1: X causes Y. Text 2: a study found X didn't cause Y\", the answer is almost obvious.</p>`
    },
    {
      id: "summarize", title: "Summarize, then compare",
      short: "Shrink each text to one sentence before you look at the choices.",
      body: `<p>Text 1: <i>Some coaches say stretching before exercise prevents injuries.</i> Text 2: <i>A review of many studies found stretching made little difference to injury rates.</i> Relationship: Text 2 challenges Text 1 with evidence.</p>
<p>When summarizing, find each text's <b>main claim</b> and the <b>reason or evidence</b> behind it. Text 2 almost always has a reason: a study, an observation, a different reading of a poem. That reason is what the right answer will use.</p>${RELS}`,
      lab: { type: "steps", title: "Relationship walkthrough",
        intro: "Text 1: Some nutrition writers say breakfast is the most important meal for focus at school. Text 2: A study found that students who ate breakfast focused better in the morning, but only if the meal included protein.",
        sets: [
          { name: "Name it", steps: [
            ["Text 1: breakfast helps focus.", "Text 2: it helps, but only with protein."],
            ["Text 2 agrees in part and adds a condition.", "That's qualifying, not rejecting."],
            ["Best answer type: \"Text 2 would say the claim holds only under certain conditions.\"", "Not \"Text 2 rejects the claim\"."]] }
        ] },
      trap: { title: "Trap: too strong", html: `<p>If Text 2 adds a limit, the answer is not that it calls Text 1 completely wrong. Match the strength of the disagreement: \"overlooks\", \"only partly\" and \"in some cases\" are signs of a qualifying answer.</p>` }
    },
    {
      id: "reading", title: "Reading two texts efficiently",
      short: "Read Text 1 for its claim. Read Text 2 for its reaction to that claim, and the reason behind it.",
      body: `<p><b>Text 1</b> usually states a view: what researchers think, what critics say, what a theory predicts. Read it once for that claim and ignore the details. You'll rarely need them.</p>
<p><b>Text 2</b> is where the answer lives. As you read, watch for words that show its stance: <i>but, however, yet, overlooks, fails to consider, only when, confirms, consistent with</i>. They usually appear in the second or third sentence, right after Text 2 sets up its own study or idea.</p>
<p>Also notice what the texts <b>agree</b> on. Many Text 2s accept the facts in Text 1 and dispute only the explanation or the conclusion. Questions about that kind of pair have answers like \"agrees that X happened but disputes why\".</p>`,
      more: `<p><b>Questions about common ground.</b> Some questions ask what both authors would most likely agree with. The answer is the idea that survives in both texts, usually a basic fact or premise, not either author's main conclusion. In the stretching example above, both authors take it for granted that injuries during exercise are worth trying to prevent (neither text says so outright, but both arguments only make sense if it's true), even though they disagree about whether stretching helps.</p>
<p><b>Questions from Text 1's side.</b> Occasionally the question asks how the author of Text 1 would respond to Text 2. Use the same method in reverse: what does Text 1's author believe, and how would they react to Text 2's evidence? Often the honest answer is that Text 1's author would need to reconsider, or would question how Text 2's study was done.</p>`
    },
    {
      id: "respond", title: "How would the author respond?",
      short: "Use the reasons Text 2 actually gives, applied to Text 1's claim.",
      body: `<p>The most common question is: <i>Based on the texts, how would the author of Text 2 most likely respond to the claim in Text 1?</i> The answer restates Text 2's key point in terms of Text 1's claim. Think of Text 2's author reading Text 1 and saying \"Yes, and…\", \"No, because…\" or \"Only if…\".</p>
<p>Wrong answers fall into a few groups:</p>
<ul><li><b>Flipped stance:</b> the author agrees when they actually disagree.</li>
<li><b>Too far:</b> the author \"rejects all research on the topic\" when they only questioned one claim.</li>
<li><b>Outside the texts:</b> the choice brings in something neither text mentions (public transit, a different country, a cure).</li>
<li><b>Right idea, wrong text:</b> the choice describes Text 1's view as if it were Text 2's.</li></ul>`,
      worked: { title: "Worked example: \"yes, but\"",
        stem: "Text 1: Roundabouts are safer than traffic lights, so every busy crossing in town should get one. Text 2: In a review of 40 crossings that switched to roundabouts, crashes between cars fell, but crashes involving cyclists rose at the largest, multi-lane ones. How would the author of Text 2 respond to Text 1?",
        steps: [
          ["Summarize.", "Text 1: roundabouts make every crossing safer. Text 2: safer for cars, but not for cyclists at big ones."],
          ["Relationship.", "Partial agreement with a limit: qualify."],
          ["Predict.", "\"Roundabouts help, but the big multi-lane ones can put cyclists at risk.\""],
          ["Rule out.", "\"Roundabouts make every crossing more dangerous\" is too strong; \"agrees completely\" ignores the limit."]] },
      more: `<p><b>Two-step thinking.</b> For a \"respond\" question, first write Text 2's claim, then apply it to Text 1. In the roundabout example: Text 2's claim is \"roundabouts cut car crashes but raise cyclist crashes at big ones\". Applied to Text 1's claim (\"put one at every busy crossing\"), the response is \"not everywhere; be careful at large crossings with many cyclists\". The right choice is usually a polished version of that sentence.</p>
<p><b>When Text 2 explains.</b> Sometimes Text 1 describes a puzzle (\"no one knows why these birds migrate at night\") and Text 2 offers an answer. The relationship isn't support or challenge; Text 2 provides a possible explanation for what Text 1 describes.</p>`
    },
    {
      id: "sat", title: "How the SAT makes it harder",
      short: "Shared vocabulary, subtle partial agreement, and questions that ask about Text 1 instead of Text 2.",
      body: `<p><b>Shared vocabulary.</b> Every choice uses words from both texts. Ignore matching words; match the stance.</p>
<p><b>The direction of the question.</b> Most questions ask how Text 2's author responds to Text 1, but some reverse it. Read the question carefully and answer from the right author's view.</p>
<p><b>Agreement on facts, disagreement on meaning.</b> Two texts can agree about what happened and disagree about why, or about what it means. The poet example in the practice questions works like this: both texts agree the poems are about her home; they disagree on whether the poems express a private grief or a shared, public loss.</p>
<p><b>Timing.</b> These are the longest Craft and Structure questions. Aim for 60 to 75 seconds: about 40 reading and summarizing, the rest on the choices.</p>`
    }
  ],
  check: [
    { lvl: "Easy", passage: T("Some teachers argue that assigning homework in the early grades builds study habits that last for years. Even short assignments, they say, teach young children to work on their own.", "Researcher Hana Lee followed hundreds of students from first grade through high school. For students under age ten, she found almost no link between the amount of homework assigned and later study habits. What mattered more was whether families regularly read together at home."), stem: "Based on the texts, how would Lee most likely respond to the teachers' claim in Text 1?", choices: ["She would question it, since her findings show little connection between early homework and later study habits.", "She would agree with it and recommend that young students be given more homework so that they build good habits early.", "She would argue that reading together at home is simply a form of homework.", "She would say that study habits are impossible to measure in young students."], answer: 0,
      why: ["Lee found almost no link, which goes against the teachers' claim.", "Her findings don't support more homework.", "She treats family reading as different from homework.", "She did measure study habits."] },
    { lvl: "Medium", passage: T("Many city planners believe that adding lanes to a crowded highway reduces traffic jams. More space for cars, they argue, means each driver spends less time stuck in traffic.", "Transportation researcher Dev Malhotra studied highways in twelve regions that had added lanes. Within five years, traffic on most of them was as heavy as before, because the extra space attracted drivers who had previously taken other routes or traveled at other times."), stem: "Based on the texts, how would Malhotra most likely respond to the planners' view in Text 1?", choices: ["He would argue that the benefit they expect tends to fade because new lanes draw additional drivers.", "He would agree that adding lanes is the most dependable way to shorten travel times.", "He would argue that highways should be replaced entirely by public transit systems.", "He would point out that the planners overestimate how many people in each region drive on highways every day."], answer: 0,
      why: ["His study shows traffic returning as more drivers arrive.", "His evidence goes against this.", "Text 2 never mentions public transit.", "Text 2 doesn't discuss how many people drive."] },
    { lvl: "Medium", passage: T("Some researchers suspect that ravens can plan for future events, a skill once thought to belong only to humans and great apes.", "In one study, ravens learned to use a small tool to open a box that held food. The box was then removed. Later, offered a choice between the tool and a small treat, most ravens chose the tool, kept it, and used it to open the box when it returned the next day."), stem: "Which choice best describes how Text 2 relates to Text 1?", choices: ["It describes a study whose results support the idea presented in Text 1.", "It questions the methods used by the researchers mentioned in Text 1.", "It offers a different explanation for the ability described in Text 1.", "It argues that the idea in Text 1 applies to great apes but not to ravens."], answer: 0,
      why: ["Saving a tool for the next day is planning ahead, as Text 1 suspects.", "Text 2 doesn't discuss Text 1's methods.", "Text 2 gives no other explanation.", "Text 2 shows the ability in ravens."] },
    { lvl: "Hard", passage: T("Literary critics have long described the poet Elena Marsh as a writer of private sorrow, pointing to her many poems about the childhood home she was forced to leave.", "Scholar Tomás Ibarra notes that Marsh's poems about her home first appeared in newspapers, printed beside reports on farm foreclosures. Read in that setting, he argues, the poems speak to a loss shared by thousands of rural families, not only to the poet's own grief."), stem: "Based on the texts, how would Ibarra most likely respond to the critics' view in Text 1?", choices: ["He would argue that it overlooks how the poems' original setting gives them a broader, public meaning.", "He would agree that the poems are mainly about the poet's personal memories of the childhood home she was forced to leave.", "He would argue that Marsh did not actually write poems about her childhood home.", "He would claim that newspapers of Marsh's time rarely chose to publish poetry."], answer: 0,
      why: ["He says the newspaper setting shows a shared, not only private, loss.", "He says the poems are about more than her own grief.", "He accepts that she wrote about her home.", "He says the poems did appear in newspapers."] },
    { lvl: "Easy", passage: T("Some gardeners believe that talking to plants helps them grow faster.", "Botanist Iris Calder grew 60 identical pea plants in two rooms. Volunteers read aloud to the plants in one room every day; the other room stayed silent. After eight weeks, the two groups of plants were the same height on average."), stem: "Based on the texts, how would Calder most likely respond to the gardeners' belief in Text 1?", choices: ["She would say her experiment found no sign that talking to plants speeds their growth.", "She would agree that talking to plants every day is the best way to help them grow faster.", "She would argue that pea plants grow faster in silent rooms than they do in noisy rooms.", "She would say that gardeners should grow peas instead of other plants."], answer: 0,
      why: ["Both groups grew to the same height, so talking made no difference.", "Her results show no effect.", "The silent plants didn't grow faster either; they were the same height.", "Nothing in Text 2 recommends which plants to grow."] },
    { lvl: "Medium", passage: T("Historians have long described the town of Kestrel Bay as a fishing village that declined after its harbor silted up in the 1880s.", "Drawing on tax records, historian Paulo Mendes agrees that fishing collapsed when the harbor silted up. But he finds that the town's population grew in the same decade, as dozens of families opened workshops making boats and nets for other ports."), stem: "Which choice best describes how Text 2 relates to Text 1?", choices: ["It accepts part of the account in Text 1 but disputes the idea that the town declined.", "It offers evidence that the harbor silted up decades earlier than Text 1 suggests it did.", "It fully confirms Text 1's account of the town's slow decline after the harbor closed.", "It argues that Kestrel Bay was never a fishing village at all."], answer: 0,
      why: ["Mendes agrees about fishing but shows the town grew: partial agreement.", "Text 2 doesn't change the date.", "Text 2 disputes the decline.", "Mendes agrees fishing was important before the 1880s."] },
    { lvl: "Hard", passage: T("Many library directors argue that ending late fees will bring back borrowers who stopped visiting because they owed money.", "Researcher Grace Adebayo studied eight libraries that ended late fees. New card sign-ups and checkouts rose at all eight. But the share of books returned more than a month late also rose, and several branches had to buy extra copies of popular titles to keep wait lists short."), stem: "Based on the texts, how would Adebayo most likely respond to the directors' argument in Text 1?", choices: ["She would agree that ending fees drew borrowers in but note a cost that the directors leave out.", "She would argue that ending late fees drove away many of the borrowers who had been visiting the libraries.", "She would claim that the libraries' borrowers returned their books sooner once the fees had been removed.", "She would suggest that the libraries should bring back higher late fees so that they can buy more popular titles."], answer: 0,
      why: ["Sign-ups and checkouts rose (agreement), but late returns rose and extra copies cost money (the left-out cost).", "Sign-ups and checkouts rose, so borrowers came in, not out.", "Late returns rose, so books came back later, not sooner.", "She reports a cost but never proposes bringing fees back, let alone raising them."] }
  ],
  takeaway: "Summarize each text in one line, name the relationship (support, challenge, qualify, extend or explain) and match its strength. When asked how an author would respond, use only that author's reasons, and ignore choices that just repeat shared words."
};
