/*
 * Grade 7 · Topic 2 Test Review — Analyze and Use Proportional Relationships (Lessons 2-1 to 2-6)
 *
 * The sections follow the question types on the Topic 2 Assessment (Forms A and B), in order.
 * The problems come from Lessons 2-1 to 2-6 (not from the test itself).
 *
 * Text rules:  $...$ is math,  \$ is a dollar sign,  **bold**,  a blank line starts a new paragraph.
 */
(function () {
  var m = String.raw;
  var img = function (name, alt) { return { src: 'assets/img/g7-topic2/' + name + '.svg', alt: alt }; };

  WDMS.registerReview({
    id: 'g7-topic2',
    grade: 7,
    assessment: 'test',
    learning: true,
    title: 'Topic 2 Test Review',
    subtitle: 'Analyze and Use Proportional Relationships',

    sections: [
      { id: 't1', title: 'Constant of proportionality from an equation', lesson: '2-4', blurb: 'In y = kx, the number multiplying x is k.' },
      { id: 't2', title: 'Tables and equations', lesson: '2-3 and 2-4', blurb: 'Decide if a table is proportional and write its equation.' },
      { id: 't3', title: 'Read a proportional graph', lesson: '2-5', blurb: 'Find k from a graph and use it.' },
      { id: 't4', title: 'Speed with fractions', lesson: '2-2', blurb: 'Divide distance by time, even when both are fractions.' },
      { id: 't5', title: 'Compare amounts per serving', lesson: '2-1 and 2-6', blurb: 'Find each unit rate, then subtract.' },
      { id: 't6', title: 'Equivalent equations', lesson: '2-4 and 2-6', blurb: 'One relationship can be written in more than one way.' },
      { id: 't7', title: 'Ratios with fractions', lesson: '2-2 and 2-6', blurb: 'Find the amount for 1, then scale up.' },
      { id: 't8', title: 'Interpret graphs', lesson: '2-5', blurb: 'What do the origin and the point (1, r) tell you?' }
    ],

    problems: [
      /* ------------------------------------------------------------------ *
       * 1 · Constant of proportionality from an equation (Lesson 2-4)
       * ------------------------------------------------------------------ */
      {
        id: 't1-a', section: 't1', type: 'number',
        prompt: m`What is the constant of proportionality in $y = 3.2x$?`,
        answer: '3.2', prefix: 'k =',
        hints: [m`In $y = kx$, $k$ is the number multiplying $x$.`, m`Compare $y = 3.2x$ with $y = kx$.`],
        steps: [m`$y = kx$ and $y = 3.2x$ match when $k = 3.2$.`, m`**Answer:** $k = 3.2$`]
      },
      {
        id: 't1-b', section: 't1', type: 'number',
        prompt: m`What is the constant of proportionality in $y = \frac{3}{4}x$?`,
        answer: '3/4', prefix: 'k =',
        hints: [m`$k$ is the coefficient of $x$.`, m`The coefficient here is a fraction.`],
        steps: [m`$y = \frac{3}{4}x$ has the form $y = kx$.`, m`**Answer:** $k = \frac{3}{4}$`]
      },
      {
        id: 't1-c', section: 't1', type: 'mc',
        prompt: m`Which equation has a constant of proportionality of 6?`,
        options: [m`$y = 6x$`, m`$y = x + 6$`, m`$y = \frac{x}{6}$`, m`$y = 6$`],
        correct: 0,
        hints: [m`Look for the form $y = kx$ with $k = 6$.`, m`$\frac{x}{6}$ means $\frac{1}{6}x$.`],
        steps: [m`$y = 6x$ is $y = kx$ with $k = 6$.`, m`$y = x + 6$ is not proportional; $y = \frac{x}{6}$ has $k = \frac{1}{6}$.`, m`**Answer:** $y = 6x$`]
      },
      {
        id: 't1-d', section: 't1', type: 'number',
        prompt: m`What is the constant of proportionality in $y = \frac{x}{5}$? Write it as a decimal.`,
        answer: '0.2', prefix: 'k =',
        hints: [m`$\frac{x}{5} = \frac{1}{5}x$`, m`$\frac{1}{5}$ as a decimal`],
        steps: [m`$y = \frac{x}{5} = \frac{1}{5}x$, so $k = \frac{1}{5}$.`, m`$\frac{1}{5} = 0.2$`, m`**Answer:** $k = 0.2$`]
      },

      /* ------------------------------------------------------------------ *
       * 2 · Tables and equations (Lessons 2-3 and 2-4)
       * ------------------------------------------------------------------ */
      {
        id: 't2-a', section: 't2', type: 'parts',
        prompt: m`Jo mixes red paint, $r$, and blue paint, $b$, in cups.`,
        table: { headers: ['Red (r)', '2', '4', '6', '10'], rows: [['Blue (b)', '5', '10', '15', '25']] },
        parts: [
          { label: 'A', prompt: 'Is the relationship proportional?', type: 'mc', options: ['Yes', 'No'], correct: 0 },
          { label: 'B', prompt: 'Write an equation for the relationship.', type: 'expr', answer: '2.5r', prefix: 'b =' }
        ],
        hints: [m`Find $\frac{b}{r}$ for every column.`, m`$\frac{5}{2} = 2.5$`],
        steps: [m`$\frac{5}{2} = \frac{10}{4} = \frac{15}{6} = \frac{25}{10} = 2.5$`, m`All equal, so it is proportional with $k = 2.5$.`, m`**Equation:** $b = 2.5r$`]
      },
      {
        id: 't2-b', section: 't2', type: 'mc',
        prompt: m`Ken mixes red paint, $r$, and blue paint, $b$, in cups. Which statement is true?`,
        table: { headers: ['Red (r)', '3', '6', '9', '12'], rows: [['Blue (b)', '5', '8', '11', '14']] },
        options: [
          m`It is not proportional; $b = r + 2$.`,
          m`It is proportional; $b = \frac{5}{3}r$.`,
          m`It is proportional; $b = 2r$.`,
          m`It is not proportional; $b = 3r$.`
        ],
        correct: 0,
        hints: [m`$\frac{5}{3}$ and $\frac{8}{6}$: are they equal?`, m`How much bigger is $b$ than $r$ each time?`],
        steps: [m`$\frac{5}{3} \approx 1.67$ but $\frac{8}{6} \approx 1.33$, so not proportional.`, m`Each $b$ is 2 more than $r$: $b = r + 2$.`, m`**Answer:** not proportional; $b = r + 2$`]
      },
      {
        id: 't2-c', section: 't2', type: 'parts',
        prompt: m`A baker uses flour, $f$, and sugar, $s$, in cups.`,
        table: { headers: ['Flour (f)', '4', '6', '8', '10'], rows: [['Sugar (s)', '3', '4.5', '6', '7.5']] },
        parts: [
          { label: 'A', prompt: 'What is the constant of proportionality?', type: 'number', answer: '0.75', prefix: 'k =' },
          { label: 'B', prompt: 'Write an equation for the relationship.', type: 'expr', answer: '0.75f', prefix: 's =' }
        ],
        hints: [m`$k = \frac{s}{f}$`, m`$3 \div 4$`],
        steps: [m`$3 \div 4 = 0.75$; check $7.5 \div 10 = 0.75$ ✓`, m`**Equation:** $s = 0.75f$`]
      },
      {
        id: 't2-d', section: 't2', type: 'number',
        prompt: m`The table shows a proportional relationship. What is $y$ when $x = 12$?`,
        table: { headers: ['x', '2', '5', '9'], rows: [['y', '13', '32.5', '58.5']] },
        answer: '78', prefix: 'y =',
        hints: [m`Find $k = 13 \div 2$.`, m`Multiply 12 by $k$.`],
        steps: [m`$k = 13 \div 2 = 6.5$`, m`$y = 6.5 \times 12 = 78$`, m`**Answer:** $y = 78$`]
      },

      /* ------------------------------------------------------------------ *
       * 3 · Read a proportional graph (Lesson 2-5)
       * ------------------------------------------------------------------ */
      {
        id: 't3-a', section: 't3', type: 'number',
        prompt: m`The graph shows the pages a printer prints over time. What is the constant of proportionality?`,
        image: img('printer', 'Graph of a line through the origin and the points (4, 60), (8, 120) and (12, 180). Time in seconds on the x-axis, pages printed on the y-axis.'),
        answer: '15', unit: 'pages per second',
        hints: [m`Pick a point, such as $(4, 60)$.`, m`$k = \frac{y}{x}$`],
        steps: [m`$k = \frac{60}{4} = 15$`, m`Check: $\frac{120}{8} = 15$ ✓`, m`**Answer:** 15 pages per second`]
      },
      {
        id: 't3-b', section: 't3', type: 'mc',
        prompt: m`Use the printer graph. What does the point $(8, 120)$ mean?`,
        image: img('printer', 'Graph of a line through the origin and the points (4, 60), (8, 120) and (12, 180). Time in seconds on the x-axis, pages printed on the y-axis.'),
        options: ['The printer prints 120 pages in 8 seconds.', 'The printer prints 8 pages in 120 seconds.', 'The printer prints 120 pages each second.', 'The printer prints 8 pages each second.'],
        correct: 0,
        hints: [m`The first number is $x$ (time). The second is $y$ (pages).`, m`Read the axis labels.`],
        steps: [m`$x = 8$ seconds and $y = 120$ pages.`, m`**Answer:** the printer prints 120 pages in 8 seconds.`]
      },
      {
        id: 't3-c', section: 't3', type: 'number',
        prompt: m`The graph shows the water that flows from a faucet. How many liters flow in 9 minutes?`,
        image: img('faucet', 'Graph of a line through the origin and the points (2, 14), (5, 35) and (8, 56). Time in minutes on the x-axis, water in liters on the y-axis.'),
        answer: '63', unit: 'liters',
        hints: [m`Find $k$ from a point: $\frac{14}{2}$.`, m`Multiply $k$ by 9.`],
        steps: [m`$k = 14 \div 2 = 7$ liters per minute`, m`$7 \times 9 = 63$`, m`**Answer:** 63 liters`]
      },
      {
        id: 't3-d', section: 't3', type: 'mc',
        prompt: m`The graph shows the cost of cheese. Which point on the line shows the unit rate?`,
        image: img('cheese', 'Graph of a line through the origin and the points (2, 9), (4, 18) and (6, 27). Weight in pounds on the x-axis, cost in dollars on the y-axis.'),
        options: [m`$(1, 4.5)$`, m`$(2, 9)$`, m`$(4.5, 1)$`, m`$(0, 0)$`],
        correct: 0,
        hints: [m`The unit rate is the cost of **1** pound.`, m`$9 \div 2$`],
        steps: [m`$k = 9 \div 2 = 4.5$ dollars per pound.`, m`The unit rate is shown by the point where $x = 1$: $(1, 4.5)$.`, m`**Answer:** $(1, 4.5)$`]
      },

      /* ------------------------------------------------------------------ *
       * 4 · Speed with fractions (Lesson 2-2)
       * ------------------------------------------------------------------ */
      {
        id: 't4-a', section: 't4', type: 'number',
        prompt: m`Ana walks $\frac{2}{5}$ mile in $\frac{1}{6}$ hour. What is her speed in miles per hour?`,
        answer: '2 2/5', unit: 'mph',
        hints: [m`$\frac{2}{5} \div \frac{1}{6}$`, m`$\frac{2}{5} \times 6$`],
        steps: [m`$\frac{2}{5} \times 6 = \frac{12}{5}$`, m`$= 2\frac{2}{5}$`, m`**Answer:** $2\frac{2}{5}$ miles per hour`]
      },
      {
        id: 't4-b', section: 't4', type: 'number',
        prompt: m`A turtle swims $\frac{5}{6}$ mile in $\frac{1}{2}$ hour. What is its speed in miles per hour?`,
        answer: '1 2/3', unit: 'mph',
        hints: [m`$\frac{5}{6} \div \frac{1}{2}$`, m`$\frac{5}{6} \times 2$`],
        steps: [m`$\frac{5}{6} \times 2 = \frac{10}{6} = \frac{5}{3}$`, m`$= 1\frac{2}{3}$`, m`**Answer:** $1\frac{2}{3}$ miles per hour`]
      },
      {
        id: 't4-c', section: 't4', type: 'number',
        prompt: m`A cyclist rides $1\frac{1}{2}$ miles in $\frac{1}{10}$ hour. What is her speed in miles per hour?`,
        answer: '15', unit: 'mph',
        hints: [m`$1\frac{1}{2} = \frac{3}{2}$`, m`$\frac{3}{2} \times 10$`],
        steps: [m`$\frac{3}{2} \div \frac{1}{10} = \frac{3}{2} \times 10 = 15$`, m`**Answer:** 15 miles per hour`]
      },
      {
        id: 't4-d', section: 't4', type: 'number',
        prompt: m`A tortoise crawls $\frac{1}{12}$ mile in $\frac{1}{3}$ hour. How many **hours** does it take to crawl 1 mile?`,
        answer: '4', unit: 'hours',
        hints: [m`Hours per mile = hours $\div$ miles.`, m`$\frac{1}{3} \div \frac{1}{12}$`],
        steps: [m`$\frac{1}{3} \div \frac{1}{12} = \frac{1}{3} \times 12 = 4$`, m`**Answer:** 4 hours per mile`]
      },

      /* ------------------------------------------------------------------ *
       * 5 · Compare amounts per serving (Lessons 2-1 and 2-6)
       * ------------------------------------------------------------------ */
      {
        id: 't5-a', section: 't5', type: 'number',
        prompt: m`Kim's recipe uses 3 cups of rice for 12 servings. Leo's recipe uses 2.4 cups of rice for 8 servings. How many more cups per serving does Leo's recipe use?`,
        answer: '0.05', unit: 'cup',
        hints: [m`Cups $\div$ servings for each recipe.`, m`$3 \div 12$ and $2.4 \div 8$`],
        steps: [m`Kim: $3 \div 12 = 0.25$. $\;$ Leo: $2.4 \div 8 = 0.3$.`, m`$0.3 - 0.25 = 0.05$`, m`**Answer:** 0.05 cup more per serving`]
      },
      {
        id: 't5-b', section: 't5', type: 'number',
        prompt: m`Soup A uses 6.4 cups of broth for 8 bowls. Soup B uses 4.2 cups of broth for 6 bowls. How much more broth per bowl does Soup A use?`,
        answer: '0.1', unit: 'cup',
        hints: [m`$6.4 \div 8$ and $4.2 \div 6$`, m`Subtract.`],
        steps: [m`A: $0.8$ cup per bowl. $\;$ B: $0.7$ cup per bowl.`, m`$0.8 - 0.7 = 0.1$`, m`**Answer:** 0.1 cup more per bowl`]
      },
      {
        id: 't5-c', section: 't5', type: 'number',
        prompt: m`Team A brings 7.5 liters of water for 15 players. Team B brings 11.2 liters for 16 players. How many more liters per player does Team B have?`,
        answer: '0.2', unit: 'liter',
        hints: [m`$7.5 \div 15$ and $11.2 \div 16$`, m`Subtract.`],
        steps: [m`A: $0.5$ L per player. $\;$ B: $0.7$ L per player.`, m`$0.7 - 0.5 = 0.2$`, m`**Answer:** 0.2 liter more per player`]
      },
      {
        id: 't5-d', section: 't5', type: 'number',
        prompt: m`One oatmeal recipe uses 2.25 cups of oats for 9 servings. Another uses 3.5 cups for 10 servings. How many more cups per serving does the second recipe use?`,
        answer: '0.1', unit: 'cup',
        hints: [m`$2.25 \div 9$ and $3.5 \div 10$`, m`Subtract.`],
        steps: [m`First: $0.25$. $\;$ Second: $0.35$.`, m`$0.35 - 0.25 = 0.1$`, m`**Answer:** 0.1 cup more per serving`]
      },

      /* ------------------------------------------------------------------ *
       * 6 · Equivalent equations (Lessons 2-4 and 2-6)
       * ------------------------------------------------------------------ */
      {
        id: 't6-a', section: 't6', type: 'multi',
        prompt: m`A pump moves 12 gallons of water in 4 minutes. Let $g$ be gallons and $m$ be minutes. Select **all** the equations that show the relationship.`,
        options: [m`$g = 3m$`, m`$m = \frac{1}{3}g$`, m`$g = \frac{12}{4}m$`, m`$m = 3g$`, m`$g = 12m$`],
        correct: [0, 1, 2],
        hints: [m`Gallons per minute: $12 \div 4 = 3$.`, m`If $g = 3m$, then $m = \frac{g}{3}$.`],
        steps: [m`$k = \frac{12}{4} = 3$, so $g = 3m$ and $g = \frac{12}{4}m$.`, m`Solving for $m$: $m = \frac{1}{3}g$.`, m`$m = 3g$ and $g = 12m$ do not match (try $m = 4$, $g = 12$).`]
      },
      {
        id: 't6-b', section: 't6', type: 'multi',
        prompt: m`A printer prints 9 pages in 6 seconds. Let $p$ be pages and $s$ be seconds. Select **all** the equations that show the relationship.`,
        options: [m`$p = 1.5s$`, m`$s = \frac{2}{3}p$`, m`$p = \frac{9}{6}s$`, m`$s = 1.5p$`, m`$p = 9s$`],
        correct: [0, 1, 2],
        hints: [m`Pages per second: $9 \div 6$.`, m`Seconds per page: $6 \div 9$.`],
        steps: [m`$k = \frac{9}{6} = 1.5$, so $p = 1.5s$ and $p = \frac{9}{6}s$.`, m`Seconds per page: $\frac{6}{9} = \frac{2}{3}$, so $s = \frac{2}{3}p$.`, m`Check $s = 1.5p$: $1.5 \times 9 = 13.5 \ne 6$ ✗`]
      },
      {
        id: 't6-c', section: 't6', type: 'multi',
        prompt: m`Select **all** the equations that are equivalent to $y = 0.25x$.`,
        options: [m`$x = 4y$`, m`$y = \frac{x}{4}$`, m`$\frac{y}{x} = 0.25$`, m`$y = 4x$`, m`$x = 0.25y$`],
        correct: [0, 1, 2],
        hints: [m`$0.25 = \frac{1}{4}$`, m`Multiply both sides of $y = \frac{1}{4}x$ by 4.`],
        steps: [m`$y = 0.25x = \frac{x}{4}$, and dividing by $x$ gives $\frac{y}{x} = 0.25$.`, m`Multiply both sides by 4: $4y = x$, so $x = 4y$.`, m`Test $x = 4$, $y = 1$: $y = 4x$ and $x = 0.25y$ fail.`]
      },
      {
        id: 't6-d', section: 't6', type: 'mc',
        prompt: m`A trail mix uses 2 cups of nuts, $n$, for every 5 cups of raisins, $r$. Which equation shows the relationship?`,
        options: [m`$n = 0.4r$`, m`$n = 2.5r$`, m`$r = 0.4n$`, m`$n = r + 3$`],
        correct: 0,
        hints: [m`Nuts per cup of raisins: $\frac{2}{5}$.`, m`$\frac{2}{5} = 0.4$`],
        steps: [m`$k = \frac{n}{r} = \frac{2}{5} = 0.4$`, m`**Answer:** $n = 0.4r$`]
      },

      /* ------------------------------------------------------------------ *
       * 7 · Ratios with fractions (Lessons 2-2 and 2-6)
       * ------------------------------------------------------------------ */
      {
        id: 't7-a', section: 't7', type: 'number',
        prompt: m`Lemonade uses $\frac{1}{3}$ cup of lemon juice for every $\frac{1}{2}$ cup of water. How many cups of water go with $2\frac{1}{2}$ cups of lemon juice?`,
        answer: '3.75', unit: 'cups',
        hints: [m`Water per cup of lemon: $\frac{1}{2} \div \frac{1}{3}$`, m`Multiply by $2\frac{1}{2}$.`],
        steps: [m`$\frac{1}{2} \div \frac{1}{3} = \frac{3}{2}$ cups of water per cup of lemon`, m`$\frac{3}{2} \times \frac{5}{2} = \frac{15}{4} = 3\frac{3}{4}$`, m`**Answer:** $3\frac{3}{4}$ cups of water`]
      },
      {
        id: 't7-b', section: 't7', type: 'number',
        prompt: m`A paint color uses $\frac{2}{3}$ can of blue for every $\frac{1}{4}$ can of white. How many cans of blue go with $1\frac{1}{2}$ cans of white?`,
        answer: '4', unit: 'cans',
        hints: [m`Blue per can of white: $\frac{2}{3} \div \frac{1}{4}$`, m`Multiply by $1\frac{1}{2}$.`],
        steps: [m`$\frac{2}{3} \times 4 = \frac{8}{3}$ cans of blue per can of white`, m`$\frac{8}{3} \times \frac{3}{2} = 4$`, m`**Answer:** 4 cans of blue`]
      },
      {
        id: 't7-c', section: 't7', type: 'number',
        prompt: m`A plant food uses $\frac{1}{2}$ teaspoon for every $\frac{3}{4}$ quart of water. How many teaspoons go in 6 quarts?`,
        answer: '4', unit: 'teaspoons',
        hints: [m`Teaspoons per quart: $\frac{1}{2} \div \frac{3}{4}$`, m`Multiply by 6.`],
        steps: [m`$\frac{1}{2} \times \frac{4}{3} = \frac{2}{3}$ teaspoon per quart`, m`$\frac{2}{3} \times 6 = 4$`, m`**Answer:** 4 teaspoons`]
      },
      {
        id: 't7-d', section: 't7', type: 'number',
        prompt: m`A potting mix uses $\frac{3}{4}$ cup of sand for every $\frac{1}{3}$ cup of soil. How many cups of sand go with 2 cups of soil?`,
        answer: '4.5', unit: 'cups',
        hints: [m`Sand per cup of soil: $\frac{3}{4} \div \frac{1}{3}$`, m`Multiply by 2.`],
        steps: [m`$\frac{3}{4} \times 3 = \frac{9}{4}$ cups of sand per cup of soil`, m`$\frac{9}{4} \times 2 = \frac{9}{2} = 4\frac{1}{2}$`, m`**Answer:** $4\frac{1}{2}$ cups of sand`]
      },

      /* ------------------------------------------------------------------ *
       * 8 · Interpret graphs (Lesson 2-5)
       * ------------------------------------------------------------------ */
      {
        id: 't8-a', section: 't8', type: 'mc',
        prompt: m`The graph shows the cost of notebooks. Why does it show a proportional relationship?`,
        image: img('notebooks', 'Graph of a straight line through the origin and the points (2, 5), (4, 10) and (6, 15). Notebooks on the x-axis, cost in dollars on the y-axis.'),
        options: ['It is a straight line that passes through the origin.', 'The line goes up from left to right.', 'The points have whole-number x-values.', 'The line does not touch the x-axis.'],
        correct: 0,
        hints: [m`A proportional graph has two features.`, m`Where does the line start?`],
        steps: [m`A proportional graph is a straight line through $(0, 0)$.`, m`This line is straight and passes through the origin.`, m`**Answer:** it is a straight line through the origin.`]
      },
      {
        id: 't8-b', section: 't8', type: 'mc',
        prompt: m`Pens cost \$2.40 for 3, \$4.00 for 5, and \$6.40 for 8. On a graph of this relationship, what does the point $(1, 0.80)$ mean?`,
        options: [m`One pen costs \$0.80.`, m`\$1 buys 0.80 pens.`, m`Pens cost \$0.80 more each time.`, m`80 pens cost \$1.`],
        correct: 0,
        hints: [m`$x$ is pens, $y$ is cost.`, m`$2.40 \div 3$`],
        steps: [m`$k = 2.40 \div 3 = 0.80$ dollars per pen.`, m`The point $(1, 0.80)$ means 1 pen costs \$0.80.`]
      },
      {
        id: 't8-c', section: 't8', type: 'mc',
        prompt: m`In the pen graph, the line passes through $(0, 0)$. What does this point mean?`,
        options: [m`0 pens cost \$0.`, m`Each pen is free.`, m`The store has 0 pens.`, m`The first pen costs \$0.80.`],
        correct: 0,
        hints: [m`$x = 0$ pens and $y = 0$ dollars.`, m`Read it as a sentence.`],
        steps: [m`$(0, 0)$ means $x = 0$ pens and $y = \$0$.`, m`**Answer:** buying 0 pens costs \$0.`]
      },
      {
        id: 't8-d', section: 't8', type: 'mc',
        prompt: m`The graph shows the cost of a taxi ride. Is the relationship proportional?`,
        image: img('taxi', 'Graph of a straight line that starts at (0, 3) and passes through (2, 7), (4, 11) and (6, 15). Miles on the x-axis, cost in dollars on the y-axis.'),
        options: ['No, because the line does not pass through the origin.', 'Yes, because the line is straight.', 'Yes, because the cost goes up \\$2 per mile.', 'No, because the line is curved.'],
        correct: 0,
        hints: [m`Where does the line cross the $y$-axis?`, m`A proportional line goes through $(0, 0)$.`],
        steps: [m`The line starts at $(0, 3)$, not $(0, 0)$.`, m`Check: $\frac{7}{2} = 3.5$ but $\frac{11}{4} = 2.75$.`, m`**Answer:** No, it does not pass through the origin.`]
      }
    ],

    twins: {
      't1-a': {
        type: 'number', prompt: m`What is the constant of proportionality in $y = 0.45x$?`, answer: '0.45', prefix: 'k =',
        hints: [m`$k$ is the number multiplying $x$.`, m`Compare with $y = kx$.`],
        steps: [m`$y = 0.45x$ matches $y = kx$ with $k = 0.45$.`, m`**Answer:** $k = 0.45$`]
      },
      't1-b': {
        type: 'number', prompt: m`What is the constant of proportionality in $y = \frac{5}{8}x$?`, answer: '5/8', prefix: 'k =',
        hints: [m`$k$ is the coefficient of $x$.`, m`It is a fraction.`],
        steps: [m`$y = \frac{5}{8}x$ has the form $y = kx$.`, m`**Answer:** $k = \frac{5}{8}$`]
      },
      't1-c': {
        type: 'mc', prompt: m`Which equation has a constant of proportionality of $\frac{1}{4}$?`,
        options: [m`$y = \frac{x}{4}$`, m`$y = 4x$`, m`$y = x + \frac{1}{4}$`, m`$y = x - 4$`], correct: 0,
        hints: [m`$\frac{x}{4} = \frac{1}{4}x$`, m`Look for $y = kx$.`],
        steps: [m`$y = \frac{x}{4} = \frac{1}{4}x$, so $k = \frac{1}{4}$.`, m`**Answer:** $y = \frac{x}{4}$`]
      },
      't1-d': {
        type: 'number', prompt: m`What is the constant of proportionality in $y = \frac{x}{8}$? Write it as a decimal.`, answer: '0.125', prefix: 'k =',
        hints: [m`$\frac{x}{8} = \frac{1}{8}x$`, m`$1 \div 8$`],
        steps: [m`$k = \frac{1}{8}$`, m`$\frac{1}{8} = 0.125$`]
      },
      't2-a': {
        type: 'parts', prompt: m`Mo mixes yellow paint, $y$, and white paint, $w$, in cups.`,
        table: { headers: ['Yellow (y)', '2', '3', '5', '8'], rows: [['White (w)', '7', '10.5', '17.5', '28']] },
        parts: [
          { label: 'A', prompt: 'Is the relationship proportional?', type: 'mc', options: ['Yes', 'No'], correct: 0 },
          { label: 'B', prompt: 'Write an equation for the relationship.', type: 'expr', answer: '3.5y', prefix: 'w =' }
        ],
        hints: [m`$\frac{w}{y}$ for each column`, m`$7 \div 2$`],
        steps: [m`$\frac{7}{2} = \frac{10.5}{3} = \frac{17.5}{5} = \frac{28}{8} = 3.5$`, m`**Equation:** $w = 3.5y$`]
      },
      't2-b': {
        type: 'mc', prompt: m`Which statement about the table is true?`,
        table: { headers: ['x', '2', '4', '6', '8'], rows: [['y', '6', '8', '10', '12']] },
        options: [m`It is not proportional; $y = x + 4$.`, m`It is proportional; $y = 3x$.`, m`It is proportional; $y = 2x$.`, m`It is not proportional; $y = 4x$.`],
        correct: 0,
        hints: [m`$\frac{6}{2}$ vs. $\frac{8}{4}$`, m`How much more is $y$ than $x$?`],
        steps: [m`$\frac{6}{2} = 3$ but $\frac{8}{4} = 2$: not proportional.`, m`$y$ is always 4 more than $x$: $y = x + 4$.`]
      },
      't2-c': {
        type: 'parts', prompt: m`A recipe uses oil, $o$, and vinegar, $v$, in tablespoons.`,
        table: { headers: ['Vinegar (v)', '4', '8', '10', '14'], rows: [['Oil (o)', '6', '12', '15', '21']] },
        parts: [
          { label: 'A', prompt: 'What is the constant of proportionality?', type: 'number', answer: '1.5', prefix: 'k =' },
          { label: 'B', prompt: 'Write an equation for the relationship.', type: 'expr', answer: '1.5v', prefix: 'o =' }
        ],
        hints: [m`$k = \frac{o}{v}$`, m`$6 \div 4$`],
        steps: [m`$k = 1.5$; check $21 \div 14 = 1.5$ ✓`, m`**Equation:** $o = 1.5v$`]
      },
      't2-d': {
        type: 'number', prompt: m`The table shows a proportional relationship. What is $y$ when $x = 15$?`,
        table: { headers: ['x', '4', '6', '10'], rows: [['y', '18', '27', '45']] },
        answer: '67.5', prefix: 'y =',
        hints: [m`$k = 18 \div 4$`, m`Multiply 15 by $k$.`],
        steps: [m`$k = 4.5$`, m`$4.5 \times 15 = 67.5$`]
      },
      't3-a': {
        type: 'number', prompt: m`The graph shows the labels a machine makes over time. What is the constant of proportionality?`,
        image: img('labels', 'Graph of a line through the origin and the points (2, 24), (4, 48) and (6, 72). Time in minutes on the x-axis, labels made on the y-axis.'),
        answer: '12', unit: 'labels per minute',
        hints: [m`Pick the point $(2, 24)$.`, m`$k = \frac{y}{x}$`],
        steps: [m`$k = \frac{24}{2} = 12$`, m`**Answer:** 12 labels per minute`]
      },
      't3-b': {
        type: 'mc', prompt: m`Use the label graph. What does the point $(6, 72)$ mean?`,
        image: img('labels', 'Graph of a line through the origin and the points (2, 24), (4, 48) and (6, 72). Time in minutes on the x-axis, labels made on the y-axis.'),
        options: ['The machine makes 72 labels in 6 minutes.', 'The machine makes 6 labels in 72 minutes.', 'The machine makes 72 labels each minute.', 'The machine makes 6 labels each minute.'],
        correct: 0,
        hints: [m`$x$ is minutes; $y$ is labels.`, m`Read the axes.`],
        steps: [m`$x = 6$ minutes, $y = 72$ labels.`, m`**Answer:** 72 labels in 6 minutes.`]
      },
      't3-c': {
        type: 'number', prompt: m`The graph shows the water a pump moves. How many gallons does it move in 7 minutes?`,
        image: img('pump', 'Graph of a line through the origin and the points (3, 12) and (6, 24). Time in minutes on the x-axis, water in gallons on the y-axis.'),
        answer: '28', unit: 'gallons',
        hints: [m`$k = \frac{12}{3}$`, m`Multiply by 7.`],
        steps: [m`$k = 4$ gallons per minute`, m`$4 \times 7 = 28$`]
      },
      't3-d': {
        type: 'mc', prompt: m`The graph shows the cost of rope. Which point on the line shows the unit rate?`,
        image: img('rope', 'Graph of a line through the origin and the points (3, 6), (6, 12) and (9, 18). Length in feet on the x-axis, cost in dollars on the y-axis.'),
        options: [m`$(1, 2)$`, m`$(3, 6)$`, m`$(2, 1)$`, m`$(0, 0)$`], correct: 0,
        hints: [m`Cost of 1 foot`, m`$6 \div 3$`],
        steps: [m`$k = 6 \div 3 = 2$ dollars per foot.`, m`**Answer:** $(1, 2)$`]
      },
      't4-a': {
        type: 'number', prompt: m`Eli walks $\frac{3}{4}$ mile in $\frac{1}{5}$ hour. What is his speed in miles per hour?`, answer: '3 3/4', unit: 'mph',
        hints: [m`$\frac{3}{4} \div \frac{1}{5}$`, m`$\frac{3}{4} \times 5$`],
        steps: [m`$\frac{3}{4} \times 5 = \frac{15}{4}$`, m`$= 3\frac{3}{4}$ mph`]
      },
      't4-b': {
        type: 'number', prompt: m`A duck swims $\frac{7}{8}$ mile in $\frac{1}{2}$ hour. What is its speed in miles per hour?`, answer: '1 3/4', unit: 'mph',
        hints: [m`$\frac{7}{8} \div \frac{1}{2}$`, m`$\frac{7}{8} \times 2$`],
        steps: [m`$\frac{7}{8} \times 2 = \frac{14}{8} = \frac{7}{4}$`, m`$= 1\frac{3}{4}$ mph`]
      },
      't4-c': {
        type: 'number', prompt: m`A skater glides $2\frac{1}{4}$ miles in $\frac{1}{8}$ hour. What is her speed in miles per hour?`, answer: '18', unit: 'mph',
        hints: [m`$2\frac{1}{4} = \frac{9}{4}$`, m`$\frac{9}{4} \times 8$`],
        steps: [m`$\frac{9}{4} \times 8 = 18$`, m`**Answer:** 18 mph`]
      },
      't4-d': {
        type: 'number', prompt: m`A snail crawls $\frac{1}{20}$ mile in $\frac{1}{4}$ hour. How many **hours** does it take to crawl 1 mile?`, answer: '5', unit: 'hours',
        hints: [m`Hours $\div$ miles`, m`$\frac{1}{4} \div \frac{1}{20}$`],
        steps: [m`$\frac{1}{4} \times 20 = 5$`, m`**Answer:** 5 hours per mile`]
      },
      't5-a': {
        type: 'number', prompt: m`Recipe A uses 4.5 cups of pasta for 9 servings. Recipe B uses 4.2 cups for 6 servings. How many more cups per serving does Recipe B use?`, answer: '0.2', unit: 'cup',
        hints: [m`$4.5 \div 9$ and $4.2 \div 6$`, m`Subtract.`],
        steps: [m`A: 0.5. $\;$ B: 0.7.`, m`$0.7 - 0.5 = 0.2$ cup`]
      },
      't5-b': {
        type: 'number', prompt: m`Smoothie A uses 3.6 cups of fruit for 4 drinks. Smoothie B uses 3.5 cups for 5 drinks. How much more fruit per drink does Smoothie A use?`, answer: '0.2', unit: 'cup',
        hints: [m`$3.6 \div 4$ and $3.5 \div 5$`, m`Subtract.`],
        steps: [m`A: 0.9. $\;$ B: 0.7.`, m`$0.9 - 0.7 = 0.2$ cup`]
      },
      't5-c': {
        type: 'number', prompt: m`Club A orders 9.6 pounds of fruit for 12 members. Club B orders 13.5 pounds for 15 members. How many more pounds per member does Club B get?`, answer: '0.1', unit: 'pound',
        hints: [m`$9.6 \div 12$ and $13.5 \div 15$`, m`Subtract.`],
        steps: [m`A: 0.8. $\;$ B: 0.9.`, m`$0.9 - 0.8 = 0.1$ pound`]
      },
      't5-d': {
        type: 'number', prompt: m`One pancake recipe uses 1.8 cups of milk for 6 pancakes. Another uses 3.6 cups for 9 pancakes. How many more cups per pancake does the second recipe use?`, answer: '0.1', unit: 'cup',
        hints: [m`$1.8 \div 6$ and $3.6 \div 9$`, m`Subtract.`],
        steps: [m`First: 0.3. $\;$ Second: 0.4.`, m`$0.4 - 0.3 = 0.1$ cup`]
      },
      't6-a': {
        type: 'multi', prompt: m`A faucet fills 20 liters in 5 minutes. Let $L$ be liters and $t$ be minutes. Select **all** the equations that show the relationship.`,
        options: [m`$L = 4t$`, m`$t = \frac{1}{4}L$`, m`$L = \frac{20}{5}t$`, m`$t = 4L$`, m`$L = 20t$`], correct: [0, 1, 2],
        hints: [m`$20 \div 5 = 4$`, m`If $L = 4t$, then $t = \frac{L}{4}$.`],
        steps: [m`$k = 4$, so $L = 4t$ and $L = \frac{20}{5}t$.`, m`Solving for $t$: $t = \frac{1}{4}L$.`]
      },
      't6-b': {
        type: 'multi', prompt: m`A machine wraps 10 gifts in 4 minutes. Let $g$ be gifts and $t$ be minutes. Select **all** the equations that show the relationship.`,
        options: [m`$g = 2.5t$`, m`$t = 0.4g$`, m`$g = \frac{10}{4}t$`, m`$t = 2.5g$`, m`$g = 10t$`], correct: [0, 1, 2],
        hints: [m`$10 \div 4$`, m`$4 \div 10$`],
        steps: [m`$k = 2.5$, so $g = 2.5t$ and $g = \frac{10}{4}t$.`, m`Minutes per gift: $\frac{4}{10} = 0.4$, so $t = 0.4g$.`]
      },
      't6-c': {
        type: 'multi', prompt: m`Select **all** the equations that are equivalent to $y = 0.2x$.`,
        options: [m`$x = 5y$`, m`$y = \frac{x}{5}$`, m`$\frac{y}{x} = 0.2$`, m`$y = 5x$`, m`$x = 0.2y$`], correct: [0, 1, 2],
        hints: [m`$0.2 = \frac{1}{5}$`, m`Multiply both sides by 5.`],
        steps: [m`$y = \frac{x}{5}$ and $\frac{y}{x} = 0.2$.`, m`$5y = x$, so $x = 5y$.`]
      },
      't6-d': {
        type: 'mc', prompt: m`A punch uses 3 cups of juice, $j$, for every 4 cups of soda, $s$. Which equation shows the relationship?`,
        options: [m`$j = 0.75s$`, m`$j = 1.\overline{3}s$`, m`$s = 0.75j$`, m`$j = s - 1$`], correct: 0,
        hints: [m`$\frac{3}{4}$`, m`$= 0.75$`],
        steps: [m`$k = \frac{j}{s} = \frac{3}{4} = 0.75$`, m`**Answer:** $j = 0.75s$`]
      },
      't7-a': {
        type: 'number', prompt: m`A drink uses $\frac{1}{4}$ cup of syrup for every $\frac{2}{3}$ cup of water. How many cups of water go with $1\frac{1}{2}$ cups of syrup?`, answer: '4', unit: 'cups',
        hints: [m`$\frac{2}{3} \div \frac{1}{4}$`, m`Multiply by $1\frac{1}{2}$.`],
        steps: [m`$\frac{2}{3} \times 4 = \frac{8}{3}$ cups of water per cup of syrup`, m`$\frac{8}{3} \times \frac{3}{2} = 4$`]
      },
      't7-b': {
        type: 'number', prompt: m`A green paint uses $\frac{3}{5}$ can of yellow for every $\frac{1}{2}$ can of blue. How many cans of yellow go with $2\frac{1}{2}$ cans of blue?`, answer: '3', unit: 'cans',
        hints: [m`$\frac{3}{5} \div \frac{1}{2}$`, m`Multiply by $2\frac{1}{2}$.`],
        steps: [m`$\frac{3}{5} \times 2 = \frac{6}{5}$`, m`$\frac{6}{5} \times \frac{5}{2} = 3$`]
      },
      't7-c': {
        type: 'number', prompt: m`A cleaner uses $\frac{1}{3}$ cup of soap for every $\frac{5}{6}$ gallon of water. How many cups of soap go in 5 gallons?`, answer: '2', unit: 'cups',
        hints: [m`$\frac{1}{3} \div \frac{5}{6}$`, m`Multiply by 5.`],
        steps: [m`$\frac{1}{3} \times \frac{6}{5} = \frac{2}{5}$ cup per gallon`, m`$\frac{2}{5} \times 5 = 2$`]
      },
      't7-d': {
        type: 'number', prompt: m`A mix uses $\frac{2}{3}$ cup of peanuts for every $\frac{1}{4}$ cup of raisins. How many cups of peanuts go with 3 cups of raisins?`, answer: '8', unit: 'cups',
        hints: [m`$\frac{2}{3} \div \frac{1}{4}$`, m`Multiply by 3.`],
        steps: [m`$\frac{2}{3} \times 4 = \frac{8}{3}$`, m`$\frac{8}{3} \times 3 = 8$`]
      },
      't8-a': {
        type: 'mc', prompt: m`The graph shows the cost of folders. Why does it show a proportional relationship?`,
        image: img('folders', 'Graph of a straight line through the origin and the points (1, 3), (3, 9) and (5, 15). Folders on the x-axis, cost in dollars on the y-axis.'),
        options: ['It is a straight line that passes through the origin.', 'The line goes up from left to right.', 'The points have odd x-values.', 'The line is steep.'],
        correct: 0,
        hints: [m`Look at where the line starts.`, m`Is it straight?`],
        steps: [m`Straight line through $(0, 0)$ means proportional.`, m`**Answer:** straight line through the origin.`]
      },
      't8-b': {
        type: 'mc', prompt: m`Stickers cost \$1.50 for 6, \$2.50 for 10, and \$3.00 for 12. On a graph of this relationship, what does the point $(1, 0.25)$ mean?`,
        options: [m`One sticker costs \$0.25.`, m`\$1 buys 0.25 stickers.`, m`Stickers cost \$0.25 more each time.`, m`25 stickers cost \$1.`], correct: 0,
        hints: [m`$1.50 \div 6$`, m`$x$ is stickers.`],
        steps: [m`$k = 0.25$ dollar per sticker.`, m`$(1, 0.25)$: 1 sticker costs \$0.25.`]
      },
      't8-c': {
        type: 'mc', prompt: m`A graph shows the miles, $y$, a car travels in $x$ hours, and the line passes through $(0, 0)$. What does this point mean?`,
        options: ['In 0 hours, the car travels 0 miles.', 'The car is not moving.', 'The car travels 1 mile per hour.', 'The trip has no end.'], correct: 0,
        hints: [m`$x = 0$ hours, $y = 0$ miles`, m`Read it as a sentence.`],
        steps: [m`$(0, 0)$: 0 hours, 0 miles.`, m`**Answer:** in 0 hours, the car travels 0 miles.`]
      },
      't8-d': {
        type: 'mc', prompt: m`The graph shows the total cost of a gym membership. Is the relationship proportional?`,
        image: img('gym', 'Graph of a straight line that starts at (0, 10) and passes through (1, 25), (2, 40) and (3, 55). Months on the x-axis, cost in dollars on the y-axis.'),
        options: ['No, because the line does not pass through the origin.', 'Yes, because the line is straight.', 'Yes, because the cost goes up \\$15 per month.', 'No, because the line is curved.'],
        correct: 0,
        hints: [m`Where does the line start?`, m`Proportional lines go through $(0, 0)$.`],
        steps: [m`The line starts at $(0, 10)$, not $(0, 0)$.`, m`**Answer:** No.`]
      }
    }
  });
})();
