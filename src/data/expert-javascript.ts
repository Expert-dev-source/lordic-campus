import type { AcademicLesson } from "./academic-lessons";
import type { DeepLesson } from "./deep-lessons";

export const JAVASCRIPT_EXPERT_LESSONS: AcademicLesson[] = [
  {
    "id": "javascript-13",
    "courseId": "javascript",
    "module": 13,
    "title": "Types, coercion and equality without surprises",
    "outcome": "Predict what JavaScript converts, when it converts, and which equality test to trust.",
    "minutes": 80,
    "lesson": "A type is the kind of a value: string, number, boolean, bigint, symbol, undefined, null or object. Coercion means JavaScript quietly converts a value from one type to another, for example turning the string 500 into a number during subtraction. Coercion is not random: each operator has rules. Experts do not memorise every strange case; they convert on purpose with Number, String and Boolean, compare with triple equals, and check NaN with Number.isNaN.",
    "example": "A form gives you the string 1500 for a data bundle. Number of that string is 1500, so adding a 200 naira fee gives 1700. Adding without converting joins text and gives 1500200, which is the classic beginner bug in expert clothing.",
    "task": "Predict, run, check: write ten expressions mixing strings, numbers, booleans, null and undefined with plus, minus and triple equals. Write your prediction first, run each one, and write the rule that explains every miss.",
    "questions": [
      {
        "prompt": "What does console.log(\"5\" - 3) print?",
        "options": [
          "53",
          "2",
          "NaN",
          "An error"
        ],
        "answer": 1,
        "why": "Minus only works on numbers, so JavaScript converts the string 5 to the number 5, and 5 - 3 is 2."
      },
      {
        "prompt": "Which test correctly checks whether x is NaN?",
        "options": [
          "x === NaN",
          "x == NaN",
          "Number.isNaN(x)",
          "typeof x === \"NaN\""
        ],
        "answer": 2,
        "why": "NaN is not equal to anything, not even itself, so x === NaN is always false. Number.isNaN(x) is the reliable test."
      },
      {
        "prompt": "What is typeof null?",
        "options": [
          "null",
          "undefined",
          "object",
          "boolean"
        ],
        "answer": 2,
        "why": "typeof null is object. This is a famous old bug kept for compatibility, so test for null with x === null."
      }
    ],
    "terms": [
      "Type",
      "Coercion",
      "Strict equality",
      "NaN",
      "Truthy",
      "Falsy",
      "BigInt",
      "Symbol"
    ]
  },
  {
    "id": "javascript-14",
    "courseId": "javascript",
    "module": 14,
    "title": "Scope, hoisting and closures",
    "outcome": "Know exactly where every name lives, when it exists, and how functions remember.",
    "minutes": 85,
    "lesson": "Scope means the region of code where a name can be used. JavaScript has global scope for the whole file, function scope inside a function, and block scope inside curly braces for let and const. Hoisting means declarations are registered before code runs, which is why a function declaration can be called early but a let variable cannot be touched before its line. A closure is a function that remembers variables from where it was created, even after that outer function has finished.",
    "example": "A counter factory creates a private count. Each call to the factory makes a fresh count, and only the returned function can change it. That is a closure doing real work: private state without a class.",
    "task": "Build a makeWallet starting balance closure with deposit and balance functions, prove two wallets do not share money, and deliberately trigger the temporal dead zone error to see its exact message.",
    "questions": [
      {
        "prompt": "Inside a block, which declaration stays inside the block?",
        "options": [
          "var",
          "let",
          "function name only",
          "All of them escape"
        ],
        "answer": 1,
        "why": "let and const are block scoped: they exist only inside their curly braces. var ignores blocks and belongs to the whole function."
      },
      {
        "prompt": "What does reading a let variable before its declaration line throw?",
        "options": [
          "undefined",
          "ReferenceError: Cannot access before initialization",
          "TypeError",
          "It prints null"
        ],
        "answer": 1,
        "why": "The name is registered but not yet initialised, in the temporal dead zone, so reading it throws a ReferenceError."
      },
      {
        "prompt": "A closure remembers what, exactly?",
        "options": [
          "A copy of values at creation",
          "The variables themselves from its birthplace scope",
          "Only global variables",
          "The last return value"
        ],
        "answer": 1,
        "why": "A closure keeps access to the actual variables where it was created, so later changes to those variables are visible to it."
      }
    ],
    "terms": [
      "Scope",
      "Block scope",
      "Hoisting",
      "Temporal dead zone",
      "Closure",
      "Lexical scope",
      "Shadowing",
      "IIFE"
    ]
  },
  {
    "id": "javascript-15",
    "courseId": "javascript",
    "module": 15,
    "title": "this, call, apply, bind and arrow functions",
    "outcome": "Decide what this means in any call, and control it deliberately instead of guessing.",
    "minutes": 85,
    "lesson": "The keyword this means the object a function is currently working for, and it is decided by how the function is called, not where it is written. Call a function as a method, obj.method(), and this is obj. Call it bare, method(), and this is undefined in strict mode and modules, or the global object in sloppy scripts. Arrow functions are the exception: they have no this of their own and borrow the this from the surrounding code. call, apply and bind let you set this yourself.",
    "example": "A wallet object has a balance and a spend method using this.balance. Detach the method into a variable and call it bare, and this is lost: the exact bug behind countless Cannot read properties of undefined errors in real apps.",
    "task": "Take a method that uses this, break it three ways by detaching it, passing it as a callback and using an arrow wrongly, then fix each break with bind or an arrow in the right place. Predict, run, check every step.",
    "questions": [
      {
        "prompt": "In obj.method(), what is this inside method?",
        "options": [
          "The function itself",
          "obj",
          "undefined always",
          "The global object"
        ],
        "answer": 1,
        "why": "A method call sets this to the object before the dot, here obj. The call site decides, not the definition."
      },
      {
        "prompt": "What does bind return?",
        "options": [
          "The result of calling the function",
          "A new function with this fixed",
          "undefined",
          "The bound object"
        ],
        "answer": 1,
        "why": "bind does not call anything. It returns a new function whose this is permanently set to the object you gave."
      },
      {
        "prompt": "An arrow function gets its this from where?",
        "options": [
          "Its caller",
          "The object before the dot",
          "The surrounding code where it was written",
          "It is always undefined"
        ],
        "answer": 2,
        "why": "Arrow functions have no own this; they capture the this of the enclosing scope at creation time."
      }
    ],
    "terms": [
      "this",
      "Method call",
      "Strict mode",
      "call",
      "apply",
      "bind",
      "Arrow function",
      "Callback"
    ]
  },
  {
    "id": "javascript-16",
    "courseId": "javascript",
    "module": 16,
    "title": "Prototypes, classes and inheritance",
    "outcome": "Use classes confidently because you know the prototype chain underneath them.",
    "minutes": 90,
    "lesson": "Every object has a prototype: another object it inherits properties from. When you read obj.name and obj has no name, JavaScript looks up the prototype chain until it finds one or reaches null. A class is friendly syntax over this system: the constructor builds instances, methods live once on the prototype and are shared, and extends links one class chain to another. Private fields written with a hash are truly private. Composition, building from small parts, often beats deep inheritance.",
    "example": "A Student class extends Person: every student reuses the greet method from Person.prototype, while each student keeps their own name and matric number. One shared method, many individual records.",
    "task": "Model a library: a Member class, a StudentMember subclass with a borrowing limit, a private field for fines, and a static method counting members. Then inspect the prototype chain with Object.getPrototypeOf and instanceof.",
    "questions": [
      {
        "prompt": "Where do class methods live?",
        "options": [
          "Copied into every instance",
          "On the class prototype, shared",
          "In the constructor only",
          "On the global object"
        ],
        "answer": 1,
        "why": "Methods are stored once on the prototype and shared by all instances, which saves memory and allows one fix to reach everyone."
      },
      {
        "prompt": "What does calling a class without new throw?",
        "options": [
          "It works like a function",
          "TypeError: Class constructor cannot be invoked without 'new'",
          "undefined",
          "SyntaxError at parse time only"
        ],
        "answer": 1,
        "why": "Classes must be called with new. The exact message names the class, for example Class constructor Student cannot be invoked without 'new'."
      },
      {
        "prompt": "A field declared as #balance is accessible from where?",
        "options": [
          "Anywhere with dot access",
          "Only inside the class body",
          "Subclasses only",
          "After JSON.stringify"
        ],
        "answer": 1,
        "why": "Hash private fields are enforced by the language: only code inside the class can touch them, not even subclasses."
      }
    ],
    "terms": [
      "Prototype",
      "Prototype chain",
      "Class",
      "Constructor",
      "Instance",
      "Inheritance",
      "Private field",
      "Static method",
      "Composition"
    ]
  },
  {
    "id": "javascript-17",
    "courseId": "javascript",
    "module": 17,
    "title": "Arrays and objects: mastery of methods",
    "outcome": "Transform, search, group and copy data with the right method, and know what mutates.",
    "minutes": 90,
    "lesson": "Expert data work is choosing the right method and knowing whether it mutates, meaning changes the original in place, or returns something new. map transforms, filter selects, reduce accumulates, find and findIndex search, some and every test, sort and reverse reorder in place, and slice, concat and spread copy. Objects pair with Object.keys, values and entries. The golden rules: never sort numbers without a comparator, never mutate data you do not own, and copy before you reorder.",
    "example": "From a list of student scores, one chain filters passes, maps to grades and reduces to an average, leaving the original scores untouched for the next report.",
    "task": "Take a list of market items with names, prices and categories. Produce the total, the dearest item, items grouped by category and a price-sorted copy, proving the original order never changed.",
    "questions": [
      {
        "prompt": "Which method returns a new array and never mutates?",
        "options": [
          "sort",
          "push",
          "map",
          "splice"
        ],
        "answer": 2,
        "why": "map builds a new array of transformed items. sort, push and splice all change the original array in place."
      },
      {
        "prompt": "What does [10, 9, 80].sort() give without a comparator?",
        "options": [
          "[9, 10, 80]",
          "[10, 80, 9]",
          "[80, 10, 9]",
          "An error"
        ],
        "answer": 1,
        "why": "Default sort converts items to strings and compares text, so 10 and 80 come before 9. Pass (a, b) => a - b for numbers."
      },
      {
        "prompt": "reduce with no initial value on an empty array does what?",
        "options": [
          "Returns 0",
          "Returns undefined",
          "Throws a TypeError",
          "Returns an empty array"
        ],
        "answer": 2,
        "why": "With nothing to start from and no first item, reduce throws TypeError: Reduce of empty array with no initial value. Always pass an initial value."
      }
    ],
    "terms": [
      "Mutate",
      "map",
      "filter",
      "reduce",
      "Comparator",
      "Shallow copy",
      "Entries",
      "Grouping"
    ]
  },
  {
    "id": "javascript-18",
    "courseId": "javascript",
    "module": 18,
    "title": "Destructuring, spread, rest and modules",
    "outcome": "Unpack data, copy and merge safely, and split code into modules with clear borders.",
    "minutes": 85,
    "lesson": "Destructuring unpacks values from arrays and objects into named variables in one line, with defaults for missing pieces and renaming when names clash. Spread expands an array or object into a new one, ideal for copies and merges. Rest collects leftover items into an array, in parameters or destructuring. Modules split code across files: export shares, import receives, each file has its own scope, and top-level this is undefined. Together these four tools are the daily grammar of modern JavaScript and every framework.",
    "example": "An API student record is unpacked into name, matric and course with a default level, copied with an updated level using spread, and the helper that formats it lives in its own module imported where needed.",
    "task": "Split a small expense app into two modules: money.js exporting format and total helpers, app.js importing them. Use destructuring with defaults on sample records and spread to update one record without mutating it.",
    "questions": [
      {
        "prompt": "const { name: fullName } = student; creates which variable?",
        "options": [
          "name",
          "fullName",
          "student.name",
          "Both name and fullName"
        ],
        "answer": 1,
        "why": "The part after the colon is the new variable name. This renaming is how you avoid clashes when unpacking."
      },
      {
        "prompt": "In function sum(...nums), what is nums?",
        "options": [
          "The first argument",
          "An array of all arguments",
          "undefined",
          "An arguments object only"
        ],
        "answer": 1,
        "why": "Rest parameters collect every argument into a real array, so array methods like reduce work directly."
      },
      {
        "prompt": "A module file's top-level variables are visible where?",
        "options": [
          "Everywhere, like globals",
          "Only in that file unless exported",
          "Only in HTML",
          "In files with the same name"
        ],
        "answer": 1,
        "why": "Each module has its own scope. Nothing leaks; other files see only what you export and they import."
      }
    ],
    "terms": [
      "Destructuring",
      "Default value",
      "Spread",
      "Rest parameter",
      "Module",
      "Export",
      "Import",
      "Shallow copy"
    ]
  },
  {
    "id": "javascript-19",
    "courseId": "javascript",
    "module": 19,
    "title": "Promises and async await",
    "outcome": "Handle waiting without blocking: promises, chaining, parallel work and honest errors.",
    "minutes": 90,
    "lesson": "Asynchronous code starts work that finishes later, like a network request, without freezing the page. A promise is an object representing a future result: pending while waiting, fulfilled with a value, or rejected with a reason. then handles success, catch handles failure, and finally runs either way. async functions always return a promise, and await pauses inside that function until a promise settles, letting asynchronous code read top to bottom. Errors in async code travel as rejections, caught with try and catch around await.",
    "example": "Loading a student record: fetch returns a promise, await waits for the response, await waits again for the JSON body, and a try catch turns network failure into a clear message instead of a frozen spinner.",
    "task": "Build a fake API with setTimeout promises: load a profile, then courses, first sequentially and then in parallel with Promise.all, timing both. Add a failing request and handle it without crashing the rest.",
    "questions": [
      {
        "prompt": "An async function always returns what?",
        "options": [
          "The value you return, directly",
          "A promise",
          "undefined",
          "A callback"
        ],
        "answer": 1,
        "why": "async wraps your return value in a fulfilled promise, and a thrown error becomes a rejection. Callers always await or then it."
      },
      {
        "prompt": "What does await do to the rest of the page?",
        "options": [
          "Freezes everything",
          "Pauses only the async function; other code keeps running",
          "Cancels timers",
          "Blocks rendering until done"
        ],
        "answer": 1,
        "why": "await suspends that one function and returns control to the event loop, so clicks, timers and rendering continue."
      },
      {
        "prompt": "Promise.all rejects when what happens?",
        "options": [
          "All promises reject",
          "The first promise rejects",
          "Never",
          "After a timeout"
        ],
        "answer": 1,
        "why": "Promise.all fails fast on the first rejection, though the other promises keep running in the background. Promise.allSettled waits for every outcome."
      }
    ],
    "terms": [
      "Asynchronous",
      "Promise",
      "Fulfilled",
      "Rejected",
      "async",
      "await",
      "Promise.all",
      "Unhandled rejection"
    ]
  },
  {
    "id": "javascript-20",
    "courseId": "javascript",
    "module": 20,
    "title": "The event loop, timers and microtasks",
    "outcome": "Predict the exact order of logs, timers and promises, and keep the page responsive.",
    "minutes": 85,
    "lesson": "JavaScript runs one piece of code at a time on a single thread. The call stack tracks functions currently running; when it empties, the event loop picks the next job from queues. Microtasks, mainly promise handlers and queueMicrotask, run immediately after the current task and before any timer. Timers and events are macrotasks, often just called tasks: each runs, then all microtasks drain, then the browser may render. Long synchronous work blocks everything, including clicks and painting, which is why chunking and workers exist.",
    "example": "A click handler that calculates for two seconds freezes the whole page: no spinner animation, no scrolling, nothing. The event loop cannot help until the stack empties, so experts break heavy work into pieces.",
    "task": "Write five order-prediction puzzles mixing console.log, setTimeout 0, Promise.then, queueMicrotask and async await. Predict each order in writing, run, and explain every surprise using stack, microtask and task language.",
    "questions": [
      {
        "prompt": "In what order do these print: log A, setTimeout log B 0, Promise.then log C, log D?",
        "options": [
          "A B C D",
          "A D C B",
          "A C D B",
          "A D B C"
        ],
        "answer": 1,
        "why": "Synchronous code first: A, D. Then microtasks: C. Then the timer task: B. So the order is A D C B."
      },
      {
        "prompt": "setTimeout(fn, 0) means fn runs when?",
        "options": [
          "Immediately, interrupting current code",
          "After current code and microtasks, at the earliest next task",
          "Exactly 0 milliseconds later, guaranteed",
          "Before promise handlers"
        ],
        "answer": 1,
        "why": "Zero is a minimum delay, not a promise. The callback waits for the stack to empty and microtasks to drain, and browsers may clamp nested timers."
      },
      {
        "prompt": "A long while loop in a click handler causes what?",
        "options": [
          "Faster rendering",
          "The page freezes until it finishes",
          "Timers run in parallel",
          "Only that button is affected"
        ],
        "answer": 1,
        "why": "One thread runs everything: while the loop holds the stack, clicks, timers and painting all wait."
      }
    ],
    "terms": [
      "Call stack",
      "Event loop",
      "Task",
      "Microtask",
      "setTimeout",
      "setInterval",
      "queueMicrotask",
      "Blocking"
    ]
  },
  {
    "id": "javascript-21",
    "courseId": "javascript",
    "module": 21,
    "title": "Fetch, APIs, errors and aborting requests",
    "outcome": "Call APIs like a professional: status checks, JSON, timeouts, abort and retries.",
    "minutes": 90,
    "lesson": "fetch sends an HTTP request and returns a promise for a Response. Crucially, fetch rejects only on network failure; a 404 or 500 response still fulfils, so you must check response.ok yourself. Reading the body with response.json is a second asynchronous step that can also fail. AbortController cancels in-flight requests, which powers timeouts and cancelling stale searches. Professional API code validates status, handles bad JSON, distinguishes error kinds, and retries only failures that might succeed later, never blindly.",
    "example": "A course list request returns 500 with an error page. Code that skips the ok check tries to parse HTML as JSON and crashes with a confusing message; code that checks reports Server error 500 and offers retry.",
    "task": "Build a loadJson helper with status checks, JSON guard, timeout by AbortController and one retry for network errors. Test it against a good endpoint, a missing one and a deliberately slow fake.",
    "questions": [
      {
        "prompt": "fetch receives a 404 response. The promise does what?",
        "options": [
          "Rejects with 404",
          "Fulfils; you must check response.ok",
          "Retries automatically",
          "Returns null"
        ],
        "answer": 1,
        "why": "HTTP error statuses are still responses. Only network failures and aborts reject, so checking response.ok is your job."
      },
      {
        "prompt": "Aborting a fetch rejects with an error named what?",
        "options": [
          "TimeoutError always",
          "AbortError",
          "NetworkError",
          "CancelError"
        ],
        "answer": 1,
        "why": "The rejection is a DOMException named AbortError. Check err.name to tell user cancellation apart from real failure."
      },
      {
        "prompt": "Which failure is safest to retry automatically?",
        "options": [
          "A 400 bad request",
          "A network drop on a GET request",
          "A 401 unauthorised",
          "Invalid JSON"
        ],
        "answer": 1,
        "why": "GET requests are idempotent, meaning repeating them is safe, and network drops are transient. Client errors will fail again identically."
      }
    ],
    "terms": [
      "HTTP status",
      "Response.ok",
      "JSON",
      "AbortController",
      "Timeout",
      "Retry",
      "Idempotent",
      "CORS"
    ]
  },
  {
    "id": "javascript-22",
    "courseId": "javascript",
    "module": 22,
    "title": "DOM mastery: events, delegation, forms and storage",
    "outcome": "Build interactive pages that stay fast, safe and stateful across reloads.",
    "minutes": 90,
    "lesson": "The DOM, document object model, is the browser's live tree of page elements that JavaScript can read and change. Expert DOM work means selecting precisely, changing text with textContent rather than innerHTML for safety, listening with addEventListener, and using event delegation: one listener on a parent handling many children through event bubbling. Forms need validation, prevented defaults and clear errors. localStorage persists small data across reloads as strings, so objects travel as JSON, with try catch around parsing because stored data can be old or corrupt.",
    "example": "A course list with hundreds of rows uses one click listener on the list itself. Clicking any row's enrol button bubbles to the list, which reads the course id from a data attribute: fast, and new rows work without new listeners.",
    "task": "Build a mini enrolment page: render courses from data, delegate clicks, validate a form with inline errors, save enrolments to localStorage and restore them on reload, handling corrupt saved data gracefully.",
    "questions": [
      {
        "prompt": "Why prefer textContent over innerHTML for user text?",
        "options": [
          "It is shorter",
          "It cannot inject markup or scripts",
          "innerHTML is deprecated",
          "textContent is faster always"
        ],
        "answer": 1,
        "why": "textContent inserts plain text, so a name containing HTML stays harmless text. innerHTML parses markup and opens cross-site scripting holes."
      },
      {
        "prompt": "Event delegation works because events do what?",
        "options": [
          "Stop at the target",
          "Bubble up through ancestors",
          "Run in workers",
          "Skip parents"
        ],
        "answer": 1,
        "why": "Most events bubble from the target up through ancestors, so one parent listener can handle all current and future children."
      },
      {
        "prompt": "localStorage stores values as what type?",
        "options": [
          "Objects",
          "Strings only",
          "JSON natively",
          "Any type"
        ],
        "answer": 1,
        "why": "Storage holds strings. Save objects with JSON.stringify and restore with JSON.parse, guarded by try catch."
      }
    ],
    "terms": [
      "DOM",
      "querySelector",
      "textContent",
      "Event bubbling",
      "Delegation",
      "preventDefault",
      "localStorage",
      "Dataset"
    ]
  },
  {
    "id": "javascript-23",
    "courseId": "javascript",
    "module": 23,
    "title": "Regular expressions, dates, Intl and error handling",
    "outcome": "Validate text, handle time without tears, format for humans and fail gracefully.",
    "minutes": 90,
    "lesson": "A regular expression, or regex, is a pattern for matching text: validating phone numbers, extracting matric numbers, splitting messy input. Dates are instants in time; formatting them for humans belongs to Intl.DateTimeFormat with an explicit time zone, and money belongs to Intl.NumberFormat with a currency. Error handling separates expected failures you recover from, programming bugs you fix, and user mistakes you report kindly. Custom error classes, cause chaining and a global handler for unhandled rejections complete the professional toolkit.",
    "example": "A registration form validates an 11-digit phone number with a regex, stores the signup instant as an ISO string, and displays it in Africa/Lagos time with Intl, while a thrown ValidationError carries field details to the form.",
    "task": "Write validators for Nigerian phone numbers and matric numbers, format prices and dates for en-NG and Africa/Lagos, and build a small error hierarchy with a handler that logs bugs but shows users kind messages.",
    "questions": [
      {
        "prompt": "Which regex validates exactly 11 digits and nothing else?",
        "options": [
          "/\\d{11}/",
          "/^\\d{11}$/",
          "/[0-9]+/",
          "/^\\d+$/"
        ],
        "answer": 1,
        "why": "Anchors ^ and $ pin the match to the whole string, and {11} means exactly eleven digits. Without anchors, longer strings containing 11 digits would pass."
      },
      {
        "prompt": "Storing a date as an ISO string like 2026-12-14T13:45:00.000Z means what?",
        "options": [
          "Local time in Lagos",
          "A UTC instant, unambiguous worldwide",
          "A formatted display string",
          "Seconds since midnight"
        ],
        "answer": 1,
        "why": "The Z marks UTC. Store instants in UTC ISO form and convert to local time only for display, with an explicit time zone."
      },
      {
        "prompt": "Catching every error and continuing silently is what?",
        "options": [
          "Robust design",
          "A bug-hiding anti-pattern",
          "Required by async code",
          "Faster"
        ],
        "answer": 1,
        "why": "Swallowed errors hide bugs and corrupt state quietly. Catch what you can handle, log the rest, and let programming errors surface loudly in development."
      }
    ],
    "terms": [
      "Regex",
      "Anchor",
      "Capture group",
      "ISO date",
      "Time zone",
      "Intl",
      "Custom error",
      "Error cause"
    ]
  },
  {
    "id": "javascript-24",
    "courseId": "javascript",
    "module": 24,
    "title": "Testing, performance, patterns and the expert project",
    "outcome": "Prove your code works, keep it fast, structure it with patterns and ship a complete app.",
    "minutes": 120,
    "lesson": "Expertise is verified, not vibes. Testing means automated checks: unit tests for pure functions, integration tests for combined pieces, and a few end-to-end tests for critical flows, each following arrange, act, assert. Performance means measuring with performance.now and the browser tools before optimising, then fixing the real bottleneck: fewer DOM writes, debounced input, memoised expensive work. Patterns are named solutions: factory, observer, module, debounce and state containers. The final project combines everything from lessons 13 to 23 into one tested, accessible, persistent app you can explain line by line.",
    "example": "A grade calculator with pure functions gets unit tests for boundaries like 69 and 70, a debounced search, memoised report generation, and a README explaining architecture: small code, professional proof.",
    "task": "Build the expert project: a course enrolment app with validated forms, delegated list rendering, fetch with abort and retry, localStorage persistence, Intl formatting, unit tests for its pure logic and a performance pass. Then rehearse explaining it as an interview.",
    "questions": [
      {
        "prompt": "A good unit test for a pure function checks what?",
        "options": [
          "Only the happy path",
          "Normal, boundary and invalid inputs",
          "The whole page renders",
          "Network speed"
        ],
        "answer": 1,
        "why": "Boundaries and invalid inputs are where bugs live: test 69 and 70 for a grade band, empty lists, and bad types."
      },
      {
        "prompt": "Before optimising performance, an expert does what?",
        "options": [
          "Rewrites everything",
          "Measures to find the real bottleneck",
          "Adds a library",
          "Minifies by hand"
        ],
        "answer": 1,
        "why": "Guessing wastes effort. Measure with performance.now and profiler tools, fix the hottest path, then measure again."
      },
      {
        "prompt": "The observer pattern is best described as what?",
        "options": [
          "One object watching globals",
          "Subscribers notified when state changes",
          "A loop that polls",
          "Inheritance from a base class"
        ],
        "answer": 1,
        "why": "Observers subscribe to a subject and get notified on change, decoupling the state holder from everything reacting to it."
      }
    ],
    "terms": [
      "Unit test",
      "Assertion",
      "Arrange act assert",
      "Memoisation",
      "Debounce",
      "Observer pattern",
      "Factory pattern",
      "Code review"
    ]
  }
];

