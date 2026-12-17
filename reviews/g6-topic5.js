/*
 * Grade 6 · Topic 5 Test Review — Understand and Use Ratio and Rate (Lessons 5-1 to 5-9)
 *
 * The sections follow the 11 question types on the Topic 5 Assessment, in order.
 * The problems come from the Topic 5 lessons (not from the test itself), and none
 * repeat the Mid-Topic review or either Jeopardy game.
 * Graphs and measuring containers are pictures in assets/img/g6-topic5/ (made by a small script, so they are exact).
 *
 * Text rules:  $...$ is math,  \$ is a dollar sign,  **bold**,  a blank line starts a new paragraph.
 */
(function () {
  var m = String.raw;
  var img = function (name, alt) { return { src: 'assets/img/g6-topic5/' + name + '.svg', alt: alt }; };

  WDMS.registerReview({
    id: 'g6-topic5',
    grade: 6,
    assessment: 'test',
    learning: true,
    title: 'Topic 5 Test Review',
    subtitle: 'Ratios, Rates, and Unit Conversions',

    sections: [
      { id: 's1', title: 'Share a total in a ratio', lesson: '5-1 and 5-2', blurb: 'Find how many of each when you know the ratio and the total.' },
      { id: 's2', title: 'Part-to-whole ratios', lesson: '5-1', blurb: 'Compare one part to the whole group.' },
      { id: 's3', title: 'Use a ratio to find missing amounts', lesson: '5-2', blurb: 'Use one known amount and a ratio to fill in a table.' },
      { id: 's4', title: 'Parts, wholes, and comparing', lesson: '5-1 and 5-3', blurb: 'Turn a part-to-part ratio into part-to-whole, and compare two ratios.' },
      { id: 's5', title: 'Ratio tables and graphs', lesson: '5-4', blurb: 'Complete a ratio table and read its graph.' },
      { id: 's6', title: 'Convert units to solve problems', lesson: '5-8', blurb: 'Is there enough? Convert first, then compare.' },
      { id: 's7', title: 'Rates over time', lesson: '5-5 and 5-7', blurb: 'Find the time that counts, then multiply by the rate.' },
      { id: 's8', title: 'Read a measuring container', lesson: '5-8 and 5-9', blurb: 'Find what each mark is worth, then read the level.' },
      { id: 's9', title: 'Conversion factors', lesson: '5-8 and 5-9', blurb: 'Multiply by a rate equal to 1 so the units cancel.' },
      { id: 's10', title: 'Pi as a ratio', lesson: '5-2 and 5-4', blurb: 'Circumference to diameter is always pi.' },
      { id: 's11', title: 'Find the better buy', lesson: '5-6', blurb: 'Compare unit prices: the lower price per unit is the better buy.' }
    ],

    problems: [
      /* ------------------------------------------------------------------ *
       * 1 · Share a total in a ratio (Lessons 5-1 and 5-2)
       * ------------------------------------------------------------------ */
      {
        id: 's1-a', section: 's1', type: 'number',
        prompt: m`The ratio of boys to girls in a club is $2:3$. The club has 40 members. How many members are girls?`,
        answer: '24', unit: 'girls',
        hints: [
          m`Each group of $2 + 3 = 5$ members has 2 boys and 3 girls.`,
          m`How many groups of 5 are in 40?`
        ],
        steps: [
          m`One group: $2 + 3 = 5$ members`,
          m`$40 \div 5 = 8$ groups`,
          m`Girls: $3 \times 8 = 24$`,
          m`**Answer:** 24 girls`
        ]
      },
      {
        id: 's1-b', section: 's1', type: 'parts',
        prompt: m`A garden has tomato plants and pepper plants in the ratio $4:3$. It had 28 plants last year and has 42 plants this year. How many of each were there each year?`,
        parts: [
          { label: 'A', prompt: 'Tomato plants last year', type: 'number', answer: '16', unit: 'plants' },
          { label: 'B', prompt: 'Pepper plants last year', type: 'number', answer: '12', unit: 'plants' },
          { label: 'C', prompt: 'Tomato plants this year', type: 'number', answer: '24', unit: 'plants' },
          { label: 'D', prompt: 'Pepper plants this year', type: 'number', answer: '18', unit: 'plants' }
        ],
        hints: [
          m`One group has $4 + 3 = 7$ plants.`,
          m`Last year: $28 \div 7 = 4$ groups. This year: $42 \div 7 = 6$ groups.`
        ],
        steps: [
          m`One group: 4 tomato + 3 pepper = 7 plants`,
          m`Last year: $28 \div 7 = 4$ groups, so $4 \times 4 = 16$ tomato and $3 \times 4 = 12$ pepper`,
          m`This year: $42 \div 7 = 6$ groups, so $4 \times 6 = 24$ tomato and $3 \times 6 = 18$ pepper`,
          m`**Check:** $16 + 12 = 28$ ✓ $\;$ $24 + 18 = 42$ ✓`
        ]
      },
      {
        id: 's1-c', section: 's1', type: 'mc',
        prompt: m`A box of 45 muffins has blueberry and banana muffins in the ratio $4:5$. How many of each are in the box?`,
        options: [
          '20 blueberry and 25 banana',
          '25 blueberry and 20 banana',
          '4 blueberry and 5 banana',
          '36 blueberry and 45 banana'
        ],
        correct: 0,
        hints: [
          m`One group has $4 + 5 = 9$ muffins.`,
          m`$45 \div 9 = 5$ groups. Multiply each term by 5.`
        ],
        steps: [
          m`One group: $4 + 5 = 9$ muffins`,
          m`$45 \div 9 = 5$ groups`,
          m`Blueberry: $4 \times 5 = 20$. Banana: $5 \times 5 = 25$.`,
          m`**Answer:** 20 blueberry and 25 banana (check: $20 + 25 = 45$)`
        ]
      },

      /* ------------------------------------------------------------------ *
       * 2 · Part-to-whole ratios (Lesson 5-1)
       * ------------------------------------------------------------------ */
      {
        id: 's2-a', section: 's2', type: 'ratio',
        prompt: m`Mia read 14 fiction books and 6 nonfiction books. Write the ratio of fiction books to the **total** number of books.`,
        answer: '14:20',
        hints: [
          m`Total books: $14 + 6$.`,
          m`Fiction comes first, then the total.`
        ],
        steps: [
          m`Total: $14 + 6 = 20$ books`,
          m`Fiction to total: $14:20$ (which simplifies to $7:10$)`,
          m`**Answer:** $14:20$`
        ]
      },
      {
        id: 's2-b', section: 's2', type: 'mc',
        prompt: m`A team scored 18 points in the first half and 12 points in the second half. Which ratio compares the second-half points to the total points?`,
        options: [m`$12:18$`, m`$18:12$`, m`$12:30$`, m`$18:30$`],
        correct: 2,
        hints: [
          m`The total is $18 + 12$.`,
          m`Second-half points come first.`
        ],
        steps: [
          m`Total: $18 + 12 = 30$ points`,
          m`Second half to total: $12:30$`,
          m`$12:18$ compares the two halves (part to part), not part to whole.`,
          m`**Answer:** $12:30$`
        ]
      },
      {
        id: 's2-c', section: 's2', type: 'ratio',
        prompt: m`Last month, the ratio of sunny days to rainy days was $5:2$. Every day was either sunny or rainy. Write the ratio of rainy days to **all** the days.`,
        answer: '2:7',
        hints: [
          m`In each group of days there are 5 sunny and 2 rainy.`,
          m`How many days are in one group?`
        ],
        steps: [
          m`One group: $5 + 2 = 7$ days`,
          m`Rainy to all: $2:7$`,
          m`**Answer:** $2:7$`
        ]
      },

      /* ------------------------------------------------------------------ *
       * 3 · Use a ratio to find missing amounts (Lesson 5-2)
       * ------------------------------------------------------------------ */
      {
        id: 's3-a', section: 's3', type: 'parts',
        prompt: m`All 130 students chose one lunch. 48 chose pizza. The ratio of students who chose pizza to students who chose tacos is $4:3$. Complete the table.`,
        table: { headers: ['Lunch', 'Students'], rows: [['Pizza', '48'], ['Tacos', 'A'], ['Salad', 'B'], ['Total', '130']] },
        parts: [
          { label: 'A', prompt: 'How many chose tacos?', type: 'number', answer: '36', unit: 'students' },
          { label: 'B', prompt: 'How many chose salad?', type: 'number', answer: '46', unit: 'students' }
        ],
        hints: [
          m`$4:3 = 48:\;?$ $\;$ What do you multiply 4 by to get 48?`,
          m`Salad is everyone who did not choose pizza or tacos.`
        ],
        steps: [
          m`$4 \times 12 = 48$, so tacos $= 3 \times 12 = 36$`,
          m`Salad: $130 - 48 - 36 = 46$`,
          m`**Answer:** 36 tacos and 46 salads`
        ]
      },
      {
        id: 's3-b', section: 's3', type: 'number',
        prompt: m`The ratio of red cars to silver cars in a parking lot is $3:7$. There are 21 red cars. How many silver cars are there?`,
        answer: '49', unit: 'silver cars',
        hints: [
          m`$3:7 = 21:\;?$`,
          m`$3 \times 7 = 21$, so multiply the 7 by 7 too.`
        ],
        steps: [
          m`$3 \times 7 = 21$`,
          m`Silver: $7 \times 7 = 49$`,
          m`**Answer:** 49 silver cars`
        ]
      },
      {
        id: 's3-c', section: 's3', type: 'parts',
        prompt: m`A pet show has 90 pets: dogs, cats, and birds. The ratio of dogs to cats is $5:3$. There are 40 dogs.`,
        table: { headers: ['Pet', 'Number'], rows: [['Dogs', '40'], ['Cats', 'A'], ['Birds', 'B'], ['Total', '90']] },
        parts: [
          { label: 'A', prompt: 'How many cats are there?', type: 'number', answer: '24', unit: 'cats' },
          { label: 'B', prompt: 'How many birds are there?', type: 'number', answer: '26', unit: 'birds' }
        ],
        hints: [
          m`$5:3 = 40:\;?$`,
          m`Birds are the pets left over: $90 - \text{dogs} - \text{cats}$.`
        ],
        steps: [
          m`$5 \times 8 = 40$, so cats $= 3 \times 8 = 24$`,
          m`Birds: $90 - 40 - 24 = 26$`,
          m`**Answer:** 24 cats and 26 birds`
        ]
      },

      /* ------------------------------------------------------------------ *
       * 4 · Parts, wholes, and comparing (Lessons 5-1 and 5-3)
       * ------------------------------------------------------------------ */
      {
        id: 's4-a', section: 's4', type: 'parts',
        prompt: m`A pond has only frogs and turtles. The ratio of frogs to turtles is $5:3$.`,
        parts: [
          { label: 'A', prompt: 'What is the ratio of turtles to all the animals?', type: 'ratio', answer: '3:8' },
          { label: 'B', prompt: m`A second pond has frogs and turtles in the ratio $4:3$. Both ponds have 20 frogs. Which pond has more turtles?`, type: 'mc', options: ['The first pond', 'The second pond', 'They have the same number'], correct: 1 }
        ],
        hints: [
          m`Part A: one group has $5 + 3 = 8$ animals.`,
          m`Part B: first pond $5:3 = 20:\;?$ $\;$ Second pond $4:3 = 20:\;?$`
        ],
        steps: [
          m`**A:** One group: $5 + 3 = 8$ animals, so turtles to all $= 3:8$`,
          m`**B:** First pond: $5 \times 4 = 20$, so $3 \times 4 = 12$ turtles`,
          m`Second pond: $4 \times 5 = 20$, so $3 \times 5 = 15$ turtles`,
          m`**Answer:** The second pond has more turtles (15 vs. 12).`
        ]
      },
      {
        id: 's4-b', section: 's4', type: 'ratio',
        prompt: m`A band has only drummers and guitar players, in the ratio $2:7$. What is the ratio of drummers to **all** the band members?`,
        answer: '2:9',
        hints: [
          m`One group has 2 drummers and 7 guitar players.`,
          m`How many members are in one group?`
        ],
        steps: [
          m`One group: $2 + 7 = 9$ members`,
          m`Drummers to all: $2:9$`,
          m`**Answer:** $2:9$`
        ]
      },
      {
        id: 's4-c', section: 's4', type: 'mc',
        prompt: m`Library A has fiction and nonfiction books in the ratio $3:2$. Library B has them in the ratio $5:4$. Each library has 60 nonfiction books. Which library has more fiction books?`,
        options: [
          'Library A: 90 fiction books vs. 75',
          'Library B: 75 fiction books vs. 90',
          'They have the same number of fiction books',
          'Library B, because 5 is greater than 3'
        ],
        correct: 0,
        hints: [
          m`Library A: $3:2 = \;?:60$`,
          m`Library B: $5:4 = \;?:60$`
        ],
        steps: [
          m`A: $2 \times 30 = 60$, so fiction $= 3 \times 30 = 90$`,
          m`B: $4 \times 15 = 60$, so fiction $= 5 \times 15 = 75$`,
          m`**Answer:** Library A has more (90 vs. 75).`
        ]
      },

      /* ------------------------------------------------------------------ *
       * 5 · Ratio tables and graphs (Lesson 5-4)
       * ------------------------------------------------------------------ */
      {
        id: 's5-a', section: 's5', type: 'parts',
        prompt: m`A bakery uses 2 cups of sugar for every 5 cups of flour. Complete the ratio table.`,
        table: { headers: ['Sugar (cups)', '2', '4', 'A', '8'], rows: [['Flour (cups)', '5', 'B', '15', 'C']] },
        parts: [
          { label: 'A', prompt: 'Cups of sugar for 15 cups of flour', type: 'number', answer: '6', unit: 'cups' },
          { label: 'B', prompt: 'Cups of flour for 4 cups of sugar', type: 'number', answer: '10', unit: 'cups' },
          { label: 'C', prompt: 'Cups of flour for 8 cups of sugar', type: 'number', answer: '20', unit: 'cups' }
        ],
        hints: [
          m`Every column is $2:5$ multiplied by the same number.`,
          m`$15 = 5 \times 3$, so the sugar is $2 \times 3$.`
        ],
        steps: [
          m`$4 = 2 \times 2$, so flour $= 5 \times 2 = 10$`,
          m`$15 = 5 \times 3$, so sugar $= 2 \times 3 = 6$`,
          m`$8 = 2 \times 4$, so flour $= 5 \times 4 = 20$`,
          m`**Answer:** A = 6, B = 10, C = 20`
        ]
      },
      {
        id: 's5-b', section: 's5', type: 'mc',
        prompt: m`The ratio of cups of sugar ($x$) to cups of flour ($y$) is $2:5$. Which ordered pair is on the graph of this ratio?`,
        options: [m`$(4, 10)$`, m`$(5, 2)$`, m`$(4, 7)$`, m`$(10, 4)$`],
        correct: 0,
        hints: [
          m`The point must be an equivalent ratio, with sugar first.`,
          m`Is $4:10$ equivalent to $2:5$?`
        ],
        steps: [
          m`$(4, 10)$: $\;2 \times 2 = 4$ and $5 \times 2 = 10$ ✓`,
          m`$(5, 2)$ and $(10, 4)$ have the numbers in the wrong order. $(4, 7)$ adds instead of multiplying.`,
          m`**Answer:** $(4, 10)$`
        ]
      },
      {
        id: 's5-c', section: 's5', type: 'number',
        prompt: m`The graph shows the cost of movie tickets. How much do 5 tickets cost?`,
        image: img('tickets', 'Graph of tickets (x) and cost in dollars (y) with points at (2, 14), (4, 28) and (6, 42) on a dashed line through the origin.'),
        answer: '35', prefix: '$',
        hints: [
          m`The point $(2, 14)$ means 2 tickets cost \$14. What does 1 ticket cost?`,
          m`Multiply the cost of 1 ticket by 5.`
        ],
        steps: [
          m`From $(2, 14)$: $14 \div 2 = 7$, so each ticket costs \$7.`,
          m`$5 \times 7 = 35$`,
          m`**Answer:** \$35`
        ]
      },

      /* ------------------------------------------------------------------ *
       * 6 · Convert units to solve problems (Lesson 5-8)
       * ------------------------------------------------------------------ */
      {
        id: 's6-a', section: 's6', type: 'mc',
        prompt: m`Rosa has 5 pounds of trail mix. She wants to fill 18 bags with 4 ounces each. Does she have enough? ($1$ lb $= 16$ oz)`,
        options: [
          'Yes, she will have 8 ounces extra.',
          'No, she needs 8 more ounces.',
          'Yes, she will have 2 ounces extra.',
          'No, she needs 2 more pounds.'
        ],
        correct: 0,
        hints: [
          m`Change the pounds to ounces: $5 \times 16$.`,
          m`How many ounces do 18 bags need? $18 \times 4$`
        ],
        steps: [
          m`She has $5 \times 16 = 80$ ounces.`,
          m`She needs $18 \times 4 = 72$ ounces.`,
          m`$80 - 72 = 8$`,
          m`**Answer:** Yes, she will have 8 ounces extra.`
        ]
      },
      {
        id: 's6-b', section: 's6', type: 'parts',
        prompt: m`Ken is making 3 gallons of lemonade. Each quart needs $\frac{3}{4}$ cup of sugar. He has 8 cups of sugar. ($1$ gal $= 4$ qt)`,
        parts: [
          { label: 'A', prompt: 'How many quarts are in 3 gallons?', type: 'number', answer: '12', unit: 'qt' },
          { label: 'B', prompt: 'How many cups of sugar does he need?', type: 'number', answer: '9', unit: 'cups' },
          { label: 'C', prompt: 'How many more cups of sugar does he need?', type: 'number', answer: '1', unit: 'cup' }
        ],
        hints: [
          m`$3 \times 4$ quarts`,
          m`Each of the 12 quarts needs $\frac{3}{4}$ cup: $12 \times \frac{3}{4}$.`
        ],
        steps: [
          m`**A:** $3 \times 4 = 12$ quarts`,
          m`**B:** $12 \times \frac{3}{4} = 9$ cups`,
          m`**C:** He has 8, so he needs $9 - 8 = 1$ more cup.`
        ]
      },
      {
        id: 's6-c', section: 's6', type: 'number',
        prompt: m`A ribbon is 4 yards long. Tia cuts 10 pieces that are each 14 inches long. How many inches of ribbon are left? ($1$ yd $= 36$ in.)`,
        answer: '4', unit: 'in.',
        hints: [
          m`Change 4 yards to inches: $4 \times 36$.`,
          m`The 10 pieces use $10 \times 14$ inches.`
        ],
        steps: [
          m`$4 \times 36 = 144$ inches`,
          m`$10 \times 14 = 140$ inches used`,
          m`$144 - 140 = 4$`,
          m`**Answer:** 4 inches`
        ]
      },

      /* ------------------------------------------------------------------ *
       * 7 · Rates over time (Lessons 5-5 and 5-7)
       * ------------------------------------------------------------------ */
      {
        id: 's7-a', section: 's7', type: 'number',
        prompt: m`A machine fills 45 bottles each minute. It runs from 9:00 AM to 9:40 AM, but it stops for 5 minutes to be cleaned. How many bottles does it fill?`,
        answer: '1575', unit: 'bottles',
        hints: [
          m`9:00 to 9:40 is 40 minutes. Take away the 5 minutes it was stopped.`,
          m`Multiply the minutes it ran by 45.`
        ],
        steps: [
          m`Time running: $40 - 5 = 35$ minutes`,
          m`$35 \times 45 = 1{,}575$`,
          m`**Answer:** 1,575 bottles`
        ]
      },
      {
        id: 's7-b', section: 's7', type: 'number',
        prompt: m`Maya earns \$12 per hour. She works from 8:30 AM to 3:00 PM and takes a 30-minute unpaid lunch. How much does she earn?`,
        answer: '72', prefix: '$',
        hints: [
          m`8:30 AM to 3:00 PM is $6\frac{1}{2}$ hours.`,
          m`Take away the half hour for lunch, then multiply by \$12.`
        ],
        steps: [
          m`8:30 AM to 3:00 PM: $6\frac{1}{2}$ hours`,
          m`Paid time: $6\frac{1}{2} - \frac{1}{2} = 6$ hours`,
          m`$6 \times \$12 = \$72$`,
          m`**Answer:** \$72`
        ]
      },
      {
        id: 's7-c', section: 's7', type: 'mc',
        prompt: m`A printer prints 18 pages per minute. How many pages does it print from 1:15 PM to 1:50 PM?`,
        options: ['630 pages', '900 pages', '540 pages', '35 pages'],
        correct: 0,
        hints: [
          m`How many minutes are from 1:15 to 1:50?`,
          m`Multiply the minutes by 18.`
        ],
        steps: [
          m`1:15 to 1:50 is 35 minutes.`,
          m`$35 \times 18 = 630$`,
          m`**Answer:** 630 pages`
        ]
      },

      /* ------------------------------------------------------------------ *
       * 8 · Read a measuring container (Lessons 5-8 and 5-9)
       * ------------------------------------------------------------------ */
      {
        id: 's8-a', section: 's8', type: 'number',
        prompt: m`How many milliliters of liquid are in the container?`,
        image: img('beaker-340', 'A measuring container marked in milliliters from 0 to 500. Numbers are at every 100 mL, with 4 small marks between them. The liquid is at the second small mark above 300.'),
        answer: '340', unit: 'mL',
        hints: [
          m`There are 5 spaces between 300 and 400. Each space is $100 \div 5$ mL.`,
          m`Each small mark is 20 mL. Count up from 300.`
        ],
        steps: [
          m`Between two numbers: 100 mL split into 5 spaces, so each mark is 20 mL.`,
          m`The liquid is 2 marks above 300: $300 + 2 \times 20 = 340$`,
          m`**Answer:** 340 mL`
        ]
      },
      {
        id: 's8-b', section: 's8', type: 'number',
        prompt: m`How many cups of water are in the measuring cup?`,
        image: img('cup-2-75', 'A measuring cup marked in cups from 0 to 4, with marks every quarter cup and a longer mark at each half cup. The water is at the third mark above 2.'),
        answer: '2 3/4', unit: 'cups',
        hints: [
          m`Each whole cup is split into 4 spaces, so each mark is $\frac{1}{4}$ cup.`,
          m`The water is 3 marks above 2.`
        ],
        steps: [
          m`Each mark is $\frac{1}{4}$ cup.`,
          m`3 marks above 2: $2 + \frac{3}{4} = 2\frac{3}{4}$`,
          m`**Answer:** $2\frac{3}{4}$ cups (or 2.75 cups)`
        ]
      },
      {
        id: 's8-c', section: 's8', type: 'parts',
        prompt: m`Use the container. ($1$ L $= 1{,}000$ mL)`,
        image: img('beaker-1600', 'A measuring container marked in milliliters from 0 to 2,000. Numbers are at every 500 mL, with 4 small marks between them. The liquid is at the first small mark above 1,500.'),
        parts: [
          { label: 'A', prompt: 'How many milliliters are in the container?', type: 'number', answer: '1600', unit: 'mL' },
          { label: 'B', prompt: 'How many liters is that?', type: 'number', answer: '1.6', unit: 'L' }
        ],
        hints: [
          m`500 mL is split into 5 spaces, so each mark is 100 mL.`,
          m`To change mL to L, divide by 1,000.`
        ],
        steps: [
          m`Each mark: $500 \div 5 = 100$ mL`,
          m`**A:** 1 mark above 1,500: $1{,}500 + 100 = 1{,}600$ mL`,
          m`**B:** $1{,}600 \div 1{,}000 = 1.6$ L`
        ]
      },

      /* ------------------------------------------------------------------ *
       * 9 · Conversion factors (Lessons 5-8 and 5-9)
       * ------------------------------------------------------------------ */
      {
        id: 's9-a', section: 's9', type: 'multi',
        prompt: m`Select **all** the expressions that correctly convert 5 feet to inches.`,
        options: [
          m`$5\text{ ft} \times \dfrac{12\text{ in.}}{1\text{ ft}}$`,
          m`$5\text{ ft} \times \dfrac{1\text{ ft}}{12\text{ in.}}$`,
          m`$5\text{ ft} \times \dfrac{1\text{ yd}}{3\text{ ft}} \times \dfrac{36\text{ in.}}{1\text{ yd}}$`,
          m`$5\text{ ft} \times 12\text{ ft}$`,
          m`$5\text{ ft} \times \dfrac{3\text{ ft}}{1\text{ yd}}$`
        ],
        correct: [0, 2],
        hints: [
          m`The unit you are changing from (ft) must be on the **bottom** so it cancels.`,
          m`The unit you want (in.) must end up on top.`
        ],
        steps: [
          m`$5\text{ ft} \times \frac{12\text{ in.}}{1\text{ ft}} = 60$ in. ✓ (feet cancel)`,
          m`$5\text{ ft} \times \frac{1\text{ yd}}{3\text{ ft}} \times \frac{36\text{ in.}}{1\text{ yd}} = 60$ in. ✓ (feet, then yards cancel)`,
          m`The others leave feet on top or end in the wrong unit.`,
          m`**Answer:** the first and third expressions`
        ]
      },
      {
        id: 's9-b', section: 's9', type: 'multi',
        prompt: m`Select **all** the expressions that correctly convert 2,500 milliliters to liters.`,
        options: [
          m`$2{,}500\text{ mL} \times \dfrac{1\text{ L}}{1{,}000\text{ mL}}$`,
          m`$2{,}500\text{ mL} \times \dfrac{1{,}000\text{ mL}}{1\text{ L}}$`,
          m`$2{,}500 \div 1{,}000$`,
          m`$2{,}500 \times 100$`,
          m`$2{,}500\text{ mL} \times \dfrac{1\text{ L}}{100\text{ mL}}$`
        ],
        correct: [0, 2],
        hints: [
          m`$1\text{ L} = 1{,}000\text{ mL}$`,
          m`Liters are bigger than milliliters, so the answer should be a **smaller** number.`
        ],
        steps: [
          m`$1\text{ L} = 1{,}000\text{ mL}$, so put mL on the bottom: $\frac{1\text{ L}}{1{,}000\text{ mL}}$ ✓`,
          m`Multiplying by $\frac{1}{1{,}000}$ is the same as $2{,}500 \div 1{,}000 = 2.5$ ✓`,
          m`**Answer:** the first and third expressions (2.5 L)`
        ]
      },
      {
        id: 's9-c', section: 's9', type: 'number',
        prompt: m`Use the conversion factor to convert 54 inches to yards. $\quad 54\text{ in.} \times \dfrac{1\text{ yd}}{36\text{ in.}}$`,
        answer: '1.5', unit: 'yd',
        hints: [
          m`The inches cancel, so you are left with $\frac{54}{36}$ yards.`,
          m`Simplify $\frac{54}{36}$.`
        ],
        steps: [
          m`$54\text{ in.} \times \frac{1\text{ yd}}{36\text{ in.}} = \frac{54}{36}$ yd`,
          m`$\frac{54}{36} = \frac{3}{2} = 1\frac{1}{2}$`,
          m`**Answer:** $1\frac{1}{2}$ yards (1.5 yd)`
        ]
      },

      /* ------------------------------------------------------------------ *
       * 10 · Pi as a ratio (Lessons 5-2 and 5-4)
       * ------------------------------------------------------------------ */
      {
        id: 's10-a', section: 's10', type: 'mc',
        prompt: m`Which ratio is equal to $\pi$ for **every** circle?`,
        options: [
          'circumference : diameter',
          'diameter : circumference',
          'circumference : radius',
          'radius : diameter'
        ],
        correct: 0,
        hints: [
          m`$\pi$ is about 3.14, so the first quantity is a little more than 3 times the second.`,
          m`The distance around a circle is a little more than 3 times the distance across it.`
        ],
        steps: [
          m`$\pi = \frac{C}{d}$: circumference divided by diameter.`,
          m`Circumference to radius is $2\pi$, because the radius is half the diameter.`,
          m`**Answer:** circumference : diameter`
        ]
      },
      {
        id: 's10-b', section: 's10', type: 'number',
        prompt: m`A circle has a diameter of 10 inches. Use $3.14$ for $\pi$. About how long is its circumference?`,
        answer: '31.4', unit: 'in.',
        hints: [
          m`$C:d = \pi$, so $C = \pi \times d$.`,
          m`$3.14 \times 10$`
        ],
        steps: [
          m`$C = \pi \times d$`,
          m`$3.14 \times 10 = 31.4$`,
          m`**Answer:** about 31.4 inches`
        ]
      },
      {
        id: 's10-c', section: 's10', type: 'mc',
        prompt: m`A wheel has a circumference of about 62.8 centimeters. Use $3.14$ for $\pi$. What is its diameter?`,
        options: ['20 cm', '10 cm', '197.2 cm', '31.4 cm'],
        correct: 0,
        hints: [
          m`$C = \pi \times d$, so $d = C \div \pi$.`,
          m`$62.8 \div 3.14$`
        ],
        steps: [
          m`$d = C \div \pi$`,
          m`$62.8 \div 3.14 = 20$`,
          m`**Answer:** 20 cm`
        ]
      },

      /* ------------------------------------------------------------------ *
       * 11 · Find the better buy (Lesson 5-6)
       * ------------------------------------------------------------------ */
      {
        id: 's11-a', section: 's11', type: 'parts',
        prompt: m`Store A sells 6 granola bars for \$4.50. Store B sells 10 granola bars for \$7.20.`,
        parts: [
          { label: 'A', prompt: 'What is the price per bar at Store A?', type: 'number', answer: '0.75', prefix: '$' },
          { label: 'B', prompt: 'What is the price per bar at Store B?', type: 'number', answer: '0.72', prefix: '$' },
          { label: 'C', prompt: 'Which is the better buy?', type: 'mc', options: ['Store A', 'Store B'], correct: 1 }
        ],
        hints: [
          m`Unit price = total price $\div$ number of bars.`,
          m`The lower price per bar is the better buy.`
        ],
        steps: [
          m`**A:** $\$4.50 \div 6 = \$0.75$ per bar`,
          m`**B:** $\$7.20 \div 10 = \$0.72$ per bar`,
          m`**C:** \$0.72 < \$0.75, so **Store B** is the better buy.`
        ]
      },
      {
        id: 's11-b', section: 's11', type: 'mc',
        prompt: m`Which is the better buy: 3 pounds of grapes for \$5.97 or 5 pounds of grapes for \$9.45?`,
        options: [
          m`5 pounds for \$9.45, because it costs \$1.89 per pound`,
          m`3 pounds for \$5.97, because it costs less money`,
          m`3 pounds for \$5.97, because it costs \$1.99 per pound`,
          m`They are the same price per pound`
        ],
        correct: 0,
        hints: [
          m`Find the price for 1 pound of each.`,
          m`$\$5.97 \div 3$ and $\$9.45 \div 5$`
        ],
        steps: [
          m`$\$5.97 \div 3 = \$1.99$ per pound`,
          m`$\$9.45 \div 5 = \$1.89$ per pound`,
          m`**Answer:** 5 pounds for \$9.45 is the better buy (lower price per pound).`
        ]
      },
      {
        id: 's11-c', section: 's11', type: 'number',
        prompt: m`A 24-ounce jar of peanut butter costs \$4.32. What is the price per ounce?`,
        answer: '0.18', prefix: '$',
        hints: [
          m`Price per ounce = price $\div$ ounces.`,
          m`$\$4.32 \div 24$`
        ],
        steps: [
          m`$\$4.32 \div 24 = \$0.18$`,
          m`**Answer:** \$0.18 per ounce`
        ]
      }
    ],

    /* ---------------------------------------------------------------------- *
     * "Try one like it": a matching problem for each problem above.
     * ---------------------------------------------------------------------- */
    twins: {
      's1-a': {
        type: 'number',
        prompt: m`The ratio of cats to dogs at a shelter is $3:5$. The shelter has 48 animals. How many are dogs?`,
        answer: '30', unit: 'dogs',
        hints: [m`One group: $3 + 5 = 8$ animals.`, m`$48 \div 8 = 6$ groups.`],
        steps: [m`$48 \div 8 = 6$ groups`, m`Dogs: $5 \times 6 = 30$`, m`**Answer:** 30 dogs`]
      },
      's1-b': {
        type: 'parts',
        prompt: m`A jar has red and blue beads in the ratio $5:2$. It had 21 beads last week and has 35 beads this week.`,
        parts: [
          { label: 'A', prompt: 'Red beads last week', type: 'number', answer: '15', unit: 'beads' },
          { label: 'B', prompt: 'Blue beads last week', type: 'number', answer: '6', unit: 'beads' },
          { label: 'C', prompt: 'Red beads this week', type: 'number', answer: '25', unit: 'beads' },
          { label: 'D', prompt: 'Blue beads this week', type: 'number', answer: '10', unit: 'beads' }
        ],
        hints: [m`One group: $5 + 2 = 7$ beads.`, m`Last week: $21 \div 7 = 3$ groups. This week: $35 \div 7 = 5$ groups.`],
        steps: [m`Last week: 3 groups, so 15 red and 6 blue`, m`This week: 5 groups, so 25 red and 10 blue`]
      },
      's1-c': {
        type: 'mc',
        prompt: m`Of 54 students, the ratio of students who walk to school to students who bike is $7:2$. How many of each are there?`,
        options: ['42 walk and 12 bike', '12 walk and 42 bike', '7 walk and 2 bike', '47 walk and 7 bike'],
        correct: 0,
        hints: [m`One group: $7 + 2 = 9$ students.`, m`$54 \div 9 = 6$ groups.`],
        steps: [m`$54 \div 9 = 6$ groups`, m`Walk: $7 \times 6 = 42$. Bike: $2 \times 6 = 12$.`, m`**Answer:** 42 walk and 12 bike`]
      },
      's2-a': {
        type: 'ratio',
        prompt: m`A basket has 9 red apples and 15 green apples. Write the ratio of green apples to the **total** number of apples.`,
        answer: '15:24',
        hints: [m`Total: $9 + 15$.`, m`Green comes first.`],
        steps: [m`Total: $9 + 15 = 24$`, m`**Answer:** $15:24$ (or $5:8$)`]
      },
      's2-b': {
        type: 'mc',
        prompt: m`A baker made 16 loaves of white bread and 10 loaves of wheat bread. Which ratio compares the wheat loaves to the total?`,
        options: [m`$10:16$`, m`$16:10$`, m`$16:26$`, m`$10:26$`],
        correct: 3,
        hints: [m`Total: $16 + 10$.`, m`Wheat comes first.`],
        steps: [m`Total: $16 + 10 = 26$`, m`**Answer:** $10:26$`]
      },
      's2-c': {
        type: 'ratio',
        prompt: m`A pet store has only cats and dogs, in the ratio $4:5$. Write the ratio of dogs to **all** the pets.`,
        answer: '5:9',
        hints: [m`One group: $4 + 5$ pets.`, m`Dogs come first.`],
        steps: [m`One group: $4 + 5 = 9$ pets`, m`**Answer:** $5:9$`]
      },
      's3-a': {
        type: 'parts',
        prompt: m`In a class election, 150 votes were cast for Ana, Ben, and Cy. Ana got 60 votes. The ratio of Ana's votes to Ben's votes is $3:2$.`,
        table: { headers: ['Candidate', 'Votes'], rows: [['Ana', '60'], ['Ben', 'A'], ['Cy', 'B'], ['Total', '150']] },
        parts: [
          { label: 'A', prompt: 'How many votes did Ben get?', type: 'number', answer: '40', unit: 'votes' },
          { label: 'B', prompt: 'How many votes did Cy get?', type: 'number', answer: '50', unit: 'votes' }
        ],
        hints: [m`$3:2 = 60:\;?$`, m`Cy got the rest of the 150 votes.`],
        steps: [m`$3 \times 20 = 60$, so Ben $= 2 \times 20 = 40$`, m`Cy: $150 - 60 - 40 = 50$`]
      },
      's3-b': {
        type: 'number',
        prompt: m`The ratio of blue shirts to white shirts in a store is $5:8$. There are 35 blue shirts. How many white shirts are there?`,
        answer: '56', unit: 'white shirts',
        hints: [m`$5:8 = 35:\;?$`, m`$5 \times 7 = 35$`],
        steps: [m`$5 \times 7 = 35$`, m`White: $8 \times 7 = 56$`, m`**Answer:** 56 white shirts`]
      },
      's3-c': {
        type: 'parts',
        prompt: m`A park has 75 trees: oaks, maples, and pines. The ratio of oaks to maples is $2:3$. There are 18 oaks.`,
        table: { headers: ['Tree', 'Number'], rows: [['Oak', '18'], ['Maple', 'A'], ['Pine', 'B'], ['Total', '75']] },
        parts: [
          { label: 'A', prompt: 'How many maples are there?', type: 'number', answer: '27', unit: 'maples' },
          { label: 'B', prompt: 'How many pines are there?', type: 'number', answer: '30', unit: 'pines' }
        ],
        hints: [m`$2:3 = 18:\;?$`, m`Pines are the rest: $75 - \text{oaks} - \text{maples}$.`],
        steps: [m`$2 \times 9 = 18$, so maples $= 3 \times 9 = 27$`, m`Pines: $75 - 18 - 27 = 30$`]
      },
      's4-a': {
        type: 'parts',
        prompt: m`A shop sells only bikes and scooters, in the ratio $7:2$.`,
        parts: [
          { label: 'A', prompt: 'What is the ratio of scooters to all the items?', type: 'ratio', answer: '2:9' },
          { label: 'B', prompt: m`A second shop has bikes and scooters in the ratio $5:2$. Both shops have 10 scooters. Which shop has more bikes?`, type: 'mc', options: ['The first shop', 'The second shop', 'They have the same number'], correct: 0 }
        ],
        hints: [m`A: one group has $7 + 2 = 9$ items.`, m`B: $7:2 = \;?:10$ and $5:2 = \;?:10$`],
        steps: [m`**A:** $2:9$`, m`**B:** First shop: $2 \times 5 = 10$, so $7 \times 5 = 35$ bikes. Second shop: $5 \times 5 = 25$ bikes.`, m`**Answer:** the first shop (35 vs. 25)`]
      },
      's4-b': {
        type: 'ratio',
        prompt: m`A fruit stand has only apples and pears, in the ratio $4:5$. What is the ratio of pears to **all** the fruit?`,
        answer: '5:9',
        hints: [m`One group: $4 + 5$ pieces of fruit.`, m`Pears come first.`],
        steps: [m`One group: $4 + 5 = 9$`, m`**Answer:** $5:9$`]
      },
      's4-c': {
        type: 'mc',
        prompt: m`Camp A has boys and girls in the ratio $4:3$. Camp B has them in the ratio $7:5$. Each camp has 15 girls. Which camp has more boys?`,
        options: ['Camp B: 21 boys vs. 20', 'Camp A: 20 boys vs. 21', 'They have the same number of boys', 'Camp A, because 3 is less than 5'],
        correct: 0,
        hints: [m`Camp A: $4:3 = \;?:15$`, m`Camp B: $7:5 = \;?:15$`],
        steps: [m`A: $3 \times 5 = 15$, so $4 \times 5 = 20$ boys`, m`B: $5 \times 3 = 15$, so $7 \times 3 = 21$ boys`, m`**Answer:** Camp B (21 vs. 20)`]
      },
      's5-a': {
        type: 'parts',
        prompt: m`A drink uses 3 cups of juice for every 4 cups of water. Complete the ratio table.`,
        table: { headers: ['Juice (cups)', '3', '6', 'A', '12'], rows: [['Water (cups)', '4', 'B', '12', 'C']] },
        parts: [
          { label: 'A', prompt: 'Cups of juice for 12 cups of water', type: 'number', answer: '9', unit: 'cups' },
          { label: 'B', prompt: 'Cups of water for 6 cups of juice', type: 'number', answer: '8', unit: 'cups' },
          { label: 'C', prompt: 'Cups of water for 12 cups of juice', type: 'number', answer: '16', unit: 'cups' }
        ],
        hints: [m`Each column is $3:4$ times the same number.`, m`$12 = 4 \times 3$, so juice $= 3 \times 3$.`],
        steps: [m`B: $6 = 3 \times 2$, so $4 \times 2 = 8$`, m`A: $12 = 4 \times 3$, so $3 \times 3 = 9$`, m`C: $12 = 3 \times 4$, so $4 \times 4 = 16$`]
      },
      's5-b': {
        type: 'mc',
        prompt: m`The ratio of hours ($x$) to miles ($y$) is $3:4$. Which ordered pair is on the graph of this ratio?`,
        options: [m`$(4, 3)$`, m`$(9, 12)$`, m`$(9, 10)$`, m`$(12, 9)$`],
        correct: 1,
        hints: [m`Hours come first.`, m`Multiply both 3 and 4 by the same number.`],
        steps: [m`$3 \times 3 = 9$ and $4 \times 3 = 12$`, m`**Answer:** $(9, 12)$`]
      },
      's5-c': {
        type: 'number',
        prompt: m`The graph shows bags of apples and the number of apples. How many apples are in 4 bags?`,
        image: img('bags-apples', 'Graph of bags (x) and apples (y) with points at (1, 6), (3, 18) and (5, 30) on a dashed line through the origin.'),
        answer: '24', unit: 'apples',
        hints: [m`The point $(1, 6)$ means 1 bag has 6 apples.`, m`Multiply by 4.`],
        steps: [m`1 bag has 6 apples.`, m`$4 \times 6 = 24$`, m`**Answer:** 24 apples`]
      },
      's6-a': {
        type: 'mc',
        prompt: m`Dev has 3 pounds of rice. He wants to make 10 servings that use 5 ounces each. Does he have enough? ($1$ lb $= 16$ oz)`,
        options: ['No, he needs 2 more ounces.', 'Yes, he will have 2 ounces extra.', 'Yes, he will have 2 pounds extra.', 'No, he needs 5 more ounces.'],
        correct: 0,
        hints: [m`He has $3 \times 16$ ounces.`, m`He needs $10 \times 5$ ounces.`],
        steps: [m`Has: $3 \times 16 = 48$ oz`, m`Needs: $10 \times 5 = 50$ oz`, m`**Answer:** No, he needs 2 more ounces.`]
      },
      's6-b': {
        type: 'parts',
        prompt: m`Ana is making 5 quarts of soup. Each pint needs $1\frac{1}{2}$ cups of broth. She has 14 cups of broth. ($1$ qt $= 2$ pt)`,
        parts: [
          { label: 'A', prompt: 'How many pints are in 5 quarts?', type: 'number', answer: '10', unit: 'pt' },
          { label: 'B', prompt: 'How many cups of broth does she need?', type: 'number', answer: '15', unit: 'cups' },
          { label: 'C', prompt: 'How many more cups does she need?', type: 'number', answer: '1', unit: 'cup' }
        ],
        hints: [m`$5 \times 2$ pints`, m`$10 \times 1\frac{1}{2}$ cups`],
        steps: [m`**A:** $5 \times 2 = 10$ pints`, m`**B:** $10 \times 1\frac{1}{2} = 15$ cups`, m`**C:** $15 - 14 = 1$ more cup`]
      },
      's6-c': {
        type: 'number',
        prompt: m`A rope is 3 yards long. Leo cuts 7 pieces that are each 15 inches long. How many inches of rope are left? ($1$ yd $= 36$ in.)`,
        answer: '3', unit: 'in.',
        hints: [m`$3 \times 36$ inches`, m`The pieces use $7 \times 15$ inches.`],
        steps: [m`$3 \times 36 = 108$ inches`, m`$7 \times 15 = 105$ inches`, m`$108 - 105 = 3$`, m`**Answer:** 3 inches`]
      },
      's7-a': {
        type: 'number',
        prompt: m`A pump moves 25 gallons of water each minute. It runs from 2:00 PM to 2:50 PM but stops for 10 minutes. How many gallons does it move?`,
        answer: '1000', unit: 'gallons',
        hints: [m`2:00 to 2:50 is 50 minutes. Take away 10.`, m`Multiply by 25.`],
        steps: [m`Running time: $50 - 10 = 40$ minutes`, m`$40 \times 25 = 1{,}000$`, m`**Answer:** 1,000 gallons`]
      },
      's7-b': {
        type: 'number',
        prompt: m`Jon earns \$15 per hour. He works from 7:00 AM to 1:30 PM and takes a 30-minute unpaid break. How much does he earn?`,
        answer: '90', prefix: '$',
        hints: [m`7:00 AM to 1:30 PM is $6\frac{1}{2}$ hours.`, m`Take away the half hour, then multiply by \$15.`],
        steps: [m`Paid time: $6\frac{1}{2} - \frac{1}{2} = 6$ hours`, m`$6 \times \$15 = \$90$`, m`**Answer:** \$90`]
      },
      's7-c': {
        type: 'mc',
        prompt: m`A belt moves 24 boxes per minute. How many boxes does it move from 10:05 AM to 10:30 AM?`,
        options: ['600 boxes', '720 boxes', '480 boxes', '25 boxes'],
        correct: 0,
        hints: [m`10:05 to 10:30 is how many minutes?`, m`Multiply by 24.`],
        steps: [m`10:05 to 10:30 is 25 minutes.`, m`$25 \times 24 = 600$`, m`**Answer:** 600 boxes`]
      },
      's8-a': {
        type: 'number',
        prompt: m`How many milliliters of liquid are in the container?`,
        image: img('beaker-260', 'A measuring container marked in milliliters from 0 to 500. Numbers are at every 100 mL, with 4 small marks between them. The liquid is at the third small mark above 200.'),
        answer: '260', unit: 'mL',
        hints: [m`Each small mark is $100 \div 5 = 20$ mL.`, m`Count up from 200.`],
        steps: [m`Each mark is 20 mL.`, m`3 marks above 200: $200 + 60 = 260$`, m`**Answer:** 260 mL`]
      },
      's8-b': {
        type: 'number',
        prompt: m`How many cups of water are in the measuring cup?`,
        image: img('cup-1-5', 'A measuring cup marked in cups from 0 to 4, with marks every quarter cup and a longer mark at each half cup. The water is at the long half-cup mark above 1.'),
        answer: '1 1/2', unit: 'cups',
        hints: [m`Each mark is $\frac{1}{4}$ cup.`, m`The water is 2 marks above 1.`],
        steps: [m`2 marks above 1: $1 + \frac{2}{4} = 1\frac{1}{2}$`, m`**Answer:** $1\frac{1}{2}$ cups`]
      },
      's8-c': {
        type: 'parts',
        prompt: m`Use the container. ($1$ L $= 1{,}000$ mL)`,
        image: img('beaker-650', 'A measuring container marked in milliliters from 0 to 1,000. Numbers are at every 250 mL, with 4 small marks between them. The liquid is at the third small mark above 500.'),
        parts: [
          { label: 'A', prompt: 'How many milliliters are in the container?', type: 'number', answer: '650', unit: 'mL' },
          { label: 'B', prompt: 'How many liters is that?', type: 'number', answer: '0.65', unit: 'L' }
        ],
        hints: [m`Each mark is $250 \div 5 = 50$ mL.`, m`Divide by 1,000 to get liters.`],
        steps: [m`**A:** 3 marks above 500: $500 + 150 = 650$ mL`, m`**B:** $650 \div 1{,}000 = 0.65$ L`]
      },
      's9-a': {
        type: 'multi',
        prompt: m`Select **all** the expressions that correctly convert 4 yards to feet.`,
        options: [
          m`$4\text{ yd} \times \dfrac{3\text{ ft}}{1\text{ yd}}$`,
          m`$4\text{ yd} \times \dfrac{1\text{ yd}}{3\text{ ft}}$`,
          m`$4\text{ yd} \times \dfrac{36\text{ in.}}{1\text{ yd}} \times \dfrac{1\text{ ft}}{12\text{ in.}}$`,
          m`$4\text{ yd} \times 12\text{ ft}$`,
          m`$4\text{ yd} \times \dfrac{3\text{ yd}}{1\text{ ft}}$`
        ],
        correct: [0, 2],
        hints: [m`Yards must be on the bottom so they cancel.`, m`Feet must end up on top.`],
        steps: [m`$4 \times \frac{3\text{ ft}}{1\text{ yd}} = 12$ ft ✓`, m`$4 \times 36 = 144$ in., and $144 \div 12 = 12$ ft ✓`, m`**Answer:** the first and third expressions`]
      },
      's9-b': {
        type: 'multi',
        prompt: m`Select **all** the expressions that correctly convert 3.2 kilograms to grams.`,
        options: [
          m`$3.2\text{ kg} \times \dfrac{1{,}000\text{ g}}{1\text{ kg}}$`,
          m`$3.2\text{ kg} \times \dfrac{1\text{ kg}}{1{,}000\text{ g}}$`,
          m`$3.2 \times 1{,}000$`,
          m`$3.2 \times 100$`,
          m`$3.2 \div 1{,}000$`
        ],
        correct: [0, 2],
        hints: [m`$1\text{ kg} = 1{,}000\text{ g}$`, m`Grams are smaller, so the answer should be a **bigger** number.`],
        steps: [m`$3.2 \times \frac{1{,}000\text{ g}}{1\text{ kg}} = 3{,}200$ g ✓`, m`That is the same as $3.2 \times 1{,}000$ ✓`, m`**Answer:** the first and third expressions`]
      },
      's9-c': {
        type: 'number',
        prompt: m`Use the conversion factor to convert 20 cups to quarts. $\quad 20\text{ c} \times \dfrac{1\text{ qt}}{4\text{ c}}$`,
        answer: '5', unit: 'qt',
        hints: [m`The cups cancel.`, m`$20 \div 4$`],
        steps: [m`$20 \times \frac{1}{4} = 5$`, m`**Answer:** 5 quarts`]
      },
      's10-a': {
        type: 'mc',
        prompt: m`Which statement is true for **every** circle?`,
        options: [
          m`The ratio of the circumference to the radius is $2\pi$.`,
          m`The ratio of the diameter to the radius is $\pi$.`,
          m`The ratio of the radius to the circumference is $\pi$.`,
          m`The ratio of the circumference to the diameter is $2\pi$.`
        ],
        correct: 0,
        hints: [m`$\frac{C}{d} = \pi$`, m`The radius is half the diameter, so $\frac{C}{r}$ is twice as big.`],
        steps: [m`$\frac{C}{d} = \pi$, and $r = \frac{d}{2}$, so $\frac{C}{r} = 2\pi$.`, m`The diameter to radius is always 2, not $\pi$.`, m`**Answer:** circumference to radius is $2\pi$`]
      },
      's10-b': {
        type: 'number',
        prompt: m`A circle has a diameter of 5 centimeters. Use $3.14$ for $\pi$. About how long is its circumference?`,
        answer: '15.7', unit: 'cm',
        hints: [m`$C = \pi \times d$`, m`$3.14 \times 5$`],
        steps: [m`$3.14 \times 5 = 15.7$`, m`**Answer:** about 15.7 cm`]
      },
      's10-c': {
        type: 'mc',
        prompt: m`A round table has a circumference of about 31.4 feet. Use $3.14$ for $\pi$. What is its diameter?`,
        options: ['10 ft', '5 ft', '98.6 ft', '15.7 ft'],
        correct: 0,
        hints: [m`$d = C \div \pi$`, m`$31.4 \div 3.14$`],
        steps: [m`$31.4 \div 3.14 = 10$`, m`**Answer:** 10 ft`]
      },
      's11-a': {
        type: 'parts',
        prompt: m`Shop A sells 4 notebooks for \$5.00. Shop B sells 6 notebooks for \$7.20.`,
        parts: [
          { label: 'A', prompt: 'What is the price per notebook at Shop A?', type: 'number', answer: '1.25', prefix: '$' },
          { label: 'B', prompt: 'What is the price per notebook at Shop B?', type: 'number', answer: '1.20', prefix: '$' },
          { label: 'C', prompt: 'Which is the better buy?', type: 'mc', options: ['Shop A', 'Shop B'], correct: 1 }
        ],
        hints: [m`Divide the price by the number of notebooks.`, m`Lower price per notebook is better.`],
        steps: [m`**A:** $\$5.00 \div 4 = \$1.25$`, m`**B:** $\$7.20 \div 6 = \$1.20$`, m`**C:** Shop B`]
      },
      's11-b': {
        type: 'mc',
        prompt: m`Which is the better buy: 2 pounds of cheese for \$7.98 or 3 pounds of cheese for \$11.67?`,
        options: [
          m`3 pounds for \$11.67, because it costs \$3.89 per pound`,
          m`2 pounds for \$7.98, because it costs less money`,
          m`2 pounds for \$7.98, because it costs \$3.99 per pound`,
          m`They are the same price per pound`
        ],
        correct: 0,
        hints: [m`Find the price of 1 pound of each.`, m`$\$7.98 \div 2$ and $\$11.67 \div 3$`],
        steps: [m`$\$7.98 \div 2 = \$3.99$ per pound`, m`$\$11.67 \div 3 = \$3.89$ per pound`, m`**Answer:** 3 pounds for \$11.67`]
      },
      's11-c': {
        type: 'number',
        prompt: m`A 16-ounce bottle of juice costs \$2.24. What is the price per ounce?`,
        answer: '0.14', prefix: '$',
        hints: [m`Price $\div$ ounces`, m`$\$2.24 \div 16$`],
        steps: [m`$\$2.24 \div 16 = \$0.14$`, m`**Answer:** \$0.14 per ounce`]
      }
    }
  });
})();
