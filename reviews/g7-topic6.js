/*
 * Grade 7 · Topic 6 Test Review — Use Sampling to Draw Inferences About Populations (Lessons 6-1 to 6-4)
 *
 * The sections follow the question types on the Topic 6 Assessment, in test order.
 * The problems come from Lessons 6-1 to 6-4 (not from the test itself).
 * Box plots and dot plots are pictures in assets/img/g7-topic6/ (made by a small script, so they are exact).
 *
 * Text rules:  $...$ is math,  \$ is a dollar sign,  **bold**,  a blank line starts a new paragraph.
 */
(function () {
  var m = String.raw;
  var img = function (name, alt) { return { src: 'assets/img/g7-topic6/' + name + '.svg', alt: alt }; };

  var BOX1 = 'Box plots of hours of practice per week. Band A: minimum 2, first quartile 4, median 6, third quartile 8, maximum 10. Band B: minimum 4, first quartile 7, median 9, third quartile 10, maximum 12.';
  var BOX1T = 'Box plots of minutes of screen time per day. Class 1: minimum 30, first quartile 45, median 60, third quartile 75, maximum 90. Class 2: minimum 20, first quartile 30, median 40, third quartile 50, maximum 70.';
  var BOX2 = 'Box plots of plant growth in centimeters. Food X: minimum 10, first quartile 14, median 16, third quartile 18, maximum 22. Food Y: minimum 8, first quartile 11, median 17, third quartile 23, maximum 26.';
  var BOX2T = 'Box plots of test scores. Class R: minimum 60, first quartile 70, median 75, third quartile 85, maximum 95. Class S: minimum 65, first quartile 72, median 76, third quartile 78, maximum 88.';
  var BOX3 = 'Box plots of commute time in minutes. Town P: minimum 10, first quartile 15, median 20, third quartile 25, maximum 30. Town Q: minimum 20, first quartile 25, median 30, third quartile 35, maximum 40.';
  var BOX3T = 'Box plots of wait time in minutes. Clinic M: minimum 5, first quartile 10, median 15, third quartile 20, maximum 25. Clinic N: minimum 10, first quartile 15, median 20, third quartile 25, maximum 30.';
  var DOT1 = 'Two dot plots of goals per game, 10 games each. Season 1: one dot at 0, two at 1, four at 2, two at 3, one at 4. Season 2: one dot at 2, three at 3, three at 4, two at 5, one at 7.';
  var DOT1T = 'Two dot plots of points per game, 10 games each. Player 1: one dot at 4, two at 5, four at 6, two at 7, one at 8. Player 2: one dot at 8, two at 9, four at 10, two at 11, one at 12.';
  var DOT2 = 'Two dot plots of books read this summer, 8 students each. Group A: one dot at 1, two at 2, three at 3, one at 4, one at 6. Group B: one dot at 2, two at 4, two at 5, two at 6, one at 8.';
  var DOT2T = 'Two dot plots of hours volunteered, 8 students each. Club C: one dot at 2, two at 3, three at 4, one at 5, one at 7. Club D: one dot at 5, two at 6, two at 7, two at 8, one at 9.';

  WDMS.registerReview({
    id: 'g7-topic6',
    grade: 7,
    assessment: 'test',
    learning: true,
    title: 'Topic 6 Test Review',
    subtitle: 'Sampling and Inferences About Populations',

    sections: [
      { id: 's1', title: 'Compare means', lesson: '6-4', blurb: 'Find each mean, then compare the groups.' },
      { id: 's2', title: 'Predict from a sample', lesson: '6-2', blurb: 'Use the sample fraction to estimate for the population.' },
      { id: 's3', title: 'Will the survey give a valid inference?', lesson: '6-1', blurb: 'Look for a random, representative sample.' },
      { id: 's4', title: 'Box plots: center and spread', lesson: '6-3', blurb: 'Compare medians and interquartile ranges.' },
      { id: 's5', title: 'Dot plots: compare the means', lesson: '6-4', blurb: 'Find each mean and make a comparative inference.' },
      { id: 's6', title: 'Representative samples', lesson: '6-1', blurb: 'Pick every sample that fairly stands for the population.' },
      { id: 's7', title: 'Center or variability?', lesson: '6-3 and 6-4', blurb: 'Sort the measures: mean, median, mode, range, IQR and MAD.' },
      { id: 's8', title: 'Which group is more consistent?', lesson: '6-3 and 6-4', blurb: 'Use center to compare size and IQR or MAD to compare spread.' }
    ],

    problems: [
      /* ------------------------------------------------------------------ *
       * 1 · Compare means (Lesson 6-4)
       * ------------------------------------------------------------------ */
      {
        id: 's1-a', section: 's1', type: 'number',
        prompt: m`Ana timed 5 laps around the track in seconds: $62, 58, 65, 60, 55$. What is her mean lap time?`,
        answer: '60', unit: 'seconds',
        hints: [m`Add the 5 times.`, m`Divide the sum by 5.`],
        steps: [m`Sum: $62 + 58 + 65 + 60 + 55 = 300$`, m`Mean: $300 \div 5 = 60$ seconds`]
      },
      {
        id: 's1-b', section: 's1', type: 'mc',
        prompt: m`Three runners timed their laps in seconds. Which runner has the **fastest** (lowest) mean time?`,
        table: { headers: ['Runner', 'Lap times (seconds)'], rows: [['Ben', '70, 74, 72, 68'], ['Cara', '66, 71, 69, 70'], ['Dev', '73, 65, 70, 72']] },
        options: ['Ben', 'Cara', 'Dev', 'They are all the same.'],
        correct: 1,
        hints: [m`Find the mean for each runner: add the 4 times and divide by 4.`, m`The fastest runner has the **smallest** mean time.`],
        steps: [
          m`Ben: $(70 + 74 + 72 + 68) \div 4 = 284 \div 4 = 71$`,
          m`Cara: $(66 + 71 + 69 + 70) \div 4 = 276 \div 4 = 69$`,
          m`Dev: $(73 + 65 + 70 + 72) \div 4 = 280 \div 4 = 70$`,
          m`**Answer:** Cara (69 seconds is the lowest mean)`
        ]
      },
      {
        id: 's1-c', section: 's1', type: 'parts',
        prompt: m`Two random samples of 6 apples were weighed in ounces.` + '\n\n' + m`Orchard 1: $6, 7, 5, 8, 6, 4$` + '\n\n' + m`Orchard 2: $8, 7, 9, 6, 8, 10$`,
        parts: [
          { label: 'A', prompt: m`Mean weight for Orchard 1:`, type: 'number', answer: '6', unit: 'ounces' },
          { label: 'B', prompt: m`Mean weight for Orchard 2:`, type: 'number', answer: '8', unit: 'ounces' },
          { label: 'C', prompt: m`Which inference is supported?`, type: 'mc', options: ['Apples from Orchard 2 generally weigh more.', 'Apples from Orchard 1 generally weigh more.', 'Every apple from Orchard 2 weighs more than every apple from Orchard 1.'], correct: 0 }
        ],
        hints: [m`Add the 6 weights for each orchard and divide by 6.`, m`Compare the means. An inference says "generally," not "every."`],
        steps: [
          m`Orchard 1: $36 \div 6 = 6$ ounces`,
          m`Orchard 2: $48 \div 6 = 8$ ounces`,
          m`$8 > 6$, so Orchard 2 apples **generally** weigh more. (Some Orchard 1 apples, like the 8-ounce one, weigh more than some Orchard 2 apples.)`
        ]
      },
      {
        id: 's1-d', section: 's1', type: 'number',
        prompt: m`The mean height of a random sample of sunflowers from Field A is 64 inches. The heights from Field B are $70, 72, 68, 74, 66$ inches. How many inches greater is the mean of Field B than the mean of Field A?`,
        answer: '6', unit: 'inches',
        hints: [m`First find the mean of Field B.`, m`Subtract: Field B mean $-$ 64.`],
        steps: [m`Field B: $(70 + 72 + 68 + 74 + 66) \div 5 = 350 \div 5 = 70$`, m`$70 - 64 = 6$ inches`]
      },

      /* ------------------------------------------------------------------ *
       * 2 · Predict from a sample (Lesson 6-2)
       * ------------------------------------------------------------------ */
      {
        id: 's2-a', section: 's2', type: 'number',
        prompt: m`In a random sample of 50 students, 9 said their favorite season is spring. Predict how many of the 450 students at the school would say spring.`,
        answer: '81', unit: 'students',
        hints: [m`Use $\frac{9}{50} = \frac{x}{450}$.`, m`$450 \div 50 = 9$`],
        steps: [m`$\frac{9}{50} = \frac{x}{450}$`, m`$450 \div 50 = 9$, so $x = 9 \times 9 = 81$`, m`**Answer:** about 81 students`]
      },
      {
        id: 's2-b', section: 's2', type: 'number',
        prompt: m`A quality checker finds 3 scratched phones in a random sample of 80. Predict how many scratched phones there are in a shipment of 2,000.`,
        answer: '75', unit: 'phones',
        hints: [m`Use $\frac{3}{80} = \frac{x}{2{,}000}$.`, m`$2{,}000 \div 80 = 25$`],
        steps: [m`$\frac{3}{80} = \frac{x}{2{,}000}$`, m`$x = 3 \times 25 = 75$`, m`**Answer:** about 75 phones`]
      },
      {
        id: 's2-c', section: 's2', type: 'number',
        prompt: m`In a random sample of 120 voters, 54 support a new bike path. About how many of the town’s 6,000 voters would you predict **do not** support it?`,
        answer: '3300', unit: 'voters',
        hints: [m`In the sample, $120 - 54 = 66$ do not support it.`, m`Use $\frac{66}{120} = \frac{x}{6{,}000}$.`],
        steps: [m`Do not support: $120 - 54 = 66$ of 120`, m`$6{,}000 \div 120 = 50$`, m`$x = 66 \times 50 = 3{,}300$ voters`]
      },
      {
        id: 's2-d', section: 's2', type: 'mc',
        prompt: m`In a random sample of 30 students, 12 bring lunch from home. Lea predicts that 200 of the 500 students at the school bring lunch. Is her prediction reasonable?`,
        options: [
          m`Yes, because $\frac{12}{30} = \frac{200}{500}$.`,
          m`No, because 200 is much more than 12.`,
          m`No, because she should have predicted 120.`,
          m`Yes, because $500 - 200 = 300$.`
        ],
        correct: 0,
        hints: [m`Simplify $\frac{12}{30}$ and $\frac{200}{500}$.`, m`If the fractions are equal, the prediction matches the sample.`],
        steps: [m`$\frac{12}{30} = \frac{2}{5}$ and $\frac{200}{500} = \frac{2}{5}$`, m`The fractions are equal, so her prediction is reasonable.`]
      },

      /* ------------------------------------------------------------------ *
       * 3 · Will the survey give a valid inference? (Lesson 6-1)
       * ------------------------------------------------------------------ */
      {
        id: 's3-a', section: 's3', type: 'mc',
        prompt: m`A library wants to know how often town residents read for fun. It surveys people as they check out books at the library. Will the survey support a valid inference about all town residents?`,
        options: [
          'No. People at the library probably read more than other residents.',
          'Yes. Everyone in town has a library card.',
          'Yes. Libraries are the best place to ask about reading.',
          'No. A survey can never support an inference.'
        ],
        correct: 0,
        hints: [m`Who is in the sample? Who is left out?`, m`Is the sample likely to look like the whole town?`],
        steps: [m`Only people checking out books are asked.`, m`They probably read more than most residents, so the sample is biased.`, m`**Answer:** No, the sample is not representative.`]
      },
      {
        id: 's3-b', section: 's3', type: 'mc',
        prompt: m`A city wants to know how residents get to work. A computer randomly selects 400 addresses from the list of all homes in the city, and one adult at each home is surveyed. Will the survey support a valid inference?`,
        options: [
          'Yes. The sample is random and is chosen from the whole city.',
          'No. 400 homes is too few.',
          'No. Only adults are surveyed.',
          'Yes. Any survey of 400 people is valid.'
        ],
        correct: 0,
        hints: [m`Was every home equally likely to be chosen?`, m`The question is about adults who work, so surveying adults makes sense.`],
        steps: [m`The homes are chosen at random from the list of **all** homes.`, m`So the sample is likely representative of the city.`, m`**Answer:** Yes`]
      },
      {
        id: 's3-c', section: 's3', type: 'multi',
        prompt: m`A school wants to know how many hours students sleep. Select **all** the surveys that would support a valid inference about all the students.`,
        options: [
          'Survey 60 students chosen by a random number generator from the school list.',
          'Survey the 60 students who arrive at school earliest.',
          'Survey every 10th student on an alphabetical list of all students.',
          'Survey 60 students at a late-night school basketball game.',
          'Survey the first 60 students to answer an online post.'
        ],
        correct: [0, 2],
        hints: [m`A valid inference needs a random, representative sample.`, m`Early arrivers, game fans and volunteers may sleep differently from other students.`],
        steps: [m`Random number generator ✓ and every 10th name from a full list ✓ give everyone an equal chance.`, m`Early arrivers, people at a late game and volunteers are biased samples ✗ ✗ ✗`]
      },
      {
        id: 's3-d', section: 's3', type: 'mc',
        prompt: m`A TV station asks viewers to text their vote for their favorite pizza topping. 72% of the texts say pepperoni. Why might this survey **not** support a valid inference about all people in the area?`,
        options: [
          'Only viewers who chose to text are in the sample.',
          '72% is too high to be true.',
          'Pepperoni is not a topping.',
          'Texting is faster than calling.'
        ],
        correct: 0,
        hints: [m`Who decides whether a person is in the sample?`, m`A volunteer (self-selected) sample is usually biased.`],
        steps: [m`People chose themselves by texting, and only viewers of that station could.`, m`So the sample may not represent everyone in the area.`, m`**Answer:** Only viewers who chose to text are in the sample.`]
      },

      /* ------------------------------------------------------------------ *
       * 4 · Box plots: center and spread (Lesson 6-3)
       * ------------------------------------------------------------------ */
      {
        id: 's4-a', section: 's4', type: 'parts',
        prompt: m`The box plots show weekly practice hours for random samples of students in two bands.`,
        image: img('boxes-1', BOX1),
        parts: [
          { label: 'A', prompt: m`Median for Band A:`, type: 'number', answer: '6', unit: 'hours' },
          { label: 'B', prompt: m`Median for Band B:`, type: 'number', answer: '9', unit: 'hours' },
          { label: 'C', prompt: m`Which inference is supported by the medians?`, type: 'mc', options: ['Band B members generally practice more than Band A members.', 'Band A members generally practice more than Band B members.', 'Both bands practice about the same amount.'], correct: 0 }
        ],
        hints: [m`The median is the line inside the box.`, m`The greater median shows which group generally has more.`],
        steps: [m`Band A: the line in the box is at 6.`, m`Band B: the line in the box is at 9.`, m`$9 > 6$, so Band B members generally practice more.`]
      },
      {
        id: 's4-b', section: 's4', type: 'parts',
        prompt: m`The box plots show plant growth, in centimeters, for random samples of plants given two kinds of plant food.`,
        image: img('boxes-2', BOX2),
        parts: [
          { label: 'A', prompt: m`IQR for Food X:`, type: 'number', answer: '4', unit: 'cm' },
          { label: 'B', prompt: m`IQR for Food Y:`, type: 'number', answer: '12', unit: 'cm' },
          { label: 'C', prompt: m`Which inference is supported by the IQRs?`, type: 'mc', options: ['Growth with Food X is more consistent.', 'Growth with Food Y is more consistent.', 'Plants with Food Y always grow more.'], correct: 0 }
        ],
        hints: [m`IQR = third quartile $-$ first quartile (the length of the box).`, m`A smaller IQR means less variability, so the data are more consistent.`],
        steps: [m`Food X: $18 - 14 = 4$ cm`, m`Food Y: $23 - 11 = 12$ cm`, m`$4 < 12$, so growth with Food X varies less: it is more consistent.`]
      },
      {
        id: 's4-c', section: 's4', type: 'parts',
        prompt: m`The box plots show commute times, in minutes, for random samples of workers in two towns.`,
        image: img('boxes-3', BOX3),
        parts: [
          { label: 'A', prompt: m`How many minutes greater is Town Q’s median than Town P’s?`, type: 'number', answer: '10', unit: 'minutes' },
          { label: 'B', prompt: m`What is the IQR for each town?`, type: 'number', answer: '10', unit: 'minutes' },
          { label: 'C', prompt: m`Which inference is supported?`, type: 'mc', options: ['Commutes in Town Q are generally longer, and the two towns have about the same variability.', 'Commutes in Town P are generally longer.', 'Town Q commutes vary much more than Town P commutes.'], correct: 0 }
        ],
        hints: [m`Medians: read the line in each box.`, m`IQR: subtract the ends of each box.`],
        steps: [m`Medians: Town P 20, Town Q 30. $\;30 - 20 = 10$ minutes`, m`IQRs: $25 - 15 = 10$ and $35 - 25 = 10$, the same.`, m`Town Q commutes are generally longer, with about the same variability.`]
      },
      {
        id: 's4-d', section: 's4', type: 'mc',
        prompt: m`In random samples, the daily rainfall in City 1 has a range of 4.5 cm and an IQR of 1.5 cm. City 2 has a range of 5 cm and an IQR of 3 cm. Which inference is supported?`,
        options: [
          'Rainfall in City 1 is more consistent.',
          'Rainfall in City 2 is more consistent.',
          'City 2 always gets more rain.',
          'The two cities have the same variability.'
        ],
        correct: 0,
        hints: [m`Range and IQR both measure variability.`, m`Smaller variability means more consistent.`],
        steps: [m`City 1 has the smaller range ($4.5 < 5$) and the smaller IQR ($1.5 < 3$).`, m`So City 1’s rainfall varies less: it is more consistent.`]
      },

      /* ------------------------------------------------------------------ *
       * 5 · Dot plots: compare the means (Lesson 6-4)
       * ------------------------------------------------------------------ */
      {
        id: 's5-a', section: 's5', type: 'parts',
        prompt: m`The dot plots show a soccer team’s goals per game for 10 games in each of two seasons.`,
        image: img('dots-1', DOT1),
        parts: [
          { label: 'A', prompt: m`Mean for Season 1:`, type: 'number', answer: '2', unit: 'goals' },
          { label: 'B', prompt: m`Mean for Season 2:`, type: 'number', answer: '4', unit: 'goals' },
          { label: 'C', prompt: m`Which inference is supported?`, type: 'mc', options: ['The team generally scored more goals per game in Season 2.', 'The team generally scored more goals per game in Season 1.', 'The team scored more goals in every Season 2 game.'], correct: 0 }
        ],
        hints: [m`Add the value of every dot, then divide by 10.`, m`Season 1: $0 + 1 + 1 + 2 + 2 + 2 + 2 + 3 + 3 + 4$.`],
        steps: [m`Season 1: $20 \div 10 = 2$ goals`, m`Season 2: $2 + 3 + 3 + 3 + 4 + 4 + 4 + 5 + 5 + 7 = 40$, and $40 \div 10 = 4$ goals`, m`$4 > 2$, so the team generally scored more in Season 2.`]
      },
      {
        id: 's5-b', section: 's5', type: 'parts',
        prompt: m`The dot plots show how many books each student in two random groups read this summer.`,
        image: img('dots-2', DOT2),
        parts: [
          { label: 'A', prompt: m`Mean for Group A:`, type: 'number', answer: '3', unit: 'books' },
          { label: 'B', prompt: m`Mean for Group B:`, type: 'number', answer: '5', unit: 'books' },
          { label: 'C', prompt: m`How many more books did a Group B student read, on average?`, type: 'number', answer: '2', unit: 'books' }
        ],
        hints: [m`Each group has 8 dots, so divide each sum by 8.`, m`Subtract the means.`],
        steps: [m`Group A: $1 + 2 + 2 + 3 + 3 + 3 + 4 + 6 = 24$, and $24 \div 8 = 3$`, m`Group B: $2 + 4 + 4 + 5 + 5 + 6 + 6 + 8 = 40$, and $40 \div 8 = 5$`, m`$5 - 3 = 2$ more books`]
      },
      {
        id: 's5-c', section: 's5', type: 'parts',
        prompt: m`Two random samples show how many minutes students spent on a science project.`,
        table: { headers: ['Group', 'Minutes'], rows: [['Group 1', '30, 40, 35, 45, 50'], ['Group 2', '55, 60, 50, 65, 70']] },
        parts: [
          { label: 'A', prompt: m`Mean for Group 1:`, type: 'number', answer: '40', unit: 'minutes' },
          { label: 'B', prompt: m`Mean for Group 2:`, type: 'number', answer: '60', unit: 'minutes' },
          { label: 'C', prompt: m`Which inference is supported?`, type: 'mc', options: ['Group 2 students generally spent more time on the project.', 'Group 1 students generally spent more time on the project.', 'Both groups spent the same time.'], correct: 0 }
        ],
        hints: [m`Add the 5 values and divide by 5.`, m`Compare the means.`],
        steps: [m`Group 1: $200 \div 5 = 40$`, m`Group 2: $300 \div 5 = 60$`, m`$60 > 40$, so Group 2 generally spent more time.`]
      },
      {
        id: 's5-d', section: 's5', type: 'mc',
        prompt: m`The mean height of a random sample of Species A plants is 45 cm. The mean height of a random sample of Species B plants is 39 cm. Which comparative inference is supported?`,
        options: [
          'Species A plants are generally taller than Species B plants.',
          'Every Species A plant is taller than every Species B plant.',
          'Species B plants are generally taller than Species A plants.',
          'The two species are the same height.'
        ],
        correct: 0,
        hints: [m`Compare the means.`, m`An inference says "generally," not "every."`],
        steps: [m`$45 > 39$, so Species A is generally taller.`, m`Some Species B plants could still be taller than some Species A plants, so "every" is too strong.`]
      },

      /* ------------------------------------------------------------------ *
       * 6 · Representative samples (Lesson 6-1)
       * ------------------------------------------------------------------ */
      {
        id: 's6-a', section: 's6', type: 'multi',
        prompt: m`A store wants to know how satisfied all its customers are. Select **all** the samples that are likely representative.`,
        options: [
          'Every 20th customer at the checkout over a whole week',
          'Customers who return items at the service desk',
          'Customers chosen at random from the store’s list of all receipts this month',
          'Only customers who shop on Sunday mornings',
          'The store’s employees'
        ],
        correct: [0, 2],
        hints: [m`A representative sample includes all kinds of customers.`, m`People returning items may be less happy, and Sunday shoppers are only one group.`],
        steps: [m`Every 20th customer for a full week ✓ and random receipts ✓ include all kinds of customers.`, m`People returning items, Sunday-only shoppers and employees are biased ✗ ✗ ✗`]
      },
      {
        id: 's6-b', section: 's6', type: 'multi',
        prompt: m`A school district wants to know the favorite sport of its middle school students. Select **all** the samples that are likely representative.`,
        options: [
          'Students at a basketball game',
          '20 randomly chosen students from each middle school in the district',
          'The members of one school’s soccer team',
          'Students chosen at random from a list of all district middle schoolers',
          'Students in one gym class'
        ],
        correct: [1, 3],
        hints: [m`Does the sample include students from the whole district, chosen by chance?`, m`Fans and team members already favor a sport.`],
        steps: [m`Random students from every school ✓ and from the full district list ✓ are representative.`, m`A basketball game, a soccer team and one gym class are biased or too narrow ✗ ✗ ✗`]
      },
      {
        id: 's6-c', section: 's6', type: 'mc',
        prompt: m`A town is 60% adults and 40% children. Which sample of 50 residents is **most** representative?`,
        options: ['30 adults and 20 children', '25 adults and 25 children', '40 adults and 10 children', '50 adults'],
        correct: 0,
        hints: [m`Find 60% and 40% of 50.`, m`A representative sample has the same mix as the population.`],
        steps: [m`$0.6 \times 50 = 30$ adults`, m`$0.4 \times 50 = 20$ children`, m`**Answer:** 30 adults and 20 children`]
      },
      {
        id: 's6-d', section: 's6', type: 'number',
        prompt: m`A club has 100 boys and 250 girls. A representative sample includes 20 boys. How many girls should be in the sample?`,
        answer: '50', unit: 'girls',
        hints: [m`The ratio of boys to girls is $100:250 = 2:5$.`, m`Use $\frac{2}{5} = \frac{20}{g}$.`],
        steps: [m`Boys to girls: $100:250 = 2:5$`, m`$20$ is $2 \times 10$, so girls $= 5 \times 10 = 50$`]
      },

      /* ------------------------------------------------------------------ *
       * 7 · Center or variability? (Lessons 6-3 and 6-4)
       * ------------------------------------------------------------------ */
      {
        id: 's7-a', section: 's7', type: 'multi',
        prompt: m`Select **all** the measures of **variability**.`,
        options: ['range', 'mean', 'interquartile range (IQR)', 'median', 'mean absolute deviation (MAD)'],
        correct: [0, 2, 4],
        hints: [m`Variability tells how **spread out** the data are.`, m`Center tells a **typical** value.`],
        steps: [m`Spread: range, IQR and MAD ✓ ✓ ✓`, m`Mean and median describe the center ✗ ✗`]
      },
      {
        id: 's7-b', section: 's7', type: 'multi',
        prompt: m`Select **all** the measures of **center**.`,
        options: ['mode', 'MAD', 'median', 'range', 'mean'],
        correct: [0, 2, 4],
        hints: [m`A measure of center gives one typical value.`, m`Range and MAD tell how spread out the data are.`],
        steps: [m`Center: mode, median and mean ✓ ✓ ✓`, m`MAD and range measure variability ✗ ✗`]
      },
      {
        id: 's7-c', section: 's7', type: 'mc',
        prompt: m`Homework hours for a random sample: $0, 1, 1, 2, 2, 2, 3, 3, 9, 10$. Two values are much greater than the rest. Which measure of center best describes the data?`,
        options: ['the median, because the outliers pull the mean up', 'the mean, because it uses every value', 'the range, because it shows the outliers', 'the MAD, because it is the most exact'],
        correct: 0,
        hints: [m`Outliers change the mean a lot but the median very little.`, m`Range and MAD are not measures of center.`],
        steps: [m`Mean: $33 \div 10 = 3.3$, greater than 8 of the 10 values.`, m`Median: $(2 + 2) \div 2 = 2$, a typical value.`, m`**Answer:** the median`]
      },
      {
        id: 's7-d', section: 's7', type: 'parts',
        prompt: m`Which kind of measure answers each question?`,
        parts: [
          { label: 'A', prompt: m`Which class generally scored higher?`, type: 'mc', options: ['a measure of center', 'a measure of variability'], correct: 0 },
          { label: 'B', prompt: m`Whose test scores were more consistent?`, type: 'mc', options: ['a measure of center', 'a measure of variability'], correct: 1 }
        ],
        hints: [m`"Generally higher" is about typical values.`, m`"Consistent" is about how spread out the values are.`],
        steps: [m`Typical value (higher or lower) → **center** (mean or median).`, m`Spread (consistent or varied) → **variability** (IQR or MAD).`]
      },

      /* ------------------------------------------------------------------ *
       * 8 · Which group is more consistent? (Lessons 6-3 and 6-4)
       * ------------------------------------------------------------------ */
      {
        id: 's8-a', section: 's8', type: 'parts',
        prompt: m`The table describes random samples of daily high temperatures, in °F, in two cities.`,
        table: { headers: ['City', 'Mean', 'IQR', 'MAD'], rows: [['Kingman', '76', '4', '2'], ['Barstow', '71', '13', '6']] },
        parts: [
          { label: 'A', prompt: m`Which city is generally warmer?`, type: 'mc', options: ['Kingman', 'Barstow'], correct: 0 },
          { label: 'B', prompt: m`Which city has more consistent high temperatures?`, type: 'mc', options: ['Kingman', 'Barstow'], correct: 0 }
        ],
        hints: [m`Use the mean to compare how warm.`, m`Use the IQR and MAD to compare consistency: smaller is more consistent.`],
        steps: [m`Kingman’s mean (76) is greater → generally warmer.`, m`Kingman’s IQR and MAD (4 and 2) are smaller → more consistent.`]
      },
      {
        id: 's8-b', section: 's8', type: 'parts',
        prompt: m`The table describes random samples of hours two farmers spent harvesting.`,
        table: { headers: ['Farmer', 'Median', 'IQR'], rows: [['Adam', '30', '12'], ['Baxter', '40', '6']] },
        parts: [
          { label: 'A', prompt: m`Who generally spent more hours harvesting?`, type: 'mc', options: ['Adam', 'Baxter'], correct: 1 },
          { label: 'B', prompt: m`Whose harvesting time varies more?`, type: 'mc', options: ['Adam', 'Baxter'], correct: 0 }
        ],
        hints: [m`The median tells the typical value.`, m`A greater IQR means more variability.`],
        steps: [m`Baxter’s median (40) is greater → generally more hours.`, m`Adam’s IQR (12) is greater → his times vary more.`]
      },
      {
        id: 's8-c', section: 's8', type: 'parts',
        prompt: m`The box plots show test scores for random samples of students in two classes.`,
        image: img('boxes-2t', BOX2T),
        parts: [
          { label: 'A', prompt: m`IQR for Class R:`, type: 'number', answer: '15', unit: 'points' },
          { label: 'B', prompt: m`IQR for Class S:`, type: 'number', answer: '6', unit: 'points' },
          { label: 'C', prompt: m`Which class has more consistent scores?`, type: 'mc', options: ['Class R', 'Class S'], correct: 1 }
        ],
        hints: [m`IQR = right end of the box $-$ left end of the box.`, m`The smaller IQR is more consistent.`],
        steps: [m`Class R: $85 - 70 = 15$`, m`Class S: $78 - 72 = 6$`, m`$6 < 15$, so Class S is more consistent.`]
      },
      {
        id: 's8-d', section: 's8', type: 'parts',
        prompt: m`Two random samples of swimmers’ 50-meter times, in seconds:` + '\n\n' + m`Team 1: $30, 32, 34, 32, 32$` + '\n\n' + m`Team 2: $26, 30, 38, 34, 32$`,
        parts: [
          { label: 'A', prompt: m`Both teams have the same mean. What is it?`, type: 'number', answer: '32', unit: 'seconds' },
          { label: 'B', prompt: m`MAD for Team 1:`, type: 'number', answer: '0.8', unit: 'seconds' },
          { label: 'C', prompt: m`MAD for Team 2:`, type: 'number', answer: '3.2', unit: 'seconds' },
          { label: 'D', prompt: m`Which team’s times are more consistent?`, type: 'mc', options: ['Team 1', 'Team 2'], correct: 0 }
        ],
        hints: [m`MAD: find how far each value is from the mean, then find the mean of those distances.`, m`Team 1 distances from 32: $2, 0, 2, 0, 0$.`],
        steps: [
          m`Means: $160 \div 5 = 32$ for both teams.`,
          m`Team 1 distances: $2, 0, 2, 0, 0$. MAD $= 4 \div 5 = 0.8$`,
          m`Team 2 distances: $6, 2, 6, 2, 0$. MAD $= 16 \div 5 = 3.2$`,
          m`$0.8 < 3.2$, so Team 1 is more consistent.`
        ]
      }
    ],

    twins: {
      's1-a': {
        type: 'number',
        prompt: m`Leo bowled 4 games with scores $110, 125, 98, 127$. What is his mean score?`,
        answer: '115', unit: 'points',
        hints: [m`Add the 4 scores.`, m`Divide by 4.`],
        steps: [m`$110 + 125 + 98 + 127 = 460$`, m`$460 \div 4 = 115$`]
      },
      's1-b': {
        type: 'mc',
        prompt: m`Three plants were measured each week, in cm. Which plant has the **greatest** mean height?`,
        table: { headers: ['Plant', 'Heights (cm)'], rows: [['Plant P', '12, 15, 14, 11'], ['Plant Q', '13, 16, 12, 15'], ['Plant R', '10, 14, 13, 15']] },
        options: ['Plant P', 'Plant Q', 'Plant R', 'They are all the same.'],
        correct: 1,
        hints: [m`Find each mean: add the 4 heights and divide by 4.`, m`The greatest mean wins.`],
        steps: [m`P: $52 \div 4 = 13$`, m`Q: $56 \div 4 = 14$`, m`R: $52 \div 4 = 13$`, m`**Answer:** Plant Q`]
      },
      's1-c': {
        type: 'parts',
        prompt: m`Two random samples of 6 eggs were weighed in grams.` + '\n\n' + m`Farm 1: $55, 60, 58, 57, 62, 56$` + '\n\n' + m`Farm 2: $50, 54, 52, 49, 55, 52$`,
        parts: [
          { label: 'A', prompt: m`Mean weight for Farm 1:`, type: 'number', answer: '58', unit: 'grams' },
          { label: 'B', prompt: m`Mean weight for Farm 2:`, type: 'number', answer: '52', unit: 'grams' },
          { label: 'C', prompt: m`Which inference is supported?`, type: 'mc', options: ['Eggs from Farm 1 generally weigh more.', 'Eggs from Farm 2 generally weigh more.', 'Every Farm 1 egg weighs more than every Farm 2 egg.'], correct: 0 }
        ],
        hints: [m`Add each list and divide by 6.`, m`Use "generally," not "every."`],
        steps: [m`Farm 1: $348 \div 6 = 58$`, m`Farm 2: $312 \div 6 = 52$`, m`$58 > 52$, so Farm 1 eggs generally weigh more.`]
      },
      's1-d': {
        type: 'number',
        prompt: m`The mean score of a random sample of Class A students is 81. Class B scores are $84, 90, 88, 86, 92$. How many points greater is Class B’s mean than Class A’s?`,
        answer: '7', unit: 'points',
        hints: [m`Find Class B’s mean first.`, m`Subtract 81.`],
        steps: [m`Class B: $440 \div 5 = 88$`, m`$88 - 81 = 7$ points`]
      },
      's2-a': {
        type: 'number',
        prompt: m`In a random sample of 40 students, 7 said they play chess. Predict how many of the 200 students in the grade play chess.`,
        answer: '35', unit: 'students',
        hints: [m`Use $\frac{7}{40} = \frac{x}{200}$.`, m`$200 \div 40 = 5$`],
        steps: [m`$\frac{7}{40} = \frac{x}{200}$`, m`$x = 7 \times 5 = 35$ students`]
      },
      's2-b': {
        type: 'number',
        prompt: m`A baker finds 4 broken cookies in a random sample of 60. Predict how many are broken in a batch of 1,800.`,
        answer: '120', unit: 'cookies',
        hints: [m`Use $\frac{4}{60} = \frac{x}{1{,}800}$.`, m`$1{,}800 \div 60 = 30$`],
        steps: [m`$\frac{4}{60} = \frac{x}{1{,}800}$`, m`$x = 4 \times 30 = 120$ cookies`]
      },
      's2-c': {
        type: 'number',
        prompt: m`In a random sample of 90 shoppers, 36 use a store app. About how many of the store’s 4,500 shoppers would you predict **do not** use the app?`,
        answer: '2700', unit: 'shoppers',
        hints: [m`Do not use: $90 - 36 = 54$.`, m`Use $\frac{54}{90} = \frac{x}{4{,}500}$.`],
        steps: [m`$90 - 36 = 54$ of 90`, m`$4{,}500 \div 90 = 50$`, m`$x = 54 \times 50 = 2{,}700$ shoppers`]
      },
      's2-d': {
        type: 'mc',
        prompt: m`In a random sample of 25 students, 10 voted for green beans. Rachel predicts that 240 of the 600 students prefer green beans. Is her prediction reasonable?`,
        options: [m`Yes, because $\frac{10}{25} = \frac{240}{600}$.`, m`No, because 240 is too many.`, m`No, she should predict 100.`, m`Yes, because $600 - 240 = 360$.`],
        correct: 0,
        hints: [m`Simplify $\frac{10}{25}$ and $\frac{240}{600}$.`, m`Are they equal?`],
        steps: [m`$\frac{10}{25} = \frac{2}{5}$ and $\frac{240}{600} = \frac{2}{5}$`, m`They are equal, so the prediction is reasonable.`]
      },
      's3-a': {
        type: 'mc',
        prompt: m`A town wants to know how many residents exercise each week. It surveys people leaving a gym. Will the survey support a valid inference about all residents?`,
        options: ['No. People leaving a gym probably exercise more than other residents.', 'Yes. Everyone in town can go to the gym.', 'Yes. A gym is the best place to ask about exercise.', 'No. Surveys never work.'],
        correct: 0,
        hints: [m`Who is in the sample?`, m`Is it likely to look like the whole town?`],
        steps: [m`Only gym-goers are asked, and they exercise more than most people.`, m`**Answer:** No, the sample is biased.`]
      },
      's3-b': {
        type: 'mc',
        prompt: m`A school wants to know how students get to school. It randomly selects 80 names from the list of all students and asks each one. Will the survey support a valid inference?`,
        options: ['Yes. The sample is random and comes from all students.', 'No. 80 students is too few.', 'No. Students might forget.', 'Yes. Any survey of 80 people is valid.'],
        correct: 0,
        hints: [m`Did every student have an equal chance?`, m`A random sample from the whole population is usually representative.`],
        steps: [m`Names are chosen at random from **all** students.`, m`**Answer:** Yes`]
      },
      's3-c': {
        type: 'multi',
        prompt: m`A town wants to know how much time residents spend outdoors. Select **all** the surveys that would support a valid inference about all residents.`,
        options: ['Survey 100 residents chosen at random from the town’s address list.', 'Survey 100 people at a hiking trail.', 'Survey every 25th name on a list of all residents.', 'Survey 100 people at an indoor movie theater.', 'Survey people who answer an online poll.'],
        correct: [0, 2],
        hints: [m`Look for samples where every resident has an equal chance.`, m`Hikers, moviegoers and volunteers are special groups.`],
        steps: [m`Random addresses ✓ and every 25th name on a full list ✓ are representative.`, m`The trail, the theater and the online poll are biased ✗ ✗ ✗`]
      },
      's3-d': {
        type: 'mc',
        prompt: m`A radio show asks listeners to call in their favorite movie. Most callers pick an action movie. Why might this survey **not** support a valid inference about everyone in the area?`,
        options: ['Only listeners who chose to call are in the sample.', 'Action movies are not popular.', 'Calls take too long.', 'The show plays music.'],
        correct: 0,
        hints: [m`Who chose to be in the sample?`, m`Self-selected samples are usually biased.`],
        steps: [m`Only that show’s listeners could call, and only those who wanted to.`, m`**Answer:** Only listeners who chose to call are in the sample.`]
      },
      's4-a': {
        type: 'parts',
        prompt: m`The box plots show daily screen time, in minutes, for random samples of students in two classes.`,
        image: img('boxes-1t', BOX1T),
        parts: [
          { label: 'A', prompt: m`Median for Class 1:`, type: 'number', answer: '60', unit: 'minutes' },
          { label: 'B', prompt: m`Median for Class 2:`, type: 'number', answer: '40', unit: 'minutes' },
          { label: 'C', prompt: m`Which inference is supported by the medians?`, type: 'mc', options: ['Class 1 students generally have more screen time.', 'Class 2 students generally have more screen time.', 'Both classes have about the same screen time.'], correct: 0 }
        ],
        hints: [m`The median is the line inside the box.`, m`The greater median shows which group generally has more.`],
        steps: [m`Class 1 median: 60. Class 2 median: 40.`, m`$60 > 40$, so Class 1 generally has more screen time.`]
      },
      's4-b': {
        type: 'parts',
        prompt: m`The box plots show test scores for random samples of students in two classes.`,
        image: img('boxes-2t', BOX2T),
        parts: [
          { label: 'A', prompt: m`IQR for Class R:`, type: 'number', answer: '15', unit: 'points' },
          { label: 'B', prompt: m`IQR for Class S:`, type: 'number', answer: '6', unit: 'points' },
          { label: 'C', prompt: m`Which inference is supported by the IQRs?`, type: 'mc', options: ['Scores in Class S are more consistent.', 'Scores in Class R are more consistent.', 'Class S always scores higher.'], correct: 0 }
        ],
        hints: [m`IQR = length of the box.`, m`Smaller IQR → more consistent.`],
        steps: [m`Class R: $85 - 70 = 15$`, m`Class S: $78 - 72 = 6$`, m`$6 < 15$, so Class S is more consistent.`]
      },
      's4-c': {
        type: 'parts',
        prompt: m`The box plots show wait times, in minutes, for random samples of patients at two clinics.`,
        image: img('boxes-3t', BOX3T),
        parts: [
          { label: 'A', prompt: m`How many minutes greater is Clinic N’s median than Clinic M’s?`, type: 'number', answer: '5', unit: 'minutes' },
          { label: 'B', prompt: m`What is the IQR for each clinic?`, type: 'number', answer: '10', unit: 'minutes' },
          { label: 'C', prompt: m`Which inference is supported?`, type: 'mc', options: ['Waits at Clinic N are generally longer, with about the same variability.', 'Waits at Clinic M are generally longer.', 'Clinic N waits vary much more than Clinic M waits.'], correct: 0 }
        ],
        hints: [m`Read the line inside each box.`, m`Subtract the ends of each box.`],
        steps: [m`Medians: 15 and 20. $\;20 - 15 = 5$ minutes`, m`IQRs: $20 - 10 = 10$ and $25 - 15 = 10$, the same.`, m`Clinic N waits are generally longer, with the same variability.`]
      },
      's4-d': {
        type: 'mc',
        prompt: m`In random samples, Store 1’s daily sales have a range of \$900 and an IQR of \$300. Store 2’s have a range of \$600 and an IQR of \$150. Which inference is supported?`,
        options: ['Store 2’s daily sales are more consistent.', 'Store 1’s daily sales are more consistent.', 'Store 1 always sells more.', 'The two stores have the same variability.'],
        correct: 0,
        hints: [m`Range and IQR measure variability.`, m`Smaller variability means more consistent.`],
        steps: [m`Store 2 has the smaller range and the smaller IQR.`, m`**Answer:** Store 2’s sales are more consistent.`]
      },
      's5-a': {
        type: 'parts',
        prompt: m`The dot plots show points per game for two basketball players over 10 games.`,
        image: img('dots-1t', DOT1T),
        parts: [
          { label: 'A', prompt: m`Mean for Player 1:`, type: 'number', answer: '6', unit: 'points' },
          { label: 'B', prompt: m`Mean for Player 2:`, type: 'number', answer: '10', unit: 'points' },
          { label: 'C', prompt: m`Which inference is supported?`, type: 'mc', options: ['Player 2 generally scores more points per game.', 'Player 1 generally scores more points per game.', 'Player 2 scored more in every game than Player 1 scored in any game.'], correct: 0 }
        ],
        hints: [m`Add every dot’s value, then divide by 10.`, m`Compare the means.`],
        steps: [m`Player 1: $60 \div 10 = 6$`, m`Player 2: $100 \div 10 = 10$`, m`$10 > 6$, so Player 2 generally scores more.`]
      },
      's5-b': {
        type: 'parts',
        prompt: m`The dot plots show hours volunteered by students in two random groups.`,
        image: img('dots-2t', DOT2T),
        parts: [
          { label: 'A', prompt: m`Mean for Club C:`, type: 'number', answer: '4', unit: 'hours' },
          { label: 'B', prompt: m`Mean for Club D:`, type: 'number', answer: '7', unit: 'hours' },
          { label: 'C', prompt: m`How many more hours did a Club D student volunteer, on average?`, type: 'number', answer: '3', unit: 'hours' }
        ],
        hints: [m`Each club has 8 dots: divide each sum by 8.`, m`Subtract the means.`],
        steps: [m`Club C: $2 + 3 + 3 + 4 + 4 + 4 + 5 + 7 = 32$, and $32 \div 8 = 4$`, m`Club D: $5 + 6 + 6 + 7 + 7 + 8 + 8 + 9 = 56$, and $56 \div 8 = 7$`, m`$7 - 4 = 3$ more hours`]
      },
      's5-c': {
        type: 'parts',
        prompt: m`Two random samples show how many pages students read in one night.`,
        table: { headers: ['Group', 'Pages'], rows: [['Group 1', '12, 18, 15, 20, 10'], ['Group 2', '22, 25, 30, 28, 20']] },
        parts: [
          { label: 'A', prompt: m`Mean for Group 1:`, type: 'number', answer: '15', unit: 'pages' },
          { label: 'B', prompt: m`Mean for Group 2:`, type: 'number', answer: '25', unit: 'pages' },
          { label: 'C', prompt: m`Which inference is supported?`, type: 'mc', options: ['Group 2 students generally read more pages.', 'Group 1 students generally read more pages.', 'Both groups read the same amount.'], correct: 0 }
        ],
        hints: [m`Add the 5 values and divide by 5.`, m`Compare the means.`],
        steps: [m`Group 1: $75 \div 5 = 15$`, m`Group 2: $125 \div 5 = 25$`, m`$25 > 15$, so Group 2 generally read more.`]
      },
      's5-d': {
        type: 'mc',
        prompt: m`In random samples, the mean length of shadows from Neighbor X’s elm trees is 20 feet and from Neighbor Y’s elm trees is 50 feet (measured at the same time). Which comparative inference is supported?`,
        options: ['Neighbor Y’s elm trees are generally taller.', 'Every tree in Neighbor Y’s yard is taller than every tree in Neighbor X’s yard.', 'Neighbor X’s elm trees are generally taller.', 'Neighbor X has more trees.'],
        correct: 0,
        hints: [m`At the same time of day, taller trees cast longer shadows.`, m`Use "generally," not "every."`],
        steps: [m`$50 > 20$, so Neighbor Y’s shadows are generally longer.`, m`Longer shadows mean taller trees, so Neighbor Y’s trees are generally taller.`]
      },
      's6-a': {
        type: 'multi',
        prompt: m`A theater wants to know what all its moviegoers think of the snacks. Select **all** the samples that are likely representative.`,
        options: ['Every 15th ticket buyer over two weeks', 'People who buy the largest popcorn', 'Moviegoers chosen at random from all ticket sales this month', 'Only people at the Saturday matinee', 'The theater’s snack-bar workers'],
        correct: [0, 2],
        hints: [m`Include all kinds of moviegoers.`, m`Big-popcorn buyers and matinee crowds are special groups.`],
        steps: [m`Every 15th buyer over two weeks ✓ and random ticket sales ✓ are representative.`, m`Big-popcorn buyers, one show and workers are biased ✗ ✗ ✗`]
      },
      's6-b': {
        type: 'multi',
        prompt: m`A county wants to know the favorite park activity of its residents. Select **all** the samples that are likely representative.`,
        options: ['People at a dog park', '15 randomly chosen residents from each town in the county', 'Members of one town’s hiking club', 'Residents chosen at random from the county voter list', 'People at one playground'],
        correct: [1, 3],
        hints: [m`Does the sample cover the whole county, chosen by chance?`, m`Dog owners and hikers already have a favorite activity.`],
        steps: [m`Random residents from every town ✓ and from the county list ✓ are representative.`, m`A dog park, a hiking club and one playground are biased ✗ ✗ ✗`]
      },
      's6-c': {
        type: 'mc',
        prompt: m`A school is 45% boys and 55% girls. Which sample of 40 students is **most** representative?`,
        options: ['18 boys and 22 girls', '20 boys and 20 girls', '22 boys and 18 girls', '40 girls'],
        correct: 0,
        hints: [m`Find 45% and 55% of 40.`, m`Match the mix of the population.`],
        steps: [m`$0.45 \times 40 = 18$ boys`, m`$0.55 \times 40 = 22$ girls`, m`**Answer:** 18 boys and 22 girls`]
      },
      's6-d': {
        type: 'number',
        prompt: m`A camp has 150 swimmers and 90 non-swimmers. A representative sample includes 15 swimmers. How many non-swimmers should be in the sample?`,
        answer: '9', unit: 'non-swimmers',
        hints: [m`$150:90 = 5:3$`, m`Use $\frac{5}{3} = \frac{15}{n}$.`],
        steps: [m`Swimmers to non-swimmers: $150:90 = 5:3$`, m`$15 = 5 \times 3$, so non-swimmers $= 3 \times 3 = 9$`]
      },
      's7-a': {
        type: 'multi',
        prompt: m`Select **all** the measures that describe how **spread out** a data set is.`,
        options: ['MAD', 'mode', 'range', 'mean', 'IQR'],
        correct: [0, 2, 4],
        hints: [m`Spread = variability.`, m`Mode and mean are measures of center.`],
        steps: [m`Variability: MAD, range and IQR ✓ ✓ ✓`, m`Mode and mean are center ✗ ✗`]
      },
      's7-b': {
        type: 'multi',
        prompt: m`Select **all** the measures that give a **typical value** of a data set.`,
        options: ['median', 'IQR', 'mean', 'mode', 'range'],
        correct: [0, 2, 3],
        hints: [m`A typical value is a measure of center.`, m`IQR and range are measures of spread.`],
        steps: [m`Center: median, mean and mode ✓ ✓ ✓`, m`IQR and range are variability ✗ ✗`]
      },
      's7-c': {
        type: 'mc',
        prompt: m`Minutes of travel for a random sample: $5, 6, 6, 7, 8, 8, 8, 9, 40, 43$. Two values are much greater than the rest. Which measure of center best describes the data?`,
        options: ['the median, because the outliers pull the mean up', 'the mean, because it uses every value', 'the range, because it shows the outliers', 'the IQR, because it ignores the outliers'],
        correct: 0,
        hints: [m`Outliers change the mean a lot.`, m`Range and IQR are not measures of center.`],
        steps: [m`Mean: $140 \div 10 = 14$, greater than 8 of the values.`, m`Median: $(8 + 8) \div 2 = 8$, a typical value.`, m`**Answer:** the median`]
      },
      's7-d': {
        type: 'parts',
        prompt: m`Which kind of measure answers each question?`,
        parts: [
          { label: 'A', prompt: m`Whose daily step counts vary less?`, type: 'mc', options: ['a measure of center', 'a measure of variability'], correct: 1 },
          { label: 'B', prompt: m`Which team generally scores more runs?`, type: 'mc', options: ['a measure of center', 'a measure of variability'], correct: 0 }
        ],
        hints: [m`"Vary" is about spread.`, m`"Generally more" is about typical values.`],
        steps: [m`Vary less → **variability** (IQR or MAD).`, m`Generally more → **center** (mean or median).`]
      },
      's8-a': {
        type: 'parts',
        prompt: m`The table describes random samples of daily snowfall, in inches, at two ski resorts.`,
        table: { headers: ['Resort', 'Mean', 'IQR', 'MAD'], rows: [['Peak', '8', '6', '3'], ['Ridge', '11', '3', '1.5']] },
        parts: [
          { label: 'A', prompt: m`Which resort generally gets more snow?`, type: 'mc', options: ['Peak', 'Ridge'], correct: 1 },
          { label: 'B', prompt: m`Which resort has more consistent snowfall?`, type: 'mc', options: ['Peak', 'Ridge'], correct: 1 }
        ],
        hints: [m`Use the mean for "more snow."`, m`Use the IQR and MAD for "consistent": smaller is more consistent.`],
        steps: [m`Ridge’s mean (11) is greater → more snow.`, m`Ridge’s IQR and MAD are smaller → more consistent.`]
      },
      's8-b': {
        type: 'parts',
        prompt: m`The table describes random samples of minutes two runners took on training runs.`,
        table: { headers: ['Runner', 'Median', 'IQR'], rows: [['Kim', '42', '5'], ['Luis', '36', '11']] },
        parts: [
          { label: 'A', prompt: m`Who generally took more minutes?`, type: 'mc', options: ['Kim', 'Luis'], correct: 0 },
          { label: 'B', prompt: m`Whose times vary more?`, type: 'mc', options: ['Kim', 'Luis'], correct: 1 }
        ],
        hints: [m`The median is the typical value.`, m`The greater IQR varies more.`],
        steps: [m`Kim’s median (42) is greater → generally more minutes.`, m`Luis’s IQR (11) is greater → his times vary more.`]
      },
      's8-c': {
        type: 'parts',
        prompt: m`The box plots show plant growth, in centimeters, for two kinds of plant food.`,
        image: img('boxes-2', BOX2),
        parts: [
          { label: 'A', prompt: m`IQR for Food X:`, type: 'number', answer: '4', unit: 'cm' },
          { label: 'B', prompt: m`IQR for Food Y:`, type: 'number', answer: '12', unit: 'cm' },
          { label: 'C', prompt: m`Which food gives more consistent growth?`, type: 'mc', options: ['Food X', 'Food Y'], correct: 0 }
        ],
        hints: [m`IQR = length of the box.`, m`Smaller IQR → more consistent.`],
        steps: [m`Food X: $18 - 14 = 4$`, m`Food Y: $23 - 11 = 12$`, m`$4 < 12$, so Food X is more consistent.`]
      },
      's8-d': {
        type: 'parts',
        prompt: m`Two random samples of daily high temperatures, in °F:` + '\n\n' + m`Town 1: $60, 62, 64, 62, 62$` + '\n\n' + m`Town 2: $55, 59, 69, 65, 62$`,
        parts: [
          { label: 'A', prompt: m`Both towns have the same mean. What is it?`, type: 'number', answer: '62', unit: '°F' },
          { label: 'B', prompt: m`MAD for Town 1:`, type: 'number', answer: '0.8', unit: '°F' },
          { label: 'C', prompt: m`MAD for Town 2:`, type: 'number', answer: '4', unit: '°F' },
          { label: 'D', prompt: m`Which town’s temperatures are more consistent?`, type: 'mc', options: ['Town 1', 'Town 2'], correct: 0 }
        ],
        hints: [m`Find each value’s distance from 62, then find the mean distance.`, m`Town 1 distances: $2, 0, 2, 0, 0$.`],
        steps: [m`Means: $310 \div 5 = 62$ for both towns.`, m`Town 1 distances: $2, 0, 2, 0, 0$. MAD $= 4 \div 5 = 0.8$`, m`Town 2 distances: $7, 3, 7, 3, 0$. MAD $= 20 \div 5 = 4$`, m`Town 1 is more consistent.`]
      }
    }
  });
})();
