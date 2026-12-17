/*
 * Grade 7 · Topic 8 Test Review — Solve Problems Involving Geometry (Lessons 8-1 to 8-9)
 *
 * The sections follow the question types on the Topic 8 Assessment, in order.
 * The problems are new or come from Lessons 8-1 to 8-9 (not from the test itself).
 * Figures are pictures in assets/img/g7-topic8/ (made by a small script, so they are exact).
 *
 * Text rules:  $...$ is math,  \$ is a dollar sign,  **bold**,  a blank line starts a new paragraph.
 */
(function () {
  var m = String.raw;
  var img = function (name, alt) { return { src: 'assets/img/g7-topic8/' + name + '.svg', alt: alt }; };

  WDMS.registerReview({
    id: 'g7-topic8',
    grade: 7,
    assessment: 'test',
    learning: true,
    title: 'Topic 8 Test Review',
    subtitle: 'Solve Problems Involving Geometry',

    sections: [
      { id: 's1', title: 'Name quadrilaterals', lesson: '8-2', blurb: 'Use sides, angles, and parallel sides to name a quadrilateral.' },
      { id: 's2', title: 'Cross sections', lesson: '8-7', blurb: 'The flat shape you see when a plane slices a solid.' },
      { id: 's3', title: 'How many triangles?', lesson: '8-3', blurb: 'One triangle, more than one, or none.' },
      { id: 's4', title: 'Scale drawings', lesson: '8-1', blurb: 'Actual lengths, actual areas, and cost.' },
      { id: 's5', title: 'Angle equations', lesson: '8-4', blurb: 'Vertical, supplementary, and complementary angles with x.' },
      { id: 's6', title: 'Circumference', lesson: '8-5', blurb: 'Distance around, wheel turns, and working backward.' },
      { id: 's7', title: 'Area of a circle', lesson: '8-6', blurb: 'A = πr², cost, and working backward.' },
      { id: 's8', title: 'Area of composite figures', lesson: '8-8', blurb: 'Split a shape into rectangles, triangles, and half circles.' },
      { id: 's9', title: 'Volume', lesson: '8-9', blurb: 'V = Bh for prisms, cost, and missing dimensions.' },
      { id: 's10', title: 'Surface area', lesson: '8-8', blurb: 'Add the areas of all the faces.' }
    ],

    problems: [
      /* ------------------------------------------------------------------ *
       * 1 · Name quadrilaterals (Lesson 8-2)
       * ------------------------------------------------------------------ */
      {
        id: 's1-a', section: 's1', type: 'mc',
        prompt: m`A quadrilateral has **exactly one** pair of parallel sides. What is it?`,
        options: ['Trapezoid', 'Parallelogram', 'Rhombus', 'Rectangle'],
        correct: 0,
        hints: [m`Parallelograms, rhombuses, and rectangles all have **two** pairs of parallel sides.`, m`Which quadrilateral has just one pair?`],
        steps: [m`Parallelogram, rhombus, rectangle: two pairs of parallel sides each.`, m`Exactly one pair of parallel sides: **trapezoid**.`]
      },
      {
        id: 's1-b', section: 's1', type: 'mc',
        prompt: m`A garden has four sides: 6 ft, 6 ft, 9 ft, and 9 ft. The equal sides are next to each other, and no sides are parallel. What shape is the garden?`,
        options: ['Kite', 'Parallelogram', 'Rectangle', 'Trapezoid'],
        correct: 0,
        hints: [m`In a parallelogram, the equal sides are **across** from each other.`, m`Two pairs of equal sides that are **next to** each other make a special shape.`],
        steps: [m`Equal sides next to each other: 6 and 6 meet, 9 and 9 meet.`, m`No parallel sides, so it is not a parallelogram or trapezoid.`, m`**Answer:** kite`]
      },
      {
        id: 's1-c', section: 's1', type: 'number',
        prompt: m`A quadrilateral has angles of $80^\circ$, $115^\circ$, and $80^\circ$. What is the measure of the fourth angle?`,
        answer: '85', unit: '°',
        hints: [m`The angles of a quadrilateral add up to $360^\circ$.`, m`$360 - 80 - 115 - 80$`],
        steps: [m`$80 + 115 + 80 = 275$`, m`$360 - 275 = 85$`, m`**Answer:** $85^\circ$`]
      },

      /* ------------------------------------------------------------------ *
       * 2 · Cross sections (Lesson 8-7)
       * ------------------------------------------------------------------ */
      {
        id: 's2-a', section: 's2', type: 'mc',
        prompt: m`A plane slices the cylinder parallel to its bases. What is the shape of the cross section?`,
        image: img('cylinder-h', 'A cylinder sliced by a flat plane parallel to its top and bottom.'),
        options: ['Circle', 'Rectangle', 'Triangle', 'Square'],
        correct: 0,
        hints: [m`A slice parallel to the bases is like a copy of a base.`, m`What shape are the bases of a cylinder?`],
        steps: [m`Slices parallel to the bases match the bases.`, m`The bases are circles, so the cross section is a **circle**.`]
      },
      {
        id: 's2-b', section: 's2', type: 'mc',
        prompt: m`A plane slices the cylinder straight down through the center of its top, perpendicular to the bases. What is the shape of the cross section?`,
        image: img('cylinder-v', 'A cylinder sliced by a flat plane going straight down through the center of its top.'),
        options: ['Rectangle', 'Circle', 'Triangle', 'Trapezoid'],
        correct: 0,
        hints: [m`The slice goes from the top base to the bottom base.`, m`Its width is the diameter and its height is the cylinder's height.`],
        steps: [m`The slice is as wide as the diameter and as tall as the cylinder.`, m`Straight sides with right angles: a **rectangle**.`]
      },
      {
        id: 's2-c', section: 's2', type: 'parts',
        prompt: m`A right rectangular prism is 10 in. long, 6 in. wide, and 4 in. tall.`,
        image: img('prism-10-6-4', 'A rectangular prism 10 inches long, 6 inches wide, and 4 inches tall.'),
        parts: [
          { label: 'A', prompt: 'A plane slices it parallel to the base. Area of the cross section?', type: 'number', answer: '60', unit: 'sq in.' },
          { label: 'B', prompt: 'A plane slices it parallel to the front face (10 in. by 4 in.). Area of the cross section?', type: 'number', answer: '40', unit: 'sq in.' }
        ],
        hints: [m`A slice parallel to a face is the same size as that face.`, m`The base is 10 in. by 6 in. The front face is 10 in. by 4 in.`],
        steps: [m`Parallel to the base: a 10 in. by 6 in. rectangle, $10 \times 6 = 60$ sq in.`, m`Parallel to the front: a 10 in. by 4 in. rectangle, $10 \times 4 = 40$ sq in.`]
      },
      {
        id: 's2-d', section: 's2', type: 'mc',
        prompt: m`A plane slices a right square pyramid straight down through its top vertex, perpendicular to the base. What is the shape of the cross section?`,
        options: ['Triangle', 'Square', 'Rectangle', 'Circle'],
        correct: 0,
        hints: [m`The slice touches the top point and goes across the base.`, m`A shape with a bottom edge and one top point is…`],
        steps: [m`The slice has one edge along the base and comes to a point at the top vertex.`, m`**Answer:** a triangle`]
      },

      /* ------------------------------------------------------------------ *
       * 3 · How many triangles? (Lesson 8-3)
       * ------------------------------------------------------------------ */
      {
        id: 's3-a', section: 's3', type: 'mc',
        prompt: m`A triangle has sides of 8 cm and 12 cm, and the angle between them is $40^\circ$. How many different triangles can be drawn?`,
        options: ['Exactly one', 'More than one', 'None'],
        correct: 0,
        hints: [m`The angle is **between** the two given sides (an included angle).`, m`Two sides and the included angle fix the third side.`],
        steps: [m`Draw the 8 cm and 12 cm sides with a $40^\circ$ angle between them.`, m`Only one segment can join their ends: **exactly one** triangle.`]
      },
      {
        id: 's3-b', section: 's3', type: 'mc',
        prompt: m`Can side lengths of 5 m, 9 m, and 15 m form a triangle?`,
        options: ['No, because 5 + 9 is less than 15.', 'Yes, exactly one triangle.', 'Yes, more than one triangle.'],
        correct: 0,
        hints: [m`The two shorter sides must add to more than the longest side.`, m`$5 + 9 = \;?$`],
        steps: [m`$5 + 9 = 14$`, m`$14 < 15$, so the short sides cannot meet: **no triangle**.`]
      },
      {
        id: 's3-c', section: 's3', type: 'number',
        prompt: m`Two sides of a triangle are 7 ft and 11 ft. What is the **greatest** whole-number length the third side can have?`,
        answer: '17', unit: 'ft',
        hints: [m`The third side must be **less** than the sum of the other two.`, m`$7 + 11 = 18$`],
        steps: [m`The third side must be less than $7 + 11 = 18$ ft.`, m`The greatest whole number less than 18 is 17.`, m`**Answer:** 17 ft`]
      },

      /* ------------------------------------------------------------------ *
       * 4 · Scale drawings (Lesson 8-1)
       * ------------------------------------------------------------------ */
      {
        id: 's4-a', section: 's4', type: 'parts',
        prompt: m`A drawing of a rectangular patio is 9 cm by 6 cm. The scale is 3 cm = 4 ft. Pavers cost \$4.50 per square foot.`,
        parts: [
          { label: 'A', prompt: 'Actual length', type: 'number', answer: '12', unit: 'ft' },
          { label: 'B', prompt: 'Actual width', type: 'number', answer: '8', unit: 'ft' },
          { label: 'C', prompt: 'Actual area', type: 'number', answer: '96', unit: 'sq ft' },
          { label: 'D', prompt: 'Cost of the pavers', type: 'number', answer: '432', prefix: '$' }
        ],
        hints: [m`Each 3 cm on the drawing is 4 ft. How many groups of 3 cm are in 9 cm? In 6 cm?`, m`Find the area with the actual lengths, then multiply by \$4.50.`],
        steps: [
          m`Length: $9 \div 3 = 3$ groups, $3 \times 4 = 12$ ft. Width: $6 \div 3 = 2$ groups, $2 \times 4 = 8$ ft.`,
          m`Area: $12 \times 8 = 96$ sq ft`,
          m`Cost: $96 \times \$4.50 = \$432$`
        ]
      },
      {
        id: 's4-b', section: 's4', type: 'number',
        prompt: m`On a drawing, a garden is a right triangle with legs of 4 in. and 6 in. The scale is 1 in. = 2.5 ft. What is the actual area of the garden?`,
        answer: '75', unit: 'sq ft',
        hints: [m`Find the actual legs first: multiply each by 2.5.`, m`Area of a triangle: $\frac{1}{2}bh$`],
        steps: [m`Actual legs: $4 \times 2.5 = 10$ ft and $6 \times 2.5 = 15$ ft`, m`Area: $\frac{1}{2} \times 10 \times 15 = 75$ sq ft`]
      },
      {
        id: 's4-c', section: 's4', type: 'number',
        prompt: m`A map uses the scale 2 cm = 15 km. Two towns are 7 cm apart on the map. What is the actual distance?`,
        answer: '52.5', unit: 'km',
        hints: [m`How many groups of 2 cm are in 7 cm?`, m`Each group is 15 km.`],
        steps: [m`$7 \div 2 = 3.5$ groups`, m`$3.5 \times 15 = 52.5$ km`]
      },

      /* ------------------------------------------------------------------ *
       * 5 · Angle equations (Lesson 8-4)
       * ------------------------------------------------------------------ */
      {
        id: 's5-a', section: 's5', type: 'number',
        prompt: m`Two lines cross. Find the value of $x$.`,
        image: img('t-vert-a', 'Two lines cross. Two vertical angles are marked (3x + 20) degrees and (5x − 10) degrees.'),
        answer: '15',
        hints: [m`The marked angles are vertical angles, so they are equal.`, m`$3x + 20 = 5x - 10$`],
        steps: [m`$3x + 20 = 5x - 10$`, m`Subtract $3x$: $20 = 2x - 10$. Add 10: $30 = 2x$.`, m`$x = 15$`, m`**Check:** $3(15) + 20 = 65$ and $5(15) - 10 = 65$ ✓`]
      },
      {
        id: 's5-b', section: 's5', type: 'number',
        prompt: m`The two angles are on a straight line. Find the value of $x$.`,
        image: img('t-supp-a', 'A straight line with a ray. The angles are (6x) degrees and (2x + 20) degrees.'),
        answer: '20',
        hints: [m`The angles are supplementary: they add to $180^\circ$.`, m`$6x + 2x + 20 = 180$`],
        steps: [m`$6x + 2x + 20 = 180$`, m`$8x + 20 = 180$, so $8x = 160$`, m`$x = 20$ (the angles are $120^\circ$ and $60^\circ$)`]
      },
      {
        id: 's5-c', section: 's5', type: 'number',
        prompt: m`The two angles form a right angle. Find the value of $x$.`,
        image: img('t-comp-a', 'A right angle split into two angles: (2x) degrees and (x + 15) degrees.'),
        answer: '25',
        hints: [m`The angles are complementary: they add to $90^\circ$.`, m`$2x + x + 15 = 90$`],
        steps: [m`$3x + 15 = 90$`, m`$3x = 75$`, m`$x = 25$ (the angles are $50^\circ$ and $40^\circ$)`]
      },

      /* ------------------------------------------------------------------ *
       * 6 · Circumference (Lesson 8-5)
       * ------------------------------------------------------------------ */
      {
        id: 's6-a', section: 's6', type: 'number',
        prompt: m`A bike wheel has a diameter of 20 inches. How many full turns does it make to travel 157 feet? Use 3.14 for $\pi$.`,
        answer: '30', unit: 'turns',
        hints: [m`One turn moves the bike one circumference: $C = \pi d$.`, m`Change 157 feet to inches before you divide.`],
        steps: [m`One turn: $3.14 \times 20 = 62.8$ in.`, m`$157$ ft $= 157 \times 12 = 1{,}884$ in.`, m`$1{,}884 \div 62.8 = 30$ turns`]
      },
      {
        id: 's6-b', section: 's6', type: 'number',
        prompt: m`A circular track has a radius of 35 m. How long is one lap? Use $\frac{22}{7}$ for $\pi$.`,
        answer: '220', unit: 'm',
        hints: [m`$C = 2\pi r$`, m`$2 \times \frac{22}{7} \times 35$`],
        steps: [m`$C = 2 \times \frac{22}{7} \times 35$`, m`$= 2 \times 22 \times 5 = 220$ m`]
      },
      {
        id: 's6-c', section: 's6', type: 'number',
        prompt: m`A circle has a circumference of 94.2 cm. What is its **radius**? Use 3.14 for $\pi$.`,
        answer: '15', unit: 'cm',
        hints: [m`First find the diameter: $d = C \div \pi$.`, m`The radius is half the diameter.`],
        steps: [m`$d = 94.2 \div 3.14 = 30$ cm`, m`$r = 30 \div 2 = 15$ cm`]
      },

      /* ------------------------------------------------------------------ *
       * 7 · Area of a circle (Lesson 8-6)
       * ------------------------------------------------------------------ */
      {
        id: 's7-a', section: 's7', type: 'parts',
        prompt: m`A circular rug has a radius of 3 ft. It costs \$12 per square foot. Use 3.14 for $\pi$.`,
        parts: [
          { label: 'A', prompt: 'Area of the rug', type: 'number', answer: '28.26', unit: 'sq ft' },
          { label: 'B', prompt: 'Cost of the rug', type: 'number', answer: '339.12', prefix: '$' }
        ],
        hints: [m`$A = \pi r^2$`, m`Then multiply the area by \$12.`],
        steps: [m`$A \approx 3.14 \times 3^2 = 3.14 \times 9 = 28.26$ sq ft`, m`Cost: $28.26 \times \$12 = \$339.12$`]
      },
      {
        id: 's7-b', section: 's7', type: 'number',
        prompt: m`A circle has a diameter of 10 m. Find its area **in terms of** $\pi$. Type the number that goes in front of $\pi$.`,
        answer: '25', unit: 'π sq m',
        hints: [m`Find the radius first: half of 10.`, m`$A = \pi r^2$`],
        steps: [m`$r = 10 \div 2 = 5$ m`, m`$A = \pi \times 5^2 = 25\pi$ sq m`]
      },
      {
        id: 's7-c', section: 's7', type: 'number',
        prompt: m`The area of a circular window is 200.96 square inches. What is its **diameter**? Use 3.14 for $\pi$.`,
        answer: '16', unit: 'in.',
        hints: [m`$200.96 = 3.14 \times r^2$. Divide to find $r^2$.`, m`Which number times itself gives $r^2$? Then double $r$.`],
        steps: [m`$r^2 = 200.96 \div 3.14 = 64$`, m`$r = 8$ in., because $8 \times 8 = 64$`, m`$d = 2 \times 8 = 16$ in.`]
      },

      /* ------------------------------------------------------------------ *
       * 8 · Area of composite figures (Lesson 8-8)
       * ------------------------------------------------------------------ */
      {
        id: 's8-a', section: 's8', type: 'number',
        prompt: m`Find the area of the room.`,
        image: img('l-room-a', 'An L-shaped room. Bottom 14 ft, left side 12 ft, top 8 ft, right side 7 ft; the cut-out corner is 6 ft wide and 5 ft tall.'),
        answer: '138', unit: 'sq ft',
        hints: [m`Think of a 14 ft by 12 ft rectangle with a corner cut out.`, m`The missing corner is 6 ft by 5 ft.`],
        steps: [m`Big rectangle: $14 \times 12 = 168$ sq ft`, m`Missing corner: $6 \times 5 = 30$ sq ft`, m`$168 - 30 = 138$ sq ft`, m`**Or** split it: $8 \times 12 + 6 \times 7 = 96 + 42 = 138$ ✓`]
      },
      {
        id: 's8-b', section: 's8', type: 'number',
        prompt: m`Find the area of the figure: a rectangle with a triangle on top.`,
        image: img('house-a', 'A rectangle 10 ft wide and 6 ft tall with a triangle on top. The triangle is 4 ft tall.'),
        answer: '80', unit: 'sq ft',
        hints: [m`Rectangle: $10 \times 6$.`, m`Triangle: $\frac{1}{2} \times 10 \times 4$.`],
        steps: [m`Rectangle: $10 \times 6 = 60$ sq ft`, m`Triangle: $\frac{1}{2} \times 10 \times 4 = 20$ sq ft`, m`Total: $60 + 20 = 80$ sq ft`]
      },
      {
        id: 's8-c', section: 's8', type: 'number',
        prompt: m`Find the area of the figure: a rectangle with a half circle on one end. Use 3.14 for $\pi$.`,
        image: img('semi-a', 'A rectangle 10 m long and 8 m tall with a half circle on its right side. The half circle has a diameter of 8 m.'),
        answer: '105.12', unit: 'sq m',
        hints: [m`The half circle's diameter is the 8 m side, so its radius is 4 m.`, m`Half circle: $\frac{1}{2}\pi r^2$`],
        steps: [m`Rectangle: $10 \times 8 = 80$ sq m`, m`Half circle: $\frac{1}{2} \times 3.14 \times 4^2 = 25.12$ sq m`, m`Total: $80 + 25.12 = 105.12$ sq m`]
      },

      /* ------------------------------------------------------------------ *
       * 9 · Volume (Lesson 8-9)
       * ------------------------------------------------------------------ */
      {
        id: 's9-a', section: 's9', type: 'parts',
        prompt: m`A box is 10 in. long, 6 in. wide, and 3.5 in. tall. Shipping costs \$0.12 per cubic inch.`,
        parts: [
          { label: 'A', prompt: 'Volume of the box', type: 'number', answer: '210', unit: 'cu in.' },
          { label: 'B', prompt: 'Cost to ship the box', type: 'number', answer: '25.20', prefix: '$' }
        ],
        hints: [m`$V = \ell w h$`, m`Then multiply the volume by \$0.12.`],
        steps: [m`$V = 10 \times 6 \times 3.5 = 210$ cubic inches`, m`Cost: $210 \times \$0.12 = \$25.20$`]
      },
      {
        id: 's9-b', section: 's9', type: 'number',
        prompt: m`Find the volume of the triangular prism.`,
        image: img('triprism-v-a', 'A triangular prism. The triangle has a base of 6 cm and a height of 4 cm. The prism is 10 cm long.'),
        answer: '120', unit: 'cu cm',
        hints: [m`$V = Bh$, where $B$ is the area of the triangle.`, m`$B = \frac{1}{2} \times 6 \times 4$`],
        steps: [m`$B = \frac{1}{2} \times 6 \times 4 = 12$ sq cm`, m`$V = 12 \times 10 = 120$ cubic cm`]
      },
      {
        id: 's9-c', section: 's9', type: 'number',
        prompt: m`A rain gutter is a rectangular prism 12 ft long and 6 in. high. It holds 5,184 cubic inches. How wide is it?`,
        answer: '6', unit: 'in.',
        hints: [m`Use inches for every length: 12 ft = 144 in.`, m`$5{,}184 = 144 \times 6 \times w$`],
        steps: [m`$12$ ft $= 144$ in.`, m`$144 \times 6 = 864$`, m`$w = 5{,}184 \div 864 = 6$ in.`]
      },
      {
        id: 's9-d', section: 's9', type: 'number',
        prompt: m`Find the volume of the L-shaped block.`,
        image: img('lblock-a', 'An L-shaped block 5 cm deep. The front is 8 cm wide at the bottom and 6 cm tall on the left; the bottom part is 2 cm tall and the tall part is 3 cm wide.'),
        answer: '140', unit: 'cu cm',
        hints: [m`Find the area of the L-shaped front, then multiply by the depth, 5 cm.`, m`Split the front: an 8 by 2 rectangle and a 3 by 4 rectangle.`],
        steps: [m`Front: $8 \times 2 = 16$ and $3 \times (6 - 2) = 3 \times 4 = 12$, so $B = 28$ sq cm`, m`$V = 28 \times 5 = 140$ cubic cm`]
      },

      /* ------------------------------------------------------------------ *
       * 10 · Surface area (Lesson 8-8)
       * ------------------------------------------------------------------ */
      {
        id: 's10-a', section: 's10', type: 'number',
        prompt: m`Find the surface area of the rectangular prism.`,
        image: img('box-sa-a', 'A rectangular prism 6 inches long, 4 inches wide, and 3 inches tall.'),
        answer: '108', unit: 'sq in.',
        hints: [m`A prism has 3 pairs of matching faces.`, m`$2(6 \times 4) + 2(6 \times 3) + 2(4 \times 3)$`],
        steps: [m`Top and bottom: $2 \times 24 = 48$`, m`Front and back: $2 \times 18 = 36$. Sides: $2 \times 12 = 24$`, m`$48 + 36 + 24 = 108$ sq in.`]
      },
      {
        id: 's10-b', section: 's10', type: 'number',
        prompt: m`Find the surface area of the triangular prism.`,
        image: img('triprism-sa-a', 'A triangular prism 10 cm long. The triangle is a right triangle with legs 3 cm and 4 cm and a long side of 5 cm.'),
        answer: '132', unit: 'sq cm',
        hints: [m`Two triangles plus three rectangles.`, m`Each rectangle is 10 cm long; their widths are 3, 4, and 5 cm.`],
        steps: [m`Triangles: $2 \times \frac{1}{2} \times 3 \times 4 = 12$`, m`Rectangles: $(3 + 4 + 5) \times 10 = 120$`, m`$12 + 120 = 132$ sq cm`]
      },
      {
        id: 's10-c', section: 's10', type: 'number',
        prompt: m`The front and back walls of a shed are the same shape. Find their total area.`,
        image: img('shed-a', 'A shed wall shaped like a rectangle 8 ft wide and 6 ft tall with a triangle 3 ft tall on top.'),
        answer: '120', unit: 'sq ft',
        hints: [m`One wall: rectangle plus triangle.`, m`Then double it for front **and** back.`],
        steps: [m`Rectangle: $8 \times 6 = 48$. Triangle: $\frac{1}{2} \times 8 \times 3 = 12$`, m`One wall: $48 + 12 = 60$ sq ft`, m`Both walls: $2 \times 60 = 120$ sq ft`]
      },
      {
        id: 's10-d', section: 's10', type: 'number',
        prompt: m`A rectangular box has a 5 in. by 3 in. base. Its height is increased by 2 in. By how much does its surface area increase?`,
        answer: '32', unit: 'sq in.',
        hints: [m`The top and bottom do not change. Only the 4 side faces get taller.`, m`The sides wrap around the base: perimeter $\times$ extra height.`],
        steps: [m`Perimeter of the base: $5 + 3 + 5 + 3 = 16$ in.`, m`Increase: $16 \times 2 = 32$ sq in.`]
      }
    ],

    /* A second problem of the same kind for each problem above ("Try a similar one"). */
    twins: {
      's1-a': {
        type: 'mc',
        prompt: m`A quadrilateral has two pairs of parallel sides, four equal sides, and no right angles. What is the most specific name?`,
        options: ['Rhombus', 'Square', 'Trapezoid', 'Kite'],
        correct: 0,
        hints: [m`Four equal sides: rhombus or square.`, m`A square needs right angles.`],
        steps: [m`Four equal sides and no right angles.`, m`**Answer:** rhombus`]
      },
      's1-b': {
        type: 'mc',
        prompt: m`A patio has four sides that are each 7 m long and four right angles. What is the most specific name?`,
        options: ['Square', 'Rhombus', 'Rectangle', 'Kite'],
        correct: 0,
        hints: [m`Four equal sides **and** four right angles.`, m`It is a rhombus and a rectangle at the same time.`],
        steps: [m`Equal sides and right angles together make a square.`, m`**Answer:** square`]
      },
      's1-c': {
        type: 'number',
        prompt: m`A quadrilateral has angles of $90^\circ$, $125^\circ$, and $70^\circ$. What is the fourth angle?`,
        answer: '75', unit: '°',
        hints: [m`The four angles add to $360^\circ$.`, m`$360 - 90 - 125 - 70$`],
        steps: [m`$90 + 125 + 70 = 285$`, m`$360 - 285 = 75^\circ$`]
      },
      's2-a': {
        type: 'mc',
        prompt: m`A plane slices a right rectangular prism parallel to its base. The base is 8 in. by 5 in. Describe the cross section.`,
        options: ['An 8 in. by 5 in. rectangle', 'A triangle', 'A circle', 'A 5 in. by 5 in. square'],
        correct: 0,
        hints: [m`A slice parallel to the base is a copy of the base.`, m`What is the base?`],
        steps: [m`The cross section matches the base.`, m`**Answer:** an 8 in. by 5 in. rectangle`]
      },
      's2-b': {
        type: 'mc',
        prompt: m`A plane slices a right square pyramid parallel to its base, between the base and the top. What is the shape of the cross section?`,
        options: ['A square, smaller than the base', 'A triangle', 'A rectangle that is not a square', 'A circle'],
        correct: 0,
        hints: [m`A slice parallel to the base has the same shape as the base.`, m`The pyramid gets narrower near the top.`],
        steps: [m`Parallel to a square base: a square.`, m`It is smaller because the pyramid narrows toward the top.`]
      },
      's2-c': {
        type: 'parts',
        prompt: m`A right rectangular prism is 14 cm long, 5 cm wide, and 9 cm tall.`,
        image: img('prism-14-5-9', 'A rectangular prism 14 centimeters long, 5 centimeters wide, and 9 centimeters tall.'),
        parts: [
          { label: 'A', prompt: 'A plane slices it parallel to the base. Area of the cross section?', type: 'number', answer: '70', unit: 'sq cm' },
          { label: 'B', prompt: 'A plane slices it parallel to the side face (5 cm by 9 cm). Area of the cross section?', type: 'number', answer: '45', unit: 'sq cm' }
        ],
        hints: [m`Each slice is the same size as the face it is parallel to.`, m`Base: 14 by 5. Side face: 5 by 9.`],
        steps: [m`Base: $14 \times 5 = 70$ sq cm`, m`Side face: $5 \times 9 = 45$ sq cm`]
      },
      's2-d': {
        type: 'mc',
        prompt: m`A plane slices a right rectangular prism straight down, parallel to its 9 cm by 4 cm side face. What is the cross section?`,
        options: ['A 9 cm by 4 cm rectangle', 'A triangle', 'A circle', 'A 9 cm by 9 cm square'],
        correct: 0,
        hints: [m`A slice parallel to a face is a copy of that face.`, m`Which face is it parallel to?`],
        steps: [m`Parallel to the 9 cm by 4 cm face.`, m`**Answer:** a 9 cm by 4 cm rectangle`]
      },
      's3-a': {
        type: 'mc',
        prompt: m`A triangle has angles of $35^\circ$ and $75^\circ$, and the side between them is 10 in. How many different triangles can be drawn?`,
        options: ['Exactly one', 'More than one', 'None'],
        correct: 0,
        hints: [m`Two angles and the side **between** them.`, m`The two angles fix where the other sides meet.`],
        steps: [m`Draw the 10 in. side with the angles at its ends.`, m`The sides meet at only one point: exactly one triangle.`]
      },
      's3-b': {
        type: 'mc',
        prompt: m`Can side lengths of 6 m, 10 m, and 14 m form a triangle?`,
        options: ['Yes, exactly one triangle, because 6 + 10 is greater than 14.', 'No, because 6 + 10 is less than 14.', 'Yes, more than one triangle.'],
        correct: 0,
        hints: [m`Add the two shorter sides.`, m`Three side lengths that work make exactly one triangle.`],
        steps: [m`$6 + 10 = 16 > 14$ ✓`, m`Three sides fix the triangle: exactly one.`]
      },
      's3-c': {
        type: 'number',
        prompt: m`Two sides of a triangle are 9 cm and 15 cm. What is the **least** whole-number length the third side can have?`,
        answer: '7', unit: 'cm',
        hints: [m`The third side must be **more** than the difference of the other two.`, m`$15 - 9 = 6$`],
        steps: [m`The third side must be more than $15 - 9 = 6$ cm.`, m`The least whole number more than 6 is 7.`]
      },
      's4-a': {
        type: 'parts',
        prompt: m`A drawing of a rectangular room is 8 in. by 6 in. The scale is 2 in. = 5 ft. Carpet costs \$3.25 per square foot.`,
        parts: [
          { label: 'A', prompt: 'Actual length', type: 'number', answer: '20', unit: 'ft' },
          { label: 'B', prompt: 'Actual width', type: 'number', answer: '15', unit: 'ft' },
          { label: 'C', prompt: 'Actual area', type: 'number', answer: '300', unit: 'sq ft' },
          { label: 'D', prompt: 'Cost of the carpet', type: 'number', answer: '975', prefix: '$' }
        ],
        hints: [m`Each 2 in. is 5 ft.`, m`Area with actual lengths, then times \$3.25.`],
        steps: [m`$8 \div 2 \times 5 = 20$ ft and $6 \div 2 \times 5 = 15$ ft`, m`Area: $20 \times 15 = 300$ sq ft`, m`Cost: $300 \times \$3.25 = \$975$`]
      },
      's4-b': {
        type: 'number',
        prompt: m`On a drawing, a flower bed is a right triangle with legs of 3 cm and 8 cm. The scale is 1 cm = 1.5 m. What is the actual area?`,
        answer: '27', unit: 'sq m',
        hints: [m`Actual legs: multiply by 1.5.`, m`Area: $\frac{1}{2}bh$`],
        steps: [m`Legs: $4.5$ m and $12$ m`, m`Area: $\frac{1}{2} \times 4.5 \times 12 = 27$ sq m`]
      },
      's4-c': {
        type: 'number',
        prompt: m`A map uses the scale 3 in. = 50 mi. Two cities are 7.5 in. apart on the map. What is the actual distance?`,
        answer: '125', unit: 'mi',
        hints: [m`How many groups of 3 in. are in 7.5 in.?`, m`Each group is 50 mi.`],
        steps: [m`$7.5 \div 3 = 2.5$ groups`, m`$2.5 \times 50 = 125$ mi`]
      },
      's5-a': {
        type: 'number',
        prompt: m`Two lines cross. Find the value of $x$.`,
        image: img('t-vert-b', 'Two lines cross. Two vertical angles are marked (2x + 30) degrees and (4x − 10) degrees.'),
        answer: '20',
        hints: [m`Vertical angles are equal.`, m`$2x + 30 = 4x - 10$`],
        steps: [m`$2x + 30 = 4x - 10$, so $40 = 2x$`, m`$x = 20$ (both angles are $70^\circ$)`]
      },
      's5-b': {
        type: 'number',
        prompt: m`The two angles are on a straight line. Find the value of $x$.`,
        image: img('t-supp-b', 'A straight line with a ray. The angles are (5x) degrees and (3x + 4) degrees.'),
        answer: '22',
        hints: [m`They add to $180^\circ$.`, m`$5x + 3x + 4 = 180$`],
        steps: [m`$8x + 4 = 180$, so $8x = 176$`, m`$x = 22$ (the angles are $110^\circ$ and $70^\circ$)`]
      },
      's5-c': {
        type: 'number',
        prompt: m`The two angles form a right angle. Find the value of $x$.`,
        image: img('t-comp-b', 'A right angle split into two angles: (x + 12) degrees and (3x − 6) degrees.'),
        answer: '21',
        hints: [m`They add to $90^\circ$.`, m`$x + 12 + 3x - 6 = 90$`],
        steps: [m`$4x + 6 = 90$, so $4x = 84$`, m`$x = 21$ (the angles are $33^\circ$ and $57^\circ$)`]
      },
      's6-a': {
        type: 'number',
        prompt: m`A wheel has a diameter of 25 inches. How many full turns does it make to travel 392.5 feet? Use 3.14 for $\pi$.`,
        answer: '60', unit: 'turns',
        hints: [m`One turn: $C = \pi d$.`, m`Change feet to inches first.`],
        steps: [m`One turn: $3.14 \times 25 = 78.5$ in.`, m`$392.5 \times 12 = 4{,}710$ in.`, m`$4{,}710 \div 78.5 = 60$ turns`]
      },
      's6-b': {
        type: 'number',
        prompt: m`A circular pond has a radius of 14 yd. How far is it around the pond? Use $\frac{22}{7}$ for $\pi$.`,
        answer: '88', unit: 'yd',
        hints: [m`$C = 2\pi r$`, m`$2 \times \frac{22}{7} \times 14$`],
        steps: [m`$2 \times \frac{22}{7} \times 14 = 2 \times 22 \times 2$`, m`$= 88$ yd`]
      },
      's6-c': {
        type: 'number',
        prompt: m`A circle has a circumference of 131.88 in. What is its **radius**? Use 3.14 for $\pi$.`,
        answer: '21', unit: 'in.',
        hints: [m`$d = C \div \pi$`, m`Then halve it.`],
        steps: [m`$d = 131.88 \div 3.14 = 42$ in.`, m`$r = 42 \div 2 = 21$ in.`]
      },
      's7-a': {
        type: 'parts',
        prompt: m`A circular patio has a radius of 4 m. It costs \$15 per square meter. Use 3.14 for $\pi$.`,
        parts: [
          { label: 'A', prompt: 'Area of the patio', type: 'number', answer: '50.24', unit: 'sq m' },
          { label: 'B', prompt: 'Cost of the patio', type: 'number', answer: '753.60', prefix: '$' }
        ],
        hints: [m`$A = \pi r^2$`, m`Then multiply by \$15.`],
        steps: [m`$A \approx 3.14 \times 16 = 50.24$ sq m`, m`Cost: $50.24 \times \$15 = \$753.60$`]
      },
      's7-b': {
        type: 'number',
        prompt: m`A circle has a diameter of 14 cm. Find its area **in terms of** $\pi$. Type the number that goes in front of $\pi$.`,
        answer: '49', unit: 'π sq cm',
        hints: [m`Radius: half of 14.`, m`$A = \pi r^2$`],
        steps: [m`$r = 7$ cm`, m`$A = \pi \times 7^2 = 49\pi$ sq cm`]
      },
      's7-c': {
        type: 'number',
        prompt: m`The area of a circular table top is 78.5 square feet. What is its **diameter**? Use 3.14 for $\pi$.`,
        answer: '10', unit: 'ft',
        hints: [m`$r^2 = 78.5 \div 3.14$`, m`Find $r$, then double it.`],
        steps: [m`$r^2 = 78.5 \div 3.14 = 25$, so $r = 5$ ft`, m`$d = 2 \times 5 = 10$ ft`]
      },
      's8-a': {
        type: 'number',
        prompt: m`Find the area of the room.`,
        image: img('l-room-b', 'An L-shaped room. Bottom 16 ft, left side 10 ft, top 9 ft, right side 6 ft; the cut-out corner is 7 ft wide and 4 ft tall.'),
        answer: '132', unit: 'sq ft',
        hints: [m`Start with a 16 ft by 10 ft rectangle.`, m`Take away the 7 ft by 4 ft corner.`],
        steps: [m`$16 \times 10 = 160$`, m`$7 \times 4 = 28$`, m`$160 - 28 = 132$ sq ft`]
      },
      's8-b': {
        type: 'number',
        prompt: m`Find the area of the figure: a rectangle with a triangle on top.`,
        image: img('house-b', 'A rectangle 12 m wide and 7 m tall with a triangle on top. The triangle is 5 m tall.'),
        answer: '114', unit: 'sq m',
        hints: [m`Rectangle: $12 \times 7$.`, m`Triangle: $\frac{1}{2} \times 12 \times 5$.`],
        steps: [m`Rectangle: 84 sq m. Triangle: 30 sq m.`, m`Total: $84 + 30 = 114$ sq m`]
      },
      's8-c': {
        type: 'number',
        prompt: m`Find the area of the figure: a rectangle with a half circle on one end. Use 3.14 for $\pi$.`,
        image: img('semi-b', 'A rectangle 12 ft long and 6 ft tall with a half circle on its right side. The half circle has a diameter of 6 ft.'),
        answer: '86.13', unit: 'sq ft',
        hints: [m`The half circle has radius 3 ft.`, m`Half circle: $\frac{1}{2} \times 3.14 \times 3^2$`],
        steps: [m`Rectangle: $12 \times 6 = 72$`, m`Half circle: $\frac{1}{2} \times 3.14 \times 9 = 14.13$`, m`Total: $72 + 14.13 = 86.13$ sq ft`]
      },
      's9-a': {
        type: 'parts',
        prompt: m`A box is 8 in. long, 7 in. wide, and 4.5 in. tall. Shipping costs \$0.25 per cubic inch.`,
        parts: [
          { label: 'A', prompt: 'Volume of the box', type: 'number', answer: '252', unit: 'cu in.' },
          { label: 'B', prompt: 'Cost to ship the box', type: 'number', answer: '63', prefix: '$' }
        ],
        hints: [m`$V = \ell w h$`, m`Then multiply by \$0.25.`],
        steps: [m`$8 \times 7 \times 4.5 = 252$ cubic inches`, m`$252 \times \$0.25 = \$63$`]
      },
      's9-b': {
        type: 'number',
        prompt: m`Find the volume of the triangular prism.`,
        image: img('triprism-v-b', 'A triangular prism. The triangle has a base of 9 inches and a height of 5 inches. The prism is 8 inches long.'),
        answer: '180', unit: 'cu in.',
        hints: [m`$B = \frac{1}{2} \times 9 \times 5$`, m`$V = B \times 8$`],
        steps: [m`$B = 22.5$ sq in.`, m`$V = 22.5 \times 8 = 180$ cubic inches`]
      },
      's9-c': {
        type: 'number',
        prompt: m`A fish tank is 30 in. long and 12 in. wide. It holds 5,400 cubic inches. How tall is it?`,
        answer: '15', unit: 'in.',
        hints: [m`$5{,}400 = 30 \times 12 \times h$`, m`$30 \times 12 = 360$`],
        steps: [m`$30 \times 12 = 360$`, m`$h = 5{,}400 \div 360 = 15$ in.`]
      },
      's9-d': {
        type: 'number',
        prompt: m`Find the volume of the L-shaped block.`,
        image: img('lblock-b', 'An L-shaped block 6 inches deep. The front is 10 inches wide at the bottom and 7 inches tall on the left; the bottom part is 3 inches tall and the tall part is 4 inches wide.'),
        answer: '276', unit: 'cu in.',
        hints: [m`Area of the front times the depth, 6 in.`, m`Split the front: 10 by 3 and 4 by 4.`],
        steps: [m`Front: $10 \times 3 + 4 \times 4 = 30 + 16 = 46$ sq in.`, m`$V = 46 \times 6 = 276$ cubic inches`]
      },
      's10-a': {
        type: 'number',
        prompt: m`Find the surface area of the rectangular prism.`,
        image: img('box-sa-b', 'A rectangular prism 8 centimeters long, 5 centimeters wide, and 2 centimeters tall.'),
        answer: '132', unit: 'sq cm',
        hints: [m`3 pairs of faces.`, m`$2(8 \times 5) + 2(8 \times 2) + 2(5 \times 2)$`],
        steps: [m`$80 + 32 + 20$`, m`$= 132$ sq cm`]
      },
      's10-b': {
        type: 'number',
        prompt: m`Find the surface area of the triangular prism.`,
        image: img('triprism-sa-b', 'A triangular prism 12 inches long. The triangle is a right triangle with legs 6 inches and 8 inches and a long side of 10 inches.'),
        answer: '336', unit: 'sq in.',
        hints: [m`Two triangles plus three rectangles.`, m`Rectangles: $(6 + 8 + 10) \times 12$.`],
        steps: [m`Triangles: $2 \times \frac{1}{2} \times 6 \times 8 = 48$`, m`Rectangles: $24 \times 12 = 288$`, m`$48 + 288 = 336$ sq in.`]
      },
      's10-c': {
        type: 'number',
        prompt: m`The front and back walls of a shed are the same shape. Find their total area.`,
        image: img('shed-b', 'A shed wall shaped like a rectangle 10 ft wide and 7 ft tall with a triangle 4 ft tall on top.'),
        answer: '180', unit: 'sq ft',
        hints: [m`One wall: rectangle plus triangle.`, m`Double it.`],
        steps: [m`One wall: $10 \times 7 + \frac{1}{2} \times 10 \times 4 = 70 + 20 = 90$`, m`Both: $2 \times 90 = 180$ sq ft`]
      },
      's10-d': {
        type: 'number',
        prompt: m`A rectangular box has a 9 cm by 4 cm base. Its height is increased by 1.5 cm. By how much does its surface area increase?`,
        answer: '39', unit: 'sq cm',
        hints: [m`Only the 4 side faces change.`, m`Perimeter of the base $\times$ 1.5`],
        steps: [m`Perimeter: $9 + 4 + 9 + 4 = 26$ cm`, m`Increase: $26 \times 1.5 = 39$ sq cm`]
      }
    }
  });
})();
