/*
 * Grade 7 · Topic 2 Mid-Topic Quiz Review — Analyze and Use Proportional Relationships (Lessons 2-1 to 2-4)
 *
 * The sections follow the question types on the Topic 2 Mid-Topic Checkpoint, in order.
 * The problems come from Lessons 2-1 to 2-4 (not from the checkpoint itself).
 *
 * Text rules:  $...$ is math,  \$ is a dollar sign,  **bold**,  a blank line starts a new paragraph.
 */
(function () {
  var m = String.raw;

  WDMS.registerReview({
    id: 'g7-topic2-mid',
    grade: 7,
    assessment: 'quiz',
    learning: true,
    title: 'Topic 2 Mid-Topic Quiz Review',
    subtitle: 'Rates and Proportional Relationships',

    sections: [
      { id: 's1', title: 'What makes a relationship proportional', lesson: '2-3', blurb: 'All the ratios y to x are equal.' },
      { id: 's2', title: 'Unit rates with fractions', lesson: '2-1 and 2-2', blurb: 'Divide to find the amount for 1 unit, even with fractions.' },
      { id: 's3', title: 'Use a unit rate with fractions', lesson: '2-2', blurb: 'Find the rate for 1, then multiply.' },
      { id: 's4', title: 'Proportional tables', lesson: '2-3 and 2-4', blurb: 'Check y divided by x and find the constant of proportionality.' },
      { id: 's5', title: 'Write an equation y = kx', lesson: '2-4', blurb: 'Use the constant of proportionality to write an equation.' },
      { id: 's6', title: 'Compare unit rates', lesson: '2-1', blurb: 'Which costs less or goes faster, and by how much?' }
    ],

    problems: [
      /* ------------------------------------------------------------------ *
       * 1 · What makes a relationship proportional (Lesson 2-3)
       * ------------------------------------------------------------------ */
      {
        id: 's1-a', section: 's1', type: 'mc',
        prompt: m`How can you tell if the quantities $x$ and $y$ in a table are proportional?`,
        options: [
          m`Every ratio $\frac{y}{x}$ in the table is the same number.`,
          m`The $y$-values get bigger every time.`,
          m`The difference $y - x$ is the same every time.`,
          m`Both $x$ and $y$ are whole numbers.`
        ],
        correct: 0,
        hints: [m`In a proportional relationship, $y$ is always the same multiple of $x$.`, m`Divide each $y$ by its $x$. What should you see?`],
        steps: [
          m`Proportional means $y = kx$ for one number $k$.`,
          m`So $\frac{y}{x} = k$ for every pair in the table.`,
          m`**Answer:** every ratio $\frac{y}{x}$ is the same number.`
        ]
      },
      {
        id: 's1-b', section: 's1', type: 'mc',
        prompt: m`Which table shows a proportional relationship?`,
        options: [
          m`$x$: 1, 2, 3 $\quad y$: 4, 8, 12`,
          m`$x$: 1, 2, 3 $\quad y$: 3, 5, 7`,
          m`$x$: 2, 4, 6 $\quad y$: 5, 7, 9`,
          m`$x$: 1, 2, 4 $\quad y$: 2, 4, 6`
        ],
        correct: 0,
        hints: [m`Find $\frac{y}{x}$ for each pair in a table.`, m`Look for the table where every ratio matches.`],
        steps: [
          m`First table: $\frac{4}{1} = \frac{8}{2} = \frac{12}{3} = 4$ ✓`,
          m`Second: $\frac{3}{1} = 3$ but $\frac{5}{2} = 2.5$ ✗. Third: $\frac{5}{2} \ne \frac{7}{4}$ ✗. Fourth: $\frac{2}{1} = 2$ but $\frac{6}{4} = 1.5$ ✗`,
          m`**Answer:** $x$: 1, 2, 3 and $y$: 4, 8, 12`
        ]
      },
      {
        id: 's1-c', section: 's1', type: 'mc',
        prompt: m`A fair charges a \$5 entry fee plus \$2 for each ride. Is the total cost proportional to the number of rides?`,
        options: [
          m`No, because 0 rides still costs \$5, so the ratios are not equal.`,
          m`Yes, because each ride costs \$2.`,
          m`Yes, because the cost goes up as the rides go up.`,
          m`No, because the cost goes down.`
        ],
        correct: 0,
        hints: [m`Find the cost for 1 ride and for 2 rides.`, m`Is $\frac{\text{cost}}{\text{rides}}$ the same for both?`],
        steps: [
          m`1 ride: \$7, so $\frac{7}{1} = 7$. $\;$ 2 rides: \$9, so $\frac{9}{2} = 4.5$.`,
          m`The ratios are not equal, so it is not proportional. (A proportional cost would be \$0 for 0 rides.)`,
          m`**Answer:** No`
        ]
      },
      {
        id: 's1-d', section: 's1', type: 'mc',
        prompt: m`In a proportional relationship, what is the constant of proportionality?`,
        options: [
          m`The value of $\frac{y}{x}$, which is the same for every pair`,
          m`The first $y$-value in the table`,
          m`The difference between two $x$-values`,
          m`Always the number 1`
        ],
        correct: 0,
        hints: [m`It is the $k$ in $y = kx$.`, m`It is also the unit rate.`],
        steps: [m`In $y = kx$, $k = \frac{y}{x}$.`, m`It is the same for every pair, and it is the unit rate.`, m`**Answer:** the value of $\frac{y}{x}$`]
      },
      {
        id: 's1-e', section: 's1', type: 'multi',
        prompt: m`Select **all** the situations that are proportional.`,
        options: [
          m`Apples cost \$1.20 per pound.`,
          m`A taxi charges \$3 plus \$2 per mile.`,
          m`A car travels 55 miles every hour.`,
          m`A gym charges \$20 to join and \$10 per month.`,
          m`Each movie ticket costs \$8.`
        ],
        correct: [0, 2, 4],
        hints: [m`A starting fee makes a situation **not** proportional.`, m`Proportional: 0 of one quantity goes with 0 of the other.`],
        steps: [
          m`Apples, the car, and the tickets are a single rate with no extra fee: $y = kx$.`,
          m`The taxi and the gym have a starting fee, so 0 miles or 0 months does not cost \$0.`,
          m`**Answer:** apples, the car, and the movie tickets`
        ]
      },

      /* ------------------------------------------------------------------ *
       * 2 · Unit rates with fractions (Lessons 2-1 and 2-2)
       * ------------------------------------------------------------------ */
      {
        id: 's2-a', section: 's2', type: 'number',
        prompt: m`Mia walks $\frac{2}{3}$ mile in $\frac{1}{4}$ hour. What is her speed in miles per hour?`,
        answer: '2 2/3', unit: 'mph',
        hints: [m`Speed = miles $\div$ hours.`, m`$\frac{2}{3} \div \frac{1}{4} = \frac{2}{3} \times \frac{4}{1}$`],
        steps: [m`$\frac{2}{3} \div \frac{1}{4} = \frac{2}{3} \times 4$`, m`$= \frac{8}{3} = 2\frac{2}{3}$`, m`**Answer:** $2\frac{2}{3}$ miles per hour`]
      },
      {
        id: 's2-b', section: 's2', type: 'number',
        prompt: m`A painter paints $\frac{3}{4}$ of a wall in $\frac{1}{2}$ hour. How many walls can he paint per hour?`,
        answer: '1.5', unit: 'walls per hour',
        hints: [m`Walls $\div$ hours`, m`$\frac{3}{4} \div \frac{1}{2} = \frac{3}{4} \times 2$`],
        steps: [m`$\frac{3}{4} \div \frac{1}{2} = \frac{3}{4} \times 2 = \frac{6}{4}$`, m`$= 1\frac{1}{2}$`, m`**Answer:** $1\frac{1}{2}$ walls per hour`]
      },
      {
        id: 's2-c', section: 's2', type: 'number',
        prompt: m`Ben jogs $\frac{1}{2}$ mile in 5 minutes. What is his speed in miles per **hour**?`,
        answer: '6', unit: 'mph',
        hints: [m`5 minutes is $\frac{5}{60} = \frac{1}{12}$ hour.`, m`$\frac{1}{2} \div \frac{1}{12}$`],
        steps: [m`5 minutes $= \frac{1}{12}$ hour`, m`$\frac{1}{2} \div \frac{1}{12} = \frac{1}{2} \times 12 = 6$`, m`**Answer:** 6 miles per hour`]
      },
      {
        id: 's2-d', section: 's2', type: 'mc',
        prompt: m`A recipe uses $\frac{3}{5}$ cup of sugar for $\frac{1}{3}$ of a batch. Which shows how to find the cups of sugar for **one** batch?`,
        options: [m`$\frac{3}{5} \div \frac{1}{3} = \frac{3}{5} \times 3$`, m`$\frac{3}{5} \times \frac{1}{3}$`, m`$\frac{1}{3} \div \frac{3}{5}$`, m`$\frac{3}{5} + \frac{1}{3}$`],
        correct: 0,
        hints: [m`Unit rate = cups $\div$ batches.`, m`Dividing by $\frac{1}{3}$ is the same as multiplying by 3.`],
        steps: [m`Cups per batch = $\frac{3}{5} \div \frac{1}{3}$`, m`$= \frac{3}{5} \times 3 = \frac{9}{5} = 1\frac{4}{5}$ cups`, m`**Answer:** $\frac{3}{5} \div \frac{1}{3} = \frac{3}{5} \times 3$`]
      },
      {
        id: 's2-e', section: 's2', type: 'number',
        prompt: m`Liz reads 12 pages in $\frac{1}{3}$ hour. How many pages does she read per hour?`,
        answer: '36', unit: 'pages per hour',
        hints: [m`$12 \div \frac{1}{3}$`, m`Dividing by $\frac{1}{3}$ is the same as multiplying by 3.`],
        steps: [m`$12 \div \frac{1}{3} = 12 \times 3$`, m`$= 36$`, m`**Answer:** 36 pages per hour`]
      },

      /* ------------------------------------------------------------------ *
       * 3 · Use a unit rate with fractions (Lesson 2-2)
       * ------------------------------------------------------------------ */
      {
        id: 's3-a', section: 's3', type: 'number',
        prompt: m`There are 90 Calories in a $\frac{1}{3}$-cup serving of cereal. How many Calories are in 2 cups?`,
        answer: '540', unit: 'Calories',
        hints: [m`First find the Calories in 1 cup: $90 \div \frac{1}{3}$.`, m`Then multiply by 2.`],
        steps: [m`Calories per cup: $90 \div \frac{1}{3} = 90 \times 3 = 270$`, m`2 cups: $270 \times 2 = 540$`, m`**Answer:** 540 Calories`]
      },
      {
        id: 's3-b', section: 's3', type: 'number',
        prompt: m`A sprinkler uses $\frac{3}{4}$ gallon of water in $\frac{1}{6}$ hour. How many gallons does it use in 2 hours?`,
        answer: '9', unit: 'gallons',
        hints: [m`Gallons per hour: $\frac{3}{4} \div \frac{1}{6}$`, m`Multiply the hourly rate by 2.`],
        steps: [m`$\frac{3}{4} \div \frac{1}{6} = \frac{3}{4} \times 6 = 4\frac{1}{2}$ gallons per hour`, m`$4\frac{1}{2} \times 2 = 9$`, m`**Answer:** 9 gallons`]
      },
      {
        id: 's3-c', section: 's3', type: 'number',
        prompt: m`Jen uses $\frac{2}{3}$ gallon of paint to cover $\frac{1}{4}$ of a fence. How many gallons does she need for the **whole** fence?`,
        answer: '2 2/3', unit: 'gallons',
        hints: [m`Gallons per fence: $\frac{2}{3} \div \frac{1}{4}$`, m`$\frac{2}{3} \times 4$`],
        steps: [m`$\frac{2}{3} \div \frac{1}{4} = \frac{2}{3} \times 4 = \frac{8}{3}$`, m`$= 2\frac{2}{3}$`, m`**Answer:** $2\frac{2}{3}$ gallons`]
      },
      {
        id: 's3-d', section: 's3', type: 'number',
        prompt: m`A recipe uses $\frac{1}{2}$ cup of milk for every $1\frac{1}{4}$ cups of flour. How many cups of flour go with 3 cups of milk?`,
        answer: '7.5', unit: 'cups',
        hints: [m`Flour per cup of milk: $1\frac{1}{4} \div \frac{1}{2}$`, m`Then multiply by 3.`],
        steps: [m`$1\frac{1}{4} \div \frac{1}{2} = \frac{5}{4} \times 2 = 2\frac{1}{2}$ cups of flour per cup of milk`, m`$2\frac{1}{2} \times 3 = 7\frac{1}{2}$`, m`**Answer:** $7\frac{1}{2}$ cups of flour`]
      },
      {
        id: 's3-e', section: 's3', type: 'number',
        prompt: m`In $\frac{1}{4}$ hour, $\frac{1}{8}$ inch of snow fell. At this rate, how many inches fall in 3 hours?`,
        answer: '1.5', unit: 'in.',
        hints: [m`Inches per hour: $\frac{1}{8} \div \frac{1}{4}$`, m`Then multiply by 3.`],
        steps: [m`$\frac{1}{8} \div \frac{1}{4} = \frac{1}{8} \times 4 = \frac{1}{2}$ inch per hour`, m`$\frac{1}{2} \times 3 = 1\frac{1}{2}$`, m`**Answer:** $1\frac{1}{2}$ inches`]
      },

      /* ------------------------------------------------------------------ *
       * 4 · Proportional tables (Lessons 2-3 and 2-4)
       * ------------------------------------------------------------------ */
      {
        id: 's4-a', section: 's4', type: 'mc',
        prompt: m`Does the table show a proportional relationship? If so, what is the constant of proportionality?`,
        table: { headers: ['x', '12', '20', '28', '36'], rows: [['y', '3', '5', '7', '9']] },
        options: [m`Yes; $\frac{1}{4}$`, m`Yes; 4`, m`Yes; 9`, 'The quantities are not proportional.'],
        correct: 0,
        hints: [m`Find $\frac{y}{x}$ for each column.`, m`$\frac{3}{12} = \frac{1}{4}$. Do the others match?`],
        steps: [m`$\frac{3}{12} = \frac{5}{20} = \frac{7}{28} = \frac{9}{36} = \frac{1}{4}$`, m`All equal, so it is proportional with $k = \frac{1}{4}$.`, m`**Answer:** Yes; $\frac{1}{4}$ (4 is $\frac{x}{y}$, not $\frac{y}{x}$)`]
      },
      {
        id: 's4-b', section: 's4', type: 'mc',
        prompt: m`Does the table show a proportional relationship?`,
        table: { headers: ['x', '2', '4', '6', '8'], rows: [['y', '7', '13', '19', '25']] },
        options: [m`No, because $\frac{y}{x}$ is not the same for every pair.`, m`Yes; the constant is 6.`, m`Yes; the constant is 3.5.`, m`Yes, because $y$ goes up by 6 each time.`],
        correct: 0,
        hints: [m`$\frac{7}{2} = 3.5$. What is $\frac{13}{4}$?`, m`Going up by the same amount is not enough.`],
        steps: [m`$\frac{7}{2} = 3.5$, $\;\frac{13}{4} = 3.25$`, m`The ratios are different, so it is **not** proportional.`, m`**Answer:** No`]
      },
      {
        id: 's4-c', section: 's4', type: 'number',
        prompt: m`The table shows a proportional relationship. What is the constant of proportionality, $k$?`,
        table: { headers: ['x', '3', '5', '8'], rows: [['y', '10.5', '17.5', '28']] },
        answer: '3.5', prefix: 'k =',
        hints: [m`$k = \frac{y}{x}$`, m`$10.5 \div 3$`],
        steps: [m`$10.5 \div 3 = 3.5$`, m`Check: $17.5 \div 5 = 3.5$ and $28 \div 8 = 3.5$ ✓`, m`**Answer:** $k = 3.5$`]
      },
      {
        id: 's4-d', section: 's4', type: 'number',
        prompt: m`$y$ is proportional to $x$. When $x = 6$, $y = 27$. What is the constant of proportionality?`,
        answer: '4.5', prefix: 'k =',
        hints: [m`$k = \frac{y}{x}$`, m`$27 \div 6$`],
        steps: [m`$k = \frac{27}{6}$`, m`$= 4.5$`, m`**Answer:** $k = 4.5$`]
      },
      {
        id: 's4-e', section: 's4', type: 'number',
        prompt: m`The table shows a proportional relationship. Find the missing value.`,
        table: { headers: ['x', '5', '8', '15'], rows: [['y', '12', '19.2', '?']] },
        answer: '36',
        hints: [m`Find $k$: $12 \div 5$.`, m`Multiply 15 by $k$.`],
        steps: [m`$k = 12 \div 5 = 2.4$`, m`$y = 2.4 \times 15 = 36$`, m`**Answer:** 36`]
      },

      /* ------------------------------------------------------------------ *
       * 5 · Write an equation y = kx (Lesson 2-4)
       * ------------------------------------------------------------------ */
      {
        id: 's5-a', section: 's5', type: 'parts',
        prompt: m`Ava buys 4 notebooks for \$6.20. Ben buys 6 notebooks for \$9.30. Cal buys 10 notebooks for \$15.50. Let $x$ be the number of notebooks and $y$ the cost in dollars.`,
        parts: [
          { label: 'A', prompt: 'Are the cost and the number of notebooks proportional?', type: 'mc', options: ['Yes', 'No'], correct: 0 },
          { label: 'B', prompt: 'What is the constant of proportionality?', type: 'number', answer: '1.55', prefix: 'k =' },
          { label: 'C', prompt: 'Write an equation for the relationship.', type: 'expr', answer: '1.55x', prefix: 'y =' }
        ],
        hints: [m`Find the cost of 1 notebook for each person.`, m`$6.20 \div 4$, $\;9.30 \div 6$, $\;15.50 \div 10$`],
        steps: [m`$6.20 \div 4 = 1.55$, $\;9.30 \div 6 = 1.55$, $\;15.50 \div 10 = 1.55$`, m`All the same, so it is proportional with $k = 1.55$.`, m`**Equation:** $y = 1.55x$`]
      },
      {
        id: 's5-b', section: 's5', type: 'expr',
        prompt: m`A printer prints 84 pages in 6 minutes at a constant rate. Write an equation for the pages, $y$, printed in $x$ minutes.`,
        answer: '14x', prefix: 'y =',
        hints: [m`$k = \frac{84}{6}$`, m`Use $y = kx$.`],
        steps: [m`$k = 84 \div 6 = 14$ pages per minute`, m`**Equation:** $y = 14x$`]
      },
      {
        id: 's5-c', section: 's5', type: 'mc',
        prompt: m`Every 5 pounds of apples cost \$7.50. Which equation relates the cost, $y$, and the pounds, $x$?`,
        options: [m`$y = 1.5x$`, m`$y = 7.5x$`, m`$x = 1.5y$`, m`$y = x + 2.5$`],
        correct: 0,
        hints: [m`$k = \frac{\text{cost}}{\text{pounds}}$`, m`$7.50 \div 5$`],
        steps: [m`$k = 7.50 \div 5 = 1.50$ dollars per pound`, m`**Answer:** $y = 1.5x$`]
      },
      {
        id: 's5-d', section: 's5', type: 'expr',
        prompt: m`The table shows Jo's pay, $y$, for $x$ hours of work. Write an equation for the relationship.`,
        table: { headers: ['Hours (x)', '2', '3', '5'], rows: [['Pay in dollars (y)', '25', '37.50', '62.50']] },
        answer: '12.5x', prefix: 'y =',
        hints: [m`$k = 25 \div 2$`, m`Check it with another column.`],
        steps: [m`$k = 25 \div 2 = 12.5$ (and $62.50 \div 5 = 12.5$ ✓)`, m`**Equation:** $y = 12.5x$`]
      },
      {
        id: 's5-e', section: 's5', type: 'parts',
        prompt: m`The equation $y = 0.8x$ gives the cost, $y$, in dollars, of $x$ pencils.`,
        parts: [
          { label: 'A', prompt: 'What do 10 pencils cost?', type: 'number', answer: '8', prefix: '$' },
          { label: 'B', prompt: m`How many pencils can you buy for \$12?`, type: 'number', answer: '15', unit: 'pencils' }
        ],
        hints: [m`A: replace $x$ with 10.`, m`B: solve $12 = 0.8x$ by dividing by 0.8.`],
        steps: [m`**A:** $y = 0.8 \times 10 = 8$, so \$8`, m`**B:** $12 = 0.8x$, so $x = 12 \div 0.8 = 15$ pencils`]
      },

      /* ------------------------------------------------------------------ *
       * 6 · Compare unit rates (Lesson 2-1)
       * ------------------------------------------------------------------ */
      {
        id: 's6-a', section: 's6', type: 'parts',
        prompt: m`Store A sells 6 bagels for \$4.50. Store B sells 10 bagels for \$7.20.`,
        parts: [
          { label: 'A', prompt: 'Price per bagel at Store A', type: 'number', answer: '0.75', prefix: '$' },
          { label: 'B', prompt: 'Price per bagel at Store B', type: 'number', answer: '0.72', prefix: '$' },
          { label: 'C', prompt: 'How much less per bagel is the cheaper store?', type: 'number', answer: '0.03', prefix: '$' }
        ],
        hints: [m`Price $\div$ number of bagels`, m`Subtract the two unit prices.`],
        steps: [m`**A:** $4.50 \div 6 = 0.75$`, m`**B:** $7.20 \div 10 = 0.72$`, m`**C:** $0.75 - 0.72 = 0.03$, so Store B is \$0.03 less per bagel.`]
      },
      {
        id: 's6-b', section: 's6', type: 'mc',
        prompt: m`A car travels 330 meters in 15 seconds. A bus travels 351 meters in 27 seconds. Which is faster, and by how much?`,
        options: ['The car, by 9 meters per second', 'The bus, by 21 meters per second', 'The car, by 21 meters per second', 'The bus, by 9 meters per second'],
        correct: 0,
        hints: [m`Find meters per second for each.`, m`$330 \div 15$ and $351 \div 27$`],
        steps: [m`Car: $330 \div 15 = 22$ m/s. $\;$ Bus: $351 \div 27 = 13$ m/s.`, m`$22 - 13 = 9$`, m`**Answer:** the car, by 9 meters per second`]
      },
      {
        id: 's6-c', section: 's6', type: 'number',
        prompt: m`A 12-ounce bottle of juice costs \$2.88. A 20-ounce bottle costs \$4.40. How much less per ounce is the better buy?`,
        answer: '0.02', prefix: '$',
        hints: [m`$2.88 \div 12$ and $4.40 \div 20$`, m`Subtract the unit prices.`],
        steps: [m`$2.88 \div 12 = 0.24$ and $4.40 \div 20 = 0.22$`, m`$0.24 - 0.22 = 0.02$`, m`**Answer:** \$0.02 less per ounce (the 20-ounce bottle)`]
      },
      {
        id: 's6-d', section: 's6', type: 'mc',
        prompt: m`Which bottle of shampoo has the lowest cost per ounce?`,
        options: [m`8 ounces for \$2.00`, m`16 ounces for \$3.68`, m`24 ounces for \$5.76`, 'They all cost the same per ounce.'],
        correct: 1,
        hints: [m`Divide each price by its ounces.`, m`Compare \$0.25, \$0.23 and \$0.24.`],
        steps: [m`$2.00 \div 8 = 0.25$, $\;3.68 \div 16 = 0.23$, $\;5.76 \div 24 = 0.24$`, m`**Answer:** 16 ounces for \$3.68`]
      },
      {
        id: 's6-e', section: 's6', type: 'number',
        prompt: m`Train A travels 240 miles in 4 hours. Train B travels 350 miles in 5 hours. How many miles per hour faster is Train B?`,
        answer: '10', unit: 'mph',
        hints: [m`$240 \div 4$ and $350 \div 5$`, m`Subtract.`],
        steps: [m`A: $240 \div 4 = 60$ mph. $\;$ B: $350 \div 5 = 70$ mph.`, m`$70 - 60 = 10$`, m`**Answer:** 10 miles per hour faster`]
      }
    ],

    twins: {
      's1-a': {
        type: 'mc',
        prompt: m`A table shows a proportional relationship. What must be true about the pairs $(x, y)$?`,
        options: [m`$\frac{y}{x}$ is the same for every pair.`, m`$x + y$ is the same for every pair.`, m`$y$ is always greater than 100.`, m`$x$ goes up by 1 each time.`],
        correct: 0,
        hints: [m`Think $y = kx$.`, m`$k = \frac{y}{x}$`],
        steps: [m`In $y = kx$, $\frac{y}{x} = k$ for every pair.`, m`**Answer:** $\frac{y}{x}$ is the same for every pair.`]
      },
      's1-b': {
        type: 'mc',
        prompt: m`Which table shows a proportional relationship?`,
        options: [m`$x$: 2, 3, 5 $\quad y$: 5, 6, 8`, m`$x$: 2, 3, 5 $\quad y$: 7, 10.5, 17.5`, m`$x$: 1, 3, 5 $\quad y$: 2, 4, 6`, m`$x$: 2, 4, 8 $\quad y$: 1, 3, 7`],
        correct: 1,
        hints: [m`Divide $y$ by $x$ in each table.`, m`$\frac{7}{2} = 3.5$. Check the rest of that table.`],
        steps: [m`$\frac{7}{2} = \frac{10.5}{3} = \frac{17.5}{5} = 3.5$ ✓`, m`**Answer:** $x$: 2, 3, 5 and $y$: 7, 10.5, 17.5`]
      },
      's1-c': {
        type: 'mc',
        prompt: m`A plumber charges \$40 to visit plus \$30 per hour. Is the total charge proportional to the hours worked?`,
        options: [m`No, because 0 hours still costs \$40, so the ratios are not equal.`, m`Yes, because the rate is \$30 per hour.`, m`Yes, because the charge goes up each hour.`, 'No, because the charge goes down.'],
        correct: 0,
        hints: [m`Find the charge for 1 hour and 2 hours.`, m`Compare $\frac{70}{1}$ and $\frac{100}{2}$.`],
        steps: [m`$\frac{70}{1} = 70$ but $\frac{100}{2} = 50$`, m`**Answer:** No`]
      },
      's1-d': {
        type: 'mc',
        prompt: m`In $y = kx$, what is another name for $k$?`,
        options: ['The unit rate (the constant of proportionality)', 'The starting value', 'The total', 'The difference'],
        correct: 0,
        hints: [m`$k$ is the amount of $y$ for 1 unit of $x$.`, m`That is a unit rate.`],
        steps: [m`When $x = 1$, $y = k$.`, m`**Answer:** the unit rate (the constant of proportionality)`]
      },
      's1-e': {
        type: 'multi',
        prompt: m`Select **all** the situations that are proportional.`,
        options: [m`Gas costs \$3.50 per gallon.`, m`A phone plan costs \$25 plus \$5 per gigabyte.`, m`A bike rental costs \$12 per hour.`, m`A pizza costs \$10 plus \$1.50 per topping.`, m`A runner keeps a pace of 6 miles per hour.`],
        correct: [0, 2, 4],
        hints: [m`Look for a starting fee.`, m`No starting fee means $y = kx$.`],
        steps: [m`Gas, the bike rental, and the runner have no starting amount.`, m`**Answer:** gas, the bike rental, and the runner`]
      },
      's2-a': {
        type: 'number',
        prompt: m`Ty bikes $\frac{3}{4}$ mile in $\frac{1}{10}$ hour. What is his speed in miles per hour?`,
        answer: '7.5', unit: 'mph',
        hints: [m`$\frac{3}{4} \div \frac{1}{10}$`, m`$\frac{3}{4} \times 10$`],
        steps: [m`$\frac{3}{4} \times 10 = \frac{30}{4} = 7\frac{1}{2}$`, m`**Answer:** $7\frac{1}{2}$ miles per hour`]
      },
      's2-b': {
        type: 'number',
        prompt: m`A crew mows $\frac{2}{5}$ of a field in $\frac{1}{3}$ hour. How many fields can it mow per hour?`,
        answer: '1.2', unit: 'fields per hour',
        hints: [m`$\frac{2}{5} \div \frac{1}{3}$`, m`$\frac{2}{5} \times 3$`],
        steps: [m`$\frac{2}{5} \times 3 = \frac{6}{5} = 1\frac{1}{5}$`, m`**Answer:** $1\frac{1}{5}$ fields per hour`]
      },
      's2-c': {
        type: 'number',
        prompt: m`A boat travels $1\frac{1}{2}$ miles in 6 minutes. What is its speed in miles per **hour**?`,
        answer: '15', unit: 'mph',
        hints: [m`6 minutes $= \frac{1}{10}$ hour.`, m`$1\frac{1}{2} \div \frac{1}{10}$`],
        steps: [m`$1\frac{1}{2} \times 10 = 15$`, m`**Answer:** 15 miles per hour`]
      },
      's2-d': {
        type: 'mc',
        prompt: m`Kai uses $\frac{2}{3}$ cup of oats for $\frac{1}{2}$ of a batch. Which shows the cups of oats for **one** batch?`,
        options: [m`$\frac{2}{3} \div \frac{1}{2} = \frac{2}{3} \times 2$`, m`$\frac{2}{3} \times \frac{1}{2}$`, m`$\frac{1}{2} \div \frac{2}{3}$`, m`$\frac{2}{3} - \frac{1}{2}$`],
        correct: 0,
        hints: [m`Cups $\div$ batches`, m`Dividing by $\frac{1}{2}$ means multiplying by 2.`],
        steps: [m`$\frac{2}{3} \div \frac{1}{2} = \frac{4}{3} = 1\frac{1}{3}$ cups`, m`**Answer:** $\frac{2}{3} \div \frac{1}{2} = \frac{2}{3} \times 2$`]
      },
      's2-e': {
        type: 'number',
        prompt: m`A machine fills 18 bottles in $\frac{1}{4}$ minute. How many bottles does it fill per minute?`,
        answer: '72', unit: 'bottles per minute',
        hints: [m`$18 \div \frac{1}{4}$`, m`$18 \times 4$`],
        steps: [m`$18 \times 4 = 72$`, m`**Answer:** 72 bottles per minute`]
      },
      's3-a': {
        type: 'number',
        prompt: m`There are 60 Calories in a $\frac{1}{4}$-cup serving of nuts. How many Calories are in 3 cups?`,
        answer: '720', unit: 'Calories',
        hints: [m`Calories per cup: $60 \div \frac{1}{4}$`, m`Multiply by 3.`],
        steps: [m`$60 \times 4 = 240$ per cup`, m`$240 \times 3 = 720$`, m`**Answer:** 720 Calories`]
      },
      's3-b': {
        type: 'number',
        prompt: m`A hose uses $\frac{2}{3}$ gallon in $\frac{1}{12}$ minute. How many gallons does it use in 5 minutes?`,
        answer: '40', unit: 'gallons',
        hints: [m`$\frac{2}{3} \div \frac{1}{12}$`, m`Multiply by 5.`],
        steps: [m`$\frac{2}{3} \times 12 = 8$ gallons per minute`, m`$8 \times 5 = 40$`, m`**Answer:** 40 gallons`]
      },
      's3-c': {
        type: 'number',
        prompt: m`Rob uses $\frac{3}{8}$ bag of soil to fill $\frac{1}{2}$ of a planter. How many bags fill the **whole** planter?`,
        answer: '3/4', unit: 'bag',
        hints: [m`$\frac{3}{8} \div \frac{1}{2}$`, m`$\frac{3}{8} \times 2$`],
        steps: [m`$\frac{3}{8} \times 2 = \frac{6}{8} = \frac{3}{4}$`, m`**Answer:** $\frac{3}{4}$ bag`]
      },
      's3-d': {
        type: 'number',
        prompt: m`A dressing uses $\frac{1}{3}$ cup of oil for every $\frac{3}{4}$ cup of vinegar. How much vinegar goes with 2 cups of oil?`,
        answer: '4.5', unit: 'cups',
        hints: [m`Vinegar per cup of oil: $\frac{3}{4} \div \frac{1}{3}$`, m`Multiply by 2.`],
        steps: [m`$\frac{3}{4} \times 3 = 2\frac{1}{4}$ cups per cup of oil`, m`$2\frac{1}{4} \times 2 = 4\frac{1}{2}$`, m`**Answer:** $4\frac{1}{2}$ cups`]
      },
      's3-e': {
        type: 'number',
        prompt: m`In $\frac{1}{3}$ hour, $\frac{1}{5}$ inch of rain fell. At this rate, how many inches fall in 5 hours?`,
        answer: '3', unit: 'in.',
        hints: [m`$\frac{1}{5} \div \frac{1}{3}$`, m`Multiply by 5.`],
        steps: [m`$\frac{1}{5} \times 3 = \frac{3}{5}$ inch per hour`, m`$\frac{3}{5} \times 5 = 3$`, m`**Answer:** 3 inches`]
      },
      's4-a': {
        type: 'mc',
        prompt: m`Does the table show a proportional relationship? If so, what is the constant of proportionality?`,
        table: { headers: ['x', '9', '15', '24', '30'], rows: [['y', '3', '5', '8', '10']] },
        options: [m`Yes; $\frac{1}{3}$`, m`Yes; 3`, m`Yes; 6`, 'The quantities are not proportional.'],
        correct: 0,
        hints: [m`$\frac{y}{x} = \frac{3}{9}$`, m`Check every column.`],
        steps: [m`$\frac{3}{9} = \frac{5}{15} = \frac{8}{24} = \frac{10}{30} = \frac{1}{3}$`, m`**Answer:** Yes; $\frac{1}{3}$`]
      },
      's4-b': {
        type: 'mc',
        prompt: m`Does the table show a proportional relationship?`,
        table: { headers: ['x', '1', '3', '5', '7'], rows: [['y', '6', '14', '22', '30']] },
        options: [m`No, because $\frac{y}{x}$ is not the same for every pair.`, m`Yes; the constant is 6.`, m`Yes; the constant is 4.`, m`Yes, because $y$ goes up by 8 each time.`],
        correct: 0,
        hints: [m`$\frac{6}{1} = 6$. What is $\frac{14}{3}$?`, m`The ratios must all match.`],
        steps: [m`$\frac{6}{1} = 6$ but $\frac{14}{3} \approx 4.67$`, m`**Answer:** No`]
      },
      's4-c': {
        type: 'number',
        prompt: m`The table shows a proportional relationship. What is the constant of proportionality?`,
        table: { headers: ['x', '4', '7', '10'], rows: [['y', '9', '15.75', '22.5']] },
        answer: '2.25', prefix: 'k =',
        hints: [m`$k = \frac{y}{x}$`, m`$9 \div 4$`],
        steps: [m`$9 \div 4 = 2.25$ (and $22.5 \div 10 = 2.25$ ✓)`, m`**Answer:** $k = 2.25$`]
      },
      's4-d': {
        type: 'number',
        prompt: m`$y$ is proportional to $x$. When $x = 8$, $y = 30$. What is the constant of proportionality?`,
        answer: '3.75', prefix: 'k =',
        hints: [m`$k = \frac{y}{x}$`, m`$30 \div 8$`],
        steps: [m`$30 \div 8 = 3.75$`, m`**Answer:** $k = 3.75$`]
      },
      's4-e': {
        type: 'number',
        prompt: m`The table shows a proportional relationship. Find the missing value.`,
        table: { headers: ['x', '4', '6', '11'], rows: [['y', '14', '21', '?']] },
        answer: '38.5',
        hints: [m`$k = 14 \div 4$`, m`Multiply 11 by $k$.`],
        steps: [m`$k = 3.5$`, m`$3.5 \times 11 = 38.5$`, m`**Answer:** 38.5`]
      },
      's5-a': {
        type: 'parts',
        prompt: m`Dee buys 3 muffins for \$5.25. Eli buys 5 muffins for \$8.75. Flo buys 8 muffins for \$14.00. Let $x$ be the number of muffins and $y$ the cost in dollars.`,
        parts: [
          { label: 'A', prompt: 'Are the cost and the number of muffins proportional?', type: 'mc', options: ['Yes', 'No'], correct: 0 },
          { label: 'B', prompt: 'What is the constant of proportionality?', type: 'number', answer: '1.75', prefix: 'k =' },
          { label: 'C', prompt: 'Write an equation for the relationship.', type: 'expr', answer: '1.75x', prefix: 'y =' }
        ],
        hints: [m`Divide each cost by the number of muffins.`, m`$5.25 \div 3$`],
        steps: [m`$5.25 \div 3 = 8.75 \div 5 = 14.00 \div 8 = 1.75$`, m`**Equation:** $y = 1.75x$`]
      },
      's5-b': {
        type: 'expr',
        prompt: m`A pump moves 108 gallons in 9 minutes at a constant rate. Write an equation for the gallons, $y$, moved in $x$ minutes.`,
        answer: '12x', prefix: 'y =',
        hints: [m`$k = 108 \div 9$`, m`$y = kx$`],
        steps: [m`$k = 12$`, m`**Equation:** $y = 12x$`]
      },
      's5-c': {
        type: 'mc',
        prompt: m`Every 4 yards of ribbon cost \$5.00. Which equation relates the cost, $y$, and the yards, $x$?`,
        options: [m`$y = 1.25x$`, m`$y = 5x$`, m`$x = 1.25y$`, m`$y = x + 1$`],
        correct: 0,
        hints: [m`$5.00 \div 4$`, m`$y = kx$`],
        steps: [m`$k = 1.25$`, m`**Answer:** $y = 1.25x$`]
      },
      's5-d': {
        type: 'expr',
        prompt: m`The table shows the miles, $y$, a cyclist rides in $x$ hours. Write an equation for the relationship.`,
        table: { headers: ['Hours (x)', '2', '4', '7'], rows: [['Miles (y)', '27', '54', '94.5']] },
        answer: '13.5x', prefix: 'y =',
        hints: [m`$k = 27 \div 2$`, m`Check another column.`],
        steps: [m`$k = 13.5$ (and $94.5 \div 7 = 13.5$ ✓)`, m`**Equation:** $y = 13.5x$`]
      },
      's5-e': {
        type: 'parts',
        prompt: m`The equation $y = 2.5x$ gives the cost, $y$, in dollars, of $x$ pounds of grapes.`,
        parts: [
          { label: 'A', prompt: 'What do 6 pounds cost?', type: 'number', answer: '15', prefix: '$' },
          { label: 'B', prompt: m`How many pounds can you buy for \$20?`, type: 'number', answer: '8', unit: 'pounds' }
        ],
        hints: [m`A: $2.5 \times 6$`, m`B: $20 \div 2.5$`],
        steps: [m`**A:** $2.5 \times 6 = 15$`, m`**B:** $20 \div 2.5 = 8$ pounds`]
      },
      's6-a': {
        type: 'parts',
        prompt: m`Shop A sells 8 granola bars for \$6.00. Shop B sells 5 granola bars for \$3.90.`,
        parts: [
          { label: 'A', prompt: 'Price per bar at Shop A', type: 'number', answer: '0.75', prefix: '$' },
          { label: 'B', prompt: 'Price per bar at Shop B', type: 'number', answer: '0.78', prefix: '$' },
          { label: 'C', prompt: 'How much less per bar is the cheaper shop?', type: 'number', answer: '0.03', prefix: '$' }
        ],
        hints: [m`$6.00 \div 8$ and $3.90 \div 5$`, m`Subtract.`],
        steps: [m`**A:** 0.75 $\;$ **B:** 0.78`, m`**C:** $0.78 - 0.75 = 0.03$, so Shop A is \$0.03 less per bar.`]
      },
      's6-b': {
        type: 'mc',
        prompt: m`A cheetah runs 520 meters in 20 seconds. A horse runs 340 meters in 17 seconds. Which is faster, and by how much?`,
        options: ['The cheetah, by 6 meters per second', 'The horse, by 6 meters per second', 'The cheetah, by 180 meters per second', 'The horse, by 3 meters per second'],
        correct: 0,
        hints: [m`$520 \div 20$ and $340 \div 17$`, m`Subtract.`],
        steps: [m`Cheetah: 26 m/s. Horse: 20 m/s.`, m`**Answer:** the cheetah, by 6 meters per second`]
      },
      's6-c': {
        type: 'number',
        prompt: m`A 15-ounce jar of sauce costs \$3.15. A 24-ounce jar costs \$4.80. How much less per ounce is the better buy?`,
        answer: '0.01', prefix: '$',
        hints: [m`$3.15 \div 15$ and $4.80 \div 24$`, m`Subtract.`],
        steps: [m`$3.15 \div 15 = 0.21$ and $4.80 \div 24 = 0.20$`, m`**Answer:** \$0.01 less per ounce (the 24-ounce jar)`]
      },
      's6-d': {
        type: 'mc',
        prompt: m`Which bag of rice has the lowest cost per pound?`,
        options: [m`2 pounds for \$3.00`, m`5 pounds for \$7.00`, m`10 pounds for \$14.50`, 'They all cost the same per pound.'],
        correct: 1,
        hints: [m`Divide each price by its pounds.`, m`Compare \$1.50, \$1.40 and \$1.45.`],
        steps: [m`$1.50$, $\;1.40$, $\;1.45$ per pound`, m`**Answer:** 5 pounds for \$7.00`]
      },
      's6-e': {
        type: 'number',
        prompt: m`Kai types 270 words in 6 minutes. Lu types 220 words in 4 minutes. How many more words per minute does Lu type?`,
        answer: '10', unit: 'words per minute',
        hints: [m`$270 \div 6$ and $220 \div 4$`, m`Subtract.`],
        steps: [m`Kai: 45. Lu: 55.`, m`**Answer:** 10 more words per minute`]
      }
    }
  });
})();
