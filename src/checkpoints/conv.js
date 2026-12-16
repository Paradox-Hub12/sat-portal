// Checkpoint: Standard English Conventions. Drawn by assets/checkpoint.js; built into /study/checkpoints/standard-english-conventions/.
// All passages and questions are original to this site; people named in them are invented.
const SE = "Which choice completes the text so that it conforms to the conventions of Standard English?";

module.exports = {
  h1: "Standard English Conventions checkpoint",
  eyebrow: "Reading and Writing · Unit 1 · Checkpoint",
  intro: "Twelve grammar and punctuation questions, from easy to hard. See which sentence rules you can use quickly and which need another look.",
  minutes: 12,
  skills: [["boundaries", "Boundaries"], ["form-structure-and-sense", "Form, Structure, and Sense"]],
  items: [
    { skill: "boundaries", lvl: "Easy", passage: "<p>The museum's newest exhibit features more than two hundred ______ many of them have never been shown to the public before.</p>", stem: SE,
      choices: ["photographs;", "photographs,", "photographs", "photographs, which"], answer: 0,
      why: ["Two complete sentences can be joined with a semicolon.", "A comma alone between two complete sentences is a comma splice.", "With no punctuation, the two sentences run together.", "\"Which many of them have never been shown\" doesn't make sense."] },
    { skill: "form-structure-and-sense", lvl: "Easy", passage: "<p>The list of volunteers who signed up for the beach cleanup ______ posted on the community board.</p>", stem: SE,
      choices: ["is", "are", "were", "have been"], answer: 0,
      why: ["The subject is \"list\" (singular), so the verb is singular.", "\"Volunteers\" is inside the phrase \"of volunteers\"; it isn't the subject.", "\"Were\" is plural and doesn't agree with \"list.\"", "\"Have been\" is plural."] },
    { skill: "boundaries", lvl: "Easy", passage: "<p>The bread recipe calls for only three ______ flour, water, and salt.</p>", stem: SE,
      choices: ["ingredients:", "ingredients;", "ingredients, such as:", "ingredients and"], answer: 0,
      why: ["A colon after a complete sentence introduces the list.", "A semicolon must join two complete sentences; \"flour, water, and salt\" isn't one.", "A colon can't come right after \"such as.\"", "\"Calls for only three ingredients and flour\" changes the meaning."] },
    { skill: "form-structure-and-sense", lvl: "Medium", passage: "<p>When the city council finally approved the plan for the new park, ______ also set aside money for a playground.</p>", stem: SE,
      choices: ["it", "they", "she", "we"], answer: 0,
      why: ["\"The city council\" is one group, a singular noun, so \"it.\"", "A collective noun like council takes a singular pronoun.", "\"She\" refers to one person, but the council is a group.", "Nothing in the sentence refers to \"we.\""] },
    { skill: "boundaries", lvl: "Medium", passage: "<p>The first prototype of the solar oven worked well on clear days. On cloudy ______ it barely reached the temperature needed to cook rice.</p>", stem: SE,
      choices: ["days, however,", "days; however", "days, however;", "days however,"], answer: 0,
      why: ["\"However\" sits inside one sentence here, so it is set off by a pair of commas.", "A semicolon can't follow \"On cloudy days,\" which isn't a complete sentence.", "\"On cloudy days, however\" isn't a complete sentence, so it can't come before a semicolon.", "The opening phrase needs a comma before \"however.\""] },
    { skill: "form-structure-and-sense", lvl: "Medium", passage: "<p>In 1921, the engineer ______ a bridge design that used far less steel than earlier designs; engineering students still study it today.</p>", stem: SE,
      choices: ["patented", "patents", "will patent", "has been patenting"], answer: 0,
      why: ["\"In 1921\" sets the action in the past.", "Present tense doesn't fit an action in 1921.", "Future tense doesn't fit an action in 1921.", "This suggests an ongoing action, but it happened in 1921."] },
    { skill: "boundaries", lvl: "Medium", passage: "<p>Antonio Varela, a violin maker whose instruments now sell for millions of ______ left almost no written records of his methods.</p>", stem: SE,
      choices: ["dollars,", "dollars", "dollars;", "dollars—"], answer: 0,
      why: ["The extra information opens with a comma after \"Varela,\" so it must close with a comma.", "Without a closing comma, the extra information never ends.", "A semicolon would cut the subject off from its verb \"left.\"", "A comma that opens extra information must be matched with a comma, not a dash."] },
    { skill: "form-structure-and-sense", lvl: "Medium", passage: "<p>Walking slowly through the quiet galleries, ______</p>", stem: SE,
      choices: ["the visitors admired the paintings in silence.", "the paintings impressed the visitors.", "silence filled the room as the visitors looked.", "the visitors' admiration of the paintings grew."], answer: 0,
      why: ["The visitors are the ones walking, so they must come right after the comma.", "This says the paintings were walking.", "This says the silence was walking.", "This says the admiration was walking."] },
    { skill: "boundaries", lvl: "Medium", passage: "<p>Coral reefs cover less than 1 percent of the ocean ______ they support roughly a quarter of all known marine species.</p>", stem: SE,
      choices: ["floor, yet", "floor yet,", "floor, yet,", "floor yet"], answer: 0,
      why: ["Two complete sentences joined by \"yet\" need a comma before it.", "The comma belongs before \"yet,\" not after it.", "No comma follows \"yet\" when it joins two sentences.", "The two sentences need a comma before \"yet.\""] },
    { skill: "form-structure-and-sense", lvl: "Medium", passage: "<p>Both ______ findings suggest that the lake's water level is falling faster than earlier models predicted.</p>", stem: SE,
      choices: ["researchers'", "researcher's", "researchers", "researchers's"], answer: 0,
      why: ["\"Both\" means more than one researcher, and the findings belong to them: plural possessive.", "This is singular, but \"both\" means two researchers.", "Without an apostrophe, nothing shows the findings belong to the researchers.", "A plural ending in s takes only an apostrophe."] },
    { skill: "boundaries", lvl: "Hard", passage: "<p>The survey's only question—whether residents would ride a ferry to work if one left the north pier every half ______ drew more than four thousand replies in its first week.</p>", stem: SE,
      choices: ["hour—", "hour,", "hour:", "hour"], answer: 0,
      why: ["The dash closes the pair that opened before \"whether.\" Lift out the extra part and the sentence still works: \"The survey's only question drew more than four thousand replies.\"", "Extra information that opens with a dash must close with a dash. A comma here leaves the pair unmatched.", "A colon can't close extra information, and here it would split the subject \"question\" from its verb \"drew.\"", "With no mark, the extra information runs straight into the verb \"drew,\" and the opening dash is never closed."] },
    { skill: "form-structure-and-sense", lvl: "Hard", passage: "<p>Neither the lead author nor her two coauthors ______ surprised when the paper won the award.</p>", stem: SE,
      choices: ["were", "was", "is", "has been"], answer: 0,
      why: ["With \"neither … nor,\" the verb agrees with the nearer subject, \"coauthors\" (plural), and the award is past.", "\"Was\" agrees with \"author,\" but the nearer subject is \"coauthors.\"", "\"Is\" is singular and present tense.", "\"Has been\" is singular and doesn't agree with \"coauthors.\""] }
  ]
};
