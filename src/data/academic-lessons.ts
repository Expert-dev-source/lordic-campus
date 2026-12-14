import { PROFESSIONAL_EXPANSION } from "./professional-expansion";
import { CORE_EXPANSION } from "./core-expansion";
import type { Question } from "./engineering-path";
import type { DeepLesson } from "./deep-lessons";
import { DEEP_LESSONS } from "./deep-lessons";
import { ELEMENTARY_MATHS_LESSONS } from "./maths-elementary";
import { CALCULUS_LESSONS } from "./maths-calculus";
import { STATISTICS_LESSONS } from "./maths-statistics";
import { HTML_LESSONS } from "./web-html";
import { CSS_LESSONS } from "./web-css";
import { JAVASCRIPT_LESSONS } from "./web-javascript";
import { WEBSITE_LESSONS } from "./real-website";
import { GAMES_LESSONS } from "./real-games";
import { CYBER_ADVANCED_LESSONS } from "./real-cybersecurity";
import { GIT_LESSONS } from "./real-git";
import { BACKEND_LESSONS } from "./real-backend";
import { REACT_LESSONS } from "./real-react";
import { AI_LESSONS } from "./real-ai";
import { BEGINNER_PATH_LESSONS } from "./beginner-path";
import { PHYSICS_LESSONS } from "./physics";
import { COMMUNICATION_GST_LESSONS } from "./communication-gst";
import { HTML_EXPERT_LESSONS, CSS_EXPERT_LESSONS } from "./expert-html-css";
import { JAVASCRIPT_EXPERT_LESSONS } from "./expert-javascript";
import { TYPESCRIPT_LESSONS } from "./expert-typescript";
import { NODE_EXPERT_LESSONS } from "./expert-node";
import { TAILWIND_LESSONS } from "./expert-tailwind";
import { REACT_EXPERT_LESSONS } from "./expert-react";
import { PROBLEM_EXPERT_LESSONS } from "./expert-problem";
import { SAAS_LESSONS } from "./hero-saas";
import { MCP_LESSONS } from "./hero-mcp";
import { DEVOPS_LESSONS } from "./hero-devops";
import { DATABASES_LESSONS } from "./hero-databases";
import { SYSTEM_DESIGN_LESSONS } from "./hero-system-design";
import { MOBILE_LESSONS } from "./hero-mobile";
import { CORE_SUBJECT_LESSONS } from "./core-subjects";
export type AcademicLesson = { id: string; courseId: string; module: number; title: string; outcome: string; minutes: number; lesson: string; example: string; task: string; questions: Question[]; terms: string[]; deep?: DeepLesson };
export const ACADEMIC_LESSONS: AcademicLesson[] = [
  {
    "id": "intro-se-1",
    "courseId": "intro-se",
    "module": 1,
    "title": "What makes software engineering different",
    "outcome": "Distinguish software engineering from simply writing code.",
    "minutes": 30,
    "lesson": "Programming implements instructions. Software engineering covers the whole life of a software system: understanding a need, deciding what to build, designing, implementing, testing, deploying, maintaining and eventually retiring it. Engineers balance quality, cost, schedule and risk. A small script may need little process, but software used by thousands needs reproducible releases, clear ownership and feedback.",
    "example": "A student registration system must not merely save a name. It must prevent duplicate registrations, protect student records and remain usable during registration week. Those requirements determine design and tests.",
    "task": "Take a familiar app and identify its users, three quality risks and one trade-off. Explain why code alone does not solve each risk.",
    "questions": [
      {
        "prompt": "Which activity is outside programming but central to engineering?",
        "options": [
          "Writing an if statement",
          "Planning recovery after failure",
          "Naming a variable"
        ],
        "answer": 1,
        "why": "Recovery planning protects users over the product lifecycle."
      },
      {
        "prompt": "What is a trade-off?",
        "options": [
          "A decision balancing competing goals",
          "A syntax error",
          "A guarantee of perfection"
        ],
        "answer": 0,
        "why": "Improving one quality may cost time or affect another."
      },
      {
        "prompt": "When does engineering end?",
        "options": [
          "After writing code",
          "After the first demo",
          "At retirement of the maintained system"
        ],
        "answer": 2,
        "why": "Software must be maintained throughout its useful life."
      }
    ],
    "terms": [
      "Lifecycle",
      "Trade-off",
      "Quality attribute"
    ]
  },
  {
    "id": "intro-se-2",
    "courseId": "intro-se",
    "module": 2,
    "title": "Development lifecycles",
    "outcome": "Describe lifecycle activities and feedback loops.",
    "minutes": 30,
    "lesson": "A lifecycle is the set of activities through which software evolves. Requirements define desired behavior; design chooses a solution; implementation creates it; verification checks conformance; deployment releases it; operation monitors it. These activities may repeat. Feedback from users can reveal errors in earlier assumptions. A release is not necessarily the end of a project.",
    "example": "A course portal starts with enrolment, then adds notifications after a pilot. Pilot feedback shows that students need an offline schedule; the team updates requirements and changes the design.",
    "task": "Draw a lifecycle for a campus timetable app. For each activity identify an output and a feedback signal.",
    "questions": [
      {
        "prompt": "What is a design output?",
        "options": [
          "A component diagram",
          "A random deadline",
          "A login password"
        ],
        "answer": 0,
        "why": "Diagrams communicate planned components and interfaces."
      },
      {
        "prompt": "What should happen when pilot users reveal a missing requirement?",
        "options": [
          "Ignore it",
          "Revisit requirements and design",
          "Delete the project"
        ],
        "answer": 1,
        "why": "Feedback helps correct assumptions."
      },
      {
        "prompt": "Which activity observes production failures?",
        "options": [
          "Naming variables",
          "Initial brainstorming only",
          "Operation and monitoring"
        ],
        "answer": 2,
        "why": "Operational monitoring detects real failures."
      }
    ],
    "terms": [
      "Lifecycle",
      "Verification",
      "Feedback loop"
    ]
  },
  {
    "id": "intro-se-3",
    "courseId": "intro-se",
    "module": 3,
    "title": "Requirements and stakeholders",
    "outcome": "Write measurable requirements from stakeholder needs.",
    "minutes": 30,
    "lesson": "A stakeholder is anyone affected by a system or its operation. Elicit needs by asking about actual workflows, constraints and problems. Functional requirements describe behavior; non-functional requirements describe measurable quality constraints. Acceptance criteria define observable conditions for success. Resolve conflicts and record assumptions before implementation.",
    "example": "Requirement: a student can see upcoming classes. Acceptance: after signing in, only their enrolled courses appear, ordered by start time, with a clear empty state if none exist. Quality: schedule loads within two seconds for 95% of requests under a defined workload.",
    "task": "Interview a peer about a campus problem; write three functional requirements, two measurable quality requirements and acceptance criteria.",
    "questions": [
      {
        "prompt": "Which is measurable?",
        "options": [
          "The app is nice",
          "The app should be modern",
          "95% of schedule requests finish within two seconds under the stated load"
        ],
        "answer": 2,
        "why": "A numerical target under specified conditions can be tested."
      },
      {
        "prompt": "Who is a stakeholder?",
        "options": [
          "Only developers",
          "Anyone affected by the system",
          "Only paying customers"
        ],
        "answer": 1,
        "why": "Users, operators and other affected groups can be stakeholders."
      },
      {
        "prompt": "What do acceptance criteria define?",
        "options": [
          "Observable conditions for success",
          "Programming syntax",
          "Secret credentials"
        ],
        "answer": 0,
        "why": "They make the intended behavior testable."
      }
    ],
    "terms": [
      "Stakeholder",
      "Functional requirement",
      "Acceptance criteria"
    ]
  },
  {
    "id": "intro-se-4",
    "courseId": "intro-se",
    "module": 4,
    "title": "Process models and delivery",
    "outcome": "Choose an iterative or predictive approach for a given project.",
    "minutes": 30,
    "lesson": "Predictive processes plan major stages ahead when scope and constraints are relatively stable. Iterative approaches revisit the solution in cycles; incremental approaches deliver usable slices. Agile emphasizes feedback, collaboration and responding to change, not a lack of planning. Safety, legal or contractual constraints may require formal review regardless of process.",
    "example": "A student society wants an event app with uncertain attendance. Release a small registration flow, gather feedback, then add attendance tracking. A regulated system may require formal traceability and approval at each release.",
    "task": "Compare predictive and incremental delivery for a library app. Select an approach, justify it and define the first useful increment.",
    "questions": [
      {
        "prompt": "What does incremental delivery mean?",
        "options": [
          "Delivering usable portions over time",
          "Skipping testing",
          "Building every feature at once"
        ],
        "answer": 0,
        "why": "Each increment provides usable capability."
      },
      {
        "prompt": "What does Agile emphasize?",
        "options": [
          "Never documenting anything",
          "Feedback and adaptation",
          "Avoiding users"
        ],
        "answer": 1,
        "why": "Feedback enables adaptation without eliminating discipline."
      },
      {
        "prompt": "When are formal approval gates useful?",
        "options": [
          "Never",
          "Only for small CSS changes",
          "When required by safety, regulation or contracts"
        ],
        "answer": 2,
        "why": "Formal controls can manage significant risk."
      }
    ],
    "terms": [
      "Predictive",
      "Iterative",
      "Incremental"
    ]
  },
  {
    "id": "intro-se-5",
    "courseId": "intro-se",
    "module": 5,
    "title": "Design and implementation",
    "outcome": "Separate responsibilities and define interfaces.",
    "minutes": 30,
    "lesson": "Design turns requirements into cooperating components. Cohesion describes how closely related a component's responsibilities are; coupling describes dependencies between components. Prefer focused modules and explicit contracts. Implementation should follow the design where useful, but new evidence may justify revising it. Keep changes small and readable.",
    "example": "A registration system has a validation module, enrolment service and repository. The service checks eligibility and delegates persistence. A test can replace the repository with a fake to check the rules independently.",
    "task": "Sketch modules for a course booking system and specify one input, output and failure case for each public interface.",
    "questions": [
      {
        "prompt": "Which is an example of high cohesion?",
        "options": [
          "One module containing all unrelated logic",
          "One module dedicated to enrolment rules",
          "Every function accessing every database table"
        ],
        "answer": 1,
        "why": "Closely related responsibilities make a module cohesive."
      },
      {
        "prompt": "Why define an interface?",
        "options": [
          "To document how components cooperate",
          "To guarantee no bugs",
          "To hide every error"
        ],
        "answer": 0,
        "why": "An interface establishes expected inputs, outputs and behavior."
      },
      {
        "prompt": "What should happen if evidence contradicts the design?",
        "options": [
          "Ignore it",
          "Rewrite everything immediately",
          "Review and revise the relevant design decision"
        ],
        "answer": 2,
        "why": "Design is a reasoned choice, not an irreversible rule."
      }
    ],
    "terms": [
      "Cohesion",
      "Coupling",
      "Interface"
    ]
  },
  {
    "id": "intro-se-6",
    "courseId": "intro-se",
    "module": 6,
    "title": "Testing and quality",
    "outcome": "Plan tests that address requirements and risk.",
    "minutes": 40,
    "lesson": "Verification asks whether the product meets specified requirements; validation asks whether it meets the real user need. Unit, integration and end-to-end tests check different scopes. Use normal, boundary and invalid inputs. A passing test suite is evidence for checked behavior, not a proof that every possible defect is absent.",
    "example": "A registration capacity of 30 needs tests at 29, 30 and 31 students. A separate concurrent-enrolment test checks that two requests cannot both take the final place.",
    "task": "Write a test plan for registration. Include expected results, a boundary case, an integration case and a concurrency risk.",
    "questions": [
      {
        "prompt": "Which inputs test the capacity boundary?",
        "options": [
          "1 and 2",
          "29, 30 and 31",
          "Only 100"
        ],
        "answer": 1,
        "why": "Values adjacent to the limit expose boundary defects."
      },
      {
        "prompt": "What is validation?",
        "options": [
          "Checking whether the real user need is met",
          "Changing CSS",
          "Compiling without errors"
        ],
        "answer": 0,
        "why": "Validation focuses on suitability for intended use."
      },
      {
        "prompt": "Which test checks cooperating modules?",
        "options": [
          "A spelling check",
          "A single isolated function only",
          "An integration test"
        ],
        "answer": 2,
        "why": "Integration tests observe interactions."
      }
    ],
    "terms": [
      "Verification",
      "Validation",
      "Regression test"
    ]
  },
  {
    "id": "intro-se-7",
    "courseId": "intro-se",
    "module": 7,
    "title": "Maintenance and evolution",
    "outcome": "Distinguish maintenance types and design a safe change.",
    "minutes": 40,
    "lesson": "Corrective maintenance fixes defects; adaptive maintenance responds to changed environments; perfective maintenance improves features or quality; preventive maintenance reduces future risk. Before changing existing software, understand its behavior, reproduce failures, add regression tests and review migration or rollback risks.",
    "example": "A university changes its grading policy. An engineer records the new rule, adds tests around grade boundaries, migrates only appropriate data and checks old reports against their original policy.",
    "task": "Classify four maintenance requests for a campus app and prepare a safe release plan for one.",
    "questions": [
      {
        "prompt": "Fixing an incorrect grade calculation is?",
        "options": [
          "Corrective maintenance",
          "Adaptive maintenance",
          "Retirement"
        ],
        "answer": 0,
        "why": "Corrective work resolves an existing defect."
      },
      {
        "prompt": "Updating software for a new operating environment is?",
        "options": [
          "Only cosmetic work",
          "Adaptive maintenance",
          "A unit test"
        ],
        "answer": 1,
        "why": "Adaptive work responds to changed environments."
      },
      {
        "prompt": "Why add regression tests before a fix?",
        "options": [
          "To erase history",
          "To avoid reproducing bugs",
          "To detect the failure again if it returns"
        ],
        "answer": 2,
        "why": "A regression test preserves evidence of the desired behavior."
      }
    ],
    "terms": [
      "Corrective",
      "Adaptive",
      "Preventive"
    ]
  },
  {
    "id": "intro-se-8",
    "courseId": "intro-se",
    "module": 8,
    "title": "Teamwork and version control",
    "outcome": "Use a reviewable team workflow.",
    "minutes": 40,
    "lesson": "Agree on a shared definition of done, task ownership and communication channel. Work in branches, make small commits, open a pull request and ask for review. Review behavior, tests, security and maintainability rather than personal style alone. Resolve conflicts with knowledge of both changes and rerun checks.",
    "example": "Two developers edit enrolment validation. They review the conflicting changes together, retain both correct requirements, add a test covering the combination and merge only after checks pass.",
    "task": "Create a practice pull request with a clear problem, change summary, test evidence and a request for specific feedback.",
    "questions": [
      {
        "prompt": "What should a review prioritize?",
        "options": [
          "Personal criticism",
          "Correctness, safety and maintainability",
          "Number of emojis"
        ],
        "answer": 1,
        "why": "Review improves the software, not judgments of the author."
      },
      {
        "prompt": "What is a useful commit?",
        "options": [
          "A focused, described change",
          "All unrelated edits with no message",
          "A copy of a secret file"
        ],
        "answer": 0,
        "why": "Focused changes make review and rollback easier."
      },
      {
        "prompt": "After resolving a merge conflict, what next?",
        "options": [
          "Delete tests",
          "Assume it is correct",
          "Run relevant checks again"
        ],
        "answer": 2,
        "why": "Combining changes can introduce new defects."
      }
    ],
    "terms": [
      "Commit",
      "Pull request",
      "Definition of done"
    ]
  },
  {
    "id": "intro-se-9",
    "courseId": "intro-se",
    "module": 9,
    "title": "Ethics and professional responsibility",
    "outcome": "Make reasoned choices about privacy, safety and accessibility.",
    "minutes": 40,
    "lesson": "Engineers owe duties to users and the public. Collect only data needed for a defined purpose; protect it, restrict access and avoid misleading claims. Consider people with disabilities and limited devices. Disclose risks through appropriate channels, record limitations and avoid deploying known unsafe behavior without responsible review.",
    "example": "A learning app wants to collect student location for attendance. If location is not needed to achieve the stated purpose, a less invasive attendance method may be preferable. The team records privacy risks and minimizes retention.",
    "task": "Write a short ethical risk assessment of an attendance app, including affected groups and three mitigations.",
    "questions": [
      {
        "prompt": "What is data minimization?",
        "options": [
          "Collect only data needed for a defined purpose",
          "Collect everything just in case",
          "Delete all user controls"
        ],
        "answer": 0,
        "why": "Less unnecessary data lowers privacy exposure."
      },
      {
        "prompt": "Which is responsible accessibility practice?",
        "options": [
          "Mouse-only navigation",
          "Keyboard access and clear labels",
          "Tiny unlabelled controls"
        ],
        "answer": 1,
        "why": "Accessible controls support more users."
      },
      {
        "prompt": "What should happen to a known serious safety risk?",
        "options": [
          "Hide it",
          "Ship without review",
          "Escalate and manage it before release"
        ],
        "answer": 2,
        "why": "Responsible engineering requires surfacing serious risks."
      }
    ],
    "terms": [
      "Data minimization",
      "Accessibility",
      "Professional duty"
    ]
  },
  {
    "id": "intro-se-10",
    "courseId": "intro-se",
    "module": 10,
    "title": "Technical documentation and handover",
    "outcome": "Produce useful documentation and release evidence.",
    "minutes": 45,
    "lesson": "Documentation helps someone operate or change software without guessing. A README explains purpose, setup, tests and limitations. API documentation describes requests, responses and errors. An architecture decision record captures context, alternatives and consequences. Operational instructions cover configuration, monitoring and recovery. Documentation should change with the software.",
    "example": "A new developer joins a timetable project and can run it from the README, understand why SQLite was chosen from an ADR, and reproduce the test command without needing private credentials.",
    "task": "Create a handover pack for your project: README, one ADR, a test report and known limitations. Ask a peer to follow the setup.",
    "questions": [
      {
        "prompt": "Which belongs in a README?",
        "options": [
          "Live production passwords",
          "Reproducible setup and test commands",
          "Unrelated screenshots only"
        ],
        "answer": 1,
        "why": "A README enables others to use and verify the project."
      },
      {
        "prompt": "What does an ADR preserve?",
        "options": [
          "A design decision and its reasoning",
          "Every user password",
          "Only a code screenshot"
        ],
        "answer": 0,
        "why": "ADRs explain why a decision was made."
      },
      {
        "prompt": "What proves a setup guide is useful?",
        "options": [
          "It is long",
          "It contains many buzzwords",
          "A fresh reader can follow it successfully"
        ],
        "answer": 2,
        "why": "Successful reproduction is evidence of useful documentation."
      }
    ],
    "terms": [
      "README",
      "ADR",
      "Handover"
    ]
  }
];
ACADEMIC_LESSONS.push(...[
  {
    "id": "algorithms-1",
    "courseId": "algorithms",
    "module": 1,
    "title": "Algorithm design",
    "outcome": "Develop precise, finite procedures with explicit contracts.",
    "minutes": 45,
    "lesson": "An algorithm describes how to transform valid input into an expected result. Define a precondition, a postcondition, and steps that terminate. Start with a straightforward correct procedure, then improve it if evidence shows a need. For an empty input, either define a meaningful result or reject it explicitly.",
    "example": "Find a maximum: reject an empty list; set best to the first value; scan the remaining values and replace best if a larger one appears. The final best is the maximum even when all inputs are negative.",
    "task": "Write an algorithm for the second largest distinct number; specify what happens for fewer than two distinct values.",
    "questions": [
      {
        "prompt": "Why initialize a maximum from the first item rather than zero?",
        "options": [
          "All inputs might be negative",
          "It makes sorting automatic",
          "It removes the need for a contract"
        ],
        "answer": 0,
        "why": "Zero may not belong to the input and would be incorrect for an all-negative list."
      },
      {
        "prompt": "What is a postcondition?",
        "options": [
          "A password",
          "The required property of the result",
          "The programming language"
        ],
        "answer": 1,
        "why": "A postcondition specifies what must hold after completion."
      }
    ],
    "terms": []
  },
  {
    "id": "algorithms-2",
    "courseId": "algorithms",
    "module": 2,
    "title": "Pseudocode and tracing",
    "outcome": "Express an algorithm independently of syntax and trace its state.",
    "minutes": 45,
    "lesson": "Pseudocode uses clear operations, loops and decisions without requiring a particular language. Indentation clarifies nesting. Trace variables after each iteration and compare the final result with the contract. This helps detect incorrect initial values and off-by-one errors.",
    "example": "SUM ← 0; FOR EACH x IN [3, 1, 4]: SUM ← SUM + x; RETURN SUM. Trace SUM: 0 → 3 → 4 → 8.",
    "task": "Write and trace pseudocode for counting scores at least 50, using [49, 50, 100] and an empty list.",
    "questions": [
      {
        "prompt": "What is the final SUM in the example?",
        "options": [
          "7",
          "8",
          "4"
        ],
        "answer": 1,
        "why": "The accumulator adds 3, 1 and 4 in order."
      },
      {
        "prompt": "What does a trace table show?",
        "options": [
          "Only the final output",
          "The author's name",
          "How variables change step by step"
        ],
        "answer": 2,
        "why": "Intermediate states reveal mistakes that a final result alone may hide."
      }
    ],
    "terms": []
  },
  {
    "id": "algorithms-3",
    "courseId": "algorithms",
    "module": 3,
    "title": "Correctness and invariants",
    "outcome": "Explain why an algorithm returns the intended result.",
    "minutes": 45,
    "lesson": "Testing samples helps find defects; reasoning about all valid inputs supports correctness. A loop invariant is a property true before and after each iteration. Show initialization, maintenance and how the invariant plus termination implies the postcondition. Also explain why the loop terminates.",
    "example": "For maximum search, the invariant is: best equals the largest of the items inspected so far. It starts true after reading the first item. Comparing each next item preserves it. After all items are inspected, best is the maximum.",
    "task": "State an invariant and termination argument for an algorithm counting negative numbers.",
    "questions": [
      {
        "prompt": "What must a loop invariant do?",
        "options": [
          "Hold before and after each iteration",
          "Be false at every iteration",
          "Contain only constants"
        ],
        "answer": 0,
        "why": "An invariant captures a property maintained throughout the loop."
      },
      {
        "prompt": "Do passing sample tests prove correctness for all possible inputs?",
        "options": [
          "Yes",
          "Not in general",
          "Only for Python"
        ],
        "answer": 1,
        "why": "Samples cover selected inputs, while proofs address a specified domain."
      }
    ],
    "terms": []
  },
  {
    "id": "algorithms-4",
    "courseId": "algorithms",
    "module": 4,
    "title": "Linear and binary searching",
    "outcome": "Choose and implement an appropriate search method.",
    "minutes": 45,
    "lesson": "Linear search checks elements one by one, requiring O(n) worst-case comparisons. Binary search halves a sorted search interval, requiring O(log n) comparisons for random-access arrays. Binary search depends on a consistent sorted order. Define whether to return any matching index, the first match or a not-found marker.",
    "example": "Search 7 in [1,3,5,7,9]: inspect middle 5, discard the lower half, inspect 7, return index 3. For an absent value, stop once low exceeds high.",
    "task": "Implement linear search and binary search returning -1 when absent. Test empty arrays, duplicates, first and last positions.",
    "questions": [
      {
        "prompt": "What is required for ordinary binary search?",
        "options": [
          "A sorted search space",
          "A network connection",
          "Exactly ten elements"
        ],
        "answer": 0,
        "why": "Halving is valid only when the ordering supports eliminating half."
      },
      {
        "prompt": "Which has O(log n) comparisons on sorted random-access data?",
        "options": [
          "Linear scan",
          "Binary search",
          "Nested loop"
        ],
        "answer": 1,
        "why": "Each comparison approximately halves the remaining interval."
      }
    ],
    "terms": []
  },
  {
    "id": "algorithms-5",
    "courseId": "algorithms",
    "module": 5,
    "title": "Sorting and stability",
    "outcome": "Compare elementary sorting methods and explain stability.",
    "minutes": 45,
    "lesson": "Insertion sort inserts each new item into the sorted prefix, with O(n²) worst-case and O(n) best-case time in its usual implementation. Merge sort divides, sorts and merges in O(n log n) time, typically using O(n) auxiliary space for arrays. A stable sort preserves the original relative order of records with equal keys.",
    "example": "Sort [(B,70),(A,90),(C,70)] by ascending score. A stable result is [(B,70),(C,70),(A,90)]; the tied records keep their original order.",
    "task": "Implement insertion sort and compare results with a library sort on sorted, reverse, duplicate and empty inputs.",
    "questions": [
      {
        "prompt": "What does stable sorting preserve?",
        "options": [
          "Original order of equal-key items",
          "All original indexes",
          "The input size only"
        ],
        "answer": 0,
        "why": "Stable sorting preserves the relative order of ties."
      },
      {
        "prompt": "What is standard merge sort worst-case time?",
        "options": [
          "O(n²)",
          "O(n log n)",
          "O(1)"
        ],
        "answer": 1,
        "why": "Each of O(log n) levels merges a total of O(n) elements."
      }
    ],
    "terms": []
  },
  {
    "id": "algorithms-6",
    "courseId": "algorithms",
    "module": 6,
    "title": "Recursion and base cases",
    "outcome": "Explain recursive calls, base cases and stack use.",
    "minutes": 45,
    "lesson": "Recursion solves a problem by invoking the same procedure on a smaller instance. A base case returns without another call. Progress toward the base case is essential. Every active call may consume stack space; iterative solutions often avoid deep call stacks. Do not assume recursion is automatically faster.",
    "example": "factorial(3) = 3 × factorial(2) = 3 × 2 × factorial(1) = 6, with factorial(0)=1 as a valid base case. Negative input is outside the contract.",
    "task": "Implement recursive and iterative factorial for nonnegative integers. Explain why both terminate and compare memory use.",
    "questions": [
      {
        "prompt": "Why is a base case needed?",
        "options": [
          "To avoid endless recursive calls",
          "To make every function O(1)",
          "To sort arguments"
        ],
        "answer": 0,
        "why": "A reachable base case stops recursion."
      },
      {
        "prompt": "For simple recursive factorial, what is typical stack growth?",
        "options": [
          "O(1)",
          "O(n)",
          "O(n²)"
        ],
        "answer": 1,
        "why": "There is one active call per smaller problem until the base case."
      }
    ],
    "terms": []
  },
  {
    "id": "algorithms-7",
    "courseId": "algorithms",
    "module": 7,
    "title": "Time complexity",
    "outcome": "Estimate how operations grow with input size.",
    "minutes": 45,
    "lesson": "Big-O expresses an asymptotic upper bound, not a precise clock time. Counting dominant operations is useful when input grows. A single loop over n elements is usually O(n); nested independent loops over n elements can be O(n²). Consecutive linear loops remain O(n). Discuss best, average and worst cases when relevant.",
    "example": "A duplicate check comparing every pair performs n(n−1)/2 comparisons in the worst case. Doubling n roughly quadruples the count for large n.",
    "task": "Compare a nested-loop duplicate check and a set-based approach. Measure on increasing inputs and state assumptions about hash operations.",
    "questions": [
      {
        "prompt": "What is the complexity of two consecutive O(n) loops?",
        "options": [
          "O(n²)",
          "O(n)",
          "O(log n)"
        ],
        "answer": 1,
        "why": "Their costs add rather than multiply."
      },
      {
        "prompt": "What does Big-O describe?",
        "options": [
          "An asymptotic upper bound",
          "The exact runtime in seconds",
          "The CPU model"
        ],
        "answer": 0,
        "why": "It describes growth up to constant factors for sufficiently large inputs."
      }
    ],
    "terms": []
  },
  {
    "id": "algorithms-8",
    "courseId": "algorithms",
    "module": 8,
    "title": "Space complexity",
    "outcome": "Distinguish auxiliary storage from input and output.",
    "minutes": 45,
    "lesson": "Space complexity measures memory growth. Auxiliary space excludes storage already used for input and usually excludes the required output. A running sum uses O(1) auxiliary space; copying an array needs O(n). Recursive calls also consume memory. A time-saving data structure may increase space usage.",
    "example": "For duplicate detection, a set storing every distinct value needs O(n) extra space in the worst case, but average-case membership tests can reduce repeated scans.",
    "task": "Compare the extra space of in-place reversal, copying reversal and recursive reversal for an array.",
    "questions": [
      {
        "prompt": "Which operation uses O(1) auxiliary space on an array?",
        "options": [
          "Swapping symmetric elements in place",
          "Creating a full copy",
          "Storing all items in a set"
        ],
        "answer": 0,
        "why": "A fixed number of temporary variables is independent of input size."
      },
      {
        "prompt": "Why might a set use more memory than nested comparisons?",
        "options": [
          "It stores previously seen values",
          "It duplicates the operating system",
          "It stores no values"
        ],
        "answer": 0,
        "why": "The set trades additional storage for faster membership checks."
      }
    ],
    "terms": []
  },
  {
    "id": "algorithms-9",
    "courseId": "algorithms",
    "module": 9,
    "title": "Algorithm comparison",
    "outcome": "Select algorithms using input characteristics and measurements.",
    "minutes": 45,
    "lesson": "Consider correctness, constraints, input size, data distribution, memory and implementation complexity. Worst-case bounds matter for strict latency requirements. Benchmark with representative and adversarial inputs, repeat measurements and separate setup from execution. Prefer clear implementations when performance differences are irrelevant.",
    "example": "For ten unsorted items with one search, sorting first may be unnecessary. For many searches on the same stable data, sorting once and using binary search may pay off.",
    "task": "Compare search choices for 20 unsorted records queried once and 100,000 sorted records queried repeatedly. Explain setup cost and memory.",
    "questions": [
      {
        "prompt": "What matters besides asymptotic time?",
        "options": [
          "Memory, constraints and implementation cost",
          "Only variable names",
          "Only language popularity"
        ],
        "answer": 0,
        "why": "Engineering choices depend on more than one metric."
      },
      {
        "prompt": "When can sorting once be worthwhile?",
        "options": [
          "When the data will be searched repeatedly",
          "When no search is required",
          "When sorting breaks the data contract"
        ],
        "answer": 0,
        "why": "A one-time cost can reduce repeated query work."
      }
    ],
    "terms": []
  },
  {
    "id": "algorithms-10",
    "courseId": "algorithms",
    "module": 10,
    "title": "Problem-solving strategies",
    "outcome": "Choose brute force, divide and conquer, greedy or dynamic programming appropriately.",
    "minutes": 60,
    "lesson": "Brute force explores candidates directly. Divide and conquer splits independent subproblems and combines results. Greedy algorithms make locally preferred choices and need justification for global correctness. Dynamic programming stores solutions to overlapping subproblems and depends on an appropriate recurrence. Not every problem fits every strategy.",
    "example": "For coins [1,3,4] and target 6, greedy largest-first chooses 4+1+1 (three coins), while 3+3 uses two. This counterexample disproves the general greedy rule for arbitrary coin systems.",
    "task": "Write a recurrence for the minimum number of coins for nonnegative targets and positive denominations including 1. Compute the answer for target 6 by hand.",
    "questions": [
      {
        "prompt": "Does a locally best greedy choice always give the best global solution?",
        "options": [
          "Yes",
          "No; it needs a correctness argument",
          "Only for large inputs"
        ],
        "answer": 1,
        "why": "The coin counterexample shows why local choices can fail."
      },
      {
        "prompt": "When is dynamic programming especially useful?",
        "options": [
          "When subproblems overlap",
          "When there are no subproblems",
          "When input is always empty"
        ],
        "answer": 0,
        "why": "Stored results avoid recomputing overlapping states."
      }
    ],
    "terms": []
  }
]);
ACADEMIC_LESSONS.push(...[
  {
    "id": "dbms-1",
    "courseId": "dbms",
    "module": 1,
    "title": "Database concepts",
    "outcome": "Explain persistence, schemas and integrity.",
    "minutes": 45,
    "lesson": "A database stores structured information persistently. A DBMS manages storage, retrieval, concurrency and access control. A schema describes structure and constraints; records are the actual data. Use a database rather than scattered files when multiple operations must preserve shared rules.",
    "example": "A university stores students, courses and enrolments separately. The DBMS can reject duplicate registrations and provide consistent results while multiple students register.",
    "task": "List three data entities for a library, two integrity rules, and a reason a shared DBMS is preferable to a spreadsheet.",
    "questions": [
      {
        "prompt": "Which describes a schema?",
        "options": [
          "The rules and structure of stored data",
          "Only a backup file",
          "A user's password"
        ],
        "answer": 0,
        "why": "A schema defines tables, fields and constraints."
      }
    ],
    "terms": []
  },
  {
    "id": "dbms-2",
    "courseId": "dbms",
    "module": 2,
    "title": "Relational models",
    "outcome": "Model rows, columns and relations.",
    "minutes": 45,
    "lesson": "A relation is represented by a table with named attributes and rows. A candidate key uniquely identifies a row; a primary key is the chosen candidate. A foreign key references a candidate key in another or the same table. SQL tables may contain duplicates unless constrained.",
    "example": "Students(student_id, name), Courses(course_id, title), Enrolments(student_id, course_id). The enrolment pair uniquely identifies a registration.",
    "task": "Write schemas for books, members and loans, selecting keys and explaining whether a book may have multiple physical copies.",
    "questions": [
      {
        "prompt": "What identifies a row uniquely?",
        "options": [
          "Any nonempty column",
          "A candidate key",
          "A table name"
        ],
        "answer": 1,
        "why": "Candidate keys uniquely identify records."
      }
    ],
    "terms": []
  },
  {
    "id": "dbms-3",
    "courseId": "dbms",
    "module": 3,
    "title": "Entity-relationship diagrams",
    "outcome": "Represent cardinality and optionality.",
    "minutes": 45,
    "lesson": "Entities represent meaningful objects. Relationships describe associations; cardinality distinguishes one-to-one, one-to-many and many-to-many. Optionality specifies whether participation is required. Resolve many-to-many relationships with an associative table in a relational schema.",
    "example": "One student may have many enrolments, and one course may have many enrolments. Each enrolment must refer to exactly one student and one course.",
    "task": "Draw an ER diagram for orders and products, including quantities, cardinalities and optionality.",
    "questions": [
      {
        "prompt": "How do you represent many-to-many in relational tables?",
        "options": [
          "Duplicate every row",
          "Remove all keys",
          "Introduce an associative table"
        ],
        "answer": 2,
        "why": "An associative table stores the individual relationships."
      }
    ],
    "terms": []
  },
  {
    "id": "dbms-4",
    "courseId": "dbms",
    "module": 4,
    "title": "SQL queries",
    "outcome": "Select specific columns and understand SQL result sets.",
    "minutes": 45,
    "lesson": "SELECT retrieves data. FROM identifies the source. Explicit column selection makes contracts clearer than SELECT *. DISTINCT removes duplicate result rows. SQL uses NULL for missing or unknown information; comparisons involving NULL generally evaluate to unknown.",
    "example": "SELECT name FROM students; returns the name column. SELECT DISTINCT course_id FROM enrolments; returns each course identifier once.",
    "task": "Write queries that retrieve student names and distinct course identifiers. Explain why SELECT * can be unsuitable in an API.",
    "questions": [
      {
        "prompt": "What does DISTINCT do?",
        "options": [
          "Deletes database rows",
          "Removes duplicate result rows",
          "Creates a table"
        ],
        "answer": 1,
        "why": "DISTINCT affects the query result, not stored rows."
      }
    ],
    "terms": []
  },
  {
    "id": "dbms-5",
    "courseId": "dbms",
    "module": 5,
    "title": "Filtering and sorting",
    "outcome": "Apply predicates, null checks and deterministic ordering.",
    "minutes": 45,
    "lesson": "WHERE filters rows according to a condition; SQL keeps rows where the predicate is true. Use IS NULL to check missing values, not = NULL. ORDER BY sorts the result, and adding a unique tie-breaker makes order deterministic.",
    "example": "SELECT name, score FROM results WHERE score >= 50 ORDER BY score DESC, student_id ASC; returns passing results ranked by score.",
    "task": "Write a query selecting failed scores, excluding missing values and ordering by score then student ID.",
    "questions": [
      {
        "prompt": "Which predicate detects missing values?",
        "options": [
          "score = NULL",
          "score == ''",
          "score IS NULL"
        ],
        "answer": 2,
        "why": "IS NULL tests whether a value is NULL."
      }
    ],
    "terms": []
  },
  {
    "id": "dbms-6",
    "courseId": "dbms",
    "module": 6,
    "title": "Joins",
    "outcome": "Combine records and preserve unmatched rows when needed.",
    "minutes": 45,
    "lesson": "An INNER JOIN returns matching rows from both sides. LEFT JOIN also preserves rows from the left side when no right-hand match exists, filling right-hand columns with NULL. Multiple matching records can produce multiple output rows. Join on the intended relationship, usually a key.",
    "example": "SELECT s.name, e.course_id FROM students s LEFT JOIN enrolments e ON e.student_id = s.student_id; lists students even without registrations.",
    "task": "Write an inner join for students and course titles, then modify it to preserve students who have no enrolments.",
    "questions": [
      {
        "prompt": "Which join preserves unmatched left rows?",
        "options": [
          "LEFT JOIN",
          "INNER JOIN",
          "A cross join only"
        ],
        "answer": 0,
        "why": "A left join retains rows from its left input."
      }
    ],
    "terms": []
  },
  {
    "id": "dbms-7",
    "courseId": "dbms",
    "module": 7,
    "title": "Aggregation",
    "outcome": "Summarize groups using aggregate functions.",
    "minutes": 45,
    "lesson": "COUNT(*) counts result rows. COUNT(column) ignores NULL values in that column. SUM, AVG, MIN and MAX summarize values. GROUP BY defines groups, WHERE filters rows before grouping, and HAVING filters groups after aggregation.",
    "example": "SELECT course_id, COUNT(*) AS registrations FROM enrolments GROUP BY course_id HAVING COUNT(*) >= 2; reports courses with at least two registrations.",
    "task": "Write a query returning the average score per course and only include courses with at least three non-null scores.",
    "questions": [
      {
        "prompt": "Which clause filters aggregate groups?",
        "options": [
          "WHERE",
          "HAVING",
          "FROM"
        ],
        "answer": 1,
        "why": "HAVING is evaluated for grouped results."
      }
    ],
    "terms": []
  },
  {
    "id": "dbms-8",
    "courseId": "dbms",
    "module": 8,
    "title": "Normalisation",
    "outcome": "Reduce redundancy and update anomalies.",
    "minutes": 45,
    "lesson": "First normal form avoids repeating groups and represents individual values consistently. Second normal form removes partial dependencies on a proper subset of a candidate key for non-prime attributes. Third normal form requires that for each nontrivial functional dependency X → A, X is a superkey or A is part of some candidate key. Practically, avoid storing unrelated facts repeatedly in a relationship table.",
    "example": "In Enrolments(student_id, course_id, student_name, course_title), student_name depends on student_id and course_title on course_id. Move names and titles into Students and Courses.",
    "task": "Normalize a table containing order_id, product_id, product_name, quantity and order_date into separate relations.",
    "questions": [
      {
        "prompt": "Why normalize a repeated product name?",
        "options": [
          "To increase duplicate data",
          "To eliminate all joins",
          "To reduce inconsistent updates"
        ],
        "answer": 2,
        "why": "A single authoritative product record avoids conflicting copies."
      }
    ],
    "terms": []
  },
  {
    "id": "dbms-9",
    "courseId": "dbms",
    "module": 9,
    "title": "Keys and constraints",
    "outcome": "Enforce rules independently of application code.",
    "minutes": 45,
    "lesson": "PRIMARY KEY uniquely identifies rows and disallows null keys in standard relational modeling. FOREIGN KEY enforces valid references. UNIQUE prevents duplicate values under database-specific null rules. NOT NULL requires a value, and CHECK enforces an expression subject to SQL's null semantics. Use both NOT NULL and CHECK when a value is mandatory and restricted.",
    "example": "CREATE TABLE results (student_id INTEGER NOT NULL, score INTEGER NOT NULL CHECK(score BETWEEN 0 AND 100)); rejects missing and out-of-range scores.",
    "task": "Design constraints for enrolment so duplicates and orphan records are rejected. Explain how application validation complements constraints.",
    "questions": [
      {
        "prompt": "Which constraint prevents an orphan reference?",
        "options": [
          "FOREIGN KEY",
          "ORDER BY",
          "SELECT"
        ],
        "answer": 0,
        "why": "A foreign key enforces referential integrity when enabled."
      }
    ],
    "terms": []
  },
  {
    "id": "dbms-10",
    "courseId": "dbms",
    "module": 10,
    "title": "Transactions",
    "outcome": "Explain atomicity, consistency, isolation and durability.",
    "minutes": 45,
    "lesson": "A transaction groups operations. Atomicity means all its changes commit or none do. Consistency means transactions preserve defined rules; isolation controls how concurrent transactions interact; durability protects committed data according to the database's guarantees. Isolation levels differ, so concurrent workflows need deliberate design.",
    "example": "Transfer 100 units between accounts: begin a transaction, check funds, debit one account, credit the other, commit. On failure roll back the changes.",
    "task": "Design a transaction for the last available course place. Explain how concurrent enrolment could oversell seats and how locking or a constraint helps.",
    "questions": [
      {
        "prompt": "Which property ensures all-or-nothing changes?",
        "options": [
          "Durability",
          "Atomicity",
          "Ordering"
        ],
        "answer": 1,
        "why": "Atomicity prevents a partial transaction from becoming permanent."
      }
    ],
    "terms": []
  },
  {
    "id": "dbms-11",
    "courseId": "dbms",
    "module": 11,
    "title": "Indexes",
    "outcome": "Explain index trade-offs and appropriate key selection.",
    "minutes": 45,
    "lesson": "An index is an auxiliary structure that accelerates some lookups and ordered access. It consumes storage and can increase write costs. Composite index column order matters. The optimizer may choose a scan for small tables or low-selectivity predicates. Index usefulness depends on the query and engine.",
    "example": "CREATE INDEX idx_enrolments_course ON enrolments(course_id); may help queries retrieving registrations for one course.",
    "task": "Choose indexes for a workload filtering by course_id and sorting by enrolled_at. Explain the read/write trade-off.",
    "questions": [
      {
        "prompt": "Why not index every column?",
        "options": [
          "Indexes always slow reads",
          "Indexes remove all constraints",
          "Indexes require storage and maintenance on writes"
        ],
        "answer": 2,
        "why": "Unnecessary indexes increase cost without guaranteed benefits."
      }
    ],
    "terms": []
  },
  {
    "id": "dbms-12",
    "courseId": "dbms",
    "module": 12,
    "title": "Query performance",
    "outcome": "Inspect query plans and measure realistic workloads.",
    "minutes": 50,
    "lesson": "Use an engine's query-plan tools, such as EXPLAIN, to understand scanning, joining and sorting. Measure actual workloads with representative data. Avoid N+1 queries by batching or appropriate joins. Use pagination and return only needed columns. Never assume an index is used just because it exists.",
    "example": "Instead of querying every student's enrolments separately, retrieve the relevant records with a join or batched query. Compare plan and timings before and after.",
    "task": "Write a list-page query with stable ordering and a limit. Explain how you would test latency using realistic sample data.",
    "questions": [
      {
        "prompt": "What does EXPLAIN help inspect?",
        "options": [
          "The query execution plan",
          "A student's password",
          "The UI colour palette"
        ],
        "answer": 0,
        "why": "A plan reveals the optimizer's intended operations."
      }
    ],
    "terms": []
  }
]);
const DBMS_EXTRA: Question[] = [
  {
    "prompt": "What does the DBMS do when two users write shared data?",
    "options": [
      "Automatically makes every application correct",
      "Provides mechanisms to coordinate concurrent access",
      "Always accepts conflicting writes"
    ],
    "answer": 1,
    "why": "Concurrency mechanisms help coordinate operations; application rules still need deliberate design."
  },
  {
    "prompt": "Which key identifies a specific enrolment in the example?",
    "options": [
      "The pair (student_id, course_id)",
      "The course title alone",
      "The student's name alone"
    ],
    "answer": 0,
    "why": "Both IDs together distinguish a student's registration for a specific course."
  },
  {
    "prompt": "A loan must reference exactly one member. What does that express?",
    "options": [
      "A color choice",
      "An optional member relationship",
      "Mandatory participation on the loan side"
    ],
    "answer": 2,
    "why": "Every loan must be associated with a member."
  },
  {
    "prompt": "Why select explicit columns in an API query?",
    "options": [
      "To define a clear result and limit unnecessary exposure",
      "To remove all database constraints",
      "To guarantee an index is used"
    ],
    "answer": 0,
    "why": "Explicit columns avoid accidental disclosure when new columns are added."
  },
  {
    "prompt": "How can you make ordering deterministic when scores tie?",
    "options": [
      "Use DISTINCT on every row",
      "Add a unique tie-breaker to ORDER BY",
      "Remove ORDER BY"
    ],
    "answer": 1,
    "why": "A unique secondary ordering key removes ambiguity among equal scores."
  },
  {
    "prompt": "A student has two enrolments. How many matching join rows are produced for that student?",
    "options": [
      "Always one",
      "Zero",
      "Two"
    ],
    "answer": 2,
    "why": "A join produces a row for each matching pair."
  },
  {
    "prompt": "Which counts only non-null scores?",
    "options": [
      "COUNT(*)",
      "COUNT(score)",
      "SUM(score)"
    ],
    "answer": 1,
    "why": "COUNT(column) skips null values."
  },
  {
    "prompt": "In an enrolment table, what should student_name depend on?",
    "options": [
      "student_id",
      "course_title",
      "The row's physical position"
    ],
    "answer": 0,
    "why": "Student name is a fact about the student, not the enrolment relationship."
  },
  {
    "prompt": "Which combination rejects both absent and out-of-range scores?",
    "options": [
      "ORDER BY and SELECT",
      "CHECK alone in every SQL engine",
      "NOT NULL and CHECK"
    ],
    "answer": 2,
    "why": "A CHECK expression may accept unknown results; NOT NULL explicitly rejects missing scores."
  },
  {
    "prompt": "Two students request the final seat simultaneously. What is necessary?",
    "options": [
      "A concurrency-safe operation that enforces the capacity rule",
      "Only a frontend button",
      "Two independent unchecked inserts"
    ],
    "answer": 0,
    "why": "Server/database enforcement must preserve the capacity rule under concurrent requests."
  },
  {
    "prompt": "Does creating an index guarantee that the optimizer will use it?",
    "options": [
      "Yes, for every query",
      "No, the optimizer chooses based on the query and estimated cost",
      "Only if the table is empty"
    ],
    "answer": 1,
    "why": "An index can be available without being the cheapest plan."
  },
  {
    "prompt": "What is an N+1 query pattern?",
    "options": [
      "A single query returning one row",
      "A transaction with a rollback",
      "One query for a list followed by an additional query for each item"
    ],
    "answer": 2,
    "why": "Repeated per-item queries can introduce avoidable round trips."
  }
];
for (const l of ACADEMIC_LESSONS) if (l.courseId==="dbms") l.questions.push(DBMS_EXTRA[l.module-1]);
ACADEMIC_LESSONS.push(...[
  {
    "id": "data-structures-1",
    "courseId": "data-structures",
    "module": 1,
    "title": "Arrays",
    "outcome": "Use contiguous indexed sequences and distinguish access from insertion cost.",
    "minutes": 45,
    "lesson": "An array stores elements in an indexed sequence. With random-access arrays, reading an index is constant-time; inserting at the front generally requires shifting elements. Dynamic arrays can grow, with amortized constant-time append under a typical growth policy.",
    "example": "For [10,20,30], index 1 contains 20. Inserting 5 at index 0 shifts three elements.",
    "task": "Implement an array-based task list; test insertion at the beginning, end and an invalid index.",
    "questions": [
      {
        "prompt": "What is typical random-access array lookup cost?",
        "options": [
          "O(n)",
          "O(1)",
          "O(n²)"
        ],
        "answer": 1,
        "why": "An index directly identifies the element in a random-access array."
      }
    ],
    "terms": []
  },
  {
    "id": "data-structures-2",
    "courseId": "data-structures",
    "module": 2,
    "title": "Linked lists",
    "outcome": "Explain links, traversal and insertion costs.",
    "minutes": 45,
    "lesson": "A linked list consists of nodes that refer to the next node, and sometimes the previous node. Access by position requires traversal. Insertion after a known node can be constant-time, but finding that node may require linear time. Every link must remain valid after an update.",
    "example": "A → B → C. Insert D after A by setting D.next to B, then A.next to D.",
    "task": "Implement singly linked insertion and deletion. Test empty lists, head deletion and absent keys.",
    "questions": [
      {
        "prompt": "What is the cost of finding an arbitrary position in a singly linked list?",
        "options": [
          "O(n)",
          "O(1) always",
          "O(log n) always"
        ],
        "answer": 0,
        "why": "Nodes must be followed sequentially."
      }
    ],
    "terms": []
  },
  {
    "id": "data-structures-3",
    "courseId": "data-structures",
    "module": 3,
    "title": "Stacks",
    "outcome": "Apply last-in, first-out ordering.",
    "minutes": 45,
    "lesson": "A stack supports push, pop and peek at one end. Underflow occurs when attempting to remove from an empty stack. Function calls, undo histories and matching nested delimiters are examples. Suitable implementations provide constant-time endpoint operations.",
    "example": "Push 1,2,3; pop returns 3, then 2, then 1.",
    "task": "Implement balanced-parentheses checking using a stack. Test empty input, unmatched close and incorrect nesting.",
    "questions": [
      {
        "prompt": "Which removal order is a stack?",
        "options": [
          "First in first out",
          "Random",
          "Last in first out"
        ],
        "answer": 2,
        "why": "The most recently inserted item is removed first."
      }
    ],
    "terms": []
  },
  {
    "id": "data-structures-4",
    "courseId": "data-structures",
    "module": 4,
    "title": "Queues",
    "outcome": "Apply first-in, first-out ordering.",
    "minutes": 45,
    "lesson": "A queue inserts at the rear and removes from the front. A circular buffer or linked queue avoids shifting every element on removal. A bounded queue must handle overflow; removing from an empty queue must handle underflow.",
    "example": "Enqueue A, B, C; dequeue returns A, then B, then C.",
    "task": "Implement a circular queue of capacity four and test wraparound, empty and full states.",
    "questions": [
      {
        "prompt": "What is the purpose of a circular buffer?",
        "options": [
          "Avoid moving all remaining items on each dequeue",
          "Sort every item",
          "Force last-in first-out"
        ],
        "answer": 0,
        "why": "Indices wrap around a fixed array without shifting stored values."
      }
    ],
    "terms": []
  },
  {
    "id": "data-structures-5",
    "courseId": "data-structures",
    "module": 5,
    "title": "Trees",
    "outcome": "Represent parent-child relationships and traversals.",
    "minutes": 45,
    "lesson": "A tree is a connected acyclic structure. A rooted tree has a designated root; a child has one parent. Leaves have no children. Depth counts edges from the root; height measures the longest downward path. Trees model hierarchies and expression structure.",
    "example": "Root A has children B and C; B has child D. D has depth 2.",
    "task": "Draw a directory hierarchy. Label the root, leaves, depth and height; write a traversal.",
    "questions": [
      {
        "prompt": "What is a leaf?",
        "options": [
          "A node with no children",
          "Every root",
          "A node with two parents"
        ],
        "answer": 0,
        "why": "A leaf has no descendants through children."
      }
    ],
    "terms": []
  },
  {
    "id": "data-structures-6",
    "courseId": "data-structures",
    "module": 6,
    "title": "Binary search trees",
    "outcome": "Maintain ordered keys and understand height.",
    "minutes": 45,
    "lesson": "A binary search tree orders keys so smaller keys belong to the left subtree and larger keys to the right, under a unique-key convention. Search and insertion follow comparisons. Time depends on height; an unbalanced tree can have linear height.",
    "example": "Insert 8,3,10,1,6. Searching 6 visits 8,3,6.",
    "task": "Implement insert and search; compare height after inserting sorted versus mixed-order keys.",
    "questions": [
      {
        "prompt": "What can happen when keys are inserted in sorted order into an ordinary unbalanced BST?",
        "options": [
          "Height is always logarithmic",
          "The tree may become a chain",
          "All keys disappear"
        ],
        "answer": 1,
        "why": "Each key may become the child of the previous one."
      }
    ],
    "terms": []
  },
  {
    "id": "data-structures-7",
    "courseId": "data-structures",
    "module": 7,
    "title": "Heaps",
    "outcome": "Use priority ordering efficiently.",
    "minutes": 45,
    "lesson": "A binary min-heap maintains parent values no greater than their children and is usually represented as a complete binary tree in an array. The smallest value is at the root. Insertion and removal restore the heap property by moving values along a path.",
    "example": "In [2,5,4,9], root 2 is the minimum. Remove it, move the last value to the root and sift down.",
    "task": "Implement a min-heap priority queue; test duplicate priorities and empty removal.",
    "questions": [
      {
        "prompt": "What is guaranteed at the root of a min-heap?",
        "options": [
          "The smallest value",
          "The largest value",
          "A fully sorted array"
        ],
        "answer": 0,
        "why": "The heap property makes the root minimal without requiring full sorting."
      }
    ],
    "terms": []
  },
  {
    "id": "data-structures-8",
    "courseId": "data-structures",
    "module": 8,
    "title": "Hash tables",
    "outcome": "Explain hashing, collisions and expected performance.",
    "minutes": 45,
    "lesson": "A hash table maps keys to buckets. Different keys can collide. Chaining and open addressing are ways to resolve collisions. With a suitable hash and controlled load, expected lookup can be constant-time; worst-case behavior may be linear.",
    "example": "Keys hashing to bucket 3 can be stored in a list at bucket 3, with exact-key comparison on lookup.",
    "task": "Implement a small separate-chaining map and force collisions to test correctness.",
    "questions": [
      {
        "prompt": "Why compare actual keys after finding a hash bucket?",
        "options": [
          "Hashes uniquely identify every possible key",
          "Different keys can collide",
          "Keys must always be numeric"
        ],
        "answer": 1,
        "why": "Hash collisions require exact-key comparison."
      }
    ],
    "terms": []
  },
  {
    "id": "data-structures-9",
    "courseId": "data-structures",
    "module": 9,
    "title": "Graphs",
    "outcome": "Model connected entities with edges.",
    "minutes": 45,
    "lesson": "A graph has vertices and edges. Edges may be directed or undirected, weighted or unweighted. Adjacency lists use space proportional to vertices plus edges; a full adjacency matrix uses quadratic space and offers direct edge lookup.",
    "example": "A campus map can use buildings as vertices and walking paths as weighted undirected edges.",
    "task": "Represent a five-node graph with an adjacency list and matrix, then compare their storage.",
    "questions": [
      {
        "prompt": "Which representation is often space-efficient for sparse graphs?",
        "options": [
          "Adjacency list",
          "Always a full matrix",
          "A single scalar"
        ],
        "answer": 0,
        "why": "Sparse lists store only existing edges plus vertices."
      }
    ],
    "terms": []
  },
  {
    "id": "data-structures-10",
    "courseId": "data-structures",
    "module": 10,
    "title": "Traversal algorithms",
    "outcome": "Compare breadth-first and depth-first traversal.",
    "minutes": 45,
    "lesson": "Breadth-first search uses a queue and visits layers outward from a start. It finds shortest paths measured by edge count in an unweighted graph. Depth-first search explores a branch before backtracking, using a stack or recursion. A visited set prevents cycles from causing endless revisits.",
    "example": "For edges A-B, A-C, B-D, BFS from A visits A, then B and C, then D (with the stated neighbor order).",
    "task": "Implement BFS and DFS with a visited set. Test a cyclic and disconnected graph.",
    "questions": [
      {
        "prompt": "Which algorithm finds shortest unweighted paths?",
        "options": [
          "Breadth-first search",
          "Every depth-first traversal",
          "Bubble sort"
        ],
        "answer": 0,
        "why": "BFS reaches vertices in nondecreasing edge distance."
      }
    ],
    "terms": []
  },
  {
    "id": "data-structures-11",
    "courseId": "data-structures",
    "module": 11,
    "title": "Data structure selection",
    "outcome": "Choose structures according to workload and constraints.",
    "minutes": 50,
    "lesson": "Start with required operations and invariants. A list suits ordered traversal, a hash map suits key lookup, a heap suits repeated priority removal and a graph suits relationships. Consider memory, ordering, worst-case latency, update frequency and implementation complexity.",
    "example": "A scheduler that repeatedly takes the earliest deadline can use a min-heap keyed by deadline instead of sorting every time.",
    "task": "Choose structures for a browser undo history, hospital appointment queue, word-frequency counter and route network; justify each.",
    "questions": [
      {
        "prompt": "Which structure suits repeated minimum-priority removal?",
        "options": [
          "A stack",
          "A min-heap",
          "An unsorted list with no search"
        ],
        "answer": 1,
        "why": "A min-heap supports efficient minimum extraction."
      }
    ],
    "terms": []
  },
  {
    "id": "data-structures-12",
    "courseId": "data-structures",
    "module": 12,
    "title": "Performance analysis",
    "outcome": "Measure operations and distinguish bounds from observations.",
    "minutes": 50,
    "lesson": "Use asymptotic analysis to predict growth and benchmarks to examine specific implementations. Include representative input sizes and patterns, repeat runs, separate setup from the measured operation and report variability. Avoid comparing different contracts.",
    "example": "Compare array membership by scanning and hash-set membership on the same values; include set construction cost for one-off use.",
    "task": "Benchmark membership across growing input sizes and explain when building a set is worth the setup cost.",
    "questions": [
      {
        "prompt": "Why include data structure construction cost?",
        "options": [
          "It can dominate one-off workloads",
          "It never matters",
          "It changes Big-O into exact seconds"
        ],
        "answer": 0,
        "why": "The total task cost includes setup as well as lookup."
      }
    ],
    "terms": []
  }
]);
ACADEMIC_LESSONS.push(...[
  {
    "id": "prog2-1",
    "courseId": "prog2",
    "module": 1,
    "title": "Advanced functions",
    "outcome": "Design functions that preserve clear contracts.",
    "minutes": 45,
    "lesson": "Functions can accept other functions, return functions and use default or keyword arguments. Avoid mutable default arguments in Python because the same object is reused across calls. A function should specify input assumptions, outputs and side effects.",
    "example": "def add_item(item, items=None):\n    if items is None: items = []\n    return items + [item]",
    "task": "Create a function that filters a list using a supplied predicate; test empty lists and two predicates.",
    "questions": [
      {
        "prompt": "Why use None rather than [] as a mutable default?",
        "options": [
          "To avoid sharing the same list across calls",
          "To make the result always empty",
          "To disable recursion"
        ],
        "answer": 0,
        "why": "Python evaluates default argument expressions when defining a function."
      }
    ],
    "terms": []
  },
  {
    "id": "prog2-2",
    "courseId": "prog2",
    "module": 2,
    "title": "Recursion",
    "outcome": "Use recursive decomposition and justify termination.",
    "minutes": 45,
    "lesson": "Recursive functions need a base case and a smaller subproblem. Each call has its own local state. Recursion can express tree operations naturally, but deep recursion consumes stack space.",
    "example": "def total(xs):\n    if not xs: return 0\n    return xs[0] + total(xs[1:])\n# Slicing also allocates lists; an index or loop avoids copies.",
    "task": "Implement recursive binary search with explicit low and high bounds. Test absent targets and empty input.",
    "questions": [
      {
        "prompt": "What makes a recursive algorithm terminate?",
        "options": [
          "Calling itself indefinitely",
          "Reaching a base case through progress",
          "Using global variables"
        ],
        "answer": 1,
        "why": "Every recursive path needs progress toward a terminating case."
      }
    ],
    "terms": []
  },
  {
    "id": "prog2-3",
    "courseId": "prog2",
    "module": 3,
    "title": "Modular programming",
    "outcome": "Split programs into modules with focused responsibilities.",
    "minutes": 45,
    "lesson": "A module groups related definitions. Imports allow modules to reuse public functions and classes. Avoid circular dependencies by separating shared contracts and moving unrelated side effects out of imports. A main guard can prevent command-line code from running on import.",
    "example": "# app.py\nfrom grades import average\nif __name__ == '__main__':\n    print(average([70, 80]))",
    "task": "Create grades.py and app.py with an importable average function and an entry point.",
    "questions": [
      {
        "prompt": "What is a main guard useful for?",
        "options": [
          "Automatically installing packages",
          "Making all variables global",
          "Preventing entry-point code from running when imported"
        ],
        "answer": 2,
        "why": "The guard distinguishes execution as a script from importing its definitions."
      }
    ],
    "terms": []
  },
  {
    "id": "prog2-4",
    "courseId": "prog2",
    "module": 4,
    "title": "More complex data structures",
    "outcome": "Combine dictionaries, lists and sets for practical models.",
    "minutes": 45,
    "lesson": "Nested structures represent entities and relationships. Use stable keys for lookup, lists for ordered records, and sets for membership. Validate structure before reading it and decide what duplicate keys mean.",
    "example": "students = {1: {'name': 'Ada', 'courses': {'DBMS', 'Web'}}}\n# Membership: 'Web' in students[1]['courses']",
    "task": "Implement enrolment, withdrawal and membership operations. Reject unknown student IDs and duplicate enrolments.",
    "questions": [
      {
        "prompt": "Which structure best represents unique course IDs for each student?",
        "options": [
          "Set",
          "A string of repeated names",
          "A floating-point number"
        ],
        "answer": 0,
        "why": "A set represents membership without duplicates."
      }
    ],
    "terms": []
  },
  {
    "id": "prog2-5",
    "courseId": "prog2",
    "module": 5,
    "title": "Object-oriented programming",
    "outcome": "Model state and behaviour with useful class boundaries.",
    "minutes": 45,
    "lesson": "A class defines behaviour and instance data. Prefer composition when one object uses another rather than representing a true subtype. Encapsulation helps enforce invariants but does not replace input validation.",
    "example": "class Course:\n    def __init__(self, capacity):\n        if capacity < 1: raise ValueError('capacity')\n        self.capacity = capacity\n        self.students = set()",
    "task": "Extend Course with register and withdraw methods. Test full capacity, duplicates and removal.",
    "questions": [
      {
        "prompt": "Which is usually a composition relationship?",
        "options": [
          "A course uses a roster object",
          "Every integer is a course",
          "A string inherits from a database"
        ],
        "answer": 0,
        "why": "Composition models one object containing or collaborating with another."
      }
    ],
    "terms": []
  },
  {
    "id": "prog2-6",
    "courseId": "prog2",
    "module": 6,
    "title": "File processing",
    "outcome": "Handle structured files safely and reproducibly.",
    "minutes": 45,
    "lesson": "Use context managers to close files even on errors. Structured formats such as JSON preserve data types; CSV suits tabular exchange. Validate parsed records before use. Avoid overwriting the only copy of important data.",
    "example": "import json\nwith open('students.json', encoding='utf-8') as f:\n    rows = json.load(f)",
    "task": "Read synthetic student records from JSON, validate fields, and write a separate summary file.",
    "questions": [
      {
        "prompt": "Why use with open(...)?",
        "options": [
          "It encrypts all data",
          "It ensures the file is closed on exit",
          "It prevents every malformed record"
        ],
        "answer": 1,
        "why": "A context manager releases the resource even if an exception occurs."
      }
    ],
    "terms": []
  },
  {
    "id": "prog2-7",
    "courseId": "prog2",
    "module": 7,
    "title": "Exception handling",
    "outcome": "Handle expected failures without hiding unexpected defects.",
    "minutes": 45,
    "lesson": "Exceptions communicate abnormal conditions. Catch narrow exception types at the layer that can recover. Use finally for required cleanup, and keep useful context when reporting failures. Do not suppress every exception silently.",
    "example": "try:\n    score = int(raw)\nexcept ValueError:\n    print('Enter a whole number')",
    "task": "Implement an input parser that rejects invalid scores and tests boundary values.",
    "questions": [
      {
        "prompt": "Which handling strategy is preferable?",
        "options": [
          "Catch and ignore every exception",
          "Delete the input",
          "Catch expected exceptions and report useful context"
        ],
        "answer": 2,
        "why": "Specific recovery keeps unexpected bugs visible."
      }
    ],
    "terms": []
  },
  {
    "id": "prog2-8",
    "courseId": "prog2",
    "module": 8,
    "title": "Algorithm implementation",
    "outcome": "Translate algorithm contracts into tested functions.",
    "minutes": 45,
    "lesson": "Separate the algorithm from input/output. Start with a correct baseline and test edge cases before optimizing. Compare algorithms that produce equivalent results on the same inputs.",
    "example": "def has_duplicate(xs):\n    seen = set()\n    for x in xs:\n        if x in seen: return True\n        seen.add(x)\n    return False",
    "task": "Implement a nested-loop duplicate checker and compare it with the set approach.",
    "questions": [
      {
        "prompt": "What should happen before performance optimization?",
        "options": [
          "Define and test correctness",
          "Remove tests",
          "Use the most complicated algorithm"
        ],
        "answer": 0,
        "why": "Optimizing an incorrect result does not solve the original problem."
      }
    ],
    "terms": []
  },
  {
    "id": "prog2-9",
    "courseId": "prog2",
    "module": 9,
    "title": "Code organisation",
    "outcome": "Make a larger program understandable and testable.",
    "minutes": 45,
    "lesson": "Keep I/O at boundaries and use pure functions where possible. Adopt meaningful module names, small public interfaces and consistent formatting. A README documents setup, examples and tests.",
    "example": "A library project can separate catalog.py, loans.py, storage.py, cli.py and tests/ rather than mixing every concern in one loop.",
    "task": "Refactor a previous exercise into at least three focused modules and write a README.",
    "questions": [
      {
        "prompt": "Why separate business rules from console input?",
        "options": [
          "It prevents all future errors",
          "It lets rules be tested without interactive I/O",
          "It makes the program run on every device"
        ],
        "answer": 1,
        "why": "Independent rules can be exercised directly in unit tests."
      }
    ],
    "terms": []
  },
  {
    "id": "prog2-10",
    "courseId": "prog2",
    "module": 10,
    "title": "Larger programming assignments",
    "outcome": "Deliver a tested command-line application with evidence.",
    "minutes": 60,
    "lesson": "A larger assignment needs an explicit scope, model, validation, persistence and error paths. Implement a small end-to-end slice first; add features after tests pass. Document known limitations honestly.",
    "example": "Library management: list books, borrow by ID, return by ID, reject duplicate loans, persist synthetic records and recover from invalid files.",
    "task": "Build the library application, provide setup instructions, automated tests and a short design rationale.",
    "questions": [
      {
        "prompt": "Which is strongest completion evidence?",
        "options": [
          "A screenshot only",
          "A large line count",
          "A working application, reproducible setup and passing tests"
        ],
        "answer": 2,
        "why": "Reproducible behaviour supports a credible engineering claim."
      }
    ],
    "terms": []
  },
  {
    "id": "operating-systems-1",
    "courseId": "operating-systems",
    "module": 1,
    "title": "Operating system responsibilities",
    "outcome": "Distinguish hardware resources from operating-system abstractions.",
    "minutes": 45,
    "lesson": "An operating system manages CPU scheduling, memory, devices, files and protection. It exposes abstractions such as processes and files so applications need not directly control hardware. Kernel mechanisms enforce boundaries between applications.",
    "example": "A text editor requests a file through the operating system; drivers and the file system coordinate access to storage.",
    "task": "List five operating-system services used by a browser and explain each abstraction.",
    "questions": [
      {
        "prompt": "Which is a core OS responsibility?",
        "options": [
          "Coordinating CPU, memory and device resources",
          "Designing every webpage",
          "Writing all application code"
        ],
        "answer": 0,
        "why": "The OS manages and mediates shared machine resources."
      }
    ],
    "terms": []
  },
  {
    "id": "operating-systems-2",
    "courseId": "operating-systems",
    "module": 2,
    "title": "Processes",
    "outcome": "Explain process state and isolation.",
    "minutes": 45,
    "lesson": "A process is a running program instance with an address space and operating-system-managed resources. Typical states include ready, running and blocked. A scheduler selects runnable processes; blocked processes wait for events such as I/O.",
    "example": "A program waiting for disk input becomes blocked; when data arrives it can become ready again.",
    "task": "Use a task manager to observe processes and document memory and CPU readings without changing system settings.",
    "questions": [
      {
        "prompt": "A process waiting for disk I/O is typically?",
        "options": [
          "Always running",
          "Blocked",
          "Permanently terminated"
        ],
        "answer": 1,
        "why": "It cannot proceed until the awaited event occurs."
      }
    ],
    "terms": []
  },
  {
    "id": "operating-systems-3",
    "courseId": "operating-systems",
    "module": 3,
    "title": "Threads",
    "outcome": "Explain shared process memory and independent execution.",
    "minutes": 45,
    "lesson": "Threads execute independently within a process and commonly share its address space. Each thread has its own execution state and stack. Shared memory enables communication but can introduce races when operations interleave.",
    "example": "Two threads incrementing one counter without coordination can lose an update.",
    "task": "Trace two read-modify-write increments under different interleavings and show a lost update.",
    "questions": [
      {
        "prompt": "What do threads in one process typically share?",
        "options": [
          "Their exact stack pointer",
          "Every local variable",
          "The process address space"
        ],
        "answer": 2,
        "why": "Shared address space is a key difference from separate isolated processes."
      }
    ],
    "terms": []
  },
  {
    "id": "operating-systems-4",
    "courseId": "operating-systems",
    "module": 4,
    "title": "CPU scheduling",
    "outcome": "Calculate simple scheduling metrics and trade-offs.",
    "minutes": 50,
    "lesson": "Schedulers balance responsiveness, throughput and fairness. First-come first-served follows arrival order; round robin allocates a time quantum. Waiting and turnaround time measure different aspects of scheduling.",
    "example": "For jobs of 5 and 2 time units arriving together, FCFS long-first completes them at 5 and 7; short-first at 2 and 7.",
    "task": "Draw FCFS and round-robin schedules for bursts 5, 2 and 3 arriving at time zero; calculate waiting and turnaround times.",
    "questions": [
      {
        "prompt": "What can a very small round-robin quantum increase?",
        "options": [
          "Context-switch overhead",
          "Physical disk capacity",
          "The number of program instructions required by an algorithm"
        ],
        "answer": 0,
        "why": "Frequent switches consume scheduling time."
      }
    ],
    "terms": []
  },
  {
    "id": "operating-systems-5",
    "courseId": "operating-systems",
    "module": 5,
    "title": "Synchronisation",
    "outcome": "Protect critical sections while preserving progress.",
    "minutes": 45,
    "lesson": "A critical section accesses shared state that must satisfy invariants. Mutexes allow mutual exclusion; semaphores represent available permits. Keep protected sections short and release locks on every path. Locking only part of a multi-step invariant may be insufficient.",
    "example": "Check remaining seat count and decrement it as one protected operation to avoid two threads taking the final seat.",
    "task": "Write pseudocode for a bounded shared queue using a mutex and condition checks.",
    "questions": [
      {
        "prompt": "What does a mutex primarily provide?",
        "options": [
          "Automatic backup",
          "Mutual exclusion",
          "Unlimited parallelism"
        ],
        "answer": 1,
        "why": "Only the holder enters the protected region."
      }
    ],
    "terms": []
  },
  {
    "id": "operating-systems-6",
    "courseId": "operating-systems",
    "module": 6,
    "title": "Deadlocks",
    "outcome": "Recognise conditions that can prevent progress.",
    "minutes": 45,
    "lesson": "Deadlock occurs when participants wait indefinitely for resources held by one another. Mutual exclusion, hold-and-wait, no preemption and circular wait are classic necessary conditions in the resource model. Consistent lock ordering can prevent circular wait.",
    "example": "Thread A holds lock X and waits for Y; thread B holds Y and waits for X.",
    "task": "Draw a two-resource wait-for graph and redesign both threads to acquire locks in the same order.",
    "questions": [
      {
        "prompt": "Which rule helps prevent circular wait?",
        "options": [
          "Acquire locks in arbitrary order",
          "Never release locks",
          "Use a consistent global lock order"
        ],
        "answer": 2,
        "why": "Consistent ordering prevents cycles of conflicting acquisition order."
      }
    ],
    "terms": []
  },
  {
    "id": "operating-systems-7",
    "courseId": "operating-systems",
    "module": 7,
    "title": "Memory management",
    "outcome": "Describe address spaces and allocation.",
    "minutes": 45,
    "lesson": "Operating systems coordinate memory allocation and protection. Virtual addresses are translated to physical memory using hardware-supported mappings. Applications allocate memory through runtime and OS mechanisms; invalid memory access must not compromise other processes.",
    "example": "Two programs can use the same virtual address while mapping to distinct physical pages.",
    "task": "Explain how separate address spaces protect two running applications.",
    "questions": [
      {
        "prompt": "Why can different processes use the same virtual address?",
        "options": [
          "Mappings can translate it to different physical locations",
          "They must share all data",
          "The CPU has no address translation"
        ],
        "answer": 0,
        "why": "Per-process mappings separate virtual address spaces."
      }
    ],
    "terms": []
  },
  {
    "id": "operating-systems-8",
    "courseId": "operating-systems",
    "module": 8,
    "title": "Virtual memory",
    "outcome": "Explain paging, faults and working sets.",
    "minutes": 50,
    "lesson": "Virtual memory divides addresses into pages. A page fault occurs when a requested mapping needs OS handling; it may be legitimate demand paging or an invalid access. Excessive paging can cause severe slowdown when active working sets exceed memory.",
    "example": "Accessing a page not yet resident may trigger a fault that loads or maps it before execution continues.",
    "task": "Trace page references 1,2,3,1,4,2 with three frames under FIFO; count faults.",
    "questions": [
      {
        "prompt": "What is thrashing?",
        "options": [
          "A CPU arithmetic operation",
          "Excessive paging that reduces useful execution",
          "A file compression method"
        ],
        "answer": 1,
        "why": "Too much time is spent moving or managing pages rather than executing."
      }
    ],
    "terms": []
  },
  {
    "id": "operating-systems-9",
    "courseId": "operating-systems",
    "module": 9,
    "title": "File systems",
    "outcome": "Reason about names, metadata and storage guarantees.",
    "minutes": 45,
    "lesson": "A file system organizes persistent data into files and directories with metadata, access permissions and allocation information. Buffers improve performance, but a successful write may not mean data has reached durable storage. Applications needing durability use appropriate synchronization mechanisms.",
    "example": "A file rename can change directory metadata without rewriting the entire file contents.",
    "task": "Create a disposable directory and examine file sizes, timestamps and permissions using your OS tools.",
    "questions": [
      {
        "prompt": "What can file metadata describe?",
        "options": [
          "Only the file's full contents",
          "CPU scheduling order",
          "Size, timestamps and permissions"
        ],
        "answer": 2,
        "why": "Metadata describes properties of the file and its management."
      }
    ],
    "terms": []
  },
  {
    "id": "operating-systems-10",
    "courseId": "operating-systems",
    "module": 10,
    "title": "Permissions",
    "outcome": "Apply least privilege to operating-system resources.",
    "minutes": 45,
    "lesson": "Permission systems determine who may read, write or execute resources. On Unix-like systems, owner/group/other mode bits are common; ACLs can add more detail. Running everything as administrator defeats useful containment.",
    "example": "A private config file should be readable only by the account that needs it; a shared document may require group access.",
    "task": "Inspect permissions on a synthetic file; explain a least-privilege configuration without changing sensitive system files.",
    "questions": [
      {
        "prompt": "Which permission principle is safest?",
        "options": [
          "Grant only access necessary for the task",
          "Give every process administrator rights",
          "Disable file access checks"
        ],
        "answer": 0,
        "why": "Least privilege limits damage from mistakes or compromise."
      }
    ],
    "terms": []
  },
  {
    "id": "operating-systems-11",
    "courseId": "operating-systems",
    "module": 11,
    "title": "System calls",
    "outcome": "Describe controlled requests from applications to the kernel.",
    "minutes": 45,
    "lesson": "A system call transfers control through a defined interface to request kernel services. Higher-level language functions may wrap system calls. Kernel checks validate arguments and permissions before performing privileged operations.",
    "example": "Reading a file may use a language runtime API that eventually requests OS file operations.",
    "task": "Trace the conceptual path from a Python file read through the runtime, OS and device.",
    "questions": [
      {
        "prompt": "Why do applications use system calls?",
        "options": [
          "To avoid any protection",
          "To request controlled kernel services",
          "To bypass resource ownership"
        ],
        "answer": 1,
        "why": "System calls mediate operations that require kernel authority."
      }
    ],
    "terms": []
  },
  {
    "id": "operating-systems-12",
    "courseId": "operating-systems",
    "module": 12,
    "title": "Operating system security",
    "outcome": "Identify practical controls and incident-prevention habits.",
    "minutes": 50,
    "lesson": "OS security combines isolation, updates, access control, secure configuration and monitoring. Keep systems patched, avoid unnecessary privileged processes and maintain recoverable backups. Security is layered; one control cannot guarantee safety.",
    "example": "A vulnerable application running with restricted permissions should not automatically gain access to unrelated private files.",
    "task": "Create a defensive checklist for a student development laptop: updates, accounts, backups, permissions and recovery testing.",
    "questions": [
      {
        "prompt": "Which control reduces impact if a process is compromised?",
        "options": [
          "Disabling updates",
          "Sharing administrator credentials",
          "Running it with minimal required permissions"
        ],
        "answer": 2,
        "why": "Least privilege restricts accessible resources."
      }
    ],
    "terms": []
  }
]);
ACADEMIC_LESSONS.push(...ELEMENTARY_MATHS_LESSONS, ...CALCULUS_LESSONS, ...STATISTICS_LESSONS);
ACADEMIC_LESSONS.push(...HTML_LESSONS, ...CSS_LESSONS, ...JAVASCRIPT_LESSONS);
ACADEMIC_LESSONS.push(...WEBSITE_LESSONS, ...GAMES_LESSONS, ...CYBER_ADVANCED_LESSONS, ...GIT_LESSONS, ...BACKEND_LESSONS, ...REACT_LESSONS, ...AI_LESSONS);
ACADEMIC_LESSONS.push(...BEGINNER_PATH_LESSONS);
ACADEMIC_LESSONS.push(...PHYSICS_LESSONS, ...COMMUNICATION_GST_LESSONS);
ACADEMIC_LESSONS.push(...CORE_EXPANSION);
ACADEMIC_LESSONS.push(...PROFESSIONAL_EXPANSION);
ACADEMIC_LESSONS.push(...HTML_EXPERT_LESSONS, ...CSS_EXPERT_LESSONS, ...JAVASCRIPT_EXPERT_LESSONS, ...TYPESCRIPT_LESSONS, ...NODE_EXPERT_LESSONS, ...TAILWIND_LESSONS, ...REACT_EXPERT_LESSONS, ...PROBLEM_EXPERT_LESSONS, ...SAAS_LESSONS, ...MCP_LESSONS, ...DEVOPS_LESSONS, ...DATABASES_LESSONS, ...SYSTEM_DESIGN_LESSONS, ...MOBILE_LESSONS, ...CORE_SUBJECT_LESSONS);
for (const lesson of ACADEMIC_LESSONS) lesson.deep = DEEP_LESSONS[lesson.id];
export function academicLessons(courseId:string) { return ACADEMIC_LESSONS.filter(l=>l.courseId===courseId); }
export function academicScore(lesson:AcademicLesson, answers:Record<number,number>) { return lesson.questions.filter((q,i)=>answers[i]===q.answer).length; }
