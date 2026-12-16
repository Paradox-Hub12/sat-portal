// Chapter: Central ideas and details (Reading and Writing, Unit 4: Information and Ideas, chapter 1). Drawn by assets/chapter.js.
// All wording and examples are original to this site; people and places named in them are invented unless noted.
module.exports = {
  h1: "Central ideas and details",
  unit: "Reading and Writing · Unit 4: Information and Ideas · Chapter 1",
  minutes: 10,
  lesson: "central-ideas-and-details",
  next: ["command-of-evidence", "Command of evidence: text and data"],
  intro: "Main idea questions want the point of the whole text, no bigger and no smaller. Detail questions want something the text actually says. Both reward careful reading over clever guessing.",
  inShort: [
    "The main idea covers the whole text. If a choice fits only one sentence, it's too narrow; if it reaches past the text, it's too broad.",
    "Most texts turn on a word like but, however or yet. The main idea is often what comes after it.",
    "For a detail question, find the sentence that answers it. The right choice says the same thing in different words."
  ],
  keys: [
    { big: "whole", t: "Main idea", d: "Not one detail, not the whole world." },
    { big: "but…", t: "The turn", d: "The point often follows it." },
    { big: "find it", t: "Details", d: "Point to the sentence." }
  ],
  sections: [
    {
      id: "main", title: "Finding the main idea",
      short: "Say the point in your own words first. Then reject choices that are too narrow, too broad or off-target.",
      body: `<p>Ask two questions: <b>who or what</b> is the text about, and <b>what point</b> does it make about them? Put both in one sentence before you read the choices.</p>`,
      lab: { type: "steps", title: "Main idea walkthrough",
        intro: "Text: An old iron bridge was built to carry freight trains. When rail service ended, the town turned it into a walking path, and it now draws more visitors each year than it ever did as a rail bridge.",
        sets: [
          { name: "Build it", steps: [
            ["What is it about? An old rail bridge.", "What point does it make?"],
            ["It found a new use that is more popular than the old one.", "That's the main idea."],
            ["Too narrow: \"The bridge carried trains.\" Too broad: \"Every old structure should be reused.\"", "Neither covers the whole text."]] }
        ] },
      trap: { title: "Trap: the true detail", html: `<p>A choice that repeats a fact from the text is tempting because it's true. If it covers only one sentence, it isn't the main idea.</p>` }
    },
    {
      id: "details", title: "Detail questions",
      short: "\"According to the text\" means the answer is stated. Find it and match it.",
      body: `<p>Don't answer from memory or outside knowledge. Go back, find the sentence, and choose the option that restates it. Watch for choices that use the text's words but change their meaning.</p>`
    },
    {
      id: "literary", title: "Literary passages",
      short: "In fiction, the main idea is usually about a character's feelings or a change.",
      body: `<p>Ask what the character wants, feels or realizes. Base it on actions and words in the text, not on what you imagine happens next.</p>`
    }
  ],
  check: [
    { lvl: "Easy", passage: "<p>When the city of Greenvale planted 5,000 trees along its streets, officials mainly hoped to make neighborhoods more attractive. A follow-up study found additional benefits: summer street temperatures fell by an average of 2°C, and shops on tree-lined blocks reported more customers than shops on bare blocks.</p>", stem: "Which choice best states the main idea of the text?", choices: ["A tree-planting program brought benefits beyond the one officials mainly hoped for.", "Planting trees lowers street temperatures more than any other method does.", "Shop owners in Greenvale asked the city to plant trees to attract customers.", "Officials in Greenvale planted trees mainly to increase the number of customers visiting local shops."], answer: 0,
      why: ["It covers the goal and the extra benefits.", "The text doesn't compare trees with other methods.", "The text never says shop owners asked for trees.", "The text says officials mainly wanted attractive neighborhoods."] },
    { lvl: "Easy", passage: "<p>Baobab trees grow in dry regions of mainland Africa and Madagascar, where rain may not fall for months. During the short rainy season, a baobab soaks up water and stores it in its thick, spongy trunk, which can swell noticeably. The tree then draws on this supply through the long dry season.</p>", stem: "According to the text, how do baobab trees survive long dry seasons?", choices: ["By storing water in their trunks", "By collecting water from morning fog", "By growing only beside rivers", "By sending roots down to underground lakes"], answer: 0,
      why: ["The text says they store water in their trunks.", "The text doesn't mention fog.", "The text doesn't mention rivers.", "The text doesn't mention underground lakes."] },
    { lvl: "Medium", passage: "<p>Noor had practiced the piece every evening for a month, but when she sat down with her cello in front of the three judges, her hands felt like someone else's. She closed her eyes, pictured the cluttered living room where she had practiced, with its creaking floor and the cat asleep on the sofa, and began to play.</p>", stem: "Which choice best states the main idea of the text?", choices: ["A nervous performer steadies herself by recalling a familiar place.", "A cellist regrets that she didn't practice enough before a competition.", "A panel of judges criticizes a young cellist's performance.", "A young cellist describes the house where she grew up."], answer: 0,
      why: ["She feels strange, then pictures her practice room and begins.", "She practiced every evening for a month.", "The judges don't say anything in the text.", "The room is a memory she uses to calm down, not the point of the text."] },
    { lvl: "Hard", passage: "<p>Economist Ruth Adeyemi studied why some small farms in her region switched to drip irrigation while neighboring farms did not. Cost turned out not to be the deciding factor: many farms that could easily afford the systems never installed them. Instead, the strongest predictor was whether a farmer personally knew someone who already used drip irrigation and could show how it worked.</p>", stem: "Which choice best states the main idea of the text?", choices: ["Adeyemi found that personal connections did more than cost to explain which farms adopted a new irrigation method.", "Adeyemi found that drip irrigation systems are too expensive for most of the small farms in her region to install and maintain.", "Adeyemi argued that local governments should require small farms to switch to drip irrigation.", "Adeyemi found that farmers learn about most new methods through government training programs."], answer: 0,
      why: ["Knowing a user mattered more than cost.", "The text says many farms could easily afford it.", "Adeyemi makes no argument about requirements.", "The text points to personal contacts, not government programs."] }
  ],
  takeaway: "State who or what the text is about and the point it makes, then reject choices that are too narrow, too broad or not in the text. For details, find the sentence and match it."
};
