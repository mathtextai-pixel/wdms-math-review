/*
 * Grade 6 · Topic 8 Mid-Topic Jeopardy — Statistical Questions, Measures of Center, and Data Displays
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
    id: 'g6-topic8-mid',
    grade: 6,
    title: 'Topic 8 Mid-Topic Jeopardy',
    subtitle: 'Statistical Questions, Measures of Center, and Data Displays',
    values: [100, 200, 300, 400, 500],

    categories: [
      /* ------------------------------------------------------------------ */
      {
        name: 'Mean',
        tiles: [
          [
            {
              q: m`Find the mean of $4, 6, 8$. What is the **mean**?`, a: m`$6$`, key: '6',
              steps: [m`Sum: $4 + 6 + 8 = 18$`, m`There are 3 values: $18 \div 3 = 6$`]
            },
            {
              q: m`Find the mean of $3, 7, 11$. What is the **mean**?`, a: m`$7$`, key: '7',
              steps: [m`Sum: $3 + 7 + 11 = 21$`, m`There are 3 values: $21 \div 3 = 7$`]
            }
          ],
          [
            {
              q: m`Ana ran these miles on 4 days: $10, 14, 9, 15$. What is the **mean**?`, a: m`$12$ miles`, key: '12',
              steps: [m`Sum: $10 + 14 + 9 + 15 = 48$`, m`There are 4 values: $48 \div 4 = 12$`]
            },
            {
              q: m`A cat ate these ounces of food on 4 days: $5, 9, 12, 6$. What is the **mean**?`, a: m`$8$ ounces`, key: '8',
              steps: [m`Sum: $5 + 9 + 12 + 6 = 32$`, m`There are 4 values: $32 \div 4 = 8$`]
            }
          ],
          [
            {
              q: m`Five friends have these numbers of stickers: $22, 18, 25, 31, 19$. What is the **mean**?`, a: m`$23$`, key: '23',
              steps: [m`Sum: $22 + 18 + 25 + 31 + 19 = 115$`, m`There are 5 values: $115 \div 5 = 23$`]
            },
            {
              q: m`Five classes collected these numbers of cans: $13, 17, 21, 9, 15$. What is the **mean**?`, a: m`$15$`, key: '15',
              steps: [m`Sum: $13 + 17 + 21 + 9 + 15 = 75$`, m`There are 5 values: $75 \div 5 = 15$`]
            }
          ],
          [
            {
              q: m`Four puppies weigh these pounds: $2.5, 3, 4.5, 6$. What is the **mean**?`, a: m`$4$ pounds`, key: '4',
              steps: [m`Sum: $2.5 + 3 + 4.5 + 6 = 16$`, m`There are 4 values: $16 \div 4 = 4$`]
            },
            {
              q: m`A plant grew these centimeters in 4 weeks: $1.2, 2.4, 3.6, 4.8$. What is the **mean**?`, a: m`$3$ cm`, key: '3',
              steps: [m`Sum: $1.2 + 2.4 + 3.6 + 4.8 = 12$`, m`There are 4 values: $12 \div 4 = 3$`]
            }
          ],
          [
            {
              q: m`Eli's six quiz scores are $85, 92, 78, 90, 88, 95$. What is the **mean**?`, a: m`$88$`, key: '88',
              steps: [m`Sum: $85 + 92 + 78 + 90 + 88 + 95 = 528$`, m`There are 6 values: $528 \div 6 = 88$`]
            },
            {
              q: m`Six students' heights in inches are $64, 71, 58, 80, 69, 72$. What is the **mean**?`, a: m`$69$ inches`, key: '69',
              steps: [m`Sum: $64 + 71 + 58 + 80 + 69 + 72 = 414$`, m`There are 6 values: $414 \div 6 = 69$`]
            }
          ]
        ]
      },
      /* ------------------------------------------------------------------ */
      {
        name: 'Median',
        tiles: [
          [
            {
              q: m`Find the median of $3, 9, 5$. What is the **median**?`, a: m`$5$`, key: '5',
              steps: [m`Order: $3, 5, 9$`, m`The middle (value 2 of 3) is $5$.`]
            },
            {
              q: m`Find the median of $12, 4, 8$. What is the **median**?`, a: m`$8$`, key: '8',
              steps: [m`Order: $4, 8, 12$`, m`The middle (value 2 of 3) is $8$.`]
            }
          ],
          [
            {
              q: m`Five players scored these points: $15, 11, 19, 13, 17$. What is the **median**?`, a: m`$15$`, key: '15',
              steps: [m`Order: $11, 13, 15, 17, 19$`, m`The middle (value 3 of 5) is $15$.`]
            },
            {
              q: m`Five songs have these numbers of plays: $26, 31, 22, 35, 28$. What is the **median**?`, a: m`$28$`, key: '28',
              steps: [m`Order: $22, 26, 28, 31, 35$`, m`The middle (value 3 of 5) is $28$.`]
            }
          ],
          [
            {
              q: m`Find the median of $6, 10, 4, 8$. What is the **median**?`, a: m`$7$`, key: '7',
              steps: [m`Order: $4, 6, 8, 10$`, m`Two middle values: $6$ and $8$.`, m`Median $= \frac{6 + 8}{2} = 7$`]
            },
            {
              q: m`Find the median of $20, 14, 18, 12$. What is the **median**?`, a: m`$16$`, key: '16',
              steps: [m`Order: $12, 14, 18, 20$`, m`Two middle values: $14$ and $18$.`, m`Median $= \frac{14 + 18}{2} = 16$`]
            }
          ],
          [
            {
              q: m`Six towns got these inches of snow: $41, 37, 45, 39, 50, 33$. What is the **median**?`, a: m`$40$ inches`, key: '40',
              steps: [m`Order: $33, 37, 39, 41, 45, 50$`, m`Two middle values: $39$ and $41$.`, m`Median $= \frac{39 + 41}{2} = 40$`]
            },
            {
              q: m`Six kids read these numbers of books this year: $7, 12, 9, 15, 11, 10$. What is the **median**?`, a: m`$10.5$`, key: '10.5',
              steps: [m`Order: $7, 9, 10, 11, 12, 15$`, m`Two middle values: $10$ and $11$.`, m`Median $= \frac{10 + 11}{2} = 10.5$`]
            }
          ],
          [
            {
              q: m`Eight frogs jumped these meters: $2.1, 3.4, 1.8, 2.9, 3.1, 2.6, 2.2, 3.7$. What is the **median**?`, a: m`$2.75$ meters`, key: '2.75',
              steps: [m`Order: $1.8, 2.1, 2.2, 2.6, 2.9, 3.1, 3.4, 3.7$`, m`Two middle values: $2.6$ and $2.9$.`, m`Median $= \frac{2.6 + 2.9}{2} = 2.75$`]
            },
            {
              q: m`Eight books have these numbers of pages: $105, 98, 112, 101, 96, 110, 104, 99$. What is the **median**?`, a: m`$102.5$ pages`, key: '102.5',
              steps: [m`Order: $96, 98, 99, 101, 104, 105, 110, 112$`, m`Two middle values: $101$ and $104$.`, m`Median $= \frac{101 + 104}{2} = 102.5$`]
            }
          ]
        ]
      },
      /* ------------------------------------------------------------------ */
      {
        name: 'Mode and Range',
        tiles: [
          [
            {
              q: m`Find the mode of $4, 7, 4, 9, 2$. What is the **mode**?`, a: m`$4$`, key: '4',
              steps: [m`Count each value. 2: 1, 4: 2, 7: 1, 9: 1`, m`$4$ appears most often (2 times).`]
            },
            {
              q: m`Find the mode of $6, 3, 6, 1, 8, 6$. What is the **mode**?`, a: m`$6$`, key: '6',
              steps: [m`Count each value. 1: 1, 3: 1, 6: 3, 8: 1`, m`$6$ appears most often (3 times).`]
            }
          ],
          [
            {
              q: m`Find the range of $12, 30, 18, 25$. What is the **range**?`, a: m`$18$`, key: '18',
              steps: [m`Greatest: $30$. Least: $12$.`, m`Range $= 30 - 12 = 18$`]
            },
            {
              q: m`Find the range of $45, 61, 52, 39$. What is the **range**?`, a: m`$22$`, key: '22',
              steps: [m`Greatest: $61$. Least: $39$.`, m`Range $= 61 - 39 = 22$`]
            }
          ],
          [
            {
              q: m`Shoe sizes in a group: $2, 5, 3, 5, 2, 5, 7, 3$. What is the **mode**?`, a: m`$5$`, key: '5',
              steps: [m`Count each value. 2: 2, 3: 2, 5: 3, 7: 1`, m`$5$ appears most often (3 times).`]
            },
            {
              q: m`Hours of practice each day: $9, 8, 10, 8, 11, 9, 8$. What is the **mode**?`, a: m`$8$`, key: '8',
              steps: [m`Count each value. 8: 3, 9: 2, 10: 1, 11: 1`, m`$8$ appears most often (3 times).`]
            }
          ],
          [
            {
              q: m`Morning temperatures (°F) were $-5, 9, 2, -1, 6$. What is the **range**?`, a: m`$14$°F`, key: '14',
              steps: [m`Greatest: $9$. Least: $-5$.`, m`Range $= 9 - (-5) = 14$`]
            },
            {
              q: m`Morning temperatures (°F) were $-7, 3, 0, 5, -2$. What is the **range**?`, a: m`$12$°F`, key: '12',
              steps: [m`Greatest: $5$. Least: $-7$.`, m`Range $= 5 - (-7) = 12$`]
            }
          ],
          [
            {
              q: m`A data set has a range of 20. Its least value is 14. What is its greatest value?`, a: m`$34$`, key: '34',
              steps: [m`Range $=$ greatest $-$ least, so greatest $=$ least $+$ range.`, m`$14 + 20 = 34$`]
            },
            {
              q: m`A data set has a range of 35. Its greatest value is 82. What is its least value?`, a: m`$47$`, key: '47',
              steps: [m`Range $=$ greatest $-$ least, so least $=$ greatest $-$ range.`, m`$82 - 35 = 47$`]
            }
          ]
        ]
      },
      /* ------------------------------------------------------------------ */
      {
        name: 'Frequency',
        tiles: [
          [
            {
              q: m`Ages: $12, 15, 11, 18, 14, 13, 19, 16$. How many are in the interval 15–19?`, a: m`$4$`, key: '4',
              steps: [m`Values from 15 to 19: $15, 18, 19, 16$`, m`That is 4 values.`]
            },
            {
              q: m`Scores: $23, 31, 27, 35, 38, 22, 30$. How many are in the interval 20–29?`, a: m`$3$`, key: '3',
              steps: [m`Values from 20 to 29: $23, 27, 22$`, m`That is 3 values.`]
            }
          ],
          [
            {
              q: m`A frequency table shows 0–9: 4, 10–19: 7, 20–29: 5, 30–39: 2. How many values are there in all?`, a: m`$18$`, key: '18',
              steps: [m`Add all the frequencies.`, m`$4 + 7 + 5 + 2 = 18$`]
            },
            {
              q: m`A histogram has bars of height 3, 8, 6, 4, and 1. How many values are there in all?`, a: m`$22$`, key: '22',
              steps: [m`Add all the bar heights.`, m`$3 + 8 + 6 + 4 + 1 = 22$`]
            }
          ],
          [
            {
              q: m`A frequency table shows 0–9: 5, 10–19: 9, 20–29: 4, 30–39: 2. How many values are **at least** 10?`, a: m`$15$`, key: '15',
              steps: [m`At least 10: the 10–19, 20–29, and 30–39 rows.`, m`$9 + 4 + 2 = 15$`]
            },
            {
              q: m`A frequency table of scores shows 50–59: 2, 60–69: 6, 70–79: 10, 80–89: 7. How many scores are **less than** 70?`, a: m`$8$`, key: '8',
              steps: [m`Less than 70: the 50–59 and 60–69 rows.`, m`$2 + 6 = 8$`]
            }
          ],
          [
            {
              q: m`A frequency table shows 0–9: 3, 10–19: 8, 20–29: 6, 30–39: 3. What percent of the values are in 10–19?`, a: m`$40\%$`, key: '40',
              steps: [m`Total: $3 + 8 + 6 + 3 = 20$`, m`$\frac{8}{20} = \frac{40}{100} = 40\%$`]
            },
            {
              q: m`A histogram has bars 0–4: 6, 5–9: 10, 10–14: 5, 15–19: 4. What percent of the values are in 0–4?`, a: m`$24\%$`, key: '24',
              steps: [m`Total: $6 + 10 + 5 + 4 = 25$`, m`$\frac{6}{25} = \frac{24}{100} = 24\%$`]
            }
          ],
          [
            {
              q: m`Data: $41, 57, 63, 48, 52, 66, 59, 44, 70, 55$. What percent of the values are in the interval 50–59?`, a: m`$40\%$`, key: '40',
              steps: [m`Values from 50 to 59: $57, 52, 59, 55$, so 4 values.`, m`There are 10 values in all.`, m`$\frac{4}{10} = 40\%$`]
            },
            {
              q: m`Data: $18, 25, 33, 21, 29, 37, 24, 15$. What percent of the values are in the interval 20–29?`, a: m`$50\%$`, key: '50',
              steps: [m`Values from 20 to 29: $25, 21, 29, 24$, so 4 values.`, m`There are 8 values in all.`, m`$\frac{4}{8} = 50\%$`]
            }
          ]
        ]
      },
      /* ------------------------------------------------------------------ */
      {
        name: 'Quartiles',
        tiles: [
          [
            {
              q: m`A box plot has minimum 5, Q1 9, median 12, Q3 16, and maximum 20. What value is at the line inside the box?`, a: m`$12$`, key: '12',
              steps: [m`The line inside the box marks the median.`, m`Median $= 12$`]
            },
            {
              q: m`A box plot has minimum 10, Q1 15, median 22, Q3 30, and maximum 34. What value is at the left edge of the box?`, a: m`$15$`, key: '15',
              steps: [m`The box goes from Q1 to Q3, so its left edge is Q1.`, m`Q1 $= 15$`]
            }
          ],
          [
            {
              q: m`Data: $2, 4, 5, 7, 9, 10, 12$. What is the **first quartile** (Q1)?`, a: m`$4$`, key: '4',
              steps: [m`Order: $2, 4, 5, 7, 9, 10, 12$ (the median, $7$, is left out of the halves)`, m`Lower half: $2, 4, 5$`, m`Q1 $= 4$`]
            },
            {
              q: m`Data: $11, 13, 14, 16, 18, 21, 25$. What is the **third quartile** (Q3)?`, a: m`$21$`, key: '21',
              steps: [m`Order: $11, 13, 14, 16, 18, 21, 25$ (the median, $16$, is left out of the halves)`, m`Upper half: $18, 21, 25$`, m`Q3 $= 21$`]
            }
          ],
          [
            {
              q: m`Data: $3, 5, 6, 8, 10, 11, 13, 14$. What is the **first quartile** (Q1)?`, a: m`$5.5$`, key: '5.5',
              steps: [m`Order: $3, 5, 6, 8, 10, 11, 13, 14$`, m`Lower half: $3, 5, 6, 8$`, m`Q1 $= \frac{5 + 6}{2} = 5.5$`]
            },
            {
              q: m`Data: $20, 22, 25, 27, 30, 32, 35, 39$. What is the **third quartile** (Q3)?`, a: m`$33.5$`, key: '33.5',
              steps: [m`Order: $20, 22, 25, 27, 30, 32, 35, 39$`, m`Upper half: $30, 32, 35, 39$`, m`Q3 $= \frac{32 + 35}{2} = 33.5$`]
            }
          ],
          [
            {
              q: m`Data: $12, 15, 17, 20, 22, 26, 28, 31, 35$. What is the **third quartile** (Q3)?`, a: m`$29.5$`, key: '29.5',
              steps: [m`Order: $12, 15, 17, 20, 22, 26, 28, 31, 35$ (the median, $22$, is left out of the halves)`, m`Upper half: $26, 28, 31, 35$`, m`Q3 $= \frac{28 + 31}{2} = 29.5$`]
            },
            {
              q: m`Data: $40, 44, 47, 50, 53, 58, 61, 65, 70$. What is the **first quartile** (Q1)?`, a: m`$45.5$`, key: '45.5',
              steps: [m`Order: $40, 44, 47, 50, 53, 58, 61, 65, 70$ (the median, $53$, is left out of the halves)`, m`Lower half: $40, 44, 47, 50$`, m`Q1 $= \frac{44 + 47}{2} = 45.5$`]
            }
          ],
          [
            {
              q: m`Data: $18, 7, 25, 12, 30, 9, 21, 15, 27, 10$. What is the **first quartile** (Q1)?`, a: m`$10$`, key: '10',
              steps: [m`Order: $7, 9, 10, 12, 15, 18, 21, 25, 27, 30$`, m`Lower half: $7, 9, 10, 12, 15$`, m`Q1 $= 10$`]
            },
            {
              q: m`Data: $34, 50, 41, 28, 46, 39, 55, 31, 44, 37$. What is the **third quartile** (Q3)?`, a: m`$46$`, key: '46',
              steps: [m`Order: $28, 31, 34, 37, 39, 41, 44, 46, 50, 55$`, m`Upper half: $41, 44, 46, 50, 55$`, m`Q3 $= 46$`]
            }
          ]
        ]
      },
      /* ------------------------------------------------------------------ */
      {
        name: 'Missing Values',
        tiles: [
          [
            {
              q: m`The mean of 3 numbers is 10. What is their sum?`, a: m`$30$`, key: '30',
              steps: [m`Sum $=$ mean $\times$ number of values`, m`$10 \times 3 = 30$`]
            },
            {
              q: m`The mean of 4 numbers is 6. What is their sum?`, a: m`$24$`, key: '24',
              steps: [m`Sum $=$ mean $\times$ number of values`, m`$6 \times 4 = 24$`]
            }
          ],
          [
            {
              q: m`The mean of $5, 7$, and $x$ is 8. What is $x$?`, a: m`$x = 12$`, key: '12',
              steps: [m`Sum needed: $8 \times 3 = 24$`, m`$x = 24 - 5 - 7 = 12$`]
            },
            {
              q: m`The mean of $10, 14$, and $x$ is 13. What is $x$?`, a: m`$x = 15$`, key: '15',
              steps: [m`Sum needed: $13 \times 3 = 39$`, m`$x = 39 - 10 - 14 = 15$`]
            }
          ],
          [
            {
              q: m`The mean of 4 quiz scores is 80. Three scores are 75, 82, and 79. What is the fourth score?`, a: m`$84$`, key: '84',
              steps: [m`Sum of all 4: $80 \times 4 = 320$`, m`Sum of three: $75 + 82 + 79 = 236$`, m`Fourth: $320 - 236 = 84$`]
            },
            {
              q: m`The mean of 4 numbers is 15. Three of them are 12, 18, and 11. What is the fourth number?`, a: m`$19$`, key: '19',
              steps: [m`Sum of all 4: $15 \times 4 = 60$`, m`Sum of three: $12 + 18 + 11 = 41$`, m`Fourth: $60 - 41 = 19$`]
            }
          ],
          [
            {
              q: m`Kim\'s mean on 5 tests is 84. What score does she need on the 6th test to make her mean 85?`, a: m`$90$`, key: '90',
              steps: [m`Sum now: $84 \times 5 = 420$`, m`Sum needed: $85 \times 6 = 510$`, m`Score needed: $510 - 420 = 90$`]
            },
            {
              q: m`A team\'s mean is 20 points in 4 games. How many points does it need in game 5 to make the mean 22?`, a: m`$30$ points`, key: '30',
              steps: [m`Sum now: $20 \times 4 = 80$`, m`Sum needed: $22 \times 5 = 110$`, m`Points needed: $110 - 80 = 30$`]
            }
          ],
          [
            {
              q: m`The data $8, 10, 12$ have a mean of 10. What value must be added to make the mean 12?`, a: m`$18$`, key: '18',
              steps: [m`New sum needed: $12 \times 4 = 48$`, m`Sum now: $8 + 10 + 12 = 30$`, m`Value to add: $48 - 30 = 18$`]
            },
            {
              q: m`The data $15, 20, 25$ have a mean of 20. What value must be added to make the mean 18?`, a: m`$12$`, key: '12',
              steps: [m`New sum needed: $18 \times 4 = 72$`, m`Sum now: $15 + 20 + 25 = 60$`, m`Value to add: $72 - 60 = 12$`]
            }
          ]
        ]
      }
    ],

    finals: [
      {
        category: 'Quartiles',
        q: m`Find the five-number summary of $12, 15, 9, 20, 14, 18, 11, 17$. What is the third quartile (Q3)?`,
        a: m`Q3 $= 17.5$ (summary: $9, 11.5, 14.5, 17.5, 20$)`,
        key: '17.5',
        steps: [
          m`Order: $9, 11, 12, 14, 15, 17, 18, 20$. Minimum 9, maximum 20.`,
          m`Median: $\frac{14 + 15}{2} = 14.5$`,
          m`Lower half: $9, 11, 12, 14$, so Q1 $= \frac{11 + 12}{2} = 11.5$`,
          m`Upper half: $15, 17, 18, 20$, so Q3 $= \frac{17 + 18}{2} = 17.5$`
        ]
      },
      {
        category: 'Mean',
        q: m`The mean of 6 numbers is 15. The number 30 is removed. What is the mean of the 5 numbers that are left?`,
        a: m`$12$`,
        key: '12',
        steps: [
          m`Sum of 6 numbers: $15 \times 6 = 90$`,
          m`Remove 30: $90 - 30 = 60$`,
          m`New mean: $60 \div 5 = 12$`
        ]
      },
      {
        category: 'Frequency',
        q: m`A histogram of ages shows 10–14: 6 people, 15–19: 9, 20–24: 3, 25–29: 2. What percent of the people are 15 or older?`,
        a: m`$70\%$`,
        key: '70',
        steps: [
          m`Total: $6 + 9 + 3 + 2 = 20$ people`,
          m`15 or older: $9 + 3 + 2 = 14$ people`,
          m`$\frac{14}{20} = \frac{70}{100} = 70\%$`
        ]
      }
    ]
  });
})();
