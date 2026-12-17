/*
 * Grade 6 · Topic 2 Test Review — Integers, Rational Numbers, and the Coordinate Plane (Lessons 2-1 to 2-6)
 *
 * The sections follow the question types on the Topic 2 Assessment, in order.
 * The problems come from Lessons 2-1 to 2-6 (not from the test itself).
 * Number lines and coordinate planes are pictures in assets/img/g6-topic2/ (made by a small script, so they are exact).
 *
 * Text rules:  $...$ is math,  \$ is a dollar sign,  **bold**,  a blank line starts a new paragraph.
 */
(function () {
  var m = String.raw;
  var img = function (name, alt) { return { src: 'assets/img/g6-topic2/' + name + '.svg', alt: alt }; };
  // an ordered pair answer, typed as two numbers
  var pair = function (x, y) {
    return [
      { label: 'A', prompt: 'x-coordinate', type: 'number', answer: x },
      { label: 'B', prompt: 'y-coordinate', type: 'number', answer: y }
    ];
  };

  WDMS.registerReview({
    id: 'g6-topic2',
    grade: 6,
    assessment: 'test',
    learning: true,
    title: 'Topic 2 Test Review',
    subtitle: 'Integers, Rational Numbers, and the Coordinate Plane',

    sections: [
      { id: 's1', title: 'Opposites and distance from 0', lesson: '2-1', blurb: 'Opposites are the same distance from 0, on opposite sides.' },
      { id: 's2', title: 'Integers in real situations', lesson: '2-1 and 2-3', blurb: 'Below the surface is negative. Closest to the surface means closest to 0.' },
      { id: 's3', title: 'Absolute value on a number line', lesson: '2-3', blurb: 'Read each point, then compare distances from 0.' },
      { id: 's4', title: 'Perimeter from vertices', lesson: '2-6', blurb: 'Find each side length from the coordinates, then add.' },
      { id: 's5', title: 'Compare and order rational numbers', lesson: '2-2', blurb: 'Change to decimals, then think about the number line.' },
      { id: 's6', title: 'Find a point a distance away', lesson: '2-5', blurb: 'Count units along a grid line from the point you know.' },
      { id: 's7', title: 'Fourth vertex of a rectangle', lesson: '2-6', blurb: 'Borrow the x from one corner and the y from another.' },
      { id: 's8', title: 'Ordered pairs without a graph', lesson: '2-5', blurb: 'Add or subtract the distance from one coordinate.' },
      { id: 's9', title: 'Reflections across the axes', lesson: '2-4', blurb: 'Across the x-axis, y changes sign. Across the y-axis, x changes sign.' },
      { id: 's10', title: 'Locate a point on a map', lesson: '2-5', blurb: 'Use two distance clues to pin down one point.' }
    ],

    problems: [
      /* ------------------------------------------------------------------ *
       * 1 · Opposites and distance from 0 (Lesson 2-1)
       * ------------------------------------------------------------------ */
      {
        id: 's1-a', section: 's1', type: 'number',
        prompt: m`Maya's game score is 7 points away from 0, and it is negative. Her friend's score is the **opposite** of Maya's score. What is her friend's score?`,
        answer: '7',
        hints: [m`7 away from 0 and negative means Maya's score is $-7$.`, m`The opposite of a number is on the other side of 0.`],
        steps: [m`Maya's score is $-7$.`, m`The opposite of $-7$ is 7.`, m`**Answer:** 7`]
      },
      {
        id: 's1-b', section: 's1', type: 'mc',
        prompt: m`Which two numbers are **both** 3.5 units from 0?`,
        options: [m`$3.5$ and $-3.5$`, m`$0$ and $3.5$`, m`$-3.5$ and $-7$`, m`$3$ and $5$`],
        correct: 0,
        hints: [m`One number is to the right of 0 and one is to the left.`, m`They are opposites.`],
        steps: [m`3.5 units right of 0 is 3.5. 3.5 units left of 0 is $-3.5$.`, m`**Answer:** $3.5$ and $-3.5$`]
      },
      {
        id: 's1-c', section: 's1', type: 'number',
        prompt: m`Point $A$ is at $-6$ on a number line. Point $B$ is at the opposite of $A$. How many units apart are $A$ and $B$?`,
        answer: '12', unit: 'units',
        hints: [m`$B$ is at 6.`, m`Each point is 6 units from 0, on opposite sides of 0.`],
        steps: [m`$B$ is at 6.`, m`From $-6$ to 0 is 6 units, and from 0 to 6 is 6 more.`, m`$6 + 6 = 12$`, m`**Answer:** 12 units`]
      },

      /* ------------------------------------------------------------------ *
       * 2 · Integers in real situations (Lessons 2-1 and 2-3)
       * ------------------------------------------------------------------ */
      {
        id: 's2-a', section: 's2', type: 'number',
        prompt: m`One diver is 48 feet below the surface. Another diver is 53 feet below the surface. Write an integer for the position of the diver who is **closer** to the surface.`,
        answer: '-48', unit: 'ft',
        hints: [m`The surface is 0, and below the surface is negative.`, m`Which depth is fewer feet from 0?`],
        steps: [m`The divers are at $-48$ and $-53$ feet.`, m`48 feet is less than 53 feet from the surface.`, m`**Answer:** $-48$`]
      },
      {
        id: 's2-b', section: 's2', type: 'mc',
        prompt: m`Four fish are swimming at these positions. Which fish is closest to the surface of the water?`,
        table: { headers: ['Fish', 'Position (ft)'], rows: [['Bass', '−14'], ['Trout', '−9'], ['Catfish', '−21'], ['Pike', '−30']] },
        options: ['Bass', 'Trout', 'Catfish', 'Pike'],
        correct: 1,
        hints: [m`The surface is 0.`, m`Compare the absolute values. The smallest one is closest.`],
        steps: [m`Distances from the surface: 14, 9, 21, 30 feet.`, m`9 feet is the least.`, m`**Answer:** Trout`]
      },
      {
        id: 's2-c', section: 's2', type: 'number',
        prompt: m`A whale is 120 feet below the surface. It dives 35 feet **deeper**. Write an integer for its new position.`,
        answer: '-155', unit: 'ft',
        hints: [m`Deeper means farther below 0.`, m`It is now $120 + 35$ feet below the surface.`],
        steps: [m`$120 + 35 = 155$ feet below the surface.`, m`Below is negative.`, m`**Answer:** $-155$`]
      },

      /* ------------------------------------------------------------------ *
       * 3 · Absolute value on a number line (Lesson 2-3)
       * ------------------------------------------------------------------ */
      {
        id: 's3-a', section: 's3', type: 'mc',
        prompt: m`Use the number line. Which statement is **not** true?`,
        image: img('nl-ab', 'Number line from -4 to 4. Point a is at -3 and point b is at 2.'),
        options: [m`$\lvert a\rvert > \lvert b\rvert$`, m`$a < b$`, m`$\lvert a\rvert < \lvert b\rvert$`, m`$b > 0$`],
        correct: 2,
        hints: [m`Read the points: $a = -3$ and $b = 2$.`, m`$\lvert a\rvert = 3$ and $\lvert b\rvert = 2$.`],
        steps: [
          m`$a = -3$, so $\lvert a\rvert = 3$. $\;b = 2$, so $\lvert b\rvert = 2$.`,
          m`$3 > 2$, so $\lvert a\rvert > \lvert b\rvert$ is true and $\lvert a\rvert < \lvert b\rvert$ is **not** true.`,
          m`$a < b$ and $b > 0$ are both true.`,
          m`**Answer:** $\lvert a\rvert < \lvert b\rvert$`
        ]
      },
      {
        id: 's3-b', section: 's3', type: 'multi',
        prompt: m`Use the number line. Select **all** the true statements.`,
        image: img('nl-ab', 'Number line from -4 to 4. Point a is at -3 and point b is at 2.'),
        options: [m`$\lvert a\rvert = 3$`, m`$\lvert b\rvert = -2$`, m`$a > b$`, m`$a$ and $b$ are 5 units apart.`, m`$\lvert a\rvert < \lvert b\rvert$`],
        correct: [0, 3],
        hints: [m`$a = -3$ and $b = 2$.`, m`An absolute value is never negative.`],
        steps: [
          m`$\lvert a\rvert = \lvert -3\rvert = 3$ ✓. $\;\lvert b\rvert = 2$, not $-2$.`,
          m`$-3$ is left of 2, so $a < b$.`,
          m`From $-3$ to 0 is 3 and from 0 to 2 is 2: $3 + 2 = 5$ ✓.`,
          m`$3 > 2$, so $\lvert a\rvert < \lvert b\rvert$ is false.`,
          m`**Answer:** the first and fourth statements`
        ]
      },
      {
        id: 's3-c', section: 's3', type: 'number',
        prompt: m`What is $\lvert m\rvert$?`,
        image: img('nl-m', 'Number line from -4 to 1 with a tick mark every one half. Point m is halfway between -3 and -2.'),
        answer: '2.5',
        hints: [m`Each small space is $\frac{1}{2}$.`, m`$m$ is halfway between $-3$ and $-2$.`],
        steps: [m`$m = -2.5$`, m`$\lvert -2.5\rvert = 2.5$`, m`**Answer:** 2.5 (or $2\frac{1}{2}$)`]
      },

      /* ------------------------------------------------------------------ *
       * 4 · Perimeter from vertices (Lesson 2-6)
       * ------------------------------------------------------------------ */
      {
        id: 's4-a', section: 's4', type: 'number',
        prompt: m`Rectangle $JKLM$ has vertices $J(-3, 4)$, $K(5, 4)$, $L(5, -2)$, and $M(-3, -2)$. What is its perimeter?`,
        image: img('rect-jklm', 'Coordinate plane with rectangle JKLM: J at (-3, 4), K at (5, 4), L at (5, -2), M at (-3, -2).'),
        answer: '28', unit: 'units',
        hints: [m`$JK$: the $y$'s match, so subtract the $x$'s.`, m`$KL$: the $x$'s match, so subtract the $y$'s.`],
        steps: [
          m`$JK$: from $x = -3$ to $x = 5$ is $3 + 5 = 8$ units.`,
          m`$KL$: from $y = 4$ to $y = -2$ is $4 + 2 = 6$ units.`,
          m`Perimeter: $8 + 6 + 8 + 6 = 28$`,
          m`**Answer:** 28 units`
        ]
      },
      {
        id: 's4-b', section: 's4', type: 'number',
        prompt: m`A square has vertices $A(-2, -1)$, $B(3, -1)$, $C(3, 4)$, and $D(-2, 4)$. What is its perimeter?`,
        answer: '20', unit: 'units',
        hints: [m`Find the length of side $AB$.`, m`All 4 sides of a square are the same length.`],
        steps: [m`$AB$: from $x = -2$ to $x = 3$ is $2 + 3 = 5$ units.`, m`Perimeter: $4 \times 5 = 20$`, m`**Answer:** 20 units`]
      },
      {
        id: 's4-c', section: 's4', type: 'number',
        prompt: m`A rectangle has vertices $E(-2.5, 3)$, $F(3.5, 3)$, $G(3.5, -1)$, and $H(-2.5, -1)$. What is its perimeter?`,
        answer: '20', unit: 'units',
        hints: [m`$EF$: from $-2.5$ to $3.5$ crosses 0.`, m`$FG$: from 3 to $-1$ crosses 0.`],
        steps: [
          m`$EF$: $2.5 + 3.5 = 6$ units.`,
          m`$FG$: $3 + 1 = 4$ units.`,
          m`Perimeter: $6 + 4 + 6 + 4 = 20$`,
          m`**Answer:** 20 units`
        ]
      },

      /* ------------------------------------------------------------------ *
       * 5 · Compare and order rational numbers (Lesson 2-2)
       * ------------------------------------------------------------------ */
      {
        id: 's5-a', section: 's5', type: 'mc',
        prompt: m`Order from **least** to **greatest**: $\;\frac{5}{2},\; -1.25,\; 0.75,\; -\frac{7}{4},\; 1.5$`,
        options: [
          m`$-\frac{7}{4},\; -1.25,\; 0.75,\; 1.5,\; \frac{5}{2}$`,
          m`$-1.25,\; -\frac{7}{4},\; 0.75,\; 1.5,\; \frac{5}{2}$`,
          m`$0.75,\; -1.25,\; 1.5,\; -\frac{7}{4},\; \frac{5}{2}$`,
          m`$\frac{5}{2},\; 1.5,\; 0.75,\; -1.25,\; -\frac{7}{4}$`
        ],
        correct: 0,
        hints: [m`$\frac{5}{2} = 2.5$ and $-\frac{7}{4} = -1.75$.`, m`The negative number farthest from 0 is the least.`],
        steps: [
          m`As decimals: $2.5,\; -1.25,\; 0.75,\; -1.75,\; 1.5$`,
          m`Negatives first: $-1.75 < -1.25$. Then $0.75 < 1.5 < 2.5$.`,
          m`**Answer:** $-\frac{7}{4},\; -1.25,\; 0.75,\; 1.5,\; \frac{5}{2}$`
        ]
      },
      {
        id: 's5-b', section: 's5', type: 'matrix',
        prompt: m`Compare each pair of numbers.`,
        columns: ['<', '>', '='],
        rows: [
          { label: m`$\frac{8}{4}$ ___ $1.9$`, correct: 1 },
          { label: m`$-\frac{3}{5}$ ___ $-0.5$`, correct: 0 },
          { label: m`$-1.75$ ___ $-\frac{7}{4}$`, correct: 2 },
          { label: m`$0.2$ ___ $-2$`, correct: 1 }
        ],
        hints: [m`Write each fraction as a decimal.`, m`For negatives, the one closer to 0 is greater.`],
        steps: [
          m`$\frac{8}{4} = 2 > 1.9$`,
          m`$-\frac{3}{5} = -0.6$, which is left of $-0.5$, so $<$.`,
          m`$-\frac{7}{4} = -1.75$, so $=$.`,
          m`A positive number is greater than a negative number: $0.2 > -2$.`
        ]
      },
      {
        id: 's5-c', section: 's5', type: 'mc',
        prompt: m`Which inequality is true?`,
        options: [m`$-\frac{3}{4} < -0.8$`, m`$-1.5 > -\frac{5}{4}$`, m`$\frac{6}{4} > 1.25$`, m`$0.25 > \frac{1}{3}$`],
        correct: 2,
        hints: [m`Change each fraction to a decimal.`, m`$\frac{6}{4} = 1.5$`],
        steps: [
          m`$-0.75 < -0.8$? No, $-0.75$ is closer to 0, so it is greater.`,
          m`$-1.5 > -1.25$? No.`,
          m`$1.5 > 1.25$? Yes ✓. $\;0.25 > 0.333\ldots$? No.`,
          m`**Answer:** $\frac{6}{4} > 1.25$`
        ]
      },

      /* ------------------------------------------------------------------ *
       * 6 · Find a point a distance away (Lesson 2-5)
       * ------------------------------------------------------------------ */
      {
        id: 's6-a', section: 's6', type: 'parts',
        prompt: m`Point $Q$ is in Quadrant II. It is 5 units from point $P$ and on the same horizontal line as $P$. What are the coordinates of $Q$?`,
        image: img('pt-p', 'Coordinate plane with point P at (2, 3).'),
        parts: pair('-3', '3'),
        hints: [m`$P$ is at $(2, 3)$. Quadrant II is up and to the left.`, m`Move 5 units **left** from $P$. The $y$-coordinate stays 3.`],
        steps: [m`$P = (2, 3)$.`, m`5 units left: $x = 2 - 5 = -3$. $\;y$ stays 3.`, m`$(-3, 3)$ has a negative $x$ and a positive $y$, so it is in Quadrant II ✓.`, m`**Answer:** $(-3, 3)$`]
      },
      {
        id: 's6-b', section: 's6', type: 'mc',
        prompt: m`Which point is 7 units from point $R$ **and** in Quadrant IV?`,
        image: img('pt-r', 'Coordinate plane with point R at (-2, -3).'),
        options: [m`$(5, -3)$`, m`$(-2, 4)$`, m`$(-9, -3)$`, m`$(5, 4)$`],
        correct: 0,
        hints: [m`$R$ is at $(-2, -3)$. Quadrant IV has positive $x$ and negative $y$.`, m`Move 7 units right, left, up, or down. Which one lands in Quadrant IV?`],
        steps: [
          m`$R = (-2, -3)$.`,
          m`7 right: $(5, -3)$, Quadrant IV ✓. 7 up: $(-2, 4)$, Quadrant II. 7 left: $(-9, -3)$, Quadrant III.`,
          m`$(5, 4)$ is not on a grid line through $R$.`,
          m`**Answer:** $(5, -3)$`
        ]
      },
      {
        id: 's6-c', section: 's6', type: 'number',
        prompt: m`How many units apart are $A(-5, 2)$ and $B(4, 2)$?`,
        answer: '9', unit: 'units',
        hints: [m`The $y$-coordinates match, so look at the $x$'s.`, m`$-5$ and 4 are on opposite sides of 0, so add their absolute values.`],
        steps: [m`$\lvert -5\rvert + \lvert 4\rvert = 5 + 4 = 9$`, m`**Answer:** 9 units`]
      },

      /* ------------------------------------------------------------------ *
       * 7 · Fourth vertex of a rectangle (Lesson 2-6)
       * ------------------------------------------------------------------ */
      {
        id: 's7-a', section: 's7', type: 'parts',
        prompt: m`$A(-4, 3)$, $B(2, 3)$, and $C(2, -4)$ are three vertices of rectangle $ABCD$. What are the coordinates of $D$?`,
        image: img('rect3', 'Coordinate plane with points A at (-4, 3), B at (2, 3), and C at (2, -4).'),
        parts: pair('-4', '-4'),
        hints: [m`$D$ is below $A$, so it has the same $x$ as $A$.`, m`$D$ is left of $C$, so it has the same $y$ as $C$.`],
        steps: [m`Same $x$ as $A$: $-4$.`, m`Same $y$ as $C$: $-4$.`, m`**Answer:** $D(-4, -4)$`]
      },
      {
        id: 's7-b', section: 's7', type: 'parts',
        prompt: m`$E(-3.5, 2)$, $F(1.5, 2)$, and $G(1.5, -3)$ are three vertices of rectangle $EFGH$. What are the coordinates of $H$?`,
        parts: pair('-3.5', '-3'),
        hints: [m`$H$ is across from $F$. It lines up with $E$ and $G$.`, m`Take the $x$ from $E$ and the $y$ from $G$.`],
        steps: [m`Same $x$ as $E$: $-3.5$.`, m`Same $y$ as $G$: $-3$.`, m`**Answer:** $H(-3.5, -3)$`]
      },
      {
        id: 's7-c', section: 's7', type: 'number',
        prompt: m`Three vertices of a rectangle are $(-1, -2)$, $(5, -2)$, and $(5, 6)$. What is the **area** of the rectangle?`,
        answer: '48', unit: 'square units',
        hints: [m`Find the length and the width from the coordinates.`, m`Area = length $\times$ width.`],
        steps: [m`From $(-1, -2)$ to $(5, -2)$: $1 + 5 = 6$ units.`, m`From $(5, -2)$ to $(5, 6)$: $2 + 6 = 8$ units.`, m`Area: $6 \times 8 = 48$`, m`**Answer:** 48 square units`]
      },

      /* ------------------------------------------------------------------ *
       * 8 · Ordered pairs without a graph (Lesson 2-5)
       * ------------------------------------------------------------------ */
      {
        id: 's8-a', section: 's8', type: 'parts',
        prompt: m`Point $T$ is at $(2.5, -1.5)$. Point $U$ is in Quadrant III, 4 units from $T$, on the same horizontal line. What are the coordinates of $U$?`,
        parts: pair('-1.5', '-1.5'),
        hints: [m`Quadrant III has a negative $x$, so move **left**.`, m`On a horizontal line, the $y$ stays the same.`],
        steps: [m`Move 4 left: $x = 2.5 - 4 = -1.5$.`, m`$y$ stays $-1.5$.`, m`$(-1.5, -1.5)$ is in Quadrant III ✓.`, m`**Answer:** $(-1.5, -1.5)$`]
      },
      {
        id: 's8-b', section: 's8', type: 'mc',
        prompt: m`Point $K$ is at $(-3, -2.5)$. Which point is in Quadrant II **and** 6 units from $K$?`,
        options: [m`$(-3, 3.5)$`, m`$(3, -2.5)$`, m`$(-3, -8.5)$`, m`$(-9, -2.5)$`],
        correct: 0,
        hints: [m`Quadrant II has a negative $x$ and a positive $y$.`, m`Which move takes $K$ from below the $x$-axis to above it?`],
        steps: [
          m`6 up: $(-3, -2.5 + 6) = (-3, 3.5)$, Quadrant II ✓.`,
          m`6 right: $(3, -2.5)$, Quadrant IV. 6 down: $(-3, -8.5)$ and 6 left: $(-9, -2.5)$, Quadrant III.`,
          m`**Answer:** $(-3, 3.5)$`
        ]
      },
      {
        id: 's8-c', section: 's8', type: 'number',
        prompt: m`How many units apart are $(-2.5, 4)$ and $(3.5, 4)$?`,
        answer: '6', unit: 'units',
        hints: [m`The $y$'s match. Look at the $x$'s.`, m`Opposite signs: add the absolute values.`],
        steps: [m`$2.5 + 3.5 = 6$`, m`**Answer:** 6 units`]
      },

      /* ------------------------------------------------------------------ *
       * 9 · Reflections across the axes (Lesson 2-4)
       * ------------------------------------------------------------------ */
      {
        id: 's9-a', section: 's9', type: 'multi',
        prompt: m`The point $(3, -5)$ is reflected. Select **all** the true statements.`,
        options: [
          m`Across the $x$-axis, it goes to $(3, 5)$.`,
          m`Across the $y$-axis, it goes to $(-3, -5)$.`,
          m`Across the $y$-axis, it goes to $(3, 5)$.`,
          m`Across both axes, it goes to $(-3, 5)$.`,
          m`Across the $x$-axis, it goes to $(-3, -5)$.`
        ],
        correct: [0, 1, 3],
        hints: [m`Across the $x$-axis, the $y$-coordinate changes sign.`, m`Across the $y$-axis, the $x$-coordinate changes sign.`],
        steps: [
          m`$x$-axis: $(3, -5) \to (3, 5)$ ✓`,
          m`$y$-axis: $(3, -5) \to (-3, -5)$ ✓`,
          m`Both axes: both signs change, $(-3, 5)$ ✓`,
          m`**Answer:** the first, second, and fourth statements`
        ]
      },
      {
        id: 's9-b', section: 's9', type: 'parts',
        prompt: m`Reflect the point $(-6, 1.5)$ across the $x$-axis. What are the new coordinates?`,
        parts: pair('-6', '-1.5'),
        hints: [m`Across the $x$-axis, the point flips up or down.`, m`Keep $x$. Change the sign of $y$.`],
        steps: [m`$x$ stays $-6$.`, m`$y$: $1.5 \to -1.5$`, m`**Answer:** $(-6, -1.5)$`]
      },
      {
        id: 's9-c', section: 's9', type: 'mc',
        prompt: m`The point $(-3, -7)$ is reflected across the $y$-axis. Which quadrant is the new point in?`,
        options: ['Quadrant I', 'Quadrant II', 'Quadrant III', 'Quadrant IV'],
        correct: 3,
        hints: [m`Across the $y$-axis, the $x$-coordinate changes sign.`, m`The new point is $(3, -7)$.`],
        steps: [m`$(-3, -7) \to (3, -7)$`, m`Positive $x$, negative $y$: Quadrant IV.`, m`**Answer:** Quadrant IV`]
      },

      /* ------------------------------------------------------------------ *
       * 10 · Locate a point on a map (Lesson 2-5)
       * ------------------------------------------------------------------ */
      {
        id: 's10-a', section: 's10', type: 'parts',
        prompt: m`The map shows a park. A statue is 6 units to the **right** of the bench and 5 units **above** the fountain. What are the coordinates of the statue?`,
        image: img('map', 'Coordinate plane map with the Bench at (-4, 3) and the Fountain at (2, -2).'),
        parts: pair('2', '3'),
        hints: [m`The bench is at $(-4, 3)$ and the fountain is at $(2, -2)$.`, m`6 right of the bench keeps $y = 3$. 5 above the fountain keeps $x = 2$.`],
        steps: [
          m`6 right of the bench: $(-4 + 6, 3) = (2, 3)$`,
          m`5 above the fountain: $(2, -2 + 5) = (2, 3)$`,
          m`Both clues give the same point.`,
          m`**Answer:** $(2, 3)$`
        ]
      },
      {
        id: 's10-b', section: 's10', type: 'number',
        prompt: m`On the park map, the bench is at $(-4, 3)$. A gate is at $(-4, -5)$. Each unit is 1 yard. How many yards is it from the bench to the gate?`,
        image: img('map', 'Coordinate plane map with the Bench at (-4, 3) and the Fountain at (2, -2).'),
        answer: '8', unit: 'yards',
        hints: [m`The $x$'s match, so look at the $y$'s.`, m`3 and $-5$ are on opposite sides of 0.`],
        steps: [m`$\lvert 3\rvert + \lvert -5\rvert = 3 + 5 = 8$`, m`**Answer:** 8 yards`]
      },
      {
        id: 's10-c', section: 's10', type: 'multi',
        prompt: m`Ray stands at $(1, -3)$ on a map. Select **all** the places that are exactly 4 units from Ray along a grid line.`,
        options: [m`$(5, -3)$`, m`$(1, 1)$`, m`$(-3, -3)$`, m`$(4, 1)$`, m`$(1, -8)$`],
        correct: [0, 1, 2],
        hints: [m`Along a grid line, one coordinate stays the same.`, m`Move 4 right, 4 left, 4 up, or 4 down from $(1, -3)$.`],
        steps: [
          m`4 right: $(5, -3)$ ✓. 4 left: $(-3, -3)$ ✓. 4 up: $(1, 1)$ ✓.`,
          m`4 down would be $(1, -7)$, so $(1, -8)$ is 5 units away.`,
          m`$(4, 1)$ is not on a grid line through $(1, -3)$.`,
          m`**Answer:** $(5, -3)$, $(1, 1)$, and $(-3, -3)$`
        ]
      }
    ],

    /* ==================================================================== *
     * Twins: one like it, same skill, new numbers
     * ==================================================================== */
    twins: {
      's1-a': {
        type: 'number',
        prompt: m`A number is 12 units from 0, on the **positive** side. What is the opposite of the number?`,
        answer: '-12',
        hints: [m`The number is 12.`, m`Its opposite is on the other side of 0.`],
        steps: [m`The number is 12.`, m`The opposite of 12 is $-12$.`, m`**Answer:** $-12$`]
      },
      's1-b': {
        type: 'mc',
        prompt: m`Which two numbers are **both** $2\frac{1}{4}$ units from 0?`,
        options: [m`$0$ and $2\frac{1}{4}$`, m`$2\frac{1}{4}$ and $-2\frac{1}{4}$`, m`$2$ and $4$`, m`$-2\frac{1}{4}$ and $-4\frac{1}{2}$`],
        correct: 1,
        hints: [m`One is right of 0 and one is left of 0.`, m`They are opposites.`],
        steps: [m`$2\frac{1}{4}$ right of 0 is $2\frac{1}{4}$; left of 0 is $-2\frac{1}{4}$.`, m`**Answer:** $2\frac{1}{4}$ and $-2\frac{1}{4}$`]
      },
      's1-c': {
        type: 'number',
        prompt: m`Point $C$ is at $4.5$ on a number line. Point $D$ is at the opposite of $C$. How many units apart are $C$ and $D$?`,
        answer: '9', unit: 'units',
        hints: [m`$D$ is at $-4.5$.`, m`Each point is 4.5 units from 0.`],
        steps: [m`$D$ is at $-4.5$.`, m`$4.5 + 4.5 = 9$`, m`**Answer:** 9 units`]
      },
      's2-a': {
        type: 'number',
        prompt: m`On Monday it was 7 degrees below zero. On Tuesday it was 12 degrees below zero. Write an integer for the **warmer** temperature.`,
        answer: '-7', unit: '°',
        hints: [m`Below zero is negative.`, m`The warmer temperature is closer to 0 from below.`],
        steps: [m`The temperatures are $-7$ and $-12$.`, m`$-7$ is greater, so it is warmer.`, m`**Answer:** $-7$`]
      },
      's2-b': {
        type: 'mc',
        prompt: m`Which temperature is closest to $0^\circ$?`,
        table: { headers: ['City', 'Temperature (°F)'], rows: [['Akron', '−8'], ['Butte', '−3'], ['Chicago', '−11'], ['Duluth', '5']] },
        options: ['Akron', 'Butte', 'Chicago', 'Duluth'],
        correct: 1,
        hints: [m`Compare the absolute values.`, m`The smallest absolute value is closest to 0.`],
        steps: [m`Distances from 0: 8, 3, 11, 5.`, m`3 is the least.`, m`**Answer:** Butte`]
      },
      's2-c': {
        type: 'number',
        prompt: m`A hiker is 60 feet below sea level. She climbs up 25 feet. Write an integer for her new position.`,
        answer: '-35', unit: 'ft',
        hints: [m`Climbing up moves her closer to sea level.`, m`$60 - 25$ feet below sea level.`],
        steps: [m`$60 - 25 = 35$ feet below sea level.`, m`**Answer:** $-35$`]
      },
      's3-a': {
        type: 'mc',
        prompt: m`Use the number line. Which statement is **not** true?`,
        image: img('nl-ab-2', 'Number line from -4 to 4. Point a is at -1 and point b is at 3.'),
        options: [m`$a < 0$`, m`$\lvert a\rvert > \lvert b\rvert$`, m`$a < b$`, m`$\lvert a\rvert < \lvert b\rvert$`],
        correct: 1,
        hints: [m`Read the points: $a = -1$ and $b = 3$.`, m`$\lvert a\rvert = 1$ and $\lvert b\rvert = 3$.`],
        steps: [m`$\lvert a\rvert = 1$ and $\lvert b\rvert = 3$.`, m`$1 < 3$, so $\lvert a\rvert > \lvert b\rvert$ is **not** true.`, m`**Answer:** $\lvert a\rvert > \lvert b\rvert$`]
      },
      's3-b': {
        type: 'multi',
        prompt: m`Use the number line. Select **all** the true statements.`,
        image: img('nl-ab-2', 'Number line from -4 to 4. Point a is at -1 and point b is at 3.'),
        options: [m`$\lvert a\rvert = 1$`, m`$\lvert a\rvert = -1$`, m`$a > b$`, m`$a$ and $b$ are 4 units apart.`, m`$\lvert a\rvert > \lvert b\rvert$`],
        correct: [0, 3],
        hints: [m`$a = -1$ and $b = 3$.`, m`An absolute value is never negative.`],
        steps: [m`$\lvert a\rvert = 1$ ✓. $\;a < b$.`, m`$1 + 3 = 4$ units apart ✓.`, m`$1 < 3$, so $\lvert a\rvert > \lvert b\rvert$ is false.`, m`**Answer:** the first and fourth statements`]
      },
      's3-c': {
        type: 'number',
        prompt: m`What is $\lvert m\rvert$?`,
        image: img('nl-m-2', 'Number line from -4 to 1 with a tick mark every one half. Point m is halfway between -2 and -1.'),
        answer: '1.5',
        hints: [m`Each small space is $\frac{1}{2}$.`, m`$m$ is halfway between $-2$ and $-1$.`],
        steps: [m`$m = -1.5$`, m`$\lvert -1.5\rvert = 1.5$`, m`**Answer:** 1.5 (or $1\frac{1}{2}$)`]
      },
      's4-a': {
        type: 'number',
        prompt: m`Rectangle $PQRS$ has vertices $P(-6, 1)$, $Q(-1, 1)$, $R(-1, -6)$, and $S(-6, -6)$. What is its perimeter?`,
        image: img('rect-pqrs', 'Coordinate plane with rectangle PQRS: P at (-6, 1), Q at (-1, 1), R at (-1, -6), S at (-6, -6).'),
        answer: '24', unit: 'units',
        hints: [m`$PQ$: the $y$'s match. Both $x$'s are negative, so subtract their absolute values.`, m`$QR$: from 1 down to $-6$ crosses 0.`],
        steps: [m`$PQ$: $6 - 1 = 5$ units.`, m`$QR$: $1 + 6 = 7$ units.`, m`Perimeter: $5 + 7 + 5 + 7 = 24$`, m`**Answer:** 24 units`]
      },
      's4-b': {
        type: 'number',
        prompt: m`A square has vertices $(1, -4)$, $(1, 2)$, $(7, 2)$, and $(7, -4)$. What is its perimeter?`,
        answer: '24', unit: 'units',
        hints: [m`Find one side length.`, m`All 4 sides of a square are the same.`],
        steps: [m`From $(1, -4)$ to $(1, 2)$: $4 + 2 = 6$ units.`, m`Perimeter: $4 \times 6 = 24$`, m`**Answer:** 24 units`]
      },
      's4-c': {
        type: 'number',
        prompt: m`A rectangle has vertices $(-4.5, -2)$, $(1.5, -2)$, $(1.5, 2.5)$, and $(-4.5, 2.5)$. What is its perimeter?`,
        answer: '21', unit: 'units',
        hints: [m`Length: from $-4.5$ to $1.5$.`, m`Width: from $-2$ to $2.5$.`],
        steps: [m`Length: $4.5 + 1.5 = 6$`, m`Width: $2 + 2.5 = 4.5$`, m`Perimeter: $6 + 4.5 + 6 + 4.5 = 21$`, m`**Answer:** 21 units`]
      },
      's5-a': {
        type: 'mc',
        prompt: m`Order from **least** to **greatest**: $\;-2.5,\; \frac{9}{4},\; -\frac{1}{2},\; 0.6,\; -\frac{5}{4}$`,
        options: [
          m`$-\frac{1}{2},\; -\frac{5}{4},\; -2.5,\; 0.6,\; \frac{9}{4}$`,
          m`$-2.5,\; -\frac{5}{4},\; -\frac{1}{2},\; 0.6,\; \frac{9}{4}$`,
          m`$\frac{9}{4},\; 0.6,\; -\frac{1}{2},\; -\frac{5}{4},\; -2.5$`,
          m`$-2.5,\; -\frac{1}{2},\; -\frac{5}{4},\; 0.6,\; \frac{9}{4}$`
        ],
        correct: 1,
        hints: [m`$\frac{9}{4} = 2.25$, $\;-\frac{1}{2} = -0.5$, $\;-\frac{5}{4} = -1.25$`, m`The negative farthest from 0 is the least.`],
        steps: [m`Decimals: $-2.5,\; 2.25,\; -0.5,\; 0.6,\; -1.25$`, m`$-2.5 < -1.25 < -0.5 < 0.6 < 2.25$`, m`**Answer:** $-2.5,\; -\frac{5}{4},\; -\frac{1}{2},\; 0.6,\; \frac{9}{4}$`]
      },
      's5-b': {
        type: 'matrix',
        prompt: m`Compare each pair of numbers.`,
        columns: ['<', '>', '='],
        rows: [
          { label: m`$\frac{9}{3}$ ___ $3.1$`, correct: 0 },
          { label: m`$-0.4$ ___ $-\frac{2}{5}$`, correct: 2 },
          { label: m`$-2.25$ ___ $-2\frac{1}{5}$`, correct: 0 },
          { label: m`$-1$ ___ $-1.01$`, correct: 1 }
        ],
        hints: [m`Write each fraction as a decimal.`, m`For negatives, the one closer to 0 is greater.`],
        steps: [m`$\frac{9}{3} = 3 < 3.1$`, m`$-\frac{2}{5} = -0.4$, so $=$.`, m`$-2\frac{1}{5} = -2.2$, and $-2.25 < -2.2$.`, m`$-1$ is closer to 0, so $-1 > -1.01$.`]
      },
      's5-c': {
        type: 'mc',
        prompt: m`Which inequality is true?`,
        options: [m`$-\frac{2}{3} > -0.6$`, m`$-1.1 < -\frac{5}{4}$`, m`$\frac{7}{2} < 3.4$`, m`$-0.3 > -\frac{1}{2}$`],
        correct: 3,
        hints: [m`Change each fraction to a decimal.`, m`$-\frac{1}{2} = -0.5$`],
        steps: [m`$-0.666\ldots > -0.6$? No. $\;-1.1 < -1.25$? No.`, m`$3.5 < 3.4$? No.`, m`$-0.3 > -0.5$? Yes ✓`, m`**Answer:** $-0.3 > -\frac{1}{2}$`]
      },
      's6-a': {
        type: 'parts',
        prompt: m`Point $Q$ is in Quadrant III. It is 6 units from point $P$ and on the same vertical line as $P$. What are the coordinates of $Q$?`,
        image: img('pt-p-2', 'Coordinate plane with point P at (-4, 1).'),
        parts: pair('-4', '-5'),
        hints: [m`$P$ is at $(-4, 1)$. Quadrant III is below the $x$-axis.`, m`Move 6 units **down**. The $x$ stays $-4$.`],
        steps: [m`$P = (-4, 1)$.`, m`6 down: $y = 1 - 6 = -5$.`, m`**Answer:** $(-4, -5)$`]
      },
      's6-b': {
        type: 'mc',
        prompt: m`Which point is 7 units from point $S$ **and** in Quadrant IV?`,
        image: img('pt-s', 'Coordinate plane with point S at (3, 2).'),
        options: [m`$(-4, 2)$`, m`$(3, -5)$`, m`$(10, 2)$`, m`$(-3, -5)$`],
        correct: 1,
        hints: [m`$S$ is at $(3, 2)$. Quadrant IV is below the $x$-axis, to the right.`, m`Which move goes below the $x$-axis?`],
        steps: [m`7 down: $(3, 2 - 7) = (3, -5)$, Quadrant IV ✓.`, m`7 left: $(-4, 2)$, Quadrant II. 7 right: $(10, 2)$, Quadrant I.`, m`**Answer:** $(3, -5)$`]
      },
      's6-c': {
        type: 'number',
        prompt: m`How many units apart are $C(1, -6)$ and $D(1, 2.5)$?`,
        answer: '8.5', unit: 'units',
        hints: [m`The $x$'s match. Look at the $y$'s.`, m`Opposite signs: add the absolute values.`],
        steps: [m`$6 + 2.5 = 8.5$`, m`**Answer:** 8.5 units`]
      },
      's7-a': {
        type: 'parts',
        prompt: m`$P(-6, -1)$, $Q(1, -1)$, and $R(1, 5)$ are three vertices of rectangle $PQRS$. What are the coordinates of $S$?`,
        image: img('rect3-2', 'Coordinate plane with points P at (-6, -1), Q at (1, -1), and R at (1, 5).'),
        parts: pair('-6', '5'),
        hints: [m`$S$ is above $P$, so it has the same $x$ as $P$.`, m`$S$ is left of $R$, so it has the same $y$ as $R$.`],
        steps: [m`Same $x$ as $P$: $-6$.`, m`Same $y$ as $R$: 5.`, m`**Answer:** $S(-6, 5)$`]
      },
      's7-b': {
        type: 'parts',
        prompt: m`$(2.5, -1)$, $(-4, -1)$, and $(-4, 3.5)$ are three vertices of a rectangle. What are the coordinates of the fourth vertex?`,
        parts: pair('2.5', '3.5'),
        hints: [m`The fourth vertex lines up with $(2.5, -1)$ and with $(-4, 3.5)$.`, m`Take the $x$ from $(2.5, -1)$ and the $y$ from $(-4, 3.5)$.`],
        steps: [m`$x = 2.5$`, m`$y = 3.5$`, m`**Answer:** $(2.5, 3.5)$`]
      },
      's7-c': {
        type: 'number',
        prompt: m`Three vertices of a rectangle are $(-7, 1)$, $(-2, 1)$, and $(-2, -3)$. What is the **area** of the rectangle?`,
        answer: '20', unit: 'square units',
        hints: [m`Find the length and the width.`, m`Area = length $\times$ width.`],
        steps: [m`From $-7$ to $-2$: $7 - 2 = 5$ units.`, m`From 1 to $-3$: $1 + 3 = 4$ units.`, m`Area: $5 \times 4 = 20$`, m`**Answer:** 20 square units`]
      },
      's8-a': {
        type: 'parts',
        prompt: m`Point $V$ is at $(-0.5, 2.5)$. Point $W$ is in Quadrant III, 5 units from $V$, on the same vertical line. What are the coordinates of $W$?`,
        parts: pair('-0.5', '-2.5'),
        hints: [m`Quadrant III is below the $x$-axis, so move **down**.`, m`On a vertical line, the $x$ stays the same.`],
        steps: [m`5 down: $y = 2.5 - 5 = -2.5$.`, m`$x$ stays $-0.5$.`, m`**Answer:** $(-0.5, -2.5)$`]
      },
      's8-b': {
        type: 'mc',
        prompt: m`Point $L$ is at $(1.5, 3)$. Which point is in Quadrant IV **and** 5 units from $L$?`,
        options: [m`$(-3.5, 3)$`, m`$(1.5, 8)$`, m`$(1.5, -2)$`, m`$(6.5, 3)$`],
        correct: 2,
        hints: [m`Quadrant IV has a positive $x$ and a negative $y$.`, m`Which move goes below the $x$-axis?`],
        steps: [m`5 down: $(1.5, 3 - 5) = (1.5, -2)$, Quadrant IV ✓.`, m`The others are in Quadrant II or Quadrant I.`, m`**Answer:** $(1.5, -2)$`]
      },
      's8-c': {
        type: 'number',
        prompt: m`How many units apart are $(-1.5, -3.5)$ and $(-1.5, 2)$?`,
        answer: '5.5', unit: 'units',
        hints: [m`The $x$'s match. Look at the $y$'s.`, m`Opposite signs: add the absolute values.`],
        steps: [m`$3.5 + 2 = 5.5$`, m`**Answer:** 5.5 units`]
      },
      's9-a': {
        type: 'multi',
        prompt: m`The point $(-2, 4)$ is reflected. Select **all** the true statements.`,
        options: [
          m`Across the $x$-axis, it goes to $(-2, -4)$.`,
          m`Across the $y$-axis, it goes to $(2, 4)$.`,
          m`Across both axes, it goes to $(2, -4)$.`,
          m`Across the $x$-axis, it goes to $(2, 4)$.`,
          m`Across the $y$-axis, it goes to $(-2, -4)$.`
        ],
        correct: [0, 1, 2],
        hints: [m`Across the $x$-axis, $y$ changes sign.`, m`Across the $y$-axis, $x$ changes sign.`],
        steps: [m`$x$-axis: $(-2, -4)$ ✓. $\;y$-axis: $(2, 4)$ ✓.`, m`Both: $(2, -4)$ ✓.`, m`**Answer:** the first three statements`]
      },
      's9-b': {
        type: 'parts',
        prompt: m`Reflect the point $(4.5, -2)$ across the $y$-axis. What are the new coordinates?`,
        parts: pair('-4.5', '-2'),
        hints: [m`Across the $y$-axis, the point flips left or right.`, m`Change the sign of $x$. Keep $y$.`],
        steps: [m`$x$: $4.5 \to -4.5$`, m`$y$ stays $-2$.`, m`**Answer:** $(-4.5, -2)$`]
      },
      's9-c': {
        type: 'mc',
        prompt: m`The point $(5, -2)$ is reflected across the $x$-axis. Which quadrant is the new point in?`,
        options: ['Quadrant I', 'Quadrant II', 'Quadrant III', 'Quadrant IV'],
        correct: 0,
        hints: [m`Across the $x$-axis, the $y$-coordinate changes sign.`, m`The new point is $(5, 2)$.`],
        steps: [m`$(5, -2) \to (5, 2)$`, m`Both positive: Quadrant I.`, m`**Answer:** Quadrant I`]
      },
      's10-a': {
        type: 'parts',
        prompt: m`The map shows a farm. A flag is 5 units to the **left** of the tree and 7 units **above** the well. What are the coordinates of the flag?`,
        image: img('map-2', 'Coordinate plane map with the Tree at (3, 4) and the Well at (-2, -3).'),
        parts: pair('-2', '4'),
        hints: [m`The tree is at $(3, 4)$ and the well is at $(-2, -3)$.`, m`5 left of the tree keeps $y = 4$. 7 above the well keeps $x = -2$.`],
        steps: [m`5 left of the tree: $(3 - 5, 4) = (-2, 4)$`, m`7 above the well: $(-2, -3 + 7) = (-2, 4)$`, m`**Answer:** $(-2, 4)$`]
      },
      's10-b': {
        type: 'number',
        prompt: m`On the farm map, the tree is at $(3, 4)$. A shed is at $(-6, 4)$. Each unit is 1 meter. How many meters is it from the tree to the shed?`,
        image: img('map-2', 'Coordinate plane map with the Tree at (3, 4) and the Well at (-2, -3).'),
        answer: '9', unit: 'meters',
        hints: [m`The $y$'s match. Look at the $x$'s.`, m`Opposite signs: add the absolute values.`],
        steps: [m`$3 + 6 = 9$`, m`**Answer:** 9 meters`]
      },
      's10-c': {
        type: 'multi',
        prompt: m`Kim stands at $(-2, 2)$ on a map. Select **all** the places that are exactly 5 units from Kim along a grid line.`,
        options: [m`$(3, 2)$`, m`$(-2, -3)$`, m`$(-7, 2)$`, m`$(1, 6)$`, m`$(-2, 8)$`],
        correct: [0, 1, 2],
        hints: [m`Along a grid line, one coordinate stays the same.`, m`Move 5 right, left, up, or down from $(-2, 2)$.`],
        steps: [m`5 right: $(3, 2)$ ✓. 5 down: $(-2, -3)$ ✓. 5 left: $(-7, 2)$ ✓.`, m`5 up is $(-2, 7)$, so $(-2, 8)$ is 6 away. $(1, 6)$ is not on a grid line through Kim.`, m`**Answer:** $(3, 2)$, $(-2, -3)$, and $(-7, 2)$`]
      }
    }
  });
})();
