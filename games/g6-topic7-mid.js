/*
 * Grade 6 · Topic 7 Mid-Topic Jeopardy — Area of Triangles, Quadrilaterals, and Polygons
 *
 * Six categories, five point values, and TWO questions for every tile.
 * Each new game picks one of the two, so the board changes from game to game.
 * These questions are new: none come from the quiz, the tests, or the study review.
 *
 *   q      the question
 *   a      the answer shown on screen
 *   steps  a short, step-by-step explanation (shown when "How to solve it" is tapped)
 *   key    the answer in plain form, used only by the checks
 *
 * Text rules:  $...$ is math,  \$ is a dollar sign,  **bold**.
 */
(function () {
  var m = String.raw;

  WDMS.registerGame({
    id: 'g6-topic7-mid',
    grade: 6,
    title: 'Topic 7 Mid-Topic Jeopardy',
    subtitle: 'Area of Triangles, Quadrilaterals, and Polygons',
    values: [100, 200, 300, 400, 500],

    categories: [
      /* ------------------------------------------------------------------ */
      {
        name: 'Shape Facts',
        tiles: [
          [
            {
              q: m`How many pairs of parallel sides does a rectangle have?`, a: m`$2$ pairs`, key: '2',
              steps: [m`Top and bottom are parallel. Left and right are parallel.`, m`That makes $2$ pairs.`]
            },
            {
              q: m`How many sides of a rhombus are the same length?`, a: m`All $4$ sides`, key: '4',
              steps: [m`A rhombus is a parallelogram with all sides equal.`, m`So all $4$ sides match.`]
            }
          ],
          [
            {
              q: m`How many pairs of parallel sides does a trapezoid have?`, a: m`$1$ pair`, key: '1',
              steps: [m`A trapezoid has exactly one pair of parallel sides.`, m`Those two sides are its bases.`]
            },
            {
              q: m`A kite\'s two diagonals cross. What angle do they make, in degrees?`, a: m`$90°$ (a right angle)`, key: '90',
              steps: [m`The diagonals of a kite are perpendicular.`, m`Perpendicular lines meet at $90°$.`]
            }
          ],
          [
            {
              q: m`You cut a parallelogram along one diagonal. How many matching triangles do you get?`, a: m`$2$ triangles`, key: '2',
              steps: [m`A diagonal splits a parallelogram into 2 identical triangles.`, m`That is why a triangle\'s area is $\frac{1}{2}bh$.`]
            },
            {
              q: m`A square is cut along both diagonals. How many triangles are made?`, a: m`$4$ triangles`, key: '4',
              steps: [m`Each diagonal cuts the square in half.`, m`Two diagonals together make $4$ triangles.`]
            }
          ],
          [
            {
              q: m`A parallelogram has a base of 8 cm, a slanted side of 5 cm, and a height of 4 cm. Which number do you multiply by 8 to find the area?`, a: m`$4$ (the height)`, key: '4',
              steps: [m`$A = bh$ uses the height, which makes a right angle with the base.`, m`The slanted side (5 cm) is not used. Multiply $8 \times 4$.`]
            },
            {
              q: m`A trapezoid has bases of 6 m and 10 m, slanted sides of 5 m, and a height of 4 m. What is the sum of the bases?`, a: m`$16$ m`, key: '16',
              steps: [m`The bases are the parallel sides: 6 m and 10 m.`, m`$6 + 10 = 16$ m`]
            }
          ],
          [
            {
              q: m`A kite has two short sides of 5 in. and two long sides of 9 in. What is its perimeter?`, a: m`$28$ in.`, key: '28',
              steps: [m`Perimeter: add all four sides.`, m`$5 + 5 + 9 + 9 = 28$ in.`]
            },
            {
              q: m`A rhombus has a perimeter of 36 ft. How long is one side?`, a: m`$9$ ft`, key: '9',
              steps: [m`All 4 sides of a rhombus are equal.`, m`$36 \div 4 = 9$ ft`]
            }
          ]
        ]
      },
      /* ------------------------------------------------------------------ */
      {
        name: 'Triangles',
        tiles: [
          [
            {
              q: m`Find the area of a triangle with base 10 ft and height 6 ft.`, a: m`$30$ ft²`, key: '30',
              steps: [m`$\frac{1}{2} \times 10 \times 6$`, m`$= 5 \times 6 = 30$ ft²`]
            },
            {
              q: m`Find the area of a triangle with base 8 cm and height 7 cm.`, a: m`$28$ cm²`, key: '28',
              steps: [m`$\frac{1}{2} \times 8 \times 7$`, m`$= 4 \times 7 = 28$ cm²`]
            }
          ],
          [
            {
              q: m`A right triangle has legs of 9 in. and 12 in. What is its area?`, a: m`$54$ in.²`, key: '54',
              steps: [m`The legs are the base and height.`, m`$\frac{1}{2} \times 9 \times 12 = 54$ in.²`]
            },
            {
              q: m`A right triangle has legs of 15 m and 4 m. What is its area?`, a: m`$30$ m²`, key: '30',
              steps: [m`The legs are the base and height.`, m`$\frac{1}{2} \times 15 \times 4 = 30$ m²`]
            }
          ],
          [
            {
              q: m`A triangle has base 5.6 m and height 3 m. What is its area?`, a: m`$8.4$ m²`, key: '8.4',
              steps: [m`$\frac{1}{2} \times 5.6 = 2.8$`, m`$2.8 \times 3 = 8.4$ m²`]
            },
            {
              q: m`A triangle has base 9 ft and height 4.2 ft. What is its area?`, a: m`$18.9$ ft²`, key: '18.9',
              steps: [m`$\frac{1}{2} \times 4.2 = 2.1$`, m`$2.1 \times 9 = 18.9$ ft²`]
            }
          ],
          [
            {
              q: m`A triangle has an area of 40 in.² and a base of 10 in. What is its height?`, a: m`$8$ in.`, key: '8',
              steps: [m`$40 = \frac{1}{2} \times 10 \times h = 5h$`, m`$h = 40 \div 5 = 8$ in.`]
            },
            {
              q: m`A triangle has an area of 36 cm² and a height of 8 cm. What is its base?`, a: m`$9$ cm`, key: '9',
              steps: [m`$36 = \frac{1}{2} \times b \times 8 = 4b$`, m`$b = 36 \div 4 = 9$ cm`]
            }
          ],
          [
            {
              q: m`A triangle has vertices at $(1, 2)$, $(9, 2)$, and $(4, 7)$. What is its area in square units?`, a: m`$20$ square units`, key: '20',
              steps: [m`Base: from $x = 1$ to $x = 9$ is $8$. Height: from $y = 2$ to $y = 7$ is $5$.`, m`$\frac{1}{2} \times 8 \times 5 = 20$`]
            },
            {
              q: m`A triangle has vertices at $(2, 1)$, $(2, 7)$, and $(7, 1)$. What is its area in square units?`, a: m`$15$ square units`, key: '15',
              steps: [m`It is a right triangle. Legs: $7 - 1 = 6$ and $7 - 2 = 5$.`, m`$\frac{1}{2} \times 6 \times 5 = 15$`]
            }
          ]
        ]
      },
      /* ------------------------------------------------------------------ */
      {
        name: 'Parallelograms',
        tiles: [
          [
            {
              q: m`Find the area of a parallelogram with base 9 m and height 5 m.`, a: m`$45$ m²`, key: '45',
              steps: [m`$A = bh$`, m`$9 \times 5 = 45$ m²`]
            },
            {
              q: m`Find the area of a parallelogram with base 11 in. and height 6 in.`, a: m`$66$ in.²`, key: '66',
              steps: [m`$A = bh$`, m`$11 \times 6 = 66$ in.²`]
            }
          ],
          [
            {
              q: m`A rhombus has sides of 7 cm and a height of 6 cm. What is its area?`, a: m`$42$ cm²`, key: '42',
              steps: [m`A rhombus is a parallelogram. Its base is a side: 7 cm.`, m`$7 \times 6 = 42$ cm²`]
            },
            {
              q: m`A rhombus has sides of 10 ft and a height of 8 ft. What is its area?`, a: m`$80$ ft²`, key: '80',
              steps: [m`Base = one side = 10 ft.`, m`$10 \times 8 = 80$ ft²`]
            }
          ],
          [
            {
              q: m`A parallelogram has base $4\frac{1}{2}$ yd and height 6 yd. What is its area?`, a: m`$27$ yd²`, key: '27',
              steps: [m`$4\frac{1}{2} \times 6 = 4 \times 6 + \frac{1}{2} \times 6$`, m`$= 24 + 3 = 27$ yd²`]
            },
            {
              q: m`A parallelogram has base 3.5 m and height 8 m. What is its area?`, a: m`$28$ m²`, key: '28',
              steps: [m`$A = bh = 3.5 \times 8$`, m`$= 28$ m²`]
            }
          ],
          [
            {
              q: m`A parallelogram has an area of 91 ft² and a base of 13 ft. What is its height?`, a: m`$7$ ft`, key: '7',
              steps: [m`$91 = 13 \times h$`, m`$h = 91 \div 13 = 7$ ft`]
            },
            {
              q: m`A parallelogram has an area of 108 cm² and a height of 9 cm. What is its base?`, a: m`$12$ cm`, key: '12',
              steps: [m`$108 = b \times 9$`, m`$b = 108 \div 9 = 12$ cm`]
            }
          ],
          [
            {
              q: m`A rhombus-shaped charm has an area of 22.5 mm² and a height of 4.5 mm. How long is each side?`, a: m`$5$ mm`, key: '5',
              steps: [m`$22.5 = b \times 4.5$`, m`$b = 22.5 \div 4.5 = 5$ mm. All sides of a rhombus are equal.`]
            },
            {
              q: m`A rhombus-shaped window has an area of 4.8 ft² and a height of 1.6 ft. How long is each side?`, a: m`$3$ ft`, key: '3',
              steps: [m`$4.8 = b \times 1.6$`, m`$b = 4.8 \div 1.6 = 3$ ft. All sides of a rhombus are equal.`]
            }
          ]
        ]
      },
      /* ------------------------------------------------------------------ */
      {
        name: 'Trapezoids',
        tiles: [
          [
            {
              q: m`A trapezoid has bases 4 ft and 8 ft and height 5 ft. What is its area?`, a: m`$30$ ft²`, key: '30',
              steps: [m`$4 + 8 = 12$`, m`$\frac{1}{2} \times 5 \times 12 = 30$ ft²`]
            },
            {
              q: m`A trapezoid has bases 3 m and 9 m and height 4 m. What is its area?`, a: m`$24$ m²`, key: '24',
              steps: [m`$3 + 9 = 12$`, m`$\frac{1}{2} \times 4 \times 12 = 24$ m²`]
            }
          ],
          [
            {
              q: m`A trapezoid has bases 10 in. and 14 in. and height 7 in. What is its area?`, a: m`$84$ in.²`, key: '84',
              steps: [m`$10 + 14 = 24$`, m`$\frac{1}{2} \times 7 \times 24 = 7 \times 12 = 84$ in.²`]
            },
            {
              q: m`A trapezoid has bases 5 cm and 13 cm and height 9 cm. What is its area?`, a: m`$81$ cm²`, key: '81',
              steps: [m`$5 + 13 = 18$`, m`$\frac{1}{2} \times 9 \times 18 = 9 \times 9 = 81$ cm²`]
            }
          ],
          [
            {
              q: m`A trapezoid has bases 6.5 m and 3.5 m and height 4 m. What is its area?`, a: m`$20$ m²`, key: '20',
              steps: [m`$6.5 + 3.5 = 10$`, m`$\frac{1}{2} \times 4 \times 10 = 20$ m²`]
            },
            {
              q: m`A trapezoid has bases 2.5 ft and 5.5 ft and height 3 ft. What is its area?`, a: m`$12$ ft²`, key: '12',
              steps: [m`$2.5 + 5.5 = 8$`, m`$\frac{1}{2} \times 3 \times 8 = 12$ ft²`]
            }
          ],
          [
            {
              q: m`A desk top is a trapezoid with bases 60 in. and 40 in. and a height of 24 in. What is its area?`, a: m`$1{,}200$ in.²`, key: '1200',
              steps: [m`$60 + 40 = 100$`, m`$\frac{1}{2} \times 24 \times 100 = 1{,}200$ in.²`]
            },
            {
              q: m`A garden is a trapezoid with bases 25 ft and 15 ft and a height of 12 ft. What is its area?`, a: m`$240$ ft²`, key: '240',
              steps: [m`$25 + 15 = 40$`, m`$\frac{1}{2} \times 12 \times 40 = 240$ ft²`]
            }
          ],
          [
            {
              q: m`A trapezoid has an area of 56 cm². Its bases are 6 cm and 8 cm. What is its height?`, a: m`$8$ cm`, key: '8',
              steps: [m`$56 = \frac{1}{2} \times h \times (6 + 8) = 7h$`, m`$h = 56 \div 7 = 8$ cm`]
            },
            {
              q: m`A trapezoid has an area of 45 ft². Its bases are 4 ft and 11 ft. What is its height?`, a: m`$6$ ft`, key: '6',
              steps: [m`$45 = \frac{1}{2} \times h \times (4 + 11) = 7.5h$`, m`$h = 45 \div 7.5 = 6$ ft`]
            }
          ]
        ]
      },
      /* ------------------------------------------------------------------ */
      {
        name: 'Kites',
        tiles: [
          [
            {
              q: m`A kite has diagonals of 6 in. and 10 in. What is its area?`, a: m`$30$ in.²`, key: '30',
              steps: [m`$A = \frac{1}{2}d_1 d_2$`, m`$\frac{1}{2} \times 6 \times 10 = 30$ in.²`]
            },
            {
              q: m`A kite has diagonals of 8 cm and 12 cm. What is its area?`, a: m`$48$ cm²`, key: '48',
              steps: [m`$A = \frac{1}{2}d_1 d_2$`, m`$\frac{1}{2} \times 8 \times 12 = 48$ cm²`]
            }
          ],
          [
            {
              q: m`A kite\'s long diagonal is split into 4 ft and 11 ft. Its short diagonal is 10 ft. What is its area?`, a: m`$75$ ft²`, key: '75',
              steps: [m`Long diagonal: $4 + 11 = 15$ ft`, m`$\frac{1}{2} \times 10 \times 15 = 75$ ft²`]
            },
            {
              q: m`A kite\'s long diagonal is split into 3 m and 9 m. Its short diagonal is 7 m. What is its area?`, a: m`$42$ m²`, key: '42',
              steps: [m`Long diagonal: $3 + 9 = 12$ m`, m`$\frac{1}{2} \times 7 \times 12 = 42$ m²`]
            }
          ],
          [
            {
              q: m`A kite with diagonals 14 in. and 20 in. is covered on the front **and** back. How much paper is needed?`, a: m`$280$ in.²`, key: '280',
              steps: [m`One side: $\frac{1}{2} \times 14 \times 20 = 140$ in.²`, m`Both sides: $2 \times 140 = 280$ in.²`]
            },
            {
              q: m`A kite with diagonals 9 cm and 16 cm is painted on the front **and** back. How much area is painted?`, a: m`$144$ cm²`, key: '144',
              steps: [m`One side: $\frac{1}{2} \times 9 \times 16 = 72$ cm²`, m`Both sides: $2 \times 72 = 144$ cm²`]
            }
          ],
          [
            {
              q: m`A kite has an area of 35 in.². One diagonal is 7 in. How long is the other diagonal?`, a: m`$10$ in.`, key: '10',
              steps: [m`Double the area: $d_1 \times d_2 = 70$`, m`$70 \div 7 = 10$ in.`]
            },
            {
              q: m`A kite has an area of 48 ft². One diagonal is 12 ft. How long is the other diagonal?`, a: m`$8$ ft`, key: '8',
              steps: [m`Double the area: $d_1 \times d_2 = 96$`, m`$96 \div 12 = 8$ ft`]
            }
          ],
          [
            {
              q: m`A kite has diagonals of 1.4 m and 0.9 m. What is its area?`, a: m`$0.63$ m²`, key: '0.63',
              steps: [m`$1.4 \times 0.9 = 1.26$`, m`$\frac{1}{2} \times 1.26 = 0.63$ m²`]
            },
            {
              q: m`A kite has diagonals of $2\frac{1}{2}$ ft and 2 ft. What is its area?`, a: m`$2\frac{1}{2}$ ft²`, key: '2.5',
              steps: [m`$\frac{1}{2} \times 2 = 1$`, m`$1 \times 2\frac{1}{2} = 2\frac{1}{2}$ ft²`]
            }
          ]
        ]
      },
      /* ------------------------------------------------------------------ */
      {
        name: 'Polygons',
        tiles: [
          [
            {
              q: m`An L-shape is made of a 5 by 3 rectangle and a 2 by 4 rectangle. What is its area?`, a: m`$23$ square units`, key: '23',
              steps: [m`$5 \times 3 = 15$ and $2 \times 4 = 8$`, m`$15 + 8 = 23$`]
            },
            {
              q: m`A shape is made of a 6 by 2 rectangle and a 3 by 3 square. What is its area?`, a: m`$21$ square units`, key: '21',
              steps: [m`$6 \times 2 = 12$ and $3 \times 3 = 9$`, m`$12 + 9 = 21$`]
            }
          ],
          [
            {
              q: m`A rectangle with vertices $(1, 1)$, $(7, 1)$, $(7, 5)$, $(1, 5)$ has a triangle on top with its peak at $(4, 8)$. What is the total area?`, a: m`$33$ square units`, key: '33',
              steps: [m`Rectangle: $6 \times 4 = 24$`, m`Triangle: base 6, height $8 - 5 = 3$: $\frac{1}{2} \times 6 \times 3 = 9$`, m`$24 + 9 = 33$`]
            },
            {
              q: m`A rectangle with vertices $(0, 0)$, $(8, 0)$, $(8, 3)$, $(0, 3)$ has a triangle on top with its peak at $(4, 7)$. What is the total area?`, a: m`$40$ square units`, key: '40',
              steps: [m`Rectangle: $8 \times 3 = 24$`, m`Triangle: base 8, height $7 - 3 = 4$: $\frac{1}{2} \times 8 \times 4 = 16$`, m`$24 + 16 = 40$`]
            }
          ],
          [
            {
              q: m`A 10 ft by 8 ft rug has a 2 ft by 2 ft square cut from one corner. What is the area left?`, a: m`$76$ ft²`, key: '76',
              steps: [m`Whole rug: $10 \times 8 = 80$ ft²`, m`Cut-out: $2 \times 2 = 4$ ft². $\;80 - 4 = 76$ ft²`]
            },
            {
              q: m`A 12 in. by 9 in. card has a 3 in. by 3 in. square cut from one corner. What is the area left?`, a: m`$99$ in.²`, key: '99',
              steps: [m`Whole card: $12 \times 9 = 108$ in.²`, m`Cut-out: $3 \times 3 = 9$ in.². $\;108 - 9 = 99$ in.²`]
            }
          ],
          [
            {
              q: m`A 9 m by 6 m rectangle has a triangle cut out with base 9 m and height 2 m. What area is left?`, a: m`$45$ m²`, key: '45',
              steps: [m`Rectangle: $9 \times 6 = 54$ m²`, m`Triangle: $\frac{1}{2} \times 9 \times 2 = 9$ m². $\;54 - 9 = 45$ m²`]
            },
            {
              q: m`A square with 10 cm sides has a triangle cut out with base 10 cm and height 4 cm. What area is left?`, a: m`$80$ cm²`, key: '80',
              steps: [m`Square: $10 \times 10 = 100$ cm²`, m`Triangle: $\frac{1}{2} \times 10 \times 4 = 20$ cm². $\;100 - 20 = 80$ cm²`]
            }
          ],
          [
            {
              q: m`A polygon has vertices $(1, 1)$, $(9, 1)$, $(9, 5)$, $(5, 8)$, $(1, 5)$. What is its area in square units?`, a: m`$44$ square units`, key: '44',
              steps: [m`Rectangle from $y = 1$ to $5$: $8 \times 4 = 32$`, m`Triangle on top: base 8, height $8 - 5 = 3$: $\frac{1}{2} \times 8 \times 3 = 12$`, m`$32 + 12 = 44$`]
            },
            {
              q: m`A polygon has vertices $(0, 0)$, $(6, 0)$, $(6, 4)$, $(3, 4)$, $(3, 7)$, $(0, 7)$. What is its area in square units?`, a: m`$33$ square units`, key: '33',
              steps: [m`Bottom rectangle: $6 \times 4 = 24$`, m`Top rectangle: $3 \times 3 = 9$`, m`$24 + 9 = 33$`]
            }
          ]
        ]
      }
    ],

    finals: [
      {
        category: 'Trapezoids',
        q: m`A trapezoid-shaped patio has bases of 14 ft and 22 ft and a height of 10 ft. Pavers cost \$4 per square foot. How much do the pavers cost?`,
        a: m`\$720`,
        key: '720',
        steps: [
          m`$14 + 22 = 36$`,
          m`Area: $\frac{1}{2} \times 10 \times 36 = 180$ ft²`,
          m`Cost: $180 \times \$4 = \$720$`
        ]
      },
      {
        category: 'Kites',
        q: m`A kite has diagonals of 18 in. and 24 in. Fabric costs \$0.05 per square inch. How much does fabric for the front **and** back cost?`,
        a: m`\$21.60`,
        key: '21.6',
        steps: [
          m`One side: $\frac{1}{2} \times 18 \times 24 = 216$ in.²`,
          m`Both sides: $2 \times 216 = 432$ in.²`,
          m`Cost: $432 \times \$0.05 = \$21.60$`
        ]
      },
      {
        category: 'Polygons',
        q: m`A wall is 12 ft wide and 8 ft tall. It has a 3 ft by 5 ft door and a triangular window with base 4 ft and height 3 ft. How many square feet of wall need paint?`,
        a: m`$75$ ft²`,
        key: '75',
        steps: [
          m`Wall: $12 \times 8 = 96$ ft²`,
          m`Door: $3 \times 5 = 15$ ft². Window: $\frac{1}{2} \times 4 \times 3 = 6$ ft²`,
          m`Paint: $96 - 15 - 6 = 75$ ft²`
        ]
      }
    ]
  });
})();
