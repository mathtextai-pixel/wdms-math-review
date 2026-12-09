/*
 * Grade 7 · Topic 4 Jeopardy — Generate Equivalent Expressions (Lessons 4-1 to 4-8)
 *
 * Six categories, five point values, and TWO questions for every tile.
 * Each new game picks one of the two, so the board changes from game to game.
 * These questions are new: none come from the test, the quizzes, the study review,
 * or the Mid-Topic Jeopardy game.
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
    id: 'g7-topic4',
    grade: 7,
    title: 'Topic 4 Jeopardy',
    subtitle: 'Generate Equivalent Expressions',
    values: [100, 200, 300, 400, 500],

    categories: [
      /* ------------------------------------------------------------------ */
      {
        name: 'Write and Evaluate',
        tiles: [
          [
            {
              q: m`Evaluate $3x - 7$ when $x = 5$.`, a: m`$8$`, key: '8',
              steps: [m`Substitute: $3(5) - 7$`, m`$15 - 7 = 8$`]
            },
            {
              q: m`Evaluate $20 - 4y$ when $y = 2$.`, a: m`$12$`, key: '12',
              steps: [m`Substitute: $20 - 4(2)$`, m`$20 - 8 = 12$`]
            }
          ],
          [
            {
              q: m`Write an expression for "2 more than 3 times a number $n$."`, a: m`$3n + 2$`, key: '3n + 2',
              steps: [m`"3 times a number" is $3n$.`, m`"2 more than" means add 2: $3n + 2$.`]
            },
            {
              q: m`A taxi charges \$3.50 plus \$2.25 per mile. Write an expression for the cost of $m$ miles.`, a: m`$3.50 + 2.25m$`, key: '3.5 + 2.25m',
              steps: [m`The \$3.50 is charged once.`, m`Each mile adds \$2.25, so $m$ miles cost $2.25m$.`, m`Cost: $3.50 + 2.25m$`]
            }
          ],
          [
            {
              q: m`Evaluate $-2a + 5b$ when $a = -3$ and $b = 2$.`, a: m`$16$`, key: '16',
              steps: [m`$-2(-3) + 5(2)$`, m`$6 + 10 = 16$`]
            },
            {
              q: m`Evaluate $4.5c - 1.5d$ when $c = 2$ and $d = -4$.`, a: m`$15$`, key: '15',
              steps: [m`$4.5(2) - 1.5(-4)$`, m`$9 - (-6) = 9 + 6 = 15$`]
            }
          ],
          [
            {
              q: m`Adult tickets cost \$12.75 and student tickets cost \$7.50. What do 3 adult tickets and 4 student tickets cost?`, a: m`\$68.25`, key: '68.25',
              steps: [m`Expression: $12.75a + 7.50s$`, m`$12.75(3) + 7.50(4) = 38.25 + 30.00$`, m`$= 68.25$, so \$68.25`]
            },
            {
              q: m`A candle is 15 cm tall and burns 1.25 cm each hour. How tall is it after 8 hours?`, a: m`$5$ cm`, key: '5',
              steps: [m`Expression: $15 - 1.25h$`, m`$15 - 1.25(8) = 15 - 10$`, m`$= 5$ cm`]
            }
          ],
          [
            {
              q: m`Evaluate $\frac{1}{2}x - \frac{3}{4}y$ when $x = 6$ and $y = -8$.`, a: m`$9$`, key: '9',
              steps: [m`$\frac{1}{2}(6) = 3$`, m`$\frac{3}{4}(-8) = -6$, so $-\frac{3}{4}y = -(-6) = 6$`, m`$3 + 6 = 9$`]
            },
            {
              q: m`An elevator starts 120 feet up and goes down 7.5 feet per second. How high is it after 12 seconds?`, a: m`$30$ feet`, key: '30',
              steps: [m`Expression: $120 - 7.5s$`, m`$7.5 \times 12 = 90$`, m`$120 - 90 = 30$ feet`]
            }
          ]
        ]
      },

      /* ------------------------------------------------------------------ */
      {
        name: 'Simplify and Expand',
        tiles: [
          [
            {
              q: m`Simplify $5x + 3x - 2$.`, a: m`$8x - 2$`, key: '8x - 2',
              steps: [m`Like terms: $5x + 3x = 8x$`, m`The $-2$ has no like term: $8x - 2$`]
            },
            {
              q: m`Expand $3(y + 4)$.`, a: m`$3y + 12$`, key: '3y + 12',
              steps: [m`Multiply 3 by each term: $3(y) + 3(4)$`, m`$3y + 12$`]
            }
          ],
          [
            {
              q: m`Simplify $7a - 4 - 2a + 9$.`, a: m`$5a + 5$`, key: '5a + 5',
              steps: [m`$a$ terms: $7a - 2a = 5a$`, m`Numbers: $-4 + 9 = 5$`, m`$5a + 5$`]
            },
            {
              q: m`Expand $-2(5m - 3)$.`, a: m`$-10m + 6$`, key: '-10m + 6',
              steps: [m`$-2(5m) = -10m$`, m`$-2(-3) = 6$`, m`$-10m + 6$`]
            }
          ],
          [
            {
              q: m`Expand $\frac{1}{4}(12k - 8)$.`, a: m`$3k - 2$`, key: '3k - 2',
              steps: [m`$\frac{1}{4}(12k) = 3k$`, m`$\frac{1}{4}(-8) = -2$`, m`$3k - 2$`]
            },
            {
              q: m`Simplify $-3.5n + 6 + 1.5n - 8$.`, a: m`$-2n - 2$`, key: '-2n - 2',
              steps: [m`$n$ terms: $-3.5n + 1.5n = -2n$`, m`Numbers: $6 - 8 = -2$`, m`$-2n - 2$`]
            }
          ],
          [
            {
              q: m`Simplify $2(x + 5) + 3(x - 1)$.`, a: m`$5x + 7$`, key: '5x + 7',
              steps: [m`Expand: $2x + 10 + 3x - 3$`, m`$2x + 3x = 5x$ and $10 - 3 = 7$`, m`$5x + 7$`]
            },
            {
              q: m`Simplify $6 - 2(4 - 3w)$.`, a: m`$6w - 2$`, key: '6w - 2',
              steps: [m`Expand: $-2(4 - 3w) = -8 + 6w$`, m`$6 - 8 + 6w$`, m`$6w - 2$`]
            }
          ],
          [
            {
              q: m`Expand $-\frac{2}{3}(6p - 9q + 3)$.`, a: m`$-4p + 6q - 2$`, key: '-4p + 6q - 2',
              steps: [m`$-\frac{2}{3}(6p) = -4p$`, m`$-\frac{2}{3}(-9q) = 6q$`, m`$-\frac{2}{3}(3) = -2$`, m`$-4p + 6q - 2$`]
            },
            {
              q: m`Simplify $3(2a - b) - 2(a - 4b)$.`, a: m`$4a + 5b$`, key: '4a + 5b',
              steps: [m`Expand: $6a - 3b - 2a + 8b$`, m`$6a - 2a = 4a$ and $-3b + 8b = 5b$`, m`$4a + 5b$`]
            }
          ]
        ]
      },

      /* ------------------------------------------------------------------ */
      {
        name: 'Factor It',
        tiles: [
          [
            {
              q: m`What is the GCF of $8x$ and $12$?`, a: m`$4$`, key: '4',
              steps: [m`Factors of 8: 1, 2, **4**, 8`, m`Factors of 12: 1, 2, 3, **4**, 6, 12`, m`The GCF is 4.`]
            },
            {
              q: m`Factor $5x + 15$ using the GCF.`, a: m`$5(x + 3)$`, key: '5(x + 3)',
              steps: [m`The GCF of 5 and 15 is 5.`, m`$5x \div 5 = x$ and $15 \div 5 = 3$`, m`$5(x + 3)$`]
            }
          ],
          [
            {
              q: m`Factor $18y - 24$ using the GCF.`, a: m`$6(3y - 4)$`, key: '6(3y - 4)',
              steps: [m`The GCF of 18 and 24 is 6.`, m`$18y \div 6 = 3y$ and $24 \div 6 = 4$`, m`$6(3y - 4)$`]
            },
            {
              q: m`Factor $14a + 21b$ using the GCF.`, a: m`$7(2a + 3b)$`, key: '7(2a + 3b)',
              steps: [m`The GCF of 14 and 21 is 7.`, m`$14a = 7(2a)$ and $21b = 7(3b)$`, m`$7(2a + 3b)$`]
            }
          ],
          [
            {
              q: m`Factor out $-3$ from $-3x - 12$.`, a: m`$-3(x + 4)$`, key: '-3(x + 4)',
              steps: [m`$-3x \div (-3) = x$`, m`$-12 \div (-3) = 4$`, m`$-3(x + 4)$. Check: $-3x - 12$ ✓`]
            },
            {
              q: m`Factor $32m - 48n + 16$ using the GCF.`, a: m`$16(2m - 3n + 1)$`, key: '16(2m - 3n + 1)',
              steps: [m`16 divides 32, 48, and 16, so the GCF is 16.`, m`$32m = 16(2m)$, $\;48n = 16(3n)$, $\;16 = 16(1)$`, m`$16(2m - 3n + 1)$`]
            }
          ],
          [
            {
              q: m`A rectangle has an area of $9x + 54$ square feet and a width of 9 feet. What is its length?`, a: m`$x + 6$ feet`, key: 'x + 6',
              steps: [m`Area = width × length, so factor out the width 9.`, m`$9x + 54 = 9(x + 6)$`, m`The length is $x + 6$ feet.`]
            },
            {
              q: m`Factor out $-5$ from $-10y + 35$.`, a: m`$-5(2y - 7)$`, key: '-5(2y - 7)',
              steps: [m`$-10y \div (-5) = 2y$`, m`$35 \div (-5) = -7$`, m`$-5(2y - 7)$. Check: $-10y + 35$ ✓`]
            }
          ],
          [
            {
              q: m`Factor $45a + 60b - 75$ using the GCF.`, a: m`$15(3a + 4b - 5)$`, key: '15(3a + 4b - 5)',
              steps: [m`15 divides 45, 60, and 75, so the GCF is 15.`, m`$45a = 15(3a)$, $\;60b = 15(4b)$, $\;75 = 15(5)$`, m`$15(3a + 4b - 5)$`]
            },
            {
              q: m`Factor $0.4$ out of $0.4x + 1.2$.`, a: m`$0.4(x + 3)$`, key: '0.4(x + 3)',
              steps: [m`$0.4x \div 0.4 = x$`, m`$1.2 \div 0.4 = 3$`, m`$0.4(x + 3)$`]
            }
          ]
        ]
      },

      /* ------------------------------------------------------------------ */
      {
        name: 'Add Expressions',
        tiles: [
          [
            {
              q: m`Add: $(2x + 3) + (4x + 5)$`, a: m`$6x + 8$`, key: '6x + 8',
              steps: [m`$2x + 4x = 6x$`, m`$3 + 5 = 8$`, m`$6x + 8$`]
            },
            {
              q: m`Add: $(7y - 2) + (y + 6)$`, a: m`$8y + 4$`, key: '8y + 4',
              steps: [m`$7y + y = 8y$`, m`$-2 + 6 = 4$`, m`$8y + 4$`]
            }
          ],
          [
            {
              q: m`Add: $(3a - 8) + (-5a + 2)$`, a: m`$-2a - 6$`, key: '-2a - 6',
              steps: [m`$3a + (-5a) = -2a$`, m`$-8 + 2 = -6$`, m`$-2a - 6$`]
            },
            {
              q: m`Add: $(4.5m + 1) + (2.5m - 3.5)$`, a: m`$7m - 2.5$`, key: '7m - 2.5',
              steps: [m`$4.5m + 2.5m = 7m$`, m`$1 - 3.5 = -2.5$`, m`$7m - 2.5$`]
            }
          ],
          [
            {
              q: m`Add: $\left(\frac{1}{3}x + 4\right) + \left(\frac{2}{3}x - 9\right)$`, a: m`$x - 5$`, key: 'x - 5',
              steps: [m`$\frac{1}{3}x + \frac{2}{3}x = \frac{3}{3}x = x$`, m`$4 - 9 = -5$`, m`$x - 5$`]
            },
            {
              q: m`Add: $(5p + 2q) + (3q - 7p)$`, a: m`$-2p + 5q$`, key: '-2p + 5q',
              steps: [m`$p$ terms: $5p - 7p = -2p$`, m`$q$ terms: $2q + 3q = 5q$`, m`$-2p + 5q$`]
            }
          ],
          [
            {
              q: m`A triangle has sides $x + 3$, $\;2x - 1$, and $4x + 5$. Write its perimeter in simplest form.`, a: m`$7x + 7$`, key: '7x + 7',
              steps: [m`Add the sides: $(x + 3) + (2x - 1) + (4x + 5)$`, m`$x + 2x + 4x = 7x$ and $3 - 1 + 5 = 7$`, m`$7x + 7$`]
            },
            {
              q: m`After $w$ weeks, Ana has $40 + 15w$ dollars and Ben has $65 + 10w$ dollars. How much do they have together?`, a: m`$105 + 25w$ dollars`, key: '105 + 25w',
              steps: [m`Add: $(40 + 15w) + (65 + 10w)$`, m`$40 + 65 = 105$ and $15w + 10w = 25w$`, m`$105 + 25w$`]
            }
          ],
          [
            {
              q: m`Add: $\left(\frac{3}{4}a - 2 + 5b\right) + \left(\frac{1}{4}a + 8 - 7b\right)$`, a: m`$a + 6 - 2b$`, key: 'a + 6 - 2b',
              steps: [m`$\frac{3}{4}a + \frac{1}{4}a = a$`, m`$-2 + 8 = 6$`, m`$5b - 7b = -2b$`, m`$a + 6 - 2b$`]
            },
            {
              q: m`A rectangle has a length of $3x + 2.5$ and a width of $x - 0.5$. Write its perimeter in simplest form.`, a: m`$8x + 4$`, key: '8x + 4',
              steps: [m`Perimeter $= 2(\text{length}) + 2(\text{width})$`, m`$2(3x + 2.5) + 2(x - 0.5) = 6x + 5 + 2x - 1$`, m`$8x + 4$`]
            }
          ]
        ]
      },

      /* ------------------------------------------------------------------ */
      {
        name: 'Subtract Expressions',
        tiles: [
          [
            {
              q: m`Subtract: $(8x + 5) - (3x + 2)$`, a: m`$5x + 3$`, key: '5x + 3',
              steps: [m`Add the opposite: $8x + 5 - 3x - 2$`, m`$8x - 3x = 5x$ and $5 - 2 = 3$`, m`$5x + 3$`]
            },
            {
              q: m`Subtract: $(9y - 4) - (2y + 1)$`, a: m`$7y - 5$`, key: '7y - 5',
              steps: [m`Add the opposite: $9y - 4 - 2y - 1$`, m`$9y - 2y = 7y$ and $-4 - 1 = -5$`, m`$7y - 5$`]
            }
          ],
          [
            {
              q: m`Subtract: $(6a + 1) - (-2a + 5)$`, a: m`$8a - 4$`, key: '8a - 4',
              steps: [m`The opposite of $(-2a + 5)$ is $2a - 5$.`, m`$6a + 1 + 2a - 5$`, m`$8a - 4$`]
            },
            {
              q: m`Simplify $10m - (4 - 3m)$.`, a: m`$13m - 4$`, key: '13m - 4',
              steps: [m`The opposite of $(4 - 3m)$ is $-4 + 3m$.`, m`$10m - 4 + 3m$`, m`$13m - 4$`]
            }
          ],
          [
            {
              q: m`Subtract: $(5.5n - 2) - (1.5n - 6)$`, a: m`$4n + 4$`, key: '4n + 4',
              steps: [m`Add the opposite: $5.5n - 2 - 1.5n + 6$`, m`$5.5n - 1.5n = 4n$ and $-2 + 6 = 4$`, m`$4n + 4$`]
            },
            {
              q: m`Subtract: $(3k + 7) - (3k - 2)$`, a: m`$9$`, key: '9',
              steps: [m`Add the opposite: $3k + 7 - 3k + 2$`, m`$3k - 3k = 0$`, m`$7 + 2 = 9$`]
            }
          ],
          [
            {
              q: m`A bag has $8x + 10$ marbles. Of these, $3x - 4$ are blue. How many marbles are **not** blue?`, a: m`$5x + 14$`, key: '5x + 14',
              steps: [m`Subtract: $(8x + 10) - (3x - 4)$`, m`$8x + 10 - 3x + 4$`, m`$5x + 14$`]
            },
            {
              q: m`Subtract: $(-2p + 9 - 4q) - (6 - p + 3q)$`, a: m`$-p + 3 - 7q$`, key: '-p + 3 - 7q',
              steps: [m`Add the opposite: $-2p + 9 - 4q - 6 + p - 3q$`, m`$-2p + p = -p$, $\;9 - 6 = 3$, $\;-4q - 3q = -7q$`, m`$-p + 3 - 7q$`]
            }
          ],
          [
            {
              q: m`Subtract $(4 - 2.5t)$ **from** $(1 - 6t)$.`, a: m`$-3.5t - 3$`, key: '-3.5t - 3',
              steps: [m`"Subtract A from B" means $B - A$: $(1 - 6t) - (4 - 2.5t)$`, m`$1 - 6t - 4 + 2.5t$`, m`$-3.5t - 3$`]
            },
            {
              q: m`Subtract: $\left(\frac{3}{4}h - 2\right) - \left(\frac{1}{4}h - 5\right)$`, a: m`$\frac{1}{2}h + 3$`, key: '1/2h + 3',
              steps: [m`Add the opposite: $\frac{3}{4}h - 2 - \frac{1}{4}h + 5$`, m`$\frac{3}{4}h - \frac{1}{4}h = \frac{2}{4}h = \frac{1}{2}h$`, m`$-2 + 5 = 3$, so $\frac{1}{2}h + 3$`]
            }
          ]
        ]
      },

      /* ------------------------------------------------------------------ */
      {
        name: 'Percents and Equivalence',
        tiles: [
          [
            {
              q: m`Write $x + 0.2x$ as one term.`, a: m`$1.2x$`, key: '1.2x',
              steps: [m`$x = 1x$`, m`$1x + 0.2x = 1.2x$`]
            },
            {
              q: m`Write $y - 0.4y$ as one term.`, a: m`$0.6y$`, key: '0.6y',
              steps: [m`$y = 1y$`, m`$1y - 0.4y = 0.6y$`]
            }
          ],
          [
            {
              q: m`Everything is 10% off. Write one term for the sale price of an item that costs $p$.`, a: m`$0.9p$`, key: '0.9p',
              steps: [m`Sale price $= p - 0.1p$`, m`$= 0.9p$`]
            },
            {
              q: m`Sales tax is 6%. Write one term for the total cost of an item that costs $c$, with tax.`, a: m`$1.06c$`, key: '1.06c',
              steps: [m`Total $= c + 0.06c$`, m`$= 1.06c$`]
            }
          ],
          [
            {
              q: m`A \$60 item is marked up 25%. What is the new price?`, a: m`\$75`, key: '75',
              steps: [m`New price $= 1.25p$`, m`$1.25 \times 60 = 75$`, m`\$75`]
            },
            {
              q: m`A \$90 coat is 40% off. What is the sale price?`, a: m`\$54`, key: '54',
              steps: [m`Sale price $= 0.6p$`, m`$0.6 \times 90 = 54$`, m`\$54`]
            }
          ],
          [
            {
              q: m`A town's population $v$ goes down 12%. Write one term for the new population.`, a: m`$0.88v$`, key: '0.88v',
              steps: [m`New population $= v - 0.12v$`, m`$1 - 0.12 = 0.88$`, m`$0.88v$`]
            },
            {
              q: m`Write $5(y + 2)$ without parentheses. Is it equivalent to $5y + 2$?`, a: m`$5y + 10$; no, it is not equivalent to $5y + 2$`, key: '5y + 10',
              steps: [m`Multiply 5 by **both** terms: $5(y) + 5(2)$`, m`$5y + 10$`, m`$5y + 10$ and $5y + 2$ are different, so they are **not** equivalent.`]
            }
          ],
          [
            {
              q: m`A shirt is 20% off, and then 5% tax is added to the sale price. Write one term for the final cost of a shirt that costs $s$.`, a: m`$0.84s$`, key: '0.84s',
              steps: [m`After 20% off: $0.8s$`, m`Add 5% tax: $1.05(0.8s)$`, m`$1.05 \times 0.8 = 0.84$, so $0.84s$`]
            },
            {
              q: m`Two items cost $a$ and $b$. Both are 15% off. Write the total sale price in factored form.`, a: m`$0.85(a + b)$`, key: '0.85(a + b)',
              steps: [m`Each sale price is 85% of its price: $0.85a + 0.85b$`, m`Factor out 0.85: $0.85(a + b)$`]
            }
          ]
        ]
      }
    ],

    finals: [
      {
        category: 'Subtract Expressions',
        q: m`The perimeter of a triangle is $12x + 7$. Two of its sides are $3x - 2$ and $4x + 5$. Write an expression for the third side.`,
        a: m`$5x + 4$`,
        key: '5x + 4',
        steps: [
          m`Add the two known sides: $(3x - 2) + (4x + 5) = 7x + 3$`,
          m`Subtract from the perimeter: $(12x + 7) - (7x + 3)$`,
          m`$12x + 7 - 7x - 3 = 5x + 4$`
        ]
      },
      {
        category: 'Percents and Equivalence',
        q: m`A store raises the price $p$ of a bike by 10%. Later it puts the bike on sale for 10% off the new price. Write one term for the sale price. Is it back to the original price?`,
        a: m`$0.99p$; no, it is 1% less than the original price`,
        key: '0.99p',
        steps: [
          m`After the 10% increase: $1.1p$`,
          m`10% off that: $0.9(1.1p)$`,
          m`$0.9 \times 1.1 = 0.99$, so $0.99p$`,
          m`$0.99p$ is less than $p$, so it is **not** the original price.`
        ]
      },
      {
        category: 'Simplify, Factor, Evaluate',
        q: m`Simplify $-6a + 9b + 15 - 3a - 3b + 12$, factor it using the GCF, and find its value when $a = 2$ and $b = -3$.`,
        a: m`$-9a + 6b + 27 = 3(-3a + 2b + 9)$; the value is $-9$`,
        key: '-9',
        steps: [
          m`Simplify: $-6a - 3a = -9a$, $\;9b - 3b = 6b$, $\;15 + 12 = 27$`,
          m`The GCF of 9, 6, and 27 is 3: $3(-3a + 2b + 9)$`,
          m`$3(-3(2) + 2(-3) + 9) = 3(-6 - 6 + 9) = 3(-3)$`,
          m`$= -9$`
        ]
      }
    ]
  });
})();
