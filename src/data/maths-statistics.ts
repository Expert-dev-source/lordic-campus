import type { AcademicLesson } from "./academic-lessons";
import type { DeepLesson } from "./deep-lessons";

export const STATISTICS_LESSONS: AcademicLesson[] = [
  {
    "id": "stats-probability-1",
    "courseId": "stats-probability",
    "module": 1,
    "title": "Data types, collection and presentation",
    "outcome": "Classify data, build frequency tables and choose honest charts.",
    "minutes": 45,
    "lesson": "Statistics turns raw observations into evidence. First classify each variable: categorical data fall in groups, such as faculty or transport mode; numerical data are counts or measurements, such as scores or waiting minutes. Discrete numerical data take separate values, continuous data can take any value in a range. Then organise counts in frequency tables and display them with bar charts, histograms or pie charts chosen to match the data type.",
    "example": "Example data: 20 students timed how long they waited for transport, in minutes. Grouping the times into classes 0 to 4, 5 to 9 and 10 to 14 gave frequencies 4, 11 and 5, so most waits were under 10 minutes.",
    "task": "Record one categorical and one numerical variable about your class, tally each, and justify your chart choice for each variable in one sentence.",
    "questions": [
      {
        "prompt": "Which variable is continuous numerical data?",
        "options": [
          "Faculty of study",
          "Number of siblings",
          "Waiting time in minutes",
          "Transport mode"
        ],
        "answer": 2,
        "why": "Time can take any value in a range, so it is continuous."
      },
      {
        "prompt": "In a class of 20, 11 students waited 5 to 9 minutes. The relative frequency is:",
        "options": [
          "0.11",
          "0.55",
          "11",
          "1.8"
        ],
        "answer": 1,
        "why": "Relative frequency is 11/20 = 0.55."
      },
      {
        "prompt": "A histogram differs from a bar chart because:",
        "options": [
          "It has no axis",
          "Bars touch, showing continuous classes",
          "It uses percentages only",
          "It is always circular"
        ],
        "answer": 1,
        "why": "Touching bars show that classes join without gaps."
      }
    ],
    "terms": [
      "categorical data: values that are group labels",
      "discrete data: separate countable values",
      "continuous data: values anywhere in a range",
      "frequency: how often a value or class occurs",
      "relative frequency: frequency divided by total count"
    ]
  },
  {
    "id": "stats-probability-2",
    "courseId": "stats-probability",
    "module": 2,
    "title": "Measures of centre: mean, median and mode",
    "outcome": "Compute and choose between mean, median, mode and weighted means.",
    "minutes": 50,
    "lesson": "One number often summarises a dataset. The mean x̄ = Σx/n uses every value, so outliers pull it. The median is the middle value after ordering and resists outliers. The mode is the most frequent value and also works for categories. For grouped data, estimate the mean with class midpoints: x̄ ≈ Σfx/Σf. Weighted means multiply each value by its weight, such as course units.",
    "example": "Example exam scores: 42, 55, 58, 60, 60, 64, 67, 70, 72, 88. The mean is 63.6, the median is 62 and the mode is 60; the high score 88 pulls the mean above the median.",
    "task": "For your last five test scores, compute mean and median, then explain which better represents your typical performance and why.",
    "questions": [
      {
        "prompt": "The median of 50, 60, 70, 90 is:",
        "options": [
          "60",
          "65",
          "67.5",
          "70"
        ],
        "answer": 1,
        "why": "Even count: average the middle two, (60 + 70)/2 = 65."
      },
      {
        "prompt": "Which measure is most affected by one very large value?",
        "options": [
          "Mode",
          "Median",
          "Mean",
          "Range of categories"
        ],
        "answer": 2,
        "why": "The mean uses every value, so an outlier pulls it."
      },
      {
        "prompt": "Grouped mean uses class midpoints because:",
        "options": [
          "Exact values inside classes are unknown",
          "Midpoints are always the mode",
          "Frequencies are ignored",
          "It gives the median"
        ],
        "answer": 0,
        "why": "Midpoints stand in for the unknown values in each class."
      }
    ],
    "terms": [
      "mean x̄: sum of values divided by count",
      "median: middle value of ordered data",
      "mode: most frequent value",
      "outlier: a value far from the rest",
      "weighted mean: values weighted by importance such as units"
    ]
  },
  {
    "id": "stats-probability-3",
    "courseId": "stats-probability",
    "module": 3,
    "title": "Dispersion: range, variance, standard deviation and quartiles",
    "outcome": "Measure spread with range, quartiles, variance and standard deviation.",
    "minutes": 55,
    "lesson": "Two classes can share a mean yet differ completely in consistency. Dispersion measures spread. Range is maximum minus minimum. Quartiles split ordered data into quarters; the interquartile range IQR = Q3 − Q1 covers the middle half. Variance averages squared distances from the mean, and standard deviation is its square root, back in original units. Sample variance divides by n − 1, population variance by N.",
    "example": "Example clinic queue lengths on five days: 4, 6, 8, 10, 12 people. Mean is 8, population variance is 8 and population standard deviation is about 2.83 people.",
    "task": "Compute the range and standard deviation of your last five scores and state in one sentence how consistent you are.",
    "questions": [
      {
        "prompt": "Standard deviation is preferred to variance for reporting because:",
        "options": [
          "It is always larger",
          "It is in the original units",
          "It ignores outliers",
          "It needs no mean"
        ],
        "answer": 1,
        "why": "Taking the square root returns spread to the data's units."
      },
      {
        "prompt": "Sample variance divides by n − 1 because:",
        "options": [
          "Samples are smaller",
          "It corrects bias when estimating population variance",
          "It makes values round",
          "The mean is unknown to the examiner"
        ],
        "answer": 1,
        "why": "Using x̄ instead of μ shrinks deviations; n − 1 corrects this."
      },
      {
        "prompt": "IQR = Q3 − Q1 measures spread of:",
        "options": [
          "All data",
          "The middle half",
          "The top quarter",
          "Only outliers"
        ],
        "answer": 1,
        "why": "Quartiles bound the middle 50 percent of ordered data."
      }
    ],
    "terms": [
      "range: maximum minus minimum",
      "quartile: values splitting ordered data into quarters",
      "IQR: Q3 minus Q1, spread of the middle half",
      "variance: mean squared deviation from the mean",
      "standard deviation: square root of variance, in original units"
    ]
  },
  {
    "id": "stats-probability-4",
    "courseId": "stats-probability",
    "module": 4,
    "title": "Probability rules",
    "outcome": "Use addition, multiplication and complement rules for chance events.",
    "minutes": 50,
    "lesson": "Probability measures chance on a scale from 0, impossible, to 1, certain. For equally likely outcomes, P(event) = favourable outcomes / total outcomes. The complement rule gives P(not A) = 1 − P(A). The addition rule, P(A or B) = P(A) + P(B) − P(A and B), avoids double counting overlap. Independent events multiply: P(A and B) = P(A) × P(B). Mutually exclusive events cannot happen together.",
    "example": "Example class of 30: 18 students use a bus, 10 trek, 4 do both. P(bus or trek) = (18 + 10 − 4)/30 = 24/30 = 0.8, so P(neither) = 0.2.",
    "task": "List the sample space for two coin tosses and compute the probability of at least one head two different ways.",
    "questions": [
      {
        "prompt": "P(A) = 0.3, so P(not A) is:",
        "options": [
          "0.3",
          "0.7",
          "1.3",
          "0"
        ],
        "answer": 1,
        "why": "Complement: 1 − 0.3 = 0.7."
      },
      {
        "prompt": "Events that cannot occur together are:",
        "options": [
          "Independent",
          "Mutually exclusive",
          "Complementary always",
          "Equally likely"
        ],
        "answer": 1,
        "why": "Mutually exclusive means P(A and B) = 0."
      },
      {
        "prompt": "For independent A and B, P(A and B) equals:",
        "options": [
          "P(A) + P(B)",
          "P(A) × P(B)",
          "P(A) − P(B)",
          "1 − P(A)"
        ],
        "answer": 1,
        "why": "Independence means multiply the probabilities."
      }
    ],
    "terms": [
      "sample space: all possible outcomes",
      "event: a set of outcomes of interest",
      "complement: the event not happening, probability 1 − P(A)",
      "mutually exclusive: cannot happen together",
      "independent: one event does not change the other's probability"
    ]
  },
  {
    "id": "stats-probability-5",
    "courseId": "stats-probability",
    "module": 5,
    "title": "Conditional probability and Bayes theorem",
    "outcome": "Update probabilities with new information using conditioning and Bayes.",
    "minutes": 55,
    "lesson": "Conditional probability P(A|B) is the probability of A given that B has happened: P(A|B) = P(A and B)/P(B). Conditioning shrinks the sample space to B. Bayes theorem reverses conditioning: P(A|B) = P(B|A)P(A)/P(B), where P(B) is found by total probability over all ways B can occur. Base rates matter: a good test for a rare condition still gives many false positives.",
    "example": "Example class of 100: 60 attended tutorials and 48 of them passed; 40 did not attend and 16 passed. P(pass | attended) = 48/60 = 0.8, while P(attended | passed) = 48/64 = 0.75. Direction matters.",
    "task": "Build a two-way table from any survey you run and compute a conditional probability in both directions, explaining the difference.",
    "questions": [
      {
        "prompt": "P(A|B) is read as:",
        "options": [
          "P(A) given B",
          "P(B) given A",
          "P(A or B)",
          "P(A) times P(B)"
        ],
        "answer": 0,
        "why": "The event after the bar is the given condition."
      },
      {
        "prompt": "In Bayes theorem, P(A) before seeing evidence is the:",
        "options": [
          "Posterior",
          "Likelihood",
          "Prior or base rate",
          "Complement"
        ],
        "answer": 2,
        "why": "The prior is the starting probability before evidence."
      },
      {
        "prompt": "A rare condition with a good test can still give mostly false positives because:",
        "options": [
          "Tests never work",
          "The healthy group is huge, so its small error rate produces many positives",
          "Probability exceeds 1",
          "Sensitivity is irrelevant"
        ],
        "answer": 1,
        "why": "Base rates dominate when the condition is rare."
      }
    ],
    "terms": [
      "conditional probability P(A|B): probability of A given B",
      "prior: probability before new evidence",
      "likelihood: P(evidence | hypothesis)",
      "posterior: updated probability after evidence",
      "base rate: how common something is in the population"
    ]
  },
  {
    "id": "stats-probability-6",
    "courseId": "stats-probability",
    "module": 6,
    "title": "Permutations and combinations",
    "outcome": "Count arrangements and selections, then turn counts into probabilities.",
    "minutes": 50,
    "lesson": "Counting answers 'how many ways' before probability asks 'how likely'. The multiplication principle multiplies choices at each stage. Permutations count arrangements where order matters: P(n,r) = n!/(n−r)!. Combinations count selections where order does not matter: C(n,r) = n!/(r!(n−r)!). Factorial n! = n × (n−1) × ... × 1, with 0! = 1. Probabilities follow as favourable selections over total selections.",
    "example": "Example committee: from 6 men and 4 women choose 3 people. Total ways C(10,3) = 120; all-women committees C(4,3) = 4, so P(all women) = 4/120 ≈ 0.033.",
    "task": "Decide for five situations in your week whether order matters, and count each with the correct formula.",
    "questions": [
      {
        "prompt": "Choosing a committee of 3 from 10 uses:",
        "options": [
          "Permutations",
          "Combinations",
          "Factorials only",
          "Addition rule"
        ],
        "answer": 1,
        "why": "Committee membership has no order, so combinations."
      },
      {
        "prompt": "C(10,3) equals:",
        "options": [
          "720",
          "120",
          "30",
          "1000"
        ],
        "answer": 1,
        "why": "10!/(3!7!) = (10×9×8)/(3×2×1) = 120."
      },
      {
        "prompt": "A 4-digit PIN with repetition allowed has how many possibilities?",
        "options": [
          "5040",
          "10000",
          "24",
          "40"
        ],
        "answer": 1,
        "why": "10 choices at each of 4 positions: 10⁴ = 10000."
      }
    ],
    "terms": [
      "factorial n!: product of integers from n down to 1",
      "permutation: ordered arrangement",
      "combination: unordered selection",
      "multiplication principle: multiply choices at each stage",
      "sample space size: total equally likely outcomes"
    ]
  },
  {
    "id": "stats-probability-7",
    "courseId": "stats-probability",
    "module": 7,
    "title": "Random variables, expectation and variance",
    "outcome": "Summarise chance outcomes with expected value and variance.",
    "minutes": 55,
    "lesson": "A random variable X assigns numbers to outcomes, such as number of heads or daily sales. Its probability distribution lists each value with its probability; probabilities are between 0 and 1 and sum to 1. Expectation E(X) = Σx·P(X=x) is the long-run average. Variance Var(X) = E(X²) − [E(X)]² measures spread, and standard deviation is its square root. E(aX+b) = aE(X)+b and Var(aX+b) = a²Var(X).",
    "example": "Example: X = number of data-bundle purchases a student makes in a week, with P(X=0)=0.1, P(X=1)=0.3, P(X=2)=0.4, P(X=3)=0.2. E(X) = 1.7 purchases and Var(X) = 0.81.",
    "task": "Invent a small game with payouts, compute its expected value, and decide what entry fee would make it fair.",
    "questions": [
      {
        "prompt": "Probabilities in a distribution must:",
        "options": [
          "Sum to 1",
          "Sum to 0",
          "Each exceed 0.5",
          "Increase with x"
        ],
        "answer": 0,
        "why": "All outcomes together are certain, so probabilities sum to 1."
      },
      {
        "prompt": "E(X) is best interpreted as:",
        "options": [
          "The most likely value",
          "The long-run average value",
          "The maximum value",
          "A guaranteed result"
        ],
        "answer": 1,
        "why": "Expectation averages over many repetitions."
      },
      {
        "prompt": "Var(2X+3) in terms of Var(X) is:",
        "options": [
          "2Var(X)+3",
          "4Var(X)",
          "Var(X)+3",
          "6Var(X)"
        ],
        "answer": 1,
        "why": "Adding 3 shifts only; multiplying by 2 scales variance by 4."
      }
    ],
    "terms": [
      "random variable: a number assigned to each outcome",
      "distribution: values with their probabilities",
      "expectation E(X): probability-weighted average",
      "variance Var(X): E(X²) minus [E(X)]²",
      "standard deviation: square root of variance"
    ]
  },
  {
    "id": "stats-probability-8",
    "courseId": "stats-probability",
    "module": 8,
    "title": "Binomial and Poisson distributions",
    "outcome": "Model counts of successes and arrivals with named distributions.",
    "minutes": 55,
    "lesson": "The binomial distribution counts successes in n independent trials with constant success probability p: P(X=r) = C(n,r)p^r(1−p)^(n−r), with mean np and variance np(1−p). The Poisson distribution counts events in an interval at average rate λ: P(X=r) = e^(−λ)λ^r/r!, with mean and variance both λ. Choose binomial for fixed trials, Poisson for arrivals over time or space.",
    "example": "Example: 10 students each pass a quiz with probability 0.3 independently. P(exactly 3 pass) = C(10,3)(0.3)³(0.7)⁷ ≈ 0.267, and the mean number passing is 3.",
    "task": "Decide for three count situations whether binomial or Poisson fits, naming n, p or λ for each.",
    "questions": [
      {
        "prompt": "Binomial trials must be:",
        "options": [
          "Dependent",
          "Independent with constant p",
          "Without outcomes",
          "Always p = 0.5"
        ],
        "answer": 1,
        "why": "Fixed n, independence and constant p define binomial."
      },
      {
        "prompt": "For Poisson with λ = 4, mean and variance are:",
        "options": [
          "4 and 2",
          "4 and 4",
          "2 and 4",
          "16 and 4"
        ],
        "answer": 1,
        "why": "Poisson mean and variance both equal λ."
      },
      {
        "prompt": "P(X ≥ 1) is usually computed as:",
        "options": [
          "P(X=1)",
          "1 − P(X=0)",
          "P(X=0)",
          "λ"
        ],
        "answer": 1,
        "why": "Use the complement: 1 minus probability of none."
      }
    ],
    "terms": [
      "binomial distribution: successes in n independent trials",
      "p: success probability per trial",
      "Poisson distribution: events per interval at rate λ",
      "λ (lambda): average number of events per interval",
      "e ≈ 2.718: base of natural exponentials"
    ]
  },
  {
    "id": "stats-probability-9",
    "courseId": "stats-probability",
    "module": 9,
    "title": "The normal distribution",
    "outcome": "Standardise values with z-scores and read normal probabilities.",
    "minutes": 55,
    "lesson": "The normal distribution is the symmetric bell curve described by mean μ and standard deviation σ, written X ~ N(μ, σ²). About 68 percent of values lie within 1σ of μ, 95 percent within 2σ and 99.7 percent within 3σ. Standardise with z = (x − μ)/σ, then read areas from standard normal tables: Φ(z) = P(Z ≤ z). Areas, not heights, are probabilities.",
    "example": "Example exam scores are modelled as N(60, 10²). A score of 75 has z = 1.5, Φ(1.5) = 0.9332, so P(X > 75) = 1 − 0.9332 = 0.0668, about 6.7 percent.",
    "task": "Convert three of your scores to z-scores using class mean and sd, and state the percentage of students below each.",
    "questions": [
      {
        "prompt": "z = (x − μ)/σ measures:",
        "options": [
          "Distance from mean in standard deviations",
          "Raw distance in marks",
          "Probability directly",
          "Variance"
        ],
        "answer": 0,
        "why": "z counts how many standard deviations x is from μ."
      },
      {
        "prompt": "P(Z ≤ 1.5) from tables is about:",
        "options": [
          "0.0668",
          "0.5000",
          "0.9332",
          "1.5000"
        ],
        "answer": 2,
        "why": "Φ(1.5) = 0.9332, the area left of 1.5."
      },
      {
        "prompt": "About 95 percent of normal values lie within:",
        "options": [
          "1σ of μ",
          "2σ of μ",
          "3σ of μ",
          "0.5σ of μ"
        ],
        "answer": 1,
        "why": "The empirical rule: 68, 95, 99.7 percent within 1, 2, 3 sigma."
      }
    ],
    "terms": [
      "normal distribution N(μ, σ²): bell curve with mean μ, variance σ²",
      "z-score: (x − μ)/σ, distance in standard deviations",
      "Φ(z): standard normal area left of z",
      "standard normal Z: normal with μ = 0, σ = 1",
      "empirical rule: 68-95-99.7 percent within 1, 2, 3 sigma"
    ]
  },
  {
    "id": "stats-probability-10",
    "courseId": "stats-probability",
    "module": 10,
    "title": "Sampling, estimation and confidence intervals",
    "outcome": "Estimate population values from samples with margins of error.",
    "minutes": 55,
    "lesson": "A sample estimates a population parameter: sample mean x̄ estimates μ, sample proportion p̂ estimates p. Sampling variation is measured by standard error: SE = s/√n for means and √(p̂(1−p̂)/n) for proportions. A 95 percent confidence interval is estimate ± 1.96 × SE. Larger samples shrink SE by √n, so quadrupling n halves the margin of error.",
    "example": "Example sample of 36 students: mean weekly transport spending x̄ = ₦6,200 with s = ₦1,200. SE = 1200/6 = ₦200, so a 95 percent interval for μ is 6200 ± 392, that is ₦5,808 to ₦6,592.",
    "task": "Take a quick class sample of one quantity, compute a 95 percent confidence interval, and state what population it claims to describe.",
    "questions": [
      {
        "prompt": "Standard error of the mean is:",
        "options": [
          "s",
          "s/√n",
          "s × n",
          "x̄/n"
        ],
        "answer": 1,
        "why": "SE = s/√n measures sampling variation of x̄."
      },
      {
        "prompt": "Quadrupling sample size does what to margin of error?",
        "options": [
          "Quarters it",
          "Halves it",
          "Doubles it",
          "No change"
        ],
        "answer": 1,
        "why": "SE scales with 1/√n, so 4n gives half the margin."
      },
      {
        "prompt": "A 95 percent confidence interval means:",
        "options": [
          "95 percent of data lie inside",
          "The method captures the true parameter in about 95 percent of repeated samples",
          "μ is random",
          "The sample is 95 percent correct"
        ],
        "answer": 1,
        "why": "Confidence describes the method's long-run capture rate."
      }
    ],
    "terms": [
      "population parameter: true value such as μ or p",
      "sample statistic: estimate such as x̄ or p̂",
      "standard error: standard deviation of a statistic",
      "confidence interval: estimate plus or minus margin of error",
      "margin of error: multiplier times standard error"
    ]
  },
  {
    "id": "stats-probability-11",
    "courseId": "stats-probability",
    "module": 11,
    "title": "Hypothesis testing: an introduction",
    "outcome": "Test claims with null hypotheses, test statistics and p-values.",
    "minutes": 55,
    "lesson": "A hypothesis test weighs evidence against a default claim, the null hypothesis H0, versus an alternative H1. Compute a test statistic measuring how far the sample sits from H0 in standard errors, for example z = (x̄ − μ0)/SE. The p-value is the probability, assuming H0 true, of results at least as extreme. Small p, below significance level α such as 0.05, leads to rejecting H0.",
    "example": "Example: a course claims mean score μ = 60. A sample of 25 students has x̄ = 64 with s = 10, so SE = 2 and z = (64 − 60)/2 = 2.0. Two-sided p ≈ 0.0455, below 0.05, so reject H0 at the 5 percent level.",
    "task": "Write H0 and H1 for a claim about your class, and state in advance what evidence would make you reject H0.",
    "questions": [
      {
        "prompt": "The null hypothesis H0 is:",
        "options": [
          "The claim we hope to prove",
          "The default claim tested against",
          "Always false",
          "The sample mean"
        ],
        "answer": 1,
        "why": "H0 is the starting assumption evidence must overcome."
      },
      {
        "prompt": "A p-value of 0.03 at α = 0.05 leads to:",
        "options": [
          "Accept H0 as proven",
          "Reject H0",
          "Increase α",
          "Ignore the data"
        ],
        "answer": 1,
        "why": "p below α is enough evidence against H0."
      },
      {
        "prompt": "A Type I error is:",
        "options": [
          "Rejecting a true H0",
          "Failing to reject a false H0",
          "A calculation slip",
          "Using α = 0.05"
        ],
        "answer": 0,
        "why": "Type I: false alarm, rejecting H0 when it is true."
      }
    ],
    "terms": [
      "null hypothesis H0: default claim, assumed true for the test",
      "alternative H1: claim evidence may support",
      "test statistic: distance from H0 in standard errors",
      "p-value: probability of results at least as extreme if H0 is true",
      "significance level α: threshold for rejecting H0, often 0.05"
    ]
  },
  {
    "id": "stats-probability-12",
    "courseId": "stats-probability",
    "module": 12,
    "title": "Correlation, regression and statistical interpretation",
    "outcome": "Measure association, fit regression lines and interpret honestly.",
    "minutes": 55,
    "lesson": "Correlation r measures strength and direction of linear association, from −1 to 1. The regression line ŷ = a + bx predicts y from x by least squares, with slope b = r(sy/sx) and intercept a = ȳ − bx̄. r² is the proportion of variation in y explained by x. Correlation does not prove causation, and predictions outside the data range, extrapolation, are risky.",
    "example": "Example data, study hours x and score y for 5 students: (1,45), (2,55), (3,57), (4,68), (5,70). Here r ≈ 0.974 and the regression line is ŷ = 40.1 + 6.3x, predicting about 77.9 at 6 hours.",
    "task": "Scatter your study hours against a recent score with classmates' example data, estimate r by eye, then compute it.",
    "questions": [
      {
        "prompt": "r = −0.85 indicates:",
        "options": [
          "Weak positive association",
          "Strong negative linear association",
          "No association",
          "Causation"
        ],
        "answer": 1,
        "why": "Near −1 means strong downward linear pattern."
      },
      {
        "prompt": "r² = 0.81 means:",
        "options": [
          "81 percent of y variation is explained by x",
          "Slope is 0.81",
          "r is 0.81",
          "81 percent of points are on the line"
        ],
        "answer": 0,
        "why": "r² gives explained proportion of variation."
      },
      {
        "prompt": "Predicting far outside the observed x range is:",
        "options": [
          "Interpolation",
          "Extrapolation, and risky",
          "Always safe",
          "Correlation"
        ],
        "answer": 1,
        "why": "Extrapolation assumes the pattern continues unseen."
      }
    ],
    "terms": [
      "correlation r: strength and direction of linear association, −1 to 1",
      "regression line ŷ = a + bx: least-squares prediction of y from x",
      "slope b: predicted change in y per unit x",
      "r²: proportion of y variation explained by x",
      "residual: actual y minus predicted ŷ"
    ]
  }
];

