/*
 * Grade 6 · Topic 5 Mid-Topic Jeopardy — Ratios, Ratio Tables, and Graphs
 *
 * Six categories, five point values, and TWO questions for every tile.
 * Each new game picks one of the two, so the board changes from game to game.
 * These questions are new: none come from the quiz, the tests, or the study review.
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
    id: 'g6-topic5-mid',
    grade: 6,
    title: 'Topic 5 Mid-Topic Jeopardy',
    subtitle: 'Ratios, Ratio Tables, and Graphs',
    values: [100, 200, 300, 400, 500],

    categories: [
      /* ------------------------------------------------------------------ */
      {
        name: 'Write the Ratio',
        tiles: [
          [
            {
              q: m`There are 4 apples and 9 oranges. Write the ratio of apples to oranges.`, a: m`$4:9$`, key: '4/9',
              steps: [m`Apples come first: 4. Oranges second: 9.`, m`$4:9$, 4 to 9, or $\frac{4}{9}$`]
            },
            {
              q: m`There are 7 dogs and 3 cats. Write the ratio of cats to dogs.`, a: m`$3:7$`, key: '3/7',
              steps: [m`Cats come first: 3. Dogs second: 7.`, m`$3:7$, 3 to 7, or $\frac{3}{7}$`]
            }
          ],
          [
            {
              q: m`A class has 12 boys and 14 girls. Write the ratio of boys to all students.`, a: m`$12:26$ (or $6:13$)`, key: '12/26',
              steps: [m`All students: $12 + 14 = 26$`, m`Boys to all: $12:26$, which simplifies to $6:13$`]
            },
            {
              q: m`A pond has 5 ducks and 15 geese. Write the ratio of geese to all the birds.`, a: m`$15:20$ (or $3:4$)`, key: '15/20',
              steps: [m`All birds: $5 + 15 = 20$`, m`Geese to all: $15:20$, which simplifies to $3:4$`]
            }
          ],
          [
            {
              q: m`Write the ratio "8 to 20" in simplest form.`, a: m`$2:5$`, key: '2/5',
              steps: [m`The GCF of 8 and 20 is 4.`, m`$8 \div 4 = 2$, $\;20 \div 4 = 5$: $\;2:5$`]
            },
            {
              q: m`Write the ratio "18 to 24" in simplest form.`, a: m`$3:4$`, key: '3/4',
              steps: [m`The GCF of 18 and 24 is 6.`, m`$18 \div 6 = 3$, $\;24 \div 6 = 4$: $\;3:4$`]
            }
          ],
          [
            {
              q: m`A jar has 6 red, 4 blue, and 5 green beads. Write the ratio of red and blue beads together to green beads.`, a: m`$10:5$ (or $2:1$)`, key: '10/5',
              steps: [m`Red and blue: $6 + 4 = 10$`, m`To green: $10:5$, which simplifies to $2:1$`]
            },
            {
              q: m`A drawer has 3 black, 8 white, and 5 gray socks. Write the ratio of gray socks to all the socks.`, a: m`$5:16$`, key: '5/16',
              steps: [m`All socks: $3 + 8 + 5 = 16$`, m`Gray to all: $5:16$`]
            }
          ],
          [
            {
              q: m`The ratio of boys to girls in a club is $2:3$. What is the ratio of girls to **all** members?`, a: m`$3:5$`, key: '3/5',
              steps: [m`For every 2 boys there are 3 girls, so every group has $2 + 3 = 5$ members.`, m`Girls to all: $3:5$`]
            },
            {
              q: m`The ratio of wins to losses is $5:4$. What is the ratio of wins to **all** games? (No ties.)`, a: m`$5:9$`, key: '5/9',
              steps: [m`Every 5 wins come with 4 losses: $5 + 4 = 9$ games.`, m`Wins to all games: $5:9$`]
            }
          ]
        ]
      },

      /* ------------------------------------------------------------------ */
      {
        name: 'Equivalent Ratios',
        tiles: [
          [
            {
              q: m`Fill in the blank: $\;1:4 = 3:\;?$`, a: m`$12$`, key: '12',
              steps: [m`$1 \times 3 = 3$`, m`$4 \times 3 = 12$`]
            },
            {
              q: m`Fill in the blank: $\;2:5 = 10:\;?$`, a: m`$25$`, key: '25',
              steps: [m`$2 \times 5 = 10$`, m`$5 \times 5 = 25$`]
            }
          ],
          [
            {
              q: m`Fill in the blank: $\;?:9 = 28:36$`, a: m`$7$`, key: '7',
              steps: [m`$36 \div 4 = 9$`, m`$28 \div 4 = 7$`]
            },
            {
              q: m`Fill in the blank: $\;?:6 = 35:42$`, a: m`$5$`, key: '5',
              steps: [m`$42 \div 7 = 6$`, m`$35 \div 7 = 5$`]
            }
          ],
          [
            {
              q: m`True or false: $3:8$ and $9:24$ are equivalent.`, a: 'True', key: '9/24',
              steps: [m`$3 \times 3 = 9$ and $8 \times 3 = 24$.`, m`Both terms were multiplied by 3. **True.**`]
            },
            {
              q: m`True or false: $4:7$ and $8:11$ are equivalent.`, a: 'False', key: '8/11',
              steps: [m`$4 \times 2 = 8$, but $7 \times 2 = 14$, not 11.`, m`4 was added instead. **False.**`]
            }
          ],
          [
            {
              q: m`Write two ratios equivalent to $6:10$: one with smaller numbers and one with larger numbers.`, a: m`Sample: $3:5$ and $12:20$`, key: '3/5',
              steps: [m`Divide both terms by 2: $3:5$`, m`Multiply both terms by 2: $12:20$`]
            },
            {
              q: m`Write two ratios equivalent to $8:12$: one with smaller numbers and one with larger numbers.`, a: m`Sample: $2:3$ and $16:24$`, key: '2/3',
              steps: [m`Divide both terms by 4: $2:3$`, m`Multiply both terms by 2: $16:24$`]
            }
          ],
          [
            {
              q: m`A shelter has 5 cats for every 7 dogs. It has 60 animals in all. How many cats are there?`, a: m`$25$ cats`, key: '25',
              steps: [m`Each group of 5 cats and 7 dogs has 12 animals.`, m`$60 \div 12 = 5$ groups`, m`$5 \times 5 = 25$ cats`]
            },
            {
              q: m`A bag has 3 red marbles for every 5 blue marbles. It has 48 marbles in all. How many blue marbles are there?`, a: m`$30$ blue marbles`, key: '30',
              steps: [m`Each group of 3 red and 5 blue has 8 marbles.`, m`$48 \div 8 = 6$ groups`, m`$5 \times 6 = 30$ blue marbles`]
            }
          ]
        ]
      },

      /* ------------------------------------------------------------------ */
      {
        name: 'Ratio Tables',
        tiles: [
          [
            {
              q: m`Ratio table: $\;$ Cups: 2, 4, 6 $\quad$ Cookies: 12, 24, ? $\quad$ Find the missing number.`, a: m`$36$`, key: '36',
              steps: [m`$6 = 2 \times 3$`, m`$12 \times 3 = 36$`]
            },
            {
              q: m`Ratio table: $\;$ Hours: 1, 2, 3 $\quad$ Dollars: 9, 18, ? $\quad$ Find the missing number.`, a: m`$27$`, key: '27',
              steps: [m`Each hour adds \$9.`, m`$9 \times 3 = 27$`]
            }
          ],
          [
            {
              q: m`Ratio table: $\;$ Tickets: 4, 8, ? $\quad$ Cost in dollars: 30, 60, 90 $\quad$ Find the missing number.`, a: m`$12$`, key: '12',
              steps: [m`$90 = 30 \times 3$`, m`$4 \times 3 = 12$ tickets`]
            },
            {
              q: m`Ratio table: $\;$ Laps: 5, ?, 15 $\quad$ Minutes: 8, 16, 24 $\quad$ Find the missing number.`, a: m`$10$`, key: '10',
              steps: [m`$16 = 8 \times 2$`, m`$5 \times 2 = 10$ laps`]
            }
          ],
          [
            {
              q: m`Ratio table: $\;$ Gallons: 3, 6, 9, ? $\quad$ Miles: 75, 150, 225, 300 $\quad$ Find the missing number.`, a: m`$12$`, key: '12',
              steps: [m`$300 = 75 \times 4$`, m`$3 \times 4 = 12$ gallons`]
            },
            {
              q: m`Ratio table: $\;$ Bags: 2, 4, 6, 8 $\quad$ Apples: 14, 28, ?, 56 $\quad$ Find the missing number.`, a: m`$42$`, key: '42',
              steps: [m`$6 = 2 \times 3$`, m`$14 \times 3 = 42$ apples`]
            }
          ],
          [
            {
              q: m`A recipe uses 3 eggs for every 2 cups of milk. Use a ratio table to find the eggs for 10 cups of milk.`, a: m`$15$ eggs`, key: '15',
              steps: [m`Milk: 2, 4, 6, 8, 10 $\quad$ Eggs: 3, 6, 9, 12, 15`, m`$10 = 2 \times 5$, so $3 \times 5 = 15$ eggs`]
            },
            {
              q: m`A bike shop sells 4 helmets for every 7 bikes. Use a ratio table to find the helmets sold with 35 bikes.`, a: m`$20$ helmets`, key: '20',
              steps: [m`Bikes: 7, 14, 21, 28, 35 $\quad$ Helmets: 4, 8, 12, 16, 20`, m`$35 = 7 \times 5$, so $4 \times 5 = 20$ helmets`]
            }
          ],
          [
            {
              q: m`Ratio table: $\;$ Pounds: 6, 9, 15 $\quad$ Cost in dollars: 10, 15, ? $\quad$ Find the missing number. (Hint: add columns.)`, a: m`$25$`, key: '25',
              steps: [m`$15 = 6 + 9$ pounds`, m`So the cost is $10 + 15 = 25$ dollars.`]
            },
            {
              q: m`Ratio table: $\;$ Minutes: 4, 6, 10 $\quad$ Pages: 6, 9, ? $\quad$ Find the missing number. (Hint: add columns.)`, a: m`$15$`, key: '15',
              steps: [m`$10 = 4 + 6$ minutes`, m`So the pages are $6 + 9 = 15$.`]
            }
          ]
        ]
      },

      /* ------------------------------------------------------------------ */
      {
        name: 'Compare Ratios',
        tiles: [
          [
            {
              q: m`Which is greater: $1:2$ or $1:3$?`, a: m`$1:2$`, key: '1/2',
              steps: [m`$\frac{1}{2} = 0.5$ and $\frac{1}{3} \approx 0.33$`, m`$1:2$ is greater.`]
            },
            {
              q: m`Which is greater: $3:4$ or $2:4$?`, a: m`$3:4$`, key: '3/4',
              steps: [m`Both compare to 4.`, m`3 is more than 2, so $3:4$ is greater.`]
            }
          ],
          [
            {
              q: m`Which is greater: $2:5$ or $3:10$?`, a: m`$2:5$`, key: '2/5',
              steps: [m`$2:5 = 4:10$`, m`$4:10$ is greater than $3:10$, so $2:5$ is greater.`]
            },
            {
              q: m`Which is greater: $5:6$ or $7:12$?`, a: m`$5:6$`, key: '5/6',
              steps: [m`$5:6 = 10:12$`, m`$10:12$ is greater than $7:12$, so $5:6$ is greater.`]
            }
          ],
          [
            {
              q: m`Team A won 6 of 10 games. Team B won 8 of 16 games. Which team has the greater ratio of wins to games?`, a: 'Team A', key: '6/10',
              steps: [m`A: $\frac{6}{10} = 0.6$ $\quad$ B: $\frac{8}{16} = 0.5$`, m`**Team A**`]
            },
            {
              q: m`Kit saved \$12 of \$20 earned. Lin saved \$15 of \$30 earned. Who saved the greater ratio of money?`, a: 'Kit', key: '12/20',
              steps: [m`Kit: $\frac{12}{20} = 0.6$ $\quad$ Lin: $\frac{15}{30} = 0.5$`, m`**Kit**`]
            }
          ],
          [
            {
              q: m`Recipe A: 3 cups of sugar for 4 cups of flour. Recipe B: 4 cups of sugar for 6 cups of flour. Which is sweeter (more sugar per flour)?`, a: 'Recipe A', key: '3/4',
              steps: [m`Use 12 cups of flour: A needs 9 cups of sugar, B needs 8.`, m`**Recipe A** is sweeter.`]
            },
            {
              q: m`Store A sells 5 pens for every 3 pencils. Store B sells 7 pens for every 5 pencils. Which has the greater ratio of pens to pencils?`, a: 'Store A', key: '5/3',
              steps: [m`Use 15 pencils: A sells 25 pens, B sells 21 pens.`, m`**Store A**`]
            }
          ],
          [
            {
              q: m`Put in order from least to greatest: $\;2:3, \;3:5, \;5:6$`, a: m`$3:5, \;2:3, \;5:6$`, key: '3/5',
              steps: [m`$\frac{3}{5} = 0.6$, $\;\frac{2}{3} \approx 0.67$, $\;\frac{5}{6} \approx 0.83$`, m`$3:5, \;2:3, \;5:6$`]
            },
            {
              q: m`Put in order from least to greatest: $\;3:4, \;7:10, \;4:5$`, a: m`$7:10, \;3:4, \;4:5$`, key: '7/10',
              steps: [m`$\frac{7}{10} = 0.7$, $\;\frac{3}{4} = 0.75$, $\;\frac{4}{5} = 0.8$`, m`$7:10, \;3:4, \;4:5$`]
            }
          ]
        ]
      },

      /* ------------------------------------------------------------------ */
      {
        name: 'Ratios on a Graph',
        tiles: [
          [
            {
              q: m`A ratio table has the column (Days 2, Inches 5). What ordered pair do you plot?`, a: m`$(2, 5)$`, key: '2',
              steps: [m`The first quantity is $x$, the second is $y$.`, m`$(2, 5)$`]
            },
            {
              q: m`A ratio table has the column (Hours 3, Miles 12). What ordered pair do you plot?`, a: m`$(3, 12)$`, key: '3',
              steps: [m`The first quantity is $x$, the second is $y$.`, m`$(3, 12)$`]
            }
          ],
          [
            {
              q: m`A graph of equivalent ratios has the points $(1, 4)$ and $(2, 8)$. What is the next point at $x = 3$?`, a: m`$(3, 12)$`, key: '12',
              steps: [m`The ratio is $1:4$, so $y$ is 4 times $x$.`, m`$3 \times 4 = 12$: $\;(3, 12)$`]
            },
            {
              q: m`A graph of equivalent ratios has the points $(2, 3)$ and $(4, 6)$. What is the next point at $x = 6$?`, a: m`$(6, 9)$`, key: '9',
              steps: [m`The ratio is $2:3$.`, m`$6 = 2 \times 3$, so $y = 3 \times 3 = 9$: $\;(6, 9)$`]
            }
          ],
          [
            {
              q: m`Which point is **not** on the graph of the ratio $1:3$? $\quad (2, 6), \;(4, 12), \;(5, 13), \;(7, 21)$`, a: m`$(5, 13)$`, key: '13',
              steps: [m`On the graph, $y$ is 3 times $x$.`, m`$5 \times 3 = 15$, not 13. So $(5, 13)$ is not on it.`]
            },
            {
              q: m`Which point is **not** on the graph of the ratio $2:5$? $\quad (4, 10), \;(6, 15), \;(8, 18), \;(10, 25)$`, a: m`$(8, 18)$`, key: '18',
              steps: [m`$8 = 2 \times 4$, so $y$ should be $5 \times 4 = 20$.`, m`$(8, 18)$ is not on it.`]
            }
          ],
          [
            {
              q: m`A graph shows points $(3, 6)$, $(6, 12)$, $(9, 18)$. They show minutes ($x$) and pages ($y$). What does $(6, 12)$ mean?`, a: '12 pages in 6 minutes', key: '12',
              steps: [m`$x = 6$ is minutes, $y = 12$ is pages.`, m`12 pages are read in 6 minutes.`]
            },
            {
              q: m`A graph shows points $(2, 7)$, $(4, 14)$, $(6, 21)$. They show hours ($x$) and dollars earned ($y$). What does $(4, 14)$ mean?`, a: m`\$14 earned in 4 hours`, key: '14',
              steps: [m`$x = 4$ is hours, $y = 14$ is dollars.`, m`\$14 is earned in 4 hours.`]
            }
          ],
          [
            {
              q: m`The points on a graph of equivalent ratios include $(4, 10)$. What is the $y$-value when $x = 1$?`, a: m`$2.5$`, key: '2.5',
              steps: [m`Divide both numbers by 4.`, m`$10 \div 4 = 2.5$: $\;(1, 2.5)$`]
            },
            {
              q: m`The points on a graph of equivalent ratios include $(6, 15)$. What is the $y$-value when $x = 10$?`, a: m`$25$`, key: '25',
              steps: [m`Divide by 3: $(2, 5)$. Then multiply by 5.`, m`$5 \times 5 = 25$: $\;(10, 25)$`]
            }
          ]
        ]
      },

      /* ------------------------------------------------------------------ */
      {
        name: 'Ratio Word Problems',
        tiles: [
          [
            {
              q: m`There are 2 teachers for every 25 students. How many teachers are needed for 75 students?`, a: m`$6$ teachers`, key: '6',
              steps: [m`$25 \times 3 = 75$`, m`$2 \times 3 = 6$ teachers`]
            },
            {
              q: m`A recipe uses 4 cups of rice for every 6 cups of water. How much water is needed for 8 cups of rice?`, a: m`$12$ cups`, key: '12',
              steps: [m`$4 \times 2 = 8$`, m`$6 \times 2 = 12$ cups of water`]
            }
          ],
          [
            {
              q: m`A car travels 165 miles in 3 hours. At this rate, how far does it go in 5 hours?`, a: m`$275$ miles`, key: '275',
              steps: [m`1 hour: $165 \div 3 = 55$ miles`, m`5 hours: $55 \times 5 = 275$ miles`]
            },
            {
              q: m`Ella earns \$56 for 7 hours of babysitting. How much does she earn for 4 hours?`, a: m`\$32`, key: '32',
              steps: [m`1 hour: $56 \div 7 = 8$ dollars`, m`4 hours: $8 \times 4 = 32$ dollars`]
            }
          ],
          [
            {
              q: m`The ratio of dogs to cats at a vet is $3:2$. There are 18 dogs. How many cats are there?`, a: m`$12$ cats`, key: '12',
              steps: [m`$3 \times 6 = 18$`, m`$2 \times 6 = 12$ cats`]
            },
            {
              q: m`The ratio of fiction to nonfiction books is $5:3$. There are 24 nonfiction books. How many fiction books are there?`, a: m`$40$ fiction books`, key: '40',
              steps: [m`$3 \times 8 = 24$`, m`$5 \times 8 = 40$ fiction books`]
            }
          ],
          [
            {
              q: m`Lemonade uses 2 cups of mix for every 7 cups of water. Sam uses 6 cups of mix. How many cups of lemonade does he make in all?`, a: m`$27$ cups`, key: '27',
              steps: [m`$2 \times 3 = 6$ cups of mix, so $7 \times 3 = 21$ cups of water`, m`Total: $6 + 21 = 27$ cups`]
            },
            {
              q: m`A trail mix uses 3 cups of nuts for every 4 cups of raisins. Jo uses 12 cups of raisins. How many cups of trail mix does she make?`, a: m`$21$ cups`, key: '21',
              steps: [m`$4 \times 3 = 12$ cups of raisins, so $3 \times 3 = 9$ cups of nuts`, m`Total: $9 + 12 = 21$ cups`]
            }
          ],
          [
            {
              q: m`The ratio of boys to girls on a trip is $4:5$. There are 8 more girls than boys. How many students are on the trip?`, a: m`$72$ students`, key: '72',
              steps: [m`In each group of $4 + 5 = 9$, there is 1 more girl than boys.`, m`8 more girls means 8 groups.`, m`$9 \times 8 = 72$ students`]
            },
            {
              q: m`The ratio of red to blue cars is $7:4$. There are 15 more red cars than blue cars. How many red cars are there?`, a: m`$35$ red cars`, key: '35',
              steps: [m`In each group, there are $7 - 4 = 3$ more red cars.`, m`15 more red cars means $15 \div 3 = 5$ groups.`, m`$7 \times 5 = 35$ red cars`]
            }
          ]
        ]
      }
    ],

    finals: [
      {
        category: 'Ratios in the Kitchen',
        q: m`A punch recipe uses 3 cups of juice for every 5 cups of soda. Kai wants to make 40 cups of punch. How many cups of juice and how many cups of soda does he need?`,
        a: m`$15$ cups of juice and $25$ cups of soda`,
        key: '15',
        steps: [
          m`Each batch has $3 + 5 = 8$ cups.`,
          m`$40 \div 8 = 5$ batches`,
          m`Juice: $3 \times 5 = 15$ cups. Soda: $5 \times 5 = 25$ cups.`
        ]
      },
      {
        category: 'Compare Ratios',
        q: m`Gym A has 4 trainers for every 30 members. Gym B has 3 trainers for every 20 members. Which gym has more trainers per member? Use a ratio table with 60 members.`,
        a: m`Gym B (9 trainers vs. 8 for 60 members)`,
        key: '9',
        steps: [
          m`Gym A: $30 \times 2 = 60$, so $4 \times 2 = 8$ trainers.`,
          m`Gym B: $20 \times 3 = 60$, so $3 \times 3 = 9$ trainers.`,
          m`**Gym B** has more trainers for the same number of members.`
        ]
      },
      {
        category: 'Ratios on a Graph',
        q: m`A graph of equivalent ratios passes through $(0, 0)$ and $(6, 4)$. Name the point on the graph with $x = 15$.`,
        a: m`$(15, 10)$`,
        key: '10',
        steps: [
          m`Simplify $6:4$ to $3:2$.`,
          m`$15 = 3 \times 5$, so $y = 2 \times 5 = 10$.`,
          m`The point is $(15, 10)$.`
        ]
      }
    ]
  });
})();
