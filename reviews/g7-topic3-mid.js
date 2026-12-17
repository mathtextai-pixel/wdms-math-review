/*
 * Grade 7 · Topic 3 Mid-Topic Quiz Review — Percents and Proportions (Lessons 3-1 to 3-3)
 *
 * The sections follow the question types on the Topic 3 Mid-Topic Assessment, in quiz order.
 * The problems come from Lessons 3-1 to 3-3 (not from the quiz itself).
 * Percent bar pictures are in assets/img/g7-topic3-mid/ (made by a small script, so they are exact).
 *
 * Text rules:  $...$ is math,  \$ is a dollar sign,  **bold**,  a blank line starts a new paragraph.
 */
(function () {
  var m = String.raw;
  var img = function (name, alt) { return { src: 'assets/img/g7-topic3-mid/' + name + '.svg', alt: alt }; };

  WDMS.registerReview({
    id: 'g7-topic3-mid',
    grade: 7,
    assessment: 'quiz',
    learning: true,
    title: 'Topic 3 Mid-Topic Quiz Review',
    subtitle: 'Percents, Proportions, and the Percent Equation',

    sections: [
      { id: 's1', title: 'Percent words', lesson: '3-2', blurb: 'Part, whole, percent, and the constant of proportionality.' },
      { id: 's2', title: 'Compare after a percent increase', lesson: '3-1', blurb: 'Find each new amount, then compare.' },
      { id: 's3', title: 'A percent of a group or a count', lesson: '3-1 and 3-3', blurb: 'Find the percent of the group, then compare it to the count.' },
      { id: 's4', title: 'Percents greater than 100%', lesson: '3-1', blurb: 'More than 100% means more than the whole.' },
      { id: 's5', title: 'Match a situation to a percent', lesson: '3-2', blurb: 'Write the part over the whole, then change it to a percent.' },
      { id: 's6', title: 'Find the whole', lesson: '3-2 and 3-3', blurb: 'Use a proportion or the percent equation.' }
    ],

    problems: [
      /* ------------------------------------------------------------------ *
       * 1 · Percent words (Lesson 3-2)
       * ------------------------------------------------------------------ */
      {
        id: 's1-a', section: 's1', type: 'parts',
        prompt: m`Complete each sentence.`,
        parts: [
          { label: 'A', prompt: m`A percent compares a part to the ______.`, type: 'word', accept: ['whole', 'the whole'] },
          { label: 'B', prompt: m`In the equation $\text{part} = \text{percent} \times \text{whole}$, the percent is the constant of ______.`, type: 'word', accept: ['proportionality'] }
        ],
        hints: [
          m`A percent is "out of 100": the part out of the whole.`,
          m`In $y = kx$, the number $k$ has a special name.`
        ],
        steps: [
          m`A percent tells what part of the **whole** you have, out of 100.`,
          m`$\text{part} = \text{percent} \times \text{whole}$ has the form $y = kx$, so the percent is the **constant of proportionality**.`,
          m`**Answer:** A) whole $\;$ B) proportionality`
        ]
      },
      {
        id: 's1-b', section: 's1', type: 'mc',
        prompt: m`Which proportion can be used to find 35% of 60?`,
        options: [m`$\dfrac{p}{60} = \dfrac{35}{100}$`, m`$\dfrac{60}{p} = \dfrac{35}{100}$`, m`$\dfrac{p}{35} = \dfrac{60}{100}$`, m`$\dfrac{p}{100} = \dfrac{60}{35}$`],
        correct: 0,
        hints: [
          m`Set it up as $\dfrac{\text{part}}{\text{whole}} = \dfrac{\text{percent}}{100}$.`,
          m`60 is the whole. The part is unknown.`
        ],
        steps: [
          m`$\dfrac{\text{part}}{\text{whole}} = \dfrac{\text{percent}}{100}$`,
          m`The part is $p$ and the whole is 60: $\dfrac{p}{60} = \dfrac{35}{100}$`,
          m`(It gives $p = 21$.)`,
          m`**Answer:** $\dfrac{p}{60} = \dfrac{35}{100}$`
        ]
      },
      {
        id: 's1-c', section: 's1', type: 'multi',
        prompt: m`Select **all** the true statements.`,
        options: [
          m`300% of a number is greater than the number.`,
          m`$\frac{1}{2}\%$ is the same as 50%.`,
          m`$0.6\% = 0.006$`,
          m`A percent can be greater than 100%.`,
          m`Any percent of a number is less than the number.`
        ],
        correct: [0, 2, 3],
        hints: [
          m`100% of a number is the number itself.`,
          m`To change a percent to a decimal, divide by 100.`
        ],
        steps: [
          m`300% is 3 times the number, so it is greater. ✓`,
          m`$\frac{1}{2}\% = 0.5\% = 0.005$, not 50%. ✗`,
          m`$0.6 \div 100 = 0.006$ ✓ $\;$ Percents like 150% are greater than 100%. ✓`,
          m`150% of 10 is 15, which is greater than 10. ✗`,
          m`**Answer:** the first, third, and fourth statements`
        ]
      },
      {
        id: 's1-d', section: 's1', type: 'matrix',
        prompt: m`18 of the 24 students in a class ride the bus. That is 75% of the class.

Is each number the part, the whole, or the percent?`,
        columns: ['Part', 'Whole', 'Percent'],
        rows: [
          { label: '18', correct: 0 },
          { label: '24', correct: 1 },
          { label: '75', correct: 2 }
        ],
        hints: [
          m`The whole is the full group: all the students in the class.`,
          m`The part is some of the group.`
        ],
        steps: [
          m`All the students: 24 is the **whole**.`,
          m`The bus riders: 18 is the **part**. 75 is the **percent**.`,
          m`Check: $\dfrac{18}{24} = 0.75 = 75\%$`
        ]
      },
      {
        id: 's1-e', section: 's1', type: 'mc',
        prompt: m`The equation $y = 0.08x$ gives the sales tax $y$ on a price of $x$ dollars. What is the tax rate?`,
        options: ['0.08%', '8%', '80%', '0.8%'],
        correct: 1,
        hints: [
          m`The constant of proportionality is 0.08.`,
          m`To change a decimal to a percent, multiply by 100.`
        ],
        steps: [
          m`The constant of proportionality is $k = 0.08$.`,
          m`$0.08 \times 100 = 8$, so the rate is 8%.`,
          m`**Answer:** 8%`
        ]
      },

      /* ------------------------------------------------------------------ *
       * 2 · Compare after a percent increase (Lesson 3-1)
       * ------------------------------------------------------------------ */
      {
        id: 's2-a', section: 's2', type: 'parts',
        prompt: m`Mia has 8 feet of rope. She buys 25% more. Leo has 6 feet of rope. He buys 50% more.`,
        parts: [
          { label: 'A', prompt: 'Who has more rope now?', type: 'mc', options: ['Mia', 'Leo', 'They have the same amount.'], correct: 0 },
          { label: 'B', prompt: 'How much more?', type: 'number', answer: '1', unit: 'ft' }
        ],
        hints: [
          m`Mia: $8 + 25\%$ of 8. You can also find 125% of 8.`,
          m`Leo: $6 + 50\%$ of 6, or 150% of 6.`
        ],
        steps: [
          m`Mia: $0.25 \times 8 = 2$, so $8 + 2 = 10$ ft.`,
          m`Leo: $0.50 \times 6 = 3$, so $6 + 3 = 9$ ft.`,
          m`$10 - 9 = 1$`,
          m`**Answer:** A) Mia $\;$ B) 1 ft more`
        ]
      },
      {
        id: 's2-b', section: 's2', type: 'parts',
        prompt: m`Plant A is 12 cm tall. It grows 50% taller. Plant B is 15 cm tall. It grows 10% taller.`,
        parts: [
          { label: 'A', prompt: 'Which plant is taller now?', type: 'mc', options: ['Plant A', 'Plant B', 'They are the same height.'], correct: 0 },
          { label: 'B', prompt: 'How much taller?', type: 'number', answer: '1.5', unit: 'cm' }
        ],
        hints: [
          m`Plant A: find 150% of 12.`,
          m`Plant B: find 110% of 15.`
        ],
        steps: [
          m`Plant A: $1.5 \times 12 = 18$ cm`,
          m`Plant B: $1.1 \times 15 = 16.5$ cm`,
          m`$18 - 16.5 = 1.5$`,
          m`**Answer:** A) Plant A $\;$ B) 1.5 cm taller`
        ]
      },
      {
        id: 's2-c', section: 's2', type: 'parts',
        prompt: m`Bag A has 20 ounces of trail mix and comes with 30% more free. Bag B has 24 ounces and comes with 10% more free.`,
        parts: [
          { label: 'A', prompt: 'Which bag has more trail mix in all?', type: 'mc', options: ['Bag A', 'Bag B', 'They have the same amount.'], correct: 1 },
          { label: 'B', prompt: 'How much more?', type: 'number', answer: '0.4', unit: 'oz' }
        ],
        hints: [
          m`Bag A: $20 + 0.30 \times 20$`,
          m`Bag B: $24 + 0.10 \times 24$`
        ],
        steps: [
          m`Bag A: $0.30 \times 20 = 6$, so $20 + 6 = 26$ oz.`,
          m`Bag B: $0.10 \times 24 = 2.4$, so $24 + 2.4 = 26.4$ oz.`,
          m`$26.4 - 26 = 0.4$`,
          m`**Answer:** A) Bag B $\;$ B) 0.4 oz more`
        ]
      },
      {
        id: 's2-d', section: 's2', type: 'number',
        prompt: m`Ana saves \$50. Then she adds 40% more. Ben saves \$60. Then he adds 20% more. How much more money does Ben have than Ana?`,
        answer: '2', prefix: '$',
        hints: [
          m`Ana: 140% of \$50. Ben: 120% of \$60.`,
          m`Subtract the smaller amount from the larger.`
        ],
        steps: [
          m`Ana: $1.4 \times 50 = 70$, so \$70.`,
          m`Ben: $1.2 \times 60 = 72$, so \$72.`,
          m`$72 - 70 = 2$`,
          m`**Answer:** \$2`
        ]
      },
      {
        id: 's2-e', section: 's2', type: 'parts',
        prompt: m`A 64-ounce bottle of juice has a "25% more" label. A 72-ounce bottle has a "12.5% more" label. Each label tells how much extra juice is added.`,
        parts: [
          { label: 'A', prompt: 'Which bottle holds more juice?', type: 'mc', options: ['The 64-ounce bottle', 'The 72-ounce bottle', 'They hold the same amount.'], correct: 1 },
          { label: 'B', prompt: 'How much more?', type: 'number', answer: '1', unit: 'oz' }
        ],
        hints: [
          m`$64 + 0.25 \times 64$`,
          m`$72 + 0.125 \times 72$`
        ],
        steps: [
          m`$0.25 \times 64 = 16$, so $64 + 16 = 80$ oz.`,
          m`$0.125 \times 72 = 9$, so $72 + 9 = 81$ oz.`,
          m`$81 - 80 = 1$`,
          m`**Answer:** A) the 72-ounce bottle $\;$ B) 1 oz more`
        ]
      },

      /* ------------------------------------------------------------------ *
       * 3 · A percent of a group or a count (Lessons 3-1 and 3-3)
       * ------------------------------------------------------------------ */
      {
        id: 's3-a', section: 's3', type: 'parts',
        prompt: m`A class library has 150 books. 30% of them are mysteries. A shelf in the hallway holds 40 mysteries.`,
        parts: [
          { label: 'A', prompt: 'How many mysteries are in the class library?', type: 'number', answer: '45', unit: 'books' },
          { label: 'B', prompt: 'Which statement is true?', type: 'mc', options: ['The class library has 5 more mysteries.', 'The hallway shelf has 5 more mysteries.', 'The class library has 10 more mysteries.', 'They have the same number of mysteries.'], correct: 0 }
        ],
        hints: [
          m`$\text{part} = 0.30 \times 150$`,
          m`Compare your answer to 40.`
        ],
        steps: [
          m`$0.30 \times 150 = 45$ mysteries`,
          m`$45 - 40 = 5$, so the class library has 5 more.`,
          m`**Answer:** A) 45 $\;$ B) The class library has 5 more mysteries.`
        ]
      },
      {
        id: 's3-b', section: 's3', type: 'parts',
        prompt: m`Box A has 80 crayons, and 15% of them are red. Box B has 10 red crayons.`,
        parts: [
          { label: 'A', prompt: 'How many red crayons are in Box A?', type: 'number', answer: '12', unit: 'crayons' },
          { label: 'B', prompt: 'How many more red crayons are in Box A than in Box B?', type: 'number', answer: '2', unit: 'crayons' }
        ],
        hints: [
          m`$0.15 \times 80$`,
          m`Then subtract 10.`
        ],
        steps: [
          m`$0.15 \times 80 = 12$ red crayons`,
          m`$12 - 10 = 2$`,
          m`**Answer:** A) 12 $\;$ B) 2 more`
        ]
      },
      {
        id: 's3-c', section: 's3', type: 'parts',
        prompt: m`At Friday's game, 250 tickets were sold and 12% were student tickets. At Saturday's game, 34 student tickets were sold.`,
        parts: [
          { label: 'A', prompt: 'Which game sold more student tickets?', type: 'mc', options: ['Friday', 'Saturday', 'They sold the same number.'], correct: 1 },
          { label: 'B', prompt: 'How many more?', type: 'number', answer: '4', unit: 'tickets' }
        ],
        hints: [
          m`Friday: $0.12 \times 250$`,
          m`Compare with Saturday's 34.`
        ],
        steps: [
          m`Friday: $0.12 \times 250 = 30$ student tickets`,
          m`Saturday: 34. $\;34 - 30 = 4$`,
          m`**Answer:** A) Saturday $\;$ B) 4 more`
        ]
      },
      {
        id: 's3-d', section: 's3', type: 'number',
        prompt: m`Bakery A made 120 muffins, and 35% were blueberry. Bakery B made 45 blueberry muffins. How many more blueberry muffins did Bakery B make than Bakery A?`,
        answer: '3', unit: 'muffins',
        hints: [
          m`Bakery A: $0.35 \times 120$`,
          m`Subtract that from 45.`
        ],
        steps: [
          m`Bakery A: $0.35 \times 120 = 42$ blueberry muffins`,
          m`$45 - 42 = 3$`,
          m`**Answer:** 3 more muffins`
        ]
      },
      {
        id: 's3-e', section: 's3', type: 'mc',
        prompt: m`Garden A has 60 flowers, and 45% of them are tulips. Garden B has 25 tulips. Which statement is true?`,
        options: [
          'Garden A has 2 more tulips than Garden B.',
          'Garden B has 2 more tulips than Garden A.',
          'Garden A has 20 more tulips than Garden B.',
          'Both gardens have the same number of tulips.'
        ],
        correct: 0,
        hints: [
          m`Find 45% of 60.`,
          m`Compare the result with 25.`
        ],
        steps: [
          m`$0.45 \times 60 = 27$ tulips in Garden A`,
          m`$27 - 25 = 2$, so Garden A has 2 more.`,
          m`**Answer:** Garden A has 2 more tulips than Garden B.`
        ]
      },

      /* ------------------------------------------------------------------ *
       * 4 · Percents greater than 100% (Lesson 3-1)
       * ------------------------------------------------------------------ */
      {
        id: 's4-a', section: 's4', type: 'parts',
        prompt: m`A shop pays \$40 for a lamp. It sells the lamp for 160% of what it paid.`,
        parts: [
          { label: 'A', prompt: 'What is the selling price?', type: 'number', answer: '64', prefix: '$' },
          { label: 'B', prompt: 'How much profit does the shop make?', type: 'number', answer: '24', prefix: '$' }
        ],
        hints: [
          m`$160\% = 1.6$. Multiply $1.6 \times 40$.`,
          m`Profit = selling price $-$ what the shop paid.`
        ],
        steps: [
          m`Selling price: $1.6 \times 40 = 64$, so \$64.`,
          m`Profit: $64 - 40 = 24$, so \$24.`,
          m`**Answer:** A) \$64 $\;$ B) \$24`
        ]
      },
      {
        id: 's4-b', section: 's4', type: 'number',
        prompt: m`A store pays \$120 for a jacket. It charges 135% of what it paid. How much profit does the store make?`,
        answer: '42', prefix: '$',
        hints: [
          m`Find 135% of \$120 first.`,
          m`Or: the profit is the extra 35% of \$120.`
        ],
        steps: [
          m`Price: $1.35 \times 120 = 162$, so \$162.`,
          m`Profit: $162 - 120 = 42$`,
          m`(Same as $0.35 \times 120 = 42$.)`,
          m`**Answer:** \$42`
        ]
      },
      {
        id: 's4-c', section: 's4', type: 'number',
        prompt: m`A puppy weighed 8 pounds. Now it weighs 250% of that. How much does it weigh now?`,
        answer: '20', unit: 'lb',
        hints: [
          m`$250\% = 2.5$`,
          m`Multiply $2.5 \times 8$.`
        ],
        steps: [
          m`$250\% = 2.5$`,
          m`$2.5 \times 8 = 20$`,
          m`**Answer:** 20 pounds`
        ]
      },
      {
        id: 's4-d', section: 's4', type: 'parts',
        prompt: m`A town had 2,400 people. Now its population is 115% of that.`,
        parts: [
          { label: 'A', prompt: 'How many people live there now?', type: 'number', answer: '2760', unit: 'people' },
          { label: 'B', prompt: 'How many more people is that?', type: 'number', answer: '360', unit: 'people' }
        ],
        hints: [
          m`$115\% = 1.15$`,
          m`The increase is the extra 15%.`
        ],
        steps: [
          m`$1.15 \times 2{,}400 = 2{,}760$ people`,
          m`$2{,}760 - 2{,}400 = 360$ more people`,
          m`**Answer:** A) 2,760 $\;$ B) 360`
        ]
      },
      {
        id: 's4-e', section: 's4', type: 'mc',
        prompt: m`Kai planned to spend 6 hours on a model. It took him 150% of the time he planned. How long did it take?`,
        options: ['4 hours', '9 hours', '7.5 hours', '15 hours'],
        correct: 1,
        hints: [
          m`150% is more than 100%, so the answer is more than 6 hours.`,
          m`$1.5 \times 6$`
        ],
        steps: [
          m`$150\% = 1.5$`,
          m`$1.5 \times 6 = 9$`,
          m`**Answer:** 9 hours`
        ]
      },

      /* ------------------------------------------------------------------ *
       * 5 · Match a situation to a percent (Lesson 3-2)
       * ------------------------------------------------------------------ */
      {
        id: 's5-a', section: 's5', type: 'parts',
        prompt: m`Choose the percent that matches each situation.`,
        parts: [
          { label: 'A', prompt: m`Answered 18 of 20 questions right`, type: 'mc', options: ['25%', '60%', m`$66\frac{2}{3}\%$`, '90%'], correct: 3 },
          { label: 'B', prompt: m`10 of the 40 students walk to school`, type: 'mc', options: ['25%', '60%', m`$66\frac{2}{3}\%$`, '90%'], correct: 0 },
          { label: 'C', prompt: m`40 of 60 seats are full`, type: 'mc', options: ['25%', '60%', m`$66\frac{2}{3}\%$`, '90%'], correct: 2 },
          { label: 'D', prompt: m`Made 3 of 5 free throws`, type: 'mc', options: ['25%', '60%', m`$66\frac{2}{3}\%$`, '90%'], correct: 1 }
        ],
        hints: [
          m`Write each one as $\dfrac{\text{part}}{\text{whole}}$, then change it to a percent.`,
          m`$\dfrac{40}{60} = \dfrac{2}{3}$`
        ],
        steps: [
          m`$\dfrac{18}{20} = \dfrac{90}{100} = 90\%$ $\;$ $\dfrac{10}{40} = \dfrac{1}{4} = 25\%$`,
          m`$\dfrac{40}{60} = \dfrac{2}{3} = 66\frac{2}{3}\%$ $\;$ $\dfrac{3}{5} = \dfrac{60}{100} = 60\%$`
        ]
      },
      {
        id: 's5-b', section: 's5', type: 'parts',
        prompt: m`Choose the percent that matches each situation.`,
        parts: [
          { label: 'A', prompt: m`Saved \$8 on a \$40 shirt`, type: 'mc', options: ['12.5%', '20%', '40%', '80%'], correct: 1 },
          { label: 'B', prompt: m`1 of 8 slices of pizza was eaten`, type: 'mc', options: ['12.5%', '20%', '40%', '80%'], correct: 0 },
          { label: 'C', prompt: m`24 of 30 days were sunny`, type: 'mc', options: ['12.5%', '20%', '40%', '80%'], correct: 3 },
          { label: 'D', prompt: m`14 of 35 marbles are blue`, type: 'mc', options: ['12.5%', '20%', '40%', '80%'], correct: 2 }
        ],
        hints: [
          m`Percent = part $\div$ whole $\times 100$.`,
          m`$1 \div 8 = 0.125$`
        ],
        steps: [
          m`$8 \div 40 = 0.2 = 20\%$ $\;$ $1 \div 8 = 0.125 = 12.5\%$`,
          m`$24 \div 30 = 0.8 = 80\%$ $\;$ $14 \div 35 = 0.4 = 40\%$`
        ]
      },
      {
        id: 's5-c', section: 's5', type: 'number',
        prompt: m`Jay's team won 27 of its 45 games. What percent of its games did the team win?`,
        answer: '60', unit: '%',
        hints: [
          m`$\dfrac{27}{45} = \dfrac{n}{100}$`,
          m`Simplify $\dfrac{27}{45}$ first.`
        ],
        steps: [
          m`$\dfrac{27}{45} = \dfrac{3}{5}$`,
          m`$\dfrac{3}{5} = \dfrac{60}{100} = 60\%$`,
          m`**Answer:** 60%`
        ]
      },
      {
        id: 's5-d', section: 's5', type: 'number',
        prompt: m`A \$25 game is on sale for \$4.50 off. What percent of the price is saved?`,
        answer: '18', unit: '%',
        hints: [
          m`The part is the savings. The whole is the full price.`,
          m`$4.50 \div 25$`
        ],
        steps: [
          m`$\dfrac{4.50}{25} = 0.18$`,
          m`$0.18 = 18\%$`,
          m`**Answer:** 18%`
        ]
      },
      {
        id: 's5-e', section: 's5', type: 'number',
        prompt: m`7 of the 8 students in a club are in seventh grade. What percent are in seventh grade?`,
        answer: '87.5', unit: '%',
        hints: [
          m`$7 \div 8$`,
          m`Multiply the decimal by 100.`
        ],
        steps: [
          m`$7 \div 8 = 0.875$`,
          m`$0.875 = 87.5\%$`,
          m`**Answer:** 87.5%`
        ]
      },

      /* ------------------------------------------------------------------ *
       * 6 · Find the whole (Lessons 3-2 and 3-3)
       * ------------------------------------------------------------------ */
      {
        id: 's6-a', section: 's6', type: 'mc',
        prompt: m`72 is 60% of a number. Which proportion and answer are correct?`,
        options: [
          m`$\dfrac{72}{x} = \dfrac{60}{100}$, so $x = 120$`,
          m`$\dfrac{x}{72} = \dfrac{60}{100}$, so $x = 43.2$`,
          m`$\dfrac{60}{x} = \dfrac{72}{100}$, so $x = 83\frac{1}{3}$`,
          m`$\dfrac{72}{100} = \dfrac{x}{60}$, so $x = 43.2$`
        ],
        correct: 0,
        hints: [
          m`72 is the part. The whole is unknown.`,
          m`$\dfrac{\text{part}}{\text{whole}} = \dfrac{\text{percent}}{100}$`
        ],
        steps: [
          m`$\dfrac{72}{x} = \dfrac{60}{100}$`,
          m`Cross-multiply: $60x = 7{,}200$, so $x = 120$.`,
          m`Check: $0.6 \times 120 = 72$ ✓`,
          m`**Answer:** $\dfrac{72}{x} = \dfrac{60}{100}$, so $x = 120$`
        ]
      },
      {
        id: 's6-b', section: 's6', type: 'number',
        prompt: m`45 is 75% of what number?`,
        answer: '60',
        hints: [
          m`$45 = 0.75 \times w$`,
          m`Divide 45 by 0.75.`
        ],
        steps: [
          m`$45 = 0.75w$`,
          m`$w = 45 \div 0.75 = 60$`,
          m`**Answer:** 60`
        ]
      },
      {
        id: 's6-c', section: 's6', type: 'number',
        prompt: m`A team won 18 games. That was 45% of the games it played. How many games did it play?`,
        answer: '40', unit: 'games',
        hints: [
          m`$18 = 0.45 \times g$`,
          m`Divide 18 by 0.45.`
        ],
        steps: [
          m`$18 = 0.45g$`,
          m`$g = 18 \div 0.45 = 40$`,
          m`Check: $0.45 \times 40 = 18$ ✓`,
          m`**Answer:** 40 games`
        ]
      },
      {
        id: 's6-d', section: 's6', type: 'number',
        prompt: m`Nia has read 63 pages of a book. That is 35% of the book. How many pages are in the book?`,
        answer: '180', unit: 'pages',
        hints: [
          m`$\dfrac{63}{p} = \dfrac{35}{100}$`,
          m`Or: $63 \div 0.35$`
        ],
        steps: [
          m`$63 = 0.35p$`,
          m`$p = 63 \div 0.35 = 180$`,
          m`**Answer:** 180 pages`
        ]
      },
      {
        id: 's6-e', section: 's6', type: 'number',
        prompt: m`The percent bar shows that 30% of a number is 27. What is the whole?`,
        image: img('bar-30-27', 'A percent bar from 0% to 100%. The first 30% is shaded. Below it, an amount bar: the shaded part is 27 and the whole is a question mark.'),
        answer: '90',
        hints: [
          m`If 30% is 27, then 10% is $27 \div 3$.`,
          m`100% is 10 times 10%.`
        ],
        steps: [
          m`10%: $27 \div 3 = 9$`,
          m`100%: $9 \times 10 = 90$`,
          m`Or: $27 \div 0.30 = 90$`,
          m`**Answer:** 90`
        ]
      }
    ],

    /* ---------------------------------------------------------------------- *
     * Twins: one problem like each problem above (same skill, new numbers).
     * ---------------------------------------------------------------------- */
    twins: {
      's1-a': {
        type: 'parts',
        prompt: m`Complete each sentence.`,
        parts: [
          { label: 'A', prompt: m`In $\dfrac{\text{part}}{\text{whole}} = \dfrac{\text{percent}}{100}$, the number 100 stands for the ______ amount.`, type: 'word', accept: ['whole', 'whole amount', 'total', 'entire'] },
          { label: 'B', prompt: m`The equation $\text{part} = \text{percent} \times \text{whole}$ is called the percent ______.`, type: 'word', accept: ['equation'] }
        ],
        hints: [m`100% means all of it.`, m`An equation with an equals sign that uses a percent.`],
        steps: [m`100 out of 100 is the **whole** amount.`, m`$\text{part} = \text{percent} \times \text{whole}$ is the **percent equation**.`, m`**Answer:** A) whole $\;$ B) equation`]
      },
      's1-b': {
        type: 'mc',
        prompt: m`Which proportion can be used to find 45% of 80?`,
        options: [m`$\dfrac{80}{p} = \dfrac{45}{100}$`, m`$\dfrac{p}{45} = \dfrac{80}{100}$`, m`$\dfrac{p}{80} = \dfrac{45}{100}$`, m`$\dfrac{45}{80} = \dfrac{p}{100}$`],
        correct: 2,
        hints: [m`$\dfrac{\text{part}}{\text{whole}} = \dfrac{\text{percent}}{100}$`, m`80 is the whole.`],
        steps: [m`Part $p$, whole 80, percent 45.`, m`$\dfrac{p}{80} = \dfrac{45}{100}$, which gives $p = 36$.`, m`**Answer:** $\dfrac{p}{80} = \dfrac{45}{100}$`]
      },
      's1-c': {
        type: 'multi',
        prompt: m`Select **all** the true statements.`,
        options: [
          m`$0.25\% = 0.0025$`,
          m`200% of 15 is 30.`,
          m`$\frac{3}{4}\%$ is the same as 75%.`,
          m`50% of a number is half of the number.`,
          m`A percent can never be less than 1%.`
        ],
        correct: [0, 1, 3],
        hints: [m`Percent to decimal: divide by 100.`, m`200% means 2 times.`],
        steps: [m`$0.25 \div 100 = 0.0025$ ✓ $\;$ $2 \times 15 = 30$ ✓`, m`$\frac{3}{4}\% = 0.75\%$, not 75%. ✗ $\;$ 50% is half. ✓`, m`0.5% is less than 1%. ✗`, m`**Answer:** the first, second, and fourth statements`]
      },
      's1-d': {
        type: 'matrix',
        prompt: m`A team won 14 of its 20 games. That is 70% of its games.

Is each number the part, the whole, or the percent?`,
        columns: ['Part', 'Whole', 'Percent'],
        rows: [
          { label: '70', correct: 2 },
          { label: '20', correct: 1 },
          { label: '14', correct: 0 }
        ],
        hints: [m`The whole is all the games.`, m`The part is the games won.`],
        steps: [m`All the games: 20 is the **whole**. Games won: 14 is the **part**.`, m`70 is the **percent**. Check: $\dfrac{14}{20} = 70\%$`]
      },
      's1-e': {
        type: 'mc',
        prompt: m`The equation $y = 0.15x$ gives the tip $y$ on a bill of $x$ dollars. What is the tip rate?`,
        options: ['0.15%', '1.5%', '15%', '150%'],
        correct: 2,
        hints: [m`The constant of proportionality is 0.15.`, m`Multiply by 100 to get a percent.`],
        steps: [m`$k = 0.15$`, m`$0.15 \times 100 = 15$, so 15%.`, m`**Answer:** 15%`]
      },
      's2-a': {
        type: 'parts',
        prompt: m`Ty has 10 yards of ribbon. He buys 30% more. Zoe has 12 yards. She buys 10% more.`,
        parts: [
          { label: 'A', prompt: 'Who has more ribbon now?', type: 'mc', options: ['Ty', 'Zoe', 'They have the same amount.'], correct: 1 },
          { label: 'B', prompt: 'How much more?', type: 'number', answer: '0.2', unit: 'yd' }
        ],
        hints: [m`Ty: 130% of 10.`, m`Zoe: 110% of 12.`],
        steps: [m`Ty: $1.3 \times 10 = 13$ yd`, m`Zoe: $1.1 \times 12 = 13.2$ yd`, m`$13.2 - 13 = 0.2$`, m`**Answer:** A) Zoe $\;$ B) 0.2 yd more`]
      },
      's2-b': {
        type: 'parts',
        prompt: m`Tree A is 20 feet tall and grows 15% taller. Tree B is 16 feet tall and grows 40% taller.`,
        parts: [
          { label: 'A', prompt: 'Which tree is taller now?', type: 'mc', options: ['Tree A', 'Tree B', 'They are the same height.'], correct: 0 },
          { label: 'B', prompt: 'How much taller?', type: 'number', answer: '0.6', unit: 'ft' }
        ],
        hints: [m`Tree A: $1.15 \times 20$`, m`Tree B: $1.4 \times 16$`],
        steps: [m`Tree A: $1.15 \times 20 = 23$ ft`, m`Tree B: $1.4 \times 16 = 22.4$ ft`, m`$23 - 22.4 = 0.6$`, m`**Answer:** A) Tree A $\;$ B) 0.6 ft taller`]
      },
      's2-c': {
        type: 'parts',
        prompt: m`Box A has 30 granola bars and comes with 20% more free. Box B has 32 granola bars and comes with 25% more free.`,
        parts: [
          { label: 'A', prompt: 'Which box has more bars in all?', type: 'mc', options: ['Box A', 'Box B', 'They have the same number.'], correct: 1 },
          { label: 'B', prompt: 'How many more?', type: 'number', answer: '4', unit: 'bars' }
        ],
        hints: [m`Box A: $30 + 0.20 \times 30$`, m`Box B: $32 + 0.25 \times 32$`],
        steps: [m`Box A: $30 + 6 = 36$ bars`, m`Box B: $32 + 8 = 40$ bars`, m`$40 - 36 = 4$`, m`**Answer:** A) Box B $\;$ B) 4 more`]
      },
      's2-d': {
        type: 'number',
        prompt: m`Cam has \$80 and adds 15% more. Dee has \$75 and adds 20% more. How much more money does Cam have than Dee?`,
        answer: '2', prefix: '$',
        hints: [m`Cam: 115% of \$80. Dee: 120% of \$75.`, m`Subtract.`],
        steps: [m`Cam: $1.15 \times 80 = 92$, so \$92.`, m`Dee: $1.2 \times 75 = 90$, so \$90.`, m`$92 - 90 = 2$`, m`**Answer:** \$2`]
      },
      's2-e': {
        type: 'parts',
        prompt: m`A 40-ounce jar of peanut butter has a "15% more" label. A 36-ounce jar has a "25% more" label.`,
        parts: [
          { label: 'A', prompt: 'Which jar holds more peanut butter?', type: 'mc', options: ['The 40-ounce jar', 'The 36-ounce jar', 'They hold the same amount.'], correct: 0 },
          { label: 'B', prompt: 'How much more?', type: 'number', answer: '1', unit: 'oz' }
        ],
        hints: [m`$40 + 0.15 \times 40$`, m`$36 + 0.25 \times 36$`],
        steps: [m`$40 + 6 = 46$ oz`, m`$36 + 9 = 45$ oz`, m`$46 - 45 = 1$`, m`**Answer:** A) the 40-ounce jar $\;$ B) 1 oz more`]
      },
      's3-a': {
        type: 'parts',
        prompt: m`A bin has 220 toys, and 20% of them are puzzles. A shelf holds 40 puzzles.`,
        parts: [
          { label: 'A', prompt: 'How many puzzles are in the bin?', type: 'number', answer: '44', unit: 'puzzles' },
          { label: 'B', prompt: 'Which statement is true?', type: 'mc', options: ['The shelf has 4 more puzzles.', 'The bin has 4 more puzzles.', 'The bin has 24 more puzzles.', 'They have the same number of puzzles.'], correct: 1 }
        ],
        hints: [m`$0.20 \times 220$`, m`Compare with 40.`],
        steps: [m`$0.20 \times 220 = 44$`, m`$44 - 40 = 4$, so the bin has 4 more.`, m`**Answer:** A) 44 $\;$ B) The bin has 4 more puzzles.`]
      },
      's3-b': {
        type: 'parts',
        prompt: m`Jar A has 160 beads, and 5% are gold. Jar B has 11 gold beads.`,
        parts: [
          { label: 'A', prompt: 'How many gold beads are in Jar A?', type: 'number', answer: '8', unit: 'beads' },
          { label: 'B', prompt: 'How many more gold beads are in Jar B than in Jar A?', type: 'number', answer: '3', unit: 'beads' }
        ],
        hints: [m`$0.05 \times 160$`, m`Subtract from 11.`],
        steps: [m`$0.05 \times 160 = 8$`, m`$11 - 8 = 3$`, m`**Answer:** A) 8 $\;$ B) 3 more`]
      },
      's3-c': {
        type: 'parts',
        prompt: m`On Monday, 300 people visited a museum and 16% were children. On Tuesday, 45 children visited.`,
        parts: [
          { label: 'A', prompt: 'Which day had more children?', type: 'mc', options: ['Monday', 'Tuesday', 'They had the same number.'], correct: 0 },
          { label: 'B', prompt: 'How many more?', type: 'number', answer: '3', unit: 'children' }
        ],
        hints: [m`$0.16 \times 300$`, m`Compare with 45.`],
        steps: [m`Monday: $0.16 \times 300 = 48$`, m`$48 - 45 = 3$`, m`**Answer:** A) Monday $\;$ B) 3 more`]
      },
      's3-d': {
        type: 'number',
        prompt: m`Farm A picked 140 apples, and 25% were green. Farm B picked 31 green apples. How many more green apples did Farm A pick than Farm B?`,
        answer: '4', unit: 'apples',
        hints: [m`$0.25 \times 140$`, m`Subtract 31.`],
        steps: [m`$0.25 \times 140 = 35$`, m`$35 - 31 = 4$`, m`**Answer:** 4 more apples`]
      },
      's3-e': {
        type: 'mc',
        prompt: m`Team A has 40 players, and 65% are in seventh grade. Team B has 28 seventh graders. Which statement is true?`,
        options: [
          'Team A has 2 more seventh graders.',
          'Both teams have the same number of seventh graders.',
          'Team B has 2 more seventh graders.',
          'Team B has 12 more seventh graders.'
        ],
        correct: 2,
        hints: [m`$0.65 \times 40$`, m`Compare with 28.`],
        steps: [m`$0.65 \times 40 = 26$`, m`$28 - 26 = 2$, so Team B has 2 more.`, m`**Answer:** Team B has 2 more seventh graders.`]
      },
      's4-a': {
        type: 'parts',
        prompt: m`A shop pays \$25 for a hat. It sells the hat for 180% of what it paid.`,
        parts: [
          { label: 'A', prompt: 'What is the selling price?', type: 'number', answer: '45', prefix: '$' },
          { label: 'B', prompt: 'How much profit does the shop make?', type: 'number', answer: '20', prefix: '$' }
        ],
        hints: [m`$1.8 \times 25$`, m`Profit = price $-$ cost.`],
        steps: [m`$1.8 \times 25 = 45$`, m`$45 - 25 = 20$`, m`**Answer:** A) \$45 $\;$ B) \$20`]
      },
      's4-b': {
        type: 'number',
        prompt: m`A store pays \$90 for a pair of boots. It charges 145% of what it paid. How much profit does the store make?`,
        answer: '40.5', prefix: '$',
        hints: [m`The profit is the extra 45%.`, m`$0.45 \times 90$`],
        steps: [m`Price: $1.45 \times 90 = 130.50$`, m`Profit: $130.50 - 90 = 40.50$`, m`**Answer:** \$40.50`]
      },
      's4-c': {
        type: 'number',
        prompt: m`A kitten weighed 3 pounds. Now it weighs 320% of that. How much does it weigh now?`,
        answer: '9.6', unit: 'lb',
        hints: [m`$320\% = 3.2$`, m`$3.2 \times 3$`],
        steps: [m`$320\% = 3.2$`, m`$3.2 \times 3 = 9.6$`, m`**Answer:** 9.6 pounds`]
      },
      's4-d': {
        type: 'parts',
        prompt: m`A school had 640 students. Now it has 125% of that.`,
        parts: [
          { label: 'A', prompt: 'How many students are there now?', type: 'number', answer: '800', unit: 'students' },
          { label: 'B', prompt: 'How many more students is that?', type: 'number', answer: '160', unit: 'students' }
        ],
        hints: [m`$1.25 \times 640$`, m`Subtract 640.`],
        steps: [m`$1.25 \times 640 = 800$`, m`$800 - 640 = 160$`, m`**Answer:** A) 800 $\;$ B) 160`]
      },
      's4-e': {
        type: 'mc',
        prompt: m`A recipe calls for 4 cups of flour. Lia uses 175% of that amount. How much flour does she use?`,
        options: ['7 cups', '5.75 cups', '3 cups', '1.75 cups'],
        correct: 0,
        hints: [m`175% is more than the whole.`, m`$1.75 \times 4$`],
        steps: [m`$175\% = 1.75$`, m`$1.75 \times 4 = 7$`, m`**Answer:** 7 cups`]
      },
      's5-a': {
        type: 'parts',
        prompt: m`Choose the percent that matches each situation.`,
        parts: [
          { label: 'A', prompt: m`17 of 20 seeds sprouted`, type: 'mc', options: ['30%', m`$33\frac{1}{3}\%$`, '70%', '85%'], correct: 3 },
          { label: 'B', prompt: m`9 of 30 days were rainy`, type: 'mc', options: ['30%', m`$33\frac{1}{3}\%$`, '70%', '85%'], correct: 0 },
          { label: 'C', prompt: m`21 of 30 students have a pet`, type: 'mc', options: ['30%', m`$33\frac{1}{3}\%$`, '70%', '85%'], correct: 2 },
          { label: 'D', prompt: m`5 of 15 cookies were eaten`, type: 'mc', options: ['30%', m`$33\frac{1}{3}\%$`, '70%', '85%'], correct: 1 }
        ],
        hints: [m`Write $\dfrac{\text{part}}{\text{whole}}$, then make it out of 100.`, m`$\dfrac{5}{15} = \dfrac{1}{3}$`],
        steps: [m`$\dfrac{17}{20} = 85\%$ $\;$ $\dfrac{9}{30} = 30\%$`, m`$\dfrac{21}{30} = 70\%$ $\;$ $\dfrac{5}{15} = \dfrac{1}{3} = 33\frac{1}{3}\%$`]
      },
      's5-b': {
        type: 'parts',
        prompt: m`Choose the percent that matches each situation.`,
        parts: [
          { label: 'A', prompt: m`3 of 8 games were wins`, type: 'mc', options: ['5%', '37.5%', '64%', '150%'], correct: 1 },
          { label: 'B', prompt: m`A \$40 price went up to \$60`, type: 'mc', options: ['5%', '37.5%', '64%', '150%'], correct: 3 },
          { label: 'C', prompt: m`16 of 25 answers were right`, type: 'mc', options: ['5%', '37.5%', '64%', '150%'], correct: 2 },
          { label: 'D', prompt: m`Paid \$1 tax on a \$20 item`, type: 'mc', options: ['5%', '37.5%', '64%', '150%'], correct: 0 }
        ],
        hints: [m`Percent = part $\div$ whole $\times 100$.`, m`\$60 compared to \$40 is more than 100%.`],
        steps: [m`$3 \div 8 = 0.375 = 37.5\%$ $\;$ $60 \div 40 = 1.5 = 150\%$`, m`$16 \div 25 = 0.64 = 64\%$ $\;$ $1 \div 20 = 0.05 = 5\%$`]
      },
      's5-c': {
        type: 'number',
        prompt: m`Sara made 24 of her 32 shots. What percent of her shots did she make?`,
        answer: '75', unit: '%',
        hints: [m`$\dfrac{24}{32}$`, m`Simplify first.`],
        steps: [m`$\dfrac{24}{32} = \dfrac{3}{4}$`, m`$\dfrac{3}{4} = 75\%$`, m`**Answer:** 75%`]
      },
      's5-d': {
        type: 'number',
        prompt: m`A \$60 jacket is on sale for \$13.20 off. What percent of the price is saved?`,
        answer: '22', unit: '%',
        hints: [m`savings $\div$ price`, m`$13.20 \div 60$`],
        steps: [m`$13.20 \div 60 = 0.22$`, m`$0.22 = 22\%$`, m`**Answer:** 22%`]
      },
      's5-e': {
        type: 'number',
        prompt: m`1 of the 16 eggs in a carton is cracked. What percent of the eggs are cracked?`,
        answer: '6.25', unit: '%',
        hints: [m`$1 \div 16$`, m`Multiply by 100.`],
        steps: [m`$1 \div 16 = 0.0625$`, m`$0.0625 = 6.25\%$`, m`**Answer:** 6.25%`]
      },
      's6-a': {
        type: 'mc',
        prompt: m`54 is 90% of a number. Which proportion and answer are correct?`,
        options: [
          m`$\dfrac{x}{54} = \dfrac{90}{100}$, so $x = 48.6$`,
          m`$\dfrac{54}{x} = \dfrac{90}{100}$, so $x = 60$`,
          m`$\dfrac{90}{x} = \dfrac{54}{100}$, so $x = 166\frac{2}{3}$`,
          m`$\dfrac{54}{100} = \dfrac{x}{90}$, so $x = 48.6$`
        ],
        correct: 1,
        hints: [m`54 is the part.`, m`$\dfrac{\text{part}}{\text{whole}} = \dfrac{\text{percent}}{100}$`],
        steps: [m`$\dfrac{54}{x} = \dfrac{90}{100}$`, m`$90x = 5{,}400$, so $x = 60$.`, m`**Answer:** $\dfrac{54}{x} = \dfrac{90}{100}$, so $x = 60$`]
      },
      's6-b': {
        type: 'number',
        prompt: m`28 is 40% of what number?`,
        answer: '70',
        hints: [m`$28 = 0.4w$`, m`$28 \div 0.4$`],
        steps: [m`$28 = 0.4w$`, m`$w = 28 \div 0.4 = 70$`, m`**Answer:** 70`]
      },
      's6-c': {
        type: 'number',
        prompt: m`Max has saved \$39. That is 65% of the cost of a game. How much does the game cost?`,
        answer: '60', prefix: '$',
        hints: [m`$39 = 0.65c$`, m`$39 \div 0.65$`],
        steps: [m`$39 = 0.65c$`, m`$c = 39 \div 0.65 = 60$`, m`**Answer:** \$60`]
      },
      's6-d': {
        type: 'number',
        prompt: m`A hiker has walked 9.6 miles. That is 80% of the trail. How long is the trail?`,
        answer: '12', unit: 'miles',
        hints: [m`$9.6 = 0.8t$`, m`$9.6 \div 0.8$`],
        steps: [m`$9.6 = 0.8t$`, m`$t = 9.6 \div 0.8 = 12$`, m`**Answer:** 12 miles`]
      },
      's6-e': {
        type: 'number',
        prompt: m`The percent bar shows that 45% of a number is 36. What is the whole?`,
        image: img('bar-45-36', 'A percent bar from 0% to 100%. The first 45% is shaded. Below it, an amount bar: the shaded part is 36 and the whole is a question mark.'),
        answer: '80',
        hints: [m`If 45% is 36, then 5% is $36 \div 9$.`, m`100% is 20 times 5%.`],
        steps: [m`5%: $36 \div 9 = 4$`, m`100%: $4 \times 20 = 80$`, m`**Answer:** 80`]
      }
    }
  });
})();
