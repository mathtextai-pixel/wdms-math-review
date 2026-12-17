/*
 * Grade 7 · Topic 3 Mid-Topic Jeopardy — Percents and Proportions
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
    id: 'g7-topic3-mid',
    grade: 7,
    title: 'Topic 3 Mid-Topic Jeopardy',
    subtitle: 'Percents and Proportions',
    values: [100, 200, 300, 400, 500],

    categories: [
      /* ------------------------------------------------------------------ */
      {
        name: 'Percent of a Number',
        tiles: [
          [
            {
              q: m`What is 10% of 70?`, a: m`$7$`, key: '7',
              steps: [m`$10\% = 0.1$`, m`$0.1 \times 70 = 7$`]
            },
            {
              q: m`What is 50% of 46?`, a: m`$23$`, key: '23',
              steps: [m`$50\%$ is half.`, m`$46 \div 2 = 23$`]
            }
          ],
          [
            {
              q: m`What is 25% of 64?`, a: m`$16$`, key: '16',
              steps: [m`$25\% = \frac{1}{4}$`, m`$64 \div 4 = 16$`]
            },
            {
              q: m`What is 20% of 85?`, a: m`$17$`, key: '17',
              steps: [m`$20\% = \frac{1}{5}$`, m`$85 \div 5 = 17$`]
            }
          ],
          [
            {
              q: m`What is 15% of 120?`, a: m`$18$`, key: '18',
              steps: [m`$15\% = 0.15$`, m`$0.15 \times 120 = 18$`]
            },
            {
              q: m`What is 35% of 80?`, a: m`$28$`, key: '28',
              steps: [m`$35\% = 0.35$`, m`$0.35 \times 80 = 28$`]
            }
          ],
          [
            {
              q: m`What is 0.5% of 600?`, a: m`$3$`, key: '3',
              steps: [m`$0.5\% = 0.005$`, m`$0.005 \times 600 = 3$`]
            },
            {
              q: m`What is 2.5% of 400?`, a: m`$10$`, key: '10',
              steps: [m`$2.5\% = 0.025$`, m`$0.025 \times 400 = 10$`]
            }
          ],
          [
            {
              q: m`A class has 28 students. 75% of them have a pet. How many students have a pet?`, a: m`$21$ students`, key: '21',
              steps: [m`$75\% = \frac{3}{4}$`, m`$\frac{3}{4} \times 28 = 21$`]
            },
            {
              q: m`A coach has 250 balls. 8% of them are flat. How many balls are flat?`, a: m`$20$ balls`, key: '20',
              steps: [m`$8\% = 0.08$`, m`$0.08 \times 250 = 20$`]
            }
          ]
        ]
      },
      /* ------------------------------------------------------------------ */
      {
        name: 'More Than 100%',
        tiles: [
          [
            {
              q: m`What is 200% of 9?`, a: m`$18$`, key: '18',
              steps: [m`$200\% = 2$`, m`$2 \times 9 = 18$`]
            },
            {
              q: m`What is 300% of 7?`, a: m`$21$`, key: '21',
              steps: [m`$300\% = 3$`, m`$3 \times 7 = 21$`]
            }
          ],
          [
            {
              q: m`What is 150% of 30?`, a: m`$45$`, key: '45',
              steps: [m`$150\% = 1.5$`, m`$1.5 \times 30 = 45$`]
            },
            {
              q: m`What is 125% of 16?`, a: m`$20$`, key: '20',
              steps: [m`$125\% = 1.25$`, m`$1.25 \times 16 = 20$`]
            }
          ],
          [
            {
              q: m`What is 110% of 250?`, a: m`$275$`, key: '275',
              steps: [m`$110\% = 1.1$`, m`$1.1 \times 250 = 275$`]
            },
            {
              q: m`What is 140% of 35?`, a: m`$49$`, key: '49',
              steps: [m`$140\% = 1.4$`, m`$1.4 \times 35 = 49$`]
            }
          ],
          [
            {
              q: m`A young tree was 20 inches tall. Now it is 230% as tall. How tall is it now?`, a: m`$46$ inches`, key: '46',
              steps: [m`$230\% = 2.3$`, m`$2.3 \times 20 = 46$ inches`]
            },
            {
              q: m`Last year 40 runners joined a race. This year the number is 165% of last year. How many runners joined this year?`, a: m`$66$ runners`, key: '66',
              steps: [m`$165\% = 1.65$`, m`$1.65 \times 40 = 66$ runners`]
            }
          ],
          [
            {
              q: m`A store pays \$60 for a toy and sells it for 145% of what it paid. How much profit does it make?`, a: m`\$27`, key: '27',
              steps: [m`Price: $1.45 \times 60 = 87$, so \$87.`, m`Profit: $87 - 60 = 27$, so \$27.`]
            },
            {
              q: m`A store pays \$48 for a pair of shoes and sells them for 175% of what it paid. How much profit does it make?`, a: m`\$36`, key: '36',
              steps: [m`Price: $1.75 \times 48 = 84$, so \$84.`, m`Profit: $84 - 48 = 36$, so \$36.`]
            }
          ]
        ]
      },
      /* ------------------------------------------------------------------ */
      {
        name: 'Find the Percent',
        tiles: [
          [
            {
              q: m`9 out of 10 is what percent?`, a: m`$90\%$`, key: '90',
              steps: [m`$\frac{9}{10} = \frac{90}{100}$`, m`$= 90\%$`]
            },
            {
              q: m`1 out of 4 is what percent?`, a: m`$25\%$`, key: '25',
              steps: [m`$\frac{1}{4} = \frac{25}{100}$`, m`$= 25\%$`]
            }
          ],
          [
            {
              q: m`12 is what percent of 40?`, a: m`$30\%$`, key: '30',
              steps: [m`$\frac{12}{40} = 0.3$`, m`$0.3 = 30\%$`]
            },
            {
              q: m`18 is what percent of 24?`, a: m`$75\%$`, key: '75',
              steps: [m`$\frac{18}{24} = \frac{3}{4}$`, m`$\frac{3}{4} = 75\%$`]
            }
          ],
          [
            {
              q: m`26 is what percent of 40?`, a: m`$65\%$`, key: '65',
              steps: [m`$26 \div 40 = 0.65$`, m`$0.65 = 65\%$`]
            },
            {
              q: m`33 is what percent of 60?`, a: m`$55\%$`, key: '55',
              steps: [m`$33 \div 60 = 0.55$`, m`$0.55 = 55\%$`]
            }
          ],
          [
            {
              q: m`2 is what percent of 80?`, a: m`$2.5\%$`, key: '2.5',
              steps: [m`$2 \div 80 = 0.025$`, m`$0.025 = 2.5\%$`]
            },
            {
              q: m`3 is what percent of 400?`, a: m`$0.75\%$`, key: '0.75',
              steps: [m`$3 \div 400 = 0.0075$`, m`$0.0075 = 0.75\%$`]
            }
          ],
          [
            {
              q: m`45 is what percent of 36?`, a: m`$125\%$`, key: '125',
              steps: [m`The part is bigger than the whole, so the percent is more than 100%.`, m`$45 \div 36 = 1.25 = 125\%$`]
            },
            {
              q: m`52 is what percent of 40?`, a: m`$130\%$`, key: '130',
              steps: [m`The part is bigger than the whole, so the percent is more than 100%.`, m`$52 \div 40 = 1.3 = 130\%$`]
            }
          ]
        ]
      },
      /* ------------------------------------------------------------------ */
      {
        name: 'Find the Whole',
        tiles: [
          [
            {
              q: m`5 is 10% of what number?`, a: m`$50$`, key: '50',
              steps: [m`10% is 5, so 100% is 10 times as much.`, m`$5 \times 10 = 50$`]
            },
            {
              q: m`8 is 50% of what number?`, a: m`$16$`, key: '16',
              steps: [m`50% is half, so the whole is double.`, m`$8 \times 2 = 16$`]
            }
          ],
          [
            {
              q: m`12 is 25% of what number?`, a: m`$48$`, key: '48',
              steps: [m`25% is one fourth, so the whole is 4 times as much.`, m`$12 \times 4 = 48$`]
            },
            {
              q: m`9 is 20% of what number?`, a: m`$45$`, key: '45',
              steps: [m`20% is one fifth, so the whole is 5 times as much.`, m`$9 \times 5 = 45$`]
            }
          ],
          [
            {
              q: m`21 is 70% of what number?`, a: m`$30$`, key: '30',
              steps: [m`$21 = 0.7w$`, m`$w = 21 \div 0.7 = 30$`]
            },
            {
              q: m`27 is 60% of what number?`, a: m`$45$`, key: '45',
              steps: [m`$27 = 0.6w$`, m`$w = 27 \div 0.6 = 45$`]
            }
          ],
          [
            {
              q: m`33 is 55% of what number?`, a: m`$60$`, key: '60',
              steps: [m`$33 = 0.55w$`, m`$w = 33 \div 0.55 = 60$`]
            },
            {
              q: m`26 is 65% of what number?`, a: m`$40$`, key: '40',
              steps: [m`$26 = 0.65w$`, m`$w = 26 \div 0.65 = 40$`]
            }
          ],
          [
            {
              q: m`A store sold 42 shirts. That was 35% of the shirts it had. How many shirts did it have?`, a: m`$120$ shirts`, key: '120',
              steps: [m`$42 = 0.35s$`, m`$s = 42 \div 0.35 = 120$ shirts`]
            },
            {
              q: m`Ty spent \$18. That was 24% of his savings. How much had he saved?`, a: m`\$75`, key: '75',
              steps: [m`$18 = 0.24s$`, m`$s = 18 \div 0.24 = 75$, so \$75.`]
            }
          ]
        ]
      },
      /* ------------------------------------------------------------------ */
      {
        name: 'Compare It',
        tiles: [
          [
            {
              q: m`How much greater is 60% of 40 than 40% of 50?`, a: m`$4$`, key: '4',
              steps: [m`$0.6 \times 40 = 24$ and $0.4 \times 50 = 20$`, m`$24 - 20 = 4$`]
            },
            {
              q: m`How much greater is 25% of 80 than 20% of 90?`, a: m`$2$`, key: '2',
              steps: [m`$0.25 \times 80 = 20$ and $0.2 \times 90 = 18$`, m`$20 - 18 = 2$`]
            }
          ],
          [
            {
              q: m`Sam has 10 stickers and gets 20% more. Kim has 10 stickers and gets 30% more. How many more stickers does Kim have?`, a: m`$1$ more sticker`, key: '1',
              steps: [m`Sam: $10 + 2 = 12$`, m`Kim: $10 + 3 = 13$`, m`$13 - 12 = 1$`]
            },
            {
              q: m`Ali runs 4 miles, then 25% farther. Bo runs 3 miles, then 50% farther. How much farther does Ali run in all?`, a: m`$0.5$ mile farther`, key: '0.5',
              steps: [m`Ali: $4 + 1 = 5$ miles`, m`Bo: $3 + 1.5 = 4.5$ miles`, m`$5 - 4.5 = 0.5$ mile`]
            }
          ],
          [
            {
              q: m`Box A has 50 pens, and 18% are blue. Box B has 12 blue pens. How many more blue pens are in Box B?`, a: m`$3$ more`, key: '3',
              steps: [m`Box A: $0.18 \times 50 = 9$ blue pens`, m`$12 - 9 = 3$`]
            },
            {
              q: m`In Class A, 40% of 30 students buy lunch. In Class B, 14 students buy lunch. How many more buy lunch in Class B?`, a: m`$2$ more`, key: '2',
              steps: [m`Class A: $0.4 \times 30 = 12$ students`, m`$14 - 12 = 2$`]
            }
          ],
          [
            {
              q: m`Jar A holds 120 ounces plus 10% more. Jar B holds 100 ounces plus 30% more. How many more ounces are in Jar A?`, a: m`$2$ ounces`, key: '2',
              steps: [m`Jar A: $120 + 12 = 132$ oz`, m`Jar B: $100 + 30 = 130$ oz`, m`$132 - 130 = 2$ oz`]
            },
            {
              q: m`Bag A holds 60 grams plus 25% more. Bag B holds 70 grams plus 10% more. How many more grams are in Bag B?`, a: m`$2$ grams`, key: '2',
              steps: [m`Bag A: $60 + 15 = 75$ g`, m`Bag B: $70 + 7 = 77$ g`, m`$77 - 75 = 2$ g`]
            }
          ],
          [
            {
              q: m`In Group A, 45% of 60 people vote. In Group B, 35% of 80 people vote. How many more people vote in Group B?`, a: m`$1$ more`, key: '1',
              steps: [m`Group A: $0.45 \times 60 = 27$`, m`Group B: $0.35 \times 80 = 28$`, m`$28 - 27 = 1$`]
            },
            {
              q: m`At School A, 15% of 300 students walk to school. At School B, 12% of 400 students walk. How many more walk at School B?`, a: m`$3$ more`, key: '3',
              steps: [m`School A: $0.15 \times 300 = 45$`, m`School B: $0.12 \times 400 = 48$`, m`$48 - 45 = 3$`]
            }
          ]
        ]
      },
      /* ------------------------------------------------------------------ */
      {
        name: 'Tax, Tip, and Sales',
        tiles: [
          [
            {
              q: m`What is a 10% tip on a \$30 bill?`, a: m`\$3`, key: '3',
              steps: [m`$10\% = 0.1$`, m`$0.1 \times 30 = 3$, so \$3.`]
            },
            {
              q: m`What is 5% sales tax on a \$20 item?`, a: m`\$1`, key: '1',
              steps: [m`$5\% = 0.05$`, m`$0.05 \times 20 = 1$, so \$1.`]
            }
          ],
          [
            {
              q: m`What is a 20% tip on a \$45 bill?`, a: m`\$9`, key: '9',
              steps: [m`$20\% = 0.2$`, m`$0.2 \times 45 = 9$, so \$9.`]
            },
            {
              q: m`What is 6% sales tax on a \$50 item?`, a: m`\$3`, key: '3',
              steps: [m`$6\% = 0.06$`, m`$0.06 \times 50 = 3$, so \$3.`]
            }
          ],
          [
            {
              q: m`A \$48 jacket is 25% off. How many dollars do you save?`, a: m`\$12`, key: '12',
              steps: [m`$25\% = \frac{1}{4}$`, m`$48 \div 4 = 12$, so you save \$12.`]
            },
            {
              q: m`A \$60 game is 15% off. How many dollars do you save?`, a: m`\$9`, key: '9',
              steps: [m`$15\% = 0.15$`, m`$0.15 \times 60 = 9$, so you save \$9.`]
            }
          ],
          [
            {
              q: m`A \$35 shirt has 8% sales tax. What is the total cost?`, a: m`\$37.80`, key: '37.80',
              steps: [m`Tax: $0.08 \times 35 = 2.80$`, m`Total: $35 + 2.80 = 37.80$, so \$37.80.`]
            },
            {
              q: m`A \$70 coat is 30% off. What is the sale price?`, a: m`\$49`, key: '49',
              steps: [m`Discount: $0.3 \times 70 = 21$`, m`Sale price: $70 - 21 = 49$, so \$49.`]
            }
          ],
          [
            {
              q: m`In the equation $y = 0.4x$, $y = 18$. What is $x$?`, a: m`$x = 45$`, key: '45',
              steps: [m`$18 = 0.4x$`, m`$x = 18 \div 0.4 = 45$`]
            },
            {
              q: m`In the equation $y = 0.35x$, $y = 14$. What is $x$?`, a: m`$x = 40$`, key: '40',
              steps: [m`$14 = 0.35x$`, m`$x = 14 \div 0.35 = 40$`]
            }
          ]
        ]
      }
    ],

    finals: [
      {
        category: 'More Than 100%',
        q: m`A shop pays \$45 for a lamp and prices it at 220% of what it paid. Later it sells the lamp at 50% of that price. How much profit does the shop make?`,
        a: m`\$4.50`,
        key: '4.50',
        steps: [
          m`First price: $2.2 \times 45 = 99$, so \$99.`,
          m`Sale price: $0.5 \times 99 = 49.50$, so \$49.50.`,
          m`Profit: $49.50 - 45 = 4.50$, so \$4.50.`
        ]
      },
      {
        category: 'Find the Whole',
        q: m`Lee spent 30% of his money on a book and 45% on a game. He has \$15 left. How much money did he start with?`,
        a: m`\$60`,
        key: '60',
        steps: [
          m`Spent: $30\% + 45\% = 75\%$`,
          m`Left: $100\% - 75\% = 25\%$, and 25% is \$15.`,
          m`Whole: $15 \div 0.25 = 60$, so \$60.`
        ]
      },
      {
        category: 'Compare It',
        q: m`Tia has 40 cards and gets 35% more. Raj has 50 cards and gets 10% more. How many more cards does Raj have than Tia?`,
        a: m`$1$ more card`,
        key: '1',
        steps: [
          m`Tia: $40 + 0.35 \times 40 = 40 + 14 = 54$`,
          m`Raj: $50 + 0.10 \times 50 = 50 + 5 = 55$`,
          m`$55 - 54 = 1$`
        ]
      }
    ]
  });
})();
