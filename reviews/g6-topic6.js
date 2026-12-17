/*
 * Grade 6 · Topic 6 Test Review — Understand and Use Percent (Lessons 6-1 to 6-6)
 *
 * The sections follow the question types on the Topic 6 Assessment, in order.
 * The problems come from Lessons 6-1 to 6-6 (not from the test itself).
 * Grids, strips and circle graphs are pictures in assets/img/g6-topic6/ (made by a small script, so they are exact).
 *
 * Text rules:  $...$ is math,  \$ is a dollar sign,  **bold**,  a blank line starts a new paragraph.
 */
(function () {
  var m = String.raw;
  var img = function (name, alt) { return { src: 'assets/img/g6-topic6/' + name + '.svg', alt: alt }; };

  WDMS.registerReview({
    id: 'g6-topic6',
    grade: 6,
    assessment: 'test',
    learning: true,
    title: 'Topic 6 Test Review',
    subtitle: 'Understand and Use Percent',

    sections: [
      { id: 's1', title: 'Percent from a model', lesson: '6-1', blurb: 'What percent of the model is shaded?' },
      { id: 's2', title: 'Very small and very large percents', lesson: '6-3 and 6-5', blurb: 'Percents less than 1% or more than 100%.' },
      { id: 's3', title: 'Equivalent expressions', lesson: '6-5', blurb: 'Different ways to find the same percent of a number.' },
      { id: 's4', title: 'Percents greater than 100%', lesson: '6-3 and 6-5', blurb: 'More than the whole.' },
      { id: 's5', title: 'Estimate a percent', lesson: '6-4', blurb: 'Use friendly percents and compatible numbers.' },
      { id: 's6', title: 'Find the whole', lesson: '6-6', blurb: 'You know the part and the percent.' },
      { id: 's7', title: 'Circle graphs', lesson: '6-4 and 6-5', blurb: 'Use the percents in a circle graph.' },
      { id: 's8', title: 'Find a percent', lesson: '6-2 and 6-5', blurb: 'What percent of the whole is the part?' },
      { id: 's9', title: 'Match equivalent forms', lesson: '6-2 and 6-3', blurb: 'Match each fraction or percent to its equal.' },
      { id: 's10', title: 'Sales and discounts', lesson: '6-5', blurb: 'Find the discount and the sale price.' }
    ],

    problems: [
      /* ------------------------------------------------------------------ *
       * 1 · Percent from a model (Lesson 6-1)
       * ------------------------------------------------------------------ */
      {
        id: 's1-a', section: 's1', type: 'number',
        prompt: m`The grid has 100 squares. What percent of the grid is shaded?`,
        image: img('grid-45', 'A 10 by 10 grid. The first 4 rows are shaded and 5 squares of the fifth row are shaded.'),
        answer: '45', unit: '%',
        hints: [m`Each full row is 10 squares.`, m`Count full rows, then extra squares.`],
        steps: [m`4 rows = 40 squares, plus 5 = 45 squares.`, m`45 out of 100 = 45%`, m`**Answer:** 45%`]
      },
      {
        id: 's1-b', section: 's1', type: 'number',
        prompt: m`The grid has 20 equal squares. What percent of the grid is shaded?`,
        image: img('grid20-7', 'A grid of 4 rows and 5 columns, 20 squares in all. 7 squares are shaded.'),
        answer: '35', unit: '%',
        hints: [m`Write shaded out of total as a fraction: $\frac{7}{20}$.`, m`$20 \times 5 = 100$`],
        steps: [m`7 of 20 squares are shaded: $\frac{7}{20}$`, m`$\frac{7}{20} = \frac{35}{100} = 35\%$`, m`**Answer:** 35%`]
      },
      {
        id: 's1-c', section: 's1', type: 'number',
        prompt: m`The strip is split into 8 equal parts. What percent of the strip is shaded?`,
        image: img('strip-8-3', 'A strip split into 8 equal parts. 3 parts are shaded.'),
        answer: '37.5', unit: '%',
        hints: [m`The fraction shaded is $\frac{3}{8}$.`, m`Divide $3 \div 8$, then multiply by 100.`],
        steps: [m`$\frac{3}{8} = 3 \div 8 = 0.375$`, m`$0.375 = 37.5\%$`, m`**Answer:** 37.5%`]
      },

      /* ------------------------------------------------------------------ *
       * 2 · Very small and very large percents (Lessons 6-3 and 6-5)
       * ------------------------------------------------------------------ */
      {
        id: 's2-a', section: 's2', type: 'mc',
        prompt: m`What is 0.5% of 40?`,
        options: ['20', '2', '0.2', '0.02'],
        correct: 2,
        hints: [m`$0.5\% = 0.005$`, m`0.5% is half of 1%. What is 1% of 40?`],
        steps: [m`1% of 40 is 0.4.`, m`0.5% is half of that: $0.4 \div 2 = 0.2$`, m`Check: $0.005 \times 40 = 0.2$`, m`**Answer:** 0.2`]
      },
      {
        id: 's2-b', section: 's2', type: 'number',
        prompt: m`What is 0.8% of 250?`,
        answer: '2',
        hints: [m`$0.8\% = 0.008$`, m`Multiply $0.008 \times 250$.`],
        steps: [m`$0.8\% = \frac{0.8}{100} = 0.008$`, m`$0.008 \times 250 = 2$`, m`**Answer:** 2`]
      },
      {
        id: 's2-c', section: 's2', type: 'number',
        prompt: m`What is 150% of 60?`,
        answer: '90',
        hints: [m`$150\% = 100\% + 50\%$`, m`100% of 60 is 60. 50% of 60 is 30.`],
        steps: [m`$150\% = 1.5$`, m`$1.5 \times 60 = 90$`, m`**Answer:** 90`]
      },

      /* ------------------------------------------------------------------ *
       * 3 · Equivalent expressions (Lesson 6-5)
       * ------------------------------------------------------------------ */
      {
        id: 's3-a', section: 's3', type: 'multi',
        prompt: m`Select **all** the expressions equal to 10% of 300.`,
        options: [m`$\frac{1}{10} \times 300$`, m`$0.1 \times 300$`, m`$10 \times 300$`, m`$30$`, m`$1.0 \times 300$`],
        correct: [0, 1, 3],
        hints: [m`$10\% = \frac{10}{100} = \frac{1}{10} = 0.1$`, m`Work out each choice and compare.`],
        steps: [
          m`$10\% = \frac{1}{10} = 0.1$`,
          m`$\frac{1}{10} \times 300 = 30$ and $0.1 \times 300 = 30$`,
          m`$10 \times 300 = 3{,}000$ and $1.0 \times 300 = 300$, so they are wrong.`,
          m`**Answer:** $\frac{1}{10} \times 300$, $0.1 \times 300$, $30$`
        ]
      },
      {
        id: 's3-b', section: 's3', type: 'multi',
        prompt: m`Select **all** the expressions equal to 25% of 80.`,
        options: [m`$\frac{1}{4} \times 80$`, m`$2.5 \times 80$`, m`$80 \div 4$`, m`$25 \times 80$`, m`$20$`],
        correct: [0, 2, 4],
        hints: [m`$25\% = \frac{1}{4} = 0.25$`, m`Multiplying by $\frac{1}{4}$ is the same as dividing by 4.`],
        steps: [
          m`$25\% = \frac{25}{100} = \frac{1}{4}$`,
          m`$\frac{1}{4} \times 80 = 80 \div 4 = 20$`,
          m`$2.5 \times 80 = 200$ and $25 \times 80 = 2{,}000$, so they are wrong.`,
          m`**Answer:** $\frac{1}{4} \times 80$, $80 \div 4$, $20$`
        ]
      },
      {
        id: 's3-c', section: 's3', type: 'multi',
        prompt: m`Select **all** the expressions equal to 2% of 150.`,
        options: [m`$0.2 \times 150$`, m`$0.02 \times 150$`, m`$\frac{1}{50} \times 150$`, m`$3$`, m`$30$`],
        correct: [1, 2, 3],
        hints: [m`$2\% = \frac{2}{100} = 0.02$`, m`$\frac{2}{100} = \frac{1}{50}$`],
        steps: [
          m`$2\% = 0.02 = \frac{1}{50}$`,
          m`$0.02 \times 150 = 3$ and $\frac{1}{50} \times 150 = 3$`,
          m`$0.2 \times 150 = 30$ is 20%, not 2%.`,
          m`**Answer:** $0.02 \times 150$, $\frac{1}{50} \times 150$, $3$`
        ]
      },

      /* ------------------------------------------------------------------ *
       * 4 · Percents greater than 100% (Lessons 6-3 and 6-5)
       * ------------------------------------------------------------------ */
      {
        id: 's4-a', section: 's4', type: 'number',
        prompt: m`A tree is 9 feet tall. Its height is 150% of the height of a fence. How tall is the fence?`,
        answer: '6', unit: 'ft',
        hints: [m`150% is more than 100%, so the tree is taller than the fence.`, m`$150\% = \frac{3}{2}$. 9 is $\frac{3}{2}$ of what number?`],
        steps: [
          m`150% of the fence is 9 ft.`,
          m`50% is $9 \div 3 = 3$ ft (since $150\% = 3 \times 50\%$).`,
          m`100% is $2 \times 3 = 6$ ft.`,
          m`**Answer:** 6 ft`
        ]
      },
      {
        id: 's4-b', section: 's4', type: 'number',
        prompt: m`A cat weighs 10 pounds. A dog weighs 140% of the cat's weight. How much does the dog weigh?`,
        answer: '14', unit: 'lb',
        hints: [m`$140\% = 1.4$`, m`Multiply $1.4 \times 10$.`],
        steps: [m`$140\% = 1.4$`, m`$1.4 \times 10 = 14$`, m`**Answer:** 14 lb`]
      },
      {
        id: 's4-c', section: 's4', type: 'mc',
        prompt: m`A school had 800 students last year. This year it has 125% of that number. How many students does it have this year?`,
        options: ['925', '1,000', '640', '1,250'],
        correct: 1,
        hints: [m`$125\% = 100\% + 25\%$`, m`25% of 800 is $800 \div 4$.`],
        steps: [m`100% of 800 = 800`, m`25% of 800 = 200`, m`$800 + 200 = 1{,}000$`, m`**Answer:** 1,000 students`]
      },

      /* ------------------------------------------------------------------ *
       * 5 · Estimate a percent (Lesson 6-4)
       * ------------------------------------------------------------------ */
      {
        id: 's5-a', section: 's5', type: 'mc',
        prompt: m`Which is the **best** estimate of 19% of 302?`,
        options: ['6', '30', '60', '600'],
        correct: 2,
        hints: [m`19% is close to 20%, and 302 is close to 300.`, m`$20\% = \frac{1}{5}$`],
        steps: [m`Round: $19\% \approx 20\%$ and $302 \approx 300$.`, m`$\frac{1}{5} \times 300 = 60$`, m`**Answer:** about 60`]
      },
      {
        id: 's5-b', section: 's5', type: 'mc',
        prompt: m`Which is the **best** estimate of 51% of 795?`,
        options: ['40', '400', '160', '800'],
        correct: 1,
        hints: [m`51% is close to 50%, which is one half.`, m`795 is close to 800.`],
        steps: [m`Round: $51\% \approx 50\%$ and $795 \approx 800$.`, m`$\frac{1}{2} \times 800 = 400$`, m`**Answer:** about 400`]
      },
      {
        id: 's5-c', section: 's5', type: 'mc',
        prompt: m`A store has 162 shirts. About 24% of them are on sale. About how many shirts are on sale?`,
        options: ['about 4', 'about 16', 'about 40', 'about 120'],
        correct: 2,
        hints: [m`24% is close to 25%, which is one fourth.`, m`162 is close to 160, which divides evenly by 4.`],
        steps: [m`Round: $24\% \approx 25\%$ and $162 \approx 160$.`, m`$\frac{1}{4} \times 160 = 40$`, m`**Answer:** about 40 shirts`]
      },

      /* ------------------------------------------------------------------ *
       * 6 · Find the whole (Lesson 6-6)
       * ------------------------------------------------------------------ */
      {
        id: 's6-a', section: 's6', type: 'number',
        prompt: m`Eli has read 36 pages of a book. That is 30% of the book. How many pages are in the book?`,
        answer: '120', unit: 'pages',
        hints: [m`30% is 36 pages. Find 10% first.`, m`Or solve $0.3 \times w = 36$.`],
        steps: [m`10% is $36 \div 3 = 12$ pages.`, m`100% is $12 \times 10 = 120$ pages.`, m`Check: $0.3 \times 120 = 36$ ✓`, m`**Answer:** 120 pages`]
      },
      {
        id: 's6-b', section: 's6', type: 'number',
        prompt: m`Tess finished 25% of a puzzle in 6 minutes. At this rate, how many minutes will the whole puzzle take?`,
        answer: '24', unit: 'minutes',
        hints: [m`25% is one fourth of the puzzle.`, m`The whole takes 4 times as long.`],
        steps: [m`$100\% = 4 \times 25\%$`, m`$4 \times 6 = 24$`, m`**Answer:** 24 minutes`]
      },
      {
        id: 's6-c', section: 's6', type: 'number',
        prompt: m`The sales tax on a game was \$3.60. The tax rate is 6%. What was the price of the game before tax?`,
        answer: '60', prefix: '$',
        hints: [m`6% of the price is \$3.60.`, m`Find 1% first: $3.60 \div 6$.`],
        steps: [m`1% is $\$3.60 \div 6 = \$0.60$`, m`100% is $\$0.60 \times 100 = \$60$`, m`Check: $0.06 \times 60 = 3.6$ ✓`, m`**Answer:** \$60`]
      },

      /* ------------------------------------------------------------------ *
       * 7 · Circle graphs (Lessons 6-4 and 6-5)
       * ------------------------------------------------------------------ */
      {
        id: 's7-a', section: 's7', type: 'mc',
        prompt: m`The circle graph shows how Lena spent \$396. About how much did she put in savings?`,
        image: img('pie-budget', 'Circle graph titled How Lena Spent 396 dollars. Food 27%, Fun 34%, Clothes 18%, Savings 21%.'),
        options: [m`about \$20`, m`about \$80`, m`about \$120`, m`about \$200`],
        correct: 1,
        hints: [m`Savings is 21%, which is close to 20%.`, m`\$396 is close to \$400.`],
        steps: [m`Round: $21\% \approx 20\%$ and $\$396 \approx \$400$.`, m`$\frac{1}{5} \times 400 = 80$`, m`**Answer:** about \$80`]
      },
      {
        id: 's7-b', section: 's7', type: 'number',
        prompt: m`Use the circle graph. Exactly how much did Lena spend on food?`,
        image: img('pie-budget', 'Circle graph titled How Lena Spent 396 dollars. Food 27%, Fun 34%, Clothes 18%, Savings 21%.'),
        answer: '106.92', prefix: '$',
        hints: [m`Food is 27% of \$396.`, m`Multiply $0.27 \times 396$.`],
        steps: [m`$27\% = 0.27$`, m`$0.27 \times 396 = 106.92$`, m`**Answer:** \$106.92`]
      },
      {
        id: 's7-c', section: 's7', type: 'number',
        prompt: m`The circle graph shows the favorite sports of 50 students. How many students chose basketball?`,
        image: img('pie-sports', 'Circle graph titled Favorite Sport, 50 students. Soccer 40%, Basketball 30%, Swimming 20%, Other 10%.'),
        answer: '15', unit: 'students',
        hints: [m`Basketball is 30%.`, m`Find 30% of 50.`],
        steps: [m`10% of 50 is 5.`, m`30% of 50 is $3 \times 5 = 15$.`, m`**Answer:** 15 students`]
      },

      /* ------------------------------------------------------------------ *
       * 8 · Find a percent (Lessons 6-2 and 6-5)
       * ------------------------------------------------------------------ */
      {
        id: 's8-a', section: 's8', type: 'number',
        prompt: m`All but 6 of the 40 students in a club went on a field trip. What percent of the students did **not** go?`,
        answer: '15', unit: '%',
        hints: [m`"All but 6" means 6 did not go.`, m`Write $\frac{6}{40}$ as a percent.`],
        steps: [m`Did not go: 6 out of 40`, m`$\frac{6}{40} = \frac{3}{20} = \frac{15}{100}$`, m`**Answer:** 15%`]
      },
      {
        id: 's8-b', section: 's8', type: 'number',
        prompt: m`A farm has 80 animals. 28 of them are goats. What percent of the animals are goats?`,
        answer: '35', unit: '%',
        hints: [m`Write $\frac{28}{80}$.`, m`Divide the top and bottom by 4, then make hundredths.`],
        steps: [m`$\frac{28}{80} = \frac{7}{20}$`, m`$\frac{7}{20} = \frac{35}{100} = 35\%$`, m`**Answer:** 35%`]
      },
      {
        id: 's8-c', section: 's8', type: 'number',
        prompt: m`A bag has 25 marbles. 3 are green and the rest are red. What percent of the marbles are red?`,
        answer: '88', unit: '%',
        hints: [m`Red: $25 - 3$.`, m`$25 \times 4 = 100$`],
        steps: [m`Red: $25 - 3 = 22$`, m`$\frac{22}{25} = \frac{88}{100} = 88\%$`, m`**Answer:** 88%`]
      },

      /* ------------------------------------------------------------------ *
       * 9 · Match equivalent forms (Lessons 6-2 and 6-3)
       * ------------------------------------------------------------------ */
      {
        id: 's9-a', section: 's9', type: 'matrix',
        prompt: m`Match each number to the decimal it equals.`,
        columns: ['0.35', '0.6', '0.125'],
        rows: [
          { label: m`$35\%$`, correct: 0 },
          { label: m`$\frac{3}{5}$`, correct: 1 },
          { label: m`$\frac{1}{8}$`, correct: 2 },
          { label: m`$60\%$`, correct: 1 }
        ],
        hints: [m`To change a percent to a decimal, divide by 100.`, m`To change a fraction to a decimal, divide the top by the bottom.`],
        steps: [m`$35\% = 0.35$`, m`$\frac{3}{5} = 3 \div 5 = 0.6$ and $60\% = 0.6$`, m`$\frac{1}{8} = 1 \div 8 = 0.125$`]
      },
      {
        id: 's9-b', section: 's9', type: 'matrix',
        prompt: m`Match each number to the percent it equals.`,
        columns: ['55%', '90%', '8%'],
        rows: [
          { label: m`$0.55$`, correct: 0 },
          { label: m`$\frac{9}{10}$`, correct: 1 },
          { label: m`$\frac{2}{25}$`, correct: 2 },
          { label: m`$\frac{11}{20}$`, correct: 0 }
        ],
        hints: [m`Make each fraction have a denominator of 100.`, m`$\frac{2}{25} = \frac{8}{100}$`],
        steps: [m`$0.55 = 55\%$`, m`$\frac{9}{10} = \frac{90}{100} = 90\%$`, m`$\frac{2}{25} = \frac{8}{100} = 8\%$`, m`$\frac{11}{20} = \frac{55}{100} = 55\%$`]
      },
      {
        id: 's9-c', section: 's9', type: 'matrix',
        prompt: m`Match each number to the decimal it equals.`,
        columns: ['1.5', '0.015', '0.15'],
        rows: [
          { label: m`$150\%$`, correct: 0 },
          { label: m`$1.5\%$`, correct: 1 },
          { label: m`$\frac{3}{20}$`, correct: 2 },
          { label: m`$\frac{3}{2}$`, correct: 0 }
        ],
        hints: [m`Divide each percent by 100: move the decimal point 2 places left.`, m`$\frac{3}{20} = \frac{15}{100}$`],
        steps: [m`$150\% = 1.5$ and $\frac{3}{2} = 1.5$`, m`$1.5\% = 0.015$`, m`$\frac{3}{20} = \frac{15}{100} = 0.15$`]
      },

      /* ------------------------------------------------------------------ *
       * 10 · Sales and discounts (Lesson 6-5)
       * ------------------------------------------------------------------ */
      {
        id: 's10-a', section: 's10', type: 'parts',
        prompt: m`A jacket costs \$80. It is on sale for 25% off.`,
        parts: [
          { label: 'A', prompt: 'How much is the discount?', type: 'number', answer: '20', prefix: '$' },
          { label: 'B', prompt: 'What is the sale price?', type: 'number', answer: '60', prefix: '$' }
        ],
        hints: [m`The discount is 25% of \$80.`, m`Sale price = original price − discount.`],
        steps: [m`Discount: $\frac{1}{4} \times 80 = \$20$`, m`Sale price: $\$80 - \$20 = \$60$`, m`**Answer:** \$20 off, sale price \$60`]
      },
      {
        id: 's10-b', section: 's10', type: 'number',
        prompt: m`A pair of shoes costs \$45. They are on sale for 20% off. What is the sale price?`,
        answer: '36', prefix: '$',
        hints: [m`Find 20% of \$45 first.`, m`Or: you pay $100\% - 20\% = 80\%$ of the price.`],
        steps: [m`Discount: $0.2 \times 45 = \$9$`, m`Sale price: $\$45 - \$9 = \$36$`, m`Check: $0.8 \times 45 = 36$ ✓`, m`**Answer:** \$36`]
      },
      {
        id: 's10-c', section: 's10', type: 'mc',
        prompt: m`A backpack costs \$60. It is on sale for 15% off. What is the sale price?`,
        options: [m`\$9`, m`\$45`, m`\$51`, m`\$69`],
        correct: 2,
        hints: [m`15% = 10% + 5%.`, m`10% of \$60 is \$6. 5% is half of that.`],
        steps: [m`Discount: $\$6 + \$3 = \$9$`, m`Sale price: $\$60 - \$9 = \$51$`, m`**Answer:** \$51`]
      }
    ],

    twins: {
      's1-a': {
        type: 'number',
        prompt: m`The grid has 100 squares. What percent of the grid is shaded?`,
        image: img('grid-82', 'A 10 by 10 grid. The first 8 rows are shaded and 2 squares of the ninth row are shaded.'),
        answer: '82', unit: '%',
        hints: [m`Each full row is 10 squares.`, m`Count full rows, then extra squares.`],
        steps: [m`8 rows = 80 squares, plus 2 = 82.`, m`**Answer:** 82%`]
      },
      's1-b': {
        type: 'number',
        prompt: m`The grid has 25 equal squares. What percent of the grid is shaded?`,
        image: img('grid25-9', 'A 5 by 5 grid, 25 squares in all. 9 squares are shaded.'),
        answer: '36', unit: '%',
        hints: [m`Shaded fraction: $\frac{9}{25}$.`, m`$25 \times 4 = 100$`],
        steps: [m`$\frac{9}{25} = \frac{36}{100}$`, m`**Answer:** 36%`]
      },
      's1-c': {
        type: 'number',
        prompt: m`The strip is split into 5 equal parts. What percent of the strip is shaded?`,
        image: img('strip-5-4', 'A strip split into 5 equal parts. 4 parts are shaded.'),
        answer: '80', unit: '%',
        hints: [m`Shaded fraction: $\frac{4}{5}$.`, m`$5 \times 20 = 100$`],
        steps: [m`$\frac{4}{5} = \frac{80}{100}$`, m`**Answer:** 80%`]
      },
      's2-a': {
        type: 'mc',
        prompt: m`What is 0.3% of 20?`,
        options: ['6', '0.6', '0.06', '0.006'],
        correct: 2,
        hints: [m`$0.3\% = 0.003$`, m`1% of 20 is 0.2.`],
        steps: [m`$0.003 \times 20 = 0.06$`, m`**Answer:** 0.06`]
      },
      's2-b': {
        type: 'number',
        prompt: m`What is 0.6% of 500?`,
        answer: '3',
        hints: [m`$0.6\% = 0.006$`, m`1% of 500 is 5.`],
        steps: [m`$0.006 \times 500 = 3$`, m`**Answer:** 3`]
      },
      's2-c': {
        type: 'number',
        prompt: m`What is 250% of 40?`,
        answer: '100',
        hints: [m`$250\% = 2.5$`, m`200% of 40 is 80. 50% of 40 is 20.`],
        steps: [m`$2.5 \times 40 = 100$`, m`**Answer:** 100`]
      },
      's3-a': {
        type: 'multi',
        prompt: m`Select **all** the expressions equal to 20% of 400.`,
        options: [m`$\frac{1}{5} \times 400$`, m`$20 \times 400$`, m`$0.2 \times 400$`, m`$80$`, m`$2.0 \times 400$`],
        correct: [0, 2, 3],
        hints: [m`$20\% = \frac{1}{5} = 0.2$`, m`Work out each choice.`],
        steps: [m`$\frac{1}{5} \times 400 = 0.2 \times 400 = 80$`, m`$20 \times 400$ and $2.0 \times 400$ are far too big.`, m`**Answer:** $\frac{1}{5} \times 400$, $0.2 \times 400$, $80$`]
      },
      's3-b': {
        type: 'multi',
        prompt: m`Select **all** the expressions equal to 75% of 60.`,
        options: [m`$\frac{3}{4} \times 60$`, m`$7.5 \times 60$`, m`$0.75 \times 60$`, m`$75 \times 60$`, m`$45$`],
        correct: [0, 2, 4],
        hints: [m`$75\% = \frac{3}{4} = 0.75$`, m`$\frac{1}{4}$ of 60 is 15.`],
        steps: [m`$\frac{3}{4} \times 60 = 0.75 \times 60 = 45$`, m`$7.5 \times 60 = 450$ and $75 \times 60 = 4{,}500$.`, m`**Answer:** $\frac{3}{4} \times 60$, $0.75 \times 60$, $45$`]
      },
      's3-c': {
        type: 'multi',
        prompt: m`Select **all** the expressions equal to 4% of 250.`,
        options: [m`$0.04 \times 250$`, m`$0.4 \times 250$`, m`$\frac{1}{25} \times 250$`, m`$100$`, m`$10$`],
        correct: [0, 2, 4],
        hints: [m`$4\% = 0.04 = \frac{1}{25}$`, m`$250 \div 25 = 10$`],
        steps: [m`$0.04 \times 250 = 10$ and $\frac{1}{25} \times 250 = 10$`, m`$0.4 \times 250 = 100$ is 40%.`, m`**Answer:** $0.04 \times 250$, $\frac{1}{25} \times 250$, $10$`]
      },
      's4-a': {
        type: 'number',
        prompt: m`A bridge is 400 m long. Its length is 160% of the length of a tunnel. How long is the tunnel?`,
        answer: '250', unit: 'm',
        hints: [m`160% of the tunnel is 400 m. Find 10% first.`, m`$160\% = 16 \times 10\%$`],
        steps: [m`10% is $400 \div 16 = 25$ m.`, m`100% is $25 \times 10 = 250$ m.`, m`**Answer:** 250 m`]
      },
      's4-b': {
        type: 'number',
        prompt: m`What is 110% of 70?`,
        answer: '77',
        hints: [m`$110\% = 100\% + 10\%$`, m`10% of 70 is 7.`],
        steps: [m`$70 + 7 = 77$`, m`**Answer:** 77`]
      },
      's4-c': {
        type: 'mc',
        prompt: m`A town had 45 stores. Now it has 300% of that number. How many stores does it have now?`,
        options: ['90', '135', '345', '1,350'],
        correct: 1,
        hints: [m`$300\% = 3$`, m`Multiply $3 \times 45$.`],
        steps: [m`$3 \times 45 = 135$`, m`**Answer:** 135 stores`]
      },
      's5-a': {
        type: 'mc',
        prompt: m`Which is the **best** estimate of 49% of 802?`,
        options: ['40', '200', '400', '800'],
        correct: 2,
        hints: [m`49% is close to 50%.`, m`802 is close to 800.`],
        steps: [m`$\frac{1}{2} \times 800 = 400$`, m`**Answer:** about 400`]
      },
      's5-b': {
        type: 'mc',
        prompt: m`Which is the **best** estimate of 11% of 495?`,
        options: ['5', '50', '100', '250'],
        correct: 1,
        hints: [m`11% is close to 10%.`, m`495 is close to 500.`],
        steps: [m`$\frac{1}{10} \times 500 = 50$`, m`**Answer:** about 50`]
      },
      's5-c': {
        type: 'mc',
        prompt: m`A class has 81 students. About 74% of them ride a bike. About how many ride a bike?`,
        options: ['about 6', 'about 20', 'about 60', 'about 74'],
        correct: 2,
        hints: [m`74% is close to 75%, which is $\frac{3}{4}$.`, m`81 is close to 80.`],
        steps: [m`$\frac{1}{4} \times 80 = 20$`, m`$\frac{3}{4} \times 80 = 60$`, m`**Answer:** about 60`]
      },
      's6-a': {
        type: 'number',
        prompt: m`Dan has walked 28 miles of a trail. That is 40% of the trail. How long is the trail?`,
        answer: '70', unit: 'miles',
        hints: [m`Find 10% first: $28 \div 4$.`, m`Then multiply by 10.`],
        steps: [m`10% is 7 miles.`, m`100% is 70 miles.`, m`**Answer:** 70 miles`]
      },
      's6-b': {
        type: 'number',
        prompt: m`Max painted 20% of a fence in 9 minutes. At this rate, how many minutes will the whole fence take?`,
        answer: '45', unit: 'minutes',
        hints: [m`20% is one fifth.`, m`The whole takes 5 times as long.`],
        steps: [m`$5 \times 9 = 45$`, m`**Answer:** 45 minutes`]
      },
      's6-c': {
        type: 'number',
        prompt: m`Ana left a \$4.50 tip. That was 15% of the bill. How much was the bill?`,
        answer: '30', prefix: '$',
        hints: [m`15% is \$4.50. Find 5% first.`, m`$15\% = 3 \times 5\%$`],
        steps: [m`5% is $\$4.50 \div 3 = \$1.50$`, m`100% is $\$1.50 \times 20 = \$30$`, m`**Answer:** \$30`]
      },
      's7-a': {
        type: 'mc',
        prompt: m`The circle graph shows how Omar spent \$604. About how much did he spend on food?`,
        image: img('pie-budget-2', 'Circle graph titled How Omar Spent 604 dollars. Rent 49%, Food 26%, Travel 15%, Other 10%.'),
        options: [m`about \$25`, m`about \$60`, m`about \$150`, m`about \$300`],
        correct: 2,
        hints: [m`Food is 26%, close to 25%.`, m`\$604 is close to \$600.`],
        steps: [m`$\frac{1}{4} \times 600 = 150$`, m`**Answer:** about \$150`]
      },
      's7-b': {
        type: 'number',
        prompt: m`Use the circle graph. Exactly how much did Omar spend on travel?`,
        image: img('pie-budget-2', 'Circle graph titled How Omar Spent 604 dollars. Rent 49%, Food 26%, Travel 15%, Other 10%.'),
        answer: '90.60', prefix: '$',
        hints: [m`Travel is 15% of \$604.`, m`Multiply $0.15 \times 604$.`],
        steps: [m`$0.15 \times 604 = 90.6$`, m`**Answer:** \$90.60`]
      },
      's7-c': {
        type: 'number',
        prompt: m`The circle graph shows the pets owned by 80 students. How many students own cats?`,
        image: img('pie-pets', 'Circle graph titled Pets Owned, 80 students. Dogs 45%, Cats 35%, Fish 15%, Birds 5%.'),
        answer: '28', unit: 'students',
        hints: [m`Cats is 35%.`, m`Multiply $0.35 \times 80$.`],
        steps: [m`10% of 80 is 8, and 5% is 4.`, m`35% is $3 \times 8 + 4 = 28$.`, m`**Answer:** 28 students`]
      },
      's8-a': {
        type: 'number',
        prompt: m`All but 3 of the 60 seats on a bus are full. What percent of the seats are empty?`,
        answer: '5', unit: '%',
        hints: [m`3 seats are empty.`, m`$\frac{3}{60} = \frac{1}{20}$`],
        steps: [m`$\frac{3}{60} = \frac{5}{100}$`, m`**Answer:** 5%`]
      },
      's8-b': {
        type: 'number',
        prompt: m`A garden has 64 plants. 16 of them are tomatoes. What percent are tomatoes?`,
        answer: '25', unit: '%',
        hints: [m`$\frac{16}{64}$`, m`Simplify: divide by 16.`],
        steps: [m`$\frac{16}{64} = \frac{1}{4} = 25\%$`, m`**Answer:** 25%`]
      },
      's8-c': {
        type: 'number',
        prompt: m`A box has 40 apples. 6 are bruised. What percent are **not** bruised?`,
        answer: '85', unit: '%',
        hints: [m`Not bruised: $40 - 6$.`, m`$\frac{34}{40}$`],
        steps: [m`$\frac{34}{40} = \frac{17}{20} = \frac{85}{100}$`, m`**Answer:** 85%`]
      },
      's9-a': {
        type: 'matrix',
        prompt: m`Match each number to the decimal it equals.`,
        columns: ['0.24', '0.7', '0.375'],
        rows: [
          { label: m`$24\%$`, correct: 0 },
          { label: m`$\frac{7}{10}$`, correct: 1 },
          { label: m`$\frac{3}{8}$`, correct: 2 },
          { label: m`$70\%$`, correct: 1 }
        ],
        hints: [m`Divide a percent by 100.`, m`$\frac{3}{8} = 3 \div 8$`],
        steps: [m`$24\% = 0.24$`, m`$\frac{7}{10} = 0.7 = 70\%$`, m`$\frac{3}{8} = 0.375$`]
      },
      's9-b': {
        type: 'matrix',
        prompt: m`Match each number to the percent it equals.`,
        columns: ['65%', '30%', '2%'],
        rows: [
          { label: m`$0.65$`, correct: 0 },
          { label: m`$\frac{3}{10}$`, correct: 1 },
          { label: m`$\frac{1}{50}$`, correct: 2 },
          { label: m`$\frac{13}{20}$`, correct: 0 }
        ],
        hints: [m`Make each denominator 100.`, m`$\frac{1}{50} = \frac{2}{100}$`],
        steps: [m`$0.65 = 65\%$`, m`$\frac{3}{10} = 30\%$`, m`$\frac{1}{50} = 2\%$`, m`$\frac{13}{20} = \frac{65}{100} = 65\%$`]
      },
      's9-c': {
        type: 'matrix',
        prompt: m`Match each number to the decimal it equals.`,
        columns: ['2.5', '0.025', '0.25'],
        rows: [
          { label: m`$250\%$`, correct: 0 },
          { label: m`$2.5\%$`, correct: 1 },
          { label: m`$\frac{1}{4}$`, correct: 2 },
          { label: m`$\frac{5}{2}$`, correct: 0 }
        ],
        hints: [m`Move the decimal point 2 places left to divide by 100.`, m`$\frac{5}{2} = 5 \div 2$`],
        steps: [m`$250\% = 2.5 = \frac{5}{2}$`, m`$2.5\% = 0.025$`, m`$\frac{1}{4} = 0.25$`]
      },
      's10-a': {
        type: 'parts',
        prompt: m`A bike costs \$120. It is on sale for 30% off.`,
        parts: [
          { label: 'A', prompt: 'How much is the discount?', type: 'number', answer: '36', prefix: '$' },
          { label: 'B', prompt: 'What is the sale price?', type: 'number', answer: '84', prefix: '$' }
        ],
        hints: [m`10% of \$120 is \$12.`, m`Sale price = price − discount.`],
        steps: [m`Discount: $3 \times \$12 = \$36$`, m`Sale price: $\$120 - \$36 = \$84$`, m`**Answer:** \$36 off, sale price \$84`]
      },
      's10-b': {
        type: 'number',
        prompt: m`A hat costs \$35. It is on sale for 40% off. What is the sale price?`,
        answer: '21', prefix: '$',
        hints: [m`You pay $100\% - 40\% = 60\%$.`, m`$0.6 \times 35$`],
        steps: [m`Discount: $0.4 \times 35 = \$14$`, m`Sale price: $\$35 - \$14 = \$21$`, m`**Answer:** \$21`]
      },
      's10-c': {
        type: 'mc',
        prompt: m`A lamp costs \$90. It is on sale for 10% off. What is the sale price?`,
        options: [m`\$9`, m`\$80`, m`\$81`, m`\$99`],
        correct: 2,
        hints: [m`10% of \$90 is \$9.`, m`Subtract the discount.`],
        steps: [m`$\$90 - \$9 = \$81$`, m`**Answer:** \$81`]
      }
    }
  });
})();
