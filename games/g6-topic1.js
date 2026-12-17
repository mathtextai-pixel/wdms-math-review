/*
 * Grade 6 · Topic 1 Test Jeopardy — Decimals and Fractions
 *
 * Six categories, five point values, and TWO questions for every tile.
 * Each new game picks one of the two, so the board changes from game to game.
 * These questions are new: none come from the test, the study reviews, or the Mid-Topic game.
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
    id: 'g6-topic1',
    grade: 6,
    title: 'Topic 1 Test Jeopardy',
    subtitle: 'Decimals and Fractions',
    values: [100, 200, 300, 400, 500],

    categories: [
      /* ------------------------------------------------------------------ */
      {
        name: 'Decimal Operations',
        tiles: [
          [
            {
              q: m`$5.3 + 2.84$`, a: m`$8.14$`, key: '8.14',
              steps: [m`Write 5.3 as 5.30 and line up the decimal points.`, m`$5.30 + 2.84 = 8.14$`]
            },
            {
              q: m`$8.1 - 2.56$`, a: m`$5.54$`, key: '5.54',
              steps: [m`Write 8.1 as 8.10 and line up the decimal points.`, m`$8.10 - 2.56 = 5.54$`]
            }
          ],
          [
            {
              q: m`$4.5 \times 0.8$`, a: m`$3.6$`, key: '3.6',
              steps: [m`$45 \times 8 = 360$`, m`2 decimal places: $3.60 = 3.6$`]
            },
            {
              q: m`$0.25 \times 18$`, a: m`$4.5$`, key: '4.5',
              steps: [m`$25 \times 18 = 450$`, m`2 decimal places: $4.50 = 4.5$`]
            }
          ],
          [
            {
              q: m`$3.75 \div 0.5$`, a: m`$7.5$`, key: '7.5',
              steps: [m`Multiply both by 10: $37.5 \div 5$`, m`$37.5 \div 5 = 7.5$`]
            },
            {
              q: m`$8.4 \div 0.07$`, a: m`$120$`, key: '120',
              steps: [m`Multiply both by 100: $840 \div 7$`, m`$840 \div 7 = 120$`]
            }
          ],
          [
            {
              q: m`$2.7 \times 1.15$`, a: m`$3.105$`, key: '3.105',
              steps: [m`$27 \times 115 = 3{,}105$`, m`3 decimal places: $3.105$`]
            },
            {
              q: m`$19.38 \div 5.7$`, a: m`$3.4$`, key: '3.4',
              steps: [m`Multiply both by 10: $193.8 \div 57$`, m`$57 \times 3.4 = 193.8$, so the answer is $3.4$`]
            }
          ],
          [
            {
              q: m`$(6.4 + 1.2) \times 0.5$`, a: m`$3.8$`, key: '3.8',
              steps: [m`Parentheses first: $6.4 + 1.2 = 7.6$`, m`$7.6 \times 0.5 = 3.8$`]
            },
            {
              q: m`$10 - 2.5 \times 3.2$`, a: m`$2$`, key: '2',
              steps: [m`Multiply first: $2.5 \times 3.2 = 8$`, m`$10 - 8 = 2$`]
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
              q: m`$645 \div 5$`, a: m`$129$`, key: '129',
              steps: [m`$5 \times 100 = 500$; $\;645 - 500 = 145$`, m`$145 \div 5 = 29$, so the answer is $129$`]
            },
            {
              q: m`$728 \div 8$`, a: m`$91$`, key: '91',
              steps: [m`$8 \times 90 = 720$; $\;728 - 720 = 8$`, m`$8 \div 8 = 1$, so the answer is $91$`]
            }
          ],
          [
            {
              q: m`$1{,}350 \div 25$`, a: m`$54$`, key: '54',
              steps: [m`$25 \times 50 = 1{,}250$; $\;1{,}350 - 1{,}250 = 100$`, m`$100 \div 25 = 4$, so the answer is $54$`]
            },
            {
              q: m`$2{,}184 \div 52$`, a: m`$42$`, key: '42',
              steps: [m`$52 \times 40 = 2{,}080$; $\;2{,}184 - 2{,}080 = 104$`, m`$104 \div 52 = 2$, so the answer is $42$`]
            }
          ],
          [
            {
              q: m`$3{,}483 \div 27$`, a: m`$129$`, key: '129',
              steps: [m`$27 \times 100 = 2{,}700$; $\;3{,}483 - 2{,}700 = 783$`, m`$27 \times 29 = 783$, so the answer is $129$`]
            },
            {
              q: m`$4{,}615 \div 65$`, a: m`$71$`, key: '71',
              steps: [m`$65 \times 70 = 4{,}550$; $\;4{,}615 - 4{,}550 = 65$`, m`$65 \div 65 = 1$, so the answer is $71$`]
            }
          ],
          [
            {
              q: m`Find $1{,}000 \div 16$ as a decimal.`, a: m`$62.5$`, key: '62.5',
              steps: [m`$16 \times 62 = 992$, remainder 8`, m`Keep dividing: $8 \div 16 = 0.5$, so $62.5$`]
            },
            {
              q: m`Find $714 \div 8$ as a decimal.`, a: m`$89.25$`, key: '89.25',
              steps: [m`$8 \times 89 = 712$, remainder 2`, m`Keep dividing: $2 \div 8 = 0.25$, so $89.25$`]
            }
          ],
          [
            {
              q: m`$9{,}000 \div 36$`, a: m`$250$`, key: '250',
              steps: [m`$36 \times 200 = 7{,}200$; $\;9{,}000 - 7{,}200 = 1{,}800$`, m`$1{,}800 \div 36 = 50$, so the answer is $250$`]
            },
            {
              q: m`$10{,}488 \div 24$`, a: m`$437$`, key: '437',
              steps: [m`$24 \times 400 = 9{,}600$; $\;10{,}488 - 9{,}600 = 888$`, m`$888 \div 24 = 37$, so the answer is $437$`]
            }
          ]
        ]
      },
      /* ------------------------------------------------------------------ */
      {
        name: 'Fraction Division',
        tiles: [
          [
            {
              q: m`$\frac{1}{2} \div \frac{1}{4}$`, a: m`$2$`, key: '2',
              steps: [m`How many fourths are in one half?`, m`$\frac{1}{2} = \frac{2}{4}$, so there are $2$`]
            },
            {
              q: m`$\frac{2}{3} \div \frac{1}{6}$`, a: m`$4$`, key: '4',
              steps: [m`How many sixths are in two thirds?`, m`$\frac{2}{3} = \frac{4}{6}$, so there are $4$`]
            }
          ],
          [
            {
              q: m`$\frac{4}{5} \div \frac{2}{15}$`, a: m`$6$`, key: '6',
              steps: [m`Dividing by a fraction is the same as multiplying by its reciprocal (flip the divisor).`, m`$\frac{4}{5} \times \frac{15}{2} = \frac{60}{10} = 6$`]
            },
            {
              q: m`$\frac{3}{8} \div \frac{3}{4}$`, a: m`$\frac{1}{2}$`, key: '1/2',
              steps: [m`Dividing by a fraction is the same as multiplying by its reciprocal (flip the divisor).`, m`$\frac{3}{8} \times \frac{4}{3} = \frac{12}{24} = \frac{1}{2}$`]
            }
          ],
          [
            {
              q: m`$\frac{5}{9} \div \frac{2}{3}$`, a: m`$\frac{5}{6}$`, key: '5/6',
              steps: [m`Dividing by a fraction is the same as multiplying by its reciprocal (flip the divisor).`, m`$\frac{5}{9} \times \frac{3}{2} = \frac{15}{18} = \frac{5}{6}$`]
            },
            {
              q: m`$\frac{7}{10} \div \frac{1}{5}$`, a: m`$3\frac{1}{2}$`, key: '7/2',
              steps: [m`Dividing by a fraction is the same as multiplying by its reciprocal (flip the divisor).`, m`$\frac{7}{10} \times 5 = \frac{35}{10} = 3\frac{1}{2}$`]
            }
          ],
          [
            {
              q: m`$6 \div \frac{3}{4}$`, a: m`$8$`, key: '8',
              steps: [m`Dividing by a fraction is the same as multiplying by its reciprocal (flip the divisor).`, m`$6 \times \frac{4}{3} = \frac{24}{3} = 8$`]
            },
            {
              q: m`$\frac{3}{4} \div 6$`, a: m`$\frac{1}{8}$`, key: '1/8',
              steps: [m`Dividing by 6 is the same as multiplying by $\frac{1}{6}$.`, m`$\frac{3}{4} \times \frac{1}{6} = \frac{3}{24} = \frac{1}{8}$`]
            }
          ],
          [
            {
              q: m`$\frac{2}{3} \div \frac{4}{9}$`, a: m`$1\frac{1}{2}$`, key: '3/2',
              steps: [m`Dividing by a fraction is the same as multiplying by its reciprocal (flip the divisor).`, m`$\frac{2}{3} \times \frac{9}{4} = \frac{18}{12} = 1\frac{1}{2}$`]
            },
            {
              q: m`$\frac{5}{12} \div \frac{5}{8}$`, a: m`$\frac{2}{3}$`, key: '2/3',
              steps: [m`Dividing by a fraction is the same as multiplying by its reciprocal (flip the divisor).`, m`$\frac{5}{12} \times \frac{8}{5} = \frac{40}{60} = \frac{2}{3}$`]
            }
          ]
        ]
      },
      /* ------------------------------------------------------------------ */
      {
        name: 'How Many Groups?',
        tiles: [
          [
            {
              q: m`How many halves are in 4?`, a: m`$8$`, key: '8',
              steps: [m`$4 \div \frac{1}{2} = 4 \times 2$`, m`$= 8$ halves`]
            },
            {
              q: m`How many thirds are in 5?`, a: m`$15$`, key: '15',
              steps: [m`$5 \div \frac{1}{3} = 5 \times 3$`, m`$= 15$ thirds`]
            }
          ],
          [
            {
              q: m`Max has 6 cups of rice. One serving is $\frac{3}{4}$ cup. How many servings does he have?`, a: m`$8$ servings`, key: '8',
              steps: [m`"How many groups?" means divide the total by the size of one group.`, m`$6 \div \frac{3}{4} = 6 \times \frac{4}{3} = 8$`]
            },
            {
              q: m`Each scarf uses $\frac{3}{4}$ yard of fabric. How many scarves can be made from 9 yards?`, a: m`$12$ scarves`, key: '12',
              steps: [m`"How many groups?" means divide the total by the size of one group.`, m`$9 \div \frac{3}{4} = 9 \times \frac{4}{3} = 12$`]
            }
          ],
          [
            {
              q: m`A playlist is 2 hours long. Each song is $\frac{1}{6}$ hour. How many songs are on it?`, a: m`$12$ songs`, key: '12',
              steps: [m`"How many groups?" means divide the total by the size of one group.`, m`$2 \div \frac{1}{6} = 2 \times 6 = 12$`]
            },
            {
              q: m`5 pounds of nuts are put in bags that hold $\frac{5}{8}$ pound each. How many bags are filled?`, a: m`$8$ bags`, key: '8',
              steps: [m`"How many groups?" means divide the total by the size of one group.`, m`$5 \div \frac{5}{8} = 5 \times \frac{8}{5} = 8$`]
            }
          ],
          [
            {
              q: m`How many $\frac{1}{4}$-pound burgers can be made from $3\frac{1}{2}$ pounds of beef?`, a: m`$14$ burgers`, key: '14',
              steps: [m`"How many groups?" means divide the total by the size of one group.`, m`$\frac{7}{2} \div \frac{1}{4} = \frac{7}{2} \times 4 = 14$`]
            },
            {
              q: m`A board is $7\frac{1}{2}$ feet long. How many $\frac{5}{6}$-foot shelves can be cut from it?`, a: m`$9$ shelves`, key: '9',
              steps: [m`"How many groups?" means divide the total by the size of one group.`, m`$\frac{15}{2} \times \frac{6}{5} = \frac{90}{10} = 9$`]
            }
          ],
          [
            {
              q: m`Ken has $4\frac{2}{3}$ cups of juice. How many $\frac{1}{3}$-cup glasses can he fill?`, a: m`$14$ glasses`, key: '14',
              steps: [m`$4\frac{2}{3} = \frac{14}{3}$`, m`There are 14 thirds in $\frac{14}{3}$, so 14 glasses.`]
            },
            {
              q: m`A trail is $8\frac{3}{4}$ miles long, with a marker every $1\frac{1}{4}$ miles. How many markers are there?`, a: m`$7$ markers`, key: '7',
              steps: [m`$\frac{35}{4} \div \frac{5}{4} = 35 \div 5$`, m`$= 7$ markers`]
            }
          ]
        ]
      },
      /* ------------------------------------------------------------------ */
      {
        name: 'Mixed Numbers',
        tiles: [
          [
            {
              q: m`$2\frac{1}{2} \div \frac{1}{2}$`, a: m`$5$`, key: '5',
              steps: [m`$2\frac{1}{2} = \frac{5}{2}$`, m`There are 5 halves in $\frac{5}{2}$, so the answer is $5$.`]
            },
            {
              q: m`$4\frac{1}{2} \div 1\frac{1}{2}$`, a: m`$3$`, key: '3',
              steps: [m`$\frac{9}{2} \div \frac{3}{2} = 9 \div 3$`, m`$= 3$`]
            }
          ],
          [
            {
              q: m`$6 \div 1\frac{1}{2}$`, a: m`$4$`, key: '4',
              steps: [m`Change mixed numbers to improper fractions, then multiply by the reciprocal of the divisor.`, m`$6 \div \frac{3}{2} = 6 \times \frac{2}{3} = 4$`]
            },
            {
              q: m`$12 \div 1\frac{1}{3}$`, a: m`$9$`, key: '9',
              steps: [m`Change mixed numbers to improper fractions, then multiply by the reciprocal of the divisor.`, m`$12 \div \frac{4}{3} = 12 \times \frac{3}{4} = 9$`]
            }
          ],
          [
            {
              q: m`$6\frac{1}{4} \div 1\frac{1}{4}$`, a: m`$5$`, key: '5',
              steps: [m`$\frac{25}{4} \div \frac{5}{4} = 25 \div 5$`, m`$= 5$`]
            },
            {
              q: m`$7\frac{1}{2} \div 2\frac{1}{2}$`, a: m`$3$`, key: '3',
              steps: [m`$\frac{15}{2} \div \frac{5}{2} = 15 \div 5$`, m`$= 3$`]
            }
          ],
          [
            {
              q: m`$3\frac{1}{3} \div 1\frac{1}{4}$`, a: m`$2\frac{2}{3}$`, key: '8/3',
              steps: [m`Change mixed numbers to improper fractions, then multiply by the reciprocal of the divisor.`, m`$\frac{10}{3} \times \frac{4}{5} = \frac{40}{15} = 2\frac{2}{3}$`]
            },
            {
              q: m`$4\frac{1}{5} \div 1\frac{3}{4}$`, a: m`$2\frac{2}{5}$`, key: '12/5',
              steps: [m`Change mixed numbers to improper fractions, then multiply by the reciprocal of the divisor.`, m`$\frac{21}{5} \times \frac{4}{7} = \frac{84}{35} = 2\frac{2}{5}$`]
            }
          ],
          [
            {
              q: m`$2\frac{5}{8} \div 3\frac{1}{2}$`, a: m`$\frac{3}{4}$`, key: '3/4',
              steps: [m`Change mixed numbers to improper fractions, then multiply by the reciprocal of the divisor.`, m`$\frac{21}{8} \times \frac{2}{7} = \frac{42}{56} = \frac{3}{4}$`]
            },
            {
              q: m`$4\frac{1}{6} \div 1\frac{2}{3}$`, a: m`$2\frac{1}{2}$`, key: '5/2',
              steps: [m`Change mixed numbers to improper fractions, then multiply by the reciprocal of the divisor.`, m`$\frac{25}{6} \times \frac{3}{5} = \frac{75}{30} = 2\frac{1}{2}$`]
            }
          ]
        ]
      },
      /* ------------------------------------------------------------------ */
      {
        name: 'Rational Word Problems',
        tiles: [
          [
            {
              q: m`A rectangle has an area of 12 square feet and a width of $\frac{3}{4}$ foot. How long is it?`, a: m`$16$ feet`, key: '16',
              steps: [m`Length $=$ area $\div$ width`, m`$12 \div \frac{3}{4} = 12 \times \frac{4}{3} = 16$ feet`]
            },
            {
              q: m`A rectangle has an area of 10 square yards and a width of $2\frac{1}{2}$ yards. How long is it?`, a: m`$4$ yards`, key: '4',
              steps: [m`Length $=$ area $\div$ width`, m`$10 \div \frac{5}{2} = 10 \times \frac{2}{5} = 4$ yards`]
            }
          ],
          [
            {
              q: m`Estimate $35\frac{7}{8} \div 5\frac{7}{8}$ using compatible numbers.`, a: m`about $6$`, key: '6',
              steps: [m`$35\frac{7}{8} \approx 36$ and $5\frac{7}{8} \approx 6$`, m`$36 \div 6 = 6$`]
            },
            {
              q: m`Estimate $44\frac{1}{4} \div 8\frac{7}{8}$ using compatible numbers.`, a: m`about $5$`, key: '5',
              steps: [m`$44\frac{1}{4} \approx 45$ and $8\frac{7}{8} \approx 9$`, m`$45 \div 9 = 5$`]
            }
          ],
          [
            {
              q: m`Juan has \$25. He buys 3 notebooks for \$4.35 each. How much money is left?`, a: m`\$11.95`, key: '11.95',
              steps: [m`Cost: $3 \times 4.35 = 13.05$`, m`Left: $25 - 13.05 = 11.95$, so \$11.95`]
            },
            {
              q: m`Kim has \$20. She buys 4 bracelets for \$3.80 each. How much money is left?`, a: m`\$4.80`, key: '4.8',
              steps: [m`Cost: $4 \times 3.80 = 15.20$`, m`Left: $20 - 15.20 = 4.80$, so \$4.80`]
            }
          ],
          [
            {
              q: m`A $12\frac{3}{4}$-pound bag of soil is split into $1\frac{1}{2}$-pound pots. How many pots can be **filled**?`, a: m`$8$ pots`, key: '8',
              steps: [m`$\frac{51}{4} \div \frac{3}{2} = \frac{51}{4} \times \frac{2}{3} = \frac{102}{12} = 8\frac{1}{2}$`, m`Only whole pots count: $8$ pots are filled.`]
            },
            {
              q: m`A 15-meter rope is cut into $2\frac{1}{4}$-meter pieces. How many **full** pieces are there?`, a: m`$6$ pieces`, key: '6',
              steps: [m`$15 \div \frac{9}{4} = 15 \times \frac{4}{9} = \frac{60}{9} = 6\frac{2}{3}$`, m`Only full pieces count: $6$ pieces.`]
            }
          ],
          [
            {
              q: m`Ted runs 2.4 miles a day for 5 days. Mia runs laps of $\frac{3}{4}$ mile. How many laps must Mia run to match Ted?`, a: m`$16$ laps`, key: '16',
              steps: [m`Ted: $2.4 \times 5 = 12$ miles`, m`Laps: $12 \div \frac{3}{4} = 12 \times \frac{4}{3} = 16$`]
            },
            {
              q: m`A cook has 3 bags of flour that hold $2\frac{2}{3}$ pounds each. Each loaf uses $\frac{2}{3}$ pound. How many loaves can she make?`, a: m`$12$ loaves`, key: '12',
              steps: [m`Flour: $3 \times \frac{8}{3} = 8$ pounds`, m`Loaves: $8 \div \frac{2}{3} = 8 \times \frac{3}{2} = 12$`]
            }
          ]
        ]
      }
    ],

    finals: [
      {
        category: 'Area Models',
        q: m`A wall is $5\frac{1}{4}$ feet tall and $3\frac{1}{3}$ feet wide. Ana paints $\frac{2}{5}$ of it blue. How many square feet are blue?`,
        a: m`$7$ square feet`,
        key: '7',
        steps: [
          m`Area: $\frac{21}{4} \times \frac{10}{3} = \frac{210}{12} = 17\frac{1}{2}$ square feet`,
          m`Blue: $\frac{2}{5} \times \frac{35}{2} = \frac{70}{10} = 7$ square feet`
        ]
      },
      {
        category: 'Decimals',
        q: m`A store pays \$213.60 for 48 packs of cards. It sells each pack for \$6.25. How much profit does it make on all 48 packs?`,
        a: m`\$86.40`,
        key: '86.4',
        steps: [
          m`Cost of one pack: $213.60 \div 48 = 4.45$`,
          m`Profit per pack: $6.25 - 4.45 = 1.80$`,
          m`Total: $48 \times 1.80 = 86.40$, so \$86.40`
        ]
      },
      {
        category: 'Mixed Numbers',
        q: m`A recipe needs $2\frac{2}{3}$ cups of flour per batch. Ann has 3 bags with $4\frac{1}{2}$ cups each. How many **full** batches can she make?`,
        a: m`$5$ batches`,
        key: '5',
        steps: [
          m`Flour: $3 \times 4\frac{1}{2} = 13\frac{1}{2}$ cups`,
          m`$\frac{27}{2} \div \frac{8}{3} = \frac{27}{2} \times \frac{3}{8} = \frac{81}{16} = 5\frac{1}{16}$`,
          m`Only full batches count: $5$ batches.`
        ]
      }
    ]
  });
})();
