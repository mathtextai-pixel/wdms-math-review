/*
 * Grade 6 · Topic 6 Test Jeopardy — Understand and Use Percent
 *
 * These questions are new: none come from the test, the study reviews, or the Mid-Topic game.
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
    id: 'g6-topic6',
    grade: 6,
    title: 'Topic 6 Test Jeopardy',
    subtitle: 'Understand and Use Percent',
    values: [100, 200, 300, 400, 500],

    categories: [
      /* ------------------------------------------------------------------ */
      {
        name: 'Percent of a Number',
        tiles: [
          [
            {
              q: m`What is 50% of 64?`, a: m`$32$`, key: '32',
              steps: [m`$50\% = \frac{1}{2}$`, m`$\frac{1}{2} \times 64 = 32$`]
            },
            {
              q: m`What is 10% of 90?`, a: m`$9$`, key: '9',
              steps: [m`$10\% = \frac{1}{10}$`, m`$90 \div 10 = 9$`]
            }
          ],
          [
            {
              q: m`What is 25% of 36?`, a: m`$9$`, key: '9',
              steps: [m`$25\% = \frac{1}{4}$`, m`$36 \div 4 = 9$`]
            },
            {
              q: m`What is 20% of 35?`, a: m`$7$`, key: '7',
              steps: [m`$20\% = \frac{1}{5}$`, m`$35 \div 5 = 7$`]
            }
          ],
          [
            {
              q: m`What is 30% of 70?`, a: m`$21$`, key: '21',
              steps: [m`10% of 70 is 7.`, m`30% is $3 \times 7 = 21$.`]
            },
            {
              q: m`What is 60% of 45?`, a: m`$27$`, key: '27',
              steps: [m`10% of 45 is 4.5.`, m`60% is $6 \times 4.5 = 27$.`]
            }
          ],
          [
            {
              q: m`What is 0.2% of 300?`, a: m`$0.6$`, key: '0.6',
              steps: [m`$0.2\% = 0.002$`, m`$0.002 \times 300 = 0.6$`]
            },
            {
              q: m`What is 175% of 20?`, a: m`$35$`, key: '35',
              steps: [m`$175\% = 1.75$`, m`$1.75 \times 20 = 35$`]
            }
          ],
          [
            {
              q: m`What is 0.7% of 900?`, a: m`$6.3$`, key: '6.3',
              steps: [m`1% of 900 is 9.`, m`0.7% is $0.7 \times 9 = 6.3$.`]
            },
            {
              q: m`What is 225% of 48?`, a: m`$108$`, key: '108',
              steps: [m`200% of 48 is 96. 25% of 48 is 12.`, m`$96 + 12 = 108$`]
            }
          ]
        ]
      },
      /* ------------------------------------------------------------------ */
      {
        name: 'Estimate It',
        tiles: [
          [
            {
              q: m`Estimate 49% of 62.`, a: m`about $30$`, key: '30',
              steps: [m`$49\% \approx 50\%$ and $62 \approx 60$`, m`$\frac{1}{2} \times 60 = 30$`]
            },
            {
              q: m`Estimate 10% of 397.`, a: m`about $40$`, key: '40',
              steps: [m`$397 \approx 400$`, m`$\frac{1}{10} \times 400 = 40$`]
            }
          ],
          [
            {
              q: m`Estimate 26% of 119.`, a: m`about $30$`, key: '30',
              steps: [m`$26\% \approx 25\%$ and $119 \approx 120$`, m`$\frac{1}{4} \times 120 = 30$`]
            },
            {
              q: m`Estimate 21% of 248.`, a: m`about $50$`, key: '50',
              steps: [m`$21\% \approx 20\%$ and $248 \approx 250$`, m`$\frac{1}{5} \times 250 = 50$`]
            }
          ],
          [
            {
              q: m`Estimate 33% of 89.`, a: m`about $30$`, key: '30',
              steps: [m`$33\% \approx \frac{1}{3}$ and $89 \approx 90$`, m`$\frac{1}{3} \times 90 = 30$`]
            },
            {
              q: m`Estimate 66% of 301.`, a: m`about $200$`, key: '200',
              steps: [m`$66\% \approx \frac{2}{3}$ and $301 \approx 300$`, m`$\frac{2}{3} \times 300 = 200$`]
            }
          ],
          [
            {
              q: m`Estimate 9% of 703.`, a: m`about $70$`, key: '70',
              steps: [m`$9\% \approx 10\%$ and $703 \approx 700$`, m`$\frac{1}{10} \times 700 = 70$`]
            },
            {
              q: m`Estimate 76% of 39.`, a: m`about $30$`, key: '30',
              steps: [m`$76\% \approx 75\% = \frac{3}{4}$ and $39 \approx 40$`, m`$\frac{3}{4} \times 40 = 30$`]
            }
          ],
          [
            {
              q: m`A meal costs \$41.85. Estimate a 19% tip.`, a: m`about \$8`, key: '8',
              steps: [m`$19\% \approx 20\%$ and $\$41.85 \approx \$40$`, m`$\frac{1}{5} \times 40 = 8$`]
            },
            {
              q: m`Estimate 48% of 1,195.`, a: m`about $600$`, key: '600',
              steps: [m`$48\% \approx 50\%$ and $1{,}195 \approx 1{,}200$`, m`$\frac{1}{2} \times 1{,}200 = 600$`]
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
              q: m`50% of a number is 13. What is the number?`, a: m`$26$`, key: '26',
              steps: [m`50% is half.`, m`$2 \times 13 = 26$`]
            },
            {
              q: m`10% of a number is 7. What is the number?`, a: m`$70$`, key: '70',
              steps: [m`$100\% = 10 \times 10\%$`, m`$10 \times 7 = 70$`]
            }
          ],
          [
            {
              q: m`20% of a number is 6. What is the number?`, a: m`$30$`, key: '30',
              steps: [m`$100\% = 5 \times 20\%$`, m`$5 \times 6 = 30$`]
            },
            {
              q: m`25% of a number is 12. What is the number?`, a: m`$48$`, key: '48',
              steps: [m`$100\% = 4 \times 25\%$`, m`$4 \times 12 = 48$`]
            }
          ],
          [
            {
              q: m`80% of a number is 40. What is the number?`, a: m`$50$`, key: '50',
              steps: [m`10% is $40 \div 8 = 5$.`, m`100% is $5 \times 10 = 50$.`]
            },
            {
              q: m`30% of a number is 21. What is the number?`, a: m`$70$`, key: '70',
              steps: [m`10% is $21 \div 3 = 7$.`, m`100% is $7 \times 10 = 70$.`]
            }
          ],
          [
            {
              q: m`4% of a number is 6. What is the number?`, a: m`$150$`, key: '150',
              steps: [m`1% is $6 \div 4 = 1.5$.`, m`100% is $1.5 \times 100 = 150$.`]
            },
            {
              q: m`120% of a number is 54. What is the number?`, a: m`$45$`, key: '45',
              steps: [m`10% is $54 \div 12 = 4.5$.`, m`100% is $4.5 \times 10 = 45$.`]
            }
          ],
          [
            {
              q: m`2.5% of a number is 2. What is the number?`, a: m`$80$`, key: '80',
              steps: [m`$100\% = 40 \times 2.5\%$`, m`$40 \times 2 = 80$`]
            },
            {
              q: m`The sales tax on a lamp is \$2.10. The tax rate is 7%. What is the price of the lamp?`, a: m`\$30`, key: '30',
              steps: [m`1% is $\$2.10 \div 7 = \$0.30$.`, m`100% is $\$0.30 \times 100 = \$30$.`]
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
              q: m`9 is what percent of 10?`, a: m`$90\%$`, key: '90',
              steps: [m`$\frac{9}{10} = \frac{90}{100}$`, m`$= 90\%$`]
            },
            {
              q: m`1 is what percent of 4?`, a: m`$25\%$`, key: '25',
              steps: [m`$\frac{1}{4} = \frac{25}{100}$`, m`$= 25\%$`]
            }
          ],
          [
            {
              q: m`12 is what percent of 50?`, a: m`$24\%$`, key: '24',
              steps: [m`$\frac{12}{50} = \frac{24}{100}$`, m`$= 24\%$`]
            },
            {
              q: m`18 is what percent of 20?`, a: m`$90\%$`, key: '90',
              steps: [m`$\frac{18}{20} = \frac{90}{100}$`, m`$= 90\%$`]
            }
          ],
          [
            {
              q: m`27 is what percent of 60?`, a: m`$45\%$`, key: '45',
              steps: [m`$\frac{27}{60} = \frac{9}{20}$`, m`$\frac{9}{20} = \frac{45}{100} = 45\%$`]
            },
            {
              q: m`36 is what percent of 48?`, a: m`$75\%$`, key: '75',
              steps: [m`$\frac{36}{48} = \frac{3}{4}$`, m`$\frac{3}{4} = 75\%$`]
            }
          ],
          [
            {
              q: m`45 is what percent of 30?`, a: m`$150\%$`, key: '150',
              steps: [m`$\frac{45}{30} = \frac{3}{2} = 1.5$`, m`$1.5 = 150\%$ (45 is more than 30, so more than $100\%$)`]
            },
            {
              q: m`2 is what percent of 400?`, a: m`$0.5\%$`, key: '0.5',
              steps: [m`$\frac{2}{400} = \frac{0.5}{100}$`, m`$= 0.5\%$ (less than $1\%$)`]
            }
          ],
          [
            {
              q: m`7 is what percent of 56?`, a: m`$12.5\%$`, key: '12.5',
              steps: [m`$\frac{7}{56} = \frac{1}{8}$`, m`$1 \div 8 = 0.125 = 12.5\%$`]
            },
            {
              q: m`63 is what percent of 35?`, a: m`$180\%$`, key: '180',
              steps: [m`$\frac{63}{35} = \frac{9}{5}$`, m`$\frac{9}{5} = 1.8 = 180\%$`]
            }
          ]
        ]
      },
      /* ------------------------------------------------------------------ */
      {
        name: 'Sales and Tips',
        tiles: [
          [
            {
              q: m`A cap costs \$18. It is 50% off. What is the sale price?`, a: m`\$9`, key: '9',
              steps: [m`Discount: half of \$18 is \$9.`, m`$\$18 - \$9 = \$9$`]
            },
            {
              q: m`A meal costs \$30. What is a 10% tip?`, a: m`\$3`, key: '3',
              steps: [m`$10\% = \frac{1}{10}$`, m`$\$30 \div 10 = \$3$`]
            }
          ],
          [
            {
              q: m`A ball costs \$25. It is 20% off. What is the sale price?`, a: m`\$20`, key: '20',
              steps: [m`Discount: $\frac{1}{5} \times 25 = \$5$`, m`$\$25 - \$5 = \$20$`]
            },
            {
              q: m`A meal costs \$40. What is a 15% tip?`, a: m`\$6`, key: '6',
              steps: [m`10% is \$4 and 5% is \$2.`, m`$\$4 + \$2 = \$6$`]
            }
          ],
          [
            {
              q: m`A game costs \$50. It is 30% off. What is the sale price?`, a: m`\$35`, key: '35',
              steps: [m`Discount: $0.3 \times 50 = \$15$`, m`$\$50 - \$15 = \$35$`]
            },
            {
              q: m`A meal costs \$50. What is an 18% tip?`, a: m`\$9`, key: '9',
              steps: [m`$0.18 \times 50$`, m`$= \$9$`]
            }
          ],
          [
            {
              q: m`A watch costs \$64. It is 25% off. What is the sale price?`, a: m`\$48`, key: '48',
              steps: [m`Discount: $\frac{1}{4} \times 64 = \$16$`, m`$\$64 - \$16 = \$48$`]
            },
            {
              q: m`A meal costs \$37.50. What is a 20% tip?`, a: m`\$7.50`, key: '7.5',
              steps: [m`$20\% = \frac{1}{5}$`, m`$\$37.50 \div 5 = \$7.50$`]
            }
          ],
          [
            {
              q: m`A coat costs \$80. It is 35% off. What is the sale price?`, a: m`\$52`, key: '52',
              steps: [m`Discount: $0.35 \times 80 = \$28$`, m`$\$80 - \$28 = \$52$`]
            },
            {
              q: m`A meal costs \$24. You leave a 15% tip. What is the total with the tip?`, a: m`\$27.60`, key: '27.6',
              steps: [m`Tip: $0.15 \times 24 = \$3.60$`, m`Total: $\$24 + \$3.60 = \$27.60$`]
            }
          ]
        ]
      },
      /* ------------------------------------------------------------------ */
      {
        name: 'Percent Mix',
        tiles: [
          [
            {
              q: m`Write $\frac{1}{5}$ as a percent.`, a: m`$20\%$`, key: '20',
              steps: [m`$\frac{1}{5} = \frac{20}{100}$`, m`$= 20\%$`]
            },
            {
              q: m`Write $0.47$ as a percent.`, a: m`$47\%$`, key: '47',
              steps: [m`$0.47 = \frac{47}{100}$`, m`$= 47\%$`]
            }
          ],
          [
            {
              q: m`Write $0.9$ as a percent.`, a: m`$90\%$`, key: '90',
              steps: [m`$0.9 = 0.90 = \frac{90}{100}$`, m`$= 90\%$`]
            },
            {
              q: m`Write $\frac{3}{25}$ as a percent.`, a: m`$12\%$`, key: '12',
              steps: [m`Multiply top and bottom by 4: $\frac{12}{100}$`, m`$= 12\%$`]
            }
          ],
          [
            {
              q: m`Write $\frac{7}{4}$ as a percent.`, a: m`$175\%$`, key: '175',
              steps: [m`Multiply top and bottom by 25: $\frac{175}{100}$`, m`$= 175\%$`]
            },
            {
              q: m`Write $0.001$ as a percent.`, a: m`$0.1\%$`, key: '0.1',
              steps: [m`Multiply by 100: $0.001 \times 100 = 0.1$`, m`So $0.1\%$`]
            }
          ],
          [
            {
              q: m`What percent of 1 hour is 15 minutes?`, a: m`$25\%$`, key: '25',
              steps: [m`1 hour = 60 minutes, so find $\frac{15}{60}$.`, m`$\frac{15}{60} = \frac{1}{4} = 25\%$`]
            },
            {
              q: m`What percent of 1 meter is 35 centimeters?`, a: m`$35\%$`, key: '35',
              steps: [m`1 meter = 100 centimeters.`, m`$\frac{35}{100} = 35\%$`]
            }
          ],
          [
            {
              q: m`What percent of a dollar is 3 quarters and 2 dimes?`, a: m`$95\%$`, key: '95',
              steps: [m`3 quarters = 75 cents and 2 dimes = 20 cents.`, m`$75 + 20 = 95$ cents`, m`$\frac{95}{100} = 95\%$`]
            },
            {
              q: m`A recipe calls for 2 cups of flour. Lia used 3 cups. What percent of the recipe amount did she use?`, a: m`$150\%$`, key: '150',
              steps: [m`$\frac{3}{2} = 1.5$`, m`$1.5 = 150\%$`]
            }
          ]
        ]
      }
    ],

    finals: [
      {
        category: 'Sales and Tips',
        q: m`A shirt costs \$60. It is on sale for 25% off. Then a 6% sales tax is added to the sale price. What is the total cost?`,
        a: m`\$47.70`,
        key: '47.7',
        steps: [
          m`Discount: $\frac{1}{4} \times 60 = \$15$`,
          m`Sale price: $\$60 - \$15 = \$45$`,
          m`Tax: $0.06 \times 45 = \$2.70$`,
          m`Total: $\$45 + \$2.70 = \$47.70$`
        ]
      },
      {
        category: 'Find the Whole',
        q: m`A school has 36 teachers. The teachers are 8% of all the people in the school. How many people are in the school?`,
        a: m`$450$ people`,
        key: '450',
        steps: [
          m`8% is 36 people.`,
          m`1% is $36 \div 8 = 4.5$ people.`,
          m`100% is $4.5 \times 100 = 450$ people.`
        ]
      },
      {
        category: 'Find the Percent',
        q: m`Jon got 42 of 48 points on a test. Ana got 88%. Who scored higher, and by how many percentage points?`,
        a: m`Ana, by $0.5$ percentage point`,
        key: '0.5',
        steps: [
          m`Jon: $\frac{42}{48} = \frac{7}{8}$`,
          m`$7 \div 8 = 0.875 = 87.5\%$`,
          m`$88\% - 87.5\% = 0.5$, so Ana is higher by 0.5 point.`
        ]
      }
    ]
  });
})();
