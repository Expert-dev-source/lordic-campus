import type { AcademicLesson } from "./academic-lessons";
export const PROFESSIONAL_EXPANSION:AcademicLesson[]=[
  {
    "id": "problem-solving-1",
    "courseId": "problem-solving",
    "module": 1,
    "title": "Problem definition",
    "outcome": "Apply problem definition to an engineering problem and explain the result.",
    "minutes": 30,
    "lesson": "A useful problem statement identifies the user, desired outcome, constraints and what is outside scope. Do not confuse a proposed implementation with the problem.",
    "example": "A student wants to know whether a score is passing. Define allowed scores and the pass threshold before choosing a language.",
    "task": "Write a contract for a grade calculator including missing and invalid inputs.",
    "questions": [
      {
        "prompt": "What comes first?",
        "options": [
          "Choose a framework",
          "Specify the required outcome",
          "Deploy an app"
        ],
        "answer": 1,
        "why": "A clear outcome lets you evaluate any proposed solution."
      }
    ],
    "terms": []
  },
  {
    "id": "problem-solving-2",
    "courseId": "problem-solving",
    "module": 2,
    "title": "Breaking down complex problems",
    "outcome": "Apply breaking down complex problems to an engineering problem and explain the result.",
    "minutes": 30,
    "lesson": "Decomposition separates a large task into smaller responsibilities whose interfaces are clear. Each responsibility can be tested independently.",
    "example": "A course registration workflow separates authentication, eligibility, capacity checks and recording the enrolment.",
    "task": "Decompose a library checkout into five operations and identify shared state.",
    "questions": [
      {
        "prompt": "Why decompose?",
        "options": [
          "To make responsibilities independently understandable",
          "To eliminate all testing",
          "To create more files"
        ],
        "answer": 0,
        "why": "Focused responsibilities are easier to reason about and test."
      }
    ],
    "terms": []
  },
  {
    "id": "problem-solving-3",
    "courseId": "problem-solving",
    "module": 3,
    "title": "Identifying inputs and outputs",
    "outcome": "Apply identifying inputs and outputs to an engineering problem and explain the result.",
    "minutes": 30,
    "lesson": "Specify data types, units, valid ranges and exceptional cases. A contract should distinguish failure from a legitimate empty result.",
    "example": "average([50,70]) returns 60; average([]) needs a defined failure policy.",
    "task": "Define input/output examples for a temperature converter, including bad input.",
    "questions": [
      {
        "prompt": "What is missing in 'accept a number'?",
        "options": [
          "A logo",
          "A domain name",
          "Units and valid range"
        ],
        "answer": 2,
        "why": "A number alone does not define its interpretation or acceptable domain."
      }
    ],
    "terms": []
  },
  {
    "id": "problem-solving-4",
    "courseId": "problem-solving",
    "module": 4,
    "title": "Step-by-step solutions",
    "outcome": "Apply step-by-step solutions to an engineering problem and explain the result.",
    "minutes": 30,
    "lesson": "A solution is an ordered sequence of unambiguous operations. A decision can select an alternative path. Every allowed input should lead to an outcome.",
    "example": "To find the maximum, initialize from the first value, compare each remaining value and replace the current maximum when needed.",
    "task": "Trace a maximum-finding algorithm on [-9,-3,-7] and specify empty-list handling.",
    "questions": [
      {
        "prompt": "Why initialize from the first element rather than zero?",
        "options": [
          "To handle all-negative inputs",
          "To sort the list",
          "To reject positive values"
        ],
        "answer": 0,
        "why": "Zero could be larger than every actual element."
      }
    ],
    "terms": []
  },
  {
    "id": "problem-solving-5",
    "courseId": "problem-solving",
    "module": 5,
    "title": "Algorithms",
    "outcome": "Apply algorithms to an engineering problem and explain the result.",
    "minutes": 30,
    "lesson": "An algorithm solves a well-defined class of problems using finite, effective steps. Correctness depends on the contract, not on the language used.",
    "example": "Linear search compares values in order and returns the first matching index, or a defined not-found result.",
    "task": "Design first-match search and test duplicate values.",
    "questions": [
      {
        "prompt": "What does the algorithm contract determine?",
        "options": [
          "The editor theme",
          "The expected result for valid inputs",
          "The CPU brand"
        ],
        "answer": 1,
        "why": "Correctness is relative to a specified result."
      }
    ],
    "terms": []
  },
  {
    "id": "problem-solving-6",
    "courseId": "problem-solving",
    "module": 6,
    "title": "Pseudocode",
    "outcome": "Apply pseudocode to an engineering problem and explain the result.",
    "minutes": 30,
    "lesson": "Pseudocode expresses control flow without relying on exact programming syntax. Use consistent indentation and explicit conditions.",
    "example": "SET total TO 0; FOR EACH score IN scores: SET total TO total + score; RETURN total.",
    "task": "Write pseudocode that counts scores at least 50, rejecting scores outside 0–100.",
    "questions": [
      {
        "prompt": "What is pseudocode for?",
        "options": [
          "Communicating algorithm logic",
          "Running directly in every compiler",
          "Replacing all tests"
        ],
        "answer": 0,
        "why": "Pseudocode communicates an algorithm independently of language syntax."
      }
    ],
    "terms": []
  },
  {
    "id": "problem-solving-7",
    "courseId": "problem-solving",
    "module": 7,
    "title": "Flowcharts",
    "outcome": "Apply flowcharts to an engineering problem and explain the result.",
    "minutes": 30,
    "lesson": "A flowchart visualizes control flow. Decision nodes branch by labelled conditions, processing nodes describe operations, and arrows indicate the next step. Ensure every path terminates or intentionally repeats.",
    "example": "Start → read score → valid? → no: display error; yes: compute grade → end.",
    "task": "Draw a flowchart for a login form with invalid credentials and retry behaviour.",
    "questions": [
      {
        "prompt": "What belongs on the outgoing edges of a decision?",
        "options": [
          "Random text",
          "Condition outcomes",
          "Database passwords"
        ],
        "answer": 1,
        "why": "Branches represent the possible results of the condition."
      }
    ],
    "terms": []
  },
  {
    "id": "problem-solving-8",
    "courseId": "problem-solving",
    "module": 8,
    "title": "Decision structures",
    "outcome": "Apply decision structures to an engineering problem and explain the result.",
    "minutes": 30,
    "lesson": "Conditional execution selects a branch based on a Boolean expression. Branch ordering matters when conditions overlap. Include a default case where appropriate.",
    "example": "if score >= 70: A; elif score >= 60: B. Checking >=60 first would incorrectly classify 80 as B.",
    "task": "Write a grade decision tree and test every boundary.",
    "questions": [
      {
        "prompt": "Why check the highest threshold first?",
        "options": [
          "Because larger numbers are always safer",
          "To prevent a broader condition catching higher scores",
          "To avoid variables"
        ],
        "answer": 1,
        "why": "A lower threshold also matches scores above the higher threshold."
      }
    ],
    "terms": []
  },
  {
    "id": "problem-solving-9",
    "courseId": "problem-solving",
    "module": 9,
    "title": "Repetition and iteration",
    "outcome": "Apply repetition and iteration to an engineering problem and explain the result.",
    "minutes": 30,
    "lesson": "Loops repeat operations while a condition holds or over a collection. Identify the initial state, update step and stopping condition. Ensure progress toward termination.",
    "example": "FOR each item in a list accumulates a sum. A while loop must advance its index or otherwise change its stopping condition.",
    "task": "Write and trace a loop that counts from 1 to n; test n=0.",
    "questions": [
      {
        "prompt": "What can cause an infinite loop?",
        "options": [
          "The condition never becomes false",
          "The loop has an initial value",
          "The program uses a variable"
        ],
        "answer": 0,
        "why": "A loop must eventually reach its exit condition."
      }
    ],
    "terms": []
  },
  {
    "id": "problem-solving-10",
    "courseId": "problem-solving",
    "module": 10,
    "title": "Algorithm tracing",
    "outcome": "Apply algorithm tracing to an engineering problem and explain the result.",
    "minutes": 30,
    "lesson": "A trace records variables and decisions after each step. It helps identify where actual behaviour diverges from expectations.",
    "example": "For total=0 and values [2,4,1], running totals are 2,6,7.",
    "task": "Trace an insertion-sort pass on [4,1,3] using a table of indexes and values.",
    "questions": [
      {
        "prompt": "What does tracing reveal?",
        "options": [
          "All possible future defects",
          "The exact intermediate state for the traced input",
          "Only the final answer"
        ],
        "answer": 1,
        "why": "Intermediate state makes incorrect steps observable."
      }
    ],
    "terms": []
  },
  {
    "id": "problem-solving-11",
    "courseId": "problem-solving",
    "module": 11,
    "title": "Testing proposed solutions",
    "outcome": "Apply testing proposed solutions to an engineering problem and explain the result.",
    "minutes": 30,
    "lesson": "Derive normal, boundary and invalid cases from the contract. Compare expected outputs with the actual algorithm. A counterexample disproves a universal correctness claim.",
    "example": "A pass threshold of 50 needs tests for 49,50,51 plus out-of-range and missing scores.",
    "task": "Prepare a test table for a withdrawal rule with balance and positive amount constraints.",
    "questions": [
      {
        "prompt": "Which test targets the pass boundary?",
        "options": [
          "10 only",
          "1000 only",
          "49,50,51"
        ],
        "answer": 2,
        "why": "Adjacent values exercise the threshold transition."
      }
    ],
    "terms": []
  },
  {
    "id": "problem-solving-12",
    "courseId": "problem-solving",
    "module": 12,
    "title": "Computational thinking",
    "outcome": "Apply computational thinking to an engineering problem and explain the result.",
    "minutes": 30,
    "lesson": "Combine decomposition, abstraction, pattern recognition and algorithm design. Abstraction retains relevant details and hides irrelevant ones; reuse a pattern only when its assumptions hold.",
    "example": "A gradebook can model records as student ID and scores, without representing a student's appearance.",
    "task": "Implement a simple grade calculator in Python or Campus Code; provide contract, trace and tests.",
    "questions": [
      {
        "prompt": "What makes an abstraction useful?",
        "options": [
          "It captures details relevant to the problem",
          "It includes every possible detail",
          "It removes the need for validation"
        ],
        "answer": 0,
        "why": "A good abstraction preserves relevant behavior while reducing complexity."
      }
    ],
    "terms": []
  },
  {
    "id": "construction-1",
    "courseId": "construction",
    "module": 1,
    "title": "Coding standards",
    "outcome": "Apply coding standards to an engineering problem and explain the result.",
    "minutes": 30,
    "lesson": "Consistent conventions reduce incidental differences. Use a formatter and lint rules, meaningful names, and explicit public interfaces; enforce agreed rules automatically.",
    "example": "A team uses one naming convention and a formatter so reviewers focus on behavior rather than whitespace.",
    "task": "Create a coding-standard checklist and refactor one earlier exercise.",
    "questions": [
      {
        "prompt": "What is the purpose of formatting automation?",
        "options": [
          "Prove correctness",
          "Reduce incidental style differences",
          "Replace source control"
        ],
        "answer": 1,
        "why": "Consistent formatting makes review more focused."
      }
    ],
    "terms": []
  },
  {
    "id": "construction-2",
    "courseId": "construction",
    "module": 2,
    "title": "Modularity",
    "outcome": "Apply modularity to an engineering problem and explain the result.",
    "minutes": 30,
    "lesson": "A module should have a coherent responsibility and depend on stable interfaces. Separate policy from I/O so business rules can run in isolation.",
    "example": "Separate calculateGrade(score) from reading the form and displaying its result.",
    "task": "Refactor a Campus Code project into independent functions and test the calculation separately.",
    "questions": [
      {
        "prompt": "Which change improves modularity?",
        "options": [
          "Put every feature in one function",
          "Duplicate all code",
          "Separate calculation from input/output"
        ],
        "answer": 2,
        "why": "Pure calculations can be reused and tested independently."
      }
    ],
    "terms": []
  },
  {
    "id": "construction-3",
    "courseId": "construction",
    "module": 3,
    "title": "Error handling",
    "outcome": "Apply error handling to an engineering problem and explain the result.",
    "minutes": 30,
    "lesson": "Distinguish expected validation failures from unexpected internal failures. Return useful error messages to callers while preserving technical context in appropriate logs.",
    "example": "An API rejects an invalid score with a validation error; a failed database connection produces a generic service error.",
    "task": "Design success and failure results for a task creation API.",
    "questions": [
      {
        "prompt": "What should an unexpected server failure expose to a user?",
        "options": [
          "A useful generic error without secrets",
          "The database password",
          "A full environment dump"
        ],
        "answer": 0,
        "why": "Internal details can reveal sensitive configuration."
      }
    ],
    "terms": []
  },
  {
    "id": "construction-4",
    "courseId": "construction",
    "module": 4,
    "title": "Logging",
    "outcome": "Apply logging to an engineering problem and explain the result.",
    "minutes": 30,
    "lesson": "Record structured events with time, operation, outcome and a correlation ID. Avoid credentials, tokens and unnecessary personal data. Logs support diagnosis, not proof of correctness.",
    "example": "A failed enrolment logs request ID, outcome and duration, not the student's password.",
    "task": "Design a log schema and examples for three API outcomes.",
    "questions": [
      {
        "prompt": "Which field is appropriate in a routine request log?",
        "options": [
          "Full bearer token",
          "Correlation ID",
          "Raw password"
        ],
        "answer": 1,
        "why": "A correlation ID links related events without exposing credentials."
      }
    ],
    "terms": []
  },
  {
    "id": "construction-5",
    "courseId": "construction",
    "module": 5,
    "title": "Version control",
    "outcome": "Apply version control to an engineering problem and explain the result.",
    "minutes": 30,
    "lesson": "Git records snapshots and relationships between commits. A working tree contains edits; staging selects changes for a commit. Inspect diffs before committing and do not commit secrets.",
    "example": "git status identifies changed files; git diff shows unstaged changes; git diff --staged shows selected changes.",
    "task": "In a local test repository, create two commits and inspect their differences.",
    "questions": [
      {
        "prompt": "What does staging do?",
        "options": [
          "Selects changes for the next commit",
          "Deploys to production",
          "Encrypts the repository"
        ],
        "answer": 0,
        "why": "The index records content selected for a commit."
      }
    ],
    "terms": []
  },
  {
    "id": "construction-6",
    "courseId": "construction",
    "module": 6,
    "title": "Code reviews",
    "outcome": "Apply code reviews to an engineering problem and explain the result.",
    "minutes": 30,
    "lesson": "A review evaluates correctness, security, tests and maintainability. Give specific feedback tied to a requirement or observed failure; distinguish mandatory changes from preferences.",
    "example": "A review notes that checking capacity and inserting outside a transaction can permit concurrent overbooking.",
    "task": "Write a review of a synthetic registration function with at least three actionable findings.",
    "questions": [
      {
        "prompt": "Which review comment is strongest?",
        "options": [
          "Looks bad",
          "Rewrite everything",
          "This boundary allows score 101; add a range test and reject it"
        ],
        "answer": 2,
        "why": "Specific evidence and a corrective action make feedback useful."
      }
    ],
    "terms": []
  },
  {
    "id": "construction-7",
    "courseId": "construction",
    "module": 7,
    "title": "Build tools",
    "outcome": "Apply build tools to an engineering problem and explain the result.",
    "minutes": 30,
    "lesson": "Build tools transform sources into deployable artifacts, resolve dependencies and run checks. Use reproducible commands, locked versions and environment-specific configuration.",
    "example": "A CI workflow runs npm ci, type checking, tests and build before deployment.",
    "task": "Write a reproducible build plan for a small web app with commands and expected artifacts.",
    "questions": [
      {
        "prompt": "Why lock dependencies?",
        "options": [
          "Improve reproducibility",
          "Guarantee no vulnerabilities",
          "Remove the need for builds"
        ],
        "answer": 0,
        "why": "A lockfile records a resolved dependency graph."
      }
    ],
    "terms": []
  },
  {
    "id": "construction-8",
    "courseId": "construction",
    "module": 8,
    "title": "Refactoring",
    "outcome": "Apply refactoring to an engineering problem and explain the result.",
    "minutes": 30,
    "lesson": "Refactoring changes internal structure while preserving observable behavior. Establish tests first, make small changes and verify after each step.",
    "example": "Extract repeated grade thresholds into a function without changing any valid result.",
    "task": "Refactor a duplicated validation routine; show before/after tests.",
    "questions": [
      {
        "prompt": "What distinguishes refactoring from a feature change?",
        "options": [
          "It never edits code",
          "It preserves intended observable behavior",
          "It must change the user interface"
        ],
        "answer": 1,
        "why": "Refactoring improves structure without changing the contract."
      }
    ],
    "terms": []
  },
  {
    "id": "construction-9",
    "courseId": "construction",
    "module": 9,
    "title": "Unit testing",
    "outcome": "Apply unit testing to an engineering problem and explain the result.",
    "minutes": 30,
    "lesson": "Test public behavior with controlled inputs. Include boundaries and failures; do not mock the function under test. Keep tests deterministic.",
    "example": "assert grade(50) == 'C' tests a threshold under a specified grading policy.",
    "task": "Write six tests around a chosen grade policy and a test for an invalid score.",
    "questions": [
      {
        "prompt": "What does a unit test need?",
        "options": [
          "An expected result",
          "A production account",
          "A random result every run"
        ],
        "answer": 0,
        "why": "A test compares behavior with a defined expectation."
      }
    ],
    "terms": []
  },
  {
    "id": "construction-10",
    "courseId": "construction",
    "module": 10,
    "title": "Dependency management",
    "outcome": "Apply dependency management to an engineering problem and explain the result.",
    "minutes": 30,
    "lesson": "Each dependency brings maintenance and supply-chain risk. Evaluate need, supported versions, license, known vulnerabilities and update strategy. Review lockfile changes.",
    "example": "A date formatting package may be unnecessary when the platform already provides suitable internationalization APIs.",
    "task": "Compare a native API with a package for one task; record trade-offs and a version policy.",
    "questions": [
      {
        "prompt": "Why review transitive dependencies?",
        "options": [
          "They are never used",
          "They can introduce vulnerabilities and compatibility changes",
          "They always improve performance"
        ],
        "answer": 1,
        "why": "Indirect packages are part of the executable dependency graph."
      }
    ],
    "terms": []
  },
  {
    "id": "construction-11",
    "courseId": "construction",
    "module": 11,
    "title": "Maintainability",
    "outcome": "Apply maintainability to an engineering problem and explain the result.",
    "minutes": 30,
    "lesson": "Maintainability concerns the effort and risk of understanding and changing a system. Clear boundaries, tests, documentation and useful error reporting reduce change uncertainty.",
    "example": "A business-rule module with examples and tests can be updated independently of page layout.",
    "task": "Choose a previous project and identify three changes that would reduce future maintenance cost.",
    "questions": [
      {
        "prompt": "Which helps a new maintainer verify a change?",
        "options": [
          "A large comment with no tests",
          "A secret configuration file",
          "Reproducible setup and regression tests"
        ],
        "answer": 2,
        "why": "Reproducible evidence helps a maintainer understand and safely modify behavior."
      }
    ],
    "terms": []
  },
  {
    "id": "construction-12",
    "courseId": "construction",
    "module": 12,
    "title": "Collaborative workflows",
    "outcome": "Apply collaborative workflows to an engineering problem and explain the result.",
    "minutes": 30,
    "lesson": "Agree on issue scope, branch ownership, review requirements and release gates. Use small changes, clear commit messages and conflict resolution based on intended behavior.",
    "example": "A contributor opens a PR with the problem, solution, test evidence and known risks; a reviewer checks it before merging.",
    "task": "Prepare a PR description for an earlier project and request private peer feedback.",
    "questions": [
      {
        "prompt": "What should a PR include?",
        "options": [
          "The change, reason, test evidence and limitations",
          "Only a screenshot",
          "Every local secret"
        ],
        "answer": 0,
        "why": "Reviewers need context and evidence to assess changes."
      }
    ],
    "terms": []
  },
  {
    "id": "cybersecurity-1",
    "courseId": "cybersecurity",
    "module": 1,
    "title": "Security principles",
    "outcome": "Apply security principles to an engineering problem and explain the result.",
    "minutes": 30,
    "lesson": "Confidentiality, integrity and availability are core goals. Apply least privilege, defense in depth and secure defaults; no single control guarantees security.",
    "example": "Private study records need access control, validated writes and recoverable storage.",
    "task": "Identify assets and three security goals for a learning platform.",
    "questions": [
      {
        "prompt": "Which goal prevents unauthorized modification?",
        "options": [
          "Availability",
          "Integrity",
          "Compression"
        ],
        "answer": 1,
        "why": "Integrity concerns preserving correct, authorized data."
      }
    ],
    "terms": []
  },
  {
    "id": "cybersecurity-2",
    "courseId": "cybersecurity",
    "module": 2,
    "title": "Threat modelling",
    "outcome": "Apply threat modelling to an engineering problem and explain the result.",
    "minutes": 30,
    "lesson": "Identify assets, trust boundaries, entry points, plausible threats and mitigations. Prioritize risks by likelihood and impact, and test mitigations.",
    "example": "A browser sends an authenticated request across a trust boundary to an API that checks record ownership.",
    "task": "Draw a data-flow diagram for an educational app and list three defensive tests.",
    "questions": [
      {
        "prompt": "Where is a trust boundary?",
        "options": [
          "Between untrusted browser input and a trusted API",
          "Only between two CSS classes",
          "Nowhere in a web app"
        ],
        "answer": 0,
        "why": "The API must not assume browser-controlled data is trustworthy."
      }
    ],
    "terms": []
  },
  {
    "id": "cybersecurity-3",
    "courseId": "cybersecurity",
    "module": 3,
    "title": "Authentication",
    "outcome": "Apply authentication to an engineering problem and explain the result.",
    "minutes": 30,
    "lesson": "Authentication establishes an identity. Session tokens represent that identity for later requests. Protect token handling, limit attempts and use a secure recovery flow.",
    "example": "A verified session permits an API to know the current account ID, but does not by itself grant access to all records.",
    "task": "Specify login, expiry, logout and recovery acceptance tests.",
    "questions": [
      {
        "prompt": "What does authentication establish?",
        "options": [
          "Permission to read every record",
          "The user's identity",
          "Database normalization"
        ],
        "answer": 1,
        "why": "Authorization is a separate decision."
      }
    ],
    "terms": []
  },
  {
    "id": "cybersecurity-4",
    "courseId": "cybersecurity",
    "module": 4,
    "title": "Authorisation",
    "outcome": "Apply authorisation to an engineering problem and explain the result.",
    "minutes": 30,
    "lesson": "Authorization decides whether an authenticated actor may perform an operation on a resource. Enforce it at the server or database boundary, not only in the interface.",
    "example": "A progress row belongs to one student; the API derives identity from the verified session and checks ownership.",
    "task": "Write an authorization matrix for student, reviewer and operator. Test cross-account denial using synthetic records.",
    "questions": [
      {
        "prompt": "Where should ownership be enforced?",
        "options": [
          "Only a hidden menu",
          "In trusted backend rules",
          "In the URL name"
        ],
        "answer": 1,
        "why": "Backend rules remain effective when a client bypasses the UI."
      }
    ],
    "terms": []
  },
  {
    "id": "cybersecurity-5",
    "courseId": "cybersecurity",
    "module": 5,
    "title": "Password security",
    "outcome": "Apply password security to an engineering problem and explain the result.",
    "minutes": 30,
    "lesson": "Use an established authentication provider or a suitable password hashing algorithm with unique salts. Never store plaintext passwords. Protect reset links, limit repeated guesses and encourage unique passwords.",
    "example": "A database should not contain recoverable plaintext passwords; password verification compares an appropriately derived hash.",
    "task": "Design a password policy and recovery threat model without collecting real passwords.",
    "questions": [
      {
        "prompt": "How should passwords be stored by an authentication system?",
        "options": [
          "As plaintext",
          "As reversible base64",
          "With a suitable salted password hashing scheme"
        ],
        "answer": 2,
        "why": "Password hashing limits damage if a credential database is exposed."
      }
    ],
    "terms": []
  },
  {
    "id": "cybersecurity-6",
    "courseId": "cybersecurity",
    "module": 6,
    "title": "Secure coding",
    "outcome": "Apply secure coding to an engineering problem and explain the result.",
    "minutes": 30,
    "lesson": "Validate untrusted input, use parameterized database operations, encode output for its context and keep privileged secrets server-side. Review failure paths.",
    "example": "A query receives an ID as a bound parameter rather than concatenating a user-controlled string into SQL.",
    "task": "Review a synthetic API contract for validation, ownership and error handling gaps.",
    "questions": [
      {
        "prompt": "What separates SQL code from values?",
        "options": [
          "Parameterized queries",
          "CSS rules",
          "Longer URLs"
        ],
        "answer": 0,
        "why": "Binding values avoids interpreting them as SQL syntax."
      }
    ],
    "terms": []
  },
  {
    "id": "cybersecurity-7",
    "courseId": "cybersecurity",
    "module": 7,
    "title": "Common web vulnerabilities",
    "outcome": "Apply common web vulnerabilities to an engineering problem and explain the result.",
    "minutes": 30,
    "lesson": "Injection occurs when data is interpreted as executable syntax. Cross-site scripting risks arise when untrusted markup or script is executed. Cross-site request forgery concerns unintended authenticated actions. Use contextual output encoding, parameterization, appropriate origin checks and secure session design.",
    "example": "Render student comments with textContent rather than interpreting them as HTML. Verify authorization on each write.",
    "task": "Identify defensive controls for a comment form, search endpoint and account-setting action.",
    "questions": [
      {
        "prompt": "Which is safer for displaying untrusted plain text?",
        "options": [
          "innerHTML",
          "textContent",
          "Evaluating the string"
        ],
        "answer": 1,
        "why": "Text insertion avoids interpreting the content as markup."
      }
    ],
    "terms": []
  },
  {
    "id": "cybersecurity-8",
    "courseId": "cybersecurity",
    "module": 8,
    "title": "Data privacy",
    "outcome": "Apply data privacy to an engineering problem and explain the result.",
    "minutes": 30,
    "lesson": "Collect only necessary data, restrict access, define retention and deletion, and document uses. Avoid exposing personal records in logs, examples or testing fixtures.",
    "example": "A course dashboard can report aggregate completion counts without exposing individual identities.",
    "task": "Write a data inventory and retention proposal for a course portal.",
    "questions": [
      {
        "prompt": "What is minimization?",
        "options": [
          "Collect all possible data",
          "Make all records public",
          "Collect only data needed for a defined purpose"
        ],
        "answer": 2,
        "why": "Limiting collection reduces unnecessary exposure."
      }
    ],
    "terms": []
  },
  {
    "id": "cybersecurity-9",
    "courseId": "cybersecurity",
    "module": 9,
    "title": "Security testing",
    "outcome": "Apply security testing to an engineering problem and explain the result.",
    "minutes": 30,
    "lesson": "Test security requirements in systems you own or are authorized to assess. Use synthetic accounts to exercise denied access, invalid input and session expiry; record expected rejection.",
    "example": "Two test accounts attempt to read each other's private workspaces; both cross-account requests must be rejected.",
    "task": "Draft an authorization regression suite for a private project feature.",
    "questions": [
      {
        "prompt": "Which test is appropriate?",
        "options": [
          "Attempt cross-account access using authorized test accounts",
          "Probe random public systems",
          "Use another student's credentials"
        ],
        "answer": 0,
        "why": "Authorized synthetic tests verify access boundaries without harming users."
      }
    ],
    "terms": []
  },
  {
    "id": "cybersecurity-10",
    "courseId": "cybersecurity",
    "module": 10,
    "title": "Defensive incident response",
    "outcome": "Apply defensive incident response to an engineering problem and explain the result.",
    "minutes": 30,
    "lesson": "Prepare contacts, logs and backups before an incident. Identify and contain the issue, preserve evidence, recover safely, and review causes. Communicate according to obligations and avoid speculative claims.",
    "example": "If a credential is exposed, revoke or rotate it, investigate affected access and verify recovery before restoring service.",
    "task": "Write an incident checklist for suspected exposure of a deployment token.",
    "questions": [
      {
        "prompt": "What is a reasonable initial containment step for an exposed token?",
        "options": [
          "Post it publicly",
          "Revoke or rotate the affected credential",
          "Ignore the exposure"
        ],
        "answer": 1,
        "why": "Revocation reduces further unauthorized use while investigation proceeds."
      }
    ],
    "terms": []
  },
  {
    "id": "sw-architecture-1",
    "courseId": "sw-architecture",
    "module": 1,
    "title": "Architecture fundamentals",
    "outcome": "Apply architecture fundamentals to an engineering problem and explain the result.",
    "minutes": 30,
    "lesson": "Architecture describes important system structures, responsibilities, relationships and decisions. Choose boundaries based on requirements and constraints, not fashion.",
    "example": "A small course portal may use one application and a relational database with modules for accounts, courses and progress.",
    "task": "Sketch a context diagram and explain two boundaries.",
    "questions": [
      {
        "prompt": "What guides architecture?",
        "options": [
          "Requirements and constraints",
          "The number of fashionable tools",
          "A fixed number of services"
        ],
        "answer": 0,
        "why": "Architecture decisions should serve actual system needs."
      }
    ],
    "terms": []
  },
  {
    "id": "sw-architecture-2",
    "courseId": "sw-architecture",
    "module": 2,
    "title": "Quality attributes",
    "outcome": "Apply quality attributes to an engineering problem and explain the result.",
    "minutes": 30,
    "lesson": "Quality attributes describe how well a system behaves: security, availability, performance, modifiability and usability. Define measurable scenarios including conditions, stimuli and responses.",
    "example": "At 100 concurrent readers, 95% of catalogue requests complete within 500ms under a defined test environment.",
    "task": "Write three measurable quality scenarios for a student portal.",
    "questions": [
      {
        "prompt": "What makes a quality goal testable?",
        "options": [
          "A vague adjective",
          "A measurable response under stated conditions",
          "A tool name"
        ],
        "answer": 1,
        "why": "Explicit conditions and measures let tests evaluate the goal."
      }
    ],
    "terms": []
  },
  {
    "id": "sw-architecture-3",
    "courseId": "sw-architecture",
    "module": 3,
    "title": "Requirements and decisions",
    "outcome": "Apply requirements and decisions to an engineering problem and explain the result.",
    "minutes": 30,
    "lesson": "An architecture decision record captures context, alternatives, choice and consequences. Revisit it when assumptions change.",
    "example": "Choose a relational database over a document store because enrolment uniqueness and referential integrity are central requirements.",
    "task": "Write an ADR for local-first progress versus immediate server writes.",
    "questions": [
      {
        "prompt": "What belongs in an ADR?",
        "options": [
          "Only the chosen tool",
          "Private credentials",
          "Context, alternatives and consequences"
        ],
        "answer": 2,
        "why": "Decision reasoning explains why a choice was made and when to reconsider it."
      }
    ],
    "terms": []
  },
  {
    "id": "sw-architecture-4",
    "courseId": "sw-architecture",
    "module": 4,
    "title": "Layered architecture",
    "outcome": "Apply layered architecture to an engineering problem and explain the result.",
    "minutes": 30,
    "lesson": "Layers separate concerns such as presentation, application policy and persistence. Control dependencies and avoid mixing UI with data access rules. Extra layers are useful only when they clarify responsibility.",
    "example": "A route validates input, calls a registration service, and uses a repository to persist records.",
    "task": "Design three layers for a task manager and define interface contracts.",
    "questions": [
      {
        "prompt": "Where should core registration rules live?",
        "options": [
          "In a business/application layer",
          "Only in CSS",
          "Only in the button label"
        ],
        "answer": 0,
        "why": "Application policy should be independent of presentation."
      }
    ],
    "terms": []
  },
  {
    "id": "sw-architecture-5",
    "courseId": "sw-architecture",
    "module": 5,
    "title": "Modular systems",
    "outcome": "Apply modular systems to an engineering problem and explain the result.",
    "minutes": 30,
    "lesson": "Modules encapsulate cohesive responsibilities and expose explicit interfaces. A modular monolith can provide clear boundaries without network overhead; distributed services introduce operational complexity.",
    "example": "Accounts and courses are separate modules deployed in one application with controlled data access.",
    "task": "Propose module boundaries and list permitted dependencies.",
    "questions": [
      {
        "prompt": "Which is a reason to start with a modular monolith?",
        "options": [
          "It prevents every failure",
          "It reduces distributed-system overhead for a small team",
          "It cannot be tested"
        ],
        "answer": 1,
        "why": "A single deployment simplifies some operational costs."
      }
    ],
    "terms": []
  },
  {
    "id": "sw-architecture-6",
    "courseId": "sw-architecture",
    "module": 6,
    "title": "Client-server systems",
    "outcome": "Apply client-server systems to an engineering problem and explain the result.",
    "minutes": 30,
    "lesson": "A client requests services and presents results; servers enforce shared rules and coordinate persistent state. Network requests can fail or be delayed, so design explicit timeouts and retry behavior.",
    "example": "A browser retries a failed catalogue GET, but a write requires idempotency or a safe retry contract.",
    "task": "Define request states for a course enrollment UI and its API.",
    "questions": [
      {
        "prompt": "Why must a server validate browser input?",
        "options": [
          "The browser never has bugs",
          "Network messages are always valid",
          "Clients can send arbitrary requests"
        ],
        "answer": 2,
        "why": "Clients are not a trusted enforcement boundary."
      }
    ],
    "terms": []
  },
  {
    "id": "sw-architecture-7",
    "courseId": "sw-architecture",
    "module": 7,
    "title": "Event-driven architecture",
    "outcome": "Apply event-driven architecture to an engineering problem and explain the result.",
    "minutes": 30,
    "lesson": "Events describe facts that occurred. Producers and consumers can be decoupled, but delivery may be delayed or duplicated. Consumers should handle idempotency and eventual consistency when required.",
    "example": "An enrollment-created event updates aggregate metrics; a duplicate event must not increase the count twice.",
    "task": "Design an event payload and a deduplication strategy.",
    "questions": [
      {
        "prompt": "What is a common event delivery concern?",
        "options": [
          "Duplicate processing",
          "All events are automatically synchronous",
          "Events cannot contain identifiers"
        ],
        "answer": 0,
        "why": "Retries and delivery guarantees can produce duplicate events."
      }
    ],
    "terms": []
  },
  {
    "id": "sw-architecture-8",
    "courseId": "sw-architecture",
    "module": 8,
    "title": "API design",
    "outcome": "Apply api design to an engineering problem and explain the result.",
    "minutes": 30,
    "lesson": "Define stable contracts, resource identity, status codes, authentication and pagination. Validate requests and responses, and prefer compatible changes where clients depend on existing fields.",
    "example": "GET /courses?limit=20 returns a page; POST /enrolments accepts a course ID and returns a defined conflict on duplicate.",
    "task": "Specify endpoints and error examples for course registration.",
    "questions": [
      {
        "prompt": "What does idempotency protect against?",
        "options": [
          "Every network outage",
          "Repeated requests causing duplicate effects",
          "All slow queries"
        ],
        "answer": 1,
        "why": "Idempotency lets a repeated operation preserve the intended single effect."
      }
    ],
    "terms": []
  },
  {
    "id": "sw-architecture-9",
    "courseId": "sw-architecture",
    "module": 9,
    "title": "Architecture diagrams",
    "outcome": "Apply architecture diagrams to an engineering problem and explain the result.",
    "minutes": 30,
    "lesson": "Use diagrams for specific audiences and questions: context shows external actors, container diagrams show deployable parts, sequence diagrams show interaction order. Label trust boundaries and data flow.",
    "example": "Student browser → API → database; API → email provider; label the authenticated boundary.",
    "task": "Create context and sequence diagrams for password recovery using fictional components.",
    "questions": [
      {
        "prompt": "What does a sequence diagram emphasize?",
        "options": [
          "Database field types only",
          "The color palette",
          "Interaction order over time"
        ],
        "answer": 2,
        "why": "Sequence diagrams show messages between participants."
      }
    ],
    "terms": []
  },
  {
    "id": "sw-architecture-10",
    "courseId": "sw-architecture",
    "module": 10,
    "title": "Design trade-offs",
    "outcome": "Apply design trade-offs to an engineering problem and explain the result.",
    "minutes": 30,
    "lesson": "No architecture optimizes every quality attribute. Compare options under explicit assumptions, estimate costs and identify risks. Measure uncertain performance claims.",
    "example": "Caching public catalogue data improves read latency but requires a freshness and invalidation policy.",
    "task": "Compare local-first and server-first progress using offline support, consistency and cost.",
    "questions": [
      {
        "prompt": "Which is a valid trade-off?",
        "options": [
          "Caching can improve latency but introduce stale data",
          "Every cache guarantees correctness",
          "More services always reduce costs"
        ],
        "answer": 0,
        "why": "Cached copies can become stale until invalidated or refreshed."
      }
    ],
    "terms": []
  },
  {
    "id": "sw-architecture-11",
    "courseId": "sw-architecture",
    "module": 11,
    "title": "Architecture reviews",
    "outcome": "Apply architecture reviews to an engineering problem and explain the result.",
    "minutes": 30,
    "lesson": "Review the design against requirements, failure cases, security boundaries and operations. Identify unresolved assumptions, test plans and owners rather than approving a diagram alone.",
    "example": "Review whether a registration design prevents duplicates and handles a database timeout after commit.",
    "task": "Review a fictional learning platform and identify four risks with mitigations.",
    "questions": [
      {
        "prompt": "What makes a review actionable?",
        "options": [
          "Only approving the diagram",
          "Risks, evidence and follow-up actions",
          "Counting the number of components"
        ],
        "answer": 1,
        "why": "An actionable review connects risks to verification or corrective work."
      }
    ],
    "terms": []
  },
  {
    "id": "sw-architecture-12",
    "courseId": "sw-architecture",
    "module": 12,
    "title": "Documentation",
    "outcome": "Apply documentation to an engineering problem and explain the result.",
    "minutes": 30,
    "lesson": "Maintain concise living documentation: context, architecture decisions, interfaces, deployment, operational procedures and known constraints. Update it when behavior changes.",
    "example": "A README includes setup and tests; ADRs explain key choices; a runbook describes recovery steps.",
    "task": "Produce a one-page architecture document and runbook for a previous project.",
    "questions": [
      {
        "prompt": "What should documentation do when assumptions change?",
        "options": [
          "Hide the changes",
          "Remain identical forever",
          "Record the updated decision and consequences"
        ],
        "answer": 2,
        "why": "Current documentation supports reliable maintenance and operation."
      }
    ],
    "terms": []
  }
];
