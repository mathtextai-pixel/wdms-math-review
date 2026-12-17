/*
 * Grade 6 · Topic 5 Mid-Topic Quiz Review — Understand and Use Ratios (Lessons 5-1 to 5-4)
 *
 * The sections follow the question types on the Topic 5 Mid-Topic Assessment, in order,
 * with one extra skill (equivalent ratios) that the ratio-table question depends on.
 * The problems come from Lessons 5-1 to 5-4 (not from the quiz itself).
 * Graphs are pictures in assets/img/g6-topic5-mid/ (made by a small script, so they are exact).
 *
 * Text rules:  $...$ is math,  \$ is a dollar sign,  **bold**,  a blank line starts a new paragraph.
 */
(function () {
  var m = String.raw;
  var img = function (name, alt) { return { src: 'assets/img/g6-topic5-mid/' + name + '.svg', alt: alt }; };

  WDMS.registerReview({
    id: 'g6-topic5-mid',
    grade: 6,
    assessment: 'quiz',
    learning: true,
    title: 'Topic 5 Mid-Topic Quiz Review',
    subtitle: 'Ratios, Ratio Tables, and Graphs',

    sections: [
      { id: 's1', title: 'From ratio tables to graphs', lesson: '5-4', blurb: 'Each pair in a ratio table is a point you can graph.' },
      { id: 's2', title: 'Write a ratio', lesson: '5-1', blurb: 'Part to part, part to whole, and three ways to write it.' },
      { id: 's3', title: 'Equivalent ratios', lesson: '5-2', blurb: 'Multiply or divide both terms by the same number.' },
      { id: 's4', title: 'Solve with a ratio table', lesson: '5-2 and 5-4', blurb: 'Fill in the table to find the missing amount.' },
      { id: 's5', title: 'Compare ratios', lesson: '5-3', blurb: 'Which ratio is greater?' },
      { id: 's6', title: 'Tables and graphs', lesson: '5-4', blurb: 'Complete a table, then read and use a graph.' }
    ],

    problems: [
      /* ------------------------------------------------------------------ *
       * 1 · From ratio tables to graphs (Lesson 5-4)
       * ------------------------------------------------------------------ */
      {
        id: 's1-a', section: 's1', type: 'mc',
        prompt: m`How can you use a ratio table to graph equivalent ratios?`,
        options: [
          m`Each column of the table gives an ordered pair $(x, y)$. Plot each pair on a coordinate plane.`,
          m`Add the numbers in each row and plot the two sums.`,
          m`Plot only the first column of the table.`,
          m`Draw one bar for each row of the table.`
        ],
        correct: 0,
        hints: [
          m`A point on a graph needs two numbers: an $x$-value and a $y$-value.`,
          m`In a ratio table, the two numbers in one column belong together.`
        ],
        steps: [
          m`Each column of a ratio table is a pair of equivalent values.`,
          m`Write each column as an ordered pair $(x, y)$, then plot the points.`,
          m`**Answer:** Each column gives an ordered pair to plot.`
        ]
      },
      {
        id: 's1-b', section: 's1', type: 'mc',
        prompt: m`Ty runs 3 laps every 5 minutes. Which ordered pairs (laps, minutes) would you plot to graph his ratio?`,
        table: { headers: ['Laps', '3', '6', '9'], rows: [['Minutes', '5', '10', '15']] },
        options: [m`$(3, 5), (6, 10), (9, 15)$`, m`$(5, 3), (10, 6), (15, 9)$`, m`$(3, 6), (9, 5), (10, 15)$`, m`$(3, 5), (6, 10), (9, 20)$`],
        correct: 0,
        hints: [
          m`The order is (laps, minutes), so laps come first.`,
          m`Use one column at a time: 3 laps with 5 minutes.`
        ],
        steps: [
          m`Column 1: 3 laps, 5 minutes → $(3, 5)$`,
          m`Column 2: $(6, 10)$. Column 3: $(9, 15)$`,
          m`**Answer:** $(3, 5), (6, 10), (9, 15)$`
        ]
      },
      {
        id: 's1-c', section: 's1', type: 'mc',
        prompt: m`The graph shows the ratio of cups of lemonade mix to cups of water. What does the point $(4, 6)$ mean?`,
        image: img('mix-water', 'Graph of cups of mix (x) and cups of water (y) with points at (2, 3), (4, 6) and (6, 9) on a dashed line through the origin.'),
        options: [
          'Use 4 cups of mix with 6 cups of water.',
          'Use 6 cups of mix with 4 cups of water.',
          'Use 4 cups of mix with 4 cups of water.',
          'Use 10 cups of mix in all.'
        ],
        correct: 0,
        hints: [
          m`The first number is the $x$-value. The $x$-axis shows cups of mix.`,
          m`The second number is the $y$-value: cups of water.`
        ],
        steps: [
          m`$x = 4$: 4 cups of mix. $\;y = 6$: 6 cups of water.`,
          m`**Answer:** Use 4 cups of mix with 6 cups of water.`
        ]
      },
      {
        id: 's1-d', section: 's1', type: 'mc',
        prompt: m`The pairs from a ratio table are graphed. Which is true about the points?`,
        options: [
          m`They lie on a straight line that goes through $(0, 0)$.`,
          m`They lie on a curve.`,
          m`They lie on a flat (horizontal) line.`,
          m`They lie on a straight line that does not go through $(0, 0)$.`
        ],
        correct: 0,
        hints: [
          m`Equivalent ratios grow by the same amount each time.`,
          m`What is 0 times any number in the ratio?`
        ],
        steps: [
          m`Equivalent ratios change by the same amounts, so the points line up.`,
          m`0 of one quantity goes with 0 of the other, so the line passes through $(0, 0)$.`,
          m`**Answer:** A straight line through $(0, 0)$`
        ]
      },

      /* ------------------------------------------------------------------ *
       * 2 · Write a ratio (Lesson 5-1)
       * ------------------------------------------------------------------ */
      {
        id: 's2-a', section: 's2', type: 'ratio',
        prompt: m`A club has 11 boys and 13 girls. Write the ratio of girls to **all** members.`,
        answer: '13:24',
        hints: [
          m`"All members" means boys and girls together.`,
          m`$11 + 13 = 24$. Girls come first.`
        ],
        steps: [
          m`All members: $11 + 13 = 24$`,
          m`Girls to all members: 13 to 24`,
          m`**Answer:** $13:24$ (also $13$ to $24$ or $\frac{13}{24}$)`
        ]
      },
      {
        id: 's2-b', section: 's2', type: 'ratio',
        prompt: m`A bag has 5 red marbles and 7 blue marbles. Write the ratio of **blue** marbles to **red** marbles.`,
        answer: '7:5',
        hints: [
          m`The order matters. Write the blue marbles first.`,
          m`This compares one part to another part.`
        ],
        steps: [
          m`Blue first: 7. Red second: 5.`,
          m`**Answer:** $7:5$ (also 7 to 5 or $\frac{7}{5}$)`
        ]
      },
      {
        id: 's2-c', section: 's2', type: 'parts',
        prompt: m`A garden has 6 rose bushes and 10 tulip plants.`,
        parts: [
          { label: 'A', prompt: 'Write the ratio of rose bushes to tulip plants.', type: 'ratio', answer: '6:10' },
          { label: 'B', prompt: 'Write the ratio of tulip plants to all the plants.', type: 'ratio', answer: '10:16' }
        ],
        hints: [
          m`Part A compares one part to another part.`,
          m`Part B compares a part to the whole: $6 + 10 = 16$ plants.`
        ],
        steps: [
          m`Roses to tulips: $6:10$ (or $3:5$)`,
          m`All plants: $6 + 10 = 16$`,
          m`Tulips to all: $10:16$ (or $5:8$)`
        ]
      },
      {
        id: 's2-d', section: 's2', type: 'mc',
        prompt: m`A shelter has 3 cats for every 8 dogs. Which is **not** a way to write the ratio of cats to dogs?`,
        options: [m`$3:8$`, m`3 to 8`, m`$\frac{3}{8}$`, m`$8:3$`],
        correct: 3,
        hints: [
          m`A ratio can be written with a colon, with the word "to," or as a fraction.`,
          m`Which one has the dogs first?`
        ],
        steps: [
          m`$3:8$, 3 to 8, and $\frac{3}{8}$ all put cats first.`,
          m`$8:3$ compares dogs to cats.`,
          m`**Answer:** $8:3$`
        ]
      },
      {
        id: 's2-e', section: 's2', type: 'ratio',
        prompt: m`Use the picture. Write the ratio of circles to **all** the shapes.`,
        image: img('shapes', 'A row of 9 shapes: 4 black triangles and 5 green circles.'),
        answer: '5:9',
        hints: [
          m`Count the circles. Then count all the shapes.`,
          m`There are 5 circles and 4 triangles.`
        ],
        steps: [
          m`Circles: 5. All shapes: $5 + 4 = 9$`,
          m`**Answer:** $5:9$`
        ]
      },

      /* ------------------------------------------------------------------ *
       * 3 · Equivalent ratios (Lesson 5-2)
       * ------------------------------------------------------------------ */
      {
        id: 's3-a', section: 's3', type: 'multi',
        prompt: m`Select **all** the ratios that are equivalent to $4:10$.`,
        options: [m`$2:5$`, m`$8:20$`, m`$6:12$`, m`12 to 30`, m`$\frac{10}{4}$`],
        correct: [0, 1, 3],
        hints: [
          m`Equivalent ratios come from multiplying or dividing **both** terms by the same number.`,
          m`$6:12$ adds 2 to each term. Adding does not make an equivalent ratio.`
        ],
        steps: [
          m`$4:10 \div 2 = 2:5$ ✓ $\quad 4:10 \times 2 = 8:20$ ✓ $\quad 4:10 \times 3 = 12:30$ ✓`,
          m`$6:12 = 1:2$, not $2:5$ ✗. $\;\frac{10}{4}$ is in the wrong order ✗`,
          m`**Answer:** $2:5$, $8:20$, and 12 to 30`
        ]
      },
      {
        id: 's3-b', section: 's3', type: 'parts',
        prompt: m`Find the missing numbers so each ratio is equivalent to $3:7$.`,
        parts: [
          { label: 'A', prompt: m`$3:7 = 12 : \;?$`, type: 'number', answer: '28' },
          { label: 'B', prompt: m`$3:7 = \;? : 35$`, type: 'number', answer: '15' }
        ],
        hints: [
          m`For Part A: what times 3 is 12? Multiply 7 by the same number.`,
          m`For Part B: what times 7 is 35?`
        ],
        steps: [
          m`A: $3 \times 4 = 12$, so $7 \times 4 = 28$`,
          m`B: $7 \times 5 = 35$, so $3 \times 5 = 15$`,
          m`**Answer:** A) 28 $\;$ B) 15`
        ]
      },
      {
        id: 's3-c', section: 's3', type: 'mc',
        prompt: m`Which gives a ratio equivalent to $6:9$?`,
        options: ['Add 3 to each term.', 'Divide each term by 3.', 'Multiply only the first term by 2.', 'Subtract 6 from each term.'],
        correct: 1,
        hints: [
          m`Do the **same** multiplication or division to both terms.`,
          m`Adding or subtracting the same number does not keep the ratio equivalent.`
        ],
        steps: [
          m`$6 \div 3 = 2$ and $9 \div 3 = 3$, so $6:9 = 2:3$ ✓`,
          m`Adding 3 gives $9:12 = 3:4$, which is not the same ratio.`,
          m`**Answer:** Divide each term by 3.`
        ]
      },
      {
        id: 's3-d', section: 's3', type: 'mc',
        prompt: m`Lena says $2:3$ and $4:5$ are equivalent because she added 2 to each term. Is she correct?`,
        options: [
          'Yes. Adding the same number to each term makes an equivalent ratio.',
          m`No. You must multiply or divide. $2:3$ is equivalent to $4:6$, not $4:5$.`,
          m`No. $2:3$ is equivalent to $3:4$.`,
          'Yes. Both ratios have a first term smaller than the second.'
        ],
        correct: 1,
        hints: [
          m`What do you multiply 2 by to get 4? Do the same to 3.`,
          m`$3 \times 2 = 6$, not 5.`
        ],
        steps: [
          m`$2 \times 2 = 4$, so the second term should be $3 \times 2 = 6$.`,
          m`$2:3 = 4:6$, not $4:5$.`,
          m`**Answer:** No. You must multiply or divide both terms.`
        ]
      },
      {
        id: 's3-e', section: 's3', type: 'number',
        prompt: m`A park has 2 squirrels for every 7 birds. How many birds are there if there are 10 squirrels?`,
        answer: '35', unit: 'birds',
        hints: [
          m`What do you multiply 2 by to get 10?`,
          m`Multiply 7 by the same number.`
        ],
        steps: [
          m`$2 \times 5 = 10$ squirrels`,
          m`$7 \times 5 = 35$ birds`,
          m`**Answer:** 35 birds`
        ]
      },

      /* ------------------------------------------------------------------ *
       * 4 · Solve with a ratio table (Lessons 5-2 and 5-4)
       * ------------------------------------------------------------------ */
      {
        id: 's4-a', section: 's4', type: 'parts',
        prompt: m`A printer prints 15 pages in 4 minutes. How long does it take to print 60 pages? Complete the ratio table.`,
        table: { headers: ['Pages', '15', '30', '45', '60'], rows: [['Minutes', '4', 'A', 'B', 'C']] },
        parts: [
          { label: 'A', prompt: 'Minutes for 30 pages', type: 'number', answer: '8', unit: 'min' },
          { label: 'B', prompt: 'Minutes for 45 pages', type: 'number', answer: '12', unit: 'min' },
          { label: 'C', prompt: 'Minutes for 60 pages', type: 'number', answer: '16', unit: 'min' }
        ],
        hints: [
          m`The pages go up by 15 each time. What do the minutes go up by?`,
          m`30 is $15 \times 2$, so the minutes are $4 \times 2$.`
        ],
        steps: [
          m`$15 \times 2 = 30$, so $4 \times 2 = 8$ minutes`,
          m`$15 \times 3 = 45$, so $4 \times 3 = 12$ minutes`,
          m`$15 \times 4 = 60$, so $4 \times 4 = 16$ minutes`,
          m`**Answer:** It takes 16 minutes to print 60 pages.`
        ]
      },
      {
        id: 's4-b', section: 's4', type: 'number',
        prompt: m`A recipe uses 3 cups of oats to make 8 granola bars. How many cups of oats are needed for 40 bars?`,
        table: { headers: ['Oats (cups)', '3', '6', '?'], rows: [['Bars', '8', '16', '40']] },
        answer: '15', unit: 'cups',
        hints: [
          m`What do you multiply 8 by to get 40?`,
          m`Multiply the oats by the same number.`
        ],
        steps: [
          m`$8 \times 5 = 40$ bars`,
          m`$3 \times 5 = 15$ cups of oats`,
          m`**Answer:** 15 cups`
        ]
      },
      {
        id: 's4-c', section: 's4', type: 'number',
        prompt: m`A train travels 140 miles in 2 hours. At the same rate, how far does it travel in 7 hours?`,
        answer: '490', unit: 'miles',
        hints: [
          m`Find the distance for 1 hour first.`,
          m`$140 \div 2 = 70$ miles in 1 hour.`
        ],
        steps: [
          m`1 hour: $140 \div 2 = 70$ miles`,
          m`7 hours: $70 \times 7 = 490$ miles`,
          m`**Answer:** 490 miles`
        ]
      },
      {
        id: 's4-d', section: 's4', type: 'number',
        prompt: m`A school has 3 teachers for every 50 students. How many teachers does it need for 400 students?`,
        answer: '24', unit: 'teachers',
        hints: [
          m`What do you multiply 50 by to get 400?`,
          m`Multiply 3 by the same number.`
        ],
        steps: [
          m`$50 \times 8 = 400$ students`,
          m`$3 \times 8 = 24$ teachers`,
          m`**Answer:** 24 teachers`
        ]
      },
      {
        id: 's4-e', section: 's4', type: 'number',
        prompt: m`On a field trip there are 5 adults for every 12 students. How many adults are needed for 60 students?`,
        answer: '25', unit: 'adults',
        hints: [
          m`What do you multiply 12 by to get 60?`,
          m`Multiply 5 by the same number.`
        ],
        steps: [
          m`$12 \times 5 = 60$ students`,
          m`$5 \times 5 = 25$ adults`,
          m`**Answer:** 25 adults`
        ]
      },

      /* ------------------------------------------------------------------ *
       * 5 · Compare ratios (Lesson 5-3)
       * ------------------------------------------------------------------ */
      {
        id: 's5-a', section: 's5', type: 'multi',
        prompt: m`Ana's ratio of goals to shots is $3:5$. Select **all** the players who have a **greater** ratio of goals to shots than Ana.`,
        options: ['Ben: 4 goals in 6 shots', 'Cal: 2 goals in 5 shots', 'Dee: 7 goals in 10 shots', 'Eli: 5 goals in 9 shots', 'Fay: 9 goals in 14 shots'],
        correct: [0, 2, 4],
        hints: [
          m`Write each ratio as a fraction or decimal: $3:5 = \frac{3}{5} = 0.6$.`,
          m`Is $\frac{4}{6}$ more or less than 0.6? Divide 4 by 6.`
        ],
        steps: [
          m`Ana: $3 \div 5 = 0.6$`,
          m`Ben $4 \div 6 \approx 0.67$ ✓ $\;$ Cal $2 \div 5 = 0.4$ ✗ $\;$ Dee $7 \div 10 = 0.7$ ✓`,
          m`Eli $5 \div 9 \approx 0.56$ ✗ $\;$ Fay $9 \div 14 \approx 0.64$ ✓`,
          m`**Answer:** Ben, Dee, and Fay`
        ]
      },
      {
        id: 's5-b', section: 's5', type: 'mc',
        prompt: m`Juice A uses 2 cups of mix for every 5 cups of water. Juice B uses 3 cups of mix for every 8 cups of water. Which juice has the greater ratio of mix to water?`,
        options: [
          m`Juice A, because $\frac{2}{5} = 0.4$ and $\frac{3}{8} = 0.375$`,
          m`Juice B, because 3 is greater than 2`,
          m`Juice B, because $\frac{3}{8} = 0.4$ and $\frac{2}{5} = 0.25$`,
          'They are the same.'
        ],
        correct: 0,
        hints: [
          m`Bigger numbers do not always mean a bigger ratio. Compare $\frac{2}{5}$ and $\frac{3}{8}$.`,
          m`You can use a ratio table: with 40 cups of water, how much mix does each use?`
        ],
        steps: [
          m`A: $\frac{2}{5} = 0.4$ $\quad$ B: $\frac{3}{8} = 0.375$`,
          m`Or with 40 cups of water: A uses 16 cups of mix, B uses 15.`,
          m`**Answer:** Juice A`
        ]
      },
      {
        id: 's5-c', section: 's5', type: 'parts',
        prompt: m`In Room 1 there are 4 boys for every 5 girls. In Room 2 there are 5 boys for every 6 girls. Each room has 30 girls.`,
        parts: [
          { label: 'A', prompt: 'How many boys are in Room 1?', type: 'number', answer: '24', unit: 'boys' },
          { label: 'B', prompt: 'How many boys are in Room 2?', type: 'number', answer: '25', unit: 'boys' },
          { label: 'C', prompt: 'Which room has the greater ratio of boys to girls?', type: 'mc', options: ['Room 1', 'Room 2'], correct: 1 }
        ],
        hints: [
          m`Room 1: $5 \times 6 = 30$ girls. Multiply 4 by 6.`,
          m`Room 2: $6 \times 5 = 30$ girls. Multiply 5 by 5.`
        ],
        steps: [
          m`Room 1: $4:5 = 24:30$, so 24 boys`,
          m`Room 2: $5:6 = 25:30$, so 25 boys`,
          m`Same number of girls, more boys: **Room 2** has the greater ratio.`
        ]
      },
      {
        id: 's5-d', section: 's5', type: 'multi',
        prompt: m`Select **all** the ratios that are **greater** than $2:3$.`,
        options: [m`$3:4$`, m`$5:9$`, m`$7:10$`, m`$4:6$`, m`$1:2$`],
        correct: [0, 2],
        hints: [
          m`$2:3 = \frac{2}{3} \approx 0.67$.`,
          m`$4:6$ is equivalent to $2:3$. Equal is not greater.`
        ],
        steps: [
          m`$\frac{3}{4} = 0.75$ ✓ $\;\frac{5}{9} \approx 0.56$ ✗ $\;\frac{7}{10} = 0.7$ ✓`,
          m`$\frac{4}{6} = \frac{2}{3}$, equal ✗ $\;\frac{1}{2} = 0.5$ ✗`,
          m`**Answer:** $3:4$ and $7:10$`
        ]
      },
      {
        id: 's5-e', section: 's5', type: 'mc',
        prompt: m`Mia reads 12 pages in 15 minutes. Jo reads 20 pages in 30 minutes. Who has the greater ratio of pages to minutes?`,
        options: [
          m`Mia, because $\frac{12}{15} = 0.8$ page per minute and $\frac{20}{30} \approx 0.67$`,
          'Jo, because she reads more pages.',
          'Jo, because she reads for more minutes.',
          'They are the same.'
        ],
        correct: 0,
        hints: [
          m`Compare the pages read in the **same** amount of time.`,
          m`In 30 minutes, Mia reads $12 \times 2 = 24$ pages.`
        ],
        steps: [
          m`In 30 minutes: Mia reads 24 pages, Jo reads 20.`,
          m`So Mia's ratio of pages to minutes is greater.`,
          m`**Answer:** Mia`
        ]
      },

      /* ------------------------------------------------------------------ *
       * 6 · Tables and graphs (Lesson 5-4)
       * ------------------------------------------------------------------ */
      {
        id: 's6-a', section: 's6', type: 'parts',
        prompt: m`Every 5 days a plant grows 3 centimeters. Complete the table.`,
        table: { headers: ['Days', '5', 'A', 'B', '20'], rows: [['Growth (cm)', '3', '6', '9', 'C']] },
        parts: [
          { label: 'A', prompt: 'Days for 6 cm', type: 'number', answer: '10', unit: 'days' },
          { label: 'B', prompt: 'Days for 9 cm', type: 'number', answer: '15', unit: 'days' },
          { label: 'C', prompt: 'Growth in 20 days', type: 'number', answer: '12', unit: 'cm' }
        ],
        hints: [
          m`6 cm is $3 \times 2$, so the days are $5 \times 2$.`,
          m`20 days is $5 \times 4$, so the growth is $3 \times 4$.`
        ],
        steps: [
          m`A: $5 \times 2 = 10$ days. $\;$ B: $5 \times 3 = 15$ days.`,
          m`C: $3 \times 4 = 12$ cm`,
          m`The pairs to graph: $(5, 3), (10, 6), (15, 9), (20, 12)$`
        ]
      },
      {
        id: 's6-b', section: 's6', type: 'mc',
        prompt: m`Which table matches the graph?`,
        image: img('table-match', 'Graph with points at (1, 4), (2, 8) and (3, 12) on a dashed line through the origin.'),
        options: [
          m`$x$: 1, 2, 3 $\quad y$: 4, 8, 12`,
          m`$x$: 4, 8, 12 $\quad y$: 1, 2, 3`,
          m`$x$: 1, 2, 3 $\quad y$: 4, 5, 6`,
          m`$x$: 1, 2, 3 $\quad y$: 3, 6, 9`
        ],
        correct: 0,
        hints: [
          m`Read each point: go across to the $x$-value, then up to the $y$-value.`,
          m`The first point is at $x = 1$. How high is it?`
        ],
        steps: [
          m`The points are $(1, 4)$, $(2, 8)$, and $(3, 12)$.`,
          m`**Answer:** $x$: 1, 2, 3 and $y$: 4, 8, 12`
        ]
      },
      {
        id: 's6-c', section: 's6', type: 'number',
        prompt: m`A salon uses bottles of shampoo and conditioner in the ratio shown on the graph. How many bottles of conditioner go with 9 bottles of shampoo?`,
        image: img('shampoo', 'Graph of bottles of shampoo (x) and bottles of conditioner (y) with points at (3, 2), (6, 4), (9, 6) and (12, 8).'),
        answer: '6', unit: 'bottles',
        hints: [
          m`Find 9 on the $x$-axis (shampoo).`,
          m`Go up to the point. What is its $y$-value?`
        ],
        steps: [
          m`The point above $x = 9$ is $(9, 6)$.`,
          m`**Answer:** 6 bottles of conditioner`
        ]
      },
      {
        id: 's6-d', section: 's6', type: 'mc',
        prompt: m`A graph shows the ratio $2:5$ as points $(x, y)$. Which point is also on the graph?`,
        options: [m`$(6, 15)$`, m`$(5, 2)$`, m`$(4, 7)$`, m`$(10, 20)$`],
        correct: 0,
        hints: [
          m`A point is on the graph if its ratio $x:y$ is equivalent to $2:5$.`,
          m`$(4, 7)$ adds 2 to each number. Does that keep the ratio?`
        ],
        steps: [
          m`$2:5 \times 3 = 6:15$ ✓`,
          m`$5:2$ is reversed. $4:7$ added instead of multiplied. $10:20 = 1:2$.`,
          m`**Answer:** $(6, 15)$`
        ]
      },
      {
        id: 's6-e', section: 's6', type: 'number',
        prompt: m`The points on the graph show equivalent ratios. If the pattern continues, what is $y$ when $x = 10$?`,
        image: img('continue', 'Graph with points at (2, 3), (4, 6) and (6, 9) on a dashed line through the origin.'),
        answer: '15', prefix: 'y =',
        hints: [
          m`Read the points: $(2, 3)$, $(4, 6)$, $(6, 9)$.`,
          m`$x = 10$ is $2 \times 5$. Multiply 3 by 5.`
        ],
        steps: [
          m`The ratio is $2:3$.`,
          m`$10 = 2 \times 5$, so $y = 3 \times 5 = 15$`,
          m`**Answer:** $y = 15$`
        ]
      }
    ],

    /* ---------------------------------------------------------------------- *
     * "Try one like it": a matching problem for each problem above.
     * ---------------------------------------------------------------------- */
    twins: {
      's1-a': {
        type: 'mc',
        prompt: m`Ken made a ratio table and plotted each column as a point. Which statement describes what he did?`,
        options: [
          m`He used the top number in each column as $x$ and the bottom number as $y$.`,
          m`He added the two numbers in each column and plotted the sum.`,
          m`He plotted only the largest number in the table.`,
          m`He used the top row as one point and the bottom row as another point.`
        ],
        correct: 0,
        hints: [m`Each point needs an $x$ and a $y$.`, m`The two numbers in a column belong together.`],
        steps: [m`Each column becomes one ordered pair $(x, y)$.`, m`**Answer:** the first statement`]
      },
      's1-b': {
        type: 'mc',
        prompt: m`A car uses 2 gallons of gas every 50 miles. Which ordered pairs (gallons, miles) would you plot?`,
        table: { headers: ['Gallons', '2', '4', '6'], rows: [['Miles', '50', '100', '150']] },
        options: [m`$(50, 2), (100, 4), (150, 6)$`, m`$(2, 50), (4, 100), (6, 150)$`, m`$(2, 4), (6, 50), (100, 150)$`, m`$(2, 50), (4, 100), (6, 200)$`],
        correct: 1,
        hints: [m`Gallons come first.`, m`Use one column at a time.`],
        steps: [m`$(2, 50)$, $(4, 100)$, $(6, 150)$`, m`**Answer:** the second choice`]
      },
      's1-c': {
        type: 'mc',
        prompt: m`The graph shows the ratio of minutes to pages Rosa reads. What does the point $(6, 8)$ mean?`,
        image: img('minutes-pages', 'Graph of minutes (x) and pages read (y) with points at (3, 4), (6, 8) and (9, 12) on a dashed line through the origin.'),
        options: ['Rosa reads 8 pages in 6 minutes.', 'Rosa reads 6 pages in 8 minutes.', 'Rosa reads for 14 minutes.', 'Rosa reads 6 pages in 6 minutes.'],
        correct: 0,
        hints: [m`$x$ is minutes.`, m`$y$ is pages read.`],
        steps: [m`$x = 6$ minutes, $y = 8$ pages.`, m`**Answer:** 8 pages in 6 minutes`]
      },
      's1-d': {
        type: 'mc',
        prompt: m`Which point is on **every** graph of equivalent ratios?`,
        options: [m`$(1, 1)$`, m`$(0, 0)$`, m`$(1, 0)$`, m`$(10, 10)$`],
        correct: 1,
        hints: [m`What goes with 0 of the first quantity?`, m`$0 \times$ any number is 0.`],
        steps: [m`0 of one quantity goes with 0 of the other.`, m`**Answer:** $(0, 0)$`]
      },
      's2-a': {
        type: 'ratio',
        prompt: m`A team has 9 sixth graders and 8 seventh graders. Write the ratio of sixth graders to **all** players.`,
        answer: '9:17',
        hints: [m`All players: $9 + 8$.`, m`Sixth graders come first.`],
        steps: [m`$9 + 8 = 17$`, m`**Answer:** $9:17$`]
      },
      's2-b': {
        type: 'ratio',
        prompt: m`A box has 6 chocolate cookies and 11 sugar cookies. Write the ratio of **sugar** cookies to **chocolate** cookies.`,
        answer: '11:6',
        hints: [m`Sugar cookies first.`, m`Part to part.`],
        steps: [m`Sugar: 11. Chocolate: 6.`, m`**Answer:** $11:6$`]
      },
      's2-c': {
        type: 'parts',
        prompt: m`A fish tank has 8 goldfish and 4 guppies.`,
        parts: [
          { label: 'A', prompt: 'Write the ratio of guppies to goldfish.', type: 'ratio', answer: '4:8' },
          { label: 'B', prompt: 'Write the ratio of goldfish to all the fish.', type: 'ratio', answer: '8:12' }
        ],
        hints: [m`Part A: guppies first.`, m`Part B: all fish: $8 + 4 = 12$.`],
        steps: [m`A: $4:8$ (or $1:2$)`, m`B: $8:12$ (or $2:3$)`]
      },
      's2-d': {
        type: 'mc',
        prompt: m`A farm has 5 cows for every 2 horses. Which is **not** a way to write the ratio of cows to horses?`,
        options: [m`$5:2$`, m`$\frac{2}{5}$`, m`5 to 2`, m`$\frac{5}{2}$`],
        correct: 1,
        hints: [m`Cows must come first.`, m`Which one has horses first?`],
        steps: [m`$\frac{2}{5}$ compares horses to cows.`, m`**Answer:** $\frac{2}{5}$`]
      },
      's2-e': {
        type: 'ratio',
        prompt: m`Use the picture. Write the ratio of squares to circles.`,
        image: img('shapes-2', 'A row of 10 shapes: 6 white squares and 4 green circles.'),
        answer: '6:4',
        hints: [m`Count the squares and the circles.`, m`Squares first.`],
        steps: [m`6 squares, 4 circles.`, m`**Answer:** $6:4$ (or $3:2$)`]
      },
      's3-a': {
        type: 'multi',
        prompt: m`Select **all** the ratios that are equivalent to $6:8$.`,
        options: [m`$3:4$`, m`$8:10$`, m`$12:16$`, m`$\frac{8}{6}$`, m`18 to 24`],
        correct: [0, 2, 4],
        hints: [m`Multiply or divide both terms by the same number.`, m`$8:10$ adds 2. That doesn't work.`],
        steps: [m`$3:4$, $12:16$, and $18:24$ ✓`, m`$8:10$ and $\frac{8}{6}$ ✗`]
      },
      's3-b': {
        type: 'parts',
        prompt: m`Find the missing numbers so each ratio is equivalent to $5:9$.`,
        parts: [
          { label: 'A', prompt: m`$5:9 = 20 : \;?$`, type: 'number', answer: '36' },
          { label: 'B', prompt: m`$5:9 = \;? : 54$`, type: 'number', answer: '30' }
        ],
        hints: [m`$5 \times 4 = 20$`, m`$9 \times 6 = 54$`],
        steps: [m`A: $9 \times 4 = 36$`, m`B: $5 \times 6 = 30$`]
      },
      's3-c': {
        type: 'mc',
        prompt: m`Which gives a ratio equivalent to $10:4$?`,
        options: ['Subtract 2 from each term.', 'Add 10 to each term.', 'Multiply each term by 3.', 'Divide only the first term by 2.'],
        correct: 2,
        hints: [m`Do the same multiplication or division to both terms.`, m`Adding or subtracting changes the ratio.`],
        steps: [m`$10 \times 3 = 30$, $4 \times 3 = 12$: $30:12$ ✓`, m`**Answer:** Multiply each term by 3.`]
      },
      's3-d': {
        type: 'mc',
        prompt: m`Omar says $3:5$ and $6:8$ are equivalent because he added 3 to each term. Is he correct?`,
        options: [m`No. $3:5$ is equivalent to $6:10$, not $6:8$.`, 'Yes. Adding 3 to each term keeps the ratio.', m`No. $3:5$ is equivalent to $5:7$.`, 'Yes. Both ratios are less than 1.'],
        correct: 0,
        hints: [m`$3 \times 2 = 6$. Multiply 5 by 2.`, m`$5 \times 2 = 10$`],
        steps: [m`$3:5 = 6:10$`, m`**Answer:** No.`]
      },
      's3-e': {
        type: 'number',
        prompt: m`A store sells 3 pens for every 8 pencils. How many pencils does it sell if it sells 12 pens?`,
        answer: '32', unit: 'pencils',
        hints: [m`$3 \times 4 = 12$`, m`Multiply 8 by 4.`],
        steps: [m`$8 \times 4 = 32$`, m`**Answer:** 32 pencils`]
      },
      's4-a': {
        type: 'parts',
        prompt: m`A machine fills 12 boxes in 5 minutes. How long does it take to fill 48 boxes? Complete the ratio table.`,
        table: { headers: ['Boxes', '12', '24', '36', '48'], rows: [['Minutes', '5', 'A', 'B', 'C']] },
        parts: [
          { label: 'A', prompt: 'Minutes for 24 boxes', type: 'number', answer: '10', unit: 'min' },
          { label: 'B', prompt: 'Minutes for 36 boxes', type: 'number', answer: '15', unit: 'min' },
          { label: 'C', prompt: 'Minutes for 48 boxes', type: 'number', answer: '20', unit: 'min' }
        ],
        hints: [m`24 is $12 \times 2$.`, m`Multiply 5 by the same number.`],
        steps: [m`10, 15, and 20 minutes`, m`**Answer:** 20 minutes for 48 boxes`]
      },
      's4-b': {
        type: 'number',
        prompt: m`A recipe uses 2 cups of flour to make 9 muffins. How many cups of flour are needed for 45 muffins?`,
        answer: '10', unit: 'cups',
        hints: [m`$9 \times 5 = 45$`, m`Multiply 2 by 5.`],
        steps: [m`$2 \times 5 = 10$`, m`**Answer:** 10 cups`]
      },
      's4-c': {
        type: 'number',
        prompt: m`A cyclist rides 36 miles in 3 hours. At the same rate, how far does she ride in 5 hours?`,
        answer: '60', unit: 'miles',
        hints: [m`1 hour: $36 \div 3$.`, m`Multiply by 5.`],
        steps: [m`12 miles in 1 hour`, m`$12 \times 5 = 60$ miles`]
      },
      's4-d': {
        type: 'number',
        prompt: m`A camp has 2 counselors for every 15 campers. How many counselors does it need for 90 campers?`,
        answer: '12', unit: 'counselors',
        hints: [m`$15 \times 6 = 90$`, m`Multiply 2 by 6.`],
        steps: [m`$2 \times 6 = 12$`, m`**Answer:** 12 counselors`]
      },
      's4-e': {
        type: 'number',
        prompt: m`A team has 4 coaches for every 22 players. How many coaches are needed for 66 players?`,
        answer: '12', unit: 'coaches',
        hints: [m`$22 \times 3 = 66$`, m`Multiply 4 by 3.`],
        steps: [m`$4 \times 3 = 12$`, m`**Answer:** 12 coaches`]
      },
      's5-a': {
        type: 'multi',
        prompt: m`Kim's ratio of hits to at-bats is $2:5$. Select **all** the players with a **greater** ratio of hits to at-bats.`,
        options: ['Lu: 3 hits in 6 at-bats', 'Max: 1 hit in 4 at-bats', 'Nia: 4 hits in 9 at-bats', 'Ola: 3 hits in 10 at-bats', 'Pat: 5 hits in 8 at-bats'],
        correct: [0, 2, 4],
        hints: [m`$2:5 = 0.4$`, m`Divide hits by at-bats for each player.`],
        steps: [m`Lu 0.5 ✓, Max 0.25 ✗, Nia $\approx 0.44$ ✓`, m`Ola 0.3 ✗, Pat 0.625 ✓`]
      },
      's5-b': {
        type: 'mc',
        prompt: m`Paint A uses 3 cans of red for every 4 cans of white. Paint B uses 5 cans of red for every 8 cans of white. Which paint has the greater ratio of red to white?`,
        options: [m`Paint B, because 5 is greater than 3`, m`Paint A, because $\frac{3}{4} = 0.75$ and $\frac{5}{8} = 0.625$`, 'They are the same.', m`Paint B, because $\frac{5}{8} = 0.8$`],
        correct: 1,
        hints: [m`Compare $\frac{3}{4}$ and $\frac{5}{8}$.`, m`$\frac{3}{4} = \frac{6}{8}$`],
        steps: [m`$\frac{3}{4} = \frac{6}{8} > \frac{5}{8}$`, m`**Answer:** Paint A`]
      },
      's5-c': {
        type: 'parts',
        prompt: m`Club A has 2 drummers for every 3 singers. Club B has 3 drummers for every 4 singers. Each club has 12 singers.`,
        parts: [
          { label: 'A', prompt: 'How many drummers are in Club A?', type: 'number', answer: '8', unit: 'drummers' },
          { label: 'B', prompt: 'How many drummers are in Club B?', type: 'number', answer: '9', unit: 'drummers' },
          { label: 'C', prompt: 'Which club has the greater ratio of drummers to singers?', type: 'mc', options: ['Club A', 'Club B'], correct: 1 }
        ],
        hints: [m`Club A: $3 \times 4 = 12$ singers.`, m`Club B: $4 \times 3 = 12$ singers.`],
        steps: [m`A: $2 \times 4 = 8$. $\;$ B: $3 \times 3 = 9$.`, m`**Club B**`]
      },
      's5-d': {
        type: 'multi',
        prompt: m`Select **all** the ratios that are **greater** than $3:4$.`,
        options: [m`$4:5$`, m`$6:8$`, m`$2:3$`, m`$9:10$`, m`$5:8$`],
        correct: [0, 3],
        hints: [m`$3:4 = 0.75$`, m`$6:8$ is equal, not greater.`],
        steps: [m`$0.8$ ✓, $0.75$ ✗, $\approx 0.67$ ✗, $0.9$ ✓, $0.625$ ✗`, m`**Answer:** $4:5$ and $9:10$`]
      },
      's5-e': {
        type: 'mc',
        prompt: m`Leo types 90 words in 2 minutes. Ava types 140 words in 4 minutes. Who has the greater ratio of words to minutes?`,
        options: ['Ava, because she types more words.', m`Leo, because he types 45 words per minute and Ava types 35`, 'They are the same.', 'Ava, because she types for more minutes.'],
        correct: 1,
        hints: [m`Compare words in the same amount of time.`, m`In 4 minutes Leo types 180 words.`],
        steps: [m`Leo: $90 \div 2 = 45$. Ava: $140 \div 4 = 35$.`, m`**Answer:** Leo`]
      },
      's6-a': {
        type: 'parts',
        prompt: m`Every 4 weeks a puppy gains 3 pounds. Complete the table.`,
        table: { headers: ['Weeks', '4', 'A', 'B', '16'], rows: [['Pounds gained', '3', '6', '9', 'C']] },
        parts: [
          { label: 'A', prompt: 'Weeks for 6 pounds', type: 'number', answer: '8', unit: 'weeks' },
          { label: 'B', prompt: 'Weeks for 9 pounds', type: 'number', answer: '12', unit: 'weeks' },
          { label: 'C', prompt: 'Pounds gained in 16 weeks', type: 'number', answer: '12', unit: 'lb' }
        ],
        hints: [m`$6 = 3 \times 2$, so weeks $= 4 \times 2$.`, m`$16 = 4 \times 4$`],
        steps: [m`A: 8. B: 12. C: 12.`, m`Pairs: $(4, 3), (8, 6), (12, 9), (16, 12)$`]
      },
      's6-b': {
        type: 'mc',
        prompt: m`Which table matches the graph?`,
        image: img('table-match-2', 'Graph with points at (1, 3), (2, 6), (3, 9) and (4, 12) on a dashed line through the origin.'),
        options: [m`$x$: 3, 6, 9, 12 $\quad y$: 1, 2, 3, 4`, m`$x$: 1, 2, 3, 4 $\quad y$: 3, 4, 5, 6`, m`$x$: 1, 2, 3, 4 $\quad y$: 3, 6, 9, 12`, m`$x$: 1, 2, 3, 4 $\quad y$: 4, 8, 12, 16`],
        correct: 2,
        hints: [m`Read across, then up.`, m`At $x = 1$, how high is the point?`],
        steps: [m`Points: $(1, 3), (2, 6), (3, 9), (4, 12)$`, m`**Answer:** the third table`]
      },
      's6-c': {
        type: 'number',
        prompt: m`A painter mixes blue and white paint in the ratio shown on the graph. How many cans of white paint go with 6 cans of blue paint?`,
        image: img('paint', 'Graph of cans of blue paint (x) and cans of white paint (y) with points at (2, 5), (4, 10), (6, 15) and (8, 20).'),
        answer: '15', unit: 'cans',
        hints: [m`Find 6 on the $x$-axis.`, m`Read the $y$-value of that point.`],
        steps: [m`The point is $(6, 15)$.`, m`**Answer:** 15 cans`]
      },
      's6-d': {
        type: 'mc',
        prompt: m`A graph shows the ratio $3:4$ as points $(x, y)$. Which point is also on the graph?`,
        options: [m`$(4, 3)$`, m`$(5, 6)$`, m`$(9, 12)$`, m`$(6, 12)$`],
        correct: 2,
        hints: [m`Multiply both numbers in $3:4$ by the same number.`, m`$3 \times 3 = 9$`],
        steps: [m`$3:4 \times 3 = 9:12$`, m`**Answer:** $(9, 12)$`]
      },
      's6-e': {
        type: 'number',
        prompt: m`The points on the graph show equivalent ratios. If the pattern continues, what is $y$ when $x = 15$?`,
        image: img('continue-2', 'Graph with points at (3, 2), (6, 4) and (9, 6) on a dashed line through the origin.'),
        answer: '10', prefix: 'y =',
        hints: [m`The ratio is $3:2$.`, m`$15 = 3 \times 5$`],
        steps: [m`$y = 2 \times 5 = 10$`, m`**Answer:** $y = 10$`]
      }
    }
  });
})();
