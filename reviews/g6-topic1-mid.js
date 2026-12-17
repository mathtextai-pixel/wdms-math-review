/*
 * Grade 6 · Topic 1 Mid-Topic Quiz Review — Decimals and Multiplying Fractions (Lessons 1-1 to 1-3)
 *
 * The sections follow the question types on the Topic 1 Mid-Topic Assessment, in order.
 * The problems come from Lessons 1-1 to 1-3 (not from the quiz itself).
 *
 * Text rules:  $...$ is math,  \$ is a dollar sign,  **bold**,  a blank line starts a new paragraph.
 */
(function () {
  var m = String.raw;

  WDMS.registerReview({
    id: 'g6-topic1-mid',
    grade: 6,
    assessment: 'quiz',
    learning: true,
    title: 'Topic 1 Mid-Topic Quiz Review',
    subtitle: 'Decimals and Multiplying Fractions',

    sections: [
      { id: 's1', title: 'Divide by a decimal', lesson: '1-2', blurb: 'Multiply both numbers by the same power of 10 to make the divisor a whole number.' },
      { id: 's2', title: 'Formulas with decimals', lesson: '1-1', blurb: 'Perimeter and area with decimal side lengths.' },
      { id: 's3', title: 'Multi-step decimal problems', lesson: '1-1 and 1-2', blurb: 'Multiply, add, and subtract to finish the story.' },
      { id: 's4', title: 'Multiply decimals', lesson: '1-1', blurb: 'Scale up from a part, and multiply decimals in real situations.' },
      { id: 's5', title: 'Divide whole numbers and decimals', lesson: '1-2', blurb: 'Long division, decimal quotients, and what to do with a remainder.' },
      { id: 's6', title: 'Multiply fractions and mixed numbers', lesson: '1-3', blurb: 'Write the equation, then multiply.' }
    ],

    problems: [
      /* ------------------------------------------------------------------ *
       * 1 · Divide by a decimal (Lesson 1-2)
       * ------------------------------------------------------------------ */
      {
        id: 's1-a', section: 's1', type: 'mc',
        prompt: m`To find $4.56 \div 0.12$, how should you change the problem so the divisor is a whole number?`,
        options: [
          m`Multiply both numbers by 100: $456 \div 12$`,
          m`Multiply only the divisor by 100: $4.56 \div 12$`,
          m`Multiply both numbers by 10: $45.6 \div 1.2$`,
          m`Move the decimal point in the dividend only: $456 \div 0.12$`
        ],
        correct: 0,
        hints: [
          m`The divisor 0.12 has 2 decimal places. What power of 10 makes it a whole number?`,
          m`Whatever you multiply the divisor by, you must multiply the dividend by too.`
        ],
        steps: [
          m`0.12 has two decimal places, so multiply by $10^2 = 100$: $0.12 \times 100 = 12$.`,
          m`Multiply the dividend by 100 too: $4.56 \times 100 = 456$.`,
          m`**Answer:** $456 \div 12$ (both quotients are 38).`
        ]
      },
      {
        id: 's1-b', section: 's1', type: 'mc',
        prompt: m`Which expression has the same quotient as $7.2 \div 0.08$?`,
        options: [m`$720 \div 8$`, m`$72 \div 8$`, m`$7.2 \div 8$`, m`$7{,}200 \div 8$`],
        correct: 0,
        hints: [
          m`0.08 needs to be multiplied by 100 to become 8.`,
          m`Multiply 7.2 by 100 too.`
        ],
        steps: [
          m`$0.08 \times 100 = 8$`,
          m`$7.2 \times 100 = 720$`,
          m`**Answer:** $720 \div 8$ (both equal 90)`
        ]
      },
      {
        id: 's1-c', section: 's1', type: 'number',
        prompt: m`Find $3.15 \div 0.5$.`,
        answer: '6.3',
        hints: [
          m`Multiply both numbers by 10.`,
          m`$31.5 \div 5$`
        ],
        steps: [
          m`Multiply both by 10: $31.5 \div 5$`,
          m`$31.5 \div 5 = 6.3$`,
          m`**Answer:** 6.3`
        ]
      },
      {
        id: 's1-d', section: 's1', type: 'number',
        prompt: m`Find $0.84 \div 0.006$.`,
        answer: '140',
        hints: [
          m`0.006 has 3 decimal places. Multiply both numbers by 1,000.`,
          m`$840 \div 6$`
        ],
        steps: [
          m`Multiply both by 1,000: $0.84 \times 1{,}000 = 840$ and $0.006 \times 1{,}000 = 6$.`,
          m`$840 \div 6 = 140$`,
          m`**Answer:** 140`
        ]
      },

      /* ------------------------------------------------------------------ *
       * 2 · Formulas with decimals (Lesson 1-1)
       * ------------------------------------------------------------------ */
      {
        id: 's2-a', section: 's2', type: 'number',
        prompt: m`A rug is 6.4 feet long and 3.75 feet wide. Use $P = 2l + 2w$ to find its perimeter.`,
        answer: '20.3', unit: 'ft',
        hints: [
          m`$2l = 2 \times 6.4$ and $2w = 2 \times 3.75$.`,
          m`Add the two products.`
        ],
        steps: [
          m`$2 \times 6.4 = 12.8$`,
          m`$2 \times 3.75 = 7.5$`,
          m`$12.8 + 7.5 = 20.3$`,
          m`**Answer:** 20.3 feet`
        ]
      },
      {
        id: 's2-b', section: 's2', type: 'number',
        prompt: m`A garden is 12.5 meters long and 8.4 meters wide. Use $A = lw$ to find its area.`,
        answer: '105', unit: 'sq m',
        hints: [
          m`Multiply $12.5 \times 8.4$.`,
          m`Multiply as whole numbers ($125 \times 84$), then place the decimal point: 2 decimal places in all.`
        ],
        steps: [
          m`$125 \times 84 = 10{,}500$`,
          m`The factors have $1 + 1 = 2$ decimal places: $105.00$`,
          m`**Answer:** 105 square meters`
        ]
      },
      {
        id: 's2-c', section: 's2', type: 'number',
        prompt: m`A triangle has sides of 4.25 cm, 3.6 cm, and 5.15 cm. What is its perimeter?`,
        answer: '13', unit: 'cm',
        hints: [
          m`Perimeter is the sum of the side lengths.`,
          m`Line up the decimal points: $4.25 + 3.60 + 5.15$.`
        ],
        steps: [
          m`$4.25 + 3.60 = 7.85$`,
          m`$7.85 + 5.15 = 13.00$`,
          m`**Answer:** 13 cm`
        ]
      },
      {
        id: 's2-d', section: 's2', type: 'number',
        prompt: m`A square tile has sides that are 0.35 meter long. Use $P = 4s$ to find its perimeter.`,
        answer: '1.4', unit: 'm',
        hints: [
          m`$4 \times 0.35$`,
          m`$4 \times 35 = 140$. How many decimal places?`
        ],
        steps: [
          m`$4 \times 35 = 140$`,
          m`One factor has 2 decimal places: $1.40$`,
          m`**Answer:** 1.4 meters`
        ]
      },
      {
        id: 's2-e', section: 's2', type: 'number',
        prompt: m`A rectangle has a perimeter of 31.4 inches and a length of 9.2 inches. What is its width? ($P = 2l + 2w$)`,
        answer: '6.5', unit: 'in.',
        hints: [
          m`The two lengths use $2 \times 9.2$ inches of the perimeter.`,
          m`What is left is $2w$. Divide it by 2.`
        ],
        steps: [
          m`$2 \times 9.2 = 18.4$`,
          m`$31.4 - 18.4 = 13$, so $2w = 13$`,
          m`$w = 13 \div 2 = 6.5$`,
          m`**Answer:** 6.5 inches`
        ]
      },

      /* ------------------------------------------------------------------ *
       * 3 · Multi-step decimal problems (Lessons 1-1 and 1-2)
       * ------------------------------------------------------------------ */
      {
        id: 's3-a', section: 's3', type: 'parts',
        prompt: m`A farm has 600 pounds of potatoes. It sells 10 sacks, 6 crates, and 15 bags. How many pounds are left?`,
        table: { headers: ['Container', 'Sack', 'Crate', 'Bag'], rows: [['Pounds per container', '12.5', '30.25', '4.8']] },
        parts: [
          { label: 'A', prompt: 'Pounds sold in sacks', type: 'number', answer: '125', unit: 'lb' },
          { label: 'B', prompt: 'Pounds sold in crates', type: 'number', answer: '181.5', unit: 'lb' },
          { label: 'C', prompt: 'Pounds sold in bags', type: 'number', answer: '72', unit: 'lb' },
          { label: 'D', prompt: 'Pounds left', type: 'number', answer: '221.5', unit: 'lb' }
        ],
        hints: [
          m`Multiply the number of each container by its weight.`,
          m`Add the three amounts, then subtract the total from 600.`
        ],
        steps: [
          m`Sacks: $10 \times 12.5 = 125$. Crates: $6 \times 30.25 = 181.5$. Bags: $15 \times 4.8 = 72$.`,
          m`Sold: $125 + 181.5 + 72 = 378.5$ pounds`,
          m`Left: $600 - 378.5 = 221.5$ pounds`
        ]
      },
      {
        id: 's3-b', section: 's3', type: 'number',
        prompt: m`Ava buys 3 notebooks for \$2.45 each and 2 pens for \$1.30 each. She pays with a \$20 bill. How much change does she get?`,
        answer: '10.05', prefix: '$',
        hints: [
          m`Find the cost: $3 \times 2.45$ plus $2 \times 1.30$.`,
          m`Subtract the cost from \$20.`
        ],
        steps: [
          m`Notebooks: $3 \times \$2.45 = \$7.35$. Pens: $2 \times \$1.30 = \$2.60$.`,
          m`Total: $\$7.35 + \$2.60 = \$9.95$`,
          m`Change: $\$20.00 - \$9.95 = \$10.05$`,
          m`**Answer:** \$10.05`
        ]
      },
      {
        id: 's3-c', section: 's3', type: 'number',
        prompt: m`A trail is 18.6 km long. Maria hikes 5.25 km in the morning and 7.8 km in the afternoon. How many kilometers are left?`,
        answer: '5.55', unit: 'km',
        hints: [
          m`Add what she hiked: $5.25 + 7.8$.`,
          m`Subtract that from 18.6.`
        ],
        steps: [
          m`Hiked: $5.25 + 7.80 = 13.05$ km`,
          m`Left: $18.60 - 13.05 = 5.55$ km`,
          m`**Answer:** 5.55 km`
        ]
      },
      {
        id: 's3-d', section: 's3', type: 'number',
        prompt: m`Movie tickets cost \$8.75 each and popcorn costs \$4.50 each. Four friends each get a ticket and popcorn. What is the total cost?`,
        answer: '53', prefix: '$',
        hints: [
          m`One person spends $\$8.75 + \$4.50$.`,
          m`Multiply that by 4: $4(8.75 + 4.50)$.`
        ],
        steps: [
          m`One person: $\$8.75 + \$4.50 = \$13.25$`,
          m`Four people: $4 \times \$13.25 = \$53.00$`,
          m`**Answer:** \$53`
        ]
      },
      {
        id: 's3-e', section: 's3', type: 'mc',
        prompt: m`Shirts cost \$12.40 each. Jo buys 5 shirts and uses a \$6.50 coupon on the whole order. Which expression gives the total cost?`,
        options: [m`$5 \times 12.40 - 6.50$`, m`$5 \times (12.40 - 6.50)$`, m`$12.40 - 6.50 \times 5$`, m`$5 + 12.40 - 6.50$`],
        correct: 0,
        hints: [
          m`First find the cost of 5 shirts.`,
          m`The coupon comes off the whole order only once.`
        ],
        steps: [
          m`5 shirts: $5 \times 12.40 = 62.00$`,
          m`Take off the coupon once: $62.00 - 6.50 = 55.50$`,
          m`**Answer:** $5 \times 12.40 - 6.50$ (\$55.50)`
        ]
      },

      /* ------------------------------------------------------------------ *
       * 4 · Multiply decimals (Lesson 1-1)
       * ------------------------------------------------------------------ */
      {
        id: 's4-a', section: 's4', type: 'number',
        prompt: m`Half a batch of muffins needs 1.25 cups of milk. How much milk does a full batch need?`,
        answer: '2.5', unit: 'cups',
        hints: [
          m`A full batch is 2 halves.`,
          m`$2 \times 1.25$`
        ],
        steps: [
          m`Full batch $= 2 \times$ half batch`,
          m`$2 \times 1.25 = 2.5$`,
          m`**Answer:** 2.5 cups`
        ]
      },
      {
        id: 's4-b', section: 's4', type: 'mc',
        prompt: m`One-third of a sheet cake needs 0.6 cup of sugar. How much sugar does the whole cake need?`,
        options: ['1.8 cups', '0.2 cup', '0.9 cup', '1.2 cups'],
        correct: 0,
        hints: [
          m`The whole cake is 3 thirds.`,
          m`$3 \times 0.6$`
        ],
        steps: [
          m`Whole $= 3 \times$ one-third`,
          m`$3 \times 0.6 = 1.8$`,
          m`**Answer:** 1.8 cups`
        ]
      },
      {
        id: 's4-c', section: 's4', type: 'number',
        prompt: m`Gas costs \$3.40 per gallon. How much do 8.5 gallons cost?`,
        answer: '28.90', prefix: '$',
        hints: [
          m`$8.5 \times 3.40$`,
          m`$85 \times 34 = 2{,}890$. Place the decimal point.`
        ],
        steps: [
          m`$85 \times 34 = 2{,}890$`,
          m`\$3.40 is the same as 3.4, so there are $1 + 1 = 2$ decimal places: $28.90$`,
          m`**Answer:** \$28.90`
        ]
      },
      {
        id: 's4-d', section: 's4', type: 'number',
        prompt: m`Find $4.89 \times 2.2$.`,
        answer: '10.758',
        hints: [
          m`Multiply $489 \times 22$ first.`,
          m`The factors have $2 + 1 = 3$ decimal places.`
        ],
        steps: [
          m`$489 \times 22 = 10{,}758$`,
          m`3 decimal places: $10.758$`,
          m`**Check:** $5 \times 2 = 10$ ✓`
        ]
      },
      {
        id: 's4-e', section: 's4', type: 'number',
        prompt: m`A board is 2.4 meters long. Ana paints 0.35 of its length. How many meters does she paint?`,
        answer: '0.84', unit: 'm',
        hints: [
          m`"0.35 of" means multiply: $0.35 \times 2.4$.`,
          m`$35 \times 24 = 840$. How many decimal places?`
        ],
        steps: [
          m`$35 \times 24 = 840$`,
          m`$2 + 1 = 3$ decimal places: $0.840$`,
          m`**Answer:** 0.84 meter`
        ]
      },

      /* ------------------------------------------------------------------ *
       * 5 · Divide whole numbers and decimals (Lesson 1-2)
       * ------------------------------------------------------------------ */
      {
        id: 's5-a', section: 's5', type: 'number',
        prompt: m`What is the value of $(1{,}950 \div 6) \div 4$?`,
        answer: '81.25',
        hints: [
          m`Do the parentheses first: $1{,}950 \div 6$.`,
          m`Then divide that result by 4. Keep dividing past the decimal point.`
        ],
        steps: [
          m`$1{,}950 \div 6 = 325$`,
          m`$325 \div 4 = 81.25$`,
          m`**Answer:** 81.25`
        ]
      },
      {
        id: 's5-b', section: 's5', type: 'number',
        prompt: m`Find $9{,}751 \div 98$.`,
        answer: '99.5',
        hints: [
          m`$98 \times 99 = 9{,}702$. What is left over?`,
          m`Write a 0 after the decimal point and keep dividing.`
        ],
        steps: [
          m`$98 \times 99 = 9{,}702$; $\;9{,}751 - 9{,}702 = 49$`,
          m`$490 \div 98 = 5$, so the next digit is 5 tenths.`,
          m`**Answer:** 99.5`
        ]
      },
      {
        id: 's5-c', section: 's5', type: 'number',
        prompt: m`Find $66.15 \div 5$.`,
        answer: '13.23',
        hints: [
          m`Divide as with whole numbers and put the decimal point straight up in the quotient.`,
          m`$5 \times 13 = 65$`
        ],
        steps: [
          m`$66 \div 5 = 13$ R 1`,
          m`Bring down: $11 \div 5 = 2$ R 1, then $15 \div 5 = 3$`,
          m`**Answer:** 13.23`
        ]
      },
      {
        id: 's5-d', section: 's5', type: 'number',
        prompt: m`Vicky uses 42 beads for each necklace. She has 500 beads. How many necklaces can she make?`,
        answer: '11', unit: 'necklaces',
        hints: [
          m`$500 \div 42$`,
          m`She can only make whole necklaces. What do you do with the remainder?`
        ],
        steps: [
          m`$500 \div 42 = 11$ R 38`,
          m`The 38 leftover beads are not enough for another necklace.`,
          m`**Answer:** 11 necklaces`
        ]
      },
      {
        id: 's5-e', section: 's5', type: 'number',
        prompt: m`You have \$15.60. Juice boxes cost \$0.80 each. How many juice boxes can you buy?`,
        answer: '19', unit: 'juice boxes',
        hints: [
          m`$15.60 \div 0.80$. Multiply both by 100.`,
          m`$1{,}560 \div 80 = 19.5$. Can you buy half a juice box?`
        ],
        steps: [
          m`$15.60 \div 0.80 = 1{,}560 \div 80 = 19.5$`,
          m`You can only buy whole juice boxes.`,
          m`**Answer:** 19 juice boxes (with \$0.40 change)`
        ]
      },

      /* ------------------------------------------------------------------ *
       * 6 · Multiply fractions and mixed numbers (Lesson 1-3)
       * ------------------------------------------------------------------ */
      {
        id: 's6-a', section: 's6', type: 'mc',
        prompt: m`A kitten weighed $2\frac{1}{2}$ pounds at 8 weeks old. At 20 weeks, it weighed 3 times as much. Which equation finds its weight at 20 weeks?`,
        options: [
          m`$2\frac{1}{2} \times 3 = 7\frac{1}{2}$`,
          m`$2\frac{1}{2} \div 3 = \frac{5}{6}$`,
          m`$3 \div 2\frac{1}{2} = 1\frac{1}{5}$`,
          m`$2\frac{1}{2} + 3 = 5\frac{1}{2}$`
        ],
        correct: 0,
        hints: [
          m`"3 times as much" means multiply by 3.`,
          m`$2\frac{1}{2} = \frac{5}{2}$, and $\frac{5}{2} \times 3 = \frac{15}{2}$.`
        ],
        steps: [
          m`3 times as much: $2\frac{1}{2} \times 3$`,
          m`$\frac{5}{2} \times 3 = \frac{15}{2} = 7\frac{1}{2}$`,
          m`**Answer:** $2\frac{1}{2} \times 3 = 7\frac{1}{2}$ pounds`
        ]
      },
      {
        id: 's6-b', section: 's6', type: 'number',
        prompt: m`Find $\frac{3}{4} \times \frac{1}{8}$.`,
        answer: '3/32',
        hints: [
          m`Multiply the numerators, then multiply the denominators.`,
          m`$3 \times 1$ over $4 \times 8$`
        ],
        steps: [
          m`$\frac{3 \times 1}{4 \times 8} = \frac{3}{32}$`,
          m`**Answer:** $\frac{3}{32}$`
        ]
      },
      {
        id: 's6-c', section: 's6', type: 'number',
        prompt: m`Find $3\frac{2}{3} \times 2\frac{3}{4}$.`,
        answer: '10 1/12',
        hints: [
          m`Write each mixed number as an improper fraction: $\frac{11}{3}$ and $\frac{11}{4}$.`,
          m`$\frac{11 \times 11}{3 \times 4}$`
        ],
        steps: [
          m`$3\frac{2}{3} = \frac{11}{3}$ and $2\frac{3}{4} = \frac{11}{4}$`,
          m`$\frac{11}{3} \times \frac{11}{4} = \frac{121}{12}$`,
          m`$\frac{121}{12} = 10\frac{1}{12}$ (estimate: $4 \times 3 = 12$, reasonable)`
        ]
      },
      {
        id: 's6-d', section: 's6', type: 'number',
        prompt: m`A recipe uses $\frac{3}{4}$ cup of nuts. Vincent makes half of the recipe. How many cups of nuts does he use?`,
        answer: '3/8', unit: 'cup',
        hints: [
          m`Half of the recipe: $\frac{1}{2} \times \frac{3}{4}$.`,
          m`Multiply the numerators and the denominators.`
        ],
        steps: [
          m`$\frac{1}{2} \times \frac{3}{4} = \frac{3}{8}$`,
          m`**Answer:** $\frac{3}{8}$ cup`
        ]
      },
      {
        id: 's6-e', section: 's6', type: 'number',
        prompt: m`Patrick walks $\frac{9}{10}$ mile to the gym. How far has he walked when he has covered $\frac{2}{3}$ of the way?`,
        answer: '3/5', unit: 'mile',
        hints: [
          m`$\frac{2}{3}$ of $\frac{9}{10}$ means $\frac{2}{3} \times \frac{9}{10}$.`,
          m`Simplify $\frac{18}{30}$.`
        ],
        steps: [
          m`$\frac{2}{3} \times \frac{9}{10} = \frac{18}{30}$`,
          m`$\frac{18}{30} = \frac{3}{5}$`,
          m`**Answer:** $\frac{3}{5}$ mile`
        ]
      }
    ],

    /* ---------------------------------------------------------------------- *
     * "Try one like it": a matching problem for each problem above.
     * ---------------------------------------------------------------------- */
    twins: {
      's1-a': {
        type: 'mc',
        prompt: m`To find $9.3 \div 0.3$, you multiply both numbers by the same power of 10. Which power of 10?`,
        options: ['10', '100', '1,000', 'Multiply only the divisor by 10'],
        correct: 0,
        hints: [m`0.3 has 1 decimal place.`, m`$0.3 \times 10 = 3$`],
        steps: [m`$0.3 \times 10 = 3$ and $9.3 \times 10 = 93$`, m`$93 \div 3 = 31$`, m`**Answer:** 10`]
      },
      's1-b': {
        type: 'mc',
        prompt: m`Which expression has the same quotient as $0.45 \div 0.009$?`,
        options: [m`$45 \div 9$`, m`$450 \div 9$`, m`$4.5 \div 9$`, m`$4{,}500 \div 9$`],
        correct: 1,
        hints: [m`0.009 has 3 decimal places. Multiply by 1,000.`, m`$0.45 \times 1{,}000 = 450$`],
        steps: [m`$0.009 \times 1{,}000 = 9$ and $0.45 \times 1{,}000 = 450$`, m`**Answer:** $450 \div 9$ (both equal 50)`]
      },
      's1-c': {
        type: 'number',
        prompt: m`Find $2.88 \div 0.4$.`,
        answer: '7.2',
        hints: [m`Multiply both by 10.`, m`$28.8 \div 4$`],
        steps: [m`$28.8 \div 4 = 7.2$`, m`**Answer:** 7.2`]
      },
      's1-d': {
        type: 'number',
        prompt: m`Find $1.5 \div 0.003$.`,
        answer: '500',
        hints: [m`Multiply both by 1,000.`, m`$1{,}500 \div 3$`],
        steps: [m`$1.5 \times 1{,}000 = 1{,}500$ and $0.003 \times 1{,}000 = 3$`, m`$1{,}500 \div 3 = 500$`]
      },
      's2-a': {
        type: 'number',
        prompt: m`A poster is 8.6 inches long and 4.25 inches wide. Use $P = 2l + 2w$ to find its perimeter.`,
        answer: '25.7', unit: 'in.',
        hints: [m`$2 \times 8.6$ and $2 \times 4.25$`, m`Add them.`],
        steps: [m`$17.2 + 8.5 = 25.7$`, m`**Answer:** 25.7 inches`]
      },
      's2-b': {
        type: 'number',
        prompt: m`A patio is 9.5 meters long and 6.2 meters wide. Use $A = lw$ to find its area.`,
        answer: '58.9', unit: 'sq m',
        hints: [m`$95 \times 62 = 5{,}890$`, m`2 decimal places in all.`],
        steps: [m`$9.5 \times 6.2 = 58.90$`, m`**Answer:** 58.9 square meters`]
      },
      's2-c': {
        type: 'number',
        prompt: m`A triangle has sides of 2.7 m, 3.45 m, and 4.85 m. What is its perimeter?`,
        answer: '11', unit: 'm',
        hints: [m`Add the three sides.`, m`Line up the decimal points.`],
        steps: [m`$2.70 + 3.45 + 4.85 = 11.00$`, m`**Answer:** 11 m`]
      },
      's2-d': {
        type: 'number',
        prompt: m`A square sticker has sides that are 0.65 inch long. Use $P = 4s$ to find its perimeter.`,
        answer: '2.6', unit: 'in.',
        hints: [m`$4 \times 0.65$`, m`$4 \times 65 = 260$`],
        steps: [m`$4 \times 0.65 = 2.60$`, m`**Answer:** 2.6 inches`]
      },
      's2-e': {
        type: 'number',
        prompt: m`A rectangle has a perimeter of 26.6 cm and a length of 7.9 cm. What is its width?`,
        answer: '5.4', unit: 'cm',
        hints: [m`$2 \times 7.9 = 15.8$`, m`$26.6 - 15.8 = 2w$`],
        steps: [m`$26.6 - 15.8 = 10.8$`, m`$10.8 \div 2 = 5.4$`, m`**Answer:** 5.4 cm`]
      },
      's3-a': {
        type: 'parts',
        prompt: m`An orchard has 800 pounds of apples. It sells 8 boxes, 12 baskets, and 20 bags.`,
        table: { headers: ['Container', 'Box', 'Basket', 'Bag'], rows: [['Pounds per container', '22.5', '9.75', '3.2']] },
        parts: [
          { label: 'A', prompt: 'Pounds sold in boxes', type: 'number', answer: '180', unit: 'lb' },
          { label: 'B', prompt: 'Pounds sold in baskets', type: 'number', answer: '117', unit: 'lb' },
          { label: 'C', prompt: 'Pounds sold in bags', type: 'number', answer: '64', unit: 'lb' },
          { label: 'D', prompt: 'Pounds left', type: 'number', answer: '439', unit: 'lb' }
        ],
        hints: [m`Multiply each count by its weight.`, m`Subtract the total sold from 800.`],
        steps: [m`$8 \times 22.5 = 180$, $\;12 \times 9.75 = 117$, $\;20 \times 3.2 = 64$`, m`Sold: $361$. Left: $800 - 361 = 439$ pounds`]
      },
      's3-b': {
        type: 'number',
        prompt: m`Ben buys 4 pencils for \$0.85 each and a binder for \$5.60. He pays with a \$20 bill. How much change does he get?`,
        answer: '11', prefix: '$',
        hints: [m`Cost: $4 \times 0.85 + 5.60$`, m`Subtract from \$20.`],
        steps: [m`$\$3.40 + \$5.60 = \$9.00$`, m`$\$20.00 - \$9.00 = \$11.00$`, m`**Answer:** \$11`]
      },
      's3-c': {
        type: 'number',
        prompt: m`A bike route is 25.4 miles long. Jay rides 9.75 miles before lunch and 8.9 miles after lunch. How many miles are left?`,
        answer: '6.75', unit: 'mi',
        hints: [m`Add $9.75 + 8.9$.`, m`Subtract from 25.4.`],
        steps: [m`$9.75 + 8.90 = 18.65$`, m`$25.40 - 18.65 = 6.75$`, m`**Answer:** 6.75 miles`]
      },
      's3-d': {
        type: 'number',
        prompt: m`Skating costs \$6.25 per person and skate rental costs \$3.15. Three friends each skate and rent skates. What is the total cost?`,
        answer: '28.20', prefix: '$',
        hints: [m`One person: $\$6.25 + \$3.15$`, m`Multiply by 3.`],
        steps: [m`$\$6.25 + \$3.15 = \$9.40$`, m`$3 \times \$9.40 = \$28.20$`]
      },
      's3-e': {
        type: 'mc',
        prompt: m`Books cost \$7.25 each. Kim buys 4 books and uses a \$3.75 coupon on the whole order. Which expression gives the total cost?`,
        options: [m`$4 \times (7.25 - 3.75)$`, m`$4 \times 7.25 - 3.75$`, m`$7.25 - 3.75 \times 4$`, m`$4 + 7.25 - 3.75$`],
        correct: 1,
        hints: [m`Find the cost of 4 books first.`, m`Subtract the coupon once.`],
        steps: [m`$4 \times 7.25 = 29.00$`, m`$29.00 - 3.75 = 25.25$`, m`**Answer:** $4 \times 7.25 - 3.75$`]
      },
      's4-a': {
        type: 'number',
        prompt: m`A quarter of a batch of granola needs 0.65 cup of oats. How many cups does a full batch need?`,
        answer: '2.6', unit: 'cups',
        hints: [m`A full batch is 4 quarters.`, m`$4 \times 0.65$`],
        steps: [m`$4 \times 65 = 260$, with 2 decimal places: $2.60$`, m`**Answer:** 2.6 cups`]
      },
      's4-b': {
        type: 'mc',
        prompt: m`One-fourth of a garden needs 1.15 pounds of seed. How much seed does the whole garden need?`,
        options: ['4.6 pounds', '0.2875 pound', '2.3 pounds', '5.15 pounds'],
        correct: 0,
        hints: [m`The whole garden is 4 fourths.`, m`$4 \times 1.15$`],
        steps: [m`$4 \times 1.15 = 4.60$`, m`**Answer:** 4.6 pounds`]
      },
      's4-c': {
        type: 'number',
        prompt: m`Grapes cost \$2.80 per pound. How much do 6.5 pounds cost?`,
        answer: '18.20', prefix: '$',
        hints: [m`$6.5 \times 2.80$`, m`$65 \times 28 = 1{,}820$`],
        steps: [m`$6.5 \times 2.8 = 18.20$`, m`**Answer:** \$18.20`]
      },
      's4-d': {
        type: 'number',
        prompt: m`Find $2.01 \times 0.43$.`,
        answer: '0.8643',
        hints: [m`$201 \times 43 = 8{,}643$`, m`4 decimal places in all.`],
        steps: [m`$201 \times 43 = 8{,}643$`, m`$2 + 2 = 4$ decimal places: $0.8643$`]
      },
      's4-e': {
        type: 'number',
        prompt: m`A rope is 3.6 meters long. Sam uses 0.25 of it. How many meters does he use?`,
        answer: '0.9', unit: 'm',
        hints: [m`$0.25 \times 3.6$`, m`$25 \times 36 = 900$`],
        steps: [m`$25 \times 36 = 900$, with 3 decimal places: $0.900$`, m`**Answer:** 0.9 meter`]
      },
      's5-a': {
        type: 'number',
        prompt: m`What is the value of $(3{,}060 \div 4) \div 8$?`,
        answer: '95.625',
        hints: [m`$3{,}060 \div 4$ first.`, m`Then divide by 8 and keep going past the decimal point.`],
        steps: [m`$3{,}060 \div 4 = 765$`, m`$765 \div 8 = 95.625$`]
      },
      's5-b': {
        type: 'number',
        prompt: m`Find $231 \div 42$.`,
        answer: '5.5',
        hints: [m`$42 \times 5 = 210$`, m`$21 \div 42 = 0.5$`],
        steps: [m`$231 - 210 = 21$`, m`$210 \div 42 = 5$ tenths, so the quotient is 5.5`]
      },
      's5-c': {
        type: 'number',
        prompt: m`Find $59.6 \div 8$.`,
        answer: '7.45',
        hints: [m`$8 \times 7 = 56$`, m`Write a 0 at the end and keep dividing.`],
        steps: [m`$59.60 \div 8 = 7.45$`, m`**Check:** $8 \times 7.45 = 59.6$ ✓`]
      },
      's5-d': {
        type: 'number',
        prompt: m`April has 905 baseball cards. Each page holds 18 cards. How many pages does she need to hold **all** the cards?`,
        answer: '51', unit: 'pages',
        hints: [m`$905 \div 18 = 50$ R 5`, m`The 5 extra cards still need a page.`],
        steps: [m`$905 \div 18 = 50$ R 5`, m`She needs 1 more page for the last 5 cards: 51 pages.`]
      },
      's5-e': {
        type: 'number',
        prompt: m`You have \$12.50. Stickers cost \$0.75 each. How many stickers can you buy?`,
        answer: '16', unit: 'stickers',
        hints: [m`$12.50 \div 0.75 = 1{,}250 \div 75$`, m`Only whole stickers.`],
        steps: [m`$1{,}250 \div 75 \approx 16.67$`, m`**Answer:** 16 stickers`]
      },
      's6-a': {
        type: 'mc',
        prompt: m`A plant is $1\frac{3}{4}$ feet tall. A tree is 4 times as tall. Which equation finds the tree's height?`,
        options: [m`$1\frac{3}{4} \div 4 = \frac{7}{16}$`, m`$4 \div 1\frac{3}{4} = 2\frac{2}{7}$`, m`$1\frac{3}{4} \times 4 = 7$`, m`$1\frac{3}{4} + 4 = 5\frac{3}{4}$`],
        correct: 2,
        hints: [m`"4 times as tall" means multiply by 4.`, m`$\frac{7}{4} \times 4$`],
        steps: [m`$\frac{7}{4} \times 4 = 7$`, m`**Answer:** $1\frac{3}{4} \times 4 = 7$ feet`]
      },
      's6-b': {
        type: 'number',
        prompt: m`Find $\frac{2}{5} \times \frac{1}{4}$.`,
        answer: '1/10',
        hints: [m`Multiply across.`, m`Simplify $\frac{2}{20}$.`],
        steps: [m`$\frac{2}{20} = \frac{1}{10}$`, m`**Answer:** $\frac{1}{10}$`]
      },
      's6-c': {
        type: 'number',
        prompt: m`Find $1\frac{1}{2} \times 2\frac{3}{4}$.`,
        answer: '4 1/8',
        hints: [m`$\frac{3}{2} \times \frac{11}{4}$`, m`$\frac{33}{8}$`],
        steps: [m`$\frac{3}{2} \times \frac{11}{4} = \frac{33}{8}$`, m`$= 4\frac{1}{8}$`]
      },
      's6-d': {
        type: 'number',
        prompt: m`Matthew runs $\frac{3}{4}$ mile. His teacher runs 3 times that distance. How far does his teacher run?`,
        answer: '2 1/4', unit: 'miles',
        hints: [m`$3 \times \frac{3}{4}$`, m`$\frac{9}{4}$`],
        steps: [m`$3 \times \frac{3}{4} = \frac{9}{4}$`, m`$= 2\frac{1}{4}$ miles`]
      },
      's6-e': {
        type: 'number',
        prompt: m`Of the apps on Juan's tablet, $\frac{3}{4}$ are games, and $\frac{5}{7}$ of the games are action games. What fraction of all the apps are action games?`,
        answer: '15/28',
        hints: [m`$\frac{5}{7}$ of $\frac{3}{4}$`, m`$\frac{5}{7} \times \frac{3}{4}$`],
        steps: [m`$\frac{5 \times 3}{7 \times 4} = \frac{15}{28}$`, m`**Answer:** $\frac{15}{28}$`]
      }
    }
  });
})();
