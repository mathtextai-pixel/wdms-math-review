/*
 * Grade 7 · Topic 4 Test Review — Generate Equivalent Expressions (Lessons 4-1 to 4-8)
 *
 * The sections follow the question types on the Topic 4 Assessment, in test order.
 * The problems are new, written from Lessons 4-1 to 4-8 (not from the test itself),
 * and none repeat the Mid-Topic review.
 *
 * Text rules:  $...$ is math,  \$ is a dollar sign,  **bold**,  a blank line starts a new paragraph.
 */
(function () {
  var m = String.raw;

  WDMS.registerReview({
    id: 'g7-topic4',
    grade: 7,
    assessment: 'test',
    learning: true,
    title: 'Topic 4 Test Review',
    subtitle: 'Generate Equivalent Expressions',

    sections: [
      { id: 's1', title: 'Write and evaluate a cost expression', lesson: '4-1', blurb: 'Prices per pound, per ticket, per item.' },
      { id: 's2', title: 'Subtract expressions', lesson: '4-7', blurb: 'Subtract every term in the second expression.' },
      { id: 's3', title: 'Distribute a fraction', lesson: '4-4', blurb: 'Multiply each term, and watch the signs.' },
      { id: 's4', title: 'Expand, then simplify', lesson: '4-3 and 4-4', blurb: 'Distribute first, then combine like terms.' },
      { id: 's5', title: 'Percent off and percent up', lesson: '4-8', blurb: 'Discounts and markups as expressions.' },
      { id: 's6', title: 'Add expressions', lesson: '4-6', blurb: 'Group like terms and add.' },
      { id: 's7', title: 'Start amount plus a rate', lesson: '4-1', blurb: 'Evaluate after some time has passed.' },
      { id: 's8', title: 'Factor with a negative', lesson: '4-5', blurb: 'Factor out a negative GCF.' },
      { id: 's9', title: 'Match equivalent expressions', lesson: '4-2 and 4-4', blurb: 'Expand each one to compare.' },
      { id: 's10', title: 'Factor, then evaluate', lesson: '4-1 and 4-5', blurb: 'Use the GCF, then substitute.' },
      { id: 's11', title: 'Simplify, factor, and evaluate', lesson: '4-3 and 4-5', blurb: 'Three steps on one expression.' },
      { id: 's12', title: 'Expressions for a situation', lesson: '4-8', blurb: 'Find every expression that fits the story.' }
    ],

    problems: [
      /* ------------------------------------------------------------------ *
       * 1 · Write and evaluate a cost expression (Lesson 4-1)
       * ------------------------------------------------------------------ */
      {
        id: 's1-a', section: 's1', type: 'parts',
        prompt: m`At a farm stand, pears cost \$1.39 per pound, plums cost \$2.15 per pound, and cherries cost \$4.99 per pound.`,
        parts: [
          { label: 'A', prompt: m`Write an expression for the total cost of $p$ pounds of pears, $m$ pounds of plums, and $c$ pounds of cherries.`, type: 'expr', answer: '1.39p + 2.15m + 4.99c' },
          { label: 'B', prompt: m`What is the total cost of 3 pounds of pears, 2 pounds of plums, and 1 pound of cherries?`, type: 'number', answer: '13.46', prefix: '$' }
        ],
        hints: [
          m`Each fruit's cost is (price per pound) × (pounds). Add the three costs.`,
          m`For Part B, substitute $p = 3$, $m = 2$, and $c = 1$.`
        ],
        steps: [
          m`Pears: $1.39p$. Plums: $2.15m$. Cherries: $4.99c$.`,
          m`**Part A:** $1.39p + 2.15m + 4.99c$`,
          m`Part B: $1.39(3) + 2.15(2) + 4.99(1) = 4.17 + 4.30 + 4.99$`,
          m`**Part B:** \$13.46`
        ]
      },
      {
        id: 's1-b', section: 's1', type: 'parts',
        prompt: m`At the movies, an adult ticket costs \$11.50, a child ticket costs \$8.25, and a popcorn costs \$6.75.`,
        parts: [
          { label: 'A', prompt: m`Write an expression for the cost of $a$ adult tickets, $c$ child tickets, and $p$ popcorns.`, type: 'expr', answer: '11.5a + 8.25c + 6.75p' },
          { label: 'B', prompt: m`What is the cost of 2 adult tickets, 3 child tickets, and 2 popcorns?`, type: 'number', answer: '61.25', prefix: '$' }
        ],
        hints: [
          m`Multiply each price by its variable, then add.`,
          m`For Part B, substitute $a = 2$, $c = 3$, and $p = 2$.`
        ],
        steps: [
          m`**Part A:** $11.50a + 8.25c + 6.75p$`,
          m`Part B: $11.50(2) + 8.25(3) + 6.75(2) = 23.00 + 24.75 + 13.50$`,
          m`**Part B:** \$61.25`
        ]
      },
      {
        id: 's1-c', section: 's1', type: 'expr',
        prompt: m`Yarn costs \$3.75 per skein, and buttons cost \$0.40 each. Write an expression for the cost of $s$ skeins of yarn and $b$ buttons.`,
        answer: '3.75s + 0.4b',
        hints: [
          m`The cost of the yarn is the price times the number of skeins.`,
          m`Add the cost of the buttons, $0.40b$.`
        ],
        steps: [
          m`Yarn: $3.75s$`,
          m`Buttons: $0.40b$`,
          m`**Answer:** $3.75s + 0.40b$`
        ]
      },

      /* ------------------------------------------------------------------ *
       * 2 · Subtract expressions (Lesson 4-7)
       * ------------------------------------------------------------------ */
      {
        id: 's2-a', section: 's2', type: 'mc',
        prompt: m`Maya biked $5x - 3$ miles on Saturday and $2x - 8$ miles on Sunday. How many more miles did she bike on Saturday than on Sunday?`,
        options: [m`$3x + 5$`, m`$3x - 11$`, m`$3x - 5$`, m`$7x - 11$`],
        correct: 0,
        hints: [
          m`"How many more" means subtract: $(5x - 3) - (2x - 8)$.`,
          m`Subtracting $(2x - 8)$ is the same as adding its opposite, $-2x + 8$.`
        ],
        steps: [
          m`$(5x - 3) - (2x - 8) = 5x - 3 - 2x + 8$`,
          m`$x$ terms: $5x - 2x = 3x$. Numbers: $-3 + 8 = 5$.`,
          m`**Answer:** $3x + 5$`
        ]
      },
      {
        id: 's2-b', section: 's2', type: 'expr',
        prompt: m`Simplify the difference.

$$(6.5n + 4) - (2.5n - 7)$$`,
        answer: '4n + 11', rules: { maxTerms: 2, noParens: true },
        hints: [
          m`Change the subtraction to adding the opposite of **every** term: $-2.5n + 7$.`,
          m`Then combine like terms.`
        ],
        steps: [
          m`$6.5n + 4 - 2.5n + 7$`,
          m`$n$ terms: $6.5n - 2.5n = 4n$. Numbers: $4 + 7 = 11$.`,
          m`**Answer:** $4n + 11$`
        ]
      },
      {
        id: 's2-c', section: 's2', type: 'expr',
        prompt: m`Simplify the difference.

$$(-3b + 10 - 4k) - (5 + 2b - 6k)$$`,
        answer: '-5b + 2k + 5', rules: { maxTerms: 3, noParens: true },
        hints: [
          m`The opposite of $(5 + 2b - 6k)$ is $-5 - 2b + 6k$.`,
          m`Combine the $b$ terms, the $k$ terms, and the numbers.`
        ],
        steps: [
          m`$-3b + 10 - 4k - 5 - 2b + 6k$`,
          m`$b$: $-3b - 2b = -5b$. $\;k$: $-4k + 6k = 2k$. $\;$Numbers: $10 - 5 = 5$.`,
          m`**Answer:** $-5b + 2k + 5$`
        ]
      },

      /* ------------------------------------------------------------------ *
       * 3 · Distribute a fraction (Lesson 4-4)
       * ------------------------------------------------------------------ */
      {
        id: 's3-a', section: 's3', type: 'multi',
        prompt: m`Select **all** the expressions equivalent to

$$\frac{3}{4}(8 - 12m + 4n)$$`,
        options: [m`$6 - 9m + 3n$`, m`$-9m + 3n + 6$`, m`$6 - 12m + 4n$`, m`$3(2 - 3m + n)$`, m`$-6 + 9m - 3n$`],
        correct: [0, 1, 3],
        hints: [
          m`Multiply **each** term by $\frac{3}{4}$: $\frac{3}{4}(8)$, $\frac{3}{4}(-12m)$, $\frac{3}{4}(4n)$.`,
          m`The result is $6 - 9m + 3n$. Look for that in any order, or in a factored form.`
        ],
        steps: [
          m`$\frac{3}{4}(8) = 6$, $\;\frac{3}{4}(-12m) = -9m$, $\;\frac{3}{4}(4n) = 3n$`,
          m`Expanded: $6 - 9m + 3n$, which is the same as $-9m + 3n + 6$.`,
          m`$3(2 - 3m + n) = 6 - 9m + 3n$ ✓. $\;6 - 12m + 4n$ only multiplied the 8 ✗. $\;-6 + 9m - 3n$ has every sign flipped ✗.`,
          m`**Answer:** $6 - 9m + 3n$, $\;-9m + 3n + 6$, and $3(2 - 3m + n)$`
        ]
      },
      {
        id: 's3-b', section: 's3', type: 'expr',
        prompt: m`Expand the expression.

$$-\frac{2}{3}(9x - 6)$$`,
        answer: '-6x + 4', rules: { noParens: true },
        hints: [
          m`Multiply $-\frac{2}{3}$ by $9x$ and by $-6$.`,
          m`A negative times a negative is positive: $-\frac{2}{3}(-6) = 4$.`
        ],
        steps: [
          m`$-\frac{2}{3}(9x) = -6x$`,
          m`$-\frac{2}{3}(-6) = 4$`,
          m`**Answer:** $-6x + 4$`
        ]
      },
      {
        id: 's3-c', section: 's3', type: 'multi',
        prompt: m`Select **all** the expressions equivalent to

$$-\frac{1}{2}(10 + 6w - 4z)$$`,
        options: [m`$-5 - 3w + 2z$`, m`$5 + 3w - 2z$`, m`$2z - 3w - 5$`, m`$-(5 + 3w - 2z)$`, m`$-5 + 3w + 2z$`],
        correct: [0, 2, 3],
        hints: [
          m`Multiply each term by $-\frac{1}{2}$. The sign of every term changes.`,
          m`The result is $-5 - 3w + 2z$.`
        ],
        steps: [
          m`$-\frac{1}{2}(10) = -5$, $\;-\frac{1}{2}(6w) = -3w$, $\;-\frac{1}{2}(-4z) = 2z$`,
          m`Expanded: $-5 - 3w + 2z$, the same as $2z - 3w - 5$.`,
          m`$-(5 + 3w - 2z) = -5 - 3w + 2z$ ✓. The other two have wrong signs ✗.`,
          m`**Answer:** $-5 - 3w + 2z$, $\;2z - 3w - 5$, and $-(5 + 3w - 2z)$`
        ]
      },

      /* ------------------------------------------------------------------ *
       * 4 · Expand, then simplify (Lessons 4-3 and 4-4)
       * ------------------------------------------------------------------ */
      {
        id: 's4-a', section: 's4', type: 'mc',
        prompt: m`Simplify the expression $3(x - 5) + 3(7)$.`,
        options: [m`$3x + 6$`, m`$3x + 2$`, m`$x + 6$`, m`$3x + 36$`],
        correct: 0,
        hints: [
          m`Distribute: $3(x - 5) = 3x - 15$. Also $3(7) = 21$.`,
          m`Combine the numbers: $-15 + 21$.`
        ],
        steps: [
          m`$3(x - 5) + 3(7) = 3x - 15 + 21$`,
          m`$-15 + 21 = 6$`,
          m`**Answer:** $3x + 6$`
        ]
      },
      {
        id: 's4-b', section: 's4', type: 'expr',
        prompt: m`A rectangle has a length of 12 units and a width of $y + 3$ units. Its perimeter is $2(12) + 2(y + 3)$. Simplify the expression.`,
        answer: '2y + 30', rules: { maxTerms: 2, noParens: true },
        hints: [
          m`$2(12) = 24$ and $2(y + 3) = 2y + 6$.`,
          m`Add the numbers: $24 + 6$.`
        ],
        steps: [
          m`$2(12) + 2(y + 3) = 24 + 2y + 6$`,
          m`$24 + 6 = 30$`,
          m`**Answer:** $2y + 30$`
        ]
      },
      {
        id: 's4-c', section: 's4', type: 'expr',
        prompt: m`Simplify the expression.

$$4(2a - 1) - 3(a + 2)$$`,
        answer: '5a - 10', rules: { maxTerms: 2, noParens: true },
        hints: [
          m`Distribute the 4 and the $-3$: $8a - 4$ and $-3a - 6$.`,
          m`Combine: $8a - 3a$ and $-4 - 6$.`
        ],
        steps: [
          m`$4(2a - 1) = 8a - 4$`,
          m`$-3(a + 2) = -3a - 6$`,
          m`$8a - 4 - 3a - 6 = 5a - 10$`,
          m`**Answer:** $5a - 10$`
        ]
      },

      /* ------------------------------------------------------------------ *
       * 5 · Percent off and percent up (Lesson 4-8)
       * ------------------------------------------------------------------ */
      {
        id: 's5-a', section: 's5', type: 'multi',
        prompt: m`A store offers 30% off everything. If $x$ is the original price, select **all** the expressions that show the sale price.`,
        options: [m`$0.7x$`, m`$1.3x$`, m`$x - 0.3x$`, m`$x + 0.3x$`, m`$0.3x$`],
        correct: [0, 2],
        hints: [
          m`30% off means you subtract 30% of the price: $x - 0.3x$.`,
          m`$x - 0.3x = 1x - 0.3x = 0.7x$. You pay 70% of the price.`
        ],
        steps: [
          m`Sale price = price − discount = $x - 0.3x$ ✓`,
          m`$x - 0.3x = 0.7x$ ✓`,
          m`$0.3x$ is only the discount ✗. $1.3x$ and $x + 0.3x$ are a 30% **increase** ✗.`,
          m`**Answer:** $0.7x$ and $x - 0.3x$`
        ]
      },
      {
        id: 's5-b', section: 's5', type: 'multi',
        prompt: m`A shop marks up every item by 15%. If $x$ is the original price, select **all** the expressions that show the new price.`,
        options: [m`$1.15x$`, m`$0.85x$`, m`$x + 0.15x$`, m`$x(1 + 0.15)$`, m`$x - 0.15x$`],
        correct: [0, 2, 3],
        hints: [
          m`A markup **adds** 15% of the price: $x + 0.15x$.`,
          m`$x + 0.15x = 1.15x = x(1 + 0.15)$.`
        ],
        steps: [
          m`New price = price + markup = $x + 0.15x$ ✓`,
          m`Combine: $1.15x$ ✓. Factor out $x$: $x(1 + 0.15)$ ✓.`,
          m`$0.85x$ and $x - 0.15x$ are a 15% **decrease** ✗.`,
          m`**Answer:** $1.15x$, $\;x + 0.15x$, and $x(1 + 0.15)$`
        ]
      },
      {
        id: 's5-c', section: 's5', type: 'parts',
        prompt: m`A bike shop raises the price of a bike by 8%. Let $p$ be the original price.`,
        parts: [
          { label: 'A', prompt: m`Write a one-term expression for the new price.`, type: 'expr', answer: '1.08p', rules: { maxTerms: 1, noParens: true } },
          { label: 'B', prompt: m`The original price is \$250. What is the new price?`, type: 'number', answer: '270', prefix: '$' }
        ],
        hints: [
          m`New price $= p + 0.08p$. Combine the like terms.`,
          m`For Part B, multiply $1.08 \times 250$.`
        ],
        steps: [
          m`$p + 0.08p = 1.08p$`,
          m`**Part A:** $1.08p$`,
          m`$1.08(250) = 270$`,
          m`**Part B:** \$270`
        ]
      },

      /* ------------------------------------------------------------------ *
       * 6 · Add expressions (Lesson 4-6)
       * ------------------------------------------------------------------ */
      {
        id: 's6-a', section: 's6', type: 'mc',
        prompt: m`A theater sold $9x + 14$ tickets on Friday and $5x - 6$ tickets on Saturday. How many tickets did it sell in all?`,
        options: [m`$14x + 8$`, m`$14x + 20$`, m`$4x + 20$`, m`$4x + 8$`],
        correct: 0,
        hints: [
          m`"In all" means add: $(9x + 14) + (5x - 6)$.`,
          m`Add the $x$ terms, then add the numbers: $14 + (-6)$.`
        ],
        steps: [
          m`$x$ terms: $9x + 5x = 14x$`,
          m`Numbers: $14 + (-6) = 8$`,
          m`**Answer:** $14x + 8$`
        ]
      },
      {
        id: 's6-b', section: 's6', type: 'expr',
        prompt: m`Find the sum.

$$\left(\frac{2}{5}y - 3 + 6z\right) + \left(\frac{1}{5}y + 7 - 2z\right)$$`,
        answer: '3/5y + 4 + 4z', rules: { maxTerms: 3, noParens: true },
        hints: [
          m`Group like terms: $\frac{2}{5}y + \frac{1}{5}y$, $\;-3 + 7$, $\;6z - 2z$.`,
          m`$\frac{2}{5} + \frac{1}{5} = \frac{3}{5}$`
        ],
        steps: [
          m`$y$: $\frac{2}{5}y + \frac{1}{5}y = \frac{3}{5}y$`,
          m`Numbers: $-3 + 7 = 4$. $\;z$: $6z - 2z = 4z$.`,
          m`**Answer:** $\frac{3}{5}y + 4 + 4z$`
        ]
      },
      {
        id: 's6-c', section: 's6', type: 'expr',
        prompt: m`A rectangle has a width of $2x - 1.5$ feet and a length of $3x + 4$ feet. Write a simplified expression for its perimeter.`,
        answer: '10x + 5', rules: { maxTerms: 2, noParens: true },
        hints: [
          m`Perimeter = width + width + length + length.`,
          m`Add: $(2x - 1.5) + (2x - 1.5) + (3x + 4) + (3x + 4)$.`
        ],
        steps: [
          m`$x$ terms: $2x + 2x + 3x + 3x = 10x$`,
          m`Numbers: $-1.5 - 1.5 + 4 + 4 = 5$`,
          m`**Answer:** $10x + 5$ feet`
        ]
      },

      /* ------------------------------------------------------------------ *
       * 7 · Start amount plus a rate (Lesson 4-1)
       * ------------------------------------------------------------------ */
      {
        id: 's7-a', section: 's7', type: 'number',
        prompt: m`A pool holds 1,250 gallons of water. It drains at a rate of 37.5 gallons per minute. How many gallons are left after 8 minutes?`,
        answer: '950', unit: 'gallons',
        hints: [
          m`The expression is $1{,}250 - 37.5m$, where $m$ is the number of minutes.`,
          m`Substitute $m = 8$. Multiply before you subtract.`
        ],
        steps: [
          m`$1{,}250 - 37.5(8)$`,
          m`$37.5 \times 8 = 300$`,
          m`$1{,}250 - 300 = 950$`,
          m`**Answer:** 950 gallons`
        ]
      },
      {
        id: 's7-b', section: 's7', type: 'number',
        prompt: m`A plant is 3.5 inches tall. It grows 0.75 inch each week. How tall is it after 6 weeks?`,
        answer: '8', unit: 'inches',
        hints: [
          m`The expression is $3.5 + 0.75w$.`,
          m`Substitute $w = 6$.`
        ],
        steps: [
          m`$3.5 + 0.75(6)$`,
          m`$0.75 \times 6 = 4.5$`,
          m`$3.5 + 4.5 = 8$`,
          m`**Answer:** 8 inches`
        ]
      },
      {
        id: 's7-c', section: 's7', type: 'parts',
        prompt: m`At midnight the temperature is 18.5°F. It drops 2.25°F each hour.`,
        parts: [
          { label: 'A', prompt: m`Write an expression for the temperature after $h$ hours.`, type: 'expr', answer: '18.5 - 2.25h' },
          { label: 'B', prompt: m`What is the temperature after 10 hours?`, type: 'number', answer: '-4', unit: '°F' }
        ],
        hints: [
          m`Start at 18.5 and **subtract** 2.25 for each hour.`,
          m`For Part B, substitute $h = 10$: $18.5 - 22.5$.`
        ],
        steps: [
          m`**Part A:** $18.5 - 2.25h$`,
          m`$18.5 - 2.25(10) = 18.5 - 22.5$`,
          m`**Part B:** $-4$°F`
        ]
      },

      /* ------------------------------------------------------------------ *
       * 8 · Factor with a negative (Lesson 4-5)
       * ------------------------------------------------------------------ */
      {
        id: 's8-a', section: 's8', type: 'multi',
        prompt: m`Select **all** the correct ways to factor $-4x - 20$.`,
        options: [m`$-4(x + 5)$`, m`$4(x + 5)$`, m`$4(-x - 5)$`, m`$-4(x - 5)$`, m`$4(x - 5)$`],
        correct: [0, 2],
        hints: [
          m`Expand each choice and compare it to $-4x - 20$.`,
          m`$-4(x + 5) = -4x - 20$. Which others give the same thing?`
        ],
        steps: [
          m`$-4(x + 5) = -4x - 20$ ✓`,
          m`$4(-x - 5) = -4x - 20$ ✓`,
          m`$4(x + 5) = 4x + 20$ ✗. $\;-4(x - 5) = -4x + 20$ ✗. $\;4(x - 5) = 4x - 20$ ✗.`,
          m`**Answer:** $-4(x + 5)$ and $4(-x - 5)$`
        ]
      },
      {
        id: 's8-b', section: 's8', type: 'expr',
        prompt: m`Factor out $-6$ from the expression.

$$-6y + 18$$`,
        answer: '-6(y - 3)', rules: { gcf: 6 },
        hints: [
          m`Divide each term by $-6$: $-6y \div (-6) = y$.`,
          m`$18 \div (-6) = -3$`
        ],
        steps: [
          m`$-6y \div (-6) = y$ and $18 \div (-6) = -3$`,
          m`Check: $-6(y - 3) = -6y + 18$ ✓`,
          m`**Answer:** $-6(y - 3)$`
        ]
      },
      {
        id: 's8-c', section: 's8', type: 'multi',
        prompt: m`Select **all** the expressions equivalent to $-8m - 12$.`,
        options: [m`$-4(2m + 3)$`, m`$4(-2m - 3)$`, m`$-4(2m - 3)$`, m`$4(2m + 3)$`, m`$-2(4m + 6)$`],
        correct: [0, 1, 4],
        hints: [
          m`Expand each choice.`,
          m`A choice is equivalent if it expands to exactly $-8m - 12$.`
        ],
        steps: [
          m`$-4(2m + 3) = -8m - 12$ ✓ $\;\;4(-2m - 3) = -8m - 12$ ✓ $\;\;-2(4m + 6) = -8m - 12$ ✓`,
          m`$-4(2m - 3) = -8m + 12$ ✗ $\;\;4(2m + 3) = 8m + 12$ ✗`,
          m`**Answer:** $-4(2m + 3)$, $\;4(-2m - 3)$, and $-2(4m + 6)$`
        ]
      },

      /* ------------------------------------------------------------------ *
       * 9 · Match equivalent expressions (Lessons 4-2 and 4-4)
       * ------------------------------------------------------------------ */
      {
        id: 's9-a', section: 's9', type: 'matrix',
        prompt: m`Match each expression to its equivalent expression.`,
        columns: [m`$2x - 6$`, m`$-2x + 6$`, m`$2x + 6$`],
        rows: [
          { label: m`$2(x - 3)$`, correct: 0 },
          { label: m`$-2(x - 3)$`, correct: 1 },
          { label: m`$\frac{1}{2}(4x + 12)$`, correct: 2 },
          { label: m`$-(6 - 2x)$`, correct: 0 }
        ],
        hints: [
          m`Expand each expression on the left.`,
          m`$-(6 - 2x)$ means $-1(6 - 2x)$.`
        ],
        steps: [
          m`$2(x - 3) = 2x - 6$`,
          m`$-2(x - 3) = -2x + 6$`,
          m`$\frac{1}{2}(4x + 12) = 2x + 6$`,
          m`$-(6 - 2x) = -6 + 2x = 2x - 6$`
        ]
      },
      {
        id: 's9-b', section: 's9', type: 'matrix',
        prompt: m`Match each expression to its equivalent expression.`,
        columns: [m`$3x - 2$`, m`$-3x + 2$`, m`$3x + 2$`],
        rows: [
          { label: m`$\frac{1}{2}(6x - 4)$`, correct: 0 },
          { label: m`$-\frac{1}{3}(9x - 6)$`, correct: 1 },
          { label: m`$\frac{3}{4}(4x) + 2$`, correct: 2 },
          { label: m`$2 - 3x$`, correct: 1 }
        ],
        hints: [
          m`Multiply the fraction by each term inside the parentheses.`,
          m`$2 - 3x$ is the same as $-3x + 2$ (the terms just switched places).`
        ],
        steps: [
          m`$\frac{1}{2}(6x - 4) = 3x - 2$`,
          m`$-\frac{1}{3}(9x - 6) = -3x + 2$`,
          m`$\frac{3}{4}(4x) + 2 = 3x + 2$`,
          m`$2 - 3x = -3x + 2$`
        ]
      },
      {
        id: 's9-c', section: 's9', type: 'mc',
        prompt: m`Which expression is equivalent to $-\frac{3}{4}(8x - 12)$?`,
        options: [m`$-6x + 9$`, m`$-6x - 9$`, m`$6x - 9$`, m`$-6x + 12$`],
        correct: 0,
        hints: [
          m`$-\frac{3}{4}(8x) = -6x$`,
          m`$-\frac{3}{4}(-12)$ is a negative times a negative.`
        ],
        steps: [
          m`$-\frac{3}{4}(8x) = -6x$`,
          m`$-\frac{3}{4}(-12) = 9$`,
          m`**Answer:** $-6x + 9$`
        ]
      },

      /* ------------------------------------------------------------------ *
       * 10 · Factor, then evaluate (Lessons 4-1 and 4-5)
       * ------------------------------------------------------------------ */
      {
        id: 's10-a', section: 's10', type: 'parts',
        prompt: m`Consider the expression $12a + 18c$.`,
        parts: [
          { label: 'A', prompt: m`Factor the expression using the GCF.`, type: 'expr', answer: '6(2a + 3c)', rules: { gcf: 6 } },
          { label: 'B', prompt: m`What is the value of the expression when $a = -3$ and $c = 4$?`, type: 'number', answer: '36' }
        ],
        hints: [
          m`The GCF of 12 and 18 is 6.`,
          m`For Part B, use the factored form: $6(2(-3) + 3(4))$.`
        ],
        steps: [
          m`GCF of 12 and 18 is 6: $\;12a = 6(2a)$, $\;18c = 6(3c)$`,
          m`**Part A:** $6(2a + 3c)$`,
          m`$6(2(-3) + 3(4)) = 6(-6 + 12) = 6(6)$`,
          m`**Part B:** $36$`
        ]
      },
      {
        id: 's10-b', section: 's10', type: 'parts',
        prompt: m`Consider the expression $35m - 14n$.`,
        parts: [
          { label: 'A', prompt: m`Factor the expression using the GCF.`, type: 'expr', answer: '7(5m - 2n)', rules: { gcf: 7 } },
          { label: 'B', prompt: m`What is the value of the expression when $m = -2$ and $n = 3$?`, type: 'number', answer: '-112' }
        ],
        hints: [
          m`The GCF of 35 and 14 is 7.`,
          m`For Part B: $7(5(-2) - 2(3))$.`
        ],
        steps: [
          m`**Part A:** $7(5m - 2n)$`,
          m`$7(5(-2) - 2(3)) = 7(-10 - 6) = 7(-16)$`,
          m`**Part B:** $-112$`
        ]
      },
      {
        id: 's10-c', section: 's10', type: 'parts',
        prompt: m`Consider the expression $-20p + 45q$.`,
        parts: [
          { label: 'A', prompt: m`Factor the expression using the GCF.`, type: 'expr', answer: '5(-4p + 9q)', rules: { gcf: 5 } },
          { label: 'B', prompt: m`What is the value of the expression when $p = 2$ and $q = -1$?`, type: 'number', answer: '-85' }
        ],
        hints: [
          m`The GCF of 20 and 45 is 5.`,
          m`For Part B: $5(-4(2) + 9(-1))$.`
        ],
        steps: [
          m`**Part A:** $5(-4p + 9q)$ (or $-5(4p - 9q)$)`,
          m`$5(-8 + (-9)) = 5(-17)$`,
          m`**Part B:** $-85$`
        ]
      },

      /* ------------------------------------------------------------------ *
       * 11 · Simplify, factor, and evaluate (Lessons 4-3 and 4-5)
       * ------------------------------------------------------------------ */
      {
        id: 's11-a', section: 's11', type: 'parts',
        prompt: m`Consider the expression

$$6b - 2c + 9 + 4b - 8c - 3$$`,
        parts: [
          { label: 'A', prompt: m`Simplify the expression.`, type: 'expr', answer: '10b - 10c + 6', rules: { maxTerms: 3, noParens: true } },
          { label: 'B', prompt: m`Factor the simplified expression using the GCF.`, type: 'expr', answer: '2(5b - 5c + 3)', rules: { gcf: 2 } },
          { label: 'C', prompt: m`What is the value when $b = 3$ and $c = -2$?`, type: 'number', answer: '56' }
        ],
        hints: [
          m`Combine: $6b + 4b$, $\;-2c - 8c$, $\;9 - 3$.`,
          m`The GCF of 10, 10, and 6 is 2.`
        ],
        steps: [
          m`**Part A:** $10b - 10c + 6$`,
          m`**Part B:** $2(5b - 5c + 3)$`,
          m`$10(3) - 10(-2) + 6 = 30 + 20 + 6$`,
          m`**Part C:** $56$`
        ]
      },
      {
        id: 's11-b', section: 's11', type: 'parts',
        prompt: m`Consider the expression

$$-7x + 4y + 15 + 2x - 9y - 5$$`,
        parts: [
          { label: 'A', prompt: m`Simplify the expression.`, type: 'expr', answer: '-5x - 5y + 10', rules: { maxTerms: 3, noParens: true } },
          { label: 'B', prompt: m`Factor the simplified expression using the GCF.`, type: 'expr', answer: '-5(x + y - 2)', rules: { gcf: 5 } },
          { label: 'C', prompt: m`What is the value when $x = -1$ and $y = 4$?`, type: 'number', answer: '-5' }
        ],
        hints: [
          m`Combine: $-7x + 2x$, $\;4y - 9y$, $\;15 - 5$.`,
          m`The GCF is 5. You can factor out $5$ or $-5$.`
        ],
        steps: [
          m`**Part A:** $-5x - 5y + 10$`,
          m`**Part B:** $-5(x + y - 2)$ or $5(-x - y + 2)$`,
          m`$-5(-1) - 5(4) + 10 = 5 - 20 + 10$`,
          m`**Part C:** $-5$`
        ]
      },
      {
        id: 's11-c', section: 's11', type: 'parts',
        prompt: m`Consider the expression

$$9m + 6n - 12 - 3m + 12n + 30$$`,
        parts: [
          { label: 'A', prompt: m`Simplify the expression.`, type: 'expr', answer: '6m + 18n + 18', rules: { maxTerms: 3, noParens: true } },
          { label: 'B', prompt: m`Factor the simplified expression using the GCF.`, type: 'expr', answer: '6(m + 3n + 3)', rules: { gcf: 6 } },
          { label: 'C', prompt: m`What is the value when $m = -4$ and $n = 1$?`, type: 'number', answer: '12' }
        ],
        hints: [
          m`Combine: $9m - 3m$, $\;6n + 12n$, $\;-12 + 30$.`,
          m`The GCF of 6, 18, and 18 is 6.`
        ],
        steps: [
          m`**Part A:** $6m + 18n + 18$`,
          m`**Part B:** $6(m + 3n + 3)$`,
          m`$6(-4 + 3(1) + 3) = 6(2)$`,
          m`**Part C:** $12$`
        ]
      },

      /* ------------------------------------------------------------------ *
       * 12 · Expressions for a situation (Lesson 4-8)
       * ------------------------------------------------------------------ */
      {
        id: 's12-a', section: 's12', type: 'multi',
        prompt: m`Ava has 90 stickers. She gives 6 stickers to each of $x$ friends. Select **all** the expressions that show how many stickers she has left.`,
        options: [m`$90 - 6x$`, m`$6x - 90$`, m`$6(15 - x)$`, m`$90 + 6x$`, m`$-6x + 90$`],
        correct: [0, 2, 4],
        hints: [
          m`Start with 90 and take away $6x$.`,
          m`Check the factored choice by expanding: $6(15 - x) = 90 - 6x$.`
        ],
        steps: [
          m`Stickers left: $90 - 6x$ ✓, the same as $-6x + 90$ ✓`,
          m`$6(15 - x) = 90 - 6x$ ✓`,
          m`$6x - 90$ is backwards ✗. $\;90 + 6x$ adds stickers ✗.`,
          m`**Answer:** $90 - 6x$, $\;6(15 - x)$, and $-6x + 90$`
        ]
      },
      {
        id: 's12-b', section: 's12', type: 'multi',
        prompt: m`Ben has \$45 saved. He saves \$15 more each week. Select **all** the expressions that show how much he has after $w$ weeks.`,
        options: [m`$45 + 15w$`, m`$15w + 45$`, m`$15(3 + w)$`, m`$45w + 15$`, m`$15(w - 3)$`],
        correct: [0, 1, 2],
        hints: [
          m`Start with 45 and add 15 for each week: $45 + 15w$.`,
          m`Expand the factored choices to check them.`
        ],
        steps: [
          m`$45 + 15w$ ✓ and $15w + 45$ ✓`,
          m`$15(3 + w) = 45 + 15w$ ✓. $\;15(w - 3) = 15w - 45$ ✗.`,
          m`$45w + 15$ switches the start and the weekly amount ✗.`,
          m`**Answer:** $45 + 15w$, $\;15w + 45$, and $15(3 + w)$`
        ]
      },
      {
        id: 's12-c', section: 's12', type: 'expr',
        prompt: m`A gym charges a one-time \$60 sign-up fee plus \$20 per month. The cost for $m$ months is $20m + 60$. Write this cost in factored form using the GCF.`,
        answer: '20(m + 3)', rules: { gcf: 20 },
        hints: [
          m`The GCF of 20 and 60 is 20.`,
          m`$20m \div 20 = m$ and $60 \div 20 = 3$.`
        ],
        steps: [
          m`GCF of 20 and 60: 20`,
          m`$20m + 60 = 20(m) + 20(3)$`,
          m`**Answer:** $20(m + 3)$`
        ]
      }
    ],

    /* ---------------------------------------------------------------------- *
     * "Try one like it": a matching problem for each problem above.
     * ---------------------------------------------------------------------- */
    twins: {
      's1-a': {
        type: 'parts',
        prompt: m`At a market, apples cost \$1.79 per pound, grapes cost \$2.49 per pound, and peaches cost \$1.99 per pound.`,
        parts: [
          { label: 'A', prompt: m`Write an expression for the total cost of $a$ pounds of apples, $g$ pounds of grapes, and $p$ pounds of peaches.`, type: 'expr', answer: '1.79a + 2.49g + 1.99p' },
          { label: 'B', prompt: m`What is the total cost of 2 pounds of apples, 1 pound of grapes, and 3 pounds of peaches?`, type: 'number', answer: '12.04', prefix: '$' }
        ],
        hints: [m`Multiply each price by its variable, then add.`, m`For Part B, substitute $a = 2$, $g = 1$, $p = 3$.`],
        steps: [m`**Part A:** $1.79a + 2.49g + 1.99p$`, m`$1.79(2) + 2.49(1) + 1.99(3) = 3.58 + 2.49 + 5.97$`, m`**Part B:** \$12.04`]
      },
      's1-b': {
        type: 'parts',
        prompt: m`At a skating rink, admission is \$9.50, skate rental is \$4.25, and a snack is \$3.75.`,
        parts: [
          { label: 'A', prompt: m`Write an expression for the cost of $a$ admissions, $r$ skate rentals, and $s$ snacks.`, type: 'expr', answer: '9.5a + 4.25r + 3.75s' },
          { label: 'B', prompt: m`What is the cost of 4 admissions, 3 skate rentals, and 2 snacks?`, type: 'number', answer: '58.25', prefix: '$' }
        ],
        hints: [m`Multiply each price by its variable, then add.`, m`For Part B, substitute $a = 4$, $r = 3$, $s = 2$.`],
        steps: [m`**Part A:** $9.50a + 4.25r + 3.75s$`, m`$9.50(4) + 4.25(3) + 3.75(2) = 38.00 + 12.75 + 7.50$`, m`**Part B:** \$58.25`]
      },
      's1-c': {
        type: 'expr',
        prompt: m`Beads cost \$0.15 each, and a spool of string costs \$2.60. Write an expression for the cost of $b$ beads and $s$ spools of string.`,
        answer: '0.15b + 2.6s',
        hints: [m`Multiply each price by its variable.`, m`Then add the two costs.`],
        steps: [m`Beads: $0.15b$. String: $2.60s$.`, m`**Answer:** $0.15b + 2.60s$`]
      },
      's2-a': {
        type: 'mc',
        prompt: m`A team scored $7x + 2$ points in the first game and $3x - 9$ points in the second game. How many more points did it score in the first game?`,
        options: [m`$4x + 11$`, m`$4x - 7$`, m`$10x - 7$`, m`$4x - 11$`],
        correct: 0,
        hints: [m`Subtract: $(7x + 2) - (3x - 9)$.`, m`Add the opposite: $-3x + 9$.`],
        steps: [m`$7x + 2 - 3x + 9$`, m`$4x + 11$`, m`**Answer:** $4x + 11$`]
      },
      's2-b': {
        type: 'expr',
        prompt: m`Simplify the difference.

$$(8.5k - 3) - (4.5k - 10)$$`,
        answer: '4k + 7', rules: { maxTerms: 2, noParens: true },
        hints: [m`The opposite of $(4.5k - 10)$ is $-4.5k + 10$.`, m`Combine like terms.`],
        steps: [m`$8.5k - 3 - 4.5k + 10$`, m`$k$: $8.5k - 4.5k = 4k$. Numbers: $-3 + 10 = 7$.`, m`**Answer:** $4k + 7$`]
      },
      's2-c': {
        type: 'expr',
        prompt: m`Simplify the difference.

$$(5a - 8 + 2c) - (-3a + 4 + 7c)$$`,
        answer: '8a - 5c - 12', rules: { maxTerms: 3, noParens: true },
        hints: [m`The opposite of $(-3a + 4 + 7c)$ is $3a - 4 - 7c$.`, m`Combine the $a$ terms, the $c$ terms, and the numbers.`],
        steps: [m`$5a - 8 + 2c + 3a - 4 - 7c$`, m`$a$: $8a$. $\;c$: $2c - 7c = -5c$. $\;$Numbers: $-8 - 4 = -12$.`, m`**Answer:** $8a - 5c - 12$`]
      },
      's3-a': {
        type: 'multi',
        prompt: m`Select **all** the expressions equivalent to

$$\frac{2}{3}(9 - 6r + 3s)$$`,
        options: [m`$6 - 4r + 2s$`, m`$2s - 4r + 6$`, m`$6 - 6r + 3s$`, m`$2(3 - 2r + s)$`, m`$-6 + 4r - 2s$`],
        correct: [0, 1, 3],
        hints: [m`Multiply each term by $\frac{2}{3}$.`, m`The result is $6 - 4r + 2s$.`],
        steps: [m`$\frac{2}{3}(9) = 6$, $\;\frac{2}{3}(-6r) = -4r$, $\;\frac{2}{3}(3s) = 2s$`, m`$2(3 - 2r + s) = 6 - 4r + 2s$ ✓`, m`**Answer:** $6 - 4r + 2s$, $\;2s - 4r + 6$, and $2(3 - 2r + s)$`]
      },
      's3-b': {
        type: 'expr',
        prompt: m`Expand the expression.

$$-\frac{3}{5}(10y - 15)$$`,
        answer: '-6y + 9', rules: { noParens: true },
        hints: [m`Multiply $-\frac{3}{5}$ by $10y$ and by $-15$.`, m`A negative times a negative is positive.`],
        steps: [m`$-\frac{3}{5}(10y) = -6y$`, m`$-\frac{3}{5}(-15) = 9$`, m`**Answer:** $-6y + 9$`]
      },
      's3-c': {
        type: 'multi',
        prompt: m`Select **all** the expressions equivalent to

$$-\frac{1}{3}(12 - 9a + 6b)$$`,
        options: [m`$-4 + 3a - 2b$`, m`$4 - 3a + 2b$`, m`$3a - 2b - 4$`, m`$-(4 - 3a + 2b)$`, m`$-4 - 3a - 2b$`],
        correct: [0, 2, 3],
        hints: [m`Multiply each term by $-\frac{1}{3}$. Every sign changes.`, m`The result is $-4 + 3a - 2b$.`],
        steps: [m`$-\frac{1}{3}(12) = -4$, $\;-\frac{1}{3}(-9a) = 3a$, $\;-\frac{1}{3}(6b) = -2b$`, m`$-(4 - 3a + 2b) = -4 + 3a - 2b$ ✓`, m`**Answer:** $-4 + 3a - 2b$, $\;3a - 2b - 4$, and $-(4 - 3a + 2b)$`]
      },
      's4-a': {
        type: 'mc',
        prompt: m`Simplify the expression $4(x - 6) + 4(9)$.`,
        options: [m`$4x + 12$`, m`$4x + 3$`, m`$x + 12$`, m`$4x + 60$`],
        correct: 0,
        hints: [m`$4(x - 6) = 4x - 24$ and $4(9) = 36$.`, m`$-24 + 36$`],
        steps: [m`$4x - 24 + 36$`, m`$-24 + 36 = 12$`, m`**Answer:** $4x + 12$`]
      },
      's4-b': {
        type: 'expr',
        prompt: m`A rectangle has a length of 15 units and a width of $n - 4$ units. Its perimeter is $2(15) + 2(n - 4)$. Simplify the expression.`,
        answer: '2n + 22', rules: { maxTerms: 2, noParens: true },
        hints: [m`$2(15) = 30$ and $2(n - 4) = 2n - 8$.`, m`$30 - 8$`],
        steps: [m`$30 + 2n - 8$`, m`$30 - 8 = 22$`, m`**Answer:** $2n + 22$`]
      },
      's4-c': {
        type: 'expr',
        prompt: m`Simplify the expression.

$$5(3b + 2) - 2(4b - 1)$$`,
        answer: '7b + 12', rules: { maxTerms: 2, noParens: true },
        hints: [m`$5(3b + 2) = 15b + 10$ and $-2(4b - 1) = -8b + 2$.`, m`Combine like terms.`],
        steps: [m`$15b + 10 - 8b + 2$`, m`$7b + 12$`, m`**Answer:** $7b + 12$`]
      },
      's5-a': {
        type: 'multi',
        prompt: m`A store offers 25% off all shoes. If $x$ is the original price, select **all** the expressions that show the sale price.`,
        options: [m`$0.75x$`, m`$1.25x$`, m`$x - 0.25x$`, m`$0.25x$`, m`$x(1 - 0.25)$`],
        correct: [0, 2, 4],
        hints: [m`25% off: $x - 0.25x$.`, m`$x - 0.25x = 0.75x = x(1 - 0.25)$`],
        steps: [m`$x - 0.25x$ ✓ $\;= 0.75x$ ✓ $\;= x(1 - 0.25)$ ✓`, m`$0.25x$ is only the discount ✗. $1.25x$ is an increase ✗.`, m`**Answer:** $0.75x$, $\;x - 0.25x$, and $x(1 - 0.25)$`]
      },
      's5-b': {
        type: 'multi',
        prompt: m`A restaurant adds an 18% tip to the bill. If $b$ is the bill, select **all** the expressions that show the total with the tip.`,
        options: [m`$1.18b$`, m`$b + 0.18b$`, m`$0.82b$`, m`$b(1 + 0.18)$`, m`$0.18b$`],
        correct: [0, 1, 3],
        hints: [m`A tip **adds** 18%: $b + 0.18b$.`, m`$b + 0.18b = 1.18b = b(1 + 0.18)$`],
        steps: [m`$b + 0.18b$ ✓ $\;= 1.18b$ ✓ $\;= b(1 + 0.18)$ ✓`, m`$0.82b$ is a decrease ✗. $0.18b$ is only the tip ✗.`, m`**Answer:** $1.18b$, $\;b + 0.18b$, and $b(1 + 0.18)$`]
      },
      's5-c': {
        type: 'parts',
        prompt: m`A jacket is on sale for 35% off. Let $j$ be the original price.`,
        parts: [
          { label: 'A', prompt: m`Write a one-term expression for the sale price.`, type: 'expr', answer: '0.65j', rules: { maxTerms: 1, noParens: true } },
          { label: 'B', prompt: m`The original price is \$80. What is the sale price?`, type: 'number', answer: '52', prefix: '$' }
        ],
        hints: [m`Sale price $= j - 0.35j$.`, m`$0.65 \times 80$`],
        steps: [m`$j - 0.35j = 0.65j$`, m`**Part A:** $0.65j$`, m`$0.65(80) = 52$`, m`**Part B:** \$52`]
      },
      's6-a': {
        type: 'mc',
        prompt: m`A bakery made $6x + 25$ muffins on Monday and $8x - 10$ muffins on Tuesday. How many muffins did it make in all?`,
        options: [m`$14x + 15$`, m`$14x + 35$`, m`$2x + 15$`, m`$-2x + 35$`],
        correct: 0,
        hints: [m`Add: $(6x + 25) + (8x - 10)$.`, m`$25 + (-10)$`],
        steps: [m`$6x + 8x = 14x$`, m`$25 - 10 = 15$`, m`**Answer:** $14x + 15$`]
      },
      's6-b': {
        type: 'expr',
        prompt: m`Find the sum.

$$\left(\frac{3}{8}k + 5 - 4j\right) + \left(\frac{1}{8}k - 9 + 7j\right)$$`,
        answer: '1/2k - 4 + 3j', rules: { maxTerms: 3, noParens: true },
        hints: [m`Group like terms: $\frac{3}{8}k + \frac{1}{8}k$, $\;5 - 9$, $\;-4j + 7j$.`, m`$\frac{4}{8} = \frac{1}{2}$`],
        steps: [m`$k$: $\frac{4}{8}k = \frac{1}{2}k$`, m`Numbers: $-4$. $\;j$: $3j$.`, m`**Answer:** $\frac{1}{2}k - 4 + 3j$`]
      },
      's6-c': {
        type: 'expr',
        prompt: m`A triangle has sides of $x + 2.5$, $2x - 1$, and $3x + 4$ inches. Write a simplified expression for its perimeter.`,
        answer: '6x + 5.5', rules: { maxTerms: 2, noParens: true },
        hints: [m`Add all three sides.`, m`$x + 2x + 3x$ and $2.5 - 1 + 4$`],
        steps: [m`$x$ terms: $6x$`, m`Numbers: $2.5 - 1 + 4 = 5.5$`, m`**Answer:** $6x + 5.5$ inches`]
      },
      's7-a': {
        type: 'number',
        prompt: m`A tank holds 840 liters of water. It drains at 22.5 liters per minute. How many liters are left after 12 minutes?`,
        answer: '570', unit: 'liters',
        hints: [m`$840 - 22.5m$`, m`Substitute $m = 12$.`],
        steps: [m`$22.5 \times 12 = 270$`, m`$840 - 270 = 570$`, m`**Answer:** 570 liters`]
      },
      's7-b': {
        type: 'number',
        prompt: m`A bucket has 4.25 gallons of water. Rain adds 0.5 gallon each hour. How much water is in the bucket after 7 hours?`,
        answer: '7.75', unit: 'gallons',
        hints: [m`$4.25 + 0.5h$`, m`Substitute $h = 7$.`],
        steps: [m`$0.5 \times 7 = 3.5$`, m`$4.25 + 3.5 = 7.75$`, m`**Answer:** 7.75 gallons`]
      },
      's7-c': {
        type: 'parts',
        prompt: m`A diver starts 12.5 feet below the surface, at $-12.5$ feet. She swims down 3.5 feet each minute.`,
        parts: [
          { label: 'A', prompt: m`Write an expression for her location after $t$ minutes.`, type: 'expr', answer: '-12.5 - 3.5t' },
          { label: 'B', prompt: m`What is her location after 4 minutes?`, type: 'number', answer: '-26.5', unit: 'feet' }
        ],
        hints: [m`Start at $-12.5$. Going down means subtract.`, m`$-12.5 - 3.5(4)$`],
        steps: [m`**Part A:** $-12.5 - 3.5t$`, m`$-12.5 - 14 = -26.5$`, m`**Part B:** $-26.5$ feet`]
      },
      's8-a': {
        type: 'multi',
        prompt: m`Select **all** the correct ways to factor $-7x - 21$.`,
        options: [m`$-7(x + 3)$`, m`$7(x + 3)$`, m`$7(-x - 3)$`, m`$-7(x - 3)$`, m`$7(x - 3)$`],
        correct: [0, 2],
        hints: [m`Expand each choice.`, m`$-7(x + 3) = -7x - 21$`],
        steps: [m`$-7(x + 3)$ ✓ and $7(-x - 3)$ ✓ both give $-7x - 21$.`, m`The others give $7x + 21$, $-7x + 21$, or $7x - 21$ ✗.`, m`**Answer:** $-7(x + 3)$ and $7(-x - 3)$`]
      },
      's8-b': {
        type: 'expr',
        prompt: m`Factor out $-9$ from the expression.

$$-9k + 27$$`,
        answer: '-9(k - 3)', rules: { gcf: 9 },
        hints: [m`$-9k \div (-9) = k$`, m`$27 \div (-9) = -3$`],
        steps: [m`$-9(k - 3)$`, m`Check: $-9k + 27$ ✓`, m`**Answer:** $-9(k - 3)$`]
      },
      's8-c': {
        type: 'multi',
        prompt: m`Select **all** the expressions equivalent to $-10n - 15$.`,
        options: [m`$-5(2n + 3)$`, m`$5(-2n - 3)$`, m`$-5(2n - 3)$`, m`$5(2n + 3)$`, m`$-1(10n + 15)$`],
        correct: [0, 1, 4],
        hints: [m`Expand each choice.`, m`It must expand to exactly $-10n - 15$.`],
        steps: [m`$-5(2n + 3)$ ✓, $\;5(-2n - 3)$ ✓, $\;-1(10n + 15)$ ✓`, m`$-5(2n - 3) = -10n + 15$ ✗. $\;5(2n + 3) = 10n + 15$ ✗.`, m`**Answer:** $-5(2n + 3)$, $\;5(-2n - 3)$, and $-1(10n + 15)$`]
      },
      's9-a': {
        type: 'matrix',
        prompt: m`Match each expression to its equivalent expression.`,
        columns: [m`$4x - 8$`, m`$-4x + 8$`, m`$4x + 8$`],
        rows: [
          { label: m`$4(x - 2)$`, correct: 0 },
          { label: m`$\frac{1}{3}(12x + 24)$`, correct: 2 },
          { label: m`$-4(x - 2)$`, correct: 1 },
          { label: m`$-(8 - 4x)$`, correct: 0 }
        ],
        hints: [m`Expand each expression.`, m`$-(8 - 4x) = -8 + 4x$`],
        steps: [m`$4(x - 2) = 4x - 8$`, m`$\frac{1}{3}(12x + 24) = 4x + 8$`, m`$-4(x - 2) = -4x + 8$`, m`$-(8 - 4x) = 4x - 8$`]
      },
      's9-b': {
        type: 'matrix',
        prompt: m`Match each expression to its equivalent expression.`,
        columns: [m`$5x - 3$`, m`$-5x + 3$`, m`$5x + 3$`],
        rows: [
          { label: m`$\frac{1}{3}(15x - 9)$`, correct: 0 },
          { label: m`$3 - 5x$`, correct: 1 },
          { label: m`$-\frac{1}{2}(10x - 6)$`, correct: 1 },
          { label: m`$\frac{5}{6}(6x) + 3$`, correct: 2 }
        ],
        hints: [m`Multiply the fraction by each term.`, m`$3 - 5x$ is the same as $-5x + 3$.`],
        steps: [m`$\frac{1}{3}(15x - 9) = 5x - 3$`, m`$3 - 5x = -5x + 3$`, m`$-\frac{1}{2}(10x - 6) = -5x + 3$`, m`$\frac{5}{6}(6x) + 3 = 5x + 3$`]
      },
      's9-c': {
        type: 'mc',
        prompt: m`Which expression is equivalent to $-\frac{2}{5}(15x - 20)$?`,
        options: [m`$-6x + 8$`, m`$-6x - 8$`, m`$6x - 8$`, m`$-6x + 20$`],
        correct: 0,
        hints: [m`$-\frac{2}{5}(15x) = -6x$`, m`$-\frac{2}{5}(-20) = 8$`],
        steps: [m`$-6x$`, m`$+8$`, m`**Answer:** $-6x + 8$`]
      },
      's10-a': {
        type: 'parts',
        prompt: m`Consider the expression $16a + 24c$.`,
        parts: [
          { label: 'A', prompt: m`Factor the expression using the GCF.`, type: 'expr', answer: '8(2a + 3c)', rules: { gcf: 8 } },
          { label: 'B', prompt: m`What is the value of the expression when $a = -3$ and $c = 1$?`, type: 'number', answer: '-24' }
        ],
        hints: [m`The GCF of 16 and 24 is 8.`, m`$8(2(-3) + 3(1))$`],
        steps: [m`**Part A:** $8(2a + 3c)$`, m`$8(-6 + 3) = 8(-3)$`, m`**Part B:** $-24$`]
      },
      's10-b': {
        type: 'parts',
        prompt: m`Consider the expression $27m - 18n$.`,
        parts: [
          { label: 'A', prompt: m`Factor the expression using the GCF.`, type: 'expr', answer: '9(3m - 2n)', rules: { gcf: 9 } },
          { label: 'B', prompt: m`What is the value of the expression when $m = -1$ and $n = 2$?`, type: 'number', answer: '-63' }
        ],
        hints: [m`The GCF of 27 and 18 is 9.`, m`$9(3(-1) - 2(2))$`],
        steps: [m`**Part A:** $9(3m - 2n)$`, m`$9(-3 - 4) = 9(-7)$`, m`**Part B:** $-63$`]
      },
      's10-c': {
        type: 'parts',
        prompt: m`Consider the expression $-24p + 40q$.`,
        parts: [
          { label: 'A', prompt: m`Factor the expression using the GCF.`, type: 'expr', answer: '8(-3p + 5q)', rules: { gcf: 8 } },
          { label: 'B', prompt: m`What is the value of the expression when $p = -2$ and $q = -1$?`, type: 'number', answer: '8' }
        ],
        hints: [m`The GCF of 24 and 40 is 8.`, m`$8(-3(-2) + 5(-1))$`],
        steps: [m`**Part A:** $8(-3p + 5q)$`, m`$8(6 - 5) = 8(1)$`, m`**Part B:** $8$`]
      },
      's11-a': {
        type: 'parts',
        prompt: m`Consider the expression

$$5a - 3d + 14 + 7a - 9d - 2$$`,
        parts: [
          { label: 'A', prompt: m`Simplify the expression.`, type: 'expr', answer: '12a - 12d + 12', rules: { maxTerms: 3, noParens: true } },
          { label: 'B', prompt: m`Factor the simplified expression using the GCF.`, type: 'expr', answer: '12(a - d + 1)', rules: { gcf: 12 } },
          { label: 'C', prompt: m`What is the value when $a = 2$ and $d = -1$?`, type: 'number', answer: '48' }
        ],
        hints: [m`Combine: $5a + 7a$, $\;-3d - 9d$, $\;14 - 2$.`, m`The GCF is 12.`],
        steps: [m`**Part A:** $12a - 12d + 12$`, m`**Part B:** $12(a - d + 1)$`, m`$12(2 + 1 + 1) = 12(4)$`, m`**Part C:** $48$`]
      },
      's11-b': {
        type: 'parts',
        prompt: m`Consider the expression

$$-6x + 5y + 4 + 2x - 9y - 12$$`,
        parts: [
          { label: 'A', prompt: m`Simplify the expression.`, type: 'expr', answer: '-4x - 4y - 8', rules: { maxTerms: 3, noParens: true } },
          { label: 'B', prompt: m`Factor the simplified expression using the GCF.`, type: 'expr', answer: '-4(x + y + 2)', rules: { gcf: 4 } },
          { label: 'C', prompt: m`What is the value when $x = 3$ and $y = -1$?`, type: 'number', answer: '-16' }
        ],
        hints: [m`Combine: $-6x + 2x$, $\;5y - 9y$, $\;4 - 12$.`, m`The GCF is 4. You can factor out $4$ or $-4$.`],
        steps: [m`**Part A:** $-4x - 4y - 8$`, m`**Part B:** $-4(x + y + 2)$`, m`$-4(3 + (-1) + 2) = -4(4)$`, m`**Part C:** $-16$`]
      },
      's11-c': {
        type: 'parts',
        prompt: m`Consider the expression

$$8m + 3n - 10 - 2m + 6n + 25$$`,
        parts: [
          { label: 'A', prompt: m`Simplify the expression.`, type: 'expr', answer: '6m + 9n + 15', rules: { maxTerms: 3, noParens: true } },
          { label: 'B', prompt: m`Factor the simplified expression using the GCF.`, type: 'expr', answer: '3(2m + 3n + 5)', rules: { gcf: 3 } },
          { label: 'C', prompt: m`What is the value when $m = -5$ and $n = 2$?`, type: 'number', answer: '3' }
        ],
        hints: [m`Combine: $8m - 2m$, $\;3n + 6n$, $\;-10 + 25$.`, m`The GCF of 6, 9, and 15 is 3.`],
        steps: [m`**Part A:** $6m + 9n + 15$`, m`**Part B:** $3(2m + 3n + 5)$`, m`$3(-10 + 6 + 5) = 3(1)$`, m`**Part C:** $3$`]
      },
      's12-a': {
        type: 'multi',
        prompt: m`Leo has 72 trading cards. He sells 8 cards each day for $d$ days. Select **all** the expressions that show how many cards he has left.`,
        options: [m`$72 - 8d$`, m`$8(9 - d)$`, m`$8d - 72$`, m`$-8d + 72$`, m`$72 + 8d$`],
        correct: [0, 1, 3],
        hints: [m`Start with 72 and subtract $8d$.`, m`$8(9 - d) = 72 - 8d$`],
        steps: [m`$72 - 8d$ ✓, $\;8(9 - d)$ ✓, $\;-8d + 72$ ✓`, m`$8d - 72$ is backwards ✗. $72 + 8d$ adds cards ✗.`, m`**Answer:** $72 - 8d$, $\;8(9 - d)$, and $-8d + 72$`]
      },
      's12-b': {
        type: 'multi',
        prompt: m`A phone plan costs \$30 to start plus \$10 each month. Select **all** the expressions that show the cost for $m$ months.`,
        options: [m`$30 + 10m$`, m`$10(m + 3)$`, m`$30m + 10$`, m`$10m + 30$`, m`$10(m - 3)$`],
        correct: [0, 1, 3],
        hints: [m`Start with 30 and add $10m$.`, m`$10(m + 3) = 10m + 30$`],
        steps: [m`$30 + 10m$ ✓, $\;10m + 30$ ✓, $\;10(m + 3)$ ✓`, m`$30m + 10$ switches the numbers ✗. $10(m - 3) = 10m - 30$ ✗.`, m`**Answer:** $30 + 10m$, $\;10(m + 3)$, and $10m + 30$`]
      },
      's12-c': {
        type: 'expr',
        prompt: m`A club pays \$45 to rent a room plus \$15 per member for food. The cost for $n$ members is $15n + 45$. Write the cost in factored form using the GCF.`,
        answer: '15(n + 3)', rules: { gcf: 15 },
        hints: [m`The GCF of 15 and 45 is 15.`, m`$15n \div 15 = n$ and $45 \div 15 = 3$.`],
        steps: [m`$15n + 45 = 15(n) + 15(3)$`, m`**Answer:** $15(n + 3)$`]
      }
    }
  });
})();
