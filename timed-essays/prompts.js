/* ===== TIMED ESSAYS — PROMPT SET (Workstream 4, staging only) =====
   Four source-based argumentative prompts, Jan, Feb, Apr, May 2027.
   The March essay was skipped Dec 10, 2026 (PSAT 8/9 takes Fri Mar 19 alone).
   Dec 10, 2026 Friday rule: every timed essay sits on a Friday, inside
   the Friday test-day completion list, with a Thursday heads-up.
   Every prompt and source text below was verified against an official
   FLDOE publication (test release support document, scoring sampler, or
   sample test materials) on Dec 10, 2026. Prompt wording is the official
   FLDOE wording. Source texts are transcribed from the official PDFs;
   paragraph numbers match the originals. Ellipses (...) are in the
   originals where FLDOE excerpted. Check wording against the linked PDF
   if anything looks off — do not silently "fix" a source.
   All four use the B.E.S.T. Writing Grades 7-10 Argumentation Rubric
   (see rubric.js). Two prompts are Grade 9 releases and two are
   Grade 10; the rubric is the same 7-10 band for all of them, and the
   Grade 9 sets are used here only because FLDOE has released just two
   Grade 10 argumentative sets with full source texts (2022 sampler,
   2026 release). The Spring 2024 Grade 10 operational prompt
   (Driverless Cars) was NOT used: its prompt is verified in the Spring
   2024 anchor set, but FLDOE never published its source texts, so a
   source-based rehearsal on it is impossible without inventing sources.
   COPYRIGHT NOTE: the 2022 sampler/sample materials carry FLDOE's
   notice that permission is NOT granted for reproduction outside the
   Uniform System of Public K-12 Schools or for commercial distribution,
   and the test-release PDFs carry a test-security statement. These texts
   live in the family's private launch pad only. Do NOT publish them on
   the public site. ================================================= */

/* Shared task bullets — identical in every official FLDOE prompt. */
var TIMED_ESSAY_TASK_BULLETS = [
  "is focused on your position",
  "combines evidence from multiple sources with your own elaboration to develop your ideas",
  "rebuts counterclaims with evidence",
  "is organized and includes transitions within and among ideas",
  "provides citations for quoted material and source ideas",
  "demonstrates correct use of grammar and language appropriate to the task"
];

