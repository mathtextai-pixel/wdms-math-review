/*
 * Grade 7 · Topic 5 Mid-Topic Quiz Review — Solve Two-Step Equations (Lessons 5-1 to 5-3)
 *
 * The sections follow the question types on the Topic 5 Mid-Topic Assessment, in quiz order.
 * The problems come from Lessons 5-1 to 5-3 (not from the quiz itself).
 *
 * Text rules:  $...$ is math,  \$ is a dollar sign,  **bold**,  a blank line starts a new paragraph.
 */
(function () {
  var m = String.raw;

  WDMS.registerReview({
    id: 'g7-topic5-mid',
    grade: 7,
    assessment: 'quiz',
    learning: true,
    title: 'Topic 5 Mid-Topic Quiz Review',
    subtitle: 'Write and Solve Two-Step Equations',

    sections: [
      { id: 's1', title: 'Inverse operations', lesson: '5-2', blurb: 'Know which operation undoes which.' },
      { id: 's2', title: 'Start amount plus equal items', lesson: '5-1 and 5-2', blurb: 'Write and solve a two-step equation.' },
      { id: 's3', title: 'Equivalent equations', lesson: '5-1 and 5-3', blurb: 'Find every equation with the same solution.' },
      { id: 's4', title: 'Two-step equations with decimals', lesson: '5-2', blurb: 'Set some aside, then share the rest.' },
      { id: 's5', title: 'Solve equations with parentheses', lesson: '5-3', blurb: 'Divide first or distribute first.' },
      { id: 's6', title: 'Equal groups with two parts', lesson: '5-3', blurb: 'Write and solve an equation with parentheses.' }
    ],

    problems: [
      /* ------------------------------------------------------------------ *
       * 1 · Inverse operations (Lesson 5-2)
       * ------------------------------------------------------------------ */
      {
        id: 's1-a', section: 's1', type: 'multi',
        prompt: m`Select **all** the pairs of operations that are inverse operations (they undo each other).`,
        options: [
          'Addition and subtraction',
          'Multiplication and division',
          'Addition and multiplication',
          'Subtraction and division',
          m`Multiplying by 5 and dividing by 5`
        ],
        correct: [0, 1, 4],
        hints: [
          m`Inverse operations undo each other. Start with 10, add 3, then subtract 3. You are back at 10.`,
          m`Try the same test with the other pairs. Does adding 3 and then multiplying by 3 get you back to 10?`
        ],
        steps: [
          m`Addition and subtraction undo each other: $10 + 3 - 3 = 10$ ✓`,
          m`Multiplication and division undo each other: $10 \times 5 \div 5 = 10$ ✓`,
          m`Multiplying by 5 and dividing by 5 is one of those pairs ✓`,
          m`Addition and multiplication do not undo each other: $10 + 3 = 13$, and $13 \times 3 = 39$, not 10 ✗. Subtraction and division also fail ✗.`
        ]
      },
      {
        id: 's1-b', section: 's1', type: 'parts',
        prompt: m`Which Property of Equality was used in each step?`,
        parts: [
          { label: 'A', prompt: m`$3x + 5 = 20 \;\rightarrow\; 3x = 15$`, type: 'mc', options: ['Addition', 'Subtraction', 'Multiplication', 'Division'], correct: 1 },
          { label: 'B', prompt: m`$\frac{x}{4} = 7 \;\rightarrow\; x = 28$`, type: 'mc', options: ['Addition', 'Subtraction', 'Multiplication', 'Division'], correct: 2 }
        ],
        hints: [
          m`Ask: what was done to **both** sides to get the new equation?`,
          m`To remove $+5$, you subtract 5. To remove $\div 4$, you multiply by 4.`
        ],
        steps: [
          m`$3x + 5 = 20$: 5 was subtracted from both sides → **Subtraction**`,
          m`$\frac{x}{4} = 7$: both sides were multiplied by 4 → **Multiplication**`,
          m`**Answer:** A) Subtraction $\;$ B) Multiplication`
        ]
      },
      {
        id: 's1-c', section: 's1', type: 'parts',
        prompt: m`Complete each sentence about inverse operations.`,
        parts: [
          { label: 'A', prompt: m`Addition and ______ are inverse operations.`, type: 'word', accept: ['subtraction', 'subtracting', 'subtract'] },
          { label: 'B', prompt: m`Multiplication and ______ are inverse operations.`, type: 'word', accept: ['division', 'dividing', 'divide'] }
        ],
        hints: [
          m`An inverse operation **undoes** another operation.`,
          m`What undoes adding 4? What undoes multiplying by 4?`
        ],
        steps: [
          m`Subtracting undoes adding: $8 + 4 - 4 = 8$`,
          m`Dividing undoes multiplying: $8 \times 4 \div 4 = 8$`,
          m`**Answer:** A) subtraction $\;$ B) division`
        ]
      },
      {
        id: 's1-d', section: 's1', type: 'mc',
        prompt: m`Which steps solve the equation $\frac{x}{3} - 4 = 5$?`,
        options: [
          m`Add 4 to both sides, then multiply both sides by 3.`,
          m`Subtract 4 from both sides, then multiply both sides by 3.`,
          m`Add 4 to both sides, then divide both sides by 3.`,
          m`Subtract 4 from both sides, then divide both sides by 3.`
        ],
        correct: 0,
        hints: [
          m`Undo the operations in reverse order. Undo the $-4$ first.`,
          m`$x$ is **divided** by 3. What undoes dividing by 3?`
        ],
        steps: [
          m`Undo subtracting 4 by **adding** 4: $\frac{x}{3} = 9$`,
          m`Undo dividing by 3 by **multiplying** by 3: $x = 27$`,
          m`Check: $\frac{27}{3} - 4 = 9 - 4 = 5$ ✓`,
          m`**Answer:** Add 4, then multiply by 3.`
        ]
      },
      {
        id: 's1-e', section: 's1', type: 'mc',
        prompt: m`To solve $6x + 8 = 50$, Malik subtracts 8 from both sides first. Which property of equality does he use **next**?`,
        options: ['Addition Property of Equality', 'Subtraction Property of Equality', 'Multiplication Property of Equality', 'Division Property of Equality'],
        correct: 3,
        hints: [
          m`After subtracting 8, the equation is $6x = 42$.`,
          m`$x$ is multiplied by 6. What undoes multiplying by 6?`
        ],
        steps: [
          m`Subtract 8 from both sides: $6x = 42$`,
          m`$6x$ means 6 **times** $x$, so divide both sides by 6: $x = 7$`,
          m`**Answer:** Division Property of Equality`
        ]
      },

      /* ------------------------------------------------------------------ *
       * 2 · Start amount plus equal items: px + q = r (Lessons 5-1 and 5-2)
       * ------------------------------------------------------------------ */
      {
        id: 's2-a', section: 's2', type: 'parts',
        prompt: m`Jamal paid \$129.95 for a bike. Then he bought 3 water bottles that each cost the same amount, $b$. He spent \$151.40 in all.`,
        parts: [
          { label: 'A', prompt: 'Which equation represents the situation?', type: 'mc', options: [m`$129.95 + 3b = 151.40$`, m`$3(129.95 + b) = 151.40$`, m`$129.95b + 3 = 151.40$`, m`$3b - 129.95 = 151.40$`], correct: 0 },
          { label: 'B', prompt: 'What is the price of one water bottle?', type: 'number', answer: '7.15', prefix: '$' }
        ],
        hints: [
          m`The bike is bought once. The bottles cost $3b$ together. Add them to get the total.`,
          m`Subtract 129.95 from both sides first. Then divide by 3.`
        ],
        steps: [
          m`Equation: $129.95 + 3b = 151.40$`,
          m`Subtract 129.95 from both sides: $3b = 21.45$`,
          m`Divide both sides by 3: $b = 7.15$`,
          m`**Answer:** A) $129.95 + 3b = 151.40$ $\;$ B) \$7.15`
        ]
      },
      {
        id: 's2-b', section: 's2', type: 'parts',
        prompt: m`A gym charges a \$45 sign-up fee plus the same fee, $f$, each month. After 6 months, Ana has paid \$219 in all.`,
        parts: [
          { label: 'A', prompt: 'Which equation represents the situation?', type: 'mc', options: [m`$6(45 + f) = 219$`, m`$45f + 6 = 219$`, m`$45 + 6f = 219$`, m`$6f - 45 = 219$`], correct: 2 },
          { label: 'B', prompt: 'What is the monthly fee?', type: 'number', answer: '29', prefix: '$' }
        ],
        hints: [
          m`The sign-up fee is paid once. The monthly fee is paid 6 times: $6f$.`,
          m`Subtract 45 from both sides. Then divide by 6.`
        ],
        steps: [
          m`Equation: $45 + 6f = 219$`,
          m`Subtract 45 from both sides: $6f = 174$`,
          m`Divide both sides by 6: $f = 29$`,
          m`**Answer:** A) $45 + 6f = 219$ $\;$ B) \$29 per month`
        ]
      },
      {
        id: 's2-c', section: 's2', type: 'parts',
        prompt: m`A plumber charges \$65 to come to a house plus \$48 for each hour of work, $h$. The bill was \$257.`,
        parts: [
          { label: 'A', prompt: 'Which equation represents the situation?', type: 'mc', options: [m`$48 + 65h = 257$`, m`$65 + 48h = 257$`, m`$48(65 + h) = 257$`, m`$65h - 48 = 257$`], correct: 1 },
          { label: 'B', prompt: 'How many hours did the plumber work?', type: 'number', answer: '4', unit: 'hours' }
        ],
        hints: [
          m`The \$65 is charged once. The \$48 is charged for every hour.`,
          m`Subtract 65 from both sides. Then divide by 48.`
        ],
        steps: [
          m`Equation: $65 + 48h = 257$`,
          m`Subtract 65 from both sides: $48h = 192$`,
          m`Divide both sides by 48: $h = 4$`,
          m`**Answer:** A) $65 + 48h = 257$ $\;$ B) 4 hours`
        ]
      },
      {
        id: 's2-d', section: 's2', type: 'number',
        prompt: m`Lena buys 4 concert tickets that each cost the same amount. She also pays one \$12.50 service fee. The total is \$190.50. What is the price of one ticket?`,
        answer: '44.50', prefix: '$',
        hints: [
          m`Let $t$ be the price of one ticket. Write $4t + 12.50 = 190.50$.`,
          m`Subtract 12.50 from both sides. Then divide by 4.`
        ],
        steps: [
          m`Equation: $4t + 12.50 = 190.50$`,
          m`Subtract 12.50 from both sides: $4t = 178$`,
          m`Divide both sides by 4: $t = 44.50$`,
          m`**Answer:** \$44.50`
        ]
      },
      {
        id: 's2-e', section: 's2', type: 'parts',
        prompt: m`Ravi has \$38. He saves \$14 each week. He wants to have \$192. Let $w$ be the number of weeks.`,
        parts: [
          { label: 'A', prompt: 'Which equation represents the situation?', type: 'mc', options: [m`$14 + 38w = 192$`, m`$38w - 14 = 192$`, m`$14(w + 38) = 192$`, m`$38 + 14w = 192$`], correct: 3 },
          { label: 'B', prompt: 'How many weeks will it take?', type: 'number', answer: '11', unit: 'weeks' }
        ],
        hints: [
          m`He starts with \$38 and adds \$14 each week.`,
          m`Subtract 38 from both sides. Then divide by 14.`
        ],
        steps: [
          m`Equation: $38 + 14w = 192$`,
          m`Subtract 38 from both sides: $14w = 154$`,
          m`Divide both sides by 14: $w = 11$`,
          m`**Answer:** A) $38 + 14w = 192$ $\;$ B) 11 weeks`
        ]
      },

      /* ------------------------------------------------------------------ *
       * 3 · Equivalent equations (Lessons 5-1 and 5-3)
       * ------------------------------------------------------------------ */
      {
        id: 's3-a', section: 's3', type: 'multi',
        prompt: m`Select **all** the equations that are equivalent to $\frac{1}{3}(6x + 12) = 18$.`,
        options: [m`$2x + 4 = 18$`, m`$6x + 12 = 54$`, m`$x = 7$`, m`$2x + 12 = 18$`, m`$6x + 12 = 6$`],
        correct: [0, 1, 2],
        hints: [
          m`Equivalent equations have the **same solution**. Solve the original equation first.`,
          m`Distribute: $\frac{1}{3}(6x) + \frac{1}{3}(12) = 2x + 4$. Or multiply both sides by 3.`
        ],
        steps: [
          m`Distribute $\frac{1}{3}$: $2x + 4 = 18$ ✓, so $2x = 14$ and $x = 7$ ✓`,
          m`Multiply both sides by 3: $6x + 12 = 54$ ✓`,
          m`$2x + 12 = 18$ forgot to multiply 12 by $\frac{1}{3}$ ✗. $\;6x + 12 = 6$ divided 18 by 3 instead of multiplying ✗.`,
          m`**Answer:** $2x + 4 = 18$, $\;6x + 12 = 54$, and $x = 7$`
        ]
      },
      {
        id: 's3-b', section: 's3', type: 'multi',
        prompt: m`Select **all** the equations that are equivalent to $5(x - 3) = 35$.`,
        options: [m`$5x - 15 = 35$`, m`$x - 3 = 7$`, m`$5x - 3 = 35$`, m`$x = 10$`, m`$x = 4$`],
        correct: [0, 1, 3],
        hints: [
          m`You can distribute the 5 **or** divide both sides by 5.`,
          m`Solve it to find $x$. Any equation with that same solution is equivalent.`
        ],
        steps: [
          m`Distribute: $5x - 15 = 35$ ✓`,
          m`Or divide both sides by 5: $x - 3 = 7$ ✓, so $x = 10$ ✓`,
          m`$5x - 3 = 35$ did not multiply the 3 by 5 ✗. $\;x = 4$ is not the solution ✗.`,
          m`**Answer:** $5x - 15 = 35$, $\;x - 3 = 7$, and $x = 10$`
        ]
      },
      {
        id: 's3-c', section: 's3', type: 'multi',
        prompt: m`Select **all** the equations that are equivalent to $4x + 12 = 32$.`,
        options: [m`$4(x + 3) = 32$`, m`$4x = 20$`, m`$x + 12 = 8$`, m`$x = 5$`, m`$32 - 4x = 12$`],
        correct: [0, 1, 3, 4],
        hints: [
          m`Solve $4x + 12 = 32$ first. Then test each choice with that value.`,
          m`$4(x + 3)$ distributes to $4x + 12$.`
        ],
        steps: [
          m`$4x + 12 = 32 \rightarrow 4x = 20 \rightarrow x = 5$, so $4x = 20$ ✓ and $x = 5$ ✓`,
          m`$4(x + 3) = 4x + 12$, so $4(x + 3) = 32$ ✓`,
          m`$32 - 4x = 12$: when $x = 5$, $32 - 20 = 12$ ✓`,
          m`$x + 12 = 8$ gives $x = -4$ ✗`,
          m`**Answer:** $4(x + 3) = 32$, $\;4x = 20$, $\;x = 5$, and $32 - 4x = 12$`
        ]
      },
      {
        id: 's3-d', section: 's3', type: 'multi',
        prompt: m`Select **all** the equations that are equivalent to $-2(x + 4) = 6$.`,
        options: [m`$-2x - 8 = 6$`, m`$-2x + 8 = 6$`, m`$x + 4 = -3$`, m`$x = -7$`, m`$x = 1$`],
        correct: [0, 2, 3],
        hints: [
          m`Multiply $-2$ by **both** terms: $-2 \times 4 = -8$.`,
          m`You can also divide both sides by $-2$.`
        ],
        steps: [
          m`Distribute: $-2x - 8 = 6$ ✓`,
          m`Or divide both sides by $-2$: $x + 4 = -3$ ✓, so $x = -7$ ✓`,
          m`$-2x + 8 = 6$ has the wrong sign on 8 ✗. $\;x = 1$ is not the solution ✗.`,
          m`**Answer:** $-2x - 8 = 6$, $\;x + 4 = -3$, and $x = -7$`
        ]
      },
      {
        id: 's3-e', section: 's3', type: 'multi',
        prompt: m`Select **all** the equations that are equivalent to $\frac{1}{2}(4x - 10) = 11$.`,
        options: [m`$2x - 5 = 11$`, m`$4x - 10 = 22$`, m`$2x - 10 = 11$`, m`$2x = 16$`, m`$x = 3$`],
        correct: [0, 1, 3],
        hints: [
          m`Distribute $\frac{1}{2}$ to both terms, or multiply both sides by 2.`,
          m`Find $x$, then check which choices give the same $x$.`
        ],
        steps: [
          m`Distribute: $2x - 5 = 11$ ✓, so $2x = 16$ ✓ and $x = 8$`,
          m`Multiply both sides by 2: $4x - 10 = 22$ ✓`,
          m`$2x - 10 = 11$ forgot to halve the 10 ✗. $\;x = 3$ is not the solution ✗.`,
          m`**Answer:** $2x - 5 = 11$, $\;4x - 10 = 22$, and $2x = 16$`
        ]
      },

      /* ------------------------------------------------------------------ *
       * 4 · Two-step equations with decimals (Lesson 5-2)
       * ------------------------------------------------------------------ */
      {
        id: 's4-a', section: 's4', type: 'parts',
        prompt: m`Kim has 12 yards of ribbon. She uses 3.6 yards for a bow. She uses the rest to make bookmarks that each use 1.4 yards. Let $b$ be the number of bookmarks.`,
        parts: [
          { label: 'A', prompt: 'Which equation represents the situation?', type: 'mc', options: [m`$3.6b + 1.4 = 12$`, m`$1.4b - 3.6 = 12$`, m`$1.4b + 3.6 = 12$`, m`$1.4(b + 3.6) = 12$`], correct: 2 },
          { label: 'B', prompt: 'How many bookmarks can she make?', type: 'number', answer: '6', unit: 'bookmarks' }
        ],
        hints: [
          m`The bookmarks use $1.4b$ yards. The bow uses 3.6 yards. Together they use 12 yards.`,
          m`Subtract 3.6 from both sides. Then divide by 1.4.`
        ],
        steps: [
          m`Equation: $1.4b + 3.6 = 12$`,
          m`Subtract 3.6 from both sides: $1.4b = 8.4$`,
          m`Divide both sides by 1.4: $b = 6$`,
          m`**Answer:** A) $1.4b + 3.6 = 12$ $\;$ B) 6 bookmarks`
        ]
      },
      {
        id: 's4-b', section: 's4', type: 'parts',
        prompt: m`A baker has 15 cups of flour. She saves 3.5 cups for bread. Each batch of muffins uses 2.3 cups. Let $n$ be the number of batches of muffins.`,
        parts: [
          { label: 'A', prompt: 'Which equation represents the situation?', type: 'mc', options: [m`$2.3n + 3.5 = 15$`, m`$3.5n + 2.3 = 15$`, m`$2.3(n + 3.5) = 15$`, m`$15 - 2.3n = 3.5n$`], correct: 0 },
          { label: 'B', prompt: 'How many batches of muffins can she make?', type: 'number', answer: '5', unit: 'batches' }
        ],
        hints: [
          m`The muffins use $2.3n$ cups. Add the 3.5 cups saved for bread.`,
          m`Subtract 3.5 from both sides. Then divide by 2.3.`
        ],
        steps: [
          m`Equation: $2.3n + 3.5 = 15$`,
          m`Subtract 3.5 from both sides: $2.3n = 11.5$`,
          m`Divide both sides by 2.3: $n = 5$`,
          m`**Answer:** A) $2.3n + 3.5 = 15$ $\;$ B) 5 batches`
        ]
      },
      {
        id: 's4-c', section: 's4', type: 'number',
        prompt: m`Solve $0.8x + 2.6 = 9$.`,
        answer: '8', prefix: 'x =',
        hints: [
          m`Subtract 2.6 from both sides first.`,
          m`Then divide both sides by 0.8.`
        ],
        steps: [
          m`Subtract 2.6 from both sides: $0.8x = 6.4$`,
          m`Divide both sides by 0.8: $x = 8$`,
          m`Check: $0.8(8) + 2.6 = 6.4 + 2.6 = 9$ ✓`,
          m`**Answer:** $x = 8$`
        ]
      },
      {
        id: 's4-d', section: 's4', type: 'number',
        prompt: m`Solve $1.5n - 4.2 = 9.3$.`,
        answer: '9', prefix: 'n =',
        hints: [
          m`Add 4.2 to both sides first.`,
          m`Then divide both sides by 1.5.`
        ],
        steps: [
          m`Add 4.2 to both sides: $1.5n = 13.5$`,
          m`Divide both sides by 1.5: $n = 9$`,
          m`Check: $1.5(9) - 4.2 = 13.5 - 4.2 = 9.3$ ✓`,
          m`**Answer:** $n = 9$`
        ]
      },
      {
        id: 's4-e', section: 's4', type: 'number',
        prompt: m`Leo ran 2.4 miles on each of $d$ school days. He also ran 3 miles on Saturday. He ran 15 miles in all. Write and solve an equation to find $d$.`,
        answer: '5', unit: 'days',
        hints: [
          m`The school-day miles are $2.4d$. Add the 3 Saturday miles: $2.4d + 3 = 15$.`,
          m`Subtract 3 from both sides. Then divide by 2.4.`
        ],
        steps: [
          m`Equation: $2.4d + 3 = 15$`,
          m`Subtract 3 from both sides: $2.4d = 12$`,
          m`Divide both sides by 2.4: $d = 5$`,
          m`**Answer:** 5 days`
        ]
      },

      /* ------------------------------------------------------------------ *
       * 5 · Solve equations with parentheses: p(x + q) = r (Lesson 5-3)
       * ------------------------------------------------------------------ */
      {
        id: 's5-a', section: 's5', type: 'number',
        prompt: m`Solve $2.5(x + 1.6) = 12$.`,
        answer: '3.2', prefix: 'x =',
        hints: [
          m`**Way 1:** Divide both sides by 2.5 first. **Way 2:** Distribute: $2.5x + 4 = 12$.`,
          m`With Way 1: $x + 1.6 = 4.8$.`
        ],
        steps: [
          m`Divide both sides by 2.5: $x + 1.6 = 4.8$`,
          m`Subtract 1.6 from both sides: $x = 3.2$`,
          m`Or distribute: $2.5x + 4 = 12 \rightarrow 2.5x = 8 \rightarrow x = 3.2$`,
          m`**Answer:** $x = 3.2$`
        ]
      },
      {
        id: 's5-b', section: 's5', type: 'number',
        prompt: m`Solve $4(x - 2.75) = 9$.`,
        answer: '5', prefix: 'x =',
        hints: [
          m`Divide both sides by 4 first, or distribute the 4.`,
          m`$9 \div 4 = 2.25$`
        ],
        steps: [
          m`Divide both sides by 4: $x - 2.75 = 2.25$`,
          m`Add 2.75 to both sides: $x = 5$`,
          m`Check: $4(5 - 2.75) = 4(2.25) = 9$ ✓`,
          m`**Answer:** $x = 5$`
        ]
      },
      {
        id: 's5-c', section: 's5', type: 'number',
        prompt: m`Solve $-3(x + 4) = 18$.`,
        answer: '-10', prefix: 'x =',
        hints: [
          m`Divide both sides by $-3$. A positive divided by a negative is negative.`,
          m`$18 \div (-3) = -6$, so $x + 4 = -6$.`
        ],
        steps: [
          m`Divide both sides by $-3$: $x + 4 = -6$`,
          m`Subtract 4 from both sides: $x = -10$`,
          m`Check: $-3(-10 + 4) = -3(-6) = 18$ ✓`,
          m`**Answer:** $x = -10$`
        ]
      },
      {
        id: 's5-d', section: 's5', type: 'number',
        prompt: m`Solve $\frac{1}{4}(x + 10) = 6$.`,
        answer: '14', prefix: 'x =',
        hints: [
          m`Multiply both sides by 4 to undo $\frac{1}{4}$.`,
          m`Then $x + 10 = 24$.`
        ],
        steps: [
          m`Multiply both sides by 4: $x + 10 = 24$`,
          m`Subtract 10 from both sides: $x = 14$`,
          m`Check: $\frac{1}{4}(14 + 10) = \frac{1}{4}(24) = 6$ ✓`,
          m`**Answer:** $x = 14$`
        ]
      },
      {
        id: 's5-e', section: 's5', type: 'number',
        prompt: m`Solve $1.2(5 + x) = 9$.`,
        answer: '2.5', prefix: 'x =',
        hints: [
          m`Divide both sides by 1.2.`,
          m`$9 \div 1.2 = 7.5$, so $5 + x = 7.5$.`
        ],
        steps: [
          m`Divide both sides by 1.2: $5 + x = 7.5$`,
          m`Subtract 5 from both sides: $x = 2.5$`,
          m`Check: $1.2(5 + 2.5) = 1.2(7.5) = 9$ ✓`,
          m`**Answer:** $x = 2.5$`
        ]
      },

      /* ------------------------------------------------------------------ *
       * 6 · Write and solve p(x + q) = r (Lesson 5-3)
       * ------------------------------------------------------------------ */
      {
        id: 's6-a', section: 's6', type: 'parts',
        prompt: m`Six friends go bowling. Each friend pays \$5.50 to rent shoes and the same price, $g$, for a game. They spend \$57 in all.`,
        parts: [
          { label: 'A', prompt: 'Which equation represents the situation?', type: 'mc', options: [m`$6g + 5.50 = 57$`, m`$6(5.50 + g) = 57$`, m`$5.50(6 + g) = 57$`, m`$6 + 5.50g = 57$`], correct: 1 },
          { label: 'B', prompt: 'What is the price of one game?', type: 'number', answer: '4', prefix: '$' }
        ],
        hints: [
          m`Each friend pays $5.50 + g$. There are 6 friends, so multiply that sum by 6.`,
          m`Divide both sides by 6 first: $5.50 + g = 9.50$.`
        ],
        steps: [
          m`Equation: $6(5.50 + g) = 57$`,
          m`Divide both sides by 6: $5.50 + g = 9.50$`,
          m`Subtract 5.50 from both sides: $g = 4$`,
          m`**Answer:** A) $6(5.50 + g) = 57$ $\;$ B) \$4`
        ]
      },
      {
        id: 's6-b', section: 's6', type: 'parts',
        prompt: m`Four students each buy a \$3.25 notebook and a calculator. The calculators all cost the same, $c$. The students spend \$71 in all.`,
        parts: [
          { label: 'A', prompt: 'Which equation represents the situation?', type: 'mc', options: [m`$4c + 3.25 = 71$`, m`$3.25(c + 4) = 71$`, m`$4(c + 3.25) = 71$`, m`$4 + 3.25c = 71$`], correct: 2 },
          { label: 'B', prompt: 'What is the price of one calculator?', type: 'number', answer: '14.50', prefix: '$' }
        ],
        hints: [
          m`Each student spends $c + 3.25$.`,
          m`Divide both sides by 4 first: $c + 3.25 = 17.75$.`
        ],
        steps: [
          m`Equation: $4(c + 3.25) = 71$`,
          m`Divide both sides by 4: $c + 3.25 = 17.75$`,
          m`Subtract 3.25 from both sides: $c = 14.50$`,
          m`**Answer:** A) $4(c + 3.25) = 71$ $\;$ B) \$14.50`
        ]
      },
      {
        id: 's6-c', section: 's6', type: 'number',
        prompt: m`A family of 5 buys zoo tickets. Each person also pays \$2.75 for a map. They spend \$93.75 in all. Write and solve an equation to find the price of one ticket.`,
        answer: '16', prefix: '$',
        hints: [
          m`Let $t$ be the ticket price. Each person pays $t + 2.75$: $5(t + 2.75) = 93.75$.`,
          m`Divide both sides by 5 first.`
        ],
        steps: [
          m`Equation: $5(t + 2.75) = 93.75$`,
          m`Divide both sides by 5: $t + 2.75 = 18.75$`,
          m`Subtract 2.75 from both sides: $t = 16$`,
          m`**Answer:** \$16`
        ]
      },
      {
        id: 's6-d', section: 's6', type: 'number',
        prompt: m`Three coworkers each order a sandwich and a \$1.95 drink. The sandwiches all cost the same. The bill is \$30.75. Write and solve an equation to find the price of one sandwich.`,
        answer: '8.30', prefix: '$',
        hints: [
          m`Let $s$ be the sandwich price: $3(s + 1.95) = 30.75$.`,
          m`Divide both sides by 3 first.`
        ],
        steps: [
          m`Equation: $3(s + 1.95) = 30.75$`,
          m`Divide both sides by 3: $s + 1.95 = 10.25$`,
          m`Subtract 1.95 from both sides: $s = 8.30$`,
          m`**Answer:** \$8.30`
        ]
      },
      {
        id: 's6-e', section: 's6', type: 'parts',
        prompt: m`A league gives each of its 8 teams $x$ jerseys plus 2 extra jerseys. It hands out 112 jerseys in all.`,
        parts: [
          { label: 'A', prompt: 'Which equation represents the situation?', type: 'mc', options: [m`$8x + 2 = 112$`, m`$2(x + 8) = 112$`, m`$8 + 2x = 112$`, m`$8(x + 2) = 112$`], correct: 3 },
          { label: 'B', prompt: m`What is the value of $x$?`, type: 'number', answer: '12', unit: 'jerseys' }
        ],
        hints: [
          m`**Each** team gets $x + 2$ jerseys, so the 2 extra is inside the parentheses.`,
          m`Divide both sides by 8 first.`
        ],
        steps: [
          m`Equation: $8(x + 2) = 112$`,
          m`Divide both sides by 8: $x + 2 = 14$`,
          m`Subtract 2 from both sides: $x = 12$`,
          m`**Answer:** A) $8(x + 2) = 112$ $\;$ B) 12 jerseys`
        ]
      }
    ],

    /* ---------------------------------------------------------------------- *
     * "Try one like it": a matching problem for each problem above.
     * ---------------------------------------------------------------------- */
    twins: {
      's1-a': {
        type: 'multi',
        prompt: m`Select **all** the true statements.`,
        options: [
          m`Adding 6 undoes subtracting 6.`,
          m`Multiplying by 4 undoes dividing by 4.`,
          m`Subtracting 2 undoes dividing by 2.`,
          m`Dividing by 10 undoes multiplying by 10.`,
          m`Adding 3 undoes multiplying by 3.`
        ],
        correct: [0, 1, 3],
        hints: [m`Inverse pairs: addition and subtraction, multiplication and division.`, m`Test with a number: start at 12 and do both steps.`],
        steps: [m`$12 - 6 + 6 = 12$ ✓, $\;12 \div 4 \times 4 = 12$ ✓, $\;12 \times 10 \div 10 = 12$ ✓`, m`$12 \div 2 - 2 = 4$ ✗, $\;12 \times 3 + 3 = 39$ ✗`, m`**Answer:** the first, second, and fourth statements`]
      },
      's1-b': {
        type: 'parts',
        prompt: m`Which Property of Equality was used in each step?`,
        parts: [
          { label: 'A', prompt: m`$6x = 54 \;\rightarrow\; x = 9$`, type: 'mc', options: ['Addition', 'Subtraction', 'Multiplication', 'Division'], correct: 3 },
          { label: 'B', prompt: m`$x - 7 = 2 \;\rightarrow\; x = 9$`, type: 'mc', options: ['Addition', 'Subtraction', 'Multiplication', 'Division'], correct: 0 }
        ],
        hints: [m`What was done to both sides?`, m`Each step uses the inverse of the operation on $x$.`],
        steps: [m`$6x$: divide both sides by 6 → **Division**`, m`$x - 7$: add 7 to both sides → **Addition**`]
      },
      's1-c': {
        type: 'parts',
        prompt: m`Complete each sentence.`,
        parts: [
          { label: 'A', prompt: m`Dividing by 8 is undone by ______ by 8.`, type: 'word', accept: ['multiplying', 'multiplication', 'multiply'] },
          { label: 'B', prompt: m`Adding 15 is undone by ______ 15.`, type: 'word', accept: ['subtracting', 'subtraction', 'subtract'] }
        ],
        hints: [m`Multiplication and division are inverses.`, m`Addition and subtraction are inverses.`],
        steps: [m`$40 \div 8 \times 8 = 40$, so multiplying undoes dividing.`, m`$40 + 15 - 15 = 40$, so subtracting undoes adding.`, m`**Answer:** A) multiplying $\;$ B) subtracting`]
      },
      's1-d': {
        type: 'mc',
        prompt: m`Which steps solve the equation $\frac{x}{5} + 2 = 9$?`,
        options: [
          m`Add 2 to both sides, then multiply both sides by 5.`,
          m`Subtract 2 from both sides, then multiply both sides by 5.`,
          m`Subtract 2 from both sides, then divide both sides by 5.`,
          m`Divide both sides by 5, then subtract 2 from both sides.`
        ],
        correct: 1,
        hints: [m`Undo $+2$ first by subtracting 2.`, m`Then undo dividing by 5 by multiplying by 5.`],
        steps: [m`Subtract 2: $\frac{x}{5} = 7$`, m`Multiply by 5: $x = 35$`, m`**Answer:** Subtract 2, then multiply by 5.`]
      },
      's1-e': {
        type: 'mc',
        prompt: m`To solve $\frac{x}{2} - 7 = 3$, Rosa adds 7 to both sides first. Which property of equality does she use **next**?`,
        options: ['Addition Property of Equality', 'Subtraction Property of Equality', 'Multiplication Property of Equality', 'Division Property of Equality'],
        correct: 2,
        hints: [m`After adding 7: $\frac{x}{2} = 10$.`, m`What undoes dividing by 2?`],
        steps: [m`Add 7: $\frac{x}{2} = 10$`, m`Multiply both sides by 2: $x = 20$`, m`**Answer:** Multiplication Property of Equality`]
      },
      's2-a': {
        type: 'parts',
        prompt: m`Carla paid \$59.99 for a tablet case. Then she bought 4 screen protectors that each cost the same amount, $s$. She spent \$87.95 in all.`,
        parts: [
          { label: 'A', prompt: 'Which equation represents the situation?', type: 'mc', options: [m`$4(59.99 + s) = 87.95$`, m`$59.99 + 4s = 87.95$`, m`$59.99s + 4 = 87.95$`, m`$4s - 59.99 = 87.95$`], correct: 1 },
          { label: 'B', prompt: 'What is the price of one screen protector?', type: 'number', answer: '6.99', prefix: '$' }
        ],
        hints: [m`The case is bought once. The protectors cost $4s$.`, m`Subtract 59.99, then divide by 4.`],
        steps: [m`$59.99 + 4s = 87.95$`, m`$4s = 27.96$`, m`$s = 6.99$, so \$6.99`]
      },
      's2-b': {
        type: 'parts',
        prompt: m`A car rental costs \$35 plus the same amount, $d$, for each day. A 7-day rental costs \$189.`,
        parts: [
          { label: 'A', prompt: 'Which equation represents the situation?', type: 'mc', options: [m`$35 + 7d = 189$`, m`$7 + 35d = 189$`, m`$7(35 + d) = 189$`, m`$35d - 7 = 189$`], correct: 0 },
          { label: 'B', prompt: 'What is the daily charge?', type: 'number', answer: '22', prefix: '$' }
        ],
        hints: [m`The \$35 is paid once. The daily charge is paid 7 times.`, m`Subtract 35, then divide by 7.`],
        steps: [m`$35 + 7d = 189$`, m`$7d = 154$`, m`$d = 22$, so \$22 per day`]
      },
      's2-c': {
        type: 'parts',
        prompt: m`An electrician charges \$80 to come to a house plus \$55 for each hour, $h$. The bill was \$327.50.`,
        parts: [
          { label: 'A', prompt: 'Which equation represents the situation?', type: 'mc', options: [m`$55 + 80h = 327.50$`, m`$55(80 + h) = 327.50$`, m`$80 + 55h = 327.50$`, m`$80h - 55 = 327.50$`], correct: 2 },
          { label: 'B', prompt: 'How many hours did the electrician work?', type: 'number', answer: '4.5', unit: 'hours' }
        ],
        hints: [m`The \$80 is charged once.`, m`Subtract 80, then divide by 55.`],
        steps: [m`$80 + 55h = 327.50$`, m`$55h = 247.50$`, m`$h = 4.5$ hours`]
      },
      's2-d': {
        type: 'number',
        prompt: m`A family buys 5 museum tickets that each cost the same amount. They also pay \$8.75 to park. The total is \$106.25. What is the price of one ticket?`,
        answer: '19.50', prefix: '$',
        hints: [m`$5t + 8.75 = 106.25$`, m`Subtract 8.75, then divide by 5.`],
        steps: [m`$5t + 8.75 = 106.25$`, m`$5t = 97.50$`, m`$t = 19.50$, so \$19.50`]
      },
      's2-e': {
        type: 'parts',
        prompt: m`Nora has \$56. She saves \$12 each week. She wants to have \$200. Let $w$ be the number of weeks.`,
        parts: [
          { label: 'A', prompt: 'Which equation represents the situation?', type: 'mc', options: [m`$12 + 56w = 200$`, m`$56 + 12w = 200$`, m`$12(w + 56) = 200$`, m`$56w - 12 = 200$`], correct: 1 },
          { label: 'B', prompt: 'How many weeks will it take?', type: 'number', answer: '12', unit: 'weeks' }
        ],
        hints: [m`Start with 56 and add 12 each week.`, m`Subtract 56, then divide by 12.`],
        steps: [m`$56 + 12w = 200$`, m`$12w = 144$`, m`$w = 12$ weeks`]
      },
      's3-a': {
        type: 'multi',
        prompt: m`Select **all** the equations that are equivalent to $\frac{1}{5}(10x + 15) = 23$.`,
        options: [m`$2x + 3 = 23$`, m`$10x + 15 = 115$`, m`$x = 10$`, m`$2x + 15 = 23$`, m`$10x + 3 = 23$`],
        correct: [0, 1, 2],
        hints: [m`Distribute $\frac{1}{5}$ to **both** terms, or multiply both sides by 5.`, m`Solve to find $x$.`],
        steps: [m`Distribute: $2x + 3 = 23$ ✓, so $x = 10$ ✓`, m`Multiply both sides by 5: $10x + 15 = 115$ ✓`, m`The other two did not multiply every term correctly ✗`]
      },
      's3-b': {
        type: 'multi',
        prompt: m`Select **all** the equations that are equivalent to $6(x - 2) = 42$.`,
        options: [m`$6x - 12 = 42$`, m`$x - 2 = 7$`, m`$6x - 2 = 42$`, m`$x = 9$`, m`$x = 5$`],
        correct: [0, 1, 3],
        hints: [m`Distribute the 6, or divide both sides by 6.`, m`Then solve for $x$.`],
        steps: [m`Distribute: $6x - 12 = 42$ ✓`, m`Divide by 6: $x - 2 = 7$ ✓, so $x = 9$ ✓`, m`$6x - 2 = 42$ forgot to multiply 2 by 6 ✗. $\;x = 5$ ✗`]
      },
      's3-c': {
        type: 'multi',
        prompt: m`Select **all** the equations that are equivalent to $5x + 15 = 40$.`,
        options: [m`$5(x + 3) = 40$`, m`$5x = 25$`, m`$x = 5$`, m`$x + 15 = 8$`, m`$5x = 55$`],
        correct: [0, 1, 2],
        hints: [m`Solve first: subtract 15, then divide by 5.`, m`$5(x + 3)$ distributes to $5x + 15$.`],
        steps: [m`$5x = 25$ ✓, so $x = 5$ ✓`, m`$5(x + 3) = 5x + 15$ ✓`, m`$x + 15 = 8$ and $5x = 55$ give other solutions ✗`]
      },
      's3-d': {
        type: 'multi',
        prompt: m`Select **all** the equations that are equivalent to $-3(x - 2) = 12$.`,
        options: [m`$-3x + 6 = 12$`, m`$-3x - 6 = 12$`, m`$x - 2 = -4$`, m`$x = -2$`, m`$x = 6$`],
        correct: [0, 2, 3],
        hints: [m`$-3 \times (-2) = +6$`, m`Or divide both sides by $-3$.`],
        steps: [m`Distribute: $-3x + 6 = 12$ ✓`, m`Divide by $-3$: $x - 2 = -4$ ✓, so $x = -2$ ✓`, m`$-3x - 6 = 12$ has the wrong sign ✗. $\;x = 6$ ✗`]
      },
      's3-e': {
        type: 'multi',
        prompt: m`Select **all** the equations that are equivalent to $\frac{1}{3}(9x - 6) = 16$.`,
        options: [m`$3x - 2 = 16$`, m`$9x - 6 = 48$`, m`$3x = 18$`, m`$3x - 6 = 16$`, m`$x = 4$`],
        correct: [0, 1, 2],
        hints: [m`Distribute $\frac{1}{3}$, or multiply both sides by 3.`, m`Solve to check each choice.`],
        steps: [m`Distribute: $3x - 2 = 16$ ✓, so $3x = 18$ ✓ and $x = 6$`, m`Multiply by 3: $9x - 6 = 48$ ✓`, m`$3x - 6 = 16$ did not divide the 6 by 3 ✗. $\;x = 4$ ✗`]
      },
      's4-a': {
        type: 'parts',
        prompt: m`Ty has 20 feet of rope. He uses 4.4 feet to tie a boat. He cuts the rest into pieces that are each 2.6 feet long. Let $p$ be the number of pieces.`,
        parts: [
          { label: 'A', prompt: 'Which equation represents the situation?', type: 'mc', options: [m`$4.4p + 2.6 = 20$`, m`$2.6p + 4.4 = 20$`, m`$2.6p - 4.4 = 20$`, m`$2.6(p + 4.4) = 20$`], correct: 1 },
          { label: 'B', prompt: 'How many pieces can he cut?', type: 'number', answer: '6', unit: 'pieces' }
        ],
        hints: [m`The pieces use $2.6p$ feet. Add the 4.4 feet.`, m`Subtract 4.4, then divide by 2.6.`],
        steps: [m`$2.6p + 4.4 = 20$`, m`$2.6p = 15.6$`, m`$p = 6$ pieces`]
      },
      's4-b': {
        type: 'parts',
        prompt: m`A cafe has 10 liters of juice. It saves 1.6 liters for smoothies. It pours the rest into bottles that each hold 0.6 liter. Let $b$ be the number of bottles.`,
        parts: [
          { label: 'A', prompt: 'Which equation represents the situation?', type: 'mc', options: [m`$0.6b + 1.6 = 10$`, m`$1.6b + 0.6 = 10$`, m`$0.6(b + 1.6) = 10$`, m`$10 - 0.6b = 1.6b$`], correct: 0 },
          { label: 'B', prompt: 'How many bottles can it fill?', type: 'number', answer: '14', unit: 'bottles' }
        ],
        hints: [m`The bottles hold $0.6b$ liters. Add the 1.6 liters saved.`, m`Subtract 1.6, then divide by 0.6.`],
        steps: [m`$0.6b + 1.6 = 10$`, m`$0.6b = 8.4$`, m`$b = 14$ bottles`]
      },
      's4-c': {
        type: 'number',
        prompt: m`Solve $0.6x + 3.4 = 10$.`,
        answer: '11', prefix: 'x =',
        hints: [m`Subtract 3.4 from both sides.`, m`Then divide by 0.6.`],
        steps: [m`$0.6x = 6.6$`, m`$x = 11$`]
      },
      's4-d': {
        type: 'number',
        prompt: m`Solve $2.5n - 3.5 = 11.5$.`,
        answer: '6', prefix: 'n =',
        hints: [m`Add 3.5 to both sides.`, m`Then divide by 2.5.`],
        steps: [m`$2.5n = 15$`, m`$n = 6$`]
      },
      's4-e': {
        type: 'number',
        prompt: m`Maya swam 1.2 kilometers on each of $d$ days. She also swam 2.4 kilometers on Sunday. She swam 9.6 kilometers in all. Write and solve an equation to find $d$.`,
        answer: '6', unit: 'days',
        hints: [m`$1.2d + 2.4 = 9.6$`, m`Subtract 2.4, then divide by 1.2.`],
        steps: [m`$1.2d + 2.4 = 9.6$`, m`$1.2d = 7.2$`, m`$d = 6$ days`]
      },
      's5-a': {
        type: 'number',
        prompt: m`Solve $1.5(x + 2.2) = 9$.`,
        answer: '3.8', prefix: 'x =',
        hints: [m`Divide both sides by 1.5.`, m`$x + 2.2 = 6$`],
        steps: [m`$x + 2.2 = 6$`, m`$x = 3.8$`]
      },
      's5-b': {
        type: 'number',
        prompt: m`Solve $5(x - 1.25) = 13$.`,
        answer: '3.85', prefix: 'x =',
        hints: [m`Divide both sides by 5.`, m`$x - 1.25 = 2.6$`],
        steps: [m`$x - 1.25 = 2.6$`, m`$x = 3.85$`]
      },
      's5-c': {
        type: 'number',
        prompt: m`Solve $-4(x - 3) = 20$.`,
        answer: '-2', prefix: 'x =',
        hints: [m`Divide both sides by $-4$.`, m`$x - 3 = -5$`],
        steps: [m`$x - 3 = -5$`, m`$x = -2$`]
      },
      's5-d': {
        type: 'number',
        prompt: m`Solve $\frac{1}{3}(x + 8) = 7$.`,
        answer: '13', prefix: 'x =',
        hints: [m`Multiply both sides by 3.`, m`$x + 8 = 21$`],
        steps: [m`$x + 8 = 21$`, m`$x = 13$`]
      },
      's5-e': {
        type: 'number',
        prompt: m`Solve $2.4(3 + x) = 12$.`,
        answer: '2', prefix: 'x =',
        hints: [m`Divide both sides by 2.4.`, m`$3 + x = 5$`],
        steps: [m`$3 + x = 5$`, m`$x = 2$`]
      },
      's6-a': {
        type: 'parts',
        prompt: m`Five friends play mini golf. Each friend pays \$2.50 for a drink and the same price, $g$, for a round. They spend \$47.50 in all.`,
        parts: [
          { label: 'A', prompt: 'Which equation represents the situation?', type: 'mc', options: [m`$5g + 2.50 = 47.50$`, m`$2.50(5 + g) = 47.50$`, m`$5(g + 2.50) = 47.50$`, m`$5 + 2.50g = 47.50$`], correct: 2 },
          { label: 'B', prompt: 'What is the price of one round?', type: 'number', answer: '7', prefix: '$' }
        ],
        hints: [m`Each friend pays $g + 2.50$.`, m`Divide both sides by 5 first.`],
        steps: [m`$5(g + 2.50) = 47.50$`, m`$g + 2.50 = 9.50$`, m`$g = 7$, so \$7`]
      },
      's6-b': {
        type: 'parts',
        prompt: m`Three students each buy a \$4.75 binder and a backpack. The backpacks all cost the same, $b$. They spend \$89.25 in all.`,
        parts: [
          { label: 'A', prompt: 'Which equation represents the situation?', type: 'mc', options: [m`$3(b + 4.75) = 89.25$`, m`$3b + 4.75 = 89.25$`, m`$4.75(b + 3) = 89.25$`, m`$3 + 4.75b = 89.25$`], correct: 0 },
          { label: 'B', prompt: 'What is the price of one backpack?', type: 'number', answer: '25', prefix: '$' }
        ],
        hints: [m`Each student spends $b + 4.75$.`, m`Divide both sides by 3 first.`],
        steps: [m`$3(b + 4.75) = 89.25$`, m`$b + 4.75 = 29.75$`, m`$b = 25$, so \$25`]
      },
      's6-c': {
        type: 'number',
        prompt: m`A family of 4 buys train tickets. Each person also pays \$1.75 for a snack. They spend \$59 in all. Write and solve an equation to find the price of one ticket.`,
        answer: '13', prefix: '$',
        hints: [m`$4(t + 1.75) = 59$`, m`Divide both sides by 4 first.`],
        steps: [m`$4(t + 1.75) = 59$`, m`$t + 1.75 = 14.75$`, m`$t = 13$, so \$13`]
      },
      's6-d': {
        type: 'number',
        prompt: m`Six coworkers each order a salad and a \$2.25 drink. The salads all cost the same. The bill is \$63. Write and solve an equation to find the price of one salad.`,
        answer: '8.25', prefix: '$',
        hints: [m`$6(s + 2.25) = 63$`, m`Divide both sides by 6 first.`],
        steps: [m`$6(s + 2.25) = 63$`, m`$s + 2.25 = 10.50$`, m`$s = 8.25$, so \$8.25`]
      },
      's6-e': {
        type: 'parts',
        prompt: m`A school gives each of its 9 classes $x$ library books plus 3 extra books. It hands out 135 books in all.`,
        parts: [
          { label: 'A', prompt: 'Which equation represents the situation?', type: 'mc', options: [m`$9x + 3 = 135$`, m`$9(x + 3) = 135$`, m`$3(x + 9) = 135$`, m`$9 + 3x = 135$`], correct: 1 },
          { label: 'B', prompt: m`What is the value of $x$?`, type: 'number', answer: '12', unit: 'books' }
        ],
        hints: [m`**Each** class gets $x + 3$ books.`, m`Divide both sides by 9 first.`],
        steps: [m`$9(x + 3) = 135$`, m`$x + 3 = 15$`, m`$x = 12$ books`]
      }
    }
  });
})();
