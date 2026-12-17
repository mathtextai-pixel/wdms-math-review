/*
 * Grade 7 · Topic 1 Mid-Topic Quiz Review — Integers and Rational Numbers (Lessons 1-1 to 1-5)
 *
 * The sections follow the question types on the Topic 1 Mid-Topic Assessment, in quiz order.
 * The problems come from Lessons 1-1 to 1-5 (not from the quiz itself), and none repeat
 * the Topic 1 Test review or either Jeopardy game.
 * Number lines are pictures in assets/img/g7-topic1-mid/ (made by a small script, so they are exact).
 *
 * Text rules:  $...$ is math,  \$ is a dollar sign,  **bold**,  a blank line starts a new paragraph.
 */
(function () {
  var m = String.raw;
  var img = function (name, alt) { return { src: 'assets/img/g7-topic1-mid/' + name + '.svg', alt: alt }; };

  WDMS.registerReview({
    id: 'g7-topic1-mid',
    grade: 7,
    assessment: 'quiz',
    learning: true,
    title: 'Topic 1 Mid-Topic Quiz Review',
    subtitle: 'Integers, Opposites, and Rational Numbers',

    sections: [
      { id: 's1', title: 'Integers and their opposites', lesson: '1-1', blurb: 'Same distance from 0, on opposite sides.' },
      { id: 's2', title: 'Opposite quantities make zero', lesson: '1-1 and 1-3', blurb: 'Go somewhere and come back: the change is 0.' },
      { id: 's3', title: 'Add negative numbers', lesson: '1-3 and 1-5', blurb: 'Debts, losses, and drops add up.' },
      { id: 's4', title: 'Subtract integers', lesson: '1-4', blurb: 'Subtracting is adding the opposite.' },
      { id: 's5', title: 'Terminating and repeating decimals', lesson: '1-2', blurb: 'Is it rational? Does it end or repeat?' },
      { id: 's6', title: 'Distance above and below zero', lesson: '1-5', blurb: 'From a positive to a negative, add the distances.' }
    ],

    problems: [
      /* ------------------------------------------------------------------ *
       * 1 · Integers and their opposites (Lesson 1-1)
       * ------------------------------------------------------------------ */
      {
        id: 's1-a', section: 's1', type: 'mc',
        prompt: m`How are an integer and its opposite related?`,
        options: [
          m`They are the same distance from 0 on opposite sides of 0, and they add to 0.`,
          m`They are on the same side of 0, and they add to 0.`,
          m`The opposite is always 1 more than the integer.`,
          m`The opposite is always a negative number.`
        ],
        correct: 0,
        hints: [
          m`Think about 5 and $-5$ on a number line.`,
          m`What is $5 + (-5)$?`
        ],
        steps: [
          m`5 is 5 units right of 0, and $-5$ is 5 units left of 0: same distance, opposite sides.`,
          m`$5 + (-5) = 0$`,
          m`The opposite of a negative number is positive, so "always negative" is wrong.`,
          m`**Answer:** same distance from 0 on opposite sides; they add to 0`
        ]
      },
      {
        id: 's1-b', section: 's1', type: 'number',
        prompt: m`What is the opposite of the number at point A?`,
        image: img('point-a', 'A number line from −8 to 8 with point A at −6.'),
        answer: '6',
        hints: [
          m`Point A is at $-6$. How far is that from 0?`,
          m`Go the same distance on the **other** side of 0.`
        ],
        steps: [
          m`Point A is at $-6$, which is 6 units left of 0.`,
          m`The opposite is 6 units right of 0.`,
          m`**Answer:** 6`
        ]
      },
      {
        id: 's1-c', section: 's1', type: 'multi',
        prompt: m`Select **all** the pairs of numbers that combine to make 0.`,
        options: [m`$8$ and $-8$`, m`$-3$ and $3$`, m`$5$ and $-4$`, m`$-2.5$ and $2.5$`, m`$7$ and $7$`],
        correct: [0, 1, 3],
        hints: [
          m`Two numbers combine to make 0 when they are opposites.`,
          m`Add each pair. Is the sum 0?`
        ],
        steps: [
          m`$8 + (-8) = 0$ ✓ $\;$ $-3 + 3 = 0$ ✓ $\;$ $-2.5 + 2.5 = 0$ ✓`,
          m`$5 + (-4) = 1$ ✗ $\;$ $7 + 7 = 14$ ✗`,
          m`**Answer:** $8$ and $-8$, $\;-3$ and $3$, $\;-2.5$ and $2.5$`
        ]
      },
      {
        id: 's1-d', section: 's1', type: 'mc',
        prompt: m`Which situation can be represented by the opposite of $-12$?`,
        options: [
          m`Earning \$12`,
          'The temperature drops 12 degrees',
          'Going down 12 floors in an elevator',
          'Losing 12 points in a game'
        ],
        correct: 0,
        hints: [
          m`The opposite of $-12$ is $12$, a positive number.`,
          m`Which situation is an increase or a gain?`
        ],
        steps: [
          m`The opposite of $-12$ is $12$.`,
          m`Dropping, going down, and losing are all negative. Earning is positive.`,
          m`**Answer:** Earning \$12`
        ]
      },
      {
        id: 's1-e', section: 's1', type: 'number',
        prompt: m`What number can you add to $-4.5$ to get 0?`,
        answer: '4.5',
        hints: [
          m`A number plus its opposite is 0.`,
          m`What is the opposite of $-4.5$?`
        ],
        steps: [
          m`The opposite of $-4.5$ is $4.5$.`,
          m`$-4.5 + 4.5 = 0$`,
          m`**Answer:** 4.5`
        ]
      },

      /* ------------------------------------------------------------------ *
       * 2 · Opposite quantities make zero (Lessons 1-1 and 1-3)
       * ------------------------------------------------------------------ */
      {
        id: 's2-a', section: 's2', type: 'number',
        prompt: m`A bird flies 35 feet up from a branch, then flies 35 feet back down to the same branch. What integer represents its final position with respect to the branch?`,
        answer: '0',
        hints: [
          m`Up 35 is $35$. Down 35 is $-35$.`,
          m`What is $35 + (-35)$?`
        ],
        steps: [
          m`$35 + (-35) = 0$`,
          m`The bird is back where it started.`,
          m`**Answer:** 0`
        ]
      },
      {
        id: 's2-b', section: 's2', type: 'number',
        prompt: m`A submarine is 320 feet below sea level. It rises 75 feet and then descends 75 feet. What integer represents the **change** in its position?`,
        answer: '0',
        hints: [
          m`Rising 75 feet is $75$. Descending 75 feet is $-75$.`,
          m`The starting depth does not matter for the change.`
        ],
        steps: [
          m`Change: $75 + (-75) = 0$`,
          m`The submarine ends at the same depth, 320 feet below sea level.`,
          m`**Answer:** 0`
        ]
      },
      {
        id: 's2-c', section: 's2', type: 'parts',
        prompt: m`A diver is 22 meters below the surface of the water.`,
        parts: [
          { label: 'A', prompt: 'What integer represents the diver\'s position with respect to the surface?', type: 'number', answer: '-22', unit: 'm' },
          { label: 'B', prompt: 'How many meters must the diver go up to reach the surface?', type: 'number', answer: '22', unit: 'm' }
        ],
        hints: [
          m`Below the surface is negative.`,
          m`To get back to 0 from $-22$, add the opposite.`
        ],
        steps: [
          m`**A:** 22 meters below the surface is $-22$.`,
          m`**B:** $-22 + 22 = 0$, so the diver goes up 22 meters.`
        ]
      },
      {
        id: 's2-d', section: 's2', type: 'multi',
        prompt: m`Select **all** the situations that can be represented by $12 + (-12) = 0$.`,
        options: [
          m`You deposit \$12, then spend \$12.`,
          'You walk up 12 stairs, then walk down 12 stairs.',
          'The temperature rises 12 degrees, then rises 12 more degrees.',
          'You lose 12 points, then lose 12 more points.',
          'A kite rises 12 feet, then drops 12 feet.'
        ],
        correct: [0, 1, 4],
        hints: [
          m`$12 + (-12)$ means a gain of 12, then a loss of 12.`,
          m`The two changes must go in **opposite** directions.`
        ],
        steps: [
          m`Deposit then spend, up then down, rise then drop: opposite changes ✓`,
          m`Rises twice or loses twice: same direction, so not 0 ✗`,
          m`**Answer:** the deposit, the stairs, and the kite`
        ]
      },
      {
        id: 's2-e', section: 's2', type: 'number',
        prompt: m`A store raises the price of a game by \$4, lowers it by \$9, then raises it by \$5. What integer represents the total change in the price?`,
        answer: '0', prefix: '$',
        hints: [
          m`Write the changes: $4 + (-9) + 5$.`,
          m`Add the increases first: $4 + 5$.`
        ],
        steps: [
          m`Increases: $4 + 5 = 9$`,
          m`$9 + (-9) = 0$`,
          m`**Answer:** 0 (the price is back where it started)`
        ]
      },

      /* ------------------------------------------------------------------ *
       * 3 · Add negative numbers (Lessons 1-3 and 1-5)
       * ------------------------------------------------------------------ */
      {
        id: 's3-a', section: 's3', type: 'mc',
        prompt: m`Mia borrows \$4.25 from a friend for a snack. Then she borrows \$7.50 from her brother for a book. Which equation shows Mia's total debt?`,
        options: [
          m`$-4.25 + (-7.50) = -11.75$`,
          m`$-4.25 - (-7.50) = 3.25$`,
          m`$4.25 + (-7.50) = -3.25$`,
          m`$-4.25 + 7.50 = 3.25$`
        ],
        correct: 0,
        hints: [
          m`Each amount she borrows is money she owes, so each one is negative.`,
          m`Add the two debts.`
        ],
        steps: [
          m`Debts are negative: $-4.25$ and $-7.50$.`,
          m`Add: $-4.25 + (-7.50) = -11.75$`,
          m`**Answer:** $-4.25 + (-7.50) = -11.75$ (she owes \$11.75)`
        ]
      },
      {
        id: 's3-b', section: 's3', type: 'number',
        prompt: m`Find $-14 + (-27)$.`,
        answer: '-41',
        hints: [
          m`Both numbers are negative, so the sum is negative.`,
          m`Add the absolute values: $14 + 27$.`
        ],
        steps: [
          m`Same signs: add the absolute values. $14 + 27 = 41$`,
          m`Keep the sign: $-41$`,
          m`**Answer:** $-41$`
        ]
      },
      {
        id: 's3-c', section: 's3', type: 'number',
        prompt: m`A football team loses 8 yards on one play and then loses 5 yards on the next play. What integer represents the total change in yards?`,
        answer: '-13', unit: 'yards',
        hints: [
          m`A loss of 8 yards is $-8$.`,
          m`$-8 + (-5)$`
        ],
        steps: [
          m`$-8 + (-5) = -13$`,
          m`**Answer:** $-13$ yards`
        ]
      },
      {
        id: 's3-d', section: 's3', type: 'mc',
        prompt: m`Which addition does the number line show?`,
        image: img('arrow-1', 'A number line from −6 to 4. A point is at 2, and an arrow goes 6 units to the left, ending at −4.'),
        options: [m`$2 + (-6) = -4$`, m`$-6 + 2 = -4$`, m`$2 + 6 = 8$`, m`$-4 + 6 = 2$`],
        correct: 0,
        hints: [
          m`The arrow starts at 2. That is the first number.`,
          m`The arrow goes 6 units **left**, so you add $-6$.`
        ],
        steps: [
          m`Start: 2. Move 6 units left: add $-6$.`,
          m`End: $-4$`,
          m`**Answer:** $2 + (-6) = -4$`
        ]
      },
      {
        id: 's3-e', section: 's3', type: 'number',
        prompt: m`Find $-2.75 + (-1.6)$.`,
        answer: '-4.35',
        hints: [
          m`Both are negative, so add the absolute values and keep the negative sign.`,
          m`Line up the decimals: $2.75 + 1.60$.`
        ],
        steps: [
          m`$2.75 + 1.60 = 4.35$`,
          m`Both negative: $-4.35$`,
          m`**Answer:** $-4.35$`
        ]
      },

      /* ------------------------------------------------------------------ *
       * 4 · Subtract integers (Lesson 1-4)
       * ------------------------------------------------------------------ */
      {
        id: 's4-a', section: 's4', type: 'number',
        prompt: m`The temperature at 6 P.M. is 7°F. It drops 15°F by midnight. What is the temperature at midnight?`,
        answer: '-8', unit: '°F',
        hints: [
          m`A drop means subtract: $7 - 15$.`,
          m`$7 - 15 = 7 + (-15)$`
        ],
        steps: [
          m`$7 - 15 = 7 + (-15)$`,
          m`$= -8$`,
          m`**Answer:** $-8$°F`
        ]
      },
      {
        id: 's4-b', section: 's4', type: 'number',
        prompt: m`Find $-9 - (-14)$.`,
        answer: '5',
        hints: [
          m`Subtracting a negative is the same as adding the positive.`,
          m`$-9 - (-14) = -9 + 14$`
        ],
        steps: [
          m`Add the opposite: $-9 + 14$`,
          m`$= 5$`,
          m`**Answer:** 5`
        ]
      },
      {
        id: 's4-c', section: 's4', type: 'number',
        prompt: m`Find $12 - 30$.`,
        answer: '-18',
        hints: [
          m`$12 - 30 = 12 + (-30)$`,
          m`30 is farther from 0 than 12, so the answer is negative.`
        ],
        steps: [
          m`$12 + (-30)$: different signs, so subtract the absolute values. $30 - 12 = 18$`,
          m`The negative number is larger in size, so the result is $-18$.`,
          m`**Answer:** $-18$`
        ]
      },
      {
        id: 's4-d', section: 's4', type: 'mc',
        prompt: m`A miner is 15 feet below the surface. He goes down until he is 62 feet below the surface. Which expression shows his change in position?`,
        options: [m`$-62 - (-15) = -47$`, m`$-62 - 15 = -77$`, m`$62 + 15 = 77$`, m`$-15 - 62 = -77$`],
        correct: 0,
        hints: [
          m`Change = end $-$ start.`,
          m`End: $-62$. Start: $-15$.`
        ],
        steps: [
          m`Change = end $-$ start $= -62 - (-15)$`,
          m`$= -62 + 15 = -47$`,
          m`**Answer:** $-62 - (-15) = -47$ (he goes down 47 feet)`
        ]
      },
      {
        id: 's4-e', section: 's4', type: 'number',
        prompt: m`Ana says $6 - (-8) = -2$. What is the correct value of $6 - (-8)$?`,
        answer: '14',
        hints: [
          m`Ana subtracted 8 instead of subtracting $-8$.`,
          m`Subtracting $-8$ is the same as adding 8.`
        ],
        steps: [
          m`$6 - (-8) = 6 + 8$`,
          m`$= 14$`,
          m`**Answer:** 14`
        ]
      },

      /* ------------------------------------------------------------------ *
       * 5 · Terminating and repeating decimals (Lesson 1-2)
       * ------------------------------------------------------------------ */
      {
        id: 's5-a', section: 's5', type: 'mc',
        prompt: m`Leo says 3.45 is a repeating decimal. Kim says 3.45 is a rational number. Who is correct?`,
        options: [
          m`Kim. 3.45 is a terminating decimal, and it equals $3\frac{45}{100}$, a fraction.`,
          m`Leo. Every decimal with two digits after the point repeats.`,
          m`Both are correct.`,
          m`Neither. 3.45 is not rational because it is a decimal.`
        ],
        correct: 0,
        hints: [
          m`Does 3.45 keep going, or does it stop?`,
          m`A number is rational if you can write it as a fraction.`
        ],
        steps: [
          m`3.45 stops after two digits, so it is a **terminating** decimal, not repeating.`,
          m`$3.45 = 3\frac{45}{100}$, a fraction, so it is rational.`,
          m`**Answer:** Kim is correct.`
        ]
      },
      {
        id: 's5-b', section: 's5', type: 'matrix',
        prompt: m`Does the decimal form of each rational number terminate or repeat?`,
        columns: ['Terminates', 'Repeats'],
        rows: [
          { label: m`$\dfrac{5}{8}$`, correct: 0 },
          { label: m`$\dfrac{4}{11}$`, correct: 1 },
          { label: m`$\dfrac{9}{25}$`, correct: 0 },
          { label: m`$\dfrac{5}{6}$`, correct: 1 }
        ],
        hints: [
          m`Divide the numerator by the denominator.`,
          m`If the division ends, the decimal terminates. If digits keep coming back, it repeats.`
        ],
        steps: [
          m`$\frac{5}{8} = 0.625$ terminates. $\;\frac{9}{25} = 0.36$ terminates.`,
          m`$\frac{4}{11} = 0.\overline{36}$ repeats. $\;\frac{5}{6} = 0.8\overline{3}$ repeats.`,
          m`**Answer:** terminate, repeat, terminate, repeat`
        ]
      },
      {
        id: 's5-c', section: 's5', type: 'multi',
        prompt: m`Select **all** the rational numbers.`,
        options: [m`$-4\frac{1}{3}$`, m`$0.272727\ldots$ (27 repeats)`, m`$0.123456789101112\ldots$ (no repeating pattern)`, m`$18$`, m`$-0.6$`],
        correct: [0, 1, 3, 4],
        hints: [
          m`A rational number can be written as a fraction.`,
          m`Terminating and repeating decimals are rational. A decimal that never ends and never repeats is not.`
        ],
        steps: [
          m`$-4\frac{1}{3}$, $18 = \frac{18}{1}$, and $-0.6 = -\frac{6}{10}$ are fractions ✓`,
          m`$0.\overline{27}$ repeats, so it is rational ✓`,
          m`$0.123456789101112\ldots$ never repeats, so it is not rational ✗`,
          m`**Answer:** all except $0.123456789101112\ldots$`
        ]
      },
      {
        id: 's5-d', section: 's5', type: 'mc',
        prompt: m`What is $\dfrac{5}{12}$ written as a decimal?`,
        options: [m`$0.41\overline{6}$`, m`$0.416$`, m`$0.512$`, m`$2.4$`],
        correct: 0,
        hints: [
          m`Divide $5 \div 12$.`,
          m`Keep dividing: does a digit keep coming back?`
        ],
        steps: [
          m`$5 \div 12 = 0.41666\ldots$`,
          m`The 6 repeats forever: $0.41\overline{6}$`,
          m`**Answer:** $0.41\overline{6}$`
        ]
      },
      {
        id: 's5-e', section: 's5', type: 'number',
        prompt: m`Write $\dfrac{13}{16}$ as a decimal.`,
        answer: '0.8125',
        hints: [
          m`Divide $13 \div 16$.`,
          m`$\frac{1}{16} = 0.0625$, so multiply by 13.`
        ],
        steps: [
          m`$13 \div 16 = 0.8125$`,
          m`The division ends, so it is a terminating decimal.`,
          m`**Answer:** 0.8125`
        ]
      },

      /* ------------------------------------------------------------------ *
       * 6 · Distance above and below zero (Lesson 1-5)
       * ------------------------------------------------------------------ */
      {
        id: 's6-a', section: 's6', type: 'mc',
        prompt: m`A kite is $46\frac{1}{2}$ feet above the ground. A worm is 3.25 feet below the ground, right under the kite. What is the vertical distance between them?`,
        options: [m`$49.75$ feet`, m`$43.25$ feet`, m`$43\frac{3}{4}$ feet`, m`$49\frac{1}{4}$ feet`],
        correct: 0,
        hints: [
          m`The kite is at $46\frac{1}{2}$ and the worm is at $-3.25$.`,
          m`Distance $= 46.5 - (-3.25)$`
        ],
        steps: [
          m`$46\frac{1}{2} = 46.5$`,
          m`$46.5 - (-3.25) = 46.5 + 3.25 = 49.75$`,
          m`**Answer:** 49.75 feet`
        ]
      },
      {
        id: 's6-b', section: 's6', type: 'number',
        prompt: m`A bird is flying 12.4 meters above the water. A fish is swimming 7.8 meters below the surface. How far apart are they vertically?`,
        answer: '20.2', unit: 'm',
        hints: [
          m`One is above 0 and one is below 0, so add the two distances.`,
          m`$12.4 - (-7.8) = 12.4 + 7.8$`
        ],
        steps: [
          m`$12.4 - (-7.8) = 12.4 + 7.8$`,
          m`$= 20.2$`,
          m`**Answer:** 20.2 meters`
        ]
      },
      {
        id: 's6-c', section: 's6', type: 'number',
        prompt: m`The temperature was $-8.5$°F in the morning and 14°F in the afternoon. How many degrees did the temperature rise?`,
        answer: '22.5', unit: '°F',
        hints: [
          m`Rise = afternoon $-$ morning.`,
          m`$14 - (-8.5)$`
        ],
        steps: [
          m`$14 - (-8.5) = 14 + 8.5$`,
          m`$= 22.5$`,
          m`**Answer:** 22.5°F`
        ]
      },
      {
        id: 's6-d', section: 's6', type: 'number',
        prompt: m`The top of a lighthouse is $2\frac{3}{4}$ meters above a rock. Its foundation is $1\frac{1}{2}$ meters below the rock. How tall is the lighthouse from its foundation to its top?`,
        answer: '4 1/4', unit: 'm',
        hints: [
          m`Top: $2\frac{3}{4}$. Foundation: $-1\frac{1}{2}$.`,
          m`$2\frac{3}{4} - \left(-1\frac{1}{2}\right) = 2\frac{3}{4} + 1\frac{2}{4}$`
        ],
        steps: [
          m`$2\frac{3}{4} - \left(-1\frac{1}{2}\right) = 2\frac{3}{4} + 1\frac{2}{4}$`,
          m`$= 3\frac{5}{4} = 4\frac{1}{4}$`,
          m`**Answer:** $4\frac{1}{4}$ meters`
        ]
      },
      {
        id: 's6-e', section: 's6', type: 'mc',
        prompt: m`Which expression gives the distance between $9$ and $-6.5$ on a number line?`,
        options: [m`$\lvert 9 - (-6.5)\rvert $`, m`$9 - 6.5$`, m`$\lvert 9 + (-6.5)\rvert $`, m`$-6.5 - 9$`],
        correct: 0,
        hints: [
          m`Distance is the absolute value of the difference.`,
          m`Subtract one number from the other, then take the absolute value.`
        ],
        steps: [
          m`Distance $= \lvert 9 - (-6.5)\rvert  = \lvert 15.5\rvert  = 15.5$`,
          m`$9 - 6.5$ and $\lvert 9 + (-6.5)\rvert $ give 2.5, which is too small. $-6.5 - 9$ is negative.`,
          m`**Answer:** $\lvert 9 - (-6.5)\rvert $`
        ]
      }
    ],

    /* ---------------------------------------------------------------------- *
     * "Try one like it": a matching problem for each problem above.
     * ---------------------------------------------------------------------- */
    twins: {
      's1-a': {
        type: 'mc',
        prompt: m`Which statement is true about $-9$ and $9$?`,
        options: [
          m`They are opposites: both are 9 units from 0, and $-9 + 9 = 0$.`,
          m`They are opposites because they are both 9 units right of 0.`,
          m`They are not opposites because one is negative.`,
          m`Their sum is 18.`
        ],
        correct: 0,
        hints: [m`Find each on a number line.`, m`What is $-9 + 9$?`],
        steps: [m`$-9$ is 9 units left of 0 and 9 is 9 units right of 0.`, m`$-9 + 9 = 0$`, m`**Answer:** They are opposites.`]
      },
      's1-b': {
        type: 'number',
        prompt: m`What is the opposite of the number at point B?`,
        image: img('point-b', 'A number line from −8 to 8 with point B at 7.'),
        answer: '-7',
        hints: [m`Point B is at 7.`, m`Go 7 units on the other side of 0.`],
        steps: [m`Point B is 7 units right of 0.`, m`The opposite is 7 units left: $-7$.`, m`**Answer:** $-7$`]
      },
      's1-c': {
        type: 'multi',
        prompt: m`Select **all** the pairs of numbers that combine to make 0.`,
        options: [m`$-15$ and $15$`, m`$6$ and $-6$`, m`$-1$ and $-1$`, m`$\frac{3}{4}$ and $-\frac{3}{4}$`, m`$10$ and $-1$`],
        correct: [0, 1, 3],
        hints: [m`Look for opposites.`, m`Add each pair.`],
        steps: [m`$-15 + 15 = 0$, $6 + (-6) = 0$, $\frac{3}{4} + \left(-\frac{3}{4}\right) = 0$ ✓`, m`$-1 + (-1) = -2$ and $10 + (-1) = 9$ ✗`, m`**Answer:** the first, second, and fourth pairs`]
      },
      's1-d': {
        type: 'mc',
        prompt: m`Which situation can be represented by the opposite of $20$?`,
        options: ['A diver goes down 20 feet', 'A plane climbs 20 feet', m`You earn \$20`, 'The temperature rises 20 degrees'],
        correct: 0,
        hints: [m`The opposite of 20 is $-20$.`, m`Which situation is a decrease?`],
        steps: [m`The opposite of $20$ is $-20$.`, m`Going down is negative.`, m`**Answer:** A diver goes down 20 feet`]
      },
      's1-e': {
        type: 'number',
        prompt: m`What number can you add to $3\frac{1}{4}$ to get 0?`,
        answer: '-3 1/4',
        hints: [m`Add the opposite.`, m`The opposite of a positive number is negative.`],
        steps: [m`$3\frac{1}{4} + \left(-3\frac{1}{4}\right) = 0$`, m`**Answer:** $-3\frac{1}{4}$`]
      },
      's2-a': {
        type: 'number',
        prompt: m`A squirrel runs 18 feet down a tree to grab a nut, then runs 18 feet back up to the same spot. What integer represents its final position with respect to that spot?`,
        answer: '0',
        hints: [m`Down 18 is $-18$, up 18 is $18$.`, m`$-18 + 18$`],
        steps: [m`$-18 + 18 = 0$`, m`**Answer:** 0`]
      },
      's2-b': {
        type: 'number',
        prompt: m`A hot-air balloon is 900 feet above the ground. It drops 120 feet, then rises 120 feet. What integer represents the **change** in its height?`,
        answer: '0',
        hints: [m`$-120 + 120$`, m`The starting height does not matter for the change.`],
        steps: [m`$-120 + 120 = 0$`, m`**Answer:** 0`]
      },
      's2-c': {
        type: 'parts',
        prompt: m`A miner is 140 feet below the surface.`,
        parts: [
          { label: 'A', prompt: 'What integer represents the miner\'s position with respect to the surface?', type: 'number', answer: '-140', unit: 'ft' },
          { label: 'B', prompt: 'How many feet must the miner go up to reach the surface?', type: 'number', answer: '140', unit: 'ft' }
        ],
        hints: [m`Below is negative.`, m`$-140 + 140 = 0$`],
        steps: [m`**A:** $-140$`, m`**B:** He goes up 140 feet, since $-140 + 140 = 0$.`]
      },
      's2-d': {
        type: 'multi',
        prompt: m`Select **all** the situations that can be represented by $-8 + 8 = 0$.`,
        options: [
          'A stock drops 8 points, then rises 8 points.',
          m`You owe \$8, then pay back \$8.`,
          'You lose 8 points, then lose 8 more points.',
          'An elevator goes down 8 floors, then up 8 floors.',
          'You walk 8 blocks east, then 8 more blocks east.'
        ],
        correct: [0, 1, 3],
        hints: [m`$-8 + 8$: a loss of 8, then a gain of 8.`, m`The changes must be opposite.`],
        steps: [m`Drop then rise, owe then pay, down then up: opposite changes ✓`, m`Losing twice or walking east twice does not make 0 ✗`, m`**Answer:** the stock, the debt, and the elevator`]
      },
      's2-e': {
        type: 'number',
        prompt: m`A golfer's score changes by $-3$, then $+5$, then $-2$. What integer represents the total change?`,
        answer: '0',
        hints: [m`$-3 + 5 + (-2)$`, m`Add the negatives first: $-3 + (-2)$.`],
        steps: [m`$-3 + (-2) = -5$`, m`$-5 + 5 = 0$`, m`**Answer:** 0`]
      },
      's3-a': {
        type: 'mc',
        prompt: m`Raj borrows \$2.80 for a drink and then \$9.45 for a T-shirt. Which equation shows his total debt?`,
        options: [m`$-2.80 + (-9.45) = -12.25$`, m`$-2.80 + 9.45 = 6.65$`, m`$2.80 + (-9.45) = -6.65$`, m`$-2.80 - (-9.45) = 6.65$`],
        correct: 0,
        hints: [m`Both amounts are debts, so both are negative.`, m`Add them.`],
        steps: [m`$-2.80 + (-9.45) = -12.25$`, m`**Answer:** $-2.80 + (-9.45) = -12.25$`]
      },
      's3-b': {
        type: 'number',
        prompt: m`Find $-36 + (-19)$.`,
        answer: '-55',
        hints: [m`Same signs: add the absolute values.`, m`Keep the negative sign.`],
        steps: [m`$36 + 19 = 55$`, m`**Answer:** $-55$`]
      },
      's3-c': {
        type: 'number',
        prompt: m`A stock loses 6 points on Monday and 11 points on Tuesday. What integer represents the total change?`,
        answer: '-17', unit: 'points',
        hints: [m`Losses are negative.`, m`$-6 + (-11)$`],
        steps: [m`$-6 + (-11) = -17$`, m`**Answer:** $-17$ points`]
      },
      's3-d': {
        type: 'mc',
        prompt: m`Which addition does the number line show?`,
        image: img('arrow-2', 'A number line from −7 to 3. A point is at −1, and an arrow goes 4 units to the left, ending at −5.'),
        options: [m`$-1 + (-4) = -5$`, m`$-1 + 4 = 3$`, m`$-4 + (-1) = -5$`, m`$-5 + 4 = -1$`],
        correct: 0,
        hints: [m`The arrow starts at $-1$.`, m`It moves 4 units left: add $-4$.`],
        steps: [m`Start $-1$, move 4 left, end at $-5$.`, m`**Answer:** $-1 + (-4) = -5$`]
      },
      's3-e': {
        type: 'number',
        prompt: m`Find $-3.8 + (-4.65)$.`,
        answer: '-8.45',
        hints: [m`Add the absolute values: $3.80 + 4.65$.`, m`Keep the negative sign.`],
        steps: [m`$3.80 + 4.65 = 8.45$`, m`**Answer:** $-8.45$`]
      },
      's4-a': {
        type: 'number',
        prompt: m`The temperature at sunrise is 4°F. By noon it has dropped 13°F. What is the temperature at noon?`,
        answer: '-9', unit: '°F',
        hints: [m`$4 - 13$`, m`$4 + (-13)$`],
        steps: [m`$4 - 13 = 4 + (-13) = -9$`, m`**Answer:** $-9$°F`]
      },
      's4-b': {
        type: 'number',
        prompt: m`Find $-11 - (-20)$.`,
        answer: '9',
        hints: [m`Subtracting a negative means adding.`, m`$-11 + 20$`],
        steps: [m`$-11 + 20 = 9$`, m`**Answer:** 9`]
      },
      's4-c': {
        type: 'number',
        prompt: m`Find $25 - 41$.`,
        answer: '-16',
        hints: [m`$25 + (-41)$`, m`$41 - 25 = 16$`],
        steps: [m`$25 + (-41) = -16$`, m`**Answer:** $-16$`]
      },
      's4-d': {
        type: 'mc',
        prompt: m`A fish is 9 meters below the surface. It swims down until it is 30 meters below the surface. Which expression shows its change in position?`,
        options: [m`$-30 - (-9) = -21$`, m`$-30 - 9 = -39$`, m`$30 + 9 = 39$`, m`$-9 - 30 = -39$`],
        correct: 0,
        hints: [m`Change = end $-$ start.`, m`End $-30$, start $-9$.`],
        steps: [m`$-30 - (-9) = -30 + 9 = -21$`, m`**Answer:** $-30 - (-9) = -21$`]
      },
      's4-e': {
        type: 'number',
        prompt: m`Ben says $-5 - (-12) = -17$. What is the correct value of $-5 - (-12)$?`,
        answer: '7',
        hints: [m`Subtracting $-12$ is adding 12.`, m`$-5 + 12$`],
        steps: [m`$-5 - (-12) = -5 + 12 = 7$`, m`**Answer:** 7`]
      },
      's5-a': {
        type: 'mc',
        prompt: m`Eli says 0.777… (the 7 repeats) is not rational because it never ends. Zoe says it is rational. Who is correct?`,
        options: [
          m`Zoe. A repeating decimal is rational: $0.\overline{7} = \frac{7}{9}$.`,
          m`Eli. Only decimals that end are rational.`,
          m`Both are correct.`,
          m`Neither. It is an integer.`
        ],
        correct: 0,
        hints: [m`Repeating decimals can be written as fractions.`, m`What is $7 \div 9$?`],
        steps: [m`$7 \div 9 = 0.777\ldots$`, m`So $0.\overline{7} = \frac{7}{9}$, a fraction: rational.`, m`**Answer:** Zoe`]
      },
      's5-b': {
        type: 'matrix',
        prompt: m`Does the decimal form of each rational number terminate or repeat?`,
        columns: ['Terminates', 'Repeats'],
        rows: [
          { label: m`$\dfrac{3}{16}$`, correct: 0 },
          { label: m`$\dfrac{7}{9}$`, correct: 1 },
          { label: m`$\dfrac{11}{40}$`, correct: 0 },
          { label: m`$\dfrac{1}{12}$`, correct: 1 }
        ],
        hints: [m`Divide each one.`, m`Does it end or repeat?`],
        steps: [m`$\frac{3}{16} = 0.1875$, $\frac{11}{40} = 0.275$: terminate`, m`$\frac{7}{9} = 0.\overline{7}$, $\frac{1}{12} = 0.08\overline{3}$: repeat`]
      },
      's5-c': {
        type: 'multi',
        prompt: m`Select **all** the rational numbers.`,
        options: [m`$-7$`, m`$2.010010001\ldots$ (no repeating pattern)`, m`$\frac{9}{4}$`, m`$0.\overline{3}$`, m`$-5.25$`],
        correct: [0, 2, 3, 4],
        hints: [m`Can it be written as a fraction?`, m`A decimal that never ends and never repeats is not rational.`],
        steps: [m`$-7$, $\frac{9}{4}$, $0.\overline{3} = \frac{1}{3}$, $-5.25$ are rational ✓`, m`$2.010010001\ldots$ has no repeating block ✗`, m`**Answer:** all except $2.010010001\ldots$`]
      },
      's5-d': {
        type: 'mc',
        prompt: m`What is $\dfrac{7}{15}$ written as a decimal?`,
        options: [m`$0.4\overline{6}$`, m`$0.46$`, m`$0.715$`, m`$2.14$`],
        correct: 0,
        hints: [m`Divide $7 \div 15$.`, m`Which digit keeps repeating?`],
        steps: [m`$7 \div 15 = 0.4666\ldots$`, m`**Answer:** $0.4\overline{6}$`]
      },
      's5-e': {
        type: 'number',
        prompt: m`Write $\dfrac{17}{20}$ as a decimal.`,
        answer: '0.85',
        hints: [m`$\frac{17}{20} = \frac{85}{100}$`, m`Or divide $17 \div 20$.`],
        steps: [m`$\frac{17}{20} = \frac{85}{100} = 0.85$`, m`**Answer:** 0.85`]
      },
      's6-a': {
        type: 'mc',
        prompt: m`A drone hovers $38\frac{1}{4}$ feet above a lake. A turtle is 6.5 feet below the surface, right under it. What is the vertical distance between them?`,
        options: [m`$44.75$ feet`, m`$31.75$ feet`, m`$31\frac{1}{4}$ feet`, m`$44\frac{1}{4}$ feet`],
        correct: 0,
        hints: [m`$38.25 - (-6.5)$`, m`Add the two distances.`],
        steps: [m`$38.25 + 6.5 = 44.75$`, m`**Answer:** 44.75 feet`]
      },
      's6-b': {
        type: 'number',
        prompt: m`A plane flies 15.6 kilometers above sea level. A submarine is 2.9 kilometers below sea level. How far apart are they vertically?`,
        answer: '18.5', unit: 'km',
        hints: [m`$15.6 - (-2.9)$`, m`$15.6 + 2.9$`],
        steps: [m`$15.6 + 2.9 = 18.5$`, m`**Answer:** 18.5 kilometers`]
      },
      's6-c': {
        type: 'number',
        prompt: m`At 5 A.M. the temperature was $-12.5$°F. At 3 P.M. it was 6°F. How many degrees did it rise?`,
        answer: '18.5', unit: '°F',
        hints: [m`$6 - (-12.5)$`, m`$6 + 12.5$`],
        steps: [m`$6 + 12.5 = 18.5$`, m`**Answer:** 18.5°F`]
      },
      's6-d': {
        type: 'number',
        prompt: m`A flagpole rises $5\frac{1}{2}$ meters above the ground, and its base is buried $\frac{3}{4}$ meter below the ground. How long is the whole pole?`,
        answer: '6 1/4', unit: 'm',
        hints: [m`$5\frac{1}{2} - \left(-\frac{3}{4}\right)$`, m`$5\frac{2}{4} + \frac{3}{4}$`],
        steps: [m`$5\frac{2}{4} + \frac{3}{4} = 5\frac{5}{4} = 6\frac{1}{4}$`, m`**Answer:** $6\frac{1}{4}$ meters`]
      },
      's6-e': {
        type: 'mc',
        prompt: m`Which expression gives the distance between $-4$ and $10.5$ on a number line?`,
        options: [m`$\lvert -4 - 10.5\rvert $`, m`$10.5 - 4$`, m`$\lvert -4 + 10.5\rvert $`, m`$-4 - 10.5$`],
        correct: 0,
        hints: [m`Absolute value of the difference.`, m`$\lvert -4 - 10.5\rvert  = \lvert -14.5\rvert $`],
        steps: [m`$\lvert -4 - 10.5\rvert  = 14.5$`, m`The others give 6.5 or a negative number.`, m`**Answer:** $\lvert -4 - 10.5\rvert $`]
      }
    }
  });
})();
