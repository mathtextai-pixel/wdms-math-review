/*
 * Grade 6 · Topic 1 Mid-Topic Jeopardy — Decimals and Multiplying Fractions
 *
 * Six categories, five point values, and TWO questions for every tile.
 * Each new game picks one of the two, so the board changes from game to game.
 * These questions are new: none come from the Mid-Topic Quiz or the study review.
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
    id: 'g6-topic1-mid',
    grade: 6,
    title: 'Topic 1 Mid-Topic Jeopardy',
    subtitle: 'Decimals and Multiplying Fractions',
    values: [100, 200, 300, 400, 500],

    categories: [
      /* ------------------------------------------------------------------ */
      {
        name: 'Add and Subtract',
        tiles: [
          [
            {
              q: m`$4.6 + 3.5$`, a: m`$8.1$`, key: '8.1',
              steps: [m`Line up the decimal points. Write zeros so both numbers have the same number of decimal places.`, m`$4.6 + 3.5 = 8.1$`]
            },
            {
              q: m`$9.2 - 4.7$`, a: m`$4.5$`, key: '4.5',
              steps: [m`Line up the decimal points. Write zeros so both numbers have the same number of decimal places.`, m`$9.2 - 4.7 = 4.5$`]
            }
          ],
          [
            {
              q: m`$12.38 + 6.9$`, a: m`$19.28$`, key: '19.28',
              steps: [m`Write 6.9 as 6.90.`, m`$12.38 + 6.90 = 19.28$`]
            },
            {
              q: m`$15.4 - 8.67$`, a: m`$6.73$`, key: '6.73',
              steps: [m`Write 15.4 as 15.40.`, m`$15.40 - 8.67 = 6.73$`]
            }
          ],
          [
            {
              q: m`$20 - 7.35$`, a: m`$12.65$`, key: '12.65',
              steps: [m`Write 20 as 20.00.`, m`$20.00 - 7.35 = 12.65$`]
            },
            {
              q: m`$3.08 + 14.9 + 0.62$`, a: m`$18.6$`, key: '18.6',
              steps: [m`$3.08 + 0.62 = 3.70$ (these two make a nice tenth)`, m`$3.70 + 14.9 = 18.6$`]
            }
          ],
          [
            {
              q: m`Jo has \$50. She spends \$18.47 and \$9.95. How much does she have left?`, a: m`\$21.58`, key: '21.58',
              steps: [m`Spent: $\$18.47 + \$9.95 = \$28.42$`, m`Left: $\$50.00 - \$28.42 = \$21.58$`]
            },
            {
              q: m`A board is 6.5 m long. Ty cuts off 2.75 m and then 1.9 m. How much is left?`, a: m`$1.85$ m`, key: '1.85',
              steps: [m`Cut off: $2.75 + 1.9 = 4.65$ m`, m`Left: $6.50 - 4.65 = 1.85$ m`]
            }
          ],
          [
            {
              q: m`$7.006 - 2.48$`, a: m`$4.526$`, key: '4.526',
              steps: [m`Write 2.48 as 2.480.`, m`$7.006 - 2.480 = 4.526$`]
            },
            {
              q: m`$13.5 - 4.072$`, a: m`$9.428$`, key: '9.428',
              steps: [m`Write 13.5 as 13.500.`, m`$13.500 - 4.072 = 9.428$`]
            }
          ]
        ]
      },
      /* ------------------------------------------------------------------ */
      {
        name: 'Multiply Decimals',
        tiles: [
          [
            {
              q: m`$0.6 \times 7$`, a: m`$4.2$`, key: '4.2',
              steps: [m`$6 \times 7 = 42$`, m`1 decimal place: $4.2$`]
            },
            {
              q: m`$0.8 \times 9$`, a: m`$7.2$`, key: '7.2',
              steps: [m`$8 \times 9 = 72$`, m`1 decimal place: $7.2$`]
            }
          ],
          [
            {
              q: m`$3.4 \times 2.5$`, a: m`$8.5$`, key: '8.5',
              steps: [m`$34 \times 25 = 850$`, m`2 decimal places: $8.50 = 8.5$`]
            },
            {
              q: m`$1.6 \times 4.5$`, a: m`$7.2$`, key: '7.2',
              steps: [m`$16 \times 45 = 720$`, m`2 decimal places: $7.20 = 7.2$`]
            }
          ],
          [
            {
              q: m`$0.07 \times 0.3$`, a: m`$0.021$`, key: '0.021',
              steps: [m`$7 \times 3 = 21$`, m`$2 + 1 = 3$ decimal places: $0.021$`]
            },
            {
              q: m`$0.09 \times 0.4$`, a: m`$0.036$`, key: '0.036',
              steps: [m`$9 \times 4 = 36$`, m`$2 + 1 = 3$ decimal places: $0.036$`]
            }
          ],
          [
            {
              q: m`Gas costs \$3.42 per gallon. How much do 9.5 gallons cost?`, a: m`\$32.49`, key: '32.49',
              steps: [m`$95 \times 342 = 32{,}490$`, m`3 decimal places: $32.490$, so \$32.49`]
            },
            {
              q: m`Grapes cost \$2.40 per pound. How much do 6.25 pounds cost?`, a: m`\$15.00`, key: '15',
              steps: [m`$625 \times 240 = 150{,}000$`, m`4 decimal places: $15.0000$, so \$15.00`]
            }
          ],
          [
            {
              q: m`$12.6 \times 0.45$`, a: m`$5.67$`, key: '5.67',
              steps: [m`$126 \times 45 = 5{,}670$`, m`3 decimal places: $5.670 = 5.67$`]
            },
            {
              q: m`$2.08 \times 3.5$`, a: m`$7.28$`, key: '7.28',
              steps: [m`$208 \times 35 = 7{,}280$`, m`3 decimal places: $7.280 = 7.28$`]
            }
          ]
        ]
      },
      /* ------------------------------------------------------------------ */
      {
        name: 'Divide Decimals',
        tiles: [
          [
            {
              q: m`$4.8 \div 0.6$`, a: m`$8$`, key: '8',
              steps: [m`Multiply both by 10: $48 \div 6$`, m`$48 \div 6 = 8$`]
            },
            {
              q: m`$6.3 \div 0.9$`, a: m`$7$`, key: '7',
              steps: [m`Multiply both by 10: $63 \div 9$`, m`$63 \div 9 = 7$`]
            }
          ],
          [
            {
              q: m`$1.44 \div 1.2$`, a: m`$1.2$`, key: '1.2',
              steps: [m`Multiply both by 10: $14.4 \div 12$`, m`$14.4 \div 12 = 1.2$`]
            },
            {
              q: m`$2.25 \div 1.5$`, a: m`$1.5$`, key: '1.5',
              steps: [m`Multiply both by 10: $22.5 \div 15$`, m`$22.5 \div 15 = 1.5$`]
            }
          ],
          [
            {
              q: m`$9 \div 0.25$`, a: m`$36$`, key: '36',
              steps: [m`Multiply both by 100: $900 \div 25$`, m`$900 \div 25 = 36$`]
            },
            {
              q: m`$6 \div 0.15$`, a: m`$40$`, key: '40',
              steps: [m`Multiply both by 100: $600 \div 15$`, m`$600 \div 15 = 40$`]
            }
          ],
          [
            {
              q: m`$0.096 \div 0.08$`, a: m`$1.2$`, key: '1.2',
              steps: [m`Multiply both by 100: $9.6 \div 8$`, m`$9.6 \div 8 = 1.2$`]
            },
            {
              q: m`$0.375 \div 0.05$`, a: m`$7.5$`, key: '7.5',
              steps: [m`Multiply both by 100: $37.5 \div 5$`, m`$37.5 \div 5 = 7.5$`]
            }
          ],
          [
            {
              q: m`A 2.5-pound bag of trail mix is split into 0.125-pound bags. How many small bags are there?`, a: m`$20$ bags`, key: '20',
              steps: [m`$2.5 \div 0.125$: multiply both by 1,000.`, m`$2{,}500 \div 125 = 20$ bags`]
            },
            {
              q: m`A 14.4-meter ribbon is cut into pieces 0.36 meter long. How many pieces are there?`, a: m`$40$ pieces`, key: '40',
              steps: [m`$14.4 \div 0.36$: multiply both by 100.`, m`$1{,}440 \div 36 = 40$ pieces`]
            }
          ]
        ]
      },
      /* ------------------------------------------------------------------ */
      {
        name: 'Long Division',
        tiles: [
          [
            {
              q: m`$936 \div 4$`, a: m`$234$`, key: '234',
              steps: [m`$4 \times 200 = 800$; $\;936 - 800 = 136$`, m`$136 \div 4 = 34$, so the answer is $234$`]
            },
            {
              q: m`$852 \div 6$`, a: m`$142$`, key: '142',
              steps: [m`$6 \times 100 = 600$; $\;852 - 600 = 252$`, m`$252 \div 6 = 42$, so the answer is $142$`]
            }
          ],
          [
            {
              q: m`$1{,}176 \div 21$`, a: m`$56$`, key: '56',
              steps: [m`$21 \times 50 = 1{,}050$; $\;1{,}176 - 1{,}050 = 126$`, m`$126 \div 21 = 6$, so the answer is $56$`]
            },
            {
              q: m`$2{,}256 \div 47$`, a: m`$48$`, key: '48',
              steps: [m`$47 \times 40 = 1{,}880$; $\;2{,}256 - 1{,}880 = 376$`, m`$376 \div 47 = 8$, so the answer is $48$`]
            }
          ],
          [
            {
              q: m`$7{,}215 \div 15$`, a: m`$481$`, key: '481',
              steps: [m`$15 \times 400 = 6{,}000$; $\;7{,}215 - 6{,}000 = 1{,}215$`, m`$15 \times 81 = 1{,}215$, so the answer is $481$`]
            },
            {
              q: m`$5{,}412 \div 33$`, a: m`$164$`, key: '164',
              steps: [m`$33 \times 100 = 3{,}300$; $\;5{,}412 - 3{,}300 = 2{,}112$`, m`$33 \times 64 = 2{,}112$, so the answer is $164$`]
            }
          ],
          [
            {
              q: m`Find $425 \div 8$ as a decimal.`, a: m`$53.125$`, key: '53.125',
              steps: [m`$8 \times 53 = 424$, remainder 1`, m`Keep dividing: $1 \div 8 = 0.125$, so $53.125$`]
            },
            {
              q: m`Find $351 \div 4$ as a decimal.`, a: m`$87.75$`, key: '87.75',
              steps: [m`$4 \times 87 = 348$, remainder 3`, m`Keep dividing: $3 \div 4 = 0.75$, so $87.75$`]
            }
          ],
          [
            {
              q: m`1,050 students ride buses that hold 44 students each. How many buses are needed?`, a: m`$24$ buses`, key: '24',
              steps: [m`$1{,}050 \div 44 = 23$ R $38$`, m`38 students still need a seat, so add 1 more bus: $24$ buses`]
            },
            {
              q: m`A farm packs 500 eggs into cartons of 12. How many cartons are **full**?`, a: m`$41$ full cartons`, key: '41',
              steps: [m`$500 \div 12 = 41$ R $8$`, m`Only 41 cartons are full (8 eggs are left over).`]
            }
          ]
        ]
      },
      /* ------------------------------------------------------------------ */
      {
        name: 'Multiply Fractions',
        tiles: [
          [
            {
              q: m`$\frac{1}{3} \times \frac{3}{5}$`, a: m`$\frac{1}{5}$`, key: '1/5',
              steps: [m`Multiply across: $\frac{1 \times 3}{3 \times 5} = \frac{3}{15}$`, m`Simplify: $\frac{1}{5}$`]
            },
            {
              q: m`$\frac{2}{5} \times \frac{5}{6}$`, a: m`$\frac{1}{3}$`, key: '1/3',
              steps: [m`Multiply across: $\frac{10}{30}$`, m`Simplify: $\frac{1}{3}$`]
            }
          ],
          [
            {
              q: m`$\frac{3}{4} \times 12$`, a: m`$9$`, key: '9',
              steps: [m`$\frac{1}{4}$ of 12 is 3.`, m`$\frac{3}{4}$ of 12 is $3 \times 3 = 9$`]
            },
            {
              q: m`$\frac{2}{3} \times 15$`, a: m`$10$`, key: '10',
              steps: [m`$\frac{1}{3}$ of 15 is 5.`, m`$\frac{2}{3}$ of 15 is $2 \times 5 = 10$`]
            }
          ],
          [
            {
              q: m`$1\frac{1}{2} \times \frac{2}{3}$`, a: m`$1$`, key: '1',
              steps: [m`$1\frac{1}{2} = \frac{3}{2}$`, m`$\frac{3}{2} \times \frac{2}{3} = \frac{6}{6} = 1$`]
            },
            {
              q: m`$1\frac{1}{4} \times \frac{2}{5}$`, a: m`$\frac{1}{2}$`, key: '1/2',
              steps: [m`$1\frac{1}{4} = \frac{5}{4}$`, m`$\frac{5}{4} \times \frac{2}{5} = \frac{10}{20} = \frac{1}{2}$`]
            }
          ],
          [
            {
              q: m`$2\frac{1}{3} \times 1\frac{1}{2}$`, a: m`$3\frac{1}{2}$`, key: '7/2',
              steps: [m`$\frac{7}{3} \times \frac{3}{2} = \frac{21}{6}$`, m`$\frac{21}{6} = \frac{7}{2} = 3\frac{1}{2}$`]
            },
            {
              q: m`$1\frac{3}{5} \times 2\frac{1}{2}$`, a: m`$4$`, key: '4',
              steps: [m`$\frac{8}{5} \times \frac{5}{2} = \frac{40}{10}$`, m`$= 4$`]
            }
          ],
          [
            {
              q: m`A recipe uses $\frac{3}{4}$ cup of sugar. Ana makes $2\frac{1}{2}$ batches. How much sugar does she use?`, a: m`$1\frac{7}{8}$ cups`, key: '15/8',
              steps: [m`$\frac{3}{4} \times 2\frac{1}{2} = \frac{3}{4} \times \frac{5}{2}$`, m`$= \frac{15}{8} = 1\frac{7}{8}$ cups`]
            },
            {
              q: m`A trail is $3\frac{1}{3}$ miles long. Ben walks $\frac{3}{5}$ of it. How far does he walk?`, a: m`$2$ miles`, key: '2',
              steps: [m`$\frac{3}{5} \times \frac{10}{3} = \frac{30}{15}$`, m`$= 2$ miles`]
            }
          ]
        ]
      },
      /* ------------------------------------------------------------------ */
      {
        name: 'Decimal Word Problems',
        tiles: [
          [
            {
              q: m`Notebooks cost \$2.15 each. How much do 3 notebooks cost?`, a: m`\$6.45`, key: '6.45',
              steps: [m`$3 \times 2.15$`, m`$= 6.45$, so \$6.45`]
            },
            {
              q: m`Pens cost \$1.35 each. How much do 4 pens cost?`, a: m`\$5.40`, key: '5.4',
              steps: [m`$4 \times 1.35$`, m`$= 5.40$, so \$5.40`]
            }
          ],
          [
            {
              q: m`Ty buys 3 items at \$4.75 each and pays with \$20. How much change does he get?`, a: m`\$5.75`, key: '5.75',
              steps: [m`Cost: $3 \times 4.75 = 14.25$`, m`Change: $20 - 14.25 = 5.75$, so \$5.75`]
            },
            {
              q: m`Ivy buys 2 sandwiches at \$3.85 each and pays with \$10. How much change does she get?`, a: m`\$2.30`, key: '2.3',
              steps: [m`Cost: $2 \times 3.85 = 7.70$`, m`Change: $10 - 7.70 = 2.30$, so \$2.30`]
            }
          ],
          [
            {
              q: m`A rectangle is 5.5 cm long and 3.2 cm wide. What is its perimeter?`, a: m`$17.4$ cm`, key: '17.4',
              steps: [m`$P = 2\ell + 2w = 2(5.5) + 2(3.2)$`, m`$= 11 + 6.4 = 17.4$ cm`]
            },
            {
              q: m`A rectangle is 7.5 m long and 2.4 m wide. What is its area?`, a: m`$18$ square meters`, key: '18',
              steps: [m`$A = \ell w = 7.5 \times 2.4$`, m`$75 \times 24 = 1{,}800$, with 2 decimal places: $18.00$`]
            }
          ],
          [
            {
              q: m`6 friends share a bill of \$86.40 equally. How much does each pay?`, a: m`\$14.40`, key: '14.4',
              steps: [m`$86.40 \div 6$`, m`$= 14.40$, so \$14.40 each`]
            },
            {
              q: m`3 friends share \$47.25 equally. How much does each get?`, a: m`\$15.75`, key: '15.75',
              steps: [m`$47.25 \div 3$`, m`$= 15.75$, so \$15.75 each`]
            }
          ],
          [
            {
              q: m`Movie tickets cost \$11.50 for adults and \$7.25 for kids. What do 2 adults and 3 kids pay?`, a: m`\$44.75`, key: '44.75',
              steps: [m`Adults: $2 \times 11.50 = 23.00$`, m`Kids: $3 \times 7.25 = 21.75$`, m`Total: $23.00 + 21.75 = 44.75$`]
            },
            {
              q: m`Ali buys 2.5 lb of grapes at \$2.80 per pound and 1.5 lb of cherries at \$4.60 per pound. What is the total?`, a: m`\$13.90`, key: '13.9',
              steps: [m`Grapes: $2.5 \times 2.80 = 7.00$`, m`Cherries: $1.5 \times 4.60 = 6.90$`, m`Total: $7.00 + 6.90 = 13.90$`]
            }
          ]
        ]
      }
    ],

    finals: [
      {
        category: 'Decimals',
        q: m`5 friends buy concert tickets for \$12.75 each and pay \$3.75 for parking. They split the total cost equally. How much does each friend pay?`,
        a: m`\$13.50`,
        key: '13.5',
        steps: [
          m`Tickets: $5 \times 12.75 = 63.75$`,
          m`Total: $63.75 + 3.75 = 67.50$`,
          m`Each: $67.50 \div 5 = 13.50$, so \$13.50`
        ]
      },
      {
        category: 'Multiply Fractions',
        q: m`A garden is $4\frac{1}{2}$ feet long and $2\frac{2}{3}$ feet wide. Flowers cover $\frac{3}{4}$ of it. How many square feet do the flowers cover?`,
        a: m`$9$ square feet`,
        key: '9',
        steps: [
          m`Area: $\frac{9}{2} \times \frac{8}{3} = \frac{72}{6} = 12$ square feet`,
          m`Flowers: $\frac{3}{4} \times 12 = 9$ square feet`
        ]
      },
      {
        category: 'Long Division',
        q: m`A school raises \$2,964 and shares it equally among 12 clubs. One club spends \$85.50 of its share. How much does that club have left?`,
        a: m`\$161.50`,
        key: '161.5',
        steps: [
          m`Each club: $2{,}964 \div 12 = 247$`,
          m`Left: $247 - 85.50 = 161.50$, so \$161.50`
        ]
      }
    ]
  });
})();
