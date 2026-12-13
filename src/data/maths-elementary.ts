import type { AcademicLesson } from "./academic-lessons";
import type { DeepLesson } from "./deep-lessons";

export const ELEMENTARY_MATHS_LESSONS: AcademicLesson[] = [
  {
    "id": "elementary-maths-1",
    "courseId": "elementary-maths",
    "module": 1,
    "title": "Number systems and sets",
    "outcome": "Use set notation, Venn counts and binary and hexadecimal conversions accurately.",
    "minutes": 50,
    "lesson": "A set is a well-defined collection, and union, intersection and complement describe how collections overlap. The same quantity can be written in decimal, binary or hexadecimal, so place value must be read in the correct base.",
    "example": "In a class of 40, 25 take Mathematics, 18 take Computing and 10 take both, so 25+18-10=33 take at least one.",
    "task": "Survey 30 classmates about two data plans, draw the Venn diagram, and state how many use neither, showing your counting formula.",
    "questions": [
      {
        "prompt": "If n(A)=20, n(B)=15 and n(A∩B)=6, what is n(A∪B)?",
        "options": [
          "41",
          "29",
          "35",
          "11"
        ],
        "answer": 1,
        "why": "Add both sets, then subtract the overlap counted twice: 20+15-6=29."
      },
      {
        "prompt": "What is binary 1011 in decimal?",
        "options": [
          "9",
          "10",
          "11",
          "13"
        ],
        "answer": 2,
        "why": "Place values give 8+0+2+1=11."
      },
      {
        "prompt": "Which number is irrational?",
        "options": [
          "√9",
          "-3",
          "π",
          "0.121212..."
        ],
        "answer": 2,
        "why": "π cannot be written as a ratio of integers; √9=3 and the repeating decimal is rational."
      }
    ],
    "terms": [
      "Set",
      "Union",
      "Intersection",
      "Complement",
      "Rational number",
      "Hexadecimal"
    ]
  },
  {
    "id": "elementary-maths-2",
    "courseId": "elementary-maths",
    "module": 2,
    "title": "Algebraic expressions and surds",
    "outcome": "Expand, factorise and simplify expressions, surds and algebraic fractions without losing restrictions.",
    "minutes": 55,
    "lesson": "Algebra keeps structure visible: like terms combine, brackets expand by multiplying every term, and factorising reverses expansion. Surds simplify by extracting square factors, and denominators are rationalised by multiplying by a conjugate.",
    "example": "(2x-3)(x+5)=2x²+10x-3x-15=2x²+7x-15.",
    "task": "Simplify (x²-16)/(x+4), state the excluded value, and check with x=5 on both sides.",
    "questions": [
      {
        "prompt": "Expand (x-4)².",
        "options": [
          "x²-16",
          "x²-8x+16",
          "x²+8x+16",
          "x²-4x+16"
        ],
        "answer": 1,
        "why": "(x-4)(x-4)=x²-4x-4x+16=x²-8x+16."
      },
      {
        "prompt": "Simplify √50.",
        "options": [
          "25√2",
          "5√2",
          "10√5",
          "2√5"
        ],
        "answer": 1,
        "why": "√50=√(25×2)=5√2."
      },
      {
        "prompt": "Factorise x²-25.",
        "options": [
          "(x-5)²",
          "(x+5)(x-5)",
          "x(x-25)",
          "(x-25)(x+1)"
        ],
        "answer": 1,
        "why": "This is a difference of two squares: x²-5²=(x-5)(x+5)."
      }
    ],
    "terms": [
      "Coefficient",
      "Like terms",
      "Factorise",
      "Surd",
      "Conjugate",
      "Rationalise"
    ]
  },
  {
    "id": "elementary-maths-3",
    "courseId": "elementary-maths",
    "module": 3,
    "title": "Indices and logarithms",
    "outcome": "Apply index and logarithm laws to simplify expressions and solve exponential equations.",
    "minutes": 55,
    "lesson": "Indices record repeated multiplication, and a logarithm is the inverse question: which power gives this number? The laws for both come from counting factors, and they only apply to products, quotients and powers, never to sums inside a logarithm.",
    "example": "Since 2⁵=32, log₂32=5; since 10²=100, log₁₀100=2.",
    "task": "A data bundle doubles in value each month from 1 GB. Use logarithms to find when it reaches 20 GB, to two decimal places.",
    "questions": [
      {
        "prompt": "Simplify a⁷/a³ × a².",
        "options": [
          "a⁶",
          "a¹²",
          "a²",
          "a⁸"
        ],
        "answer": 0,
        "why": "Subtract then add indices: a⁷⁻³⁺²=a⁶."
      },
      {
        "prompt": "What is log₂32?",
        "options": [
          "4",
          "5",
          "6",
          "16"
        ],
        "answer": 1,
        "why": "2⁵=32, so the logarithm is 5."
      },
      {
        "prompt": "Which statement is true?",
        "options": [
          "log(a+b)=log a+log b",
          "log(ab)=log a+log b",
          "log(a/b)=log a/log b",
          "log(a²)=(log a)²"
        ],
        "answer": 1,
        "why": "Logarithms turn multiplication into addition; the other forms are false."
      }
    ],
    "terms": [
      "Index",
      "Base",
      "Logarithm",
      "Change of base",
      "Exponential equation"
    ]
  },
  {
    "id": "elementary-maths-4",
    "courseId": "elementary-maths",
    "module": 4,
    "title": "Quadratic equations and inequalities",
    "outcome": "Solve quadratics by factorising, formula and completing the square, and solve quadratic inequalities with sign reasoning.",
    "minutes": 60,
    "lesson": "A quadratic ax²+bx+c=0 has at most two real roots, decided by the discriminant b²-4ac. Factorising is fastest when it works, the formula always works, and inequalities need sign analysis rather than a single answer.",
    "example": "x²-5x+6=(x-2)(x-3), so x²-5x+6=0 gives x=2 or x=3.",
    "task": "A rectangular hostel plot has length 3 m more than its width and area 40 m². Find its dimensions and explain the rejected root.",
    "questions": [
      {
        "prompt": "What are the roots of x²+6x+8=0?",
        "options": [
          "2 and 4",
          "-2 and -4",
          "-2 and 4",
          "1 and 8"
        ],
        "answer": 1,
        "why": "x²+6x+8=(x+2)(x+4), so x=-2 or x=-4."
      },
      {
        "prompt": "For x²+2x+5=0, the discriminant is:",
        "options": [
          "24",
          "-16",
          "16",
          "-24"
        ],
        "answer": 1,
        "why": "b²-4ac=4-20=-16, so there are no real roots."
      },
      {
        "prompt": "Solve x²<9.",
        "options": [
          "x<3",
          "-3<x<3",
          "x<-3 or x>3",
          "x<±3"
        ],
        "answer": 1,
        "why": "x²<9 exactly when x lies between -3 and 3."
      }
    ],
    "terms": [
      "Quadratic",
      "Root",
      "Discriminant",
      "Completing the square",
      "Vertex",
      "Inequality"
    ]
  },
  {
    "id": "elementary-maths-5",
    "courseId": "elementary-maths",
    "module": 5,
    "title": "Polynomials, remainder theorem and partial fractions",
    "outcome": "Divide polynomials, test factors with the remainder theorem and split rational expressions into partial fractions.",
    "minutes": 60,
    "lesson": "A polynomial is a sum of powers of x with constant coefficients. Dividing by (x-a) leaves remainder f(a), which tests factors quickly, and partial fractions reverse adding fractions with linear denominators.",
    "example": "For f(x)=x²-3x+2, f(1)=0, so (x-1) is a factor and f(x)=(x-1)(x-2).",
    "task": "Split (3x+1)/((x-1)(x+2)) into partial fractions and verify by recombining over a common denominator.",
    "questions": [
      {
        "prompt": "The remainder when x³+2x²-x+3 is divided by (x+1) is:",
        "options": [
          "3",
          "5",
          "-5",
          "1"
        ],
        "answer": 1,
        "why": "Remainder is f(-1)=-1+2+1+3=5."
      },
      {
        "prompt": "If f(2)=0, then a factor of f(x) is:",
        "options": [
          "(x+2)",
          "(x-2)",
          "2x",
          "(2-x²)"
        ],
        "answer": 1,
        "why": "The factor theorem: f(a)=0 exactly when (x-a) is a factor."
      },
      {
        "prompt": "In 3/(x(x+3))=A/x+B/(x+3), A equals:",
        "options": [
          "3",
          "1",
          "-1",
          "0"
        ],
        "answer": 1,
        "why": "Setting x=0 in 3=A(x+3)+Bx gives 3=3A, so A=1."
      }
    ],
    "terms": [
      "Polynomial",
      "Degree",
      "Remainder theorem",
      "Factor theorem",
      "Partial fractions"
    ]
  },
  {
    "id": "elementary-maths-6",
    "courseId": "elementary-maths",
    "module": 6,
    "title": "Functions and graphs",
    "outcome": "Evaluate, compose and invert functions, state domains, and read graph transformations.",
    "minutes": 55,
    "lesson": "A function assigns exactly one output to each allowed input. Domain restrictions come from denominators and square roots, composition applies functions in order, and an inverse undoes the original mapping.",
    "example": "For f(x)=2x²-3, f(-2)=2×4-3=5, and f(2) is also 5.",
    "task": "A taxi charges ₦400 plus ₦200 per kilometre. Model the fare as a function, invert it, and find the distance for ₦2,000.",
    "questions": [
      {
        "prompt": "The domain of √(x-4) is:",
        "options": [
          "x≥4",
          "x>4",
          "all real x",
          "x≤4"
        ],
        "answer": 0,
        "why": "The quantity under a square root must be nonnegative: x-4≥0."
      },
      {
        "prompt": "If f(x)=x+4 and g(x)=2x, then f(g(3)) is:",
        "options": [
          "10",
          "14",
          "11",
          "24"
        ],
        "answer": 0,
        "why": "g(3)=6, then f(6)=10."
      },
      {
        "prompt": "The vertex of y=(x-3)²+2 is:",
        "options": [
          "(-3,2)",
          "(3,2)",
          "(3,-2)",
          "(0,2)"
        ],
        "answer": 1,
        "why": "The square is smallest, 0, at x=3, giving y=2."
      }
    ],
    "terms": [
      "Function",
      "Domain",
      "Range",
      "Composite function",
      "Inverse function",
      "Vertex"
    ]
  },
  {
    "id": "elementary-maths-7",
    "courseId": "elementary-maths",
    "module": 7,
    "title": "Coordinate geometry",
    "outcome": "Compute distances, midpoints and gradients, write line equations and recognise circle equations.",
    "minutes": 55,
    "lesson": "Coordinates turn geometry into arithmetic: distance uses Pythagoras, gradient measures steepness, and every line or circle has an equation whose constants carry geometric meaning.",
    "example": "The distance from (0,0) to (6,8) is √(36+64)=10, a scaled 3-4-5 triangle.",
    "task": "On a campus map, find the midpoint between hostel and lecture hall coordinates, then the equation of the straight path between them.",
    "questions": [
      {
        "prompt": "The midpoint of (-2,5) and (4,-1) is:",
        "options": [
          "(1,2)",
          "(2,2)",
          "(1,3)",
          "(-1,2)"
        ],
        "answer": 0,
        "why": "Average the coordinates: ((-2+4)/2,(5-1)/2)=(1,2)."
      },
      {
        "prompt": "A line perpendicular to y=-3x+2 has gradient:",
        "options": [
          "-3",
          "3",
          "1/3",
          "-1/3"
        ],
        "answer": 2,
        "why": "Perpendicular gradients multiply to -1: -3×(1/3)=-1."
      },
      {
        "prompt": "The circle (x+1)²+(y-3)²=16 has centre and radius:",
        "options": [
          "(1,-3), 16",
          "(-1,3), 4",
          "(-1,3), 16",
          "(1,3), 4"
        ],
        "answer": 1,
        "why": "Compare (x-a)²+(y-b)²=r²: centre (-1,3), radius √16=4."
      }
    ],
    "terms": [
      "Gradient",
      "Midpoint",
      "Perpendicular",
      "Intercept",
      "Centre",
      "Radius"
    ]
  },
  {
    "id": "elementary-maths-8",
    "courseId": "elementary-maths",
    "module": 8,
    "title": "Trigonometric ratios and solving triangles",
    "outcome": "Use sine, cosine and tangent in right triangles, and the sine and cosine rules in general triangles.",
    "minutes": 60,
    "lesson": "Trigonometry links angles to side ratios. Right triangles use SOHCAHTOA, while any triangle can be solved with the sine rule, cosine rule and the area formula (1/2)ab sin C.",
    "example": "In a 5-12-13 triangle, sin of the angle opposite 5 is 5/13 and cos is 12/13.",
    "task": "A ladder leans on a hostel wall. Measure its length and angle, then compute how high it reaches and how far its foot sits from the wall.",
    "questions": [
      {
        "prompt": "sin60°×cos30° equals:",
        "options": [
          "1/2",
          "3/4",
          "√3/2",
          "1"
        ],
        "answer": 1,
        "why": "Both factors equal √3/2, and (√3/2)²=3/4."
      },
      {
        "prompt": "In a right triangle with hypotenuse 20 and angle 35°, the opposite side is:",
        "options": [
          "20cos35°",
          "20sin35°",
          "20tan35°",
          "20/sin35°"
        ],
        "answer": 1,
        "why": "sin35°=opposite/20, so opposite=20sin35°≈11.47."
      },
      {
        "prompt": "The area of a triangle with sides 8 and 5 and included angle 30° is:",
        "options": [
          "20",
          "10",
          "40",
          "5"
        ],
        "answer": 1,
        "why": "Area=(1/2)×8×5×sin30°=20×(1/2)=10 square units."
      }
    ],
    "terms": [
      "Hypotenuse",
      "Opposite",
      "Adjacent",
      "Sine rule",
      "Cosine rule",
      "Angle of elevation"
    ]
  },
  {
    "id": "elementary-maths-9",
    "courseId": "elementary-maths",
    "module": 9,
    "title": "Trigonometric identities and equations",
    "outcome": "Prove identities with the Pythagorean and double-angle formulas and solve trig equations over a stated range.",
    "minutes": 60,
    "lesson": "Identities hold for every angle and let one ratio be rewritten in terms of others. Solving trig equations means finding all angles in the range, usually two per cycle, not just the calculator value.",
    "example": "Since sin²θ+cos²θ=1, if sinθ=3/5 for acute θ then cosθ=4/5.",
    "task": "Solve 2cos²x-1=0 for 0°≤x<360°, listing every solution and explaining the pattern.",
    "questions": [
      {
        "prompt": "1+tan²θ equals:",
        "options": [
          "sec²θ",
          "cosec²θ",
          "sin²θ",
          "1"
        ],
        "answer": 0,
        "why": "Divide sin²θ+cos²θ=1 by cos²θ to get tan²θ+1=sec²θ."
      },
      {
        "prompt": "How many solutions has sinx=1/2 for 0°≤x<360°?",
        "options": [
          "1",
          "2",
          "3",
          "4"
        ],
        "answer": 1,
        "why": "Sine is 1/2 at 30° and at 180-30=150°."
      },
      {
        "prompt": "The period of y=sin2x is:",
        "options": [
          "360°",
          "180°",
          "90°",
          "720°"
        ],
        "answer": 1,
        "why": "Doubling the angle halves the period: 360/2=180°."
      }
    ],
    "terms": [
      "Identity",
      "Reciprocal ratio",
      "Double angle",
      "Period",
      "General solution"
    ]
  },
  {
    "id": "elementary-maths-10",
    "courseId": "elementary-maths",
    "module": 10,
    "title": "Sequences and series",
    "outcome": "Model arithmetic and geometric patterns, compute nth terms and sums, and judge when an infinite sum exists.",
    "minutes": 55,
    "lesson": "Arithmetic sequences add a constant difference; geometric sequences multiply by a constant ratio. Recognising which pattern fits decides the nth-term and sum formulas, and infinite geometric sums need a ratio between -1 and 1.",
    "example": "Saving ₦2,000, ₦2,500, ₦3,000 monthly is arithmetic with difference ₦500.",
    "task": "A student saves ₦5,000 in month 1, increasing by ₦500 monthly. Find the total saved after 12 months.",
    "questions": [
      {
        "prompt": "The 15th term of 7,5,3,... is:",
        "options": [
          "-21",
          "-23",
          "21",
          "-19"
        ],
        "answer": 0,
        "why": "a=7, d=-2, so term 15 is 7+14×(-2)=-21."
      },
      {
        "prompt": "The sum 1+2+...+100 is:",
        "options": [
          "5000",
          "5050",
          "10000",
          "4950"
        ],
        "answer": 1,
        "why": "Pairing gives 50 pairs of 101, so 5050."
      },
      {
        "prompt": "An infinite geometric series converges when:",
        "options": [
          "r>1",
          "r=1",
          "|r|<1",
          "r<0"
        ],
        "answer": 2,
        "why": "Terms must shrink to zero, which needs |r|<1."
      }
    ],
    "terms": [
      "Arithmetic progression",
      "Common difference",
      "Geometric progression",
      "Common ratio",
      "Series",
      "Convergence"
    ]
  },
  {
    "id": "elementary-maths-11",
    "courseId": "elementary-maths",
    "module": 11,
    "title": "Binomial theorem",
    "outcome": "Expand powers with binomial coefficients, extract single terms and approximate with small increments.",
    "minutes": 55,
    "lesson": "The binomial theorem expands (a+b)ⁿ using coefficients C(n,r) that count ways to choose which brackets supply the b. The general term finds one term without full expansion, and the first terms approximate powers near 1.",
    "example": "(x+2)⁴=x⁴+8x³+24x²+32x+16, with coefficients 1, 4, 6, 4, 1 times powers of 2.",
    "task": "Use the binomial expansion to estimate 1.02⁵ to three decimal places and compare with the exact value.",
    "questions": [
      {
        "prompt": "C(7,2) equals:",
        "options": [
          "14",
          "21",
          "42",
          "35"
        ],
        "answer": 1,
        "why": "C(7,2)=(7×6)/(2×1)=21."
      },
      {
        "prompt": "The coefficient of x² in (1+3x)⁶ is:",
        "options": [
          "15",
          "45",
          "135",
          "90"
        ],
        "answer": 2,
        "why": "C(6,2)=15 and (3x)² contributes 9x², so 15×9=135."
      },
      {
        "prompt": "The expansion of (1+x)ⁿ for non-integer n is valid when:",
        "options": [
          "all x",
          "|x|<1",
          "x>1",
          "x=1 only"
        ],
        "answer": 1,
        "why": "Infinite binomial series converge for |x|<1."
      }
    ],
    "terms": [
      "Binomial coefficient",
      "General term",
      "Pascal triangle",
      "Approximation",
      "Convergence"
    ]
  },
  {
    "id": "elementary-maths-12",
    "courseId": "elementary-maths",
    "module": 12,
    "title": "Complex numbers and applied problems",
    "outcome": "Add, multiply and divide complex numbers, use conjugates and modulus, and solve quadratics with complex roots.",
    "minutes": 60,
    "lesson": "Complex numbers extend the reals with i, where i²=-1, so every quadratic has solutions. A complex number a+bi has a conjugate a-bi and modulus √(a²+b²), and division works by multiplying by the conjugate.",
    "example": "(3+2i)(1-4i)=3-12i+2i-8i²=11-10i, since i²=-1.",
    "task": "Two alternating voltages are 3+4i and 5-2i. Add them and find the magnitude of the result.",
    "questions": [
      {
        "prompt": "The modulus of 6-8i is:",
        "options": [
          "14",
          "10",
          "√28",
          "2"
        ],
        "answer": 1,
        "why": "√(6²+8²)=√100=10."
      },
      {
        "prompt": "i²³ equals:",
        "options": [
          "i",
          "-i",
          "1",
          "-1"
        ],
        "answer": 1,
        "why": "Powers cycle every 4; 23 leaves remainder 3, and i³=-i."
      },
      {
        "prompt": "The conjugate of 2-5i is:",
        "options": [
          "-2+5i",
          "2+5i",
          "-2-5i",
          "5-2i"
        ],
        "answer": 1,
        "why": "Conjugation flips only the sign of the imaginary part."
      }
    ],
    "terms": [
      "Imaginary unit",
      "Conjugate",
      "Modulus",
      "Argument",
      "Complex root"
    ]
  }
];

