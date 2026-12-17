/*
 * Grade 7 · Topic 3 Test Jeopardy — Analyze and Solve Percent Problems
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
    id: 'g7-topic3',
    grade: 7,
    title: 'Topic 3 Test Jeopardy',
    subtitle: 'Analyze and Solve Percent Problems',
    values: [100, 200, 300, 400, 500],

    categories: [
      /* ------------------------------------------------------------------ */
      {
        name: 'Percent Change',
        tiles: [
          [
            {
              q: m`A price goes from \$10 to \$12. What is the percent increase?`, a: m`$20\%$ increase`, key: '20',
              steps: [m`Change: $12 - 10 = 2$`, m`$\frac{2}{10} = 0.2 = 20\%$`]
            },
            {
              q: m`A class grows from 20 to 25 students. What is the percent increase?`, a: m`$25\%$ increase`, key: '25',
              steps: [m`Change: $25 - 20 = 5$`, m`$\frac{5}{20} = 0.25 = 25\%$`]
            }
          ],
          [
            {
              q: m`A bike drops in price from \$200 to \$150. What is the percent decrease?`, a: m`$25\%$ decrease`, key: '25',
              steps: [m`Change: $200 - 150 = 50$`, m`$\frac{50}{200} = 0.25 = 25\%$`]
            },
            {
              q: m`A town goes from 500 people to 450 people. What is the percent decrease?`, a: m`$10\%$ decrease`, key: '10',
              steps: [m`Change: $500 - 450 = 50$`, m`$\frac{50}{500} = 0.1 = 10\%$`]
            }
          ],
          [
            {
              q: m`A tree grew from 8 ft to 10 ft. What is the percent increase?`, a: m`$25\%$ increase`, key: '25',
              steps: [m`Change: $10 - 8 = 2$`, m`Divide by the **original**: $\frac{2}{8} = 25\%$`]
            },
            {
              q: m`A score went from 40 points to 46 points. What is the percent increase?`, a: m`$15\%$ increase`, key: '15',
              steps: [m`Change: $46 - 40 = 6$`, m`$\frac{6}{40} = 0.15 = 15\%$`]
            }
          ],
          [
            {
              q: m`A kitten weighed 2 lb. It gained 0.5 lb, then 0.7 lb. What is the percent increase?`, a: m`$60\%$ increase`, key: '60',
              steps: [m`Total gain: $0.5 + 0.7 = 1.2$ lb`, m`$\frac{1.2}{2} = 0.6 = 60\%$`]
            },
            {
              q: m`A fund had \$400. It got gifts of \$30 and \$70. What is the percent increase?`, a: m`$25\%$ increase`, key: '25',
              steps: [m`Total gain: $30 + 70 = 100$`, m`$\frac{100}{400} = 0.25 = 25\%$`]
            }
          ],
          [
            {
              q: m`A number is increased by 20%, then the result is decreased by 20%. Start with 100. What is the final number?`, a: m`$96$`, key: '96',
              steps: [m`Up 20%: $100 \times 1.2 = 120$`, m`Down 20%: $120 \times 0.8 = 96$`, m`It does **not** get back to 100.`]
            },
            {
              q: m`240 is decreased by 25%. The result is then increased by 50%. What is the final number?`, a: m`$270$`, key: '270',
              steps: [m`Down 25%: $240 \times 0.75 = 180$`, m`Up 50%: $180 \times 1.5 = 270$`]
            }
          ]
        ]
      },
      /* ------------------------------------------------------------------ */
      {
        name: 'Percent Error',
        tiles: [
          [
            {
              q: m`Jo guessed 9 apples. There were 10. What is the percent error?`, a: m`$10\%$`, key: '10',
              steps: [m`Error: $\lvert 9 - 10 \rvert = 1$`, m`$\frac{1}{10} = 10\%$`]
            },
            {
              q: m`Max guessed 22 cars. There were 20. What is the percent error?`, a: m`$10\%$`, key: '10',
              steps: [m`Error: $\lvert 22 - 20 \rvert = 2$`, m`$\frac{2}{20} = 10\%$`]
            }
          ],
          [
            {
              q: m`An estimate is 30 minutes. The actual time is 40 minutes. What is the percent error?`, a: m`$25\%$`, key: '25',
              steps: [m`Error: $\lvert 30 - 40 \rvert = 10$`, m`Divide by the **actual**: $\frac{10}{40} = 25\%$`]
            },
            {
              q: m`An estimate is 75 people. The actual count is 60. What is the percent error?`, a: m`$25\%$`, key: '25',
              steps: [m`Error: $\lvert 75 - 60 \rvert = 15$`, m`Divide by the **actual**: $\frac{15}{60} = 25\%$`]
            }
          ],
          [
            {
              q: m`A ruler reading is 9.8 cm. The true length is 10 cm. What is the percent error?`, a: m`$2\%$`, key: '2',
              steps: [m`Error: $\lvert 9.8 - 10 \rvert = 0.2$`, m`$\frac{0.2}{10} = 0.02 = 2\%$`]
            },
            {
              q: m`A scale reads 20.6 lb. The true weight is 20 lb. What is the percent error?`, a: m`$3\%$`, key: '3',
              steps: [m`Error: $\lvert 20.6 - 20 \rvert = 0.6$`, m`$\frac{0.6}{20} = 0.03 = 3\%$`]
            }
          ],
          [
            {
              q: m`Kim predicted 150 tickets would sell. 125 sold. What is the percent error?`, a: m`$20\%$`, key: '20',
              steps: [m`Error: $\lvert 150 - 125 \rvert = 25$`, m`$\frac{25}{125} = 0.2 = 20\%$`]
            },
            {
              q: m`Lee predicted it would rain 12 days this month. It rained 16 days. What is the percent error?`, a: m`$25\%$`, key: '25',
              steps: [m`Error: $\lvert 12 - 16 \rvert = 4$`, m`$\frac{4}{16} = 0.25 = 25\%$`]
            }
          ],
          [
            {
              q: m`A guess of 3 liters has a 25% error. The guess was too high. What is the actual amount?`, a: m`$2.4$ liters`, key: '2.4',
              steps: [m`Too high by 25%: $3 = 1.25a$`, m`$a = 3 \div 1.25 = 2.4$ L`]
            },
            {
              q: m`A guess of 18 kg has a 10% error. The guess was too low. What is the actual weight?`, a: m`$20$ kg`, key: '20',
              steps: [m`Too low by 10%: $18 = 0.9a$`, m`$a = 18 \div 0.9 = 20$ kg`]
            }
          ]
        ]
      },
      /* ------------------------------------------------------------------ */
      {
        name: 'Markup and Markdown',
        tiles: [
          [
            {
              q: m`A \$20 shirt is 10% off. What is the sale price?`, a: m`\$18`, key: '18',
              steps: [m`Discount: $0.1 \times 20 = 2$`, m`$20 - 2 = 18$, so \$18.`]
            },
            {
              q: m`A store marks up a \$30 item by 50%. What is the selling price?`, a: m`\$45`, key: '45',
              steps: [m`Markup: $0.5 \times 30 = 15$`, m`$30 + 15 = 45$, so \$45.`]
            }
          ],
          [
            {
              q: m`A store buys a hat for \$12 and sells it for \$15. What is the percent markup?`, a: m`$25\%$`, key: '25',
              steps: [m`Markup: $15 - 12 = 3$`, m`$\frac{3}{12} = 0.25 = 25\%$`]
            },
            {
              q: m`A \$40 game is on sale for \$34. What is the percent markdown?`, a: m`$15\%$`, key: '15',
              steps: [m`Markdown: $40 - 34 = 6$`, m`$\frac{6}{40} = 0.15 = 15\%$`]
            }
          ],
          [
            {
              q: m`A store marks up a \$64 item by 75%. What is the selling price?`, a: m`\$112`, key: '112',
              steps: [m`Markup: $0.75 \times 64 = 48$`, m`$64 + 48 = 112$, so \$112.`]
            },
            {
              q: m`A \$95 jacket is 40% off. What is the sale price?`, a: m`\$57`, key: '57',
              steps: [m`Pay 60%: $0.6 \times 95 = 57$`, m`The sale price is \$57.`]
            }
          ],
          [
            {
              q: m`An item sells for \$84 after a 40% markup. What did it cost the store?`, a: m`\$60`, key: '60',
              steps: [m`Selling price $= 140\%$ of cost: $1.4c = 84$`, m`$c = 84 \div 1.4 = 60$, so \$60.`]
            },
            {
              q: m`After a 20% markdown, a lamp costs \$36. What was the original price?`, a: m`\$45`, key: '45',
              steps: [m`Sale price $= 80\%$ of original: $0.8p = 36$`, m`$p = 36 \div 0.8 = 45$, so \$45.`]
            }
          ],
          [
            {
              q: m`A store marks up a \$50 item by 40%, then puts it on sale for 25% off. What is the sale price?`, a: m`\$52.50`, key: '52.50',
              steps: [m`Markup: $50 \times 1.4 = 70$`, m`25% off: $70 \times 0.75 = 52.50$`, m`The sale price is \$52.50.`]
            },
            {
              q: m`A \$120 bike is 30% off. Then a 10% coupon is taken off the sale price. What is the final price?`, a: m`\$75.60`, key: '75.60',
              steps: [m`30% off: $120 \times 0.7 = 84$`, m`10% off: $84 \times 0.9 = 75.60$`, m`The final price is \$75.60.`]
            }
          ]
        ]
      },
      /* ------------------------------------------------------------------ */
      {
        name: 'Tax and Tip',
        tiles: [
          [
            {
              q: m`What is a 20% tip on a \$25 meal?`, a: m`\$5`, key: '5',
              steps: [m`$20\% = 0.2$`, m`$0.2 \times 25 = 5$, so \$5.`]
            },
            {
              q: m`What is 10% sales tax on a \$14 book?`, a: m`\$1.40`, key: '1.40',
              steps: [m`$10\% = 0.1$`, m`$0.1 \times 14 = 1.40$, so \$1.40.`]
            }
          ],
          [
            {
              q: m`A \$45 game has 6% sales tax. What is the total cost?`, a: m`\$47.70`, key: '47.70',
              steps: [m`Tax: $0.06 \times 45 = 2.70$`, m`$45 + 2.70 = 47.70$, so \$47.70.`]
            },
            {
              q: m`A \$36 meal gets a 15% tip. What is the total cost?`, a: m`\$41.40`, key: '41.40',
              steps: [m`Tip: $0.15 \times 36 = 5.40$`, m`$36 + 5.40 = 41.40$, so \$41.40.`]
            }
          ],
          [
            {
              q: m`The tax on a \$50 item is \$3.50. What is the tax rate?`, a: m`$7\%$`, key: '7',
              steps: [m`Tax rate $=$ tax $\div$ price`, m`$\frac{3.50}{50} = 0.07 = 7\%$`]
            },
            {
              q: m`A \$32 bill gets a \$6.40 tip. What percent is the tip?`, a: m`$20\%$`, key: '20',
              steps: [m`Tip percent $=$ tip $\div$ bill`, m`$\frac{6.40}{32} = 0.2 = 20\%$`]
            }
          ],
          [
            {
              q: m`A \$20 meal has 5% tax. Then a 20% tip is added to the bill with tax. What is the total?`, a: m`\$25.20`, key: '25.20',
              steps: [m`With tax: $20 \times 1.05 = 21$`, m`With tip: $21 \times 1.2 = 25.20$`, m`The total is \$25.20.`]
            },
            {
              q: m`A \$70 meal has 10% tax. Then a 15% tip is added to the bill with tax. What is the total?`, a: m`\$88.55`, key: '88.55',
              steps: [m`With tax: $70 \times 1.1 = 77$`, m`With tip: $77 \times 1.15 = 88.55$`, m`The total is \$88.55.`]
            }
          ],
          [
            {
              q: m`With 8% sales tax, a bike costs \$162 in all. What is the price before tax?`, a: m`\$150`, key: '150',
              steps: [m`Total $= 108\%$ of the price: $1.08p = 162$`, m`$p = 162 \div 1.08 = 150$, so \$150.`]
            },
            {
              q: m`With a 25% tip, a meal costs \$55 in all. What was the bill before the tip?`, a: m`\$44`, key: '44',
              steps: [m`Total $= 125\%$ of the bill: $1.25b = 55$`, m`$b = 55 \div 1.25 = 44$, so \$44.`]
            }
          ]
        ]
      },
      /* ------------------------------------------------------------------ */
      {
        name: 'Simple Interest',
        tiles: [
          [
            {
              q: m`\$100 earns 5% simple interest for 1 year. How much interest is earned?`, a: m`\$5`, key: '5',
              steps: [m`$I = Prt$`, m`$I = 100 \times 0.05 \times 1 = 5$, so \$5.`]
            },
            {
              q: m`\$200 earns 3% simple interest for 1 year. How much interest is earned?`, a: m`\$6`, key: '6',
              steps: [m`$I = Prt$`, m`$I = 200 \times 0.03 \times 1 = 6$, so \$6.`]
            }
          ],
          [
            {
              q: m`\$1,000 earns 4% simple interest for 3 years. How much interest is earned?`, a: m`\$120`, key: '120',
              steps: [m`$I = Prt$`, m`$I = 1{,}000 \times 0.04 \times 3 = 120$, so \$120.`]
            },
            {
              q: m`\$600 earns 2% simple interest for 5 years. How much interest is earned?`, a: m`\$60`, key: '60',
              steps: [m`$I = Prt$`, m`$I = 600 \times 0.02 \times 5 = 60$, so \$60.`]
            }
          ],
          [
            {
              q: m`\$750 is borrowed at 6% simple interest for 2 years. What is the total amount paid back?`, a: m`\$840`, key: '840',
              steps: [m`Interest: $750 \times 0.06 \times 2 = 90$`, m`Total: $750 + 90 = 840$, so \$840.`]
            },
            {
              q: m`\$1,500 is saved at 2.5% simple interest for 4 years. What is the balance?`, a: m`\$1,650`, key: '1650',
              steps: [m`Interest: $1{,}500 \times 0.025 \times 4 = 150$`, m`Balance: $1{,}500 + 150 = 1{,}650$`]
            }
          ],
          [
            {
              q: m`\$400 earns \$48 simple interest in 3 years. What is the rate?`, a: m`$4\%$`, key: '4',
              steps: [m`$48 = 400 \times r \times 3 = 1{,}200r$`, m`$r = 48 \div 1{,}200 = 0.04 = 4\%$`]
            },
            {
              q: m`\$800 at 3% simple interest earns \$96. How many years did it take?`, a: m`$4$ years`, key: '4',
              steps: [m`Each year: $800 \times 0.03 = 24$`, m`$96 \div 24 = 4$ years`]
            }
          ],
          [
            {
              q: m`An account at 4% simple interest earns \$90 in 3 years. What is the principal?`, a: m`\$750`, key: '750',
              steps: [m`$90 = P \times 0.04 \times 3 = 0.12P$`, m`$P = 90 \div 0.12 = 750$, so \$750.`]
            },
            {
              q: m`An account at 2% simple interest earns \$56 in 4 years. What is the principal?`, a: m`\$700`, key: '700',
              steps: [m`$56 = P \times 0.02 \times 4 = 0.08P$`, m`$P = 56 \div 0.08 = 700$, so \$700.`]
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
              q: m`6 is 50% of what number?`, a: m`$12$`, key: '12',
              steps: [m`50% is half, so the whole is double.`, m`$6 \times 2 = 12$`]
            },
            {
              q: m`7 is 10% of what number?`, a: m`$70$`, key: '70',
              steps: [m`10% is one tenth, so the whole is 10 times as much.`, m`$7 \times 10 = 70$`]
            }
          ],
          [
            {
              q: m`15 is 75% of what number?`, a: m`$20$`, key: '20',
              steps: [m`$15 = 0.75w$`, m`$w = 15 \div 0.75 = 20$`]
            },
            {
              q: m`16 is 40% of what number?`, a: m`$40$`, key: '40',
              steps: [m`$16 = 0.4w$`, m`$w = 16 \div 0.4 = 40$`]
            }
          ],
          [
            {
              q: m`60 is 150% of what number?`, a: m`$40$`, key: '40',
              steps: [m`$60 = 1.5w$`, m`$w = 60 \div 1.5 = 40$`]
            },
            {
              q: m`42 is 120% of what number?`, a: m`$35$`, key: '35',
              steps: [m`$42 = 1.2w$`, m`$w = 42 \div 1.2 = 35$`]
            }
          ],
          [
            {
              q: m`A player made 27 shots. That is 36% of her shots. How many shots did she take?`, a: m`$75$ shots`, key: '75',
              steps: [m`$27 = 0.36s$`, m`$s = 27 \div 0.36 = 75$`]
            },
            {
              q: m`A team has run 13.2 miles. That is 55% of the relay. How long is the relay?`, a: m`$24$ miles`, key: '24',
              steps: [m`$13.2 = 0.55d$`, m`$d = 13.2 \div 0.55 = 24$ miles`]
            }
          ],
          [
            {
              q: m`A dog weighs 63 lb. That is 350% of its weight as a puppy. What did the puppy weigh?`, a: m`$18$ lb`, key: '18',
              steps: [m`$63 = 3.5p$`, m`$p = 63 \div 3.5 = 18$ lb`]
            },
            {
              q: m`This year a fair had 2,990 visitors. That is 115% of last year. How many visitors came last year?`, a: m`$2{,}600$ visitors`, key: '2600',
              steps: [m`$2{,}990 = 1.15v$`, m`$v = 2{,}990 \div 1.15 = 2{,}600$`]
            }
          ]
        ]
      }
    ],

    finals: [
      {
        category: 'Markup and Markdown',
        q: m`A store buys a jacket for \$60 and marks it up 80%. Later the jacket is on sale for 25% off, and there is 5% sales tax on the sale price. What does a shopper pay?`,
        a: m`\$85.05`,
        key: '85.05',
        steps: [
          m`Markup: $60 \times 1.8 = 108$`,
          m`25% off: $108 \times 0.75 = 81$`,
          m`Tax: $81 \times 1.05 = 85.05$, so \$85.05.`
        ]
      },
      {
        category: 'Simple Interest',
        q: m`Ana puts \$2,500 in an account with simple interest. After 3 years, her balance is \$2,725. What is the interest rate?`,
        a: m`$3\%$`,
        key: '3',
        steps: [
          m`Interest: $2{,}725 - 2{,}500 = 225$`,
          m`$225 = 2{,}500 \times r \times 3 = 7{,}500r$`,
          m`$r = 225 \div 7{,}500 = 0.03 = 3\%$`
        ]
      },
      {
        category: 'Percent Change',
        q: m`A shirt cost \$25 last year. This year its price went up 20%. Then it went down \$6. What is the percent decrease from last year to now?`,
        a: m`$4\%$ decrease`,
        key: '4',
        steps: [
          m`Up 20%: $25 \times 1.2 = 30$`,
          m`Down \$6: $30 - 6 = 24$`,
          m`Change from last year: $25 - 24 = 1$, and $\frac{1}{25} = 0.04 = 4\%$ decrease`
        ]
      }
    ]
  });
})();
