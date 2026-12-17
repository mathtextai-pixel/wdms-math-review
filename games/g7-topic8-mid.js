/*
 * Grade 7 · Topic 8 Mid-Topic Jeopardy — Angles, Scale Drawings, and Circles
 *
 * Six categories, five point values, and TWO questions for every tile.
 * Each new game picks one of the two, so the board changes from game to game.
 * These questions are new: none come from the checkpoint, the tests, or the study review.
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
    id: 'g7-topic8-mid',
    grade: 7,
    title: 'Topic 8 Mid-Topic Jeopardy',
    subtitle: 'Angles, Scale Drawings, and Circles',
    values: [100, 200, 300, 400, 500],

    categories: [
      /* ------------------------------------------------------------------ */
      {
        name: 'Scale Drawings',
        tiles: [
          [
            {
              q: m`A map scale is 1 inch = 10 feet. A path is 4 inches long on the map. How long is the actual path?`, a: m`$40$ feet`, key: '40',
              steps: [m`Each inch stands for 10 feet.`, m`$4 \times 10 = 40$ feet`]
            },
            {
              q: m`A map scale is 1 cm = 5 km. Two towns are 7 cm apart on the map. What is the actual distance?`, a: m`$35$ km`, key: '35',
              steps: [m`Each centimeter stands for 5 km.`, m`$7 \times 5 = 35$ km`]
            }
          ],
          [
            {
              q: m`A map scale is 1 inch = 8 miles. A road is 2.5 inches long on the map. How long is the actual road?`, a: m`$20$ miles`, key: '20',
              steps: [m`Each inch stands for 8 miles.`, m`$2.5 \times 8 = 20$ miles`]
            },
            {
              q: m`A drawing uses 1 cm = 3 m. A wall is 4.5 cm long on the drawing. How long is the actual wall?`, a: m`$13.5$ m`, key: '13.5',
              steps: [m`Each centimeter stands for 3 m.`, m`$4.5 \times 3 = 13.5$ m`]
            }
          ],
          [
            {
              q: m`A drawing uses 1 in. = 6 ft. A room is 42 ft long. How long is it on the drawing?`, a: m`$7$ inches`, key: '7',
              steps: [m`Divide the actual length by 6 ft per inch.`, m`$42 \div 6 = 7$ inches`]
            },
            {
              q: m`A map uses 1 cm = 20 km. A trail is 130 km long. How long is it on the map?`, a: m`$6.5$ cm`, key: '6.5',
              steps: [m`Divide the actual length by 20 km per centimeter.`, m`$130 \div 20 = 6.5$ cm`]
            }
          ],
          [
            {
              q: m`A drawing uses 3 in. = 10 ft. A hallway is 7.5 inches long on the drawing. How long is the actual hallway?`, a: m`$25$ feet`, key: '25',
              steps: [m`$7.5 \div 3 = 2.5$ groups of 3 inches`, m`$2.5 \times 10 = 25$ feet`]
            },
            {
              q: m`A drawing uses 2 cm = 7 m. A fence is 9 cm long on the drawing. How long is the actual fence?`, a: m`$31.5$ m`, key: '31.5',
              steps: [m`$9 \div 2 = 4.5$ groups of 2 cm`, m`$4.5 \times 7 = 31.5$ m`]
            }
          ],
          [
            {
              q: m`A rectangular patio is 4 in. by 3 in. on a drawing with the scale 1 in. = 5 ft. What is the actual area of the patio?`, a: m`$300$ square feet`, key: '300',
              steps: [m`Actual sides: $4 \times 5 = 20$ ft and $3 \times 5 = 15$ ft`, m`Area: $20 \times 15 = 300$ square feet`]
            },
            {
              q: m`A rectangular garden is 6 cm by 2.5 cm on a drawing with the scale 1 cm = 2 m. What is the actual area of the garden?`, a: m`$60$ square meters`, key: '60',
              steps: [m`Actual sides: $6 \times 2 = 12$ m and $2.5 \times 2 = 5$ m`, m`Area: $12 \times 5 = 60$ square meters`]
            }
          ]
        ]
      },
      /* ------------------------------------------------------------------ */
      {
        name: 'Angle Pairs',
        tiles: [
          [
            {
              q: m`What is the complement of a $30^\circ$ angle?`, a: m`$60^\circ$`, key: '60',
              steps: [m`Complementary angles add to $90^\circ$.`, m`$90 - 30 = 60$`]
            },
            {
              q: m`What is the supplement of a $100^\circ$ angle?`, a: m`$80^\circ$`, key: '80',
              steps: [m`Supplementary angles add to $180^\circ$.`, m`$180 - 100 = 80$`]
            }
          ],
          [
            {
              q: m`Two lines cross. One angle measures $47^\circ$. What is the measure of the angle vertical to it?`, a: m`$47^\circ$`, key: '47',
              steps: [m`Vertical angles are across from each other.`, m`Vertical angles are equal, so it is $47^\circ$.`]
            },
            {
              q: m`What is the supplement of a $65^\circ$ angle?`, a: m`$115^\circ$`, key: '115',
              steps: [m`Supplementary angles add to $180^\circ$.`, m`$180 - 65 = 115$`]
            }
          ],
          [
            {
              q: m`What is the complement of an $18.5^\circ$ angle?`, a: m`$71.5^\circ$`, key: '71.5',
              steps: [m`Complementary angles add to $90^\circ$.`, m`$90 - 18.5 = 71.5$`]
            },
            {
              q: m`What is the supplement of a $99.5^\circ$ angle?`, a: m`$80.5^\circ$`, key: '80.5',
              steps: [m`Supplementary angles add to $180^\circ$.`, m`$180 - 99.5 = 80.5$`]
            }
          ],
          [
            {
              q: m`Two angles are supplementary and have the same measure. What is the measure of each angle?`, a: m`$90^\circ$ each`, key: '90',
              steps: [m`$x + x = 180$`, m`$2x = 180$, so $x = 90$`]
            },
            {
              q: m`Two angles are complementary and have the same measure. What is the measure of each angle?`, a: m`$45^\circ$ each`, key: '45',
              steps: [m`$x + x = 90$`, m`$2x = 90$, so $x = 45$`]
            }
          ],
          [
            {
              q: m`An angle is $20^\circ$ more than its complement. What is the measure of the angle?`, a: m`$55^\circ$`, key: '55',
              steps: [m`Let the complement be $c$. The angle is $c + 20$.`, m`$c + (c + 20) = 90$, so $2c = 70$ and $c = 35$`, m`The angle: $35 + 20 = 55^\circ$`]
            },
            {
              q: m`An angle is $40^\circ$ less than its supplement. What is the measure of the angle?`, a: m`$70^\circ$`, key: '70',
              steps: [m`Let the angle be $x$. Its supplement is $x + 40$.`, m`$x + (x + 40) = 180$, so $2x = 140$`, m`$x = 70^\circ$`]
            }
          ]
        ]
      },
      /* ------------------------------------------------------------------ */
      {
        name: 'Solve for x',
        tiles: [
          [
            {
              q: m`Two lines cross. Vertical angles measure $x^\circ$ and $72^\circ$. Find $x$.`, a: m`$x = 72$`, key: '72',
              steps: [m`Vertical angles are equal.`, m`$x = 72$`]
            },
            {
              q: m`Angles of $x^\circ$ and $38^\circ$ are complementary. Find $x$.`, a: m`$x = 52$`, key: '52',
              steps: [m`$x + 38 = 90$`, m`$x = 52$`]
            }
          ],
          [
            {
              q: m`Vertical angles measure $(2x)^\circ$ and $80^\circ$. Find $x$.`, a: m`$x = 40$`, key: '40',
              steps: [m`Vertical angles are equal: $2x = 80$`, m`$x = 40$`]
            },
            {
              q: m`Angles of $(x + 30)^\circ$ and $100^\circ$ are supplementary. Find $x$.`, a: m`$x = 50$`, key: '50',
              steps: [m`$x + 30 + 100 = 180$`, m`$x + 130 = 180$, so $x = 50$`]
            }
          ],
          [
            {
              q: m`Angles of $(3x)^\circ$ and $60^\circ$ are supplementary. Find $x$.`, a: m`$x = 40$`, key: '40',
              steps: [m`$3x + 60 = 180$`, m`$3x = 120$, so $x = 40$`]
            },
            {
              q: m`Angles of $(5x)^\circ$ and $45^\circ$ are complementary. Find $x$.`, a: m`$x = 9$`, key: '9',
              steps: [m`$5x + 45 = 90$`, m`$5x = 45$, so $x = 9$`]
            }
          ],
          [
            {
              q: m`Vertical angles measure $(2x + 15)^\circ$ and $75^\circ$. Find $x$.`, a: m`$x = 30$`, key: '30',
              steps: [m`$2x + 15 = 75$`, m`$2x = 60$, so $x = 30$`]
            },
            {
              q: m`Angles of $(4x - 20)^\circ$ and $40^\circ$ are supplementary. Find $x$.`, a: m`$x = 40$`, key: '40',
              steps: [m`$4x - 20 + 40 = 180$`, m`$4x + 20 = 180$, so $4x = 160$`, m`$x = 40$`]
            }
          ],
          [
            {
              q: m`Angles of $(3x + 10)^\circ$ and $(x + 30)^\circ$ are supplementary. Find $x$.`, a: m`$x = 35$`, key: '35',
              steps: [m`$3x + 10 + x + 30 = 180$`, m`$4x + 40 = 180$, so $4x = 140$`, m`$x = 35$`]
            },
            {
              q: m`Angles of $(2x + 5)^\circ$ and $(x + 10)^\circ$ are complementary. Find $x$.`, a: m`$x = 25$`, key: '25',
              steps: [m`$2x + 5 + x + 10 = 90$`, m`$3x + 15 = 90$, so $3x = 75$`, m`$x = 25$`]
            }
          ]
        ]
      },
      /* ------------------------------------------------------------------ */
      {
        name: 'Circumference',
        tiles: [
          [
            {
              q: m`A circle has a radius of 4 m. What is its diameter?`, a: m`$8$ m`, key: '8',
              steps: [m`The diameter is twice the radius.`, m`$2 \times 4 = 8$ m`]
            },
            {
              q: m`A circle has a diameter of 18 in. What is its radius?`, a: m`$9$ in.`, key: '9',
              steps: [m`The radius is half the diameter.`, m`$18 \div 2 = 9$ in.`]
            }
          ],
          [
            {
              q: m`A circle has a diameter of 10 cm. Use 3.14 for $\pi$. What is its circumference?`, a: m`$31.4$ cm`, key: '31.4',
              steps: [m`$C = \pi d$`, m`$3.14 \times 10 = 31.4$ cm`]
            },
            {
              q: m`A circle has a diameter of 5 ft. Use 3.14 for $\pi$. What is its circumference?`, a: m`$15.7$ ft`, key: '15.7',
              steps: [m`$C = \pi d$`, m`$3.14 \times 5 = 15.7$ ft`]
            }
          ],
          [
            {
              q: m`A circle has a radius of 7 in. Use $\frac{22}{7}$ for $\pi$. What is its circumference?`, a: m`$44$ in.`, key: '44',
              steps: [m`$C = 2\pi r$`, m`$2 \times \frac{22}{7} \times 7 = 44$ in.`]
            },
            {
              q: m`A circle has a radius of 3 m. Use 3.14 for $\pi$. What is its circumference?`, a: m`$18.84$ m`, key: '18.84',
              steps: [m`$C = 2\pi r$`, m`$2 \times 3.14 \times 3 = 18.84$ m`]
            }
          ],
          [
            {
              q: m`A circle has a circumference of 62.8 ft. Use 3.14 for $\pi$. What is its diameter?`, a: m`$20$ ft`, key: '20',
              steps: [m`$d = C \div \pi$`, m`$62.8 \div 3.14 = 20$ ft`]
            },
            {
              q: m`A circle has a circumference of 28.26 cm. Use 3.14 for $\pi$. What is its diameter?`, a: m`$9$ cm`, key: '9',
              steps: [m`$d = C \div \pi$`, m`$28.26 \div 3.14 = 9$ cm`]
            }
          ],
          [
            {
              q: m`A wheel has a diameter of 14 in. How far does it roll in 10 full turns? Use $\frac{22}{7}$ for $\pi$.`, a: m`$440$ in.`, key: '440',
              steps: [m`One turn: $C = \frac{22}{7} \times 14 = 44$ in.`, m`10 turns: $10 \times 44 = 440$ in.`]
            },
            {
              q: m`A circular track has a radius of 70 m. How far is 2 laps? Use $\frac{22}{7}$ for $\pi$.`, a: m`$880$ m`, key: '880',
              steps: [m`One lap: $C = 2 \times \frac{22}{7} \times 70 = 440$ m`, m`2 laps: $2 \times 440 = 880$ m`]
            }
          ]
        ]
      },
      /* ------------------------------------------------------------------ */
      {
        name: 'Triangle Rules',
        tiles: [
          [
            {
              q: m`A triangle has angles of $70^\circ$ and $60^\circ$. What is the third angle?`, a: m`$50^\circ$`, key: '50',
              steps: [m`The angles of a triangle add to $180^\circ$.`, m`$180 - 70 - 60 = 50$`]
            },
            {
              q: m`A right triangle has a $35^\circ$ angle. What is the third angle?`, a: m`$55^\circ$`, key: '55',
              steps: [m`The right angle is $90^\circ$, and all three add to $180^\circ$.`, m`$180 - 90 - 35 = 55$`]
            }
          ],
          [
            {
              q: m`How many different triangles can be drawn with sides of 3 cm, 4 cm, and 5 cm?`, a: m`$1$ triangle`, key: '1',
              steps: [m`$3 + 4 > 5$, so the sides make a triangle.`, m`Three side lengths fix the triangle: exactly 1.`]
            },
            {
              q: m`How many triangles can be drawn with sides of 2 cm, 3 cm, and 7 cm?`, a: m`$0$ (none)`, key: '0',
              steps: [m`The two short sides must add to more than the long side.`, m`$2 + 3 = 5 < 7$, so no triangle.`]
            }
          ],
          [
            {
              q: m`Two sides of a triangle are 4 in. and 9 in. What is the **greatest** whole-number length the third side can have?`, a: m`$12$ in.`, key: '12',
              steps: [m`The third side must be less than $4 + 9 = 13$.`, m`Greatest whole number less than 13: 12`]
            },
            {
              q: m`Two sides of a triangle are 5 ft and 8 ft. What is the **least** whole-number length the third side can have?`, a: m`$4$ ft`, key: '4',
              steps: [m`The third side must be more than $8 - 5 = 3$.`, m`Least whole number more than 3: 4`]
            }
          ],
          [
            {
              q: m`An isosceles triangle has a $40^\circ$ angle between its two equal sides. What is the measure of each of the other two angles?`, a: m`$70^\circ$`, key: '70',
              steps: [m`$180 - 40 = 140$ is left for the two equal angles.`, m`$140 \div 2 = 70$`]
            },
            {
              q: m`A right triangle has two equal acute angles. What is the measure of each one?`, a: m`$45^\circ$`, key: '45',
              steps: [m`$180 - 90 = 90$ is left for the two equal angles.`, m`$90 \div 2 = 45$`]
            }
          ],
          [
            {
              q: m`Two sides of a triangle are 6 cm and 10 cm. How many different whole-number lengths can the third side have?`, a: m`$11$ lengths (5 to 15 cm)`, key: '11',
              steps: [m`The third side must be more than $10 - 6 = 4$ and less than $10 + 6 = 16$.`, m`Whole numbers 5, 6, …, 15`, m`That is $15 - 5 + 1 = 11$ lengths.`]
            },
            {
              q: m`Two sides of a triangle are 3 m and 7 m. How many different whole-number lengths can the third side have?`, a: m`$5$ lengths (5 to 9 m)`, key: '5',
              steps: [m`The third side must be more than $7 - 3 = 4$ and less than $7 + 3 = 10$.`, m`Whole numbers 5, 6, 7, 8, 9`, m`That is 5 lengths.`]
            }
          ]
        ]
      },
      /* ------------------------------------------------------------------ */
      {
        name: 'Quadrilaterals',
        tiles: [
          [
            {
              q: m`How many right angles does a rectangle have?`, a: m`$4$`, key: '4',
              steps: [m`A rectangle is a quadrilateral with all right angles.`, m`It has 4 right angles.`]
            },
            {
              q: m`How many pairs of parallel sides does a parallelogram have?`, a: m`$2$ pairs`, key: '2',
              steps: [m`Opposite sides of a parallelogram are parallel.`, m`It has 2 pairs of parallel sides.`]
            }
          ],
          [
            {
              q: m`The angles of any quadrilateral add up to how many degrees?`, a: m`$360^\circ$`, key: '360',
              steps: [m`A diagonal splits a quadrilateral into 2 triangles.`, m`$2 \times 180 = 360$`]
            },
            {
              q: m`How many pairs of parallel sides does a trapezoid have?`, a: m`Exactly $1$ pair`, key: '1',
              steps: [m`A trapezoid has exactly one pair of parallel sides.`, m`The answer is 1.`]
            }
          ],
          [
            {
              q: m`A quadrilateral has angles of $90^\circ$, $90^\circ$, and $120^\circ$. What is the fourth angle?`, a: m`$60^\circ$`, key: '60',
              steps: [m`The four angles add to $360^\circ$.`, m`$360 - 90 - 90 - 120 = 60$`]
            },
            {
              q: m`A quadrilateral has angles of $100^\circ$, $80^\circ$, and $75^\circ$. What is the fourth angle?`, a: m`$105^\circ$`, key: '105',
              steps: [m`The four angles add to $360^\circ$.`, m`$360 - 100 - 80 - 75 = 105$`]
            }
          ],
          [
            {
              q: m`One angle of a parallelogram is $65^\circ$. What is the measure of an angle **next to** it?`, a: m`$115^\circ$`, key: '115',
              steps: [m`Angles next to each other in a parallelogram add to $180^\circ$.`, m`$180 - 65 = 115$`]
            },
            {
              q: m`One angle of a rhombus is $50^\circ$. What is the measure of the angle **across** from it?`, a: m`$50^\circ$`, key: '50',
              steps: [m`Opposite angles of a rhombus are equal.`, m`So it is also $50^\circ$.`]
            }
          ],
          [
            {
              q: m`A kite has two equal angles of $120^\circ$ and a third angle of $50^\circ$. What is the fourth angle?`, a: m`$70^\circ$`, key: '70',
              steps: [m`The four angles add to $360^\circ$.`, m`$360 - 120 - 120 - 50 = 70$`]
            },
            {
              q: m`The angles of a quadrilateral are $x^\circ$, $(2x)^\circ$, $(3x)^\circ$, and $(4x)^\circ$. Find $x$.`, a: m`$x = 36$`, key: '36',
              steps: [m`$x + 2x + 3x + 4x = 360$`, m`$10x = 360$, so $x = 36$`]
            }
          ]
        ]
      }
    ],

    finals: [
      {
        category: 'Scale Drawings',
        q: m`A map uses the scale 2 cm = 15 km. Two cities are 9 cm apart on the map. A car drives between them at 90 km per hour. How many hours does the trip take?`,
        a: m`$0.75$ hour (45 minutes)`,
        key: '0.75',
        steps: [
          m`$9 \div 2 = 4.5$ groups of 2 cm`,
          m`Distance: $4.5 \times 15 = 67.5$ km`,
          m`Time: $67.5 \div 90 = 0.75$ hour`
        ]
      },
      {
        category: 'Angles',
        q: m`Two lines cross. One angle measures $(6x - 4)^\circ$ and an angle next to it measures $(4x + 14)^\circ$. What is the measure of the **larger** angle?`,
        a: m`$98^\circ$`,
        key: '98',
        steps: [
          m`Angles next to each other on a line are supplementary.`,
          m`$6x - 4 + 4x + 14 = 180$, so $10x + 10 = 180$ and $x = 17$`,
          m`$6(17) - 4 = 98$ and $4(17) + 14 = 82$`,
          m`The larger angle is $98^\circ$.`
        ]
      },
      {
        category: 'Circles',
        q: m`A bike wheel has a diameter of 24 inches. How many full turns does it make to roll 150.72 feet? Use 3.14 for $\pi$.`,
        a: m`$24$ turns`,
        key: '24',
        steps: [
          m`One turn: $C = 3.14 \times 24 = 75.36$ in.`,
          m`$150.72$ ft $= 150.72 \times 12 = 1{,}808.64$ in.`,
          m`$1{,}808.64 \div 75.36 = 24$ turns`
        ]
      }
    ]
  });
})();
