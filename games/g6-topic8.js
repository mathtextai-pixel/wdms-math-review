/*
 * Grade 6 · Topic 8 Test Jeopardy — Data Displays and Statistical Measures
 *
 * Six categories, five point values, and TWO questions for every tile.
 * Each new game picks one of the two, so the board changes from game to game.
 * These questions are new: none come from the test, the study reviews, or the other Topic 8 game.
 * Every answer and explanation was computed from the data by a script, so they match exactly.
 * Quartiles: the median of each half of the ordered data (the median itself is left out when the count is odd).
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
    id: 'g6-topic8',
    grade: 6,
    title: 'Topic 8 Test Jeopardy',
    subtitle: 'Data Displays and Statistical Measures',
    values: [100, 200, 300, 400, 500],

    categories: [
      /* ------------------------------------------------------------------ */
      {
        name: 'Center',
        tiles: [
          [
            {
              q: m`Find the mean of $6, 10, 14$. What is the **mean**?`, a: m`$10$`, key: '10',
              steps: [m`Sum: $6 + 10 + 14 = 30$`, m`There are 3 values: $30 \div 3 = 10$`]
            },
            {
              q: m`Find the mean of $5, 8, 11$. What is the **mean**?`, a: m`$8$`, key: '8',
              steps: [m`Sum: $5 + 8 + 11 = 24$`, m`There are 3 values: $24 \div 3 = 8$`]
            }
          ],
          [
            {
              q: m`Find the median of $13, 7, 21, 16, 9$. What is the **median**?`, a: m`$13$`, key: '13',
              steps: [m`Order: $7, 9, 13, 16, 21$`, m`The middle (value 3 of 5) is $13$.`]
            },
            {
              q: m`Find the median of $33, 27, 41, 30, 38$. What is the **median**?`, a: m`$33$`, key: '33',
              steps: [m`Order: $27, 30, 33, 38, 41$`, m`The middle (value 3 of 5) is $33$.`]
            }
          ],
          [
            {
              q: m`Four pumpkins weigh these pounds: $3.5, 4.5, 6, 2$. What is the **mean**?`, a: m`$4$ pounds`, key: '4',
              steps: [m`Sum: $3.5 + 4.5 + 6 + 2 = 16$`, m`There are 4 values: $16 \div 4 = 4$`]
            },
            {
              q: m`Four ribbons are these feet long: $2.5, 3.5, 5, 9$. What is the **mean**?`, a: m`$5$ feet`, key: '5',
              steps: [m`Sum: $2.5 + 3.5 + 5 + 9 = 20$`, m`There are 4 values: $20 \div 4 = 5$`]
            }
          ],
          [
            {
              q: m`Six hikers walked these minutes: $54, 61, 47, 58, 50, 66$. What is the **median**?`, a: m`$56$ minutes`, key: '56',
              steps: [m`Order: $47, 50, 54, 58, 61, 66$`, m`Two middle values: $54$ and $58$.`, m`Median $= \frac{54 + 58}{2} = 56$`]
            },
            {
              q: m`Six games lasted these minutes: $19, 25, 22, 31, 17, 28$. What is the **median**?`, a: m`$23.5$ minutes`, key: '23.5',
              steps: [m`Order: $17, 19, 22, 25, 28, 31$`, m`Two middle values: $22$ and $25$.`, m`Median $= \frac{22 + 25}{2} = 23.5$`]
            }
          ],
          [
            {
              q: m`A store sold these numbers of apps on 8 days: $96, 104, 88, 112, 95, 101, 97, 107$. What is the **mean**?`, a: m`$100$`, key: '100',
              steps: [m`Sum: $96 + 104 + 88 + 112 + 95 + 101 + 97 + 107 = 800$`, m`There are 8 values: $800 \div 8 = 100$`]
            },
            {
              q: m`A bus carried these numbers of riders on 8 trips: $23, 37, 41, 19, 30, 26, 35, 29$. What is the **mean**?`, a: m`$30$ riders`, key: '30',
              steps: [m`Sum: $23 + 37 + 41 + 19 + 30 + 26 + 35 + 29 = 240$`, m`There are 8 values: $240 \div 8 = 30$`]
            }
          ]
        ]
      },
      /* ------------------------------------------------------------------ */
      {
        name: 'Spread',
        tiles: [
          [
            {
              q: m`Find the range of $34, 18, 52, 27$. What is the **range**?`, a: m`$34$`, key: '34',
              steps: [m`Greatest: $52$. Least: $18$.`, m`Range $= 52 - 18 = 34$`]
            },
            {
              q: m`Find the range of $63, 81, 49, 70$. What is the **range**?`, a: m`$32$`, key: '32',
              steps: [m`Greatest: $81$. Least: $49$.`, m`Range $= 81 - 49 = 32$`]
            }
          ],
          [
            {
              q: m`A box plot shows minimum 12, Q1 20, median 26, Q3 33, and maximum 40. What is the IQR?`, a: m`$13$`, key: '13',
              steps: [m`IQR $=$ Q3 $-$ Q1`, m`$33 - 20 = 13$`]
            },
            {
              q: m`A box plot shows minimum 3, Q1 8, median 11, Q3 17, and maximum 22. What is the IQR?`, a: m`$9$`, key: '9',
              steps: [m`IQR $=$ Q3 $-$ Q1`, m`$17 - 8 = 9$`]
            }
          ],
          [
            {
              q: m`Low temperatures (°F) were $-8, 4, -3, 11, 0$. What is the **range**?`, a: m`$19$°F`, key: '19',
              steps: [m`Greatest: $11$. Least: $-8$.`, m`Range $= 11 - (-8) = 19$`]
            },
            {
              q: m`Low temperatures (°F) were $-12, -5, 6, 2, -1$. What is the **range**?`, a: m`$18$°F`, key: '18',
              steps: [m`Greatest: $6$. Least: $-12$.`, m`Range $= 6 - (-12) = 18$`]
            }
          ],
          [
            {
              q: m`Data: $5, 8, 9, 12, 15, 16, 20$. What is the **interquartile range** (IQR)?`, a: m`$8$`, key: '8',
              steps: [m`Order: $5, 8, 9, 12, 15, 16, 20$ (the median, $12$, is left out of the halves)`, m`Lower half: $5, 8, 9$, so Q1 $= 8$`, m`Upper half: $15, 16, 20$, so Q3 $= 16$`, m`IQR $= 16 - 8 = 8$`]
            },
            {
              q: m`Data: $21, 24, 26, 29, 33, 35, 40$. What is the **interquartile range** (IQR)?`, a: m`$11$`, key: '11',
              steps: [m`Order: $21, 24, 26, 29, 33, 35, 40$ (the median, $29$, is left out of the halves)`, m`Lower half: $21, 24, 26$, so Q1 $= 24$`, m`Upper half: $33, 35, 40$, so Q3 $= 35$`, m`IQR $= 35 - 24 = 11$`]
            }
          ],
          [
            {
              q: m`Data: $42, 35, 50, 38, 47, 31, 55, 44, 39, 52$. What is the **interquartile range** (IQR)?`, a: m`$12$`, key: '12',
              steps: [m`Order: $31, 35, 38, 39, 42, 44, 47, 50, 52, 55$`, m`Lower half: $31, 35, 38, 39, 42$, so Q1 $= 38$`, m`Upper half: $44, 47, 50, 52, 55$, so Q3 $= 50$`, m`IQR $= 50 - 38 = 12$`]
            },
            {
              q: m`Data: $16, 9, 23, 12, 20, 7, 27, 14, 18, 25$. What is the **interquartile range** (IQR)?`, a: m`$11$`, key: '11',
              steps: [m`Order: $7, 9, 12, 14, 16, 18, 20, 23, 25, 27$`, m`Lower half: $7, 9, 12, 14, 16$, so Q1 $= 12$`, m`Upper half: $18, 20, 23, 25, 27$, so Q3 $= 23$`, m`IQR $= 23 - 12 = 11$`]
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
              q: m`The distances of 4 values from their mean are 3, 1, 1, and 3. What is the MAD?`, a: m`$2$`, key: '2',
              steps: [m`The MAD is the mean of the distances.`, m`$(3 + 1 + 1 + 3) \div 4 = 8 \div 4 = 2$`]
            },
            {
              q: m`The distances of 5 values from their mean are 5, 2, 0, 3, and 5. What is the MAD?`, a: m`$3$`, key: '3',
              steps: [m`The MAD is the mean of the distances.`, m`$(5 + 2 + 0 + 3 + 5) \div 5 = 15 \div 5 = 3$`]
            }
          ],
          [
            {
              q: m`Data: $2, 4, 6, 8, 10$. What is the **mean absolute deviation** (MAD)?`, a: m`$2.4$`, key: '2.4',
              steps: [m`Mean: $30 \div 5 = 6$`, m`Distances from $6$: $4, 2, 0, 2, 4$`, m`MAD: $(4 + 2 + 0 + 2 + 4) \div 5 = 12 \div 5 = 2.4$`]
            },
            {
              q: m`Data: $10, 12, 14, 16$. What is the **mean absolute deviation** (MAD)?`, a: m`$2$`, key: '2',
              steps: [m`Mean: $52 \div 4 = 13$`, m`Distances from $13$: $3, 1, 1, 3$`, m`MAD: $(3 + 1 + 1 + 3) \div 4 = 8 \div 4 = 2$`]
            }
          ],
          [
            {
              q: m`Data: $5, 7, 8, 12$. What is the **mean absolute deviation** (MAD)?`, a: m`$2$`, key: '2',
              steps: [m`Mean: $32 \div 4 = 8$`, m`Distances from $8$: $3, 1, 0, 4$`, m`MAD: $(3 + 1 + 0 + 4) \div 4 = 8 \div 4 = 2$`]
            },
            {
              q: m`Data: $20, 24, 26, 30$. What is the **mean absolute deviation** (MAD)?`, a: m`$3$`, key: '3',
              steps: [m`Mean: $100 \div 4 = 25$`, m`Distances from $25$: $5, 1, 1, 5$`, m`MAD: $(5 + 1 + 1 + 5) \div 4 = 12 \div 4 = 3$`]
            }
          ],
          [
            {
              q: m`Data: $3, 5, 9, 10, 13$. What is the **mean absolute deviation** (MAD)?`, a: m`$3.2$`, key: '3.2',
              steps: [m`Mean: $40 \div 5 = 8$`, m`Distances from $8$: $5, 3, 1, 2, 5$`, m`MAD: $(5 + 3 + 1 + 2 + 5) \div 5 = 16 \div 5 = 3.2$`]
            },
            {
              q: m`Data: $11, 14, 16, 18, 21$. What is the **mean absolute deviation** (MAD)?`, a: m`$2.8$`, key: '2.8',
              steps: [m`Mean: $80 \div 5 = 16$`, m`Distances from $16$: $5, 2, 0, 2, 5$`, m`MAD: $(5 + 2 + 0 + 2 + 5) \div 5 = 14 \div 5 = 2.8$`]
            }
          ],
          [
            {
              q: m`Data: $42, 48, 50, 55, 65$. What is the **mean absolute deviation** (MAD)?`, a: m`$6.4$`, key: '6.4',
              steps: [m`Mean: $260 \div 5 = 52$`, m`Distances from $52$: $10, 4, 2, 3, 13$`, m`MAD: $(10 + 4 + 2 + 3 + 13) \div 5 = 32 \div 5 = 6.4$`]
            },
            {
              q: m`Data: $6, 9, 15, 18, 22, 26$. What is the **mean absolute deviation** (MAD)?`, a: m`$6$`, key: '6',
              steps: [m`Mean: $96 \div 6 = 16$`, m`Distances from $16$: $10, 7, 1, 2, 6, 10$`, m`MAD: $(10 + 7 + 1 + 2 + 6 + 10) \div 6 = 36 \div 6 = 6$`]
            }
          ]
        ]
      },
      /* ------------------------------------------------------------------ */
      {
        name: 'Box Plots',
        tiles: [
          [
            {
              q: m`The box of a box plot goes from 30 to 45, with a line inside at 38. What is the median?`, a: m`$38$`, key: '38',
              steps: [m`The line inside the box is the median.`, m`**Median $= 38$**`]
            },
            {
              q: m`The box of a box plot goes from 12 to 20, with a line inside at 15. What is Q3?`, a: m`$20$`, key: '20',
              steps: [m`The box goes from Q1 to Q3.`, m`The right edge is Q3 $= 20$.`]
            }
          ],
          [
            {
              q: m`A box plot shows minimum 50, Q1 58, median 64, Q3 70, and maximum 85. What is the range?`, a: m`$35$`, key: '35',
              steps: [m`Range $=$ maximum $-$ minimum`, m`$85 - 50 = 35$`]
            },
            {
              q: m`A box plot shows minimum 7, Q1 10, median 13, Q3 18, and maximum 24. What is the range?`, a: m`$17$`, key: '17',
              steps: [m`Range $=$ maximum $-$ minimum`, m`$24 - 7 = 17$`]
            }
          ],
          [
            {
              q: m`A box plot shows 40 test scores with Q1 $= 72$. About how many students scored 72 or less?`, a: m`$10$ students`, key: '10',
              steps: [m`About $\frac{1}{4}$ of the data are at or below Q1.`, m`$\frac{1}{4} \times 40 = 10$`]
            },
            {
              q: m`A box plot shows the times of 60 runners with a median of 15 minutes. About how many runners took 15 minutes or less?`, a: m`$30$ runners`, key: '30',
              steps: [m`About half of the data are at or below the median.`, m`$\frac{1}{2} \times 60 = 30$`]
            }
          ],
          [
            {
              q: m`A box plot shows minimum 55, Q1 68, median 77, Q3 84, maximum 96. Complete: 75% of the scores are **at least** ___.`, a: m`$68$`, key: '68',
              steps: [m`About 75% of the data are at or above Q1.`, m`Q1 $= 68$`]
            },
            {
              q: m`A box plot shows minimum 4, Q1 9, median 12, Q3 16, maximum 21. Complete: 75% of the values are **at most** ___.`, a: m`$16$`, key: '16',
              steps: [m`About 75% of the data are at or below Q3.`, m`Q3 $= 16$`]
            }
          ],
          [
            {
              q: m`A box plot of 80 values has Q1 $= 28$ and Q3 $= 44$. About how many values are between 28 and 44?`, a: m`$40$ values`, key: '40',
              steps: [m`The box (Q1 to Q3) holds about half of the data.`, m`$\frac{1}{2} \times 80 = 40$`]
            },
            {
              q: m`A box plot shows 100 values. About how many values are **greater** than Q1?`, a: m`$75$ values`, key: '75',
              steps: [m`About $\frac{1}{4}$ of the data are below Q1, so about $\frac{3}{4}$ are above it.`, m`$\frac{3}{4} \times 100 = 75$`]
            }
          ]
        ]
      },
      /* ------------------------------------------------------------------ */
      {
        name: 'Histograms',
        tiles: [
          [
            {
              q: m`A histogram has bars of height 4, 6, and 10. How many values does it show?`, a: m`$20$`, key: '20',
              steps: [m`Each bar tells how many values are in its interval.`, m`$4 + 6 + 10 = 20$`]
            },
            {
              q: m`A histogram has bars of height 7, 9, 5, and 3. How many values does it show?`, a: m`$24$`, key: '24',
              steps: [m`Each bar tells how many values are in its interval.`, m`$7 + 9 + 5 + 3 = 24$`]
            }
          ],
          [
            {
              q: m`A histogram has bars of height 3, 9, 6, and 2. What percent of the values are in the tallest bar?`, a: m`$45\%$`, key: '45',
              steps: [m`Total: $3 + 9 + 6 + 2 = 20$`, m`$\frac{9}{20} = \frac{45}{100} = 45\%$`]
            },
            {
              q: m`A histogram has bars of height 5, 10, 8, and 2. What percent of the values are in the tallest bar?`, a: m`$40\%$`, key: '40',
              steps: [m`Total: $5 + 10 + 8 + 2 = 25$`, m`$\frac{10}{25} = \frac{40}{100} = 40\%$`]
            }
          ],
          [
            {
              q: m`A histogram shows 0–9: 2, 10–19: 5, 20–29: 9, 30–39: 4. What percent of the values are **20 or more**?`, a: m`$65\%$`, key: '65',
              steps: [m`Total: $2 + 5 + 9 + 4 = 20$`, m`20 or more: $9 + 4 = 13$`, m`$\frac{13}{20} = \frac{65}{100} = 65\%$`]
            },
            {
              q: m`A histogram shows 50–59: 6, 60–69: 8, 70–79: 7, 80–89: 4. What percent of the values are **less than 70**?`, a: m`$56\%$`, key: '56',
              steps: [m`Total: $6 + 8 + 7 + 4 = 25$`, m`Less than 70: $6 + 8 = 14$`, m`$\frac{14}{25} = \frac{56}{100} = 56\%$`]
            }
          ],
          [
            {
              q: m`A histogram has bars of height 4, 7, and 6. What percent of the values are in the middle bar? Round to the nearest whole percent.`, a: m`about $41\%$`, key: '41',
              steps: [m`Total: $4 + 7 + 6 = 17$`, m`$7 \div 17 \approx 0.412$`, m`That is about $41\%$.`]
            },
            {
              q: m`A histogram has bars of height 3, 5, 8, and 6. What percent of the values are in the last two bars? Round to the nearest whole percent.`, a: m`about $64\%$`, key: '64',
              steps: [m`Total: $3 + 5 + 8 + 6 = 22$`, m`Last two bars: $8 + 6 = 14$`, m`$14 \div 22 \approx 0.636$, about $64\%$`]
            }
          ],
          [
            {
              q: m`A histogram of 25 values has bars 1–5: 6, 6–10: 9, 11–15: ?, 16–20: 3. What percent of the values are in 11–15?`, a: m`$28\%$`, key: '28',
              steps: [m`Missing bar: $25 - 6 - 9 - 3 = 7$`, m`$\frac{7}{25} = \frac{28}{100} = 28\%$`]
            },
            {
              q: m`A histogram of 30 values has bars 0–4: 2, 5–9: ?, 10–14: 10, 15–19: 4. What percent are in 5–9? Round to the nearest whole percent.`, a: m`about $47\%$`, key: '47',
              steps: [m`Missing bar: $30 - 2 - 10 - 4 = 14$`, m`$14 \div 30 \approx 0.467$`, m`That is about $47\%$.`]
            }
          ]
        ]
      },
      /* ------------------------------------------------------------------ */
      {
        name: 'Outliers and Changes',
        tiles: [
          [
            {
              q: m`Data: $5, 6, 6, 7, 30$. Which value is an outlier?`, a: m`$30$`, key: '30',
              steps: [m`Most values are from 5 to 7.`, m`30 is far away from the others, so it is an outlier.`]
            },
            {
              q: m`Data: $50, 52, 53, 55, 8$. Which value is an outlier?`, a: m`$8$`, key: '8',
              steps: [m`Most values are from 50 to 55.`, m`8 is far away from the others, so it is an outlier.`]
            }
          ],
          [
            {
              q: m`The data $4, 6, 8$ have a mean of 6. The value 10 is added. What is the new mean?`, a: m`$7$`, key: '7',
              steps: [m`New sum: $4 + 6 + 8 + 10 = 28$`, m`New mean: $28 \div 4 = 7$`]
            },
            {
              q: m`The data $9, 11, 13$ have a mean of 11. The value 3 is added. What is the new mean?`, a: m`$9$`, key: '9',
              steps: [m`New sum: $9 + 11 + 13 + 3 = 36$`, m`New mean: $36 \div 4 = 9$`]
            }
          ],
          [
            {
              q: m`Data: $10, 12, 14, 16, 48$. How much greater is the mean than the median?`, a: m`$6$`, key: '6',
              steps: [m`Mean: $100 \div 5 = 20$`, m`Median: 14`, m`$20 - 14 = 6$`]
            },
            {
              q: m`Data: $3, 21, 22, 24, 25$. How much less is the mean than the median?`, a: m`$3$`, key: '3',
              steps: [m`Mean: $95 \div 5 = 19$`, m`Median: 22`, m`$22 - 19 = 3$`]
            }
          ],
          [
            {
              q: m`Data: $10, 12, 14, 16, 48$. The outlier 48 is removed. By how much does the mean **decrease**?`, a: m`$7$`, key: '7',
              steps: [m`Mean before: $100 \div 5 = 20$`, m`Mean after: $(10 + 12 + 14 + 16) \div 4 = 52 \div 4 = 13$`, m`$20 - 13 = 7$`]
            },
            {
              q: m`Data: $3, 21, 22, 24, 25$. The outlier 3 is removed. By how much does the mean **increase**?`, a: m`$4$`, key: '4',
              steps: [m`Mean before: $95 \div 5 = 19$`, m`Mean after: $(21 + 22 + 24 + 25) \div 4 = 92 \div 4 = 23$`, m`$23 - 19 = 4$`]
            }
          ],
          [
            {
              q: m`The mean of 5 values is 12. One value is changed from 20 to 35. What is the new mean?`, a: m`$15$`, key: '15',
              steps: [m`Sum before: $12 \times 5 = 60$`, m`The sum goes up by $35 - 20 = 15$: $60 + 15 = 75$`, m`New mean: $75 \div 5 = 15$`]
            },
            {
              q: m`The mean of 6 values is 20. One value is changed from 8 to 2. What is the new mean?`, a: m`$19$`, key: '19',
              steps: [m`Sum before: $20 \times 6 = 120$`, m`The sum goes down by $8 - 2 = 6$: $120 - 6 = 114$`, m`New mean: $114 \div 6 = 19$`]
            }
          ]
        ]
      }
    ],

    finals: [
      {
        category: 'MAD',
        q: m`Find the mean absolute deviation of $7, 9, 12, 14, 18$.`,
        a: m`MAD $= 3.2$`,
        key: '3.2',
        steps: [
          m`Mean: $(7 + 9 + 12 + 14 + 18) \div 5 = 60 \div 5 = 12$`,
          m`Distances from 12: $5, 3, 0, 2, 6$`,
          m`MAD: $(5 + 3 + 0 + 2 + 6) \div 5 = 16 \div 5 = 3.2$`
        ]
      },
      {
        category: 'Center',
        q: m`Five whole numbers have a mean of 9, a median of 8, a mode of 6, and a range of 10. The least number is 6. What is the fourth number when they are listed in order?`,
        a: m`$9$ (the numbers are $6, 6, 8, 9, 16$)`,
        key: '9',
        steps: [
          m`Least is 6 and the mode is 6, so the first two numbers are 6 and 6. The median (3rd) is 8.`,
          m`Range 10, so the greatest is $6 + 10 = 16$.`,
          m`Sum: $9 \times 5 = 45$`,
          m`Fourth number: $45 - 6 - 6 - 8 - 16 = 9$`
        ]
      },
      {
        category: 'Outliers and Changes',
        q: m`The data $15, 18, 20, 21, 26$ have a mean of 20. What value must be added to make the mean 22?`,
        a: m`$32$`,
        key: '32',
        steps: [
          m`New sum needed: $22 \times 6 = 132$`,
          m`Sum now: $15 + 18 + 20 + 21 + 26 = 100$`,
          m`Value to add: $132 - 100 = 32$`
        ]
      }
    ]
  });
})();
