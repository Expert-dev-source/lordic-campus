export type JsTest = { args: unknown[]; expected: unknown; hidden: boolean };
export type JsLab = { id: string; title: string; lesson: string; example: string; prompt: string; fn: string; starter: string; solution: string; tests: JsTest[]; hints: string[] };
export const JS_LABS: JsLab[] = [
  {
    "id": "values",
    "title": "01 · Values and variables",
    "lesson": "A value is data. const prevents rebinding a variable, while let allows rebinding. Numbers and strings are different types: 2 + 3 gives 5, but '2' + '3' gives '23'. A function should return the value that its caller needs.",
    "example": "const price = 120;\nconst count = 3;\nconsole.log(price * count); // 360",
    "prompt": "Implement total(price, quantity) to return the numeric product. Inputs are non-negative numbers.",
    "fn": "total",
    "starter": "function total(price, quantity) {\n  // Your code here\n}",
    "solution": "function total(price, quantity) { return price * quantity; }",
    "tests": [
      {
        "args": [
          120,
          3
        ],
        "expected": 360,
        "hidden": false
      },
      {
        "args": [
          0,
          10
        ],
        "expected": 0,
        "hidden": false
      },
      {
        "args": [
          2.5,
          4
        ],
        "expected": 10,
        "hidden": true
      }
    ],
    "hints": [
      "Use the multiplication operator *.",
      "Return price * quantity rather than logging it."
    ]
  },
  {
    "id": "conditions",
    "title": "02 · Decisions and validation",
    "lesson": "An if statement chooses behavior according to a Boolean expression. Use === for strict equality. Return early when input is invalid; this makes the valid path easier to read.",
    "example": "function validateScore(score) {\n  if (!Number.isFinite(score) || score < 0 || score > 100) {\n    return 'Invalid';\n  }\n  return 'Valid';\n}\nconsole.log(validateScore(101)); // Invalid",
    "prompt": "Implement grade(score). Return 'Invalid' for non-finite numbers, non-numbers or scores outside 0–100; otherwise return 'Pass' at 50 or above, 'Fail' below 50.",
    "fn": "grade",
    "starter": "function grade(score) {\n  // Your code here\n}",
    "solution": "function grade(score) { if (!Number.isFinite(score) || score < 0 || score > 100) return 'Invalid'; return score >= 50 ? 'Pass' : 'Fail'; }",
    "tests": [
      {
        "args": [
          50
        ],
        "expected": "Pass",
        "hidden": false
      },
      {
        "args": [
          49
        ],
        "expected": "Fail",
        "hidden": false
      },
      {
        "args": [
          101
        ],
        "expected": "Invalid",
        "hidden": true
      },
      {
        "args": [
          "50"
        ],
        "expected": "Invalid",
        "hidden": true
      },
      {
        "args": [
          0
        ],
        "expected": "Fail",
        "hidden": true
      }
    ],
    "hints": [
      "Number.isFinite does not coerce strings.",
      "Check invalid input before the passing threshold."
    ]
  },
  {
    "id": "loops",
    "title": "03 · Loops and accumulation",
    "lesson": "A for...of loop visits each element of an array. An accumulator remembers partial results. Initialising the accumulator to zero allows an empty array to return zero.",
    "example": "let sum = 0;\nfor (const n of [2, 4, 6]) sum += n;\nconsole.log(sum); // 12",
    "prompt": "Implement sumEven(numbers) to sum only even integers in an array. Empty input returns zero.",
    "fn": "sumEven",
    "starter": "function sumEven(numbers) {\n  // Your code here\n}",
    "solution": "function sumEven(numbers) { let sum=0; for(const n of numbers) if(n%2===0) sum+=n; return sum; }",
    "tests": [
      {
        "args": [
          [
            1,
            2,
            3,
            4
          ]
        ],
        "expected": 6,
        "hidden": false
      },
      {
        "args": [
          []
        ],
        "expected": 0,
        "hidden": false
      },
      {
        "args": [
          [
            -2,
            4,
            7
          ]
        ],
        "expected": 2,
        "hidden": true
      },
      {
        "args": [
          [
            1,
            3
          ]
        ],
        "expected": 0,
        "hidden": true
      }
    ],
    "hints": [
      "Start with a variable set to zero.",
      "Use n % 2 === 0 inside a loop."
    ]
  },
  {
    "id": "arrays",
    "title": "04 · Arrays and transformations",
    "lesson": "Arrays preserve order. filter keeps elements that satisfy a predicate, map creates a new array by transforming elements, and reduce combines them. Avoid modifying the original array when a function is meant to return a transformation.",
    "example": "const scores = [35, 90, 50];\nconst passed = scores.filter(n => n >= 50); // [90, 50]",
    "prompt": "Implement passedNames(students) to return names of students with score >= 50 in their original order.",
    "fn": "passedNames",
    "starter": "function passedNames(students) {\n  // Your code here\n}",
    "solution": "function passedNames(students) { return students.filter(s=>s.score>=50).map(s=>s.name); }",
    "tests": [
      {
        "args": [
          [
            {
              "name": "Ada",
              "score": 49
            },
            {
              "name": "Ben",
              "score": 50
            },
            {
              "name": "Chi",
              "score": 80
            }
          ]
        ],
        "expected": [
          "Ben",
          "Chi"
        ],
        "hidden": false
      },
      {
        "args": [
          []
        ],
        "expected": [],
        "hidden": false
      },
      {
        "args": [
          [
            {
              "name": "A",
              "score": 100
            }
          ]
        ],
        "expected": [
          "A"
        ],
        "hidden": true
      }
    ],
    "hints": [
      "Filter student objects by score first.",
      "Map the surviving objects to their name property."
    ]
  },
  {
    "id": "objects",
    "title": "05 · Objects and data modelling",
    "lesson": "Objects group named properties. A Map is useful when keys come from arbitrary user input. For an object result, Object.fromEntries converts key-value pairs without treating special strings as prototype assignments.",
    "example": "const counts = new Map();\ncounts.set('math', (counts.get('math') ?? 0) + 1);",
    "prompt": "Implement frequency(words) to return an object mapping each word to its occurrence count. Treat words as exact strings, including '__proto__'.",
    "fn": "frequency",
    "starter": "function frequency(words) {\n  // Your code here\n}",
    "solution": "function frequency(words) { const counts=new Map(); for(const word of words) counts.set(word,(counts.get(word)??0)+1); return Object.fromEntries(counts); }",
    "tests": [
      {
        "args": [
          [
            "a",
            "b",
            "a"
          ]
        ],
        "expected": {
          "a": 2,
          "b": 1
        },
        "hidden": false
      },
      {
        "args": [
          []
        ],
        "expected": {},
        "hidden": false
      },
      {
        "args": [
          [
            "__proto__",
            "constructor",
            "__proto__"
          ]
        ],
        "expected": {
          ["__proto__"]: 2,
          "constructor": 1
        },
        "hidden": true
      }
    ],
    "hints": [
      "Use a Map to keep counts by word.",
      "Convert the Map with Object.fromEntries."
    ]
  },
  {
    "id": "functions",
    "title": "06 · Functions and pure transformations",
    "lesson": "A pure transformation returns a result without modifying the input. Object spread creates a shallow copy; map can return a new array with one changed element. Nested objects still need separate copies if changed.",
    "example": "const task = { id: 1, done: false };\nconst updated = { ...task, done: true };",
    "prompt": "Implement completeTask(tasks, id) to return a new array where only the matching task has done set to true. Preserve other properties and order.",
    "fn": "completeTask",
    "starter": "function completeTask(tasks, id) {\n  // Your code here\n}",
    "solution": "function completeTask(tasks,id) { return tasks.map(t=>t.id===id?{...t,done:true}:t); }",
    "tests": [
      {
        "args": [
          [
            {
              "id": 1,
              "done": false,
              "title": "Read"
            },
            {
              "id": 2,
              "done": false
            }
          ],
          1
        ],
        "expected": [
          {
            "id": 1,
            "done": true,
            "title": "Read"
          },
          {
            "id": 2,
            "done": false
          }
        ],
        "hidden": false
      },
      {
        "args": [
          [
            {
              "id": 1,
              "done": false
            }
          ],
          9
        ],
        "expected": [
          {
            "id": 1,
            "done": false
          }
        ],
        "hidden": false
      },
      {
        "args": [
          [],
          1
        ],
        "expected": [],
        "hidden": true
      }
    ],
    "hints": [
      "Use map to visit each task.",
      "For a matching id, return a copied object with done: true."
    ]
  },
  {
    "id": "strings",
    "title": "07 · Strings and normalization",
    "lesson": "trim removes whitespace at both ends. toLowerCase normalizes case. replace with a regular expression can replace repeated whitespace. Define precisely what characters should remain, and test empty values.",
    "example": "const label = '  Hello WORLD  ';\nconsole.log(label.trim().toLowerCase());",
    "prompt": "Implement slug(title) to trim the string, lowercase it, and replace each run of whitespace with a single hyphen. Preserve non-whitespace characters.",
    "fn": "slug",
    "starter": "function slug(title) {\n  // Your code here\n}",
    "solution": "function slug(title) { return title.trim().toLowerCase().replace(/\\s+/g,'-'); }",
    "tests": [
      {
        "args": [
          "  Hello WORLD  "
        ],
        "expected": "hello-world",
        "hidden": false
      },
      {
        "args": [
          "A   B\tC"
        ],
        "expected": "a-b-c",
        "hidden": false
      },
      {
        "args": [
          "   "
        ],
        "expected": "",
        "hidden": true
      },
      {
        "args": [
          "A_B"
        ],
        "expected": "a_b",
        "hidden": true
      }
    ],
    "hints": [
      "Chain trim and toLowerCase.",
      "Use replace(/\\s+/g, '-') for whitespace runs."
    ]
  },
  {
    "id": "algorithms",
    "title": "08 · Searching efficiently",
    "lesson": "A Set tracks distinct values and normally supports efficient membership checks. Using a Set lets you detect repeated values in one pass rather than comparing every pair. Complexity estimates describe growth, not exact execution time.",
    "example": "const seen = new Set();\nseen.add('A');\nconsole.log(seen.has('A')); // true",
    "prompt": "Implement firstDuplicate(values) to return the first value encountered for the second time, or null if none repeats. Values are integers.",
    "fn": "firstDuplicate",
    "starter": "function firstDuplicate(values) {\n  // Your code here\n}",
    "solution": "function firstDuplicate(values) { const seen=new Set(); for(const n of values){ if(seen.has(n)) return n; seen.add(n); } return null; }",
    "tests": [
      {
        "args": [
          [
            2,
            1,
            3,
            1,
            2
          ]
        ],
        "expected": 1,
        "hidden": false
      },
      {
        "args": [
          []
        ],
        "expected": null,
        "hidden": false
      },
      {
        "args": [
          [
            0,
            0
          ]
        ],
        "expected": 0,
        "hidden": true
      },
      {
        "args": [
          [
            1,
            2,
            3
          ]
        ],
        "expected": null,
        "hidden": true
      }
    ],
    "hints": [
      "Keep a Set of previously seen values.",
      "Check membership before adding each value."
    ]
  },
  {
    "id": "async",
    "title": "09 · Promises and asynchronous functions",
    "lesson": "An async function always returns a Promise. await pauses that function until a promise settles; it does not block the whole browser. try/catch can handle a rejection. This lab uses promises without accessing the network.",
    "example": "async function twice(promise) {\n  const n = await promise;\n  return n * 2;\n}",
    "prompt": "Implement async sumAsync(numbers) to await Promise.resolve(numbers), then return the sum of the resolved array. Empty arrays return zero.",
    "fn": "sumAsync",
    "starter": "async function sumAsync(numbers) {\n  // Your code here\n}",
    "solution": "async function sumAsync(numbers) { const values=await Promise.resolve(numbers); return values.reduce((a,b)=>a+b,0); }",
    "tests": [
      {
        "args": [
          [
            1,
            2,
            3
          ]
        ],
        "expected": 6,
        "hidden": false
      },
      {
        "args": [
          []
        ],
        "expected": 0,
        "hidden": false
      },
      {
        "args": [
          [
            -3,
            1
          ]
        ],
        "expected": -2,
        "hidden": true
      }
    ],
    "hints": [
      "Await Promise.resolve(numbers).",
      "Use reduce with initial value 0."
    ]
  },
  {
    "id": "capstone",
    "title": "10 · Business logic capstone",
    "lesson": "Real applications enforce a contract across multiple rules. Separate validation, calculation and result construction. A total expressed in integer cents avoids typical floating-point money surprises. In production, prices must come from a trusted source.",
    "example": "const subtotalCents = 2500;\nconst discountCents = Math.floor(subtotalCents * 0.1);",
    "prompt": "Implement checkout(items). Each item has priceCents and quantity, both non-negative safe integers. Return {subtotal, discount, total} with 10% rounded down on subtotals >= 5000; return null for invalid entries or unsafe sums. Empty input gives all zeros.",
    "fn": "checkout",
    "starter": "function checkout(items) {\n  // Your code here\n}",
    "solution": "function checkout(items) { let subtotal=0; for(const i of items){ if(!Number.isSafeInteger(i.priceCents)||!Number.isSafeInteger(i.quantity)||i.priceCents<0||i.quantity<0) return null; subtotal+=i.priceCents*i.quantity; if(!Number.isSafeInteger(subtotal)) return null; } const discount=subtotal>=5000?Math.floor(subtotal/10):0; return {subtotal,discount,total:subtotal-discount}; }",
    "tests": [
      {
        "args": [
          [
            {
              "priceCents": 2500,
              "quantity": 2
            }
          ]
        ],
        "expected": {
          "subtotal": 5000,
          "discount": 500,
          "total": 4500
        },
        "hidden": false
      },
      {
        "args": [
          [
            {
              "priceCents": 4999,
              "quantity": 1
            }
          ]
        ],
        "expected": {
          "subtotal": 4999,
          "discount": 0,
          "total": 4999
        },
        "hidden": false
      },
      {
        "args": [
          []
        ],
        "expected": {
          "subtotal": 0,
          "discount": 0,
          "total": 0
        },
        "hidden": true
      },
      {
        "args": [
          [
            {
              "priceCents": 1.2,
              "quantity": 1
            }
          ]
        ],
        "expected": null,
        "hidden": true
      },
      {
        "args": [
          [
            {
              "priceCents": 9007199254740991,
              "quantity": 2
            }
          ]
        ],
        "expected": null,
        "hidden": true
      }
    ],
    "hints": [
      "Check Number.isSafeInteger for both fields and the running subtotal.",
      "Compute discount with Math.floor(subtotal / 10) only at the threshold."
    ]
  }
];
