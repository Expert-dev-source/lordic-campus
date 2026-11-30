import type { Question } from "./engineering-path";
export type AcademicLesson = { id: string; courseId: string; module: number; title: string; outcome: string; minutes: number; lesson: string; example: string; task: string; questions: Question[]; terms: string[] };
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
    "minutes": 30,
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
    "minutes": 30,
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
    "minutes": 30,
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
    "minutes": 30,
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
    "minutes": 30,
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
export function academicLessons(courseId:string) { return ACADEMIC_LESSONS.filter(l=>l.courseId===courseId); }
export function academicScore(lesson:AcademicLesson, answers:Record<number,number>) { return lesson.questions.filter((q,i)=>answers[i]===q.answer).length; }
