import type { AcademicLesson } from "./academic-lessons";
import type { DeepLesson } from "./deep-lessons";

export const AI_LESSONS: AcademicLesson[] = [
  {
    "id": "ai-ml-1",
    "courseId": "ai-ml",
    "module": 1,
    "title": "What AI and machine learning actually are",
    "outcome": "Distinguish AI, machine learning and rule-based programs, with honest examples.",
    "minutes": 55,
    "lesson": "Artificial intelligence is the broad goal of machines doing tasks that seem to need intelligence, such as understanding language or recognising images. Machine learning is one approach: instead of hand-writing every rule, you show a program many examples and it adjusts internal numbers to fit patterns in them. The result is a model, useful within limits and only as good as its data.",
    "example": "A spam filter learns from thousands of labelled emails which word patterns predict spam, rather than a programmer listing every spam phrase by hand.",
    "task": "List five apps you use. For each, say whether the smart behaviour is likely hand-written rules, a learned model, or both, and give your evidence. Mark guesses as guesses.",
    "questions": [
      {
        "prompt": "Machine learning differs from rule-based programming because...",
        "options": [
          "It uses no data",
          "Patterns are learned from examples instead of every rule being hand-written",
          "It never makes mistakes",
          "It needs no computer"
        ],
        "answer": 1,
        "why": "Learning from examples is the defining difference."
      },
      {
        "prompt": "A trained model is...",
        "options": [
          "A set of adjusted numbers plus the code that applies them",
          "A human brain copy",
          "Always correct",
          "A database of answers"
        ],
        "answer": 0,
        "why": "Training adjusts numbers; the model applies them to new inputs."
      },
      {
        "prompt": "A calculator adding numbers is best described as...",
        "options": [
          "Machine learning",
          "A rule-based program",
          "A neural network",
          "Training data"
        ],
        "answer": 1,
        "why": "Addition follows fixed hand-written rules, nothing is learned."
      }
    ],
    "terms": [
      "Artificial intelligence",
      "Machine learning",
      "Model",
      "Training",
      "Rules",
      "Pattern"
    ]
  },
  {
    "id": "ai-ml-2",
    "courseId": "ai-ml",
    "module": 2,
    "title": "Data, features and labels",
    "outcome": "Structure a dataset as rows, features and labels, and spot messy data early.",
    "minutes": 60,
    "lesson": "Machine learning runs on data organised as examples. Each row is one example, such as one student. Features are the input columns the model may use, like hours studied and attendance. The label is the answer to predict, like pass or fail. Data quality decides the ceiling: wrong, missing or biased data produces a model that faithfully learns the mess.",
    "example": "To predict whether a student passes, features might be attendance, assignment average and hours studied, while the label is the final pass or fail result.",
    "task": "Design a dataset to predict whether a hostel listing gets booked. List rows, at least five features with types, the label, and three ways the data could be messy or misleading.",
    "questions": [
      {
        "prompt": "In a dataset predicting exam pass, the label is...",
        "options": [
          "Hours studied",
          "Attendance",
          "Pass or fail result",
          "Student name"
        ],
        "answer": 2,
        "why": "The label is the answer the model learns to predict."
      },
      {
        "prompt": "A feature is...",
        "options": [
          "An input column the model uses",
          "The final answer",
          "A chart colour",
          "The test set"
        ],
        "answer": 0,
        "why": "Features are inputs; the label is the target."
      },
      {
        "prompt": "Missing values should be...",
        "options": [
          "Ignored silently",
          "Handled deliberately, such as filling, flagging or dropping with a reason",
          "Replaced with the label",
          "Hidden from reports"
        ],
        "answer": 1,
        "why": "Deliberate handling with a recorded reason keeps results trustworthy."
      }
    ],
    "terms": [
      "Dataset",
      "Feature",
      "Label",
      "Row",
      "Missing value",
      "Data quality"
    ]
  },
  {
    "id": "ai-ml-3",
    "courseId": "ai-ml",
    "module": 3,
    "title": "Training, testing and overfitting",
    "outcome": "Split data honestly and recognise overfitting before it fools you.",
    "minutes": 60,
    "lesson": "A model must be judged on data it has never seen. So you split examples into a training set it learns from and a test set kept aside for final measurement. Overfitting is memorising training examples, noise included, so training scores look great while new data exposes the model. The gap between training and test performance is the warning light.",
    "example": "A student who memorises past questions word for word scores perfectly on them, then struggles with fresh questions testing the same ideas. Models overfit the same way.",
    "task": "Take 100 rows of any small dataset you create. Split 80 for training and 20 for testing in Python, shuffle first with a fixed seed, and print the sizes. Explain why the test rows must stay untouched until the end.",
    "questions": [
      {
        "prompt": "Why keep a test set aside?",
        "options": [
          "To train faster",
          "To measure performance on unseen data honestly",
          "To store backups",
          "To make files bigger"
        ],
        "answer": 1,
        "why": "Only unseen data estimates real-world performance."
      },
      {
        "prompt": "Overfitting shows as...",
        "options": [
          "Low training and test scores",
          "High training score, much lower test score",
          "Equal scores everywhere",
          "No predictions"
        ],
        "answer": 1,
        "why": "Memorising training data fails to generalise."
      },
      {
        "prompt": "Shuffling before splitting matters because...",
        "options": [
          "It looks tidy",
          "Ordered data could put one kind of example all in test",
          "Computers require it",
          "It changes labels"
        ],
        "answer": 1,
        "why": "Shuffling mixes kinds evenly across both sets."
      }
    ],
    "terms": [
      "Training set",
      "Test set",
      "Overfitting",
      "Underfitting",
      "Generalisation",
      "Validation"
    ]
  },
  {
    "id": "ai-ml-4",
    "courseId": "ai-ml",
    "module": 4,
    "title": "Classification and regression",
    "outcome": "Choose between predicting categories and predicting numbers, and build a first simple model by hand.",
    "minutes": 65,
    "lesson": "Supervised learning predicts a label from features. When the label is a category, such as pass or fail, it is classification. When the label is a number, such as a score or price, it is regression. The choice shapes the model, the error measure and how you explain results. Many real systems combine both: classify first, then estimate an amount.",
    "example": "Predicting whether a student passes is classification; predicting their exact score out of 100 is regression. Same data, different question.",
    "task": "For five campus problems, state classification or regression, the label, and one feature set. Then hand-build a tiny rule-based classifier for pass prediction and count its errors on ten invented students, labelling them as invented practice data.",
    "questions": [
      {
        "prompt": "Predicting a hostel price in naira is...",
        "options": [
          "Classification",
          "Regression",
          "Clustering",
          "A rule"
        ],
        "answer": 1,
        "why": "Price is a number, so it is regression."
      },
      {
        "prompt": "Predicting pass or fail is...",
        "options": [
          "Regression",
          "Classification",
          "Sorting",
          "Encoding"
        ],
        "answer": 1,
        "why": "Pass and fail are categories: classification."
      },
      {
        "prompt": "A baseline model is...",
        "options": [
          "The best possible model",
          "A simple reference, like always predicting the majority class",
          "A neural network",
          "The test set"
        ],
        "answer": 1,
        "why": "Baselines show whether your model beats a trivial strategy."
      }
    ],
    "terms": [
      "Classification",
      "Regression",
      "Supervised learning",
      "Threshold",
      "Prediction",
      "Baseline"
    ]
  },
  {
    "id": "ai-ml-5",
    "courseId": "ai-ml",
    "module": 5,
    "title": "Evaluation metrics that tell the truth",
    "outcome": "Compute accuracy, precision, recall, F1, MAE and RMSE, and choose metrics that match the cost of errors.",
    "minutes": 70,
    "lesson": "One number rarely tells the story. For classification, accuracy hides which errors happen; precision and recall separate false alarms from misses, and F1 balances them. For regression, MAE gives the typical miss in real units while RMSE punishes large misses harder. Choose metrics by asking what each error costs the people affected.",
    "example": "A spam filter with high precision rarely hides real mail; one with high recall catches almost all spam. You usually trade one against the other.",
    "task": "Using the confusion counts from this lesson, recompute every metric in Python yourself. Then invent counts for a hostel fraud detector and argue which metric matters most, with costs named.",
    "questions": [
      {
        "prompt": "Precision answers...",
        "options": [
          "Of all real positives, how many did we catch?",
          "Of all predicted positives, how many were right?",
          "How fast is the model?",
          "How big is the data?"
        ],
        "answer": 1,
        "why": "Precision is about the trustworthiness of positive predictions."
      },
      {
        "prompt": "Recall answers...",
        "options": [
          "Of all real positives, how many did we catch?",
          "Of predicted positives, how many were right?",
          "The average error",
          "The training time"
        ],
        "answer": 0,
        "why": "Recall measures coverage of the real positives."
      },
      {
        "prompt": "MAE of errors 2, -3, 1 is...",
        "options": [
          "0",
          "2",
          "6",
          "3"
        ],
        "answer": 1,
        "why": "Absolute values 2, 3, 1 average to 2."
      }
    ],
    "terms": [
      "Accuracy",
      "Precision",
      "Recall",
      "F1 score",
      "Confusion matrix",
      "MAE",
      "RMSE"
    ]
  },
  {
    "id": "ai-ml-6",
    "courseId": "ai-ml",
    "module": 6,
    "title": "Python data analysis workflow",
    "outcome": "Load, inspect, clean and summarise data in Python before any modelling.",
    "minutes": 65,
    "lesson": "Most machine learning time is data work, not modelling. The workflow: load the data, inspect shape and samples, check types and missing values, clean with recorded rules, summarise distributions, then split and model. Python with lists and dictionaries teaches the ideas; libraries like pandas speed them up once installed on your own machine.",
    "example": "Before predicting hostel prices, you inspect the listings: how many rows, which prices are missing, whether one listing costs a billion naira by typo.",
    "task": "Create a small CSV of twelve hostel listings yourself, load it with Python csv module, print row count, missing prices and mean price. Record every cleaning decision in comments. Label the data as your own practice data.",
    "questions": [
      {
        "prompt": "The first step with a new dataset is...",
        "options": [
          "Train a model",
          "Inspect shape, samples, types and missing values",
          "Delete outliers",
          "Publish results"
        ],
        "answer": 1,
        "why": "Inspection prevents modelling on misunderstood data."
      },
      {
        "prompt": "The median is preferred over the mean when...",
        "options": [
          "Data is clean",
          "Extreme outliers would drag the mean",
          "There are few rows",
          "Labels are text"
        ],
        "answer": 1,
        "why": "The median resists extreme values."
      },
      {
        "prompt": "Min-max normalising 60 with min 40 and max 80 gives...",
        "options": [
          "0.5",
          "20",
          "1.5",
          "0.75"
        ],
        "answer": 0,
        "why": "(60 - 40) / (80 - 40) equals 0.5."
      }
    ],
    "terms": [
      "CSV",
      "Inspect",
      "Summary statistics",
      "Median",
      "Outlier",
      "pandas"
    ]
  },
  {
    "id": "ai-ml-7",
    "courseId": "ai-ml",
    "module": 7,
    "title": "Neural networks: an honest intuition",
    "outcome": "Explain neurons, layers, activation and training without mystique.",
    "minutes": 65,
    "lesson": "A neural network is layers of simple calculations. Each neuron multiplies inputs by weights, adds a bias, and passes the sum through a bending function called an activation. Stacked layers let the network build complex patterns from simple ones. Training adjusts millions of weights by gradient descent: measure error, compute which way each weight should move, step a little, repeat.",
    "example": "An image network's first layer detects edges, later layers combine edges into shapes, and final layers vote on what the picture shows.",
    "task": "Compute one neuron by hand and in Python with the numbers from this lesson. Then describe, in plain words, what changes when you add a hidden layer. No library needed; small arithmetic only.",
    "questions": [
      {
        "prompt": "A neuron computes...",
        "options": [
          "A database query",
          "Weighted sum of inputs plus bias, passed through an activation",
          "A random guess",
          "A sorted list"
        ],
        "answer": 1,
        "why": "Weighted sum, bias, activation: that is the whole neuron."
      },
      {
        "prompt": "Activation functions matter because without them...",
        "options": [
          "The network is too fast",
          "Stacked layers collapse into one straight-line calculation",
          "Weights vanish",
          "Data doubles"
        ],
        "answer": 1,
        "why": "The bend lets layers build genuinely complex patterns."
      },
      {
        "prompt": "Gradient descent training does what repeatedly?",
        "options": [
          "Deletes data",
          "Steps weights a little in the direction that reduces error",
          "Adds layers",
          "Shuffles labels"
        ],
        "answer": 1,
        "why": "Small error-reducing steps, repeated, fit the network."
      }
    ],
    "terms": [
      "Neuron",
      "Weight",
      "Bias",
      "Activation",
      "Layer",
      "Gradient descent"
    ]
  },
  {
    "id": "ai-ml-8",
    "courseId": "ai-ml",
    "module": 8,
    "title": "Using AI APIs responsibly",
    "outcome": "Call a hosted AI model through an API with keys kept secret, costs watched and output verified.",
    "minutes": 60,
    "lesson": "Many AI features come from hosted models reached through an API: you send a request with your key, the provider runs the model, you receive generated text or predictions. This is fast to build with, but brings duties: protect the key, respect rate limits and cost, send only necessary data, and verify output before users act on it.",
    "example": "A study-help feature sends a student's question to a language model API and shows the answer labelled as AI-generated, with sources checked by the student.",
    "task": "Design, on paper, an AI study assistant feature: request shape, what data you will not send, where the key lives, cost guardrails, and how answers are labelled and checked. Do not paste any real key anywhere.",
    "questions": [
      {
        "prompt": "An API key should live...",
        "options": [
          "In frontend JavaScript",
          "In a server-side environment variable, never shipped to browsers",
          "In the README",
          "In screenshots"
        ],
        "answer": 1,
        "why": "Shipped keys get copied and abused at your cost."
      },
      {
        "prompt": "AI-generated answers should be...",
        "options": [
          "Presented as verified fact",
          "Labelled and checked before users rely on them",
          "Hidden from users",
          "Trusted when confident"
        ],
        "answer": 1,
        "why": "Generated text can be fluent and wrong; verification is your job."
      },
      {
        "prompt": "Rate limits exist to...",
        "options": [
          "Slow students down",
          "Protect the service and cap usage and cost",
          "Improve spelling",
          "Replace testing"
        ],
        "answer": 1,
        "why": "Limits bound abuse, cost and overload."
      }
    ],
    "terms": [
      "API",
      "API key",
      "Rate limit",
      "Prompt",
      "Token",
      "Verification"
    ]
  },
  {
    "id": "ai-ml-9",
    "courseId": "ai-ml",
    "module": 9,
    "title": "Bias, privacy and safety in ML systems",
    "outcome": "Spot biased data, protect personal data and design human oversight for consequential predictions.",
    "minutes": 65,
    "lesson": "Models learn the world as recorded in data, including its unfairness. If past decisions were biased, predictions repeat the bias at scale. Personal data in training sets creates privacy duties, and confident wrong outputs create safety duties. Responsible ML means measuring performance across groups, minimising personal data, and keeping humans accountable for consequential decisions.",
    "example": "A hiring model trained on past hires from one group learns to favour that group, even if nobody programmed discrimination into it.",
    "task": "Take a loan or admissions prediction idea. List who could be harmed by each error type, which groups you would measure performance for, what personal data you would refuse to collect, and where a human must decide.",
    "questions": [
      {
        "prompt": "Model bias often comes from...",
        "options": [
          "The computer's opinions",
          "Biased or unrepresentative training data and labels",
          "Too much testing",
          "Fast hardware"
        ],
        "answer": 1,
        "why": "Data records past decisions, including unfair ones."
      },
      {
        "prompt": "Measuring performance overall only can hide...",
        "options": [
          "Speed",
          "Much worse performance for one group",
          "File size",
          "Nothing"
        ],
        "answer": 1,
        "why": "Group-level metrics expose hidden harm."
      },
      {
        "prompt": "For consequential decisions like loans, the model should...",
        "options": [
          "Decide alone silently",
          "Support a human who remains accountable, with reasons and appeal",
          "Hide its inputs",
          "Never be tested"
        ],
        "answer": 1,
        "why": "Accountability, explanation and appeal protect people."
      }
    ],
    "terms": [
      "Bias",
      "Fairness",
      "Privacy",
      "Consent",
      "Human oversight",
      "Accountability"
    ]
  },
  {
    "id": "ai-ml-10",
    "courseId": "ai-ml",
    "module": 10,
    "title": "Capstone project and careers in AI",
    "outcome": "Plan and present an end-to-end ML capstone, and map realistic career paths.",
    "minutes": 70,
    "lesson": "A capstone proves the full workflow: a real question, honest data, a baseline, a model, evaluation with the right metrics, and a clear report of limits. Careers in AI span data analysis, ML engineering, data science and product roles, all built on programming, statistics and communication. A small finished project with honest numbers beats grand claims.",
    "example": "Predicting which library books will be in demand, evaluated against a simple baseline and reported with error counts, is a complete capstone story.",
    "task": "Write your capstone plan: question, data source and permission, features and label, baseline, model choice, metrics, fairness checks and report outline. Then list three portfolio pieces you will finish this year.",
    "questions": [
      {
        "prompt": "A strong capstone starts with...",
        "options": [
          "The biggest model available",
          "A clear question and a baseline to beat",
          "Scraped data without permission",
          "A perfect accuracy claim"
        ],
        "answer": 1,
        "why": "Question plus baseline frames honest evaluation."
      },
      {
        "prompt": "Which skill set do AI careers share?",
        "options": [
          "Only mathematics",
          "Programming, statistics and communication",
          "Only design",
          "Memorised APIs"
        ],
        "answer": 1,
        "why": "All three legs support real AI work."
      },
      {
        "prompt": "Your model does not beat the baseline. The honest move is...",
        "options": [
          "Hide the baseline",
          "Report it, analyse why, and improve data or features",
          "Change the test set",
          "Round up accuracy"
        ],
        "answer": 1,
        "why": "Negative results reported honestly are professional work."
      }
    ],
    "terms": [
      "Capstone",
      "Baseline",
      "Portfolio",
      "Data science",
      "ML engineering",
      "Communication"
    ]
  }
];

