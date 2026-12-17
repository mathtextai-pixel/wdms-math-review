/*
 * Grade 6 · Topic 2 Mid-Topic Jeopardy — Integers, Rational Numbers, and Absolute Value
 *
 * Six categories, five point values, and TWO questions for every tile.
 * Each new game picks one of the two, so the board changes from game to game.
 * These questions are new: none come from the quiz, the test, or the study review.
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
    id: 'g6-topic2-mid',
    grade: 6,
    title: 'Topic 2 Mid-Topic Jeopardy',
    subtitle: 'Integers, Rational Numbers, and Absolute Value',
    values: [100, 200, 300, 400, 500],

    categories: [
      /* ------------------------------------------------------------------ */
      {
        name: 'Opposites',
        tiles: [
          [
            {
              q: m`What is the opposite of $12$?`, a: m`$-12$`, key: '-12',
              steps: [m`Opposites are the same distance from 0 on opposite sides.`, m`The opposite of $12$ is $-12$.`]
            },
            {
              q: m`What is the opposite of $-30$?`, a: m`$30$`, key: '30',
              steps: [m`Opposites are the same distance from 0 on opposite sides.`, m`The opposite of $-30$ is $30$.`]
            }
          ],
          [
            {
              q: m`What is the opposite of the opposite of $-6$?`, a: m`$-6$`, key: '-6',
              steps: [m`The opposite of $-6$ is $6$.`, m`The opposite of $6$ is $-6$.`]
            },
            {
              q: m`What is the opposite of the opposite of $19$?`, a: m`$19$`, key: '19',
              steps: [m`The opposite of $19$ is $-19$.`, m`The opposite of $-19$ is $19$.`]
            }
          ],
          [
            {
              q: m`Simplify $-(-33)$.`, a: m`$33$`, key: '33',
              steps: [m`$-(-33)$ means "the opposite of $-33$."`, m`The opposite of $-33$ is $33$.`]
            },
            {
              q: m`Simplify $-(-8.6)$.`, a: m`$8.6$`, key: '8.6',
              steps: [m`$-(-8.6)$ means "the opposite of $-8.6$."`, m`The opposite of $-8.6$ is $8.6$.`]
            }
          ],
          [
            {
              q: m`A number is 11 units from 0, to the **left** of 0. What is its opposite?`, a: m`$11$`, key: '11',
              steps: [m`Left of 0 means negative, so the number is $-11$.`, m`The opposite of $-11$ is $11$.`]
            },
            {
              q: m`A number is 24 units from 0, to the **right** of 0. What is its opposite?`, a: m`$-24$`, key: '-24',
              steps: [m`Right of 0 means positive, so the number is $24$.`, m`The opposite of $24$ is $-24$.`]
            }
          ],
          [
            {
              q: m`A number and its opposite are 18 units apart on a number line. What is the negative number?`, a: m`$-9$`, key: '-9',
              steps: [m`Each number is half of 18 away from 0: $18 \div 2 = 9$.`, m`The two numbers are $9$ and $-9$, so the negative one is $-9$.`]
            },
            {
              q: m`A number and its opposite are 26 units apart on a number line. What is the positive number?`, a: m`$13$`, key: '13',
              steps: [m`Each number is half of 26 away from 0: $26 \div 2 = 13$.`, m`The two numbers are $13$ and $-13$, so the positive one is $13$.`]
            }
          ]
        ]
      },
      /* ------------------------------------------------------------------ */
      {
        name: 'Integers in Real Life',
        tiles: [
          [
            {
              q: m`A fish swims 40 feet **below** sea level. Write an integer for its position.`, a: m`$-40$`, key: '-40',
              steps: [m`Sea level is 0. Below sea level is negative.`, m`40 feet below is $-40$.`]
            },
            {
              q: m`A kite flies 75 feet **above** the ground. Write an integer for its height.`, a: m`$75$`, key: '75',
              steps: [m`The ground is 0. Above the ground is positive.`, m`75 feet above is $75$.`]
            }
          ],
          [
            {
              q: m`A team **loses** 9 yards on a play. Write an integer for the change.`, a: m`$-9$`, key: '-9',
              steps: [m`A loss is a negative change.`, m`Losing 9 yards is $-9$.`]
            },
            {
              q: m`Ana **withdraws** \$45 from her bank account. Write an integer for the change in her balance.`, a: m`$-45$`, key: '-45',
              steps: [m`Taking money out is a negative change.`, m`Withdrawing \$45 is $-45$.`]
            }
          ],
          [
            {
              q: m`A town is 280 feet below sea level. What does 0 stand for in this situation?`, a: m`Sea level`, key: '0',
              steps: [m`Heights are measured from sea level.`, m`So 0 stands for sea level, and the town is at $-280$ feet.`]
            },
            {
              q: m`The temperature is 14 degrees below zero. Write an integer for the temperature.`, a: m`$-14^\circ$`, key: '-14',
              steps: [m`Below zero is negative.`, m`14 degrees below zero is $-14$.`]
            }
          ],
          [
            {
              q: m`An elevator starts on the ground floor (0) and goes **down** 2 floors, then **down** 3 more. Write an integer for its floor.`, a: m`$-5$`, key: '-5',
              steps: [m`Down 2 floors: $-2$`, m`Down 3 more: $-2 - 3 = -5$`]
            },
            {
              q: m`A score starts at 0. A player loses 20 points, then earns 15 points. What is the score now?`, a: m`$-5$`, key: '-5',
              steps: [m`Lose 20: $0 - 20 = -20$`, m`Earn 15: $-20 + 15 = -5$`]
            }
          ],
          [
            {
              q: m`A bird is 30 feet above sea level. A shark is 45 feet below sea level. How many feet apart are they?`, a: m`$75$ feet`, key: '75',
              steps: [m`The bird is 30 feet above 0. The shark is 45 feet below 0.`, m`They are on opposite sides of 0, so add: $30 + 45 = 75$ feet.`]
            },
            {
              q: m`At noon it was $8^\circ$F. At midnight it was $-6^\circ$F. How many degrees did the temperature drop?`, a: m`$14$ degrees`, key: '14',
              steps: [m`From $8$ down to $0$ is 8 degrees. From $0$ down to $-6$ is 6 degrees.`, m`$8 + 6 = 14$ degrees`]
            }
          ]
        ]
      },
      /* ------------------------------------------------------------------ */
      {
        name: 'Number Line Numbers',
        tiles: [
          [
            {
              q: m`A number line is split into quarters. Point $A$ is 3 tick marks to the left of 0. What number is at $A$?`, a: m`$-\frac{3}{4}$`, key: '-0.75',
              steps: [m`Each tick mark is $\frac{1}{4}$.`, m`3 ticks left of 0 is $-\frac{3}{4}$, or $-0.75$.`]
            },
            {
              q: m`A number line is split into fifths. Point $B$ is 2 tick marks to the left of 0. What number is at $B$?`, a: m`$-\frac{2}{5}$`, key: '-0.4',
              steps: [m`Each tick mark is $\frac{1}{5}$.`, m`2 ticks left of 0 is $-\frac{2}{5}$, or $-0.4$.`]
            }
          ],
          [
            {
              q: m`Write $-2\frac{1}{4}$ as a decimal.`, a: m`$-2.25$`, key: '-2.25',
              steps: [m`$\frac{1}{4} = 0.25$`, m`So $-2\frac{1}{4} = -2.25$`]
            },
            {
              q: m`Write $-3\frac{3}{5}$ as a decimal.`, a: m`$-3.6$`, key: '-3.6',
              steps: [m`$\frac{3}{5} = 0.6$`, m`So $-3\frac{3}{5} = -3.6$`]
            }
          ],
          [
            {
              q: m`Write $-1.75$ as a mixed number.`, a: m`$-1\frac{3}{4}$`, key: '-1.75',
              steps: [m`$0.75 = \frac{75}{100} = \frac{3}{4}$`, m`So $-1.75 = -1\frac{3}{4}$`]
            },
            {
              q: m`Write $-4.2$ as a mixed number.`, a: m`$-4\frac{1}{5}$`, key: '-4.2',
              steps: [m`$0.2 = \frac{2}{10} = \frac{1}{5}$`, m`So $-4.2 = -4\frac{1}{5}$`]
            }
          ],
          [
            {
              q: m`A number line is split into tenths. Point $C$ is halfway between $-1$ and $-2$. What number is at $C$?`, a: m`$-1.5$`, key: '-1.5',
              steps: [m`Halfway from $-1$ to $-2$ is 5 tenths past $-1$.`, m`$C = -1.5$, or $-1\frac{1}{2}$`]
            },
            {
              q: m`A number line is split into quarters. Point $D$ is 1 tick mark to the left of $-3$. What number is at $D$?`, a: m`$-3\frac{1}{4}$`, key: '-3.25',
              steps: [m`Each tick mark is $\frac{1}{4}$.`, m`1 tick left of $-3$ is $-3\frac{1}{4}$, or $-3.25$.`]
            }
          ],
          [
            {
              q: m`What number is halfway between $-\frac{1}{2}$ and $-1$?`, a: m`$-\frac{3}{4}$`, key: '-0.75',
              steps: [m`$-\frac{1}{2} = -\frac{2}{4}$ and $-1 = -\frac{4}{4}$`, m`Halfway between $-\frac{2}{4}$ and $-\frac{4}{4}$ is $-\frac{3}{4}$.`]
            },
            {
              q: m`What number is halfway between $-2.4$ and $-2.8$?`, a: m`$-2.6$`, key: '-2.6',
              steps: [m`The two numbers are $0.4$ apart, so go $0.2$ from each.`, m`$-2.4 - 0.2 = -2.6$`]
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
              q: m`Which is greater: $-5$ or $-8$?`, a: m`$-5$`, key: '-5',
              steps: [m`On a number line, $-5$ is to the right of $-8$.`, m`So $-5 > -8$.`]
            },
            {
              q: m`Which is less: $-1$ or $-10$?`, a: m`$-10$`, key: '-10',
              steps: [m`On a number line, $-10$ is to the left of $-1$.`, m`So $-10 < -1$.`]
            }
          ],
          [
            {
              q: m`Which is greater: $-0.3$ or $-0.35$?`, a: m`$-0.3$`, key: '-0.3',
              steps: [m`$-0.3 = -0.30$, which is closer to 0 than $-0.35$.`, m`So $-0.3 > -0.35$.`]
            },
            {
              q: m`Which is less: $-2.7$ or $-2.07$?`, a: m`$-2.7$`, key: '-2.7',
              steps: [m`$-2.7 = -2.70$, which is farther left than $-2.07$.`, m`So $-2.7 < -2.07$.`]
            }
          ],
          [
            {
              q: m`Which is greater: $-\frac{2}{3}$ or $-\frac{3}{4}$?`, a: m`$-\frac{2}{3}$`, key: '-2/3',
              steps: [m`$\frac{2}{3} = \frac{8}{12}$ and $\frac{3}{4} = \frac{9}{12}$.`, m`$-\frac{8}{12}$ is closer to 0, so $-\frac{2}{3} > -\frac{3}{4}$.`]
            },
            {
              q: m`Which is less: $-\frac{3}{5}$ or $-\frac{1}{2}$?`, a: m`$-\frac{3}{5}$`, key: '-0.6',
              steps: [m`$-\frac{3}{5} = -0.6$ and $-\frac{1}{2} = -0.5$.`, m`$-0.6$ is farther left, so $-\frac{3}{5} < -\frac{1}{2}$.`]
            }
          ],
          [
            {
              q: m`Order from least to greatest: $\;-1.2,\; 0.8,\; -\frac{1}{2},\; -2$. Which number is **second**?`, a: m`$-2,\; -1.2,\; -\frac{1}{2},\; 0.8$ (second: $-1.2$)`, key: '-1.2',
              steps: [m`Negatives first. The farthest left is $-2$, then $-1.2$, then $-\frac{1}{2} = -0.5$.`, m`Then the positive number $0.8$.`]
            },
            {
              q: m`Order from least to greatest: $\;-3.5,\; -3\frac{1}{4},\; 1,\; -4$. Which number is **second**?`, a: m`$-4,\; -3.5,\; -3\frac{1}{4},\; 1$ (second: $-3.5$)`, key: '-3.5',
              steps: [m`$-3\frac{1}{4} = -3.25$`, m`Farthest left: $-4$, then $-3.5$, then $-3.25$, then $1$.`]
            }
          ],
          [
            {
              q: m`Which is the **greatest**: $\;-6\frac{1}{3},\; -6.3,\; -6\frac{1}{4},\; -6.35$?`, a: m`$-6\frac{1}{4}$`, key: '-6.25',
              steps: [m`Change to decimals: $-6.333\ldots,\; -6.3,\; -6.25,\; -6.35$.`, m`The one closest to 0 is $-6.25 = -6\frac{1}{4}$.`]
            },
            {
              q: m`Which is the **least**: $\;-2\frac{3}{4},\; -2.7,\; -2\frac{4}{5},\; -2.78$?`, a: m`$-2\frac{4}{5}$`, key: '-2.8',
              steps: [m`Change to decimals: $-2.75,\; -2.7,\; -2.8,\; -2.78$.`, m`The one farthest left is $-2.8 = -2\frac{4}{5}$.`]
            }
          ]
        ]
      },
      /* ------------------------------------------------------------------ */
      {
        name: 'Absolute Value',
        tiles: [
          [
            {
              q: m`Find $\lvert -19\rvert $.`, a: m`$19$`, key: '19',
              steps: [m`Absolute value is the distance from 0.`, m`$-19$ is 19 units from 0, so $\lvert -19\rvert = 19$.`]
            },
            {
              q: m`Find $\lvert 42\rvert $.`, a: m`$42$`, key: '42',
              steps: [m`Absolute value is the distance from 0.`, m`$42$ is 42 units from 0, so $\lvert 42\rvert = 42$.`]
            }
          ],
          [
            {
              q: m`Find $\lvert -6.25\rvert $.`, a: m`$6.25$`, key: '6.25',
              steps: [m`Absolute value is the distance from 0.`, m`$\lvert -6.25\rvert = 6.25$`]
            },
            {
              q: m`Find $\left\lvert -\frac{7}{8}\right\rvert $.`, a: m`$\frac{7}{8}$`, key: '7/8',
              steps: [m`Absolute value is the distance from 0.`, m`$\left\lvert -\frac{7}{8}\right\rvert = \frac{7}{8}$`]
            }
          ],
          [
            {
              q: m`The absolute value of a number is 13. The number is negative. What is the number?`, a: m`$-13$`, key: '-13',
              steps: [m`The numbers 13 units from 0 are $13$ and $-13$.`, m`The negative one is $-13$.`]
            },
            {
              q: m`Two numbers have an absolute value of 5.5. What is the **lesser** number?`, a: m`$-5.5$`, key: '-5.5',
              steps: [m`The numbers 5.5 units from 0 are $5.5$ and $-5.5$.`, m`The lesser one is $-5.5$.`]
            }
          ],
          [
            {
              q: m`Find $\lvert -12\rvert + \lvert 4\rvert $.`, a: m`$16$`, key: '16',
              steps: [m`$\lvert -12\rvert = 12$ and $\lvert 4\rvert = 4$`, m`$12 + 4 = 16$`]
            },
            {
              q: m`Find $\lvert -9\rvert - \lvert -3\rvert $.`, a: m`$6$`, key: '6',
              steps: [m`$\lvert -9\rvert = 9$ and $\lvert -3\rvert = 3$`, m`$9 - 3 = 6$`]
            }
          ],
          [
            {
              q: m`Which has the **greatest** absolute value: $\;-7.5,\; 6,\; -2,\; 7.2$?`, a: m`$-7.5$`, key: '-7.5',
              steps: [m`Absolute values: $7.5,\; 6,\; 2,\; 7.2$`, m`The greatest is $7.5$, from $-7.5$.`]
            },
            {
              q: m`Which has the **least** absolute value: $\;-0.8,\; 1.2,\; -0.25,\; 0.4$?`, a: m`$-0.25$`, key: '-0.25',
              steps: [m`Absolute values: $0.8,\; 1.2,\; 0.25,\; 0.4$`, m`The least is $0.25$, from $-0.25$.`]
            }
          ]
        ]
      },
      /* ------------------------------------------------------------------ */
      {
        name: 'Debts and Distances',
        tiles: [
          [
            {
              q: m`Max has a balance of $-\$32$. How much does he owe?`, a: m`\$32`, key: '32',
              steps: [m`A negative balance is a debt.`, m`The debt is the absolute value: $\lvert -32\rvert = 32$, so he owes \$32.`]
            },
            {
              q: m`Jess has a balance of $-\$18.50$. How much does she owe?`, a: m`\$18.50`, key: '18.5',
              steps: [m`A negative balance is a debt.`, m`The debt is the absolute value: $\lvert -18.50\rvert = 18.50$, so she owes \$18.50.`]
            }
          ],
          [
            {
              q: m`Which balance shows the **greater** debt: $-\$60$ or $-\$75$? Give the debt.`, a: m`$-\$75$ (a debt of \$75)`, key: '75',
              steps: [m`Compare absolute values: $\lvert -60\rvert = 60$ and $\lvert -75\rvert = 75$.`, m`\$75 is more, so $-\$75$ shows the greater debt.`]
            },
            {
              q: m`Which balance shows the **smaller** debt: $-\$14$ or $-\$9$? Give the debt.`, a: m`$-\$9$ (a debt of \$9)`, key: '9',
              steps: [m`Compare absolute values: $\lvert -14\rvert = 14$ and $\lvert -9\rvert = 9$.`, m`\$9 is less, so $-\$9$ shows the smaller debt.`]
            }
          ],
          [
            {
              q: m`A diver is at $-28$ feet. A bird is at $15$ feet. How many feet farther from sea level is the diver?`, a: m`$13$ feet`, key: '13',
              steps: [m`Distances from sea level: $\lvert -28\rvert = 28$ and $\lvert 15\rvert = 15$.`, m`$28 - 15 = 13$ feet farther`]
            },
            {
              q: m`A cave floor is at $-52$ meters. A hilltop is at $38$ meters. How many meters farther from 0 is the cave floor?`, a: m`$14$ meters`, key: '14',
              steps: [m`Distances from 0: $\lvert -52\rvert = 52$ and $\lvert 38\rvert = 38$.`, m`$52 - 38 = 14$ meters farther`]
            }
          ],
          [
            {
              q: m`Three balances: $-\$41.25$, $-\$41.52$, $-\$40.95$. What is the **largest** debt?`, a: m`\$41.52`, key: '41.52',
              steps: [m`Debts are the absolute values: \$41.25, \$41.52, \$40.95.`, m`The largest is \$41.52.`]
            },
            {
              q: m`Three balances: $-\$66.80$, $-\$68.06$, $-\$66.08$. What is the **smallest** debt?`, a: m`\$66.08`, key: '66.08',
              steps: [m`Debts are the absolute values: \$66.80, \$68.06, \$66.08.`, m`The smallest is \$66.08.`]
            }
          ],
          [
            {
              q: m`Rae's balance is $-\$35$. She deposits \$50. What is her new balance?`, a: m`\$15`, key: '15',
              steps: [m`\$35 of the deposit pays off the debt, bringing her to 0.`, m`$50 - 35 = 15$, so her balance is \$15.`]
            },
            {
              q: m`Dev's balance is \$20. He spends \$48. What is his new balance?`, a: m`$-\$28$`, key: '-28',
              steps: [m`The first \$20 brings him to 0.`, m`$48 - 20 = 28$ more, so his balance is $-\$28$.`]
            }
          ]
        ]
      }
    ],

    finals: [
      {
        category: 'Absolute Value',
        q: m`Order from **least** to **greatest**: $\;\lvert -4.5\rvert ,\; -5,\; \lvert 3\rvert ,\; -\lvert -6\rvert $. Which number is **third**?`,
        a: m`$-\lvert -6\rvert ,\; -5,\; \lvert 3\rvert ,\; \lvert -4.5\rvert $ (third: $\lvert 3\rvert = 3$)`,
        key: '3',
        steps: [
          m`$\lvert -4.5\rvert = 4.5$, $\;\lvert 3\rvert = 3$, $\;-\lvert -6\rvert = -6$`,
          m`The values are $4.5,\; -5,\; 3,\; -6$.`,
          m`Least to greatest: $-6,\; -5,\; 3,\; 4.5$. The third is $3$.`
        ]
      },
      {
        category: 'Rational Numbers',
        q: m`Point $M$ is at $-1\frac{1}{2}$. Point $N$ is the opposite of $M$. How far apart are $M$ and $N$?`,
        a: m`$3$ units`,
        key: '3',
        steps: [
          m`The opposite of $-1\frac{1}{2}$ is $1\frac{1}{2}$.`,
          m`Each point is $1\frac{1}{2}$ units from 0, on opposite sides.`,
          m`$1\frac{1}{2} + 1\frac{1}{2} = 3$ units`
        ]
      },
      {
        category: 'Debts',
        q: m`Ava owes \$24. Ben's balance is $-\$31$. Cal's debt is \$5 less than Ben's. Who owes the **least**, and how much?`,
        a: m`Ava owes the least, \$24 (Ben \$31, Cal \$26)`,
        key: '24',
        steps: [
          m`Ben's debt is $\lvert -31\rvert = 31$, so Ben owes \$31.`,
          m`Cal owes $31 - 5 = 26$ dollars.`,
          m`Debts: Ava \$24, Ben \$31, Cal \$26. The least is **Ava**, \$24.`
        ]
      }
    ]
  });
})();
