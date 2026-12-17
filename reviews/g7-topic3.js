/*
 * Grade 7 · Topic 3 Test Review — Analyze and Solve Percent Problems (Lessons 3-1 to 3-6)
 *
 * The sections follow the question types on the Topic 3 Assessment, in test order.
 * (The two "find the whole" questions share one section; the error-analysis question
 * is practiced as "find the new total", since the app does not grade written explanations.)
 * The problems come from Lessons 3-1 to 3-6 (not from the test itself).
 * Percent bar pictures are in assets/img/g7-topic3/ (made by a small script, so they are exact).
 *
 * Text rules:  $...$ is math,  \$ is a dollar sign,  **bold**,  a blank line starts a new paragraph.
 */
(function () {
  var m = String.raw;
  var img = function (name, alt) { return { src: 'assets/img/g7-topic3/' + name + '.svg', alt: alt }; };
  var PE = m`$\text{percent error} = \dfrac{\lvert \text{measured} - \text{actual} \rvert}{\text{actual}} \times 100$`;

  WDMS.registerReview({
    id: 'g7-topic3',
    grade: 7,
    assessment: 'test',
    learning: true,
    title: 'Topic 3 Test Review',
    subtitle: 'Analyze and Solve Percent Problems',

    sections: [
      { id: 's1', title: 'Percent error', lesson: '3-4', blurb: 'How far off was the estimate, compared to the actual amount?' },
      { id: 's2', title: 'Parts of a goal as a percent', lesson: '3-2', blurb: 'Add the parts, then compare to the whole.' },
      { id: 's3', title: 'Markup', lesson: '3-5', blurb: 'Find a percent markup, a selling price, or the cost.' },
      { id: 's4', title: 'Find the interest rate', lesson: '3-6', blurb: 'Use I = Prt and solve for the rate.' },
      { id: 's5', title: 'Tax and tip', lesson: '3-5', blurb: 'Add the tax first, then the tip.' },
      { id: 's6', title: 'Compare percents of two groups', lesson: '3-1', blurb: 'A bigger percent does not always mean more.' },
      { id: 's7', title: 'Percent increase and decrease', lesson: '3-4', blurb: 'Amount of change divided by the original amount.' },
      { id: 's8', title: 'Markdowns and sale prices', lesson: '3-5', blurb: 'Take the discount off the original price.' },
      { id: 's9', title: 'Find the whole', lesson: '3-2 and 3-3', blurb: 'Divide the part by the percent, even for percents over 100%.' },
      { id: 's10', title: 'Find the new total', lesson: '3-1', blurb: 'Add the extra percent to the whole amount.' },
      { id: 's11', title: 'Find the principal', lesson: '3-6', blurb: 'Use I = Prt and solve for the principal.' },
      { id: 's12', title: 'Percent bar diagrams', lesson: '3-3', blurb: 'Read the bar to find the part, the whole, or the percent.' },
      { id: 's13', title: 'Interest as a percent', lesson: '3-6', blurb: 'Total interest divided by the principal.' }
    ],

    problems: [
      /* ------------------------------------------------------------------ *
       * 1 · Percent error (Lesson 3-4)
       * ------------------------------------------------------------------ */
      {
        id: 's1-a', section: 's1', type: 'mc',
        prompt: m`Lou estimated that his dog weighs 40 pounds. The dog actually weighs 50 pounds. What is the percent error?`,
        options: ['20%', '25%', '10%', '80%'],
        correct: 0,
        hints: [PE, m`Divide by the **actual** weight, 50, not the estimate.`],
        steps: [
          m`Error: $\lvert 40 - 50 \rvert = 10$ pounds`,
          m`$\dfrac{10}{50} = 0.2$`,
          m`**Answer:** 20%`
        ]
      },
      {
        id: 's1-b', section: 's1', type: 'number',
        prompt: m`Rosa measured a leaf as 2.6 cm long. Its actual length is 2.5 cm. What is the percent error?`,
        answer: '4', unit: '%',
        hints: [PE, m`The error is $2.6 - 2.5 = 0.1$ cm.`],
        steps: [
          m`Error: $\lvert 2.6 - 2.5 \rvert = 0.1$`,
          m`$\dfrac{0.1}{2.5} = 0.04 = 4\%$`,
          m`**Answer:** 4%`
        ]
      },
      {
        id: 's1-c', section: 's1', type: 'number',
        prompt: m`Ava guessed there were 90 jelly beans in a jar. There were actually 120. What is the percent error of her guess?`,
        answer: '25', unit: '%',
        hints: [PE, m`The error is $\lvert 90 - 120 \rvert = 30$.`],
        steps: [
          m`Error: $\lvert 90 - 120 \rvert = 30$`,
          m`$\dfrac{30}{120} = 0.25 = 25\%$`,
          m`**Answer:** 25%`
        ]
      },

      /* ------------------------------------------------------------------ *
       * 2 · Parts of a goal as a percent (Lesson 3-2)
       * ------------------------------------------------------------------ */
      {
        id: 's2-a', section: 's2', type: 'parts',
        prompt: m`A class wants to sell 250 tickets. Ann sold 45, Ben sold 30, and Cy sold 40.`,
        parts: [
          { label: 'A', prompt: 'Which proportion finds the percent of the goal they sold?', type: 'mc', options: [m`$\dfrac{115}{250} = \dfrac{p}{100}$`, m`$\dfrac{250}{115} = \dfrac{p}{100}$`, m`$\dfrac{115}{100} = \dfrac{p}{250}$`, m`$\dfrac{40}{250} = \dfrac{p}{100}$`], correct: 0 },
          { label: 'B', prompt: 'What percent of the goal did they sell?', type: 'number', answer: '46', unit: '%' },
          { label: 'C', prompt: 'What percent of the goal is still not sold?', type: 'number', answer: '54', unit: '%' }
        ],
        hints: [
          m`Add the parts: $45 + 30 + 40$. The whole is 250.`,
          m`The percent not sold is $100\%$ minus the percent sold.`
        ],
        steps: [
          m`Sold: $45 + 30 + 40 = 115$`,
          m`$\dfrac{115}{250} = \dfrac{p}{100}$, so $p = 46$.`,
          m`Not sold: $100\% - 46\% = 54\%$`,
          m`**Answer:** A) $\dfrac{115}{250} = \dfrac{p}{100}$ $\;$ B) 46% $\;$ C) 54%`
        ]
      },
      {
        id: 's2-b', section: 's2', type: 'parts',
        prompt: m`A puzzle has 300 pieces. Jen placed 54 pieces on Monday, 72 on Tuesday, and 39 on Wednesday.`,
        parts: [
          { label: 'A', prompt: 'What percent of the puzzle is done?', type: 'number', answer: '55', unit: '%' },
          { label: 'B', prompt: 'What percent is not done?', type: 'number', answer: '45', unit: '%' }
        ],
        hints: [m`$54 + 72 + 39 = 165$ pieces`, m`$\dfrac{165}{300} = \dfrac{p}{100}$`],
        steps: [
          m`Done: $54 + 72 + 39 = 165$`,
          m`$\dfrac{165}{300} = 0.55 = 55\%$`,
          m`Not done: $100\% - 55\% = 45\%$`,
          m`**Answer:** A) 55% $\;$ B) 45%`
        ]
      },
      {
        id: 's2-c', section: 's2', type: 'parts',
        prompt: m`A team's goal is to run 80 km. Three runners ran 12 km, 18.5 km, and 21.5 km.`,
        parts: [
          { label: 'A', prompt: 'What percent of the goal did they run?', type: 'number', answer: '65', unit: '%' },
          { label: 'B', prompt: 'What percent of the goal is left?', type: 'number', answer: '35', unit: '%' }
        ],
        hints: [m`$12 + 18.5 + 21.5 = 52$ km`, m`$52 \div 80$`],
        steps: [
          m`Ran: $12 + 18.5 + 21.5 = 52$ km`,
          m`$\dfrac{52}{80} = 0.65 = 65\%$`,
          m`Left: $100\% - 65\% = 35\%$`,
          m`**Answer:** A) 65% $\;$ B) 35%`
        ]
      },

      /* ------------------------------------------------------------------ *
       * 3 · Markup (Lesson 3-5)
       * ------------------------------------------------------------------ */
      {
        id: 's3-a', section: 's3', type: 'number',
        prompt: m`A store marks up the cost of a bike by 40%. The selling price is \$91. What did the bike cost the store?`,
        answer: '65', prefix: '$',
        hints: [m`Selling price $= 140\%$ of the cost.`, m`$91 = 1.4c$, so divide 91 by 1.4.`],
        steps: [
          m`Cost + 40% markup = 140% of the cost: $1.4c = 91$`,
          m`$c = 91 \div 1.4 = 65$`,
          m`Check: $65 + 0.4 \times 65 = 65 + 26 = 91$ ✓`,
          m`**Answer:** \$65`
        ]
      },
      {
        id: 's3-b', section: 's3', type: 'number',
        prompt: m`A shop marks up a pair of shoes by 25%. The selling price is \$56.25. What was the original cost?`,
        answer: '45', prefix: '$',
        hints: [m`Selling price $= 125\%$ of the cost.`, m`$56.25 \div 1.25$`],
        steps: [
          m`$1.25c = 56.25$`,
          m`$c = 56.25 \div 1.25 = 45$`,
          m`**Answer:** \$45`
        ]
      },
      {
        id: 's3-c', section: 's3', type: 'parts',
        prompt: m`A shop buys a lamp for \$32 and sells it for \$46.40.`,
        parts: [
          { label: 'A', prompt: 'What is the percent markup?', type: 'number', answer: '45', unit: '%' },
          { label: 'B', prompt: m`At the same percent markup, what is the selling price of an item that costs the shop \$50?`, type: 'number', answer: '72.50', prefix: '$' }
        ],
        hints: [m`Markup: $46.40 - 32 = 14.40$. Divide by the cost.`, m`Selling price $= 1.45 \times 50$`],
        steps: [
          m`Markup: $46.40 - 32 = 14.40$`,
          m`$\dfrac{14.40}{32} = 0.45 = 45\%$`,
          m`$1.45 \times 50 = 72.50$`,
          m`**Answer:** A) 45% $\;$ B) \$72.50`
        ]
      },

      /* ------------------------------------------------------------------ *
       * 4 · Find the interest rate (Lesson 3-6)
       * ------------------------------------------------------------------ */
      {
        id: 's4-a', section: 's4', type: 'number',
        prompt: m`Jada puts \$1,200 in a savings account with simple interest. After 3 years, she has earned \$108 in interest. What is the interest rate?`,
        answer: '3', unit: '%',
        hints: [m`$I = Prt$: $\;108 = 1{,}200 \times r \times 3$`, m`$1{,}200 \times 3 = 3{,}600$. Divide 108 by 3,600.`],
        steps: [
          m`$108 = 1{,}200 \cdot r \cdot 3 = 3{,}600r$`,
          m`$r = 108 \div 3{,}600 = 0.03$`,
          m`**Answer:** 3%`
        ]
      },
      {
        id: 's4-b', section: 's4', type: 'number',
        prompt: m`A \$500 deposit earns \$70 in simple interest in 4 years. What is the interest rate?`,
        answer: '3.5', unit: '%',
        hints: [m`$70 = 500 \times r \times 4$`, m`$500 \times 4 = 2{,}000$`],
        steps: [
          m`$70 = 500 \cdot r \cdot 4 = 2{,}000r$`,
          m`$r = 70 \div 2{,}000 = 0.035$`,
          m`**Answer:** 3.5%`
        ]
      },
      {
        id: 's4-c', section: 's4', type: 'parts',
        prompt: m`A \$2,000 loan has simple interest. After 2 years, the interest is \$150.`,
        parts: [
          { label: 'A', prompt: 'What is the interest rate?', type: 'number', answer: '3.75', unit: '%' },
          { label: 'B', prompt: 'At the same rate, how much interest would there be after 5 years?', type: 'number', answer: '375', prefix: '$' }
        ],
        hints: [m`$150 = 2{,}000 \times r \times 2$`, m`Each year the interest is $150 \div 2 = 75$.`],
        steps: [
          m`$150 = 4{,}000r$, so $r = 0.0375 = 3.75\%$.`,
          m`One year: $150 \div 2 = 75$`,
          m`5 years: $75 \times 5 = 375$`,
          m`**Answer:** A) 3.75% $\;$ B) \$375`
        ]
      },

      /* ------------------------------------------------------------------ *
       * 5 · Tax and tip (Lesson 3-5)
       * ------------------------------------------------------------------ */
      {
        id: 's5-a', section: 's5', type: 'parts',
        prompt: m`A meal costs \$40.00. There is a 6% sales tax. Then a tip is added to the bill with tax.`,
        parts: [
          { label: 'A', prompt: 'What is the bill with tax?', type: 'number', answer: '42.40', prefix: '$' },
          { label: 'B', prompt: m`The total paid was \$50.88. What percent tip was left?`, type: 'number', answer: '20', unit: '%' }
        ],
        hints: [m`Tax: $0.06 \times 40$`, m`Tip: $50.88 - 42.40$. Divide by 42.40.`],
        steps: [
          m`Tax: $0.06 \times 40 = 2.40$, so the bill is $40 + 2.40 = 42.40$.`,
          m`Tip: $50.88 - 42.40 = 8.48$`,
          m`$\dfrac{8.48}{42.40} = 0.2 = 20\%$`,
          m`**Answer:** A) \$42.40 $\;$ B) 20%`
        ]
      },
      {
        id: 's5-b', section: 's5', type: 'parts',
        prompt: m`A lunch costs \$25.00. The sales tax is 8%. The tip is figured on the bill with tax.`,
        parts: [
          { label: 'A', prompt: 'What is the bill with tax?', type: 'number', answer: '27', prefix: '$' },
          { label: 'B', prompt: m`The total paid was \$31.05. What percent tip was left?`, type: 'number', answer: '15', unit: '%' }
        ],
        hints: [m`$1.08 \times 25$`, m`Tip $\div$ bill with tax`],
        steps: [
          m`Bill with tax: $1.08 \times 25 = 27$`,
          m`Tip: $31.05 - 27 = 4.05$`,
          m`$\dfrac{4.05}{27} = 0.15 = 15\%$`,
          m`**Answer:** A) \$27.00 $\;$ B) 15%`
        ]
      },
      {
        id: 's5-c', section: 's5', type: 'parts',
        prompt: m`A family's dinner costs \$60.00. The sales tax is 5%. They leave an 18% tip on the bill with tax.`,
        parts: [
          { label: 'A', prompt: 'What is the bill with tax?', type: 'number', answer: '63', prefix: '$' },
          { label: 'B', prompt: 'What is the total with tax and tip?', type: 'number', answer: '74.34', prefix: '$' }
        ],
        hints: [m`$1.05 \times 60$`, m`Tip: $0.18 \times 63$`],
        steps: [
          m`Bill with tax: $1.05 \times 60 = 63$`,
          m`Tip: $0.18 \times 63 = 11.34$`,
          m`Total: $63 + 11.34 = 74.34$`,
          m`**Answer:** A) \$63.00 $\;$ B) \$74.34`
        ]
      },

      /* ------------------------------------------------------------------ *
       * 6 · Compare percents of two groups (Lesson 3-1)
       * ------------------------------------------------------------------ */
      {
        id: 's6-a', section: 's6', type: 'parts',
        prompt: m`In Club A, 75% of the 48 members voted. In Club B, 40% of the 95 members voted.`,
        parts: [
          { label: 'A', prompt: 'Which club had more members vote?', type: 'mc', options: ['Club A', 'Club B', 'They had the same number.'], correct: 1 },
          { label: 'B', prompt: 'How many more?', type: 'number', answer: '2', unit: 'members' }
        ],
        hints: [m`Club A: $0.75 \times 48$`, m`Club B: $0.40 \times 95$`],
        steps: [
          m`Club A: $0.75 \times 48 = 36$`,
          m`Club B: $0.40 \times 95 = 38$`,
          m`$38 - 36 = 2$. The smaller percent gave more voters!`,
          m`**Answer:** A) Club B $\;$ B) 2 more`
        ]
      },
      {
        id: 's6-b', section: 's6', type: 'parts',
        prompt: m`At School A, 30% of 520 students play a sport. At School B, 45% of 340 students play a sport.`,
        parts: [
          { label: 'A', prompt: 'Which school has more students who play a sport?', type: 'mc', options: ['School A', 'School B', 'They have the same number.'], correct: 0 },
          { label: 'B', prompt: 'How many more?', type: 'number', answer: '3', unit: 'students' }
        ],
        hints: [m`$0.30 \times 520$`, m`$0.45 \times 340$`],
        steps: [
          m`School A: $0.30 \times 520 = 156$`,
          m`School B: $0.45 \times 340 = 153$`,
          m`$156 - 153 = 3$`,
          m`**Answer:** A) School A $\;$ B) 3 more`
        ]
      },
      {
        id: 's6-c', section: 's6', type: 'mc',
        prompt: m`Farm A picked 140 apples, and 65% were red. Farm B picked 100 apples, and 85% were red. Which statement is true?`,
        options: [
          'Farm B has more red apples because 85% is greater than 65%.',
          'Farm A has 6 more red apples than Farm B.',
          'Farm B has 6 more red apples than Farm A.',
          'Both farms have the same number of red apples.'
        ],
        correct: 1,
        hints: [m`Find each number of red apples. Don't just compare the percents.`, m`$0.65 \times 140$ and $0.85 \times 100$`],
        steps: [
          m`Farm A: $0.65 \times 140 = 91$`,
          m`Farm B: $0.85 \times 100 = 85$`,
          m`$91 - 85 = 6$`,
          m`**Answer:** Farm A has 6 more red apples than Farm B.`
        ]
      },

      /* ------------------------------------------------------------------ *
       * 7 · Percent increase and decrease (Lesson 3-4)
       * ------------------------------------------------------------------ */
      {
        id: 's7-a', section: 's7', type: 'number',
        prompt: m`A puppy weighed 12 pounds. It gained 4 pounds in May and 5 pounds in June. What is the percent increase in its weight?`,
        answer: '75', unit: '%',
        hints: [m`Total gain: $4 + 5 = 9$ pounds`, m`Divide the gain by the **original** weight, 12.`],
        steps: [
          m`Increase: $4 + 5 = 9$ pounds`,
          m`$\dfrac{9}{12} = 0.75 = 75\%$`,
          m`**Answer:** 75% increase`
        ]
      },
      {
        id: 's7-b', section: 's7', type: 'number',
        prompt: m`Eli had \$250 in savings. He deposited \$40 and then \$35. What is the percent increase in his savings?`,
        answer: '30', unit: '%',
        hints: [m`Increase: $40 + 35 = 75$`, m`$75 \div 250$`],
        steps: [
          m`Increase: $40 + 35 = 75$`,
          m`$\dfrac{75}{250} = 0.3 = 30\%$`,
          m`**Answer:** 30% increase`
        ]
      },
      {
        id: 's7-c', section: 's7', type: 'mc',
        prompt: m`The price of a game dropped from \$60 to \$45. What is the percent change?`,
        options: ['25% decrease', m`$33\frac{1}{3}\%$ decrease`, '25% increase', '15% decrease'],
        correct: 0,
        hints: [m`Change: $60 - 45 = 15$`, m`Divide by the **original** price, \$60.`],
        steps: [
          m`Change: $60 - 45 = 15$ (it went down)`,
          m`$\dfrac{15}{60} = 0.25 = 25\%$`,
          m`**Answer:** 25% decrease`
        ]
      },

      /* ------------------------------------------------------------------ *
       * 8 · Markdowns and sale prices (Lesson 3-5)
       * ------------------------------------------------------------------ */
      {
        id: 's8-a', section: 's8', type: 'mc',
        prompt: m`A sweater is 30% off. The original price is \$45. What is the sale price?`,
        options: [m`\$31.50`, m`\$13.50`, m`\$15.00`, m`\$58.50`],
        correct: 0,
        hints: [m`Discount: $0.30 \times 45$`, m`Or pay 70%: $0.70 \times 45$`],
        steps: [
          m`Discount: $0.30 \times 45 = 13.50$`,
          m`Sale price: $45 - 13.50 = 31.50$`,
          m`**Answer:** \$31.50`
        ]
      },
      {
        id: 's8-b', section: 's8', type: 'number',
        prompt: m`A tent is marked down 15% from \$64. What is the sale price?`,
        answer: '54.40', prefix: '$',
        hints: [m`Pay $100\% - 15\% = 85\%$.`, m`$0.85 \times 64$`],
        steps: [
          m`Discount: $0.15 \times 64 = 9.60$`,
          m`Sale price: $64 - 9.60 = 54.40$`,
          m`**Answer:** \$54.40`
        ]
      },
      {
        id: 's8-c', section: 's8', type: 'parts',
        prompt: m`A jacket was \$80. Now it is on sale for \$62.`,
        parts: [
          { label: 'A', prompt: 'What is the percent markdown?', type: 'number', answer: '22.5', unit: '%' },
          { label: 'B', prompt: m`At the same percent markdown, what is the sale price of a \$120 coat?`, type: 'number', answer: '93', prefix: '$' }
        ],
        hints: [m`Markdown: $80 - 62 = 18$. Divide by 80.`, m`Pay $100\% - 22.5\% = 77.5\%$ of \$120.`],
        steps: [
          m`Markdown: $80 - 62 = 18$`,
          m`$\dfrac{18}{80} = 0.225 = 22.5\%$`,
          m`$0.775 \times 120 = 93$`,
          m`**Answer:** A) 22.5% $\;$ B) \$93`
        ]
      },

      /* ------------------------------------------------------------------ *
       * 9 · Find the whole (Lessons 3-2 and 3-3)
       * ------------------------------------------------------------------ */
      {
        id: 's9-a', section: 's9', type: 'number',
        prompt: m`A sunflower is now 91 cm tall. That is 140% of its height last month. How tall was it last month?`,
        answer: '65', unit: 'cm',
        hints: [m`$91 = 1.4 \times h$`, m`Divide 91 by 1.4.`],
        steps: [
          m`$91 = 1.4h$`,
          m`$h = 91 \div 1.4 = 65$`,
          m`It makes sense: 91 is **more** than 65, because 140% is more than 100%.`,
          m`**Answer:** 65 cm`
        ]
      },
      {
        id: 's9-b', section: 's9', type: 'number',
        prompt: m`24 is 32% of what number?`,
        answer: '75',
        hints: [m`$24 = 0.32w$`, m`$24 \div 0.32$`],
        steps: [
          m`$24 = 0.32w$`,
          m`$w = 24 \div 0.32 = 75$`,
          m`**Answer:** 75`
        ]
      },
      {
        id: 's9-c', section: 's9', type: 'mc',
        prompt: m`A hiker has climbed 156.4 m. That is 68% of the height of a hill. How tall is the hill?`,
        options: ['230 m', '106.35 m', '224.4 m', '88.4 m'],
        correct: 0,
        hints: [m`$156.4 = 0.68h$`, m`The hill must be taller than 156.4 m.`],
        steps: [
          m`$156.4 = 0.68h$`,
          m`$h = 156.4 \div 0.68 = 230$`,
          m`**Answer:** 230 m`
        ]
      },

      /* ------------------------------------------------------------------ *
       * 10 · Find the new total (Lesson 3-1)
       * ------------------------------------------------------------------ */
      {
        id: 's10-a', section: 's10', type: 'parts',
        prompt: m`Ty has a board that is 2.5 m long. He needs a board that is 16% longer. He says, "$0.16 \times 2.5 = 0.4$, so I need a 0.4-meter board."`,
        parts: [
          { label: 'A', prompt: 'What mistake did Ty make?', type: 'mc', options: ['He found only the extra length, not the new total length.', 'He should have divided 2.5 by 0.16.', 'He used 16 instead of 0.16.', 'He made no mistake.'], correct: 0 },
          { label: 'B', prompt: 'How long a board does Ty need?', type: 'number', answer: '2.9', unit: 'm' }
        ],
        hints: [m`0.4 m is the **extra** 16%.`, m`New length $= 2.5 + 0.4$, or $1.16 \times 2.5$.`],
        steps: [
          m`$0.16 \times 2.5 = 0.4$ is only the extra length.`,
          m`New length: $2.5 + 0.4 = 2.9$ m (same as $1.16 \times 2.5$).`,
          m`**Answer:** A) He found only the extra length. $\;$ B) 2.9 m`
        ]
      },
      {
        id: 's10-b', section: 's10', type: 'number',
        prompt: m`A recipe uses 3.5 cups of flour. Mara wants to use 20% more flour. How many cups should she use?`,
        answer: '4.2', unit: 'cups',
        hints: [m`Extra: $0.2 \times 3.5$`, m`Add the extra to 3.5.`],
        steps: [
          m`Extra: $0.2 \times 3.5 = 0.7$`,
          m`Total: $3.5 + 0.7 = 4.2$`,
          m`**Answer:** 4.2 cups`
        ]
      },
      {
        id: 's10-c', section: 's10', type: 'number',
        prompt: m`A garden is 18 m long. It will be made 15% longer. How long will it be?`,
        answer: '20.7', unit: 'm',
        hints: [m`Extra: $0.15 \times 18$`, m`Or: $1.15 \times 18$`],
        steps: [
          m`Extra: $0.15 \times 18 = 2.7$`,
          m`New length: $18 + 2.7 = 20.7$`,
          m`**Answer:** 20.7 m`
        ]
      },

      /* ------------------------------------------------------------------ *
       * 11 · Find the principal (Lesson 3-6)
       * ------------------------------------------------------------------ */
      {
        id: 's11-a', section: 's11', type: 'number',
        prompt: m`An account earns 5% simple interest. After 3 years, it has earned \$180 in interest. How much was deposited?`,
        answer: '1200', prefix: '$',
        hints: [m`$180 = P \times 0.05 \times 3$`, m`$0.05 \times 3 = 0.15$`],
        steps: [
          m`$180 = P \cdot 0.05 \cdot 3 = 0.15P$`,
          m`$P = 180 \div 0.15 = 1{,}200$`,
          m`**Answer:** \$1,200`
        ]
      },
      {
        id: 's11-b', section: 's11', type: 'number',
        prompt: m`A loan has a simple interest rate of 2.5%. After 6 years, the interest is \$105. How much was borrowed?`,
        answer: '700', prefix: '$',
        hints: [m`$105 = P \times 0.025 \times 6$`, m`$0.025 \times 6 = 0.15$`],
        steps: [
          m`$105 = 0.15P$`,
          m`$P = 105 \div 0.15 = 700$`,
          m`**Answer:** \$700`
        ]
      },
      {
        id: 's11-c', section: 's11', type: 'parts',
        prompt: m`Niko's savings earned \$270 in simple interest in 5 years at 3%.`,
        parts: [
          { label: 'A', prompt: 'What was the principal?', type: 'number', answer: '1800', prefix: '$' },
          { label: 'B', prompt: 'What is the balance (principal plus interest)?', type: 'number', answer: '2070', prefix: '$' }
        ],
        hints: [m`$270 = P \times 0.03 \times 5$`, m`Balance $= P + 270$`],
        steps: [
          m`$270 = 0.15P$, so $P = 1{,}800$.`,
          m`Balance: $1{,}800 + 270 = 2{,}070$`,
          m`**Answer:** A) \$1,800 $\;$ B) \$2,070`
        ]
      },

      /* ------------------------------------------------------------------ *
       * 12 · Percent bar diagrams (Lesson 3-3)
       * ------------------------------------------------------------------ */
      {
        id: 's12-a', section: 's12', type: 'number',
        prompt: m`The percent bar shows 40% of 15. What number goes where the question mark is?`,
        image: img('bar-40-of-15', 'A percent bar from 0% to 100%. The first 40% is shaded. Below it, an amount bar with a whole of 15. The shaded amount is a question mark.'),
        answer: '6',
        hints: [m`$\text{part} = 0.40 \times 15$`, m`10% of 15 is 1.5.`],
        steps: [
          m`$0.40 \times 15 = 6$`,
          m`Or: 10% is 1.5, so 40% is $4 \times 1.5 = 6$.`,
          m`**Answer:** 6`
        ]
      },
      {
        id: 's12-b', section: 's12', type: 'number',
        prompt: m`The percent bar shows that 25% of a number is 9. What is the whole?`,
        image: img('bar-25-is-9', 'A percent bar from 0% to 100%. The first 25% is shaded. Below it, an amount bar: the shaded part is 9 and the whole is a question mark.'),
        answer: '36',
        hints: [m`25% is one fourth of the whole.`, m`$9 \times 4$`],
        steps: [
          m`$25\% = \frac{1}{4}$, so the whole is 4 times the part.`,
          m`$9 \times 4 = 36$`,
          m`**Answer:** 36`
        ]
      },
      {
        id: 's12-c', section: 's12', type: 'number',
        prompt: m`The percent bar shows a part of 21 out of a whole of 60. What percent goes where the question mark is?`,
        image: img('bar-21-of-60', 'A percent bar from 0% to 100%. The shaded percent is a question mark. Below it, an amount bar: the shaded part is 21 and the whole is 60.'),
        answer: '35', unit: '%',
        hints: [m`$\dfrac{21}{60} = \dfrac{p}{100}$`, m`$21 \div 60$`],
        steps: [
          m`$21 \div 60 = 0.35$`,
          m`$0.35 = 35\%$`,
          m`**Answer:** 35%`
        ]
      },

      /* ------------------------------------------------------------------ *
       * 13 · Interest as a percent (Lesson 3-6)
       * ------------------------------------------------------------------ */
      {
        id: 's13-a', section: 's13', type: 'number',
        prompt: m`An account with \$1,500 earns \$1.80 in interest each day. What percent of the principal is the interest earned in 5 days?`,
        answer: '0.6', unit: '%',
        hints: [m`Interest in 5 days: $1.80 \times 5$`, m`Divide by the principal, 1,500.`],
        steps: [
          m`$1.80 \times 5 = 9$`,
          m`$\dfrac{9}{1{,}500} = 0.006 = 0.6\%$`,
          m`**Answer:** 0.6%`
        ]
      },
      {
        id: 's13-b', section: 's13', type: 'number',
        prompt: m`A savings account with \$840 earns \$4.20 in interest each week. What percent of the principal is the interest earned in 3 weeks?`,
        answer: '1.5', unit: '%',
        hints: [m`$4.20 \times 3$`, m`Divide by 840.`],
        steps: [
          m`$4.20 \times 3 = 12.60$`,
          m`$\dfrac{12.60}{840} = 0.015 = 1.5\%$`,
          m`**Answer:** 1.5%`
        ]
      },
      {
        id: 's13-c', section: 's13', type: 'number',
        prompt: m`A \$960 deposit earns \$2.40 in interest each month. What percent of the principal does it earn in one year?`,
        answer: '3', unit: '%',
        hints: [m`One year is 12 months: $2.40 \times 12$.`, m`Divide by 960.`],
        steps: [
          m`$2.40 \times 12 = 28.80$`,
          m`$\dfrac{28.80}{960} = 0.03 = 3\%$`,
          m`**Answer:** 3% (the yearly interest rate)`
        ]
      }
    ],

    /* ---------------------------------------------------------------------- *
     * Twins: one problem like each problem above (same skill, new numbers).
     * ---------------------------------------------------------------------- */
    twins: {
      's1-a': {
        type: 'mc',
        prompt: m`Mo guessed a movie was 45 minutes long. It was actually 60 minutes. What is the percent error?`,
        options: [m`$33\frac{1}{3}\%$`, '25%', '15%', '75%'],
        correct: 1,
        hints: [PE, m`Divide by the actual length, 60.`],
        steps: [m`Error: $\lvert 45 - 60 \rvert = 15$`, m`$\dfrac{15}{60} = 0.25$`, m`**Answer:** 25%`]
      },
      's1-b': {
        type: 'number',
        prompt: m`A scale shows that a bag weighs 4.9 kg. It actually weighs 5 kg. What is the percent error?`,
        answer: '2', unit: '%',
        hints: [PE, m`The error is 0.1 kg.`],
        steps: [m`Error: $\lvert 4.9 - 5 \rvert = 0.1$`, m`$\dfrac{0.1}{5} = 0.02 = 2\%$`, m`**Answer:** 2%`]
      },
      's1-c': {
        type: 'number',
        prompt: m`Rio guessed there were 330 marbles in a jar. There were actually 300. What is the percent error?`,
        answer: '10', unit: '%',
        hints: [PE, m`The error is $\lvert 330 - 300 \rvert = 30$.`],
        steps: [m`Error: 30`, m`$\dfrac{30}{300} = 0.1 = 10\%$`, m`**Answer:** 10%`]
      },
      's2-a': {
        type: 'parts',
        prompt: m`A club wants to sell 400 cookies. Dan sold 92, Eva sold 75, and Finn sold 85.`,
        parts: [
          { label: 'A', prompt: 'Which proportion finds the percent of the goal they sold?', type: 'mc', options: [m`$\dfrac{400}{252} = \dfrac{p}{100}$`, m`$\dfrac{252}{400} = \dfrac{p}{100}$`, m`$\dfrac{252}{100} = \dfrac{p}{400}$`, m`$\dfrac{92}{400} = \dfrac{p}{100}$`], correct: 1 },
          { label: 'B', prompt: 'What percent of the goal did they sell?', type: 'number', answer: '63', unit: '%' },
          { label: 'C', prompt: 'What percent is still not sold?', type: 'number', answer: '37', unit: '%' }
        ],
        hints: [m`$92 + 75 + 85 = 252$`, m`Not sold $= 100\% -$ sold`],
        steps: [m`Sold: $92 + 75 + 85 = 252$`, m`$\dfrac{252}{400} = \dfrac{p}{100}$, so $p = 63$.`, m`Not sold: $100\% - 63\% = 37\%$`]
      },
      's2-b': {
        type: 'parts',
        prompt: m`A book has 500 pages. Kai read 120 pages, then 85 pages, then 105 pages.`,
        parts: [
          { label: 'A', prompt: 'What percent of the book has he read?', type: 'number', answer: '62', unit: '%' },
          { label: 'B', prompt: 'What percent is left?', type: 'number', answer: '38', unit: '%' }
        ],
        hints: [m`$120 + 85 + 105 = 310$`, m`$310 \div 500$`],
        steps: [m`Read: $120 + 85 + 105 = 310$`, m`$\dfrac{310}{500} = 0.62 = 62\%$`, m`Left: $100\% - 62\% = 38\%$`]
      },
      's2-c': {
        type: 'parts',
        prompt: m`A biking goal is 60 miles. Three riders rode 9.5, 14, and 12.5 miles.`,
        parts: [
          { label: 'A', prompt: 'What percent of the goal did they ride?', type: 'number', answer: '60', unit: '%' },
          { label: 'B', prompt: 'What percent is left?', type: 'number', answer: '40', unit: '%' }
        ],
        hints: [m`$9.5 + 14 + 12.5 = 36$`, m`$36 \div 60$`],
        steps: [m`Rode: $9.5 + 14 + 12.5 = 36$ miles`, m`$\dfrac{36}{60} = 0.6 = 60\%$`, m`Left: $100\% - 60\% = 40\%$`]
      },
      's3-a': {
        type: 'number',
        prompt: m`A store marks up a backpack by 35%. The selling price is \$60.75. What did the backpack cost the store?`,
        answer: '45', prefix: '$',
        hints: [m`Selling price $= 135\%$ of the cost.`, m`$60.75 \div 1.35$`],
        steps: [m`$1.35c = 60.75$`, m`$c = 60.75 \div 1.35 = 45$`, m`**Answer:** \$45`]
      },
      's3-b': {
        type: 'number',
        prompt: m`A shop marks up a clock by 60%. The selling price is \$88. What was the original cost?`,
        answer: '55', prefix: '$',
        hints: [m`Selling price $= 160\%$ of the cost.`, m`$88 \div 1.6$`],
        steps: [m`$1.6c = 88$`, m`$c = 88 \div 1.6 = 55$`, m`**Answer:** \$55`]
      },
      's3-c': {
        type: 'parts',
        prompt: m`A shop buys a vase for \$40 and sells it for \$54.`,
        parts: [
          { label: 'A', prompt: 'What is the percent markup?', type: 'number', answer: '35', unit: '%' },
          { label: 'B', prompt: m`At the same percent markup, what is the selling price of an item that costs \$80?`, type: 'number', answer: '108', prefix: '$' }
        ],
        hints: [m`Markup: $54 - 40 = 14$`, m`$1.35 \times 80$`],
        steps: [m`$\dfrac{14}{40} = 0.35 = 35\%$`, m`$1.35 \times 80 = 108$`, m`**Answer:** A) 35% $\;$ B) \$108`]
      },
      's4-a': {
        type: 'number',
        prompt: m`Omar puts \$900 in an account with simple interest. After 4 years, he has earned \$144. What is the interest rate?`,
        answer: '4', unit: '%',
        hints: [m`$144 = 900 \times r \times 4$`, m`$900 \times 4 = 3{,}600$`],
        steps: [m`$144 = 3{,}600r$`, m`$r = 144 \div 3{,}600 = 0.04$`, m`**Answer:** 4%`]
      },
      's4-b': {
        type: 'number',
        prompt: m`A \$2,400 deposit earns \$108 in simple interest in 2 years. What is the interest rate?`,
        answer: '2.25', unit: '%',
        hints: [m`$108 = 2{,}400 \times r \times 2$`, m`$2{,}400 \times 2 = 4{,}800$`],
        steps: [m`$108 = 4{,}800r$`, m`$r = 108 \div 4{,}800 = 0.0225$`, m`**Answer:** 2.25%`]
      },
      's4-c': {
        type: 'parts',
        prompt: m`A \$1,600 loan has simple interest. After 3 years, the interest is \$132.`,
        parts: [
          { label: 'A', prompt: 'What is the interest rate?', type: 'number', answer: '2.75', unit: '%' },
          { label: 'B', prompt: 'At the same rate, how much interest would there be after 5 years?', type: 'number', answer: '220', prefix: '$' }
        ],
        hints: [m`$132 = 1{,}600 \times r \times 3$`, m`One year: $132 \div 3 = 44$`],
        steps: [m`$132 = 4{,}800r$, so $r = 0.0275 = 2.75\%$.`, m`5 years: $44 \times 5 = 220$`, m`**Answer:** A) 2.75% $\;$ B) \$220`]
      },
      's5-a': {
        type: 'parts',
        prompt: m`A meal costs \$30.00. The sales tax is 7%. A tip is added to the bill with tax.`,
        parts: [
          { label: 'A', prompt: 'What is the bill with tax?', type: 'number', answer: '32.10', prefix: '$' },
          { label: 'B', prompt: m`The total paid was \$35.31. What percent tip was left?`, type: 'number', answer: '10', unit: '%' }
        ],
        hints: [m`$1.07 \times 30$`, m`Tip $\div$ bill with tax`],
        steps: [m`Bill with tax: $1.07 \times 30 = 32.10$`, m`Tip: $35.31 - 32.10 = 3.21$`, m`$\dfrac{3.21}{32.10} = 0.1 = 10\%$`]
      },
      's5-b': {
        type: 'parts',
        prompt: m`A dinner costs \$50.00. The sales tax is 4%. The tip is figured on the bill with tax.`,
        parts: [
          { label: 'A', prompt: 'What is the bill with tax?', type: 'number', answer: '52', prefix: '$' },
          { label: 'B', prompt: m`The total paid was \$61.36. What percent tip was left?`, type: 'number', answer: '18', unit: '%' }
        ],
        hints: [m`$1.04 \times 50$`, m`$61.36 - 52$`],
        steps: [m`Bill with tax: $1.04 \times 50 = 52$`, m`Tip: $61.36 - 52 = 9.36$`, m`$\dfrac{9.36}{52} = 0.18 = 18\%$`]
      },
      's5-c': {
        type: 'parts',
        prompt: m`A party's meal costs \$80.00. The sales tax is 6%. They leave a 25% tip on the bill with tax.`,
        parts: [
          { label: 'A', prompt: 'What is the bill with tax?', type: 'number', answer: '84.80', prefix: '$' },
          { label: 'B', prompt: 'What is the total with tax and tip?', type: 'number', answer: '106', prefix: '$' }
        ],
        hints: [m`$1.06 \times 80$`, m`Tip: $0.25 \times 84.80$`],
        steps: [m`Bill with tax: $1.06 \times 80 = 84.80$`, m`Tip: $0.25 \times 84.80 = 21.20$`, m`Total: $84.80 + 21.20 = 106$`]
      },
      's6-a': {
        type: 'parts',
        prompt: m`On Team A, 60% of the 45 players are in seventh grade. On Team B, 35% of the 80 players are in seventh grade.`,
        parts: [
          { label: 'A', prompt: 'Which team has more seventh graders?', type: 'mc', options: ['Team A', 'Team B', 'They have the same number.'], correct: 1 },
          { label: 'B', prompt: 'How many more?', type: 'number', answer: '1', unit: 'player' }
        ],
        hints: [m`$0.60 \times 45$`, m`$0.35 \times 80$`],
        steps: [m`Team A: $0.60 \times 45 = 27$`, m`Team B: $0.35 \times 80 = 28$`, m`$28 - 27 = 1$`]
      },
      's6-b': {
        type: 'parts',
        prompt: m`In Town A, 22% of 650 homes have solar panels. In Town B, 26% of 500 homes have solar panels.`,
        parts: [
          { label: 'A', prompt: 'Which town has more homes with solar panels?', type: 'mc', options: ['Town A', 'Town B', 'They have the same number.'], correct: 0 },
          { label: 'B', prompt: 'How many more?', type: 'number', answer: '13', unit: 'homes' }
        ],
        hints: [m`$0.22 \times 650$`, m`$0.26 \times 500$`],
        steps: [m`Town A: $0.22 \times 650 = 143$`, m`Town B: $0.26 \times 500 = 130$`, m`$143 - 130 = 13$`]
      },
      's6-c': {
        type: 'mc',
        prompt: m`At Shop A, 15% of 260 customers paid with cash. At Shop B, 12% of 350 customers paid with cash. Which statement is true?`,
        options: [
          'Shop A had more cash customers because 15% is greater than 12%.',
          'Shop A had 3 more cash customers than Shop B.',
          'Shop B had 3 more cash customers than Shop A.',
          'Both shops had the same number of cash customers.'
        ],
        correct: 2,
        hints: [m`Find each number. Don't just compare the percents.`, m`$0.15 \times 260$ and $0.12 \times 350$`],
        steps: [m`Shop A: $0.15 \times 260 = 39$`, m`Shop B: $0.12 \times 350 = 42$`, m`$42 - 39 = 3$, so Shop B had 3 more.`]
      },
      's7-a': {
        type: 'number',
        prompt: m`A plant was 16 cm tall. It grew 3 cm one week and 5 cm the next week. What is the percent increase in its height?`,
        answer: '50', unit: '%',
        hints: [m`Total growth: $3 + 5 = 8$`, m`Divide by the original height, 16.`],
        steps: [m`Increase: $3 + 5 = 8$ cm`, m`$\dfrac{8}{16} = 0.5 = 50\%$`, m`**Answer:** 50% increase`]
      },
      's7-b': {
        type: 'number',
        prompt: m`Zara had \$320 in savings. She deposited \$64 and then \$56. What is the percent increase in her savings?`,
        answer: '37.5', unit: '%',
        hints: [m`$64 + 56 = 120$`, m`$120 \div 320$`],
        steps: [m`Increase: $64 + 56 = 120$`, m`$\dfrac{120}{320} = 0.375 = 37.5\%$`, m`**Answer:** 37.5% increase`]
      },
      's7-c': {
        type: 'mc',
        prompt: m`The price of a scooter dropped from \$80 to \$68. What is the percent change?`,
        options: ['12% decrease', '15% increase', '15% decrease', '85% decrease'],
        correct: 2,
        hints: [m`Change: $80 - 68 = 12$`, m`Divide by the original price, 80.`],
        steps: [m`Change: $80 - 68 = 12$ (down)`, m`$\dfrac{12}{80} = 0.15 = 15\%$`, m`**Answer:** 15% decrease`]
      },
      's8-a': {
        type: 'mc',
        prompt: m`A board game is 25% off. The original price is \$52. What is the sale price?`,
        options: [m`\$13.00`, m`\$27.00`, m`\$39.00`, m`\$65.00`],
        correct: 2,
        hints: [m`Discount: $0.25 \times 52$`, m`Or pay 75%.`],
        steps: [m`Discount: $0.25 \times 52 = 13$`, m`Sale price: $52 - 13 = 39$`, m`**Answer:** \$39.00`]
      },
      's8-b': {
        type: 'number',
        prompt: m`A pair of skates is marked down 35% from \$86. What is the sale price?`,
        answer: '55.90', prefix: '$',
        hints: [m`Pay $65\%$.`, m`$0.65 \times 86$`],
        steps: [m`Discount: $0.35 \times 86 = 30.10$`, m`Sale price: $86 - 30.10 = 55.90$`, m`**Answer:** \$55.90`]
      },
      's8-c': {
        type: 'parts',
        prompt: m`A lamp was \$50. Now it is on sale for \$41.`,
        parts: [
          { label: 'A', prompt: 'What is the percent markdown?', type: 'number', answer: '18', unit: '%' },
          { label: 'B', prompt: m`At the same percent markdown, what is the sale price of a \$75 rug?`, type: 'number', answer: '61.50', prefix: '$' }
        ],
        hints: [m`Markdown: $50 - 41 = 9$`, m`Pay 82% of \$75.`],
        steps: [m`$\dfrac{9}{50} = 0.18 = 18\%$`, m`$0.82 \times 75 = 61.50$`, m`**Answer:** A) 18% $\;$ B) \$61.50`]
      },
      's9-a': {
        type: 'number',
        prompt: m`225% of a number is 81. What is the number?`,
        answer: '36',
        hints: [m`$81 = 2.25n$`, m`$81 \div 2.25$`],
        steps: [m`$81 = 2.25n$`, m`$n = 81 \div 2.25 = 36$`, m`**Answer:** 36`]
      },
      's9-b': {
        type: 'number',
        prompt: m`51 is 34% of what number?`,
        answer: '150',
        hints: [m`$51 = 0.34w$`, m`$51 \div 0.34$`],
        steps: [m`$51 = 0.34w$`, m`$w = 51 \div 0.34 = 150$`, m`**Answer:** 150`]
      },
      's9-c': {
        type: 'mc',
        prompt: m`A swimmer has swum 238.5 m. That is 45% of the race. How long is the race?`,
        options: ['107.33 m', '283.5 m', '530 m', '193.5 m'],
        correct: 2,
        hints: [m`$238.5 = 0.45d$`, m`The race is longer than 238.5 m.`],
        steps: [m`$238.5 = 0.45d$`, m`$d = 238.5 \div 0.45 = 530$`, m`**Answer:** 530 m`]
      },
      's10-a': {
        type: 'parts',
        prompt: m`A recipe makes 6 cups of soup. Mia wants to make 15% more. She says, "$0.15 \times 6 = 0.9$, so I will make 0.9 cup."`,
        parts: [
          { label: 'A', prompt: 'What mistake did Mia make?', type: 'mc', options: ['She should have divided 6 by 0.15.', 'She made no mistake.', 'She found only the extra amount, not the new total.', 'She used 15 instead of 0.15.'], correct: 2 },
          { label: 'B', prompt: 'How many cups should she make?', type: 'number', answer: '6.9', unit: 'cups' }
        ],
        hints: [m`0.9 cup is the **extra** 15%.`, m`$6 + 0.9$`],
        steps: [m`$0.15 \times 6 = 0.9$ is only the extra amount.`, m`New total: $6 + 0.9 = 6.9$ cups (same as $1.15 \times 6$).`]
      },
      's10-b': {
        type: 'number',
        prompt: m`A painter has 4.5 liters of paint. He needs 40% more paint than that. How many liters does he need in all?`,
        answer: '6.3', unit: 'L',
        hints: [m`Extra: $0.4 \times 4.5$`, m`Add it to 4.5.`],
        steps: [m`Extra: $0.4 \times 4.5 = 1.8$`, m`Total: $4.5 + 1.8 = 6.3$`, m`**Answer:** 6.3 L`]
      },
      's10-c': {
        type: 'number',
        prompt: m`A fence is 24 ft long. It will be made 12.5% longer. How long will it be?`,
        answer: '27', unit: 'ft',
        hints: [m`Extra: $0.125 \times 24$`, m`Or: $1.125 \times 24$`],
        steps: [m`Extra: $0.125 \times 24 = 3$`, m`New length: $24 + 3 = 27$`, m`**Answer:** 27 ft`]
      },
      's11-a': {
        type: 'number',
        prompt: m`An account earns 3% simple interest. After 4 years, it has earned \$150. How much was deposited?`,
        answer: '1250', prefix: '$',
        hints: [m`$150 = P \times 0.03 \times 4$`, m`$0.03 \times 4 = 0.12$`],
        steps: [m`$150 = 0.12P$`, m`$P = 150 \div 0.12 = 1{,}250$`, m`**Answer:** \$1,250`]
      },
      's11-b': {
        type: 'number',
        prompt: m`A loan has a simple interest rate of 1.5%. After 5 years, the interest is \$63. How much was borrowed?`,
        answer: '840', prefix: '$',
        hints: [m`$63 = P \times 0.015 \times 5$`, m`$0.015 \times 5 = 0.075$`],
        steps: [m`$63 = 0.075P$`, m`$P = 63 \div 0.075 = 840$`, m`**Answer:** \$840`]
      },
      's11-c': {
        type: 'parts',
        prompt: m`Liv's savings earned \$99 in simple interest in 2 years at 4.5%.`,
        parts: [
          { label: 'A', prompt: 'What was the principal?', type: 'number', answer: '1100', prefix: '$' },
          { label: 'B', prompt: 'What is the balance (principal plus interest)?', type: 'number', answer: '1199', prefix: '$' }
        ],
        hints: [m`$99 = P \times 0.045 \times 2$`, m`Balance $= P + 99$`],
        steps: [m`$99 = 0.09P$, so $P = 1{,}100$.`, m`Balance: $1{,}100 + 99 = 1{,}199$`, m`**Answer:** A) \$1,100 $\;$ B) \$1,199`]
      },
      's12-a': {
        type: 'number',
        prompt: m`The percent bar shows 60% of 35. What number goes where the question mark is?`,
        image: img('bar-60-of-35', 'A percent bar from 0% to 100%. The first 60% is shaded. Below it, an amount bar with a whole of 35. The shaded amount is a question mark.'),
        answer: '21',
        hints: [m`$0.60 \times 35$`, m`10% of 35 is 3.5.`],
        steps: [m`$0.60 \times 35 = 21$`, m`Or: $6 \times 3.5 = 21$`, m`**Answer:** 21`]
      },
      's12-b': {
        type: 'number',
        prompt: m`The percent bar shows that 15% of a number is 12. What is the whole?`,
        image: img('bar-15-is-12', 'A percent bar from 0% to 100%. The first 15% is shaded. Below it, an amount bar: the shaded part is 12 and the whole is a question mark.'),
        answer: '80',
        hints: [m`$12 = 0.15w$`, m`5% is $12 \div 3 = 4$.`],
        steps: [m`5%: $12 \div 3 = 4$`, m`100%: $4 \times 20 = 80$`, m`**Answer:** 80`]
      },
      's12-c': {
        type: 'number',
        prompt: m`The percent bar shows a part of 18 out of a whole of 24. What percent goes where the question mark is?`,
        image: img('bar-18-of-24', 'A percent bar from 0% to 100%. The shaded percent is a question mark. Below it, an amount bar: the shaded part is 18 and the whole is 24.'),
        answer: '75', unit: '%',
        hints: [m`$\dfrac{18}{24}$`, m`Simplify first.`],
        steps: [m`$\dfrac{18}{24} = \dfrac{3}{4}$`, m`$\dfrac{3}{4} = 75\%$`, m`**Answer:** 75%`]
      },
      's13-a': {
        type: 'number',
        prompt: m`An account with \$1,800 earns \$2.25 in interest each day. What percent of the principal is the interest earned in 4 days?`,
        answer: '0.5', unit: '%',
        hints: [m`$2.25 \times 4$`, m`Divide by 1,800.`],
        steps: [m`$2.25 \times 4 = 9$`, m`$\dfrac{9}{1{,}800} = 0.005 = 0.5\%$`, m`**Answer:** 0.5%`]
      },
      's13-b': {
        type: 'number',
        prompt: m`A savings account with \$1,400 earns \$3.50 in interest each week. What percent of the principal is the interest earned in 4 weeks?`,
        answer: '1', unit: '%',
        hints: [m`$3.50 \times 4$`, m`Divide by 1,400.`],
        steps: [m`$3.50 \times 4 = 14$`, m`$\dfrac{14}{1{,}400} = 0.01 = 1\%$`, m`**Answer:** 1%`]
      },
      's13-c': {
        type: 'number',
        prompt: m`A \$1,050 deposit earns \$1.75 in interest each month. What percent of the principal does it earn in one year?`,
        answer: '2', unit: '%',
        hints: [m`$1.75 \times 12$`, m`Divide by 1,050.`],
        steps: [m`$1.75 \times 12 = 21$`, m`$\dfrac{21}{1{,}050} = 0.02 = 2\%$`, m`**Answer:** 2%`]
      }
    }
  });
})();
