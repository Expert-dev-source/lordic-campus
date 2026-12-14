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
,
{"id": "game-collision", "title": "11 \u00b7 Game collision", "lesson": "Axis-aligned boxes overlap when each box starts before the other ends on both axes. Touching edges can count or not; state the rule in tests.", "example": "overlaps({x:0,y:0,w:10,h:10},{x:9,y:9,w:10,h:10}) // true", "prompt": "Implement overlaps(a,b) for boxes {x,y,w,h}. Touching edges do not count as overlap.", "fn": "overlaps", "starter": "function overlaps(a, b) {\n  // Your code here\n}", "solution": "function overlaps(a,b){return a.x < b.x+b.w && a.x+a.w > b.x && a.y < b.y+b.h && a.y+a.h > b.y;}", "tests": [{"args": [{"x": 0, "y": 0, "w": 10, "h": 10}, {"x": 9, "y": 9, "w": 10, "h": 10}], "expected": true, "hidden": false}, {"args": [{"x": 0, "y": 0, "w": 10, "h": 10}, {"x": 10, "y": 0, "w": 10, "h": 10}], "expected": false, "hidden": false}, {"args": [{"x": 0, "y": 0, "w": 10, "h": 10}, {"x": 0, "y": 20, "w": 10, "h": 10}], "expected": false, "hidden": true}], "hints": ["Compare left and right edges.", "Both axes must overlap."]},
{"id": "snake-step", "title": "12 \u00b7 Snake movement", "lesson": "A snake is an array of points, head first. Moving adds a new head and usually removes the tail.", "example": "nextHead({x:2,y:3},{x:1,y:0}) // {x:3,y:3}", "prompt": "Implement nextHead(head, direction) returning a new point without mutating head.", "fn": "nextHead", "starter": "function nextHead(head, direction) {\n}", "solution": "function nextHead(head,direction){return {x:head.x+direction.x,y:head.y+direction.y};}", "tests": [{"args": [{"x": 2, "y": 3}, {"x": 1, "y": 0}], "expected": {"x": 3, "y": 3}, "hidden": false}, {"args": [{"x": 0, "y": 0}, {"x": 0, "y": -1}], "expected": {"x": 0, "y": -1}, "hidden": true}], "hints": ["Add x to x and y to y.", "Return a new object."]},
{"id": "quiz-score", "title": "13 \u00b7 Quiz scoring", "lesson": "Score by comparing each chosen answer index with the correct index. Missing answers score zero.", "example": "quizScore([0,1],[0,2]) // 1", "prompt": "Implement quizScore(answers, correct) returning the count of matching indexes.", "fn": "quizScore", "starter": "function quizScore(answers, correct) {\n}", "solution": "function quizScore(answers,correct){let score=0;for(let i=0;i<correct.length;i++)if(answers[i]===correct[i])score++;return score;}", "tests": [{"args": [[0, 1, 2], [0, 2, 2]], "expected": 2, "hidden": false}, {"args": [[], [1]], "expected": 0, "hidden": true}, {"args": [[1, 1], [1, 1]], "expected": 2, "hidden": false}], "hints": ["Loop over correct answers.", "Use strict equality."]},
{"id": "safe-text", "title": "14 \u00b7 Safe text for pages", "lesson": "When user text must appear in HTML, escape characters that have markup meaning. Prefer textContent in real DOM code.", "example": "escapeHtml('<b>') // '&lt;b&gt;'", "prompt": "Implement escapeHtml(text) escaping &, <, >, double quote and single quote.", "fn": "escapeHtml", "starter": "function escapeHtml(text) {\n}", "solution": "function escapeHtml(text){return String(text).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/\"/g,'&quot;').replace(/'/g,'&#39;');}", "tests": [{"args": ["<b>Ada & Co</b>"], "expected": "&lt;b&gt;Ada &amp; Co&lt;/b&gt;", "hidden": false}, {"args": ["\"x\""], "expected": "&quot;x&quot;", "hidden": true}], "hints": ["Escape ampersand first.", "Use replace with global regex."]},
{"id": "lead-check", "title": "15 \u00b7 Lead form checkpoint", "lesson": "A lead form needs a name and a reachable contact. Validate shape, trim spaces, and reject empty values before sending.", "example": "validLead(' Ada ','ada@example.com') // true", "prompt": "Implement validLead(name, contact): name non-empty after trim, contact contains @ with text before and after, or at least 7 digits.", "fn": "validLead", "starter": "function validLead(name, contact) {\n}", "solution": "function validLead(name,contact){const n=String(name).trim(),c=String(contact).trim();if(!n)return false;const email=/^[^@\\s]+@[^@\\s]+$/.test(c);const digits=c.replace(/\\D/g,'').length>=7;return email||digits;}", "tests": [{"args": [" Ada ", "ada@example.com"], "expected": true, "hidden": false}, {"args": ["", "ada@example.com"], "expected": false, "hidden": false}, {"args": ["Ada", "08064190488"], "expected": true, "hidden": true}, {"args": ["Ada", "hello"], "expected": false, "hidden": true}], "hints": ["Trim first.", "Count digits for phone contacts."]},
{"id": "api-status", "title": "16 \u00b7 API status meaning", "lesson": "HTTP status codes tell clients what happened: 2xx success, 4xx client problem, 5xx server problem.", "example": "statusKind(404) // 'client-error'", "prompt": "Implement statusKind(code): success 200-299, redirect 300-399, client-error 400-499, server-error 500-599, otherwise unknown.", "fn": "statusKind", "starter": "function statusKind(code) {\n}", "solution": "function statusKind(code){if(code>=200&&code<300)return 'success';if(code>=300&&code<400)return 'redirect';if(code>=400&&code<500)return 'client-error';if(code>=500&&code<600)return 'server-error';return 'unknown';}", "tests": [{"args": [201], "expected": "success", "hidden": false}, {"args": [404], "expected": "client-error", "hidden": false}, {"args": [503], "expected": "server-error", "hidden": true}, {"args": [99], "expected": "unknown", "hidden": true}], "hints": ["Check ranges in order."]}
,
{"id": "expert-group-count", "title": "17 \u00b7 Expert: frequency map", "lesson": "A hash map counts in one pass. Use a Map or object, default missing keys to zero, then increment.", "example": "groupCount(['a','b','a']) // {a:2,b:1}", "prompt": "Implement groupCount(items) returning an object of counts.", "fn": "groupCount", "starter": "function groupCount(items) {\n}", "solution": "function groupCount(items){const out={};for(const x of items)out[x]=(out[x]||0)+1;return out;}", "tests": [{"args": [["a", "b", "a"]], "expected": {"a": 2, "b": 1}, "hidden": false}, {"args": [[]], "expected": {}, "hidden": true}], "hints": ["Default with || 0."]},
{"id": "expert-chunk", "title": "18 \u00b7 Expert: chunk an array", "lesson": "Chunking slices an array into groups. Advance the index by size each step.", "example": "chunk([1,2,3],2) // [[1,2],[3]]", "prompt": "Implement chunk(items,size). Size is a positive integer.", "fn": "chunk", "starter": "function chunk(items, size) {\n}", "solution": "function chunk(items,size){const out=[];for(let i=0;i<items.length;i+=size)out.push(items.slice(i,i+size));return out;}", "tests": [{"args": [[1, 2, 3, 4, 5], 2], "expected": [[1, 2], [3, 4], [5]], "hidden": false}, {"args": [[], 3], "expected": [], "hidden": true}], "hints": ["slice does not mutate."]},
{"id": "expert-two-sum", "title": "19 \u00b7 Expert: two sum with a map", "lesson": "Store each value index. For each number, the partner needed is target minus number. One pass, O(n).", "example": "twoSum([2,7,11],9) // [0,1]", "prompt": "Implement twoSum(nums,target) returning indexes of the pair, or [] if none.", "fn": "twoSum", "starter": "function twoSum(nums, target) {\n}", "solution": "function twoSum(nums,target){const seen=new Map();for(let i=0;i<nums.length;i++){const need=target-nums[i];if(seen.has(need))return [seen.get(need),i];seen.set(nums[i],i);}return [];}", "tests": [{"args": [[2, 7, 11], 9], "expected": [0, 1], "hidden": false}, {"args": [[1, 2], 9], "expected": [], "hidden": true}, {"args": [[3, 3], 6], "expected": [0, 1], "hidden": true}], "hints": ["Check before storing current."]},
{"id": "expert-window", "title": "20 \u00b7 Expert: sliding window maximum sum", "lesson": "Keep a running window sum: add the entering value, subtract the leaving value.", "example": "maxWindowSum([2,1,5,1,3,2],3) // 9", "prompt": "Implement maxWindowSum(nums,k). Return null if k is invalid or larger than length.", "fn": "maxWindowSum", "starter": "function maxWindowSum(nums, k) {\n}", "solution": "function maxWindowSum(nums,k){if(!Number.isInteger(k)||k<1||k>nums.length)return null;let sum=0;for(let i=0;i<k;i++)sum+=nums[i];let best=sum;for(let i=k;i<nums.length;i++){sum+=nums[i]-nums[i-k];best=Math.max(best,sum);}return best;}", "tests": [{"args": [[2, 1, 5, 1, 3, 2], 3], "expected": 9, "hidden": false}, {"args": [[1], 2], "expected": null, "hidden": true}], "hints": ["Slide, do not re-add."]},
{"id": "expert-unique-by", "title": "21 \u00b7 Expert: unique by key", "lesson": "A Set of seen keys keeps the first record for each key, preserving order.", "example": "uniqueBy([{id:1},{id:1},{id:2}],'id').length // 2", "prompt": "Implement uniqueBy(records,key) keeping first occurrence.", "fn": "uniqueBy", "starter": "function uniqueBy(records, key) {\n}", "solution": "function uniqueBy(records,key){const seen=new Set(),out=[];for(const r of records){if(!seen.has(r[key])){seen.add(r[key]);out.push(r);}}return out;}", "tests": [{"args": [[{"id": 1, "n": "a"}, {"id": 1, "n": "b"}, {"id": 2, "n": "c"}], "id"], "expected": [{"id": 1, "n": "a"}, {"id": 2, "n": "c"}], "hidden": false}, {"args": [[], "id"], "expected": [], "hidden": true}], "hints": ["Set.has is O(1) average."]},
{"id": "expert-flatten", "title": "22 \u00b7 Expert: flatten nested arrays", "lesson": "Recursion flattens any depth: if an item is an array, flatten it, else keep it.", "example": "flattenDeep([1,[2,[3]]]) // [1,2,3]", "prompt": "Implement flattenDeep(items) for nested arrays of values.", "fn": "flattenDeep", "starter": "function flattenDeep(items) {\n}", "solution": "function flattenDeep(items){const out=[];for(const x of items){if(Array.isArray(x))out.push(...flattenDeep(x));else out.push(x);}return out;}", "tests": [{"args": [[1, [2, [3, 4]], 5]], "expected": [1, 2, 3, 4, 5], "hidden": false}, {"args": [[[], [[]]]], "expected": [], "hidden": true}], "hints": ["Base case is a non-array value."]}
];
