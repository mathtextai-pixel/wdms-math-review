/*
 * Grade 6 · Topic 6 Mid-Topic Jeopardy — Understand and Use Percent
 *
 * These questions are new: none come from the quiz or the study review (Lessons 6-1 to 6-3).
 *
 * Six categories, five point values, and TWO questions for every tile.
 * Each new game picks one of the two, so the board changes from game to game.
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
    id: 'g6-topic6-mid',
    grade: 6,
    title: 'Topic 6 Mid-Topic Jeopardy',
    subtitle: 'Understand and Use Percent',
    values: [100, 200, 300, 400, 500],

    categories: [
      /* ------------------------------------------------------------------ */
      {
        name: 'Percent Meaning',
        tiles: [
          [
            {
              q: m`A grid has 100 squares. 23 are shaded. What percent is shaded?`, a: m`$23\%$`, key: '23',
              steps: [m`23 out of 100 squares are shaded.`, m`Out of 100 means percent: $23\%$`]
            },
            {
              q: m`A percent compares a number to what number?`, a: m`$100$`, key: '100',
              steps: [m`"Percent" means "per hundred."`, m`So a percent compares a number to $100$.`]
            }
          ],
          [
            {
              q: m`Write 9 out of 100 as a percent.`, a: m`$9\%$`, key: '9',
              steps: [m`$\frac{9}{100}$`, m`Out of 100 is a percent: $9\%$`]
            },
            {
              q: m`A whole grid is shaded: 100 out of 100 squares. What percent is that?`, a: m`$100\%$`, key: '100',
              steps: [m`$\frac{100}{100}$ is 1 whole.`, m`One whole is $100\%$.`]
            }
          ],
          [
            {
              q: m`A strip has 10 equal parts. 3 are shaded. What percent is shaded?`, a: m`$30\%$`, key: '30',
              steps: [m`$\frac{3}{10} = \frac{30}{100}$`, m`$= 30\%$`]
            },
            {
              q: m`A strip has 4 equal parts. 1 is shaded. What percent is shaded?`, a: m`$25\%$`, key: '25',
              steps: [m`$\frac{1}{4} = \frac{25}{100}$`, m`$= 25\%$`]
            }
          ],
          [
            {
              q: m`On a 100-square grid, 58 squares are **not** shaded. What percent is shaded?`, a: m`$42\%$`, key: '42',
              steps: [m`Shaded: $100 - 58 = 42$ squares`, m`$\frac{42}{100} = 42\%$`]
            },
            {
              q: m`71% of a grid is shaded. What percent is **not** shaded?`, a: m`$29\%$`, key: '29',
              steps: [m`The whole grid is $100\%$.`, m`$100\% - 71\% = 29\%$`]
            }
          ],
          [
            {
              q: m`A grid has 50 squares. 19 are shaded. What percent is shaded?`, a: m`$38\%$`, key: '38',
              steps: [m`$\frac{19}{50}$: multiply top and bottom by 2.`, m`$\frac{38}{100} = 38\%$`]
            },
            {
              q: m`A grid has 25 squares. 11 are shaded. What percent is shaded?`, a: m`$44\%$`, key: '44',
              steps: [m`$\frac{11}{25}$: multiply top and bottom by 4.`, m`$\frac{44}{100} = 44\%$`]
            }
          ]
        ]
      },
      /* ------------------------------------------------------------------ */
      {
        name: 'Fractions to Percents',
        tiles: [
          [
            {
              q: m`Write $\frac{1}{2}$ as a percent.`, a: m`$50\%$`, key: '50',
              steps: [m`$\frac{1}{2} = \frac{50}{100}$`, m`$= 50\%$`]
            },
            {
              q: m`Write $\frac{1}{4}$ as a percent.`, a: m`$25\%$`, key: '25',
              steps: [m`$\frac{1}{4} = \frac{25}{100}$`, m`$= 25\%$`]
            }
          ],
          [
            {
              q: m`Write $\frac{7}{10}$ as a percent.`, a: m`$70\%$`, key: '70',
              steps: [m`Multiply top and bottom by 10: $\frac{70}{100}$`, m`$= 70\%$`]
            },
            {
              q: m`Write $\frac{3}{20}$ as a percent.`, a: m`$15\%$`, key: '15',
              steps: [m`Multiply top and bottom by 5: $\frac{15}{100}$`, m`$= 15\%$`]
            }
          ],
          [
            {
              q: m`Write $\frac{11}{25}$ as a percent.`, a: m`$44\%$`, key: '44',
              steps: [m`Multiply top and bottom by 4: $\frac{44}{100}$`, m`$= 44\%$`]
            },
            {
              q: m`Write $\frac{23}{50}$ as a percent.`, a: m`$46\%$`, key: '46',
              steps: [m`Multiply top and bottom by 2: $\frac{46}{100}$`, m`$= 46\%$`]
            }
          ],
          [
            {
              q: m`Write $\frac{1}{8}$ as a percent.`, a: m`$12.5\%$`, key: '12.5',
              steps: [m`$1 \div 8 = 0.125$`, m`$0.125 \times 100 = 12.5$, so $12.5\%$`]
            },
            {
              q: m`Write $\frac{3}{40}$ as a percent.`, a: m`$7.5\%$`, key: '7.5',
              steps: [m`$3 \div 40 = 0.075$`, m`$0.075 \times 100 = 7.5$, so $7.5\%$`]
            }
          ],
          [
            {
              q: m`Write $\frac{13}{4}$ as a percent.`, a: m`$325\%$`, key: '325',
              steps: [m`Multiply top and bottom by 25: $\frac{325}{100}$`, m`$= 325\%$ (more than 1 whole, so more than $100\%$)`]
            },
            {
              q: m`Write $\frac{19}{10}$ as a percent.`, a: m`$190\%$`, key: '190',
              steps: [m`Multiply top and bottom by 10: $\frac{190}{100}$`, m`$= 190\%$ (more than 1 whole, so more than $100\%$)`]
            }
          ]
        ]
      },
      /* ------------------------------------------------------------------ */
      {
        name: 'Decimals and Percents',
        tiles: [
          [
            {
              q: m`Write $0.62$ as a percent.`, a: m`$62\%$`, key: '62',
              steps: [m`$0.62 = \frac{62}{100}$`, m`$= 62\%$`]
            },
            {
              q: m`Write $0.09$ as a percent.`, a: m`$9\%$`, key: '9',
              steps: [m`$0.09 = \frac{9}{100}$`, m`$= 9\%$`]
            }
          ],
          [
            {
              q: m`Write $31\%$ as a decimal.`, a: m`$0.31$`, key: '0.31',
              steps: [m`$31\% = \frac{31}{100}$`, m`$= 0.31$`]
            },
            {
              q: m`Write $7\%$ as a decimal.`, a: m`$0.07$`, key: '0.07',
              steps: [m`$7\% = \frac{7}{100}$`, m`$= 0.07$ (7 hundredths)`]
            }
          ],
          [
            {
              q: m`Write $0.3$ as a percent.`, a: m`$30\%$`, key: '30',
              steps: [m`$0.3 = 0.30 = \frac{30}{100}$`, m`$= 30\%$`]
            },
            {
              q: m`Write $0.705$ as a percent.`, a: m`$70.5\%$`, key: '70.5',
              steps: [m`Multiply by 100: move the decimal point 2 places right.`, m`$0.705 \times 100 = 70.5$, so $70.5\%$`]
            }
          ],
          [
            {
              q: m`Write $12.5\%$ as a decimal.`, a: m`$0.125$`, key: '0.125',
              steps: [m`Divide by 100: move the decimal point 2 places left.`, m`$12.5 \div 100 = 0.125$`]
            },
            {
              q: m`Write $2.5\%$ as a decimal.`, a: m`$0.025$`, key: '0.025',
              steps: [m`Divide by 100: move the decimal point 2 places left.`, m`$2.5 \div 100 = 0.025$`]
            }
          ],
          [
            {
              q: m`Write $1.08$ as a percent.`, a: m`$108\%$`, key: '108',
              steps: [m`Multiply by 100: $1.08 \times 100 = 108$`, m`So $108\%$ (more than 1, so more than $100\%$)`]
            },
            {
              q: m`Write $3.5$ as a percent.`, a: m`$350\%$`, key: '350',
              steps: [m`Multiply by 100: $3.5 \times 100 = 350$`, m`So $350\%$ (more than 1, so more than $100\%$)`]
            }
          ]
        ]
      },
      /* ------------------------------------------------------------------ */
      {
        name: 'Big and Tiny Percents',
        tiles: [
          [
            {
              q: m`Write $200\%$ as a whole number.`, a: m`$2$`, key: '2',
              steps: [m`$200\% = \frac{200}{100}$`, m`$= 2$`]
            },
            {
              q: m`Write $300\%$ as a whole number.`, a: m`$3$`, key: '3',
              steps: [m`$300\% = \frac{300}{100}$`, m`$= 3$`]
            }
          ],
          [
            {
              q: m`Write $175\%$ as a decimal.`, a: m`$1.75$`, key: '1.75',
              steps: [m`Divide by 100: $175 \div 100$`, m`$= 1.75$`]
            },
            {
              q: m`Write $0.6\%$ as a decimal.`, a: m`$0.006$`, key: '0.006',
              steps: [m`Divide by 100: move the decimal point 2 places left.`, m`$0.6 \div 100 = 0.006$`]
            }
          ],
          [
            {
              q: m`Write $0.25\%$ as a fraction in simplest form.`, a: m`$\frac{1}{400}$`, key: '0.0025',
              steps: [m`$0.25\% = \frac{0.25}{100} = \frac{25}{10{,}000}$`, m`Divide top and bottom by 25: $\frac{1}{400}$`]
            },
            {
              q: m`Write $260\%$ as a mixed number in simplest form.`, a: m`$2\frac{3}{5}$`, key: '2.6',
              steps: [m`$260\% = \frac{260}{100} = 2\frac{60}{100}$`, m`$\frac{60}{100} = \frac{3}{5}$, so $2\frac{3}{5}$`]
            }
          ],
          [
            {
              q: m`Write $\frac{3}{400}$ as a percent.`, a: m`$0.75\%$`, key: '0.75',
              steps: [m`Divide top and bottom by 4: $\frac{0.75}{100}$`, m`$= 0.75\%$ (less than $1\%$)`]
            },
            {
              q: m`Write $\frac{1}{500}$ as a percent.`, a: m`$0.2\%$`, key: '0.2',
              steps: [m`Divide top and bottom by 5: $\frac{0.2}{100}$`, m`$= 0.2\%$ (less than $1\%$)`]
            }
          ],
          [
            {
              q: m`Write $5\frac{1}{4}$ as a percent.`, a: m`$525\%$`, key: '525',
              steps: [m`$5 = 500\%$ and $\frac{1}{4} = 25\%$`, m`$500\% + 25\% = 525\%$`]
            },
            {
              q: m`Write $0.0035$ as a percent.`, a: m`$0.35\%$`, key: '0.35',
              steps: [m`Multiply by 100: move the decimal point 2 places right.`, m`$0.0035 \times 100 = 0.35$, so $0.35\%$`]
            }
          ]
        ]
      },
      /* ------------------------------------------------------------------ */
      {
        name: 'Percent of a Group',
        tiles: [
          [
            {
              q: m`Of 50 students, 27 ride the bus. What percent ride the bus?`, a: m`$54\%$`, key: '54',
              steps: [m`$\frac{27}{50} = \frac{54}{100}$`, m`$= 54\%$`]
            },
            {
              q: m`Of 10 dogs at a park, 7 are brown. What percent are brown?`, a: m`$70\%$`, key: '70',
              steps: [m`$\frac{7}{10} = \frac{70}{100}$`, m`$= 70\%$`]
            }
          ],
          [
            {
              q: m`Rae took 20 shots and made 15. What percent did she make?`, a: m`$75\%$`, key: '75',
              steps: [m`$\frac{15}{20} = \frac{3}{4}$`, m`$\frac{3}{4} = \frac{75}{100} = 75\%$`]
            },
            {
              q: m`4 of the 5 starters on a team are sixth graders. What percent are sixth graders?`, a: m`$80\%$`, key: '80',
              steps: [m`$\frac{4}{5} = \frac{80}{100}$`, m`$= 80\%$`]
            }
          ],
          [
            {
              q: m`12 of the 30 kids in a club play chess. What percent do **not** play chess?`, a: m`$60\%$`, key: '60',
              steps: [m`Not chess: $30 - 12 = 18$`, m`$\frac{18}{30} = \frac{6}{10} = 60\%$`]
            },
            {
              q: m`6 of the 25 cars in a lot are red. What percent are **not** red?`, a: m`$76\%$`, key: '76',
              steps: [m`Not red: $25 - 6 = 19$`, m`$\frac{19}{25} = \frac{76}{100} = 76\%$`]
            }
          ],
          [
            {
              q: m`Ben got 34 of 40 questions right. What percent did he get right?`, a: m`$85\%$`, key: '85',
              steps: [m`$\frac{34}{40} = \frac{17}{20}$`, m`$\frac{17}{20} = \frac{85}{100} = 85\%$`]
            },
            {
              q: m`A theater has 200 tickets and sold 150. What percent are **unsold**?`, a: m`$25\%$`, key: '25',
              steps: [m`Unsold: $200 - 150 = 50$`, m`$\frac{50}{200} = \frac{25}{100} = 25\%$`]
            }
          ],
          [
            {
              q: m`A class has 32 students. 8 are absent. What percent are **present**?`, a: m`$75\%$`, key: '75',
              steps: [m`Present: $32 - 8 = 24$`, m`$\frac{24}{32} = \frac{3}{4}$`, m`$\frac{3}{4} = 75\%$`]
            },
            {
              q: m`Lin planted 48 seeds and 42 sprouted. What percent sprouted?`, a: m`$87.5\%$`, key: '87.5',
              steps: [m`$\frac{42}{48} = \frac{7}{8}$`, m`$7 \div 8 = 0.875$`, m`$0.875 = 87.5\%$`]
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
              q: m`10% of a number is 4. What is the number?`, a: m`$40$`, key: '40',
              steps: [m`$100\% = 10 \times 10\%$`, m`$10 \times 4 = 40$`]
            },
            {
              q: m`50% of a number is 15. What is the number?`, a: m`$30$`, key: '30',
              steps: [m`50% is half, so the whole is 2 times as much.`, m`$2 \times 15 = 30$`]
            }
          ],
          [
            {
              q: m`25% of a number is 8. What is the number?`, a: m`$32$`, key: '32',
              steps: [m`25% is one fourth, so the whole is 4 times as much.`, m`$4 \times 8 = 32$`]
            },
            {
              q: m`20% of a number is 11. What is the number?`, a: m`$55$`, key: '55',
              steps: [m`20% is one fifth, so the whole is 5 times as much.`, m`$5 \times 11 = 55$`]
            }
          ],
          [
            {
              q: m`1% of a number is 3. What is the number?`, a: m`$300$`, key: '300',
              steps: [m`$100\% = 100 \times 1\%$`, m`$100 \times 3 = 300$`]
            },
            {
              q: m`5% of a number is 9. What is the number?`, a: m`$180$`, key: '180',
              steps: [m`$100\% = 20 \times 5\%$`, m`$20 \times 9 = 180$`]
            }
          ],
          [
            {
              q: m`60% of a number is 24. What is the number?`, a: m`$40$`, key: '40',
              steps: [m`10% is $24 \div 6 = 4$.`, m`100% is $4 \times 10 = 40$.`]
            },
            {
              q: m`75% of a number is 30. What is the number?`, a: m`$40$`, key: '40',
              steps: [m`25% is $30 \div 3 = 10$.`, m`100% is $10 \times 4 = 40$.`]
            }
          ],
          [
            {
              q: m`14 students in a class have a sister. That is 35% of the class. How many students are in the class?`, a: m`$40$ students`, key: '40',
              steps: [m`5% is $14 \div 7 = 2$ students.`, m`100% is $2 \times 20 = 40$ students.`]
            },
            {
              q: m`Ivy spent \$12 on lunch. That is 15% of her savings. How much is her savings?`, a: m`\$80`, key: '80',
              steps: [m`5% is $\$12 \div 3 = \$4$.`, m`100% is $\$4 \times 20 = \$80$.`]
            }
          ]
        ]
      }
    ],

    finals: [
      {
        category: 'Percent of a Group',
        q: m`Mia answered 45 of 60 questions correctly. What percent did she get **wrong**?`,
        a: m`$25\%$`,
        key: '25',
        steps: [
          m`Wrong: $60 - 45 = 15$`,
          m`$\frac{15}{60} = \frac{1}{4}$`,
          m`$\frac{1}{4} = \frac{25}{100} = 25\%$`
        ]
      },
      {
        category: 'Big and Tiny Percents',
        q: m`Write $0.4\%$ as a decimal **and** as a fraction in simplest form.`,
        a: m`$0.004$ and $\frac{1}{250}$`,
        key: '0.004',
        steps: [
          m`$0.4\% = 0.4 \div 100 = 0.004$`,
          m`$0.004 = \frac{4}{1{,}000}$`,
          m`Divide top and bottom by 4: $\frac{1}{250}$`
        ]
      },
      {
        category: 'Find the Whole',
        q: m`A store sold 27 hats on Saturday. That was 45% of the hats it had. How many hats did it have before Saturday?`,
        a: m`$60$ hats`,
        key: '60',
        steps: [
          m`45% is 27 hats, and $45\% = 9 \times 5\%$.`,
          m`5% is $27 \div 9 = 3$ hats.`,
          m`100% is $3 \times 20 = 60$ hats.`
        ]
      }
    ]
  });
})();
