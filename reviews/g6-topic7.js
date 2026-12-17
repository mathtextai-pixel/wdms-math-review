/*
 * Grade 6 · Topic 7 Test Review — Solve Area, Surface Area, and Volume Problems (Lessons 7-1 to 7-8)
 *
 * The sections follow the question types on the Topic 7 Assessment, in order.
 * The problems come from Lessons 7-1 to 7-8 (not from the test itself).
 * Figures are pictures in assets/img/g6-topic7/ (made by a small script, so they are exact).
 *
 * Text rules:  $...$ is math,  \$ is a dollar sign,  **bold**,  a blank line starts a new paragraph.
 */
(function () {
  var m = String.raw;
  var img = function (name, alt) { return { src: 'assets/img/g6-topic7/' + name + '.svg', alt: alt }; };

  WDMS.registerReview({
    id: 'g6-topic7',
    grade: 6,
    assessment: 'test',
    learning: true,
    title: 'Topic 7 Test Review',
    subtitle: 'Area, Surface Area, and Volume',

    sections: [
      { id: 's1', title: 'Area of a triangle', lesson: '7-2', blurb: 'Half of base times height.' },
      { id: 's2', title: 'Expressions for area', lesson: '7-4', blurb: 'Add the pieces or subtract the missing part. Both work.' },
      { id: 's3', title: 'Area of a trapezoid', lesson: '7-3', blurb: 'Find the height, add the bases, then take half.' },
      { id: 's4', title: 'Area of a parallelogram', lesson: '7-1', blurb: 'Base times height, never the slanted side.' },
      { id: 's5', title: 'Polygons on a grid with a scale', lesson: '7-4', blurb: 'Find the area in grid squares, then use what one square stands for.' },
      { id: 's6', title: 'Volume of a prism', lesson: '7-8', blurb: 'Length times width times height, even with fractions, decimals, and variables.' },
      { id: 's7', title: 'Surface area of a prism', lesson: '7-6', blurb: 'Add the areas of all the faces.' },
      { id: 's8', title: 'Nets of solids', lesson: '7-5', blurb: 'Match a flat net to the solid it folds into.' },
      { id: 's9', title: 'Surface area of a pyramid', lesson: '7-7', blurb: 'The base plus the triangular faces.' },
      { id: 's10', title: 'Is there enough material?', lesson: '7-6 and 7-7', blurb: 'Compare the surface area with the material you have.' }
    ],

    problems: [
      /* ------------------------------------------------------------------ *
       * 1 · Area of a triangle (Lesson 7-2)
       * ------------------------------------------------------------------ */
      {
        id: 's1-a', section: 's1', type: 'mc',
        prompt: m`A triangular road sign has a base of 12 in. and a height of 7 in. What is its area?`,
        options: ['42 in.²', '84 in.²', '19 in.²', '38 in.²'],
        correct: 0,
        hints: [
          m`$A = \frac{1}{2}bh$`,
          m`$12 \times 7 = 84$. Now take half.`
        ],
        steps: [
          m`$A = \frac{1}{2} \times 12 \times 7$`,
          m`$= 6 \times 7 = 42$`,
          m`**Answer:** 42 in.² (84 forgets the $\frac{1}{2}$.)`
        ]
      },
      {
        id: 's1-b', section: 's1', type: 'number',
        prompt: m`Find the area of the triangle.`,
        image: img('tri', 'Triangle with base 9 cm and a dashed height of 10 cm.'),
        answer: '45', unit: 'cm²',
        hints: [
          m`The height is the dashed line. It makes a right angle with the base.`,
          m`$\frac{1}{2} \times 9 \times 10$`
        ],
        steps: [
          m`$A = \frac{1}{2} \times 9 \times 10$`,
          m`$= \frac{1}{2} \times 90 = 45$`,
          m`**Answer:** $45$ cm²`
        ]
      },
      {
        id: 's1-c', section: 's1', type: 'mc',
        prompt: m`A triangular garden has a base of 16 ft and a height of 5 ft. Which expression gives its area?`,
        options: [m`$\frac{1}{2} \times 16 \times 5$`, m`$16 \times 5$`, m`$\frac{1}{2} \times (16 + 5)$`, m`$2 \times 16 \times 5$`],
        correct: 0,
        hints: [
          m`A triangle is half of a parallelogram with the same base and height.`,
          m`Multiply the base and the height, then take half.`
        ],
        steps: [
          m`$A = \frac{1}{2}bh$ with $b = 16$ and $h = 5$`,
          m`$\frac{1}{2} \times 16 \times 5 = 40$ ft²`,
          m`**Answer:** $\frac{1}{2} \times 16 \times 5$`
        ]
      },

      /* ------------------------------------------------------------------ *
       * 2 · Expressions for area (Lesson 7-4)
       * ------------------------------------------------------------------ */
      {
        id: 's2-a', section: 's2', type: 'multi',
        prompt: m`A square tile is 10 in. on each side. A small square, $x$ in. on each side, is cut from one corner. Select **all** the expressions that give the area of the shaded part.`,
        image: img('cut-a', 'A 10 in. by 10 in. square with an x by x square cut from the top right corner.'),
        options: [m`$10^2 - x^2$`, m`$10(10 - x) + x(10 - x)$`, m`$(10 - x)^2$`, m`$100 - 2x$`, m`$100 - x^2$`],
        correct: [0, 1, 4],
        hints: [
          m`One way: the whole square minus the cut-out square.`,
          m`Another way: a bottom strip $10$ wide and $10 - x$ tall, plus a top strip $10 - x$ wide and $x$ tall.`
        ],
        steps: [
          m`Subtract: $10^2 - x^2 = 100 - x^2$ ✓ ✓`,
          m`Add strips: $10(10 - x) + x(10 - x)$ ✓`,
          m`$(10 - x)^2$ is only the smaller square under the cut. $100 - 2x$ subtracts the wrong amount. ✗`,
          m`**Answer:** $10^2 - x^2$, $\;10(10 - x) + x(10 - x)$, $\;100 - x^2$`
        ]
      },
      {
        id: 's2-b', section: 's2', type: 'multi',
        prompt: m`A rectangle is 12 ft by 8 ft. A square, $x$ ft on each side, is cut from one corner. Select **all** the expressions that give the area that is left.`,
        image: img('cut-b', 'A 12 ft by 8 ft rectangle with an x by x square cut from the top right corner.'),
        options: [m`$96 - x^2$`, m`$12(8 - x) + x(12 - x)$`, m`$8(12 - x) + x(8 - x)$`, m`$96 - 2x$`, m`$(12 - x)(8 - x)$`],
        correct: [0, 1, 2],
        hints: [
          m`The whole rectangle is $12 \times 8 = 96$.`,
          m`You can cut the L-shape into two rectangles across or down. Both ways work.`
        ],
        steps: [
          m`Subtract: $96 - x^2$ ✓`,
          m`Across: bottom $12(8 - x)$ plus top $x(12 - x)$ ✓`,
          m`Down: left $8(12 - x)$ plus right $x(8 - x)$ ✓`,
          m`$96 - 2x$ and $(12 - x)(8 - x)$ do not match the shape ✗`
        ]
      },
      {
        id: 's2-c', section: 's2', type: 'number',
        prompt: m`A square patio is 11 yd on each side. A 4 yd by 4 yd square in one corner is a flower bed. What is the area of the rest of the patio?`,
        image: img('cut-c', 'An 11 yd by 11 yd square with a 4 yd by 4 yd square cut from the top right corner.'),
        answer: '105', unit: 'yd²',
        hints: [
          m`Whole square minus the flower bed.`,
          m`$11^2 - 4^2$`
        ],
        steps: [
          m`Whole square: $11 \times 11 = 121$ yd²`,
          m`Flower bed: $4 \times 4 = 16$ yd²`,
          m`**Answer:** $121 - 16 = 105$ yd²`
        ]
      },

      /* ------------------------------------------------------------------ *
       * 3 · Area of a trapezoid (Lesson 7-3)
       * ------------------------------------------------------------------ */
      {
        id: 's3-a', section: 's3', type: 'parts',
        prompt: m`A park is shaped like this trapezoid. The left side makes right angles with both bases.`,
        image: img('rtrap', 'Right trapezoid with top base 14 m, bottom base 20 m, a left side of 8 m that makes right angles with both bases, and a slanted side of 10 m.'),
        parts: [
          { label: 'A', prompt: 'What is the height of the trapezoid?', type: 'number', answer: '8', unit: 'm' },
          { label: 'B', prompt: 'What is the area of the park?', type: 'number', answer: '136', unit: 'm²' }
        ],
        hints: [
          m`The height is the side that makes a right angle with the bases, not the slanted side.`,
          m`$A = \frac{1}{2}h(b_1 + b_2)$ with $b_1 = 14$ and $b_2 = 20$.`
        ],
        steps: [
          m`The 8 m side is perpendicular to both bases, so $h = 8$ m. (The 10 m side is slanted.)`,
          m`$14 + 20 = 34$`,
          m`$A = \frac{1}{2} \times 8 \times 34 = 4 \times 34 = 136$ m²`
        ]
      },
      {
        id: 's3-b', section: 's3', type: 'number',
        prompt: m`Find the area of the trapezoid.`,
        image: img('trap', 'Trapezoid with parallel bases 9 in. and 15 in. and a dashed height of 6 in.'),
        answer: '72', unit: 'in.²',
        hints: [
          m`Add the bases: $9 + 15$.`,
          m`Then multiply by the height and take half.`
        ],
        steps: [
          m`$9 + 15 = 24$`,
          m`$A = \frac{1}{2} \times 6 \times 24 = 3 \times 24 = 72$`,
          m`**Answer:** $72$ in.²`
        ]
      },
      {
        id: 's3-c', section: 's3', type: 'number',
        prompt: m`A trapezoid has an area of 90 cm². Its bases are 8 cm and 12 cm. What is its height?`,
        answer: '9', unit: 'cm',
        hints: [
          m`$90 = \frac{1}{2} \times h \times (8 + 12)$`,
          m`$\frac{1}{2} \times 20 = 10$, so $90 = 10h$.`
        ],
        steps: [
          m`$90 = \frac{1}{2} \times h \times 20 = 10h$`,
          m`$h = 90 \div 10 = 9$`,
          m`**Answer:** $9$ cm`
        ]
      },

      /* ------------------------------------------------------------------ *
       * 4 · Area of a parallelogram (Lesson 7-1)
       * ------------------------------------------------------------------ */
      {
        id: 's4-a', section: 's4', type: 'mc',
        prompt: m`Which equation gives the area of the parallelogram?`,
        image: img('par-a', 'Parallelogram with base 10 m, a dashed height of 5 m, and a slanted side of 6 m.'),
        options: [m`$A = 10 \times 5$`, m`$A = 10 \times 6$`, m`$A = 6 \times 5$`, m`$A = \frac{1}{2} \times 10 \times 5$`],
        correct: 0,
        hints: [
          m`$A = bh$. Which length makes a right angle with the base?`,
          m`The 6 m side is slanted, so it is not the height.`
        ],
        steps: [
          m`Base: 10 m. Height: 5 m (the dashed line).`,
          m`$A = bh = 10 \times 5 = 50$ m²`,
          m`**Answer:** $A = 10 \times 5$`
        ]
      },
      {
        id: 's4-b', section: 's4', type: 'number',
        prompt: m`Find the area of the parallelogram.`,
        image: img('par-b', 'Parallelogram with base 11 cm, a dashed height of 8 cm, and a slanted side of 9 cm.'),
        answer: '88', unit: 'cm²',
        hints: [
          m`Use the base and the dashed height.`,
          m`$11 \times 8$`
        ],
        steps: [
          m`Base $= 11$ cm, height $= 8$ cm. Ignore the 9 cm slanted side.`,
          m`$A = 11 \times 8 = 88$`,
          m`**Answer:** $88$ cm²`
        ]
      },
      {
        id: 's4-c', section: 's4', type: 'mc',
        prompt: m`Why is the area of a parallelogram equal to base × height?`,
        options: [
          'You can cut a triangle off one end and move it to the other end to make a rectangle with the same base and height.',
          'Because a parallelogram is half of a rectangle.',
          'Because you multiply all four sides.',
          'Because the slanted side is always the height.'
        ],
        correct: 0,
        hints: [
          m`Picture cutting along the height and sliding the piece over.`,
          m`The new shape is a rectangle. What is the area of a rectangle?`
        ],
        steps: [
          m`Cut the right triangle off one end and move it to the other end.`,
          m`It makes a rectangle with length $b$ and width $h$, so $A = bh$.`,
          m`**Answer:** the first statement`
        ]
      },

      /* ------------------------------------------------------------------ *
       * 5 · Polygons on a grid with a scale (Lesson 7-4)
       * ------------------------------------------------------------------ */
      {
        id: 's5-a', section: 's5', type: 'parts',
        prompt: m`A kite-shaped garden is drawn on a grid. Each grid unit stands for 5 ft, so each grid square stands for $5 \times 5 = 25$ ft².`,
        image: img('grid-kite', 'Kite on a grid with vertices (2, 4), (4, 6), (6, 4) and (4, 0), with its diagonals drawn dashed.'),
        parts: [
          { label: 'A', prompt: 'What is the area of the kite in grid squares?', type: 'number', answer: '12', unit: 'squares' },
          { label: 'B', prompt: 'What is the real area of the garden?', type: 'number', answer: '300', unit: 'ft²' }
        ],
        hints: [
          m`Diagonals: from $x = 2$ to $x = 6$, and from $y = 0$ to $y = 6$.`,
          m`Find $\frac{1}{2}d_1 d_2$, then multiply by 25.`
        ],
        steps: [
          m`Diagonals: $6 - 2 = 4$ units and $6 - 0 = 6$ units`,
          m`Area: $\frac{1}{2} \times 4 \times 6 = 12$ squares`,
          m`Real area: $12 \times 25 = 300$ ft². (Or use real lengths: $\frac{1}{2} \times 20 \times 30 = 300$.)`
        ]
      },
      {
        id: 's5-b', section: 's5', type: 'number',
        prompt: m`A trapezoid-shaped deck is drawn on a grid. Each grid unit stands for 2 m. What is the real area of the deck?`,
        image: img('grid-trap', 'Trapezoid on a grid with vertices (1, 1), (7, 1), (5, 4) and (3, 4).'),
        answer: '48', unit: 'm²',
        hints: [
          m`In grid units, the bases are 6 and 2 and the height is 3.`,
          m`Each grid square stands for $2 \times 2 = 4$ m².`
        ],
        steps: [
          m`Bases: $7 - 1 = 6$ and $5 - 3 = 2$. Height: $4 - 1 = 3$.`,
          m`Grid area: $\frac{1}{2} \times 3 \times (6 + 2) = 12$ squares`,
          m`Real area: $12 \times 4 = 48$ m²`
        ]
      },
      {
        id: 's5-c', section: 's5', type: 'number',
        prompt: m`A triangular patch is drawn on a grid. Each grid unit stands for 3 in. What is the real area of the patch?`,
        image: img('grid-tri', 'Triangle on a grid with vertices (1, 1), (7, 1) and (4, 5).'),
        answer: '108', unit: 'in.²',
        hints: [
          m`Real base: 6 units $\times$ 3 in. Real height: 4 units $\times$ 3 in.`,
          m`$\frac{1}{2} \times 18 \times 12$`
        ],
        steps: [
          m`Grid base: $7 - 1 = 6$ units → $18$ in. Grid height: $5 - 1 = 4$ units → $12$ in.`,
          m`$A = \frac{1}{2} \times 18 \times 12 = 108$`,
          m`**Answer:** $108$ in.² (Check: 12 squares $\times$ 9 in.² $= 108$ ✓)`
        ]
      },

      /* ------------------------------------------------------------------ *
       * 6 · Volume of a prism (Lesson 7-8)
       * ------------------------------------------------------------------ */
      {
        id: 's6-a', section: 's6', type: 'parts',
        prompt: m`A storage bin is a rectangular prism 6.5 ft long, $w$ ft wide, and 3.2 ft tall.`,
        image: img('box-w', 'Rectangular prism with length 6.5 ft, height 3.2 ft, and width w.'),
        parts: [
          { label: 'A', prompt: m`Write a simplified expression for the volume.`, type: 'expr', answer: '20.8w', rules: { maxTerms: 1 } },
          { label: 'B', prompt: m`Find the volume when $w = 3$.`, type: 'number', answer: '62.4', unit: 'ft³' }
        ],
        hints: [
          m`$V = \ell wh = 6.5 \times w \times 3.2$`,
          m`Multiply the numbers: $6.5 \times 3.2$.`
        ],
        steps: [
          m`$V = 6.5 \times w \times 3.2 = (6.5 \times 3.2)w$`,
          m`$6.5 \times 3.2 = 20.8$, so $V = 20.8w$`,
          m`When $w = 3$: $20.8 \times 3 = 62.4$ ft³`
        ]
      },
      {
        id: 's6-b', section: 's6', type: 'number',
        prompt: m`A box is $4\frac{1}{2}$ in. long, 2 in. wide, and $3\frac{1}{3}$ in. tall. What is its volume?`,
        answer: '30', unit: 'in.³',
        hints: [
          m`$V = \ell wh$. Write the mixed numbers as fractions.`,
          m`$\frac{9}{2} \times 2 \times \frac{10}{3}$`
        ],
        steps: [
          m`$V = \frac{9}{2} \times 2 \times \frac{10}{3}$`,
          m`$\frac{9}{2} \times 2 = 9$, and $9 \times \frac{10}{3} = 30$`,
          m`**Answer:** $30$ in.³`
        ]
      },
      {
        id: 's6-c', section: 's6', type: 'number',
        prompt: m`A cube has edges of $2\frac{1}{2}$ in. What is its volume?`,
        answer: '15 5/8', unit: 'in.³',
        hints: [
          m`$V = s^3 = s \times s \times s$`,
          m`$2\frac{1}{2} = \frac{5}{2}$`
        ],
        steps: [
          m`$V = \frac{5}{2} \times \frac{5}{2} \times \frac{5}{2} = \frac{125}{8}$`,
          m`$\frac{125}{8} = 15\frac{5}{8}$`,
          m`**Answer:** $15\frac{5}{8}$ in.³`
        ]
      },

      /* ------------------------------------------------------------------ *
       * 7 · Surface area of a prism (Lesson 7-6)
       * ------------------------------------------------------------------ */
      {
        id: 's7-a', section: 's7', type: 'mc',
        prompt: m`What is the surface area of the triangular prism?`,
        image: img('triprism', 'Triangular prism. The triangle has legs 8 cm and 6 cm and a slanted side of 10 cm. The prism is 12 cm long.'),
        options: ['336 cm²', '288 cm²', '312 cm²', '576 cm²'],
        correct: 0,
        hints: [
          m`There are 2 triangles and 3 rectangles.`,
          m`Each triangle: $\frac{1}{2} \times 8 \times 6$. The rectangles are $8 \times 12$, $6 \times 12$, and $10 \times 12$.`
        ],
        steps: [
          m`Two triangles: $2 \times \frac{1}{2} \times 8 \times 6 = 48$ cm²`,
          m`Rectangles: $(8 + 6 + 10) \times 12 = 24 \times 12 = 288$ cm²`,
          m`**Answer:** $48 + 288 = 336$ cm²`
        ]
      },
      {
        id: 's7-b', section: 's7', type: 'number',
        prompt: m`Find the surface area of the rectangular prism.`,
        image: img('box', 'Rectangular prism 5 m long, 4 m wide, and 3 m tall.'),
        answer: '94', unit: 'm²',
        hints: [
          m`There are 3 pairs of matching faces.`,
          m`$5 \times 4$, $\;5 \times 3$, $\;4 \times 3$, each twice.`
        ],
        steps: [
          m`Top and bottom: $2 \times (5 \times 4) = 40$`,
          m`Front and back: $2 \times (5 \times 3) = 30$. Left and right: $2 \times (4 \times 3) = 24$`,
          m`**Answer:** $40 + 30 + 24 = 94$ m²`
        ]
      },
      {
        id: 's7-c', section: 's7', type: 'number',
        prompt: m`A tent is shaped like a triangular prism. What is its surface area, including the floor?`,
        image: img('tent', 'Triangular prism tent. The front triangle has base 8 ft, height 3 ft, and two slanted sides of 5 ft. The tent is 10 ft long.'),
        answer: '204', unit: 'ft²',
        hints: [
          m`2 triangles (front and back) and 3 rectangles (two roof sides and the floor).`,
          m`Each triangle: $\frac{1}{2} \times 8 \times 3$. Rectangles: $5 \times 10$, $5 \times 10$, $8 \times 10$.`
        ],
        steps: [
          m`Triangles: $2 \times \frac{1}{2} \times 8 \times 3 = 24$ ft²`,
          m`Rectangles: $(5 + 5 + 8) \times 10 = 180$ ft²`,
          m`**Answer:** $24 + 180 = 204$ ft²`
        ]
      },

      /* ------------------------------------------------------------------ *
       * 8 · Nets of solids (Lesson 7-5)
       * ------------------------------------------------------------------ */
      {
        id: 's8-a', section: 's8', type: 'mc',
        prompt: m`Which solid does this net fold into?`,
        image: img('net-sqpyr', 'Net made of one square with a triangle attached to each of its four sides.'),
        options: ['Square pyramid', 'Cube', 'Triangular prism', 'Triangular pyramid'],
        correct: 0,
        hints: [
          m`Count the faces: 1 square and 4 triangles.`,
          m`The triangles fold up and meet at one point.`
        ],
        steps: [
          m`The square is the base. The 4 triangles fold up to a point (the apex).`,
          m`A square base with triangular faces is a pyramid.`,
          m`**Answer:** square pyramid`
        ]
      },
      {
        id: 's8-b', section: 's8', type: 'mc',
        prompt: m`Which solid does this net fold into?`,
        image: img('net-triprism', 'Net made of three rectangles side by side with a triangle on the top and the bottom of the middle rectangle.'),
        options: ['Triangular prism', 'Triangular pyramid', 'Rectangular prism', 'Square pyramid'],
        correct: 0,
        hints: [
          m`Count the faces: 3 rectangles and 2 triangles.`,
          m`Two matching bases joined by rectangles make a prism.`
        ],
        steps: [
          m`The 2 triangles are the bases. The 3 rectangles wrap around to join them.`,
          m`A prism is named by its base.`,
          m`**Answer:** triangular prism`
        ]
      },
      {
        id: 's8-c', section: 's8', type: 'mc',
        prompt: m`This net is made of 4 identical triangles. Which solid does it fold into?`,
        image: img('net-tripyr', 'Net made of four identical triangles: a middle triangle with a triangle on each of its three sides.'),
        options: ['Triangular pyramid', 'Triangular prism', 'Square pyramid', 'Cube'],
        correct: 0,
        hints: [
          m`There are no rectangles, so it is not a prism.`,
          m`The middle triangle is the base. The other three fold up to a point.`
        ],
        steps: [
          m`One triangle is the base and three triangles meet at the apex.`,
          m`A pyramid with a triangular base has 4 triangular faces.`,
          m`**Answer:** triangular pyramid`
        ]
      },

      /* ------------------------------------------------------------------ *
       * 9 · Surface area of a pyramid (Lesson 7-7)
       * ------------------------------------------------------------------ */
      {
        id: 's9-a', section: 's9', type: 'number',
        prompt: m`Find the surface area of the square pyramid. The slant height of each triangular face is 5 in.`,
        image: img('pyr', 'Square pyramid with base edges of 6 in. and a slant height of 5 in.'),
        answer: '96', unit: 'in.²',
        hints: [
          m`Base: a 6 by 6 square. Faces: 4 triangles with base 6 and height 5.`,
          m`Use the slant height (5 in.) as the height of each triangle.`
        ],
        steps: [
          m`Base: $6 \times 6 = 36$ in.²`,
          m`4 faces: $4 \times \frac{1}{2} \times 6 \times 5 = 60$ in.²`,
          m`**Answer:** $36 + 60 = 96$ in.²`
        ]
      },
      {
        id: 's9-b', section: 's9', type: 'number',
        prompt: m`A square pyramid has base edges of 10 cm. Each triangular face has a slant height of 12 cm. What is its surface area?`,
        answer: '340', unit: 'cm²',
        hints: [
          m`Base: $10 \times 10$.`,
          m`Each face: $\frac{1}{2} \times 10 \times 12$. There are 4 faces.`
        ],
        steps: [
          m`Base: $100$ cm²`,
          m`Faces: $4 \times 60 = 240$ cm²`,
          m`**Answer:** $100 + 240 = 340$ cm²`
        ]
      },
      {
        id: 's9-c', section: 's9', type: 'number',
        prompt: m`All 4 faces of a triangular pyramid are identical triangles. Each triangle has a base of 6 m and a height of 5.2 m. What is the surface area?`,
        answer: '62.4', unit: 'm²',
        hints: [
          m`One face: $\frac{1}{2} \times 6 \times 5.2$.`,
          m`Multiply by 4 faces.`
        ],
        steps: [
          m`One face: $\frac{1}{2} \times 6 \times 5.2 = 3 \times 5.2 = 15.6$ m²`,
          m`4 faces: $4 \times 15.6 = 62.4$ m²`,
          m`**Answer:** $62.4$ m²`
        ]
      },

      /* ------------------------------------------------------------------ *
       * 10 · Is there enough material? (Lessons 7-6 and 7-7)
       * ------------------------------------------------------------------ */
      {
        id: 's10-a', section: 's10', type: 'parts',
        prompt: m`Nia wants to make this box **with no lid** from a piece of cardboard that is 15 in. by 12 in.`,
        image: img('open-box', 'Rectangular box 10 in. long, 6 in. wide, and 4 in. tall.'),
        parts: [
          { label: 'A', prompt: 'How much cardboard does the box (with no lid) need?', type: 'number', answer: '188', unit: 'in.²' },
          { label: 'B', prompt: 'Does Nia have enough cardboard?', type: 'mc', options: ['Yes', 'No'], correct: 1 }
        ],
        hints: [
          m`No lid: count the bottom once, plus 4 sides.`,
          m`Her cardboard is $15 \times 12 = 180$ in.²`
        ],
        steps: [
          m`Bottom: $10 \times 6 = 60$. Front and back: $2 \times 10 \times 4 = 80$. Ends: $2 \times 6 \times 4 = 48$.`,
          m`Total: $60 + 80 + 48 = 188$ in.²`,
          m`She has $180$ in.², and $180 < 188$. **No**, she is 8 in.² short.`
        ]
      },
      {
        id: 's10-b', section: 's10', type: 'parts',
        prompt: m`Leo wraps a closed box that is 8 in. long, 5 in. wide, and 3 in. tall. His wrapping paper is 18 in. by 10 in.`,
        parts: [
          { label: 'A', prompt: 'What is the surface area of the box?', type: 'number', answer: '158', unit: 'in.²' },
          { label: 'B', prompt: 'How much paper is left over if none is wasted?', type: 'number', answer: '22', unit: 'in.²' }
        ],
        hints: [
          m`$SA = 2(\ell w + \ell h + wh)$`,
          m`Paper: $18 \times 10 = 180$ in.²`
        ],
        steps: [
          m`$SA = 2(8 \times 5 + 8 \times 3 + 5 \times 3) = 2(40 + 24 + 15) = 2 \times 79 = 158$ in.²`,
          m`Paper: $18 \times 10 = 180$ in.²`,
          m`Left over: $180 - 158 = 22$ in.²`
        ]
      },
      {
        id: 's10-c', section: 's10', type: 'mc',
        prompt: m`A play tent is a square pyramid with **no floor**. The base edges are 7 ft and the slant height is 6 ft. Ty has 90 ft² of fabric. Which is true?`,
        options: [
          'He has enough, with 6 ft² left over.',
          'He needs 133 ft², so he does not have enough.',
          'He has enough, with 48 ft² left over.',
          'He is 6 ft² short.'
        ],
        correct: 0,
        hints: [
          m`No floor: only the 4 triangular faces.`,
          m`Each face: $\frac{1}{2} \times 7 \times 6$.`
        ],
        steps: [
          m`One face: $\frac{1}{2} \times 7 \times 6 = 21$ ft²`,
          m`4 faces: $84$ ft² (no floor, so don't add $7 \times 7$)`,
          m`$90 - 84 = 6$. **Answer:** He has enough, with 6 ft² left over.`
        ]
      }
    ],

    /* ------------------------------------------------------------------ *
     * "Try one like it": a matching problem with new numbers for each problem
     * ------------------------------------------------------------------ */
    twins: {
      's1-a': {
        type: 'mc',
        prompt: m`A triangular pennant has a base of 14 cm and a height of 9 cm. What is its area?`,
        options: ['63 cm²', '126 cm²', '23 cm²', '46 cm²'],
        correct: 0,
        hints: [m`$\frac{1}{2} \times 14 = 7$`],
        steps: [m`$\frac{1}{2} \times 14 \times 9 = 7 \times 9$`, m`**Answer:** 63 cm²`]
      },
      's1-b': {
        type: 'number',
        prompt: m`Find the area of the triangle.`,
        image: img('tri2', 'Triangle with base 11 ft and a dashed height of 8 ft.'),
        answer: '44', unit: 'ft²',
        hints: [m`$\frac{1}{2} \times 11 \times 8$`],
        steps: [m`$\frac{1}{2} \times 8 = 4$, and $4 \times 11 = 44$`, m`**Answer:** $44$ ft²`]
      },
      's1-c': {
        type: 'mc',
        prompt: m`A triangle has a base of 9 m and a height of 6 m. Which expression gives its area?`,
        options: [m`$\frac{1}{2} \times 9 \times 6$`, m`$9 \times 6$`, m`$9 + 6$`, m`$\frac{1}{2} \times 9 + 6$`],
        correct: 0,
        hints: [m`$A = \frac{1}{2}bh$`],
        steps: [m`$\frac{1}{2} \times 9 \times 6 = 27$ m²`, m`**Answer:** $\frac{1}{2} \times 9 \times 6$`]
      },
      's2-a': {
        type: 'multi',
        prompt: m`A square is 8 cm on each side. A square, $x$ cm on each side, is cut from one corner. Select **all** the expressions that give the area that is left.`,
        image: img('cut-a2', 'An 8 cm by 8 cm square with an x by x square cut from the top right corner.'),
        options: [m`$64 - x^2$`, m`$8(8 - x) + x(8 - x)$`, m`$(8 - x)^2$`, m`$8^2 - x^2$`, m`$64 - 4x$`],
        correct: [0, 1, 3],
        hints: [m`Whole square minus the cut-out, or two rectangles added.`],
        steps: [m`$8^2 - x^2 = 64 - x^2$ ✓ ✓. Strips: $8(8 - x) + x(8 - x)$ ✓`, m`$(8 - x)^2$ and $64 - 4x$ ✗`]
      },
      's2-b': {
        type: 'multi',
        prompt: m`A rectangle is 10 m by 6 m. A square, $x$ m on each side, is cut from one corner. Select **all** the expressions that give the area that is left.`,
        image: img('cut-b2', 'A 10 m by 6 m rectangle with an x by x square cut from the top right corner.'),
        options: [m`$60 - x^2$`, m`$10(6 - x) + x(10 - x)$`, m`$6(10 - x) + x(6 - x)$`, m`$60 - x$`, m`$(10 - x)(6 - x)$`],
        correct: [0, 1, 2],
        hints: [m`The whole rectangle is $60$ m².`],
        steps: [m`Subtract: $60 - x^2$ ✓. Across: $10(6 - x) + x(10 - x)$ ✓. Down: $6(10 - x) + x(6 - x)$ ✓`, m`The other two do not match the shape ✗`]
      },
      's2-c': {
        type: 'number',
        prompt: m`A square yard is 13 m on each side. A 5 m by 5 m square in one corner is a shed. What is the area of the rest of the yard?`,
        image: img('cut-c2', 'A 13 m by 13 m square with a 5 m by 5 m square cut from the top right corner.'),
        answer: '144', unit: 'm²',
        hints: [m`$13^2 - 5^2$`],
        steps: [m`$169 - 25$`, m`**Answer:** $144$ m²`]
      },
      's3-a': {
        type: 'parts',
        prompt: m`A lot is shaped like this trapezoid. The left side makes right angles with both bases.`,
        image: img('rtrap2', 'Right trapezoid with top base 9 yd, bottom base 15 yd, a left side of 8 yd that makes right angles with both bases, and a slanted side of 10 yd.'),
        parts: [
          { label: 'A', prompt: 'What is the height?', type: 'number', answer: '8', unit: 'yd' },
          { label: 'B', prompt: 'What is the area?', type: 'number', answer: '96', unit: 'yd²' }
        ],
        hints: [m`The height is the 8 yd side, not the 10 yd slanted side.`],
        steps: [m`$h = 8$ yd. $\;9 + 15 = 24$`, m`$\frac{1}{2} \times 8 \times 24 = 96$ yd²`]
      },
      's3-b': {
        type: 'number',
        prompt: m`Find the area of the trapezoid.`,
        image: img('trap2', 'Trapezoid with parallel bases 5 cm and 11 cm and a dashed height of 8 cm.'),
        answer: '64', unit: 'cm²',
        hints: [m`$5 + 11 = 16$`],
        steps: [m`$\frac{1}{2} \times 8 \times 16 = 4 \times 16$`, m`**Answer:** $64$ cm²`]
      },
      's3-c': {
        type: 'number',
        prompt: m`A trapezoid has an area of 77 ft². Its bases are 4 ft and 10 ft. What is its height?`,
        answer: '11', unit: 'ft',
        hints: [m`$77 = \frac{1}{2} \times h \times 14 = 7h$`],
        steps: [m`$77 = 7h$`, m`$h = 11$ ft`]
      },
      's4-a': {
        type: 'mc',
        prompt: m`Which equation gives the area of the parallelogram?`,
        image: img('par-a2', 'Parallelogram with base 12 ft, a dashed height of 6 ft, and a slanted side of 7 ft.'),
        options: [m`$A = 12 \times 6$`, m`$A = 12 \times 7$`, m`$A = 7 \times 6$`, m`$A = 12 + 6$`],
        correct: 0,
        hints: [m`Use the dashed height, not the slanted side.`],
        steps: [m`Base 12 ft, height 6 ft`, m`**Answer:** $A = 12 \times 6$ (72 ft²)`]
      },
      's4-b': {
        type: 'number',
        prompt: m`Find the area of the parallelogram.`,
        image: img('par-b2', 'Parallelogram with base 14 in., a dashed height of 5 in., and a slanted side of 6 in.'),
        answer: '70', unit: 'in.²',
        hints: [m`$14 \times 5$`],
        steps: [m`Ignore the 6 in. slanted side.`, m`$14 \times 5 = 70$ in.²`]
      },
      's4-c': {
        type: 'mc',
        prompt: m`A rectangle and a parallelogram have the same base and the same height. How do their areas compare?`,
        options: ['They are equal.', 'The parallelogram\'s area is half.', 'The parallelogram\'s area is double.', 'You cannot tell.'],
        correct: 0,
        hints: [m`A parallelogram can be rearranged into a rectangle with the same base and height.`],
        steps: [m`Both areas are $b \times h$.`, m`**Answer:** They are equal.`]
      },
      's5-a': {
        type: 'parts',
        prompt: m`A kite-shaped patio is drawn on a grid. Each grid unit stands for 2 m, so each grid square stands for 4 m².`,
        image: img('grid-kite2', 'Kite on a grid with vertices (1, 3), (3, 5), (5, 3) and (3, 0), with its diagonals drawn dashed.'),
        parts: [
          { label: 'A', prompt: 'Area in grid squares', type: 'number', answer: '10', unit: 'squares' },
          { label: 'B', prompt: 'Real area', type: 'number', answer: '40', unit: 'm²' }
        ],
        hints: [m`Diagonals: 4 units and 5 units.`],
        steps: [m`$\frac{1}{2} \times 4 \times 5 = 10$ squares`, m`$10 \times 4 = 40$ m²`]
      },
      's5-b': {
        type: 'number',
        prompt: m`A trapezoid-shaped garden is drawn on a grid. Each grid unit stands for 3 ft. What is the real area?`,
        image: img('grid-trap2', 'Trapezoid on a grid with vertices (1, 1), (9, 1), (6, 5) and (2, 5).'),
        answer: '216', unit: 'ft²',
        hints: [m`Bases 8 and 4, height 4 (in units). Each square is 9 ft².`],
        steps: [m`$\frac{1}{2} \times 4 \times 12 = 24$ squares`, m`$24 \times 9 = 216$ ft²`]
      },
      's5-c': {
        type: 'number',
        prompt: m`A triangular sign is drawn on a grid. Each grid unit stands for 10 cm. What is the real area?`,
        image: img('grid-tri2', 'Right triangle on a grid with vertices (2, 1), (8, 1) and (2, 6).'),
        answer: '1500', unit: 'cm²',
        hints: [m`Real legs: 60 cm and 50 cm.`],
        steps: [m`$\frac{1}{2} \times 60 \times 50 = 1{,}500$`, m`**Answer:** $1{,}500$ cm² (15 squares $\times$ 100 cm²)`]
      },
      's6-a': {
        type: 'parts',
        prompt: m`A tank is a rectangular prism 4.5 m long, $w$ m wide, and 6 m tall.`,
        image: img('box-w2', 'Rectangular prism with length 4.5 m, height 6 m, and width w.'),
        parts: [
          { label: 'A', prompt: 'Write a simplified expression for the volume.', type: 'expr', answer: '27w', rules: { maxTerms: 1 } },
          { label: 'B', prompt: m`Find the volume when $w = 4$.`, type: 'number', answer: '108', unit: 'm³' }
        ],
        hints: [m`$4.5 \times 6 = 27$`],
        steps: [m`$V = 4.5 \times w \times 6 = 27w$`, m`$27 \times 4 = 108$ m³`]
      },
      's6-b': {
        type: 'number',
        prompt: m`A box is $2\frac{1}{2}$ ft long, 4 ft wide, and $1\frac{1}{2}$ ft tall. What is its volume?`,
        answer: '15', unit: 'ft³',
        hints: [m`$\frac{5}{2} \times 4 = 10$`],
        steps: [m`$\frac{5}{2} \times 4 \times \frac{3}{2} = 10 \times \frac{3}{2}$`, m`**Answer:** $15$ ft³`]
      },
      's6-c': {
        type: 'number',
        prompt: m`A cube has edges of 1.5 m. What is its volume?`,
        answer: '3.375', unit: 'm³',
        hints: [m`$1.5 \times 1.5 = 2.25$`],
        steps: [m`$2.25 \times 1.5 = 3.375$`, m`**Answer:** $3.375$ m³`]
      },
      's7-a': {
        type: 'mc',
        prompt: m`What is the surface area of the triangular prism?`,
        image: img('triprism2', 'Triangular prism. The triangle has legs 4 in. and 3 in. and a slanted side of 5 in. The prism is 10 in. long.'),
        options: ['132 in.²', '120 in.²', '126 in.²', '60 in.²'],
        correct: 0,
        hints: [m`2 triangles plus 3 rectangles.`],
        steps: [m`Triangles: $2 \times \frac{1}{2} \times 4 \times 3 = 12$. Rectangles: $(4 + 3 + 5) \times 10 = 120$`, m`**Answer:** $132$ in.²`]
      },
      's7-b': {
        type: 'number',
        prompt: m`Find the surface area of the rectangular prism.`,
        image: img('box2', 'Rectangular prism 6 ft long, 5 ft wide, and 2 ft tall.'),
        answer: '104', unit: 'ft²',
        hints: [m`$2(\ell w + \ell h + wh)$`],
        steps: [m`$2(30 + 12 + 10) = 2 \times 52$`, m`**Answer:** $104$ ft²`]
      },
      's7-c': {
        type: 'number',
        prompt: m`A tent is shaped like a triangular prism. What is its surface area, including the floor?`,
        image: img('tent2', 'Triangular prism tent. The front triangle has base 6 m, height 4 m, and two slanted sides of 5 m. The tent is 9 m long.'),
        answer: '168', unit: 'm²',
        hints: [m`Triangles: $2 \times \frac{1}{2} \times 6 \times 4$. Rectangles: $(5 + 5 + 6) \times 9$.`],
        steps: [m`Triangles: $24$. Rectangles: $16 \times 9 = 144$`, m`**Answer:** $168$ m²`]
      },
      's8-a': {
        type: 'mc',
        prompt: m`Which solid does this net fold into?`,
        image: img('net-pentpyr', 'Net made of one pentagon with a triangle attached to each of its five sides.'),
        options: ['Pentagonal pyramid', 'Pentagonal prism', 'Square pyramid', 'Triangular prism'],
        correct: 0,
        hints: [m`1 pentagon and 5 triangles.`],
        steps: [m`The pentagon is the base and the triangles meet at a point.`, m`**Answer:** pentagonal pyramid`]
      },
      's8-b': {
        type: 'mc',
        prompt: m`Which solid does this net fold into?`,
        image: img('net-box', 'Net made of six rectangles in a cross shape.'),
        options: ['Rectangular prism', 'Square pyramid', 'Triangular prism', 'Triangular pyramid'],
        correct: 0,
        hints: [m`6 rectangles, in 3 matching pairs.`],
        steps: [m`Six rectangular faces fold into a box.`, m`**Answer:** rectangular prism`]
      },
      's8-c': {
        type: 'mc',
        prompt: m`How many faces does the solid made from this net have?`,
        image: img('net-sqpyr', 'Net made of one square with a triangle attached to each of its four sides.'),
        options: ['5', '4', '6', '8'],
        correct: 0,
        hints: [m`Count every shape in the net.`],
        steps: [m`1 square + 4 triangles = 5 faces (a square pyramid).`, m`**Answer:** 5`]
      },
      's9-a': {
        type: 'number',
        prompt: m`Find the surface area of the square pyramid. The slant height of each triangular face is 6 cm.`,
        image: img('pyr2', 'Square pyramid with base edges of 8 cm and a slant height of 6 cm.'),
        answer: '160', unit: 'cm²',
        hints: [m`Base $8 \times 8$, plus 4 triangles $\frac{1}{2} \times 8 \times 6$.`],
        steps: [m`Base: $64$. Faces: $4 \times 24 = 96$`, m`**Answer:** $160$ cm²`]
      },
      's9-b': {
        type: 'number',
        prompt: m`A square pyramid has base edges of 5 in. Each triangular face has a slant height of 7 in. What is its surface area?`,
        answer: '95', unit: 'in.²',
        hints: [m`Base: $25$. Each face: $\frac{1}{2} \times 5 \times 7 = 17.5$.`],
        steps: [m`Faces: $4 \times 17.5 = 70$`, m`**Answer:** $25 + 70 = 95$ in.²`]
      },
      's9-c': {
        type: 'number',
        prompt: m`All 4 faces of a triangular pyramid are identical triangles with a base of 10 cm and a height of 8.7 cm. What is the surface area?`,
        answer: '174', unit: 'cm²',
        hints: [m`One face: $\frac{1}{2} \times 10 \times 8.7$.`],
        steps: [m`One face: $43.5$ cm²`, m`$4 \times 43.5 = 174$ cm²`]
      },
      's10-a': {
        type: 'parts',
        prompt: m`Ken makes this box **with no lid** from cardboard that is 12 in. by 10 in.`,
        image: img('open-box2', 'Rectangular box 8 in. long, 5 in. wide, and 3 in. tall.'),
        parts: [
          { label: 'A', prompt: 'Cardboard needed (no lid)', type: 'number', answer: '118', unit: 'in.²' },
          { label: 'B', prompt: 'Does Ken have enough?', type: 'mc', options: ['Yes', 'No'], correct: 0 }
        ],
        hints: [m`Bottom once, plus 4 sides. He has $12 \times 10 = 120$ in.²`],
        steps: [m`$40 + 2(24) + 2(15) = 118$ in.²`, m`$120 > 118$: **Yes**, with 2 in.² to spare.`]
      },
      's10-b': {
        type: 'parts',
        prompt: m`Mia wraps a closed box that is 6 in. long, 4 in. wide, and 4 in. tall. Her paper is 12 in. by 12 in.`,
        parts: [
          { label: 'A', prompt: 'Surface area of the box', type: 'number', answer: '128', unit: 'in.²' },
          { label: 'B', prompt: 'Paper left over (none wasted)', type: 'number', answer: '16', unit: 'in.²' }
        ],
        hints: [m`$2(24 + 24 + 16)$`],
        steps: [m`$SA = 2(6 \times 4 + 6 \times 4 + 4 \times 4) = 128$ in.²`, m`$144 - 128 = 16$ in.²`]
      },
      's10-c': {
        type: 'mc',
        prompt: m`A roof is a square pyramid with **no bottom**. The base edges are 5 m and the slant height is 9 m. A crew has 80 m² of shingles. Which is true?`,
        options: ['They are 10 m² short.', 'They have 10 m² extra.', 'They need 115 m².', 'They have exactly enough.'],
        correct: 0,
        hints: [m`Only the 4 triangles: $4 \times \frac{1}{2} \times 5 \times 9$.`],
        steps: [m`$4 \times 22.5 = 90$ m² needed`, m`$90 - 80 = 10$: **They are 10 m² short.**`]
      }
    }
  });
})();
