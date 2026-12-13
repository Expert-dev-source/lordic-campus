import type { AcademicLesson } from "./academic-lessons";
import type { DeepLesson } from "./deep-lessons";

export const JAVASCRIPT_LESSONS: AcademicLesson[] = [
  {
    "id": "javascript-1",
    "courseId": "javascript",
    "module": 1,
    "title": "Values, variables and the console",
    "outcome": "Store values with const and let, name them clearly and print results to the console.",
    "minutes": 50,
    "lesson": "JavaScript makes a web page respond: it stores values such as a fare, a name or a score, works with them and shows the result. A variable is a named place for a value. Use const for a value that will not be reassigned and let for one that changes. The console is your first window into a running program.",
    "example": "const fare = 500; const trips = 4; console.log(fare * trips); prints 2000, the cost of four trips at 500 naira each.",
    "task": "In the Campus Code IDE, store your name, your course and your current data balance in variables, then print one sentence using all three. Then do JavaScript lab 01, Values and variables.",
    "questions": [
      {
        "prompt": "What does console.log(typeof 500) print?",
        "options": [
          "number",
          "integer",
          "string",
          "naira"
        ],
        "answer": 0,
        "why": "JavaScript has one number type for whole and decimal numbers, so typeof 500 is number."
      },
      {
        "prompt": "Which declaration is best for a value that never changes?",
        "options": [
          "var",
          "let",
          "const",
          "static"
        ],
        "answer": 2,
        "why": "const prevents reassignment, so mistakes are caught early. Use let only when the value must change."
      },
      {
        "prompt": "What does console.log(\"500\" + 200) print?",
        "options": [
          "700",
          "500200",
          "NaN",
          "An error"
        ],
        "answer": 1,
        "why": "The quotes make 500 a string, and plus joins strings, giving 500200. Convert with Number first to add."
      }
    ],
    "terms": [
      "Value",
      "Variable",
      "const",
      "let",
      "String",
      "Console"
    ]
  },
  {
    "id": "javascript-2",
    "courseId": "javascript",
    "module": 2,
    "title": "Operators and decisions",
    "outcome": "Use arithmetic, comparison and logical operators with if statements to make decisions.",
    "minutes": 55,
    "lesson": "Operators do the work of a program: arithmetic operators calculate, comparison operators ask questions and logical operators combine answers. An if statement runs a block only when its condition is true, with else if and else covering the other cases. Conditions must be comparisons, written with ===, never a single equals sign.",
    "example": "If a data bundle costs 1500 naira and your balance is 2000, then balance >= price is true, so the purchase branch runs and the new balance is 500.",
    "task": "Write a program that takes a JAMB score and prints the band: 250 and above, 200 to 249, 180 to 199, or below 180. Test it with 250, 200, 180 and 179.",
    "questions": [
      {
        "prompt": "What is 17 % 5 in JavaScript?",
        "options": [
          "3",
          "2",
          "3.4",
          "12"
        ],
        "answer": 1,
        "why": "Percent here is the remainder operator: 17 divided by 5 leaves a remainder of 2."
      },
      {
        "prompt": "Which comparison checks equality without type conversion?",
        "options": [
          "=",
          "==",
          "===",
          "!="
        ],
        "answer": 2,
        "why": "Triple equals compares value and type. A single equals assigns, and double equals converts types first."
      },
      {
        "prompt": "If age is 17 and hasId is true, what is age >= 18 && hasId?",
        "options": [
          "true",
          "false",
          "17",
          "An error"
        ],
        "answer": 1,
        "why": "The && operator needs both sides true. Age fails the test, so the whole expression is false."
      }
    ],
    "terms": [
      "Operator",
      "Comparison",
      "Condition",
      "Boolean",
      "Logical operator",
      "Ternary"
    ]
  },
  {
    "id": "javascript-3",
    "courseId": "javascript",
    "module": 3,
    "title": "Loops that repeat work",
    "outcome": "Repeat work with for, while and for...of loops, and accumulate totals safely.",
    "minutes": 55,
    "lesson": "A loop repeats a block while a condition holds, so one short program can process a whole class list. A for loop counts, a while loop runs until something changes, and for...of visits each item in a list. Most loop bugs are boundary bugs: starting or stopping one step too early or too late.",
    "example": "Adding daily transport fares of 500, 700 and 600 naira with a loop gives a total of 1800 naira, without writing three separate additions.",
    "task": "Write a loop that prints the multiplication table for 7 from 7 x 1 to 7 x 12, then a second loop that counts how many scores in a list are 50 or above.",
    "questions": [
      {
        "prompt": "How many times does for (let i = 0; i < 5; i++) run its body?",
        "options": [
          "4",
          "5",
          "6",
          "Forever"
        ],
        "answer": 1,
        "why": "i takes 0, 1, 2, 3 and 4, which is five runs. The loop stops when i reaches 5."
      },
      {
        "prompt": "In a list of length 3, which index is the last item?",
        "options": [
          "3",
          "2",
          "1",
          "0"
        ],
        "answer": 1,
        "why": "Indexes start at 0, so a list of 3 items has indexes 0, 1 and 2."
      },
      {
        "prompt": "What does continue do inside a loop?",
        "options": [
          "Ends the loop",
          "Skips to the next turn",
          "Restarts the program",
          "Prints the counter"
        ],
        "answer": 1,
        "why": "continue skips the rest of the current turn and moves to the next one. break ends the loop completely."
      }
    ],
    "terms": [
      "Loop",
      "Counter",
      "Accumulator",
      "Iteration",
      "break",
      "continue"
    ]
  },
  {
    "id": "javascript-4",
    "courseId": "javascript",
    "module": 4,
    "title": "Functions that do one job",
    "outcome": "Write reusable functions with parameters, return values and clear names.",
    "minutes": 55,
    "lesson": "A function packages a job under a name so it can run many times with different inputs. Parameters are the inputs listed in the definition; arguments are the values passed in a call. A function hands a result back with return. Without return, the caller receives undefined, however hard the function worked inside.",
    "example": "A fare function taking distance and rate can price a trip to the market and a trip home, instead of repeating the multiplication with new numbers each time.",
    "task": "Write a function gradeFor(score) returning A, B, C or F, then call it for five scores. Then do JavaScript lab 06, Functions and pure transformations.",
    "questions": [
      {
        "prompt": "What does a function return if it has no return statement?",
        "options": [
          "0",
          "null",
          "undefined",
          "Its last variable"
        ],
        "answer": 2,
        "why": "Without return, a function hands back undefined, even if it calculated something inside."
      },
      {
        "prompt": "In greet(\"Ada\"), what is \"Ada\" called?",
        "options": [
          "A parameter",
          "An argument",
          "A return value",
          "A scope"
        ],
        "answer": 1,
        "why": "Arguments are the actual values in a call. Parameters are the names in the definition."
      },
      {
        "prompt": "What does return do besides give a value?",
        "options": [
          "Restarts the function",
          "Ends the function at once",
          "Prints the value",
          "Saves the value to a file"
        ],
        "answer": 1,
        "why": "return exits immediately, so lines after it in the function do not run."
      }
    ],
    "terms": [
      "Function",
      "Parameter",
      "Argument",
      "Return value",
      "Scope",
      "Arrow function"
    ]
  },
  {
    "id": "javascript-5",
    "courseId": "javascript",
    "module": 5,
    "title": "Arrays: ordered lists",
    "outcome": "Create, read, change and transform arrays with push, map, filter and find.",
    "minutes": 55,
    "lesson": "An array is an ordered list: scores, names, prices. Items sit at indexes starting from 0, and length counts them. Methods do common jobs: push adds, map transforms every item, filter keeps matching items and find returns the first match. Transforming methods return new arrays and leave the original alone.",
    "example": "From scores 45, 67, 50 and 38, filtering for at least 50 keeps 67 and 50, the passing scores, without touching the original list.",
    "task": "Make an array of five market prices. Print the highest, the total, and a new array with 10 percent added to each price. Then do JavaScript lab 04, Arrays and transformations.",
    "questions": [
      {
        "prompt": "For const a = [10, 20, 30], what is a[1]?",
        "options": [
          "10",
          "20",
          "30",
          "undefined"
        ],
        "answer": 1,
        "why": "Indexes start at 0, so a[0] is 10 and a[1] is 20."
      },
      {
        "prompt": "Which method returns a new array of transformed items?",
        "options": [
          "push",
          "pop",
          "map",
          "includes"
        ],
        "answer": 2,
        "why": "map applies a function to every item and collects the results into a new array."
      },
      {
        "prompt": "What does [1, 2, 3].length give?",
        "options": [
          "2",
          "3",
          "4",
          "undefined"
        ],
        "answer": 1,
        "why": "length counts the items, and there are three."
      }
    ],
    "terms": [
      "Array",
      "Index",
      "length",
      "push",
      "map",
      "filter"
    ]
  },
  {
    "id": "javascript-6",
    "courseId": "javascript",
    "module": 6,
    "title": "Objects: records with named fields",
    "outcome": "Model records as objects, read and update fields, and handle lists of objects.",
    "minutes": 55,
    "lesson": "An object groups named fields into one record: a student has a name, a matric number and a score. Dot notation reads a field, and assignment updates or adds one. Real data is usually a list of objects, such as products in a shop or expenses in a tracker, so arrays and objects work together.",
    "example": "A product object with name Rice, price 65000 and inStock true can be printed as one record, and its price updated when the market moves.",
    "task": "Create objects for three students with name and score, put them in an array, and print the name of the highest scorer. Then do JavaScript lab 05, Objects and data modelling.",
    "questions": [
      {
        "prompt": "For const s = { name: \"Ada\", score: 72 }, what is s.score?",
        "options": [
          "\"Ada\"",
          "72",
          "undefined",
          "An error"
        ],
        "answer": 1,
        "why": "Dot notation reads the score field, which holds 72."
      },
      {
        "prompt": "What does s.level = 100 do if level is not a field yet?",
        "options": [
          "Throws an error",
          "Adds the field",
          "Deletes score",
          "Nothing"
        ],
        "answer": 1,
        "why": "Assigning to a new field name creates it on the object."
      },
      {
        "prompt": "What is the safest way to copy an object before changing it?",
        "options": [
          "const copy = original",
          "const copy = { ...original }",
          "copy = original.clone()",
          "const copy = [original]"
        ],
        "answer": 1,
        "why": "Spread copies the fields into a new object. Plain assignment shares the same object."
      }
    ],
    "terms": [
      "Object",
      "Field",
      "Dot notation",
      "Record",
      "Spread",
      "Destructuring"
    ]
  },
  {
    "id": "javascript-7",
    "courseId": "javascript",
    "module": 7,
    "title": "Strings, numbers and dates",
    "outcome": "Clean text, convert and format numbers, and read dates without off-by-one errors.",
    "minutes": 55,
    "lesson": "User input arrives as text, prices need formatting, and dates hide traps. String methods trim, search and split text. Number converts text to a number, while toFixed formats decimals as a string for display. Dates count months from 0, so January is month 0 and every display must add one back.",
    "example": "Cleaning the input \"  Ada@Example.com \" with trim and toLowerCase gives ada@example.com, ready to compare or store.",
    "task": "Take a messy name and email, clean both, format a fee of 125000 naira with commas, and print today's date as day, month and year. Then do JavaScript lab 07, Strings and normalization.",
    "questions": [
      {
        "prompt": "What does \"  Ada  \".trim() give?",
        "options": [
          "\"Ada\"",
          "\"  Ada\"",
          "\"Ada  \"",
          "An error"
        ],
        "answer": 0,
        "why": "trim removes whitespace from both ends, leaving Ada."
      },
      {
        "prompt": "What type does (3.14159).toFixed(2) return?",
        "options": [
          "number",
          "string",
          "boolean",
          "undefined"
        ],
        "answer": 1,
        "why": "toFixed formats for display and returns the string 3.14, not a number."
      },
      {
        "prompt": "For new Date(2026, 0, 15), what does getMonth() return?",
        "options": [
          "1",
          "0",
          "15",
          "2026"
        ],
        "answer": 1,
        "why": "Months count from 0, so January returns 0. Add 1 when displaying."
      }
    ],
    "terms": [
      "trim",
      "toLowerCase",
      "split",
      "Number",
      "toFixed",
      "Date"
    ]
  },
  {
    "id": "javascript-8",
    "courseId": "javascript",
    "module": 8,
    "title": "The DOM: selecting and changing the page",
    "outcome": "Select page elements and change their text, classes and structure safely.",
    "minutes": 60,
    "lesson": "The DOM is the browser's live model of your HTML. JavaScript selects elements with querySelector, then changes text, classes or structure, and the page updates at once. For anything a user typed, set textContent, never innerHTML: textContent shows the characters, while innerHTML parses them as markup and can run an attacker's script.",
    "example": "Selecting the heading with querySelector(\"#title\") and setting its textContent changes what the visitor reads, without reloading the page.",
    "task": "In the Campus Code IDE, build a page with a heading, a price and a list. Use JavaScript to change the heading, highlight the price with a class and add two list items.",
    "questions": [
      {
        "prompt": "Which method selects the first element matching a CSS selector?",
        "options": [
          "getElement",
          "querySelector",
          "findElement",
          "select"
        ],
        "answer": 1,
        "why": "querySelector takes a CSS selector such as #title or .price and returns the first match."
      },
      {
        "prompt": "Why prefer textContent for user-typed text?",
        "options": [
          "It is faster",
          "It cannot inject markup or script",
          "It adds styling",
          "innerHTML is deprecated"
        ],
        "answer": 1,
        "why": "textContent treats the value as plain text. innerHTML parses it as HTML, enabling cross-site scripting."
      },
      {
        "prompt": "What does querySelector return when nothing matches?",
        "options": [
          "An empty string",
          "undefined",
          "null",
          "It throws"
        ],
        "answer": 2,
        "why": "It returns null, so check before using the result or a TypeError follows."
      }
    ],
    "terms": [
      "DOM",
      "querySelector",
      "textContent",
      "classList",
      "createElement",
      "append"
    ]
  },
  {
    "id": "javascript-9",
    "courseId": "javascript",
    "module": 9,
    "title": "Events and form validation",
    "outcome": "Respond to clicks and input, validate forms and give clear error messages.",
    "minutes": 60,
    "lesson": "Events are how a page listens: a click, typing, a form submission. addEventListener registers a function to run when the event happens. On submit, preventDefault stops the page reloading so your code can validate first. Client-side validation improves the experience, but a server must always check again, because browser checks can be bypassed.",
    "example": "A submit handler that checks an email contains @ and shows a message beside the field saves a round trip and tells the user exactly what to fix.",
    "task": "Build a signup form in the IDE with name and email. Validate both on submit, show errors as text, and print a success message only when both pass.",
    "questions": [
      {
        "prompt": "What does event.preventDefault() do on form submit?",
        "options": [
          "Clears the form",
          "Stops the page reloading",
          "Validates the fields",
          "Sends the form"
        ],
        "answer": 1,
        "why": "It cancels the browser's default submission, leaving your handler in control."
      },
      {
        "prompt": "An input's value is always which type?",
        "options": [
          "number",
          "string",
          "boolean",
          "It depends"
        ],
        "answer": 1,
        "why": "Input values are strings, even from number inputs. Convert with Number before calculating."
      },
      {
        "prompt": "Why must a server re-check form data?",
        "options": [
          "Browsers are slow",
          "Client checks can be bypassed",
          "JavaScript cannot validate",
          "Forms need two checks by law"
        ],
        "answer": 1,
        "why": "Anyone can send requests directly, skipping your page. Server validation is the real guard."
      }
    ],
    "terms": [
      "Event",
      "addEventListener",
      "preventDefault",
      "Validation",
      "Input value",
      "Handler"
    ]
  },
  {
    "id": "javascript-10",
    "courseId": "javascript",
    "module": 10,
    "title": "Fetch, APIs and JSON",
    "outcome": "Request data with fetch, await the response and handle errors honestly.",
    "minutes": 60,
    "lesson": "An API lets your page ask another service for data: weather, exchange rates, course lists. fetch sends the request and returns a promise, a placeholder for a future result. With async and await, code reads in order while waiting. Data usually arrives as JSON, which becomes ordinary objects and arrays you already know.",
    "example": "Fetching a sample to-do item returns JSON with id, title and completed fields; your code then displays the title as text on the page.",
    "task": "Fetch the sample user list from jsonplaceholder.typicode.com/users, print each name, and show a friendly message if the request fails. Then do JavaScript lab 09, Promises and asynchronous functions.",
    "questions": [
      {
        "prompt": "What does fetch return immediately?",
        "options": [
          "The data",
          "A promise",
          "JSON text",
          "Nothing"
        ],
        "answer": 1,
        "why": "fetch returns a promise at once. The data arrives later, which is why await is needed."
      },
      {
        "prompt": "What must you check before trusting a response?",
        "options": [
          "response.ok",
          "response.title",
          "The page title",
          "Nothing"
        ],
        "answer": 0,
        "why": "A 404 still resolves the promise. Checking response.ok catches HTTP errors."
      },
      {
        "prompt": "JSON.parse does what?",
        "options": [
          "Sends data",
          "Turns JSON text into values",
          "Formats dates",
          "Encrypts data"
        ],
        "answer": 1,
        "why": "JSON.parse converts JSON text into objects, arrays and other JavaScript values."
      }
    ],
    "terms": [
      "API",
      "fetch",
      "Promise",
      "async",
      "await",
      "JSON"
    ]
  },
  {
    "id": "javascript-11",
    "courseId": "javascript",
    "module": 11,
    "title": "Debugging with errors and devtools",
    "outcome": "Read error messages, trace values and use browser devtools to find bugs calmly.",
    "minutes": 55,
    "lesson": "Every programmer debugs; the skill is doing it systematically. Read the first error message fully: it names the kind of problem and the line. Print values at key points, or pause with a breakpoint and inspect. Change one thing at a time, and confirm the fix by running the failing case again.",
    "example": "A TypeError saying cannot read properties of null usually means a selector matched nothing, so the fix starts at the HTML id, not at the line that crashed.",
    "task": "Take a broken snippet from an earlier lesson, reproduce the error, and write down the message, the cause and the fix. Practise in the IDE console.",
    "questions": [
      {
        "prompt": "A ReferenceError most often means what?",
        "options": [
          "A slow network",
          "A name that does not exist",
          "A full disk",
          "A styling clash"
        ],
        "answer": 1,
        "why": "ReferenceError fires when code uses a variable that was never declared, often a typo."
      },
      {
        "prompt": "What is the first thing to read when code fails?",
        "options": [
          "The last line of the file",
          "The first error message",
          "The CSS",
          "The git history"
        ],
        "answer": 1,
        "why": "The first error is usually the cause; later errors often follow from it."
      },
      {
        "prompt": "A breakpoint in devtools does what?",
        "options": [
          "Deletes the line",
          "Pauses execution so you can inspect values",
          "Speeds up the page",
          "Saves the file"
        ],
        "answer": 1,
        "why": "Execution pauses at the breakpoint, and you can examine variables step by step."
      }
    ],
    "terms": [
      "Error message",
      "Stack trace",
      "Breakpoint",
      "Console",
      "TypeError",
      "ReferenceError"
    ]
  },
  {
    "id": "javascript-12",
    "courseId": "javascript",
    "module": 12,
    "title": "Project: interactive expense tracker",
    "outcome": "Combine forms, arrays, objects and the DOM into a working expense tracker.",
    "minutes": 60,
    "lesson": "This project pulls the subject together: a form collects a description and amount, validation guards the data, an array of objects stores expenses, the page renders each one as text, and a total updates live. Build it in small verified steps: data first, then rendering, then the form, then deletion.",
    "example": "Adding Transport 1500 and Data 2000 shows both rows and a total of 3500 naira; deleting one row updates the total at once.",
    "task": "Build the expense tracker in the Campus Code IDE, then extend it: filter by category or show the largest expense. Finish with JavaScript lab 10, Business logic capstone.",
    "questions": [
      {
        "prompt": "Where should expenses live while the page runs?",
        "options": [
          "In the HTML only",
          "In an array of objects",
          "In CSS",
          "In the console"
        ],
        "answer": 1,
        "why": "An array of objects is the data; the page renders from it, so updates stay consistent."
      },
      {
        "prompt": "How should a user-typed description be rendered?",
        "options": [
          "innerHTML",
          "textContent",
          "document.write",
          "As an attribute"
        ],
        "answer": 1,
        "why": "textContent shows the characters safely. innerHTML would parse them as markup."
      },
      {
        "prompt": "After deleting an expense, what must happen?",
        "options": [
          "Reload the page",
          "Re-render the list and total",
          "Clear the form",
          "Nothing"
        ],
        "answer": 1,
        "why": "The display must be rebuilt from the updated data, including the new total."
      }
    ],
    "terms": [
      "State",
      "Render",
      "Validation",
      "Event handler",
      "Total",
      "Delete"
    ]
  }
];

