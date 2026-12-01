export type Question = { prompt: string; options: readonly string[]; answer: number; why: string };
export type Unit = { id: string; title: string; minutes: number; outcome: string; lesson: string; example: string; task: string; criteria: string[]; questions: Question[]; links: { label: string; href: string }[] };
const q = (prompt: string, options: string[], answer: number, why: string): Question => ({prompt, options, answer, why});
export const UNITS: Unit[] = [
{
 id:"setup", title:"Think like a programmer", minutes:35, outcome:"Break a problem into inputs, rules, outputs and tests.",
 lesson:"A program is a precise sequence of instructions. Start by describing the problem without code. Identify inputs, expected outputs and constraints. Split it into small operations and trace an example by hand. Files store information; folders organise files; a terminal runs commands. You can learn the first programming lessons on a phone without installing anything.",
 example:"Problem: total the prices in a basket.\nInput: [200, 150]\nRule: add each price, reject negative prices.\nOutput: 350\nEdge case: empty basket returns 0.",
 task:"Write pseudocode for a student grade calculator. Trace valid, empty and invalid input on paper or in the notes workspace.",
 criteria:["Input and output are specified","At least three distinct test cases include an edge case","The invalid input behaviour is explicit"],
 questions:[q("What should you identify before coding?",["The colour scheme","Inputs, outputs and rules","The most popular framework"],1,"A precise problem description guides implementation and testing."),q("Which is an edge case for a basket total?",["An empty basket","Two ordinary positive prices","Changing the heading"],0,"Empty input often requires explicit behaviour."),q("What is pseudocode?",["A deployed application","A programming language required by every computer","A human-readable description of an algorithm"],2,"Pseudocode helps you reason before committing to syntax.")],
 links:[{label:"First Python lesson",href:"/lessons/prog1-1-1"},{label:"Open notes",href:"/notes"}]
},
{
 id:"python",title:"Programming foundations",minutes:240,outcome:"Write and test functions, loops and conditionals in Python.",
 lesson:"Variables name values; conditions choose a branch; loops repeat work; functions isolate reusable behaviour. Prefer returning a result from a function rather than printing it, so callers and tests can use it. Use lists for ordered collections and dictionaries for named lookup. Reject inputs that violate the function's contract rather than silently producing incorrect results.",
 example:"def total(prices):\n    if any(p < 0 for p in prices):\n        raise ValueError('Negative price')\n    return sum(prices)\n\nassert total([200, 150]) == 350\nassert total([]) == 0",
 task:"Complete the introductory Python lessons, pass coding exercises and implement the calculator project independently.",
 criteria:["Functions return values","Normal and boundary inputs are tested","Invalid input is handled intentionally"],
 questions:[q("Why return a value instead of only printing it?",["It makes the result reusable and testable","It makes Python compiled","It prevents all exceptions"],0,"Returning enables composition and assertions."),q("Which collection maps names to values?",["A loop","A dictionary","An integer"],1,"Dictionaries associate keys with values."),q("What should total([]) return under the example contract?",["An exception","None","0"],2,"The sum of an empty collection is zero.")],
 links:[{label:"Python course",href:"/courses/prog1"},{label:"Coding laboratory",href:"/coding-lab"},{label:"Calculator project",href:"/projects/proj-1"}]
},
{
 id:"git",title:"Git and teamwork",minutes:60,outcome:"Use version control to make small, reviewable changes.",
 lesson:"Git records snapshots in commits. A branch lets you work without changing the main branch. A pull request explains a proposed change and invites review. Inspect git status and git diff before committing. Do not commit credentials, generated dependencies or personal data. A .gitignore prevents untracked files from being added accidentally; it does not erase a secret already committed.",
 example:"git init\ngit switch -c feature/grade-calculator\ngit add README.md calculator.py\ngit diff --cached\ngit commit -m 'Add grade calculator'\ngit status",
 task:"In a practice repository, create a branch, add a README and a tested function, make two meaningful commits and open a pull request if a remote is available.",
 criteria:["Commit history describes the changes","README explains how to run tests","No credentials or private data are committed"],
 questions:[q("What does a branch enable?",["Independent development before merging","Automatic security","Permanent deletion of the main branch"],0,"Branches isolate work and support review."),q("Which command shows unstaged changes?",["git init","git diff","git commit"],1,"git diff displays working-tree differences."),q("A secret was committed. What should you do first?",["Add a comment","Ignore the file only","Revoke or rotate the exposed secret"],2,"Removing a file does not invalidate a leaked secret.")],
 links:[{label:"Git documentation",href:"https://git-scm.com/book/en/v2"}]
},
{
 id:"algorithms",title:"Data structures and algorithms",minutes:90,outcome:"Choose a data structure and explain its time and space costs.",
 lesson:"An algorithm is a finite procedure for solving a problem. A list preserves order; a set is useful for membership; a dictionary stores key-value associations. Big-O describes how resource use grows as input size grows. A linear scan is O(n); two nested scans over n items can be O(n²). Hash-based membership is typically O(1) average case, not a guarantee for every input.",
 example:"def duplicates(values):\n    seen, repeated = set(), set()\n    for value in values:\n        if value in seen:\n            repeated.add(value)\n        seen.add(value)\n    return repeated\n\nassert duplicates([1,2,1]) == {1}",
 task:"Implement duplicate detection using a nested loop and a set. Compare results and discuss complexity and memory trade-offs.",
 criteria:["Both implementations agree on empty and repeated inputs","Time complexity is explained","Extra memory usage is explained"],
 questions:[q("One scan of n elements is usually?",["O(n²)","O(n)","O(1)"],1,"Work grows in proportion to input size."),q("Which structure is useful for membership checks?",["A set","A comment","A floating-point number"],0,"Sets support efficient membership testing on average."),q("Why compare space complexity?",["It determines the syntax","It proves an algorithm has no bugs","Faster algorithms may need more memory"],2,"Engineering decisions balance time and memory.")],
 links:[{label:"Algorithm visualizer",href:"/coding-lab/algorithms"},{label:"Data structures laboratory",href:"/coding-lab/structures"},{label:"Coding laboratory",href:"/coding-lab"}]
},
{
 id:"web",title:"Web foundations",minutes:90,outcome:"Build a semantic, responsive and accessible web page.",
 lesson:"HTML gives documents structure, CSS controls presentation, and JavaScript adds behaviour. Use semantic elements and associated labels. A form should work by keyboard. Responsive layouts adapt to the available viewport; avoid hard-coded screen widths. Client-side validation helps users but cannot enforce security on a server.",
 example:"<form>\n  <label for=\"email\">Email</label>\n  <input id=\"email\" name=\"email\" type=\"email\" required>\n  <button type=\"submit\">Join waitlist</button>\n</form>",
 task:"Build a responsive student resource page with navigation, a labelled form and visible keyboard focus. Test at narrow and wide viewport sizes.",
 criteria:["Keyboard users can reach and operate all controls","Layout does not overflow at 320 CSS pixels","Form labels and error messages are clear"],
 questions:[q("Which language describes document structure?",["CSS","SQL","HTML"],2,"HTML defines semantic structure."),q("A label should be associated with what?",["Its input","The browser tab","Every button"],0,"Associated labels improve usability and accessibility."),q("Is browser validation a security boundary?",["Always","No","Only on mobile"],1,"The server must enforce validation independently.")],
 links:[{label:"Frontend studio",href:"/coding-lab/frontend"},{label:"TypeScript workshop",href:"/coding-lab/typescript"},{label:"JavaScript laboratory",href:"/coding-lab/javascript"},{label:"MDN Learn Web Development",href:"https://developer.mozilla.org/en-US/docs/Learn_web_development"}]
},
{
 id:"database",title:"Databases and SQL",minutes:90,outcome:"Model related data and query it safely.",
 lesson:"Relational databases store rows in tables. A primary key identifies a row; a foreign key references another table. Constraints enforce rules even when application code fails. JOIN combines related rows. Transactions group operations so they succeed or fail together. Parameterised queries separate SQL syntax from user-supplied values.",
 example:"CREATE TABLE students (id INTEGER PRIMARY KEY, name TEXT NOT NULL);\nCREATE TABLE scores (student_id INTEGER REFERENCES students(id), score INTEGER CHECK(score BETWEEN 0 AND 100));\nSELECT s.name, AVG(g.score) AS average\nFROM students s JOIN scores g ON g.student_id = s.id\nGROUP BY s.id, s.name;",
 task:"Create a small student-and-course database in a local SQL environment. Insert sample records, run a JOIN and verify invalid scores are rejected.",
 criteria:["Primary and foreign keys are defined","A JOIN produces expected records","Invalid data is rejected by a constraint"],
 questions:[q("What identifies a row uniquely?",["An ordinary comment","A primary key","An HTTP header"],1,"A primary key provides unique identity."),q("What groups related writes atomically?",["A transaction","A CSS rule","A browser refresh"],0,"Transactions preserve all-or-nothing behaviour."),q("How should user input enter SQL?",["String concatenation","Through a table name directly","As bound parameters"],2,"Bound parameters avoid treating input as SQL syntax.")],
 links:[{label:"Interactive SQL laboratory",href:"/coding-lab/sql"},{label:"SQLite SQL documentation",href:"https://www.sqlite.org/lang.html"}]
},
{
 id:"api",title:"Backend and API engineering",minutes:90,outcome:"Design an HTTP API with validation and error handling.",
 lesson:"HTTP requests contain a method, URL, headers and sometimes a body. GET retrieves, POST commonly creates, PATCH updates selected fields, DELETE removes. Status codes communicate outcomes: 201 created, 400 invalid request, 401 missing or invalid authentication, 403 forbidden, 404 not found. Validate input and check ownership on the server for each protected resource. Keep secrets in server configuration.",
 example:"POST /api/tasks\nContent-Type: application/json\n\n{\"title\":\"Study SQL\"}\n\n201 Created\n{\"id\":1,\"title\":\"Study SQL\",\"done\":false}",
 task:"Design and implement a task API locally using a backend framework of your choice. Include valid and invalid requests and enforce ownership if accounts are added.",
 criteria:["Request and response contracts are documented","Invalid input returns a suitable 4xx response","Protected operations check ownership on the server"],
 questions:[q("Which status indicates a resource was created?",["404","201","500"],1,"201 is the standard Created response."),q("Where must ownership be checked?",["The server","Only the browser","A README"],0,"A client can bypass frontend checks."),q("What belongs in a public response?",["Database credentials","Raw stack traces","Only the fields the caller is authorised to see"],2,"Minimise exposure of implementation and private data.")],
 links:[{label:"MDN HTTP guide",href:"https://developer.mozilla.org/en-US/docs/Web/HTTP"}]
},
{
 id:"quality",title:"Testing and debugging",minutes:75,outcome:"Write repeatable tests and diagnose failures with evidence.",
 lesson:"A unit test checks a small piece of behaviour; an integration test checks collaborating components; an end-to-end test checks a user journey. Choose normal, boundary and invalid inputs. Reproduce a bug before changing code; inspect actual and expected values; narrow the cause; add a regression test. Tests are valuable evidence but never prove absence of every defect.",
 example:"def grade(score):\n    if not 0 <= score <= 100:\n        raise ValueError('Invalid score')\n    return 'A' if score >= 70 else 'Below A'\n\nassert grade(70) == 'A'\nassert grade(69) == 'Below A'",
 task:"Add normal, boundary and invalid-input tests to an earlier project. Deliberately introduce a small bug, reproduce it, fix it and record the regression test.",
 criteria:["At least one boundary and one invalid case are tested","A reproducible bug and fix are recorded","The test suite passes after the fix"],
 questions:[q("A boundary for grade >= 70 is?",["Only 100","69 and 70","A random string only"],1,"Adjacent boundary values detect off-by-one mistakes."),q("What should you do before fixing a reported bug?",["Reproduce it","Delete all tests","Rewrite the application"],0,"Reproduction provides evidence and a regression target."),q("What does a passing test suite prove?",["No bugs can exist","All future changes are safe","The checked behaviour passes under the tested conditions"],2,"Tests only cover the scenarios they exercise.")],
 links:[{label:"Coding laboratory",href:"/coding-lab"},{label:"Python unittest documentation",href:"https://docs.python.org/3/library/unittest.html"}]
},
{
 id:"security",title:"Secure software engineering",minutes:75,outcome:"Identify threats and implement basic defensive controls.",
 lesson:"Authentication establishes identity; authorisation decides what that identity may do. Use least privilege and default-deny access. Validate inputs, use parameterised queries, avoid exposing secrets, use secure session mechanisms and keep dependencies updated. Threat modelling asks what needs protection, who can access it, how it can fail and which controls reduce risk. Test only systems you own or are authorised to test.",
 example:"Request: read a task\n1. Verify the session.\n2. Query the task using its ID and the caller's user ID.\n3. Return only allowed fields.\n4. Deny access if no authorised record exists.",
 task:"Threat-model your task API. Write negative test cases for unauthenticated access, another user's record and malformed input in your own local environment.",
 criteria:["Authentication and authorisation are distinguished","Cross-user access is tested and denied","Secrets and sensitive logs are excluded"],
 questions:[q("What does authorisation determine?",["Who a user claims to be","What an authenticated user is allowed to do","How fast a request runs"],1,"Identity alone does not grant permission."),q("Which principle limits access to necessary privileges?",["Least privilege","Maximum convenience","Public by default"],0,"Minimal permissions reduce exposure."),q("Where can you run security tests?",["Any public website","A random production database","Systems you own or have permission to test"],2,"Authorisation is required for security testing.")],
 links:[{label:"OWASP Top 10",href:"https://owasp.org/www-project-top-ten/"}]
},
{
 id:"architecture",title:"Architecture and requirements",minutes:90,outcome:"Translate requirements into a maintainable system design.",
 lesson:"Functional requirements describe behaviours; quality attributes describe properties such as reliability, performance and accessibility. Separate concerns into clear modules with documented interfaces. Begin with a modular monolith unless a real scaling or organisational need justifies distribution. An architecture decision record documents context, alternatives, decision and consequences.",
 example:"Requirement: students save tasks privately.\nComponents: browser → API → database.\nDecision: one deployable service with separate task and account modules.\nTrade-off: simpler operations, but scaling individual modules independently is harder.",
 task:"Design a student task manager. Produce a component diagram, three acceptance criteria, an architecture decision record and a failure-handling plan.",
 criteria:["Components and data flows are clear","Requirements are measurable","Trade-offs and failure behaviour are documented"],
 questions:[q("Which is a quality attribute?",["Create a task","Reliability","Delete a task"],1,"Reliability describes how the system behaves under conditions."),q("What is an architecture decision record for?",["Recording context, decision and trade-offs","Replacing all tests","Storing passwords"],0,"An ADR preserves why a design was selected."),q("When should you adopt microservices?",["Always","Before writing any requirements","When justified by concrete needs and operational capacity"],2,"Distribution adds complexity that needs justification.")],
 links:[{label:"System design workshop",href:"/coding-lab/design"},{label:"Project workshop",href:"/projects"}]
},
{
 id:"delivery",title:"Deployment and operations",minutes:75,outcome:"Release software reproducibly and plan recovery.",
 lesson:"A build creates deployable output. Continuous integration runs checks when code changes; deployment releases an artefact into an environment. Separate development and production configuration. Keep secrets outside the repository. Use logs, metrics and health checks to understand behaviour. Plan rollback and database recovery before a risky release.",
 example:"Pull request → type check → tests → build\nApproved release → deployment → health check\nFailure → halt rollout → investigate → rollback if compatible",
 task:"Set up an automated test command or CI workflow for a project. Document environment variables without values, deployment steps, a health check and rollback procedure.",
 criteria:["Build and tests are reproducible","No secrets appear in configuration examples","Rollback and data recovery assumptions are documented"],
 questions:[q("What does CI primarily do?",["Automatically make every change safe","Run checks on changes","Replace source control"],1,"CI automates feedback such as tests and builds."),q("Where do production secrets belong?",["Protected environment configuration","Public README","Client-side JavaScript"],0,"Protected configuration reduces accidental exposure."),q("What should happen if a release fails its health check?",["Ignore it","Delete all logs","Stop rollout and investigate recovery"],2,"Avoid continuing a release known to be unhealthy.")],
 links:[{label:"GitHub Actions documentation",href:"https://docs.github.com/en/actions"}]
},
{
 id:"capstone",title:"Portfolio and professional capstone",minutes:180,outcome:"Demonstrate an independently built, tested and documented product.",
 lesson:"A portfolio is evidence, not a list of tools. A strong project explains a user problem, requirements, design decisions, code, tests, deployment and limitations. Use small milestones, review feedback and track defects. AI tools may help explain or suggest code, but you must verify outputs, understand every important change and avoid supplying private data or secrets.",
 example:"README outline: problem → demo → architecture → setup → tests → security assumptions → limitations → next steps.\nEvidence: repository, meaningful commits, test report, screenshots and a short demo.",
 task:"Build a student resource or task management system from requirements to a working demo. Write the README, record design decisions and tests, and ask a peer to review it.",
 criteria:["A reproducible application solves a defined problem","Tests and security decisions are documented","A demo and reflection explain limitations and next steps"],
 questions:[q("Which is stronger portfolio evidence?",["A list of frameworks","A tested project with reproducible setup","A copied screenshot"],1,"Working evidence supports claims about engineering ability."),q("How should AI-generated code be treated?",["Review, understand and test it","Assume it is correct","Never inspect it"],0,"Responsibility for correctness remains with the engineer."),q("What should a final project reflection include?",["Only successes","Passwords and tokens","Limitations, trade-offs and next steps"],2,"Honest reflection demonstrates engineering judgement.")],
 links:[{label:"Career and portfolio workshop",href:"/career"},{label:"Private peer review",href:"/peer-review"},{label:"Project workshop",href:"/projects"},{label:"Revision centre",href:"/revision"}]
}
];
export function scoreUnit(unit: Unit, answers: Record<number, number>): number {
 return unit.questions.reduce((sum, question, index) => sum + (answers[index] === question.answer ? 1 : 0), 0);
}
