/*
 * Grade 6 · Topic 4 Mid-Topic Jeopardy — Write and Solve Equations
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
    id: 'g6-topic4-mid',
    grade: 6,
    title: 'Topic 4 Mid-Topic Jeopardy',
    subtitle: 'Write and Solve Equations',
    values: [100, 200, 300, 400, 500],

    categories: [
      /* ------------------------------------------------------------------ */
      {
        name: 'Inverse Operations',
        tiles: [
          [
            {
              q: m`To solve $x + 14 = 30$, what number do you subtract from both sides?`, a: m`$14$`, key: '14',
              steps: [
                m`14 is **added** to $x$.`,
                m`Subtraction undoes addition, so subtract 14 from both sides.`,
                m`$x = 30 - 14 = 16$`
              ]
            },
            {
              q: m`To solve $n \div 6 = 5$, what number do you multiply both sides by?`, a: m`$6$`, key: '6',
              steps: [
                m`$n$ is **divided** by 6.`,
                m`Multiplication undoes division, so multiply both sides by 6.`,
                m`$n = 5 \times 6 = 30$`
              ]
            }
          ],
          [
            {
              q: m`Solve $x - 9 = 20$. What did you do to both sides?`, a: m`Add 9; $\;x = 29$`, key: '29',
              steps: [
                m`9 is subtracted from $x$. Addition undoes subtraction.`,
                m`Add 9 to both sides: $x - 9 + 9 = 20 + 9$`,
                m`$x = 29$`
              ]
            },
            {
              q: m`Solve $7y = 63$. What did you do to both sides?`, a: m`Divide by 7; $\;y = 9$`, key: '9',
              steps: [
                m`$y$ is multiplied by 7. Division undoes multiplication.`,
                m`Divide both sides by 7: $7y \div 7 = 63 \div 7$`,
                m`$y = 9$`
              ]
            }
          ],
          [
            {
              q: m`The pan balance shows $12 + 9 = 21$. If 4 is subtracted from the left side, what must be subtracted from the right side to keep it balanced?`, a: m`$4$`, key: '4',
              steps: [
                m`An equation is like a balance: both sides must change the same way.`,
                m`$12 + 9 - 4 = 21 - 4$`,
                m`Subtract 4 from the right side too. Both sides equal 17.`
              ]
            },
            {
              q: m`Solve $15 = k + 6$.`, a: m`$k = 9$`, key: '9',
              steps: [
                m`6 is added to $k$, so subtract 6 from both sides.`,
                m`$15 - 6 = k + 6 - 6$`,
                m`$9 = k$`
              ]
            }
          ],
          [
            {
              q: m`If $4p = 28$, what is $12p$?`, a: m`$84$`, key: '84',
              steps: [
                m`$12p$ is 3 times $4p$.`,
                m`Multiply both sides by 3: $4p \times 3 = 28 \times 3$`,
                m`$12p = 84$`
              ]
            },
            {
              q: m`If $n - 5 = 11$, what is $n + 5$?`, a: m`$21$`, key: '21',
              steps: [
                m`Solve first: add 5 to both sides, so $n = 16$.`,
                m`Then $n + 5 = 16 + 5$`,
                m`$= 21$`
              ]
            }
          ],
          [
            {
              q: m`If $10r = 45$, what is $2r$?`, a: m`$9$`, key: '9',
              steps: [
                m`$2r$ is $10r$ divided by 5.`,
                m`Divide both sides by 5: $10r \div 5 = 45 \div 5$`,
                m`$2r = 9$`
              ]
            },
            {
              q: m`If $y + 8 = 20$, what is $y - 8$?`, a: m`$4$`, key: '4',
              steps: [
                m`Solve first: subtract 8 from both sides, so $y = 12$.`,
                m`Then $y - 8 = 12 - 8$`,
                m`$= 4$`
              ]
            }
          ]
        ]
      },

      /* ------------------------------------------------------------------ */
      {
        name: 'Add and Subtract Equations',
        tiles: [
          [
            {
              q: m`Solve $x + 9 = 15$.`, a: m`$x = 6$`, key: '6',
              steps: [
                m`Subtract 9 from both sides.`,
                m`$x = 15 - 9 = 6$`,
                m`Check: $6 + 9 = 15$ ✓`
              ]
            },
            {
              q: m`Solve $a - 7 = 12$.`, a: m`$a = 19$`, key: '19',
              steps: [
                m`Add 7 to both sides.`,
                m`$a = 12 + 7 = 19$`,
                m`Check: $19 - 7 = 12$ ✓`
              ]
            }
          ],
          [
            {
              q: m`Solve $50 = t + 28$.`, a: m`$t = 22$`, key: '22',
              steps: [
                m`Subtract 28 from both sides.`,
                m`$50 - 28 = t$`,
                m`$t = 22$`
              ]
            },
            {
              q: m`Solve $34 = k - 16$.`, a: m`$k = 50$`, key: '50',
              steps: [
                m`Add 16 to both sides.`,
                m`$34 + 16 = k$`,
                m`$k = 50$`
              ]
            }
          ],
          [
            {
              q: m`Solve $m + 145 = 300$.`, a: m`$m = 155$`, key: '155',
              steps: [
                m`Subtract 145 from both sides.`,
                m`$m = 300 - 145 = 155$`,
                m`Check: $155 + 145 = 300$ ✓`
              ]
            },
            {
              q: m`Solve $p - 238 = 411$.`, a: m`$p = 649$`, key: '649',
              steps: [
                m`Add 238 to both sides.`,
                m`$p = 411 + 238 = 649$`,
                m`Check: $649 - 238 = 411$ ✓`
              ]
            }
          ],
          [
            {
              q: m`Lucas had some stickers. He got 35 more and now has 92. Write and solve an equation to find how many he started with.`, a: m`$s + 35 = 92$; $\;57$ stickers`, key: '57',
              steps: [
                m`Let $s$ be the starting number: $s + 35 = 92$`,
                m`Subtract 35 from both sides: $s = 92 - 35$`,
                m`$s = 57$ stickers`
              ]
            },
            {
              q: m`A fish tank lost 18 gallons of water and now holds 47 gallons. Write and solve an equation to find how much it held before.`, a: m`$g - 18 = 47$; $\;65$ gallons`, key: '65',
              steps: [
                m`Let $g$ be the starting amount: $g - 18 = 47$`,
                m`Add 18 to both sides: $g = 47 + 18$`,
                m`$g = 65$ gallons`
              ]
            }
          ],
          [
            {
              q: m`A family drove 120 miles on Monday, 95 miles on Tuesday, and $d$ miles on Wednesday. They drove 340 miles in all. How far did they drive on Wednesday?`, a: m`$125$ miles`, key: '125',
              steps: [
                m`Add the known days: $120 + 95 = 215$`,
                m`Equation: $215 + d = 340$`,
                m`Subtract 215 from both sides: $d = 125$ miles`
              ]
            },
            {
              q: m`A store had some shirts. It sold 48 on Monday and 37 on Tuesday. Now 65 are left. How many shirts did it have at the start?`, a: m`$150$ shirts`, key: '150',
              steps: [
                m`Shirts sold: $48 + 37 = 85$`,
                m`Equation: $s - 85 = 65$`,
                m`Add 85 to both sides: $s = 150$ shirts`
              ]
            }
          ]
        ]
      },

      /* ------------------------------------------------------------------ */
      {
        name: 'Multiply and Divide Equations',
        tiles: [
          [
            {
              q: m`Solve $6n = 54$.`, a: m`$n = 9$`, key: '9',
              steps: [
                m`Divide both sides by 6.`,
                m`$n = 54 \div 6 = 9$`,
                m`Check: $6 \times 9 = 54$ ✓`
              ]
            },
            {
              q: m`Solve $y \div 4 = 8$.`, a: m`$y = 32$`, key: '32',
              steps: [
                m`Multiply both sides by 4.`,
                m`$y = 8 \times 4 = 32$`,
                m`Check: $32 \div 4 = 8$ ✓`
              ]
            }
          ],
          [
            {
              q: m`Solve $96 = 12k$.`, a: m`$k = 8$`, key: '8',
              steps: [
                m`Divide both sides by 12.`,
                m`$96 \div 12 = k$`,
                m`$k = 8$`
              ]
            },
            {
              q: m`Solve $15 = h \div 3$.`, a: m`$h = 45$`, key: '45',
              steps: [
                m`Multiply both sides by 3.`,
                m`$15 \times 3 = h$`,
                m`$h = 45$`
              ]
            }
          ],
          [
            {
              q: m`Solve $25x = 1{,}375$.`, a: m`$x = 55$`, key: '55',
              steps: [
                m`Divide both sides by 25.`,
                m`$x = 1{,}375 \div 25 = 55$`,
                m`Check: $25 \times 55 = 1{,}375$ ✓`
              ]
            },
            {
              q: m`Solve $144 \div w = 9$.`, a: m`$w = 16$`, key: '16',
              steps: [
                m`If $144 \div w = 9$, then $9w = 144$.`,
                m`Divide both sides by 9: $w = 144 \div 9$`,
                m`$w = 16$`
              ]
            }
          ],
          [
            {
              q: m`A class collected 1,152 cans in 32 days. It collected the same number each day. How many cans did it collect each day?`, a: m`$36$ cans`, key: '36',
              steps: [
                m`Let $c$ be the cans each day: $32c = 1{,}152$`,
                m`Divide both sides by 32: $c = 1{,}152 \div 32$`,
                m`$c = 36$ cans`
              ]
            },
            {
              q: m`A ribbon is cut into 8 equal pieces. Each piece is 14 inches long. How long was the ribbon?`, a: m`$112$ inches`, key: '112',
              steps: [
                m`Let $r$ be the ribbon's length: $r \div 8 = 14$`,
                m`Multiply both sides by 8: $r = 14 \times 8$`,
                m`$r = 112$ inches`
              ]
            }
          ],
          [
            {
              q: m`A printer prints 18 pages per minute. How many minutes does it take to print 405 pages?`, a: m`$22.5$ minutes`, key: '22.5',
              steps: [
                m`Let $t$ be the minutes: $18t = 405$`,
                m`Divide both sides by 18: $t = 405 \div 18$`,
                m`$t = 22.5$ minutes`
              ]
            },
            {
              q: m`Six friends split a bill equally. Each pays \$14.75. What was the total bill?`, a: m`$\$88.50$`, key: '88.5',
              steps: [
                m`Let $b$ be the bill: $b \div 6 = 14.75$`,
                m`Multiply both sides by 6: $b = 14.75 \times 6$`,
                m`$b = 88.50$, so the bill was \$88.50`
              ]
            }
          ]
        ]
      },

      /* ------------------------------------------------------------------ */
      {
        name: 'Fractions and Decimals',
        tiles: [
          [
            {
              q: m`Solve $x + 2.5 = 7.1$.`, a: m`$x = 4.6$`, key: '4.6',
              steps: [
                m`Subtract 2.5 from both sides.`,
                m`$x = 7.1 - 2.5$`,
                m`$x = 4.6$`
              ]
            },
            {
              q: m`Solve $y - 1.75 = 3.5$.`, a: m`$y = 5.25$`, key: '5.25',
              steps: [
                m`Add 1.75 to both sides.`,
                m`$y = 3.5 + 1.75$`,
                m`$y = 5.25$`
              ]
            }
          ],
          [
            {
              q: m`Solve $0.4n = 2$.`, a: m`$n = 5$`, key: '5',
              steps: [
                m`Divide both sides by 0.4.`,
                m`$n = 2 \div 0.4$, which is the same as $20 \div 4$`,
                m`$n = 5$`
              ]
            },
            {
              q: m`Solve $k \div 2.5 = 6$.`, a: m`$k = 15$`, key: '15',
              steps: [
                m`Multiply both sides by 2.5.`,
                m`$k = 6 \times 2.5$`,
                m`$k = 15$`
              ]
            }
          ],
          [
            {
              q: m`Solve $w - \frac{1}{2} = 3\frac{1}{4}$.`, a: m`$w = 3\frac{3}{4}$`, key: '15/4',
              steps: [
                m`Add $\frac{1}{2}$ to both sides.`,
                m`Use a common denominator: $3\frac{1}{4} + \frac{2}{4}$`,
                m`$w = 3\frac{3}{4}$`
              ]
            },
            {
              q: m`Solve $\frac{2}{3} + m = 1\frac{5}{6}$.`, a: m`$m = 1\frac{1}{6}$`, key: '7/6',
              steps: [
                m`Subtract $\frac{2}{3}$ from both sides.`,
                m`Use a common denominator: $1\frac{5}{6} - \frac{4}{6}$`,
                m`$m = 1\frac{1}{6}$`
              ]
            }
          ],
          [
            {
              q: m`Solve $\frac{2}{5}x = 8$.`, a: m`$x = 20$`, key: '20',
              steps: [
                m`Multiply both sides by the reciprocal of $\frac{2}{5}$, which is $\frac{5}{2}$.`,
                m`$x = 8 \times \frac{5}{2} = \frac{40}{2}$`,
                m`$x = 20$`
              ]
            },
            {
              q: m`Solve $\frac{3}{4}p = \frac{9}{10}$.`, a: m`$p = 1\frac{1}{5}$`, key: '6/5',
              steps: [
                m`Multiply both sides by $\frac{4}{3}$, the reciprocal of $\frac{3}{4}$.`,
                m`$p = \frac{9}{10} \times \frac{4}{3} = \frac{36}{30}$`,
                m`$\frac{36}{30} = \frac{6}{5} = 1\frac{1}{5}$`
              ]
            }
          ],
          [
            {
              q: m`Solve $1\frac{1}{2}y = 4\frac{1}{2}$.`, a: m`$y = 3$`, key: '3',
              steps: [
                m`Write improper fractions: $\frac{3}{2}y = \frac{9}{2}$`,
                m`Multiply both sides by $\frac{2}{3}$: $y = \frac{9}{2} \times \frac{2}{3} = \frac{18}{6}$`,
                m`$y = 3$`
              ]
            },
            {
              q: m`Solve $2\frac{1}{4}h = 3\frac{3}{4}$.`, a: m`$h = 1\frac{2}{3}$`, key: '5/3',
              steps: [
                m`Write improper fractions: $\frac{9}{4}h = \frac{15}{4}$`,
                m`Multiply both sides by $\frac{4}{9}$: $h = \frac{15}{4} \times \frac{4}{9} = \frac{15}{9}$`,
                m`$\frac{15}{9} = \frac{5}{3} = 1\frac{2}{3}$`
              ]
            }
          ]
        ]
      },

      /* ------------------------------------------------------------------ */
      {
        name: 'Write the Equation',
        tiles: [
          [
            {
              q: m`**A number plus 12 equals 30.** Write and solve an equation.`, a: m`$n + 12 = 30$; $\;n = 18$`, key: '18',
              steps: [
                m`Equation: $n + 12 = 30$`,
                m`Subtract 12 from both sides.`,
                m`$n = 18$`
              ]
            },
            {
              q: m`**A number times 7 is 56.** Write and solve an equation.`, a: m`$7n = 56$; $\;n = 8$`, key: '8',
              steps: [
                m`Equation: $7n = 56$`,
                m`Divide both sides by 7.`,
                m`$n = 8$`
              ]
            }
          ],
          [
            {
              q: m`**A number divided by 5 is 9.** Write and solve an equation.`, a: m`$n \div 5 = 9$; $\;n = 45$`, key: '45',
              steps: [
                m`Equation: $n \div 5 = 9$`,
                m`Multiply both sides by 5.`,
                m`$n = 45$`
              ]
            },
            {
              q: m`**13 less than a number is 20.** Write and solve an equation.`, a: m`$n - 13 = 20$; $\;n = 33$`, key: '33',
              steps: [
                m`“13 less than a number” means $n - 13$.`,
                m`Equation: $n - 13 = 20$. Add 13 to both sides.`,
                m`$n = 33$`
              ]
            }
          ],
          [
            {
              q: m`Mia paid \$7.50 for 6 packs of cards that each cost the same. Write and solve an equation to find the cost of each pack.`, a: m`$6p = 7.50$; $\;\$1.25$`, key: '1.25',
              steps: [
                m`Equation: $6p = 7.50$`,
                m`Divide both sides by 6: $p = 7.50 \div 6$`,
                m`$p = 1.25$, so each pack costs \$1.25`
              ]
            },
            {
              q: m`After spending \$14.80, Jo has \$25.20 left. Write and solve an equation to find how much she started with.`, a: m`$s - 14.80 = 25.20$; $\;\$40$`, key: '40',
              steps: [
                m`Equation: $s - 14.80 = 25.20$`,
                m`Add 14.80 to both sides: $s = 25.20 + 14.80$`,
                m`$s = 40$, so she started with \$40`
              ]
            }
          ],
          [
            {
              q: m`A recipe uses $\frac{3}{4}$ cup of flour per batch. You used 6 cups. Write and solve an equation to find how many batches you made.`, a: m`$\frac{3}{4}b = 6$; $\;8$ batches`, key: '8',
              steps: [
                m`Equation: $\frac{3}{4}b = 6$`,
                m`Multiply both sides by $\frac{4}{3}$: $b = 6 \times \frac{4}{3} = \frac{24}{3}$`,
                m`$b = 8$ batches`
              ]
            },
            {
              q: m`Diego ran 2.6 miles less than Sam. Diego ran 4.9 miles. Write and solve an equation to find how far Sam ran.`, a: m`$s - 2.6 = 4.9$; $\;7.5$ miles`, key: '7.5',
              steps: [
                m`Diego's distance is Sam's distance minus 2.6: $s - 2.6 = 4.9$`,
                m`Add 2.6 to both sides: $s = 4.9 + 2.6$`,
                m`$s = 7.5$ miles`
              ]
            }
          ],
          [
            {
              q: m`**A fraction, $f$, multiplied by 6 equals $\frac{3}{4}$.** Write and solve an equation.`, a: m`$6f = \frac{3}{4}$; $\;f = \frac{1}{8}$`, key: '1/8',
              steps: [
                m`Equation: $6f = \frac{3}{4}$`,
                m`Divide both sides by 6: $f = \frac{3}{4} \div 6 = \frac{3}{4} \times \frac{1}{6}$`,
                m`$f = \frac{3}{24} = \frac{1}{8}$`
              ]
            },
            {
              q: m`**One-third of a number is 2.4.** Write and solve an equation.`, a: m`$\frac{1}{3}n = 2.4$; $\;n = 7.2$`, key: '7.2',
              steps: [
                m`Equation: $\frac{1}{3}n = 2.4$`,
                m`Multiply both sides by 3.`,
                m`$n = 7.2$`
              ]
            }
          ]
        ]
      },

      /* ------------------------------------------------------------------ */
      {
        name: 'Perimeter and Area',
        tiles: [
          [
            {
              q: m`The perimeter of a square is 36 cm. Write and solve an equation to find the length of each side.`, a: m`$4s = 36$; $\;9$ cm`, key: '9',
              steps: [
                m`A square has 4 equal sides: $4s = 36$`,
                m`Divide both sides by 4.`,
                m`$s = 9$ cm`
              ]
            },
            {
              q: m`The perimeter of an equilateral triangle is 27 inches. Write and solve an equation to find each side length.`, a: m`$3s = 27$; $\;9$ inches`, key: '9',
              steps: [
                m`An equilateral triangle has 3 equal sides: $3s = 27$`,
                m`Divide both sides by 3.`,
                m`$s = 9$ inches`
              ]
            }
          ],
          [
            {
              q: m`A rectangle has an area of 48 square feet and a length of 8 feet. Write and solve an equation to find the width.`, a: m`$8w = 48$; $\;6$ feet`, key: '6',
              steps: [
                m`$A = \ell w$, so $48 = 8w$.`,
                m`Divide both sides by 8.`,
                m`$w = 6$ feet`
              ]
            },
            {
              q: m`A regular pentagon has a perimeter of 65 meters. Write and solve an equation to find each side length.`, a: m`$5s = 65$; $\;13$ meters`, key: '13',
              steps: [
                m`A regular pentagon has 5 equal sides: $5s = 65$`,
                m`Divide both sides by 5.`,
                m`$s = 13$ meters`
              ]
            }
          ],
          [
            {
              q: m`A rectangle has an area of 37.5 square inches and a width of 5 inches. Find the length.`, a: m`$7.5$ inches`, key: '7.5',
              steps: [
                m`$A = \ell w$, so $37.5 = 5\ell$.`,
                m`Divide both sides by 5: $\ell = 37.5 \div 5$`,
                m`$\ell = 7.5$ inches`
              ]
            },
            {
              q: m`The perimeter of a square is 13 feet. Find the length of each side.`, a: m`$3.25$ feet`, key: '3.25',
              steps: [
                m`$4s = 13$`,
                m`Divide both sides by 4: $s = 13 \div 4$`,
                m`$s = 3.25$ feet, or $3\frac{1}{4}$ feet`
              ]
            }
          ],
          [
            {
              q: m`A triangle has an area of 30 square centimeters and a base of 12 centimeters. Use $A = \frac{1}{2}bh$ to find its height.`, a: m`$5$ cm`, key: '5',
              steps: [
                m`Substitute: $30 = \frac{1}{2}(12)h$`,
                m`Simplify: $30 = 6h$`,
                m`Divide both sides by 6: $h = 5$ cm`
              ]
            },
            {
              q: m`A rectangle has an area of $22\frac{1}{2}$ square feet and a length of 6 feet. Find the width.`, a: m`$3\frac{3}{4}$ feet`, key: '15/4',
              steps: [
                m`$A = \ell w$, so $22\frac{1}{2} = 6w$.`,
                m`Divide both sides by 6: $w = \frac{45}{2} \div 6 = \frac{45}{12}$`,
                m`$\frac{45}{12} = \frac{15}{4} = 3\frac{3}{4}$ feet`
              ]
            }
          ],
          [
            {
              q: m`A triangle has an area of 21.6 square meters and a base of 7.2 meters. Use $A = \frac{1}{2}bh$ to find its height.`, a: m`$6$ meters`, key: '6',
              steps: [
                m`Substitute: $21.6 = \frac{1}{2}(7.2)h$`,
                m`Simplify: $21.6 = 3.6h$`,
                m`Divide both sides by 3.6: $h = 6$ meters`
              ]
            },
            {
              q: m`A parallelogram has an area of 63.7 square centimeters and a base of 9.8 centimeters. Use $A = bh$ to find its height.`, a: m`$6.5$ cm`, key: '6.5',
              steps: [
                m`Substitute: $63.7 = 9.8h$`,
                m`Divide both sides by 9.8: $h = 63.7 \div 9.8$`,
                m`$h = 6.5$ cm`
              ]
            }
          ]
        ]
      }
    ],

    finals: [
      {
        category: 'Equations with Fractions',
        q: m`Maria has $5\frac{1}{4}$ yards of ribbon. Each bow uses $\frac{3}{4}$ yard. Write and solve an equation to find how many bows she can make.`,
        a: m`$\frac{3}{4}b = 5\frac{1}{4}$; $\;7$ bows`,
        key: '7',
        steps: [
          m`Equation: $\frac{3}{4}b = 5\frac{1}{4}$`,
          m`Write an improper fraction: $\frac{3}{4}b = \frac{21}{4}$`,
          m`Multiply both sides by $\frac{4}{3}$: $b = \frac{21}{4} \times \frac{4}{3} = \frac{84}{12}$`,
          m`$b = 7$ bows`
        ]
      },
      {
        category: 'Area Formulas',
        q: m`A rectangular garden has an area of 75.6 square feet. Its length is 10.8 feet. Write and solve an equation to find its width.`,
        a: m`$10.8w = 75.6$; $\;7$ feet`,
        key: '7',
        steps: [
          m`$A = \ell w$, so $75.6 = 10.8w$`,
          m`Divide both sides by 10.8: $w = 75.6 \div 10.8$`,
          m`Move the decimal points: $756 \div 108 = 7$`,
          m`$w = 7$ feet`
        ]
      },
      {
        category: 'Write and Solve',
        q: m`Kai saved the same amount each week for 9 weeks. Then he spent \$18 of his savings and had \$54 left. How much did he save each week?`,
        a: m`$\$8$ per week`,
        key: '8',
        steps: [
          m`First find his total savings. Let $t$ be the total: $t - 18 = 54$, so $t = 72$.`,
          m`He saved the same amount, $w$, for 9 weeks: $9w = 72$`,
          m`Divide both sides by 9: $w = 8$`,
          m`He saved \$8 each week.`
        ]
      }
    ]
  });
})();
