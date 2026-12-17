/*
 * Grade 7 · Topic 7 Mid-Topic Jeopardy — Probability
 *
 * Six categories, five point values, and TWO questions for every tile.
 * Each new game picks one of the two, so the board changes from game to game.
 * These questions are new: none come from the quiz, the lesson quizzes, or the study review.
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
    id: 'g7-topic7-mid',
    grade: 7,
    title: 'Topic 7 Mid-Topic Jeopardy',
    subtitle: 'Probability',
    values: [100, 200, 300, 400, 500],

    categories: [
      /* ------------------------------------------------------------------ */
      {
        name: 'Likely or Not',
        tiles: [
          [
            {
              q: m`A spinner has 10 equal sections, and **every** section is labeled 7. What is $P(7)$? Describe the likelihood.`, a: m`$1$, certain`, key: '1',
              steps: [m`All 10 sections show 7, so $P(7) = \frac{10}{10} = 1$.`, m`A probability of 1 means the event is **certain**.`]
            },
            {
              q: m`A bag holds only blue cubes. What is $P(\text{red})$? Describe the likelihood.`, a: m`$0$, impossible`, key: '0',
              steps: [m`There are no red cubes, so $P(\text{red}) = 0$.`, m`A probability of 0 means the event is **impossible**.`]
            }
          ],
          [
            {
              q: m`The chance of rain tomorrow is 15%. Write it as a decimal and describe the likelihood.`, a: m`$0.15$, unlikely`, key: '0.15',
              steps: [m`$15\% = \frac{15}{100} = 0.15$`, m`$0.15$ is close to 0, so rain is **unlikely**.`]
            },
            {
              q: m`The probability that a team wins is $\frac{4}{5}$. Write it as a percent and describe the likelihood.`, a: m`$80\%$, likely`, key: '80',
              steps: [m`$\frac{4}{5} = \frac{80}{100} = 80\%$`, m`$80\%$ is more than half but less than 100%, so a win is **likely**.`]
            }
          ],
          [
            {
              q: m`A bag has 5 red chips and 5 white chips. What is $P(\text{red})$? Describe the likelihood.`, a: m`$\frac{1}{2}$, as likely as not`, key: '1/2',
              steps: [m`$P(\text{red}) = \frac{5}{10} = \frac{1}{2}$`, m`A probability of $\frac{1}{2}$ means **as likely as not**.`]
            },
            {
              q: m`A number cube is rolled. What is $P(\text{greater than } 4)$? Describe the likelihood.`, a: m`$\frac{1}{3}$, unlikely`, key: '1/3',
              steps: [m`Greater than 4: 5 and 6 → 2 of 6 faces`, m`$P = \frac{2}{6} = \frac{1}{3}$, which is less than $\frac{1}{2}$, so it is **unlikely**.`]
            }
          ],
          [
            {
              q: m`Bag 1: 3 of 12 tiles are gold. Bag 2: 10 of 50 tiles are gold. Which bag gives a better chance of gold, and what is that probability?`, a: m`Bag 1, $25\%$ (Bag 2 is $20\%$)`, key: '0.25',
              steps: [m`Bag 1: $\frac{3}{12} = 25\%$`, m`Bag 2: $\frac{10}{50} = 20\%$`, m`$25\% > 20\%$, so Bag 1 is better.`]
            },
            {
              q: m`Spinner A: 3 of 8 equal sections are green. Spinner B: 4 of 10 equal sections are green. Which spinner gives a better chance of green, and what is that probability?`, a: m`Spinner B, $40\%$ (A is $37.5\%$)`, key: '0.4',
              steps: [m`Spinner A: $\frac{3}{8} = 37.5\%$`, m`Spinner B: $\frac{4}{10} = 40\%$`, m`$40\% > 37.5\%$, so Spinner B is better.`]
            }
          ],
          [
            {
              q: m`A spinner has 12 equal sections. How many must be blue so that landing on blue is **as likely as not**?`, a: m`$6$ sections`, key: '6',
              steps: [m`As likely as not means $P = \frac{1}{2}$.`, m`$\frac{1}{2} \times 12 = 6$ sections`]
            },
            {
              q: m`A bag has 4 red marbles and some blue marbles. $P(\text{red}) = 20\%$. How many blue marbles are in the bag?`, a: m`$16$ blue marbles`, key: '16',
              steps: [m`4 red is 20% of all the marbles: $4 \div 0.2 = 20$ marbles in all.`, m`Blue: $20 - 4 = 16$`]
            }
          ]
        ]
      },
      /* ------------------------------------------------------------------ */
      {
        name: 'Theoretical Probability',
        tiles: [
          [
            {
              q: m`A number cube is rolled. What is $P(4)$?`, a: m`$\frac{1}{6}$`, key: '1/6',
              steps: [m`One face shows 4.`, m`There are 6 faces, so $P(4) = \frac{1}{6}$.`]
            },
            {
              q: m`A fair coin is flipped. What is $P(\text{heads})$?`, a: m`$\frac{1}{2}$`, key: '1/2',
              steps: [m`One side is heads.`, m`There are 2 sides, so $P(\text{heads}) = \frac{1}{2}$.`]
            }
          ],
          [
            {
              q: m`Each letter of the word PROBABILITY is on its own card. One card is picked. What is $P(\text{B})$?`, a: m`$\frac{2}{11}$`, key: '2/11',
              steps: [m`PROBABILITY has 11 letters.`, m`B appears 2 times, so $P(\text{B}) = \frac{2}{11}$.`]
            },
            {
              q: m`Cards are numbered 1 to 20. One card is picked. What is $P(\text{multiple of } 5)$?`, a: m`$\frac{1}{5}$`, key: '1/5',
              steps: [m`Multiples of 5: 5, 10, 15, 20 → 4 cards`, m`$P = \frac{4}{20} = \frac{1}{5}$`]
            }
          ],
          [
            {
              q: m`A spinner has 8 equal sections numbered 1 to 8. What is $P(\text{prime number})$?`, a: m`$\frac{1}{2}$`, key: '1/2',
              steps: [m`Primes from 1 to 8: 2, 3, 5, 7 → 4 sections`, m`$P = \frac{4}{8} = \frac{1}{2}$`]
            },
            {
              q: m`Cards are numbered 1 to 10. One card is picked. What is $P(\text{greater than } 7)$?`, a: m`$\frac{3}{10}$`, key: '3/10',
              steps: [m`Greater than 7: 8, 9, 10 → 3 cards`, m`$P = \frac{3}{10}$`]
            }
          ],
          [
            {
              q: m`A bag has 3 red, 4 blue and some green marbles. $P(\text{red}) = \frac{1}{4}$. How many green marbles are there?`, a: m`$5$ green marbles`, key: '5',
              steps: [m`3 red is $\frac{1}{4}$ of the bag, so there are $3 \times 4 = 12$ marbles.`, m`Green: $12 - 3 - 4 = 5$`]
            },
            {
              q: m`A box has 6 white, 2 black and some gray socks. $P(\text{white}) = \frac{1}{2}$. How many gray socks are there?`, a: m`$4$ gray socks`, key: '4',
              steps: [m`6 white is half the box, so there are 12 socks.`, m`Gray: $12 - 6 - 2 = 4$`]
            }
          ],
          [
            {
              q: m`A whole number from 10 to 99 is picked at random. What is $P(\text{the number ends in } 0)$?`, a: m`$\frac{1}{10}$`, key: '1/10',
              steps: [m`There are $99 - 10 + 1 = 90$ numbers.`, m`Ending in 0: 10, 20, …, 90 → 9 numbers`, m`$P = \frac{9}{90} = \frac{1}{10}$`]
            },
            {
              q: m`Cards are numbered 1 to 30. One card is picked. What is $P(\text{even and a multiple of } 3)$?`, a: m`$\frac{1}{6}$`, key: '1/6',
              steps: [m`Even multiples of 3 are multiples of 6: 6, 12, 18, 24, 30 → 5 cards`, m`$P = \frac{5}{30} = \frac{1}{6}$`]
            }
          ]
        ]
      },
      /* ------------------------------------------------------------------ */
      {
        name: 'Experimental Probability',
        tiles: [
          [
            {
              q: m`A coin is flipped 20 times and lands heads up 8 times. What is the experimental $P(\text{heads})$?`, a: m`$\frac{2}{5}$, or $40\%$`, key: '0.4',
              steps: [m`Experimental probability $= \frac{\text{times it happened}}{\text{total trials}}$`, m`$\frac{8}{20} = \frac{2}{5} = 40\%$`]
            },
            {
              q: m`Ty makes 12 of 16 free throws. What is the experimental probability that he makes a free throw?`, a: m`$\frac{3}{4}$, or $75\%$`, key: '0.75',
              steps: [m`Experimental probability $= \frac{\text{makes}}{\text{attempts}}$`, m`$\frac{12}{16} = \frac{3}{4} = 75\%$`]
            }
          ],
          [
            {
              q: m`In a survey, 18 of 60 students walk to school. What is the experimental probability that a student walks, as a percent?`, a: m`$30\%$`, key: '30',
              steps: [m`$\frac{18}{60} = 0.3$`, m`$0.3 = 30\%$`]
            },
            {
              q: m`A spinner lands on red 14 times in 40 spins. What is the experimental probability of red, as a percent?`, a: m`$35\%$`, key: '35',
              steps: [m`$\frac{14}{40} = 0.35$`, m`$0.35 = 35\%$`]
            }
          ],
          [
            {
              q: m`A coin lands heads up 28 times in 50 flips. How many percentage points greater is the experimental $P(\text{heads})$ than the theoretical?`, a: m`$6$ points ($56\%$ vs. $50\%$)`, key: '6',
              steps: [m`Experimental: $\frac{28}{50} = 56\%$; theoretical: $50\%$`, m`$56 - 50 = 6$ percentage points`]
            },
            {
              q: m`A number cube is rolled 60 times and shows 6 seven times. How many fewer 6s is that than expected?`, a: m`$3$ fewer`, key: '3',
              steps: [m`Expected: $\frac{1}{6} \times 60 = 10$`, m`$10 - 7 = 3$ fewer`]
            }
          ],
          [
            {
              q: m`A bag has 2 red and 2 blue cubes. In 40 draws (with replacement), red comes up 24 times. Give the experimental $P(\text{red})$ and compare it with the theoretical.`, a: m`$60\%$, greater than the theoretical $50\%$`, key: '60',
              steps: [m`Theoretical: $\frac{2}{4} = 50\%$`, m`Experimental: $\frac{24}{40} = 60\%$`, m`$60\% > 50\%$`]
            },
            {
              q: m`A spinner has 5 equal sections. It lands on 1 nine times in 30 spins. Give the experimental $P(1)$ and compare it with the theoretical.`, a: m`$30\%$, greater than the theoretical $20\%$`, key: '30',
              steps: [m`Theoretical: $\frac{1}{5} = 20\%$`, m`Experimental: $\frac{9}{30} = 30\%$`, m`$30\% > 20\%$`]
            }
          ],
          [
            {
              q: m`After 25 games, Kara has won 40% of them. Then she wins her next 5 games. What is her new experimental probability of winning?`, a: m`$50\%$`, key: '50',
              steps: [m`Wins so far: $0.4 \times 25 = 10$`, m`New totals: $10 + 5 = 15$ wins in $25 + 5 = 30$ games`, m`$\frac{15}{30} = 50\%$`]
            },
            {
              q: m`After 40 flips, the experimental $P(\text{heads})$ is 45%. The next 10 flips are all tails. What is the new experimental $P(\text{heads})$?`, a: m`$36\%$`, key: '36',
              steps: [m`Heads so far: $0.45 \times 40 = 18$`, m`New total flips: $40 + 10 = 50$, still 18 heads`, m`$\frac{18}{50} = 36\%$`]
            }
          ]
        ]
      },
      /* ------------------------------------------------------------------ */
      {
        name: 'Expected Counts',
        tiles: [
          [
            {
              q: m`A fair coin is flipped 300 times. About how many heads should you expect?`, a: m`$150$ heads`, key: '150',
              steps: [m`$P(\text{heads}) = \frac{1}{2}$`, m`$\frac{1}{2} \times 300 = 150$`]
            },
            {
              q: m`A number cube is rolled 60 times. About how many 3s should you expect?`, a: m`$10$ threes`, key: '10',
              steps: [m`$P(3) = \frac{1}{6}$`, m`$\frac{1}{6} \times 60 = 10$`]
            }
          ],
          [
            {
              q: m`A spinner has 4 equal sections. It is spun 200 times. About how many times should it land on one given section?`, a: m`$50$ times`, key: '50',
              steps: [m`$P = \frac{1}{4}$`, m`$\frac{1}{4} \times 200 = 50$`]
            },
            {
              q: m`The probability of winning a game is $\frac{1}{5}$. 45 people play. About how many winners should you expect?`, a: m`$9$ winners`, key: '9',
              steps: [m`Expected $=$ probability $\times$ players`, m`$\frac{1}{5} \times 45 = 9$`]
            }
          ],
          [
            {
              q: m`A player makes free throws with probability $0.8$. About how many of 35 free throws should she make?`, a: m`$28$ free throws`, key: '28',
              steps: [m`Expected $= 0.8 \times 35$`, m`$0.8 \times 35 = 28$`]
            },
            {
              q: m`90% of a type of seed sprout. About how many of 250 seeds should sprout?`, a: m`$225$ seeds`, key: '225',
              steps: [m`$90\% = 0.9$`, m`$0.9 \times 250 = 225$`]
            }
          ],
          [
            {
              q: m`Cards numbered 1 to 10 are drawn and put back 80 times. About how many draws should be **greater than 7**?`, a: m`$24$ draws`, key: '24',
              steps: [m`Greater than 7: 8, 9, 10 → $P = \frac{3}{10}$`, m`$\frac{3}{10} \times 80 = 24$`]
            },
            {
              q: m`A 12-sided solid (1 to 12) is rolled 300 times. About how many rolls should be a **multiple of 4**?`, a: m`$75$ rolls`, key: '75',
              steps: [m`Multiples of 4: 4, 8, 12 → $P = \frac{3}{12} = \frac{1}{4}$`, m`$\frac{1}{4} \times 300 = 75$`]
            }
          ],
          [
            {
              q: m`Player A makes $\frac{3}{4}$ of her shots. Player B makes $\frac{3}{5}$. Each takes 80 shots. How many more shots should A make than B?`, a: m`$12$ more`, key: '12',
              steps: [m`A: $\frac{3}{4} \times 80 = 60$`, m`B: $\frac{3}{5} \times 80 = 48$`, m`$60 - 48 = 12$`]
            },
            {
              q: m`Spinner A has $P(\text{win}) = \frac{2}{5}$. Spinner B has $P(\text{win}) = \frac{1}{4}$. Each is spun 120 times. How many more wins should A give than B?`, a: m`$18$ more`, key: '18',
              steps: [m`A: $\frac{2}{5} \times 120 = 48$`, m`B: $\frac{1}{4} \times 120 = 30$`, m`$48 - 30 = 18$`]
            }
          ]
        ]
      },
      /* ------------------------------------------------------------------ */
      {
        name: 'Probability Models',
        tiles: [
          [
            {
              q: m`A probability model shows $P(A) = 0.3$ and $P(B) = 0.5$. The only other outcome is C. What is $P(C)$?`, a: m`$0.2$`, key: '0.2',
              steps: [m`All the probabilities in a model add up to 1.`, m`$1 - 0.3 - 0.5 = 0.2$`]
            },
            {
              q: m`A model shows $P(\text{red}) = \frac{1}{3}$ and $P(\text{blue}) = \frac{1}{3}$. The only other color is green. What is $P(\text{green})$?`, a: m`$\frac{1}{3}$`, key: '1/3',
              steps: [m`All the probabilities add up to 1.`, m`$1 - \frac{1}{3} - \frac{1}{3} = \frac{1}{3}$`]
            }
          ],
          [
            {
              q: m`A spinner has 5 equal sections labeled A, A, B, C, C. What is $P(\text{C})$ as a decimal?`, a: m`$0.4$`, key: '0.4',
              steps: [m`C is on 2 of 5 sections.`, m`$\frac{2}{5} = 0.4$`]
            },
            {
              q: m`A spinner has 6 equal sections labeled 1, 1, 2, 2, 2, 3. How many outcomes are in the sample space?`, a: m`$3$ outcomes: $\{1, 2, 3\}$`, key: '3',
              steps: [m`List each different outcome once.`, m`$S = \{1, 2, 3\}$ → 3 outcomes`]
            }
          ],
          [
            {
              q: m`80 people name their favorite pet: 28 cats, 40 dogs, 12 fish. What is $P(\text{dog})$ as a decimal?`, a: m`$0.5$`, key: '0.5',
              steps: [m`$P(\text{dog}) = \frac{40}{80}$`, m`$\frac{40}{80} = 0.5$`]
            },
            {
              q: m`In 40 picks, a green ball is picked 14 times. What is $P(\text{green})$ in the experimental model, as a decimal?`, a: m`$0.35$`, key: '0.35',
              steps: [m`$P(\text{green}) = \frac{14}{40}$`, m`$\frac{14}{40} = 0.35$`]
            }
          ],
          [
            {
              q: m`A spinner has sections A, B and C. Section A is twice as large as B, and B and C are the same size. What is $P(A)$?`, a: m`$\frac{1}{2}$`, key: '1/2',
              steps: [m`Sizes: A = 2 parts, B = 1 part, C = 1 part → 4 parts`, m`$P(A) = \frac{2}{4} = \frac{1}{2}$`]
            },
            {
              q: m`A spinner has sections 1, 2, 3 and 4. Sections 1, 2 and 3 are each twice as large as section 4. What is $P(4)$?`, a: m`$\frac{1}{7}$`, key: '1/7',
              steps: [m`Sizes: $2 + 2 + 2 + 1 = 7$ parts`, m`$P(4) = \frac{1}{7}$`]
            }
          ],
          [
            {
              q: m`An experimental model from 50 draws gives $P(\text{red}) = 0.36$. Predict the number of reds in 225 draws.`, a: m`$81$ reds`, key: '81',
              steps: [m`Prediction $=$ probability $\times$ draws`, m`$0.36 \times 225 = 81$`]
            },
            {
              q: m`A model gives $P(\text{win}) = 0.15$. About how many plays would it take to expect 30 wins?`, a: m`$200$ plays`, key: '200',
              steps: [m`$0.15 \times n = 30$`, m`$n = 30 \div 0.15 = 200$`]
            }
          ]
        ]
      },
      /* ------------------------------------------------------------------ */
      {
        name: 'Two Number Cubes',
        tiles: [
          [
            {
              q: m`Two number cubes are rolled. How many outcomes are in the sample space?`, a: m`$36$`, key: '36',
              steps: [m`Each cube has 6 outcomes.`, m`$6 \times 6 = 36$`]
            },
            {
              q: m`Two number cubes are rolled. How many ways can you roll **doubles**?`, a: m`$6$ ways`, key: '6',
              steps: [m`Doubles: (1, 1), (2, 2), (3, 3), (4, 4), (5, 5), (6, 6)`, m`That is 6 ways.`]
            }
          ],
          [
            {
              q: m`Two number cubes are rolled. What is $P(\text{sum of } 12)$?`, a: m`$\frac{1}{36}$`, key: '1/36',
              steps: [m`Only (6, 6) has a sum of 12.`, m`$P = \frac{1}{36}$`]
            },
            {
              q: m`Two number cubes are rolled. What is $P(\text{doubles})$?`, a: m`$\frac{1}{6}$`, key: '1/6',
              steps: [m`There are 6 doubles out of 36 outcomes.`, m`$\frac{6}{36} = \frac{1}{6}$`]
            }
          ],
          [
            {
              q: m`Two number cubes are rolled. What is $P(\text{sum of } 6)$?`, a: m`$\frac{5}{36}$`, key: '5/36',
              steps: [m`Sum 6: (1, 5), (2, 4), (3, 3), (4, 2), (5, 1) → 5 ways`, m`$P = \frac{5}{36}$`]
            },
            {
              q: m`Two number cubes are rolled. What is $P(\text{sum of } 10)$?`, a: m`$\frac{1}{12}$`, key: '1/12',
              steps: [m`Sum 10: (4, 6), (5, 5), (6, 4) → 3 ways`, m`$P = \frac{3}{36} = \frac{1}{12}$`]
            }
          ],
          [
            {
              q: m`Two number cubes are rolled. Which sum is most likely, and what is its probability?`, a: m`A sum of 7, $\frac{1}{6}$`, key: '1/6',
              steps: [m`Sum 7 has the most ways: (1, 6), (2, 5), (3, 4), (4, 3), (5, 2), (6, 1) → 6 ways`, m`$P(7) = \frac{6}{36} = \frac{1}{6}$`]
            },
            {
              q: m`Two number cubes are rolled. What is $P(\text{the sum is odd})$?`, a: m`$\frac{1}{2}$`, key: '1/2',
              steps: [m`Odd sums happen when one cube is even and the other is odd: $3 \times 3 + 3 \times 3 = 18$ ways`, m`$P = \frac{18}{36} = \frac{1}{2}$`]
            }
          ],
          [
            {
              q: m`Two number cubes are rolled. What is $P(\text{sum less than 4 or greater than } 10)$?`, a: m`$\frac{1}{6}$`, key: '1/6',
              steps: [m`Less than 4: sum 2 (1 way) + sum 3 (2 ways) = 3`, m`Greater than 10: sum 11 (2 ways) + sum 12 (1 way) = 3`, m`$P = \frac{6}{36} = \frac{1}{6}$`]
            },
            {
              q: m`Two number cubes are rolled 72 times. About how many times should the sum be **7 or 11**?`, a: m`$16$ times`, key: '16',
              steps: [m`Sum 7: 6 ways. Sum 11: 2 ways. → $\frac{8}{36} = \frac{2}{9}$`, m`$\frac{2}{9} \times 72 = 16$`]
            }
          ]
        ]
      }
    ],

    finals: [
      {
        category: 'Probability Models',
        q: m`A spinner has sections A, B and C. Section B is 3 times as large as A, and C is 2 times as large as A. The spinner is spun 240 times. How many times should it land on B?`,
        a: m`$120$ times`,
        key: '120',
        steps: [
          m`Sizes: A = 1 part, B = 3 parts, C = 2 parts → 6 parts`,
          m`$P(B) = \frac{3}{6} = \frac{1}{2}$`,
          m`$\frac{1}{2} \times 240 = 120$ times`
        ]
      },
      {
        category: 'Experimental Probability',
        q: m`A bag has 20 red and blue marbles. In 50 draws (with replacement), red comes up 30 times. About how many red marbles are in the bag?`,
        a: m`About $12$ red marbles`,
        key: '12',
        steps: [
          m`Experimental $P(\text{red}) = \frac{30}{50} = 0.6$`,
          m`$0.6 \times 20 = 12$ red marbles`,
          m`(So there are about 8 blue marbles.)`
        ]
      },
      {
        category: 'Two Number Cubes',
        q: m`Two number cubes are rolled and the numbers are **multiplied**. What is $P(\text{product is } 12)$?`,
        a: m`$\frac{1}{9}$`,
        key: '1/9',
        steps: [
          m`Pairs with a product of 12: (2, 6), (3, 4), (4, 3), (6, 2) → 4 ways`,
          m`There are 36 outcomes.`,
          m`$P = \frac{4}{36} = \frac{1}{9}$`
        ]
      }
    ]
  });
})();
