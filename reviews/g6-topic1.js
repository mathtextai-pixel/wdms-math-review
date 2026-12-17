/*
 * Grade 6 · Topic 1 Test Review — Use Positive Rational Numbers (Lessons 1-1 to 1-7)
 *
 * The sections follow the 11 question types on the Topic 1 Assessment, in order.
 * The problems come from the Topic 1 lessons (not from the test itself), and none
 * repeat the Mid-Topic review.
 *
 * Text rules:  $...$ is math,  \$ is a dollar sign,  **bold**,  a blank line starts a new paragraph.
 */
(function () {
  var m = String.raw;

  WDMS.registerReview({
    id: 'g6-topic1',
    grade: 6,
    assessment: 'test',
    learning: true,
    title: 'Topic 1 Test Review',
    subtitle: 'Decimals and Fractions',

    sections: [
      { id: 's1', title: 'Multiply decimals with money', lesson: '1-1', blurb: 'Price per pound times pounds.' },
      { id: 's2', title: 'Add and subtract decimals', lesson: '1-1', blurb: 'Line up the decimal points.' },
      { id: 's3', title: 'Divide whole numbers', lesson: '1-2', blurb: 'Long division with two-digit divisors.' },
      { id: 's4', title: 'Divide decimals', lesson: '1-2', blurb: 'How many times as much? Divide.' },
      { id: 's5', title: 'Find a missing side length', lesson: '1-6', blurb: 'Length = area divided by width.' },
      { id: 's6', title: 'How many groups', lesson: '1-4 and 1-6', blurb: 'Divide by a fraction to find how many fit.' },
      { id: 's7', title: 'Divide fractions', lesson: '1-5', blurb: 'Multiply by the reciprocal of the divisor.' },
      { id: 's8', title: 'Area models with mixed numbers', lesson: '1-6 and 1-7', blurb: 'Find a side, then compare a part to the whole.' },
      { id: 's9', title: 'Make a whole-number quotient', lesson: '1-5 and 1-6', blurb: 'Which divisor goes in evenly?' },
      { id: 's10', title: 'Estimate quotients', lesson: '1-6', blurb: 'Round to compatible numbers.' },
      { id: 's11', title: 'Divide mixed numbers', lesson: '1-6', blurb: 'Change to improper fractions, then divide.' }
    ],

    problems: [
      /* 1 · Multiply decimals with money (Lesson 1-1) */
      {
        id: 's1-a', section: 's1', type: 'number',
        prompt: m`Ana buys 12.5 pounds of apples at \$1.84 per pound. How much does she spend?`,
        answer: '23', prefix: '$',
        hints: [m`Multiply $12.5 \times 1.84$.`, m`$125 \times 184 = 23{,}000$. There are 3 decimal places in all.`],
        steps: [m`$125 \times 184 = 23{,}000$`, m`$1 + 2 = 3$ decimal places: $23.000$`, m`**Answer:** \$23.00 (estimate: $12 \times 2 = 24$ ✓)`]
      },
      {
        id: 's1-b', section: 's1', type: 'number',
        prompt: m`Fabric costs \$6.75 per yard. How much do 4.2 yards cost?`,
        answer: '28.35', prefix: '$',
        hints: [m`$4.2 \times 6.75$`, m`$42 \times 675 = 28{,}350$`],
        steps: [m`$42 \times 675 = 28{,}350$`, m`3 decimal places: $28.350$`, m`**Answer:** \$28.35`]
      },
      {
        id: 's1-c', section: 's1', type: 'mc',
        prompt: m`Leo buys 3.6 pounds of cheese at \$4.95 per pound. How much does he spend?`,
        options: ['\\$17.82', '\\$178.20', '\\$1.78', '\\$8.55'],
        correct: 0,
        hints: [m`Estimate first: $4 \times 5 = 20$.`, m`$36 \times 495 = 17{,}820$`],
        steps: [m`$36 \times 495 = 17{,}820$`, m`3 decimal places: $17.820$`, m`**Answer:** \$17.82 (close to the estimate of \$20)`]
      },

      /* 2 · Add and subtract decimals (Lesson 1-1) */
      {
        id: 's2-a', section: 's2', type: 'mc',
        prompt: m`Rae needs $d$ more dollars to buy a game that costs \$24.15. She has \$17.68. How much more does she need?`,
        options: [m`$d = \$6.47$`, m`$d = \$7.47$`, m`$d = \$6.53$`, m`$d = \$41.83$`],
        correct: 0,
        hints: [m`$17.68 + d = 24.15$, so $d = 24.15 - 17.68$.`, m`Line up the decimal points and regroup.`],
        steps: [m`$d = 24.15 - 17.68$`, m`$24.15 - 17.68 = 6.47$`, m`**Check:** $17.68 + 6.47 = 24.15$ ✓`]
      },
      {
        id: 's2-b', section: 's2', type: 'number',
        prompt: m`Find $14.25 - 5.14$.`,
        answer: '9.11',
        hints: [m`Line up the decimal points.`, m`Subtract hundredths, tenths, then ones.`],
        steps: [m`$14.25 - 5.14 = 9.11$`, m`**Check:** $9.11 + 5.14 = 14.25$ ✓`]
      },
      {
        id: 's2-c', section: 's2', type: 'number',
        prompt: m`Find $8.006 - 6.38$.`,
        answer: '1.626',
        hints: [m`Write 6.38 as 6.380 so both have three decimal places.`, m`$8.006 - 6.380$`],
        steps: [m`$8.006 - 6.380 = 1.626$`, m`**Check:** $1.626 + 6.380 = 8.006$ ✓`]
      },

      /* 3 · Divide whole numbers (Lesson 1-2) */
      {
        id: 's3-a', section: 's3', type: 'number',
        prompt: m`What is the value of $1{,}288 \div 23$?`,
        answer: '56',
        hints: [m`$23 \times 50 = 1{,}150$`, m`$1{,}288 - 1{,}150 = 138$. How many 23s are in 138?`],
        steps: [m`$23 \times 50 = 1{,}150$; $\;1{,}288 - 1{,}150 = 138$`, m`$23 \times 6 = 138$`, m`**Answer:** $50 + 6 = 56$`]
      },
      {
        id: 's3-b', section: 's3', type: 'number',
        prompt: m`What is the value of $4{,}896 \div 48$?`,
        answer: '102',
        hints: [m`$48 \times 100 = 4{,}800$`, m`$96 \div 48 = 2$`],
        steps: [m`$4{,}896 - 4{,}800 = 96$`, m`$96 \div 48 = 2$`, m`**Answer:** 102`]
      },
      {
        id: 's3-c', section: 's3', type: 'mc',
        prompt: m`What is the value of $1{,}408 \div 27$?`,
        options: ['52 R 4', '52', '52 R 14', '51 R 31'],
        correct: 0,
        hints: [m`$27 \times 52 = 1{,}404$`, m`What is left over?`],
        steps: [m`$27 \times 52 = 1{,}404$`, m`$1{,}408 - 1{,}404 = 4$`, m`**Answer:** 52 R 4`]
      },

      /* 4 · Divide decimals (Lesson 1-2) */
      {
        id: 's4-a', section: 's4', type: 'number',
        prompt: m`A puppy weighs 4.6 pounds. Its mother weighs 32.2 pounds. How many times as much as the puppy does the mother weigh?`,
        answer: '7',
        hints: [m`"How many times as much" means divide: $32.2 \div 4.6$.`, m`Multiply both by 10: $322 \div 46$.`],
        steps: [m`$32.2 \div 4.6 = 322 \div 46$`, m`$46 \times 7 = 322$`, m`**Answer:** 7 times as much`]
      },
      {
        id: 's4-b', section: 's4', type: 'number',
        prompt: m`Find $0.86 \div 0.004$.`,
        answer: '215',
        hints: [m`Multiply both by 1,000.`, m`$860 \div 4$`],
        steps: [m`$0.86 \times 1{,}000 = 860$ and $0.004 \times 1{,}000 = 4$`, m`$860 \div 4 = 215$`]
      },
      {
        id: 's4-c', section: 's4', type: 'number',
        prompt: m`Roger ran 13.2 miles in 1.6 hours. What was his average speed in miles per hour?`,
        answer: '8.25', unit: 'mph',
        hints: [m`$13.2 \div 1.6$. Multiply both by 10.`, m`$132 \div 16$`],
        steps: [m`$132 \div 16 = 8$ R 4`, m`$4 \div 16 = 0.25$, so the quotient is 8.25`, m`**Answer:** 8.25 miles per hour`]
      },

      /* 5 · Find a missing side length (Lesson 1-6) */
      {
        id: 's5-a', section: 's5', type: 'number',
        prompt: m`A rectangle has an area of $22\frac{1}{2}$ square feet and a width of $3\frac{3}{4}$ feet. What is its length?`,
        answer: '6', unit: 'ft',
        hints: [m`Length $=$ area $\div$ width.`, m`$\frac{45}{2} \div \frac{15}{4} = \frac{45}{2} \times \frac{4}{15}$`],
        steps: [m`$22\frac{1}{2} = \frac{45}{2}$ and $3\frac{3}{4} = \frac{15}{4}$`, m`$\frac{45}{2} \times \frac{4}{15} = \frac{180}{30} = 6$`, m`**Answer:** 6 feet`]
      },
      {
        id: 's5-b', section: 's5', type: 'number',
        prompt: m`A rectangular field has an area of $\frac{7}{8}$ square mile and a width of $\frac{1}{4}$ mile. What is its length?`,
        answer: '3 1/2', unit: 'mi',
        hints: [m`$\frac{7}{8} \div \frac{1}{4}$`, m`$\frac{7}{8} \times \frac{4}{1}$`],
        steps: [m`$\frac{7}{8} \times 4 = \frac{28}{8}$`, m`$\frac{28}{8} = 3\frac{1}{2}$`, m`**Answer:** $3\frac{1}{2}$ miles`]
      },
      {
        id: 's5-c', section: 's5', type: 'number',
        prompt: m`A rug has an area of $15\frac{3}{4}$ square feet and a length of $4\frac{1}{2}$ feet. What is its width?`,
        answer: '3 1/2', unit: 'ft',
        hints: [m`Width $=$ area $\div$ length.`, m`$\frac{63}{4} \div \frac{9}{2} = \frac{63}{4} \times \frac{2}{9}$`],
        steps: [m`$\frac{63}{4} \times \frac{2}{9} = \frac{126}{36}$`, m`$\frac{126}{36} = 3\frac{1}{2}$`, m`**Answer:** $3\frac{1}{2}$ feet`]
      },

      /* 6 · How many groups (Lessons 1-4 and 1-6) */
      {
        id: 's6-a', section: 's6', type: 'number',
        prompt: m`A store has 24 quarts of honey in $\frac{3}{8}$-quart jars. How many jars are there?`,
        answer: '64', unit: 'jars',
        hints: [m`How many $\frac{3}{8}$s are in 24? Divide: $24 \div \frac{3}{8}$.`, m`$24 \times \frac{8}{3}$`],
        steps: [m`$24 \div \frac{3}{8} = 24 \times \frac{8}{3}$`, m`$= \frac{192}{3} = 64$`, m`**Answer:** 64 jars`]
      },
      {
        id: 's6-b', section: 's6', type: 'number',
        prompt: m`A rope is 10 meters long. It is cut into pieces that are each $\frac{2}{9}$ meter long. How many pieces are there?`,
        answer: '45', unit: 'pieces',
        hints: [m`$10 \div \frac{2}{9}$`, m`$10 \times \frac{9}{2}$`],
        steps: [m`$10 \times \frac{9}{2} = \frac{90}{2}$`, m`$= 45$ pieces`]
      },
      {
        id: 's6-c', section: 's6', type: 'mc',
        prompt: m`Lia has $5\frac{1}{4}$ yards of ribbon. Each bow uses $\frac{3}{4}$ yard. How many bows can she make?`,
        options: ['7 bows', '6 bows', '4 bows', m`$3\frac{15}{16}$ bows`],
        correct: 0,
        hints: [m`$5\frac{1}{4} \div \frac{3}{4}$`, m`$\frac{21}{4} \times \frac{4}{3}$`],
        steps: [m`$5\frac{1}{4} = \frac{21}{4}$`, m`$\frac{21}{4} \times \frac{4}{3} = \frac{21}{3} = 7$`, m`**Answer:** 7 bows`]
      },

      /* 7 · Divide fractions (Lesson 1-5) */
      {
        id: 's7-a', section: 's7', type: 'number',
        prompt: m`Find $\frac{3}{4} \div \frac{5}{6}$.`,
        answer: '9/10',
        hints: [m`Multiply by the reciprocal of $\frac{5}{6}$.`, m`$\frac{3}{4} \times \frac{6}{5}$`],
        steps: [m`$\frac{3}{4} \times \frac{6}{5} = \frac{18}{20}$`, m`$= \frac{9}{10}$`]
      },
      {
        id: 's7-b', section: 's7', type: 'number',
        prompt: m`Find $\frac{9}{10} \div \frac{4}{5}$.`,
        answer: '1 1/8',
        hints: [m`$\frac{9}{10} \times \frac{5}{4}$`, m`Simplify $\frac{45}{40}$.`],
        steps: [m`$\frac{9}{10} \times \frac{5}{4} = \frac{45}{40}$`, m`$= \frac{9}{8} = 1\frac{1}{8}$`]
      },
      {
        id: 's7-c', section: 's7', type: 'number',
        prompt: m`Find $\frac{5}{6} \div \frac{1}{12}$.`,
        answer: '10',
        hints: [m`How many twelfths are in $\frac{5}{6}$?`, m`$\frac{5}{6} \times 12$`],
        steps: [m`$\frac{5}{6} = \frac{10}{12}$`, m`There are 10 twelfths in $\frac{10}{12}$.`, m`**Answer:** 10`]
      },

      /* 8 · Area models with mixed numbers (Lessons 1-6 and 1-7) */
      {
        id: 's8-a', section: 's8', type: 'parts',
        prompt: m`A rectangular patio has an area of $52\frac{1}{2}$ square feet. One side is $7\frac{1}{2}$ feet long.`,
        parts: [
          { label: 'A', prompt: 'How long is the other side?', type: 'number', answer: '7', unit: 'ft' },
          { label: 'B', prompt: m`A tiled part of the patio has an area of $22\frac{1}{2}$ square feet. What fraction of the patio is tiled?`, type: 'number', answer: '3/7' }
        ],
        hints: [m`A: $52\frac{1}{2} \div 7\frac{1}{2}$`, m`B: tiled area $\div$ whole area: $22\frac{1}{2} \div 52\frac{1}{2}$`],
        steps: [
          m`**A:** $\frac{105}{2} \div \frac{15}{2} = \frac{105}{2} \times \frac{2}{15} = 7$ feet`,
          m`**B:** $\frac{45}{2} \div \frac{105}{2} = \frac{45}{105}$`,
          m`$\frac{45}{105} = \frac{3}{7}$ of the patio is tiled.`
        ]
      },
      {
        id: 's8-b', section: 's8', type: 'parts',
        prompt: m`A rectangular poster has an area of $4\frac{1}{2}$ square feet and a width of $1\frac{1}{2}$ feet.`,
        parts: [
          { label: 'A', prompt: 'What is the height of the poster?', type: 'number', answer: '3', unit: 'ft' },
          { label: 'B', prompt: m`A photo on the poster covers $1\frac{1}{8}$ square feet. What fraction of the poster is the photo?`, type: 'number', answer: '1/4' }
        ],
        hints: [m`A: $4\frac{1}{2} \div 1\frac{1}{2}$`, m`B: $1\frac{1}{8} \div 4\frac{1}{2}$`],
        steps: [
          m`**A:** $\frac{9}{2} \div \frac{3}{2} = 3$ feet`,
          m`**B:** $\frac{9}{8} \div \frac{9}{2} = \frac{9}{8} \times \frac{2}{9} = \frac{2}{8}$`,
          m`$= \frac{1}{4}$ of the poster`
        ]
      },
      {
        id: 's8-c', section: 's8', type: 'parts',
        prompt: m`A wall is 8 feet tall and has an area of 96 square feet. A painted stripe runs along the whole length of the wall and has an area of 24 square feet.`,
        parts: [
          { label: 'A', prompt: 'How long is the wall?', type: 'number', answer: '12', unit: 'ft' },
          { label: 'B', prompt: 'How tall is the stripe?', type: 'number', answer: '2', unit: 'ft' }
        ],
        hints: [m`A: length $= 96 \div 8$`, m`B: the stripe has the same length, so its height is $24 \div 12$.`],
        steps: [m`**A:** $96 \div 8 = 12$ feet`, m`**B:** $24 \div 12 = 2$ feet`, m`The stripe is $\frac{24}{96} = \frac{1}{4}$ of the wall.`]
      },

      /* 9 · Make a whole-number quotient (Lessons 1-5 and 1-6) */
      {
        id: 's9-a', section: 's9', type: 'mc',
        prompt: m`Which value of $a$ makes $4\frac{1}{2} \div a$ equal to a whole number?`,
        options: [m`$\frac{3}{4}$`, m`$\frac{2}{3}$`, '5', '4'],
        correct: 0,
        hints: [m`$4\frac{1}{2} = \frac{9}{2}$. Try each choice.`, m`$\frac{9}{2} \div \frac{3}{4} = \frac{9}{2} \times \frac{4}{3}$`],
        steps: [m`$\frac{9}{2} \times \frac{4}{3} = \frac{36}{6} = 6$ ✓`, m`$\frac{9}{2} \div \frac{2}{3} = 6\frac{3}{4}$, $\;\frac{9}{2} \div 5 = \frac{9}{10}$, $\;\frac{9}{2} \div 4 = 1\frac{1}{8}$`, m`**Answer:** $a = \frac{3}{4}$`]
      },
      {
        id: 's9-b', section: 's9', type: 'mc',
        prompt: m`Which value of $b$ makes $6\frac{2}{3} \div b$ equal to a whole number?`,
        options: [m`$\frac{3}{4}$`, '3', m`$\frac{1}{3}$`, m`$\frac{1}{2}$`],
        correct: 2,
        hints: [m`$6\frac{2}{3} = \frac{20}{3}$.`, m`$\frac{20}{3} \div \frac{1}{3}$: how many thirds are in $\frac{20}{3}$?`],
        steps: [m`$\frac{20}{3} \div \frac{1}{3} = 20$ ✓`, m`$\frac{20}{3} \div \frac{3}{4} = 8\frac{8}{9}$, $\;\frac{20}{3} \div 3 = 2\frac{2}{9}$, $\;\frac{20}{3} \div \frac{1}{2} = 13\frac{1}{3}$`, m`**Answer:** $b = \frac{1}{3}$`]
      },
      {
        id: 's9-c', section: 's9', type: 'number',
        prompt: m`Find $2\frac{4}{5} \div \frac{7}{10}$. The answer is a whole number.`,
        answer: '4',
        hints: [m`$2\frac{4}{5} = \frac{14}{5} = \frac{28}{10}$`, m`How many $\frac{7}{10}$s are in $\frac{28}{10}$?`],
        steps: [m`$\frac{28}{10} \div \frac{7}{10} = 28 \div 7$`, m`$= 4$`]
      },

      /* 10 · Estimate quotients (Lesson 1-6) */
      {
        id: 's10-a', section: 's10', type: 'mc',
        prompt: m`Which is the best estimate for $47\frac{1}{3} \div 7\frac{7}{8}$?`,
        options: [m`About 6, because $48 \div 8 = 6$`, m`About 5, because $40 \div 8 = 5$`, m`About 7, because $49 \div 7 = 7$`, m`About 8, because $48 \div 6 = 8$`],
        correct: 0,
        hints: [m`Round $7\frac{7}{8}$ to 8.`, m`Which number near $47\frac{1}{3}$ divides evenly by 8?`],
        steps: [m`$7\frac{7}{8} \approx 8$ and $47\frac{1}{3} \approx 48$`, m`$48 \div 8 = 6$`, m`**Answer:** about 6 (the exact quotient is a little more than 6)`]
      },
      {
        id: 's10-b', section: 's10', type: 'mc',
        prompt: m`Kai estimates that $26\frac{1}{4} \div 2\frac{7}{8}$ is about 13. Is that a good estimate?`,
        options: [m`No. $2\frac{7}{8}$ is close to 3, and $27 \div 3 = 9$.`, 'Yes, because 26 ÷ 2 = 13.', 'No. It is about 20.', 'No. It is about 4.'],
        correct: 0,
        hints: [m`Is $2\frac{7}{8}$ closer to 2 or to 3?`, m`Use a number near $26\frac{1}{4}$ that divides evenly by 3.`],
        steps: [m`$2\frac{7}{8} \approx 3$`, m`$27 \div 3 = 9$`, m`**Answer:** No. It is about 9 (exact: about 9.1).`]
      },
      {
        id: 's10-c', section: 's10', type: 'number',
        prompt: m`Use compatible numbers to estimate $63\frac{5}{6} \div 8\frac{1}{9}$.`,
        answer: '8',
        hints: [m`Round $8\frac{1}{9}$ to 8.`, m`$63\frac{5}{6}$ is close to 64.`],
        steps: [m`$63\frac{5}{6} \approx 64$ and $8\frac{1}{9} \approx 8$`, m`$64 \div 8 = 8$`, m`**Answer:** about 8`]
      },

      /* 11 · Divide mixed numbers (Lesson 1-6) */
      {
        id: 's11-a', section: 's11', type: 'mc',
        prompt: m`A shelf is $22\frac{1}{2}$ inches long. Each book is $1\frac{7}{8}$ inches thick. How many books fit on the shelf?`,
        options: ['12 books', '11 books', '13 books', '42 books'],
        correct: 0,
        hints: [m`$22\frac{1}{2} \div 1\frac{7}{8}$`, m`$\frac{45}{2} \times \frac{8}{15}$`],
        steps: [m`$22\frac{1}{2} = \frac{45}{2}$ and $1\frac{7}{8} = \frac{15}{8}$`, m`$\frac{45}{2} \times \frac{8}{15} = \frac{360}{30} = 12$`, m`**Answer:** 12 books`]
      },
      {
        id: 's11-b', section: 's11', type: 'number',
        prompt: m`Otto put $12\frac{4}{9}$ pounds of supplies into crates. Each crate held $1\frac{7}{9}$ pounds. How many crates did he use?`,
        answer: '7', unit: 'crates',
        hints: [m`$12\frac{4}{9} \div 1\frac{7}{9}$`, m`$\frac{112}{9} \div \frac{16}{9} = 112 \div 16$`],
        steps: [m`$12\frac{4}{9} = \frac{112}{9}$ and $1\frac{7}{9} = \frac{16}{9}$`, m`$\frac{112}{9} \times \frac{9}{16} = \frac{112}{16} = 7$`, m`**Answer:** 7 crates`]
      },
      {
        id: 's11-c', section: 's11', type: 'number',
        prompt: m`Find $8\frac{4}{5} \div 1\frac{1}{4}$.`,
        answer: '7 1/25',
        hints: [m`$8\frac{4}{5} = \frac{44}{5}$ and $1\frac{1}{4} = \frac{5}{4}$`, m`$\frac{44}{5} \times \frac{4}{5}$`],
        steps: [m`$\frac{44}{5} \times \frac{4}{5} = \frac{176}{25}$`, m`$\frac{176}{25} = 7\frac{1}{25}$`, m`**Check:** $9 \div 1 \approx 9$, and dividing by more than 1 makes it smaller ✓`]
      }
    ],

    /* ---------------------------------------------------------------------- *
     * "Try one like it": a matching problem for each problem above.
     * ---------------------------------------------------------------------- */
    twins: {
      's1-a': {
        type: 'number',
        prompt: m`Tomatoes cost \$2.36 per pound. Ty buys 8.5 pounds. How much does he spend?`,
        answer: '20.06', prefix: '$',
        hints: [m`$8.5 \times 2.36$`, m`$85 \times 236 = 20{,}060$`],
        steps: [m`$85 \times 236 = 20{,}060$, with 3 decimal places: $20.060$`, m`**Answer:** \$20.06`]
      },
      's1-b': {
        type: 'number',
        prompt: m`Rope costs \$3.25 per meter. How much do 5.4 meters cost?`,
        answer: '17.55', prefix: '$',
        hints: [m`$5.4 \times 3.25$`, m`$54 \times 325 = 17{,}550$`],
        steps: [m`$17.550$`, m`**Answer:** \$17.55`]
      },
      's1-c': {
        type: 'mc',
        prompt: m`Mia buys 2.8 pounds of shrimp at \$6.15 per pound. How much does she spend?`,
        options: ['\\$172.20', '\\$17.22', '\\$1.72', '\\$8.95'],
        correct: 1,
        hints: [m`Estimate: $3 \times 6 = 18$.`, m`$28 \times 615 = 17{,}220$`],
        steps: [m`$17.220$`, m`**Answer:** \$17.22`]
      },
      's2-a': {
        type: 'mc',
        prompt: m`Jon needs $d$ more dollars to buy a \$63.40 jacket. He has \$48.75. How much more does he need?`,
        options: [m`$d = \$15.65$`, m`$d = \$14.75$`, m`$d = \$14.65$`, m`$d = \$112.15$`],
        correct: 2,
        hints: [m`$d = 63.40 - 48.75$`, m`Regroup carefully.`],
        steps: [m`$63.40 - 48.75 = 14.65$`, m`**Check:** $48.75 + 14.65 = 63.40$ ✓`]
      },
      's2-b': {
        type: 'number',
        prompt: m`Find $3.652 - 1.41$.`,
        answer: '2.242',
        hints: [m`Write 1.41 as 1.410.`, m`Line up the decimal points.`],
        steps: [m`$3.652 - 1.410 = 2.242$`, m`**Answer:** 2.242`]
      },
      's2-c': {
        type: 'number',
        prompt: m`Find $18.06 + 9.798$.`,
        answer: '27.858',
        hints: [m`Write 18.06 as 18.060.`, m`Line up the decimal points.`],
        steps: [m`$18.060 + 9.798 = 27.858$`, m`**Answer:** 27.858`]
      },
      's3-a': {
        type: 'number',
        prompt: m`What is the value of $1{,}632 \div 34$?`,
        answer: '48',
        hints: [m`$34 \times 50 = 1{,}700$ is too much. Try 48.`, m`$34 \times 48$`],
        steps: [m`$34 \times 48 = 1{,}632$`, m`**Answer:** 48`]
      },
      's3-b': {
        type: 'number',
        prompt: m`What is the value of $6{,}068 \div 37$?`,
        answer: '164',
        hints: [m`$37 \times 100 = 3{,}700$`, m`$6{,}068 - 3{,}700 = 2{,}368$, and $37 \times 64 = 2{,}368$`],
        steps: [m`$37 \times 164 = 6{,}068$`, m`**Answer:** 164`]
      },
      's3-c': {
        type: 'mc',
        prompt: m`Which expression has the same value as $2{,}640 \div 12$?`,
        options: [m`$2{,}873 \div 13$`, m`$3{,}080 \div 14$`, m`$3{,}314 \div 15$`, m`$3{,}526 \div 16$`],
        correct: 1,
        hints: [m`$2{,}640 \div 12 = 220$`, m`Which choice also equals 220?`],
        steps: [m`$2{,}640 \div 12 = 220$`, m`$14 \times 220 = 3{,}080$ ✓`, m`**Answer:** $3{,}080 \div 14$`]
      },
      's4-a': {
        type: 'number',
        prompt: m`A cat has a mass of 6.4 kg and a dog has a mass of 41.6 kg. How many times as much as the cat is the dog's mass?`,
        answer: '6.5',
        hints: [m`$41.6 \div 6.4$`, m`$416 \div 64$`],
        steps: [m`$416 \div 64 = 6.5$`, m`**Answer:** 6.5 times as much`]
      },
      's4-b': {
        type: 'number',
        prompt: m`Find $188.4 \div 60$.`,
        answer: '3.14',
        hints: [m`$60 \times 3 = 180$`, m`$8.4 \div 60 = 0.14$`],
        steps: [m`$188.4 \div 60 = 3.14$`, m`**Check:** $60 \times 3.14 = 188.4$ ✓`]
      },
      's4-c': {
        type: 'number',
        prompt: m`Ana ran 10.85 miles in 1.4 hours. What was her average speed in miles per hour?`,
        answer: '7.75', unit: 'mph',
        hints: [m`$10.85 \div 1.4 = 108.5 \div 14$`, m`$14 \times 7 = 98$`],
        steps: [m`$108.5 \div 14 = 7.75$`, m`**Answer:** 7.75 miles per hour`]
      },
      's5-a': {
        type: 'number',
        prompt: m`A rectangle has an area of $18\frac{2}{3}$ square yards and a width of $2\frac{1}{3}$ yards. What is its length?`,
        answer: '8', unit: 'yd',
        hints: [m`$\frac{56}{3} \div \frac{7}{3}$`, m`$56 \div 7$`],
        steps: [m`$\frac{56}{3} \times \frac{3}{7} = 8$`, m`**Answer:** 8 yards`]
      },
      's5-b': {
        type: 'number',
        prompt: m`A rectangular lot has an area of $\frac{5}{6}$ square mile and a width of $\frac{1}{3}$ mile. What is its length?`,
        answer: '2 1/2', unit: 'mi',
        hints: [m`$\frac{5}{6} \div \frac{1}{3}$`, m`$\frac{5}{6} \times 3$`],
        steps: [m`$\frac{15}{6} = 2\frac{1}{2}$`, m`**Answer:** $2\frac{1}{2}$ miles`]
      },
      's5-c': {
        type: 'number',
        prompt: m`A mat has an area of $20\frac{1}{4}$ square feet and a length of $4\frac{1}{2}$ feet. What is its width?`,
        answer: '4 1/2', unit: 'ft',
        hints: [m`$\frac{81}{4} \div \frac{9}{2}$`, m`$\frac{81}{4} \times \frac{2}{9}$`],
        steps: [m`$\frac{162}{36} = 4\frac{1}{2}$`, m`**Answer:** $4\frac{1}{2}$ feet`]
      },
      's6-a': {
        type: 'number',
        prompt: m`How many $\frac{3}{8}$-pound burgers can be made from 3 pounds of ground turkey?`,
        answer: '8', unit: 'burgers',
        hints: [m`$3 \div \frac{3}{8}$`, m`$3 \times \frac{8}{3}$`],
        steps: [m`$3 \times \frac{8}{3} = 8$`, m`**Answer:** 8 burgers`]
      },
      's6-b': {
        type: 'number',
        prompt: m`A canal is 10 miles long. It has a lock every $\frac{2}{3}$ mile. How many locks are on the canal?`,
        answer: '15', unit: 'locks',
        hints: [m`$10 \div \frac{2}{3}$`, m`$10 \times \frac{3}{2}$`],
        steps: [m`$10 \times \frac{3}{2} = 15$`, m`**Answer:** 15 locks`]
      },
      's6-c': {
        type: 'mc',
        prompt: m`A baker has $6\frac{2}{3}$ cups of flour. Each batch uses $\frac{2}{3}$ cup. How many batches can she make?`,
        options: ['9 batches', '10 batches', m`$4\frac{4}{9}$ batches`, '5 batches'],
        correct: 1,
        hints: [m`$6\frac{2}{3} = \frac{20}{3}$`, m`How many $\frac{2}{3}$s are in $\frac{20}{3}$?`],
        steps: [m`$\frac{20}{3} \div \frac{2}{3} = 20 \div 2 = 10$`, m`**Answer:** 10 batches`]
      },
      's7-a': {
        type: 'number',
        prompt: m`Find $\frac{4}{7} \div \frac{3}{4}$.`,
        answer: '16/21',
        hints: [m`$\frac{4}{7} \times \frac{4}{3}$`, m`Multiply across.`],
        steps: [m`$\frac{4}{7} \times \frac{4}{3} = \frac{16}{21}$`, m`**Answer:** $\frac{16}{21}$`]
      },
      's7-b': {
        type: 'number',
        prompt: m`Find $\frac{11}{12} \div \frac{2}{3}$.`,
        answer: '1 3/8',
        hints: [m`$\frac{11}{12} \times \frac{3}{2}$`, m`Simplify $\frac{33}{24}$.`],
        steps: [m`$\frac{33}{24} = \frac{11}{8}$`, m`$= 1\frac{3}{8}$`]
      },
      's7-c': {
        type: 'number',
        prompt: m`Find $\frac{7}{8} \div \frac{1}{16}$.`,
        answer: '14',
        hints: [m`How many sixteenths are in $\frac{7}{8}$?`, m`$\frac{7}{8} = \frac{14}{16}$`],
        steps: [m`$\frac{14}{16} \div \frac{1}{16} = 14$`, m`**Answer:** 14`]
      },
      's8-a': {
        type: 'parts',
        prompt: m`A rectangular deck has an area of $40\frac{1}{2}$ square feet. One side is $4\frac{1}{2}$ feet long.`,
        parts: [
          { label: 'A', prompt: 'How long is the other side?', type: 'number', answer: '9', unit: 'ft' },
          { label: 'B', prompt: m`A painted part of the deck has an area of $13\frac{1}{2}$ square feet. What fraction of the deck is painted?`, type: 'number', answer: '1/3' }
        ],
        hints: [m`A: $\frac{81}{2} \div \frac{9}{2}$`, m`B: $\frac{27}{2} \div \frac{81}{2}$`],
        steps: [m`**A:** $81 \div 9 = 9$ feet`, m`**B:** $\frac{27}{81} = \frac{1}{3}$`]
      },
      's8-b': {
        type: 'parts',
        prompt: m`A rectangular board has an area of 6 square feet and a width of $1\frac{1}{3}$ feet.`,
        parts: [
          { label: 'A', prompt: 'What is the length of the board?', type: 'number', answer: '4 1/2', unit: 'ft' },
          { label: 'B', prompt: m`A sign on the board covers $1\frac{1}{2}$ square feet. What fraction of the board is the sign?`, type: 'number', answer: '1/4' }
        ],
        hints: [m`A: $6 \div \frac{4}{3} = 6 \times \frac{3}{4}$`, m`B: $1\frac{1}{2} \div 6$`],
        steps: [m`**A:** $6 \times \frac{3}{4} = \frac{18}{4} = 4\frac{1}{2}$ feet`, m`**B:** $\frac{3}{2} \div 6 = \frac{3}{12} = \frac{1}{4}$`]
      },
      's8-c': {
        type: 'parts',
        prompt: m`A fence is 6 feet tall and has an area of 75 square feet. A stripe runs along its whole length and has an area of $18\frac{3}{4}$ square feet.`,
        parts: [
          { label: 'A', prompt: 'How long is the fence?', type: 'number', answer: '12.5', unit: 'ft' },
          { label: 'B', prompt: 'How tall is the stripe?', type: 'number', answer: '1 1/2', unit: 'ft' }
        ],
        hints: [m`A: $75 \div 6$`, m`B: $18\frac{3}{4} \div 12\frac{1}{2}$`],
        steps: [m`**A:** $75 \div 6 = 12\frac{1}{2}$ feet`, m`**B:** $\frac{75}{4} \div \frac{25}{2} = \frac{75}{4} \times \frac{2}{25} = \frac{3}{2} = 1\frac{1}{2}$ feet`]
      },
      's9-a': {
        type: 'mc',
        prompt: m`Which value of $a$ makes $3\frac{3}{4} \div a$ equal to a whole number?`,
        options: [m`$\frac{2}{3}$`, m`$\frac{5}{8}$`, '4', m`$\frac{1}{2}$`],
        correct: 1,
        hints: [m`$3\frac{3}{4} = \frac{15}{4}$`, m`$\frac{15}{4} \times \frac{8}{5}$`],
        steps: [m`$\frac{15}{4} \div \frac{5}{8} = \frac{120}{20} = 6$ ✓`, m`The others give $5\frac{5}{8}$, $\frac{15}{16}$, and $7\frac{1}{2}$.`]
      },
      's9-b': {
        type: 'mc',
        prompt: m`Which value of $b$ makes $7\frac{1}{2} \div b$ equal to a whole number?`,
        options: [m`$\frac{2}{3}$`, '4', m`$\frac{2}{5}$`, m`$\frac{3}{8}$`],
        correct: 3,
        hints: [m`$7\frac{1}{2} = \frac{15}{2}$`, m`$\frac{15}{2} \times \frac{8}{3}$`],
        steps: [m`$\frac{15}{2} \div \frac{3}{8} = \frac{120}{6} = 20$ ✓`, m`The others give $11\frac{1}{4}$, $1\frac{7}{8}$, and $18\frac{3}{4}$.`]
      },
      's9-c': {
        type: 'number',
        prompt: m`Find $4\frac{1}{2} \div \frac{9}{8}$. The answer is a whole number.`,
        answer: '4',
        hints: [m`$4\frac{1}{2} = \frac{9}{2}$`, m`$\frac{9}{2} \times \frac{8}{9}$`],
        steps: [m`$\frac{9}{2} \times \frac{8}{9} = \frac{8}{2} = 4$`, m`**Answer:** 4`]
      },
      's10-a': {
        type: 'mc',
        prompt: m`Which is the best estimate for $29\frac{3}{4} \div 4\frac{7}{8}$?`,
        options: [m`About 7, because $28 \div 4 = 7$`, m`About 6, because $30 \div 5 = 6$`, m`About 10, because $30 \div 3 = 10$`, m`About 5, because $25 \div 5 = 5$`],
        correct: 1,
        hints: [m`Round $4\frac{7}{8}$ to 5.`, m`$29\frac{3}{4} \approx 30$`],
        steps: [m`$30 \div 5 = 6$`, m`**Answer:** about 6`]
      },
      's10-b': {
        type: 'mc',
        prompt: m`Mia estimates that $41\frac{2}{3} \div 6\frac{1}{8}$ is about 6. Is that the best estimate?`,
        options: [m`No. $42 \div 6 = 7$, so it is about 7.`, 'Yes, it is about 6.', 'No. It is about 10.', 'No. It is about 4.'],
        correct: 0,
        hints: [m`$6\frac{1}{8} \approx 6$`, m`$41\frac{2}{3} \approx 42$`],
        steps: [m`$42 \div 6 = 7$`, m`**Answer:** No, about 7 (exact: about 6.8).`]
      },
      's10-c': {
        type: 'number',
        prompt: m`Use compatible numbers to estimate $35\frac{1}{5} \div 6\frac{7}{8}$.`,
        answer: '5',
        hints: [m`$6\frac{7}{8} \approx 7$`, m`$35\frac{1}{5} \approx 35$`],
        steps: [m`$35 \div 7 = 5$`, m`**Answer:** about 5`]
      },
      's11-a': {
        type: 'mc',
        prompt: m`Peggy practices for a total of 21 hours. Each practice is $1\frac{3}{4}$ hours. How many practices does she have?`,
        options: ['11', '12', '13', m`$36\frac{3}{4}$`],
        correct: 1,
        hints: [m`$21 \div 1\frac{3}{4}$`, m`$21 \times \frac{4}{7}$`],
        steps: [m`$21 \times \frac{4}{7} = \frac{84}{7} = 12$`, m`**Answer:** 12 practices`]
      },
      's11-b': {
        type: 'number',
        prompt: m`Hillary pours 10 cups of juice into glasses that hold $1\frac{2}{3}$ cups each. How many glasses does she fill?`,
        answer: '6', unit: 'glasses',
        hints: [m`$10 \div \frac{5}{3}$`, m`$10 \times \frac{3}{5}$`],
        steps: [m`$10 \times \frac{3}{5} = 6$`, m`**Answer:** 6 glasses`]
      },
      's11-c': {
        type: 'number',
        prompt: m`Find $3\frac{1}{2} \div 2\frac{1}{4}$.`,
        answer: '1 5/9',
        hints: [m`$\frac{7}{2} \div \frac{9}{4}$`, m`$\frac{7}{2} \times \frac{4}{9}$`],
        steps: [m`$\frac{28}{18} = \frac{14}{9}$`, m`$= 1\frac{5}{9}$`]
      }
    }
  });
})();
