/*
 * Grade 6 · Topic 4 Mid-Topic Quiz Review — Equations (Lessons 4-1 to 4-5)
 *
 * The sections follow the question types on the Topic 4 Mid-Topic quiz, in quiz order.
 * The problems come from Lessons 4-1 to 4-5 (not from the quiz itself).
 *
 * Text rules:  $...$ is math,  \$ is a dollar sign,  **bold**,  a blank line starts a new paragraph.
 */
(function () {
  var m = String.raw;

  WDMS.registerReview({
    id: 'g6-topic4-mid',
    grade: 6,
    assessment: 'quiz',
    learning: true,
    title: 'Topic 4 Mid-Topic Quiz Review',
    subtitle: 'Write and Solve Equations',

    sections: [
      { id: 's1', title: 'Inverse operations', lesson: '4-2 and 4-3', blurb: 'Undo an operation to get the variable alone.' },
      { id: 's2', title: 'Multiply by a fraction', lesson: '4-5', blurb: 'Solve equations with fraction coefficients.' },
      { id: 's3', title: 'Division equations', lesson: '4-4', blurb: 'Write and solve equations with division.' },
      { id: 's4', title: 'Subtraction equations', lesson: '4-3', blurb: 'Write and solve equations with subtraction.' },
      { id: 's5', title: 'Multiplication equations', lesson: '4-4 and 4-5', blurb: 'Find the cost or amount for one.' },
      { id: 's6', title: 'Perimeter and area equations', lesson: '4-4 and 4-5', blurb: 'Use a formula to find a missing side.' },
      { id: 's7', title: 'Addition equations', lesson: '4-3 and 4-5', blurb: 'Whole numbers, decimals, and mixed numbers.' },
      { id: 's8', title: 'Which value is a solution?', lesson: '4-1', blurb: 'Substitute to check.' }
    ],

    problems: [
      /* ------------------------------------------------------------------ *
       * 1 · Inverse operations (Lessons 4-2 and 4-3)
       * ------------------------------------------------------------------ */
      {
        id: 's1-a', section: 's1', type: 'matrix',
        prompt: m`Operations with an **inverse relationship** undo each other. Choose the inverse of each operation.`,
        columns: ['Addition', 'Subtraction', 'Multiplication', 'Division'],
        rows: [
          { label: 'Addition', correct: 1 },
          { label: 'Subtraction', correct: 0 },
          { label: 'Multiplication', correct: 3 },
          { label: 'Division', correct: 2 }
        ],
        hints: [
          m`An inverse operation undoes what the first one did. If you add 5, how do you get back to where you started?`,
          m`If you multiply by 3, how do you undo it?`
        ],
        steps: [
          m`Adding and subtracting undo each other: $10 + 5 - 5 = 10$.`,
          m`Multiplying and dividing undo each other: $10 \times 3 \div 3 = 10$.`,
          m`**Answer:** addition ↔ subtraction, and multiplication ↔ division`
        ]
      },
      {
        id: 's1-b', section: 's1', type: 'mc',
        prompt: m`How can you use an inverse operation to solve $n + 7 = 25$?`,
        options: [
          m`Subtract 7 from both sides, so $n = 18$.`,
          m`Add 7 to both sides, so $n = 32$.`,
          m`Subtract 7 from the left side only, so $n = 25$.`,
          m`Divide both sides by 7, so $n = 3\frac{4}{7}$.`
        ],
        correct: 0,
        hints: [
          m`$n$ has 7 **added** to it. What undoes adding 7?`,
          m`Whatever you do to one side, you must do to the other side.`
        ],
        steps: [
          m`Subtraction undoes addition, so subtract 7.`,
          m`Do it to **both** sides: $n + 7 - 7 = 25 - 7$`,
          m`$n = 18$. Check: $18 + 7 = 25$ ✓`
        ]
      },
      {
        id: 's1-c', section: 's1', type: 'mc',
        prompt: m`Which property of equality would you use to solve $a \div 9 = 2$?`,
        options: ['Addition Property of Equality', 'Subtraction Property of Equality', 'Multiplication Property of Equality', 'Division Property of Equality'],
        correct: 2,
        hints: [
          m`$a$ is **divided** by 9. What undoes division?`,
          m`Multiply both sides by 9.`
        ],
        steps: [
          m`Multiplication undoes division.`,
          m`$a \div 9 \times 9 = 2 \times 9$, so $a = 18$.`,
          m`Multiplying both sides by the same number uses the **Multiplication Property of Equality**.`
        ]
      },
      {
        id: 's1-d', section: 's1', type: 'mc',
        prompt: m`Johnny says he solved $x - 3.5 = 7.2$ by adding 3.5 to the left side of the equation. Which statement is true?`,
        options: [
          m`Johnny is correct. Adding 3.5 to the left side gives $x = 7.2$.`,
          m`Johnny is incorrect. He must add 3.5 to **both** sides, so $x = 10.7$.`,
          m`Johnny is incorrect. He must subtract 3.5 from both sides, so $x = 3.7$.`,
          m`Johnny is incorrect. He must multiply both sides by 3.5.`
        ],
        correct: 1,
        hints: [
          m`Adding 3.5 is the right inverse operation. But is doing it to one side enough?`,
          m`An equation is like a balance: change both sides the same way.`
        ],
        steps: [
          m`Addition undoes subtracting 3.5, so adding 3.5 is the right idea.`,
          m`It must be done to both sides: $x - 3.5 + 3.5 = 7.2 + 3.5$`,
          m`$x = 10.7$. Check: $10.7 - 3.5 = 7.2$ ✓`
        ]
      },

      /* ------------------------------------------------------------------ *
       * 2 · Multiply by a fraction (Lesson 4-5)
       * ------------------------------------------------------------------ */
      {
        id: 's2-a', section: 's2', type: 'parts',
        prompt: m`A fraction, $f$, multiplied by 5 equals $\frac{1}{8}$.`,
        parts: [
          { label: 'A', prompt: 'Which equation represents the situation?', type: 'mc', options: [m`$5f = \frac{1}{8}$`, m`$f + 5 = \frac{1}{8}$`, m`$f \div 5 = \frac{1}{8}$`, m`$\frac{1}{8}f = 5$`], correct: 0 },
          { label: 'B', prompt: m`Solve for $f$. Type a fraction like 3/4.`, type: 'number', answer: '1/40' }
        ],
        hints: [
          m`“Multiplied by 5” means $5f$, and “equals $\frac{1}{8}$” means $= \frac{1}{8}$.`,
          m`Divide both sides by 5. Dividing by 5 is the same as multiplying by $\frac{1}{5}$.`
        ],
        steps: [
          m`Equation: $5f = \frac{1}{8}$`,
          m`Divide both sides by 5: $f = \frac{1}{8} \div 5 = \frac{1}{8} \times \frac{1}{5}$`,
          m`$f = \frac{1}{40}$`,
          m`**Answer:** A) $5f = \frac{1}{8}$ $\;$ B) $f = \frac{1}{40}$`
        ]
      },
      {
        id: 's2-b', section: 's2', type: 'number',
        prompt: m`Solve for $y$.

$$9 = \frac{3}{8}y$$`,
        answer: '24',
        hints: [
          m`To undo multiplying by $\frac{3}{8}$, multiply both sides by its reciprocal, $\frac{8}{3}$.`,
          m`$9 \times \frac{8}{3} = \frac{72}{3}$`
        ],
        steps: [
          m`Multiply both sides by the reciprocal of $\frac{3}{8}$: $9 \times \frac{8}{3} = \frac{3}{8}y \times \frac{8}{3}$`,
          m`$\frac{72}{3} = y$`,
          m`$y = 24$. Check: $\frac{3}{8} \times 24 = 9$ ✓`
        ]
      },
      {
        id: 's2-c', section: 's2', type: 'number',
        prompt: m`Solve for $f$.

$$\frac{f}{2} = \frac{5}{8}$$

Type a fraction, a mixed number like 2 1/2, or a decimal.`,
        answer: '5/4',
        hints: [
          m`$\frac{f}{2}$ means $f$ divided by 2. What undoes dividing by 2?`,
          m`Multiply both sides by 2: $\frac{5}{8} \times 2$.`
        ],
        steps: [
          m`Multiply both sides by 2: $f = \frac{5}{8} \times 2$`,
          m`$= \frac{10}{8} = \frac{5}{4}$`,
          m`**Answer:** $f = \frac{5}{4}$, or $1\frac{1}{4}$`
        ]
      },
      {
        id: 's2-d', section: 's2', type: 'parts',
        prompt: m`A rectangle has a length of $\frac{3}{7}$ foot and an area of 2 square feet.`,
        parts: [
          { label: 'A', prompt: m`Which equation can you use to find the width, $w$? (Area = length × width)`, type: 'mc', options: [m`$\frac{3}{7}w = 2$`, m`$\frac{3}{7} + w = 2$`, m`$2w = \frac{3}{7}$`, m`$w \div \frac{3}{7} = 2$`], correct: 0 },
          { label: 'B', prompt: m`What is the width? Type a fraction or mixed number.`, type: 'number', answer: '14/3', unit: 'ft' }
        ],
        hints: [
          m`Area = length × width, so $2 = \frac{3}{7}w$.`,
          m`Multiply both sides by $\frac{7}{3}$, the reciprocal of $\frac{3}{7}$.`
        ],
        steps: [
          m`Equation: $\frac{3}{7}w = 2$`,
          m`Multiply both sides by $\frac{7}{3}$: $w = 2 \times \frac{7}{3} = \frac{14}{3}$`,
          m`$\frac{14}{3} = 4\frac{2}{3}$`,
          m`**Answer:** A) $\frac{3}{7}w = 2$ $\;$ B) $4\frac{2}{3}$ feet`
        ]
      },

      /* ------------------------------------------------------------------ *
       * 3 · Division equations (Lesson 4-4)
       * ------------------------------------------------------------------ */
      {
        id: 's3-a', section: 's3', type: 'number',
        prompt: m`Solve for $j$.

$$42 \div j = 6$$`,
        answer: '7',
        hints: [
          m`Think: 42 divided by **what number** gives 6?`,
          m`You can also write it as $6j = 42$ and divide both sides by 6.`
        ],
        steps: [
          m`If $42 \div j = 6$, then $6 \times j = 42$.`,
          m`Divide both sides by 6: $j = 42 \div 6 = 7$`,
          m`Check: $42 \div 7 = 6$ ✓`
        ]
      },
      {
        id: 's3-b', section: 's3', type: 'parts',
        prompt: m`Kelsey and her 4 sisters spent an equal amount of time cleaning their home. Each of the 5 girls cleaned for 3 hours. Let $c$ be the total number of hours they cleaned.`,
        parts: [
          { label: 'A', prompt: 'Which equation represents the situation?', type: 'mc', options: [m`$c \div 5 = 3$`, m`$c - 5 = 3$`, m`$5 \div c = 3$`, m`$c + 5 = 3$`], correct: 0 },
          { label: 'B', prompt: m`Solve for $c$.`, type: 'number', answer: '15', unit: 'hours' }
        ],
        hints: [
          m`The total time, $c$, is shared equally by 5 girls, and each girl's share is 3 hours.`,
          m`To undo dividing by 5, multiply both sides by 5.`
        ],
        steps: [
          m`Equation: $c \div 5 = 3$`,
          m`Multiply both sides by 5: $c = 3 \times 5 = 15$`,
          m`**Answer:** A) $c \div 5 = 3$ $\;$ B) 15 hours`
        ]
      },
      {
        id: 's3-c', section: 's3', type: 'number',
        prompt: m`Solve for $r$.

$$r \div 187 = 9$$`,
        answer: '1683',
        hints: [
          m`$r$ is divided by 187. What undoes dividing by 187?`,
          m`Multiply both sides by 187: $9 \times 187$.`
        ],
        steps: [
          m`Multiply both sides by 187: $r = 9 \times 187$`,
          m`$9 \times 187 = 1{,}683$`,
          m`Check: $1{,}683 \div 187 = 9$ ✓`
        ]
      },
      {
        id: 's3-d', section: 's3', type: 'mc',
        prompt: m`Which value of $m$ is the solution of $4 = 36 \div m$?`,
        options: [m`$m = 4$`, m`$m = 6$`, m`$m = 8$`, m`$m = 9$`],
        correct: 3,
        hints: [
          m`Substitute each value into $36 \div m$. Which one gives 4?`,
          m`Or think: $4 \times m = 36$.`
        ],
        steps: [
          m`$36 \div 4 = 9$ ✗ $\;$ $36 \div 6 = 6$ ✗ $\;$ $36 \div 8 = 4.5$ ✗`,
          m`$36 \div 9 = 4$ ✓`,
          m`**Answer:** $m = 9$`
        ]
      },

      /* ------------------------------------------------------------------ *
       * 4 · Subtraction equations (Lesson 4-3)
       * ------------------------------------------------------------------ */
      {
        id: 's4-a', section: 's4', type: 'parts',
        prompt: m`You give 21 baseball cards to a friend and have 9 cards left. Let $t$ be the number of cards you started with.`,
        parts: [
          { label: 'A', prompt: 'Which equation represents the situation?', type: 'mc', options: [m`$t - 21 = 9$`, m`$t + 21 = 9$`, m`$21 - t = 9$`, m`$9 - t = 21$`], correct: 0 },
          { label: 'B', prompt: m`How many cards did you start with?`, type: 'number', answer: '30', unit: 'cards' }
        ],
        hints: [
          m`Start with $t$ cards and take away 21. The result is 9.`,
          m`Add 21 to both sides to undo the subtraction.`
        ],
        steps: [
          m`Equation: $t - 21 = 9$`,
          m`Add 21 to both sides: $t = 9 + 21 = 30$`,
          m`**Answer:** A) $t - 21 = 9$ $\;$ B) 30 cards`
        ]
      },
      {
        id: 's4-b', section: 's4', type: 'parts',
        prompt: m`The outside temperature dropped 20°F between breakfast and dinner. At dinner it was 35°F. Let $t$ be the temperature at breakfast.`,
        parts: [
          { label: 'A', prompt: 'Which equation represents the situation?', type: 'mc', options: [m`$t + 20 = 35$`, m`$t - 20 = 35$`, m`$20 - t = 35$`, m`$35 - t = 20t$`], correct: 1 },
          { label: 'B', prompt: m`What was the temperature at breakfast?`, type: 'number', answer: '55', unit: '°F' }
        ],
        hints: [
          m`The temperature **dropped**, so 20 is subtracted from the breakfast temperature.`,
          m`Add 20 to both sides.`
        ],
        steps: [
          m`Equation: $t - 20 = 35$`,
          m`Add 20 to both sides: $t = 35 + 20 = 55$`,
          m`**Answer:** A) $t - 20 = 35$ $\;$ B) 55°F`
        ]
      },
      {
        id: 's4-c', section: 's4', type: 'number',
        prompt: m`Solve for $s$.

$$32 = s - 19$$`,
        answer: '51',
        hints: [
          m`19 is subtracted from $s$. Undo it by adding 19.`,
          m`Add 19 to **both** sides: $32 + 19$.`
        ],
        steps: [
          m`Add 19 to both sides: $32 + 19 = s - 19 + 19$`,
          m`$51 = s$`,
          m`Check: $51 - 19 = 32$ ✓`
        ]
      },
      {
        id: 's4-d', section: 's4', type: 'number',
        prompt: m`Solve for $z$.

$$z - 313 = 176$$`,
        answer: '489',
        hints: [
          m`Add 313 to both sides.`,
          m`$176 + 313$`
        ],
        steps: [
          m`Add 313 to both sides: $z = 176 + 313$`,
          m`$z = 489$`,
          m`Check: $489 - 313 = 176$ ✓`
        ]
      },

      /* ------------------------------------------------------------------ *
       * 5 · Multiplication equations (Lessons 4-4 and 4-5)
       * ------------------------------------------------------------------ */
      {
        id: 's5-a', section: 's5', type: 'parts',
        prompt: m`There are 30 students in the drama club. They ride in 5 vans with an equal number of students in each van. Let $s$ be the number of students in each van.`,
        parts: [
          { label: 'A', prompt: 'Which equation represents the situation?', type: 'mc', options: [m`$s + 5 = 30$`, m`$30s = 5$`, m`$5s = 30$`, m`$s - 5 = 30$`], correct: 2 },
          { label: 'B', prompt: m`How many students ride in each van?`, type: 'number', answer: '6', unit: 'students' }
        ],
        hints: [
          m`5 vans, each with $s$ students, makes 30 in all: $5 \times s = 30$.`,
          m`Divide both sides by 5.`
        ],
        steps: [
          m`Equation: $5s = 30$`,
          m`Divide both sides by 5: $s = 30 \div 5 = 6$`,
          m`**Answer:** A) $5s = 30$ $\;$ B) 6 students`
        ]
      },
      {
        id: 's5-b', section: 's5', type: 'parts',
        prompt: m`Mr. Marlon buys 4 water park tickets that each cost the same amount. The total cost is \$210. Let $t$ be the cost of each ticket.`,
        parts: [
          { label: 'A', prompt: 'Which equation represents the situation?', type: 'mc', options: [m`$t + 4 = 210$`, m`$4t = 210$`, m`$t \div 4 = 210$`, m`$210t = 4$`], correct: 1 },
          { label: 'B', prompt: m`How much does each ticket cost?`, type: 'number', answer: '52.50', prefix: '$' }
        ],
        hints: [
          m`4 tickets at $t$ dollars each cost $4t$ in all.`,
          m`Divide both sides by 4: $210 \div 4$.`
        ],
        steps: [
          m`Equation: $4t = 210$`,
          m`Divide both sides by 4: $t = 210 \div 4 = 52.5$`,
          m`**Answer:** A) $4t = 210$ $\;$ B) \$52.50`
        ]
      },
      {
        id: 's5-c', section: 's5', type: 'parts',
        prompt: m`A swim team ordered 36 jackets that each cost the same amount. The total cost was \$1,116. Let $c$ be the cost of each jacket.`,
        parts: [
          { label: 'A', prompt: 'Which equation represents the situation?', type: 'mc', options: [m`$c \div 36 = 1{,}116$`, m`$c + 36 = 1{,}116$`, m`$36c = 1{,}116$`, m`$1{,}116c = 36$`], correct: 2 },
          { label: 'B', prompt: m`How much did each jacket cost?`, type: 'number', answer: '31', prefix: '$' }
        ],
        hints: [
          m`36 jackets at $c$ dollars each cost $36c$ in all.`,
          m`Divide both sides by 36: $1{,}116 \div 36$.`
        ],
        steps: [
          m`Equation: $36c = 1{,}116$`,
          m`Divide both sides by 36: $c = 1{,}116 \div 36 = 31$`,
          m`Check: $36 \times 31 = 1{,}116$ ✓`,
          m`**Answer:** A) $36c = 1{,}116$ $\;$ B) \$31`
        ]
      },
      {
        id: 's5-d', section: 's5', type: 'number',
        prompt: m`Solve for $x$.

$$1.8x = 40.14$$`,
        answer: '22.3',
        hints: [
          m`$x$ is multiplied by 1.8. Divide both sides by 1.8.`,
          m`$40.14 \div 1.8$ is the same as $401.4 \div 18$.`
        ],
        steps: [
          m`Divide both sides by 1.8: $x = 40.14 \div 1.8$`,
          m`$x = 22.3$`,
          m`Check: $1.8 \times 22.3 = 40.14$ ✓`
        ]
      },

      /* ------------------------------------------------------------------ *
       * 6 · Perimeter and area equations (Lessons 4-4 and 4-5)
       * ------------------------------------------------------------------ */
      {
        id: 's6-a', section: 's6', type: 'parts',
        prompt: m`The perimeter of a regular hexagon is 72 inches. A regular hexagon has 6 equal sides. Let $s$ be the length of each side.`,
        parts: [
          { label: 'A', prompt: 'Which equation represents the situation?', type: 'mc', options: [m`$s + 6 = 72$`, m`$6s = 72$`, m`$72s = 6$`, m`$s \div 6 = 72$`], correct: 1 },
          { label: 'B', prompt: m`What is the length of each side?`, type: 'number', answer: '12', unit: 'inches' }
        ],
        hints: [
          m`The perimeter is the sum of all 6 equal sides: $6s$.`,
          m`Divide both sides by 6.`
        ],
        steps: [
          m`Equation: $6s = 72$`,
          m`Divide both sides by 6: $s = 72 \div 6 = 12$`,
          m`**Answer:** A) $6s = 72$ $\;$ B) 12 inches`
        ]
      },
      {
        id: 's6-b', section: 's6', type: 'number',
        prompt: m`The area of a triangle is 44 square centimeters and its base is 8 centimeters. Use the equation $\frac{1}{2}(8h) = 44$ to find the height, $h$.`,
        answer: '11', unit: 'cm',
        hints: [
          m`Simplify the left side first: $\frac{1}{2} \times 8h = 4h$.`,
          m`Now solve $4h = 44$.`
        ],
        steps: [
          m`$\frac{1}{2}(8h) = 4h$, so the equation is $4h = 44$.`,
          m`Divide both sides by 4: $h = 11$`,
          m`**Answer:** 11 centimeters`
        ]
      },
      {
        id: 's6-c', section: 's6', type: 'parts',
        prompt: m`The area of a rectangular poster is 54.6 square inches. Its length is 7 inches. The area formula for a rectangle is $A = \ell w$.`,
        parts: [
          { label: 'A', prompt: m`Which equation can you use to find the width, $w$?`, type: 'mc', options: [m`$54.6 = 7 + w$`, m`$54.6w = 7$`, m`$54.6 = 7w$`, m`$7 = 54.6 + w$`], correct: 2 },
          { label: 'B', prompt: m`What is the width?`, type: 'number', answer: '7.8', unit: 'inches' }
        ],
        hints: [
          m`Substitute into $A = \ell w$: $A = 54.6$ and $\ell = 7$.`,
          m`Divide both sides by 7: $54.6 \div 7$.`
        ],
        steps: [
          m`Substitute: $54.6 = 7w$`,
          m`Divide both sides by 7: $w = 54.6 \div 7 = 7.8$`,
          m`Check: $7 \times 7.8 = 54.6$ ✓`,
          m`**Answer:** A) $54.6 = 7w$ $\;$ B) 7.8 inches`
        ]
      },
      {
        id: 's6-d', section: 's6', type: 'number',
        prompt: m`An isosceles triangle has a perimeter of 32 centimeters. Its base is 8 centimeters, and its other two sides are equal. Use the equation $2s + 8 = 32$ to find the length, $s$, of each equal side.`,
        answer: '12', unit: 'cm',
        hints: [
          m`First undo the $+ 8$: subtract 8 from both sides.`,
          m`$2s = 24$. Now divide both sides by 2.`
        ],
        steps: [
          m`Subtract 8 from both sides: $2s = 24$`,
          m`Divide both sides by 2: $s = 12$`,
          m`Check: $12 + 12 + 8 = 32$ ✓`
        ]
      },

      /* ------------------------------------------------------------------ *
       * 7 · Addition equations (Lessons 4-3 and 4-5)
       * ------------------------------------------------------------------ */
      {
        id: 's7-a', section: 's7', type: 'number',
        prompt: m`Solve for $y$.

$$20 = y + 12$$`,
        answer: '8',
        hints: [
          m`12 is added to $y$. Subtract 12 from both sides.`,
          m`$20 - 12$`
        ],
        steps: [
          m`Subtract 12 from both sides: $20 - 12 = y$`,
          m`$y = 8$`,
          m`Check: $8 + 12 = 20$ ✓`
        ]
      },
      {
        id: 's7-b', section: 's7', type: 'number',
        prompt: m`Jeremy spent \$7 on a sandwich and a drink. The drink cost \$1.75. Solve $7 = s + 1.75$ to find $s$, the cost of the sandwich.`,
        answer: '5.25', prefix: '$',
        hints: [
          m`Subtract 1.75 from both sides.`,
          m`$7.00 - 1.75$`
        ],
        steps: [
          m`Subtract 1.75 from both sides: $7 - 1.75 = s$`,
          m`$s = 5.25$`,
          m`**Answer:** the sandwich cost \$5.25`
        ]
      },
      {
        id: 's7-c', section: 's7', type: 'number',
        prompt: m`Solve for $z$.

$$1\frac{3}{4} + z = 2\frac{2}{3}$$

Type a fraction like 5/6.`,
        answer: '11/12',
        hints: [
          m`Subtract $1\frac{3}{4}$ from both sides.`,
          m`Use a common denominator of 12: $2\frac{8}{12} - 1\frac{9}{12}$.`
        ],
        steps: [
          m`Subtract $1\frac{3}{4}$ from both sides: $z = 2\frac{2}{3} - 1\frac{3}{4}$`,
          m`Common denominator: $2\frac{8}{12} - 1\frac{9}{12}$`,
          m`Rename: $1\frac{20}{12} - 1\frac{9}{12} = \frac{11}{12}$`,
          m`**Answer:** $z = \frac{11}{12}$`
        ]
      },
      {
        id: 's7-d', section: 's7', type: 'number',
        prompt: m`Yelena needs to swim a total of 8 miles this week. So far she has swum $5\frac{3}{8}$ miles. Solve $5\frac{3}{8} + m = 8$ to find how many more miles she needs to swim.

Type a mixed number like 1 1/2, or a decimal.`,
        answer: '21/8', unit: 'miles',
        hints: [
          m`Subtract $5\frac{3}{8}$ from both sides.`,
          m`$8 - 5\frac{3}{8}$. Rename 8 as $7\frac{8}{8}$.`
        ],
        steps: [
          m`Subtract $5\frac{3}{8}$ from both sides: $m = 8 - 5\frac{3}{8}$`,
          m`Rename: $7\frac{8}{8} - 5\frac{3}{8} = 2\frac{5}{8}$`,
          m`**Answer:** $2\frac{5}{8}$ miles (2.625 miles)`
        ]
      },

      /* ------------------------------------------------------------------ *
       * 8 · Which value is a solution? (Lesson 4-1)
       * ------------------------------------------------------------------ */
      {
        id: 's8-a', section: 's8', type: 'mc',
        prompt: m`Which equation has $g = 6$ as the solution?`,
        options: [m`$g + 2 = 10$`, m`$g - 1 = 10$`, m`$58 + g = 60$`, m`$44 - g = 38$`],
        correct: 3,
        hints: [
          m`Substitute 6 for $g$ in each equation. Which one is true?`,
          m`$44 - 6 = \,?$`
        ],
        steps: [
          m`$6 + 2 = 8$, not 10 ✗`,
          m`$6 - 1 = 5$, not 10 ✗`,
          m`$58 + 6 = 64$, not 60 ✗`,
          m`$44 - 6 = 38$ ✓`,
          m`**Answer:** $44 - g = 38$`
        ]
      },
      {
        id: 's8-b', section: 's8', type: 'multi',
        prompt: m`Select **all** the equations that have 9 as a solution.`,
        options: [m`$j + 8 = 72$`, m`$m \times 3 = 27$`, m`$b + 4 = 13$`, m`$p - 5 = 4$`, m`$q \div 3 = 27$`],
        correct: [1, 2, 3],
        hints: [
          m`Substitute 9 for the variable in each equation.`,
          m`An equation is true when both sides are equal.`
        ],
        steps: [
          m`$9 + 8 = 17$, not 72 ✗`,
          m`$9 \times 3 = 27$ ✓`,
          m`$9 + 4 = 13$ ✓`,
          m`$9 - 5 = 4$ ✓`,
          m`$9 \div 3 = 3$, not 27 ✗`,
          m`**Answer:** $m \times 3 = 27$, $\;b + 4 = 13$, and $p - 5 = 4$`
        ]
      },
      {
        id: 's8-c', section: 's8', type: 'multi',
        prompt: m`Select **all** the equations that are true when $x = 6$.`,
        options: [m`$6x = 12$`, m`$17 - x = 11$`, m`$x \div 2 = 3$`, m`$19 \div 3 = x$`, m`$5 + x = 11$`],
        correct: [1, 2, 4],
        hints: [
          m`Substitute 6 for $x$ in each equation.`,
          m`Remember $6x$ means $6 \times x$.`
        ],
        steps: [
          m`$6 \times 6 = 36$, not 12 ✗`,
          m`$17 - 6 = 11$ ✓`,
          m`$6 \div 2 = 3$ ✓`,
          m`$19 \div 3 = 6\frac{1}{3}$, not 6 ✗`,
          m`$5 + 6 = 11$ ✓`,
          m`**Answer:** $17 - x = 11$, $\;x \div 2 = 3$, and $5 + x = 11$`
        ]
      },
      {
        id: 's8-d', section: 's8', type: 'mc',
        prompt: m`Which value of $d$ is a solution of $d + 9 = 35$?`,
        options: [m`$d = 16$`, m`$d = 22$`, m`$d = 26$`, m`$d = 36$`],
        correct: 2,
        hints: [
          m`Substitute each value. Which one makes $d + 9$ equal 35?`,
          m`Or solve: subtract 9 from both sides.`
        ],
        steps: [
          m`$16 + 9 = 25$ ✗ $\;$ $22 + 9 = 31$ ✗`,
          m`$26 + 9 = 35$ ✓`,
          m`**Answer:** $d = 26$`
        ]
      }
    ],

    /*
     * "Try one like it" — a matching problem for each problem above: same skill and format, new numbers.
     */
    twins: {
      's1-a': {
        type: 'matrix',
        prompt: m`To solve each equation, which operation do you use to undo what was done to the variable?`,
        columns: ['Addition', 'Subtraction', 'Multiplication', 'Division'],
        rows: [
          { label: m`$n + 9 = 20$`, correct: 1 },
          { label: m`$n - 4 = 7$`, correct: 0 },
          { label: m`$6n = 30$`, correct: 3 },
          { label: m`$n \div 5 = 2$`, correct: 2 }
        ],
        hints: [m`Look at what is being done to $n$. Use the operation that undoes it.`, m`Addition and subtraction undo each other. Multiplication and division undo each other.`],
        steps: [m`$n + 9$: undo adding by **subtracting** 9.`, m`$n - 4$: undo subtracting by **adding** 4.`, m`$6n$: undo multiplying by **dividing** by 6.`, m`$n \div 5$: undo dividing by **multiplying** by 5.`]
      },
      's1-b': {
        type: 'mc',
        prompt: m`How can you use an inverse operation to solve $n - 12 = 30$?`,
        options: [m`Add 12 to both sides, so $n = 42$.`, m`Subtract 12 from both sides, so $n = 18$.`, m`Add 12 to the left side only, so $n = 30$.`, m`Multiply both sides by 12, so $n = 360$.`],
        correct: 0,
        hints: [m`12 is **subtracted** from $n$. What undoes subtracting 12?`, m`Do the same thing to both sides.`],
        steps: [m`Addition undoes subtraction, so add 12.`, m`$n - 12 + 12 = 30 + 12$`, m`$n = 42$. Check: $42 - 12 = 30$ ✓`]
      },
      's1-c': {
        type: 'mc',
        prompt: m`Which property of equality would you use to solve $7m = 56$?`,
        options: ['Addition Property of Equality', 'Subtraction Property of Equality', 'Multiplication Property of Equality', 'Division Property of Equality'],
        correct: 3,
        hints: [m`$m$ is **multiplied** by 7. What undoes multiplication?`, m`Divide both sides by 7.`],
        steps: [m`Division undoes multiplication.`, m`$7m \div 7 = 56 \div 7$, so $m = 8$.`, m`Dividing both sides by the same number uses the **Division Property of Equality**.`]
      },
      's1-d': {
        type: 'mc',
        prompt: m`Ella says she solved $y + 2.4 = 9.1$ by subtracting 2.4 from the right side only. Which statement is true?`,
        options: [
          m`Ella is correct, so $y = 6.7$.`,
          m`Ella is incorrect. She must subtract 2.4 from **both** sides, so $y = 6.7$.`,
          m`Ella is incorrect. She must add 2.4 to both sides, so $y = 11.5$.`,
          m`Ella is incorrect. She must divide both sides by 2.4.`
        ],
        correct: 1,
        hints: [m`Subtracting 2.4 is the right inverse operation. Is doing it to one side enough?`, m`Keep the equation balanced.`],
        steps: [m`Subtraction undoes adding 2.4, so the operation is right.`, m`It must be done to both sides: $y + 2.4 - 2.4 = 9.1 - 2.4$`, m`$y = 6.7$. Changing only one side would leave $y + 2.4 = 6.7$, which is no longer balanced.`]
      },
      's2-a': {
        type: 'parts',
        prompt: m`A fraction, $k$, multiplied by 3 equals $\frac{3}{10}$.`,
        parts: [
          { label: 'A', prompt: 'Which equation represents the situation?', type: 'mc', options: [m`$3k = \frac{3}{10}$`, m`$k + 3 = \frac{3}{10}$`, m`$k \div 3 = \frac{3}{10}$`, m`$\frac{3}{10}k = 3$`], correct: 0 },
          { label: 'B', prompt: m`Solve for $k$. Type a fraction like 3/4.`, type: 'number', answer: '1/10' }
        ],
        hints: [m`“Multiplied by 3” means $3k$.`, m`Divide both sides by 3: $\frac{3}{10} \div 3$.`],
        steps: [m`Equation: $3k = \frac{3}{10}$`, m`Divide both sides by 3: $k = \frac{3}{10} \times \frac{1}{3} = \frac{3}{30}$`, m`$k = \frac{1}{10}$`]
      },
      's2-b': {
        type: 'number',
        prompt: m`Solve for $p$.

$$12 = \frac{3}{4}p$$`,
        answer: '16',
        hints: [m`Multiply both sides by the reciprocal of $\frac{3}{4}$, which is $\frac{4}{3}$.`, m`$12 \times \frac{4}{3}$`],
        steps: [m`$12 \times \frac{4}{3} = \frac{48}{3}$`, m`$p = 16$`, m`Check: $\frac{3}{4} \times 16 = 12$ ✓`]
      },
      's2-c': {
        type: 'number',
        prompt: m`Solve for $g$.

$$\frac{g}{3} = \frac{2}{9}$$

Type a fraction like 3/4.`,
        answer: '2/3',
        hints: [m`$\frac{g}{3}$ means $g$ divided by 3. Undo it by multiplying by 3.`, m`$\frac{2}{9} \times 3$`],
        steps: [m`Multiply both sides by 3: $g = \frac{2}{9} \times 3 = \frac{6}{9}$`, m`$g = \frac{2}{3}$`]
      },
      's2-d': {
        type: 'parts',
        prompt: m`A rectangle has a length of $\frac{2}{5}$ foot and an area of 3 square feet.`,
        parts: [
          { label: 'A', prompt: m`Which equation can you use to find the width, $w$?`, type: 'mc', options: [m`$\frac{2}{5} + w = 3$`, m`$\frac{2}{5}w = 3$`, m`$3w = \frac{2}{5}$`, m`$w \div \frac{2}{5} = 3$`], correct: 1 },
          { label: 'B', prompt: m`What is the width? Type a fraction or mixed number.`, type: 'number', answer: '15/2', unit: 'ft' }
        ],
        hints: [m`Area = length × width.`, m`Multiply both sides by $\frac{5}{2}$.`],
        steps: [m`Equation: $\frac{2}{5}w = 3$`, m`$w = 3 \times \frac{5}{2} = \frac{15}{2}$`, m`$w = 7\frac{1}{2}$ feet`]
      },
      's3-a': {
        type: 'number',
        prompt: m`Solve for $k$.

$$72 \div k = 8$$`,
        answer: '9',
        hints: [m`72 divided by what number gives 8?`, m`Write it as $8k = 72$.`],
        steps: [m`$8k = 72$`, m`$k = 72 \div 8 = 9$`, m`Check: $72 \div 9 = 8$ ✓`]
      },
      's3-b': {
        type: 'parts',
        prompt: m`Six friends split a restaurant bill equally. Each friend pays \$7. Let $b$ be the total bill.`,
        parts: [
          { label: 'A', prompt: 'Which equation represents the situation?', type: 'mc', options: [m`$b - 6 = 7$`, m`$6 \div b = 7$`, m`$b \div 6 = 7$`, m`$b + 6 = 7$`], correct: 2 },
          { label: 'B', prompt: m`What was the total bill?`, type: 'number', answer: '42', prefix: '$' }
        ],
        hints: [m`The bill is split equally into 6 shares of \$7.`, m`Multiply both sides by 6.`],
        steps: [m`Equation: $b \div 6 = 7$`, m`$b = 7 \times 6 = 42$`, m`The bill was \$42.`]
      },
      's3-c': {
        type: 'number',
        prompt: m`Solve for $m$.

$$m \div 214 = 6$$`,
        answer: '1284',
        hints: [m`Multiply both sides by 214.`, m`$6 \times 214$`],
        steps: [m`$m = 6 \times 214 = 1{,}284$`, m`Check: $1{,}284 \div 214 = 6$ ✓`]
      },
      's3-d': {
        type: 'mc',
        prompt: m`Which value of $n$ is the solution of $5 = 45 \div n$?`,
        options: [m`$n = 5$`, m`$n = 7$`, m`$n = 9$`, m`$n = 10$`],
        correct: 2,
        hints: [m`Substitute each value into $45 \div n$.`, m`Or think: $5 \times n = 45$.`],
        steps: [m`$45 \div 5 = 9$ ✗ $\;$ $45 \div 7 \approx 6.4$ ✗`, m`$45 \div 9 = 5$ ✓`, m`**Answer:** $n = 9$`]
      },
      's4-a': {
        type: 'parts',
        prompt: m`Mia gave away 15 stickers and has 28 left. Let $s$ be the number of stickers she started with.`,
        parts: [
          { label: 'A', prompt: 'Which equation represents the situation?', type: 'mc', options: [m`$s + 15 = 28$`, m`$15 - s = 28$`, m`$s - 15 = 28$`, m`$28 - s = 15$`], correct: 2 },
          { label: 'B', prompt: m`How many stickers did she start with?`, type: 'number', answer: '43', unit: 'stickers' }
        ],
        hints: [m`Start with $s$ and take away 15. The result is 28.`, m`Add 15 to both sides.`],
        steps: [m`Equation: $s - 15 = 28$`, m`$s = 28 + 15 = 43$`, m`She started with 43 stickers.`]
      },
      's4-b': {
        type: 'parts',
        prompt: m`The price of a jacket dropped \$12. It now costs \$47. Let $p$ be the original price.`,
        parts: [
          { label: 'A', prompt: 'Which equation represents the situation?', type: 'mc', options: [m`$p + 12 = 47$`, m`$p - 12 = 47$`, m`$12 - p = 47$`, m`$47 - p = 12p$`], correct: 1 },
          { label: 'B', prompt: m`What was the original price?`, type: 'number', answer: '59', prefix: '$' }
        ],
        hints: [m`The price **dropped**, so 12 is subtracted from the original price.`, m`Add 12 to both sides.`],
        steps: [m`Equation: $p - 12 = 47$`, m`$p = 47 + 12 = 59$`, m`The original price was \$59.`]
      },
      's4-c': {
        type: 'number',
        prompt: m`Solve for $q$.

$$45 = q - 27$$`,
        answer: '72',
        hints: [m`27 is subtracted from $q$. Add 27 to both sides.`, m`$45 + 27$`],
        steps: [m`$45 + 27 = q$`, m`$q = 72$`, m`Check: $72 - 27 = 45$ ✓`]
      },
      's4-d': {
        type: 'number',
        prompt: m`Solve for $w$.

$$w - 248 = 365$$`,
        answer: '613',
        hints: [m`Add 248 to both sides.`, m`$365 + 248$`],
        steps: [m`$w = 365 + 248 = 613$`, m`Check: $613 - 248 = 365$ ✓`]
      },
      's5-a': {
        type: 'parts',
        prompt: m`48 students are split into 6 teams with the same number of students. Let $t$ be the number of students on each team.`,
        parts: [
          { label: 'A', prompt: 'Which equation represents the situation?', type: 'mc', options: [m`$t + 6 = 48$`, m`$48t = 6$`, m`$6t = 48$`, m`$t - 6 = 48$`], correct: 2 },
          { label: 'B', prompt: m`How many students are on each team?`, type: 'number', answer: '8', unit: 'students' }
        ],
        hints: [m`6 teams of $t$ students make 48 in all.`, m`Divide both sides by 6.`],
        steps: [m`Equation: $6t = 48$`, m`$t = 48 \div 6 = 8$`, m`8 students on each team.`]
      },
      's5-b': {
        type: 'parts',
        prompt: m`Five movie tickets cost \$62.50 in all. Each ticket costs the same amount, $t$.`,
        parts: [
          { label: 'A', prompt: 'Which equation represents the situation?', type: 'mc', options: [m`$t + 5 = 62.50$`, m`$5t = 62.50$`, m`$t \div 5 = 62.50$`, m`$62.50t = 5$`], correct: 1 },
          { label: 'B', prompt: m`How much does each ticket cost?`, type: 'number', answer: '12.50', prefix: '$' }
        ],
        hints: [m`5 tickets at $t$ dollars each cost $5t$.`, m`Divide both sides by 5.`],
        steps: [m`Equation: $5t = 62.50$`, m`$t = 62.50 \div 5 = 12.50$`, m`Each ticket costs \$12.50.`]
      },
      's5-c': {
        type: 'parts',
        prompt: m`A club ordered 24 T-shirts that each cost the same amount. The total cost was \$372. Let $c$ be the cost of each T-shirt.`,
        parts: [
          { label: 'A', prompt: 'Which equation represents the situation?', type: 'mc', options: [m`$c \div 24 = 372$`, m`$c + 24 = 372$`, m`$24c = 372$`, m`$372c = 24$`], correct: 2 },
          { label: 'B', prompt: m`How much did each T-shirt cost?`, type: 'number', answer: '15.50', prefix: '$' }
        ],
        hints: [m`24 shirts at $c$ dollars each cost $24c$.`, m`Divide both sides by 24.`],
        steps: [m`Equation: $24c = 372$`, m`$c = 372 \div 24 = 15.5$`, m`Each T-shirt cost \$15.50.`]
      },
      's5-d': {
        type: 'number',
        prompt: m`Solve for $y$.

$$2.5y = 18.75$$`,
        answer: '7.5',
        hints: [m`Divide both sides by 2.5.`, m`$18.75 \div 2.5$ is the same as $187.5 \div 25$.`],
        steps: [m`$y = 18.75 \div 2.5 = 7.5$`, m`Check: $2.5 \times 7.5 = 18.75$ ✓`]
      },
      's6-a': {
        type: 'parts',
        prompt: m`A regular octagon has 8 equal sides and a perimeter of 104 centimeters. Let $s$ be the length of each side.`,
        parts: [
          { label: 'A', prompt: 'Which equation represents the situation?', type: 'mc', options: [m`$s + 8 = 104$`, m`$8s = 104$`, m`$104s = 8$`, m`$s \div 8 = 104$`], correct: 1 },
          { label: 'B', prompt: m`What is the length of each side?`, type: 'number', answer: '13', unit: 'cm' }
        ],
        hints: [m`The perimeter is 8 equal sides: $8s$.`, m`Divide both sides by 8.`],
        steps: [m`Equation: $8s = 104$`, m`$s = 104 \div 8 = 13$`, m`Each side is 13 cm.`]
      },
      's6-b': {
        type: 'number',
        prompt: m`The area of a triangle is 35 square inches and its base is 10 inches. Use the equation $\frac{1}{2}(10h) = 35$ to find the height, $h$.`,
        answer: '7', unit: 'in.',
        hints: [m`Simplify first: $\frac{1}{2} \times 10h = 5h$.`, m`Solve $5h = 35$.`],
        steps: [m`$\frac{1}{2}(10h) = 5h$, so $5h = 35$.`, m`Divide both sides by 5: $h = 7$`, m`The height is 7 inches.`]
      },
      's6-c': {
        type: 'parts',
        prompt: m`A rectangular rug has an area of 38.4 square feet. Its length is 8 feet. The area formula is $A = \ell w$.`,
        parts: [
          { label: 'A', prompt: m`Which equation can you use to find the width, $w$?`, type: 'mc', options: [m`$38.4 = 8 + w$`, m`$38.4w = 8$`, m`$38.4 = 8w$`, m`$8 = 38.4 + w$`], correct: 2 },
          { label: 'B', prompt: m`What is the width?`, type: 'number', answer: '4.8', unit: 'ft' }
        ],
        hints: [m`Substitute $A = 38.4$ and $\ell = 8$ into $A = \ell w$.`, m`Divide both sides by 8.`],
        steps: [m`Equation: $38.4 = 8w$`, m`$w = 38.4 \div 8 = 4.8$`, m`The width is 4.8 feet.`]
      },
      's6-d': {
        type: 'number',
        prompt: m`An isosceles triangle has a perimeter of 40 inches. Its base is 10 inches, and its other two sides are equal. Use $2s + 10 = 40$ to find the length, $s$, of each equal side.`,
        answer: '15', unit: 'in.',
        hints: [m`Subtract 10 from both sides first.`, m`$2s = 30$. Now divide both sides by 2.`],
        steps: [m`$2s = 40 - 10 = 30$`, m`$s = 30 \div 2 = 15$`, m`Check: $15 + 15 + 10 = 40$ ✓`]
      },
      's7-a': {
        type: 'number',
        prompt: m`Solve for $k$.

$$35 = k + 19$$`,
        answer: '16',
        hints: [m`Subtract 19 from both sides.`, m`$35 - 19$`],
        steps: [m`$35 - 19 = k$`, m`$k = 16$`, m`Check: $16 + 19 = 35$ ✓`]
      },
      's7-b': {
        type: 'number',
        prompt: m`Mia spent \$9 on lunch and a juice. The juice cost \$2.35. Solve $9 = \ell + 2.35$ to find $\ell$, the cost of lunch.`,
        answer: '6.65', prefix: '$',
        hints: [m`Subtract 2.35 from both sides.`, m`$9.00 - 2.35$`],
        steps: [m`$\ell = 9 - 2.35 = 6.65$`, m`Lunch cost \$6.65.`]
      },
      's7-c': {
        type: 'number',
        prompt: m`Solve for $z$.

$$2\frac{1}{3} + z = 3\frac{3}{4}$$

Type a fraction or mixed number like 1 1/2.`,
        answer: '17/12',
        hints: [m`Subtract $2\frac{1}{3}$ from both sides.`, m`Use a common denominator of 12: $3\frac{9}{12} - 2\frac{4}{12}$.`],
        steps: [m`$z = 3\frac{3}{4} - 2\frac{1}{3}$`, m`$= 3\frac{9}{12} - 2\frac{4}{12} = 1\frac{5}{12}$`, m`**Answer:** $z = 1\frac{5}{12}$`]
      },
      's7-d': {
        type: 'number',
        prompt: m`Jada wants to run 6 miles today. So far she has run $3\frac{5}{8}$ miles. Solve $3\frac{5}{8} + m = 6$ to find how many more miles she needs to run.

Type a mixed number like 1 1/2, or a decimal.`,
        answer: '19/8', unit: 'miles',
        hints: [m`Subtract $3\frac{5}{8}$ from both sides.`, m`Rename 6 as $5\frac{8}{8}$.`],
        steps: [m`$m = 6 - 3\frac{5}{8}$`, m`$= 5\frac{8}{8} - 3\frac{5}{8} = 2\frac{3}{8}$`, m`**Answer:** $2\frac{3}{8}$ miles`]
      },
      's8-a': {
        type: 'mc',
        prompt: m`Which equation has $h = 7$ as the solution?`,
        options: [m`$h + 3 = 11$`, m`$h - 2 = 4$`, m`$50 - h = 43$`, m`$6h = 48$`],
        correct: 2,
        hints: [m`Substitute 7 for $h$ in each equation.`, m`$50 - 7 = \,?$`],
        steps: [m`$7 + 3 = 10$ ✗ $\;$ $7 - 2 = 5$ ✗`, m`$50 - 7 = 43$ ✓`, m`$6 \times 7 = 42$ ✗`]
      },
      's8-b': {
        type: 'multi',
        prompt: m`Select **all** the equations that have 8 as a solution.`,
        options: [m`$j + 7 = 15$`, m`$m \times 4 = 36$`, m`$40 \div q = 5$`, m`$p - 3 = 5$`, m`$2 + b = 12$`],
        correct: [0, 2, 3],
        hints: [m`Substitute 8 for the variable in each equation.`, m`An equation is true when both sides are equal.`],
        steps: [m`$8 + 7 = 15$ ✓`, m`$8 \times 4 = 32$ ✗`, m`$40 \div 8 = 5$ ✓`, m`$8 - 3 = 5$ ✓`, m`$2 + 8 = 10$ ✗`]
      },
      's8-c': {
        type: 'multi',
        prompt: m`Select **all** the equations that are true when $x = 4$.`,
        options: [m`$3x = 12$`, m`$20 - x = 15$`, m`$x \div 2 = 2$`, m`$9 + x = 13$`, m`$4x = 8$`],
        correct: [0, 2, 3],
        hints: [m`Substitute 4 for $x$ in each equation.`, m`$3x$ means $3 \times x$.`],
        steps: [m`$3 \times 4 = 12$ ✓`, m`$20 - 4 = 16$ ✗`, m`$4 \div 2 = 2$ ✓`, m`$9 + 4 = 13$ ✓`, m`$4 \times 4 = 16$ ✗`]
      },
      's8-d': {
        type: 'mc',
        prompt: m`Which value of $w$ is a solution of $w + 14 = 51$?`,
        options: [m`$w = 27$`, m`$w = 37$`, m`$w = 47$`, m`$w = 65$`],
        correct: 1,
        hints: [m`Substitute each value, or subtract 14 from both sides.`, m`$51 - 14 = \,?$`],
        steps: [m`$27 + 14 = 41$ ✗`, m`$37 + 14 = 51$ ✓`, m`**Answer:** $w = 37$`]
      }
    }

  });
})();
