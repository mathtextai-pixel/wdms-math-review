/*
 * Grade 6 · Topic 7 Mid-Topic Quiz Review — Area of Polygons (Lessons 7-1 to 7-4)
 *
 * The sections follow the question types on the Topic 7 Mid-Topic Checkpoint, in order.
 * The problems come from Lessons 7-1 to 7-4 (not from the checkpoint itself).
 * Figures are pictures in assets/img/g6-topic7-mid/ (made by a small script, so they are exact).
 *
 * Text rules:  $...$ is math,  \$ is a dollar sign,  **bold**,  a blank line starts a new paragraph.
 */
(function () {
  var m = String.raw;
  var img = function (name, alt) { return { src: 'assets/img/g6-topic7-mid/' + name + '.svg', alt: alt }; };

  WDMS.registerReview({
    id: 'g6-topic7-mid',
    grade: 6,
    assessment: 'quiz',
    learning: true,
    title: 'Topic 7 Mid-Topic Quiz Review',
    subtitle: 'Area of Triangles, Quadrilaterals, and Polygons',

    sections: [
      { id: 's1', title: 'Know your quadrilaterals', lesson: '7-1 and 7-3', blurb: 'Parallel sides, equal sides, and what makes each shape special.' },
      { id: 's2', title: 'Find and compare areas', lesson: '7-1 to 7-3', blurb: 'Triangles, parallelograms, and trapezoids: use the base and the height.' },
      { id: 's3', title: 'Find a missing side', lesson: '7-1 and 7-2', blurb: 'Work backward from the area to the base or the height.' },
      { id: 's4', title: 'Area of a kite', lesson: '7-3', blurb: 'Multiply the diagonals, then take half.' },
      { id: 's5', title: 'Area of a polygon', lesson: '7-4', blurb: 'Break it into shapes you know, or subtract the missing part.' }
    ],

    problems: [
      /* ------------------------------------------------------------------ *
       * 1 · Know your quadrilaterals (Lessons 7-1 and 7-3)
       * ------------------------------------------------------------------ */
      {
        id: 's1-a', section: 's1', type: 'mc',
        prompt: m`Which quadrilateral has **exactly one** pair of parallel sides?`,
        options: ['Parallelogram', 'Trapezoid', 'Rectangle', 'Rhombus'],
        correct: 1,
        hints: [
          m`Parallel sides go in the same direction and never meet.`,
          m`A parallelogram, a rectangle, and a rhombus all have **two** pairs of parallel sides.`
        ],
        steps: [
          m`A parallelogram, a rectangle, and a rhombus each have 2 pairs of parallel sides.`,
          m`A trapezoid has only 1 pair of parallel sides. They are its two bases.`,
          m`**Answer:** Trapezoid`
        ]
      },
      {
        id: 's1-b', section: 's1', type: 'mc',
        prompt: m`How many pairs of parallel sides does a parallelogram have?`,
        options: ['0', '1', '2', '4'],
        correct: 2,
        hints: [
          m`Look at the opposite sides of a parallelogram.`,
          m`The top and bottom are parallel. What about the left and right sides?`
        ],
        steps: [
          m`The top and bottom sides are parallel: that is 1 pair.`,
          m`The left and right sides are parallel too: that is a 2nd pair.`,
          m`**Answer:** 2 pairs`
        ]
      },
      {
        id: 's1-c', section: 's1', type: 'word',
        prompt: m`A parallelogram with four sides of equal length is called a ______.`,
        accept: ['rhombus', 'a rhombus'],
        hints: [
          m`It looks like a diamond.`,
          m`A square is one special kind, but the general name starts with "rh".`
        ],
        steps: [
          m`A parallelogram has 2 pairs of parallel sides.`,
          m`When all 4 sides are the same length, it is a **rhombus**.`,
          m`**Answer:** rhombus`
        ]
      },
      {
        id: 's1-d', section: 's1', type: 'multi',
        prompt: m`Select **all** the shapes that are parallelograms.`,
        options: ['Rectangle', 'Square', 'Rhombus', 'Trapezoid', 'Kite'],
        correct: [0, 1, 2],
        hints: [
          m`A parallelogram needs **two** pairs of parallel sides.`,
          m`A trapezoid has only one pair. A kite usually has none.`
        ],
        steps: [
          m`Rectangle, square, and rhombus each have 2 pairs of parallel sides ✓`,
          m`A trapezoid has 1 pair ✗. A kite has no parallel sides ✗.`,
          m`**Answer:** Rectangle, Square, Rhombus`
        ]
      },
      {
        id: 's1-e', section: 's1', type: 'mc',
        prompt: m`Which statement is true about a kite?`,
        options: [
          'It has two pairs of equal sides next to each other, and its diagonals are perpendicular.',
          'It has two pairs of parallel sides.',
          'All four of its sides are always the same length.',
          'It has exactly one pair of parallel sides.'
        ],
        correct: 0,
        hints: [
          m`Picture a kite you fly. The two top sides match, and the two bottom sides match.`,
          m`The two diagonals of a kite cross at a right angle.`
        ],
        steps: [
          m`A kite has 2 pairs of equal sides, and the equal sides are next to each other (adjacent).`,
          m`Its diagonals are perpendicular. That is why its area is half the product of the diagonals.`,
          m`**Answer:** the first statement`
        ]
      },
      {
        id: 's1-f', section: 's1', type: 'mc',
        prompt: m`To find the area of a trapezoid, which two sides do you add?`,
        options: ['The two parallel sides (the bases)', 'The two slanted sides', 'The longest side and the height', 'All four sides'],
        correct: 0,
        hints: [
          m`The formula is $A = \frac{1}{2}h(b_1 + b_2)$.`,
          m`$b_1$ and $b_2$ are the bases. In a trapezoid, the bases are the parallel sides.`
        ],
        steps: [
          m`In $A = \frac{1}{2}h(b_1 + b_2)$, you add $b_1$ and $b_2$.`,
          m`$b_1$ and $b_2$ are the two parallel sides.`,
          m`**Answer:** the two parallel sides (the bases)`
        ]
      },

      /* ------------------------------------------------------------------ *
       * 2 · Find and compare areas (Lessons 7-1 to 7-3)
       * ------------------------------------------------------------------ */
      {
        id: 's2-a', section: 's2', type: 'number',
        prompt: m`Find the area of the triangle.`,
        image: img('tri-a', 'Triangle with base 14 cm and a dashed height of 9 cm.'),
        answer: '63', unit: 'cm²',
        hints: [
          m`$A = \frac{1}{2}bh$`,
          m`$b = 14$ and $h = 9$.`
        ],
        steps: [
          m`$A = \frac{1}{2}bh = \frac{1}{2} \times 14 \times 9$`,
          m`$\frac{1}{2} \times 14 = 7$, and $7 \times 9 = 63$`,
          m`**Answer:** $63$ cm²`
        ]
      },
      {
        id: 's2-b', section: 's2', type: 'number',
        prompt: m`Find the area of the parallelogram.`,
        image: img('par-b', 'Parallelogram with base 12 in., a dashed height of 7 in., and a slanted side of 7.6 in.'),
        answer: '84', unit: 'in.²',
        hints: [
          m`$A = bh$. The height is the dashed line that makes a right angle with the base.`,
          m`The slanted side (7.6 in.) is **not** the height.`
        ],
        steps: [
          m`Base $= 12$ in. Height $= 7$ in. (the dashed line, not the slanted side)`,
          m`$A = bh = 12 \times 7 = 84$`,
          m`**Answer:** $84$ in.²`
        ]
      },
      {
        id: 's2-c', section: 's2', type: 'number',
        prompt: m`Find the area of the trapezoid.`,
        image: img('trap-c', 'Trapezoid with parallel bases 6 yd and 10 yd and a dashed height of 5 yd.'),
        answer: '40', unit: 'yd²',
        hints: [
          m`$A = \frac{1}{2}h(b_1 + b_2)$`,
          m`Add the bases first: $6 + 10$.`
        ],
        steps: [
          m`Add the bases: $6 + 10 = 16$`,
          m`$A = \frac{1}{2} \times 5 \times 16 = 5 \times 8 = 40$`,
          m`**Answer:** $40$ yd²`
        ]
      },
      {
        id: 's2-d', section: 's2', type: 'mc',
        prompt: m`Which figure has the **greatest** area?`,
        table: {
          headers: ['Figure', 'Measurements'],
          rows: [
            ['Triangle', 'base 12 m, height 9 m'],
            ['Parallelogram', 'base 8 m, height 6 m'],
            ['Trapezoid', 'bases 5 m and 9 m, height 7 m']
          ]
        },
        options: ['The triangle', 'The parallelogram', 'The trapezoid', 'They all have the same area.'],
        correct: 0,
        hints: [
          m`Find all three areas first.`,
          m`Triangle: $\frac{1}{2}bh$. Parallelogram: $bh$. Trapezoid: $\frac{1}{2}h(b_1 + b_2)$.`
        ],
        steps: [
          m`Triangle: $\frac{1}{2} \times 12 \times 9 = 54$ m²`,
          m`Parallelogram: $8 \times 6 = 48$ m²`,
          m`Trapezoid: $\frac{1}{2} \times 7 \times (5 + 9) = 7 \times 7 = 49$ m²`,
          m`**Answer:** the triangle ($54 > 49 > 48$)`
        ]
      },
      {
        id: 's2-e', section: 's2', type: 'mc',
        prompt: m`A triangle and a parallelogram have the same base, 10 ft, and the same height, 6 ft. How do their areas compare?`,
        options: [
          'The triangle\'s area is half the parallelogram\'s area.',
          'The triangle\'s area is twice the parallelogram\'s area.',
          'The areas are equal.',
          'The triangle\'s area is 6 ft² less.'
        ],
        correct: 0,
        hints: [
          m`Two copies of a triangle can make a parallelogram.`,
          m`Find both areas: $bh$ and $\frac{1}{2}bh$.`
        ],
        steps: [
          m`Parallelogram: $10 \times 6 = 60$ ft²`,
          m`Triangle: $\frac{1}{2} \times 10 \times 6 = 30$ ft²`,
          m`**Answer:** $30$ is half of $60$, so the triangle's area is half.`
        ]
      },
      {
        id: 's2-f', section: 's2', type: 'number',
        prompt: m`A triangular sail has a base of 7.5 m and a height of 4 m. What is its area?`,
        answer: '15', unit: 'm²',
        hints: [
          m`$A = \frac{1}{2}bh$`,
          m`Half of 4 is 2. Then multiply by 7.5.`
        ],
        steps: [
          m`$A = \frac{1}{2} \times 7.5 \times 4$`,
          m`$\frac{1}{2} \times 4 = 2$, and $2 \times 7.5 = 15$`,
          m`**Answer:** $15$ m²`
        ]
      },
      {
        id: 's2-g', section: 's2', type: 'number',
        prompt: m`A right triangle has legs that measure $6\frac{1}{2}$ in. and 4 in. What is its area?`,
        answer: '13', unit: 'in.²',
        hints: [
          m`In a right triangle, the two legs are the base and the height.`,
          m`$\frac{1}{2} \times 4 = 2$. Then $2 \times 6\frac{1}{2}$.`
        ],
        steps: [
          m`Base $= 6\frac{1}{2}$, height $= 4$ (the legs meet at the right angle).`,
          m`$A = \frac{1}{2} \times 4 \times 6\frac{1}{2} = 2 \times 6\frac{1}{2} = 13$`,
          m`**Answer:** $13$ in.²`
        ]
      },

      /* ------------------------------------------------------------------ *
       * 3 · Find a missing side (Lessons 7-1 and 7-2)
       * ------------------------------------------------------------------ */
      {
        id: 's3-a', section: 's3', type: 'number',
        prompt: m`The rhombus has an area of 60 in.² and a height of 5 in. What is the length of each side?`,
        image: img('rhombus', 'Rhombus with a dashed height of 5 in. and an unknown base marked with a question mark.'),
        answer: '12', unit: 'in.',
        hints: [
          m`A rhombus is a parallelogram, so $A = bh$.`,
          m`$60 = b \times 5$. Divide to find $b$.`
        ],
        steps: [
          m`$A = bh$, so $60 = b \times 5$`,
          m`$b = 60 \div 5 = 12$`,
          m`All four sides of a rhombus are equal. **Answer:** $12$ in.`
        ]
      },
      {
        id: 's3-b', section: 's3', type: 'number',
        prompt: m`A parallelogram has an area of 96 cm² and a base of 16 cm. What is its height?`,
        answer: '6', unit: 'cm',
        hints: [
          m`$A = bh$, so $96 = 16 \times h$.`,
          m`Divide the area by the base.`
        ],
        steps: [
          m`$96 = 16 \times h$`,
          m`$h = 96 \div 16 = 6$`,
          m`**Answer:** $6$ cm`
        ]
      },
      {
        id: 's3-c', section: 's3', type: 'number',
        prompt: m`A pendant is shaped like a rhombus. Its height is 4.5 mm and its area is 27 mm². How long is each side of the pendant?`,
        answer: '6', unit: 'mm',
        hints: [
          m`$A = bh$, so $27 = b \times 4.5$.`,
          m`$27 \div 4.5$: multiply both numbers by 10 to get $270 \div 45$.`
        ],
        steps: [
          m`$27 = b \times 4.5$`,
          m`$b = 27 \div 4.5 = 270 \div 45 = 6$`,
          m`All sides of a rhombus are equal. **Answer:** $6$ mm`
        ]
      },
      {
        id: 's3-d', section: 's3', type: 'number',
        prompt: m`A triangle has an area of 42 ft² and a base of 12 ft. What is its height?`,
        answer: '7', unit: 'ft',
        hints: [
          m`$A = \frac{1}{2}bh$, so $42 = \frac{1}{2} \times 12 \times h$.`,
          m`$\frac{1}{2} \times 12 = 6$, so $42 = 6h$.`
        ],
        steps: [
          m`$42 = \frac{1}{2} \times 12 \times h = 6h$`,
          m`$h = 42 \div 6 = 7$`,
          m`**Answer:** $7$ ft`
        ]
      },
      {
        id: 's3-e', section: 's3', type: 'number',
        prompt: m`A garden shaped like a parallelogram has an area of 243 ft². Its height is 13.5 ft. What is the length of its base?`,
        answer: '18', unit: 'ft',
        hints: [
          m`$243 = b \times 13.5$`,
          m`$243 \div 13.5$ is the same as $2430 \div 135$.`
        ],
        steps: [
          m`$A = bh$, so $243 = b \times 13.5$`,
          m`$b = 243 \div 13.5 = 18$`,
          m`**Check:** $18 \times 13.5 = 243$ ✓ $\;$ **Answer:** $18$ ft`
        ]
      },
      {
        id: 's3-f', section: 's3', type: 'mc',
        prompt: m`A rhombus has an area of 72 m² and each side is 9 m long. Which equation can you solve to find its height, $h$?`,
        options: [m`$72 = 9h$`, m`$72 = \frac{1}{2} \times 9h$`, m`$72 = 9 + h$`, m`$9 = 72h$`],
        correct: 0,
        hints: [
          m`A rhombus is a parallelogram: $A = bh$.`,
          m`Put in $A = 72$ and $b = 9$.`
        ],
        steps: [
          m`$A = bh$ with $A = 72$ and $b = 9$: $72 = 9h$`,
          m`Solving it: $h = 72 \div 9 = 8$ m.`,
          m`**Answer:** $72 = 9h$`
        ]
      },

      /* ------------------------------------------------------------------ *
       * 4 · Area of a kite (Lesson 7-3)
       * ------------------------------------------------------------------ */
      {
        id: 's4-a', section: 's4', type: 'number',
        prompt: m`Find the area of the kite.`,
        image: img('kite-a', 'Kite with a horizontal diagonal of 10 cm. The vertical diagonal is split into 6 cm above and 10 cm below the horizontal one.'),
        answer: '80', unit: 'cm²',
        hints: [
          m`$A = \frac{1}{2}d_1 d_2$, where $d_1$ and $d_2$ are the diagonals.`,
          m`The long diagonal is $6 + 10 = 16$ cm.`
        ],
        steps: [
          m`Diagonals: $10$ cm and $6 + 10 = 16$ cm`,
          m`$A = \frac{1}{2} \times 10 \times 16 = 5 \times 16 = 80$`,
          m`**Answer:** $80$ cm²`
        ]
      },
      {
        id: 's4-b', section: 's4', type: 'parts',
        prompt: m`Mia covers **both** the front and the back of this kite with paper.`,
        image: img('kite-b', 'Kite with a horizontal diagonal of 12 in. The vertical diagonal is split into 5 in. above and 15 in. below.'),
        parts: [
          { label: 'A', prompt: 'What is the area of one side of the kite?', type: 'number', answer: '120', unit: 'in.²' },
          { label: 'B', prompt: 'How much paper does she need for both sides?', type: 'number', answer: '240', unit: 'in.²' }
        ],
        hints: [
          m`The vertical diagonal is $5 + 15 = 20$ in.`,
          m`Front **and** back means two times the area.`
        ],
        steps: [
          m`Diagonals: 12 in. and $5 + 15 = 20$ in.`,
          m`One side: $\frac{1}{2} \times 12 \times 20 = 120$ in.²`,
          m`Both sides: $2 \times 120 = 240$ in.²`
        ]
      },
      {
        id: 's4-c', section: 's4', type: 'parts',
        prompt: m`Find the area of the kite by splitting it into two triangles along the horizontal diagonal.`,
        image: img('kite-c', 'Kite with a horizontal diagonal of 14 ft. The vertical diagonal is split into 4 ft above and 10 ft below.'),
        parts: [
          { label: 'A', prompt: 'Area of the top triangle', type: 'number', answer: '28', unit: 'ft²' },
          { label: 'B', prompt: 'Area of the bottom triangle', type: 'number', answer: '70', unit: 'ft²' },
          { label: 'C', prompt: 'Area of the kite', type: 'number', answer: '98', unit: 'ft²' }
        ],
        hints: [
          m`Both triangles have base 14 ft. Their heights are 4 ft and 10 ft.`,
          m`Add the two triangle areas to get the kite.`
        ],
        steps: [
          m`Top: $\frac{1}{2} \times 14 \times 4 = 28$ ft²`,
          m`Bottom: $\frac{1}{2} \times 14 \times 10 = 70$ ft²`,
          m`Kite: $28 + 70 = 98$ ft². **Check:** $\frac{1}{2} \times 14 \times 14 = 98$ ✓`
        ]
      },
      {
        id: 's4-d', section: 's4', type: 'number',
        prompt: m`A kite has an area of 54 in.². One diagonal is 9 in. long. How long is the other diagonal?`,
        answer: '12', unit: 'in.',
        hints: [
          m`$54 = \frac{1}{2} \times 9 \times d$`,
          m`Double the area first: the diagonals multiply to $108$.`
        ],
        steps: [
          m`$\frac{1}{2} \times 9 \times d = 54$, so $9 \times d = 108$`,
          m`$d = 108 \div 9 = 12$`,
          m`**Answer:** $12$ in.`
        ]
      },
      {
        id: 's4-e', section: 's4', type: 'mc',
        prompt: m`Which expression gives the area of a kite with diagonals of 8 m and 15 m?`,
        options: [m`$\frac{1}{2} \times 8 \times 15$`, m`$8 \times 15$`, m`$2 \times (8 + 15)$`, m`$\frac{1}{2} \times (8 + 15)$`],
        correct: 0,
        hints: [
          m`The kite fills half of the rectangle around it.`,
          m`$A = \frac{1}{2}d_1 d_2$`
        ],
        steps: [
          m`A rectangle around the kite is $8 \times 15$. The kite is half of it.`,
          m`$A = \frac{1}{2} \times 8 \times 15 = 60$ m²`,
          m`**Answer:** $\frac{1}{2} \times 8 \times 15$`
        ]
      },
      {
        id: 's4-f', section: 's4', type: 'number',
        prompt: m`A paper kite has diagonals of 2.5 ft and 1.8 ft. Leo covers the front **and** the back with tissue paper. How much tissue paper does he need?`,
        answer: '4.5', unit: 'ft²',
        hints: [
          m`One side: $\frac{1}{2} \times 2.5 \times 1.8$.`,
          m`Two sides: double it.`
        ],
        steps: [
          m`One side: $\frac{1}{2} \times 2.5 \times 1.8 = \frac{1}{2} \times 4.5 = 2.25$ ft²`,
          m`Both sides: $2 \times 2.25 = 4.5$ ft²`,
          m`**Answer:** $4.5$ ft²`
        ]
      },

      /* ------------------------------------------------------------------ *
       * 5 · Area of a polygon (Lesson 7-4)
       * ------------------------------------------------------------------ */
      {
        id: 's5-a', section: 's5', type: 'number',
        prompt: m`Find the area of the polygon. Each grid square is 1 square unit.`,
        image: img('grid-a', 'L-shaped polygon on a grid with vertices (1, 1), (7, 1), (7, 4), (4, 4), (4, 7) and (1, 7).'),
        answer: '27', unit: 'units²',
        hints: [
          m`Split the L into two rectangles.`,
          m`Bottom rectangle: 6 by 3. Top rectangle: 3 by 3.`
        ],
        steps: [
          m`Bottom rectangle: from $x = 1$ to $7$ and $y = 1$ to $4$: $6 \times 3 = 18$`,
          m`Top rectangle: from $x = 1$ to $4$ and $y = 4$ to $7$: $3 \times 3 = 9$`,
          m`**Answer:** $18 + 9 = 27$ square units`
        ]
      },
      {
        id: 's5-b', section: 's5', type: 'number',
        prompt: m`Find the area of the polygon. Each grid square is 1 square unit.`,
        image: img('grid-b', 'Trapezoid on a grid with vertices (1, 1), (9, 1), (7, 5) and (3, 5).'),
        answer: '24', unit: 'units²',
        hints: [
          m`This is a trapezoid. Its bases are the top and bottom sides.`,
          m`Bottom base: $9 - 1 = 8$. Top base: $7 - 3 = 4$. Height: $5 - 1 = 4$.`
        ],
        steps: [
          m`Bases: $8$ and $4$. Height: $4$.`,
          m`$A = \frac{1}{2} \times 4 \times (8 + 4) = 2 \times 12 = 24$`,
          m`**Answer:** $24$ square units`
        ]
      },
      {
        id: 's5-c', section: 's5', type: 'number',
        prompt: m`Find the area of the polygon. Each grid square is 1 square unit.`,
        image: img('grid-c', 'House-shaped pentagon on a grid with vertices (2, 1), (8, 1), (8, 5), (5, 8) and (2, 5).'),
        answer: '33', unit: 'units²',
        hints: [
          m`Split it into a rectangle (the walls) and a triangle (the roof).`,
          m`Rectangle: 6 by 4. Triangle: base 6, height 3.`
        ],
        steps: [
          m`Rectangle: $6 \times 4 = 24$`,
          m`Triangle: $\frac{1}{2} \times 6 \times 3 = 9$`,
          m`**Answer:** $24 + 9 = 33$ square units`
        ]
      },
      {
        id: 's5-d', section: 's5', type: 'number',
        prompt: m`Find the area of the polygon. **Hint:** think of a rectangle with a piece cut out. Each grid square is 1 square unit.`,
        image: img('grid-d', 'Polygon on a grid with vertices (1, 1), (9, 1), (9, 7), (5, 4) and (1, 7): a rectangle with a triangle-shaped notch cut from the top.'),
        answer: '36', unit: 'units²',
        hints: [
          m`The whole rectangle goes from $x = 1$ to $9$ and $y = 1$ to $7$.`,
          m`The missing triangle has base 8 (along the top) and height $7 - 4 = 3$.`
        ],
        steps: [
          m`Whole rectangle: $8 \times 6 = 48$`,
          m`Cut-out triangle: $\frac{1}{2} \times 8 \times 3 = 12$`,
          m`**Answer:** $48 - 12 = 36$ square units`
        ]
      },
      {
        id: 's5-e', section: 's5', type: 'number',
        prompt: m`Find the area of the T-shaped figure.`,
        image: img('tshape', 'T-shaped figure: a top bar 12 cm long and 3 cm tall, on a stem 4 cm wide and 7 cm tall.'),
        answer: '64', unit: 'cm²',
        hints: [
          m`Split it into the top bar and the stem.`,
          m`Top bar: $12 \times 3$. Stem: $4 \times 7$.`
        ],
        steps: [
          m`Top bar: $12 \times 3 = 36$ cm²`,
          m`Stem: $4 \times 7 = 28$ cm²`,
          m`**Answer:** $36 + 28 = 64$ cm²`
        ]
      },
      {
        id: 's5-f', section: 's5', type: 'mc',
        prompt: m`A sign is shaped like a rectangle with a triangle on top. The rectangle is 10 in. by 6 in. The triangle has base 10 in. and height 4 in. Which expression gives the area of the sign?`,
        options: [
          m`$10 \times 6 + \frac{1}{2} \times 10 \times 4$`,
          m`$10 \times 6 + 10 \times 4$`,
          m`$10 \times 6 - \frac{1}{2} \times 10 \times 4$`,
          m`$\frac{1}{2} \times 10 \times (6 + 4)$`
        ],
        correct: 0,
        hints: [
          m`The sign is made of two parts, so **add** their areas.`,
          m`The triangle's area uses $\frac{1}{2}bh$.`
        ],
        steps: [
          m`Rectangle: $10 \times 6 = 60$ in.²`,
          m`Triangle: $\frac{1}{2} \times 10 \times 4 = 20$ in.²`,
          m`**Answer:** $10 \times 6 + \frac{1}{2} \times 10 \times 4 = 80$ in.²`
        ]
      }
    ],

    /* ------------------------------------------------------------------ *
     * "Try one like it": a matching problem with new numbers for each problem
     * ------------------------------------------------------------------ */
    twins: {
      's1-a': {
        type: 'mc',
        prompt: m`Which quadrilateral can have **no** parallel sides at all?`,
        options: ['Kite', 'Rectangle', 'Square', 'Parallelogram'],
        correct: 0,
        hints: [m`Rectangles, squares, and parallelograms all have 2 pairs of parallel sides.`],
        steps: [m`A kite's sides meet in pairs at the top and bottom. None of them need to be parallel.`, m`**Answer:** Kite`]
      },
      's1-b': {
        type: 'mc',
        prompt: m`How many pairs of parallel sides does a trapezoid have?`,
        options: ['0', '1', '2', '4'],
        correct: 1,
        hints: [m`A trapezoid has two bases. They are parallel.`],
        steps: [m`Only the two bases of a trapezoid are parallel.`, m`**Answer:** 1 pair`]
      },
      's1-c': {
        type: 'word',
        prompt: m`A quadrilateral with exactly one pair of parallel sides is called a ______.`,
        accept: ['trapezoid', 'a trapezoid', 'trapezium'],
        hints: [m`Its parallel sides are called its bases.`],
        steps: [m`Exactly one pair of parallel sides makes a **trapezoid**.`, m`**Answer:** trapezoid`]
      },
      's1-d': {
        type: 'multi',
        prompt: m`Select **all** the shapes that always have four sides of equal length.`,
        options: ['Square', 'Rhombus', 'Rectangle', 'Trapezoid', 'Kite'],
        correct: [0, 1],
        hints: [m`A rectangle can be long and thin.`, m`A kite has two pairs of equal sides, not four.`],
        steps: [m`Square ✓ and rhombus ✓ always have 4 equal sides.`, m`Rectangle, trapezoid, and kite do not have to. **Answer:** Square, Rhombus`]
      },
      's1-e': {
        type: 'mc',
        prompt: m`Which statement is true about every rhombus?`,
        options: [
          'It is a parallelogram with four equal sides.',
          'It has exactly one pair of parallel sides.',
          'It must have four right angles.',
          'Its opposite sides are different lengths.'
        ],
        correct: 0,
        hints: [m`A rhombus looks like a diamond. Its angles do not have to be right angles.`],
        steps: [m`A rhombus has 2 pairs of parallel sides and all 4 sides equal.`, m`**Answer:** It is a parallelogram with four equal sides.`]
      },
      's1-f': {
        type: 'mc',
        prompt: m`In the formula $A = bh$ for a parallelogram, what is $h$?`,
        options: [
          'The distance straight across from the base to the opposite side, at a right angle',
          'The length of the slanted side',
          'Half of the base',
          'The perimeter'
        ],
        correct: 0,
        hints: [m`The height always makes a right angle with the base.`],
        steps: [m`The height is perpendicular to the base. It is not the slanted side.`, m`**Answer:** the straight-across distance at a right angle`]
      },
      's2-a': {
        type: 'number',
        prompt: m`Find the area of the triangle.`,
        image: img('tri-a2', 'Triangle with base 16 ft and a dashed height of 7 ft.'),
        answer: '56', unit: 'ft²',
        hints: [m`$A = \frac{1}{2}bh$`],
        steps: [m`$\frac{1}{2} \times 16 \times 7 = 8 \times 7$`, m`**Answer:** $56$ ft²`]
      },
      's2-b': {
        type: 'number',
        prompt: m`Find the area of the parallelogram.`,
        image: img('par-b2', 'Parallelogram with base 15 m, a dashed height of 6 m, and a slanted side of 6.5 m.'),
        answer: '90', unit: 'm²',
        hints: [m`Use the dashed height, not the slanted side.`],
        steps: [m`$A = bh = 15 \times 6$`, m`**Answer:** $90$ m²`]
      },
      's2-c': {
        type: 'number',
        prompt: m`Find the area of the trapezoid.`,
        image: img('trap-c2', 'Trapezoid with parallel bases 7 in. and 13 in. and a dashed height of 6 in.'),
        answer: '60', unit: 'in.²',
        hints: [m`$A = \frac{1}{2}h(b_1 + b_2)$`],
        steps: [m`$7 + 13 = 20$`, m`$\frac{1}{2} \times 6 \times 20 = 60$. **Answer:** $60$ in.²`]
      },
      's2-d': {
        type: 'mc',
        prompt: m`Which figure has the **greatest** area?`,
        table: {
          headers: ['Figure', 'Measurements'],
          rows: [
            ['Triangle', 'base 10 ft, height 11 ft'],
            ['Parallelogram', 'base 9 ft, height 6 ft'],
            ['Trapezoid', 'bases 6 ft and 10 ft, height 7 ft']
          ]
        },
        options: ['The triangle', 'The parallelogram', 'The trapezoid', 'They all have the same area.'],
        correct: 2,
        hints: [m`Find all three areas.`],
        steps: [m`Triangle: $\frac{1}{2} \times 10 \times 11 = 55$. Parallelogram: $9 \times 6 = 54$.`, m`Trapezoid: $\frac{1}{2} \times 7 \times 16 = 56$`, m`**Answer:** the trapezoid`]
      },
      's2-e': {
        type: 'mc',
        prompt: m`A parallelogram has an area of 50 cm². A triangle has the same base and the same height. What is the triangle's area?`,
        options: ['25 cm²', '50 cm²', '100 cm²', '48 cm²'],
        correct: 0,
        hints: [m`A triangle is half of a parallelogram with the same base and height.`],
        steps: [m`Triangle $= \frac{1}{2} \times$ parallelogram`, m`$\frac{1}{2} \times 50 = 25$. **Answer:** 25 cm²`]
      },
      's2-f': {
        type: 'number',
        prompt: m`A triangular banner has a base of 8.4 ft and a height of 5 ft. What is its area?`,
        answer: '21', unit: 'ft²',
        hints: [m`$\frac{1}{2} \times 8.4 = 4.2$`],
        steps: [m`$\frac{1}{2} \times 8.4 \times 5 = 4.2 \times 5$`, m`**Answer:** $21$ ft²`]
      },
      's2-g': {
        type: 'number',
        prompt: m`A right triangle has legs that measure $5\frac{1}{2}$ cm and 6 cm. What is its area?`,
        answer: '16 1/2', unit: 'cm²',
        hints: [m`The legs are the base and height. $\frac{1}{2} \times 6 = 3$.`],
        steps: [m`$\frac{1}{2} \times 6 \times 5\frac{1}{2} = 3 \times 5\frac{1}{2}$`, m`$3 \times 5 + 3 \times \frac{1}{2} = 15 + 1\frac{1}{2} = 16\frac{1}{2}$. **Answer:** $16\frac{1}{2}$ cm²`]
      },
      's3-a': {
        type: 'number',
        prompt: m`The rhombus has an area of 84 cm² and a height of 6 cm. What is the length of each side?`,
        image: img('rhombus2', 'Rhombus with a dashed height of 6 cm and an unknown base marked with a question mark.'),
        answer: '14', unit: 'cm',
        hints: [m`$84 = b \times 6$`],
        steps: [m`$b = 84 \div 6 = 14$`, m`**Answer:** each side is $14$ cm`]
      },
      's3-b': {
        type: 'number',
        prompt: m`A parallelogram has an area of 117 m² and a base of 13 m. What is its height?`,
        answer: '9', unit: 'm',
        hints: [m`$117 = 13 \times h$`],
        steps: [m`$h = 117 \div 13$`, m`**Answer:** $9$ m`]
      },
      's3-c': {
        type: 'number',
        prompt: m`A tile is shaped like a rhombus. Its height is 3.5 in. and its area is 28 in.². How long is each side?`,
        answer: '8', unit: 'in.',
        hints: [m`$28 = b \times 3.5$`],
        steps: [m`$b = 28 \div 3.5 = 280 \div 35$`, m`**Answer:** $8$ in.`]
      },
      's3-d': {
        type: 'number',
        prompt: m`A triangle has an area of 45 cm² and a height of 9 cm. What is the length of its base?`,
        answer: '10', unit: 'cm',
        hints: [m`$45 = \frac{1}{2} \times b \times 9$, so $b \times 9 = 90$.`],
        steps: [m`Double the area: $b \times 9 = 90$`, m`$b = 90 \div 9 = 10$. **Answer:** $10$ cm`]
      },
      's3-e': {
        type: 'number',
        prompt: m`A parking space shaped like a parallelogram has an area of 162 ft². Its height is 9 ft. What is the length of its base?`,
        answer: '18', unit: 'ft',
        hints: [m`$162 = b \times 9$`],
        steps: [m`$b = 162 \div 9$`, m`**Answer:** $18$ ft`]
      },
      's3-f': {
        type: 'mc',
        prompt: m`A triangle has an area of 30 in.² and a base of 12 in. Which equation can you solve to find its height, $h$?`,
        options: [m`$30 = \frac{1}{2} \times 12 \times h$`, m`$30 = 12h$`, m`$12 = \frac{1}{2} \times 30 \times h$`, m`$30 = 12 + h$`],
        correct: 0,
        hints: [m`$A = \frac{1}{2}bh$`],
        steps: [m`Put $A = 30$ and $b = 12$ into $A = \frac{1}{2}bh$.`, m`**Answer:** $30 = \frac{1}{2} \times 12 \times h$ (so $h = 5$ in.)`]
      },
      's4-a': {
        type: 'number',
        prompt: m`Find the area of the kite.`,
        image: img('kite-a2', 'Kite with a horizontal diagonal of 8 in. The vertical diagonal is split into 5 in. above and 13 in. below.'),
        answer: '72', unit: 'in.²',
        hints: [m`The long diagonal is $5 + 13 = 18$ in.`],
        steps: [m`$A = \frac{1}{2} \times 8 \times 18$`, m`$4 \times 18 = 72$. **Answer:** $72$ in.²`]
      },
      's4-b': {
        type: 'parts',
        prompt: m`Sam paints **both** the front and the back of this wooden kite.`,
        image: img('kite-b2', 'Kite with a horizontal diagonal of 16 cm. The vertical diagonal is split into 6 cm above and 14 cm below.'),
        parts: [
          { label: 'A', prompt: 'Area of one side', type: 'number', answer: '160', unit: 'cm²' },
          { label: 'B', prompt: 'Area he paints in all', type: 'number', answer: '320', unit: 'cm²' }
        ],
        hints: [m`Vertical diagonal: $6 + 14 = 20$ cm.`],
        steps: [m`One side: $\frac{1}{2} \times 16 \times 20 = 160$ cm²`, m`Both sides: $2 \times 160 = 320$ cm²`]
      },
      's4-c': {
        type: 'parts',
        prompt: m`Find the area of the kite by splitting it into two triangles along the horizontal diagonal.`,
        image: img('kite-c2', 'Kite with a horizontal diagonal of 10 m. The vertical diagonal is split into 3 m above and 9 m below.'),
        parts: [
          { label: 'A', prompt: 'Area of the top triangle', type: 'number', answer: '15', unit: 'm²' },
          { label: 'B', prompt: 'Area of the bottom triangle', type: 'number', answer: '45', unit: 'm²' },
          { label: 'C', prompt: 'Area of the kite', type: 'number', answer: '60', unit: 'm²' }
        ],
        hints: [m`Both triangles have base 10 m.`],
        steps: [m`Top: $\frac{1}{2} \times 10 \times 3 = 15$. Bottom: $\frac{1}{2} \times 10 \times 9 = 45$.`, m`Kite: $15 + 45 = 60$ m²`]
      },
      's4-d': {
        type: 'number',
        prompt: m`A kite has an area of 63 cm². One diagonal is 14 cm long. How long is the other diagonal?`,
        answer: '9', unit: 'cm',
        hints: [m`Double the area: the diagonals multiply to 126.`],
        steps: [m`$14 \times d = 126$`, m`$d = 126 \div 14 = 9$. **Answer:** $9$ cm`]
      },
      's4-e': {
        type: 'mc',
        prompt: m`A kite has diagonals of 12 ft and 7 ft. What is its area?`,
        options: ['42 ft²', '84 ft²', '19 ft²', '38 ft²'],
        correct: 0,
        hints: [m`$A = \frac{1}{2}d_1 d_2$`],
        steps: [m`$\frac{1}{2} \times 12 \times 7 = 6 \times 7$`, m`**Answer:** 42 ft²`]
      },
      's4-f': {
        type: 'number',
        prompt: m`A kite has diagonals of 1.5 m and 1.2 m. Both the front and the back are covered with fabric. How much fabric is used?`,
        answer: '1.8', unit: 'm²',
        hints: [m`One side: $\frac{1}{2} \times 1.5 \times 1.2$.`],
        steps: [m`One side: $\frac{1}{2} \times 1.8 = 0.9$ m²`, m`Both sides: $2 \times 0.9 = 1.8$ m²`]
      },
      's5-a': {
        type: 'number',
        prompt: m`Find the area of the polygon. Each grid square is 1 square unit.`,
        image: img('grid-a2', 'L-shaped polygon on a grid with vertices (1, 1), (8, 1), (8, 3), (3, 3), (3, 7) and (1, 7).'),
        answer: '22', unit: 'units²',
        hints: [m`Bottom rectangle: 7 by 2. Top rectangle: 2 by 4.`],
        steps: [m`Bottom: $7 \times 2 = 14$. Top: $2 \times 4 = 8$.`, m`**Answer:** $14 + 8 = 22$ square units`]
      },
      's5-b': {
        type: 'number',
        prompt: m`Find the area of the polygon. Each grid square is 1 square unit.`,
        image: img('grid-b2', 'Trapezoid on a grid with vertices (1, 1), (8, 1), (8, 6) and (4, 6).'),
        answer: '27.5', unit: 'units²',
        hints: [m`Bases: $8 - 1 = 7$ and $8 - 4 = 4$. Height: $6 - 1 = 5$.`],
        steps: [m`$\frac{1}{2} \times 5 \times (7 + 4) = \frac{1}{2} \times 55$`, m`**Answer:** $27.5$ square units`]
      },
      's5-c': {
        type: 'number',
        prompt: m`Find the area of the polygon. Each grid square is 1 square unit.`,
        image: img('grid-c2', 'House-shaped pentagon on a grid with vertices (1, 1), (7, 1), (7, 4), (4, 7) and (1, 4).'),
        answer: '27', unit: 'units²',
        hints: [m`Rectangle: 6 by 3. Triangle: base 6, height 3.`],
        steps: [m`Rectangle: $18$. Triangle: $\frac{1}{2} \times 6 \times 3 = 9$.`, m`**Answer:** $18 + 9 = 27$ square units`]
      },
      's5-d': {
        type: 'number',
        prompt: m`Find the area of the polygon. Think of a rectangle with a piece cut out. Each grid square is 1 square unit.`,
        image: img('grid-d2', 'Polygon on a grid with vertices (1, 1), (5, 3), (9, 1), (9, 7) and (1, 7): a rectangle with a triangle-shaped notch cut from the bottom.'),
        answer: '40', unit: 'units²',
        hints: [m`Whole rectangle: 8 by 6. The notch: base 8, height 2.`],
        steps: [m`Rectangle: $48$. Notch: $\frac{1}{2} \times 8 \times 2 = 8$.`, m`**Answer:** $48 - 8 = 40$ square units`]
      },
      's5-e': {
        type: 'number',
        prompt: m`Find the area of the T-shaped figure.`,
        image: img('tshape2', 'T-shaped figure: a top bar 10 ft long and 2 ft tall, on a stem 4 ft wide and 6 ft tall.'),
        answer: '44', unit: 'ft²',
        hints: [m`Top bar: $10 \times 2$. Stem: $4 \times 6$.`],
        steps: [m`$20 + 24$`, m`**Answer:** $44$ ft²`]
      },
      's5-f': {
        type: 'mc',
        prompt: m`A square patio is 12 ft on each side. A triangular flower bed in one corner has legs of 4 ft and 6 ft. Which expression gives the area of the patio **without** the flower bed?`,
        options: [
          m`$12 \times 12 - \frac{1}{2} \times 4 \times 6$`,
          m`$12 \times 12 + \frac{1}{2} \times 4 \times 6$`,
          m`$12 \times 12 - 4 \times 6$`,
          m`$12 \times 4 - 6$`
        ],
        correct: 0,
        hints: [m`Take the flower bed **away** from the square.`],
        steps: [m`Square: $144$ ft². Triangle: $\frac{1}{2} \times 4 \times 6 = 12$ ft².`, m`**Answer:** $12 \times 12 - \frac{1}{2} \times 4 \times 6 = 132$ ft²`]
      }
    }
  });
})();
