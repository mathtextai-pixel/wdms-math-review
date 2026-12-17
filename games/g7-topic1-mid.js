/*
 * Grade 7 · Topic 1 Mid-Topic Jeopardy — Integers, Opposites, and Rational Numbers
 *
 * Six categories, five point values, and TWO questions for every tile.
 * Each new game picks one of the two, so the board changes from game to game.
 * These questions are new: none come from the quiz, the study reviews, or the Topic 1 Test game.
 *
 *   q      the question
 *   a      the answer shown on screen
 *   steps  a short, step-by-step explanation (shown when "How to solve it" is tapped)
 *   key    the answer in plain form, used only by the checks (a ratio a:b is written a/b)
 *
 * Text rules:  $...$ is math,  \$ is a dollar sign,  **bold**.
 */
(function () {
  var m = String.raw;

  WDMS.registerGame({
    id: 'g7-topic1-mid',
    grade: 7,
    title: 'Topic 1 Mid-Topic Jeopardy',
    subtitle: 'Integers, Opposites, and Rational Numbers',
    values: [100, 200, 300, 400, 500],

    categories: [
      /* ------------------------------------------------------------------ */
      {
        name: 'Zero Pairs',
        tiles: [
          [
            {
              q: m`What is the opposite of $17$?`, a: m`$-17$`, key: '-17',
              steps: [m`The opposite is the same distance from 0 on the other side.`, m`The opposite of 17 is $-17$.`]
            },
            {
              q: m`What is the opposite of $-42$?`, a: m`$42$`, key: '42',
              steps: [m`$-42$ is 42 units left of 0.`, m`Its opposite is 42 units right of 0: $42$.`]
            }
          ],
          [
            {
              q: m`Find $-26 + 26$.`, a: m`$0$`, key: '0',
              steps: [m`$-26$ and $26$ are opposites.`, m`Opposites add to 0.`]
            },
            {
              q: m`Find $9.3 + (-9.3)$.`, a: m`$0$`, key: '0',
              steps: [m`$9.3$ and $-9.3$ are opposites.`, m`Opposites add to 0.`]
            }
          ],
          [
            {
              q: m`A diver is 48 feet below the surface. What integer shows how far she must rise to reach the surface?`, a: m`$48$`, key: '48',
              steps: [m`Her position is $-48$.`, m`$-48 + 48 = 0$, so she rises 48 feet.`]
            },
            {
              q: m`Ty owes his sister \$35. What integer shows the payment that brings his balance to 0?`, a: m`$35$`, key: '35',
              steps: [m`He owes \$35, so his balance is $-35$.`, m`$-35 + 35 = 0$, so he pays \$35.`]
            }
          ],
          [
            {
              q: m`An elevator goes up 11 floors, down 4 floors, then down 7 floors. What integer is the total change?`, a: m`$0$`, key: '0',
              steps: [m`$11 + (-4) + (-7)$`, m`$-4 + (-7) = -11$, and $11 + (-11) = 0$`]
            },
            {
              q: m`A price rises \$6, falls \$10, then rises \$4. What integer is the total change?`, a: m`$0$`, key: '0',
              steps: [m`$6 + (-10) + 4$`, m`$6 + 4 = 10$, and $10 + (-10) = 0$`]
            }
          ],
          [
            {
              q: m`$a$ is 15 units left of 0. $b$ is the opposite of $a$. What is $a + b$?`, a: m`$0$`, key: '0',
              steps: [m`$a = -15$, so $b = 15$.`, m`$-15 + 15 = 0$`]
            },
            {
              q: m`What number must you add to $-6 + (-8)$ to get 0?`, a: m`$14$`, key: '14',
              steps: [m`$-6 + (-8) = -14$`, m`The opposite of $-14$ is $14$, and $-14 + 14 = 0$.`]
            }
          ]
        ]
      },
      /* ------------------------------------------------------------------ */
      {
        name: 'Rational or Not',
        tiles: [
          [
            {
              q: m`Write $\frac{1}{4}$ as a decimal.`, a: m`$0.25$`, key: '0.25',
              steps: [m`$1 \div 4 = 0.25$`, m`The division ends: it terminates.`]
            },
            {
              q: m`Write $\frac{3}{5}$ as a decimal.`, a: m`$0.6$`, key: '0.6',
              steps: [m`$3 \div 5 = 0.6$`, m`The division ends: it terminates.`]
            }
          ],
          [
            {
              q: m`Write $\frac{9}{20}$ as a decimal.`, a: m`$0.45$`, key: '0.45',
              steps: [m`$\frac{9}{20} = \frac{45}{100}$`, m`$= 0.45$`]
            },
            {
              q: m`Write $\frac{11}{50}$ as a decimal.`, a: m`$0.22$`, key: '0.22',
              steps: [m`$\frac{11}{50} = \frac{22}{100}$`, m`$= 0.22$`]
            }
          ],
          [
            {
              q: m`Write $\frac{2}{9}$ as a decimal. Which digit repeats?`, a: m`$0.\overline{2}$: the 2 repeats`, key: '2',
              steps: [m`$2 \div 9 = 0.222\ldots$`, m`The digit 2 repeats: $0.\overline{2}$`]
            },
            {
              q: m`Write $\frac{4}{9}$ as a decimal. Which digit repeats?`, a: m`$0.\overline{4}$: the 4 repeats`, key: '4',
              steps: [m`$4 \div 9 = 0.444\ldots$`, m`The digit 4 repeats: $0.\overline{4}$`]
            }
          ],
          [
            {
              q: m`Write $2\frac{5}{8}$ as a decimal.`, a: m`$2.625$`, key: '2.625',
              steps: [m`$5 \div 8 = 0.625$`, m`$2 + 0.625 = 2.625$`]
            },
            {
              q: m`Write $-1\frac{7}{16}$ as a decimal.`, a: m`$-1.4375$`, key: '-1.4375',
              steps: [m`$7 \div 16 = 0.4375$`, m`$-1\frac{7}{16} = -1.4375$`]
            }
          ],
          [
            {
              q: m`Write $0.35$ as a fraction in simplest form.`, a: m`$\frac{7}{20}$`, key: '7/20',
              steps: [m`$0.35 = \frac{35}{100}$`, m`Divide both by 5: $\frac{7}{20}$`]
            },
            {
              q: m`Write $-0.48$ as a fraction in simplest form.`, a: m`$-\frac{12}{25}$`, key: '-12/25',
              steps: [m`$-0.48 = -\frac{48}{100}$`, m`Divide both by 4: $-\frac{12}{25}$`]
            }
          ]
        ]
      },
      /* ------------------------------------------------------------------ */
      {
        name: 'Adding Integers',
        tiles: [
          [
            {
              q: m`Find $-5 + (-7)$.`, a: m`$-12$`, key: '-12',
              steps: [m`Same signs: add $5 + 7 = 12$.`, m`Keep the negative sign: $-12$`]
            },
            {
              q: m`Find $-3 + (-10)$.`, a: m`$-13$`, key: '-13',
              steps: [m`Same signs: add $3 + 10 = 13$.`, m`Keep the negative sign: $-13$`]
            }
          ],
          [
            {
              q: m`Find $-17 + 9$.`, a: m`$-8$`, key: '-8',
              steps: [m`Different signs: $17 - 9 = 8$.`, m`$-17$ has the larger absolute value, so the sum is $-8$.`]
            },
            {
              q: m`Find $21 + (-13)$.`, a: m`$8$`, key: '8',
              steps: [m`Different signs: $21 - 13 = 8$.`, m`$21$ has the larger absolute value, so the sum is $8$.`]
            }
          ],
          [
            {
              q: m`Find $-48 + (-36)$.`, a: m`$-84$`, key: '-84',
              steps: [m`Same signs: $48 + 36 = 84$.`, m`Keep the negative sign: $-84$`]
            },
            {
              q: m`Find $-55 + 70$.`, a: m`$15$`, key: '15',
              steps: [m`Different signs: $70 - 55 = 15$.`, m`$70$ has the larger absolute value: $15$`]
            }
          ],
          [
            {
              q: m`Find $-12 + 7 + (-9)$.`, a: m`$-14$`, key: '-14',
              steps: [m`$-12 + 7 = -5$`, m`$-5 + (-9) = -14$`]
            },
            {
              q: m`Find $8 + (-15) + (-6)$.`, a: m`$-13$`, key: '-13',
              steps: [m`$8 + (-15) = -7$`, m`$-7 + (-6) = -13$`]
            }
          ],
          [
            {
              q: m`Find $-125 + 48 + (-73) + 50$.`, a: m`$-100$`, key: '-100',
              steps: [m`Negatives: $-125 + (-73) = -198$`, m`Positives: $48 + 50 = 98$`, m`$-198 + 98 = -100$`]
            },
            {
              q: m`Find $64 + (-90) + 36 + (-25)$.`, a: m`$-15$`, key: '-15',
              steps: [m`Positives: $64 + 36 = 100$`, m`Negatives: $-90 + (-25) = -115$`, m`$100 + (-115) = -15$`]
            }
          ]
        ]
      },
      /* ------------------------------------------------------------------ */
      {
        name: 'Subtracting Integers',
        tiles: [
          [
            {
              q: m`Find $3 - 10$.`, a: m`$-7$`, key: '-7',
              steps: [m`$3 - 10 = 3 + (-10)$`, m`$= -7$`]
            },
            {
              q: m`Find $5 - 13$.`, a: m`$-8$`, key: '-8',
              steps: [m`$5 - 13 = 5 + (-13)$`, m`$= -8$`]
            }
          ],
          [
            {
              q: m`Find $8 - (-6)$.`, a: m`$14$`, key: '14',
              steps: [m`Subtracting $-6$ means adding 6.`, m`$8 + 6 = 14$`]
            },
            {
              q: m`Find $-2 - (-9)$.`, a: m`$7$`, key: '7',
              steps: [m`Subtracting $-9$ means adding 9.`, m`$-2 + 9 = 7$`]
            }
          ],
          [
            {
              q: m`Find $-16 - 9$.`, a: m`$-25$`, key: '-25',
              steps: [m`$-16 - 9 = -16 + (-9)$`, m`$= -25$`]
            },
            {
              q: m`Find $-20 - 14$.`, a: m`$-34$`, key: '-34',
              steps: [m`$-20 - 14 = -20 + (-14)$`, m`$= -34$`]
            }
          ],
          [
            {
              q: m`Find $-31 - (-47)$.`, a: m`$16$`, key: '16',
              steps: [m`$-31 + 47$`, m`$= 16$`]
            },
            {
              q: m`Find $-58 - (-23)$.`, a: m`$-35$`, key: '-35',
              steps: [m`$-58 + 23$`, m`$= -35$`]
            }
          ],
          [
            {
              q: m`Find $-14 - (-6) - 19$.`, a: m`$-27$`, key: '-27',
              steps: [m`$-14 - (-6) = -14 + 6 = -8$`, m`$-8 - 19 = -27$`]
            },
            {
              q: m`Find $25 - 40 - (-12)$.`, a: m`$-3$`, key: '-3',
              steps: [m`$25 - 40 = -15$`, m`$-15 - (-12) = -15 + 12 = -3$`]
            }
          ]
        ]
      },
      /* ------------------------------------------------------------------ */
      {
        name: 'Rational Sums',
        tiles: [
          [
            {
              q: m`Find $-1.5 + (-2.5)$.`, a: m`$-4$`, key: '-4',
              steps: [m`Same signs: $1.5 + 2.5 = 4$.`, m`Keep the negative sign: $-4$`]
            },
            {
              q: m`Find $-0.6 + (-0.9)$.`, a: m`$-1.5$`, key: '-1.5',
              steps: [m`Same signs: $0.6 + 0.9 = 1.5$.`, m`Keep the negative sign: $-1.5$`]
            }
          ],
          [
            {
              q: m`Find $4.2 - 7$.`, a: m`$-2.8$`, key: '-2.8',
              steps: [m`$4.2 + (-7)$`, m`$7 - 4.2 = 2.8$, and the result is negative: $-2.8$`]
            },
            {
              q: m`Find $1.75 - 3$.`, a: m`$-1.25$`, key: '-1.25',
              steps: [m`$1.75 + (-3)$`, m`$3 - 1.75 = 1.25$, and the result is negative: $-1.25$`]
            }
          ],
          [
            {
              q: m`Find $-\frac{2}{5} + \left(-\frac{1}{5}\right)$.`, a: m`$-\frac{3}{5}$`, key: '-3/5',
              steps: [m`Same denominators: $-\frac{2 + 1}{5}$`, m`$= -\frac{3}{5}$`]
            },
            {
              q: m`Find $\frac{1}{6} - \frac{5}{6}$.`, a: m`$-\frac{2}{3}$`, key: '-2/3',
              steps: [m`$\frac{1 - 5}{6} = -\frac{4}{6}$`, m`Simplify: $-\frac{2}{3}$`]
            }
          ],
          [
            {
              q: m`Find $-\frac{1}{2} - \frac{3}{4}$.`, a: m`$-1\frac{1}{4}$`, key: '-5/4',
              steps: [m`$-\frac{2}{4} - \frac{3}{4} = -\frac{5}{4}$`, m`$= -1\frac{1}{4}$`]
            },
            {
              q: m`Find $\frac{2}{3} - \left(-\frac{1}{6}\right)$.`, a: m`$\frac{5}{6}$`, key: '5/6',
              steps: [m`$\frac{2}{3} + \frac{1}{6} = \frac{4}{6} + \frac{1}{6}$`, m`$= \frac{5}{6}$`]
            }
          ],
          [
            {
              q: m`Find $-3\frac{1}{3} + 1\frac{5}{6}$.`, a: m`$-1\frac{1}{2}$`, key: '-3/2',
              steps: [m`$-3\frac{2}{6} + 1\frac{5}{6}$`, m`$3\frac{2}{6} - 1\frac{5}{6} = 1\frac{3}{6}$`, m`The negative is larger: $-1\frac{3}{6} = -1\frac{1}{2}$`]
            },
            {
              q: m`Find $-0.8 - 2\frac{1}{4}$.`, a: m`$-3.05$`, key: '-3.05',
              steps: [m`$2\frac{1}{4} = 2.25$`, m`$-0.8 - 2.25 = -0.8 + (-2.25)$`, m`$= -3.05$`]
            }
          ]
        ]
      },
      /* ------------------------------------------------------------------ */
      {
        name: 'Above and Below',
        tiles: [
          [
            {
              q: m`A bird is 10 feet above the water. A fish is 6 feet below. How far apart are they?`, a: m`$16$ feet`, key: '16',
              steps: [m`$10 - (-6) = 10 + 6$`, m`$= 16$ feet`]
            },
            {
              q: m`A plane is 900 feet up. A cave is 200 feet below the ground under it. How far apart are they?`, a: m`$1{,}100$ feet`, key: '1100',
              steps: [m`$900 - (-200) = 900 + 200$`, m`$= 1{,}100$ feet`]
            }
          ],
          [
            {
              q: m`The low was $-7$°F and the high was 12°F. How much warmer was the high?`, a: m`$19$°F`, key: '19',
              steps: [m`$12 - (-7) = 12 + 7$`, m`$= 19$°F`]
            },
            {
              q: m`A town is 85 feet below sea level. A hill is 140 feet above sea level. What is the difference in elevation?`, a: m`$225$ feet`, key: '225',
              steps: [m`$140 - (-85) = 140 + 85$`, m`$= 225$ feet`]
            }
          ],
          [
            {
              q: m`A climber is at 2.6 meters above a ledge. Her rope hangs to 1.9 meters below the ledge. How long is the rope from her to its end?`, a: m`$4.5$ meters`, key: '4.5',
              steps: [m`$2.6 - (-1.9) = 2.6 + 1.9$`, m`$= 4.5$ meters`]
            },
            {
              q: m`A post sticks up 3.4 feet and is buried 1.8 feet below ground. How long is the post?`, a: m`$5.2$ feet`, key: '5.2',
              steps: [m`$3.4 - (-1.8) = 3.4 + 1.8$`, m`$= 5.2$ feet`]
            }
          ],
          [
            {
              q: m`A diver starts on a board $10\frac{1}{2}$ feet above the water and dives to $8\frac{3}{4}$ feet below the surface. How far does she travel down?`, a: m`$19\frac{1}{4}$ feet`, key: '77/4',
              steps: [m`$10\frac{1}{2} - \left(-8\frac{3}{4}\right) = 10\frac{2}{4} + 8\frac{3}{4}$`, m`$= 18\frac{5}{4} = 19\frac{1}{4}$ feet`]
            },
            {
              q: m`The temperature rose from $-5\frac{1}{2}$°C to $3\frac{1}{4}$°C. How many degrees did it rise?`, a: m`$8\frac{3}{4}$°C`, key: '35/4',
              steps: [m`$3\frac{1}{4} - \left(-5\frac{1}{2}\right) = 3\frac{1}{4} + 5\frac{2}{4}$`, m`$= 8\frac{3}{4}$°C`]
            }
          ],
          [
            {
              q: m`A submarine at $-62.5$ m rises 18.75 m, then dives 30.4 m. Where is it now?`, a: m`$-74.15$ m`, key: '-74.15',
              steps: [m`$-62.5 + 18.75 = -43.75$`, m`$-43.75 - 30.4 = -74.15$`]
            },
            {
              q: m`A balloon at 120.5 m drops 135.25 m into a canyon, then rises 20.5 m. Where is it now (relative to the canyon rim)?`, a: m`$5.75$ m`, key: '5.75',
              steps: [m`$120.5 - 135.25 = -14.75$`, m`$-14.75 + 20.5 = 5.75$ m`]
            }
          ]
        ]
      }
    ],

    finals: [
      {
        category: 'Opposites',
        q: m`$p$ and $q$ are opposites. $p$ is $3\frac{1}{2}$ units left of 0. What is $p - q$?`,
        a: m`$-7$`,
        key: '-7',
        steps: [
          m`$p = -3\frac{1}{2}$, so $q = 3\frac{1}{2}$.`,
          m`$p - q = -3\frac{1}{2} - 3\frac{1}{2}$`,
          m`$= -7$`
        ]
      },
      {
        category: 'Above and Below',
        q: m`A hiker starts at 86.5 feet below sea level and climbs to $142\frac{3}{4}$ feet above sea level. How many feet does she climb?`,
        a: m`$229.25$ feet`,
        key: '229.25',
        steps: [
          m`$142\frac{3}{4} = 142.75$`,
          m`$142.75 - (-86.5) = 142.75 + 86.5$`,
          m`$= 229.25$ feet`
        ]
      },
      {
        category: 'Debts and Payments',
        q: m`Lena owes \$18.40 to one friend and \$9.85 to another. She pays back \$12.50. What rational number represents her balance now?`,
        a: m`$-15.75$ (she still owes \$15.75)`,
        key: '-15.75',
        steps: [
          m`Debts: $-18.40 + (-9.85) = -28.25$`,
          m`Payment: $-28.25 + 12.50$`,
          m`$= -15.75$`
        ]
      }
    ]
  });
})();
