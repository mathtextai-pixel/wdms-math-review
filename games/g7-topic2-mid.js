/*
 * Grade 7 · Topic 2 Mid-Topic Jeopardy — Rates and Proportional Relationships
 *
 * Six categories, five point values, and TWO questions for every tile.
 * Each new game picks one of the two, so the board changes from game to game.
 * These questions are new: none come from the Mid-Topic Checkpoint, the study reviews, or the other Topic 2 game.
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
    id: 'g7-topic2-mid',
    grade: 7,
    title: 'Topic 2 Mid-Topic Jeopardy',
    subtitle: 'Rates and Proportional Relationships',
    values: [100, 200, 300, 400, 500],

    categories: [
      /* ------------------------------------------------------------------ */
      {
        name: 'Unit Rates',
        tiles: [
          [
            {
              q: m`8 tacos cost \$12. What is the cost per taco?`, a: m`\$1.50 per taco`, key: '1.5',
              steps: [m`Unit price = cost $\div$ number of tacos.`, m`$\$12 \div 8 = \$1.50$`]
            },
            {
              q: m`A runner goes 18 miles in 3 hours. How many miles per hour?`, a: m`$6$ miles per hour`, key: '6',
              steps: [m`Speed = miles $\div$ hours.`, m`$18 \div 3 = 6$`]
            }
          ],
          [
            {
              q: m`Ivy types 425 words in 5 minutes. How many words per minute?`, a: m`$85$ words per minute`, key: '85',
              steps: [m`Divide words by minutes.`, m`$425 \div 5 = 85$`]
            },
            {
              q: m`A pump moves 540 liters in 9 minutes. How many liters per minute?`, a: m`$60$ liters per minute`, key: '60',
              steps: [m`Divide liters by minutes.`, m`$540 \div 9 = 60$`]
            }
          ],
          [
            {
              q: m`A 15-pound bag of dog food costs \$22.50. What is the cost per pound?`, a: m`\$1.50 per pound`, key: '1.5',
              steps: [m`Divide the cost by the pounds.`, m`$\$22.50 \div 15 = \$1.50$`]
            },
            {
              q: m`A car uses 14 gallons of gas to go 413 miles. How many miles per gallon?`, a: m`$29.5$ miles per gallon`, key: '29.5',
              steps: [m`Divide the miles by the gallons.`, m`$413 \div 14 = 29.5$`]
            }
          ],
          [
            {
              q: m`A jet flies 2,736 miles in 6 hours. How many miles per hour?`, a: m`$456$ miles per hour`, key: '456',
              steps: [m`Divide the miles by the hours.`, m`$2{,}736 \div 6 = 456$`]
            },
            {
              q: m`A printer prints 1,512 pages in 36 minutes. How many pages per minute?`, a: m`$42$ pages per minute`, key: '42',
              steps: [m`Divide the pages by the minutes.`, m`$1{,}512 \div 36 = 42$`]
            }
          ],
          [
            {
              q: m`Nell earns \$93.50 for 8.5 hours of work. What is her pay per hour?`, a: m`\$11 per hour`, key: '11',
              steps: [m`Divide the pay by the hours.`, m`$\$93.50 \div 8.5 = \$11$`]
            },
            {
              q: m`A truck uses 6.5 gallons of fuel to go 117 miles. How many miles per gallon?`, a: m`$18$ miles per gallon`, key: '18',
              steps: [m`Divide the miles by the gallons.`, m`$117 \div 6.5 = 18$`]
            }
          ]
        ]
      },
      /* ------------------------------------------------------------------ */
      {
        name: 'Fraction Rates',
        tiles: [
          [
            {
              q: m`Ali walks $\frac{1}{2}$ mile in $\frac{1}{4}$ hour. How many miles per hour?`, a: m`$2$ miles per hour`, key: '2',
              steps: [m`$\frac{1}{2} \div \frac{1}{4} = \frac{1}{2} \times 4$`, m`$= 2$ miles per hour`]
            },
            {
              q: m`A worm crawls $\frac{1}{3}$ foot in $\frac{1}{6}$ minute. How many feet per minute?`, a: m`$2$ feet per minute`, key: '2',
              steps: [m`$\frac{1}{3} \div \frac{1}{6} = \frac{1}{3} \times 6$`, m`$= 2$ feet per minute`]
            }
          ],
          [
            {
              q: m`A hiker climbs $\frac{3}{8}$ mile in $\frac{1}{4}$ hour. How many miles per hour?`, a: m`$1\frac{1}{2}$ miles per hour`, key: '1 1/2',
              steps: [m`$\frac{3}{8} \div \frac{1}{4} = \frac{3}{8} \times 4 = \frac{12}{8}$`, m`$= 1\frac{1}{2}$ miles per hour`]
            },
            {
              q: m`A crew paves $\frac{4}{5}$ mile of road in $\frac{1}{2}$ day. How many miles per day?`, a: m`$1\frac{3}{5}$ miles per day`, key: '1 3/5',
              steps: [m`$\frac{4}{5} \div \frac{1}{2} = \frac{4}{5} \times 2 = \frac{8}{5}$`, m`$= 1\frac{3}{5}$ miles per day`]
            }
          ],
          [
            {
              q: m`A tank fills $\frac{2}{3}$ of the way in $\frac{4}{5}$ hour. What fraction of the tank fills per hour?`, a: m`$\frac{5}{6}$ of the tank per hour`, key: '5/6',
              steps: [m`$\frac{2}{3} \div \frac{4}{5} = \frac{2}{3} \times \frac{5}{4}$`, m`$= \frac{10}{12} = \frac{5}{6}$`]
            },
            {
              q: m`Ray mows $\frac{3}{4}$ of a lawn in $\frac{9}{10}$ hour. What fraction of the lawn does he mow per hour?`, a: m`$\frac{5}{6}$ of the lawn per hour`, key: '5/6',
              steps: [m`$\frac{3}{4} \div \frac{9}{10} = \frac{3}{4} \times \frac{10}{9}$`, m`$= \frac{30}{36} = \frac{5}{6}$`]
            }
          ],
          [
            {
              q: m`A bike goes $2\frac{1}{4}$ miles in $\frac{3}{20}$ hour. How many miles per hour?`, a: m`$15$ miles per hour`, key: '15',
              steps: [m`$2\frac{1}{4} = \frac{9}{4}$, so $\frac{9}{4} \div \frac{3}{20} = \frac{9}{4} \times \frac{20}{3}$`, m`$= \frac{180}{12} = 15$ miles per hour`]
            },
            {
              q: m`A boat goes $3\frac{1}{3}$ miles in $\frac{2}{9}$ hour. How many miles per hour?`, a: m`$15$ miles per hour`, key: '15',
              steps: [m`$3\frac{1}{3} = \frac{10}{3}$, so $\frac{10}{3} \div \frac{2}{9} = \frac{10}{3} \times \frac{9}{2}$`, m`$= \frac{90}{6} = 15$ miles per hour`]
            }
          ],
          [
            {
              q: m`A recipe uses $\frac{3}{4}$ cup of oats for $\frac{3}{8}$ cup of honey. How many cups of oats go with $2\frac{1}{2}$ cups of honey?`, a: m`$5$ cups of oats`, key: '5',
              steps: [m`Oats per cup of honey: $\frac{3}{4} \div \frac{3}{8} = 2$`, m`$2 \times 2\frac{1}{2} = 5$ cups`]
            },
            {
              q: m`A mix uses $\frac{2}{5}$ pound of nuts for every $\frac{1}{10}$ pound of seeds. How many pounds of nuts go with $1\frac{1}{2}$ pounds of seeds?`, a: m`$6$ pounds of nuts`, key: '6',
              steps: [m`Nuts per pound of seeds: $\frac{2}{5} \div \frac{1}{10} = 4$`, m`$4 \times 1\frac{1}{2} = 6$ pounds`]
            }
          ]
        ]
      },
      /* ------------------------------------------------------------------ */
      {
        name: 'Proportional?',
        tiles: [
          [
            {
              q: m`Is this table proportional? Give $\frac{y}{x}$ if yes. $x$: 1, 2, 3 $\;$ $y$: 7, 14, 21`, a: m`Yes, $\frac{y}{x} = 7$`, key: '7',
              steps: [m`$\frac{7}{1} = \frac{14}{2} = \frac{21}{3} = 7$`, m`All equal, so it is proportional.`]
            },
            {
              q: m`Is this table proportional? Give $\frac{y}{x}$ if yes. $x$: 2, 4, 6 $\;$ $y$: 10, 20, 30`, a: m`Yes, $\frac{y}{x} = 5$`, key: '5',
              steps: [m`$\frac{10}{2} = \frac{20}{4} = \frac{30}{6} = 5$`, m`All equal, so it is proportional.`]
            }
          ],
          [
            {
              q: m`$x$: 2, 4, 6 $\;$ $y$: 5, 9, 13. Find $\frac{y}{x}$ for the first column. Is the table proportional?`, a: m`$2.5$; no ($\frac{9}{4} = 2.25$)`, key: '2.5',
              steps: [m`$\frac{5}{2} = 2.5$ but $\frac{9}{4} = 2.25$`, m`The ratios are not equal, so it is **not** proportional.`]
            },
            {
              q: m`$x$: 3, 6, 9 $\;$ $y$: 4, 7, 10. Find $\frac{y}{x}$ for the second column. Is the table proportional?`, a: m`$\frac{7}{6}$; no ($\frac{4}{3} \ne \frac{7}{6}$)`, key: '7/6',
              steps: [m`$\frac{4}{3}$ but $\frac{7}{6}$`, m`The ratios are not equal, so it is **not** proportional.`]
            }
          ],
          [
            {
              q: m`A pizza place charges \$9 per pizza plus a \$3 delivery fee. What is the cost of 2 pizzas? Is cost proportional to pizzas?`, a: m`\$21; not proportional`, key: '21',
              steps: [m`$9 \times 2 + 3 = 21$`, m`1 pizza costs \$12 and $\frac{21}{2} \ne 12$, so not proportional.`]
            },
            {
              q: m`A phone plan costs \$15 plus \$4 per gigabyte. What is the cost for 3 gigabytes? Is it proportional?`, a: m`\$27; not proportional`, key: '27',
              steps: [m`$15 + 4 \times 3 = 27$`, m`1 GB costs \$19 and $\frac{27}{3} = 9 \ne 19$, so not proportional.`]
            }
          ],
          [
            {
              q: m`$y$ is proportional to $x$. $x$: 4, 10, ? $\;$ $y$: 6, 15, 27. Find the missing $x$.`, a: m`$x = 18$`, key: '18',
              steps: [m`$k = \frac{6}{4} = 1.5$`, m`$27 \div 1.5 = 18$`]
            },
            {
              q: m`$y$ is proportional to $x$. $x$: 6, 9, ? $\;$ $y$: 4, 6, 14. Find the missing $x$.`, a: m`$x = 21$`, key: '21',
              steps: [m`$k = \frac{4}{6} = \frac{2}{3}$`, m`$14 \div \frac{2}{3} = 21$`]
            }
          ],
          [
            {
              q: m`The ratio of boys to girls in every group is the same. One group has 6 boys and 9 girls. Another group has 14 boys. How many girls?`, a: m`$21$ girls`, key: '21',
              steps: [m`Girls per boy: $\frac{9}{6} = 1.5$`, m`$1.5 \times 14 = 21$ girls`]
            },
            {
              q: m`Paint is mixed in the same ratio every time: 4 cups red to 10 cups white. A new batch uses 9 cups of red. How many cups of white?`, a: m`$22.5$ cups`, key: '22.5',
              steps: [m`White per cup of red: $\frac{10}{4} = 2.5$`, m`$2.5 \times 9 = 22.5$ cups`]
            }
          ]
        ]
      },
      /* ------------------------------------------------------------------ */
      {
        name: 'Constant k',
        tiles: [
          [
            {
              q: m`$y$ is proportional to $x$. When $x = 4$, $y = 28$. Find $k$.`, a: m`$k = 7$`, key: '7',
              steps: [m`$k = \frac{y}{x}$`, m`$\frac{28}{4} = 7$`]
            },
            {
              q: m`$y$ is proportional to $x$. When $x = 9$, $y = 54$. Find $k$.`, a: m`$k = 6$`, key: '6',
              steps: [m`$k = \frac{y}{x}$`, m`$\frac{54}{9} = 6$`]
            }
          ],
          [
            {
              q: m`$y$ is proportional to $x$. When $x = 10$, $y = 4$. Find $k$.`, a: m`$k = 0.4$`, key: '0.4',
              steps: [m`$k = \frac{y}{x}$`, m`$\frac{4}{10} = 0.4$`]
            },
            {
              q: m`$y$ is proportional to $x$. When $x = 20$, $y = 5$. Find $k$.`, a: m`$k = 0.25$`, key: '0.25',
              steps: [m`$k = \frac{y}{x}$`, m`$\frac{5}{20} = 0.25$`]
            }
          ],
          [
            {
              q: m`Find $k$ for the table. $x$: 6, 8, 14 $\;$ $y$: 16.8, 22.4, 39.2`, a: m`$k = 2.8$`, key: '2.8',
              steps: [m`$16.8 \div 6 = 2.8$`, m`Check: $39.2 \div 14 = 2.8$ ✓`]
            },
            {
              q: m`Find $k$ for the table. $x$: 5, 12, 20 $\;$ $y$: 8, 19.2, 32`, a: m`$k = 1.6$`, key: '1.6',
              steps: [m`$8 \div 5 = 1.6$`, m`Check: $32 \div 20 = 1.6$ ✓`]
            }
          ],
          [
            {
              q: m`$y$ is proportional to $x$. When $x = \frac{1}{2}$, $y = \frac{3}{4}$. Find $k$.`, a: m`$k = 1\frac{1}{2}$`, key: '1 1/2',
              steps: [m`$k = \frac{3}{4} \div \frac{1}{2} = \frac{3}{4} \times 2$`, m`$= \frac{3}{2} = 1\frac{1}{2}$`]
            },
            {
              q: m`$y$ is proportional to $x$. When $x = \frac{2}{3}$, $y = \frac{1}{6}$. Find $k$.`, a: m`$k = \frac{1}{4}$`, key: '1/4',
              steps: [m`$k = \frac{1}{6} \div \frac{2}{3} = \frac{1}{6} \times \frac{3}{2}$`, m`$= \frac{3}{12} = \frac{1}{4}$`]
            }
          ],
          [
            {
              q: m`$y$ is proportional to $x$, and $y = 18$ when $x = 8$. What is $y$ when $x = 20$?`, a: m`$y = 45$`, key: '45',
              steps: [m`$k = \frac{18}{8} = 2.25$`, m`$y = 2.25 \times 20 = 45$`]
            },
            {
              q: m`$y$ is proportional to $x$, and $y = 21$ when $x = 12$. What is $y$ when $x = 30$?`, a: m`$y = 52.5$`, key: '52.5',
              steps: [m`$k = \frac{21}{12} = 1.75$`, m`$y = 1.75 \times 30 = 52.5$`]
            }
          ]
        ]
      },
      /* ------------------------------------------------------------------ */
      {
        name: 'Write y = kx',
        tiles: [
          [
            {
              q: m`Write $y = kx$ for: $y = 32$ when $x = 4$. What is $k$?`, a: m`$y = 8x$`, key: '8',
              steps: [m`$k = \frac{32}{4} = 8$`, m`So $y = 8x$.`]
            },
            {
              q: m`Write $y = kx$ for: $y = 45$ when $x = 5$. What is $k$?`, a: m`$y = 9x$`, key: '9',
              steps: [m`$k = \frac{45}{5} = 9$`, m`So $y = 9x$.`]
            }
          ],
          [
            {
              q: m`Grapes cost \$2.40 for 2 pounds. Write $y = kx$ for the cost $y$ of $x$ pounds. What is $k$?`, a: m`$y = 1.2x$`, key: '1.2',
              steps: [m`$k = 2.40 \div 2 = 1.20$`, m`So $y = 1.2x$.`]
            },
            {
              q: m`A machine makes 135 cans in 5 minutes. Write $y = kx$ for the cans $y$ made in $x$ minutes. What is $k$?`, a: m`$y = 27x$`, key: '27',
              steps: [m`$k = 135 \div 5 = 27$`, m`So $y = 27x$.`]
            }
          ],
          [
            {
              q: m`Use $y = 6.5x$. Find $y$ when $x = 8$.`, a: m`$y = 52$`, key: '52',
              steps: [m`Replace $x$ with 8.`, m`$6.5 \times 8 = 52$`]
            },
            {
              q: m`Use $y = 0.6x$. Find $y$ when $x = 35$.`, a: m`$y = 21$`, key: '21',
              steps: [m`Replace $x$ with 35.`, m`$0.6 \times 35 = 21$`]
            }
          ],
          [
            {
              q: m`Use $y = 4.5x$. Find $x$ when $y = 63$.`, a: m`$x = 14$`, key: '14',
              steps: [m`$63 = 4.5x$`, m`$x = 63 \div 4.5 = 14$`]
            },
            {
              q: m`Use $y = 0.75x$. Find $x$ when $y = 18$.`, a: m`$x = 24$`, key: '24',
              steps: [m`$18 = 0.75x$`, m`$x = 18 \div 0.75 = 24$`]
            }
          ],
          [
            {
              q: m`A recipe uses $\frac{2}{3}$ cup of sugar for every 4 cups of flour. Write $s = kf$. What is $k$?`, a: m`$s = \frac{1}{6}f$`, key: '1/6',
              steps: [m`$k = \frac{2}{3} \div 4 = \frac{2}{3} \times \frac{1}{4}$`, m`$= \frac{2}{12} = \frac{1}{6}$, so $s = \frac{1}{6}f$.`]
            },
            {
              q: m`A plant grows $\frac{3}{4}$ inch every 6 days. Write $h = kd$ for its growth $h$ in $d$ days. What is $k$?`, a: m`$h = \frac{1}{8}d$`, key: '1/8',
              steps: [m`$k = \frac{3}{4} \div 6 = \frac{3}{4} \times \frac{1}{6}$`, m`$= \frac{3}{24} = \frac{1}{8}$, so $h = \frac{1}{8}d$.`]
            }
          ]
        ]
      },
      /* ------------------------------------------------------------------ */
      {
        name: 'Better Buy',
        tiles: [
          [
            {
              q: m`Which costs less per can: 3 cans for \$3.00 or 5 cans for \$4.50? Give its unit price.`, a: m`5 cans for \$4.50 (\$0.90 per can)`, key: '0.9',
              steps: [m`\$3.00 $\div$ 3 = \$1.00 and \$4.50 $\div$ 5 = \$0.90`, m`\$0.90 is less, so 5 cans for \$4.50.`]
            },
            {
              q: m`Which costs less per pound: 2 pounds for \$5.00 or 4 pounds for \$9.20? Give its unit price.`, a: m`4 pounds for \$9.20 (\$2.30 per pound)`, key: '2.3',
              steps: [m`\$5.00 $\div$ 2 = \$2.50 and \$9.20 $\div$ 4 = \$2.30`, m`\$2.30 is less, so 4 pounds for \$9.20.`]
            }
          ],
          [
            {
              q: m`Car A goes 210 miles on 7 gallons. Car B goes 260 miles on 10 gallons. How many more miles per gallon does Car A get?`, a: m`$4$ more miles per gallon`, key: '4',
              steps: [m`A: $210 \div 7 = 30$. $\;$ B: $260 \div 10 = 26$.`, m`$30 - 26 = 4$`]
            },
            {
              q: m`Ana reads 90 pages in 3 hours. Bo reads 132 pages in 4 hours. How many more pages per hour does Bo read?`, a: m`$3$ more pages per hour`, key: '3',
              steps: [m`Ana: $90 \div 3 = 30$. $\;$ Bo: $132 \div 4 = 33$.`, m`$33 - 30 = 3$`]
            }
          ],
          [
            {
              q: m`A 6-pack of juice costs \$4.20. A 10-pack costs \$6.50. How much less per bottle is the better buy?`, a: m`\$0.05 less (10-pack)`, key: '0.05',
              steps: [m`6-pack: \$0.70 each. $\;$ 10-pack: \$0.65 each.`, m`$0.70 - 0.65 = 0.05$`]
            },
            {
              q: m`A 4-pack of yogurt costs \$3.60. A 12-pack costs \$10.20. How much less per cup is the better buy?`, a: m`\$0.05 less (12-pack)`, key: '0.05',
              steps: [m`4-pack: \$0.90 each. $\;$ 12-pack: \$0.85 each.`, m`$0.90 - 0.85 = 0.05$`]
            }
          ],
          [
            {
              q: m`Store A: 18 ounces of cereal for \$4.32. Store B: 24 ounces for \$5.52. Which has the lower price per ounce? Give it.`, a: m`Store B (\$0.23 per ounce)`, key: '0.23',
              steps: [m`A: $4.32 \div 18 = 0.24$`, m`B: $5.52 \div 24 = 0.23$, so Store B is lower.`]
            },
            {
              q: m`Bag A: 5 pounds of rice for \$6.25. Bag B: 8 pounds for \$9.60. Which has the lower price per pound? Give it.`, a: m`Bag B (\$1.20 per pound)`, key: '1.2',
              steps: [m`A: $6.25 \div 5 = 1.25$`, m`B: $9.60 \div 8 = 1.20$, so Bag B is lower.`]
            }
          ],
          [
            {
              q: m`Plan A: \$37.50 for $2\frac{1}{2}$ hours of skating. Plan B: \$52 for 4 hours. How much less per hour is the cheaper plan?`, a: m`\$2 less per hour (Plan B)`, key: '2',
              steps: [m`A: $37.50 \div 2.5 = 15$`, m`B: $52 \div 4 = 13$`, m`$15 - 13 = 2$, so Plan B is \$2 less per hour.`]
            },
            {
              q: m`Tutor A charges \$31.50 for $1\frac{1}{2}$ hours. Tutor B charges \$45 for $2\frac{1}{4}$ hours. How much less per hour is the cheaper tutor?`, a: m`\$1 less per hour (Tutor B)`, key: '1',
              steps: [m`A: $31.50 \div 1.5 = 21$`, m`B: $45 \div 2.25 = 20$`, m`$21 - 20 = 1$, so Tutor B is \$1 less per hour.`]
            }
          ]
        ]
      }
    ],

    finals: [
      {
        category: 'Fraction Rates',
        q: m`Lily paints $\frac{5}{6}$ of a fence in $\frac{1}{4}$ hour. At this rate, how many fences can she paint in $1\frac{1}{2}$ hours?`,
        a: m`$5$ fences`,
        key: '5',
        steps: [
          m`Fences per hour: $\frac{5}{6} \div \frac{1}{4} = \frac{5}{6} \times 4 = \frac{10}{3}$`,
          m`$\frac{10}{3} \times 1\frac{1}{2} = \frac{10}{3} \times \frac{3}{2}$`,
          m`$= 5$ fences`
        ]
      },
      {
        category: 'Write y = kx',
        q: m`Fabric costs \$27 for 6 yards. Write $y = kx$ for the cost $y$ of $x$ yards, then find the cost of $12\frac{1}{2}$ yards.`,
        a: m`$y = 4.5x$; \$56.25`,
        key: '56.25',
        steps: [
          m`$k = 27 \div 6 = 4.5$, so $y = 4.5x$.`,
          m`$y = 4.5 \times 12.5$`,
          m`$= 56.25$, so \$56.25`
        ]
      },
      {
        category: 'Better Buy',
        q: m`A 16-ounce box of crackers costs \$3.84. A 30-ounce box costs \$6.75. How much less per ounce is the better buy?`,
        a: m`\$0.015 less per ounce (30-ounce box)`,
        key: '0.015',
        steps: [
          m`16 oz: $3.84 \div 16 = 0.24$`,
          m`30 oz: $6.75 \div 30 = 0.225$`,
          m`$0.24 - 0.225 = 0.015$, so the 30-ounce box is \$0.015 less per ounce.`
        ]
      }
    ]
  });
})();
