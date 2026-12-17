/*
 * Grade 7 · Topic 7 Test Jeopardy — Probability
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
    id: 'g7-topic7',
    grade: 7,
    title: 'Topic 7 Test Jeopardy',
    subtitle: 'Probability',
    values: [100, 200, 300, 400, 500],

    categories: [
      /* ------------------------------------------------------------------ */
      {
        name: 'Simulations',
        tiles: [
          [
            {
              q: m`A simulation uses the digits 0 to 9 for an event with a 50% chance. How many of the digits should stand for "success"?`, a: m`$5$ digits (for example, 0 to 4)`, key: '5',
              steps: [m`Each digit has a $\frac{1}{10}$ chance.`, m`$50\% = \frac{5}{10}$, so use 5 digits.`]
            },
            {
              q: m`A simulation uses the digits 0 to 9 for an event with an 80% chance. How many of the digits should stand for "success"?`, a: m`$8$ digits (for example, 0 to 7)`, key: '8',
              steps: [m`Each digit has a $\frac{1}{10}$ chance.`, m`$80\% = \frac{8}{10}$, so use 8 digits.`]
            }
          ],
          [
            {
              q: m`A simulation has 25 trials. The event happens in 10 of them. What is the estimated probability?`, a: m`$\frac{2}{5}$`, key: '2/5',
              steps: [m`Estimated probability $= \frac{\text{matching trials}}{\text{all trials}}$`, m`$\frac{10}{25} = \frac{2}{5}$`]
            },
            {
              q: m`A simulation has 40 trials. The event happens in 14 of them. What is the estimated probability?`, a: m`$\frac{7}{20}$`, key: '7/20',
              steps: [m`Estimated probability $= \frac{\text{matching trials}}{\text{all trials}}$`, m`$\frac{14}{40} = \frac{7}{20}$`]
            }
          ],
          [
            {
              q: m`In a simulation, the digits 0 to 6 mean "success." How many successes are in the trial $471$?`, a: m`$2$ successes`, key: '2',
              steps: [m`Check each digit: 4 ✓, 7 ✗, 1 ✓`, m`2 successes`]
            },
            {
              q: m`In a simulation, the digits 0, 1 and 2 mean "success." How many successes are in the trial $2081$?`, a: m`$3$ successes`, key: '3',
              steps: [m`Check each digit: 2 ✓, 0 ✓, 8 ✗, 1 ✓`, m`3 successes`]
            }
          ],
          [
            {
              q: m`The digits 0 to 4 mean "win." Each trial is 3 games: $012,\; 579,\; 340,\; 865,\; 224$. What is the estimated $P(\text{win all } 3)$?`, a: m`$\frac{3}{5}$`, key: '3/5',
              steps: [m`All three digits must be 0 to 4.`, m`012 ✓, 579 ✗, 340 ✓, 865 ✗, 224 ✓ → 3 of 5`, m`$P = \frac{3}{5}$`]
            },
            {
              q: m`The digits 0 to 5 mean "make." Each trial is 2 shots: $63,\; 91,\; 25,\; 70,\; 88,\; 14,\; 57,\; 30$. What is the estimated $P(\text{miss both})$?`, a: m`$\frac{1}{8}$`, key: '1/8',
              steps: [m`Both digits must be 6 to 9.`, m`Only 88 has two misses → 1 of 8`, m`$P = \frac{1}{8}$`]
            }
          ],
          [
            {
              q: m`A simulation with 20 trials gives an estimated probability of $0.35$. How many trials matched the event?`, a: m`$7$ trials`, key: '7',
              steps: [m`Matching trials $=$ probability $\times$ trials`, m`$0.35 \times 20 = 7$`]
            },
            {
              q: m`A spinner with 5 equal sections is used to simulate an event with a 60% chance. How many sections should stand for "success"?`, a: m`$3$ sections`, key: '3',
              steps: [m`Each section is $\frac{1}{5} = 20\%$.`, m`$60\% \div 20\% = 3$ sections`]
            }
          ]
        ]
      },
      /* ------------------------------------------------------------------ */
      {
        name: 'Sample Spaces',
        tiles: [
          [
            {
              q: m`A coin is flipped twice. How many outcomes are in the sample space?`, a: m`$4$: HH, HT, TH, TT`, key: '4',
              steps: [m`Each flip has 2 outcomes.`, m`$2 \times 2 = 4$`]
            },
            {
              q: m`A coin is flipped and a spinner with 3 equal sections is spun. How many outcomes are there?`, a: m`$6$`, key: '6',
              steps: [m`Coin: 2 outcomes. Spinner: 3 outcomes.`, m`$2 \times 3 = 6$`]
            }
          ],
          [
            {
              q: m`Jay has 3 shirts and 4 pairs of pants. How many different outfits can he make?`, a: m`$12$ outfits`, key: '12',
              steps: [m`Each shirt can go with each pair of pants.`, m`$3 \times 4 = 12$`]
            },
            {
              q: m`A menu has 5 sandwiches and 3 drinks. How many sandwich-and-drink meals are possible?`, a: m`$15$ meals`, key: '15',
              steps: [m`Each sandwich can go with each drink.`, m`$5 \times 3 = 15$`]
            }
          ],
          [
            {
              q: m`Three coins are flipped. How many outcomes are in the sample space?`, a: m`$8$`, key: '8',
              steps: [m`Each coin has 2 outcomes.`, m`$2 \times 2 \times 2 = 8$`]
            },
            {
              q: m`A spinner with 4 equal sections is spun twice. How many outcomes are in the sample space?`, a: m`$16$`, key: '16',
              steps: [m`Each spin has 4 outcomes.`, m`$4 \times 4 = 16$`]
            }
          ],
          [
            {
              q: m`How many two-digit numbers can be made from the digits 2, 5 and 8 if digits **can** repeat?`, a: m`$9$ numbers`, key: '9',
              steps: [m`Tens digit: 3 choices. Ones digit: 3 choices.`, m`$3 \times 3 = 9$: 22, 25, 28, 52, 55, 58, 82, 85, 88`]
            },
            {
              q: m`How many two-digit numbers can be made from the digits 1, 3, 5 and 7 if digits **cannot** repeat?`, a: m`$12$ numbers`, key: '12',
              steps: [m`Tens digit: 4 choices. Ones digit: 3 choices left.`, m`$4 \times 3 = 12$`]
            }
          ],
          [
            {
              q: m`A lock uses 3 digits, and each digit can be 0 to 9. How many codes are possible?`, a: m`$1{,}000$ codes`, key: '1000',
              steps: [m`Each digit has 10 choices.`, m`$10 \times 10 \times 10 = 1{,}000$`]
            },
            {
              q: m`A shop offers 4 flavors, 2 kinds of cone and 3 toppings. A treat has one of each. How many treats are possible?`, a: m`$24$ treats`, key: '24',
              steps: [m`Multiply the number of choices for each part.`, m`$4 \times 2 \times 3 = 24$`]
            }
          ]
        ]
      },
      /* ------------------------------------------------------------------ */
      {
        name: 'Compound Events',
        tiles: [
          [
            {
              q: m`Two coins are flipped. What is $P(\text{two heads})$?`, a: m`$\frac{1}{4}$`, key: '1/4',
              steps: [m`Sample space: HH, HT, TH, TT → 4 outcomes`, m`Only HH works, so $P = \frac{1}{4}$.`]
            },
            {
              q: m`Two coins are flipped. What is $P(\text{at least one head})$?`, a: m`$\frac{3}{4}$`, key: '3/4',
              steps: [m`Sample space: HH, HT, TH, TT`, m`HH, HT, TH have a head → $\frac{3}{4}$`]
            }
          ],
          [
            {
              q: m`A coin is flipped and a number cube is rolled. What is $P(\text{tails and } 6)$?`, a: m`$\frac{1}{12}$`, key: '1/12',
              steps: [m`$2 \times 6 = 12$ outcomes`, m`Only T6 works, so $P = \frac{1}{12}$.`]
            },
            {
              q: m`A spinner with 4 equal sections (1 to 4) is spun and a coin is flipped. What is $P(4 \text{ and heads})$?`, a: m`$\frac{1}{8}$`, key: '1/8',
              steps: [m`$4 \times 2 = 8$ outcomes`, m`Only 4H works, so $P = \frac{1}{8}$.`]
            }
          ],
          [
            {
              q: m`Three coins are flipped. What is $P(\text{exactly 2 heads})$?`, a: m`$\frac{3}{8}$`, key: '3/8',
              steps: [m`8 outcomes: HHH, HHT, HTH, HTT, THH, THT, TTH, TTT`, m`Exactly 2 heads: HHT, HTH, THH → 3`, m`$P = \frac{3}{8}$`]
            },
            {
              q: m`Three coins are flipped. What is $P(\text{all three match})$?`, a: m`$\frac{1}{4}$`, key: '1/4',
              steps: [m`8 outcomes in all`, m`All match: HHH, TTT → 2`, m`$P = \frac{2}{8} = \frac{1}{4}$`]
            }
          ],
          [
            {
              q: m`Two spinners each have 3 equal sections: 1, 2, 3. Both are spun. What is $P(\text{sum of } 4)$?`, a: m`$\frac{1}{3}$`, key: '1/3',
              steps: [m`$3 \times 3 = 9$ outcomes`, m`Sum 4: (1, 3), (2, 2), (3, 1) → 3`, m`$P = \frac{3}{9} = \frac{1}{3}$`]
            },
            {
              q: m`Two spinners each have 3 equal sections: 1, 2, 3. Both are spun. What is $P(\text{product is even})$?`, a: m`$\frac{5}{9}$`, key: '5/9',
              steps: [m`$3 \times 3 = 9$ outcomes`, m`Even product needs a 2: (1, 2), (2, 1), (2, 2), (2, 3), (3, 2) → 5`, m`$P = \frac{5}{9}$`]
            }
          ],
          [
            {
              q: m`A number cube is rolled twice. What is $P(\text{first roll even and second roll greater than } 4)$?`, a: m`$\frac{1}{6}$`, key: '1/6',
              steps: [m`$6 \times 6 = 36$ outcomes`, m`First even: 3 choices. Second greater than 4: 2 choices. $3 \times 2 = 6$`, m`$P = \frac{6}{36} = \frac{1}{6}$`]
            },
            {
              q: m`A coin is flipped and a number cube is rolled. What is $P(\text{heads or a } 6)$?`, a: m`$\frac{7}{12}$`, key: '7/12',
              steps: [m`12 outcomes in all`, m`Heads: H1 to H6 → 6. Tails with a 6: T6 → 1 more.`, m`$P = \frac{7}{12}$`]
            }
          ]
        ]
      },
      /* ------------------------------------------------------------------ */
      {
        name: 'Experimental vs. Theoretical',
        tiles: [
          [
            {
              q: m`A spinner has 5 equal sections. What is the theoretical probability of landing on one section, as a percent?`, a: m`$20\%$`, key: '20',
              steps: [m`$P = \frac{1}{5}$`, m`$\frac{1}{5} = 20\%$`]
            },
            {
              q: m`What is the theoretical probability that a fair coin lands tails up, as a percent?`, a: m`$50\%$`, key: '50',
              steps: [m`$P(\text{tails}) = \frac{1}{2}$`, m`$\frac{1}{2} = 50\%$`]
            }
          ],
          [
            {
              q: m`A spinner with 4 equal sections lands on red 31 times in 100 spins. How many percentage points is the experimental $P(\text{red})$ from the theoretical?`, a: m`$6$ points ($31\%$ vs. $25\%$)`, key: '6',
              steps: [m`Theoretical: $\frac{1}{4} = 25\%$; experimental: $31\%$`, m`$31 - 25 = 6$`]
            },
            {
              q: m`A number cube is rolled 30 times and shows 2 eight times. How many more 2s is that than expected?`, a: m`$3$ more`, key: '3',
              steps: [m`Expected: $\frac{1}{6} \times 30 = 5$`, m`$8 - 5 = 3$ more`]
            }
          ],
          [
            {
              q: m`Which result is closer to the theoretical $P(\text{heads}) = 50\%$: 47 heads in 100 flips, or 28 heads in 50 flips? Give its percent.`, a: m`47 heads in 100 flips ($47\%$)`, key: '47',
              steps: [m`$\frac{47}{100} = 47\%$ → 3 points away`, m`$\frac{28}{50} = 56\%$ → 6 points away`, m`47% is closer.`]
            },
            {
              q: m`A spinner has a theoretical $P(\text{blue}) = 25\%$. Amy gets blue 22 times in 80 spins. Ben gets blue 19 times in 80 spins. Whose result is closer, and what is it?`, a: m`Ben, $23.75\%$`, key: '23.75',
              steps: [m`Amy: $\frac{22}{80} = 27.5\%$ → 2.5 points away`, m`Ben: $\frac{19}{80} = 23.75\%$ → 1.25 points away`, m`Ben is closer.`]
            }
          ],
          [
            {
              q: m`The theoretical $P(\text{green}) = \frac{3}{8}$. In 400 spins, green comes up 162 times. How many more times is that than expected?`, a: m`$12$ more`, key: '12',
              steps: [m`Expected: $\frac{3}{8} \times 400 = 150$`, m`$162 - 150 = 12$ more`]
            },
            {
              q: m`The theoretical probability of an event is $\frac{2}{5}$. In 250 trials, it happens 92 times. How many fewer times is that than expected?`, a: m`$8$ fewer`, key: '8',
              steps: [m`Expected: $\frac{2}{5} \times 250 = 100$`, m`$100 - 92 = 8$ fewer`]
            }
          ],
          [
            {
              q: m`After 600 rolls of a number cube, the experimental $P(6)$ is $0.18$. How many 6s were rolled?`, a: m`$108$`, key: '108',
              steps: [m`Number of 6s $=$ probability $\times$ rolls`, m`$0.18 \times 600 = 108$`, m`(Expected: $\frac{1}{6} \times 600 = 100$.)`]
            },
            {
              q: m`After 250 spins, the experimental $P(\text{blue})$ is $0.28$. How many times did the spinner land on blue?`, a: m`$70$ times`, key: '70',
              steps: [m`Times $=$ probability $\times$ spins`, m`$0.28 \times 250 = 70$`]
            }
          ]
        ]
      },
      /* ------------------------------------------------------------------ */
      {
        name: 'Predictions',
        tiles: [
          [
            {
              q: m`The experimental $P(\text{win}) = \frac{1}{4}$. Predict the number of wins in 40 games.`, a: m`$10$ wins`, key: '10',
              steps: [m`Prediction $=$ probability $\times$ games`, m`$\frac{1}{4} \times 40 = 10$`]
            },
            {
              q: m`30% of customers buy a drink. Predict how many of 200 customers will buy a drink.`, a: m`$60$ customers`, key: '60',
              steps: [m`$30\% = 0.3$`, m`$0.3 \times 200 = 60$`]
            }
          ],
          [
            {
              q: m`In 50 picks, a red card comes up 20 times. Predict the number of red cards in 300 picks.`, a: m`$120$ red cards`, key: '120',
              steps: [m`$P(\text{red}) = \frac{20}{50} = 0.4$`, m`$0.4 \times 300 = 120$`]
            },
            {
              q: m`In a survey, 12 of 40 students like jazz. Predict how many of 500 students like jazz.`, a: m`$150$ students`, key: '150',
              steps: [m`$P(\text{jazz}) = \frac{12}{40} = 0.3$`, m`$0.3 \times 500 = 150$`]
            }
          ],
          [
            {
              q: m`A check finds 3 broken toys in a sample of 120. Predict the number of broken toys in 2,000.`, a: m`$50$ broken toys`, key: '50',
              steps: [m`$P(\text{broken}) = \frac{3}{120} = \frac{1}{40}$`, m`$\frac{1}{40} \times 2{,}000 = 50$`]
            },
            {
              q: m`A batter gets 9 hits in 30 at-bats. Predict the number of hits in 150 at-bats.`, a: m`$45$ hits`, key: '45',
              steps: [m`$P(\text{hit}) = \frac{9}{30} = 0.3$`, m`$0.3 \times 150 = 45$`]
            }
          ],
          [
            {
              q: m`A bag holds 60 marbles. In 30 draws (with replacement), green comes up 12 times. About how many green marbles are in the bag?`, a: m`About $24$`, key: '24',
              steps: [m`$P(\text{green}) = \frac{12}{30} = 0.4$`, m`$0.4 \times 60 = 24$`]
            },
            {
              q: m`A jar holds 200 beans. In a sample of 25, 8 are black. About how many black beans are in the jar?`, a: m`About $64$`, key: '64',
              steps: [m`$P(\text{black}) = \frac{8}{25} = 0.32$`, m`$0.32 \times 200 = 64$`]
            }
          ],
          [
            {
              q: m`In 80 spins, blue comes up 28 times. About how many spins would it take to get 70 blues?`, a: m`$200$ spins`, key: '200',
              steps: [m`$P(\text{blue}) = \frac{28}{80} = 0.35$`, m`$0.35 \times n = 70$`, m`$n = 70 \div 0.35 = 200$`]
            },
            {
              q: m`A store sold 240 shirts, and 90 were size large. Next month it expects to sell 400 shirts. About how many will **not** be large?`, a: m`$250$ shirts`, key: '250',
              steps: [m`$P(\text{large}) = \frac{90}{240} = \frac{3}{8}$`, m`$P(\text{not large}) = 1 - \frac{3}{8} = \frac{5}{8}$`, m`$\frac{5}{8} \times 400 = 250$`]
            }
          ]
        ]
      },
      /* ------------------------------------------------------------------ */
      {
        name: 'Probability Basics',
        tiles: [
          [
            {
              q: m`A bag has 3 red and 7 blue cubes. What is $P(\text{red})$?`, a: m`$\frac{3}{10}$`, key: '3/10',
              steps: [m`Total: $3 + 7 = 10$ cubes`, m`$P(\text{red}) = \frac{3}{10}$`]
            },
            {
              q: m`Five cards show A, B, C, D and E. One is picked. What is $P(\text{vowel})$?`, a: m`$\frac{2}{5}$`, key: '2/5',
              steps: [m`Vowels: A and E → 2 cards`, m`$P = \frac{2}{5}$`]
            }
          ],
          [
            {
              q: m`$P(\text{event}) = 0.35$. What is $P(\text{not the event})$?`, a: m`$0.65$`, key: '0.65',
              steps: [m`An event and its "not" add up to 1.`, m`$1 - 0.35 = 0.65$`]
            },
            {
              q: m`$P(\text{not snow}) = \frac{3}{8}$. What is $P(\text{snow})$?`, a: m`$\frac{5}{8}$`, key: '5/8',
              steps: [m`An event and its "not" add up to 1.`, m`$1 - \frac{3}{8} = \frac{5}{8}$`]
            }
          ],
          [
            {
              q: m`A bag has 5 red, 3 blue and 2 green tiles. What is $P(\text{not blue})$?`, a: m`$\frac{7}{10}$`, key: '7/10',
              steps: [m`Total: 10 tiles. Not blue: $5 + 2 = 7$`, m`$P = \frac{7}{10}$`]
            },
            {
              q: m`Cards are numbered 1 to 12. One is picked. What is $P(\text{factor of } 12)$?`, a: m`$\frac{1}{2}$`, key: '1/2',
              steps: [m`Factors of 12: 1, 2, 3, 4, 6, 12 → 6 cards`, m`$P = \frac{6}{12} = \frac{1}{2}$`]
            }
          ],
          [
            {
              q: m`A bag has 6 red marbles, and $P(\text{red}) = 0.25$. How many marbles are in the bag?`, a: m`$24$ marbles`, key: '24',
              steps: [m`6 is 25% of the total.`, m`$6 \div 0.25 = 24$`]
            },
            {
              q: m`A box has 10 blue pens, and $P(\text{blue}) = \frac{2}{7}$. How many pens are in the box?`, a: m`$35$ pens`, key: '35',
              steps: [m`$\frac{2}{7}$ of the total is 10, so $\frac{1}{7}$ is 5.`, m`$5 \times 7 = 35$`]
            }
          ],
          [
            {
              q: m`A spinner has 12 equal sections. $P(\text{red}) = \frac{1}{3}$ and $P(\text{blue}) = \frac{1}{4}$. The rest are green. How many sections are green?`, a: m`$5$ sections`, key: '5',
              steps: [m`Red: $\frac{1}{3} \times 12 = 4$. Blue: $\frac{1}{4} \times 12 = 3$.`, m`Green: $12 - 4 - 3 = 5$`]
            },
            {
              q: m`A bag has 40 marbles. $P(\text{red}) = 0.3$ and $P(\text{blue}) = 0.45$. The rest are white. How many are white?`, a: m`$10$ marbles`, key: '10',
              steps: [m`$P(\text{white}) = 1 - 0.3 - 0.45 = 0.25$`, m`$0.25 \times 40 = 10$`]
            }
          ]
        ]
      }
    ],

    finals: [
      {
        category: 'Compound Events',
        q: m`A number cube is rolled and a spinner with 4 equal sections (1 to 4) is spun. What is $P(\text{the sum is } 5)$?`,
        a: m`$\frac{1}{6}$`,
        key: '1/6',
        steps: [
          m`$6 \times 4 = 24$ outcomes`,
          m`Sum 5 (cube, spinner): (1, 4), (2, 3), (3, 2), (4, 1) → 4`,
          m`$P = \frac{4}{24} = \frac{1}{6}$`
        ]
      },
      {
        category: 'Simulations',
        q: m`The digits 0 to 3 mean "success." Each trial is 2 digits: $05,\; 37,\; 82,\; 41,\; 96,\; 13,\; 58,\; 20,\; 74,\; 66$. What is the estimated $P(\text{at least one success})$?`,
        a: m`$\frac{3}{5}$`,
        key: '3/5',
        steps: [
          m`A trial counts if it has a 0, 1, 2 or 3.`,
          m`05 ✓, 37 ✓, 82 ✓, 41 ✓, 96 ✗, 13 ✓, 58 ✗, 20 ✓, 74 ✗, 66 ✗ → 6 of 10`,
          m`$P = \frac{6}{10} = \frac{3}{5}$`
        ]
      },
      {
        category: 'Predictions',
        q: m`An experimental model from 120 spins shows $P(A) = 0.25$ and $P(B) = 0.45$. The only other outcome is C. Predict how many times C comes up in 300 spins.`,
        a: m`$90$ times`,
        key: '90',
        steps: [
          m`$P(C) = 1 - 0.25 - 0.45 = 0.3$`,
          m`$0.3 \times 300 = 90$ times`
        ]
      }
    ]
  });
})();
