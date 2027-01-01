// Original practice passages and hypothetical studies. Each form has an
// opening block and two alternative second blocks, in groups of nine.
export const reading = [
  // Form A, module 1
  {
    skill: 'Central Ideas and Details',
    passage: "For years, the town archive kept the official plans of its public gardens but discarded the gardeners’ notebooks. A volunteer who found several of the notebooks in a shed noticed that the plans placed fruit trees along a south wall. The notebooks described moving the trees twice after late frosts damaged them. In another garden, three beds drawn as rectangles became a single oval to make room for a pump. The archive now collects both kinds of records.",
    stem: "Which choice best states the main idea of the text?",
    choices: [
      "The town’s garden plans were drawn too late to guide the gardeners’ work.",
      "The notebooks reveal how the gardens took shape in ways the plans alone cannot show.",
      "The gardeners relied on official plans to document damage from extreme weather.",
      "A volunteer used the notebooks to restore several gardens to their original designs."
    ],
    answer: 1,
    explanation: "The plans record intentions. The gardeners describe changes they made on the ground, including moving trees and reshaping beds. That extra information explains why the archive now preserves both kinds of records."
  },
  {
    skill: 'Inferences',
    passage: "A theater director invited a few spectators to a rehearsal. The script called for a courier to read a letter in silence, fold it, and walk away. In the discussion afterward, several spectators said the courier had seemed relieved. The director tried the scene again, keeping the actor’s gestures unchanged but instructing the musicians to sustain a low, uneven note as the letter was folded. A new group of spectators described the courier as apprehensive.",
    stem: "Which conclusion about the scene is most strongly supported by the text?",
    choices: [
      "The first audience had read the letter before attending the rehearsal.",
      "The courier’s gestures prevented the second audience from interpreting the scene.",
      "The director intended the letter to convey good news in both performances.",
      "The musical accompaniment may have shaped how spectators understood the courier’s feelings."
    ],
    answer: 3,
    explanation: "The actor’s gestures stayed the same, but the music and the reported emotion changed. Because the audiences also differed, the evidence suggests a possible influence of the music without establishing that it alone caused the change."
  },
  {
    skill: 'Command of Evidence',
    passage: "In a novel, an apprentice sign painter spends long evenings copying the ornate letters in her teacher’s sample book. A student argues that even as the apprentice masters her teacher’s technique, she begins to judge for herself when that technique is appropriate.",
    stem: "Which quotation from the novel would best support the student’s claim?",
    choices: [
      "“She could curl the tail of an R as finely as he could, yet on the ferry schedule she left it straight. People would be reading it on the run.”",
      "“Where the lamplight failed at the bottom of the page, she drew her stool closer and finished the last two letters by touch.”",
      "“He could name the maker of a brush from the feel of its handle, and she hoped that with practice she might do the same.”",
      "“The new sample book arrived on a Tuesday, wrapped in blue tissue and bearing a stamp from a city she had never visited.”"
    ],
    answer: 0,
    explanation: "The apprentice can execute the flourish but deliberately omits it to help hurried readers. The other passages illustrate diligence, admiration, or curiosity without showing an independent decision about lettering."
  },
  {
    skill: 'Command of Evidence',
    passage: "An orchard manager compared two ways of protecting pears during shipping. Each crate contained 100 pears. The manager predicted that wrapping each pear would reduce bruising on both routes and that the reduction would be larger on the longer route.\nBruised pears per crate\nShort route — unwrapped 14, wrapped 8\nLong route — unwrapped 29, wrapped 15",
    stem: "Which choice most effectively uses data from the text to support both parts of the prediction?",
    choices: [
      "The long route had 15 bruised pears in the wrapped crate and the short route had 14 in the unwrapped crate.",
      "Of the two unwrapped crates, the one on the short route had 15 fewer bruised pears.",
      "Wrapping was associated with 6 fewer bruised pears on the short route and 14 fewer on the long route.",
      "The wrapped crates together contained 23 bruised pears, while the unwrapped crates contained 43."
    ],
    answer: 2,
    explanation: "Compare the two crates within each route. The reductions are 14 − 8 = 6 and 29 − 15 = 14. Pooling the crates shows an overall benefit but loses the difference between routes."
  },
  {
    skill: 'Inferences',
    passage: "A ceramics researcher made replicas of a shallow bowl found in a coastal settlement. The replicas cracked when placed directly on hot coals but survived repeated heating over a bed of warm sand. Grains of sand were embedded in a dark layer on the bottom of the original bowl. The researcher cautions that the settlement itself was built on sand.",
    stem: "Which statement best explains the researcher’s caution?",
    choices: [
      "The replicas should have been made from sand collected at the settlement.",
      "The original bowl must have been heated to a higher temperature than the replicas.",
      "The survival of the replicas rules out the possibility of accidental contact with sand.",
      "The grains could have reached the bowl through a process unrelated to cooking."
    ],
    answer: 3,
    explanation: "The experiment shows that sand could have served as a heating surface. Since sand was common throughout the site, the grains alone cannot establish that someone deliberately used it that way."
  },
  {
    skill: 'Central Ideas and Details',
    passage: "When Lina returned to the island, the post office had become a bakery. She was prepared for this. Her brother had sent photographs of the green awning, the tables, the rows of seeded rolls. What caught her off guard was the small brass grille still set into the wall. She found herself leaning toward it, ready to whisper the name of a street to the clerk on the other side.",
    stem: "Which detail most directly accounts for Lina’s unexpected reaction?",
    choices: [
      "Her brother had chosen to photograph the storefront from the street.",
      "An object from the post office remained in a place she knew by habit.",
      "She could no longer remember the name of a street on the island.",
      "The bakery’s furnishings differed from the ones in her brother’s photographs."
    ],
    answer: 1,
    explanation: "The sight of the old grille prompts Lina to lean forward as if addressing a postal clerk. The photographs prepared her for the bakery, and the text gives no indication that the pictures were inaccurate."
  },
  {
    skill: 'Text Structure and Purpose',
    passage: "An empty space on a bird survey map often looks like evidence that a species avoids the area. But imagine a marsh that can be reached only by boat. Even if its reeds are full of birds, few volunteers may get there to count them. To help readers interpret empty spaces, a group of mapmakers has added a second layer showing how many hours observers spent in each area.",
    stem: "What is the main function of the example of the marsh in the text?",
    choices: [
      "It illustrates an ambiguity that the additional map layer is designed to address.",
      "It identifies the habitat where the survey recorded the fewest species.",
      "It shows why observers in boats count birds more accurately than observers on land.",
      "It offers a way for volunteers to detect species hidden by dense vegetation."
    ],
    answer: 0,
    explanation: "A blank area might indicate few birds or simply little observation. The hypothetical marsh makes the latter possibility concrete and motivates displaying the time spent surveying each area."
  },
  {
    skill: 'Text Structure and Purpose',
    passage: "In the first room of the exhibition, visitors encounter a row of nearly identical bronze door handles. A narrow passage then leads to photographs of the doors on which the handles once hung. One door is small enough for a child, another tall enough for a cart. By the time visitors turn back through the first room, the modest differences in the handles’ proportions have become difficult to overlook.",
    stem: "How is the text organized?",
    choices: [
      "It identifies a flaw in an exhibition and outlines a curator’s proposed remedy.",
      "It traces the manufacture of an object from initial sketches through installation.",
      "It follows a route through a display to explain how new context changes what visitors notice.",
      "It compares two exhibitions and evaluates how precisely each represents a historical period."
    ],
    answer: 2,
    explanation: "The text moves from an initial impression through the photographs and back to the same objects. Seeing the doors makes differences in the handles more apparent on the return trip."
  },
  {
    skill: 'Cross-Text Connections',
    passage: "Text 1\nThe market square has no permanent stalls. A fruit seller can claim a little more space at harvest time, and a potter can give up a corner when stock runs low. The square’s changing layout is a useful response to changing needs.\nText 2\nA visitor looking for the same potter on two successive Saturdays may have to search the entire square. A few numbered posts could help vendors describe their location each morning while leaving them free to move.",
    stem: "How would the author of Text 2 most likely respond to the account in Text 1?",
    choices: [
      "By arguing that seasonal changes in supply have little effect on the space vendors need",
      "By acknowledging the value of flexibility while identifying a difficulty it creates for shoppers",
      "By recommending that each seller be assigned a permanent stall based on typical stock",
      "By questioning whether fruit sellers and potters benefit from sharing the same square"
    ],
    answer: 1,
    explanation: "Text 2 proposes a way to find vendors while preserving their freedom to move. The posts address a shopper’s problem without imposing the fixed layout that would remove the benefit described in Text 1."
  },

  // Form A, module 2, foundation
  {
    skill: 'Central Ideas and Details',
    passage: "To draw a portrait of a street, Nara visits it at several times of day. At dawn she records where delivery carts stop. At noon she sketches the lines outside food stalls. In the evening she notes where people pull chairs onto the sidewalk. Her final drawing brings these activities together on a single sheet.",
    stem: "Which choice best describes Nara’s approach to drawing a street?",
    choices: [
      "She chooses the busiest hour and draws only what she sees then.",
      "She asks residents to draw their favorite neighborhood activities.",
      "She combines observations made at different hours into one picture.",
      "She makes a separate finished portrait for each business on the street."
    ],
    answer: 2,
    explanation: "Nara gathers material in the morning, at noon, and in the evening. The last sentence explains that she combines those observations into a single drawing."
  },
  {
    skill: 'Command of Evidence',
    passage: "A school library tried opening an hour earlier on Wednesdays. The librarian wanted to know whether students used that hour for quiet study. Counts were taken on three Wednesdays.\nStudents studying during the extra hour\nWeek 1 — 12\nWeek 2 — 18\nWeek 3 — 24",
    stem: "Which statement about the extra hour is supported by the data?",
    choices: [
      "Twice as many students studied in the third week as in the first.",
      "Fewer than 15 students studied in the second week.",
      "The largest number of students studied in the first week.",
      "The number of students studying stayed the same for two weeks."
    ],
    answer: 0,
    explanation: "The first count was 12 and the third was 24. Because 24 is twice 12, the first statement matches the data. The count rose by six each week."
  },
  {
    skill: 'Inferences',
    passage: "On Monday, Kai put a little card reading “Just painted” on the blue bench outside the shop. On Tuesday, he sat on the bench to eat lunch. Before going back inside, he slipped the card into a drawer where he kept his brushes.",
    stem: "What can most reasonably be inferred about Kai on Tuesday?",
    choices: [
      "He decided to repaint the bench a different color.",
      "He believed the paint on the bench was dry enough for people to sit on it.",
      "He planned to move the bench to a new location.",
      "He was searching for the brushes he had used on Monday."
    ],
    answer: 1,
    explanation: "Kai both sits on the bench and removes the warning. Together those actions indicate that he considers the bench ready to use again."
  },
  {
    skill: 'Command of Evidence',
    passage: "In a story, a new student enters a large school for the first time. A reader claims that a classmate helps the new student feel included without speaking.",
    stem: "Which quotation from the story would best support the reader’s claim?",
    choices: [
      "“The hall seemed to go on forever, with doors on either side.”",
      "“I asked a teacher which staircase led to the music room.”",
      "“A boy at the front of the room read the day’s announcements aloud.”",
      "“The girl by the window smiled and moved her bag off the spare chair. I sat beside her, my shoulders relaxing at last.”"
    ],
    answer: 3,
    explanation: "The classmate offers a seat with a smile and a gesture. The narrator’s shoulders relax in response, giving evidence of both a wordless invitation and its effect."
  },
  {
    skill: 'Central Ideas and Details',
    passage: "The first version of a walking guide used street names to direct visitors through a historic district. Some intersections in the district had no street signs. For the next edition, the guide’s editors added drawings of distinctive buildings beside the directions for each turn.",
    stem: "According to the text, what problem led the editors to add drawings?",
    choices: [
      "Several historic buildings had recently been demolished.",
      "The first edition listed businesses that had closed.",
      "Visitors could not rely on finding street signs at every turn.",
      "The district had more walking routes than the editors could describe."
    ],
    answer: 2,
    explanation: "The guide originally relied on street names, but some signs were missing. Recognizable buildings give visitors another way to identify where to turn."
  },
  {
    skill: 'Inferences',
    passage: "A community workshop offers a class in repairing bicycles. The instructor used to demonstrate a repair on one bicycle at the front of the room. Now she places a small camera above her hands and projects the image onto a wall. Students in the back row can follow each movement of a tiny screw.",
    stem: "What is the most likely reason the instructor began using the camera?",
    choices: [
      "To make small details of the demonstration visible from a distance",
      "To record how often students attended the class",
      "To give students a way to repair bicycles without tools",
      "To allow the workshop to stop providing demonstrations"
    ],
    answer: 0,
    explanation: "The projection lets students in the back see the screw move. That detail directly links the camera to improved visibility in the room."
  },
  {
    skill: 'Text Structure and Purpose',
    passage: "The harbor clock was silent for a month. Without its chime, I noticed the clink of ropes against masts, the slap of the tide on the steps, and the rattle of a cart crossing the wooden bridge.",
    stem: "What is the main purpose of the list of sounds in the second sentence?",
    choices: [
      "To explain how the harbor clock was damaged",
      "To identify the busiest time of day in the harbor",
      "To describe the steps involved in repairing the clock",
      "To show what the narrator became aware of when the clock fell silent"
    ],
    answer: 3,
    explanation: "The narrator introduces the list with “Without its chime, I noticed.” The sounds illustrate how the clock’s silence changed what drew the narrator’s attention."
  },
  {
    skill: 'Cross-Text Connections',
    passage: "Text 1\nThe community center should plant herbs beside its kitchen. Volunteers could pick fresh leaves just before adding them to soup.\nText 2\nThe space next to the community center’s kitchen would make a fine herb garden. Children could learn to identify plants by comparing the scents of their leaves.",
    stem: "On which point do the authors agree?",
    choices: [
      "Children should prepare soup for the community center.",
      "Growing herbs near the kitchen would be useful.",
      "The garden should be reserved for cooking classes.",
      "Volunteers need lessons in identifying herbs by scent."
    ],
    answer: 1,
    explanation: "Both authors recommend the same planting site and type of garden. They give different reasons for the recommendation, one culinary and one educational."
  },
  {
    skill: 'Text Structure and Purpose',
    passage: "At first, the stage crew stored every costume in a single trunk. Finding a particular hat during a performance could take several minutes. The crew then hung the costumes on hooks labeled by scene. Now a performer can pick up a hat on the way to the stage.",
    stem: "Which choice best describes the structure of the text?",
    choices: [
      "It presents a storage problem, describes a change, and gives an example of the improvement.",
      "It introduces a play, names its cast, and summarizes its final scene.",
      "It compares two performers’ views and explains why they disagree.",
      "It describes how a costume is made and lists the materials needed to make it."
    ],
    answer: 0,
    explanation: "The trunk makes items hard to find. The labeled hooks provide a solution, and the example of getting a hat quickly illustrates the result."
  },

  // Form A, module 2, advanced
  {
    skill: 'Inferences',
    passage: "An acoustic survey estimated the date a migratory bird arrived in a valley by recording the first song of the season at each of twelve sites. In the survey’s final year, the first song at most sites was recorded a week earlier than usual. That year a banding team also caught several birds of the same species in the valley ten days before the first recorded song. The team had never previously set nets so early in the season.",
    stem: "Which conclusion about the final year is best supported by the text?",
    choices: [
      "The banding records establish that the birds arrived ten days earlier than they had in previous years.",
      "Earlier singing probably resulted from the disturbance caused by the banding team’s nets.",
      "The acoustic survey failed to detect a decline in the number of birds entering the valley.",
      "The first songs followed the arrival of at least some birds, but the extent of any change in arrival dates is uncertain."
    ],
    answer: 3,
    explanation: "The catches establish that some birds were present before the first song. There are no comparable early catches from prior years, so a shift in singing dates cannot by itself quantify a shift in arrival dates."
  },
  {
    skill: 'Command of Evidence',
    passage: "A press issued a collection of short stories in two editions. In each, the editor placed the weakest sellers from the author’s earlier pamphlets near the beginning. A scholar proposes that this arrangement reflected a deliberate effort to give those stories a new audience, though a rival interpretation holds that the editor simply followed the order in which the stories were written.",
    stem: "Which finding, if true, would most directly favor the scholar’s interpretation over the rival interpretation?",
    choices: [
      "The author wrote the least popular stories early in a career that spanned several decades.",
      "An editorial memo recommends moving a poorly selling late story ahead of older ones so readers who sample only the opening pages will see it.",
      "A review of the second edition notes that the critic had previously encountered one of the opening stories in a pamphlet.",
      "The press printed more copies of the second edition than of the first after receiving larger advance orders from booksellers."
    ],
    answer: 1,
    explanation: "The memo gives a reason tied to readership and explicitly favors a departure from chronology. Evidence that the stories were written early would be consistent with the rival account as well."
  },
  {
    skill: 'Command of Evidence',
    passage: "An analyst claims that the percentage of all visitors who bought a museum guide fell from spring to summer even though the purchase rate rose within each of the museum’s two visitor categories.\nVisitors and guide buyers, by season\nSpring — members 800 visitors, 400 buyers · guests 200 visitors, 20 buyers\nSummer — members 200 visitors, 110 buyers · guests 800 visitors, 120 buyers",
    stem: "Which choice best uses the data to explain how the pattern the analyst describes was possible?",
    choices: [
      "The overall number of visitors increased faster than the number of guides sold to members, reducing the overall rate.",
      "Members accounted for most of the visitors in both seasons, so a drop in their purchase rate outweighed the increase among guests.",
      "Guests rose from 20% to 80% of visitors and even in summer their 15% purchase rate was well below the members’ 55%.",
      "Guest purchases increased sixfold, so the guest purchase rate overtook the member purchase rate by the end of the summer."
    ],
    answer: 2,
    explanation: "Members rose from 50% to 55% and guests from 10% to 15%. The group with the lower rate became much larger, pulling the combined rate from 420 of 1,000 visitors down to 230 of 1,000."
  },
  {
    skill: 'Central Ideas and Details',
    passage: "A novelist’s working maps are crowded with precise distances between villages that do not appear in her published books. In one draft, she calculates that a messenger changing horses twice could reach the capital by dusk. The published scene devotes a single clause to the message’s arrival. Readers need never know the length of the road, yet their experience of the news as arriving just in time depends on a sequence of events the novelist has carefully tested for plausibility.",
    stem: "Which choice best expresses the central idea of the text?",
    choices: [
      "Unpublished planning can underlie the convincing timing of a briefly narrated event.",
      "A novelist’s maps are most useful to readers when they depict places left out of the narrative.",
      "The apparent urgency of the published scene results from its extensive geographical detail.",
      "The novelist revised her account of the journey because her calculations exposed an implausible delay."
    ],
    answer: 0,
    explanation: "The travel calculations occupy the novelist’s drafts even though the published arrival is brief. The example shows how planning can support a reader’s sense of plausibility without appearing in the finished scene."
  },
  {
    skill: 'Inferences',
    passage: "Fragments of reed baskets from three inland settlements share a complex rim pattern with baskets from a coastal settlement. The reeds in each surviving inland fragment grew near the settlement where the fragment was found. Some researchers have inferred that inland weavers learned the pattern from coastal weavers. Others point out that the coastal fragments survived in unusually dry shelters, whereas older inland layers contain almost no preserved plant material of any kind.",
    stem: "Which claim would the researchers who emphasize preservation most likely accept?",
    choices: [
      "The use of local reeds establishes that inland weavers invented the pattern independently at each site.",
      "The scarcity of older inland fragments shows that inland weavers initially preferred other materials to reeds.",
      "The coastal shelters prevented weavers from exchanging finished baskets with inland communities.",
      "The earliest surviving example of the pattern may give a misleading impression of where it originated."
    ],
    answer: 3,
    explanation: "Dry coastal sites may preserve earlier examples even if people inland used the pattern just as early. The source of the reeds helps identify local materials but cannot determine where the design began."
  },
  {
    skill: 'Command of Evidence',
    passage: "In a study of paired drawings, viewers saw an original image and a slightly altered version. One group had been told which feature would change and the other had received no hint. A researcher hypothesized that a hint would help viewers identify changes in spatial position more than changes in hue.\nPercentage correctly identifying the change\nPosition — with hint 82%, without hint 54%\nHue — with hint 91%, without hint 78%",
    stem: "Which comparison most directly tests the researcher’s hypothesis?",
    choices: [
      "Among viewers who received a hint, accuracy for hue was 9 percentage points higher than accuracy for position.",
      "Among viewers who received no hint, accuracy for hue exceeded accuracy for position by 24 percentage points.",
      "Accuracy with a hint exceeded accuracy without one by 28 percentage points for position and 13 for hue.",
      "Accuracy for position with a hint was 4 percentage points higher than accuracy for hue without a hint."
    ],
    answer: 2,
    explanation: "The hypothesis concerns the improvement associated with a hint for each feature. Subtracting the unhinted rate from the hinted rate gives 82 − 54 = 28 for position and 91 − 78 = 13 for hue."
  },
  {
    skill: 'Text Structure and Purpose',
    passage: "The factory whistle, according to the memoir, governed every hour of the neighborhood’s day. Yet the author devotes an entire chapter to the peculiar local meanings of “soon.” For a baker it meant before the dough rose, for a ferryman before the tide turned, and for the author’s mother before the baby woke. Such measures of duration survived even within earshot of the whistle.",
    stem: "What function does the discussion of “soon” serve in the text as a whole?",
    choices: [
      "It traces the gradual adoption of factory time by workers in occupations outside the factory.",
      "It qualifies the memoir’s opening generalization by identifying other ways people reckoned time.",
      "It resolves a disagreement over how often the factory sounded its whistle during the day.",
      "It explains why the author arranged the chapters of the memoir by occupation rather than date."
    ],
    answer: 1,
    explanation: "The claim that the whistle governed every hour sounds comprehensive. The examples of dough, tides, and sleep show that daily tasks also supplied their own measures of time."
  },
  {
    skill: 'Cross-Text Connections',
    passage: "Text 1\nIn the conservatory’s earliest inventory, the same plant name occurs under four different spellings. Until a uniform system came into use, staff must have struggled to establish which plants they had already acquired.\nText 2\nThe conservatory attached a unique number to each species before the first inventory was compiled. In surviving purchase orders, staff routinely crossed out the names sent by suppliers and wrote the relevant numbers in the margin. Names appear to have mattered less to the staff than they do to historians searching a modern alphabetical index.",
    stem: "How would the author of Text 2 most likely respond to the inference in Text 1?",
    choices: [
      "By suggesting that staff probably used a wider variety of spellings than the inventory records",
      "By agreeing that suppliers’ inconsistent spelling forced the conservatory to introduce numbering after the inventory appeared",
      "By disputing whether the four spellings could have represented plants belonging to a single species",
      "By arguing that variation in names need not have impeded staff who could identify species by number"
    ],
    answer: 3,
    explanation: "Text 2 describes an identification system already in use before the inventory and gives evidence that staff relied on it. This challenges the inference that different spellings must have made identification difficult."
  },
  {
    skill: 'Text Structure and Purpose',
    passage: "The poet begins each of the first seven stanzas with a promise to describe the mountain. Each time, a nearer object intervenes, a gate latch, a fallen pear, a moth beating against a pane. In the eighth stanza the speaker at last reaches the summit. The final lines linger on a fleck of pear skin caught in the cuff of a coat.",
    stem: "Which choice best describes the function of the reference to the pear skin?",
    choices: [
      "It renews the poem’s attention to small, nearby things at the very moment a broad view seems likely.",
      "It reveals which of several paths the speaker took to reach the top of the mountain.",
      "It signals that the speaker has returned to the gate mentioned near the beginning of the poem.",
      "It introduces a change in scale that allows the speaker to describe the entire landscape in detail."
    ],
    answer: 0,
    explanation: "The summit creates an expectation of a panorama. The closing focus on a tiny remnant of an earlier object continues the poem’s repeated deferral of that expansive view."
  },

  // Form B, module 1
  {
    skill: 'Inferences',
    passage: "On his first day as the village photographer, Dev put a straight-backed chair in the center of his studio. One client turned it sideways. Another draped her shawl over it and stood beside it. A third carried it outside so he could sit in the shade of a tree. By the end of the week, Dev had stopped marking the position of the chair on the floor.",
    stem: "What does Dev’s decision at the end of the text most likely suggest?",
    choices: [
      "He has come to expect his clients to shape the arrangement of their portraits.",
      "He believes that most clients would prefer to be photographed outdoors.",
      "He doubts that the chair can support the weight of his clients.",
      "He has decided to specialize in photographing objects instead of people."
    ],
    answer: 0,
    explanation: "Each client uses the chair differently. Giving up the fixed floor mark makes sense if Dev now anticipates that individual preferences will determine the arrangement."
  },
  {
    skill: 'Command of Evidence',
    passage: "An engineer is testing pavement samples for a courtyard. The selected sample must have a surface temperature below 35°C at noon and must absorb at least 5 millimeters of water in ten minutes.\nSample — noon temperature, water absorbed\nP — 33°C, 4 mm\nQ — 35°C, 8 mm\nR — 34°C, 5 mm\nS — 36°C, 6 mm",
    stem: "Which choice accurately identifies the sample that meets both requirements and explains why?",
    choices: [
      "P, because it is the coolest sample and absorbs more than 3 mm of water",
      "Q, because it absorbs the most water and its temperature does not exceed 35°C",
      "R, because it is cooler than 35°C and absorbs exactly the minimum amount of water",
      "S, because it is warmer than the other samples and absorbs more than 5 mm of water"
    ],
    answer: 2,
    explanation: "R is below 35°C and reaches the required 5 mm. Q is exactly 35°C, which fails the strict temperature limit. P absorbs too little water and S is too warm."
  },
  {
    skill: 'Central Ideas and Details',
    passage: "In the village dye workshop, an experienced dyer judges a cloth’s readiness by lifting a corner into the air and watching the color deepen. To teach this skill, she once displayed a line of finished samples from pale to dark. Her students could sort the samples easily, yet they kept leaving cloth in the vat too long. Now she asks them to watch a single wet strip change minute by minute.",
    stem: "Which choice best states the main idea of the text?",
    choices: [
      "The students asked to work with a greater range of dyes than the workshop could supply.",
      "The dyer revised her teaching to help students recognize a process as it happens.",
      "The students developed a faster dyeing technique after studying a series of finished samples.",
      "The dyer learned that the final shade of a cloth depends entirely on the length of time it spends in a vat."
    ],
    answer: 1,
    explanation: "Sorting finished colors did not teach students when to remove cloth. The new exercise lets them observe color developing over time, the skill they need to make that decision."
  },
  {
    skill: 'Command of Evidence',
    passage: "A biologist suspects that a lizard’s preference for flat rocks over rounded ones is related to the warmth of the surface. In a trial, the biologist places one flat and one rounded rock in each enclosure and can control each rock’s temperature independently.",
    stem: "Which result, if true, would most strongly support the biologist’s hypothesis?",
    choices: [
      "The lizards spend most of the trial under foliage when both rocks are cool.",
      "The flat rocks weigh slightly more than the rounded rocks in most enclosures.",
      "The lizards choose the flat rock equally often at every temperature tested.",
      "The lizards favor the flat rock when it is warmer and switch to the rounded rock when it is warmer."
    ],
    answer: 3,
    explanation: "Reversing which rock is warmer lets the biologist separate the effects of shape and heat. A preference that follows warmth across both shapes directly supports the proposed explanation."
  },
  {
    skill: 'Inferences',
    passage: "A box of unsent postcards in an illustrator’s studio contains the same view of a bridge in every season. Each card bears a small square of paint beside the date. On cards showing snow, the squares range from pale blue to dusty pink. The illustrator’s sketchbook contains a list headed “Colors I have seen in white things,” followed by dates matching those winter postcards.",
    stem: "What can most reasonably be inferred about the winter postcards?",
    choices: [
      "They likely helped the illustrator document subtle variations in the appearance of snow.",
      "They were probably rejected by a publisher for departing from an approved color scheme.",
      "They likely recorded the dates when the bridge was closed to travelers.",
      "They were probably intended as instructions for painting the bridge before spring."
    ],
    answer: 0,
    explanation: "The dated paint squares and the matching sketchbook entries connect different hues to something usually described as white. Snow in the pictured scene fits that purpose."
  },
  {
    skill: 'Command of Evidence',
    passage: "A critic argues that in a short story the narrator’s pride in knowing the railway timetable masks a growing reluctance to leave home.",
    stem: "Which quotation from the story best supports the critic’s interpretation?",
    choices: [
      "“I had memorized the names of the stations in order, though I had visited only three.”",
      "“I recited every departure to my admiring cousins. For each one I could supply a splendid reason to stay another day.”",
      "“The stationmaster gave me an old timetable to fold into a fan on the hot platform.”",
      "“Once aboard, I held my watch to the window and compared it with the clock above the ticket office.”"
    ],
    answer: 1,
    explanation: "Performing for admiring cousins conveys pride, while producing an excuse for every departure suggests a wish to stay. Simply remembering the stations shows knowledge without the second element."
  },
  {
    skill: 'Text Structure and Purpose',
    passage: "To a visitor, the dismantled organ looked like a jumble of pipes and boxes. To its restorer, it was a record of several generations of care. One pipe bore a patch cut from a tea tin, another a strip of hammered copper. On a third, a repairer had scratched the date into a seam.",
    stem: "What is the primary function of the details about the three pipes?",
    choices: [
      "To show that the visitor knew more about metalworking than the restorer expected",
      "To explain why the instrument was too fragile to be played",
      "To identify the date on which the organ was first assembled",
      "To illustrate the evidence of past work that the restorer sees in the instrument"
    ],
    answer: 3,
    explanation: "Each pipe bears a trace of someone’s repair. Together these details explain why the restorer sees a history of care where the visitor sees disorder."
  },
  {
    skill: 'Text Structure and Purpose',
    passage: "Can a road become shorter without losing a meter of pavement? Walkers in a neighborhood trial estimated that the trip from the station to the library took less time after benches and shade trees were added. Timed walks along the same route, however, showed little change in travel time. The improvement appears to have altered the experience of distance.",
    stem: "How does the opening question contribute to the text?",
    choices: [
      "It asks readers to calculate the length of a route from the results of a timed trial.",
      "It presents a practical problem that researchers solve by redirecting pedestrians.",
      "It introduces a seeming puzzle that the distinction between measured and perceived travel helps explain.",
      "It expresses doubt that researchers could accurately measure how long a walk takes."
    ],
    answer: 2,
    explanation: "A road of fixed length can feel shorter. The difference between the walkers’ estimates and their recorded times supplies that explanation for the opening puzzle."
  },
  {
    skill: 'Cross-Text Connections',
    passage: "Text 1\nA modern edition of a play should explain unfamiliar terms in notes at the bottom of the page. Readers encountering an unusual nautical command should be able to find its meaning without turning to a glossary.\nText 2\nNotes beneath a line can crowd out the next exchange between characters. A short glossary at the back of the volume would give readers the information they need while keeping each scene visually intact.",
    stem: "What is the principal difference between the authors’ positions?",
    choices: [
      "Only the author of Text 1 thinks unfamiliar terms warrant explanation.",
      "Only the author of Text 2 favors retaining the original wording of the dialogue.",
      "The author of Text 1 emphasizes immediate access to definitions, while the author of Text 2 emphasizes an uninterrupted layout.",
      "The author of Text 1 would group terms by subject, while the author of Text 2 would arrange them by scene."
    ],
    answer: 2,
    explanation: "Both authors want definitions available. They differ on placement because one values convenient lookup and the other wants the dialogue to remain together on the page."
  },

  // Form B, module 2, foundation
  {
    skill: 'Central Ideas and Details',
    passage: "A city orchestra gives short concerts in train stations. The musicians choose pieces that last less than five minutes, and they repeat the program throughout the afternoon. Travelers with only a few minutes before departure can hear an entire piece.",
    stem: "What feature of the concerts helps travelers who have little time?",
    choices: [
      "The musicians play only in the morning.",
      "The stations delay trains during performances.",
      "The orchestra gives every traveler a recording.",
      "The orchestra plays brief pieces several times."
    ],
    answer: 3,
    explanation: "Short pieces fit brief waits, and repeating the program gives people arriving at different times a chance to hear them."
  },
  {
    skill: 'Inferences',
    passage: "After the first rain of the season, a park ranger photographed a line of tracks in the mud beside a pond. She placed a ruler next to the clearest print before taking a second photograph. Back at the office, she opened a guide that listed the length of each animal’s footprint.",
    stem: "Why did the ranger most likely place a ruler beside the print?",
    choices: [
      "To indicate the direction in which the animal traveled",
      "To help compare the print’s size with measurements in the guide",
      "To record the amount of rainfall at the pond",
      "To keep the mud from drying before she returned"
    ],
    answer: 1,
    explanation: "A ruler in the photograph provides a scale. Since the guide gives footprint lengths, the ranger can compare the photographed print with those measurements."
  },
  {
    skill: 'Command of Evidence',
    passage: "A librarian reports that more graphic novels than poetry books were borrowed in each of the first two months of a reading program.\nBooks borrowed\nMay — graphic novels 48, poetry 32\nJune — graphic novels 51, poetry 45",
    stem: "Which choice best supports the librarian’s report?",
    choices: [
      "Graphic novels led poetry by 16 loans in May and 6 in June.",
      "Poetry loans increased by 13 from May to June.",
      "Graphic novel loans rose from 48 in May to 51 in June.",
      "The two categories together accounted for 96 loans in June."
    ],
    answer: 0,
    explanation: "The claim compares the two categories within each month. Subtracting 32 from 48 gives a lead of 16 in May, and subtracting 45 from 51 gives a lead of 6 in June."
  },
  {
    skill: 'Central Ideas and Details',
    passage: "A sculptor collects worn wooden spoons and turns them into small figures. A cracked handle becomes a bent elbow. A hollow worn into a spoon’s bowl becomes a cheek. Before cutting the wood, the sculptor studies each mark for clues to the figure it might suggest.",
    stem: "Which choice best states the main idea of the text?",
    choices: [
      "The sculptor restores old kitchen tools so they can be used again.",
      "The sculptor favors new wood because it is easier to cut.",
      "Signs of wear on the spoons guide the sculptor’s designs.",
      "Each of the sculptor’s figures requires several different spoons."
    ],
    answer: 2,
    explanation: "The crack and the hollow inspire specific parts of the figures. The sculptor studies existing marks to decide what to carve."
  },
  {
    skill: 'Command of Evidence',
    passage: "A student is writing about a story in which two neighbors gradually become friends. The student claims that the neighbors develop a habit of helping each other.",
    stem: "Which quotation from the story best supports the student’s claim?",
    choices: [
      "“For many years the same low fence had divided their yards.”",
      "“Both houses had a red door and a narrow window beside it.”",
      "“Each Friday Jo carried Mina’s groceries upstairs, and each Sunday Mina checked the brakes on Jo’s bicycle.”",
      "“Jo stood in the doorway while Mina described a trip she hoped to take in July.”"
    ],
    answer: 2,
    explanation: "The weekly errands show repeated acts of assistance in both directions. A conversation or a similarity between the houses would not establish a pattern of mutual help."
  },
  {
    skill: 'Inferences',
    passage: "A climbing plant on a balcony sent out several thin shoots. The shoots that reached a wire frame curled around it and continued upward. Those that did not reach the frame trailed over the edges of the pot. The gardener placed a second frame near the trailing shoots.",
    stem: "What did the gardener most likely expect the second frame to do?",
    choices: [
      "Protect the pot from heavy rain",
      "Block sunlight from reaching the leaves",
      "Keep the first frame from moving",
      "Give more shoots a support they could climb"
    ],
    answer: 3,
    explanation: "Shoots that reached the first frame used it to grow upward. Placing another frame near the trailing shoots gives them the same opportunity."
  },
  {
    skill: 'Text Structure and Purpose',
    passage: "On the first day of pottery class, my bowl leaned sharply to the left. On the fourth day, it stood upright but had a rim like a mountain range. On the last day, I carried home a round, steady bowl and filled it with peaches.",
    stem: "How is the text organized?",
    choices: [
      "It ranks three kinds of clay according to their cost.",
      "It follows a sequence of attempts that shows the narrator’s progress.",
      "It compares the work of several students in the same class.",
      "It lists the materials needed to make a bowl at home."
    ],
    answer: 1,
    explanation: "The time markers move from the first day to the last. Each description records an improvement until the narrator has a usable bowl."
  },
  {
    skill: 'Text Structure and Purpose',
    passage: "Small spaces in a city can support gardens. In one neighborhood, residents grow beans in boxes along a narrow alley. A nearby café grows mint in pots on a windowsill. Even the top of a bus shelter holds a shallow bed of flowers.",
    stem: "What purpose do the examples of beans, mint, and flowers serve?",
    choices: [
      "They illustrate the opening claim about places where city gardens can grow.",
      "They identify the three plants that require the least water.",
      "They explain why residents stopped using a neighborhood park.",
      "They describe the stages in a single garden’s development."
    ],
    answer: 0,
    explanation: "The alley, windowsill, and shelter roof are all small urban spaces. Each example gives concrete support for the first sentence."
  },
  {
    skill: 'Cross-Text Connections',
    passage: "Text 1\nThe best way to learn a new song is to listen to the whole recording several times. Hearing the ending helps me remember how the opening melody fits into the song.\nText 2\nWhen learning a song, I first practice one short phrase until I can sing it confidently. Only then do I add a second phrase and gradually put the song together.",
    stem: "How do the authors’ approaches to learning a song differ?",
    choices: [
      "The first author prefers to read music, while the second prefers to write it down.",
      "The first author begins with the whole song, while the second begins with one small part.",
      "The first author avoids repetition, while the second repeats the song from beginning to end.",
      "The first author learns only the ending, while the second learns only the opening."
    ],
    answer: 1,
    explanation: "Text 1 recommends listening to the complete song at the start. Text 2 builds up from individual phrases. Both approaches involve repetition."
  },

  // Form B, module 2, advanced
  {
    skill: 'Central Ideas and Details',
    passage: "The port authority’s annual reports devote pages to the schedules of large merchant vessels and barely mention the small rowing boats that moved between them. It would be easy to conclude that the rowers played a minor role in the port’s business. Yet a ledger kept by a single shipping firm records hundreds of payments to rowers for delivering contracts, transferring pilots, and bringing replacement parts aboard. The authority charged fees according to the tonnage of vessels entering the harbor, and its reports were designed to account for those fees.",
    stem: "Which choice best states the main idea of the text?",
    choices: [
      "A shipping firm’s surviving ledger supplies enough information to calculate the port’s total annual income.",
      "The authority’s decision to charge by tonnage encouraged merchants to transfer cargo to smaller vessels.",
      "The purpose of an official record can obscure work that was important to the activities it documents.",
      "Merchant vessels relied on rowing boats primarily because smaller boats paid lower harbor fees."
    ],
    answer: 2,
    explanation: "The reports track fees based on vessel size, so they say little about rowers. The ledger reveals services those reports overlook. It documents one firm’s spending rather than the entire port’s income."
  },
  {
    skill: 'Command of Evidence',
    passage: "A researcher argues that readers remember an unfamiliar map more accurately when they first predict a route through it. A colleague suggests that readers who predict a route may simply spend more time looking at the map. The researcher devises a second experiment to distinguish between these explanations.",
    stem: "Which result from the second experiment would most directly support the researcher’s explanation over the colleague’s?",
    choices: [
      "After equal viewing times, randomly assigned route predictors placed more landmarks correctly on a blank map than viewers instructed only to study it.",
      "Readers who chose to predict routes spent more time studying the map and later recalled more landmarks than other readers.",
      "Among readers who predicted a route, those who viewed the map longest recalled the greatest number of landmarks.",
      "When allowed unlimited time, readers who studied the map twice recalled more landmarks than readers who studied it once."
    ],
    answer: 0,
    explanation: "Equal viewing times hold the colleague’s proposed cause constant. Random assignment also reduces differences between the groups that might arise if participants chose their own strategy."
  },
  {
    skill: 'Inferences',
    passage: "The earliest surviving edition of a ballad includes a verse describing a stone lighthouse. The lighthouse was completed in 1840, and the edition appeared in 1846. A collector’s notebook dated 1832 gives the ballad’s opening line and tune but leaves the rest of the page blank. The same line and tune appear in the printed edition. A critic argues that the notebook establishes an 1832 date for every verse in print.",
    stem: "Which conclusion about the critic’s argument is most reasonable?",
    choices: [
      "The argument is decisive because an opening line and tune uniquely determine the remaining words of a ballad.",
      "The argument fails because the completion date of the lighthouse proves that no version of the ballad existed in 1832.",
      "The argument is decisive because the printed edition appeared only six years after construction of the lighthouse ended.",
      "The evidence supports an early connection between the line and tune but leaves open when the lighthouse verse joined them."
    ],
    answer: 3,
    explanation: "The notebook records only a line and tune. The printed text could include later additions. The lighthouse date invites that possibility but cannot date every version of the song."
  },
  {
    skill: 'Command of Evidence',
    passage: "An ecologist monitored seedling survival in fenced and open plots at a dry site and a wet site. She predicted that fencing would be associated with a greater increase in the proportion surviving at the dry site, even if the increase in the number surviving was smaller there. Paired plots at each site started with equal numbers of seedlings.\nDry site — 40 per plot, 12 survived in the open and 24 within the fence\nWet site — 200 per plot, 120 survived in the open and 150 within the fence",
    stem: "Which choice best evaluates the prediction using the data?",
    choices: [
      "Only the prediction about counts is supported, since 60% survived within the dry fence and 75% within the wet fence.",
      "Both parts are supported. The dry site gained 12 survivors and 30 percentage points, the wet site 30 survivors and 15 percentage points.",
      "Only the prediction about proportions is supported, since twice as many seedlings survived within the dry fence as in the open dry plot.",
      "Neither part is supported. The wet site had more survivors in each treatment and started with five times as many seedlings per plot."
    ],
    answer: 1,
    explanation: "At the dry site the difference is 24 − 12 = 12 out of 40, or 30 percentage points. At the wet site it is 150 − 120 = 30 out of 200, or 15 points. Fenced survival rates alone do not measure the increase."
  },
  {
    skill: 'Inferences',
    passage: "A composer marked certain passages of a quartet “as if from another room.” In the first recording, all four players sat together, and the engineer softened the marked passages electronically. In a later recording, one player actually moved behind a door. Listeners who heard both recordings could reliably identify the one made with the door, even after the engineer adjusted the recordings so that the marked passages had the same measured loudness.",
    stem: "Which inference about the listeners’ judgments is best supported?",
    choices: [
      "Some audible cue beyond the measured loudness of the passages likely informed their judgments.",
      "The listeners must have been familiar with the composer’s written instructions before hearing the recordings.",
      "The listeners generally preferred the recording in which the performer moved behind a door.",
      "Adjusting loudness removed the most reliable cue listeners had used to distinguish the two recordings."
    ],
    answer: 0,
    explanation: "The listeners distinguished the recordings even with measured loudness matched. This points to some other audible difference. The experiment measures identification and gives no evidence about preference or which cue was strongest."
  },
  {
    skill: 'Command of Evidence',
    passage: "A literary scholar argues that a novel’s narrator gives the impression of extraordinary precision while quietly acknowledging that much of her account is conjectural.",
    stem: "Which quotation from the novel would best illustrate both aspects of the scholar’s claim?",
    choices: [
      "“I have forgotten whether they came by river or by road, and I doubt anyone now living could tell me.”",
      "“At seven minutes past four he laid three coins beside the blue cup. I give him that hour, those coins, and that cup because the bare entry in the ledger gives him so little else.”",
      "“The receipt shows the date, the exact weight of the parcel, and the charge for carrying it across the bay.”",
      "“Even my brother, who distrusted records of every kind, conceded that the dates in the diary agreed with his own recollections.”"
    ],
    answer: 1,
    explanation: "The exact minute, number of coins, and color of the cup create precision. The narrator then admits supplying those details to fill gaps in a sparse record. The receipt offers detail but no comparable admission."
  },
  {
    skill: 'Cross-Text Connections',
    passage: "Text 1\nWhen a restored stream began winding through the park again, the length of its channel increased by a third. This extra length is the most plausible explanation for the rise in the number of fish counted within the park. A longer stream simply offers more room.\nText 2\nAfter the restoration, fish counts rose sharply in stretches where fallen branches were left in the water. In the newly lengthened stretches from which branches were removed, counts changed little. Branches create sheltered pockets where young fish can rest.",
    stem: "How would the author of Text 2 most likely evaluate the explanation in Text 1?",
    choices: [
      "It overstates the restoration’s effect because the number of fish declined in the park as a whole.",
      "It is convincing because the longest stretches necessarily accumulated the most fallen branches.",
      "It overlooks evidence that the distribution of shelter may help explain where counts increased.",
      "It is incomplete because it fails to consider the possibility that fish caused the stream to change course."
    ],
    answer: 2,
    explanation: "Text 2 contrasts increases in sheltered stretches with relatively stable counts in lengthened stretches lacking branches. That pattern suggests habitat features deserve consideration alongside the added length."
  },
  {
    skill: 'Text Structure and Purpose',
    passage: "A review of a new dictionary praises its editors for rescuing a fishing term that, the reviewer says, vanished a century ago. Vanished from what? The word appears in no general dictionary published during that century, to be sure. Yet three generations of boatbuilders in the same harbor have used it in their invoices, and a child there can still point to the piece of equipment it names.",
    stem: "What is the main function of the question “Vanished from what?” in the text?",
    choices: [
      "It solicits the name of the earliest dictionary to include the fishing term.",
      "It introduces a discussion of changes in the design of a piece of harbor equipment.",
      "It invites speculation about why the editors chose a fishing term for special attention.",
      "It sets up a distinction between absence from reference books and absence from everyday use."
    ],
    answer: 3,
    explanation: "The author concedes the gap in general dictionaries, then supplies evidence of continuous local use. The question prompts readers to consider which record the reviewer treated as evidence of disappearance."
  },
  {
    skill: 'Text Structure and Purpose',
    passage: "In the opening pages of a memoir, the author lists the tools on her father’s workbench in order of size. Halfway through the book she lists them again, this time in the order in which he taught her to use them. The final inventory, written as she empties the workshop, begins with the tools she finds easiest to give away and ends with a stub of pencil.",
    stem: "Which choice best describes how the successive inventories function in the account of the memoir?",
    choices: [
      "They use changing principles of arrangement to reveal the increasing personal significance of familiar objects.",
      "They show that the author’s memory of the tools becomes less reliable as she gains technical experience.",
      "They contrast the father’s preference for a tidy workspace with the author’s growing resistance to order.",
      "They demonstrate that the market value of the tools gradually eclipses their practical usefulness to the author."
    ],
    answer: 0,
    explanation: "The ordering moves from physical size to shared experience and finally to emotional difficulty in letting go. The last object, a pencil stub, makes particularly clear how little the final ranking depends on monetary value."
  }
];
