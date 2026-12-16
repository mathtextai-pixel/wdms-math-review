/*
 * Grade 6 · Topic 4 Test Jeopardy — Equations, Inequalities, and Variables
 *
 * Six categories, five point values, and TWO questions for every tile.
 * Each new game picks one of the two, so the board changes from game to game.
 * These questions are new: none come from the test, the quizzes, or the study review.
 *
 *   q      the question
 *   a      the answer shown on screen
 *   steps  a short, step-by-step explanation (shown when "How to solve it" is tapped)
 *   key    the answer in plain form, used only by the checks
 *          (for an inequality, the key is its boundary number)
 *
 * Text rules:  $...$ is math,  \$ is a dollar sign,  **bold**.
 */
(function () {
  var m = String.raw;

  WDMS.registerGame({
    id: 'g6-topic4',
    grade: 6,
    title: 'Topic 4 Test Jeopardy',
    subtitle: 'Equations, Inequalities, and Variables',
    values: [100, 200, 300, 400, 500],

    categories: [
      /* ------------------------------------------------------------------ */
      {
        name: 'Solve It',
        tiles: [
          [
            {
              q: m`Solve: $\;m + 17 = 45$`, a: m`$m = 28$`, key: '28',
              steps: [m`Subtract 17 from both sides.`, m`$m = 45 - 17 = 28$`]
            },
            {
              q: m`Solve: $\;k - 23 = 19$`, a: m`$k = 42$`, key: '42',
              steps: [m`Add 23 to both sides.`, m`$k = 19 + 23 = 42$`]
            }
          ],
          [
            {
              q: m`Solve: $\;14p = 98$`, a: m`$p = 7$`, key: '7',
              steps: [m`Divide both sides by 14.`, m`$p = 98 \div 14 = 7$`]
            },
            {
              q: m`Solve: $\;\frac{r}{8} = 11$`, a: m`$r = 88$`, key: '88',
              steps: [m`Multiply both sides by 8.`, m`$r = 11 \times 8 = 88$`]
            }
          ],
          [
            {
              q: m`Solve: $\;w + 3.65 = 10.2$`, a: m`$w = 6.55$`, key: '6.55',
              steps: [m`Subtract 3.65 from both sides.`, m`Line up the decimals: $10.20 - 3.65 = 6.55$`, m`$w = 6.55$`]
            },
            {
              q: m`Solve: $\;0.6n = 4.2$`, a: m`$n = 7$`, key: '7',
              steps: [m`Divide both sides by 0.6.`, m`$4.2 \div 0.6 = 42 \div 6 = 7$`, m`$n = 7$`]
            }
          ],
          [
            {
              q: m`Solve: $\;z + \frac{2}{3} = 5\frac{1}{6}$`, a: m`$z = 4\frac{1}{2}$`, key: '9/2',
              steps: [m`Subtract $\frac{2}{3}$ from both sides. Write $\frac{2}{3}$ as $\frac{4}{6}$.`, m`$5\frac{1}{6} = 4\frac{7}{6}$, so $z = 4\frac{7}{6} - \frac{4}{6} = 4\frac{3}{6}$`, m`$z = 4\frac{1}{2}$`]
            },
            {
              q: m`Solve: $\;b - 1\frac{5}{8} = 3\frac{3}{4}$`, a: m`$b = 5\frac{3}{8}$`, key: '43/8',
              steps: [m`Add $1\frac{5}{8}$ to both sides. Write $3\frac{3}{4}$ as $3\frac{6}{8}$.`, m`$3\frac{6}{8} + 1\frac{5}{8} = 4\frac{11}{8}$`, m`$4\frac{11}{8} = 5\frac{3}{8}$, so $b = 5\frac{3}{8}$`]
            }
          ],
          [
            {
              q: m`Solve: $\;\frac{4}{5}y = 2\frac{2}{5}$`, a: m`$y = 3$`, key: '3',
              steps: [m`Write $2\frac{2}{5}$ as $\frac{12}{5}$.`, m`Multiply both sides by $\frac{5}{4}$: $y = \frac{12}{5} \times \frac{5}{4} = \frac{60}{20}$`, m`$y = 3$`]
            },
            {
              q: m`Solve: $\;\frac{2}{3}c = 1\frac{1}{3}$`, a: m`$c = 2$`, key: '2',
              steps: [m`Write $1\frac{1}{3}$ as $\frac{4}{3}$.`, m`Multiply both sides by $\frac{3}{2}$: $c = \frac{4}{3} \times \frac{3}{2} = \frac{12}{6}$`, m`$c = 2$`]
            }
          ]
        ]
      },

      /* ------------------------------------------------------------------ */
      {
        name: 'Write the Inequality',
        tiles: [
          [
            {
              q: m`Write an inequality: a number $n$ is **greater than** 15.`, a: m`$n > 15$`, key: '15',
              steps: [m`"Greater than" uses the symbol $>$.`, m`$n > 15$`]
            },
            {
              q: m`Write an inequality: a number $t$ is **less than** 30.`, a: m`$t < 30$`, key: '30',
              steps: [m`"Less than" uses the symbol $<$.`, m`$t < 30$`]
            }
          ],
          [
            {
              q: m`You must be **at least** 16 years old to drive. Write an inequality for the age, $a$, of a driver.`, a: m`$a \ge 16$`, key: '16',
              steps: [m`"At least 16" means 16 **or more**.`, m`16 is included, so use $\ge$: $\;a \ge 16$`]
            },
            {
              q: m`A movie is **at most** 2 hours long. Write an inequality for its length, $h$, in hours.`, a: m`$h \le 2$`, key: '2',
              steps: [m`"At most 2" means 2 **or less**.`, m`2 is included, so use $\le$: $\;h \le 2$`]
            }
          ],
          [
            {
              q: m`A sign says: "**Fewer than** 9 items in this line." Write an inequality for the number of items, $i$.`, a: m`$i < 9$`, key: '9',
              steps: [m`"Fewer than 9" does **not** include 9.`, m`Use $<$: $\;i < 9$`]
            },
            {
              q: m`Gas costs **more than** \$3 a gallon. Write an inequality for the price, $p$.`, a: m`$p > 3$`, key: '3',
              steps: [m`"More than 3" does **not** include 3.`, m`Use $>$: $\;p > 3$`]
            }
          ],
          [
            {
              q: m`Each game costs \$4. Tim can spend **no more than** \$20. Write an inequality for the number of games, $g$.`, a: m`$4g \le 20$`, key: '20',
              steps: [m`$g$ games cost $4g$ dollars.`, m`"No more than 20" means 20 or less: use $\le$.`, m`$4g \le 20$`]
            },
            {
              q: m`Each song costs \$1.25. Ava wants to spend **less than** \$10. Write an inequality for the number of songs, $s$.`, a: m`$1.25s < 10$`, key: '10',
              steps: [m`$s$ songs cost $1.25s$ dollars.`, m`"Less than 10" uses $<$.`, m`$1.25s < 10$`]
            }
          ],
          [
            {
              q: m`Bowling costs \$5 for shoes plus \$3.50 a game. Jo has **at most** \$26. Write an inequality for the number of games, $g$. What is the greatest number of games?`, a: m`$5 + 3.50g \le 26$; $\;6$ games`, key: '6',
              steps: [m`Total cost: $5 + 3.50g$. At most 26: $\;5 + 3.50g \le 26$`, m`Money left after shoes: $26 - 5 = 21$`, m`$21 \div 3.50 = 6$, so at most **6** games.`]
            },
            {
              q: m`A taxi charges \$4 plus \$2.50 per mile. Ken has **at most** \$29. Write an inequality for the miles, $d$. What is the greatest number of miles?`, a: m`$4 + 2.50d \le 29$; $\;10$ miles`, key: '10',
              steps: [m`Total cost: $4 + 2.50d$. At most 29: $\;4 + 2.50d \le 29$`, m`Money left after the \$4: $29 - 4 = 25$`, m`$25 \div 2.50 = 10$, so at most **10** miles.`]
            }
          ]
        ]
      },

      /* ------------------------------------------------------------------ */
      {
        name: 'Number Line Graphs',
        tiles: [
          [
            {
              q: m`Does the graph of $x < 5$ use an **open** or a **closed** circle at 5?`, a: 'An open circle', key: '5',
              steps: [m`5 is **not** a solution of $x < 5$.`, m`A number that is not included gets an **open** circle.`]
            },
            {
              q: m`Does the graph of $x \ge 1$ use an **open** or a **closed** circle at 1?`, a: 'A closed circle', key: '1',
              steps: [m`1 **is** a solution of $x \ge 1$.`, m`A number that is included gets a **closed** (filled-in) circle.`]
            }
          ],
          [
            {
              q: m`On the graph of $y > 12$, which way is the arrow shaded: **left** or **right**?`, a: 'Right', key: '12',
              steps: [m`The solutions are numbers **greater than** 12.`, m`Greater numbers are to the **right** on a number line.`]
            },
            {
              q: m`On the graph of $y \le 0$, which way is the arrow shaded: **left** or **right**?`, a: 'Left', key: '0',
              steps: [m`The solutions are numbers **less than or equal to** 0.`, m`Smaller numbers are to the **left** on a number line.`]
            }
          ],
          [
            {
              q: m`A graph has a **closed** circle at 6 and is shaded to the **left**. Write the inequality using $x$.`, a: m`$x \le 6$`, key: '6',
              steps: [m`Closed circle: 6 is included.`, m`Shaded left: less than.`, m`$x \le 6$`]
            },
            {
              q: m`A graph has an **open** circle at 2 and is shaded to the **right**. Write the inequality using $x$.`, a: m`$x > 2$`, key: '2',
              steps: [m`Open circle: 2 is not included.`, m`Shaded right: greater than.`, m`$x > 2$`]
            }
          ],
          [
            {
              q: m`Which of these numbers are solutions of $m > 4.5$? $\quad 3, \;4.5, \;4.6, \;7$`, a: m`$4.6$ and $7$`, key: '4.6',
              steps: [m`A solution must be **greater** than 4.5.`, m`3 is less, and 4.5 is equal (not greater).`, m`Solutions: **4.6** and **7**`]
            },
            {
              q: m`Which of these numbers are solutions of $q \le 3\frac{1}{2}$? $\quad 2, \;3\frac{1}{2}, \;3\frac{3}{4}, \;5$`, a: m`$2$ and $3\frac{1}{2}$`, key: '2',
              steps: [m`A solution must be less than **or equal to** $3\frac{1}{2}$.`, m`$3\frac{3}{4}$ and 5 are too big.`, m`Solutions: **2** and $3\frac{1}{2}$`]
            }
          ],
          [
            {
              q: m`Name the **least whole number** that is a solution of $x > 9$.`, a: m`$10$`, key: '10',
              steps: [m`9 is not a solution, because 9 is not greater than 9.`, m`The next whole number is **10**.`]
            },
            {
              q: m`Name the **greatest whole number** that is a solution of $x < 20$.`, a: m`$19$`, key: '19',
              steps: [m`20 is not a solution, because 20 is not less than 20.`, m`The whole number just below is **19**.`]
            }
          ]
        ]
      },

      /* ------------------------------------------------------------------ */
      {
        name: 'Keep It Balanced',
        tiles: [
          [
            {
              q: m`$a = b$. What must you do to $b$ to keep it balanced if you add 7 to $a$?`, a: 'Add 7 to b', key: '7',
              steps: [m`An equation stays balanced when both sides get the **same** change.`, m`$a + 7 = b + 7$`]
            },
            {
              q: m`$a = b$. What must you do to $b$ to keep it balanced if you multiply $a$ by 4?`, a: 'Multiply b by 4', key: '4',
              steps: [m`Both sides must get the **same** change.`, m`$4a = 4b$`]
            }
          ],
          [
            {
              q: m`True or false: if $5 + 3 = 8$, then $5 + 3 - 2 = 8 - 2$.`, a: 'True', key: '6',
              steps: [m`2 is subtracted from **both** sides.`, m`Check: $6 = 6$ ✓`]
            },
            {
              q: m`True or false: if $12 \div 4 = 3$, then $12 \div 4 + 5 = 3 + 2$.`, a: 'False', key: '8',
              steps: [m`5 is added to one side but 2 to the other.`, m`Check: $8 \ne 5$ ✗`]
            }
          ],
          [
            {
              q: m`If $7 \times 2 = 14$, then $7 \times 2 \times n = 14 \times \;?$`, a: m`$n$`, key: 'n',
              steps: [m`The left side was multiplied by $n$.`, m`Multiply the right side by $n$ too: $14 \times n$.`]
            },
            {
              q: m`If $20 - 5 = 15$, then $(20 - 5) \div k = 15 \div \;?$`, a: m`$k$`, key: 'k',
              steps: [m`The left side was divided by $k$.`, m`Divide the right side by $k$ too: $15 \div k$.`]
            }
          ],
          [
            {
              q: m`Which property of equality is used? $\;x - 8 = 13 \;\rightarrow\; x - 8 + 8 = 13 + 8$`, a: 'Addition Property of Equality', key: '8',
              steps: [m`8 is **added** to both sides.`, m`That is the **Addition Property of Equality**.`]
            },
            {
              q: m`Which property of equality is used? $\;6x = 42 \;\rightarrow\; \frac{6x}{6} = \frac{42}{6}$`, a: 'Division Property of Equality', key: '6',
              steps: [m`Both sides are **divided** by 6.`, m`That is the **Division Property of Equality**.`]
            }
          ],
          [
            {
              q: m`$9 + 9 = 18$. Lee writes $9 + 9 + 3 = 18 + \;?$ Then he writes $(9 + 9 + 3) \times 2 = \;?$ Fill in both blanks.`, a: m`$3$; $\;42$`, key: '42',
              steps: [m`Add 3 to both sides: $9 + 9 + 3 = 18 + 3 = 21$`, m`Multiply both sides by 2: $21 \times 2 = 42$`]
            },
            {
              q: m`$10 \times 3 = 30$. Mae writes $10 \times 3 - 6 = 30 - \;?$ Then she writes $(10 \times 3 - 6) \div 4 = \;?$ Fill in both blanks.`, a: m`$6$; $\;6$`, key: '6',
              steps: [m`Subtract 6 from both sides: $30 - 6 = 24$`, m`Divide both sides by 4: $24 \div 4 = 6$`]
            }
          ]
        ]
      },

      /* ------------------------------------------------------------------ */
      {
        name: 'Variables',
        tiles: [
          [
            {
              q: m`The **____** variable changes because of the other variable. Fill in the blank: independent or dependent?`, a: 'Dependent', key: 'd',
              steps: [m`The dependent variable **depends on** the other one.`, m`The independent variable is the one that causes the change.`]
            },
            {
              q: m`In $y = 5x$, which variable is the **independent** variable?`, a: m`$x$`, key: 'x',
              steps: [m`You choose $x$, then calculate $y$.`, m`$y$ depends on $x$, so $x$ is independent.`]
            }
          ],
          [
            {
              q: m`A runner tracks the miles run, $m$, and the calories burned, $c$. Which variable is **dependent**?`, a: m`$c$, calories burned`, key: 'c',
              steps: [m`Running more miles burns more calories.`, m`Calories depend on miles, so $c$ is dependent.`]
            },
            {
              q: m`A farmer tracks the inches of rain, $r$, and the height of the corn, $h$. Which variable is **dependent**?`, a: m`$h$, the height of the corn`, key: 'h',
              steps: [m`Rain helps the corn grow. Corn does not cause rain.`, m`Height depends on rain, so $h$ is dependent.`]
            }
          ],
          [
            {
              q: m`Ella earns \$11 per hour. Write an equation for her pay, $p$, after $h$ hours.`, a: m`$p = 11h$`, key: '11h',
              steps: [m`Each hour adds \$11.`, m`$p = 11h$`]
            },
            {
              q: m`A pack of gum has 14 pieces. Write an equation for the number of pieces, $g$, in $k$ packs.`, a: m`$g = 14k$`, key: '14k',
              steps: [m`Each pack adds 14 pieces.`, m`$g = 14k$`]
            }
          ],
          [
            {
              q: m`A phone has 80% battery. It loses 5% each hour. Write an equation for the battery, $b$, after $h$ hours.`, a: m`$b = 80 - 5h$`, key: '80 - 5h',
              steps: [m`Start at 80.`, m`Subtract 5 for each hour: $5h$.`, m`$b = 80 - 5h$`]
            },
            {
              q: m`A gift card has \$60. Each smoothie costs \$4. Write an equation for the money left, $m$, after $s$ smoothies.`, a: m`$m = 60 - 4s$`, key: '60 - 4s',
              steps: [m`Start at 60.`, m`Subtract 4 for each smoothie: $4s$.`, m`$m = 60 - 4s$`]
            }
          ],
          [
            {
              q: m`A pizza costs \$9 plus \$1.50 for each topping. Write an equation for the cost, $c$, with $t$ toppings. Then find the cost with 4 toppings.`, a: m`$c = 9 + 1.50t$; $\;\$15$`, key: '15',
              steps: [m`$c = 9 + 1.50t$`, m`$t = 4$: $\;9 + 1.50(4) = 9 + 6$`, m`$c = 15$, so it costs **\$15**.`]
            },
            {
              q: m`A pool has 200 gallons. A hose adds 25 gallons each minute. Write an equation for the gallons, $g$, after $m$ minutes. How many gallons after 8 minutes?`, a: m`$g = 200 + 25m$; $\;400$ gallons`, key: '400',
              steps: [m`$g = 200 + 25m$`, m`$m = 8$: $\;200 + 25(8) = 200 + 200$`, m`$g = 400$ gallons`]
            }
          ]
        ]
      },

      /* ------------------------------------------------------------------ */
      {
        name: 'Patterns and Tables',
        tiles: [
          [
            {
              q: m`$x$: 1, 2, 3, 4 $\quad y$: 7, 14, 21, 28. $\;$ What is the rule?`, a: m`$y = 7x$`, key: '7x',
              steps: [m`$1 \times 7 = 7$, $\;2 \times 7 = 14$, $\;3 \times 7 = 21$`, m`$y = 7x$`]
            },
            {
              q: m`$x$: 3, 4, 5, 6 $\quad y$: 9, 10, 11, 12. $\;$ What is the rule?`, a: m`$y = x + 6$`, key: 'x + 6',
              steps: [m`Each $y$ is 6 more than $x$: $3 + 6 = 9$`, m`$y = x + 6$`]
            }
          ],
          [
            {
              q: m`$x$: 10, 15, 20, 25 $\quad y$: 2, 3, 4, 5. $\;$ What is the rule?`, a: m`$y = x \div 5$`, key: 'x / 5',
              steps: [m`$10 \div 5 = 2$, $\;15 \div 5 = 3$, $\;20 \div 5 = 4$`, m`$y = x \div 5$`]
            },
            {
              q: m`$x$: 12, 13, 14, 15 $\quad y$: 3, 4, 5, 6. $\;$ What is the rule?`, a: m`$y = x - 9$`, key: 'x - 9',
              steps: [m`Each $y$ is 9 less than $x$: $12 - 9 = 3$`, m`$y = x - 9$`]
            }
          ],
          [
            {
              q: m`The rule is $y = 6x$. What is $y$ when $x = 9$?`, a: m`$54$`, key: '54',
              steps: [m`Substitute 9 for $x$.`, m`$y = 6 \times 9 = 54$`]
            },
            {
              q: m`The rule is $y = x \div 4$. What is $x$ when $y = 8$?`, a: m`$32$`, key: '32',
              steps: [m`$8 = x \div 4$`, m`Multiply both sides by 4: $x = 32$`]
            }
          ],
          [
            {
              q: m`$x$: 1, 2, 3, 4 $\quad y$: 5, 9, 13, 17. $\;$ What is the rule? (Hint: two steps.)`, a: m`$y = 4x + 1$`, key: '4x + 1',
              steps: [m`$y$ goes up by 4 each time, so start with $4x$.`, m`$4 \times 1 = 4$, but $y = 5$: add 1.`, m`$y = 4x + 1$. Check: $4(4) + 1 = 17$ ✓`]
            },
            {
              q: m`$x$: 1, 2, 3, 4 $\quad y$: 1, 4, 7, 10. $\;$ What is the rule? (Hint: two steps.)`, a: m`$y = 3x - 2$`, key: '3x - 2',
              steps: [m`$y$ goes up by 3 each time, so start with $3x$.`, m`$3 \times 1 = 3$, but $y = 1$: subtract 2.`, m`$y = 3x - 2$. Check: $3(4) - 2 = 10$ ✓`]
            }
          ],
          [
            {
              q: m`A table follows $y = 2x + 3$. One pair is $(x, \;19)$. What is $x$?`, a: m`$x = 8$`, key: '8',
              steps: [m`$19 = 2x + 3$`, m`Subtract 3: $16 = 2x$`, m`Divide by 2: $x = 8$`]
            },
            {
              q: m`A table follows $y = 5x - 4$. One pair is $(x, \;31)$. What is $x$?`, a: m`$x = 7$`, key: '7',
              steps: [m`$31 = 5x - 4$`, m`Add 4: $35 = 5x$`, m`Divide by 5: $x = 7$`]
            }
          ]
        ]
      }
    ],

    finals: [
      {
        category: 'Budgets and Inequalities',
        q: m`The art club has \$150. Paint sets cost \$12.50 each, and the club wants to keep **more than** \$25. Write an inequality for the number of paint sets, $p$. What is the greatest number the club can buy?`,
        a: m`$150 - 12.50p > 25$; $\;9$ paint sets`,
        key: '9',
        steps: [
          m`Money left: $150 - 12.50p$. It must be more than 25.`,
          m`$150 - 12.50p > 25$`,
          m`The club can spend less than $150 - 25 = 125$ dollars.`,
          m`$125 \div 12.50 = 10$, but exactly 10 leaves exactly \$25, which is not more than \$25.`,
          m`So the greatest number is **9** paint sets.`
        ]
      },
      {
        category: 'Equations with Mixed Numbers',
        q: m`A board is $8\frac{1}{4}$ feet long. After Raj cuts off a piece, $5\frac{2}{3}$ feet are left. Write and solve an equation for the length, $c$, of the piece he cut.`,
        a: m`$8\frac{1}{4} - c = 5\frac{2}{3}$; $\;c = 2\frac{7}{12}$ feet`,
        key: '31/12',
        steps: [
          m`Equation: $8\frac{1}{4} - c = 5\frac{2}{3}$, so $c = 8\frac{1}{4} - 5\frac{2}{3}$`,
          m`Use twelfths: $8\frac{3}{12} - 5\frac{8}{12}$`,
          m`Regroup: $8\frac{3}{12} = 7\frac{15}{12}$`,
          m`$7\frac{15}{12} - 5\frac{8}{12} = 2\frac{7}{12}$ feet`
        ]
      },
      {
        category: 'Variables and Tables',
        q: m`A candle is 18 cm tall. It burns 1.5 cm each hour. Write an equation for its height, $h$, after $t$ hours. After how many hours is it 6 cm tall?`,
        a: m`$h = 18 - 1.5t$; $\;8$ hours`,
        key: '8',
        steps: [
          m`Start at 18 and subtract 1.5 each hour: $h = 18 - 1.5t$`,
          m`Set $h = 6$: $\;6 = 18 - 1.5t$`,
          m`It burned $18 - 6 = 12$ cm.`,
          m`$12 \div 1.5 = 8$ hours`
        ]
      }
    ]
  });
})();
