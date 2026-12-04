/*
 * Grade 7 · Topic 4 Mid-Topic Quiz Review — Analyze and Use Expressions (Lessons 4-1 to 4-5)
 *
 * The sections follow the question types on the Topic 4 Mid-Topic Assessment, in quiz order.
 * The problems come from Lessons 4-1 to 4-5 (not from the quiz itself).
 *
 * Text rules:  $...$ is math,  \$ is a dollar sign,  **bold**,  a blank line starts a new paragraph.
 */
(function () {
  var m = String.raw;

  WDMS.registerReview({
    id: 'g7-topic4-mid',
    grade: 7,
    assessment: 'quiz',
    learning: true,
    title: 'Topic 4 Mid-Topic Quiz Review',
    subtitle: 'Write, Simplify, Expand, and Factor Expressions',

    sections: [
      { id: 's1', title: 'Variable terms and constant terms', lesson: '4-1', blurb: 'Name the parts of an expression.' },
      { id: 's2', title: 'Write expressions for real situations', lesson: '4-1', blurb: 'Turn a story into an expression.' },
      { id: 's3', title: 'Combine like terms', lesson: '4-3', blurb: 'Simplify expressions with one or two variables.' },
      { id: 's4', title: 'Choose the equivalent expression', lesson: '4-2 and 4-3', blurb: 'Watch the negative signs.' },
      { id: 's5', title: 'Expand expressions', lesson: '4-4', blurb: 'Use the Distributive Property.' },
      { id: 's6', title: 'Factor with the GCF', lesson: '4-5', blurb: 'Pull out the greatest common factor.' },
      { id: 's7', title: 'Check your factoring', lesson: '4-5', blurb: 'Expand to see if you get the original.' }
    ],

    problems: [
      /* ------------------------------------------------------------------ *
       * 1 · Variable terms and constant terms (Lesson 4-1)
       * ------------------------------------------------------------------ */
      {
        id: 's1-a', section: 's1', type: 'matrix',
        prompt: m`A tank holds 35 gallons of water and leaks $\frac{1}{4}$ gallon each minute. The water left after $m$ minutes is

$$35 - \frac{1}{4}m$$

The temperature $h$ hours after 1 P.M. is $73 - 1.5h$.

Is each term a variable term or a constant term?`,
        columns: ['Variable term', 'Constant term'],
        rows: [
          { label: m`$35$ in $35 - \frac{1}{4}m$`, correct: 1 },
          { label: m`$-\frac{1}{4}m$ in $35 - \frac{1}{4}m$`, correct: 0 },
          { label: m`$-1.5h$ in $73 - 1.5h$`, correct: 0 },
          { label: m`$73$ in $73 - 1.5h$`, correct: 1 }
        ],
        hints: [
          m`A **variable term** has a variable in it, so its value changes when the variable changes.`,
          m`A **constant term** is just a number. It stays the same no matter what.`
        ],
        steps: [
          m`$35$ is the starting amount. It never changes, so it is a constant term.`,
          m`$-\frac{1}{4}m$ depends on the minutes $m$, so it is a variable term.`,
          m`$-1.5h$ depends on the hours $h$, so it is a variable term.`,
          m`$73$ is the starting temperature. It never changes, so it is a constant term.`
        ]
      },
      {
        id: 's1-b', section: 's1', type: 'parts',
        prompt: m`Fill in each blank with the correct term. Use **variable term**, **constant term**, or **coefficient**.

A pool has 500 gallons of water and drains 12 gallons each minute. The water left after $m$ minutes is $500 - 12m$.`,
        parts: [
          { label: 'A', prompt: m`$500$ never changes as $m$ changes. It is a ______.`, type: 'word', accept: ['constant term', 'constant'] },
          { label: 'B', prompt: m`$-12m$ changes whenever $m$ changes. It is a ______.`, type: 'word', accept: ['variable term', 'variable'] },
          { label: 'C', prompt: m`The number $-12$ is multiplied by $m$. It is the ______ of $m$.`, type: 'word', accept: ['coefficient'] }
        ],
        hints: [
          m`A term that is just a number stays the same. A term with a variable changes when the variable changes.`,
          m`The number in front of a variable, multiplying it, has its own name.`
        ],
        steps: [
          m`$500$ is just a number. It stays the same, so it is a **constant term**.`,
          m`$-12m$ has the variable $m$. Its value changes, so it is a **variable term**.`,
          m`$-12$ is the number multiplied by $m$, so it is the **coefficient**.`,
          m`**Answer:** A) constant term $\;$ B) variable term $\;$ C) coefficient`
        ]
      },
      {
        id: 's1-c', section: 's1', type: 'number',
        prompt: m`The temperature $h$ hours after 1 P.M. is given by $73 - 1.5h$. What is the coefficient of $h$?`,
        answer: '-1.5',
        hints: [
          m`The coefficient is the number multiplied by the variable.`,
          m`Rewrite the subtraction as addition: $73 + (-1.5h)$. Keep the sign.`
        ],
        steps: [
          m`$73 - 1.5h = 73 + (-1.5h)$`,
          m`The number multiplied by $h$ is $-1.5$.`,
          m`The negative sign belongs to the coefficient, because the temperature is going **down**.`,
          m`**Answer:** $-1.5$`
        ]
      },
      {
        id: 's1-d', section: 's1', type: 'number',
        prompt: m`The expression $-120 + 13m$ describes a submarine that started 120 feet below sea level and rises 13 feet per minute. What is its location after 6 minutes?`,
        answer: '-42', unit: 'feet',
        hints: [
          m`Substitute 6 for $m$.`,
          m`$-120 + 13(6)$. Multiply first.`
        ],
        steps: [
          m`Substitute: $-120 + 13(6)$`,
          m`Multiply: $13 \times 6 = 78$`,
          m`Add: $-120 + 78 = -42$`,
          m`**Answer:** $-42$ feet (42 feet below sea level)`
        ]
      },

      /* ------------------------------------------------------------------ *
       * 2 · Write expressions for real situations (Lesson 4-1)
       * ------------------------------------------------------------------ */
      {
        id: 's2-a', section: 's2', type: 'expr',
        prompt: m`A tank contains 35 gallons of water. It leaks at a rate of $\frac{1}{4}$ gallon per minute. Write an expression for the number of gallons left in the tank after $m$ minutes.`,
        answer: '35 - 0.25m',
        hints: [
          m`Start with what is in the tank: 35 gallons.`,
          m`Each minute it **loses** $\frac{1}{4}$ gallon, so subtract $\frac{1}{4}m$.`
        ],
        steps: [
          m`Starting amount: 35 gallons`,
          m`Water lost after $m$ minutes: $\frac{1}{4}m$`,
          m`**Answer:** $35 - \frac{1}{4}m$ (also $35 - 0.25m$)`
        ]
      },
      {
        id: 's2-b', section: 's2', type: 'expr',
        prompt: m`Leon has a container with 450 grams of tea leaves. Each morning he uses 3 grams to make a cup of tea. Write an expression for the grams of tea leaves left after $x$ days.`,
        answer: '450 - 3x',
        hints: [
          m`Start with 450 grams.`,
          m`He uses 3 grams each day, so after $x$ days he has used $3x$ grams.`
        ],
        steps: [
          m`Starting amount: 450 grams`,
          m`Used after $x$ days: $3x$ grams`,
          m`**Answer:** $450 - 3x$`
        ]
      },
      {
        id: 's2-c', section: 's2', type: 'expr',
        prompt: m`Joe buys $g$ gallons of gasoline for \$2.85 per gallon and $c$ cans of oil for \$3.15 per can. Write an expression for the total amount Joe spends.`,
        answer: '2.85g + 3.15c',
        hints: [
          m`Gasoline costs \$2.85 for **each** gallon: $2.85g$.`,
          m`Oil costs \$3.15 for **each** can: $3.15c$. Add the two costs.`
        ],
        steps: [
          m`Cost of gas: $2.85g$`,
          m`Cost of oil: $3.15c$`,
          m`**Answer:** $2.85g + 3.15c$`
        ]
      },
      {
        id: 's2-d', section: 's2', type: 'expr',
        prompt: m`An empty box weighs 0.2 kilogram. It holds $p$ plaques that weigh 1.3 kilograms each. Write an expression for the total weight of the box and plaques.`,
        answer: '1.3p + 0.2',
        hints: [
          m`Each plaque weighs 1.3 kg, so $p$ plaques weigh $1.3p$.`,
          m`The box weighs 0.2 kg no matter how many plaques there are. That is the constant term.`
        ],
        steps: [
          m`Weight of the plaques: $1.3p$`,
          m`Weight of the box: $0.2$ (a constant term)`,
          m`**Answer:** $1.3p + 0.2$`
        ]
      },
      {
        id: 's2-e', section: 's2', type: 'expr',
        prompt: m`Sophie pays $m$ dollars to rent a car for the weekend. On the drive home she buys \$25 worth of gasoline. Her friend Melody pays for one-half of the car rental only. Write an expression for how much Sophie spent.`,
        answer: '0.5m + 25',
        hints: [
          m`Melody pays half the rental, so Sophie pays the other half: $\frac{1}{2}m$.`,
          m`Sophie also pays all of the gasoline.`
        ],
        steps: [
          m`Sophie's share of the rental: $m - \frac{1}{2}m = \frac{1}{2}m$`,
          m`Gasoline: \$25, paid only by Sophie`,
          m`**Answer:** $\frac{1}{2}m + 25$ (also $0.5m + 25$)`
        ]
      },

      /* ------------------------------------------------------------------ *
       * 3 · Combine like terms (Lesson 4-3)
       * ------------------------------------------------------------------ */
      {
        id: 's3-a', section: 's3', type: 'expr',
        prompt: m`Simplify the expression by combining like terms.

$$-4b + (-9k) - 6 - 3b + 12$$`,
        answer: '-7b - 9k + 6', rules: { maxTerms: 3, noParens: true },
        hints: [
          m`Group the $b$ terms, the $k$ terms, and the numbers.`,
          m`$-4b - 3b = -7b$. The $-9k$ has no other $k$ term to combine with.`
        ],
        steps: [
          m`Group like terms: $(-4b - 3b) + (-9k) + (-6 + 12)$`,
          m`$b$ terms: $-4b - 3b = -7b$`,
          m`Numbers: $-6 + 12 = 6$`,
          m`**Answer:** $-7b - 9k + 6$`
        ]
      },
      {
        id: 's3-b', section: 's3', type: 'expr',
        prompt: m`Simplify the expression by combining like terms.

$$-3.7 + 5g + 4k + 11.1 - 10g$$`,
        answer: '-5g + 4k + 7.4', rules: { maxTerms: 3, noParens: true },
        hints: [
          m`Combine the $g$ terms: $5g - 10g$.`,
          m`Combine the numbers: $-3.7 + 11.1$.`
        ],
        steps: [
          m`Group like terms: $(5g - 10g) + 4k + (-3.7 + 11.1)$`,
          m`$g$ terms: $5g - 10g = -5g$`,
          m`Numbers: $-3.7 + 11.1 = 7.4$`,
          m`**Answer:** $-5g + 4k + 7.4$`
        ]
      },
      {
        id: 's3-c', section: 's3', type: 'expr',
        prompt: m`Simplify the expression by combining like terms.

$$8h + (-7.3d) - 14 + 5d - 3.2h$$`,
        answer: '4.8h - 2.3d - 14', rules: { maxTerms: 3, noParens: true },
        hints: [
          m`Combine the $h$ terms: $8h - 3.2h$.`,
          m`Combine the $d$ terms: $-7.3d + 5d$.`
        ],
        steps: [
          m`$h$ terms: $8h - 3.2h = 4.8h$`,
          m`$d$ terms: $-7.3d + 5d = -2.3d$`,
          m`The $-14$ has nothing to combine with.`,
          m`**Answer:** $4.8h - 2.3d - 14$`
        ]
      },
      {
        id: 's3-d', section: 's3', type: 'expr',
        prompt: m`Simplify the expression by combining like terms.

$$2n + 5.5 - 0.9n - 8 + 4.5p$$`,
        answer: '1.1n + 4.5p - 2.5', rules: { maxTerms: 3, noParens: true },
        hints: [
          m`Combine the $n$ terms: $2n - 0.9n$.`,
          m`Combine the numbers: $5.5 - 8$.`
        ],
        steps: [
          m`$n$ terms: $2n - 0.9n = 1.1n$`,
          m`Numbers: $5.5 - 8 = -2.5$`,
          m`The $4.5p$ has nothing to combine with.`,
          m`**Answer:** $1.1n + 4.5p - 2.5$`
        ]
      },
      {
        id: 's3-e', section: 's3', type: 'expr',
        prompt: m`Simplify the expression by combining like terms.

$$4 - 2y + (-8y) + 6.2$$`,
        answer: '-10y + 10.2', rules: { maxTerms: 2, noParens: true },
        hints: [
          m`Combine the $y$ terms: $-2y + (-8y)$.`,
          m`Combine the numbers: $4 + 6.2$.`
        ],
        steps: [
          m`$y$ terms: $-2y + (-8y) = -10y$`,
          m`Numbers: $4 + 6.2 = 10.2$`,
          m`**Answer:** $-10y + 10.2$`
        ]
      },

      /* ------------------------------------------------------------------ *
       * 4 · Choose the equivalent expression (Lessons 4-2 and 4-3)
       * ------------------------------------------------------------------ */
      {
        id: 's4-a', section: 's4', type: 'mc',
        prompt: m`Which expression is equivalent to $-5v + (-2) + 1 + (-2v)$?`,
        options: [m`$-9v$`, m`$-4v$`, m`$-7v - 1$`, m`$-7v + 3$`],
        correct: 2,
        hints: [
          m`Combine the $v$ terms: $-5v + (-2v)$.`,
          m`Combine the numbers: $-2 + 1$.`
        ],
        steps: [
          m`$v$ terms: $-5v + (-2v) = -7v$`,
          m`Numbers: $-2 + 1 = -1$`,
          m`**Answer:** $-7v - 1$`
        ]
      },
      {
        id: 's4-b', section: 's4', type: 'mc',
        prompt: m`Which expression is equivalent to $\frac{2}{3}x + (-3) + (-2) - \frac{1}{3}x$?`,
        options: [m`$x + 5$`, m`$-\frac{1}{3}x - 5$`, m`$\frac{1}{3}x - 1$`, m`$\frac{1}{3}x - 5$`],
        correct: 3,
        hints: [
          m`Combine the $x$ terms: $\frac{2}{3}x - \frac{1}{3}x$.`,
          m`Combine the numbers: $-3 + (-2)$.`
        ],
        steps: [
          m`$x$ terms: $\frac{2}{3}x - \frac{1}{3}x = \frac{1}{3}x$`,
          m`Numbers: $-3 + (-2) = -5$`,
          m`**Answer:** $\frac{1}{3}x - 5$`
        ]
      },
      {
        id: 's4-c', section: 's4', type: 'mc',
        prompt: m`Which expression is equivalent to $t + 4 + 3 - 2t$?`,
        options: [m`$t + 7$`, m`$-t + 7$`, m`$6t$`, m`$10t$`],
        correct: 1,
        hints: [
          m`Remember $t$ means $1t$. Combine $1t - 2t$.`,
          m`Combine the numbers: $4 + 3$.`
        ],
        steps: [
          m`$t$ terms: $1t - 2t = -1t = -t$`,
          m`Numbers: $4 + 3 = 7$`,
          m`**Answer:** $-t + 7$`
        ]
      },
      {
        id: 's4-d', section: 's4', type: 'mc',
        prompt: m`Which expression is equivalent to $2.1 + (-3.7h) + 1.9h - 1.4$?`,
        options: [m`$3.5 - 5.6h$`, m`$4.9h$`, m`$0.7 + 1.8h$`, m`$0.7 - 1.8h$`],
        correct: 3,
        hints: [
          m`Combine the $h$ terms: $-3.7h + 1.9h$.`,
          m`Combine the numbers: $2.1 - 1.4$.`
        ],
        steps: [
          m`$h$ terms: $-3.7h + 1.9h = -1.8h$`,
          m`Numbers: $2.1 - 1.4 = 0.7$`,
          m`**Answer:** $0.7 - 1.8h$`
        ]
      },
      {
        id: 's4-e', section: 's4', type: 'multi',
        prompt: m`Select **all** the expressions equivalent to

$$-6z + (-5.5) + 3.5z + 5y - 2.5$$`,
        options: [m`$-8 + 5y + 2.5z$`, m`$-2.5z + 5y - 8$`, m`$-8 + 5y + (-2.5z)$`, m`$2.5y + (-2.5z) - 5.5$`, m`$5y - 8 - 2.5z$`],
        correct: [1, 2, 4],
        hints: [
          m`Simplify first: combine $-6z + 3.5z$ and $-5.5 - 2.5$.`,
          m`The simplified form is $-2.5z + 5y - 8$. The terms can be in any order.`
        ],
        steps: [
          m`$z$ terms: $-6z + 3.5z = -2.5z$`,
          m`Numbers: $-5.5 - 2.5 = -8$`,
          m`Simplified: $-2.5z + 5y - 8$`,
          m`$-8 + 5y + 2.5z$ has the wrong sign on $z$ ✗. $\;2.5y + (-2.5z) - 5.5$ changes the $y$ term ✗.`,
          m`**Answer:** $-2.5z + 5y - 8$, $\;-8 + 5y + (-2.5z)$, and $5y - 8 - 2.5z$`
        ]
      },

      /* ------------------------------------------------------------------ *
       * 5 · Expand expressions (Lesson 4-4)
       * ------------------------------------------------------------------ */
      {
        id: 's5-a', section: 's5', type: 'expr',
        prompt: m`Expand the expression.

$$3.6(t + 5)$$`,
        answer: '3.6t + 18', rules: { noParens: true },
        hints: [
          m`Multiply 3.6 by **each** term inside the parentheses.`,
          m`$3.6(t) + 3.6(5)$`
        ],
        steps: [
          m`$3.6(t) + 3.6(5)$`,
          m`$3.6 \times 5 = 18$`,
          m`**Answer:** $3.6t + 18$`
        ]
      },
      {
        id: 's5-b', section: 's5', type: 'expr',
        prompt: m`Expand the expression.

$$x(4 - 3.4y)$$`,
        answer: '4x - 3.4xy', rules: { noParens: true },
        hints: [
          m`Multiply $x$ by each term: $x(4)$ and $x(-3.4y)$.`,
          m`$x \cdot 4 = 4x$ and $x \cdot (-3.4y) = -3.4xy$.`
        ],
        steps: [
          m`$x(4) + x(-3.4y)$`,
          m`$= 4x + (-3.4xy)$`,
          m`**Answer:** $4x - 3.4xy$`
        ]
      },
      {
        id: 's5-c', section: 's5', type: 'expr',
        prompt: m`Expand and simplify the expression.

$$-2.5(-3 + 4n + 8)$$`,
        answer: '-10n - 12.5', rules: { noParens: true },
        hints: [
          m`Multiply $-2.5$ by each of the three terms. Watch the signs.`,
          m`$-2.5(-3) = 7.5$, $\;-2.5(4n) = -10n$, $\;-2.5(8) = -20$.`
        ],
        steps: [
          m`$-2.5(-3) + (-2.5)(4n) + (-2.5)(8)$`,
          m`$= 7.5 - 10n - 20$`,
          m`Combine the numbers: $7.5 - 20 = -12.5$`,
          m`**Answer:** $-10n - 12.5$`
        ]
      },
      {
        id: 's5-d', section: 's5', type: 'expr',
        prompt: m`Use the Distributive Property to write an expression equivalent to

$$0.4(-5 - 7y - 13.8)$$`,
        answer: '-2.8y - 7.52', rules: { noParens: true },
        hints: [
          m`Multiply 0.4 by each term: $0.4(-5)$, $\;0.4(-7y)$, $\;0.4(-13.8)$.`,
          m`Then combine the two number terms.`
        ],
        steps: [
          m`$0.4(-5) = -2$`,
          m`$0.4(-7y) = -2.8y$`,
          m`$0.4(-13.8) = -5.52$`,
          m`Combine the numbers: $-2 + (-5.52) = -7.52$`,
          m`**Answer:** $-2.8y - 7.52$`
        ]
      },
      {
        id: 's5-e', section: 's5', type: 'expr',
        prompt: m`A store has a 13%-off sale on bread. You buy 6 loaves. If $b$ is the original price of one loaf, the expression $6(b - 0.13b)$ gives your total cost.

Expand the expression.`,
        answer: '6b - 0.78b', rules: { noParens: true },
        hints: [
          m`Multiply 6 by each term: $6(b)$ and $6(-0.13b)$.`,
          m`$6 \times 0.13 = 0.78$`
        ],
        steps: [
          m`$6(b) - 6(0.13b)$`,
          m`$= 6b - 0.78b$`,
          m`$6b$ is the full price of 6 loaves and $0.78b$ is the total discount.`,
          m`**Answer:** $6b - 0.78b$, which simplifies to $5.22b$`
        ]
      },

      /* ------------------------------------------------------------------ *
       * 6 · Factor with the GCF (Lesson 4-5)
       * ------------------------------------------------------------------ */
      {
        id: 's6-a', section: 's6', type: 'expr',
        prompt: m`Use the GCF to factor the expression.

$$14x + 49$$`,
        answer: '7(2x + 7)', rules: { gcf: 7 },
        hints: [
          m`Find the greatest number that divides both 14 and 49.`,
          m`The GCF is 7. Divide each term by 7: $14x \div 7 = 2x$ and $49 \div 7 = 7$.`
        ],
        steps: [
          m`Factors of 14: 1, 2, **7**, 14. Factors of 49: 1, **7**, 49. The GCF is 7.`,
          m`$14x = 7(2x)$ and $49 = 7(7)$`,
          m`**Answer:** $7(2x + 7)$`
        ]
      },
      {
        id: 's6-b', section: 's6', type: 'expr',
        prompt: m`Use the GCF to write the factored form of the expression.

$$18x + 24y$$`,
        answer: '6(3x + 4y)', rules: { gcf: 6 },
        hints: [
          m`Find the GCF of 18 and 24.`,
          m`The GCF is 6. Divide each term by 6.`
        ],
        steps: [
          m`Factors of 18: 1, 2, 3, **6**, 9, 18. Factors of 24: 1, 2, 3, 4, **6**, 8, 12, 24. The GCF is 6.`,
          m`$18x = 6(3x)$ and $24y = 6(4y)$`,
          m`**Answer:** $6(3x + 4y)$`
        ]
      },
      {
        id: 's6-c', section: 's6', type: 'expr',
        prompt: m`Use the GCF to factor the expression.

$$12x + 18y + 26$$`,
        answer: '2(6x + 9y + 13)', rules: { gcf: 2 },
        hints: [
          m`Find a number that divides all **three** numbers: 12, 18, and 26.`,
          m`6 divides 12 and 18, but not 26. Try a smaller common factor.`
        ],
        steps: [
          m`12, 18, and 26 are all even, but 26 is not divisible by 3. The GCF is 2.`,
          m`$12x = 2(6x)$, $\;18y = 2(9y)$, $\;26 = 2(13)$`,
          m`**Answer:** $2(6x + 9y + 13)$`
        ]
      },
      {
        id: 's6-d', section: 's6', type: 'expr',
        prompt: m`Use the GCF to factor the expression.

$$24v - 84$$`,
        answer: '12(2v - 7)', rules: { gcf: 12 },
        hints: [
          m`2, 3, 4, and 6 are all common factors of 24 and 84, but you need the **greatest** one.`,
          m`List the factors of 24: 1, 2, 3, 4, 6, 8, 12, 24. Which is the greatest one that also divides 84?`
        ],
        steps: [
          m`Factors of 24: 1, 2, 3, 4, 6, 8, **12**, 24. The greatest one that also divides 84 is 12 ($84 = 12 \times 7$).`,
          m`$24v = 12(2v)$ and $84 = 12(7)$`,
          m`$3(8v - 28)$ and $6(4v - 14)$ are equivalent, but they do not use the GCF.`,
          m`**Answer:** $12(2v - 7)$`
        ]
      },
      {
        id: 's6-e', section: 's6', type: 'expr',
        prompt: m`Use the GCF to factor the expression.

$$-12x + 24 - 18y$$`,
        answer: '6(-2x + 4 - 3y)', rules: { gcf: 6 },
        hints: [
          m`Find the GCF of 12, 24, and 18.`,
          m`The GCF is 6. Divide each term by 6 and keep each term's sign.`
        ],
        steps: [
          m`Factors of 12: 1, 2, 3, 4, **6**, 12. 6 also divides 24 and 18, so the GCF is 6.`,
          m`$-12x = 6(-2x)$, $\;24 = 6(4)$, $\;-18y = 6(-3y)$`,
          m`**Answer:** $6(-2x + 4 - 3y)$`,
          m`You can also factor out $-6$: $-6(2x - 4 + 3y)$. Both are correct.`
        ]
      },

      /* ------------------------------------------------------------------ *
       * 7 · Check your factoring (Lesson 4-5)
       * ------------------------------------------------------------------ */
      {
        id: 's7-a', section: 's7', type: 'multi',
        prompt: m`Select **all** the expressions that are equivalent to $12 + 30y$.

Tip: expand each one to check.`,
        options: [m`$3(4 + 10y)$`, m`$4(3 + 10y)$`, m`$6(2 + 5y)$`, m`$2(6 + 30y)$`, m`$6(3 + 10y)$`],
        correct: [0, 2],
        hints: [
          m`Use the Distributive Property to expand each choice.`,
          m`$3(4 + 10y) = 12 + 30y$. Check the rest the same way.`
        ],
        steps: [
          m`$3(4 + 10y) = 12 + 30y$ ✓`,
          m`$4(3 + 10y) = 12 + 40y$ ✗`,
          m`$6(2 + 5y) = 12 + 30y$ ✓`,
          m`$2(6 + 30y) = 12 + 60y$ ✗`,
          m`$6(3 + 10y) = 18 + 60y$ ✗`,
          m`**Answer:** $3(4 + 10y)$ and $6(2 + 5y)$`
        ]
      },
      {
        id: 's7-b', section: 's7', type: 'mc',
        prompt: m`How can you use the Distributive Property to check that $5(3x - 4)$ is the factored form of $15x - 20$?`,
        options: [
          m`Expand $5(3x - 4)$. If you get $15x - 20$, the factoring is correct.`,
          m`Factor $15x - 20$ again. If you get the same answer twice, it is correct.`,
          m`Add $5 + 3x - 4$. If you get $15x - 20$, the factoring is correct.`,
          m`Divide $15x - 20$ by 20. If the answer has no remainder, it is correct.`
        ],
        correct: 0,
        hints: [
          m`Factoring and expanding are opposites. One undoes the other.`,
          m`What do you get when you multiply 5 by each term inside the parentheses?`
        ],
        steps: [
          m`Expanding undoes factoring.`,
          m`$5(3x - 4) = 5(3x) - 5(4) = 15x - 20$`,
          m`The expanded expression matches the original, so the factoring is correct.`
        ]
      },
      {
        id: 's7-c', section: 's7', type: 'mc',
        prompt: m`Tamara factored $21x + 56xy$ as $7(3x + 8xy)$. Is she correct?`,
        options: [
          m`Yes. 7 is the GCF of 21 and 56.`,
          m`No. Both terms also share $x$, so the GCF is $7x$: $\;7x(3 + 8y)$.`,
          m`No. The GCF is 14: $\;14(1.5x + 4xy)$.`,
          m`No. She should have written $7(3x + 8y)$.`
        ],
        correct: 1,
        hints: [
          m`Look at the variables too. What do $21x$ and $56xy$ have in common besides 7?`,
          m`Both terms have an $x$.`
        ],
        steps: [
          m`The numbers share 7, and both terms have $x$. So the GCF is $7x$.`,
          m`$21x = 7x(3)$ and $56xy = 7x(8y)$`,
          m`Factored form: $7x(3 + 8y)$`,
          m`Check: $7x(3) + 7x(8y) = 21x + 56xy$ ✓. Tamara's answer is equivalent but not fully factored.`
        ]
      },
      {
        id: 's7-d', section: 's7', type: 'mc',
        prompt: m`Your friend factors $15x - 20xy$ as $5x(3 - 4xy)$. What is the correct factored form?`,
        options: [m`$5x(3 - 4y)$`, m`$5(3x - 4y)$`, m`$5x(3 - 4xy)$`, m`$15x(1 - 20y)$`],
        correct: 0,
        hints: [
          m`Expand your friend's answer: $5x(3) - 5x(4xy)$. Does it match $15x - 20xy$?`,
          m`$5x \cdot 4xy = 20x^2y$, which has one $x$ too many.`
        ],
        steps: [
          m`The GCF of $15x$ and $20xy$ is $5x$.`,
          m`$15x = 5x(3)$ and $20xy = 5x(4y)$`,
          m`Factored form: $5x(3 - 4y)$`,
          m`Your friend forgot to remove the $x$ from the second term. Expanding $5x(3 - 4xy)$ gives $15x - 20x^2y$.`
        ]
      }
    ],

    /*
     * "Try one like it" — a matching problem for each problem above: same skill and format, new numbers.
     * Shown after a student needs the steps or several tries.
     */
    twins: {
      's1-a': {
        type: 'matrix',
        prompt: m`A candle is 12 inches tall and burns 0.75 inch each hour. Its height after $h$ hours is $12 - 0.75h$.

A savings account starts with \$40 and grows \$15 each week. The amount after $w$ weeks is $40 + 15w$.

Is each term a variable term or a constant term?`,
        columns: ['Variable term', 'Constant term'],
        rows: [
          { label: m`$-0.75h$ in $12 - 0.75h$`, correct: 0 },
          { label: m`$12$ in $12 - 0.75h$`, correct: 1 },
          { label: m`$40$ in $40 + 15w$`, correct: 1 },
          { label: m`$15w$ in $40 + 15w$`, correct: 0 }
        ],
        hints: [m`A term with a variable changes when the variable changes.`, m`A term that is just a number stays the same.`],
        steps: [
          m`$-0.75h$ and $15w$ have variables, so they are **variable terms**.`,
          m`$12$ and $40$ are starting amounts that never change, so they are **constant terms**.`
        ]
      },
      's1-b': {
        type: 'parts',
        prompt: m`Fill in each blank with **variable term**, **constant term**, or **coefficient**.

A gym charges \$25 to join plus \$30 each month. The cost for $m$ months is $25 + 30m$.`,
        parts: [
          { label: 'A', prompt: m`$30m$ changes whenever $m$ changes. It is a ______.`, type: 'word', accept: ['variable term', 'variable'] },
          { label: 'B', prompt: m`The number 30 is multiplied by $m$. It is the ______ of $m$.`, type: 'word', accept: ['coefficient'] },
          { label: 'C', prompt: m`$25$ is paid once and never changes. It is a ______.`, type: 'word', accept: ['constant term', 'constant'] }
        ],
        hints: [m`Which term has the variable in it?`, m`The number multiplying the variable is the coefficient.`],
        steps: [
          m`$30m$ has the variable, so it is a **variable term**.`,
          m`30 multiplies $m$, so it is the **coefficient**.`,
          m`$25$ is just a number, so it is a **constant term**.`
        ]
      },
      's1-c': {
        type: 'number',
        prompt: m`A snowman is melting. Its height after $d$ days is $60 - 2.5d$ inches. What is the coefficient of $d$?`,
        answer: '-2.5',
        hints: [m`Rewrite as addition: $60 + (-2.5d)$.`, m`The coefficient keeps the negative sign.`],
        steps: [m`$60 - 2.5d = 60 + (-2.5d)$`, m`The number multiplied by $d$ is $-2.5$.`, m`**Answer:** $-2.5$`]
      },
      's1-d': {
        type: 'number',
        prompt: m`The expression $-85 + 6.5t$ describes a diver who started 85 feet below the surface and rises 6.5 feet per minute. What is the diver's location after 8 minutes?`,
        answer: '-33', unit: 'feet',
        hints: [m`Substitute 8 for $t$.`, m`Multiply first: $6.5 \times 8$.`],
        steps: [m`$-85 + 6.5(8)$`, m`$6.5 \times 8 = 52$`, m`$-85 + 52 = -33$`, m`**Answer:** $-33$ feet (33 feet below the surface)`]
      },
      's2-a': {
        type: 'expr',
        prompt: m`A bucket holds 18 liters of water and leaks $\frac{3}{4}$ liter each hour. Write an expression for the liters left after $h$ hours.`,
        answer: '18 - 0.75h',
        hints: [m`Start with 18 liters.`, m`It loses $\frac{3}{4}$ liter each hour, so subtract $\frac{3}{4}h$.`],
        steps: [m`Starting amount: 18`, m`Lost after $h$ hours: $\frac{3}{4}h$`, m`**Answer:** $18 - \frac{3}{4}h$ (also $18 - 0.75h$)`]
      },
      's2-b': {
        type: 'expr',
        prompt: m`Mia has 300 sheets of paper. She uses 12 sheets each day. Write an expression for the sheets left after $d$ days.`,
        answer: '300 - 12d',
        hints: [m`Start with 300.`, m`She uses 12 each day, so after $d$ days she has used $12d$.`],
        steps: [m`Starting amount: 300`, m`Used: $12d$`, m`**Answer:** $300 - 12d$`]
      },
      's2-c': {
        type: 'expr',
        prompt: m`Ana buys $p$ pounds of peaches for \$1.95 per pound and $b$ bags of nuts for \$4.20 per bag. Write an expression for the total cost.`,
        answer: '1.95p + 4.2b',
        hints: [m`Peaches: \$1.95 for each pound.`, m`Nuts: \$4.20 for each bag. Add the two costs.`],
        steps: [m`Peaches: $1.95p$`, m`Nuts: $4.20b$`, m`**Answer:** $1.95p + 4.20b$`]
      },
      's2-d': {
        type: 'expr',
        prompt: m`An empty crate weighs 2.4 kilograms. It holds $j$ jars that weigh 0.65 kilogram each. Write an expression for the total weight.`,
        answer: '0.65j + 2.4',
        hints: [m`The jars weigh $0.65j$ in all.`, m`The crate's weight never changes. Add it once.`],
        steps: [m`Jars: $0.65j$`, m`Crate: $2.4$ (a constant term)`, m`**Answer:** $0.65j + 2.4$`]
      },
      's2-e': {
        type: 'expr',
        prompt: m`Leo pays $c$ dollars for two concert tickets. His friend pays him back for half of the tickets. Leo also buys a \$15 shirt for himself. Write an expression for how much Leo spent.`,
        answer: '0.5c + 15',
        hints: [m`Leo keeps paying for half of the tickets: $\frac{1}{2}c$.`, m`He pays for all of the shirt.`],
        steps: [m`Leo's share of the tickets: $\frac{1}{2}c$`, m`Shirt: \$15`, m`**Answer:** $\frac{1}{2}c + 15$ (also $0.5c + 15$)`]
      },
      's3-a': {
        type: 'expr',
        prompt: m`Simplify the expression by combining like terms.

$$-5m + (-2n) + 9 - 4m - 3$$`,
        answer: '-9m - 2n + 6', rules: { maxTerms: 3, noParens: true },
        hints: [m`Combine the $m$ terms: $-5m - 4m$.`, m`Combine the numbers: $9 - 3$.`],
        steps: [m`$m$ terms: $-5m - 4m = -9m$`, m`Numbers: $9 - 3 = 6$`, m`**Answer:** $-9m - 2n + 6$`]
      },
      's3-b': {
        type: 'expr',
        prompt: m`Simplify the expression by combining like terms.

$$6.2 - 3p + 7q - 1.8 + 8p$$`,
        answer: '5p + 7q + 4.4', rules: { maxTerms: 3, noParens: true },
        hints: [m`Combine the $p$ terms: $-3p + 8p$.`, m`Combine the numbers: $6.2 - 1.8$.`],
        steps: [m`$p$ terms: $-3p + 8p = 5p$`, m`Numbers: $6.2 - 1.8 = 4.4$`, m`**Answer:** $5p + 7q + 4.4$`]
      },
      's3-c': {
        type: 'expr',
        prompt: m`Simplify the expression by combining like terms.

$$6.5a - 4.1b + 9 - 2.5a + 1.6b$$`,
        answer: '4a - 2.5b + 9', rules: { maxTerms: 3, noParens: true },
        hints: [m`Combine the $a$ terms: $6.5a - 2.5a$.`, m`Combine the $b$ terms: $-4.1b + 1.6b$.`],
        steps: [m`$a$ terms: $6.5a - 2.5a = 4a$`, m`$b$ terms: $-4.1b + 1.6b = -2.5b$`, m`**Answer:** $4a - 2.5b + 9$`]
      },
      's3-d': {
        type: 'expr',
        prompt: m`Simplify the expression by combining like terms.

$$3k - 2.5 + 1.4k + 6 - 2.2j$$`,
        answer: '4.4k - 2.2j + 3.5', rules: { maxTerms: 3, noParens: true },
        hints: [m`Combine the $k$ terms: $3k + 1.4k$.`, m`Combine the numbers: $-2.5 + 6$.`],
        steps: [m`$k$ terms: $3k + 1.4k = 4.4k$`, m`Numbers: $-2.5 + 6 = 3.5$`, m`**Answer:** $4.4k - 2.2j + 3.5$`]
      },
      's3-e': {
        type: 'expr',
        prompt: m`Simplify the expression by combining like terms.

$$3.5 - 6x + (-5x) + 8$$`,
        answer: '-11x + 11.5', rules: { maxTerms: 2, noParens: true },
        hints: [m`Combine the $x$ terms: $-6x + (-5x)$.`, m`Combine the numbers: $3.5 + 8$.`],
        steps: [m`$x$ terms: $-6x + (-5x) = -11x$`, m`Numbers: $3.5 + 8 = 11.5$`, m`**Answer:** $-11x + 11.5$`]
      },
      's4-a': {
        type: 'mc',
        prompt: m`Which expression is equivalent to $-3w + 7 + (-6w) + (-4)$?`,
        options: [m`$-3w + 3$`, m`$-9w + 3$`, m`$-9w - 11$`, m`$-6w$`],
        correct: 1,
        hints: [m`Combine the $w$ terms: $-3w + (-6w)$.`, m`Combine the numbers: $7 + (-4)$.`],
        steps: [m`$w$ terms: $-3w - 6w = -9w$`, m`Numbers: $7 - 4 = 3$`, m`**Answer:** $-9w + 3$`]
      },
      's4-b': {
        type: 'mc',
        prompt: m`Which expression is equivalent to $\frac{3}{4}y + (-1) + (-5) - \frac{1}{4}y$?`,
        options: [m`$y - 6$`, m`$\frac{1}{2}y - 6$`, m`$\frac{1}{2}y + 4$`, m`$-\frac{1}{2}y - 6$`],
        correct: 1,
        hints: [m`Combine the $y$ terms: $\frac{3}{4}y - \frac{1}{4}y$.`, m`Combine the numbers: $-1 + (-5)$.`],
        steps: [m`$y$ terms: $\frac{3}{4}y - \frac{1}{4}y = \frac{2}{4}y = \frac{1}{2}y$`, m`Numbers: $-1 - 5 = -6$`, m`**Answer:** $\frac{1}{2}y - 6$`]
      },
      's4-c': {
        type: 'mc',
        prompt: m`Which expression is equivalent to $2m + 6 - 5m + 1$?`,
        options: [m`$-3m + 7$`, m`$3m + 7$`, m`$-3m + 5$`, m`$-7m + 7$`],
        correct: 0,
        hints: [m`Combine the $m$ terms: $2m - 5m$.`, m`Combine the numbers: $6 + 1$.`],
        steps: [m`$m$ terms: $2m - 5m = -3m$`, m`Numbers: $6 + 1 = 7$`, m`**Answer:** $-3m + 7$`]
      },
      's4-d': {
        type: 'mc',
        prompt: m`Which expression is equivalent to $4.6 + (-2.8k) + 0.5k - 3.1$?`,
        options: [m`$1.5 + 2.3k$`, m`$7.7 - 3.3k$`, m`$1.5 - 2.3k$`, m`$-1.5 - 2.3k$`],
        correct: 2,
        hints: [m`Combine the $k$ terms: $-2.8k + 0.5k$.`, m`Combine the numbers: $4.6 - 3.1$.`],
        steps: [m`$k$ terms: $-2.8k + 0.5k = -2.3k$`, m`Numbers: $4.6 - 3.1 = 1.5$`, m`**Answer:** $1.5 - 2.3k$`]
      },
      's4-e': {
        type: 'multi',
        prompt: m`Select **all** the expressions equivalent to

$$-4a + 7.5 + 2.5a - 3b - 1.5$$`,
        options: [m`$-1.5a - 3b + 6$`, m`$6 - 3b - 1.5a$`, m`$-6.5a - 3b + 6$`, m`$-1.5a + (-3b) + 6$`, m`$1.5a - 3b + 6$`],
        correct: [0, 1, 3],
        hints: [m`Simplify first: combine $-4a + 2.5a$ and $7.5 - 1.5$.`, m`The simplified form is $-1.5a - 3b + 6$. The terms can be in any order.`],
        steps: [m`$a$ terms: $-4a + 2.5a = -1.5a$`, m`Numbers: $7.5 - 1.5 = 6$`, m`Simplified: $-1.5a - 3b + 6$`, m`**Answer:** $-1.5a - 3b + 6$, $\;6 - 3b - 1.5a$, and $-1.5a + (-3b) + 6$`]
      },
      's5-a': {
        type: 'expr',
        prompt: m`Expand the expression.

$$2.4(m + 6)$$`,
        answer: '2.4m + 14.4', rules: { noParens: true },
        hints: [m`Multiply 2.4 by each term.`, m`$2.4 \times 6 = 14.4$`],
        steps: [m`$2.4(m) + 2.4(6)$`, m`**Answer:** $2.4m + 14.4$`]
      },
      's5-b': {
        type: 'expr',
        prompt: m`Expand the expression.

$$a(7 - 2.5b)$$`,
        answer: '7a - 2.5ab', rules: { noParens: true },
        hints: [m`Multiply $a$ by each term.`, m`$a \cdot 7 = 7a$ and $a \cdot (-2.5b) = -2.5ab$.`],
        steps: [m`$a(7) + a(-2.5b)$`, m`**Answer:** $7a - 2.5ab$`]
      },
      's5-c': {
        type: 'expr',
        prompt: m`Expand and simplify the expression.

$$-1.5(-4 + 2k + 10)$$`,
        answer: '-3k - 9', rules: { noParens: true },
        hints: [m`Multiply $-1.5$ by each of the three terms. Watch the signs.`, m`$-1.5(-4) = 6$, $\;-1.5(2k) = -3k$, $\;-1.5(10) = -15$.`],
        steps: [m`$6 - 3k - 15$`, m`Combine the numbers: $6 - 15 = -9$`, m`**Answer:** $-3k - 9$`]
      },
      's5-d': {
        type: 'expr',
        prompt: m`Use the Distributive Property to write an expression equivalent to

$$0.6(-8 - 3x - 2.5)$$`,
        answer: '-1.8x - 6.3', rules: { noParens: true },
        hints: [m`Multiply 0.6 by each term.`, m`Then combine the two number terms.`],
        steps: [m`$0.6(-8) = -4.8$, $\;0.6(-3x) = -1.8x$, $\;0.6(-2.5) = -1.5$`, m`Numbers: $-4.8 - 1.5 = -6.3$`, m`**Answer:** $-1.8x - 6.3$`]
      },
      's5-e': {
        type: 'expr',
        prompt: m`A store takes 15% off all jeans. You buy 4 pairs. If $j$ is the original price of one pair, the expression $4(j - 0.15j)$ gives your total cost.

Expand the expression.`,
        answer: '4j - 0.6j', rules: { noParens: true },
        hints: [m`Multiply 4 by each term.`, m`$4 \times 0.15 = 0.6$`],
        steps: [m`$4(j) - 4(0.15j)$`, m`$= 4j - 0.6j$`, m`**Answer:** $4j - 0.6j$, which simplifies to $3.4j$`]
      },
      's6-a': {
        type: 'expr',
        prompt: m`Use the GCF to factor the expression.

$$15x + 35$$`,
        answer: '5(3x + 7)', rules: { gcf: 5 },
        hints: [m`Find the greatest number that divides 15 and 35.`, m`The GCF is 5.`],
        steps: [m`Factors of 15: 1, 3, **5**, 15. 5 also divides 35, so the GCF is 5.`, m`$15x = 5(3x)$ and $35 = 5(7)$`, m`**Answer:** $5(3x + 7)$`]
      },
      's6-b': {
        type: 'expr',
        prompt: m`Use the GCF to write the factored form of the expression.

$$20x + 32y$$`,
        answer: '4(5x + 8y)', rules: { gcf: 4 },
        hints: [m`Find the GCF of 20 and 32.`, m`The GCF is 4.`],
        steps: [m`Factors of 20: 1, 2, **4**, 5, 10, 20. 4 is the greatest one that also divides 32.`, m`$20x = 4(5x)$ and $32y = 4(8y)$`, m`**Answer:** $4(5x + 8y)$`]
      },
      's6-c': {
        type: 'expr',
        prompt: m`Use the GCF to factor the expression.

$$21a + 35b + 14$$`,
        answer: '7(3a + 5b + 2)', rules: { gcf: 7 },
        hints: [m`Find a number that divides all **three** numbers: 21, 35, and 14.`, m`The GCF is 7.`],
        steps: [m`21, 35, and 14 are all multiples of 7, and nothing greater divides all three.`, m`$21a = 7(3a)$, $\;35b = 7(5b)$, $\;14 = 7(2)$`, m`**Answer:** $7(3a + 5b + 2)$`]
      },
      's6-d': {
        type: 'expr',
        prompt: m`Use the GCF to factor the expression.

$$30w - 75$$`,
        answer: '15(2w - 5)', rules: { gcf: 15 },
        hints: [m`3 and 5 are common factors, but you need the **greatest** one.`, m`Factors of 30: 1, 2, 3, 5, 6, 10, 15, 30. Which is the greatest that divides 75?`],
        steps: [m`15 is the greatest factor of 30 that also divides 75 ($75 = 15 \times 5$).`, m`$30w = 15(2w)$ and $75 = 15(5)$`, m`**Answer:** $15(2w - 5)$`]
      },
      's6-e': {
        type: 'expr',
        prompt: m`Use the GCF to factor the expression.

$$-10x + 25 - 15y$$`,
        answer: '5(-2x + 5 - 3y)', rules: { gcf: 5 },
        hints: [m`Find the GCF of 10, 25, and 15.`, m`The GCF is 5. Keep each term's sign inside the parentheses.`],
        steps: [m`The GCF of 10, 25, and 15 is 5.`, m`$-10x = 5(-2x)$, $\;25 = 5(5)$, $\;-15y = 5(-3y)$`, m`**Answer:** $5(-2x + 5 - 3y)$. You can also factor out $-5$: $-5(2x - 5 + 3y)$.`]
      },
      's7-a': {
        type: 'multi',
        prompt: m`Select **all** the expressions that are equivalent to $18 + 24k$.

Tip: expand each one to check.`,
        options: [m`$6(3 + 4k)$`, m`$3(6 + 8k)$`, m`$2(9 + 24k)$`, m`$6(3 + 18k)$`, m`$4(4 + 6k)$`],
        correct: [0, 1],
        hints: [m`Expand each choice with the Distributive Property.`, m`$6(3 + 4k) = 18 + 24k$. Check the rest the same way.`],
        steps: [m`$6(3 + 4k) = 18 + 24k$ ✓`, m`$3(6 + 8k) = 18 + 24k$ ✓`, m`$2(9 + 24k) = 18 + 48k$ ✗`, m`$6(3 + 18k) = 18 + 108k$ ✗`, m`$4(4 + 6k) = 16 + 24k$ ✗`]
      },
      's7-b': {
        type: 'mc',
        prompt: m`How can you use the Distributive Property to check that $8(2y + 3)$ is the factored form of $16y + 24$?`,
        options: [
          m`Expand $8(2y + 3)$. If you get $16y + 24$, the factoring is correct.`,
          m`Add $8 + 2y + 3$. If you get $16y + 24$, the factoring is correct.`,
          m`Factor $16y + 24$ a second time. If you get the same answer, it is correct.`,
          m`Divide 24 by 8. If there is no remainder, the factoring is correct.`
        ],
        correct: 0,
        hints: [m`Expanding undoes factoring.`, m`Multiply 8 by each term in the parentheses.`],
        steps: [m`$8(2y + 3) = 8(2y) + 8(3) = 16y + 24$`, m`It matches the original, so the factoring is correct.`]
      },
      's7-c': {
        type: 'mc',
        prompt: m`Marcus factored $18a + 30ab$ as $6(3a + 5ab)$. Is he correct?`,
        options: [
          m`Yes. 6 is the GCF of 18 and 30.`,
          m`No. Both terms also share $a$, so the GCF is $6a$: $\;6a(3 + 5b)$.`,
          m`No. The GCF is 3: $\;3(6a + 10ab)$.`,
          m`No. He should have written $6(3a + 5b)$.`
        ],
        correct: 1,
        hints: [m`Look at the variables too. What do $18a$ and $30ab$ have in common besides 6?`, m`Both terms have an $a$.`],
        steps: [m`The GCF of $18a$ and $30ab$ is $6a$.`, m`$18a = 6a(3)$ and $30ab = 6a(5b)$`, m`Factored form: $6a(3 + 5b)$. Marcus's answer is equivalent but not completely factored.`]
      },
      's7-d': {
        type: 'mc',
        prompt: m`A classmate factors $12y - 28xy$ as $4y(3 - 7xy)$. What is the correct factored form?`,
        options: [m`$4y(3 - 7x)$`, m`$4(3y - 7x)$`, m`$4y(3 - 7xy)$`, m`$12y(1 - 28x)$`],
        correct: 0,
        hints: [m`Expand the classmate's answer: does $4y \cdot 7xy$ give $28xy$?`, m`$4y \cdot 7xy = 28xy^2$, which has one $y$ too many.`],
        steps: [m`The GCF of $12y$ and $28xy$ is $4y$.`, m`$12y = 4y(3)$ and $28xy = 4y(7x)$`, m`**Answer:** $4y(3 - 7x)$`]
      }
    }

  });
})();
