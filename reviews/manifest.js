/*
 * The list of reviews shown on the home page.
 *
 * To add a review:
 *   1. Create reviews/<id>.js (copy the shape of g6-topic3.js).
 *   2. Add one entry to `catalog` below.
 * That's it — the home page and the review page pick it up automatically.
 *
 * A review can also have a Jeopardy game: create games/<id>.js (copy the shape
 * of games/g6-topic3.js) and set `jeopardy: true` on its entry below.
 */
window.WDMS = {
  catalog: [
    {
      id: 'g6-topic1-mid',
      grade: 6,
      label: 'Topic 1 Mid-Topic',
      title: 'Topic 1 Mid-Topic Quiz Review',
      subtitle: 'Decimals and Multiplying Fractions',
      skills: ['Dividing by a decimal', 'Formulas with decimals', 'Multi-step decimal problems', 'Multiplying decimals', 'Dividing whole numbers and decimals', 'Multiplying fractions'],
      problems: 29,
      jeopardy: true
    },
    {
      id: 'g6-topic1',
      grade: 6,
      label: 'Topic 1',
      title: 'Topic 1 Test Review',
      subtitle: 'Decimals and Fractions',
      skills: ['Decimal operations', 'Long division', 'Dividing decimals', 'Dividing fractions', 'How many groups', 'Dividing mixed numbers', 'Estimating quotients'],
      problems: 33,
      jeopardy: true
    },
    {
      id: 'g6-topic2-mid',
      grade: 6,
      label: 'Topic 2 Mid-Topic',
      title: 'Topic 2 Mid-Topic Quiz Review',
      subtitle: 'Integers, Rational Numbers, and Absolute Value',
      skills: ['Opposites', 'Integers in context', 'Rational numbers on a number line', 'Absolute value', 'Debts and balances'],
      problems: 30,
      jeopardy: true
    },
    {
      id: 'g6-topic2',
      grade: 6,
      label: 'Topic 2',
      title: 'Topic 2 Test Review',
      subtitle: 'Integers, Rational Numbers, and the Coordinate Plane',
      skills: ['Opposites and absolute value', 'Compare and order rational numbers', 'Distance on the coordinate plane', 'Polygons on the coordinate plane', 'Reflections'],
      problems: 30,
      jeopardy: true
    },
    {
      id: 'g6-topic3-mid',
      grade: 6,
      label: 'Topic 3 Mid-Topic',
      title: 'Topic 3 Mid-Topic Quiz Review',
      subtitle: 'Exponents, GCF and LCM, and Numerical Expressions',
      skills: ['Exponents', 'Greatest common factor', 'Least common multiple', 'Order of operations', 'Writing numerical expressions'],
      problems: 31,
      jeopardy: true
    },
    {
      id: 'g6-topic3',
      grade: 6,
      label: 'Topic 3',
      title: 'Topic 3 Test Review',
      subtitle: 'Numeric and Algebraic Expressions',
      skills: ['Exponents', 'GCF and LCM', 'Order of operations', 'Writing expressions', 'Evaluating expressions', 'Equivalent expressions'],
      problems: 36,
      jeopardy: true
    },
    {
      id: 'g6-topic4-mid',
      grade: 6,
      label: 'Topic 4 Mid-Topic',
      title: 'Topic 4 Mid-Topic Quiz Review',
      subtitle: 'Write and Solve Equations',
      skills: ['Inverse operations', 'Addition and subtraction equations', 'Multiplication and division equations', 'Fractions and decimals', 'Perimeter and area', 'Checking solutions'],
      problems: 32,
      jeopardy: true
    },
    {
      id: 'g6-topic4',
      grade: 6,
      label: 'Topic 4',
      title: 'Topic 4 Test Review',
      subtitle: 'Equations, Inequalities, and Variables',
      skills: ['Solving equations', 'Writing and graphing inequalities', 'Properties of equality', 'Independent and dependent variables', 'Tables and equations', 'Mixed-number equations'],
      problems: 33,
      jeopardy: true
    },
    {
      id: 'g6-topic5-mid',
      grade: 6,
      label: 'Topic 5 Mid-Topic',
      title: 'Topic 5 Mid-Topic Quiz Review',
      subtitle: 'Ratios, Ratio Tables, and Graphs',
      skills: ['Writing ratios', 'Equivalent ratios', 'Ratio tables', 'Comparing ratios', 'Graphing ratios'],
      problems: 29,
      jeopardy: true
    },
    {
      id: 'g6-topic5',
      grade: 6,
      label: 'Topic 5',
      title: 'Topic 5 Test Review',
      subtitle: 'Ratios, Rates, and Unit Conversions',
      skills: ['Ratios and totals', 'Part-to-whole ratios', 'Ratio tables and graphs', 'Converting units', 'Rates and unit rates', 'Pi as a ratio', 'Better buys'],
      problems: 33,
      jeopardy: true
    },
    {
      id: 'g7-topic1-mid',
      grade: 7,
      label: 'Topic 1 Mid-Topic',
      title: 'Topic 1 Mid-Topic Quiz Review',
      subtitle: 'Integers, Opposites, and Rational Numbers',
      skills: ['Opposites', 'Combining to zero', 'Adding negative numbers', 'Subtracting integers', 'Terminating and repeating decimals', 'Distance above and below zero'],
      problems: 30,
      jeopardy: true
    },
    {
      id: 'g7-topic1',
      grade: 7,
      label: 'Topic 1',
      title: 'Topic 1 Test Review',
      subtitle: 'Integers and Rational Numbers',
      skills: ['Opposites and absolute value', 'Fractions as decimals', 'Add and subtract', 'Multiply and divide', 'Rates of change', 'Real-world problems'],
      problems: 36,
      jeopardy: true
    },
    {
      id: 'g7-topic4-mid',
      grade: 7,
      label: 'Topic 4 Mid-Topic',
      title: 'Topic 4 Mid-Topic Quiz Review',
      subtitle: 'Write, Simplify, Expand, and Factor Expressions',
      skills: ['Variable and constant terms', 'Writing expressions', 'Combining like terms', 'Expanding', 'Factoring with the GCF'],
      problems: 33,
      jeopardy: true
    },
    {
      id: 'g7-topic4',
      grade: 7,
      label: 'Topic 4',
      title: 'Topic 4 Test Review',
      subtitle: 'Generate Equivalent Expressions',
      skills: ['Writing and evaluating', 'Adding and subtracting expressions', 'Expanding and simplifying', 'Factoring with the GCF', 'Percent expressions', 'Equivalent expressions'],
      problems: 36,
      jeopardy: true
    },
    {
      id: 'g7-topic5-mid',
      grade: 7,
      label: 'Topic 5 Mid-Topic',
      title: 'Topic 5 Mid-Topic Quiz Review',
      subtitle: 'Write and Solve Two-Step Equations',
      skills: ['Inverse operations', 'Writing two-step equations', 'Equivalent equations', 'Equations with decimals', 'Equations with parentheses'],
      problems: 30,
      jeopardy: true
    },
    {
      id: 'g7-topic5',
      grade: 7,
      label: 'Topic 5',
      title: 'Topic 5 Test Review',
      subtitle: 'Equations and Inequalities',
      skills: ['Two-step equations', 'Equations with parentheses', 'Writing inequalities', 'Solving inequalities', 'Reversing the symbol', 'Multi-step inequalities'],
      problems: 36,
      jeopardy: true
    }
  ],

  reviews: {},

  registerReview: function (review) {
    this.reviews[review.id] = review;
  },

  games: {},

  registerGame: function (game) {
    this.games[game.id] = game;
  }
};
