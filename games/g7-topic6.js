/*
 * Grade 7 · Topic 6 Test Jeopardy — Sampling and Inferences About Populations (Lessons 6-1 to 6-4)
 *
 * Six categories, five point values, and TWO questions for every tile.
 * Each new game picks one of the two, so the board changes from game to game.
 * These questions are new: none come from the test, the study reviews, or the Mid-Topic game.
 *
 *   q      the question
 *   a      the answer shown on screen
 *   steps  a short, step-by-step explanation (shown when "How to solve it" is tapped)
 *   key    the answer in plain form, used only by the checks (a yes/no or which-one question is keyed by the number in the question)
 *
 * Text rules:  $...$ is math,  \$ is a dollar sign,  **bold**.
 */
(function () {
  var m = String.raw;

  WDMS.registerGame({
    id: 'g7-topic6',
    grade: 7,
    title: 'Topic 6 Test Jeopardy',
    subtitle: 'Sampling and Inferences About Populations',
    values: [100, 200, 300, 400, 500],

    categories: [
      /* ------------------------------------------------------------------ */
      {
        name: 'Find the Mean',
        tiles: [
          [
            {
              q: m`Find the mean: $4, 8, 6, 10$`, a: m`$7$`, key: '7',
              steps: [m`Sum: $4 + 8 + 6 + 10 = 28$`, m`$28 \div 4 = 7$`]
            },
            {
              q: m`Find the mean: $9, 3, 6, 6$`, a: m`$6$`, key: '6',
              steps: [m`Sum: $9 + 3 + 6 + 6 = 24$`, m`$24 \div 4 = 6$`]
            }
          ],
          [
            {
              q: m`A random sample of 5 students’ shoe sizes: $6, 7, 8, 7, 7$. What is the mean?`, a: m`$7$`, key: '7',
              steps: [m`Sum: $6 + 7 + 8 + 7 + 7 = 35$`, m`$35 \div 5 = 7$`]
            },
            {
              q: m`A random sample of 5 dogs’ weights in pounds: $20, 35, 25, 30, 40$. What is the mean?`, a: m`$30$ pounds`, key: '30',
              steps: [m`Sum: $20 + 35 + 25 + 30 + 40 = 150$`, m`$150 \div 5 = 30$`]
            }
          ],
          [
            {
              q: m`Team A’s scores: $12, 15, 18$. Team B’s scores: $20, 14, 17$. How much greater is Team B’s mean?`, a: m`$2$ points`, key: '2',
              steps: [m`Team A: $45 \div 3 = 15$`, m`Team B: $51 \div 3 = 17$`, m`$17 - 15 = 2$`]
            },
            {
              q: m`Bus 1 riders per trip: $30, 34, 32$. Bus 2: $25, 27, 23$. How much greater is Bus 1’s mean?`, a: m`$7$ riders`, key: '7',
              steps: [m`Bus 1: $96 \div 3 = 32$`, m`Bus 2: $75 \div 3 = 25$`, m`$32 - 25 = 7$`]
            }
          ],
          [
            {
              q: m`The mean of 4 test scores is 85. Three scores are $80, 90, 82$. What is the fourth score?`, a: m`$88$`, key: '88',
              steps: [m`Total needed: $85 \times 4 = 340$`, m`$340 - (80 + 90 + 82) = 340 - 252 = 88$`]
            },
            {
              q: m`The mean of 5 numbers is 12. Four of them are $10, 14, 9, 13$. What is the fifth number?`, a: m`$14$`, key: '14',
              steps: [m`Total needed: $12 \times 5 = 60$`, m`$60 - (10 + 14 + 9 + 13) = 60 - 46 = 14$`]
            }
          ],
          [
            {
              q: m`Sample 1 has mean 40 with 10 values. Sample 2 has mean 50 with 30 values. What is the mean of all 40 values together?`, a: m`$47.5$`, key: '47.5',
              steps: [m`Totals: $40 \times 10 = 400$ and $50 \times 30 = 1{,}500$`, m`All: $1{,}900 \div 40 = 47.5$`]
            },
            {
              q: m`Group 1 has mean 8 with 6 values. Group 2 has mean 13 with 4 values. What is the mean of all 10 values together?`, a: m`$10$`, key: '10',
              steps: [m`Totals: $8 \times 6 = 48$ and $13 \times 4 = 52$`, m`All: $100 \div 10 = 10$`]
            }
          ]
        ]
      },
      /* ------------------------------------------------------------------ */
      {
        name: 'Predict It',
        tiles: [
          [
            {
              q: m`In a random sample, 1 out of 10 students has red hair. About how many of 300 students have red hair?`, a: m`about $30$`, key: '30',
              steps: [m`$\frac{1}{10}$ of 300`, m`$300 \div 10 = 30$`]
            },
            {
              q: m`In a random sample, 1 out of 3 students plays a sport. About how many of 270 students play a sport?`, a: m`about $90$`, key: '90',
              steps: [m`$\frac{1}{3}$ of 270`, m`$270 \div 3 = 90$`]
            }
          ],
          [
            {
              q: m`In a random sample of 40 students, 7 like jazz. About how many of the 200 students in the grade like jazz?`, a: m`about $35$`, key: '35',
              steps: [m`$\frac{7}{40} = \frac{x}{200}$`, m`$200 \div 40 = 5$, and $7 \times 5 = 35$`]
            },
            {
              q: m`In a random sample of 30 students, 8 like hiking. About how many of 450 students like hiking?`, a: m`about $120$`, key: '120',
              steps: [m`$\frac{8}{30} = \frac{x}{450}$`, m`$450 \div 30 = 15$, and $8 \times 15 = 120$`]
            }
          ],
          [
            {
              q: m`A random sample of 150 bolts has 6 bad bolts. About how many bad bolts are in a box of 2,500?`, a: m`about $100$`, key: '100',
              steps: [m`$\frac{6}{150} = \frac{1}{25}$`, m`$2{,}500 \div 25 = 100$`]
            },
            {
              q: m`A random sample of 80 eggs has 2 cracked eggs. About how many are cracked in 3,200 eggs?`, a: m`about $80$`, key: '80',
              steps: [m`$\frac{2}{80} = \frac{1}{40}$`, m`$3{,}200 \div 40 = 80$`]
            }
          ],
          [
            {
              q: m`In a random sample of 60 voters, 33 favor Plan A. About how many of 9,000 voters do **not** favor Plan A?`, a: m`about $4{,}050$`, key: '4050',
              steps: [m`Not Plan A: $60 - 33 = 27$`, m`$\frac{27}{60} \times 9{,}000 = 27 \times 150 = 4{,}050$`]
            },
            {
              q: m`In a random sample of 50 shoppers, 18 pay with cash. About how many of 7,500 shoppers do **not** pay with cash?`, a: m`about $4{,}800$`, key: '4800',
              steps: [m`Not cash: $50 - 18 = 32$`, m`$\frac{32}{50} \times 7{,}500 = 32 \times 150 = 4{,}800$`]
            }
          ],
          [
            {
              q: m`A ranger tags 120 elk. Later she sees 90 elk, and 15 are tagged. About how many elk are in the park?`, a: m`about $720$`, key: '720',
              steps: [m`$\frac{15}{90} = \frac{1}{6}$ are tagged.`, m`$120 \times 6 = 720$ elk`]
            },
            {
              q: m`Scientists tag 75 seals. Later they count 60 seals, and 9 are tagged. About how many seals are on the coast?`, a: m`about $500$`, key: '500',
              steps: [m`$\frac{75}{x} = \frac{9}{60}$`, m`$x = 75 \times 60 \div 9 = 4{,}500 \div 9 = 500$`]
            }
          ]
        ]
      },
      /* ------------------------------------------------------------------ */
      {
        name: 'Fair or Biased?',
        tiles: [
          [
            {
              q: m`To learn about all students’ favorite music, a reporter asks only the school band. Is the sample biased? (1 = yes, 0 = no)`, a: m`$1$ (yes, biased)`, key: '1',
              steps: [m`Band members may like different music than other students.`, m`Not every student had a chance, so it is biased.`]
            },
            {
              q: m`To learn about all students’ favorite lunch, a computer picks 50 random names from the school list. Is the sample biased? (1 = yes, 0 = no)`, a: m`$0$ (not biased)`, key: '0',
              steps: [m`Every student had an equal chance.`, m`A random sample from the whole school is not biased.`]
            }
          ],
          [
            {
              q: m`How many of these are random samples? (1) names from a hat of all members (2) the first 10 in line (3) every 5th name on a full list (4) volunteers`, a: m`$2$`, key: '2',
              steps: [m`Hat names and every 5th name on a full list give everyone a chance.`, m`First in line and volunteers do not.`]
            },
            {
              q: m`How many of these are random samples? (1) people at a concert (2) a random number generator on the full list (3) your neighbors (4) names drawn from all the names`, a: m`$2$`, key: '2',
              steps: [m`The random number generator and drawing from all names are random.`, m`Concert-goers and neighbors are not.`]
            }
          ],
          [
            {
              q: m`A school is 52% girls. A representative sample of 25 students should have about how many girls?`, a: m`$13$ girls`, key: '13',
              steps: [m`$0.52 \times 25$`, m`$= 13$ girls`]
            },
            {
              q: m`A town is 30% seniors. A representative sample of 70 residents should have about how many seniors?`, a: m`$21$ seniors`, key: '21',
              steps: [m`$0.3 \times 70$`, m`$= 21$ seniors`]
            }
          ],
          [
            {
              q: m`A school has 180 sixth, 200 seventh and 220 eighth graders. A representative sample of 60 has how many eighth graders?`, a: m`$22$`, key: '22',
              steps: [m`Total: $180 + 200 + 220 = 600$`, m`$60 \div 600 = \frac{1}{10}$, and $\frac{1}{10} \times 220 = 22$`]
            },
            {
              q: m`A league has 120 kids, 60 teens and 20 adults. A representative sample of 40 has how many teens?`, a: m`$12$`, key: '12',
              steps: [m`Total: $120 + 60 + 20 = 200$`, m`$40 \div 200 = \frac{1}{5}$, and $\frac{1}{5} \times 60 = 12$`]
            }
          ],
          [
            {
              q: m`A club has 100 boys and 250 girls. A representative sample has 30 girls. How many boys should it have?`, a: m`$12$ boys`, key: '12',
              steps: [m`Boys to girls: $100:250 = 2:5$`, m`$30 = 5 \times 6$, so boys $= 2 \times 6 = 12$`]
            },
            {
              q: m`A farm has 140 sheep and 60 goats. A representative sample has 9 goats. How many sheep should it have?`, a: m`$21$ sheep`, key: '21',
              steps: [m`Sheep to goats: $140:60 = 7:3$`, m`$9 = 3 \times 3$, so sheep $= 7 \times 3 = 21$`]
            }
          ]
        ]
      },
      /* ------------------------------------------------------------------ */
      {
        name: 'Median and IQR',
        tiles: [
          [
            {
              q: m`Find the median: $3, 9, 4, 7, 5$`, a: m`$5$`, key: '5',
              steps: [m`In order: $3, 4, 5, 7, 9$`, m`The middle value is 5.`]
            },
            {
              q: m`Find the median: $12, 8, 15, 10, 9$`, a: m`$10$`, key: '10',
              steps: [m`In order: $8, 9, 10, 12, 15$`, m`The middle value is 10.`]
            }
          ],
          [
            {
              q: m`A box plot has $Q_1 = 14$ and $Q_3 = 22$. What is the IQR?`, a: m`$8$`, key: '8',
              steps: [m`IQR $= Q_3 - Q_1$`, m`$22 - 14 = 8$`]
            },
            {
              q: m`A box plot has $Q_1 = 35$ and $Q_3 = 60$. What is the IQR?`, a: m`$25$`, key: '25',
              steps: [m`IQR $= Q_3 - Q_1$`, m`$60 - 35 = 25$`]
            }
          ],
          [
            {
              q: m`Box plot A: min 2, $Q_1$ 5, median 8, $Q_3$ 11, max 15. Box plot B: min 4, $Q_1$ 9, median 12, $Q_3$ 14, max 20. How much greater is B’s median?`, a: m`$4$`, key: '4',
              steps: [m`Medians: A is 8, B is 12.`, m`$12 - 8 = 4$`]
            },
            {
              q: m`Class 1 scores: median 72. Class 2 scores: min 60, $Q_1$ 70, median 81, $Q_3$ 88, max 98. How much greater is Class 2’s median?`, a: m`$9$`, key: '9',
              steps: [m`Class 2’s median is 81.`, m`$81 - 72 = 9$`]
            }
          ],
          [
            {
              q: m`Find the IQR: $2, 4, 5, 7, 8, 10, 12, 15$`, a: m`$6.5$`, key: '6.5',
              steps: [m`Lower half $2, 4, 5, 7$: $Q_1 = 4.5$`, m`Upper half $8, 10, 12, 15$: $Q_3 = 11$`, m`IQR $= 11 - 4.5 = 6.5$`]
            },
            {
              q: m`Find the IQR: $1, 3, 4, 6, 9, 10, 11, 14$`, a: m`$7$`, key: '7',
              steps: [m`Lower half $1, 3, 4, 6$: $Q_1 = 3.5$`, m`Upper half $9, 10, 11, 14$: $Q_3 = 10.5$`, m`IQR $= 10.5 - 3.5 = 7$`]
            }
          ],
          [
            {
              q: m`Two towns have IQRs of 6 and 18 minutes for commute times. How many times as variable (by IQR) is the second town?`, a: m`$3$ times`, key: '3',
              steps: [m`Compare the IQRs: $18 \div 6$`, m`$= 3$, so the second town’s middle half is 3 times as spread out.`]
            },
            {
              q: m`Two classes have IQRs of 8 and 20 points. How many times as variable (by IQR) is the second class?`, a: m`$2.5$ times`, key: '2.5',
              steps: [m`Compare the IQRs: $20 \div 8$`, m`$= 2.5$, so the second class is 2.5 times as spread out.`]
            }
          ]
        ]
      },
      /* ------------------------------------------------------------------ */
      {
        name: 'Center or Spread?',
        tiles: [
          [
            {
              q: m`How many of these measure **variability**: mean, range, median, IQR?`, a: m`$2$ (range and IQR)`, key: '2',
              steps: [m`Variability means spread.`, m`Range and IQR measure spread; mean and median are center.`]
            },
            {
              q: m`How many of these measure **center**: mode, MAD, mean, range?`, a: m`$2$ (mode and mean)`, key: '2',
              steps: [m`Center means a typical value.`, m`Mode and mean are center; MAD and range are spread.`]
            }
          ],
          [
            {
              q: m`Find the range: $14, 9, 22, 17, 11$`, a: m`$13$`, key: '13',
              steps: [m`Range $=$ greatest $-$ least`, m`$22 - 9 = 13$`]
            },
            {
              q: m`Find the range: $40, 55, 38, 61, 47$`, a: m`$23$`, key: '23',
              steps: [m`Range $=$ greatest $-$ least`, m`$61 - 38 = 23$`]
            }
          ],
          [
            {
              q: m`Data: $2, 3, 3, 4, 38$. How much greater is the mean than the median?`, a: m`$7$`, key: '7',
              steps: [m`Mean: $50 \div 5 = 10$. Median: 3.`, m`$10 - 3 = 7$. The outlier 38 pulls the mean up.`]
            },
            {
              q: m`Data: $1, 20, 21, 22, 26$. How much less is the mean than the median?`, a: m`$3$`, key: '3',
              steps: [m`Mean: $90 \div 5 = 18$. Median: 21.`, m`$21 - 18 = 3$. The outlier 1 pulls the mean down.`]
            }
          ],
          [
            {
              q: m`City A temperatures have MAD 2.5°. City B has MAD 6°. Which city is more consistent? (1 = A, 2 = B)`, a: m`$1$ (City A)`, key: '1',
              steps: [m`A smaller MAD means less spread.`, m`$2.5 < 6$, so City A is more consistent.`]
            },
            {
              q: m`Runner X has IQR 12 seconds. Runner Y has IQR 4 seconds. Which runner is more consistent? (1 = X, 2 = Y)`, a: m`$2$ (Runner Y)`, key: '2',
              steps: [m`A smaller IQR means less spread.`, m`$4 < 12$, so Runner Y is more consistent.`]
            }
          ],
          [
            {
              q: m`Data: $4, 5, 5, 6, 7, 30$. What is the median? (Use it because 30 is an outlier.)`, a: m`$5.5$`, key: '5.5',
              steps: [m`In order: $4, 5, 5, 6, 7, 30$`, m`Middle two: 5 and 6, so the median is $5.5$.`]
            },
            {
              q: m`Data: $1, 12, 13, 14, 15, 16$. What is the median? (Use it because 1 is an outlier.)`, a: m`$13.5$`, key: '13.5',
              steps: [m`In order: $1, 12, 13, 14, 15, 16$`, m`Middle two: 13 and 14, so the median is $13.5$.`]
            }
          ]
        ]
      },
      /* ------------------------------------------------------------------ */
      {
        name: 'MAD',
        tiles: [
          [
            {
              q: m`The mean of $3, 5, 7$ is 5. What is the MAD?`, a: m`$\frac{4}{3}$ (about $1.33$)`, key: '4/3',
              steps: [m`Distances from 5: $2, 0, 2$`, m`MAD $= 4 \div 3 = \frac{4}{3}$`]
            },
            {
              q: m`The mean of $2, 6, 10$ is 6. What is the MAD?`, a: m`$\frac{8}{3}$ (about $2.67$)`, key: '8/3',
              steps: [m`Distances from 6: $4, 0, 4$`, m`MAD $= 8 \div 3 = \frac{8}{3}$`]
            }
          ],
          [
            {
              q: m`The mean of $4, 6, 8, 10$ is 7. What is the MAD?`, a: m`$2$`, key: '2',
              steps: [m`Distances from 7: $3, 1, 1, 3$`, m`MAD $= 8 \div 4 = 2$`]
            },
            {
              q: m`The mean of $10, 12, 16, 18$ is 14. What is the MAD?`, a: m`$3$`, key: '3',
              steps: [m`Distances from 14: $4, 2, 2, 4$`, m`MAD $= 12 \div 4 = 3$`]
            }
          ],
          [
            {
              q: m`Find the MAD of $5, 9, 10, 12$.`, a: m`$2$`, key: '2',
              steps: [m`Mean: $36 \div 4 = 9$`, m`Distances: $4, 0, 1, 3$. MAD $= 8 \div 4 = 2$`]
            },
            {
              q: m`Find the MAD of $20, 24, 26, 30$.`, a: m`$3$`, key: '3',
              steps: [m`Mean: $100 \div 4 = 25$`, m`Distances: $5, 1, 1, 5$. MAD $= 12 \div 4 = 3$`]
            }
          ],
          [
            {
              q: m`Find the MAD of $1, 4, 5, 6, 9$.`, a: m`$2$`, key: '2',
              steps: [m`Mean: $25 \div 5 = 5$`, m`Distances: $4, 1, 0, 1, 4$. MAD $= 10 \div 5 = 2$`]
            },
            {
              q: m`Find the MAD of $3, 7, 8, 9, 13$.`, a: m`$2.4$`, key: '2.4',
              steps: [m`Mean: $40 \div 5 = 8$`, m`Distances: $5, 1, 0, 1, 5$. MAD $= 12 \div 5 = 2.4$`]
            }
          ],
          [
            {
              q: m`Team 1 times: $10, 12, 14$ (MAD $\frac{4}{3}$). Team 2 times: $6, 12, 18$. What is Team 2’s MAD?`, a: m`$4$`, key: '4',
              steps: [m`Team 2 mean: $36 \div 3 = 12$`, m`Distances: $6, 0, 6$. MAD $= 12 \div 3 = 4$`, m`Team 2 varies 3 times as much as Team 1.`]
            },
            {
              q: m`Set A: $8, 10, 12$ (MAD $\frac{4}{3}$). Set B: $2, 10, 18$. What is Set B’s MAD?`, a: m`$\frac{16}{3}$ (about $5.33$)`, key: '16/3',
              steps: [m`Set B mean: $30 \div 3 = 10$`, m`Distances: $8, 0, 8$. MAD $= 16 \div 3 = \frac{16}{3}$`, m`Set B varies 4 times as much as Set A.`]
            }
          ]
        ]
      }
    ],

    finals: [
      {
        category: 'Find the Mean',
        q: m`A random sample of 6 students read these numbers of books: $4, 7, 3, 8, 5, 3$. A seventh student joins, and the mean becomes 6. How many books did the new student read?`,
        a: m`$12$ books`,
        key: '12',
        steps: [
          m`Old total: $4 + 7 + 3 + 8 + 5 + 3 = 30$`,
          m`New total: $6 \times 7 = 42$`,
          m`New student: $42 - 30 = 12$ books`
        ]
      },
      {
        category: 'Predict It',
        q: m`In a random sample of 64 students, 24 take the bus and 16 walk. The school has 960 students. About how many students neither take the bus nor walk?`,
        a: m`about $360$ students`,
        key: '360',
        steps: [
          m`Neither: $64 - 24 - 16 = 24$ of 64`,
          m`$\frac{24}{64} = \frac{3}{8}$`,
          m`$\frac{3}{8} \times 960 = 360$ students`
        ]
      },
      {
        category: 'MAD',
        q: m`Two random samples of quiz scores have the same mean, 8. Sample A: $6, 8, 8, 10$. Sample B: $4, 6, 10, 12$. How many times as great is Sample B’s MAD as Sample A’s?`,
        a: m`$3$ times (MAD 3 vs. MAD 1)`,
        key: '3',
        steps: [
          m`Sample A distances from 8: $2, 0, 0, 2$, so MAD $= 4 \div 4 = 1$`,
          m`Sample B distances from 8: $4, 2, 2, 4$, so MAD $= 12 \div 4 = 3$`,
          m`$3 \div 1 = 3$ times`
        ]
      }
    ]
  });
})();
