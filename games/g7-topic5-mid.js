/*
 * Grade 7 · Topic 5 Mid-Topic Jeopardy — Write and Solve Two-Step Equations (Lessons 5-1 to 5-3)
 *
 * Six categories, five point values, and TWO questions for every tile.
 * Each new game picks one of the two, so the board changes from game to game.
 * These questions are new: none come from the quiz, the lesson quizzes, or the study review.
 *
 *   q      the question
 *   a      the answer shown on screen
 *   steps  a short, step-by-step explanation (shown when "How to solve it" is tapped)
 *   key    the answer in plain form, used only by the checks (an equation is keyed as
 *          left side minus right side, an operation as what it does to x)
 *
 * Text rules:  $...$ is math,  \$ is a dollar sign,  **bold**.
 */
(function () {
  var m = String.raw;

  WDMS.registerGame({
    id: 'g7-topic5-mid',
    grade: 7,
    title: 'Topic 5 Mid-Topic Jeopardy',
    subtitle: 'Write and Solve Two-Step Equations',
    values: [100, 200, 300, 400, 500],

    categories: [
      /* ------------------------------------------------------------------ */
      {
        name: 'Undo It',
        tiles: [
          [
            {
              q: m`What operation undoes multiplying by 9?`, a: m`Dividing by 9`, key: 'x / 9',
              steps: [m`Multiplication and division are inverse operations.`, m`$4 \times 9 = 36$ and $36 \div 9 = 4$, back where you started.`]
            },
            {
              q: m`What operation undoes subtracting 14?`, a: m`Adding 14`, key: 'x + 14',
              steps: [m`Addition and subtraction are inverse operations.`, m`$20 - 14 = 6$ and $6 + 14 = 20$, back where you started.`]
            }
          ],
          [
            {
              q: m`Which property of equality is used? $\;x - 6 = 10 \;\rightarrow\; x = 16$`, a: m`Addition Property of Equality`, key: 'addition',
              steps: [m`6 was **added** to both sides.`, m`$x - 6 + 6 = 10 + 6$, so $x = 16$.`]
            },
            {
              q: m`Which property of equality is used? $\;\frac{y}{3} = 8 \;\rightarrow\; y = 24$`, a: m`Multiplication Property of Equality`, key: 'multiplication',
              steps: [m`Both sides were **multiplied** by 3.`, m`$\frac{y}{3} \times 3 = 8 \times 3$, so $y = 24$.`]
            }
          ],
          [
            {
              q: m`What is the **first** step to solve $5x + 7 = 42$?`, a: m`Subtract 7 from both sides.`, key: 'x - 7',
              steps: [m`Undo the operations in reverse order. The $+7$ comes off first.`, m`Subtract 7: $5x = 35$. Then divide by 5: $x = 7$.`]
            },
            {
              q: m`What is the **first** step to solve $\frac{n}{4} - 3 = 6$?`, a: m`Add 3 to both sides.`, key: 'x + 3',
              steps: [m`Undo the $-3$ first.`, m`Add 3: $\frac{n}{4} = 9$. Then multiply by 4: $n = 36$.`]
            }
          ],
          [
            {
              q: m`Name the two steps that solve $2x - 5 = 13$, in order. What is $x$?`, a: m`Add 5, then divide by 2. $\;x = 9$`, key: '9',
              steps: [m`Add 5 to both sides: $2x = 18$`, m`Divide both sides by 2: $x = 9$`]
            },
            {
              q: m`Name the two steps that solve $\frac{x}{6} + 1 = 4$, in order. What is $x$?`, a: m`Subtract 1, then multiply by 6. $\;x = 18$`, key: '18',
              steps: [m`Subtract 1 from both sides: $\frac{x}{6} = 3$`, m`Multiply both sides by 6: $x = 18$`]
            }
          ],
          [
            {
              q: m`Give two different first steps for solving $3(x + 5) = 27$. Then solve it.`, a: m`Divide both sides by 3, or distribute the 3. $\;x = 4$`, key: '4',
              steps: [m`**Divide first:** $x + 5 = 9$, so $x = 4$.`, m`**Distribute first:** $3x + 15 = 27$, so $3x = 12$ and $x = 4$.`]
            },
            {
              q: m`Give two different first steps for solving $4(x - 2) = 20$. Then solve it.`, a: m`Divide both sides by 4, or distribute the 4. $\;x = 7$`, key: '7',
              steps: [m`**Divide first:** $x - 2 = 5$, so $x = 7$.`, m`**Distribute first:** $4x - 8 = 20$, so $4x = 28$ and $x = 7$.`]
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
              q: m`Write an equation: "Five more than twice a number $n$ is 17."`, a: m`$2n + 5 = 17$`, key: '2n + 5 - 17',
              steps: [m`"Twice a number" is $2n$.`, m`"Five more than" means add 5: $2n + 5 = 17$`]
            },
            {
              q: m`Write an equation: "Three less than 4 times a number $n$ is 25."`, a: m`$4n - 3 = 25$`, key: '4n - 3 - 25',
              steps: [m`"4 times a number" is $4n$.`, m`"Three less than" means subtract 3: $4n - 3 = 25$`]
            }
          ],
          [
            {
              q: m`A pizza costs \$11 plus \$1.50 for each topping, $t$. The total is \$17. Write an equation.`, a: m`$11 + 1.50t = 17$`, key: '11 + 1.5t - 17',
              steps: [m`The \$11 is paid once.`, m`Each topping adds \$1.50, so the toppings cost $1.50t$.`, m`$11 + 1.50t = 17$`]
            },
            {
              q: m`Sam has 20 stickers and gets 6 more each day for $d$ days. Now he has 62. Write an equation.`, a: m`$20 + 6d = 62$`, key: '20 + 6d - 62',
              steps: [m`He starts with 20.`, m`He gets $6d$ more stickers in $d$ days.`, m`$20 + 6d = 62$`]
            }
          ],
          [
            {
              q: m`Write an equation: "Half of a number $n$, minus 7, is 9."`, a: m`$\frac{1}{2}n - 7 = 9$`, key: 'n/2 - 7 - 9',
              steps: [m`"Half of a number" is $\frac{1}{2}n$ (or $\frac{n}{2}$).`, m`Subtract 7: $\frac{1}{2}n - 7 = 9$`]
            },
            {
              q: m`Write an equation: "One third of a number $n$, plus 4, is 10."`, a: m`$\frac{1}{3}n + 4 = 10$`, key: 'n/3 + 4 - 10',
              steps: [m`"One third of a number" is $\frac{1}{3}n$.`, m`Add 4: $\frac{1}{3}n + 4 = 10$`]
            }
          ],
          [
            {
              q: m`Three friends each buy a \$9 ticket and a drink that costs $d$. They spend \$36 in all. Write an equation.`, a: m`$3(9 + d) = 36$`, key: '3(9 + d) - 36',
              steps: [m`Each friend spends $9 + d$.`, m`There are 3 friends: $3(9 + d) = 36$`]
            },
            {
              q: m`Write an equation: "Twice the sum of a number $n$ and 6 is 30."`, a: m`$2(n + 6) = 30$`, key: '2(n + 6) - 30',
              steps: [m`"The sum of a number and 6" is $n + 6$. Keep it together in parentheses.`, m`"Twice" that sum: $2(n + 6) = 30$`]
            }
          ],
          [
            {
              q: m`Write and solve: "Five less than three times a number $n$ is 31."`, a: m`$3n - 5 = 31$; $\;n = 12$`, key: '12',
              steps: [m`Equation: $3n - 5 = 31$`, m`Add 5: $3n = 36$`, m`Divide by 3: $n = 12$`]
            },
            {
              q: m`Write and solve: "Seven times the difference of a number $n$ and 2 is 56."`, a: m`$7(n - 2) = 56$; $\;n = 10$`, key: '10',
              steps: [m`Equation: $7(n - 2) = 56$`, m`Divide by 7: $n - 2 = 8$`, m`Add 2: $n = 10$`]
            }
          ]
        ]
      },

      /* ------------------------------------------------------------------ */
      {
        name: 'Two-Step Equations',
        tiles: [
          [
            {
              q: m`Solve $3x + 4 = 19$.`, a: m`$x = 5$`, key: '5',
              steps: [m`Subtract 4: $3x = 15$`, m`Divide by 3: $x = 5$`]
            },
            {
              q: m`Solve $2y - 7 = 9$.`, a: m`$y = 8$`, key: '8',
              steps: [m`Add 7: $2y = 16$`, m`Divide by 2: $y = 8$`]
            }
          ],
          [
            {
              q: m`Solve $\frac{x}{5} + 6 = 10$.`, a: m`$x = 20$`, key: '20',
              steps: [m`Subtract 6: $\frac{x}{5} = 4$`, m`Multiply by 5: $x = 20$`]
            },
            {
              q: m`Solve $\frac{n}{2} - 3 = 8$.`, a: m`$n = 22$`, key: '22',
              steps: [m`Add 3: $\frac{n}{2} = 11$`, m`Multiply by 2: $n = 22$`]
            }
          ],
          [
            {
              q: m`Solve $-4x + 10 = 2$.`, a: m`$x = 2$`, key: '2',
              steps: [m`Subtract 10: $-4x = -8$`, m`Divide by $-4$: $x = 2$`]
            },
            {
              q: m`Solve $-3m - 5 = 16$.`, a: m`$m = -7$`, key: '-7',
              steps: [m`Add 5: $-3m = 21$`, m`Divide by $-3$: $m = -7$`]
            }
          ],
          [
            {
              q: m`Solve $12 = 7 + 5k$.`, a: m`$k = 1$`, key: '1',
              steps: [m`The variable can be on the right side. Subtract 7: $5 = 5k$`, m`Divide by 5: $k = 1$`]
            },
            {
              q: m`Solve $30 = 6 - 4p$.`, a: m`$p = -6$`, key: '-6',
              steps: [m`Subtract 6: $24 = -4p$`, m`Divide by $-4$: $p = -6$`]
            }
          ],
          [
            {
              q: m`Solve $\frac{2}{3}x + 5 = 17$.`, a: m`$x = 18$`, key: '18',
              steps: [m`Subtract 5: $\frac{2}{3}x = 12$`, m`Multiply by the reciprocal $\frac{3}{2}$: $x = 12 \times \frac{3}{2} = 18$`]
            },
            {
              q: m`Solve $\frac{3}{4}y - 2 = 10$.`, a: m`$y = 16$`, key: '16',
              steps: [m`Add 2: $\frac{3}{4}y = 12$`, m`Multiply by the reciprocal $\frac{4}{3}$: $y = 12 \times \frac{4}{3} = 16$`]
            }
          ]
        ]
      },

      /* ------------------------------------------------------------------ */
      {
        name: 'Decimals and Fractions',
        tiles: [
          [
            {
              q: m`Solve $2x + 1.5 = 7.5$.`, a: m`$x = 3$`, key: '3',
              steps: [m`Subtract 1.5: $2x = 6$`, m`Divide by 2: $x = 3$`]
            },
            {
              q: m`Solve $0.5x - 2 = 3$.`, a: m`$x = 10$`, key: '10',
              steps: [m`Add 2: $0.5x = 5$`, m`Divide by 0.5: $x = 10$`]
            }
          ],
          [
            {
              q: m`Solve $0.4n + 1.2 = 5.2$.`, a: m`$n = 10$`, key: '10',
              steps: [m`Subtract 1.2: $0.4n = 4$`, m`Divide by 0.4: $n = 10$`]
            },
            {
              q: m`Solve $3.5t - 1 = 13$.`, a: m`$t = 4$`, key: '4',
              steps: [m`Add 1: $3.5t = 14$`, m`Divide by 3.5: $t = 4$`]
            }
          ],
          [
            {
              q: m`Solve $\frac{1}{2}x + \frac{1}{4} = \frac{3}{4}$.`, a: m`$x = 1$`, key: '1',
              steps: [m`Subtract $\frac{1}{4}$: $\frac{1}{2}x = \frac{2}{4} = \frac{1}{2}$`, m`Multiply by 2: $x = 1$`]
            },
            {
              q: m`Solve $\frac{1}{3}y - \frac{1}{2} = \frac{1}{6}$.`, a: m`$y = 2$`, key: '2',
              steps: [m`Add $\frac{1}{2}$: $\frac{1}{3}y = \frac{1}{6} + \frac{3}{6} = \frac{4}{6} = \frac{2}{3}$`, m`Multiply by 3: $y = 2$`]
            }
          ],
          [
            {
              q: m`Solve $6.2 = 0.7x + 2$.`, a: m`$x = 6$`, key: '6',
              steps: [m`Subtract 2: $4.2 = 0.7x$`, m`Divide by 0.7: $x = 6$`]
            },
            {
              q: m`Solve $1.25p + 3.5 = 13.5$.`, a: m`$p = 8$`, key: '8',
              steps: [m`Subtract 3.5: $1.25p = 10$`, m`Divide by 1.25: $p = 8$`]
            }
          ],
          [
            {
              q: m`Grapes cost \$2.40 a pound. Ella uses a \$1.50 coupon and pays \$8.10. How many pounds did she buy?`, a: m`$4$ pounds`, key: '4',
              steps: [m`Equation: $2.40p - 1.50 = 8.10$`, m`Add 1.50: $2.40p = 9.60$`, m`Divide by 2.40: $p = 4$ pounds`]
            },
            {
              q: m`A phone plan costs \$12.50 a month plus \$0.05 for each text. The bill is \$15.75. How many texts were sent?`, a: m`$65$ texts`, key: '65',
              steps: [m`Equation: $12.50 + 0.05t = 15.75$`, m`Subtract 12.50: $0.05t = 3.25$`, m`Divide by 0.05: $t = 65$ texts`]
            }
          ]
        ]
      },

      /* ------------------------------------------------------------------ */
      {
        name: 'Distributive Property',
        tiles: [
          [
            {
              q: m`Solve $2(x + 3) = 14$.`, a: m`$x = 4$`, key: '4',
              steps: [m`Divide by 2: $x + 3 = 7$`, m`Subtract 3: $x = 4$`]
            },
            {
              q: m`Solve $5(y - 1) = 20$.`, a: m`$y = 5$`, key: '5',
              steps: [m`Divide by 5: $y - 1 = 4$`, m`Add 1: $y = 5$`]
            }
          ],
          [
            {
              q: m`Solve $3(n - 4) = -6$.`, a: m`$n = 2$`, key: '2',
              steps: [m`Divide by 3: $n - 4 = -2$`, m`Add 4: $n = 2$`]
            },
            {
              q: m`Solve $4(k + 6) = 8$.`, a: m`$k = -4$`, key: '-4',
              steps: [m`Divide by 4: $k + 6 = 2$`, m`Subtract 6: $k = -4$`]
            }
          ],
          [
            {
              q: m`Solve $-2(x - 5) = 4$.`, a: m`$x = 3$`, key: '3',
              steps: [m`Divide by $-2$: $x - 5 = -2$`, m`Add 5: $x = 3$`]
            },
            {
              q: m`Solve $-5(m + 1) = 15$.`, a: m`$m = -4$`, key: '-4',
              steps: [m`Divide by $-5$: $m + 1 = -3$`, m`Subtract 1: $m = -4$`]
            }
          ],
          [
            {
              q: m`Solve $\frac{1}{2}(x + 8) = 10$.`, a: m`$x = 12$`, key: '12',
              steps: [m`Multiply by 2: $x + 8 = 20$`, m`Subtract 8: $x = 12$`]
            },
            {
              q: m`Solve $\frac{2}{3}(y - 3) = 4$.`, a: m`$y = 9$`, key: '9',
              steps: [m`Multiply by $\frac{3}{2}$: $y - 3 = 6$`, m`Add 3: $y = 9$`]
            }
          ],
          [
            {
              q: m`Solve $0.5(4x + 6) = 15$.`, a: m`$x = 6$`, key: '6',
              steps: [m`Distribute: $2x + 3 = 15$`, m`Subtract 3: $2x = 12$`, m`Divide by 2: $x = 6$`]
            },
            {
              q: m`Solve $1.5(2x - 4) = 15$.`, a: m`$x = 7$`, key: '7',
              steps: [m`Distribute: $3x - 6 = 15$`, m`Add 6: $3x = 21$`, m`Divide by 3: $x = 7$`]
            }
          ]
        ]
      },

      /* ------------------------------------------------------------------ */
      {
        name: 'Real-World Equations',
        tiles: [
          [
            {
              q: m`3 game tickets plus a \$4 fee cost \$49. What is the price of one ticket?`, a: m`\$15`, key: '15',
              steps: [m`Equation: $3t + 4 = 49$`, m`Subtract 4: $3t = 45$`, m`Divide by 3: $t = 15$`]
            },
            {
              q: m`A taxi charges \$3 plus \$2 per mile. A ride costs \$19. How many miles long was it?`, a: m`$8$ miles`, key: '8',
              steps: [m`Equation: $3 + 2m = 19$`, m`Subtract 3: $2m = 16$`, m`Divide by 2: $m = 8$`]
            }
          ],
          [
            {
              q: m`Jo has \$50 and spends \$7 a day. After how many days will she have \$15 left?`, a: m`$5$ days`, key: '5',
              steps: [m`Equation: $50 - 7d = 15$`, m`Subtract 50: $-7d = -35$`, m`Divide by $-7$: $d = 5$`]
            },
            {
              q: m`A 60-gallon tank drains 4 gallons each minute. After how many minutes will it hold 20 gallons?`, a: m`$10$ minutes`, key: '10',
              steps: [m`Equation: $60 - 4m = 20$`, m`Subtract 60: $-4m = -40$`, m`Divide by $-4$: $m = 10$`]
            }
          ],
          [
            {
              q: m`4 friends each pay \$6 for a movie and buy the same snack. They spend \$38 in all. How much is one snack?`, a: m`\$3.50`, key: '3.5',
              steps: [m`Equation: $4(6 + s) = 38$`, m`Divide by 4: $6 + s = 9.50$`, m`Subtract 6: $s = 3.50$`]
            },
            {
              q: m`5 kids each get a \$2 gift bag and the same toy. The total is \$35. How much is one toy?`, a: m`\$5`, key: '5',
              steps: [m`Equation: $5(2 + t) = 35$`, m`Divide by 5: $2 + t = 7$`, m`Subtract 2: $t = 5$`]
            }
          ],
          [
            {
              q: m`A rectangle has a perimeter of 46 cm and a length of 15 cm. Use $2(\ell + w) = P$ to find the width.`, a: m`$8$ cm`, key: '8',
              steps: [m`Equation: $2(15 + w) = 46$`, m`Divide by 2: $15 + w = 23$`, m`Subtract 15: $w = 8$ cm`]
            },
            {
              q: m`A rectangle has a perimeter of 50 feet and a width of 9 feet. Use $2(\ell + w) = P$ to find the length.`, a: m`$16$ feet`, key: '16',
              steps: [m`Equation: $2(\ell + 9) = 50$`, m`Divide by 2: $\ell + 9 = 25$`, m`Subtract 9: $\ell = 16$ feet`]
            }
          ],
          [
            {
              q: m`Mia earns \$12 an hour plus a \$25 bonus. She earned \$157. How many hours did she work?`, a: m`$11$ hours`, key: '11',
              steps: [m`Equation: $12h + 25 = 157$`, m`Subtract 25: $12h = 132$`, m`Divide by 12: $h = 11$`]
            },
            {
              q: m`A tutor charges \$15 to sign up plus \$28 an hour. The bill is \$85. How many hours did the tutor work?`, a: m`$2.5$ hours`, key: '2.5',
              steps: [m`Equation: $15 + 28h = 85$`, m`Subtract 15: $28h = 70$`, m`Divide by 28: $h = 2.5$`]
            }
          ]
        ]
      }
    ],

    finals: [
      {
        category: 'Write the Equation',
        q: m`Lia's age is 4 more than 3 times her cousin's age, $c$. The sum of their ages is 32. How old is the cousin?`,
        a: m`7 years old`,
        key: '7',
        steps: [
          m`Lia's age: $3c + 4$`,
          m`Sum of ages: $c + (3c + 4) = 32$, so $4c + 4 = 32$`,
          m`Subtract 4: $4c = 28$`,
          m`Divide by 4: $c = 7$`
        ]
      },
      {
        category: 'Distributive Property',
        q: m`Solve $-3(2x - 5) = 39$.`,
        a: m`$x = -4$`,
        key: '-4',
        steps: [
          m`Divide both sides by $-3$: $2x - 5 = -13$`,
          m`Add 5: $2x = -8$`,
          m`Divide by 2: $x = -4$`,
          m`Check: $-3(2(-4) - 5) = -3(-13) = 39$ ✓`
        ]
      },
      {
        category: 'Real-World Equations',
        q: m`24 students go on a trip. Each pays the same bus fare plus \$6.50 for lunch. The class pays \$372 in all. What is the bus fare for one student?`,
        a: m`\$9`,
        key: '9',
        steps: [
          m`Equation: $24(f + 6.50) = 372$`,
          m`Divide by 24: $f + 6.50 = 15.50$`,
          m`Subtract 6.50: $f = 9$`
        ]
      }
    ]
  });
})();