export const JAVASCRIPT_EXPERT_DEEP: Record<string, DeepLesson> = {
  "javascript-13": {
    "prerequisites": [
      "Lessons 1 to 12: variables, operators, functions, arrays, objects and fetch basics.",
      "You can predict simple output and check it in the console."
    ],
    "sections": [
      {
        "heading": "The eight types, named plainly",
        "explanation": "A type is the kind of a value, and the kind decides what operations make sense. JavaScript has seven primitive types, meaning simple values that are not objects: string for text, number for quantities, boolean for true or false, undefined for not set yet, null for deliberately empty, bigint for very large whole numbers, and symbol for unique labels.",
        "code": "const name = \"Adaeze\";\nconst fare = 500;\nconsole.log(typeof name, typeof fare, typeof null, typeof undefined);",
        "output": "string number object undefined",
        "checkpoint": "Predict, run, check: what is typeof true, typeof 10n and typeof [1, 2]?"
      },
      {
        "heading": "Coercion: conversion you did not ask for",
        "explanation": "Coercion is automatic type conversion by the language. The plus operator is the dangerous one: if either side is a string, plus joins text, so 500 plus 200 as text and number gives the string 500200. Minus, star and slash only do maths, so they convert strings to numbers first. Convert on purpose with Number, String and Boolean where data enters.",
        "code": "console.log(\"500\" + 200);\nconsole.log(\"500\" - 200);\nconsole.log(Number(\"500\") + 200);\nconsole.log(true + 1, +\"\", +null);",
        "output": "500200\n300\n700\n2 0 0",
        "checkpoint": "Predict, run, check: what are \"5\" * \"2\", \"5\" + 2 + 3 and 2 + 3 + \"5\"?"
      },
      {
        "heading": "Equality: triple equals, and its two exceptions",
        "explanation": "Strict equality, written ===, compares type and value with no conversion, so the string 5 is not equal to the number 5. Loose equality, written ==, converts first, which is why an empty array equals false and empty text equals 0. NaN never equals itself, so test it with Number.isNaN; Object.is separates 0 and -0.",
        "code": "console.log(\"5\" === 5, \"5\" == 5);\nconsole.log([] == false, \"\" == 0);\nconsole.log(NaN === NaN, Number.isNaN(NaN));\nconsole.log(Object.is(NaN, NaN), Object.is(0, -0));",
        "output": "false true\ntrue true\nfalse true\ntrue false",
        "checkpoint": "Predict, run, check: is null == undefined true, and is null === undefined true?"
      },
      {
        "heading": "Truthy, falsy, and numbers that lie",
        "explanation": "A truthy value counts as true in a condition; a falsy value counts as false. Only eight values are falsy: false, 0, negative 0, 0n, empty string, null, undefined and NaN. Everything else is truthy, including the string 0, the string false, an empty array and an empty object, which surprises everyone once.",
        "code": "console.log(Boolean(\"0\"), Boolean([]), Boolean(\"\"), Boolean(0));\nconsole.log(0.1 + 0.2);\nconsole.log((0.1 + 0.2).toFixed(2));\nconsole.log(10n + 20n, typeof 10n);",
        "output": "true true false false\n0.30000000000000004\n0.30\n30n bigint",
        "checkpoint": "Predict, run, check: is Boolean(\"false\") true or false?"
      }
    ],
    "workedExamples": [
      {
        "title": "Cleaning a fare from a form",
        "prompt": "A form returns fareText = \"700\" and the passenger count is 3.",
        "reasoning": [
          "Form values are always strings, even when they look numeric.",
          "Convert once with Number at the boundary.",
          "Multiply numbers, then print a labelled total."
        ],
        "solution": "const fareText = \"700\"; const total = Number(fareText) * 3; console.log(total); prints 2100.",
        "result": "Three passengers pay 2100 naira in total.",
        "whyItWorks": "Converting explicitly removes the guesswork about which operator would coerce and how."
      },
      {
        "title": "Spot the mistake: trusting loose equality",
        "prompt": "A student checks if (score == \"50\") and also if (passed == true) where passed is the string \"true\".",
        "reasoning": [
          "Loose equality converts the string 50 to the number 50.",
          "Loose equality converts true to the number 1, then converts the string true to NaN.",
          "Both checks are fragile because conversion rules differ by type pair."
        ],
        "solution": "Use strict checks after converting: Number(score) === 50 and passed === \"true\", or store passed as a real boolean from the start. console.log(\"true\" == true); prints false, which proves the trap.",
        "result": "Strict equality gives the same answer every time, for every type.",
        "whyItWorks": "Predictable code beats clever code: convert on purpose, then compare with ===."
      },
      {
        "title": "Validating a price before maths",
        "prompt": "An API sends price as \"12px\".",
        "reasoning": [
          "Number(\"12px\") is NaN because the whole string is not numeric.",
          "parseInt would read 12 and hide the bad data.",
          "Number.isNaN catches the failure so you can report it."
        ],
        "solution": "const price = Number(\"12px\"); if (Number.isNaN(price)) { console.log(\"Bad price\"); } prints Bad price.",
        "result": "Bad input is reported, not silently turned into a wrong price.",
        "whyItWorks": "Number validates the whole string; parseInt reads a numeric prefix."
      }
    ],
    "guided": [
      {
        "prompt": "Write isFalsyReport(value) returning a sentence like \"0 is falsy\" or \"hello is truthy\" for 0, \"\", \"0\", [] and null.",
        "hints": [
          "Boolean(value) tells you which side a value falls on.",
          "String(value) is safe for printing.",
          "Use a ternary to pick the word falsy or truthy."
        ],
        "solution": "function report(v) { return String(v) + (Boolean(v) ? \" is truthy\" : \" is falsy\"); } console.log(report(0), report(\"0\")); prints 0 is falsy 0 is truthy.",
        "explanation": "The same printed text can hide different types."
      }
    ],
    "misconceptions": [
      "Loose equality is not a friendlier equals; it is a conversion table you must memorise.",
      "NaN is a number value: typeof NaN is number.",
      "An empty array and empty object are truthy."
    ],
    "transfer": "Audit one form: convert strings at the boundary, replace == with ===, guard NaN before maths. Predict, run, check.",
    "recap": [
      "Convert at the boundary: Number, String and Boolean on purpose, never by accident.",
      "Plus joins text; minus, star and slash convert to numbers.",
      "Compare with ===; test NaN with Number.isNaN; remember typeof null is object.",
      "Only eight values are falsy."
    ],
    "practice": [
      {
        "prompt": "What prints: console.log(2 + 3 + \"5\", \"5\" + 2 + 3);",
        "solution": "It prints 55 523. Left to right: 2 + 3 is 5, then 5 + \"5\" joins to 55."
      },
      {
        "prompt": "What is Number(\"\") and Number(\"  42  \")?",
        "solution": "Number(\"\") is 0 and Number(\"  42  \") is 42, because surrounding spaces are trimmed and empty text becomes 0."
      },
      {
        "prompt": "Write a check that value is null or undefined in one test.",
        "solution": "if (value == null) covers both, and it is the one loose-equality idiom experts keep."
      },
      {
        "prompt": "What error does const total = 10n + 1; throw, and how do you fix it?",
        "solution": "It throws TypeError: Cannot mix BigInt and other types, use explicit conversions."
      },
      {
        "prompt": "Is [] === [] true? Why?",
        "solution": "No. Objects compare by reference, meaning identity in memory, not by contents."
      }
    ]
  },
  "javascript-14": {
    "prerequisites": [
      "Functions, parameters and return values from lesson 4.",
      "You can read a nested function without panic."
    ],
    "sections": [
      {
        "heading": "Scope: where a name lives",
        "explanation": "Scope is the region where a name is visible. Think of nested rooms: code in an inner room can see names in outer rooms, but outer code cannot see names declared inside. A variable declared with let or const inside curly braces has block scope and dies at the closing brace.",
        "code": "const fare = 500;\nif (true) {\n  const fare = 700;\n  console.log(fare);\n}\nconsole.log(fare);",
        "output": "700\n500",
        "checkpoint": "Predict, run, check: remove the inner const. What prints, or what error appears?"
      },
      {
        "heading": "Hoisting and the temporal dead zone",
        "explanation": "Hoisting means the engine registers declarations before running your lines. A function declaration is fully hoisted, body and all, so calling it above its definition works. var reads as undefined before its line; let and const throw in the temporal dead zone.",
        "code": "console.log(greet());\nfunction greet() { return \"Hello\"; }\nconsole.log(typeof laterVar);\nvar laterVar = 5;",
        "output": "Hello\nundefined",
        "checkpoint": "Predict, run, check: read score above let score = 50. Predict the exact error."
      },
      {
        "heading": "Closures: functions that remember",
        "explanation": "A closure is a function bundled with the variables from the scope where it was created. Lexical scope means visibility is decided by where code is written, not where it is called from, so a returned inner function still sees its birthplace variables.",
        "code": "function makeCounter() {\n  let count = 0;\n  return function () { count = count + 1; return count; };\n}\nconst a = makeCounter();\nconst b = makeCounter();\nconsole.log(a(), a(), b());",
        "output": "1 2 1",
        "checkpoint": "Predict, run, check: call a() and b() once more. Predict both numbers."
      },
      {
        "heading": "The loop closure trap, and var versus let",
        "explanation": "The classic trap: var in a loop creates one shared variable for every turn, so callbacks created in the loop all see the final value. let creates a fresh binding per turn, so each callback remembers its own turn.",
        "code": "const withVar = [];\nfor (var i = 0; i < 3; i++) { withVar.push(() => i); }\nconst withLet = [];\nfor (let j = 0; j < 3; j++) { withLet.push(() => j); }\nconsole.log(withVar.map(f => f()));\nconsole.log(withLet.map(f => f()));",
        "output": "[ 3, 3, 3 ]\n[ 0, 1, 2 ]",
        "checkpoint": "Predict, run, check: count the var loop to 5. What does every callback print?"
      }
    ],
    "workedExamples": [
      {
        "title": "A private wallet with a closure",
        "prompt": "Create a wallet starting at 2000 naira that only exposes deposit and balance, so outside code cannot set the balance directly.",
        "reasoning": [
          "Declare balance inside the factory function, where only inner functions can reach it.",
          "Return an object holding two inner functions that close over balance.",
          "Deposit adds and returns the new balance."
        ],
        "solution": "function makeWallet(start) { let balance = start; return { deposit(n) { balance += n; return balance; }, balance() { return balance; } }; } const w = makeWallet(2000); console.log(w.deposit(500), w.balance()); prints 2500 2500.",
        "result": "The balance is private state, changeable only through deposit.",
        "whyItWorks": "Closures give encapsulation, meaning hiding internals, without classes or special syntax."
      },
      {
        "title": "Spot the mistake: reading before declaration",
        "prompt": "A student writes console.log(total); let total = 900; expecting undefined like var.",
        "reasoning": [
          "let is hoisted into the temporal dead zone.",
          "Reading it throws ReferenceError: Cannot access 'total' before initialization.",
          "The fix is ordering: declare before use, always."
        ],
        "solution": "Move the declaration up: let total = 900; console.log(total); prints 900.",
        "result": "Declaration order matters for let and const.",
        "whyItWorks": "The TDZ exists to catch use-before-declare bugs loudly instead of hiding them as undefined."
      },
      {
        "title": "Remembering which button was clicked",
        "prompt": "Three hostel blocks each need a handler that reports its own block name when clicked.",
        "reasoning": [
          "Use let in the loop so each turn gets a fresh binding.",
          "Each handler closes over its own block name.",
          "Calling the second handler must print the second block."
        ],
        "solution": "const blocks = [\"A\", \"B\", \"C\"]; const handlers = blocks.map(name => () => \"Block \" + name); console.log(handlers[1]()); prints Block B. map passes a fresh name argument per item, so each closure remembers its own.",
        "result": "Each handler reports its own block correctly.",
        "whyItWorks": "Fresh bindings per item, whether from let, parameters or map, are what make closures behave."
      }
    ],
    "guided": [
      {
        "prompt": "Write makeGreeter(greeting) returning a function that takes a name and returns greeting plus name.",
        "hints": [
          "The outer function takes greeting as a parameter.",
          "The inner function takes name and uses both.",
          "Two calls to makeGreeter create two separate greeting variables."
        ],
        "solution": "function makeGreeter(greeting) { return name => greeting + \", \" + name; } const hello = makeGreeter(\"Hello\"); const welcome = makeGreeter(\"Welcome\"); console.log(hello(\"Ada\"), welcome(\"Ada\")); prints Hello, Ada Welcome, Ada.",
        "explanation": "Each returned function closes over its own greeting parameter, independent of the other."
      }
    ],
    "misconceptions": [
      "A closure does not copy values at creation; it keeps the variables alive.",
      "Hoisting does not move your code; it registers declarations first.",
      "var is not just old fashioned: its function scope and shared loop binding cause real, silent bugs."
    ],
    "transfer": "Wrap one global state variable in a factory so it becomes private closure state. Prove two instances stay independent.",
    "recap": [
      "Scope decides where a name is visible.",
      "Function declarations hoist fully.",
      "A closure remembers the variables of its birthplace.",
      "let in a loop gives each turn its own binding."
    ],
    "practice": [
      {
        "prompt": "What prints: let x = 1; function show() { console.log(x); } x = 2; show();",
        "solution": "It prints 2."
      },
      {
        "prompt": "What error does console.log(missing); throw if missing was never declared?",
        "solution": "ReferenceError: missing is not defined. Compare with the TDZ message, Cannot access before initialization, which means declared but too early."
      },
      {
        "prompt": "Write an immediately invoked function expression, an IIFE, that prints Ready and leaves no global names.",
        "solution": "(() => { const msg = \"Ready\"; console.log(msg); })(); prints Ready. msg lives and dies inside the function scope."
      },
      {
        "prompt": "What prints: for (let i = 0; i < 2; i++) { setTimeout(() => console.log(i), 0); }",
        "solution": "It prints 0 then 1, after the loop, because each turn has its own i and timers run later."
      },
      {
        "prompt": "Can outside code read count from makeCounter in the lesson?",
        "solution": "No. count is a local variable inside makeCounter; only the returned function closes over it."
      }
    ]
  },
  "javascript-15": {
    "prerequisites": [
      "Objects with methods from lesson 6 and closures from lesson 14.",
      "You know a callback is a function passed to be called later."
    ],
    "sections": [
      {
        "heading": "this is decided at the call site",
        "explanation": "Read this slowly, because it is the most confused idea in JavaScript: for a normal function, this is set by how the function is called, every single time. In a method call, wallet.spend(), the object before the dot becomes this.",
        "code": "\"use strict\";\nconst wallet = { balance: 2000, spend(n) { this.balance -= n; return this.balance; } };\nconsole.log(wallet.spend(500));\nconst detached = wallet.spend;\ntry { detached(100); } catch (e) { console.log(e.name + \": \" + e.message); }",
        "output": "1500\nTypeError: Cannot read properties of undefined (reading 'balance')",
        "checkpoint": "Predict, run, check: what does wallet.spend(0) print after the failed detached call?"
      },
      {
        "heading": "call and apply: borrow a method now",
        "explanation": "Sometimes you want to run a function with a this you choose, right now. call does that: fn.call(obj, a, b) runs fn immediately with this set to obj and arguments listed one by one. apply is the same idea with arguments in one array: fn.apply(obj, [a, b]).",
        "code": "function describe(fee) { return this.name + \" pays \" + (this.fare + fee); }\nconst ada = { name: \"Ada\", fare: 500 };\nconst tunde = { name: \"Tunde\", fare: 700 };\nconsole.log(describe.call(ada, 50));\nconsole.log(describe.apply(tunde, [50]));",
        "output": "Ada pays 550\nTunde pays 750",
        "checkpoint": "Predict, run, check: rewrite the apply line using call with spread."
      },
      {
        "heading": "bind: fix this for later",
        "explanation": "bind solves the detached method problem: const safe = wallet.spend.bind(wallet) returns a new function whose this is permanently wallet, no matter who calls it or how.",
        "code": "const wallet = { balance: 2000, spend(n) { this.balance -= n; return this.balance; } };\nconst safeSpend = wallet.spend.bind(wallet);\nconsole.log(safeSpend(300));\nconsole.log(safeSpend.call({ balance: 9999 }, 300));",
        "output": "1700\n1400",
        "checkpoint": "Predict, run, check: why did the call with a fake wallet still reduce the real balance to 1400?"
      },
      {
        "heading": "Arrow functions borrow this",
        "explanation": "An arrow function has no this of its own; it uses the this from the code surrounding its definition, captured like a closure variable. That makes arrows perfect for callbacks inside methods: a timer or map callback written as an arrow still sees the method's this.",
        "code": "\"use strict\";\nconst counter = {\n  count: 0,\n  start() { [1, 2, 3].forEach(() => { this.count += 1; }); return this.count; }\n};\nconsole.log(counter.start());\nfunction makeBad() { return { count: 10, read: () => this }; }\nconsole.log(makeBad().read());",
        "output": "3\nundefined",
        "checkpoint": "Predict, run, check: what does makeBad().read() return, and why?"
      }
    ],
    "workedExamples": [
      {
        "title": "Fixing a callback that lost this",
        "prompt": "A receipt printer method is passed to setTimeout and crashes.",
        "reasoning": [
          "setTimeout calls the function bare.",
          "Bind the method to its object before passing it.",
          "Or pass an arrow that calls the method properly."
        ],
        "solution": "const shop = { name: \"Campus Kiosk\", print() { return this.name; } }; setTimeout(shop.print.bind(shop), 0); works, and setTimeout(() => shop.print(), 0); also works. console.log(shop.print()); prints Campus Kiosk, proving the method itself was fine; only the call was wrong.",
        "result": "Both fixes print Campus Kiosk when the timer fires.",
        "whyItWorks": "The bug was never in the method."
      },
      {
        "title": "Spot the mistake: arrow as a method",
        "prompt": "A student writes const user = { name: \"Ada\", greet: () => \"Hi \" + this.name }; and gets an error or the wrong name.",
        "reasoning": [
          "The arrow captures this from outside the object literal.",
          "In a module that outer this is undefined.",
          "Methods that need this must be normal functions."
        ],
        "solution": "Use method shorthand: const user = { name: \"Ada\", greet() { return \"Hi \" + this.name; } }; console.log(user.greet()); prints Hi Ada.",
        "result": "The fixed method reads the object's own name.",
        "whyItWorks": "Object literal braces do not create a this; only a method call does."
      },
      {
        "title": "Partial application with bind",
        "prompt": "Make a function addFee that always adds a 50 naira fee, built from a general add function.",
        "reasoning": [
          "bind can fix leading arguments as well as this.",
          "Pass null for this because add does not use it.",
          "The returned function needs only the remaining argument."
        ],
        "solution": "function add(a, b) { return a + b; } const addFee = add.bind(null, 50); console.log(addFee(500), addFee(700)); prints 550 750.",
        "result": "One general function becomes a specialised fee adder.",
        "whyItWorks": "Pre-filling arguments is partial application, a small functional programming tool."
      }
    ],
    "guided": [
      {
        "prompt": "Given const course = { title: \"CSC 101\", label() { return \"Course: \" + this.title; } }, store label in a variable and call it successfully.",
        "hints": [
          "Detaching label loses this.",
          "bind fixes this to course.",
          "Call the bound copy and check the output."
        ],
        "solution": "const label = course.label.bind(course); console.log(label()); prints Course: CSC 101.",
        "explanation": "Binding at detach time preserves the object the method belongs to."
      }
    ],
    "misconceptions": [
      "this is not the object where the function was defined.",
      "bind does not call the function; it returns a new one.",
      "Arrow functions are not just shorter syntax: they borrow this, cannot be constructors."
    ],
    "transfer": "Find methods passed as callbacks. State what this will be for each, then fix losses with bind or an arrow wrapper.",
    "recap": [
      "Method call obj.fn() sets this to obj.",
      "call and apply run now with a chosen this.",
      "bind returns a new function with this fixed forever.",
      "Arrows borrow the surrounding this: perfect callbacks, poor methods."
    ],
    "practice": [
      {
        "prompt": "What prints: const o = { x: 5, get() { return this.x; } }; const g = o.get; console.log(g.call(o));",
        "solution": "It prints 5. call supplies o as this, repairing the detached method for that one call."
      },
      {
        "prompt": "What error does new (() => {}) throw, in exact words?",
        "solution": "TypeError: (intermediate value) is not a constructor in some engines; with a named arrow const f = () => {}; new f(); the message is TypeError: f is not a constructor."
      },
      {
        "prompt": "Rewrite fn.apply(obj, args) using modern syntax.",
        "solution": "fn.call(obj, ...args) spreads the array into arguments with the same this."
      },
      {
        "prompt": "Inside a class method, does a setTimeout arrow callback keep this?",
        "solution": "Yes. The arrow captures this from the method, the instance, so it still works when the timer fires."
      },
      {
        "prompt": "const bound1 = obj.m.bind(obj); const bound2 = obj.m.bind(obj); Is bound1 === bound2?",
        "solution": "No. Each bind creates a new function object, so they are not equal."
      }
    ]
  },
  "javascript-16": {
    "prerequisites": [
      "Objects, methods and this (lessons 6, 15).",
      "You can write object literals."
    ],
    "sections": [
      {
        "heading": "The prototype chain, step by step",
        "explanation": "A prototype is a fallback object. Reading a property checks the object, then its prototype, then that prototype's prototype, until null. Writing always lands on the object itself, shadowing any inherited name. Object.create sets a chosen prototype directly.",
        "code": "const person = { greet() { return \"Hello, \" + this.name; } };\nconst ada = Object.create(person);\nada.name = \"Adaeze\";\nconsole.log(ada.greet());\nconsole.log(Object.getPrototypeOf(ada) === person);",
        "output": "Hello, Adaeze\ntrue",
        "checkpoint": "Predict, run, check: add ada.greet as her own property returning Hi."
      },
      {
        "heading": "Classes: constructor, methods, instances",
        "explanation": "A class declaration packages a constructor and shared methods. The constructor is the function run by new to set up a fresh instance: it receives arguments and stores them as properties with this. Methods live once on the prototype, shared by all instances.",
        "code": "class Student {\n  constructor(name) { this.name = name; }\n  greet() { return \"Hello, \" + this.name; }\n  get label() { return \"Student \" + this.name; }\n}\nconst s = new Student(\"Adaeze\");\nconsole.log(s.greet(), s.label, s instanceof Student);",
        "output": "Hello, Adaeze Student Adaeze true",
        "checkpoint": "Predict, run, check: call Student without new and predict the exact error message before running."
      },
      {
        "heading": "Inheritance with extends and super",
        "explanation": "Inheritance means a subclass reuses and specialises a parent class. extends links the chains: a Student instance looks in Student.prototype, then Person.prototype, then Object.prototype. In a subclass constructor, call super(...) before touching this.",
        "code": "class Person {\n  constructor(name) { this.name = name; }\n  greet() { return \"Hello, \" + this.name; }\n}\nclass Student extends Person {\n  greet() { return super.greet() + \" (student)\"; }\n}\nconsole.log(new Student(\"Tunde\").greet());",
        "output": "Hello, Tunde (student)",
        "checkpoint": "Predict, run, check: use this before super() in a subclass constructor. What error appears?"
      },
      {
        "heading": "Private fields, static members, composition",
        "explanation": "A private field starts with a hash, such as #balance, and only code inside the class body can read or write it; outside access is a syntax error, not a polite convention. That is stronger than the old underscore naming habit, which anyone could ignore. Static members belong to the class itself. Compose has-a parts; inherit only true is-a relationships.",
        "code": "class Wallet {\n  #balance; static created = 0;\n  constructor(n) { this.#balance = n; Wallet.created++; }\n  deposit(n) { return this.#balance += n; }\n  get balance() { return this.#balance; }\n}\nconst w = new Wallet(2000);\nconsole.log(w.deposit(500), w.balance, Wallet.created);",
        "output": "2500 2500 1",
        "checkpoint": "Predict, run, check: try console.log(w.#balance) outside the class."
      }
    ],
    "workedExamples": [
      {
        "title": "A bank account with private balance",
        "prompt": "Build an Account class where the balance can only change through deposit and withdraw, and withdraw refuses overdrafts.",
        "reasoning": [
          "Store the money in a #balance private field.",
          "deposit adds positive amounts only.",
          "withdraw checks funds before subtracting and reports refusal."
        ],
        "solution": "class Account { #b = 0; deposit(n) { if (n > 0) this.#b += n; return this.#b; } withdraw(n) { return n > this.#b ? \"Insufficient funds\" : this.#b -= n; } } const a = new Account(); a.deposit(3000); console.log(a.withdraw(1200), a.withdraw(5000)); prints 1800 Insufficient funds.",
        "result": "The balance moves only through guarded methods.",
        "whyItWorks": "Private fields make the guard impossible to bypass from outside code."
      },
      {
        "title": "Spot the mistake: method copied per instance",
        "prompt": "A student defines this.greet inside the constructor as an arrow function for every student, then wonders why fixing greet in one place does not fix all.",
        "reasoning": [
          "A function assigned in the constructor is an own property, copied per instance.",
          "Class body methods live once on the prototype, shared.",
          "Per-instance copies waste memory and cannot be patched centrally."
        ],
        "solution": "Move greet into the class body. Then a.greet === b.greet prints true: one shared prototype copy serves every student.",
        "result": "One shared method serves every instance.",
        "whyItWorks": "Prototype sharing is the point of classes."
      },
      {
        "title": "Factory static method from API data",
        "prompt": "An API returns rows like { full_name: \"Adaeze\", matric_no: \"CSC/2026/014\" }.",
        "reasoning": [
          "Keep the constructor simple with clean field names.",
          "Add a static fromRow that translates the API shape.",
          "Call it on the class, not an instance."
        ],
        "solution": "class Student { constructor(name, matric) { this.name = name; this.matric = matric; } static fromRow(r) { return new Student(r.full_name, r.matric_no); } } console.log(Student.fromRow({ full_name: \"Adaeze\", matric_no: \"CSC/2026/014\" }).name); prints Adaeze.",
        "result": "Translation logic lives in one named place.",
        "whyItWorks": "Static factories keep messy external shapes out of your core class."
      }
    ],
    "guided": [
      {
        "prompt": "Write Rectangle with width, height, an area getter and scale(factor) returning a new Rectangle.",
        "hints": [
          "The constructor stores width and height.",
          "get area() multiplies them.",
          "scale returns new Rectangle(this.width * factor, this.height * factor) without mutating."
        ],
        "solution": "class Rectangle { constructor(w, h) { this.width = w; this.height = h; } get area() { return this.width * this.height; } scale(f) { return new Rectangle(this.width * f, this.height * f); } } console.log(new Rectangle(3, 4).scale(2).area); prints 48.",
        "explanation": "Returning a new instance keeps the original unchanged, an immutable style that prevents surprise edits."
      }
    ],
    "misconceptions": [
      "Classes are not a separate object system; they are syntax over prototypes.",
      "Private hash fields are enforced by the language, unlike underscore names.",
      "Inheritance is for is-a relationships."
    ],
    "transfer": "Rebuild one factory from your code as a class with a private field and static factory. Inspect its chain with instanceof. Predict, run, check.",
    "recap": [
      "Property lookup climbs the prototype chain until null.",
      "new runs the constructor; class methods live once on the prototype.",
      "extends plus super builds inheritance; call super before touching this.",
      "Hash fields are truly private."
    ],
    "practice": [
      {
        "prompt": "What prints: class A { hi() { return \"A\"; } } class B extends A {} console.log(new B().hi(), new B() instanceof A);",
        "solution": "It prints A true."
      },
      {
        "prompt": "Check for an own property, not an inherited one.",
        "solution": "Object.hasOwn(obj, \"name\") returns true only for own properties."
      },
      {
        "prompt": "What error appears if a subclass constructor uses this before super?",
        "solution": "ReferenceError: Must call super constructor in derived class before accessing 'this' or returning from derived constructor."
      },
      {
        "prompt": "Count created instances with a static field.",
        "solution": "Declare static created = 0; in the class and increment ClassName.created += 1; in the constructor."
      },
      {
        "prompt": "Why does JSON.stringify skip #private fields?",
        "solution": "Private fields are not ordinary properties, so serialisation cannot see them."
      }
    ]
  },
  "javascript-17": {
    "prerequisites": [
      "Arrays and objects (lessons 5, 6).",
      "Arrow functions and callbacks (lessons 4, 15)."
    ],
    "sections": [
      {
        "heading": "Transform and select without mutating",
        "explanation": "To mutate means to change the original in place. map, filter and slice never mutate; each returns a new array. map transforms every item, filter keeps items passing a test, and chaining reads like a sentence. forEach runs side effects and returns undefined, so never chain after it.",
        "code": "const scores = [45, 67, 50, 38, 82];\nconst passes = scores.filter(s => s >= 50);\nconst grades = passes.map(s => s >= 70 ? \"A\" : \"B\");\nconsole.log(passes, grades, scores.length);",
        "output": "[ 67, 50, 82 ] [ 'B', 'B', 'A' ] 5",
        "checkpoint": "Predict, run, check: what does scores.map(s => s + 5) give?"
      },
      {
        "heading": "reduce: accumulate anything",
        "explanation": "reduce folds a list into one value: an accumulator carries the running result, each item updates it, and the final accumulator is returned. The second argument is the initial value, and experts always pass it, because reduce on an empty array without one throws TypeError: Reduce of empty array with no initial value.",
        "code": "const items = [{ name: \"Rice\", price: 1200, cat: \"food\" }, { name: \"Soap\", price: 600, cat: \"home\" }, { name: \"Beans\", price: 900, cat: \"food\" }];\nconsole.log(items.reduce((sum, i) => sum + i.price, 0));\nconsole.log(items.reduce((acc, i) => { (acc[i.cat] ??= []).push(i.name); return acc; }, {}));",
        "output": "2700\n{ food: [ 'Rice', 'Beans' ], home: [ 'Soap' ] }",
        "checkpoint": "Predict, run, check: remove the initial 0. When does reduce break?"
      },
      {
        "heading": "Search, test and sort safely",
        "explanation": "find returns the first matching item or undefined; findIndex returns its position or negative 1; includes answers yes or no for a value; some asks whether at least one item passes; every asks whether all do. sort is the trap: it mutates in place and compares as strings by default, so numbers need a comparator function returning negative, zero or positive: (a, b) => a - b for ascending.",
        "code": "const prices = [1200, 600, 900];\nconst sorted = [...prices].sort((a, b) => a - b);\nconsole.log(sorted, prices);\nconsole.log(prices.find(p => p > 1000), prices.some(p => p < 700), prices.every(p => p > 0));",
        "output": "[ 600, 900, 1200 ] [ 1200, 600, 900 ]\n1200 true true",
        "checkpoint": "Predict, run, check: what does find above 5000 return?"
      },
      {
        "heading": "Objects: entries, copying and freezing",
        "explanation": "Object.keys lists property names, Object.values lists values, and Object.entries gives name and value pairs, which pairs beautifully with map and Object.fromEntries to transform an object. Spread copies shallowly, so nested objects stay shared; structuredClone copies deeply and Object.freeze locks the top level.",
        "code": "const student = { name: \"Adaeze\", scores: [70, 80] };\nconst copy = { ...student };\ncopy.scores.push(90);\nconsole.log(student.scores, Object.entries({ a: 1 }));",
        "output": "[ 70, 80, 90 ] [ [ 'a', 1 ] ]",
        "checkpoint": "Predict, run, check: use structuredClone instead. Do scores still share?"
      }
    ],
    "workedExamples": [
      {
        "title": "Average of passing scores",
        "prompt": "From scores 45, 67, 50, 38 and 82, compute the average of passes only.",
        "reasoning": [
          "Filter to passes: 67, 50 and 82.",
          "Reduce to their sum: 199.",
          "Divide by the count of passes, 3."
        ],
        "solution": "const passes = [45, 67, 50, 38, 82].filter(s => s >= 50); console.log((passes.reduce((a, b) => a + b, 0) / passes.length).toFixed(2)); prints 66.33. Guard the empty case.",
        "result": "Passing students average 66.33.",
        "whyItWorks": "Each method does one job."
      },
      {
        "title": "Spot the mistake: sorting the original",
        "prompt": "A report sorts students by score for display, and afterwards the class list order is destroyed everywhere.",
        "reasoning": [
          "sort mutates the array it is called on.",
          "The report and the class list share the same array reference.",
          "Copy before sorting, or use toSorted."
        ],
        "solution": "const ranked = [...students].sort((a, b) => b.score - a.score); leaves students untouched. console.log([3, 1, 2].toSorted()); prints [ 1, 2, 3 ] while the original keeps its order, proving the copy-based version.",
        "result": "The report is ranked and the class list keeps its order.",
        "whyItWorks": "Shared references mean shared mutations."
      },
      {
        "title": "Counting votes with an object accumulator",
        "prompt": "Count votes for class rep from a list of names with repeats.",
        "reasoning": [
          "Start reduce with an empty object.",
          "For each name, add one to its count, starting from zero.",
          "The nullish coalescing operator ?? supplies the zero default."
        ],
        "solution": "const counts = [\"Ada\", \"Tunde\", \"Ada\"].reduce((acc, n) => { acc[n] = (acc[n] ?? 0) + 1; return acc; }, {}); console.log(counts); prints { Ada: 2, Tunde: 1 }.",
        "result": "Ada leads with two votes.",
        "whyItWorks": "An object accumulator turns a list into a frequency table in one pass."
      }
    ],
    "guided": [
      {
        "prompt": "Given items with name and price, return the name of the dearest item without mutating the list.",
        "hints": [
          "reduce can carry the best item so far.",
          "Compare each price with the accumulator price.",
          "Start with the first item."
        ],
        "solution": "const items = [{ name: \"Rice\", price: 1200 }, { name: \"Oil\", price: 2500 }]; console.log(items.reduce((best, i) => i.price > best.price ? i : best).name); prints Oil. Check length first: empty input throws.",
        "explanation": "Carrying the champion through reduce finds the maximum in one pass."
      }
    ],
    "misconceptions": [
      "sort does not return a sorted copy.",
      "A spread copy is shallow: nested arrays and objects are shared between original and copy.",
      "forEach returns undefined."
    ],
    "transfer": "Write four queries on your data: filter plus map, reduce total, grouped object, sorted copy. Prove the original never changed.",
    "recap": [
      "map transforms, filter selects, reduce accumulates, find searches.",
      "sort and reverse mutate and sort compares text by default: copy first, pass a comparator.",
      "Always give reduce an initial value.",
      "Spread copies shallowly; structuredClone copies deeply; freeze locks the top level."
    ],
    "practice": [
      {
        "prompt": "What prints: console.log([1, 2, 3].map(n => n * 2).filter(n => n > 2));",
        "solution": "It prints [ 4, 6 ]. Map gives [2, 4, 6], then filter keeps values above 2."
      },
      {
        "prompt": "Remove duplicates from [1, 2, 2, 3, 1] in one line.",
        "solution": "console.log([...new Set([1, 2, 2, 3, 1])]); prints [ 1, 2, 3 ]."
      },
      {
        "prompt": "What does Object.fromEntries([['a', 1], ['b', 2]]) give?",
        "solution": "It gives { a: 1, b: 2 }, the inverse of Object.entries."
      },
      {
        "prompt": "Flatten [[1, 2], [3, [4]]] completely.",
        "solution": "console.log([[1, 2], [3, [4]]].flat(2)); prints [ 1, 2, 3, 4 ]. flat takes a depth; flat(Infinity) flattens any nesting."
      },
      {
        "prompt": "Why does copy.push(9) also change arr?",
        "solution": "Both names reference the same array object."
      }
    ]
  },
  "javascript-18": {
    "prerequisites": [
      "Arrays, objects and methods from lessons 5, 6 and 17.",
      "Functions and scope from lessons 4 and 14."
    ],
    "sections": [
      {
        "heading": "Destructuring objects and arrays",
        "explanation": "Destructuring unpacks named pieces from an object, or positions from an array, into variables in one statement. Rename with a colon, as in name: fullName. Defaults apply only when the value is undefined, not null.",
        "code": "const student = { name: \"Adaeze\", matric: \"CSC/2026/014\" };\nconst { name: fullName, matric, level = 100 } = student;\nconst [first, , third] = [10, 20, 30];\nconsole.log(fullName, matric, level, first, third);",
        "output": "Adaeze CSC/2026/014 100 10 30",
        "checkpoint": "Predict, run, check: if student.level were null, would the default 100 apply?"
      },
      {
        "heading": "Spread: copy, merge, update",
        "explanation": "Spread, three dots, expands an array or object into a new one: copy before sorting, merge objects, or update immutably with { ...student, level: 200 }. Later properties win, and copies are shallow.",
        "code": "const student = { name: \"Adaeze\", level: 100 };\nconst promoted = { ...student, level: 200 };\nconst merged = { ...student, course: \"CSC\" };\nconsole.log(promoted, student.level, merged.course);\nconsole.log(Math.max(...[4, 9, 2]));",
        "output": "{ name: 'Adaeze', level: 200 } 100 CSC\n9",
        "checkpoint": "Predict, run, check: what does { level: 200, ...student } give for level, and why?"
      },
      {
        "heading": "Rest: collect the leftovers",
        "explanation": "Rest is spread's mirror: three dots collecting instead of expanding. const [head, ...tail] gathers leftovers; const { password, ...safe } removes a sensitive field. In parameters, rest collects all arguments into a real array, and must come last.",
        "code": "const [head, ...tail] = [1, 2, 3, 4];\nconst user = { name: \"Ada\", password: \"secret\", role: \"student\" };\nconst { password, ...safe } = user;\nfunction sum(...nums) { return nums.reduce((a, b) => a + b, 0); }\nconsole.log(head, tail, safe, sum(1, 2, 3));",
        "output": "1 [ 2, 3, 4 ] { name: 'Ada', role: 'student' } 6",
        "checkpoint": "Predict, run, check: what does sum() return, and why?"
      },
      {
        "heading": "Modules: export, import, private by default",
        "explanation": "A module is a file with its own scope: variables stay private unless exported. Named exports are imported with braces and exact names; a default export is imported under any name. Modules are strict, top-level this is undefined, and circular imports can yield undefined.",
        "code": "// money.js\nexport function formatNaira(n) { return \"NGN \" + n.toLocaleString(\"en-NG\"); }\nexport const FEE = 50;\n// app.js (shown together for the lesson)\nconsole.log(formatNaira(1500), FEE);",
        "output": "NGN 1,500 50",
        "checkpoint": "Predict, run, check: write the import line for both names."
      }
    ],
    "workedExamples": [
      {
        "title": "Updating state without mutating",
        "prompt": "A cart state object holds items and total.",
        "reasoning": [
          "Spread the old state into a new object.",
          "Spread the items array and append the new item.",
          "Recompute total; the old state must stay unchanged."
        ],
        "solution": "const state = { items: [\"Rice\"], total: 1200 }; const next = { ...state, items: [...state.items, \"Soap\"], total: 1800 }; console.log(next.items, state.items); prints [ 'Rice', 'Soap' ] [ 'Rice' ].",
        "result": "New state, old state preserved for comparison.",
        "whyItWorks": "Immutable updates make change detection and undo possible."
      },
      {
        "title": "Spot the mistake: default that never applies",
        "prompt": "An API sends level: null and the code const { level = 100 } = record; still shows null.",
        "reasoning": [
          "Defaults apply only for undefined, not null.",
          "The API deliberately sent null, so the default is skipped.",
          "Normalise null to undefined, or use ?? after destructuring."
        ],
        "solution": "const record = { level: null }; const level = record.level ?? 100; console.log(level); prints 100.",
        "result": "Missing levels now display as 100.",
        "whyItWorks": "Know exactly which empty values each tool handles: defaults catch undefined, ?? catches null too."
      },
      {
        "title": "Swapping without a temporary",
        "prompt": "Swap two variables without a temporary variable.",
        "reasoning": [
          "Array destructuring can assign both sides at once.",
          "The right side is evaluated first.",
          "The same pattern unpacks returned arrays."
        ],
        "solution": "let a = 1, b = 2; [a, b] = [b, a]; console.log(a, b); prints 2 1.",
        "result": "Swaps and pairs need no temporary variables.",
        "whyItWorks": "Destructuring assignment evaluates the whole right side before assigning."
      }
    ],
    "guided": [
      {
        "prompt": "Write describe({ name, course, level }) with defaults, called with only a name.",
        "hints": [
          "Destructure in the parameter list.",
          "Defaults fill missing fields.",
          "Return a template literal sentence."
        ],
        "solution": "function describe({ name, course = \"CSC\", level = 100 }) { return name + \" studies \" + course + \" at level \" + level; } console.log(describe({ name: \"Adaeze\" })); prints Adaeze studies CSC at level 100.",
        "explanation": "Parameter destructuring documents exactly which fields a function needs."
      }
    ],
    "misconceptions": [
      "Spread and rest share three dots but do opposite jobs.",
      "Destructuring defaults ignore null; only undefined triggers them, so APIs sending null need ??.",
      "Modules do not share globals."
    ],
    "transfer": "Split one long file into two modules, replace field access with destructuring, and one mutation with a spread update.",
    "recap": [
      "Destructuring unpacks with renaming and defaults; defaults catch undefined only.",
      "Spread copies, merges and updates immutably; later properties win; copies are shallow.",
      "Rest collects leftovers in destructuring and all arguments in parameters, always last.",
      "Modules are private by default: export little, import by exact name, avoid cycles."
    ],
    "practice": [
      {
        "prompt": "What prints: const { a = 5, b = 6 } = { a: undefined, b: null }; console.log(a, b);",
        "solution": "It prints 5 null: defaults replace undefined, not null."
      },
      {
        "prompt": "Merge defaults with options so options win: defaults { page: 1, size: 20 }, options { size: 50 }.",
        "solution": "const config = { ...defaults, ...options }; gives { page: 1, size: 50 }."
      },
      {
        "prompt": "Write a named export and its import for a helper called total.",
        "solution": "export function total(list) { return list.reduce((a, b) => a + b, 0); } then import { total } from \"./helpers.js\";"
      },
      {
        "prompt": "What does [...\"Ada\"] give?",
        "solution": "It gives [ 'A', 'd', 'a' ], because strings are iterable and spread expands them into characters."
      },
      {
        "prompt": "Remove the id field from a record and keep the rest.",
        "solution": "const { id, ...rest } = record; rest holds every other field."
      }
    ]
  },
  "javascript-19": {
    "prerequisites": [
      "Functions, callbacks and errors basics from lessons 4 and 11.",
      "Fetch and JSON from lesson 10."
    ],
    "sections": [
      {
        "heading": "What a promise is, in plain words",
        "explanation": "A promise is a receipt for work in progress. It starts pending, then settles exactly once: fulfilled with a value or rejected with a reason, usually an Error. You create one with new Promise and an executor function receiving resolve and reject callbacks; calling resolve fulfils it, calling reject rejects it.",
        "code": "const wait = ms => new Promise(resolve => setTimeout(resolve, ms));\nwait(10).then(() => console.log(\"done waiting\"));\nconsole.log(\"started\");",
        "output": "started\ndone waiting",
        "checkpoint": "Predict, run, check: why does started print before done waiting, even though wait is called first?"
      },
      {
        "heading": "Chaining with then, catch and finally",
        "explanation": "then registers a success handler and returns a new promise, so chains transform values step by step: each handler receives the previous return value. Returning a promise inside then makes the chain wait for it, which flattens nested asynchronous steps into a straight line. catch handles any rejection from earlier in the chain, like a safety net under the whole sequence. finally runs on both paths, perfect for hiding a loading spinner.",
        "code": "Promise.resolve(20)\n  .then(n => n + 22)\n  .then(n => { console.log(\"answer\", n); return n; })\n  .catch(err => console.log(\"failed\", err.message))\n  .finally(() => console.log(\"settled\"));",
        "output": "answer 42\nsettled",
        "checkpoint": "Predict, run, check: throw in the first then. Which lines print?"
      },
      {
        "heading": "async and await: readable waiting",
        "explanation": "Marking a function async makes it return a promise. Inside it, await pauses that function until the awaited promise settles, then resumes with the value, or throws the rejection reason where try and catch can grab it.",
        "code": "const wait = ms => new Promise(r => setTimeout(r, ms));\nasync function loadName() { await wait(10); return \"Adaeze\"; }\nconsole.log(\"Hello\", await loadName());",
        "output": "Hello Adaeze",
        "checkpoint": "Predict, run, check: remove await before loadName() and predict the exact output before running."
      },
      {
        "heading": "Parallel work: all, allSettled, race, any",
        "explanation": "Awaiting requests one after another when they are independent wastes time: three 300 millisecond calls take 900 milliseconds in sequence but about 300 in parallel. Start them all first, then await Promise.all, which fulfils with an array of values in input order, or rejects at the first failure. Promise.allSettled reports every outcome; race settles with the first finisher; any fulfils with the first success.",
        "code": "const wait = (ms, v) => new Promise(r => setTimeout(() => r(v), ms));\nconsole.log(await Promise.all([wait(30, \"profile\"), wait(10, \"courses\")]));\nconst settled = await Promise.allSettled([wait(5, \"ok\"), Promise.reject(new Error(\"down\"))]);\nconsole.log(settled.map(s => s.status));",
        "output": "[ 'profile', 'courses' ]\n[ 'fulfilled', 'rejected' ]",
        "checkpoint": "Predict, run, check: courses finishes first, so why is it second in results?"
      }
    ],
    "workedExamples": [
      {
        "title": "Sequential versus parallel loading",
        "prompt": "Profile, courses and fees each take about 300 milliseconds and do not depend on each other.",
        "reasoning": [
          "Sequential awaits add the times: about 900 milliseconds.",
          "Starting all three promises first lets them run together.",
          "Promise.all collects results in order at about 300 milliseconds."
        ],
        "solution": "const [profile, courses, fees] = await Promise.all([loadProfile(), loadCourses(), loadFees()]); destructures the three results in input order.",
        "result": "Total wait drops from about 900 to about 300 milliseconds.",
        "whyItWorks": "Promises start when created, not when awaited."
      },
      {
        "title": "Spot the mistake: forgetting await",
        "prompt": "A student writes const user = loadUser(); console.log(user.name); and gets undefined, then logs user and sees Promise { <pending> }.",
        "reasoning": [
          "loadUser is async, so it returns a promise immediately.",
          "A promise has no name property.",
          "The fix is await inside an async function, or then."
        ],
        "solution": "const user = await loadUser(); console.log(user.name); inside an async function prints the real name.",
        "result": "Awaiting unwraps the value before use.",
        "whyItWorks": "Whenever output shows Promise { <pending> }, an await or then is missing."
      },
      {
        "title": "Timeout with Promise.race",
        "prompt": "Give a slow request 2 seconds before showing a try-again message.",
        "reasoning": [
          "Create a timer promise that rejects after the limit.",
          "Race it against the request promise.",
          "Whichever settles first decides the outcome; catch the timeout."
        ],
        "solution": "const timeout = new Promise((_, reject) => setTimeout(() => reject(new Error(\"Timed out\")), 2000)); try { console.log(await Promise.race([loadData(), timeout])); } catch (err) { console.log(err.message); } The loser is ignored, not cancelled; lesson 21 adds abort.",
        "result": "Slow requests fail with a clear message instead of hanging.",
        "whyItWorks": "race settles with the first finisher, success or failure."
      }
    ],
    "guided": [
      {
        "prompt": "Write doubleLater(n): wait 10 milliseconds, return n * 2, print doubleLater(21).",
        "hints": [
          "Reuse a wait helper built on new Promise and setTimeout.",
          "await the wait inside the async function.",
          "await doubleLater(21) in a main function before printing."
        ],
        "solution": "const wait = ms => new Promise(r => setTimeout(r, ms)); async function doubleLater(n) { await wait(10); return n * 2; } console.log(await doubleLater(21)); prints 42.",
        "explanation": "The async function returns a promise; awaiting it gives the doubled value."
      }
    ],
    "misconceptions": [
      "await does not block the page.",
      "Promises start running when created; delaying the await does not delay the work.",
      "Promise.all rejecting does not cancel the other promises."
    ],
    "transfer": "Convert independent sequential awaits to Promise.all, measure both ways, and use allSettled where partial data helps.",
    "recap": [
      "A promise is pending, then fulfilled or rejected exactly once; always handle rejection.",
      "then chains transform values; catch is the net; finally runs either way.",
      "async returns a promise; await unwraps it locally without blocking the page.",
      "Start independent work together; collect with all or allSettled."
    ],
    "practice": [
      {
        "prompt": "What prints: async function f() { return 5; } console.log(f());",
        "solution": "It prints Promise { 5 } in Node, because async wraps the return value. Await it for 5."
      },
      {
        "prompt": "Convert load().then(show).catch(report) to async await form.",
        "solution": "try { const data = await load(); show(data); } catch (err) { report(err); } inside an async function."
      },
      {
        "prompt": "What does Promise.all([]) resolve to?",
        "solution": "It resolves immediately to an empty array."
      },
      {
        "prompt": "Why does try { load(); } catch { } fail to catch an async error?",
        "solution": "load() returns a promise and returns immediately, so try finishes before the rejection happens."
      },
      {
        "prompt": "Write a sleep helper and use it to print A, wait, then B.",
        "solution": "const sleep = ms => new Promise(r => setTimeout(r, ms)); log A, await sleep(50), log B."
      }
    ]
  },
  "javascript-20": {
    "prerequisites": [
      "Promises and async await from lesson 19.",
      "Functions and callbacks from lesson 4."
    ],
    "sections": [
      {
        "heading": "Stack first, then queues",
        "explanation": "The call stack is the pile of functions currently running: calling pushes a frame, returning pops it. Synchronous code runs to completion; nothing interrupts it, not timers, not clicks. When the stack empties, the event loop checks queues for the next job.",
        "code": "console.log(\"first\");\nsetTimeout(() => console.log(\"timer\"), 0);\nconsole.log(\"last\");",
        "output": "first\nlast\ntimer",
        "checkpoint": "Predict, run, check: add a counting loop after the timer line. Where do its logs fall?"
      },
      {
        "heading": "Microtasks jump the queue",
        "explanation": "A microtask is a small job scheduled to run as soon as the current task finishes, before timers and rendering. Promise handlers registered with then, catch and finally are microtasks, and queueMicrotask schedules one directly. After each task, the engine drains the entire microtask queue, including microtasks added while draining, before moving on.",
        "code": "console.log(\"A\");\nsetTimeout(() => console.log(\"B timer\"), 0);\nPromise.resolve().then(() => console.log(\"C promise\"));\nqueueMicrotask(() => console.log(\"D microtask\"));\nconsole.log(\"E\");",
        "output": "A\nE\nC promise\nD microtask\nB timer",
        "checkpoint": "Predict, run, check: swap the promise and queueMicrotask lines. What changes?"
      },
      {
        "heading": "Timers honestly: delay, interval, drift",
        "explanation": "setTimeout schedules a task after at least the given delay; the real wait is longer whenever the stack or queues are busy, and browsers clamp deeply nested zero timers to about 4 milliseconds. setInterval repeats, but each run is scheduled from the previous schedule, so slow callbacks cause drift and can bunch up. Use requestAnimationFrame for animation, and clearTimeout or clearInterval with the stored id to cancel.",
        "code": "let ticks = 0;\nconst id = setInterval(() => {\n  ticks += 1;\n  console.log(\"tick\", ticks);\n  if (ticks === 3) clearInterval(id);\n}, 10);",
        "output": "tick 1\ntick 2\ntick 3",
        "checkpoint": "Predict, run, check: remove clearInterval. What happens, and how do you stop it?"
      },
      {
        "heading": "Keeping the page responsive",
        "explanation": "Responsiveness means the browser can paint and respond between tasks. Break heavy computation into chunks: process a slice, then schedule the next slice with setTimeout 0, letting rendering and input slip between slices. The total work is the same but the page stays alive, and a progress bar can update. For heavy work, a Web Worker runs on a separate thread and replies by message.",
        "code": "const items = [1, 2, 3, 4, 5, 6];\nlet index = 0, total = 0;\nfunction chunk() {\n  const end = Math.min(index + 2, items.length);\n  while (index < end) { total += items[index]; index += 1; }\n  console.log(\"progress\", index, \"total\", total);\n  if (index < items.length) setTimeout(chunk, 0);\n}\nchunk();",
        "output": "progress 2 total 3\nprogress 4 total 10\nprogress 6 total 21",
        "checkpoint": "Predict, run, check: use chunk size 3. Predict every progress line."
      }
    ],
    "workedExamples": [
      {
        "title": "Predicting an async order puzzle",
        "prompt": "Predict the order: log start, an async function logs inside, awaits, logs after; then log end outside.",
        "reasoning": [
          "Calling the async function runs it synchronously until the first await.",
          "The await continuation becomes a microtask.",
          "The outer script finishes before microtasks run."
        ],
        "solution": "async function demo() { console.log(\"inside\"); await null; console.log(\"after await\"); } console.log(\"start\"); demo(); console.log(\"end\"); prints start, inside, end, after await, in that order. await null still defers the rest of demo to a microtask.",
        "result": "Order: start, inside, end, after await.",
        "whyItWorks": "async functions start synchronously and pause at await; the remainder is queued."
      },
      {
        "title": "Spot the mistake: busy-waiting",
        "prompt": "A student writes const end = Date.now() + 2000; while (Date.now() < end) {} to pause before showing a message.",
        "reasoning": [
          "The loop holds the call stack for two full seconds.",
          "No painting, clicking or timers can run meanwhile.",
          "The message appears only after a frozen, broken-feeling page."
        ],
        "solution": "Use a timer instead: setTimeout(() => console.log(\"Ready\"), 2000); console.log(\"Waiting\"); prints Waiting at once and Ready two seconds later, with the page responsive throughout.",
        "result": "Waiting is scheduled, not spun on.",
        "whyItWorks": "Sleeping means scheduling a callback, never blocking."
      },
      {
        "title": "Debouncing search input",
        "prompt": "A search box should query only after the user pauses typing for 300 milliseconds.",
        "reasoning": [
          "Store the timer id on every keystroke.",
          "Cancel the previous timer with clearTimeout.",
          "Only the final timer survives to run the query."
        ],
        "solution": "let timer; function onType(text) { clearTimeout(timer); timer = setTimeout(() => console.log(\"search\", text), 300); } onType(\"a\"); onType(\"ad\"); onType(\"ada\"); prints only search ada, once, after the pause.",
        "result": "One query runs for the final text.",
        "whyItWorks": "Debouncing trades a small delay for far fewer wasted requests."
      }
    ],
    "guided": [
      {
        "prompt": "Print sync, then microtask, then timer, using one mechanism each.",
        "hints": [
          "console.log runs immediately.",
          "Promise.resolve().then schedules a microtask.",
          "setTimeout 0 schedules a task after microtasks."
        ],
        "solution": "console.log(\"sync\"); Promise.resolve().then(() => console.log(\"microtask\")); setTimeout(() => console.log(\"timer\"), 0); prints sync, microtask, timer, exactly in that order.",
        "explanation": "The three queues in miniature: stack, microtasks, then tasks."
      }
    ],
    "misconceptions": [
      "setTimeout 0 is not immediate; it is next-task at the earliest, after microtasks drain.",
      "Promise handlers are microtasks, so they always beat timers scheduled in the same task.",
      "JavaScript is single threaded for your code."
    ],
    "transfer": "Find your longest task with performance.now, chunk it or move it to a worker, and prove the page stays responsive.",
    "recap": [
      "Synchronous code runs to completion; nothing interrupts the call stack.",
      "After each task, all microtasks drain before timers and rendering.",
      "Timer delays are minimums; intervals drift; cancel by id.",
      "Chunk heavy work or use a worker; never block the main thread."
    ],
    "practice": [
      {
        "prompt": "Order these: setTimeout A 0, Promise.then B, log C, queueMicrotask D.",
        "solution": "C first as synchronous code, then microtasks B and D in registration order, then timer A."
      },
      {
        "prompt": "Why can a microtask loop freeze the page?",
        "solution": "The engine drains microtasks completely before timers or rendering."
      },
      {
        "prompt": "Schedule a message after 1 second and cancel it before it fires.",
        "solution": "const id = setTimeout(() => console.log(\"hi\"), 1000); clearTimeout(id); prints nothing, because cancellation removes the pending task."
      },
      {
        "prompt": "What runs first after a click handler: its promise handlers or a 0 timer it set?",
        "solution": "Promise handlers, as microtasks, run right after the handler task; the timer is a later task."
      },
      {
        "prompt": "Replace setInterval animation with the right tool and say why.",
        "solution": "requestAnimationFrame syncs with display refresh and pauses in hidden tabs."
      }
    ]
  },
  "javascript-21": {
    "prerequisites": [
      "Promises, async await and fetch basics (lessons 10, 19).",
      "JSON is text shaped like objects."
    ],
    "sections": [
      {
        "heading": "fetch step by step, with the ok check",
        "explanation": "fetch(url) starts the request and returns a promise. Await it to get a Response object describing status and headers; the body is still unread. response.ok is true for statuses 200 to 299. If it is false, throw your own error naming the status, because fetch will not reject for you. Top-level await works in modules; inside functions, mark them async.",
        "code": "const res = await fetch(\"https://api.example.com/courses\");\nif (!res.ok) throw new Error(\"Request failed: \" + res.status);\nconst data = await res.json();\nconsole.log(data.courses.length, \"courses\");",
        "output": "3 courses",
        "checkpoint": "Predict, run, check: the server returns 500. Which line throws, with what message?"
      },
      {
        "heading": "Sending data: method, headers, body",
        "explanation": "A GET request reads; POST creates, PUT or PATCH updates, DELETE removes. To send JSON, set method, a Content-Type header of application/json, and body as JSON.stringify of your object; forgetting stringify sends the useless text [object Object]. Headers carry metadata such as tokens; never put secrets in URLs. Read statuses as a language: 2xx success, 4xx your fault, 5xx theirs.",
        "code": "const res = await fetch(\"/enrolments\", {\n  method: \"POST\",\n  headers: { \"Content-Type\": \"application/json\" },\n  body: JSON.stringify({ studentId: 7, courseId: 42 })\n});\nif (!res.ok) throw new Error(\"Enrol failed: \" + res.status);\nconsole.log(\"enrolled\", (await res.json()).id);",
        "output": "enrolled 1001",
        "checkpoint": "Predict, run, check: what body text is sent if you forget JSON.stringify."
      },
      {
        "heading": "AbortController: timeouts and stale requests",
        "explanation": "An AbortController gives you a signal to pass into fetch and an abort method to cancel it. Cancelling rejects the fetch promise with an error whose name is AbortError. Use it for timeouts and for cancelling stale searches, so old responses cannot overwrite fresh results.",
        "code": "const controller = new AbortController();\nconst timer = setTimeout(() => controller.abort(), 50);\ntry {\n  const res = await fetch(\"/slow\", { signal: controller.signal });\n  console.log(\"status\", res.status);\n} catch (err) { console.log(\"caught\", err.name); }\nfinally { clearTimeout(timer); }",
        "output": "caught AbortError",
        "checkpoint": "Predict, run, check: raise the timeout above the server delay."
      },
      {
        "heading": "Errors, retries and CORS in plain words",
        "explanation": "Sort failures before reacting. Network errors reject with TypeError: Failed to fetch in browsers; retrying a GET with backoff can succeed. HTTP 4xx means fix the request; 5xx means the server stumbled. CORS blocks reading cross-origin responses unless the server sends permission headers.",
        "code": "async function loadWithRetry(url, tries = 3) {\n  for (let n = 1; n <= tries; n++) {\n    try {\n      const res = await fetch(url);\n      if (res.ok) return res.json();\n      if (res.status < 500) throw new Error(\"Client error \" + res.status);\n    } catch (err) { if (n === tries) throw err; }\n    await new Promise(r => setTimeout(r, n * 100));\n  }\n}\nconsole.log(\"got\", (await loadWithRetry(\"/flaky\")).ok);",
        "output": "got true",
        "checkpoint": "Predict, run, check: trace the attempts if the server answers 500, 500, then 200."
      }
    ],
    "workedExamples": [
      {
        "title": "A complete loadJson helper",
        "prompt": "Write one helper every screen can reuse: status check, JSON parse, clear errors.",
        "reasoning": [
          "Await fetch, then check response.ok before parsing.",
          "Include the status in the thrown error message.",
          "Return the parsed data."
        ],
        "solution": "async function loadJson(url) { const res = await fetch(url); if (!res.ok) throw new Error(\"HTTP \" + res.status); return res.json(); } console.log((await loadJson(\"/courses\")).courses.length); prints 3.",
        "result": "Every caller gets data or a clear thrown error.",
        "whyItWorks": "One helper removes the commonest fetch bug everywhere."
      },
      {
        "title": "Spot the mistake: parsing an error page",
        "prompt": "Code does const data = await (await fetch(url)).json(); and crashes with a JSON parse error when the server is down.",
        "reasoning": [
          "The server returned a 500 HTML error page.",
          "fetch fulfilled because a response arrived.",
          "json() then failed parsing HTML, hiding the true status."
        ],
        "solution": "Check first: if (!res.ok) throw new Error(\"Server error \" + res.status); then await res.json(). A 500 now reports Server error 500.",
        "result": "Errors name the HTTP status instead of a parse failure.",
        "whyItWorks": "The parse error was a symptom."
      },
      {
        "title": "Cancelling stale search requests",
        "prompt": "Typing fast fires many searches; an old slow response overwrites newer results.",
        "reasoning": [
          "Keep one AbortController for the current search.",
          "Abort it before starting each new search.",
          "Ignore AbortError rejections from cancelled searches."
        ],
        "solution": "let current; async function search(q) { current?.abort(); current = new AbortController(); try { const res = await fetch(\"/search?q=\" + q, { signal: current.signal }); show(await res.json()); } catch (e) { if (e.name !== \"AbortError\") showError(e); } }",
        "result": "Results always match the latest query typed.",
        "whyItWorks": "Aborting stale work is cheaper and safer than sorting responses after arrival."
      }
    ],
    "guided": [
      {
        "prompt": "Write fetchWithTimeout(url, ms) using AbortController.",
        "hints": [
          "Create a controller; pass its signal.",
          "setTimeout aborts after ms.",
          "Clear the timer in finally."
        ],
        "solution": "async function fetchWithTimeout(url, ms) { const c = new AbortController(); const t = setTimeout(() => c.abort(), ms); try { return await fetch(url, { signal: c.signal }); } finally { clearTimeout(t); } } Slow requests reject with AbortError.",
        "explanation": "The timer plus controller turns hanging requests into prompt, named failures."
      }
    ],
    "misconceptions": [
      "fetch does not reject on 404 or 500.",
      "response.json is a second asynchronous step that can fail on its own.",
      "CORS blocks reading cross-origin responses without server permission."
    ],
    "transfer": "Audit your fetches: ok checks, timeouts, stale-request aborts, honest user messages. Test throttled and failing servers.",
    "recap": [
      "fetch fulfils on HTTP errors.",
      "Send JSON with method, Content-Type header and JSON.stringify body.",
      "AbortController powers timeouts and stale-request cancellation; AbortError is its signal.",
      "Retry only transient failures on safe requests, with backoff."
    ],
    "practice": [
      {
        "prompt": "Typical status for successful creation?",
        "solution": "201 Created, usually with the new record in the body. response.ok covers 200 to 299."
      },
      {
        "prompt": "Handle a 204 No Content response safely.",
        "solution": "Check res.status === 204 before calling res.json(), because there is no body to parse."
      },
      {
        "prompt": "Why retry POST more carefully than GET?",
        "solution": "POST may create a record each time, so a blind retry can duplicate enrolments or payments."
      },
      {
        "prompt": "Encode a search query with spaces and an ampersand for a URL.",
        "solution": "Use encodeURIComponent(query) or URLSearchParams so spaces and & cannot break the query."
      },
      {
        "prompt": "A fetch fails with TypeError: Failed to fetch. Name three possible causes.",
        "solution": "No network connection, DNS or server unreachable, or a CORS block."
      }
    ]
  },
  "javascript-22": {
    "prerequisites": [
      "DOM selection and events (lessons 8, 9).",
      "Arrays, objects and JSON (lessons 5, 6, 10)."
    ],
    "sections": [
      {
        "heading": "Selecting and changing safely",
        "explanation": "querySelector returns the first element matching a CSS selector, or null; querySelectorAll returns a NodeList of all matches, which you can spread into an array for map and filter. Check for null before use, because reading a property of null throws TypeError: Cannot read properties of null. Change text with textContent, never innerHTML for user text: innerHTML parses markup and enables script injection.",
        "code": "const list = document.querySelector(\"#courses\");\nconst item = document.createElement(\"li\");\nitem.textContent = \"CSC 101 <Intro>\";\nitem.dataset.courseId = \"csc101\";\nlist.append(item);\nconsole.log(list.children.length, item.dataset.courseId, item.textContent);",
        "output": "1 csc101 CSC 101 <Intro>",
        "checkpoint": "Predict, run, check: what would innerHTML have done with that text."
      },
      {
        "heading": "Events and delegation",
        "explanation": "addEventListener registers a handler; the event object describes what happened, with target as the deepest element clicked and currentTarget as the element holding the listener. Most events bubble: they travel from target up through ancestors, which enables delegation. Delegate: one parent listener, event.target.closest to find the row, data attributes for ids. New children work automatically.",
        "code": "const list = document.querySelector(\"#courses\");\nlist.addEventListener(\"click\", event => {\n  const button = event.target.closest(\"button[data-enrol]\");\n  if (!button) return;\n  console.log(\"enrol\", button.dataset.enrol);\n});\nlist.querySelector(\"button\").click();",
        "output": "enrol csc101",
        "checkpoint": "Predict, run, check: add a second course button after the listener is set."
      },
      {
        "heading": "Forms: validate, prevent, report",
        "explanation": "A form submit reloads the page by default; event.preventDefault stops that so JavaScript can validate and send data itself. Read values from form elements or FormData, trim whitespace, and validate in layers: required fields, formats like email or phone, and rules like matching passwords. Report errors beside fields, focus the first problem, and re-validate on the server: client checks are never security.",
        "code": "const form = document.querySelector(\"#enrol-form\");\nform.addEventListener(\"submit\", event => {\n  event.preventDefault();\n  const name = form.querySelector(\"#name\").value.trim();\n  const error = form.querySelector(\"#name-error\");\n  error.textContent = name ? \"\" : \"Name is required\";\n  console.log(name ? \"submit \" + name : \"blocked\");\n});\nform.dispatchEvent(new Event(\"submit\", { cancelable: true }));",
        "output": "blocked",
        "checkpoint": "Predict, run, check: set the name value to Adaeze and submit again."
      },
      {
        "heading": "Storage: persist small state safely",
        "explanation": "localStorage keeps string pairs per origin across reloads, roughly 5 megabytes; sessionStorage dies with the tab. Save objects as JSON and parse inside try catch, because stored data may be corrupt or old. Version keys, such as enrolments:v1. Never store secrets: any page script can read it.",
        "code": "const enrolments = [\"csc101\", \"mth101\"];\nlocalStorage.setItem(\"enrolments:v1\", JSON.stringify(enrolments));\nlet restored = [];\ntry { restored = JSON.parse(localStorage.getItem(\"enrolments:v1\")) ?? []; }\ncatch { restored = []; }\nconsole.log(restored.length, restored[0]);",
        "output": "2 csc101",
        "checkpoint": "Predict, run, check: store the text not-json under the key and reload."
      }
    ],
    "workedExamples": [
      {
        "title": "Rendering a list from data",
        "prompt": "Render three courses as list items with enrol buttons, safely and in one batch.",
        "reasoning": [
          "Build items with createElement and textContent.",
          "Store the course id in dataset for the delegated handler.",
          "Append through a fragment so the page reflows once."
        ],
        "solution": "const frag = document.createDocumentFragment(); for (const c of courses) { const li = document.createElement(\"li\"); li.textContent = c.title + \" \"; const b = document.createElement(\"button\"); b.textContent = \"Enrol\"; b.dataset.enrol = c.id; li.append(b); frag.append(li); } list.append(frag);",
        "result": "Three rows appear, ready for one delegated listener.",
        "whyItWorks": "Fragments batch writes; textContent keeps data inert."
      },
      {
        "title": "Spot the mistake: innerHTML with user names",
        "prompt": "A comment feature sets box.innerHTML = name + \": \" + comment, and a crafted comment runs script in other students' browsers.",
        "reasoning": [
          "innerHTML parses markup.",
          "This is cross-site scripting, stealing sessions and data.",
          "textContent renders the same words as harmless text."
        ],
        "solution": "Build nodes instead: const p = document.createElement(\"p\"); p.textContent = name + \": \" + comment; box.append(p); The comment now displays literally, angle brackets and all, and no script runs.",
        "result": "Comments display safely as plain text.",
        "whyItWorks": "Treat all user input as text unless you sanitise with a proven library."
      },
      {
        "title": "Restoring state on load",
        "prompt": "On page load, restore saved enrolments and mark those courses as enrolled.",
        "reasoning": [
          "Read and parse storage inside try catch with a fallback.",
          "Validate the parsed shape is an array before trusting it.",
          "Apply the state to the rendered list."
        ],
        "solution": "let saved = []; try { const parsed = JSON.parse(localStorage.getItem(\"enrolments:v1\")); if (Array.isArray(parsed)) saved = parsed; } catch { saved = []; } console.log(saved.length); prints the count, or 0 if corrupt.",
        "result": "The page reloads with enrolments intact.",
        "whyItWorks": "Stored data is untrusted input; validate shape before use."
      }
    ],
    "guided": [
      {
        "prompt": "Add a live character counter under a textarea, warning past 200 characters.",
        "hints": [
          "Listen for input events.",
          "Update the counter from value.length.",
          "Toggle a warning class past 200."
        ],
        "solution": "const box = document.querySelector(\"#bio\"); const counter = document.querySelector(\"#count\"); box.addEventListener(\"input\", () => { counter.textContent = box.value.length + \" / 200\"; counter.classList.toggle(\"over\", box.value.length > 200); });",
        "explanation": "The input event plus classList.toggle gives instant, accessible feedback."
      }
    ],
    "misconceptions": [
      "querySelector returns null when nothing matches.",
      "Delegation is not a hack; it is the scalable default for lists.",
      "localStorage is readable by any script on the origin."
    ],
    "transfer": "Rebuild one list with delegation, safe text, inline form errors and versioned storage. Reload and prove it restores.",
    "recap": [
      "Select precisely, check null, use textContent and createElement.",
      "Events bubble; delegate on parents with closest and data attributes.",
      "Prevent form defaults, validate in layers, report errors in place, re-check on the server.",
      "Persist small state as versioned JSON in localStorage, parsed defensively."
    ],
    "practice": [
      {
        "prompt": "Select all rows and get their course ids as an array.",
        "solution": "[...document.querySelectorAll(\"[data-course-id]\")].map(el => el.dataset.courseId)"
      },
      {
        "prompt": "Why do per-button handlers die after re-rendering?",
        "solution": "Re-rendering replaces the button element, and its listener dies with it."
      },
      {
        "prompt": "Read every field of a form at once.",
        "solution": "const data = Object.fromEntries(new FormData(form)); keyed by field names."
      },
      {
        "prompt": "Toggle a class and know whether it is now present.",
        "solution": "const isOpen = panel.classList.toggle(\"open\"); returns true if the class is present after toggling, handy for aria-expanded."
      },
      {
        "prompt": "Clear only your app's storage keys.",
        "solution": "Remove only keys with your prefix; localStorage.clear() is too blunt."
      }
    ]
  },
  "javascript-23": {
    "prerequisites": [
      "Strings from lesson 7 and error basics from lesson 11.",
      "Objects, classes and try catch from lessons 16 and 19."
    ],
    "sections": [
      {
        "heading": "Regex building blocks, anchored",
        "explanation": "A regex is a pattern between slashes. Backslash d matches a digit, backslash w a word character, backslash s whitespace, and a dot matches almost any character. Quantifiers repeat: star means zero or more, plus one or more, question mark optional, and braces give exact counts like {11}.",
        "code": "const phone = /^\\d{11}$/;\nconsole.log(phone.test(\"08031234567\"), phone.test(\"0803123456\"), phone.test(\"x08031234567\"));\nconsole.log(\"CSC/2026/014\".match(/\\d+/g));",
        "output": "true false false\n[ '2026', '014' ]",
        "checkpoint": "Predict, run, check: does /^\\d{11}$/ accept 0803 123 4567 with spaces?"
      },
      {
        "heading": "Capture groups and replace",
        "explanation": "Parentheses capture: they remember the matched part for later use. Named groups, written (?<year>\\d{4}), label captures so code reads clearly months later. replace can use captures with dollar references or a function receiving the match and groups, enabling reformatting like turning 2026-12-14 into 14/12/2026.",
        "code": "const matric = \"CSC/2026/014\";\nconst parts = matric.match(/^(?<dept>[A-Z]+)\\/(?<year>\\d{4})\\/(?<num>\\d+)$/);\nconsole.log(parts.groups.dept, parts.groups.year, parts.groups.num);\nconsole.log(\"2026-12-14\".replace(/(\\d{4})-(\\d{2})-(\\d{2})/, \"$3/$2/$1\"));",
        "output": "CSC 2026 014\n14/12/2026",
        "checkpoint": "Predict, run, check: what does the match return for a lowercase dept."
      },
      {
        "heading": "Dates and Intl: instants versus display",
        "explanation": "A Date object holds an instant: milliseconds since the Unix epoch, independent of time zone. new Date() is now; new Date with an ISO string parses it; toISOString writes UTC text ideal for storage and APIs.",
        "code": "const instant = new Date(\"2026-12-14T13:45:00Z\");\nconsole.log(instant.toISOString());\nconsole.log(new Intl.DateTimeFormat(\"en-GB\", { dateStyle: \"medium\", timeStyle: \"short\", timeZone: \"Africa/Lagos\" }).format(instant));\nconsole.log(new Intl.NumberFormat(\"en-NG\", { style: \"currency\", currency: \"NGN\" }).format(1500));",
        "output": "2026-12-14T13:45:00.000Z\n14 Dec 2026, 14:45\n₦1,500.00",
        "checkpoint": "Predict, run, check: UTC is 13:45, Lagos shows 14:45. What is the offset?"
      },
      {
        "heading": "Error handling like a professional",
        "explanation": "Separate three kinds of failure. User mistakes, like a bad phone number, deserve kind inline messages. Expected operational failures, like network drops or missing records, deserve recovery paths and retries. Programming bugs, like reading a property of undefined, deserve loud failure in development and logged reports in production, never silent swallowing.",
        "code": "class ValidationError extends Error {\n  constructor(fields) { super(\"Validation failed\"); this.name = \"ValidationError\"; this.fields = fields; }\n}\ntry { throw new ValidationError({ phone: \"Enter 11 digits\" }); }\ncatch (err) { console.log(err.name, err.fields.phone); }",
        "output": "ValidationError Enter 11 digits",
        "checkpoint": "Predict, run, check: add a cause when rethrowing."
      }
    ],
    "workedExamples": [
      {
        "title": "Validating and normalising a phone number",
        "prompt": "Accept phone input with spaces, strip them, then validate exactly 11 digits starting with 0.",
        "reasoning": [
          "Remove spaces and dashes with replace and a global pattern.",
          "Validate the cleaned value with an anchored regex.",
          "Report a specific message when invalid."
        ],
        "solution": "function cleanPhone(input) { const digits = input.replace(/[\\s-]/g, \"\"); return /^0\\d{10}$/.test(digits) ? digits : null; } console.log(cleanPhone(\"0803 123-4567\"), cleanPhone(\"12345\")); prints 08031234567 null.",
        "result": "Messy input becomes one clean stored format.",
        "whyItWorks": "Storing one canonical format makes searching and deduplication reliable."
      },
      {
        "title": "Spot the mistake: parsing a display date",
        "prompt": "Code does new Date(\"14/12/2026\") and gets Invalid Date in some browsers and a wrong date in others.",
        "reasoning": [
          "Only ISO format parsing is guaranteed by the specification.",
          "Day-first slash dates are ambiguous and implementation-defined.",
          "Parse the parts yourself or store ISO from the start."
        ],
        "solution": "const [d, m, y] = \"14/12/2026\".split(\"/\").map(Number); const date = new Date(Date.UTC(y, m - 1, d)); console.log(date.toISOString()); prints 2026-12-14T00:00:00.000Z.",
        "result": "The date parses identically everywhere.",
        "whyItWorks": "Explicit parsing removes locale guesswork from stored data."
      },
      {
        "title": "Formatting a price list for humans",
        "prompt": "Format prices 500 and 1500 as Nigerian naira.",
        "reasoning": [
          "Create one Intl.NumberFormat and reuse it.",
          "Set locale en-NG and currency NGN.",
          "Map prices through the formatter."
        ],
        "solution": "const fmt = new Intl.NumberFormat(\"en-NG\", { style: \"currency\", currency: \"NGN\" }); console.log([500, 1500].map(n => fmt.format(n))); prints [ '₦500.00', '₦1,500.00' ].",
        "result": "Prices display with symbol and grouping.",
        "whyItWorks": "Intl knows locale rules you should never hand-code."
      }
    ],
    "guided": [
      {
        "prompt": "Write isMatric(text) accepting the pattern ABC/2026/014: letters, slash, four digits, slash, digits.",
        "hints": [
          "Anchor both ends.",
          "Use [A-Z]+ for the department and \\d{4} for the year.",
          "Escape the slashes or use a character class."
        ],
        "solution": "const isMatric = t => /^[A-Z]+\\/\\d{4}\\/\\d+$/.test(t); console.log(isMatric(\"CSC/2026/014\"), isMatric(\"CSC-2026-014\")); prints true false.",
        "explanation": "One anchored pattern states the whole format exactly."
      }
    ],
    "misconceptions": [
      "A regex without anchors validates a substring, not the whole input.",
      "Dates are instants, not wall-clock text; time zone belongs to formatting.",
      "Catching errors to hide them converts small bugs into silent corruption."
    ],
    "transfer": "Add anchored validators to one form, switch stored dates to ISO UTC with Intl display in Africa/Lagos, format all money through one NumberFormat, and introduce a ValidationError carrying field messages.",
    "recap": [
      "Anchor validation regexes; capture with named groups.",
      "Store dates as UTC ISO instants.",
      "Format money with Intl.NumberFormat, reusing one formatter instance.",
      "Handle user, operational and bug failures differently."
    ],
    "practice": [
      {
        "prompt": "Extract all hashtags from a post text.",
        "solution": "console.log(\"Loving #JavaScript and #CampusLife\".match(/#\\w+/g)); prints [ '#JavaScript', '#CampusLife' ]."
      },
      {
        "prompt": "What is new Date(2026, 11, 25).getMonth() and why?",
        "solution": "It is 11, because months count from 0: 0 is January and 11 is December."
      },
      {
        "prompt": "Add 7 days to a date without mutating the original.",
        "solution": "const later = new Date(date.getTime() + 7 * 24 * 60 * 60 * 1000); copies the instant and adds a week in milliseconds."
      },
      {
        "prompt": "Format 0.875 as a percentage for en-NG.",
        "solution": "new Intl.NumberFormat(\"en-NG\", { style: \"percent\" }).format(0.875) gives 88%, rounding for display."
      },
      {
        "prompt": "Rethrow a caught error with added context, keeping the root cause.",
        "solution": "catch (err) { throw new Error(\"Saving failed\", { cause: err }); } keeps the root cause."
      }
    ]
  },
  "javascript-24": {
    "prerequisites": [
      "Lessons 13 to 23, all of them.",
      "A small project idea you can finish."
    ],
    "sections": [
      {
        "heading": "Testing pure logic first",
        "explanation": "A test is code that checks code: arrange the inputs, act by calling the function, assert the result equals the expectation. Pure functions, which return the same output for the same input and touch nothing else, are the easiest and most valuable to test, so design logic as pure functions and keep DOM and network at the edges.",
        "code": "function gradeFor(s) { return s >= 70 ? \"A\" : s >= 60 ? \"B\" : s >= 50 ? \"C\" : \"F\"; }\nfunction eq(actual, expected, label) { console.log(actual === expected ? \"PASS\" : \"FAIL\", label); }\neq(gradeFor(70), \"A\", \"70 is A\");\neq(gradeFor(69), \"B\", \"69 is B\");\neq(gradeFor(49), \"F\", \"49 is F\");",
        "output": "PASS 70 is A\nPASS 69 is B\nPASS 49 is F",
        "checkpoint": "Predict, run, check: add a test for gradeFor(50)."
      },
      {
        "heading": "Performance: measure, then fix",
        "explanation": "Performance work starts with measurement: performance.now around suspect code, the browser Performance panel for long tasks, and realistic data sizes, because ten rows and ten thousand rows are different worlds. Then batch DOM writes, delegate events, debounce input and memoise pure work.",
        "code": "function memoize(fn) {\n  const cache = new Map();\n  return key => cache.has(key) ? cache.get(key) : cache.set(key, fn(key)).get(key);\n}\nlet calls = 0;\nconst square = memoize(n => { calls++; return n * n; });\nconsole.log(square(9), square(9), square(10), calls);",
        "output": "81 81 100 2",
        "checkpoint": "Predict, run, check: call square(9) three more times."
      },
      {
        "heading": "Patterns you will actually use",
        "explanation": "A design pattern is a named, reusable solution shape. Factory functions create configured objects and hide construction detail, as makeWallet did with closures. The module pattern uses scope and exports to hide internals. Observer lets subscribers react to state changes without tight coupling; event listeners are observers built into the DOM.",
        "code": "function createStore(initial) {\n  let state = initial; const listeners = new Set();\n  return { get: () => state,\n    set(next) { state = next; listeners.forEach(fn => fn(state)); },\n    subscribe(fn) { listeners.add(fn); return () => listeners.delete(fn); } };\n}\nconst store = createStore(0);\nstore.subscribe(v => console.log(\"state is\", v));\nstore.set(1); store.set(2);",
        "output": "state is 1\nstate is 2",
        "checkpoint": "Predict, run, check: unsubscribe before set(3)."
      },
      {
        "heading": "The expert project and interview rehearsal",
        "explanation": "The capstone enrolment app combines the course: boundary conversion, closures, classes, data methods, modules, fetch with abort and retry, delegated rendering, validated forms, versioned storage, regex, Intl, custom errors, tests and measured performance. Build in slices: logic with tests, rendering, persistence, network. Rehearse explaining closures, this, the event loop and one fixed bug.",
        "code": "const cheatSheet = [\n  \"convert at boundaries; === always\",\n  \"closures remember variables; arrows borrow this\",\n  \"copy before sort; check ok; delegate lists\",\n  \"anchor regexes; store UTC; test boundaries\"\n];\nconsole.log(cheatSheet.length, \"lines\");\nconsole.log(cheatSheet[1]);",
        "output": "4 lines\nclosures remember variables; arrows borrow this",
        "checkpoint": "Predict, run, check: say each cheat sheet line aloud with one example."
      }
    ],
    "workedExamples": [
      {
        "title": "Testing a boundary properly",
        "prompt": "A discount applies at 10000 naira and above.",
        "reasoning": [
          "Test below, at and above the threshold.",
          "Assert exact expected prices, not vague truths.",
          "Name each test by its expectation."
        ],
        "solution": "function price(t) { return t >= 10000 ? t * 0.9 : t; } eq(price(9999), 9999, \"below\"); eq(price(10000), 9000, \"at\"); eq(price(10001), 9000.9, \"above\"); All PASS; changing >= to > fails the middle test.",
        "result": "The threshold behaviour is pinned by tests.",
        "whyItWorks": "Boundary tests convert a silent off-by-one into an immediate failure."
      },
      {
        "title": "Spot the mistake: optimising by guessing",
        "prompt": "A page feels slow, so a student rewrites loops with clever tricks, but it stays slow because images are huge and layout thrashes.",
        "reasoning": [
          "No measurement identified the real bottleneck.",
          "Micro-optimising loops cannot fix network and layout costs.",
          "Clever code also raised bug risk without tests."
        ],
        "solution": "Profile first: fix long layout tasks and slow images, batch DOM writes, then re-measure.",
        "result": "Effort goes to the proven bottleneck.",
        "whyItWorks": "Performance is an empirical science, not a style contest."
      },
      {
        "title": "Structuring the capstone in modules",
        "prompt": "Plan the enrolment app files before writing code.",
        "reasoning": [
          "Pure logic module: validation, pricing, reports, fully tested.",
          "API module: fetch with abort, timeout, retry and error types.",
          "UI module: rendering, delegation, forms."
        ],
        "solution": "Files: logic.js, api.js, storage.js, ui.js, app.js wiring them, tests beside logic.js. Dependencies flow one way.",
        "result": "A structure you can explain on a whiteboard.",
        "whyItWorks": "Clear borders make testing, debugging and interviews all easier."
      }
    ],
    "guided": [
      {
        "prompt": "Write debounce and prove rapid calls run once, with the last argument.",
        "hints": [
          "Store a timer id in a closure.",
          "Each call clears the previous timer.",
          "The surviving timer calls the function with the latest arguments."
        ],
        "solution": "function debounce(fn, ms) { let id; return (...args) => { clearTimeout(id); id = setTimeout(() => fn(...args), ms); }; } const search = debounce(q => console.log(\"search\", q), 50); search(\"a\"); search(\"ada\"); prints search ada once.",
        "explanation": "Closure state plus timer cancellation is the pattern."
      }
    ],
    "misconceptions": [
      "Tests are not bureaucracy; they are executable proof that boundaries behave.",
      "Memoisation only helps pure functions with repeated inputs.",
      "Patterns are vocabulary, not requirements; simplest structure wins."
    ],
    "transfer": "Ship the capstone in slices with tests, measured performance, a README with three design decisions, and a rehearsed two-minute explanation.",
    "recap": [
      "Arrange, act, assert.",
      "Measure before optimising; batch DOM writes, delegate, debounce, memoise pure work.",
      "Factory, module, observer and store patterns structure real apps.",
      "The capstone combines every lesson."
    ],
    "practice": [
      {
        "prompt": "Test that rank() does not mutate its input.",
        "solution": "Keep a copy of the input order, call rank(list), then assert the list still equals the copy."
      },
      {
        "prompt": "When is throttle better than debounce?",
        "solution": "Throttle runs once per interval during scroll; debounce waits for a pause, better for search."
      },
      {
        "prompt": "Name the promise combinator for first success and for all outcomes.",
        "solution": "Promise.any gives the first success; Promise.allSettled reports every outcome."
      },
      {
        "prompt": "Explain the event loop order puzzle in one sentence for an interview.",
        "solution": "Synchronous code first, then microtasks drain, then the next task such as a timer."
      },
      {
        "prompt": "Why do state updates create new objects?",
        "solution": "Immutable updates make change detection reliable and undo possible; mutation hides changes from subscribers."
      }
    ]
  }
};
