/*
 * Grade 6 · Topic 3 Mid-Topic Jeopardy — Exponents, GCF and LCM, and Numerical Expressions
 *
 * Six categories, five point values, and TWO questions for every tile.
 * Each new game picks one of the two, so the board changes from game to game.
 * These questions are new: none come from the quiz, the study reviews, or the Topic 3 Test game.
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
    id: 'g6-topic3-mid',
    grade: 6,
    title: 'Topic 3 Mid-Topic Jeopardy',
    subtitle: 'Exponents, GCF and LCM, and Numerical Expressions',
    values: [100, 200, 300, 400, 500],

    categories: [
      /* ------------------------------------------------------------------ */
      {
        name: 'Powers',
        tiles: [
          [
            {
              q: m`Evaluate $6^2$.`, a: m`$36$`, key: '36',
              steps: [m`$6^2 = 6 \times 6$`, m`$= 36$`]
            },
            {
              q: m`Evaluate $9^2$.`, a: m`$81$`, key: '81',
              steps: [m`$9^2 = 9 \times 9$`, m`$= 81$`]
            }
          ],
          [
            {
              q: m`You write $4 \times 4 \times 4 \times 4 \times 4 \times 4 \times 4$ as a power. What is the exponent?`, a: m`$7$ (the power is $4^7$)`, key: '7',
              steps: [m`The base 4 is used as a factor 7 times.`, m`So the exponent is 7: $4^7$`]
            },
            {
              q: m`In $12^5$, what is the base?`, a: m`$12$`, key: '12',
              steps: [m`The base is the number being multiplied.`, m`In $12^5$, the base is 12 and the exponent is 5.`]
            }
          ],
          [
            {
              q: m`Evaluate $5^3 - 5^2$.`, a: m`$100$`, key: '100',
              steps: [m`$5^3 = 125$ and $5^2 = 25$`, m`$125 - 25 = 100$`]
            },
            {
              q: m`Evaluate $2^4 + 4^2$.`, a: m`$32$`, key: '32',
              steps: [m`$2^4 = 16$ and $4^2 = 16$`, m`$16 + 16 = 32$`]
            }
          ],
          [
            {
              q: m`What is the value of $10^5$?`, a: m`$100{,}000$`, key: '100000',
              steps: [m`$10^5$ is 10 used as a factor 5 times.`, m`That is 1 followed by 5 zeros: $100{,}000$`]
            },
            {
              q: m`Evaluate $6^0 + 6^1 + 6^2$.`, a: m`$43$`, key: '43',
              steps: [m`$6^0 = 1$, $\;6^1 = 6$, $\;6^2 = 36$`, m`$1 + 6 + 36 = 43$`]
            }
          ],
          [
            {
              q: m`$2^{?} = 128$. What is the missing exponent?`, a: m`$7$`, key: '7',
              steps: [m`Keep doubling: 2, 4, 8, 16, 32, 64, 128`, m`That is seven 2s, so $2^7 = 128$.`]
            },
            {
              q: m`$3^{?} = 81$. What is the missing exponent?`, a: m`$4$`, key: '4',
              steps: [m`3, 9, 27, 81`, m`That is four 3s, so $3^4 = 81$.`]
            }
          ]
        ]
      },
      /* ------------------------------------------------------------------ */
      {
        name: 'GCF',
        tiles: [
          [
            {
              q: m`What is the GCF of 8 and 12?`, a: m`$4$`, key: '4',
              steps: [m`Factors of 8: 1, 2, 4, 8`, m`The greatest that divides 12 is 4.`]
            },
            {
              q: m`What is the GCF of 9 and 21?`, a: m`$3$`, key: '3',
              steps: [m`Factors of 9: 1, 3, 9`, m`The greatest that divides 21 is 3.`]
            }
          ],
          [
            {
              q: m`What is the GCF of 16 and 24?`, a: m`$8$`, key: '8',
              steps: [m`Factors of 16: 1, 2, 4, 8, 16`, m`The greatest that divides 24 is 8.`]
            },
            {
              q: m`What is the GCF of 15 and 35?`, a: m`$5$`, key: '5',
              steps: [m`Factors of 15: 1, 3, 5, 15`, m`The greatest that divides 35 is 5.`]
            }
          ],
          [
            {
              q: m`What is the GCF of 45 and 60?`, a: m`$15$`, key: '15',
              steps: [m`$45 = 15 \times 3$ and $60 = 15 \times 4$`, m`3 and 4 share only 1, so the GCF is 15.`]
            },
            {
              q: m`What is the GCF of 32 and 56?`, a: m`$8$`, key: '8',
              steps: [m`$32 = 8 \times 4$ and $56 = 8 \times 7$`, m`4 and 7 share only 1, so the GCF is 8.`]
            }
          ],
          [
            {
              q: m`What is the GCF of 13 and 20?`, a: m`$1$`, key: '1',
              steps: [m`13 is prime, and 13 does not divide 20.`, m`The only common factor is 1.`]
            },
            {
              q: m`What is the GCF of 48 and 72?`, a: m`$24$`, key: '24',
              steps: [m`$48 = 24 \times 2$ and $72 = 24 \times 3$`, m`2 and 3 share only 1, so the GCF is 24.`]
            }
          ],
          [
            {
              q: m`What is the GCF of 18, 27, and 45?`, a: m`$9$`, key: '9',
              steps: [m`Factors of 18: 1, 2, 3, 6, 9, 18`, m`9 divides 27 and 45 too. 18 does not divide 27.`, m`The GCF is 9.`]
            },
            {
              q: m`What is the GCF of 24, 36, and 60?`, a: m`$12$`, key: '12',
              steps: [m`$24 = 12 \times 2$, $\;36 = 12 \times 3$, $\;60 = 12 \times 5$`, m`2, 3, and 5 share only 1, so the GCF is 12.`]
            }
          ]
        ]
      },
      /* ------------------------------------------------------------------ */
      {
        name: 'LCM',
        tiles: [
          [
            {
              q: m`What is the LCM of 3 and 5?`, a: m`$15$`, key: '15',
              steps: [m`Multiples of 5: 5, 10, 15`, m`15 is the first one 3 divides.`]
            },
            {
              q: m`What is the LCM of 2 and 9?`, a: m`$18$`, key: '18',
              steps: [m`Multiples of 9: 9, 18`, m`18 is the first one 2 divides.`]
            }
          ],
          [
            {
              q: m`What is the LCM of 4 and 10?`, a: m`$20$`, key: '20',
              steps: [m`Multiples of 10: 10, 20`, m`20 is the first one 4 divides.`]
            },
            {
              q: m`What is the LCM of 5 and 15?`, a: m`$15$`, key: '15',
              steps: [m`15 is a multiple of 5.`, m`So the LCM is 15 itself.`]
            }
          ],
          [
            {
              q: m`What is the LCM of 10 and 12?`, a: m`$60$`, key: '60',
              steps: [m`Multiples of 12: 12, 24, 36, 48, 60`, m`60 is the first one 10 divides.`]
            },
            {
              q: m`What is the LCM of 14 and 21?`, a: m`$42$`, key: '42',
              steps: [m`Multiples of 21: 21, 42`, m`42 is the first one 14 divides.`]
            }
          ],
          [
            {
              q: m`What is the LCM of 16 and 24?`, a: m`$48$`, key: '48',
              steps: [m`Multiples of 24: 24, 48`, m`48 is the first one 16 divides.`]
            },
            {
              q: m`What is the LCM of 15 and 25?`, a: m`$75$`, key: '75',
              steps: [m`Multiples of 25: 25, 50, 75`, m`75 is the first one 15 divides.`]
            }
          ],
          [
            {
              q: m`What is the LCM of 4, 6, and 9?`, a: m`$36$`, key: '36',
              steps: [m`Multiples of 9: 9, 18, 27, 36`, m`36 is the first one that both 4 and 6 divide.`]
            },
            {
              q: m`What is the LCM of 3, 8, and 12?`, a: m`$24$`, key: '24',
              steps: [m`Multiples of 12: 12, 24`, m`24 is the first one that both 3 and 8 divide.`]
            }
          ]
        ]
      },
      /* ------------------------------------------------------------------ */
      {
        name: 'Order of Operations',
        tiles: [
          [
            {
              q: m`Evaluate $12 - 3 \times 2$.`, a: m`$6$`, key: '6',
              steps: [m`Multiply first: $3 \times 2 = 6$`, m`$12 - 6 = 6$`]
            },
            {
              q: m`Evaluate $18 \div 3 + 7$.`, a: m`$13$`, key: '13',
              steps: [m`Divide first: $18 \div 3 = 6$`, m`$6 + 7 = 13$`]
            }
          ],
          [
            {
              q: m`Evaluate $(15 - 6) \div 3 + 4$.`, a: m`$7$`, key: '7',
              steps: [m`Parentheses: $15 - 6 = 9$`, m`$9 \div 3 = 3$, then $3 + 4 = 7$`]
            },
            {
              q: m`Evaluate $4 \times (8 - 5) - 2$.`, a: m`$10$`, key: '10',
              steps: [m`Parentheses: $8 - 5 = 3$`, m`$4 \times 3 = 12$, then $12 - 2 = 10$`]
            }
          ],
          [
            {
              q: m`Evaluate $3^2 + 4 \times 5$.`, a: m`$29$`, key: '29',
              steps: [m`Exponent: $3^2 = 9$. Multiply: $4 \times 5 = 20$`, m`$9 + 20 = 29$`]
            },
            {
              q: m`Evaluate $36 \div 2^2 - 5$.`, a: m`$4$`, key: '4',
              steps: [m`Exponent: $2^2 = 4$`, m`$36 \div 4 = 9$, then $9 - 5 = 4$`]
            }
          ],
          [
            {
              q: m`Evaluate $[(9 + 3) \div 4]^2$.`, a: m`$9$`, key: '9',
              steps: [m`Inside first: $9 + 3 = 12$, and $12 \div 4 = 3$`, m`Then the exponent: $3^2 = 9$`]
            },
            {
              q: m`Evaluate $50 - [3 \times (2 + 4)]$.`, a: m`$32$`, key: '32',
              steps: [m`Parentheses: $2 + 4 = 6$. Brackets: $3 \times 6 = 18$`, m`$50 - 18 = 32$`]
            }
          ],
          [
            {
              q: m`Evaluate $2.5 \times 4 + 6^2 \div (10 - 1)$.`, a: m`$14$`, key: '14',
              steps: [m`Parentheses: $10 - 1 = 9$. Exponent: $6^2 = 36$`, m`$2.5 \times 4 = 10$ and $36 \div 9 = 4$`, m`$10 + 4 = 14$`]
            },
            {
              q: m`Evaluate $(1.2 + 0.8)^3 - 15 \div 3$.`, a: m`$3$`, key: '3',
              steps: [m`Parentheses: $1.2 + 0.8 = 2$`, m`Exponent: $2^3 = 8$. Divide: $15 \div 3 = 5$`, m`$8 - 5 = 3$`]
            }
          ]
        ]
      },
      /* ------------------------------------------------------------------ */
      {
        name: 'Decimal and Fraction Powers',
        tiles: [
          [
            {
              q: m`Evaluate $(0.1)^2$.`, a: m`$0.01$`, key: '0.01',
              steps: [m`$0.1 \times 0.1$`, m`$= 0.01$`]
            },
            {
              q: m`Evaluate $\left(\frac{1}{3}\right)^2$.`, a: m`$\frac{1}{9}$`, key: '1/9',
              steps: [m`$\frac{1}{3} \times \frac{1}{3}$`, m`$= \frac{1}{9}$`]
            }
          ],
          [
            {
              q: m`Evaluate $(0.2)^3$.`, a: m`$0.008$`, key: '0.008',
              steps: [m`$0.2 \times 0.2 = 0.04$`, m`$0.04 \times 0.2 = 0.008$`]
            },
            {
              q: m`Evaluate $\left(\frac{3}{5}\right)^2$.`, a: m`$\frac{9}{25}$`, key: '9/25',
              steps: [m`$\frac{3}{5} \times \frac{3}{5}$`, m`$= \frac{9}{25}$`]
            }
          ],
          [
            {
              q: m`Evaluate $(1.1)^2$.`, a: m`$1.21$`, key: '1.21',
              steps: [m`$1.1 \times 1.1$`, m`$11 \times 11 = 121$, with 2 decimal places: $1.21$`]
            },
            {
              q: m`Evaluate $(2.5)^2$.`, a: m`$6.25$`, key: '6.25',
              steps: [m`$2.5 \times 2.5$`, m`$25 \times 25 = 625$, with 2 decimal places: $6.25$`]
            }
          ],
          [
            {
              q: m`Evaluate $\left(\frac{1}{2}\right)^4$.`, a: m`$\frac{1}{16}$`, key: '1/16',
              steps: [m`$\frac{1}{2} \times \frac{1}{2} \times \frac{1}{2} \times \frac{1}{2}$`, m`$= \frac{1}{16}$`]
            },
            {
              q: m`Evaluate $\left(\frac{4}{3}\right)^2$.`, a: m`$\frac{16}{9}$ (or $1\frac{7}{9}$)`, key: '16/9',
              steps: [m`$\frac{4}{3} \times \frac{4}{3}$`, m`$= \frac{16}{9} = 1\frac{7}{9}$`]
            }
          ],
          [
            {
              q: m`Evaluate $4.5 \times 10^3$.`, a: m`$4{,}500$`, key: '4500',
              steps: [m`$10^3 = 1{,}000$`, m`$4.5 \times 1{,}000 = 4{,}500$`]
            },
            {
              q: m`Evaluate $(0.3)^2 + (0.4)^2$.`, a: m`$0.25$`, key: '0.25',
              steps: [m`$(0.3)^2 = 0.09$ and $(0.4)^2 = 0.16$`, m`$0.09 + 0.16 = 0.25$`]
            }
          ]
        ]
      },
      /* ------------------------------------------------------------------ */
      {
        name: 'Word Problems',
        tiles: [
          [
            {
              q: m`Ty buys 3 notebooks for \$2 each and a pen for \$1. How much does he spend?`, a: m`\$7`, key: '7',
              steps: [m`$3 \times 2 + 1$`, m`$= 6 + 1 = 7$`]
            },
            {
              q: m`Jo buys 4 packs of gum for \$1.50 each. How much does she spend?`, a: m`\$6`, key: '6',
              steps: [m`$4 \times 1.50$`, m`$= 6$`]
            }
          ],
          [
            {
              q: m`Five friends buy movie tickets for \$8 each. They use a coupon for \$2 off the total. How much do they pay?`, a: m`\$38`, key: '38',
              steps: [m`$5 \times 8 - 2$`, m`$= 40 - 2 = 38$`]
            },
            {
              q: m`Mia has \$20. She buys 3 smoothies for \$4.50 each. How much does she have left?`, a: m`\$6.50`, key: '6.50',
              steps: [m`$20 - 3 \times 4.50$`, m`$= 20 - 13.50 = 6.50$`]
            }
          ],
          [
            {
              q: m`Lucy has 18 red beads and 30 blue beads. She makes identical bracelets and uses every bead. What is the greatest number of bracelets?`, a: m`$6$ bracelets`, key: '6',
              steps: [m`The number of bracelets must divide 18 and 30: find the GCF.`, m`GCF of 18 and 30 is 6 (each has 3 red and 5 blue).`]
            },
            {
              q: m`A coach has 45 balls and 60 cones. She splits them equally into bins and uses all of them. What is the greatest number of bins?`, a: m`$15$ bins`, key: '15',
              steps: [m`Find the GCF of 45 and 60.`, m`GCF = 15 (each bin has 3 balls and 4 cones).`]
            }
          ],
          [
            {
              q: m`Ann swims every 4 days. Bo swims every 6 days. They both swam today. In how many days will they next swim on the same day?`, a: m`$12$ days`, key: '12',
              steps: [m`They line up at a common multiple: find the LCM of 4 and 6.`, m`Multiples of 6: 6, 12. LCM = 12.`]
            },
            {
              q: m`Napkins come in packs of 20. Plates come in packs of 15. What is the least number of each you can buy to have the same number?`, a: m`$60$ of each`, key: '60',
              steps: [m`Find the LCM of 20 and 15.`, m`Multiples of 20: 20, 40, 60. $60 \div 15 = 4$ ✓`]
            }
          ],
          [
            {
              q: m`Five friends buy 3 pizzas for \$12.50 each and leave a \$5 tip. They split the total equally. How much does each pay?`, a: m`\$8.50`, key: '8.50',
              steps: [m`Total: $3 \times 12.50 + 5 = 37.50 + 5 = 42.50$`, m`Each: $42.50 \div 5 = 8.50$`]
            },
            {
              q: m`Kara buys 4 tickets for \$7.25 each. She pays with a \$50 bill. How much change does she get?`, a: m`\$21`, key: '21',
              steps: [m`Cost: $4 \times 7.25 = 29$`, m`Change: $50 - 29 = 21$`]
            }
          ]
        ]
      }
    ],

    finals: [
      {
        category: 'Order of Operations',
        q: m`Evaluate. $$[2^4 - (3 + 1)^2 \div 8] \times 0.5$$`,
        a: m`$7$`,
        key: '7',
        steps: [
          m`Parentheses: $3 + 1 = 4$, and $4^2 = 16$`,
          m`Inside the brackets: $2^4 = 16$, and $16 \div 8 = 2$, so $16 - 2 = 14$`,
          m`$14 \times 0.5 = 7$`
        ]
      },
      {
        category: 'GCF and LCM',
        q: m`Three lights blink every 4 seconds, every 6 seconds, and every 10 seconds. They all blink together now. In how many seconds will all three next blink together?`,
        a: m`$60$ seconds`,
        key: '60',
        steps: [
          m`Find the LCM of 4, 6, and 10.`,
          m`Multiples of 10: 10, 20, 30, 40, 50, 60`,
          m`60 is the first one that both 4 and 6 divide.`
        ]
      },
      {
        category: 'Write and Evaluate',
        q: m`A class orders 6 pizzas for \$11.50 each and 4 bottles of juice for \$2.25 each. The 25 students split the total equally. How much does each student pay?`,
        a: m`\$3.12`,
        key: '3.12',
        steps: [
          m`$(6 \times 11.50 + 4 \times 2.25) \div 25$`,
          m`$6 \times 11.50 = 69$ and $4 \times 2.25 = 9$, so the total is \$78.`,
          m`$78 \div 25 = 3.12$`
        ]
      }
    ]
  });
})();
