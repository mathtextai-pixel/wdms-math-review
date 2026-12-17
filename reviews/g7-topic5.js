/*
 * Grade 7 · Topic 5 Test Review — Solve Problems Using Equations and Inequalities (Lessons 5-1 to 5-7)
 *
 * The sections follow the question types on the Topic 5 Assessment, in test order,
 * with one extra skill (when to reverse the inequality symbol) right before the last one.
 * The problems come from Lessons 5-1 to 5-7 (not from the test itself).
 * Number-line graphs are described in words.
 *
 * Text rules:  $...$ is math,  \$ is a dollar sign,  **bold**,  a blank line starts a new paragraph.
 */
(function () {
  var m = String.raw;

  WDMS.registerReview({
    id: 'g7-topic5',
    grade: 7,
    assessment: 'test',
    learning: true,
    title: 'Topic 5 Test Review',
    subtitle: 'Equations and Inequalities',

    sections: [
      { id: 's1', title: 'Write a two-step equation', lesson: '5-1', blurb: 'Turn a savings story into an equation.' },
      { id: 's2', title: 'Write and solve a one-step inequality', lesson: '5-5', blurb: 'At least, no more than: write it, solve it, explain it.' },
      { id: 's3', title: 'Write a budget inequality', lesson: '5-6', blurb: 'A one-time cost plus a cost for each item.' },
      { id: 's4', title: 'Inequalities with addition and subtraction', lesson: '5-4', blurb: 'Solve, then describe the graph.' },
      { id: 's5', title: 'Solve a two-step equation', lesson: '5-2', blurb: 'Undo the addition or subtraction first.' },
      { id: 's6', title: 'Equations with parentheses', lesson: '5-3', blurb: 'Distribute, then solve.' },
      { id: 's7', title: 'Two-step inequalities with fractions', lesson: '5-6', blurb: 'Solve just like an equation, then check the symbol.' },
      { id: 's8', title: 'When to reverse the symbol', lesson: '5-5', blurb: 'Multiplying or dividing by a negative flips the inequality.' },
      { id: 's9', title: 'Multi-step inequalities', lesson: '5-7', blurb: 'Combine like terms, then solve and graph.' }
    ],

    problems: [
      /* ------------------------------------------------------------------ *
       * 1 · Write a two-step equation (Lesson 5-1)
       * ------------------------------------------------------------------ */
      {
        id: 's1-a', section: 's1', type: 'mc',
        prompt: m`Leah needs \$96.50 for a jacket. She already has \$14. She will earn the rest by babysitting for 11 hours. Which equation can be solved to find $h$, Leah's hourly pay?`,
        options: [m`$96.50 = 14 + 11h$`, m`$96.50 = 11 + 14h$`, m`$14 = 96.50 + 11h$`, m`$96.50 + 14 = 11h$`],
        correct: 0,
        hints: [
          m`The total she needs goes on one side. What she has plus what she earns goes on the other side.`,
          m`She earns $h$ dollars for each of 11 hours. That is $11h$.`
        ],
        steps: [
          m`Total needed: \$96.50`,
          m`Money she has + money she earns: $14 + 11h$`,
          m`**Answer:** $96.50 = 14 + 11h$`
        ]
      },
      {
        id: 's1-b', section: 's1', type: 'expr',
        prompt: m`Jay needs \$125 for skates. He has \$20 saved. He will earn the rest by working 14 hours. Complete the equation to find $h$, Jay's hourly pay.`,
        answer: '20 + 14h', prefix: '125 =',
        hints: [
          m`Start with the \$20 he already has.`,
          m`Add what he earns: 14 hours at $h$ dollars an hour.`
        ],
        steps: [
          m`He has \$20. He earns $14h$.`,
          m`Together they make \$125: $125 = 20 + 14h$`,
          m`**Answer:** $125 = 20 + 14h$`
        ]
      },
      {
        id: 's1-c', section: 's1', type: 'parts',
        prompt: m`Sam needs \$61.40 for a video game. He has \$12.40. He will earn the rest by raking leaves for 7 hours.`,
        parts: [
          { label: 'A', prompt: m`Which equation can be solved to find $h$, Sam's hourly pay?`, type: 'mc', options: [m`$61.40 = 7 + 12.40h$`, m`$61.40 = 12.40 + 7h$`, m`$12.40 = 61.40 + 7h$`, m`$7h = 61.40 + 12.40$`], correct: 1 },
          { label: 'B', prompt: 'How much does Sam earn each hour?', type: 'number', answer: '7', prefix: '$' }
        ],
        hints: [
          m`He has \$12.40 and earns $7h$. Together that is \$61.40.`,
          m`Subtract 12.40 from both sides, then divide by 7.`
        ],
        steps: [
          m`Equation: $61.40 = 12.40 + 7h$`,
          m`Subtract 12.40: $49 = 7h$`,
          m`Divide by 7: $h = 7$`,
          m`**Answer:** A) $61.40 = 12.40 + 7h$ $\;$ B) \$7 per hour`
        ]
      },
      {
        id: 's1-d', section: 's1', type: 'mc',
        prompt: m`Which situation can be represented by $85 = 25 + 6x$?`,
        options: [
          m`Mo has \$6. He earns \$25 an hour for $x$ hours and ends up with \$85.`,
          m`Mo has \$85. He spends \$25 and then \$6 each day for $x$ days.`,
          m`Mo has \$25. He saves \$6 a week for $x$ weeks and ends up with \$85.`,
          m`Mo has \$25 and \$6. He spends \$85 on $x$ items.`
        ],
        correct: 2,
        hints: [
          m`25 is added once: it is the starting amount.`,
          m`$6x$ means 6 is added again and again, once for each of $x$.`
        ],
        steps: [
          m`Starting amount: 25. Amount added each time: 6.`,
          m`After $x$ times, the total is 85.`,
          m`**Answer:** Mo has \$25, saves \$6 a week for $x$ weeks, and ends up with \$85.`
        ]
      },

      /* ------------------------------------------------------------------ *
       * 2 · Write and solve a one-step inequality (Lesson 5-5)
       * ------------------------------------------------------------------ */
      {
        id: 's2-a', section: 's2', type: 'parts',
        prompt: m`A trucker drives 420 miles each day. How many days, $d$, must she drive to go **at least** 2,100 miles?`,
        parts: [
          { label: 'A', prompt: 'Which inequality represents the situation?', type: 'mc', options: [m`$420d \le 2{,}100$`, m`$420d \ge 2{,}100$`, m`$420 + d \ge 2{,}100$`, m`$2{,}100d \ge 420$`], correct: 1 },
          { label: 'B', prompt: 'Solve the inequality.', type: 'ineq', answer: 'd >= 5' },
          { label: 'C', prompt: 'What does the solution mean?', type: 'mc', options: ['She must drive exactly 5 days.', 'She must drive at most 5 days.', 'She must drive at least 5 days.', 'She must drive fewer than 5 days.'], correct: 2 }
        ],
        hints: [
          m`$d$ days at 420 miles a day is $420d$ miles. "At least" means $\ge$.`,
          m`Divide both sides by 420. Dividing by a positive number does not change the symbol.`
        ],
        steps: [
          m`Inequality: $420d \ge 2{,}100$`,
          m`Divide both sides by 420: $d \ge 5$`,
          m`She must drive **at least 5 days** to go 2,100 miles or more.`
        ]
      },
      {
        id: 's2-b', section: 's2', type: 'parts',
        prompt: m`A printer prints 45 pages per minute. Ms. Ruiz wants to print **no more than** 900 pages. Let $m$ be the number of minutes.`,
        parts: [
          { label: 'A', prompt: 'Which inequality represents the situation?', type: 'mc', options: [m`$45m \ge 900$`, m`$45m < 900$`, m`$45m \le 900$`, m`$m + 45 \le 900$`], correct: 2 },
          { label: 'B', prompt: 'Solve the inequality.', type: 'ineq', answer: 'm <= 20' }
        ],
        hints: [
          m`"No more than" means that amount or less: $\le$.`,
          m`Divide both sides by 45.`
        ],
        steps: [
          m`Inequality: $45m \le 900$`,
          m`Divide by 45: $m \le 20$`,
          m`**Answer:** A) $45m \le 900$ $\;$ B) $m \le 20$, so the printer can run for at most 20 minutes.`
        ]
      },
      {
        id: 's2-c', section: 's2', type: 'ineq',
        prompt: m`Solve the inequality. $\quad \dfrac{n}{4} > -3$`,
        answer: 'n > -12',
        hints: [
          m`Multiply both sides by 4.`,
          m`Multiplying by a **positive** number keeps the symbol the same.`
        ],
        steps: [
          m`Multiply both sides by 4: $n > -3 \times 4$`,
          m`$n > -12$`,
          m`**Answer:** $n > -12$`
        ]
      },
      {
        id: 's2-d', section: 's2', type: 'parts',
        prompt: m`A ferry can carry **at most** 3,600 pounds of cargo. Each crate weighs 150 pounds. Let $c$ be the number of crates.`,
        parts: [
          { label: 'A', prompt: 'Solve the inequality you write for the number of crates.', type: 'ineq', answer: 'c <= 24' },
          { label: 'B', prompt: 'What does the solution mean?', type: 'mc', options: ['The ferry must carry at least 24 crates.', 'The ferry can carry 24 crates or fewer.', 'The ferry can carry more than 24 crates.', 'The ferry carries exactly 24 crates.'], correct: 1 }
        ],
        hints: [
          m`The inequality is $150c \le 3{,}600$.`,
          m`Divide both sides by 150.`
        ],
        steps: [
          m`$150c \le 3{,}600$`,
          m`Divide by 150: $c \le 24$`,
          m`The ferry can carry **24 crates or fewer**.`
        ]
      },

      /* ------------------------------------------------------------------ *
       * 3 · Write a budget inequality (Lesson 5-6)
       * ------------------------------------------------------------------ */
      {
        id: 's3-a', section: 's3', type: 'mc',
        prompt: m`Omar budgets \$120 for a bowling league. Shoe rental is \$14.50, and each game costs \$8.50. Which inequality represents the number of games, $g$, Omar can bowl and stay within his budget?`,
        options: [m`$120 \ge 8.50g + 14.50$`, m`$120 \le 8.50g + 14.50$`, m`$120 \ge 14.50g + 8.50$`, m`$120 \ge 8.50 + 14.50 + g$`],
        correct: 0,
        hints: [
          m`The shoe rental is paid once. Each game costs $8.50$, so $g$ games cost $8.50g$.`,
          m`"Within his budget" means the total can be 120 or less.`
        ],
        steps: [
          m`Total cost: $8.50g + 14.50$`,
          m`The budget must be greater than or equal to the cost.`,
          m`**Answer:** $120 \ge 8.50g + 14.50$`
        ]
      },
      {
        id: 's3-b', section: 's3', type: 'parts',
        prompt: m`Lia budgets \$250 for guitar lessons. She buys strings for \$25.50, and each lesson costs \$22.45. Let $\ell$ be the number of lessons.`,
        parts: [
          { label: 'A', prompt: 'Which inequality represents the situation?', type: 'mc', options: [m`$250 \le 22.45\ell + 25.50$`, m`$250 \ge 25.50\ell + 22.45$`, m`$250 \ge 22.45\ell + 25.50$`, m`$250 > 22.45\ell - 25.50$`], correct: 2 },
          { label: 'B', prompt: 'What is the greatest number of lessons she can take?', type: 'number', answer: '10', unit: 'lessons' }
        ],
        hints: [
          m`Subtract the cost of the strings from the budget first.`,
          m`$250 - 25.50 = 224.50$. How many \$22.45 lessons fit?`
        ],
        steps: [
          m`$250 \ge 22.45\ell + 25.50$`,
          m`Subtract 25.50: $224.50 \ge 22.45\ell$`,
          m`Divide by 22.45: $10 \ge \ell$, so $\ell \le 10$`,
          m`**Answer:** A) $250 \ge 22.45\ell + 25.50$ $\;$ B) 10 lessons`
        ]
      },
      {
        id: 's3-c', section: 's3', type: 'ineq',
        prompt: m`A phone plan costs \$30 a month plus \$4.50 for each gigabyte of data. Kim can spend **at most** \$75 a month. Write and solve an inequality for the gigabytes, $g$, she can use.`,
        answer: 'g <= 10',
        hints: [
          m`The inequality is $30 + 4.50g \le 75$.`,
          m`Subtract 30, then divide by 4.50.`
        ],
        steps: [
          m`$30 + 4.50g \le 75$`,
          m`Subtract 30: $4.50g \le 45$`,
          m`Divide by 4.50: $g \le 10$`,
          m`**Answer:** $g \le 10$. Kim can use 10 gigabytes or less.`
        ]
      },
      {
        id: 's3-d', section: 's3', type: 'mc',
        prompt: m`A class needs to raise **more than** \$600 for a trip. It already has \$180 and sells cards for \$3.50 each. Which inequality represents the number of cards, $c$, the class must sell?`,
        options: [m`$3.50c + 180 \ge 600$`, m`$3.50c + 180 > 600$`, m`$3.50c + 180 < 600$`, m`$180c + 3.50 > 600$`],
        correct: 1,
        hints: [
          m`Money raised: the \$180 it has plus $3.50c$ from cards.`,
          m`"More than" uses $>$, not $\ge$.`
        ],
        steps: [
          m`Money raised: $3.50c + 180$`,
          m`It must be **more than** 600: use $>$.`,
          m`**Answer:** $3.50c + 180 > 600$`
        ]
      },

      /* ------------------------------------------------------------------ *
       * 4 · Inequalities with addition and subtraction (Lesson 5-4)
       * ------------------------------------------------------------------ */
      {
        id: 's4-a', section: 's4', type: 'parts',
        prompt: m`A petition needs **at least** 150 signatures. Rosa has collected 87. Let $s$ be the number of signatures she still needs.`,
        parts: [
          { label: 'A', prompt: 'Solve the inequality you write for the signatures still needed.', type: 'ineq', answer: 's >= 63' },
          { label: 'B', prompt: 'Which describes the graph of the solution?', type: 'mc', options: ['Open circle at 63, shaded left', 'Closed circle at 63, shaded left', 'Open circle at 63, shaded right', 'Closed circle at 63, shaded right'], correct: 3 }
        ],
        hints: [
          m`The inequality is $s + 87 \ge 150$. Subtract 87 from both sides.`,
          m`$\ge$ includes the number, so the circle is closed.`
        ],
        steps: [
          m`$s + 87 \ge 150$`,
          m`Subtract 87: $s \ge 63$`,
          m`Closed circle at 63 (63 is included), shaded right (greater).`,
          m`Rosa needs **at least 63** more signatures.`
        ]
      },
      {
        id: 's4-b', section: 's4', type: 'ineq',
        prompt: m`Solve the inequality. $\quad y - 4.5 < -2$`,
        answer: 'y < 2.5',
        hints: [
          m`Add 4.5 to both sides.`,
          m`$-2 + 4.5$: start at $-2$ and move 4.5 to the right.`
        ],
        steps: [
          m`Add 4.5 to both sides: $y < -2 + 4.5$`,
          m`$y < 2.5$`,
          m`**Answer:** $y < 2.5$`
        ]
      },
      {
        id: 's4-c', section: 's4', type: 'ineq',
        prompt: m`Solve the inequality. $\quad \frac{5}{6} \ge b + \frac{1}{3}$`,
        answer: 'b <= 1/2',
        hints: [
          m`Subtract $\frac{1}{3}$ from both sides. Write it as $\frac{2}{6}$.`,
          m`$\frac{1}{2} \ge b$ is the same as $b \le \frac{1}{2}$.`
        ],
        steps: [
          m`Subtract $\frac{1}{3}$: $\frac{5}{6} - \frac{2}{6} \ge b$`,
          m`$\frac{3}{6} \ge b$, so $\frac{1}{2} \ge b$`,
          m`Read it with $b$ first: $b \le \frac{1}{2}$`,
          m`**Answer:** $b \le \frac{1}{2}$`
        ]
      },
      {
        id: 's4-d', section: 's4', type: 'mc',
        prompt: m`Which describes the graph of the solution of $x + 9 > 5$?`,
        options: ['Open circle at −4, shaded right', 'Closed circle at −4, shaded right', 'Open circle at 14, shaded right', 'Open circle at −4, shaded left'],
        correct: 0,
        hints: [
          m`Subtract 9 from both sides.`,
          m`$>$ uses an open circle. "Greater than" is to the right.`
        ],
        steps: [
          m`Subtract 9: $x > 5 - 9$, so $x > -4$`,
          m`$-4$ is not included: **open** circle. Greater: shade **right**.`,
          m`**Answer:** Open circle at $-4$, shaded right`
        ]
      },

      /* ------------------------------------------------------------------ *
       * 5 · Solve a two-step equation (Lesson 5-2)
       * ------------------------------------------------------------------ */
      {
        id: 's5-a', section: 's5', type: 'number',
        prompt: m`Pizzas cost \$11.75 each. The total for an order is \$63.25, including a \$4.50 delivery fee. Write and solve an equation to find $x$, the number of pizzas.`,
        answer: '5', unit: 'pizzas',
        hints: [
          m`The equation is $11.75x + 4.50 = 63.25$.`,
          m`Subtract the delivery fee first, then divide.`
        ],
        steps: [
          m`$11.75x + 4.50 = 63.25$`,
          m`Subtract 4.50: $11.75x = 58.75$`,
          m`Divide by 11.75: $x = 5$`,
          m`**Answer:** 5 pizzas`
        ]
      },
      {
        id: 's5-b', section: 's5', type: 'mc',
        prompt: m`Movie tickets cost \$6.25 each. A family pays \$40.50 in all, including \$3 for parking. Write and solve an equation to find $x$, the number of tickets.`,
        options: [m`$x = 6.00$`, m`$x = 6.48$`, m`$x = 6.96$`, m`$x = 34.25$`],
        correct: 0,
        hints: [
          m`The equation is $6.25x + 3 = 40.50$.`,
          m`Subtract 3 before you divide.`
        ],
        steps: [
          m`$6.25x + 3 = 40.50$`,
          m`Subtract 3: $6.25x = 37.50$`,
          m`Divide by 6.25: $x = 6$`,
          m`**Answer:** $x = 6.00$. (6.48 forgets the parking; 6.96 adds it instead of subtracting.)`
        ]
      },
      {
        id: 's5-c', section: 's5', type: 'number',
        prompt: m`Solve. $\quad -3x + 8 = 29$`,
        answer: '-7', prefix: 'x =',
        hints: [
          m`Subtract 8 from both sides.`,
          m`Then divide by $-3$. A positive divided by a negative is negative.`
        ],
        steps: [
          m`Subtract 8: $-3x = 21$`,
          m`Divide by $-3$: $x = -7$`,
          m`Check: $-3(-7) + 8 = 21 + 8 = 29$ ✓`
        ]
      },
      {
        id: 's5-d', section: 's5', type: 'number',
        prompt: m`Solve. $\quad \dfrac{x}{5} - 2.4 = 1.6$`,
        answer: '20', prefix: 'x =',
        hints: [
          m`Add 2.4 to both sides.`,
          m`Then multiply both sides by 5.`
        ],
        steps: [
          m`Add 2.4: $\frac{x}{5} = 4$`,
          m`Multiply by 5: $x = 20$`,
          m`Check: $20 \div 5 - 2.4 = 4 - 2.4 = 1.6$ ✓`
        ]
      },

      /* ------------------------------------------------------------------ *
       * 6 · Equations with parentheses (Lesson 5-3)
       * ------------------------------------------------------------------ */
      {
        id: 's6-a', section: 's6', type: 'mc',
        prompt: m`Use the properties of equality to find the value of $x$. $\quad 6(3x - 2.5) = 39$`,
        options: [m`$x = 0.75$`, m`$x = 2.31$`, m`$x = 2.44$`, m`$x = 3$`],
        correct: 3,
        hints: [
          m`Distribute the 6 to **both** terms in the parentheses.`,
          m`$6 \times 2.5 = 15$`
        ],
        steps: [
          m`Distribute: $18x - 15 = 39$`,
          m`Add 15: $18x = 54$`,
          m`Divide by 18: $x = 3$`,
          m`**Answer:** $x = 3$`
        ]
      },
      {
        id: 's6-b', section: 's6', type: 'number',
        prompt: m`Solve. $\quad -2(x + 7) = 10$`,
        answer: '-12', prefix: 'x =',
        hints: [
          m`You can distribute: $-2x - 14 = 10$.`,
          m`Or divide both sides by $-2$ first: $x + 7 = -5$.`
        ],
        steps: [
          m`Divide both sides by $-2$: $x + 7 = -5$`,
          m`Subtract 7: $x = -12$`,
          m`Check: $-2(-12 + 7) = -2(-5) = 10$ ✓`
        ]
      },
      {
        id: 's6-c', section: 's6', type: 'number',
        prompt: m`Solve. $\quad \frac{1}{2}(8x - 6) = 21$`,
        answer: '6', prefix: 'x =',
        hints: [
          m`Distribute $\frac{1}{2}$: half of $8x$ and half of $-6$.`,
          m`You get $4x - 3 = 21$.`
        ],
        steps: [
          m`Distribute: $4x - 3 = 21$`,
          m`Add 3: $4x = 24$`,
          m`Divide by 4: $x = 6$`
        ]
      },
      {
        id: 's6-d', section: 's6', type: 'parts',
        prompt: m`Four friends each buy a concert ticket for $x$ dollars and a \$3.25 drink. They spend \$61 in all.`,
        parts: [
          { label: 'A', prompt: 'Which equation represents the situation?', type: 'mc', options: [m`$4x + 3.25 = 61$`, m`$4(x + 3.25) = 61$`, m`$x + 4(3.25) = 61$`, m`$4(x - 3.25) = 61$`], correct: 1 },
          { label: 'B', prompt: 'What is the cost of one ticket?', type: 'number', answer: '12', prefix: '$' }
        ],
        hints: [
          m`Each person spends $x + 3.25$. There are 4 people.`,
          m`Divide both sides by 4 first: $x + 3.25 = 15.25$.`
        ],
        steps: [
          m`$4(x + 3.25) = 61$`,
          m`Divide by 4: $x + 3.25 = 15.25$`,
          m`Subtract 3.25: $x = 12$`,
          m`**Answer:** A) $4(x + 3.25) = 61$ $\;$ B) \$12`
        ]
      },

      /* ------------------------------------------------------------------ *
       * 7 · Two-step inequalities with fractions (Lesson 5-6)
       * ------------------------------------------------------------------ */
      {
        id: 's7-a', section: 's7', type: 'ineq',
        prompt: m`Solve for $x$. $\quad \frac{2}{3}x - \frac{1}{4} \le 5\frac{3}{4}$`,
        answer: 'x <= 9',
        hints: [
          m`Add $\frac{1}{4}$ to both sides first.`,
          m`Then multiply both sides by $\frac{3}{2}$.`
        ],
        steps: [
          m`Add $\frac{1}{4}$: $\frac{2}{3}x \le 6$`,
          m`Multiply by $\frac{3}{2}$: $x \le 6 \times \frac{3}{2}$`,
          m`$x \le 9$`
        ]
      },
      {
        id: 's7-b', section: 's7', type: 'ineq',
        prompt: m`Solve for $x$. $\quad \frac{1}{5}x + 3 > 7$`,
        answer: 'x > 20',
        hints: [
          m`Subtract 3 from both sides.`,
          m`Then multiply both sides by 5.`
        ],
        steps: [
          m`Subtract 3: $\frac{1}{5}x > 4$`,
          m`Multiply by 5: $x > 20$`
        ]
      },
      {
        id: 's7-c', section: 's7', type: 'parts',
        prompt: m`Solve $\frac{3}{4}x + \frac{1}{2} \ge 2$. Then describe the graph.`,
        parts: [
          { label: 'A', prompt: 'Solve for x.', type: 'ineq', answer: 'x >= 2' },
          { label: 'B', prompt: 'Which describes the graph?', type: 'mc', options: ['Open circle at 2, shaded right', 'Closed circle at 2, shaded right', 'Closed circle at 2, shaded left', 'Closed circle at 1.5, shaded right'], correct: 1 }
        ],
        hints: [
          m`Subtract $\frac{1}{2}$: $\frac{3}{4}x \ge 1\frac{1}{2}$.`,
          m`Multiply by $\frac{4}{3}$: $\frac{3}{2} \times \frac{4}{3}$.`
        ],
        steps: [
          m`Subtract $\frac{1}{2}$: $\frac{3}{4}x \ge \frac{3}{2}$`,
          m`Multiply by $\frac{4}{3}$: $x \ge \frac{12}{6} = 2$`,
          m`$\ge$: **closed** circle at 2, shaded **right**.`
        ]
      },
      {
        id: 's7-d', section: 's7', type: 'ineq',
        prompt: m`Solve for $x$. $\quad 5 - \frac{1}{2}x < 8$`,
        answer: 'x > -6',
        hints: [
          m`Subtract 5 from both sides: $-\frac{1}{2}x < 3$.`,
          m`Multiply by $-2$. Multiplying by a negative **reverses** the symbol.`
        ],
        steps: [
          m`Subtract 5: $-\frac{1}{2}x < 3$`,
          m`Multiply by $-2$ and reverse the symbol: $x > -6$`,
          m`Check $x = 0$: $5 - 0 < 8$ ✓ (0 is greater than $-6$)`
        ]
      },

      /* ------------------------------------------------------------------ *
       * 8 · When to reverse the symbol (Lesson 5-5)
       * ------------------------------------------------------------------ */
      {
        id: 's8-a', section: 's8', type: 'multi',
        prompt: m`Select **all** the inequalities whose symbol must be reversed when you get the variable alone.`,
        options: [m`$-5x > 20$`, m`$\frac{x}{-3} \le 4$`, m`$6x < -18$`, m`$x - 7 \ge -2$`, m`$-0.4x \le 1.2$`],
        correct: [0, 1, 4],
        hints: [
          m`Reverse the symbol only when you **multiply or divide by a negative number**.`,
          m`A negative number on the other side, like in $6x < -18$, does not matter.`
        ],
        steps: [
          m`$-5x > 20$: divide by $-5$ ✓ reverse. $\;\frac{x}{-3} \le 4$: multiply by $-3$ ✓ reverse.`,
          m`$-0.4x \le 1.2$: divide by $-0.4$ ✓ reverse.`,
          m`$6x < -18$: divide by **positive** 6, no reverse. $\;x - 7 \ge -2$: add 7, no reverse.`
        ]
      },
      {
        id: 's8-b', section: 's8', type: 'ineq',
        prompt: m`Solve. $\quad -9y \ge 54$`,
        answer: 'y <= -6',
        hints: [
          m`Divide both sides by $-9$.`,
          m`Dividing by a negative reverses $\ge$ to $\le$.`
        ],
        steps: [
          m`Divide by $-9$ and reverse: $y \le \frac{54}{-9}$`,
          m`$y \le -6$`,
          m`Check $y = -7$: $-9(-7) = 63 \ge 54$ ✓`
        ]
      },
      {
        id: 's8-c', section: 's8', type: 'ineq',
        prompt: m`Solve. $\quad \dfrac{x}{-6} < 2$`,
        answer: 'x > -12',
        hints: [
          m`Multiply both sides by $-6$.`,
          m`Multiplying by a negative reverses $<$ to $>$.`
        ],
        steps: [
          m`Multiply by $-6$ and reverse: $x > 2 \times (-6)$`,
          m`$x > -12$`,
          m`Check $x = 0$: $0 \div (-6) = 0 < 2$ ✓`
        ]
      },
      {
        id: 's8-d', section: 's8', type: 'mc',
        prompt: m`Ty solved $-4x < 28$ and got $x < -7$. What mistake did he make?`,
        options: [
          m`He should have multiplied by 4, so $x < -112$.`,
          m`He divided by a negative number but did not reverse the symbol. It should be $x > -7$.`,
          m`He should have added 4, so $x < 32$.`,
          m`He made no mistake.`
        ],
        correct: 1,
        hints: [
          m`What did he divide both sides by?`,
          m`Test a number: is $x = -8$ a solution of $-4x < 28$?`
        ],
        steps: [
          m`He divided by $-4$, a negative number, so the symbol must flip.`,
          m`Check: $x = -8$ gives $-4(-8) = 32$, which is **not** less than 28. So $x < -7$ is wrong.`,
          m`**Answer:** It should be $x > -7$.`
        ]
      },

      /* ------------------------------------------------------------------ *
       * 9 · Multi-step inequalities (Lesson 5-7)
       * ------------------------------------------------------------------ */
      {
        id: 's9-a', section: 's9', type: 'ineq',
        prompt: m`Solve. $\quad 9x - 14x \ge 25x + 30$`,
        answer: 'x <= -1',
        hints: [
          m`Combine like terms on the left: $9x - 14x = -5x$.`,
          m`Subtract $25x$ from both sides, then divide by a negative number.`
        ],
        steps: [
          m`Combine: $-5x \ge 25x + 30$`,
          m`Subtract $25x$: $-30x \ge 30$`,
          m`Divide by $-30$ and reverse: $x \le -1$`
        ]
      },
      {
        id: 's9-b', section: 's9', type: 'mc',
        prompt: m`Which describes the graph of the solution of $11x - 18x > 3x + 20$?`,
        options: ['Open circle at −2, shaded left', 'Open circle at −2, shaded right', 'Closed circle at −2, shaded left', 'Open circle at 2, shaded right'],
        correct: 0,
        hints: [
          m`Combine like terms: $-7x > 3x + 20$.`,
          m`Get the $x$ terms together, then divide. Watch for a negative!`
        ],
        steps: [
          m`Combine: $-7x > 3x + 20$`,
          m`Subtract $3x$: $-10x > 20$`,
          m`Divide by $-10$ and reverse: $x < -2$`,
          m`**Answer:** Open circle at $-2$, shaded left`
        ]
      },
      {
        id: 's9-c', section: 's9', type: 'ineq',
        prompt: m`Solve. $\quad 3(2x - 4) + 6 > 30$`,
        answer: 'x > 6',
        hints: [
          m`Distribute the 3 first: $6x - 12 + 6$.`,
          m`Combine the constants, then solve.`
        ],
        steps: [
          m`Distribute: $6x - 12 + 6 > 30$`,
          m`Combine: $6x - 6 > 30$`,
          m`Add 6: $6x > 36$, so $x > 6$`
        ]
      },
      {
        id: 's9-d', section: 's9', type: 'ineq',
        prompt: m`Solve. $\quad -2(y - 3) + 4 \le 18$`,
        answer: 'y >= -4',
        hints: [
          m`Distribute $-2$: $-2y + 6$.`,
          m`At the end you divide by $-2$. Reverse the symbol.`
        ],
        steps: [
          m`Distribute: $-2y + 6 + 4 \le 18$`,
          m`Combine: $-2y + 10 \le 18$, so $-2y \le 8$`,
          m`Divide by $-2$ and reverse: $y \ge -4$`
        ]
      }
    ],

    /* ---------------------------------------------------------------------- *
     * "Try one like it": a matching problem for each problem above.
     * ---------------------------------------------------------------------- */
    twins: {
      's1-a': {
        type: 'mc',
        prompt: m`Ben needs \$84.25 for a bike helmet. He already has \$19. He will earn the rest by mowing lawns for 9 hours. Which equation can be solved to find $h$, Ben's hourly pay?`,
        options: [m`$84.25 = 9 + 19h$`, m`$19 = 84.25 + 9h$`, m`$84.25 = 19 + 9h$`, m`$84.25 + 19 = 9h$`],
        correct: 2,
        hints: [m`What he has + what he earns = what he needs.`, m`He earns $h$ dollars for each of 9 hours: $9h$.`],
        steps: [m`Has \$19, earns $9h$, needs \$84.25.`, m`**Answer:** $84.25 = 19 + 9h$`]
      },
      's1-b': {
        type: 'expr',
        prompt: m`Ava needs \$210 for a tablet. She has \$45 saved. She will earn the rest by tutoring for 15 hours. Complete the equation to find $h$, Ava's hourly pay.`,
        answer: '45 + 15h', prefix: '210 =',
        hints: [m`Start with the \$45 she has.`, m`Add 15 hours at $h$ dollars an hour.`],
        steps: [m`$45 + 15h$ makes \$210.`, m`**Answer:** $210 = 45 + 15h$`]
      },
      's1-c': {
        type: 'parts',
        prompt: m`Kai needs \$73.80 for shoes. He has \$19.80. He will earn the rest by walking dogs for 6 hours.`,
        parts: [
          { label: 'A', prompt: m`Which equation can be solved to find $h$, Kai's hourly pay?`, type: 'mc', options: [m`$73.80 = 6 + 19.80h$`, m`$19.80 = 73.80 + 6h$`, m`$6h = 73.80 + 19.80$`, m`$73.80 = 19.80 + 6h$`], correct: 3 },
          { label: 'B', prompt: 'How much does Kai earn each hour?', type: 'number', answer: '9', prefix: '$' }
        ],
        hints: [m`He has \$19.80 and earns $6h$.`, m`Subtract 19.80, then divide by 6.`],
        steps: [m`$73.80 = 19.80 + 6h$`, m`$54 = 6h$, so $h = 9$`, m`**Answer:** B) \$9 per hour`]
      },
      's1-d': {
        type: 'mc',
        prompt: m`Which situation can be represented by $140 = 32 + 12x$?`,
        options: [
          m`Ida has \$32 and saves \$12 a week for $x$ weeks. She ends up with \$140.`,
          m`Ida has \$12 and earns \$32 a day for $x$ days. She ends up with \$140.`,
          m`Ida has \$140. She spends \$32 and then \$12 a week.`,
          m`Ida buys $x$ items for \$140 and gets \$32 back.`
        ],
        correct: 0,
        hints: [m`32 is added once: the start.`, m`12 is added for each of $x$.`],
        steps: [m`Start: \$32. Add \$12 each week for $x$ weeks. Total: \$140.`, m`**Answer:** the first situation`]
      },
      's2-a': {
        type: 'parts',
        prompt: m`A pilot flies 650 miles each day. How many days, $d$, must he fly to go **at least** 3,900 miles?`,
        parts: [
          { label: 'A', prompt: 'Which inequality represents the situation?', type: 'mc', options: [m`$650d \ge 3{,}900$`, m`$650d \le 3{,}900$`, m`$650 + d \ge 3{,}900$`, m`$3{,}900d \ge 650$`], correct: 0 },
          { label: 'B', prompt: 'Solve the inequality.', type: 'ineq', answer: 'd >= 6' },
          { label: 'C', prompt: 'What does the solution mean?', type: 'mc', options: ['He must fly at most 6 days.', 'He must fly at least 6 days.', 'He must fly exactly 6 days.', 'He must fly fewer than 6 days.'], correct: 1 }
        ],
        hints: [m`"At least" means $\ge$.`, m`Divide both sides by 650.`],
        steps: [m`$650d \ge 3{,}900$`, m`$d \ge 6$: he must fly **at least 6 days**.`]
      },
      's2-b': {
        type: 'parts',
        prompt: m`A machine fills 30 bottles per minute. The owner wants to fill **no more than** 1,080 bottles. Let $m$ be the number of minutes.`,
        parts: [
          { label: 'A', prompt: 'Which inequality represents the situation?', type: 'mc', options: [m`$30m \ge 1{,}080$`, m`$30m \le 1{,}080$`, m`$30m < 1{,}080$`, m`$m + 30 \le 1{,}080$`], correct: 1 },
          { label: 'B', prompt: 'Solve the inequality.', type: 'ineq', answer: 'm <= 36' }
        ],
        hints: [m`"No more than" means $\le$.`, m`Divide by 30.`],
        steps: [m`$30m \le 1{,}080$`, m`$m \le 36$`]
      },
      's2-c': {
        type: 'ineq',
        prompt: m`Solve the inequality. $\quad \dfrac{n}{7} \le -2$`,
        answer: 'n <= -14',
        hints: [m`Multiply both sides by 7.`, m`7 is positive, so the symbol stays the same.`],
        steps: [m`Multiply by 7: $n \le -14$`, m`**Answer:** $n \le -14$`]
      },
      's2-d': {
        type: 'parts',
        prompt: m`An elevator can carry **at most** 2,250 pounds. Each box weighs 75 pounds. Let $b$ be the number of boxes.`,
        parts: [
          { label: 'A', prompt: 'Solve the inequality you write for the number of boxes.', type: 'ineq', answer: 'b <= 30' },
          { label: 'B', prompt: 'What does the solution mean?', type: 'mc', options: ['The elevator can carry 30 boxes or fewer.', 'The elevator must carry at least 30 boxes.', 'The elevator carries exactly 30 boxes.', 'The elevator can carry more than 30 boxes.'], correct: 0 }
        ],
        hints: [m`$75b \le 2{,}250$`, m`Divide by 75.`],
        steps: [m`$75b \le 2{,}250$, so $b \le 30$`, m`**30 boxes or fewer**`]
      },
      's3-a': {
        type: 'mc',
        prompt: m`Nora budgets \$90 for ice skating. Skate rental is \$12.75, and each session costs \$7.25. Which inequality represents the number of sessions, $s$, Nora can skate and stay within her budget?`,
        options: [m`$90 \le 7.25s + 12.75$`, m`$90 \ge 7.25s + 12.75$`, m`$90 \ge 12.75s + 7.25$`, m`$90 \ge 7.25 + 12.75 + s$`],
        correct: 1,
        hints: [m`The rental is paid once. $s$ sessions cost $7.25s$.`, m`Within budget: cost is 90 or less.`],
        steps: [m`Cost: $7.25s + 12.75$`, m`**Answer:** $90 \ge 7.25s + 12.75$`]
      },
      's3-b': {
        type: 'parts',
        prompt: m`Eli budgets \$180 for art classes. He buys supplies for \$32.40, and each class costs \$18.45. Let $c$ be the number of classes.`,
        parts: [
          { label: 'A', prompt: 'Which inequality represents the situation?', type: 'mc', options: [m`$180 \ge 18.45c + 32.40$`, m`$180 \le 18.45c + 32.40$`, m`$180 \ge 32.40c + 18.45$`, m`$180 > 18.45c - 32.40$`], correct: 0 },
          { label: 'B', prompt: 'What is the greatest number of classes he can take?', type: 'number', answer: '8', unit: 'classes' }
        ],
        hints: [m`Subtract the supplies first: $180 - 32.40 = 147.60$.`, m`How many \$18.45 classes fit?`],
        steps: [m`$147.60 \ge 18.45c$`, m`$147.60 \div 18.45 = 8$, so at most **8** classes.`]
      },
      's3-c': {
        type: 'ineq',
        prompt: m`A taxi charges \$4.50 plus \$2.25 for each mile. Gus can spend **at most** \$36. Write and solve an inequality for the miles, $m$, he can ride.`,
        answer: 'm <= 14',
        hints: [m`$4.50 + 2.25m \le 36$`, m`Subtract 4.50, then divide by 2.25.`],
        steps: [m`$2.25m \le 31.50$`, m`$m \le 14$`]
      },
      's3-d': {
        type: 'mc',
        prompt: m`A team needs to raise **at least** \$900 for new uniforms. It has \$240 and sells candles for \$5.50 each. Which inequality represents the number of candles, $c$, the team must sell?`,
        options: [m`$5.50c + 240 > 900$`, m`$5.50c + 240 \le 900$`, m`$240c + 5.50 \ge 900$`, m`$5.50c + 240 \ge 900$`],
        correct: 3,
        hints: [m`Money raised: $5.50c + 240$.`, m`"At least" uses $\ge$.`],
        steps: [m`$5.50c + 240$ must be 900 or more.`, m`**Answer:** $5.50c + 240 \ge 900$`]
      },
      's4-a': {
        type: 'parts',
        prompt: m`A food drive needs **at least** 240 cans. The class has 165. Let $c$ be the number of cans still needed.`,
        parts: [
          { label: 'A', prompt: 'Solve the inequality you write for the cans still needed.', type: 'ineq', answer: 'c >= 75' },
          { label: 'B', prompt: 'Which describes the graph of the solution?', type: 'mc', options: ['Closed circle at 75, shaded right', 'Open circle at 75, shaded right', 'Closed circle at 75, shaded left', 'Open circle at 75, shaded left'], correct: 0 }
        ],
        hints: [m`$c + 165 \ge 240$. Subtract 165.`, m`$\ge$ means a closed circle.`],
        steps: [m`$c \ge 75$`, m`Closed circle at 75, shaded right.`]
      },
      's4-b': {
        type: 'ineq',
        prompt: m`Solve the inequality. $\quad y + 6.5 > 3$`,
        answer: 'y > -3.5',
        hints: [m`Subtract 6.5 from both sides.`, m`$3 - 6.5$ is negative.`],
        steps: [m`$y > 3 - 6.5$`, m`$y > -3.5$`]
      },
      's4-c': {
        type: 'ineq',
        prompt: m`Solve the inequality. $\quad \frac{7}{8} < b - \frac{1}{4}$`,
        answer: 'b > 9/8',
        hints: [m`Add $\frac{1}{4}$ to both sides. Write it as $\frac{2}{8}$.`, m`$\frac{9}{8} < b$ is the same as $b > \frac{9}{8}$.`],
        steps: [m`$\frac{7}{8} + \frac{2}{8} < b$`, m`$b > \frac{9}{8}$, or $b > 1\frac{1}{8}$`]
      },
      's4-d': {
        type: 'mc',
        prompt: m`Which describes the graph of the solution of $x - 3 \le -8$?`,
        options: ['Closed circle at −11, shaded left', 'Closed circle at −5, shaded right', 'Open circle at −5, shaded left', 'Closed circle at −5, shaded left'],
        correct: 3,
        hints: [m`Add 3 to both sides.`, m`$\le$: closed circle, shaded left.`],
        steps: [m`$x \le -5$`, m`Closed circle at $-5$, shaded left.`]
      },
      's5-a': {
        type: 'number',
        prompt: m`Sandwiches cost \$8.40 each. The total for a catering order is \$65.00, including a \$6.20 delivery fee. Write and solve an equation to find $x$, the number of sandwiches.`,
        answer: '7', unit: 'sandwiches',
        hints: [m`$8.40x + 6.20 = 65$`, m`Subtract 6.20, then divide by 8.40.`],
        steps: [m`$8.40x = 58.80$`, m`$x = 7$`]
      },
      's5-b': {
        type: 'mc',
        prompt: m`Museum tickets cost \$7.50 each. A group pays \$65.00 in all, including a \$5 tour fee. Write and solve an equation to find $x$, the number of tickets.`,
        options: [m`$x = 8.00$`, m`$x = 8.67$`, m`$x = 9.33$`, m`$x = 57.50$`],
        correct: 0,
        hints: [m`$7.50x + 5 = 65$`, m`Subtract 5 first.`],
        steps: [m`$7.50x = 60$`, m`$x = 8$`]
      },
      's5-c': {
        type: 'number',
        prompt: m`Solve. $\quad -4x + 11 = 39$`,
        answer: '-7', prefix: 'x =',
        hints: [m`Subtract 11 from both sides.`, m`Divide by $-4$.`],
        steps: [m`$-4x = 28$`, m`$x = -7$`]
      },
      's5-d': {
        type: 'number',
        prompt: m`Solve. $\quad \dfrac{x}{3} - 1.8 = 2.2$`,
        answer: '12', prefix: 'x =',
        hints: [m`Add 1.8 to both sides.`, m`Multiply by 3.`],
        steps: [m`$\frac{x}{3} = 4$`, m`$x = 12$`]
      },
      's6-a': {
        type: 'mc',
        prompt: m`Use the properties of equality to find the value of $x$. $\quad 8(2x - 1.5) = 52$`,
        options: [m`$x = 4$`, m`$x = 3.34$`, m`$x = 3.16$`, m`$x = 1.25$`],
        correct: 0,
        hints: [m`Distribute the 8 to both terms.`, m`$8 \times 1.5 = 12$`],
        steps: [m`$16x - 12 = 52$`, m`$16x = 64$, so $x = 4$`]
      },
      's6-b': {
        type: 'number',
        prompt: m`Solve. $\quad -3(x + 5) = 12$`,
        answer: '-9', prefix: 'x =',
        hints: [m`Divide both sides by $-3$ first.`, m`$x + 5 = -4$`],
        steps: [m`$x + 5 = -4$`, m`$x = -9$`]
      },
      's6-c': {
        type: 'number',
        prompt: m`Solve. $\quad \frac{1}{3}(9x - 12) = 23$`,
        answer: '9', prefix: 'x =',
        hints: [m`Distribute $\frac{1}{3}$.`, m`$3x - 4 = 23$`],
        steps: [m`$3x - 4 = 23$`, m`$3x = 27$, so $x = 9$`]
      },
      's6-d': {
        type: 'parts',
        prompt: m`Three friends each buy a museum ticket for $x$ dollars and a \$4.75 souvenir. They spend \$51 in all.`,
        parts: [
          { label: 'A', prompt: 'Which equation represents the situation?', type: 'mc', options: [m`$3x + 4.75 = 51$`, m`$x + 3(4.75) = 51$`, m`$3(x + 4.75) = 51$`, m`$3(x - 4.75) = 51$`], correct: 2 },
          { label: 'B', prompt: 'What is the cost of one ticket?', type: 'number', answer: '12.25', prefix: '$' }
        ],
        hints: [m`Each person spends $x + 4.75$.`, m`Divide by 3 first: $x + 4.75 = 17$.`],
        steps: [m`$3(x + 4.75) = 51$`, m`$x + 4.75 = 17$, so $x = 12.25$`]
      },
      's7-a': {
        type: 'ineq',
        prompt: m`Solve for $x$. $\quad \frac{3}{5}x - \frac{1}{2} \le 8\frac{1}{2}$`,
        answer: 'x <= 15',
        hints: [m`Add $\frac{1}{2}$ to both sides.`, m`Multiply by $\frac{5}{3}$.`],
        steps: [m`$\frac{3}{5}x \le 9$`, m`$x \le 15$`]
      },
      's7-b': {
        type: 'ineq',
        prompt: m`Solve for $x$. $\quad \frac{1}{4}x + 6 > 9$`,
        answer: 'x > 12',
        hints: [m`Subtract 6.`, m`Multiply by 4.`],
        steps: [m`$\frac{1}{4}x > 3$`, m`$x > 12$`]
      },
      's7-c': {
        type: 'parts',
        prompt: m`Solve $\frac{2}{5}x - \frac{1}{5} < 1$. Then describe the graph.`,
        parts: [
          { label: 'A', prompt: 'Solve for x.', type: 'ineq', answer: 'x < 3' },
          { label: 'B', prompt: 'Which describes the graph?', type: 'mc', options: ['Closed circle at 3, shaded left', 'Open circle at 3, shaded right', 'Open circle at 3, shaded left', 'Open circle at 2.4, shaded left'], correct: 2 }
        ],
        hints: [m`Add $\frac{1}{5}$: $\frac{2}{5}x < \frac{6}{5}$.`, m`Multiply by $\frac{5}{2}$.`],
        steps: [m`$x < 3$`, m`Open circle at 3, shaded left.`]
      },
      's7-d': {
        type: 'ineq',
        prompt: m`Solve for $x$. $\quad 4 - \frac{1}{3}x \ge 6$`,
        answer: 'x <= -6',
        hints: [m`Subtract 4: $-\frac{1}{3}x \ge 2$.`, m`Multiply by $-3$ and reverse the symbol.`],
        steps: [m`$-\frac{1}{3}x \ge 2$`, m`$x \le -6$`]
      },
      's8-a': {
        type: 'multi',
        prompt: m`Select **all** the inequalities whose symbol must be reversed when you get the variable alone.`,
        options: [m`$8x \ge -24$`, m`$-2x < 14$`, m`$x + 5 > -1$`, m`$\frac{x}{-4} > 2$`, m`$-1.5x \ge 6$`],
        correct: [1, 3, 4],
        hints: [m`Reverse only when multiplying or dividing by a negative.`, m`A negative on the other side does not matter.`],
        steps: [m`$-2x < 14$, $\frac{x}{-4} > 2$, $-1.5x \ge 6$: reverse.`, m`$8x \ge -24$ and $x + 5 > -1$: no reverse.`]
      },
      's8-b': {
        type: 'ineq',
        prompt: m`Solve. $\quad -7y \le 42$`,
        answer: 'y >= -6',
        hints: [m`Divide by $-7$.`, m`Reverse $\le$ to $\ge$.`],
        steps: [m`$y \ge -6$`, m`Check $y = 0$: $0 \le 42$ ✓`]
      },
      's8-c': {
        type: 'ineq',
        prompt: m`Solve. $\quad \dfrac{x}{-5} > 3$`,
        answer: 'x < -15',
        hints: [m`Multiply by $-5$.`, m`Reverse $>$ to $<$.`],
        steps: [m`$x < -15$`, m`Check $x = -20$: $-20 \div (-5) = 4 > 3$ ✓`]
      },
      's8-d': {
        type: 'mc',
        prompt: m`Mia solved $-6x \ge 30$ and got $x \ge -5$. What mistake did she make?`,
        options: [
          m`She should have subtracted 6.`,
          m`She made no mistake.`,
          m`She divided by a negative number but did not reverse the symbol. It should be $x \le -5$.`,
          m`She should have multiplied by 6, so $x \ge 180$.`
        ],
        correct: 2,
        hints: [m`What did she divide by?`, m`Test $x = 0$: is $0 \ge 30$?`],
        steps: [m`Dividing by $-6$ flips the symbol.`, m`**Answer:** $x \le -5$`]
      },
      's9-a': {
        type: 'ineq',
        prompt: m`Solve. $\quad 7x - 12x \le 15x + 40$`,
        answer: 'x >= -2',
        hints: [m`Combine: $-5x \le 15x + 40$.`, m`Subtract $15x$, then divide by $-20$ and reverse.`],
        steps: [m`$-20x \le 40$`, m`$x \ge -2$`]
      },
      's9-b': {
        type: 'mc',
        prompt: m`Which describes the graph of the solution of $13x - 19x < 2x + 24$?`,
        options: ['Open circle at −3, shaded left', 'Closed circle at −3, shaded right', 'Open circle at −3, shaded right', 'Open circle at 3, shaded left'],
        correct: 2,
        hints: [m`Combine: $-6x < 2x + 24$.`, m`$-8x < 24$. Divide by $-8$ and reverse.`],
        steps: [m`$x > -3$`, m`Open circle at $-3$, shaded right.`]
      },
      's9-c': {
        type: 'ineq',
        prompt: m`Solve. $\quad 4(3x - 2) + 5 > 45$`,
        answer: 'x > 4',
        hints: [m`Distribute: $12x - 8 + 5$.`, m`$12x - 3 > 45$`],
        steps: [m`$12x > 48$`, m`$x > 4$`]
      },
      's9-d': {
        type: 'ineq',
        prompt: m`Solve. $\quad -3(y - 2) + 1 \ge 22$`,
        answer: 'y <= -5',
        hints: [m`Distribute: $-3y + 6 + 1$.`, m`$-3y \ge 15$. Divide by $-3$ and reverse.`],
        steps: [m`$-3y + 7 \ge 22$, so $-3y \ge 15$`, m`$y \le -5$`]
      }
    }
  });
})();