export const JAVASCRIPT_DEEP: Record<string, DeepLesson> = {
  "javascript-1": {
    "prerequisites": [
      "Basic HTML and CSS: tags, ids and classes.",
      "You can open the Campus Code IDE."
    ],
    "sections": [
      {
        "heading": "Values have types",
        "explanation": "Every value has a type. Text in quotes is a string, quantities are numbers, and true or false are booleans. The typeof operator reports the type, which matters because JavaScript treats the string 500 and the number 500 very differently. Quotes decide: no quotes means a number you can calculate with.",
        "code": "const name = \"Adaeze\";\nconst fare = 500;\nconst paid = true;\nconsole.log(typeof name, typeof fare, typeof paid);",
        "output": "string number boolean",
        "checkpoint": "What type is the value in quotes, 0803?"
      },
      {
        "heading": "const first, let when it changes",
        "explanation": "Declare with const by default. It promises the name will not point to a different value, so accidental reassignment becomes an error you see at once. Use let for values that genuinely change, such as a data balance dropping as you browse. Avoid old var: its scoping rules surprise beginners.",
        "code": "let dataLeft = 2;\ndataLeft = dataLeft - 0.5;\nconsole.log(dataLeft);",
        "output": "1.5",
        "checkpoint": "Which keyword fits a hostel room number that never changes?"
      },
      {
        "heading": "Names and template literals",
        "explanation": "Name variables for what they hold: transportFare beats x. JavaScript names use camelCase, start with a letter and cannot contain spaces. A template literal, written with backticks, builds a sentence with values dropped inside dollar-brace placeholders. It reads far better than joining pieces with plus signs.",
        "code": "const city = \"Akure\";\nconst price = 1500;\nconsole.log(`Data in ${city} costs ${price} naira.`);",
        "output": "Data in Akure costs 1500 naira.",
        "checkpoint": "Rewrite that sentence for your own town and price."
      },
      {
        "heading": "The console is your first tool",
        "explanation": "console.log prints values so you can check what your program believes. In the Campus Code IDE the console sits beside the preview; in a browser, open developer tools. Print labels with values, such as Total followed by the number, so output explains itself when several lines appear. Lab 01 practises exactly this.",
        "code": "console.log(\"Total:\", 3 * 700);",
        "output": "Total: 2100",
        "checkpoint": "Why print a label instead of a bare number?"
      }
    ],
    "workedExamples": [
      {
        "title": "Cost of a week of transport",
        "prompt": "A return trip to campus costs 600 naira. Print the cost for 5 school days.",
        "reasoning": [
          "Store the daily cost in a const.",
          "Multiply by the number of days.",
          "Print a labelled result."
        ],
        "solution": "const dailyFare = 600; const days = 5; console.log(dailyFare * days); prints 3000.",
        "result": "Five days cost 3000 naira.",
        "whyItWorks": "Named values make the calculation readable and easy to change."
      },
      {
        "title": "Spot the mistake: adding a string",
        "prompt": "A student writes const fare = \"500\"; then console.log(fare + 200); and expects 700. Spot and fix the mistake.",
        "reasoning": [
          "The quotes make fare a string, not a number.",
          "Plus between a string and a number joins text.",
          "The output is 500200, not 700."
        ],
        "solution": "Convert first: console.log(Number(fare) + 200); prints 700. Better, store fare = 500 without quotes from the start.",
        "result": "The fixed output is 700.",
        "whyItWorks": "Types decide what an operator does, so check typeof when a result looks wrong."
      },
      {
        "title": "Tracking a falling balance",
        "prompt": "You buy 3 GB of data and use 0.5 GB, then 1.5 GB. Print what remains.",
        "reasoning": [
          "The balance changes, so declare it with let.",
          "Subtract each use in turn.",
          "3 - 0.5 - 1.5 leaves 1."
        ],
        "solution": "let balance = 3; balance = balance - 0.5; balance = balance - 1.5; console.log(balance); prints 1.",
        "result": "One gigabyte remains.",
        "whyItWorks": "Reassignment reads the old value, calculates, then stores the new one."
      }
    ],
    "guided": [
      {
        "prompt": "Store a notebook price of 850 naira and a quantity of 4, then print the total cost with a label.",
        "hints": [
          "You need two const declarations.",
          "Total means price multiplied by quantity.",
          "Print a label with the value."
        ],
        "solution": "const price = 850; const quantity = 4; console.log(\"Total:\", price * quantity); prints Total: 3400.",
        "explanation": "Separating price and quantity means either can change without rewriting the calculation."
      }
    ],
    "misconceptions": [
      "A variable is not a box that forces a type; the value carries the type.",
      "const does not make a value unchangeable in every sense; it blocks reassignment of the name.",
      "Printing to the console shows a value; it does not save or display it on the page."
    ],
    "transfer": "In the IDE, model a small kiosk sale: item name, unit price, quantity and whether the customer paid. Print a receipt sentence with a template literal, then change the quantity and run it again.",
    "recap": [
      "Strings wear quotes; numbers do not.",
      "Use const by default and let for changing values.",
      "Template literals build readable sentences.",
      "console.log is how you inspect a running program."
    ],
    "practice": [
      {
        "prompt": "Declare a const for your matric number as a string and print its type.",
        "solution": "const matric = \"CSC/2026/014\"; console.log(typeof matric); prints string. Quotes keep leading zeros and slashes safe."
      },
      {
        "prompt": "What prints: let score = 40; score = score + 15; console.log(score);",
        "solution": "It prints 55, because the right side uses the old value 40 before storing 55."
      },
      {
        "prompt": "Fix this: const age = 19; age = 20;",
        "solution": "Reassigning a const throws an error. Declare with let if the value must change: let age = 19; age = 20;"
      },
      {
        "prompt": "Print a sentence with a name and a score using a template literal.",
        "solution": "const name = \"Tunde\"; const score = 72; console.log(`${name} scored ${score}.`); prints Tunde scored 72."
      },
      {
        "prompt": "What is typeof true and typeof undefined?",
        "solution": "typeof true is boolean. typeof undefined is undefined, the type of a declared variable with no value yet."
      }
    ],
    "labTool": "JavaScript lab 01, Values and variables"
  },
  "javascript-2": {
    "prerequisites": [
      "Variables with const and let from lesson 1.",
      "You can print with console.log."
    ],
    "sections": [
      {
        "heading": "Arithmetic operators",
        "explanation": "Plus, minus, star and slash calculate as expected. Percent gives the remainder, useful for checking even numbers or splitting a bill. Double star raises a power. Watch precedence: multiplication happens before addition, so use brackets to state your meaning plainly instead of relying on memory.",
        "code": "console.log(7 + 3 * 2);\nconsole.log(17 % 5);\nconsole.log(2 ** 10);",
        "output": "13\n2\n1024",
        "checkpoint": "What does 10 % 3 give, and why?"
      },
      {
        "heading": "Comparisons answer true or false",
        "explanation": "Comparison operators produce booleans. Use triple equals for equality and !== for not equal; they check type as well as value, so the string 5 is not equal to the number 5. Greater-than-or-equal includes the boundary, which matters when a pass mark of 50 should pass.",
        "code": "const score = 50;\nconsole.log(score >= 50);\nconsole.log(\"5\" === 5);",
        "output": "true\nfalse",
        "checkpoint": "Should a balance exactly equal to the price allow a purchase?"
      },
      {
        "heading": "if, else if and else",
        "explanation": "An if statement tests conditions in order and runs the first block that is true; the rest are skipped. Put the strictest band first when bands overlap, such as checking 70 before 60 for grades. The final else catches everything left, so no case falls through silently.",
        "code": "const score = 64;\nif (score >= 70) {\n  console.log(\"A\");\n} else if (score >= 60) {\n  console.log(\"B\");\n} else {\n  console.log(\"Below B\");\n}",
        "output": "B",
        "checkpoint": "What prints if score is 70 exactly?"
      },
      {
        "heading": "Combining conditions",
        "explanation": "Double ampersand means and: both sides must be true. Double pipe means or: one true side is enough. An exclamation mark flips a boolean. A ternary picks between two values in one line and suits short choices, while longer logic stays clearer in an if statement.",
        "code": "const balance = 2000;\nconst price = 1500;\nconst message = balance >= price ? \"Buy\" : \"Save more\";\nconsole.log(message);",
        "output": "Buy",
        "checkpoint": "When is a ternary harder to read than if?"
      }
    ],
    "workedExamples": [
      {
        "title": "Can she afford the bundle?",
        "prompt": "Balance is 1200 naira and a data bundle costs 1500. Print a clear message either way.",
        "reasoning": [
          "Compare balance with price using >=.",
          "One branch prints success.",
          "The other states the shortfall."
        ],
        "solution": "if (balance >= price) prints \"Purchased\", else prints \"Need 300 more naira\", from price - balance.",
        "result": "The shortfall branch runs: 300 naira more is needed.",
        "whyItWorks": "Computing the shortfall helps the user more than a bare refusal."
      },
      {
        "title": "Spot the mistake: assignment in a condition",
        "prompt": "A student writes let score = 40; if (score = 50) { console.log(\"Pass\"); } and it always passes. Spot and fix it.",
        "reasoning": [
          "A single equals assigns 50 to score.",
          "The assigned value 50 counts as true.",
          "So the branch runs whatever the real score was."
        ],
        "solution": "Use comparison: if (score === 50) checks without changing score. With score 40 the branch is skipped and nothing prints.",
        "result": "The fixed code compares instead of assigning.",
        "whyItWorks": "Assignment inside a condition is legal JavaScript, so only careful reading catches it."
      },
      {
        "title": "Grade bands in order",
        "prompt": "Print A for 70 plus, B for 60 plus, C for 50 plus, else F, for a score of 52.",
        "reasoning": [
          "Test the highest band first.",
          "52 fails 70 and 60.",
          "52 passes 50, so C prints."
        ],
        "solution": "The chain if (score >= 70), else if (score >= 60), else if (score >= 50), else F prints C for 52.",
        "result": "A score of 52 earns a C.",
        "whyItWorks": "Ordered bands work because the first true condition wins."
      }
    ],
    "guided": [
      {
        "prompt": "A hostel gate admits students with a valid ID card and fees paid. Given hasId true and feesPaid false, print Admit or Turn back.",
        "hints": [
          "Both conditions must hold.",
          "Combine them with &&.",
          "Use if and else for the two messages."
        ],
        "solution": "if (hasId && feesPaid) prints \"Admit\", else prints \"Turn back\". Here feesPaid is false, so it prints Turn back.",
        "explanation": "The && operator models rules where every requirement matters."
      }
    ],
    "misconceptions": [
      "A single equals sign never compares; it assigns.",
      "Double equals converts types, so prefer triple equals everywhere.",
      "Else if chains stop at the first true condition, so order matters."
    ],
    "transfer": "Write a fare checker: under 6 years rides free, students with ID pay half of 500 naira, everyone else pays full. Test each case, including a student without ID. Lab 02 drills decisions like these.",
    "recap": [
      "Percent gives a remainder; double star gives a power.",
      "Triple equals compares value and type.",
      "Order else if bands from strictest to loosest.",
      "&& needs both sides; || needs one."
    ],
    "practice": [
      {
        "prompt": "What prints: console.log(10 > 5 && 3 > 8);",
        "solution": "It prints false, because the second side is false and && needs both sides true."
      },
      {
        "prompt": "Write a condition for a score between 50 and 69 inclusive.",
        "solution": "score >= 50 && score <= 69. Both bounds must hold at once."
      },
      {
        "prompt": "What is the value of !true and of 5 !== 5?",
        "solution": "!true is false. 5 !== 5 is false, because 5 does equal 5."
      },
      {
        "prompt": "A shop gives 10 percent off orders of 10000 naira or more. Compute the price for 12000.",
        "solution": "12000 reaches the threshold, so the price is 12000 * 0.9 = 10800 naira."
      },
      {
        "prompt": "Rewrite const label = age >= 18 ? \"Adult\" : \"Minor\"; as an if statement.",
        "solution": "let label; if (age >= 18) { label = \"Adult\"; } else { label = \"Minor\"; } Both give the same value."
      }
    ],
    "labTool": "JavaScript lab 02, Decisions and validation"
  },
  "javascript-3": {
    "prerequisites": [
      "Conditions and comparisons from lesson 2.",
      "Variables that change with let."
    ],
    "sections": [
      {
        "heading": "The counting for loop",
        "explanation": "A for loop has three parts: start, condition and step. It checks the condition before each turn and runs the step after. Counting from 1 while i is at most 5 gives five turns. Change any part and the count changes, so read all three before running.",
        "code": "for (let i = 1; i <= 5; i++) {\n  console.log(i);\n}",
        "output": "1\n2\n3\n4\n5",
        "checkpoint": "How many turns if the condition is i < 5?"
      },
      {
        "heading": "Accumulating a total",
        "explanation": "An accumulator starts at zero before the loop and adds each value inside. Starting it inside the loop would reset it every turn, a classic bug. This pattern totals fares, scores and expenses, and dividing by the count afterwards gives an average.",
        "code": "const fares = [500, 700, 600];\nlet total = 0;\nfor (const fare of fares) {\n  total = total + fare;\n}\nconsole.log(total);",
        "output": "1800",
        "checkpoint": "Where must total be declared, and why?"
      },
      {
        "heading": "while loops and safety",
        "explanation": "A while loop repeats until its condition fails, suiting cases where you do not know the count, such as halving a data balance until it runs low. Something inside must move towards ending, or the loop runs forever and freezes the page. Always name what changes each turn.",
        "code": "let balance = 1600;\nlet days = 0;\nwhile (balance >= 400) {\n  balance = balance - 400;\n  days = days + 1;\n}\nconsole.log(days, balance);",
        "output": "4 0",
        "checkpoint": "What makes this loop eventually stop?"
      },
      {
        "heading": "break and continue",
        "explanation": "break leaves a loop immediately, handy when searching and the item is found. continue skips the rest of one turn, handy for ignoring invalid entries. Both are tools, not habits: if every turn needs them, the loop condition probably wants rewriting.",
        "code": "for (let i = 1; i <= 6; i++) {\n  if (i % 2 === 0) continue;\n  console.log(i);\n}",
        "output": "1\n3\n5",
        "checkpoint": "What changes if continue becomes break?"
      }
    ],
    "workedExamples": [
      {
        "title": "Sum of daily fares",
        "prompt": "Fares for four days are 500, 500, 700 and 600 naira. Print the total and the daily average.",
        "reasoning": [
          "Start total at 0 outside the loop.",
          "Add each fare with for...of.",
          "Average is total divided by 4."
        ],
        "solution": "The loop totals 2300, and 2300 / 4 gives an average of 575 naira a day.",
        "result": "Total 2300 naira, average 575 naira.",
        "whyItWorks": "The accumulator pattern turns a list into one useful number."
      },
      {
        "title": "Spot the mistake: one step too far",
        "prompt": "A list names = [\"Ada\", \"Bola\", \"Chidi\"] is printed with for (let i = 0; i <= names.length; i++). Spot and fix it.",
        "reasoning": [
          "length is 3, so i runs 0, 1, 2, 3.",
          "Index 3 does not exist.",
          "The last turn prints undefined."
        ],
        "solution": "Use i < names.length so i stops at 2. The loop then prints Ada, Bola and Chidi only.",
        "result": "Changing <= to < fixes the off-by-one error.",
        "whyItWorks": "Indexes run from 0 to length minus 1, never to length itself."
      },
      {
        "title": "Counting passes",
        "prompt": "Scores are 45, 67, 50, 38 and 72. Count how many reach the pass mark of 50.",
        "reasoning": [
          "Start a counter at 0.",
          "Add 1 only when a score is at least 50.",
          "67, 50 and 72 qualify."
        ],
        "solution": "The loop with if (score >= 50) count++ ends with count equal to 3.",
        "result": "Three students passed.",
        "whyItWorks": "A counter plus a condition filters while it counts."
      }
    ],
    "guided": [
      {
        "prompt": "Print every multiple of 3 from 3 to 30 using a loop.",
        "hints": [
          "Count from 1 to 10 and multiply by 3.",
          "Or step i by 3 each turn.",
          "Check the last value printed is 30."
        ],
        "solution": "for (let i = 3; i <= 30; i += 3) console.log(i); prints 3, 6, 9, up to 30, ten values in all.",
        "explanation": "Stepping by 3 states the pattern directly in the loop header."
      }
    ],
    "misconceptions": [
      "i <= length always reads one item past the end of a list.",
      "A while loop with nothing changing inside never ends.",
      "Declaring the accumulator inside the loop resets it every turn."
    ],
    "transfer": "A savings group contributes 2000 naira weekly. Loop week by week, printing the running total, until it reaches at least 20000 naira. State how many weeks that takes. Lab 03 practises loops and accumulation.",
    "recap": [
      "for counts; while waits for a condition; for...of visits items.",
      "Accumulators start before the loop.",
      "Last index is length minus 1.",
      "break exits; continue skips one turn."
    ],
    "practice": [
      {
        "prompt": "What prints: for (let i = 0; i < 3; i++) console.log(i);",
        "solution": "It prints 0, 1 and 2 on separate lines, three turns in all."
      },
      {
        "prompt": "Sum the numbers 1 to 100 with a loop. What total do you get?",
        "solution": "An accumulator loop gives 5050, matching 100 * 101 / 2."
      },
      {
        "prompt": "Why does while (true) with no break freeze a page?",
        "solution": "The condition never fails, so the browser keeps running that loop and cannot respond to clicks or paint."
      },
      {
        "prompt": "Print the items of [\"Rice\", \"Beans\", \"Garri\"] with for...of.",
        "solution": "for (const food of foods) console.log(food); prints Rice, Beans and Garri in order."
      },
      {
        "prompt": "A loop must stop when it finds \"Chidi\" in a list. Which keyword, and where?",
        "solution": "Use break inside an if that checks the current name, so later items are not examined."
      }
    ],
    "labTool": "JavaScript lab 03, Loops and accumulation"
  },
  "javascript-4": {
    "prerequisites": [
      "Decisions from lesson 2 and loops from lesson 3."
    ],
    "sections": [
      {
        "heading": "Define once, call many times",
        "explanation": "A function definition names a job and lists its parameters. Nothing runs until the function is called with arguments. Each call gets fresh parameter values, so one fare calculator prices every trip. Name functions with verbs, such as calculateFare, so calls read like sentences.",
        "code": "function tripCost(distance, rate) {\n  return distance * rate;\n}\nconsole.log(tripCost(8, 200));\nconsole.log(tripCost(3, 200));",
        "output": "1600\n600",
        "checkpoint": "What are the parameters and arguments here?"
      },
      {
        "heading": "Return a value, not just print",
        "explanation": "Printing shows a value to a human; returning gives it to the rest of the program for further work. Functions that return can be tested, combined and reused on a page. Keep printing at the edges of your program and let inner functions return plain values.",
        "code": "function addVat(price) {\n  return price * 1.075;\n}\nconst total = addVat(20000);\nconsole.log(total);",
        "output": "21500",
        "checkpoint": "Why is returning more useful than printing inside?"
      },
      {
        "heading": "Arrow functions and defaults",
        "explanation": "Arrow functions are a shorter spelling, common when passing a small function to another method. A default parameter value applies when the caller leaves that argument out. Both are conveniences: the underlying idea, inputs in and a value out, stays exactly the same.",
        "code": "const greet = (name = \"student\") => `Welcome, ${name}`;\nconsole.log(greet(\"Bola\"));\nconsole.log(greet());",
        "output": "Welcome, Bola\nWelcome, student",
        "checkpoint": "When does the default value apply?"
      },
      {
        "heading": "Scope keeps names apart",
        "explanation": "Variables declared inside a function exist only there. Two functions can both use a name like total without clashing, and outside code cannot reach in. This privacy is a feature: a function should depend on its parameters, not on stray values elsewhere in the file.",
        "code": "function double(n) {\n  const result = n * 2;\n  return result;\n}\nconsole.log(double(21));",
        "output": "42",
        "checkpoint": "What happens if you print result outside the function?"
      }
    ],
    "workedExamples": [
      {
        "title": "A reusable grade function",
        "prompt": "Write gradeFor(score) returning A from 70, B from 60, C from 50, else F. Test 72 and 45.",
        "reasoning": [
          "Use if and else if inside the function.",
          "Return the letter in each branch.",
          "Call it with different scores."
        ],
        "solution": "gradeFor(72) returns \"A\" and gradeFor(45) returns \"F\", because each branch returns as soon as it matches.",
        "result": "One function grades every score.",
        "whyItWorks": "Early returns keep band logic flat and readable."
      },
      {
        "title": "Spot the mistake: missing return",
        "prompt": "function total(price, qty) { price * qty; } then console.log(total(500, 3)); prints undefined. Spot and fix it.",
        "reasoning": [
          "The multiplication happens, then is thrown away.",
          "No return means undefined is handed back.",
          "The caller prints that undefined."
        ],
        "solution": "Add return: function total(price, qty) { return price * qty; } Now total(500, 3) is 1500.",
        "result": "The fixed call prints 1500.",
        "whyItWorks": "Calculating is not enough; a function must hand its result back."
      },
      {
        "title": "Composing small functions",
        "prompt": "A shop adds 7.5 percent VAT, then a 500 naira delivery fee. Price an order of 20000 naira.",
        "reasoning": [
          "addVat(20000) gives 21500.",
          "Add delivery to that result.",
          "Each function does one job."
        ],
        "solution": "const total = addVat(20000) + 500; gives 22000 naira, reusing the earlier function.",
        "result": "The order total is 22000 naira.",
        "whyItWorks": "Small returning functions compose into bigger calculations."
      }
    ],
    "guided": [
      {
        "prompt": "Write a function isPass(score) returning true from 50 upwards, and test it with 50 and 49.",
        "hints": [
          "The return value is a comparison.",
          "One line inside is enough.",
          "Test the boundary value 50."
        ],
        "solution": "function isPass(score) { return score >= 50; } isPass(50) is true and isPass(49) is false.",
        "explanation": "Returning the comparison directly avoids an unnecessary if statement."
      }
    ],
    "misconceptions": [
      "Calling a function and defining it are different acts; a definition alone runs nothing.",
      "Printing inside a function is not returning a value.",
      "Parameters are local names; they do not change the caller's variables."
    ],
    "transfer": "Write functions for a data shop: bundlePrice(gb) at 350 naira per GB, and receipt(name, gb) returning a sentence. Call receipt for two customers. Lab 06 practises pure functions like these.",
    "recap": [
      "Parameters are inputs; arguments are the values passed.",
      "return hands back a value and exits at once.",
      "No return means undefined.",
      "Local variables stay inside their function."
    ],
    "practice": [
      {
        "prompt": "Write a function square(n) and call it with 9.",
        "solution": "function square(n) { return n * n; } square(9) returns 81."
      },
      {
        "prompt": "What prints: function f() { return 1; return 2; } console.log(f());",
        "solution": "It prints 1. The first return exits, so the second never runs."
      },
      {
        "prompt": "Convert const half = function (n) { return n / 2; }; to an arrow function.",
        "solution": "const half = (n) => n / 2; The single expression is returned without braces."
      },
      {
        "prompt": "A function average(a, b) should return the mean. Write and test it with 40 and 60.",
        "solution": "function average(a, b) { return (a + b) / 2; } average(40, 60) returns 50."
      },
      {
        "prompt": "Why give a parameter a default value?",
        "solution": "So callers can omit it safely, as greet() did, instead of receiving undefined inside the function."
      }
    ],
    "labTool": "JavaScript lab 06, Functions and pure transformations"
  },
  "javascript-5": {
    "prerequisites": [
      "Loops and functions from lessons 3 and 4."
    ],
    "sections": [
      {
        "heading": "Indexes start at zero",
        "explanation": "An array literal lists items in square brackets. The first item is at index 0 and the last at length minus 1. Reading past the end gives undefined, not an error, so boundary mistakes hide quietly. Print length whenever a list behaves strangely.",
        "code": "const foods = [\"Rice\", \"Beans\", \"Garri\"];\nconsole.log(foods[0], foods[2], foods.length);",
        "output": "Rice Garri 3",
        "checkpoint": "What is foods[3], and why?"
      },
      {
        "heading": "Adding and removing",
        "explanation": "push adds to the end and pop removes from the end, which suits lists that grow as users act, such as a cart. includes checks membership and indexOf reports a position, or minus 1 when absent. These methods change the array itself, unlike the transforming methods next.",
        "code": "const cart = [\"Rice\"];\ncart.push(\"Beans\");\nconsole.log(cart.length, cart.includes(\"Beans\"));",
        "output": "2 true",
        "checkpoint": "What does indexOf return for a missing item?"
      },
      {
        "heading": "map and filter transform",
        "explanation": "map runs a function on every item and collects results into a new array of the same length. filter keeps only items passing a test, so its result can be shorter. The original array is untouched, which makes these methods safe to chain and easy to reason about.",
        "code": "const scores = [45, 67, 50, 38];\nconst passed = scores.filter((s) => s >= 50);\nconsole.log(passed);",
        "output": "[ 67, 50 ]",
        "checkpoint": "How long is the result of map, always?"
      },
      {
        "heading": "Finding and totalling",
        "explanation": "find returns the first item matching a test, or undefined. reduce folds a list into one value, such as a total, starting from an initial value you supply. Both replace hand-written loops with named intentions, so a reader sees the goal before the mechanics.",
        "code": "const prices = [500, 700, 600];\nconst total = prices.reduce((sum, p) => sum + p, 0);\nconsole.log(total);",
        "output": "1800",
        "checkpoint": "What is the 0 at the end of reduce for?"
      }
    ],
    "workedExamples": [
      {
        "title": "Passing scores only",
        "prompt": "From scores 45, 67, 50, 38 and 72, list the passes and count them.",
        "reasoning": [
          "filter keeps scores of at least 50.",
          "67, 50 and 72 remain.",
          "length of the result is the count."
        ],
        "solution": "scores.filter((s) => s >= 50) gives [67, 50, 72], and its length is 3.",
        "result": "Three scores pass.",
        "whyItWorks": "filter plus length replaces a counting loop with two clear steps."
      },
      {
        "title": "Spot the mistake: sorting numbers as text",
        "prompt": "A student sorts prices [10, 9, 100] with prices.sort() and gets a strange order. Spot and fix it.",
        "reasoning": [
          "Default sort converts items to strings.",
          "As text, 10 and 100 come before 9.",
          "The result is [10, 100, 9]."
        ],
        "solution": "Pass a comparison: prices.sort((a, b) => a - b); gives [9, 10, 100], smallest first.",
        "result": "The fixed sort is numeric.",
        "whyItWorks": "sort needs a comparison function whenever items are numbers."
      },
      {
        "title": "Prices after a rise",
        "prompt": "Market prices 1000, 2500 and 400 naira rise by 10 percent. Produce the new list.",
        "reasoning": [
          "map applies the rise to each price.",
          "Multiply each by 1.1 and round to whole naira.",
          "The original list stays unchanged."
        ],
        "solution": "prices.map((p) => Math.round(p * 1.1)) gives [1100, 2750, 440].",
        "result": "New prices are 1100, 2750 and 440 naira.",
        "whyItWorks": "map is the right tool when every item changes the same way."
      }
    ],
    "guided": [
      {
        "prompt": "Given names [\"Ada\", \"Bola\", \"Chidi\", \"Damilola\"], print only names longer than 4 letters.",
        "hints": [
          "filter tests each name.",
          "A name's length is name.length.",
          "Ada and Bola are too short."
        ],
        "solution": "names.filter((n) => n.length > 4) gives [\"Chidi\", \"Damilola\"].",
        "explanation": "Strings have length too, so the same filter pattern works on text."
      }
    ],
    "misconceptions": [
      "The first index is 0, not 1.",
      "map and filter return new arrays; they do not edit the original.",
      "Default sort is alphabetical, even for numbers."
    ],
    "transfer": "Track a week of transport fares in an array. Print the total, the average, the most expensive day and the days costing over 600 naira. Lab 04 drills array transformations.",
    "recap": [
      "Indexes run 0 to length minus 1.",
      "push and pop change the array itself.",
      "map transforms; filter selects; find locates.",
      "reduce folds a list into one value."
    ],
    "practice": [
      {
        "prompt": "What is [5, 10, 15][2] and the length of that array?",
        "solution": "Index 2 holds 15, and length is 3."
      },
      {
        "prompt": "Add \"Yam\" to foods = [\"Rice\"] and print the result.",
        "solution": "foods.push(\"Yam\"); makes foods [\"Rice\", \"Yam\"], with length 2."
      },
      {
        "prompt": "Double every number in [1, 2, 3] with map.",
        "solution": "[1, 2, 3].map((n) => n * 2) gives [2, 4, 6]."
      },
      {
        "prompt": "Find the first score below 50 in [67, 45, 72].",
        "solution": "[67, 45, 72].find((s) => s < 50) returns 45."
      },
      {
        "prompt": "Why does [3, 20, 100].sort() give [100, 20, 3]?",
        "solution": "Items are compared as strings, and as text 100 comes before 20, which comes before 3."
      }
    ],
    "labTool": "JavaScript lab 04, Arrays and transformations"
  },
  "javascript-6": {
    "prerequisites": [
      "Arrays from lesson 5 and functions from lesson 4."
    ],
    "sections": [
      {
        "heading": "A record with named fields",
        "explanation": "An object literal pairs field names with values inside curly braces. Dot notation reads a field by name, which beats remembering that index 1 means score. Values can be any type, including booleans and other objects, so one record can describe a whole student.",
        "code": "const student = { name: \"Adaeze\", score: 72, paid: true };\nconsole.log(student.name, student.score);",
        "output": "Adaeze 72",
        "checkpoint": "What does student.level give before it exists?"
      },
      {
        "heading": "Updating and adding fields",
        "explanation": "Assignment updates a field if it exists and creates it if it does not. Reading a missing field gives undefined rather than an error, so a typo in a field name fails silently. When a value looks wrong, print the whole object and compare field names carefully.",
        "code": "const product = { name: \"Rice\", price: 65000 };\nproduct.price = 68000;\nproduct.inStock = true;\nconsole.log(product.price, product.inStock);",
        "output": "68000 true",
        "checkpoint": "How can a misspelled field name hide a bug?"
      },
      {
        "heading": "Lists of records",
        "explanation": "Real data arrives as arrays of objects: products, students, expenses. Loop or filter over the list and read fields from each record. Combining filter with map answers questions like the names of students who passed, in two readable steps.",
        "code": "const students = [{ name: \"Ada\", score: 72 }, { name: \"Bola\", score: 45 }];\nconst passed = students.filter((s) => s.score >= 50);\nconsole.log(passed.length);",
        "output": "1",
        "checkpoint": "What would map add after this filter?"
      },
      {
        "heading": "Copying safely with spread",
        "explanation": "Assigning an object to a new name shares the same record; changing one changes both. Spread copies fields into a fresh object, so edits stay separate. Destructuring pulls fields into variables in one line, which tidies code that uses several fields at once.",
        "code": "const original = { name: \"Chidi\", score: 60 };\nconst copy = { ...original, score: 65 };\nconsole.log(original.score, copy.score);",
        "output": "60 65",
        "checkpoint": "Why did original keep its old score?"
      }
    ],
    "workedExamples": [
      {
        "title": "Total value of stock",
        "prompt": "Products: Rice 65000 naira, quantity 2; Beans 48000, quantity 1. Print the stock value.",
        "reasoning": [
          "Each product contributes price times quantity.",
          "Rice gives 130000, Beans 48000.",
          "Add the contributions."
        ],
        "solution": "A reduce over the products, summing price * quantity, gives 178000 naira.",
        "result": "Stock is worth 178000 naira.",
        "whyItWorks": "Objects carry the numbers; array methods combine them."
      },
      {
        "title": "Spot the mistake: shared object",
        "prompt": "const a = { name: \"Ada\" }; const b = a; b.name = \"Bola\"; then a.name is also Bola. Spot and fix it.",
        "reasoning": [
          "b does not copy a; both names point to one object.",
          "Editing through b edits the shared record.",
          "So a.name changes too."
        ],
        "solution": "Copy with spread: const b = { ...a }; then b.name = \"Bola\" leaves a.name as Ada.",
        "result": "Spread gives b its own record.",
        "whyItWorks": "Objects are shared by reference until you deliberately copy them."
      },
      {
        "title": "Names of students who passed",
        "prompt": "From Ada 72, Bola 45 and Chidi 58, print the names scoring at least 50.",
        "reasoning": [
          "filter keeps Ada and Chidi.",
          "map extracts each name.",
          "Join for a readable line."
        ],
        "solution": "students.filter((s) => s.score >= 50).map((s) => s.name) gives [\"Ada\", \"Chidi\"].",
        "result": "Ada and Chidi passed.",
        "whyItWorks": "Chaining filter and map reads as the question itself."
      }
    ],
    "guided": [
      {
        "prompt": "Create an expense object with description Transport and amount 1500, then print a sentence using both fields.",
        "hints": [
          "Use an object literal with two fields.",
          "Read fields with dot notation.",
          "A template literal builds the sentence."
        ],
        "solution": "const expense = { description: \"Transport\", amount: 1500 }; prints Transport cost 1500 naira via a template literal.",
        "explanation": "Named fields keep related values together as one record."
      }
    ],
    "misconceptions": [
      "Assigning an object shares it; it does not copy it.",
      "A missing field reads as undefined, not an error.",
      "Field names are case sensitive: Score and score differ."
    ],
    "transfer": "Model three hostel rooms as objects with number, occupants and capacity. Print rooms with a free bed. Lab 05 practises data modelling with objects.",
    "recap": [
      "Objects group named fields into a record.",
      "Dot notation reads and writes fields.",
      "Arrays of objects model real lists of records.",
      "Spread copies before you edit."
    ],
    "practice": [
      {
        "prompt": "Read the price from const item = { name: \"Garri\", price: 1200 };",
        "solution": "item.price gives 1200."
      },
      {
        "prompt": "Add a field inStock set to false on item.",
        "solution": "item.inStock = false; creates the field because it did not exist."
      },
      {
        "prompt": "What prints: const s = { score: 50 }; console.log(s.Score);",
        "solution": "It prints undefined, because field names are case sensitive and Score does not exist."
      },
      {
        "prompt": "Copy const a = { x: 1 }; so edits do not affect a.",
        "solution": "const b = { ...a }; copies the fields into a new object."
      },
      {
        "prompt": "From [{ n: \"Ada\", s: 72 }, { n: \"Bola\", s: 45 }], count scores of at least 50.",
        "solution": "Filtering on s >= 50 keeps one record, so the count is 1."
      }
    ],
    "labTool": "JavaScript lab 05, Objects and data modelling"
  },
  "javascript-7": {
    "prerequisites": [
      "Strings and numbers from lesson 1, objects from lesson 6."
    ],
    "sections": [
      {
        "heading": "Cleaning and searching text",
        "explanation": "Input is messy: stray spaces, mixed case. trim removes outer whitespace, toLowerCase normalises case for comparison, and includes tests whether text appears inside. Normalise once, at the door, so the rest of your program compares clean values instead of guessing formats.",
        "code": "const email = \"  Ada@Example.COM \";\nconst clean = email.trim().toLowerCase();\nconsole.log(clean, clean.includes(\"@\"));",
        "output": "ada@example.com true",
        "checkpoint": "Why normalise before comparing two emails?"
      },
      {
        "heading": "Splitting and joining",
        "explanation": "split turns text into an array at a separator, and join does the reverse. Splitting a full name gives first and last names; splitting a comma list gives items to process. Combined with map and trim, this cleans whole lists of typed entries in a few lines.",
        "code": "const parts = \"Adaeze Okafor\".split(\" \");\nconsole.log(parts[0], parts.length);",
        "output": "Adaeze 2",
        "checkpoint": "What does split(\",\") do to a shopping list?"
      },
      {
        "heading": "Numbers: convert, round, format",
        "explanation": "Number converts numeric text and gives NaN for text that is not a number, so check with Number.isNaN. Math.round, floor and ceil round in different directions. For money display, Intl.NumberFormat with Nigerian locale adds commas and the naira sign, while the stored value stays a plain number.",
        "code": "const fee = Number(\"125000\");\nconst shown = new Intl.NumberFormat(\"en-NG\", { style: \"currency\", currency: \"NGN\" }).format(fee);\nconsole.log(shown);",
        "output": "₦125,000.00",
        "checkpoint": "Why keep the stored fee as a number, not text?"
      },
      {
        "heading": "Dates count months from zero",
        "explanation": "A Date built from year, month and day counts months from 0, a famous trap. getFullYear and getDate behave as expected, but getMonth needs one added for display. Build dates from parts for tests, so results do not depend on the day you run the code.",
        "code": "const day = new Date(2026, 0, 15);\nconsole.log(day.getDate(), day.getMonth() + 1, day.getFullYear());",
        "output": "15 1 2026",
        "checkpoint": "Which month is new Date(2026, 11, 25)?"
      }
    ],
    "workedExamples": [
      {
        "title": "Cleaning a signup email",
        "prompt": "A user types \"  Bola@Example.com \". Produce the stored form and check it contains @.",
        "reasoning": [
          "trim removes the outer spaces.",
          "toLowerCase normalises the case.",
          "includes confirms the @ sign."
        ],
        "solution": "email.trim().toLowerCase() gives \"bola@example.com\", and includes(\"@\") is true.",
        "result": "The cleaned email is bola@example.com.",
        "whyItWorks": "Normalising at input prevents duplicate accounts from case differences."
      },
      {
        "title": "Spot the mistake: month off by one",
        "prompt": "A student prints new Date(2026, 0, 15).getMonth() expecting 1 for January and gets 0. Spot and fix it.",
        "reasoning": [
          "JavaScript months run 0 to 11.",
          "January is month 0 by design.",
          "Display code must add 1."
        ],
        "solution": "Print getMonth() + 1 to show 1 for January. The stored date was correct; only the display was wrong.",
        "result": "Adding 1 fixes the displayed month.",
        "whyItWorks": "Zero-based months mirror zero-based array indexes."
      },
      {
        "title": "Formatting a school fee",
        "prompt": "Show a fee of 150000 naira for display, and compute a 10 percent deposit from the number.",
        "reasoning": [
          "Keep 150000 as a number for maths.",
          "Deposit is 150000 * 0.1 = 15000.",
          "Format only at display time."
        ],
        "solution": "Intl.NumberFormat en-NG currency NGN shows ₦150,000.00, while the deposit calculation uses the raw number 15000.",
        "result": "Fee displays with commas; deposit is 15000 naira.",
        "whyItWorks": "Formatting is presentation; arithmetic needs the plain number."
      }
    ],
    "guided": [
      {
        "prompt": "Given the text \"rice, beans, garri\", produce an array of three trimmed item names.",
        "hints": [
          "split on the comma first.",
          "Each piece may carry a leading space.",
          "map with trim cleans each piece."
        ],
        "solution": "text.split(\",\").map((item) => item.trim()) gives [\"rice\", \"beans\", \"garri\"].",
        "explanation": "Splitting then cleaning each piece handles human-typed lists."
      }
    ],
    "misconceptions": [
      "toFixed returns a string, so adding to it joins text.",
      "Number(\"\") is 0, not NaN, which can hide an empty field.",
      "getMonth is zero-based; getDate is not."
    ],
    "transfer": "Clean a class list typed as one comma-separated line with messy spacing and case. Print the count and the names in title case. Lab 07 practises string normalization.",
    "recap": [
      "trim and toLowerCase normalise input.",
      "split and join convert between text and arrays.",
      "Number converts; NaN signals failure.",
      "Months count from 0; add 1 to display."
    ],
    "practice": [
      {
        "prompt": "What does \"Hello\".toLowerCase() and \"Hello\".length give?",
        "solution": "\"hello\" and 5. Methods return new values; the original string is unchanged."
      },
      {
        "prompt": "Convert \"2500\" to a number and add 500.",
        "solution": "Number(\"2500\") + 500 gives 3000. Without conversion, \"2500\" + 500 would join into \"2500500\"."
      },
      {
        "prompt": "What does Math.floor(4.9) and Math.round(4.5) give?",
        "solution": "Math.floor gives 4, rounding down. Math.round gives 5, rounding half up."
      },
      {
        "prompt": "Print the year of new Date(2027, 5, 30).",
        "solution": "getFullYear() gives 2027. Month 5 is June, because months count from 0."
      },
      {
        "prompt": "Why check Number.isNaN after converting input?",
        "solution": "NaN poisons later calculations silently, so catching it early lets you ask the user to fix the entry."
      }
    ],
    "labTool": "JavaScript lab 07, Strings and normalization"
  },
  "javascript-8": {
    "prerequisites": [
      "HTML ids and classes, and CSS selectors.",
      "Functions and objects from lessons 4 and 6."
    ],
    "sections": [
      {
        "heading": "Selecting elements",
        "explanation": "querySelector takes the CSS selectors you already know: #title for an id, .price for a class, button for a tag. It returns the first match, or null when nothing matches. querySelectorAll returns every match as a list you can loop over. Select once, store in a const, reuse.",
        "code": "const heading = document.querySelector(\"#title\");\nheading.textContent = \"Welcome to Campus\";\nconsole.log(heading.textContent);",
        "output": "Welcome to Campus",
        "checkpoint": "What must you check if a selector may match nothing?"
      },
      {
        "heading": "Changing text and classes",
        "explanation": "Setting textContent replaces an element's text. classList adds, removes and toggles CSS classes, so styling stays in your stylesheet where it belongs. Prefer toggling a class over setting styles one by one in JavaScript; the design remains editable in one place.",
        "code": "const card = document.querySelector(\".card\");\ncard.classList.add(\"highlight\");\nconsole.log(card.classList.contains(\"highlight\"));",
        "output": "true",
        "checkpoint": "Why toggle a class instead of setting colours in code?"
      },
      {
        "heading": "Building new elements",
        "explanation": "createElement makes a fresh element, textContent fills it, and append places it inside a parent. Building nodes this way keeps user text as text. A list built item by item can grow with your data, such as one row per expense or student.",
        "code": "const item = document.createElement(\"li\");\nitem.textContent = \"Rice\";\ndocument.querySelector(\"#list\").append(item);\nconsole.log(item.textContent);",
        "output": "Rice",
        "checkpoint": "What are the three steps to add an element?"
      },
      {
        "heading": "textContent is the safe default",
        "explanation": "innerHTML parses a string as markup. If that string came from a user, an attacker can inject tags and script into other visitors' pages, called cross-site scripting. textContent never parses; it shows the characters exactly. Reserve innerHTML for markup you wrote yourself and fully trust.",
        "code": "const name = \"<b>Ada</b>\";\nconst box = document.querySelector(\"#name\");\nbox.textContent = name;\nconsole.log(box.textContent);",
        "output": "<b>Ada</b>",
        "checkpoint": "What would innerHTML have shown instead?"
      }
    ],
    "workedExamples": [
      {
        "title": "Updating a price on the page",
        "prompt": "A page shows a data price in an element with id price. A promo cuts it from 1500 to 1200 naira.",
        "reasoning": [
          "Select the element by its id.",
          "Set textContent to the new price text.",
          "The page updates without reloading."
        ],
        "solution": "document.querySelector(\"#price\").textContent = \"1200 naira\"; shows the promo price at once.",
        "result": "Visitors see 1200 naira immediately.",
        "whyItWorks": "The DOM is live: change the model and the page follows."
      },
      {
        "title": "Spot the mistake: innerHTML with user text",
        "prompt": "A comment feature uses box.innerHTML = userComment. A comment containing an img tag with an error handler runs script for every visitor. Spot and fix it.",
        "reasoning": [
          "innerHTML parses the comment as markup.",
          "Injected tags can carry script that runs in the page.",
          "That is cross-site scripting, a serious hole."
        ],
        "solution": "Use box.textContent = userComment. The comment displays as plain characters and nothing executes.",
        "result": "textContent closes the injection hole.",
        "whyItWorks": "User data is text until proven otherwise; never parse it as code."
      },
      {
        "title": "Counting items on the page",
        "prompt": "A list has items with class item. Print how many there are and highlight the first.",
        "reasoning": [
          "querySelectorAll returns every match.",
          "Its length is the count.",
          "Index 0 is the first item."
        ],
        "solution": "const items = document.querySelectorAll(\".item\"); items.length gives the count, and items[0].classList.add(\"highlight\") marks the first.",
        "result": "Count and highlight come from one selection.",
        "whyItWorks": "Selecting all matches once beats repeated searching."
      }
    ],
    "guided": [
      {
        "prompt": "Select an element with id total and set its text to Total: 3400 naira.",
        "hints": [
          "querySelector takes \"#total\".",
          "Assign to textContent.",
          "Include the label in the text."
        ],
        "solution": "document.querySelector(\"#total\").textContent = \"Total: 3400 naira\"; updates the element in place.",
        "explanation": "One selection plus one assignment is the basic DOM move."
      }
    ],
    "misconceptions": [
      "querySelector returns null when nothing matches; using null throws.",
      "innerHTML with user text is a security hole, not a shortcut.",
      "Changing the DOM does not change your HTML file; a reload resets it."
    ],
    "transfer": "In the Campus Code IDE, build a small shop page: heading, three products with prices, and a button area. Use JavaScript to add a fourth product and highlight the cheapest. Keep all user-style text in textContent.",
    "recap": [
      "querySelector finds elements by CSS selector.",
      "textContent changes text safely.",
      "classList toggles styling from your stylesheet.",
      "createElement plus append builds new content."
    ],
    "practice": [
      {
        "prompt": "Select every element with class price.",
        "solution": "document.querySelectorAll(\".price\") returns all matches as a list."
      },
      {
        "prompt": "Why can document.querySelector(\"#missing\").textContent throw?",
        "solution": "The selection returns null, and reading a property of null throws a TypeError."
      },
      {
        "prompt": "Remove the class hidden from a panel element.",
        "solution": "panel.classList.remove(\"hidden\"); makes the panel visible if hidden was hiding it."
      },
      {
        "prompt": "Add a paragraph saying Hello to a section with id news.",
        "solution": "Create a p element, set textContent to Hello, then append it to the section."
      },
      {
        "prompt": "When is innerHTML acceptable?",
        "solution": "Only for fixed markup you wrote and trust completely, never for text a user supplied."
      }
    ],
    "labTool": "Campus Code IDE preview and console"
  },
  "javascript-9": {
    "prerequisites": [
      "DOM selection from lesson 8.",
      "String cleaning from lesson 7."
    ],
    "sections": [
      {
        "heading": "Listening for clicks",
        "explanation": "addEventListener registers a handler function for an event such as click. The browser calls it when the event happens, so your code waits instead of running once. Keep handlers small: update state, then update the page, so behaviour stays easy to trace.",
        "code": "let count = 0;\nconst label = document.querySelector(\"#count\");\ndocument.querySelector(\"#add\").addEventListener(\"click\", () => {\n  count = count + 1;\n  label.textContent = count;\n  console.log(label.textContent);\n});",
        "output": "1",
        "checkpoint": "After three clicks, what does the label show?"
      },
      {
        "heading": "Reading input values",
        "explanation": "An input element exposes its current text as value, always a string. Read it inside the handler, at the moment of the event, not when the page loads. Convert with Number before arithmetic, and trim before comparing, or spaces and string addition will bite.",
        "code": "const input = document.querySelector(\"#qty\");\ninput.value = \"4\";\nconst qty = Number(input.value);\nconsole.log(qty * 500);",
        "output": "2000",
        "checkpoint": "Why read value inside the handler, not at load?"
      },
      {
        "heading": "Validating on submit",
        "explanation": "A submit handler first calls preventDefault, then checks each field and collects problems. Show errors beside the fields as text, and only proceed when everything passes. Specific messages, such as Enter a valid email, help users fix entries faster than a generic failure.",
        "code": "function isValidEmail(email) {\n  const clean = email.trim();\n  return clean.includes(\"@\") && clean.includes(\".\");\n}\nconsole.log(isValidEmail(\"ada@example.com\"));\nconsole.log(isValidEmail(\"ada.example.com\"));",
        "output": "true\nfalse",
        "checkpoint": "Why keep validation in a separate function?"
      },
      {
        "heading": "Feedback while typing",
        "explanation": "The input event fires on every keystroke, enabling live feedback such as a character count or instant error clearing. Keep it light: heavy work on each keystroke makes typing feel sluggish, especially on modest phones. A short message update is plenty.",
        "code": "const nameInput = document.querySelector(\"#name\");\nnameInput.value = \"Adaeze\";\nconsole.log(nameInput.value.length);",
        "output": "6",
        "checkpoint": "What could go wrong if a handler does heavy work per keystroke?"
      }
    ],
    "workedExamples": [
      {
        "title": "A working counter button",
        "prompt": "A button should raise a displayed count by one per click, starting at 0.",
        "reasoning": [
          "Keep count in a let variable.",
          "On click, add 1.",
          "Write the new count with textContent."
        ],
        "solution": "The handler count = count + 1; label.textContent = count; shows 1, then 2, then 3 as clicks arrive.",
        "result": "Each click raises the display by one.",
        "whyItWorks": "State in a variable, display from state: that pattern runs every interactive page."
      },
      {
        "title": "Spot the mistake: form reloads and loses the message",
        "prompt": "A submit handler validates and shows an error, but the page reloads and the message vanishes. Spot and fix it.",
        "reasoning": [
          "Submitting a form reloads the page by default.",
          "The reload wipes the message just shown.",
          "The handler never cancelled the default."
        ],
        "solution": "Call event.preventDefault() first in the submit handler. Validation then runs and the error stays visible.",
        "result": "preventDefault keeps the page, and the message, alive.",
        "whyItWorks": "Default browser behaviour continues unless your code cancels it."
      },
      {
        "title": "Checking an amount field",
        "prompt": "An expense amount must be a number above zero. Test entries 1500, abc and -200.",
        "reasoning": [
          "Convert the string with Number.",
          "Reject NaN and values at or below zero.",
          "Show a specific error message."
        ],
        "solution": "1500 passes. Number(\"abc\") is NaN and -200 is not above zero, so both show Enter an amount above zero.",
        "result": "Only the valid amount proceeds.",
        "whyItWorks": "Checking type and range together catches the common bad entries."
      }
    ],
    "guided": [
      {
        "prompt": "Write a handler check: given ageText \"17\", print Adult or Minor for a limit of 18.",
        "hints": [
          "Convert ageText with Number first.",
          "Compare with >= 18.",
          "Print the matching word."
        ],
        "solution": "const age = Number(\"17\"); age >= 18 is false, so it prints Minor.",
        "explanation": "Converting before comparing avoids string comparison surprises."
      }
    ],
    "misconceptions": [
      "Input values are strings until you convert them.",
      "Client-side validation is guidance, not security; servers must re-check.",
      "Reading value at page load captures the empty starting text."
    ],
    "transfer": "In the IDE, build a data purchase form: phone number and amount. Validate an 11-digit number and an amount above zero, with errors shown as text beside each field.",
    "recap": [
      "addEventListener waits for clicks, input and submit.",
      "preventDefault stops the form reload.",
      "Read and convert values inside handlers.",
      "Show specific errors as text, never innerHTML."
    ],
    "practice": [
      {
        "prompt": "Register a click handler on a button with id save.",
        "solution": "document.querySelector(\"#save\").addEventListener(\"click\", () => { console.log(\"Saved\"); });"
      },
      {
        "prompt": "Why does qty + 1 give 41 when qty came from an input showing 4?",
        "solution": "The value is the string \"4\", so plus joins text: \"4\" + 1 is \"41\". Convert with Number first."
      },
      {
        "prompt": "What event fires as a user types?",
        "solution": "The input event fires on each change to the field's value."
      },
      {
        "prompt": "Write a check that a name field is not empty after trimming.",
        "solution": "name.trim().length > 0 must be true; otherwise show Please enter your name."
      },
      {
        "prompt": "Where should error text be placed, and with which property?",
        "solution": "Beside the field, set with textContent so user text can never inject markup."
      }
    ],
    "labTool": "Campus Code IDE preview and console"
  },
  "javascript-10": {
    "prerequisites": [
      "Objects and arrays from lessons 5 and 6.",
      "Functions, including arrow functions, from lesson 4."
    ],
    "sections": [
      {
        "heading": "JSON is data as text",
        "explanation": "JSON writes objects and arrays as text with quoted keys, so services can exchange data. JSON.parse turns that text into values you can use; JSON.stringify does the reverse. A fetch response body is JSON text until you convert it, which is a separate step from receiving it.",
        "code": "const text = '{\"name\": \"Adaeze\", \"score\": 72}';\nconst student = JSON.parse(text);\nconsole.log(student.name, student.score);",
        "output": "Adaeze 72",
        "checkpoint": "What does JSON.stringify return, a value or text?"
      },
      {
        "heading": "fetch asks, await waits",
        "explanation": "fetch starts a request and returns a promise immediately; the network answer comes later. Inside an async function, await pauses that function until the promise settles, while the page stays responsive. A second await reads the body as JSON. Top-level await also works in modern modules.",
        "code": "const response = await fetch(\"https://jsonplaceholder.typicode.com/todos/1\");\nconst todo = await response.json();\nconsole.log(todo.id, todo.completed);",
        "output": "1 false",
        "checkpoint": "How many awaits does one fetch usually need?"
      },
      {
        "heading": "Errors need two checks",
        "explanation": "A network failure rejects the promise, but an HTTP error such as 404 still resolves. So check response.ok and throw if it is false, then wrap the whole flow in try and catch to show a friendly message. Users on weak connections need that message, not a blank page.",
        "code": "async function loadTodo() {\n  try {\n    const response = await fetch(\"https://jsonplaceholder.typicode.com/todos/1\");\n    if (!response.ok) throw new Error(\"Request failed\");\n    const todo = await response.json();\n    console.log(todo.id);\n  } catch (error) {\n    console.log(error.message);\n  }\n}\nloadTodo();",
        "output": "1",
        "checkpoint": "Why does a 404 not trigger catch by itself?"
      },
      {
        "heading": "Waiting without freezing",
        "explanation": "Asynchronous code lets other work continue while waiting. A timer callback runs after the current code finishes, even with a zero delay. That ordering explains why a log after fetch setup prints before the data arrives, and why results must be handled inside the async flow.",
        "code": "console.log(\"start\");\nsetTimeout(() => console.log(\"later\"), 0);\nconsole.log(\"end\");",
        "output": "start\nend\nlater",
        "checkpoint": "Why does later print last despite zero delay?"
      }
    ],
    "workedExamples": [
      {
        "title": "Listing names from an API",
        "prompt": "The users endpoint returns an array of user objects. Print each name.",
        "reasoning": [
          "Await the fetch, then await response.json().",
          "The result is an array of objects.",
          "Loop and print each name field."
        ],
        "solution": "After const users = await response.json(); a for...of loop prints user.name for every record returned.",
        "result": "Each user's name prints on its own line.",
        "whyItWorks": "Once parsed, API data is just the arrays and objects you know."
      },
      {
        "title": "Spot the mistake: missing await",
        "prompt": "const response = await fetch(url); const data = response.json(); console.log(data.title); prints undefined. Spot and fix it.",
        "reasoning": [
          "response.json() returns a promise, not the data.",
          "A promise has no title field.",
          "So the log shows undefined."
        ],
        "solution": "Await the body too: const data = await response.json(); then data.title holds the real title.",
        "result": "Adding the second await fixes the undefined.",
        "whyItWorks": "Every asynchronous step needs its own await."
      },
      {
        "title": "Showing a loading state",
        "prompt": "A slow network leaves a blank area while data loads. Improve the experience.",
        "reasoning": [
          "Show Loading text before the fetch.",
          "Replace it with data on success.",
          "Replace it with an error message on failure."
        ],
        "solution": "Set the status element textContent to Loading, then in try show the data, and in catch show Could not load. Check your connection.",
        "result": "Users always see what state the page is in.",
        "whyItWorks": "Loading, success and error are three states every fetch UI needs."
      }
    ],
    "guided": [
      {
        "prompt": "Parse the JSON text for a product with name Garri and price 1200, then print the price.",
        "hints": [
          "JSON keys need double quotes.",
          "JSON.parse returns an object.",
          "Read the price field with dot notation."
        ],
        "solution": "const product = JSON.parse('{\"name\": \"Garri\", \"price\": 1200}'); product.price is 1200.",
        "explanation": "Parsing turns exchanged text back into a usable record."
      }
    ],
    "misconceptions": [
      "fetch resolving does not mean success; check response.ok.",
      "Forgetting await gives a promise, and its fields are undefined.",
      "Secret API keys never belong in browser JavaScript; anyone can read them."
    ],
    "transfer": "Fetch posts from jsonplaceholder.typicode.com/posts, show the first five titles as list items using textContent, with loading and error states. Lab 09 practises promises and async functions.",
    "recap": [
      "fetch returns a promise; await waits for it.",
      "Two awaits: response, then response.json().",
      "Check response.ok; catch network failures.",
      "Render fetched text with textContent."
    ],
    "practice": [
      {
        "prompt": "What does JSON.stringify({ a: 1 }) return?",
        "solution": "It returns the text {\"a\":1}, ready to send or store."
      },
      {
        "prompt": "Why wrap fetch code in try and catch?",
        "solution": "Network failures reject the promise; catch lets you show a friendly message instead of crashing."
      },
      {
        "prompt": "A response has status 404. Does fetch reject?",
        "solution": "No. It resolves with response.ok false, so your code must check and handle it."
      },
      {
        "prompt": "What prints first: a log after calling an async function, or a log inside it after await?",
        "solution": "The log after the call prints first, because the async function pauses at await and returns control."
      },
      {
        "prompt": "Where should a private API key live?",
        "solution": "On a server you control, never in browser code that every visitor can read."
      }
    ],
    "labTool": "JavaScript lab 09, Promises and asynchronous functions"
  },
  "javascript-11": {
    "prerequisites": [
      "All earlier lessons; bring a broken snippet of your own."
    ],
    "sections": [
      {
        "heading": "Read the first error fully",
        "explanation": "An error message names the type, describes the problem and points to a line. A ReferenceError means a name does not exist, often a typo. A TypeError means a value cannot do what you asked, such as reading a field of null. Fix the first error first; later ones often vanish with it.",
        "code": "const user = null;\nconsole.log(user?.name ?? \"Guest\");",
        "output": "Guest",
        "checkpoint": "What error would user.name throw here?"
      },
      {
        "heading": "Print values to trace logic",
        "explanation": "When output is wrong but nothing crashes, print the values your code believes at each step, with labels. Compare expected against actual and find the first point they differ; the bug lives between there and the previous correct point. Remove or silence the prints when done.",
        "code": "let total = 0;\nfor (const fare of [500, 700]) {\n  total = total + fare;\n  console.log(\"running total\", total);\n}",
        "output": "running total 500\nrunning total 1200",
        "checkpoint": "Why label each printed value?"
      },
      {
        "heading": "Devtools: console, elements, sources",
        "explanation": "Browser devtools inspect a live page. The Console shows errors and lets you test expressions. Elements shows the current DOM after your code changes it. Sources sets breakpoints to pause and step through code, watching variables change. The IDE console covers early practice; devtools take over on real pages.",
        "code": "const scores = [45, 67, 50];\nconsole.log(\"count\", scores.length);\nconsole.log(\"first\", scores[0]);",
        "output": "count 3\nfirst 45",
        "checkpoint": "Which panel shows the DOM after JavaScript edits it?"
      },
      {
        "heading": "Catch expected failures",
        "explanation": "Some failures are expected, such as invalid JSON or a failed request. try and catch handle those gracefully with a message instead of a crash. Catching is not hiding: log what happened for yourself, show the user something clear, and never swallow errors silently during development.",
        "code": "try {\n  JSON.parse(\"{bad json}\");\n} catch {\n  console.log(\"Invalid JSON\");\n}",
        "output": "Invalid JSON",
        "checkpoint": "When is catching an error the wrong move?"
      }
    ],
    "workedExamples": [
      {
        "title": "Hunting a null element",
        "prompt": "Code throws: cannot read properties of null, reading textContent. The HTML has id total, the script selects #totals.",
        "reasoning": [
          "Null means the selector matched nothing.",
          "Compare the selector with the HTML id.",
          "totals and total differ by one letter."
        ],
        "solution": "Fix the selector to #total. The element is found and textContent can be set without error.",
        "result": "A one-letter typo caused the crash.",
        "whyItWorks": "Null errors point back to selection, not to the crashing line."
      },
      {
        "title": "Spot the mistake: fixing by guessing",
        "prompt": "A student changes five lines at random until the error disappears, then cannot say what was wrong. Spot the problem with this method.",
        "reasoning": [
          "Several changes at once hide which one mattered.",
          "A vanished error may be masked, not fixed.",
          "The next bug starts from zero knowledge."
        ],
        "solution": "Reproduce the error, read the message, change one thing, rerun the failing case. Note the cause before moving on.",
        "result": "One change at a time finds the real fix.",
        "whyItWorks": "Debugging is an experiment: one variable, one observation."
      },
      {
        "title": "Tracing a wrong total",
        "prompt": "Fares 500, 700 and 600 should total 1800 but print 1300. The loop adds only when fare is above 500.",
        "reasoning": [
          "Print the running total each turn.",
          "500 is skipped by the condition.",
          "700 + 600 gives the wrong 1300."
        ],
        "solution": "Remove the condition, or change it to include 500. The total becomes 1800 as expected.",
        "result": "Tracing exposed the skipped fare.",
        "whyItWorks": "The first wrong intermediate value marks the bug's neighbourhood."
      }
    ],
    "guided": [
      {
        "prompt": "This code throws: const matric = \"CSC/014\"; console.log(matrics); Name the error type and fix it.",
        "hints": [
          "Compare the declared name with the used name.",
          "One has an extra letter.",
          "Unknown names raise a specific error."
        ],
        "solution": "It is a ReferenceError: matrics is not defined. Print matric, the declared name, to fix it.",
        "explanation": "Typos in names are the most common ReferenceError cause."
      }
    ],
    "misconceptions": [
      "The crashing line is where the error surfaced, not always where it started.",
      "Deleting code until errors stop is not debugging.",
      "console.log output is evidence; read it instead of scrolling past."
    ],
    "transfer": "Deliberately break a working page three ways: a selector typo, a missing bracket and a wrong variable name. Record each message and fix. Then repeat one fix using a breakpoint in devtools.",
    "recap": [
      "Read the first error message and line.",
      "Trace values with labelled prints.",
      "Change one thing, then rerun the failing case.",
      "Devtools inspect the live page and pause code."
    ],
    "practice": [
      {
        "prompt": "What error does const x = ; throw, and when?",
        "solution": "A SyntaxError, before any code runs, because the grammar is broken."
      },
      {
        "prompt": "Why check the HTML when a selector returns null?",
        "solution": "The id or class in the markup usually differs from the selector by a typo or missing element."
      },
      {
        "prompt": "A total prints NaN. What do you print first?",
        "solution": "Print each value being added and its typeof; one of them is not a number."
      },
      {
        "prompt": "What does a stack trace tell you?",
        "solution": "The chain of function calls that led to the error, with file and line for each."
      },
      {
        "prompt": "Why rerun the exact failing case after a fix?",
        "solution": "It proves the fix addresses the reported problem, not a different, easier one."
      }
    ],
    "labTool": "Campus Code IDE console and browser devtools"
  },
  "javascript-12": {
    "prerequisites": [
      "Forms and validation from lesson 9.",
      "Arrays of objects from lesson 6 and DOM rendering from lesson 8."
    ],
    "sections": [
      {
        "heading": "Plan the data first",
        "explanation": "Decide the record shape before writing interface code: each expense has an id, a description and an amount. Expenses live in one array, the single source of truth. The page is a rendering of that array, rebuilt whenever data changes, so display and data cannot drift apart.",
        "code": "const expenses = [\n  { id: 1, description: \"Transport\", amount: 1500 },\n  { id: 2, description: \"Data\", amount: 2000 },\n];\nconsole.log(expenses.length);",
        "output": "2",
        "checkpoint": "Why give each expense an id?"
      },
      {
        "heading": "Add with validation",
        "explanation": "The submit handler prevents the reload, trims the description, converts the amount and rejects empty text or amounts at or below zero with a clear message. Only valid records enter the array. Guarding the door keeps every later step, rendering and totalling, simple and safe.",
        "code": "function addExpense(list, description, amount) {\n  if (description.trim() === \"\" || !(amount > 0)) return false;\n  list.push({ id: list.length + 1, description: description.trim(), amount });\n  return true;\n}\nconst list = [];\nconsole.log(addExpense(list, \" Transport \", 1500), list.length);",
        "output": "true 1",
        "checkpoint": "What does addExpense return for an amount of 0?"
      },
      {
        "heading": "Render from data, as text",
        "explanation": "Rendering clears the list element, then builds one item per expense with createElement and textContent. Descriptions are user text, so textContent is non-negotiable. Rebuilding the whole list on each change is simple and fast enough at this scale, and it guarantees the page matches the data.",
        "code": "const item = document.createElement(\"li\");\nconst expense = { description: \"Data\", amount: 2000 };\nitem.textContent = `${expense.description}: ${expense.amount} naira`;\nconsole.log(item.textContent);",
        "output": "Data: 2000 naira",
        "checkpoint": "Why rebuild the list instead of editing rows?"
      },
      {
        "heading": "Total and delete",
        "explanation": "The total is a reduce over amounts, recomputed on every render, never stored separately where it can go stale. Deleting filters out the expense with the clicked id, then re-renders list and total together. One render function owning both keeps them in step.",
        "code": "const expenses = [{ amount: 1500 }, { amount: 2000 }, { amount: 500 }];\nconst total = expenses.reduce((sum, e) => sum + e.amount, 0);\nconsole.log(total);",
        "output": "4000",
        "checkpoint": "Why recompute the total instead of storing it?"
      }
    ],
    "workedExamples": [
      {
        "title": "Adding and totalling",
        "prompt": "Start empty. Add Transport 1500 and Data 2000, then show the total.",
        "reasoning": [
          "Each valid expense is pushed as an object.",
          "Render builds two rows.",
          "reduce sums 1500 and 2000."
        ],
        "solution": "The list shows both expenses and the total reads 3500 naira.",
        "result": "Two rows, total 3500 naira.",
        "whyItWorks": "Data, render and total move together from one array."
      },
      {
        "title": "Spot the mistake: rendering with innerHTML",
        "prompt": "Rows are built with item.innerHTML = expense.description. A description containing an img tag with an error handler runs script. Spot and fix it.",
        "reasoning": [
          "Descriptions are user-typed text.",
          "innerHTML parses them as markup.",
          "Injected script runs for whoever views the page."
        ],
        "solution": "Build rows with textContent, combining description and amount in a template literal. The text displays exactly and nothing executes.",
        "result": "textContent makes the tracker safe to share.",
        "whyItWorks": "Any field a user can type is an injection route through innerHTML."
      },
      {
        "title": "Deleting one expense",
        "prompt": "Expenses have ids 1, 2 and 3. The user deletes id 2. Show the remaining ids and new total if amounts were 1500, 2000 and 500.",
        "reasoning": [
          "filter keeps expenses whose id is not 2.",
          "Ids 1 and 3 remain.",
          "Total is 1500 + 500 = 2000."
        ],
        "solution": "expenses.filter((e) => e.id !== 2) leaves two records; re-rendering shows total 2000 naira.",
        "result": "Deletion updates list and total together.",
        "whyItWorks": "Filtering by id removes exactly one record, even with duplicate descriptions."
      }
    ],
    "guided": [
      {
        "prompt": "Given expenses of 1500, 2000 and 500 naira, write the reduce that totals them and state the result.",
        "hints": [
          "reduce takes a function and a starting value.",
          "Start the sum at 0.",
          "Add each amount in turn."
        ],
        "solution": "expenses.reduce((sum, e) => sum + e.amount, 0) gives 4000 naira.",
        "explanation": "reduce folds the records into the one number the page needs."
      }
    ],
    "misconceptions": [
      "Storing the total separately invites stale, wrong totals.",
      "Rendering user text with innerHTML is a security hole.",
      "Deleting by position breaks after sorting; delete by id."
    ],
    "transfer": "Extend the tracker: add a category field, filter buttons for All, Transport and Data, and a largest-expense line. Or rebuild the same pattern as a quiz: questions array, render, check answers, score. Lab 10 is the capstone.",
    "recap": [
      "One array of objects is the source of truth.",
      "Validate before data enters the array.",
      "Render with textContent, every time data changes.",
      "Recompute totals; never store them separately."
    ],
    "practice": [
      {
        "prompt": "Why validate the amount before pushing the expense?",
        "solution": "Invalid records poison totals and rendering later; rejecting at entry keeps the data clean."
      },
      {
        "prompt": "Write the filter that removes expense id 3.",
        "solution": "expenses = expenses.filter((e) => e.id !== 3); keeps every other record."
      },
      {
        "prompt": "How do you show the largest expense amount?",
        "solution": "Use Math.max over the amounts, or reduce keeping the biggest seen so far."
      },
      {
        "prompt": "What breaks if two expenses share an id?",
        "solution": "Deleting one deletes both, because the filter removes every match."
      },
      {
        "prompt": "Name two tests before calling the tracker done.",
        "solution": "Add a valid expense and check the total; try an empty description and a zero amount and check both are rejected."
      }
    ],
    "labTool": "JavaScript lab 10, Business logic capstone, and the Campus Code IDE"
  }
};