export const AI_DEEP: Record<string, DeepLesson> = {
  "ai-ml-1": {
    "prerequisites": [
      "You can write basic Python: variables, lists and functions.",
      "You know averages and percentages from school maths."
    ],
    "sections": [
      {
        "heading": "AI is the goal, ML is one method",
        "explanation": "AI names the ambition: systems that perceive, decide or generate. Machine learning is a method for reaching part of it by learning from data. Older AI used hand-written expert rules; modern systems mix learned models with ordinary code for menus, payments and safety checks. Most products you use are mostly normal software with a model inside.",
        "code": "rules: if message contains \"free money\": spam\nlearned: model weighs hundreds of word patterns from labelled examples",
        "output": "Two ways to catch spam; the learned one adapts to new phrasing.",
        "checkpoint": "Which parts of a banking app should never be a learned model?"
      },
      {
        "heading": "Learning means adjusting numbers",
        "explanation": "A model starts with numbers that are wrong. Training shows it examples, measures how wrong its predictions are, and nudges the numbers to reduce the error, thousands of times. Nothing magical is stored: no understanding, just numbers that happen to capture patterns. That is why models fail on inputs unlike their training examples.",
        "code": "prediction = w * hours_studied + b\n# training adjusts w and b so predictions match past scores better",
        "output": "Two numbers learned from past student data.",
        "checkpoint": "What happens when a model meets inputs unlike its training data?"
      },
      {
        "heading": "Where ML fits and where it does not",
        "explanation": "ML suits pattern tasks with plentiful examples and tolerable errors: recommendations, spam filtering, speech transcription. It suits exact, high-stakes or rule-clear tasks badly: account balances, exam pass marks set by policy, anything needing a guaranteed answer. Choosing not to use ML is often the engineering-correct answer.",
        "code": "good fit: flag likely spam for review\nbad fit: compute a student's exact account balance",
        "output": "Pattern guessing versus exact arithmetic.",
        "checkpoint": "Name a campus task for each column."
      },
      {
        "heading": "Honest expectations",
        "explanation": "Models produce probabilities and best guesses, not truth. A confident output can be wrong, especially outside the training distribution. Professionals report measured performance on held-out data, state limits, and keep humans in charge where errors harm people. Any claim of perfect accuracy deserves suspicion, not celebration.",
        "code": "honest: correct on 87 of 100 held-out messages\nsuspect: 100 percent accurate, trust it completely",
        "output": "Measured performance with limits versus a sales claim.",
        "checkpoint": "Why is a perfect accuracy claim a warning sign?"
      }
    ],
    "workedExamples": [
      {
        "title": "Classify three systems",
        "prompt": "Label each: calculator, spam filter trained on labelled mail, thermostat with fixed thresholds.",
        "reasoning": [
          "Calculator follows fixed arithmetic rules.",
          "Spam filter learned patterns from examples.",
          "Thermostat compares temperature to hand-set limits."
        ],
        "solution": "Calculator: rule-based. Spam filter: machine learning. Thermostat: rule-based control, no learning unless it adapts from history.",
        "result": "Only the spam filter learned from data.",
        "whyItWorks": "Ask where the behaviour came from: rules or examples."
      },
      {
        "title": "Spot the mistake: AI understands like a person",
        "prompt": "A student says the chatbot understands their feelings like a friend. Correct the claim kindly.",
        "reasoning": [
          "The model predicts plausible text from patterns.",
          "It has no feelings or lived experience.",
          "Useful output is not evidence of understanding."
        ],
        "solution": "Say: it generates text that fits patterns in training data. Treat it as a tool whose output needs checking, especially for personal or medical matters.",
        "result": "A realistic mental model prevents over-trust.",
        "whyItWorks": "Pattern matching can imitate understanding without having it."
      },
      {
        "title": "Pick ML or rules for a library",
        "prompt": "Should overdue fines use ML or rules? Should book recommendations?",
        "reasoning": [
          "Fines follow published policy exactly: rules.",
          "Recommendations guess taste from borrowing patterns: ML fits.",
          "Errors in recommendations are cheap; fine errors are disputes."
        ],
        "solution": "Fines: deterministic rules. Recommendations: a learned model with a simple fallback list.",
        "result": "Each task gets the tool its error cost deserves.",
        "whyItWorks": "Match the method to exactness and error cost."
      }
    ],
    "guided": [
      {
        "prompt": "For a hostel app, sort these into rules or ML: price calculation, photo search by description, booking confirmation, suggesting similar hostels.",
        "hints": [
          "Exact money and confirmation steps need guarantees.",
          "Search by description and suggestions are pattern tasks.",
          "Consider error cost for each."
        ],
        "solution": "Rules: price calculation and booking confirmation. ML: photo search by description and similar-hostel suggestions, with ordinary filters as backup.",
        "explanation": "Guaranteed steps stay deterministic; guessing tasks may learn."
      }
    ],
    "misconceptions": [
      "AI and machine learning are not synonyms; ML is one approach inside the wider AI field.",
      "A model does not store understanding; it stores numbers fitted to past examples.",
      "Using ML everywhere is not advanced; exact tasks deserve exact code."
    ],
    "transfer": "Audit one app you use daily. Identify a likely learned feature and a rule-based feature, describe the data the model probably trained on, and one way it could fail for a Nigerian student specifically.",
    "recap": [
      "AI is the goal; machine learning learns patterns from examples.",
      "Training adjusts numbers to reduce prediction error.",
      "ML fits pattern tasks with tolerable errors, not exact guarantees.",
      "Report measured performance and limits; distrust perfect claims."
    ],
    "practice": [
      {
        "prompt": "Is a chess program with hand-written strategy rules ML?",
        "solution": "No, unless it learned from games; hand-written rules are classic AI, not ML."
      },
      {
        "prompt": "What does training change inside a model?",
        "solution": "Its internal numbers, nudged repeatedly to reduce prediction error on examples."
      },
      {
        "prompt": "Give one task where ML errors are cheap and one where they are costly.",
        "solution": "Cheap: song recommendations. Costly: medical diagnosis or loan denial without review."
      },
      {
        "prompt": "Why can a confident model output still be wrong?",
        "solution": "Confidence reflects pattern fit, not truth; unfamiliar inputs can produce confident errors."
      },
      {
        "prompt": "What should accompany any accuracy claim?",
        "solution": "How it was measured, on what held-out data, and the known limits."
      }
    ]
  },
  "ai-ml-2": {
    "prerequisites": [
      "You know what rows and columns in a spreadsheet are.",
      "You can compute a mean in Python."
    ],
    "sections": [
      {
        "heading": "Rows, features, labels",
        "explanation": "Picture a table. Each row is one example from the past. Feature columns describe what was known before the outcome; the label column records what happened. At prediction time you supply features for a new row and the model estimates the label. Keeping this picture clear prevents the classic error of training on information only known afterwards.",
        "code": "hours | attendance | assignments | passed\n6     | 0.9        | 78          | yes\n2     | 0.5        | 41          | no",
        "output": "Two student rows with three features and one label.",
        "checkpoint": "Which column would be cheating to use as a feature here?"
      },
      {
        "heading": "Feature types and encoding",
        "explanation": "Features come as numbers, categories and text. Numbers can enter most models directly. Categories like faculty need encoding, often one column per category with 0 or 1. Text needs turning into numbers, such as word counts. The encoding choice shapes what patterns the model can find, so it is part of the design, not an afterthought.",
        "code": "faculty = Science -> [1, 0, 0]\nfaculty = Arts    -> [0, 1, 0]\nfaculty = Law     -> [0, 0, 1]",
        "output": "One-hot encoding gives each category its own column.",
        "checkpoint": "Why not encode faculty as 1, 2, 3 in one column?"
      },
      {
        "heading": "Messy data is normal",
        "explanation": "Real data has missing entries, typos, duplicates and impossible values like age 900. Cleaning means deciding rules: drop rows missing the label, fill a missing numeric feature with the median, flag rather than delete suspicious values. Record every decision; silent cleaning makes results impossible to reproduce or defend.",
        "code": "scores = [40, 55, 60, 70, 85]\nprint(sum(scores) / len(scores))  # mean 62.0",
        "output": "A quick mean check exposes the scale of a column.",
        "checkpoint": "What would a mean of 900 tell you about an age column?"
      },
      {
        "heading": "Leakage: cheating by accident",
        "explanation": "Leakage is when a feature secretly contains the label or future information: predicting pass using the final exam score, or predicting churn using a cancellation flag. Training accuracy looks wonderful and real performance collapses. Always ask: would this value be known at prediction time, for a brand-new case?",
        "code": "leaky feature: final_exam_score -> predicts passed almost perfectly\nfair features: attendance, assignments, hours studied",
        "output": "The leaky feature will not exist when you need the prediction.",
        "checkpoint": "Name a leaky feature for predicting loan default."
      }
    ],
    "workedExamples": [
      {
        "title": "Design a pass-prediction table",
        "prompt": "Choose features and label for predicting whether a student passes CSC 101.",
        "reasoning": [
          "Label: passed, yes or no, known after the exam.",
          "Features must be known before: attendance, assignment average, hours studied, past GPA.",
          "Exclude the exam score itself: leakage."
        ],
        "solution": "Rows are past students; features attendance, assignments, hours, past GPA; label passed. New students supply features mid-semester for an early warning.",
        "result": "A fair table that can actually be used in time to help.",
        "whyItWorks": "Prediction-time availability decides fair features."
      },
      {
        "title": "Spot the mistake: label in the features",
        "prompt": "A model predicts hostel booking using a column booking_confirmed and scores near perfect. Diagnose.",
        "reasoning": [
          "booking_confirmed is the outcome itself.",
          "The model just copies that column.",
          "At prediction time it will not exist."
        ],
        "solution": "Remove the column and retrain on fair features like price, distance and photos count. Expect lower, honest performance.",
        "result": "Performance drops to a believable level.",
        "whyItWorks": "Near-perfect scores usually mean leakage, not genius."
      },
      {
        "title": "Handle missing attendance",
        "prompt": "Ten percent of attendance values are missing. Choose a treatment.",
        "reasoning": [
          "Dropping rows loses a tenth of the data.",
          "Filling with the median keeps rows and is neutral.",
          "Add a flag column so the model knows it was missing."
        ],
        "solution": "Fill missing attendance with the median of present values and add attendance_missing as 0 or 1. Record the choice in the project notes.",
        "result": "All rows kept, missingness visible to the model.",
        "whyItWorks": "Deliberate, recorded handling beats silent deletion."
      }
    ],
    "guided": [
      {
        "prompt": "Build a tiny dataset in Python: five students with hours, attendance and passed. Print each row and the mean hours.",
        "hints": [
          "Use a list of dictionaries or tuples.",
          "Loop to print rows.",
          "Mean is sum divided by count."
        ],
        "solution": "students = [(6, 0.9, True), (2, 0.5, False), (5, 0.8, True), (3, 0.6, False), (7, 0.95, True)]; print each; mean hours = (6+2+5+3+7)/5 = 4.6.",
        "explanation": "Rows, features and label stay visible in plain Python structures."
      }
    ],
    "misconceptions": [
      "More columns is not always better; leaky or noisy features hurt real performance.",
      "Cleaning data is not cheating when decisions are recorded and applied consistently.",
      "The label is not just another feature; it must be unavailable at prediction time."
    ],
    "transfer": "Take a prediction idea for your campus. Write the table design: row meaning, features with types and when each becomes known, label, likely mess, and one leakage trap you will avoid.",
    "recap": [
      "Rows are examples, features are inputs, the label is the answer.",
      "Categories and text need encoding into numbers.",
      "Missing and messy values need deliberate, recorded handling.",
      "Leakage inflates training scores and destroys real performance."
    ],
    "practice": [
      {
        "prompt": "Predicting rain tomorrow: name two fair features and the label.",
        "solution": "Features: today's humidity and pressure trend. Label: rained tomorrow, yes or no."
      },
      {
        "prompt": "Why encode faculty as one-hot instead of 1, 2, 3?",
        "solution": "Numbers imply order and distance that faculties do not have; one-hot avoids inventing both."
      },
      {
        "prompt": "A column has values 20, 22, 900, 21 for age. First step?",
        "solution": "Flag 900 as impossible, investigate its source, then correct or treat as missing with a recorded rule."
      },
      {
        "prompt": "What question exposes leakage?",
        "solution": "Would this value be known at prediction time for a new case?"
      },
      {
        "prompt": "Mean of scores 40, 55, 60, 70, 85?",
        "solution": "62, since the sum 310 divided by 5 is 62."
      }
    ]
  },
  "ai-ml-3": {
    "prerequisites": [
      "You can define features and labels for a dataset.",
      "You can shuffle a list in Python with random and a seed."
    ],
    "sections": [
      {
        "heading": "The split: learn here, judge there",
        "explanation": "Training data adjusts the model. Test data judges it. Using the same data for both is marking your own exam with the answers memorised. A common split is 80 percent training, 20 percent test, shuffled first so both sets resemble the whole. For small data, cross-validation rotates which part is held out, giving a steadier estimate.",
        "code": "import random\nrows = list(range(100))\nrandom.seed(42); random.shuffle(rows)\ntrain, test = rows[:80], rows[80:]\nprint(len(train), len(test))  # 80 20",
        "output": "Eighty rows to learn from, twenty held back for judging.",
        "checkpoint": "Why set a seed before shuffling?"
      },
      {
        "heading": "Overfitting: memorising noise",
        "explanation": "A flexible model can bend to fit every training quirk, including typos and coincidences. Training error falls toward zero while test error rises. Remedies: more data, simpler model, regularisation that penalises extreme numbers, and stopping training earlier. The goal is patterns that repeat, not a perfect memory of the past.",
        "code": "training accuracy 99 percent, test accuracy 71 percent\n# large gap = overfitting",
        "output": "The gap, not either number alone, diagnoses the problem.",
        "checkpoint": "Which remedy would you try first with little data?"
      },
      {
        "heading": "Underfitting: too simple to learn",
        "explanation": "The opposite failure is a model too rigid to capture real patterns: both training and test scores stay poor. A straight line cannot fit a curved relationship. Remedies: richer features, a more flexible model, longer training. Diagnosis again uses both scores together, never one alone.",
        "code": "training accuracy 62 percent, test accuracy 60 percent\n# both low and close = underfitting",
        "output": "Close but poor scores point to too little capacity.",
        "checkpoint": "How does underfitting differ from overfitting in the score pattern?"
      },
      {
        "heading": "Validation: tuning without touching test",
        "explanation": "Choosing settings by test score quietly leaks the test set into training decisions. Instead, carve a validation set from training data, or use cross-validation, to pick settings. The test set is used once, at the end, for the number you report. Discipline here is what separates honest measurement from self-deception.",
        "code": "1000 rows -> 700 train, 150 validation, 150 test\n# tune on validation, report on test once",
        "output": "Three roles, three separate piles of data.",
        "checkpoint": "What goes wrong if you tune on the test set repeatedly?"
      }
    ],
    "workedExamples": [
      {
        "title": "Split 100 rows honestly",
        "prompt": "Prepare train and test sets from 100 student rows.",
        "reasoning": [
          "Shuffle with a fixed seed so the split is reproducible.",
          "Take 80 for training, 20 for test.",
          "Lock the test set away until final evaluation."
        ],
        "solution": "random.seed(42); random.shuffle(rows); train, test = rows[:80], rows[80:]. Sizes print as 80 and 20.",
        "result": "A reproducible, honest split.",
        "whyItWorks": "Seed plus shuffle plus discipline equals trustworthy measurement."
      },
      {
        "title": "Spot the mistake: testing on training data",
        "prompt": "A student reports 98 percent accuracy measured on the training set. Why is the claim weak?",
        "reasoning": [
          "The model already memorised those examples.",
          "New students will differ from training rows.",
          "Only unseen data estimates real performance."
        ],
        "solution": "Measure on the held-out test set and report that number, with the training score beside it to show the gap.",
        "result": "The honest number is lower and believable.",
        "whyItWorks": "Self-marked exams prove memory, not learning."
      },
      {
        "title": "Diagnose from score pairs",
        "prompt": "Model A: train 99, test 71. Model B: train 63, test 61. Model C: train 88, test 86. Diagnose each.",
        "reasoning": [
          "A has a huge gap: overfitting.",
          "B is poor on both: underfitting.",
          "C is close and decent: healthy generalisation."
        ],
        "solution": "A needs simplification or more data. B needs capacity or better features. C is the keeper; report test 86 with its data described.",
        "result": "Three patterns, three different fixes.",
        "whyItWorks": "Always read training and test scores as a pair."
      }
    ],
    "guided": [
      {
        "prompt": "You have 50 rows. Plan train, validation and test sizes and justify them.",
        "hints": [
          "Keep test untouched for the final number.",
          "Validation guides choices during development.",
          "Small data argues for cross-validation instead."
        ],
        "solution": "One plan: 30 train, 10 validation, 10 test. With only 50 rows, prefer cross-validation on 40 rows for tuning and keep 10 as final test, reporting the small test size as a limit.",
        "explanation": "Roles stay separate even when data is scarce."
      }
    ],
    "misconceptions": [
      "A high training score is not evidence the model works; the test score is.",
      "More model complexity is not always better; it invites overfitting.",
      "Peeking at the test set to tune settings turns it into training data."
    ],
    "transfer": "Create a tiny dataset of your own, split it with a seed, and write the rules you will follow: what tunes, what judges, and what number you will report. State the limits of your test size.",
    "recap": [
      "Train on one set, judge on unseen data.",
      "Overfitting: high training, low test. Underfitting: both low.",
      "Shuffle with a seed; tune on validation, report test once.",
      "The train-test gap is the key diagnostic."
    ],
    "practice": [
      {
        "prompt": "Split 200 rows 80/20. Sizes?",
        "solution": "160 training rows and 40 test rows."
      },
      {
        "prompt": "Train 95, test 70. Diagnosis and one remedy?",
        "solution": "Overfitting. Simplify the model, add data, or regularise."
      },
      {
        "prompt": "Train 58, test 57. Diagnosis?",
        "solution": "Underfitting; the model is too simple or features are weak."
      },
      {
        "prompt": "Why fix a random seed?",
        "solution": "So the split is reproducible and others can verify your result."
      },
      {
        "prompt": "You tuned settings until test score peaked. What is wrong?",
        "solution": "The test set leaked into decisions; its score no longer estimates unseen performance."
      }
    ]
  },
  "ai-ml-4": {
    "prerequisites": [
      "You can split data into training and test sets.",
      "You know mean and can compute a weighted sum."
    ],
    "sections": [
      {
        "heading": "Two kinds of label",
        "explanation": "Classification labels are categories: spam or not, pass or fail, which faculty. Regression labels are quantities: score, price, minutes late. Ask what the answer looks like. If swapping two answers has a meaningful distance, like 70 versus 90 marks, it is regression. If answers are just names, it is classification.",
        "code": "classification: passed? yes / no\nregression: score? 0 to 100",
        "output": "Same students, two different prediction tasks.",
        "checkpoint": "Is predicting tomorrow's temperature classification or regression?"
      },
      {
        "heading": "A first regression by hand",
        "explanation": "The simplest regression is a line: prediction = w times x plus b. Suppose score = 2 times hours studied plus 10. Five hours predicts 20. If the real score is 23, the residual is 3. Training adjusts w and b across many students to make residuals small overall. That is the seed of all regression models.",
        "code": "def predict(hours):\n    return 2 * hours + 10\nprint(predict(5))  # 20\nprint(23 - predict(5))  # residual 3",
        "output": "Prediction 20, residual 3 against the real 23.",
        "checkpoint": "What residual does 8 hours give if the real score is 30?"
      },
      {
        "heading": "Classification often starts as a score",
        "explanation": "Many classifiers compute a score or probability, then apply a threshold: at or above 0.5 predict yes, below predict no. Moving the threshold trades false alarms against misses. A medical screen lowers the threshold to miss fewer cases; a spam filter raises it to avoid hiding real mail. The threshold is a policy choice, not a law of nature.",
        "code": "probs = [0.2, 0.5, 0.9]\nprint([p >= 0.5 for p in probs])  # [False, True, True]",
        "output": "Threshold 0.5 turns probabilities into decisions.",
        "checkpoint": "Who should choose the threshold for a fraud alert, and why?"
      },
      {
        "heading": "Baselines keep you honest",
        "explanation": "Before celebrating a model, compare it with a trivial baseline: always predict the majority class, or always predict the mean. If 90 of 100 students pass, always predicting pass scores 90 percent accuracy while learning nothing. A model that cannot beat its baseline is not ready, however complex it looks.",
        "code": "print(90 / 100)  # 0.9 baseline accuracy, zero learning",
        "output": "Ninety percent accuracy from predicting pass for everyone.",
        "checkpoint": "What baseline suits predicting hostel prices?"
      }
    ],
    "workedExamples": [
      {
        "title": "Sort five problems",
        "prompt": "Classify: spam or not; fare amount; which course a student picks; minutes until the bus; loan approved or not.",
        "reasoning": [
          "Categories: spam, course choice, loan decision.",
          "Numbers: fare amount, minutes until bus.",
          "Check each label type, not the topic."
        ],
        "solution": "Classification: spam, course choice, loan approval. Regression: fare amount, bus minutes.",
        "result": "Three classification, two regression.",
        "whyItWorks": "The label type decides the task type."
      },
      {
        "title": "Spot the mistake: accuracy without a baseline",
        "prompt": "A model predicting pass achieves 91 percent and the team celebrates. Ninety percent of students pass anyway. Assess.",
        "reasoning": [
          "Always-pass baseline already scores 90 percent.",
          "The model adds only one point.",
          "It may still miss most failing students, the ones who matter."
        ],
        "solution": "Report the baseline beside the model and check performance on the failing minority before claiming success.",
        "result": "The celebration was premature.",
        "whyItWorks": "Accuracy without a baseline is marketing, not measurement."
      },
      {
        "title": "Hand-build a pass classifier",
        "prompt": "Rule: predict pass when assignment average is at least 50. Test on invented data and count errors.",
        "reasoning": [
          "Invent ten students with assignment averages and true outcomes, labelled as practice data.",
          "Apply the rule to each.",
          "Count matches and misses."
        ],
        "solution": "With averages and outcomes designed so eight match, accuracy is 8 of 10, 80 percent on invented data. The point is the counting method, not the number.",
        "result": "A transparent rule you can audit line by line.",
        "whyItWorks": "Simple rules are strong baselines and easy to explain."
      }
    ],
    "guided": [
      {
        "prompt": "Turn a score predictor into a pass classifier using a threshold of 50, and state one cost of each error type.",
        "hints": [
          "Predict the score with regression.",
          "Apply threshold: 50 and above means pass.",
          "False pass and false fail have different costs."
        ],
        "solution": "predicted = 2 * hours + 10; passed = predicted >= 50. A false pass misses a student needing help; a false fail worries a student who is fine. For early warning, false passes cost more, so lower the threshold.",
        "explanation": "Regression plus threshold gives classification with a tunable trade-off."
      }
    ],
    "misconceptions": [
      "Classification and regression are not rival algorithms; they are different label types.",
      "A probability output is not a decision until a threshold is chosen.",
      "Beating 50 percent accuracy means little when classes are imbalanced; beat the baseline."
    ],
    "transfer": "Design both versions of one campus prediction: a classification and a regression form. Give labels, features, baselines, thresholds if any, and which version better serves the decision maker.",
    "recap": [
      "Categories mean classification; quantities mean regression.",
      "Regression fits numbers like prediction = w x + b; residuals measure miss size.",
      "Classifiers often threshold a probability; the threshold is a policy choice.",
      "Always compare against a trivial baseline."
    ],
    "practice": [
      {
        "prompt": "Predicting which of three hostels a student books: type?",
        "solution": "Classification with three categories."
      },
      {
        "prompt": "Using score = 2 * hours + 10, predict for 8 hours.",
        "solution": "26, since 2 times 8 plus 10 is 26."
      },
      {
        "prompt": "Real score 30, prediction 26. Residual?",
        "solution": "4, the real value minus the prediction."
      },
      {
        "prompt": "Ninety-five of 100 emails are not spam. Baseline accuracy of always not spam?",
        "solution": "95 percent, with zero spam caught."
      },
      {
        "prompt": "Why lower a screening threshold?",
        "solution": "To miss fewer true cases, accepting more false alarms for human review."
      }
    ]
  },
  "ai-ml-5": {
    "prerequisites": [
      "You know classification versus regression and baselines.",
      "You can compute fractions and square roots in Python."
    ],
    "sections": [
      {
        "heading": "The confusion matrix",
        "explanation": "For yes or no classification, four counts describe everything: true positives caught, false positives false alarms, false negatives misses, true negatives correctly cleared. Every metric is arithmetic on these four numbers. Always look at the counts themselves; percentages on tiny samples mislead, and the counts show who bears each error.",
        "code": "tp, fp, fn, tn = 30, 10, 20, 40\nprint(tp + fp + fn + tn)  # 100 cases",
        "output": "One hundred cases split into the four outcomes.",
        "checkpoint": "Which count is a missed spam message?"
      },
      {
        "heading": "Accuracy, precision, recall, F1",
        "explanation": "With TP 30, FP 10, FN 20, TN 40: accuracy is 70 of 100, precision is 30 of 40 predicted positives, recall is 30 of 50 real positives. F1, the harmonic mean of precision and recall, is about 0.67. Accuracy flatters imbalanced data; precision and recall expose the trade-off that matters.",
        "code": "tp, fp, fn, tn = 30, 10, 20, 40\nacc = (tp + tn) / 100          # 0.70\nprec = tp / (tp + fp)          # 0.75\nrec = tp / (tp + fn)           # 0.60\nf1 = 2 * prec * rec / (prec + rec)  # about 0.67",
        "output": "Accuracy 0.70, precision 0.75, recall 0.60, F1 about 0.67.",
        "checkpoint": "Which metric falls if false alarms double?"
      },
      {
        "heading": "Regression errors: MAE and RMSE",
        "explanation": "MAE averages absolute residuals: errors 2, -3, 1 give MAE 2, in the units of the label, easy to explain. RMSE squares errors first, so big misses count extra: the same errors give RMSE about 2.16. Report MAE for typical performance and check RMSE or worst cases when large errors hurt.",
        "code": "import math\nerrs = [2, -3, 1]\nmae = sum(abs(e) for e in errs) / 3            # 2.0\nrmse = math.sqrt(sum(e*e for e in errs) / 3)   # about 2.16",
        "output": "Typical miss 2 units; RMSE slightly higher due to the 3.",
        "checkpoint": "When would RMSE matter more than MAE?"
      },
      {
        "heading": "Choose metrics by error cost",
        "explanation": "A missed fraud and a false fraud alarm cost differently; a missed disease and a false alarm differ again. State the costs, pick the metric that reflects them, and report the confusion counts so others can judge. Metrics chosen after seeing results, to flatter the model, are a quiet form of dishonesty.",
        "code": "screening: favour recall, review false alarms by hand\nspam filter: favour precision, protect real mail",
        "output": "Same maths, opposite priorities, decided by cost.",
        "checkpoint": "Who should set the cost of each error type?"
      }
    ],
    "workedExamples": [
      {
        "title": "Compute all four metrics",
        "prompt": "TP 30, FP 10, FN 20, TN 40. Compute accuracy, precision, recall, F1.",
        "reasoning": [
          "Accuracy: correct 70 of 100.",
          "Precision: 30 of 40 predicted positives.",
          "Recall: 30 of 50 real positives; F1 balances the two."
        ],
        "solution": "Accuracy 0.70, precision 0.75, recall 0.60, F1 = 2 * 0.75 * 0.60 / 1.35, about 0.67.",
        "result": "The model is more precise than complete: it misses 40 percent of positives.",
        "whyItWorks": "Each metric answers a different question about the same counts."
      },
      {
        "title": "Spot the mistake: 95 percent accurate, catches nothing",
        "prompt": "Ninety-five of 100 cases are negative. A model predicts negative always and claims 95 percent accuracy. Expose it.",
        "reasoning": [
          "Accuracy is 95 of 100, true but empty.",
          "Recall is 0 of 5 positives: nothing caught.",
          "The baseline does exactly as well."
        ],
        "solution": "Report recall and the confusion counts beside accuracy. The model adds nothing over the trivial baseline.",
        "result": "Imbalanced data makes accuracy a vanity metric.",
        "whyItWorks": "Always pair accuracy with recall and the baseline."
      },
      {
        "title": "MAE versus RMSE on fare predictions",
        "prompt": "Errors in naira: 2, -3, 1 hundred naira. Compute and interpret both.",
        "reasoning": [
          "MAE: absolute values 2, 3, 1 average 2.",
          "RMSE: squares 4, 9, 1 average about 4.67, root about 2.16.",
          "Units are hundreds of naira."
        ],
        "solution": "Typical miss is about 200 naira; RMSE about 216 naira shows no extreme misses hiding in the average.",
        "result": "Both metrics agree here, so errors are evenly spread.",
        "whyItWorks": "Comparing MAE and RMSE reveals whether big misses dominate."
      }
    ],
    "guided": [
      {
        "prompt": "A detector has TP 45, FP 5, FN 15, TN 35. Compute precision and recall and say which error dominates.",
        "hints": [
          "Precision uses predicted positives: TP + FP.",
          "Recall uses real positives: TP + FN.",
          "Compare FP 5 with FN 15."
        ],
        "solution": "Precision = 45 / 50 = 0.90. Recall = 45 / 60 = 0.75. Misses dominate: 15 false negatives against 5 false alarms, so lowering the threshold may help if misses cost more.",
        "explanation": "High precision, weaker recall: careful but incomplete."
      }
    ],
    "misconceptions": [
      "Accuracy alone is not a quality certificate, especially with imbalanced classes.",
      "Precision and recall cannot both be maximised freely; thresholds trade them.",
      "A metric without its data description and counts cannot be trusted or reproduced."
    ],
    "transfer": "For a campus early-warning system for failing students, define the four confusion outcomes in plain words, assign costs, choose your headline metric, and write the sentence you would report to a lecturer.",
    "recap": [
      "Four confusion counts generate every classification metric.",
      "Precision trusts positive predictions; recall covers real positives; F1 balances them.",
      "MAE is the typical miss; RMSE punishes large misses.",
      "Pick metrics by error cost and report counts, not just percentages."
    ],
    "practice": [
      {
        "prompt": "TP 30, FP 10. Precision?",
        "solution": "30 divided by 40, which is 0.75."
      },
      {
        "prompt": "TP 30, FN 20. Recall?",
        "solution": "30 divided by 50, which is 0.60."
      },
      {
        "prompt": "Errors 2, -3, 1. MAE and RMSE?",
        "solution": "MAE 2; RMSE about 2.16."
      },
      {
        "prompt": "A model has recall 0 but accuracy 95 percent. Explain.",
        "solution": "It predicts the majority class always on imbalanced data and catches no positives."
      },
      {
        "prompt": "Which metric for a disease screen, precision or recall first?",
        "solution": "Recall first, so few cases are missed, with humans reviewing false alarms."
      }
    ]
  },
  "ai-ml-6": {
    "prerequisites": [
      "You can read files and use lists and dictionaries in Python.",
      "You know mean, median and why outliers matter."
    ],
    "sections": [
      {
        "heading": "Load and look before anything",
        "explanation": "Read the file, count rows and columns, print the first few rows, and check each column type. Surprises live here: numbers stored as text, dates in three formats, a header row counted as data. Ten minutes of looking saves hours of modelling on garbage. Keep the raw file untouched; work on a copy.",
        "code": "import csv\nwith open(\"hostels.csv\") as f:\n    rows = list(csv.DictReader(f))\nprint(len(rows))\nprint(rows[0])",
        "output": "Row count and the first listing, exactly as loaded.",
        "checkpoint": "What three surprises might the first rows reveal?"
      },
      {
        "heading": "Summarise each column",
        "explanation": "For numeric columns compute count, missing count, mean, median, min and max. A max far from the median signals outliers or typos. For categories, count each value; a category appearing once may be a spelling variant. Summaries are your map of what cleaning must fix.",
        "code": "prices = [120000, 150000, 135000, 9000000]\nprices_sorted = sorted(prices)\nmedian = (prices_sorted[1] + prices_sorted[2]) / 2\nprint(median)  # 142500.0",
        "output": "Median stays sane despite one absurd price.",
        "checkpoint": "Why does the mean mislead on this column?"
      },
      {
        "heading": "Clean with recorded rules",
        "explanation": "Fix types, trim spaces, standardise category spellings, decide missing-value treatment, and flag impossible values. Write each rule in code or notes so the cleaning reruns identically on new data. Never edit the raw file by hand; hand edits cannot be reproduced, audited or applied to next semester's data.",
        "code": "def clean_price(text):\n    text = text.strip().replace(\",\", \"\")\n    return int(text) if text.isdigit() else None",
        "output": "Text prices become integers; junk becomes None for deliberate handling.",
        "checkpoint": "Why keep the raw file untouched?"
      },
      {
        "heading": "Scale features when models need it",
        "explanation": "Features on wildly different scales, like price in hundreds of thousands beside distance in kilometres, can dominate distance-based and gradient models. Min-max scaling maps values into 0 to 1; standardisation centres them by mean and spread. Compute scaling numbers from training data only, then apply to test data, or information leaks across the split.",
        "code": "def min_max(x, lo, hi):\n    return (x - lo) / (hi - lo)\nprint(min_max(60, 40, 80))  # 0.5",
        "output": "Sixty sits halfway between 40 and 80.",
        "checkpoint": "Why compute scaling from training data only?"
      }
    ],
    "workedExamples": [
      {
        "title": "Inspect a hostel CSV",
        "prompt": "You load listings and must report data health before modelling.",
        "reasoning": [
          "Count rows and print samples.",
          "Check missing prices and absurd values.",
          "Summarise price with median and range."
        ],
        "solution": "Report: row count, missing count, median price, min and max, plus the suspicious listings flagged for checking. Modelling waits until these are understood.",
        "result": "A one-paragraph health report guides cleaning.",
        "whyItWorks": "Inspection first is the professional habit."
      },
      {
        "title": "Spot the mistake: scaling before splitting",
        "prompt": "A student scales the whole dataset, then splits. Test scores look slightly too good. Explain.",
        "reasoning": [
          "Scaling used test data minimum and maximum.",
          "Information from test leaked into training.",
          "The estimate no longer reflects unseen data."
        ],
        "solution": "Split first. Compute scaling from training rows only, then apply the same numbers to test rows.",
        "result": "Honest scores, slightly lower and trustworthy.",
        "whyItWorks": "Any statistic learned from data must come from training data only."
      },
      {
        "title": "Mean versus median with an outlier",
        "prompt": "Prices: 120000, 150000, 135000, 9000000. Compare mean and median.",
        "reasoning": [
          "Mean: sum 9405000 divided by 4 is 2351250.",
          "Median: middle two average to 142500.",
          "One typo destroys the mean."
        ],
        "solution": "Report the median as typical price and investigate the 9000000 listing as a likely data entry error.",
        "result": "Median describes the market; mean describes the typo.",
        "whyItWorks": "Robust summaries resist single bad values."
      }
    ],
    "guided": [
      {
        "prompt": "Write Python to count missing prices in a list containing None values, then compute the median of present prices.",
        "hints": [
          "Filter out None first.",
          "Sort the remaining prices.",
          "Median is the middle, or average of two middles."
        ],
        "solution": "prices = [120000, None, 150000, 135000, None]; present = sorted(p for p in prices if p is not None); missing = len(prices) - len(present) gives 2; median of [120000, 135000, 150000] is 135000.",
        "explanation": "Missingness counted, summary computed on real values only."
      }
    ],
    "misconceptions": [
      "Modelling is not the first step; inspection and cleaning decide result quality.",
      "Deleting outliers silently is not cleaning; flag, investigate, then decide with a record.",
      "Libraries do not remove the need to understand rows, types and missingness."
    ],
    "transfer": "Take any small dataset you can create or download with permission. Run the full workflow: inspect, summarise, clean with recorded rules, and write a health report. State what you would not trust about the data.",
    "recap": [
      "Load, inspect, summarise, clean, then model, in that order.",
      "Median resists outliers; mean exposes them.",
      "Cleaning rules live in code, raw data stays untouched.",
      "Scale using training statistics only to avoid leakage."
    ],
    "practice": [
      {
        "prompt": "First three checks on a new CSV?",
        "solution": "Row and column counts, sample rows, and per-column types with missing counts."
      },
      {
        "prompt": "Median of 120000, 135000, 150000?",
        "solution": "135000, the middle value."
      },
      {
        "prompt": "Normalise 60 between 40 and 80.",
        "solution": "(60 - 40) / 40 = 0.5."
      },
      {
        "prompt": "Why not hand-edit the raw CSV?",
        "solution": "Hand edits are not reproducible or auditable and cannot rerun on new data."
      },
      {
        "prompt": "A category appears as Science, science and Sci. Fix?",
        "solution": "Standardise spellings with a mapping rule in code and recount."
      }
    ]
  },
  "ai-ml-7": {
    "prerequisites": [
      "You can compute a weighted sum and use Python functions.",
      "You know what a function graph bend means, roughly."
    ],
    "sections": [
      {
        "heading": "One neuron, plain arithmetic",
        "explanation": "Inputs arrive as numbers. Each has a weight saying how much it matters; multiply and add, then add a bias that shifts the result. With inputs 4 and 2, weights 0.5 and 0.3, bias 1: the sum is 2 + 0.6 + 1 = 3.6. An activation such as sigmoid squashes 3.6 to about 0.97, readable as strong yes.",
        "code": "import math\nz = 0.5 * 4 + 0.3 * 2 + 1\nprint(z)  # 3.6\nprint(1 / (1 + math.exp(-z)))  # about 0.973",
        "output": "Weighted sum 3.6, sigmoid output about 0.97.",
        "checkpoint": "What output would a large negative sum give through sigmoid?"
      },
      {
        "heading": "Layers build features",
        "explanation": "One neuron draws one boundary. A layer of neurons draws many, and the next layer combines their outputs into richer features. For images: edges, then corners and textures, then object parts. Nobody programmes these features; training discovers useful ones. Depth buys expressive power at the cost of data, compute and interpretability.",
        "code": "inputs -> hidden layer (many neurons) -> output layer\n# each arrow is a weight training can adjust",
        "output": "Layers transform raw inputs into increasingly useful features.",
        "checkpoint": "Why can depth hurt with very little data?"
      },
      {
        "heading": "Training by gradient descent",
        "explanation": "Training compares predictions with labels, measures error, then calculus assigns each weight a share of blame: the gradient. Each weight steps opposite its gradient by a small learning rate. A weight of 1 with gradient 4 and rate 0.1 becomes 0.6. Repeat over the dataset many times and error falls, until overfitting threatens.",
        "code": "w = 1.0\ngradient = 4.0\nlearning_rate = 0.1\nw = w - learning_rate * gradient\nprint(w)  # 0.6",
        "output": "One gradient step moves the weight from 1 to 0.6.",
        "checkpoint": "What goes wrong if the learning rate is huge?"
      },
      {
        "heading": "Strengths and honest limits",
        "explanation": "Neural networks excel at images, speech and language, where features are hard to hand-design. They hunger for data and compute, behave as black boxes, and fail unpredictably outside their training distribution. For small tabular campus data, simpler models often win and explain themselves. Choose networks when the problem and data justify them.",
        "code": "strong: photo, speech, language patterns\nweak: 200-row spreadsheet, need for explanations",
        "output": "Match the tool to data size and explanation needs.",
        "checkpoint": "When would you refuse a neural network for a project?"
      }
    ],
    "workedExamples": [
      {
        "title": "Compute a neuron end to end",
        "prompt": "Inputs 4 and 2, weights 0.5 and 0.3, bias 1, sigmoid activation.",
        "reasoning": [
          "Weighted sum: 0.5*4 + 0.3*2 + 1 = 3.6.",
          "Sigmoid of 3.6 is about 0.973.",
          "Read as strong positive, not certainty."
        ],
        "solution": "Output about 0.97. In Python: 1 / (1 + math.exp(-3.6)) gives about 0.973.",
        "result": "One neuron, fully traced with small arithmetic.",
        "whyItWorks": "Every network is this calculation repeated at scale."
      },
      {
        "title": "Spot the mistake: bigger network, tiny data",
        "prompt": "A student trains a huge network on 150 rows and test accuracy collapses. Diagnose.",
        "reasoning": [
          "Millions of weights, almost no data.",
          "The network memorises the 150 rows.",
          "Test data exposes the memorisation."
        ],
        "solution": "Use a simpler model, gather more data, or use a pretrained model. Report the honest test result either way.",
        "result": "Capacity must match data volume.",
        "whyItWorks": "Overfitting scales with model size and shrinks with data."
      },
      {
        "title": "One gradient step",
        "prompt": "Weight 1, gradient 4, learning rate 0.1. Update the weight and interpret.",
        "reasoning": [
          "Step size: 0.1 * 4 = 0.4.",
          "Subtract from weight: 1 - 0.4 = 0.6.",
          "Positive gradient meant decreasing the weight reduces error."
        ],
        "solution": "New weight 0.6. Thousands of such steps across all weights is training.",
        "result": "Training is small accountable steps, not magic.",
        "whyItWorks": "Gradient descent is bookkeeping plus repetition."
      }
    ],
    "guided": [
      {
        "prompt": "A neuron has inputs 1 and 3, weights 2 and -1, bias 0.5. Compute the sum and say whether sigmoid output is above or below 0.5.",
        "hints": [
          "Multiply each input by its weight.",
          "Add bias.",
          "Positive sum means sigmoid above 0.5."
        ],
        "solution": "Sum = 2*1 + (-1)*3 + 0.5 = -0.5. Sigmoid of a negative number is below 0.5, about 0.38.",
        "explanation": "Sign of the sum alone settles which side of 0.5 the output falls."
      }
    ],
    "misconceptions": [
      "Neurons in software are arithmetic units, not tiny brains with understanding.",
      "Depth and size do not guarantee quality; data volume and fit decide.",
      "A network output of 0.97 is a score, not a guarantee of being right."
    ],
    "transfer": "Explain neural networks to a non-technical friend in five sentences: neuron, layer, training, one strength, one limit. Then note one campus problem suited to a network and one that is not, with reasons.",
    "recap": [
      "A neuron is weighted sum plus bias through an activation.",
      "Layers combine simple features into complex ones.",
      "Gradient descent steps weights to reduce error, repeatedly.",
      "Networks need data and compute; simpler models often suit small tables."
    ],
    "practice": [
      {
        "prompt": "Inputs 4, 2; weights 0.5, 0.3; bias 1. Weighted sum?",
        "solution": "3.6, from 2 + 0.6 + 1."
      },
      {
        "prompt": "Sigmoid of 3.6, roughly?",
        "solution": "About 0.97."
      },
      {
        "prompt": "Weight 1, gradient 4, rate 0.1. New weight?",
        "solution": "0.6."
      },
      {
        "prompt": "Why do activations matter?",
        "solution": "Without the bend, stacked layers equal one linear calculation and cannot fit complex patterns."
      },
      {
        "prompt": "Name a task where a simple model beats a network.",
        "solution": "Predicting from a small spreadsheet where explanations matter, such as pass early warning."
      }
    ]
  },
  "ai-ml-8": {
    "prerequisites": [
      "You know what an API request and JSON response are.",
      "You understand frontend code is visible to anyone."
    ],
    "sections": [
      {
        "heading": "What an API call really is",
        "explanation": "Your server sends an HTTPS request containing the prompt or input and your key in a header. The provider authenticates the key, runs the model, and returns JSON with the output and usage counts. Billing usually follows usage, such as tokens for text models. Every call is a network dependency: it can be slow, rate-limited or down, so design fallbacks.",
        "code": "POST /v1/chat  (from your server, key in header)\n{ \"model\": \"...\", \"messages\": [{\"role\": \"user\", \"content\": \"Explain recursion simply\"}] }",
        "output": "A request shape; the key never appears in browser code.",
        "checkpoint": "What happens to your feature when the provider is down?"
      },
      {
        "heading": "Keys, cost and limits",
        "explanation": "Treat the key like a bank password: server-side environment variable, never in Git, never in the browser. Set spending caps and per-user limits where the provider allows. Cache repeated answers, keep prompts lean, and log usage so a surprise bill is impossible. If a key leaks, revoke and rotate it immediately.",
        "code": "server env: AI_API_KEY=... (value never committed)\nbrowser: calls your server only",
        "output": "The browser never sees the key.",
        "checkpoint": "What is your first move if a key appears in a public repo?"
      },
      {
        "heading": "Send less data",
        "explanation": "Prompts often carry user data to a third party. Send the minimum needed, strip names, matric numbers and other identifiers, and tell users when their text leaves your system. Check the provider's data policy before sending anything sensitive. Some data, like health or financial records, should not go at all without proper agreements.",
        "code": "send: \"Explain this error message: ...\"\nnever send: student name + matric number + grades",
        "output": "Useful context without identifying the student.",
        "checkpoint": "Which fields would you strip from a support chat prompt?"
      },
      {
        "heading": "Verify output, design the fallback",
        "explanation": "Generated text can invent facts, citations and code that looks right. Label AI output, show sources where possible, validate structured output against a schema, and keep humans approving consequential actions. When the API fails, degrade gracefully: a clear message and the non-AI path still working beats a broken page.",
        "code": "if response invalid or API down:\n    show \"Assistant unavailable; browse the lesson index instead\"",
        "output": "Honest fallback instead of a spinner forever.",
        "checkpoint": "Which outputs in your app need human approval?"
      }
    ],
    "workedExamples": [
      {
        "title": "Design a study assistant safely",
        "prompt": "Sketch the architecture for AI explanations in a campus app.",
        "reasoning": [
          "Browser sends the question to your server.",
          "Server strips identifiers, adds the key, calls the API.",
          "Answer returns labelled as AI-generated with a check-your-notes prompt."
        ],
        "solution": "Key stays server-side, usage is capped per user per day, failures fall back to lesson search. No student identifiers leave the system.",
        "result": "A useful feature with bounded risk and cost.",
        "whyItWorks": "Architecture decisions carry the responsibility, not hope."
      },
      {
        "title": "Spot the mistake: key in frontend code",
        "prompt": "A demo ships the API key in JavaScript and the bill explodes overnight. Explain and fix.",
        "reasoning": [
          "Anyone can extract the key from shipped files.",
          "Bots scan public code for keys within minutes.",
          "Usage is billed to the owner."
        ],
        "solution": "Revoke the leaked key, move calls behind your server with the new key in an environment variable, and set spending caps.",
        "result": "The abuse path is closed and cost is bounded.",
        "whyItWorks": "Frontend code is public; secrets cannot live there."
      },
      {
        "title": "Validate structured output",
        "prompt": "The model must return JSON with title and summary. Guard against malformed replies.",
        "reasoning": [
          "Parse the JSON inside error handling.",
          "Check required fields exist and are strings.",
          "On failure, retry once or show a fallback."
        ],
        "solution": "Only validated objects reach the UI; anything else becomes a clear unavailable message, never a crash or invented content.",
        "result": "Users see real output or an honest failure.",
        "whyItWorks": "Treat model output as untrusted input, like user input."
      }
    ],
    "guided": [
      {
        "prompt": "Write the rules card for your AI feature: data sent, data never sent, key location, cost cap, output label, fallback.",
        "hints": [
          "One line per rule, concrete enough to test.",
          "Name the fallback behaviour.",
          "Include who approves consequential output."
        ],
        "solution": "Sent: question text only. Never: names, matric numbers, grades. Key: server environment variable. Cap: fixed calls per user daily plus provider spending limit. Label: AI-generated, verify before use. Fallback: lesson index search. Humans approve anything sent to lecturers.",
        "explanation": "Written rules turn responsibility into checkable design."
      }
    ],
    "misconceptions": [
      "Using an API does not transfer responsibility; your product still answers for output and data.",
      "A key hidden by obfuscation in frontend code is still public.",
      "Fluent generated text is not verified text, however confident it sounds."
    ],
    "transfer": "Audit an AI feature idea of yours against this lesson: data minimisation, key handling, cost caps, labelling, verification and fallback. Write the weakest point and your fix before building anything.",
    "recap": [
      "API calls run on your server with the key kept secret.",
      "Cap cost and rate; cache and log usage.",
      "Send minimum data, strip identifiers, inform users.",
      "Label and verify output; degrade gracefully on failure."
    ],
    "practice": [
      {
        "prompt": "Where does the API key belong?",
        "solution": "In a server-side environment variable, never in browser code or Git."
      },
      {
        "prompt": "A key leaks into a public repo. First actions?",
        "solution": "Revoke and rotate it immediately, then move calls server-side and set caps."
      },
      {
        "prompt": "What data should a study assistant strip?",
        "solution": "Names, matric numbers, grades and anything identifying the student."
      },
      {
        "prompt": "Why label AI output?",
        "solution": "So users know to verify it; generated text can be fluent and wrong."
      },
      {
        "prompt": "Design a fallback for API downtime.",
        "solution": "A clear unavailable message plus the non-AI path, such as search, still working."
      }
    ]
  },
  "ai-ml-9": {
    "prerequisites": [
      "You can compute precision and recall.",
      "You know what personal data is and why consent matters."
    ],
    "sections": [
      {
        "heading": "Bias enters through data and labels",
        "explanation": "If historical labels reflect biased decisions, the model learns to reproduce them. If a group is missing or rare in training data, performance for them suffers quietly. Even feature choice biases: postcode can stand in for wealth or ethnicity. Removing the sensitive column does not remove its proxies.",
        "code": "past hires mostly from one school\n-> model favours that school\n-> future hires repeat the pattern",
        "output": "Yesterday's bias becomes tomorrow's automated policy.",
        "checkpoint": "Which proxy features might encode wealth in hostel data?"
      },
      {
        "heading": "Measure across groups",
        "explanation": "Overall accuracy can look fine while one group bears most errors. Compute recall and false positive rates per relevant group, such as faculty, gender or campus, where lawful and appropriate. A gap is a finding to fix or disclose, not a detail to average away. Small groups need care: report counts beside rates.",
        "code": "overall recall 0.80\n# group A recall 0.88, group B recall 0.61 -> investigate",
        "output": "The average hid a serious gap for group B.",
        "checkpoint": "What would you do next after finding such a gap?"
      },
      {
        "heading": "Privacy: collect less, protect what remains",
        "explanation": "Training data often contains personal information. Collect the minimum, get consent for the purpose, anonymise where possible, restrict access, and delete on schedule. Models can memorise rare examples and leak them in outputs. Privacy is a design constraint from day one, not a policy page added at launch.",
        "code": "collect: assignment average, attendance\nrefuse: phone numbers, exact home address, health notes",
        "output": "Features chosen for need, not curiosity.",
        "checkpoint": "Which column in your dataset would you delete today?"
      },
      {
        "heading": "Safety and human oversight",
        "explanation": "Where errors harm people, keep a human decision maker, show the model's reasons and uncertainty, log decisions, and provide an appeal path. Monitor performance after launch because the world drifts: new students, new slang, new fraud patterns. A model is a maintained system, not a one-time artifact.",
        "code": "model flags -> human reviews -> decision + reason recorded\nappeal path published to users",
        "output": "Automation assists; accountability stays human.",
        "checkpoint": "Which decisions in your app must never be fully automated?"
      }
    ],
    "workedExamples": [
      {
        "title": "Find the proxy feature",
        "prompt": "A loan model excludes gender but uses postcode, school and phone model. Assess fairness risk.",
        "reasoning": [
          "Proxies can reconstruct excluded attributes.",
          "Postcode and school correlate with wealth and background.",
          "Test performance and approval rates across groups."
        ],
        "solution": "Measure group outcomes, consider dropping or constraining proxy features, and document the trade-off. Excluding one column is not fairness.",
        "result": "Hidden bias paths become visible and managed.",
        "whyItWorks": "Fairness is measured in outcomes, not intentions."
      },
      {
        "title": "Spot the mistake: overall accuracy defence",
        "prompt": "A team defends a model with 90 percent overall accuracy while one faculty's recall is 55 percent. Respond.",
        "reasoning": [
          "The average conceals concentrated harm.",
          "Affected students miss help the system exists to give.",
          "Counts and group metrics must be reported."
        ],
        "solution": "Publish per-group recall with counts, investigate data representation for that faculty, and fix or restrict deployment until the gap closes.",
        "result": "The defence collapses under disaggregated numbers.",
        "whyItWorks": "Averages are where unfairness hides."
      },
      {
        "title": "Design oversight for early warning",
        "prompt": "A model flags students at risk of failing. Design the human process.",
        "reasoning": [
          "Flags go to advisers, not automatic penalties.",
          "Advisers see reasons: attendance, assignments.",
          "Students can see and contest wrong data."
        ],
        "solution": "The model prioritises outreach; humans decide support. Outcomes and group metrics are reviewed each semester.",
        "result": "Help arrives earlier without automated punishment.",
        "whyItWorks": "Oversight design is part of the model system."
      }
    ],
    "guided": [
      {
        "prompt": "Write a fairness checklist for a hostel recommendation model: groups, metrics, data refused, oversight.",
        "hints": [
          "Name groups who might be underserved.",
          "Pick metrics per group with counts.",
          "Add privacy and appeal lines."
        ],
        "solution": "Groups: new students, students with disabilities, low-budget students. Metrics: recall of suitable listings per group with counts. Refused data: exact income, health details. Oversight: human review of complaints, published appeal contact, semester review.",
        "explanation": "A checklist turns values into verifiable practice."
      }
    ],
    "misconceptions": [
      "Removing a sensitive column does not make a model fair; proxies remain.",
      "Bias is not only a data problem; label definitions and deployment choices matter too.",
      "Privacy cannot be bolted on after collecting everything just in case."
    ],
    "transfer": "Write a one-page responsibility plan for a prediction system you might build: harms by error type, group metrics, data minimisation, oversight, appeal and monitoring. Name the decision you refuse to automate.",
    "recap": [
      "Bias flows from data, labels, features and deployment choices.",
      "Measure performance per group with counts, not averages alone.",
      "Collect minimum personal data with consent and protection.",
      "Humans stay accountable, with reasons, logs, appeal and monitoring."
    ],
    "practice": [
      {
        "prompt": "Why does deleting the gender column not ensure fairness?",
        "solution": "Proxy features can reconstruct it and outcomes may still differ by group."
      },
      {
        "prompt": "Overall recall 0.80, one group 0.61. Action?",
        "solution": "Investigate representation and errors for that group, report counts, fix or restrict use."
      },
      {
        "prompt": "Name two privacy practices for training data.",
        "solution": "Collect the minimum with consent, anonymise where possible, restrict access and delete on schedule."
      },
      {
        "prompt": "What must accompany automated flags about people?",
        "solution": "Human review, visible reasons, decision logs and an appeal path."
      },
      {
        "prompt": "Why monitor after launch?",
        "solution": "The world drifts, so performance and fairness decay without checks."
      }
    ]
  },
  "ai-ml-10": {
    "prerequisites": [
      "You can run the full workflow: data, split, model, metrics.",
      "You can write a short technical report with numbers."
    ],
    "sections": [
      {
        "heading": "Frame the capstone question",
        "explanation": "Choose a question someone cares about, with data you may legally and ethically use: your own collected data, open datasets, or simulated data clearly labelled. Define the label, features available at prediction time, and the decision the prediction supports. Scope to finish: one dataset, one baseline, one or two models, one report.",
        "code": "question: which students need support by week 6?\ndata: anonymised past records with permission\nbaseline: flag attendance below 60 percent",
        "output": "A finishable question with an honest baseline.",
        "checkpoint": "What decision will your prediction change?"
      },
      {
        "heading": "Build in workflow order",
        "explanation": "Inspect and clean data, split before modelling, fit the baseline, then the model, and evaluate both on the test set with cost-appropriate metrics. Check group performance and leakage. Keep a notebook or script that reruns end to end; a result nobody can reproduce is an anecdote.",
        "code": "inspect -> clean -> split -> baseline -> model -> evaluate -> report",
        "output": "The order prevents the classic self-deceptions.",
        "checkpoint": "Which step do students most often skip, and why does it matter?"
      },
      {
        "heading": "Report like a professional",
        "explanation": "State the question, data and its limits, methods, baseline and model metrics with counts, group checks, failures you inspected, and what you would do next. Show example errors, not only averages. If the model loses to the baseline, say so and explain; that honesty is exactly what employers and lecturers trust.",
        "code": "baseline recall 0.60, model recall 0.72, precision 0.68\nlimits: one semester, 240 students, attendance self-reported",
        "output": "Numbers with context and limits attached.",
        "checkpoint": "Which limit of your data most affects trust?"
      },
      {
        "heading": "Careers and next steps",
        "explanation": "Data analysts turn data into decisions with SQL, spreadsheets and Python. Data scientists add modelling and experiments. ML engineers ship models into products with APIs, monitoring and reliability. All need programming, statistics and clear communication. Build proof: finished projects, a readable portfolio, and contributions you can explain line by line.",
        "code": "analyst: questions + dashboards\nscientist: models + experiments\nML engineer: deployment + monitoring",
        "output": "Three paths sharing one foundation.",
        "checkpoint": "Which path fits your current strengths?"
      }
    ],
    "workedExamples": [
      {
        "title": "Plan a library demand capstone",
        "prompt": "Frame question, data, baseline and metrics.",
        "reasoning": [
          "Question: which titles need extra copies next semester?",
          "Data: anonymised borrowing counts per title per term.",
          "Baseline: last term's demand; metric: MAE in copies."
        ],
        "solution": "A regression capstone with a strong simple baseline. The model must beat last-term demand on held-out terms to claim value.",
        "result": "A complete, honest project scope.",
        "whyItWorks": "Baselines from the real process are the ones to beat."
      },
      {
        "title": "Spot the mistake: accuracy theatre",
        "prompt": "A capstone claims 99 percent accuracy with no baseline, no split described and data scraped without permission. List the failures.",
        "reasoning": [
          "No baseline: the number may be trivial.",
          "No split: likely tested on training data.",
          "No permission: ethical and possibly legal problem."
        ],
        "solution": "Redo with permitted data, a documented split, baseline comparison and metrics with counts. The honest number will be lower and worth more.",
        "result": "Credibility replaces theatre.",
        "whyItWorks": "Professional standards are the real grading rubric."
      },
      {
        "title": "Turn a project into portfolio proof",
        "prompt": "Package a finished capstone for employers.",
        "reasoning": [
          "README: question, data, method, results, limits.",
          "Code that reruns end to end.",
          "One chart and three example errors explained."
        ],
        "solution": "A reviewer understands the work in five minutes and can verify every number. That is portfolio proof.",
        "result": "Reproducibility plus honesty wins interviews.",
        "whyItWorks": "Show your working, including what failed."
      }
    ],
    "guided": [
      {
        "prompt": "Draft your capstone one-pager: question, data and permission, baseline, model, metrics, fairness check, report sections.",
        "hints": [
          "One line each, concrete and checkable.",
          "Name the decision the prediction supports.",
          "Include the limit you already know."
        ],
        "solution": "Example: predict week-6 support need from attendance and assignments, anonymised records with department permission, baseline attendance rule, logistic model, recall-first metrics with counts, per-faculty check, report covering data limits and error examples.",
        "explanation": "A one-pager that a lecturer can approve or improve in minutes."
      }
    ],
    "misconceptions": [
      "A capstone needs the newest model; it needs a clear question and honest evaluation.",
      "Careers in AI are not only research roles; analysis and engineering paths are large and reachable.",
      "A model that loses to the baseline is a failed project; reported well, it is good science."
    ],
    "transfer": "Commit to your capstone: write the one-pager, schedule the workflow steps, and define your report outline now. Then choose the career path you are aiming at and the next two skills to build this semester.",
    "recap": [
      "Frame a real question with permitted data and a baseline.",
      "Follow the workflow order and keep everything reproducible.",
      "Report metrics with counts, limits and example errors.",
      "Careers share programming, statistics and communication; finished projects prove them."
    ],
    "practice": [
      {
        "prompt": "What four things frame a capstone?",
        "solution": "Question, permitted data, baseline, and the decision the prediction supports."
      },
      {
        "prompt": "Why rerun end to end from one script?",
        "solution": "Reproducibility: others can verify every number."
      },
      {
        "prompt": "Model loses to baseline. Report how?",
        "solution": "State it plainly, analyse causes, and propose data or feature improvements."
      },
      {
        "prompt": "Name three AI career paths and one focus each.",
        "solution": "Analyst: decisions and dashboards. Scientist: models and experiments. ML engineer: deployment and monitoring."
      },
      {
        "prompt": "What belongs in a portfolio README?",
        "solution": "Question, data, method, results with counts, limits and how to rerun."
      }
    ]
  }
};
