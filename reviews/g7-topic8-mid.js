/*
 * Grade 7 · Topic 8 Mid-Topic Quiz Review — Angles, Scale Drawings, and Circles (Lessons 8-1 to 8-5)
 *
 * The sections follow the question types on the Topic 8 Mid-Topic Checkpoint, in order,
 * with one extra skill (complementary and supplementary angles) that the angle questions depend on.
 * The problems are new or come from Lessons 8-1 to 8-5 (not from the checkpoint itself).
 * Figures are pictures in assets/img/g7-topic8-mid/ (made by a small script, so they are exact).
 *
 * Text rules:  $...$ is math,  \$ is a dollar sign,  **bold**,  a blank line starts a new paragraph.
 */
(function () {
  var m = String.raw;
  var img = function (name, alt) { return { src: 'assets/img/g7-topic8-mid/' + name + '.svg', alt: alt }; };

  WDMS.registerReview({
    id: 'g7-topic8-mid',
    grade: 7,
    assessment: 'quiz',
    learning: true,
    title: 'Topic 8 Mid-Topic Quiz Review',
    subtitle: 'Angles, Scale Drawings, and Circles',

    sections: [
      { id: 's1', title: 'Adjacent and vertical angles', lesson: '8-4', blurb: 'Name angle pairs and use them to find a measure.' },
      { id: 's2', title: 'Scale drawings', lesson: '8-1', blurb: 'Use a scale to find actual lengths, drawing lengths, and areas.' },
      { id: 's3', title: 'Complementary and supplementary angles', lesson: '8-4', blurb: 'Two angles that add to 90° or to 180°.' },
      { id: 's4', title: 'Find the unknown angle', lesson: '8-4', blurb: 'Write an equation from an angle relationship and solve it.' },
      { id: 's5', title: 'Circumference', lesson: '8-5', blurb: 'The distance around a circle: C = πd = 2πr.' },
      { id: 's6', title: 'Triangles and quadrilaterals', lesson: '8-2 and 8-3', blurb: 'When can you draw a shape, and how many can you draw?' }
    ],

    problems: [
      /* ------------------------------------------------------------------ *
       * 1 · Adjacent and vertical angles (Lesson 8-4)
       * ------------------------------------------------------------------ */
      {
        id: 's1-a', section: 's1', type: 'mc',
        prompt: m`Lines $PR$ and $QS$ meet at point $O$. Which angle is vertical to $\angle POQ$?`,
        image: img('cross-pqrs', 'Two lines cross at point O. One line goes through P and R, the other through Q and S.'),
        options: [m`$\angle ROS$`, m`$\angle QOR$`, m`$\angle SOP$`, m`$\angle POR$`],
        correct: 0,
        hints: [
          m`Vertical angles are **across** from each other where two lines cross.`,
          m`$\angle POQ$ is made by rays $OP$ and $OQ$. Use the two **other** rays.`
        ],
        steps: [
          m`$\angle POQ$ uses rays $OP$ and $OQ$.`,
          m`The angle across from it uses the opposite rays, $OR$ and $OS$.`,
          m`**Answer:** $\angle ROS$`
        ]
      },
      {
        id: 's1-b', section: 's1', type: 'multi',
        prompt: m`Lines $PR$ and $QS$ meet at point $O$. Select **all** the pairs of **adjacent** angles.`,
        image: img('cross-pqrs', 'Two lines cross at point O. One line goes through P and R, the other through Q and S.'),
        options: [m`$\angle POQ$ and $\angle QOR$`, m`$\angle QOR$ and $\angle ROS$`, m`$\angle POQ$ and $\angle ROS$`, m`$\angle SOP$ and $\angle QOR$`, m`$\angle ROS$ and $\angle SOP$`],
        correct: [0, 1, 4],
        hints: [
          m`Adjacent angles share a vertex **and** a side, and they do not overlap.`,
          m`Two angles across from each other share only the vertex. They are vertical, not adjacent.`
        ],
        steps: [
          m`$\angle POQ$ and $\angle QOR$ share side $OQ$: adjacent.`,
          m`$\angle QOR$ and $\angle ROS$ share side $OR$; $\angle ROS$ and $\angle SOP$ share side $OS$: adjacent.`,
          m`$\angle POQ$ and $\angle ROS$, and $\angle SOP$ and $\angle QOR$, are across from each other: vertical, not adjacent.`
        ]
      },
      {
        id: 's1-c', section: 's1', type: 'parts',
        prompt: m`Lines $AC$ and $BD$ meet at point $E$. $m\angle BEC = 65^\circ$.`,
        image: img('cross-abcd', 'Two lines cross at point E. Line AC and line BD. The angle BEC is marked 65 degrees.'),
        parts: [
          { label: 'A', prompt: m`Find $m\angle AED$.`, type: 'number', answer: '65', unit: '°' },
          { label: 'B', prompt: m`Find $m\angle AEB$.`, type: 'number', answer: '115', unit: '°' }
        ],
        hints: [
          m`$\angle AED$ is across from $\angle BEC$. Vertical angles are equal.`,
          m`$\angle AEB$ and $\angle BEC$ together make the straight line $AC$, so they add to $180^\circ$.`
        ],
        steps: [
          m`$\angle AED$ and $\angle BEC$ are vertical angles, so $m\angle AED = 65^\circ$.`,
          m`$\angle AEB$ and $\angle BEC$ are supplementary: $m\angle AEB = 180^\circ - 65^\circ = 115^\circ$.`
        ]
      },
      {
        id: 's1-d', section: 's1', type: 'mc',
        prompt: m`Which statement about vertical angles and adjacent angles is true?`,
        options: [
          'Vertical angles are across from each other and always have equal measures. Adjacent angles share a vertex and a side, and their measures can be different.',
          'Vertical angles always add up to 180°.',
          'Adjacent angles always have equal measures.',
          'Vertical angles share a side, but adjacent angles do not.'
        ],
        correct: 0,
        hints: [
          m`Both kinds of pairs share a vertex. Which kind also shares a side?`,
          m`Think of two crossing lines: the angles across from each other look the same size.`
        ],
        steps: [
          m`Vertical angles are formed by two crossing lines and sit across from each other. They are always equal.`,
          m`Adjacent angles are side by side: same vertex, one shared side. Their sizes can be anything.`,
          m`**Answer:** the first statement.`
        ]
      },
      {
        id: 's1-e', section: 's1', type: 'number',
        prompt: m`$\angle 1$ and $\angle 2$ are adjacent. Together they form $\angle ABC$, which measures $95^\circ$. If $m\angle 1 = 38^\circ$, what is $m\angle 2$?`,
        answer: '57', unit: '°',
        hints: [
          m`The two adjacent angles add up to the whole angle.`,
          m`$38 + m\angle 2 = 95$`
        ],
        steps: [
          m`$m\angle 1 + m\angle 2 = m\angle ABC$`,
          m`$38 + m\angle 2 = 95$, so $m\angle 2 = 95 - 38 = 57$`,
          m`**Answer:** $57^\circ$`
        ]
      },

      /* ------------------------------------------------------------------ *
       * 2 · Scale drawings (Lesson 8-1)
       * ------------------------------------------------------------------ */
      {
        id: 's2-a', section: 's2', type: 'number',
        prompt: m`A map uses the scale 1 inch = 40 miles. Two towns are 3.5 inches apart on the map. What is the actual distance between the towns?`,
        answer: '140', unit: 'miles',
        hints: [
          m`Each inch on the map stands for 40 miles.`,
          m`Multiply the map distance by 40.`
        ],
        steps: [
          m`1 inch stands for 40 miles, so 3.5 inches stand for $3.5 \times 40$ miles.`,
          m`$3.5 \times 40 = 140$`,
          m`**Answer:** 140 miles`
        ]
      },
      {
        id: 's2-b', section: 's2', type: 'number',
        prompt: m`On a scale drawing, a 15-foot wall is 2.5 inches long. Another wall is 4 inches long on the drawing. How long is the actual wall?`,
        answer: '24', unit: 'feet',
        hints: [
          m`First find how many feet 1 inch stands for: $15 \div 2.5$.`,
          m`Then multiply by 4 inches.`
        ],
        steps: [
          m`Scale: $15 \div 2.5 = 6$, so 1 inch = 6 feet.`,
          m`$4 \times 6 = 24$`,
          m`**Answer:** 24 feet`
        ]
      },
      {
        id: 's2-c', section: 's2', type: 'number',
        prompt: m`A drawing of a park uses the scale 2 cm = 5 m. The pool in the park is 30 m long. How long is the pool on the drawing?`,
        answer: '12', unit: 'cm',
        hints: [
          m`How many groups of 5 m are in 30 m?`,
          m`Each group of 5 m is 2 cm on the drawing.`
        ],
        steps: [
          m`$30 \div 5 = 6$ groups of 5 m`,
          m`$6 \times 2 = 12$ cm`,
          m`**Answer:** 12 cm`
        ]
      },
      {
        id: 's2-d', section: 's2', type: 'parts',
        prompt: m`A scale drawing of a rectangular room is 5 inches long and 3.5 inches wide. The scale is 1 inch = 4 feet.`,
        parts: [
          { label: 'A', prompt: 'Actual length of the room', type: 'number', answer: '20', unit: 'ft' },
          { label: 'B', prompt: 'Actual width of the room', type: 'number', answer: '14', unit: 'ft' },
          { label: 'C', prompt: 'Actual area of the floor', type: 'number', answer: '280', unit: 'sq ft' }
        ],
        hints: [
          m`Change each drawing length to feet first: multiply by 4.`,
          m`Then find the area with the **actual** lengths: length $\times$ width.`
        ],
        steps: [
          m`Length: $5 \times 4 = 20$ ft. Width: $3.5 \times 4 = 14$ ft.`,
          m`Area: $20 \times 14 = 280$ square feet`,
          m`**Watch out:** do not find the drawing's area ($5 \times 3.5$) and multiply by 4. Area grows by $4 \times 4 = 16$.`
        ]
      },
      {
        id: 's2-e', section: 's2', type: 'number',
        prompt: m`A blueprint uses the scale 1 in. = 3 ft. A deck is 10 inches long on the blueprint. A new blueprint shows the same deck as 6 inches long. Complete the new scale: 1 in. = ? ft`,
        answer: '5', unit: 'ft',
        hints: [
          m`First find the actual length of the deck with the old scale.`,
          m`Then share that actual length over 6 inches.`
        ],
        steps: [
          m`Actual deck: $10 \times 3 = 30$ ft`,
          m`New scale: $30 \div 6 = 5$, so 1 in. = 5 ft`,
          m`**Answer:** 5 ft`
        ]
      },

      /* ------------------------------------------------------------------ *
       * 3 · Complementary and supplementary angles (Lesson 8-4)
       * ------------------------------------------------------------------ */
      {
        id: 's3-a', section: 's3', type: 'number',
        prompt: m`What is the measure of the complement of a $27^\circ$ angle?`,
        answer: '63', unit: '°',
        hints: [
          m`Complementary angles add up to $90^\circ$.`,
          m`$27 + x = 90$`
        ],
        steps: [
          m`$x + 27 = 90$`,
          m`$x = 90 - 27 = 63$`,
          m`**Answer:** $63^\circ$`
        ]
      },
      {
        id: 's3-b', section: 's3', type: 'number',
        prompt: m`What is the measure of the supplement of a $112.5^\circ$ angle?`,
        answer: '67.5', unit: '°',
        hints: [
          m`Supplementary angles add up to $180^\circ$.`,
          m`$112.5 + x = 180$`
        ],
        steps: [
          m`$x + 112.5 = 180$`,
          m`$x = 180 - 112.5 = 67.5$`,
          m`**Answer:** $67.5^\circ$`
        ]
      },
      {
        id: 's3-c', section: 's3', type: 'number',
        prompt: m`The two angles form a right angle. Find $x$.`,
        image: img('comp-34', 'A right angle is split by a ray into two angles: x degrees and 34 degrees.'),
        answer: '56',
        hints: [
          m`The square mark means the whole angle is $90^\circ$.`,
          m`$x + 34 = 90$`
        ],
        steps: [
          m`The angles are complementary: $x + 34 = 90$`,
          m`$x = 90 - 34 = 56$`,
          m`**Answer:** $x = 56$`
        ]
      },
      {
        id: 's3-d', section: 's3', type: 'number',
        prompt: m`The two angles are on a straight line. Find $x$.`,
        image: img('supp-128', 'A straight line with a ray from a point on it. The angles are 128 degrees and x degrees.'),
        answer: '52',
        hints: [
          m`Angles that make a straight line add up to $180^\circ$.`,
          m`$x + 128 = 180$`
        ],
        steps: [
          m`The angles are supplementary: $x + 128 = 180$`,
          m`$x = 180 - 128 = 52$`,
          m`**Answer:** $x = 52$`
        ]
      },
      {
        id: 's3-e', section: 's3', type: 'number',
        prompt: m`$\angle A$ and $\angle B$ are supplementary. The measure of $\angle A$ is 3 times the measure of $\angle B$. What is $m\angle B$?`,
        answer: '45', unit: '°',
        hints: [
          m`Let $m\angle B = x$. Then $m\angle A = 3x$.`,
          m`$3x + x = 180$`
        ],
        steps: [
          m`$x + 3x = 180$, so $4x = 180$`,
          m`$x = 45$, so $m\angle B = 45^\circ$ and $m\angle A = 135^\circ$`,
          m`**Check:** $45 + 135 = 180$ ✓`
        ]
      },

      /* ------------------------------------------------------------------ *
       * 4 · Find the unknown angle (Lesson 8-4)
       * ------------------------------------------------------------------ */
      {
        id: 's4-a', section: 's4', type: 'number',
        prompt: m`The two angles are supplementary. Find the value of $x$.`,
        image: img('x-supp-a', 'A straight line with a ray. The angles are (3x) degrees and 54 degrees.'),
        answer: '42',
        hints: [
          m`Write an equation: the two angles add to $180^\circ$.`,
          m`$3x + 54 = 180$`
        ],
        steps: [
          m`$3x + 54 = 180$`,
          m`$3x = 126$`,
          m`$x = 42$`,
          m`**Check:** $3(42) + 54 = 126 + 54 = 180$ ✓`
        ]
      },
      {
        id: 's4-b', section: 's4', type: 'number',
        prompt: m`Two lines cross. Find the value of $x$.`,
        image: img('x-vert-a', 'Two lines cross. Two vertical angles are marked (4x + 10) degrees and 70 degrees.'),
        answer: '15',
        hints: [
          m`The two marked angles are across from each other. Vertical angles are equal.`,
          m`$4x + 10 = 70$`
        ],
        steps: [
          m`Vertical angles are equal: $4x + 10 = 70$`,
          m`$4x = 60$`,
          m`$x = 15$`,
          m`**Check:** $4(15) + 10 = 70$ ✓`
        ]
      },
      {
        id: 's4-c', section: 's4', type: 'number',
        prompt: m`The two angles form a right angle. Find the value of $x$.`,
        image: img('x-comp-a', 'A right angle split into two angles: 40 degrees and (x + 12) degrees.'),
        answer: '38',
        hints: [
          m`The angles are complementary, so they add to $90^\circ$.`,
          m`$(x + 12) + 40 = 90$`
        ],
        steps: [
          m`$x + 12 + 40 = 90$`,
          m`$x + 52 = 90$`,
          m`$x = 38$`
        ]
      },
      {
        id: 's4-d', section: 's4', type: 'number',
        prompt: m`Three angles together make a straight line. Find the value of $x$.`,
        image: img('x-three-a', 'A straight line with two rays from one point, making three angles: 35 degrees, (2x) degrees, and 85 degrees.'),
        answer: '30',
        hints: [
          m`All three angles together make a straight angle: $180^\circ$.`,
          m`$35 + 2x + 85 = 180$`
        ],
        steps: [
          m`$35 + 2x + 85 = 180$`,
          m`$2x + 120 = 180$, so $2x = 60$`,
          m`$x = 30$`
        ]
      },
      {
        id: 's4-e', section: 's4', type: 'parts',
        prompt: m`Two lines cross. $m\angle 1 = (5x - 10)^\circ$, and the angle across from $\angle 1$ measures $115^\circ$.`,
        image: img('x-lines-a', 'Two lines cross. Angle 1 is across from an angle of 115 degrees. Angle 2 is between them.'),
        parts: [
          { label: 'A', prompt: m`Find $x$.`, type: 'number', answer: '25' },
          { label: 'B', prompt: m`Find $m\angle 2$.`, type: 'number', answer: '65', unit: '°' }
        ],
        hints: [
          m`$\angle 1$ and the $115^\circ$ angle are vertical, so they are equal.`,
          m`$\angle 2$ and the $115^\circ$ angle make a straight line.`
        ],
        steps: [
          m`$5x - 10 = 115$, so $5x = 125$ and $x = 25$`,
          m`$m\angle 2 = 180 - 115 = 65^\circ$`
        ]
      },

      /* ------------------------------------------------------------------ *
       * 5 · Circumference (Lesson 8-5)
       * ------------------------------------------------------------------ */
      {
        id: 's5-a', section: 's5', type: 'number',
        prompt: m`Find the circumference of the circle. Use 3.14 for $\pi$.`,
        image: img('circle-d12', 'A circle with a diameter of 12 centimeters.'),
        answer: '37.68', unit: 'cm',
        hints: [
          m`The 12 cm segment goes all the way across: it is the diameter.`,
          m`$C = \pi d$`
        ],
        steps: [
          m`$C = \pi d$`,
          m`$C \approx 3.14 \times 12 = 37.68$`,
          m`**Answer:** about 37.68 cm`
        ]
      },
      {
        id: 's5-b', section: 's5', type: 'number',
        prompt: m`Find the circumference of the circle **in terms of** $\pi$. Type the number that goes in front of $\pi$.`,
        image: img('circle-r9', 'A circle with a radius of 9 inches.'),
        answer: '18', unit: 'π in.',
        hints: [
          m`The 9 in. segment goes from the center to the edge: it is the radius.`,
          m`$C = 2\pi r$`
        ],
        steps: [
          m`$C = 2\pi r = 2 \times 9 \times \pi$`,
          m`$C = 18\pi$ in.`
        ]
      },
      {
        id: 's5-c', section: 's5', type: 'number',
        prompt: m`The circumference of a round table is 50.24 feet. What is its diameter? Use 3.14 for $\pi$.`,
        answer: '16', unit: 'ft',
        hints: [
          m`$C = \pi d$, so $d = C \div \pi$.`,
          m`$50.24 \div 3.14$`
        ],
        steps: [
          m`$50.24 = 3.14d$`,
          m`$d = 50.24 \div 3.14 = 16$`,
          m`**Answer:** 16 ft`
        ]
      },
      {
        id: 's5-d', section: 's5', type: 'mc',
        prompt: m`The radius of Circle B is 3 times the radius of Circle A. How does the circumference of Circle B compare to the circumference of Circle A?`,
        options: ['It is 3 times as long.', 'It is 6 times as long.', 'It is 9 times as long.', 'It is the same.'],
        correct: 0,
        hints: [
          m`Try numbers: let Circle A have radius 1 and Circle B have radius 3.`,
          m`$C = 2\pi r$. What happens to $C$ when $r$ is multiplied by 3?`
        ],
        steps: [
          m`Circle A: $C = 2\pi(1) = 2\pi$. $\;$ Circle B: $C = 2\pi(3) = 6\pi$.`,
          m`$6\pi \div 2\pi = 3$`,
          m`**Answer:** It is 3 times as long. (Circumference grows the same way the radius does.)`
        ]
      },
      {
        id: 's5-e', section: 's5', type: 'number',
        prompt: m`A wheel has a diameter of 28 inches. How far does it roll in 5 full turns? Use $\frac{22}{7}$ for $\pi$.`,
        answer: '440', unit: 'inches',
        hints: [
          m`One full turn rolls the wheel one circumference.`,
          m`$C = \pi d = \frac{22}{7} \times 28$`
        ],
        steps: [
          m`One turn: $C = \frac{22}{7} \times 28 = 88$ inches`,
          m`5 turns: $5 \times 88 = 440$ inches`,
          m`**Answer:** 440 inches`
        ]
      },

      /* ------------------------------------------------------------------ *
       * 6 · Triangles and quadrilaterals (Lessons 8-2 and 8-3)
       * ------------------------------------------------------------------ */
      {
        id: 's6-a', section: 's6', type: 'mc',
        prompt: m`Which set of side lengths can form a triangle?`,
        options: ['4 cm, 6 cm, 9 cm', '3 cm, 5 cm, 9 cm', '2 cm, 2 cm, 5 cm', '6 cm, 6 cm, 12 cm'],
        correct: 0,
        hints: [
          m`The two shorter sides must add to **more** than the longest side.`,
          m`Check each set: is (short + short) $>$ long?`
        ],
        steps: [
          m`$4 + 6 = 10 > 9$ ✓ (a triangle)`,
          m`$3 + 5 = 8 < 9$, $\;2 + 2 = 4 < 5$, $\;6 + 6 = 12$ is not more than 12: no triangle.`,
          m`**Answer:** 4 cm, 6 cm, 9 cm`
        ]
      },
      {
        id: 's6-b', section: 's6', type: 'mc',
        prompt: m`A triangle has angles of $50^\circ$ and $60^\circ$, and the side between them is 4 cm long. How many different triangles can be drawn?`,
        options: ['Exactly one', 'More than one', 'None'],
        correct: 0,
        hints: [
          m`Two angles and the side **between** them fix the triangle.`,
          m`Draw the 4 cm side. The two angles fix where the other sides go, so they can only meet at one point.`
        ],
        steps: [
          m`Draw the 4 cm side, then a $50^\circ$ angle at one end and a $60^\circ$ angle at the other.`,
          m`The two new sides can meet at only one point.`,
          m`**Answer:** exactly one triangle`
        ]
      },
      {
        id: 's6-c', section: 's6', type: 'multi',
        prompt: m`Select **all** the sets of conditions that make **exactly one** triangle.`,
        options: [
          'Side lengths 6 cm, 8 cm, and 10 cm',
          'Angles 40°, 60°, and 80°',
          'Sides of 4 in. and 9 in. with a 45° angle between them',
          'Angles of 30° and 70° with a 6 m side between them',
          'Side lengths 2 ft, 3 ft, and 6 ft'
        ],
        correct: [0, 2, 3],
        hints: [
          m`Three sides, two sides and the angle between them, or two angles and the side between them each give one triangle.`,
          m`Three angles fix the **shape** but not the **size**. Also check that side lengths can form a triangle at all.`
        ],
        steps: [
          m`6, 8, 10: $6 + 8 > 10$, so exactly one triangle.`,
          m`Sides and the angle between them, or angles and the side between them: exactly one triangle each.`,
          m`$40^\circ, 60^\circ, 80^\circ$: many triangles (same shape, any size). $\;$ 2, 3, 6: $2 + 3 < 6$, so none.`
        ]
      },
      {
        id: 's6-d', section: 's6', type: 'mc',
        prompt: m`A quadrilateral has four sides that are each 5 cm long and no right angles. What is the most specific name for it?`,
        options: ['Rhombus', 'Square', 'Rectangle', 'Trapezoid'],
        correct: 0,
        hints: [
          m`Four equal sides: a rhombus or a square.`,
          m`A square needs right angles.`
        ],
        steps: [
          m`All four sides are equal, so it is a rhombus or a square.`,
          m`It has no right angles, so it is not a square.`,
          m`**Answer:** rhombus`
        ]
      },
      {
        id: 's6-e', section: 's6', type: 'mc',
        prompt: m`Can you draw a triangle with angles of $50^\circ$, $60^\circ$, and $80^\circ$?`,
        options: ['No. The angles add up to 190°, but a triangle\'s angles must add up to 180°.', 'Yes, exactly one triangle.', 'Yes, many triangles of different sizes.'],
        correct: 0,
        hints: [
          m`Add the three angles.`,
          m`The angles of every triangle add up to $180^\circ$.`
        ],
        steps: [
          m`$50 + 60 + 80 = 190$`,
          m`$190 \ne 180$, so no triangle can have these angles.`,
          m`**Answer:** No`
        ]
      }
    ],

    /* A second problem of the same kind for each problem above ("Try a similar one"). */
    twins: {
      's1-a': {
        type: 'mc',
        prompt: m`Lines $JL$ and $KM$ meet at point $O$. Which angle is vertical to $\angle KOL$?`,
        image: img('cross-jklm', 'Two lines cross at point O. One line goes through J and L, the other through K and M.'),
        options: [m`$\angle JOK$`, m`$\angle LOM$`, m`$\angle MOJ$`, m`$\angle KOM$`],
        correct: 2,
        hints: [m`Vertical angles are across from each other.`, m`$\angle KOL$ uses rays $OK$ and $OL$. Use the opposite rays.`],
        steps: [m`The rays opposite $OK$ and $OL$ are $OM$ and $OJ$.`, m`**Answer:** $\angle MOJ$`]
      },
      's1-b': {
        type: 'multi',
        prompt: m`Lines $JL$ and $KM$ meet at point $O$. Select **all** the pairs of **vertical** angles.`,
        image: img('cross-jklm', 'Two lines cross at point O. One line goes through J and L, the other through K and M.'),
        options: [m`$\angle JOK$ and $\angle LOM$`, m`$\angle KOL$ and $\angle MOJ$`, m`$\angle JOK$ and $\angle KOL$`, m`$\angle LOM$ and $\angle MOJ$`],
        correct: [0, 1],
        hints: [m`Vertical angles share only the vertex and sit across from each other.`, m`Pairs that share a side are adjacent, not vertical.`],
        steps: [m`$\angle JOK$ is across from $\angle LOM$, and $\angle KOL$ is across from $\angle MOJ$.`, m`The other two pairs share a side, so they are adjacent.`]
      },
      's1-c': {
        type: 'parts',
        prompt: m`Lines $FH$ and $GK$ meet at point $O$. $m\angle GOH = 52^\circ$.`,
        image: img('cross-fghk', 'Two lines cross at point O. Line FH and line GK. The angle GOH is marked 52 degrees.'),
        parts: [
          { label: 'A', prompt: m`Find $m\angle FOK$.`, type: 'number', answer: '52', unit: '°' },
          { label: 'B', prompt: m`Find $m\angle FOG$.`, type: 'number', answer: '128', unit: '°' }
        ],
        hints: [m`$\angle FOK$ is across from $\angle GOH$.`, m`$\angle FOG$ and $\angle GOH$ make a straight line.`],
        steps: [m`Vertical angles: $m\angle FOK = 52^\circ$`, m`Supplementary: $m\angle FOG = 180 - 52 = 128^\circ$`]
      },
      's1-d': {
        type: 'mc',
        prompt: m`$\angle 1$ and $\angle 2$ share a vertex and a side, and they do not overlap. What kind of angles are they?`,
        options: ['Adjacent angles', 'Vertical angles', 'Complementary angles', 'Supplementary angles'],
        correct: 0,
        hints: [m`Which word means "next to each other"?`, m`Complementary and supplementary describe the **sum** of the measures, which you were not told.`],
        steps: [m`Sharing a vertex and a side, with no overlap, is the definition of adjacent angles.`, m`**Answer:** adjacent angles`]
      },
      's1-e': {
        type: 'number',
        prompt: m`$\angle 3$ and $\angle 4$ are adjacent. Together they form $\angle PQR$, which measures $132^\circ$. If $m\angle 3 = 84^\circ$, what is $m\angle 4$?`,
        answer: '48', unit: '°',
        hints: [m`The two parts add up to the whole angle.`, m`$84 + m\angle 4 = 132$`],
        steps: [m`$m\angle 4 = 132 - 84$`, m`**Answer:** $48^\circ$`]
      },
      's2-a': {
        type: 'number',
        prompt: m`A map uses the scale 1 cm = 25 km. Two lakes are 6.4 cm apart on the map. What is the actual distance?`,
        answer: '160', unit: 'km',
        hints: [m`Each centimeter stands for 25 km.`, m`$6.4 \times 25$`],
        steps: [m`$6.4 \times 25 = 160$`, m`**Answer:** 160 km`]
      },
      's2-b': {
        type: 'number',
        prompt: m`On a scale drawing, a 20-meter fence is 8 cm long. A second fence is 5 cm long on the drawing. How long is the actual second fence?`,
        answer: '12.5', unit: 'm',
        hints: [m`Find how many meters 1 cm stands for: $20 \div 8$.`, m`Multiply by 5.`],
        steps: [m`$20 \div 8 = 2.5$, so 1 cm = 2.5 m`, m`$5 \times 2.5 = 12.5$ m`]
      },
      's2-c': {
        type: 'number',
        prompt: m`A floor plan uses the scale 3 in. = 8 ft. A room is 32 ft long. How long is the room on the floor plan?`,
        answer: '12', unit: 'in.',
        hints: [m`How many groups of 8 ft are in 32 ft?`, m`Each group of 8 ft is 3 inches.`],
        steps: [m`$32 \div 8 = 4$ groups`, m`$4 \times 3 = 12$ inches`]
      },
      's2-d': {
        type: 'parts',
        prompt: m`A scale drawing of a rectangular yard is 6 cm long and 4.5 cm wide. The scale is 1 cm = 3 m.`,
        parts: [
          { label: 'A', prompt: 'Actual length', type: 'number', answer: '18', unit: 'm' },
          { label: 'B', prompt: 'Actual width', type: 'number', answer: '13.5', unit: 'm' },
          { label: 'C', prompt: 'Actual area', type: 'number', answer: '243', unit: 'sq m' }
        ],
        hints: [m`Multiply each drawing length by 3.`, m`Use the actual lengths to find the area.`],
        steps: [m`$6 \times 3 = 18$ m and $4.5 \times 3 = 13.5$ m`, m`Area: $18 \times 13.5 = 243$ square meters`]
      },
      's2-e': {
        type: 'number',
        prompt: m`A drawing uses the scale 1 cm = 4 m. A garden is 9 cm long on the drawing. A new drawing shows the same garden as 12 cm long. Complete the new scale: 1 cm = ? m`,
        answer: '3', unit: 'm',
        hints: [m`Find the actual length first: $9 \times 4$.`, m`Then divide the actual length by 12.`],
        steps: [m`Actual garden: $9 \times 4 = 36$ m`, m`New scale: $36 \div 12 = 3$, so 1 cm = 3 m`]
      },
      's3-a': {
        type: 'number',
        prompt: m`What is the measure of the complement of a $41.5^\circ$ angle?`,
        answer: '48.5', unit: '°',
        hints: [m`Complementary angles add up to $90^\circ$.`, m`$90 - 41.5$`],
        steps: [m`$x + 41.5 = 90$`, m`$x = 48.5$, so the complement is $48.5^\circ$`]
      },
      's3-b': {
        type: 'number',
        prompt: m`What is the measure of the supplement of a $76^\circ$ angle?`,
        answer: '104', unit: '°',
        hints: [m`Supplementary angles add up to $180^\circ$.`, m`$180 - 76$`],
        steps: [m`$x + 76 = 180$`, m`$x = 104$, so the supplement is $104^\circ$`]
      },
      's3-c': {
        type: 'number',
        prompt: m`The two angles form a right angle. Find $x$.`,
        image: img('comp-19', 'A right angle is split by a ray into two angles: x degrees and 19 degrees.'),
        answer: '71',
        hints: [m`The whole angle is $90^\circ$.`, m`$x + 19 = 90$`],
        steps: [m`$x + 19 = 90$`, m`$x = 71$`]
      },
      's3-d': {
        type: 'number',
        prompt: m`The two angles are on a straight line. Find $x$.`,
        image: img('supp-143', 'A straight line with a ray from a point on it. The angles are 143 degrees and x degrees.'),
        answer: '37',
        hints: [m`The angles add up to $180^\circ$.`, m`$x + 143 = 180$`],
        steps: [m`$x + 143 = 180$`, m`$x = 37$`]
      },
      's3-e': {
        type: 'number',
        prompt: m`$\angle C$ and $\angle D$ are supplementary. The measure of $\angle C$ is 5 times the measure of $\angle D$. What is $m\angle D$?`,
        answer: '30', unit: '°',
        hints: [m`Let $m\angle D = x$, so $m\angle C = 5x$.`, m`$5x + x = 180$`],
        steps: [m`$6x = 180$`, m`$x = 30$, so $m\angle D = 30^\circ$ (and $m\angle C = 150^\circ$)`]
      },
      's4-a': {
        type: 'number',
        prompt: m`The two angles are supplementary. Find the value of $x$.`,
        image: img('x-supp-b', 'A straight line with a ray. The angles are (4x) degrees and 40 degrees.'),
        answer: '35',
        hints: [m`The angles add to $180^\circ$.`, m`$4x + 40 = 180$`],
        steps: [m`$4x + 40 = 180$, so $4x = 140$`, m`$x = 35$`]
      },
      's4-b': {
        type: 'number',
        prompt: m`Two lines cross. Find the value of $x$.`,
        image: img('x-vert-b', 'Two lines cross. Two vertical angles are marked (2x − 6) degrees and 84 degrees.'),
        answer: '45',
        hints: [m`Vertical angles are equal.`, m`$2x - 6 = 84$`],
        steps: [m`$2x - 6 = 84$, so $2x = 90$`, m`$x = 45$`]
      },
      's4-c': {
        type: 'number',
        prompt: m`The two angles form a right angle. Find the value of $x$.`,
        image: img('x-comp-b', 'A right angle split into two angles: 36 degrees and (2x + 4) degrees.'),
        answer: '25',
        hints: [m`The angles add to $90^\circ$.`, m`$2x + 4 + 36 = 90$`],
        steps: [m`$2x + 40 = 90$, so $2x = 50$`, m`$x = 25$`]
      },
      's4-d': {
        type: 'number',
        prompt: m`Three angles together make a straight line. Find the value of $x$.`,
        image: img('x-three-b', 'A straight line with two rays from one point, making three angles: 48 degrees, (3x) degrees, and 72 degrees.'),
        answer: '20',
        hints: [m`The three angles add to $180^\circ$.`, m`$48 + 3x + 72 = 180$`],
        steps: [m`$3x + 120 = 180$, so $3x = 60$`, m`$x = 20$`]
      },
      's4-e': {
        type: 'parts',
        prompt: m`Two lines cross. $m\angle 1 = (3x + 7)^\circ$, and the angle across from $\angle 1$ measures $82^\circ$.`,
        image: img('x-lines-b', 'Two lines cross. Angle 1 is across from an angle of 82 degrees. Angle 2 is between them.'),
        parts: [
          { label: 'A', prompt: m`Find $x$.`, type: 'number', answer: '25' },
          { label: 'B', prompt: m`Find $m\angle 2$.`, type: 'number', answer: '98', unit: '°' }
        ],
        hints: [m`Vertical angles are equal: $3x + 7 = 82$.`, m`$\angle 2$ and the $82^\circ$ angle make a straight line.`],
        steps: [m`$3x + 7 = 82$, so $3x = 75$ and $x = 25$`, m`$m\angle 2 = 180 - 82 = 98^\circ$`]
      },
      's5-a': {
        type: 'number',
        prompt: m`Find the circumference of the circle. Use 3.14 for $\pi$.`,
        image: img('circle-d15', 'A circle with a diameter of 15 meters.'),
        answer: '47.1', unit: 'm',
        hints: [m`15 m is the diameter.`, m`$C = \pi d$`],
        steps: [m`$C \approx 3.14 \times 15$`, m`$C \approx 47.1$ m`]
      },
      's5-b': {
        type: 'number',
        prompt: m`Find the circumference of the circle **in terms of** $\pi$. Type the number that goes in front of $\pi$.`,
        image: img('circle-r13', 'A circle with a radius of 13 feet.'),
        answer: '26', unit: 'π ft',
        hints: [m`13 ft is the radius.`, m`$C = 2\pi r$`],
        steps: [m`$C = 2 \times 13 \times \pi$`, m`$C = 26\pi$ ft`]
      },
      's5-c': {
        type: 'number',
        prompt: m`The circumference of a circular pond is 69.08 meters. What is its diameter? Use 3.14 for $\pi$.`,
        answer: '22', unit: 'm',
        hints: [m`$d = C \div \pi$`, m`$69.08 \div 3.14$`],
        steps: [m`$69.08 = 3.14d$`, m`$d = 69.08 \div 3.14 = 22$ m`]
      },
      's5-d': {
        type: 'mc',
        prompt: m`Circle P has a diameter of 10 cm. Circle Q has a diameter of 5 cm. Which statement is true?`,
        options: ['The circumference of Circle Q is half the circumference of Circle P.', 'The circumference of Circle Q is one fourth the circumference of Circle P.', 'The circumference of Circle Q is twice the circumference of Circle P.', 'The two circles have the same circumference.'],
        correct: 0,
        hints: [m`$C = \pi d$`, m`Find both: $10\pi$ and $5\pi$.`],
        steps: [m`Circle P: $10\pi$ cm. Circle Q: $5\pi$ cm.`, m`$5\pi$ is half of $10\pi$, so Q's circumference is half of P's.`]
      },
      's5-e': {
        type: 'number',
        prompt: m`A wheel has a diameter of 21 cm. How far does it roll in 10 full turns? Use $\frac{22}{7}$ for $\pi$.`,
        answer: '660', unit: 'cm',
        hints: [m`One turn rolls one circumference.`, m`$C = \frac{22}{7} \times 21$`],
        steps: [m`One turn: $\frac{22}{7} \times 21 = 66$ cm`, m`10 turns: $10 \times 66 = 660$ cm`]
      },
      's6-a': {
        type: 'mc',
        prompt: m`Which set of side lengths can form a triangle?`,
        options: ['5 in., 5 in., 11 in.', '7 in., 8 in., 16 in.', '4 in., 9 in., 12 in.', '3 in., 4 in., 8 in.'],
        correct: 2,
        hints: [m`The two shorter sides must add to more than the longest side.`, m`Check (short + short) $>$ long for each set.`],
        steps: [m`$4 + 9 = 13 > 12$ ✓`, m`$5 + 5 = 10 < 11$, $\;7 + 8 = 15 < 16$, $\;3 + 4 = 7 < 8$: no triangle.`]
      },
      's6-b': {
        type: 'mc',
        prompt: m`A triangle has sides of 5 in. and 8 in., and the angle between them is $70^\circ$. How many different triangles can be drawn?`,
        options: ['Exactly one', 'More than one', 'None'],
        correct: 0,
        hints: [m`Two sides and the angle **between** them fix the triangle.`, m`Once both sides are drawn at $70^\circ$, there is only one way to close the triangle.`],
        steps: [m`Draw the two sides with a $70^\circ$ angle between them.`, m`Only one segment joins their ends: exactly one triangle.`]
      },
      's6-c': {
        type: 'multi',
        prompt: m`Select **all** the sets of conditions that make **exactly one** triangle.`,
        options: ['Angles 50°, 50°, and 80°', 'Side lengths 3 m, 4 m, and 5 m', 'Angles of 45° and 65° with a 10 cm side between them', 'Side lengths 1 ft, 2 ft, and 4 ft', 'Sides of 6 in. and 6 in. with a 90° angle between them'],
        correct: [1, 2, 4],
        hints: [m`Three angles fix the shape but not the size.`, m`Check that side lengths can close up: short + short $>$ long.`],
        steps: [m`3, 4, 5 (three sides), two angles with the side between, and two sides with the angle between: one triangle each.`, m`$50^\circ, 50^\circ, 80^\circ$: many sizes. $\;$ 1, 2, 4: $1 + 2 < 4$, none.`]
      },
      's6-d': {
        type: 'mc',
        prompt: m`A quadrilateral has four right angles. Two sides are 4 in. long and two sides are 7 in. long. What is the most specific name for it?`,
        options: ['Rectangle', 'Square', 'Rhombus', 'Kite'],
        correct: 0,
        hints: [m`Four right angles: a rectangle or a square.`, m`A square needs all four sides equal.`],
        steps: [m`Four right angles, but the sides are not all equal.`, m`**Answer:** rectangle`]
      },
      's6-e': {
        type: 'mc',
        prompt: m`Can you draw a triangle with angles of $35^\circ$, $65^\circ$, and $80^\circ$?`,
        options: ['No. The angles do not add up to 180°.', 'Yes, exactly one triangle.', 'Yes, many triangles of different sizes.'],
        correct: 2,
        hints: [m`Add the three angles.`, m`If they add to $180^\circ$, the angles fix the shape but not the size.`],
        steps: [m`$35 + 65 + 80 = 180$ ✓`, m`The shape is set, but you can draw it any size: many triangles.`]
      }
    }
  });
})();
