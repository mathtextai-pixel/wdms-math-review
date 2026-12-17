/*
 * Grade 6 · Topic 3 Mid-Topic Quiz Review — Exponents, GCF and LCM, Numerical Expressions (Lessons 3-1 to 3-3)
 *
 * The sections follow the 8 question types on the Topic 3 Mid-Topic Assessment, in order.
 * The problems come from Lessons 3-1 to 3-3 (not from the quiz itself), and none repeat
 * the Topic 3 Test review or either Topic 3 Jeopardy game. Prime factorization is left out on purpose.
 *
 * Text rules:  $...$ is math,  \$ is a dollar sign,  **bold**,  a blank line starts a new paragraph.
 */
(function () {
  var m = String.raw;

  WDMS.registerReview({
    id: 'g6-topic3-mid',
    grade: 6,
    assessment: 'quiz',
    learning: true,
    title: 'Topic 3 Mid-Topic Quiz Review',
    subtitle: 'Exponents, GCF and LCM, and Numerical Expressions',

    sections: [
      { id: 's1', title: 'Base and exponent', lesson: '3-1', blurb: 'The exponent tells how many times the base is a factor.' },
      { id: 's2', title: 'Find the GCF', lesson: '3-2', blurb: 'The greatest number that divides both numbers.' },
      { id: 's3', title: 'Which pair has this GCF?', lesson: '3-2', blurb: 'Test each pair of numbers.' },
      { id: 's4', title: 'Find the LCM', lesson: '3-2', blurb: 'The least number that both numbers divide into.' },
      { id: 's5', title: 'Order of operations', lesson: '3-3', blurb: 'Grouping symbols, exponents, multiply and divide, add and subtract.' },
      { id: 's6', title: 'Powers of decimals and fractions', lesson: '3-1', blurb: 'Write the factors out, then multiply.' },
      { id: 's7', title: 'Write and evaluate an expression', lesson: '3-3', blurb: 'Turn a money story into one expression.' },
      { id: 's8', title: 'GCF and LCM word problems', lesson: '3-2', blurb: 'Decide which one the story needs.' }
    ],

    problems: [
      /* ------------------------------------------------------------------ *
       * 1 · Base and exponent (Lesson 3-1)
       * ------------------------------------------------------------------ */
      {
        id: 's1-a', section: 's1', type: 'mc',
        prompt: m`In $4^3$, what does the exponent 3 tell you?`,
        options: [
          'Use 4 as a factor 3 times.',
          'Multiply 4 by 3.',
          'Add 4 three times.',
          'Use 3 as a factor 4 times.'
        ],
        correct: 0,
        hints: [
          m`The big number is the base. The small raised number is the exponent.`,
          m`The exponent counts how many times the base is multiplied by itself.`
        ],
        steps: [
          m`The base is 4 and the exponent is 3.`,
          m`$4^3 = 4 \times 4 \times 4$: the base is used as a factor 3 times.`,
          m`**Answer:** Use 4 as a factor 3 times. (It is **not** $4 \times 3$.)`
        ]
      },
      {
        id: 's1-b', section: 's1', type: 'parts',
        prompt: m`Write $6 \times 6 \times 6 \times 6$ as a power.`,
        parts: [
          { label: 'A', prompt: 'What is the base?', type: 'number', answer: '6' },
          { label: 'B', prompt: 'What is the exponent?', type: 'number', answer: '4' }
        ],
        hints: [
          m`The base is the number being multiplied.`,
          m`Count how many 6s there are.`
        ],
        steps: [
          m`The factor that repeats is 6, so the base is 6.`,
          m`There are four 6s, so the exponent is 4.`,
          m`**Answer:** $6^4$`
        ]
      },
      {
        id: 's1-c', section: 's1', type: 'number',
        prompt: m`Evaluate $4^3$.`,
        answer: '64',
        hints: [
          m`$4^3 = 4 \times 4 \times 4$`,
          m`$4 \times 4 = 16$. Now multiply by 4 again.`
        ],
        steps: [
          m`$4^3 = 4 \times 4 \times 4$`,
          m`$4 \times 4 = 16$, and $16 \times 4 = 64$`,
          m`**Answer:** 64`
        ]
      },
      {
        id: 's1-d', section: 's1', type: 'mc',
        prompt: m`Which expression is equal to $5^3$?`,
        options: [m`$5 \times 5 \times 5$`, m`$5 \times 3$`, m`$3 \times 3 \times 3 \times 3 \times 3$`, m`$5 + 5 + 5$`],
        correct: 0,
        hints: [
          m`The base is 5. The exponent is 3.`,
          m`Use the base as a factor as many times as the exponent says.`
        ],
        steps: [
          m`$5^3$ means 5 used as a factor 3 times.`,
          m`$5 \times 5 \times 5 = 125$. ($5 \times 3$ and $5 + 5 + 5$ are only 15.)`,
          m`**Answer:** $5 \times 5 \times 5$`
        ]
      },

      /* ------------------------------------------------------------------ *
       * 2 · Find the GCF (Lesson 3-2)
       * ------------------------------------------------------------------ */
      {
        id: 's2-a', section: 's2', type: 'number',
        prompt: m`What is the greatest common factor (GCF) of 18 and 30?`,
        answer: '6',
        hints: [
          m`List the factors of 18: 1, 2, 3, 6, 9, 18.`,
          m`Which of those also divide 30?`
        ],
        steps: [
          m`Factors of 18: 1, 2, 3, 6, 9, 18`,
          m`Factors of 30: 1, 2, 3, 5, 6, 10, 15, 30`,
          m`Common factors: 1, 2, 3, 6. The greatest is 6.`,
          m`**Answer:** 6`
        ]
      },
      {
        id: 's2-b', section: 's2', type: 'number',
        prompt: m`What is the GCF of 36 and 54?`,
        answer: '18',
        hints: [
          m`Both numbers are even, and both are multiples of 9.`,
          m`Is 18 a factor of both?`
        ],
        steps: [
          m`$36 = 18 \times 2$ and $54 = 18 \times 3$`,
          m`2 and 3 share no factor except 1, so 18 is the greatest.`,
          m`**Answer:** 18`
        ]
      },
      {
        id: 's2-c', section: 's2', type: 'number',
        prompt: m`What is the GCF of 27 and 45?`,
        answer: '9',
        hints: [
          m`Factors of 27: 1, 3, 9, 27.`,
          m`Which of those divide 45?`
        ],
        steps: [
          m`Factors of 27: 1, 3, 9, 27`,
          m`$45 \div 9 = 5$, but $45 \div 27$ is not a whole number.`,
          m`**Answer:** 9`
        ]
      },
      {
        id: 's2-d', section: 's2', type: 'mc',
        prompt: m`Which expression uses the GCF and the Distributive Property to rewrite $24 + 40$?`,
        options: [m`$8(3 + 5)$`, m`$4(6 + 10)$`, m`$2(12 + 20)$`, m`$8(3 + 40)$`],
        correct: 0,
        hints: [
          m`First find the GCF of 24 and 40.`,
          m`Divide **both** numbers by the GCF.`
        ],
        steps: [
          m`The GCF of 24 and 40 is 8.`,
          m`$24 = 8 \times 3$ and $40 = 8 \times 5$`,
          m`$24 + 40 = 8(3 + 5)$. ($4(6 + 10)$ and $2(12 + 20)$ are true, but 4 and 2 are not the GCF.)`,
          m`**Answer:** $8(3 + 5)$`
        ]
      },

      /* ------------------------------------------------------------------ *
       * 3 · Which pair has this GCF? (Lesson 3-2)
       * ------------------------------------------------------------------ */
      {
        id: 's3-a', section: 's3', type: 'mc',
        prompt: m`Which pair of numbers has a GCF of 6?`,
        options: ['12 and 20', '18 and 24', '6 and 15', '30 and 45'],
        correct: 1,
        hints: [
          m`6 must divide both numbers.`,
          m`Then check that no greater number divides both.`
        ],
        steps: [
          m`12 and 20: GCF 4. $\;$ 6 and 15: GCF 3. $\;$ 30 and 45: GCF 15.`,
          m`18 and 24: $18 = 6 \times 3$, $24 = 6 \times 4$, and 3 and 4 share only 1.`,
          m`**Answer:** 18 and 24`
        ]
      },
      {
        id: 's3-b', section: 's3', type: 'multi',
        prompt: m`Select **all** the pairs of numbers that have a GCF of 4.`,
        options: ['8 and 12', '16 and 20', '12 and 24', '4 and 10', '20 and 28'],
        correct: [0, 1, 4],
        hints: [
          m`First check that 4 divides both numbers.`,
          m`Then check that no greater number divides both. For 12 and 24, does 12 divide both?`
        ],
        steps: [
          m`8 and 12: GCF 4 ✓ $\;$ 16 and 20: GCF 4 ✓ $\;$ 20 and 28: GCF 4 ✓`,
          m`12 and 24: GCF 12 ✗ $\;$ 4 and 10: GCF 2 ✗ (4 does not divide 10)`,
          m`**Answer:** 8 and 12, 16 and 20, 20 and 28`
        ]
      },
      {
        id: 's3-c', section: 's3', type: 'mc',
        prompt: m`Which pair of numbers has a GCF of 1?`,
        options: ['9 and 16', '9 and 15', '14 and 21', '10 and 25'],
        correct: 0,
        hints: [
          m`A GCF of 1 means the numbers share no factor except 1.`,
          m`Look for a common factor such as 3, 5, or 7 in each pair.`
        ],
        steps: [
          m`9 and 15 share 3. 14 and 21 share 7. 10 and 25 share 5.`,
          m`9 has factors 1, 3, 9. 16 has factors 1, 2, 4, 8, 16. Only 1 is shared.`,
          m`**Answer:** 9 and 16`
        ]
      },

      /* ------------------------------------------------------------------ *
       * 4 · Find the LCM (Lesson 3-2)
       * ------------------------------------------------------------------ */
      {
        id: 's4-a', section: 's4', type: 'number',
        prompt: m`What is the least common multiple (LCM) of 8 and 10?`,
        answer: '40',
        hints: [
          m`List multiples of 10: 10, 20, 30, 40, …`,
          m`Which is the first one that 8 also divides?`
        ],
        steps: [
          m`Multiples of 10: 10, 20, 30, 40, 50, …`,
          m`$10 \div 8$, $20 \div 8$, $30 \div 8$ are not whole numbers. $40 \div 8 = 5$ ✓`,
          m`**Answer:** 40`
        ]
      },
      {
        id: 's4-b', section: 's4', type: 'number',
        prompt: m`What is the LCM of 9 and 15?`,
        answer: '45',
        hints: [
          m`List multiples of 15: 15, 30, 45, …`,
          m`Which is the first one that 9 also divides?`
        ],
        steps: [
          m`Multiples of 15: 15, 30, 45, …`,
          m`$45 \div 9 = 5$ ✓`,
          m`**Answer:** 45`
        ]
      },
      {
        id: 's4-c', section: 's4', type: 'number',
        prompt: m`What is the LCM of 5 and 7?`,
        answer: '35',
        hints: [
          m`5 and 7 share no factor except 1.`,
          m`When two numbers share no factor except 1, their LCM is their product.`
        ],
        steps: [
          m`Multiples of 7: 7, 14, 21, 28, 35, …`,
          m`35 is the first one that 5 also divides: $5 \times 7 = 35$.`,
          m`**Answer:** 35`
        ]
      },
      {
        id: 's4-d', section: 's4', type: 'mc',
        prompt: m`Which pair of numbers has an LCM of 24?`,
        options: ['6 and 8', '4 and 6', '3 and 12', '2 and 12'],
        correct: 0,
        hints: [
          m`24 must be a multiple of both numbers.`,
          m`Check that no smaller number is a multiple of both.`
        ],
        steps: [
          m`4 and 6: LCM 12. $\;$ 3 and 12: LCM 12. $\;$ 2 and 12: LCM 12.`,
          m`6 and 8: multiples of 8 are 8, 16, 24. The first one 6 divides is 24.`,
          m`**Answer:** 6 and 8`
        ]
      },

      /* ------------------------------------------------------------------ *
       * 5 · Order of operations (Lesson 3-3)
       * ------------------------------------------------------------------ */
      {
        id: 's5-a', section: 's5', type: 'number',
        prompt: m`Evaluate. $$4^2 \times 3 - 18 \div (7 - 4)$$`,
        answer: '42',
        hints: [
          m`Parentheses first: $7 - 4$. Then the exponent: $4^2$.`,
          m`Then multiply and divide from left to right, then subtract.`
        ],
        steps: [
          m`Parentheses: $7 - 4 = 3$ $\;\to\;$ $4^2 \times 3 - 18 \div 3$`,
          m`Exponent: $4^2 = 16$ $\;\to\;$ $16 \times 3 - 18 \div 3$`,
          m`Multiply and divide: $48 - 6$`,
          m`**Answer:** 42`
        ]
      },
      {
        id: 's5-b', section: 's5', type: 'number',
        prompt: m`Evaluate. $$[30 - (2 + 4) \times 3] \div 2^2$$`,
        answer: '3',
        hints: [
          m`Work from the inside out: parentheses, then the rest of the brackets.`,
          m`Inside the brackets, multiply before you subtract.`
        ],
        steps: [
          m`Parentheses: $2 + 4 = 6$ $\;\to\;$ $[30 - 6 \times 3] \div 2^2$`,
          m`Brackets: $30 - 18 = 12$ $\;\to\;$ $12 \div 2^2$`,
          m`Exponent: $2^2 = 4$, so $12 \div 4 = 3$`,
          m`**Answer:** 3`
        ]
      },
      {
        id: 's5-c', section: 's5', type: 'number',
        prompt: m`Evaluate. $$5 + 2^3 \times (9 - 6.5)$$`,
        answer: '25',
        hints: [
          m`Parentheses first: $9 - 6.5$.`,
          m`Then $2^3$, then multiply, then add.`
        ],
        steps: [
          m`Parentheses: $9 - 6.5 = 2.5$`,
          m`Exponent: $2^3 = 8$ $\;\to\;$ $5 + 8 \times 2.5$`,
          m`Multiply: $8 \times 2.5 = 20$, then $5 + 20 = 25$`,
          m`**Answer:** 25`
        ]
      },
      {
        id: 's5-d', section: 's5', type: 'mc',
        prompt: m`Lia evaluated $12 - 2 \times 3 + 4^2$ and got 46. What was her mistake?`,
        options: [
          'She subtracted before she multiplied. The correct value is 22.',
          'She used the exponent wrong. The correct value is 14.',
          'She added before she subtracted. The correct value is 2.',
          'She made no mistake. The value is 46.'
        ],
        correct: 0,
        hints: [
          m`What did Lia do to get 46? Try $(12 - 2) \times 3 + 16$.`,
          m`Multiplication comes before subtraction.`
        ],
        steps: [
          m`Lia did $(12 - 2) \times 3 + 16 = 30 + 16 = 46$: she subtracted first.`,
          m`Correct: $4^2 = 16$ and $2 \times 3 = 6$, so $12 - 6 + 16$`,
          m`$12 - 6 = 6$, and $6 + 16 = 22$`,
          m`**Answer:** She subtracted before multiplying. The value is 22.`
        ]
      },

      /* ------------------------------------------------------------------ *
       * 6 · Powers of decimals and fractions (Lesson 3-1)
       * ------------------------------------------------------------------ */
      {
        id: 's6-a', section: 's6', type: 'multi',
        prompt: m`Select **all** the expressions that are equal to $(0.5)^3$.`,
        options: [m`$0.125$`, m`$1.5$`, m`$0.5 \times 0.5 \times 0.5$`, m`$0.25 \times 0.5$`, m`$0.15$`],
        correct: [0, 2, 3],
        hints: [
          m`$(0.5)^3$ means $0.5 \times 0.5 \times 0.5$, not $0.5 \times 3$.`,
          m`$0.5 \times 0.5 = 0.25$`
        ],
        steps: [
          m`$(0.5)^3 = 0.5 \times 0.5 \times 0.5$ ✓`,
          m`$0.5 \times 0.5 = 0.25$, so it also equals $0.25 \times 0.5$ ✓`,
          m`$0.25 \times 0.5 = 0.125$ ✓. ($1.5$ is $0.5 \times 3$, a common mistake.)`,
          m`**Answer:** $0.125$, $\;0.5 \times 0.5 \times 0.5$, and $0.25 \times 0.5$`
        ]
      },
      {
        id: 's6-b', section: 's6', type: 'number',
        prompt: m`Evaluate $(1.2)^2$.`,
        answer: '1.44',
        hints: [
          m`$(1.2)^2 = 1.2 \times 1.2$`,
          m`$12 \times 12 = 144$. How many decimal places?`
        ],
        steps: [
          m`$(1.2)^2 = 1.2 \times 1.2$`,
          m`$12 \times 12 = 144$, and there are 2 decimal places in all.`,
          m`**Answer:** $1.44$`
        ]
      },
      {
        id: 's6-c', section: 's6', type: 'number',
        prompt: m`Evaluate $\left(\frac{3}{4}\right)^2$.`,
        answer: '9/16',
        hints: [
          m`$\left(\frac{3}{4}\right)^2 = \frac{3}{4} \times \frac{3}{4}$`,
          m`Multiply the numerators, then the denominators.`
        ],
        steps: [
          m`$\frac{3}{4} \times \frac{3}{4}$`,
          m`$\frac{3 \times 3}{4 \times 4} = \frac{9}{16}$`,
          m`**Answer:** $\frac{9}{16}$`
        ]
      },
      {
        id: 's6-d', section: 's6', type: 'mc',
        prompt: m`Which is greater: $(0.3)^2$ or $0.3 \times 2$?`,
        options: [
          m`$0.3 \times 2$, because it equals 0.6 and $(0.3)^2$ equals 0.09`,
          m`$(0.3)^2$, because exponents make numbers bigger`,
          m`They are equal, because both use 0.3 and 2`,
          m`$(0.3)^2$, because it equals 0.9`
        ],
        correct: 0,
        hints: [
          m`$(0.3)^2 = 0.3 \times 0.3$`,
          m`Multiplying by a number less than 1 makes the product smaller.`
        ],
        steps: [
          m`$(0.3)^2 = 0.3 \times 0.3 = 0.09$`,
          m`$0.3 \times 2 = 0.6$`,
          m`$0.6 > 0.09$`,
          m`**Answer:** $0.3 \times 2$ is greater.`
        ]
      },

      /* ------------------------------------------------------------------ *
       * 7 · Write and evaluate an expression (Lesson 3-3)
       * ------------------------------------------------------------------ */
      {
        id: 's7-a', section: 's7', type: 'parts',
        prompt: m`A snack stand sells pretzels and lemonade. Kim buys 4 pretzels and 6 lemonades.`,
        table: { headers: ['Item', 'Price'], rows: [['Pretzel', m`\$2.50`], ['Lemonade', m`\$1.75`]] },
        parts: [
          { label: 'A', prompt: 'Which expression shows how much Kim spends?', type: 'mc',
            options: [m`$4 \times 2.50 + 6 \times 1.75$`, m`$(4 + 6) \times (2.50 + 1.75)$`, m`$4 + 2.50 \times 6 + 1.75$`, m`$4 \times 1.75 + 6 \times 2.50$`], correct: 0 },
          { label: 'B', prompt: 'How much does Kim spend?', type: 'number', answer: '20.50', prefix: '$' }
        ],
        hints: [
          m`Pretzels: 4 at \$2.50. Lemonades: 6 at \$1.75.`,
          m`Multiply each number of items by its price, then add.`
        ],
        steps: [
          m`**A:** $4 \times 2.50 + 6 \times 1.75$`,
          m`**B:** $4 \times 2.50 = 10$ and $6 \times 1.75 = 10.50$`,
          m`$10 + 10.50 = 20.50$, so Kim spends \$20.50.`
        ]
      },
      {
        id: 's7-b', section: 's7', type: 'number',
        prompt: m`Movie tickets cost \$9 for adults. Kids pay half the adult price. A family buys 2 adult tickets and 3 kid tickets. How much do they pay?`,
        answer: '31.50', prefix: '$',
        hints: [
          m`A kid ticket costs $9 \div 2$.`,
          m`$2 \times 9 + 3 \times (9 \div 2)$`
        ],
        steps: [
          m`Kid ticket: $9 \div 2 = 4.50$`,
          m`$2 \times 9 + 3 \times 4.50 = 18 + 13.50$`,
          m`**Answer:** \$31.50`
        ]
      },
      {
        id: 's7-c', section: 's7', type: 'number',
        prompt: m`Rae had \$50. She bought 3 books for \$8.25 each and a bookmark for \$1.50. How much money does she have left?`,
        answer: '23.75', prefix: '$',
        hints: [
          m`Find what she spent: $3 \times 8.25 + 1.50$.`,
          m`Subtract that from 50: $50 - (3 \times 8.25 + 1.50)$.`
        ],
        steps: [
          m`$50 - (3 \times 8.25 + 1.50)$`,
          m`$3 \times 8.25 = 24.75$, and $24.75 + 1.50 = 26.25$`,
          m`$50 - 26.25 = 23.75$`,
          m`**Answer:** \$23.75`
        ]
      },
      {
        id: 's7-d', section: 's7', type: 'mc',
        prompt: m`Fair tickets cost \$12 each. Five friends buy 5 tickets and pay a \$15 parking fee. They share the total cost equally. Which expression shows each friend's share?`,
        options: [m`$(5 \times 12 + 15) \div 5$`, m`$5 \times 12 + 15 \div 5$`, m`$(12 + 15) \div 5$`, m`$5 \times (12 + 15) \div 5$`],
        correct: 0,
        hints: [
          m`First find the total cost: tickets plus parking.`,
          m`Use parentheses so the **whole** total is divided by 5.`
        ],
        steps: [
          m`Total: $5 \times 12 + 15$`,
          m`Each share: $(5 \times 12 + 15) \div 5 = 75 \div 5 = 15$`,
          m`Without parentheses, only the 15 would be divided by 5.`,
          m`**Answer:** $(5 \times 12 + 15) \div 5$ (each pays \$15)`
        ]
      },

      /* ------------------------------------------------------------------ *
       * 8 · GCF and LCM word problems (Lesson 3-2)
       * ------------------------------------------------------------------ */
      {
        id: 's8-a', section: 's8', type: 'number',
        prompt: m`Mia counts by 6s and Leo counts by 8s. They both start at 0. What is the smallest number greater than 0 that they both say?`,
        answer: '24',
        hints: [
          m`They say the multiples of 6 and the multiples of 8.`,
          m`You need the **least common multiple** of 6 and 8.`
        ],
        steps: [
          m`Mia: 6, 12, 18, 24, … $\;$ Leo: 8, 16, 24, …`,
          m`The first number on both lists is 24.`,
          m`**Answer:** 24`
        ]
      },
      {
        id: 's8-b', section: 's8', type: 'number',
        prompt: m`Juice boxes come in packs of 6. Granola bars come in packs of 9. What is the least number of each you can buy to have the same number of juice boxes and granola bars?`,
        answer: '18',
        hints: [
          m`You can buy 6, 12, 18, … juice boxes and 9, 18, … bars.`,
          m`Find the LCM of 6 and 9.`
        ],
        steps: [
          m`Multiples of 6: 6, 12, 18 $\;$ Multiples of 9: 9, 18`,
          m`LCM = 18 (3 packs of juice and 2 packs of bars)`,
          m`**Answer:** 18 of each`
        ]
      },
      {
        id: 's8-c', section: 's8', type: 'number',
        prompt: m`One bus leaves the station every 15 minutes. Another leaves every 20 minutes. Both leave at 8:00 AM. How many minutes later will they next leave at the same time?`,
        answer: '60', unit: 'minutes',
        hints: [
          m`The buses line up again at a common multiple of 15 and 20.`,
          m`Find the LCM of 15 and 20.`
        ],
        steps: [
          m`Multiples of 20: 20, 40, 60`,
          m`$60 \div 15 = 4$ ✓, so the LCM is 60.`,
          m`**Answer:** 60 minutes (at 9:00 AM)`
        ]
      },
      {
        id: 's8-d', section: 's8', type: 'number',
        prompt: m`A teacher has 24 pencils and 40 erasers. She wants to make identical supply kits and use all of them. What is the greatest number of kits she can make?`,
        answer: '8', unit: 'kits',
        hints: [
          m`The number of kits must divide both 24 and 40.`,
          m`You need the **greatest common factor**.`
        ],
        steps: [
          m`Factors of 24: 1, 2, 3, 4, 6, 8, 12, 24`,
          m`The greatest one that divides 40 is 8.`,
          m`**Answer:** 8 kits (each with 3 pencils and 5 erasers)`
        ]
      }
    ],

    /* ---------------------------------------------------------------------- *
     * "Try one like it": a matching problem for each problem above.
     * ---------------------------------------------------------------------- */
    twins: {
      's1-a': {
        type: 'mc',
        prompt: m`In $7^2$, which number is the base?`,
        options: ['7', '2', '14', '49'],
        correct: 0,
        hints: [m`The base is the big number on the line.`, m`The small raised number is the exponent.`],
        steps: [m`In $7^2$, 7 is the base and 2 is the exponent.`, m`**Answer:** 7`]
      },
      's1-b': {
        type: 'parts',
        prompt: m`Write $9 \times 9 \times 9$ as a power.`,
        parts: [
          { label: 'A', prompt: 'What is the base?', type: 'number', answer: '9' },
          { label: 'B', prompt: 'What is the exponent?', type: 'number', answer: '3' }
        ],
        hints: [m`Which number repeats?`, m`How many times?`],
        steps: [m`9 is used as a factor 3 times.`, m`**Answer:** $9^3$`]
      },
      's1-c': {
        type: 'number',
        prompt: m`Evaluate $10^4$.`,
        answer: '10000',
        hints: [m`$10 \times 10 \times 10 \times 10$`, m`A power of 10 is 1 followed by that many zeros.`],
        steps: [m`$10^4 = 10 \times 10 \times 10 \times 10$`, m`**Answer:** 10,000`]
      },
      's1-d': {
        type: 'mc',
        prompt: m`Which expression is equal to $2^6$?`,
        options: [m`$2 \times 2 \times 2 \times 2 \times 2 \times 2$`, m`$2 \times 6$`, m`$6 \times 6$`, m`$6^2$`],
        correct: 0,
        hints: [m`The base is 2.`, m`Use 2 as a factor 6 times.`],
        steps: [m`$2^6$ means six 2s multiplied: 64.`, m`**Answer:** $2 \times 2 \times 2 \times 2 \times 2 \times 2$`]
      },
      's2-a': {
        type: 'number',
        prompt: m`What is the GCF of 20 and 32?`,
        answer: '4',
        hints: [m`Factors of 20: 1, 2, 4, 5, 10, 20.`, m`Which of those divide 32?`],
        steps: [m`Common factors: 1, 2, 4`, m`**Answer:** 4`]
      },
      's2-b': {
        type: 'number',
        prompt: m`What is the GCF of 42 and 70?`,
        answer: '14',
        hints: [m`Both are multiples of 7 and of 2.`, m`Try 14.`],
        steps: [m`$42 = 14 \times 3$ and $70 = 14 \times 5$`, m`3 and 5 share only 1. **Answer:** 14`]
      },
      's2-c': {
        type: 'number',
        prompt: m`What is the GCF of 24 and 60?`,
        answer: '12',
        hints: [m`Factors of 24: 1, 2, 3, 4, 6, 8, 12, 24.`, m`Which is the greatest that divides 60?`],
        steps: [m`$60 \div 24$ is not whole, but $60 \div 12 = 5$.`, m`**Answer:** 12`]
      },
      's2-d': {
        type: 'mc',
        prompt: m`Which expression uses the GCF and the Distributive Property to rewrite $30 + 45$?`,
        options: [m`$15(2 + 3)$`, m`$5(6 + 9)$`, m`$3(10 + 15)$`, m`$15(2 + 45)$`],
        correct: 0,
        hints: [m`The GCF of 30 and 45 is 15.`, m`Divide both numbers by 15.`],
        steps: [m`$30 = 15 \times 2$, $45 = 15 \times 3$`, m`**Answer:** $15(2 + 3)$`]
      },
      's3-a': {
        type: 'mc',
        prompt: m`Which pair of numbers has a GCF of 9?`,
        options: ['18 and 27', '9 and 12', '36 and 54', '45 and 60'],
        correct: 0,
        hints: [m`9 must divide both.`, m`No greater number can divide both.`],
        steps: [m`9 and 12: GCF 3. 36 and 54: GCF 18. 45 and 60: GCF 15.`, m`18 and 27: GCF 9. **Answer:** 18 and 27`]
      },
      's3-b': {
        type: 'multi',
        prompt: m`Select **all** the pairs of numbers that have a GCF of 5.`,
        options: ['10 and 15', '25 and 30', '20 and 40', '5 and 12', '35 and 45'],
        correct: [0, 1, 4],
        hints: [m`5 must divide both numbers.`, m`For 20 and 40, does 20 divide both?`],
        steps: [m`10 and 15 ✓, 25 and 30 ✓, 35 and 45 ✓`, m`20 and 40: GCF 20. 5 and 12: GCF 1.`]
      },
      's3-c': {
        type: 'mc',
        prompt: m`Which pair of numbers has a GCF of 1?`,
        options: ['8 and 15', '8 and 14', '15 and 25', '12 and 21'],
        correct: 0,
        hints: [m`Look for a shared factor like 2, 3, or 5.`, m`8 is $2 \times 2 \times 2$. 15 is $3 \times 5$.`],
        steps: [m`8 and 14 share 2. 15 and 25 share 5. 12 and 21 share 3.`, m`**Answer:** 8 and 15`]
      },
      's4-a': {
        type: 'number',
        prompt: m`What is the LCM of 6 and 10?`,
        answer: '30',
        hints: [m`Multiples of 10: 10, 20, 30, …`, m`Which one does 6 divide?`],
        steps: [m`$30 \div 6 = 5$ ✓`, m`**Answer:** 30`]
      },
      's4-b': {
        type: 'number',
        prompt: m`What is the LCM of 12 and 18?`,
        answer: '36',
        hints: [m`Multiples of 18: 18, 36, …`, m`Does 12 divide 36?`],
        steps: [m`$18 \div 12$ is not whole. $36 \div 12 = 3$ ✓`, m`**Answer:** 36`]
      },
      's4-c': {
        type: 'number',
        prompt: m`What is the LCM of 4 and 7?`,
        answer: '28',
        hints: [m`4 and 7 share no factor except 1.`, m`Multiply them.`],
        steps: [m`$4 \times 7 = 28$`, m`**Answer:** 28`]
      },
      's4-d': {
        type: 'mc',
        prompt: m`Which pair of numbers has an LCM of 30?`,
        options: ['6 and 10', '3 and 15', '10 and 20', '5 and 15'],
        correct: 0,
        hints: [m`30 must be a multiple of both.`, m`No smaller number can be a multiple of both.`],
        steps: [m`3 and 15: LCM 15. 10 and 20: LCM 20. 5 and 15: LCM 15.`, m`6 and 10: LCM 30. **Answer:** 6 and 10`]
      },
      's5-a': {
        type: 'number',
        prompt: m`Evaluate. $$3^3 - 20 \div (6 - 1) \times 2$$`,
        answer: '19',
        hints: [m`Parentheses, then exponent.`, m`Divide and multiply from left to right, then subtract.`],
        steps: [m`$6 - 1 = 5$ and $3^3 = 27$ $\;\to\;$ $27 - 20 \div 5 \times 2$`, m`$20 \div 5 = 4$, $4 \times 2 = 8$`, m`$27 - 8 = 19$`]
      },
      's5-b': {
        type: 'number',
        prompt: m`Evaluate. $$[40 - (3 + 2) \times 4] \div 2^2$$`,
        answer: '5',
        hints: [m`Parentheses first, then inside the brackets.`, m`Multiply before subtracting.`],
        steps: [m`$3 + 2 = 5$, $5 \times 4 = 20$, $40 - 20 = 20$`, m`$20 \div 2^2 = 20 \div 4 = 5$`]
      },
      's5-c': {
        type: 'number',
        prompt: m`Evaluate. $$6 + 3^2 \times (8.5 - 7)$$`,
        answer: '19.5',
        hints: [m`$8.5 - 7$ first.`, m`Then $3^2$, multiply, add.`],
        steps: [m`$8.5 - 7 = 1.5$ and $3^2 = 9$`, m`$9 \times 1.5 = 13.5$`, m`$6 + 13.5 = 19.5$`]
      },
      's5-d': {
        type: 'mc',
        prompt: m`Max evaluated $20 - 4 \times 2 + 3^2$ and got 41. What was his mistake?`,
        options: [
          'He subtracted before he multiplied. The correct value is 21.',
          'He used the exponent wrong. The correct value is 18.',
          'He added before he subtracted. The correct value is 3.',
          'He made no mistake. The value is 41.'
        ],
        correct: 0,
        hints: [m`Try $(20 - 4) \times 2 + 9$.`, m`Multiply before you subtract.`],
        steps: [m`Max did $(20 - 4) \times 2 + 9 = 41$.`, m`Correct: $20 - 8 + 9 = 21$`]
      },
      's6-a': {
        type: 'multi',
        prompt: m`Select **all** the expressions that are equal to $(0.4)^2$.`,
        options: [m`$0.16$`, m`$0.8$`, m`$0.4 \times 0.4$`, m`$0.08 \times 2$`, m`$1.6$`],
        correct: [0, 2, 3],
        hints: [m`$(0.4)^2 = 0.4 \times 0.4$`, m`$0.4 \times 0.4 = 0.16$`],
        steps: [m`$0.4 \times 0.4 = 0.16$ ✓ and $0.08 \times 2 = 0.16$ ✓`, m`$0.8$ is $0.4 \times 2$, a common mistake.`]
      },
      's6-b': {
        type: 'number',
        prompt: m`Evaluate $(0.6)^2$.`,
        answer: '0.36',
        hints: [m`$0.6 \times 0.6$`, m`$6 \times 6 = 36$, with 2 decimal places.`],
        steps: [m`$0.6 \times 0.6 = 0.36$`, m`**Answer:** $0.36$`]
      },
      's6-c': {
        type: 'number',
        prompt: m`Evaluate $\left(\frac{2}{5}\right)^3$.`,
        answer: '8/125',
        hints: [m`$\frac{2}{5} \times \frac{2}{5} \times \frac{2}{5}$`, m`$2 \times 2 \times 2$ over $5 \times 5 \times 5$`],
        steps: [m`$\frac{2 \times 2 \times 2}{5 \times 5 \times 5} = \frac{8}{125}$`, m`**Answer:** $\frac{8}{125}$`]
      },
      's6-d': {
        type: 'mc',
        prompt: m`Which is greater: $\left(\frac{1}{2}\right)^2$ or $\frac{1}{2} \times 2$?`,
        options: [
          m`$\frac{1}{2} \times 2$, because it equals 1 and $\left(\frac{1}{2}\right)^2$ equals $\frac{1}{4}$`,
          m`$\left(\frac{1}{2}\right)^2$, because exponents make numbers bigger`,
          m`They are equal`,
          m`$\left(\frac{1}{2}\right)^2$, because it equals 1`
        ],
        correct: 0,
        hints: [m`$\left(\frac{1}{2}\right)^2 = \frac{1}{2} \times \frac{1}{2}$`, m`$\frac{1}{2} \times 2 = 1$`],
        steps: [m`$\frac{1}{2} \times \frac{1}{2} = \frac{1}{4}$, and $\frac{1}{2} \times 2 = 1$`, m`**Answer:** $\frac{1}{2} \times 2$`]
      },
      's7-a': {
        type: 'parts',
        prompt: m`A bakery sells muffins and coffee. Ray buys 6 muffins and 2 coffees.`,
        table: { headers: ['Item', 'Price'], rows: [['Muffin', m`\$1.25`], ['Coffee', m`\$2.75`]] },
        parts: [
          { label: 'A', prompt: 'Which expression shows how much Ray spends?', type: 'mc',
            options: [m`$6 \times 1.25 + 2 \times 2.75$`, m`$(6 + 2) \times (1.25 + 2.75)$`, m`$6 \times 2.75 + 2 \times 1.25$`, m`$6 + 1.25 \times 2 + 2.75$`], correct: 0 },
          { label: 'B', prompt: 'How much does Ray spend?', type: 'number', answer: '13', prefix: '$' }
        ],
        hints: [m`Multiply each item count by its price.`, m`Then add.`],
        steps: [m`$6 \times 1.25 = 7.50$ and $2 \times 2.75 = 5.50$`, m`$7.50 + 5.50 = 13$, so \$13.00`]
      },
      's7-b': {
        type: 'number',
        prompt: m`Bowling costs \$6 for adults. Kids pay one-third of the adult price. A group of 3 adults and 4 kids goes bowling. How much do they pay?`,
        answer: '26', prefix: '$',
        hints: [m`A kid pays $6 \div 3$.`, m`$3 \times 6 + 4 \times 2$`],
        steps: [m`Kid price: $6 \div 3 = 2$`, m`$3 \times 6 + 4 \times 2 = 18 + 8 = 26$`, m`**Answer:** \$26`]
      },
      's7-c': {
        type: 'number',
        prompt: m`Ben had \$40. He bought 2 shirts for \$12.75 each and socks for \$3.50. How much does he have left?`,
        answer: '11', prefix: '$',
        hints: [m`$40 - (2 \times 12.75 + 3.50)$`, m`$2 \times 12.75 = 25.50$`],
        steps: [m`$25.50 + 3.50 = 29$`, m`$40 - 29 = 11$`, m`**Answer:** \$11.00`]
      },
      's7-d': {
        type: 'mc',
        prompt: m`Pizzas cost \$18 each. Four friends share 2 pizzas and a \$6 delivery fee equally. Which expression shows each friend's share?`,
        options: [m`$(2 \times 18 + 6) \div 4$`, m`$2 \times 18 + 6 \div 4$`, m`$(18 + 6) \div 4$`, m`$2 \times (18 + 6) \div 4$`],
        correct: 0,
        hints: [m`Total first: pizzas plus delivery.`, m`Then divide the whole total by 4.`],
        steps: [m`$(2 \times 18 + 6) \div 4 = 42 \div 4 = 10.50$`, m`**Answer:** $(2 \times 18 + 6) \div 4$ (each pays \$10.50)`]
      },
      's8-a': {
        type: 'number',
        prompt: m`Ava counts by 5s and Sam counts by 7s, both starting at 0. What is the smallest number greater than 0 that they both say?`,
        answer: '35',
        hints: [m`Find the LCM of 5 and 7.`, m`5 and 7 share only the factor 1.`],
        steps: [m`$5 \times 7 = 35$`, m`**Answer:** 35`]
      },
      's8-b': {
        type: 'number',
        prompt: m`Paper plates come in packs of 8. Cups come in packs of 12. What is the least number of each you can buy to have the same number of plates and cups?`,
        answer: '24',
        hints: [m`Find the LCM of 8 and 12.`, m`Multiples of 12: 12, 24, …`],
        steps: [m`$24 \div 8 = 3$ ✓`, m`**Answer:** 24 of each`]
      },
      's8-c': {
        type: 'number',
        prompt: m`One light blinks every 6 seconds and another blinks every 10 seconds. They blink together now. In how many seconds will they next blink together?`,
        answer: '30', unit: 'seconds',
        hints: [m`Find the LCM of 6 and 10.`, m`Multiples of 10: 10, 20, 30.`],
        steps: [m`$30 \div 6 = 5$ ✓`, m`**Answer:** 30 seconds`]
      },
      's8-d': {
        type: 'number',
        prompt: m`A grocer has 36 apples and 48 oranges. She wants to fill identical bags and use all the fruit. What is the greatest number of bags she can fill?`,
        answer: '12', unit: 'bags',
        hints: [m`Find the GCF of 36 and 48.`, m`Try 12.`],
        steps: [m`$36 = 12 \times 3$, $48 = 12 \times 4$`, m`**Answer:** 12 bags`]
      }
    }
  });
})();
