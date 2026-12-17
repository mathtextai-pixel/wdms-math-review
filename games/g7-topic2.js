/*
 * Grade 7 · Topic 2 Test Jeopardy — Analyze and Use Proportional Relationships
 *
 * Six categories, five point values, and TWO questions for every tile.
 * Each new game picks one of the two, so the board changes from game to game.
 * These questions are new: none come from the test, the study reviews, or the other Topic 2 game.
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
    id: 'g7-topic2',
    grade: 7,
    title: 'Topic 2 Test Jeopardy',
    subtitle: 'Analyze and Use Proportional Relationships',
    values: [100, 200, 300, 400, 500],

    categories: [
      /* ------------------------------------------------------------------ */
      {
        name: 'Find k',
        tiles: [
          [
            {
              q: m`What is the constant of proportionality in $y = 9x$?`, a: m`$k = 9$`, key: '9',
              steps: [m`$y = kx$ has $k$ in front of $x$.`, m`Here $k = 9$.`]
            },
            {
              q: m`What is the constant of proportionality in $y = 0.8x$?`, a: m`$k = 0.8$`, key: '0.8',
              steps: [m`$y = kx$ has $k$ in front of $x$.`, m`Here $k = 0.8$.`]
            }
          ],
          [
            {
              q: m`What is the constant of proportionality in $y = \frac{x}{3}$?`, a: m`$k = \frac{1}{3}$`, key: '1/3',
              steps: [m`$\frac{x}{3} = \frac{1}{3}x$`, m`So $k = \frac{1}{3}$.`]
            },
            {
              q: m`What is the constant of proportionality in $y = \frac{x}{10}$? Write it as a decimal.`, a: m`$k = 0.1$`, key: '0.1',
              steps: [m`$\frac{x}{10} = \frac{1}{10}x$`, m`$\frac{1}{10} = 0.1$`]
            }
          ],
          [
            {
              q: m`A proportional graph passes through $(6, 21)$. What is $k$?`, a: m`$k = 3.5$`, key: '3.5',
              steps: [m`$k = \frac{y}{x}$`, m`$\frac{21}{6} = 3.5$`]
            },
            {
              q: m`A proportional graph passes through $(8, 2)$. What is $k$?`, a: m`$k = 0.25$`, key: '0.25',
              steps: [m`$k = \frac{y}{x}$`, m`$\frac{2}{8} = 0.25$`]
            }
          ],
          [
            {
              q: m`$y = kx$ passes through $(\frac{1}{2}, \frac{5}{8})$. What is $k$?`, a: m`$k = 1\frac{1}{4}$`, key: '1 1/4',
              steps: [m`$k = \frac{5}{8} \div \frac{1}{2} = \frac{5}{8} \times 2$`, m`$= \frac{10}{8} = 1\frac{1}{4}$`]
            },
            {
              q: m`$y = kx$ passes through $(\frac{3}{4}, \frac{1}{2})$. What is $k$?`, a: m`$k = \frac{2}{3}$`, key: '2/3',
              steps: [m`$k = \frac{1}{2} \div \frac{3}{4} = \frac{1}{2} \times \frac{4}{3}$`, m`$= \frac{4}{6} = \frac{2}{3}$`]
            }
          ],
          [
            {
              q: m`$4y = 18x$. Solve for $y$. What is $k$?`, a: m`$k = 4.5$ ($y = 4.5x$)`, key: '4.5',
              steps: [m`Divide both sides by 4: $y = \frac{18}{4}x$`, m`$\frac{18}{4} = 4.5$`]
            },
            {
              q: m`$5y = 2x$. Solve for $y$. What is $k$?`, a: m`$k = 0.4$ ($y = 0.4x$)`, key: '0.4',
              steps: [m`Divide both sides by 5: $y = \frac{2}{5}x$`, m`$\frac{2}{5} = 0.4$`]
            }
          ]
        ]
      },
      /* ------------------------------------------------------------------ */
      {
        name: 'Tables',
        tiles: [
          [
            {
              q: m`The table is proportional. $x$: 3, 5 $\;$ $y$: 12, 20. What is $y$ when $x = 9$?`, a: m`$y = 36$`, key: '36',
              steps: [m`$k = 12 \div 3 = 4$`, m`$4 \times 9 = 36$`]
            },
            {
              q: m`The table is proportional. $x$: 2, 7 $\;$ $y$: 10, 35. What is $y$ when $x = 11$?`, a: m`$y = 55$`, key: '55',
              steps: [m`$k = 10 \div 2 = 5$`, m`$5 \times 11 = 55$`]
            }
          ],
          [
            {
              q: m`Hours: 2, 3, 6 $\;$ Pay: \$28, \$42, \$84. What is the pay per hour?`, a: m`\$14 per hour`, key: '14',
              steps: [m`$28 \div 2 = 14$`, m`Check: $84 \div 6 = 14$ ✓`]
            },
            {
              q: m`Bags: 4, 6, 10 $\;$ Apples: 22, 33, 55. How many apples per bag?`, a: m`$5.5$ apples per bag`, key: '5.5',
              steps: [m`$22 \div 4 = 5.5$`, m`Check: $55 \div 10 = 5.5$ ✓`]
            }
          ],
          [
            {
              q: m`$x$: 4, 6, 10 $\;$ $y$: 6, 9, 14. Which column breaks the pattern? Give its $x$.`, a: m`$x = 10$ ($\frac{14}{10} \ne 1.5$)`, key: '10',
              steps: [m`$\frac{6}{4} = \frac{9}{6} = 1.5$`, m`$\frac{14}{10} = 1.4$, so $x = 10$ breaks it. Not proportional.`]
            },
            {
              q: m`$x$: 2, 5, 8 $\;$ $y$: 7, 17.5, 30. Which column breaks the pattern? Give its $x$.`, a: m`$x = 8$ ($\frac{30}{8} \ne 3.5$)`, key: '8',
              steps: [m`$\frac{7}{2} = \frac{17.5}{5} = 3.5$`, m`$\frac{30}{8} = 3.75$, so $x = 8$ breaks it. Not proportional.`]
            }
          ],
          [
            {
              q: m`The table is proportional. Miles: 3, 7.5 $\;$ Minutes: 20, ?. Find the missing minutes.`, a: m`$50$ minutes`, key: '50',
              steps: [m`Minutes per mile: $\frac{20}{3}$`, m`$\frac{20}{3} \times 7.5 = 50$`]
            },
            {
              q: m`The table is proportional. Cups: 4, 10 $\;$ Servings: 6, ?. Find the missing servings.`, a: m`$15$ servings`, key: '15',
              steps: [m`Servings per cup: $\frac{6}{4} = 1.5$`, m`$1.5 \times 10 = 15$`]
            }
          ],
          [
            {
              q: m`The table is proportional. $x$: $\frac{1}{2}$, $1\frac{1}{2}$ $\;$ $y$: $\frac{1}{3}$, ?. Find the missing $y$.`, a: m`$y = 1$`, key: '1',
              steps: [m`$k = \frac{1}{3} \div \frac{1}{2} = \frac{2}{3}$`, m`$\frac{2}{3} \times 1\frac{1}{2} = \frac{2}{3} \times \frac{3}{2} = 1$`]
            },
            {
              q: m`The table is proportional. $x$: $\frac{1}{4}$, $2\frac{1}{2}$ $\;$ $y$: $\frac{3}{8}$, ?. Find the missing $y$.`, a: m`$y = 3\frac{3}{4}$`, key: '3 3/4',
              steps: [m`$k = \frac{3}{8} \div \frac{1}{4} = \frac{3}{2}$`, m`$\frac{3}{2} \times \frac{5}{2} = \frac{15}{4} = 3\frac{3}{4}$`]
            }
          ]
        ]
      },
      /* ------------------------------------------------------------------ */
      {
        name: 'Graphs',
        tiles: [
          [
            {
              q: m`A proportional graph shows the cost of tickets. It passes through $(1, 12)$. What does one ticket cost?`, a: m`\$12`, key: '12',
              steps: [m`The point $(1, r)$ shows the unit rate.`, m`1 ticket costs \$12.`]
            },
            {
              q: m`A proportional graph shows miles walked. It passes through $(1, 3)$. How many miles per hour?`, a: m`$3$ miles per hour`, key: '3',
              steps: [m`The point $(1, r)$ shows the unit rate.`, m`3 miles in 1 hour.`]
            }
          ],
          [
            {
              q: m`A proportional graph passes through $(5, 40)$. What $y$-value goes with $x = 1$?`, a: m`$8$, the point $(1, 8)$`, key: '8',
              steps: [m`$k = \frac{40}{5} = 8$`, m`So the graph passes through $(1, 8)$.`]
            },
            {
              q: m`A proportional graph passes through $(4, 6)$. What $y$-value goes with $x = 1$?`, a: m`$1.5$, the point $(1, 1.5)$`, key: '1.5',
              steps: [m`$k = \frac{6}{4} = 1.5$`, m`So the graph passes through $(1, 1.5)$.`]
            }
          ],
          [
            {
              q: m`A straight-line graph passes through $(0, 0)$ and $(3, 24)$. What is $y$ when $x = 7$?`, a: m`$y = 56$`, key: '56',
              steps: [m`$k = 24 \div 3 = 8$`, m`$y = 8 \times 7 = 56$`]
            },
            {
              q: m`A straight-line graph passes through $(0, 0)$ and $(6, 9)$. What is $y$ when $x = 10$?`, a: m`$y = 15$`, key: '15',
              steps: [m`$k = 9 \div 6 = 1.5$`, m`$y = 1.5 \times 10 = 15$`]
            }
          ],
          [
            {
              q: m`A line passes through $(0, 4)$ and $(2, 10)$. What is $\frac{y}{x}$ at $(2, 10)$? Is the line proportional?`, a: m`$5$; not proportional`, key: '5',
              steps: [m`$\frac{10}{2} = 5$`, m`But the line crosses the $y$-axis at 4, not 0, so it is **not** proportional.`]
            },
            {
              q: m`A line passes through $(0, 5)$ and $(4, 13)$. What is $\frac{y}{x}$ at $(4, 13)$? Is the line proportional?`, a: m`$3.25$; not proportional`, key: '3.25',
              steps: [m`$\frac{13}{4} = 3.25$`, m`But the line starts at $(0, 5)$, not the origin, so it is **not** proportional.`]
            }
          ],
          [
            {
              q: m`A proportional graph of pounds ($x$) and cost ($y$) passes through $(2.5, 8.75)$. How many pounds can you buy for \$21?`, a: m`$6$ pounds`, key: '6',
              steps: [m`$k = 8.75 \div 2.5 = 3.5$ dollars per pound`, m`$21 \div 3.5 = 6$ pounds`]
            },
            {
              q: m`A proportional graph of hours ($x$) and miles ($y$) passes through $(1.5, 93)$. How many hours to go 155 miles?`, a: m`$2.5$ hours`, key: '2.5',
              steps: [m`$k = 93 \div 1.5 = 62$ miles per hour`, m`$155 \div 62 = 2.5$ hours`]
            }
          ]
        ]
      },
      /* ------------------------------------------------------------------ */
      {
        name: 'Equations',
        tiles: [
          [
            {
              q: m`Muffins cost \$3 each. Write $c = kn$ for the cost $c$ of $n$ muffins. What is $k$?`, a: m`$c = 3n$`, key: '3',
              steps: [m`$k$ is the cost of 1 muffin.`, m`$k = 3$, so $c = 3n$.`]
            },
            {
              q: m`A fan spins 20 times every second. Write $r = ks$ for $r$ spins in $s$ seconds. What is $k$?`, a: m`$r = 20s$`, key: '20',
              steps: [m`$k$ is the spins in 1 second.`, m`$k = 20$, so $r = 20s$.`]
            }
          ],
          [
            {
              q: m`Tea costs \$15 for 4 boxes. Write $c = kb$. What is $k$?`, a: m`$c = 3.75b$`, key: '3.75',
              steps: [m`$k = 15 \div 4$`, m`$= 3.75$, so $c = 3.75b$.`]
            },
            {
              q: m`A car goes 156 miles in 3 hours. Write $d = kt$. What is $k$?`, a: m`$d = 52t$`, key: '52',
              steps: [m`$k = 156 \div 3$`, m`$= 52$, so $d = 52t$.`]
            }
          ],
          [
            {
              q: m`If $y = 5x$, then $x = ky$. What is $k$?`, a: m`$x = \frac{1}{5}y$, $k = \frac{1}{5}$`, key: '1/5',
              steps: [m`Divide both sides of $y = 5x$ by 5.`, m`$\frac{y}{5} = x$, so $k = \frac{1}{5}$.`]
            },
            {
              q: m`If $y = 0.5x$, then $x = ky$. What is $k$?`, a: m`$x = 2y$, $k = 2$`, key: '2',
              steps: [m`Divide both sides of $y = 0.5x$ by 0.5.`, m`$\frac{y}{0.5} = 2y = x$, so $k = 2$.`]
            }
          ],
          [
            {
              q: m`Juice: 3 cups of orange for every 2 cups of mango. Write $o = km$. What is $k$?`, a: m`$o = 1.5m$`, key: '1.5',
              steps: [m`Orange per cup of mango: $\frac{3}{2}$`, m`$k = 1.5$, so $o = 1.5m$.`]
            },
            {
              q: m`Trail mix: 5 cups of cereal for every 4 cups of nuts. Write $c = kn$. What is $k$?`, a: m`$c = 1.25n$`, key: '1.25',
              steps: [m`Cereal per cup of nuts: $\frac{5}{4}$`, m`$k = 1.25$, so $c = 1.25n$.`]
            }
          ],
          [
            {
              q: m`A printer makes 8 copies in 12 seconds. Write $s = kc$ for seconds $s$ for $c$ copies. What is $k$?`, a: m`$s = 1.5c$`, key: '1.5',
              steps: [m`Seconds per copy: $\frac{12}{8}$`, m`$k = 1.5$, so $s = 1.5c$.`]
            },
            {
              q: m`A pump fills 15 buckets in 6 minutes. Write $t = kb$ for the minutes $t$ to fill $b$ buckets. What is $k$?`, a: m`$t = 0.4b$`, key: '0.4',
              steps: [m`Minutes per bucket: $\frac{6}{15}$`, m`$k = 0.4$, so $t = 0.4b$.`]
            }
          ]
        ]
      },
      /* ------------------------------------------------------------------ */
      {
        name: 'Fraction Recipes',
        tiles: [
          [
            {
              q: m`A recipe uses $\frac{1}{2}$ cup of milk for 1 cup of flour. How much milk for 6 cups of flour?`, a: m`$3$ cups`, key: '3',
              steps: [m`Milk per cup of flour: $\frac{1}{2}$`, m`$\frac{1}{2} \times 6 = 3$ cups`]
            },
            {
              q: m`A smoothie uses $\frac{1}{3}$ cup of yogurt for 1 banana. How much yogurt for 9 bananas?`, a: m`$3$ cups`, key: '3',
              steps: [m`Yogurt per banana: $\frac{1}{3}$ cup`, m`$\frac{1}{3} \times 9 = 3$ cups`]
            }
          ],
          [
            {
              q: m`A recipe uses $\frac{1}{4}$ cup of butter for every $\frac{1}{2}$ cup of sugar. How much butter per cup of sugar?`, a: m`$\frac{1}{2}$ cup`, key: '1/2',
              steps: [m`$\frac{1}{4} \div \frac{1}{2} = \frac{1}{4} \times 2$`, m`$= \frac{1}{2}$ cup`]
            },
            {
              q: m`A drink uses $\frac{1}{3}$ cup of mix for every $\frac{2}{3}$ cup of water. How much mix per cup of water?`, a: m`$\frac{1}{2}$ cup`, key: '1/2',
              steps: [m`$\frac{1}{3} \div \frac{2}{3} = \frac{1}{3} \times \frac{3}{2}$`, m`$= \frac{1}{2}$ cup`]
            }
          ],
          [
            {
              q: m`Glue uses $\frac{3}{4}$ cup of flour for every $\frac{1}{2}$ cup of water. How much flour for 3 cups of water?`, a: m`$4\frac{1}{2}$ cups`, key: '4 1/2',
              steps: [m`Flour per cup of water: $\frac{3}{4} \div \frac{1}{2} = 1\frac{1}{2}$`, m`$1\frac{1}{2} \times 3 = 4\frac{1}{2}$ cups`]
            },
            {
              q: m`Dough uses $\frac{2}{3}$ cup of water for every $\frac{1}{3}$ cup of oil. How much water for $2\frac{1}{2}$ cups of oil?`, a: m`$5$ cups`, key: '5',
              steps: [m`Water per cup of oil: $\frac{2}{3} \div \frac{1}{3} = 2$`, m`$2 \times 2\frac{1}{2} = 5$ cups`]
            }
          ],
          [
            {
              q: m`Slime uses $\frac{1}{2}$ cup of glue for every $\frac{1}{8}$ cup of starch. How much glue for $\frac{3}{4}$ cup of starch?`, a: m`$3$ cups`, key: '3',
              steps: [m`Glue per cup of starch: $\frac{1}{2} \div \frac{1}{8} = 4$`, m`$4 \times \frac{3}{4} = 3$ cups`]
            },
            {
              q: m`Dressing uses $\frac{3}{8}$ cup of oil for every $\frac{1}{4}$ cup of lemon juice. How much oil for $1\frac{1}{3}$ cups of lemon juice?`, a: m`$2$ cups`, key: '2',
              steps: [m`Oil per cup of lemon: $\frac{3}{8} \div \frac{1}{4} = \frac{3}{2}$`, m`$\frac{3}{2} \times \frac{4}{3} = 2$ cups`]
            }
          ],
          [
            {
              q: m`Paint uses $\frac{2}{5}$ gallon of red for every $\frac{3}{10}$ gallon of yellow. How much **yellow** goes with 4 gallons of red?`, a: m`$3$ gallons`, key: '3',
              steps: [m`Yellow per gallon of red: $\frac{3}{10} \div \frac{2}{5} = \frac{3}{4}$`, m`$\frac{3}{4} \times 4 = 3$ gallons`]
            },
            {
              q: m`Punch uses $\frac{5}{6}$ quart of juice for every $\frac{1}{3}$ quart of soda. How much **soda** goes with 5 quarts of juice?`, a: m`$2$ quarts`, key: '2',
              steps: [m`Soda per quart of juice: $\frac{1}{3} \div \frac{5}{6} = \frac{2}{5}$`, m`$\frac{2}{5} \times 5 = 2$ quarts`]
            }
          ]
        ]
      },
      /* ------------------------------------------------------------------ */
      {
        name: 'Compare Rates',
        tiles: [
          [
            {
              q: m`Ty runs 12 laps in 6 minutes. Zoe runs 15 laps in 5 minutes. Who runs more laps per minute, and how many more?`, a: m`Zoe, 1 more lap per minute`, key: '1',
              steps: [m`Ty: $12 \div 6 = 2$. $\;$ Zoe: $15 \div 5 = 3$.`, m`$3 - 2 = 1$, so Zoe.`]
            },
            {
              q: m`Pump A fills 40 gallons in 8 minutes. Pump B fills 36 gallons in 6 minutes. How many more gallons per minute does Pump B fill?`, a: m`$1$ more gallon per minute`, key: '1',
              steps: [m`A: $40 \div 8 = 5$. $\;$ B: $36 \div 6 = 6$.`, m`$6 - 5 = 1$`]
            }
          ],
          [
            {
              q: m`Recipe A uses 2.4 cups of sugar for 12 cookies. Recipe B uses 2.7 cups for 9 cookies. How much more sugar per cookie does Recipe B use?`, a: m`$0.1$ cup more`, key: '0.1',
              steps: [m`A: $2.4 \div 12 = 0.2$. $\;$ B: $2.7 \div 9 = 0.3$.`, m`$0.3 - 0.2 = 0.1$ cup`]
            },
            {
              q: m`Team A drinks 4.8 liters for 6 players. Team B drinks 6.3 liters for 7 players. How much more per player does Team B drink?`, a: m`$0.1$ liter more`, key: '0.1',
              steps: [m`A: $4.8 \div 6 = 0.8$. $\;$ B: $6.3 \div 7 = 0.9$.`, m`$0.9 - 0.8 = 0.1$ liter`]
            }
          ],
          [
            {
              q: m`Kit walks $\frac{1}{2}$ mile in $\frac{1}{6}$ hour. Lin walks $\frac{3}{4}$ mile in $\frac{1}{4}$ hour. Who is faster?`, a: m`Same speed: 3 miles per hour each`, key: '3',
              steps: [m`Kit: $\frac{1}{2} \times 6 = 3$ mph`, m`Lin: $\frac{3}{4} \times 4 = 3$ mph, so they walk at the same speed.`]
            },
            {
              q: m`Ann swims $\frac{2}{5}$ mile in $\frac{1}{5}$ hour. Ben swims $\frac{1}{2}$ mile in $\frac{1}{3}$ hour. How many more miles per hour does Ann swim?`, a: m`Ann, $\frac{1}{2}$ mile per hour more`, key: '1/2',
              steps: [m`Ann: $\frac{2}{5} \times 5 = 2$ mph. $\;$ Ben: $\frac{1}{2} \times 3 = 1\frac{1}{2}$ mph.`, m`$2 - 1\frac{1}{2} = \frac{1}{2}$`]
            }
          ],
          [
            {
              q: m`Jet A flies 1,850 miles in 4 hours. Jet B flies 2,820 miles in 6 hours. How many more miles per hour does Jet B fly?`, a: m`$7.5$ more miles per hour`, key: '7.5',
              steps: [m`A: $1{,}850 \div 4 = 462.5$. $\;$ B: $2{,}820 \div 6 = 470$.`, m`$470 - 462.5 = 7.5$`]
            },
            {
              q: m`Printer A prints 330 pages in 15 minutes. Printer B prints 460 pages in 20 minutes. How many more pages per minute does Printer B print?`, a: m`$1$ more page per minute`, key: '1',
              steps: [m`A: $330 \div 15 = 22$. $\;$ B: $460 \div 20 = 23$.`, m`$23 - 22 = 1$`]
            }
          ],
          [
            {
              q: m`Car A: $y = 28x$ miles for $x$ gallons. Car B goes 186 miles on 6 gallons. How many more miles per gallon does Car B get?`, a: m`$3$ more miles per gallon`, key: '3',
              steps: [m`A: $k = 28$. $\;$ B: $186 \div 6 = 31$.`, m`$31 - 28 = 3$`]
            },
            {
              q: m`Worker A: $y = 16.5x$ dollars for $x$ hours. Worker B earns \$136 for 8 hours. How much more per hour does Worker B earn?`, a: m`\$0.50 more per hour`, key: '0.5',
              steps: [m`A: $k = 16.50$. $\;$ B: $136 \div 8 = 17$.`, m`$17 - 16.50 = 0.50$`]
            }
          ]
        ]
      }
    ],

    finals: [
      {
        category: 'Graphs',
        q: m`A proportional graph shows the cost $y$ of $x$ pounds of cherries. It passes through $(3, 10.50)$. What do $7\frac{1}{2}$ pounds cost?`,
        a: m`\$26.25`,
        key: '26.25',
        steps: [
          m`$k = 10.50 \div 3 = 3.50$ dollars per pound`,
          m`$y = 3.5 \times 7.5$`,
          m`$= 26.25$, so \$26.25`
        ]
      },
      {
        category: 'Fraction Recipes',
        q: m`A trail mix uses $\frac{2}{3}$ cup of nuts for every $\frac{1}{4}$ cup of raisins. How many cups of nuts go with $2\frac{1}{4}$ cups of raisins?`,
        a: m`$6$ cups of nuts`,
        key: '6',
        steps: [
          m`Nuts per cup of raisins: $\frac{2}{3} \div \frac{1}{4} = \frac{8}{3}$`,
          m`$\frac{8}{3} \times 2\frac{1}{4} = \frac{8}{3} \times \frac{9}{4}$`,
          m`$= \frac{72}{12} = 6$ cups`
        ]
      },
      {
        category: 'Compare Rates',
        q: m`Store A sells 6 pounds of apples for \$4.80. Store B sells 12 pounds for \$10.80. How much more per pound does Store B charge?`,
        a: m`\$0.10 more per pound`,
        key: '0.1',
        steps: [
          m`A: $4.80 \div 6 = 0.80$`,
          m`B: $10.80 \div 12 = 0.90$`,
          m`$0.90 - 0.80 = 0.10$, so \$0.10 more per pound.`
        ]
      }
    ]
  });
})();
