/*
 * Grade 6 · Topic 8 Test Review — Display, Describe, and Summarize Data (Lessons 8-1 to 8-7)
 *
 * The sections follow the question types on the Topic 8 Test, in order, with one extra skill
 * (finding the MAD and IQR) that several test questions depend on.
 * The problems come from Lessons 8-1 to 8-7 (not from the test itself).
 * Dot plots, histograms, and box plots are pictures in assets/img/g6-topic8/
 * (made by a small script from the data, so they are exact).
 * Quartiles: split the ordered data into a lower half and an upper half (leave out the median
 * when there is an odd number of values). Q1 is the median of the lower half, Q3 of the upper half.
 *
 * Text rules:  $...$ is math,  \$ is a dollar sign,  **bold**,  a blank line starts a new paragraph.
 */
(function () {
  var m = String.raw;
  var img = function (name, alt) { return { src: 'assets/img/g6-topic8/' + name + '.svg', alt: alt }; };

  var WALK = img('dot-walk', 'Dot plot titled Minutes to Walk to School, number line from 4 to 20. 6: 3 dots. 8: 3 dots. 10: 5 dots. 12: 2 dots. 14: 1 dot. 20: 1 dot.');
  var SLEEP = img('dot-sleep', 'Dot plot titled Hours of Sleep Last Night. 7: 1 dot. 8: 5 dots. 9: 3 dots. 10: 1 dot.');
  var GOALS = img('dot-goals', 'Dot plot titled Goals Scored per Game. 1: 1 dot. 2: 2 dots. 3: 3 dots. 4: 2 dots. 5: 1 dot.');
  var RUNS = img('dot-runs', 'Dot plot titled Runs Scored per Game, number line from 0 to 12. 2: 1 dot. 3: 2 dots. 4: 3 dots. 5: 2 dots. 6: 1 dot. 12: 1 dot.');
  var TEST1 = img('hist-test', 'Histogram of test scores. 60 to 69: 2 students. 70 to 79: 6. 80 to 89: 8. 90 to 99: 4.');
  var TEST2 = img('hist-test-2', 'Histogram of test scores. 60 to 69: 4 students. 70 to 79: 5. 80 to 89: 7. 90 to 99: 9.');
  var SPORT1 = img('hist-sports', 'Histogram of hours of sports per week. 0 to 2 hours: 5 students. 3 to 5: 8. 6 to 8: 6. 9 to 11: 2.');
  var SPORT2 = img('hist-sports-2', 'Histogram of hours of sports per week. 0 to 2 hours: 3 students. 3 to 5: 7. 6 to 8: 9. 9 to 11: 4.');
  var TEMPS = img('box-temps', 'Box plot of daily high temperatures in degrees Fahrenheit, number line from 55 to 85. Minimum 58, first quartile 64, median 70, third quartile 75, maximum 82.');
  var PRACTICE = img('box-practice', 'Box plot of minutes of practice, number line from 15 to 50. Minimum 20, first quartile 26, median 31, third quartile 38, maximum 45.');
  var CHORES = img('dot-chores', 'Dot plot titled Hours of Chores per Week, number line from 0 to 10. 0: 4 dots. 5: 1 dot. 6: 2 dots. 7: 3 dots. 8: 2 dots. 9: 1 dot. 10: 1 dot.');
  var TEXTS = img('dot-texts', 'Dot plot titled Texts Sent Yesterday, number line from 0 to 20. 2: 1 dot. 3: 2 dots. 4: 3 dots. 5: 2 dots. 6: 1 dot. 20: 4 dots.');

  WDMS.registerReview({
    id: 'g6-topic8',
    grade: 6,
    assessment: 'test',
    learning: true,
    title: 'Topic 8 Test Review',
    subtitle: 'Data Displays and Statistical Measures',

    sections: [
      { id: 's1', title: 'Statistical questions', lesson: '8-1', blurb: 'Match a data display to the question that produced it.' },
      { id: 's2', title: 'Describe a data set', lesson: '8-2 and 8-7', blurb: 'Range, mean, median, mode, and outliers.' },
      { id: 's3', title: 'MAD and IQR', lesson: '8-5', blurb: 'Two ways to measure how spread out data are.' },
      { id: 's4', title: 'Which measure shows the change?', lesson: '8-5 and 8-6', blurb: 'Compare two data sets with the right measure.' },
      { id: 's5', title: 'Percents from a histogram', lesson: '8-4', blurb: 'Part of the bars out of all the bars.' },
      { id: 's6', title: 'Quartiles and box plots', lesson: '8-3', blurb: 'Find the median and quartiles, then read a box plot.' },
      { id: 's7', title: 'Is the mode typical?', lesson: '8-6', blurb: 'The mode is not always a good summary.' },
      { id: 's8', title: 'Reading quartiles in words', lesson: '8-3 and 8-7', blurb: '"At least" and "at most" for 75% of the data.' },
      { id: 's9', title: 'Choose the best measures', lesson: '8-6 and 8-7', blurb: 'Outliers point to the median and IQR.' }
    ],

    problems: [
      /* ------------------------------------------------------------------ *
       * 1 · Statistical questions (Lesson 8-1)
       * ------------------------------------------------------------------ */
      {
        id: 's1-a', section: 's1', type: 'mc',
        prompt: m`Which statistical question could have produced the data in the dot plot?`,
        image: WALK,
        options: [
          'How many minutes does it take each student in Room 12 to walk to school?',
          'How many minutes does it take Mia to walk to school?',
          'How far is the school from the park?',
          'How many students in Room 12 walk to school?'
        ],
        correct: 0,
        hints: [m`Each dot is one answer. The numbers are minutes.`, m`A statistical question has answers that vary.`],
        steps: [
          m`The dot plot shows many different numbers of minutes, one for each student.`,
          m`The other questions each have a single answer.`,
          m`**Answer:** How many minutes does it take each student in Room 12 to walk to school?`
        ]
      },
      {
        id: 's1-b', section: 's1', type: 'mc',
        prompt: m`Which statistical question could have produced the data in the dot plot?`,
        image: SLEEP,
        options: [
          'How many hours did each member of the book club sleep last night?',
          'How many hours did Leo sleep last night?',
          'How many members are in the book club?',
          'What time did the book club meet?'
        ],
        correct: 0,
        hints: [m`The dot plot shows hours of sleep for several people.`, m`Look for the question with many answers.`],
        steps: [m`Each dot is one club member's hours of sleep, so the answers vary.`, m`**Answer:** How many hours did each member of the book club sleep last night?`]
      },
      {
        id: 's1-c', section: 's1', type: 'multi',
        prompt: m`Select **all** the statistical questions.`,
        options: [
          'How many minutes did each runner take to finish the race?',
          'How many runners finished the race?',
          'How much do the backpacks of 6th graders weigh?',
          'How many inches of rain fell each day in April?',
          'How long is the race course?'
        ],
        correct: [0, 2, 3],
        hints: [m`Will the answers vary?`, m`A count of one group ("how many runners") is one number.`],
        steps: [
          m`Finish times, backpack weights, and daily rainfall all vary ✓`,
          m`The number of runners and the length of the course each have one answer.`,
          m`**Answer:** the first, third, and fourth questions`
        ]
      },
      {
        id: 's1-d', section: 's1', type: 'mc',
        prompt: m`Which question is **not** a statistical question?`,
        options: [
          'How many students are in the school band?',
          'How many years has each band member played an instrument?',
          'How many minutes do band members practice each week?',
          'How old are the members of the band?'
        ],
        correct: 0,
        hints: [m`Which question has just one answer?`, m`The others ask about **each** member.`],
        steps: [m`The number of students in the band is one number, so there is no variability.`, m`**Answer:** How many students are in the school band?`]
      },

      /* ------------------------------------------------------------------ *
       * 2 · Describe a data set (Lessons 8-2 and 8-7)
       * ------------------------------------------------------------------ */
      {
        id: 's2-a', section: 's2', type: 'parts',
        prompt: m`The dot plot shows how long it takes students to walk to school. Describe the data.`,
        image: WALK,
        parts: [
          { label: 'A', prompt: 'Range', type: 'number', answer: '14', unit: 'min' },
          { label: 'B', prompt: 'Mean', type: 'number', answer: '10', unit: 'min' },
          { label: 'C', prompt: 'Mode', type: 'number', answer: '10', unit: 'min' },
          { label: 'D', prompt: 'Which value is an outlier?', type: 'number', answer: '20', unit: 'min' }
        ],
        hints: [m`There are 15 dots. Multiply each value by its number of dots to find the sum.`, m`An outlier is a value far away from the rest.`],
        steps: [
          m`Range: $20 - 6 = 14$`,
          m`Sum: $6(3) + 8(3) + 10(5) + 12(2) + 14(1) + 20(1) = 150$. Mean: $150 \div 15 = 10$`,
          m`Mode: 10 has the most dots (5).`,
          m`Outlier: 20 is far from the other values (the next greatest is 14).`
        ]
      },
      {
        id: 's2-b', section: 's2', type: 'parts',
        prompt: m`The dot plot shows how many hours some students slept last night.`,
        image: SLEEP,
        parts: [
          { label: 'A', prompt: 'Mean', type: 'number', answer: '8.4', unit: 'hours' },
          { label: 'B', prompt: 'Median', type: 'number', answer: '8', unit: 'hours' },
          { label: 'C', prompt: 'Mode', type: 'number', answer: '8', unit: 'hours' },
          { label: 'D', prompt: 'Range', type: 'number', answer: '3', unit: 'hours' }
        ],
        hints: [m`There are 10 dots.`, m`The median is the mean of the 5th and 6th values.`],
        steps: [
          m`Sum: $7(1) + 8(5) + 9(3) + 10(1) = 84$. Mean: $84 \div 10 = 8.4$`,
          m`From the left: 7 (1 dot), then 8 (5 dots) reaches 6 values. The 5th and 6th are both 8, so the median is 8.`,
          m`Mode: 8. Range: $10 - 7 = 3$`
        ]
      },
      {
        id: 's2-c', section: 's2', type: 'parts',
        prompt: m`A player scored these points in 7 games: 14, 18, 9, 22, 18, 15, 51.`,
        parts: [
          { label: 'A', prompt: 'Mean', type: 'number', answer: '21', unit: 'points' },
          { label: 'B', prompt: 'Median', type: 'number', answer: '18', unit: 'points' },
          { label: 'C', prompt: 'Mode', type: 'number', answer: '18', unit: 'points' },
          { label: 'D', prompt: 'Which value is an outlier?', type: 'number', answer: '51', unit: 'points' }
        ],
        hints: [m`Order the data: 9, 14, 15, 18, 18, 22, 51.`, m`Which value is far from the others?`],
        steps: [
          m`Sum: $14 + 18 + 9 + 22 + 18 + 15 + 51 = 147$. Mean: $147 \div 7 = 21$`,
          m`Order: 9, 14, 15, **18**, 18, 22, 51. Median: 18. Mode: 18`,
          m`51 is much greater than the others, so it is an outlier.`
        ]
      },
      {
        id: 's2-d', section: 's2', type: 'parts',
        prompt: m`The ages of 8 campers are 11, 12, 12, 13, 12, 14, 11, 13.`,
        parts: [
          { label: 'A', prompt: 'Mean', type: 'number', answer: '12.25', unit: 'years' },
          { label: 'B', prompt: 'Median', type: 'number', answer: '12', unit: 'years' },
          { label: 'C', prompt: 'Mode', type: 'number', answer: '12', unit: 'years' },
          { label: 'D', prompt: 'Range', type: 'number', answer: '3', unit: 'years' }
        ],
        hints: [m`Order: 11, 11, 12, 12, 12, 13, 13, 14.`, m`With 8 values, the median is the mean of the 4th and 5th.`],
        steps: [
          m`Sum: $11 + 12 + 12 + 13 + 12 + 14 + 11 + 13 = 98$. Mean: $98 \div 8 = 12.25$`,
          m`Order: 11, 11, 12, **12**, **12**, 13, 13, 14. Median: 12`,
          m`Mode: 12 (3 times). Range: $14 - 11 = 3$`
        ]
      },

      /* ------------------------------------------------------------------ *
       * 3 · MAD and IQR (Lesson 8-5)
       * ------------------------------------------------------------------ */
      {
        id: 's3-a', section: 's3', type: 'parts',
        prompt: m`Find the mean and the **mean absolute deviation** (MAD) of 4, 7, 8, 10, 11.`,
        parts: [
          { label: 'A', prompt: 'Mean', type: 'number', answer: '8' },
          { label: 'B', prompt: 'MAD', type: 'number', answer: '2' }
        ],
        hints: [m`First find the mean.`, m`Find how far each value is from the mean, then find the mean of those distances.`],
        steps: [
          m`Mean: $(4 + 7 + 8 + 10 + 11) \div 5 = 40 \div 5 = 8$`,
          m`Distances from 8: $\lvert 4 - 8 \rvert = 4$, $\;1$, $\;0$, $\;2$, $\;3$`,
          m`MAD: $(4 + 1 + 0 + 2 + 3) \div 5 = 10 \div 5 = 2$`
        ]
      },
      {
        id: 's3-b', section: 's3', type: 'number',
        prompt: m`Find the **interquartile range** (IQR) of 3, 5, 6, 8, 9, 12, 14, 15.`,
        answer: '7.5',
        hints: [m`There are 8 values. The lower half is the first 4 and the upper half is the last 4.`, m`IQR $=$ Q3 $-$ Q1.`],
        steps: [
          m`Lower half: 3, 5, 6, 8 → Q1 $= \frac{5 + 6}{2} = 5.5$`,
          m`Upper half: 9, 12, 14, 15 → Q3 $= \frac{12 + 14}{2} = 13$`,
          m`IQR $= 13 - 5.5 = 7.5$`
        ]
      },
      {
        id: 's3-c', section: 's3', type: 'number',
        prompt: m`Find the **MAD** of 12, 15, 18, 21, 24.`,
        answer: '3.6',
        hints: [m`The mean is 18.`, m`Distances from 18: 6, 3, 0, 3, 6.`],
        steps: [m`Mean: $90 \div 5 = 18$`, m`Distances: 6, 3, 0, 3, 6. Sum: 18`, m`MAD: $18 \div 5 = 3.6$`]
      },
      {
        id: 's3-d', section: 's3', type: 'mc',
        prompt: m`The MAD of a set of quiz scores is 2 points. What does this mean?`,
        options: [
          'On average, the scores are 2 points away from the mean.',
          'Every score is exactly 2 points from the mean.',
          'The greatest score is 2 points more than the least.',
          'The mean score is 2 points.'
        ],
        correct: 0,
        hints: [m`MAD stands for **mean** absolute deviation.`, m`It is an average distance, so some scores are closer and some are farther.`],
        steps: [m`The MAD is the average distance of the values from the mean.`, m`**Answer:** on average, the scores are 2 points from the mean`]
      },

      /* ------------------------------------------------------------------ *
       * 4 · Which measure shows the change? (Lessons 8-5 and 8-6)
       * ------------------------------------------------------------------ */
      {
        id: 's4-a', section: 's4', type: 'mc',
        prompt: m`Lia's quiz scores for two weeks are shown. Lia says her scores became more **consistent** (closer together). Which measure best supports her claim?`,
        table: { headers: ['Week', 'Scores'], rows: [['Week 1', '70, 90, 80, 60, 100'], ['Week 2', '78, 84, 80, 82, 76']] },
        options: [
          'The MAD went down from 12 to 2.4.',
          'The mean stayed at 80.',
          'The median stayed at 80.',
          'The greatest score went down.'
        ],
        correct: 0,
        hints: [m`"Consistent" is about spread, not center.`, m`Measures of variability: range, IQR, MAD.`],
        steps: [
          m`Both weeks have mean 80 and median 80, so the centers did not change.`,
          m`Week 1 MAD: distances 10, 10, 0, 20, 20 → $60 \div 5 = 12$. Week 2 MAD: 2, 4, 0, 2, 4 → $12 \div 5 = 2.4$`,
          m`A smaller MAD means the scores are closer together. **Answer:** the MAD went down`
        ]
      },
      {
        id: 's4-b', section: 's4', type: 'parts',
        prompt: m`Ben's long-jump distances (feet) for two weeks are shown. Find the MAD for each week.`,
        table: { headers: ['Week', 'Distances (ft)'], rows: [['Week 1', '9, 13, 11, 7, 15'], ['Week 2', '10, 12, 11, 11, 11']] },
        parts: [
          { label: 'A', prompt: 'Week 1 MAD', type: 'number', answer: '2.4', unit: 'ft' },
          { label: 'B', prompt: 'Week 2 MAD', type: 'number', answer: '0.4', unit: 'ft' }
        ],
        hints: [m`Both weeks have a mean of 11.`, m`Find each distance from 11, then average the distances.`],
        steps: [
          m`Week 1 mean: $55 \div 5 = 11$. Distances: 2, 2, 0, 4, 4. MAD: $12 \div 5 = 2.4$`,
          m`Week 2 mean: $55 \div 5 = 11$. Distances: 1, 1, 0, 0, 0. MAD: $2 \div 5 = 0.4$`,
          m`Week 2's jumps are much more consistent.`
        ]
      },
      {
        id: 's4-c', section: 's4', type: 'mc',
        prompt: m`Two players have the same mean number of points per game. Player A's IQR is 4 points. Player B's IQR is 12 points. Which statement is true?`,
        options: [
          "Player A's scores are more consistent.",
          "Player B's scores are more consistent.",
          'Player B scores more points than Player A.',
          'The players score the same in every game.'
        ],
        correct: 0,
        hints: [m`The IQR measures the spread of the middle half of the data.`, m`Smaller spread means more consistent.`],
        steps: [m`A smaller IQR means the middle half of the scores are closer together.`, m`$4 < 12$, so **Player A** is more consistent.`]
      },

      /* ------------------------------------------------------------------ *
       * 5 · Percents from a histogram (Lesson 8-4)
       * ------------------------------------------------------------------ */
      {
        id: 's5-a', section: 's5', type: 'number',
        prompt: m`The histogram shows students' test scores. What percent of the students scored **80 or higher**?`,
        image: TEST1,
        answer: '60', unit: '%',
        hints: [m`Find the total number of students first.`, m`80 or higher: the 80–89 and 90–99 bars.`],
        steps: [m`Total: $2 + 6 + 8 + 4 = 20$ students`, m`80 or higher: $8 + 4 = 12$`, m`$\frac{12}{20} = \frac{60}{100} = 60\%$`]
      },
      {
        id: 's5-b', section: 's5', type: 'number',
        prompt: m`Use the same histogram. What percent of the students scored from **70 to 89**?`,
        image: TEST1,
        answer: '70', unit: '%',
        hints: [m`Use the 70–79 and 80–89 bars.`, m`There are 20 students in all.`],
        steps: [m`70 to 89: $6 + 8 = 14$`, m`$\frac{14}{20} = \frac{70}{100} = 70\%$`]
      },
      {
        id: 's5-c', section: 's5', type: 'number',
        prompt: m`The histogram shows how many hours students play sports each week. What percent of the students play **6 or more** hours? Round to the nearest whole percent.`,
        image: SPORT1,
        answer: '38', unit: '%',
        hints: [m`Total: add all the bars.`, m`6 or more: the 6–8 and 9–11 bars.`],
        steps: [m`Total: $5 + 8 + 6 + 2 = 21$`, m`6 or more: $6 + 2 = 8$`, m`$8 \div 21 \approx 0.381$, which is about 38%`]
      },
      {
        id: 's5-d', section: 's5', type: 'number',
        prompt: m`Use the sports histogram. How many students play sports **5 hours or less** each week?`,
        image: SPORT1,
        answer: '13', unit: 'students',
        hints: [m`5 or less: the 0–2 and 3–5 bars.`, m`Add the two bars.`],
        steps: [m`$5 + 8 = 13$`, m`**Answer:** 13 students`]
      },

      /* ------------------------------------------------------------------ *
       * 6 · Quartiles and box plots (Lesson 8-3)
       * ------------------------------------------------------------------ */
      {
        id: 's6-a', section: 's6', type: 'parts',
        prompt: m`The numbers of push-ups 9 students did are 15, 22, 18, 30, 25, 12, 27, 20, 24. Find the median and quartiles.`,
        parts: [
          { label: 'A', prompt: 'Median', type: 'number', answer: '22', unit: 'push-ups' },
          { label: 'B', prompt: 'First quartile (Q1)', type: 'number', answer: '16.5', unit: 'push-ups' },
          { label: 'C', prompt: 'Third quartile (Q3)', type: 'number', answer: '26', unit: 'push-ups' }
        ],
        hints: [m`Order the data. The median is the 5th value.`, m`Each half has 4 values, so average the two middle values of each half.`],
        steps: [
          m`Order: 12, 15, 18, 20, **22**, 24, 25, 27, 30. Median $= 22$`,
          m`Lower half: 12, 15, 18, 20 → Q1 $= \frac{15 + 18}{2} = 16.5$`,
          m`Upper half: 24, 25, 27, 30 → Q3 $= \frac{25 + 27}{2} = 26$`
        ]
      },
      {
        id: 's6-b', section: 's6', type: 'parts',
        prompt: m`The box plot shows daily high temperatures for a month.`,
        image: TEMPS,
        parts: [
          { label: 'A', prompt: 'Median', type: 'number', answer: '70', unit: '°F' },
          { label: 'B', prompt: 'First quartile (Q1)', type: 'number', answer: '64', unit: '°F' },
          { label: 'C', prompt: 'Third quartile (Q3)', type: 'number', answer: '75', unit: '°F' },
          { label: 'D', prompt: 'IQR', type: 'number', answer: '11', unit: '°F' }
        ],
        hints: [m`The line in the box is the median. The box edges are Q1 and Q3.`, m`IQR $=$ Q3 $-$ Q1.`],
        steps: [m`Median 70°F. Box from Q1 $= 64$ to Q3 $= 75$.`, m`IQR $= 75 - 64 = 11$°F`]
      },
      {
        id: 's6-c', section: 's6', type: 'number',
        prompt: m`The box plot shows how many minutes students practiced piano. What is the **range**?`,
        image: PRACTICE,
        answer: '25', unit: 'min',
        hints: [m`The whiskers end at the minimum and maximum.`, m`Range $=$ maximum $-$ minimum.`],
        steps: [m`Minimum 20, maximum 45.`, m`$45 - 20 = 25$ minutes`]
      },
      {
        id: 's6-d', section: 's6', type: 'mc',
        prompt: m`Use the practice box plot. Which statement is true?`,
        image: PRACTICE,
        options: [
          'About half of the students practiced 31 minutes or less.',
          'Most students practiced more than 38 minutes.',
          'The median is 45 minutes.',
          'The IQR is 25 minutes.'
        ],
        correct: 0,
        hints: [m`The median splits the data in half.`, m`Check the IQR: Q3 $-$ Q1.`],
        steps: [
          m`The median is 31, so about half the values are 31 or less ✓`,
          m`Only about $\frac{1}{4}$ are above 38. The median is 31, not 45. IQR $= 38 - 26 = 12$.`,
          m`**Answer:** about half practiced 31 minutes or less`
        ]
      },

      /* ------------------------------------------------------------------ *
       * 7 · Is the mode typical? (Lesson 8-6)
       * ------------------------------------------------------------------ */
      {
        id: 's7-a', section: 's7', type: 'mc',
        prompt: m`Jade says, "The typical student does 0 hours of chores a week, because 0 is the mode." Is she right?`,
        image: CHORES,
        options: [
          'No. Most students do 5 to 10 hours. The median, 6.5 hours, is more typical.',
          'Yes. The mode always shows the typical value.',
          'Yes. 0 appears most often, so most students do no chores.',
          'No. The mode is 7 hours.'
        ],
        correct: 0,
        hints: [m`How many students do 0 hours? How many do 5 or more?`, m`The mode can be far from where most of the data are.`],
        steps: [
          m`0 has the most dots (4), so 0 is the mode. But 10 of the 14 students do 5 to 10 hours.`,
          m`Median: the 7th and 8th values are 6 and 7, so the median is $\frac{6 + 7}{2} = 6.5$.`,
          m`**Answer:** No. The median (6.5 hours) describes a typical student better.`
        ]
      },
      {
        id: 's7-b', section: 's7', type: 'number',
        prompt: m`Use the chores dot plot. What is the **median** number of hours?`,
        image: CHORES,
        answer: '6.5', unit: 'hours',
        hints: [m`There are 14 dots, so the median is the mean of the 7th and 8th values.`, m`Count from the left.`],
        steps: [
          m`Order: 0, 0, 0, 0, 5, 6, **6**, **7**, 7, 7, 8, 8, 9, 10`,
          m`Median $= \frac{6 + 7}{2} = 6.5$ hours`
        ]
      },
      {
        id: 's7-c', section: 's7', type: 'mc',
        prompt: m`For which situation is the **mode** the most useful measure?`,
        options: [
          'A store wants to know which shoe size to order the most of.',
          'A teacher wants to know the average score on a test.',
          'A coach wants to know how spread out the race times are.',
          'A city wants to know the middle price of homes.'
        ],
        correct: 0,
        hints: [m`The mode is the value that appears most often.`, m`Which question asks "which value is most common"?`],
        steps: [m`The store needs the most common shoe size: that is the mode.`, m`Average → mean. Spread → range, IQR, or MAD. Middle → median.`, m`**Answer:** the shoe store`]
      },

      /* ------------------------------------------------------------------ *
       * 8 · Reading quartiles in words (Lessons 8-3 and 8-7)
       * ------------------------------------------------------------------ */
      {
        id: 's8-a', section: 's8', type: 'number',
        prompt: m`Use the temperature box plot. Complete the sentence: On 75% of the days, the high temperature was **at least** ___ °F.`,
        image: TEMPS,
        answer: '64', unit: '°F',
        hints: [m`75% of the data are at or above Q1.`, m`Q1 is the left edge of the box.`],
        steps: [m`About 25% of the values are below Q1, so 75% are at or above it.`, m`Q1 $= 64$. **Answer:** 64°F`]
      },
      {
        id: 's8-b', section: 's8', type: 'number',
        prompt: m`Use the practice box plot. Complete the sentence: 75% of the students practiced **at most** ___ minutes.`,
        image: PRACTICE,
        answer: '38', unit: 'min',
        hints: [m`"At most" means that number or less.`, m`75% of the data are at or below Q3.`],
        steps: [m`About 75% of the values are at or below Q3.`, m`Q3 $= 38$. **Answer:** 38 minutes`]
      },
      {
        id: 's8-c', section: 's8', type: 'number',
        prompt: m`The scores are 12, 15, 17, 18, 20, 21, 23, 26. Complete the sentence: 75% of the scores are **at least** ___.`,
        answer: '16',
        hints: [m`You need Q1.`, m`The lower half is 12, 15, 17, 18.`],
        steps: [m`Lower half: 12, 15, 17, 18 → Q1 $= \frac{15 + 17}{2} = 16$`, m`6 of the 8 scores (75%) are 16 or more. **Answer:** 16`]
      },

      /* ------------------------------------------------------------------ *
       * 9 · Choose the best measures (Lessons 8-6 and 8-7)
       * ------------------------------------------------------------------ */
      {
        id: 's9-a', section: 's9', type: 'mc',
        prompt: m`The minutes Sam spent on homework each day were 25, 28, 30, 27, 26, 29, 70. Which measures best describe the center and the variability?`,
        options: ['median and IQR', 'mean and MAD', 'mean and range', 'mode and MAD'],
        correct: 0,
        hints: [m`Is there an outlier?`, m`The median and IQR are not pulled much by an outlier.`],
        steps: [m`70 is an outlier: far above the other values (25 to 30).`, m`The mean and MAD use every value, so the outlier pulls them.`, m`**Answer:** median and IQR`]
      },
      {
        id: 's9-b', section: 's9', type: 'mc',
        prompt: m`The data are 12, 14, 15, 16, 18. There are no outliers, and the data are spread evenly around the center. Which measures best describe the data?`,
        options: ['mean and MAD', 'mode and range', 'mode and IQR', 'There is no good measure.'],
        correct: 0,
        hints: [m`With no outliers, the mean is a good measure of center.`, m`MAD goes with the mean.`],
        steps: [m`No outliers and a balanced shape: the mean is a good center.`, m`The MAD measures spread around the mean.`, m`**Answer:** mean and MAD`]
      },
      {
        id: 's9-c', section: 's9', type: 'parts',
        prompt: m`Use Sam's homework data: 25, 28, 30, 27, 26, 29, 70.`,
        parts: [
          { label: 'A', prompt: 'Median', type: 'number', answer: '28', unit: 'min' },
          { label: 'B', prompt: 'IQR', type: 'number', answer: '4', unit: 'min' }
        ],
        hints: [m`Order: 25, 26, 27, 28, 29, 30, 70.`, m`Leave the median out of the halves.`],
        steps: [
          m`Order: 25, 26, 27, **28**, 29, 30, 70. Median $= 28$`,
          m`Lower half: 25, **26**, 27 → Q1 $= 26$. $\;$ Upper half: 29, **30**, 70 → Q3 $= 30$`,
          m`IQR $= 30 - 26 = 4$`
        ]
      },
      {
        id: 's9-d', section: 's9', type: 'mc',
        prompt: m`Why is the median a better measure of center than the mean for Sam's data (25, 28, 30, 27, 26, 29, 70)?`,
        options: [
          'The outlier, 70, pulls the mean up to about 33.6, which is more than 6 of the 7 values.',
          'The median is always greater than the mean.',
          'The mean cannot be found when there is an outlier.',
          'The median uses every value in the data.'
        ],
        correct: 0,
        hints: [m`Find the mean.`, m`Compare the mean with the values.`],
        steps: [
          m`Mean: $235 \div 7 \approx 33.6$`,
          m`33.6 is greater than every value except 70, so it doesn't describe a typical day. The median, 28, does.`,
          m`**Answer:** the outlier pulls the mean up`
        ]
      }
    ],

    /* ==================================================================== *
     * Twins: a fresh problem of the same kind for each problem above.
     * ==================================================================== */
    twins: {
      's1-a': {
        type: 'mc',
        prompt: m`Which statistical question could have produced the data in the dot plot?`,
        image: GOALS,
        options: [
          'How many goals did the team score in each game this season?',
          'How many goals did the team score in its first game?',
          'How many games did the team play this season?',
          'Who scored the most goals on the team?'
        ],
        correct: 0,
        hints: [m`Each dot is one game.`, m`The question must have many number answers.`],
        steps: [m`Each dot is the number of goals in one game, so the answers vary.`, m`**Answer:** How many goals did the team score in each game this season?`]
      },
      's1-b': {
        type: 'mc',
        prompt: m`Which statistical question could have produced the data in the dot plot?`,
        image: RUNS,
        options: [
          'How many runs did the Hawks score in each of their games?',
          'How many runs did the Hawks score last night?',
          'How many players are on the Hawks?',
          'Did the Hawks win their last game?'
        ],
        correct: 0,
        hints: [m`Each dot is one answer.`, m`Look for a question with many number answers.`],
        steps: [m`The dots show runs in many games, so the answers vary.`, m`**Answer:** How many runs did the Hawks score in each of their games?`]
      },
      's1-c': {
        type: 'multi',
        prompt: m`Select **all** the statistical questions.`,
        options: [
          'How many minutes long is each song on my playlist?',
          'How many songs are on my playlist?',
          'What are the heights of the sunflowers in the garden?',
          'How much does each 6th grader spend on lunch?',
          'How tall is the tallest sunflower?'
        ],
        correct: [0, 2, 3],
        hints: [m`Look for questions with many different answers.`, m`"Each" and "the heights" are clues.`],
        steps: [m`Song lengths, sunflower heights, and lunch costs vary ✓`, m`The number of songs and the tallest sunflower each have one answer.`, m`**Answer:** the first, third, and fourth questions`]
      },
      's1-d': {
        type: 'mc',
        prompt: m`Which question is **not** a statistical question?`,
        options: [
          'How many days are in a leap year?',
          'How many days was each student absent this year?',
          'How many hours of TV do families watch each week?',
          'How many letters are in the names of the students in my class?'
        ],
        correct: 0,
        hints: [m`Which question always has the same answer?`, m`A leap year always has the same number of days.`],
        steps: [m`A leap year always has 366 days: no variability.`, m`**Answer:** How many days are in a leap year?`]
      },
      's2-a': {
        type: 'parts',
        prompt: m`The dot plot shows how many runs a team scored in each game. Describe the data.`,
        image: RUNS,
        parts: [
          { label: 'A', prompt: 'Range', type: 'number', answer: '10', unit: 'runs' },
          { label: 'B', prompt: 'Mean', type: 'number', answer: '4.8', unit: 'runs' },
          { label: 'C', prompt: 'Mode', type: 'number', answer: '4', unit: 'runs' },
          { label: 'D', prompt: 'Which value is an outlier?', type: 'number', answer: '12', unit: 'runs' }
        ],
        hints: [m`There are 10 dots.`, m`Which value is far from the rest?`],
        steps: [
          m`Range: $12 - 2 = 10$`,
          m`Sum: $2(1) + 3(2) + 4(3) + 5(2) + 6(1) + 12(1) = 48$. Mean: $48 \div 10 = 4.8$`,
          m`Mode: 4. Outlier: 12 (the next greatest value is 6).`
        ]
      },
      's2-b': {
        type: 'parts',
        prompt: m`The dot plot shows the goals a team scored in each game.`,
        image: GOALS,
        parts: [
          { label: 'A', prompt: 'Mean', type: 'number', answer: '3', unit: 'goals' },
          { label: 'B', prompt: 'Median', type: 'number', answer: '3', unit: 'goals' },
          { label: 'C', prompt: 'Mode', type: 'number', answer: '3', unit: 'goals' },
          { label: 'D', prompt: 'Range', type: 'number', answer: '4', unit: 'goals' }
        ],
        hints: [m`There are 9 dots. The median is the 5th value.`, m`Multiply each value by its number of dots to find the sum.`],
        steps: [
          m`Sum: $1(1) + 2(2) + 3(3) + 4(2) + 5(1) = 27$. Mean: $27 \div 9 = 3$`,
          m`Order: 1, 2, 2, 3, **3**, 3, 4, 4, 5. Median: 3. Mode: 3`,
          m`Range: $5 - 1 = 4$`
        ]
      },
      's2-c': {
        type: 'parts',
        prompt: m`A student's quiz scores are 25, 31, 28, 6, 30, 28, 27.`,
        parts: [
          { label: 'A', prompt: 'Mean', type: 'number', answer: '25' },
          { label: 'B', prompt: 'Median', type: 'number', answer: '28' },
          { label: 'C', prompt: 'Mode', type: 'number', answer: '28' },
          { label: 'D', prompt: 'Which value is an outlier?', type: 'number', answer: '6' }
        ],
        hints: [m`Order: 6, 25, 27, 28, 28, 30, 31.`, m`An outlier can be very low, too.`],
        steps: [
          m`Sum: $25 + 31 + 28 + 6 + 30 + 28 + 27 = 175$. Mean: $175 \div 7 = 25$`,
          m`Order: 6, 25, 27, **28**, 28, 30, 31. Median: 28. Mode: 28`,
          m`6 is far below the others, so it is an outlier.`
        ]
      },
      's2-d': {
        type: 'parts',
        prompt: m`The numbers of pets in 8 homes are 6, 8, 7, 9, 8, 10, 8, 9.`,
        parts: [
          { label: 'A', prompt: 'Mean', type: 'number', answer: '8.125' },
          { label: 'B', prompt: 'Median', type: 'number', answer: '8' },
          { label: 'C', prompt: 'Mode', type: 'number', answer: '8' },
          { label: 'D', prompt: 'Range', type: 'number', answer: '4' }
        ],
        hints: [m`Order: 6, 7, 8, 8, 8, 9, 9, 10.`, m`The median is the mean of the 4th and 5th values.`],
        steps: [
          m`Sum: 65. Mean: $65 \div 8 = 8.125$`,
          m`Order: 6, 7, 8, **8**, **8**, 9, 9, 10. Median: 8. Mode: 8`,
          m`Range: $10 - 6 = 4$`
        ]
      },
      's3-a': {
        type: 'parts',
        prompt: m`Find the mean and the **MAD** of 3, 6, 9, 10, 12.`,
        parts: [
          { label: 'A', prompt: 'Mean', type: 'number', answer: '8' },
          { label: 'B', prompt: 'MAD', type: 'number', answer: '2.8' }
        ],
        hints: [m`Mean first.`, m`Average the distances from the mean.`],
        steps: [
          m`Mean: $40 \div 5 = 8$`,
          m`Distances from 8: 5, 2, 1, 2, 4. Sum: 14`,
          m`MAD: $14 \div 5 = 2.8$`
        ]
      },
      's3-b': {
        type: 'number',
        prompt: m`Find the **IQR** of 10, 13, 15, 18, 20, 24, 27, 30.`,
        answer: '11.5',
        hints: [m`Lower half: the first 4 values. Upper half: the last 4.`, m`IQR $=$ Q3 $-$ Q1.`],
        steps: [m`Q1 $= \frac{13 + 15}{2} = 14$`, m`Q3 $= \frac{24 + 27}{2} = 25.5$`, m`IQR $= 25.5 - 14 = 11.5$`]
      },
      's3-c': {
        type: 'number',
        prompt: m`Find the **MAD** of 5, 9, 10, 11, 15.`,
        answer: '2.4',
        hints: [m`The mean is 10.`, m`Distances: 5, 1, 0, 1, 5.`],
        steps: [m`Mean: $50 \div 5 = 10$`, m`Distances sum: $5 + 1 + 0 + 1 + 5 = 12$`, m`MAD: $12 \div 5 = 2.4$`]
      },
      's3-d': {
        type: 'mc',
        prompt: m`The IQR of the heights of a group of plants is 10 cm. What does this mean?`,
        options: [
          'The middle half of the heights are spread over 10 cm.',
          'Every plant is 10 cm tall.',
          'The tallest plant is 10 cm taller than the shortest.',
          'The mean height is 10 cm.'
        ],
        correct: 0,
        hints: [m`IQR $=$ Q3 $-$ Q1.`, m`Q1 to Q3 holds the middle 50% of the data.`],
        steps: [m`The IQR is the spread of the middle 50% of the data.`, m`**Answer:** the middle half of the heights are spread over 10 cm`]
      },
      's4-a': {
        type: 'mc',
        prompt: m`Omar's times (minutes) to run a trail are shown for two months. Omar says he got **faster**. Which measure best supports his claim?`,
        table: { headers: ['Month', 'Times (min)'], rows: [['Month 1', '30, 26, 28, 32, 24'], ['Month 2', '25, 23, 24, 22, 26']] },
        options: [
          'The mean time went down from 28 to 24 minutes.',
          'The range went down from 8 to 4 minutes.',
          'Neither month has a mode.',
          'Both months have 5 times.'
        ],
        correct: 0,
        hints: [m`"Faster" is about a typical time, so use a measure of center.`, m`A smaller time means faster.`],
        steps: [
          m`Month 1 mean: $140 \div 5 = 28$. Month 2 mean: $120 \div 5 = 24$`,
          m`The typical time dropped by 4 minutes. (A smaller range shows consistency, not speed.)`,
          m`**Answer:** the mean went down from 28 to 24`
        ]
      },
      's4-b': {
        type: 'parts',
        prompt: m`Ana's bowling scores for two weeks are shown. Find the MAD for each week.`,
        table: { headers: ['Week', 'Scores'], rows: [['Week 1', '90, 110, 100, 80, 120'], ['Week 2', '98, 102, 100, 99, 101']] },
        parts: [
          { label: 'A', prompt: 'Week 1 MAD', type: 'number', answer: '12' },
          { label: 'B', prompt: 'Week 2 MAD', type: 'number', answer: '1.2' }
        ],
        hints: [m`Both weeks have a mean of 100.`, m`Average the distances from 100.`],
        steps: [
          m`Week 1: distances 10, 10, 0, 20, 20 → $60 \div 5 = 12$`,
          m`Week 2: distances 2, 2, 0, 1, 1 → $6 \div 5 = 1.2$`
        ]
      },
      's4-c': {
        type: 'mc',
        prompt: m`Two classes have the same median test score. Class A's IQR is 15 points. Class B's IQR is 6 points. Which statement is true?`,
        options: ["Class B's scores are closer together.", "Class A's scores are closer together.", 'Class A scored higher.', 'Both classes have the same scores.'],
        correct: 0,
        hints: [m`IQR measures spread.`, m`Smaller IQR → closer together.`],
        steps: [m`$6 < 15$, so Class B's middle half of scores is less spread out.`, m`**Answer:** Class B's scores are closer together`]
      },
      's5-a': {
        type: 'number',
        prompt: m`The histogram shows test scores. What percent of the students scored **80 or higher**?`,
        image: TEST2,
        answer: '64', unit: '%',
        hints: [m`Total all the bars.`, m`Use the 80–89 and 90–99 bars.`],
        steps: [m`Total: $4 + 5 + 7 + 9 = 25$`, m`80 or higher: $7 + 9 = 16$`, m`$\frac{16}{25} = \frac{64}{100} = 64\%$`]
      },
      's5-b': {
        type: 'number',
        prompt: m`Use the same histogram. What percent of the students scored from **70 to 89**?`,
        image: TEST2,
        answer: '48', unit: '%',
        hints: [m`Use the 70–79 and 80–89 bars.`, m`There are 25 students.`],
        steps: [m`$5 + 7 = 12$`, m`$\frac{12}{25} = \frac{48}{100} = 48\%$`]
      },
      's5-c': {
        type: 'number',
        prompt: m`The histogram shows hours of sports per week. What percent of the students play **6 or more** hours? Round to the nearest whole percent.`,
        image: SPORT2,
        answer: '57', unit: '%',
        hints: [m`Total all the bars.`, m`Use the 6–8 and 9–11 bars.`],
        steps: [m`Total: $3 + 7 + 9 + 4 = 23$`, m`6 or more: $9 + 4 = 13$`, m`$13 \div 23 \approx 0.565$, which is about 57%`]
      },
      's5-d': {
        type: 'number',
        prompt: m`Use the sports histogram. How many students play sports **5 hours or less** each week?`,
        image: SPORT2,
        answer: '10', unit: 'students',
        hints: [m`Use the 0–2 and 3–5 bars.`, m`Add them.`],
        steps: [m`$3 + 7 = 10$`, m`**Answer:** 10 students`]
      },
      's6-a': {
        type: 'parts',
        prompt: m`The numbers of laps 9 swimmers swam are 8, 14, 11, 20, 17, 9, 15, 13, 19. Find the median and quartiles.`,
        parts: [
          { label: 'A', prompt: 'Median', type: 'number', answer: '14', unit: 'laps' },
          { label: 'B', prompt: 'First quartile (Q1)', type: 'number', answer: '10', unit: 'laps' },
          { label: 'C', prompt: 'Third quartile (Q3)', type: 'number', answer: '18', unit: 'laps' }
        ],
        hints: [m`Order the data. The median is the 5th value.`, m`Each half has 4 values.`],
        steps: [
          m`Order: 8, 9, 11, 13, **14**, 15, 17, 19, 20. Median $= 14$`,
          m`Lower half: 8, 9, 11, 13 → Q1 $= \frac{9 + 11}{2} = 10$`,
          m`Upper half: 15, 17, 19, 20 → Q3 $= \frac{17 + 19}{2} = 18$`
        ]
      },
      's6-b': {
        type: 'parts',
        prompt: m`The box plot shows minutes of piano practice.`,
        image: PRACTICE,
        parts: [
          { label: 'A', prompt: 'Median', type: 'number', answer: '31', unit: 'min' },
          { label: 'B', prompt: 'First quartile (Q1)', type: 'number', answer: '26', unit: 'min' },
          { label: 'C', prompt: 'Third quartile (Q3)', type: 'number', answer: '38', unit: 'min' },
          { label: 'D', prompt: 'IQR', type: 'number', answer: '12', unit: 'min' }
        ],
        hints: [m`The line in the box is the median.`, m`IQR $=$ Q3 $-$ Q1.`],
        steps: [m`Median 31. Q1 $= 26$, Q3 $= 38$.`, m`IQR $= 38 - 26 = 12$`]
      },
      's6-c': {
        type: 'number',
        prompt: m`Use the temperature box plot. What is the **range**?`,
        image: TEMPS,
        answer: '24', unit: '°F',
        hints: [m`Read the ends of the whiskers.`, m`Range $=$ maximum $-$ minimum.`],
        steps: [m`Minimum 58, maximum 82.`, m`$82 - 58 = 24$°F`]
      },
      's6-d': {
        type: 'mc',
        prompt: m`Use the temperature box plot. Which statement is true?`,
        image: TEMPS,
        options: [
          'About one fourth of the days had a high of 75°F or more.',
          'About half of the days had a high above 75°F.',
          'The coldest high temperature was 64°F.',
          'The IQR is 24°F.'
        ],
        correct: 0,
        hints: [m`75 is Q3.`, m`The right whisker holds about one fourth of the data.`],
        steps: [m`About $\frac{1}{4}$ of the values are at or above Q3 $= 75$ ✓`, m`The minimum is 58, and the IQR is $75 - 64 = 11$.`, m`**Answer:** about one fourth of the days had 75°F or more`]
      },
      's7-a': {
        type: 'mc',
        prompt: m`Ty says, "Most students sent 20 texts yesterday, because 20 is the mode." Is he right?`,
        image: TEXTS,
        options: [
          'No. 9 of the 13 students sent 6 or fewer texts. The median, 5, is more typical.',
          'Yes. The mode is always the most typical value.',
          'Yes. 20 has the most dots, so most students sent 20.',
          'No. The mode is 4 texts.'
        ],
        correct: 0,
        hints: [m`Count the dots at 20, then count the rest.`, m`Where are most of the dots?`],
        steps: [
          m`20 has 4 dots, the most of any value, so it is the mode. But 9 of the 13 students sent 2 to 6 texts.`,
          m`The median is the 7th value: 2, 3, 3, 4, 4, 4, **5**, … so the median is 5.`,
          m`**Answer:** No. The median (5 texts) is more typical.`
        ]
      },
      's7-b': {
        type: 'number',
        prompt: m`Use the texts dot plot. What is the **median** number of texts?`,
        image: TEXTS,
        answer: '5', unit: 'texts',
        hints: [m`There are 13 dots. The median is the 7th value.`, m`Count from the left.`],
        steps: [m`Order: 2, 3, 3, 4, 4, 4, **5**, 5, 6, 20, 20, 20, 20`, m`Median: 5 texts`]
      },
      's7-c': {
        type: 'mc',
        prompt: m`For which question is the **mode** the best measure to use?`,
        options: [
          'What is the most common number of people in a car at the school drop-off?',
          'What is the average distance students live from school?',
          'How spread out are the heights of the players?',
          'What is the middle price of the bikes in the store?'
        ],
        correct: 0,
        hints: [m`The mode answers "which value is most common?"`, m`Look for the words "most common."`],
        steps: [m`"Most common" is the mode.`, m`Average → mean. Spread → range, IQR, or MAD. Middle → median.`, m`**Answer:** the number of people in a car`]
      },
      's8-a': {
        type: 'number',
        prompt: m`Use the practice box plot. Complete the sentence: 75% of the students practiced **at least** ___ minutes.`,
        image: PRACTICE,
        answer: '26', unit: 'min',
        hints: [m`75% of the data are at or above Q1.`, m`Q1 is the left edge of the box.`],
        steps: [m`Q1 $= 26$, and about 75% of the values are at or above Q1.`, m`**Answer:** 26 minutes`]
      },
      's8-b': {
        type: 'number',
        prompt: m`Use the temperature box plot. Complete the sentence: On 75% of the days, the high temperature was **at most** ___ °F.`,
        image: TEMPS,
        answer: '75', unit: '°F',
        hints: [m`"At most" means that number or less.`, m`75% of the data are at or below Q3.`],
        steps: [m`Q3 $= 75$, and about 75% of the values are at or below Q3.`, m`**Answer:** 75°F`]
      },
      's8-c': {
        type: 'number',
        prompt: m`The scores are 30, 34, 35, 38, 40, 42, 45, 49. Complete the sentence: 75% of the scores are **at least** ___.`,
        answer: '34.5',
        hints: [m`You need Q1.`, m`Lower half: 30, 34, 35, 38.`],
        steps: [m`Q1 $= \frac{34 + 35}{2} = 34.5$`, m`6 of the 8 scores are 34.5 or more. **Answer:** 34.5`]
      },
      's9-a': {
        type: 'mc',
        prompt: m`A store sold these numbers of umbrellas each day: 2, 45, 48, 50, 47, 52, 49. Which measures best describe the center and the variability?`,
        options: ['median and IQR', 'mean and MAD', 'mean and range', 'mode and range'],
        correct: 0,
        hints: [m`Look for an outlier.`, m`Which measures are not pulled by an outlier?`],
        steps: [m`2 is an outlier, far below the others.`, m`Use the median and IQR, which an outlier barely affects.`, m`**Answer:** median and IQR`]
      },
      's9-b': {
        type: 'mc',
        prompt: m`The data are 30, 32, 35, 38, 40. There are no outliers, and the data are spread evenly around the center. Which measures best describe the data?`,
        options: ['mean and MAD', 'mode and IQR', 'mode and range', 'There is no good measure.'],
        correct: 0,
        hints: [m`No outliers: the mean works well.`, m`MAD goes with the mean.`],
        steps: [m`With no outliers, the mean is a good center and the MAD describes the spread.`, m`**Answer:** mean and MAD`]
      },
      's9-c': {
        type: 'parts',
        prompt: m`Use the umbrella data: 2, 45, 48, 50, 47, 52, 49.`,
        parts: [
          { label: 'A', prompt: 'Median', type: 'number', answer: '48' },
          { label: 'B', prompt: 'IQR', type: 'number', answer: '5' }
        ],
        hints: [m`Order: 2, 45, 47, 48, 49, 50, 52.`, m`Leave the median out of the halves.`],
        steps: [
          m`Order: 2, 45, 47, **48**, 49, 50, 52. Median $= 48$`,
          m`Lower half: 2, **45**, 47 → Q1 $= 45$. $\;$ Upper half: 49, **50**, 52 → Q3 $= 50$`,
          m`IQR $= 50 - 45 = 5$`
        ]
      },
      's9-d': {
        type: 'mc',
        prompt: m`Why is the median a better measure of center than the mean for the umbrella data (2, 45, 48, 50, 47, 52, 49)?`,
        options: [
          'The outlier, 2, pulls the mean down to about 41.9, which is less than 6 of the 7 values.',
          'The median is always less than the mean.',
          'The mean cannot be found when there is an outlier.',
          'The median uses every value in the data.'
        ],
        correct: 0,
        hints: [m`Find the mean.`, m`Compare it with the values.`],
        steps: [m`Mean: $293 \div 7 \approx 41.9$`, m`41.9 is less than every value except 2. The median, 48, is more typical.`, m`**Answer:** the outlier pulls the mean down`]
      }
    }
  });
})();