export const ELEMENTARY_MATHS_DEEP: Record<string, DeepLesson> = {
  "elementary-maths-1": {
    "prerequisites": [
      "Whole-number addition, subtraction and multiplication.",
      "Reading place value in ordinary decimal numbers."
    ],
    "sections": [
      {
        "heading": "Start with overlapping lists",
        "explanation": "A hostel warden lists 40 students: 25 take Mathematics, 18 take Computing and 10 take both. Adding 25+18 counts the 10 twice, so only 33 take at least one subject and 7 take neither. A set is a well-defined collection written with braces, such as A={2,3,5}. Membership is written 3∈A, and n(A) means the number of elements in A. A Venn diagram is not decoration: label each region with its own count and check the regions sum to n(ξ) before answering.",
        "checkpoint": "Why can n(A)+n(B) exceed the size of the whole class?"
      },
      {
        "heading": "Union, intersection and complement",
        "explanation": "The universal set ξ contains everything under discussion. A∪B, the union, contains elements in A or B or both. A∩B, the intersection, contains elements in both. A' , the complement, contains elements of ξ outside A, and A\\B contains elements in A but not B. Counting gives n(A∪B)=n(A)+n(B)-n(A∩B), because the overlap was counted twice. Subset notation A⊂B means every element of A is in B; the empty set ∅ is a subset of every set.",
        "checkpoint": "If A={1,2} and ξ={1,2,3}, what is A' ?"
      },
      {
        "heading": "Number systems inside the reals",
        "explanation": "Natural numbers N={1,2,3,...} sit inside integers Z={...,-1,0,1,...}, which sit inside rational numbers Q, ratios p/q with q≠0. Irrational numbers such as √2 and π are real but not rational, and together rationals and irrationals form R. Terminating or repeating decimals are rational; non-repeating, non-terminating decimals are irrational. Note √9=3, so a root sign alone does not prove irrationality. Between any two rationals there is another rational, yet irrationals still fill gaps such as √2 on the line.",
        "checkpoint": "Is 22/7 rational, and is it equal to π?"
      },
      {
        "heading": "Binary and hexadecimal place value",
        "explanation": "Computers store bits, so binary uses base 2 with digits 0 and 1, and hexadecimal uses base 16 with digits 0 to 9 then A to F for 10 to 15. Read each digit times its power of the base. To convert decimal to binary, repeatedly divide by 2 and read remainders upward. Group binary digits in fours from the right to get hexadecimal. Hexadecimal suits computing because one digit stores exactly four bits, so a byte is two hex digits.",
        "checkpoint": "Write binary 1111 in hexadecimal."
      }
    ],
    "workedExamples": [
      {
        "title": "Count a Venn diagram",
        "prompt": "Of 40 students, 25 take Mathematics, 18 take Computing and 10 take both. How many take neither?",
        "reasoning": [
          "Both: 10.",
          "Mathematics only: 25-10=15. Computing only: 18-10=8.",
          "At least one: 15+8+10=33."
        ],
        "solution": "Neither=40-33=7. The formula check is n(A∪B)=25+18-10=33.",
        "result": "7 students take neither subject.",
        "whyItWorks": "Splitting the diagram into non-overlapping regions stops double counting."
      },
      {
        "title": "Convert 45 to binary and hexadecimal",
        "prompt": "Write decimal 45 in base 2 and base 16.",
        "reasoning": [
          "45=32+8+4+1.",
          "Powers present: 2⁵, 2³, 2², 2⁰; missing 2⁴ and 2¹.",
          "Group binary in fours: 0010 1101."
        ],
        "solution": "45=101101₂. Grouping gives 0010=2 and 1101=D, so 45=2D₁₆. Check: 2×16+13=45.",
        "result": "45=101101₂=2D₁₆.",
        "whyItWorks": "Each digit records how many of that power of the base are present."
      },
      {
        "title": "Exam trap: adding overlapping groups",
        "prompt": "A student writes n(A∪B)=25+18=43 for the class of 40 above. Spot and fix the mistake.",
        "reasoning": [
          "43 exceeds the universal set of 40, so it cannot be right.",
          "The 10 students taking both were counted in each total.",
          "Subtract the overlap once."
        ],
        "solution": "n(A∪B)=25+18-10=33, leaving 40-33=7 in neither set.",
        "result": "The corrected count is 33, not 43.",
        "whyItWorks": "Inclusion-exclusion removes exactly the duplicate count."
      }
    ],
    "guided": [
      {
        "prompt": "Let A={2,3,5,7,11} and B={3,6,9,12}. Find A∪B, A∩B and A\\B.",
        "hints": [
          "Union collects every element once.",
          "Intersection keeps only shared elements.",
          "A\\B deletes from A anything also in B."
        ],
        "solution": "A∪B={2,3,5,6,7,9,11,12}; A∩B={3}; A\\B={2,5,7,11}.",
        "explanation": "Writing each set in increasing order makes missing or duplicated elements easy to spot."
      }
    ],
    "misconceptions": [
      "A∪B does not mean add the sizes; shared elements appear once.",
      "0.999... is not slightly below 1; it equals 1.",
      "Hexadecimal digits A to F are single digits worth 10 to 15, not letters to ignore."
    ],
    "transfer": "A shop records 60 customers: 38 paid by transfer, 27 paid cash and 14 did both. Find how many paid by neither method, then convert 60 to binary and check your answer by place value.",
    "recap": [
      "n(A∪B)=n(A)+n(B)-n(A∩B).",
      "N⊂Z⊂Q⊂R, and irrationals complete the reals.",
      "Binary place values are powers of 2.",
      "Four binary digits make one hexadecimal digit."
    ],
    "practice": [
      {
        "prompt": "List the integers x with -2≤x<3.",
        "solution": "The integers from -2 up to but not including 3 are -2,-1,0,1,2."
      },
      {
        "prompt": "If A={1,2,3,4} and B={3,4,5}, find A∪B and A∩B.",
        "solution": "A∪B={1,2,3,4,5}, collecting each element once. A∩B={3,4}, the shared elements."
      },
      {
        "prompt": "Of 50 students, 30 use hostel Wi-Fi, 22 buy data and 12 do both. How many do neither?",
        "solution": "At least one: 30+22-12=40. Neither: 50-40=10 students."
      },
      {
        "prompt": "Convert binary 110101 to decimal.",
        "solution": "Place values: 32+16+0+4+0+1=53."
      },
      {
        "prompt": "Convert hexadecimal 3F to decimal, and decimal 200 to hexadecimal.",
        "solution": "3F=3×16+15=63. Also 200=12×16+8, and 12 is C, so 200=C8₁₆."
      },
      {
        "prompt": "Classify √9, -3, 2/7, π and 0.121212... as rational or irrational.",
        "solution": "√9=3, -3, 2/7 and the repeating decimal are rational. Only π is irrational."
      }
    ],
    "labTool": "Base converter in the Mathematics Laboratory"
  },
  "elementary-maths-2": {
    "prerequisites": [
      "Signed-number arithmetic and squares of small integers.",
      "The distributive law a(b+c)=ab+ac."
    ],
    "sections": [
      {
        "heading": "Why symbols help a shopkeeper",
        "explanation": "A trader sells notebooks at ₦x each and pens at ₦y each. Three notebooks and two pens cost 3x+2y, and buying the same again gives 6x+4y. A term is one part of an expression, its coefficient is the number in front, and like terms have identical letter parts, so 5a+3a=8a but 5a+3b stays as it is. Constants are terms with no letters. Substitution checks algebra: putting x=1 into (2x-3)(x+5) gives -6, matching 2+7-15. Examiners award method marks for visible steps, so write the split of the middle term, the grouping, and the final factors on separate lines rather than jumping to the answer.",
        "checkpoint": "Which of 4xy, -xy and 4x are like terms?"
      },
      {
        "heading": "Expanding brackets carefully",
        "explanation": "Multiply every term in the first bracket by every term in the second. For (2x-3)(x+5), the products are 2x², 10x, -3x and -15, giving 2x²+7x-15. Two patterns save time: (a+b)²=a²+2ab+b² and (a-b)(a+b)=a²-b². The middle term 2ab is real; (a+b)² is never just a²+b² unless ab=0. A negative sign before a bracket flips every term inside: -(x-4)=-x+4, a frequent source of lost marks. A final substitution with a simple value, often x=0 or x=1, verifies an expansion or factorisation in seconds and is worth doing before moving on. Keep brackets until the expansion is finished; removing them early is how signs get lost, especially when a minus sign stands in front of the whole bracket.",
        "checkpoint": "Expand 3(x-2)-2(x+5) and simplify."
      },
      {
        "heading": "Factorising is expansion in reverse",
        "explanation": "First take out any common factor, as in 6x²+9x=3x(2x+3). Then look for a difference of squares, x²-25=(x-5)(x+5), or a trinomial: for x²-5x-14 find two numbers multiplying to -14 and adding to -5, namely -7 and 2, giving (x-7)(x+2). Always expand your factors mentally to check. When factorising, check for a common factor first even inside a trinomial, since 2x²-8=2(x-2)(x+2). Factorising fully means no factor can be broken down further over the integers, so check each bracket again before declaring the work complete.",
        "checkpoint": "Factorise 2x²-8 completely."
      },
      {
        "heading": "Surds and algebraic fractions",
        "explanation": "A surd such as √72 simplifies by extracting the largest square factor: √72=√(36×2)=6√2. Rationalising removes roots from a denominator: 6/√3=6√3/3=2√3, and for two terms multiply top and bottom by the conjugate, so 1/(2+√3)=2-√3. In algebraic fractions, factorise then cancel common factors, recording excluded values, since (x²-9)/(x-3)=x+3 only when x≠3. Leave surds exact unless asked for decimals; 2√3 is exact while 3.46 is only an approximation.",
        "checkpoint": "Rationalise 1/√5."
      }
    ],
    "workedExamples": [
      {
        "title": "Expand two brackets",
        "prompt": "Expand and simplify (2x-3)(x+5).",
        "reasoning": [
          "First terms: 2x×x=2x². Outer: 2x×5=10x.",
          "Inner: -3×x=-3x. Last: -3×5=-15.",
          "Combine like terms: 10x-3x=7x."
        ],
        "solution": "(2x-3)(x+5)=2x²+10x-3x-15=2x²+7x-15.",
        "result": "The expansion is 2x²+7x-15.",
        "whyItWorks": "Distribution multiplies every pair exactly once."
      },
      {
        "title": "Factorise a harder trinomial",
        "prompt": "Factorise 6x²-13x+6.",
        "reasoning": [
          "Split -13x into parts whose coefficients multiply to 6×6=36.",
          "-9 and -4 multiply to 36 and add to -13.",
          "Group: 3x(2x-3)-2(2x-3)."
        ],
        "solution": "6x²-9x-4x+6=3x(2x-3)-2(2x-3)=(3x-2)(2x-3). Check by expanding: 6x²-9x-4x+6.",
        "result": "6x²-13x+6=(3x-2)(2x-3).",
        "whyItWorks": "Grouping works because both pairs share the bracket (2x-3)."
      },
      {
        "title": "Exam trap: roots do not split over addition",
        "prompt": "A student writes √(9+16)=√9+√16=3+4=7. Spot and fix the mistake.",
        "reasoning": [
          "Add inside the root first: 9+16=25.",
          "√25=5, not 7.",
          "Squaring 7 gives 49, not 25, confirming the error."
        ],
        "solution": "√(9+16)=√25=5. Roots split over multiplication, √(ab)=√a√b, but not over addition.",
        "result": "The correct value is 5.",
        "whyItWorks": "A quick square check exposes impossible root answers."
      }
    ],
    "guided": [
      {
        "prompt": "Simplify (x²-9)/(x-3) and state where it is undefined.",
        "hints": [
          "Factorise the numerator as a difference of squares.",
          "Cancel the common factor (x-3).",
          "The original denominator cannot be zero."
        ],
        "solution": "(x²-9)/(x-3)=(x-3)(x+3)/(x-3)=x+3, valid for x≠3.",
        "explanation": "Cancelling simplifies the value but never removes the original restriction x≠3."
      }
    ],
    "misconceptions": [
      "(a+b)²=a²+b² forgets the middle term 2ab.",
      "Cancelling in a fraction means cancelling factors, not terms: (x+3)/3 is not x.",
      "√(a+b) is not √a+√b."
    ],
    "transfer": "A rectangle has sides (x+4) cm and (x-1) cm. Write its area expanded, then find x if the area is 50 cm² and lengths must be positive. Check by substitution.",
    "recap": [
      "Combine only like terms.",
      "Expand every pair of terms; factorising reverses this.",
      "Extract square factors to simplify surds.",
      "Multiply by the conjugate to rationalise, and record excluded values."
    ],
    "practice": [
      {
        "prompt": "Simplify 5a-2b+3a+7b.",
        "solution": "Group like terms: (5a+3a)+(-2b+7b)=8a+5b."
      },
      {
        "prompt": "Expand (x-4)².",
        "solution": "(x-4)(x-4)=x²-4x-4x+16=x²-8x+16."
      },
      {
        "prompt": "Factorise x²-5x-14.",
        "solution": "Two numbers multiply to -14 and add to -5: -7 and 2. So x²-5x-14=(x-7)(x+2)."
      },
      {
        "prompt": "Simplify √72.",
        "solution": "√72=√(36×2)=√36×√2=6√2."
      },
      {
        "prompt": "Rationalise 6/√3 and 1/(2+√3).",
        "solution": "6/√3=(6√3)/(√3√3)=6√3/3=2√3. Also 1/(2+√3)=(2-√3)/((2+√3)(2-√3))=(2-√3)/(4-3)=2-√3."
      },
      {
        "prompt": "Simplify 1/x+1/(x+1) as a single fraction.",
        "solution": "Common denominator x(x+1): ((x+1)+x)/(x(x+1))=(2x+1)/(x(x+1)), for x≠0,-1."
      }
    ],
    "labTool": "Expression simplifier in the Mathematics Laboratory"
  },
  "elementary-maths-3": {
    "prerequisites": [
      "Powers such as 2³=8 and square roots.",
      "Solving simple linear equations."
    ],
    "sections": [
      {
        "heading": "Growth that multiplies",
        "explanation": "A savings group doubles its fund each year: ₦5,000, then ₦10,000, ₦20,000, ₦40,000. After n years it holds 5000×2ⁿ naira. In aⁿ, a is the base and n the index or exponent. Indices compress repeated multiplication, which is why multiplying powers of the same base adds indices: aᵐ×aⁿ=aᵐ⁺ⁿ, and dividing subtracts them. Bases in index laws must match before indices combine; 2³×3³=(2×3)³=216 uses the product rule instead. Logarithms also measure scales that span huge ranges, such as sound intensity and earthquake strength, where each unit multiplies the quantity by a fixed factor.",
        "checkpoint": "Write 3×3×3×3×3 in index form."
      },
      {
        "heading": "Zero, negative and fractional indices",
        "explanation": "The laws force special values. Since aⁿ/aⁿ=1, we define a⁰=1 for a≠0. Since a⁻ⁿ×aⁿ=a⁰=1, a⁻ⁿ=1/aⁿ. Fractional indices are roots: a¹ᐟ²=√a and a²ᐟ³=(∛a)², so 27²ᐟ³=(∛27)²=3²=9. Also (aᵐ)ⁿ=aᵐⁿ, and a power of a product spreads: (ab)ⁿ=aⁿbⁿ. Fractional indices need care with negatives: (-8)¹ᐟ³=-2 is real, but √-4 is not a real number. In computing, log₂ counts doublings: a list of 1024 items needs 10 halvings to reduce to one, which is why binary search takes about log₂n steps. A useful habit is writing the base explicitly at every step, since most index errors come from silently switching bases or adding indices across different bases.",
        "checkpoint": "Simplify (3²)³ as a single power."
      },
      {
        "heading": "Logarithms undo powers",
        "explanation": "log_b(y)=x means bˣ=y, with b>0, b≠1 and y>0. So log₂32=5 because 2⁵=32, and log₁₀1000=3. Unmarked log usually means base 10 in school work, and ln means base e. Because indices add when multiplying, log(ab)=log a+log b, log(a/b)=log a-log b and log(aⁿ)=n log a. Logarithm inputs must be positive, so solutions that make an input zero or negative are rejected. When solving log equations, combine logs first, convert to index form, solve the resulting algebra, then reject any root making an original input non-positive. Calculator log keys assume base 10 or base e, so change of base is the bridge to every other base an exam may choose.",
        "checkpoint": "Evaluate 16³ᐟ⁴."
      },
      {
        "heading": "Solving exponential equations",
        "explanation": "If bases can be made equal, equate indices: 3ˣ⁻¹=27=3³ gives x-1=3, so x=4. Otherwise take logarithms of both sides and use change of base, log_b(y)=log y/log b. For 2ˣ=20, x=log20/log2≈4.32 to two decimal places. Always check the answer roughly: 2⁴=16 and 2⁵=32, so 4.32 is plausible. Estimate before calculating: 2⁷=128 and 2⁸=256 bracket any answer for 2ˣ=200 between 7 and 8.",
        "checkpoint": "Solve 5ˣ=1."
      }
    ],
    "workedExamples": [
      {
        "title": "Simplify with index laws",
        "prompt": "Simplify (2³×2⁵)/2⁴.",
        "reasoning": [
          "Multiplying adds indices: 2³⁺⁵=2⁸.",
          "Dividing subtracts: 2⁸⁻⁴=2⁴.",
          "Evaluate: 2⁴=16."
        ],
        "solution": "(2³×2⁵)/2⁴=2³⁺⁵⁻⁴=2⁴=16.",
        "result": "The value is 16.",
        "whyItWorks": "Counting factors of 2 gives 3+5-4=4 net factors."
      },
      {
        "title": "Solve by matching bases",
        "prompt": "Solve 3ˣ⁻¹=27.",
        "reasoning": [
          "Write 27 as a power of 3: 27=3³.",
          "Equal bases mean equal indices: x-1=3.",
          "Add 1 to both sides."
        ],
        "solution": "3ˣ⁻¹=3³, so x-1=3 and x=4. Check: 3³=27.",
        "result": "x=4.",
        "whyItWorks": "A power function takes each positive value once, so indices must match."
      },
      {
        "title": "Exam trap: log of a sum",
        "prompt": "A student writes log₁₀(90+10)=log₁₀90+log₁₀10. Spot and fix the mistake.",
        "reasoning": [
          "Left side: log₁₀100=2.",
          "Right side: log₁₀90+1≈1.95+1=2.95.",
          "The two sides differ, so the rule is false."
        ],
        "solution": "log₁₀(90+10)=log₁₀100=2. The addition law is log(ab)=log a+log b, for a product inside.",
        "result": "The correct value is 2.",
        "whyItWorks": "Logarithms convert multiplication to addition, not addition to addition."
      }
    ],
    "guided": [
      {
        "prompt": "Solve 2ˣ=20, giving x to two decimal places.",
        "hints": [
          "20 is not a whole power of 2, so take logs of both sides.",
          "Use log(2ˣ)=x log2.",
          "Divide by log2."
        ],
        "solution": "x log2=log20, so x=log20/log2≈4.32 (two decimal places). Check: 2⁴·³²≈20.",
        "explanation": "Change of base turns an unreachable exponent into a calculator division."
      }
    ],
    "misconceptions": [
      "a⁰=0 is wrong; a⁰=1 for a≠0.",
      "log(a+b) does not split into log a+log b.",
      "A negative index means reciprocal, not a negative answer: 2⁻³=1/8."
    ],
    "transfer": "A phone battery charge halves every 6 hours from 100%. Write the charge after t hours, then use logarithms to find when it falls to 10%, to the nearest hour.",
    "recap": [
      "Multiply powers: add indices. Divide: subtract. Power of power: multiply.",
      "a⁰=1, a⁻ⁿ=1/aⁿ, a¹ᐟⁿ is the nth root.",
      "log_b(y)=x means bˣ=y.",
      "Change of base: log_b(y)=log y/log b."
    ],
    "practice": [
      {
        "prompt": "Evaluate 5⁰+5⁻¹.",
        "solution": "5⁰=1 and 5⁻¹=1/5, so the sum is 1+1/5=6/5=1.2."
      },
      {
        "prompt": "Simplify a⁷/a³ × a².",
        "solution": "a⁷/a³=a⁴, then a⁴×a²=a⁶."
      },
      {
        "prompt": "Evaluate 27²ᐟ³.",
        "solution": "27²ᐟ³=(∛27)²=3²=9."
      },
      {
        "prompt": "Evaluate log₂32 and log₁₀1000.",
        "solution": "2⁵=32 so log₂32=5. 10³=1000 so log₁₀1000=3."
      },
      {
        "prompt": "Simplify log₁₀5+log₁₀20.",
        "solution": "log₁₀5+log₁₀20=log₁₀(5×20)=log₁₀100=2."
      },
      {
        "prompt": "Solve log₂x+log₂(x-2)=3.",
        "solution": "Combine: log₂(x(x-2))=3, so x(x-2)=8, giving x²-2x-8=0=(x-4)(x+2). Reject x=-2 since logs need positive inputs, so x=4."
      }
    ],
    "labTool": "Logarithm explorer in the Mathematics Laboratory"
  },
  "elementary-maths-4": {
    "prerequisites": [
      "Factorising trinomials and expanding brackets.",
      "Square roots and signed numbers."
    ],
    "sections": [
      {
        "heading": "A plot of land gives a quadratic",
        "explanation": "A rectangular plot is 3 m longer than it is wide and has area 40 m². If the width is x, then x(x+3)=40, so x²+3x-40=0. A quadratic equation has form ax²+bx+c=0 with a≠0. Its solutions are called roots. Here (x+8)(x-5)=0 gives x=5 or x=-8, and only x=5 m makes sense as a width. Sketching the parabola y=x²+3x-40 shows roots at x=-8 and x=5, with the vertex midway at x=-1.5.",
        "checkpoint": "Why must a width reject the root x=-8?"
      },
      {
        "heading": "Three solving methods",
        "explanation": "Factorise when possible: if (x-p)(x-q)=0 then x=p or x=q, because a product is zero only when a factor is zero. Otherwise use the formula x=(-b±√(b²-4ac))/(2a). Completing the square rewrites x²+6x+5 as (x+3)²-4, which also reveals the graph vertex (-3,-4). Choose factorising first, formula when factors are not obvious. The formula needs a, b, c read with their signs; for 2x²-5x-3, b=-5, not 5. Completing the square also solves equations whose roots are surds, and it prepares the vertex form used throughout graph work and optimisation problems.",
        "checkpoint": "For 3x²+2x-1=0, state a, b and c with signs."
      },
      {
        "heading": "The discriminant predicts the roots",
        "explanation": "The discriminant D=b²-4ac sits under the square root in the formula. If D>0 there are two distinct real roots, if D=0 one repeated root, and if D<0 no real roots, so the parabola misses the x-axis. For x²+2x+5, D=4-20=-16, confirming no real roots without attempting to solve. A repeated root means the parabola touches the x-axis once, as x²-6x+9=(x-3)² does at x=3. When a word problem gives two roots, test both against the story; sometimes both are valid, as with two possible times.",
        "checkpoint": "What does D=0 tell you about the graph?"
      },
      {
        "heading": "Inequalities need sign, not just roots",
        "explanation": "For x²-x-6<0, factorise to (x-3)(x+2)<0. The roots -2 and 3 split the number line into regions. Testing x=0 gives -6<0, so the middle region works: -2<x<3. For a positive leading coefficient, the expression is negative between the roots and positive outside them. Never take square roots of both sides of x²<9 and write only x<3. Boundary values are included for ≤ or ≥ and excluded for strict inequalities, so check the endpoints.",
        "checkpoint": "Does x=3 satisfy x²-x-6≤0?"
      }
    ],
    "workedExamples": [
      {
        "title": "Factorise with a leading coefficient",
        "prompt": "Solve 2x²-5x-3=0.",
        "reasoning": [
          "Split -5x into -6x+x, since -6×1=-6=2×(-3).",
          "Group: 2x(x-3)+1(x-3)=(2x+1)(x-3).",
          "Set each factor to zero."
        ],
        "solution": "(2x+1)(x-3)=0, so 2x+1=0 or x-3=0, giving x=-1/2 or x=3.",
        "result": "x=-1/2 or x=3.",
        "whyItWorks": "A zero product forces at least one factor to be zero."
      },
      {
        "title": "Use the formula and discriminant",
        "prompt": "Solve x²-4x+1=0 exactly.",
        "reasoning": [
          "Here a=1, b=-4, c=1, so D=16-4=12>0: two real roots.",
          "x=(4±√12)/2.",
          "Simplify √12=2√3 and cancel 2."
        ],
        "solution": "x=(4±2√3)/2=2±√3, approximately 3.73 or 0.27.",
        "result": "x=2+√3 or x=2-√3.",
        "whyItWorks": "The formula completes the square once, in general, so it always works."
      },
      {
        "title": "Exam trap: dividing away a root",
        "prompt": "A student solves x²=3x by dividing both sides by x, getting x=3. Spot and fix the mistake.",
        "reasoning": [
          "Dividing by x assumes x≠0, but x=0 might be a root.",
          "Bring terms together: x²-3x=0.",
          "Factorise: x(x-3)=0."
        ],
        "solution": "x=0 or x=3. Check: 0=0 and 9=9. The division lost the root x=0.",
        "result": "Both roots are 0 and 3.",
        "whyItWorks": "Factorising keeps every root; dividing by a variable can discard one."
      }
    ],
    "guided": [
      {
        "prompt": "Solve the inequality x²-x-6<0.",
        "hints": [
          "Factorise the left side first.",
          "Mark the roots on a number line.",
          "Test a value between the roots."
        ],
        "solution": "x²-x-6=(x-3)(x+2), roots -2 and 3. At x=0 the value is -6<0, so -2<x<3.",
        "explanation": "The parabola opens upward, so it is below the axis between its roots."
      }
    ],
    "misconceptions": [
      "x²=9 has two solutions, x=3 and x=-3, not one.",
      "Dividing both sides by x can lose the root x=0.",
      "A negative discriminant means no real roots, not a negative root."
    ],
    "transfer": "A trader's daily profit in thousands of naira is P=-x²+10x-16, where x is units sold. Find the break-even values and the range of x giving a profit.",
    "recap": [
      "Factorise, or use x=(-b±√(b²-4ac))/(2a).",
      "D>0, D=0, D<0 mean two, one or no real roots.",
      "Completing the square reveals the vertex.",
      "Quadratic inequalities are solved by sign regions."
    ],
    "practice": [
      {
        "prompt": "Solve x²-9=0.",
        "solution": "x²=9, so x=3 or x=-3."
      },
      {
        "prompt": "Solve x²+6x+8=0.",
        "solution": "x²+6x+8=(x+2)(x+4)=0, so x=-2 or x=-4."
      },
      {
        "prompt": "Solve x²-4x+1=0 exactly.",
        "solution": "x=(4±√(16-4))/2=(4±√12)/2=2±√3."
      },
      {
        "prompt": "State the nature of the roots of 3x²-2x+4=0.",
        "solution": "D=(-2)²-4×3×4=4-48=-44<0, so there are no real roots."
      },
      {
        "prompt": "Solve x²≥16.",
        "solution": "Roots are -4 and 4; the expression is nonnegative outside them: x≤-4 or x≥4."
      },
      {
        "prompt": "A number x satisfies x(x+3)=40 with x>0. Find x.",
        "solution": "x²+3x-40=(x+8)(x-5)=0, so x=5 (rejecting -8). Check: 5×8=40."
      }
    ],
    "labTool": "Quadratic graph plotter in the Mathematics Laboratory"
  },
  "elementary-maths-5": {
    "prerequisites": [
      "Expanding and factorising quadratics.",
      "Substituting values into expressions."
    ],
    "sections": [
      {
        "heading": "Sharing a bill leads to fractions",
        "explanation": "Three friends split a ₦x bill and later a ₦(x+3) bill; combining shares needs a common denominator, and partial fractions undo that combination. A polynomial such as 4x³-2x+7 has degree 3, the highest power, and leading coefficient 4. Terms are usually written in descending powers, with missing powers given coefficient 0 during division. Missing powers need zero placeholders in long division, or columns misalign and coefficients shift wrongly.",
        "checkpoint": "What are the degree and leading coefficient of 5-2x²+x⁴?"
      },
      {
        "heading": "Dividing polynomials",
        "explanation": "Polynomial long division mirrors number division: divide leading terms, multiply, subtract, repeat. Dividing x³-2x²-5x+6 by (x-1) gives quotient x²-x-6 and remainder 0. In general f(x)=(x-a)q(x)+r, where the remainder r is a constant because its degree is below the divisor's degree 1. Synthetic division is a shortcut for the same process, using only coefficients and the root value. Partial fractions also prepare integration, where splitting a rational function into simpler pieces makes each piece integrable with standard results learned later.",
        "checkpoint": "Divide x²+3x+2 by (x+1)."
      },
      {
        "heading": "Remainder and factor theorems",
        "explanation": "Putting x=a into f(x)=(x-a)q(x)+r gives f(a)=r: the remainder on dividing by (x-a) is f(a). So f(a)=0 exactly when (x-a) is a factor. To factorise a cubic, test small integer values of a using factors of the constant term, divide out the factor found, then factorise the quadratic quotient. Testing integer roots first is efficient because any integer root must divide the constant term. Keep the identity true for all x: comparing coefficients of each power is an alternative to substitution and a good cross-check.",
        "checkpoint": "For f(x)=x²-5x+6, find f(2) and name a factor."
      },
      {
        "heading": "Partial fractions with linear factors",
        "explanation": "A proper fraction with distinct linear factors splits as (5x-1)/((x-1)(x+2))=A/(x-1)+B/(x+2). Multiply through: 5x-1=A(x+2)+B(x-1). Substituting x=1 kills B and gives A; x=-2 kills A and gives B. If the numerator degree is not smaller than the denominator's, divide first, then split the proper remainder. Repeated linear factors need two terms, such as A/(x-1)+B/(x-1)², a pattern met in later calculus.",
        "checkpoint": "Why must the fraction be proper before splitting?"
      }
    ],
    "workedExamples": [
      {
        "title": "Factorise a cubic fully",
        "prompt": "Factorise x³-2x²-5x+6.",
        "reasoning": [
          "Test x=1: 1-2-5+6=0, so (x-1) is a factor.",
          "Divide: quotient is x²-x-6.",
          "Factorise the quotient: (x-3)(x+2)."
        ],
        "solution": "x³-2x²-5x+6=(x-1)(x²-x-6)=(x-1)(x-3)(x+2).",
        "result": "The factors are (x-1), (x-3) and (x+2).",
        "whyItWorks": "Each root found by the factor theorem removes one linear factor."
      },
      {
        "title": "Remainder without dividing",
        "prompt": "Find the remainder when 2x³-3x+5 is divided by (x-2).",
        "reasoning": [
          "Remainder theorem: remainder equals f(2).",
          "Substitute: 2(2³)-3(2)+5.",
          "Compute: 16-6+5=15."
        ],
        "solution": "The remainder is f(2)=2×8-6+5=15.",
        "result": "The remainder is 15.",
        "whyItWorks": "One substitution replaces a full long division."
      },
      {
        "title": "Exam trap: testing the wrong sign",
        "prompt": "A student tests whether (x+2) is a factor of x³-2x²-5x+6 by computing f(2). Spot and fix the mistake.",
        "reasoning": [
          "For factor (x+2)=(x-(-2)), the test value is a=-2.",
          "f(-2)=-8-8+10+6=0.",
          "So (x+2) really is a factor; f(2)=-4 would mislead."
        ],
        "solution": "Test f(-2)=0, confirming (x+2) is a factor. Always use the value that makes the bracket zero.",
        "result": "(x+2) is a factor, shown by f(-2)=0.",
        "whyItWorks": "The factor (x-a) pairs with the root x=a, signs included."
      }
    ],
    "guided": [
      {
        "prompt": "Express (5x-1)/((x-1)(x+2)) in partial fractions.",
        "hints": [
          "Write A/(x-1)+B/(x+2) and multiply through.",
          "Set x=1 to find A.",
          "Set x=-2 to find B."
        ],
        "solution": "5x-1=A(x+2)+B(x-1). x=1: 4=3A, A=4/3. x=-2: -11=-3B, B=11/3. So the split is (4/3)/(x-1)+(11/3)/(x+2).",
        "explanation": "Choosing roots of each factor isolates one unknown at a time."
      }
    ],
    "misconceptions": [
      "The remainder on dividing by (x+2) is f(-2), not f(2).",
      "Partial fractions need a proper fraction; divide first if degrees demand it.",
      "A cubic with three factors can still have repeated or non-integer roots in other cases; test, do not assume."
    ],
    "transfer": "Show that (x-3) is a factor of x³-4x²-3x+18, factorise it fully, and state all roots of x³-4x²-3x+18=0.",
    "recap": [
      "Degree is the highest power present.",
      "Remainder on dividing by (x-a) is f(a).",
      "f(a)=0 exactly when (x-a) is a factor.",
      "Split proper fractions, then substitute factor roots to find constants."
    ],
    "practice": [
      {
        "prompt": "State the degree and leading coefficient of 4x³-2x+7.",
        "solution": "Highest power is x³, so degree 3; its coefficient 4 is the leading coefficient."
      },
      {
        "prompt": "Find the remainder when x³+2x²-x+3 is divided by (x+1).",
        "solution": "Remainder=f(-1)=(-1)+2-(-1)+3=5."
      },
      {
        "prompt": "Factorise x³-7x+6 fully.",
        "solution": "f(2)=8-14+6=0, so divide by (x-2): quotient x²+2x-3=(x+3)(x-1). Hence (x-2)(x+3)(x-1)."
      },
      {
        "prompt": "Divide 2x²+5x+1 by (x+2), giving quotient and remainder.",
        "solution": "(x+2)(2x+1)=2x²+5x+2, which is 1 too much, so quotient 2x+1 and remainder -1."
      },
      {
        "prompt": "Express 3/(x(x+3)) in partial fractions.",
        "solution": "3=A(x+3)+Bx. x=0 gives A=1; x=-3 gives 3=-3B, B=-1. So 1/x-1/(x+3)."
      },
      {
        "prompt": "Express (x+5)/((x+1)(x-2)) in partial fractions.",
        "solution": "x+5=A(x-2)+B(x+1). x=-1: 4=-3A, A=-4/3. x=2: 7=3B, B=7/3. So (-4/3)/(x+1)+(7/3)/(x-2)."
      }
    ],
    "labTool": "Polynomial divider in the Mathematics Laboratory"
  },
  "elementary-maths-6": {
    "prerequisites": [
      "Substituting into expressions and solving linear equations.",
      "Plotting points and reading coordinates."
    ],
    "sections": [
      {
        "heading": "A fare is a function",
        "explanation": "A taxi charges ₦500 to start plus ₦150 per kilometre, so a trip of d kilometres costs f(d)=500+150d naira. A function assigns exactly one output to each input; f(d) is read as f of d. The domain is the allowed inputs, here d≥0, and the range is the outputs produced, here fares of at least ₦500. The vertical line test checks functions on a graph: a vertical line meeting the graph twice means not a function.",
        "checkpoint": "Why is f(d)=500+150d not used for negative d?"
      },
      {
        "heading": "Domains from roots and denominators",
        "explanation": "Two restrictions dominate: division by zero is undefined, so 1/(x+2) needs x≠-2; and real square roots need nonnegative inputs, so √(x-4) needs x≥4. A graph shows this: y=√(x-4) starts at (4,0) and rises slowly, while y=1/(x+2) has a break at x=-2. State restrictions before simplifying anything. Range needs the same care as domain: y=x²+1 has range y≥1 because squares are never negative. Function notation is a contract about inputs and outputs, and reading f(g(x)) from the inside out keeps that contract clear in every calculation.",
        "checkpoint": "State the range of y=x²+1."
      },
      {
        "heading": "Composition and inverse",
        "explanation": "Composition feeds one output into another: (f∘g)(x)=f(g(x)), applied right to left, and order matters. An inverse f⁻¹ undoes f, found by writing y=f(x), swapping x and y, then solving for y. For f(x)=3x-1, the inverse is f⁻¹(x)=(x+1)/3, and checking f(f⁻¹(x))=x confirms it. Only one-to-one functions have inverses over their whole domain. Restricting the domain can make a function invertible; x² on x≥0 inverts to √x. A quick table of values near restrictions, such as x just above 4 for √(x-4), confirms the graph shape before sketching.",
        "checkpoint": "Why does f(x)=x² have no inverse on all reals?"
      },
      {
        "heading": "Reading graph transformations",
        "explanation": "Starting from y=x², y=(x-3)²+2 shifts the parabola 3 units right and 2 up, so its vertex is (3,2) and its minimum value is 2. In y=f(x-a)+b, a shifts right and b shifts up. A negative sign flips: y=-f(x) reflects in the x-axis. Sketch key points, intercepts and vertex before trusting a graph. Intercepts anchor a sketch: set x=0 for the y-intercept and solve f(x)=0 for x-intercepts.",
        "checkpoint": "Where does y=(x-3)²+2 cross the y-axis?"
      }
    ],
    "workedExamples": [
      {
        "title": "Evaluate and compare inputs",
        "prompt": "For f(x)=2x²-3, find f(-2) and f(2).",
        "reasoning": [
          "Substitute -2: 2(-2)²-3.",
          "(-2)²=4, so 8-3=5.",
          "Substitute 2: 2(2)²-3=5 as well."
        ],
        "solution": "f(-2)=5 and f(2)=5. Two inputs share one output, which a function allows.",
        "result": "Both values equal 5.",
        "whyItWorks": "Squaring removes the sign, so the parabola is symmetric about x=0."
      },
      {
        "title": "Composition order matters",
        "prompt": "Let f(x)=3x-1 and g(x)=x². Find f(g(2)) and g(f(2)).",
        "reasoning": [
          "g(2)=4, then f(4)=12-1=11.",
          "f(2)=5, then g(5)=25.",
          "The results differ."
        ],
        "solution": "f(g(2))=11 but g(f(2))=25, so composition is not commutative.",
        "result": "Order changes the answer: 11 against 25.",
        "whyItWorks": "The inner function acts first, so swapping changes the calculation."
      },
      {
        "title": "Exam trap: f of a sum",
        "prompt": "A student claims that for f(x)=x², f(1+2)=f(1)+f(2). Spot and fix the mistake.",
        "reasoning": [
          "Left side: f(3)=9.",
          "Right side: f(1)+f(2)=1+4=5.",
          "9≠5, so the claim fails."
        ],
        "solution": "f(1+2)=9, while f(1)+f(2)=5. Functions do not generally split over addition; only special linear ones through the origin do.",
        "result": "The correct value is 9.",
        "whyItWorks": "One counterexample destroys a general claim."
      }
    ],
    "guided": [
      {
        "prompt": "Find the inverse of f(x)=(2x+1)/3.",
        "hints": [
          "Write y=(2x+1)/3.",
          "Swap x and y: x=(2y+1)/3.",
          "Solve for y."
        ],
        "solution": "3x=2y+1, so 2y=3x-1 and f⁻¹(x)=(3x-1)/2. Check f(4)=3 and f⁻¹(3)=4.",
        "explanation": "Swapping then solving reverses the operations in the opposite order."
      }
    ],
    "misconceptions": [
      "f⁻¹(x) is the inverse function, not 1/f(x).",
      "A function may repeat outputs; it may not give one input two outputs.",
      "y=(x-3)² shifts right, not left; the sign inside works oppositely."
    ],
    "transfer": "A data plan costs ₦1,000 plus ₦50 per gigabyte beyond 2 GB. Model the cost, state a sensible domain, and find the usage that costs ₦1,600.",
    "recap": [
      "One input, exactly one output.",
      "Exclude zeros in denominators and negatives under square roots.",
      "Compose right to left; order matters.",
      "Inverse: swap x and y, then solve."
    ],
    "practice": [
      {
        "prompt": "For f(x)=x²+1, find f(3)-f(-3).",
        "solution": "f(3)=10 and f(-3)=10, so the difference is 0."
      },
      {
        "prompt": "State the domains of √(x-4) and 1/(x+2).",
        "solution": "√(x-4) needs x-4≥0, so x≥4. 1/(x+2) needs x+2≠0, so x≠-2."
      },
      {
        "prompt": "If f(x)=x+4 and g(x)=2x, find f(g(x)) and g(f(x)).",
        "solution": "f(g(x))=2x+4. g(f(x))=2(x+4)=2x+8."
      },
      {
        "prompt": "Find the inverse of f(x)=5-2x.",
        "solution": "y=5-2x, swap: x=5-2y, so 2y=5-x and f⁻¹(x)=(5-x)/2."
      },
      {
        "prompt": "State the vertex and minimum value of y=(x-3)²+2.",
        "solution": "The square is 0 at x=3, so the vertex is (3,2) and the minimum value is 2."
      },
      {
        "prompt": "A fare is f(d)=400+200d naira for d kilometres. What distance does ₦2,000 buy?",
        "solution": "400+200d=2000 gives 200d=1600, so d=8 kilometres."
      }
    ],
    "labTool": "Function graph plotter in the Mathematics Laboratory"
  },
  "elementary-maths-7": {
    "prerequisites": [
      "Pythagoras theorem and square roots.",
      "Solving linear equations and plotting points."
    ],
    "sections": [
      {
        "heading": "A campus map in coordinates",
        "explanation": "Place the hostel at A(1,2) and the lecture hall at B(7,10) on a grid in hundreds of metres. The horizontal change is 6 and vertical change 8, so by Pythagoras the straight distance is √(6²+8²)=10 units. In general distance=√((x₂-x₁)²+(y₂-y₁)²), and the midpoint averages coordinates: ((x₁+x₂)/2,(y₁+y₂)/2), here (4,6). Units matter on maps: if grid units are 100 m, a distance of 10 units is 1 km on the ground.",
        "checkpoint": "Why does the distance formula square both changes?"
      },
      {
        "heading": "Gradient measures steepness",
        "explanation": "Gradient m=(change in y)/(change in x). From A(1,2) to B(7,10), m=8/6=4/3, meaning y rises 4 for every 3 across. Parallel lines have equal gradients. Perpendicular lines have gradients multiplying to -1, so a line perpendicular to gradient 2 has gradient -1/2. Vertical lines have undefined gradient; horizontal lines have gradient 0. A gradient of 4/3 also describes direction; the line rises steadily rather than falling. Coordinate methods turn proof into arithmetic: showing gradients multiply to -1 proves perpendicularity without measuring any angle on a diagram.",
        "checkpoint": "What is the gradient of a horizontal line?"
      },
      {
        "heading": "Equations of straight lines",
        "explanation": "The form y=mx+c shows gradient m and y-intercept c directly. Through a point (x₁,y₁) with gradient m, use y-y₁=m(x-x₁). Through (2,-1) with gradient -1/2: y+1=(-1/2)(x-2), which simplifies to x+2y=0. Two points give the gradient first, then either form; check by substituting both points into the final equation. The general form ax+by+c=0 covers vertical lines too, which y=mx+c cannot express. Always label which point is (x₁,y₁); swapping consistently is fine, but mixing coordinates from both points corrupts the gradient.",
        "checkpoint": "Write x=3 as an equation and state its gradient."
      },
      {
        "heading": "Circles from completing the square",
        "explanation": "A circle centre (a,b) radius r has equation (x-a)²+(y-b)²=r², because every point on it is distance r from the centre. Expanded forms hide the centre: x²+y²-6x+4y-12=0 completes to (x-3)²+(y+2)²=25, so centre (3,-2) and radius 5. Halve the x and y coefficients, with signs reversed, to read the centre. A point lies on a circle exactly when its coordinates satisfy the equation, a quick test in exams.",
        "checkpoint": "Does (3,3) lie on (x-3)²+(y+2)²=25?"
      }
    ],
    "workedExamples": [
      {
        "title": "Distance, midpoint and gradient",
        "prompt": "For A(1,2) and B(7,10), find the distance AB, midpoint and gradient.",
        "reasoning": [
          "Changes: Δx=6, Δy=8.",
          "Distance √(36+64)=√100=10; midpoint ((1+7)/2,(2+10)/2)=(4,6).",
          "Gradient 8/6=4/3."
        ],
        "solution": "AB=10 units, midpoint (4,6), gradient 4/3.",
        "result": "Distance 10, midpoint (4,6), gradient 4/3.",
        "whyItWorks": "All three come from the same coordinate changes."
      },
      {
        "title": "A perpendicular line",
        "prompt": "Find the line through (2,-1) perpendicular to a line of gradient 2.",
        "reasoning": [
          "Perpendicular gradient m satisfies 2m=-1, so m=-1/2.",
          "Use y-(-1)=(-1/2)(x-2).",
          "Multiply by 2: 2y+2=-x+2."
        ],
        "solution": "y+1=(-1/2)(x-2) simplifies to x+2y=0. Check (2,-1): 2-2=0.",
        "result": "The line is x+2y=0.",
        "whyItWorks": "Perpendicular gradients are negative reciprocals."
      },
      {
        "title": "Exam trap: gradient upside down",
        "prompt": "A student computes the gradient from (1,2) to (7,10) as 6/8=3/4. Spot and fix the mistake.",
        "reasoning": [
          "Gradient is Δy/Δx, rise over run.",
          "Δy=10-2=8 and Δx=7-1=6.",
          "So m=8/6=4/3, steeper than 1, matching the picture."
        ],
        "solution": "The gradient is 4/3, not 3/4. The student divided run by rise.",
        "result": "Correct gradient: 4/3.",
        "whyItWorks": "Rise over run keeps steepness honest: bigger rise, bigger gradient."
      }
    ],
    "guided": [
      {
        "prompt": "Find the centre and radius of x²+y²-6x+4y-12=0.",
        "hints": [
          "Complete the square in x: (x-3)²-9.",
          "Complete the square in y: (y+2)²-4.",
          "Move constants to the right."
        ],
        "solution": "(x-3)²+(y+2)²=12+9+4=25, so centre (3,-2) and radius 5.",
        "explanation": "Completing the square restores the distance form of the circle."
      }
    ],
    "misconceptions": [
      "Gradient is Δy/Δx, not Δx/Δy.",
      "Perpendicular gradients multiply to -1; they are not merely negatives.",
      "In (x+1)²+(y-3)²=16 the centre is (-1,3) and radius 4, not 16."
    ],
    "transfer": "Two water tanks sit at (2,3) and (8,11) on a site grid. Find the pipe length between them, its midpoint for a valve, and the gradient of the pipe.",
    "recap": [
      "Distance uses Pythagoras on coordinate changes.",
      "Midpoint averages the coordinates.",
      "Parallel: equal gradients. Perpendicular: product -1.",
      "Circle: (x-a)²+(y-b)²=r²."
    ],
    "practice": [
      {
        "prompt": "Find the midpoint of (-2,5) and (4,-1).",
        "solution": "((-2+4)/2,(5+(-1))/2)=(1,2)."
      },
      {
        "prompt": "Find the distance from (0,0) to (6,8).",
        "solution": "√(6²+8²)=√100=10."
      },
      {
        "prompt": "Find the gradient and equation of the line through (1,3) and (5,11).",
        "solution": "Gradient=(11-3)/(5-1)=2. Using y-3=2(x-1) gives y=2x+1."
      },
      {
        "prompt": "State gradients of lines parallel and perpendicular to y=-3x+2.",
        "solution": "Parallel gradient is -3. Perpendicular gradient is 1/3, since -3×(1/3)=-1."
      },
      {
        "prompt": "Find the equation of the line through (0,4) with gradient -2, and its x-intercept.",
        "solution": "y=-2x+4. Setting y=0 gives 2x=4, so the x-intercept is (2,0)."
      },
      {
        "prompt": "Write the circle with centre (-1,3) and radius 4 in expanded form.",
        "solution": "(x+1)²+(y-3)²=16 expands to x²+2x+1+y²-6y+9=16, so x²+y²+2x-6y-6=0."
      }
    ],
    "labTool": "Coordinate grid explorer in the Mathematics Laboratory"
  },
  "elementary-maths-8": {
    "prerequisites": [
      "Pythagoras theorem and similar triangles.",
      "Using a calculator in degree mode."
    ],
    "sections": [
      {
        "heading": "How high is the ladder?",
        "explanation": "A 13 m ladder rests against a wall with its foot 12 m out. Pythagoras gives height √(169-144)=5 m, but if instead you know the angle, ratios do the work. In a right triangle, for angle θ: sinθ=opposite/hypotenuse, cosθ=adjacent/hypotenuse, tanθ=opposite/adjacent. Remember SOHCAHTOA, and label sides from the angle you are using. Labelling the diagram first prevents the commonest error: using the wrong side as opposite.",
        "checkpoint": "Which side is adjacent to the angle at the foot of the ladder?"
      },
      {
        "heading": "Exact values for special angles",
        "explanation": "Three angles appear constantly. At 30°: sin=1/2, cos=√3/2, tan=1/√3. At 45°: sin=cos=1/√2, tan=1. At 60°: sin=√3/2, cos=1/2, tan=√3. These come from halving an equilateral triangle and from an isosceles right triangle. Exact forms beat decimals when the question says exact, and they make checking calculator work easy. These exact values also give sin²30°+cos²30°=1/4+3/4=1, previewing the identity of the next lesson.",
        "checkpoint": "State cos45° exactly."
      },
      {
        "heading": "Sine and cosine rules",
        "explanation": "For any triangle with sides a,b,c opposite angles A,B,C: the sine rule a/sinA=b/sinB=c/sinC pairs a side with its opposite angle. The cosine rule c²=a²+b²-2ab cosC finds a side from two sides and the included angle, or an angle from three sides. Use the cosine rule when no side-angle pair is fully known. The sine rule can give two possible angles, the ambiguous case, so check whether both fit the triangle.",
        "checkpoint": "When do you choose the cosine rule over the sine rule?"
      },
      {
        "heading": "Area and angles of elevation",
        "explanation": "Area=(1/2)ab sinC works for any two sides and their included angle, since the height is a sinC. An angle of elevation is measured upward from horizontal; depression downward. A student 40 m from a building sees its top at 30°, so height=40tan30°≈23.1 m, plus eye height if the question includes it. Draw the diagram before choosing a ratio. Bearings are measured clockwise from north and written with three figures, such as 045°.",
        "checkpoint": "A shadow is 10 m with sun elevation 45°. How tall is the pole?"
      }
    ],
    "workedExamples": [
      {
        "title": "Angles in a 5-12-13 triangle",
        "prompt": "A right triangle has sides 5, 12 and hypotenuse 13. Find the angle opposite the side of length 5.",
        "reasoning": [
          "sinθ=opposite/hypotenuse=5/13.",
          "θ=arcsin(5/13).",
          "Calculator in degree mode gives about 22.6°."
        ],
        "solution": "θ=arcsin(5/13)≈22.6° to one decimal place. The other acute angle is 90-22.6=67.4°.",
        "result": "The angle is approximately 22.6°.",
        "whyItWorks": "Inverse sine recovers the angle from its ratio."
      },
      {
        "title": "Cosine rule for a missing side",
        "prompt": "Two sides of a triangle are 5 cm and 7 cm with included angle 60°. Find the third side.",
        "reasoning": [
          "c²=5²+7²-2×5×7×cos60°.",
          "cos60°=1/2, so c²=25+49-35=39.",
          "Take the positive root."
        ],
        "solution": "c=√39≈6.24 cm to two decimal places.",
        "result": "The third side is about 6.24 cm.",
        "whyItWorks": "The cosine rule is Pythagoras corrected for a non-right angle."
      },
      {
        "title": "Exam trap: Pythagoras without a right angle",
        "prompt": "A student finds the side opposite 60° above as √(5²+7²)=√74≈8.60. Spot and fix the mistake.",
        "reasoning": [
          "Pythagoras needs a right angle; here the angle is 60°.",
          "The missing term is -2×5×7×cos60°=-35.",
          "So c²=74-35=39, not 74."
        ],
        "solution": "c=√39≈6.24 cm. The student's 8.60 cm ignores the included angle.",
        "result": "Correct side: about 6.24 cm.",
        "whyItWorks": "Check for the right angle before reaching for Pythagoras."
      }
    ],
    "guided": [
      {
        "prompt": "From 40 m away, the top of a building is seen at an angle of elevation of 30°. Estimate the height, ignoring eye height.",
        "hints": [
          "Draw a right triangle: adjacent 40 m, opposite is the height.",
          "tan30°=height/40.",
          "Multiply both sides by 40."
        ],
        "solution": "Height=40tan30°=40/√3≈23.1 m to one decimal place.",
        "explanation": "Tangent links the known adjacent side to the unknown opposite side."
      }
    ],
    "misconceptions": [
      "Opposite and adjacent swap when you change which angle you use; hypotenuse never changes.",
      "The sine rule needs a known side with its opposite angle.",
      "Calculator degree/radian mode errors silently ruin answers; check with a known value like sin30°=0.5."
    ],
    "transfer": "Two paths from a gate are 6 km and 8 km long with 120° between their far ends as seen from the gate. Find the direct distance between the far ends.",
    "recap": [
      "SOHCAHTOA for right triangles.",
      "Know exact values at 30°, 45° and 60°.",
      "Sine rule pairs sides with opposite angles.",
      "Cosine rule: c²=a²+b²-2ab cosC; area=(1/2)ab sinC."
    ],
    "practice": [
      {
        "prompt": "Evaluate sin60°×cos30° exactly.",
        "solution": "sin60°=√3/2 and cos30°=√3/2, so the product is 3/4."
      },
      {
        "prompt": "A right triangle has hypotenuse 20 cm and an angle of 35°. Find the side opposite that angle.",
        "solution": "Opposite=20sin35°≈11.47 cm to two decimal places."
      },
      {
        "prompt": "Find the side adjacent to a 50° angle when the opposite side is 15 cm.",
        "solution": "tan50°=15/adjacent, so adjacent=15/tan50°≈12.59 cm to two decimal places."
      },
      {
        "prompt": "In a triangle, side a is opposite 40° and a side of 10 cm is opposite 50°. Find a.",
        "solution": "a/sin40°=10/sin50°, so a=10sin40°/sin50°≈8.39 cm to two decimal places."
      },
      {
        "prompt": "Find the area of a triangle with sides 8 cm and 5 cm and included angle 30°.",
        "solution": "Area=(1/2)×8×5×sin30°=20×0.5=10 cm²."
      },
      {
        "prompt": "Two sides are 6 km and 8 km with included angle 120°. Find the third side.",
        "solution": "c²=36+64-2×6×8×cos120°=100-96×(-1/2)=148, so c=√148≈12.17 km."
      }
    ],
    "labTool": "Triangle solver in the Mathematics Laboratory"
  },
  "elementary-maths-9": {
    "prerequisites": [
      "Exact trig values and SOHCAHTOA.",
      "Solving quadratic equations."
    ],
    "sections": [
      {
        "heading": "One identity behind many",
        "explanation": "A Ferris wheel seat at angle θ sits at height proportional to sinθ and horizontal offset proportional to cosθ, and its distance from the centre never changes. That gives sin²θ+cos²θ=1 for every θ. Dividing by cos²θ gives 1+tan²θ=sec²θ, and dividing by sin²θ gives 1+cot²θ=cosec²θ, where sec=1/cos, cosec=1/sin and cot=1/tan. On the unit circle, cosθ and sinθ are coordinates, so both stay between -1 and 1 always. Graphs make the solution count visible: y=sinx crosses y=1/2 twice per cycle, y=cosx crosses most levels twice, and y=tanx crosses once per 180° cycle.",
        "checkpoint": "If cosθ=5/13 and θ is acute, what is sinθ?"
      },
      {
        "heading": "Proving identities",
        "explanation": "Work on one side and turn it into the other; do not assume what you are proving. Replace tan with sin/cos, use sin²+cos²=1, and factorise where possible. For example (1-cos²θ)/sinθ=sin²θ/sinθ=sinθ, valid when sinθ≠0. Each step must be reversible or clearly justified, and stating restrictions earns marks. A tidy proof states restrictions, such as cosθ≠0, wherever a denominator appears. Identities also simplify calculus later, since rewriting sin²θ as (1-cos2θ)/2 turns a hard integral into an easy one; the algebra learned here keeps paying off. Exact values should be used wherever they exist, because decimal approximations early in a proof can hide the equality being shown and cost accuracy marks.",
        "checkpoint": "If sinθ=0.6, what are the possible cosθ values?"
      },
      {
        "heading": "Double-angle formulas",
        "explanation": "sin2θ=2sinθcosθ and cos2θ=cos²θ-sin²θ=2cos²θ-1=1-2sin²θ. Choose the cos2θ form matching the equation: 2cos²x-1=0 is cos2x=0 in disguise. Also tan2θ=2tanθ/(1-tan²θ). These halve or double angles inside equations, so the solution range for 2x doubles too. Cos2θ=2cos²θ-1 also rearranges to cos²θ=(1+cos2θ)/2, useful when integrating later. When an equation mixes sin and cos, converting to one ratio with the Pythagorean identity usually reduces it to a quadratic in that ratio.",
        "checkpoint": "Which cos2θ form suits an equation in sinθ only?"
      },
      {
        "heading": "Solving equations over a range",
        "explanation": "First isolate one ratio: 2sinx=1 gives sinx=1/2. The calculator gives 30°, but sine repeats symmetrically, so x=150° also works in 0°≤x<360°. Cosine solutions pair as ±, tangent repeats every 180°. Sketching the graph over the range counts solutions before you list them, which prevents missing half the answer. General solutions use n×360° added to each basic angle, covering every cycle at once. Checking solutions by substitution into the original equation catches sign errors and any extraneous values introduced while squaring both sides.",
        "checkpoint": "Write the general solution of sinx=1/2."
      }
    ],
    "workedExamples": [
      {
        "title": "Prove an identity",
        "prompt": "Prove (1-cos²θ)/sinθ=sinθ.",
        "reasoning": [
          "Use sin²θ+cos²θ=1, so 1-cos²θ=sin²θ.",
          "Substitute: sin²θ/sinθ.",
          "Cancel one factor of sinθ."
        ],
        "solution": "(1-cos²θ)/sinθ=sin²θ/sinθ=sinθ, provided sinθ≠0.",
        "result": "The identity holds wherever the left side is defined.",
        "whyItWorks": "Replacing 1-cos²θ with sin²θ is the key move."
      },
      {
        "title": "All solutions in the range",
        "prompt": "Solve 2sinx=1 for 0°≤x<360°.",
        "reasoning": [
          "Divide by 2: sinx=1/2.",
          "First solution x=30° from exact values.",
          "Sine is symmetric about 90°, so x=180-30=150°."
        ],
        "solution": "x=30° or x=150°. Check: 2sin150°=2×0.5=1.",
        "result": "Solutions: 30° and 150°.",
        "whyItWorks": "Each cycle of sine hits most values twice."
      },
      {
        "title": "Exam trap: dividing by cosx",
        "prompt": "A student solves 2sinxcosx=cosx by dividing by cosx, getting sinx=1/2 only. Spot and fix the mistake.",
        "reasoning": [
          "Dividing by cosx assumes cosx≠0, losing those solutions.",
          "Factorise instead: cosx(2sinx-1)=0.",
          "So cosx=0 or sinx=1/2."
        ],
        "solution": "For 0°≤x<360°: cosx=0 gives x=90°,270°; sinx=1/2 gives x=30°,150°. Four solutions in total.",
        "result": "Solutions: 30°, 90°, 150°, 270°.",
        "whyItWorks": "Factorising keeps solutions that division discards, just as with quadratics."
      }
    ],
    "guided": [
      {
        "prompt": "Solve cos2x=1/2 for 0°≤x<360°.",
        "hints": [
          "Let u=2x; then 0°≤u<720°.",
          "Cosine equals 1/2 at u=60° and 300° in each cycle.",
          "Add 360° for the second cycle, then halve."
        ],
        "solution": "2x=60°,300°,420°,660°, so x=30°,150°,210°,330°.",
        "explanation": "Doubling the angle doubles the search range, giving four solutions."
      }
    ],
    "misconceptions": [
      "sin2θ is not 2sinθ; at θ=30°, sin60°≈0.87 while 2sin30°=1.",
      "The calculator inverse gives one angle; the range may contain more.",
      "An identity proof must not start by assuming the equality."
    ],
    "transfer": "A generator voltage is V=240sin(2θ) volts. Find all θ in 0°≤θ<360° where V=120, and state the maximum voltage.",
    "recap": [
      "sin²θ+cos²θ=1, with 1+tan²θ=sec²θ.",
      "sin2θ=2sinθcosθ; cos2θ has three forms.",
      "Isolate one ratio, then find every angle in range.",
      "Factorise instead of dividing by a trig factor."
    ],
    "practice": [
      {
        "prompt": "Simplify tanx×cosx.",
        "solution": "tanx×cosx=(sinx/cosx)×cosx=sinx, for cosx≠0."
      },
      {
        "prompt": "If sinθ=3/5 and θ is acute, find cosθ and tanθ.",
        "solution": "cos²θ=1-9/25=16/25, so cosθ=4/5 (acute). tanθ=(3/5)/(4/5)=3/4."
      },
      {
        "prompt": "Given sinθ=3/5 and cosθ=4/5, find sin2θ.",
        "solution": "sin2θ=2sinθcosθ=2×(3/5)×(4/5)=24/25."
      },
      {
        "prompt": "Solve tanx=1 for 0°≤x<360°.",
        "solution": "Tangent is 1 at 45° and repeats every 180°, so x=45° or 225°."
      },
      {
        "prompt": "Solve 2cos²x-1=0 for 0°≤x<360°.",
        "solution": "cos²x=1/2, so cosx=±1/√2, giving x=45°,135°,225°,315°."
      },
      {
        "prompt": "Prove 1+tan²θ=sec²θ.",
        "solution": "Divide sin²θ+cos²θ=1 by cos²θ: tan²θ+1=1/cos²θ=sec²θ."
      }
    ],
    "labTool": "Unit circle explorer in the Mathematics Laboratory"
  },
  "elementary-maths-10": {
    "prerequisites": [
      "Substituting into formulas and powers.",
      "Adding fractions and decimals."
    ],
    "sections": [
      {
        "heading": "Saving in two patterns",
        "explanation": "Ada saves ₦5,000 in January and ₦500 more each month: 5000, 5500, 6000, an arithmetic progression (AP) with first term a=5000 and common difference d=500. A fund doubling yearly is geometric (GP), multiplying by common ratio r=2. A sequence lists terms; a series adds them. Naming a, d or r correctly is half of every question. Real patterns are rarely perfect; state the assumption that d or r stays constant when modelling. Choosing the model matters more than the formula: equal additions signal an AP, equal multipliers signal a GP, and many exam errors come from forcing the wrong one.",
        "checkpoint": "Is 3, 6, 12, 24 arithmetic or geometric, and why?"
      },
      {
        "heading": "Arithmetic nth term and sum",
        "explanation": "For an AP, the nth term is a+(n-1)d: reaching term n takes n-1 steps of size d. The sum of n terms is Sₙ=(n/2)(2a+(n-1)d), equivalently (n/2)(first+last), because terms pair to the same total. For 1+2+...+100, that is (100/2)(1+100)=5050. The sum formula also works for decreasing APs, where d is negative and terms may cross zero. Writing the first few terms explicitly is a cheap sanity check on any nth-term formula before it is used for large values of n.",
        "checkpoint": "Find d for 10, 7, 4, ..."
      },
      {
        "heading": "Geometric nth term and sum",
        "explanation": "For a GP, the nth term is arⁿ⁻¹. The sum of n terms is Sₙ=a(rⁿ-1)/(r-1) for r≠1, derived by subtracting rSₙ from Sₙ so middle terms cancel. With a=3, r=2, ten terms sum to 3(2¹⁰-1)/(2-1)=3069. Growth with r>1 outruns any AP eventually. For 0<r<1 a GP sum formula still works, with terms shrinking toward zero. Interest, depreciation and population growth are geometric in disguise, while fixed deposits and straight-line depreciation follow arithmetic patterns.",
        "checkpoint": "Find S₅ for a=1, d=1."
      },
      {
        "heading": "Infinite geometric sums",
        "explanation": "If |r|<1, terms shrink toward zero and S∞=a/(1-r). So 81+27+9+... with r=1/3 sums to 81/(2/3)=121.5. If |r|≥1 the terms do not shrink and no finite sum exists, whatever the formula seems to give. Sigma notation Σ compactly states which terms to add and between which limits. Sigma notation Σ from k=1 to n of (2k) means 2+4+...+2n, which equals n(n+1).",
        "checkpoint": "Does 5+5+5+... have a finite sum?"
      }
    ],
    "workedExamples": [
      {
        "title": "Arithmetic term and sum",
        "prompt": "An AP starts 5, 8, 11, ... Find the 20th term and the sum of 20 terms.",
        "reasoning": [
          "a=5 and d=3.",
          "20th term: 5+19×3=5+57=62.",
          "Sum: (20/2)(5+62)=10×67=670."
        ],
        "solution": "20th term=62 and S₂₀=670.",
        "result": "Term 62; sum 670.",
        "whyItWorks": "Pairing first with last gives the average term, times the count."
      },
      {
        "title": "Geometric sum",
        "prompt": "Find the sum of the first 10 terms of 3, 6, 12, ...",
        "reasoning": [
          "a=3 and r=2.",
          "S₁₀=3(2¹⁰-1)/(2-1).",
          "2¹⁰=1024, so S₁₀=3×1023=3069."
        ],
        "solution": "S₁₀=3069.",
        "result": "The sum is 3069.",
        "whyItWorks": "Subtracting rSₙ from Sₙ leaves only the end terms."
      },
      {
        "title": "Exam trap: infinite sum that does not exist",
        "prompt": "A student sums 1+2+4+8+... using a/(1-r)=1/(1-2)=-1. Spot and fix the mistake.",
        "reasoning": [
          "Here r=2, so terms grow, not shrink.",
          "Partial sums are 1, 3, 7, 15, increasing without bound.",
          "A negative total for positive terms is impossible."
        ],
        "solution": "The series diverges; it has no finite sum. The formula a/(1-r) requires |r|<1.",
        "result": "No finite sum exists.",
        "whyItWorks": "Formulas carry conditions; checking them is part of the method."
      }
    ],
    "guided": [
      {
        "prompt": "Ada saves ₦5,000 in month 1, increasing by ₦500 each month. Find her total after 12 months.",
        "hints": [
          "This is an AP with a=5000, d=500, n=12.",
          "Use Sₙ=(n/2)(2a+(n-1)d).",
          "Compute inside the bracket first."
        ],
        "solution": "S₁₂=(12/2)(10000+11×500)=6×15500=₦93,000.",
        "explanation": "Twelve terms average ₦7,750, and 12×7750=93,000 confirms it."
      }
    ],
    "misconceptions": [
      "The nth AP term uses (n-1)d, not nd; term 1 has taken no steps.",
      "A GP ratio is found by dividing, not subtracting, consecutive terms.",
      "a/(1-r) is meaningless for |r|≥1."
    ],
    "transfer": "A ball drops 8 m and rebounds to 3/4 of each previous height. Find the total distance travelled until it rests, counting falls and rebounds.",
    "recap": [
      "AP: add d. GP: multiply by r.",
      "AP: nth term a+(n-1)d; sum (n/2)(first+last).",
      "GP: nth term arⁿ⁻¹; sum a(rⁿ-1)/(r-1).",
      "Infinite GP sum a/(1-r) only when |r|<1."
    ],
    "practice": [
      {
        "prompt": "Find the next term and common difference of 4, 9, 14, 19, ...",
        "solution": "Differences are all 5, so d=5 and the next term is 24."
      },
      {
        "prompt": "Find the 15th term of 7, 5, 3, ...",
        "solution": "a=7, d=-2: term 15=7+14×(-2)=7-28=-21."
      },
      {
        "prompt": "Find 1+2+...+100.",
        "solution": "S=(100/2)(1+100)=50×101=5050."
      },
      {
        "prompt": "Find the 6th term of 2, 6, 18, ...",
        "solution": "a=2, r=3: term 6=2×3⁵=2×243=486."
      },
      {
        "prompt": "Find the sum to infinity of 81+27+9+...",
        "solution": "r=1/3, so S∞=81/(1-1/3)=81/(2/3)=121.5."
      },
      {
        "prompt": "Find the sum of the first 5 terms of a GP with a=4 and r=1/2.",
        "solution": "S₅=4(1-(1/2)⁵)/(1-1/2)=8×(31/32)=31/4=7.75."
      }
    ],
    "labTool": "Sequence explorer in the Mathematics Laboratory"
  },
  "elementary-maths-11": {
    "prerequisites": [
      "Expanding (a+b)² and (a+b)³.",
      "Factorials and index laws."
    ],
    "sections": [
      {
        "heading": "Why coefficients appear",
        "explanation": "A trader's capital grows by factor (1.02) yearly; five years means (1.02)⁵, an expansion problem. In (a+b)ⁿ, each of the n brackets contributes a or b. Choosing b from exactly r brackets can be done in C(n,r)=n!/(r!(n-r)!) ways, giving term C(n,r)aⁿ⁻ʳbʳ. Pascal's triangle lists these coefficients row by row: 1; 1,1; 1,2,1; 1,3,3,1; 1,4,6,4,1. Coefficients are symmetric, C(n,r)=C(n,n-r), because choosing r to include leaves n-r to exclude. The binomial theorem also underlies probability: expanding (p+q)ⁿ gives the chances of each number of successes in n independent trials, with C(n,r) counting the arrangements.",
        "checkpoint": "What is C(5,2), and what does it count?"
      },
      {
        "heading": "Expanding a full power",
        "explanation": "For (x+2)⁴, coefficients are 1,4,6,4,1 and powers of 2 rise: x⁴+4x³(2)+6x²(4)+4x(8)+16=x⁴+8x³+24x²+32x+16. Powers of x fall as powers of 2 rise, and every term has total degree 4. With (x-2)⁴ the signs alternate because b=-2: x⁴-8x³+24x²-32x+16. Checking with x=1 compares the coefficient sum against 3⁴ or similar, catching arithmetic slips fast. For approximation questions, state how many terms you kept and compare with the exact value when a calculator check is allowed; agreement to the requested decimals is the goal. Pascal's triangle rows sum to powers of 2, since setting a=b=1 in (a+b)ⁿ gives 2ⁿ, another fast check on copied coefficients.",
        "checkpoint": "What is C(6,4)?"
      },
      {
        "heading": "One term without expanding",
        "explanation": "The general term of (a+b)ⁿ is C(n,r)aⁿ⁻ʳbʳ, the (r+1)th term. For the x³ term of (2x-1)⁶, choose r=3 so (2x)³ appears: C(6,3)(2x)³(-1)³=20×8x³×(-1)=-160x³. Match the power of x first, then compute the coefficient, including powers of any number inside the bracket and the sign. The constant term of an expansion in x and 1/x occurs where the powers cancel exactly. Signs deserve a separate check: odd powers of a negative term stay negative, which is why (x-2)⁴ alternates while (x+2)⁴ does not. In an expansion with two variables, the general term tracks both powers at once, and their exponents always add to n in every single term.",
        "checkpoint": "Expand (x-1)³."
      },
      {
        "heading": "Approximations near 1",
        "explanation": "For small x, (1+x)ⁿ≈1+nx+n(n-1)x²/2, keeping enough terms for the accuracy asked. So 1.02⁵=(1+0.02)⁵≈1+5(0.02)+10(0.0004)=1.104, against exact 1.10408. For non-integer n the series is infinite and valid for |x|<1: √1.04=(1+0.04)¹ᐟ²≈1+0.02-0.0002=1.0198. More terms give more accuracy; the first neglected term estimates the error size. Approximation is honest mathematics when the error is estimated; naming the first neglected term shows why the quoted decimals can be trusted. Practise both directions until coefficient, sign and power checks become automatic habits.",
        "checkpoint": "Estimate 1.01¹⁰ using two terms."
      }
    ],
    "workedExamples": [
      {
        "title": "Expand (x+2)⁴",
        "prompt": "Expand (x+2)⁴ fully.",
        "reasoning": [
          "Coefficients for n=4: 1, 4, 6, 4, 1.",
          "Terms: x⁴, 4x³×2, 6x²×2², 4x×2³, 2⁴.",
          "Simplify each coefficient."
        ],
        "solution": "(x+2)⁴=x⁴+8x³+24x²+32x+16. Check x=1: 3⁴=81 and 1+8+24+32+16=81.",
        "result": "The expansion is x⁴+8x³+24x²+32x+16.",
        "whyItWorks": "Coefficients count choices; powers of 2 must not be dropped."
      },
      {
        "title": "Extract a single term",
        "prompt": "Find the term in x³ in the expansion of (2x-1)⁶.",
        "reasoning": [
          "General term: C(6,r)(2x)⁶⁻ʳ(-1)ʳ.",
          "Need 6-r=3, so r=3.",
          "C(6,3)=20, (2x)³=8x³, (-1)³=-1."
        ],
        "solution": "Term=20×8x³×(-1)=-160x³.",
        "result": "The x³ term is -160x³.",
        "whyItWorks": "Matching powers first fixes r, then arithmetic is mechanical."
      },
      {
        "title": "Exam trap: forgetting the 2 inside",
        "prompt": "A student expands (2x+1)³ as 2x³+6x²+6x+1. Spot and fix the mistake.",
        "reasoning": [
          "The first term should be (2x)³=8x³, not 2x³.",
          "Next: 3(2x)²(1)=12x², not 6x².",
          "Remaining terms 3(2x)(1)+1=6x+1 are right."
        ],
        "solution": "(2x+1)³=8x³+12x²+6x+1. Check x=1: 27=8+12+6+1.",
        "result": "Correct expansion: 8x³+12x²+6x+1.",
        "whyItWorks": "Everything inside the bracket is raised to the power, numbers included."
      }
    ],
    "guided": [
      {
        "prompt": "Estimate 1.02⁵ using three terms of the binomial expansion.",
        "hints": [
          "Write 1.02⁵=(1+0.02)⁵.",
          "Terms: 1, 5(0.02), C(5,2)(0.02)².",
          "Add them; later terms are tiny."
        ],
        "solution": "1+0.10+10×0.0004=1.104. Exact value 1.1040808032, so the estimate is good to three decimal places.",
        "explanation": "Small increments make higher powers negligible quickly."
      }
    ],
    "misconceptions": [
      "(a+b)ⁿ is not aⁿ+bⁿ; middle terms carry most of the value.",
      "C(n,r) is not n×r; C(7,2)=21, not 14.",
      "In (2x+1)³ the 2 is cubed too, giving 8x³."
    ],
    "transfer": "Estimate 0.98⁶ using three binomial terms, then state whether the true value is slightly larger or smaller and why.",
    "recap": [
      "(a+b)ⁿ terms: C(n,r)aⁿ⁻ʳbʳ.",
      "C(n,r)=n!/(r!(n-r)!), read from Pascal's triangle.",
      "Match the required power to find r.",
      "(1+x)ⁿ≈1+nx+n(n-1)x²/2 for small x; infinite case needs |x|<1."
    ],
    "practice": [
      {
        "prompt": "Evaluate C(7,2).",
        "solution": "C(7,2)=(7×6)/(2×1)=21."
      },
      {
        "prompt": "Expand (1+x)⁵.",
        "solution": "Coefficients 1,5,10,10,5,1 give 1+5x+10x²+10x³+5x⁴+x⁵."
      },
      {
        "prompt": "Find the coefficient of x² in (1+3x)⁶.",
        "solution": "Term=C(6,2)(3x)²=15×9x²=135x², so the coefficient is 135."
      },
      {
        "prompt": "Find the constant term in (x-1/x)⁶.",
        "solution": "Need equal powers: r=3 gives C(6,3)x³(-1/x)³=20×(-1)=-20."
      },
      {
        "prompt": "Expand (2-x)⁴.",
        "solution": "16-4×8x+6×4x²-4×2x³+x⁴=16-32x+24x²-8x³+x⁴."
      },
      {
        "prompt": "Estimate √1.04 using two correction terms.",
        "solution": "(1+0.04)¹ᐟ²≈1+(1/2)(0.04)+(1/2)(-1/2)/2×(0.04)²=1+0.02-0.0002=1.0198."
      }
    ],
    "labTool": "Binomial expansion tool in the Mathematics Laboratory"
  },
  "elementary-maths-12": {
    "prerequisites": [
      "Quadratic formula and surds.",
      "Coordinates and Pythagoras for modulus."
    ],
    "sections": [
      {
        "heading": "When quadratics run out of reals",
        "explanation": "The equation x²+1=0 has no real solution, since squares are nonnegative. Define i by i²=-1; then x=±i solves it. A complex number z=a+bi has real part a and imaginary part b, plotted as point (a,b) on an Argand diagram. Engineers use this form for alternating currents, where size and phase both matter. The real numbers sit inside the complex numbers as a+0i, so nothing familiar is lost. Polar form writes z=r(cosθ+isinθ) with r the modulus and θ the argument; multiplying then multiplies moduli and adds arguments, which explains the rotation effect of i.",
        "checkpoint": "What are the real and imaginary parts of 4-7i?"
      },
      {
        "heading": "Arithmetic with i",
        "explanation": "Add and subtract parts separately: (4-3i)+(-1+5i)=3+2i. Multiply like brackets, replacing i² with -1: (3+2i)(1-4i)=3-12i+2i-8i²=11-10i. Powers cycle: i, -1, -i, 1, then repeat, so i²³=i³=-i because 23=4×5+3. Treat i as a symbol with one special rule and the algebra is familiar. Multiplication by i rotates a point 90° anticlockwise about the origin on the Argand diagram. Applied problems in circuits and signals use complex numbers because phase shifts behave like rotations, and the algebra tracks size and phase together in one quantity. Argand diagrams make conjugate pairs mirror images across the real axis, which is why their sum is twice the real part and purely real.",
        "checkpoint": "Plot 3-2i: which quadrant is it in?"
      },
      {
        "heading": "Conjugate, modulus and division",
        "explanation": "The conjugate of a+bi is a-bi, and z×z̄=a²+b², a real number. The modulus |z|=√(a²+b²) is the distance from the origin; the argument is its angle. Division multiplies top and bottom by the denominator's conjugate: (5+i)/(2-i)=(5+i)(2+i)/5=(9+7i)/5. This is the same conjugate trick used to rationalise surds. Modulus obeys |zw|=|z||w|, so magnitudes multiply even when arguments add. Modulus and argument together locate a complex number as surely as real and imaginary parts, and each form suits different operations.",
        "checkpoint": "Compute i⁴."
      },
      {
        "heading": "Complex roots come in pairs",
        "explanation": "The quadratic formula now always works. x²-4x+13=0 gives x=(4±√(16-52))/2=(4±√-36)/2=2±3i. For real coefficients, complex roots occur as conjugate pairs, and their sum and product match -b/a and c/a: here sum 4, product 13. A negative discriminant no longer means no solutions, only no real ones. Sum and product of roots still work with complex roots, giving a fast check of any solution. That pairing is a reliable final check on every quadratic solution.",
        "checkpoint": "Find |3+4i|."
      }
    ],
    "workedExamples": [
      {
        "title": "Multiply two complex numbers",
        "prompt": "Compute (3+2i)(1-4i).",
        "reasoning": [
          "Expand: 3-12i+2i-8i².",
          "Replace i² with -1: -8i²=+8.",
          "Collect parts: (3+8)+(-12+2)i."
        ],
        "solution": "(3+2i)(1-4i)=11-10i.",
        "result": "The product is 11-10i.",
        "whyItWorks": "Bracket expansion plus i²=-1 is the whole method."
      },
      {
        "title": "Divide using the conjugate",
        "prompt": "Compute (5+i)/(2-i) in the form a+bi.",
        "reasoning": [
          "Multiply top and bottom by conjugate 2+i.",
          "Numerator: (5+i)(2+i)=10+5i+2i+i²=9+7i.",
          "Denominator: (2-i)(2+i)=4+1=5."
        ],
        "solution": "(5+i)/(2-i)=(9+7i)/5=1.8+1.4i.",
        "result": "The quotient is (9+7i)/5.",
        "whyItWorks": "The conjugate makes the denominator real, exactly as with surds."
      },
      {
        "title": "Exam trap: splitting a root of negatives",
        "prompt": "A student writes √-4×√-9=√36=6. Spot and fix the mistake.",
        "reasoning": [
          "Write each root with i: √-4=2i and √-9=3i.",
          "Multiply: 2i×3i=6i².",
          "i²=-1, so the product is -6."
        ],
        "solution": "√-4×√-9=(2i)(3i)=-6. The rule √(ab)=√a√b fails for negative a and b.",
        "result": "The correct product is -6.",
        "whyItWorks": "Convert to i form before multiplying roots of negatives."
      }
    ],
    "guided": [
      {
        "prompt": "Solve x²-4x+13=0.",
        "hints": [
          "Use the quadratic formula with a=1, b=-4, c=13.",
          "Discriminant: 16-52=-36.",
          "√-36=6i; divide by 2."
        ],
        "solution": "x=(4±6i)/2=2±3i. Check sum 4 and product 4+9=13, matching the coefficients.",
        "explanation": "Conjugate roots keep the sum and product real, as real coefficients require."
      }
    ],
    "misconceptions": [
      "i²=-1, but i itself is not -1 and not a real number.",
      "The modulus of a+bi is √(a²+b²), not a+b.",
      "Complex roots of real quadratics come in conjugate pairs, never alone."
    ],
    "transfer": "An impedance is 3+4i ohms. Find its modulus, then compute the current 10/(3+4i) in a+bi form and state its magnitude.",
    "recap": [
      "i²=-1; z=a+bi plots as (a,b).",
      "Multiply by expanding and replacing i².",
      "Conjugate a-bi; z×z̄=a²+b²=|z|².",
      "Divide by multiplying by the conjugate; roots pair as conjugates."
    ],
    "practice": [
      {
        "prompt": "Compute (4-3i)+(-1+5i).",
        "solution": "Add parts: (4-1)+(-3+5)i=3+2i."
      },
      {
        "prompt": "Find the modulus and argument of 6-8i.",
        "solution": "Modulus √(36+64)=10. Argument=arctan(-8/6)≈-53.1° to one decimal place."
      },
      {
        "prompt": "For z=2+3i, compute z×z̄.",
        "solution": "z̄=2-3i, so z×z̄=4+9=13, equal to |z|²."
      },
      {
        "prompt": "Compute (1+i)² and i²³.",
        "solution": "(1+i)²=1+2i+i²=2i. i²³=i³=-i since powers cycle every 4."
      },
      {
        "prompt": "Compute 10/(3+4i) in a+bi form.",
        "solution": "Multiply by conjugate: 10(3-4i)/((3+4i)(3-4i))=10(3-4i)/25=(6-8i)/5."
      },
      {
        "prompt": "Two voltages 3+4i and 5-2i combine. Find the total and its magnitude.",
        "solution": "Total=(3+5)+(4-2)i=8+2i. Magnitude √(64+4)=√68≈8.25 to two decimal places."
      }
    ],
    "labTool": "Complex plane explorer in the Mathematics Laboratory"
  }
};
