/*
 * Grade 6 · Topic 4 Test Review — Represent and Solve Equations and Inequalities (Lessons 4-1 to 4-10)
 *
 * The sections follow the question types on the Topic 4 Assessment, in test order.
 * The problems come from Lessons 4-1 to 4-10 (not from the test itself).
 * Graphing questions are written with words or tables instead of pictures.
 *
 * Text rules:  $...$ is math,  \$ is a dollar sign,  **bold**,  a blank line starts a new paragraph.
 */
(function () {
  var m = String.raw;

  WDMS.registerReview({
    id: 'g6-topic4',
    grade: 6,
    assessment: 'test',
    learning: true,
    title: 'Topic 4 Test Review',
    subtitle: 'Equations, Inequalities, and Variables',

    sections: [
      { id: 's1', title: 'Sort equations by their solution', lesson: '4-3 to 4-5', blurb: 'Solve, then match each equation to its solution.' },
      { id: 's2', title: 'Check an inequality', lesson: '4-6', blurb: 'Does the inequality match the words?' },
      { id: 's3', title: 'Inequalities on a number line', lesson: '4-7', blurb: 'Open or closed circle? Which way?' },
      { id: 's4', title: 'Which equations are true?', lesson: '4-1', blurb: 'Substitute the value to check.' },
      { id: 's5', title: 'Keep equations balanced', lesson: '4-2', blurb: 'Do the same thing to both sides.' },
      { id: 's6', title: 'Write an inequality for a budget', lesson: '4-6 and 4-7', blurb: 'Turn a spending limit into an inequality.' },
      { id: 's7', title: 'Independent and dependent variables', lesson: '4-8', blurb: 'Which quantity depends on the other?' },
      { id: 's8', title: 'Complete a table', lesson: '4-9', blurb: 'Use the pattern to fill in missing values.' },
      { id: 's9', title: 'Equation for a table', lesson: '4-9', blurb: 'Find the rule that fits every pair.' },
      { id: 's10', title: 'Write an equation from data', lesson: '4-8 and 4-10', blurb: 'Name the variables and write the rule.' },
      { id: 's11', title: 'Equations with mixed numbers', lesson: '4-3 and 4-5', blurb: 'Add or subtract fractions to solve.' }
    ],

    problems: [
      /* ------------------------------------------------------------------ *
       * 1 · Sort equations by their solution (Lessons 4-3 to 4-5)
       * ------------------------------------------------------------------ */
      {
        id: 's1-a', section: 's1', type: 'matrix',
        prompt: m`Solve each equation. Then choose its solution.`,
        columns: [m`$x = 4$`, m`$x = 6$`, 'Neither'],
        rows: [
          { label: m`$9x = 54$`, correct: 1 },
          { label: m`$x + 2\frac{1}{2} = 6\frac{1}{2}$`, correct: 0 },
          { label: m`$\frac{x}{2} = 2.5$`, correct: 2 },
          { label: m`$1\frac{3}{4} + x = 7\frac{3}{4}$`, correct: 1 },
          { label: m`$x - 1.35 = 2.65$`, correct: 0 }
        ],
        hints: [
          m`Use the inverse operation to get $x$ alone in each equation.`,
          m`For $\frac{x}{2} = 2.5$, multiply both sides by 2.`
        ],
        steps: [
          m`$9x = 54$: divide by 9, $x = 6$`,
          m`$x + 2\frac{1}{2} = 6\frac{1}{2}$: subtract $2\frac{1}{2}$, $x = 4$`,
          m`$\frac{x}{2} = 2.5$: multiply by 2, $x = 5$ → **Neither**`,
          m`$1\frac{3}{4} + x = 7\frac{3}{4}$: subtract $1\frac{3}{4}$, $x = 6$`,
          m`$x - 1.35 = 2.65$: add 1.35, $x = 4$`
        ]
      },
      {
        id: 's1-b', section: 's1', type: 'matrix',
        prompt: m`Solve each equation. Then choose its solution.`,
        columns: [m`$x = 5$`, m`$x = 8$`, 'Neither'],
        rows: [
          { label: m`$6x = 48$`, correct: 1 },
          { label: m`$x - 3\frac{1}{3} = 1\frac{2}{3}$`, correct: 0 },
          { label: m`$\frac{x}{4} = 1.25$`, correct: 0 },
          { label: m`$2\frac{3}{8} + x = 10\frac{1}{4}$`, correct: 2 },
          { label: m`$x + 4.07 = 12.07$`, correct: 1 }
        ],
        hints: [
          m`Undo each operation with its inverse.`,
          m`For $2\frac{3}{8} + x = 10\frac{1}{4}$, rename $10\frac{1}{4}$ as $10\frac{2}{8}$ before you subtract.`
        ],
        steps: [
          m`$6x = 48$: $x = 8$. $\;\;x - 3\frac{1}{3} = 1\frac{2}{3}$: $x = 5$`,
          m`$\frac{x}{4} = 1.25$: $x = 1.25 \times 4 = 5$`,
          m`$2\frac{3}{8} + x = 10\frac{1}{4}$: $x = 10\frac{2}{8} - 2\frac{3}{8} = 7\frac{7}{8}$ → **Neither**`,
          m`$x + 4.07 = 12.07$: $x = 8$`
        ]
      },
      {
        id: 's1-c', section: 's1', type: 'matrix',
        prompt: m`Solve each equation. Then choose its solution.`,
        columns: [m`$x = 2$`, m`$x = 9$`, 'Neither'],
        rows: [
          { label: m`$12x = 108$`, correct: 1 },
          { label: m`$\frac{x}{3} = 0.6$`, correct: 2 },
          { label: m`$5\frac{1}{6} + x = 7\frac{1}{6}$`, correct: 0 },
          { label: m`$x - 0.75 = 8.25$`, correct: 1 },
          { label: m`$\frac{3}{4}x = 1.5$`, correct: 0 }
        ],
        hints: [
          m`Divide to undo multiplying. Multiply to undo dividing.`,
          m`For $\frac{3}{4}x = 1.5$, multiply both sides by $\frac{4}{3}$.`
        ],
        steps: [
          m`$12x = 108$: $x = 9$. $\;\;\frac{x}{3} = 0.6$: $x = 1.8$ → **Neither**`,
          m`$5\frac{1}{6} + x = 7\frac{1}{6}$: $x = 2$`,
          m`$x - 0.75 = 8.25$: $x = 9$`,
          m`$\frac{3}{4}x = 1.5$: $x = 1.5 \times \frac{4}{3} = 2$`
        ]
      },

      /* ------------------------------------------------------------------ *
       * 2 · Check an inequality (Lesson 4-6)
       * ------------------------------------------------------------------ */
      {
        id: 's2-a', section: 's2', type: 'mc',
        prompt: m`Mia's dance recital is **less than** 10 days away. Jon writes $d \le 10$ for the number of days, $d$. Is Jon correct?`,
        options: [
          m`No. "Less than 10" does not include 10, so it should be $d < 10$.`,
          m`Yes. The symbol $\le$ means "less than."`,
          m`No. It should be $d > 10$.`,
          m`Yes. $d \le 10$ and $d < 10$ mean the same thing.`
        ],
        correct: 0,
        hints: [
          m`$<$ means "less than." $\le$ means "less than **or equal to**."`,
          m`Can the recital be exactly 10 days away?`
        ],
        steps: [
          m`"Less than 10" means 10 itself is **not** allowed.`,
          m`$d \le 10$ allows $d = 10$, so it is wrong.`,
          m`**Answer:** No. It should be $d < 10$.`
        ]
      },
      {
        id: 's2-b', section: 's2', type: 'mc',
        prompt: m`To ride the go-karts, you must be **at least** 54 inches tall. Kara writes $h \ge 54$ for a rider's height, $h$. Is Kara correct?`,
        options: [
          m`No. It should be $h > 54$.`,
          m`Yes. "At least 54" means 54 or more, so $h \ge 54$.`,
          m`No. It should be $h \le 54$.`,
          m`No. It should be $h < 54$.`
        ],
        correct: 1,
        hints: [
          m`"At least" means that number **or more**.`,
          m`Can someone who is exactly 54 inches tall ride?`
        ],
        steps: [
          m`A rider who is exactly 54 inches can ride, and so can anyone taller.`,
          m`"54 or more" is written $h \ge 54$.`,
          m`**Answer:** Yes, Kara is correct.`
        ]
      },
      {
        id: 's2-c', section: 's2', type: 'mc',
        prompt: m`A bag can hold **no more than** 25 pounds. Sam writes $w < 25$ for the weight in the bag, $w$. Is Sam correct?`,
        options: [
          m`Yes. "No more than" means "less than."`,
          m`No. It should be $w > 25$.`,
          m`No. "No more than 25" includes 25, so it should be $w \le 25$.`,
          m`No. It should be $w \ge 25$.`
        ],
        correct: 2,
        hints: [
          m`Can the bag hold exactly 25 pounds?`,
          m`"No more than" means "at most": that number **or less**.`
        ],
        steps: [
          m`The bag can hold 25 pounds exactly, or less.`,
          m`"25 or less" is written $w \le 25$. Sam's $w < 25$ leaves out 25.`,
          m`**Answer:** No. It should be $w \le 25$.`
        ]
      },

      /* ------------------------------------------------------------------ *
       * 3 · Inequalities on a number line (Lesson 4-7)
       * ------------------------------------------------------------------ */
      {
        id: 's3-a', section: 's3', type: 'mc',
        prompt: m`Which graph shows the solutions of $n > 6$?`,
        options: [
          'Open circle at 6, shaded to the right',
          'Closed circle at 6, shaded to the right',
          'Open circle at 6, shaded to the left',
          'Closed circle at 6, shaded to the left'
        ],
        correct: 0,
        hints: [
          m`$>$ and $<$ use an **open** circle, because the number itself is not a solution.`,
          m`"Greater than" numbers are to the **right** on a number line.`
        ],
        steps: [
          m`6 is not a solution of $n > 6$, so the circle is **open**.`,
          m`Numbers greater than 6 are to the **right**.`,
          m`**Answer:** Open circle at 6, shaded to the right`
        ]
      },
      {
        id: 's3-b', section: 's3', type: 'mc',
        prompt: m`Which graph shows the solutions of $k \le 3$?`,
        options: [
          'Open circle at 3, shaded to the left',
          'Closed circle at 3, shaded to the right',
          'Closed circle at 3, shaded to the left',
          'Open circle at 3, shaded to the right'
        ],
        correct: 2,
        hints: [
          m`$\le$ and $\ge$ use a **closed** (filled-in) circle, because the number itself is a solution.`,
          m`"Less than" numbers are to the **left**.`
        ],
        steps: [
          m`3 is a solution of $k \le 3$, so the circle is **closed**.`,
          m`Numbers less than 3 are to the **left**.`,
          m`**Answer:** Closed circle at 3, shaded to the left`
        ]
      },
      {
        id: 's3-c', section: 's3', type: 'mc',
        prompt: m`A number line graph has an **open** circle at 8 and is shaded to the **left**. Which inequality does it show?`,
        options: [m`$x \le 8$`, m`$x > 8$`, m`$x \ge 8$`, m`$x < 8$`],
        correct: 3,
        hints: [
          m`An open circle means 8 is **not** included.`,
          m`Shading to the left means the numbers are **less than** 8.`
        ],
        steps: [
          m`Open circle: 8 is not a solution, so use $<$ or $>$.`,
          m`Shaded left: the solutions are less than 8.`,
          m`**Answer:** $x < 8$`
        ]
      },

      /* ------------------------------------------------------------------ *
       * 4 · Which equations are true? (Lesson 4-1)
       * ------------------------------------------------------------------ */
      {
        id: 's4-a', section: 's4', type: 'multi',
        prompt: m`Select **all** the equations that are true when $x = 6$.`,
        options: [m`$4.5 + x = 10.5$`, m`$54 \div x = 9$`, m`$\frac{2}{3}x = 4$`, m`$x - 1.2 = 4.2$`, m`$7x = 48$`],
        correct: [0, 1, 2],
        hints: [
          m`Substitute 6 for $x$ in each equation.`,
          m`The equation is true only if both sides come out the same.`
        ],
        steps: [
          m`$4.5 + 6 = 10.5$ ✓ $\;\;54 \div 6 = 9$ ✓ $\;\;\frac{2}{3} \times 6 = 4$ ✓`,
          m`$6 - 1.2 = 4.8$, not 4.2 ✗ $\;\;7 \times 6 = 42$, not 48 ✗`,
          m`**Answer:** $4.5 + x = 10.5$, $\;54 \div x = 9$, and $\frac{2}{3}x = 4$`
        ]
      },
      {
        id: 's4-b', section: 's4', type: 'multi',
        prompt: m`Select **all** the equations that are true when $x = 12$.`,
        options: [m`$18.25 - x = 6.25$`, m`$x \div 4 = 3$`, m`$\frac{5}{6}x = 10$`, m`$x + 7.8 = 20.2$`, m`$9x = 98$`],
        correct: [0, 1, 2],
        hints: [
          m`Substitute 12 for $x$.`,
          m`$\frac{5}{6} \times 12$: divide 12 by 6, then multiply by 5.`
        ],
        steps: [
          m`$18.25 - 12 = 6.25$ ✓ $\;\;12 \div 4 = 3$ ✓ $\;\;\frac{5}{6} \times 12 = 10$ ✓`,
          m`$12 + 7.8 = 19.8$, not 20.2 ✗ $\;\;9 \times 12 = 108$, not 98 ✗`,
          m`**Answer:** $18.25 - x = 6.25$, $\;x \div 4 = 3$, and $\frac{5}{6}x = 10$`
        ]
      },
      {
        id: 's4-c', section: 's4', type: 'multi',
        prompt: m`Select **all** the equations that are true when $x = 4$.`,
        options: [m`$\frac{3}{8}x = 1\frac{1}{2}$`, m`$26.4 - x = 22.6$`, m`$36 \div x = 9$`, m`$x + 0.5 = 4.5$`, m`$15x = 60$`],
        correct: [0, 2, 3, 4],
        hints: [
          m`Substitute 4 for $x$.`,
          m`$\frac{3}{8} \times 4 = \frac{12}{8}$. Simplify it.`
        ],
        steps: [
          m`$\frac{3}{8} \times 4 = \frac{12}{8} = 1\frac{1}{2}$ ✓ $\;\;36 \div 4 = 9$ ✓`,
          m`$4 + 0.5 = 4.5$ ✓ $\;\;15 \times 4 = 60$ ✓`,
          m`$26.4 - 4 = 22.4$, not 22.6 ✗`,
          m`**Answer:** every equation except $26.4 - x = 22.6$`
        ]
      },

      /* ------------------------------------------------------------------ *
       * 5 · Keep equations balanced (Lesson 4-2)
       * ------------------------------------------------------------------ */
      {
        id: 's5-a', section: 's5', type: 'mc',
        prompt: m`Maya wrote $9 + 7 = 16$. Then she wrote $9 + 7 - k = 16 - k$. Are her equations balanced?`,
        options: [
          m`Yes. She subtracted the same amount, $k$, from both sides.`,
          m`No. You cannot subtract a variable from an equation.`,
          m`No. She should add $k$ to one side instead.`,
          m`Yes, but only when $k = 16$.`
        ],
        correct: 0,
        hints: [
          m`An equation stays balanced when you do the **same** thing to both sides.`,
          m`What was done to the left side? What was done to the right side?`
        ],
        steps: [
          m`Left side: subtract $k$. Right side: subtract $k$.`,
          m`The same amount was subtracted from both sides (Subtraction Property of Equality).`,
          m`**Answer:** Yes, the equations are balanced for any value of $k$.`
        ]
      },
      {
        id: 's5-b', section: 's5', type: 'mc',
        prompt: m`Leo wrote $5 \times 4 = 20$. Then he wrote $5 \times 4 + 3 = 20 + 6$. Are his equations balanced?`,
        options: [
          m`Yes. He added to both sides.`,
          m`No. He added 3 to one side and 6 to the other side.`,
          m`Yes. $3 + 6 = 9$, so it evens out.`,
          m`No. You can never add to an equation.`
        ],
        correct: 1,
        hints: [
          m`Compare what was added to each side.`,
          m`Check it: $5 \times 4 + 3 = 23$. What is $20 + 6$?`
        ],
        steps: [
          m`Left side: $20 + 3 = 23$. Right side: $20 + 6 = 26$.`,
          m`$23 \ne 26$, because different amounts were added.`,
          m`**Answer:** No. He added 3 to one side and 6 to the other.`
        ]
      },
      {
        id: 's5-c', section: 's5', type: 'mc',
        prompt: m`Ana wrote $30 \div 5 = 6$. Then she wrote $(30 \div 5) \times m = 6 + m$. Are her equations balanced?`,
        options: [
          m`Yes. She used $m$ on both sides.`,
          m`Yes. Multiplying and adding are the same.`,
          m`No. She should divide both sides by $m$.`,
          m`No. She multiplied one side by $m$ but added $m$ to the other side.`
        ],
        correct: 3,
        hints: [
          m`Using the same variable is not enough. The **operation** must also be the same.`,
          m`Try $m = 2$: is $6 \times 2$ equal to $6 + 2$?`
        ],
        steps: [
          m`Left side: multiplied by $m$. Right side: added $m$.`,
          m`With $m = 2$: $6 \times 2 = 12$ but $6 + 2 = 8$. Not equal.`,
          m`**Answer:** No. The two sides had different operations.`
        ]
      },

      /* ------------------------------------------------------------------ *
       * 6 · Write an inequality for a budget (Lessons 4-6 and 4-7)
       * ------------------------------------------------------------------ */
      {
        id: 's6-a', section: 's6', type: 'mc',
        prompt: m`Ms. Ortiz wants to spend **less than** \$500 on a party. The room costs \$200. Food costs \$12.50 for each guest. Which inequality represents the number of guests, $g$?`,
        options: [m`$200 + 12.50g > 500$`, m`$200 + 12.50g < 500$`, m`$12.50 + 200g < 500$`, m`$200 + 12.50g \le 500$`],
        correct: 1,
        hints: [
          m`The room is paid once. The food costs $12.50g$ for $g$ guests.`,
          m`"Less than" uses $<$, not $\le$.`
        ],
        steps: [
          m`Total cost: $200 + 12.50g$`,
          m`It must be **less than** 500: use $<$.`,
          m`**Answer:** $200 + 12.50g < 500$`
        ]
      },
      {
        id: 's6-b', section: 's6', type: 'mc',
        prompt: m`T-shirts cost \$8.75 each. The team must spend **less than** \$140. Which inequality represents the number of T-shirts, $s$, the team can buy?`,
        options: [m`$s + 8.75 < 140$`, m`$8.75s > 140$`, m`$8.75s < 140$`, m`$140s < 8.75$`],
        correct: 2,
        hints: [
          m`$s$ shirts at \$8.75 each cost $8.75s$.`,
          m`The cost must be less than 140.`
        ],
        steps: [
          m`Cost of $s$ shirts: $8.75s$`,
          m`Less than \$140: $8.75s < 140$`,
          m`**Answer:** $8.75s < 140$`
        ]
      },
      {
        id: 's6-c', section: 's6', type: 'parts',
        prompt: m`A club can spend **at most** \$90 on snacks. It already spent \$36 on fruit. Juice boxes cost \$1.50 each. Let $j$ be the number of juice boxes.`,
        parts: [
          { label: 'A', prompt: 'Which inequality represents the situation?', type: 'mc', options: [m`$36 + 1.50j < 90$`, m`$36 + 1.50j \ge 90$`, m`$1.50 + 36j \le 90$`, m`$36 + 1.50j \le 90$`], correct: 3 },
          { label: 'B', prompt: 'What is the greatest number of juice boxes the club can buy?', type: 'number', answer: '36', unit: 'juice boxes' }
        ],
        hints: [
          m`"At most" means that amount **or less**: use $\le$.`,
          m`For Part B, the club has $90 - 36 = 54$ dollars left for juice.`
        ],
        steps: [
          m`Total: $36 + 1.50j$. At most 90: $36 + 1.50j \le 90$`,
          m`Money left for juice: $90 - 36 = 54$`,
          m`$54 \div 1.50 = 36$`,
          m`**Answer:** A) $36 + 1.50j \le 90$ $\;$ B) 36 juice boxes`
        ]
      },

      /* ------------------------------------------------------------------ *
       * 7 · Independent and dependent variables (Lesson 4-8)
       * ------------------------------------------------------------------ */
      {
        id: 's7-a', section: 's7', type: 'mc',
        prompt: m`A plumber keeps track of the hours worked, $h$, and the amount charged, $c$. Which best describes the variables?`,
        options: [
          m`$h$ is the independent variable because it affects the amount charged, $c$.`,
          m`$c$ is the independent variable because it depends on the hours, $h$.`,
          m`$h$ is the dependent variable because it depends on the amount charged, $c$.`,
          m`Neither variable depends on the other.`
        ],
        correct: 0,
        hints: [
          m`The **dependent** variable depends on the other one.`,
          m`Does the charge depend on the hours, or do the hours depend on the charge?`
        ],
        steps: [
          m`More hours of work means a bigger charge.`,
          m`So $c$ **depends on** $h$: $c$ is dependent and $h$ is independent.`,
          m`**Answer:** $h$ is the independent variable because it affects $c$.`
        ]
      },
      {
        id: 's7-b', section: 's7', type: 'mc',
        prompt: m`A printer keeps track of the number of pages printed, $p$, and the amount of ink used, $i$. Which best describes the variables?`,
        options: [
          m`$p$ is the dependent variable because it depends on the ink, $i$.`,
          m`$i$ is the independent variable because it causes the pages, $p$.`,
          m`$i$ is the dependent variable because it depends on the number of pages, $p$.`,
          m`Both variables are independent.`
        ],
        correct: 2,
        hints: [
          m`Which amount changes **because of** the other?`,
          m`Printing more pages uses more ink.`
        ],
        steps: [
          m`The ink used depends on how many pages are printed.`,
          m`So $i$ is the **dependent** variable and $p$ is the independent variable.`,
          m`**Answer:** $i$ is the dependent variable because it depends on $p$.`
        ]
      },
      {
        id: 's7-c', section: 's7', type: 'mc',
        prompt: m`A cafe tracks the temperature outside, $t$, and the number of hot chocolates sold, $n$. Which is the **independent** variable?`,
        options: [
          m`$t$, because the temperature affects how many hot chocolates are sold`,
          m`$n$, because hot chocolate sales change the temperature`,
          m`$n$, because it depends on $t$`,
          m`Neither, because they are not related`
        ],
        correct: 0,
        hints: [
          m`Does selling hot chocolate change the weather?`,
          m`The independent variable is the one that affects the other.`
        ],
        steps: [
          m`Colder weather means more hot chocolate sold. The sales do not change the weather.`,
          m`So $n$ depends on $t$.`,
          m`**Answer:** $t$ is the independent variable.`
        ]
      },

      /* ------------------------------------------------------------------ *
       * 8 · Complete a table (Lesson 4-9)
       * ------------------------------------------------------------------ */
      {
        id: 's8-a', section: 's8', type: 'parts',
        prompt: m`A gym charges \$25 each month. The table shows the total cost, $c$, after $m$ months. Find the missing values A, B, and C.`,
        table: {
          headers: [m`Months, $m$`, '1', '2', 'B', '5'],
          rows: [[m`Cost, $c$ (\$)`, '25', 'A', '75', 'C']]
        },
        parts: [
          { label: 'A', prompt: m`What is the cost after 2 months?`, type: 'number', answer: '50', prefix: '$' },
          { label: 'B', prompt: m`How many months cost \$75?`, type: 'number', answer: '3', unit: 'months' },
          { label: 'C', prompt: m`What is the cost after 5 months?`, type: 'number', answer: '125', prefix: '$' }
        ],
        hints: [
          m`The rule is $c = 25m$.`,
          m`To find $m$ from $c$, divide by 25.`
        ],
        steps: [
          m`Rule: $c = 25m$`,
          m`A: $25 \times 2 = 50$. $\;$ B: $75 \div 25 = 3$. $\;$ C: $25 \times 5 = 125$`,
          m`**Answer:** A) \$50 $\;$ B) 3 months $\;$ C) \$125`
        ]
      },
      {
        id: 's8-b', section: 's8', type: 'parts',
        prompt: m`One third of the students in each club ride the bus. The table shows the number of bus riders, $b$, when a club has $s$ students. Find the missing values A, B, and C.`,
        table: {
          headers: [m`Students, $s$`, '12', 'A', '27', '33'],
          rows: [[m`Bus riders, $b$`, '4', '7', 'B', 'C']]
        },
        parts: [
          { label: 'A', prompt: m`How many students are in the club with 7 bus riders?`, type: 'number', answer: '21', unit: 'students' },
          { label: 'B', prompt: m`How many bus riders are in a club of 27?`, type: 'number', answer: '9', unit: 'riders' },
          { label: 'C', prompt: m`How many bus riders are in a club of 33?`, type: 'number', answer: '11', unit: 'riders' }
        ],
        hints: [
          m`The rule is $b = s \div 3$.`,
          m`To go from $b$ back to $s$, multiply by 3.`
        ],
        steps: [
          m`Rule: $b = s \div 3$`,
          m`A: $7 \times 3 = 21$. $\;$ B: $27 \div 3 = 9$. $\;$ C: $33 \div 3 = 11$`,
          m`**Answer:** A) 21 $\;$ B) 9 $\;$ C) 11`
        ]
      },
      {
        id: 's8-c', section: 's8', type: 'parts',
        prompt: m`Each box holds 8 crayons. The table shows the number of crayons, $y$, in $x$ boxes. Find the missing values A, B, and C.`,
        table: {
          headers: [m`Boxes, $x$`, '2', 'A', '6', '9'],
          rows: [[m`Crayons, $y$`, '16', '32', 'B', 'C']]
        },
        parts: [
          { label: 'A', prompt: m`How many boxes hold 32 crayons?`, type: 'number', answer: '4', unit: 'boxes' },
          { label: 'B', prompt: m`How many crayons are in 6 boxes?`, type: 'number', answer: '48', unit: 'crayons' },
          { label: 'C', prompt: m`How many crayons are in 9 boxes?`, type: 'number', answer: '72', unit: 'crayons' }
        ],
        hints: [
          m`The rule is $y = 8x$.`,
          m`Divide by 8 to find the number of boxes.`
        ],
        steps: [
          m`Rule: $y = 8x$`,
          m`A: $32 \div 8 = 4$. $\;$ B: $8 \times 6 = 48$. $\;$ C: $8 \times 9 = 72$`,
          m`**Answer:** A) 4 $\;$ B) 48 $\;$ C) 72`
        ]
      },

      /* ------------------------------------------------------------------ *
       * 9 · Equation for a table (Lesson 4-9)
       * ------------------------------------------------------------------ */
      {
        id: 's9-a', section: 's9', type: 'mc',
        prompt: m`Which equation describes the pattern in the table?`,
        table: { headers: [m`$x$`, '4', '5', '6', '7', '8'], rows: [[m`$y$`, '12', '15', '18', '21', '24']] },
        options: [m`$y = x + 8$`, m`$y = 3x$`, m`$x = 3y$`, m`$y = x + 3$`],
        correct: 1,
        hints: [
          m`Look at the first pair: how do you get from 4 to 12?`,
          m`Check that your rule works for **every** pair, not just the first one.`
        ],
        steps: [
          m`$4 \times 3 = 12$, $\;5 \times 3 = 15$, $\;6 \times 3 = 18$ ✓`,
          m`$y = x + 8$ works for the first pair only ($5 + 8 = 13$, not 15) ✗`,
          m`**Answer:** $y = 3x$`
        ]
      },
      {
        id: 's9-b', section: 's9', type: 'mc',
        prompt: m`Which equation describes the pattern in the table?`,
        table: { headers: [m`$x$`, '9', '10', '11', '12'], rows: [[m`$y$`, '2', '3', '4', '5']] },
        options: [m`$y = x + 7$`, m`$x = y - 7$`, m`$y = x - 7$`, m`$y = 7 - x$`],
        correct: 2,
        hints: [
          m`Each $y$ is **less** than its $x$. By how much?`,
          m`$9 - 7 = 2$. Does subtracting 7 work for the other pairs?`
        ],
        steps: [
          m`$9 - 7 = 2$, $\;10 - 7 = 3$, $\;11 - 7 = 4$, $\;12 - 7 = 5$ ✓`,
          m`$x = y - 7$ would give $x = 2 - 7 = -5$, not 9 ✗`,
          m`**Answer:** $y = x - 7$`
        ]
      },
      {
        id: 's9-c', section: 's9', type: 'mc',
        prompt: m`Which equation describes the pattern in the table?`,
        table: { headers: [m`$a$`, '6', '8', '10', '14'], rows: [[m`$b$`, '3', '4', '5', '7']] },
        options: [m`$b = 2a$`, m`$b = a - 3$`, m`$a = b \div 2$`, m`$b = a \div 2$`],
        correct: 3,
        hints: [
          m`Each $b$ is half of its $a$.`,
          m`$b = a - 3$ works for the first pair. Try it on $8$ and $4$.`
        ],
        steps: [
          m`$6 \div 2 = 3$, $\;8 \div 2 = 4$, $\;10 \div 2 = 5$, $\;14 \div 2 = 7$ ✓`,
          m`$b = a - 3$ fails: $8 - 3 = 5$, not 4 ✗`,
          m`**Answer:** $b = a \div 2$`
        ]
      },

      /* ------------------------------------------------------------------ *
       * 10 · Write an equation from data (Lessons 4-8 and 4-10)
       * ------------------------------------------------------------------ */
      {
        id: 's10-a', section: 's10', type: 'parts',
        prompt: m`Kai rides his bike at a steady speed. The table shows the time, $t$, in hours and the distance, $d$, in miles.`,
        table: { headers: [m`Time, $t$ (hours)`, '1', '2', '3', '4'], rows: [[m`Distance, $d$ (miles)`, '12', '24', '36', '48']] },
        parts: [
          { label: 'A', prompt: 'Which is the independent variable?', type: 'mc', options: [m`Time, $t$`, m`Distance, $d$`], correct: 0 },
          { label: 'B', prompt: m`Write an equation for the distance.`, type: 'expr', answer: '12t', prefix: 'd =' }
        ],
        hints: [
          m`The distance depends on how long he rides.`,
          m`He rides 12 miles each hour.`
        ],
        steps: [
          m`Distance depends on time, so $t$ is independent and $d$ is dependent.`,
          m`Each hour adds 12 miles: $12 \times 1 = 12$, $\;12 \times 2 = 24$`,
          m`**Answer:** A) time, $t$ $\;$ B) $d = 12t$`
        ]
      },
      {
        id: 's10-b', section: 's10', type: 'parts',
        prompt: m`A plant is 5 cm tall. It grows 2 cm each week. The table shows its height, $h$, after $w$ weeks.`,
        table: { headers: [m`Weeks, $w$`, '0', '1', '2', '3'], rows: [[m`Height, $h$ (cm)`, '5', '7', '9', '11']] },
        parts: [
          { label: 'A', prompt: 'Which is the dependent variable?', type: 'mc', options: [m`Weeks, $w$`, m`Height, $h$`], correct: 1 },
          { label: 'B', prompt: m`Write an equation for the height.`, type: 'expr', answer: '2w + 5', prefix: 'h =' }
        ],
        hints: [
          m`The height depends on how many weeks have passed.`,
          m`Start at 5 and add 2 for each week.`
        ],
        steps: [
          m`Height depends on weeks, so $h$ is the dependent variable.`,
          m`Start at 5, add 2 each week: $h = 2w + 5$`,
          m`Check: $w = 3$ gives $2(3) + 5 = 11$ ✓`,
          m`**Answer:** A) height, $h$ $\;$ B) $h = 2w + 5$`
        ]
      },
      {
        id: 's10-c', section: 's10', type: 'parts',
        prompt: m`A streaming service charges the same amount each month. The table shows the total cost, $c$, for $m$ months.`,
        table: { headers: [m`Months, $m$`, '1', '2', '3', '6'], rows: [[m`Cost, $c$ (\$)`, '9', '18', '27', '54']] },
        parts: [
          { label: 'A', prompt: 'Which is the independent variable?', type: 'mc', options: [m`Cost, $c$`, m`Months, $m$`], correct: 1 },
          { label: 'B', prompt: m`Write an equation for the total cost.`, type: 'expr', answer: '9m', prefix: 'c =' }
        ],
        hints: [
          m`The cost depends on how many months you pay for.`,
          m`Each month costs \$9.`
        ],
        steps: [
          m`The cost depends on the months, so $m$ is independent.`,
          m`Each month adds \$9: $c = 9m$`,
          m`**Answer:** A) months, $m$ $\;$ B) $c = 9m$`
        ]
      },

      /* ------------------------------------------------------------------ *
       * 11 · Equations with mixed numbers (Lessons 4-3 and 4-5)
       * ------------------------------------------------------------------ */
      {
        id: 's11-a', section: 's11', type: 'number',
        prompt: m`What is the value of $t$? $\quad t + \frac{1}{3} = 3\frac{5}{6}$`,
        answer: '7/2', prefix: 't =',
        hints: [
          m`Subtract $\frac{1}{3}$ from both sides.`,
          m`Write $\frac{1}{3}$ as $\frac{2}{6}$.`
        ],
        steps: [
          m`$t = 3\frac{5}{6} - \frac{1}{3} = 3\frac{5}{6} - \frac{2}{6}$`,
          m`$t = 3\frac{3}{6} = 3\frac{1}{2}$`,
          m`**Answer:** $t = 3\frac{1}{2}$`
        ]
      },
      {
        id: 's11-b', section: 's11', type: 'number',
        prompt: m`What is the value of $x$? $\quad x - \frac{2}{5} = 4\frac{1}{10}$`,
        answer: '9/2', prefix: 'x =',
        hints: [
          m`Add $\frac{2}{5}$ to both sides.`,
          m`Write $\frac{2}{5}$ as $\frac{4}{10}$.`
        ],
        steps: [
          m`$x = 4\frac{1}{10} + \frac{2}{5} = 4\frac{1}{10} + \frac{4}{10}$`,
          m`$x = 4\frac{5}{10} = 4\frac{1}{2}$`,
          m`**Answer:** $x = 4\frac{1}{2}$`
        ]
      },
      {
        id: 's11-c', section: 's11', type: 'number',
        prompt: m`What is the value of $y$? $\quad 1\frac{3}{4} + y = 5\frac{1}{6}$`,
        answer: '41/12', prefix: 'y =',
        hints: [
          m`Subtract $1\frac{3}{4}$ from both sides.`,
          m`Use twelfths: $5\frac{1}{6} = 5\frac{2}{12}$ and $1\frac{3}{4} = 1\frac{9}{12}$. You will need to regroup.`
        ],
        steps: [
          m`$y = 5\frac{2}{12} - 1\frac{9}{12}$`,
          m`Regroup: $5\frac{2}{12} = 4\frac{14}{12}$`,
          m`$y = 4\frac{14}{12} - 1\frac{9}{12} = 3\frac{5}{12}$`,
          m`**Answer:** $y = 3\frac{5}{12}$`
        ]
      }
    ],

    /* ---------------------------------------------------------------------- *
     * "Try one like it": a matching problem for each problem above.
     * ---------------------------------------------------------------------- */
    twins: {
      's1-a': {
        type: 'matrix',
        prompt: m`Solve each equation. Then choose its solution.`,
        columns: [m`$x = 3$`, m`$x = 8$`, 'Neither'],
        rows: [
          { label: m`$4x = 32$`, correct: 1 },
          { label: m`$x + 1\frac{1}{4} = 4\frac{1}{4}$`, correct: 0 },
          { label: m`$\frac{x}{2} = 1.75$`, correct: 2 },
          { label: m`$2\frac{5}{8} + x = 10\frac{5}{8}$`, correct: 1 },
          { label: m`$x - 0.6 = 2.4$`, correct: 0 }
        ],
        hints: [m`Use the inverse operation to get $x$ alone.`, m`$\frac{x}{2} = 1.75$: multiply by 2.`],
        steps: [m`$4x = 32$: $x = 8$. $\;\;x + 1\frac{1}{4} = 4\frac{1}{4}$: $x = 3$`, m`$\frac{x}{2} = 1.75$: $x = 3.5$ → **Neither**`, m`$2\frac{5}{8} + x = 10\frac{5}{8}$: $x = 8$. $\;\;x - 0.6 = 2.4$: $x = 3$`]
      },
      's1-b': {
        type: 'matrix',
        prompt: m`Solve each equation. Then choose its solution.`,
        columns: [m`$x = 2$`, m`$x = 10$`, 'Neither'],
        rows: [
          { label: m`$7x = 70$`, correct: 1 },
          { label: m`$x - 1\frac{1}{2} = \frac{1}{2}$`, correct: 0 },
          { label: m`$\frac{x}{5} = 0.4$`, correct: 0 },
          { label: m`$3\frac{1}{3} + x = 13$`, correct: 2 },
          { label: m`$x + 6.15 = 16.15$`, correct: 1 }
        ],
        hints: [m`Undo each operation with its inverse.`, m`$13 - 3\frac{1}{3}$: rename 13 as $12\frac{3}{3}$.`],
        steps: [m`$7x = 70$: $x = 10$. $\;\;x - 1\frac{1}{2} = \frac{1}{2}$: $x = 2$`, m`$\frac{x}{5} = 0.4$: $x = 2$`, m`$3\frac{1}{3} + x = 13$: $x = 9\frac{2}{3}$ → **Neither**. $\;\;x + 6.15 = 16.15$: $x = 10$`]
      },
      's1-c': {
        type: 'matrix',
        prompt: m`Solve each equation. Then choose its solution.`,
        columns: [m`$x = 4$`, m`$x = 12$`, 'Neither'],
        rows: [
          { label: m`$5x = 60$`, correct: 1 },
          { label: m`$\frac{x}{8} = 0.5$`, correct: 0 },
          { label: m`$2\frac{2}{3} + x = 6\frac{2}{3}$`, correct: 0 },
          { label: m`$x - 3.5 = 8$`, correct: 2 },
          { label: m`$\frac{3}{4}x = 9$`, correct: 1 }
        ],
        hints: [m`Divide to undo multiplying. Multiply to undo dividing.`, m`$\frac{3}{4}x = 9$: multiply by $\frac{4}{3}$.`],
        steps: [m`$5x = 60$: $x = 12$. $\;\;\frac{x}{8} = 0.5$: $x = 4$`, m`$2\frac{2}{3} + x = 6\frac{2}{3}$: $x = 4$. $\;\;x - 3.5 = 8$: $x = 11.5$ → **Neither**`, m`$\frac{3}{4}x = 9$: $x = 9 \times \frac{4}{3} = 12$`]
      },
      's2-a': {
        type: 'mc',
        prompt: m`A bus holds **fewer than** 48 students. Ty writes $s \le 48$ for the number of students, $s$. Is Ty correct?`,
        options: [m`Yes. $\le$ means "fewer than."`, m`No. "Fewer than 48" does not include 48, so it should be $s < 48$.`, m`No. It should be $s > 48$.`, m`No. It should be $s \ge 48$.`],
        correct: 1,
        hints: [m`Can the bus hold exactly 48?`, m`"Fewer than" uses $<$.`],
        steps: [m`"Fewer than 48" leaves out 48.`, m`**Answer:** No. It should be $s < 48$.`]
      },
      's2-b': {
        type: 'mc',
        prompt: m`To join a club, you must be **older than** 12. Dee writes $a > 12$ for a member's age, $a$. Is Dee correct?`,
        options: [m`No. It should be $a \ge 12$.`, m`No. It should be $a < 12$.`, m`Yes. "Older than 12" does not include 12, so $a > 12$.`, m`No. It should be $a \le 12$.`],
        correct: 2,
        hints: [m`Can a 12-year-old join?`, m`"Older than" means greater than.`],
        steps: [m`A 12-year-old is not older than 12, so 12 is not included.`, m`**Answer:** Yes, $a > 12$ is correct.`]
      },
      's2-c': {
        type: 'mc',
        prompt: m`A suitcase can weigh **at most** 50 pounds. Ray writes $w \ge 50$ for the suitcase's weight, $w$. Is Ray correct?`,
        options: [m`No. "At most 50" means 50 or less, so it should be $w \le 50$.`, m`Yes. "At most" means "at least."`, m`No. It should be $w > 50$.`, m`No. It should be $w < 50$.`],
        correct: 0,
        hints: [m`"At most" means that number or **less**.`, m`Can the suitcase weigh exactly 50 pounds?`],
        steps: [m`The suitcase can weigh 50 pounds or less.`, m`**Answer:** No. It should be $w \le 50$.`]
      },
      's3-a': {
        type: 'mc',
        prompt: m`Which graph shows the solutions of $y < 4$?`,
        options: ['Closed circle at 4, shaded to the left', 'Open circle at 4, shaded to the right', 'Open circle at 4, shaded to the left', 'Closed circle at 4, shaded to the right'],
        correct: 2,
        hints: [m`$<$ uses an open circle.`, m`"Less than" is to the left.`],
        steps: [m`4 is not a solution, so the circle is open.`, m`**Answer:** Open circle at 4, shaded to the left`]
      },
      's3-b': {
        type: 'mc',
        prompt: m`Which graph shows the solutions of $m \ge 7$?`,
        options: ['Open circle at 7, shaded to the right', 'Closed circle at 7, shaded to the right', 'Closed circle at 7, shaded to the left', 'Open circle at 7, shaded to the left'],
        correct: 1,
        hints: [m`$\ge$ uses a closed circle.`, m`"Greater than" is to the right.`],
        steps: [m`7 is a solution, so the circle is closed.`, m`**Answer:** Closed circle at 7, shaded to the right`]
      },
      's3-c': {
        type: 'mc',
        prompt: m`A number line graph has a **closed** circle at 2 and is shaded to the **right**. Which inequality does it show?`,
        options: [m`$x > 2$`, m`$x \le 2$`, m`$x \ge 2$`, m`$x < 2$`],
        correct: 2,
        hints: [m`A closed circle means 2 is included.`, m`Shaded right means greater than.`],
        steps: [m`Closed circle and shaded right: 2 or more.`, m`**Answer:** $x \ge 2$`]
      },
      's4-a': {
        type: 'multi',
        prompt: m`Select **all** the equations that are true when $x = 5$.`,
        options: [m`$12.5 - x = 7.5$`, m`$45 \div x = 9$`, m`$\frac{3}{5}x = 3$`, m`$x + 2.8 = 7.3$`, m`$6x = 35$`],
        correct: [0, 1, 2],
        hints: [m`Substitute 5 for $x$.`, m`Both sides must match.`],
        steps: [m`$12.5 - 5 = 7.5$ ✓ $\;45 \div 5 = 9$ ✓ $\;\frac{3}{5} \times 5 = 3$ ✓`, m`$5 + 2.8 = 7.8$ ✗ $\;6 \times 5 = 30$ ✗`]
      },
      's4-b': {
        type: 'multi',
        prompt: m`Select **all** the equations that are true when $x = 10$.`,
        options: [m`$x \div 2 = 5$`, m`$0.4x = 4$`, m`$\frac{2}{5}x = 4$`, m`$x - 3.7 = 6.7$`, m`$8x = 18$`],
        correct: [0, 1, 2],
        hints: [m`Substitute 10 for $x$.`, m`$\frac{2}{5}$ is the same as 0.4.`],
        steps: [m`$10 \div 2 = 5$ ✓ $\;0.4 \times 10 = 4$ ✓ $\;\frac{2}{5} \times 10 = 4$ ✓`, m`$10 - 3.7 = 6.3$ ✗ $\;8 \times 10 = 80$ ✗`]
      },
      's4-c': {
        type: 'multi',
        prompt: m`Select **all** the equations that are true when $x = 3$.`,
        options: [m`$\frac{2}{3}x = 2$`, m`$9.1 - x = 6.1$`, m`$27 \div x = 9$`, m`$x + 1.5 = 4.5$`, m`$11x = 30$`],
        correct: [0, 1, 2, 3],
        hints: [m`Substitute 3 for $x$.`, m`Check each one carefully. More than three can be true.`],
        steps: [m`$\frac{2}{3} \times 3 = 2$ ✓ $\;9.1 - 3 = 6.1$ ✓ $\;27 \div 3 = 9$ ✓ $\;3 + 1.5 = 4.5$ ✓`, m`$11 \times 3 = 33$, not 30 ✗`]
      },
      's5-a': {
        type: 'mc',
        prompt: m`Ben wrote $14 - 6 = 8$. Then he wrote $14 - 6 + p = 8 + p$. Are his equations balanced?`,
        options: [m`No. You cannot add a variable.`, m`Yes. He added the same amount, $p$, to both sides.`, m`No. He should subtract $p$ from one side.`, m`Yes, but only when $p = 8$.`],
        correct: 1,
        hints: [m`What was done to each side?`, m`The same thing done to both sides keeps it balanced.`],
        steps: [m`Both sides had $p$ added.`, m`**Answer:** Yes (Addition Property of Equality).`]
      },
      's5-b': {
        type: 'mc',
        prompt: m`Zoe wrote $3 \times 6 = 18$. Then she wrote $3 \times 6 - 2 = 18 - 4$. Are her equations balanced?`,
        options: [m`Yes. She subtracted from both sides.`, m`Yes. $2 + 4 = 6$.`, m`No. She subtracted 2 from one side and 4 from the other.`, m`No. You can never subtract from an equation.`],
        correct: 2,
        hints: [m`Compare the amounts subtracted.`, m`$18 - 2 = 16$. What is $18 - 4$?`],
        steps: [m`Left: $16$. Right: $14$. Not equal.`, m`**Answer:** No. Different amounts were subtracted.`]
      },
      's5-c': {
        type: 'mc',
        prompt: m`Ivy wrote $40 \div 8 = 5$. Then she wrote $(40 \div 8) \times 3 = 5 \times 3$. Are her equations balanced?`,
        options: [m`Yes. She multiplied both sides by 3.`, m`No. She should add 3 instead.`, m`No. You cannot multiply a division problem.`, m`No. $5 \times 3$ is not 5.`],
        correct: 0,
        hints: [m`What was done to each side?`, m`Check: $5 \times 3 = 15$ on both sides.`],
        steps: [m`Both sides were multiplied by 3: $15 = 15$.`, m`**Answer:** Yes (Multiplication Property of Equality).`]
      },
      's6-a': {
        type: 'mc',
        prompt: m`A class wants to spend **less than** \$250 on a trip. The van costs \$100. Lunch costs \$7.50 for each student. Which inequality represents the number of students, $s$?`,
        options: [m`$100 + 7.50s < 250$`, m`$7.50 + 100s < 250$`, m`$100 + 7.50s > 250$`, m`$100s + 7.50 \le 250$`],
        correct: 0,
        hints: [m`The van is paid once. Lunch costs $7.50s$.`, m`"Less than" uses $<$.`],
        steps: [m`Total: $100 + 7.50s$`, m`**Answer:** $100 + 7.50s < 250$`]
      },
      's6-b': {
        type: 'mc',
        prompt: m`Tickets cost \$12.25 each. A family must spend **less than** \$100. Which inequality represents the number of tickets, $t$?`,
        options: [m`$t + 12.25 < 100$`, m`$12.25t < 100$`, m`$12.25t > 100$`, m`$100t < 12.25$`],
        correct: 1,
        hints: [m`$t$ tickets cost $12.25t$.`, m`The cost must be less than 100.`],
        steps: [m`Cost: $12.25t$. Less than 100.`, m`**Answer:** $12.25t < 100$`]
      },
      's6-c': {
        type: 'parts',
        prompt: m`A teacher can spend **at most** \$60 on supplies. She already spent \$24 on paper. Markers cost \$2.25 each. Let $k$ be the number of markers.`,
        parts: [
          { label: 'A', prompt: 'Which inequality represents the situation?', type: 'mc', options: [m`$24 + 2.25k \le 60$`, m`$24 + 2.25k < 60$`, m`$2.25 + 24k \le 60$`, m`$24 + 2.25k \ge 60$`], correct: 0 },
          { label: 'B', prompt: 'What is the greatest number of markers she can buy?', type: 'number', answer: '16', unit: 'markers' }
        ],
        hints: [m`"At most" uses $\le$.`, m`She has $60 - 24 = 36$ dollars left.`],
        steps: [m`$24 + 2.25k \le 60$`, m`$36 \div 2.25 = 16$`, m`**Answer:** A) $24 + 2.25k \le 60$ $\;$ B) 16 markers`]
      },
      's7-a': {
        type: 'mc',
        prompt: m`A candle burns for $h$ hours. Its height is $t$ inches. Which best describes the variables?`,
        options: [m`$h$ depends on $t$, so $h$ is dependent.`, m`$t$ depends on $h$, so $t$ is dependent.`, m`Both are independent.`, m`$t$ is independent because it causes $h$.`],
        correct: 1,
        hints: [m`The longer it burns, the shorter it gets.`, m`Which one changes **because of** the other?`],
        steps: [m`The height changes because of the burning time.`, m`**Answer:** $t$ is dependent; $h$ is independent.`]
      },
      's7-b': {
        type: 'mc',
        prompt: m`In a walk-a-thon, a student tracks the number of laps walked, $l$, and the money raised, $m$. Which is the **independent** variable?`,
        options: [m`$m$, because it causes the laps`, m`$m$, because it depends on $l$`, m`$l$, because the laps affect the money raised`, m`Neither variable`],
        correct: 2,
        hints: [m`More laps raise more money.`, m`The independent variable affects the other.`],
        steps: [m`Money depends on laps.`, m`**Answer:** $l$ is the independent variable.`]
      },
      's7-c': {
        type: 'mc',
        prompt: m`A host tracks the number of people at a party, $p$, and the number of pizzas ordered, $z$. Which best describes the variables?`,
        options: [m`$p$ is dependent because it depends on $z$.`, m`$z$ is independent because it causes $p$.`, m`Neither depends on the other.`, m`$z$ is dependent because it depends on the number of people, $p$.`],
        correct: 3,
        hints: [m`More people means more pizza.`, m`Which depends on which?`],
        steps: [m`The pizzas ordered depend on how many people come.`, m`**Answer:** $z$ is dependent; $p$ is independent.`]
      },
      's8-a': {
        type: 'parts',
        prompt: m`A music plan costs \$12 each month. Find the missing values A, B, and C.`,
        table: { headers: [m`Months, $m$`, '1', '2', 'B', '6'], rows: [[m`Cost, $c$ (\$)`, '12', 'A', '48', 'C']] },
        parts: [
          { label: 'A', prompt: m`Cost after 2 months?`, type: 'number', answer: '24', prefix: '$' },
          { label: 'B', prompt: m`How many months cost \$48?`, type: 'number', answer: '4', unit: 'months' },
          { label: 'C', prompt: m`Cost after 6 months?`, type: 'number', answer: '72', prefix: '$' }
        ],
        hints: [m`The rule is $c = 12m$.`, m`Divide by 12 to find months.`],
        steps: [m`A: $12 \times 2 = 24$. B: $48 \div 12 = 4$. C: $12 \times 6 = 72$`, m`**Answer:** A) \$24 $\;$ B) 4 $\;$ C) \$72`]
      },
      's8-b': {
        type: 'parts',
        prompt: m`Half of the marbles in each bag are blue. Find the missing values A, B, and C.`,
        table: { headers: [m`Marbles, $t$`, '10', 'A', '22', '30'], rows: [[m`Blue, $b$`, '5', '8', 'B', 'C']] },
        parts: [
          { label: 'A', prompt: m`How many marbles are in the bag with 8 blue?`, type: 'number', answer: '16', unit: 'marbles' },
          { label: 'B', prompt: m`How many are blue in a bag of 22?`, type: 'number', answer: '11', unit: 'blue' },
          { label: 'C', prompt: m`How many are blue in a bag of 30?`, type: 'number', answer: '15', unit: 'blue' }
        ],
        hints: [m`The rule is $b = t \div 2$.`, m`Multiply by 2 to go back to $t$.`],
        steps: [m`A: $8 \times 2 = 16$. B: $22 \div 2 = 11$. C: $30 \div 2 = 15$`, m`**Answer:** A) 16 $\;$ B) 11 $\;$ C) 15`]
      },
      's8-c': {
        type: 'parts',
        prompt: m`Each pack has 6 juice boxes. Find the missing values A, B, and C.`,
        table: { headers: [m`Packs, $p$`, '3', 'A', '7', '10'], rows: [[m`Juice boxes, $j$`, '18', '30', 'B', 'C']] },
        parts: [
          { label: 'A', prompt: m`How many packs have 30 juice boxes?`, type: 'number', answer: '5', unit: 'packs' },
          { label: 'B', prompt: m`How many juice boxes are in 7 packs?`, type: 'number', answer: '42', unit: 'juice boxes' },
          { label: 'C', prompt: m`How many juice boxes are in 10 packs?`, type: 'number', answer: '60', unit: 'juice boxes' }
        ],
        hints: [m`The rule is $j = 6p$.`, m`Divide by 6 to find packs.`],
        steps: [m`A: $30 \div 6 = 5$. B: $6 \times 7 = 42$. C: $6 \times 10 = 60$`, m`**Answer:** A) 5 $\;$ B) 42 $\;$ C) 60`]
      },
      's9-a': {
        type: 'mc',
        prompt: m`Which equation describes the pattern in the table?`,
        table: { headers: [m`$x$`, '2', '3', '4', '5'], rows: [[m`$y$`, '10', '15', '20', '25']] },
        options: [m`$y = x + 8$`, m`$x = 5y$`, m`$y = 5x$`, m`$y = x + 5$`],
        correct: 2,
        hints: [m`How do you get from 2 to 10?`, m`Check every pair.`],
        steps: [m`$2 \times 5 = 10$, $\;3 \times 5 = 15$ ✓`, m`**Answer:** $y = 5x$`]
      },
      's9-b': {
        type: 'mc',
        prompt: m`Which equation describes the pattern in the table?`,
        table: { headers: [m`$x$`, '1', '2', '3', '4'], rows: [[m`$y$`, '9', '10', '11', '12']] },
        options: [m`$y = 9x$`, m`$y = x + 8$`, m`$y = x - 8$`, m`$x = y + 8$`],
        correct: 1,
        hints: [m`Each $y$ is more than its $x$. By how much?`, m`$y = 9x$ works for the first pair only.`],
        steps: [m`$1 + 8 = 9$, $\;2 + 8 = 10$ ✓`, m`**Answer:** $y = x + 8$`]
      },
      's9-c': {
        type: 'mc',
        prompt: m`Which equation describes the pattern in the table?`,
        table: { headers: [m`$m$`, '20', '24', '28', '36'], rows: [[m`$n$`, '5', '6', '7', '9']] },
        options: [m`$n = 4m$`, m`$n = m - 15$`, m`$m = n \div 4$`, m`$n = m \div 4$`],
        correct: 3,
        hints: [m`Each $n$ is a fourth of its $m$.`, m`$n = m - 15$ fails for 24 and 6.`],
        steps: [m`$20 \div 4 = 5$, $\;24 \div 4 = 6$ ✓`, m`**Answer:** $n = m \div 4$`]
      },
      's10-a': {
        type: 'parts',
        prompt: m`A car travels at a steady speed. The table shows the time, $h$, in hours and the distance, $d$, in miles.`,
        table: { headers: [m`Time, $h$ (hours)`, '1', '2', '3'], rows: [[m`Distance, $d$ (miles)`, '55', '110', '165']] },
        parts: [
          { label: 'A', prompt: 'Which is the independent variable?', type: 'mc', options: [m`Distance, $d$`, m`Time, $h$`], correct: 1 },
          { label: 'B', prompt: m`Write an equation for the distance.`, type: 'expr', answer: '55h', prefix: 'd =' }
        ],
        hints: [m`Distance depends on time.`, m`55 miles each hour.`],
        steps: [m`$h$ is independent.`, m`**Answer:** $d = 55h$`]
      },
      's10-b': {
        type: 'parts',
        prompt: m`A pool has 10 inches of water. It fills 3 inches each hour. The table shows the water depth, $w$, after $h$ hours.`,
        table: { headers: [m`Hours, $h$`, '0', '1', '2', '3'], rows: [[m`Depth, $w$ (in.)`, '10', '13', '16', '19']] },
        parts: [
          { label: 'A', prompt: 'Which is the dependent variable?', type: 'mc', options: [m`Depth, $w$`, m`Hours, $h$`], correct: 0 },
          { label: 'B', prompt: m`Write an equation for the depth.`, type: 'expr', answer: '3h + 10', prefix: 'w =' }
        ],
        hints: [m`The depth depends on the hours.`, m`Start at 10 and add 3 each hour.`],
        steps: [m`$w$ is dependent.`, m`**Answer:** $w = 3h + 10$`]
      },
      's10-c': {
        type: 'parts',
        prompt: m`Pencils cost the same amount each. The table shows the cost, $c$, of $n$ pencils.`,
        table: { headers: [m`Pencils, $n$`, '4', '8', '12'], rows: [[m`Cost, $c$ (\$)`, '1', '2', '3']] },
        parts: [
          { label: 'A', prompt: 'Which is the independent variable?', type: 'mc', options: [m`Pencils, $n$`, m`Cost, $c$`], correct: 0 },
          { label: 'B', prompt: m`Write an equation for the cost.`, type: 'expr', answer: '0.25n', prefix: 'c =' }
        ],
        hints: [m`The cost depends on the number of pencils.`, m`4 pencils cost \$1, so each costs \$0.25.`],
        steps: [m`$n$ is independent.`, m`**Answer:** $c = 0.25n$ (or $c = \frac{n}{4}$)`]
      },
      's11-a': {
        type: 'number',
        prompt: m`What is the value of $t$? $\quad t + \frac{1}{6} = 4\frac{2}{3}$`,
        answer: '9/2', prefix: 't =',
        hints: [m`Subtract $\frac{1}{6}$ from both sides.`, m`$4\frac{2}{3} = 4\frac{4}{6}$`],
        steps: [m`$t = 4\frac{4}{6} - \frac{1}{6} = 4\frac{3}{6}$`, m`**Answer:** $t = 4\frac{1}{2}$`]
      },
      's11-b': {
        type: 'number',
        prompt: m`What is the value of $x$? $\quad x - \frac{3}{8} = 2\frac{1}{4}$`,
        answer: '21/8', prefix: 'x =',
        hints: [m`Add $\frac{3}{8}$ to both sides.`, m`$2\frac{1}{4} = 2\frac{2}{8}$`],
        steps: [m`$x = 2\frac{2}{8} + \frac{3}{8}$`, m`**Answer:** $x = 2\frac{5}{8}$`]
      },
      's11-c': {
        type: 'number',
        prompt: m`What is the value of $y$? $\quad 2\frac{1}{2} + y = 6\frac{1}{3}$`,
        answer: '23/6', prefix: 'y =',
        hints: [m`Subtract $2\frac{1}{2}$ from both sides.`, m`Use sixths: $6\frac{2}{6} - 2\frac{3}{6}$. Regroup first.`],
        steps: [m`$6\frac{2}{6} = 5\frac{8}{6}$`, m`$y = 5\frac{8}{6} - 2\frac{3}{6} = 3\frac{5}{6}$`, m`**Answer:** $y = 3\frac{5}{6}$`]
      }
    }
  });
})();
