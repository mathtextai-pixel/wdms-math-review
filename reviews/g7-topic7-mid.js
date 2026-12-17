/*
 * Grade 7 · Topic 7 Mid-Topic Quiz Review — Probability (Lessons 7-1 to 7-4)
 *
 * The sections follow the question types on the Topic 7 Mid-Topic Assessment, in quiz order.
 * The problems come from Lessons 7-1 to 7-4 (not from the quiz itself).
 *
 * Text rules:  $...$ is math,  \$ is a dollar sign,  **bold**,  a blank line starts a new paragraph.
 */
(function () {
  var m = String.raw;
  var img = function (name, alt) { return { src: 'assets/img/g7-topic7-mid/' + name + '.svg', alt: alt }; };
  var LIKELY = ['Impossible', 'Unlikely', 'As likely as not', 'Likely', 'Certain'];

  var SPIN18 = img('spin-1-8', 'A spinner with 8 equal sections numbered 1 to 8.');
  var SPINLET = img('spin-letters', 'A spinner with 10 equal sections. Six sections are labeled A, two are labeled B, one is labeled C, and one is labeled D.');
  var SPINEVEN = img('spin-even', 'A spinner with 6 equal sections labeled 2, 4, 6, 8, 10 and 12.');
  var SPIN15 = img('spin-1-5', 'A spinner with 5 equal sections numbered 1 to 5.');
  var SPINMATH = img('spin-math', 'A spinner with 8 equal sections labeled M, A, T, H, M, A, T, H.');
  var SPIN14 = img('spin-1-4', 'A spinner with 4 equal sections numbered 1 to 4.');
  var SPINMODEL = img('spin-model', 'A spinner with 10 equal sections. Four sections are labeled 1, three are labeled 2, two are labeled 3, and one is labeled 4.');

  var SUMS = {
    caption: 'Sums of two number cubes',
    headers: ['+', '1', '2', '3', '4', '5', '6'],
    rows: [
      ['1', '2', '3', '4', '5', '6', '7'],
      ['2', '3', '4', '5', '6', '7', '8'],
      ['3', '4', '5', '6', '7', '8', '9'],
      ['4', '5', '6', '7', '8', '9', '10'],
      ['5', '6', '7', '8', '9', '10', '11'],
      ['6', '7', '8', '9', '10', '11', '12']
    ]
  };

  WDMS.registerReview({
    id: 'g7-topic7-mid',
    grade: 7,
    assessment: 'quiz',
    learning: true,
    title: 'Topic 7 Mid-Topic Quiz Review',
    subtitle: 'Probability',

    sections: [
      { id: 's1', title: 'Theoretical probability and more trials', lesson: '7-2 and 7-3', blurb: 'The chance of each outcome does not change.' },
      { id: 's2', title: 'Likelihood and spinners', lesson: '7-1', blurb: 'Describe chances with words and percents.' },
      { id: 's3', title: 'Theoretical vs. experimental', lesson: '7-2 and 7-3', blurb: 'Compare what should happen with what did happen.' },
      { id: 's4', title: 'Probability models', lesson: '7-4', blurb: 'List each outcome with its probability, then predict.' },
      { id: 's5', title: 'Sums of two number cubes', lesson: '7-2', blurb: 'Count the ways to get a sum out of 36 outcomes.' }
    ],

    problems: [
      /* ------------------------------------------------------------------ *
       * 1 · Theoretical probability and more trials (Lessons 7-2 and 7-3)
       * ------------------------------------------------------------------ */
      {
        id: 's1-a', section: 's1', type: 'mc',
        prompt: m`Lena flips a fair coin 10 times. Then she flips it 100 times. How does the **theoretical** probability of heads change when she flips the coin more times?`,
        options: [
          m`It stays the same, $\frac{1}{2}$.`,
          m`It gets greater.`,
          m`It gets smaller.`,
          m`It becomes exactly 50 out of 100.`
        ],
        correct: 0,
        hints: [
          m`Theoretical probability $= \dfrac{\text{favorable outcomes}}{\text{possible outcomes}}$.`,
          m`A coin always has 2 sides, and 1 of them is heads, no matter how many times you flip.`
        ],
        steps: [
          m`One flip has 2 possible outcomes: heads or tails.`,
          m`1 of them is heads, so $P(\text{heads}) = \frac{1}{2}$.`,
          m`Flipping more times does not change the coin, so the theoretical probability **stays** $\frac{1}{2}$.`,
          m`(More flips only make the **experimental** probability tend to get closer to $\frac{1}{2}$.)`
        ]
      },
      {
        id: 's1-b', section: 's1', type: 'parts',
        prompt: m`Malik rolls a fair number cube with faces numbered 1 to 6.`,
        parts: [
          { label: 'A', prompt: m`What is the theoretical probability of rolling a 5? Write a fraction.`, type: 'number', answer: '1/6' },
          { label: 'B', prompt: m`Malik rolls the cube 600 times. What is the theoretical probability of rolling a 5 on the 600th roll?`, type: 'number', answer: '1/6' },
          { label: 'C', prompt: m`How many 5s should Malik expect in 600 rolls?`, type: 'number', answer: '100', unit: 'times' }
        ],
        hints: [
          m`There are 6 faces and only one of them is a 5.`,
          m`Expected number $=$ probability $\times$ number of trials.`
        ],
        steps: [
          m`$P(5) = \frac{1}{6}$`,
          m`Each roll is the same cube, so the 600th roll still has $P(5) = \frac{1}{6}$.`,
          m`Expected 5s: $\frac{1}{6} \times 600 = 100$`,
          m`**Answer:** A) $\frac{1}{6}$ $\;$ B) $\frac{1}{6}$ $\;$ C) 100 times`
        ]
      },
      {
        id: 's1-c', section: 's1', type: 'multi',
        prompt: m`A spinner has 4 equal sections. Jada spins it 20 times, and then she spins it 2,000 times. Select **all** the true statements.`,
        options: [
          m`The theoretical probability of landing on a given section is $\frac{1}{4}$ for every spin.`,
          m`The theoretical probability gets closer to $\frac{1}{4}$ as she spins more.`,
          m`Her experimental probability will usually be closer to $\frac{1}{4}$ after 2,000 spins than after 20 spins.`,
          m`After 20 spins, the experimental probability must equal $\frac{1}{4}$.`,
          m`The theoretical probability does not depend on the number of spins.`
        ],
        correct: [0, 2, 4],
        hints: [
          m`Theoretical probability comes from the spinner itself. Experimental probability comes from the results.`,
          m`Small numbers of trials can give results far from what is expected.`
        ],
        steps: [
          m`Theoretical: 1 of 4 equal sections, so $\frac{1}{4}$ on **every** spin, no matter how many spins ✓ (first and last statements).`,
          m`The theoretical probability is already exactly $\frac{1}{4}$; it does not "get closer" ✗`,
          m`More trials usually bring the experimental probability closer to the theoretical probability ✓`,
          m`After 20 spins the results can easily be off, so it does not have to equal $\frac{1}{4}$ ✗`
        ]
      },
      {
        id: 's1-d', section: 's1', type: 'number',
        prompt: m`A 12-sided solid has equal faces numbered 1 to 12. It is rolled 240 times. How many times would you expect a number **greater than 9**?`,
        answer: '60', unit: 'times',
        hints: [
          m`Which numbers from 1 to 12 are greater than 9?`,
          m`Find the probability, then multiply by 240.`
        ],
        steps: [
          m`Numbers greater than 9: 10, 11, 12 → 3 outcomes`,
          m`$P(\text{greater than } 9) = \frac{3}{12} = \frac{1}{4}$`,
          m`$\frac{1}{4} \times 240 = 60$ times`
        ]
      },
      {
        id: 's1-e', section: 's1', type: 'mc',
        prompt: m`Kayla flips a fair coin 4 times and gets heads every time. What is the probability that she gets heads on her **5th** flip?`,
        options: [m`$\frac{1}{2}$`, m`$\frac{1}{5}$`, m`$\frac{4}{5}$`, m`$0$, because tails is "due"`],
        correct: 0,
        hints: [
          m`Does the coin remember what happened before?`,
          m`Each flip has the same 2 equally likely outcomes.`
        ],
        steps: [
          m`The coin does not change after earlier flips.`,
          m`The 5th flip still has 2 outcomes, and 1 is heads.`,
          m`$P(\text{heads}) = \frac{1}{2}$`
        ]
      },
      {
        id: 's1-f', section: 's1', type: 'parts',
        prompt: m`A bag has 3 red tiles and 5 blue tiles. Omar picks a tile without looking, records the color, and puts it back. He does this 80 times.`,
        parts: [
          { label: 'A', prompt: m`What is the theoretical probability of picking red? Write a fraction.`, type: 'number', answer: '3/8' },
          { label: 'B', prompt: m`How many red tiles should Omar expect to pick in 80 tries?`, type: 'number', answer: '30', unit: 'red tiles' }
        ],
        hints: [
          m`There are $3 + 5 = 8$ tiles in all.`,
          m`Multiply the probability by 80.`
        ],
        steps: [
          m`Total tiles: $3 + 5 = 8$`,
          m`$P(\text{red}) = \frac{3}{8}$`,
          m`Expected reds: $\frac{3}{8} \times 80 = 30$`,
          m`**Answer:** A) $\frac{3}{8}$ $\;$ B) 30 red tiles`
        ]
      },

      /* ------------------------------------------------------------------ *
       * 2 · Likelihood and spinners (Lesson 7-1)
       * ------------------------------------------------------------------ */
      {
        id: 's2-a', section: 's2', type: 'multi',
        image: SPIN18,
        prompt: m`The pointer of this spinner is spun once. Select **all** the true statements.`,
        options: [
          m`Landing on 9 is impossible.`,
          m`The probability of landing on an even number is 50%.`,
          m`Landing on a number less than 3 is likely.`,
          m`Landing on a number less than 9 is certain.`,
          m`The probability of landing on 7 is 7%.`
        ],
        correct: [0, 1, 3],
        hints: [
          m`There are 8 equal sections. Count the sections that match each event.`,
          m`Probability near 0 is unlikely, $\frac{1}{2}$ is as likely as not, near 1 is likely.`
        ],
        steps: [
          m`There is no 9, so $P(9) = 0$ → impossible ✓`,
          m`Even: 2, 4, 6, 8 → $\frac{4}{8} = 50\%$ ✓`,
          m`Less than 3: 1, 2 → $\frac{2}{8} = 25\%$ → unlikely, not likely ✗`,
          m`Every section is less than 9 → $\frac{8}{8} = 1$ → certain ✓`,
          m`$P(7) = \frac{1}{8} = 12.5\%$, not 7% ✗`
        ]
      },
      {
        id: 's2-b', section: 's2', type: 'multi',
        image: SPINLET,
        prompt: m`The pointer of this spinner is spun once. Select **all** the true statements.`,
        options: [
          m`The probability of landing on A is 60%.`,
          m`Landing on A is likely.`,
          m`Landing on B is as likely as not.`,
          m`Landing on C is just as likely as landing on D.`,
          m`The probability of landing on E is 10%.`
        ],
        correct: [0, 1, 3],
        hints: [
          m`Count the sections for each letter. There are 10 equal sections.`,
          m`"As likely as not" means a probability of $\frac{1}{2}$.`
        ],
        steps: [
          m`A: 6 of 10 sections → $\frac{6}{10} = 60\%$ → likely ✓ ✓`,
          m`B: 2 of 10 → $20\%$ → unlikely, not as likely as not ✗`,
          m`C: 1 of 10, D: 1 of 10 → equally likely ✓`,
          m`There is no E, so $P(E) = 0\%$ ✗`
        ]
      },
      {
        id: 's2-c', section: 's2', type: 'matrix',
        image: SPINEVEN,
        prompt: m`The pointer of this spinner is spun once. Describe the likelihood of each event.`,
        columns: LIKELY,
        rows: [
          { label: 'Landing on an odd number', correct: 0 },
          { label: 'Landing on a number less than 5', correct: 1 },
          { label: 'Landing on 6 or less', correct: 2 },
          { label: 'Landing on a number greater than 2', correct: 3 },
          { label: 'Landing on an even number', correct: 4 }
        ],
        hints: [
          m`There are 6 equal sections: 2, 4, 6, 8, 10, 12. Find each probability out of 6.`,
          m`0 → impossible, less than $\frac{1}{2}$ → unlikely, $\frac{1}{2}$ → as likely as not, more than $\frac{1}{2}$ → likely, 1 → certain.`
        ],
        steps: [
          m`Odd: none → $\frac{0}{6} = 0$ → impossible`,
          m`Less than 5: 2, 4 → $\frac{2}{6}$ → unlikely`,
          m`6 or less: 2, 4, 6 → $\frac{3}{6} = \frac{1}{2}$ → as likely as not`,
          m`Greater than 2: 4, 6, 8, 10, 12 → $\frac{5}{6}$ → likely`,
          m`Even: all 6 → $\frac{6}{6} = 1$ → certain`
        ]
      },
      {
        id: 's2-d', section: 's2', type: 'multi',
        image: SPIN15,
        prompt: m`The pointer of this spinner is spun once. Select **all** the true statements.`,
        options: [
          m`The probability of landing on an odd number is 60%.`,
          m`Landing on an odd number is likely.`,
          m`The probability of landing on 4 is 25%.`,
          m`Landing on a number greater than 5 is impossible.`,
          m`Landing on an even number is as likely as not.`
        ],
        correct: [0, 1, 3],
        hints: [
          m`There are 5 equal sections, so each section is $\frac{1}{5} = 20\%$.`,
          m`Odd numbers: 1, 3, 5. Even numbers: 2, 4.`
        ],
        steps: [
          m`Odd: 3 of 5 → $\frac{3}{5} = 60\%$ → likely ✓ ✓`,
          m`$P(4) = \frac{1}{5} = 20\%$, not 25% ✗`,
          m`No section is greater than 5 → impossible ✓`,
          m`Even: 2 of 5 → $40\%$ → unlikely, not as likely as not ✗`
        ]
      },
      {
        id: 's2-e', section: 's2', type: 'mc',
        prompt: m`The probability that a school bus arrives on time is $0.92$. Which word best describes the likelihood that the bus arrives on time?`,
        options: ['Impossible', 'Unlikely', 'As likely as not', 'Likely', 'Certain'],
        correct: 3,
        hints: [
          m`Compare $0.92$ with 0, $0.5$ and 1.`,
          m`It is close to 1, but not equal to 1.`
        ],
        steps: [
          m`$0.92$ is greater than $0.5$, so the event is more likely than not.`,
          m`It is not exactly 1, so it is not certain.`,
          m`**Answer:** likely`
        ]
      },
      {
        id: 's2-f', section: 's2', type: 'matrix',
        image: SPINMATH,
        prompt: m`The pointer of this spinner is spun once. Describe the likelihood of each event.`,
        columns: LIKELY,
        rows: [
          { label: 'Landing on Z', correct: 0 },
          { label: 'Landing on M', correct: 1 },
          { label: 'Landing on M or A', correct: 2 },
          { label: 'Landing on a letter other than H', correct: 3 },
          { label: 'Landing on a letter in the word MATH', correct: 4 }
        ],
        hints: [
          m`There are 8 equal sections: M, A, T, H, M, A, T, H. Each letter appears twice.`,
          m`Find each probability out of 8.`
        ],
        steps: [
          m`Z: 0 sections → $0$ → impossible`,
          m`M: 2 sections → $\frac{2}{8} = 25\%$ → unlikely`,
          m`M or A: 4 sections → $\frac{4}{8} = 50\%$ → as likely as not`,
          m`Not H: 6 sections → $\frac{6}{8} = 75\%$ → likely`,
          m`Every section is in MATH → $\frac{8}{8} = 1$ → certain`
        ]
      },

      /* ------------------------------------------------------------------ *
       * 3 · Theoretical vs. experimental (Lessons 7-2 and 7-3)
       * ------------------------------------------------------------------ */
      {
        id: 's3-a', section: 's3', type: 'parts',
        image: SPIN14,
        prompt: m`Noah spins this spinner 80 times. The pointer lands on 3 a total of 18 times.`,
        parts: [
          { label: 'A', prompt: m`What is the theoretical probability of landing on 3?`, type: 'number', answer: '25', unit: '%' },
          { label: 'B', prompt: m`What is the experimental probability of landing on 3?`, type: 'number', answer: '22.5', unit: '%' },
          { label: 'C', prompt: m`Compare the two probabilities.`, type: 'mc', options: ['The theoretical probability is greater.', 'The experimental probability is greater.', 'They are equal.'], correct: 0 }
        ],
        hints: [
          m`Theoretical: 1 of 4 equal sections. Experimental: 18 out of 80 spins.`,
          m`To change $\frac{18}{80}$ to a percent, divide: $18 \div 80$.`
        ],
        steps: [
          m`Theoretical: $\frac{1}{4} = 25\%$`,
          m`Experimental: $\frac{18}{80} = 0.225 = 22.5\%$`,
          m`$25\% > 22.5\%$, so the theoretical probability is greater.`,
          m`**Answer:** A) 25% $\;$ B) 22.5% $\;$ C) theoretical is greater`
        ]
      },
      {
        id: 's3-b', section: 's3', type: 'parts',
        prompt: m`Ava flips a fair coin 60 times. It lands heads up 33 times.`,
        parts: [
          { label: 'A', prompt: m`What is the theoretical probability of heads?`, type: 'number', answer: '50', unit: '%' },
          { label: 'B', prompt: m`What is the experimental probability of heads?`, type: 'number', answer: '55', unit: '%' },
          { label: 'C', prompt: m`Compare the two probabilities.`, type: 'mc', options: ['The theoretical probability is greater.', 'The experimental probability is greater.', 'They are equal.'], correct: 1 }
        ],
        hints: [
          m`A coin has 2 equally likely sides.`,
          m`Experimental probability $= \dfrac{\text{times it happened}}{\text{total trials}} = \frac{33}{60}$.`
        ],
        steps: [
          m`Theoretical: $\frac{1}{2} = 50\%$`,
          m`Experimental: $\frac{33}{60} = 0.55 = 55\%$`,
          m`$55\% > 50\%$, so the experimental probability is greater.`
        ]
      },
      {
        id: 's3-c', section: 's3', type: 'parts',
        prompt: m`Sam rolls a number cube 100 times. The table shows the results.`,
        table: { caption: 'Number cube rolls', headers: ['Number', '1', '2', '3', '4', '5', '6'], rows: [['Times rolled', '15', '18', '17', '14', '19', '17']] },
        parts: [
          { label: 'A', prompt: m`What is the theoretical probability of rolling an even number?`, type: 'number', answer: '50', unit: '%' },
          { label: 'B', prompt: m`What is the experimental probability of rolling an even number?`, type: 'number', answer: '49', unit: '%' },
          { label: 'C', prompt: m`Compare the two probabilities.`, type: 'mc', options: ['The theoretical probability is greater.', 'The experimental probability is greater.', 'They are equal.'], correct: 0 }
        ],
        hints: [
          m`Even numbers on a cube: 2, 4, 6. That is 3 of the 6 faces.`,
          m`Add the times rolled for 2, 4 and 6.`
        ],
        steps: [
          m`Theoretical: $\frac{3}{6} = \frac{1}{2} = 50\%$`,
          m`Even rolls: $18 + 14 + 17 = 49$`,
          m`Experimental: $\frac{49}{100} = 49\%$`,
          m`$50\% > 49\%$, so the theoretical probability is greater.`
        ]
      },
      {
        id: 's3-d', section: 's3', type: 'parts',
        image: SPIN15,
        prompt: m`Mia spins this spinner 40 times. The pointer lands on 5 a total of 10 times.`,
        parts: [
          { label: 'A', prompt: m`What is the theoretical probability of landing on 5?`, type: 'number', answer: '20', unit: '%' },
          { label: 'B', prompt: m`What is the experimental probability of landing on 5?`, type: 'number', answer: '25', unit: '%' },
          { label: 'C', prompt: m`Compare the two probabilities.`, type: 'mc', options: ['The theoretical probability is greater.', 'The experimental probability is greater.', 'They are equal.'], correct: 1 }
        ],
        hints: [
          m`The spinner has 5 equal sections.`,
          m`Experimental: $\frac{10}{40}$`
        ],
        steps: [
          m`Theoretical: $\frac{1}{5} = 20\%$`,
          m`Experimental: $\frac{10}{40} = \frac{1}{4} = 25\%$`,
          m`$25\% > 20\%$, so the experimental probability is greater.`
        ]
      },
      {
        id: 's3-e', section: 's3', type: 'parts',
        prompt: m`A bag has 3 red tiles and 2 blue tiles. Leo picks a tile, records the color, and puts it back. He does this 50 times and picks red 27 times.`,
        parts: [
          { label: 'A', prompt: m`What is the theoretical probability of picking red?`, type: 'number', answer: '60', unit: '%' },
          { label: 'B', prompt: m`What is the experimental probability of picking red?`, type: 'number', answer: '54', unit: '%' },
          { label: 'C', prompt: m`Compare the two probabilities.`, type: 'mc', options: ['The theoretical probability is greater.', 'The experimental probability is greater.', 'They are equal.'], correct: 0 }
        ],
        hints: [
          m`There are $3 + 2 = 5$ tiles. 3 are red.`,
          m`Experimental: $\frac{27}{50}$. Multiply the top and bottom by 2 to get a percent.`
        ],
        steps: [
          m`Theoretical: $\frac{3}{5} = 60\%$`,
          m`Experimental: $\frac{27}{50} = \frac{54}{100} = 54\%$`,
          m`$60\% > 54\%$, so the theoretical probability is greater.`
        ]
      },
      {
        id: 's3-f', section: 's3', type: 'mc',
        prompt: m`Jess spins a spinner with 4 equal sections 20 times. She lands on blue 9 times, so her experimental probability is 45%, but the theoretical probability is 25%. What is the **best** explanation?`,
        options: [
          m`Experimental results can differ from theoretical probability, especially with a small number of trials.`,
          m`She must have calculated the theoretical probability wrong.`,
          m`The spinner will land on blue 45% of the time forever.`,
          m`Experimental probability is always greater than theoretical probability.`
        ],
        correct: 0,
        hints: [
          m`Is 20 spins a lot of trials or a few?`,
          m`What usually happens to experimental probability as the number of trials grows?`
        ],
        steps: [
          m`Theoretical: 1 of 4 equal sections $= 25\%$ is correct.`,
          m`20 spins is a small number of trials, so results can be far from 25%.`,
          m`With more spins, the experimental probability would usually get closer to 25%.`,
          m`**Answer:** the first choice`
        ]
      },

      /* ------------------------------------------------------------------ *
       * 4 · Probability models (Lesson 7-4)
       * ------------------------------------------------------------------ */
      {
        id: 's4-a', section: 's4', type: 'parts',
        prompt: m`Ruby picks a marble from a box, records the color, and puts it back. She does this 50 times. Write the probability model as decimals, then make a prediction.`,
        table: { caption: 'Marbles picked', headers: ['Color', 'Green', 'Blue', 'White'], rows: [['Times picked', '21', '17', '12']] },
        parts: [
          { label: 'A', prompt: m`$P(\text{green})$`, type: 'number', answer: '0.42' },
          { label: 'B', prompt: m`$P(\text{blue})$`, type: 'number', answer: '0.34' },
          { label: 'C', prompt: m`$P(\text{white})$`, type: 'number', answer: '0.24' },
          { label: 'D', prompt: m`About how many white marbles should Ruby expect in 300 picks?`, type: 'number', answer: '72', unit: 'white marbles' }
        ],
        hints: [
          m`Each probability is (times picked) ÷ 50.`,
          m`Check: the probabilities in a model add up to 1. For D, multiply $P(\text{white})$ by 300.`
        ],
        steps: [
          m`$P(\text{green}) = \frac{21}{50} = 0.42$`,
          m`$P(\text{blue}) = \frac{17}{50} = 0.34$`,
          m`$P(\text{white}) = \frac{12}{50} = 0.24$ $\quad$ Check: $0.42 + 0.34 + 0.24 = 1$ ✓`,
          m`Prediction: $0.24 \times 300 = 72$ white marbles`
        ]
      },
      {
        id: 's4-b', section: 's4', type: 'parts',
        prompt: m`200 students were asked to name their favorite sport. Write the probability model as decimals, then make a prediction.`,
        table: { caption: 'Favorite sport', headers: ['Sport', 'Soccer', 'Basketball', 'Baseball'], rows: [['Students', '64', '76', '60']] },
        parts: [
          { label: 'A', prompt: m`$P(\text{soccer})$`, type: 'number', answer: '0.32' },
          { label: 'B', prompt: m`$P(\text{basketball})$`, type: 'number', answer: '0.38' },
          { label: 'C', prompt: m`$P(\text{baseball})$`, type: 'number', answer: '0.3' },
          { label: 'D', prompt: m`Predict how many of 450 students would choose basketball.`, type: 'number', answer: '171', unit: 'students' }
        ],
        hints: [
          m`Divide each count by 200.`,
          m`For D, multiply $P(\text{basketball})$ by 450.`
        ],
        steps: [
          m`$P(\text{soccer}) = \frac{64}{200} = 0.32$`,
          m`$P(\text{basketball}) = \frac{76}{200} = 0.38$`,
          m`$P(\text{baseball}) = \frac{60}{200} = 0.30$ $\quad$ Check: $0.32 + 0.38 + 0.30 = 1$ ✓`,
          m`Prediction: $0.38 \times 450 = 171$ students`
        ]
      },
      {
        id: 's4-c', section: 's4', type: 'number',
        prompt: m`A probability model for picking a crayon from a box is shown. What is $P(\text{green})$? Write a decimal.`,
        table: { caption: 'Probability model', headers: ['Color', 'Red', 'Blue', 'Green'], rows: [['Probability', '0.35', '0.4', '?']] },
        answer: '0.25',
        hints: [
          m`The probabilities of all the outcomes in a model add up to 1.`,
          m`Subtract the known probabilities from 1.`
        ],
        steps: [
          m`$0.35 + 0.4 = 0.75$`,
          m`$1 - 0.75 = 0.25$`,
          m`$P(\text{green}) = 0.25$`
        ]
      },
      {
        id: 's4-d', section: 's4', type: 'parts',
        image: SPINMODEL,
        prompt: m`Write the theoretical probability model for one spin as decimals. Then make a prediction.`,
        parts: [
          { label: 'A', prompt: m`$P(1)$`, type: 'number', answer: '0.4' },
          { label: 'B', prompt: m`$P(2)$`, type: 'number', answer: '0.3' },
          { label: 'C', prompt: m`$P(3)$`, type: 'number', answer: '0.2' },
          { label: 'D', prompt: m`$P(4)$`, type: 'number', answer: '0.1' },
          { label: 'E', prompt: m`About how many times should the pointer land on 4 in 150 spins?`, type: 'number', answer: '15', unit: 'times' }
        ],
        hints: [
          m`There are 10 equal sections. Count how many show each number.`,
          m`For E, multiply $P(4)$ by 150.`
        ],
        steps: [
          m`1: 4 sections → $\frac{4}{10} = 0.4$; $\;$ 2: 3 sections → $0.3$`,
          m`3: 2 sections → $0.2$; $\;$ 4: 1 section → $0.1$`,
          m`Check: $0.4 + 0.3 + 0.2 + 0.1 = 1$ ✓`,
          m`Prediction: $0.1 \times 150 = 15$ times`
        ]
      },
      {
        id: 's4-e', section: 's4', type: 'parts',
        prompt: m`A food truck tracked its last 80 orders. Write the probability model as decimals, then make a prediction.`,
        table: { caption: 'Food truck orders', headers: ['Order', 'Tacos', 'Burritos', 'Salads'], rows: [['Orders', '36', '28', '16']] },
        parts: [
          { label: 'A', prompt: m`$P(\text{tacos})$`, type: 'number', answer: '0.45' },
          { label: 'B', prompt: m`$P(\text{burritos})$`, type: 'number', answer: '0.35' },
          { label: 'C', prompt: m`$P(\text{salads})$`, type: 'number', answer: '0.2' },
          { label: 'D', prompt: m`Predict how many of the next 250 orders will be salads.`, type: 'number', answer: '50', unit: 'salads' }
        ],
        hints: [
          m`Divide each number of orders by 80.`,
          m`For D, multiply $P(\text{salads})$ by 250.`
        ],
        steps: [
          m`$P(\text{tacos}) = \frac{36}{80} = 0.45$`,
          m`$P(\text{burritos}) = \frac{28}{80} = 0.35$`,
          m`$P(\text{salads}) = \frac{16}{80} = 0.2$ $\quad$ Check: $0.45 + 0.35 + 0.2 = 1$ ✓`,
          m`Prediction: $0.2 \times 250 = 50$ salads`
        ]
      },
      {
        id: 's4-f', section: 's4', type: 'mc',
        prompt: m`Which list **cannot** be a probability model for picking a card that is red, blue, or yellow?`,
        options: [
          m`$P(\text{red}) = 0.5,\; P(\text{blue}) = 0.3,\; P(\text{yellow}) = 0.3$`,
          m`$P(\text{red}) = 0.2,\; P(\text{blue}) = 0.2,\; P(\text{yellow}) = 0.6$`,
          m`$P(\text{red}) = 0.25,\; P(\text{blue}) = 0.5,\; P(\text{yellow}) = 0.25$`,
          m`$P(\text{red}) = 0.1,\; P(\text{blue}) = 0.7,\; P(\text{yellow}) = 0.2$`
        ],
        correct: 0,
        hints: [
          m`In a probability model, the probabilities of all the outcomes must add up to exactly 1.`,
          m`Add the three numbers in each choice.`
        ],
        steps: [
          m`$0.5 + 0.3 + 0.3 = 1.1$ → more than 1 ✗`,
          m`$0.2 + 0.2 + 0.6 = 1$ ✓, $\;0.25 + 0.5 + 0.25 = 1$ ✓, $\;0.1 + 0.7 + 0.2 = 1$ ✓`,
          m`**Answer:** the first list cannot be a probability model.`
        ]
      },

      /* ------------------------------------------------------------------ *
       * 5 · Sums of two number cubes (Lesson 7-2)
       * ------------------------------------------------------------------ */
      {
        id: 's5-a', section: 's5', type: 'number',
        prompt: m`Two number cubes are rolled. The table shows all 36 possible sums. What is the probability that the sum is 7? Write a fraction.`,
        table: SUMS,
        answer: '1/6',
        hints: [
          m`Count the 7s in the table.`,
          m`$P(\text{sum of } 7) = \dfrac{\text{number of 7s}}{36}$`
        ],
        steps: [
          m`The 7s run along one diagonal: (1, 6), (2, 5), (3, 4), (4, 3), (5, 2), (6, 1) → 6 ways`,
          m`$P(7) = \frac{6}{36}$`,
          m`$\frac{6}{36} = \frac{1}{6}$`
        ]
      },
      {
        id: 's5-b', section: 's5', type: 'number',
        prompt: m`Two number cubes are rolled. What is the probability that the sum is 9? Write a fraction.`,
        answer: '1/9',
        hints: [
          m`There are $6 \times 6 = 36$ possible outcomes.`,
          m`List the pairs that add to 9: start with (3, 6).`
        ],
        steps: [
          m`Pairs with a sum of 9: (3, 6), (4, 5), (5, 4), (6, 3) → 4 ways`,
          m`$P(9) = \frac{4}{36}$`,
          m`$\frac{4}{36} = \frac{1}{9}$`
        ]
      },
      {
        id: 's5-c', section: 's5', type: 'number',
        prompt: m`Two number cubes are rolled. What is the probability that the sum is 4? Write a fraction.`,
        answer: '1/12',
        hints: [
          m`There are 36 possible outcomes.`,
          m`List the pairs that add to 4.`
        ],
        steps: [
          m`Pairs with a sum of 4: (1, 3), (2, 2), (3, 1) → 3 ways`,
          m`$P(4) = \frac{3}{36}$`,
          m`$\frac{3}{36} = \frac{1}{12}$`
        ]
      },
      {
        id: 's5-d', section: 's5', type: 'number',
        prompt: m`Two number cubes are rolled. What is the probability that the sum is 13?`,
        answer: '0',
        hints: [
          m`What is the greatest sum you can roll with two number cubes?`,
          m`An impossible event has a probability of 0.`
        ],
        steps: [
          m`The greatest sum is $6 + 6 = 12$.`,
          m`A sum of 13 cannot happen, so it is impossible.`,
          m`$P(13) = \frac{0}{36} = 0$`
        ]
      },
      {
        id: 's5-e', section: 's5', type: 'number',
        prompt: m`Two number cubes are rolled. What is the probability that the sum is **10 or more**? Write a fraction.`,
        answer: '1/6',
        hints: [
          m`Count the ways to get 10, 11 and 12, then add.`,
          m`10: 3 ways, 11: 2 ways, 12: 1 way.`
        ],
        steps: [
          m`Sum 10: (4, 6), (5, 5), (6, 4) → 3 ways`,
          m`Sum 11: (5, 6), (6, 5) → 2 ways; $\;$ Sum 12: (6, 6) → 1 way`,
          m`$P(10 \text{ or more}) = \frac{3 + 2 + 1}{36} = \frac{6}{36} = \frac{1}{6}$`
        ]
      },
      {
        id: 's5-f', section: 's5', type: 'number',
        prompt: m`Two number cubes are rolled 180 times. How many times would you expect the sum to be 8?`,
        answer: '25', unit: 'times',
        hints: [
          m`First find $P(\text{sum of } 8)$ out of 36.`,
          m`Then multiply that probability by 180.`
        ],
        steps: [
          m`Sum 8: (2, 6), (3, 5), (4, 4), (5, 3), (6, 2) → 5 ways`,
          m`$P(8) = \frac{5}{36}$`,
          m`$\frac{5}{36} \times 180 = 5 \times 5 = 25$ times`
        ]
      }
    ],

    /* ==================================================================== *
     * Twin problems: same skill, new numbers (used for "Try another").
     * ==================================================================== */
    twins: {
      's1-a': {
        type: 'mc',
        prompt: m`Devon rolls a fair number cube 12 times, then 1,200 times. How does the **theoretical** probability of rolling a 2 change?`,
        options: [m`It stays $\frac{1}{6}$.`, m`It gets greater.`, m`It gets smaller.`, m`It becomes $\frac{200}{1{,}200}$ only after 1,200 rolls.`],
        correct: 0,
        hints: [m`The cube still has 6 faces and one 2.`, m`Theoretical probability does not depend on the number of trials.`],
        steps: [m`$P(2) = \frac{1}{6}$ on every roll.`, m`Rolling more does not change the cube, so it **stays** $\frac{1}{6}$.`]
      },
      's1-b': {
        type: 'parts',
        prompt: m`A spinner has 8 equal sections numbered 1 to 8.`,
        parts: [
          { label: 'A', prompt: m`What is the theoretical probability of landing on 8? Write a fraction.`, type: 'number', answer: '1/8' },
          { label: 'B', prompt: m`What is the theoretical probability of landing on 8 on the 400th spin?`, type: 'number', answer: '1/8' },
          { label: 'C', prompt: m`How many 8s should you expect in 400 spins?`, type: 'number', answer: '50', unit: 'times' }
        ],
        hints: [m`One of the 8 sections is an 8.`, m`Multiply the probability by 400.`],
        steps: [m`$P(8) = \frac{1}{8}$ on every spin.`, m`$\frac{1}{8} \times 400 = 50$`, m`**Answer:** A) $\frac{1}{8}$ $\;$ B) $\frac{1}{8}$ $\;$ C) 50 times`]
      },
      's1-c': {
        type: 'multi',
        prompt: m`A fair coin is flipped 10 times, and then 1,000 times. Select **all** the true statements.`,
        options: [
          m`The theoretical probability of tails is $\frac{1}{2}$ on every flip.`,
          m`After 10 flips, there must be exactly 5 tails.`,
          m`After 1,000 flips, the experimental probability of tails will usually be close to $\frac{1}{2}$.`,
          m`The theoretical probability of tails changes after each flip.`,
          m`Getting 7 tails in 10 flips is possible.`
        ],
        correct: [0, 2, 4],
        hints: [m`Theoretical probability comes from the coin itself.`, m`Small numbers of trials can be far from expected.`],
        steps: [m`$P(\text{tails}) = \frac{1}{2}$ every flip ✓; it never changes ✗`, m`10 flips can give 7 tails, so "exactly 5" ✗ and "7 is possible" ✓`, m`Many flips usually give results close to $\frac{1}{2}$ ✓`]
      },
      's1-d': {
        type: 'number',
        prompt: m`A 10-sided solid has equal faces numbered 1 to 10. It is rolled 150 times. How many times would you expect a number **less than 4**?`,
        answer: '45', unit: 'times',
        hints: [m`Numbers less than 4: 1, 2, 3.`, m`Find the probability, then multiply by 150.`],
        steps: [m`$P(\text{less than } 4) = \frac{3}{10}$`, m`$\frac{3}{10} \times 150 = 45$ times`]
      },
      's1-e': {
        type: 'mc',
        prompt: m`A spinner has 3 equal sections: red, blue and green. It lands on red 5 times in a row. What is the probability it lands on red on the next spin?`,
        options: [m`$\frac{1}{3}$`, m`$\frac{1}{6}$`, m`$\frac{5}{6}$`, m`$0$, because red already came up 5 times`],
        correct: 0,
        hints: [m`Earlier spins do not change the spinner.`, m`Red is 1 of 3 equal sections.`],
        steps: [m`The spinner is the same on every spin.`, m`$P(\text{red}) = \frac{1}{3}$`]
      },
      's1-f': {
        type: 'parts',
        prompt: m`A bag has 2 green cubes and 8 yellow cubes. Tia picks a cube, records the color, and puts it back. She does this 150 times.`,
        parts: [
          { label: 'A', prompt: m`What is the theoretical probability of picking green? Write a fraction.`, type: 'number', answer: '1/5' },
          { label: 'B', prompt: m`How many green cubes should Tia expect to pick in 150 tries?`, type: 'number', answer: '30', unit: 'green cubes' }
        ],
        hints: [m`There are $2 + 8 = 10$ cubes.`, m`Multiply the probability by 150.`],
        steps: [m`$P(\text{green}) = \frac{2}{10} = \frac{1}{5}$`, m`$\frac{1}{5} \times 150 = 30$`]
      },
      's2-a': {
        type: 'multi',
        image: SPIN18,
        prompt: m`The pointer of this spinner is spun once. Select **all** the true statements.`,
        options: [
          m`The probability of landing on a number greater than 2 is 75%.`,
          m`Landing on a number greater than 2 is likely.`,
          m`Landing on 0 is unlikely.`,
          m`The probability of landing on an odd number is 50%.`,
          m`Landing on 4 is as likely as not.`
        ],
        correct: [0, 1, 3],
        hints: [m`There are 8 equal sections.`, m`$P = 0$ means impossible, not unlikely.`],
        steps: [m`Greater than 2: 3 to 8 → $\frac{6}{8} = 75\%$ → likely ✓ ✓`, m`No 0 on the spinner → impossible, not unlikely ✗`, m`Odd: 1, 3, 5, 7 → $\frac{4}{8} = 50\%$ ✓`, m`$P(4) = \frac{1}{8}$ → unlikely ✗`]
      },
      's2-b': {
        type: 'multi',
        image: SPINLET,
        prompt: m`The pointer of this spinner is spun once. Select **all** the true statements.`,
        options: [
          m`The probability of landing on B is 20%.`,
          m`Landing on a letter that is not A is unlikely.`,
          m`Landing on D is impossible.`,
          m`The probability of landing on C or D is 20%.`,
          m`Landing on A is certain.`
        ],
        correct: [0, 1, 3],
        hints: [m`There are 10 equal sections: 6 A, 2 B, 1 C, 1 D.`, m`Find each probability out of 10.`],
        steps: [m`B: $\frac{2}{10} = 20\%$ ✓`, m`Not A: $\frac{4}{10} = 40\%$ → unlikely ✓`, m`D has 1 section, so it is possible ✗`, m`C or D: $\frac{2}{10} = 20\%$ ✓; A is $60\%$, not certain ✗`]
      },
      's2-c': {
        type: 'matrix',
        image: SPINEVEN,
        prompt: m`The pointer of this spinner is spun once. Describe the likelihood of each event.`,
        columns: LIKELY,
        rows: [
          { label: 'Landing on a number less than 13', correct: 4 },
          { label: 'Landing on a number greater than 6', correct: 2 },
          { label: 'Landing on 5', correct: 0 },
          { label: 'Landing on a number other than 12', correct: 3 },
          { label: 'Landing on 10', correct: 1 }
        ],
        hints: [m`There are 6 equal sections: 2, 4, 6, 8, 10, 12.`, m`Find each probability out of 6.`],
        steps: [m`Less than 13: $\frac{6}{6}$ → certain; $\;$ greater than 6: 8, 10, 12 → $\frac{3}{6}$ → as likely as not`, m`5: $\frac{0}{6}$ → impossible; $\;$ not 12: $\frac{5}{6}$ → likely; $\;$ 10: $\frac{1}{6}$ → unlikely`]
      },
      's2-d': {
        type: 'multi',
        image: SPIN15,
        prompt: m`The pointer of this spinner is spun once. Select **all** the true statements.`,
        options: [
          m`The probability of landing on a number less than 3 is 40%.`,
          m`Landing on a number less than 3 is unlikely.`,
          m`Landing on 1 is as likely as landing on 5.`,
          m`The probability of landing on a number greater than 1 is 4%.`,
          m`Landing on an even number is certain.`
        ],
        correct: [0, 1, 2],
        hints: [m`Each of the 5 sections is $20\%$.`, m`Count the sections for each event.`],
        steps: [m`Less than 3: 1, 2 → $40\%$ → unlikely ✓ ✓`, m`1 and 5 each have 1 section → equally likely ✓`, m`Greater than 1: 4 sections → $80\%$, not 4% ✗; even is $40\%$, not certain ✗`]
      },
      's2-e': {
        type: 'mc',
        prompt: m`The probability that it will snow tomorrow is $\frac{1}{10}$. Which word best describes the likelihood of snow tomorrow?`,
        options: ['Impossible', 'Unlikely', 'As likely as not', 'Likely', 'Certain'],
        correct: 1,
        hints: [m`$\frac{1}{10} = 0.1$. Compare it with 0, 0.5 and 1.`, m`It is close to 0 but not 0.`],
        steps: [m`$0.1$ is less than $0.5$ but greater than 0.`, m`**Answer:** unlikely`]
      },
      's2-f': {
        type: 'matrix',
        image: SPINMATH,
        prompt: m`The pointer of this spinner is spun once. Describe the likelihood of each event.`,
        columns: LIKELY,
        rows: [
          { label: 'Landing on a vowel (A)', correct: 1 },
          { label: 'Landing on a letter', correct: 4 },
          { label: 'Landing on a letter other than A', correct: 3 },
          { label: 'Landing on T or H', correct: 2 },
          { label: 'Landing on a number', correct: 0 }
        ],
        hints: [m`There are 8 equal sections; each letter appears twice.`, m`Find each probability out of 8.`],
        steps: [m`A: $\frac{2}{8}$ → unlikely; $\;$ a letter: $\frac{8}{8}$ → certain`, m`Not A: $\frac{6}{8}$ → likely; $\;$ T or H: $\frac{4}{8}$ → as likely as not; $\;$ a number: 0 → impossible`]
      },
      's3-a': {
        type: 'parts',
        image: SPIN14,
        prompt: m`Ella spins this spinner 120 times. The pointer lands on 2 a total of 33 times.`,
        parts: [
          { label: 'A', prompt: m`What is the theoretical probability of landing on 2?`, type: 'number', answer: '25', unit: '%' },
          { label: 'B', prompt: m`What is the experimental probability of landing on 2?`, type: 'number', answer: '27.5', unit: '%' },
          { label: 'C', prompt: m`Compare the two probabilities.`, type: 'mc', options: ['The theoretical probability is greater.', 'The experimental probability is greater.', 'They are equal.'], correct: 1 }
        ],
        hints: [m`Theoretical: 1 of 4 sections.`, m`Experimental: $33 \div 120$.`],
        steps: [m`Theoretical: $25\%$`, m`Experimental: $\frac{33}{120} = 0.275 = 27.5\%$`, m`$27.5\% > 25\%$ → experimental is greater`]
      },
      's3-b': {
        type: 'parts',
        prompt: m`Ben flips a fair coin 40 times. It lands tails up 18 times.`,
        parts: [
          { label: 'A', prompt: m`What is the theoretical probability of tails?`, type: 'number', answer: '50', unit: '%' },
          { label: 'B', prompt: m`What is the experimental probability of tails?`, type: 'number', answer: '45', unit: '%' },
          { label: 'C', prompt: m`Compare the two probabilities.`, type: 'mc', options: ['The theoretical probability is greater.', 'The experimental probability is greater.', 'They are equal.'], correct: 0 }
        ],
        hints: [m`A coin has 2 equally likely sides.`, m`Experimental: $\frac{18}{40}$`],
        steps: [m`Theoretical: $50\%$`, m`Experimental: $\frac{18}{40} = 0.45 = 45\%$`, m`$50\% > 45\%$ → theoretical is greater`]
      },
      's3-c': {
        type: 'parts',
        prompt: m`Zoe rolls a number cube 50 times. The table shows the results.`,
        table: { caption: 'Number cube rolls', headers: ['Number', '1', '2', '3', '4', '5', '6'], rows: [['Times rolled', '9', '8', '10', '7', '9', '7']] },
        parts: [
          { label: 'A', prompt: m`What is the theoretical probability of rolling an odd number?`, type: 'number', answer: '50', unit: '%' },
          { label: 'B', prompt: m`What is the experimental probability of rolling an odd number?`, type: 'number', answer: '56', unit: '%' },
          { label: 'C', prompt: m`Compare the two probabilities.`, type: 'mc', options: ['The theoretical probability is greater.', 'The experimental probability is greater.', 'They are equal.'], correct: 1 }
        ],
        hints: [m`Odd numbers: 1, 3, 5 → 3 of 6 faces.`, m`Add the times rolled for 1, 3 and 5.`],
        steps: [m`Theoretical: $\frac{3}{6} = 50\%$`, m`Odd rolls: $9 + 10 + 9 = 28$ → $\frac{28}{50} = 56\%$`, m`$56\% > 50\%$ → experimental is greater`]
      },
      's3-d': {
        type: 'parts',
        image: SPIN15,
        prompt: m`Kai spins this spinner 50 times. The pointer lands on an even number 20 times.`,
        parts: [
          { label: 'A', prompt: m`What is the theoretical probability of landing on an even number?`, type: 'number', answer: '40', unit: '%' },
          { label: 'B', prompt: m`What is the experimental probability of landing on an even number?`, type: 'number', answer: '40', unit: '%' },
          { label: 'C', prompt: m`Compare the two probabilities.`, type: 'mc', options: ['The theoretical probability is greater.', 'The experimental probability is greater.', 'They are equal.'], correct: 2 }
        ],
        hints: [m`Even numbers on the spinner: 2 and 4.`, m`Experimental: $\frac{20}{50}$`],
        steps: [m`Theoretical: $\frac{2}{5} = 40\%$`, m`Experimental: $\frac{20}{50} = 40\%$`, m`They are equal.`]
      },
      's3-e': {
        type: 'parts',
        prompt: m`A bag has 1 green tile and 3 white tiles. Ivy picks a tile, records the color, and puts it back. She does this 60 times and picks green 18 times.`,
        parts: [
          { label: 'A', prompt: m`What is the theoretical probability of picking green?`, type: 'number', answer: '25', unit: '%' },
          { label: 'B', prompt: m`What is the experimental probability of picking green?`, type: 'number', answer: '30', unit: '%' },
          { label: 'C', prompt: m`Compare the two probabilities.`, type: 'mc', options: ['The theoretical probability is greater.', 'The experimental probability is greater.', 'They are equal.'], correct: 1 }
        ],
        hints: [m`There are 4 tiles; 1 is green.`, m`Experimental: $\frac{18}{60}$`],
        steps: [m`Theoretical: $\frac{1}{4} = 25\%$`, m`Experimental: $\frac{18}{60} = 0.3 = 30\%$`, m`$30\% > 25\%$ → experimental is greater`]
      },
      's3-f': {
        type: 'mc',
        prompt: m`The theoretical probability of rolling a 6 on a number cube is about 17%. Carlos rolls a cube 12 times and gets three 6s, or 25%. What should happen if he rolls the cube 1,200 times?`,
        options: [
          m`The experimental probability will most likely get closer to about 17%.`,
          m`The experimental probability will stay at exactly 25%.`,
          m`The theoretical probability will change to 25%.`,
          m`He will never roll a 6 again.`
        ],
        correct: 0,
        hints: [m`What happens to experimental results with many more trials?`, m`The theoretical probability does not change.`],
        steps: [m`12 rolls is a small number of trials.`, m`With many more rolls, the experimental probability usually gets closer to the theoretical probability, about 17%.`]
      },
      's4-a': {
        type: 'parts',
        prompt: m`Eli picks a card from a deck, records the shape, and puts it back. He does this 40 times. Write the probability model as decimals, then make a prediction.`,
        table: { caption: 'Cards picked', headers: ['Shape', 'Star', 'Moon', 'Sun'], rows: [['Times picked', '14', '16', '10']] },
        parts: [
          { label: 'A', prompt: m`$P(\text{star})$`, type: 'number', answer: '0.35' },
          { label: 'B', prompt: m`$P(\text{moon})$`, type: 'number', answer: '0.4' },
          { label: 'C', prompt: m`$P(\text{sun})$`, type: 'number', answer: '0.25' },
          { label: 'D', prompt: m`About how many suns should Eli expect in 200 picks?`, type: 'number', answer: '50', unit: 'suns' }
        ],
        hints: [m`Divide each count by 40.`, m`For D, multiply $P(\text{sun})$ by 200.`],
        steps: [m`$\frac{14}{40} = 0.35$, $\;\frac{16}{40} = 0.4$, $\;\frac{10}{40} = 0.25$`, m`Check: $0.35 + 0.4 + 0.25 = 1$ ✓`, m`$0.25 \times 200 = 50$ suns`]
      },
      's4-b': {
        type: 'parts',
        prompt: m`250 people were asked their favorite season. Write the probability model as decimals, then make a prediction.`,
        table: { caption: 'Favorite season', headers: ['Season', 'Summer', 'Fall', 'Other'], rows: [['People', '110', '85', '55']] },
        parts: [
          { label: 'A', prompt: m`$P(\text{summer})$`, type: 'number', answer: '0.44' },
          { label: 'B', prompt: m`$P(\text{fall})$`, type: 'number', answer: '0.34' },
          { label: 'C', prompt: m`$P(\text{other})$`, type: 'number', answer: '0.22' },
          { label: 'D', prompt: m`Predict how many of 600 people would choose fall.`, type: 'number', answer: '204', unit: 'people' }
        ],
        hints: [m`Divide each count by 250.`, m`For D, multiply $P(\text{fall})$ by 600.`],
        steps: [m`$\frac{110}{250} = 0.44$, $\;\frac{85}{250} = 0.34$, $\;\frac{55}{250} = 0.22$`, m`Check: $0.44 + 0.34 + 0.22 = 1$ ✓`, m`$0.34 \times 600 = 204$ people`]
      },
      's4-c': {
        type: 'number',
        prompt: m`A probability model for a spinner is shown. What is $P(\text{C})$? Write a decimal.`,
        table: { caption: 'Probability model', headers: ['Outcome', 'A', 'B', 'C', 'D'], rows: [['Probability', '0.3', '0.15', '?', '0.4']] },
        answer: '0.15',
        hints: [m`All the probabilities add up to 1.`, m`Add the known ones, then subtract from 1.`],
        steps: [m`$0.3 + 0.15 + 0.4 = 0.85$`, m`$1 - 0.85 = 0.15$`]
      },
      's4-d': {
        type: 'parts',
        image: SPINMODEL,
        prompt: m`Use the spinner to answer each question.`,
        parts: [
          { label: 'A', prompt: m`$P(\text{1 or 2})$ as a decimal`, type: 'number', answer: '0.7' },
          { label: 'B', prompt: m`$P(\text{not } 1)$ as a decimal`, type: 'number', answer: '0.6' },
          { label: 'C', prompt: m`About how many times should the pointer land on 3 in 80 spins?`, type: 'number', answer: '16', unit: 'times' }
        ],
        hints: [m`4 sections show 1, 3 show 2, 2 show 3, 1 shows 4.`, m`$P(3) = 0.2$`],
        steps: [m`1 or 2: $\frac{4 + 3}{10} = 0.7$`, m`Not 1: $\frac{6}{10} = 0.6$`, m`$0.2 \times 80 = 16$ times`]
      },
      's4-e': {
        type: 'parts',
        prompt: m`A smoothie shop tracked its last 60 orders. Write the probability model as decimals, then make a prediction.`,
        table: { caption: 'Smoothie orders', headers: ['Flavor', 'Berry', 'Mango', 'Banana'], rows: [['Orders', '27', '21', '12']] },
        parts: [
          { label: 'A', prompt: m`$P(\text{berry})$`, type: 'number', answer: '0.45' },
          { label: 'B', prompt: m`$P(\text{mango})$`, type: 'number', answer: '0.35' },
          { label: 'C', prompt: m`$P(\text{banana})$`, type: 'number', answer: '0.2' },
          { label: 'D', prompt: m`Predict how many of the next 300 orders will be mango.`, type: 'number', answer: '105', unit: 'orders' }
        ],
        hints: [m`Divide each count by 60.`, m`For D, multiply $P(\text{mango})$ by 300.`],
        steps: [m`$\frac{27}{60} = 0.45$, $\;\frac{21}{60} = 0.35$, $\;\frac{12}{60} = 0.2$`, m`Check: $0.45 + 0.35 + 0.2 = 1$ ✓`, m`$0.35 \times 300 = 105$ orders`]
      },
      's4-f': {
        type: 'mc',
        prompt: m`Which list **can** be a probability model for spinning A, B, or C?`,
        options: [
          m`$P(A) = 0.4,\; P(B) = 0.4,\; P(C) = 0.4$`,
          m`$P(A) = 0.5,\; P(B) = 0.25,\; P(C) = 0.25$`,
          m`$P(A) = 0.6,\; P(B) = 0.3,\; P(C) = 0.3$`,
          m`$P(A) = 0.2,\; P(B) = 0.3,\; P(C) = 0.4$`
        ],
        correct: 1,
        hints: [m`The probabilities must add up to exactly 1.`, m`Add each list.`],
        steps: [m`$1.2$ ✗, $\;1$ ✓, $\;1.2$ ✗, $\;0.9$ ✗`, m`**Answer:** $P(A) = 0.5,\; P(B) = 0.25,\; P(C) = 0.25$`]
      },
      's5-a': {
        type: 'number',
        prompt: m`Two number cubes are rolled. The table shows all 36 possible sums. What is the probability that the sum is 6? Write a fraction.`,
        table: SUMS,
        answer: '5/36',
        hints: [m`Count the 6s in the table.`, m`Write the count over 36.`],
        steps: [m`Sum 6: (1, 5), (2, 4), (3, 3), (4, 2), (5, 1) → 5 ways`, m`$P(6) = \frac{5}{36}$`]
      },
      's5-b': {
        type: 'number',
        prompt: m`Two number cubes are rolled. What is the probability that the sum is 3? Write a fraction.`,
        answer: '1/18',
        hints: [m`There are 36 possible outcomes.`, m`List the pairs that add to 3.`],
        steps: [m`Sum 3: (1, 2), (2, 1) → 2 ways`, m`$P(3) = \frac{2}{36} = \frac{1}{18}$`]
      },
      's5-c': {
        type: 'number',
        prompt: m`Two number cubes are rolled. What is the probability that the sum is 5? Write a fraction.`,
        answer: '1/9',
        hints: [m`There are 36 possible outcomes.`, m`List the pairs that add to 5.`],
        steps: [m`Sum 5: (1, 4), (2, 3), (3, 2), (4, 1) → 4 ways`, m`$P(5) = \frac{4}{36} = \frac{1}{9}$`]
      },
      's5-d': {
        type: 'number',
        prompt: m`Two number cubes are rolled. What is the probability that the sum is 1?`,
        answer: '0',
        hints: [m`What is the least sum you can roll?`, m`An impossible event has probability 0.`],
        steps: [m`The least sum is $1 + 1 = 2$.`, m`A sum of 1 is impossible, so $P(1) = 0$.`]
      },
      's5-e': {
        type: 'number',
        prompt: m`Two number cubes are rolled. What is the probability that the sum is **less than 5**? Write a fraction.`,
        answer: '1/6',
        hints: [m`Count the ways to get 2, 3 and 4.`, m`2: 1 way, 3: 2 ways, 4: 3 ways.`],
        steps: [m`$1 + 2 + 3 = 6$ ways`, m`$P(\text{less than } 5) = \frac{6}{36} = \frac{1}{6}$`]
      },
      's5-f': {
        type: 'number',
        prompt: m`Two number cubes are rolled 360 times. How many times would you expect the sum to be 5?`,
        answer: '40', unit: 'times',
        hints: [m`$P(\text{sum of } 5) = \frac{4}{36}$`, m`Multiply by 360.`],
        steps: [m`Sum 5: (1, 4), (2, 3), (3, 2), (4, 1) → $\frac{4}{36} = \frac{1}{9}$`, m`$\frac{1}{9} \times 360 = 40$ times`]
      }
    }
  });
})();
