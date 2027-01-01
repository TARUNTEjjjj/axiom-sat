// Original writing questions. The offsets within each form are stable so that
// a saved attempt and its review always refer to the same items.
const conventions = 'Which choice completes the text so that it conforms to the conventions of Standard English?';
const transition = 'Which choice completes the text with the most logical transition?';

function item(skill, passage, choices, answer, explanation) {
  return { skill, passage, stem: skill === 'Transitions' ? transition : conventions, choices, answer, explanation };
}

const boundary = (...args) => item('Boundaries', ...args);
const structure = (...args) => item('Form, Structure, and Sense', ...args);
const connect = (...args) => item('Transitions', ...args);

export const writing = [
  // Form A · Module 1
  boundary(
    'Although the surface of a clay tile may feel dry within a few ____ moisture deep inside the tile can take several days to evaporate. A potter who fires the tile too soon risks cracking it.',
    ['hours', 'hours,', 'hours.', 'hours, and'],
    1,
    'The opening clause begins with “Although” and cannot stand alone. A comma separates that introductory clause from the main clause about moisture.'
  ),
  structure(
    'A series of recordings made in the kitchens of twelve coastal households ____ the basis of composer Ana Ruiz’s new work. Listeners can hear the hiss of steam give way to the rattle of cutlery.',
    ['form', 'have formed', 'are forming', 'forms'],
    3,
    'The subject is the singular “series.” The plural nouns in the phrases that follow it do not control the verb, so “forms” agrees.'
  ),
  structure(
    'To estimate how far a seed could travel on a windy day, ____ The resulting data allowed the team to compare seeds of different shapes and masses.',
    [
      'the researchers released seeds one at a time in a wind tunnel.',
      'a wind tunnel was the site of the researchers’ seed releases.',
      'the seeds were released one at a time in a wind tunnel.',
      'a series of seed releases took place in a wind tunnel.'
    ],
    0,
    'The introductory phrase describes the purpose of the people making the estimate. “The researchers” must therefore be the subject that follows it.'
  ),
  boundary(
    'One instrument in the ensemble, a drum with a wooden body and a head made from recycled ____ produces a remarkably low note. Its sound can be felt through the floorboards.',
    ['canvas', 'canvas and', 'canvas,', 'canvas.'],
    2,
    'The description beginning with “a drum” is extra information about the instrument. A second comma closes the description before the main verb “produces.”'
  ),
  structure(
    'In 2012, the lakeside town converted an abandoned railway bridge into a footpath. Since then, volunteers ____ a count of the people using the path on the first Sunday of every month, a practice that continues today.',
    ['kept', 'have kept', 'had kept', 'will keep'],
    1,
    '“Since then” connects a starting point in the past to the present. The present perfect “have kept” expresses that continuing activity.'
  ),
  boundary(
    'In her illustrations, Mei Lin gives shadows an unusual ____ prints them in bright yellow ink on dark blue paper.',
    ['treatment, she', 'treatment she', 'treatment. Which she', 'treatment. She'],
    3,
    'The first clause states the artist’s approach, and the next explains it. A period can separate two complete sentences.'
  ),
  structure(
    'Each of three nesting pairs of herons raised two chicks. From a nearby shelter, the observers recorded the lengths of all six ____ at weekly intervals.',
    ['chick’s bills', 'chicks bills', 'chicks’ bills', 'chick’s bill'],
    2,
    'The bills belong to six chicks. The regular plural “chicks” takes an apostrophe after the final s to indicate possession.'
  ),
  connect(
    'The artists who organized the print fair expected that most visitors would want to purchase finished works. ____ the busiest tables were those where visitors could carve their own blocks and make prints to take home.',
    ['Instead,', 'For instance,', 'Likewise,', 'Consequently,'],
    0,
    'The visitors’ interest in making prints ran counter to the organizers’ prediction. “Instead” signals that unexpected alternative.'
  ),
  connect(
    'A single change in the way a photograph is displayed can alter a viewer’s sense of its subject’s size. ____ when a photograph of a tiny beetle is projected onto a wall, details of its shell may resemble features of a landscape.',
    ['Nevertheless,', 'In the meantime,', 'In other words,', 'For example,'],
    3,
    'The enlarged beetle is one specific case of a change in display affecting perceived size. “For example” introduces that illustration.'
  ),

  // Form A · Module 2, less demanding route
  structure(
    'Every winter, the staff members at a small mountain observatory ____ the amount of snow on the roof before opening the dome. They remove any snow that could block the sliding panels.',
    ['checks', 'is checking', 'check', 'has checked'],
    2,
    'The plural subject “staff members” takes the plural verb “check.” The singular noun “observatory” belongs to a prepositional phrase.'
  ),
  boundary(
    'To teach young visitors how a loom works, museum guides use two kinds of ____ thick red yarn for the vertical strands and thin blue yarn for the horizontal ones.',
    ['yarn:', 'yarn, and', 'yarn.', 'yarn that'],
    0,
    'The opening statement is complete. A colon can introduce the list that identifies the two kinds of yarn.'
  ),
  structure(
    'In 1984, a group of neighbors ____ a vacant lot into a garden. A photograph taken the following spring shows the gardeners standing beside their first crop of peas.',
    ['will turn', 'turned', 'has turned', 'turns'],
    1,
    'The phrase “In 1984” places the completed action at a definite time in the past, so the simple past “turned” fits.'
  ),
  boundary(
    'The library’s new recording booth is small enough to fit in a corner of the reading ____ but it can accommodate a narrator, a microphone, and a music stand.',
    ['room', 'room.', 'room, which', 'room,'],
    3,
    'Both sides of “but” have a subject and a verb and can stand alone. A comma before the conjunction marks the boundary between them.'
  ),
  structure(
    'The museum recently acquired a single wooden mask from a local theater company. A conservator is now repairing the ____ broken strap so that the mask can be displayed as it was worn.',
    ['masks', 'masks’', 'mask’s', 'mask'],
    2,
    'The strap belongs to one mask. Add an apostrophe and s to the singular noun “mask” to form the possessive.'
  ),
  structure(
    'Hoping to see the first rays of sunlight reach the canyon floor, ____ By noon they had taken more than a hundred pictures.',
    [
      'the photographers set up their cameras before dawn.',
      'the cameras were set up before dawn by the photographers.',
      'the canyon was photographed early in the morning.',
      'a row of cameras was ready before dawn.'
    ],
    0,
    'The people who hoped to see the sunlight were the photographers. Placing “the photographers” immediately after the introductory phrase makes that connection clear.'
  ),
  boundary(
    'The theater sells tickets to its evening performances at the box ____ to afternoon rehearsals are available only online.',
    ['office, tickets', 'office tickets', 'office. Whereas tickets', 'office. Tickets'],
    3,
    'Each statement about tickets is a complete sentence. A period separates them and the next sentence starts with a capital letter.'
  ),
  connect(
    'The river flooded the only road leading to the field station. ____ the research team had to bring its supplies in by boat.',
    ['By contrast,', 'As a result,', 'For example,', 'Similarly,'],
    1,
    'The flooded road caused the team to use a boat. “As a result” connects that cause to its effect.'
  ),
  connect(
    'The first gallery in the exhibition is filled with tiny pencil sketches that reward close inspection. The second gallery, ____ contains enormous murals best viewed from across the room.',
    ['for this reason,', 'for example,', 'by contrast,', 'in other words,'],
    2,
    'The two galleries feature works at opposite scales. “By contrast” emphasizes the difference between them.'
  ),
  // Form A · Module 2, more demanding route
  structure(
    'Among the objects recovered from the workshop, alongside dozens of ceramic molds and fragments of glass, ____ a small stone tablet bearing what appears to be a list of customers. The tablet is the only written record found at the site.',
    ['is', 'have been', 'are', 'were'],
    0,
    'The subject follows the verb in this inverted sentence. The singular “a small stone tablet” requires “is,” regardless of the plural nouns in the introductory phrases.'
  ),
  boundary(
    'A field crew photographed every ledge on the eastern face of the cliff. Several nests had been visible from the ____ however, could be seen only from a boat anchored offshore.',
    ['trail, others,', 'trail. Others', 'trail. Others,', 'trail, others'],
    2,
    'A period separates the two independent clauses. In the second sentence, “however” interrupts the subject and verb, so it needs commas on both sides.'
  ),
  structure(
    'In a survey of urban trees, the average diameter of the trunks in blocks with mature gardens was nearly twice ____ in blocks developed within the last decade.',
    ['as wide as trees', 'that of the trunks', 'those of the trunks', 'the trunks'],
    1,
    'The comparison is between two average diameters. Singular “that” stands for “the average diameter” and makes the two sides of the comparison parallel.'
  ),
  boundary(
    'Public readings of the poet’s early drafts — a practice she adopted after a collaborator pointed out how much the rhythm of a line can change when spoken ____ became a regular feature of her writing process.',
    ['aloud —', 'aloud,', 'aloud)', 'aloud'],
    0,
    'A dash after “drafts” opens an aside. A matching dash must close it before “became,” the verb of the main clause.'
  ),
  structure(
    'The outlines of ancient channels, many of them invisible to observers on the ground, ____ as dark bands in the aerial photographs taken last summer. A survey conducted that autumn confirmed the channels’ locations.',
    ['appearing', 'having appeared', 'appeared', 'to appear'],
    2,
    'The phrase between the commas adds detail about the channels. The main subject “outlines” still needs a finite verb. Only “appeared” can perform that role here.'
  ),
  boundary(
    'The survey drew on the expertise of three specialists. They were Leila Cho, a cartographer based in ____ Daniel West, an archivist at the town library and the author of a history of the port; and Nia Jones, a marine engineer.',
    ['Halifax', 'Halifax.', 'Halifax and', 'Halifax;'],
    3,
    'The list entries contain internal commas. A semicolon after “Halifax” separates the first entry from the second, matching the separator before the third entry.'
  ),
  structure(
    'By the time the editors received permission in June to examine the novelist’s notebooks, they ____ the first volume of her letters to the printer. As a result, references to the notebooks first appeared in the second volume.',
    ['are already sending', 'will already have sent', 'have already sent', 'had already sent'],
    3,
    'The editors sent the first volume before they received permission, another event in the past. The past perfect “had already sent” makes the order clear.'
  ),
  connect(
    'Critics sometimes describe the poet’s free verse as entirely spontaneous. Her notebooks, ____ contain up to thirty carefully numbered revisions of a single line, evidence of prolonged deliberation over even the briefest passages.',
    ['accordingly,', 'however,', 'for instance,', 'similarly,'],
    1,
    'The evidence of careful revision challenges the description of the verse as spontaneous. “However” signals that conflict.'
  ),
  connect(
    'A team mapping the spread of an invasive plant initially labeled every unmarked plot on an old map as free of the species. A note in the mapmaker’s diary revealed that unmarked plots were simply those the mapmaker had never visited. ____ the team reclassified these plots as having an unknown status.',
    ['Even so,', 'For instance,', 'Accordingly,', 'Likewise,'],
    2,
    'The diary established that missing marks could not demonstrate the plant’s absence. “Accordingly” shows that the team revised its classification in response to this evidence.'
  ),

  // Form B · Module 1
  structure(
    'During a performance, the conductor uses a series of hand signals to set the tempo, indicate changes in volume, and ____ musicians when to begin playing.',
    ['signaling to', 'to have signaled to', 'signals to', 'signal to'],
    3,
    '“Set,” “indicate,” and “signal” are parallel verbs that share the initial “to.” Each must be in the base form.'
  ),
  boundary(
    'The light in the artist’s north-facing studio changes very little throughout the ____ this consistency makes it easier to match paint colors across several hours of work.',
    ['day,', 'day;', 'day, in fact,', 'day'],
    1,
    'Each side of the blank expresses a complete thought. A semicolon joins the two independent clauses without requiring a coordinating conjunction.'
  ),
  structure(
    'The two dancers perform different sequences of steps during the first half of the duet. Only at the end do ____ movements mirror each other precisely.',
    ['their', 'theirs', 'there', 'they’re'],
    0,
    'The plural possessive “their” indicates that the movements belong to the two dancers. “There” indicates a place, and “they’re” means “they are.”'
  ),
  boundary(
    'When a reader opens the final fold of the artist’s handmade ____ a paper model of the entire city rises from the page. Small tabs allow individual buildings to rotate.',
    ['book and', 'book.', 'book,', 'book;'],
    2,
    'The introductory clause beginning with “When” is dependent. A comma marks its end and the beginning of the main clause about the model.'
  ),
  structure(
    'Only one of the surviving accounts of the expedition ____ the name of the guide who led the party through the mountain pass. Historians later verified her name in a payroll ledger.',
    ['mention', 'have mentioned', 'are mentioning', 'mentions'],
    3,
    'The singular “one” is the subject, and “of the surviving accounts” identifies the group it comes from. The verb “mentions” agrees with “one.”'
  ),
  boundary(
    'The wax cylinder, one of the earliest devices for storing recorded ____ could hold only a few minutes of music. Performers sometimes shortened their arrangements to fit.',
    ['sound,', 'sound', 'sound and', 'sound;'],
    0,
    'The phrase beginning “one of the earliest devices” adds information about the cylinder. A comma after “sound” closes that phrase so the main clause can continue.'
  ),
  structure(
    'Working from photographs taken before the flood, ____ Once the reconstruction was complete, the newly painted panels were hung in the entrance hall.',
    [
      'the damaged panels were reconstructed by a team of muralists.',
      'a team of muralists reconstructed the damaged panels.',
      'the reconstruction of the damaged panels took several months.',
      'each damaged panel underwent reconstruction.'
    ],
    1,
    'The people working from the photographs are the muralists. Making them the subject that follows the opening phrase avoids a dangling modifier.'
  ),
  connect(
    'Some desert plants limit water loss by opening pores in their leaves mainly at night, when the air is cooler. ____ certain plants that live high in the branches of tropical trees open their pores at night to conserve scarce moisture.',
    ['In contrast,', 'For that reason,', 'Similarly,', 'Even so,'],
    2,
    'Plants in two different environments use the same water-saving strategy. “Similarly” signals this parallel.'
  ),
  connect(
    'The restoration crew had just one hour to scan the corridor before it reopened to the public. ____ the crew photographed the painted ceiling, the part of the corridor most likely to be obscured when scaffolding went up later that day. The crew then scanned the walls and floor.',
    ['First,', 'In other words,', 'Nevertheless,', 'Likewise,'],
    0,
    'The final sentence tells what the crew did next. “First” introduces the opening step of that sequence.'
  ),
  // Form B · Module 2, less demanding route
  boundary(
    'After the last train left the ____ the night crew began inspecting the tracks. The crew had less than five hours before the first morning train was due.',
    ['station.', 'station;', 'station and', 'station,'],
    3,
    'The opening clause begins with “After” and depends on the main clause for its meaning. A comma separates the two.'
  ),
  structure(
    'A row of small lights along the edge of the stage ____ actors find their marks during scene changes. The audience cannot see the lights from the seats below.',
    ['help', 'helps', 'are helping', 'have helped'],
    1,
    'The subject is the singular “row.” The plural noun “lights” is part of the phrase describing that row, so the verb must be “helps.”'
  ),
  structure(
    'Last April, the local astronomy club ____ a telescope to each of the city’s four public libraries. Visitors can now borrow the instruments for up to a week.',
    ['donates', 'will donate', 'donated', 'has donated'],
    2,
    'The donation occurred at a specified past time, “Last April.” The simple past “donated” expresses that completed event.'
  ),
  boundary(
    'One question guided the design of the new public ____ How could the space welcome both large crowds and people seeking a quiet place to read?',
    ['square:', 'square,', 'square and', 'square'],
    0,
    'The words before the blank form a complete statement. A colon introduces the specific question mentioned in that statement.'
  ),
  structure(
    'The two laboratories used different instruments to measure the same sample. To compare the ____ results, a technician first converted all the measurements to the same units.',
    ['laboratory’s', 'laboratories', 'laboratorie’s', 'laboratories’'],
    3,
    'The results come from two laboratories. Form the possessive of the plural noun “laboratories” by placing an apostrophe after its final s.'
  ),
  boundary(
    'The first performance of the outdoor concert series was canceled because of ____ the second performance took place under clear skies.',
    ['rain,', 'rain. Whereas', 'rain;', 'rain'],
    2,
    'Both statements could stand on their own. A semicolon separates the independent clauses while showing that they are closely related.'
  ),
  structure(
    'The community garden offers weekend workshops on planting seeds, building raised beds, and ____ rainwater for use during dry spells.',
    ['collecting', 'collect', 'collected', 'to collect'],
    0,
    'The activities in the list all follow “on.” The form “collecting” matches the earlier forms “planting” and “building.”'
  ),
  connect(
    'A single bicycle can serve many purposes. ____ a courier might use one to deliver packages in the morning and then ride it to a park for exercise in the afternoon.',
    ['However,', 'For example,', 'Meanwhile,', 'In contrast,'],
    1,
    'The courier’s two uses of a bicycle illustrate the general statement about its many purposes. “For example” introduces a particular case.'
  ),
  connect(
    'The new footbridge shortened the walk from the neighborhood to the train station by nearly a mile. ____ it gave residents a direct route to the public garden on the opposite bank.',
    ['On the contrary,', 'In other words,', 'Despite this,', 'In addition,'],
    3,
    'The passage lists two separate benefits of the footbridge. “In addition” introduces the second benefit.'
  ),

  // Form B · Module 2, more demanding route
  boundary(
    'The manuscript offers no indication of where the anonymous traveler began the ____ it does, however, describe in remarkable detail the harbor in which the voyage ended.',
    ['journey,', 'journey;', 'journey that', 'journey'],
    1,
    'The statement beginning with “it does” has its own subject and verb. A semicolon separates it from the independent clause about the manuscript.'
  ),
  structure(
    'That the earliest sketches for the bridge show no sign of the elaborate stone arches featured in the final design ____ historians to suspect that the architect revised the plans after construction began.',
    ['have led', 'has led', 'lead', 'are leading'],
    1,
    'The entire clause beginning with “That” is the subject. It presents one fact, so it takes the singular verb phrase “has led.”'
  ),
  boundary(
    'The botanists who first cataloged the plants on the ____ several species that have since disappeared from the region. Their notes remain the most detailed surviving accounts of those species.',
    ['island described', 'island, described', 'island described,', 'island; described'],
    0,
    '“Who first cataloged the plants on the island” identifies the botanists. No punctuation separates that complete subject from “described” or the verb from its object.'
  ),
  structure(
    'Having spent a decade translating the poems of a single writer, ____ In particular, she could distinguish deliberate shifts in tone from changes imposed by the demands of rhyme.',
    [
      'the writer’s shifts in tone were familiar to translator Mara Ellis.',
      'a pattern in the poems became clear to translator Mara Ellis.',
      'the subtleties of the poems were apparent to translator Mara Ellis.',
      'translator Mara Ellis could recognize subtleties that she had once overlooked.'
    ],
    3,
    'The introductory phrase describes the person who spent ten years translating. Only the choice beginning “translator Mara Ellis” gives that phrase its intended subject.'
  ),
  structure(
    'If the surveyors had relied exclusively on photographs taken at high tide, they ____ the stone foundations now visible on the seabed. Fortunately, a second set of photographs captured the site at low tide.',
    ['will overlook', 'had overlooked', 'would have overlooked', 'are overlooking'],
    2,
    'The condition describes an alternative to what actually happened in the past. The correct form pairs “had relied” with “would have overlooked” to express an unreal past result.'
  ),
  boundary(
    'The curator wanted to know whether the exhibition’s youngest visitors would notice a small change in the placement of the ____ To find out, she asked children to sketch the room from memory after each visit.',
    ['sculptures?', 'sculptures,', 'sculptures.', 'sculptures and'],
    2,
    'The first sentence reports what the curator wanted to know. The embedded clause beginning with “whether” is an indirect question, so the statement ends with a period.'
  ),
  structure(
    'In her account of the theater’s early years, the historian credits the company’s survival as much to the willingness of residents to lend their homes for rehearsals as ____ materials for sets.',
    [
      'to the willingness of local merchants to donate',
      'local merchants were willing to donate',
      'did local merchants willingly donate',
      'that local merchants willingly donated'
    ],
    0,
    'The construction “as much to … as to …” links two parallel reasons. “To the willingness of” introduces the second reason in the same form as the first.'
  ),
  connect(
    'To the research team, an “active” nest was one in which at least one egg had been laid during the current breeding season. ____ a nest in which no egg had yet been laid that season did not meet the team’s definition, even if birds were observed building it.',
    ['In the meantime,', 'Nevertheless,', 'Similarly,', 'Thus,'],
    3,
    'The classification follows directly from the requirement that an egg be present during the season. “Thus” signals the logical consequence of the definition.'
  ),
  connect(
    'The first version of the index grouped entries by the cities in which the letters were written. The revised index retains that geographical arrangement but introduces a second level of organization. ____ within each city’s section, the letters now appear in the order in which they were sent.',
    ['Conversely,', 'More specifically,', 'Previously,', 'Even so,'],
    1,
    'The final sentence identifies exactly what the second level of organization is. “More specifically” narrows a general description to a precise detail.'
  ),
];
