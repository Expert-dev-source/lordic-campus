import type { AcademicLesson } from "./academic-lessons";
// Authored guided modules. Each follows the corresponding curriculum sequence.
export const CORE_EXPANSION:AcademicLesson[]=[
  {
    "id": "intro-computing-1",
    "courseId": "intro-computing",
    "module": 1,
    "title": "History of computing",
    "outcome": "Explain why computing developed from manual calculation into programmable machines.",
    "minutes": 30,
    "lesson": "Early calculating devices automated arithmetic, but a programmable machine can follow different instructions for different tasks. Electronic digital computers made switching and memory much faster. The stored-program idea places instructions in memory so the processor can fetch them as data; general-purpose computers reuse hardware for many programs. Computing history is not a single inventor or a straight line: mechanical, electromechanical, electronic and theoretical developments overlap.",
    "example": "Compare a fixed four-function calculator with a laptop running a calculator program. The latter can also run a text editor because the instruction sequence can be changed.",
    "task": "Make a timeline of four developments; explain how each changed what a user could compute.",
    "questions": [
      {
        "prompt": "What distinguishes a general-purpose programmable machine from a fixed-purpose calculator?",
        "options": [
          "It can run different instruction sequences",
          "It must be larger",
          "It always uses the internet"
        ],
        "answer": 0,
        "why": "Programmability allows the same underlying machine to perform different tasks."
      }
    ],
    "terms": []
  },
  {
    "id": "intro-computing-2",
    "courseId": "intro-computing",
    "module": 2,
    "title": "Computer generations",
    "outcome": "Compare hardware technologies rather than treating generations as exact universal dates.",
    "minutes": 30,
    "lesson": "Vacuum tubes, transistors, integrated circuits and microprocessors represent major changes in digital hardware. Integrating more components on chips improved size, power use and reliability. Later machines also employ multiple cores and specialised accelerators. The familiar generation labels are a useful teaching shorthand, not precise boundaries for every computer.",
    "example": "A transistor replaces the switching role of a vacuum tube in many circuits. An integrated circuit combines many components on one chip.",
    "task": "Compare tube, transistor and integrated-circuit technologies on size, power, reliability and manufacturing complexity.",
    "questions": [
      {
        "prompt": "What does an integrated circuit integrate?",
        "options": [
          "Several software accounts",
          "Multiple electronic components on a chip",
          "Only batteries"
        ],
        "answer": 1,
        "why": "Integrated circuits package interconnected electronic components."
      }
    ],
    "terms": []
  },
  {
    "id": "intro-computing-3",
    "courseId": "intro-computing",
    "module": 3,
    "title": "Computer hardware",
    "outcome": "Distinguish processing, memory, storage and I/O.",
    "minutes": 30,
    "lesson": "The CPU executes machine instructions; RAM stores active program and data state, usually losing it when power is removed. Storage retains files across shutdowns. Input and output devices communicate with users or other systems. A GPU performs workloads suited to parallel operations. Device speed is a system property rather than one specification.",
    "example": "When opening an editor, its executable is loaded from storage into memory, the CPU executes instructions, and the display presents the resulting interface.",
    "task": "Sketch the components involved in editing and saving a document; label what persists after power loss.",
    "questions": [
      {
        "prompt": "Which component normally holds active program data temporarily?",
        "options": [
          "Keyboard",
          "RAM",
          "SSD only"
        ],
        "answer": 1,
        "why": "Main memory holds working state while programs execute."
      }
    ],
    "terms": []
  },
  {
    "id": "intro-computing-4",
    "courseId": "intro-computing",
    "module": 4,
    "title": "Computer software",
    "outcome": "Separate system software, application software and development tools.",
    "minutes": 30,
    "lesson": "Software is the instructions and associated data used to accomplish tasks. An operating system manages hardware resources and provides services. Applications use those services for user tasks. Compilers, interpreters, editors and debuggers are development tools. These categories describe roles; a single product can contain several roles.",
    "example": "A Python editor is an application, Python's interpreter runs programs, and the OS schedules both processes.",
    "task": "Classify six programs you use and explain the role of each.",
    "questions": [
      {
        "prompt": "Which role does a compiler play?",
        "options": [
          "Translate source into another representation",
          "Provide a display cable",
          "Store electricity"
        ],
        "answer": 0,
        "why": "A compiler translates program representations."
      }
    ],
    "terms": []
  },
  {
    "id": "intro-computing-5",
    "courseId": "intro-computing",
    "module": 5,
    "title": "Input, processing, output and storage",
    "outcome": "Trace information through a computing system.",
    "minutes": 30,
    "lesson": "A program receives input, validates and transforms it, produces output and may store information. Storage is not always necessary. Input may be a sensor reading, file or message rather than a keyboard event. A useful design describes expected inputs, error conditions and outputs before implementation.",
    "example": "Input: scores 60, 80, 100. Processing: sum 240, divide by 3. Output: 80. Storage: write a summary only if requested.",
    "task": "Design the data flow of a temperature converter and specify invalid input behaviour.",
    "questions": [
      {
        "prompt": "Which is an example of processing?",
        "options": [
          "Entering a score",
          "Calculating an average",
          "Displaying the result"
        ],
        "answer": 1,
        "why": "Processing transforms the input into a computed result."
      }
    ],
    "terms": []
  },
  {
    "id": "intro-computing-6",
    "courseId": "intro-computing",
    "module": 6,
    "title": "Operating systems and applications",
    "outcome": "Describe the boundary between applications and system services.",
    "minutes": 30,
    "lesson": "Applications request services such as files, networking, timers and memory through operating-system interfaces. The OS coordinates shared resources and enforces permissions. An application should not assume it can access every file or device. A driver helps the OS communicate with a hardware device.",
    "example": "A browser asks the OS to open a network connection. The OS and networking hardware coordinate sending and receiving data.",
    "task": "Identify three OS services used by a browser; explain why permission errors should be handled.",
    "questions": [
      {
        "prompt": "Why do applications request access through OS interfaces?",
        "options": [
          "To avoid all errors",
          "To make hardware unnecessary",
          "To access resources through controlled abstractions"
        ],
        "answer": 2,
        "why": "The operating system mediates access and resource management."
      }
    ],
    "terms": []
  },
  {
    "id": "intro-computing-7",
    "courseId": "intro-computing",
    "module": 7,
    "title": "Data representation",
    "outcome": "Explain how the same bits can have different meanings.",
    "minutes": 30,
    "lesson": "Bits represent two distinguishable states. Eight bits make a byte. The meaning of a sequence depends on its interpretation: a number, encoded character, colour or instruction. Unicode assigns code points to characters; UTF-8 encodes code points into varying numbers of bytes. Do not confuse characters with bytes.",
    "example": "01000001 is decimal 65 as an unsigned binary integer and represents A under ASCII-compatible UTF-8.",
    "task": "Convert three small integers to binary and compare character count with UTF-8 byte count for A and é.",
    "questions": [
      {
        "prompt": "Why does a bit pattern not uniquely determine its meaning?",
        "options": [
          "Interpretation depends on the data format",
          "Bits have no values",
          "Every bit pattern is text"
        ],
        "answer": 0,
        "why": "A representation needs an agreed format to convey meaning."
      }
    ],
    "terms": []
  },
  {
    "id": "intro-computing-8",
    "courseId": "intro-computing",
    "module": 8,
    "title": "Binary and hexadecimal",
    "outcome": "Convert positional representations without confusing numeric value with notation.",
    "minutes": 30,
    "lesson": "In base two, each position has weight 2 to a power. Hexadecimal uses sixteen digits 0–9 and A–F; one hex digit corresponds to four binary bits. Leading zeros do not change an unsigned value. Signed encodings such as two's complement require a defined width.",
    "example": "101101₂ = 32+8+4+1 = 45₁₀. Group as 0010 1101 to get 2D₁₆.",
    "task": "Convert 27, 64 and 255 to binary and hexadecimal; verify by expanding positional weights.",
    "questions": [
      {
        "prompt": "What is hexadecimal 2F in decimal?",
        "options": [
          "25",
          "47",
          "32"
        ],
        "answer": 1,
        "why": "2×16+15=47."
      }
    ],
    "terms": []
  },
  {
    "id": "intro-computing-9",
    "courseId": "intro-computing",
    "module": 9,
    "title": "Internet fundamentals",
    "outcome": "Distinguish the internet, Web, DNS and HTTP.",
    "minutes": 30,
    "lesson": "The internet interconnects networks using agreed protocols. The Web is one service using that infrastructure. DNS resolves names to records such as IP addresses. HTTP describes requests and responses; HTTPS uses TLS to protect a connection against common interception and tampering risks. An address resolution is not the same as a successful application request.",
    "example": "A browser resolves a hostname, connects securely, requests a page, receives a status code and renders its response.",
    "task": "Draw a request path from entering a URL through DNS, connection, HTTP and rendering; identify where each step can fail.",
    "questions": [
      {
        "prompt": "Which protocol family is used to resolve domain names?",
        "options": [
          "CSS",
          "SQL",
          "DNS"
        ],
        "answer": 2,
        "why": "DNS resolves names to resource records."
      }
    ],
    "terms": []
  },
  {
    "id": "intro-computing-10",
    "courseId": "intro-computing",
    "module": 10,
    "title": "Computing disciplines and careers",
    "outcome": "Compare computing disciplines by their typical problems.",
    "minutes": 30,
    "lesson": "Computer science investigates computation and algorithms. Software engineering applies systematic design, testing and maintenance to software systems. Information systems focuses on organisational information and processes. Computer engineering connects computing hardware and software. These disciplines overlap; job titles and university programmes vary.",
    "example": "Building a reliable registration platform involves algorithms, software architecture, user workflows and infrastructure. Different specialists may contribute.",
    "task": "Choose a role and map its expected skills to three Campus modules and one practical project.",
    "questions": [
      {
        "prompt": "Which activity is central to software engineering?",
        "options": [
          "Designing, testing and maintaining a reliable application",
          "Only operating a keyboard",
          "Only soldering circuits"
        ],
        "answer": 0,
        "why": "Software engineering addresses the software lifecycle."
      }
    ],
    "terms": []
  },
  {
    "id": "intro-computing-11",
    "courseId": "intro-computing",
    "module": 11,
    "title": "Computing ethics",
    "outcome": "Apply professional responsibility and data minimisation.",
    "minutes": 30,
    "lesson": "Engineers consider foreseeable harm, privacy, accessibility, reliability and honesty. Obtain permission before accessing someone else's systems or data. Collect only information needed for a legitimate purpose, use reasonable protection and report defects through appropriate channels. A technically possible action is not necessarily an acceptable action.",
    "example": "A student app needs attendance counts, not every student's private messages. Using synthetic records in tests reduces disclosure risk.",
    "task": "Write an ethical risk register for a course portal: data collected, affected people, risks and safeguards.",
    "questions": [
      {
        "prompt": "What is data minimisation?",
        "options": [
          "Collect everything in case it becomes useful",
          "Collect only what is needed for the defined purpose",
          "Delete every database immediately"
        ],
        "answer": 1,
        "why": "Minimising collection reduces unnecessary exposure."
      }
    ],
    "terms": []
  },
  {
    "id": "intro-computing-12",
    "courseId": "intro-computing",
    "module": 12,
    "title": "Computer laboratory",
    "outcome": "Practise file organisation, reproducible work and safe backups.",
    "minutes": 30,
    "lesson": "Organise source code and supporting files in a named project folder. Distinguish file extensions, paths and working directories. Keep a reproducible README, make backups, and avoid storing secrets in source files. On a phone, the Campus IDE can replace some desktop file operations for beginner web projects, but it is not a full operating system.",
    "example": "A web project contains index.html, style.css and script.js. The README describes how to open it and test its interactive button.",
    "task": "Create a Campus Code project, modify all three files, run it, test the button and export the working HTML file.",
    "questions": [
      {
        "prompt": "What should a reproducible project include?",
        "options": [
          "Only screenshots",
          "A hidden password",
          "Source and clear instructions for running and testing"
        ],
        "answer": 2,
        "why": "Reproducible setup helps another person verify behaviour."
      }
    ],
    "terms": []
  },
  {
    "id": "web-db-1",
    "courseId": "web-db",
    "module": 1,
    "title": "Semantic HTML",
    "outcome": "Create meaningful HTML documents and accessible structure.",
    "minutes": 30,
    "lesson": "HTML describes content and relationships. Headings form a useful hierarchy, landmarks such as main and nav communicate regions, buttons perform actions and links navigate. Native elements provide behaviour and accessibility that custom div controls must recreate. IDs must be unique within a document. Separate structure from CSS presentation.",
    "example": "<main><h1>Course catalogue</h1><article><h2>Python</h2><p>Learn functions.</p><button type=\"button\">Enroll</button></article></main>",
    "task": "Build a course page in Campus Code with navigation, a main heading, two course articles and correctly labelled controls.",
    "questions": [
      {
        "prompt": "Which element is appropriate for an action that does not navigate?",
        "options": [
          "button",
          "a with a fake href",
          "Unlabelled div"
        ],
        "answer": 0,
        "why": "Native buttons support activation and keyboard interaction."
      }
    ],
    "terms": []
  },
  {
    "id": "web-db-2",
    "courseId": "web-db",
    "module": 2,
    "title": "CSS layout and responsiveness",
    "outcome": "Apply the cascade, box model and responsive layouts.",
    "minutes": 30,
    "lesson": "The cascade chooses a declaration using origin, importance, specificity and order. A box has content, padding, border and margin; border-box includes padding and border within declared dimensions. Flexbox arranges items along one axis and Grid handles two-dimensional layout. Use flexible widths, minimum constraints and media queries rather than assuming a desktop viewport.",
    "example": "* { box-sizing: border-box; }\n.cards { display: grid; grid-template-columns: repeat(auto-fit, minmax(min(100%, 220px), 1fr)); gap: 12px; }",
    "task": "Style course cards; test at 375px, 768px and desktop widths in Campus Code. Check for clipped text and keyboard focus.",
    "questions": [
      {
        "prompt": "Why set a flexible grid instead of three fixed 400px columns?",
        "options": [
          "It removes the cascade",
          "It allows narrower screens to fit content without forced overflow",
          "It prevents all layout bugs"
        ],
        "answer": 1,
        "why": "Responsive tracks adapt to available width."
      }
    ],
    "terms": []
  },
  {
    "id": "web-db-3",
    "courseId": "web-db",
    "module": 3,
    "title": "JavaScript and DOM events",
    "outcome": "Connect state, events and visible UI updates.",
    "minutes": 30,
    "lesson": "JavaScript executes logic; the DOM represents document elements. Use querySelector to find a matching element and addEventListener to react to events. Maintain state separately and update the DOM from state. Check for absent elements. Prefer textContent for plain text from users rather than interpreting it as HTML.",
    "example": "const button = document.querySelector('#counter');\nlet count = 0;\nbutton?.addEventListener('click', () => { button.textContent = String(++count); });",
    "task": "Build an increment/decrement counter with a reset button and a lower bound of zero. Check all buttons in the IDE preview.",
    "questions": [
      {
        "prompt": "Which property displays untrusted plain text without parsing it as HTML?",
        "options": [
          "innerHTML",
          "outerHTML",
          "textContent"
        ],
        "answer": 2,
        "why": "textContent inserts text rather than markup."
      }
    ],
    "terms": []
  },
  {
    "id": "web-db-4",
    "courseId": "web-db",
    "module": 4,
    "title": "HTTP",
    "outcome": "Read request and response contracts and status codes.",
    "minutes": 30,
    "lesson": "HTTP methods express intent: GET retrieves a representation, POST commonly submits an operation, PUT replaces a resource representation and DELETE requests removal. Status codes describe outcomes, e.g. 200 success, 201 created, 400 bad request, 401 missing or invalid authentication, 403 forbidden and 500 server failure. A successful network connection does not imply an HTTP success response.",
    "example": "GET /courses/42 → 200 with JSON if present; a missing course can return 404. POST /courses with invalid title can return 400.",
    "task": "Write a request/response contract for listing, creating and retrieving a task, including validation failures.",
    "questions": [
      {
        "prompt": "What should a client check after a successful fetch connection?",
        "options": [
          "The response status and expected body",
          "Only the browser width",
          "Only the request URL"
        ],
        "answer": 0,
        "why": "A completed transport can return an HTTP error status."
      }
    ],
    "terms": []
  },
  {
    "id": "web-db-5",
    "courseId": "web-db",
    "module": 5,
    "title": "Browser and server",
    "outcome": "Distinguish client execution, trusted validation and database access.",
    "minutes": 30,
    "lesson": "The browser renders UI and sends requests. The server implements business rules, verifies authentication and authorisation, and interacts with persistent data. A database provides structured storage and constraints. Client validation improves feedback but cannot enforce trusted policies because clients can send modified requests. Keep privileged credentials server-side.",
    "example": "A course enrolment button can hide itself when a class is full, but the server must enforce capacity when processing enrolment requests.",
    "task": "Draw a browser → API → database diagram for a course portal and identify where each rule must be checked.",
    "questions": [
      {
        "prompt": "Where must a private record ownership check happen?",
        "options": [
          "In CSS",
          "At a trusted server or database boundary",
          "Only in a hidden button"
        ],
        "answer": 1,
        "why": "Client presentation is not an access-control boundary."
      }
    ],
    "terms": []
  },
  {
    "id": "web-db-6",
    "courseId": "web-db",
    "module": 6,
    "title": "Forms and validation",
    "outcome": "Build forms with labels and trustworthy validation rules.",
    "minutes": 30,
    "lesson": "Each input needs a meaningful label; native input types and constraints can provide immediate feedback. Validation must also happen on the server for submitted data. Check length, type, range and business rules; distinguish syntactic validity from a legitimate record. Errors should identify the affected field and preserve valid input where possible.",
    "example": "<label for=\"score\">Score</label><input id=\"score\" type=\"number\" min=\"0\" max=\"100\" required>",
    "task": "Build a local-only score form in Campus Code. Reject empty, fractional and out-of-range scores; display helpful error text.",
    "questions": [
      {
        "prompt": "Why must submitted values be checked again on the server?",
        "options": [
          "HTML validation cannot be bypassed",
          "It only changes colour",
          "Clients can construct requests without using the form"
        ],
        "answer": 2,
        "why": "Server-side validation enforces rules independently of the browser."
      }
    ],
    "terms": []
  },
  {
    "id": "web-db-7",
    "courseId": "web-db",
    "module": 7,
    "title": "APIs",
    "outcome": "Specify predictable machine-readable interface contracts.",
    "minutes": 30,
    "lesson": "An API defines how systems communicate. A REST-style JSON endpoint exposes resource operations through HTTP. Document request fields, response shape, errors, authentication and pagination. Treat external JSON as untrusted until validated. Use backward-compatible evolution when clients depend on a contract.",
    "example": "GET /api/courses?limit=20 returns {items:[...],nextCursor:null}. A client validates that items is an array before rendering.",
    "task": "Design the JSON schema and three response examples for a course-list API, including an error.",
    "questions": [
      {
        "prompt": "What must a client do before trusting JSON from an external service?",
        "options": [
          "Validate the expected shape",
          "Assume types are enforced by JavaScript",
          "Convert the URL to uppercase"
        ],
        "answer": 0,
        "why": "Runtime data can violate a declared or expected contract."
      }
    ],
    "terms": []
  },
  {
    "id": "web-db-8",
    "courseId": "web-db",
    "module": 8,
    "title": "Client-server applications",
    "outcome": "Model loading, success, empty, error and retry states.",
    "minutes": 30,
    "lesson": "An asynchronous UI must handle delayed and failed operations. Represent loading explicitly and prevent duplicate submissions. A retry is safe only when the operation's semantics support it or a server idempotency mechanism exists. Show an empty state separately from an error. Do not expose private errors or secrets to users.",
    "example": "A task list can be loading, loaded with items, loaded empty or failed. A disabled Save button during an in-flight submission prevents accidental duplicate clicks but does not replace server safeguards.",
    "task": "Build a simulated task-list UI with a delayed promise and success/error modes. Include a retry and a labelled loading state.",
    "questions": [
      {
        "prompt": "What is an empty state?",
        "options": [
          "An HTTP connection failure",
          "A successful response with no matching items",
          "A hidden login token"
        ],
        "answer": 1,
        "why": "No records can be a valid successful result."
      }
    ],
    "terms": []
  },
  {
    "id": "web-db-9",
    "courseId": "web-db",
    "module": 9,
    "title": "Data and information",
    "outcome": "Transform raw records into useful summaries.",
    "minutes": 30,
    "lesson": "Data are represented observations or facts. Information emerges when data are interpreted in context. Define types, units, valid ranges and missing-value semantics. Aggregate values only when the measurements are comparable. A dashboard should explain what its metrics count and exclude.",
    "example": "Recorded quiz scores [60, 80, null] represent two observed scores and one missing value. Their observed mean is 70, not 46.67 unless missing scores deliberately count as zero.",
    "task": "Define a dataset and calculate completion rate and observed mean separately; explain the denominator for each.",
    "questions": [
      {
        "prompt": "What should a missing score mean?",
        "options": [
          "Always zero",
          "Always full credit",
          "An explicitly defined missing-value state"
        ],
        "answer": 2,
        "why": "Missing and measured zero are different unless a stated policy equates them."
      }
    ],
    "terms": []
  },
  {
    "id": "web-db-10",
    "courseId": "web-db",
    "module": 10,
    "title": "Relational databases",
    "outcome": "Describe relations, rows, attributes and constraints.",
    "minutes": 30,
    "lesson": "A relational database represents entities and relationships in tables. A schema defines attributes and constraints. Keys identify rows; foreign keys enforce references. SQL describes desired results rather than requiring a specific traversal. Transactions help preserve valid state when operations succeed or fail together.",
    "example": "students(id,name) and enrolments(student_id,course_id) avoid repeatedly storing a student's name in every enrolment record.",
    "task": "Open the SQL lab, inspect the three tables and explain how a student relates to courses.",
    "questions": [
      {
        "prompt": "What identifies a row in a well-designed table?",
        "options": [
          "A key",
          "Its display position",
          "A colour"
        ],
        "answer": 0,
        "why": "Keys provide stable row identity."
      }
    ],
    "terms": []
  },
  {
    "id": "web-db-11",
    "courseId": "web-db",
    "module": 11,
    "title": "Tables and relationships",
    "outcome": "Model one-to-many and many-to-many relationships.",
    "minutes": 30,
    "lesson": "A one-to-many relationship can use a foreign key on the many side. A many-to-many relationship commonly uses a junction table with foreign keys to both entities and a uniqueness constraint on the pair. Optional relationships require deliberate null and deletion behaviour.",
    "example": "students(id), courses(id), enrolments(student_id,course_id) with PRIMARY KEY(student_id,course_id) model many students taking many courses.",
    "task": "Sketch an entity relationship diagram for customers and orders, then for orders and products.",
    "questions": [
      {
        "prompt": "What represents a many-to-many student/course relationship?",
        "options": [
          "A single comma-separated string",
          "A junction table",
          "The students' names alone"
        ],
        "answer": 1,
        "why": "A junction table stores one row per relationship."
      }
    ],
    "terms": []
  },
  {
    "id": "web-db-12",
    "courseId": "web-db",
    "module": 12,
    "title": "Primary and foreign keys",
    "outcome": "Enforce identity and referential integrity.",
    "minutes": 30,
    "lesson": "A primary key uniquely identifies a row and cannot be null. A foreign key references a candidate key in another or the same table; nullable references can represent optional relationships. Decide how deletions are handled—restrict, cascade or set null—according to business rules. Enforce uniqueness in the database rather than only checking in an application.",
    "example": "CREATE TABLE enrolments(student_id INTEGER REFERENCES students(id), course_id INTEGER REFERENCES courses(id), PRIMARY KEY(student_id,course_id));",
    "task": "Write a schema for a library loan; decide whether deleting a book with active loans should be restricted.",
    "questions": [
      {
        "prompt": "Which constraint prevents two identical enrolment pairs?",
        "options": [
          "ORDER BY",
          "A comment",
          "A composite primary key or unique constraint"
        ],
        "answer": 2,
        "why": "Uniqueness of the pair prevents duplicate relationships."
      }
    ],
    "terms": []
  },
  {
    "id": "web-db-13",
    "courseId": "web-db",
    "module": 13,
    "title": "Introductory SQL",
    "outcome": "Write deterministic selection, filtering and join queries.",
    "minutes": 30,
    "lesson": "SELECT chooses output columns; FROM identifies input tables; WHERE filters rows; ORDER BY determines output order. JOIN combines related rows through a predicate. NULL requires IS NULL or IS NOT NULL rather than = NULL. Use parameterised queries in application code to separate values from SQL syntax.",
    "example": "SELECT s.name,e.score FROM students s JOIN enrolments e ON s.id=e.student_id WHERE e.score>=50 ORDER BY s.name,s.id;",
    "task": "Complete SELECT, filtering and join tasks in the SQL lab. Explain what changes when a matching row is missing.",
    "questions": [
      {
        "prompt": "Which expression checks missing scores?",
        "options": [
          "score IS NULL",
          "score = NULL",
          "score = 0"
        ],
        "answer": 0,
        "why": "IS NULL tests missing values explicitly."
      }
    ],
    "terms": []
  },
  {
    "id": "web-db-14",
    "courseId": "web-db",
    "module": 14,
    "title": "Database modelling capstone",
    "outcome": "Convert requirements into a consistent schema and tested application contract.",
    "minutes": 30,
    "lesson": "Begin with the business entities, attributes, cardinalities, invariants and access rules. Normalise facts to reduce update anomalies; use deliberate denormalisation only for demonstrated needs. Specify queries, expected results and concurrent update cases. Test database constraints as well as UI behaviour.",
    "example": "A course portal requires students, courses and enrolments; capacity and duplicate registration rules; private progress; a public catalogue; and reports that include empty courses.",
    "task": "Design a small course portal with three tables, keys, five SQL queries, an API contract and an accessible frontend prototype. Use synthetic records.",
    "questions": [
      {
        "prompt": "What is strongest evidence of a correct data model?",
        "options": [
          "An attractive diagram only",
          "Constraints and tests showing that required rules hold",
          "A large number of tables"
        ],
        "answer": 1,
        "why": "Constraints and tests demonstrate the model's required behaviour."
      }
    ],
    "terms": []
  },
  {
    "id": "testing-qa-1",
    "courseId": "testing-qa",
    "module": 1,
    "title": "Testing principles",
    "outcome": "Distinguish verification, validation and limitations of tests.",
    "minutes": 30,
    "lesson": "Testing evaluates behaviour against expectations and helps reveal defects. Verification asks whether implementation meets specified requirements; validation asks whether those requirements meet the intended need. A passing test suite is evidence for tested cases, not proof of absence of defects. Prioritise by likelihood, impact and uncertainty.",
    "example": "A grading calculator may pass arithmetic tests but still fail students if its grading policy is wrong. Verify arithmetic and validate the policy with users.",
    "task": "Write a risk-based test objective for a course registration application.",
    "questions": [
      {
        "prompt": "What does a passing test suite establish?",
        "options": [
          "Evidence for tested behaviour, not absence of all defects",
          "That no future bugs are possible",
          "That every requirement was correct"
        ],
        "answer": 0,
        "why": "Tests sample behaviour under defined conditions."
      }
    ],
    "terms": []
  },
  {
    "id": "testing-qa-2",
    "courseId": "testing-qa",
    "module": 2,
    "title": "Test planning",
    "outcome": "Define scope, risks, environments and exit criteria.",
    "minutes": 30,
    "lesson": "A test plan describes what to test, what is excluded, roles, data, environments, schedule, risks and completion criteria. Use representative synthetic data and reproducible environments. Define release-blocking defects and required checks before testing starts, rather than interpreting results after the fact.",
    "example": "For a course portal, release gates might include successful login, ownership isolation, registration at capacity, mobile navigation and restore from backup.",
    "task": "Draft a one-page test plan with risks, environments, test data and explicit release gates.",
    "questions": [
      {
        "prompt": "Which is an actionable exit criterion?",
        "options": [
          "The team feels ready",
          "All critical ownership and registration cases pass with no unresolved critical defects",
          "The UI looks modern"
        ],
        "answer": 1,
        "why": "An exit criterion is observable and measurable."
      }
    ],
    "terms": []
  },
  {
    "id": "testing-qa-3",
    "courseId": "testing-qa",
    "module": 3,
    "title": "Unit testing",
    "outcome": "Test a small behaviour with controlled dependencies.",
    "minutes": 30,
    "lesson": "A unit test isolates a function or cohesive component. Arrange input, act by invoking behaviour, and assert an expected result. Include meaningful boundary and invalid cases; avoid testing incidental implementation details when a stable public contract exists. Deterministic tests should not depend on real clocks or uncontrolled networks.",
    "example": "def test_average():\n    assert average([60, 80]) == 70\n# Add an explicit empty-list case based on the contract.",
    "task": "Write tests for a function returning a letter grade. Cover every boundary and invalid input.",
    "questions": [
      {
        "prompt": "What is the assertion's purpose?",
        "options": [
          "Install a framework",
          "Change the function's source",
          "Compare observed behaviour to a specified expectation"
        ],
        "answer": 2,
        "why": "An assertion detects deviation from the expected result."
      }
    ],
    "terms": []
  },
  {
    "id": "testing-qa-4",
    "courseId": "testing-qa",
    "module": 4,
    "title": "Integration testing",
    "outcome": "Verify collaboration between real components.",
    "minutes": 30,
    "lesson": "Integration tests exercise interfaces between components, such as an API and database, a parser and serializer, or an authentication service and permission check. Prefer disposable test data and isolate test state. Confirm not only successful responses but also constraints, failure paths and transaction behaviour.",
    "example": "Create two synthetic users and test that one can update their own workspace but cannot read or modify the other's.",
    "task": "Design integration cases for registration, duplicate enrolment, capacity and unauthorised access.",
    "questions": [
      {
        "prompt": "Which is an integration test?",
        "options": [
          "Verify API persistence against a real test database",
          "Only check arithmetic in one pure function",
          "Review a heading font"
        ],
        "answer": 0,
        "why": "It exercises the boundary between API and database."
      }
    ],
    "terms": []
  },
  {
    "id": "testing-qa-5",
    "courseId": "testing-qa",
    "module": 5,
    "title": "System testing",
    "outcome": "Exercise a complete system in a representative environment.",
    "minutes": 30,
    "lesson": "System testing checks the integrated product against its functional and quality requirements. Include user journeys, configuration, network errors, data migration and device differences. Run against a production-like build with test accounts and never load-test production without permission.",
    "example": "A student registers, confirms email, signs in, saves progress, signs out, signs in on another device and restores a backup.",
    "task": "Describe an end-to-end system test for the full student workflow and its cleanup procedure.",
    "questions": [
      {
        "prompt": "What distinguishes system testing from unit testing?",
        "options": [
          "It never uses assertions",
          "It exercises integrated product behaviour",
          "It must use production student data"
        ],
        "answer": 1,
        "why": "System testing verifies the whole product and environment."
      }
    ],
    "terms": []
  },
  {
    "id": "testing-qa-6",
    "courseId": "testing-qa",
    "module": 6,
    "title": "Acceptance testing",
    "outcome": "Translate stakeholder expectations into observable scenarios.",
    "minutes": 30,
    "lesson": "Acceptance tests show whether a delivered feature meets a stakeholder's agreed criteria. Write scenarios in terms of outcomes, not specific internal implementation. Include non-happy paths where they matter. Obtain stakeholder review and record any limitation or rejected criterion.",
    "example": "Given an authenticated student with a saved draft, when they reopen their own workspace, then the draft appears unchanged; another student must not see it.",
    "task": "Write four acceptance scenarios for a code editor covering creation, editing, preview and privacy.",
    "questions": [
      {
        "prompt": "Which is strongest acceptance evidence?",
        "options": [
          "A developer says the feature is finished",
          "The code compiles",
          "Observed behaviour matches agreed user outcomes"
        ],
        "answer": 2,
        "why": "Acceptance focuses on agreed outcomes."
      }
    ],
    "terms": []
  },
  {
    "id": "testing-qa-7",
    "courseId": "testing-qa",
    "module": 7,
    "title": "Test case design",
    "outcome": "Derive cases from contracts and risk.",
    "minutes": 30,
    "lesson": "A test case states preconditions, input, actions and expected result. Use decision tables for combinations of conditions and state transitions for workflows. Include negative tests that verify rejection. Each test should have a clear reason to exist; avoid duplicating identical evidence.",
    "example": "A registration rule depends on authenticated user, capacity and existing enrolment. A decision table maps combinations to accept, reject or sign-in required.",
    "task": "Construct a decision table for a registration form and derive cases for allowed and forbidden combinations.",
    "questions": [
      {
        "prompt": "Which item must a test case include?",
        "options": [
          "An expected result",
          "A marketing slogan",
          "A random colour"
        ],
        "answer": 0,
        "why": "Expected behaviour makes outcomes assessable."
      }
    ],
    "terms": []
  },
  {
    "id": "testing-qa-8",
    "courseId": "testing-qa",
    "module": 8,
    "title": "Boundary-value analysis",
    "outcome": "Test around points where behaviour changes.",
    "minutes": 30,
    "lesson": "Defects often occur at boundaries because of off-by-one comparisons. For an integer range [0,100], include -1,0,1,99,100,101 and representative interior values. For strings, test minimum and maximum lengths, just outside each limit, and empty input. Distinguish inclusive and exclusive conditions.",
    "example": "A capacity of 30 accepts registration while count < 30. Test 29 and 30, including simultaneous attempts in integration tests.",
    "task": "Derive test values for age 18–65 inclusive and a password length 10–128 characters.",
    "questions": [
      {
        "prompt": "Which values directly exercise an inclusive upper boundary of 100?",
        "options": [
          "25 and 50",
          "99, 100 and 101",
          "Only 1000"
        ],
        "answer": 1,
        "why": "Adjacent values check both acceptance and rejection around the boundary."
      }
    ],
    "terms": []
  },
  {
    "id": "testing-qa-9",
    "courseId": "testing-qa",
    "module": 9,
    "title": "Equivalence partitioning",
    "outcome": "Choose representative values from behavioural classes.",
    "minutes": 30,
    "lesson": "Equivalence partitioning groups inputs expected to receive the same treatment. Test representatives of valid and invalid classes rather than every possible input; boundary analysis complements it. Partitions are based on the specified rules, not arbitrary input groups.",
    "example": "For a numeric score parser: valid integer 0–100, negative, over 100, non-integer, missing and non-numeric are useful behavioural classes.",
    "task": "Partition inputs for a course-code field with a stated format. Choose a representative and expected result for every class.",
    "questions": [
      {
        "prompt": "What makes an equivalence partition useful?",
        "options": [
          "All members share identical spelling",
          "It has exactly ten values",
          "Members are expected to follow the same specified behaviour"
        ],
        "answer": 2,
        "why": "A partition groups inputs by expected treatment."
      }
    ],
    "terms": []
  },
  {
    "id": "testing-qa-10",
    "courseId": "testing-qa",
    "module": 10,
    "title": "Regression testing",
    "outcome": "Protect existing behaviour after change.",
    "minutes": 30,
    "lesson": "Regression testing reruns relevant checks after modifications to detect unintended effects. When fixing a bug, write a failing reproducer before or alongside the fix and verify it passes afterward. Maintain a reliable suite and remove obsolete assertions only when requirements deliberately change.",
    "example": "A fix to cloud restore should include tests preserving guest data, old exports and conflict handling, not merely the repaired path.",
    "task": "Choose a known issue in your own project, reproduce it with a test, fix it and run the related tests.",
    "questions": [
      {
        "prompt": "What is a regression?",
        "options": [
          "Previously working behaviour breaks after change",
          "A new feature is requested",
          "Every failed experiment"
        ],
        "answer": 0,
        "why": "Regression means an unintended loss of existing behaviour."
      }
    ],
    "terms": []
  },
  {
    "id": "testing-qa-11",
    "courseId": "testing-qa",
    "module": 11,
    "title": "Test automation",
    "outcome": "Build reliable automated checks at suitable levels.",
    "minutes": 30,
    "lesson": "Automation provides repeatable execution and rapid feedback. Use fast unit tests for rules, integration tests for boundaries and selected browser tests for important user journeys. Flaky tests need root-cause investigation rather than endless retries. Keep secrets out of logs and use deterministic fixtures.",
    "example": "A CI job installs locked dependencies, runs type checks and tests, builds the app, then runs route and browser smoke tests.",
    "task": "Design a CI pipeline for a small web project and explain why each stage gates the next.",
    "questions": [
      {
        "prompt": "Why prefer a locked dependency install in CI?",
        "options": [
          "It guarantees zero bugs",
          "It improves reproducibility between runs",
          "It disables security checks"
        ],
        "answer": 1,
        "why": "Locked versions reduce unexpected dependency variation."
      }
    ],
    "terms": []
  },
  {
    "id": "testing-qa-12",
    "courseId": "testing-qa",
    "module": 12,
    "title": "Defect management",
    "outcome": "Record reproducible defects and prioritise impact.",
    "minutes": 30,
    "lesson": "A useful defect report contains environment, version, preconditions, steps, expected and actual behaviour, evidence and severity. Priority describes scheduling importance; severity describes impact. Avoid including credentials or real private records in screenshots/logs. Verify fixes and link regression tests.",
    "example": "On a 375px viewport, opening the menu causes horizontal scroll; expected navigation fits; actual page width exceeds viewport by 80px. Record browser, route and reproduction.",
    "task": "File a defect report for a synthetic issue with clear steps and an acceptance condition for closure.",
    "questions": [
      {
        "prompt": "What is necessary to make a defect actionable?",
        "options": [
          "A personal accusation",
          "Only a severity label",
          "Reproducible steps and expected versus actual results"
        ],
        "answer": 2,
        "why": "Reproduction allows another engineer to investigate and verify a fix."
      }
    ],
    "terms": []
  },
  {
    "id": "testing-qa-13",
    "courseId": "testing-qa",
    "module": 13,
    "title": "Quality attributes",
    "outcome": "Measure reliability, usability, security and performance separately.",
    "minutes": 30,
    "lesson": "Functional correctness is only one quality dimension. Reliability concerns successful operation over time; usability concerns accomplishing tasks; performance measures resource/time behaviour under stated conditions; security protects assets against threats. Define testable targets, environments and data. Never infer scalability from a single fast local request.",
    "example": "Measure response latency percentiles at a stated workload, check keyboard navigation and run authorisation tests separately.",
    "task": "Write measurable quality goals for a course platform with assumptions, metrics and acceptance checks.",
    "questions": [
      {
        "prompt": "What makes a performance target meaningful?",
        "options": [
          "A stated workload, metric and threshold",
          "Only 'fast'",
          "The number of source files"
        ],
        "answer": 0,
        "why": "Measured conditions are necessary to interpret performance evidence."
      }
    ],
    "terms": []
  },
  {
    "id": "testing-qa-14",
    "courseId": "testing-qa",
    "module": 14,
    "title": "Testing report capstone",
    "outcome": "Communicate evidence, coverage, defects and residual risk.",
    "minutes": 30,
    "lesson": "A quality report identifies build version, test scope, environment, cases executed, pass/fail results and unresolved defects. Separate tests not run from failures and passes. Describe residual risk and a reasoned release recommendation. Do not declare production readiness based only on isolated unit tests.",
    "example": "Report: 24 unit tests passed; three browser journeys not run due to environment; release blocked pending authentication and mobile verification.",
    "task": "Test a Campus Code project or another authorised application. Produce a report with evidence, defects, untested areas and go/no-go recommendation.",
    "questions": [
      {
        "prompt": "What should a report say about a test that could not be run?",
        "options": [
          "Mark it passed",
          "Label it unverified and explain the limitation",
          "Remove it from the report"
        ],
        "answer": 1,
        "why": "Unexecuted tests provide no passing evidence."
      }
    ],
    "terms": []
  }
];
