/*
 * Grade 7 · Topic 5 Test Jeopardy — Equations and Inequalities
 *
 * Six categories, five point values, and TWO questions for every tile.
 * Each new game picks one of the two, so the board changes from game to game.
 * These questions are new: none come from the test, the quizzes, the study review,
 * or the Topic 5 Mid-Topic game (which covers the equation lessons).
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
    id: 'g7-topic5',
    grade: 7,
    title: 'Topic 5 Test Jeopardy',
    subtitle: 'Equations and Inequalities',
    values: [100, 200, 300, 400, 500],

    categories: [
      /* ------------------------------------------------------------------ */
      {
        name: 'Inequality Basics',
        tiles: [
          [
            {
              q: m`Write with a symbol: "$x$ is **at least** 12."`, a: m`$x \ge 12$`, key: '12',
              steps: [m`"At least 12" means 12 or more.`, m`12 is included, so use $\ge$: $\;x \ge 12$`]
            },
            {
              q: m`Write with a symbol: "$x$ is **at most** 30."`, a: m`$x \le 30$`, key: '30',
              steps: [m`"At most 30" means 30 or less.`, m`30 is included, so use $\le$: $\;x \le 30$`]
            }
          ],
          [
            {
              q: m`Is $-3$ a solution of $x > -5$?`, a: 'Yes', key: '-3',
              steps: [m`On a number line, $-3$ is to the right of $-5$.`, m`So $-3 > -5$ is true. **Yes.**`]
            },
            {
              q: m`Is $-8$ a solution of $x \ge -6$?`, a: 'No', key: '-8',
              steps: [m`On a number line, $-8$ is to the left of $-6$.`, m`So $-8 \ge -6$ is false. **No.**`]
            }
          ],
          [
            {
              q: m`A graph has an **open** circle at $-1$ and is shaded **left**. Write the inequality.`, a: m`$x < -1$`, key: '-1',
              steps: [m`Open circle: $-1$ is not included.`, m`Shaded left: less than. $\;x < -1$`]
            },
            {
              q: m`A graph has a **closed** circle at 4.5 and is shaded **right**. Write the inequality.`, a: m`$x \ge 4.5$`, key: '4.5',
              steps: [m`Closed circle: 4.5 is included.`, m`Shaded right: greater than or equal to. $\;x \ge 4.5$`]
            }
          ],
          [
            {
              q: m`Write an inequality: "A number $n$ decreased by 8 is **no more than** 15."`, a: m`$n - 8 \le 15$`, key: 'n - 8 - 15',
              steps: [m`"Decreased by 8": $n - 8$`, m`"No more than 15": $\le 15$`, m`$n - 8 \le 15$`]
            },
            {
              q: m`Write an inequality: "Twice a number $n$ is **greater than** $-10$."`, a: m`$2n > -10$`, key: '2n + 10',
              steps: [m`"Twice a number": $2n$`, m`"Greater than $-10$": $> -10$`, m`$2n > -10$`]
            }
          ],
          [
            {
              q: m`Name the **greatest integer** that is a solution of $x < -2.5$.`, a: m`$-3$`, key: '-3',
              steps: [m`The solutions are to the left of $-2.5$.`, m`The first integer to the left of $-2.5$ is $-3$.`]
            },
            {
              q: m`Name the **least integer** that is a solution of $x > -7.2$.`, a: m`$-7$`, key: '-7',
              steps: [m`The solutions are to the right of $-7.2$.`, m`The first integer to the right of $-7.2$ is $-7$.`]
            }
          ]
        ]
      },

      /* ------------------------------------------------------------------ */
      {
        name: 'Add and Subtract',
        tiles: [
          [
            {
              q: m`Solve: $\;x + 6 > 15$`, a: m`$x > 9$`, key: '9',
              steps: [m`Subtract 6 from both sides.`, m`$x > 9$`]
            },
            {
              q: m`Solve: $\;x - 4 \le 11$`, a: m`$x \le 15$`, key: '15',
              steps: [m`Add 4 to both sides.`, m`$x \le 15$`]
            }
          ],
          [
            {
              q: m`Solve: $\;y + 12 \ge 5$`, a: m`$y \ge -7$`, key: '-7',
              steps: [m`Subtract 12 from both sides.`, m`$y \ge 5 - 12$, so $y \ge -7$`]
            },
            {
              q: m`Solve: $\;y - 9 < -14$`, a: m`$y < -5$`, key: '-5',
              steps: [m`Add 9 to both sides.`, m`$y < -14 + 9$, so $y < -5$`]
            }
          ],
          [
            {
              q: m`Solve: $\;-6 < k + 2.5$`, a: m`$k > -8.5$`, key: '-8.5',
              steps: [m`Subtract 2.5 from both sides: $-8.5 < k$`, m`Read it with $k$ first: $k > -8.5$`]
            },
            {
              q: m`Solve: $\;3.2 \ge k - 1.8$`, a: m`$k \le 5$`, key: '5',
              steps: [m`Add 1.8 to both sides: $5 \ge k$`, m`Read it with $k$ first: $k \le 5$`]
            }
          ],
          [
            {
              q: m`Solve: $\;m + \frac{2}{3} \le \frac{1}{6}$`, a: m`$m \le -\frac{1}{2}$`, key: '-1/2',
              steps: [m`Subtract $\frac{2}{3}$, which is $\frac{4}{6}$.`, m`$m \le \frac{1}{6} - \frac{4}{6} = -\frac{3}{6}$`, m`$m \le -\frac{1}{2}$`]
            },
            {
              q: m`Solve: $\;m - \frac{3}{4} > -\frac{1}{2}$`, a: m`$m > \frac{1}{4}$`, key: '1/4',
              steps: [m`Add $\frac{3}{4}$ to both sides.`, m`$m > -\frac{2}{4} + \frac{3}{4}$`, m`$m > \frac{1}{4}$`]
            }
          ],
          [
            {
              q: m`A backpack can hold **at most** 18 pounds. Jo's books weigh 11.5 pounds. Write and solve an inequality for the extra weight, $w$, she can add.`, a: m`$w + 11.5 \le 18$; $\;w \le 6.5$`, key: '6.5',
              steps: [m`$w + 11.5 \le 18$`, m`Subtract 11.5: $w \le 6.5$`, m`She can add **6.5 pounds or less**.`]
            },
            {
              q: m`The temperature was $-4^\circ$F. It must rise **more than** how many degrees, $r$, to be above $10^\circ$F? Write and solve an inequality.`, a: m`$-4 + r > 10$; $\;r > 14$`, key: '14',
              steps: [m`$-4 + r > 10$`, m`Add 4: $r > 14$`, m`It must rise **more than 14 degrees**.`]
            }
          ]
        ]
      },

      /* ------------------------------------------------------------------ */
      {
        name: 'Multiply, Divide, Flip',
        tiles: [
          [
            {
              q: m`Solve: $\;5x < 35$`, a: m`$x < 7$`, key: '7',
              steps: [m`Divide both sides by 5.`, m`5 is positive, so the symbol stays: $x < 7$`]
            },
            {
              q: m`Solve: $\;\frac{x}{3} \ge 6$`, a: m`$x \ge 18$`, key: '18',
              steps: [m`Multiply both sides by 3.`, m`3 is positive, so the symbol stays: $x \ge 18$`]
            }
          ],
          [
            {
              q: m`Solve: $\;-2x > 16$`, a: m`$x < -8$`, key: '-8',
              steps: [m`Divide both sides by $-2$.`, m`Dividing by a negative **reverses** the symbol: $x < -8$`]
            },
            {
              q: m`Solve: $\;-x \le 4$`, a: m`$x \ge -4$`, key: '-4',
              steps: [m`$-x$ means $-1x$. Divide both sides by $-1$.`, m`Reverse the symbol: $x \ge -4$`]
            }
          ],
          [
            {
              q: m`Solve: $\;\frac{x}{-4} \ge 3$`, a: m`$x \le -12$`, key: '-12',
              steps: [m`Multiply both sides by $-4$.`, m`Reverse the symbol: $x \le -12$`]
            },
            {
              q: m`Solve: $\;\frac{x}{-2} < -5$`, a: m`$x > 10$`, key: '10',
              steps: [m`Multiply both sides by $-2$.`, m`Reverse the symbol: $x > 10$`]
            }
          ],
          [
            {
              q: m`Solve: $\;-\frac{2}{3}x < 8$`, a: m`$x > -12$`, key: '-12',
              steps: [m`Multiply both sides by $-\frac{3}{2}$.`, m`Reverse the symbol: $x > 8 \times (-\frac{3}{2})$`, m`$x > -12$`]
            },
            {
              q: m`Solve: $\;-0.25x \ge -3$`, a: m`$x \le 12$`, key: '12',
              steps: [m`Divide both sides by $-0.25$.`, m`Reverse the symbol: $x \le \frac{-3}{-0.25}$`, m`$x \le 12$`]
            }
          ],
          [
            {
              q: m`True or false: $-3x < 12$ and $x > -4$ have the same solutions.`, a: 'True', key: '-4',
              steps: [m`Divide $-3x < 12$ by $-3$ and reverse: $x > -4$.`, m`They match. **True.**`]
            },
            {
              q: m`True or false: $-5x \ge 20$ and $x \ge -4$ have the same solutions.`, a: m`False. It should be $x \le -4$.`, key: '-4',
              steps: [m`Divide $-5x \ge 20$ by $-5$ and reverse: $x \le -4$.`, m`$x \ge -4$ forgot to reverse. **False.**`]
            }
          ]
        ]
      },

      /* ------------------------------------------------------------------ */
      {
        name: 'Two-Step Inequalities',
        tiles: [
          [
            {
              q: m`Solve: $\;2x + 3 > 11$`, a: m`$x > 4$`, key: '4',
              steps: [m`Subtract 3: $2x > 8$`, m`Divide by 2: $x > 4$`]
            },
            {
              q: m`Solve: $\;4x - 5 \le 19$`, a: m`$x \le 6$`, key: '6',
              steps: [m`Add 5: $4x \le 24$`, m`Divide by 4: $x \le 6$`]
            }
          ],
          [
            {
              q: m`Solve: $\;\frac{x}{2} + 7 \ge 4$`, a: m`$x \ge -6$`, key: '-6',
              steps: [m`Subtract 7: $\frac{x}{2} \ge -3$`, m`Multiply by 2: $x \ge -6$`]
            },
            {
              q: m`Solve: $\;\frac{x}{3} - 2 < 1$`, a: m`$x < 9$`, key: '9',
              steps: [m`Add 2: $\frac{x}{3} < 3$`, m`Multiply by 3: $x < 9$`]
            }
          ],
          [
            {
              q: m`Solve: $\;10 - 3x > 1$`, a: m`$x < 3$`, key: '3',
              steps: [m`Subtract 10: $-3x > -9$`, m`Divide by $-3$ and **reverse**: $x < 3$`]
            },
            {
              q: m`Solve: $\;6 - 2x \le 14$`, a: m`$x \ge -4$`, key: '-4',
              steps: [m`Subtract 6: $-2x \le 8$`, m`Divide by $-2$ and **reverse**: $x \ge -4$`]
            }
          ],
          [
            {
              q: m`Solve: $\;\frac{3}{5}x + 2 \le 11$`, a: m`$x \le 15$`, key: '15',
              steps: [m`Subtract 2: $\frac{3}{5}x \le 9$`, m`Multiply by $\frac{5}{3}$: $x \le 15$`]
            },
            {
              q: m`Solve: $\;\frac{1}{4}x - \frac{1}{2} > 2$`, a: m`$x > 10$`, key: '10',
              steps: [m`Add $\frac{1}{2}$: $\frac{1}{4}x > 2\frac{1}{2}$`, m`Multiply by 4: $x > 10$`]
            }
          ],
          [
            {
              q: m`Which values from $\{-2, 0, 2, 4\}$ are solutions of $5 - 1.5x \ge 2$?`, a: m`$-2$, $0$, and $2$`, key: '2',
              steps: [m`Subtract 5: $-1.5x \ge -3$`, m`Divide by $-1.5$ and reverse: $x \le 2$`, m`From the list: $-2$, $0$, and $2$`]
            },
            {
              q: m`Which values from $\{-3, -1, 1, 3\}$ are solutions of $-4x - 3 < 1$?`, a: m`$1$ and $3$`, key: '-1',
              steps: [m`Add 3: $-4x < 4$`, m`Divide by $-4$ and reverse: $x > -1$`, m`From the list: $1$ and $3$ ($-1$ itself is not included)`]
            }
          ]
        ]
      },

      /* ------------------------------------------------------------------ */
      {
        name: 'Multi-Step Inequalities',
        tiles: [
          [
            {
              q: m`Combine like terms, then solve: $\;3x + 5x > 32$`, a: m`$x > 4$`, key: '4',
              steps: [m`$3x + 5x = 8x$, so $8x > 32$`, m`Divide by 8: $x > 4$`]
            },
            {
              q: m`Combine like terms, then solve: $\;9x - 4x \le 45$`, a: m`$x \le 9$`, key: '9',
              steps: [m`$9x - 4x = 5x$, so $5x \le 45$`, m`Divide by 5: $x \le 9$`]
            }
          ],
          [
            {
              q: m`Solve: $\;2(x + 4) \ge 18$`, a: m`$x \ge 5$`, key: '5',
              steps: [m`Distribute: $2x + 8 \ge 18$`, m`Subtract 8: $2x \ge 10$`, m`$x \ge 5$`]
            },
            {
              q: m`Solve: $\;5(x - 1) < 20$`, a: m`$x < 5$`, key: '5',
              steps: [m`Distribute: $5x - 5 < 20$`, m`Add 5: $5x < 25$`, m`$x < 5$`]
            }
          ],
          [
            {
              q: m`Solve: $\;-4(x - 2) > 20$`, a: m`$x < -3$`, key: '-3',
              steps: [m`Distribute: $-4x + 8 > 20$`, m`Subtract 8: $-4x > 12$`, m`Divide by $-4$ and reverse: $x < -3$`]
            },
            {
              q: m`Solve: $\;-3(x + 1) \le 9$`, a: m`$x \ge -4$`, key: '-4',
              steps: [m`Distribute: $-3x - 3 \le 9$`, m`Add 3: $-3x \le 12$`, m`Divide by $-3$ and reverse: $x \ge -4$`]
            }
          ],
          [
            {
              q: m`Solve: $\;7x - 2 > 3x + 14$`, a: m`$x > 4$`, key: '4',
              steps: [m`Subtract $3x$: $4x - 2 > 14$`, m`Add 2: $4x > 16$`, m`$x > 4$`]
            },
            {
              q: m`Solve: $\;2x + 9 \le 6x - 3$`, a: m`$x \ge 3$`, key: '3',
              steps: [m`Subtract $6x$: $-4x + 9 \le -3$`, m`Subtract 9: $-4x \le -12$`, m`Divide by $-4$ and reverse: $x \ge 3$`]
            }
          ],
          [
            {
              q: m`Solve: $\;4x - 10x \ge 2x + 16$`, a: m`$x \le -2$`, key: '-2',
              steps: [m`Combine: $-6x \ge 2x + 16$`, m`Subtract $2x$: $-8x \ge 16$`, m`Divide by $-8$ and reverse: $x \le -2$`]
            },
            {
              q: m`Solve: $\;6(x + 2) - 2x < 4$`, a: m`$x < -2$`, key: '-2',
              steps: [m`Distribute: $6x + 12 - 2x < 4$`, m`Combine: $4x + 12 < 4$, so $4x < -8$`, m`$x < -2$`]
            }
          ]
        ]
      },

      /* ------------------------------------------------------------------ */
      {
        name: 'Real-World Inequalities',
        tiles: [
          [
            {
              q: m`Songs cost \$1.25 each. Max has \$15. Write and solve an inequality for the number of songs, $s$, he can buy.`, a: m`$1.25s \le 15$; $\;s \le 12$`, key: '12',
              steps: [m`$1.25s \le 15$`, m`Divide by 1.25: $s \le 12$`, m`He can buy **12 songs or fewer**.`]
            },
            {
              q: m`A van holds **at most** 8 people. 3 are already in it. Write and solve an inequality for how many more people, $p$, can get in.`, a: m`$p + 3 \le 8$; $\;p \le 5$`, key: '5',
              steps: [m`$p + 3 \le 8$`, m`Subtract 3: $p \le 5$`, m`**5 or fewer** more people.`]
            }
          ],
          [
            {
              q: m`Tyra needs **at least** 80 points. She has 52 and earns 4 points per task. Write and solve an inequality for the tasks, $t$.`, a: m`$52 + 4t \ge 80$; $\;t \ge 7$`, key: '7',
              steps: [m`$52 + 4t \ge 80$`, m`Subtract 52: $4t \ge 28$`, m`$t \ge 7$: **at least 7 tasks**.`]
            },
            {
              q: m`A gym charges \$20 to join plus \$15 a month. Dev can spend **at most** \$140. Write and solve an inequality for the months, $m$.`, a: m`$20 + 15m \le 140$; $\;m \le 8$`, key: '8',
              steps: [m`$20 + 15m \le 140$`, m`Subtract 20: $15m \le 120$`, m`$m \le 8$: **8 months or fewer**.`]
            }
          ],
          [
            {
              q: m`A tank has 500 gallons and drains 25 gallons a minute. For how many minutes, $m$, does it hold **more than** 200 gallons?`, a: m`$500 - 25m > 200$; $\;m < 12$`, key: '12',
              steps: [m`$500 - 25m > 200$`, m`Subtract 500: $-25m > -300$`, m`Divide by $-25$ and reverse: $m < 12$`]
            },
            {
              q: m`Ana has \$90 and spends \$7.50 a week. For how many weeks, $w$, will she have **at least** \$30 left?`, a: m`$90 - 7.50w \ge 30$; $\;w \le 8$`, key: '8',
              steps: [m`$90 - 7.50w \ge 30$`, m`Subtract 90: $-7.50w \ge -60$`, m`Divide by $-7.50$ and reverse: $w \le 8$`]
            }
          ],
          [
            {
              q: m`A rectangle's length is 4 cm more than its width, $w$. Its perimeter is **less than** 48 cm. Write and solve an inequality for the width.`, a: m`$2(w + 4) + 2w < 48$; $\;w < 10$`, key: '10',
              steps: [m`Perimeter: $2(w + 4) + 2w$`, m`$2w + 8 + 2w < 48$, so $4w + 8 < 48$`, m`$4w < 40$: $\;w < 10$ cm`]
            },
            {
              q: m`A triangle has sides $x$, $x + 3$, and $x + 5$ cm. Its perimeter is **at most** 26 cm. Write and solve an inequality for $x$.`, a: m`$3x + 8 \le 26$; $\;x \le 6$`, key: '6',
              steps: [m`Perimeter: $x + (x + 3) + (x + 5) = 3x + 8$`, m`$3x + 8 \le 26$, so $3x \le 18$`, m`$x \le 6$ cm`]
            }
          ],
          [
            {
              q: m`Earrings cost \$4.25 a pair. Lily has \$30 and already spent \$11.50 on a card. What is the **greatest** number of pairs she can buy?`, a: m`$4$ pairs`, key: '4',
              steps: [m`$11.50 + 4.25p \le 30$`, m`$4.25p \le 18.50$, so $p \le 4.35...$`, m`She can't buy part of a pair: **4 pairs**.`]
            },
            {
              q: m`Each bus holds 44 students. **At least** 300 students are going on a trip. What is the **least** number of buses needed?`, a: m`$7$ buses`, key: '7',
              steps: [m`$44b \ge 300$`, m`$b \ge 6.81...$`, m`6 buses are not enough, so **7 buses**.`]
            }
          ]
        ]
      }
    ],

    finals: [
      {
        category: 'Equations and Inequalities',
        q: m`A photographer charges \$75 plus \$40 an hour. Jen's bill was \$215. How many hours did she book? Then: with the same rates, how many **whole** hours can Max book if he must spend **less than** \$300?`,
        a: m`$3.5$ hours; $\;5$ hours`,
        key: '5',
        steps: [
          m`Jen: $75 + 40h = 215$, so $40h = 140$ and $h = 3.5$ hours.`,
          m`Max: $75 + 40h < 300$, so $40h < 225$.`,
          m`$h < 5.625$, so the greatest whole number is **5 hours**.`
        ]
      },
      {
        category: 'Multi-Step Inequalities',
        q: m`Solve, then name the least integer solution: $\;-2(3x - 4) + 5x < 3x + 20$`,
        a: m`$x > -3$; $\;-2$`,
        key: '-2',
        steps: [
          m`Distribute: $-6x + 8 + 5x < 3x + 20$`,
          m`Combine: $-x + 8 < 3x + 20$`,
          m`Subtract $3x$ and 8: $-4x < 12$`,
          m`Divide by $-4$ and reverse: $x > -3$`,
          m`$-3$ is not included, so the least integer is $-2$.`
        ]
      },
      {
        category: 'Writing Inequalities',
        q: m`Three times the sum of a number and 4 is **at least** 9 more than the number. Write and solve an inequality.`,
        a: m`$3(n + 4) \ge n + 9$; $\;n \ge -1.5$`,
        key: '-1.5',
        steps: [
          m`$3(n + 4) \ge n + 9$`,
          m`Distribute: $3n + 12 \ge n + 9$`,
          m`Subtract $n$ and 12: $2n \ge -3$`,
          m`$n \ge -1.5$`
        ]
      }
    ]
  });
})();
