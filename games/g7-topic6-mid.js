/*
 * Grade 7 · Topic 6 Mid-Topic Jeopardy — Populations, Samples and Inferences (Lessons 6-1 and 6-2)
 *
 * Six categories, five point values, and TWO questions for every tile.
 * Each new game picks one of the two, so the board changes from game to game.
 * These questions are new: none come from the quiz, the lesson quizzes, or the study review.
 *
 *   q      the question
 *   a      the answer shown on screen
 *   steps  a short, step-by-step explanation (shown when "How to solve it" is tapped)
 *   key    the answer in plain form, used only by the checks (a yes/no question is keyed 1 for yes, 0 for no)
 *
 * Text rules:  $...$ is math,  \$ is a dollar sign,  **bold**.
 */
(function () {
  var m = String.raw;

  WDMS.registerGame({
    id: 'g7-topic6-mid',
    grade: 7,
    title: 'Topic 6 Mid-Topic Jeopardy',
    subtitle: 'Populations, Samples and Inferences',
    values: [100, 200, 300, 400, 500],

    categories: [
      /* ------------------------------------------------------------------ */
      {
        name: 'Population or Sample',
        tiles: [
          [
            {
              q: m`A coach asks 18 of the 150 runners in a race about their shoes. How many runners are in the **population**?`, a: m`$150$ runners`, key: '150',
              steps: [m`The population is the whole group the coach wants to learn about.`, m`That is all 150 runners in the race.`]
            },
            {
              q: m`A store asks 35 of its 1,400 customers about its prices. How many customers are in the **sample**?`, a: m`$35$ customers`, key: '35',
              steps: [m`The sample is the group that is actually asked.`, m`That is the 35 customers.`]
            }
          ],
          [
            {
              q: m`A school has 720 students. The principal surveys 9 random students from each of its 8 homerooms. How many students are in the sample?`, a: m`$72$ students`, key: '72',
              steps: [m`The sample is everyone who is asked.`, m`$9 \times 8 = 72$ students`]
            },
            {
              q: m`A league has 300 players. A reporter asks 6 random players from each of the 12 teams. How many players are in the sample?`, a: m`$72$ players`, key: '72',
              steps: [m`The sample is everyone who is asked.`, m`$6 \times 12 = 72$ players`]
            }
          ],
          [
            {
              q: m`A town has 6,000 homes. A worker surveys every 50th home on the town list. How many homes are in the sample?`, a: m`$120$ homes`, key: '120',
              steps: [m`Every 50th home means 1 out of every 50 homes.`, m`$6{,}000 \div 50 = 120$ homes`]
            },
            {
              q: m`A factory makes 4,500 toys a day. An inspector checks every 30th toy. How many toys are in the sample each day?`, a: m`$150$ toys`, key: '150',
              steps: [m`Every 30th toy means 1 out of every 30 toys.`, m`$4{,}500 \div 30 = 150$ toys`]
            }
          ],
          [
            {
              q: m`A sample of 40 students is 5% of the population. How many students are in the population?`, a: m`$800$ students`, key: '800',
              steps: [m`$5\%$ of the population is 40.`, m`$40 \div 0.05 = 800$ students`]
            },
            {
              q: m`A sample of 90 voters is 2% of the population. How many voters are in the population?`, a: m`$4{,}500$ voters`, key: '4500',
              steps: [m`$2\%$ of the population is 90.`, m`$90 \div 0.02 = 4{,}500$ voters`]
            }
          ],
          [
            {
              q: m`A survey asked 25 students in each of 4 grades. That sample is 10% of the school. How many students are in the school?`, a: m`$1{,}000$ students`, key: '1000',
              steps: [m`Sample: $25 \times 4 = 100$ students`, m`100 is $10\%$, so the school has $100 \times 10 = 1{,}000$ students.`]
            },
            {
              q: m`A survey asked 15 people on each of 6 streets. That sample is 20% of the neighborhood. How many people live in the neighborhood?`, a: m`$450$ people`, key: '450',
              steps: [m`Sample: $15 \times 6 = 90$ people`, m`90 is $20\%$, or $\frac{1}{5}$, so there are $90 \times 5 = 450$ people.`]
            }
          ]
        ]
      },
      /* ------------------------------------------------------------------ */
      {
        name: 'Fair Samples',
        tiles: [
          [
            {
              q: m`How many of these samples are **random**?

(1) names drawn from a hat with every name in it $\;$ (2) the first 20 people in line $\;$ (3) volunteers`, a: m`$1$ (only the names from a hat)`, key: '1',
              steps: [m`Random means every member has an equal chance.`, m`Only the hat gives everyone the same chance.`]
            },
            {
              q: m`How many of these samples are **random**?

(1) every 10th name on a full list $\;$ (2) a computer picks 50 IDs at random $\;$ (3) your friends`, a: m`$2$ (the list and the computer)`, key: '2',
              steps: [m`Every 10th name on a full list and a random computer pick are random.`, m`Your friends are not chosen by chance.`]
            }
          ],
          [
            {
              q: m`A survey about favorite foods is given only at a pizza shop. Is the sample biased? Answer 1 for yes and 0 for no.`, a: m`$1$ (yes, biased)`, key: '1',
              steps: [m`People at a pizza shop are likely to pick pizza.`, m`The rest of the town had no chance to be asked, so the sample is biased.`]
            },
            {
              q: m`A survey about the town pool is given only to people at the pool. Is the sample biased? Answer 1 for yes and 0 for no.`, a: m`$1$ (yes, biased)`, key: '1',
              steps: [m`People at the pool are likely to like the pool.`, m`The rest of the town had no chance to be asked, so it is biased.`]
            }
          ],
          [
            {
              q: m`A school has 900 students. The principal draws 3% of all the names at random. How many students are in the sample?`, a: m`$27$ students`, key: '27',
              steps: [m`$3\% = 0.03$`, m`$0.03 \times 900 = 27$ students`]
            },
            {
              q: m`A gym has 400 members. Its manager randomly picks 8% of them. How many members are in the sample?`, a: m`$32$ members`, key: '32',
              steps: [m`$8\% = 0.08$`, m`$0.08 \times 400 = 32$ members`]
            }
          ],
          [
            {
              q: m`A school has 240 sixth graders, 260 seventh graders and 300 eighth graders. A fair sample takes 10% of each grade. How many seventh graders are in the sample?`, a: m`$26$ seventh graders`, key: '26',
              steps: [m`Take 10% of the seventh graders.`, m`$0.1 \times 260 = 26$`]
            },
            {
              q: m`A club has 50 boys and 70 girls. A fair sample takes 20% of each group. How many girls are in the sample?`, a: m`$14$ girls`, key: '14',
              steps: [m`Take 20% of the girls.`, m`$0.2 \times 70 = 14$`]
            }
          ],
          [
            {
              q: m`A school is 40% boys. A representative sample of 75 students should have about how many boys?`, a: m`$30$ boys`, key: '30',
              steps: [m`A representative sample looks like the population.`, m`$0.4 \times 75 = 30$ boys`]
            },
            {
              q: m`A town is 35% children. A representative sample of 140 residents should have about how many children?`, a: m`$49$ children`, key: '49',
              steps: [m`A representative sample looks like the population.`, m`$0.35 \times 140 = 49$ children`]
            }
          ]
        ]
      },
      /* ------------------------------------------------------------------ */
      {
        name: 'Sample Percents',
        tiles: [
          [
            {
              q: m`In a sample of 10 students, 7 like rap music. What percent of the sample is that?`, a: m`$70\%$`, key: '70',
              steps: [m`$\frac{7}{10} = \frac{70}{100}$`, m`$= 70\%$`]
            },
            {
              q: m`In a sample of 20 dogs, 9 are puppies. What percent of the sample is that?`, a: m`$45\%$`, key: '45',
              steps: [m`$\frac{9}{20} = \frac{45}{100}$`, m`$= 45\%$`]
            }
          ],
          [
            {
              q: m`In a sample of 25 students, 6 have a summer birthday. What percent of the sample is that?`, a: m`$24\%$`, key: '24',
              steps: [m`$\frac{6}{25} = \frac{24}{100}$`, m`$= 24\%$`]
            },
            {
              q: m`In a sample of 50 cars, 17 are white. What percent of the sample is that?`, a: m`$34\%$`, key: '34',
              steps: [m`$\frac{17}{50} = \frac{34}{100}$`, m`$= 34\%$`]
            }
          ],
          [
            {
              q: m`In a sample of 40 shoppers, 30 paid with a card. What percent paid with a card?`, a: m`$75\%$`, key: '75',
              steps: [m`$\frac{30}{40} = \frac{3}{4}$`, m`$\frac{3}{4} = 75\%$`]
            },
            {
              q: m`In a sample of 60 fans, 21 wore team shirts. What percent wore team shirts?`, a: m`$35\%$`, key: '35',
              steps: [m`$\frac{21}{60} = \frac{7}{20}$`, m`$\frac{7}{20} = \frac{35}{100} = 35\%$`]
            }
          ],
          [
            {
              q: m`In a sample of 80 students, 60 have a pet. What percent do **not** have a pet?`, a: m`$25\%$`, key: '25',
              steps: [m`Without a pet: $80 - 60 = 20$`, m`$\frac{20}{80} = \frac{1}{4} = 25\%$`]
            },
            {
              q: m`In a sample of 120 people, 90 drink coffee. What percent do **not** drink coffee?`, a: m`$25\%$`, key: '25',
              steps: [m`No coffee: $120 - 90 = 30$`, m`$\frac{30}{120} = \frac{1}{4} = 25\%$`]
            }
          ],
          [
            {
              q: m`In a sample of 32 students, 8 walk, 12 ride the bus and the rest get a ride. What percent get a ride?`, a: m`$37.5\%$`, key: '37.5',
              steps: [m`Get a ride: $32 - 8 - 12 = 12$`, m`$\frac{12}{32} = 0.375 = 37.5\%$`]
            },
            {
              q: m`In a sample of 16 players, 2 are left-handed and the rest are right-handed. What percent are right-handed?`, a: m`$87.5\%$`, key: '87.5',
              steps: [m`Right-handed: $16 - 2 = 14$`, m`$\frac{14}{16} = 0.875 = 87.5\%$`]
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
              q: m`In a random sample, 1 out of 4 students plays soccer. There are 200 students. About how many play soccer?`, a: m`about $50$ students`, key: '50',
              steps: [m`$\frac{1}{4}$ of 200`, m`$200 \div 4 = 50$`]
            },
            {
              q: m`In a random sample, 1 out of 5 families has a cat. There are 350 families. About how many have a cat?`, a: m`about $70$ families`, key: '70',
              steps: [m`$\frac{1}{5}$ of 350`, m`$350 \div 5 = 70$`]
            }
          ],
          [
            {
              q: m`In a random sample of 20 students, 3 play the drums. There are 500 students. About how many play the drums?`, a: m`about $75$ students`, key: '75',
              steps: [m`$\frac{3}{20} = \frac{x}{500}$`, m`$500 \div 20 = 25$, and $3 \times 25 = 75$`]
            },
            {
              q: m`In a random sample of 30 trees, 4 are maples. There are 600 trees in the park. About how many are maples?`, a: m`about $80$ maples`, key: '80',
              steps: [m`$\frac{4}{30} = \frac{x}{600}$`, m`$600 \div 30 = 20$, and $4 \times 20 = 80$`]
            }
          ],
          [
            {
              q: m`A random sample of 50 apples has 2 bruised apples. About how many bruised apples are in a crate of 1,500?`, a: m`about $60$ apples`, key: '60',
              steps: [m`$\frac{2}{50} = \frac{x}{1{,}500}$`, m`$1{,}500 \div 50 = 30$, and $2 \times 30 = 60$`]
            },
            {
              q: m`A random sample of 200 phones has 3 defective phones. About how many are defective in a batch of 8,000?`, a: m`about $120$ phones`, key: '120',
              steps: [m`$\frac{3}{200} = \frac{x}{8{,}000}$`, m`$8{,}000 \div 200 = 40$, and $3 \times 40 = 120$`]
            }
          ],
          [
            {
              q: m`In a random sample of 45 voters, 27 support a new park. About how many of the city’s 12,000 voters support it?`, a: m`about $7{,}200$ voters`, key: '7200',
              steps: [m`$\frac{27}{45} = \frac{3}{5} = 60\%$`, m`$0.6 \times 12{,}000 = 7{,}200$`]
            },
            {
              q: m`In a random sample of 35 students, 14 want a longer lunch. About how many of the school’s 1,050 students want a longer lunch?`, a: m`about $420$ students`, key: '420',
              steps: [m`$\frac{14}{35} = \frac{2}{5}$`, m`$\frac{2}{5} \times 1{,}050 = 420$`]
            }
          ],
          [
            {
              q: m`A random sample of 60 students: 24 like math best and 18 like science best. Of 900 students, about how many **more** like math than science?`, a: m`about $90$ more students`, key: '90',
              steps: [m`The sample has $24 - 18 = 6$ more math fans.`, m`$\frac{6}{60} = \frac{x}{900}$`, m`$900 \div 60 = 15$, and $6 \times 15 = 90$`]
            },
            {
              q: m`A random sample of 40 shoppers: 22 like Brand A and 10 like Brand B. Of 2,000 shoppers, about how many **more** like Brand A than Brand B?`, a: m`about $600$ more shoppers`, key: '600',
              steps: [m`The sample has $22 - 10 = 12$ more Brand A fans.`, m`$\frac{12}{40} = \frac{x}{2{,}000}$`, m`$2{,}000 \div 40 = 50$, and $12 \times 50 = 600$`]
            }
          ]
        ]
      },
      /* ------------------------------------------------------------------ */
      {
        name: 'Tag and Count',
        tiles: [
          [
            {
              q: m`A ranger tags 20 fish. Later, 1 out of every 5 fish caught has a tag. About how many fish are in the lake?`, a: m`about $100$ fish`, key: '100',
              steps: [m`The tagged fish are about $\frac{1}{5}$ of all the fish.`, m`$20 \times 5 = 100$ fish`]
            },
            {
              q: m`A scientist tags 15 frogs. Later, 1 out of every 4 frogs caught has a tag. About how many frogs are in the pond?`, a: m`about $60$ frogs`, key: '60',
              steps: [m`The tagged frogs are about $\frac{1}{4}$ of all the frogs.`, m`$15 \times 4 = 60$ frogs`]
            }
          ],
          [
            {
              q: m`A ranger tags 30 deer. Later she sees 40 deer, and 10 have tags. About how many deer live in the forest?`, a: m`about $120$ deer`, key: '120',
              steps: [m`$\frac{10}{40} = \frac{1}{4}$ of the deer seen have tags.`, m`So $\frac{1}{4}$ of all deer is 30: $30 \times 4 = 120$`]
            },
            {
              q: m`A ranger tags 25 owls. Later she sees 30 owls, and 5 have tags. About how many owls live in the woods?`, a: m`about $150$ owls`, key: '150',
              steps: [m`$\frac{5}{30} = \frac{1}{6}$ of the owls seen have tags.`, m`So $\frac{1}{6}$ of all owls is 25: $25 \times 6 = 150$`]
            }
          ],
          [
            {
              q: m`A biologist tags 50 turtles. Later she catches 30 turtles, and 5 have tags. About how many turtles are in the lake?`, a: m`about $300$ turtles`, key: '300',
              steps: [m`$\frac{5}{30} = \frac{1}{6}$ have tags.`, m`$50 \times 6 = 300$ turtles`]
            },
            {
              q: m`A park worker marks 24 squirrels. Later he catches 18 squirrels, and 3 are marked. About how many squirrels are in the park?`, a: m`about $144$ squirrels`, key: '144',
              steps: [m`$\frac{3}{18} = \frac{1}{6}$ are marked.`, m`$24 \times 6 = 144$ squirrels`]
            }
          ],
          [
            {
              q: m`A team tags 80 rabbits. Later it catches 60 rabbits, and 12 have tags. About how many rabbits are in the field?`, a: m`about $400$ rabbits`, key: '400',
              steps: [m`$\frac{12}{60} = \frac{1}{5}$ have tags.`, m`$\frac{80}{x} = \frac{1}{5}$, so $x = 80 \times 5 = 400$`]
            },
            {
              q: m`A team tags 45 birds. Later it catches 50 birds, and 9 have tags. About how many birds are on the island?`, a: m`about $250$ birds`, key: '250',
              steps: [m`$\frac{9}{50}$ of the birds caught have tags.`, m`$\frac{45}{x} = \frac{9}{50}$, so $x = 45 \times 50 \div 9 = 250$`]
            }
          ],
          [
            {
              q: m`Scientists tag 100 crabs. Later they catch 120 crabs, and 8 have tags. About how many crabs are on the beach?`, a: m`about $1{,}500$ crabs`, key: '1500',
              steps: [m`$\frac{8}{120} = \frac{1}{15}$ have tags.`, m`$\frac{100}{x} = \frac{1}{15}$, so $x = 100 \times 15 = 1{,}500$`]
            },
            {
              q: m`Scientists tag 90 bats. Later they catch 70 bats, and 6 have tags. About how many bats live in the cave?`, a: m`about $1{,}050$ bats`, key: '1050',
              steps: [m`$\frac{90}{x} = \frac{6}{70}$`, m`$x = 90 \times 70 \div 6 = 6{,}300 \div 6 = 1{,}050$`]
            }
          ]
        ]
      },
      /* ------------------------------------------------------------------ */
      {
        name: 'Read the Data',
        tiles: [
          [
            {
              q: m`A random sample of 10 students’ siblings: $0, 1, 1, 2, 1, 3, 0, 1, 2, 1$. How many students in the sample have exactly 1 sibling?`, a: m`$5$ students`, key: '5',
              steps: [m`Count the 1s: $1, 1, 1, 1, 1$`, m`There are 5.`]
            },
            {
              q: m`A random sample of 10 students’ pets: $2, 0, 1, 0, 0, 3, 1, 0, 2, 0$. How many students in the sample have no pets?`, a: m`$5$ students`, key: '5',
              steps: [m`Count the 0s: $0, 0, 0, 0, 0$`, m`There are 5.`]
            }
          ],
          [
            {
              q: m`Sample of 10 students’ hours of TV: $1, 2, 2, 3, 0, 2, 4, 1, 2, 3$. Out of 300 students, about how many watch **exactly 2** hours?`, a: m`about $120$ students`, key: '120',
              steps: [m`4 of the 10 values are 2: $\frac{4}{10}$`, m`$\frac{4}{10} \times 300 = 120$`]
            },
            {
              q: m`Sample of 10 students’ books read: $3, 1, 4, 3, 2, 3, 0, 3, 5, 2$. Out of 500 students, about how many read **exactly 3** books?`, a: m`about $200$ students`, key: '200',
              steps: [m`4 of the 10 values are 3: $\frac{4}{10}$`, m`$\frac{4}{10} \times 500 = 200$`]
            }
          ],
          [
            {
              q: m`Sample of 20 students: 0 pets (5), 1 pet (8), 2 pets (4), 3 pets (3). Of 400 students, about how many have **2 or more** pets?`, a: m`about $140$ students`, key: '140',
              steps: [m`2 or more: $4 + 3 = 7$ of 20`, m`$\frac{7}{20} \times 400 = 140$`]
            },
            {
              q: m`Sample of 20 students: 6 hours of sleep (2), 7 (5), 8 (9), 9 (4). Of 600 students, about how many sleep **8 or more** hours?`, a: m`about $390$ students`, key: '390',
              steps: [m`8 or more: $9 + 4 = 13$ of 20`, m`$\frac{13}{20} \times 600 = 390$`]
            }
          ],
          [
            {
              q: m`Sample of 10 students’ minutes to get to school: $5, 10, 10, 15, 20, 10, 25, 15, 10, 30$. What is the **median**?`, a: m`$12.5$ minutes`, key: '12.5',
              steps: [m`In order: $5, 10, 10, 10, 10, 15, 15, 20, 25, 30$`, m`Middle two: 10 and 15, so the median is $\frac{10 + 15}{2} = 12.5$`]
            },
            {
              q: m`Sample of 10 students’ hours of homework: $3, 1, 2, 5, 2, 4, 1, 2, 3, 6$. What is the **median**?`, a: m`$2.5$ hours`, key: '2.5',
              steps: [m`In order: $1, 1, 2, 2, 2, 3, 3, 4, 5, 6$`, m`Middle two: 2 and 3, so the median is $\frac{2 + 3}{2} = 2.5$`]
            }
          ],
          [
            {
              q: m`Sample of 8 students’ texts per day: $12, 20, 8, 15, 20, 10, 25, 18$. What is the **mean**?`, a: m`$16$ texts`, key: '16',
              steps: [m`Sum: $12 + 20 + 8 + 15 + 20 + 10 + 25 + 18 = 128$`, m`Mean: $128 \div 8 = 16$`]
            },
            {
              q: m`Sample of 8 students’ minutes of reading: $30, 45, 20, 60, 25, 40, 35, 25$. What is the **mean**?`, a: m`$35$ minutes`, key: '35',
              steps: [m`Sum: $30 + 45 + 20 + 60 + 25 + 40 + 35 + 25 = 280$`, m`Mean: $280 \div 8 = 35$`]
            }
          ]
        ]
      }
    ],

    finals: [
      {
        category: 'Predict It',
        q: m`In a random sample of 48 students, 18 bike to school and 6 skate. The school has 1,200 students. About how many students bike **or** skate to school?`,
        a: m`about $600$ students`,
        key: '600',
        steps: [
          m`Bike or skate in the sample: $18 + 6 = 24$ of 48`,
          m`$\frac{24}{48} = \frac{1}{2}$`,
          m`$\frac{1}{2} \times 1{,}200 = 600$ students`
        ]
      },
      {
        category: 'Tag and Count',
        q: m`A ranger tags 42 foxes. Later she catches 35 foxes, and 6 of them have tags. About how many foxes live in the park?`,
        a: m`about $245$ foxes`,
        key: '245',
        steps: [
          m`$\frac{6}{35}$ of the foxes caught have tags.`,
          m`$\frac{42}{x} = \frac{6}{35}$`,
          m`$x = 42 \times 35 \div 6 = 1{,}470 \div 6 = 245$`
        ]
      },
      {
        category: 'Sample Percents',
        q: m`A random sample of 25 students found that 8 play a fall sport. The school has 850 students. About how many students do **not** play a fall sport?`,
        a: m`about $578$ students`,
        key: '578',
        steps: [
          m`Not playing: $25 - 8 = 17$ of 25`,
          m`$\frac{17}{25} = 68\%$`,
          m`$0.68 \times 850 = 578$ students`
        ]
      }
    ]
  });
})();
