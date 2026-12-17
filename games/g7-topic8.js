/*
 * Grade 7 · Topic 8 Test Jeopardy — Solve Problems Involving Geometry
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
    id: 'g7-topic8',
    grade: 7,
    title: 'Topic 8 Test Jeopardy',
    subtitle: 'Solve Problems Involving Geometry',
    values: [100, 200, 300, 400, 500],

    categories: [
      /* ------------------------------------------------------------------ */
      {
        name: 'Scale Drawings',
        tiles: [
          [
            {
              q: m`A map scale is 1 in. = 12 ft. A wall is 3 in. long on the map. How long is the actual wall?`, a: m`$36$ ft`, key: '36',
              steps: [m`Each inch stands for 12 ft.`, m`$3 \times 12 = 36$ ft`]
            },
            {
              q: m`A drawing uses 1 cm = 4 m. A dock is 8 cm long on the drawing. How long is the actual dock?`, a: m`$32$ m`, key: '32',
              steps: [m`Each centimeter stands for 4 m.`, m`$8 \times 4 = 32$ m`]
            }
          ],
          [
            {
              q: m`A map uses 1 in. = 2.5 mi. A bike trail is 6 in. long on the map. How long is the actual trail?`, a: m`$15$ mi`, key: '15',
              steps: [m`Each inch stands for 2.5 mi.`, m`$6 \times 2.5 = 15$ mi`]
            },
            {
              q: m`A drawing uses 2 cm = 7 ft. A porch is 6 cm long on the drawing. How long is the actual porch?`, a: m`$21$ ft`, key: '21',
              steps: [m`$6 \div 2 = 3$ groups of 2 cm`, m`$3 \times 7 = 21$ ft`]
            }
          ],
          [
            {
              q: m`A drawing uses 1 in. = 4 ft. A shed is 26 ft long. How long is it on the drawing?`, a: m`$6.5$ in.`, key: '6.5',
              steps: [m`Divide the actual length by 4 ft per inch.`, m`$26 \div 4 = 6.5$ in.`]
            },
            {
              q: m`A map uses 1 cm = 50 km. A highway is 375 km long. How long is it on the map?`, a: m`$7.5$ cm`, key: '7.5',
              steps: [m`Divide the actual length by 50 km per centimeter.`, m`$375 \div 50 = 7.5$ cm`]
            }
          ],
          [
            {
              q: m`A rectangular deck is 5 in. by 4 in. on a drawing with the scale 1 in. = 3 ft. What is the actual area?`, a: m`$180$ sq ft`, key: '180',
              steps: [m`Actual sides: $15$ ft and $12$ ft`, m`$15 \times 12 = 180$ sq ft`]
            },
            {
              q: m`A rectangular yard is 3 cm by 7 cm on a drawing with the scale 1 cm = 2 m. What is the actual area?`, a: m`$84$ sq m`, key: '84',
              steps: [m`Actual sides: $6$ m and $14$ m`, m`$6 \times 14 = 84$ sq m`]
            }
          ],
          [
            {
              q: m`A floor is 4 in. by 6 in. on a plan with the scale 1 in. = 2 ft. Tile costs \$3 per square foot. What does the tile cost?`, a: m`\$288`, key: '288',
              steps: [m`Actual floor: $8$ ft by $12$ ft`, m`Area: $8 \times 12 = 96$ sq ft`, m`Cost: $96 \times \$3 = \$288$`]
            },
            {
              q: m`A lawn is 5 cm by 8 cm on a plan with the scale 1 cm = 1.5 m. Sod costs \$10 per square meter. What does the sod cost?`, a: m`\$900`, key: '900',
              steps: [m`Actual lawn: $7.5$ m by $12$ m`, m`Area: $7.5 \times 12 = 90$ sq m`, m`Cost: $90 \times \$10 = \$900$`]
            }
          ]
        ]
      },
      /* ------------------------------------------------------------------ */
      {
        name: 'Solve for x',
        tiles: [
          [
            {
              q: m`Angles of $x^\circ$ and $125^\circ$ are supplementary. Find $x$.`, a: m`$x = 55$`, key: '55',
              steps: [m`$x + 125 = 180$`, m`$x = 55$`]
            },
            {
              q: m`Two lines cross. Vertical angles measure $x^\circ$ and $64^\circ$. Find $x$.`, a: m`$x = 64$`, key: '64',
              steps: [m`Vertical angles are equal.`, m`$x = 64$`]
            }
          ],
          [
            {
              q: m`Vertical angles measure $(3x)^\circ$ and $81^\circ$. Find $x$.`, a: m`$x = 27$`, key: '27',
              steps: [m`$3x = 81$`, m`$x = 27$`]
            },
            {
              q: m`Angles of $(2x)^\circ$ and $50^\circ$ are complementary. Find $x$.`, a: m`$x = 20$`, key: '20',
              steps: [m`$2x + 50 = 90$`, m`$2x = 40$, so $x = 20$`]
            }
          ],
          [
            {
              q: m`Angles of $(5x + 5)^\circ$ and $55^\circ$ are complementary. Find $x$.`, a: m`$x = 6$`, key: '6',
              steps: [m`$5x + 5 + 55 = 90$`, m`$5x + 60 = 90$, so $5x = 30$ and $x = 6$`]
            },
            {
              q: m`Angles of $(7x)^\circ$ and $40^\circ$ are supplementary. Find $x$.`, a: m`$x = 20$`, key: '20',
              steps: [m`$7x + 40 = 180$`, m`$7x = 140$, so $x = 20$`]
            }
          ],
          [
            {
              q: m`Vertical angles measure $(6x - 12)^\circ$ and $(4x + 8)^\circ$. Find $x$.`, a: m`$x = 10$`, key: '10',
              steps: [m`Vertical angles are equal: $6x - 12 = 4x + 8$`, m`$2x = 20$, so $x = 10$`]
            },
            {
              q: m`Angles of $(x + 40)^\circ$ and $(3x - 20)^\circ$ are supplementary. Find $x$.`, a: m`$x = 40$`, key: '40',
              steps: [m`$x + 40 + 3x - 20 = 180$`, m`$4x + 20 = 180$, so $4x = 160$ and $x = 40$`]
            }
          ],
          [
            {
              q: m`Three angles make a straight line: $x^\circ$, $(2x)^\circ$, and $(3x)^\circ$. Find $x$.`, a: m`$x = 30$`, key: '30',
              steps: [m`$x + 2x + 3x = 180$`, m`$6x = 180$, so $x = 30$`]
            },
            {
              q: m`Three angles make a straight line: $(x + 10)^\circ$, $(2x)^\circ$, and $50^\circ$. Find $x$.`, a: m`$x = 40$`, key: '40',
              steps: [m`$x + 10 + 2x + 50 = 180$`, m`$3x + 60 = 180$, so $3x = 120$ and $x = 40$`]
            }
          ]
        ]
      },
      /* ------------------------------------------------------------------ */
      {
        name: 'Circumference',
        tiles: [
          [
            {
              q: m`A circle has a diameter of 8 cm. What is its circumference in terms of $\pi$?`, a: m`$8\pi$ cm`, key: '8',
              steps: [m`$C = \pi d$`, m`$C = 8\pi$ cm`]
            },
            {
              q: m`A circle has a radius of 6 in. What is its circumference in terms of $\pi$?`, a: m`$12\pi$ in.`, key: '12',
              steps: [m`$C = 2\pi r$`, m`$C = 2 \times 6 \times \pi = 12\pi$ in.`]
            }
          ],
          [
            {
              q: m`A circle has a diameter of 30 ft. Use 3.14 for $\pi$. What is its circumference?`, a: m`$94.2$ ft`, key: '94.2',
              steps: [m`$C = \pi d$`, m`$3.14 \times 30 = 94.2$ ft`]
            },
            {
              q: m`A circle has a radius of 2.5 m. Use 3.14 for $\pi$. What is its circumference?`, a: m`$15.7$ m`, key: '15.7',
              steps: [m`$d = 5$ m`, m`$3.14 \times 5 = 15.7$ m`]
            }
          ],
          [
            {
              q: m`A circle has a radius of 21 in. Use $\frac{22}{7}$ for $\pi$. What is its circumference?`, a: m`$132$ in.`, key: '132',
              steps: [m`$C = 2\pi r$`, m`$2 \times \frac{22}{7} \times 21 = 132$ in.`]
            },
            {
              q: m`A circle has a diameter of 35 cm. Use $\frac{22}{7}$ for $\pi$. What is its circumference?`, a: m`$110$ cm`, key: '110',
              steps: [m`$C = \pi d$`, m`$\frac{22}{7} \times 35 = 110$ cm`]
            }
          ],
          [
            {
              q: m`A circle has a circumference of 113.04 m. Use 3.14 for $\pi$. What is its radius?`, a: m`$18$ m`, key: '18',
              steps: [m`$d = 113.04 \div 3.14 = 36$ m`, m`$r = 36 \div 2 = 18$ m`]
            },
            {
              q: m`A circle has a circumference of 43.96 ft. Use 3.14 for $\pi$. What is its diameter?`, a: m`$14$ ft`, key: '14',
              steps: [m`$d = C \div \pi$`, m`$43.96 \div 3.14 = 14$ ft`]
            }
          ],
          [
            {
              q: m`A wheel with a diameter of 30 in. makes 50 full turns. How many **feet** does it roll? Use 3.14 for $\pi$.`, a: m`$392.5$ ft`, key: '392.5',
              steps: [m`One turn: $3.14 \times 30 = 94.2$ in.`, m`50 turns: $50 \times 94.2 = 4{,}710$ in.`, m`$4{,}710 \div 12 = 392.5$ ft`]
            },
            {
              q: m`A wheel has a diameter of 16 in. How many full turns does it make to roll 1,004.8 in.? Use 3.14 for $\pi$.`, a: m`$20$ turns`, key: '20',
              steps: [m`One turn: $3.14 \times 16 = 50.24$ in.`, m`$1{,}004.8 \div 50.24 = 20$ turns`]
            }
          ]
        ]
      },
      /* ------------------------------------------------------------------ */
      {
        name: 'Area of Circles',
        tiles: [
          [
            {
              q: m`A circle has a radius of 3 m. What is its area in terms of $\pi$?`, a: m`$9\pi$ sq m`, key: '9',
              steps: [m`$A = \pi r^2$`, m`$A = \pi \times 3^2 = 9\pi$ sq m`]
            },
            {
              q: m`A circle has a radius of 10 in. What is its area in terms of $\pi$?`, a: m`$100\pi$ sq in.`, key: '100',
              steps: [m`$A = \pi r^2$`, m`$A = \pi \times 10^2 = 100\pi$ sq in.`]
            }
          ],
          [
            {
              q: m`A circle has a diameter of 8 ft. What is its area in terms of $\pi$?`, a: m`$16\pi$ sq ft`, key: '16',
              steps: [m`$r = 8 \div 2 = 4$ ft`, m`$A = \pi \times 4^2 = 16\pi$ sq ft`]
            },
            {
              q: m`A circle has a diameter of 12 cm. What is its area in terms of $\pi$?`, a: m`$36\pi$ sq cm`, key: '36',
              steps: [m`$r = 12 \div 2 = 6$ cm`, m`$A = \pi \times 6^2 = 36\pi$ sq cm`]
            }
          ],
          [
            {
              q: m`A circle has a radius of 5 cm. Use 3.14 for $\pi$. What is its area?`, a: m`$78.5$ sq cm`, key: '78.5',
              steps: [m`$A = \pi r^2 \approx 3.14 \times 25$`, m`$= 78.5$ sq cm`]
            },
            {
              q: m`A circle has a radius of 2 ft. Use 3.14 for $\pi$. What is its area?`, a: m`$12.56$ sq ft`, key: '12.56',
              steps: [m`$A = \pi r^2 \approx 3.14 \times 4$`, m`$= 12.56$ sq ft`]
            }
          ],
          [
            {
              q: m`A circular field has a diameter of 20 m. Use 3.14 for $\pi$. What is its area?`, a: m`$314$ sq m`, key: '314',
              steps: [m`$r = 10$ m`, m`$A \approx 3.14 \times 100 = 314$ sq m`]
            },
            {
              q: m`A circular mat has a diameter of 14 in. Use $\frac{22}{7}$ for $\pi$. What is its area?`, a: m`$154$ sq in.`, key: '154',
              steps: [m`$r = 7$ in.`, m`$A = \frac{22}{7} \times 49 = 154$ sq in.`]
            }
          ],
          [
            {
              q: m`A circle has an area of 50.24 sq cm. Use 3.14 for $\pi$. What is its diameter?`, a: m`$8$ cm`, key: '8',
              steps: [m`$r^2 = 50.24 \div 3.14 = 16$`, m`$r = 4$ cm, so $d = 8$ cm`]
            },
            {
              q: m`A half circle has a diameter of 10 ft. Use 3.14 for $\pi$. What is its area?`, a: m`$39.25$ sq ft`, key: '39.25',
              steps: [m`$r = 5$ ft. Whole circle: $3.14 \times 25 = 78.5$ sq ft`, m`Half: $78.5 \div 2 = 39.25$ sq ft`]
            }
          ]
        ]
      },
      /* ------------------------------------------------------------------ */
      {
        name: 'Surface Area',
        tiles: [
          [
            {
              q: m`What is the surface area of a cube with 3 cm edges?`, a: m`$54$ sq cm`, key: '54',
              steps: [m`One face: $3 \times 3 = 9$ sq cm`, m`6 faces: $6 \times 9 = 54$ sq cm`]
            },
            {
              q: m`What is the surface area of a cube with 5 in. edges?`, a: m`$150$ sq in.`, key: '150',
              steps: [m`One face: $5 \times 5 = 25$ sq in.`, m`6 faces: $6 \times 25 = 150$ sq in.`]
            }
          ],
          [
            {
              q: m`A rectangular prism is 5 ft by 2 ft by 1 ft. What is its surface area?`, a: m`$34$ sq ft`, key: '34',
              steps: [m`Faces: $5 \times 2 = 10$, $5 \times 1 = 5$, $2 \times 1 = 2$`, m`$2(10 + 5 + 2) = 34$ sq ft`]
            },
            {
              q: m`A rectangular prism is 4 m by 3 m by 2 m. What is its surface area?`, a: m`$52$ sq m`, key: '52',
              steps: [m`Faces: $4 \times 3 = 12$, $4 \times 2 = 8$, $3 \times 2 = 6$`, m`$2(12 + 8 + 6) = 52$ sq m`]
            }
          ],
          [
            {
              q: m`A triangular prism is 5 cm long. Its bases are right triangles with sides 6 cm, 8 cm, and 10 cm. What is its surface area?`, a: m`$168$ sq cm`, key: '168',
              steps: [m`Two triangles: $2 \times \frac{1}{2} \times 6 \times 8 = 48$`, m`Three rectangles: $(6 + 8 + 10) \times 5 = 120$`, m`$48 + 120 = 168$ sq cm`]
            },
            {
              q: m`A triangular prism is 10 in. long. Its bases are right triangles with sides 5 in., 12 in., and 13 in. What is its surface area?`, a: m`$360$ sq in.`, key: '360',
              steps: [m`Two triangles: $2 \times \frac{1}{2} \times 5 \times 12 = 60$`, m`Three rectangles: $(5 + 12 + 13) \times 10 = 300$`, m`$60 + 300 = 360$ sq in.`]
            }
          ],
          [
            {
              q: m`An open box (no lid) is 10 in. long, 6 in. wide, and 4 in. tall. What is the area of the outside of the box?`, a: m`$188$ sq in.`, key: '188',
              steps: [m`Bottom only: $10 \times 6 = 60$`, m`Sides: $2(10 \times 4) + 2(6 \times 4) = 80 + 48 = 128$`, m`$60 + 128 = 188$ sq in.`]
            },
            {
              q: m`A square pyramid has a 6 m by 6 m base. Each triangle face has a base of 6 m and a height of 5 m. What is its surface area?`, a: m`$96$ sq m`, key: '96',
              steps: [m`Base: $6 \times 6 = 36$`, m`4 triangles: $4 \times \frac{1}{2} \times 6 \times 5 = 60$`, m`$36 + 60 = 96$ sq m`]
            }
          ],
          [
            {
              q: m`A crate is 10 ft by 8 ft by 5 ft. Paint costs \$0.50 per square foot. How much does it cost to paint the whole outside?`, a: m`\$170`, key: '170',
              steps: [m`$SA = 2(80 + 50 + 40) = 340$ sq ft`, m`$340 \times \$0.50 = \$170$`]
            },
            {
              q: m`A gift box is 12 in. by 10 in. by 4 in. How much wrapping paper covers it exactly, with no overlap?`, a: m`$416$ sq in.`, key: '416',
              steps: [m`Faces: $12 \times 10 = 120$, $12 \times 4 = 48$, $10 \times 4 = 40$`, m`$2(120 + 48 + 40) = 416$ sq in.`]
            }
          ]
        ]
      },
      /* ------------------------------------------------------------------ */
      {
        name: 'Volume',
        tiles: [
          [
            {
              q: m`What is the volume of a cube with 4 cm edges?`, a: m`$64$ cu cm`, key: '64',
              steps: [m`$V = s \times s \times s$`, m`$4 \times 4 \times 4 = 64$ cu cm`]
            },
            {
              q: m`What is the volume of a rectangular prism that is 5 in. by 3 in. by 2 in.?`, a: m`$30$ cu in.`, key: '30',
              steps: [m`$V = \ell w h$`, m`$5 \times 3 \times 2 = 30$ cu in.`]
            }
          ],
          [
            {
              q: m`What is the volume of a rectangular prism that is 8 m by 5 m by 3 m?`, a: m`$120$ cu m`, key: '120',
              steps: [m`$V = \ell w h$`, m`$8 \times 5 \times 3 = 120$ cu m`]
            },
            {
              q: m`A prism has a base area of 24 sq ft and a height of 7 ft. What is its volume?`, a: m`$168$ cu ft`, key: '168',
              steps: [m`$V = Bh$`, m`$24 \times 7 = 168$ cu ft`]
            }
          ],
          [
            {
              q: m`A triangular prism is 12 cm long. Each triangle base has a base of 8 cm and a height of 5 cm. What is its volume?`, a: m`$240$ cu cm`, key: '240',
              steps: [m`$B = \frac{1}{2} \times 8 \times 5 = 20$ sq cm`, m`$V = 20 \times 12 = 240$ cu cm`]
            },
            {
              q: m`A triangular prism is 9 in. long. Each triangle base has a base of 10 in. and a height of 6 in. What is its volume?`, a: m`$270$ cu in.`, key: '270',
              steps: [m`$B = \frac{1}{2} \times 10 \times 6 = 30$ sq in.`, m`$V = 30 \times 9 = 270$ cu in.`]
            }
          ],
          [
            {
              q: m`A box is 12 in. by 10 in. by 6 in. Shipping costs \$0.05 per cubic inch. What is the shipping cost?`, a: m`\$36`, key: '36',
              steps: [m`$V = 12 \times 10 \times 6 = 720$ cu in.`, m`$720 \times \$0.05 = \$36$`]
            },
            {
              q: m`A fish tank is 20 in. by 10 in. by 12 in. It is filled halfway. How many cubic inches of water are in it?`, a: m`$1{,}200$ cu in.`, key: '1200',
              steps: [m`Full tank: $20 \times 10 \times 12 = 2{,}400$ cu in.`, m`Half: $2{,}400 \div 2 = 1{,}200$ cu in.`]
            }
          ],
          [
            {
              q: m`A rectangular prism has a volume of 360 cu cm. It is 10 cm long and 6 cm wide. How tall is it?`, a: m`$6$ cm`, key: '6',
              steps: [m`$360 = 10 \times 6 \times h = 60h$`, m`$h = 360 \div 60 = 6$ cm`]
            },
            {
              q: m`A rectangular prism has a volume of 315 cu ft. It is 9 ft long and 5 ft tall. How wide is it?`, a: m`$7$ ft`, key: '7',
              steps: [m`$315 = 9 \times w \times 5 = 45w$`, m`$w = 315 \div 45 = 7$ ft`]
            }
          ]
        ]
      }
    ],

    finals: [
      {
        category: 'Composite Area',
        q: m`A figure is a 12 m by 8 m rectangle with a half circle on the 8 m side. Use 3.14 for $\pi$. What is its area?`,
        a: m`$121.12$ sq m`,
        key: '121.12',
        steps: [
          m`Rectangle: $12 \times 8 = 96$ sq m`,
          m`Half circle: $r = 4$ m, so $\frac{1}{2} \times 3.14 \times 16 = 25.12$ sq m`,
          m`Total: $96 + 25.12 = 121.12$ sq m`
        ]
      },
      {
        category: 'Cross Sections',
        q: m`A right rectangular prism is 15 cm long, 8 cm wide, and 6 cm tall. A plane slices it parallel to its base. What is the area of the cross section?`,
        a: m`$120$ sq cm`,
        key: '120',
        steps: [
          m`A slice parallel to the base is the same size as the base.`,
          m`Base: $15 \times 8 = 120$ sq cm`
        ]
      },
      {
        category: 'Volume and Cost',
        q: m`A box is 12 in. by 9 in. by 6 in. Packing peanuts cost \$0.02 per cubic inch. How much does it cost to fill the box?`,
        a: m`\$12.96`,
        key: '12.96',
        steps: [
          m`$V = 12 \times 9 \times 6 = 648$ cu in.`,
          m`Cost: $648 \times \$0.02 = \$12.96$`
        ]
      }
    ]
  });
})();
