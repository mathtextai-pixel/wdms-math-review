/*
 * Grade 6 · Topic 7 Test Jeopardy — Area, Surface Area, and Volume
 *
 * Six categories, five point values, and TWO questions for every tile.
 * Each new game picks one of the two, so the board changes from game to game.
 * These questions are new: none come from the test, the study reviews, or the Mid-Topic game.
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
    id: 'g6-topic7',
    grade: 6,
    title: 'Topic 7 Test Jeopardy',
    subtitle: 'Area, Surface Area, and Volume',
    values: [100, 200, 300, 400, 500],

    categories: [
      /* ------------------------------------------------------------------ */
      {
        name: 'Area Basics',
        tiles: [
          [
            {
              q: m`Find the area of a parallelogram with base 12 m and height 4 m.`, a: m`$48$ m²`, key: '48',
              steps: [m`$A = bh$`, m`$12 \times 4 = 48$ m²`]
            },
            {
              q: m`Find the area of a triangle with base 12 m and height 4 m.`, a: m`$24$ m²`, key: '24',
              steps: [m`$A = \frac{1}{2}bh$`, m`$\frac{1}{2} \times 12 \times 4 = 24$ m²`]
            }
          ],
          [
            {
              q: m`A parallelogram has base 9 in., a slanted side of 7 in., and height 6 in. What is its area?`, a: m`$54$ in.²`, key: '54',
              steps: [m`Use the height (6 in.), not the slanted side.`, m`$9 \times 6 = 54$ in.²`]
            },
            {
              q: m`A triangle has base 13 cm and height 6 cm. What is its area?`, a: m`$39$ cm²`, key: '39',
              steps: [m`$\frac{1}{2} \times 6 = 3$`, m`$3 \times 13 = 39$ cm²`]
            }
          ],
          [
            {
              q: m`A right triangle has legs of $5\frac{1}{2}$ ft and 8 ft. What is its area?`, a: m`$22$ ft²`, key: '22',
              steps: [m`$\frac{1}{2} \times 8 = 4$`, m`$4 \times 5\frac{1}{2} = 22$ ft²`]
            },
            {
              q: m`A parallelogram has base 7.5 cm and height 4 cm. What is its area?`, a: m`$30$ cm²`, key: '30',
              steps: [m`$A = bh$`, m`$7.5 \times 4 = 30$ cm²`]
            }
          ],
          [
            {
              q: m`A rhombus has an area of 120 in.² and a height of 8 in. How long is each side?`, a: m`$15$ in.`, key: '15',
              steps: [m`$120 = b \times 8$`, m`$b = 15$ in. (all sides of a rhombus are equal)`]
            },
            {
              q: m`A triangle has an area of 56 m² and a base of 14 m. What is its height?`, a: m`$8$ m`, key: '8',
              steps: [m`$56 = \frac{1}{2} \times 14 \times h = 7h$`, m`$h = 8$ m`]
            }
          ],
          [
            {
              q: m`A triangle has a base of 3.6 m and a height of 150 cm. What is its area in square meters?`, a: m`$2.7$ m²`, key: '2.7',
              steps: [m`$150$ cm $= 1.5$ m`, m`$\frac{1}{2} \times 3.6 \times 1.5 = 2.7$ m²`]
            },
            {
              q: m`A parallelogram has a base of 2 ft and a height of 9 in. What is its area in square inches?`, a: m`$216$ in.²`, key: '216',
              steps: [m`$2$ ft $= 24$ in.`, m`$24 \times 9 = 216$ in.²`]
            }
          ]
        ]
      },
      /* ------------------------------------------------------------------ */
      {
        name: 'Trapezoids and Kites',
        tiles: [
          [
            {
              q: m`A trapezoid has bases 6 cm and 8 cm and height 4 cm. What is its area?`, a: m`$28$ cm²`, key: '28',
              steps: [m`$6 + 8 = 14$`, m`$\frac{1}{2} \times 4 \times 14 = 28$ cm²`]
            },
            {
              q: m`A kite has diagonals of 10 ft and 6 ft. What is its area?`, a: m`$30$ ft²`, key: '30',
              steps: [m`$A = \frac{1}{2}d_1 d_2$`, m`$\frac{1}{2} \times 10 \times 6 = 30$ ft²`]
            }
          ],
          [
            {
              q: m`A trapezoid has bases 12 m and 18 m and height 10 m. What is its area?`, a: m`$150$ m²`, key: '150',
              steps: [m`$12 + 18 = 30$`, m`$\frac{1}{2} \times 10 \times 30 = 150$ m²`]
            },
            {
              q: m`A kite has diagonals of 14 in. and 9 in. What is its area?`, a: m`$63$ in.²`, key: '63',
              steps: [m`$14 \times 9 = 126$`, m`$\frac{1}{2} \times 126 = 63$ in.²`]
            }
          ],
          [
            {
              q: m`A trapezoid has bases 3.5 ft and 6.5 ft and height 7 ft. What is its area?`, a: m`$35$ ft²`, key: '35',
              steps: [m`$3.5 + 6.5 = 10$`, m`$\frac{1}{2} \times 7 \times 10 = 35$ ft²`]
            },
            {
              q: m`A kite\'s long diagonal is split into 5 cm and 13 cm. The short diagonal is 12 cm. What is its area?`, a: m`$108$ cm²`, key: '108',
              steps: [m`Long diagonal: $5 + 13 = 18$ cm`, m`$\frac{1}{2} \times 12 \times 18 = 108$ cm²`]
            }
          ],
          [
            {
              q: m`A right trapezoid has bases 10 m and 16 m, a slanted side of 10 m, and a side of 8 m that is perpendicular to the bases. What is its area?`, a: m`$104$ m²`, key: '104',
              steps: [m`The height is the perpendicular side: 8 m.`, m`$\frac{1}{2} \times 8 \times (10 + 16) = 4 \times 26 = 104$ m²`]
            },
            {
              q: m`A kite with diagonals 20 cm and 15 cm is covered on the front **and** back. How much paper is used?`, a: m`$300$ cm²`, key: '300',
              steps: [m`One side: $\frac{1}{2} \times 20 \times 15 = 150$ cm²`, m`Both sides: $2 \times 150 = 300$ cm²`]
            }
          ],
          [
            {
              q: m`A trapezoid has an area of 60 in.². Its bases are 7 in. and 13 in. What is its height?`, a: m`$6$ in.`, key: '6',
              steps: [m`$60 = \frac{1}{2} \times h \times 20 = 10h$`, m`$h = 6$ in.`]
            },
            {
              q: m`A kite has an area of 42 m². One diagonal is 12 m. How long is the other?`, a: m`$7$ m`, key: '7',
              steps: [m`Double the area: $d_1 \times d_2 = 84$`, m`$84 \div 12 = 7$ m`]
            }
          ]
        ]
      },
      /* ------------------------------------------------------------------ */
      {
        name: 'Composite Area',
        tiles: [
          [
            {
              q: m`A square 9 ft on a side has a 2 ft by 2 ft square cut from a corner. What area is left?`, a: m`$77$ ft²`, key: '77',
              steps: [m`$9 \times 9 = 81$`, m`$81 - 4 = 77$ ft²`]
            },
            {
              q: m`A 10 m by 5 m rectangle has a 3 m by 3 m square cut from a corner. What area is left?`, a: m`$41$ m²`, key: '41',
              steps: [m`$10 \times 5 = 50$`, m`$50 - 9 = 41$ m²`]
            }
          ],
          [
            {
              q: m`An L-shape is a 7 by 2 rectangle joined to a 3 by 4 rectangle. What is its area?`, a: m`$26$ square units`, key: '26',
              steps: [m`$7 \times 2 = 14$ and $3 \times 4 = 12$`, m`$14 + 12 = 26$`]
            },
            {
              q: m`A T-shape is a 10 by 2 top bar on a 3 by 6 stem. What is its area?`, a: m`$38$ square units`, key: '38',
              steps: [m`$10 \times 2 = 20$ and $3 \times 6 = 18$`, m`$20 + 18 = 38$`]
            }
          ],
          [
            {
              q: m`A square with side $s = 12$ has a square with side $x = 5$ cut from a corner. Evaluate $s^2 - x^2$.`, a: m`$119$`, key: '119',
              steps: [m`$12^2 = 144$ and $5^2 = 25$`, m`$144 - 25 = 119$`]
            },
            {
              q: m`Evaluate $8(8 - x) + x(8 - x)$ when $x = 3$.`, a: m`$55$`, key: '55',
              steps: [m`$8 \times 5 + 3 \times 5 = 40 + 15$`, m`$= 55$ (same as $64 - 9$)`]
            }
          ],
          [
            {
              q: m`On a grid, a rectangle has vertices $(1, 1)$, $(7, 1)$, $(7, 5)$, $(1, 5)$. Each grid unit is 2 ft. What is its real area?`, a: m`$96$ ft²`, key: '96',
              steps: [m`Real sides: $6 \times 2 = 12$ ft and $4 \times 2 = 8$ ft`, m`$12 \times 8 = 96$ ft²`]
            },
            {
              q: m`On a grid, a triangle has vertices $(0, 0)$, $(4, 0)$, $(0, 6)$. Each grid unit is 5 m. What is its real area?`, a: m`$300$ m²`, key: '300',
              steps: [m`Real legs: $20$ m and $30$ m`, m`$\frac{1}{2} \times 20 \times 30 = 300$ m²`]
            }
          ],
          [
            {
              q: m`A house shape is a 10 ft by 8 ft rectangle with a triangle roof (base 10 ft, height 5 ft). What is its area?`, a: m`$105$ ft²`, key: '105',
              steps: [m`Rectangle: $80$ ft². Roof: $\frac{1}{2} \times 10 \times 5 = 25$ ft²`, m`$80 + 25 = 105$ ft²`]
            },
            {
              q: m`A 12 in. by 12 in. tile has a right triangle (legs 4 in. and 6 in.) cut from each of 2 corners. What area is left?`, a: m`$120$ in.²`, key: '120',
              steps: [m`Tile: $144$ in.². Each triangle: $\frac{1}{2} \times 4 \times 6 = 12$ in.²`, m`$144 - 2 \times 12 = 120$ in.²`]
            }
          ]
        ]
      },
      /* ------------------------------------------------------------------ */
      {
        name: 'Volume',
        tiles: [
          [
            {
              q: m`Find the volume of a box 5 cm by 4 cm by 3 cm.`, a: m`$60$ cm³`, key: '60',
              steps: [m`$V = \ell wh$`, m`$5 \times 4 \times 3 = 60$ cm³`]
            },
            {
              q: m`Find the volume of a cube with 4 in. edges.`, a: m`$64$ in.³`, key: '64',
              steps: [m`$V = s^3$`, m`$4 \times 4 \times 4 = 64$ in.³`]
            }
          ],
          [
            {
              q: m`Find the volume of a box $\frac{1}{2}$ ft by 6 ft by 3 ft.`, a: m`$9$ ft³`, key: '9',
              steps: [m`$\frac{1}{2} \times 6 = 3$`, m`$3 \times 3 = 9$ ft³`]
            },
            {
              q: m`Find the volume of a box 2.5 m by 2 m by 4 m.`, a: m`$20$ m³`, key: '20',
              steps: [m`$2.5 \times 2 = 5$`, m`$5 \times 4 = 20$ m³`]
            }
          ],
          [
            {
              q: m`Find the volume of a cube with $1\frac{1}{2}$ in. edges.`, a: m`$3\frac{3}{8}$ in.³`, key: '27/8',
              steps: [m`$\frac{3}{2} \times \frac{3}{2} \times \frac{3}{2} = \frac{27}{8}$`, m`$= 3\frac{3}{8}$ in.³`]
            },
            {
              q: m`Find the volume of a box $3\frac{1}{2}$ cm by 2 cm by $1\frac{1}{2}$ cm.`, a: m`$10\frac{1}{2}$ cm³`, key: '21/2',
              steps: [m`$3\frac{1}{2} \times 2 = 7$`, m`$7 \times 1\frac{1}{2} = 10\frac{1}{2}$ cm³`]
            }
          ],
          [
            {
              q: m`A box is 2.5 m by $w$ m by 4 m. Its volume is $10w$. What is the volume when $w = 3.5$?`, a: m`$35$ m³`, key: '35',
              steps: [m`$V = 2.5 \times 4 \times w = 10w$`, m`$10 \times 3.5 = 35$ m³`]
            },
            {
              q: m`A box is $\ell$ ft by 6 ft by 1.5 ft. What is the volume when $\ell = 7$?`, a: m`$63$ ft³`, key: '63',
              steps: [m`$V = 6 \times 1.5 \times \ell = 9\ell$`, m`$9 \times 7 = 63$ ft³`]
            }
          ],
          [
            {
              q: m`A box has a volume of 60 in.³. It is 5 in. long and 4 in. wide. How tall is it?`, a: m`$3$ in.`, key: '3',
              steps: [m`$5 \times 4 = 20$ in.² for the base`, m`$60 \div 20 = 3$ in.`]
            },
            {
              q: m`How many $\frac{1}{2}$-inch cubes fill a box 2 in. by 1 in. by 1 in.?`, a: m`$16$ cubes`, key: '16',
              steps: [m`Each edge holds: $4$, $2$, and $2$ half-inch cubes.`, m`$4 \times 2 \times 2 = 16$ cubes`]
            }
          ]
        ]
      },
      /* ------------------------------------------------------------------ */
      {
        name: 'Prism Surface Area',
        tiles: [
          [
            {
              q: m`What is the surface area of a cube with 3 cm edges?`, a: m`$54$ cm²`, key: '54',
              steps: [m`One face: $3 \times 3 = 9$ cm²`, m`6 faces: $6 \times 9 = 54$ cm²`]
            },
            {
              q: m`What is the surface area of a cube with 5 in. edges?`, a: m`$150$ in.²`, key: '150',
              steps: [m`One face: $5 \times 5 = 25$ in.²`, m`6 faces: $6 \times 25 = 150$ in.²`]
            }
          ],
          [
            {
              q: m`Find the surface area of a box 4 m by 3 m by 2 m.`, a: m`$52$ m²`, key: '52',
              steps: [m`$2(4 \times 3 + 4 \times 2 + 3 \times 2)$`, m`$= 2(12 + 8 + 6) = 52$ m²`]
            },
            {
              q: m`Find the surface area of a box 6 ft by 2 ft by 1 ft.`, a: m`$40$ ft²`, key: '40',
              steps: [m`$2(6 \times 2 + 6 \times 1 + 2 \times 1)$`, m`$= 2(12 + 6 + 2) = 40$ ft²`]
            }
          ],
          [
            {
              q: m`A triangular prism has triangle legs 3 in. and 4 in., slanted side 5 in., and length 6 in. What is its surface area?`, a: m`$84$ in.²`, key: '84',
              steps: [m`Triangles: $2 \times \frac{1}{2} \times 3 \times 4 = 12$`, m`Rectangles: $(3 + 4 + 5) \times 6 = 72$`, m`$12 + 72 = 84$ in.²`]
            },
            {
              q: m`A triangular prism has triangle legs 6 cm and 8 cm, slanted side 10 cm, and length 5 cm. What is its surface area?`, a: m`$168$ cm²`, key: '168',
              steps: [m`Triangles: $2 \times \frac{1}{2} \times 6 \times 8 = 48$`, m`Rectangles: $(6 + 8 + 10) \times 5 = 120$`, m`$48 + 120 = 168$ cm²`]
            }
          ],
          [
            {
              q: m`A box with **no lid** is 5 in. by 4 in. by 2 in. tall. How much material is needed?`, a: m`$56$ in.²`, key: '56',
              steps: [m`Bottom: $5 \times 4 = 20$`, m`Sides: $2(5 \times 2) + 2(4 \times 2) = 20 + 16 = 36$`, m`$20 + 36 = 56$ in.²`]
            },
            {
              q: m`A cube has a surface area of 96 cm². How long is each edge?`, a: m`$4$ cm`, key: '4',
              steps: [m`One face: $96 \div 6 = 16$ cm²`, m`$4 \times 4 = 16$, so the edge is 4 cm.`]
            }
          ],
          [
            {
              q: m`A box is $1\frac{1}{2}$ ft by 1 ft by $\frac{1}{2}$ ft. What is its surface area in square feet?`, a: m`$5\frac{1}{2}$ ft²`, key: '11/2',
              steps: [m`$\ell w = 1\frac{1}{2}$, $\ell h = \frac{3}{4}$, $wh = \frac{1}{2}$`, m`$2(1\frac{1}{2} + \frac{3}{4} + \frac{1}{2}) = 2 \times 2\frac{3}{4} = 5\frac{1}{2}$ ft²`]
            },
            {
              q: m`A box is 2.5 m by 2 m by 1.2 m. What is its surface area?`, a: m`$20.8$ m²`, key: '20.8',
              steps: [m`$\ell w = 5$, $\ell h = 3$, $wh = 2.4$`, m`$2(5 + 3 + 2.4) = 2 \times 10.4 = 20.8$ m²`]
            }
          ]
        ]
      },
      /* ------------------------------------------------------------------ */
      {
        name: 'Pyramids and Nets',
        tiles: [
          [
            {
              q: m`How many faces does a square pyramid have?`, a: m`$5$ faces`, key: '5',
              steps: [m`1 square base + 4 triangles`, m`$1 + 4 = 5$ faces`]
            },
            {
              q: m`How many faces does a triangular prism have?`, a: m`$5$ faces`, key: '5',
              steps: [m`2 triangle bases + 3 rectangles`, m`$2 + 3 = 5$ faces`]
            }
          ],
          [
            {
              q: m`A net has 1 hexagon and 6 triangles. How many faces does the solid have?`, a: m`$7$ faces (a hexagonal pyramid)`, key: '7',
              steps: [m`Each shape in a net is one face.`, m`$1 + 6 = 7$ faces`]
            },
            {
              q: m`A net has 2 pentagons and 5 rectangles. How many faces does the solid have?`, a: m`$7$ faces (a pentagonal prism)`, key: '7',
              steps: [m`Each shape in a net is one face.`, m`$2 + 5 = 7$ faces`]
            }
          ],
          [
            {
              q: m`A square pyramid has base edges of 4 cm and slant height 5 cm. What is its surface area?`, a: m`$56$ cm²`, key: '56',
              steps: [m`Base: $16$. Faces: $4 \times \frac{1}{2} \times 4 \times 5 = 40$`, m`$16 + 40 = 56$ cm²`]
            },
            {
              q: m`A square pyramid has base edges of 6 ft and slant height 4 ft. What is its surface area?`, a: m`$84$ ft²`, key: '84',
              steps: [m`Base: $36$. Faces: $4 \times \frac{1}{2} \times 6 \times 4 = 48$`, m`$36 + 48 = 84$ ft²`]
            }
          ],
          [
            {
              q: m`A triangular pyramid has 4 identical faces, each with base 8 in. and height 7 in. What is its surface area?`, a: m`$112$ in.²`, key: '112',
              steps: [m`One face: $\frac{1}{2} \times 8 \times 7 = 28$ in.²`, m`$4 \times 28 = 112$ in.²`]
            },
            {
              q: m`A square pyramid has base edges of 12 m and slant height 10 m. What is the area of just its 4 triangular faces?`, a: m`$240$ m²`, key: '240',
              steps: [m`One face: $\frac{1}{2} \times 12 \times 10 = 60$ m²`, m`$4 \times 60 = 240$ m²`]
            }
          ],
          [
            {
              q: m`A square pyramid has base edges of 9 cm and slant height 11 cm. What is its surface area?`, a: m`$279$ cm²`, key: '279',
              steps: [m`Base: $81$. One face: $\frac{1}{2} \times 9 \times 11 = 49.5$`, m`Faces: $4 \times 49.5 = 198$`, m`$81 + 198 = 279$ cm²`]
            },
            {
              q: m`A square pyramid has base edges of 7 m and slant height 9 m. What is its surface area?`, a: m`$175$ m²`, key: '175',
              steps: [m`Base: $49$. One face: $\frac{1}{2} \times 7 \times 9 = 31.5$`, m`Faces: $4 \times 31.5 = 126$`, m`$49 + 126 = 175$ m²`]
            }
          ]
        ]
      }
    ],

    finals: [
      {
        category: 'Surface Area',
        q: m`Jo paints all 6 faces of a box that is 4 ft by 3 ft by 2 ft. One can of paint covers 20 ft². How many cans must she buy?`,
        a: m`$3$ cans`,
        key: '3',
        steps: [
          m`$SA = 2(12 + 8 + 6) = 52$ ft²`,
          m`$52 \div 20 = 2.6$ cans`,
          m`She can only buy whole cans, so she needs **3** cans.`
        ]
      },
      {
        category: 'Volume',
        q: m`A sandbox is $3\frac{1}{2}$ m long, 2 m wide, and 0.3 m deep. Sand costs \$20 per cubic meter. How much does the sand cost?`,
        a: m`\$42`,
        key: '42',
        steps: [
          m`$V = 3.5 \times 2 \times 0.3$`,
          m`$3.5 \times 2 = 7$, and $7 \times 0.3 = 2.1$ m³`,
          m`Cost: $2.1 \times \$20 = \$42$`
        ]
      },
      {
        category: 'Pyramids',
        q: m`A square pyramid roof (no bottom) has base edges of 10 ft and slant height 8 ft. Shingles come in bundles that cover 33 ft². How many bundles are needed?`,
        a: m`$5$ bundles`,
        key: '5',
        steps: [
          m`4 faces: $4 \times \frac{1}{2} \times 10 \times 8 = 160$ ft²`,
          m`$160 \div 33 \approx 4.8$`,
          m`Round up: **5** bundles.`
        ]
      }
    ]
  });
})();
