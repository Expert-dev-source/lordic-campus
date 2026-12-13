import type { AcademicLesson } from "./academic-lessons";
import type { DeepLesson } from "./deep-lessons";

export const BACKEND_LESSONS: AcademicLesson[] = [
  {
    "id": "backend-apis-1",
    "courseId": "backend-apis",
    "module": 1,
    "title": "Client, server and how HTTP talks",
    "outcome": "Explain the client-server model and read an HTTP request and response with confidence.",
    "minutes": 55,
    "lesson": "Every web app splits into a client, usually the browser or phone app the user touches, and a server, a program running elsewhere that stores data and applies rules. They talk through HTTP: the client sends a request naming a method and a path, and the server replies with a status code and usually JSON data. An API is the set of requests a server agrees to answer. The Campus sandbox cannot run a server, so this subject is learned by tracing here and running code on your own computer.",
    "example": "Opening a hostel list sends GET /hostels to the server. The server checks its data and replies 200 OK with a JSON list. The browser only displays what the server decided to send.",
    "task": "Trace three actions in an app you use, such as viewing results or submitting a form. For each, write the likely method, path and what the server must check. You cannot run a server inside Campus, so keep this as paper tracing until the local setup lesson.",
    "questions": [
      {
        "prompt": "In a web app, what is the server responsible for?",
        "options": [
          "Only colours and layout",
          "Storing data and enforcing rules for all users",
          "The user's screen size",
          "Typing the password"
        ],
        "answer": 1,
        "why": "The server is the shared source of truth: data, permissions and rules live there."
      },
      {
        "prompt": "What does GET /hostels ask for?",
        "options": [
          "Delete all hostels",
          "A list of hostels",
          "Create a hostel",
          "Restart the server"
        ],
        "answer": 1,
        "why": "GET means retrieve. The path names the resource."
      },
      {
        "prompt": "A response with status 404 means what?",
        "options": [
          "Success",
          "The requested thing was not found",
          "The server crashed",
          "Login required"
        ],
        "answer": 1,
        "why": "404 Not Found means the path or item does not exist on that server."
      }
    ],
    "terms": [
      "Client",
      "Server",
      "HTTP",
      "Request",
      "Response",
      "API"
    ]
  },
  {
    "id": "backend-apis-2",
    "courseId": "backend-apis",
    "module": 2,
    "title": "Node runtime, npm and local setup",
    "outcome": "Install Node, initialise a project with npm and run a first server on your own computer.",
    "minutes": 65,
    "lesson": "Node.js runs JavaScript outside the browser, on your computer or a server, which is how JavaScript became a backend language. npm, bundled with Node, installs libraries and records them in package.json. The Campus sandbox cannot run a server, so this lesson is a local setup: install the Node LTS version, create a project folder, initialise npm, and run a tiny server that answers in your browser at localhost.",
    "example": "Running node server.js starts your program; visiting http://localhost:3000 shows its reply. Localhost means your own machine, so the server is real but only you can reach it while learning.",
    "task": "On your own computer or a lab machine: install Node LTS from nodejs.org, run node --version, create a folder campus-api, run npm init -y, write the tiny server from this lesson, run node server.js and open http://localhost:3000. Stop it with Ctrl+C. Campus itself cannot run this for you.",
    "questions": [
      {
        "prompt": "What does Node.js let you do?",
        "options": [
          "Style web pages",
          "Run JavaScript outside the browser, including servers",
          "Replace HTML",
          "Browse faster"
        ],
        "answer": 1,
        "why": "Node executes JavaScript on a computer or server, with file and network access."
      },
      {
        "prompt": "What does package.json record?",
        "options": [
          "Your passwords",
          "Project details and installed dependencies",
          "Browser history",
          "Screen size"
        ],
        "answer": 1,
        "why": "package.json names the project, scripts and libraries npm installed."
      },
      {
        "prompt": "What does localhost mean?",
        "options": [
          "A public website",
          "Your own computer",
          "The campus network only",
          "A database"
        ],
        "answer": 1,
        "why": "Localhost is your machine talking to itself, ideal for safe development."
      }
    ],
    "terms": [
      "Node.js",
      "npm",
      "package.json",
      "Localhost",
      "Port",
      "Dependency"
    ]
  },
  {
    "id": "backend-apis-3",
    "courseId": "backend-apis",
    "module": 3,
    "title": "Express routes that answer requests",
    "outcome": "Build an Express app with routes, path parameters, query strings and JSON responses.",
    "minutes": 65,
    "lesson": "Express is the most widely used Node library for building APIs. It turns raw request handling into routes: a method plus a path pattern mapped to a handler function. Handlers read parameters and query strings, then reply with res.json and an honest status. Remember the Campus sandbox cannot run a server; write and trace here, then run every example on your own computer with node server.js.",
    "example": "app.get(\"/hostels/:id\", handler) answers GET /hostels/7 with one hostel as JSON, while GET /hostels answers the full list. Two routes, two promises kept.",
    "task": "Locally, install express in campus-api, build routes for GET /, GET /hostels and GET /hostels/:id using a small in-memory list, and test each in the browser. Then request a missing id and make the route reply 404 with a JSON message.",
    "questions": [
      {
        "prompt": "What does app.get(\"/hostels\", handler) register?",
        "options": [
          "A database table",
          "A route answering GET requests to /hostels",
          "A web page design",
          "A user account"
        ],
        "answer": 1,
        "why": "Express matches incoming method and path to your handler."
      },
      {
        "prompt": "In GET /hostels/7, how does the handler read 7?",
        "options": [
          "req.body.id",
          "req.params.id",
          "req.query.id",
          "res.id"
        ],
        "answer": 1,
        "why": "Path parameters declared with a colon arrive on req.params, as strings."
      },
      {
        "prompt": "What does res.status(404).json({...}) do?",
        "options": [
          "Crashes the server",
          "Replies 404 with a JSON body",
          "Redirects the browser",
          "Logs the user out"
        ],
        "answer": 1,
        "why": "status sets the code; json sends the body with the right content type."
      }
    ],
    "terms": [
      "Express",
      "Route",
      "Handler",
      "Path parameter",
      "Query string",
      "res.json"
    ]
  },
  {
    "id": "backend-apis-4",
    "courseId": "backend-apis",
    "module": 4,
    "title": "Middleware, validation and error handling",
    "outcome": "Use middleware for shared work, validate every input and handle errors in one place.",
    "minutes": 65,
    "lesson": "Middleware is code that runs between the request arriving and your handler answering: parsing JSON bodies, logging, checking login. Each middleware can pass the request onward with next, or stop it with a response. Validation checks incoming data before it touches your rules, and a central error handler turns failures into consistent JSON. These three habits separate toy servers from trustworthy ones. Run everything locally; Campus cannot run your server.",
    "example": "express.json() middleware turns a JSON request body into req.body. Without it, POST handlers see undefined and mysteriously fail, a rite of passage for every backend beginner.",
    "task": "Locally, add express.json() and a logging middleware to campus-api. Add POST /hostels that validates name and price, replying 400 with clear messages for bad input. Test one good body, one missing name, and one negative price.",
    "questions": [
      {
        "prompt": "What must middleware call to pass the request onward?",
        "options": [
          "res.json",
          "next()",
          "app.listen",
          "process.exit"
        ],
        "answer": 1,
        "why": "Calling next hands the request to the following middleware or handler."
      },
      {
        "prompt": "Why validate on the server if the form already checks?",
        "options": [
          "Forms are slow",
          "Anyone can send requests without your form",
          "Validation is decorative",
          "Browsers require it"
        ],
        "answer": 1,
        "why": "Attackers and buggy clients bypass forms. The server is the last defence."
      },
      {
        "prompt": "Where should unexpected errors be formatted?",
        "options": [
          "In every handler separately",
          "In one central error-handling middleware",
          "In the browser",
          "Nowhere"
        ],
        "answer": 1,
        "why": "A central handler gives consistent error JSON and one logging place."
      }
    ],
    "terms": [
      "Middleware",
      "next",
      "Validation",
      "req.body",
      "Error handler",
      "400 Bad Request"
    ]
  },
  {
    "id": "backend-apis-5",
    "courseId": "backend-apis",
    "module": 5,
    "title": "REST CRUD and status codes",
    "outcome": "Design a complete REST resource with create, read, update and delete using correct methods and codes.",
    "minutes": 65,
    "lesson": "REST is a style for APIs where resources, such as hostels or courses, are addressed by paths and manipulated with HTTP methods. Create is POST, read is GET, update is PUT or PATCH, delete is DELETE. Status codes report outcomes precisely: 201 created, 200 ok, 204 no content, 400 invalid, 404 missing, 409 conflict. A predictable REST resource lets any developer guess your API correctly. Build and test locally, since Campus cannot run servers.",
    "example": "A complete hostel resource: POST /hostels creates, GET /hostels lists, GET /hostels/7 reads one, PATCH /hostels/7 updates its price, DELETE /hostels/7 removes it. Five routes, one clear pattern.",
    "task": "Locally, complete CRUD for hostels in campus-api with an in-memory array. Test all five operations, including updating and deleting a missing id, and confirm statuses 201, 200, 404 and 204 appear where they should.",
    "questions": [
      {
        "prompt": "Which method partially updates a resource?",
        "options": [
          "GET",
          "PATCH",
          "POST",
          "DELETE"
        ],
        "answer": 1,
        "why": "PATCH applies partial changes; PUT traditionally replaces the whole resource."
      },
      {
        "prompt": "A successful DELETE with nothing to return should reply what?",
        "options": [
          "201",
          "204 No Content",
          "404",
          "500"
        ],
        "answer": 1,
        "why": "204 means success with an empty body, the standard delete reply."
      },
      {
        "prompt": "Creating a record conflicting with an existing unique value returns what?",
        "options": [
          "409 Conflict",
          "200",
          "301",
          "418"
        ],
        "answer": 0,
        "why": "409 signals the request clashes with current state, such as a duplicate email."
      }
    ],
    "terms": [
      "REST",
      "CRUD",
      "Resource",
      "PATCH",
      "204 No Content",
      "409 Conflict"
    ]
  },
  {
    "id": "backend-apis-6",
    "courseId": "backend-apis",
    "module": 6,
    "title": "Databases in real applications",
    "outcome": "Explain why in-memory data fails, model tables with keys and write parameterised SQL safely.",
    "minutes": 70,
    "lesson": "In-memory arrays vanish when the server restarts and cannot be shared between server copies, so real applications store data in a database. Relational databases organise data into tables of rows, linked by keys, and are queried with SQL. The critical safety rule is parameterised queries: values travel separately from the SQL text, so user input can never become SQL commands. Practise SQL thinking here and connect a real database locally in projects.",
    "example": "Hostels and bookings are two tables. Each booking row carries a hostel_id pointing at its hostel. Restarting the server loses nothing, and a thousand bookings stay queryable in milliseconds.",
    "task": "Design tables for a library: books, members and loans, listing columns and keys on paper. Write SQL to list available books and to insert a loan with placeholders. If you have SQLite locally, create the tables and run your queries; Campus cannot run your database server.",
    "questions": [
      {
        "prompt": "Why does in-memory storage fail in production?",
        "options": [
          "It is too fast",
          "Data vanishes on restart and is not shared",
          "Arrays cannot hold objects",
          "It uses JSON"
        ],
        "answer": 1,
        "why": "Restarts, crashes and multiple server copies break in-memory data."
      },
      {
        "prompt": "What does a foreign key do?",
        "options": [
          "Encrypts a table",
          "Links a row to a row in another table",
          "Speeds up the browser",
          "Deletes duplicates"
        ],
        "answer": 1,
        "why": "A foreign key such as hostel_id references the hostels primary key."
      },
      {
        "prompt": "Why use parameterised queries?",
        "options": [
          "They are shorter",
          "User input cannot break out and become SQL commands",
          "They avoid databases",
          "They cache results"
        ],
        "answer": 1,
        "why": "Placeholders keep values separate from SQL text, preventing injection."
      }
    ],
    "terms": [
      "Database",
      "Table",
      "Primary key",
      "Foreign key",
      "SQL",
      "Parameterised query"
    ]
  },
  {
    "id": "backend-apis-7",
    "courseId": "backend-apis",
    "module": 7,
    "title": "Authentication: sessions and tokens",
    "outcome": "Explain password hashing, sessions, tokens and authorisation without storing plain passwords.",
    "minutes": 70,
    "lesson": "Authentication proves who a user is; authorisation decides what they may do. Passwords are never stored directly, only salted hashes that cannot be reversed. After login, the server recognises future requests either through a session cookie it looks up, or a signed token the client presents. Both approaches work; the dangers are identical: leaking credentials, trusting the client, and forgetting to check permission on every route. Concepts here, implementation locally with care.",
    "example": "A student logs in once. The server verifies the password against its hash, then sets a session cookie. Later requests carry the cookie, and the server knows which student's results to show, and whose to refuse.",
    "task": "Trace a login in an app you use: what is sent, what the server checks, and what the browser stores afterwards. Then list three routes in your campus-api that should require login and state who may use each. Do not build real password storage until you can use a vetted hashing library locally.",
    "questions": [
      {
        "prompt": "How should passwords be stored?",
        "options": [
          "Plain text, for easy support",
          "Salted hashes from a dedicated password hashing function",
          "Reversed strings",
          "In the frontend code"
        ],
        "answer": 1,
        "why": "Hashing with a salt and a slow password function means a database leak does not reveal passwords."
      },
      {
        "prompt": "Authentication versus authorisation?",
        "options": [
          "The same thing",
          "Authentication proves identity; authorisation checks permission",
          "Authorisation happens first",
          "Only admins need both"
        ],
        "answer": 1,
        "why": "Login answers who you are. Permission checks answer what you may do."
      },
      {
        "prompt": "A logged-in student requests another student's results. Correct reply?",
        "options": [
          "200 with the data",
          "403 Forbidden",
          "201",
          "404 always"
        ],
        "answer": 1,
        "why": "Identity is proven but permission is lacking, which is exactly 403."
      }
    ],
    "terms": [
      "Authentication",
      "Authorisation",
      "Password hash",
      "Salt",
      "Session",
      "Token"
    ]
  },
  {
    "id": "backend-apis-8",
    "courseId": "backend-apis",
    "module": 8,
    "title": "Security: CORS, rate limits and secrets",
    "outcome": "Configure CORS deliberately, limit request rates and keep secrets out of code and Git.",
    "minutes": 65,
    "lesson": "Backend security is mostly disciplined defaults. CORS controls which websites may call your API from a browser. Rate limiting slows brute force and abuse. Secrets such as database passwords and token keys live in environment variables, never in code or Git history. Add HTTPS in production, validate everything, and return vague errors. None of this is advanced; all of it is where real breaches begin. Practise locally, deploy carefully.",
    "example": "Your API allows requests only from your own website's origin, limits login attempts to a handful per minute, and reads its database password from an environment variable. Three small settings close three common attack doors.",
    "task": "Locally, move a fake secret in campus-api into a .env file read through process.env, add .env to .gitignore, and confirm the app still runs. Then write down which origins should be allowed to call your API in production, and which routes deserve rate limits.",
    "questions": [
      {
        "prompt": "What does CORS control?",
        "options": [
          "Database speed",
          "Which web origins may call your API from a browser",
          "Password strength",
          "File uploads"
        ],
        "answer": 1,
        "why": "Browsers enforce CORS; your server declares which origins are trusted."
      },
      {
        "prompt": "Where do production secrets belong?",
        "options": [
          "In the Git repository",
          "In environment variables on the server",
          "In frontend code",
          "In the README"
        ],
        "answer": 1,
        "why": "Environment variables keep secrets out of code and history, per deployment."
      },
      {
        "prompt": "Rate limiting login attempts mainly prevents what?",
        "options": [
          "Slow pages",
          "Brute force password guessing",
          "Duplicate accounts",
          "Large uploads"
        ],
        "answer": 1,
        "why": "Capping attempts per minute makes guessing passwords impractical."
      }
    ],
    "terms": [
      "CORS",
      "Origin",
      "Rate limit",
      "Environment variable",
      "Secret",
      "HTTPS"
    ]
  },
  {
    "id": "backend-apis-9",
    "courseId": "backend-apis",
    "module": 9,
    "title": "Testing, logging and deploying",
    "outcome": "Test API routes automatically, log usefully and deploy with environment configuration.",
    "minutes": 70,
    "lesson": "A backend you cannot test is a backend you cannot change safely. Automated tests call your routes and assert statuses and bodies, catching regressions before users do. Structured logs record what happened without recording secrets. Deployment puts the app on a public host with environment variables, HTTPS and a process that restarts on failure. The Campus sandbox cannot run or deploy your server; all of this happens on your computer and a hosting account.",
    "example": "A test posts a hostel with a negative price and expects 400. When a later refactor breaks validation, the test fails in seconds on your machine instead of surprising students in production.",
    "task": "Locally, write three automated tests for campus-api: list hostels returns 200, creating with bad data returns 400, and a missing hostel returns 404. Run them until green. Then read your hosting options and list the environment variables your app would need in production.",
    "questions": [
      {
        "prompt": "What does an API test assert?",
        "options": [
          "That code looks neat",
          "That a request returns the expected status and body",
          "That the server is fast",
          "That Git is clean"
        ],
        "answer": 1,
        "why": "Tests send requests and check responses, proving behaviour, not appearance."
      },
      {
        "prompt": "What must logs never contain?",
        "options": [
          "Timestamps",
          "Passwords and tokens",
          "Route paths",
          "Status codes"
        ],
        "answer": 1,
        "why": "Logs are widely read and stored; secrets in logs become leaks."
      },
      {
        "prompt": "How does a deployed app receive its port and secrets?",
        "options": [
          "Hardcoded in code",
          "From environment variables set on the host",
          "From the README",
          "From the browser"
        ],
        "answer": 1,
        "why": "Hosts inject PORT and secrets through the environment, per deployment."
      }
    ],
    "terms": [
      "Automated test",
      "Assertion",
      "Regression",
      "Log",
      "Deployment",
      "Environment"
    ]
  },
  {
    "id": "backend-apis-10",
    "courseId": "backend-apis",
    "module": 10,
    "title": "Capstone: build a complete API project",
    "outcome": "Plan, build, test and document a complete API combining every skill in this subject.",
    "minutes": 70,
    "lesson": "The capstone turns lessons into one coherent project: a small API with designed resources, validation, a database, authentication, security defaults, tests and a README that explains it all. Choose a problem you understand, such as hostel bookings, library loans or course enrolment. Scope it small enough to finish: three resources, done properly, beat ten resources half-built. Build locally, since Campus cannot run your server, and deploy if you can.",
    "example": "A library API: books and members as resources, loans linking them, login for members, only librarians may add books, tests covering borrow and return, and a README with a route table. Every lesson in this subject appears exactly where it is needed.",
    "task": "Write a one-page plan: problem, resources, route table with statuses, tables and keys, who may do what. Then build in slices: read routes, create with validation, database storage, auth and permissions, tests, README. Finish by demonstrating the API to a classmate using only your README.",
    "questions": [
      {
        "prompt": "What is the right capstone scope?",
        "options": [
          "Ten resources, half finished",
          "Three resources built completely and tested",
          "Only a login page",
          "A copy of a tutorial"
        ],
        "answer": 1,
        "why": "Finished, tested and documented beats large and fragile, for learning and portfolios."
      },
      {
        "prompt": "In what order should you build slices?",
        "options": [
          "Auth first, always",
          "Read routes, then writes, storage, auth, tests throughout",
          "README last and rushed",
          "Deployment before code"
        ],
        "answer": 1,
        "why": "Working slices in dependency order keep the project demonstrable at every stage."
      },
      {
        "prompt": "What proves the capstone is complete?",
        "options": [
          "It runs once on your machine",
          "A classmate can use it from the README and tests pass",
          "It has many files",
          "It uses every library"
        ],
        "answer": 1,
        "why": "Independent use plus green tests is evidence, not hope."
      }
    ],
    "terms": [
      "Capstone",
      "Route table",
      "Slice",
      "Scope",
      "README",
      "Portfolio project"
    ]
  }
];

