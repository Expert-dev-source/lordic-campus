import type { AcademicLesson } from "./academic-lessons";
import type { DeepLesson } from "./deep-lessons";

export const CALCULUS_LESSONS: AcademicLesson[] = [
  {
    "id": "calculus-1",
    "courseId": "calculus",
    "module": 1,
    "title": "Functions and their properties",
    "outcome": "Find domains, composites and inverses, and read function graphs.",
    "minutes": 50,
    "lesson": "A function assigns exactly one output to each allowed input; its domain is the allowed inputs and its range is the outputs actually reached. Division by zero, square roots of negative numbers and ln of zero or negative numbers must be excluded before any algebra. Composite functions apply the inner function first, and an inverse undoes a one-to-one function.",
    "example": "For f(x) = √(x - 2)/(x - 5), the root needs x ≥ 2 and the denominator needs x ≠ 5, so the domain is x ≥ 2, x ≠ 5.",
    "task": "For f(x) = 3x - 5 and g(x) = x², find f(g(2)), g(f(2)) and f⁻¹(x), showing each substitution.",
    "questions": [
      {
        "prompt": "What is the domain of ln(3 - x)?",
        "options": [
          "x < 3",
          "x > 3",
          "x ≠ 3"
        ],
        "answer": 0,
        "why": "The ln argument must be positive: 3 - x > 0."
      },
      {
        "prompt": "Which function is even?",
        "options": [
          "x³ - x",
          "x⁴ - 2x²",
          "e^x"
        ],
        "answer": 1,
        "why": "Replacing x by -x leaves x⁴ - 2x² unchanged."
      },
      {
        "prompt": "If f(x) = 2x + 3, then f⁻¹(x) is:",
        "options": [
          "(x - 3)/2",
          "2x - 3",
          "3 - x/2"
        ],
        "answer": 0,
        "why": "Swap x and y in y = 2x + 3, then solve for y."
      }
    ],
    "terms": [
      "function",
      "domain",
      "range",
      "composite function",
      "inverse function",
      "even function"
    ]
  },
  {
    "id": "calculus-2",
    "courseId": "calculus",
    "module": 2,
    "title": "Limits",
    "outcome": "Evaluate limits by algebra, standard forms and end behaviour.",
    "minutes": 50,
    "lesson": "A limit describes the value a function approaches as the input approaches a point, whether or not the function is defined there. Factorising, cancelling a common factor away from the point, or rationalising a root often removes a 0/0 form. For large inputs, compare the fastest-growing terms.",
    "example": "lim x→3 (x² - 9)/(x - 3) = lim x→3 (x + 3) = 6, even though the original fraction is undefined at x = 3.",
    "task": "Evaluate lim x→2 (x² - 5x + 6)/(x - 2) by factorising, and explain why direct substitution fails.",
    "questions": [
      {
        "prompt": "lim x→0 sin x / x equals:",
        "options": [
          "0",
          "1",
          "undefined"
        ],
        "answer": 1,
        "why": "This is the standard small-angle limit, with x in radians."
      },
      {
        "prompt": "lim x→∞ (6x² - 1)/(2x² + 5) equals:",
        "options": [
          "3",
          "6",
          "∞"
        ],
        "answer": 0,
        "why": "Divide top and bottom by x²; the leading ratio is 6/2 = 3."
      },
      {
        "prompt": "If a limit gives 0/0 on substitution, you should:",
        "options": [
          "answer 0",
          "answer 1",
          "rewrite algebraically first"
        ],
        "answer": 2,
        "why": "0/0 is indeterminate; factorise or rationalise, then substitute."
      }
    ],
    "terms": [
      "limit",
      "one-sided limit",
      "indeterminate form",
      "limit at infinity",
      "rationalising"
    ]
  },
  {
    "id": "calculus-3",
    "courseId": "calculus",
    "module": 3,
    "title": "Continuity",
    "outcome": "Test continuity, classify discontinuities and use the Intermediate Value Theorem.",
    "minutes": 45,
    "lesson": "A function is continuous at x = a when f(a) is defined, the limit as x→a exists, and the two are equal. Failures are removable, jump or infinite discontinuities. On a closed interval, a continuous function takes every value between its endpoint values, which guarantees roots.",
    "example": "f(x) = (x² - 4)/(x - 2) for x ≠ 2 with f(2) = 5 is not continuous at 2, because the limit is 4 but the value is 5.",
    "task": "Find k so that f(x) = kx + 1 for x < 2 and f(x) = x² - 1 for x ≥ 2 is continuous at x = 2.",
    "questions": [
      {
        "prompt": "Continuity at x = a requires:",
        "options": [
          "only that f(a) exists",
          "limit equals f(a), and both exist",
          "the graph to be a straight line"
        ],
        "answer": 1,
        "why": "All three conditions must hold together."
      },
      {
        "prompt": "A removable discontinuity can be fixed by:",
        "options": [
          "redefining one value",
          "changing the whole function",
          "nothing"
        ],
        "answer": 0,
        "why": "Set f(a) equal to the limit to remove the hole."
      },
      {
        "prompt": "The Intermediate Value Theorem needs the function to be:",
        "options": [
          "differentiable",
          "continuous on a closed interval",
          "a polynomial"
        ],
        "answer": 1,
        "why": "Continuity on [a, b] guarantees every intermediate value is taken."
      }
    ],
    "terms": [
      "continuity",
      "removable discontinuity",
      "jump discontinuity",
      "infinite discontinuity",
      "Intermediate Value Theorem"
    ]
  },
  {
    "id": "calculus-4",
    "courseId": "calculus",
    "module": 4,
    "title": "Differentiation and the basic rules",
    "outcome": "Differentiate standard functions and find tangents and normals.",
    "minutes": 55,
    "lesson": "The derivative f'(x) is the limit of average rates of change and the slope of the tangent at each point. Powers follow d/dx xⁿ = n xⁿ⁻¹, while e^x, ln x, sin x and cos x have their own standard derivatives. A tangent uses the derivative as its slope; a normal is perpendicular to it.",
    "example": "For f(x) = 3x⁴ - 5x² + 7x - 2, f'(x) = 12x³ - 10x + 7, term by term.",
    "task": "Find the tangent to y = x² - 4x + 1 at x = 3, showing the point, the slope and the line equation.",
    "questions": [
      {
        "prompt": "d/dx (x⁵) equals:",
        "options": [
          "5x⁴",
          "x⁴",
          "5x⁶"
        ],
        "answer": 0,
        "why": "Bring the power down and reduce it by one."
      },
      {
        "prompt": "d/dx (ln x), for x > 0, equals:",
        "options": [
          "1/x",
          "ln x",
          "x ln x"
        ],
        "answer": 0,
        "why": "This is the standard derivative of the natural logarithm."
      },
      {
        "prompt": "If a tangent has slope 2, the normal has slope:",
        "options": [
          "2",
          "-1/2",
          "1/2"
        ],
        "answer": 1,
        "why": "Perpendicular slopes multiply to -1."
      }
    ],
    "terms": [
      "derivative",
      "tangent",
      "normal",
      "power rule",
      "rate of change",
      "stationary point"
    ]
  },
  {
    "id": "calculus-5",
    "courseId": "calculus",
    "module": 5,
    "title": "Chain, product and quotient rules",
    "outcome": "Differentiate composite, product and quotient functions reliably.",
    "minutes": 55,
    "lesson": "The chain rule differentiates a function of a function: differentiate the outer function, keep the inner one, then multiply by the inner derivative. Products use u'v + uv' and quotients use (u'v - uv')/v², with the order in the numerator mattering. Name u and v in writing before differentiating.",
    "example": "For y = (3x² + 1)⁵, dy/dx = 5(3x² + 1)⁴ · 6x = 30x(3x² + 1)⁴.",
    "task": "Differentiate y = x² sin x and y = (x + 1)/(x + 2), naming u and v for each.",
    "questions": [
      {
        "prompt": "d/dx sin(4x) equals:",
        "options": [
          "cos(4x)",
          "4 cos(4x)",
          "-4 cos(4x)"
        ],
        "answer": 1,
        "why": "Outer derivative cos(4x) times inner derivative 4."
      },
      {
        "prompt": "The product rule for uv is:",
        "options": [
          "u'v'",
          "u'v + uv'",
          "u'v - uv'"
        ],
        "answer": 1,
        "why": "Differentiate each factor in turn and add."
      },
      {
        "prompt": "d/dx ln(x² + 1) equals:",
        "options": [
          "1/(x² + 1)",
          "2x/(x² + 1)",
          "2x"
        ],
        "answer": 1,
        "why": "Chain rule: 1/(x² + 1) times the inner derivative 2x."
      }
    ],
    "terms": [
      "chain rule",
      "product rule",
      "quotient rule",
      "composite function",
      "inner function"
    ]
  },
  {
    "id": "calculus-6",
    "courseId": "calculus",
    "module": 6,
    "title": "Implicit, parametric and higher derivatives",
    "outcome": "Differentiate implicit and parametric curves and compute higher derivatives.",
    "minutes": 55,
    "lesson": "Implicit differentiation treats y as a function of x inside an equation, so every y-term gains a dy/dx factor by the chain rule. For parametric curves x(t), y(t), dy/dx = (dy/dt)/(dx/dt) provided dx/dt ≠ 0. Higher derivatives repeat the process, and the parametric second derivative needs the chain rule again.",
    "example": "On x² + y² = 25, differentiating gives 2x + 2y dy/dx = 0, so dy/dx = -x/y where y ≠ 0.",
    "task": "For x = t², y = t³, find dy/dx and d²y/dx² in terms of t.",
    "questions": [
      {
        "prompt": "Differentiating y³ with respect to x gives:",
        "options": [
          "3y²",
          "3y² dy/dx",
          "3x²"
        ],
        "answer": 1,
        "why": "Chain rule: outer derivative 3y² times dy/dx."
      },
      {
        "prompt": "If x = 2t and y = t², then dy/dx is:",
        "options": [
          "t",
          "2t",
          "t/2"
        ],
        "answer": 0,
        "why": "dy/dx = (2t)/2 = t."
      },
      {
        "prompt": "The second derivative f''(x) measures:",
        "options": [
          "height",
          "rate of change of slope",
          "area"
        ],
        "answer": 1,
        "why": "It is the derivative of the slope, linked to concavity."
      }
    ],
    "terms": [
      "implicit differentiation",
      "parametric curve",
      "higher derivative",
      "concavity",
      "related rates"
    ]
  },
  {
    "id": "calculus-7",
    "courseId": "calculus",
    "module": 7,
    "title": "Applications: maxima, minima and rates of change",
    "outcome": "Optimise quantities and interpret rates using derivatives.",
    "minutes": 60,
    "lesson": "Stationary points, where f'(x) = 0, are candidates for maxima and minima; classify them by the sign change of f' or the sign of f''. On a closed interval, endpoints must also be checked. Optimisation questions need a model first: one variable, one objective, then differentiate.",
    "example": "Profit P(q) = -2q² + 80q - 300 has P'(q) = -4q + 80, zero at q = 20, and P(20) = 500, the maximum since P'' = -4 < 0.",
    "task": "A rectangle has perimeter 40 m. Express its area using one side x, then find the dimensions of maximum area.",
    "questions": [
      {
        "prompt": "At a local maximum, f' typically changes sign from:",
        "options": [
          "negative to positive",
          "positive to negative",
          "positive to positive"
        ],
        "answer": 1,
        "why": "The function rises, then falls, at a peak."
      },
      {
        "prompt": "On a closed interval, absolute extrema occur at:",
        "options": [
          "stationary points only",
          "endpoints only",
          "stationary points or endpoints"
        ],
        "answer": 2,
        "why": "Both kinds of candidate must be compared."
      },
      {
        "prompt": "If s(t) is position, s'(t) = 0 means:",
        "options": [
          "acceleration is zero",
          "the object is instantaneously at rest",
          "position is zero"
        ],
        "answer": 1,
        "why": "Velocity zero means momentary rest."
      }
    ],
    "terms": [
      "stationary point",
      "local maximum",
      "local minimum",
      "optimisation",
      "related rates",
      "marginal cost"
    ]
  },
  {
    "id": "calculus-8",
    "courseId": "calculus",
    "module": 8,
    "title": "Integration: indefinite integrals",
    "outcome": "Find antiderivatives of standard functions and use initial conditions.",
    "minutes": 50,
    "lesson": "Integration reverses differentiation: ∫ f(x) dx is the family of functions whose derivative is f(x), written F(x) + C. Powers increase by one and divide by the new power, except x⁻¹, whose integral is ln|x|. An initial condition fixes the constant C.",
    "example": "∫ (6x² - 4x + 5) dx = 2x³ - 2x² + 5x + C, and differentiating the answer returns the integrand.",
    "task": "Find f(x) if f'(x) = 4x³ + 2 and f(0) = 3.",
    "questions": [
      {
        "prompt": "∫ x³ dx equals:",
        "options": [
          "3x² + C",
          "x⁴/4 + C",
          "x⁴ + C"
        ],
        "answer": 1,
        "why": "Increase the power by one and divide by the new power."
      },
      {
        "prompt": "∫ 1/x dx equals:",
        "options": [
          "ln|x| + C",
          "-1/x² + C",
          "x ln x + C"
        ],
        "answer": 0,
        "why": "The power -1 is the special logarithmic case."
      },
      {
        "prompt": "The constant C is needed because:",
        "options": [
          "derivatives ignore constants",
          "integration is approximate",
          "x is unknown"
        ],
        "answer": 0,
        "why": "Every constant differentiates to zero, so antiderivatives differ by constants."
      }
    ],
    "terms": [
      "antiderivative",
      "indefinite integral",
      "constant of integration",
      "initial condition"
    ]
  },
  {
    "id": "calculus-9",
    "courseId": "calculus",
    "module": 9,
    "title": "Substitution and integration by parts",
    "outcome": "Integrate composites by substitution and products by parts.",
    "minutes": 60,
    "lesson": "Substitution reverses the chain rule: choose u as the inner function so that du appears in the integrand. Integration by parts reverses the product rule: ∫ u dv = uv - ∫ v du, choosing u to simplify when differentiated. Check every answer by differentiating.",
    "example": "∫ 2x(x² + 1)⁴ dx with u = x² + 1 becomes ∫ u⁴ du = (x² + 1)⁵/5 + C.",
    "task": "Evaluate ∫ x e^x dx by parts, stating u and dv.",
    "questions": [
      {
        "prompt": "For ∫ cos(3x) dx, substitution gives:",
        "options": [
          "sin(3x) + C",
          "(1/3) sin(3x) + C",
          "3 sin(3x) + C"
        ],
        "answer": 1,
        "why": "u = 3x gives du = 3 dx, introducing the factor 1/3."
      },
      {
        "prompt": "Integration by parts reverses which rule?",
        "options": [
          "Chain rule",
          "Product rule",
          "Quotient rule"
        ],
        "answer": 1,
        "why": "Parts is the product rule read backwards."
      },
      {
        "prompt": "∫ ln x dx, for x > 0, equals:",
        "options": [
          "1/x + C",
          "x ln x - x + C",
          "(ln x)²/2 + C"
        ],
        "answer": 1,
        "why": "Parts with u = ln x and dv = dx."
      }
    ],
    "terms": [
      "substitution",
      "integration by parts",
      "inner function",
      "LIATE"
    ]
  },
  {
    "id": "calculus-10",
    "courseId": "calculus",
    "module": 10,
    "title": "Definite integrals and area",
    "outcome": "Use the Fundamental Theorem to compute accumulation and geometric area.",
    "minutes": 55,
    "lesson": "A definite integral ∫ₐᵇ f(x) dx equals F(b) - F(a) for any antiderivative F, and measures signed area: parts below the x-axis count negatively. Geometric area needs the modulus or splitting at roots. Area between curves integrates top minus bottom.",
    "example": "∫₁³ (2x + 1) dx = [x² + x]₁³ = 12 - 2 = 10.",
    "task": "Find the area between y = x and y = x² from x = 0 to x = 1.",
    "questions": [
      {
        "prompt": "∫₀^π sin x dx equals:",
        "options": [
          "0",
          "2",
          "-2"
        ],
        "answer": 1,
        "why": "[-cos x]₀^π = 1 - (-1) = 2."
      },
      {
        "prompt": "If f is negative on [a, b], then ∫ₐᵇ f(x) dx is:",
        "options": [
          "positive",
          "negative",
          "always zero"
        ],
        "answer": 1,
        "why": "Signed area below the axis counts negatively."
      },
      {
        "prompt": "Area between two curves is found by integrating:",
        "options": [
          "bottom minus top",
          "top minus bottom",
          "their product"
        ],
        "answer": 1,
        "why": "Vertical slices have height top minus bottom."
      }
    ],
    "terms": [
      "definite integral",
      "Fundamental Theorem of Calculus",
      "signed area",
      "area between curves",
      "average value"
    ]
  },
  {
    "id": "calculus-11",
    "courseId": "calculus",
    "module": 11,
    "title": "Differential equations: an introduction",
    "outcome": "Solve separable and exponential-growth differential equations.",
    "minutes": 55,
    "lesson": "A differential equation links a function with its derivatives; a solution is a function satisfying it on an interval. Separable equations rearrange so each side contains one variable, then both sides integrate. Growth proportional to current size, dy/dt = ky, gives exponential solutions fixed by an initial value.",
    "example": "dy/dt = 0.05y with y(0) = 1000 gives y = 1000 e^(0.05t).",
    "task": "Solve dy/dx = xy, stating any solution lost when dividing.",
    "questions": [
      {
        "prompt": "The order of y'' + 3y' = x is:",
        "options": [
          "1",
          "2",
          "3"
        ],
        "answer": 1,
        "why": "Order is the highest derivative present."
      },
      {
        "prompt": "dy/dt = -0.1y describes:",
        "options": [
          "linear growth",
          "exponential decay",
          "constant value"
        ],
        "answer": 1,
        "why": "Negative proportional rate gives exponential decay."
      },
      {
        "prompt": "Separating dy/dx = xy gives:",
        "options": [
          "∫ dy/y = ∫ x dx",
          "∫ y dy = ∫ x dx",
          "dy = xy dx only"
        ],
        "answer": 0,
        "why": "Divide by y, noting y = 0 as a separate possible solution."
      }
    ],
    "terms": [
      "differential equation",
      "separable equation",
      "initial condition",
      "exponential growth",
      "general solution"
    ]
  },
  {
    "id": "calculus-12",
    "courseId": "calculus",
    "module": 12,
    "title": "Taylor series and mathematical modelling",
    "outcome": "Build Taylor approximations and judge models built from calculus.",
    "minutes": 60,
    "lesson": "A Taylor series represents a function near a point using its derivatives there; the Maclaurin series is the case centred at zero. Standard series for e^x, sin x, cos x and ln(1 + x) give fast approximations with stated ranges of validity. Modelling turns a real situation into equations, solves them, then checks predictions against reality.",
    "example": "e^x = 1 + x + x²/2 + x³/6 + ... for all x, so e^0.1 ≈ 1.10517 using four terms.",
    "task": "Approximate sin 0.2 using sin x ≈ x - x³/6 and comment on the likely error.",
    "questions": [
      {
        "prompt": "The Maclaurin series is centred at:",
        "options": [
          "x = 1",
          "x = 0",
          "x = π"
        ],
        "answer": 1,
        "why": "Maclaurin means the Taylor centre is zero."
      },
      {
        "prompt": "ln(1 + x) = x - x²/2 + x³/3 - ... is valid for:",
        "options": [
          "all x",
          "-1 < x ≤ 1",
          "x > 1"
        ],
        "answer": 1,
        "why": "The series converges only in that range."
      },
      {
        "prompt": "A model prediction that disagrees with data should lead to:",
        "options": [
          "hiding the data",
          "revising assumptions",
          "more decimal places"
        ],
        "answer": 1,
        "why": "Modelling is a cycle: assumptions are checked and improved."
      }
    ],
    "terms": [
      "Taylor series",
      "Maclaurin series",
      "approximation",
      "radius of convergence",
      "mathematical model"
    ]
  }
];