var TIMED_ESSAY_PROMPTS = [
{
  id: "essay-2027-01",
  month: "January 2027",
  date: "2027-01-15",
  dayLabel: "Friday, January 15, 2027, morning",
  title: "Scheduling Leisure Time",
  topic: "whether leisure time is better scheduled or unscheduled",
  prompt: "Write an argumentative essay about whether leisure time is better scheduled or unscheduled.",
  setName: "Scheduling Leisure Time",
  sourceDoc: "FLDOE, Grade 10 2022 B.E.S.T. Writing Scoring Sampler (argumentative)",
  sourceUrl: "https://topscorewriting.com/wp-content/uploads/2023/03/Grade-10-BEST-Sampler.pdf",
  verified: "Prompt + all 3 sources verified Dec 10, 2026 against the FLDOE 2022 Grade 10 Scoring Sampler.",
  notes: "First timed essay. The sampler also publishes scored student responses (4/4/4 down to 1/1/1) — use them after scoring to calibrate the rubric, not before writing.",
  sources: [
    { n: 1, title: "Don't Leave Your Free Time Up to Chance", author: "Denise Hanzwick", credit: "\"Don't Leave Your Free Time Up to Chance\" by Denise Hanzwick. Written for educational purposes.", paras: [
      "According to recent statistics, most people spend more time attending to responsibilities than relaxing. From homework to meetings to chores, afterschool activities, school clubs, and sports, the list of things we need to do never seems to end. In today's world, many people say that in order to have meaningful leisure time, you can't just hope for it\u2014you need to plan it.",
      "Admittedly, sitting down at a table with a pen and calendar isn't exciting, especially if you already spend a lot of time thinking about all the things you have to do in a week. However, giving yourself time to plan may offer real benefits in the long run.",
      "One crucial benefit is that we begin to re-evaluate our definition of leisure time. When you last had an hour of time to yourself, what did you do? Chances are, if you're like most Americans, you texted friends or toggled between different apps on your phone. While this act may distract your mind from the pull of daily responsibilities, it does not provide the renewing and refreshing effects of true free time. Planning in advance helps us be more mindful of the activities we decide to engage in when we come upon a spare moment, thereby allowing us to trade low-quality leisure time like texting for higher-quality time like sketching outside in a park. This allows us to maximize the enjoyment and the positive health benefits of giving ourselves time to relax.",
      "A 2013 survey by the U.S. Department of Health & Human Services found that, on a typical weekend, high schoolers spend the majority of their time on various activities and approximately 2 hours per day engaged in leisure time. Many people have a wish list of things they would do if they only had a bit of extra time, but packed days can make it hard to follow through.",
      "It can be easy to relax with activities that require low activation energy. For example, watching a video online is much simpler than deciding to travel to a museum. Although those less demanding activities can also help your brain recuperate, they can easily become your default way of spending your leisure time. Humans, after all, are creatures of habit. Advance preparation can prevent you from falling in the trap of habit. In fact, it keeps you accountable to the goals, wishes, and dreams you may have for your leisure time. Researchers say simply writing the plan down makes you much more likely to actually follow through.",
      "The benefits of advance planning don't end there, however. Adding fun events to your calendar can fill you with a sense of anticipation that helps you to move through the less exciting work or responsibilities more quickly. Even if the act of planning does not excite you, you'll benefit from knowing something fun is to come.",
      "Of course, many people simply dread the act of scheduling. Others like to keep things more spontaneous. Experts say that when you set a plan for your leisure time it does not have to be intensely detailed. In fact, they say you should leave room for spontaneity. This means instead of assigning every moment of your trip to the swimming pool, you should just block off a couple of hours. Writing your plan down on the calendar helps you envision what you might do, and keeping some of the details vague ensures you don't take all of the fun out of the activity you've planned. Planning in advance is a great idea for any busy person, but you've got to remember to be flexible. Things can change. The point is to have fun and relax."
    ]},
    { n: 2, title: "Want to be happier? Stop scheduling your free time.", author: "Allison Klein", credit: "Excerpt from \"Want to be happier? Stop scheduling your free time\" by Allison Klein. Copyright \u00a9 2018 by the Washington Post. Reprinted by permission of the Washington Post via Copyright Clearance Center.", paras: [
      "Your social calendar might be sucking the joy out of activities that are supposed to be fun or relaxing, according to an upcoming paper co-written by a professor who studies time management.",
      "The paper argues that when a leisure activity is planned rather than spontaneous, we enjoy it less.",
      "That's because we tend to mentally lump all our scheduled activities in the same bucket\u2014whether it's a dentist appointment or grabbing coffee with a friend. And that makes the pleasurable activities more of a chore.",
      "\"It becomes a part of our to-do list,\" wrote Selin A. Malkoc, one of the study's authors, in an email to The Washington Post. \"As an outcome, they become less enjoyable.\" The paper, to be published in the journal Current Opinion in Psychology in April, is written by Malkoc, an associate professor of marketing at Ohio State University, and Gabriela N. Tonietto, an assistant professor at Rutgers Business School. It notes that there are many things grabbing at our free time.",
      "We schedule activities back-to-back for fear of not accomplishing them all.",
      "Malkoc\u2014who has an expertise in how people perceive and consume their time\u2014links the over-scheduling of free time to the value that we place on achievement over contentment.",
      "\"The focus on productivity is so widespread that people even strive to make leisure productive and brag about being busy,\" reads the paper.",
      "So we do more and enjoy less.",
      "\"When scheduled, leisure tasks feel less free-flowing and more forced\u2014which is what robs them of their utility,\" Malkoc explained in her email.",
      "The paper draws in part on research they described in a 2016 paper published in the Journal of Marketing Research, in which Malkoc and Tonietto wrote about 13 studies they conducted that analyzed the enjoyment of leisure activities. They concluded that scheduling the activities\u2014which included things such as a carwash, test-driving a car and watching a fun video\u2014had a \"unique dampening effect.\"",
      "In one study, 163 college students were given a hypothetical calendar of classes and activities. Some of the students were asked to schedule a frozen yogurt outing with a friend two days in advance, and add it to their calendar. The rest were told they bumped into a friend and ended up going on a spontaneous yogurt run. Then they were asked how they felt about it.",
      "\"Those who scheduled getting frozen yogurt construed it more like work,\" according to the paper.",
      "So if we're not supposed to schedule our free time, how are we expected to get anything done? Or see our friends?",
      "The answer, according to Malkoc, is \"rough scheduling,\" meaning meeting for lunch . . . but not assigning it a time.",
      "\"As trivial as the change might seem, it has an important effect on human psychology: It reintroduces the flexibility to the leisure tasks,\" she wrote in her email.",
      "\"If things don't work out, in all likelihood at least one of the parties was forcing themselves to make it happen\u2014and thus would enjoy it less. So, maybe things worked out for the best, right?\" she wrote in her email.",
      "In her own social life, when her friends try to pin her down to a specific time, she said she cites her research and finds \"they are willing to play along.\"",
      "One of the studies she and Tonietto wrote about supports the idea of successful rough scheduling.",
      "In the study, they recruited 148 college students during finals time who agreed to take a break for free coffee and cookies. Half of them were assigned a specific time for the snack and half were given a two-hour window. The students who were given a specific time reported less enjoyment in the coffee break than those who were given a window, according to the study."
    ]},
    { n: 3, title: "Overwhelmed: Why we need to take back leisure time", author: "Zosia Bielski", credit: "Excerpt from \"Overwhelmed: Why we need to take back leisure time\" by Zosia Bielski. Copyright \u00a9 2018 by the Globe and Mail. Reprinted by permission of the Globe and Mail via Copyright Clearance Center.", footnote: "nascent: coming or having recently come into existence", paras: [
      "Brigid Schulte has often put off leisure time, like it's something she needs to earn first. \"Too busy to live,\" is how she puts it.",
      "Like many of the subjects in her new book Overwhelmed: Work, Love and Play When No One Has The Time, Schulte never used to slow down long enough to consider what true, unencumbered leisure time would do for her. Now, her book charts the strained relationship that so many North Americans have with their leisure time. Schulte argues that we are suffering from \"time sickness,\" and that our culture, our technology and our employers are making it difficult to experience anything but \"contaminated time.\" Health, quality of life, productivity and, not least of all, curiosity are taking a hit.",
      "Schulte cites contemporary complaints about how, for so many, time has shrunk to a life of work and caregiving. And that while technology was supposed to liberate us, it has instead created a sense of ceaseless responsibility and basically spelled the end of a truly work-free environment. . . .",
      "So just what is true leisure? Having studied everything from the relatively nascent field of time research to the ancient Greek philosophers, Schulte offers this answer: It involves being in the moment, cultivating yourself and connecting with people. The idea is to do something for its own sake, without obligation. It is meaningful human experience\u2014refreshing the soul, if you will. . . .",
      "When we get a square of free time we're usually preoccupied and worried about the next thing we have to do, these laundry lists of stuff. We're also tired. That's how you get such huge TV-watching numbers in North America. We use our leisure to turn off rather than to prospectively choose to do something. True leisure requires freely choosing something. We're not really making anything of that time. . . .",
      "How many times have you seen a group of young people hanging out and yet everyone is silent and on their devices\u2014kind of an alone-together moment? If you're distracted and not paying attention to where you are, you're not fully in the moment. And being fully present is how the Greeks would have described true leisure."
    ]}
  ]
},
{
  id: "essay-2027-02",
  month: "February 2027",
  date: "2027-02-19",
  dayLabel: "Friday, February 19, 2027, morning",
  title: "Electric Scooters",
  topic: "whether or not electric scooter rentals should be allowed in cities",
  prompt: "Write an argumentative essay about whether or not electric scooter rentals should be allowed in cities.",
  setName: "Electric Scooters",
  sourceDoc: "FLDOE, 2025 Grade 9 B.E.S.T. Writing Test Release Support Document (argumentative)",
  sourceUrl: "https://flfast.org/content/contentresources/en/2025 Test Release Support Document BEST Writing Grade 9_508.pdf",
  verified: "Prompt + all 3 sources verified Dec 10, 2026 against the FLDOE 2025 Grade 9 Test Release.",
  notes: "Grade 9 release; same Grades 7-10 argumentation rubric as Grade 10.",
  sources: [
    { n: 1, title: "Scooting around Town", author: "Massey Braun", credit: "\"Scooting around Town\" by Massey Braun. Written for educational purposes.", footnote: "Uber and Lyft: independent forms of taxi service that are often more affordable and convenient than traditional taxi services", paras: [
      "In a typical city, there are many ways to get from one place to the next. Buses and trains shuttle large groups of people between destinations, brave travelers bike through the seasons, and lots and lots of people drive their own cars. All of this movement means a lot of noise and a lot of bad traffic. Thus, people are willing to use innovative ideas to help them get places more effectively. Although they sparked a lot of debate, ride-sharing companies like Uber and Lyft provided an affordable and easy way to travel that excited many people. But ride-sharing companies couldn't solve all the transportation problems. Some people who needed to go a short distance found that walking might take too long but driving would mean dealing with lots of traffic. Enter scooters.",
      "Yes, you heard right. Scooters. The commonly requested childhood toy is now a popular transportation option in some cities. Surprisingly, this benign toy turned electric vehicle has created some controversy. Some people want scooters to scoot away and never stop. Others think scooters are a great addition to the list of transportation options.",
      "On one hand, scooters are convenient and very affordable options for travel that keep cars off the road, thus improving traffic. Why sit in a car stuck in traffic when you could zip to your next location with ease? More and more pedestrians are realizing this and trading car rides for scooter trips. The resulting improvements in traffic go hand in hand with decreases in different types of air pollution. Not only are scooters a cleaner transportation option, they also promote an active lifestyle and get people back outside to experience nature.",
      "While these benefits certainly are noteworthy, the reality of electric scooters has caused many headaches for non-users, local governments, and various communities. In order to start a new venture, a typical business has to go through an official process with a governing or government body. But start-ups, or new companies, often start renting scooters to customers without consulting city officials, and they try to avoid rules and laws. City officials say that these companies take advantage of gaps in the laws instead of trying to work with the local government. This leaves officials scrambling to figure out what rules should be put in place to keep everyone safe.",
      "In fact, there aren't many rules in place about where or how to ride a scooter. Many people ride them on the sidewalk even though they are much faster than pedestrians. Some people ride them in bike lanes although they may be slower than cyclists. This can cause hazards for all involved. Also, there are no great places to store the scooters yet. Sometimes companies leave them on bike racks, angering cyclists.",
      "It's hard to tell which side comes out on top. All in all, it is clear electric scooters are not yet a perfect mode of transportation. For some, the current drawbacks of electric scooters are proving impossible to manage. In effect, an idea created to make people's lives easier is proving to be another annoyance in daily life. Despite the pushback from annoyed parties, those who use electric scooters feel that people should embrace them as part of the future. They believe scooters' convenience and ease will prove useful in our continually modernized world. However, with the current issues, that new future may still be too distant to realize."
    ]},
    { n: 2, title: "Adults Are Terrorizing San Francisco on Tiny Electric Scooters", author: "Eliot Brown", credit: "Excerpt from \"Adults Are Terrorizing San Francisco on Tiny Electric Scooters\" by Eliot Brown, from the Wall Street Journal. Copyright \u00a9 2018 by Dow Jones & Company, Inc. Reprinted by permission of Dow Jones & Company, Inc., via Copyright Clearance Center.", paras: [
      "Ben Wolfson glanced up from his phone while walking in downtown San Francisco last week to see a woman whizzing toward him on what looked like a child's kick scooter.",
      "Only this one had an electric motor. \"She was just barreling down\" on the sidewalk, he said. Mr. Wolfson, 28 years old, jumped out of the way and shot her a \"dirty look,\" but said she didn't react.",
      "\"She just had not a care in the world,\" he said. . . .",
      "[H]ere in the tech capital, a fiery debate has exploded over the pervasive presence of electric scooters.",
      "Last month, a trio of well-funded startups began flooding the city with hundreds of electric for-rent scooters that can travel up to 15 miles an hour\u2014starting at just $1 a ride. Riders pick them up and leave them most anywhere.",
      "The whimsical transit option has turned sidewalks into breeding grounds of conflict, pitting pedestrians against fans of cheap car-free transportation. . . .",
      "Hundreds of illegally parked scooters have been impounded, while others have ended up in trash cans and bodies of water. . . .",
      "These aren't mopeds. They are like children's Razor scooters\u2014with a platform attached to small wheels and a handlebar\u2014but souped-up with electric motors. Because some riders say they feel more vulnerable on a small scooter than on a bicycle, and wear no helmet, they prefer to steer them on the sidewalks, even though riding them there is illegal.",
      "Even self-professed fans bristle at riders who lack proper decorum. Daniel Singer, 18, an occasional scooter rider, said he was walking on a sidewalk, when he got into a face-off with three oncoming riders on scooters. He stared them down and gestured to the street. One rider grimaced, then moved off the sidewalk.",
      "\"It's a nuisance for pedestrians,\" he said.",
      "Scooters, located and paid for with apps on phones, cost 15 cents a minute. There aren't any designated drop-off points; riders just leave them when they're done. The scooters have GPS, so at night, someone drives around, picks them up and recharges them for the next day. . . .",
      "Travis VanderZanden, chief executive of Bird Rides, said \"we weren't quite sure what to expect\" in terms of a public reaction in San Francisco. Bird and the other scooter companies say they instruct riders to stay off the sidewalk, park at the edge of the sidewalk and wear helmets. . . .",
      "The massive pileup of opinions spilled into City Hall last week, as angry residents faced off with scooter proponents during a lengthy hearing.",
      "Karen Fishkin, who sits on a local seniors' organization, took to the lectern to plea for regulation. . . . \"Pedestrians are kind of feeling like we're getting left out in the cold.\"",
      "Happy riders seemed confused that people were so indignant about a small two-wheeled vehicle, noting they take cars off the road. Others said they see more trash on the city's streets than scooters. . . .",
      "A walk around the city's financial district reveals a constant stream of scooters. Riders weave in between pedestrians on sidewalks and stopped cars on streets during rush hour, and zip next to bikes in bike lanes\u2014sometimes to the ire of bikers. Occasionally two riders are spotted crammed onto a small scooter.",
      "The city's solution for taming the Wild West? A permit program, where the city would grant companies the ability to rent out scooters, so long as they follow rules. City officials say they hope to have rules crafted next month.",
      "For now, the fight goes on. The city has been scooping up parked scooters that block the sidewalk, which is illegal. The city impounded nearly 300 scooters last week, fining each company to pick them up, said Rachel Gordon, a spokeswoman for the city's Department of Public Works.",
      "\"We just got mounting complaints,\" she said."
    ]},
    { n: 3, title: "Can e-scooters solve the 'last mile' problem? They'll need to avoid the fate of dockless bikes", author: "Neil Sipe and Dorina Pojani", credit: "Excerpt from \"Can e-scooters solve the 'last mile' problem? They'll need to avoid the fate of dockless bikes\" by Neil Sipe and Dorina Pojani. Copyright \u00a9 2018 by the Conversation. Licensed under CC BY-ND 4.0.", footnote: "dockless: no designated space for its return. 24 kilometres per hour is roughly 15 miles per hour.", paras: [
      "[M]any people find the nearest train or bus stop is too far to walk and too close to drive (even if they could be sure of finding parking). This has created what is commonly known as the \"last mile\" problem. . . .",
      "Over the past 12 months, something new has been promoted as the solution to the last mile problem. Shared e-scooters are reportedly on their way to Australia. Powered by a rechargeable battery, these are dockless, have a range of 20\u201360 kilometres per charge and a top speed of 24 kilometres per hour.",
      "The two main e-scooter companies, Lime and Bird, have attracted the most interest. Several other smaller companies have entered the e-scooter market this year, including Scoot, Skip and Spin.",
      "While both are new ventures, Bird and Lime have raised considerable funding in a short time. . . .",
      "Uber is interested in e-scooters and e-bicycles because many of its ridesharing trips are short ones that could be made by e-scooters.",
      "If Uber could shift its short-distance passengers from cars to e-scooters, it would be able to use fewer drivers and reduce operating costs. The remaining drivers would be transporting passengers over longer distances for higher fares.",
      "Shared e-scooters provide a number of advantages over shared e-bikes. The rider can stand up which, for office workers, means no wrinkling of clothes. The posture is also easier for women wearing skirts and dresses.",
      "Scooters are also easier than bicycles to manoeuvre along narrow paths. In some places, e-scooters are not subject to helmet requirements (unlike bicycles). . . .",
      "E-scooters are not without some disadvantages. Because they are dockless, they tend to litter footpaths, parks and even rivers.",
      "This is similar to the problems presented by dockless share bikes. A number of dockless bike share companies have been forced to withdraw services in Australia because of this.",
      "Many communities lack appropriate means of regulating them. The question of whether e-scooters should be allowed on footpaths or only on roads and bike paths remains unanswered. (Given that they have a top speed of 24km/h, e-scooters travelling on footpaths pose a safety concern.)",
      "Lime and Bird have tried to deal with these problems. For example, Bird has committed to a Save our Sidewalks (SOS) pledge and has encouraged other e-scooter share companies to do the same. The pledge has three components: daily pick-ups of e-scooters every evening and redeployment the next day; responsible growth in the number of scooters deployed based on actual usage; revenue sharing of US$1 per scooter per day with host cities for the purposes of building and maintaining bike lanes and promoting safe riding.",
      "Adopting an Uber idea, Lime pays for people to collect and charge the scooters each night.",
      "While we have no e-scooter share systems in Australia yet, both Lime and Bird are reportedly looking to launch here soon. How will they fare? Are Australian cities prepared for them?"
    ]}
  ]
},
{
  id: "essay-2027-04",
  month: "April 2027",
  date: "2027-04-16",
  dayLabel: "Friday, April 16, 2027, morning",
  title: "Benefits and Drawbacks of Tourism",
  topic: "whether the benefits of tourism outweigh its drawbacks",
  prompt: "Write an argumentative essay about whether the benefits of tourism outweigh its drawbacks.",
  setName: "Benefits and Drawbacks of Tourism",
  sourceDoc: "FLDOE, 2026 Grade 9 B.E.S.T. Writing Test Release Support Document (argumentative)",
  sourceUrl: "https://flfast.org/content/contentresources/en/2026 Test Release Support Document BEST Writing Grade 9_508.pdf",
  verified: "Prompt + all 3 sources verified Dec 10, 2026 against the FLDOE 2026 Grade 9 Test Release.",
  notes: "Grade 9 release; same Grades 7-10 argumentation rubric. First essay after the real B.E.S.T. Writing window (March 29-April 9, 2027) — use it to consolidate, comparing against the real-test experience.",
  sources: [
    { n: 1, title: "The Economic and Social Implications of Tourism", author: "Griffith Grant and Janie Westenberg", credit: "\"The Economic and Social Implications of Tourism\" by Griffith Grant and Janie Westenberg. Written for educational purposes.", paras: [
      "Tourism is an important part of the global economy. In fact, it is one of the world's largest industries. According to the 2017 Economic Impact Report by the World Travel & Tourism Council, tourism accounts for one out of 10 jobs worldwide; for new jobs, it represents one in five.",
      "Many cities and countries throughout the world would not be able to survive without tourism. In Florida, for example, tourism is one of the most important factors in the state's economy. In 2016, out-of-state visitors spent nearly $112 billion.",
      "Travel can be even more important to small countries. Tourism in Jamaica, for instance, generates approximately $4 billion each year, or 20% of the country's total economy. Because of the profits made from tourism, the government does not make much of an effort to focus on other ways of making money for the country. Agriculture, for example, is around $1 billion, and manufacturing and other industries are around $3 billion. The country is also at the mercy of the weather each year. For a country's economy to remain healthy, it must grow every year, but in 2017, that growth was cut in half because the rainfall was so heavy. The problem is that tourism, while good for the overall economy of Jamaica, does not pay well for the average citizen.",
      "But tourism is not just about economic impact; traveling to new places teaches people about different cultures and ways of life. As Mark Twain once said, \"Travel is fatal to prejudice, bigotry, and narrow-mindedness.\" Educational tourism is meant to bring historical events or environmental phenomena to life. For example, every year families and school groups follow the path of the Freedom Riders, a group of civil rights activists who rode integrated buses to call attention to segregation in the South. This can then add an additional layer of understanding because the tourists are creating memories of their own around the information.",
      "There is a perception that many tourists are uninterested in nature or cultural awareness when selecting a vacation. Nearly half of the people who visit Florida in a given year, for instance, go to the theme parks and other attractions near Orlando. It's true that commercial aspects of many destinations can overshadow the rich history and culture of the surrounding area. However, many people see vacations as a time for relaxation and fun, not one for learning. For those travelers who are interested in ways to immerse themselves in authentic experiences, it is just as easy to directly support and learn from locals by going to events such as farmers' markets, arts and crafts fairs, or community performances. These local events also create pride in one's town, community, and culture. In foreign tourism especially, these personal exchanges between locals and visitors go a long way toward fostering improved cultural awareness and understanding. Current industries support local businesses, such as boutique hotels or independent tour operators, in ways that have never been possible before. Travel and tourism make money, but they also foster priceless experiences that can bring people from opposite ends of the world closer together."
    ]},
    { n: 2, title: "Despite Efforts, Some Tours Do Leave Footprints", author: "Juliet Eilperin", credit: "Excerpt from \"Despite Efforts, Some Tours Do Leave Footprints\" by Juliet Eilperin. Copyright \u00a9 2006 by the Washington Post. Reprinted by permission of the Washington Post Company via Copyright Clearance Center.", paras: [
      "In early February, Galapagos National Park officials announced with great fanfare that they had prohibited Celebrity Cruise Line's Xpedition, a 94-passenger cruise ship, from traversing the area's waters for two months. The temporary ban aimed to penalize Celebrity for letting some of its crew members illegally fish for shark last year.",
      "But when I arrived Feb. 12 on the island of Baltra to board the M.S. Islander\u2014a boat operated by Lindblad Expeditions, one of Celebrity's rivals\u2014the Xpedition was docked just offshore and waiting to accept passengers, just as it was on Feb. 19 as I returned to shore. It was my first glimpse into the varying shades of ecotourism in Ecuador.",
      "While some companies have devoted considerable time and expense to protecting the very ecosystems they market to their clients, other firms are not always so careful. And the Ecuadoran government, which has passed a series of laws designed to protect its flora and fauna, does little to enforce its own rules.",
      "\"If tourists are well guided, if they have someone who's responsible, the impact would be minimal,\" said Maria Ramos, an Ecuadoran naturalist who has worked for both Lindblad and Celebrity. \"There are two ways of doing things. One way is careful, where you do not affect the environment too much, and the other way is when you say it doesn't matter.\"",
      "On the face of it, the Galapagos would seem like a magnet for conservation efforts. The birthplace of Charles Darwin's theory of natural selection, the archipelago contains dozens of creatures that appear nowhere else, including an array of finches and marine iguanas. Tourism is highly regulated: About 100,000 visitors come each year, and they can stop only at specific islands. Just 84 tour ships are allowed to travel the area's waters each year, and none can carry more than about 100 passengers.",
      "Some companies strive especially hard to be environmentally sensitive. . . .",
      "\"It's not philanthropy,\" said Lindblad, who first came to the Galapagos almost 40 years ago. \"You're not going to have a good business in a degraded place. Guests aren't going to want to go to a degraded place.\" . . .",
      "The recent influx of tourists has strained Ecuador's natural resources in other ways, as mainland Ecuadorans have come here in search of better economic opportunities. Between 1974 and 1997, the Galapagos population grew by 6 percent a year; five of the archipelago's 13 major islands are inhabited, and the current year-round population numbers between 25,000 and 27,000. In March 1998, Ecuador adopted a special law that sharply curtails migration between the mainland and the islands. . . .",
      "\"Tourism is the main economic driver, yet the migration it induces threatens the future of tourism,\" wrote the authors, who published the study through Motu Economic and Public Policy Research in New Zealand.",
      "Local tourism promoters anticipate that as many as 150,000 tourists will soon flock to the Galapagos each year, and the number could go higher in the future.",
      "Alan Tye, interim director of sciences at the Charles Darwin Research Station on Santa Cruz Island in the Galapagos, said tourism amounts to \"a classic two-edged sword. If there weren't ecotourism, there wouldn't be people here, and the problems would be much more manageable. But if it weren't for ecotourism, there wouldn't be any money for conservation.\""
    ]},
    { n: 3, title: "Managing overtourism an increasing feature of global travel", author: "Pan Pylas", credit: "Excerpt from \"Managing overtourism an increasing feature of global travel\" by Pan Pylas. Copyright \u00a9 2017 by the Associated Press. Reprinted by permission of the Associated Press via Copyright Clearance Center.", footnote: "GDP or gross domestic product: monetary value of all goods and services produced within one country in one year", paras: [
      "Venice is planning to divert massive cruise liners. Barcelona has cracked down on apartment rentals.",
      "Both are at the forefront of efforts to get a grip on \"overtourism,\" a phenomenon that is disrupting communities, imperiling cherished buildings and harming the experience of travelers and local residents alike.",
      "Tourism-phobia has become increasingly prevalent, particularly in European destinations where visitors crowd the same places at the same time. . . .",
      "\"This is a wake-up call,\" Taleb Rifai, secretary general of the United Nations' World Tourism Organization, told tourism ministers and industry executives last week at the World Travel Market in London.",
      "The resentment could rise as tourism increases. The UNWTO forecasts 1.8 billion trips by 2030, up from 1.2 billion in 2016. Add in the 5 billion domestic trips now, and that's a lot of tourists. Cheap airfare is helping to fuel the growth, along with massive growth in international travel from countries like China.",
      "Yet many destinations rely on tourism as a primary source of jobs and prosperity. Tourism accounts for around 10 percent of the world's annual GDP, bringing hard currency into many countries that desperately need it, like Greece.",
      "But tourism can also harm the quality of life for residents, with packed beaches, locals priced out of housing and congested streets in the narrow byways of European cities dating back to medieval times. Longer term problems include environmental damage and the long-term sustainability of cities as viable places to live and work.",
      "For all these reasons, managing tourism is a prominent topic of debate in the industry and a central theme at the World Travel Market.",
      "Rifai, who leaves the UNWTO at the end of the year, dismissed the idea that growth is \"the enemy.\" Pulling up the drawbridge, he argued, would be irresponsible when tourism accounts for one in 10 jobs worldwide.",
      "What is required, he stressed, is the need to manage tourism in a \"sustainable and responsible\" way that benefits local communities.",
      "Efforts to manage overtourism are becoming more innovative and increasingly tapping new technologies. For example, apps can help tourists visit popular destinations at less busy times. . . .",
      "In some cases, tourist quotas make sense. In the Galapagos Islands, Ecuador has imposed a 100,000 annual limit on visitors. The Croatian city of Dubrovnik, where visitor numbers surged after the Adriatic Sea resort was used as a setting for the series Game of Thrones, has mulled limiting those entering the city's medieval walls to 4,000 daily.",
      "Other strategies include promoting offseason visits, opening up new destinations or tweaking marketing. Prague is pushing local walks off the beaten track, while London promotes neighborhoods such as Greenwich and Richmond. . . .",
      "Venice has witnessed a tourism backlash in response to the monumental increase in visitors, many of whom irk locals by going to the same spots at the same time.",
      "\"The problem at the moment is the intolerable concentration of human numbers in these small spaces which are still thoroughfares in what is still a living city,\" said Jonathan Keates, chairman of the Venice In Peril Fund.",
      "Last week, a plan was announced to block giant cruise ships from steaming past Venice's iconic St. Mark's Square. Few think it's enough, and there's talk of higher taxes on tourists, timed tickets to venues or even the introduction of turnstiles.",
      "Everyone, though, has a role to play, including the tourists themselves.",
      "Venice recently introduced the \"Enjoy Respect Venice\" initiative which controls, fines or disciplines travelers. . . . The new measures, according to Keates, clamp down on those \"treating the place as a kind of extended marble beach rather than a viable city.\"",
      "Fairhurst said \"simple measures\" can make a difference, such as changing opening hours or increasing parking facilities.",
      "\"There are lots of ways in which we use our cities inefficiently, where with a much more holistic and long-term approach, we could do better,\" he said."
    ]}
  ]
},
{
  id: "essay-2027-05",
  month: "May 2027",
  date: "2027-05-21",
  dayLabel: "Friday, May 21, 2027, morning",
  title: "Community Service",
  topic: "whether community service should be a requirement for high school students",
  prompt: "Write an argumentative essay about whether community service should be a requirement for high school students.",
  setName: "Community Service",
  sourceDoc: "FLDOE, Grade 9 B.E.S.T. Writing Sample Test Materials (argumentative, 2022)",
  sourceUrl: "https://flfast.org/content/contentresources/en/2022_BEST-Sample-Items_9W_508.pdf",
  verified: "Prompt + all 3 sources verified Dec 10, 2026 against the FLDOE Grade 9 Sample Test Materials.",
  notes: "Final essay of the series. Sample test materials (not an operational release) — the prompt and sources are FLDOE-published practice material for the high-school band.",
  sources: [
    { n: 1, title: "Should Community Service Be a Requirement?", author: "Diana Redly", credit: "\"Should Community Service Be a Requirement?\" by Diana Redly. Written for educational purposes.", paras: [
      "High schools across the country are requiring that their students complete community service hours. This has been a topic of debate, because some believe that volunteering shouldn't be something that students are forced to do. Volunteering, after all, should be voluntary, shouldn't it?",
      "Studies have shown that students who participate in community service tend to get better grades. This may be due to learning opportunities presented by service projects, or a heightened sense of belonging. Studies have also shown that individuals who volunteer tend to be healthier and happier than those who don't.",
      "Volunteering also strengthens college applications. In a survey of college admissions officers, 84 percent said that \"a student's community service has a positive impact on acceptance to our higher education institution.\" Colleges seek students who understand the value of helping others and have good time management skills. Being involved in community service outside of school hours while balancing schoolwork shows a high level of responsibility.",
      "Participating in community service also builds career-readiness skills like collaboration, communication, and leadership. If students learn how to work well with others while volunteering in high school, they will be better prepared for the professional world.",
      "However, there are many high school students who are already part of the workforce. Afterschool jobs can teach students the same skills that unpaid volunteer opportunities do. Students who hold jobs might find it challenging to also complete the number of volunteer hours required by the school. This can make community service feel like a burden rather than an enjoyable and meaningful experience.",
      "While requiring students to participate in community service may create a sense of civic responsibility, students do not necessarily carry this with them after graduation. One study by the National Center for Education Statistics reported that after high school, young adults were less active as community service members. In fact, eight years after graduation, volunteerism declined by 25 percent. When community service is no longer mandatory, young people may lose motivation to spend their limited free time volunteering.",
      "Yet, the communities themselves greatly benefit from youth volunteerism. For example, teens across Florida develop their own service projects as a component of their International Baccalaureate program. At one school in South Florida, teachers encourage students to be creative with their projects and choose something that they are passionate about. One group of high school students developed a program to give free music lessons to children in the community. These children were eager to work with the students and gained an appreciation for the arts. Another student group organized community walks to raise money for local charities. These walks will continue to raise more and more money as incoming students offer new ideas."
    ]},
    { n: 2, title: "High school seniors in mad scramble to finish community service", author: "Donna St. George", credit: "Excerpt from \"High school seniors in mad scramble to finish community service\" by Donna St. George. Copyright \u00a9 2015 by the Washington Post. Reprinted by permission of the Washington Post via Copyright Clearance Center.", paras: [
      "Mary Wagner gets insistent with her students at this time of year. It's 10 weeks until graduation day, and she's been nudging seniors at James Hubert Blake High School in Silver Spring to finish their community service hours.",
      "\"We keep making it clear: This is not optional,\" says Wagner, whose last count showed 93 of the school's 378 seniors had come up short on the Maryland state graduation requirement.",
      "In many schools in the Washington [D.C.] region, community service hours take on a new-found urgency in spring, as students nearing graduation look to put in time at soup kitchens, charitable events, libraries, parks, recreation centers and retirement homes. . . .",
      "In D.C., Peter MacPherson, a parent and Ward 6 education activist, said the service requirement is worthwhile but can be daunting. His daughter, involved in a rigorous academic program at School Without Walls and competitive swimming for many years, has put in more than 35 hours since January, helping at a library, a school, a science fair, a pet adoption event and a museum, as well as tutoring children, he said.",
      "\"It's a scramble,\" he said.",
      "At Montgomery's Clarksburg High School, Natoscha McKinnon, head of the counseling department, also notes that many students have competing obligations. For some, jobs and family responsibilities are a priority, she said. \"They understand the importance of it,\" she said. \"It's just a matter of finding time to fit it in.\" . . .",
      "In D.C., Benjamin Banneker Academic High School requires 270 hours of service. In Montgomery, students who earn 260 hours or more are recognized with a purple tassel at graduation. In Prince George's, students with extra hours are eligible to compete for a scholarship.",
      "\"We're teaching them global citizenship and how you give back to the community,\" said Banneker Principal Anita Berger.",
      "Karen Osorio, a 17-year-old senior in Prince George's County, says she has completed nearly 200 hours, working at an elementary school in the summer and with a softball team for developmentally disabled students.",
      "\"I always think it's good to give back to the community and also to gain experience,\" she said, pointing out that she has learned workplace skills she would not have otherwise acquired.",
      "At Blake High School, Wagner, the school's coordinator for student-service learning hours, says seniors and their families are notified of outstanding service requirements in a variety of ways, including letters, robocalls and meetings.",
      "Many students consult the county's volunteer center Web site for opportunities. But Wagner also has created a wall for service opportunities just outside her classroom.",
      "One recent day, she checked in with several seniors during lunch. \"What are you going to do?\" she asked, looking for specifics. One student said he had done many hours but neglected to hand in his paperwork.",
      "Tyronne Okunoren, 18, said he had two service gigs, one at his younger brother's elementary school and another at the National Capital Trolley Museum. He was nearly done, he said.",
      "\"At first I thought it was going to be a chore,\" he recalled. \"But after the first week, I started to get into it.\" He says the work gives him a view beyond the classroom: \"It kind of lets me take a break from academics and focus on the real world.\""
    ]},
    { n: 3, title: "The Benefits of Volunteerism, if the Service Is Real", author: "Alina Tugend", credit: "Excerpt from \"The Benefits of Volunteerism, if the Service Is Real\" by Alina Tugend. Copyright \u00a9 2019 by the New York Times. Reprinted by permission of the New York Times via Copyright Clearance Center.", footnote: "cynicism: a belief that people are selfish and dishonest", paras: [
      "Nowadays, some sort of volunteerism is a given in many places. Through schools, churches, synagogues, Girl and Boy Scouts and countless other organizations, children and teenagers are expected to do something, whether it be fund-raising for charities, working at soup kitchens or assisting at animal shelters.",
      "In the most positive light, such service teaches children and teenagers to look beyond themselves and understand the role they can play in their community and country. In the most negative light, it is one more activity to tick off en route to college.",
      "\"There is some cynicism among people that some portion of community service is prompted by students interested more in r\u00e9sum\u00e9-building,\" said Richard G. Niemi, professor of political science at the University of Rochester.",
      "But does it really matter why it's done? Isn't it enough to volunteer, no matter the motive?",
      "Well, yes and no. Studies have shown that generally, community service for whatever reason is a good thing. But how it's done and whether it also involves service learning\u2014that is, lessons that discuss homelessness, say, or hunger in a larger context\u2014make a difference.",
      "Joseph E. Kahne, a professor of education at Mills College, and his colleagues just completed a survey of more than 500 teenagers in the 11th and 12th grades from a diverse set of 19 high schools in California. The researchers followed the students for up to three years after graduation.",
      "The students who were engaged in some sort of community service in high school\u2014whether mandatory or voluntary\u2014were more likely to volunteer or be involved in some civic activity. Most, but not all, of the volunteer work had classroom learning attached to it.",
      "Participants get much more out of the work they do, Professor Niemi said, if there is a forum to talk about and question the larger issues involved.",
      "Otherwise, he said, students may believe that all problems are solved through individual efforts and government doesn't have a role. \"They'll see that the homeless don't have food and that individuals help, but they won't understand the connection between public policy and the homeless,\" he said. . . .",
      "In fact, if teenagers\u2014and adults for that matter\u2014are thrust in a volunteer situation they don't understand or feel that they are simply being assigned made-up work, it can actually have a detrimental effect.",
      "James E. Youniss, a research professor of psychology at the Catholic University of America, said an unpublished study of New York students discovered that they were actually turned off to community service when they were told they were going to help people and ended up doing menial jobs that seemed unrelated.",
      "Of course, volunteering may involve mundane or repetitive work, but those participating need to understand the connection between their work and the overall issue, Professor Youniss said.",
      "\"It's not that service is bad, but that programs can be bad,\" he said.",
      "Because of time constraints and concerns about overt political messages, it can be difficult to create programs that offer the insights along with community service, Professor Youniss added.",
      "But that doesn't mean schools and organizations\u2014not to mention parents\u2014should stop encouraging or even requiring children to volunteer. Professor Youniss studied students in one Massachusetts high school that was about to introduce mandatory community service.",
      "He looked at a sample group of teenagers, including those who did no volunteering, those who did so on their own and those who were required to complete a certain number of hours by their senior year.",
      "The students were asked at the beginning and end of their high school career if they were likely to vote when they became eligible and do some sort of community service. Those who weren't volunteering, or weren't required to, usually said they were unlikely to vote or do community service in the future. Those who volunteered without being required generally said they were likely to vote and would volunteer.",
      "But the big switch to being much more inclined to volunteer and vote was apparent among those students who had been assigned service in the community, Professor Youniss said.",
      "\"I remember one kid who was a fullback, who waited until his senior year to volunteer,\" he said. \"Then he filled the 40-hour requirement by every Saturday taking a blind man to a gym and walking him through his physical activity.\" That changed the boy's outlook on his role in the community and helping others, Professor Youniss said."
    ]}
  ]
}
];

/* Lookups used by the workspace snippet and by INTEGRATION.md. */
function timedEssayById(id){
  for(var i = 0; i < TIMED_ESSAY_PROMPTS.length; i++){
    if(TIMED_ESSAY_PROMPTS[i].id === id) return TIMED_ESSAY_PROMPTS[i];
  }
  return null;
}
function timedEssayByDate(dateStr){
  for(var i = 0; i < TIMED_ESSAY_PROMPTS.length; i++){
    if(TIMED_ESSAY_PROMPTS[i].date === dateStr) return TIMED_ESSAY_PROMPTS[i];
  }
  return null;
}
function timedEssaySourceWordCount(essay){
  var n = 0;
  essay.sources.forEach(function(s){
    s.paras.forEach(function(p){ n += p.split(/\s+/).filter(Boolean).length; });
  });
  return n;
}
if(typeof module !== "undefined" && module.exports){
  module.exports = { TIMED_ESSAY_PROMPTS: TIMED_ESSAY_PROMPTS, TIMED_ESSAY_TASK_BULLETS: TIMED_ESSAY_TASK_BULLETS, timedEssayById: timedEssayById, timedEssayByDate: timedEssayByDate, timedEssaySourceWordCount: timedEssaySourceWordCount };
}
