/*
 * Grade 6 · Topic 5 Test Jeopardy — Ratios, Rates, and Unit Conversions
 *
 * Six categories, five point values, and TWO questions for every tile.
 * Each new game picks one of the two, so the board changes from game to game.
 * These questions are new: none come from the test, the study reviews, or the Mid-Topic game.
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
    id: 'g6-topic5',
    grade: 6,
    title: 'Topic 5 Test Jeopardy',
    subtitle: 'Ratios, Rates, and Unit Conversions',
    values: [100, 200, 300, 400, 500],

    categories: [
      /* ------------------------------------------------------------------ */
      {
        name: 'Ratio Shares',
        tiles: [
          [
            {
              q: m`The ratio of red to blue marbles is $1:3$. There are 20 marbles. How many are blue?`, a: m`$15$ blue marbles`, key: '15',
              steps: [m`One group: $1 + 3 = 4$ marbles. $\;20 \div 4 = 5$ groups.`, m`Blue: $3 \times 5 = 15$`]
            },
            {
              q: m`The ratio of hits to misses is $1:4$. There were 25 shots. How many were hits?`, a: m`$5$ hits`, key: '5',
              steps: [m`One group: $1 + 4 = 5$ shots. $\;25 \div 5 = 5$ groups.`, m`Hits: $1 \times 5 = 5$`]
            }
          ],
          [
            {
              q: m`A class has 11 girls and 9 boys. Write the ratio of girls to **all** students.`, a: m`$11:20$`, key: '11/20',
              steps: [m`All students: $11 + 9 = 20$`, m`Girls to all: $11:20$`]
            },
            {
              q: m`A team won 7 games and lost 5. There were no ties. Write the ratio of losses to **all** games.`, a: m`$5:12$`, key: '5/12',
              steps: [m`All games: $7 + 5 = 12$`, m`Losses to all: $5:12$`]
            }
          ],
          [
            {
              q: m`The ratio of boys to girls in a class of 28 is $3:4$. How many boys are there?`, a: m`$12$ boys`, key: '12',
              steps: [m`One group: $3 + 4 = 7$. $\;28 \div 7 = 4$ groups.`, m`Boys: $3 \times 4 = 12$`]
            },
            {
              q: m`A drink uses juice and water in the ratio $2:7$. Jo makes 36 cups. How many cups are water?`, a: m`$28$ cups`, key: '28',
              steps: [m`One group: $2 + 7 = 9$ cups. $\;36 \div 9 = 4$ groups.`, m`Water: $7 \times 4 = 28$ cups`]
            }
          ],
          [
            {
              q: m`A shelter has only cats and dogs, in the ratio $5:4$. What is the ratio of cats to **all** the pets?`, a: m`$5:9$`, key: '5/9',
              steps: [m`One group: $5 + 4 = 9$ pets`, m`Cats to all: $5:9$`]
            },
            {
              q: m`A party has only adults and kids, in the ratio $2:9$. What is the ratio of kids to **all** the guests?`, a: m`$9:11$`, key: '9/11',
              steps: [m`One group: $2 + 9 = 11$ guests`, m`Kids to all: $9:11$`]
            }
          ],
          [
            {
              q: m`A bag has red, green, and yellow peppers in the ratio $2:3:5$. There are 60 peppers. How many are green?`, a: m`$18$ green peppers`, key: '18',
              steps: [m`One group: $2 + 3 + 5 = 10$ peppers. $\;60 \div 10 = 6$ groups.`, m`Green: $3 \times 6 = 18$`]
            },
            {
              q: m`A mix uses sand, gravel, and cement in the ratio $3:2:1$. A worker uses 48 bags in all. How many bags are sand?`, a: m`$24$ bags`, key: '24',
              steps: [m`One group: $3 + 2 + 1 = 6$ bags. $\;48 \div 6 = 8$ groups.`, m`Sand: $3 \times 8 = 24$ bags`]
            }
          ]
        ]
      },
      /* ------------------------------------------------------------------ */
      {
        name: 'Unit Rates',
        tiles: [
          [
            {
              q: m`6 pens cost \$24. What is the cost per pen?`, a: m`\$4 per pen`, key: '4',
              steps: [m`A unit rate is the amount for **1** unit, so divide by the number of units.`, m`$\$24 \div 6 = \$4$`]
            },
            {
              q: m`A bus travels 150 miles in 3 hours. How many miles per hour?`, a: m`$50$ miles per hour`, key: '50',
              steps: [m`A unit rate is the amount for **1** unit, so divide by the number of units.`, m`$150 \div 3 = 50$`]
            }
          ],
          [
            {
              q: m`Nia reads 72 pages in 4 hours. How many pages per hour?`, a: m`$18$ pages per hour`, key: '18',
              steps: [m`A unit rate is the amount for **1** unit, so divide by the number of units.`, m`$72 \div 4 = 18$`]
            },
            {
              q: m`12 oranges cost \$9. What is the price per orange?`, a: m`\$0.75 per orange`, key: '0.75',
              steps: [m`A unit rate is the amount for **1** unit, so divide by the number of units.`, m`$\$9 \div 12 = \$0.75$`]
            }
          ],
          [
            {
              q: m`A cheetah runs 105 feet in 3 seconds. How many feet per second?`, a: m`$35$ feet per second`, key: '35',
              steps: [m`A unit rate is the amount for **1** unit, so divide by the number of units.`, m`$105 \div 3 = 35$`]
            },
            {
              q: m`A faucet drips 9 cups of water in 6 hours. How many cups per hour?`, a: m`$1.5$ cups per hour`, key: '1.5',
              steps: [m`$9 \div 6 = 1.5$`, m`That is $1\frac{1}{2}$ cups per hour.`]
            }
          ],
          [
            {
              q: m`A machine packs 1,200 boxes in 25 minutes. How many boxes per minute?`, a: m`$48$ boxes per minute`, key: '48',
              steps: [m`A unit rate is the amount for **1** unit, so divide by the number of units.`, m`$1{,}200 \div 25 = 48$`]
            },
            {
              q: m`A car goes 348 miles on 12 gallons of gas. How many miles per gallon?`, a: m`$29$ miles per gallon`, key: '29',
              steps: [m`A unit rate is the amount for **1** unit, so divide by the number of units.`, m`$348 \div 12 = 29$`]
            }
          ],
          [
            {
              q: m`Sam walks $2\frac{1}{2}$ miles in $\frac{1}{2}$ hour. How many miles per hour?`, a: m`$5$ miles per hour`, key: '5',
              steps: [m`$2\frac{1}{2} \div \frac{1}{2} = \frac{5}{2} \times \frac{2}{1}$`, m`$= 5$ miles per hour`]
            },
            {
              q: m`A snail crawls $\frac{3}{4}$ foot in $\frac{1}{4}$ minute. How many feet per minute?`, a: m`$3$ feet per minute`, key: '3',
              steps: [m`$\frac{3}{4} \div \frac{1}{4} = \frac{3}{4} \times \frac{4}{1}$`, m`$= 3$ feet per minute`]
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
              q: m`Which is the better buy: 1 pound for \$3 or 2 pounds for \$5? Give its price per pound.`, a: m`2 pounds for \$5 (\$2.50 per pound)`, key: '2.5',
              steps: [m`$\$5 \div 2 = \$2.50$ per pound`, m`\$2.50 is less than \$3, so 2 pounds for \$5 is better.`]
            },
            {
              q: m`Which is the better buy: 1 pen for \$2 or 5 pens for \$8? Give its price per pen.`, a: m`5 pens for \$8 (\$1.60 per pen)`, key: '1.6',
              steps: [m`$\$8 \div 5 = \$1.60$ per pen`, m`\$1.60 is less than \$2, so 5 pens for \$8 is better.`]
            }
          ],
          [
            {
              q: m`What is the unit price of 8 bagels for \$6.00?`, a: m`\$0.75 per bagel`, key: '0.75',
              steps: [m`Unit price = total price $\div$ number of items.`, m`$\$6.00 \div 8 = \$0.75$`]
            },
            {
              q: m`What is the unit price of 10 pencils for \$1.50?`, a: m`\$0.15 per pencil`, key: '0.15',
              steps: [m`Unit price = total price $\div$ number of items.`, m`$\$1.50 \div 10 = \$0.15$`]
            }
          ],
          [
            {
              q: m`Which is the better buy: 4 cans for \$5.00 or 6 cans for \$7.80? Give its price per can.`, a: m`4 cans for \$5.00 (\$1.25 per can)`, key: '1.25',
              steps: [m`$\$5.00 \div 4 = \$1.25$ and $\$7.80 \div 6 = \$1.30$`, m`\$1.25 is lower, so 4 cans for \$5.00 is better.`]
            },
            {
              q: m`Which is the better buy: 3 boxes for \$7.50 or 5 boxes for \$12.00? Give its price per box.`, a: m`5 boxes for \$12.00 (\$2.40 per box)`, key: '2.4',
              steps: [m`$\$7.50 \div 3 = \$2.50$ and $\$12.00 \div 5 = \$2.40$`, m`\$2.40 is lower, so 5 boxes for \$12.00 is better.`]
            }
          ],
          [
            {
              q: m`Which is the better buy: 12 ounces for \$3.00 or 20 ounces for \$4.60? Give its price per ounce.`, a: m`20 ounces for \$4.60 (\$0.23 per ounce)`, key: '0.23',
              steps: [m`$\$3.00 \div 12 = \$0.25$ and $\$4.60 \div 20 = \$0.23$`, m`\$0.23 is lower, so 20 ounces is better.`]
            },
            {
              q: m`Which is the better buy: 16 ounces for \$4.80 or 30 ounces for \$7.50? Give its price per ounce.`, a: m`30 ounces for \$7.50 (\$0.25 per ounce)`, key: '0.25',
              steps: [m`$\$4.80 \div 16 = \$0.30$ and $\$7.50 \div 30 = \$0.25$`, m`\$0.25 is lower, so 30 ounces is better.`]
            }
          ],
          [
            {
              q: m`Plan A costs \$45 for 3 months. Plan B costs \$140 for 10 months. How much less per month is the cheaper plan?`, a: m`\$1 less per month (Plan B)`, key: '1',
              steps: [m`Plan A: $\$45 \div 3 = \$15$ per month`, m`Plan B: $\$140 \div 10 = \$14$ per month`, m`$\$15 - \$14 = \$1$, so Plan B is \$1 less per month.`]
            },
            {
              q: m`Gym A charges \$84 for 6 classes. Gym B charges \$110 for 10 classes. How much less per class is the cheaper gym?`, a: m`\$3 less per class (Gym B)`, key: '3',
              steps: [m`Gym A: $\$84 \div 6 = \$14$ per class`, m`Gym B: $\$110 \div 10 = \$11$ per class`, m`$\$14 - \$11 = \$3$, so Gym B is \$3 less per class.`]
            }
          ]
        ]
      },
      /* ------------------------------------------------------------------ */
      {
        name: 'Rates and Time',
        tiles: [
          [
            {
              q: m`A plane flies 500 miles per hour. How far does it fly in 3 hours?`, a: m`$1{,}500$ miles`, key: '1500',
              steps: [m`Distance or pay = rate $\times$ time, so multiply.`, m`$500 \times 3 = 1{,}500$`]
            },
            {
              q: m`Lou earns \$11 an hour. How much does he earn in 5 hours?`, a: m`\$55`, key: '55',
              steps: [m`Distance or pay = rate $\times$ time, so multiply.`, m`$\$11 \times 5 = \$55$`]
            }
          ],
          [
            {
              q: m`Kai reads 40 pages per hour. How many hours does it take him to read 200 pages?`, a: m`$5$ hours`, key: '5',
              steps: [m`Time = total amount $\div$ rate, so divide.`, m`$200 \div 40 = 5$`]
            },
            {
              q: m`A train goes 60 miles per hour. How many hours does it take to go 270 miles?`, a: m`$4.5$ hours`, key: '4.5',
              steps: [m`$270 \div 60 = 4.5$`, m`That is $4\frac{1}{2}$ hours.`]
            }
          ],
          [
            {
              q: m`A pool fills at 15 gallons per minute from 1:10 PM to 1:40 PM. How many gallons go in?`, a: m`$450$ gallons`, key: '450',
              steps: [m`1:10 to 1:40 is 30 minutes.`, m`$30 \times 15 = 450$`]
            },
            {
              q: m`A baker makes 8 pies per hour from 6:00 AM to 10:30 AM. How many pies does she make?`, a: m`$36$ pies`, key: '36',
              steps: [m`6:00 to 10:30 is $4\frac{1}{2}$ hours.`, m`$4\frac{1}{2} \times 8 = 36$`]
            }
          ],
          [
            {
              q: m`A car wash washes 6 cars per hour. It is open 9:00 AM to 4:00 PM but closes from noon to 1:00 PM. How many cars does it wash?`, a: m`$36$ cars`, key: '36',
              steps: [m`9:00 to 4:00 is 7 hours. Take away 1 hour: 6 hours.`, m`$6 \times 6 = 36$`]
            },
            {
              q: m`A fountain pumps 20 gallons per minute from 3:00 PM to 3:45 PM, but it stops for 10 minutes. How many gallons does it pump?`, a: m`$700$ gallons`, key: '700',
              steps: [m`3:00 to 3:45 is 45 minutes. Take away 10: 35 minutes.`, m`$35 \times 20 = 700$`]
            }
          ],
          [
            {
              q: m`A cyclist rides 12 miles per hour for 2 hours, then 9 miles per hour for 3 hours. How far does she ride in all?`, a: m`$51$ miles`, key: '51',
              steps: [m`$12 \times 2 = 24$ miles`, m`$9 \times 3 = 27$ miles`, m`$24 + 27 = 51$ miles`]
            },
            {
              q: m`Ty earns \$10 an hour for 4 hours, then \$15 an hour for 2 hours. How much does he earn in all?`, a: m`\$70`, key: '70',
              steps: [m`$\$10 \times 4 = \$40$`, m`$\$15 \times 2 = \$30$`, m`$\$40 + \$30 = \$70$`]
            }
          ]
        ]
      },
      /* ------------------------------------------------------------------ */
      {
        name: 'Convert It',
        tiles: [
          [
            {
              q: m`3 feet = ? inches`, a: m`$36$ inches`, key: '36',
              steps: [m`$1$ ft $= 12$ in.`, m`$3 \times 12 = 36$`]
            },
            {
              q: m`2 pounds = ? ounces`, a: m`$32$ ounces`, key: '32',
              steps: [m`$1$ lb $= 16$ oz`, m`$2 \times 16 = 32$`]
            }
          ],
          [
            {
              q: m`5 meters = ? centimeters`, a: m`$500$ centimeters`, key: '500',
              steps: [m`$1$ m $= 100$ cm`, m`$5 \times 100 = 500$`]
            },
            {
              q: m`4,000 grams = ? kilograms`, a: m`$4$ kilograms`, key: '4',
              steps: [m`$1$ kg $= 1{,}000$ g`, m`$4{,}000 \div 1{,}000 = 4$`]
            }
          ],
          [
            {
              q: m`10 quarts = ? gallons`, a: m`$2.5$ gallons`, key: '2.5',
              steps: [m`$1$ gal $= 4$ qt`, m`$10 \div 4 = 2.5$, or $2\frac{1}{2}$ gallons`]
            },
            {
              q: m`27 feet = ? yards`, a: m`$9$ yards`, key: '9',
              steps: [m`$1$ yd $= 3$ ft`, m`$27 \div 3 = 9$`]
            }
          ],
          [
            {
              q: m`3.5 liters = ? milliliters`, a: m`$3{,}500$ milliliters`, key: '3500',
              steps: [m`$1$ L $= 1{,}000$ mL`, m`$3.5 \times 1{,}000 = 3{,}500$`]
            },
            {
              q: m`2,640 feet = ? miles`, a: m`$0.5$ mile`, key: '0.5',
              steps: [m`$1$ mi $= 5{,}280$ ft`, m`$2{,}640 \div 5{,}280 = 0.5$, or $\frac{1}{2}$ mile`]
            }
          ],
          [
            {
              q: m`A 2-gallon jug of milk is poured into 1-cup glasses. How many glasses can be filled?`, a: m`$32$ glasses`, key: '32',
              steps: [m`$1$ gal $= 4$ qt $= 8$ pt $= 16$ c`, m`$2 \times 16 = 32$ cups`]
            },
            {
              q: m`How many 250-milliliter glasses can be filled from 3 liters of juice?`, a: m`$12$ glasses`, key: '12',
              steps: [m`$3$ L $= 3{,}000$ mL`, m`$3{,}000 \div 250 = 12$`]
            }
          ]
        ]
      },
      /* ------------------------------------------------------------------ */
      {
        name: 'Circles and Pi',
        tiles: [
          [
            {
              q: m`To the nearest hundredth, what is the value of $\pi$?`, a: m`$3.14$`, key: '3.14',
              steps: [m`$\pi$ is the ratio of the circumference of a circle to its diameter.`, m`$\pi \approx 3.14$`]
            },
            {
              q: m`A circle has a radius of 4 inches. What is its diameter?`, a: m`$8$ inches`, key: '8',
              steps: [m`The diameter is twice the radius.`, m`$2 \times 4 = 8$`]
            }
          ],
          [
            {
              q: m`A circle has a diameter of 6 feet. Use $3.14$ for $\pi$. What is its circumference?`, a: m`$18.84$ feet`, key: '18.84',
              steps: [m`$C = \pi \times d$`, m`$3.14 \times 6 = 18.84$`]
            },
            {
              q: m`A circle has a diameter of 20 meters. Use $3.14$ for $\pi$. What is its circumference?`, a: m`$62.8$ meters`, key: '62.8',
              steps: [m`$C = \pi \times d$`, m`$3.14 \times 20 = 62.8$`]
            }
          ],
          [
            {
              q: m`A circle has a radius of 5 centimeters. Use $3.14$ for $\pi$. What is its circumference?`, a: m`$31.4$ centimeters`, key: '31.4',
              steps: [m`Diameter: $2 \times 5 = 10$ cm`, m`$C = 3.14 \times 10 = 31.4$`]
            },
            {
              q: m`A circle has a radius of 2 inches. Use $3.14$ for $\pi$. What is its circumference?`, a: m`$12.56$ inches`, key: '12.56',
              steps: [m`Diameter: $2 \times 2 = 4$ in.`, m`$C = 3.14 \times 4 = 12.56$`]
            }
          ],
          [
            {
              q: m`A circle has a circumference of about 47.1 inches. Use $3.14$ for $\pi$. What is its diameter?`, a: m`$15$ inches`, key: '15',
              steps: [m`$d = C \div \pi$`, m`$47.1 \div 3.14 = 15$`]
            },
            {
              q: m`A circle has a circumference of about 25.12 meters. Use $3.14$ for $\pi$. What is its diameter?`, a: m`$8$ meters`, key: '8',
              steps: [m`$d = C \div \pi$`, m`$25.12 \div 3.14 = 8$`]
            }
          ],
          [
            {
              q: m`A circle has a circumference of about 94.2 feet. Use $3.14$ for $\pi$. What is its **radius**?`, a: m`$15$ feet`, key: '15',
              steps: [m`$d = 94.2 \div 3.14 = 30$ ft`, m`The radius is half: $30 \div 2 = 15$ ft`]
            },
            {
              q: m`For every circle, the ratio of the circumference to the **radius** is the same number. Use $3.14$ for $\pi$. What is that number?`, a: m`$6.28$ (that is, $2\pi$)`, key: '6.28',
              steps: [m`$\frac{C}{d} = \pi$, and the radius is half the diameter.`, m`So $\frac{C}{r} = 2\pi \approx 2 \times 3.14 = 6.28$`]
            }
          ]
        ]
      }
    ],

    finals: [
      {
        category: 'Ratios and Units',
        q: m`A fruit punch uses orange juice, pineapple juice, and soda in the ratio $3:2:5$. Lena makes 5 liters of punch. How many **milliliters** of soda does she use?`,
        a: m`$2{,}500$ mL of soda`,
        key: '2500',
        steps: [
          m`$5$ L $= 5{,}000$ mL`,
          m`One group: $3 + 2 + 5 = 10$ parts, so each part is $5{,}000 \div 10 = 500$ mL.`,
          m`Soda: $5 \times 500 = 2{,}500$ mL`
        ]
      },
      {
        category: 'Better Buy',
        q: m`Brand A sells $1\frac{1}{2}$ pounds of nuts for \$4.80. Brand B sells 20 ounces for \$3.80. Which brand costs less per ounce, and what is its price per ounce?`,
        a: m`Brand B, \$0.19 per ounce (Brand A is \$0.20)`,
        key: '0.19',
        steps: [
          m`$1\frac{1}{2}$ lb $= 1\frac{1}{2} \times 16 = 24$ oz`,
          m`Brand A: $\$4.80 \div 24 = \$0.20$ per ounce`,
          m`Brand B: $\$3.80 \div 20 = \$0.19$ per ounce, so **Brand B** costs less.`
        ]
      },
      {
        category: 'Rates and Time',
        q: m`A printer prints 25 pages per minute. It runs from 8:50 AM to 9:30 AM, but it stops for 6 minutes to add paper. How many pages does it print?`,
        a: m`$850$ pages`,
        key: '850',
        steps: [
          m`8:50 to 9:30 is 40 minutes.`,
          m`Printing time: $40 - 6 = 34$ minutes`,
          m`$34 \times 25 = 850$ pages`
        ]
      }
    ]
  });
})();
