// Lesson: Form, structure, and sense (Standard English Conventions). Drawn by assets/lesson.js; built by tools/build-pages.js.
// In every question, `answer` is the index of the right choice as written here. The page moves it to a
// random, balanced position on every visit.
const CQ = "Which choice completes the text so that it conforms to the conventions of Standard English?";
const C = (passage) => ({ passage, stem: CQ });

module.exports = {
  h1: "Form, structure, and sense: make the words agree",
  intro: "These grammar questions test whether the words in a sentence fit together: verbs that agree with their subjects, pronouns that match what they replace, tenses that make sense, possessives and plurals, and modifiers that describe the right thing.",
  hook: { ...C("The collection of rare maps, which includes hand-drawn charts from the 1600s, ___ on display at the city museum this spring."),
    choices: ["is", "are", "were", "have been"], answer: 0,
    why: ["The subject is \"collection,\" which is singular, so it takes \"is.\" \"Maps\" and \"charts\" are in phrases that just describe it.", "\"Are\" agrees with \"maps\" or \"charts,\" but neither is the subject.", "\"Were\" is plural and past; the subject is singular and \"this spring\" is now.", "\"Have\" is plural, and the subject is singular."] },
  basics: [
    { title: "Find the real subject",
      html: "<p>A verb must agree with its <b>subject</b>: singular with singular, plural with plural.</p><p>The SAT hides the subject by putting words between it and the verb. <b>Cross out</b> the in-between parts: phrases starting with <i>of</i>, <i>with</i>, <i>in</i>, and extra information between commas.</p>",
      visual: '<div class="ls-vis"><div class="ls-box">The <b>box</b> <s>of old letters</s> <b>was</b> found in the attic.</div><div class="ls-box">The <b>students</b>, <s>along with their teacher,</s> <b>were</b> late.</div></div>',
      check: { stem: "Which verb fits? \"The list of instructions for the new printers ___ taped to the wall.\"", choices: ["is", "are", "were", "have been"], answer: 0,
        why: ["The subject is \"list,\" which is singular.", "\"Instructions\" and \"printers\" aren't the subject; they describe the list.", "\"Were\" is plural.", "\"Have\" is plural."] } },
    { title: "Pronouns match what they replace",
      html: "<p>A pronoun must agree with the noun it stands for (its <b>antecedent</b>).</p><ul><li>One thing → <i>it</i>, <i>its</i>. More than one → <i>they</i>, <i>their</i>.</li><li>Groups like a <b>team</b>, <b>company</b> or <b>committee</b> are singular on the SAT: \"The company released <b>its</b> report.\"</li><li><b>Its</b> = belonging to it. <b>It's</b> = it is. <b>Their</b> = belonging to them. <b>They're</b> = they are. <b>There</b> = a place.</li></ul>",
      check: { stem: "Which fits? \"The city council announced ___ decision after a two-hour meeting.\"", choices: ["its", "their", "it's", "they're"], answer: 0,
        why: ["\"Council\" is one group, so it takes the singular possessive \"its.\"", "\"Their\" is plural; a council is one body.", "\"It's\" means \"it is.\"", "\"They're\" means \"they are.\""] } },
    { title: "Tense and sense",
      html: "<p>Verb tense must fit the <b>time</b> the text describes. Look for clues: dates, \"last year,\" \"currently,\" \"by 2030,\" and the tense of the other verbs.</p><ul><li>Past: <i>In 1850, the town <b>built</b> a bridge.</i></li><li>Present: <i>Today, the bridge <b>carries</b> trains.</i></li><li>Present perfect (started in the past, still true): <i>The bridge <b>has stood</b> for 170 years.</i></li></ul>",
      check: { stem: "Which fits? \"In 1903, the Wright brothers ___ the first powered airplane flight.\"", choices: ["made", "make", "will make", "are making"], answer: 0,
        why: ["\"In 1903\" is in the past.", "\"Make\" is present tense.", "\"Will make\" is future.", "\"Are making\" is happening now."] } },
    { title: "Plurals, possessives and modifiers",
      html: "<ul><li><b>Possessive</b> shows ownership: one bird's nest, two birds' nests, the children's books.</li><li><b>Plural</b> means more than one, with no apostrophe: the birds flew.</li><li>A <b>modifier</b> at the start of a sentence describes whatever comes <b>right after the comma</b>. \"Walking to school, <b>the rain</b> soaked me\" says the rain was walking. Fix: \"Walking to school, <b>I</b> got soaked.\"</li></ul>",
      check: { stem: "Which is correct? \"Having studied the data for months, ___\"", choices: ["the researchers published their findings.", "the findings were published by the researchers.", "the data showed a clear pattern.", "publication of the findings followed."], answer: 0,
        why: ["The researchers did the studying, so they must come right after the comma.", "This says the findings studied the data.", "This says the data studied itself.", "This says the publication did the studying."] } }
  ],
  glossary: [
    ["Subject", "Who or what the sentence is about; the verb must agree with it."], ["Subject-verb agreement", "A singular subject takes a singular verb; a plural subject takes a plural verb."],
    ["Antecedent", "The noun a pronoun replaces."], ["Collective noun", "A word for a group, like team or company; singular on the SAT."],
    ["Tense", "The form of a verb that shows time: past, present or future."], ["Possessive", "A form that shows ownership, usually with an apostrophe: the dog's bowl."],
    ["Plural", "More than one; usually adds -s, with no apostrophe."], ["Dangling modifier", "A describing phrase placed next to the wrong noun, so it describes the wrong thing."]
  ],
  practice: { type: "tap", label: "Spot it", title: "Practice: spot the error",
    intro: "Each sentence has one error. Tap the part that's wrong.",
    rounds: [
      { prompt: "Which part has the error?",
        segments: [{ t: "The box of old letters", why: " \"Box\" is the subject, and it's singular. Look at the verb that goes with it." }, { t: "were", ok: true, why: " The subject is \"box,\" not \"letters,\" so the verb should be \"was.\"" }, { t: "found in the attic", why: " This part is fine." }, { t: "last summer.", why: " This part is fine." }] },
      { prompt: "Which part has the error?",
        segments: [{ t: "The mayors of", why: " \"Mayors\" is a correct plural: more than one mayor, no ownership." }, { t: "both", why: " This part is fine." }, { t: "citys'", ok: true, why: " Nothing is owned here, so no apostrophe is needed. The plural of \"city\" is \"cities\": \"the mayors of both cities.\"" }, { t: "attended the meeting.", why: " This part is fine." }] },
      { prompt: "Which part has the error?",
        segments: [{ t: "Last night,", why: " This sets the time: the past." }, { t: "the chef", why: " This part is fine." }, { t: "prepares", ok: true, why: " \"Last night\" is in the past, so the verb should be \"prepared.\"" }, { t: "a new dish for the guests.", why: " This part is fine." }] }
    ],
    done: "Find the subject, match the verb and pronoun, check the time, and check the apostrophes." },
  worked: { ...C("The team of engineers that designed the solar-powered boat ___ that it can cross the Atlantic Ocean without stopping to refuel."),
    choices: ["believes", "believe", "are believing", "have believed"], answer: 0,
    steps: [["Find the subject.", "Cross out \"of engineers\" and \"that designed the solar-powered boat.\" The subject is \"team.\""],
      ["Singular or plural?", "\"Team\" is one group, so it's singular."],
      ["Check the tense.", "\"Can cross\" is present, so the verb should be present too."],
      ["Match.", "Singular, present: \"believes.\"", "reveal"],
      ["Check the others.", "\"Believe,\" \"are believing\" and \"have believed\" are all plural forms, agreeing with \"engineers\" instead of \"team.\"", "eliminate"]] },
  yourTurnIntro: "Name the subject first. The choices stay hidden until you do.",
  yourTurn: [
    { type: "twostep", passage: "Every spring, flocks of migrating cranes, some flying from as far away as Siberia, ___ in the wetlands near the town.",
      prompt: "What is the subject of the blank's verb?", options: ["flocks", "cranes", "Siberia", "spring"], answer: 0,
      okWhy: "\"Of migrating cranes\" describes the flocks, and the part between commas is extra. The subject is \"flocks,\" which is plural.",
      wrongWhy: [null, "\"Cranes\" is inside \"of migrating cranes,\" which describes the subject.", "\"Siberia\" is in the extra information between commas.", "\"Every spring\" tells when, not who."],
      prompt2: "Now choose the verb.",
      q: { stem: CQ, choices: ["gather", "gathers", "has gathered", "is gathering"], answer: 0,
        why: ["\"Flocks\" is plural and \"every spring\" describes something that happens regularly, so the plural present \"gather\" fits.", "\"Gathers\" is singular.", "\"Has\" is singular.", "\"Is\" is singular."] } },
    { type: "twostep", passage: "Although the oldest trees in the forest are more than a thousand years old, ___ bark shows few signs of disease.",
      prompt: "What does the blank's pronoun replace?", options: ["the oldest trees (plural)", "the forest (singular)", "a thousand years", "signs of disease"], answer: 0,
      okWhy: "The bark belongs to the trees, which are plural.",
      wrongWhy: [null, "Does the forest have bark, or do the trees?", "Years don't have bark.", "Signs come after; they don't own the bark."],
      prompt2: "Now choose the pronoun.",
      q: { stem: CQ, choices: ["their", "its", "it's", "they're"], answer: 0,
        why: ["The trees are plural, so the possessive is \"their.\"", "\"Its\" is singular, but \"trees\" is plural.", "\"It's\" means \"it is.\"", "\"They're\" means \"they are.\""] } }
  ],
  checks: [
    { ...C("Neither the coach nor the players ___ expected the storm to cancel the championship game."),
      choices: ["had", "has", "was", "is"], answer: 0,
      why: ["With \"neither ... nor,\" the verb agrees with the nearer subject, plural \"players,\" so the singular forms fail. \"Had\" works with either number and fits the past event.", "\"Has\" is singular, but the nearer subject is plural.", "\"Was\" is singular.", "\"Is\" is singular and present."] },
    { ...C("The museum's new wing, which opened in 2019, ___ more than two hundred sculptures from around the world."),
      choices: ["houses", "house", "are housing", "have housed"], answer: 0,
      why: ["The subject is \"wing,\" which is singular, and it still holds the sculptures now.", "\"House\" is the plural verb form.", "\"Are\" is plural.", "\"Have\" is plural."] },
    { ...C("Determined to finish the race despite a sprained ankle, ___"),
      choices: ["Maria limped across the finish line.", "the finish line was crossed by Maria.", "the race ended with Maria limping.", "Maria's ankle carried her across the line."], answer: 0,
      why: ["Maria is the one who was determined, so she comes right after the comma.", "This says the finish line was determined.", "This says the race was determined.", "This says her ankle was determined."] }
  ],
  drill: [
    { skill: "Agreement", lvl: "Easy", ...C("The basket of apples ___ on the kitchen table."), choices: ["sits", "sit", "are sitting", "have sat"], answer: 0, exp: "The subject is \"basket,\" which is singular." },
    { skill: "Tense", lvl: "Easy", ...C("Next year, the city ___ a new bike path along the river."), choices: ["will build", "built", "has built", "was building"], answer: 0, exp: "\"Next year\" points to the future." },
    { skill: "Pronoun", lvl: "Easy", ...C("The company updated ___ website so that customers could order online."), choices: ["its", "their", "it's", "they're"], answer: 0, exp: "\"Company\" is singular, and \"its\" shows ownership." },
    { skill: "Possessive", lvl: "Medium", ...C("Two robins built nests in the same oak tree. The ___ nests were only a few feet apart."), choices: ["robins'", "robin's", "robins", "robins's"], answer: 0, exp: "Two robins own the nests: plural possessive, \"robins'.\"" },
    { skill: "Agreement", lvl: "Medium", ...C("The results of the survey, which asked more than a thousand people about their sleep habits, ___ surprising to the researchers."), choices: ["were", "was", "is", "has been"], answer: 0, exp: "The subject is \"results,\" which is plural." },
    { skill: "Modifier", lvl: "Medium", ...C("Built in the 1400s, ___"), choices: ["the castle still stands on the hill above the village.", "the village lies below the old castle on the hill.", "visitors often tour the castle on the hill.", "the hill above the village is still home to a stone castle."], answer: 0, exp: "The castle was built in the 1400s, so \"the castle\" must come right after the comma." },
    { skill: "Tense", lvl: "Medium", ...C("Since 2015, the library ___ free coding classes for teenagers every summer."), choices: ["has offered", "offered", "will offer", "had offered"], answer: 0, exp: "\"Since 2015\" means it started in the past and continues now: present perfect." },
    { skill: "Agreement", lvl: "Hard", ...C("Along the edge of the old harbor ___ a row of brightly painted fishing boats."), choices: ["sits", "sit", "are sitting", "have sat"], answer: 0, exp: "Flip it: \"A row of brightly painted fishing boats sits along the edge.\" The subject is \"row,\" which is singular." },
    { skill: "Pronoun", lvl: "Hard", ...C("The scientists tested a sample of water from upstream of the factory. Compared with other samples from the river, the upstream sample had fewer pollutants, and ___ bacteria levels were lower as well."), choices: ["its", "their", "it's", "they're"], answer: 0, exp: "The bacteria levels belong to \"the upstream sample,\" a single sample, so \"its\" is correct." },
    { skill: "Agreement", lvl: "Hard", ...C("The collection of handwritten letters, along with several of the poet's early notebooks and a box of family photographs, ___ donated to the university library last spring."), choices: ["was", "were", "are", "have been"], answer: 0, exp: "Cross out the extras: \"The collection ... was donated.\" The subject is \"collection,\" which is singular. \"Along with\" adds information but doesn't make the subject plural, and \"last spring\" calls for the past tense." }
  ],
  takeaway: "Cross out the in-between words to find the real subject, then match the verb. Match pronouns to the nouns they replace, fit the tense to the time, check apostrophes, and put a modifier right next to what it describes.",
  sheet: "<b>Form, structure, sense:</b> cross out of-phrases and comma extras → find the subject → match the verb. Team/company = it/its. Its = belongs to it; it's = it is. Time clues set the tense. birds' (plural possessive). Opening modifier describes what comes right after the comma."
};
