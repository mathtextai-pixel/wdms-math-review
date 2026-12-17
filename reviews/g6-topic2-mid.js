/*
 * Grade 6 · Topic 2 Mid-Topic Quiz Review — Integers and Rational Numbers (Lessons 2-1 to 2-3)
 *
 * The sections follow the question types on the Topic 2 Mid-Topic Assessment, in order.
 * The problems come from Lessons 2-1 to 2-3 (not from the quiz itself).
 * Number lines are pictures in assets/img/g6-topic2-mid/ (made by a small script, so they are exact).
 *
 * Text rules:  $...$ is math,  \$ is a dollar sign,  **bold**,  a blank line starts a new paragraph.
 */
(function () {
  var m = String.raw;
  var img = function (name, alt) { return { src: 'assets/img/g6-topic2-mid/' + name + '.svg', alt: alt }; };

  WDMS.registerReview({
    id: 'g6-topic2-mid',
    grade: 6,
    assessment: 'quiz',
    learning: true,
    title: 'Topic 2 Mid-Topic Quiz Review',
    subtitle: 'Integers, Rational Numbers, and Absolute Value',

    sections: [
      { id: 's1', title: 'Opposites', lesson: '2-1', blurb: 'Same distance from 0, on opposite sides.' },
      { id: 's2', title: 'Integers in real situations', lesson: '2-1', blurb: 'Positive, negative, and what 0 means.' },
      { id: 's3', title: 'Rational numbers on a number line', lesson: '2-2', blurb: 'Read, compare, and order fractions and decimals.' },
      { id: 's4', title: 'Absolute value', lesson: '2-3', blurb: 'The distance a number is from 0.' },
      { id: 's5', title: 'Closest to zero', lesson: '2-3', blurb: 'Use absolute value to find what is closest to 0.' },
      { id: 's6', title: 'Debts and balances', lesson: '2-3', blurb: 'A negative balance means money owed.' }
    ],

    problems: [
      /* ------------------------------------------------------------------ *
       * 1 · Opposites (Lesson 2-1)
       * ------------------------------------------------------------------ */
      {
        id: 's1-a', section: 's1', type: 'mc',
        prompt: m`What are **opposites**?`,
        options: [
          'Two numbers that are the same distance from 0 on opposite sides of 0',
          'Two numbers that add up to 10',
          'A number and the number that comes right after it',
          'Two numbers that are both negative'
        ],
        correct: 0,
        hints: [m`Think of 5 and $-5$ on a number line.`, m`How far is each from 0? Which side is each on?`],
        steps: [
          m`5 is 5 units to the right of 0, and $-5$ is 5 units to the left.`,
          m`Opposites are the same distance from 0, on opposite sides.`,
          m`**Answer:** the first choice`
        ]
      },
      {
        id: 's1-b', section: 's1', type: 'number',
        prompt: m`What is the opposite of $-27$?`,
        answer: '27',
        hints: [m`$-27$ is 27 units to the left of 0.`, m`Its opposite is 27 units to the **right** of 0.`],
        steps: [m`$-27$ is 27 units left of 0.`, m`The opposite is 27 units right of 0.`, m`**Answer:** 27`]
      },
      {
        id: 's1-c', section: 's1', type: 'number',
        prompt: m`Simplify $-(-14)$.`,
        answer: '14',
        hints: [m`$-(-14)$ means "the opposite of $-14$."`, m`What number is the same distance from 0 as $-14$, on the other side?`],
        steps: [m`$-(-14)$ is the opposite of $-14$.`, m`The opposite of $-14$ is 14.`, m`**Answer:** 14`]
      },
      {
        id: 's1-d', section: 's1', type: 'multi',
        prompt: m`Select **all** the pairs of opposites.`,
        options: [m`$8$ and $-8$`, m`$-3.5$ and $3.5$`, m`$\frac{1}{2}$ and $2$`, m`$-6$ and $-(-6)$`, m`$0$ and $1$`],
        correct: [0, 1, 3],
        hints: [m`Opposites have the same digits but different signs.`, m`Simplify $-(-6)$ first.`],
        steps: [
          m`$8, -8$ ✓ $\quad -3.5, 3.5$ ✓`,
          m`$-(-6) = 6$, so $-6$ and $6$ ✓`,
          m`$\frac{1}{2}$ and 2 are not the same distance from 0. 0 and 1 are not opposites.`,
          m`**Answer:** the first, second, and fourth pairs`
        ]
      },
      {
        id: 's1-e', section: 's1', type: 'number',
        prompt: m`A number is 9 units from 0 and is to the **left** of 0. What is the opposite of the number?`,
        answer: '9',
        hints: [m`Left of 0 means negative. The number is $-9$.`, m`What is the opposite of $-9$?`],
        steps: [m`9 units left of 0 is $-9$.`, m`The opposite of $-9$ is 9.`, m`**Answer:** 9`]
      },

      /* ------------------------------------------------------------------ *
       * 2 · Integers in real situations (Lesson 2-1)
       * ------------------------------------------------------------------ */
      {
        id: 's2-a', section: 's2', type: 'number',
        prompt: m`A submarine is 250 feet below sea level. Write an integer for its position.`,
        answer: '-250', unit: 'ft',
        hints: [m`Sea level is 0.`, m`**Below** sea level is negative.`],
        steps: [m`Sea level is 0, and below it is negative.`, m`**Answer:** $-250$`]
      },
      {
        id: 's2-b', section: 's2', type: 'multi',
        prompt: m`Leo's game score starts at 0. He earns 35 points. Then he loses 50 points. Select **all** the true statements.`,
        options: [
          m`Earning 35 points can be shown as $+35$.`,
          m`Losing 50 points can be shown as $-50$.`,
          m`After both, his score is $-15$.`,
          m`In this game, 0 means Leo has a lot of points.`,
          m`His final score is positive.`
        ],
        correct: [0, 1, 2],
        hints: [m`A gain is positive and a loss is negative.`, m`From 35, losing 35 gets back to 0. He loses 15 more.`],
        steps: [
          m`Earn 35: $+35$ ✓. Lose 50: $-50$ ✓`,
          m`From 35, losing 35 takes him to 0. He still loses 15 more, so his score is $-15$ ✓.`,
          m`0 means no points, and $-15$ is negative, so the last two are false.`,
          m`**Answer:** the first three statements`
        ]
      },
      {
        id: 's2-c', section: 's2', type: 'mc',
        prompt: m`The temperature is $-8^\circ$F. Which describes this temperature?`,
        options: ['8 degrees below zero', '8 degrees above zero', 'Exactly zero degrees', '80 degrees below zero'],
        correct: 0,
        hints: [m`0 degrees is the starting point.`, m`A negative temperature is below zero.`],
        steps: [m`Negative means below 0.`, m`**Answer:** 8 degrees below zero`]
      },
      {
        id: 's2-d', section: 's2', type: 'number',
        prompt: m`In a building, the ground floor is 0. The parking garage is 3 floors **below** the ground floor. Write an integer for the garage floor.`,
        answer: '-3',
        hints: [m`Above the ground floor is positive.`, m`Below is negative.`],
        steps: [m`Below the ground floor is negative.`, m`**Answer:** $-3$`]
      },
      {
        id: 's2-e', section: 's2', type: 'mc',
        prompt: m`Which situation could be represented by $-20$?`,
        options: [m`Taking \$20 out of a bank account`, m`Putting \$20 into a bank account`, 'Flying 20 feet above sea level', 'Gaining 20 yards in a football game'],
        correct: 0,
        hints: [m`Negative numbers show losses, decreases, or positions below 0.`, m`Which choice takes something away?`],
        steps: [m`Taking money out lowers the balance, so it is negative.`, m`The other three are increases or positions above 0.`, m`**Answer:** taking \$20 out of a bank account`]
      },

      /* ------------------------------------------------------------------ *
       * 3 · Rational numbers on a number line (Lesson 2-2)
       * ------------------------------------------------------------------ */
      {
        id: 's3-a', section: 's3', type: 'parts',
        prompt: m`What number is at point $P$?`,
        image: img('nl-p', 'Number line from -2 to 0 with a tick mark every one fourth. Point P is on the first tick mark to the right of -1.5, which is 1 tick to the left of -1.'),
        parts: [
          { label: 'A', prompt: 'Write it as a decimal.', type: 'number', answer: '-1.25' },
          { label: 'B', prompt: 'Write it as a mixed number.', type: 'number', answer: '-1 1/4' }
        ],
        hints: [m`There are 4 spaces between $-2$ and $-1$, so each space is $\frac{1}{4}$.`, m`$P$ is 1 space to the **left** of $-1$.`],
        steps: [
          m`Each space is $\frac{1}{4}$, or 0.25.`,
          m`$P$ is $\frac{1}{4}$ to the left of $-1$: $-1\frac{1}{4}$`,
          m`**Answer:** $-1.25$ and $-1\frac{1}{4}$`
        ]
      },
      {
        id: 's3-b', section: 's3', type: 'number',
        prompt: m`What number is at point $Q$? Write it as a fraction.`,
        image: img('nl-q', 'Number line from -1 to 1 with a tick mark every one fifth. Point Q is on the second tick mark to the right of -1.'),
        answer: '-3/5',
        hints: [m`There are 5 spaces between $-1$ and 0, so each space is $\frac{1}{5}$.`, m`Count spaces from 0 to $Q$.`],
        steps: [m`Each space is $\frac{1}{5}$.`, m`$Q$ is 3 spaces left of 0: $-\frac{3}{5}$ (or $-0.6$)`, m`**Answer:** $-\frac{3}{5}$`]
      },
      {
        id: 's3-c', section: 's3', type: 'matrix',
        prompt: m`Compare each pair of numbers.`,
        columns: ['<', '>', '='],
        rows: [
          { label: m`$-\frac{1}{3}$ ___ $-0.3$`, correct: 0 },
          { label: m`$-2\frac{1}{2}$ ___ $-2.4$`, correct: 0 },
          { label: m`$0.75$ ___ $-0.8$`, correct: 1 },
          { label: m`$-1.5$ ___ $-1\frac{1}{2}$`, correct: 2 }
        ],
        hints: [m`On a number line, the number farther **right** is greater.`, m`For two negatives, the one closer to 0 is greater. $-\frac{1}{3} \approx -0.333$.`],
        steps: [
          m`$-0.333... < -0.3$ because $-0.3$ is closer to 0.`,
          m`$-2.5 < -2.4$ because $-2.4$ is closer to 0.`,
          m`A positive is greater than a negative: $0.75 > -0.8$.`,
          m`$-1.5 = -1\frac{1}{2}$`
        ]
      },
      {
        id: 's3-d', section: 's3', type: 'mc',
        prompt: m`Order from **least** to **greatest**: $\;-1.5,\; \frac{1}{2},\; -\frac{3}{4},\; 0.25$`,
        options: [
          m`$-1.5,\; -\frac{3}{4},\; 0.25,\; \frac{1}{2}$`,
          m`$-\frac{3}{4},\; -1.5,\; 0.25,\; \frac{1}{2}$`,
          m`$0.25,\; \frac{1}{2},\; -\frac{3}{4},\; -1.5$`,
          m`$-1.5,\; -\frac{3}{4},\; \frac{1}{2},\; 0.25$`
        ],
        correct: 0,
        hints: [m`Write each as a decimal: $\frac{1}{2} = 0.5$, $-\frac{3}{4} = -0.75$.`, m`The negative farthest from 0 is the least.`],
        steps: [m`Decimals: $-1.5,\; 0.5,\; -0.75,\; 0.25$`, m`Least to greatest: $-1.5,\; -0.75,\; 0.25,\; 0.5$`, m`**Answer:** the first choice`]
      },
      {
        id: 's3-e', section: 's3', type: 'mc',
        prompt: m`Which point is at $-1\frac{3}{4}$?`,
        image: img('nl-letters', 'Number line from -3 to 2 with tick marks every one fourth. Point B is 1 tick left of -2, point A is 1 tick right of -2, point C is 1 tick right of -1, and point D is 1 tick left of 2.'),
        options: ['A', 'B', 'C', 'D'],
        correct: 0,
        hints: [m`$-1\frac{3}{4}$ is between $-2$ and $-1$.`, m`It is $\frac{3}{4}$ to the left of $-1$, which is $\frac{1}{4}$ to the right of $-2$.`],
        steps: [m`$-1\frac{3}{4}$ is between $-2$ and $-1$, just $\frac{1}{4}$ to the right of $-2$.`, m`That is point A. (B is $-2\frac{1}{4}$, C is $-\frac{3}{4}$, D is $1\frac{3}{4}$.)`, m`**Answer:** A`]
      },

      /* ------------------------------------------------------------------ *
       * 4 · Absolute value (Lesson 2-3)
       * ------------------------------------------------------------------ */
      {
        id: 's4-a', section: 's4', type: 'number',
        prompt: m`Find $\lvert -8.5\rvert $.`,
        answer: '8.5',
        hints: [m`Absolute value is the distance from 0.`, m`Distance is never negative.`],
        steps: [m`$-8.5$ is 8.5 units from 0.`, m`**Answer:** 8.5`]
      },
      {
        id: 's4-b', section: 's4', type: 'multi',
        prompt: m`The absolute value of a number is 23. Select **all** the numbers it could be.`,
        options: [m`$23$`, m`$-23$`, m`$0$`, m`$32$`, m`$-32$`],
        correct: [0, 1],
        hints: [m`Which numbers are 23 units from 0?`, m`There is one on each side of 0.`],
        steps: [m`$\lvert 23\rvert = 23$ and $\lvert -23\rvert = 23$.`, m`**Answer:** 23 and $-23$`]
      },
      {
        id: 's4-c', section: 's4', type: 'mc',
        prompt: m`Order from **least** to **greatest**: $\;\lvert -7\rvert ,\; \lvert 3\rvert ,\; \lvert -4.5\rvert ,\; \lvert 0\rvert $`,
        options: [
          m`$\lvert 0\rvert ,\; \lvert 3\rvert ,\; \lvert -4.5\rvert ,\; \lvert -7\rvert $`,
          m`$\lvert -7\rvert ,\; \lvert -4.5\rvert ,\; \lvert 0\rvert ,\; \lvert 3\rvert $`,
          m`$\lvert 0\rvert ,\; \lvert -7\rvert ,\; \lvert -4.5\rvert ,\; \lvert 3\rvert $`,
          m`$\lvert 3\rvert ,\; \lvert -4.5\rvert ,\; \lvert 0\rvert ,\; \lvert -7\rvert $`
        ],
        correct: 0,
        hints: [m`Find each absolute value first.`, m`$\lvert -7\rvert = 7$, $\lvert 3\rvert = 3$, $\lvert -4.5\rvert = 4.5$, $\lvert 0\rvert = 0$`],
        steps: [m`Values: 7, 3, 4.5, 0`, m`Least to greatest: 0, 3, 4.5, 7`, m`**Answer:** $\lvert 0\rvert , \lvert 3\rvert , \lvert -4.5\rvert , \lvert -7\rvert $`]
      },
      {
        id: 's4-d', section: 's4', type: 'matrix',
        prompt: m`Compare each pair.`,
        columns: ['<', '>', '='],
        rows: [
          { label: m`$\lvert -6\rvert $ ___ $\lvert 5\rvert $`, correct: 1 },
          { label: m`$\lvert -2.5\rvert $ ___ $\lvert 2.5\rvert $`, correct: 2 },
          { label: m`$\lvert -\frac{1}{2}\rvert $ ___ $\lvert 0.6\rvert $`, correct: 0 },
          { label: m`$\lvert -3\rvert $ ___ $-3$`, correct: 1 }
        ],
        hints: [m`Find each absolute value first.`, m`$\lvert -\frac{1}{2}\rvert = 0.5$`],
        steps: [m`$6 > 5$ $\quad 2.5 = 2.5$`, m`$0.5 < 0.6$`, m`$\lvert -3\rvert = 3$, and $3 > -3$`]
      },
      {
        id: 's4-e', section: 's4', type: 'number',
        prompt: m`How far is $-15.4$ from 0 on a number line?`,
        answer: '15.4', unit: 'units',
        hints: [m`The distance from 0 is the absolute value.`, m`$\lvert -15.4\rvert $`],
        steps: [m`$\lvert -15.4\rvert = 15.4$`, m`**Answer:** 15.4 units`]
      },

      /* ------------------------------------------------------------------ *
       * 5 · Closest to zero (Lesson 2-3)
       * ------------------------------------------------------------------ */
      {
        id: 's5-a', section: 's5', type: 'mc',
        prompt: m`The table shows how deep four fish are swimming. Which fish is closest to sea level?`,
        table: { headers: ['Fish', 'Position (m)'], rows: [['Angelfish', '−3.5'], ['Clownfish', '−1.2'], ['Grouper', '−6'], ['Eel', '−0.9']] },
        options: ['Angelfish', 'Clownfish', 'Grouper', 'Eel'],
        correct: 3,
        hints: [m`Closest to sea level means the smallest absolute value.`, m`$\lvert -0.9\rvert = 0.9$ and $\lvert -1.2\rvert = 1.2$`],
        steps: [m`Distances: 3.5, 1.2, 6, 0.9`, m`0.9 is the smallest.`, m`**Answer:** Eel`]
      },
      {
        id: 's5-b', section: 's5', type: 'mc',
        prompt: m`The table shows four towns' heights compared to sea level. Which town is closest to sea level?`,
        table: { headers: ['Town', 'Position (m)'], rows: [['A', '12'], ['B', '−8'], ['C', '3.5'], ['D', '−4']] },
        options: ['Town A', 'Town B', 'Town C', 'Town D'],
        correct: 2,
        hints: [m`Use the absolute value of each number, positive or negative.`, m`Distances: 12, 8, 3.5, 4`],
        steps: [m`$\lvert 12\rvert = 12$, $\lvert -8\rvert = 8$, $\lvert 3.5\rvert = 3.5$, $\lvert -4\rvert = 4$`, m`3.5 is the smallest distance.`, m`**Answer:** Town C`]
      },
      {
        id: 's5-c', section: 's5', type: 'mc',
        prompt: m`A bird flies $13\frac{1}{2}$ feet above sea level. A fish swims $15\frac{1}{4}$ feet below sea level. A crab is 9 feet below sea level. A kite is 14 feet above sea level. Which is **farthest** from sea level?`,
        options: ['The bird', 'The fish', 'The crab', 'The kite'],
        correct: 1,
        hints: [m`Compare distances from 0, not signs.`, m`$15\frac{1}{4}$ vs. 14 vs. $13\frac{1}{2}$ vs. 9`],
        steps: [m`Distances: $13\frac{1}{2}$, $15\frac{1}{4}$, 9, 14`, m`$15\frac{1}{4}$ is the greatest.`, m`**Answer:** the fish`]
      },
      {
        id: 's5-d', section: 's5', type: 'number',
        prompt: m`The low temperatures for four days were $-6^\circ$F, $4^\circ$F, $-3^\circ$F, and $7^\circ$F. Which temperature was closest to $0^\circ$F?`,
        answer: '-3', unit: '°F',
        hints: [m`Find each distance from 0: 6, 4, 3, 7.`, m`Keep the sign of the temperature in your answer.`],
        steps: [m`Distances from 0: 6, 4, 3, 7`, m`$-3$ is only 3 degrees from 0.`, m`**Answer:** $-3^\circ$F`]
      },
      {
        id: 's5-e', section: 's5', type: 'mc',
        prompt: m`Order these positions from **closest to** to **farthest from** sea level: $\;-2.5$ m, $\;1.8$ m, $\;-0.7$ m, $\;3$ m`,
        options: [
          m`$-0.7,\; 1.8,\; -2.5,\; 3$`,
          m`$-2.5,\; -0.7,\; 1.8,\; 3$`,
          m`$3,\; -2.5,\; 1.8,\; -0.7$`,
          m`$-0.7,\; -2.5,\; 1.8,\; 3$`
        ],
        correct: 0,
        hints: [m`Order by absolute value.`, m`Distances: 2.5, 1.8, 0.7, 3`],
        steps: [m`Distances: 0.7, 1.8, 2.5, 3`, m`**Answer:** $-0.7,\; 1.8,\; -2.5,\; 3$`]
      },

      /* ------------------------------------------------------------------ *
       * 6 · Debts and balances (Lesson 2-3)
       * ------------------------------------------------------------------ */
      {
        id: 's6-a', section: 's6', type: 'mc',
        prompt: m`Three accounts have these balances: Account A: $-\$45.30$, Account B: $-\$62.10$, Account C: $-\$38.95$. Which account owes the **least** money?`,
        options: ['Account A', 'Account B', 'Account C', 'They all owe the same'],
        correct: 2,
        hints: [m`A negative balance is a debt. The amount owed is the absolute value.`, m`Which absolute value is smallest?`],
        steps: [m`Debts: \$45.30, \$62.10, \$38.95`, m`\$38.95 is the smallest debt.`, m`**Answer:** Account C`]
      },
      {
        id: 's6-b', section: 's6', type: 'mc',
        prompt: m`Which balance represents a debt **greater than** \$40?`,
        options: [m`$-\$35$`, m`$-\$52$`, m`$\$60$`, m`$-\$40$`],
        correct: 1,
        hints: [m`A debt is a **negative** balance.`, m`The debt is the absolute value. Which is more than 40?`],
        steps: [m`\$60 is not a debt (it is positive).`, m`Debts: \$35, \$52, \$40. Only \$52 is greater than \$40.`, m`**Answer:** $-\$52$`]
      },
      {
        id: 's6-c', section: 's6', type: 'multi',
        prompt: m`Select **all** the balances that show a debt of **more than** \$25.`,
        options: [m`$-\$30$`, m`$-\$18$`, m`$\$40$`, m`$-\$25.50$`, m`$-\$24.99$`],
        correct: [0, 3],
        hints: [m`Only negative balances are debts.`, m`Compare each absolute value to 25.`],
        steps: [m`Debts: \$30 ✓, \$18, \$25.50 ✓, \$24.99`, m`\$40 is not a debt.`, m`**Answer:** $-\$30$ and $-\$25.50$`]
      },
      {
        id: 's6-d', section: 's6', type: 'number',
        prompt: m`Kim's account balance is $-\$83.40$. How much money does she owe?`,
        answer: '83.40', prefix: '$',
        hints: [m`The amount owed is the absolute value of the balance.`, m`$\lvert -83.40\rvert $`],
        steps: [m`$\lvert -83.40\rvert = 83.40$`, m`**Answer:** She owes \$83.40.`]
      },
      {
        id: 's6-e', section: 's6', type: 'mc',
        prompt: m`Order these balances from the one that owes the **least** to the one that owes the **most**: $\;-\$12,\; -\$40,\; -\$7.50,\; -\$25$`,
        options: [
          m`$-\$7.50,\; -\$12,\; -\$25,\; -\$40$`,
          m`$-\$40,\; -\$25,\; -\$12,\; -\$7.50$`,
          m`$-\$12,\; -\$7.50,\; -\$25,\; -\$40$`,
          m`$-\$7.50,\; -\$25,\; -\$12,\; -\$40$`
        ],
        correct: 0,
        hints: [m`The amount owed is the absolute value.`, m`Debts: 12, 40, 7.50, 25`],
        steps: [m`Debts from least to most: \$7.50, \$12, \$25, \$40`, m`**Answer:** $-\$7.50,\; -\$12,\; -\$25,\; -\$40$`]
      }
    ],

    /* ---------------------------------------------------------------------- *
     * "Try one like it": a matching problem for each problem above.
     * ---------------------------------------------------------------------- */
    twins: {
      's1-a': {
        type: 'mc',
        prompt: m`Which pair of numbers are opposites?`,
        options: [m`$-12$ and $12$`, m`$-12$ and $-\frac{1}{12}$`, m`$12$ and $21$`, m`$-12$ and $0$`],
        correct: 0,
        hints: [m`Opposites are the same distance from 0.`, m`They are on opposite sides of 0.`],
        steps: [m`$-12$ and 12 are both 12 units from 0, on opposite sides.`, m`**Answer:** $-12$ and 12`]
      },
      's1-b': {
        type: 'number',
        prompt: m`What is the opposite of 41?`,
        answer: '-41',
        hints: [m`41 is to the right of 0.`, m`Its opposite is to the left.`],
        steps: [m`The opposite of 41 is $-41$.`, m`**Answer:** $-41$`]
      },
      's1-c': {
        type: 'number',
        prompt: m`Simplify $-(-(-5))$.`,
        answer: '-5',
        hints: [m`Work from the inside: $-(-5) = 5$.`, m`Then take the opposite of 5.`],
        steps: [m`$-(-5) = 5$`, m`$-(5) = -5$`, m`**Answer:** $-5$`]
      },
      's1-d': {
        type: 'multi',
        prompt: m`Select **all** the pairs of opposites.`,
        options: [m`$2.7$ and $-2.7$`, m`$-(-4)$ and $-4$`, m`$\frac{1}{3}$ and $3$`, m`$5$ and $-(-5)$`, m`$-1$ and $1$`],
        correct: [0, 1, 4],
        hints: [m`Simplify first: $-(-4) = 4$ and $-(-5) = 5$.`, m`Opposites have different signs.`],
        steps: [m`$2.7, -2.7$ ✓ $\quad 4, -4$ ✓ $\quad -1, 1$ ✓`, m`5 and 5 are equal, not opposites.`, m`**Answer:** the first, second, and fifth pairs`]
      },
      's1-e': {
        type: 'number',
        prompt: m`A number is 15 units from 0 and is to the **right** of 0. What is the opposite of the number?`,
        answer: '-15',
        hints: [m`Right of 0 means the number is 15.`, m`Its opposite is on the left.`],
        steps: [m`The number is 15.`, m`**Answer:** $-15$`]
      },
      's2-a': {
        type: 'number',
        prompt: m`A cave is 85 meters below ground level. Write an integer for the bottom of the cave.`,
        answer: '-85', unit: 'm',
        hints: [m`Ground level is 0.`, m`Below is negative.`],
        steps: [m`Below ground level is negative.`, m`**Answer:** $-85$`]
      },
      's2-b': {
        type: 'multi',
        prompt: m`A store had \$0 in its tip jar. Workers put in \$22, then took out \$30 for a party. Select **all** the true statements.`,
        options: [
          m`Putting in \$22 can be shown as $+22$.`,
          m`Taking out \$30 can be shown as $-30$.`,
          m`The jar is now at $-8$, so the workers owe \$8.`,
          m`0 means the jar is full.`,
          m`Taking out \$30 can be shown as $+30$.`
        ],
        correct: [0, 1, 2],
        hints: [m`Putting in is positive; taking out is negative.`, m`From 22, taking out 22 gets to 0. They take out 8 more.`],
        steps: [m`$+22$ ✓ and $-30$ ✓`, m`$22 - 30$ leaves them 8 short: $-8$ ✓`, m`**Answer:** the first three statements`]
      },
      's2-c': {
        type: 'mc',
        prompt: m`A diver is at $-12$ feet. Which describes the diver's position?`,
        options: ['12 feet below sea level', '12 feet above sea level', 'At sea level', '120 feet below sea level'],
        correct: 0,
        hints: [m`Sea level is 0.`, m`Negative is below.`],
        steps: [m`$-12$ is below 0.`, m`**Answer:** 12 feet below sea level`]
      },
      's2-d': {
        type: 'number',
        prompt: m`A football team loses 7 yards on a play. Write an integer for the change in yards.`,
        answer: '-7', unit: 'yards',
        hints: [m`A gain is positive.`, m`A loss is negative.`],
        steps: [m`A loss is negative.`, m`**Answer:** $-7$`]
      },
      's2-e': {
        type: 'mc',
        prompt: m`Which situation could be represented by $+15$?`,
        options: ['Earning 15 points', m`Spending \$15`, 'Diving 15 feet below the surface', 'A temperature drop of 15 degrees'],
        correct: 0,
        hints: [m`Positive numbers show gains or increases.`, m`Which choice adds something?`],
        steps: [m`Earning is a gain, so it is positive.`, m`**Answer:** earning 15 points`]
      },
      's3-a': {
        type: 'parts',
        prompt: m`What number is at point $P$?`,
        image: img('nl-p-2', 'Number line from -4 to -2 with a tick mark every one fourth. Point P is 1 tick to the left of -2.'),
        parts: [
          { label: 'A', prompt: 'Write it as a decimal.', type: 'number', answer: '-2.25' },
          { label: 'B', prompt: 'Write it as a mixed number.', type: 'number', answer: '-2 1/4' }
        ],
        hints: [m`Each space is $\frac{1}{4}$.`, m`$P$ is 1 space left of $-2$.`],
        steps: [m`$P$ is $\frac{1}{4}$ to the left of $-2$.`, m`**Answer:** $-2.25$ and $-2\frac{1}{4}$`]
      },
      's3-b': {
        type: 'number',
        prompt: m`What number is at point $Q$? Write it as a fraction.`,
        image: img('nl-q-2', 'Number line from -1 to 1 with a tick mark every one fifth. Point Q is on the third tick mark to the right of -1.'),
        answer: '-2/5',
        hints: [m`Each space is $\frac{1}{5}$.`, m`Count spaces from 0 to $Q$.`],
        steps: [m`$Q$ is 2 spaces left of 0.`, m`**Answer:** $-\frac{2}{5}$`]
      },
      's3-c': {
        type: 'matrix',
        prompt: m`Compare each pair of numbers.`,
        columns: ['<', '>', '='],
        rows: [
          { label: m`$-0.6$ ___ $-\frac{2}{3}$`, correct: 1 },
          { label: m`$-3.2$ ___ $-3\frac{1}{4}$`, correct: 1 },
          { label: m`$-1$ ___ $0.1$`, correct: 0 },
          { label: m`$-\frac{3}{4}$ ___ $-0.75$`, correct: 2 }
        ],
        hints: [m`For negatives, the one closer to 0 is greater.`, m`$-\frac{2}{3} \approx -0.667$ and $-3\frac{1}{4} = -3.25$.`],
        steps: [m`$-0.6 > -0.667$ $\quad -3.2 > -3.25$`, m`$-1 < 0.1$ $\quad -0.75 = -0.75$`]
      },
      's3-d': {
        type: 'mc',
        prompt: m`Order from **least** to **greatest**: $\;\frac{3}{5},\; -2,\; -0.4,\; 1.1$`,
        options: [
          m`$-2,\; -0.4,\; \frac{3}{5},\; 1.1$`,
          m`$-0.4,\; -2,\; \frac{3}{5},\; 1.1$`,
          m`$1.1,\; \frac{3}{5},\; -0.4,\; -2$`,
          m`$-2,\; \frac{3}{5},\; -0.4,\; 1.1$`
        ],
        correct: 0,
        hints: [m`$\frac{3}{5} = 0.6$`, m`The negative farthest from 0 is the least.`],
        steps: [m`Decimals: $0.6,\; -2,\; -0.4,\; 1.1$`, m`**Answer:** $-2,\; -0.4,\; \frac{3}{5},\; 1.1$`]
      },
      's3-e': {
        type: 'mc',
        prompt: m`Which point is at $-\frac{1}{2}$?`,
        image: img('nl-letters-2', 'Number line from -2 to 2 with tick marks every one fourth. Point C is halfway between -2 and -1, point A is halfway between -1 and 0, point D is 1 tick left of 0, and point B is halfway between 0 and 1.'),
        options: ['A', 'B', 'C', 'D'],
        correct: 0,
        hints: [m`$-\frac{1}{2}$ is halfway between $-1$ and 0.`, m`Each space is $\frac{1}{4}$, so it is 2 spaces left of 0.`],
        steps: [m`2 spaces left of 0 is point A.`, m`**Answer:** A`]
      },
      's4-a': {
        type: 'number',
        prompt: m`Find $\lvert -3\frac{2}{3}\rvert $.`,
        answer: '3 2/3',
        hints: [m`Absolute value is distance from 0.`, m`Distance is not negative.`],
        steps: [m`$\lvert -3\frac{2}{3}\rvert = 3\frac{2}{3}$`, m`**Answer:** $3\frac{2}{3}$`]
      },
      's4-b': {
        type: 'multi',
        prompt: m`The absolute value of a number is 9.4. Select **all** the numbers it could be.`,
        options: [m`$9.4$`, m`$-9.4$`, m`$4.9$`, m`$0$`, m`$-4.9$`],
        correct: [0, 1],
        hints: [m`Which numbers are 9.4 units from 0?`, m`One on each side of 0.`],
        steps: [m`$\lvert 9.4\rvert = \lvert -9.4\rvert = 9.4$`, m`**Answer:** 9.4 and $-9.4$`]
      },
      's4-c': {
        type: 'mc',
        prompt: m`Order from **least** to **greatest**: $\;\lvert -\frac{1}{3}\rvert ,\; \lvert \frac{1}{4}\rvert ,\; \lvert -1\rvert ,\; \lvert 0.5\rvert $`,
        options: [
          m`$\lvert \frac{1}{4}\rvert ,\; \lvert -\frac{1}{3}\rvert ,\; \lvert 0.5\rvert ,\; \lvert -1\rvert $`,
          m`$\lvert -1\rvert ,\; \lvert -\frac{1}{3}\rvert ,\; \lvert \frac{1}{4}\rvert ,\; \lvert 0.5\rvert $`,
          m`$\lvert -\frac{1}{3}\rvert ,\; \lvert \frac{1}{4}\rvert ,\; \lvert 0.5\rvert ,\; \lvert -1\rvert $`,
          m`$\lvert 0.5\rvert ,\; \lvert \frac{1}{4}\rvert ,\; \lvert -\frac{1}{3}\rvert ,\; \lvert -1\rvert $`
        ],
        correct: 0,
        hints: [m`Values: $\frac{1}{3} \approx 0.33$, $\frac{1}{4} = 0.25$, 1, 0.5`, m`Order the values.`],
        steps: [m`0.25, 0.33, 0.5, 1`, m`**Answer:** the first choice`]
      },
      's4-d': {
        type: 'matrix',
        prompt: m`Compare each pair.`,
        columns: ['<', '>', '='],
        rows: [
          { label: m`$\lvert -4\rvert $ ___ $\lvert 7\rvert $`, correct: 0 },
          { label: m`$\lvert -1.2\rvert $ ___ $\lvert 1.2\rvert $`, correct: 2 },
          { label: m`$\lvert -0.9\rvert $ ___ $\lvert \frac{1}{2}\rvert $`, correct: 1 },
          { label: m`$-8$ ___ $\lvert -8\rvert $`, correct: 0 }
        ],
        hints: [m`Find each absolute value first.`, m`$\lvert -8\rvert = 8$`],
        steps: [m`$4 < 7$ $\quad 1.2 = 1.2$`, m`$0.9 > 0.5$ $\quad -8 < 8$`]
      },
      's4-e': {
        type: 'number',
        prompt: m`How far is $-27\frac{1}{2}$ from 0 on a number line?`,
        answer: '27 1/2', unit: 'units',
        hints: [m`Distance from 0 is absolute value.`, m`Drop the negative sign.`],
        steps: [m`$\lvert -27\frac{1}{2}\rvert = 27\frac{1}{2}$`, m`**Answer:** $27\frac{1}{2}$ units`]
      },
      's5-a': {
        type: 'mc',
        prompt: m`The table shows the depths of four submarines. Which submarine is closest to sea level?`,
        table: { headers: ['Submarine', 'Position (km)'], rows: [['W', '−2.2'], ['X', '−0.8'], ['Y', '−1.5'], ['Z', '−3']] },
        options: ['W', 'X', 'Y', 'Z'],
        correct: 1,
        hints: [m`Closest means smallest absolute value.`, m`Distances: 2.2, 0.8, 1.5, 3`],
        steps: [m`0.8 is the smallest distance.`, m`**Answer:** X`]
      },
      's5-b': {
        type: 'mc',
        prompt: m`Which of these golf scores is closest to par (0)?`,
        table: { headers: ['Player', 'Score'], rows: [['Ana', '−5'], ['Bo', '3'], ['Cal', '−2'], ['Dee', '6']] },
        options: ['Ana', 'Bo', 'Cal', 'Dee'],
        correct: 2,
        hints: [m`Use absolute values.`, m`Distances: 5, 3, 2, 6`],
        steps: [m`2 is the smallest distance.`, m`**Answer:** Cal`]
      },
      's5-c': {
        type: 'mc',
        prompt: m`A plane is 2.5 km above sea level. A whale is 2.8 km below sea level. A balloon is 1.9 km above sea level. A sub is 2.6 km below sea level. Which is **farthest** from sea level?`,
        options: ['The plane', 'The whale', 'The balloon', 'The sub'],
        correct: 1,
        hints: [m`Compare distances, not signs.`, m`2.5, 2.8, 1.9, 2.6`],
        steps: [m`2.8 is the greatest distance.`, m`**Answer:** the whale`]
      },
      's5-d': {
        type: 'number',
        prompt: m`Four rivers changed height this week by $5$ in., $-2$ in., $-9$ in., and $3$ in. Which change was closest to 0?`,
        answer: '-2', unit: 'in.',
        hints: [m`Distances: 5, 2, 9, 3.`, m`Keep the sign in your answer.`],
        steps: [m`$-2$ is only 2 from 0.`, m`**Answer:** $-2$ in.`]
      },
      's5-e': {
        type: 'mc',
        prompt: m`Order from **closest to** to **farthest from** 0: $\;4,\; -1.5,\; -3.25,\; 2$`,
        options: [
          m`$-1.5,\; 2,\; -3.25,\; 4$`,
          m`$-3.25,\; -1.5,\; 2,\; 4$`,
          m`$4,\; -3.25,\; 2,\; -1.5$`,
          m`$2,\; -1.5,\; -3.25,\; 4$`
        ],
        correct: 0,
        hints: [m`Order by absolute value.`, m`Distances: 4, 1.5, 3.25, 2`],
        steps: [m`1.5, 2, 3.25, 4`, m`**Answer:** $-1.5,\; 2,\; -3.25,\; 4$`]
      },
      's6-a': {
        type: 'mc',
        prompt: m`Three customers' balances are: Ray $-\$91.20$, Sue $-\$87.65$, Tia $-\$103.10$. Who owes the **least**?`,
        options: ['Ray', 'Sue', 'Tia', 'They all owe the same'],
        correct: 1,
        hints: [m`The amount owed is the absolute value.`, m`Which is smallest: 91.20, 87.65, 103.10?`],
        steps: [m`\$87.65 is the smallest debt.`, m`**Answer:** Sue`]
      },
      's6-b': {
        type: 'mc',
        prompt: m`Which balance represents a debt **greater than** \$75?`,
        options: [m`$-\$70$`, m`$\$90$`, m`$-\$81$`, m`$-\$75$`],
        correct: 2,
        hints: [m`Only negative balances are debts.`, m`Which debt is more than 75?`],
        steps: [m`Debts: \$70, \$81, \$75. Only \$81 is more than \$75.`, m`**Answer:** $-\$81$`]
      },
      's6-c': {
        type: 'multi',
        prompt: m`Select **all** the balances that show a debt of **more than** \$10.`,
        options: [m`$-\$10.25$`, m`$\$15$`, m`$-\$9.99$`, m`$-\$12$`, m`$-\$10$`],
        correct: [0, 3],
        hints: [m`Only negatives are debts.`, m`Compare each debt to 10.`],
        steps: [m`Debts: 10.25 ✓, 9.99, 12 ✓, 10`, m`**Answer:** $-\$10.25$ and $-\$12$`]
      },
      's6-d': {
        type: 'number',
        prompt: m`Ben's account balance is $-\$126.75$. How much money does he owe?`,
        answer: '126.75', prefix: '$',
        hints: [m`Owed = absolute value.`, m`$\lvert -126.75\rvert $`],
        steps: [m`$\lvert -126.75\rvert = 126.75$`, m`**Answer:** \$126.75`]
      },
      's6-e': {
        type: 'mc',
        prompt: m`Order from owes the **least** to owes the **most**: $\;-\$30,\; -\$4.25,\; -\$18,\; -\$9$`,
        options: [
          m`$-\$4.25,\; -\$9,\; -\$18,\; -\$30$`,
          m`$-\$30,\; -\$18,\; -\$9,\; -\$4.25$`,
          m`$-\$9,\; -\$4.25,\; -\$18,\; -\$30$`,
          m`$-\$4.25,\; -\$18,\; -\$9,\; -\$30$`
        ],
        correct: 0,
        hints: [m`Debts: 30, 4.25, 18, 9`, m`Order the debts.`],
        steps: [m`4.25, 9, 18, 30`, m`**Answer:** the first choice`]
      }
    }
  });
})();