export const STATISTICS_DEEP: Record<string, DeepLesson> = {
  "stats-probability-1": {
    "prerequisites": [
      "Basic arithmetic and percentages."
    ],
    "sections": [
      {
        "heading": "Start with a question",
        "explanation": "A transport officer asks: how long do students wait? Define the variable (waiting minutes), population (students using that stop) and unit (one student trip) before collecting anything. Vague definitions produce uninterpretable numbers."
      },
      {
        "heading": "Types of data",
        "explanation": "Categorical data are labels: faculty, transport mode. Numerical data are quantities: discrete counts, such as courses failed, or continuous measurements, such as waiting time, anywhere in a range. Type decides which summaries and charts are legal."
      },
      {
        "heading": "Frequency tables",
        "explanation": "A frequency table lists values or classes with counts. Relative frequency is frequency/total; cumulative frequency adds counts up to a class. For continuous data use equal-width classes with no gaps or overlaps, such as 0 to 4, 5 to 9, 10 to 14 minutes.",
        "checkpoint": "Why must classes not overlap?"
      },
      {
        "heading": "Choosing a chart",
        "explanation": "Bar charts suit categories, histograms with touching bars suit continuous classes, pie charts only parts of one whole. Every chart needs a title, labelled axes with units, and bar scales starting at zero; truncated axes exaggerate differences."
      }
    ],
    "workedExamples": [
      {
        "title": "Build a frequency table",
        "prompt": "Example waiting times in minutes for 20 students: 2,3,3,4,5,5,5,6,6,7,7,7,8,8,9,10,10,11,12,14. Group into classes 0 to 4, 5 to 9, 10 to 14 and give relative and cumulative frequencies.",
        "reasoning": [
          "Count values in each class: 0 to 4 has 2,3,3,4, so frequency 4.",
          "5 to 9 has eleven values; 10 to 14 has five. Check 4 + 11 + 5 = 20.",
          "Relative frequencies: 4/20 = 0.20, 11/20 = 0.55, 5/20 = 0.25, summing to 1.",
          "Cumulative frequencies: 4, then 4 + 11 = 15, then 20."
        ],
        "solution": "Frequencies 4, 11, 5; relative frequencies 0.20, 0.55, 0.25; cumulative 4, 15, 20. So 15 of 20 waited at most 9 minutes.",
        "result": "Most waits cluster in the 5 to 9 minute class.",
        "whyItWorks": "Grouping reveals the pattern that a raw list hides, and the checks (totals 20 and 1) catch counting errors."
      },
      {
        "title": "Pie chart angles",
        "prompt": "Example survey of 40 students: 12 buy daily data bundles, 18 weekly, 10 monthly. Find each pie slice angle.",
        "reasoning": [
          "Each student is worth 360/40 = 9 degrees.",
          "Daily: 12 × 9 = 108 degrees. Weekly: 18 × 9 = 162 degrees. Monthly: 10 × 9 = 90 degrees.",
          "Check: 108 + 162 + 90 = 360 degrees."
        ],
        "solution": "Slice angles are 108, 162 and 90 degrees for daily, weekly and monthly bundles.",
        "result": "Weekly bundles take the largest slice, 45 percent.",
        "whyItWorks": "A pie chart works here because the categories are parts of one whole of 40 students."
      },
      {
        "title": "Exam trap: spot and fix the chart",
        "prompt": "A sales chart starts its axis at 90, so bars for 95 and 100 items look like doubling. Spot and fix.",
        "reasoning": [
          "Bar length is what the eye compares.",
          "Starting at 90 makes the visible lengths 5 and 10 units, a false ratio of 2.",
          "The true ratio is 100/95, about 1.05, a 5 percent difference."
        ],
        "solution": "Fix: start the axis at zero so bar lengths match sales.",
        "result": "The chart exaggerated a 5 percent difference into an apparent doubling.",
        "whyItWorks": "Honest scales keep visual ratios equal to numerical ratios."
      }
    ],
    "guided": [
      {
        "prompt": "Design one-day clinic queue data collection: variable, population, classes, chart, one bias to avoid.",
        "hints": [
          "Decide whether you time arrival to being called, in minutes.",
          "Classes of equal width, such as 0 to 9, 10 to 19, suit a histogram.",
          "Bias: timing only in the quiet afternoon understates morning queues."
        ],
        "solution": "Variable: minutes from arrival to being called. Population: all patients that day. Group into 0 to 9, 10 to 19, 20 to 29, 30 or more; draw a histogram. Cover the whole day to avoid bias.",
        "explanation": "Definitions first, then collection, then display: that order prevents uninterpretable numbers."
      }
    ],
    "misconceptions": [
      "Averaging category codes, such as faculty numbers, is meaningless; labels have no size.",
      "A bigger sample is not automatically representative; who was included matters more.",
      "Pie slices must sum to one whole; overlapping categories break the chart."
    ],
    "transfer": "Take a news or social media chart. Identify the data type, check axis start and labels, and rewrite its headline to claim only what it shows.",
    "recap": [
      "Classify data before summarising: categorical, discrete or continuous.",
      "Frequency, relative frequency and cumulative frequency organise raw counts.",
      "Bar charts suit categories, histograms suit continuous classes, pies suit parts of a whole.",
      "Honest titles, units and zero-based bar scales prevent misleading charts."
    ],
    "practice": [
      {
        "prompt": "Classify: blood group, number of children, height in cm.",
        "solution": "Blood group is categorical; number of children is discrete numerical; height is continuous numerical."
      },
      {
        "prompt": "A class 20 to 29 has midpoint and width: find both.",
        "solution": "Midpoint = (20 + 29)/2 = 24.5. Width = 10 units (20 up to but not including 30)."
      },
      {
        "prompt": "Of 50 example shop customers, 15 paid by transfer. Relative frequency and percentage?",
        "solution": "15/50 = 0.30, which is 30 percent."
      },
      {
        "prompt": "Frequencies for classes are 6, 9, 5. Give cumulative frequencies and total.",
        "solution": "Cumulative: 6, 15, 20. Total is 20 observations."
      },
      {
        "prompt": "A pie slice is 25 percent of 200 students. Angle and count?",
        "solution": "Angle = 0.25 × 360 = 90 degrees. Count = 0.25 × 200 = 50 students."
      },
      {
        "prompt": "Why is 'average transport mode' nonsense, and what summary fits instead?",
        "solution": "Modes are labels with no numeric size, so no mean exists. Use the modal category, the most frequent transport mode."
      }
    ],
    "labTool": "Statistics tools in the Mathematics Laboratory: frequency tables and charts"
  },
  "stats-probability-2": {
    "prerequisites": [
      "Ordering numbers and basic fractions."
    ],
    "sections": [
      {
        "heading": "One number for a whole class",
        "explanation": "A lecturer asks how the class performed overall. Listing 80 scores answers nothing; a measure of centre gives a typical value. But 'typical' has three honest versions, mean, median and mode, and choosing badly, or reporting only one, can mislead. This lesson computes all three and judges when each fits."
      },
      {
        "heading": "The mean",
        "explanation": "The mean is x̄ = Σx/n: add all values, divide by how many there are. It uses every value, which suits totals, since total = mean × n. The cost is sensitivity: one extreme score drags the mean toward it. For grouped data, replace each class by its midpoint m and use x̄ ≈ Σfm/Σf, an estimate.",
        "checkpoint": "Why is the grouped mean only an estimate?"
      },
      {
        "heading": "Median and mode",
        "explanation": "Order the data; the median is the middle value, or the average of the two middle values when n is even. Half the data lie at or below it. The mode is the most frequent value; data can have no mode or several. The mode is the only centre that works for categories, such as the commonest transport mode."
      },
      {
        "heading": "Choosing and weighting",
        "explanation": "With skewed data or outliers, such as incomes or waiting times, the median usually represents the typical case better. With symmetric data, mean and median agree. A weighted mean, Σwx/Σw, fits course results where units differ: a 3-unit course counts more than a 1-unit course in a grade point average."
      }
    ],
    "workedExamples": [
      {
        "title": "Mean, median and mode together",
        "prompt": "Example scores: 42, 55, 58, 60, 60, 64, 67, 70, 72, 88. Find all three centres.",
        "reasoning": [
          "Sum: 42 + 55 + 58 + 60 + 60 + 64 + 67 + 70 + 72 + 88 = 636. Mean = 636/10 = 63.6.",
          "Data are ordered; n = 10, so median averages the 5th and 6th values: (60 + 64)/2 = 62.",
          "60 appears twice, more than any other value, so the mode is 60."
        ],
        "solution": "Mean 63.6, median 62, mode 60. The mean exceeds the median because 88 pulls it up.",
        "result": "Typical score is about 62 to 64, depending on the measure.",
        "whyItWorks": "Reporting all three shows both the centre and the pull of the high score."
      },
      {
        "title": "Grouped mean for data usage",
        "prompt": "Example monthly data use in GB, classes 0 to 10, 10 to 20, 20 to 30, 30 to 40 with frequencies 3, 7, 6, 4. Estimate the mean.",
        "reasoning": [
          "Midpoints are 5, 15, 25, 35.",
          "Σfm = 3×5 + 7×15 + 6×25 + 4×35 = 15 + 105 + 150 + 140 = 410.",
          "Σf = 20, so x̄ ≈ 410/20 = 20.5 GB."
        ],
        "solution": "Estimated mean data use is 20.5 GB per month.",
        "result": "About 20.5 GB, an estimate because exact values were grouped away.",
        "whyItWorks": "Midpoints approximate each class, so the result is close but not exact."
      },
      {
        "title": "Exam trap: spot and fix the median",
        "prompt": "A student finds the median of 50, 60, 70, 90 by taking the third value, 70. Spot and fix the error.",
        "reasoning": [
          "With n = 4 there is no single middle value.",
          "The middle two are 60 and 70.",
          "Median = (60 + 70)/2 = 65, not 70."
        ],
        "solution": "Correct median is 65. The student's 70 ignores the even-count rule.",
        "result": "Median 65.",
        "whyItWorks": "Averaging the middle pair puts half the data on each side."
      }
    ],
    "guided": [
      {
        "prompt": "Example scores with units: 70 in a 3-unit course, 60 in a 2-unit course, 80 in a 3-unit course. Find the weighted mean.",
        "hints": [
          "Weights are the units: 3, 2, 3.",
          "Numerator: 3×70 + 2×60 + 3×80.",
          "Divide by total units, 8."
        ],
        "solution": "Σwx = 210 + 120 + 240 = 570. Weighted mean = 570/8 = 71.25.",
        "explanation": "Weighting stops a small course counting as much as a large one."
      }
    ],
    "misconceptions": [
      "The mean is not always 'the average'; median and mode are averages too.",
      "Median does not mean middle of the list as written; order the data first.",
      "A mode can be absent or multiple; forcing one value is wrong."
    ],
    "transfer": "Find a reported 'average' salary, rent or score online. Decide whether mean or median was probably used, and state what extra information would settle it.",
    "recap": [
      "Mean x̄ = Σx/n uses all values and is pulled by outliers.",
      "Median is the ordered middle and resists outliers.",
      "Mode is the most frequent value and suits categories.",
      "Grouped and weighted means use Σfm/Σf and Σwx/Σw."
    ],
    "practice": [
      {
        "prompt": "Mean of example daily shop sales 12, 15, 15, 18, 20, 22 items.",
        "solution": "Sum = 102, n = 6, mean = 102/6 = 17 items."
      },
      {
        "prompt": "Median of 4, 7, 9, 10, 13, 15.",
        "solution": "Ordered already; middle two are 9 and 10, median = 9.5."
      },
      {
        "prompt": "Mode of 3, 5, 5, 6, 5, 7, 8.",
        "solution": "5 appears three times, so the mode is 5."
      },
      {
        "prompt": "Grouped mean: midpoints 5, 15, 25 with frequencies 2, 5, 3.",
        "solution": "Σfm = 10 + 75 + 75 = 160; Σf = 10; mean ≈ 16."
      },
      {
        "prompt": "Five scores have mean 60; four are 50, 55, 65, 70. Find the fifth.",
        "solution": "Total needed = 5 × 60 = 300. Known sum = 240. Fifth score = 60."
      },
      {
        "prompt": "Weighted mean: 80 with weight 2, 50 with weight 3, 70 with weight 1.",
        "solution": "(160 + 150 + 70)/6 = 380/6 ≈ 63.33."
      }
    ],
    "labTool": "Statistics tools in the Mathematics Laboratory: summary statistics"
  },
  "stats-probability-3": {
    "prerequisites": [
      "Mean and median from the previous lesson."
    ],
    "sections": [
      {
        "heading": "Same mean, different story",
        "explanation": "Two shuttle routes average 20 minutes; one takes 18 to 22, the other 5 to 40. For planning they differ. Centre hides risk, so summaries need spread beside them: range, quartiles, variance, standard deviation."
      },
      {
        "heading": "Range and quartiles",
        "explanation": "Range = maximum − minimum is quick but uses only two values, so one outlier dominates. Quartiles split ordered data into quarters: Q1, the median Q2, and Q3. The interquartile range IQR = Q3 − Q1 spans the middle half and resists outliers. Values beyond Q1 − 1.5×IQR or Q3 + 1.5×IQR are flagged as outliers.",
        "checkpoint": "Why does the IQR resist outliers better than the range?"
      },
      {
        "heading": "Variance and standard deviation",
        "explanation": "Variance averages squared deviations from the mean. For a whole population, σ² = Σ(x − μ)²/N. For a sample estimating a population, s² = Σ(x − x̄)²/(n − 1). Standard deviation σ or s is the square root, returning to original units: minutes, marks, people. Larger standard deviation means less consistency."
      },
      {
        "heading": "Comparing spread fairly",
        "explanation": "Comparing standard deviations across different means misleads. Coefficient of variation CV = (s/x̄) × 100 percent compares relative spread. Report centre and spread together, with units, stating sample or population."
      }
    ],
    "workedExamples": [
      {
        "title": "Variance step by step",
        "prompt": "Example queue lengths 4, 6, 8, 10, 12 over five days, the full population. Find variance and standard deviation.",
        "reasoning": [
          "Mean μ = (4 + 6 + 8 + 10 + 12)/5 = 40/5 = 8.",
          "Deviations: −4, −2, 0, 2, 4. Squares: 16, 4, 0, 4, 16, summing to 40.",
          "Population variance σ² = 40/5 = 8. Standard deviation σ = √8 ≈ 2.83 people."
        ],
        "solution": "Variance 8 square-people; standard deviation about 2.83 people. Range is 12 − 4 = 8.",
        "result": "Queues typically differ from the mean of 8 by about 2.83 people.",
        "whyItWorks": "Squaring stops positive and negative deviations cancelling; the root restores units."
      },
      {
        "title": "Quartiles and IQR",
        "prompt": "Example scores ordered: 12, 15, 18, 20, 22, 25, 28, 30, 35. Find Q1, median, Q3 and IQR using the median-of-halves method.",
        "reasoning": [
          "Median is the 5th value, 22.",
          "Lower half 12, 15, 18, 20 has median (15 + 18)/2 = 16.5, so Q1 = 16.5.",
          "Upper half 25, 28, 30, 35 has median (28 + 30)/2 = 29, so Q3 = 29.",
          "IQR = 29 − 16.5 = 12.5 marks."
        ],
        "solution": "Q1 = 16.5, median 22, Q3 = 29, IQR = 12.5. The middle half of scores spans 12.5 marks.",
        "result": "Middle-half spread is 12.5 marks.",
        "whyItWorks": "Quartiles describe spread where most data live, ignoring extremes."
      },
      {
        "title": "Exam trap: population or sample?",
        "prompt": "Data 5, 7, 9 are a sample from a larger group. A student divides by 3 and reports variance 2.67, sd 1.63. Spot and fix.",
        "reasoning": [
          "Mean is 7; squared deviations are 4, 0, 4, summing to 8.",
          "Dividing by n = 3 gives population variance, wrong for a sample estimate.",
          "Sample variance s² = 8/(3 − 1) = 4, so s = 2."
        ],
        "solution": "Correct sample variance is 4 and sample standard deviation is 2. The student understated spread.",
        "result": "s = 2, not 1.63.",
        "whyItWorks": "Dividing by n − 1 corrects the shrinkage caused by using the sample mean."
      }
    ],
    "guided": [
      {
        "prompt": "Example waiting times: 10, 12, 14, 16, 18 minutes, a sample. Find s.",
        "hints": [
          "Mean first: sum is 70, n is 5.",
          "Deviations from 14: −4, −2, 0, 2, 4; square and sum.",
          "Sample variance divides by n − 1 = 4, then take the root."
        ],
        "solution": "Mean 14. Squared deviations sum to 16 + 4 + 0 + 4 + 16 = 40. s² = 40/4 = 10, so s = √10 ≈ 3.16 minutes.",
        "explanation": "Sample spread uses n − 1 in the denominator."
      }
    ],
    "misconceptions": [
      "Standard deviation is not the average distance from the mean; it is a root-mean-square distance.",
      "A large range may come from one outlier, not general inconsistency.",
      "Variance units are squared units; report standard deviation for interpretation."
    ],
    "transfer": "Compare two data bundles or transport routes using mean and standard deviation together, and recommend one for a student who cannot afford surprises.",
    "recap": [
      "Range uses extremes only; IQR covers the middle half.",
      "Variance averages squared deviations; standard deviation restores units.",
      "Population divides by N, sample by n − 1.",
      "Report centre, spread and units together; use CV for relative spread."
    ],
    "practice": [
      {
        "prompt": "Range of example sales from 9 to 27 items.",
        "solution": "Range = 27 − 9 = 18 items."
      },
      {
        "prompt": "Population variance and sd of 2, 4, 6, 8.",
        "solution": "Mean 5. Squared deviations 9, 1, 1, 9 sum to 20. σ² = 20/4 = 5, σ = √5 ≈ 2.24."
      },
      {
        "prompt": "Sample sd of 10, 12, 14, 16, 18.",
        "solution": "Mean 14, squared deviations sum to 40, s² = 40/4 = 10, s ≈ 3.16."
      },
      {
        "prompt": "Quartiles of 5, 8, 10, 12, 15, 18, 20, 24 by median of halves.",
        "solution": "Median = (12 + 15)/2 = 13.5. Q1 = (8 + 10)/2 = 9. Q3 = (18 + 20)/2 = 19. IQR = 10."
      },
      {
        "prompt": "Which is relatively more spread: mean 40, s 6, or mean 45, s 9?",
        "solution": "CVs: 6/40 = 15 percent; 9/45 = 20 percent. The second is relatively more spread."
      },
      {
        "prompt": "With Q1 = 16.5 and Q3 = 29, find outlier fences.",
        "solution": "IQR = 12.5; 1.5 × IQR = 18.75. Fences: 16.5 − 18.75 = −2.25 and 29 + 18.75 = 47.75. Values outside are outliers."
      }
    ],
    "labTool": "Statistics tools in the Mathematics Laboratory: summary statistics"
  },
  "stats-probability-4": {
    "prerequisites": [
      "Fractions, decimals and percentages."
    ],
    "sections": [
      {
        "heading": "Will the bus come on time?",
        "explanation": "You leave early because rain, traffic and queues are uncertain. Probability turns that uncertainty into a number between 0 and 1 that you can calculate with. The skill is not guessing; it is counting outcomes carefully and applying three rules, complement, addition and multiplication, without double counting or assuming independence wrongly."
      },
      {
        "heading": "Counting equally likely outcomes",
        "explanation": "When outcomes are equally likely, P(event) = favourable/total. A fair die has sample space 1 to 6; P(even) = 3/6 = 0.5 and P(prime) = 3/6 = 0.5, since primes are 2, 3, 5. Probabilities must lie between 0 and 1; an answer outside that range is automatically wrong.",
        "checkpoint": "What two checks should every probability answer pass?"
      },
      {
        "heading": "Complement and addition rules",
        "explanation": "P(not A) = 1 − P(A) is often the shortcut: 'at least one' usually means 1 minus 'none'. For 'or', add then subtract the overlap: P(A or B) = P(A) + P(B) − P(A and B). If A and B are mutually exclusive the overlap is 0, so probabilities simply add."
      },
      {
        "heading": "Multiplication and independence",
        "explanation": "For 'and' with independent events, multiply: P(A and B) = P(A) × P(B). Independence means knowing A happened does not change P(B). Two coin tosses are independent; drawing cards without replacement is not, because the pack changes. Check independence from the story, never assume it because multiplication is convenient."
      }
    ],
    "workedExamples": [
      {
        "title": "Addition rule with overlap",
        "prompt": "Example class of 30 students: 18 use a bus, 10 trek, 4 do both on different days. Find P(bus or trek) and P(neither).",
        "reasoning": [
          "P(bus) = 18/30, P(trek) = 10/30, P(both) = 4/30.",
          "P(bus or trek) = (18 + 10 − 4)/30 = 24/30 = 0.8.",
          "P(neither) = 1 − 0.8 = 0.2, which is 6 students."
        ],
        "solution": "P(bus or trek) = 0.8 and P(neither) = 0.2.",
        "result": "80 percent use bus, trek, or both.",
        "whyItWorks": "Subtracting the overlap stops the 4 students being counted twice."
      },
      {
        "title": "At least one head",
        "prompt": "Two fair coins are tossed. Find P(at least one head).",
        "reasoning": [
          "Sample space: HH, HT, TH, TT, each probability 1/4.",
          "Direct count: three outcomes have a head, so P = 3/4 = 0.75.",
          "Complement check: P(no heads) = P(TT) = 0.25, so 1 − 0.25 = 0.75."
        ],
        "solution": "P(at least one head) = 0.75; P(two heads) = 0.25.",
        "result": "At least one head has probability 0.75.",
        "whyItWorks": "'At least one' is usually easiest through the complement, 'none'."
      },
      {
        "title": "Exam trap: exclusive is not independent",
        "prompt": "P(A) = 0.4 and P(B) = 0.5, and A and B are independent. A student adds and claims P(A and B) = 0.9. Spot and fix.",
        "reasoning": [
          "Adding is for 'or', not 'and'.",
          "Independent 'and' multiplies: P(A and B) = 0.4 × 0.5 = 0.2.",
          "Then P(A or B) = 0.4 + 0.5 − 0.2 = 0.7."
        ],
        "solution": "Correct P(A and B) = 0.2 and P(A or B) = 0.7. Mutually exclusive would give P(A and B) = 0, a different condition.",
        "result": "P(A and B) = 0.2.",
        "whyItWorks": "Exclusive means overlap zero; independent means multiply. Confusing them is a classic trap."
      }
    ],
    "guided": [
      {
        "prompt": "Example forecast: P(rain tomorrow) = 0.3. Find P(no rain), and P(rain on both of two independent days with the same probability).",
        "hints": [
          "No rain is the complement.",
          "Both days is an independent 'and', so multiply.",
          "Check both answers lie between 0 and 1."
        ],
        "solution": "P(no rain) = 1 − 0.3 = 0.7. P(rain both days) = 0.3 × 0.3 = 0.09, assuming independence.",
        "explanation": "Complement for 'not', multiplication for independent 'and'."
      }
    ],
    "misconceptions": [
      "A probability of 0.5 does not guarantee half of the next few trials succeed.",
      "Mutually exclusive and independent are different; exclusive events with positive probability are dependent.",
      "Probabilities of all outcomes in a sample space must sum to 1."
    ],
    "transfer": "Take a claim such as '90 percent chance of passing' and list what evidence, base rate and assumptions would make that number trustworthy.",
    "recap": [
      "P(event) = favourable/total for equally likely outcomes, between 0 and 1.",
      "Complement: P(not A) = 1 − P(A); use it for 'at least one'.",
      "Addition: P(A or B) = P(A) + P(B) − P(A and B).",
      "Independent 'and' multiplies; check independence from the story."
    ],
    "practice": [
      {
        "prompt": "Bag with 4 red and 6 blue pens: P(red)?",
        "solution": "P(red) = 4/10 = 0.4."
      },
      {
        "prompt": "Fair die: P(score above 4)?",
        "solution": "Favourable outcomes 5, 6: P = 2/6 = 1/3 ≈ 0.333."
      },
      {
        "prompt": "P(A) = 0.5, P(B) = 0.3, P(A and B) = 0.1. Find P(A or B).",
        "solution": "0.5 + 0.3 − 0.1 = 0.7."
      },
      {
        "prompt": "P(fail) = 0.08 in an example course. P(pass)?",
        "solution": "P(pass) = 1 − 0.08 = 0.92."
      },
      {
        "prompt": "Two dice: P(total 7)?",
        "solution": "Six of 36 outcomes give 7: P = 6/36 = 1/6 ≈ 0.167."
      },
      {
        "prompt": "Independent pass chances 0.8 and 0.9: P(pass both) and P(pass at least one)?",
        "solution": "Both: 0.8 × 0.9 = 0.72. At least one: 1 − 0.2 × 0.1 = 0.98."
      }
    ],
    "labTool": "Statistics tools in the Mathematics Laboratory: probability simulations"
  },
  "stats-probability-5": {
    "prerequisites": [
      "Probability rules from the previous lesson."
    ],
    "sections": [
      {
        "heading": "New information changes the odds",
        "explanation": "Before results day you estimate your pass chance from the whole class. Then you learn you attended every tutorial. Your probability should change, because you now belong to a smaller, better-performing group. Conditional probability formalises this updating, and Bayes theorem handles the harder direction, from evidence back to cause."
      },
      {
        "heading": "Conditioning shrinks the world",
        "explanation": "P(A|B) = P(A and B)/P(B). Intuitively, restrict attention to outcomes where B happened, then ask what fraction also have A. In a two-way table, P(pass | attended) uses only the attended row as denominator. Choosing the wrong denominator is the most common conditional probability error.",
        "checkpoint": "In P(A|B), which event supplies the denominator?"
      },
      {
        "heading": "Total probability and Bayes",
        "explanation": "An event B can arrive through several routes: P(B) = Σ P(B|route) × P(route). Bayes theorem then reverses direction: P(A|B) = P(B|A)P(A)/P(B). The prior P(A) is the base rate, P(B|A) the likelihood, and the result P(A|B) the posterior, your updated belief after evidence."
      },
      {
        "heading": "Why base rates humble good tests",
        "explanation": "Suppose an example condition affects 2 percent of people, a test detects 95 percent of cases and falsely flags 5 percent of healthy people. Most positives still come from the huge healthy group. Ignoring the base rate, and quoting only test accuracy, badly overstates what a positive result means."
      }
    ],
    "workedExamples": [
      {
        "title": "Two directions from one table",
        "prompt": "Example class of 100: 60 attended tutorials, 48 passed; 40 did not attend, 16 passed. Find P(pass | attended), P(pass | not attended) and P(attended | passed).",
        "reasoning": [
          "Attended row: P(pass | attended) = 48/60 = 0.8.",
          "Not attended: P(pass | not attended) = 16/40 = 0.4.",
          "Total passes = 48 + 16 = 64, so P(attended | passed) = 48/64 = 0.75."
        ],
        "solution": "Pass rates are 0.8 with tutorials and 0.4 without; 75 percent of those who passed had attended.",
        "result": "Conditioning direction changes the answer: 0.8 is not 0.75.",
        "whyItWorks": "Each conditional uses its given group as the denominator."
      },
      {
        "title": "Bayes with a screening test",
        "prompt": "Example condition: prevalence 0.02, sensitivity 0.95, false positive rate 0.05. A person tests positive. Find P(condition | positive).",
        "reasoning": [
          "P(positive and condition) = 0.95 × 0.02 = 0.019.",
          "P(positive and healthy) = 0.05 × 0.98 = 0.049. Total P(positive) = 0.068.",
          "Bayes: P(condition | positive) = 0.019/0.068 ≈ 0.279."
        ],
        "solution": "Only about 27.9 percent of positives actually have the condition in this example.",
        "result": "Posterior ≈ 0.279, far below the 95 percent sensitivity.",
        "whyItWorks": "The rare base rate means false positives outnumber true positives."
      },
      {
        "title": "Exam trap: reversed conditional",
        "prompt": "A student hears P(pass | attended) = 0.8 and concludes 80 percent of passing students attended. Spot and fix.",
        "reasoning": [
          "P(pass | attended) conditions on attending; the claim conditions on passing.",
          "From the table, P(attended | passed) = 48/64 = 0.75.",
          "Reversing a conditional needs Bayes or the table, never copying the number."
        ],
        "solution": "Correct figure is 75 percent, not 80 percent. The two conditionals answer different questions.",
        "result": "P(attended | passed) = 0.75.",
        "whyItWorks": "P(A|B) and P(B|A) differ whenever group sizes differ."
      }
    ],
    "guided": [
      {
        "prompt": "A bag has 5 red and 3 blue pens. Two are drawn without replacement. Find P(both red).",
        "hints": [
          "First red: 5/8.",
          "Given one red removed, 4 red remain of 7 pens.",
          "Multiply the conditional probabilities."
        ],
        "solution": "P(both red) = (5/8) × (4/7) = 20/56 = 5/14 ≈ 0.357.",
        "explanation": "Without replacement, the second probability is conditional on the first draw."
      }
    ],
    "misconceptions": [
      "P(A|B) is not P(B|A); reversing needs Bayes theorem.",
      "Test accuracy alone does not give P(condition | positive); base rate is essential.",
      "Independence is the special case P(A|B) = P(A), not the default."
    ],
    "transfer": "Take a medical, spam-filter or fraud-alert claim and identify the prior, likelihood and posterior. State what base rate you would need before trusting it.",
    "recap": [
      "P(A|B) = P(A and B)/P(B); the given event is the denominator.",
      "Total probability sums over all routes to the evidence.",
      "Bayes: posterior = likelihood × prior / P(evidence).",
      "Rare conditions make false positives dominate despite good tests."
    ],
    "practice": [
      {
        "prompt": "P(A and B) = 0.12 and P(B) = 0.4. Find P(A|B).",
        "solution": "P(A|B) = 0.12/0.4 = 0.3."
      },
      {
        "prompt": "Two reds without replacement from 5 red, 3 blue: probability?",
        "solution": "(5/8)(4/7) = 5/14 ≈ 0.357."
      },
      {
        "prompt": "Bayes: prevalence 0.10, sensitivity 0.90, false positive rate 0.10. P(condition | positive)?",
        "solution": "Numerator 0.09; P(positive) = 0.09 + 0.09 = 0.18; posterior = 0.09/0.18 = 0.5."
      },
      {
        "prompt": "Total probability: P(B|A) = 0.8, P(A) = 0.6, P(B|not A) = 0.5, P(not A) = 0.4.",
        "solution": "P(B) = 0.8×0.6 + 0.5×0.4 = 0.48 + 0.20 = 0.68."
      },
      {
        "prompt": "P(A) = 0.5, P(B) = 0.4, P(A and B) = 0.2. Independent?",
        "solution": "P(A)P(B) = 0.2 equals P(A and B), so yes, independent."
      },
      {
        "prompt": "Example shop: machine A makes 70 percent of items with 2 percent defects; B makes 30 percent with 5 percent defects. P(A | defective)?",
        "solution": "Numerator 0.7×0.02 = 0.014. P(defective) = 0.014 + 0.3×0.05 = 0.029. Posterior = 0.014/0.029 ≈ 0.483."
      }
    ],
    "labTool": "Statistics tools in the Mathematics Laboratory: probability simulations"
  },
  "stats-probability-6": {
    "prerequisites": [
      "Probability as favourable over total outcomes."
    ],
    "sections": [
      {
        "heading": "Counting before probability",
        "explanation": "A raffle, a committee, a PIN code: each asks how many outcomes exist before asking how likely one is. Listing works for two coins but collapses for choosing 3 from 10, where there are already 120 committees. Counting principles, factorials, permutations and combinations, give the totals that probability denominators need, and they also expose weak passwords and unfair games."
      },
      {
        "heading": "Multiplication principle and factorials",
        "explanation": "If a task has stages with a, then b, then c choices, total ways = a × b × c. Arranging n distinct items in a row gives n! = n × (n−1) × ... × 1 orders, since choices shrink by one each place. Five books on a shelf: 5! = 120 orders. By convention 0! = 1.",
        "checkpoint": "Why do shelf arrangements multiply shrinking choices?"
      },
      {
        "heading": "Permutations: order matters",
        "explanation": "Choosing and ordering r items from n gives P(n,r) = n!/(n−r)!. Gold, silver and bronze from 8 runners: P(8,3) = 8 × 7 × 6 = 336, because swapping first and second makes a different result. Rankings, codes without repetition and race podiums are permutations."
      },
      {
        "heading": "Combinations: order does not matter",
        "explanation": "Selecting r from n ignoring order gives C(n,r) = n!/(r!(n−r)!). Dividing by r! removes the r! orders of each selection. Committees, lottery tickets and hands of cards are combinations. Note C(n,r) = C(n,n−r): choosing who is in equals choosing who is out. Use whichever side is smaller to shorten arithmetic; C(12,10) is just C(12,2) = 66."
      }
    ],
    "workedExamples": [
      {
        "title": "Committee probability",
        "prompt": "Example group: 6 men and 4 women. A committee of 3 is chosen at random. Find P(all women) and the number with exactly 2 men and 1 woman.",
        "reasoning": [
          "Total committees: C(10,3) = 120.",
          "All women: C(4,3) = 4, so P = 4/120 = 1/30 ≈ 0.033.",
          "Exactly 2 men and 1 woman: C(6,2) × C(4,1) = 15 × 4 = 60 committees."
        ],
        "solution": "P(all women) ≈ 0.033; 60 of 120 committees have 2 men and 1 woman, probability 0.5.",
        "result": "Half of committees are 2 men and 1 woman.",
        "whyItWorks": "Multiply selections from separate groups; divide favourable by total for probability."
      },
      {
        "title": "Podium versus team",
        "prompt": "From 8 athletes, count (a) gold-silver-bronze podiums, (b) 3-person teams.",
        "reasoning": [
          "Podium order matters: P(8,3) = 8 × 7 × 6 = 336.",
          "Team order does not: C(8,3) = 336/3! = 336/6 = 56.",
          "Each team can stand on a podium in 6 orders, explaining the ratio."
        ],
        "solution": "336 podiums but only 56 teams.",
        "result": "Order multiplies the count by 3! = 6.",
        "whyItWorks": "Ask 'does swapping change the outcome' to choose the formula."
      },
      {
        "title": "Exam trap: committee counted as arrangement",
        "prompt": "A student counts committees of 3 from 7 people as P(7,3) = 210. Spot and fix.",
        "reasoning": [
          "A committee {A,B,C} is the same in any order.",
          "Each committee was counted 3! = 6 times.",
          "Correct count: C(7,3) = 210/6 = 35."
        ],
        "solution": "There are 35 committees, not 210. The student used permutations where combinations fit.",
        "result": "C(7,3) = 35.",
        "whyItWorks": "Dividing by r! removes duplicate orders of each selection."
      }
    ],
    "guided": [
      {
        "prompt": "How many distinct arrangements are there of the letters in LEVEL?",
        "hints": [
          "5 letters with repeats: L twice, E twice.",
          "Start with 5! orders, then divide by repeats.",
          "Divide by 2! for L and 2! for E."
        ],
        "solution": "Arrangements = 5!/(2! × 2!) = 120/4 = 30.",
        "explanation": "Repeated letters make some orders identical, so divide them out."
      }
    ],
    "misconceptions": [
      "C(n,r) and P(n,r) differ by r!; using the wrong one inflates counts.",
      "Repetition allowed changes everything: PINs use powers, not permutations.",
      "C(n,0) = 1 and 0! = 1; choosing nothing is one way."
    ],
    "transfer": "Estimate the number of possible passwords under your phone unlock rules, then state how one extra digit or one extra symbol changes the total and therefore the security.",
    "recap": [
      "Multiply choices across stages; n! arranges n distinct items.",
      "Permutations P(n,r) = n!/(n−r)! when order matters.",
      "Combinations C(n,r) = n!/(r!(n−r)!) when it does not.",
      "Probability = favourable selections / total selections."
    ],
    "practice": [
      {
        "prompt": "Compute 6!.",
        "solution": "6! = 6×5×4×3×2×1 = 720."
      },
      {
        "prompt": "Compute P(9,2).",
        "solution": "P(9,2) = 9 × 8 = 72."
      },
      {
        "prompt": "Compute C(12,4).",
        "solution": "(12×11×10×9)/(4×3×2×1) = 11880/24 = 495."
      },
      {
        "prompt": "4-digit PINs: with repetition, and without repetition?",
        "solution": "With: 10⁴ = 10000. Without: 10×9×8×7 = 5040."
      },
      {
        "prompt": "Two students chosen from 8: how many pairs, and P(one specific pair)?",
        "solution": "C(8,2) = 28 pairs; P(specific pair) = 1/28 ≈ 0.036."
      },
      {
        "prompt": "Arrangements of LEVEL?",
        "solution": "5!/(2!2!) = 30, since L and E each repeat twice."
      }
    ]
  },
  "stats-probability-7": {
    "prerequisites": [
      "Probability rules and weighted means."
    ],
    "sections": [
      {
        "heading": "From outcomes to numbers",
        "explanation": "A shopkeeper does not just ask whether customers come; she asks how many, and what that means for stock. A random variable turns outcomes into numbers, and its distribution lists each value with its probability. Two summaries then matter: expectation, the long-run average, and variance, how far results typically stray."
      },
      {
        "heading": "Distributions must check out",
        "explanation": "For discrete X, list values x with P(X=x). Every probability lies between 0 and 1, and they sum to exactly 1, since some value must occur. The cumulative probability P(X ≤ k) adds probabilities up to k. Always run the sum-to-1 check first; it catches most table errors immediately.",
        "checkpoint": "What two checks validate a distribution table?"
      },
      {
        "heading": "Expectation",
        "explanation": "E(X) = Σx·P(X=x) weights each value by its probability, exactly like a weighted mean. It need not be a possible value: a die has E(X) = 3.5. Over many repetitions the average result approaches E(X), which is why casinos, insurers and shops plan around it while single outcomes still vary."
      },
      {
        "heading": "Variance of a random variable",
        "explanation": "Var(X) = E[(X − μ)²] = E(X²) − μ², where μ = E(X). Compute E(X²) by weighting squares, then subtract the squared mean. Standard deviation √Var(X) returns to original units. Scaling rules: E(aX+b) = aE(X)+b, but Var(aX+b) = a²Var(X); adding a constant shifts location, not spread."
      }
    ],
    "workedExamples": [
      {
        "title": "Expectation and variance from a table",
        "prompt": "Example X = weekly bundle purchases: values 0,1,2,3 with probabilities 0.1, 0.3, 0.4, 0.2. Find E(X), Var(X) and sd.",
        "reasoning": [
          "Check: 0.1 + 0.3 + 0.4 + 0.2 = 1. Good.",
          "E(X) = 0×0.1 + 1×0.3 + 2×0.4 + 3×0.2 = 1.7.",
          "E(X²) = 0 + 1×0.3 + 4×0.4 + 9×0.2 = 0.3 + 1.6 + 1.8 = 3.7.",
          "Var(X) = 3.7 − 1.7² = 3.7 − 2.89 = 0.81; sd = √0.81 = 0.9."
        ],
        "solution": "E(X) = 1.7 purchases, Var(X) = 0.81, sd = 0.9 purchases.",
        "result": "Average 1.7 purchases, typically within about 0.9 of that.",
        "whyItWorks": "Weight values, then squares, by the same probabilities."
      },
      {
        "title": "Is the game worth it?",
        "prompt": "Example game: pay to play; win ₦500 with probability 0.2, lose ₦100 with probability 0.8. Find expected gain.",
        "reasoning": [
          "Let X be gain: +500 with p = 0.2, −100 with p = 0.8.",
          "E(X) = 500×0.2 + (−100)×0.8 = 100 − 80 = 20.",
          "Positive expectation means the player gains ₦20 per game on average in the long run."
        ],
        "solution": "Expected gain is ₦20 per game, so the game favours the player at these terms.",
        "result": "E(X) = +₦20.",
        "whyItWorks": "Expectation compares probability-weighted wins against losses."
      },
      {
        "title": "Exam trap: E(X²) is not [E(X)]²",
        "prompt": "Using the bundle example, a student writes Var(X) = 3.7 − 3.7 = 0 by squaring E(X) wrongly as E(X²). Spot and fix.",
        "reasoning": [
          "E(X²) = 3.7 weights squared values.",
          "[E(X)]² = 1.7² = 2.89 squares the average.",
          "Var(X) = 3.7 − 2.89 = 0.81, not 0; X clearly varies."
        ],
        "solution": "Correct variance is 0.81. Variance zero would mean X never changes.",
        "result": "Var(X) = 0.81.",
        "whyItWorks": "Average of squares exceeds square of average whenever values spread out."
      }
    ],
    "guided": [
      {
        "prompt": "For the bundle example, find P(X ≤ 1) and E(2X + 3).",
        "hints": [
          "P(X ≤ 1) adds probabilities for 0 and 1.",
          "Use E(aX+b) = aE(X) + b with E(X) = 1.7.",
          "Variance would scale by a², but only expectation is asked."
        ],
        "solution": "P(X ≤ 1) = 0.1 + 0.3 = 0.4. E(2X + 3) = 2×1.7 + 3 = 6.4.",
        "explanation": "Cumulative probabilities add; expectation follows linear changes."
      }
    ],
    "misconceptions": [
      "E(X) need not be an attainable value, like 3.5 for a die.",
      "Positive expectation does not guarantee winning any single game.",
      "Var(aX+b) = a²Var(X); the +b does not change spread."
    ],
    "transfer": "Model one uncertain quantity in your week, such as transport cost, as a distribution. Compute E(X) and sd, and budget using both.",
    "recap": [
      "Distributions list values and probabilities summing to 1.",
      "E(X) = Σx·P(X=x) is the long-run average.",
      "Var(X) = E(X²) − [E(X)]²; sd is its square root.",
      "E(aX+b) = aE(X)+b and Var(aX+b) = a²Var(X)."
    ],
    "practice": [
      {
        "prompt": "E(X) for a fair die.",
        "solution": "(1+2+3+4+5+6)/6 = 21/6 = 3.5."
      },
      {
        "prompt": "Var(X) and sd for a fair die.",
        "solution": "E(X²) = (1+4+9+16+25+36)/6 = 91/6 ≈ 15.17. Var = 15.17 − 12.25 ≈ 2.92. sd ≈ 1.71."
      },
      {
        "prompt": "X = 10, 20, 30 with probabilities 0.5, 0.3, 0.2: E(X) and Var(X)?",
        "solution": "E(X) = 5 + 6 + 6 = 17. E(X²) = 50 + 120 + 180 = 350. Var = 350 − 289 = 61."
      },
      {
        "prompt": "Probabilities 0.2, 0.35, 0.25 and one missing: find it.",
        "solution": "Missing = 1 − 0.80 = 0.20."
      },
      {
        "prompt": "If E(X) = 1.7 and Var(X) = 0.81, find E(2X+3) and Var(2X+3).",
        "solution": "E = 2×1.7 + 3 = 6.4. Var = 4×0.81 = 3.24."
      },
      {
        "prompt": "Bundle example: P(X ≥ 2)?",
        "solution": "P(X ≥ 2) = 0.4 + 0.2 = 0.6, or 1 − P(X ≤ 1) = 1 − 0.4 = 0.6."
      }
    ],
    "labTool": "Statistics tools in the Mathematics Laboratory: probability simulations"
  },
  "stats-probability-8": {
    "prerequisites": [
      "Combinations and random variables."
    ],
    "sections": [
      {
        "heading": "Two counting stories",
        "explanation": "How many of 10 students pass? How many patients arrive this hour? Both count events, but the setups differ. Fixed trials with success or failure give the binomial distribution. Arrivals over time with an average rate give the Poisson distribution. Naming the story correctly chooses the formula before any arithmetic."
      },
      {
        "heading": "Binomial distribution",
        "explanation": "X ~ B(n,p) needs fixed n, independent trials, two outcomes, constant p. P(X=r) = C(n,r)p^r(1−p)^(n−r): choose which trials succeed, multiply success and failure probabilities. Mean E(X) = np, variance Var(X) = np(1−p). Probabilities over r = 0 to n sum to 1, a useful check.",
        "checkpoint": "List the four binomial conditions."
      },
      {
        "heading": "Poisson distribution",
        "explanation": "X ~ Poisson(λ) counts events in an interval where events occur independently at constant average rate λ, such as clinic arrivals per hour or calls per day. P(X=r) = e^(−λ)λ^r/r!. Mean and variance both equal λ. If the interval doubles, λ doubles; rescale λ before calculating."
      },
      {
        "heading": "Choosing and computing",
        "explanation": "Ask: is there a fixed number of trials? Binomial. Events per time or area with a rate? Poisson. For 'at least one', use 1 − P(X=0); for 'at most', add terms. Keep p for success and q = 1−p for failure straight; swapping them is the classic error. Always sanity-check that probabilities lie between 0 and 1 and that means match the story."
      }
    ],
    "workedExamples": [
      {
        "title": "Binomial probability",
        "prompt": "Example: 10 students, each passes independently with p = 0.3. Find P(exactly 3 pass), mean and sd.",
        "reasoning": [
          "P(X=3) = C(10,3)(0.3)³(0.7)⁷ = 120 × 0.027 × 0.0823543.",
          "120 × 0.027 = 3.24; 3.24 × 0.0823543 ≈ 0.267.",
          "Mean = np = 3. Variance = np(1−p) = 10×0.3×0.7 = 2.1; sd = √2.1 ≈ 1.45."
        ],
        "solution": "P(exactly 3 pass) ≈ 0.267. Expect 3 passes, sd about 1.45.",
        "result": "P(X=3) ≈ 0.267.",
        "whyItWorks": "Combination counts arrangements; powers weight successes and failures."
      },
      {
        "title": "Poisson arrivals at a clinic",
        "prompt": "Example: patients arrive at average rate λ = 4 per hour. Find P(no arrivals) and P(exactly 2) in an hour.",
        "reasoning": [
          "P(X=0) = e^(−4) × 4⁰/0! = e^(−4) ≈ 0.0183.",
          "P(X=2) = e^(−4) × 4²/2! = 0.0183 × 8 ≈ 0.1465.",
          "P(at least one) = 1 − 0.0183 ≈ 0.9817."
        ],
        "solution": "P(none) ≈ 0.018, P(exactly 2) ≈ 0.147, P(at least one) ≈ 0.982.",
        "result": "An empty hour is rare at this rate.",
        "whyItWorks": "Poisson probabilities use e^(−λ) scaled by λ^r/r!."
      },
      {
        "title": "Exam trap: p and q swapped",
        "prompt": "n = 5, p = 0.2. A student computes P(at least one success) = 1 − 0.2⁵ ≈ 0.9997. Spot and fix.",
        "reasoning": [
          "At least one success = 1 − P(no successes).",
          "No successes means all failures: q⁵ where q = 0.8, so 0.8⁵ = 0.32768.",
          "Correct: 1 − 0.32768 = 0.67232 ≈ 0.672."
        ],
        "solution": "Correct probability is about 0.672, not 0.9997. The student used p where q belongs.",
        "result": "P(at least one) ≈ 0.672.",
        "whyItWorks": "'None' always uses the failure probability q = 1 − p."
      }
    ],
    "guided": [
      {
        "prompt": "Example: X ~ B(10, 0.3). Estimate P(X ≤ 1) using P(X=0) and P(X=1).",
        "hints": [
          "P(X=0) = 0.7¹⁰ ≈ 0.0282.",
          "P(X=1) = C(10,1)(0.3)(0.7)⁹ ≈ 0.1211.",
          "Add the two probabilities."
        ],
        "solution": "P(X ≤ 1) ≈ 0.0282 + 0.1211 = 0.1493, about 14.9 percent.",
        "explanation": "'At most' adds the included terms one by one."
      }
    ],
    "misconceptions": [
      "Binomial needs constant p; changing probabilities break the model.",
      "Poisson λ must match the interval asked about; rescale for longer periods.",
      "Mean np is an average, not a guaranteed count."
    ],
    "transfer": "Model arrivals at a campus shop or clinic for one hour as Poisson. State λ, compute one probability in full, and name two real conditions that would make the model fail.",
    "recap": [
      "Binomial: P(X=r) = C(n,r)p^r q^(n−r), mean np, variance npq.",
      "Poisson: P(X=r) = e^(−λ)λ^r/r!, mean and variance λ.",
      "Fixed trials suggest binomial; rates over intervals suggest Poisson.",
      "'At least one' equals 1 − P(X=0)."
    ],
    "practice": [
      {
        "prompt": "X ~ B(6, 0.5): P(X=3)?",
        "solution": "C(6,3)(0.5)⁶ = 20/64 = 0.3125."
      },
      {
        "prompt": "X ~ B(8, 0.25): mean and variance?",
        "solution": "Mean = 2. Variance = 8×0.25×0.75 = 1.5."
      },
      {
        "prompt": "Poisson λ = 3: P(X=1)?",
        "solution": "e^(−3) × 3 ≈ 0.0498 × 3 ≈ 0.149."
      },
      {
        "prompt": "Poisson λ = 2: P(X=0) and P(X ≥ 1)?",
        "solution": "P(X=0) = e^(−2) ≈ 0.135. P(X ≥ 1) ≈ 0.865."
      },
      {
        "prompt": "X ~ B(4, 0.1): P(at least one success)?",
        "solution": "1 − 0.9⁴ = 1 − 0.6561 = 0.3439."
      },
      {
        "prompt": "Poisson λ = 5: P(X=5)?",
        "solution": "e^(−5) × 5⁵/5! = 0.00674 × 3125/120 ≈ 0.175."
      }
    ],
    "labTool": "Statistics tools in the Mathematics Laboratory: distribution calculators"
  },
  "stats-probability-9": {
    "prerequisites": [
      "Mean, standard deviation and probability."
    ],
    "sections": [
      {
        "heading": "Why the bell curve appears",
        "explanation": "Heights, measurement errors and large exam cohorts often cluster around a centre with symmetric tails. The normal model captures this with two numbers, μ for location and σ for spread. Once data are approximately normal, one standard table answers every probability question, whatever the original units."
      },
      {
        "heading": "Standardising with z",
        "explanation": "Convert any value with z = (x − μ)/σ. Positive z is above the mean, negative below, and size counts standard deviations. Tables give Φ(z) = P(Z ≤ z), the area to the left. By symmetry Φ(−z) = 1 − Φ(z). Draw the curve, shade the wanted area, then choose table values.",
        "checkpoint": "Why does the sign of z matter before using tables?"
      },
      {
        "heading": "Areas are probabilities",
        "explanation": "P(X > x) = 1 − Φ(z). P(a < X < b) = Φ(z_b) − Φ(z_a). The empirical rule gives quick checks: about 68 percent within μ ± σ, 95 percent within μ ± 2σ, 99.7 percent within μ ± 3σ. A computed probability far from these benchmarks signals an error."
      },
      {
        "heading": "Working backwards",
        "explanation": "Sometimes the probability is given and the cutoff is wanted. Find z from tables in reverse, then unstandardise: x = μ + zσ. Top 10 percent means area left is 0.90, giving z ≈ 1.28. Always state whether the cutoff is a minimum or maximum in context."
      }
    ],
    "workedExamples": [
      {
        "title": "Above a score",
        "prompt": "Example scores X ~ N(60, 10²). Find P(X > 75).",
        "reasoning": [
          "Standardise: z = (75 − 60)/10 = 1.5.",
          "Table value: Φ(1.5) = 0.9332 is the area below 75.",
          "P(X > 75) = 1 − 0.9332 = 0.0668."
        ],
        "solution": "About 6.68 percent of students score above 75 in this model.",
        "result": "P(X > 75) ≈ 0.067.",
        "whyItWorks": "Shade the right tail; subtract the left area from 1."
      },
      {
        "title": "Between two scores",
        "prompt": "With X ~ N(60, 10²), find P(50 < X < 70).",
        "reasoning": [
          "z for 50: (50 − 60)/10 = −1.0, Φ(−1.0) = 0.1587.",
          "z for 70: (70 − 60)/10 = 1.0, Φ(1.0) = 0.8413.",
          "P = 0.8413 − 0.1587 = 0.6826."
        ],
        "solution": "About 68.3 percent score between 50 and 70, matching the empirical rule for μ ± σ.",
        "result": "P(50 < X < 70) ≈ 0.683.",
        "whyItWorks": "Between-areas subtract left areas at each endpoint."
      },
      {
        "title": "Exam trap: sign of z",
        "prompt": "A student computes P(X < 50) for X ~ N(60, 10²) as Φ(1.0) = 0.8413. Spot and fix.",
        "reasoning": [
          "50 is below the mean 60, so z must be negative: z = −1.0.",
          "Φ(−1.0) = 1 − Φ(1.0) = 1 − 0.8413 = 0.1587.",
          "Sanity check: below-average cutoff should capture under half, and 0.1587 does."
        ],
        "solution": "Correct P(X < 50) ≈ 0.159. The student dropped the negative sign and got the complement.",
        "result": "P(X < 50) ≈ 0.159.",
        "whyItWorks": "Check z sign against the mean before reading tables."
      }
    ],
    "guided": [
      {
        "prompt": "With X ~ N(60, 10²), find the cutoff for the top 10 percent of scores.",
        "hints": [
          "Top 10 percent means area left of cutoff is 0.90.",
          "Reverse tables: Φ(1.28) ≈ 0.8997, so z ≈ 1.28.",
          "Unstandardise: x = μ + zσ."
        ],
        "solution": "x = 60 + 1.28×10 = 72.8. Scores of about 73 or more are in the top 10 percent.",
        "explanation": "Reverse the table, then reverse the standardisation."
      }
    ],
    "misconceptions": [
      "The height of the curve is not a probability; area is.",
      "N(μ, σ²) takes variance as second number; do not insert σ there by mistake in notation.",
      "Normal model probabilities are approximations; real scores are bounded and discrete."
    ],
    "transfer": "Take a roughly bell-shaped dataset, such as class scores, and compare the actual percentage within μ ± σ with the 68 percent prediction.",
    "recap": [
      "X ~ N(μ, σ²); z = (x − μ)/σ standardises values.",
      "Φ(z) is area left of z; right tails use 1 − Φ(z).",
      "Between-areas subtract: Φ(z_b) − Φ(z_a).",
      "68-95-99.7 rule checks answers; reverse tables for cutoffs."
    ],
    "practice": [
      {
        "prompt": "X ~ N(100, 15²): P(X < 115)?",
        "solution": "z = (115 − 100)/15 = 1.0. Φ(1.0) = 0.8413, so P ≈ 0.841."
      },
      {
        "prompt": "X ~ N(100, 15²): P(X > 115)?",
        "solution": "z = 1.0, Φ(1.0) = 0.8413. P = 1 − 0.8413 = 0.1587."
      },
      {
        "prompt": "X ~ N(100, 15²): P(85 < X < 115)?",
        "solution": "z values −1.0 and 1.0. Φ(1.0) − Φ(−1.0) = 0.8413 − 0.1587 = 0.6826."
      },
      {
        "prompt": "X ~ N(100, 15²): P(X > 130)?",
        "solution": "z = 2.0, Φ(2.0) = 0.9772. P = 0.0228."
      },
      {
        "prompt": "X ~ N(100, 15²): P(X < 70)?",
        "solution": "z = −2.0, Φ(−2.0) = 0.0228."
      },
      {
        "prompt": "Cutoff for top 2.5 percent when X ~ N(100, 15²)?",
        "solution": "Area left 0.975 gives z = 1.96. x = 100 + 1.96×15 = 129.4."
      }
    ],
    "labTool": "Statistics tools in the Mathematics Laboratory: normal distribution calculator"
  },
  "stats-probability-10": {
    "prerequisites": [
      "Mean, standard deviation and normal areas."
    ],
    "sections": [
      {
        "heading": "Learning about many from few",
        "explanation": "You cannot survey every student, so you sample some and estimate the rest. Estimation is honest only with an error margin attached. This lesson builds confidence intervals: a range of plausible parameter values, with width controlled by sample size and variability."
      },
      {
        "heading": "Statistics estimate parameters",
        "explanation": "Population mean μ and proportion p are fixed but unknown. Sample mean x̄ and proportion p̂ vary from sample to sample around them. Random sampling matters: a convenience sample of friends biases x̄ no matter how large it grows. Bias is not cured by sample size.",
        "checkpoint": "Why does a bigger biased sample not fix bias?"
      },
      {
        "heading": "Standard error",
        "explanation": "The standard deviation of x̄ across repeated samples is the standard error, SE = s/√n. For proportions, SE = √(p̂(1−p̂)/n). SE shrinks with √n: quadrupling n halves it. Do not confuse SE, variation of the mean, with s, variation of individuals; they differ by √n."
      },
      {
        "heading": "Confidence intervals",
        "explanation": "A 95 percent interval is estimate ± 1.96 × SE, using the normal value leaving 2.5 percent in each tail. Interpretation: the method captures the true parameter in about 95 percent of repeated samples. Wider intervals, such as 99 percent with multiplier 2.576, trade precision for confidence."
      }
    ],
    "workedExamples": [
      {
        "title": "Interval for a mean",
        "prompt": "Example sample: n = 36 students, x̄ = ₦6,200 weekly transport spending, s = ₦1,200. Give a 95 percent confidence interval for μ.",
        "reasoning": [
          "SE = s/√n = 1200/√36 = 1200/6 = ₦200.",
          "Margin = 1.96 × 200 = ₦392.",
          "Interval: 6200 − 392 to 6200 + 392, that is ₦5,808 to ₦6,592."
        ],
        "solution": "We are 95 percent confident μ lies between ₦5,808 and ₦6,592, assuming a random sample.",
        "result": "95 percent CI: ₦5,808 to ₦6,592.",
        "whyItWorks": "Estimate plus or minus 1.96 standard errors."
      },
      {
        "title": "Interval for a proportion",
        "prompt": "Example survey: 40 of 100 students prefer weekly bundles, p̂ = 0.40. Give a 95 percent interval for p.",
        "reasoning": [
          "SE = √(0.4×0.6/100) = √0.0024 ≈ 0.049.",
          "Margin = 1.96 × 0.049 ≈ 0.096.",
          "Interval: 0.40 − 0.096 to 0.40 + 0.096, about 0.304 to 0.496."
        ],
        "solution": "True proportion plausibly lies between about 30.4 and 49.6 percent.",
        "result": "95 percent CI: 0.304 to 0.496.",
        "whyItWorks": "Proportion intervals use √(p̂(1−p̂)/n) as standard error."
      },
      {
        "title": "Exam trap: s instead of SE",
        "prompt": "A student builds the transport interval as 6200 ± 1.96×1200 = 6200 ± 2352. Spot and fix.",
        "reasoning": [
          "1200 is s, spread of individual spending.",
          "The interval needs SE = s/√n = 200, spread of the mean.",
          "Correct margin: 1.96 × 200 = 392, not 2352."
        ],
        "solution": "Correct interval is ₦5,808 to ₦6,592. The student overstated uncertainty sixfold, exactly √36.",
        "result": "Margin ₦392, not ₦2,352.",
        "whyItWorks": "Divide by √n: means vary less than individuals."
      }
    ],
    "guided": [
      {
        "prompt": "How large a sample gives margin of error ₦300 when s ≈ ₦1,500 at 95 percent confidence?",
        "hints": [
          "Margin = 1.96 × s/√n; solve for n.",
          "n = (1.96 × s/margin)².",
          "Round up to a whole student."
        ],
        "solution": "n = (1.96×1500/300)² = (9.8)² = 96.04, so sample at least 97 students.",
        "explanation": "Sample size comes from inverting the margin formula, rounding up."
      }
    ],
    "misconceptions": [
      "A confidence interval is about the parameter, not where 95 percent of data lie.",
      "Non-random samples can be precisely wrong; size does not remove bias.",
      "Halving margin needs four times the sample, not double."
    ],
    "transfer": "Find a reported poll or survey result with a margin of error. Reconstruct its standard error and judge whether the headline claim survives the interval.",
    "recap": [
      "x̄ estimates μ and p̂ estimates p; random sampling prevents bias.",
      "SE = s/√n for means; √(p̂(1−p̂)/n) for proportions.",
      "95 percent CI: estimate ± 1.96 × SE.",
      "Margin shrinks with √n; quadrupling n halves it."
    ],
    "practice": [
      {
        "prompt": "SE when s = 20 and n = 25.",
        "solution": "SE = 20/√25 = 20/5 = 4."
      },
      {
        "prompt": "95 percent CI: x̄ = 50, s = 10, n = 100.",
        "solution": "SE = 1. Margin = 1.96. Interval 48.04 to 51.96."
      },
      {
        "prompt": "Sample size for margin 3 when s = 15, 95 percent.",
        "solution": "n = (1.96×15/3)² = 9.8² = 96.04, so 97."
      },
      {
        "prompt": "Margin for p̂ = 0.5, n = 400, 95 percent.",
        "solution": "SE = √(0.25/400) = 0.025. Margin = 1.96×0.025 = 0.049."
      },
      {
        "prompt": "99 percent CI: x̄ = 62, SE = 2.",
        "solution": "Margin = 2.576×2 = 5.152. Interval 56.85 to 67.15."
      },
      {
        "prompt": "SE for s = 12 at n = 36 and n = 144.",
        "solution": "12/6 = 2 and 12/12 = 1. Quadrupling n halved SE."
      }
    ],
    "labTool": "Statistics tools in the Mathematics Laboratory: confidence interval calculator"
  },
  "stats-probability-11": {
    "prerequisites": [
      "Sampling, standard error and normal areas."
    ],
    "sections": [
      {
        "heading": "Is the improvement real?",
        "explanation": "A new tutorial claims to raise scores. Sample mean rises, but samples wobble anyway. Hypothesis testing asks: if nothing truly changed, how surprising is this sample? Only when the result would be rare under 'no effect' do we credit the tutorial. This protects against chasing noise."
      },
      {
        "heading": "Setting up hypotheses",
        "explanation": "H0 states no effect or the claimed value, such as μ = 60. H1 states the alternative: μ ≠ 60 for two-sided tests, or μ > 60 when only improvement matters. Choose sidedness before seeing data. The significance level α, often 0.05, is the false-alarm rate you accept."
      },
      {
        "heading": "Test statistic and p-value",
        "explanation": "Standardise the gap: z = (x̄ − μ0)/SE counts standard errors from H0. The p-value converts z to probability: assuming H0 true, chance of a result at least as extreme. Two-sided tests double the tail area. Small p means H0 struggles to explain the data.",
        "checkpoint": "Why do two-sided tests double the tail area?"
      },
      {
        "heading": "Decisions and errors",
        "explanation": "If p ≤ α, reject H0; otherwise fail to reject, which is not proof H0 is true. Type I error rejects a true H0, probability α. Type II error misses a real effect. Statistical significance also is not practical importance: tiny effects can be significant in huge samples."
      }
    ],
    "workedExamples": [
      {
        "title": "Two-sided z test",
        "prompt": "Example claim μ = 60. Sample n = 25, x̄ = 64, s = 10. Test at α = 0.05, two-sided.",
        "reasoning": [
          "H0: μ = 60. H1: μ ≠ 60. SE = 10/√25 = 2.",
          "z = (64 − 60)/2 = 2.0.",
          "Table: Φ(2.0) = 0.9772, tail = 0.0228. Two-sided p = 2 × 0.0228 = 0.0455.",
          "p = 0.0455 ≤ 0.05, so reject H0."
        ],
        "solution": "Evidence suggests the true mean differs from 60 at the 5 percent level.",
        "result": "z = 2.0, p ≈ 0.046, reject H0.",
        "whyItWorks": "Distance in standard errors, converted to a tail probability."
      },
      {
        "title": "Failing to reject",
        "prompt": "Same claim μ = 60, but sample x̄ = 61.5, SE = 2. Test at α = 0.05.",
        "reasoning": [
          "z = (61.5 − 60)/2 = 0.75.",
          "Φ(0.75) = 0.7734, tail = 0.2266. Two-sided p ≈ 0.453.",
          "p = 0.453 > 0.05, so fail to reject H0."
        ],
        "solution": "A mean of 61.5 is unsurprising if μ = 60; evidence is too weak to reject.",
        "result": "z = 0.75, p ≈ 0.453, do not reject H0.",
        "whyItWorks": "Failing to reject means insufficient evidence, not proof of no effect."
      },
      {
        "title": "Exam trap: p-value misread",
        "prompt": "A student says p = 0.0455 means 'there is a 4.55 percent chance H0 is true'. Spot and fix.",
        "reasoning": [
          "p assumes H0 true from the start; it cannot then give H0's probability.",
          "p is the chance of data this extreme given H0, not chance of H0 given data.",
          "Correct reading: if μ really were 60, samples this far off occur about 4.55 percent of the time."
        ],
        "solution": "The student's statement reverses the conditional, the same error as reversing P(A|B).",
        "result": "p = P(extreme data | H0), not P(H0 | data).",
        "whyItWorks": "Conditioning direction matters in testing exactly as in Bayes."
      }
    ],
    "guided": [
      {
        "prompt": "Example claim: half of students prefer weekly bundles, p = 0.5. Sample of 100 gives p̂ = 0.58. Test two-sided at α = 0.05.",
        "hints": [
          "SE under H0: √(0.5×0.5/100) = 0.05.",
          "z = (0.58 − 0.5)/0.05.",
          "Φ(1.6) = 0.9452; double the tail."
        ],
        "solution": "z = 1.6. Two-sided p = 2×(1 − 0.9452) = 0.1096 > 0.05, so fail to reject H0.",
        "explanation": "Proportion tests use the H0 value in the standard error."
      }
    ],
    "misconceptions": [
      "Failing to reject H0 does not prove H0 true.",
      "p-value is not the probability that H0 is true.",
      "Significant does not mean important; check effect size too."
    ],
    "transfer": "Find a headline claiming a treatment, app or study method 'works'. State H0, H1, and what p-value and effect size you would demand.",
    "recap": [
      "H0 is the default; H1 is the alternative, sidedness chosen first.",
      "z = (x̄ − μ0)/SE measures distance in standard errors.",
      "p-value: probability of results at least as extreme if H0 holds.",
      "Reject H0 when p ≤ α; errors are Type I and Type II."
    ],
    "practice": [
      {
        "prompt": "z when x̄ = 58, μ0 = 60, SE = 2; two-sided p?",
        "solution": "z = −1.0. Φ(1.0) = 0.8413, tail 0.1587, p = 0.317. Do not reject at 0.05."
      },
      {
        "prompt": "Critical z values for two-sided α = 0.05.",
        "solution": "Reject when |z| > 1.96, since Φ(1.96) = 0.9750."
      },
      {
        "prompt": "Two-sided p for z = 2.5.",
        "solution": "Φ(2.5) = 0.9938, tail 0.0062, p ≈ 0.0124."
      },
      {
        "prompt": "What does α = 0.05 control?",
        "solution": "Type I error rate: 5 percent chance of rejecting a true H0."
      },
      {
        "prompt": "Proportion test: p̂ = 0.58, p0 = 0.5, n = 100.",
        "solution": "SE = 0.05, z = 1.6, two-sided p ≈ 0.110. Fail to reject."
      },
      {
        "prompt": "One-sided p for z = 1.8, H1: μ > μ0.",
        "solution": "p = 1 − Φ(1.8) = 1 − 0.9641 = 0.0359. Reject at α = 0.05."
      }
    ],
    "labTool": "Statistics tools in the Mathematics Laboratory: hypothesis test calculator"
  },
  "stats-probability-12": {
    "prerequisites": [
      "Mean, standard deviation and scatter thinking."
    ],
    "sections": [
      {
        "heading": "Do study hours predict scores?",
        "explanation": "Students suspect more study means higher scores. Statistics separates three questions: how strong is the association, what line predicts scores, and does studying cause the gain? Correlation answers the first, regression the second, and only careful design, not r alone, answers the third."
      },
      {
        "heading": "Correlation coefficient",
        "explanation": "r = [nΣxy − ΣxΣy] / √([nΣx² − (Σx)²][nΣy² − (Σy)²]). Values near 1 or −1 show strong linear association, positive or negative; near 0 shows weak linear association, though a curve may still exist. r has no units and ignores which variable is which.",
        "checkpoint": "Why can r near 0 hide a strong curved relationship?"
      },
      {
        "heading": "Regression line",
        "explanation": "Least squares chooses ŷ = a + bx minimising squared residuals. Slope b = [nΣxy − ΣxΣy]/[nΣx² − (Σx)²], also r(sy/sx); intercept a = ȳ − bx̄, so the line passes through (x̄, ȳ). Slope units are y per x: marks per study hour. Predict only within or near observed x."
      },
      {
        "heading": "Interpretation and traps",
        "explanation": "r² states explained variation: r = 0.9 gives r² = 0.81, so 81 percent explained, 19 percent not. Correlation never proves causation; a third variable, such as prior preparation, may drive both. Outliers can inflate or destroy r, so always plot the scatter diagram first."
      }
    ],
    "workedExamples": [
      {
        "title": "Correlation from sums",
        "prompt": "Example data x = 1,2,3,4,5 hours; y = 45,55,57,68,70 marks. Compute r.",
        "reasoning": [
          "Sums: Σx = 15, Σy = 295, Σxy = 948, Σx² = 55, Σy² = 17823, n = 5.",
          "Numerator: 5×948 − 15×295 = 4740 − 4425 = 315.",
          "Denominator: √([5×55 − 225][5×17823 − 295²]) = √(50 × 2090) = √104500 ≈ 323.26.",
          "r = 315/323.26 ≈ 0.974."
        ],
        "solution": "r ≈ 0.974, a very strong positive linear association in this example data.",
        "result": "r ≈ 0.974.",
        "whyItWorks": "Sums formula standardises covariance by both spreads."
      },
      {
        "title": "Regression line and prediction",
        "prompt": "For the same example data, find ŷ = a + bx and predict at x = 6 hours.",
        "reasoning": [
          "Slope b = 315/50 = 6.3 marks per hour, reusing the numerator and x term.",
          "x̄ = 3, ȳ = 59. Intercept a = 59 − 6.3×3 = 59 − 18.9 = 40.1.",
          "Line: ŷ = 40.1 + 6.3x. At x = 6, ŷ = 40.1 + 37.8 = 77.9."
        ],
        "solution": "Predicted score at 6 study hours is about 77.9 marks, slight extrapolation beyond x = 5, so treat cautiously.",
        "result": "ŷ = 40.1 + 6.3x; prediction 77.9.",
        "whyItWorks": "Slope is marks per hour; intercept anchors the line through (x̄, ȳ)."
      },
      {
        "title": "Exam trap: correlation as causation",
        "prompt": "Ice-cream sales and drowning incidents rise together in example data, r = 0.9. A student concludes ice cream causes drowning. Spot and fix.",
        "reasoning": [
          "r = 0.9 shows association; r² = 0.81 explained variation.",
          "Hot weather plausibly drives both swimming and ice-cream buying: a lurking variable.",
          "Causation needs controlled comparison, not correlation alone."
        ],
        "solution": "Correct conclusion: the variables are strongly associated, probably through season and temperature. No causal claim follows from r.",
        "result": "Association yes, causation unproven.",
        "whyItWorks": "Third variables and reverse causation break causal readings of r."
      }
    ],
    "guided": [
      {
        "prompt": "A regression line is ŷ = 10 + 2x. Predict y at x = 7, and find the residual if actual y = 27.",
        "hints": [
          "Substitute x = 7 into the line.",
          "Residual = actual − predicted.",
          "Positive residual means the point lies above the line."
        ],
        "solution": "ŷ = 10 + 14 = 24. Residual = 27 − 24 = 3, so the actual value is 3 above prediction.",
        "explanation": "Residuals measure prediction error point by point."
      }
    ],
    "misconceptions": [
      "r measures linear association only; curves can give r near 0.",
      "Correlation does not imply causation; check lurking variables.",
      "Extrapolating beyond observed x assumes an untested pattern."
    ],
    "transfer": "Take two variables from your week, collect at least eight example pairs, plot them, compute r, and write one honest sentence about causation.",
    "recap": [
      "r runs from −1 to 1; sign gives direction, size gives strength.",
      "Regression ŷ = a + bx predicts y; slope is y-change per x-unit.",
      "r² is the proportion of y variation explained by x.",
      "Plot first, beware outliers, extrapolation and causal claims."
    ],
    "practice": [
      {
        "prompt": "r and line for x = 2,4,6,8; y = 10,14,18,22.",
        "solution": "Points lie on y = 6 + 2x exactly, so r = 1 and ŷ = 6 + 2x."
      },
      {
        "prompt": "r and line for x = 1,2,3,4; y = 20,16,12,8.",
        "solution": "Perfect downward line y = 24 − 4x, so r = −1."
      },
      {
        "prompt": "Predict with ŷ = 10 + 2x at x = 7.",
        "solution": "ŷ = 10 + 14 = 24."
      },
      {
        "prompt": "If r = −0.6, find r² and interpret.",
        "solution": "r² = 0.36, so 36 percent of y variation is explained by x; association is negative."
      },
      {
        "prompt": "Slope when r = 0.8, sy = 10, sx = 2.",
        "solution": "b = r(sy/sx) = 0.8 × 5 = 4 y-units per x-unit."
      },
      {
        "prompt": "Residual when predicted ŷ = 65 and actual y = 70.",
        "solution": "Residual = 70 − 65 = 5; actual exceeds prediction by 5."
      }
    ],
    "labTool": "Statistics tools in the Mathematics Laboratory: correlation and regression"
  }
};
