/*
 * Grade 7 · Topic 6 Mid-Topic Quiz Review — Populations, Samples and Inferences (Lessons 6-1 and 6-2)
 *
 * The sections follow the question types on the Topic 6 Mid-Topic Assessment, in quiz order.
 * The problems come from Lessons 6-1 and 6-2 (not from the quiz itself).
 * Dot plots are pictures in assets/img/g7-topic6-mid/ (made by a small script, so they are exact).
 *
 * Text rules:  $...$ is math,  \$ is a dollar sign,  **bold**,  a blank line starts a new paragraph.
 */
(function () {
  var m = String.raw;
  var img = function (name, alt) { return { src: 'assets/img/g7-topic6-mid/' + name + '.svg', alt: alt }; };

  var PETS = 'Dot plot of the number of pets owned by 20 students: 0 pets 6 dots, 1 pet 7 dots, 2 pets 4 dots, 3 pets 2 dots, 4 pets 1 dot.';
  var PETS2 = 'Dot plot of the number of pets owned by 20 students: 0 pets 4 dots, 1 pet 8 dots, 2 pets 5 dots, 3 pets 2 dots, 4 pets 1 dot.';
  var SLEEP = 'Dot plot of hours of sleep for 20 students: 7 hours 3 dots, 8 hours 6 dots, 9 hours 8 dots, 10 hours 3 dots.';
  var SLEEP2 = 'Dot plot of hours of sleep for 20 students: 7 hours 4 dots, 8 hours 9 dots, 9 hours 5 dots, 10 hours 2 dots.';

  WDMS.registerReview({
    id: 'g7-topic6-mid',
    grade: 7,
    assessment: 'quiz',
    learning: true,
    title: 'Topic 6 Mid-Topic Quiz Review',
    subtitle: 'Populations, Samples and Inferences',

    sections: [
      { id: 's1', title: 'Words to know', lesson: '6-1', blurb: 'Population, sample, random, representative and valid inference.' },
      { id: 's2', title: 'Population and sample', lesson: '6-1', blurb: 'Name the whole group and the part that was asked.' },
      { id: 's3', title: 'Random and representative samples', lesson: '6-1', blurb: 'Decide whether a survey gives every member a fair chance.' },
      { id: 's4', title: 'Estimate from a sample', lesson: '6-2', blurb: 'Use the sample fraction to predict for the population.' },
      { id: 's5', title: 'Draw inferences from data', lesson: '6-2', blurb: 'Read a dot plot and decide what is likely true.' },
      { id: 's6', title: 'Does the inference reach that far?', lesson: '6-1 and 6-2', blurb: 'A sample only speaks for the population it represents.' }
    ],

    problems: [
      /* ------------------------------------------------------------------ *
       * 1 · Words to know (Lesson 6-1)
       * ------------------------------------------------------------------ */
      {
        id: 's1-a', section: 's1', type: 'mc',
        prompt: m`A conclusion about a population that is based on data from a representative sample is called a ______.`,
        options: ['valid inference', 'random sample', 'population', 'biased survey'],
        correct: 0,
        hints: [
          m`An **inference** is a conclusion you reach from data.`,
          m`When the sample represents the population well, the conclusion can be trusted.`
        ],
        steps: [
          m`A conclusion drawn from data is an **inference**.`,
          m`If the sample is representative, the inference can be trusted, so it is **valid**.`,
          m`**Answer:** valid inference`
        ]
      },
      {
        id: 's1-b', section: 's1', type: 'parts',
        prompt: m`Complete each sentence.`,
        parts: [
          { label: 'A', prompt: m`The entire group you want to learn about is the ______.`, type: 'word', accept: ['population', 'the population'] },
          { label: 'B', prompt: m`The part of the group that you actually survey is the ______.`, type: 'word', accept: ['sample', 'the sample'] }
        ],
        hints: [
          m`One word means "everyone you care about." The other means "the ones you asked."`,
          m`A cook tastes a **sample** of the soup to learn about the whole pot.`
        ],
        steps: [
          m`The whole group being studied is the **population**.`,
          m`The smaller group that gives the data is the **sample**.`,
          m`**Answer:** A) population $\;$ B) sample`
        ]
      },
      {
        id: 's1-c', section: 's1', type: 'mc',
        prompt: m`What makes a sample **random**?`,
        options: [
          'Every member of the population has an equal chance of being chosen.',
          'The surveyor picks the people who are easiest to reach.',
          'Only people who volunteer answer the survey.',
          'The sample is at least half of the population.'
        ],
        correct: 0,
        hints: [
          m`Think of drawing names out of a hat.`,
          m`Random means no one is more likely to be picked than anyone else.`
        ],
        steps: [
          m`In a random sample, chance decides who is chosen.`,
          m`Picking the easiest people or using volunteers lets some people in more often, so it is not random.`,
          m`A sample does not have to be large to be random.`,
          m`**Answer:** every member has an equal chance of being chosen`
        ]
      },
      {
        id: 's1-d', section: 's1', type: 'mc',
        prompt: m`A sample has the same characteristics as the population it comes from. What kind of sample is it?`,
        options: ['representative', 'biased', 'complete', 'invalid'],
        correct: 0,
        hints: [
          m`The sample "stands for" or "represents" the population.`,
          m`A biased sample leaves out or favors part of the population.`
        ],
        steps: [
          m`If a sample looks like the population, it **represents** the population.`,
          m`**Answer:** a representative sample`
        ]
      },

      /* ------------------------------------------------------------------ *
       * 2 · Population and sample (Lesson 6-1)
       * ------------------------------------------------------------------ */
      {
        id: 's2-a', section: 's2', type: 'mc',
        prompt: m`A librarian wants to know what kind of books the 640 students at her school like. She asks 50 students who walk into the library. What is the **population**?`,
        options: ['all 640 students at the school', 'the 50 students she asked', 'the students who visit the library', 'the books in the library'],
        correct: 0,
        hints: [
          m`The population is the whole group she wants to learn about.`,
          m`She wants to know about every student at the school, not only the ones she asked.`
        ],
        steps: [
          m`She wants to learn about **all** students at the school.`,
          m`The 50 students she asked are the sample.`,
          m`**Answer:** all 640 students at the school`
        ]
      },
      {
        id: 's2-b', section: 's2', type: 'number',
        prompt: m`A park ranger wants to know how many of the 1,800 visitors to a park this month came by bike. She asks 75 visitors at the entrance. How many visitors are in the **sample**?`,
        answer: '75', unit: 'visitors',
        hints: [
          m`The sample is the group that actually answers the question.`,
          m`The 1,800 visitors are the population.`
        ],
        steps: [
          m`Population: all 1,800 visitors this month.`,
          m`Sample: the visitors she asks.`,
          m`**Answer:** 75 visitors`
        ]
      },
      {
        id: 's2-c', section: 's2', type: 'parts',
        prompt: m`A coach wants to know how many hours the 120 players in a soccer league practice each week. He asks 15 players from his own team.`,
        parts: [
          { label: 'A', prompt: m`How many people are in the population?`, type: 'number', answer: '120', unit: 'players' },
          { label: 'B', prompt: m`How many people are in the sample?`, type: 'number', answer: '15', unit: 'players' }
        ],
        hints: [
          m`He wants to learn about the whole league.`,
          m`He only asks some players.`
        ],
        steps: [
          m`Population: all 120 players in the league.`,
          m`Sample: the 15 players he asks.`,
          m`**Answer:** A) 120 $\;$ B) 15`
        ]
      },
      {
        id: 's2-d', section: 's2', type: 'mc',
        prompt: m`A grocery store wants to know how its customers feel about a new self-checkout lane. The manager gives a survey card to every 10th customer for one week. Which statement is true?`,
        options: [
          'The population is all the store’s customers; the sample is every 10th customer that week.',
          'The population is every 10th customer; the sample is all the store’s customers.',
          'The population and the sample are the same group.',
          'The population is the manager; the sample is the customers.'
        ],
        correct: 0,
        hints: [
          m`The population is bigger. The sample is a part of it.`,
          m`Who does the store want to learn about? Who actually gets a card?`
        ],
        steps: [
          m`The store wants to learn about **all** its customers → population.`,
          m`Only every 10th customer that week is asked → sample.`,
          m`**Answer:** the population is all the store’s customers, and the sample is every 10th customer that week.`
        ]
      },

      /* ------------------------------------------------------------------ *
       * 3 · Random and representative samples (Lesson 6-1)
       * ------------------------------------------------------------------ */
      {
        id: 's3-a', section: 's3', type: 'multi',
        prompt: m`A town wants to know whether its residents want a new skate park. A town worker surveys 60 people at the skate shop on Saturday morning. Select **all** the true statements.`,
        options: [
          'The population is all the residents of the town.',
          'The sample is random.',
          'The sample is likely biased toward people who skate.',
          'The sample is representative of the town.',
          'The results could be used to make a valid inference about the whole town.'
        ],
        correct: [0, 2],
        hints: [
          m`Who would be at a skate shop on a Saturday morning?`,
          m`Not every resident had an equal chance of being asked.`
        ],
        steps: [
          m`The town wants to learn about all residents ✓`,
          m`Only people at the skate shop could be asked, so the sample is **not random** ✗`,
          m`People at a skate shop are more likely to want a skate park, so the sample is **biased** ✓`,
          m`A biased sample is not representative, so it cannot support a valid inference about the town ✗ ✗`
        ]
      },
      {
        id: 's3-b', section: 's3', type: 'mc',
        prompt: m`A principal wants to know what all 800 students think about a later start time. Which sample is **most likely** to be representative?`,
        options: [
          'Put every student’s name in a computer and randomly choose 80 names.',
          'Ask the 80 students in the morning chess club.',
          'Ask the first 80 students who arrive at school.',
          'Ask 80 students in the 8th grade only.'
        ],
        correct: 0,
        hints: [
          m`Look for the sample where every student has the same chance of being picked.`,
          m`Early arrivers, one club, or one grade could all think differently from the rest.`
        ],
        steps: [
          m`The chess club, early arrivers and one grade each leave out large parts of the school.`,
          m`Choosing names at random from **all** students gives everyone an equal chance.`,
          m`**Answer:** randomly choose 80 names from all students`
        ]
      },
      {
        id: 's3-c', section: 's3', type: 'multi',
        prompt: m`A science teacher wants to know the favorite school subject of the 7th graders. Select **all** the samples that are random.`,
        options: [
          'Number all the 7th graders and use a random number generator to pick 40 of them.',
          'Ask the 40 students who stay after school for science club.',
          'Draw 40 names out of a hat holding every 7th grader’s name.',
          'Ask 40 students in her own science classes who raise their hands.',
          'Ask every 5th student on an alphabetical list of all 7th graders.'
        ],
        correct: [0, 2, 4],
        hints: [
          m`In a random sample, the choice does not depend on who the student is or what the student likes.`,
          m`Science club members and volunteers might favor science.`
        ],
        steps: [
          m`A random number generator and names from a hat give every 7th grader the same chance ✓ ✓`,
          m`Every 5th name on a list of **all** 7th graders is a systematic random sample ✓`,
          m`Science club members and students who raise their hands are chosen because of who they are ✗ ✗`
        ]
      },
      {
        id: 's3-d', section: 's3', type: 'mc',
        prompt: m`A cereal company wants to know which new flavor adults in the city prefer. It surveys 200 adults chosen at random from the city’s phone list. Is the sample likely to be representative?`,
        options: [
          'Yes. The adults were chosen at random from the population.',
          'No. 200 adults is too few to be a sample.',
          'No. The company should only ask people who already buy its cereal.',
          'No. A sample can never represent a population.'
        ],
        correct: 0,
        hints: [
          m`Was every adult in the city equally likely to be picked?`,
          m`A random sample of a reasonable size is usually representative.`
        ],
        steps: [
          m`The population is adults in the city.`,
          m`The 200 adults were picked at random from that population.`,
          m`**Answer:** Yes, the sample is likely representative.`
        ]
      },

      /* ------------------------------------------------------------------ *
       * 4 · Estimate from a sample (Lesson 6-2)
       * ------------------------------------------------------------------ */
      {
        id: 's4-a', section: 's4', type: 'number',
        prompt: m`In a random sample of 40 students at a school, 12 students walk to school. There are 600 students at the school. Estimate how many students walk to school.`,
        answer: '180', unit: 'students',
        hints: [
          m`Write the sample fraction: $\frac{12}{40}$.`,
          m`Set up a proportion: $\frac{12}{40} = \frac{x}{600}$.`
        ],
        steps: [
          m`$\frac{12}{40} = \frac{x}{600}$`,
          m`$600 \div 40 = 15$, so multiply the top and bottom by 15.`,
          m`$x = 12 \times 15 = 180$`,
          m`**Answer:** about 180 students`
        ]
      },
      {
        id: 's4-b', section: 's4', type: 'number',
        prompt: m`A factory checks a random sample of 250 light bulbs and finds 4 broken ones. Estimate how many broken bulbs there are in a shipment of 5,000 bulbs.`,
        answer: '80', unit: 'bulbs',
        hints: [
          m`The sample fraction is $\frac{4}{250}$.`,
          m`How many times bigger is 5,000 than 250?`
        ],
        steps: [
          m`$\frac{4}{250} = \frac{x}{5{,}000}$`,
          m`$5{,}000 \div 250 = 20$`,
          m`$x = 4 \times 20 = 80$`,
          m`**Answer:** about 80 broken bulbs`
        ]
      },
      {
        id: 's4-c', section: 's4', type: 'number',
        prompt: m`To estimate the number of fish in a pond, a biologist catches, tags and releases 60 fish. Later she catches 50 fish, and 10 of them have tags. Estimate the number of fish in the pond.`,
        answer: '300', unit: 'fish',
        hints: [
          m`In the second catch, $\frac{10}{50}$ of the fish are tagged.`,
          m`The 60 tagged fish should be about the same fraction of **all** the fish: $\frac{10}{50} = \frac{60}{x}$.`
        ],
        steps: [
          m`$\frac{10}{50} = \frac{1}{5}$ of the fish caught are tagged.`,
          m`So the 60 tagged fish are about $\frac{1}{5}$ of the pond: $\frac{1}{5} = \frac{60}{x}$.`,
          m`$x = 60 \times 5 = 300$`,
          m`**Answer:** about 300 fish`
        ]
      },
      {
        id: 's4-d', section: 's4', type: 'parts',
        prompt: m`In a random sample of 80 voters, 48 plan to vote yes on a new library. The town has 9,000 voters.`,
        parts: [
          { label: 'A', prompt: m`What percent of the sample plans to vote yes?`, type: 'number', answer: '60', unit: '%' },
          { label: 'B', prompt: m`Estimate how many of the town’s voters plan to vote yes.`, type: 'number', answer: '5400', unit: 'voters' }
        ],
        hints: [
          m`Percent: $\frac{48}{80} = \frac{?}{100}$.`,
          m`Take that percent of 9,000.`
        ],
        steps: [
          m`$\frac{48}{80} = 0.6 = 60\%$`,
          m`$60\%$ of $9{,}000 = 0.6 \times 9{,}000 = 5{,}400$`,
          m`**Answer:** A) 60% $\;$ B) about 5,400 voters`
        ]
      },

      /* ------------------------------------------------------------------ *
       * 5 · Draw inferences from data (Lesson 6-2)
       * ------------------------------------------------------------------ */
      {
        id: 's5-a', section: 's5', type: 'number',
        prompt: m`The dot plot shows how many pets each student owns in a random sample of 20 students. There are 300 students at the school. Estimate how many students at the school own **exactly 1** pet.`,
        image: img('pets', PETS),
        answer: '105', unit: 'students',
        hints: [
          m`Count the dots above 1. That is how many students in the sample own exactly 1 pet.`,
          m`Use $\frac{\text{dots above 1}}{20} = \frac{x}{300}$.`
        ],
        steps: [
          m`There are 7 dots above 1, so $\frac{7}{20}$ of the sample own exactly 1 pet.`,
          m`$300 \div 20 = 15$`,
          m`$x = 7 \times 15 = 105$`,
          m`**Answer:** about 105 students`
        ]
      },
      {
        id: 's5-b', section: 's5', type: 'mc',
        prompt: m`Use the same dot plot of pets owned by a random sample of 20 students. Which inference is valid?`,
        image: img('pets', PETS),
        options: [
          'Most students at the school own 1 pet or fewer.',
          'Most students at the school own 3 or more pets.',
          'No student at the school owns more than 4 pets.',
          'Exactly 6 students at the school own no pets.'
        ],
        correct: 0,
        hints: [
          m`Count the dots at 0 and 1. Is that more than half of 20?`,
          m`An inference is about the whole school, so it should use words like "most," not exact counts.`
        ],
        steps: [
          m`0 or 1 pet: $6 + 7 = 13$ out of 20, which is more than half ✓`,
          m`3 or more pets: $2 + 1 = 3$ out of 20, not most ✗`,
          m`The sample cannot prove that **no** student has 5 pets, and 6 is a count from the sample, not the school ✗`,
          m`**Answer:** Most students at the school own 1 pet or fewer.`
        ]
      },
      {
        id: 's5-c', section: 's5', type: 'number',
        prompt: m`The dot plot shows the hours of sleep on a school night for a random sample of 20 students. There are 400 students at the school. Estimate how many students sleep **9 or more** hours.`,
        image: img('sleep', SLEEP),
        answer: '220', unit: 'students',
        hints: [
          m`Count the dots at 9 and at 10.`,
          m`Use $\frac{\text{count}}{20} = \frac{x}{400}$.`
        ],
        steps: [
          m`9 hours: 8 dots. 10 hours: 3 dots. Total: 11 of 20.`,
          m`$400 \div 20 = 20$`,
          m`$x = 11 \times 20 = 220$`,
          m`**Answer:** about 220 students`
        ]
      },
      {
        id: 's5-d', section: 's5', type: 'mc',
        prompt: m`Use the same dot plot of hours of sleep for 20 students. Which inference is valid?`,
        image: img('sleep', SLEEP),
        options: [
          'Most students at the school sleep at least 8 hours on a school night.',
          'Most students at the school sleep 7 hours or less.',
          'Every student at the school sleeps 7 to 10 hours.',
          'More students sleep 10 hours than 8 hours.'
        ],
        correct: 0,
        hints: [
          m`Count the dots at 8, 9 and 10.`,
          m`A sample cannot tell you about **every** student.`
        ],
        steps: [
          m`At least 8 hours: $6 + 8 + 3 = 17$ out of 20 ✓`,
          m`7 hours or less: only 3 of 20 ✗`,
          m`"Every student" is too strong for a sample ✗`,
          m`10 hours has 3 dots and 8 hours has 6 dots ✗`,
          m`**Answer:** Most students sleep at least 8 hours.`
        ]
      },

      /* ------------------------------------------------------------------ *
       * 6 · Does the inference reach that far? (Lessons 6-1 and 6-2)
       * ------------------------------------------------------------------ */
      {
        id: 's6-a', section: 's6', type: 'mc',
        prompt: m`A random sample of students at Pine Middle School shows that 70% of them like basketball best. Can this sample be used to make a valid inference about the favorite sport of **all adults in the state**?`,
        options: [
          'No. Middle school students do not represent all adults in the state.',
          'Yes. The sample was random, so it works for any population.',
          'Yes. 70% is more than half.',
          'No. Random samples never give valid inferences.'
        ],
        correct: 0,
        hints: [
          m`What population was the sample taken from?`,
          m`A sample can only stand for the population it was chosen from.`
        ],
        steps: [
          m`The sample was random **among students at Pine Middle School**.`,
          m`Adults in the state are a different population, and they may like different sports.`,
          m`**Answer:** No, the sample does not represent all adults in the state.`
        ]
      },
      {
        id: 's6-b', section: 's6', type: 'mc',
        prompt: m`A random sample of 7th graders at a school shows that most 7th graders bring lunch from home. For which population is this a valid inference?`,
        options: [
          'the 7th graders at that school',
          'all students in the country',
          'the teachers at that school',
          'all 7th graders in the world'
        ],
        correct: 0,
        hints: [
          m`Who could have been chosen for the sample?`,
          m`The inference is valid for the group the sample was chosen from.`
        ],
        steps: [
          m`The sample was chosen at random from the 7th graders at that school.`,
          m`So it represents that group, and only that group.`,
          m`**Answer:** the 7th graders at that school`
        ]
      },
      {
        id: 's6-c', section: 's6', type: 'multi',
        prompt: m`A city randomly chooses 300 residents and finds that 64% of them recycle every week. Select **all** the valid inferences.`,
        options: [
          'About 64% of the city’s residents recycle every week.',
          'More than half of the city’s residents probably recycle every week.',
          'Exactly 192 residents in the city recycle every week.',
          'About 64% of people in every city recycle every week.',
          'Fewer than half of the city’s residents probably do not recycle every week.'
        ],
        correct: [0, 1, 4],
        hints: [
          m`A valid inference talks about the city that was sampled and uses "about" or "probably."`,
          m`If about 64% recycle, about 36% do not.`
        ],
        steps: [
          m`"About 64%" and "more than half" describe the sampled city ✓ ✓`,
          m`$100\% - 64\% = 36\%$ do not recycle, which is fewer than half ✓`,
          m`192 is 64% of the **sample**, not the city ✗`,
          m`Other cities are a different population ✗`
        ]
      },
      {
        id: 's6-d', section: 's6', type: 'mc',
        prompt: m`Mia surveys the 30 people in her family reunion and finds that 20 of them have been to the beach this year. She says, "About two-thirds of the people in our country have been to the beach this year." Why is her inference **not** valid?`,
        options: [
          'Her family is not a random, representative sample of people in the country.',
          'Two-thirds is not the correct fraction for 20 out of 30.',
          'A sample must have more than 30 people to be a sample.',
          'Her inference is valid.'
        ],
        correct: 0,
        hints: [
          m`Check the fraction first: $\frac{20}{30}$ simplifies to what?`,
          m`Could every person in the country have been chosen for her sample?`
        ],
        steps: [
          m`$\frac{20}{30} = \frac{2}{3}$, so her fraction is right.`,
          m`But only her family could be in the sample. Families often live in the same place and do the same things.`,
          m`**Answer:** her family is not a representative sample of the country.`
        ]
      }
    ],

    twins: {
      's1-a': {
        type: 'mc',
        prompt: m`Which word describes a sample in which every member of the population has the same chance of being chosen?`,
        options: ['random', 'biased', 'population', 'inference'],
        correct: 0,
        hints: [m`Think of drawing names from a hat.`, m`No one is more likely to be picked than anyone else.`],
        steps: [m`Equal chance for everyone means chance alone decides.`, m`**Answer:** random`]
      },
      's1-b': {
        type: 'parts',
        prompt: m`A chef tastes one spoonful of a big pot of chili to check the flavor.`,
        parts: [
          { label: 'A', prompt: m`The whole pot of chili is like the ______.`, type: 'word', accept: ['population', 'the population'] },
          { label: 'B', prompt: m`The spoonful is like the ______.`, type: 'word', accept: ['sample', 'the sample'] }
        ],
        hints: [m`The whole thing you want to know about is the population.`, m`The part you check is the sample.`],
        steps: [m`Whole pot → **population**.`, m`One spoonful → **sample**.`]
      },
      's1-c': {
        type: 'mc',
        prompt: m`Which sample is biased?`,
        options: [
          'A survey about favorite sports given only at a football game',
          'A survey given to students whose names were drawn from a hat',
          'A survey given to every 10th name on a list of all members',
          'A survey given to people chosen by a random number generator'
        ],
        correct: 0,
        hints: [m`A biased sample favors one part of the population.`, m`Who goes to a football game?`],
        steps: [m`People at a football game are more likely to pick football.`, m`The other three give everyone an equal chance.`, m`**Answer:** the survey at the football game`]
      },
      's1-d': {
        type: 'mc',
        prompt: m`What is a **valid inference**?`,
        options: [
          'A conclusion about a population based on a representative sample',
          'A guess made without any data',
          'A list of every member of a population',
          'A survey question'
        ],
        correct: 0,
        hints: [m`An inference is a conclusion from data.`, m`Valid means it can be trusted.`],
        steps: [m`A conclusion is valid when the sample represents the population.`, m`**Answer:** a conclusion about a population based on a representative sample`]
      },
      's2-a': {
        type: 'mc',
        prompt: m`A cafeteria manager wants to know which lunch the 900 students at her school like best. She asks 60 students in the lunch line. What is the **sample**?`,
        options: ['the 60 students she asked', 'all 900 students', 'the lunch menu', 'the cafeteria workers'],
        correct: 0,
        hints: [m`The sample is the group that answers.`, m`The 900 students are the population.`],
        steps: [m`Population: all 900 students.`, m`Sample: the 60 students in the lunch line.`, m`**Answer:** the 60 students she asked`]
      },
      's2-b': {
        type: 'number',
        prompt: m`A museum wants to know how the 2,400 people who visited last week liked a new exhibit. It sends a survey to 120 of those visitors. How many people are in the **population**?`,
        answer: '2400', unit: 'people',
        hints: [m`The population is everyone the museum wants to learn about.`, m`The 120 visitors are the sample.`],
        steps: [m`Population: all visitors last week.`, m`**Answer:** 2,400 people`]
      },
      's2-c': {
        type: 'parts',
        prompt: m`A band director wants to know how long the 90 band members practice each week. She asks 12 of them.`,
        parts: [
          { label: 'A', prompt: m`How many people are in the population?`, type: 'number', answer: '90', unit: 'members' },
          { label: 'B', prompt: m`How many people are in the sample?`, type: 'number', answer: '12', unit: 'members' }
        ],
        hints: [m`Population: the whole band.`, m`Sample: the members she asks.`],
        steps: [m`Population: 90 band members.`, m`Sample: 12 band members.`]
      },
      's2-d': {
        type: 'mc',
        prompt: m`A phone company wants to know whether its 50,000 customers are happy with their service. It calls 500 customers chosen at random. Which statement is true?`,
        options: [
          'The population is the 50,000 customers; the sample is the 500 customers called.',
          'The population is the 500 customers called; the sample is the 50,000 customers.',
          'The population is the phone company; the sample is its customers.',
          'There is no sample because every customer is asked.'
        ],
        correct: 0,
        hints: [m`The population is the larger group.`, m`The sample is the group that is actually asked.`],
        steps: [m`All 50,000 customers → population.`, m`500 customers called → sample.`, m`**Answer:** the population is the 50,000 customers, and the sample is the 500 customers called.`]
      },
      's3-a': {
        type: 'multi',
        prompt: m`A city wants to know how residents feel about adding bike lanes. A worker surveys 50 people at a bike race. Select **all** the true statements.`,
        options: [
          'The population is the residents of the city.',
          'The sample is random.',
          'The sample is likely biased in favor of bike lanes.',
          'The sample represents all residents.',
          'The survey cannot support a valid inference about the city.'
        ],
        correct: [0, 2, 4],
        hints: [m`Who goes to a bike race?`, m`A biased sample cannot support a valid inference about the population.`],
        steps: [m`The city wants to learn about all residents ✓`, m`Only people at the race could be asked, so it is not random ✗ and not representative ✗`, m`Race fans probably like bike lanes, so the sample is biased ✓, and it cannot support a valid inference ✓`]
      },
      's3-b': {
        type: 'mc',
        prompt: m`A gym wants to know what its 2,000 members think about new hours. Which sample is **most likely** to be representative?`,
        options: [
          'Randomly select 100 members from the gym’s list of all members.',
          'Ask the 100 members who come at 5 a.m.',
          'Ask 100 members in the weekend yoga class.',
          'Ask the gym’s 100 newest members.'
        ],
        correct: 0,
        hints: [m`Which choice gives every member an equal chance?`, m`Early birds, yoga students and new members may think differently from others.`],
        steps: [m`Only the random choice from the full list gives every member an equal chance.`, m`**Answer:** randomly select 100 members from the list`]
      },
      's3-c': {
        type: 'multi',
        prompt: m`A coach wants to know what the 6th graders think of a new gym class game. Select **all** the samples that are random.`,
        options: [
          'Pick 30 names from a bag holding every 6th grader’s name.',
          'Ask the 30 students on the school’s basketball team.',
          'Use a computer to randomly choose 30 students from the 6th grade list.',
          'Ask 30 students who say they love gym class.',
          'Ask every 4th student on an alphabetical list of all 6th graders.'
        ],
        correct: [0, 2, 4],
        hints: [m`Random means chance decides, not who the student is.`, m`Athletes and gym lovers might like the game more than others.`],
        steps: [m`Names from a bag, a random computer pick and every 4th name on a full list are random ✓ ✓ ✓`, m`The basketball team and students who love gym are chosen because of who they are ✗ ✗`]
      },
      's3-d': {
        type: 'mc',
        prompt: m`A newspaper wants to know whether people in the county support a new road. It surveys only people who call in to its radio show. Is the sample likely to be representative?`,
        options: [
          'No. Only people who listen to the show and choose to call are included.',
          'Yes. Anyone in the county could call.',
          'Yes. People who call care about the road.',
          'No. A sample must include everyone in the county.'
        ],
        correct: 0,
        hints: [m`Who chooses to be in the sample?`, m`People who volunteer often have strong opinions.`],
        steps: [m`Callers chose themselves, and they listen to that one show.`, m`So the sample is biased and not representative.`, m`**Answer:** No`]
      },
      's4-a': {
        type: 'number',
        prompt: m`In a random sample of 50 students at a school, 18 students ride the bus. There are 750 students at the school. Estimate how many students ride the bus.`,
        answer: '270', unit: 'students',
        hints: [m`Use $\frac{18}{50} = \frac{x}{750}$.`, m`$750 \div 50 = 15$`],
        steps: [m`$\frac{18}{50} = \frac{x}{750}$`, m`$x = 18 \times 15 = 270$`, m`**Answer:** about 270 students`]
      },
      's4-b': {
        type: 'number',
        prompt: m`A bakery checks a random sample of 120 muffins and finds 3 that are burnt. Estimate how many burnt muffins there are in a batch of 2,400 muffins.`,
        answer: '60', unit: 'muffins',
        hints: [m`Use $\frac{3}{120} = \frac{x}{2{,}400}$.`, m`$2{,}400 \div 120 = 20$`],
        steps: [m`$\frac{3}{120} = \frac{x}{2{,}400}$`, m`$x = 3 \times 20 = 60$`, m`**Answer:** about 60 burnt muffins`]
      },
      's4-c': {
        type: 'number',
        prompt: m`A ranger tags and releases 40 deer. Later, she spots 30 deer, and 6 of them have tags. Estimate the number of deer in the forest.`,
        answer: '200', unit: 'deer',
        hints: [m`$\frac{6}{30} = \frac{1}{5}$ of the deer spotted have tags.`, m`Use $\frac{1}{5} = \frac{40}{x}$.`],
        steps: [m`$\frac{6}{30} = \frac{1}{5}$`, m`$\frac{1}{5} = \frac{40}{x}$, so $x = 40 \times 5 = 200$`, m`**Answer:** about 200 deer`]
      },
      's4-d': {
        type: 'parts',
        prompt: m`In a random sample of 60 shoppers, 45 say they use reusable bags. The town has 8,000 shoppers.`,
        parts: [
          { label: 'A', prompt: m`What percent of the sample uses reusable bags?`, type: 'number', answer: '75', unit: '%' },
          { label: 'B', prompt: m`Estimate how many of the town’s shoppers use reusable bags.`, type: 'number', answer: '6000', unit: 'shoppers' }
        ],
        hints: [m`$\frac{45}{60} = \frac{?}{100}$`, m`Take that percent of 8,000.`],
        steps: [m`$\frac{45}{60} = 0.75 = 75\%$`, m`$0.75 \times 8{,}000 = 6{,}000$`, m`**Answer:** A) 75% $\;$ B) about 6,000 shoppers`]
      },
      's5-a': {
        type: 'number',
        prompt: m`The dot plot shows how many pets each student owns in a random sample of 20 students. There are 300 students at the school. Estimate how many students at the school own **exactly 1** pet.`,
        image: img('pets-2', PETS2),
        answer: '120', unit: 'students',
        hints: [m`Count the dots above 1.`, m`Use $\frac{\text{dots}}{20} = \frac{x}{300}$.`],
        steps: [m`8 dots above 1, so $\frac{8}{20}$.`, m`$300 \div 20 = 15$, and $8 \times 15 = 120$`, m`**Answer:** about 120 students`]
      },
      's5-b': {
        type: 'mc',
        prompt: m`Use the dot plot of pets owned by a random sample of 20 students. Which inference is valid?`,
        image: img('pets-2', PETS2),
        options: [
          'Most students at the school own 1 or 2 pets.',
          'Most students at the school own no pets.',
          'Exactly 4 students at the school own no pets.',
          'No student at the school owns 5 pets.'
        ],
        correct: 0,
        hints: [m`Count the dots at 1 and 2.`, m`Exact counts and "no student" are too strong for a sample.`],
        steps: [m`1 or 2 pets: $8 + 5 = 13$ of 20, more than half ✓`, m`No pets: 4 of 20, not most ✗`, m`The last two use exact facts the sample cannot prove ✗`, m`**Answer:** Most students own 1 or 2 pets.`]
      },
      's5-c': {
        type: 'number',
        prompt: m`The dot plot shows the hours of sleep on a school night for a random sample of 20 students. There are 400 students at the school. Estimate how many students sleep **9 or more** hours.`,
        image: img('sleep-2', SLEEP2),
        answer: '140', unit: 'students',
        hints: [m`Count the dots at 9 and 10.`, m`Use $\frac{\text{count}}{20} = \frac{x}{400}$.`],
        steps: [m`9 hours: 5 dots. 10 hours: 2 dots. Total: 7 of 20.`, m`$400 \div 20 = 20$, and $7 \times 20 = 140$`, m`**Answer:** about 140 students`]
      },
      's5-d': {
        type: 'mc',
        prompt: m`Use the dot plot of hours of sleep for 20 students. Which inference is valid?`,
        image: img('sleep-2', SLEEP2),
        options: [
          'Most students at the school sleep 8 hours or less on a school night.',
          'Most students at the school sleep 10 hours.',
          'Every student at the school sleeps at least 7 hours.',
          'More students sleep 9 hours than 8 hours.'
        ],
        correct: 0,
        hints: [m`Count the dots at 7 and 8.`, m`"Every student" is too strong for a sample.`],
        steps: [m`8 hours or less: $4 + 9 = 13$ of 20 ✓`, m`10 hours: 2 of 20 ✗`, m`9 hours has 5 dots, fewer than the 9 dots at 8 ✗`, m`**Answer:** Most students sleep 8 hours or less.`]
      },
      's6-a': {
        type: 'mc',
        prompt: m`A random sample of members of a chess club shows that 80% of them play chess online. Can this sample be used to make a valid inference about **all students** at the school?`,
        options: [
          'No. Chess club members do not represent all students.',
          'Yes. The sample was random.',
          'Yes. 80% is a large percent.',
          'No. Samples can never be used to make inferences.'
        ],
        correct: 0,
        hints: [m`Which population was the sample chosen from?`, m`Chess club members probably play more chess than other students.`],
        steps: [m`The sample represents chess club members only.`, m`All students at the school are a different population.`, m`**Answer:** No`]
      },
      's6-b': {
        type: 'mc',
        prompt: m`A random sample of customers at a pet store shows that most of them own a dog. For which population is this a valid inference?`,
        options: [
          'customers of that pet store',
          'all people in the state',
          'all students at a nearby school',
          'people who do not own pets'
        ],
        correct: 0,
        hints: [m`Who could have been chosen?`, m`People at a pet store are more likely to own pets than other people.`],
        steps: [m`The sample was chosen from that store’s customers.`, m`**Answer:** customers of that pet store`]
      },
      's6-c': {
        type: 'multi',
        prompt: m`A school randomly chooses 200 of its students and finds that 30% of them play an instrument. Select **all** the valid inferences.`,
        options: [
          'About 30% of the school’s students play an instrument.',
          'Most of the school’s students probably do not play an instrument.',
          'Exactly 60 students at the school play an instrument.',
          'About 30% of all people in the country play an instrument.',
          'About 70% of the school’s students do not play an instrument.'
        ],
        correct: [0, 1, 4],
        hints: [m`Valid inferences talk about the school and use "about."`, m`$100\% - 30\% = 70\%$`],
        steps: [m`"About 30%" ✓, "most probably do not" ✓ and "about 70% do not" ✓ all describe the school.`, m`60 is 30% of the **sample**, not the school ✗`, m`The country is a different population ✗`]
      },
      's6-d': {
        type: 'mc',
        prompt: m`Leo asks the 25 players on his baseball team, and 20 of them say baseball is their favorite sport. He says, "80% of the students at my school like baseball best." Why is his inference **not** valid?`,
        options: [
          'His team is not a representative sample of the students at his school.',
          '20 out of 25 is not 80%.',
          'A sample needs at least 100 people.',
          'His inference is valid.'
        ],
        correct: 0,
        hints: [m`Check: $\frac{20}{25} = ?\%$`, m`Would baseball players be more likely to like baseball?`],
        steps: [m`$\frac{20}{25} = 80\%$, so the math is right.`, m`But baseball players favor baseball, so the sample is biased.`, m`**Answer:** his team is not representative of the school.`]
      }
    }
  });
})();
