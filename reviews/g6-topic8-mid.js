/*
 * Grade 6 · Topic 8 Mid-Topic Quiz Review — Display, Describe, and Summarize Data (Lessons 8-1 to 8-4)
 *
 * The sections follow the question types on the Topic 8 Mid-Topic Assessment, in order.
 * The problems come from Lessons 8-1 to 8-4 (not from the quiz itself).
 * Dot plots, histograms, and box plots are pictures in assets/img/g6-topic8-mid/
 * (made by a small script from the data, so they are exact).
 * Quartiles: split the ordered data into a lower half and an upper half (leave out the median
 * when there is an odd number of values). Q1 is the median of the lower half, Q3 of the upper half.
 *
 * Text rules:  $...$ is math,  \$ is a dollar sign,  **bold**,  a blank line starts a new paragraph.
 */
(function () {
  var m = String.raw;
  var img = function (name, alt) { return { src: 'assets/img/g6-topic8-mid/' + name + '.svg', alt: alt }; };

  WDMS.registerReview({
    id: 'g6-topic8-mid',
    grade: 6,
    assessment: 'quiz',
    learning: true,
    title: 'Topic 8 Mid-Topic Quiz Review',
    subtitle: 'Statistical Questions, Measures of Center, and Data Displays',

    sections: [
      { id: 's1', title: 'Measures of center', lesson: '8-2', blurb: 'Mean, median, mode, and range: what each one means.' },
      { id: 's2', title: 'Read a histogram', lesson: '8-4', blurb: 'Frequency tables and histograms group data into intervals.' },
      { id: 's3', title: 'Statistical questions', lesson: '8-1', blurb: 'A statistical question expects answers that vary.' },
      { id: 's4', title: 'Box plots', lesson: '8-3', blurb: 'Find and read the five-number summary.' },
      { id: 's5', title: 'Find mean, median, mode, and range', lesson: '8-2', blurb: 'Summarize a data set with numbers.' },
      { id: 's6', title: 'When a value is added', lesson: '8-2', blurb: 'How a new value changes the mean, median, and mode.' }
    ],

    problems: [
      /* ------------------------------------------------------------------ *
       * 1 · Measures of center (Lesson 8-2)
       * ------------------------------------------------------------------ */
      {
        id: 's1-a', section: 's1', type: 'mc',
        prompt: m`Which describes the **median** of a data set?`,
        options: [
          'The middle value when the data are listed in order',
          'The sum of the values divided by the number of values',
          'The value that appears most often',
          'The difference between the greatest and least values'
        ],
        correct: 0,
        hints: [m`"Median" sounds like "middle," like the median of a road.`, m`You must put the values in order first.`],
        steps: [
          m`List the values from least to greatest.`,
          m`The median is the value in the middle. (With an even number of values, it is the mean of the two middle values.)`,
          m`**Answer:** the middle value when the data are in order`
        ]
      },
      {
        id: 's1-b', section: 's1', type: 'mc',
        prompt: m`Which describes how to find the **mean** of a data set?`,
        options: [
          'Add all the values, then divide by the number of values.',
          'Put the values in order and find the middle one.',
          'Find the value that appears most often.',
          'Subtract the least value from the greatest value.'
        ],
        correct: 0,
        hints: [m`The mean is the "average."`, m`It shares the total equally among all the values.`],
        steps: [m`Mean $= \dfrac{\text{sum of the values}}{\text{number of values}}$`, m`**Answer:** add the values, then divide by how many there are`]
      },
      {
        id: 's1-c', section: 's1', type: 'mc',
        prompt: m`The data show the number of goals in 8 games: 2, 3, 1, 3, 4, 3, 0, 2. What is the **mode**?`,
        options: [m`$3$`, m`$2$`, m`$2.25$`, m`$4$`],
        correct: 0,
        hints: [m`The mode is the value that appears most often.`, m`Count how many times each value appears.`],
        steps: [m`0 appears once, 1 once, 2 twice, 3 three times, 4 once.`, m`3 appears the most.`, m`**Answer:** 3`]
      },
      {
        id: 's1-d', section: 's1', type: 'mc',
        prompt: m`What is the **range** of a data set?`,
        options: [
          'The difference between the greatest and least values',
          'The middle value of the ordered data',
          'The value that appears most often',
          'The sum of all the values'
        ],
        correct: 0,
        hints: [m`The range tells how spread out the data are.`, m`It uses only the two most extreme values.`],
        steps: [m`Range $=$ greatest value $-$ least value.`, m`**Answer:** the difference between the greatest and least values`]
      },
      {
        id: 's1-e', section: 's1', type: 'mc',
        prompt: m`Which data set has a **median** of 6?`,
        options: [m`2, 6, 9, 4, 7`, m`6, 6, 1, 8, 9, 10`, m`3, 5, 8, 10`, m`6, 7, 8, 9, 10`],
        correct: 0,
        hints: [m`Put each set in order first.`, m`With an even number of values, the median is the mean of the two middle values.`],
        steps: [
          m`2, 4, **6**, 7, 9 → median 6 ✓`,
          m`1, 6, 6, 8, 9, 10 → $\frac{6 + 8}{2} = 7$. $\quad$ 3, 5, 8, 10 → $\frac{5 + 8}{2} = 6.5$. $\quad$ 6, 7, 8, 9, 10 → 8`,
          m`**Answer:** 2, 6, 9, 4, 7`
        ]
      },

      /* ------------------------------------------------------------------ *
       * 2 · Read a histogram (Lesson 8-4)
       * ------------------------------------------------------------------ */
      {
        id: 's2-a', section: 's2', type: 'multi',
        prompt: m`The histogram shows how many minutes some students spent reading last night. Select **all** the true statements.`,
        image: img('hist-reading', 'Histogram of minutes spent reading. 0 to 9 minutes: 3 students. 10 to 19: 7. 20 to 29: 9. 30 to 39: 4. 40 to 49: 2.'),
        options: [
          '25 students are shown in the histogram.',
          '9 students read for 20 to 29 minutes.',
          'More students read for 30 minutes or more than for less than 10 minutes.',
          'One student read for exactly 45 minutes.',
          '16 students read for less than 20 minutes.'
        ],
        correct: [0, 1, 2],
        hints: [m`Read the height of each bar.`, m`A histogram shows how many values are in each interval, not the exact values.`],
        steps: [
          m`Total: $3 + 7 + 9 + 4 + 2 = 25$ ✓. The 20–29 bar is 9 ✓.`,
          m`30 or more: $4 + 2 = 6$. Less than 10: 3. $\;6 > 3$ ✓`,
          m`You can't tell exact values from a histogram, so "exactly 45" is not supported. Less than 20: $3 + 7 = 10$, not 16.`,
          m`**Answer:** the first three statements`
        ]
      },
      {
        id: 's2-b', section: 's2', type: 'number',
        prompt: m`Use the same histogram. How many students read for **at least** 20 minutes?`,
        image: img('hist-reading', 'Histogram of minutes spent reading. 0 to 9 minutes: 3 students. 10 to 19: 7. 20 to 29: 9. 30 to 39: 4. 40 to 49: 2.'),
        answer: '15', unit: 'students',
        hints: [m`"At least 20" means 20 or more.`, m`Add the bars for 20–29, 30–39, and 40–49.`],
        steps: [m`Bars for 20 or more: 9, 4, and 2.`, m`$9 + 4 + 2 = 15$`, m`**Answer:** 15 students`]
      },
      {
        id: 's2-c', section: 's2', type: 'parts',
        prompt: m`The heights of 12 plants, in centimeters, are: 12, 25, 18, 31, 7, 22, 15, 28, 19, 11, 24, 33. Complete the frequency table.`,
        table: { headers: ['Height (cm)', 'Frequency'], rows: [['0–9', 'A'], ['10–19', 'B'], ['20–29', 'C'], ['30–39', 'D']] },
        parts: [
          { label: 'A', prompt: '0–9 cm', type: 'number', answer: '1' },
          { label: 'B', prompt: '10–19 cm', type: 'number', answer: '5' },
          { label: 'C', prompt: '20–29 cm', type: 'number', answer: '4' },
          { label: 'D', prompt: '30–39 cm', type: 'number', answer: '2' }
        ],
        hints: [m`Go through the list and tally each value in its interval.`, m`Check: the frequencies must add up to 12.`],
        steps: [
          m`0–9: 7 → 1. $\quad$ 10–19: 12, 18, 15, 19, 11 → 5`,
          m`20–29: 25, 22, 28, 24 → 4. $\quad$ 30–39: 31, 33 → 2`,
          m`Check: $1 + 5 + 4 + 2 = 12$ ✓`
        ]
      },
      {
        id: 's2-d', section: 's2', type: 'multi',
        prompt: m`The histogram shows the points a basketball team scored in each game. Select **all** the true statements.`,
        image: img('hist-points', 'Histogram of points scored. 0 to 4 points: 2 games. 5 to 9: 6 games. 10 to 14: 9 games. 15 to 19: 5 games. 20 to 24: 3 games.'),
        options: [
          'The team played 25 games.',
          'The team scored fewer than 10 points in 8 games.',
          'The team most often scored 10 to 14 points.',
          'The team scored exactly 24 points in 3 games.',
          'The team scored 15 or more points in 5 games.'
        ],
        correct: [0, 1, 2],
        hints: [m`Add bars to answer "fewer than" or "or more" questions.`, m`A histogram does not show exact values.`],
        steps: [
          m`Total: $2 + 6 + 9 + 5 + 3 = 25$ ✓. Fewer than 10: $2 + 6 = 8$ ✓. Tallest bar: 10–14 ✓`,
          m`"Exactly 24" can't be read from a histogram. 15 or more: $5 + 3 = 8$, not 5.`,
          m`**Answer:** the first three statements`
        ]
      },
      {
        id: 's2-e', section: 's2', type: 'number',
        prompt: m`Use the basketball histogram. In what percent of the games did the team score fewer than 5 points?`,
        image: img('hist-points', 'Histogram of points scored. 0 to 4 points: 2 games. 5 to 9: 6 games. 10 to 14: 9 games. 15 to 19: 5 games. 20 to 24: 3 games.'),
        answer: '8', unit: '%',
        hints: [m`Fewer than 5 points is the 0–4 bar.`, m`Percent $= \frac{\text{part}}{\text{whole}} \times 100$. The whole is 25 games.`],
        steps: [m`0–4 points: 2 games out of 25.`, m`$\frac{2}{25} = \frac{8}{100} = 8\%$`, m`**Answer:** 8%`]
      },

      /* ------------------------------------------------------------------ *
       * 3 · Statistical questions (Lesson 8-1)
       * ------------------------------------------------------------------ */
      {
        id: 's3-a', section: 's3', type: 'mc',
        prompt: m`Which is a **statistical question**?`,
        options: [
          'How many hours of sleep do the students in my class get on a school night?',
          'How many hours did I sleep last night?',
          'How many students are in my class?',
          'What time does school start?'
        ],
        correct: 0,
        hints: [m`A statistical question has answers that vary.`, m`It needs data from many people or things.`],
        steps: [
          m`Different students sleep different amounts, so the answers vary.`,
          m`The other questions each have just one answer.`,
          m`**Answer:** How many hours of sleep do the students in my class get?`
        ]
      },
      {
        id: 's3-b', section: 's3', type: 'mc',
        prompt: m`Which question is **not** a statistical question?`,
        options: [
          "How tall is the school's flagpole?",
          'How tall are the trees in the park?',
          'How many pets do the families on my street have?',
          'How long do students spend on homework each night?'
        ],
        correct: 0,
        hints: [m`Look for the question with only one answer.`, m`There is only one flagpole.`],
        steps: [m`The flagpole has one height, so there is no variability.`, m`The other questions collect many different answers.`, m`**Answer:** How tall is the school's flagpole?`]
      },
      {
        id: 's3-c', section: 's3', type: 'multi',
        prompt: m`Select **all** the statistical questions.`,
        options: [
          'What are the ages of the members of the chess club?',
          'How many points did each player on the team score in the last game?',
          'How old is my teacher?',
          'How many miles do 6th graders live from school?',
          'What is the capital of New Jersey?'
        ],
        correct: [0, 1, 3],
        hints: [m`Ask yourself: will the answers vary?`, m`"Each player" and "6th graders" mean many answers.`],
        steps: [
          m`Ages of members, points of each player, and miles for 6th graders all vary ✓`,
          m`My teacher's age and the capital each have one answer.`,
          m`**Answer:** the first, second, and fourth questions`
        ]
      },
      {
        id: 's3-d', section: 's3', type: 'mc',
        prompt: m`Why is "How many pets do the students in my class have?" a statistical question?`,
        options: [
          'The answers will vary, so the data have variability.',
          'The answer is a number.',
          'It asks about pets.',
          'It has only one answer.'
        ],
        correct: 0,
        hints: [m`What makes a question statistical?`, m`Think about whether every student gives the same answer.`],
        steps: [m`Different students have different numbers of pets.`, m`Answers that vary means variability, so it is statistical.`, m`**Answer:** the answers will vary`]
      },
      {
        id: 's3-e', section: 's3', type: 'mc',
        prompt: m`Which statistical question could the data in the dot plot answer?`,
        image: img('dot-pets', 'Dot plot titled Number of Pets. 0: 3 dots. 1: 5 dots. 2: 4 dots. 3: 2 dots. 4: 1 dot.'),
        options: [
          "How many pets do the students in Mr. Diaz's class have?",
          'How many pets does Mr. Diaz have?',
          'What is the most popular kind of pet?',
          "How many students are in Mr. Diaz's class?"
        ],
        correct: 0,
        hints: [m`Each dot is one answer to the question.`, m`The numbers on the line are numbers of pets.`],
        steps: [
          m`The dot plot shows many answers, each a number of pets.`,
          m`"Kind of pet" is not a number, and the other two have only one answer.`,
          m`**Answer:** How many pets do the students in Mr. Diaz's class have?`
        ]
      },

      /* ------------------------------------------------------------------ *
       * 4 · Box plots (Lesson 8-3)
       * ------------------------------------------------------------------ */
      {
        id: 's4-a', section: 's4', type: 'parts',
        prompt: m`Find the five-number summary for the data: 4, 9, 12, 7, 15, 10, 6, 13, 8, 11, 18.`,
        parts: [
          { label: 'A', prompt: 'Minimum', type: 'number', answer: '4' },
          { label: 'B', prompt: 'First quartile (Q1)', type: 'number', answer: '7' },
          { label: 'C', prompt: 'Median', type: 'number', answer: '10' },
          { label: 'D', prompt: 'Third quartile (Q3)', type: 'number', answer: '13' },
          { label: 'E', prompt: 'Maximum', type: 'number', answer: '18' }
        ],
        hints: [m`Put the 11 values in order. The median is the 6th value.`, m`Q1 is the median of the 5 values below the median. Q3 is the median of the 5 values above it.`],
        steps: [
          m`Order: 4, 6, 7, 8, 9, **10**, 11, 12, 13, 15, 18. Median $= 10$`,
          m`Lower half: 4, 6, **7**, 8, 9 → Q1 $= 7$. $\;$ Upper half: 11, 12, **13**, 15, 18 → Q3 $= 13$`,
          m`Minimum 4, maximum 18.`
        ]
      },
      {
        id: 's4-b', section: 's4', type: 'parts',
        prompt: m`The box plot shows test scores. Read the box plot.`,
        image: img('box-scores', 'Box plot of test scores on a number line from 55 to 100. Minimum 60, first quartile 70, median 78, third quartile 85, maximum 95.'),
        parts: [
          { label: 'A', prompt: 'Median', type: 'number', answer: '78' },
          { label: 'B', prompt: 'First quartile (Q1)', type: 'number', answer: '70' },
          { label: 'C', prompt: 'Third quartile (Q3)', type: 'number', answer: '85' },
          { label: 'D', prompt: 'Range', type: 'number', answer: '35' }
        ],
        hints: [m`The line inside the box is the median. The box's left edge is Q1 and its right edge is Q3.`, m`The whiskers end at the minimum and maximum.`],
        steps: [
          m`Median: line inside the box at 78. Box from Q1 $= 70$ to Q3 $= 85$.`,
          m`Minimum 60, maximum 95.`,
          m`Range $= 95 - 60 = 35$`
        ]
      },
      {
        id: 's4-c', section: 's4', type: 'number',
        prompt: m`The box plot shows hours spent online per week. How many hours greater is the third quartile (Q3) than the first quartile (Q1)?`,
        image: img('box-hours', 'Box plot of hours online per week on a number line from 8 to 34. Minimum 10, first quartile 14, median 20, third quartile 26, maximum 32.'),
        answer: '12', unit: 'hours',
        hints: [m`Q1 and Q3 are the edges of the box.`, m`Subtract: Q3 $-$ Q1.`],
        steps: [m`Q1 $= 14$ (left edge of the box) and Q3 $= 26$ (right edge).`, m`$26 - 14 = 12$`, m`**Answer:** 12 hours. (This difference is called the interquartile range. You will use it in Lesson 8-5.)`]
      },
      {
        id: 's4-d', section: 's4', type: 'mc',
        prompt: m`Use the test-score box plot. About what fraction of the scores are between 70 and 85?`,
        image: img('box-scores', 'Box plot of test scores on a number line from 55 to 100. Minimum 60, first quartile 70, median 78, third quartile 85, maximum 95.'),
        options: [m`$\frac{1}{2}$`, m`$\frac{1}{4}$`, m`$\frac{3}{4}$`, m`all of them`],
        correct: 0,
        hints: [m`70 and 85 are the edges of the box.`, m`Each of the four parts of a box plot holds about $\frac{1}{4}$ of the data.`],
        steps: [m`The box goes from Q1 (70) to Q3 (85).`, m`The box holds two quarters: $\frac{1}{4} + \frac{1}{4} = \frac{1}{2}$`, m`**Answer:** about $\frac{1}{2}$`]
      },
      {
        id: 's4-e', section: 's4', type: 'parts',
        prompt: m`The data are 22, 35, 28, 40, 31, 25, 38, 30, 27, 33. Find the median and the quartiles.`,
        parts: [
          { label: 'A', prompt: 'Median', type: 'number', answer: '30.5' },
          { label: 'B', prompt: 'First quartile (Q1)', type: 'number', answer: '27' },
          { label: 'C', prompt: 'Third quartile (Q3)', type: 'number', answer: '35' }
        ],
        hints: [m`There are 10 values. The median is the mean of the 5th and 6th values.`, m`The lower half is the first 5 values. The upper half is the last 5.`],
        steps: [
          m`Order: 22, 25, 27, 28, **30**, **31**, 33, 35, 38, 40`,
          m`Median $= \frac{30 + 31}{2} = 30.5$`,
          m`Lower half: 22, 25, **27**, 28, 30 → Q1 $= 27$. $\;$ Upper half: 31, 33, **35**, 38, 40 → Q3 $= 35$`
        ]
      },

      /* ------------------------------------------------------------------ *
       * 5 · Find mean, median, mode, and range (Lesson 8-2)
       * ------------------------------------------------------------------ */
      {
        id: 's5-a', section: 's5', type: 'number',
        prompt: m`Find the **mean** of 8, 12, 15, 9, 11.`,
        answer: '11',
        hints: [m`Add the values.`, m`Divide the sum by 5, the number of values.`],
        steps: [m`Sum: $8 + 12 + 15 + 9 + 11 = 55$`, m`Mean: $55 \div 5 = 11$`, m`**Answer:** 11`]
      },
      {
        id: 's5-b', section: 's5', type: 'number',
        prompt: m`Find the **median** of 14, 9, 21, 17, 12, 19.`,
        answer: '15.5',
        hints: [m`Order the values first.`, m`There are 6 values, so find the mean of the 3rd and 4th values.`],
        steps: [m`Order: 9, 12, **14**, **17**, 19, 21`, m`Median $= \frac{14 + 17}{2} = 15.5$`, m`**Answer:** 15.5`]
      },
      {
        id: 's5-c', section: 's5', type: 'number',
        prompt: m`Find the **mode** of 5, 8, 6, 8, 9, 5, 8, 7.`,
        answer: '8',
        hints: [m`Count how many times each value appears.`, m`5 appears twice. What appears more?`],
        steps: [m`5: 2 times, 6: once, 7: once, 8: 3 times, 9: once`, m`**Answer:** 8`]
      },
      {
        id: 's5-d', section: 's5', type: 'number',
        prompt: m`The high temperatures for six days were 48°F, 62°F, 55°F, 71°F, 59°F, and 66°F. What is the **range**?`,
        answer: '23', unit: '°F',
        hints: [m`Find the greatest and least values.`, m`Range $=$ greatest $-$ least.`],
        steps: [m`Greatest: 71. Least: 48.`, m`$71 - 48 = 23$`, m`**Answer:** 23°F`]
      },
      {
        id: 's5-e', section: 's5', type: 'parts',
        prompt: m`The dot plot shows how many books some students read last month.`,
        image: img('dot-books', 'Dot plot titled Books Read Last Month. 0: 1 dot. 1: 3 dots. 2: 5 dots. 3: 4 dots. 4: 2 dots. 5: 1 dot.'),
        parts: [
          { label: 'A', prompt: 'Median', type: 'number', answer: '2' },
          { label: 'B', prompt: 'Mode', type: 'number', answer: '2' },
          { label: 'C', prompt: 'Range', type: 'number', answer: '5' },
          { label: 'D', prompt: 'Mean', type: 'number', answer: '2.375' }
        ],
        hints: [m`Each dot is one student. Count them: there are 16.`, m`The median is the mean of the 8th and 9th values.`],
        steps: [
          m`16 students. Counting from the left: 0 (1 dot), 1 (3 dots) = 4 values, then 2 (5 dots) = 9 values. The 8th and 9th are both 2, so the median is 2.`,
          m`Mode: 2 has the most dots. Range: $5 - 0 = 5$`,
          m`Sum: $0(1) + 1(3) + 2(5) + 3(4) + 4(2) + 5(1) = 38$. Mean $= 38 \div 16 = 2.375$`
        ]
      },

      /* ------------------------------------------------------------------ *
       * 6 · When a value is added (Lesson 8-2)
       * ------------------------------------------------------------------ */
      {
        id: 's6-a', section: 's6', type: 'multi',
        prompt: m`The data are 6, 8, 8, 10, 13. The value 21 is added to the data. Select **all** the true statements.`,
        options: [
          'The mean increases.',
          'The median increases.',
          'The mode stays the same.',
          'The median increases more than the mean.',
          'The range stays the same.'
        ],
        correct: [0, 1, 2],
        hints: [m`Find the mean, median, mode, and range before and after.`, m`New data: 6, 8, 8, 10, 13, 21.`],
        steps: [
          m`Before: mean $45 \div 5 = 9$, median 8, mode 8, range 7.`,
          m`After: mean $66 \div 6 = 11$, median $\frac{8 + 10}{2} = 9$, mode 8, range 15.`,
          m`Mean goes up 2, median goes up 1, mode stays 8, range grows.`,
          m`**Answer:** the first three statements`
        ]
      },
      {
        id: 's6-b', section: 's6', type: 'number',
        prompt: m`The data are 12, 15, 15, 18. The mean is 15. The value 30 is added. What is the new mean?`,
        answer: '18',
        hints: [m`Find the new sum.`, m`Now there are 5 values.`],
        steps: [m`New sum: $12 + 15 + 15 + 18 + 30 = 90$`, m`New mean: $90 \div 5 = 18$`, m`**Answer:** 18`]
      },
      {
        id: 's6-c', section: 's6', type: 'mc',
        prompt: m`A very large value is added to a data set. Which measure of center is affected the **most**?`,
        options: ['the mean', 'the median', 'the mode', 'All are affected the same.'],
        correct: 0,
        hints: [m`Which measure uses every value in its calculation?`, m`The median only moves to the next middle value.`],
        steps: [m`The mean adds every value, so one huge value pulls it up a lot.`, m`The median shifts at most a little. The mode usually doesn't change.`, m`**Answer:** the mean`]
      },
      {
        id: 's6-d', section: 's6', type: 'number',
        prompt: m`Jen's mean score on 4 tests is 85. What score does she need on the 5th test to raise her mean to 87?`,
        answer: '95',
        hints: [m`Sum $=$ mean $\times$ number of values.`, m`Find the total she needs for 5 tests.`],
        steps: [m`Sum of 4 tests: $85 \times 4 = 340$`, m`Sum needed for 5 tests: $87 \times 5 = 435$`, m`Score needed: $435 - 340 = 95$`]
      },
      {
        id: 's6-e', section: 's6', type: 'multi',
        prompt: m`The data are 4, 6, 6, 8, 11. The value 1 is added to the data. Select **all** the true statements.`,
        options: ['The mean decreases.', 'The median stays the same.', 'The mode stays the same.', 'The range increases.', 'The mean stays the same.'],
        correct: [0, 1, 2, 3],
        hints: [m`Find each measure before and after.`, m`New data: 1, 4, 6, 6, 8, 11.`],
        steps: [
          m`Before: mean $35 \div 5 = 7$, median 6, mode 6, range 7.`,
          m`After: mean $36 \div 6 = 6$, median $\frac{6 + 6}{2} = 6$, mode 6, range 10.`,
          m`**Answer:** the first four statements`
        ]
      }
    ],

    /* ==================================================================== *
     * Twins: a fresh problem of the same kind for each problem above.
     * ==================================================================== */
    twins: {
      's1-a': {
        type: 'mc',
        prompt: m`A data set has an **even** number of values. How do you find its median?`,
        options: [
          'Order the values, then find the mean of the two middle values.',
          'Order the values, then choose the smaller of the two middle values.',
          'Find the value that appears most often.',
          'Add all the values and divide by 2.'
        ],
        correct: 0,
        hints: [m`With an even number of values, there are two middle values.`, m`The median is halfway between them.`],
        steps: [m`There are two middle values when the count is even.`, m`**Answer:** find the mean of the two middle values`]
      },
      's1-b': {
        type: 'mc',
        prompt: m`Rico scored 6, 9, and 12 points. Which shows how to find his **mean** score?`,
        options: [m`$\frac{6 + 9 + 12}{3}$`, m`$12 - 6$`, m`$\frac{6 + 12}{2}$`, m`$6 + 9 + 12$`],
        correct: 0,
        hints: [m`Add, then divide by how many values there are.`, m`There are 3 values.`],
        steps: [m`Mean $= \frac{6 + 9 + 12}{3} = \frac{27}{3} = 9$`, m`**Answer:** $\frac{6 + 9 + 12}{3}$`]
      },
      's1-c': {
        type: 'mc',
        prompt: m`The data show the number of siblings for 9 students: 1, 0, 2, 1, 3, 2, 1, 4, 2. What is the **mode**?`,
        options: [m`1 and 2`, m`1`, m`2`, m`4`],
        correct: 0,
        hints: [m`Count how many times each value appears.`, m`A data set can have more than one mode.`],
        steps: [m`0: once, 1: 3 times, 2: 3 times, 3: once, 4: once`, m`1 and 2 tie for most, so both are modes.`, m`**Answer:** 1 and 2`]
      },
      's1-d': {
        type: 'mc',
        prompt: m`Which data set has a **range** of 10?`,
        options: [m`4, 9, 14, 7`, m`10, 12, 15`, m`1, 10, 5`, m`20, 25, 28`],
        correct: 0,
        hints: [m`Range $=$ greatest $-$ least.`, m`Check each set.`],
        steps: [m`$14 - 4 = 10$ ✓. $\;15 - 10 = 5$, $\;10 - 1 = 9$, $\;28 - 20 = 8$`, m`**Answer:** 4, 9, 14, 7`]
      },
      's1-e': {
        type: 'mc',
        prompt: m`Which data set has a **median** of 9?`,
        options: [m`9, 2, 15, 11, 4`, m`8, 10, 12, 14`, m`9, 9, 3, 12, 14, 15`, m`9, 10, 11`],
        correct: 0,
        hints: [m`Order each set first.`, m`For an even count, average the two middle values.`],
        steps: [
          m`2, 4, **9**, 11, 15 → 9 ✓`,
          m`8, 10, 12, 14 → 11. $\quad$ 3, 9, 9, 12, 14, 15 → 10.5. $\quad$ 9, 10, 11 → 10`,
          m`**Answer:** 9, 2, 15, 11, 4`
        ]
      },
      's2-a': {
        type: 'multi',
        prompt: m`The histogram shows the heights of plants in a garden. Select **all** the true statements.`,
        image: img('hist-heights', 'Histogram of plant height in centimeters. 0 to 4: 4 plants. 5 to 9: 8 plants. 10 to 14: 5 plants. 15 to 19: 3 plants.'),
        options: [
          '20 plants were measured.',
          '8 plants are 5 to 9 cm tall.',
          '12 plants are less than 10 cm tall.',
          'One plant is exactly 19 cm tall.',
          'Most of the plants are 15 cm or taller.'
        ],
        correct: [0, 1, 2],
        hints: [m`Read each bar's height.`, m`You cannot read exact values from a histogram.`],
        steps: [
          m`Total: $4 + 8 + 5 + 3 = 20$ ✓. The 5–9 bar is 8 ✓. Less than 10: $4 + 8 = 12$ ✓`,
          m`"Exactly 19" can't be told. Only 3 plants are 15 cm or taller.`,
          m`**Answer:** the first three statements`
        ]
      },
      's2-b': {
        type: 'number',
        prompt: m`Use the plant histogram. How many plants are **at least** 10 cm tall?`,
        image: img('hist-heights', 'Histogram of plant height in centimeters. 0 to 4: 4 plants. 5 to 9: 8 plants. 10 to 14: 5 plants. 15 to 19: 3 plants.'),
        answer: '8', unit: 'plants',
        hints: [m`At least 10 means 10 or more.`, m`Add the 10–14 and 15–19 bars.`],
        steps: [m`$5 + 3 = 8$`, m`**Answer:** 8 plants`]
      },
      's2-c': {
        type: 'parts',
        prompt: m`The minutes 11 students spent on homework are: 35, 12, 48, 27, 31, 40, 19, 44, 38, 26, 33. Complete the frequency table.`,
        table: { headers: ['Minutes', 'Frequency'], rows: [['10–19', 'A'], ['20–29', 'B'], ['30–39', 'C'], ['40–49', 'D']] },
        parts: [
          { label: 'A', prompt: '10–19', type: 'number', answer: '2' },
          { label: 'B', prompt: '20–29', type: 'number', answer: '2' },
          { label: 'C', prompt: '30–39', type: 'number', answer: '4' },
          { label: 'D', prompt: '40–49', type: 'number', answer: '3' }
        ],
        hints: [m`Tally each value in its interval.`, m`The frequencies must add to 11.`],
        steps: [m`10–19: 12, 19 → 2. $\;$ 20–29: 27, 26 → 2`, m`30–39: 35, 31, 38, 33 → 4. $\;$ 40–49: 48, 40, 44 → 3`, m`Check: $2 + 2 + 4 + 3 = 11$ ✓`]
      },
      's2-d': {
        type: 'multi',
        prompt: m`The histogram shows how many laps swimmers swam at practice. Select **all** the true statements.`,
        image: img('hist-laps', 'Histogram of laps swum. 0 to 9 laps: 1 swimmer. 10 to 19: 4. 20 to 29: 6. 30 to 39: 8. 40 to 49: 3.'),
        options: [
          '22 swimmers are shown.',
          'The 30–39 interval has the most swimmers.',
          '11 swimmers swam fewer than 30 laps.',
          '3 swimmers swam exactly 40 laps.',
          'Half of the swimmers swam 20 to 29 laps.'
        ],
        correct: [0, 1, 2],
        hints: [m`Add the bars you need.`, m`Exact values can't be read from a histogram.`],
        steps: [
          m`Total: $1 + 4 + 6 + 8 + 3 = 22$ ✓. Tallest bar: 30–39 ✓. Fewer than 30: $1 + 4 + 6 = 11$ ✓`,
          m`"Exactly 40" can't be told. 20–29 has 6 swimmers, not 11.`,
          m`**Answer:** the first three statements`
        ]
      },
      's2-e': {
        type: 'number',
        prompt: m`Use the swimming histogram. What percent of the swimmers swam 30 or more laps?`,
        image: img('hist-laps', 'Histogram of laps swum. 0 to 9 laps: 1 swimmer. 10 to 19: 4. 20 to 29: 6. 30 to 39: 8. 40 to 49: 3.'),
        answer: '50', unit: '%',
        hints: [m`Add the 30–39 and 40–49 bars.`, m`There are 22 swimmers in all.`],
        steps: [m`$8 + 3 = 11$ swimmers`, m`$\frac{11}{22} = \frac{1}{2} = 50\%$`, m`**Answer:** 50%`]
      },
      's3-a': {
        type: 'mc',
        prompt: m`Which is a **statistical question**?`,
        options: [
          'How many minutes do the players on the soccer team practice each week?',
          'How many minutes did Coach Lee practice today?',
          'How many players are on the soccer team?',
          'When does practice start?'
        ],
        correct: 0,
        hints: [m`Look for a question with many different answers.`, m`"The players" means data from many people.`],
        steps: [m`Each player may practice a different amount, so answers vary.`, m`**Answer:** How many minutes do the players practice each week?`]
      },
      's3-b': {
        type: 'mc',
        prompt: m`Which question is **not** a statistical question?`,
        options: [
          'How many pages are in this book?',
          'How many pages are in the books on this shelf?',
          'How many texts do students send each day?',
          'How much do the dogs at the shelter weigh?'
        ],
        correct: 0,
        hints: [m`Which question has just one answer?`, m`"This book" is one book.`],
        steps: [m`One book has one number of pages: no variability.`, m`**Answer:** How many pages are in this book?`]
      },
      's3-c': {
        type: 'multi',
        prompt: m`Select **all** the statistical questions.`,
        options: [
          "How many letters are in each student's first name?",
          'What was the high temperature each day in July?',
          'How many days are in July?',
          'How far can each student in gym class throw a ball?',
          'What is my locker number?'
        ],
        correct: [0, 1, 3],
        hints: [m`Will the answers vary?`, m`"Each" usually means many answers.`],
        steps: [m`Name lengths, daily temperatures, and throwing distances vary ✓`, m`Days in July and my locker number have one answer.`, m`**Answer:** the first, second, and fourth questions`]
      },
      's3-d': {
        type: 'mc',
        prompt: m`Which change turns "How tall am I?" into a statistical question?`,
        options: ['How tall are the students in my grade?', 'How tall am I in inches?', 'How tall was I last year?', 'Am I taller than my brother?'],
        correct: 0,
        hints: [m`A statistical question collects many answers.`, m`Ask about a group, not one person.`],
        steps: [m`Students in a grade have different heights, so the answers vary.`, m`**Answer:** How tall are the students in my grade?`]
      },
      's3-e': {
        type: 'mc',
        prompt: m`Which statistical question could the data in the dot plot answer?`,
        image: img('dot-sizes', 'Dot plot titled Shoe Size. 5: 1 dot. 6: 3 dots. 7: 4 dots. 8: 3 dots. 9: 2 dots.'),
        options: [
          'What shoe sizes do the students on the track team wear?',
          "What is the coach's shoe size?",
          'Which store sells the most shoes?',
          'How many shoes are in one pair?'
        ],
        correct: 0,
        hints: [m`Each dot is one person's answer.`, m`The numbers are shoe sizes.`],
        steps: [m`The plot shows many shoe sizes, one per student.`, m`**Answer:** What shoe sizes do the students on the track team wear?`]
      },
      's4-a': {
        type: 'parts',
        prompt: m`Find the five-number summary for the data: 21, 14, 30, 18, 25, 16, 27, 12, 23, 20, 29.`,
        parts: [
          { label: 'A', prompt: 'Minimum', type: 'number', answer: '12' },
          { label: 'B', prompt: 'First quartile (Q1)', type: 'number', answer: '16' },
          { label: 'C', prompt: 'Median', type: 'number', answer: '21' },
          { label: 'D', prompt: 'Third quartile (Q3)', type: 'number', answer: '27' },
          { label: 'E', prompt: 'Maximum', type: 'number', answer: '30' }
        ],
        hints: [m`Order the 11 values. The median is the 6th one.`, m`Find the middle of each half.`],
        steps: [
          m`Order: 12, 14, 16, 18, 20, **21**, 23, 25, 27, 29, 30. Median $= 21$`,
          m`Lower half: 12, 14, **16**, 18, 20 → Q1 $= 16$. $\;$ Upper half: 23, 25, **27**, 29, 30 → Q3 $= 27$`,
          m`Minimum 12, maximum 30.`
        ]
      },
      's4-b': {
        type: 'parts',
        prompt: m`The box plot shows the ages of club members. Read the box plot.`,
        image: img('box-ages', 'Box plot of ages of club members on a number line from 10 to 45. Minimum 15, first quartile 20, median 25, third quartile 35, maximum 40.'),
        parts: [
          { label: 'A', prompt: 'Median', type: 'number', answer: '25' },
          { label: 'B', prompt: 'First quartile (Q1)', type: 'number', answer: '20' },
          { label: 'C', prompt: 'Third quartile (Q3)', type: 'number', answer: '35' },
          { label: 'D', prompt: 'Range', type: 'number', answer: '25' }
        ],
        hints: [m`The line in the box is the median.`, m`Range uses the ends of the whiskers.`],
        steps: [m`Median 25. Box from Q1 $= 20$ to Q3 $= 35$.`, m`Range $= 40 - 15 = 25$`]
      },
      's4-c': {
        type: 'number',
        prompt: m`The box plot shows pages read. How many pages greater is the third quartile (Q3) than the first quartile (Q1)?`,
        image: img('box-pages', 'Box plot of pages read on a number line from 28 to 64. Minimum 32, first quartile 36, median 44, third quartile 52, maximum 60.'),
        answer: '16', unit: 'pages',
        hints: [m`Read the two edges of the box.`, m`Subtract: Q3 $-$ Q1.`],
        steps: [m`Q1 $= 36$, Q3 $= 52$`, m`$52 - 36 = 16$ pages`]
      },
      's4-d': {
        type: 'mc',
        prompt: m`Use the box plot of hours online. About what fraction of the values are **greater** than 26?`,
        image: img('box-hours', 'Box plot of hours online per week on a number line from 8 to 34. Minimum 10, first quartile 14, median 20, third quartile 26, maximum 32.'),
        options: [m`$\frac{1}{4}$`, m`$\frac{1}{2}$`, m`$\frac{3}{4}$`, m`none of them`],
        correct: 0,
        hints: [m`26 is Q3, the right edge of the box.`, m`The right whisker holds about one quarter of the data.`],
        steps: [m`Values above Q3 are in the right whisker.`, m`**Answer:** about $\frac{1}{4}$`]
      },
      's4-e': {
        type: 'parts',
        prompt: m`The data are 16, 9, 21, 12, 18, 25, 14, 11, 20, 23. Find the median and the quartiles.`,
        parts: [
          { label: 'A', prompt: 'Median', type: 'number', answer: '17' },
          { label: 'B', prompt: 'First quartile (Q1)', type: 'number', answer: '12' },
          { label: 'C', prompt: 'Third quartile (Q3)', type: 'number', answer: '21' }
        ],
        hints: [m`10 values: average the 5th and 6th.`, m`Each half has 5 values.`],
        steps: [
          m`Order: 9, 11, 12, 14, **16**, **18**, 20, 21, 23, 25. Median $= \frac{16 + 18}{2} = 17$`,
          m`Lower: 9, 11, **12**, 14, 16 → Q1 $= 12$. $\;$ Upper: 18, 20, **21**, 23, 25 → Q3 $= 21$`
        ]
      },
      's5-a': {
        type: 'number',
        prompt: m`Find the **mean** of 14, 9, 20, 11, 16, 8.`,
        answer: '13',
        hints: [m`Add the 6 values.`, m`Divide by 6.`],
        steps: [m`Sum: $14 + 9 + 20 + 11 + 16 + 8 = 78$`, m`Mean: $78 \div 6 = 13$`]
      },
      's5-b': {
        type: 'number',
        prompt: m`Find the **median** of 23, 17, 30, 26, 19, 28, 21, 25.`,
        answer: '24',
        hints: [m`Order the 8 values.`, m`Average the 4th and 5th values.`],
        steps: [m`Order: 17, 19, 21, **23**, **25**, 26, 28, 30`, m`Median $= \frac{23 + 25}{2} = 24$`]
      },
      's5-c': {
        type: 'number',
        prompt: m`Find the **mode** of 12, 15, 11, 15, 13, 12, 15, 14.`,
        answer: '15',
        hints: [m`Count each value.`, m`12 appears twice. Which appears 3 times?`],
        steps: [m`11: 1, 12: 2, 13: 1, 14: 1, 15: 3`, m`**Answer:** 15`]
      },
      's5-d': {
        type: 'number',
        prompt: m`Five dogs weigh 105, 87, 120, 96, and 112 pounds. What is the **range** of the weights?`,
        answer: '33', unit: 'lb',
        hints: [m`Find the greatest and least weights.`, m`Subtract.`],
        steps: [m`Greatest 120, least 87.`, m`$120 - 87 = 33$ pounds`]
      },
      's5-e': {
        type: 'parts',
        prompt: m`The dot plot shows the number of siblings for some students.`,
        image: img('dot-siblings', 'Dot plot titled Number of Siblings. 0: 3 dots. 1: 6 dots. 2: 4 dots. 3: 2 dots. 4: 1 dot.'),
        parts: [
          { label: 'A', prompt: 'Median', type: 'number', answer: '1' },
          { label: 'B', prompt: 'Mode', type: 'number', answer: '1' },
          { label: 'C', prompt: 'Range', type: 'number', answer: '4' },
          { label: 'D', prompt: 'Mean', type: 'number', answer: '1.5' }
        ],
        hints: [m`There are 16 dots.`, m`The median is the mean of the 8th and 9th values.`],
        steps: [
          m`From the left: 0 (3 dots), then 1 (6 dots) reaches 9 values. The 8th and 9th are both 1, so the median is 1.`,
          m`Mode: 1. Range: $4 - 0 = 4$`,
          m`Sum: $0(3) + 1(6) + 2(4) + 3(2) + 4(1) = 24$. Mean $= 24 \div 16 = 1.5$`
        ]
      },
      's6-a': {
        type: 'multi',
        prompt: m`The data are 10, 12, 12, 15, 16. The value 25 is added. Select **all** the true statements.`,
        options: ['The mean increases by 2.', 'The median increases.', 'The mode stays the same.', 'The range stays the same.', 'The mean decreases.'],
        correct: [0, 1, 2],
        hints: [m`Find each measure before and after.`, m`New data: 10, 12, 12, 15, 16, 25.`],
        steps: [
          m`Before: mean $65 \div 5 = 13$, median 12, mode 12, range 6.`,
          m`After: mean $90 \div 6 = 15$, median $\frac{12 + 15}{2} = 13.5$, mode 12, range 15.`,
          m`**Answer:** the first three statements`
        ]
      },
      's6-b': {
        type: 'number',
        prompt: m`The data are 20, 24, 22, 26. The mean is 23. The value 13 is added. What is the new mean?`,
        answer: '21',
        hints: [m`Find the new sum.`, m`Divide by 5.`],
        steps: [m`$20 + 24 + 22 + 26 + 13 = 105$`, m`$105 \div 5 = 21$`]
      },
      's6-c': {
        type: 'mc',
        prompt: m`A very large value is added to a data set. Which is affected the **least**?`,
        options: ['the median', 'the mean', 'the range', 'the greatest value'],
        correct: 0,
        hints: [m`Which measure uses only the middle of the ordered data?`, m`The mean, range, and greatest value all use the new value directly.`],
        steps: [m`The median only shifts to the next middle value.`, m`**Answer:** the median`]
      },
      's6-d': {
        type: 'number',
        prompt: m`Max's mean score for 3 games is 12 points. How many points does he need in the 4th game to raise his mean to 14?`,
        answer: '20', unit: 'points',
        hints: [m`Sum $=$ mean $\times$ number of games.`, m`Compare the totals.`],
        steps: [m`Now: $12 \times 3 = 36$`, m`Needed: $14 \times 4 = 56$`, m`$56 - 36 = 20$ points`]
      },
      's6-e': {
        type: 'multi',
        prompt: m`The data are 5, 7, 7, 9, 12. The value 2 is added. Select **all** the true statements.`,
        options: ['The mean decreases.', 'The median stays the same.', 'The mode stays the same.', 'The range increases.', 'The median decreases.'],
        correct: [0, 1, 2, 3],
        hints: [m`Find each measure before and after.`, m`New data: 2, 5, 7, 7, 9, 12.`],
        steps: [
          m`Before: mean $40 \div 5 = 8$, median 7, mode 7, range 7.`,
          m`After: mean $42 \div 6 = 7$, median $\frac{7 + 7}{2} = 7$, mode 7, range 10.`,
          m`**Answer:** the first four statements`
        ]
      }
    }
  });
})();