export const CALCULUS_DEEP: Record<string, DeepLesson> = {
  "calculus-1": {
    "prerequisites": [
      "Solving linear and quadratic equations.",
      "Reading coordinates and plotting simple graphs."
    ],
    "sections": [
      {
        "heading": "A rule with one output",
        "explanation": "A shop's daily profit depends on the number of items sold: one sales figure gives one profit figure. That is a function f(x): x is the input, f(x) the output. The domain is every accepted input; the range is the outputs actually produced. A graph is a function if every vertical line meets it at most once, because one input cannot give two outputs.",
        "checkpoint": "Why does x = y² fail as y as a function of x?"
      },
      {
        "heading": "Domain first, algebra second",
        "explanation": "Three restrictions decide most domains. A denominator cannot be zero. A square root needs its inside to be at least zero: √(x - 2) needs x ≥ 2. A logarithm needs a positive inside: ln(3 - x) needs 3 - x > 0, so x < 3. State every restriction, then combine them. Cancelling a factor does not restore an excluded input, because the original expression was still undefined there."
      },
      {
        "heading": "Composite and inverse functions",
        "explanation": "A composite f(g(x)) feeds the output of g into f, so work from the inside out and respect both domains. An inverse f⁻¹ undoes f, swapping inputs and outputs; it exists as a function only when f is one-to-one on the domain used. For f(x) = 2x + 3, write y = 2x + 3, swap to x = 2y + 3, then solve: f⁻¹(x) = (x - 3)/2. Check by composing both ways to get x."
      },
      {
        "heading": "Reading graphs and transformations",
        "explanation": "Even functions satisfy f(-x) = f(x) and mirror in the y-axis; odd functions satisfy f(-x) = -f(x) and rotate about the origin. Replacing x by x - 2 shifts a graph 2 units right, and adding 3 outside shifts it 3 units up, so y = (x - 2)² + 3 has vertex (2, 3). A negative sign outside reflects in the x-axis. Read shifts from the formula before plotting points."
      }
    ],
    "workedExamples": [
      {
        "title": "Evaluating carefully",
        "prompt": "If f(x) = x² - 3x, find f(-2) and f(a + 1).",
        "reasoning": [
          "Replace every x, using brackets around the new input.",
          "For a + 1, expand the square before simplifying."
        ],
        "solution": "f(-2) = (-2)² - 3(-2) = 4 + 6 = 10. f(a + 1) = (a + 1)² - 3(a + 1) = a² + 2a + 1 - 3a - 3 = a² - a - 2.",
        "result": "f(-2) = 10 and f(a + 1) = a² - a - 2.",
        "whyItWorks": "Brackets stop the common error of squaring only part of the input."
      },
      {
        "title": "Combining domain restrictions",
        "prompt": "Find the domain of g(x) = √(4 - x)/(x - 1).",
        "reasoning": [
          "The root needs 4 - x ≥ 0, so x ≤ 4.",
          "The denominator needs x - 1 ≠ 0, so x ≠ 1.",
          "Both conditions must hold together."
        ],
        "solution": "Combine x ≤ 4 with x ≠ 1. In interval form this is (-∞, 1) ∪ (1, 4].",
        "result": "Domain: x ≤ 4 and x ≠ 1.",
        "whyItWorks": "Each part of the expression imposes its own restriction; none can be dropped."
      },
      {
        "title": "Exam trap: spot and fix",
        "prompt": "A student writes: if f(x) = x² and g(x) = x + 3, then f(g(x)) = x² + 3. Spot and fix the error.",
        "reasoning": [
          "g acts first, so the whole of x + 3 becomes the input to f.",
          "Squaring applies to the bracket, not to x alone."
        ],
        "solution": "f(g(x)) = f(x + 3) = (x + 3)² = x² + 6x + 9, not x² + 3.",
        "result": "Correct composite: x² + 6x + 9.",
        "whyItWorks": "Function notation means substitute the complete inner output."
      }
    ],
    "guided": [
      {
        "prompt": "Find the inverse of f(x) = (x + 4)/3 and check it.",
        "hints": [
          "Write y = (x + 4)/3.",
          "Swap x and y.",
          "Solve for y, then compose to check."
        ],
        "solution": "Swap: x = (y + 4)/3, so 3x = y + 4 and f⁻¹(x) = 3x - 4. Check: f(3x - 4) = (3x - 4 + 4)/3 = x.",
        "explanation": "Swapping then solving reverses the operations in the opposite order."
      }
    ],
    "misconceptions": [
      "f(x + h) is not f(x) + f(h) in general; substitute the whole input.",
      "Cancelling a factor does not put an excluded value back into the domain.",
      "f⁻¹(x) means the inverse function, not 1/f(x)."
    ],
    "transfer": "A transport fare with a boarding fee plus a per-kilometre rate is a function of distance. State its domain, its inverse meaning, and why negative distances are excluded.",
    "recap": [
      "A function gives one output per allowed input.",
      "Exclude zero denominators, negative roots and non-positive ln arguments.",
      "Composites work inside out; inverses swap and solve.",
      "Shifts inside act horizontally, shifts outside act vertically."
    ],
    "practice": [
      {
        "prompt": "If f(x) = 4x - 1, find f(3) and f(-1).",
        "solution": "f(3) = 12 - 1 = 11. f(-1) = -4 - 1 = -5."
      },
      {
        "prompt": "Find the domain of h(x) = ln(x + 2).",
        "solution": "Need x + 2 > 0, so x > -2."
      },
      {
        "prompt": "Find the domain of √(x + 1)/(x - 3).",
        "solution": "Root: x ≥ -1. Denominator: x ≠ 3. Domain x ≥ -1, x ≠ 3."
      },
      {
        "prompt": "Show f(x) = x⁴ - 2x² is even.",
        "solution": "f(-x) = (-x)⁴ - 2(-x)² = x⁴ - 2x² = f(x), so f is even."
      },
      {
        "prompt": "If f(x) = 3x - 5 and g(x) = x², find f(g(x)).",
        "solution": "f(g(x)) = f(x²) = 3x² - 5."
      },
      {
        "prompt": "State the vertex of y = (x + 1)² - 4.",
        "solution": "The square is zero at x = -1, giving y = -4, so the vertex is (-1, -4)."
      }
    ],
    "labTool": "Mathematics Laboratory: function graph plotter"
  },
  "calculus-2": {
    "prerequisites": [
      "Factorising quadratics and difference of squares.",
      "Function values and domains from Lesson 1."
    ],
    "sections": [
      {
        "heading": "Approaching is not arriving",
        "explanation": "A bus slowing towards a stop has speed approaching zero before it arrives; limits capture that approach. lim x→a f(x) = L means f(x) gets arbitrarily close to L as x gets close to a, from either side. The value f(a) may be different or undefined. One-sided limits x→a⁻ and x→a⁺ must agree for the two-sided limit to exist.",
        "checkpoint": "Can a limit exist where the function is undefined? Give an example."
      },
      {
        "heading": "Removing a 0/0 form",
        "explanation": "Direct substitution is always the first test. If it gives a number, that is the limit for well-behaved functions. If it gives 0/0, the form is indeterminate, not an answer: factorise and cancel the factor that vanishes, which is legal because x is near a, not equal to a. With roots, multiply top and bottom by the conjugate to rationalise, as in (√(x + 4) - 2)/x."
      },
      {
        "heading": "Standard limits worth memorising",
        "explanation": "With x in radians, lim x→0 sin x / x = 1, so lim x→0 sin 5x / x = 5 by writing 5 · sin 5x/(5x). Also lim x→0 (1 - cos x)/x = 0 and lim x→0 (e^x - 1)/x = 1. Degrees break the sine limit, which is why calculus always uses radians. Scale the argument so the standard pattern appears exactly."
      },
      {
        "heading": "Limits at infinity and infinite limits",
        "explanation": "As x→∞, only the fastest-growing terms matter: divide numerator and denominator by the highest power present. Equal degrees give the ratio of leading coefficients; a higher degree on top gives ±∞, lower on top gives 0. Separately, 1/(x - 1) shoots to +∞ from the right of 1 and -∞ from the left, so that two-sided limit does not exist."
      }
    ],
    "workedExamples": [
      {
        "title": "Factorise and cancel",
        "prompt": "Evaluate lim x→3 (x² - 9)/(x - 3).",
        "reasoning": [
          "Substitution gives 0/0, so rewrite.",
          "x² - 9 = (x - 3)(x + 3).",
          "Cancel (x - 3), valid since x ≠ 3 near the limit."
        ],
        "solution": "lim x→3 (x - 3)(x + 3)/(x - 3) = lim x→3 (x + 3) = 3 + 3 = 6.",
        "result": "The limit is 6.",
        "whyItWorks": "The function approaches 6 near x = 3 although it is undefined at x = 3."
      },
      {
        "title": "Rationalising a root",
        "prompt": "Evaluate lim x→0 (√(x + 4) - 2)/x.",
        "reasoning": [
          "Substitution gives 0/0.",
          "Multiply by the conjugate √(x + 4) + 2.",
          "The numerator becomes (x + 4) - 4 = x."
        ],
        "solution": "The expression becomes x/[x(√(x + 4) + 2)] = 1/(√(x + 4) + 2), which tends to 1/(2 + 2) = 1/4.",
        "result": "The limit is 1/4.",
        "whyItWorks": "The conjugate turns a root difference into a cancellable x."
      },
      {
        "title": "Exam trap: spot and fix",
        "prompt": "A student writes lim x→2 (x - 2)/(x² - 4) = 0/0 = 0. Spot and fix the error.",
        "reasoning": [
          "0/0 is indeterminate; it is not equal to 0.",
          "Factorise the denominator: x² - 4 = (x - 2)(x + 2)."
        ],
        "solution": "Cancel (x - 2): the limit is lim x→2 1/(x + 2) = 1/4.",
        "result": "Correct limit: 1/4.",
        "whyItWorks": "Indeterminate means more algebra is needed, not that the answer is zero."
      }
    ],
    "guided": [
      {
        "prompt": "Evaluate lim x→2 (x² - 5x + 6)/(x - 2).",
        "hints": [
          "Try substitution and note the form.",
          "Factorise the numerator.",
          "Cancel, then substitute x = 2."
        ],
        "solution": "x² - 5x + 6 = (x - 2)(x - 3). Cancelling (x - 2) leaves x - 3, which tends to 2 - 3 = -1.",
        "explanation": "Cancelling is allowed because x approaches 2 without equalling it."
      }
    ],
    "misconceptions": [
      "0/0 and ∞/∞ are indeterminate forms, not answers.",
      "A limit can exist at a point where the function is undefined.",
      "The sine limit needs radians; degrees give a different value."
    ],
    "transfer": "Data usage that grows towards a monthly cap can be modelled by a function with a horizontal asymptote. Explain what its limit at infinity means and why the cap is approached but perhaps never reached.",
    "recap": [
      "Limits describe approach, not necessarily the value at the point.",
      "Factorise or rationalise to remove 0/0 forms.",
      "sin x / x → 1 as x → 0, in radians.",
      "At infinity, compare the fastest-growing terms."
    ],
    "practice": [
      {
        "prompt": "Evaluate lim x→4 (x² - 3x + 1).",
        "solution": "Substitute: 16 - 12 + 1 = 5."
      },
      {
        "prompt": "Evaluate lim x→5 (x² - 25)/(x - 5).",
        "solution": "Factorise: (x - 5)(x + 5)/(x - 5) = x + 5 → 10."
      },
      {
        "prompt": "Evaluate lim x→0 (√(x + 9) - 3)/x.",
        "solution": "Multiply by √(x + 9) + 3: numerator becomes x, giving 1/(√(x + 9) + 3) → 1/6."
      },
      {
        "prompt": "Evaluate lim x→0 sin 5x / x.",
        "solution": "Write 5 · sin 5x/(5x) → 5 · 1 = 5."
      },
      {
        "prompt": "Evaluate lim x→∞ (4x³ - x)/(2x³ + 7).",
        "solution": "Divide by x³: (4 - 1/x²)/(2 + 7/x³) → 4/2 = 2."
      },
      {
        "prompt": "Describe lim x→1⁻ and x→1⁺ of 1/(x - 1).",
        "solution": "From the left the denominator is small and negative, so values → -∞; from the right → +∞. The two-sided limit does not exist."
      }
    ],
    "labTool": "Mathematics Laboratory: limit explorer"
  },
  "calculus-3": {
    "prerequisites": [
      "Limits, including one-sided limits, from Lesson 2.",
      "Evaluating piecewise functions."
    ],
    "sections": [
      {
        "heading": "Three conditions, no shortcuts",
        "explanation": "A steadily filling tank has no sudden jumps. Formally f is continuous at x = a when f(a) is defined, lim x→a f(x) exists, and the limit equals f(a). Polynomials, e^x, sin x and cos x are continuous everywhere; ln x only for x > 0; fractions only where the denominator is nonzero.",
        "checkpoint": "Which condition fails for 1/x at x = 0?"
      },
      {
        "heading": "Naming the failure",
        "explanation": "A removable discontinuity is a single hole: the limit exists but f(a) is missing or wrong, and redefining one value fixes it. A jump discontinuity has different left and right limits, like a fare that steps up at a boundary. An infinite discontinuity blows up to ±∞ near the point, as 1/(x + 1) does at x = -1. Naming the type tells you whether a repair is possible."
      },
      {
        "heading": "Making piecewise functions continuous",
        "explanation": "At a join, set the left-hand limit, right-hand limit and value all equal, then solve for the unknown constant. Each piece is usually continuous on its own side, so only the join needs work. Write the equation from the two formulas evaluated at the join, solve it, and state the constant. If no constant can match unequal one-sided limits, continuity is impossible."
      },
      {
        "heading": "The Intermediate Value Theorem",
        "explanation": "If f is continuous on the closed interval [a, b], it takes every value between f(a) and f(b) somewhere inside. In particular, if f(a) and f(b) have opposite signs, there is a root between them. This proves existence without finding the root, and justifies bisection: halve the interval, keep the sign-change half, repeat."
      }
    ],
    "workedExamples": [
      {
        "title": "A hole with the wrong value",
        "prompt": "Is f(x) = (x² - 4)/(x - 2) for x ≠ 2, f(2) = 5, continuous at x = 2?",
        "reasoning": [
          "f(2) = 5 is defined.",
          "The limit: factorise to (x + 2), giving 4.",
          "Compare limit and value."
        ],
        "solution": "lim x→2 f(x) = lim x→2 (x + 2) = 4, but f(2) = 5. Since 4 ≠ 5, f is not continuous at 2. Redefining f(2) = 4 would fix it.",
        "result": "Not continuous; removable discontinuity.",
        "whyItWorks": "The graph is the line y = x + 2 with one point lifted to 5."
      },
      {
        "title": "Finding the joining constant",
        "prompt": "Find k so f(x) = kx + 1 for x < 2 and f(x) = x² - 1 for x ≥ 2 is continuous at x = 2.",
        "reasoning": [
          "Left limit at 2: 2k + 1.",
          "Value and right limit: 2² - 1 = 3.",
          "Set them equal and solve."
        ],
        "solution": "2k + 1 = 3 gives 2k = 2, so k = 1. Then both sides and the value equal 3.",
        "result": "k = 1.",
        "whyItWorks": "Matching the two formulas at the join removes any jump."
      },
      {
        "title": "Exam trap: spot and fix",
        "prompt": "A student says: f(x) = 1 for x < 0 and f(x) = 2 for x ≥ 0 is continuous at 0 because f(0) = 2 exists. Spot and fix the error.",
        "reasoning": [
          "Existence of f(0) is only one of three conditions.",
          "Left limit is 1, right limit is 2, so the limit does not exist."
        ],
        "solution": "The one-sided limits disagree, so f has a jump discontinuity at 0 and is not continuous there.",
        "result": "Not continuous; jump discontinuity.",
        "whyItWorks": "Continuity needs the approach from both sides to meet the value."
      }
    ],
    "guided": [
      {
        "prompt": "Find a so f(x) = ax + 2 for x < 1 and f(x) = x² + 3 for x ≥ 1 is continuous at x = 1.",
        "hints": [
          "Left limit: substitute x = 1 into ax + 2.",
          "Right value: substitute into x² + 3.",
          "Equate and solve for a."
        ],
        "solution": "Left limit is a + 2; value is 1 + 3 = 4. Setting a + 2 = 4 gives a = 2.",
        "explanation": "One equation from matching the join determines the constant."
      }
    ],
    "misconceptions": [
      "Defined at a point does not mean continuous at that point.",
      "Cancelling a factor leaves a hole at the excluded value.",
      "The Intermediate Value Theorem needs continuity on the whole closed interval."
    ],
    "transfer": "A delivery fee jumps from ₦500 to ₦1,000 above a certain weight. Model it piecewise, classify the discontinuity, and say whether redefining one value removes it.",
    "recap": [
      "Continuity: defined, limit exists, and they are equal.",
      "Removable, jump and infinite discontinuities behave differently.",
      "Match both pieces at a join to solve for a constant.",
      "Sign change plus continuity guarantees a root inside."
    ],
    "practice": [
      {
        "prompt": "Is f(x) = x³ - 2x continuous at x = 1?",
        "solution": "Yes. Polynomials are continuous everywhere; f(1) = -1 and the limit is also -1."
      },
      {
        "prompt": "Classify the discontinuity of 1/(x + 1) at x = -1.",
        "solution": "Values blow up to -∞ from the left and +∞ from the right: infinite discontinuity."
      },
      {
        "prompt": "Find k so f(x) = kx for x < 3 and f(x) = x + 6 for x ≥ 3 is continuous at 3.",
        "solution": "Left limit 3k must equal 3 + 6 = 9, so k = 3."
      },
      {
        "prompt": "Show x³ + x - 1 has a root in [0, 1].",
        "solution": "f(0) = -1 and f(1) = 1; f is continuous, so by the Intermediate Value Theorem a root lies in (0, 1)."
      },
      {
        "prompt": "Redefine f(x) = (x² - 9)/(x - 3) at x = 3 to make it continuous.",
        "solution": "The limit is lim (x + 3) = 6, so set f(3) = 6."
      },
      {
        "prompt": "State where ln x is continuous.",
        "solution": "ln x is continuous for all x > 0, its domain; it is undefined at x ≤ 0."
      }
    ]
  },
  "calculus-4": {
    "prerequisites": [
      "Limits and function notation.",
      "Indices: rewriting roots and fractions as powers."
    ],
    "sections": [
      {
        "heading": "From average speed to instant speed",
        "explanation": "A bus covers 60 km in an hour on average, but its speedometer shows the speed at this instant. The derivative does the same: f'(x) = lim h→0 [f(x + h) - f(x)]/h, the limit of average rates over shrinking intervals. Geometrically it is the slope of the tangent line at x. Units matter: if f is litres in a tank and x is minutes, f' is litres per minute.",
        "checkpoint": "What are the units of dP/dt if P is profit in naira and t is weeks?"
      },
      {
        "heading": "The power rule and sums",
        "explanation": "For any power n, d/dx xⁿ = n xⁿ⁻¹. Constants vanish, constant multiples stay, and sums differentiate term by term. Rewrite first: √x = x^(1/2) gives derivative (1/2)x^(-1/2) = 1/(2√x) for x > 0, and 4/x² = 4x⁻² gives -8x⁻³ = -8/x³ for x ≠ 0. Most basic-rule errors are really rewriting errors, so do that step in writing."
      },
      {
        "heading": "Standard derivatives to memorise",
        "explanation": "d/dx e^x = e^x, unchanged, which makes e^x the natural growth function. d/dx ln x = 1/x for x > 0. d/dx sin x = cos x and d/dx cos x = -sin x, with x in radians. Also d/dx tan x = sec²x. Note d/dx a^x = a^x ln a for a > 0; only base e has no extra factor. These five, plus the power rule, cover most first-year questions."
      },
      {
        "heading": "Tangents and normals",
        "explanation": "At x = a, the tangent passes through (a, f(a)) with slope f'(a): y - f(a) = f'(a)(x - a). The normal is perpendicular, with slope -1/f'(a) when f'(a) ≠ 0. A stationary point has f'(a) = 0 and a horizontal tangent. Always compute the point and the slope separately; using f(a) as the slope is the classic mix-up."
      }
    ],
    "workedExamples": [
      {
        "title": "Term by term",
        "prompt": "Differentiate f(x) = 3x⁴ - 5x² + 7x - 2.",
        "reasoning": [
          "Apply the power rule to each term.",
          "The constant -2 differentiates to 0."
        ],
        "solution": "f'(x) = 3·4x³ - 5·2x + 7 - 0 = 12x³ - 10x + 7.",
        "result": "f'(x) = 12x³ - 10x + 7.",
        "whyItWorks": "Each term is independent, so no term can affect another."
      },
      {
        "title": "Tangent line",
        "prompt": "Find the tangent to y = x² - 4x + 1 at x = 3.",
        "reasoning": [
          "Point: y = 9 - 12 + 1 = -2, so (3, -2).",
          "Slope: dy/dx = 2x - 4, at x = 3 slope is 2.",
          "Use y - y₁ = m(x - x₁)."
        ],
        "solution": "y + 2 = 2(x - 3), so y = 2x - 8.",
        "result": "Tangent: y = 2x - 8.",
        "whyItWorks": "The line touches at (3, -2) with the curve's slope there."
      },
      {
        "title": "Exam trap: spot and fix",
        "prompt": "A student writes d/dx (5^x) = x·5^(x-1). Spot and fix the error.",
        "reasoning": [
          "The power rule needs a variable base and constant power.",
          "Here the base 5 is constant and the power x varies, so use the exponential rule."
        ],
        "solution": "d/dx (5^x) = 5^x ln 5. Only e^x differentiates to itself, because ln e = 1.",
        "result": "Correct derivative: 5^x ln 5.",
        "whyItWorks": "Check which part of a power is actually changing before choosing a rule."
      }
    ],
    "guided": [
      {
        "prompt": "For f(x) = 2x³ - 3x, find f'(2) and the tangent at x = 2.",
        "hints": [
          "Differentiate term by term.",
          "Evaluate f(2) for the point and f'(2) for the slope.",
          "Build the line equation."
        ],
        "solution": "f'(x) = 6x² - 3, so f'(2) = 24 - 3 = 21. f(2) = 16 - 6 = 10. Tangent: y - 10 = 21(x - 2), so y = 21x - 32.",
        "explanation": "Point and slope come from f and f' respectively; keep them separate."
      }
    ],
    "misconceptions": [
      "d/dx (a^x) is not x a^(x-1); the power rule needs a variable base.",
      "The derivative of a constant is zero, but a constant multiple stays.",
      "f(a) is the height; f'(a) is the slope. Do not swap them."
    ],
    "transfer": "A tank's volume is V(t) = 500 + 40t - t² litres after t minutes. Find the filling rate at t = 5, when filling stops, and interpret both answers with units.",
    "recap": [
      "Derivative is instantaneous rate and tangent slope.",
      "Power rule: bring the power down, reduce by one.",
      "e^x, ln x, sin x, cos x have standard derivatives.",
      "Tangent uses f(a) for the point and f'(a) for the slope."
    ],
    "practice": [
      {
        "prompt": "Differentiate y = 5x³ - 2x + 9.",
        "solution": "dy/dx = 15x² - 2."
      },
      {
        "prompt": "Differentiate y = 4/x².",
        "solution": "y = 4x⁻², so dy/dx = -8x⁻³ = -8/x³, for x ≠ 0."
      },
      {
        "prompt": "Differentiate y = 6√x.",
        "solution": "y = 6x^(1/2), so dy/dx = 3x^(-1/2) = 3/√x, for x > 0."
      },
      {
        "prompt": "Differentiate y = sin x + 3 cos x.",
        "solution": "dy/dx = cos x - 3 sin x."
      },
      {
        "prompt": "Differentiate y = e^x + 2 ln x.",
        "solution": "dy/dx = e^x + 2/x, for x > 0."
      },
      {
        "prompt": "Find the slope of y = x² + 3x at x = -1.",
        "solution": "dy/dx = 2x + 3; at x = -1 the slope is 1."
      }
    ],
    "labTool": "Mathematics Laboratory: derivative tool"
  },
  "calculus-5": {
    "prerequisites": [
      "Basic derivatives from Lesson 4.",
      "Composite functions from Lesson 1."
    ],
    "sections": [
      {
        "heading": "The chain rule: outside, then inside",
        "explanation": "Most real functions are built in layers, like data charges depending on usage which depends on time. If y = f(g(x)), then dy/dx = f'(g(x)) · g'(x): differentiate the outer layer, leave the inner layer untouched, then multiply by the inner derivative. For sin(4x) this gives cos(4x) · 4. Missing the final inner factor is the single most common differentiation error in examinations.",
        "checkpoint": "What is the inner function in e^(x²)?"
      },
      {
        "heading": "The product rule",
        "explanation": "When two changing quantities multiply, both changes contribute: d/dx (uv) = u'v + uv'. For y = x² sin x, u = x² and v = sin x, giving 2x sin x + x² cos x. The derivative of a product is never the product of the derivatives. Write u, v, u' and v' on separate lines; the bookkeeping prevents dropped terms when expressions grow."
      },
      {
        "heading": "The quotient rule",
        "explanation": "For y = u/v with v ≠ 0, dy/dx = (u'v - uv')/v². The subtraction order matters: derivative of the top times the bottom, minus the top times derivative of the bottom, all over the bottom squared. Rewriting a quotient as u · v⁻¹ and using product plus chain rules gives the same answer and is a good check when the quotient rule feels risky."
      },
      {
        "heading": "Choosing and combining rules",
        "explanation": "Ask what operation was done last when the function was built; that rule goes first. In y = x e^(2x), the last operation is a product, and one factor needs the chain rule: dy/dx = e^(2x) + x · 2e^(2x) = e^(2x)(1 + 2x). Work outside in, keep brackets, and factor common terms at the end rather than expanding everything."
      }
    ],
    "workedExamples": [
      {
        "title": "Chain rule with a power",
        "prompt": "Differentiate y = (3x² + 1)⁵.",
        "reasoning": [
          "Outer function: ( )⁵, derivative 5( )⁴.",
          "Inner function: 3x² + 1, derivative 6x.",
          "Multiply the two parts."
        ],
        "solution": "dy/dx = 5(3x² + 1)⁴ · 6x = 30x(3x² + 1)⁴.",
        "result": "dy/dx = 30x(3x² + 1)⁴.",
        "whyItWorks": "The inner bracket stays intact; only its derivative is multiplied in."
      },
      {
        "title": "Product rule",
        "prompt": "Differentiate y = x² sin x.",
        "reasoning": [
          "u = x², u' = 2x.",
          "v = sin x, v' = cos x.",
          "Combine u'v + uv'."
        ],
        "solution": "dy/dx = 2x sin x + x² cos x = x(2 sin x + x cos x).",
        "result": "dy/dx = 2x sin x + x² cos x.",
        "whyItWorks": "Each factor takes its turn being differentiated."
      },
      {
        "title": "Exam trap: spot and fix",
        "prompt": "A student differentiates y = (x + 1)/(x + 2) as 1/1 = 1, differentiating top and bottom separately. Spot and fix the error.",
        "reasoning": [
          "A quotient is not differentiated piece by piece.",
          "Use (u'v - uv')/v² with u = x + 1, v = x + 2."
        ],
        "solution": "dy/dx = [1·(x + 2) - (x + 1)·1]/(x + 2)² = 1/(x + 2)², for x ≠ -2.",
        "result": "Correct derivative: 1/(x + 2)².",
        "whyItWorks": "The denominator squared and the subtraction are essential parts of the rule."
      }
    ],
    "guided": [
      {
        "prompt": "Differentiate y = cos(x²).",
        "hints": [
          "Name the outer and inner functions.",
          "Outer derivative is -sin of the inner.",
          "Multiply by the inner derivative 2x."
        ],
        "solution": "dy/dx = -sin(x²) · 2x = -2x sin(x²).",
        "explanation": "The chain rule always ends with the inner derivative factor."
      }
    ],
    "misconceptions": [
      "Forgetting the inner derivative in the chain rule.",
      "Derivative of a product is not the product of the derivatives.",
      "Reversing the subtraction in the quotient rule changes the sign."
    ],
    "transfer": "A shop's revenue is price times quantity, and both change with advertising spend. Explain which rule models the revenue rate and what each term means in naira per week.",
    "recap": [
      "Chain: outer derivative times inner derivative.",
      "Product: u'v + uv'.",
      "Quotient: (u'v - uv')/v², order matters.",
      "The last operation built is the first rule applied."
    ],
    "practice": [
      {
        "prompt": "Differentiate y = sin(4x).",
        "solution": "dy/dx = 4 cos(4x)."
      },
      {
        "prompt": "Differentiate y = e^(x²).",
        "solution": "dy/dx = 2x e^(x²)."
      },
      {
        "prompt": "Differentiate y = ln(x² + 1).",
        "solution": "dy/dx = 2x/(x² + 1)."
      },
      {
        "prompt": "Differentiate y = x e^x.",
        "solution": "Product rule: dy/dx = e^x + x e^x = e^x(1 + x)."
      },
      {
        "prompt": "Differentiate y = 2x/(x² + 1).",
        "solution": "dy/dx = [2(x² + 1) - 2x·2x]/(x² + 1)² = (2 - 2x²)/(x² + 1)²."
      },
      {
        "prompt": "Differentiate y = √(5x - 1).",
        "solution": "y = (5x - 1)^(1/2), so dy/dx = 5/[2√(5x - 1)], for x > 1/5."
      }
    ],
    "labTool": "Mathematics Laboratory: derivative tool"
  },
  "calculus-6": {
    "prerequisites": [
      "Chain, product and quotient rules.",
      "Solving equations for dy/dx."
    ],
    "sections": [
      {
        "heading": "When y cannot be isolated",
        "explanation": "A circle x² + y² = 25 cannot be written as one y = f(x), yet it still has tangent slopes. Differentiate both sides with respect to x, remembering y depends on x: d/dx (y²) = 2y dy/dx by the chain rule. Then collect the dy/dx terms and solve. The answer usually contains both x and y, which is fine: slope depends on where you are on the curve.",
        "checkpoint": "Why does d/dx (y²) gain a dy/dx factor but d/dx (x²) does not?"
      },
      {
        "heading": "Parametric curves",
        "explanation": "Sometimes position is given by time: x = x(t), y = y(t), like a bus whose eastward and northward positions both change. Then dy/dx = (dy/dt)/(dx/dt), provided dx/dt ≠ 0. Each derivative is usually easy; the division combines them. A vertical tangent occurs where dx/dt = 0 while dy/dt ≠ 0, and a horizontal tangent where dy/dt = 0."
      },
      {
        "heading": "Higher derivatives",
        "explanation": "The second derivative f''(x) is the derivative of f'(x) and measures concavity: positive means the graph curves upward, negative downward. For polynomials, repeated differentiation eventually reaches zero. For e^x every derivative is e^x; sin x cycles with period four. In motion, position, velocity and acceleration are successive derivatives, so units drop one power of time each step."
      },
      {
        "heading": "Second derivative of a parametric curve",
        "explanation": "d²y/dx² is not (d²y/dt²)/(d²x/dt²). Instead differentiate dy/dx with respect to t, then divide by dx/dt, applying the chain rule once more: d²y/dx² = [d/dt (dy/dx)]/(dx/dt). This extra division is exactly what examination questions test, so write the formula before substituting any values."
      }
    ],
    "workedExamples": [
      {
        "title": "Tangent slope on a circle",
        "prompt": "Find dy/dx for x² + y² = 25 and its value at (3, 4).",
        "reasoning": [
          "Differentiate: 2x + 2y dy/dx = 0.",
          "Solve: dy/dx = -x/y, for y ≠ 0.",
          "Substitute x = 3, y = 4."
        ],
        "solution": "dy/dx = -3/4 at (3, 4). The tangent there is y - 4 = (-3/4)(x - 3).",
        "result": "Slope at (3, 4) is -3/4.",
        "whyItWorks": "The radius to (3, 4) has slope 4/3, and perpendicular slopes multiply to -1, confirming the answer."
      },
      {
        "title": "Parametric first and second derivatives",
        "prompt": "For x = t², y = t³, find dy/dx and d²y/dx².",
        "reasoning": [
          "dx/dt = 2t and dy/dt = 3t².",
          "dy/dx = 3t²/(2t) = 3t/2, for t ≠ 0.",
          "Differentiate dy/dx in t, then divide by dx/dt."
        ],
        "solution": "d/dt (3t/2) = 3/2, so d²y/dx² = (3/2)/(2t) = 3/(4t).",
        "result": "dy/dx = 3t/2 and d²y/dx² = 3/(4t).",
        "whyItWorks": "Each x-derivative costs one division by dx/dt."
      },
      {
        "title": "Exam trap: spot and fix",
        "prompt": "For x = t², y = t³, a student writes d²y/dx² = (6t)/2 = 3t. Spot and fix the error.",
        "reasoning": [
          "Second derivatives do not divide term by term in t.",
          "First find dy/dx = 3t/2, then differentiate in t and divide by dx/dt = 2t."
        ],
        "solution": "d²y/dx² = (3/2)/(2t) = 3/(4t), not 3t.",
        "result": "Correct second derivative: 3/(4t).",
        "whyItWorks": "The chain rule, not a ratio of second derivatives, is the valid route."
      }
    ],
    "guided": [
      {
        "prompt": "Find dy/dx at (1, 2) on x² + xy + y² = 7.",
        "hints": [
          "Differentiate term by term; xy needs the product rule.",
          "Collect dy/dx terms on one side.",
          "Substitute x = 1, y = 2."
        ],
        "solution": "2x + y + x dy/dx + 2y dy/dx = 0, so dy/dx = -(2x + y)/(x + 2y). At (1, 2): -(2 + 2)/(1 + 4) = -4/5.",
        "explanation": "The product term contributes both y and x dy/dx."
      }
    ],
    "misconceptions": [
      "Forgetting dy/dx on y-terms in implicit differentiation.",
      "d²y/dx² for parametric curves is not a ratio of t-second-derivatives.",
      "dy/dx = -x/y on a circle fails at y = 0, where tangents are vertical."
    ],
    "transfer": "A ladder sliding down a wall, or a circular ripple expanding on water, links two changing lengths. Set up the constraint equation and explain where implicit differentiation enters.",
    "recap": [
      "Implicit: differentiate in x, y-terms gain dy/dx.",
      "Parametric: dy/dx = (dy/dt)/(dx/dt).",
      "Second derivative measures concavity and acceleration.",
      "Parametric second derivative needs another division by dx/dt."
    ],
    "practice": [
      {
        "prompt": "Find dy/dx if xy = 6.",
        "solution": "Differentiate: y + x dy/dx = 0, so dy/dx = -y/x, for x ≠ 0."
      },
      {
        "prompt": "Find dy/dx if x³ + y³ = 9.",
        "solution": "3x² + 3y² dy/dx = 0, so dy/dx = -x²/y², for y ≠ 0."
      },
      {
        "prompt": "If x = 2t, y = t² - 3t, find dy/dx.",
        "solution": "dy/dx = (2t - 3)/2."
      },
      {
        "prompt": "If f(x) = x⁴ - 2x, find f'''(x).",
        "solution": "f'(x) = 4x³ - 2, f''(x) = 12x², f'''(x) = 24x."
      },
      {
        "prompt": "Find dy/dx if e^y + x = 5.",
        "solution": "e^y dy/dx + 1 = 0, so dy/dx = -e^(-y)."
      },
      {
        "prompt": "Find the tangent slope to x² + y² = 25 at (0, 5).",
        "solution": "dy/dx = -x/y = 0/5 = 0, a horizontal tangent at the top of the circle."
      }
    ],
    "labTool": "Mathematics Laboratory: derivative tool"
  },
  "calculus-7": {
    "prerequisites": [
      "Differentiation rules and second derivatives.",
      "Solving quadratic equations."
    ],
    "sections": [
      {
        "heading": "Stationary points and their nature",
        "explanation": "Where f'(x) = 0 the tangent is horizontal; the function may peak, dip or flatten. Sign of f' positive to negative gives a local maximum, negative to positive a minimum, no change an inflection. Equivalently f''(x) < 0 gives a maximum, f''(x) > 0 a minimum. Classify, do not just locate.",
        "checkpoint": "Why is f'(x) = 0 alone not enough to claim a maximum?"
      },
      {
        "heading": "Closed intervals: check the ends",
        "explanation": "On [a, b], the absolute maximum is at an interior stationary point or an endpoint. Evaluate f at every candidate; the largest wins. Capacity limits and budgets are endpoints, and the best feasible answer often sits on a boundary."
      },
      {
        "heading": "Optimisation: model, then differentiate",
        "explanation": "Use the constraint to get one variable, write the objective in that variable, state its domain, then differentiate. Finish with units and the maximum value, not merely where it occurs."
      },
      {
        "heading": "Rates of change in context",
        "explanation": "Velocity is ds/dt, acceleration is dv/dt, and marginal cost is the derivative of total cost: the approximate cost of one more unit. Related rates link two changing quantities through a constraint, differentiated implicitly with respect to time. Always attach units and a direction: a rate of -3 litres per minute means the tank is emptying."
      }
    ],
    "workedExamples": [
      {
        "title": "Maximising profit",
        "prompt": "Profit is P(q) = -2q² + 80q - 300 naira thousand for q units. Find the best q and maximum profit.",
        "reasoning": [
          "P'(q) = -4q + 80; set to zero: q = 20.",
          "P''(q) = -4 < 0, so this is a maximum.",
          "Evaluate P(20)."
        ],
        "solution": "P(20) = -2(400) + 1600 - 300 = -800 + 1300 = 500. Maximum profit is 500 (thousand naira) at q = 20 units.",
        "result": "q = 20 units, maximum profit ₦500,000 in the model's units.",
        "whyItWorks": "A downward parabola peaks where its slope crosses zero."
      },
      {
        "title": "Fencing a rectangle",
        "prompt": "A rectangle has perimeter 40 m. Find the dimensions giving maximum area.",
        "reasoning": [
          "Let sides be x and 20 - x, since x + y = 20.",
          "Area A = x(20 - x) = 20x - x², for 0 < x < 20.",
          "A' = 20 - 2x = 0 gives x = 10."
        ],
        "solution": "Then the other side is 10 m too, and A = 100 m². A'' = -2 < 0 confirms a maximum.",
        "result": "A 10 m by 10 m square, area 100 m².",
        "whyItWorks": "For fixed perimeter, the square encloses the most area."
      },
      {
        "title": "Exam trap: spot and fix",
        "prompt": "A student finds f(x) = x² on [-3, 1] has f'(x) = 0 at x = 0 and declares the maximum is f(0) = 0. Spot and fix the error.",
        "reasoning": [
          "x = 0 gives a minimum, since f'' = 2 > 0.",
          "On a closed interval, endpoints are candidates too: f(-3) = 9, f(1) = 1."
        ],
        "solution": "The absolute maximum is 9 at the endpoint x = -3; the minimum is 0 at x = 0.",
        "result": "Maximum 9 at x = -3, minimum 0 at x = 0.",
        "whyItWorks": "Stationary points are candidates, not automatic winners."
      }
    ],
    "guided": [
      {
        "prompt": "Find and classify the stationary points of f(x) = x³ - 3x.",
        "hints": [
          "Differentiate and factorise f'.",
          "Solve f' = 0.",
          "Use f'' or a sign table to classify."
        ],
        "solution": "f'(x) = 3x² - 3 = 3(x - 1)(x + 1), so x = 1 or x = -1. f''(x) = 6x: f''(-1) = -6 < 0, local maximum f(-1) = 2; f''(1) = 6 > 0, local minimum f(1) = -2.",
        "explanation": "The sign of f'' at each stationary point decides its nature."
      }
    ],
    "misconceptions": [
      "f'(x) = 0 does not guarantee a maximum or minimum.",
      "Forgetting endpoints on a closed interval.",
      "Reporting the x-value when the question asked for the maximum value."
    ],
    "transfer": "A rider's distance from base is s(t) km after t hours. Explain s'(t), s''(t), and negative velocity.",
    "recap": [
      "Stationary points: f' = 0, then classify by sign or f''.",
      "Closed interval: compare stationary points and endpoints.",
      "Optimise: constraint first, objective second, differentiate third.",
      "Rates carry units and direction."
    ],
    "practice": [
      {
        "prompt": "Find the stationary points of f(x) = x³ - 3x².",
        "solution": "f'(x) = 3x² - 6x = 3x(x - 2), so x = 0 (local max, f = 0) and x = 2 (local min, f = -4)."
      },
      {
        "prompt": "Revenue R(q) = 60q - q². Find the maximising q.",
        "solution": "R'(q) = 60 - 2q = 0 gives q = 30, and R'' = -2 < 0, so revenue is maximised at q = 30."
      },
      {
        "prompt": "A rectangle has perimeter 24 cm. Maximise its area.",
        "solution": "Sides x and 12 - x; A = 12x - x², A' = 12 - 2x = 0 gives x = 6. A 6 cm square, area 36 cm²."
      },
      {
        "prompt": "Position s(t) = t³ - 6t² + 9t. When is the object at rest?",
        "solution": "v(t) = 3t² - 12t + 9 = 3(t - 1)(t - 3), so at rest at t = 1 and t = 3."
      },
      {
        "prompt": "A circle's radius grows at 2 cm/s. How fast does area grow when r = 5 cm?",
        "solution": "A = πr², so dA/dt = 2πr dr/dt = 2π(5)(2) = 20π cm²/s."
      },
      {
        "prompt": "Cost C(q) = q² + 10q + 100. Find marginal cost at q = 5.",
        "solution": "C'(q) = 2q + 10, so C'(5) = 20 per extra unit, approximately."
      }
    ],
    "labTool": "Mathematics Laboratory: derivative tool"
  },
  "calculus-8": {
    "prerequisites": [
      "Differentiation rules, read in reverse.",
      "Indices and standard derivatives."
    ],
    "sections": [
      {
        "heading": "Undoing differentiation",
        "explanation": "If a tank fills at a known rate, integration recovers how much water it holds. ∫ f(x) dx means: find every function F with F'(x) = f(x). Because constants vanish on differentiation, the answer is a family F(x) + C, one curve for each C, all with the same slopes. Checking by differentiating your answer is always available and catches most slips.",
        "checkpoint": "Why do all antiderivatives of one function differ only by a constant?"
      },
      {
        "heading": "The power rule in reverse",
        "explanation": "For n ≠ -1, ∫ xⁿ dx = x^(n+1)/(n + 1) + C: increase the power, divide by the new power. Rewrite roots and fractions first: ∫ √x dx = ∫ x^(1/2) dx = (2/3)x^(3/2) + C, and ∫ 1/x² dx = ∫ x⁻² dx = -x⁻¹ + C = -1/x + C for x ≠ 0. The excluded case n = -1 is handled by the logarithm below."
      },
      {
        "heading": "Standard integrals",
        "explanation": "∫ e^x dx = e^x + C. ∫ 1/x dx = ln|x| + C for x ≠ 0; the modulus covers negative x, where ln x alone is undefined. ∫ sin x dx = -cos x + C and ∫ cos x dx = sin x + C, signs opposite to differentiation. ∫ sec²x dx = tan x + C. Sums and constant multiples integrate term by term, exactly as with derivatives."
      },
      {
        "heading": "Initial conditions pin down C",
        "explanation": "A rate plus one known value determines the quantity: integrate, substitute the known point, solve for C. Velocity v(t) with a known starting position gives position; marginal cost with a fixed cost gives total cost. Without an initial condition, C stays in the answer and the family of curves is the complete solution."
      }
    ],
    "workedExamples": [
      {
        "title": "Polynomial integral",
        "prompt": "Evaluate ∫ (6x² - 4x + 5) dx.",
        "reasoning": [
          "Integrate each term with the power rule.",
          "6x² becomes 2x³; -4x becomes -2x²; 5 becomes 5x.",
          "Add C once at the end."
        ],
        "solution": "∫ (6x² - 4x + 5) dx = 2x³ - 2x² + 5x + C. Differentiating returns 6x² - 4x + 5.",
        "result": "2x³ - 2x² + 5x + C.",
        "whyItWorks": "Differentiation of the answer is a complete check."
      },
      {
        "title": "Mixed standard forms",
        "prompt": "Evaluate ∫ (e^x + 1/x + sec²x) dx.",
        "reasoning": [
          "Each term is a standard integral.",
          "1/x gives ln|x|, valid for x ≠ 0."
        ],
        "solution": "The integral is e^x + ln|x| + tan x + C, for x ≠ 0.",
        "result": "e^x + ln|x| + tan x + C.",
        "whyItWorks": "Recognising standard forms is faster than any general method."
      },
      {
        "title": "Exam trap: spot and fix",
        "prompt": "A student writes ∫ 1/x² dx = ln|x²| + C, treating it like ∫ 1/x dx. Spot and fix the error.",
        "reasoning": [
          "1/x² is x⁻², a power with n = -2, not n = -1.",
          "Apply the power rule: x⁻¹/(-1)."
        ],
        "solution": "∫ x⁻² dx = -x⁻¹ + C = -1/x + C, for x ≠ 0. Differentiating -1/x gives 1/x², confirming it.",
        "result": "Correct integral: -1/x + C.",
        "whyItWorks": "Only the exact power -1 produces a logarithm."
      }
    ],
    "guided": [
      {
        "prompt": "Find f(x) if f'(x) = 4x³ + 2 and f(0) = 3.",
        "hints": [
          "Integrate f' to get f(x) + C form.",
          "Substitute x = 0 and f = 3.",
          "Solve for C."
        ],
        "solution": "f(x) = x⁴ + 2x + C. f(0) = C = 3, so f(x) = x⁴ + 2x + 3.",
        "explanation": "The initial condition selects one curve from the family."
      }
    ],
    "misconceptions": [
      "Forgetting + C in an indefinite integral.",
      "Using the power rule for ∫ 1/x dx, which is ln|x| + C.",
      "Writing ln x instead of ln|x| when x may be negative."
    ],
    "transfer": "A rider's velocity is v(t) = 3t² + 2 km/h and she starts 5 km from home. Build the position function and state what the constant represents.",
    "recap": [
      "Integration reverses differentiation; answers form a family F(x) + C.",
      "Powers: increase by one, divide by the new power.",
      "∫ 1/x dx = ln|x| + C is the special case.",
      "An initial condition determines C."
    ],
    "practice": [
      {
        "prompt": "Evaluate ∫ (3x² + 2x) dx.",
        "solution": "x³ + x² + C."
      },
      {
        "prompt": "Evaluate ∫ √x dx.",
        "solution": "∫ x^(1/2) dx = (2/3)x^(3/2) + C, for x ≥ 0."
      },
      {
        "prompt": "Evaluate ∫ (5 cos x - 2 sin x) dx.",
        "solution": "5 sin x + 2 cos x + C."
      },
      {
        "prompt": "Evaluate ∫ 4/x dx.",
        "solution": "4 ln|x| + C, for x ≠ 0."
      },
      {
        "prompt": "Evaluate ∫ (e^x - 3x²) dx.",
        "solution": "e^x - x³ + C."
      },
      {
        "prompt": "Velocity v(t) = 6t, position 4 at t = 0. Find position s(t).",
        "solution": "s(t) = 3t² + C and s(0) = 4, so s(t) = 3t² + 4."
      }
    ],
    "labTool": "Mathematics Laboratory: integral tool"
  },
  "calculus-9": {
    "prerequisites": [
      "Chain and product rules for differentiation.",
      "Standard integrals from Lesson 8."
    ],
    "sections": [
      {
        "heading": "Substitution undoes the chain rule",
        "explanation": "When an integrand contains a function and its derivative, set u equal to the inner function. In ∫ 2x(x² + 1)⁴ dx, u = x² + 1 gives du = 2x dx, exactly the spare factor, leaving ∫ u⁴ du. The test of a good substitution is that every x disappears. If a stray x remains, choose a different u or rearrange before integrating.",
        "checkpoint": "What u suits ∫ x/(x² + 1) dx, and why?"
      },
      {
        "heading": "Definite integrals by substitution",
        "explanation": "With limits, either convert back to x before substituting the limits, or change the limits to u-values and stay in u. Mixing x-limits with a u-antiderivative is a classic error. For ∫₀¹ 2x e^(x²) dx, u = x² turns the limits into u = 0 and u = 1, giving ∫₀¹ e^u du = e - 1. Pick one route and label it clearly."
      },
      {
        "heading": "Integration by parts undoes the product rule",
        "explanation": "For products like x e^x, use ∫ u dv = uv - ∫ v du. Choose u as the part that simplifies when differentiated, often a logarithm or polynomial, and dv as the part that integrates easily. The LIATE order (log, inverse trig, algebraic, trig, exponential) is a useful guide for u. The new integral should be simpler than the original; if not, swap the choice."
      },
      {
        "heading": "Recognising which method fits",
        "explanation": "A composite with its derivative present signals substitution. A product of unlike types, such as x sin x or ln x alone, signals parts. Some integrals need both, or parts twice, as with ∫ x² e^x dx. Before computing, say the method and the choice of u out loud; most failed attempts are recognition failures, not algebra failures."
      }
    ],
    "workedExamples": [
      {
        "title": "Substitution",
        "prompt": "Evaluate ∫ 2x(x² + 1)⁴ dx.",
        "reasoning": [
          "Let u = x² + 1, so du = 2x dx.",
          "The integral becomes ∫ u⁴ du.",
          "Integrate, then return to x."
        ],
        "solution": "∫ u⁴ du = u⁵/5 + C = (x² + 1)⁵/5 + C.",
        "result": "(x² + 1)⁵/5 + C.",
        "whyItWorks": "Differentiating gives (1/5)·5(x² + 1)⁴·2x, the original integrand."
      },
      {
        "title": "Parts with an exponential",
        "prompt": "Evaluate ∫ x e^x dx.",
        "reasoning": [
          "Let u = x, dv = e^x dx.",
          "Then du = dx and v = e^x.",
          "Apply uv - ∫ v du."
        ],
        "solution": "∫ x e^x dx = x e^x - ∫ e^x dx = x e^x - e^x + C = (x - 1)e^x + C.",
        "result": "(x - 1)e^x + C.",
        "whyItWorks": "Differentiating (x - 1)e^x gives e^x + (x - 1)e^x = x e^x."
      },
      {
        "title": "Exam trap: spot and fix",
        "prompt": "A student writes ∫ x cos x dx = x sin x - cos x + C. Spot and fix the error.",
        "reasoning": [
          "Parts: u = x, dv = cos x dx, so v = sin x.",
          "Then ∫ x cos x dx = x sin x - ∫ sin x dx.",
          "∫ sin x dx = -cos x, and the minus signs combine."
        ],
        "solution": "x sin x - (-cos x) + C = x sin x + cos x + C.",
        "result": "Correct integral: x sin x + cos x + C.",
        "whyItWorks": "Two sign changes, one from parts and one from ∫ sin x, cancel."
      }
    ],
    "guided": [
      {
        "prompt": "Evaluate ∫ 3x² e^(x³) dx.",
        "hints": [
          "Spot the inner function x³ and its derivative 3x².",
          "Set u = x³.",
          "Integrate in u, then return to x."
        ],
        "solution": "u = x³ gives du = 3x² dx, so the integral is ∫ e^u du = e^u + C = e^(x³) + C.",
        "explanation": "The derivative of the exponent is present, the substitution signal."
      }
    ],
    "misconceptions": [
      "Leaving x terms behind after substituting u.",
      "Using x-limits on a u-antiderivative in definite integrals.",
      "Sign errors in parts, especially with ∫ sin x dx = -cos x + C."
    ],
    "transfer": "Total data used over a month is the integral of a usage rate that itself grows exponentially. Explain which technique fits and what the constant would represent.",
    "recap": [
      "Substitution: u is the inner function, du must appear.",
      "Change limits or change back, never mix.",
      "Parts: ∫ u dv = uv - ∫ v du.",
      "Choose u to simplify when differentiated."
    ],
    "practice": [
      {
        "prompt": "Evaluate ∫ cos(3x) dx.",
        "solution": "u = 3x gives (1/3) sin(3x) + C."
      },
      {
        "prompt": "Evaluate ∫ x/(x² + 1) dx.",
        "solution": "u = x² + 1, du = 2x dx, so the integral is (1/2) ln(x² + 1) + C."
      },
      {
        "prompt": "Evaluate ∫ ln x dx for x > 0.",
        "solution": "Parts, u = ln x, dv = dx: x ln x - ∫ dx = x ln x - x + C."
      },
      {
        "prompt": "Evaluate ∫ x sin x dx.",
        "solution": "Parts: -x cos x + ∫ cos x dx = -x cos x + sin x + C."
      },
      {
        "prompt": "Evaluate ∫₀¹ 2x e^(x²) dx.",
        "solution": "u = x², limits 0 to 1: ∫₀¹ e^u du = e - 1."
      },
      {
        "prompt": "Evaluate ∫ (ln x)/x dx for x > 0.",
        "solution": "u = ln x, du = dx/x: ∫ u du = (ln x)²/2 + C."
      }
    ],
    "labTool": "Mathematics Laboratory: integral tool"
  },
  "calculus-10": {
    "prerequisites": [
      "Indefinite integrals and standard forms.",
      "Graph sketching and solving f(x) = 0."
    ],
    "sections": [
      {
        "heading": "Accumulation and the Fundamental Theorem",
        "explanation": "If water flows into a tank at rate r(t), the total added between times a and b is ∫ₐᵇ r(t) dt. The Fundamental Theorem computes it from any antiderivative: ∫ₐᵇ f(x) dx = F(b) - F(a). The constant C cancels, so definite integrals are numbers with units, rate times time, not families of functions. Swapping the limits negates the value.",
        "checkpoint": "What are the units of ∫ r(t) dt if r is litres per minute and t is minutes?"
      },
      {
        "heading": "Signed area versus geometric area",
        "explanation": "The definite integral counts area above the x-axis positively and below it negatively, so cancellation can occur. Geometric area is never negative: split the interval where f crosses zero and take the modulus of each part, or integrate |f(x)|. Decide which the question wants before computing; displacement uses the signed integral, distance travelled uses the geometric one."
      },
      {
        "heading": "Area between curves",
        "explanation": "Between x = a and x = b, area between a top curve and a bottom curve is ∫ₐᵇ [top - bottom] dx. Find where the curves meet to get the limits if they are not given, and check which is on top inside the interval, since they may cross. Sketching both curves, even roughly, prevents integrating bottom minus top and reporting a negative area."
      },
      {
        "heading": "Average value",
        "explanation": "The average value of f on [a, b] is [1/(b - a)] ∫ₐᵇ f(x) dx: total accumulation spread evenly over the interval. Average speed, average temperature and average daily sales all fit this pattern. It is the height of a rectangle on [a, b] with the same signed area as under the curve."
      }
    ],
    "workedExamples": [
      {
        "title": "Fundamental Theorem",
        "prompt": "Evaluate ∫₁³ (2x + 1) dx.",
        "reasoning": [
          "Antiderivative: x² + x.",
          "Evaluate at 3, then subtract the value at 1."
        ],
        "solution": "[x² + x]₁³ = (9 + 3) - (1 + 1) = 12 - 2 = 10.",
        "result": "The integral is 10.",
        "whyItWorks": "Top limit value minus bottom limit value, in that order."
      },
      {
        "title": "Area between curves",
        "prompt": "Find the area between y = x and y = x² from x = 0 to x = 1.",
        "reasoning": [
          "On [0, 1], x ≥ x², so y = x is on top.",
          "Integrate top minus bottom: x - x²."
        ],
        "solution": "∫₀¹ (x - x²) dx = [x²/2 - x³/3]₀¹ = 1/2 - 1/3 = 1/6.",
        "result": "Area is 1/6 square units.",
        "whyItWorks": "Vertical slices between the curves have height x - x²."
      },
      {
        "title": "Exam trap: spot and fix",
        "prompt": "A student says the area between y = x and the x-axis from x = -1 to x = 1 is ∫₋₁¹ x dx = 0. Spot and fix the error.",
        "reasoning": [
          "The integral is signed: the negative half cancels the positive half.",
          "Geometric area adds both triangular pieces."
        ],
        "solution": "Each triangle has base 1 and height 1, area 1/2, so total area is 1. Equivalently ∫₋₁¹ |x| dx = 1.",
        "result": "Geometric area is 1, although the signed integral is 0.",
        "whyItWorks": "Zero net accumulation does not mean zero area."
      }
    ],
    "guided": [
      {
        "prompt": "Find the area under y = 4 - x² above the x-axis.",
        "hints": [
          "Find where the curve meets the x-axis.",
          "Integrate between those roots.",
          "The curve is above the axis between them."
        ],
        "solution": "Roots: x = -2 and x = 2. Area = ∫₋₂² (4 - x²) dx = [4x - x³/3]₋₂² = (8 - 8/3) - (-8 + 8/3) = 32/3.",
        "explanation": "Symmetry doubles the half from 0 to 2, a useful check: 2(8 - 8/3) = 32/3."
      }
    ],
    "misconceptions": [
      "Reporting a signed integral as geometric area.",
      "Subtracting F(a) - F(b) instead of F(b) - F(a).",
      "Integrating bottom minus top between curves."
    ],
    "transfer": "A bus velocity graph dips negative when reversing. Explain the difference between its displacement and total distance over a trip, using integrals.",
    "recap": [
      "∫ₐᵇ f = F(b) - F(a); C cancels.",
      "Signed area can cancel; geometric area cannot be negative.",
      "Between curves, integrate top minus bottom.",
      "Average value is total divided by interval length."
    ],
    "practice": [
      {
        "prompt": "Evaluate ∫₀² 3x² dx.",
        "solution": "[x³]₀² = 8 - 0 = 8."
      },
      {
        "prompt": "Evaluate ∫₀^π sin x dx.",
        "solution": "[-cos x]₀^π = -(-1) - (-1) = 2."
      },
      {
        "prompt": "Find the area under y = x² from x = 0 to x = 2.",
        "solution": "∫₀² x² dx = [x³/3]₀² = 8/3."
      },
      {
        "prompt": "Find the area between y = 4 - x² and the x-axis.",
        "solution": "Roots ±2; ∫₋₂² (4 - x²) dx = 32/3."
      },
      {
        "prompt": "Find the average value of 3x² on [0, 2].",
        "solution": "Average = (1/2)∫₀² 3x² dx = (1/2)(8) = 4."
      },
      {
        "prompt": "Velocity v(t) = t - 1 on [0, 2]. Find displacement and distance.",
        "solution": "Displacement ∫₀² (t - 1) dt = 0. Distance adds two triangles of area 1/2 each, total 1."
      }
    ],
    "labTool": "Mathematics Laboratory: integral tool"
  },
  "calculus-11": {
    "prerequisites": [
      "Integration, including ln|x| and e^x.",
      "Exponential and logarithm laws."
    ],
    "sections": [
      {
        "heading": "Equations involving rates",
        "explanation": "Many laws state how fast something changes rather than its value: a tank drains at a rate proportional to its contents, data usage grows in proportion to current users. A differential equation such as dy/dt = ky links y and its derivative. Its order is the highest derivative present. A solution is a function that satisfies the equation everywhere on an interval, verified by substitution.",
        "checkpoint": "Is y = e^(2x) a solution of y' = 2y? Check by differentiating."
      },
      {
        "heading": "Separable equations",
        "explanation": "If dy/dx can be written as a product of an x-part and a y-part, separate: gather y terms with dy on one side and x terms with dx on the other, then integrate both sides. One constant suffices. Dividing by an expression in y may discard solutions where that expression is zero, so record them separately before dividing."
      },
      {
        "heading": "Exponential growth and decay",
        "explanation": "dy/dt = ky separates to ln|y| = kt + C, giving y = A e^(kt), where A = y(0). Positive k means growth, negative k decay, and |k| sets the speed: doubling time is ln 2/k for growth. Populations, compound interest, radioactive decay and cooling towards a fixed temperature all start from this model, with assumptions stated."
      },
      {
        "heading": "Initial conditions and modelling honesty",
        "explanation": "A general solution is a family; an initial condition selects one member, exactly as C was fixed in Lesson 8. State the model's assumptions and limits: exponential growth cannot continue past resource limits, and a decay model ignores new input. Checking units and behaviour at large t is part of solving, not decoration."
      }
    ],
    "workedExamples": [
      {
        "title": "Verifying a solution",
        "prompt": "Show y = e^(2x) solves y' - 2y = 0.",
        "reasoning": [
          "Differentiate: y' = 2e^(2x).",
          "Substitute into the left side."
        ],
        "solution": "y' - 2y = 2e^(2x) - 2e^(2x) = 0 for all x, so y = e^(2x) is a solution. More generally y = A e^(2x) works for any constant A.",
        "result": "y = e^(2x) is a solution.",
        "whyItWorks": "Verification is substitution, not solving from scratch."
      },
      {
        "title": "Separating variables",
        "prompt": "Solve dy/dx = xy.",
        "reasoning": [
          "Note y = 0 is a solution before dividing.",
          "For y ≠ 0, separate: dy/y = x dx.",
          "Integrate: ln|y| = x²/2 + C."
        ],
        "solution": "Exponentiating, y = A e^(x²/2) for any constant A, which also includes y = 0 when A = 0.",
        "result": "General solution y = A e^(x²/2).",
        "whyItWorks": "The constant A absorbs the sign from the modulus."
      },
      {
        "title": "Exam trap: spot and fix",
        "prompt": "Solving dy/dx = y², a student separates to -1/y = x + C and stops. Spot and fix the omission.",
        "reasoning": [
          "Separation divided by y², assuming y ≠ 0.",
          "The constant function y = 0 also satisfies dy/dx = y²."
        ],
        "solution": "Full answer: y = -1/(x + C) for y ≠ 0, together with the separate solution y = 0.",
        "result": "Solutions: y = -1/(x + C) and y = 0.",
        "whyItWorks": "Dividing by an expression can silently delete solutions."
      }
    ],
    "guided": [
      {
        "prompt": "Data usage U grows at 8% per month proportionally, starting at 500 GB. Model U(t) after t months.",
        "hints": [
          "Write dU/dt = 0.08U.",
          "General solution is A e^(0.08t).",
          "Use U(0) = 500 to fix A."
        ],
        "solution": "U(t) = 500 e^(0.08t) GB. After 12 months, U = 500 e^0.96, about 1306 GB.",
        "explanation": "Proportional growth always produces an exponential with A = starting value."
      }
    ],
    "misconceptions": [
      "Dividing by y and losing the solution y = 0.",
      "Forgetting the constant when integrating both sides.",
      "Using exponential growth forever without stating its limits."
    ],
    "transfer": "A phone battery drains at a rate proportional to its remaining charge. Write the equation, solve it with a full-charge start, and interpret the constant.",
    "recap": [
      "A solution satisfies the equation on an interval.",
      "Separate variables, integrate both sides, one constant.",
      "dy/dt = ky gives y = A e^(kt).",
      "Initial conditions select one solution; state assumptions."
    ],
    "practice": [
      {
        "prompt": "Verify y = 3e^(-x) solves y' + y = 0.",
        "solution": "y' = -3e^(-x), so y' + y = -3e^(-x) + 3e^(-x) = 0."
      },
      {
        "prompt": "Solve dy/dx = 4x/y.",
        "solution": "Separate: y dy = 4x dx. Integrate: y²/2 = 2x² + C, so y² = 4x² + C₁."
      },
      {
        "prompt": "Solve dy/dt = 0.05y with y(0) = 1000.",
        "solution": "y = 1000 e^(0.05t)."
      },
      {
        "prompt": "A quantity decays as y = 80 e^(-0.2t). Find y(0) and the decay rate.",
        "solution": "y(0) = 80; it decays at 20% per unit time proportionally, k = -0.2."
      },
      {
        "prompt": "Solve dy/dx = 2y with y(0) = 3.",
        "solution": "y = 3e^(2x)."
      },
      {
        "prompt": "Find the doubling time for growth rate k = 0.1 per year.",
        "solution": "Solve e^(0.1t) = 2: t = ln 2/0.1, about 6.93 years."
      }
    ]
  },
  "calculus-12": {
    "prerequisites": [
      "Higher derivatives and factorials.",
      "Exponential, sine, cosine and logarithm functions."
    ],
    "sections": [
      {
        "heading": "Approximating with derivatives at a point",
        "explanation": "Near x = a, a smooth function is approximated first by its value, then better by its tangent line, then better still by adding curvature terms. The Taylor series packages this: f(x) = f(a) + f'(a)(x - a) + f''(a)(x - a)²/2! + f'''(a)(x - a)³/6 + ... Centred at a = 0 it is called a Maclaurin series. More terms help only inside the range where the series converges.",
        "checkpoint": "Why does the tangent line appear as the first two Taylor terms?"
      },
      {
        "heading": "Standard series to know",
        "explanation": "e^x = 1 + x + x²/2! + x³/3! + ... for all x. sin x = x - x³/3! + x⁵/5! - ... and cos x = 1 - x²/2! + x⁴/4! - ..., also for all x, in radians. ln(1 + x) = x - x²/2 + x³/3 - ... only for -1 < x ≤ 1, and 1/(1 - x) = 1 + x + x² + ... only for |x| < 1. The validity range is part of the formula, not a footnote."
      },
      {
        "heading": "Using approximations with error sense",
        "explanation": "For small x, few terms give high accuracy because higher powers shrink fast. e^0.1 with terms to x³ gives 1.1051667 against the true 1.1051702, an error near 3.5 × 10⁻⁶. Estimate error from the first omitted term when terms decrease steadily. State how many terms you used; an approximation without an error comment is unfinished work."
      },
      {
        "heading": "The modelling cycle",
        "explanation": "Modelling starts by naming variables, units and assumptions, then translating relationships into functions or differential equations, solving, and comparing predictions with observations. Disagreement sends you back to revise assumptions, as with exponential growth that must level off when resources run out. Calculus supplies the tools; judgement about assumptions decides whether the answer means anything."
      }
    ],
    "workedExamples": [
      {
        "title": "Maclaurin series for e^x",
        "prompt": "Write e^x up to the x³ term and approximate e^0.1.",
        "reasoning": [
          "Every derivative of e^x at 0 equals 1.",
          "Terms are xⁿ/n! for n = 0, 1, 2, 3.",
          "Substitute x = 0.1."
        ],
        "solution": "e^x ≈ 1 + x + x²/2 + x³/6. At x = 0.1: 1 + 0.1 + 0.005 + 0.0001667 = 1.1051667, close to the true 1.1051702.",
        "result": "e^0.1 ≈ 1.10517 to five decimal places.",
        "whyItWorks": "Factorials shrink later terms quickly for small x."
      },
      {
        "title": "Approximating sine",
        "prompt": "Approximate sin 0.2 using sin x ≈ x - x³/6.",
        "reasoning": [
          "x = 0.2 radians, small enough for two terms.",
          "x³ = 0.008, and 0.008/6 ≈ 0.001333."
        ],
        "solution": "sin 0.2 ≈ 0.2 - 0.001333 = 0.198667, against the true 0.198669. The next term x⁵/120 ≈ 0.0000027 explains most of the gap.",
        "result": "sin 0.2 ≈ 0.19867.",
        "whyItWorks": "Odd powers only, alternating signs: the sine pattern."
      },
      {
        "title": "Exam trap: spot and fix",
        "prompt": "A student uses ln(1 + x) = x - x²/2 + x³/3 - ... with x = 2 to find ln 3. Spot and fix the error.",
        "reasoning": [
          "That series converges only for -1 < x ≤ 1.",
          "At x = 2 the terms grow, so partial sums diverge from ln 3."
        ],
        "solution": "The method is invalid at x = 2. Use a series centred nearer the target, or ln 3 = -ln(1/3) with a valid expansion.",
        "result": "ln 3 cannot be obtained from that series at x = 2.",
        "whyItWorks": "Check the convergence range before substituting."
      }
    ],
    "guided": [
      {
        "prompt": "Approximate cos 0.1 using cos x ≈ 1 - x²/2 + x⁴/24.",
        "hints": [
          "Substitute x = 0.1.",
          "x²/2 = 0.005 and x⁴/24 is about 0.0000042.",
          "Add the terms with their signs."
        ],
        "solution": "cos 0.1 ≈ 1 - 0.005 + 0.0000042 = 0.9950042, matching the true 0.9950042 to seven places.",
        "explanation": "Even powers, alternating signs: the cosine pattern."
      }
    ],
    "misconceptions": [
      "Using a series outside its convergence range.",
      "Forgetting factorials in Taylor coefficients.",
      "Treating a model prediction as fact without checking assumptions."
    ],
    "transfer": "A shop's weekly sales grow fast then level off. Explain why a pure exponential model fails long term, what data you would collect, and how you would test a revised model.",
    "recap": [
      "Taylor terms use derivatives at the centre, divided by factorials.",
      "Know e^x, sin x, cos x, ln(1 + x) series with validity ranges.",
      "Few terms suffice for small x; estimate the error.",
      "Modelling cycles: assume, solve, compare, revise."
    ],
    "practice": [
      {
        "prompt": "Write the Maclaurin series for cos x to the x⁴ term.",
        "solution": "cos x = 1 - x²/2 + x⁴/24 - ..., valid for all x."
      },
      {
        "prompt": "Write 1/(1 - x) as a series and state validity.",
        "solution": "1 + x + x² + x³ + ..., valid for |x| < 1."
      },
      {
        "prompt": "Find the Taylor series of x² about x = 1.",
        "solution": "x² = 1 + 2(x - 1) + (x - 1)², exactly, with no further terms."
      },
      {
        "prompt": "Approximate √1.04 using (1 + x)^(1/2) ≈ 1 + x/2 - x²/8.",
        "solution": "x = 0.04: 1 + 0.02 - 0.0002 = 1.0198, close to the true 1.019804."
      },
      {
        "prompt": "Give the x³ coefficient in ln(1 + x).",
        "solution": "The series is x - x²/2 + x³/3 - ..., so the coefficient is 1/3, for -1 < x ≤ 1."
      },
      {
        "prompt": "A population doubles every 10 years from 2000. Model it and predict year 30.",
        "solution": "P(t) = 2000 · 2^(t/10); at t = 30, P = 2000 · 8 = 16000, assuming growth conditions hold."
      }
    ],
    "labTool": "Mathematics Laboratory: series plotter"
  }
};
