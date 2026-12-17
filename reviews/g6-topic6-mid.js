/*
 * Grade 6 · Topic 6 Mid-Topic Quiz Review — Understand and Use Percent (Lessons 6-1 to 6-3)
 *
 * The sections follow the question types on the Topic 6 Mid-Topic Assessment, in order.
 * The problems come from Lessons 6-1 to 6-3 (not from the quiz itself).
 * Percent grids are pictures in assets/img/g6-topic6-mid/ (made by a small script, so they are exact).
 *
 * Text rules:  $...$ is math,  \$ is a dollar sign,  **bold**,  a blank line starts a new paragraph.
 */
(function () {
  var m = String.raw;
  var img = function (name, alt) { return { src: 'assets/img/g6-topic6-mid/' + name + '.svg', alt: alt }; };

  WDMS.registerReview({
    id: 'g6-topic6-mid',
    grade: 6,
    assessment: 'quiz',
    learning: true,
    title: 'Topic 6 Mid-Topic Quiz Review',
    subtitle: 'Understand and Use Percent',

    sections: [
      { id: 's1', title: 'What a percent means', lesson: '6-1', blurb: 'A percent is a rate per 100.' },
      { id: 's2', title: 'Write fractions as percents', lesson: '6-2 and 6-3', blurb: 'Make the denominator 100, or divide.' },
      { id: 's3', title: 'Equivalent forms', lesson: '6-2 and 6-3', blurb: 'The same amount as a fraction, a decimal, and a percent.' },
      { id: 's4', title: 'Complete the table', lesson: '6-2 and 6-3', blurb: 'Fill in the missing percent, fraction, or decimal.' },
      { id: 's5', title: 'Percent of a group', lesson: '6-1 and 6-2', blurb: 'What percent did or did not happen?' },
      { id: 's6', title: 'Find the whole', lesson: '6-1', blurb: 'You know a part and its percent. How many in all?' }
    ],

    problems: [
      /* ------------------------------------------------------------------ *
       * 1 · What a percent means (Lesson 6-1)
       * ------------------------------------------------------------------ */
      {
        id: 's1-a', section: 's1', type: 'mc',
        prompt: m`What does 45% mean?`,
        options: [
          m`45 out of every 100`,
          m`45 out of every 45`,
          m`100 out of every 45`,
          m`45 out of every 10`
        ],
        correct: 0,
        hints: [m`"Percent" means "per hundred."`, m`Write 45% as a fraction with a denominator of 100.`],
        steps: [m`Percent means per 100, so $45\% = \frac{45}{100}$.`, m`**Answer:** 45 out of every 100`]
      },
      {
        id: 's1-b', section: 's1', type: 'mc',
        prompt: m`Which statement about a percent is true?`,
        options: [
          m`A percent is a rate that compares a number to 100.`,
          m`A percent always compares a number to 10.`,
          m`A percent can never be greater than 100.`,
          m`A percent is a unit rate, so it compares a number to 1.`
        ],
        correct: 0,
        hints: [m`Think about the word: per **cent**. A century is 100 years.`, m`A unit rate compares to 1. A percent compares to something else.`],
        steps: [
          m`A **unit rate** compares a quantity to 1.`,
          m`A **percent** is a rate per 100. It can be more than 100%, like 150%.`,
          m`**Answer:** A percent is a rate that compares a number to 100.`
        ]
      },
      {
        id: 's1-c', section: 's1', type: 'number',
        prompt: m`The grid has 100 squares. What percent of the grid is shaded?`,
        image: img('grid-37', 'A 10 by 10 grid. The first 3 rows are shaded and 7 squares of the fourth row are shaded.'),
        answer: '37', unit: '%',
        hints: [m`Each full row is 10 squares.`, m`Count the full rows, then the extra squares.`],
        steps: [m`3 full rows = 30 squares, plus 7 more = 37 squares.`, m`37 out of 100 = 37%`, m`**Answer:** 37%`]
      },
      {
        id: 's1-d', section: 's1', type: 'mc',
        prompt: m`Mia says $\frac{3}{4}$ and 75% name the same amount. Why is she right?`,
        options: [
          m`$\frac{3}{4} = \frac{75}{100}$, and 75 out of 100 is 75%.`,
          m`$3 + 4 = 7$, and 7 is in 75.`,
          m`$\frac{3}{4} = \frac{3}{100}$, which is 75%.`,
          m`$4 - 3 = 1$, and $1 \times 75 = 75$.`
        ],
        correct: 0,
        hints: [m`Make an equivalent fraction with a denominator of 100.`, m`$4 \times 25 = 100$`],
        steps: [m`$\frac{3}{4} = \frac{3 \times 25}{4 \times 25} = \frac{75}{100}$`, m`$\frac{75}{100} = 75\%$`, m`**Answer:** the first choice`]
      },
      {
        id: 's1-e', section: 's1', type: 'number',
        prompt: m`17 out of 20 students in a club walk to school. What percent walk to school?`,
        answer: '85', unit: '%',
        hints: [m`Write $\frac{17}{20}$ with a denominator of 100.`, m`$20 \times 5 = 100$`],
        steps: [m`$\frac{17}{20} = \frac{17 \times 5}{20 \times 5} = \frac{85}{100}$`, m`$\frac{85}{100} = 85\%$`, m`**Answer:** 85%`]
      },

      /* ------------------------------------------------------------------ *
       * 2 · Write fractions as percents (Lessons 6-2 and 6-3)
       * ------------------------------------------------------------------ */
      {
        id: 's2-a', section: 's2', type: 'number',
        prompt: m`Write $\frac{3}{5}$ as a percent.`,
        answer: '60', unit: '%',
        hints: [m`What times 5 makes 100?`, m`Multiply the top and bottom by 20.`],
        steps: [m`$\frac{3}{5} = \frac{3 \times 20}{5 \times 20} = \frac{60}{100}$`, m`**Answer:** 60%`]
      },
      {
        id: 's2-b', section: 's2', type: 'number',
        prompt: m`Write $\frac{9}{4}$ as a percent.`,
        answer: '225', unit: '%',
        hints: [m`$\frac{9}{4}$ is more than 1 whole, so the percent is more than 100%.`, m`Multiply the top and bottom by 25.`],
        steps: [m`$\frac{9}{4} = \frac{9 \times 25}{4 \times 25} = \frac{225}{100}$`, m`$\frac{225}{100} = 225\%$`, m`**Answer:** 225%`]
      },
      {
        id: 's2-c', section: 's2', type: 'number',
        prompt: m`Write $\frac{3}{1{,}000}$ as a percent.`,
        answer: '0.3', unit: '%',
        hints: [m`Divide the top and bottom by 10 to get a denominator of 100.`, m`$\frac{3}{1{,}000}$ is less than $\frac{1}{100}$, so the percent is less than 1%.`],
        steps: [m`$\frac{3}{1{,}000} = \frac{3 \div 10}{1{,}000 \div 10} = \frac{0.3}{100}$`, m`$\frac{0.3}{100} = 0.3\%$`, m`**Answer:** 0.3%`]
      },
      {
        id: 's2-d', section: 's2', type: 'number',
        prompt: m`Write $\frac{5}{8}$ as a percent.`,
        answer: '62.5', unit: '%',
        hints: [m`8 does not go into 100 evenly, so divide: $5 \div 8$.`, m`Then multiply the decimal by 100.`],
        steps: [m`$5 \div 8 = 0.625$`, m`$0.625 \times 100 = 62.5$`, m`**Answer:** 62.5%`]
      },
      {
        id: 's2-e', section: 's2', type: 'number',
        prompt: m`Write $\frac{13}{50}$ as a percent.`,
        answer: '26', unit: '%',
        hints: [m`What times 50 makes 100?`, m`Multiply the top and bottom by 2.`],
        steps: [m`$\frac{13}{50} = \frac{26}{100}$`, m`**Answer:** 26%`]
      },

      /* ------------------------------------------------------------------ *
       * 3 · Equivalent forms (Lessons 6-2 and 6-3)
       * ------------------------------------------------------------------ */
      {
        id: 's3-a', section: 's3', type: 'multi',
        prompt: m`Select **all** the numbers equal to 8%.`,
        options: [m`$0.08$`, m`$0.8$`, m`$\frac{8}{100}$`, m`$\frac{2}{25}$`, m`$\frac{8}{10}$`],
        correct: [0, 2, 3],
        hints: [m`$8\% = \frac{8}{100}$. Start there.`, m`Simplify $\frac{8}{100}$ by dividing by 4.`],
        steps: [
          m`$8\% = \frac{8}{100} = 0.08$`,
          m`$\frac{8}{100} = \frac{8 \div 4}{100 \div 4} = \frac{2}{25}$`,
          m`$0.8$ and $\frac{8}{10}$ are 80%, not 8%.`,
          m`**Answer:** $0.08$, $\frac{8}{100}$, $\frac{2}{25}$`
        ]
      },
      {
        id: 's3-b', section: 's3', type: 'multi',
        prompt: m`Select **all** the numbers equal to 125%.`,
        options: [m`$1.25$`, m`$12.5$`, m`$\frac{5}{4}$`, m`$\frac{125}{100}$`, m`$0.125$`],
        correct: [0, 2, 3],
        hints: [m`$125\% = \frac{125}{100}$`, m`125% is more than 100%, so the number is more than 1.`],
        steps: [
          m`$125\% = \frac{125}{100} = 1.25$`,
          m`$\frac{125}{100} = \frac{125 \div 25}{100 \div 25} = \frac{5}{4}$`,
          m`$12.5$ is 1,250% and $0.125$ is 12.5%.`,
          m`**Answer:** $1.25$, $\frac{5}{4}$, $\frac{125}{100}$`
        ]
      },
      {
        id: 's3-c', section: 's3', type: 'multi',
        prompt: m`Select **all** the numbers equal to 0.5%.`,
        options: [m`$0.5$`, m`$0.005$`, m`$\frac{1}{200}$`, m`$\frac{5}{1{,}000}$`, m`$\frac{1}{2}$`],
        correct: [1, 2, 3],
        hints: [m`0.5% is **less than** 1%, so it is less than $\frac{1}{100}$.`, m`$0.5\% = \frac{0.5}{100}$. Multiply top and bottom by 10.`],
        steps: [
          m`$0.5\% = \frac{0.5}{100} = \frac{5}{1{,}000} = 0.005$`,
          m`$\frac{5}{1{,}000} = \frac{1}{200}$`,
          m`$0.5$ and $\frac{1}{2}$ are 50%.`,
          m`**Answer:** $0.005$, $\frac{1}{200}$, $\frac{5}{1{,}000}$`
        ]
      },
      {
        id: 's3-d', section: 's3', type: 'mc',
        prompt: m`Which number is **not** equal to $\frac{3}{4}$?`,
        options: [m`$0.75$`, m`$75\%$`, m`$0.34$`, m`$\frac{75}{100}$`],
        correct: 2,
        hints: [m`$\frac{3}{4} = 3 \div 4$`, m`Do not just put the 3 and 4 next to each other.`],
        steps: [m`$\frac{3}{4} = 0.75 = 75\% = \frac{75}{100}$`, m`$0.34$ is 34%, so it does not match.`, m`**Answer:** $0.34$`]
      },
      {
        id: 's3-e', section: 's3', type: 'multi',
        prompt: m`Select **all** the numbers equal to $\frac{2}{5}$.`,
        options: [m`$40\%$`, m`$0.25$`, m`$0.4$`, m`$\frac{4}{10}$`, m`$25\%$`],
        correct: [0, 2, 3],
        hints: [m`Multiply the top and bottom of $\frac{2}{5}$ by 20.`, m`$\frac{2}{5} = \frac{40}{100}$`],
        steps: [m`$\frac{2}{5} = \frac{40}{100} = 40\% = 0.4$`, m`$\frac{4}{10} = \frac{2}{5}$ too.`, m`**Answer:** $40\%$, $0.4$, $\frac{4}{10}$`]
      },

      /* ------------------------------------------------------------------ *
       * 4 · Complete the table (Lessons 6-2 and 6-3)
       * ------------------------------------------------------------------ */
      {
        id: 's4-a', section: 's4', type: 'parts',
        prompt: m`Complete the row of the table.`,
        table: { headers: ['Fraction', 'Percent', 'Decimal'], rows: [[m`$\frac{9}{20}$`, '?', '?']] },
        parts: [
          { label: 'A', prompt: 'Percent', type: 'number', answer: '45', unit: '%' },
          { label: 'B', prompt: 'Decimal', type: 'number', answer: '0.45' }
        ],
        hints: [m`Multiply the top and bottom by 5 to get hundredths.`, m`$\frac{45}{100}$ is read "45 hundredths."`],
        steps: [m`$\frac{9}{20} = \frac{45}{100}$`, m`$\frac{45}{100} = 45\% = 0.45$`, m`**Answer:** 45% and 0.45`]
      },
      {
        id: 's4-b', section: 's4', type: 'parts',
        prompt: m`Complete the row of the table. Write the fraction in simplest form.`,
        table: { headers: ['Decimal', 'Percent', 'Fraction'], rows: [['1.6', '?', '?']] },
        parts: [
          { label: 'A', prompt: 'Percent', type: 'number', answer: '160', unit: '%' },
          { label: 'B', prompt: 'Fraction', type: 'number', answer: '8/5' }
        ],
        hints: [m`Multiply the decimal by 100 to get the percent.`, m`$1.6 = \frac{16}{10}$. Simplify.`],
        steps: [m`$1.6 \times 100 = 160$, so 160%.`, m`$1.6 = \frac{16}{10} = \frac{8}{5}$`, m`**Answer:** 160% and $\frac{8}{5}$ (or $1\frac{3}{5}$)`]
      },
      {
        id: 's4-c', section: 's4', type: 'parts',
        prompt: m`Complete the row of the table. Write the fraction in simplest form.`,
        table: { headers: ['Percent', 'Decimal', 'Fraction'], rows: [['0.7%', '?', '?']] },
        parts: [
          { label: 'A', prompt: 'Decimal', type: 'number', answer: '0.007' },
          { label: 'B', prompt: 'Fraction', type: 'number', answer: '7/1000' }
        ],
        hints: [m`Divide the percent by 100: move the decimal point 2 places left.`, m`$0.007$ is 7 thousandths.`],
        steps: [m`$0.7\% = 0.7 \div 100 = 0.007$`, m`$0.007 = \frac{7}{1{,}000}$`, m`**Answer:** $0.007$ and $\frac{7}{1{,}000}$`]
      },
      {
        id: 's4-d', section: 's4', type: 'parts',
        prompt: m`Complete the row of the table. Write the fraction in simplest form.`,
        table: { headers: ['Percent', 'Fraction', 'Decimal'], rows: [['220%', '?', '?']] },
        parts: [
          { label: 'A', prompt: 'Fraction', type: 'number', answer: '11/5' },
          { label: 'B', prompt: 'Decimal', type: 'number', answer: '2.2' }
        ],
        hints: [m`$220\% = \frac{220}{100}$`, m`Divide the top and bottom by 20.`],
        steps: [m`$\frac{220}{100} = \frac{11}{5}$ (or $2\frac{1}{5}$)`, m`$220 \div 100 = 2.2$`, m`**Answer:** $\frac{11}{5}$ and 2.2`]
      },
      {
        id: 's4-e', section: 's4', type: 'mc',
        prompt: m`Which row of a percent table is filled in correctly?`,
        table: { headers: ['Row', 'Percent', 'Fraction', 'Decimal'], rows: [['A', '30%', '3/10', '0.3'], ['B', '3%', '3/10', '0.03'], ['C', '30%', '3/100', '0.3'], ['D', '0.3%', '3/10', '0.3']] },
        options: ['Row A', 'Row B', 'Row C', 'Row D'],
        correct: 0,
        hints: [m`Check that all three numbers in a row are the same amount.`, m`$\frac{3}{10} = \frac{30}{100}$`],
        steps: [m`$\frac{3}{10} = \frac{30}{100} = 30\% = 0.3$`, m`Rows B, C and D mix up tenths and hundredths.`, m`**Answer:** Row A`]
      },

      /* ------------------------------------------------------------------ *
       * 5 · Percent of a group (Lessons 6-1 and 6-2)
       * ------------------------------------------------------------------ */
      {
        id: 's5-a', section: 's5', type: 'number',
        prompt: m`Jada took 24 free throws and made 18 of them. What percent did she **miss**?`,
        answer: '25', unit: '%',
        hints: [m`First find how many she missed: $24 - 18$.`, m`Write missed out of 24 as a fraction, then a percent.`],
        steps: [m`Missed: $24 - 18 = 6$`, m`$\frac{6}{24} = \frac{1}{4} = \frac{25}{100}$`, m`**Answer:** 25%`]
      },
      {
        id: 's5-b', section: 's5', type: 'number',
        prompt: m`14 of the 20 students in a class have a pet. What percent do **not** have a pet?`,
        answer: '30', unit: '%',
        hints: [m`How many do not have a pet?`, m`$20 \times 5 = 100$`],
        steps: [m`No pet: $20 - 14 = 6$`, m`$\frac{6}{20} = \frac{30}{100} = 30\%$`, m`**Answer:** 30%`]
      },
      {
        id: 's5-c', section: 's5', type: 'number',
        prompt: m`Leo answered 7 of 8 quiz questions correctly. What percent did he get correct?`,
        answer: '87.5', unit: '%',
        hints: [m`Divide: $7 \div 8$.`, m`Multiply the decimal by 100.`],
        steps: [m`$7 \div 8 = 0.875$`, m`$0.875 = 87.5\%$`, m`**Answer:** 87.5%`]
      },
      {
        id: 's5-d', section: 's5', type: 'number',
        prompt: m`In a group of 25 people, 9 are left-handed. The rest are right-handed. What percent are right-handed?`,
        answer: '64', unit: '%',
        hints: [m`Right-handed: $25 - 9$.`, m`$25 \times 4 = 100$`],
        steps: [m`Right-handed: $25 - 9 = 16$`, m`$\frac{16}{25} = \frac{64}{100} = 64\%$`, m`**Answer:** 64%`]
      },
      {
        id: 's5-e', section: 's5', type: 'mc',
        prompt: m`Sam got 21 of 30 spelling words correct. Which statement is true?`,
        options: [
          m`He got 30% of the words incorrect.`,
          m`He got 21% of the words correct.`,
          m`He got 9% of the words incorrect.`,
          m`He got 79% of the words correct.`
        ],
        correct: 0,
        hints: [m`$\frac{21}{30} = \frac{7}{10}$`, m`Incorrect: $30 - 21 = 9$ words out of 30.`],
        steps: [m`Correct: $\frac{21}{30} = \frac{70}{100} = 70\%$`, m`Incorrect: $100\% - 70\% = 30\%$`, m`**Answer:** He got 30% incorrect.`]
      },

      /* ------------------------------------------------------------------ *
       * 6 · Find the whole (Lesson 6-1)
       * ------------------------------------------------------------------ */
      {
        id: 's6-a', section: 's6', type: 'number',
        prompt: m`6 of the books on a shelf are mysteries. That is 5% of the books. How many books are on the shelf?`,
        answer: '120', unit: 'books',
        hints: [m`5% is 6 books. How many 5%s make 100%?`, m`$100 \div 5 = 20$`],
        steps: [m`$5\%$ is 6 books, and $100\% = 20 \times 5\%$.`, m`$20 \times 6 = 120$`, m`**Answer:** 120 books`]
      },
      {
        id: 's6-b', section: 's6', type: 'number',
        prompt: m`Kai has saved \$45. That is 25% of the cost of a bike. How much does the bike cost?`,
        answer: '180', prefix: '$',
        hints: [m`25% is one fourth.`, m`If \$45 is one fourth, the whole is 4 times as much.`],
        steps: [m`$25\% \times 4 = 100\%$`, m`$4 \times \$45 = \$180$`, m`**Answer:** \$180`]
      },
      {
        id: 's6-c', section: 's6', type: 'number',
        prompt: m`A team won 15 games. That is 30% of the games it played. How many games did it play?`,
        answer: '50', unit: 'games',
        hints: [m`Find 10% first: $30\% \div 3$.`, m`Then multiply 10% by 10.`],
        steps: [m`30% is 15 games, so 10% is $15 \div 3 = 5$ games.`, m`100% is $5 \times 10 = 50$ games.`, m`**Answer:** 50 games`]
      },
      {
        id: 's6-d', section: 's6', type: 'number',
        prompt: m`A plant has grown 12 cm. That is 40% of its full height. What is its full height?`,
        answer: '30', unit: 'cm',
        hints: [m`Find 10%: $40\% \div 4$.`, m`Then 100% is 10 times that.`],
        steps: [m`10% is $12 \div 4 = 3$ cm.`, m`100% is $3 \times 10 = 30$ cm.`, m`**Answer:** 30 cm`]
      },
      {
        id: 's6-e', section: 's6', type: 'mc',
        prompt: m`9 students in the band play drums. That is 10% of the band. How many students are in the band?`,
        options: ['19', '90', '0.9', '900'],
        correct: 1,
        hints: [m`10% is $\frac{1}{10}$ of the whole.`, m`The whole is 10 times the part.`],
        steps: [m`$100\% = 10 \times 10\%$`, m`$10 \times 9 = 90$`, m`**Answer:** 90 students`]
      }
    ],

    twins: {
      's1-a': {
        type: 'mc',
        prompt: m`What does 72% mean?`,
        options: [m`72 out of every 10`, m`100 out of every 72`, m`72 out of every 100`, m`7.2 out of every 100`],
        correct: 2,
        hints: [m`Percent means "per hundred."`, m`$72\% = \frac{72}{100}$`],
        steps: [m`$72\% = \frac{72}{100}$`, m`**Answer:** 72 out of every 100`]
      },
      's1-b': {
        type: 'mc',
        prompt: m`Which of these is a percent?`,
        options: [m`30 per 100`, m`30 per 1`, m`30 per 10`, m`30 per 30`],
        correct: 0,
        hints: [m`A percent is a rate per something. What is it?`, m`Per cent = per 100.`],
        steps: [m`A percent compares a number to 100.`, m`30 per 100 is 30%.`, m`**Answer:** 30 per 100`]
      },
      's1-c': {
        type: 'number',
        prompt: m`The grid has 100 squares. What percent of the grid is shaded?`,
        image: img('grid-64', 'A 10 by 10 grid. The first 6 rows are shaded and 4 squares of the seventh row are shaded.'),
        answer: '64', unit: '%',
        hints: [m`Each full row is 10 squares.`, m`Count the full rows, then the extra squares.`],
        steps: [m`6 rows = 60 squares, plus 4 = 64 squares.`, m`**Answer:** 64%`]
      },
      's1-d': {
        type: 'mc',
        prompt: m`A rate that compares a number to 100 is called a ___.`,
        options: ['unit rate', 'percent', 'ratio table', 'decimal point'],
        correct: 1,
        hints: [m`"Cent" means 100.`, m`A unit rate compares to 1.`],
        steps: [m`A rate per 100 is a **percent**.`, m`**Answer:** percent`]
      },
      's1-e': {
        type: 'number',
        prompt: m`18 out of 25 students in a class play a sport. What percent play a sport?`,
        answer: '72', unit: '%',
        hints: [m`Make the denominator 100.`, m`$25 \times 4 = 100$`],
        steps: [m`$\frac{18}{25} = \frac{72}{100}$`, m`**Answer:** 72%`]
      },
      's2-a': {
        type: 'number',
        prompt: m`Write $\frac{7}{20}$ as a percent.`,
        answer: '35', unit: '%',
        hints: [m`What times 20 makes 100?`, m`Multiply the top and bottom by 5.`],
        steps: [m`$\frac{7}{20} = \frac{35}{100}$`, m`**Answer:** 35%`]
      },
      's2-b': {
        type: 'number',
        prompt: m`Write $\frac{11}{4}$ as a percent.`,
        answer: '275', unit: '%',
        hints: [m`$\frac{11}{4}$ is more than 1, so the percent is more than 100%.`, m`Multiply the top and bottom by 25.`],
        steps: [m`$\frac{11}{4} = \frac{275}{100}$`, m`**Answer:** 275%`]
      },
      's2-c': {
        type: 'number',
        prompt: m`Write $\frac{9}{1{,}000}$ as a percent.`,
        answer: '0.9', unit: '%',
        hints: [m`Divide the top and bottom by 10.`, m`The answer is less than 1%.`],
        steps: [m`$\frac{9}{1{,}000} = \frac{0.9}{100}$`, m`**Answer:** 0.9%`]
      },
      's2-d': {
        type: 'number',
        prompt: m`Write $\frac{7}{8}$ as a percent.`,
        answer: '87.5', unit: '%',
        hints: [m`Divide: $7 \div 8$.`, m`Multiply the decimal by 100.`],
        steps: [m`$7 \div 8 = 0.875$`, m`$0.875 \times 100 = 87.5$`, m`**Answer:** 87.5%`]
      },
      's2-e': {
        type: 'number',
        prompt: m`Write $\frac{21}{25}$ as a percent.`,
        answer: '84', unit: '%',
        hints: [m`What times 25 makes 100?`, m`Multiply the top and bottom by 4.`],
        steps: [m`$\frac{21}{25} = \frac{84}{100}$`, m`**Answer:** 84%`]
      },
      's3-a': {
        type: 'multi',
        prompt: m`Select **all** the numbers equal to 4%.`,
        options: [m`$0.4$`, m`$0.04$`, m`$\frac{4}{100}$`, m`$\frac{1}{25}$`, m`$\frac{4}{10}$`],
        correct: [1, 2, 3],
        hints: [m`$4\% = \frac{4}{100}$`, m`Simplify by dividing by 4.`],
        steps: [m`$4\% = \frac{4}{100} = 0.04 = \frac{1}{25}$`, m`$0.4$ and $\frac{4}{10}$ are 40%.`, m`**Answer:** $0.04$, $\frac{4}{100}$, $\frac{1}{25}$`]
      },
      's3-b': {
        type: 'multi',
        prompt: m`Select **all** the numbers equal to 150%.`,
        options: [m`$15$`, m`$1.5$`, m`$\frac{3}{2}$`, m`$0.15$`, m`$\frac{150}{100}$`],
        correct: [1, 2, 4],
        hints: [m`$150\% = \frac{150}{100}$`, m`150% is more than 1 whole.`],
        steps: [m`$150\% = \frac{150}{100} = 1.5 = \frac{3}{2}$`, m`15 is 1,500% and 0.15 is 15%.`, m`**Answer:** $1.5$, $\frac{3}{2}$, $\frac{150}{100}$`]
      },
      's3-c': {
        type: 'multi',
        prompt: m`Select **all** the numbers equal to 0.2%.`,
        options: [m`$0.002$`, m`$0.2$`, m`$\frac{2}{1{,}000}$`, m`$\frac{1}{500}$`, m`$\frac{1}{5}$`],
        correct: [0, 2, 3],
        hints: [m`0.2% is less than 1%.`, m`$0.2\% = \frac{0.2}{100} = \frac{2}{1{,}000}$`],
        steps: [m`$0.2\% = \frac{2}{1{,}000} = 0.002 = \frac{1}{500}$`, m`$0.2$ and $\frac{1}{5}$ are 20%.`, m`**Answer:** $0.002$, $\frac{2}{1{,}000}$, $\frac{1}{500}$`]
      },
      's3-d': {
        type: 'mc',
        prompt: m`Which number is **not** equal to $\frac{1}{5}$?`,
        options: [m`$0.2$`, m`$20\%$`, m`$\frac{20}{100}$`, m`$0.15$`],
        correct: 3,
        hints: [m`$\frac{1}{5} = 1 \div 5$`, m`$\frac{1}{5} = \frac{20}{100}$`],
        steps: [m`$\frac{1}{5} = 0.2 = 20\% = \frac{20}{100}$`, m`$0.15$ is 15%.`, m`**Answer:** $0.15$`]
      },
      's3-e': {
        type: 'multi',
        prompt: m`Select **all** the numbers equal to $\frac{3}{10}$.`,
        options: [m`$0.3$`, m`$3\%$`, m`$30\%$`, m`$\frac{30}{100}$`, m`$0.03$`],
        correct: [0, 2, 3],
        hints: [m`$\frac{3}{10} = \frac{30}{100}$`, m`Tenths: $0.3$.`],
        steps: [m`$\frac{3}{10} = \frac{30}{100} = 30\% = 0.3$`, m`3% and 0.03 are hundredths, not tenths.`, m`**Answer:** $0.3$, $30\%$, $\frac{30}{100}$`]
      },
      's4-a': {
        type: 'parts',
        prompt: m`Complete the row of the table.`,
        table: { headers: ['Fraction', 'Percent', 'Decimal'], rows: [[m`$\frac{11}{20}$`, '?', '?']] },
        parts: [
          { label: 'A', prompt: 'Percent', type: 'number', answer: '55', unit: '%' },
          { label: 'B', prompt: 'Decimal', type: 'number', answer: '0.55' }
        ],
        hints: [m`Multiply the top and bottom by 5.`, m`$\frac{55}{100}$`],
        steps: [m`$\frac{11}{20} = \frac{55}{100}$`, m`**Answer:** 55% and 0.55`]
      },
      's4-b': {
        type: 'parts',
        prompt: m`Complete the row of the table. Write the fraction in simplest form.`,
        table: { headers: ['Decimal', 'Percent', 'Fraction'], rows: [['2.4', '?', '?']] },
        parts: [
          { label: 'A', prompt: 'Percent', type: 'number', answer: '240', unit: '%' },
          { label: 'B', prompt: 'Fraction', type: 'number', answer: '12/5' }
        ],
        hints: [m`Multiply the decimal by 100.`, m`$2.4 = \frac{24}{10}$`],
        steps: [m`$2.4 \times 100 = 240$, so 240%.`, m`$\frac{24}{10} = \frac{12}{5}$`, m`**Answer:** 240% and $\frac{12}{5}$`]
      },
      's4-c': {
        type: 'parts',
        prompt: m`Complete the row of the table. Write the fraction in simplest form.`,
        table: { headers: ['Percent', 'Decimal', 'Fraction'], rows: [['0.9%', '?', '?']] },
        parts: [
          { label: 'A', prompt: 'Decimal', type: 'number', answer: '0.009' },
          { label: 'B', prompt: 'Fraction', type: 'number', answer: '9/1000' }
        ],
        hints: [m`Divide the percent by 100.`, m`$0.009$ is 9 thousandths.`],
        steps: [m`$0.9 \div 100 = 0.009$`, m`$0.009 = \frac{9}{1{,}000}$`, m`**Answer:** $0.009$ and $\frac{9}{1{,}000}$`]
      },
      's4-d': {
        type: 'parts',
        prompt: m`Complete the row of the table. Write the fraction in simplest form.`,
        table: { headers: ['Percent', 'Fraction', 'Decimal'], rows: [['340%', '?', '?']] },
        parts: [
          { label: 'A', prompt: 'Fraction', type: 'number', answer: '17/5' },
          { label: 'B', prompt: 'Decimal', type: 'number', answer: '3.4' }
        ],
        hints: [m`$340\% = \frac{340}{100}$`, m`Divide the top and bottom by 20.`],
        steps: [m`$\frac{340}{100} = \frac{17}{5}$`, m`$340 \div 100 = 3.4$`, m`**Answer:** $\frac{17}{5}$ and 3.4`]
      },
      's4-e': {
        type: 'mc',
        prompt: m`Which row of a percent table is filled in correctly?`,
        table: { headers: ['Row', 'Percent', 'Fraction', 'Decimal'], rows: [['A', '4%', '2/5', '0.4'], ['B', '40%', '2/5', '0.04'], ['C', '40%', '2/5', '0.4'], ['D', '40%', '4/100', '0.4']] },
        options: ['Row A', 'Row B', 'Row C', 'Row D'],
        correct: 2,
        hints: [m`$\frac{2}{5} = \frac{40}{100}$`, m`Check all three numbers in each row.`],
        steps: [m`$\frac{2}{5} = \frac{40}{100} = 40\% = 0.4$`, m`**Answer:** Row C`]
      },
      's5-a': {
        type: 'number',
        prompt: m`Ava took 40 shots and made 30 of them. What percent did she **miss**?`,
        answer: '25', unit: '%',
        hints: [m`Missed: $40 - 30$.`, m`Write missed out of 40 as a percent.`],
        steps: [m`Missed: 10`, m`$\frac{10}{40} = \frac{1}{4} = 25\%$`, m`**Answer:** 25%`]
      },
      's5-b': {
        type: 'number',
        prompt: m`9 of the 12 students on a team ride the bus. What percent do **not** ride the bus?`,
        answer: '25', unit: '%',
        hints: [m`Not on the bus: $12 - 9$.`, m`$\frac{3}{12} = \frac{1}{4}$`],
        steps: [m`Not on the bus: 3`, m`$\frac{3}{12} = \frac{1}{4} = 25\%$`, m`**Answer:** 25%`]
      },
      's5-c': {
        type: 'number',
        prompt: m`Nia answered 5 of 8 riddles correctly. What percent did she get correct?`,
        answer: '62.5', unit: '%',
        hints: [m`Divide: $5 \div 8$.`, m`Multiply the decimal by 100.`],
        steps: [m`$5 \div 8 = 0.625$`, m`**Answer:** 62.5%`]
      },
      's5-d': {
        type: 'number',
        prompt: m`In a group of 20 people, 7 wear glasses. What percent do **not** wear glasses?`,
        answer: '65', unit: '%',
        hints: [m`No glasses: $20 - 7$.`, m`$20 \times 5 = 100$`],
        steps: [m`No glasses: 13`, m`$\frac{13}{20} = \frac{65}{100} = 65\%$`, m`**Answer:** 65%`]
      },
      's5-e': {
        type: 'mc',
        prompt: m`Dee got 36 of 40 math facts correct. Which statement is true?`,
        options: [m`She got 4% incorrect.`, m`She got 10% incorrect.`, m`She got 36% correct.`, m`She got 96% correct.`],
        correct: 1,
        hints: [m`$\frac{36}{40} = \frac{9}{10}$`, m`Incorrect: 4 out of 40.`],
        steps: [m`Correct: $\frac{36}{40} = 90\%$`, m`Incorrect: $100\% - 90\% = 10\%$`, m`**Answer:** She got 10% incorrect.`]
      },
      's6-a': {
        type: 'number',
        prompt: m`7 of the songs on a playlist are country songs. That is 5% of the playlist. How many songs are on the playlist?`,
        answer: '140', unit: 'songs',
        hints: [m`$100 \div 5 = 20$`, m`Multiply 7 by 20.`],
        steps: [m`$100\% = 20 \times 5\%$`, m`$20 \times 7 = 140$`, m`**Answer:** 140 songs`]
      },
      's6-b': {
        type: 'number',
        prompt: m`Rosa has saved \$60. That is 20% of the cost of a tablet. How much does the tablet cost?`,
        answer: '300', prefix: '$',
        hints: [m`20% is one fifth.`, m`The whole is 5 times as much.`],
        steps: [m`$5 \times \$60 = \$300$`, m`**Answer:** \$300`]
      },
      's6-c': {
        type: 'number',
        prompt: m`A class sold 18 tickets. That is 45% of its goal. What is the goal?`,
        answer: '40', unit: 'tickets',
        hints: [m`Find 5% first: $45\% \div 9$.`, m`Then 100% is 20 times 5%.`],
        steps: [m`5% is $18 \div 9 = 2$ tickets.`, m`100% is $2 \times 20 = 40$ tickets.`, m`**Answer:** 40 tickets`]
      },
      's6-d': {
        type: 'number',
        prompt: m`A snake has grown 9 cm. That is 30% of its full length. What is its full length?`,
        answer: '30', unit: 'cm',
        hints: [m`Find 10%: $9 \div 3$.`, m`Then multiply by 10.`],
        steps: [m`10% is 3 cm.`, m`100% is $3 \times 10 = 30$ cm.`, m`**Answer:** 30 cm`]
      },
      's6-e': {
        type: 'mc',
        prompt: m`14 students in a club are in sixth grade. That is 10% of the club. How many students are in the club?`,
        options: ['24', '1.4', '140', '1,400'],
        correct: 2,
        hints: [m`10% is $\frac{1}{10}$ of the whole.`, m`Multiply by 10.`],
        steps: [m`$10 \times 14 = 140$`, m`**Answer:** 140 students`]
      }
    }
  });
})();
