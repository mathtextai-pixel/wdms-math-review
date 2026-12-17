/*
 * Grade 7 · Topic 7 Test Review — Probability (Lessons 7-1 to 7-7)
 *
 * The sections follow the question types on the Topic 7 Assessment, in test order.
 * The problems come from Lessons 7-1 to 7-7 (not from the test itself).
 *
 * Text rules:  $...$ is math,  \$ is a dollar sign,  **bold**,  a blank line starts a new paragraph.
 */
(function () {
  var m = String.raw;
  var img = function (name, alt) { return { src: 'assets/img/g7-topic7/' + name + '.svg', alt: alt }; };

  var SP135 = img('spin-135', 'A spinner with 6 equal sections labeled 1, 3, 1, 5, 3, 1.');
  var SP2579 = img('spin-2579', 'A spinner with 8 equal sections labeled 2, 5, 2, 7, 5, 2, 9, 2.');
  var SP468 = img('spin-468', 'A spinner with 10 equal sections labeled 4, 6, 8, 4, 6, 4, 8, 4, 6, 4.');
  var SP369 = img('spin-369', 'A spinner with 12 equal sections labeled 3, 6, 3, 9, 6, 3, 9, 3, 6, 3, 6, 3.');
  var SP15 = img('spin-1-5', 'A spinner with 5 equal sections numbered 1 to 5.');
  var SPMODEL = img('spin-model', 'A spinner with 10 equal sections. Four sections are labeled 1, three are labeled 2, two are labeled 3, and one is labeled 4.');
  var SPAABC = img('spin-aabc', 'A spinner with 4 equal sections labeled A, B, A, C.');

  var SAMPLE = 'Which is the sample space?';

  WDMS.registerReview({
    id: 'g7-topic7',
    grade: 7,
    assessment: 'test',
    learning: true,
    title: 'Topic 7 Test Review',
    subtitle: 'Probability',

    sections: [
      { id: 's1', title: 'Simulations with random digits', lesson: '7-7', blurb: 'Count the trials that match, out of all the trials.' },
      { id: 's2', title: 'Probability from counts', lesson: '7-1 and 7-2', blurb: 'Favorable outcomes over total outcomes.' },
      { id: 's3', title: 'Sample spaces with repeats', lesson: '7-4', blurb: 'List each outcome once, but count every section.' },
      { id: 's4', title: 'Closest to the theoretical probability', lesson: '7-2 and 7-3', blurb: 'Compare the results with what should happen.' },
      { id: 's5', title: 'Compound events with "or"', lesson: '7-5 and 7-6', blurb: 'Count every outcome that fits either part.' },
      { id: 's6', title: 'Closest to the expected frequency', lesson: '7-2 and 7-3', blurb: 'Expected count = probability × number of trials.' },
      { id: 's7', title: 'Expected winners', lesson: '7-2 and 7-3', blurb: 'Use a rate of winners to predict for more players.' },
      { id: 's8', title: 'Number cube and coin', lesson: '7-5 and 7-6', blurb: 'Build the sample space, then find a probability.' },
      { id: 's9', title: 'Predict from experimental results', lesson: '7-3 and 7-4', blurb: 'Use what happened to predict what will happen.' }
    ],

    problems: [
      /* ------------------------------------------------------------------ *
       * 1 · Simulations with random digits (Lesson 7-7)
       * ------------------------------------------------------------------ */
      {
        id: 's1-a', section: 's1', type: 'number',
        prompt: m`A basketball player makes 60% of her free throws. To simulate 3 shots, a group of 3 random digits is used: 0 to 5 = **make**, 6 to 9 = **miss**. Here are 20 trials.

$787 \quad 789 \quad 328 \quad 792 \quad 174$

$218 \quad 096 \quad 792 \quad 908 \quad 100$

$339 \quad 075 \quad 793 \quad 834 \quad 701$

$746 \quad 814 \quad 538 \quad 401 \quad 916$

Based on the simulation, what is the probability that she makes **exactly 2** of 3 shots? Write a fraction.`,
        answer: '9/20',
        hints: [
          m`In each group, count the digits from 0 to 5. Those are the makes.`,
          m`Find the groups with exactly 2 makes, then write that count over 20.`
        ],
        steps: [
          m`Example: $328$ → 3 make, 2 make, 8 miss → 2 makes ✓`,
          m`Groups with exactly 2 makes: 328, 174, 218, 339, 075, 834, 701, 814, 538 → 9 groups`,
          m`$P(\text{exactly } 2) = \frac{9}{20}$`
        ]
      },
      {
        id: 's1-b', section: 's1', type: 'number',
        prompt: m`A type of seed sprouts 70% of the time. To simulate planting 2 seeds, a pair of random digits is used: 0 to 6 = **sprouts**, 7 to 9 = **does not sprout**. Here are 20 trials.

$26 \quad 64 \quad 73 \quad 78 \quad 28$

$83 \quad 00 \quad 59 \quad 61 \quad 23$

$30 \quad 66 \quad 97 \quad 05 \quad 87$

$15 \quad 02 \quad 11 \quad 07 \quad 28$

Based on the simulation, what is the probability that **both** seeds sprout? Write a fraction.`,
        answer: '11/20',
        hints: [
          m`Both seeds sprout when **both** digits are from 0 to 6.`,
          m`Count those pairs, then write the count over 20.`
        ],
        steps: [
          m`A pair with a 7, 8 or 9 does not count. Example: $73$ ✗, $64$ ✓`,
          m`Pairs with both digits 0 to 6: 26, 64, 00, 61, 23, 30, 66, 05, 15, 02, 11 → 11 pairs`,
          m`$P(\text{both sprout}) = \frac{11}{20}$`
        ]
      },
      {
        id: 's1-c', section: 's1', type: 'number',
        prompt: m`A soccer team wins 50% of its games. To simulate 4 games, a group of 4 random digits is used: 0 to 4 = **win**, 5 to 9 = **loss**. Here are 20 trials.

$0716 \quad 2021 \quad 8322 \quad 0023 \quad 8786$

$3911 \quad 0653 \quad 3565 \quad 9333 \quad 6980$

$0252 \quad 3260 \quad 1873 \quad 3653 \quad 5370$

$4545 \quad 9675 \quad 3142 \quad 8984 \quad 1230$

Based on the simulation, what is the probability that the team wins **exactly 3** of 4 games? Write a fraction.`,
        answer: '1/4',
        hints: [
          m`In each group, count the digits from 0 to 4. Those are wins.`,
          m`Find the groups with exactly 3 wins. Then write the count over 20 and simplify.`
        ],
        steps: [
          m`Example: $8322$ → loss, win, win, win → 3 wins ✓; $\;2021$ → 4 wins ✗`,
          m`Groups with exactly 3 wins: 8322, 3911, 9333, 0252, 3260 → 5 groups`,
          m`$P(\text{exactly } 3) = \frac{5}{20} = \frac{1}{4}$`
        ]
      },
      {
        id: 's1-d', section: 's1', type: 'number',
        prompt: m`A bus is on time 80% of the days. To simulate 3 days, a group of 3 random digits is used: 0 to 7 = **on time**, 8 or 9 = **late**. Here are 20 trials.

$653 \quad 269 \quad 484 \quad 690 \quad 307$

$225 \quad 249 \quad 901 \quad 906 \quad 431$

$572 \quad 801 \quad 122 \quad 045 \quad 390$

$992 \quad 604 \quad 621 \quad 160 \quad 763$

Based on the simulation, what is the probability that the bus is on time **all 3** days? Write a fraction.`,
        answer: '11/20',
        hints: [
          m`A group counts only if it has **no** 8 and **no** 9.`,
          m`Count those groups, then write the count over 20.`
        ],
        steps: [
          m`Example: $269$ has a 9 ✗; $\;653$ has no 8 or 9 ✓`,
          m`Groups with all 3 on time: 653, 307, 225, 431, 572, 122, 045, 604, 621, 160, 763 → 11 groups`,
          m`$P(\text{all } 3 \text{ on time}) = \frac{11}{20}$`
        ]
      },

      /* ------------------------------------------------------------------ *
       * 2 · Probability from counts (Lessons 7-1 and 7-2)
       * ------------------------------------------------------------------ */
      {
        id: 's2-a', section: 's2', type: 'number',
        prompt: m`A bag has 6 green marbles, 4 white marbles and 10 black marbles. One marble is picked without looking. What is $P(\text{white})$? Write a fraction in simplest form.`,
        answer: '1/5',
        hints: [
          m`First find the total number of marbles.`,
          m`$P(\text{white}) = \dfrac{\text{white marbles}}{\text{total marbles}}$`
        ],
        steps: [
          m`Total: $6 + 4 + 10 = 20$ marbles`,
          m`$P(\text{white}) = \frac{4}{20}$`,
          m`$\frac{4}{20} = \frac{1}{5}$`
        ]
      },
      {
        id: 's2-b', section: 's2', type: 'number',
        prompt: m`A cup holds 12 blue pens, 9 black pens, 6 red pens and 3 green pens. One pen is picked without looking. What is $P(\text{red or green})$? Write a fraction in simplest form.`,
        answer: '3/10',
        hints: [
          m`Total pens: add all four colors.`,
          m`Favorable outcomes: red pens **plus** green pens.`
        ],
        steps: [
          m`Total: $12 + 9 + 6 + 3 = 30$ pens`,
          m`Red or green: $6 + 3 = 9$ pens`,
          m`$P(\text{red or green}) = \frac{9}{30} = \frac{3}{10}$`
        ]
      },
      {
        id: 's2-c', section: 's2', type: 'number',
        prompt: m`A gumball machine has 8 red, 5 yellow and 7 orange gumballs. One gumball comes out at random. What is $P(\text{not orange})$? Write a fraction.`,
        answer: '13/20',
        hints: [
          m`"Not orange" means red **or** yellow.`,
          m`Or find $P(\text{orange})$ and subtract it from 1.`
        ],
        steps: [
          m`Total: $8 + 5 + 7 = 20$ gumballs`,
          m`Not orange: $8 + 5 = 13$ gumballs`,
          m`$P(\text{not orange}) = \frac{13}{20}$ $\quad$ (Check: $1 - \frac{7}{20} = \frac{13}{20}$ ✓)`
        ]
      },

      /* ------------------------------------------------------------------ *
       * 3 · Sample spaces with repeats (Lesson 7-4)
       * ------------------------------------------------------------------ */
      {
        id: 's3-a', section: 's3', type: 'parts',
        image: SP135,
        prompt: m`The pointer of this spinner is spun once.`,
        parts: [
          { label: 'A', prompt: SAMPLE, type: 'mc', options: [m`$\{1, 3, 5\}$`, m`$\{1, 1, 1, 3, 3, 5\}$`, m`$\{1, 2, 3, 4, 5, 6\}$`, m`$\{1, 5\}$`], correct: 0 },
          { label: 'B', prompt: m`What is $P(1)$? Write a fraction in simplest form.`, type: 'number', answer: '1/2' }
        ],
        hints: [
          m`The sample space lists each **different** outcome once.`,
          m`For the probability, count every section: three of the 6 sections show 1.`
        ],
        steps: [
          m`The spinner can land on 1, 3 or 5, so $S = \{1, 3, 5\}$.`,
          m`Sections showing 1: 3 of 6`,
          m`$P(1) = \frac{3}{6} = \frac{1}{2}$`
        ]
      },
      {
        id: 's3-b', section: 's3', type: 'parts',
        image: SP2579,
        prompt: m`The pointer of this spinner is spun once.`,
        parts: [
          { label: 'A', prompt: SAMPLE, type: 'mc', options: [m`$\{2, 5, 7, 9\}$`, m`$\{2, 2, 2, 2, 5, 5, 7, 9\}$`, m`$\{1, 2, 3, 4, 5, 6, 7, 8\}$`, m`$\{2, 5\}$`], correct: 0 },
          { label: 'B', prompt: m`What is $P(5)$? Write a fraction in simplest form.`, type: 'number', answer: '1/4' }
        ],
        hints: [
          m`List each different number on the spinner once.`,
          m`Count the sections that show 5 out of all 8 sections.`
        ],
        steps: [
          m`The different outcomes are 2, 5, 7 and 9, so $S = \{2, 5, 7, 9\}$.`,
          m`Sections showing 5: 2 of 8`,
          m`$P(5) = \frac{2}{8} = \frac{1}{4}$`
        ]
      },
      {
        id: 's3-c', section: 's3', type: 'parts',
        image: SP468,
        prompt: m`The pointer of this spinner is spun once.`,
        parts: [
          { label: 'A', prompt: m`How many outcomes are in the sample space?`, type: 'number', answer: '3', unit: 'outcomes' },
          { label: 'B', prompt: m`What is $P(6)$? Write a fraction.`, type: 'number', answer: '3/10' }
        ],
        hints: [
          m`The sample space lists each different number once. How many different numbers are there?`,
          m`There are 10 sections. Count the ones that show 6.`
        ],
        steps: [
          m`$S = \{4, 6, 8\}$ → 3 outcomes`,
          m`Sections showing 6: 3 of 10`,
          m`$P(6) = \frac{3}{10}$`
        ]
      },
      {
        id: 's3-d', section: 's3', type: 'parts',
        image: SP369,
        prompt: m`The pointer of this spinner is spun once.`,
        parts: [
          { label: 'A', prompt: SAMPLE, type: 'mc', options: [m`$\{3, 6, 9\}$`, m`$\{3, 6, 9, 12\}$`, m`$\{3, 3, 3, 3, 3, 3\}$`, m`$\{1, 2, 3, \dots, 12\}$`], correct: 0 },
          { label: 'B', prompt: m`What is $P(\text{odd number})$? Write a fraction in simplest form.`, type: 'number', answer: '2/3' }
        ],
        hints: [
          m`The numbers on the spinner are 3, 6 and 9.`,
          m`Odd numbers here are 3 and 9. Count all their sections out of 12.`
        ],
        steps: [
          m`$S = \{3, 6, 9\}$`,
          m`Sections showing 3: 6; $\;$ sections showing 9: 2 → $6 + 2 = 8$ odd sections`,
          m`$P(\text{odd}) = \frac{8}{12} = \frac{2}{3}$`
        ]
      },

      /* ------------------------------------------------------------------ *
       * 4 · Closest to the theoretical probability (Lessons 7-2 and 7-3)
       * ------------------------------------------------------------------ */
      {
        id: 's4-a', section: 's4', type: 'mc',
        prompt: m`A spinner has 4 equal sections: red, blue, green and white. It is spun 200 times. For which color is the experimental probability **closest** to the theoretical probability?`,
        table: { caption: 'Spinner results', headers: ['Color', 'Red', 'Blue', 'Green', 'White'], rows: [['Times', '46', '57', '49', '48']] },
        options: ['Red', 'Blue', 'Green', 'White'],
        correct: 2,
        hints: [
          m`Theoretical probability of each color: $\frac{1}{4}$. In 200 spins that is $\frac{1}{4} \times 200 = 50$ times.`,
          m`Find how far each result is from 50.`
        ],
        steps: [
          m`Expected for each color: $\frac{1}{4} \times 200 = 50$`,
          m`Distance from 50: red 4, blue 7, green 1, white 2`,
          m`Green is closest: $\frac{49}{200} = 24.5\%$ vs. $25\%$`
        ]
      },
      {
        id: 's4-b', section: 's4', type: 'mc',
        prompt: m`A number cube is rolled 60 times. For which number is the experimental probability **closest** to the theoretical probability?`,
        table: { caption: 'Number cube results', headers: ['Number', '1', '2', '3', '4', '5', '6'], rows: [['Times', '13', '8', '11', '14', '7', '7']] },
        options: ['1', '2', '3', '4', '5', '6'],
        correct: 2,
        hints: [
          m`Theoretical probability of each number: $\frac{1}{6}$. In 60 rolls, that is 10 times.`,
          m`Which count is closest to 10?`
        ],
        steps: [
          m`Expected for each number: $\frac{1}{6} \times 60 = 10$`,
          m`Distance from 10: 3, 2, **1**, 4, 3, 3`,
          m`The number 3 is closest: $\frac{11}{60}$ is close to $\frac{10}{60} = \frac{1}{6}$.`
        ]
      },
      {
        id: 's4-c', section: 's4', type: 'mc',
        prompt: m`Five cards labeled A, B, C, D and E are in a hat. A card is drawn and put back 100 times. For which letter is the experimental probability **closest** to the theoretical probability?`,
        table: { caption: 'Card draws', headers: ['Letter', 'A', 'B', 'C', 'D', 'E'], rows: [['Times', '24', '17', '21', '15', '23']] },
        options: ['A', 'B', 'C', 'D', 'E'],
        correct: 2,
        hints: [
          m`Theoretical probability of each letter: $\frac{1}{5} = 20\%$.`,
          m`Out of 100 draws, each experimental probability is the count as a percent. Which is closest to 20%?`
        ],
        steps: [
          m`Theoretical: $\frac{1}{5} = 20\%$`,
          m`Experimental: A 24%, B 17%, C 21%, D 15%, E 23%`,
          m`C is only 1% away, so C is closest.`
        ]
      },

      /* ------------------------------------------------------------------ *
       * 5 · Compound events with "or" (Lessons 7-5 and 7-6)
       * ------------------------------------------------------------------ */
      {
        id: 's5-a', section: 's5', type: 'number',
        prompt: m`A teacher randomly picks one of 4 students (Ana, Ben, Cal or Dee). Then she randomly picks one of 5 prizes (book, hat, mug, pen or ball) for that student. What is the probability that Ana gets the hat, **or** Ben gets any prize?`,
        answer: '30', unit: '%',
        hints: [
          m`The sample space has $4 \times 5 = 20$ equally likely (student, prize) outcomes.`,
          m`Count (Ana, hat), plus every outcome with Ben.`
        ],
        steps: [
          m`Total outcomes: $4 \times 5 = 20$`,
          m`Ana gets the hat: 1 outcome. Ben gets any prize: 5 outcomes.`,
          m`Favorable: $1 + 5 = 6$`,
          m`$P = \frac{6}{20} = \frac{3}{10} = 30\%$`
        ]
      },
      {
        id: 's5-b', section: 's5', type: 'number',
        prompt: m`A coach randomly picks one of 5 players. Then the coach randomly picks one of 4 jobs (cones, balls, water or nets) for that player. What is the probability that Eva gets water, **or** Finn gets any job?`,
        answer: '25', unit: '%',
        hints: [
          m`There are $5 \times 4 = 20$ equally likely (player, job) outcomes.`,
          m`Count (Eva, water), plus all of Finn's outcomes.`
        ],
        steps: [
          m`Total outcomes: $5 \times 4 = 20$`,
          m`Eva gets water: 1. Finn gets any job: 4.`,
          m`$P = \frac{1 + 4}{20} = \frac{5}{20} = 25\%$`
        ]
      },
      {
        id: 's5-c', section: 's5', type: 'number',
        prompt: m`One of 2 friends, Gia or Hal, is picked at random. Then one of 5 colors (red, blue, green, black or white) is picked at random for a T-shirt. What is the probability that Gia gets red, **or** Hal gets any color?`,
        answer: '60', unit: '%',
        hints: [
          m`There are $2 \times 5 = 10$ equally likely outcomes.`,
          m`Count (Gia, red), plus all 5 of Hal's outcomes.`
        ],
        steps: [
          m`Total outcomes: $2 \times 5 = 10$`,
          m`Gia gets red: 1. Hal gets any color: 5.`,
          m`$P = \frac{1 + 5}{10} = \frac{6}{10} = 60\%$`
        ]
      },
      {
        id: 's5-d', section: 's5', type: 'number',
        prompt: m`A coin is flipped and the pointer of this spinner is spun. What is the probability of heads and a 2, **or** tails and an odd number?`,
        image: SP15,
        answer: '40', unit: '%',
        hints: [
          m`The sample space has $2 \times 5 = 10$ outcomes: H1, H2, …, T5.`,
          m`Heads and 2: H2. Tails and odd: T1, T3, T5.`
        ],
        steps: [
          m`Total outcomes: $2 \times 5 = 10$`,
          m`Favorable: H2, T1, T3, T5 → 4 outcomes`,
          m`$P = \frac{4}{10} = 40\%$`
        ]
      },

      /* ------------------------------------------------------------------ *
       * 6 · Closest to the expected frequency (Lessons 7-2 and 7-3)
       * ------------------------------------------------------------------ */
      {
        id: 's6-a', section: 's6', type: 'mc',
        image: SPMODEL,
        prompt: m`This spinner is spun 200 times. Which number's frequency is **closest** to its expected frequency?`,
        table: { caption: 'Spinner results', headers: ['Number', '1', '2', '3', '4'], rows: [['Times', '86', '56', '41', '17']] },
        options: ['1', '2', '3', '4'],
        correct: 2,
        hints: [
          m`Expected frequency $=$ probability $\times$ 200. The probabilities are $0.4$, $0.3$, $0.2$ and $0.1$.`,
          m`Find how far each result is from its expected frequency.`
        ],
        steps: [
          m`Expected: 1 → $0.4 \times 200 = 80$; $\;$ 2 → 60; $\;$ 3 → 40; $\;$ 4 → 20`,
          m`Distance: 1 → 6, $\;$ 2 → 4, $\;$ 3 → 1, $\;$ 4 → 3`,
          m`The number 3 is closest.`
        ]
      },
      {
        id: 's6-b', section: 's6', type: 'mc',
        prompt: m`A bag has 5 red, 3 blue and 2 green tiles. A tile is drawn and put back 50 times. Which color's frequency is **closest** to its expected frequency?`,
        table: { caption: 'Tile draws', headers: ['Color', 'Red', 'Blue', 'Green'], rows: [['Times', '29', '14', '7']] },
        options: ['Red', 'Blue', 'Green'],
        correct: 1,
        hints: [
          m`$P(\text{red}) = \frac{5}{10}$, $P(\text{blue}) = \frac{3}{10}$, $P(\text{green}) = \frac{2}{10}$.`,
          m`Multiply each probability by 50 to get the expected frequency.`
        ],
        steps: [
          m`Expected: red $\frac{5}{10} \times 50 = 25$, $\;$ blue 15, $\;$ green 10`,
          m`Distance: red 4, $\;$ blue 1, $\;$ green 3`,
          m`Blue is closest.`
        ]
      },
      {
        id: 's6-c', section: 's6', type: 'mc',
        image: SPAABC,
        prompt: m`This spinner is spun 120 times. Which letter's frequency is **closest** to its expected frequency?`,
        table: { caption: 'Spinner results', headers: ['Letter', 'A', 'B', 'C'], rows: [['Times', '52', '35', '33']] },
        options: ['A', 'B', 'C'],
        correct: 2,
        hints: [
          m`A covers 2 of the 4 sections, so $P(A) = \frac{1}{2}$. $P(B) = P(C) = \frac{1}{4}$.`,
          m`Expected: multiply each probability by 120.`
        ],
        steps: [
          m`Expected: A → $\frac{1}{2} \times 120 = 60$; $\;$ B → 30; $\;$ C → 30`,
          m`Distance: A 8, $\;$ B 5, $\;$ C 3`,
          m`C is closest.`
        ]
      },

      /* ------------------------------------------------------------------ *
       * 7 · Expected winners (Lessons 7-2 and 7-3)
       * ------------------------------------------------------------------ */
      {
        id: 's7-a', section: 's7', type: 'number',
        prompt: m`The table shows results from games at a school fair. If 300 people play Ring Toss, how many winners would you expect?`,
        table: { caption: 'Fair games', headers: ['Game', 'Players', 'Winners'], rows: [['Ring Toss', '40', '6'], ['Duck Pond', '50', '20'], ['Bean Bag', '30', '9']] },
        answer: '45', unit: 'winners',
        hints: [
          m`$P(\text{win Ring Toss}) = \frac{6}{40}$`,
          m`Multiply that probability by 300.`
        ],
        steps: [
          m`$P(\text{win}) = \frac{6}{40} = \frac{3}{20}$`,
          m`$\frac{3}{20} \times 300 = 45$`,
          m`About 45 winners`
        ]
      },
      {
        id: 's7-b', section: 's7', type: 'number',
        prompt: m`The table shows results from games at a carnival. If 250 people play Duck Pond, how many winners would you expect?`,
        table: { caption: 'Carnival games', headers: ['Game', 'Players', 'Winners'], rows: [['Ring Toss', '60', '12'], ['Duck Pond', '50', '20'], ['Bean Bag', '80', '28']] },
        answer: '100', unit: 'winners',
        hints: [
          m`$P(\text{win Duck Pond}) = \frac{20}{50}$`,
          m`Multiply that probability by 250.`
        ],
        steps: [
          m`$P(\text{win}) = \frac{20}{50} = \frac{2}{5}$`,
          m`$\frac{2}{5} \times 250 = 100$`,
          m`About 100 winners`
        ]
      },
      {
        id: 's7-c', section: 's7', type: 'number',
        prompt: m`The table shows results from games at a festival. If 200 people play Balloon Darts, how many winners would you expect?`,
        table: { caption: 'Festival games', headers: ['Game', 'Players', 'Winners'], rows: [['Balloon Darts', '30', '9'], ['Fish Bowl', '45', '5'], ['Hoop Shot', '24', '6']] },
        answer: '60', unit: 'winners',
        hints: [
          m`$P(\text{win Balloon Darts}) = \frac{9}{30}$`,
          m`Multiply that probability by 200.`
        ],
        steps: [
          m`$P(\text{win}) = \frac{9}{30} = \frac{3}{10}$`,
          m`$\frac{3}{10} \times 200 = 60$`,
          m`About 60 winners`
        ]
      },

      /* ------------------------------------------------------------------ *
       * 8 · Number cube and coin (Lessons 7-5 and 7-6)
       * ------------------------------------------------------------------ */
      {
        id: 's8-a', section: 's8', type: 'parts',
        prompt: m`A number cube (1 to 6) is rolled and a coin is flipped.`,
        parts: [
          { label: 'A', prompt: m`How many outcomes are in the sample space?`, type: 'number', answer: '12', unit: 'outcomes' },
          { label: 'B', prompt: m`What is the probability of heads **and** an even number?`, type: 'number', answer: '25', unit: '%' }
        ],
        hints: [
          m`Each of the 6 numbers can go with heads or tails: $6 \times 2$.`,
          m`Heads and even: H2, H4, H6.`
        ],
        steps: [
          m`Sample space: 1H, 1T, 2H, 2T, …, 6H, 6T → $6 \times 2 = 12$ outcomes`,
          m`Heads and even: 2H, 4H, 6H → 3 outcomes`,
          m`$P = \frac{3}{12} = \frac{1}{4} = 25\%$`
        ]
      },
      {
        id: 's8-b', section: 's8', type: 'number',
        prompt: m`A number cube (1 to 6) is rolled and a coin is flipped. What is the probability of tails **and** a number less than 5? Write a fraction in simplest form.`,
        answer: '1/3',
        hints: [
          m`There are 12 outcomes in all.`,
          m`Tails and less than 5: 1T, 2T, 3T, 4T.`
        ],
        steps: [
          m`Total outcomes: $6 \times 2 = 12$`,
          m`Favorable: 1T, 2T, 3T, 4T → 4`,
          m`$P = \frac{4}{12} = \frac{1}{3}$`
        ]
      },
      {
        id: 's8-c', section: 's8', type: 'number',
        prompt: m`A coin is flipped and the pointer of this spinner is spun. What is the probability of heads **and** (1 or 4)?`,
        image: SP15,
        answer: '20', unit: '%',
        hints: [
          m`The sample space has $2 \times 5 = 10$ outcomes.`,
          m`Favorable: H1 and H4.`
        ],
        steps: [
          m`Total outcomes: $2 \times 5 = 10$`,
          m`Favorable: H1, H4 → 2 outcomes`,
          m`$P = \frac{2}{10} = 20\%$`
        ]
      },
      {
        id: 's8-d', section: 's8', type: 'parts',
        prompt: m`A number cube (1 to 6) is rolled and a spinner with 4 equal sections (red, blue, green, white) is spun.`,
        parts: [
          { label: 'A', prompt: m`How many outcomes are in the sample space?`, type: 'number', answer: '24', unit: 'outcomes' },
          { label: 'B', prompt: m`What is the probability of an even number **and** blue or green?`, type: 'number', answer: '25', unit: '%' }
        ],
        hints: [
          m`$6 \times 4$ outcomes in all.`,
          m`Even numbers: 3 choices. Blue or green: 2 choices. $3 \times 2$ favorable outcomes.`
        ],
        steps: [
          m`Total outcomes: $6 \times 4 = 24$`,
          m`Favorable: (2, 4 or 6) with (blue or green) → $3 \times 2 = 6$`,
          m`$P = \frac{6}{24} = \frac{1}{4} = 25\%$`
        ]
      },

      /* ------------------------------------------------------------------ *
       * 9 · Predict from experimental results (Lessons 7-3 and 7-4)
       * ------------------------------------------------------------------ */
      {
        id: 's9-a', section: 's9', type: 'parts',
        prompt: m`Jo draws a card from a deck, records the picture, and puts it back. She does this 40 times and draws a star 12 times.`,
        parts: [
          { label: 'A', prompt: m`What is the experimental probability of drawing a star?`, type: 'number', answer: '30', unit: '%' },
          { label: 'B', prompt: m`Predict how many stars she would draw in 150 draws.`, type: 'number', answer: '45', unit: 'stars' }
        ],
        hints: [
          m`Experimental probability $= \frac{12}{40}$.`,
          m`Multiply the probability by 150.`
        ],
        steps: [
          m`$P(\text{star}) = \frac{12}{40} = 0.3 = 30\%$`,
          m`$0.3 \times 150 = 45$ stars`
        ]
      },
      {
        id: 's9-b', section: 's9', type: 'parts',
        prompt: m`Ty draws a marble from a bag, records the color, and puts it back. The table shows his results.`,
        table: { caption: 'Marble draws', headers: ['Color', 'Red', 'Blue', 'Green'], rows: [['Times', '15', '27', '18']] },
        parts: [
          { label: 'A', prompt: m`What is the experimental probability of drawing blue?`, type: 'number', answer: '45', unit: '%' },
          { label: 'B', prompt: m`Predict how many blue marbles Ty would draw in 200 draws.`, type: 'number', answer: '90', unit: 'blue marbles' }
        ],
        hints: [
          m`Total draws: $15 + 27 + 18$.`,
          m`Find $P(\text{blue})$, then multiply by 200.`
        ],
        steps: [
          m`Total: $15 + 27 + 18 = 60$ draws`,
          m`$P(\text{blue}) = \frac{27}{60} = 0.45 = 45\%$`,
          m`$0.45 \times 200 = 90$ blue marbles`
        ]
      },
      {
        id: 's9-c', section: 's9', type: 'parts',
        prompt: m`A bag holds 30 marbles. Nia draws a marble, records the color, and puts it back. In 25 draws, she gets purple 10 times.`,
        parts: [
          { label: 'A', prompt: m`What is the experimental probability of drawing purple?`, type: 'number', answer: '40', unit: '%' },
          { label: 'B', prompt: m`About how many of the 30 marbles in the bag are probably purple?`, type: 'number', answer: '12', unit: 'marbles' }
        ],
        hints: [
          m`$P(\text{purple}) = \frac{10}{25}$.`,
          m`Use that probability for all 30 marbles.`
        ],
        steps: [
          m`$P(\text{purple}) = \frac{10}{25} = 0.4 = 40\%$`,
          m`$0.4 \times 30 = 12$ marbles`
        ]
      }
    ],

    /* ==================================================================== *
     * Twin problems: same skill, new numbers (used for "Try another").
     * ==================================================================== */
    twins: {
      's1-a': {
        type: 'number',
        prompt: m`A player makes 60% of her shots. To simulate 3 shots, a group of 3 random digits is used: 0 to 5 = **make**, 6 to 9 = **miss**. Here are 20 trials.

$748 \quad 526 \quad 057 \quad 479 \quad 380$

$927 \quad 525 \quad 309 \quad 318 \quad 561$

$008 \quad 316 \quad 716 \quad 285 \quad 982$

$082 \quad 816 \quad 969 \quad 779 \quad 680$

Based on the simulation, what is the probability that she makes **exactly 1** of 3 shots? Write a fraction.`,
        answer: '7/20',
        hints: [m`Count the digits from 0 to 5 in each group.`, m`Find the groups with exactly 1 make.`],
        steps: [m`Groups with exactly 1 make: 748, 479, 927, 716, 982, 816, 680 → 7 groups`, m`$P(\text{exactly } 1) = \frac{7}{20}$`]
      },
      's1-b': {
        type: 'number',
        prompt: m`A seed sprouts 70% of the time. To simulate 2 seeds, a pair of random digits is used: 0 to 6 = **sprouts**, 7 to 9 = **does not sprout**. Here are 20 trials.

$23 \quad 09 \quad 72 \quad 15 \quad 13$

$40 \quad 59 \quad 28 \quad 60 \quad 90$

$94 \quad 46 \quad 32 \quad 19 \quad 89$

$05 \quad 95 \quad 42 \quad 64 \quad 82$

Based on the simulation, what is the probability that **exactly 1** seed sprouts? Write a fraction.`,
        answer: '9/20',
        hints: [m`Exactly 1 sprouts: one digit is 0 to 6 and the other is 7, 8 or 9.`, m`Count those pairs.`],
        steps: [m`Pairs with exactly one digit 0 to 6: 09, 72, 59, 28, 90, 94, 19, 95, 82 → 9 pairs`, m`$P(\text{exactly } 1) = \frac{9}{20}$`]
      },
      's1-c': {
        type: 'number',
        prompt: m`A team wins 50% of its games. To simulate 4 games, a group of 4 random digits is used: 0 to 4 = **win**, 5 to 9 = **loss**. Here are 20 trials.

$1324 \quad 3700 \quad 1585 \quad 0875 \quad 9082$

$8073 \quad 4371 \quad 5108 \quad 1270 \quad 6008$

$5327 \quad 4728 \quad 4999 \quad 1094 \quad 3451$

$3646 \quad 1702 \quad 7210 \quad 2408 \quad 4260$

Based on the simulation, what is the probability that the team wins **exactly 2** of 4 games? Write a fraction.`,
        answer: '7/20',
        hints: [m`Count the digits 0 to 4 in each group.`, m`Find the groups with exactly 2 wins.`],
        steps: [m`Groups with exactly 2 wins: 9082, 8073, 5108, 6008, 5327, 4728, 3646 → 7 groups`, m`$P(\text{exactly } 2) = \frac{7}{20}$`]
      },
      's1-d': {
        type: 'number',
        prompt: m`A bus is on time 80% of the days. To simulate 3 days, a group of 3 random digits is used: 0 to 7 = **on time**, 8 or 9 = **late**. Here are 20 trials.

$104 \quad 332 \quad 181 \quad 960 \quad 013$

$389 \quad 083 \quad 863 \quad 794 \quad 026$

$542 \quad 351 \quad 161 \quad 559 \quad 407$

$816 \quad 184 \quad 959 \quad 310 \quad 341$

Based on the simulation, what is the probability that the bus is on time **exactly 2** of the 3 days? Write a fraction in simplest form.`,
        answer: '2/5',
        hints: [m`Exactly 2 on time means exactly one 8 or 9 in the group.`, m`Count those groups, then simplify.`],
        steps: [m`Groups with exactly one 8 or 9: 181, 960, 083, 863, 794, 559, 816, 184 → 8 groups`, m`$P = \frac{8}{20} = \frac{2}{5}$`]
      },
      's2-a': {
        type: 'number',
        prompt: m`A box has 9 apples, 6 pears and 15 oranges. One fruit is picked without looking. What is $P(\text{pear})$? Write a fraction in simplest form.`,
        answer: '1/5',
        hints: [m`Total: $9 + 6 + 15$.`, m`Pears over total.`],
        steps: [m`Total: 30 fruits`, m`$P(\text{pear}) = \frac{6}{30} = \frac{1}{5}$`]
      },
      's2-b': {
        type: 'number',
        prompt: m`A bin has 10 red balls, 8 blue balls, 4 yellow balls and 2 white balls. One ball is picked without looking. What is $P(\text{yellow or white})$? Write a fraction in simplest form.`,
        answer: '1/4',
        hints: [m`Total: add all four colors.`, m`Favorable: yellow plus white.`],
        steps: [m`Total: $10 + 8 + 4 + 2 = 24$`, m`Yellow or white: $4 + 2 = 6$`, m`$P = \frac{6}{24} = \frac{1}{4}$`]
      },
      's2-c': {
        type: 'number',
        prompt: m`A jar has 7 grape, 4 lime and 9 cherry candies. One candy is picked at random. What is $P(\text{not cherry})$? Write a fraction in simplest form.`,
        answer: '11/20',
        hints: [m`"Not cherry" means grape or lime.`, m`Total: $7 + 4 + 9$.`],
        steps: [m`Total: 20 candies`, m`Not cherry: $7 + 4 = 11$`, m`$P = \frac{11}{20}$`]
      },
      's3-a': {
        type: 'parts',
        image: SP135,
        prompt: m`The pointer of this spinner is spun once.`,
        parts: [
          { label: 'A', prompt: m`How many outcomes are in the sample space?`, type: 'number', answer: '3', unit: 'outcomes' },
          { label: 'B', prompt: m`What is $P(3)$? Write a fraction in simplest form.`, type: 'number', answer: '1/3' }
        ],
        hints: [m`List each different number once.`, m`Count the sections showing 3 out of 6.`],
        steps: [m`$S = \{1, 3, 5\}$ → 3 outcomes`, m`$P(3) = \frac{2}{6} = \frac{1}{3}$`]
      },
      's3-b': {
        type: 'parts',
        image: SP2579,
        prompt: m`The pointer of this spinner is spun once.`,
        parts: [
          { label: 'A', prompt: m`How many outcomes are in the sample space?`, type: 'number', answer: '4', unit: 'outcomes' },
          { label: 'B', prompt: m`What is $P(2)$? Write a fraction in simplest form.`, type: 'number', answer: '1/2' }
        ],
        hints: [m`The different numbers are 2, 5, 7 and 9.`, m`Count the sections showing 2 out of 8.`],
        steps: [m`$S = \{2, 5, 7, 9\}$ → 4 outcomes`, m`$P(2) = \frac{4}{8} = \frac{1}{2}$`]
      },
      's3-c': {
        type: 'parts',
        image: SP468,
        prompt: m`The pointer of this spinner is spun once.`,
        parts: [
          { label: 'A', prompt: SAMPLE, type: 'mc', options: [m`$\{4, 6, 8\}$`, m`$\{4, 4, 4, 4, 4\}$`, m`$\{2, 4, 6, 8, 10\}$`, m`$\{4, 8\}$`], correct: 0 },
          { label: 'B', prompt: m`What is $P(8)$? Write a fraction in simplest form.`, type: 'number', answer: '1/5' }
        ],
        hints: [m`List each different number once.`, m`Count the sections showing 8 out of 10.`],
        steps: [m`$S = \{4, 6, 8\}$`, m`$P(8) = \frac{2}{10} = \frac{1}{5}$`]
      },
      's3-d': {
        type: 'parts',
        image: SP369,
        prompt: m`The pointer of this spinner is spun once.`,
        parts: [
          { label: 'A', prompt: m`How many outcomes are in the sample space?`, type: 'number', answer: '3', unit: 'outcomes' },
          { label: 'B', prompt: m`What is $P(6)$? Write a fraction in simplest form.`, type: 'number', answer: '1/3' }
        ],
        hints: [m`The numbers are 3, 6 and 9.`, m`Count the sections showing 6 out of 12.`],
        steps: [m`$S = \{3, 6, 9\}$ → 3 outcomes`, m`$P(6) = \frac{4}{12} = \frac{1}{3}$`]
      },
      's4-a': {
        type: 'mc',
        prompt: m`A spinner has 4 equal sections: red, blue, green and white. It is spun 80 times. For which color is the experimental probability **closest** to the theoretical probability?`,
        table: { caption: 'Spinner results', headers: ['Color', 'Red', 'Blue', 'Green', 'White'], rows: [['Times', '24', '17', '15', '24']] },
        options: ['Red', 'Blue', 'Green', 'White'],
        correct: 1,
        hints: [m`Expected for each color: $\frac{1}{4} \times 80 = 20$.`, m`Which count is closest to 20?`],
        steps: [m`Distance from 20: red 4, blue 3, green 5, white 4`, m`Blue is closest.`]
      },
      's4-b': {
        type: 'mc',
        prompt: m`A number cube is rolled 120 times. For which number is the experimental probability **closest** to the theoretical probability?`,
        table: { caption: 'Number cube results', headers: ['Number', '1', '2', '3', '4', '5', '6'], rows: [['Times', '15', '24', '26', '17', '21', '17']] },
        options: ['1', '2', '3', '4', '5', '6'],
        correct: 4,
        hints: [m`Expected for each number: $\frac{1}{6} \times 120 = 20$.`, m`Which count is closest to 20?`],
        steps: [m`Expected for each number: $\frac{1}{6} \times 120 = 20$`, m`Distance from 20: 5, 4, 6, 3, 1, 3`, m`The number 5 is closest.`]
      },
      's4-c': {
        type: 'mc',
        prompt: m`Four cards labeled W, X, Y and Z are in a hat. A card is drawn and put back 100 times. For which letter is the experimental probability **closest** to the theoretical probability?`,
        table: { caption: 'Card draws', headers: ['Letter', 'W', 'X', 'Y', 'Z'], rows: [['Times', '31', '18', '28', '23']] },
        options: ['W', 'X', 'Y', 'Z'],
        correct: 3,
        hints: [m`Theoretical: $\frac{1}{4} = 25\%$.`, m`Which percent is closest to 25%?`],
        steps: [m`Experimental: W 31%, X 18%, Y 28%, Z 23%`, m`Distance from 25%: 6, 7, 3, 2`, m`Z is closest.`]
      },
      's5-a': {
        type: 'number',
        prompt: m`One of 4 students is picked at random. Then one of 5 snacks (apple, chips, nuts, yogurt or crackers) is picked at random for that student. What is the probability that Kim gets nuts, **or** Leo gets any snack?`,
        answer: '30', unit: '%',
        hints: [m`$4 \times 5 = 20$ outcomes.`, m`Count (Kim, nuts) plus Leo's 5 outcomes.`],
        steps: [m`Favorable: $1 + 5 = 6$`, m`$P = \frac{6}{20} = 30\%$`]
      },
      's5-b': {
        type: 'number',
        prompt: m`One of 5 campers is picked at random. Then one of 4 chores (dishes, wood, water or trash) is picked at random for that camper. What is the probability that Max gets wood, **or** Nell gets any chore?`,
        answer: '25', unit: '%',
        hints: [m`$5 \times 4 = 20$ outcomes.`, m`Count (Max, wood) plus Nell's 4 outcomes.`],
        steps: [m`Favorable: $1 + 4 = 5$`, m`$P = \frac{5}{20} = 25\%$`]
      },
      's5-c': {
        type: 'number',
        prompt: m`One of 2 friends, Ora or Pat, is picked at random. Then one of 4 games is picked at random. What is the probability that Ora gets chess, **or** Pat gets any game?`,
        answer: '62.5', unit: '%',
        hints: [m`$2 \times 4 = 8$ outcomes.`, m`Count (Ora, chess) plus Pat's 4 outcomes.`],
        steps: [m`Favorable: $1 + 4 = 5$`, m`$P = \frac{5}{8} = 0.625 = 62.5\%$`]
      },
      's5-d': {
        type: 'number',
        image: SP15,
        prompt: m`A coin is flipped and the pointer of this spinner is spun. What is the probability of tails and a 5, **or** heads and an even number?`,
        answer: '30', unit: '%',
        hints: [m`There are 10 outcomes.`, m`Tails and 5: T5. Heads and even: H2, H4.`],
        steps: [m`Favorable: T5, H2, H4 → 3`, m`$P = \frac{3}{10} = 30\%$`]
      },
      's6-a': {
        type: 'mc',
        image: SPMODEL,
        prompt: m`This spinner is spun 100 times. Which number's frequency is **closest** to its expected frequency?`,
        table: { caption: 'Spinner results', headers: ['Number', '1', '2', '3', '4'], rows: [['Times', '45', '24', '18', '13']] },
        options: ['1', '2', '3', '4'],
        correct: 2,
        hints: [m`Expected: $0.4 \times 100$, $0.3 \times 100$, $0.2 \times 100$, $0.1 \times 100$.`, m`Find each distance.`],
        steps: [m`Expected: 40, 30, 20, 10`, m`Distance: 5, 6, 2, 3 → the number 3 is closest`]
      },
      's6-b': {
        type: 'mc',
        prompt: m`A bag has 4 red, 4 blue and 2 green tiles. A tile is drawn and put back 60 times. Which color's frequency is **closest** to its expected frequency?`,
        table: { caption: 'Tile draws', headers: ['Color', 'Red', 'Blue', 'Green'], rows: [['Times', '20', '29', '11']] },
        options: ['Red', 'Blue', 'Green'],
        correct: 2,
        hints: [m`$P(\text{red}) = P(\text{blue}) = \frac{4}{10}$, $P(\text{green}) = \frac{2}{10}$.`, m`Multiply each by 60.`],
        steps: [m`Expected: red 24, blue 24, green 12`, m`Distance: 4, 5, 1 → green is closest`]
      },
      's6-c': {
        type: 'mc',
        image: SPAABC,
        prompt: m`This spinner is spun 80 times. Which letter's frequency is **closest** to its expected frequency?`,
        table: { caption: 'Spinner results', headers: ['Letter', 'A', 'B', 'C'], rows: [['Times', '41', '15', '24']] },
        options: ['A', 'B', 'C'],
        correct: 0,
        hints: [m`$P(A) = \frac{1}{2}$, $P(B) = P(C) = \frac{1}{4}$.`, m`Expected: multiply each by 80.`],
        steps: [m`Expected: A 40, B 20, C 20`, m`Distance: 1, 5, 4 → A is closest`]
      },
      's7-a': {
        type: 'number',
        prompt: m`The table shows results from games at a school fair. If 160 people play Bean Bag, how many winners would you expect?`,
        table: { caption: 'Fair games', headers: ['Game', 'Players', 'Winners'], rows: [['Ring Toss', '40', '6'], ['Duck Pond', '50', '20'], ['Bean Bag', '32', '12']] },
        answer: '60', unit: 'winners',
        hints: [m`$P(\text{win Bean Bag}) = \frac{12}{32}$`, m`Multiply by 160.`],
        steps: [m`$\frac{12}{32} = \frac{3}{8}$`, m`$\frac{3}{8} \times 160 = 60$ winners`]
      },
      's7-b': {
        type: 'number',
        prompt: m`The table shows results from games at a carnival. If 400 people play Ring Toss, how many winners would you expect?`,
        table: { caption: 'Carnival games', headers: ['Game', 'Players', 'Winners'], rows: [['Ring Toss', '60', '12'], ['Duck Pond', '50', '20'], ['Bean Bag', '80', '28']] },
        answer: '80', unit: 'winners',
        hints: [m`$P(\text{win Ring Toss}) = \frac{12}{60}$`, m`Multiply by 400.`],
        steps: [m`$\frac{12}{60} = \frac{1}{5}$`, m`$\frac{1}{5} \times 400 = 80$ winners`]
      },
      's7-c': {
        type: 'number',
        prompt: m`The table shows results from games at a festival. If 360 people play Fish Bowl, how many winners would you expect?`,
        table: { caption: 'Festival games', headers: ['Game', 'Players', 'Winners'], rows: [['Balloon Darts', '30', '9'], ['Fish Bowl', '45', '5'], ['Hoop Shot', '24', '6']] },
        answer: '40', unit: 'winners',
        hints: [m`$P(\text{win Fish Bowl}) = \frac{5}{45}$`, m`Multiply by 360.`],
        steps: [m`$\frac{5}{45} = \frac{1}{9}$`, m`$\frac{1}{9} \times 360 = 40$ winners`]
      },
      's8-a': {
        type: 'parts',
        prompt: m`A number cube (1 to 6) is rolled and a coin is flipped.`,
        parts: [
          { label: 'A', prompt: m`How many outcomes are in the sample space?`, type: 'number', answer: '12', unit: 'outcomes' },
          { label: 'B', prompt: m`What is the probability of tails **and** (2 or 4 or 5)?`, type: 'number', answer: '25', unit: '%' }
        ],
        hints: [m`$6 \times 2$ outcomes.`, m`Favorable: 2T, 4T, 5T.`],
        steps: [m`12 outcomes`, m`$P = \frac{3}{12} = 25\%$`]
      },
      's8-b': {
        type: 'number',
        prompt: m`A number cube (1 to 6) is rolled and a coin is flipped. What is the probability of heads **and** a number greater than 2? Write a fraction in simplest form.`,
        answer: '1/3',
        hints: [m`12 outcomes in all.`, m`Heads and greater than 2: 3H, 4H, 5H, 6H.`],
        steps: [m`Favorable: 4`, m`$P = \frac{4}{12} = \frac{1}{3}$`]
      },
      's8-c': {
        type: 'number',
        image: SP15,
        prompt: m`A coin is flipped and the pointer of this spinner is spun. What is the probability of tails **and** an odd number?`,
        answer: '30', unit: '%',
        hints: [m`10 outcomes in all.`, m`Favorable: T1, T3, T5.`],
        steps: [m`Favorable: 3`, m`$P = \frac{3}{10} = 30\%$`]
      },
      's8-d': {
        type: 'parts',
        prompt: m`A number cube (1 to 6) is rolled and a spinner with 5 equal sections (A, B, C, D, E) is spun.`,
        parts: [
          { label: 'A', prompt: m`How many outcomes are in the sample space?`, type: 'number', answer: '30', unit: 'outcomes' },
          { label: 'B', prompt: m`What is the probability of a number less than 4 **and** A or B?`, type: 'number', answer: '20', unit: '%' }
        ],
        hints: [m`$6 \times 5$ outcomes.`, m`Less than 4: 3 choices. A or B: 2 choices.`],
        steps: [m`$6 \times 5 = 30$ outcomes`, m`Favorable: $3 \times 2 = 6$`, m`$P = \frac{6}{30} = 20\%$`]
      },
      's9-a': {
        type: 'parts',
        prompt: m`Raj spins a prize wheel 50 times and lands on "Free Snack" 8 times.`,
        parts: [
          { label: 'A', prompt: m`What is the experimental probability of landing on "Free Snack"?`, type: 'number', answer: '16', unit: '%' },
          { label: 'B', prompt: m`Predict how many times he would land on "Free Snack" in 300 spins.`, type: 'number', answer: '48', unit: 'times' }
        ],
        hints: [m`$\frac{8}{50}$`, m`Multiply by 300.`],
        steps: [m`$\frac{8}{50} = 0.16 = 16\%$`, m`$0.16 \times 300 = 48$ times`]
      },
      's9-b': {
        type: 'parts',
        prompt: m`Lia draws a tile from a bag, records the color, and puts it back. The table shows her results.`,
        table: { caption: 'Tile draws', headers: ['Color', 'Red', 'Blue', 'Green'], rows: [['Times', '22', '10', '8']] },
        parts: [
          { label: 'A', prompt: m`What is the experimental probability of drawing red?`, type: 'number', answer: '55', unit: '%' },
          { label: 'B', prompt: m`Predict how many red tiles Lia would draw in 120 draws.`, type: 'number', answer: '66', unit: 'red tiles' }
        ],
        hints: [m`Total: $22 + 10 + 8 = 40$.`, m`$P(\text{red}) = \frac{22}{40}$`],
        steps: [m`$\frac{22}{40} = 0.55 = 55\%$`, m`$0.55 \times 120 = 66$ red tiles`]
      },
      's9-c': {
        type: 'parts',
        prompt: m`A bag holds 40 cubes. Gus draws a cube, records the color, and puts it back. In 20 draws, he gets orange 5 times.`,
        parts: [
          { label: 'A', prompt: m`What is the experimental probability of drawing orange?`, type: 'number', answer: '25', unit: '%' },
          { label: 'B', prompt: m`About how many of the 40 cubes are probably orange?`, type: 'number', answer: '10', unit: 'cubes' }
        ],
        hints: [m`$\frac{5}{20}$`, m`Use that probability for all 40 cubes.`],
        steps: [m`$\frac{5}{20} = 25\%$`, m`$0.25 \times 40 = 10$ cubes`]
      }
    }
  });
})();