export const BACKEND_DEEP: Record<string, DeepLesson> = {
  "backend-apis-1": {
    "prerequisites": [
      "You can write basic JavaScript functions and objects.",
      "You have used websites that load data after opening."
    ],
    "sections": [
      {
        "heading": "Two programs, two jobs",
        "explanation": "The client runs on the user's device and owns presentation: screens, buttons, immediate feedback. The server runs on a machine you control and owns truth: accounts, prices, bookings, permissions. A thousand phones share one consistent dataset, and you fix a rule once on the server. Never trust the client to enforce important rules, because users can tamper with it.",
        "code": "Client (browser)  ---- request ---->  Server (your program)\nClient (browser)  <--- response ---  Server (your program)",
        "output": "One shared truth, many screens.",
        "checkpoint": "Why must prices be checked on the server, not only in the browser?"
      },
      {
        "heading": "Anatomy of a request",
        "explanation": "An HTTP request has a method, a path, headers and sometimes a body. GET retrieves, POST creates, PUT or PATCH updates, DELETE removes. Headers carry extra facts such as content type or an authentication token. The body, usually JSON, carries data being sent, such as a new booking. Reading requests fluently is the core backend skill.",
        "code": "POST /bookings\nContent-Type: application/json\n\n{\"hostelId\": 4, \"nights\": 2}",
        "output": "Method, path, headers, then a JSON body.",
        "checkpoint": "Which parts would a GET usually not have?"
      },
      {
        "heading": "Anatomy of a response",
        "explanation": "The server replies with a status code, headers and a body. Codes in the 200s mean success, 400s mean the client asked wrongly, and 500s mean the server failed. JSON bodies suit JavaScript clients. A well-designed API makes status codes honest: a missing hostel is 404, not 200 with an error hidden inside.",
        "code": "HTTP/1.1 201 Created\nContent-Type: application/json\n\n{\"id\": 9, \"hostelId\": 4, \"nights\": 2}",
        "output": "201 says a new booking was created.",
        "checkpoint": "Why is an honest status code better than always replying 200?"
      },
      {
        "heading": "APIs are agreements",
        "explanation": "An API is a promise: these paths, these methods, these shapes of data. Frontend and mobile developers build against that promise, so changing it carelessly breaks their work. Designing the agreement before coding, and writing it down, prevents most integration arguments. You will design small APIs, then build them with Node and Express on your own machine.",
        "code": "GET    /hostels        list hostels\nGET    /hostels/:id    one hostel\nPOST   /bookings       create a booking",
        "output": "Three promises a client can rely on.",
        "checkpoint": "What breaks if you rename a response field without warning?"
      }
    ],
    "workedExamples": [
      {
        "title": "Tracing a results check",
        "prompt": "A student opens the portal and sees semester results. Trace the exchange.",
        "reasoning": [
          "Client requests the student's results.",
          "Server checks identity and permission.",
          "Server replies JSON the page displays."
        ],
        "solution": "GET /students/me/results with an auth header; the server verifies the student, reads the database, and replies 200 with results as JSON.",
        "result": "Data appears, and only the owner could request it.",
        "whyItWorks": "The server decided what this user may see."
      },
      {
        "title": "Spot the mistake: trusting the browser price",
        "prompt": "A shop page sends the total from the browser, and the server charges exactly that. Spot the mistake.",
        "reasoning": [
          "Anyone can edit values in their browser.",
          "A tampered total could charge 1 naira for everything.",
          "The server must recompute from its own prices."
        ],
        "solution": "The client sends item ids and quantities; the server looks up prices and calculates the total itself.",
        "result": "Tampering with the page no longer changes the charge.",
        "whyItWorks": "Rules protecting money live on the server, always."
      },
      {
        "title": "Choosing method and path",
        "prompt": "Design requests for listing courses, viewing one course and enrolling.",
        "reasoning": [
          "Listing and viewing are GET retrievals.",
          "Enrolling creates a record: POST.",
          "Paths name resources, not actions."
        ],
        "solution": "GET /courses, GET /courses/:id and POST /enrolments with the course id in the JSON body.",
        "result": "Three clear requests a frontend developer can use.",
        "whyItWorks": "Methods carry the verb, paths carry the noun."
      }
    ],
    "guided": [
      {
        "prompt": "A library app must let students search books and borrow one. Design the two requests.",
        "hints": [
          "Searching retrieves: GET with a query.",
          "Borrowing creates a loan: POST.",
          "Name resources in paths."
        ],
        "solution": "GET /books?search=physics returns matching books; POST /loans with a book id in the body creates the loan and replies 201.",
        "explanation": "Search reads, borrowing writes, replies say what happened."
      }
    ],
    "misconceptions": [
      "The server is a program you write and run, not a place in the sky.",
      "A 200 status with an error hidden in the body misleads clients.",
      "Frontend checks serve experience; server checks serve truth."
    ],
    "transfer": "Pick an app you use daily and write five requests it probably makes, with methods, paths and what the server must verify each time. Reverse-engineering an API agreement is exactly how backend developers think before writing code.",
    "recap": [
      "Clients present; servers hold truth and rules.",
      "Requests carry method, path, headers, body.",
      "Status codes report outcomes honestly.",
      "An API is a written agreement clients rely on."
    ],
    "practice": [
      {
        "prompt": "Which method creates a new record?",
        "solution": "POST, with the new data in the body."
      },
      {
        "prompt": "What status means invalid client data?",
        "solution": "400 Bad Request, or 422 for validation in some APIs."
      },
      {
        "prompt": "Why can the client not be trusted with prices?",
        "solution": "Users can modify anything in their browser before sending."
      },
      {
        "prompt": "Write a request to view hostel number 7.",
        "solution": "GET /hostels/7."
      },
      {
        "prompt": "What do headers carry that the body does not?",
        "solution": "Metadata such as content type and authentication."
      },
      {
        "prompt": "What breaks when a response field is renamed silently?",
        "solution": "Every client reading the old name breaks."
      }
    ]
  },
  "backend-apis-2": {
    "prerequisites": [
      "You understand client, server and HTTP basics.",
      "You have a computer or lab machine for local setup."
    ],
    "sections": [
      {
        "heading": "JavaScript leaves the browser",
        "explanation": "In the browser, JavaScript is fenced in for safety: no file access, limited network. Node removes the fence for programs you run yourself, adding modules for files, HTTP and processes. The language is the same, so your functions, objects and async skills transfer directly. Backend JavaScript is mostly receiving requests, applying rules, talking to data and replying.",
        "code": "const message = \"Server starting\";\nconsole.log(message);\nconsole.log(process.version);",
        "output": "Server starting, then your Node version.",
        "checkpoint": "Which browser limits does Node not have?"
      },
      {
        "heading": "Installing and checking Node",
        "explanation": "Download the LTS, long term support, version from nodejs.org and install with default options. Open a terminal and run node --version and npm --version. Version numbers prove the tools are on your path. Choose LTS over the newest release for coursework: stability beats novelty when learning and when employers deploy.",
        "code": "node --version\nnpm --version",
        "output": "v22.x.x and 10.x.x, exact numbers vary.",
        "checkpoint": "Why choose the LTS version for learning?"
      },
      {
        "heading": "npm and package.json",
        "explanation": "Inside your project folder, npm init -y creates package.json with sensible defaults. npm install express downloads Express into node_modules and records it under dependencies. Commit package.json so teammates can run npm install and recreate the setup; never commit node_modules, because it is huge and reproducible.",
        "code": "npm init -y\nnpm install express",
        "output": "package.json now lists express as a dependency.",
        "checkpoint": "Why commit package.json but not node_modules?"
      },
      {
        "heading": "Your first server in fifteen lines",
        "explanation": "Node has a built-in HTTP module, so a server needs no libraries. createServer takes a function that runs per request, receiving req and res. Set a status and content type, then end the response. listen chooses a port, the numbered door on your machine. Express later makes this cleaner, but seeing the raw version demystifies everything.",
        "code": "const http = require(\"node:http\");\nconst server = http.createServer((req, res) => {\n  res.writeHead(200, { \"Content-Type\": \"text/plain\" });\n  res.end(\"Campus API is alive\");\n});\nserver.listen(3000, () => console.log(\"Listening on http://localhost:3000\"));",
        "output": "Visiting localhost:3000 shows Campus API is alive.",
        "checkpoint": "What runs each time a request arrives?"
      }
    ],
    "workedExamples": [
      {
        "title": "From empty folder to running server",
        "prompt": "Set up campus-api and see it answer in the browser.",
        "reasoning": [
          "Create and enter the folder, npm init -y.",
          "Write server.js with the HTTP module.",
          "Run node server.js, visit localhost:3000."
        ],
        "solution": "mkdir campus-api, cd campus-api, npm init -y, save the server code, run node server.js, then open http://localhost:3000 and read the reply.",
        "result": "Your own program answers HTTP requests.",
        "whyItWorks": "Every later lesson builds on this loop."
      },
      {
        "title": "Spot the mistake: expecting auto-reload",
        "prompt": "A student edits server.js, refreshes the browser, and sees the old reply. Spot the mistake.",
        "reasoning": [
          "Node loaded the old code at start.",
          "Refreshing does not restart Node.",
          "The server must restart to load new code."
        ],
        "solution": "Stop with Ctrl+C and run node server.js again, or use node --watch server.js so Node restarts on changes.",
        "result": "The browser now shows the new reply.",
        "whyItWorks": "Running programs do not reread files by magic."
      },
      {
        "title": "Reading a port clash",
        "prompt": "Starting fails with EADDRINUSE on port 3000. Diagnose it.",
        "reasoning": [
          "The address is already in use.",
          "Another program, often your earlier server, holds 3000.",
          "Stop it or choose another port."
        ],
        "solution": "Close the old terminal running the server, or change listen to port 3001 and visit localhost:3001.",
        "result": "The server starts once the port is free.",
        "whyItWorks": "Ports are exclusive doors; one program per door."
      }
    ],
    "guided": [
      {
        "prompt": "Change your tiny server to reply with JSON instead of plain text.",
        "hints": [
          "Set content type to application/json.",
          "Send a JSON string as the body.",
          "Restart and refresh."
        ],
        "solution": "Use res.writeHead(200, { \"Content-Type\": \"application/json\" }) and res.end(JSON.stringify({ status: \"ok\" })), then restart Node and reload localhost:3000.",
        "explanation": "The browser shows {\"status\":\"ok\"}, the shape APIs speak."
      }
    ],
    "misconceptions": [
      "Node is a runtime executing JavaScript, not a language.",
      "npm records dependencies; it does not write your server.",
      "Localhost servers are invisible to the internet, safe for learning."
    ],
    "transfer": "Set up a second tiny project from scratch without looking at the steps, timing yourself. Fluency in setup matters: in jobs and hackathons, whoever can start a project cleanly in five minutes becomes who teams rely on.",
    "recap": [
      "Node runs JavaScript on servers and laptops.",
      "npm records dependencies in package.json.",
      "Localhost and ports address your own machine.",
      "Restart Node to load code changes."
    ],
    "practice": [
      {
        "prompt": "Which command proves Node is installed?",
        "solution": "node --version prints the version."
      },
      {
        "prompt": "What folder holds installed libraries?",
        "solution": "node_modules, recreated by npm install."
      },
      {
        "prompt": "Why keep node_modules out of Git?",
        "solution": "Huge and reproducible from package.json."
      },
      {
        "prompt": "How do you stop a running server?",
        "solution": "Ctrl+C in its terminal."
      },
      {
        "prompt": "What does EADDRINUSE mean?",
        "solution": "The chosen port is already used by another program."
      },
      {
        "prompt": "Which Node version line should beginners install?",
        "solution": "The LTS version, for stability."
      }
    ]
  },
  "backend-apis-3": {
    "prerequisites": [
      "Node and npm are installed locally.",
      "You can create objects and arrays in JavaScript."
    ],
    "sections": [
      {
        "heading": "An Express app in five lines",
        "explanation": "Require express, create the app, register routes, and listen on a port. Each handler receives req, the incoming request, and res, the response you build. Compared with raw Node, Express removes manual URL parsing and header setting, so code reads like the API agreement you designed. Keep server.js as the entry point you run.",
        "code": "const express = require(\"express\");\nconst app = express();\napp.get(\"/\", (req, res) => {\n  res.json({ message: \"Campus API\" });\n});\napp.listen(3000, () => console.log(\"Listening on http://localhost:3000\"));",
        "output": "GET / replies with a JSON message.",
        "checkpoint": "Which line starts the server listening?"
      },
      {
        "heading": "Routes match method plus path",
        "explanation": "The same path can have different handlers per method: GET /hostels lists, POST /hostels creates. Express checks routes in registration order and runs the first match. A request matching nothing falls through to a 404, which you will later customise. Thinking in method-plus-path pairs keeps your API map clear as it grows.",
        "code": "app.get(\"/hostels\", (req, res) => {\n  res.json([{ id: 1, name: \"Sunrise Hostel\" }]);\n});",
        "output": "GET /hostels returns a JSON array.",
        "checkpoint": "Can GET and POST share one path? Why?"
      },
      {
        "heading": "Path parameters name one item",
        "explanation": "A colon in the path declares a parameter: /hostels/:id matches /hostels/7 and puts \"7\" on req.params.id. Parameters arrive as strings, so convert with Number before comparing with numeric ids. Look the item up, reply 404 if absent, otherwise send it. List plus detail covers most read APIs you will build.",
        "code": "app.get(\"/hostels/:id\", (req, res) => {\n  const hostel = hostels.find((h) => h.id === Number(req.params.id));\n  if (!hostel) return res.status(404).json({ error: \"Hostel not found\" });\n  res.json(hostel);\n});",
        "output": "GET /hostels/7 returns one hostel or a 404 message.",
        "checkpoint": "Why convert req.params.id with Number?"
      },
      {
        "heading": "Query strings filter and search",
        "explanation": "After a question mark, query strings carry options: /hostels?area=gate&maxPrice=60000. Express parses them onto req.query as strings. Use them for search, filtering, sorting and paging, while path parameters identify one resource. Validate and convert values first; a maxPrice of banana should produce a clear 400, not a crash.",
        "code": "app.get(\"/hostels\", (req, res) => {\n  const maxPrice = Number(req.query.maxPrice);\n  const list = Number.isNaN(maxPrice) ? hostels : hostels.filter((h) => h.price <= maxPrice);\n  res.json(list);\n});",
        "output": "GET /hostels?maxPrice=60000 returns only cheaper hostels.",
        "checkpoint": "When use query instead of a path parameter?"
      }
    ],
    "workedExamples": [
      {
        "title": "List and detail routes",
        "prompt": "Build read routes for a course list held in memory.",
        "reasoning": [
          "Define the courses array.",
          "Register GET /courses for the list.",
          "Register GET /courses/:id with 404 branch."
        ],
        "solution": "const courses = [{ id: 1, code: \"CSC101\" }]; app.get(\"/courses\", (req, res) => res.json(courses)); plus a detail route using find and Number(req.params.id).",
        "result": "Both routes answer correctly, including missing ids.",
        "whyItWorks": "List plus detail is the backbone of read APIs."
      },
      {
        "title": "Spot the mistake: comparing string to number",
        "prompt": "A detail route uses h.id === req.params.id and always replies 404. Spot the mistake.",
        "reasoning": [
          "Path parameters are strings.",
          "Strict equality between 7 and \"7\" is false.",
          "The lookup never matches."
        ],
        "solution": "Convert first: h.id === Number(req.params.id), so both sides are numbers and the hostel is found.",
        "result": "Existing hostels return 200; only missing ones 404.",
        "whyItWorks": "Types matter at every boundary where data enters."
      },
      {
        "title": "Search with a query",
        "prompt": "Add name search to the hostel list route.",
        "reasoning": [
          "Read req.query.search as text.",
          "Filter names containing it, case-insensitively.",
          "Return all when no search is given."
        ],
        "solution": "const q = (req.query.search || \"\").toLowerCase(); const list = hostels.filter((h) => h.name.toLowerCase().includes(q)); res.json(list);",
        "result": "GET /hostels?search=sun returns matching hostels only.",
        "whyItWorks": "Query strings turn one list route into a flexible tool."
      }
    ],
    "guided": [
      {
        "prompt": "Add GET /courses/:id locally, replying 404 for unknown ids, then test both cases.",
        "hints": [
          "Convert the parameter to a number.",
          "Use find on the array.",
          "Branch on missing before replying."
        ],
        "solution": "Register the route with find and Number(req.params.id), return res.status(404).json({ error: \"Course not found\" }) when absent, else res.json(course). Test /courses/1 and /courses/99.",
        "explanation": "One request succeeds, the other fails honestly."
      }
    ],
    "misconceptions": [
      "Express does not store data; your arrays or database do.",
      "Path parameters are strings until you convert them.",
      "A route that never responds leaves the client hanging."
    ],
    "transfer": "Design and build read routes for something you care about: books, meals, football fixtures. List plus detail plus one query filter, tested locally with good and bad ids. That small API is already a portfolio piece when its README explains the routes.",
    "recap": [
      "Express maps method plus path to handlers.",
      "req.params holds path parameters as strings.",
      "req.query carries search and filter options.",
      "Reply JSON with honest status codes."
    ],
    "practice": [
      {
        "prompt": "How do you read ?area=gate in a handler?",
        "solution": "req.query.area gives the string gate."
      },
      {
        "prompt": "Why must every handler send a response?",
        "solution": "Otherwise the client waits until it times out."
      },
      {
        "prompt": "Write the route signature for viewing one book.",
        "solution": "app.get(\"/books/:id\", handler)."
      },
      {
        "prompt": "What status should a missing item return?",
        "solution": "404 with a JSON error message."
      },
      {
        "prompt": "In what order does Express check routes?",
        "solution": "Registration order, first match runs."
      },
      {
        "prompt": "Why convert query numbers before comparing?",
        "solution": "Query values are strings; numeric comparison needs Number."
      }
    ]
  },
  "backend-apis-4": {
    "prerequisites": [
      "You can build Express GET routes locally.",
      "You know status code families."
    ],
    "sections": [
      {
        "heading": "Middleware runs in order",
        "explanation": "app.use registers middleware running for matching requests, in registration order, before routes registered after it. express.json() parses JSON bodies into req.body. A logger can print method and path. Each middleware either responds and ends the journey, or calls next. Forgetting next leaves requests hanging with no error, so order and next deserve respect.",
        "code": "app.use(express.json());\napp.use((req, res, next) => {\n  console.log(req.method, req.path);\n  next();\n});",
        "output": "Every request is parsed, logged, then routed.",
        "checkpoint": "What if middleware neither responds nor calls next?"
      },
      {
        "heading": "Validation guards the door",
        "explanation": "Treat every input as hostile until checked: required fields present, types correct, numbers in range, strings trimmed and length-limited. Reply 400 naming the problem, so honest clients can fix it. Validate before saving or calculating, never after. Small validator functions per resource keep handlers readable and tests easy.",
        "code": "function validateHostel(body) {\n  if (!body.name) return \"Name is required\";\n  if (typeof body.price !== \"number\" || body.price <= 0) return \"Price must be a positive number\";\n  return null;\n}",
        "output": "Returns an error message or null when valid.",
        "checkpoint": "Why name the exact problem in a 400 reply?"
      },
      {
        "heading": "Creating with POST, safely",
        "explanation": "A create handler validates, builds the record with a server-generated id, stores it, and replies 201 with the created object. Never let the client choose the id or privileged fields such as isAdmin; copy only allowed fields from the body. This allowlisting prevents attacks where extra fields sneak into your data.",
        "code": "app.post(\"/hostels\", (req, res) => {\n  const error = validateHostel(req.body);\n  if (error) return res.status(400).json({ error });\n  const hostel = { id: nextId++, name: req.body.name.trim(), price: req.body.price };\n  hostels.push(hostel);\n  res.status(201).json(hostel);\n});",
        "output": "Valid input creates and returns the new hostel.",
        "checkpoint": "Why must the server generate the id?"
      },
      {
        "heading": "One error handler for the whole app",
        "explanation": "Error-handling middleware has four parameters, err, req, res, next, and is registered last. Handlers pass failures to it with next(error). It logs real detail for you and replies with a safe, consistent message, usually 500, without leaking stack traces or database details to strangers.",
        "code": "app.use((err, req, res, next) => {\n  console.error(err);\n  res.status(500).json({ error: \"Something went wrong\" });\n});",
        "output": "Clients get a clean message; details stay in logs.",
        "checkpoint": "Why hide stack traces from clients?"
      }
    ],
    "workedExamples": [
      {
        "title": "Validating a booking",
        "prompt": "POST /bookings receives hostelId and nights. Validate before saving.",
        "reasoning": [
          "Both fields required.",
          "Nights must be a positive whole number.",
          "Reply 400 naming the first problem."
        ],
        "solution": "Check typeof hostelId is number and Number.isInteger(nights) && nights > 0; on failure return res.status(400).json({ error: \"Nights must be a positive whole number\" }).",
        "result": "Bad bookings are rejected with a fixable message.",
        "whyItWorks": "Validation turns crashes into clear replies."
      },
      {
        "title": "Spot the mistake: trusting extra fields",
        "prompt": "A create handler saves req.body directly, and a user sends isAdmin: true. Spot the mistake.",
        "reasoning": [
          "The body is fully attacker-controlled.",
          "Extra fields enter your stored record.",
          "Privileges must never come from the client."
        ],
        "solution": "Build the record copying only allowed fields, such as name and price, and set privileged fields yourself.",
        "result": "The isAdmin field is ignored because never copied.",
        "whyItWorks": "Allowlisting is a small habit with large security value."
      },
      {
        "title": "Logging middleware",
        "prompt": "Add a logger printing method and path for every request.",
        "reasoning": [
          "Register it before routes.",
          "Call next so routing continues.",
          "Log as each request arrives."
        ],
        "solution": "app.use((req, res, next) => { console.log(req.method, req.path); next(); }); placed above all routes prints each request.",
        "result": "Your terminal shows live traffic while you test.",
        "whyItWorks": "Logs are how you see your server thinking."
      }
    ],
    "guided": [
      {
        "prompt": "Write a validator for a course with code and title, both required non-empty strings.",
        "hints": [
          "Check presence and type.",
          "Trim before checking length.",
          "Return a message or null."
        ],
        "solution": "function validateCourse(body) { if (!body.code || typeof body.code !== \"string\") return \"Code is required\"; if (!body.title || !body.title.trim()) return \"Title is required\"; return null; }",
        "explanation": "Invalid courses are rejected before storage."
      }
    ],
    "misconceptions": [
      "Middleware order matters; JSON parsing precedes routes reading bodies.",
      "Client-side validation improves experience, never replaces server checks.",
      "A 500 reply is vague to clients, detailed in your logs."
    ],
    "transfer": "Harden one local API: JSON parsing, a logger, validators on every POST, and a central error handler. Then deliberately send broken requests and confirm each gets a clear, honest reply instead of a crash or a hang.",
    "recap": [
      "Middleware runs in order and calls next.",
      "Validate every input before using it.",
      "Copy only allowed fields from bodies.",
      "Central error handling keeps replies consistent."
    ],
    "practice": [
      {
        "prompt": "What does express.json() do?",
        "solution": "Parses JSON request bodies into req.body."
      },
      {
        "prompt": "Which status fits invalid input?",
        "solution": "400 Bad Request, naming the problem."
      },
      {
        "prompt": "How many parameters does error middleware take?",
        "solution": "Four: err, req, res and next."
      },
      {
        "prompt": "Why allowlist fields from req.body?",
        "solution": "To stop attackers injecting privileged fields like isAdmin."
      },
      {
        "prompt": "What symptom suggests a missing next call?",
        "solution": "Requests hang with no response and no error."
      },
      {
        "prompt": "Where is error middleware registered?",
        "solution": "Last, after all routes."
      }
    ]
  },
  "backend-apis-5": {
    "prerequisites": [
      "You can validate input and handle errors.",
      "You have list and detail GET routes."
    ],
    "sections": [
      {
        "heading": "Resources and methods, not action paths",
        "explanation": "REST paths name things, plural nouns like /hostels, and methods supply the verb. Avoid paths like /getHostels or /deleteHostel/7; they multiply endpoints and confuse clients. One resource path with five method routes is the whole design. Consistency is the feature: developers who learn one resource can predict the next.",
        "code": "POST   /hostels       create\nGET    /hostels       list\nGET    /hostels/:id   read one\nPATCH  /hostels/:id   update\nDELETE /hostels/:id   delete",
        "output": "The complete CRUD map for one resource.",
        "checkpoint": "Why are action-style paths discouraged?"
      },
      {
        "heading": "Update with PATCH, carefully",
        "explanation": "PATCH applies only the fields sent. Find the record first and reply 404 if missing. Validate provided fields with the same rules as creation, copy only allowed fields, then reply 200 with the updated record. Distinguish field absent, meaning unchanged, from field invalid, meaning reject with 400. That distinction is where update bugs hide.",
        "code": "app.patch(\"/hostels/:id\", (req, res) => {\n  const hostel = hostels.find((h) => h.id === Number(req.params.id));\n  if (!hostel) return res.status(404).json({ error: \"Hostel not found\" });\n  if (req.body.price !== undefined) {\n    if (typeof req.body.price !== \"number\" || req.body.price <= 0) return res.status(400).json({ error: \"Price must be positive\" });\n    hostel.price = req.body.price;\n  }\n  res.json(hostel);\n});",
        "output": "Only provided, valid fields change.",
        "checkpoint": "How do absent and invalid fields differ in PATCH?"
      },
      {
        "heading": "Delete and the meaning of gone",
        "explanation": "DELETE removes the record and replies 204 with no body. Deleting a missing id is a design choice: many APIs reply 404, others treat delete as idempotent and reply 204 either way, since the desired end state already holds. Pick one, document it, be consistent. Real systems often soft-delete, marking records deleted for audit instead of erasing them.",
        "code": "app.delete(\"/hostels/:id\", (req, res) => {\n  const index = hostels.findIndex((h) => h.id === Number(req.params.id));\n  if (index === -1) return res.status(404).json({ error: \"Hostel not found\" });\n  hostels.splice(index, 1);\n  res.status(204).end();\n});",
        "output": "The record is removed; the reply body is empty.",
        "checkpoint": "What is soft delete, and why use it?"
      },
      {
        "heading": "Status codes are part of the contract",
        "explanation": "Clients branch on status codes, so choose precisely: 200 read or update success, 201 created, 204 delete success, 400 invalid input, 401 not logged in, 403 logged in but not allowed, 404 missing, 409 conflict, 500 server failure. Returning 200 for everything forces clients to parse bodies to detect failure and breaks standard tooling.",
        "code": "201 created   200 ok        204 deleted\n400 invalid   401 login     403 forbidden\n404 missing   409 conflict  500 server error",
        "output": "The codes every API developer must know cold.",
        "checkpoint": "What is the difference between 401 and 403?"
      }
    ],
    "workedExamples": [
      {
        "title": "Designing a courses resource",
        "prompt": "Map full CRUD for courses with statuses.",
        "reasoning": [
          "Plural noun path /courses.",
          "Five method routes.",
          "Statuses per outcome."
        ],
        "solution": "POST /courses replies 201, GET list and detail reply 200 or 404, PATCH replies 200, DELETE replies 204, invalid input replies 400 throughout.",
        "result": "A predictable resource any developer can use unaided.",
        "whyItWorks": "The pattern transfers unchanged to every resource."
      },
      {
        "title": "Spot the mistake: GET that deletes",
        "prompt": "An API deletes a hostel on GET /hostels/7/delete. Spot the mistake.",
        "reasoning": [
          "GET must be safe; browsers and crawlers follow links.",
          "A prefetched link could delete data.",
          "Method and path break REST conventions."
        ],
        "solution": "Use DELETE /hostels/7, requiring an intentional request with authentication and permission checks.",
        "result": "Deletion only happens on an explicit DELETE.",
        "whyItWorks": "Safe methods must never change state."
      },
      {
        "title": "Handling a duplicate",
        "prompt": "Creating a course with an existing code should fail clearly.",
        "reasoning": [
          "Check for an existing record with that code.",
          "Reply 409 with an explanation.",
          "Do not create a second copy."
        ],
        "solution": "if (courses.some((c) => c.code === req.body.code)) return res.status(409).json({ error: \"Course code already exists\" }); before inserting.",
        "result": "The client learns exactly why creation failed.",
        "whyItWorks": "409 communicates state clashes better than generic 400."
      }
    ],
    "guided": [
      {
        "prompt": "Add PATCH and DELETE for courses locally; test update, delete, and both missing-id cases.",
        "hints": [
          "Find first, 404 if missing.",
          "Validate provided fields.",
          "204 with empty body on delete."
        ],
        "solution": "Mirror the hostel handlers with the courses array, then test PATCH /courses/1, DELETE /courses/1, and repeat both to see 404 replies.",
        "explanation": "All four behaviours match the REST contract."
      }
    ],
    "misconceptions": [
      "REST is a style, not a library; Express does not enforce it.",
      "204 responses must have no body.",
      "PATCH absent fields stay unchanged; invalid fields are rejected."
    ],
    "transfer": "Build one complete REST resource for a personal project, with a README table of routes and statuses. That table, plus working code, is strong evidence in applications that you understand backend design, not just syntax.",
    "recap": [
      "Paths name resources; methods supply verbs.",
      "PATCH updates provided valid fields only.",
      "DELETE replies 204 with no body.",
      "Status codes are part of the API contract."
    ],
    "practice": [
      {
        "prompt": "Map updating hostel 7's price to a request.",
        "solution": "PATCH /hostels/7 with a JSON body containing the new price."
      },
      {
        "prompt": "When is 201 correct instead of 200?",
        "solution": "When a new resource was created, returning it."
      },
      {
        "prompt": "Why must GET never change state?",
        "solution": "Links, previews and crawlers issue GETs automatically."
      },
      {
        "prompt": "What does idempotent mean for DELETE?",
        "solution": "Repeating it leaves the same end state: gone."
      },
      {
        "prompt": "Which code fits a duplicate unique email?",
        "solution": "409 Conflict."
      },
      {
        "prompt": "Why document your status choices?",
        "solution": "Clients code against them; surprises break integrations."
      }
    ]
  },
  "backend-apis-6": {
    "prerequisites": [
      "You have built CRUD with in-memory arrays.",
      "You understand records as objects."
    ],
    "sections": [
      {
        "heading": "From arrays to tables",
        "explanation": "An array of hostel objects becomes a hostels table: columns id, name, price, area; one row per hostel. The database enforces types and uniqueness, indexes columns for fast lookup, and persists to disk. Your handlers change only in where data comes from; routes, validation and statuses stay the same. Learning CRUD on arrays first was not wasted.",
        "code": "CREATE TABLE hostels (\n  id INTEGER PRIMARY KEY,\n  name TEXT NOT NULL,\n  price INTEGER NOT NULL,\n  area TEXT\n);",
        "output": "Objects become rows; fields become columns.",
        "checkpoint": "What does NOT NULL promise?"
      },
      {
        "heading": "Keys connect tables",
        "explanation": "Every table needs a primary key uniquely identifying each row, usually an auto-generated id. Related tables reference it with a foreign key: bookings.hostel_id points at hostels.id. The database can reject bookings for hostels that do not exist, keeping data consistent even if your code has a bug. Modelling relationships before coding prevents painful redesigns.",
        "code": "CREATE TABLE bookings (\n  id INTEGER PRIMARY KEY,\n  hostel_id INTEGER NOT NULL REFERENCES hostels(id),\n  nights INTEGER NOT NULL\n);",
        "output": "Each booking belongs to exactly one hostel.",
        "checkpoint": "What inconsistency does the foreign key prevent?"
      },
      {
        "heading": "SQL reads and writes",
        "explanation": "SELECT reads with WHERE filters and ORDER BY sorting. INSERT adds rows, UPDATE changes them, DELETE removes them, and both UPDATE and DELETE demand a WHERE clause unless you truly mean every row. JOIN combines tables, such as bookings with hostel names. These operations mirror your CRUD routes exactly, which is no coincidence.",
        "code": "SELECT id, name, price FROM hostels WHERE price <= 60000 ORDER BY price;\nINSERT INTO bookings (hostel_id, nights) VALUES (?, ?);",
        "output": "Read cheap hostels; insert a booking with placeholders.",
        "checkpoint": "Which SQL verb matches PATCH?"
      },
      {
        "heading": "Parameterised queries stop injection",
        "explanation": "Building SQL by gluing user input into strings lets an attacker type input that changes the query's meaning: classic SQL injection. Parameterised queries send SQL with placeholders and values separately; the database treats values as data, never commands. Every database library supports this. There is no excuse for string-built SQL with user input, ever.",
        "code": "const rows = db.prepare(\"SELECT * FROM hostels WHERE area = ?\").all(area);\n// area is data, never SQL, however hostile its contents",
        "output": "The placeholder keeps input safely in its lane.",
        "checkpoint": "Why is escaping quotes by hand not enough?"
      }
    ],
    "workedExamples": [
      {
        "title": "Modelling a library",
        "prompt": "Design books, members and loans tables.",
        "reasoning": [
          "Each table gets an id primary key.",
          "Loans reference one book and one member.",
          "Dates record borrowing and return."
        ],
        "solution": "books(id, title, author), members(id, name, email unique), loans(id, book_id references books, member_id references members, borrowed_on, returned_on).",
        "result": "Every loan connects a real book and member.",
        "whyItWorks": "Relationships modelled early stay clean as features grow."
      },
      {
        "title": "Spot the mistake: SQL built from input",
        "prompt": "A handler builds a query inserting req.query.area directly into the SQL string. Spot the mistake.",
        "reasoning": [
          "Crafted input can alter query logic.",
          "This is SQL injection, a breach classic.",
          "Hand-escaping is fragile and forgettable."
        ],
        "solution": "Use a placeholder and pass area as a parameter, so the database treats it purely as a value to compare.",
        "result": "Hostile input matches no rows instead of hijacking the query.",
        "whyItWorks": "Parameterisation is the complete, standard defence."
      },
      {
        "title": "From route to query",
        "prompt": "GET /hostels?maxPrice=60000 should read from the database.",
        "reasoning": [
          "Validate maxPrice as a number.",
          "Run parameterised SELECT with WHERE price <= ?. ",
          "Reply rows as JSON."
        ],
        "solution": "const maxPrice = Number(req.query.maxPrice); const rows = db.prepare(\"SELECT id, name, price FROM hostels WHERE price <= ? ORDER BY price\").all(maxPrice); res.json(rows);",
        "result": "Route, validation and status stay familiar; only storage changed.",
        "whyItWorks": "Good layering means swapping storage touches little code."
      }
    ],
    "guided": [
      {
        "prompt": "Write SQL listing bookings with hostel names, newest first, assuming bookings has created_at.",
        "hints": [
          "JOIN bookings to hostels on hostel_id.",
          "Select fields clients need.",
          "Order by created_at descending."
        ],
        "solution": "SELECT bookings.id, hostels.name, bookings.nights FROM bookings JOIN hostels ON hostels.id = bookings.hostel_id ORDER BY bookings.created_at DESC;",
        "explanation": "Each booking row carries its hostel name in one query."
      }
    ],
    "misconceptions": [
      "A database is not a spreadsheet; constraints and keys enforce truth.",
      "UPDATE or DELETE without WHERE affects every row.",
      "String-built SQL with user input is an injection waiting to happen."
    ],
    "transfer": "Take your in-memory CRUD project and design its schema on paper: tables, columns, keys and the SQL for each route. Then locally try SQLite, which needs no server, and move one route onto real storage. Restart the server and enjoy data that survives.",
    "recap": [
      "Tables persist data beyond restarts.",
      "Primary and foreign keys link records safely.",
      "SELECT, INSERT, UPDATE, DELETE mirror CRUD.",
      "Parameterised queries prevent SQL injection."
    ],
    "practice": [
      {
        "prompt": "Which column uniquely identifies a row?",
        "solution": "The primary key, usually an auto-generated id."
      },
      {
        "prompt": "Write SQL to fetch hostel 7 safely.",
        "solution": "SELECT id, name, price FROM hostels WHERE id = ? with 7 as parameter."
      },
      {
        "prompt": "Why is UNIQUE on email valuable?",
        "solution": "The database rejects duplicate accounts, even under racing requests."
      },
      {
        "prompt": "What does JOIN do?",
        "solution": "Combines rows from related tables using key matches."
      },
      {
        "prompt": "Danger of DELETE without WHERE?",
        "solution": "It deletes every row in the table."
      },
      {
        "prompt": "Why start with SQLite locally?",
        "solution": "Real SQL in one file, no server setup needed."
      }
    ]
  },
  "backend-apis-7": {
    "prerequisites": [
      "You understand middleware and status codes.",
      "You know databases store user records."
    ],
    "sections": [
      {
        "heading": "Passwords are verified, never stored",
        "explanation": "At signup, the server hashes the password with a slow, salted function such as bcrypt or argon2 and stores only the hash. At login, it hashes the attempt the same way and compares. Salts make identical passwords hash differently, defeating precomputed tables. If your database leaks, attackers face expensive guessing per password instead of instant access to every account.",
        "code": "// signup: store only the hash\nconst passwordHash = await hashPassword(password);\n// login: compare the attempt with the stored hash\nconst ok = await verifyPassword(password, user.passwordHash);",
        "output": "The database never contains a usable password.",
        "checkpoint": "Why must password hashing be deliberately slow?"
      },
      {
        "heading": "Sessions: the server remembers",
        "explanation": "With sessions, login creates a random session id stored server-side, linked to the user, and sent to the browser as an httpOnly cookie. Each request presents the cookie; middleware looks up the session and attaches the user. Logout deletes the session. httpOnly keeps the cookie away from page scripts, blunting theft through injected code.",
        "code": "app.use((req, res, next) => {\n  const session = sessions.get(req.cookies.sessionId);\n  req.user = session ? usersById.get(session.userId) : null;\n  next();\n});",
        "output": "Middleware turns a cookie into a known user, or null.",
        "checkpoint": "Why make the session cookie httpOnly?"
      },
      {
        "heading": "Tokens: the client carries proof",
        "explanation": "With tokens, commonly JWTs, login returns a signed token containing claims such as user id and expiry. The client sends it in an Authorization header; the server verifies the signature with a secret instead of a database lookup. Tokens suit APIs and mobile apps, but a stolen token works until expiry and is hard to revoke early, so lifetimes stay short.",
        "code": "Authorization: Bearer eyJhbGciOi...   (signed token, short lived)",
        "output": "The signature proves the server issued it, unaltered.",
        "checkpoint": "What is the revocation weakness of tokens?"
      },
      {
        "heading": "Authorisation on every route",
        "explanation": "Knowing the user is not enough; each handler must check permission for the specific record. A student may read their own bookings, not everyone's. Middleware can require login, replying 401 when absent, while handlers check ownership, replying 403 when the record belongs to someone else. Hiding buttons in the frontend is presentation, never protection.",
        "code": "function requireLogin(req, res, next) {\n  if (!req.user) return res.status(401).json({ error: \"Login required\" });\n  next();\n}",
        "output": "Unauthenticated requests stop at the door.",
        "checkpoint": "Why is hiding a delete button not security?"
      }
    ],
    "workedExamples": [
      {
        "title": "Login flow end to end",
        "prompt": "Trace a correct login with sessions.",
        "reasoning": [
          "Client sends email and password over HTTPS.",
          "Server verifies against the stored hash.",
          "Server creates a session and sets an httpOnly cookie."
        ],
        "solution": "POST /login checks the hash, creates a random session id linked to the user, sets it as an httpOnly cookie, and replies 200; later requests are recognised by middleware.",
        "result": "The password was checked once and never stored or resent.",
        "whyItWorks": "Sessions separate proving identity from carrying proof."
      },
      {
        "title": "Spot the mistake: plain password column",
        "prompt": "A users table has a password column holding readable passwords for support convenience. Spot the mistake.",
        "reasoning": [
          "One leak exposes every account instantly.",
          "Users reuse passwords on other sites.",
          "Support never needs the actual password."
        ],
        "solution": "Store salted hashes with bcrypt or argon2, and offer password reset flows instead of ever viewing passwords.",
        "result": "A leak now yields expensive hashes, not usable passwords.",
        "whyItWorks": "Password storage is a solved problem; use the standard solution."
      },
      {
        "title": "Ownership check on bookings",
        "prompt": "GET /bookings/:id must only serve the booking's owner.",
        "reasoning": [
          "Require login first, 401 if absent.",
          "Load the booking, 404 if missing.",
          "Compare owner id with req.user.id, 403 if different."
        ],
        "solution": "After requireLogin middleware, the handler loads the booking and returns res.status(403).json({ error: \"Not your booking\" }) when booking.userId !== req.user.id.",
        "result": "Students see only their own bookings.",
        "whyItWorks": "Authentication plus ownership equals real protection."
      }
    ],
    "guided": [
      {
        "prompt": "Decide session or token for a campus web app and a mobile API, with reasons.",
        "hints": [
          "Browsers handle cookies naturally.",
          "Mobile apps prefer header tokens.",
          "Consider revocation needs."
        ],
        "solution": "Use httpOnly session cookies for the web app, since logout and revocation are easy, and short-lived signed tokens for the mobile API, verified per request.",
        "explanation": "Each client type gets the proof mechanism that fits it."
      }
    ],
    "misconceptions": [
      "Hashing is not encryption; hashes cannot be decrypted back to passwords.",
      "A token's contents are readable; the signature only prevents tampering.",
      "401 means not logged in; 403 means logged in but not allowed."
    ],
    "transfer": "Audit an app you built or use: list its routes, mark which need login, and which need ownership checks. That table is an authorisation design. Implementing it with a vetted library locally, never hand-rolled crypto, is the next project milestone.",
    "recap": [
      "Store salted password hashes, never passwords.",
      "Sessions remember server-side via cookies.",
      "Tokens carry signed proof from the client.",
      "Check permission on every route and record."
    ],
    "practice": [
      {
        "prompt": "What does a salt protect against?",
        "solution": "Precomputed hash tables and identical passwords hashing alike."
      },
      {
        "prompt": "Where does a session id live on the client?",
        "solution": "In an httpOnly cookie sent automatically with requests."
      },
      {
        "prompt": "Why keep token lifetimes short?",
        "solution": "A stolen token works until expiry and is hard to revoke."
      },
      {
        "prompt": "Which status for a missing login?",
        "solution": "401 Unauthorized."
      },
      {
        "prompt": "Name two vetted password hashing choices.",
        "solution": "bcrypt and argon2."
      },
      {
        "prompt": "Why is hand-rolled login crypto dangerous?",
        "solution": "Subtle flaws are invisible until attackers find them; use vetted libraries."
      }
    ]
  },
  "backend-apis-8": {
    "prerequisites": [
      "You understand authentication concepts.",
      "You use Git and know .gitignore."
    ],
    "sections": [
      {
        "heading": "CORS is a browser guardrail",
        "explanation": "Browsers block a page on one origin from reading responses from another unless the server allows it with CORS headers. Your API should allow only your real frontend origins, not every site on the internet. Wildcard access is fine for truly public data, dangerous for anything using cookies or tokens. Remember CORS protects browsers, not your server; non-browser clients ignore it, so authentication still matters.",
        "code": "const cors = require(\"cors\");\napp.use(cors({ origin: \"https://campus.example.edu\" }));",
        "output": "Only the campus site may call this API from a browser.",
        "checkpoint": "Why does CORS not replace authentication?"
      },
      {
        "heading": "Rate limits slow abuse",
        "explanation": "Rate limiting caps how many requests one client may make in a window, such as five login attempts per minute or a hundred API calls per quarter hour. Exceeding it returns 429 Too Many Requests. Limits blunt brute force, scraping and accidental loops from buggy clients. Apply stricter limits to login, signup and password reset than to ordinary reads.",
        "code": "// login route: at most 5 attempts per minute per address\napp.post(\"/login\", loginLimiter, loginHandler);",
        "output": "Guessing passwords becomes too slow to succeed.",
        "checkpoint": "Which routes deserve the strictest limits?"
      },
      {
        "heading": "Secrets live in the environment",
        "explanation": "Database URLs, token signing keys and API keys are secrets. Code reads them from process.env; the values are set on each machine or hosting platform and never committed. A .env file holds them locally and is listed in .gitignore. A secret pushed to GitHub must be treated as compromised forever: rotate it immediately, because history remembers even after deletion.",
        "code": "const port = process.env.PORT || 3000;\nconst databaseUrl = process.env.DATABASE_URL;\nif (!databaseUrl) throw new Error(\"DATABASE_URL is not set\");",
        "output": "Code names the secret; the environment supplies it.",
        "checkpoint": "What must you do if a secret reaches GitHub?"
      },
      {
        "heading": "HTTPS and safe defaults",
        "explanation": "In production, HTTPS encrypts traffic so passwords and tokens cannot be read on the network; hosting platforms usually provide certificates automatically. Pair it with vague error replies, security headers from a library such as helmet, and updated dependencies. Security is layers: no single setting saves a careless app, and no careful app relies on one setting.",
        "code": "const helmet = require(\"helmet\");\napp.use(helmet());",
        "output": "Sensible security headers on every response.",
        "checkpoint": "Why is HTTPS non-negotiable for login pages?"
      }
    ],
    "workedExamples": [
      {
        "title": "Locking CORS to your frontend",
        "prompt": "Your API at api.campus.example.edu serves the site at campus.example.edu. Configure CORS.",
        "reasoning": [
          "Name the exact trusted origin.",
          "Avoid the wildcard for credentialed APIs.",
          "Test from the real site and from elsewhere."
        ],
        "solution": "app.use(cors({ origin: \"https://campus.example.edu\" })) allows the site, while other origins receive no CORS permission in browsers.",
        "result": "Your frontend works; random sites cannot read responses.",
        "whyItWorks": "Precise origins beat permissive defaults."
      },
      {
        "title": "Spot the mistake: secret in the repository",
        "prompt": "A student commits .env with the database password to a public GitHub repo. Spot the mistake and the recovery.",
        "reasoning": [
          "Anyone can read the secret, including automated scanners.",
          "Deleting the file does not remove it from history.",
          "The password must be considered public."
        ],
        "solution": "Rotate the database password immediately, remove .env from the repo, add it to .gitignore, and set the new secret only in the environment.",
        "result": "The leaked password no longer works anywhere.",
        "whyItWorks": "Rotation, not deletion, is the real fix for leaked secrets."
      },
      {
        "title": "Limiting password resets",
        "prompt": "Password reset requests are being abused to spam students. Add protection.",
        "reasoning": [
          "Rate limit reset requests per address and per email.",
          "Reply the same message whether the email exists or not.",
          "Expire reset tokens quickly."
        ],
        "solution": "Apply a strict limiter to POST /password-reset and always reply If that email exists, a reset link is on its way, so attackers learn nothing.",
        "result": "Spam slows and account existence stays private.",
        "whyItWorks": "Uniform replies prevent information leaks."
      }
    ],
    "guided": [
      {
        "prompt": "Your app reads a token secret from code: const secret = \"abc123\". Fix it properly.",
        "hints": [
          "Move the value to the environment.",
          "Fail loudly if it is missing.",
          "Ensure .env is gitignored."
        ],
        "solution": "const secret = process.env.TOKEN_SECRET; if (!secret) throw new Error(\"TOKEN_SECRET is not set\"); with the real value only in local .env and the hosting settings.",
        "explanation": "Code can be shared publicly without sharing the secret."
      }
    ],
    "misconceptions": [
      "CORS is enforced by browsers; it does not authenticate anyone.",
      "Deleting a leaked secret from Git does not un-leak it; rotate it.",
      "Wildcard CORS with credentials is a dangerous combination."
    ],
    "transfer": "Audit one of your projects for the three doors: search the code and history for secrets, list allowed origins, and mark routes needing rate limits. Fix what you find locally. This audit, repeated before every deployment, is professional hygiene.",
    "recap": [
      "Allow only trusted origins through CORS.",
      "Rate limit login and reset routes strictly.",
      "Secrets live in environment variables.",
      "HTTPS and safe headers complete the layers."
    ],
    "practice": [
      {
        "prompt": "Which status means too many requests?",
        "solution": "429 Too Many Requests."
      },
      {
        "prompt": "Why fail at startup when a secret is missing?",
        "solution": "A loud crash beats running insecurely with a default value."
      },
      {
        "prompt": "What file must .gitignore always list?",
        "solution": ".env, and any file holding real secrets."
      },
      {
        "prompt": "Does CORS stop curl or Postman?",
        "solution": "No. Only browsers enforce it, so authentication remains essential."
      },
      {
        "prompt": "First action after a secret leaks to GitHub?",
        "solution": "Rotate the secret immediately, then clean the repository."
      },
      {
        "prompt": "Which library sets security headers in Express?",
        "solution": "helmet."
      }
    ]
  },
  "backend-apis-9": {
    "prerequisites": [
      "You have a working local Express API.",
      "You understand status codes and validation."
    ],
    "sections": [
      {
        "heading": "Tests call routes like clients",
        "explanation": "A test starts your app, or imports it without listening, sends real HTTP requests, and asserts on status and body. Test the happy path and the failure paths: invalid input, missing records, unauthenticated access. Each test should set up its own data so order does not matter. A small suite covering your contract beats a huge suite testing trivia.",
        "code": "test(\"missing hostel returns 404\", async () => {\n  const res = await request(app).get(\"/hostels/999\");\n  expect(res.status).toBe(404);\n});",
        "output": "The failure path is pinned down forever.",
        "checkpoint": "Why test failure paths, not only success?"
      },
      {
        "heading": "Refactor with a safety net",
        "explanation": "Tests earn their keep when you change code: swapping arrays for a database, tightening validation, renaming fields. Run the suite after every change; green means the contract survived. When a bug escapes to production, first write a test that reproduces it, then fix until green, so that exact bug can never silently return. This loop is the professional heartbeat.",
        "code": "npm test",
        "output": "All suites pass, or the failing test names the broken promise.",
        "checkpoint": "What is the first step after a production bug?"
      },
      {
        "heading": "Logs that help at 2am",
        "explanation": "Log each request's method, path, status and duration, plus errors with stack traces server-side. Include a request id to follow one journey across lines. Never log passwords, tokens or full personal data. In production, logs are your only witness; make them structured and searchable rather than cheerful sentences nobody can filter.",
        "code": "console.log(JSON.stringify({ method: req.method, path: req.path, status: res.statusCode }));",
        "output": "One searchable line per request, no secrets.",
        "checkpoint": "Why structure logs as data instead of sentences?"
      },
      {
        "heading": "Deploying without surprises",
        "explanation": "Deployment means a host runs node server.js continuously, restarts it on crashes, serves it over HTTPS and injects environment variables. Your code must read PORT from the environment, keep no essential state in memory, and start cleanly from npm install plus one command. Test the exact start command locally, deploy small, then verify the public URL route by route.",
        "code": "const port = process.env.PORT || 3000;\napp.listen(port, () => console.log(\"Listening on port\", port));",
        "output": "The host chooses the port; your code obeys.",
        "checkpoint": "Why must essential state not live in memory?"
      }
    ],
    "workedExamples": [
      {
        "title": "Three tests for hostels",
        "prompt": "Cover list, invalid create and missing detail.",
        "reasoning": [
          "Arrange a known hostel.",
          "Assert 200 for the list.",
          "Assert 400 and 404 for failures."
        ],
        "solution": "Tests request GET /hostels expecting 200 and an array, POST /hostels with price -5 expecting 400, and GET /hostels/999 expecting 404, each with fresh app state.",
        "result": "The core contract is verified in seconds, every run.",
        "whyItWorks": "Failure-path tests protect users from silent breakage."
      },
      {
        "title": "Spot the mistake: testing only by clicking",
        "prompt": "A student tests by refreshing the browser after each change and ships a broken login. Spot the mistake.",
        "reasoning": [
          "Manual clicking covers few paths and forgets steps.",
          "Login failure paths were never rechecked.",
          "No record exists of what was verified."
        ],
        "solution": "Write automated tests for login success, wrong password and missing fields, and run them before every deploy.",
        "result": "Login behaviour is checked completely, every time.",
        "whyItWorks": "Memory is not a test strategy."
      },
      {
        "title": "Deploy checklist",
        "prompt": "Take campus-api public on a Node host.",
        "reasoning": [
          "Set environment variables, including secrets.",
          "Confirm the start command and PORT handling.",
          "Deploy, then verify each route on the public URL."
        ],
        "solution": "Push to GitHub, connect the host, set DATABASE_URL and TOKEN_SECRET, deploy, and request the public list, detail and error routes to confirm statuses match local behaviour.",
        "result": "The same contract now answers on the internet, over HTTPS.",
        "whyItWorks": "Verification after deploy is part of deploying."
      }
    ],
    "guided": [
      {
        "prompt": "A refactor broke validation and bad prices now save. Use tests to fix it permanently.",
        "hints": [
          "Write a failing test for negative price.",
          "Fix validation until it passes.",
          "Keep the test in the suite."
        ],
        "solution": "Add a test posting price -5 expecting 400; it fails, revealing the bug. Restore the price check, rerun npm test to green, and leave the test guarding the rule.",
        "explanation": "The bug is fixed and cannot silently return."
      }
    ],
    "misconceptions": [
      "Green tests prove checked behaviour, not that untested paths work.",
      "Console logging secrets turns logs into a breach.",
      "Deployment is verified on the public URL, not assumed."
    ],
    "transfer": "Add a test suite to your best local API covering every route's success and main failure, then deploy it to a free or student hosting tier with proper environment variables. Share the public URL and the test output together; that pair signals job-ready backend habits.",
    "recap": [
      "Tests assert statuses and bodies per route.",
      "Failure paths deserve tests as much as success.",
      "Structured logs exclude secrets always.",
      "Hosts inject port and secrets; verify after deploy."
    ],
    "practice": [
      {
        "prompt": "What is a regression?",
        "solution": "Previously working behaviour broken by a later change."
      },
      {
        "prompt": "Why import the app separately from listening?",
        "solution": "Tests can call routes without opening a real port."
      },
      {
        "prompt": "Name three fields for a request log line.",
        "solution": "Method, path and status, ideally with duration and request id."
      },
      {
        "prompt": "Why read PORT from the environment?",
        "solution": "Hosts assign the port; hardcoded ports fail in production."
      },
      {
        "prompt": "First step when a production bug is found?",
        "solution": "Write a test reproducing it, then fix until green."
      },
      {
        "prompt": "What proves a deployment worked?",
        "solution": "Requesting the public routes and matching expected statuses."
      }
    ]
  },
  "backend-apis-10": {
    "prerequisites": [
      "You have completed the earlier backend lessons.",
      "You can run, test and document a local API."
    ],
    "sections": [
      {
        "heading": "Plan the agreement before the code",
        "explanation": "Write the problem in two sentences, name your resources, and draft the route table: method, path, who may call it, success status, failure statuses. Sketch tables and keys beside it. This page is your contract with yourself; building becomes filling in promises. Share the plan with a classmate and let them poke holes before code makes holes expensive.",
        "code": "POST /loans   member only   201 created, 400 invalid, 409 book unavailable\nGET  /books   anyone        200 list",
        "output": "The whole API on one readable page.",
        "checkpoint": "Why plan failure statuses in advance?"
      },
      {
        "heading": "Build in working slices",
        "explanation": "Slice one: read routes over sample data. Slice two: create, update, delete with validation. Slice three: real database storage with parameterised queries. Slice four: authentication and per-record permission. Tests join from slice two onward and grow with each slice. After every slice the API runs and can be shown, so motivation and feedback never wait for a big reveal.",
        "code": "Slice 1 reads, slice 2 writes, slice 3 database, slice 4 auth, tests throughout",
        "output": "Always runnable, always improving.",
        "checkpoint": "Why keep the API runnable after each slice?"
      },
      {
        "heading": "Apply the security defaults",
        "explanation": "Before calling it done, run the checklist: passwords hashed with a vetted library, secrets in environment variables and out of Git, CORS limited to your frontend, rate limits on login and reset, validation and allowlisting on every write, ownership checks on every record, vague 500 replies and secret-free logs. Security is a pass over the whole project, not a feature at the end.",
        "code": "Checklist: hashing, secrets, CORS, limits, validation, ownership, errors, logs",
        "output": "Eight doors checked and closed.",
        "checkpoint": "Which checklist item is easiest to forget under deadline pressure?"
      },
      {
        "heading": "Document and demonstrate",
        "explanation": "The README states the problem, shows the route table, gives exact local setup steps, lists environment variables by name only, and explains design choices and limits honestly. Deploy if possible and link the public URL. Demonstrate to a classmate who follows only the README; every place they stumble is a documentation bug to fix. That demonstration is your final test.",
        "code": "## Run locally\nnpm install\ncp .env.example .env   (fill in your values)\nnpm test\nnode server.js",
        "output": "A stranger can run it without asking you anything.",
        "checkpoint": "Why list environment variables by name only?"
      }
    ],
    "workedExamples": [
      {
        "title": "Scoping a hostel booking API",
        "prompt": "Turn a big idea into a finishable capstone.",
        "reasoning": [
          "Resources: hostels, bookings, users.",
          "Core flow: browse, book, view own bookings.",
          "Cut payments and chat to a later version."
        ],
        "solution": "Build hostels CRUD for admins, booking creation with availability conflict returning 409, member login, and own-bookings listing, with tests for each failure status.",
        "result": "A complete, demonstrable product in a few focused sessions.",
        "whyItWorks": "Scope discipline is what makes finishing possible."
      },
      {
        "title": "Spot the mistake: building everything at once",
        "prompt": "A student codes auth, payments, chat and admin before any route runs end to end. Spot the mistake.",
        "reasoning": [
          "Nothing is demonstrable or testable.",
          "Bugs hide across unfinished layers.",
          "Motivation dies before anything works."
        ],
        "solution": "Return to slices: make reads work, then writes, then storage, then auth, keeping the API runnable and tested at each step.",
        "result": "Progress becomes visible and verifiable every session.",
        "whyItWorks": "Working slices convert effort into evidence."
      },
      {
        "title": "The README demonstration test",
        "prompt": "A classmate follows your README and gets stuck at setup. Respond correctly.",
        "reasoning": [
          "Treat the stumble as a documentation bug.",
          "Fix the README, not the classmate.",
          "Retest with the same steps."
        ],
        "solution": "Add the missing environment variable name and the exact start command to the README, then watch the classmate succeed unaided.",
        "result": "Setup now works for strangers, including future employers.",
        "whyItWorks": "Documentation is part of the product, tested like code."
      }
    ],
    "guided": [
      {
        "prompt": "Draft the route table for a course enrolment API with students and courses.",
        "hints": [
          "Resources: courses, enrolments, users.",
          "Enrolling can conflict when full: 409.",
          "Own enrolments only for students."
        ],
        "solution": "GET /courses anyone 200; POST /enrolments student 201, 400 invalid, 409 course full; GET /enrolments/mine student 200; DELETE /enrolments/:id owner 204, 403 otherwise.",
        "explanation": "Every route names its caller and outcomes before code exists."
      }
    ],
    "misconceptions": [
      "A capstone is judged by completeness and evidence, not size.",
      "Tests written only at the end rarely get written at all.",
      "Honest limits in a README build more trust than grand claims."
    ],
    "transfer": "Finish the capstone, deploy it if you can, pin it on GitHub with its route table and test output, and write a short post explaining one hard bug and its fix. That package, project plus explanation, is what turns coursework into interviews.",
    "recap": [
      "Plan resources, routes and tables first.",
      "Build in runnable, tested slices.",
      "Run the full security checklist before done.",
      "README plus demonstration proves completeness."
    ],
    "practice": [
      {
        "prompt": "What belongs in the one-page plan?",
        "solution": "Problem, resources, route table with statuses, tables and keys, permissions."
      },
      {
        "prompt": "Why three resources done well over ten half-built?",
        "solution": "Finished and tested work teaches more and convinces employers."
      },
      {
        "prompt": "Which status fits booking an unavailable hostel?",
        "solution": "409 Conflict."
      },
      {
        "prompt": "When do tests enter the build?",
        "solution": "From the first write slice, growing with each slice."
      },
      {
        "prompt": "What does the classmate demonstration test?",
        "solution": "Whether the README alone lets a stranger run and use the API."
      },
      {
        "prompt": "Name four items on the security checklist.",
        "solution": "Hashed passwords, secrets in environment, limited CORS, rate limits, validation, ownership checks."
      }
    ]
  }
};
