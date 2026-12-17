/*
 * Grade 6 · Topic 2 Test Jeopardy — Integers, Rational Numbers, and the Coordinate Plane
 *
 * Six categories, five point values, and TWO questions for every tile.
 * Each new game picks one of the two, so the board changes from game to game.
 * These questions are new: none come from the test, the quizzes, the study reviews, or the Mid-Topic game.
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
    id: 'g6-topic2',
    grade: 6,
    title: 'Topic 2 Test Jeopardy',
    subtitle: 'Integers, Rational Numbers, and the Coordinate Plane',
    values: [100, 200, 300, 400, 500],

    categories: [
      /* ------------------------------------------------------------------ */
      {
        name: 'Opposites and Absolute Value',
        tiles: [
          [
            {
              q: m`What is the opposite of $-21$?`, a: m`$21$`, key: '21',
              steps: [m`Opposites are the same distance from 0 on opposite sides.`, m`The opposite of $-21$ is $21$.`]
            },
            {
              q: m`Find $\lvert -37\rvert $.`, a: m`$37$`, key: '37',
              steps: [m`Absolute value is the distance from 0.`, m`$-37$ is 37 units from 0, so $\lvert -37\rvert = 37$.`]
            }
          ],
          [
            {
              q: m`Find $\lvert -4.8\rvert $.`, a: m`$4.8$`, key: '4.8',
              steps: [m`Absolute value is the distance from 0.`, m`$\lvert -4.8\rvert = 4.8$`]
            },
            {
              q: m`What is the opposite of $3\frac{1}{3}$?`, a: m`$-3\frac{1}{3}$`, key: '-10/3',
              steps: [m`Opposites are the same distance from 0 on opposite sides.`, m`The opposite of $3\frac{1}{3}$ is $-3\frac{1}{3}$.`]
            }
          ],
          [
            {
              q: m`Point $A$ is at $-8$. Point $B$ is at the opposite of $A$. How far apart are $A$ and $B$?`, a: m`$16$ units`, key: '16',
              steps: [m`$B$ is at $8$.`, m`$8 + 8 = 16$ units`]
            },
            {
              q: m`Point $C$ is at $2.75$. Point $D$ is at the opposite of $C$. How far apart are $C$ and $D$?`, a: m`$5.5$ units`, key: '5.5',
              steps: [m`$D$ is at $-2.75$.`, m`$2.75 + 2.75 = 5.5$ units`]
            }
          ],
          [
            {
              q: m`Find $\lvert -15\rvert - \lvert 6\rvert $.`, a: m`$9$`, key: '9',
              steps: [m`$\lvert -15\rvert = 15$ and $\lvert 6\rvert = 6$`, m`$15 - 6 = 9$`]
            },
            {
              q: m`Find $\lvert -2.5\rvert + \lvert -4.5\rvert $.`, a: m`$7$`, key: '7',
              steps: [m`$\lvert -2.5\rvert = 2.5$ and $\lvert -4.5\rvert = 4.5$`, m`$2.5 + 4.5 = 7$`]
            }
          ],
          [
            {
              q: m`On a number line, $a = -5$ and $b = 3$. What is $\lvert a\rvert - \lvert b\rvert $?`, a: m`$2$`, key: '2',
              steps: [m`$\lvert a\rvert = 5$ and $\lvert b\rvert = 3$`, m`$5 - 3 = 2$`]
            },
            {
              q: m`On a number line, $a = -1.5$ and $b = 4$. How many units apart are $a$ and $b$?`, a: m`$5.5$ units`, key: '5.5',
              steps: [m`From $-1.5$ to 0 is $1.5$. From 0 to 4 is 4.`, m`$1.5 + 4 = 5.5$ units`]
            }
          ]
        ]
      },
      /* ------------------------------------------------------------------ */
      {
        name: 'Compare and Order',
        tiles: [
          [
            {
              q: m`Which is greater: $-7$ or $-4$?`, a: m`$-4$`, key: '-4',
              steps: [m`$-4$ is to the right of $-7$ on a number line.`, m`So $-4 > -7$.`]
            },
            {
              q: m`Which is less: $-0.9$ or $0.1$?`, a: m`$-0.9$`, key: '-0.9',
              steps: [m`A negative number is less than a positive number.`, m`So $-0.9 < 0.1$.`]
            }
          ],
          [
            {
              q: m`Write $-\frac{9}{4}$ as a decimal.`, a: m`$-2.25$`, key: '-2.25',
              steps: [m`$9 \div 4 = 2.25$`, m`So $-\frac{9}{4} = -2.25$.`]
            },
            {
              q: m`Write $\frac{7}{5}$ as a decimal.`, a: m`$1.4$`, key: '1.4',
              steps: [m`$7 \div 5 = 1.4$`, m`So $\frac{7}{5} = 1.4$.`]
            }
          ],
          [
            {
              q: m`Which is greater: $-\frac{5}{8}$ or $-0.6$?`, a: m`$-0.6$`, key: '-0.6',
              steps: [m`$-\frac{5}{8} = -0.625$`, m`$-0.6$ is closer to 0, so $-0.6 > -0.625$.`]
            },
            {
              q: m`Which is less: $-1\frac{2}{5}$ or $-1.35$?`, a: m`$-1\frac{2}{5}$`, key: '-1.4',
              steps: [m`$-1\frac{2}{5} = -1.4$`, m`$-1.4$ is farther left, so $-1.4 < -1.35$.`]
            }
          ],
          [
            {
              q: m`Order from least to greatest: $\;\frac{3}{2},\; -0.5,\; -\frac{5}{4},\; 1$. Which number is **first**?`, a: m`$-\frac{5}{4},\; -0.5,\; 1,\; \frac{3}{2}$ (first: $-\frac{5}{4}$)`, key: '-1.25',
              steps: [m`Decimals: $1.5,\; -0.5,\; -1.25,\; 1$`, m`Least to greatest: $-1.25,\; -0.5,\; 1,\; 1.5$`]
            },
            {
              q: m`Order from greatest to least: $\;-2.1,\; \frac{1}{4},\; -\frac{11}{5},\; 0$. Which number is **last**?`, a: m`$\frac{1}{4},\; 0,\; -2.1,\; -\frac{11}{5}$ (last: $-\frac{11}{5}$)`, key: '-2.2',
              steps: [m`$-\frac{11}{5} = -2.2$ and $\frac{1}{4} = 0.25$`, m`Greatest to least: $0.25,\; 0,\; -2.1,\; -2.2$`]
            }
          ],
          [
            {
              q: m`Name a number that is **between** $-3.6$ and $-3.5$.`, a: m`Sample: $-3.55$`, key: '-3.55',
              steps: [m`Think of hundredths: $-3.60$ and $-3.50$.`, m`Any number between them works, such as $-3.55$.`]
            },
            {
              q: m`What number is halfway between $-\frac{3}{4}$ and $-\frac{1}{4}$?`, a: m`$-\frac{1}{2}$`, key: '-1/2',
              steps: [m`$-\frac{3}{4} = -0.75$ and $-\frac{1}{4} = -0.25$`, m`Halfway: $-0.5 = -\frac{1}{2}$`]
            }
          ]
        ]
      },
      /* ------------------------------------------------------------------ */
      {
        name: 'Distance on the Plane',
        tiles: [
          [
            {
              q: m`How far apart are $(3, 5)$ and $(3, 1)$?`, a: m`$4$ units`, key: '4',
              steps: [m`The $x$-coordinates match, so look at the $y$-coordinates.`, m`$5 - 1 = 4$ units`]
            },
            {
              q: m`How far apart are $(-6, 2)$ and $(-1, 2)$?`, a: m`$5$ units`, key: '5',
              steps: [m`The $y$-coordinates match, so look at the $x$-coordinates.`, m`Both are negative: $6 - 1 = 5$ units`]
            }
          ],
          [
            {
              q: m`How far apart are $(-4, -3)$ and $(5, -3)$?`, a: m`$9$ units`, key: '9',
              steps: [m`The $y$-coordinates match. The $x$-coordinates have opposite signs.`, m`$4 + 5 = 9$ units`]
            },
            {
              q: m`How far apart are $(2, -7)$ and $(2, 4)$?`, a: m`$11$ units`, key: '11',
              steps: [m`The $x$-coordinates match. The $y$-coordinates have opposite signs.`, m`$7 + 4 = 11$ units`]
            }
          ],
          [
            {
              q: m`How far apart are $(-2.5, 6)$ and $(4, 6)$?`, a: m`$6.5$ units`, key: '6.5',
              steps: [m`Opposite signs, so add absolute values.`, m`$2.5 + 4 = 6.5$ units`]
            },
            {
              q: m`How far apart are $(1, -3.5)$ and $(1, 1.5)$?`, a: m`$5$ units`, key: '5',
              steps: [m`Opposite signs, so add absolute values.`, m`$3.5 + 1.5 = 5$ units`]
            }
          ],
          [
            {
              q: m`Point $P$ is at $(4, -2)$. Point $Q$ is 7 units to the left of $P$. What is the $x$-coordinate of $Q$?`, a: m`$-3$, so $Q(-3, -2)$`, key: '-3',
              steps: [m`Moving left subtracts from $x$.`, m`$4 - 7 = -3$`]
            },
            {
              q: m`Point $M$ is at $(-1, 3)$. Point $N$ is 8 units below $M$. What is the $y$-coordinate of $N$?`, a: m`$-5$, so $N(-1, -5)$`, key: '-5',
              steps: [m`Moving down subtracts from $y$.`, m`$3 - 8 = -5$`]
            }
          ],
          [
            {
              q: m`A store is at $(-12, 9)$ and a park is at $(-12, -15)$ on a city map. Each unit is 1 block. How many blocks apart are they?`, a: m`$24$ blocks`, key: '24',
              steps: [m`The $x$-coordinates match. The $y$-coordinates have opposite signs.`, m`$9 + 15 = 24$ blocks`]
            },
            {
              q: m`A school is at $(-7.5, -4)$ and a library is at $(10, -4)$. Each unit is 1 mile. How many miles apart are they?`, a: m`$17.5$ miles`, key: '17.5',
              steps: [m`The $y$-coordinates match. The $x$-coordinates have opposite signs.`, m`$7.5 + 10 = 17.5$ miles`]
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
              q: m`A rectangle has vertices $(0, 0)$, $(6, 0)$, $(6, 3)$, and $(0, 3)$. What is its perimeter?`, a: m`$18$ units`, key: '18',
              steps: [m`Length $6$, width $3$.`, m`$6 + 3 + 6 + 3 = 18$ units`]
            },
            {
              q: m`A square has vertices $(0, 0)$, $(4, 0)$, $(4, 4)$, and $(0, 4)$. What is its area?`, a: m`$16$ square units`, key: '16',
              steps: [m`Each side is 4 units.`, m`$4 \times 4 = 16$ square units`]
            }
          ],
          [
            {
              q: m`A rectangle has vertices $(-3, 2)$, $(4, 2)$, $(4, -1)$, and $(-3, -1)$. What is its perimeter?`, a: m`$20$ units`, key: '20',
              steps: [m`Length: $3 + 4 = 7$. Width: $2 + 1 = 3$.`, m`$7 + 3 + 7 + 3 = 20$ units`]
            },
            {
              q: m`A rectangle has vertices $(-5, 1)$, $(2, 1)$, $(2, -3)$, and $(-5, -3)$. What is its perimeter?`, a: m`$22$ units`, key: '22',
              steps: [m`Length: $5 + 2 = 7$. Width: $1 + 3 = 4$.`, m`$7 + 4 + 7 + 4 = 22$ units`]
            }
          ],
          [
            {
              q: m`A square has vertices $(-2, -2)$, $(2, -2)$, $(2, 2)$, and $(-2, 2)$. What is its perimeter?`, a: m`$16$ units`, key: '16',
              steps: [m`One side: $2 + 2 = 4$ units.`, m`$4 \times 4 = 16$ units`]
            },
            {
              q: m`A rectangle has vertices $(-4, 5)$, $(1, 5)$, $(1, -1)$, and $(-4, -1)$. What is its area?`, a: m`$30$ square units`, key: '30',
              steps: [m`Length: $4 + 1 = 5$. Width: $5 + 1 = 6$.`, m`$5 \times 6 = 30$ square units`]
            }
          ],
          [
            {
              q: m`Three vertices of a rectangle are $(-6, 4)$, $(3, 4)$, and $(3, -2)$. What is the $x$-coordinate of the fourth vertex?`, a: m`$-6$, so $(-6, -2)$`, key: '-6',
              steps: [m`The fourth vertex is below $(-6, 4)$, so it has the same $x$.`, m`It is left of $(3, -2)$, so it has the same $y$: $(-6, -2)$.`]
            },
            {
              q: m`Three vertices of a rectangle are $(-1, -5)$, $(-1, 2)$, and $(4, 2)$. What is the $y$-coordinate of the fourth vertex?`, a: m`$-5$, so $(4, -5)$`, key: '-5',
              steps: [m`The fourth vertex is below $(4, 2)$, so it has the same $x$: 4.`, m`It is right of $(-1, -5)$, so it has the same $y$: $(4, -5)$.`]
            }
          ],
          [
            {
              q: m`A rectangle has vertices $(-2.5, 1.5)$, $(3.5, 1.5)$, $(3.5, -2.5)$, and $(-2.5, -2.5)$. What is its perimeter?`, a: m`$20$ units`, key: '20',
              steps: [m`Length: $2.5 + 3.5 = 6$. Width: $1.5 + 2.5 = 4$.`, m`$6 + 4 + 6 + 4 = 20$ units`]
            },
            {
              q: m`A rectangle has a perimeter of 26 units. Two of its vertices are $(-2, 3)$ and $(6, 3)$. How long is each of its shorter sides?`, a: m`$5$ units`, key: '5',
              steps: [m`Side from $(-2, 3)$ to $(6, 3)$: $2 + 6 = 8$ units.`, m`$26 - 8 - 8 = 10$, so each other side is $10 \div 2 = 5$ units.`]
            }
          ]
        ]
      },
      /* ------------------------------------------------------------------ */
      {
        name: 'Reflections',
        tiles: [
          [
            {
              q: m`Reflect $(5, 2)$ across the $x$-axis. What is the new $y$-coordinate?`, a: m`$-2$, so $(5, -2)$`, key: '-2',
              steps: [m`Across the $x$-axis, keep $x$ and change the sign of $y$.`, m`$(5, 2) \to (5, -2)$`]
            },
            {
              q: m`Reflect $(-3, 6)$ across the $y$-axis. What is the new $x$-coordinate?`, a: m`$3$, so $(3, 6)$`, key: '3',
              steps: [m`Across the $y$-axis, change the sign of $x$ and keep $y$.`, m`$(-3, 6) \to (3, 6)$`]
            }
          ],
          [
            {
              q: m`In which quadrant is $(-4, -9)$? Give the quadrant number.`, a: m`Quadrant III`, key: '3',
              steps: [m`Negative $x$ and negative $y$.`, m`That is Quadrant III.`]
            },
            {
              q: m`In which quadrant is $(7, -1)$? Give the quadrant number.`, a: m`Quadrant IV`, key: '4',
              steps: [m`Positive $x$ and negative $y$.`, m`That is Quadrant IV.`]
            }
          ],
          [
            {
              q: m`Reflect $(-2.5, -4)$ across the $x$-axis. What is the new $y$-coordinate?`, a: m`$4$, so $(-2.5, 4)$`, key: '4',
              steps: [m`Across the $x$-axis, keep $x$ and change the sign of $y$.`, m`$(-2.5, -4) \to (-2.5, 4)$`]
            },
            {
              q: m`Reflect $(6.5, -1)$ across the $y$-axis. What is the new $x$-coordinate?`, a: m`$-6.5$, so $(-6.5, -1)$`, key: '-6.5',
              steps: [m`Across the $y$-axis, change the sign of $x$ and keep $y$.`, m`$(6.5, -1) \to (-6.5, -1)$`]
            }
          ],
          [
            {
              q: m`$(4, 3)$ is reflected across the $x$-axis and then across the $y$-axis. In which quadrant does it end up? Give the quadrant number.`, a: m`Quadrant III, at $(-4, -3)$`, key: '3',
              steps: [m`Across the $x$-axis: $(4, -3)$`, m`Across the $y$-axis: $(-4, -3)$, Quadrant III`]
            },
            {
              q: m`$(-5, 2)$ is reflected across both axes. In which quadrant does it end up? Give the quadrant number.`, a: m`Quadrant IV, at $(5, -2)$`, key: '4',
              steps: [m`Across both axes, both signs change.`, m`$(-5, 2) \to (5, -2)$, Quadrant IV`]
            }
          ],
          [
            {
              q: m`$(-3, 4)$ is reflected across the $y$-axis. How far is the new point from $(-3, 4)$?`, a: m`$6$ units`, key: '6',
              steps: [m`The new point is $(3, 4)$.`, m`From $-3$ to $3$: $3 + 3 = 6$ units`]
            },
            {
              q: m`$(2, -5)$ is reflected across the $x$-axis. How far is the new point from $(2, -5)$?`, a: m`$10$ units`, key: '10',
              steps: [m`The new point is $(2, 5)$.`, m`From $-5$ to $5$: $5 + 5 = 10$ units`]
            }
          ]
        ]
      },
      /* ------------------------------------------------------------------ */
      {
        name: 'Map Clues',
        tiles: [
          [
            {
              q: m`On a map, the gym is at $(2, 3)$. The pool is 4 units to the right of the gym. What is the $x$-coordinate of the pool?`, a: m`$6$, so $(6, 3)$`, key: '6',
              steps: [m`Moving right adds to $x$.`, m`$2 + 4 = 6$`]
            },
            {
              q: m`On a map, the bakery is at $(-1, 5)$. The bank is 6 units below the bakery. What is the $y$-coordinate of the bank?`, a: m`$-1$, so $(-1, -1)$`, key: '-1',
              steps: [m`Moving down subtracts from $y$.`, m`$5 - 6 = -1$`]
            }
          ],
          [
            {
              q: m`A diver is at $(0, -12)$ and a boat is at $(0, 5)$ on a grid. Each unit is 1 foot. How far apart are they?`, a: m`$17$ feet`, key: '17',
              steps: [m`The $x$-coordinates match. The $y$-coordinates have opposite signs.`, m`$12 + 5 = 17$ feet`]
            },
            {
              q: m`A tent is at $(-9, 2)$ and a lake is at $(6, 2)$ on a grid. Each unit is 1 mile. How far apart are they?`, a: m`$15$ miles`, key: '15',
              steps: [m`The $y$-coordinates match. The $x$-coordinates have opposite signs.`, m`$9 + 6 = 15$ miles`]
            }
          ],
          [
            {
              q: m`A swing is 3 units to the right of $(-5, 2)$ and 6 units above $(-2, -4)$. What is the $y$-coordinate of the swing?`, a: m`$2$, so $(-2, 2)$`, key: '2',
              steps: [m`3 right of $(-5, 2)$: $(-2, 2)$`, m`6 above $(-2, -4)$: $(-2, 2)$. Both match.`]
            },
            {
              q: m`A slide is 5 units to the left of $(4, -1)$ and 4 units below $(-1, 3)$. What is the $x$-coordinate of the slide?`, a: m`$-1$, so $(-1, -1)$`, key: '-1',
              steps: [m`5 left of $(4, -1)$: $(-1, -1)$`, m`4 below $(-1, 3)$: $(-1, -1)$. Both match.`]
            }
          ],
          [
            {
              q: m`Sam walks from $(-3, -2)$ to $(-3, 4)$, then to $(5, 4)$. How many units does he walk in all?`, a: m`$14$ units`, key: '14',
              steps: [m`First part: $2 + 4 = 6$ units`, m`Second part: $3 + 5 = 8$ units`, m`$6 + 8 = 14$ units`]
            },
            {
              q: m`Lia walks from $(1, 6)$ to $(1, -2)$, then to $(-4, -2)$. How many units does she walk in all?`, a: m`$13$ units`, key: '13',
              steps: [m`First part: $6 + 2 = 8$ units`, m`Second part: $1 + 4 = 5$ units`, m`$8 + 5 = 13$ units`]
            }
          ],
          [
            {
              q: m`A point is in Quadrant II, 4 units from $(1.5, 2.5)$ on the same horizontal line. What is its $x$-coordinate?`, a: m`$-2.5$, so $(-2.5, 2.5)$`, key: '-2.5',
              steps: [m`Quadrant II has a negative $x$, so move left.`, m`$1.5 - 4 = -2.5$`]
            },
            {
              q: m`A point is in Quadrant III, 3 units from $(-2.5, 1.5)$ on the same vertical line. What is its $y$-coordinate?`, a: m`$-1.5$, so $(-2.5, -1.5)$`, key: '-1.5',
              steps: [m`Quadrant III has a negative $y$, so move down.`, m`$1.5 - 3 = -1.5$`]
            }
          ]
        ]
      }
    ],

    finals: [
      {
        category: 'Polygons',
        q: m`Three vertices of a rectangle are $(-4.5, 3)$, $(2.5, 3)$, and $(2.5, -2)$. What is the area of the rectangle?`,
        a: m`$35$ square units`,
        key: '35',
        steps: [
          m`Length: from $-4.5$ to $2.5$ is $4.5 + 2.5 = 7$ units.`,
          m`Width: from $3$ to $-2$ is $3 + 2 = 5$ units.`,
          m`Area: $7 \times 5 = 35$ square units`
        ]
      },
      {
        category: 'Absolute Value',
        q: m`Order from least to greatest: $\;\lvert -2.5\rvert ,\; -3,\; -\lvert 4\rvert ,\; \lvert 1.5\rvert $. Which number is **second**?`,
        a: m`$-\lvert 4\rvert ,\; -3,\; \lvert 1.5\rvert ,\; \lvert -2.5\rvert $ (second: $-3$)`,
        key: '-3',
        steps: [
          m`$\lvert -2.5\rvert = 2.5$, $\;-\lvert 4\rvert = -4$, $\;\lvert 1.5\rvert = 1.5$`,
          m`The values are $2.5,\; -3,\; -4,\; 1.5$.`,
          m`Least to greatest: $-4,\; -3,\; 1.5,\; 2.5$. The second is $-3$.`
        ]
      },
      {
        category: 'Reflections',
        q: m`$(-3, 5)$ is reflected across the $x$-axis. How far apart are the original point and its reflection?`,
        a: m`$10$ units`,
        key: '10',
        steps: [
          m`Across the $x$-axis: $(-3, 5) \to (-3, -5)$`,
          m`The $x$-coordinates match. From $5$ to $-5$ crosses 0.`,
          m`$5 + 5 = 10$ units`
        ]
      }
    ]
  });
})();
