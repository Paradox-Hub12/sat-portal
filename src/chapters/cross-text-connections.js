// Chapter: Cross-text connections (Reading and Writing, Unit 3: Craft and Structure, chapter 3). Drawn by assets/chapter.js.
// All wording and examples are original to this site; people named in them are invented.
const T = (a, b) => `<p><b>Text 1</b></p><p>${a}</p><p><b>Text 2</b></p><p>${b}</p>`;

module.exports = {
  h1: "Cross-text connections",
  unit: "Reading and Writing · Unit 3: Craft and Structure · Chapter 3",
  minutes: 10,
  lesson: "cross-text-connections",
  intro: "Two short texts, one question: how do they relate? Most of the time Text 2 pushes back on Text 1 in some way. Your job is to say exactly how much it agrees and where it parts ways.",
  inShort: [
    "Sum up each text in one line: Text 1 claims …; Text 2 says ….",
    "Then name the relationship: supports, challenges, qualifies (agrees in part) or extends.",
    "For \"how would the author of Text 2 respond\", answer from Text 2's evidence, not from what sounds reasonable."
  ],
  keys: [
    { big: "1 line each", t: "Summarize", d: "Claim of Text 1, claim of Text 2." },
    { big: "+ / − / ±", t: "Relationship", d: "Support, challenge or qualify." },
    { big: "T2 → T1", t: "Respond", d: "Use Text 2's own reasons." }
  ],
  sections: [
    {
      id: "summarize", title: "Summarize, then compare",
      short: "Shrink each text to one sentence before you look at the choices.",
      body: `<p>Text 1: <i>Some coaches say stretching before exercise prevents injuries.</i> Text 2: <i>A review of many studies found stretching made little difference to injury rates.</i> Relationship: Text 2 challenges Text 1 with evidence.</p>`,
      lab: { type: "steps", title: "Relationship walkthrough",
        intro: "Text 1: Some nutrition writers say breakfast is the most important meal for focus at school. Text 2: A study found that students who ate breakfast focused better in the morning, but only if the meal included protein.",
        sets: [
          { name: "Name it", steps: [
            ["Text 1: breakfast helps focus.", "Text 2: it helps, but only with protein."],
            ["Text 2 agrees in part and adds a condition.", "That's qualifying, not rejecting."],
            ["Best answer type: \"Text 2 would say the claim holds only under certain conditions.\"", "Not \"Text 2 rejects the claim\"."]] }
        ] },
      trap: { title: "Trap: too strong", html: `<p>If Text 2 adds a limit, the answer is not that it calls Text 1 completely wrong. Match the strength of the disagreement.</p>` }
    },
    {
      id: "respond", title: "How would the author respond?",
      short: "Use the reasons Text 2 actually gives.",
      body: `<p>The right answer usually restates Text 2's key point in terms of Text 1's claim. Wrong answers use the texts' words but flip the stance, go further than Text 2 does, or bring in something neither text mentions.</p>`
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
      why: ["He says the newspaper setting shows a shared, not only private, loss.", "He says the poems are about more than her own grief.", "He accepts that she wrote about her home.", "He says the poems did appear in newspapers."] }
  ],
  takeaway: "Summarize each text in one line, name the relationship (support, challenge, qualify or extend) and match its strength. When asked how an author would respond, use only that author's reasons."
};
