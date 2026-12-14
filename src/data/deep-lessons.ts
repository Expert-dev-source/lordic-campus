import { ELEMENTARY_MATHS_DEEP } from "./maths-elementary";
import { CALCULUS_DEEP } from "./maths-calculus";
import { STATISTICS_DEEP } from "./maths-statistics";
import { HTML_DEEP } from "./web-html";
import { CSS_DEEP } from "./web-css";
import { JAVASCRIPT_DEEP } from "./web-javascript";
import { WEBSITE_DEEP } from "./real-website";
import { GAMES_DEEP } from "./real-games";
import { CYBER_ADVANCED_DEEP } from "./real-cybersecurity";
import { GIT_DEEP } from "./real-git";
import { BACKEND_DEEP } from "./real-backend";
import { REACT_DEEP } from "./real-react";
import { AI_DEEP } from "./real-ai";
import { BEGINNER_PATH_DEEP } from "./beginner-path";
import { PHYSICS_DEEP } from "./physics";
import { COMMUNICATION_GST_DEEP } from "./communication-gst";
import { HTML_EXPERT_DEEP, CSS_EXPERT_DEEP } from "./expert-html-css";
import { JAVASCRIPT_EXPERT_DEEP } from "./expert-javascript";
import { TYPESCRIPT_DEEP } from "./expert-typescript";
import { NODE_EXPERT_DEEP } from "./expert-node";
import { TAILWIND_DEEP } from "./expert-tailwind";
import { REACT_EXPERT_DEEP } from "./expert-react";
import { PROBLEM_EXPERT_DEEP } from "./expert-problem";
import { SAAS_DEEP } from "./hero-saas";
import { MCP_DEEP } from "./hero-mcp";
import { DEVOPS_DEEP } from "./hero-devops";
import { DATABASES_DEEP } from "./hero-databases";
import { SYSTEM_DESIGN_DEEP } from "./hero-system-design";
import { MOBILE_DEEP } from "./hero-mobile";
import { CORE_SUBJECT_DEEP } from "./core-subjects";
export type TeachingSection = { heading: string; explanation: string; code?: string; output?: string; checkpoint?: string };
export type WorkedExample = { title: string; prompt: string; reasoning: string[]; solution: string; result: string; whyItWorks: string };
export type GuidedExercise = { prompt: string; hints: string[]; solution: string; explanation: string };
export type PracticeProblem = { prompt: string; solution: string };
export type DeepLesson = {
  prerequisites: string[];
  sections: TeachingSection[];
  workedExamples: WorkedExample[];
  guided: GuidedExercise[];
  misconceptions: string[];
  transfer: string;
  recap: string[];
  practice?: PracticeProblem[];
  labTool?: string;
};

/** Authored beginner-first teaching layers. Lessons absent from this map still use the legacy guided format. */
export const DEEP_LESSONS: Record<string, DeepLesson> = {
  "intro-se-1": {
    prerequisites: ["No programming experience is required.", "You should be able to describe a problem you have seen in everyday life."],
    sections: [
      { heading: "Software is a service people depend on", explanation: "A program is a set of instructions a computer can execute. A software product is usually much more than one program: it includes data, configuration, user interfaces, operating procedures, documentation, and people who support it. Software engineering is the disciplined work of discovering what should be built, building it, checking it, releasing it, and keeping it useful as needs change. The discipline matters because users experience the whole service, not just the source code.", checkpoint: "If a registration app stores the right data but is unavailable during enrolment week, has the product succeeded? Explain from the student's point of view." },
      { heading: "The engineering work surrounds the code", explanation: "Before coding, a team must understand who has a problem and what outcome would help. It then turns that understanding into requirements, chooses a design, implements the design, and checks whether it works. After release, the team observes failures and user feedback, repairs defects, and adapts the product. These activities inform one another: a test may expose an unclear requirement, and user feedback may invalidate an earlier design assumption.", code: "Need → requirements → design → implementation → verification → release → operation and change\n          ↑_____________________________________________________________|", checkpoint: "Name one piece of evidence that could cause a team to revisit requirements after implementation has begun." },
      { heading: "Quality is about observable behaviour", explanation: "A feature says what the system can do; a quality attribute describes how well it does it or under what constraints. For example, 'students can enrol' is a feature. 'The enrolment confirmation appears within two seconds for 95% of requests during peak use' is a measurable performance expectation. Security, accessibility, reliability, maintainability, and usability are also quality concerns. Quality must be considered early because design choices affect how expensive it is to achieve later." },
      { heading: "Engineering means making and explaining trade-offs", explanation: "A trade-off is a choice where improving one concern uses time, money, or complexity that could have served another concern. A small club may choose a simple hosted form because it is quick and inexpensive. A university handling sensitive records may invest in access controls, backups, and audit logs. Neither choice is automatically correct: the context, risk, and affected people determine what is responsible." }
    ],
    workedExamples: [
      { title: "Evaluate a campus registration feature", prompt: "The team says: 'We finished registration because the Save button works.' Is that enough evidence?", reasoning: ["First identify the user's goal: reserve a place in a course and know whether it succeeded.", "List failure conditions the button test may miss: duplicate enrolment, a full course, lost network, or another student taking the final place at the same time.", "Choose observable checks for the important risks, then verify the complete user outcome rather than the button alone."], solution: "Test successful enrolment, rejection when the course is full, duplicate requests, and a clear recovery message after a network failure. Check that the stored enrolment and the confirmation agree.", result: "The button is one interaction, not proof that the registration service is safe or useful.", whyItWorks: "Engineering defines success around user outcomes and risks across the whole system." },
      { title: "Turn a vague quality wish into a check", prompt: "A stakeholder says, 'The timetable must be fast.'", reasoning: ["Ask who is waiting and during which action.", "Choose a measurable response time and load condition.", "State how success will be observed."], solution: "Example requirement: 'At 1,000 simultaneous users, 95% of timetable searches return results within two seconds.' Validate that the target fits the actual need and budget.", result: "A measurable target can guide design and testing; 'fast' alone cannot.", whyItWorks: "A testable quality expectation reduces disagreement about whether the system is acceptable." }
    ],
    guided: [{ prompt: "A team has implemented a clinic appointment form. List one user need, one functional requirement, one quality requirement, and one risk that should be checked before release.", hints: ["Start with what a patient is trying to accomplish.", "A functional requirement describes something the system does.", "A quality requirement should be observable, such as availability or privacy."], solution: "Need: book a suitable appointment. Functional: show available slots and reserve the selected slot. Quality: only the patient and authorized staff can see personal details. Risk: two people may attempt to reserve the same slot concurrently.", explanation: "Separating outcome, behaviour, quality, and risk reveals work that a code-only checklist can miss." }],
    misconceptions: ["Software engineering is not bureaucracy added after coding; it is the work of making software dependable for its context.", "A successful demonstration does not prove the software is secure, reliable, accessible, or maintainable.", "Quality does not mean adding every possible feature. Unneeded complexity can reduce quality."],
    transfer: "Choose a service you use. Describe one user outcome, one feature, two quality concerns, and a trade-off the team may have made. State what evidence would show that the service works for its users.",
    recap: ["Users experience the complete service, not just source code.", "Engineering includes discovery, design, implementation, verification, release, operation, and change.", "Features describe behaviour; quality attributes describe constraints or how well it works.", "A responsible trade-off is explained in terms of context, people, evidence, and risk."]
  },
  "intro-se-2": {
    prerequisites: ["Understand that software is changed over time; no coding knowledge is required."],
    sections: [
      { heading: "A lifecycle is a way to organise change", explanation: "A software lifecycle is the set of activities used to take an idea into use and keep it useful. Common activities include understanding needs, specifying requirements, designing, implementing, verifying, releasing, operating, and maintaining. A lifecycle is not necessarily a one-way staircase. Teams revisit earlier decisions when tests, operations, or users reveal new information." },
      { heading: "Activities produce evidence and artifacts", explanation: "An artifact is a work product that helps the team reason or communicate. Requirements may produce acceptance criteria; design may produce a component diagram; implementation produces code; testing produces results; release produces a version and deployment record. These artifacts should answer real questions. Creating documents nobody uses adds work without improving understanding.", code: "Need discovered → requirement + acceptance check\nDesign decision → component boundary + interface\nImplementation → source code + automated tests\nRelease → version + deployment record\nOperation → incident and usage evidence", checkpoint: "For a timetable change, what evidence would you want before saying it is ready to release?" },
      { heading: "Feedback closes the loop", explanation: "Verification asks whether the product conforms to stated requirements. Validation asks whether it solves the users' actual problem. A system can pass a test suite and still be the wrong solution if the requirements were wrong. Pilots, usability sessions, support requests, monitoring, and operational incidents provide feedback. A mature lifecycle makes it possible to respond to that evidence without treating every change as a crisis." }
    ],
    workedExamples: [
      { title: "Trace a timetable feature", prompt: "A campus adds a room-change notification. Follow one requirement through delivery.", reasoning: ["State the user need before choosing a technical solution.", "Define observable acceptance conditions.", "Connect the design and code to those conditions.", "Check both behaviour before release and outcomes after release."], solution: "Need: students should learn about a room change in time. Requirement: notify enrolled students when a room changes. Acceptance checks: correct course recipients receive the updated room; unrelated students do not; a failed notification can be retried. Design the event and notification flow, implement it, test those cases, release, then monitor delivery failures and student reports.", result: "Each lifecycle activity contributes evidence about the same user outcome.", whyItWorks: "The trace prevents the team from treating implementation as the only project activity." },
      { title: "Separate verification from validation", prompt: "Every automated test passes, but students say the new timetable is difficult to read on a phone.", reasoning: ["The tests may correctly verify the specified behaviour.", "The complaints are evidence that the user need or acceptance criteria were incomplete.", "Revise the requirements and design, then add a check for the newly discovered need."], solution: "Treat the feedback as a validation gap. Observe the mobile task, define readable and usable criteria, improve the interface, and add suitable automated and user-based checks.", result: "Passing tests is valuable evidence, but not proof that the right problem was solved.", whyItWorks: "Verification and validation answer different questions and should complement one another." }
    ],
    guided: [{ prompt: "For a lost-password feature, give one output from requirements, design, implementation, verification, release, and operation.", hints: ["Think of a useful artifact or piece of evidence at each step.", "Operation happens after release and tells the team what occurs in use."], solution: "Requirements: reset acceptance criteria. Design: token and expiry flow. Implementation: reset endpoint and interface. Verification: tests for valid, expired, and reused tokens. Release: version and deployment record. Operation: monitoring of reset failures and support reports.", explanation: "Naming outputs makes lifecycle work concrete and helps locate missing evidence." }],
    misconceptions: ["A lifecycle is not synonymous with one fixed process model; it describes work that must happen, while a process model organises that work.", "Testing cannot repair a misunderstood user need by itself.", "Release is a milestone, not the end of software responsibility."],
    transfer: "Map a small feature from a real app across the lifecycle. Include one artifact at each activity and one feedback loop that could send the team back to an earlier decision.",
    recap: ["Lifecycle activities organise software from need through operation and change.", "Each activity should produce useful evidence or an artifact.", "Verification checks conformance; validation checks whether the solution serves the real need.", "Feedback can legitimately change earlier requirements and design decisions."]
  },
  "intro-se-3": {
    prerequisites: ["Know that software is built for people with goals; no coding knowledge is required."],
    sections: [
      { heading: "A stakeholder is anyone affected by the system", explanation: "Stakeholders include direct users, people who operate or support the system, owners who fund it, people whose data it handles, and people affected by its decisions. They can want different things. In a course-registration system, students want clear choices, administrators need policy compliance, and support staff need enough information to resolve errors. If a team listens only to the person paying for the system, important user and operational needs may be missed." },
      { heading: "Requirements state needs precisely enough to guide work", explanation: "A requirement describes a capability, constraint, or quality expectation. Functional requirements describe system behaviour: 'The system lets an enrolled student withdraw before the deadline.' Quality requirements describe a measurable property or constraint: 'The withdrawal confirmation is shown within two seconds under the agreed load.' A requirement should be necessary, understandable, feasible, and checkable. Unmeasurable words such as 'easy' and 'secure' need clarification rather than guesswork." },
      { heading: "Acceptance criteria make completion checkable", explanation: "Acceptance criteria describe conditions that must hold for a requirement to be accepted. They are not implementation instructions. For withdrawal, criteria may say that an eligible student can withdraw, an ineligible student receives an explanation, the course place is updated once, and the action is recorded. Concrete criteria help a learner, developer, and tester agree on what success means." }
    ],
    workedExamples: [
      { title: "Improve a vague request", prompt: "A lecturer asks for 'a simple way to see who is missing assignments.'", reasoning: ["Identify the decision the lecturer needs to make and the people affected.", "Ask which assignment, deadline, and enrolment state count.", "Clarify who may view the list and what should happen when information is incomplete.", "Write behaviour and privacy expectations so they can be checked."], solution: "Functional: an authorized lecturer can view students with no submission for a selected assignment after its deadline. Acceptance: the list excludes withdrawn students, shows the assignment and deadline, and does not expose it to students from other courses. Quality: the report loads within the agreed response target for a course of the expected size.", result: "The revised request is more useful to design and verify than 'simple'.", whyItWorks: "It resolves meaning, permission, boundary conditions, and observable success before coding." },
      { title: "Find a conflicting requirement", prompt: "Students want public class rankings; the university requires individual grades to remain private.", reasoning: ["Both requests come from stakeholders and cannot simply be combined.", "Identify the underlying needs: students may want progress feedback; the university must protect records.", "Explore a solution that supports the need without violating the constraint."], solution: "Offer private progress indicators or anonymized aggregate statistics only if policy permits. Record the privacy constraint and validate the alternative with students and the institution.", result: "A requirement conflict requires clarification and negotiation, not silent implementation of one request.", whyItWorks: "Requirements engineering makes stakeholder goals and constraints visible so trade-offs can be reviewed." }
    ],
    guided: [{ prompt: "Turn 'the library app should be convenient' into one functional requirement, two acceptance criteria, and one quality requirement.", hints: ["Choose a user task such as searching or renewing.", "Criteria should describe observable outcomes, including at least one edge case.", "Make the quality requirement measurable or explicitly constrained."], solution: "Functional: a signed-in borrower can renew an eligible loan. Criteria: the due date moves by the renewal period; an overdue or reserved item is not renewed and the reason is shown. Quality: renewal requests complete within two seconds for 95% of requests under the agreed expected load.", explanation: "The answer narrows an adjective into behaviour, boundaries, and a checkable quality target." }],
    misconceptions: ["A stakeholder is not only the customer or the person who requested the feature.", "A requirement is not a design choice. 'Use a blue button' may be a proposed solution, not the underlying user need.", "Acceptance criteria are not proof that the product has no defects; they define checks for stated conditions."],
    transfer: "Interview or imagine two people affected by a service. Write one need from each, identify a possible conflict, and propose acceptance criteria that respect both needs and relevant constraints.",
    recap: ["Identify users, operators, owners, maintainers, and other affected people.", "Separate functional behaviour from quality constraints.", "Replace vague terms with clarified, testable expectations.", "Acceptance criteria define observable conditions and edge cases."]
  },
  "intro-se-4": {
    prerequisites: ["Understand that requirements, design, implementation, and feedback all contribute to a software lifecycle."],
    sections: [
      { heading: "A process model arranges work and feedback", explanation: "A process model describes how a team organises lifecycle activities. A predictive approach plans much of the work up front and is useful when scope and constraints are stable or formal approvals are required. Iterative work revisits a solution using feedback. Incremental delivery provides usable portions over time. These ideas can be combined: a team may deliver increments iteratively while keeping formal safety reviews." },
      { heading: "Choose based on uncertainty and risk", explanation: "When users, rules, or technology are poorly understood, a small prototype or pilot can reduce uncertainty before a large investment. When a change is regulated or could cause harm, stronger traceability, independent review, and controlled releases may be needed. The right process is not selected by fashion. It depends on change frequency, uncertainty, consequences of failure, dependencies, and stakeholder availability." },
      { heading: "An increment must be useful and verifiable", explanation: "An increment is a coherent addition to the product, not merely an unfinished fragment of code. It should deliver a user-relevant capability and be checked well enough to learn from or use safely. Small increments shorten the time to feedback, but they do not excuse ignoring architecture, security, testing, or release discipline." }
    ],
    workedExamples: [
      { title: "Plan delivery for an uncertain event app", prompt: "A student group wants an event app, but nobody knows whether attendees need check-in, reminders, or ticket sharing.", reasoning: ["The audience and feature priorities are uncertain, so committing to every feature risks wasted work.", "Choose a small, useful first capability that can test a key assumption.", "Collect evidence and decide the next increment using the results.", "Keep privacy and operational risks in the release checks."], solution: "Start with event discovery and registration for one pilot event. Measure completion and ask attendees and organizers what blocked them. Use that evidence to choose a reminder or check-in increment. Define data access and deletion expectations before storing attendee details.", result: "The team learns from a working slice rather than guessing the complete product up front.", whyItWorks: "An iterative, incremental approach is appropriate when user needs are uncertain and feedback is available." },
      { title: "Add control where consequences are high", prompt: "A clinic wants software that sends medication reminders.", reasoning: ["A missed or incorrect reminder could affect health, so failure consequences are significant.", "Fast feedback remains useful, but releases require stronger review and traceability.", "Define safe failure behaviour and confirm requirements with responsible clinical stakeholders."], solution: "Build and test small increments, while requiring documented clinical review, privacy/security checks, controlled release, and a rollback or support plan before each production change.", result: "Iterative delivery and formal controls can coexist.", whyItWorks: "Process choices respond to both uncertainty and consequence; they are not mutually exclusive labels." }
    ],
    guided: [{ prompt: "A library is replacing a stable internal reporting tool with a fixed legal deadline. A new student-facing discovery feature is based on uncertain user needs. Suggest a delivery approach for each and explain what evidence you would gather.", hints: ["The two projects differ in uncertainty and change constraints.", "An approach can combine planned stages with increments.", "Name evidence, not just a methodology label."], solution: "For the reporting tool, plan the required compliance scope and review gates, then test against agreed criteria before the fixed deadline. For discovery, pilot a small search-and-browse capability, observe student tasks, and prioritize the next increment from feedback. Both need testing, privacy, and release planning.", explanation: "The choices fit different risks while preserving engineering checks in both cases." }],
    misconceptions: ["Agile does not mean no planning, documentation, or testing.", "Predictive does not mean feedback is forbidden; it means more work is planned in advance.", "An increment should deliver a coherent capability, not simply a fraction of a feature that nobody can use or evaluate."],
    transfer: "Compare a project with stable rules and a project with uncertain user needs. Choose a process approach for each, explain the risks, and state what evidence would change your plan.",
    recap: ["Process models organise lifecycle work; they do not remove lifecycle responsibilities.", "Uncertainty, risk, constraints, and feedback availability influence process choice.", "Iterative work learns through repetition; incremental delivery provides usable portions.", "Formal controls can coexist with iterative and incremental delivery."]
  },
  "intro-se-5": {
    prerequisites: ["Understand functional requirements and how process choices affect delivery."],
    sections: [
      { heading: "Design explains how a solution will meet its requirements", explanation: "Software design identifies components, responsibilities, data, and interactions before or during implementation. A component is a part with a clear role. An interface is the agreed way another part can use it: expected inputs, outputs, and failures. Good design is not about drawing diagrams for their own sake. It helps people reason about change, test behaviour, and coordinate work." },
      { heading: "Keep responsibilities focused", explanation: "Cohesion describes how closely the work inside a component belongs together. A component that validates enrolment rules has a focused responsibility. Coupling describes how strongly components depend on one another. If every screen directly changes database tables, a schema change can break many parts. Clear boundaries and interfaces can reduce unnecessary coupling while still allowing components to collaborate." },
      { heading: "Implementation turns a design into executable behaviour", explanation: "Implementation includes source code, configuration, and often automated tests. Code should express decisions clearly, handle expected failures, and be changed in manageable steps. A design is a reasoned current plan, not a promise never to change it. If testing or user evidence shows the plan is wrong, revise the smallest relevant decision and record why." }
    ],
    workedExamples: [
      { title: "Separate enrolment decisions from storage", prompt: "The registration page checks eligibility and writes directly to several database tables.", reasoning: ["Find the responsibility: deciding whether a student may enrol.", "Find the other responsibility: storing the accepted enrolment.", "Define a contract between the decision-making service and persistence so each can be tested separately.", "Specify failure outcomes such as full course or storage failure."], solution: "The page sends a request to an EnrolmentService. The service applies eligibility and capacity rules, then calls an EnrolmentRepository to save a permitted enrolment. The service returns a clear success or reason for rejection. Tests can replace the repository with a controlled fake to test the rules.", result: "The rule is testable without requiring the page or a live database.", whyItWorks: "Separating responsibilities makes dependencies explicit and narrows the impact of change." },
      { title: "Specify an interface before implementation", prompt: "Two developers need to build the course page and enrolment service in parallel.", reasoning: ["Agree on the request shape and the response shape.", "Include both success and expected failure cases.", "Make the contract precise enough that each part can be tested independently."], solution: "Example contract: request contains studentId and courseId. Response is either {status: 'enrolled', enrolmentId} or {status: 'rejected', reason: 'full' | 'ineligible'}. The interface must not expose sensitive data unnecessarily.", result: "Both developers can implement against the same explicit behaviour.", whyItWorks: "A contract coordinates components without requiring them to know each other's internal code." }
    ],
    guided: [{ prompt: "Design components for a simple appointment booking system. Give each component one responsibility and define an input, output, and failure case for one interface.", hints: ["Separate user interaction, booking rules, and persistence where useful.", "An input is not just a button; state the data the operation needs.", "Think about a slot that has just been booked by someone else."], solution: "Components: BookingPage collects a selected slot; BookingService checks eligibility and availability; BookingRepository stores reservations. Interface: reserve(patientId, slotId) returns a confirmation or a conflict. Failure case: slot is no longer available, so return a clear conflict without creating a duplicate booking.", explanation: "The responsibilities and explicit conflict result make the design understandable and testable." }],
    misconceptions: ["More components do not automatically make a design better; unnecessary fragmentation adds complexity.", "An interface is a behaviour contract, not merely a function name.", "A design diagram does not prove the implementation follows the design; checks and tests provide evidence."],
    transfer: "Choose a small feature you could implement. Draw or describe its components, identify one boundary that isolates a likely change, and write the input, success output, and failure behaviour for that boundary.",
    recap: ["Design connects requirements to components and interactions.", "Focused responsibilities improve cohesion; unnecessary dependencies increase coupling.", "Interfaces define expected behaviour, including failures.", "Implementation should be tested and revised when evidence contradicts the design."]
  },
  "intro-se-6": {
    prerequisites: ["Testable requirements and acceptance criteria from module 3", "Components and interfaces from module 5"],
    sections: [
      {
        heading: "When working code still lets students down",
        explanation: "Imagine a hostel portal where each room holds at most 30 students for a hall event, as an example policy. The code runs without crashing, yet accepts a 31st booking, so students arrive to find no space. Verification asks: did we build the product right, meaning does it match its specification? Validation asks: did we build the right product, meaning does it meet the real need of its users? A system can pass verification against a wrong specification and still fail validation.",
        checkpoint: "A portal follows its specification exactly, but students say the specification solves the wrong problem. Is that a verification or a validation failure?"
      },
      {
        heading: "Choosing tests from requirements and risk",
        explanation: "Good tests start from requirements, not from whatever is easy to click. For each requirement, ask what could go wrong and how bad it would be, then test the riskiest behaviour first. Boundary value analysis means testing at the edges of an allowed range, because mistakes cluster there: for a capacity of 30, try 29, 30 and 31. Equivalence partitioning means grouping inputs that should behave alike, such as valid student numbers, empty input and letters where digits belong, then testing one from each group. Also test missing input and double submission, because real users mistype and lose network midway."
      },
      {
        heading: "Unit, integration and system testing",
        explanation: "A unit test checks one small piece, such as a function that calculates whether a room is full, in isolation. An integration test checks cooperating modules together, for example registration, payment confirmation and timetable checking exchanging data correctly. A system test exercises the whole application as a user would, from login to confirmed registration. Units find logic errors quickly, integration finds mismatched interfaces, and system tests reveal broken journeys. Parts that pass alone can still disagree about what a field means.",
        checkpoint: "Payment succeeds and registration succeeds alone, but together a paid student is never enrolled. Which test level should catch this?"
      },
      {
        heading: "Regression tests and a plan you can defend",
        explanation: "A regression test is kept and rerun to confirm that behaviour which once worked has not broken again after a change. Every bug you fix deserves one, written so it fails on the old code and passes on the new. A test plan ties this together: each requirement, the risk if it fails, its tests, expected result and actual result. That record shows what was checked and what was not, instead of trusting a claim that everything was tested."
      }
    ],
    workedExamples: [
      {
        title: "Testing a room capacity limit",
        prompt: "An example rule says a tutorial room holds at most 30 students. Design tests for the booking function.",
        reasoning: ["Find the boundary: 30 is the largest allowed number.", "Test just below, exactly at and just above the boundary: 29, 30 and 31.", "Add invalid cases: 0, a negative number and an empty submission.", "State each expected result first, so pass or fail is unambiguous."],
        solution: "29 accepted, the 30th accepted and the room marked full, the 31st rejected with a clear message. Zero and negative counts are rejected.",
        result: "Five tests cover the normal case, exact limit and first failure beyond it.",
        whyItWorks: "Off-by-one errors, such as less-than where less-than-or-equal was needed, show up exactly at the boundary."
      },
      {
        title: "Spot the mistake: testing only the happy path",
        prompt: "A team tests course registration with one valid student, sees success and declares the feature done. What is wrong?",
        reasoning: ["The single test only proves one ideal journey works.", "It says nothing about a full course, a duplicate registration or a dropped connection during submission.", "Those cases cause complaints during real registration week."],
        solution: "Keep the happy-path test, then add a full course, registering twice, an invalid course code and resubmitting after network failure, each with an expected result.",
        result: "The team now has evidence about failure, not only success.",
        whyItWorks: "Users judge a system by how it handles trouble; success-only testing hides harmful faults."
      }
    ],
    guided: [
      {
        prompt: "A campus transport app sells seats on an 18-seat bus, as an example. List tests including boundaries and one integration concern.",
        hints: ["Start with the seat limit and test around it.", "What if two students buy the last seat simultaneously?", "Which module must agree with booking, such as payment?"],
        solution: "Test buying 1 seat, filling to 17 then 18, attempting a 19th, buying 0, and two simultaneous purchases of the final seat where only one succeeds. Integration: successful payment creates exactly one booking, failed payment creates none.",
        explanation: "Boundary tests cover capacity, the simultaneous purchase covers a race, and integration checks booking and payment agree."
      }
    ],
    misconceptions: [
      "Testing proves software has no bugs. It only reveals faults the chosen tests expose.",
      "If the code matches the specification, users must be satisfied. That is verification; validation separately checks the real need.",
      "More tests automatically mean better quality. Duplicated easy tests add little; risky coverage matters more."
    ],
    transfer: "Pick a system you use, such as a data bundle purchase flow. Write five tests: one normal case, two boundary cases, one invalid input and one where two parts must cooperate. State each expected result first, and note which requirement or risk it protects.",
    recap: ["Verification checks the specification; validation checks the real user need.", "Boundary values such as 29, 30 and 31 expose off-by-one faults.", "Unit, integration and system tests catch different kinds of failure.", "Next, module 7 shows how testing protects software during maintenance and change."]
  },
  "intro-se-7": {
    prerequisites: ["Testing and regression tests from module 6", "The software lifecycle from module 2"],
    sections: [
      {
        heading: "Software lives longer than its first release",
        explanation: "A registration portal that worked in September faces new courses in January, a changed grading rule, a new server and reports that a grade calculation is wrong. Maintenance means changing software after delivery to fix faults, adapt to its environment or improve it. Evolution is the longer story: over years, managing change well becomes as important as building the first version.",
        checkpoint: "Why is release day the start of maintenance rather than the end of the work?"
      },
      {
        heading: "Four kinds of maintenance",
        explanation: "Corrective maintenance fixes a fault, such as a wrong grade calculation. Adaptive maintenance responds to a changed environment, such as a new operating system, browser or payment provider, while the purpose stays the same. Perfective maintenance improves the product, for example faster search or a clearer hostel form. Preventive maintenance reduces future trouble, such as restructuring tangled code before it becomes a security risk. Naming the type clarifies urgency and who should approve the work."
      },
      {
        heading: "Designing a safe change",
        explanation: "Reproduce the problem and understand the affected code before editing. Make the smallest change that solves the real cause, because large rewrites smuggle in new faults. Add tests, including a regression test that would have caught the original fault, then run the wider suite. Plan who is affected, whether data must be converted, and how to roll back, meaning return to the previous working version, if something goes wrong."
      },
      {
        heading: "Evolution, debt and knowing when to stop patching",
        explanation: "Technical debt is the extra future cost created by shortcuts, such as copied code in five places that must all change together. Small debts can be sensible to meet a deadline, but unpaid debt makes later changes slower and riskier. Preventive work pays it down. Watch for rising bug reports after each release and features nobody dares to touch. Sometimes replacing a component beats patching it forever, a decision that needs evidence, not frustration."
      }
    ],
    workedExamples: [
      {
        title: "Classifying three change requests",
        prompt: "Classify these for a campus app: (a) totals on receipts are sometimes wrong, (b) the app must run on a newer Android version, (c) students want search results sorted by price.",
        reasoning: ["Ask what triggered each request: a fault, an environment change or a desire for improvement.", "Wrong totals mean existing behaviour is incorrect, so that is corrective.", "A new Android version changes the environment, not the purpose, so that is adaptive.", "Sorting by price improves a working feature, so that is perfective."],
        solution: "(a) Corrective, (b) adaptive, (c) perfective. The corrective fix is most urgent because users are being misled now.",
        result: "Each request gets a type, an urgency and a sensible place in the queue.",
        whyItWorks: "Classification separates emergencies from improvements, so a team does not polish search while receipts stay wrong."
      },
      {
        title: "Spot the mistake: patching the symptom",
        prompt: "Grades are wrong for some students. A developer manually edits those records in the database and closes the report. What is wrong?",
        reasoning: ["The stored values look right today, but the faulty calculation remains.", "Next semester the same fault produces new wrong grades.", "No regression test exists, so nobody can tell whether a later change reintroduces it."],
        solution: "Find the faulty calculation, fix the cause, add a regression test using the failing marks, then correct affected records and verify totals again.",
        result: "Both the existing damage and its source are dealt with, and the fault is guarded against returning.",
        whyItWorks: "Corrective maintenance must remove the fault, not only its visible effects, otherwise the failure simply returns."
      }
    ],
    guided: [
      {
        prompt: "Your hostel portal must move to a new server operating system before the old one is retired, as an example scenario. Outline a safe plan.",
        hints: ["Name the maintenance type first.", "Think about what could behave differently on the new system, such as file paths or library versions.", "Plan testing, data movement and a way back if the move fails."],
        solution: "This is adaptive maintenance. Inventory dependencies, run the full test suite on the new system in staging, rehearse moving a data copy, switch in a quiet period, keep the old server for rollback and monitor logs afterwards.",
        explanation: "The purpose is unchanged but the environment is new, so safety comes from rehearsing the move and keeping a tested route back."
      }
    ],
    misconceptions: [
      "Maintenance only means fixing bugs. Adaptive, perfective and preventive work are equally real and need planned time.",
      "A quick patch is always cheaper. Patches that ignore the cause create repeat failures and technical debt.",
      "Old code should always be rewritten. Rewrites discard hard-won fixes; improving in place is often safer."
    ],
    transfer: "Choose an app you use weekly and invent three change requests for it: one corrective, one adaptive and one perfective. For the corrective one, describe how you would reproduce the fault, the smallest safe fix, the regression test you would add and how you would roll back if the fix misbehaved in production.",
    recap: ["Corrective fixes faults, adaptive follows environment change, perfective improves, preventive reduces future risk.", "Safe change means reproduce, fix the cause small, test and plan rollback.", "Regression tests stop yesterday's fault returning tomorrow.", "Next, module 8 covers the team workflow that makes such changes reviewable."]
  },
  "intro-se-8": {
    prerequisites: ["Design components and interfaces from module 5", "Regression testing from module 6"],
    sections: [
      {
        heading: "Four students, one zip file, total confusion",
        explanation: "A project team emails a zip file around; two members edit the same login page, one overwrites the other's work, and nobody knows which copy is current. Version control records every change to files, who made it and why, so a team shares one history instead of many copies. Git is the most common such system. Used well, each person works separately, then proposes changes for inspection before they join the shared code.",
        checkpoint: "What problem does a shared history solve that sending files around does not?"
      },
      {
        heading: "Commits and branches",
        explanation: "A commit is a recorded snapshot of a focused change, with a message explaining it. A useful commit does one thing, such as fixing the seat-count check, and its message says what and why, not just update. A branch is a separate line of work where a feature can grow without disturbing the main branch, the shared version the team trusts. Small, focused commits are easier to review, easier to undo and easier to blame correctly when a fault appears. Mixing a bug fix, a redesign and formatting into one commit hides all three."
      },
      {
        heading: "Pull requests, review and done",
        explanation: "A pull request is a proposal to merge one branch into another, showing the exact differences for review. Reviewers should prioritise correctness, safety and maintainability: does it work, could it leak data or break something, and will the next person understand it? Style comments come after those. A definition of done is the team's agreed checklist for finished work, for example tests pass, review approved, documentation updated and the feature checked against its requirement. Agreeing it in advance prevents arguments about whether work is truly complete."
      },
      {
        heading: "Merge conflicts without panic",
        explanation: "A merge conflict happens when two branches change the same lines and Git cannot decide which version wins. It is normal teamwork, not a failure. Resolve it by reading both versions, talking to the other author if the intent is unclear and combining them deliberately, never by blindly deleting one side. Afterwards, rerun the tests and checks, because the combined code is new code that neither branch tested. The same applies after any merge: the result, not the pieces, is what users will run."
      }
    ],
    workedExamples: [
      {
        title: "Turning a messy commit into reviewable work",
        prompt: "A student commits login fixes, a new colour scheme and a renamed folder together with the message stuff. Improve this.",
        reasoning: ["Three unrelated changes in one commit cannot be reviewed or undone separately.", "Split them: one commit for the login fix, one for colours, one for the rename.", "Write messages that state the change and its reason."],
        solution: "Commits such as: fix login rejecting valid student numbers; apply new colour scheme to dashboard; rename images folder to assets. Each is proposed in its own pull request or clearly separated.",
        result: "A reviewer can approve the login fix quickly and question the colours without blocking it.",
        whyItWorks: "Focused, described changes keep review fast and make history readable months later."
      },
      {
        title: "Spot the mistake: winning a conflict by deletion",
        prompt: "During a merge conflict, a developer accepts only their version, discards a teammate's validation code and merges without running tests. What is wrong?",
        reasoning: ["The discarded code existed for a reason, probably to reject invalid input.", "Deleting it silently reintroduces the fault it prevented.", "Skipping tests means the merged result was never checked as a whole."],
        solution: "Read both sides, ask the teammate about intent, combine the changes so both behaviours survive, then rerun the full checks before merging.",
        result: "The merged code keeps both contributions and is verified in its combined form.",
        whyItWorks: "Conflicts mark places where two intents meet; resolving them is a design decision, not a contest."
      }
    ],
    guided: [
      {
        prompt: "Your team of four must add a lost-and-found feature to a campus app in two weeks. Sketch the workflow from starting work to done.",
        hints: ["Decide how branches and commits will be organised.", "Write a short definition of done before coding starts.", "Include review and what happens after a merge conflict."],
        solution: "Each member branches from main for one small piece, commits focused changes with clear messages, and opens a pull request. A teammate reviews for correctness, safety and maintainability. Done means tests pass, review is approved and the help page is updated. Conflicts are resolved by discussing intent, then checks are rerun on the merged result.",
        explanation: "The workflow keeps work parallel but visible, and the agreed definition of done removes guesswork at the end."
      }
    ],
    misconceptions: [
      "Git is just a backup tool. Its real value is shared history, parallel branches and reviewable change.",
      "Code review is mainly about style. Correctness, safety and maintainability matter more than formatting taste.",
      "A merge conflict means someone made an error. It usually means two people legitimately touched the same area."
    ],
    transfer: "Take a group project you have done or will do. Write its definition of done in four items, draft three commit messages for focused changes, and describe resolving a conflict in a shared file, including checks to rerun before calling the merge finished.",
    recap: ["A commit is a focused, described change in a shared history.", "Pull request review prioritises correctness, safety and maintainability.", "A definition of done states when work is truly finished.", "Next, module 9 asks what responsibilities come with building software for people."]
  },
  "intro-se-9": {
    prerequisites: ["Requirements and stakeholders from module 3", "Team review habits from module 8"],
    sections: [
      {
        heading: "Your app holds other people's lives",
        explanation: "A campus app might store phone numbers, hostel rooms, payment records and location. If that data leaks or the app excludes some students, real people are harmed. Ethics means reasoning about right and wrong in design choices; professional responsibility means a duty of care to users and the public, not only to whoever pays. Nigeria's Data Protection Act 2023 sets legal expectations for personal data, but your duty starts when you decide what to collect."
      },
      {
        heading: "Privacy begins with collecting less",
        explanation: "Data minimisation, also spelled data minimization, means collecting only the personal data a feature genuinely needs, keeping it only as long as needed and sharing it only for the stated purpose. A hostel maintenance form needs a room number and the fault, not a date of birth or contact list. Every extra field is extra risk if breached. Ask of each field: what decision does this enable, who sees it, and when is it deleted? If nobody can answer, remove it.",
        checkpoint: "Why is deleting an unnecessary field stronger protection than encrypting it?"
      },
      {
        heading: "Safety and accessibility are design duties",
        explanation: "Accessibility means people with different abilities can use the system: full keyboard access, clear text labels for screen readers, enough colour contrast and never meaning by colour alone. These shape layout and code from the start, not decoration at the end. Safety runs alongside: if a system could cause serious harm, such as wrong payment records, escalate the risk, meaning pass it to someone with authority to act, rather than quietly shipping."
      },
      {
        heading: "Reasoning through a hard choice",
        explanation: "When interests clash, work through the decision openly. Identify who is affected, including people with no voice in the project. List options and consequences, check them against law, professional standards and your organisation's rules, then choose the option you could defend to those affected. Document the reasoning and escalate when risk exceeds your authority. Deadline or client pressure does not erase responsibility; explain a refusal, offer a safer alternative and keep a record."
      }
    ],
    workedExamples: [
      {
        title: "Trimming a maintenance request form",
        prompt: "A proposed hostel repair form asks for full name, matriculation number, room, phone, date of birth, hometown and a photo of the student. Decide what stays.",
        reasoning: ["The repair team needs to find the room, understand the fault and contact the student.", "Name, room, phone and a fault description serve that purpose.", "Date of birth, hometown and a photo enable no repair decision and increase breach harm."],
        solution: "Keep name, room, phone and fault details, with matriculation number only if needed to verify residency. Remove date of birth, hometown and photo, and state how long requests are kept.",
        result: "The form still works for repairs while holding far less sensitive data.",
        whyItWorks: "Data minimisation reduces harm by removing data that could leak, rather than only guarding data that should never exist."
      },
      {
        title: "Spot the mistake: collect now, justify later",
        prompt: "A developer adds location tracking to a shop app just in case it helps marketing someday, without telling users. What is wrong?",
        reasoning: ["There is no current purpose, so consent cannot be informed.", "Continuous location is sensitive and a breach exposes movements.", "Just in case collection reverses minimisation: data first, justification later."],
        solution: "Remove the tracking. If a real feature later needs location, explain the purpose, ask permission, collect the least precise data that works and set a deletion period.",
        result: "Users are not silently tracked, and any future collection has a stated, testable purpose.",
        whyItWorks: "Purpose must come before collection, because users cannot agree to uses nobody has named."
      }
    ],
    guided: [
      {
        prompt: "You are building a campus transport booking page. Give two privacy choices and two accessibility choices you would make, with reasons.",
        hints: ["Ask what data a seat booking truly needs.", "Imagine booking using only a keyboard.", "Think about labels a screen reader would announce."],
        solution: "Privacy: collect name and phone for the booking, not date of birth; delete old booking records after an agreed period. Accessibility: every control reachable and operable by keyboard with a visible focus outline; clear text labels such as Choose departure time instead of unlabelled icons, and seat availability shown in words, not colour alone.",
        explanation: "Each choice either reduces data at risk or removes a barrier, and both are cheaper to build in now than to retrofit."
      }
    ],
    misconceptions: [
      "Privacy is only about passwords and hackers. What you collect, why and for how long matters just as much.",
      "Accessibility helps a tiny group, so it can wait. Keyboard access and clear labels also help anyone with a broken mouse, bright sunlight or a cheap phone.",
      "If a client asks for it, responsibility is theirs. Professionals keep their own duty to users and the public."
    ],
    transfer: "Examine an app or form you used recently and list the personal data it requested. For each item, write the purpose it serves or mark it unjustified. Then check one accessibility point, such as keyboard access or label clarity, and propose a specific fix with a reason a developer could act on.",
    recap: ["Data minimisation means collecting only what a stated purpose needs.", "Accessibility includes keyboard access, clear labels and meaning beyond colour.", "Serious safety risks must be escalated, not quietly shipped.", "Next, module 10 covers documenting decisions so others can trust and continue the work."]
  },
  "intro-se-10": {
    prerequisites: ["Team workflow and definition of done from module 8", "Recording decisions from module 9"],
    sections: [
      {
        heading: "It works on my laptop is not a handover",
        explanation: "A final-year team graduates, and new maintainers cannot even start the hostel portal: nobody recorded which versions it needs, how to configure it or how to run its tests. Documentation is the written knowledge that lets another person install, use, change and support a system without guessing. Handover is the deliberate transfer of that knowledge, plus access and open issues, to another team. Code alone rarely explains why choices were made."
      },
      {
        heading: "The README: a reproducible starting point",
        explanation: "A README is the first document in a project, usually shown on its repository page. A useful one states what the project does, what must be installed first, exact setup commands, how to run it, how to run the tests and where to get help. Reproducible means a fresh reader following the steps gets the same result, so include versions and example configuration with secrets removed, never real passwords. If setup needs a database or environment variables, name them and give safe example values.",
        code: "npm install\nnpm test\nnpm run dev",
        checkpoint: "Which of these belong in a README: exact test command, a real database password, required software versions?"
      },
      {
        heading: "ADRs: remembering why",
        explanation: "An ADR, an architecture decision record, is a short document capturing one significant decision: the context, the options considered, the choice made, its reasoning and its consequences. Six months later, when someone asks why the team chose one database over another, the ADR answers with evidence instead of folklore. Keep each record brief, number them in order and never rewrite history; if a decision changes, add a new record that supersedes the old one. User guides and interface documentation serve different readers, so label who each document is for."
      },
      {
        heading: "Release evidence and a real handover",
        explanation: "A release should carry evidence: what changed, which tests were run and their results, known issues, upgrade or rollback steps and who approved it. Handover then combines documents with access transfer, a walkthrough of the riskiest areas and a list of unfinished work with honest status. The strongest test of documentation is a fresh reader: give the README to someone new, watch silently while they set the project up, and fix every place they stumble. Their confusion is data about the document, not a fault in the reader."
      }
    ],
    workedExamples: [
      {
        title: "Writing a README outline that works",
        prompt: "Outline a README for a small course registration prototype built by your team.",
        reasoning: ["Start with purpose so readers know they are in the right place.", "List prerequisites with versions before any commands.", "Give setup, run and test commands exactly as typed, plus example configuration without secrets.", "End with known limitations and where to ask questions."],
        solution: "Sections: Overview; Prerequisites (Node version, database); Setup commands; Configuration example; Running locally; Running tests; Project structure; Known issues; Contributors and support contact.",
        result: "A new teammate can install, run and test the prototype without asking the original authors.",
        whyItWorks: "Reproducible steps replace tribal knowledge, so setup succeeds for a fresh reader, not only the author."
      },
      {
        title: "Spot the mistake: documentation as decoration",
        prompt: "A README says only: install dependencies and run it, works fine. The project is handed over. What is wrong?",
        reasoning: ["Which dependencies, which versions and which command are all unstated.", "Configuration and test instructions are missing, so nobody can verify the system.", "The author tested on a machine already configured, hiding every missing step."],
        solution: "Rewrite with prerequisites and versions, exact install, run and test commands, example configuration, and then have a fresh reader follow it on a clean setup and report every gap.",
        result: "Setup becomes reproducible and the handover can be checked rather than trusted.",
        whyItWorks: "Documentation proves itself when a stranger succeeds with it; the author's own machine proves nothing."
      }
    ],
    guided: [
      {
        prompt: "Your team chose to store hostel applications in a relational database instead of spreadsheets. Draft the core of an ADR for that choice.",
        hints: ["State the context and the problem first.", "Name at least one alternative you rejected and why.", "Include consequences, including a downside you accepted."],
        solution: "Context: applications were kept in shared spreadsheets, causing overwritten rows and no validation. Options: keep spreadsheets with stricter rules, or use a relational database. Decision: relational database, because concurrent applications need transactions and enforced fields. Consequences: setup and backups become the team's duty, and reporting needs queries instead of manual sorting.",
        explanation: "The record preserves the reasoning and trade-offs, so future maintainers can revisit the decision with evidence rather than guesswork."
      }
    ],
    misconceptions: [
      "Good code needs no documentation. Code shows what happens, rarely why, and never how to set the system up.",
      "Longer documentation is better documentation. Outdated pages mislead; short, current and tested documents win.",
      "Documentation is written at the end if time remains. Decisions recorded as they happen are accurate; reconstructed ones are fiction."
    ],
    transfer: "Take a project you have built and write or repair its README with prerequisites, exact setup and test commands and example configuration. Ask a friend who has never run it to follow only the document, note where they hesitate, and revise until they succeed unaided.",
    recap: ["A README gives reproducible setup, run and test commands.", "An ADR preserves a decision, its alternatives and its reasoning.", "Release evidence and fresh-reader checks make handover trustworthy.", "Apply all of this in your team projects and later courses, where documentation carries work between people."]
  },
  "problem-solving-1": {
    prerequisites: ["No coding is required. Be ready to describe a real task and its desired outcome."],
    sections: [
      { heading: "Define the problem before choosing a solution", explanation: "Problem solving begins by understanding the gap between the current situation and a desired outcome. A request such as 'build an app' is a proposed solution, not a problem statement. Ask who is affected, what they are trying to do, what happens now, what evidence shows difficulty, and what constraints matter. This prevents a team from efficiently building the wrong thing." },
      { heading: "Separate facts, assumptions, and open questions", explanation: "A fact is supported by evidence, such as support logs showing many duplicate bookings. An assumption is something believed but not yet checked, such as the cause being a confusing button. An open question is something the team still needs to learn. Recording the differences helps decide what to investigate before committing to a design." },
      { heading: "Make the problem narrow enough to investigate", explanation: "A useful problem statement names a specific group, situation, difficulty, and impact without prescribing the solution. Keep the scope small enough that you can observe the behaviour and decide whether a change helped. A well-framed problem can have several possible solutions; that is a strength, because evidence can guide the choice." }
    ],
    workedExamples: [
      { title: "Rewrite a solution-shaped request", prompt: "'We need a mobile app for the library.'", reasoning: ["The request already chooses a platform without showing why it is needed.", "Identify affected people and a task where they struggle.", "Look for evidence and constraints before selecting a feature."], solution: "Problem statement: 'Students who check loan availability while travelling often arrive at the library before learning that an item is unavailable, causing wasted trips. We need to determine whether clearer real-time availability would reduce these trips.'", result: "The statement leaves room for a mobile page, notifications, better catalogue data, or another suitable solution.", whyItWorks: "It describes a user, situation, difficulty, and impact without locking the team into a technology." },
      { title: "Expose an untested assumption", prompt: "A team sees abandoned registration forms and says, 'Students do not understand the instructions.'", reasoning: ["The abandonment is an observation; its cause is not yet known.", "Other explanations might include a technical failure, missing information, or lack of time.", "Gather evidence that distinguishes among these explanations."], solution: "Record the observed abandonment as evidence, list possible causes as assumptions, and observe users or inspect error and completion data before choosing a redesign.", result: "The team investigates the cause instead of treating a guess as fact.", whyItWorks: "Explicit uncertainty prevents premature solution decisions." }
    ],
    guided: [{ prompt: "A department asks for 'an AI chatbot to answer student questions.' Write a problem statement without assuming AI is the solution. Add one fact to collect and one assumption to test.", hints: ["Name a student group and a specific situation.", "Describe the difficulty and its impact.", "Choose evidence that could change what you build."], solution: "Problem statement: 'New students trying to find registration deadlines across several department pages often miss the correct date, creating avoidable delays and support requests.' Fact to collect: which pages students visit and what questions support receives. Assumption to test: students fail because information is hard to find rather than because the policy itself is unclear.", explanation: "The framing makes room for better navigation, clearer content, search, support, or automation based on evidence." }],
    misconceptions: ["A stakeholder's proposed feature is useful input, but it is not automatically the underlying problem.", "A plausible explanation is still an assumption until evidence supports it.", "A problem statement should not prescribe a programming language or product before the need is understood."],
    transfer: "Observe a small friction point in a service you use. Record the situation, affected person, difficulty, impact, known evidence, assumptions, and an open question. Do not propose a solution yet.",
    recap: ["Describe the desired outcome and present difficulty before selecting a tool.", "Separate observed facts from assumptions and open questions.", "A narrow, solution-neutral problem statement supports better investigation.", "Use evidence to decide which problem is worth solving first."]
  },
  "problem-solving-2": {
    prerequisites: ["Be able to describe a problem and its desired outcome in plain language."],
    sections: [
      { heading: "Decomposition turns a large task into smaller tasks", explanation: "Decomposition means splitting a complex problem into parts that are easier to understand, build, test, or assign. For a course-registration service, useful parts might be finding courses, checking eligibility, reserving a place, and confirming the result. A good split preserves the relationships between parts while making responsibilities clearer." },
      { heading: "Choose boundaries that reflect responsibilities", explanation: "Splitting work by screens alone can hide important shared rules. For example, capacity checks must be consistent whether a student registers through a web page or an administrative tool. A boundary around the enrolment rule may be more useful than duplicating that rule in each screen. Ask what can change independently, what data is needed, and which part owns each decision." },
      { heading: "Check that the pieces still cover the whole problem", explanation: "A decomposition is incomplete if it omits failure, communication, or cleanup. Registration includes not only successful enrolment but also full courses, duplicate attempts, expired sessions, and confirmation. A useful technique is to walk through a real scenario from beginning to end and ask which part handles every step and handoff." }
    ],
    workedExamples: [
      { title: "Decompose a course registration task", prompt: "A student must find a course, enrol if eligible, and know whether the place is secured.", reasoning: ["List the user-visible outcome and the decisions required.", "Assign each decision to one responsibility.", "Include the handoff and failure paths, not only the happy path."], solution: "1. Search and display courses. 2. Check student eligibility. 3. Check remaining capacity and reserve atomically. 4. Record the enrolment. 5. Show confirmation. Failure paths: course full, ineligible student, duplicate request, and storage failure. The reservation step must prevent two simultaneous requests from taking the same final place.", result: "The parts are small enough to discuss, but the end-to-end scenario still connects them.", whyItWorks: "The decomposition follows responsibilities and explicitly includes the risky boundary condition." },
      { title: "Find a poor decomposition", prompt: "Two separate screens each implement their own course-capacity check.", reasoning: ["The same rule is duplicated in two places.", "A policy change may update one screen but not the other.", "Move ownership of the rule to a shared responsibility with a clear interface."], solution: "Have both screens request enrolment through one EnrolmentService that owns eligibility and capacity rules. Keep the screens responsible for interaction and feedback.", result: "The rule is consistent and can be tested once at its owner, with integration checks for both screens.", whyItWorks: "The split aligns code ownership with the rule that must remain consistent." }
    ],
    guided: [{ prompt: "Break down a lost-property reporting service into responsibilities. Include creating a report, searching for a match, contacting the owner, and at least two failure or privacy cases.", hints: ["Start with the full user outcome.", "Give each policy decision a clear owner.", "Consider duplicate reports, false matches, and personal information."], solution: "Responsibilities: ReportSubmission validates and records a report; Matching compares permitted attributes; ContactWorkflow sends a privacy-preserving message without exposing contact details; CaseManagement records claim and resolution. Cases include duplicate reports and uncertain matches requiring human confirmation. Restrict access to personal data and avoid publishing sensitive item details.", explanation: "The answer separates tasks and brings safety and privacy into the decomposition rather than bolting them on later." }],
    misconceptions: ["Decomposition does not mean splitting work into arbitrary tiny functions.", "A screen is not always the right boundary for a business rule.", "A happy-path-only decomposition is incomplete when failure changes the outcome or risks users."],
    transfer: "Take a multi-step task from a school service. Split it by responsibility, identify handoffs, mark one rule that needs a single owner, and trace both a successful and failed scenario.",
    recap: ["Decompose to reduce complexity while keeping the whole outcome visible.", "Choose boundaries around responsibilities, data, and likely change.", "Give important rules a clear owner to prevent inconsistent duplicates.", "Walk through failures and handoffs to test whether the decomposition is complete."]
  },
  "problem-solving-3": {
    prerequisites: ["Understand basic decomposition and the idea of a component responsibility."],
    sections: [
      { heading: "An algorithm needs inputs and produces outputs", explanation: "Before writing steps, identify the information a process receives and the result it must produce. Inputs may come from a person, a file, another service, or stored data. Outputs may be a displayed answer, a saved record, or a decision. A process can also change state, such as reserving a seat, so describe that effect explicitly." },
      { heading: "State assumptions and constraints", explanation: "An input description should say what values are allowed and what can be missing or invalid. If a grade must be between 0 and 100, the algorithm needs a defined response to -4, 101, or text. Constraints define limits that affect a solution, such as available memory, response time, privacy rules, or a fixed number of course places. Hidden assumptions become bugs when real inputs violate them." },
      { heading: "Define output behaviour for failure", explanation: "Good specifications explain what happens for valid and invalid inputs. A function that calculates an average might reject an empty list rather than divide by zero. A booking operation might return 'unavailable' without changing the reservation state. Clear failure behaviour lets code and tests agree about what users should see and what must not happen." }
    ],
    workedExamples: [
      { title: "Specify a grade classification function", prompt: "Design the input and output contract for a function that classifies a percentage mark.", reasoning: ["Name the input and its valid range.", "Define boundaries so adjacent classifications do not overlap or leave gaps.", "Specify invalid input behaviour and what the function returns."], solution: "Input: a numeric mark from 0 through 100, inclusive. Output: one label using the institution's published thresholds. Invalid or missing marks produce a validation error and no classification. The exact threshold table must be supplied by the institution rather than guessed.", result: "The contract separates the algorithm from the policy values and makes boundary tests possible.", whyItWorks: "Inputs, outputs, and invalid cases are explicit, and policy is not silently invented." },
      { title: "Specify a seat reservation operation", prompt: "The input is a request for a course seat. What must the output contract clarify?", reasoning: ["A success response should identify the confirmed reservation.", "A failure response should distinguish meaningful reasons.", "State whether failure changes course capacity or the student's enrolment."], solution: "Return either a confirmed enrolment identifier or a rejection reason such as full, ineligible, or invalid request. A rejected request must not consume a seat. Two concurrent requests for one remaining seat must result in at most one success.", result: "The output contract describes both the message and the system state.", whyItWorks: "Software behaviour includes side effects; a useful contract states what changes and what does not." }
    ],
    guided: [{ prompt: "Define inputs, outputs, constraints, and invalid-input behaviour for a function that calculates the total price of a shopping basket with a discount code.", hints: ["Identify the information needed to calculate the total.", "State currency and discount constraints instead of leaving them implicit.", "Decide what happens for an empty basket or unknown code."], solution: "Inputs: basket line items with non-negative quantities and unit prices, plus an optional code. Output: a total in the chosen currency and a validation result. Constraints: currency rounding rules and whether discounts can exceed the subtotal must be specified. Empty basket returns zero or a documented validation outcome; an unknown code is rejected with a clear reason and does not silently apply a discount.", explanation: "A complete contract makes policy gaps visible before implementation and gives testers concrete edge cases." }],
    misconceptions: ["Inputs are not limited to keyboard values; stored data, time, configuration, and service responses are inputs too.", "An output may include a state change, not just text printed on screen.", "An invalid input should not be handled by a vague 'error' unless the contract says what the user and system observe."],
    transfer: "Write a contract for a function or service you plan to build. Include input types and ranges, success output, side effects, invalid cases, and at least one constraint that needs a policy decision.",
    recap: ["Identify all information a process receives, including external and stored data.", "Define outputs and side effects for success and failure.", "State assumptions, boundaries, and constraints explicitly.", "A clear contract becomes a direct source for implementation and tests."]
  },
  "problem-solving-4": {
    prerequisites: ["Know how to state a problem's inputs and outputs. Basic Python familiarity is helpful but not required; each line is explained below."],
    sections: [
      { heading: "Translate the task into precise steps first", explanation: "An algorithm is a finite, ordered set of steps for solving a class of problems. Before typing code, write down the inputs, the result, the rules, and what should happen at boundaries. For a problem that returns the largest number in a non-empty list, the input is a list of numbers, the output is one number from that list, and the rule is to keep the largest value seen so far. Starting with the first value works even when every number is negative.", code: "Algorithm in plain steps:\n1. Assume the first number is currently largest.\n2. Visit each remaining number in order.\n3. If the current number is larger, remember it instead.\n4. Return the remembered number.", checkpoint: "Why is starting with 0 incorrect for a list such as [-8, -3, -11]?" },
      { heading: "Implement one step at a time", explanation: "Now translate each plain-language step into code. A variable named largest stores the best answer found so far. The loop visits each remaining item. The if statement compares it with largest and updates the stored answer only when the new item is bigger. The return statement sends the final result back to the caller.", code: "def largest_number(numbers):\n    if not numbers:\n        raise ValueError(\"numbers must not be empty\")\n\n    largest = numbers[0]\n    for number in numbers[1:]:\n        if number > largest:\n            largest = number\n    return largest\n\nprint(largest_number([4, 9, 2, 7]))  # 9\nprint(largest_number([-8, -3, -11]))  # -3" },
      { heading: "Trace the changing state", explanation: "A trace records values as the algorithm runs. With [4, 9, 2, 7], largest begins at 4. The next number, 9, is greater, so largest becomes 9. The next number, 2, is not greater, so largest stays 9. The final number, 7, is also not greater, so the function returns 9. Tracing makes the loop's behaviour visible instead of asking you to trust it.", code: "number | largest before | comparison | largest after\n4       | 4               | first item | 4\n9       | 4               | 9 > 4      | 9\n2       | 9               | 2 > 9      | 9\n7       | 9               | 7 > 9      | 9", checkpoint: "Trace [5, 5]. Does the comparison update the answer on the second item? Does the final result change?" },
      { heading: "Test ordinary, boundary, and invalid cases", explanation: "One successful example is not enough. A single-element list checks the smallest valid input. A list with repeated values checks ties. A list of negative numbers catches the common mistake of starting from zero. An empty list tests the stated precondition and should produce the documented error. These cases connect the problem contract to executable evidence." }
    ],
    workedExamples: [
      { title: "Find the smallest value by changing the invariant", prompt: "Adapt the largest-value algorithm to find the smallest number.", reasoning: ["Keep the same input and non-empty precondition.", "The stored answer still begins with the first real input value.", "Change the comparison so a smaller value replaces the current answer."], solution: "Use `if number < smallest: smallest = number`. Do not change the loop's role or the empty-list handling.", result: "For [4, 9, 2, 7], the returned value is 2.", whyItWorks: "The variable represents the smallest value seen so far, an invariant maintained after every loop step." },
      { title: "Use tests to expose a faulty starting value", prompt: "A learner initializes largest to 0. Which test reveals the error?", reasoning: ["A list of positive values may still return the correct answer.", "A list containing only negative values should return a negative member.", "Starting from zero incorrectly allows a value not present in the input to win."], solution: "Test `largest_number([-8, -3, -11])`; the correct answer is -3, while the faulty algorithm returns 0.", result: "The failing test identifies an invalid assumption about the input domain.", whyItWorks: "A carefully chosen test distinguishes the correct algorithm from a plausible but faulty one." }
    ],
    guided: [{ prompt: "Write a function that counts how many numbers in a list are greater than 10. Define what an empty list returns, write the loop, and trace it with [4, 11, 12].", hints: ["The count begins at zero because it counts matches, not the largest input value.", "For each number, check the stated condition and increase the count when it is true.", "After 4, 11, and 12, the count should be 0, then 1, then 2."], solution: "`def count_over_ten(numbers):\n    count = 0\n    for number in numbers:\n        if number > 10:\n            count += 1\n    return count` An empty list returns 0 because no item meets the condition. For [4, 11, 12], count changes 0 → 0 → 1 → 2.", explanation: "The accumulator (count) summarizes how many items have satisfied the condition so far. Its meaning remains stable throughout the loop." }],
    misconceptions: ["Starting a maximum at zero is only safe if the input is guaranteed to contain a non-negative value; starting with the first actual element avoids that hidden assumption.", "A loop is not a magic repeat. Its state changes each iteration, and tracing those changes explains the result.", "One passing example cannot show that an algorithm handles boundaries or invalid input."],
    transfer: "Implement and test `count_over_ten` in a Python interpreter. Include an empty list, values exactly equal to 10, one value above 10, and repeated values. Save the code and a trace of one test. Then adapt it to count values less than zero.",
    recap: ["Write the input, output, rule, and boundary behaviour before coding.", "Translate one step at a time and state what each variable represents.", "Trace loop state to explain how the result is produced.", "Use ordinary, boundary, and invalid tests to challenge assumptions."]
  },
  "problem-solving-5": {
    prerequisites: ["Module 3: stating inputs, outputs, and invalid cases.", "Module 4: following a loop over list items."],
    sections: [
      { heading: "A shop list shows why steps need a contract", explanation: "A small shop lists stock as beans, rice, garri, rice. Asked for the first rice, you scan from the left and stop at position 1, counting from 0 as Python does. An algorithm is a finite set of clear steps solving a whole class of such problems, not just this list. Finite means it must end; clear means each step has one meaning.", checkpoint: "Why is 'look through the list somehow' not an algorithm?" },
      { heading: "Correctness is judged against the contract", explanation: "Fix the contract first: input is a list and a target; output is the index of the first match, or -1 if there is none. Index means position number, starting at 0. The -1 matters because 0 is a real position, so it cannot also mean 'not found'. Correct means meeting the contract for every allowed input, including an empty list and repeats." },
      { heading: "Linear search checks one item at a time", explanation: "Linear search is that scan written precisely. Compare each item with the target; on a match, return its index at once; if the list runs out, return -1. Returning at once is what makes the result the first match when duplicates exist. Below, enumerate gives each item with its index.", code: "def first_index(items, target):\n    for index, item in enumerate(items):\n        if item == target:\n            return index\n    return -1\n\nprint(first_index(['beans', 'rice', 'garri', 'rice'], 'rice'))  # 1\nprint(first_index(['beans', 'garri'], 'rice'))  # -1", checkpoint: "How many comparisons does the first call make?" },
      { heading: "Count the work, not just the answer", explanation: "Two correct algorithms can differ in work done. Count comparisons: finding rice took 2. In the worst case, target last or absent, a list of n items needs n comparisons. Worst case compares methods fairly, because timing depends on the machine. Early exit saves work only when the match is early." }
    ],
    workedExamples: [
      { title: "Search a course list with a duplicate", prompt: "Find the first index of 'MTH101' in ['PHY101', 'MTH101', 'CHM101', 'MTH101'].", reasoning: ["Index 0 is 'PHY101', not the target, so continue.", "Index 1 matches, so return 1 immediately.", "Index 3 is never examined, correctly, since the contract asks for the first match."], solution: "first_index returns 1 after 2 comparisons.", result: "Stopping at the first match handles duplicates as the contract states.", whyItWorks: "Checking in order means the first match found is the earliest in the list." },
      { title: "Spot the last-match mistake", prompt: "A learner stores every match and returns it after the loop. Their not-found test passes. What is wrong?", reasoning: ["The passing test only checks absence, where both versions return -1.", "Try duplicates: ['beans', 'rice', 'garri', 'rice'], target 'rice'.", "Their version keeps overwriting and returns 3; the contract requires 1."], solution: "Restore the immediate return inside the loop, then retest duplicates and absence.", result: "Without a duplicate test, first-match and last-match look identical.", whyItWorks: "A test where the two behaviours differ exposes the mistake at once." }
    ],
    guided: [{ prompt: "Write first_below(scores, limit): index of the first score strictly below limit, or -1. Test [72, 65, 48, 40] and [72, 65] with limit 50.", hints: ["Copy first_index, comparing with < instead of ==.", "Return as soon as a score qualifies.", "The -1 sits after the loop."], solution: "def first_below(scores, limit):\n    for index, score in enumerate(scores):\n        if score < limit:\n            return index\n    return -1\n\nReturns 2 for the first list (48 is first below 50), -1 for the second.", explanation: "Only the comparison changed; contract, early return, and not-found value carry over." }],
    misconceptions: ["An algorithm is not a program. The same algorithm fits Python, pseudocode, or plain steps; the contract decides correctness.", "Returning 0 for 'not found' is a bug, because 0 is a valid index.", "Finding the target once proves little. Duplicates and absence are in the contract too."],
    transfer: "A department office wants the first free tutorial room. Write the contract, implement first_free(rooms) where entries are True if free, and test free-first, free-last, and none free. State worst-case comparisons for 30 rooms.",
    recap: ["An algorithm is finite, unambiguous steps for a class of problems.", "Correctness means meeting the contract for every allowed input.", "Linear search returns the first match at once, or -1.", "Worst-case comparisons compare methods fairly. Next: pseudocode."]
  },
  "problem-solving-6": {
    prerequisites: ["Module 5: stating a contract and following a search.", "No Python syntax needed; precise wording is the point."],
    sections: [
      { heading: "Plan the pass count before touching a keyboard", explanation: "A lecturer with 40 test scores wants to know how many scored at least 50. Coding immediately tangles counting, checking bad scores, and printing together. Pseudocode is a written plan using short structured lines instead of a real language. It settles the logic first; translation into Python comes afterwards." },
      { heading: "Keywords show the structure", explanation: "Pseudocode borrows keywords so structure is visible: SET assigns, IF and ELSE choose, FOR EACH repeats over a list, RETURN gives back the result. Indentation, spaces starting a line, shows which lines sit inside an IF or loop. No single official pseudocode exists, so consistency matters more than exact words.", code: "SET count TO 0\nFOR EACH score IN scores:\n    IF score >= 50:\n        SET count TO count + 1\nRETURN count", checkpoint: "Which line runs only for scores of at least 50? How does indentation show it?" },
      { heading: "Write conditions a stranger could follow", explanation: "Each line should state exactly what is tested and what changes. 'Handle good scores' is too vague: does 50 count, and what happens to 140? 'IF score >= 50' settles the boundary. Name variables by their job, like count or total. If a classmate must ask what a line means, rewrite the line." },
      { heading: "Validation belongs in the plan", explanation: "Scores should lie between 0 and 100, but real data has typing errors. Decide in the pseudocode what a bad score does: here it returns an error and stops, rather than being quietly counted. Module 3 called this invalid-input behaviour; pseudocode is where you write it down, so code and tests inherit a clear rule." }
    ],
    workedExamples: [
      { title: "Count passes and reject bad scores", prompt: "Write pseudocode counting scores of at least 50, rejecting any outside 0 to 100.", reasoning: ["Start count at 0.", "Check validity before counting, so 140 is never a pass.", "Only valid scores of 50 or more increase count; indentation must show this.", "Return after the loop, so every score is examined."], solution: "SET count TO 0\nFOR EACH score IN scores:\n    IF score < 0 OR score > 100:\n        RETURN 'invalid score'\n    IF score >= 50:\n        SET count TO count + 1\nRETURN count\n\nOn [72, 49, 50, 88], count goes 0, 1, 1, 2, 3.", result: "Boundary 50 counts as a pass; 49 does not.", whyItWorks: "Validity first, explicit boundary, and count changes only in the pass branch." },
      { title: "Fix indentation that counts everyone", prompt: "This plan returns 4 for [72, 49, 50, 88]. Find the fault.\nSET count TO 0\nFOR EACH score IN scores:\n    IF score >= 50:\n    SET count TO count + 1\nRETURN count", reasoning: ["The SET line is not indented under the IF, so it runs for every score.", "Hence the result equals the number of scores, whatever their values.", "[10, 20] would return 2 instead of 0, exposing it."], solution: "Indent SET inside the IF:\n    IF score >= 50:\n        SET count TO count + 1", result: "Now [72, 49, 50, 88] returns 3 and [10, 20] returns 0.", whyItWorks: "Indentation defines which lines a condition controls; it is not decoration." }
    ],
    guided: [{ prompt: "Write pseudocode counting shop items with stock below 5, for reordering. Stock cannot be negative. Test mentally on [12, 3, 5, 0, 7].", hints: ["Mirror the pass counter: counter, loop, validity check, condition.", "Below 5 means stock < 5; exactly 5 is excluded.", "Return an error for negative stock, as in the example."], solution: "SET reorder TO 0\nFOR EACH stock IN stock_levels:\n    IF stock < 0:\n        RETURN 'invalid stock'\n    IF stock < 5:\n        SET reorder TO reorder + 1\nRETURN reorder\n\nValues 3 and 0 qualify, so it returns 2.", explanation: "Same skeleton, new problem: only the condition and invalid case changed." }],
    misconceptions: ["Pseudocode is not meant to run. Its reader is a person checking logic.", "Vague lines like 'process the scores' hide the decisions pseudocode exists to settle.", "Copying finished code into pseudocode adds nothing; plan before syntax distracts you."],
    transfer: "Write pseudocode totalling a week of daily transport fares in naira, rejecting negative fares. Translate it to Python, run both on [500, 500, 700, 0, 500], confirm 2200, and note any decision Python forced that pseudocode left open.",
    recap: ["Pseudocode records logic in structured lines, free of syntax.", "Keywords and indentation show assignment, choice, repetition, return.", "State boundaries and invalid behaviour exactly, in the plan.", "A plan classmates follow without questions is ready to code. Next: flowcharts."]
  },
  "problem-solving-7": {
    prerequisites: ["Module 6: pseudocode with IF, loops, and indentation.", "You can follow arrows and say which step comes next."],
    sections: [
      { heading: "A login screen is a path, not a list", explanation: "A wrong password does not end the story: the screen asks again, but only a few times before locking. Branching, repeating steps are hard to hold as a list. A flowchart diagrams an algorithm: boxes are steps, diamonds are decisions, arrows show order of travel. It suits problems where the path matters, like login retries." },
      { heading: "Each shape has one job", explanation: "Standard shapes keep diagrams readable. An oval (terminator) marks Start and End. A rectangle is a process, an action like 'attempts = attempts + 1'. A diamond is a decision holding a yes-or-no question. A parallelogram is input or output, like reading a password. Arrows (flow lines) connect steps in running order.", code: "( Start )\n    |\n    v\n/ read score /\n    |\n    v\n< valid? >-No-> / error / -> ( End )\n    | Yes\n    v\n[ compute grade ]\n    |\n    v\n( End )", checkpoint: "Which shape decides here, and what are its exits?" },
      { heading: "Label every exit from a decision", explanation: "A diamond has two outgoing arrows, each labelled Yes or No. An unlabelled exit forces guessing, and guesses differ. Keep the question answerable yes or no: 'score >= 50?' works; 'check the score' is an action, not a question. A decision seeming to need three exits is really two decisions." },
      { heading: "Every loop needs a way out", explanation: "An arrow pointing back up creates repetition. Something must change each pass so the loop can end; in a login chart, the attempt counter increases and a decision checks it. Trace with a finger: follow three wrong passwords and confirm you reach End. Circling forever means the chart found a bug early." }
    ],
    workedExamples: [
      { title: "Chart a login with three attempts", prompt: "Draw a flowchart for login allowing at most 3 attempts, then locking.", reasoning: ["Start attempts at 0; read a password each pass.", "Correct goes to welcome and End.", "Wrong increases attempts; a decision checks the limit.", "Below 3, loop back; at 3, show locked and end."], solution: "( Start )\n    |\n    v\n[ attempts = 0 ]\n    |\n    v\n/ read password / <----+\n    |                  |\n    v                  |\n< correct? >-Yes-> / welcome / -> ( End )\n    | No               ^\n    v                  |\n[ attempts += 1 ]      |\n    |                  |\n    v                  |\n< attempts < 3? >-- Yes -+\n    | No\n    v\n/ locked / --> ( End )", result: "Three wrong passwords lock; a correct one at any attempt welcomes.", whyItWorks: "The counter changes each pass, so retrying cannot repeat forever." },
      { title: "Spot the loop with no exit", prompt: "A learner omits the attempts counter: wrong password loops straight back to 'read password'. What goes wrong?", reasoning: ["Trace with a finger, choosing No every time.", "Nothing in the loop changes, so the No path repeats without limit.", "That path never reaches End, breaking the rule that algorithms finish."], solution: "Add a counter increasing after each failure, plus a decision exiting to a locked message at the limit, as above.", result: "Every path now ends: welcome, or locked after 3 failures.", whyItWorks: "Finger-tracing each outcome exposes paths that never terminate." }
    ],
    guided: [{ prompt: "Draw a text flowchart for borrowing a library book: read the member card, check for an overdue book, then refuse with a message or issue the book. Every path reaches End.", hints: ["One diamond: 'overdue?' with labelled exits.", "Reading the card is input (parallelogram); issuing is a process.", "Each branch ends at its own End oval."], solution: "( Start )\n    |\n    v\n/ read card /\n    |\n    v\n< overdue? >-Yes-> / refuse / -> ( End )\n    | No\n    v\n[ issue book ]\n    |\n    v\n/ show due date / --> ( End )", explanation: "One labelled decision splits the paths, and both terminate." }],
    misconceptions: ["A flowchart is not a screen drawing. It shows decision order, not colours or layout.", "A diamond with one exit is not a decision; use a process rectangle.", "Steps happen next only if an arrow leads there, not by nearness on the page."],
    transfer: "Chart buying a data bundle: read price and balance, decide if balance covers it, then deduct and confirm or show insufficient balance. Trace balance above, equal to, and below price; the equal case must succeed.",
    recap: ["Ovals start/end, rectangles act, diamonds decide, parallelograms read/show.", "Label every decision exit Yes or No.", "Loops must change something each pass to terminate.", "Finger-tracing finds missing exits early. Next: decisions in code."]
  },
  "problem-solving-8": {
    prerequisites: ["Module 7: reading a decision diamond with labelled exits.", "Module 6: a condition like score >= 50 is true or false."],
    sections: [
      { heading: "One score, several possible grades", explanation: "A result checker turns a score into a grade letter: 85 and 55 follow different paths, and the program must choose. A decision structure is code selecting which block runs based on a condition. The condition is a Boolean expression, evaluating to True or False, such as score >= 70. Each value must land in exactly one correct branch." },
      { heading: "if, elif, and else test in order", explanation: "Python tests if first. If False, it tries each elif ('else if') in written order. The first True condition wins; the rest are skipped. If none is True, else runs, a good home for the lowest band. Indentation decides which lines belong to each branch, as in pseudocode.", code: "def grade(score):\n    # Example policy only, not a real institution rule.\n    if score >= 70:\n        return 'A'\n    elif score >= 60:\n        return 'B'\n    elif score >= 50:\n        return 'C'\n    else:\n        return 'F'\n\nprint(grade(85), grade(60), grade(49))  # A B F", checkpoint: "For score 60, which conditions are tested and which wins?" },
      { heading: "Order matters when conditions overlap", explanation: "A score of 85 satisfies >= 70, >= 60, and >= 50 at once. The chain works only because the highest threshold is tested first and the first match wins. Test >= 50 first and 85 stops there, labelled C. With overlapping conditions, order from highest threshold downwards and let elif exclude bands above." },
      { heading: "Boundaries and invalid values need a decision", explanation: "A boundary is where behaviour changes: here 70, 60, 50. Using >= gives 70 itself an A; > would push it to B. Policy decides which is right; your job is matching it and testing the boundary value. Also decide on 140 or -5: validate first and return an error, rather than awarding an A to an impossible score." }
    ],
    workedExamples: [
      { title: "Classify scores at the boundaries", prompt: "Using the example policy above, classify 70, 69, 50, 49.", reasoning: ["70 meets >= 70: A. The boundary belongs to the higher band.", "69 fails >= 70, meets >= 60: B.", "50 meets only >= 50: C.", "49 meets none, so else gives F."], solution: "70 A, 69 B, 50 C, 49 F.", result: "Boundary values and those just below land in neighbouring bands, no gaps.", whyItWorks: "Descending thresholds with >= give every score exactly one band." },
      { title: "Fix a chain that labels 80 as B", prompt: "A learner tests >= 60 before >= 70; 80 comes out B. Explain and fix.", reasoning: ["80 satisfies >= 60, so that branch wins before the A test.", "Their test, 65, is B in both versions, hiding the fault.", "Testing 80 separates the versions at once."], solution: "Reorder highest first: >= 70 A, >= 60 B, >= 50 C, else F. Retest 80, 65, 55, 40.", result: "80 now returns A; other bands unchanged.", whyItWorks: "With overlap, the first True branch must be the most specific one." }
    ],
    guided: [{ prompt: "Example fare policy: under 5 free, 5 to 17 pays 200 naira, 18 to 59 pays 500, 60 or above pays 300. Write fare(age), rejecting negative ages. Test 4, 5, 17, 18, 59, 60.", hints: ["Reject age < 0 first.", "Testing age < limit from the youngest band avoids overlap traps.", "Ages 5, 18, 60 belong to the band starting there."], solution: "def fare(age):\n    if age < 0:\n        return 'invalid age'\n    elif age < 5:\n        return 0\n    elif age < 18:\n        return 200\n    elif age < 60:\n        return 500\n    else:\n        return 300\n\nAges 4, 5, 17, 18, 59, 60 give 0, 200, 200, 500, 500, 300.", explanation: "Each elif sees only ages failing earlier tests, so age < 18 means 5 to 17 there." }],
    misconceptions: ["elif branches do not all run. Once one wins, the chain ends.", "score > 70 instead of >= 70 misclassifies exactly the boundary students.", "else is not an error bin: invalid values reaching it get a grade, not rejection."],
    transfer: "Example bundle policy: under 1 GB costs 300 naira, 1 to under 5 GB costs 1000, 5 to under 20 GB costs 3000, 20 GB or more costs 8000. Write bundle_price(gb), reject zero and negatives, test 0.5, 1, 4.9, 5, 19.9, 20.",
    recap: ["A Boolean condition selects one branch in an if/elif/else chain.", "Test overlapping thresholds highest or most specific first.", "Boundaries belong where policy states; test them directly.", "Validate impossible values before classifying. Next: repetition."]
  },
  "problem-solving-9": {
    prerequisites: ["Module 8: writing a condition and predicting its branch.", "Module 4: a for loop visiting items and updating a variable."],
    sections: [
      { heading: "Adding a week of fares by hand does not scale", explanation: "A student paying bus fare twice daily wants the weekly total. fare1 + fare2 + fare3 works for a week, fails for a term. Repetition, or iteration, runs the same steps many times under controlled conditions; a loop is the structure doing it. Describe one step, 'add this fare', and let the loop apply it to each value." },
      { heading: "A for loop visits a collection", explanation: "Use for when you have a collection, like a list of fares; the loop variable takes each value in turn. An accumulator builds a result across passes, like total below, starting at a sensible value (0) before the loop. A counter is the same idea for counting, rising by 1 when a condition holds.", code: "fares = [500, 500, 700, 0, 500]\ntotal = 0\nfor fare in fares:\n    total = total + fare\nprint(total)  # 2200", checkpoint: "What is total after the third fare?" },
      { heading: "A while loop repeats until a condition fails", explanation: "Use while when the number of passes is not known ahead. Saving 200 naira daily towards a 1000 naira bundle takes 5 days, but code should not hard-code 5. The loop checks its condition before each pass, repeating while True. Get three parts right: starting state, update inside, and a condition that eventually becomes False.", code: "balance = 0\ndays = 0\nwhile balance < 1000:\n    balance = balance + 200\n    days = days + 1\nprint(balance, days)  # 1000 5" },
      { heading: "Termination and off-by-one errors", explanation: "Termination means the loop eventually stops. Forget balance = balance + 200 and balance < 1000 stays True forever: an infinite loop. The other classic fault is off by one, a pass too many or few. range(1, n) stops before n, so counting 1 to n needs range(1, n + 1). Testing n = 0 and n = 1 catches most cases." }
    ],
    workedExamples: [
      { title: "Total and average a shop's daily sales", prompt: "Sales: [12000, 9500, 15000, 8000, 11000] naira. Compute total and daily average with a loop.", reasoning: ["Accumulate: 12000, 21500, 36500, 44500, 55500.", "Average is total divided by 5 days.", "Guard division: an empty list would divide by zero."], solution: "def average_sales(sales):\n    if not sales:\n        return 0\n    total = 0\n    for amount in sales:\n        total = total + amount\n    return total / len(sales)\n\nReturns 11100.0, from total 55500.", result: "Total 55500 naira; average 11100 per day.", whyItWorks: "The accumulator holds the sum so far; after the last pass, the full total." },
      { title: "Stop a counting loop that never ends", prompt: "This should print 1, 2, 3 but hangs. Find the fault.\ncount = 1\nwhile count <= 3:\n    print(count)", reasoning: ["count is 1 and 1 <= 3 is True, so the body runs.", "Nothing changes count, so the condition stays True.", "It prints 1 forever: no progress towards exit."], solution: "Add the update inside:\ncount = 1\nwhile count <= 3:\n    print(count)\n    count = count + 1\n\ncount reaches 4, condition fails, loop stops.", result: "Prints 1, 2, 3 and terminates.", whyItWorks: "Each pass moves count towards the value making the condition False." }
    ],
    guided: [{ prompt: "Write sum_to(n) returning 1 + 2 + ... + n with a loop. Decide n = 0; test 0, 1, 5.", hints: ["range(1, n + 1) includes n.", "Accumulator starts at 0, correct even if the loop never runs.", "For n = 5, running totals: 1, 3, 6, 10, 15."], solution: "def sum_to(n):\n    total = 0\n    for number in range(1, n + 1):\n        total = total + number\n    return total\n\nsum_to(0) is 0 (range(1, 1) is empty), sum_to(1) is 1, sum_to(5) is 15.", explanation: "No special empty case needed: starting at 0 means 'nothing added yet'." }],
    misconceptions: ["while is not 'for but longer': for visits a collection, while depends on a condition.", "Sums and counts start at 0; starting at the first value suits maximum problems (module 4).", "Working for n = 5 does not guarantee n = 0. Zero passes is a real case."],
    transfer: "A student saves towards a 4500 naira textbook, some days nothing: [300, 0, 300, 600, 0, 300]. Report total saved and days with saving above zero, then how many more 300 naira days she needs.",
    recap: ["for visits a collection; while repeats while a condition holds.", "Accumulators start before the loop, update inside it.", "Every loop needs progress towards a False condition.", "Test zero and one pass for off-by-one errors. Next: tracing."]
  },
  "problem-solving-10": {
    prerequisites: ["Module 9: for and while loops with an accumulator.", "Module 8: predicting which branch a condition selects."],
    sections: [
      { heading: "The answer is wrong, but where did it go wrong?", explanation: "Code totalling [2, 4, 1] prints 10 instead of 7. The final number alone cannot say which step failed. Tracing records each variable's value after every step, usually in a table, so you watch the algorithm think. It turns 'wrong somewhere' into 'first wrong on this pass', a problem you can fix." },
      { heading: "Build a trace table, one row per step", explanation: "Give each variable a column, plus the condition result where decisions matter. First row: starting values, before anything runs. Then execute one step at a time exactly as written, not as intended, recording new values. If code says total = total + number + 1, the trace adds that extra 1, even though it should not be there.", code: "total = 0\nfor number in [2, 4, 1]:\n    total = total + number\nprint(total)  # 7\n\nnumber | total after\nstart  | 0\n2      | 2\n4      | 6\n1      | 7", checkpoint: "If total started at 1, what would print?" },
      { heading: "Compare expected and actual; find first divergence", explanation: "Write expectations first: running totals 2, 6, 7. Then trace actual behaviour. The first row where they disagree is the divergence point; the fault is in the step producing that row. Later rows are wrong only by inheriting a wrong value. Fixing at divergence avoids patching downstream symptoms." },
      { heading: "Trace decisions as well as values", explanation: "Loops with conditions need the condition result in the table. Counting scores of at least 50 in [72, 49, 50]: record score, whether score >= 50 is True or False, and count after: 1, 1, 2. Boundary 50 then shows its True explicitly. Many mystery bugs are one condition quietly evaluating opposite to the writer's assumption." }
    ],
    workedExamples: [
      { title: "Trace insertion sort pass by pass", prompt: "Insertion sort builds a sorted part one item at a time. Trace it on [4, 1, 3].", reasoning: ["Sorted part [4]; insert 1: smaller than 4, shift 4 right, giving [1, 4, 3].", "Insert 3: smaller than 4, shift 4 right; larger than 1, so stop: [1, 3, 4].", "No items remain; sorted."], solution: "def insertion_sort(values):\n    result = list(values)\n    for i in range(1, len(result)):\n        key = result[i]\n        j = i - 1\n        while j >= 0 and result[j] > key:\n            result[j + 1] = result[j]\n            j = j - 1\n        result[j + 1] = key\n    return result\n\ninsertion_sort([4, 1, 3]) returns [1, 3, 4].", result: "Each pass inserts one item correctly among those before it.", whyItWorks: "The part before i stays sorted, so shifting larger items right finds key's gap." },
      { title: "Find where a count first diverges", prompt: "Counting scores of at least 50 in [72, 49, 50] returns 3. Trace and find the fault.\ncount = 0\nfor score in [72, 49, 50]:\n    count = count + 1\n    if score >= 50:\n        pass\nprint(count)", reasoning: ["Expected counts: 1, 1, 2. Actual: 1, 2, 3.", "First divergence: score 49, expected 1, actual 2.", "The increment sits outside the if, and pass does nothing, so the condition has no effect."], solution: "Move the increment inside:\ncount = 0\nfor score in [72, 49, 50]:\n    if score >= 50:\n        count = count + 1\nprint(count)  # 2", result: "Returns 2, matching the expected trace row by row.", whyItWorks: "The divergence row identifies the unguarded increment, not just the wrong total." }
    ],
    guided: [{ prompt: "Trace in a table (number, condition, count after) and state what prints.\ncount = 0\nfor number in [4, 11, 10, 12]:\n    if number > 10:\n        count = count + 1\nprint(count)", hints: ["Start row: count is 0.", "Is 10 > 10 True or False?", "count changes only on True passes."], solution: "number | > 10  | count\nstart  | -     | 0\n4      | False | 0\n11     | True  | 1\n10     | False | 1\n12     | True  | 2\n\nPrints 2.", explanation: "Boundary 10 fails strict greater-than, shown explicitly in its row." }],
    misconceptions: ["Tracing is not just running code; the intermediate rows are the value.", "A trace covers one input only, hence systematic tests in module 11.", "Trace what you wrote, fault included, not what you meant."],
    transfer: "Trace module 9's fare loop on [500, 0, 700]. Then start its accumulator at 500, trace again, mark the first diverging row, and write one sentence on what that row tells you.",
    recap: ["Trace tables record every variable after each step.", "Expectations first; then find the first diverging row.", "Record condition results, especially at boundaries.", "Tracing explains one input deeply. Next: testing many inputs."]
  },
  "problem-solving-11": {
    prerequisites: ["Module 3: writing a contract with valid and invalid inputs.", "Module 10: tracing to where behaviour first diverges."],
    sections: [
      { heading: "It worked for 80 is not evidence", explanation: "A pass checker using score > 50 works for 80, 65, and 30, failing only at exactly 50, the boundary student. Testing is choosing inputs deliberately and comparing actual results with what the contract demands. Expected results must come from the contract, not the code: deriving them by reading code copies its bugs into your tests." },
      { heading: "Normal, boundary, and invalid cases", explanation: "Mix three kinds. Normal: ordinary valid inputs, like 72. Boundary: on or beside a threshold; for pass mark 50, test 49, 50, 51. Invalid: contract-breaking inputs like -1, 101, or a missing score, checking the defined rejection. Record input, expected, and actual for each, so failure is fact, not impression.", checkpoint: "For a pass mark of 50, which three scores test the boundary, and what should each one return?" },
      { heading: "One counterexample defeats a claim", explanation: "A counterexample is one input where actual and expected disagree. One disproves 'this code is correct', however many tests passed before. The reverse fails: passing tests raise confidence but cannot prove untried inputs. So test choice beats test count; ten ordinary scores teach less than three values around the threshold." },
      { heading: "Fix, then retest everything", explanation: "When a test fails, trace that input, fix the cause, and rerun the whole set, not just the failed case. Rerunning earlier tests after a change is regression testing: it checks the fix broke nothing that worked. Keep the table with the code, so a later edit reintroducing the bug gets caught. Note the failing input beside the fix, so future readers know why that test exists." }
    ],
    workedExamples: [
      { title: "Build a test table for a pass rule", prompt: "Contract: is_pass(score) is True for 50 to 100, False for 0 to 49, ValueError outside 0 to 100. Choose tests.", reasoning: ["Normal: 72 True, 30 False.", "Boundary: 49 False, 50 True, 51 True; ends 0 False, 100 True.", "Invalid: -1 and 101 raise ValueError."], solution: "def is_pass(score):\n    if score < 0 or score > 100:\n        raise ValueError('score out of range')\n    return score >= 50\n\nTests: 72 T, 30 F, 49 F, 50 T, 51 T, 0 F, 100 T, -1 error, 101 error.", result: "Nine tests cover ordinary behaviour, threshold sides, range ends, rejection.", whyItWorks: "Each test targets where behaviour changes or the contract draws a line." },
      { title: "Catch the strict-greater-than bug", prompt: "A learner writes return score > 50, tests 80, 65, 30; all pass. Show the flaw.", reasoning: ["No chosen input is the boundary itself.", "Contract says 50 passes, but 50 > 50 is False.", "Input 50 is a counterexample: expected True, actual False."], solution: "Add 49, 50, 51; watch 50 fail; change > to >=; rerun all tests.", result: "49 False, 50 and 51 True, earlier tests still pass.", whyItWorks: "Boundary tests sit exactly where off-by-one comparisons reveal themselves." }
    ],
    guided: [{ prompt: "Contract: can_withdraw(balance, amount) is True only when amount is positive and no more than balance. Build a test table of at least six cases, including exact balance, zero, and negative amount. Then write the function.", hints: ["Normal: balance 5000, amount 2000 True; 6000 False.", "Boundary: amount equal to balance, and one naira above.", "Zero and -500 must be False, though -500 is below balance."], solution: "def can_withdraw(balance, amount):\n    return amount > 0 and amount <= balance\n\nBalance 5000: 2000 T, 6000 F, 5000 T, 5001 F, 0 F, -500 F.", explanation: "amount > 0 handles zero and negatives, which a balance check alone allows." }],
    misconceptions: ["Testing only expected passes confirms hopes, not code. Design cases to break it.", "Expected results copied from code output are worthless; use the contract.", "Fifty ordinary scores miss what 49, 50, 51 catch."],
    transfer: "Write the full test table for module 8's fare(age): normal ages, each boundary with the value below it, and a negative age. Run them, compare actual with expected, and fix disagreements at their cause.",
    recap: ["Expected results come from the contract, never the code.", "Mix normal, boundary, invalid; boundaries earn most attention.", "One counterexample disproves correctness; passes only raise confidence.", "Rerun the whole set after fixes. Next: computational thinking."]
  },
  "problem-solving-12": {
    prerequisites: ["Modules 1 to 11: decomposition to testing.", "You can write a Python function with a loop and condition."],
    sections: [
      { heading: "A gradebook is the whole course in one problem", explanation: "A lecturer wants a tool taking student scores, rejecting bad entries, reporting average, pass count, and each grade. No single module solves this; together they do. Computational thinking is approaching problems as this course taught: break them down, keep only relevant details, notice solved patterns, design steps a computer follows exactly." },
      { heading: "Decomposition and abstraction decide what to model", explanation: "Decomposition (module 2) splits the gradebook into reading records, validating, computing statistics, reporting. Abstraction keeps details the problem needs and sets the rest aside: a record needs identifier and scores, not height or seat position. Good abstraction is deliberate choice about what the solution represents, not careless information loss.", checkpoint: "For the gradebook, name one detail to keep and one to set aside, with a reason for each." },
      { heading: "Pattern recognition reuses earlier solutions", explanation: "The parts are old friends. Counting passes is the counter pattern (modules 6, 9); the average is an accumulator over a count; grading is module 8's decision chain; finding a student is module 5's linear search. Reuse saves effort only when assumptions hold: the counter assumes each score is seen once, already validated." },
      { heading: "Algorithm design ties the pieces together", explanation: "Name parts and patterns, then design the whole flow before coding: contract (module 3), pseudocode or flowchart (6, 7), implementation, hand trace (10), boundary and invalid tests (11). Order matters: each checkpoint catches a different mistake type while fixing is still cheap." }
    ],
    workedExamples: [
      { title: "Design a grade calculator end to end", prompt: "Design summarise(scores): return average and pass count, rejecting scores outside 0 to 100.", reasoning: ["Contract: non-empty list in; average and count of scores at least 50 out; invalid raises ValueError.", "Patterns: one loop runs accumulator and counter together.", "Validate before either update, so bad scores cannot pollute results.", "Trace [72, 49, 50]: totals 72, 121, 171; passes 1, 1, 2; average 57.0."], solution: "def summarise(scores):\n    if not scores:\n        raise ValueError('no scores')\n    total = 0\n    passes = 0\n    for score in scores:\n        if score < 0 or score > 100:\n            raise ValueError('score out of range')\n        total = total + score\n        if score >= 50:\n            passes = passes + 1\n    return total / len(scores), passes\n\nsummarise([72, 49, 50]) returns (57.0, 2).", result: "One pass produces both statistics, invalid data rejected.", whyItWorks: "Decomposition named parts, patterns supplied the loop, contract fixed edge cases." },
      { title: "Spot an abstraction that threw away too much", prompt: "A learner stores only each student's average, deleting individual scores. Later the lecturer asks who scored below 50 on the test. What went wrong?", reasoning: ["An average cannot answer questions about single assessments; that detail was discarded.", "Missing work stored as 0 would also hide, dragging averages down silently.", "They chose what to drop before listing questions the tool must answer."], solution: "Keep raw scores per student; mark missing work explicitly, never as 0. Compute averages from raw data when needed.", result: "Both average and below-50 questions now answer from the same records.", whyItWorks: "Sound abstraction keeps every detail some required question needs." }
    ],
    guided: [{ prompt: "A shop owner wants items below 5 units listed, from names and stock levels. Apply the four ideas: decompose, state the abstraction, name the pattern, sketch pseudocode.", hints: ["Decompose: read items, check levels, collect alerts, report.", "Abstraction: name and stock only; supplier and colour are irrelevant here.", "Pattern: filter, like counting passes but collecting names."], solution: "Decomposition: input, validation, filtering, reporting. Abstraction: name plus non-negative stock. Pattern: visit once, keep matches.\nSET alerts TO empty list\nFOR EACH (name, stock) IN items:\n    IF stock < 0:\n        RETURN 'invalid stock'\n    IF stock < 5:\n        ADD name TO alerts\nRETURN alerts\n\nOn [('rice', 12), ('beans', 3), ('garri', 5)] returns ['beans'].", explanation: "Naming abstraction and pattern first made the pseudocode almost write itself." }],
    misconceptions: ["Computational thinking is not thinking like a computer; it shapes problems so solutions can be built and checked.", "Abstraction is not ignoring detail randomly; drop only what no required question needs.", "Reusing patterns without checking assumptions imports bugs, like counters assuming validated input."],
    transfer: "Capstone: build a grade calculator in Python or Campus Code. Deliver contract, pseudocode or flowchart, code, a hand trace including boundary 50, and normal/boundary/invalid tests. Report each grade under a labelled example policy, class average, and pass count; reject scores outside 0 to 100.",
    recap: ["Decomposition splits; abstraction chooses what to model.", "Patterns reuse counters, accumulators, searches, decision chains, where assumptions hold.", "Contracts, plans, traces, and tests catch different mistake types.", "You have the full toolkit, problem statement to tested solution."]
  },
  "intro-computing-1": {
    prerequisites: ["No prior computing knowledge is needed.", "Think of a phone or calculator you have used."],
    sections: [
      { heading: "Why people wanted machines that calculate", explanation: "Your phone can message a friend, play music, check a bank balance, and take a photograph, all with the same hardware. That flexibility is recent. For centuries, calculation meant slow manual arithmetic, and errors crept into tables used for navigation, engineering, and trade. A calculating device automates arithmetic. Early aids such as the abacus still depended on a skilled human moving beads, so the speed and accuracy still rested largely on the person.", checkpoint: "What work does an abacus do for you, and what work does the person still do?" },
      { heading: "Mechanical calculators fixed the task in metal", explanation: "In 1642 Blaise Pascal built a mechanical calculator that added and subtracted using rotating wheels. Later designs, including Gottfried Leibniz's stepped reckoner in the 1670s, aimed at multiplication too. These machines were impressive, but their gears embodied one fixed set of operations. Changing the task meant changing the physical mechanism. A fixed-purpose device does only what its construction allows, however well it does it." },
      { heading: "The programmable idea changed everything", explanation: "In the 1830s Charles Babbage designed the Analytical Engine, a mechanical machine meant to follow different instruction sequences for different problems. It was never completed. Ada Lovelace, in notes published in 1843, described an algorithm for it to compute Bernoulli numbers, which is why she is often called an early programmer. A program is a sequence of instructions. A programmable machine can run a new program without being rebuilt.", code: "1642  Pascal: mechanical adding machine\n1830s Babbage designs Analytical Engine\n1843  Lovelace publishes algorithm notes\n1936  Turing describes a universal machine\n1945  ENIAC electronic computer completed\n1948  Manchester Baby runs stored program" },
      { heading: "Electronics and stored programs made it practical", explanation: "Alan Turing's 1936 paper described a theoretical universal machine able to imitate other computing machines given the right instructions. Electronic machines such as ENIAC, completed in 1945, switched far faster than gears, but early ones were reprogrammed by rewiring. The stored-program idea keeps instructions in memory, where the processor fetches them like data. The Manchester Baby ran a stored program in 1948. Changing software, not hardware, became the normal way to change behaviour." }
    ],
    workedExamples: [
      { title: "Compare a calculator with a laptop", prompt: "A four-function calculator and a laptop can both add 27 and 15. Why is only one of them general-purpose?", reasoning: ["Ask what each machine can do next without being rebuilt.", "The calculator's operations are fixed by its design, so addition is nearly all it offers.", "The laptop loads a calculator program today and a text editor tomorrow, because its instructions sit in memory as changeable data."], solution: "Both give 42, but the laptop is general-purpose: the same processor, memory, and screen serve many programs. The calculator is fixed-purpose, even though it is electronic.", result: "Programmability, not electronics alone, is the dividing line.", whyItWorks: "It separates how a machine is built from how flexible its behaviour is." },
      { title: "Spot the faulty history claim", prompt: "A poster says: 'Ada Lovelace built the first computer in 1843, and ENIAC was the first programmable machine.' Find both errors.", reasoning: ["Check what Lovelace actually produced: published notes and an algorithm, not a built machine.", "Check Babbage's engine: designed in the 1830s, never completed, so nothing ran her algorithm then.", "Check ENIAC: electronic and programmable by rewiring in 1945, but earlier machines, including the Analytical Engine design and wartime machines such as Colossus, complicate any simple 'first' claim."], solution: "Correct version: Lovelace described an algorithm for a designed but unbuilt machine. ENIAC was an early large electronic general-purpose computer, and stored programs arrived soon after, in 1948.", result: "Precise verbs matter: designed, described, built, and ran are different claims.", whyItWorks: "Testing each verb against evidence exposes where a tidy story has been stretched." }
    ],
    guided: [{ prompt: "Place these in order and state what each changed for the user: stored program, mechanical adding machine, Analytical Engine design, electronic switching. Then name which one let users change tasks by changing instructions in memory.", hints: ["Use the dates in the timeline above.", "For each item ask: what could a user do afterwards that was harder before?", "Only one item stores instructions as data in memory."], solution: "Order: mechanical adding machine (1642), Analytical Engine design (1830s), electronic switching (ENIAC, 1945), stored program (1948). Mechanical devices automated arithmetic, the design introduced programmability as an idea, electronics brought speed, and the stored program let users change behaviour by loading new instructions.", explanation: "Each step removed a different limit: effort, flexibility, speed, then the cost of changing tasks." }],
    misconceptions: ["Computing was not invented by one person in one year; theory, mechanics, and electronics developed together over centuries.", "An electronic device is not automatically programmable: many electronic calculators still have fixed operations.", "A design on paper is not a working machine, so claims about early computers must say which stage was reached."],
    transfer: "Pick a device at home or on campus. Decide whether it is fixed-purpose or programmable, and defend your answer by describing what must change for it to do a different task.",
    recap: ["Early devices automated arithmetic but kept the task fixed in their construction.", "Babbage and Lovelace show programmability arriving before buildable technology.", "Electronics supplied speed; the stored program supplied easy change of behaviour.", "Next, computer generations show how the underlying hardware kept shrinking and improving."]
  },
  "intro-computing-2": {
    prerequisites: ["Know what a program is and why stored programs matter, from the history lesson."],
    sections: [
      { heading: "Generations describe the switching technology", explanation: "Imagine a computer filling a hall, using as much power as a small neighbourhood, and failing whenever one of thousands of hot glass tubes burnt out. That was normal in the 1940s. Historians group computers into generations according to their main electronic component: vacuum tubes, then transistors, then integrated circuits, then microprocessors. A switch is a component that turns a signal on or off; computing depends on doing this billions of times reliably.", checkpoint: "Why would frequent component failure limit the size of early computers?" },
      { heading: "Transistors replaced tubes", explanation: "A vacuum tube controls electric current inside a sealed glass envelope, rather like a light bulb, and it runs hot. The transistor, demonstrated at Bell Labs in 1947, does the switching job in solid material: smaller, cooler, cheaper to run, and far more reliable. Second-generation machines of the late 1950s and 1960s used transistors, so computers shrank from halls to rooms and could run longer between failures." },
      { heading: "Integrated circuits packed components together", explanation: "An integrated circuit, often called a chip, places many transistors and connections on one piece of silicon. Jack Kilby demonstrated one in 1958, and Robert Noyce developed a practical manufacturing approach soon after. Third-generation machines of the mid-1960s onward used these chips. Packing components together cut size, power use, and the number of soldered joints that could fail, while making manufacture repeatable." },
      { heading: "The microprocessor put the processor on one chip", explanation: "In 1971 Intel released the 4004, a microprocessor: the central processing unit on a single chip. Fourth-generation machines built around microprocessors made personal computers and later phones affordable. Some textbooks add a fifth generation for parallel processing and artificial intelligence, but that label is disputed. Modern phones also add multiple cores and specialised graphics or AI units, so treat generation labels as teaching shorthand, not exact boundaries.", code: "Generation  Main component      Typical effect\n1st         vacuum tubes        huge, hot, fragile\n2nd         transistors         smaller, more reliable\n3rd         integrated circuits cheaper, denser\n4th         microprocessor      personal computing" }
    ],
    workedExamples: [
      { title: "Classify a machine from its description", prompt: "A 1963 computer uses thousands of individual transistors wired on boards. Which generation is it, and what would change with integrated circuits?", reasoning: ["Identify the main switching component first: separate transistors mean second generation.", "Integrated circuits would combine many of those transistors and connections onto chips.", "Expect smaller boards, lower power use, fewer joints to fail, and easier mass production."], solution: "It is a second-generation machine. Moving to integrated circuits keeps the same logical job, switching, but packages it more densely and reliably.", result: "Generation follows the component technology, not the year alone.", whyItWorks: "The component explains the size, cost, and reliability changes that the label summarises." },
      { title: "Catch the misleading phone claim", prompt: "A seller says: 'This phone is fifth generation, so it must be faster than every fourth-generation laptop.' What is wrong?", reasoning: ["The fifth-generation label is disputed and usually refers to parallel or AI-focused designs, not a guaranteed speed rank.", "Phone and laptop performance also depends on the specific chip, cooling, memory, and workload.", "A label about technology family cannot settle a comparison between two particular devices."], solution: "Ask for the actual processor, memory, and test results for the task you care about. The generation word alone proves nothing about this phone beating that laptop.", result: "Marketing labels are not measurements.", whyItWorks: "It replaces a vague category claim with checkable specifications and evidence." }
    ],
    guided: [{ prompt: "A campus lab must choose between describing a computer by its generation and by its processor, memory, and storage. Which description helps a student predict whether it will run a programming tool well? Justify your choice using two limits of generation labels.", hints: ["Think about what a generation label actually tells you.", "Consider two machines from the same generation with very different memory.", "Remember the disputed fifth generation."], solution: "Processor, memory, and storage are more useful. Generation labels only name the component family, machines within one generation vary widely, and later labels are not even agreed. Concrete specifications connect directly to whether the tool loads and runs smoothly.", explanation: "Categories organise history; specifications predict behaviour." }],
    misconceptions: ["Generations are not exact date ranges that every computer obeyed; older and newer technologies overlapped for years.", "A transistor and an integrated circuit are not the same thing: a chip contains very many transistors.", "Newer generation does not automatically mean a particular device beats every older one at every task."],
    transfer: "Look up the processor name in a phone or laptop you can access, in its settings or on its box. Write down what the name tells you, what it hides, and one question you would ask before buying based on it.",
    recap: ["Vacuum tubes, transistors, integrated circuits, and microprocessors mark the four widely used generations.", "Each step mainly improved size, power use, reliability, and cost of manufacture.", "The fifth-generation label is disputed, so use specifications for real comparisons.", "Next, we open the machine up and name its hardware parts."]
  },
  "intro-computing-3": {
    prerequisites: ["Know that a stored program keeps instructions in memory for a processor to fetch."],
    sections: [
      { heading: "The parts you are really paying for", explanation: "Two laptops at the same price can feel completely different: one opens your editor instantly, the other stalls while you type. The difference lies in hardware, the physical components. The central processing unit, or CPU, executes machine instructions. Memory holds what is active now. Storage keeps files between shutdowns. Input and output devices connect you and other systems. Knowing which part does what stops you blaming the wrong one.", checkpoint: "Which part would you suspect first if a laptop has plenty of free disk space but freezes with many browser tabs open?" },
      { heading: "CPU and RAM do the active work", explanation: "The CPU repeatedly fetches an instruction, decodes what it means, and executes it, billions of times per second on modern chips. Random access memory, or RAM, is the fast workspace holding the running program and its current data. RAM is volatile, meaning its contents vanish when power is removed. More RAM lets more programs stay active at once; it does not store your files permanently." },
      { heading: "Storage remembers; input and output communicate", explanation: "Storage such as a solid-state drive (SSD) or hard disk drive (HDD) is non-volatile: files survive shutdown. An SSD has no moving parts and is usually much faster than an HDD, which spins magnetic platters. Input devices send data in, such as a keyboard, touchscreen, microphone, or camera. Output devices present results, such as a screen, speaker, or printer. A graphics processing unit (GPU) specialises in many parallel calculations, useful for games and some AI work.", code: "Open editor:\nstorage (SSD) --load program--> RAM\nCPU executes instructions from RAM\nkeyboard input --> CPU --> screen output\nSave file: RAM --write--> storage (SSD)" },
      { heading: "Speed is a system property", explanation: "No single number describes a computer. A fast CPU waiting on a slow disk still feels slow when opening programs. Too little RAM forces the system to shuffle data to storage, causing stalls. On phones, the CPU, GPU, and other units often sit on one system-on-chip, sharing memory. Judge a device by the whole combination and by the task: typing notes, compiling code, and editing video stress different parts." }
    ],
    workedExamples: [
      { title: "Trace an unsaved document through a power cut", prompt: "You type two pages in a lab, never press save, and the power goes. The computer restarts fine but your pages are gone. Explain where they were.", reasoning: ["While typing, the editor program and your text live in RAM, the volatile workspace.", "Saving copies the text from RAM to non-volatile storage such as the SSD.", "Without that copy, removing power erased the only version, even though the hardware is undamaged."], solution: "Your pages existed only in RAM. The restart rebuilt the system from storage, which never received your text. Saving early and often moves work into storage that survives power loss.", result: "Unsaved work is not stored work.", whyItWorks: "Volatile versus non-volatile explains exactly what survived and what did not." },
      { title: "Fix a faulty buying decision", prompt: "A student buys a laptop with a huge 1 TB hard disk to 'make it fast', then complains programs open slowly. Spot the mistake.", reasoning: ["Capacity answers 'how much fits', not 'how quickly it loads'.", "Program startup reads from storage, and a spinning HDD is slow at this compared with an SSD.", "RAM size also matters once several programs are open together."], solution: "For speed, a smaller SSD usually beats a larger HDD, with enough RAM for the student's workload. Keep the big disk only if storing many large files matters more.", result: "Buy for the bottleneck, not the biggest number on the box.", whyItWorks: "It matches each specification to the job that specification actually controls." }
    ],
    guided: [{ prompt: "A phone shows 'storage almost full' and also closes your browser whenever you switch apps. Separate the two problems: which component is involved in each, and what is one sensible fix for each?", hints: ["One message is about keeping files; the other is about active programs.", "Closing background apps usually signals limited RAM.", "Deleting files does not add RAM."], solution: "Storage full: the non-volatile storage holding photos and apps has little space left, so delete or move files, or remove unused apps. Browser closing: limited RAM cannot keep it active alongside other apps, so close heavy apps or accept reloading; only a device with more RAM truly fixes it.", explanation: "Similar symptoms, different components: naming the component points to the right remedy." }],
    misconceptions: ["RAM and storage are not interchangeable: one is the temporary workspace, the other keeps files without power.", "A higher CPU clock speed alone does not guarantee a faster computer; design, cores, memory, and storage all matter.", "Closing a program does not delete its files, and deleting a shortcut does not uninstall the program."],
    transfer: "Sketch the hardware involved in recording and sending a voice note on a phone. Label input, processing, memory, storage, and output, and mark what would be lost if the battery died before you pressed send.",
    recap: ["The CPU executes instructions; RAM holds active work and forgets without power.", "SSDs and HDDs keep files across shutdowns, with SSDs usually far faster.", "Input, output, and GPU units connect and accelerate specific kinds of work.", "Next, software: the instructions that make this hardware useful."]
  },
  "intro-computing-4": {
    prerequisites: ["Be able to name the CPU, RAM, storage, and input and output devices."],
    sections: [
      { heading: "Hardware without software does nothing useful", explanation: "A new phone with no software would light its screen and stop there. Software is the instructions, together with associated data, that tell hardware what to do. The same laptop becomes a typewriter, a cinema, or a programming lab depending on the software loaded. Because software is stored information, it can be copied, updated, and replaced far more cheaply than physical parts, which is why your apps change more often than your phone.", checkpoint: "Name one task your phone gained from an app update without any hardware change." },
      { heading: "System software runs the machine", explanation: "System software manages the hardware and provides services other programs rely on. The main example is the operating system, such as Windows, macOS, Linux, Android, or iOS: it starts programs, allocates memory, organises files, and controls devices. Firmware is software built into hardware, such as the code that starts a computer before the operating system loads. Drivers translate between the operating system and specific devices like printers." },
      { heading: "Applications serve the user's task", explanation: "Application software, or apps, exists for a user-facing job: messaging, browsing, banking, editing documents, or playing games. Apps do not control hardware directly; they ask the operating system for files, network access, camera use, and screen space. That separation is why the same messaging app concept works on many phone models: the operating system absorbs the hardware differences underneath.", code: "You\n |  use\nApplications        (browser, editor, bank app)\n |  request services\nOperating system    (files, memory, network)\n |  through drivers\nHardware            (CPU, RAM, SSD, screen)" },
      { heading: "Development tools build other software", explanation: "Programmers use development tools: editors for writing code, compilers that translate a whole program into another form before it runs, interpreters that carry out code more directly at run time, and debuggers that help find faults. Categories describe roles, not sealed boxes. A browser is an application that also contains an interpreter for JavaScript, and an editor is an application used to build applications." }
    ],
    workedExamples: [
      { title: "Classify the software on a student's phone", prompt: "Classify Android, a banking app, the phone's startup firmware, and a code editor app. Give one reason for each.", reasoning: ["Ask what each item's job is: run the machine, serve a user task, or help build software.", "Android manages hardware and other programs, so it is system software.", "Banking serves a user task; firmware starts the hardware; the editor is a development tool even though it is also an app."], solution: "Android: operating system (system software). Banking app: application. Startup firmware: system software embedded in hardware. Code editor: development tool delivered as an application.", result: "One device layers all three roles at once.", whyItWorks: "Classifying by role survives products that combine several jobs." },
      { title: "Correct a compiler mix-up", prompt: "A student says: 'Python is just an app, and compiling means installing it.' Untangle the errors.", reasoning: ["Python names a language and also an interpreter program that runs code written in that language.", "Installing copies software onto a device; compiling translates source code into another representation.", "An editor, the interpreter, and your own script are three different pieces of software."], solution: "You write a script in an editor, the Python interpreter executes it, and installation merely placed those tools on the machine. Compilation is translation, not installation.", result: "Language, tool, and your program are separate things.", whyItWorks: "Naming each piece stops one word, Python, from hiding three roles." }
    ],
    guided: [{ prompt: "List four programs you used today. For each, state its role (system, application, or development tool) and name one service it must request from the operating system or hardware.", hints: ["Include the operating system itself as one of the four.", "Services include files, network, camera, notifications, and screen space.", "If a program fits two roles, say which role you are classifying."], solution: "Example: Android (system) schedules apps and grants permissions. Browser (application) requests network access and storage for downloads. Camera app (application) requests the camera and saves photos to storage. Code editor (development tool) requests file access to open and save projects.", explanation: "The requests reveal the layering: applications ask, the operating system decides and provides." }],
    misconceptions: ["Software is not only apps you tap; the operating system, firmware, and drivers are software too.", "Deleting an app's icon or shortcut usually does not uninstall the app or delete its data.", "Free to download does not mean free of conditions: licences still govern copying and commercial use."],
    transfer: "Choose one app you rely on. Describe what would break if the operating system refused it network access, file access, and notifications, and decide which refusal would hurt most.",
    recap: ["Software is instructions plus data; changing it changes what hardware does.", "System software manages the machine, applications serve user tasks, and development tools build software.", "Roles can overlap inside one product, so classify by job, not by icon.", "Next, we trace information through input, processing, output, and storage."]
  },
  "intro-computing-5": {
    prerequisites: ["Know the difference between RAM and storage, and between system and application software."],
    sections: [
      { heading: "Every useful program moves information", explanation: "Whether you check a result portal or buy mobile data, the same pattern runs underneath: information enters, something is done to it, a result appears, and a record may be kept. This is the input, processing, output, and storage model. Input is data received, processing transforms or decides, output is the result presented or sent, and storage keeps information for later. Tracing these four stages turns a vague app idea into something you can actually build and test.", checkpoint: "In a calculator app, which stage is pressing equals, and which is the answer appearing?" },
      { heading: "Input is wider than typing", explanation: "Input can be typed scores, a tapped button, a photograph, a sensor reading, a file, or a message from another computer. Good programs validate input: they check it is the expected kind and range before trusting it. A score of 250 or the word 'banana' in a marks field should be rejected with a clear message, not averaged into nonsense. Deciding invalid-input behaviour early prevents strange results later." },
      { heading: "Processing transforms; output communicates", explanation: "Processing includes arithmetic, comparisons, sorting, searching, and decisions such as approving or rejecting a request. Output might be text on screen, a printed receipt, a sound, a sent message, or a signal that opens a gate. Notice that displaying a result is output, while keeping it for tomorrow is storage. Confusing the two causes a classic beginner surprise: the answer was shown, but nothing was saved.", code: "Input:      scores 60, 80, 100\nValidate:   each score is 0 to 100\nProcessing: sum = 240, average = 240 / 3\nOutput:     display 80\nStorage:    save summary only if requested" },
      { heading: "Storage is a choice, not a reflex", explanation: "Not every program must store. A temperature converter can answer and forget. Storing adds duties: protecting the data, deciding how long to keep it, and letting people correct mistakes. Store when a later step needs the information, such as a receipt, a saved game, or next semester's results. Feedback also matters: output from one stage often becomes input to the next, as when a displayed balance guides your next purchase." }
    ],
    workedExamples: [
      { title: "Trace a mobile data purchase", prompt: "You buy a data bundle from your phone balance. Trace input, processing, output, and storage.", reasoning: ["Input: your selected bundle and confirmation, plus your current balance read from the provider's records.", "Processing: check the balance covers the price, then deduct and activate the bundle.", "Output: the confirmation message. Storage: the transaction record and your new balance, kept for later checks."], solution: "Input is the choice and balance, processing is the check and deduction, output is the confirmation, and storage is the updated account record. If the balance is too low, processing should reject before any deduction.", result: "One tap hides a full four-stage flow.", whyItWorks: "Each stage has a distinct job, so failures can be located precisely." },
      { title: "Find the stage that was skipped", prompt: "A class average program accepts scores 60, 80, and 1000, then proudly displays 380. Which stage failed?", reasoning: ["The arithmetic is correct: 1140 divided by 3 is 380, so processing did its job.", "The score 1000 should never have entered, so validation during input was missing.", "Output faithfully displayed a result built on bad data."], solution: "Add input validation: reject scores outside 0 to 100 with a clear message and ask again. Do not 'fix' the average formula, which was never broken.", result: "Correct processing of invalid input still gives a wrong answer.", whyItWorks: "It shows why checking at the door beats cleaning up afterwards." }
    ],
    guided: [{ prompt: "Design a temperature converter: state its input, validation rule, processing formula, output, and whether it should store anything. Test it mentally with 30 degrees Celsius and with the text 'hot'.", hints: ["The formula is Fahrenheit = Celsius x 9/5 + 32.", "Decide a sensible range, or at least require a number.", "Ask whether any later step needs yesterday's conversion."], solution: "Input: a number in Celsius. Validation: reject non-numbers with a message. Processing: multiply by 9/5 and add 32, so 30 becomes 86. Output: display '30 C = 86 F'. Storage: none needed, because nothing later depends on past conversions. The text 'hot' is rejected before processing.", explanation: "Specifying all four stages, including a deliberate 'no storage', makes the design complete." }],
    misconceptions: ["Input does not mean keyboard only; sensors, files, taps, and network messages are inputs too.", "Showing a result on screen is output, not storage; it disappears unless deliberately saved.", "More storage is not always better, because stored data must be protected and can become a liability."],
    transfer: "Pick a service such as a transport booking or a small shop's sales record. Write its four stages, one invalid input it must reject, and one piece of data it should not store, with your reason.",
    recap: ["Input, processing, output, and storage describe how information flows through a system.", "Validation at input prevents correct processing from producing wrong answers.", "Output communicates now; storage keeps information for later, by choice.", "Next, the operating system that coordinates all of this for many apps at once."]
  },
  "intro-computing-6": {
    prerequisites: ["Know the roles of system software and applications, and the four information stages."],
    sections: [
      { heading: "Many apps, one machine, no chaos", explanation: "Right now your phone may be playing music, receiving messages, and updating apps while you read this. Something must share the CPU, memory, storage, and network fairly and stop apps interfering with each other. That something is the operating system. A process is a running program with its own memory and state. The operating system creates, schedules, pauses, and ends processes so they appear to run together.", checkpoint: "Why can a misbehaving app usually be closed without restarting the whole phone?" },
      { heading: "Apps ask; the operating system decides", explanation: "Applications request services through defined interfaces, often called system calls or APIs: open this file, use the camera, send this message, wake me in ten minutes. The operating system checks permissions, then grants or refuses. This boundary protects you: a torch app has no business reading your contacts, and the permission prompt is the operating system enforcing that. Well-written apps handle refusal gracefully instead of crashing.", code: "App:        'Save this photo, please'\nOS checks:  permission? space available?\nOS acts:    writes file through storage driver\nOS replies: success, or a clear error" },
      { heading: "Drivers and filesystems hide hardware detail", explanation: "A driver is software that lets the operating system talk to a specific device, such as a printer or fingerprint reader. A filesystem organises storage into named files and folders and tracks where each piece lives. Because apps use files and folders rather than raw disk positions, the same app works on different storage hardware. When a device 'is not recognised', a missing or faulty driver is a common suspect." },
      { heading: "Sharing needs rules", explanation: "The operating system also enforces isolation: one process cannot normally read another's memory, and user accounts limit who can open which files. Updates patch security flaws, which is why postponing them forever is risky, though on costly mobile data it is sensible to update on Wi-Fi. The operating system is not the desktop background or the app drawer; those are just visible parts of a much deeper manager." }
    ],
    workedExamples: [
      { title: "Follow a browser's request for a web page", prompt: "You tap a link. Which parts belong to the browser, and which to the operating system?", reasoning: ["The browser decides what to request and how to display the reply.", "It asks the operating system to open a network connection and later to store downloaded files.", "The operating system, with network drivers and hardware, moves the data and enforces permissions."], solution: "Browser: choosing the address, sending the web request, rendering the page. Operating system: network connection, memory, file storage, and permission checks. Neither does the other's job.", result: "A single tap crosses the app and system boundary many times.", whyItWorks: "It makes the invisible manager visible in an everyday action." },
      { title: "Handle a refused permission properly", prompt: "A student denies camera permission to a document-scanning app, and the app crashes. What should it do instead?", reasoning: ["Refusal is a normal answer from the operating system, not an error in the universe.", "The app should explain why it needs the camera and offer alternatives, such as choosing an existing photo.", "It should also show how to grant permission later in settings, without nagging endlessly."], solution: "Replace the crash with a clear message, a 'choose photo instead' option, and a settings shortcut. The operating system did its protective job; the app failed to plan for 'no'.", result: "Permission denied is a case to design for, not a surprise.", whyItWorks: "It respects both the user's choice and the app's purpose." }
    ],
    guided: [{ prompt: "A music app keeps playing while you use other apps, then pauses when a call arrives. Name three operating system services involved and what each contributes.", hints: ["Think about sharing the CPU between apps.", "Sound output is a shared device too.", "Calls need priority over entertainment."], solution: "Scheduling keeps the music process running alongside others. Audio management mixes or prioritises sound so the call wins. Notifications and telephony services alert apps about the call so playback pauses, then resumes afterwards. Memory management also keeps the app alive in the background.", explanation: "Smooth multitasking is the operating system quietly refereeing shared resources." }],
    misconceptions: ["The operating system is not just the home screen; most of its work is invisible resource management.", "An app with permission to use one thing, such as the camera, does not automatically deserve access to everything.", "Force-closing every app constantly does not necessarily save battery; restarting apps can cost more than leaving them paused."],
    transfer: "Open your phone's app permission settings. Pick one app, list what it can access, remove one permission it does not need, and note how the app responds when you next use it.",
    recap: ["The operating system schedules processes and shares CPU, memory, storage, and network.", "Apps request services through interfaces; permissions let the system refuse.", "Drivers and filesystems hide hardware detail from applications.", "Next, data representation: how all of this information is encoded in bits."]
  },
  "intro-computing-7": {
    prerequisites: ["Know that programs store information and that storage holds files between shutdowns."],
    sections: [
      { heading: "Everything becomes patterns of two states", explanation: "A photograph, a song, your name, and this lesson all sit in a computer as patterns of bits. A bit is the smallest unit of data, holding one of two states, written 0 or 1. Eight bits make a byte. Hardware stores these states as voltages, magnetic orientations, or trapped charge, depending on the device. The pattern alone means nothing until a program agrees how to interpret it.", checkpoint: "How many different patterns can one byte hold? Think: each bit doubles the count." },
      { heading: "The same bits, different meanings", explanation: "Consider the byte 01000001. Read as an unsigned binary number it is 64 + 1 = 65. Read as text under ASCII, an early character code, it is the letter A. Inside an image file it could be part of a colour or brightness value, and inside a program it could be part of an instruction. Representation is the agreement about meaning. Without knowing the format, you cannot know what a file's bits say.", code: "01000001\nas a number:  64 + 1 = 65\nas ASCII:     the letter A\nin an image:  part of a colour value\nin a program: part of an instruction" },
      { heading: "Unicode and UTF-8 handle the world's text", explanation: "ASCII covered English letters, digits, and punctuation, but not the world's writing. Unicode assigns every character a number called a code point, written like U+0041 for A. UTF-8 is an encoding that stores each code point in one to four bytes: plain ASCII letters take one byte, é (U+00E9) takes two, the naira sign ₦ (U+20A6) takes three, and most emoji take four. Characters and bytes are therefore different counts.", checkpoint: "A name has 9 characters but needs 11 bytes in UTF-8. Which letters cause the difference?" },
      { heading: "Numbers, colours, and choices use bits too", explanation: "Whole numbers use binary place values, covered next lesson. Colours on screens are often three bytes for red, green, and blue intensity, each from 0 to 255, so pure red is 255, 0, 0. A yes-or-no fact needs one bit in principle, though programs often spend a whole byte for convenience. Choosing a representation trades size against range and precision, which is why a small price and a scientific measurement are stored differently." }
    ],
    workedExamples: [
      { title: "Count bytes in a short message", prompt: "How many bytes does the text 'Aé₦' occupy in UTF-8, and how many characters is it?", reasoning: ["A is ASCII, so one byte in UTF-8.", "é is U+00E9, which UTF-8 stores in two bytes.", "₦ is U+20A6, which UTF-8 stores in three bytes. Total: 1 + 2 + 3 = 6 bytes for 3 characters."], solution: "The text is 3 characters but 6 bytes in UTF-8. Any size limit, storage estimate, or data-cost calculation must use bytes, while a character limit for users should count characters.", result: "Character count and byte count answer different questions.", whyItWorks: "It applies the UTF-8 ranges to real characters instead of assuming one byte each." },
      { title: "Fix a form that rejects real names", prompt: "A registration form limits names to 10 bytes and rejects a student whose name has 9 characters including two accented letters. What went wrong?", reasoning: ["The limit was set in bytes, but the designer was thinking in characters.", "Each accented letter takes two bytes in UTF-8, so 9 characters need 11 bytes.", "The student did nothing wrong; the representation was misunderstood."], solution: "Raise the byte limit, or better, limit by characters for users while allowing enough bytes underneath. Test forms with accented and non-English names before launch.", result: "A representation mistake became an exclusion mistake.", whyItWorks: "It connects an abstract encoding fact to a person being turned away." }
    ],
    guided: [{ prompt: "A chat app allows 20 characters per message. A student sends 20 emoji. Estimate the UTF-8 byte size, then explain why the data used is still larger than that number.", hints: ["Most emoji take four bytes in UTF-8.", "Multiply before you judge.", "Messages also carry sender, time, and delivery information, plus network overhead."], solution: "Twenty emoji at four bytes each give about 80 bytes of text. The actual data is larger because the message travels with metadata such as sender and timestamp, inside network packets with their own headers, possibly with encryption overhead.", explanation: "Encoding size is only one layer of what crosses the network." }],
    misconceptions: ["One character does not always equal one byte; in UTF-8 it can be one to four bytes.", "Bits do not carry their meaning with them; the format decides whether they are text, numbers, or colours.", "Unicode and UTF-8 are not the same: Unicode assigns code points, UTF-8 encodes them into bytes."],
    transfer: "Write your full name and count its characters. Then estimate its UTF-8 byte count, marking any letter that needs more than one byte, and check your estimate with an online UTF-8 counter if data allows.",
    recap: ["A bit holds two states; eight bits make a byte with 256 possible patterns.", "Meaning comes from the agreed format, not from the bits alone.", "UTF-8 stores characters in one to four bytes, so characters and bytes differ.", "Next, binary and hexadecimal: the number systems behind these patterns."]
  },
  "intro-computing-8": {
    prerequisites: ["Know what bits and bytes are, and be comfortable with ordinary decimal place value."],
    sections: [
      { heading: "Place value works in every base", explanation: "When you read 305, you mean 3 hundreds, 0 tens, and 5 ones: each position is worth ten times the one to its right. Binary is the same idea in base two, using digits 0 and 1, with positions worth 1, 2, 4, 8, 16, and so on. Computers use binary because two-state hardware is reliable. The value is the same number; only the notation changes, just as 'ten' and '10' agree.", checkpoint: "In binary 101, which positions are switched on, and what is the total?" },
      { heading: "Reading and writing binary", explanation: "To read binary, add the weights where the digit is 1: 101101 means 32 + 8 + 4 + 1 = 45. To write a decimal number in binary, subtract the largest weight that fits, or repeatedly divide by two and read remainders backwards. Leading zeros do not change an unsigned value, so 00101101 is still 45, but they matter when a fixed width is required, such as one byte.", code: "Weights:  128  64  32  16   8   4   2   1\n45     =    0   0   1   0   1   1   0   1\n          = 32 + 8 + 4 + 1 = 45" },
      { heading: "Hexadecimal is shorthand for binary", explanation: "Long binary strings are hard to read, so programmers group bits in fours. Four bits have sixteen patterns, exactly matching hexadecimal, base sixteen, with digits 0 to 9 then A to F for ten to fifteen. Each hex digit stands for four bits, so a byte is two hex digits: 45 is 0010 1101, which is 2D in hex. Colour codes like #FF8000 are three hex bytes for red, green, and blue.", checkpoint: "Why does grouping start from the right when converting binary to hex?" },
      { heading: "Width matters for signed numbers", explanation: "So far every pattern meant a non-negative number. To store negatives, systems commonly use two's complement, where the leftmost bit carries negative weight and the width must be known: in 8 bits, 11111111 means -1, not 255. The same pattern means different values under different agreements, echoing the last lesson. For now, master unsigned conversion and remember to ask: how many bits, and signed or not?" }
    ],
    workedExamples: [
      { title: "Convert 173 to binary and hexadecimal", prompt: "Express decimal 173 in binary and in hexadecimal, showing your working.", reasoning: ["Find weights that sum to 173: 128 + 32 + 8 + 4 + 1 = 173.", "Mark those positions 1 and the rest 0: 10101101.", "Group in fours from the right: 1010 is A and 1101 is D, giving AD in hex. Check: 10 x 16 + 13 = 173."], solution: "173 = 10101101 in binary = AD in hexadecimal. The check by expanding back to decimal confirms both forms.", result: "One value, three notations, all agreeing.", whyItWorks: "Weights build the binary, grouping builds the hex, and expanding verifies." },
      { title: "Repair a grouping mistake", prompt: "A student converts binary 101101 to hex by grouping from the left: 1011 01, then writes B1. Find the error and fix it.", reasoning: ["Groups of four must align with place weights, which anchor at the right, the ones position.", "Grouping from the left shifts every digit's weight, changing the value.", "Pad on the left instead: 0010 1101, which is 2D. Check: 2 x 16 + 13 = 45, matching 32 + 8 + 4 + 1."], solution: "The correct hex is 2D, not B1. B1 would be 177, nowhere near 45, and expanding back exposes the mistake immediately.", result: "Always group from the right and pad on the left.", whyItWorks: "Verifying by expanding catches notation errors before they spread." }
    ],
    guided: [{ prompt: "Convert decimal 94 to binary and hexadecimal. Verify both by expanding back to decimal.", hints: ["Weights available: 64, 32, 16, 8, 4, 2, 1. Start with the largest that fits.", "94 = 64 + 16 + 8 + 4 + 2.", "Pad to eight bits, then group in fours from the right."], solution: "94 = 64 + 16 + 8 + 4 + 2, so binary is 1011110, padded to 01011110. Grouping gives 0101 = 5 and 1110 = E, so hex is 5E. Check: 5 x 16 + 14 = 94.", explanation: "Building from weights and checking by expansion makes the conversion self-verifying." }],
    misconceptions: ["Binary 1010 is not 'one thousand and ten'; read it as a pattern worth 8 + 2 = 10.", "Hexadecimal digits A to F are ordinary digits worth ten to fifteen, not letters with separate meaning.", "Adding leading zeros keeps the unsigned value, but changing the width changes two's complement interpretation."],
    transfer: "Convert 27, 64, and 255 to binary and hexadecimal, verifying each by expansion. Then find a colour code in an app or web page and split it into its red, green, and blue bytes.",
    recap: ["Binary place weights double each step: 1, 2, 4, 8, 16, and so on.", "One hex digit represents exactly four bits; group from the right.", "Notation is not value: 45, 101101, and 2D are the same number.", "Next, the internet: how these bits travel between machines worldwide."]
  },
  "intro-computing-9": {
    prerequisites: ["Know that apps request network access from the operating system, and that data travels as bits."],
    sections: [
      { heading: "The internet is networks agreeing to cooperate", explanation: "When you open a result portal from your hostel, your request crosses your mobile network, other providers, and possibly undersea cables before reaching a server. The internet is this network of networks, held together by protocols: agreed rules for addressing and moving data. Data travels in packets, small chunks that routers forward toward their destination, where they are reassembled. No single company owns the whole path.", checkpoint: "Why split data into packets instead of sending one long stream?" },
      { heading: "Addresses and names: IP and DNS", explanation: "Every device on the internet uses an IP address, such as an IPv4 address written as four numbers separated by dots, or a longer IPv6 address. Humans prefer names, so the Domain Name System, DNS, translates a hostname like example.org into address records. DNS is like a phone book: it finds the number, but it does not carry your conversation. Resolving a name successfully does not guarantee the server will answer.", code: "You type:  https://example.org/results\nDNS:       example.org -> IP address\nConnect:   your device -> that address\nTLS:       secure channel agreed (https)\nHTTP:      GET /results  ->  200 OK + page" },
      { heading: "The Web is one service among many", explanation: "The World Wide Web is a service over the internet using HTTP, the HyperText Transfer Protocol. A browser sends a request such as GET /results, and the server replies with a status code and content: 200 means success, 404 means not found, 500 means a server error. Email and messaging also use the internet without being the Web. A URL names the scheme, host, and path of a resource." },
      { heading: "HTTPS and TLS protect the journey", explanation: "HTTPS is HTTP inside a connection protected by TLS, Transport Layer Security. TLS encrypts data so eavesdroppers on the path cannot read it, detects tampering, and uses a certificate to check the server really controls the name you asked for. It does not prove the site is honest or its content true; a scammer can have a valid certificate for their own misleading site. The padlock means a private line to that name, nothing more." }
    ],
    workedExamples: [
      { title: "Trace opening a results page", prompt: "You tap a link to https://example.org/results on mobile data. Walk through what happens before the page appears.", reasoning: ["The browser asks DNS to resolve example.org to an IP address.", "It connects to that address and sets up TLS, checking the certificate matches the name.", "It sends an HTTP GET request for /results inside the secure channel.", "The server replies, perhaps 200 with the page, and the browser renders it, requesting images and styles similarly."], solution: "DNS finds the address, TLS secures the connection, HTTP carries the request and response, and rendering turns the reply into what you see. Each stage can fail separately, which is why error messages differ.", result: "One tap, four distinct systems cooperating.", whyItWorks: "Naming each stage turns 'the internet is down' into a diagnosable claim." },
      { title: "Diagnose two different failures", prompt: "Site A shows 'server IP address could not be found'. Site B loads a page saying '404 Not Found'. Which reached a server?", reasoning: ["Site A failed at DNS: the name never became an address, so no connection was attempted.", "Site B's 404 is an HTTP response, so DNS, connection, and TLS all worked.", "The problem at B is the path: that page does not exist on a working server."], solution: "Only site B reached a server. For A, check the spelling, your connection, or DNS. For B, check the link or navigate from the homepage.", result: "The error stage tells you where to look.", whyItWorks: "It uses the request path as a checklist instead of guessing." }
    ],
    guided: [{ prompt: "A classmate says: 'The site has a padlock, so it must be the real bank and my money is safe.' Separate what HTTPS guarantees from what it does not, and give two checks before entering bank details.", hints: ["TLS proves you reached the name in the address bar, privately.", "Ask whether the name itself is the bank's real name, letter by letter.", "Consider reaching the bank through its official app or a typed address instead of a sent link."], solution: "HTTPS guarantees encryption, tamper detection, and that the server controls the exact hostname shown. It does not guarantee that hostname belongs to your bank or that the offer is honest. Checks: read the domain carefully for look-alike spellings, and arrive via the official app or an address you typed yourself.", explanation: "Security of the channel and trustworthiness of the destination are different questions." }],
    misconceptions: ["The internet and the Web are not synonyms: email and messaging use the internet without HTTP pages.", "DNS does not host websites; it only translates names into addresses and related records.", "A padlock does not certify honesty, quality, or safety of what a site sells or claims."],
    transfer: "Take a URL you used today and label its scheme, host, and path. Then write where it could fail at DNS, connection, TLS, and HTTP stages, and what you would try at each.",
    recap: ["The internet interconnects networks using protocols; packets are routed and reassembled.", "DNS translates names to IP addresses, but resolution is not connection.", "HTTP requests and status codes power the Web, one service among many.", "Next, the people side: computing disciplines and careers."]
  },
  "intro-computing-10": {
    prerequisites: ["Know the main hardware, software, and internet ideas from the earlier lessons."],
    sections: [
      { heading: "One field, several centres of gravity", explanation: "A bank app that never loses money, a network that stays up during registration week, and a search algorithm that answers instantly are different kinds of achievement. Computing splits into disciplines by the problems they centre on. Computer science studies computation itself: algorithms, data structures, and what can be computed efficiently. Software engineering applies systematic design, testing, and maintenance to build dependable software systems with teams, budgets, and deadlines.", checkpoint: "Which discipline would you consult first about a search that is correct but far too slow on a million records?" },
      { heading: "Systems, organisations, and hardware", explanation: "Information systems focuses on how organisations use information: processes, records, and the people around the technology. Information technology often centres on deploying and supporting infrastructure such as networks, servers, and user devices. Computer engineering connects hardware and software, designing processors, embedded systems in devices, and the low-level code that drives them. A registration platform needs all of these views at once, which is why specialists collaborate.", code: "Computer science    algorithms and computation\nSoftware eng.       building dependable software\nInformation systems people, process, records\nIT                  networks, servers, support\nComputer eng.       hardware plus low-level code\nData / security     evidence and protection" },
      { heading: "Newer specialisms grow from the same roots", explanation: "Data science and machine learning extract patterns and predictions from data, and demand statistics as much as coding. Cybersecurity protects systems and data against attack and misuse. Human-computer interaction studies whether real people can use a system successfully, including accessibility. Each still rests on the foundations in this course: representation, operating systems, networks, and careful problem solving. Job titles vary between employers, so read duties, not just titles." },
      { heading: "Choosing a direction without guessing", explanation: "You do not need a final career decision in 100 level. Notice which problems hold your attention: proving an algorithm efficient, shipping an app people rely on, keeping a network alive, or finding stories in data. Build evidence as you go: small projects, lab work done carefully, and clear writing about what you built. Employers and clients trust demonstrated work more than lists of tools, and tools change faster than fundamentals." }
    ],
    workedExamples: [
      { title: "Staff a campus registration platform", prompt: "A university wants online course registration that survives the first-week rush. Match four kinds of specialist to four risks.", reasoning: ["Slow searches over many students and courses call for computer science: algorithms and data design.", "Correct enrolment rules, testing, and maintainable code call for software engineering.", "Records, approval processes, and staff workflows call for information systems thinking.", "Servers, network capacity, and user support during the rush call for IT and infrastructure skills."], solution: "Assign algorithm and data design, software build and testing, organisational process design, and infrastructure and support to the matching specialists, with security and usability reviewed across all four.", result: "One platform, several disciplines, each owning a distinct risk.", whyItWorks: "Matching expertise to risk beats asking one 'computer person' to do everything." },
      { title: "Correct a narrow career picture", prompt: "A student says: 'Computer science is just coding, so I will only practise typing code fast.' What is missing?", reasoning: ["Coding is a tool; computer science asks what should be computed and how efficiently.", "Software work also needs requirements, design, testing, and communication with users.", "Speed of typing rarely decides success; correctness, clarity, and judgement do."], solution: "Keep practising code, but add problem analysis, testing, reading other people's code, and explaining decisions in writing. Those habits compound across every discipline.", result: "The keyboard is the last step, not the whole job.", whyItWorks: "It redirects effort from visible speed to the skills that actually differentiate." }
    ],
    guided: [{ prompt: "Choose one role that interests you. Name its central problems, three skills it needs, one Campus topic that builds each skill, and one small project that would prove progress.", hints: ["Start from problems, not from a job title's prestige.", "Skills can include writing, statistics, or networking, not only coding.", "A project should be finishable in weeks, with something to show."], solution: "Example, cybersecurity analyst: central problems are preventing and detecting misuse. Skills: networking (internet fundamentals), operating systems and permissions (OS lesson), and careful logging (data representation). Project: build a login page that records failed attempts safely and write a short report on what the logs show.", explanation: "Linking role, skills, topics, and a project turns a vague ambition into a study plan." }],
    misconceptions: ["Disciplines overlap heavily; real projects rarely respect tidy textbook boundaries.", "A fashionable job title does not guarantee the same duties at two employers, so read the actual work.", "Computing careers are not only programming: support, analysis, design, testing, and operations are real paths."],
    transfer: "Find two real job or internship descriptions, from a notice board or a company page you can access. Compare the duties with the titles, and list which of your current topics each duty depends on.",
    recap: ["Computer science studies computation; software engineering builds dependable systems.", "Information systems, IT, and computer engineering centre on organisations, infrastructure, and hardware.", "Data, security, and usability specialisms still rest on shared foundations.", "Next, ethics: the responsibilities that come with this power over people's data."]
  },
  "intro-computing-11": {
    prerequisites: ["Know how apps request permissions and how data is stored and transmitted."],
    sections: [
      { heading: "Skill creates responsibility", explanation: "The same knowledge that lets you build a class attendance app lets you read classmates' records or break into an account. Computing ethics is about choosing rightly when you have that power: considering foreseeable harm, privacy, honesty, accessibility, and reliability before you act. 'I was only testing' does not undo harm. A technically possible action is not automatically an acceptable one, and the law is a floor, not the whole standard.", checkpoint: "Name one action that might be legal yet still unfair to users of a class app." },
      { heading: "Permission and data minimisation", explanation: "Access other people's systems or data only with clear permission from someone entitled to give it. Data minimisation means collecting only what a defined purpose needs: an attendance app needs names and presence, not students' private messages or continuous location. Collect less, keep it for a shorter time, protect it properly, and tell people what you hold. Nigeria's Data Protection Act 2023 also places legal duties on organisations handling personal data.", code: "Before collecting any field, ask:\n1. What decision needs this?\n2. Who could be harmed if it leaks?\n3. How long must we keep it?\n4. Who may see it, and why?" },
      { heading: "Honesty, accessibility, and reporting faults", explanation: "Do not present copied work as your own, fake test results, or hide known defects from people who depend on your software. Design so people with disabilities, older phones, or costly data are not needlessly excluded. When you find a security flaw, report it through the owner's proper channel and give them a chance to fix it; publishing or exploiting it first can harm the very users you claim to help." },
      { heading: "Small data can still identify people", explanation: "Removing names does not automatically anonymise data. In a small class, the only student from a particular town, with a particular score pattern, may be easy to identify from 'anonymous' records. Test with synthetic data, invented records that resemble real ones, instead of real classmates' information. Think about combinations of fields, who will see the output, and whether a result about a tiny group exposes individuals." }
    ],
    workedExamples: [
      { title: "Trim an over-collecting attendance app", prompt: "A student builds attendance software that records name, matriculation number, phone number, live location, and a photo at every lecture. What should change?", reasoning: ["State the purpose: proving who attended which lecture.", "Name and matriculation number serve that purpose; phone numbers and continuous location do not.", "Photos and location raise the harm if the database leaks, with little benefit."], solution: "Keep name, matriculation number, course, and time. Drop location and photos, or justify them explicitly with consent and strict access control. State retention: delete detailed records after the term's disputes end.", result: "The app still works, with far less risk to students.", whyItWorks: "Data minimisation removes danger at the source instead of guarding excess data." },
      { title: "Refuse a harmful 'test'", prompt: "A friend asks you to log in to a classmate's portal account using a guessed password, 'just to check if it is secure'. Respond correctly.", reasoning: ["You have no permission from the account owner or the university, so this is unauthorised access.", "Good intentions do not create consent, and a successful guess harms the classmate's privacy.", "A legitimate route exists: advise the classmate to use a strong, unique password and report weak-password concerns to the ICT unit."], solution: "Refuse the login attempt. Offer to help the classmate secure the account with their permission, and raise the general concern through proper channels without naming or shaming anyone.", result: "Curiosity is satisfied by helping, not by breaking in.", whyItWorks: "It separates security awareness from unauthorised access." }
    ],
    guided: [{ prompt: "Write a short ethical risk register for a course portal: two kinds of data it holds, who could be harmed, one risk for each, and one safeguard for each.", hints: ["Data might include grades, contact details, or login records.", "Harm includes embarrassment, fraud, and unfair decisions, not only theft.", "Safeguards include access control, minimisation, encryption, and audit logs."], solution: "Grades: a leak could embarrass students and enable extortion; safeguard with role-based access so lecturers see only their courses, plus audit logs. Contact details: misuse could enable scams; safeguard by collecting only official channels, restricting exports, and deleting data when students leave.", explanation: "Naming data, people, risk, and safeguard together makes ethics actionable, not decorative." }],
    misconceptions: ["Deleting names does not guarantee anonymity, especially in small groups with distinctive details.", "If data is visible somewhere public, that does not make every reuse of it fair or permitted.", "Ethics is not a final polish after launch; collection choices made at design time decide most risks."],
    transfer: "Audit one app you use: list the permissions it holds, judge each against its purpose, and revoke one that fails the test. Write two sentences on what the app should have asked instead.",
    recap: ["Permission, minimisation, and honest reporting are core professional duties.", "Collect only what the purpose needs, protect it, and keep it no longer than necessary.", "Small or 'anonymous' datasets can still identify people; test with synthetic data.", "Next, the laboratory lesson: organising your own work safely and reproducibly."]
  },
  "intro-computing-12": {
    prerequisites: ["Know what files, folders, applications, and storage are from earlier lessons."],
    sections: [
      { heading: "Good lab habits save your future self", explanation: "It is the night before submission and your project exists as final2.html on a lab computer, a copy on a friend's phone, and screenshots in a chat. Nobody knows which version works. A computer laboratory, whether a campus room or your phone, rewards order: named project folders, clear file names, backups, and instructions another person can follow. These habits look boring until they rescue a deadline.", checkpoint: "What is the risk of keeping the only copy of coursework on one shared lab computer?" },
      { heading: "Paths, extensions, and working directories", explanation: "A file extension, such as .html, .css, or .js, hints at the file's type; renaming photo.jpg to photo.png does not convert the image. A path locates a file through folders, and the working directory is the folder a program currently treats as 'here'. Relative paths start from that folder, so index.html can find images/logo.png only if the structure is kept. Most 'file not found' errors are path mistakes, not lost files.", code: "my-project/\n  index.html      page structure\n  style.css       appearance\n  script.js       behaviour\n  images/\n    logo.png\n  README.md       how to run and test" },
      { heading: "Reproducible work and honest backups", explanation: "A README states what the project does, how to open or run it, and how to test that it works, so a marker or teammate can reproduce your result. A backup is a separate copy you have actually checked opens; a copy on the same failing disk is weak protection. Keep secrets such as passwords out of source files and screenshots. On shared machines, log out, and remove your files according to lab rules.", checkpoint: "Why is 'I saved it' not the same claim as 'I have a backup'?" },
      { heading: "Working from a phone, honestly", explanation: "The Campus IDE on a phone can create and run beginner web projects with HTML, CSS, and JavaScript files, which covers much early practice without a laptop. It is not a full operating system: some desktop tools, large files, and system settings remain out of reach. The habits transfer either way: one project folder, meaningful names, a README, an exported copy kept somewhere safe, and testing before you declare anything finished." }
    ],
    workedExamples: [
      { title: "Organise a small web project", prompt: "A student has page.html, styles-final.css, code.js, and a logo image scattered in downloads. Turn this into a submittable project.", reasoning: ["Create one named project folder so everything travels together.", "Rename files to the conventional index.html, style.css, and script.js, and update the links between them.", "Put the logo in images/, fix its path in the page, then open the page and test every button and image."], solution: "The folder holds index.html, style.css, script.js, images/logo.png, and a README with run and test steps. Export or copy the whole folder as the submission, keeping a second copy elsewhere.", result: "Another person can open, run, and verify the project without guessing.", whyItWorks: "Structure plus instructions make the work reproducible, not just present." },
      { title: "Catch the rename that converts nothing", prompt: "A student renames report.docx to report.pdf and submits it. The marker cannot open it. Explain and fix.", reasoning: ["An extension is a label; the bytes inside still follow the Word format.", "Renaming changes the label, so software tries to read Word data as PDF and fails.", "Real conversion requires a program that reads one format and writes the other."], solution: "Open the document in a word processor and export or save as PDF, then open the new file to verify it. Keep the original editable file as your source.", result: "Format lives in the content, not the name.", whyItWorks: "It applies the representation lesson: meaning follows the agreed format of the bits." }
    ],
    guided: [{ prompt: "Plan the folder for a two-week assignment: name the project folder, list its files, write the README's three key lines, and state your backup plan.", hints: ["Folder names should say what the project is, without spaces if tools dislike them.", "README lines: what it does, how to run it, how to test it.", "A backup lives somewhere different from the original, and you check it opens."], solution: "Folder: temperature-converter/. Files: index.html, style.css, script.js, README.md. README: 'Converts Celsius to Fahrenheit. Open index.html in a browser. Test: enter 30, expect 86; enter text, expect an error message.' Backup: export the folder to cloud storage or a second device weekly and open the copy once to verify.", explanation: "The plan covers structure, instructions, testing, and recovery before work begins." }],
    misconceptions: ["Renaming a file extension does not convert its format or repair a corrupt file.", "A backup you have never opened is a hope, not a backup.", "Screenshots of code are not a substitute for the runnable project files."],
    transfer: "Create a Campus Code project, modify all three files, run it, test the button, and export the working HTML file. Then write the README lines a classmate would need to repeat your test exactly.",
    recap: ["One named folder per project, with clear file names and kept structure.", "Extensions label formats; paths locate files; working directories anchor relative paths.", "READMEs and checked backups make work reproducible and recoverable.", "You have the foundations now: hardware, software, data, networks, people, ethics, and lab craft."]
  },
  "prog2-1": {
    "prerequisites": [
      "Writing and calling basic functions",
      "Lists, dictionaries and loops",
      "Returning values instead of only printing"
    ],
    "sections": [
      {
        "heading": "A function needs a contract",
        "explanation": "Imagine a course registration page where three different programmers calculate whether a student may add a course. One returns True, another prints a message, and the third quietly changes the student's list. The page becomes impossible to trust. A contract is the promise a function makes: what inputs it accepts, what it returns, what it changes, and what errors it may raise. Write that promise in the name, parameters and a short docstring, which is documentation text inside the function.",
        "code": "def can_add_course(current_units, course_units, limit=24):\n    \"\"\"Return True if adding course_units stays within limit.\"\"\"\n    return current_units + course_units <= limit\n\nprint(can_add_course(18, 3))\nprint(can_add_course(22, 3))\nprint(can_add_course(20, 3, limit=21))",
        "output": "True\nFalse\nFalse",
        "checkpoint": "What does can_add_course return?"
      },
      {
        "heading": "Default and keyword arguments",
        "explanation": "A default argument is a value Python uses when the caller leaves that parameter out. Defaults suit choices that are usually the same, such as a normal unit limit, while unusual choices can be passed explicitly. A keyword argument names the parameter at the call site, as in limit=21, so readers do not have to memorise positions. Put parameters without defaults before parameters with defaults, because Python must know which required values are missing.",
        "code": "def fare_message(destination, fare, currency=\"NGN\"):\n    return f\"{destination}: {currency} {fare}\"\n\nprint(fare_message(\"Campus gate\", 300))\nprint(fare_message(\"Hostel\", 500, currency=\"NGN\"))",
        "output": "Campus gate: NGN 300\nHostel: NGN 500"
      },
      {
        "heading": "Functions can receive and return functions",
        "explanation": "In Python a function is a value that can be stored, passed or returned. Passing a function lets the caller supply the rule while shared code handles the repetition. For example, one routine can total only the scores a chosen rule accepts. Returning a function is useful for building a specialised tool, such as a discount calculator that remembers its rate. That remembered access is called a closure.",
        "code": "def make_discount(rate):\n    def discounted(price):\n        return price - price * rate // 100\n    return discounted\n\nstudent_price = make_discount(10)\nprint(student_price(2000))\nprint(make_discount(25)(2000))",
        "output": "1800\n1500",
        "checkpoint": "Why does student_price remember rate?"
      },
      {
        "heading": "The mutable default trap",
        "explanation": "Default values are evaluated once, when the def statement runs, not fresh on every call. That is harmless for numbers and strings because they cannot be changed in place. It is dangerous for a list or dictionary, called mutable because its contents can change. Every call that relies on the default shares the same object, so items from one student can leak into another student's record. Use None as the default instead. None means no value was supplied, and the function creates a new list inside each call that needs one.",
        "code": "def add_course(course, chosen=None):\n    if chosen is None:\n        chosen = []\n    chosen.append(course)\n    return chosen\n\nprint(add_course(\"CSC201\"))\nprint(add_course(\"MTH201\"))",
        "output": "['CSC201']\n['MTH201']"
      }
    ],
    "workedExamples": [
      {
        "title": "Choosing a rule for totals",
        "prompt": "A shop needs the total value of items in stock and, separately, only items below a reorder level. Avoid copying the loop.",
        "reasoning": [
          "The repeated work is visiting items and adding a chosen amount.",
          "The changing part is which items count, so pass a small function as the rule.",
          "A lambda is a short anonymous function, suitable for a one-line rule.",
          "Keep the item dictionaries unchanged."
        ],
        "solution": "def total_where(items, include):\n    return sum(item[\"price\"] * item[\"stock\"] for item in items if include(item))\n\nitems = [{\"name\": \"Rice\", \"price\": 1000, \"stock\": 4}, {\"name\": \"Beans\", \"price\": 800, \"stock\": 2}]\nprint(total_where(items, lambda item: True))\nprint(total_where(items, lambda item: item[\"stock\"] < 3))",
        "result": "5600\n1600",
        "whyItWorks": "total_where owns the loop; each lambda supplies only the selection rule, so new reports need no copied loop."
      },
      {
        "title": "Spot and fix: registrations leak between students",
        "prompt": "This function sometimes returns courses belonging to an earlier student. Find the bug and fix it.",
        "reasoning": [
          "Buggy code: def register(course, chosen=[]): chosen.append(course); return chosen",
          "The empty list is created once at def time, so both calls append to the same list.",
          "Calling register('CSC201') then register('MTH201') would return both courses the second time.",
          "Replace the list default with None and create the list inside the function."
        ],
        "solution": "def register(course, chosen=None):\n    if chosen is None:\n        chosen = []\n    chosen.append(course)\n    return chosen\n\nprint(register(\"CSC201\"))\nprint(register(\"MTH201\"))",
        "result": "['CSC201']\n['MTH201']",
        "whyItWorks": "None marks not supplied, and each call creates its own list. That is why None, not [], is the safe default."
      }
    ],
    "guided": [
      {
        "prompt": "Write make_multiplier(factor) returning a function that multiplies its input by factor. Then create triple and use it on 7.",
        "hints": [
          "Define an inner function inside make_multiplier.",
          "The inner function should return value * factor.",
          "Return the inner function itself, without calling it."
        ],
        "solution": "def make_multiplier(factor):\n    def multiply(value):\n        return value * factor\n    return multiply\n\ntriple = make_multiplier(3)\nprint(triple(7))",
        "explanation": "triple remembers factor=3 through a closure. Calling triple(7) runs the inner function with that remembered value, giving 21."
      }
    ],
    "misconceptions": [
      "A default list is recreated on every call. It is created once when the function is defined.",
      "Passing a function means writing its name with brackets. Brackets call it immediately; the bare name passes the function itself.",
      "Keyword arguments are only decoration. They prevent mix-ups between similar parameters."
    ],
    "transfer": "Design a hostel fee calculator applying a caller supplied late-payment rule without changing the original bill. State its contract, choose safe defaults, and explain where a closure helps if hostels use different rates.",
    "recap": [
      "A contract states inputs, return value and side effects.",
      "Defaults suit usual choices; keyword arguments make calls readable.",
      "Functions can be passed, returned and remember data through closures.",
      "Use None, not a mutable default. Next, recursion calls itself on a smaller problem."
    ]
  },
  "prog2-2": {
    "prerequisites": [
      "Functions and return values",
      "Conditionals and loops",
      "Lists and slicing"
    ],
    "sections": [
      {
        "heading": "When a problem contains a smaller copy of itself",
        "explanation": "Suppose a department office must count every file in a folder, including files inside subfolders, whose subfolders may contain more folders. A fixed number of loops cannot match an unknown depth. Recursion solves this by having a function call itself on a smaller version of the same problem. Two parts are essential. The base case is the smallest problem answered directly, without another call. The recursive case reduces the problem and combines the smaller answer.",
        "code": "def countdown(n):\n    if n == 0:\n        print(\"Go\")\n        return\n    print(n)\n    countdown(n - 1)\n\ncountdown(3)",
        "output": "3\n2\n1\nGo",
        "checkpoint": "Which line is the base case in countdown?"
      },
      {
        "heading": "Progress must be guaranteed",
        "explanation": "Termination means the function eventually finishes. It happens only when every recursive call moves measurably closer to a base case that will actually be reached. Counting down by one reaches zero; counting down by two from an odd number skips zero, so a base case checking only equality with zero would fail. Safer base cases often use a range, such as n <= 0. Always ask: what gets smaller, by how much, and can it jump over the stopping point?",
        "code": "def sum_to(n):\n    if n <= 0:\n        return 0\n    return n + sum_to(n - 1)\n\nprint(sum_to(5))\nprint(sum_to(0))",
        "output": "15\n0"
      },
      {
        "heading": "The call stack remembers unfinished work",
        "explanation": "Each call gets its own frame holding local variables and its return point. Frames pile up on the call stack while inner calls run, then unwind as answers return. For sum_to(3), Python waits inside sum_to(3) for sum_to(2), which waits for sum_to(1). The deepest call returns first. Python sets a recursion limit, commonly around one thousand frames, to stop runaway calls from exhausting memory. Exceeding it raises RecursionError.",
        "code": "def depth(items):\n    if not items:\n        return 0\n    return 1 + depth(items[1:])\n\nprint(depth([\"a\", \"b\", \"c\", \"d\"]))",
        "output": "4",
        "checkpoint": "Which depth call returns first?"
      },
      {
        "heading": "Choose a loop when it is clearer",
        "explanation": "Recursion shines on naturally nested data, such as folders, family trees or nested menus, where the shape of the data mirrors the calls. For a simple sequence, a loop usually uses less memory, avoids the recursion limit, and is easier to trace. Summing fares, scanning grades or counting stock rarely needs recursion. If you do recurse, keep the reduction obvious and test the base case, one step above it, and a larger case."
      }
    ],
    "workedExamples": [
      {
        "title": "Total units in nested course groups",
        "prompt": "Course groups may contain subgroups. Each course is a dictionary with units; each group is a list. Find the total units.",
        "reasoning": [
          "A group is a list whose items are either course dictionaries or smaller lists.",
          "The base case is an empty list, contributing zero.",
          "For a dictionary, add its units. For a list, recurse into it.",
          "The structure shrinks each time because subgroups are strictly inside the current group."
        ],
        "solution": "def total_units(group):\n    total = 0\n    for item in group:\n        if isinstance(item, list):\n            total += total_units(item)\n        else:\n            total += item[\"units\"]\n    return total\n\nplan = [{\"code\": \"CSC201\", \"units\": 3}, [{\"code\": \"MTH201\", \"units\": 2}, {\"code\": \"GST201\", \"units\": 2}]]\nprint(total_units(plan))",
        "result": "7",
        "whyItWorks": "The function mirrors the nested data; subgroups shrink and empty groups stop the descent."
      },
      {
        "title": "Spot and fix: the countdown that skips its base case",
        "prompt": "countdown_by_two(5) never prints Go. Explain and repair it.",
        "reasoning": [
          "Buggy code checks if n == 0, then calls countdown_by_two(n - 2).",
          "From 5 the calls visit 3, 1, -1, -3, skipping zero forever.",
          "The reduction is fine but the base case is too narrow for the step size.",
          "Widen the base case to n <= 0 so any overshoot still stops."
        ],
        "solution": "def countdown_by_two(n):\n    if n <= 0:\n        print(\"Go\")\n        return\n    print(n)\n    countdown_by_two(n - 2)\n\ncountdown_by_two(5)",
        "result": "5\n3\n1\nGo",
        "whyItWorks": "Each call still reduces n, and now the stopping condition covers every value the reduction can reach, including negative overshoot. Progress plus a reachable base case gives termination."
      }
    ],
    "guided": [
      {
        "prompt": "Write recursive count_down_to(n) returning how many integers from n down to 1 inclusive, with count_down_to(0) returning 0. Test with 4.",
        "hints": [
          "The base case is n <= 0, returning 0.",
          "Otherwise the answer is 1 plus the count for n - 1.",
          "Check that each call reduces n by exactly one."
        ],
        "solution": "def count_down_to(n):\n    if n <= 0:\n        return 0\n    return 1 + count_down_to(n - 1)\n\nprint(count_down_to(4))\nprint(count_down_to(0))",
        "explanation": "count_down_to(4) expands to 1 + 1 + 1 + 1 + 0. The base case supplies the final zero and the waiting frames add their ones as the stack unwinds."
      }
    ],
    "misconceptions": [
      "Recursion is automatically faster than a loop. It usually uses more memory because every call keeps a frame.",
      "A base case alone guarantees stopping. Calls must also make progress that reaches it.",
      "Python allows unlimited recursion. A recursion limit exists and exceeding it raises RecursionError."
    ],
    "transfer": "A faculty menu contains sections inside sections, and you must list every page title. Sketch the recursive function, naming its base case and how each call receives a smaller structure. Then say what input shape would make you switch to an explicit stack or a plain loop instead.",
    "recap": [
      "Recursion needs a base case and a smaller subproblem.",
      "Termination requires progress that reaches the base case.",
      "Unfinished calls wait on the limited call stack.",
      "Loops suit flat data; recursion suits nested data. Next, modules split code across files."
    ]
  },
  "prog2-3": {
    "prerequisites": [
      "Functions and contracts",
      "Running Python files",
      "Lists and dictionaries"
    ],
    "sections": [
      {
        "heading": "One file stops being enough",
        "explanation": "A student records program that validates grades, calculates averages, saves files and prints reports in one huge file becomes risky to change: fixing the report might break saving. A module is a single Python file whose functions and data can be reused by other files. Splitting by responsibility, such as grades.py for calculations and storage.py for files, lets each part be read, tested and replaced separately."
      },
      {
        "heading": "Importing brings names into your file",
        "explanation": "Importing loads a module and makes its names available. Writing import grades keeps names qualified, as in grades.average, which shows where each function came from. Writing from grades import average brings one name directly into your file, convenient but easier to clash with your own names. Importing runs the module's top-level code once. That is why modules should mainly define functions and constants, not start asking the user questions the moment they are imported by a test or another program.",
        "code": "import math\nfrom math import ceil\n\nprint(math.floor(7.9))\nprint(ceil(7.1))",
        "output": "7\n8",
        "checkpoint": "How do math.floor and ceil differ here?"
      },
      {
        "heading": "The main guard separates running from importing",
        "explanation": "Every module has a special variable, __name__. When you run a file directly, Python sets it to the string '__main__'. When another file imports it, __name__ is the module's name instead. The main guard, if __name__ == '__main__':, therefore runs startup code only for direct execution. This lets tests import your functions without triggering menus, input prompts or file writes. Put a small main() function under the guard so the program's starting steps are named and easy to follow.",
        "code": "# grades.py\ndef average(scores):\n    return sum(scores) / len(scores)\n\ndef main():\n    print(average([70, 80, 90]))\n\nif __name__ == \"__main__\":\n    main()",
        "output": "80.0"
      },
      {
        "heading": "Circular imports signal tangled boundaries",
        "explanation": "A circular import happens when module A imports B while B imports A, so neither finishes loading first. Python may then report that a name does not exist, because it was only partly defined. The fix is rarely a clever import trick; it is better design. Move the shared piece into a third module both can import, or pass data as a function argument instead of reaching across modules. If two modules constantly need each other's internals, they probably belong together or the boundary between them is drawn in the wrong place.",
        "code": "# pricing.py\ndef with_tax(price):\n    return price + price * 5 // 100\n\n# shop.py would use: from pricing import with_tax\nprint(with_tax(2000))",
        "output": "2100"
      }
    ],
    "workedExamples": [
      {
        "title": "Splitting a grade tool into modules",
        "prompt": "A single file mixes grade rules, file saving and a menu. Propose a module layout and show the entry point.",
        "reasoning": [
          "Grade rules such as average and grade letter belong in grades.py with no printing.",
          "Saving and loading records belong in storage.py, the only file touching the disk.",
          "The menu in main.py imports both and coordinates them.",
          "Each module can then be tested alone: rules with plain lists, storage with a temporary file."
        ],
        "solution": "# grades.py\ndef letter(score):\n    return \"A\" if score >= 70 else \"B\" if score >= 60 else \"C\"\n\n# main.py\n# from grades import letter\ndef main():\n    print(letter(74))\n\nif __name__ == \"__main__\":\n    main()",
        "result": "A",
        "whyItWorks": "The rule lives in one place, returns a value, and importing it has no side effects."
      },
      {
        "title": "Spot and fix: importing starts the menu",
        "prompt": "A test imports shop.py to check a price function, but the program immediately asks for input and hangs. Fix it.",
        "reasoning": [
          "Buggy layout: shop.py defines total() then calls input() at top level.",
          "Importing runs top-level code, so the prompt fires during the test import.",
          "Move interactive code into main() and call it under the main guard.",
          "Definitions stay at top level; behaviour starts only when run directly."
        ],
        "solution": "def total(prices):\n    return sum(prices)\n\ndef main():\n    print(\"Shop ready\", total([300, 500]))\n\nif __name__ == \"__main__\":\n    main()",
        "result": "Shop ready 800",
        "whyItWorks": "Run directly, __name__ is '__main__' and main() runs. Imported by a test, __name__ is 'shop', the guard is false, and only the function definitions load. That is the purpose of the main guard."
      }
    ],
    "guided": [
      {
        "prompt": "Write a module-style file with a function fare(distance) returning distance * 50, a main() printing fare(6), and a main guard.",
        "hints": [
          "Define fare first, returning a value.",
          "Define main() to print the result.",
          "Call main() only inside if __name__ == '__main__':."
        ],
        "solution": "def fare(distance):\n    return distance * 50\n\ndef main():\n    print(fare(6))\n\nif __name__ == \"__main__\":\n    main()",
        "explanation": "Running the file prints 300. Importing it elsewhere defines fare and main without printing, so other code can reuse fare safely."
      }
    ],
    "misconceptions": [
      "Importing a module only reads its function definitions. It runs all top-level code once.",
      "The main guard is required syntax in every file. It is a convention that separates running from importing.",
      "Circular imports are fixed by importing harder. They usually mean the module boundaries need redesign."
    ],
    "transfer": "Your hostel allocation program has grown to include payment checks, room assignment and SMS-style notifications printed to screen. Propose three modules, state what each owns, what each imports, and which one holds the main guard. Explain how you would test room assignment without triggering payments.",
    "recap": [
      "Modules split code by responsibility.",
      "Importing runs top-level code once.",
      "The main guard runs startup code only when executed directly.",
      "Circular imports reveal tangled boundaries. Next, nested data structures model records."
    ]
  },
  "prog2-4": {
    "prerequisites": [
      "Lists, dictionaries and sets from Programming I",
      "Loops and membership tests with in",
      "Functions returning values"
    ],
    "sections": [
      {
        "heading": "Real records are nested",
        "explanation": "A student's record is not a flat list. It has a name, a matric number, a list of registered courses, and perhaps a dictionary of scores by course code. Nesting means placing collections inside collections, such as a list of dictionaries or a dictionary whose values are lists. Choose the shape from the questions you must answer. If you look students up by matric number, a dictionary keyed by that number fits. If order of registration matters, keep a list.",
        "code": "students = {\n    \"CSC/2026/001\": {\"name\": \"Ada\", \"courses\": [\"CSC201\", \"MTH201\"]},\n    \"CSC/2026/002\": {\"name\": \"Bello\", \"courses\": [\"CSC201\"]},\n}\nprint(students[\"CSC/2026/001\"][\"courses\"])\nprint(len(students))",
        "output": "['CSC201', 'MTH201']\n2",
        "checkpoint": "Why key by matric number, not name?"
      },
      {
        "heading": "Keys must be stable and unique",
        "explanation": "A dictionary key identifies a record, so it must be unique and stable, meaning it does not change while stored. Matric numbers and course codes qualify; names may repeat or be corrected. Keys must also be hashable, a technical term meaning Python can compute a fixed fingerprint for fast lookup. Strings, numbers and tuples of those work; lists and dictionaries do not, because their contents can change. Dictionaries remember insertion order, so iterating visits keys in the order first added, which helps when printing records in registration sequence.",
        "code": "stock = {\"rice\": 12, \"beans\": 5}\nstock[\"yam\"] = 8\nprint(list(stock.keys()))\nprint(\"beans\" in stock)",
        "output": "['rice', 'beans', 'yam']\nTrue"
      },
      {
        "heading": "Sets answer uniqueness and membership",
        "explanation": "A set stores each value at most once and answers membership questions quickly. That makes it ideal for collecting unique course IDs from many registrations, or checking whether a course code is already chosen. Adding a duplicate changes nothing, which can hide double registration. Sets do not guarantee any iteration order, so never print a set expecting sorted or insertion order. Convert to a sorted list when order matters for display.",
        "code": "chosen = {\"CSC201\", \"MTH201\", \"CSC201\"}\nprint(len(chosen))\nprint(sorted(chosen))\nprint(\"GST201\" in chosen)",
        "output": "2\n['CSC201', 'MTH201']\nFalse",
        "checkpoint": "Why print sorted(chosen), not the set?"
      },
      {
        "heading": "Validate before the structure fills with rubbish",
        "explanation": "Nested structures fail quietly when bad data slips in: a score stored as text, a missing course list, a duplicate matric number overwriting another student. Validation means checking data against rules before accepting it. Confirm required keys exist, types are right, numbers fall in range, and identifiers are not already present when they must be unique. Reject loudly with a clear message rather than storing a record that crashes reports weeks later.",
        "code": "def add_student(records, matric, name):\n    if matric in records:\n        return \"duplicate\"\n    if not name.strip():\n        return \"missing name\"\n    records[matric] = {\"name\": name, \"courses\": []}\n    return \"added\"\n\nrecords = {}\nprint(add_student(records, \"001\", \"Ada\"))\nprint(add_student(records, \"001\", \"Bello\"))",
        "output": "added\nduplicate"
      }
    ],
    "workedExamples": [
      {
        "title": "Unique courses across a class",
        "prompt": "Given registrations as a list of (student, course) pairs, list each course once, sorted, and count registrations per course.",
        "reasoning": [
          "A set collects course codes, automatically removing duplicates.",
          "Sorting the set gives a stable display order.",
          "Counts need a dictionary because each course maps to a number.",
          "One pass can update both structures."
        ],
        "solution": "registrations = [(\"Ada\", \"CSC201\"), (\"Bello\", \"MTH201\"), (\"Chidi\", \"CSC201\")]\ncourses = set()\ncounts = {}\nfor student, course in registrations:\n    courses.add(course)\n    counts[course] = counts.get(course, 0) + 1\nprint(sorted(courses))\nprint(counts[\"CSC201\"])",
        "result": "['CSC201', 'MTH201']\n2",
        "whyItWorks": "The set gives unique course IDs; the dictionary gives counts. Each structure does what it does best."
      },
      {
        "title": "Spot and fix: duplicate keys erase a student",
        "prompt": "Two students named Ada register, but only one record survives. Find the design bug and fix it.",
        "reasoning": [
          "Buggy code keys the dictionary by name: records[name] = courses.",
          "Names are not unique, so the second Ada overwrites the first silently.",
          "No error appears; data simply disappears, the worst kind of bug.",
          "Key by matric number instead, and keep the name inside the record."
        ],
        "solution": "records = {}\nfor matric, name in [(\"001\", \"Ada\"), (\"002\", \"Ada\")]:\n    records[matric] = {\"name\": name, \"courses\": []}\nprint(len(records))\nprint(records[\"002\"][\"name\"])",
        "result": "2\nAda",
        "whyItWorks": "Unique, stable matric numbers let both records coexist without silent overwriting."
      }
    ],
    "guided": [
      {
        "prompt": "From codes = ['CSC201', 'MTH201', 'CSC201', 'GST201'], produce the sorted list of unique codes and print how many there are.",
        "hints": [
          "Convert the list to a set to remove duplicates.",
          "Use sorted() for a dependable order.",
          "len() on the set gives the unique count."
        ],
        "solution": "codes = [\"CSC201\", \"MTH201\", \"CSC201\", \"GST201\"]\nunique = set(codes)\nprint(sorted(unique))\nprint(len(unique))",
        "explanation": "The set keeps each code once, so four entries become three. Sorting gives a predictable display order that the set itself does not guarantee."
      }
    ],
    "misconceptions": [
      "Sets print in the order items were added. Set iteration order is not guaranteed; sort for display.",
      "Dictionary keys can be lists. Keys must be hashable, and lists are not.",
      "Adding a duplicate to a set raises an error. It silently does nothing, which may hide double entries."
    ],
    "transfer": "A shop tracks stock by product code, each product holding a price and a list of supplier names. Design the nested structure, choose its key, say where a set helps with suppliers, and list three validation checks you would run before accepting a new product into the records.",
    "recap": [
      "Nest collections to match your questions.",
      "Keys must be unique, stable and hashable; insertion order is kept.",
      "Sets give uniqueness and membership, with no guaranteed order.",
      "Validate at entry. Next, classes bundle data with protective behaviour."
    ]
  },
  "prog2-5": {
    "prerequisites": [
      "Dictionaries and nested records",
      "Functions, contracts and validation",
      "Modules and imports"
    ],
    "sections": [
      {
        "heading": "When data and rules travel together",
        "explanation": "A bank-style campus wallet stored as a plain dictionary invites trouble: any code can set the balance negative, forget the owner's name, or spell a key differently. A class is a blueprint describing data and the operations allowed on it. An instance is one object built from that blueprint, such as one student's wallet. Object-oriented programming means organising code around such objects, so the rules protecting the data live beside the data instead of being scattered across every function that touches it.",
        "code": "class Wallet:\n    def __init__(self, owner, balance=0):\n        self.owner = owner\n        self.balance = balance\n\n    def deposit(self, amount):\n        self.balance += amount\n        return self.balance\n\nada = Wallet(\"Ada\", 500)\nprint(ada.deposit(250))\nprint(ada.owner)",
        "output": "750\nAda",
        "checkpoint": "In this code, what is the class and what is the instance?"
      },
      {
        "heading": "__init__ sets up a valid object",
        "explanation": "The __init__ method runs automatically when an instance is created. A method is a function defined inside a class; its first parameter, self, refers to the particular instance being used. Attributes such as self.balance belong to that instance, so two wallets hold separate balances. __init__ should establish an invariant, a condition that must always hold, such as balance never starting negative. Rejecting invalid construction immediately means every existing object can be trusted, and later methods only need to preserve the invariant, not re-check everything.",
        "code": "class Course:\n    def __init__(self, code, units):\n        if units <= 0:\n            raise ValueError(\"units must be positive\")\n        self.code = code\n        self.units = units\n\ncsc = Course(\"CSC201\", 3)\nprint(csc.code, csc.units)",
        "output": "CSC201 3"
      },
      {
        "heading": "Methods guard the invariant",
        "explanation": "Methods provide controlled doors: a withdraw method checks funds before subtracting and refuses politely when the balance is too small. The object stays valid after every operation. This is encapsulation, bundling data with the operations that keep it consistent. Treat methods as the public contract.",
        "code": "class Wallet:\n    def __init__(self, balance=0):\n        self.balance = balance\n\n    def withdraw(self, amount):\n        if amount > self.balance:\n            return \"insufficient funds\"\n        self.balance -= amount\n        return self.balance\n\nw = Wallet(1000)\nprint(w.withdraw(400))\nprint(w.withdraw(900))",
        "output": "600\ninsufficient funds"
      },
      {
        "heading": "Composition before inheritance",
        "explanation": "Inheritance means a class extends another, reusing and specialising its behaviour, such as a SavingsWallet based on Wallet. Composition means an object contains other objects, such as a Student who has a Wallet and a list of Courses. Prefer composition when the relationship is has-a; reserve inheritance for genuine is-a relationships where the subclass can be used anywhere the parent can. Deep inheritance chains become fragile because changing a parent surprises distant children. Composition keeps parts independent and easier to test or replace."
      }
    ],
    "workedExamples": [
      {
        "title": "A student composed of parts",
        "prompt": "Model a student who has a wallet and registered courses, and can report total units.",
        "reasoning": [
          "Student has-a Wallet and has-a list of Course objects: composition.",
          "Each part keeps its own rules; Student coordinates them.",
          "total_units sums the units attribute of each course.",
          "No inheritance is needed because a student is not a kind of wallet."
        ],
        "solution": "class Course:\n    def __init__(self, code, units):\n        self.code = code\n        self.units = units\n\nclass Student:\n    def __init__(self, name):\n        self.name = name\n        self.courses = []\n\n    def total_units(self):\n        return sum(c.units for c in self.courses)\n\nada = Student(\"Ada\")\nada.courses.append(Course(\"CSC201\", 3))\nada.courses.append(Course(\"MTH201\", 2))\nprint(ada.total_units())",
        "result": "5",
        "whyItWorks": "Student contains Course objects: a composition example keeping each class focused."
      },
      {
        "title": "Spot and fix: shared course list between students",
        "prompt": "Every new student mysteriously shares the same course list. Find and fix the bug.",
        "reasoning": [
          "Buggy code defines courses = [] at class level, outside __init__.",
          "Class attributes are shared by all instances, so appends affect everyone.",
          "This is the mutable sharing trap in object form.",
          "Create the list inside __init__ so each instance owns its own."
        ],
        "solution": "class Student:\n    def __init__(self, name):\n        self.name = name\n        self.courses = []\n\nada = Student(\"Ada\")\nbello = Student(\"Bello\")\nada.courses.append(\"CSC201\")\nprint(ada.courses)\nprint(bello.courses)",
        "result": "['CSC201']\n[]",
        "whyItWorks": "Attributes assigned through self in __init__ belong to the individual instance. Ada's registration no longer leaks into Bello's record."
      }
    ],
    "guided": [
      {
        "prompt": "Write a HostelRoom class with capacity and occupants count starting at 0, plus an add_occupant method returning False when full, otherwise increasing the count and returning True. Test capacity 2 with three attempts.",
        "hints": [
          "Store capacity and occupants in __init__.",
          "In add_occupant, compare occupants with capacity first.",
          "Only increase the count when there is space."
        ],
        "solution": "class HostelRoom:\n    def __init__(self, capacity):\n        self.capacity = capacity\n        self.occupants = 0\n\n    def add_occupant(self):\n        if self.occupants >= self.capacity:\n            return False\n        self.occupants += 1\n        return True\n\nroom = HostelRoom(2)\nprint(room.add_occupant(), room.add_occupant(), room.add_occupant())",
        "explanation": "The method guards the invariant that occupants never exceed capacity. The third attempt returns False and leaves the count at 2."
      }
    ],
    "misconceptions": [
      "A class and an instance are the same thing. The class is the blueprint; instances are the built objects.",
      "Inheritance is the main tool of OOP. Composition is often simpler and safer.",
      "self is a keyword. It is a convention naming the current instance, though you should always use it."
    ],
    "transfer": "Design classes for a transport booking service where a Trip has a vehicle, a route and passenger bookings. State each class's invariant, one method guarding it, and explain one place you chose composition over inheritance and why that keeps the design easier to change.",
    "recap": [
      "Classes bundle data with protective methods.",
      "__init__ establishes invariants; methods preserve them.",
      "Instance attributes are per object; class attributes are shared.",
      "Prefer composition for has-a, inheritance for is-a. Next, files make records survive."
    ]
  },
  "prog2-6": {
    "prerequisites": [
      "Dictionaries, lists and validation",
      "Functions and modules",
      "Basic string methods"
    ],
    "sections": [
      {
        "heading": "Programs forget; files remember",
        "explanation": "When a shop program closes, stock counts held only in variables vanish. File processing means saving data to disk and loading it back so work survives between runs. The safest habit is opening files with the with statement, which creates a context manager: a helper that guarantees cleanup. The file is closed automatically when the block ends, even if an error occurs inside. Unclosed files can lose buffered data or stay locked.",
        "code": "with open(\"note.txt\", \"w\") as f:\n    f.write(\"CSC201 register closed\\n\")\n\nwith open(\"note.txt\") as f:\n    print(f.read().strip())",
        "output": "CSC201 register closed",
        "checkpoint": "Why does with protect data better?"
      },
      {
        "heading": "Choosing JSON or CSV",
        "explanation": "JSON stores nested structures such as lists of dictionaries, matching Python data closely, though keys become strings and tuples become lists. It suits records like students with course lists. CSV stores flat rows and columns, like a spreadsheet, suiting grade sheets that lecturers may open elsewhere. CSV values are always text, so numbers must be converted and validated on loading. Choose JSON when structure matters, CSV when humans or spreadsheets must edit rows. Never invent a fragile home-made format with commas inside names waiting to break it.",
        "code": "import json\n\nrecord = {\"name\": \"Ada\", \"courses\": [\"CSC201\", \"MTH201\"]}\nwith open(\"student.json\", \"w\") as f:\n    json.dump(record, f)\n\nwith open(\"student.json\") as f:\n    loaded = json.load(f)\nprint(loaded[\"name\"], len(loaded[\"courses\"]))",
        "output": "Ada 2"
      },
      {
        "heading": "Loaded data is untrusted data",
        "explanation": "A file may have been edited by hand, truncated by a power cut, or produced by an older version of your program. Treat loaded data as untrusted until validated: check required keys exist, numbers are numbers, and values fall in sensible ranges. Report which record failed instead of crashing with a mysterious error deep in a report. Validation also protects against silent damage, such as a score of 900 entering averages. The file is an input boundary, just like keyboard input, and boundaries are where checks belong.",
        "code": "import csv\n\nrows = [{\"code\": \"CSC201\", \"score\": \"74\"}, {\"code\": \"MTH201\", \"score\": \"oops\"}]\nfor row in rows:\n    try:\n        print(row[\"code\"], int(row[\"score\"]))\n    except ValueError:\n        print(row[\"code\"], \"invalid score\")",
        "output": "CSC201 74\nMTH201 invalid score"
      },
      {
        "heading": "Never overwrite your only copy carelessly",
        "explanation": "Opening a file in write mode empties it immediately, before you know whether the new data is ready. If the program crashes mid-save, both old and new data are gone. Safer saving writes to a temporary file first, then replaces the original once writing succeeds, ideally keeping a backup of the previous version. For coursework, even copying records.json to records_backup.json before saving is a real improvement. Ask of every save routine: if power fails halfway, what survives? Design so the answer is never nothing."
      }
    ],
    "workedExamples": [
      {
        "title": "Saving and reloading shop stock",
        "prompt": "Save a stock dictionary as JSON, reload it, and print the rice quantity.",
        "reasoning": [
          "Stock maps product codes to quantities, a flat dictionary JSON handles well.",
          "Use with for both writing and reading so files always close.",
          "json.dump writes; json.load reads back an equal dictionary.",
          "Validate the loaded value is a dictionary before trusting it."
        ],
        "solution": "import json\n\nstock = {\"rice\": 12, \"beans\": 5}\nwith open(\"stock.json\", \"w\") as f:\n    json.dump(stock, f)\n\nwith open(\"stock.json\") as f:\n    loaded = json.load(f)\nprint(isinstance(loaded, dict), loaded[\"rice\"])",
        "result": "True 12",
        "whyItWorks": "JSON preserves the dictionary structure and integer values. The with blocks guarantee both files close, flushing data to disk even if an error interrupted the block."
      },
      {
        "title": "Spot and fix: the file that never closes",
        "prompt": "A save routine sometimes produces an empty file. Spot the fault and repair it.",
        "reasoning": [
          "Buggy code: f = open('data.txt', 'w'); f.write(text) with no close.",
          "Written data may sit in a buffer and be lost when the program ends abruptly.",
          "Manual close is also skipped if an exception occurs between open and close.",
          "Wrap the work in with so closing is guaranteed on every path."
        ],
        "solution": "with open(\"data.txt\", \"w\") as f:\n    f.write(\"saved safely\")\n\nwith open(\"data.txt\") as f:\n    print(f.read())",
        "result": "saved safely",
        "whyItWorks": "The with statement closes the file when the block exits, normally or through an error, flushing buffered data. That guarantee is exactly why with ensures close."
      }
    ],
    "guided": [
      {
        "prompt": "Write code that saves grades = {'CSC201': 74, 'MTH201': 61} to grades.json, loads it back, and prints the CSC201 grade.",
        "hints": [
          "Import json first.",
          "Use with open in write mode and json.dump.",
          "Reopen in read mode and use json.load."
        ],
        "solution": "import json\n\ngrades = {\"CSC201\": 74, \"MTH201\": 61}\nwith open(\"grades.json\", \"w\") as f:\n    json.dump(grades, f)\n\nwith open(\"grades.json\") as f:\n    loaded = json.load(f)\nprint(loaded[\"CSC201\"])",
        "explanation": "The dictionary round-trips through JSON unchanged because keys are strings and values are integers, the types JSON represents natively."
      }
    ],
    "misconceptions": [
      "Closing files is optional because Python tidies up. Buffered data can be lost and locks can linger.",
      "CSV numbers load as numbers. Every CSV field arrives as text and needs conversion.",
      "Write mode appends to existing content. It truncates the file immediately; append mode is 'a'."
    ],
    "transfer": "A hostel office keeps allocations in a file edited by two staff members. Choose JSON or CSV with reasons, describe your save routine so a crash cannot destroy the only copy, and list the validation checks you would run on loading before showing rooms as occupied.",
    "recap": [
      "Use with open so files close and flush on every path.",
      "JSON preserves nesting; CSV suits flat rows.",
      "Validate loaded data as untrusted input.",
      "Back up before replacing the only copy. Next, exception handling for foreseeable failures."
    ]
  },
  "prog2-7": {
    "prerequisites": [
      "Conditionals and validation",
      "File processing with with",
      "Functions and contracts"
    ],
    "sections": [
      {
        "heading": "Some failures are expected",
        "explanation": "A student types 'seventy' for a score, or a data file is missing. These are not shocking bugs; they are expected failures your program should handle gracefully. An exception is Python's signal that something went wrong, carrying a type such as ValueError and a message. Handling exceptions well means catching the failures you anticipated, telling the user what happened in context, and letting genuine programming errors surface loudly instead of disguising them as normal behaviour.",
        "code": "text = \"seventy\"\ntry:\n    score = int(text)\nexcept ValueError:\n    print(\"Please enter a whole number score\")",
        "output": "Please enter a whole number score",
        "checkpoint": "Why catch ValueError here?"
      },
      {
        "heading": "Catch narrowly, report with context",
        "explanation": "Catch the narrowest exception type that matches the expected failure. A bare except, or catching Exception, also traps typos, keyboard interrupts and bugs you need to see during development. When you catch, report context: which file, which record, what value caused trouble. 'Invalid score for MTH201: oops' helps a user fix data; 'error occurred' helps nobody. Decide deliberately whether to retry, skip the record, use a safe default, or stop.",
        "code": "def parse_score(code, text):\n    try:\n        return int(text)\n    except ValueError:\n        print(f\"Invalid score for {code}: {text!r}\")\n        return None\n\nprint(parse_score(\"MTH201\", \"oops\"))\nprint(parse_score(\"CSC201\", \"74\"))",
        "output": "Invalid score for MTH201: 'oops'\nNone\n74"
      },
      {
        "heading": "finally and cleanup",
        "explanation": "The finally block runs whether the try block succeeded, failed or returned early. It suits cleanup that must always happen, such as releasing a resource or recording that an operation ended. In modern Python, with statements handle files and similar resources more cleanly, so finally is reserved for cleanup without a context manager. An else clause on try runs only when no exception occurred, keeping success-only code separate from the risky line. Keeping the try block small matters: wrap only the lines that can raise the expected error.",
        "code": "def divide_units(total, courses):\n    try:\n        return total // courses\n    except ZeroDivisionError:\n        return 0\n    finally:\n        print(\"calculation attempted\")\n\nprint(divide_units(12, 4))\nprint(divide_units(12, 0))",
        "output": "calculation attempted\n3\ncalculation attempted\n0"
      },
      {
        "heading": "Do not swallow errors",
        "explanation": "Swallowing an exception means catching it and doing nothing, often with pass. The program continues with missing or half-built data and fails later somewhere unrelated, or worse, silently produces wrong results. If a failure truly does not matter, say so in a comment explaining why. Otherwise log it, inform the user, or re-raise it so a higher level can decide. Raising your own exceptions with clear messages is also part of design: a function that cannot honour its contract should say so, not return a fake value."
      }
    ],
    "workedExamples": [
      {
        "title": "Loading records that may not exist yet",
        "prompt": "On first run, records.json does not exist. Start with an empty list instead of crashing, but report other problems.",
        "reasoning": [
          "A missing file on first run is expected, so catch FileNotFoundError specifically.",
          "Other errors, such as corrupt JSON, should not be hidden behind an empty list.",
          "Returning an empty list is a deliberate, documented policy for this case.",
          "Context in the message tells the user a fresh start happened."
        ],
        "solution": "import json\n\ndef load_records(path):\n    try:\n        with open(path) as f:\n            return json.load(f)\n    except FileNotFoundError:\n        print(\"No saved records yet, starting fresh\")\n        return []\n\nprint(load_records(\"missing_records.json\"))",
        "result": "No saved records yet, starting fresh\n[]",
        "whyItWorks": "Only the anticipated failure is caught. A corrupt file would raise a different error and surface, instead of pretending all records vanished."
      },
      {
        "title": "Spot and fix: the silent except",
        "prompt": "Scores sometimes become zero for no visible reason. Find the fault and fix it.",
        "reasoning": [
          "Buggy code wraps int(text) in try and a bare except that returns 0.",
          "Every failure, including bugs, becomes a believable zero score.",
          "Nobody learns the data was bad, so averages are quietly wrong.",
          "Catch ValueError only, report the offending value, return None to signal failure."
        ],
        "solution": "def parse_score(text):\n    try:\n        return int(text)\n    except ValueError:\n        print(f\"Bad score value: {text!r}\")\n        return None\n\nprint(parse_score(\"eighty\"))\nprint(parse_score(\"80\"))",
        "result": "Bad score value: 'eighty'\nNone\n80",
        "whyItWorks": "The expected failure is caught narrowly and reported with context, while unexpected errors still crash visibly during development. Callers can distinguish failure, None, from a real zero."
      }
    ],
    "guided": [
      {
        "prompt": "Write safe_divide(a, b) returning a // b, or None with a printed message when b is zero. Test with (10, 2) and (10, 0).",
        "hints": [
          "Wrap only the division in try.",
          "Catch ZeroDivisionError specifically.",
          "Print context including both numbers before returning None."
        ],
        "solution": "def safe_divide(a, b):\n    try:\n        return a // b\n    except ZeroDivisionError:\n        print(f\"Cannot divide {a} by zero\")\n        return None\n\nprint(safe_divide(10, 2))\nprint(safe_divide(10, 0))",
        "explanation": "Division by zero is the expected failure, so it is caught and explained. Any other error, such as passing text, would still surface instead of being disguised."
      }
    ],
    "misconceptions": [
      "Catching Exception is safest because nothing crashes. It also hides bugs you need to fix.",
      "Exceptions are only for rare disasters. Expected input and file failures are normal control flow to plan for.",
      "Returning 0 or an empty value after any error is friendly. It fabricates data and corrupts later results."
    ],
    "transfer": "A transport fare importer reads rows from a file that may contain blank fares, missing routes and one duplicated header line. For each failure, decide whether to skip, stop or ask, name the exception type you would catch, and write the exact message a clerk would see.",
    "recap": [
      "Catch expected failures narrowly; let bugs surface.",
      "Report context: record, value, next step.",
      "finally always runs; with handles most cleanup.",
      "Never swallow errors. Next, algorithms from contract to tested code."
    ]
  },
  "prog2-8": {
    "prerequisites": [
      "Loops, lists, sets and dictionaries",
      "Functions and contracts",
      "Validation and exceptions"
    ],
    "sections": [
      {
        "heading": "Start from the contract, not the code",
        "explanation": "Two programmers asked to find duplicate course registrations produce different programs because nobody defined duplicate: same student twice, or same course appearing for different students? Algorithm implementation begins with a contract: exact inputs, exact output, and rules for edge cases such as empty input. An algorithm is simply a precise step-by-step method. Writing the contract first, with small examples, prevents solving the wrong problem quickly. A correct slow program can be improved; a fast program answering the wrong question is worthless.",
        "code": "def has_duplicate(codes):\n    \"\"\"Return True if any course code appears more than once.\"\"\"\n    seen = set()\n    for code in codes:\n        if code in seen:\n            return True\n        seen.add(code)\n    return False\n\nprint(has_duplicate([\"CSC201\", \"MTH201\"]))\nprint(has_duplicate([\"CSC201\", \"CSC201\"]))",
        "output": "False\nTrue",
        "checkpoint": "Which edge cases belong in this contract?"
      },
      {
        "heading": "Build a simple baseline first",
        "explanation": "A baseline is the simplest version that could work, even if slow. For duplicates, compare every pair of codes. It is obviously correct, easy to test, and gives expected answers for checking cleverer versions. Only then consider improvements, measuring whether the simple version is actually too slow for realistic input sizes.",
        "code": "def has_duplicate_slow(codes):\n    for i in range(len(codes)):\n        for j in range(i + 1, len(codes)):\n            if codes[i] == codes[j]:\n                return True\n    return False\n\nprint(has_duplicate_slow([\"a\", \"b\", \"c\"]))\nprint(has_duplicate_slow([\"a\", \"b\", \"a\"]))",
        "output": "False\nTrue"
      },
      {
        "heading": "How work grows, in plain terms",
        "explanation": "Growth intuition asks how running time changes as input grows. The pairwise checker compares roughly n squared pairs: doubling registrations roughly quadruples comparisons. The set-based checker visits each code once, so doubling input roughly doubles work. You do not need heavy formalism to use this: count how often the inner step runs. Choose based on realistic size, and remember memory is a cost too, since the set stores every code seen.",
        "code": "def count_pairs(n):\n    return n * (n - 1) // 2\n\nfor n in [10, 100, 1000]:\n    print(n, count_pairs(n))",
        "output": "10 45\n100 4950\n1000 499500"
      },
      {
        "heading": "Edge cases decide correctness",
        "explanation": "Most algorithm bugs hide at boundaries: empty lists, a single item, all items identical, duplicates at the very start or end, and input that must not be modified. Sorting a caller's list in place to check duplicates would surprise them by reordering their data. Test each boundary deliberately and compare against your baseline on many small random inputs. Correctness before optimisation is the rule: first prove the answer is right for the contract, then make it faster only if realistic sizes demand it."
      }
    ],
    "workedExamples": [
      {
        "title": "Comparing two duplicate checkers",
        "prompt": "Show that the pairwise and set-based checkers agree on several inputs, including edge cases.",
        "reasoning": [
          "List cases covering empty, single, unique, duplicate at start and duplicate at end.",
          "Run both implementations on each case.",
          "Agreement with the obvious baseline builds confidence in the faster version.",
          "Any disagreement points at a contract misunderstanding or a bug to investigate."
        ],
        "solution": "def slow(codes):\n    return any(codes[i] == codes[j] for i in range(len(codes)) for j in range(i + 1, len(codes)))\n\ndef fast(codes):\n    return len(set(codes)) != len(codes)\n\ncases = [[], [\"a\"], [\"a\", \"b\"], [\"a\", \"a\"], [\"a\", \"b\", \"b\"]]\nfor case in cases:\n    print(case, slow(case) == fast(case))",
        "result": "[] True\n['a'] True\n['a', 'b'] True\n['a', 'a'] True\n['a', 'b', 'b'] True",
        "whyItWorks": "The set version is shorter and grows linearly, while the baseline is transparently correct. Checking them against each other on boundary cases is strong evidence both honour the contract."
      },
      {
        "title": "Spot and fix: optimised but wrong",
        "prompt": "A fast checker sorts the caller's list and sometimes reports duplicates that are not there. Diagnose it.",
        "reasoning": [
          "Buggy code sorts codes in place, then checks neighbours with >= instead of ==.",
          "Sorting mutates the caller's data, breaking the contract's expectations.",
          "The >= comparison flags any increasing neighbours as duplicates.",
          "Fix by comparing set size with list size, leaving input untouched."
        ],
        "solution": "def has_duplicate(codes):\n    return len(set(codes)) != len(codes)\n\ncodes = [\"MTH201\", \"CSC201\"]\nprint(has_duplicate(codes))\nprint(codes)",
        "result": "False\n['MTH201', 'CSC201']",
        "whyItWorks": "The set removes duplicates without touching the original list. Equal sizes mean no duplicates existed. Correctness and respect for the caller's data come before cleverness."
      }
    ],
    "guided": [
      {
        "prompt": "Write first_duplicate(codes) returning the first code that repeats, or None if none repeat. Test with ['CSC201', 'MTH201', 'CSC201'] and ['a', 'b'].",
        "hints": [
          "Keep a set of codes seen so far.",
          "When a code is already in the set, return it immediately.",
          "Return None after the loop finishes."
        ],
        "solution": "def first_duplicate(codes):\n    seen = set()\n    for code in codes:\n        if code in seen:\n            return code\n        seen.add(code)\n    return None\n\nprint(first_duplicate([\"CSC201\", \"MTH201\", \"CSC201\"]))\nprint(first_duplicate([\"a\", \"b\"]))",
        "explanation": "Scanning once with a set finds the earliest repeat in a single pass. Returning None clearly signals no duplicate, distinct from any real code."
      }
    ],
    "misconceptions": [
      "Faster code is better code. Correctness against the contract comes first, always.",
      "Edge cases are rare in real data. Empty and single-item inputs occur constantly.",
      "Big inputs are the only concern. Mutating the caller's data can break small programs too."
    ],
    "transfer": "A data bundle seller must find customers who bought the same plan twice in one day from a list of purchases. Write the contract, a baseline method, three edge cases, and explain in plain words how the work grows for the baseline versus a set-based version.",
    "recap": [
      "Define the contract before coding.",
      "Build a baseline; improve only with evidence.",
      "Pairwise work grows with n squared; one pass grows with n.",
      "Test boundaries, preserve input. Next, code organisation."
    ]
  },
  "prog2-9": {
    "prerequisites": [
      "Modules and the main guard",
      "Functions, classes and validation",
      "File processing and exceptions"
    ],
    "sections": [
      {
        "heading": "Keep input and output at the boundaries",
        "explanation": "A grade calculator that asks questions with input() in the middle of its arithmetic can only be tested by a human typing answers. Boundaries are the edges of your program where it talks to the outside world: keyboard, screen, files, network. Keep those conversations in a thin outer layer, and let the inner rules receive plain values and return plain values. The same rule function then serves a console menu today, a file importer tomorrow, and automated tests tonight, without modification.",
        "code": "def grade_letter(score):\n    if score >= 70:\n        return \"A\"\n    if score >= 60:\n        return \"B\"\n    return \"C\"\n\nprint(grade_letter(74))\nprint(grade_letter(55))",
        "output": "A\nC",
        "checkpoint": "Why is grade_letter automatically testable?"
      },
      {
        "heading": "Pure functions are easy to trust",
        "explanation": "A pure function returns the same output for the same input and changes nothing outside itself: no printing, no file writes, no mutating arguments. Purity makes behaviour predictable and tests trivial, because you compare return values directly. Not every function can be pure; something must eventually print and save. The skill is confining impurity to a few clearly named places, such as save_records or show_menu, so the bulk of the logic stays pure and verifiable. When a bug appears, pure code narrows the search enormously.",
        "code": "def add_course(courses, code):\n    return courses + [code]\n\nmine = [\"CSC201\"]\nupdated = add_course(mine, \"MTH201\")\nprint(mine)\nprint(updated)",
        "output": "['CSC201']\n['CSC201', 'MTH201']"
      },
      {
        "heading": "Names and layout carry meaning",
        "explanation": "Module names should state responsibility: billing.py, registration.py, storage.py. A file called utils.py or helpers.py becomes a dumping ground because everything vaguely fits. Inside modules, group related functions, keep each function focused on one job, and name things for what they mean in the problem, not how they are implemented. A reader should predict a function's behaviour from its name and contract. Consistent layout across a project, such as models, rules and interface separated, lets a new teammate find things without archaeology.",
        "code": "# registration.py: rules only, no input or print\ndef total_units(courses):\n    return sum(course[\"units\"] for course in courses)\n\nplan = [{\"code\": \"CSC201\", \"units\": 3}, {\"code\": \"MTH201\", \"units\": 2}]\nprint(total_units(plan))",
        "output": "5"
      },
      {
        "heading": "A README is part of the program",
        "explanation": "A README explains purpose, running steps, needed files and limitations. It is written for the next human, who may be you in three months before a deadline. Include the exact command to start, an example of input and output, and where data is stored. Documentation is not decoration added at the end; writing it exposes unclear design while you can still fix it. If you cannot explain how to run your own program, its organisation needs work."
      }
    ],
    "workedExamples": [
      {
        "title": "Separating rules from the console",
        "prompt": "Refactor a fare calculator that mixes input, rules and printing into testable parts.",
        "reasoning": [
          "Identify the rule: fare depends on distance and a minimum charge.",
          "Extract it as a pure function taking numbers and returning a number.",
          "Leave input and print in a small main() at the boundary.",
          "Now tests call the rule directly with many distances."
        ],
        "solution": "def fare(distance_km):\n    return max(200, distance_km * 50)\n\ndef main():\n    distance = int(input(\"Distance in km: \"))\n    print(\"Fare:\", fare(distance))\n\nprint(fare(3))\nprint(fare(10))",
        "result": "200\n500",
        "whyItWorks": "The rule is separated from console input, so it can be tested instantly with plain numbers. main() only translates between the user and the rule. That separation is the core of testable organisation."
      },
      {
        "title": "Spot and fix: the untestable discount",
        "prompt": "A discount function prints its answer and reads a global rate, so tests cannot check it. Fix the design.",
        "reasoning": [
          "Buggy code: def discount(price): print(price - price * RATE // 100) using a global.",
          "Printing gives tests nothing to compare; the global hides an input.",
          "Pass the rate as a parameter and return the value instead.",
          "Printing becomes the caller's choice at the boundary."
        ],
        "solution": "def discount(price, rate):\n    return price - price * rate // 100\n\nprint(discount(2000, 10))\nprint(discount(2000, 25))",
        "result": "1800\n1500",
        "whyItWorks": "All inputs arrive as parameters and the answer leaves as a return value. The function is pure, so any test can verify it without capturing screen output or setting globals."
      }
    ],
    "guided": [
      {
        "prompt": "Write a pure function is_eligible(units_done, cgpa_points) returning True when units_done >= 30 and cgpa_points >= 250. Print results for (32, 260) and (20, 300).",
        "hints": [
          "Take both values as parameters; do not call input().",
          "Return the boolean expression directly.",
          "Print only outside the function."
        ],
        "solution": "def is_eligible(units_done, cgpa_points):\n    return units_done >= 30 and cgpa_points >= 250\n\nprint(is_eligible(32, 260))\nprint(is_eligible(20, 300))",
        "explanation": "The rule is a pure function of two numbers, so tests can cover boundary values like exactly 30 units without simulating a user at a keyboard."
      }
    ],
    "misconceptions": [
      "Organisation is about folder aesthetics. It determines whether code can be tested and changed safely.",
      "Pure functions are a theoretical nicety. They are the easiest code to verify and reuse.",
      "A README is written last if time remains. It records how to run and what is limited, essential handover information."
    ],
    "transfer": "Your shop stock program mixes barcode-style input, pricing rules and file saving in one function. Sketch the separated design: name the pure rule functions, the boundary functions, and the modules. Explain which parts you could test tonight without touching real stock files.",
    "recap": [
      "Keep input and output at the boundaries.",
      "Pure functions return values and change nothing else.",
      "Names should state responsibility plainly.",
      "A README covers running steps and limits. Next, larger assignments combine everything."
    ]
  },
  "prog2-10": {
    "prerequisites": [
      "Classes, modules and file processing",
      "Exception handling and validation",
      "Algorithm contracts and code organisation"
    ],
    "sections": [
      {
        "heading": "Scope first: what done means",
        "explanation": "A larger assignment, such as a library management program, fails most often by growing without limit: reservations, fines, notifications, reports, until nothing works completely. Scope is the agreed boundary of what the program will and will not do. Write it down before coding, listing features included, features excluded, and who uses it. A small program that fully works beats an ambitious one that crashes.",
        "code": "SCOPE = {\n    \"included\": [\"add book\", \"borrow book\", \"return book\", \"list overdue\"],\n    \"excluded\": [\"online payments\", \"email reminders\"],\n}\nprint(len(SCOPE[\"included\"]), \"features in scope\")",
        "output": "4 features in scope",
        "checkpoint": "Why record excluded features?"
      },
      {
        "heading": "Build an end-to-end slice early",
        "explanation": "An end-to-end slice is the thinnest version that runs from input to output through every layer: menu, rules, storage. For the library, adding one book, saving it, restarting, and listing it proves the whole skeleton works. Build that slice first, then widen feature by feature. This order exposes integration problems, such as file formats or module boundaries, while the program is still small. Building all rules first and connecting storage last risks discovering at the deadline that the pieces never fitted together.",
        "code": "books = []\n\ndef add_book(title, copies):\n    books.append({\"title\": title, \"copies\": copies})\n    return len(books)\n\nprint(add_book(\"Data Structures\", 3))\nprint(books[0][\"title\"])",
        "output": "1\nData Structures"
      },
      {
        "heading": "Model, validation, persistence, errors",
        "explanation": "Structure the system in layers you already know. The model holds classes such as Book and Member with invariants, like copies never negative. Validation checks every entry point: titles non-empty, member IDs unique, borrowing only when copies remain. Persistence saves to JSON through a storage module, writing safely so a crash cannot erase the catalogue. Error handling catches expected failures, missing files and bad input, with messages naming the record involved. Each layer has one job, so a fault can be located and fixed without rewriting the whole.",
        "code": "class Book:\n    def __init__(self, title, copies):\n        if copies < 0:\n            raise ValueError(\"copies cannot be negative\")\n        self.title = title\n        self.copies = copies\n\n    def borrow(self):\n        if self.copies == 0:\n            return False\n        self.copies -= 1\n        return True\n\nbook = Book(\"Algorithms\", 1)\nprint(book.borrow(), book.borrow())",
        "output": "True False"
      },
      {
        "heading": "Tests and honest limitations",
        "explanation": "Evidence of completion is not a screenshot of the menu. It is tests exercising the rules, including boundaries and failures, plus a demonstration that data survives restart. Write small automated checks for borrowing the last copy, returning, duplicate IDs and corrupt files. Finally, state limitations honestly in the README: single user, no password protection, dates checked only at startup, whatever is true. Honest limits show engineering judgement."
      }
    ],
    "workedExamples": [
      {
        "title": "Planning the library application",
        "prompt": "Turn the library idea into a buildable plan with layers and a first slice.",
        "reasoning": [
          "Scope: add, borrow, return and list books; no payments or reminders.",
          "Model: Book and Member classes guarding copies and unique IDs.",
          "Storage: one JSON file through a storage module with safe saving.",
          "First slice: add a book, save, restart, list it. Then borrowing rules and tests."
        ],
        "solution": "class Library:\n    def __init__(self):\n        self.books = {}\n\n    def add(self, isbn, title, copies):\n        if isbn in self.books:\n            return \"duplicate ISBN\"\n        self.books[isbn] = {\"title\": title, \"copies\": copies}\n        return \"added\"\n\nlib = Library()\nprint(lib.add(\"978-1\", \"Algorithms\", 2))\nprint(lib.add(\"978-1\", \"Algorithms\", 1))",
        "result": "added\nduplicate ISBN",
        "whyItWorks": "Layers stay separate, the ISBN key enforces uniqueness, and each slice is testable."
      },
      {
        "title": "Spot and fix: borrowing below zero",
        "prompt": "The library lets members borrow books with no copies left. Find the missing guard and fix it.",
        "reasoning": [
          "Buggy borrow() subtracts one copy unconditionally.",
          "Copies go negative, breaking the invariant the model promised.",
          "Reports then show impossible stock and nobody trusts the system.",
          "Check availability first and refuse clearly when no copies remain."
        ],
        "solution": "def borrow(copies):\n    if copies <= 0:\n        return copies, \"none available\"\n    return copies - 1, \"borrowed\"\n\nprint(borrow(1))\nprint(borrow(0))",
        "result": "(0, 'borrowed')\n(0, 'none available')",
        "whyItWorks": "The guard preserves the invariant that copies never fall below zero and gives the caller a clear outcome to display. Validation inside the model protects every path, not just the menu."
      }
    ],
    "guided": [
      {
        "prompt": "Write a Member class with member_id and borrowed count starting at 0, plus can_borrow(limit=3) returning True while borrowed is below the limit. Test a member who has borrowed 3.",
        "hints": [
          "Store member_id and borrowed in __init__.",
          "can_borrow compares borrowed with the limit.",
          "Use a default limit but allow callers to override it."
        ],
        "solution": "class Member:\n    def __init__(self, member_id):\n        self.member_id = member_id\n        self.borrowed = 0\n\n    def can_borrow(self, limit=3):\n        return self.borrowed < limit\n\nmember = Member(\"M001\")\nmember.borrowed = 3\nprint(member.can_borrow())\nprint(member.can_borrow(limit=5))",
        "explanation": "The borrowing rule lives with the member data and takes the limit as a parameter with a sensible default, so policy changes do not require editing the class."
      }
    ],
    "misconceptions": [
      "More features mean a better assignment. A complete, tested small scope beats a broken large one.",
      "Testing means running the menu once. Boundary and failure cases are where systems break.",
      "Limitations should be hidden from markers. Honest limits demonstrate judgement and protect users."
    ],
    "transfer": "Choose a hostel, shop or transport system and write its one-page plan: scope in and out, the first end-to-end slice, model classes with invariants, persistence choice, expected errors, and the tests that would convince a sceptical lecturer it genuinely works.",
    "recap": [
      "Fix scope in writing first.",
      "Deliver an end-to-end slice, then widen.",
      "Separate model, validation, persistence and errors.",
      "Passing tests, restart-proof data and honest limits are strongest evidence. Next, Data Structures for larger projects."
    ]
  },
  "algorithms-1": {
    "prerequisites": [
      "Variables, loops and functions in Python",
      "Lists and indexing",
      "Writing a short program from a word problem"
    ],
    "sections": [
      {
        "heading": "Start with a problem worth pinning down",
        "explanation": "A department secretary asks for the best score on a result sheet. What if the sheet is empty, two students tie, or a score was entered as text? Algorithm design turns a vague request into a precise, finite procedure: fixed steps that always end and produce a stated result for every allowed input."
      },
      {
        "heading": "Write the contract before the steps",
        "explanation": "A contract states what the caller provides and what the algorithm promises. A precondition must hold before it runs, such as a non-empty list of numbers. A postcondition must hold afterwards, such as the result being in the list with nothing larger. Break the precondition and the promise no longer applies.",
        "code": "def best_score(scores):\n    # Precondition: scores is a non-empty list of numbers.\n    best = scores[0]\n    for score in scores[1:]:\n        if score > best:\n            best = score\n    return best\n\nprint(best_score([58, 71, 71, 43]))",
        "output": "71"
      },
      {
        "heading": "Decide the awkward cases on purpose",
        "explanation": "Name awkward cases instead of discovering them during marking: empty input, one item, duplicates, negatives, very large input. Each needs a decision. An empty fare list can honestly total zero, meaning no trips. An empty score list has no best score, so raising an error beats returning zero, which looks real.",
        "code": "def total_fare(fares):\n    total = 0\n    for fare in fares:\n        total += fare\n    return total\n\nprint(total_fare([]))\nprint(total_fare([300, 450, 300]))",
        "output": "0\n1050"
      },
      {
        "heading": "Check the design against the contract",
        "explanation": "Test the design on paper with the smallest allowed input, a typical input and boundary cases. Does it finish? Does the result meet the postcondition? Does it avoid changing data it should leave alone, such as the original order of a registration list? Passing only the happy path makes a draft, not an algorithm.",
        "checkpoint": "Give one input that tests a boundary for counting passes at 50 marks."
      }
    ],
    "workedExamples": [
      {
        "title": "Designing a pass counter",
        "prompt": "Design an algorithm that counts how many exam scores reach the pass mark of 50.",
        "reasoning": [
          "The input is a list of numeric scores, and empty is allowed because a class may have no results yet.",
          "The output is one whole number between zero and the length of the list, counting each score of 50 or more once.",
          "Scan once, keep a running count, and add one only when the current score reaches 50."
        ],
        "solution": "def count_passes(scores):\n    count = 0\n    for score in scores:\n        if score >= 50:\n            count += 1\n    return count\n\nprint(count_passes([49, 50, 72, 50]))",
        "result": "The program prints 3, because 50, 72 and the second 50 all reach the pass mark.",
        "whyItWorks": "Every score is examined exactly once, the count only grows for a genuine pass, and the loop ends after the last item, so the postcondition holds for empty lists too."
      },
      {
        "title": "Spot and fix: the imaginary maximum",
        "prompt": "A student finds the largest account balance change with best starting at 0. The changes are -500, -200 and -900 naira. What goes wrong?",
        "reasoning": [
          "No change is greater than zero, so best is never updated.",
          "The program returns 0, but 0 was never in the input, so the postcondition is broken.",
          "Starting at zero quietly assumed all values were positive, an assumption the contract never stated."
        ],
        "solution": "Start from the first real value instead, after checking the list is not empty: best = changes[0], then compare the rest. This returns -200 for the given data.",
        "result": "The fixed version returns -200, the largest value actually present.",
        "whyItWorks": "Initialising from real data keeps the answer inside the input. The same bug hides whenever scores, temperatures or balances can all fall below the starting guess."
      }
    ],
    "guided": [
      {
        "prompt": "Design and write average_fare(fares) for a list of transport fares. Decide what happens for an empty list and defend your choice in one sentence.",
        "hints": [
          "Write the precondition and postcondition first, including the empty case.",
          "You need both a total and a count, and division by zero must be impossible.",
          "Returning None for empty is one honest option; raising ValueError is another."
        ],
        "solution": "def average_fare(fares):\n    if not fares:\n        return None\n    return sum(fares) / len(fares)\n\nprint(average_fare([300, 450, 300]))\nprint(average_fare([]))",
        "explanation": "It prints 350.0 then None. None signals no trips yet instead of pretending the average fare was zero, and the guard runs before any division."
      }
    ],
    "misconceptions": [
      "An algorithm is just code. Code is one expression of it; the contract and steps exist before any language is chosen.",
      "Returning zero for empty input is always safe. Zero is a real value that can be mistaken for a genuine result.",
      "If it works on my test data, the design is finished. Boundaries, duplicates and invalid input are part of the design."
    ],
    "transfer": "Take any small task from your department, such as listing students who have not registered, and write its precondition, postcondition and three boundary cases before writing code.",
    "recap": [
      "An algorithm is a precise procedure that always finishes.",
      "A contract pairs a precondition with a postcondition.",
      "Empty, duplicate and negative cases need deliberate decisions.",
      "Next, pseudocode and tracing let you express and test a design before syntax gets in the way."
    ]
  },
  "algorithms-2": {
    "prerequisites": [
      "Algorithm contracts and postconditions",
      "Loops and conditionals",
      "Updating variables inside a loop"
    ],
    "sections": [
      {
        "heading": "Two correct looking answers, one hidden difference",
        "explanation": "Two students find the first unpaid registration fee: one returns its position, the other the student name, and both claim the question was clear. Pseudocode prevents this drift. It is a structured, language independent description using loops and decisions without Python punctuation. You met it earlier; now the goal is precision another person can trace exactly."
      },
      {
        "heading": "A small vocabulary, used consistently",
        "explanation": "Keep the vocabulary tiny: SET for assignment, IF and ELSE for decisions, FOR EACH and WHILE for repetition, RETURN for the answer. Indentation shows what sits inside a loop. Write SET count TO 0, not count equals 0, because assignment replaces a value while equality tests one. That distinction prevents many tracing errors.",
        "code": "scores = [44, 67, 50]\ncount = 0\nfor score in scores:\n    if score >= 50:\n        count = count + 1\nprint(count)",
        "output": "2"
      },
      {
        "heading": "Tracing means tracking state, not reading lines",
        "explanation": "A trace records state, the current value of each important variable, after every step. Build a table with one row per loop pass: item examined, variables before, decision, variables after. If a value surprises you, the bug is in that row or earlier. Tracing three items carefully beats staring at three hundred lines.",
        "code": "total = 0\nfor fare in [300, 450, 300]:\n    total = total + fare\n    print(fare, total)",
        "output": "300 300\n450 750\n300 1050"
      },
      {
        "heading": "Translate, then trace the translation",
        "explanation": "Translation to Python should change notation, not logic. Each pseudocode block becomes one Python block at the same indentation, with the same variable names. Then run the same trace table on the Python code. Differing rows reveal translation changes, often range stopping one early or greater than replacing at least.",
        "checkpoint": "Which symbol in Python matches pseudocode AT LEAST 50?"
      }
    ],
    "workedExamples": [
      {
        "title": "Tracing a pass counter by hand",
        "prompt": "Trace count_passes on scores 49, 50, 72 where the pass mark is 50.",
        "reasoning": [
          "Start with count at 0 before any score is examined.",
          "Score 49 fails the test, so count stays 0. Score 50 passes because the test is at least 50, so count becomes 1.",
          "Score 72 passes, so count becomes 2, and the loop ends because no scores remain."
        ],
        "solution": "SET count TO 0\nFOR EACH score IN scores\n    IF score >= 50 THEN\n        SET count TO count + 1\nRETURN count",
        "result": "The returned count is 2.",
        "whyItWorks": "The trace checks the boundary value 50 explicitly, which is exactly where pass and fail logic usually breaks. Each row shows one decision, so an error would be visible immediately."
      },
      {
        "title": "Spot and fix: the last student is never checked",
        "prompt": "A loop meant to check every registration uses range(len(names) - 1). The final student, who has not paid, is reported as paid. Why?",
        "reasoning": [
          "For five names, range(4) produces indexes 0 to 3, so index 4 is never visited.",
          "The code looks careful because len appears in it, but subtracting one shrinks the range below the list size.",
          "A trace with three names exposes it at once: only indexes 0 and 1 appear."
        ],
        "solution": "Use range(len(names)) when you need indexes, or FOR EACH name IN names when you do not. Both visit every item exactly once.",
        "result": "With three names the fixed loop visits indexes 0, 1 and 2.",
        "whyItWorks": "range stops before its end value, so the end value must be the length itself. Tracing the smallest list turns this invisible off by one error into an obvious missing row."
      }
    ],
    "guided": [
      {
        "prompt": "Write pseudocode, then Python, to return the first score below 40 in a list, or None if there is none. Trace it on 55, 39, 80.",
        "hints": [
          "RETURN inside the loop exits immediately, which is what first means here.",
          "The None case only happens after the whole list has been checked.",
          "In the trace, 55 is skipped, 39 triggers the return, and 80 is never examined."
        ],
        "solution": "def first_below_40(scores):\n    for score in scores:\n        if score < 40:\n            return score\n    return None\n\nprint(first_below_40([55, 39, 80]))\nprint(first_below_40([55, 80]))",
        "explanation": "It prints 39 then None. Returning early is correct because later scores cannot change which score was first."
      }
    ],
    "misconceptions": [
      "Pseudocode is just comments. It must be precise enough to trace, with exact conditions and update order.",
      "Tracing means running the program. Running shows the final answer; tracing shows where the state first went wrong.",
      "Assignment and equality are interchangeable in notes. One changes a value, the other asks a question."
    ],
    "transfer": "Take a loop from your own recent code, write its pseudocode, and trace it on the smallest input that still exercises the loop twice.",
    "recap": [
      "Pseudocode fixes logic before syntax choices appear.",
      "Assignment replaces a value; equality tests one.",
      "A trace table records state after every step.",
      "Next, correctness and invariants turn tracing into a proof that the result is right."
    ]
  },
  "algorithms-3": {
    "prerequisites": [
      "Pseudocode and tracing",
      "Preconditions and postconditions",
      "Loops over a list"
    ],
    "sections": [
      {
        "heading": "It worked twice is not a reason to trust it",
        "explanation": "A program removing duplicate names from a registration list works on two handout examples. Trust it with five hundred names before an exam? Correctness means returning the intended result for every input the precondition allows, not just examples tried. Testing samples a few cases; reasoning with invariants, claims that stay true through a loop, covers all of them, including cases nobody tested."
      },
      {
        "heading": "Invariants: the claim that stays true",
        "explanation": "An invariant is a statement that stays true at a chosen point on every loop pass. For a running fare total: total equals the sum of fares processed so far. Before the loop nothing is processed and total is 0. Each pass adds exactly the next fare. At the end, all fares are processed, so the invariant becomes the postcondition.",
        "code": "fares = [300, 450, 300]\ntotal = 0\nfor fare in fares:\n    total += fare\n    print(total)\nprint('final', total)",
        "output": "300\n750\n1050\nfinal 1050"
      },
      {
        "heading": "Three checks: start, step, finish",
        "explanation": "Check three things. Initialisation: the invariant holds before the first pass. Maintenance: if it holds before a pass, the body keeps it true. Termination: the loop ends, and invariant plus exit condition give the postcondition. Termination needs a quantity that strictly decreases, such as items remaining, and cannot fall below zero.",
        "code": "scores = [58, 71, 43]\nbest = scores[0]\nfor score in scores[1:]:\n    if score > best:\n        best = score\n    print('best so far', best)",
        "output": "best so far 71\nbest so far 71"
      },
      {
        "heading": "Invariants expose weak designs early",
        "explanation": "Writing the invariant before the loop body exposes missing variables and bad starting values. If the claim is best is the largest score seen so far, starting best at 0 breaks initialisation when all scores are negative. If an average needs count and total, the invariant says update both together or neither.",
        "checkpoint": "What invariant would an average calculation need to maintain?"
      }
    ],
    "workedExamples": [
      {
        "title": "Proving a summing loop",
        "prompt": "Show that summing a list of market prices with a running total returns the correct sum.",
        "reasoning": [
          "Invariant: after processing some prices, total equals the sum of exactly those prices.",
          "Initially zero prices are processed and total is 0, so the invariant holds.",
          "Each pass adds the next unprocessed price once, so total becomes the sum of one more price. The list is finite, so the loop ends with every price processed."
        ],
        "solution": "prices = [200, 350, 150]\ntotal = 0\nfor price in prices:\n    total = total + price\nprint(total)",
        "result": "It prints 700. At exit, total is the sum of all prices, which is the postcondition.",
        "whyItWorks": "The argument never depends on particular prices, only on the invariant surviving each pass, so it covers empty lists and long lists equally."
      },
      {
        "title": "Spot and fix: giving up after one comparison",
        "prompt": "A search returns False as soon as the first name does not match the target, so searching for the third name reports not found. Where does the reasoning break?",
        "reasoning": [
          "After one non match, the honest claim is only that the target is not the first item.",
          "Returning False claims the target is nowhere in the list, which the invariant does not support yet.",
          "The not found answer is only justified after every item has been checked."
        ],
        "solution": "Continue the loop on a non match, return True on a match, and return False only after the loop finishes. The invariant is: the target is not among the items checked so far.",
        "result": "Searching for the third name now checks items one and two, then finds it and returns True.",
        "whyItWorks": "Each return point must be backed by what has actually been established. Early exit is fine for success, but failure needs the whole list examined."
      }
    ],
    "guided": [
      {
        "prompt": "State an invariant for counting scores of at least 50, then write the loop and show the three checks in one sentence each.",
        "hints": [
          "Mention both how many scores are processed and what count represents.",
          "Initialisation uses count 0 with nothing processed.",
          "Maintenance splits into two cases: the score passes, or it does not."
        ],
        "solution": "def count_passes(scores):\n    count = 0\n    for score in scores:\n        if score >= 50:\n            count += 1\n    return count\n\nprint(count_passes([49, 50, 72]))",
        "explanation": "Invariant: count is the number of passes among processed scores. It holds at the start, each pass updates count exactly when the new score passes, and at the end all scores are processed. It prints 2."
      }
    ],
    "misconceptions": [
      "An invariant means a variable never changes. The statement stays true while the values inside it change.",
      "Correctness is the same as passing tests. Tests check examples; invariants argue about every allowed input.",
      "If the loop body is right, termination takes care of itself. A loop can maintain its invariant forever without finishing."
    ],
    "transfer": "Pick a loop that filters a list, such as keeping only paid registrations, and write its invariant before looking at the code again.",
    "recap": [
      "Correctness covers every input the precondition allows.",
      "An invariant holds before, during and after each loop pass.",
      "Check initialisation, maintenance and termination separately.",
      "Next, linear and binary searching show invariants and preconditions deciding between two methods."
    ]
  },
  "algorithms-4": {
    "prerequisites": [
      "Loop invariants",
      "Sorted lists and indexes",
      "Comparing values with less than and greater than"
    ],
    "sections": [
      {
        "heading": "Finding one name among five hundred",
        "explanation": "You met searching in Problem Solving; now ask when each method is valid and what it costs. A registration list arrives in sign up order, while matriculation numbers can be kept sorted. That sorted order is extra information a good algorithm can exploit, provided it is really there and stays there."
      },
      {
        "heading": "Linear search: no assumptions, steady cost",
        "explanation": "Linear search checks items one by one until it finds the target or runs out. It assumes no ordering, and its invariant is that the target is not among items already checked. Worst case it examines everything: an absent number among 100 costs 100 comparisons. For unsorted data, or one search only, it is often right.",
        "code": "def linear_count(items, target):\n    comparisons = 0\n    for item in items:\n        comparisons += 1\n        if item == target:\n            return comparisons\n    return comparisons\n\nnumbers = list(range(0, 200, 2))\nprint(linear_count(numbers, 198))\nprint(linear_count(numbers, 199))",
        "output": "100\n100"
      },
      {
        "heading": "Binary search: halve the remaining range",
        "explanation": "Binary search needs sorted order and random access, meaning any position is reachable directly by index, as in a Python list. Compare the target with the middle item and discard half the range. Invariant: if present, the target lies between low and high inclusive. On 100 numbers, worst case falls from 100 comparisons to 7.",
        "code": "def binary_count(items, target):\n    low, high, comparisons = 0, len(items) - 1, 0\n    while low <= high:\n        middle = (low + high) // 2\n        comparisons += 1\n        if items[middle] == target:\n            return comparisons\n        if items[middle] < target:\n            low = middle + 1\n        else:\n            high = middle - 1\n    return comparisons\n\nnumbers = list(range(0, 200, 2))\nprint(binary_count(numbers, 198))\nprint(binary_count(numbers, 199))",
        "output": "7\n7"
      },
      {
        "heading": "Duplicates, absence and insertion points",
        "explanation": "With duplicate scores, binary search returns some match, not necessarily the first, unless you keep searching left after matching. If the target is absent, final low is its insertion point for keeping order, useful when adding a registration number. Decide which behaviour your contract promises before choosing the loop shape.",
        "checkpoint": "Why might returning any match be wrong for duplicate names?"
      }
    ],
    "workedExamples": [
      {
        "title": "Choosing a search for matriculation numbers",
        "prompt": "A sorted list holds 100 matriculation numbers and you must check whether one number is present. Compare the methods.",
        "reasoning": [
          "The list is sorted and stored in a Python list, so both preconditions for binary search hold.",
          "Linear search may need 100 comparisons in the worst case, when the number is last or absent.",
          "Binary search halves the range each step, needing at most 7 comparisons for 100 items, since 2 to the power 7 is 128."
        ],
        "solution": "Use binary search and report found or not found. Keep the invariant that the target, if present, lies within the current low to high range.",
        "result": "Worst case comparisons fall from 100 to 7.",
        "whyItWorks": "Sorted order lets one comparison eliminate half the candidates. The saving comes from information in the data, not faster hardware."
      },
      {
        "title": "Spot and fix: binary search on unsorted prices",
        "prompt": "Market prices are stored as 70, 10, 90, 30, 50 and binary search for 30 reports not found, although 30 is present. Explain and fix.",
        "reasoning": [
          "The middle item is 90, which is greater than 30, so the algorithm discards the right half, including the real 30.",
          "That discard is only safe when everything right of the middle is at least 90, which unsorted data does not guarantee.",
          "The precondition was broken, so the postcondition promise never applied."
        ],
        "solution": "Either sort the prices first and then use binary search, or keep the original order and use linear search. Sorting for a single search usually costs more than it saves.",
        "result": "Linear search finds 30 at index 3 after 4 comparisons.",
        "whyItWorks": "Binary search is not a faster linear search; it is a different contract. Checking the precondition is part of using it."
      }
    ],
    "guided": [
      {
        "prompt": "Write binary_search(items, target) returning an index or -1. Test a present value, an absent value and an empty list.",
        "hints": [
          "Start low at 0, high at len(items) minus 1.",
          "Loop while low is at most high.",
          "Move low or high past middle each time."
        ],
        "solution": "def binary_search(items, target):\n    lo, hi = 0, len(items) - 1\n    while lo <= hi:\n        mid = (lo + hi) // 2\n        if items[mid] == target:\n            return mid\n        if items[mid] < target:\n            lo = mid + 1\n        else:\n            hi = mid - 1\n    return -1\n\nprint(binary_search([10, 20, 30, 40], 30))\nprint(binary_search([10, 20, 30, 40], 25))\nprint(binary_search([], 25))",
        "explanation": "It prints 2, -1, -1. The empty list never enters the loop because lo 0 exceeds hi -1."
      }
    ],
    "misconceptions": [
      "Binary search is always better. On unsorted data it is wrong, and sorting for one search can cost more than scanning.",
      "Binary search works on any collection. It needs sorted order and index access, so a linked list defeats it.",
      "Not found means absent. That follows only when the precondition held and the invariant was maintained."
    ],
    "transfer": "Check a list you search often, such as course codes: is it sorted, how often do you search, and which method follows?",
    "recap": [
      "Linear search assumes nothing and may check every item.",
      "Binary search needs sorted order and random access.",
      "Halving cuts 100 worst case comparisons to 7.",
      "Next, sorting and stability examine how sorted order is produced and what happens to equal items."
    ]
  },
  "algorithms-5": {
    "prerequisites": [
      "Lists of records such as name and score pairs",
      "Nested loops",
      "Binary search and sorted order"
    ],
    "sections": [
      {
        "heading": "Sorting by score without scrambling submission order",
        "explanation": "A lecturer sorts assignment scores to find students needing help. Several scored 50, and she wants them in submission order so earlier work is reviewed first. Sorting from Problem Solving reorders values; this lesson asks what happens to items that compare equal, and what elementary methods cost on nearly sorted data."
      },
      {
        "heading": "Stability is about equal keys",
        "explanation": "A sort is stable if items with equal keys keep their original relative order. The key is what you sort by, such as score; the name rides along. Stability lets you sort by name, then stably by score, giving alphabetical order inside each score. Python sorted is stable; your own sort is stable only if movement respects equal keys.",
        "code": "records = [('Ada', 50), ('Bola', 40), ('Chidi', 50)]\nby_score = sorted(records, key=lambda r: r[1])\nprint(by_score)",
        "output": "[('Bola', 40), ('Ada', 50), ('Chidi', 50)]"
      },
      {
        "heading": "Insertion sort and the cost of shifting",
        "explanation": "Insertion sort grows a sorted prefix, shifting larger items right to insert each next item. Invariant: the prefix is sorted and holds exactly the items taken so far. On 5, 2, 4, 1, 3 it makes 9 comparisons and 7 shifts. Sorted data needs 4 comparisons and no shifts; reversed data needs 10 and 10. Order matters, not just size.",
        "code": "def insertion_sort(items):\n    items = items[:]\n    shifts = 0\n    for i in range(1, len(items)):\n        key = items[i]\n        j = i - 1\n        while j >= 0 and items[j] > key:\n            items[j + 1] = items[j]\n            shifts += 1\n            j -= 1\n        items[j + 1] = key\n    return items, shifts\n\nprint(insertion_sort([5, 2, 4, 1, 3]))\nprint(insertion_sort([1, 2, 3, 4, 5]))",
        "output": "([1, 2, 3, 4, 5], 7)\n([1, 2, 3, 4, 5], 0)"
      },
      {
        "heading": "Selection, bubble and merge sort",
        "explanation": "Selection sort swaps the smallest remaining item into place; comparisons are fixed for a given size, 10 for five items, but distant swaps can disturb equal keys. Bubble sort swaps neighbouring out of order pairs and, with strict greater than, is stable. Merge sort splits the list in half, sorts each half, then merges by taking the smaller front item each time. That gives O(n log n) worst-case time and, taking the left item on ties, stability, but merging arrays needs O(n) auxiliary space. Elementary sorts suit small lists; merge sort suits large ones.",
        "checkpoint": "Which of the three benefits most from nearly sorted input, and why?"
      }
    ],
    "workedExamples": [
      {
        "title": "Counting insertion sort work",
        "prompt": "Trace insertion sort on 5, 2, 4, 1, 3 and count comparisons and shifts.",
        "reasoning": [
          "Inserting 2 shifts 5 once. Inserting 4 shifts 5 once, stopping at 2.",
          "Inserting 1 shifts 5, 4, 2. Inserting 3 shifts 5, 4.",
          "Shifts total 1 + 1 + 3 + 2 = 7; comparisons total 9 including each stopping comparison."
        ],
        "solution": "The sorted prefix grows as 5, then 2 5, then 2 4 5, then 1 2 4 5, and finally 1 2 3 4 5.",
        "result": "The result is 1, 2, 3, 4, 5 after 9 comparisons and 7 shifts.",
        "whyItWorks": "Each shift moves an item past one larger item, so shifts equal inverted pairs in the original list. Nearly sorted data has few inversions, hence insertion sort is fast there."
      },
      {
        "title": "Spot and fix: selection sort breaks a tie",
        "prompt": "Records with scores 2 for Ada, 2 for Bola and 1 for Chidi are selection sorted by score. Ada and Bola swap order. Why, and what fixes it?",
        "reasoning": [
          "Selection sort finds the minimum, Chidi with 1, and swaps it with the first item, Ada.",
          "Ada lands after Bola, so the two equal scores are now in reverse submission order.",
          "The long distance swap jumped Ada over an equal key, which is exactly what stability forbids."
        ],
        "solution": "Use a stable method such as insertion sort with a strict greater than test, or Python sorted with a key. The result keeps Ada before Bola.",
        "result": "Stable sorting gives Chidi 1, Ada 2, Bola 2.",
        "whyItWorks": "Stability is about how equal keys move, not final values. Equal scores look identical as plain numbers, so test with records."
      }
    ],
    "guided": [
      {
        "prompt": "Write a stable insertion sort for name and score records, by score only. Test where two scores tie.",
        "hints": [
          "Shift only on strict greater than, so equal scores never cross.",
          "Move whole records; only the score decides.",
          "Confirm Ada 50 stays before Chidi 50."
        ],
        "solution": "def stable_sort(records):\n    records = records[:]\n    for i in range(1, len(records)):\n        key = records[i]\n        j = i - 1\n        while j >= 0 and records[j][1] > key[1]:\n            records[j + 1] = records[j]\n            j -= 1\n        records[j + 1] = key\n    return records\n\nprint(stable_sort([('Ada', 50), ('Bola', 40), ('Chidi', 50)]))",
        "explanation": "It prints Bola 40, Ada 50, Chidi 50. Shifting stops at an equal score, so Ada never moves behind Chidi."
      }
    ],
    "misconceptions": [
      "Stable means reliable or crash free. It means equal keys keep their original order.",
      "Sorting plain numbers proves a sort correct. Tie behaviour shows only when records carry extra data.",
      "Elementary sorts always cost the same. Insertion sort is fast nearly sorted, slow reversed."
    ],
    "transfer": "Sort a class list by surname, then stably by level. Predict the order within each level before running it.",
    "recap": [
      "Stability preserves equal key order.",
      "Insertion shifts equal inverted pairs.",
      "Selection swaps can disturb ties; insertion and bubble can be stable.",
      "Next, recursion and base cases revisit a familiar tool through the call stack."
    ]
  },
  "algorithms-6": {
    "prerequisites": [
      "Functions and return values from Programming II",
      "Base cases met in earlier recursion work",
      "Lists and slicing"
    ],
    "sections": [
      {
        "heading": "Counting files in folders inside folders",
        "explanation": "You wrote recursion in Programming II; now go under the surface. Counting files in folders inside folders is naturally recursive: files here, plus counts from each subfolder. The same shape appears in expressions and binary search. Whether recursion helps depends on the base case, progress toward it, and how many calls pile up."
      },
      {
        "heading": "Each call gets its own frame",
        "explanation": "When a function calls itself, the current call pauses and a new frame goes on the call stack, holding its own variables and resume point. A recurrence describes a problem through smaller instances, such as factorial of n equals n times factorial of n minus 1. Tracing recursion means tracking frames, since paused calls wait with different values.",
        "code": "def factorial(n, depth=0):\n    print('  ' * depth + f'factorial({n})')\n    if n == 0:\n        return 1\n    return n * factorial(n - 1, depth + 1)\n\nprint(factorial(4))",
        "output": "factorial(4)\n  factorial(3)\n    factorial(2)\n      factorial(1)\n        factorial(0)\n24"
      },
      {
        "heading": "Base case plus progress, both required",
        "explanation": "A correct recursive function needs a base case answered directly and a step moving strictly closer to it. Missing either piles up calls until RecursionError. The step must shrink the measure the base case tests: counting down by one reaches zero; calling with n unchanged never does. Comment the shrinking measure when it is not obvious.",
        "code": "def countdown(n):\n    if n == 0:\n        print('done')\n        return\n    print(n)\n    countdown(n - 1)\n\ncountdown(3)",
        "output": "3\n2\n1\ndone"
      },
      {
        "heading": "Repeated work can explode quietly",
        "explanation": "Naive Fibonacci recomputes values repeatedly: fib(10) makes 177 calls because subproblems overlap. Memoisation, remembering results in a dictionary, computes each distinct value once. Depth also costs stack space, so recursive scanning of 100000 items fails where a loop succeeds. Use recursion when problems branch or nest, not by habit.",
        "code": "calls = 0\ndef fib(n):\n    global calls\n    calls += 1\n    if n < 2:\n        return n\n    return fib(n - 1) + fib(n - 2)\n\nprint(fib(10), calls)",
        "output": "55 177",
        "checkpoint": "Why does memoisation help Fibonacci but not factorial?"
      }
    ],
    "workedExamples": [
      {
        "title": "Summing fares recursively",
        "prompt": "Write a recursive sum for a list of transport fares and trace it on 300, 450, 300.",
        "reasoning": [
          "The base case is an empty list, whose sum is 0.",
          "Otherwise the answer is the first fare plus the sum of the rest, which is a smaller list each time.",
          "Calls pause holding 300, then 450, then 300, until the empty list returns 0 and the additions unwind."
        ],
        "solution": "def total(fares):\n    if not fares:\n        return 0\n    return fares[0] + total(fares[1:])\n\nprint(total([300, 450, 300]))",
        "result": "It prints 1050.",
        "whyItWorks": "Each call reduces the list by one item, so the base case is reached, and each frame adds exactly its own fare once. Note that slicing copies the rest of the list, a cost the space lesson revisits."
      },
      {
        "title": "Spot and fix: recursion that never lands",
        "prompt": "A student writes power(base, exp) returning base times power(base, exp - 1), with no base case, and Python raises RecursionError. Fix it.",
        "reasoning": [
          "Every call creates another call with a smaller exponent, but nothing ever stops the chain.",
          "The exponent passes 0 and keeps decreasing, so even a check for exp equals 0 added later must be reached exactly.",
          "Frames accumulate until the stack limit stops the program, which is a crash, not an answer."
        ],
        "solution": "Add the base case first: if exp == 0, return 1. Then the recursive step multiplies by base and reduces exp by one, landing on the base case.",
        "result": "power(2, 5) now returns 32 after six calls including the base case.",
        "whyItWorks": "The base case is not decoration; it is the only place a value originates. Without it, the recurrence describes the answer but never produces one."
      }
    ],
    "guided": [
      {
        "prompt": "Write recursive binary search returning an index or -1, with low and high parameters. State the base cases before coding.",
        "hints": [
          "Two base cases: low greater than high means absent; middle matching means found.",
          "The recursive call keeps only the half that could contain the target.",
          "Each call shrinks the range, so a base case is always reached."
        ],
        "solution": "def search(items, target, low, high):\n    if low > high:\n        return -1\n    middle = (low + high) // 2\n    if items[middle] == target:\n        return middle\n    if items[middle] < target:\n        return search(items, target, middle + 1, high)\n    return search(items, target, low, middle - 1)\n\nprint(search([10, 20, 30, 40], 30, 0, 3))\nprint(search([10, 20, 30, 40], 25, 0, 3))",
        "explanation": "It prints 2 then -1. Depth stays small because the range halves, unlike a recursive linear scan whose depth equals the list length."
      }
    ],
    "misconceptions": [
      "Recursion is faster than loops. It is a way to structure nested problems; each call adds frame overhead.",
      "A base case anywhere in the function is enough. Calls must actually reach it, so the step must shrink the right measure.",
      "Python optimises tail calls away. It does not, so deep recursion still exhausts the stack."
    ],
    "transfer": "Find a nested structure you use, such as course prerequisites or folders, and write its recurrence and base case in words.",
    "recap": [
      "Each recursive call pauses in its own stack frame.",
      "A recurrence needs a base case and strict progress toward it.",
      "Overlapping subproblems, as in Fibonacci, need memoisation.",
      "Next, time complexity measures how the work in these algorithms grows with input size."
    ]
  },
  "algorithms-7": {
    "prerequisites": [
      "Counting comparisons in search and sorting",
      "Loops and nested loops",
      "Recurrence and call counts"
    ],
    "sections": [
      {
        "heading": "Fast on ten names, unusable on ten thousand",
        "explanation": "A duplicate check comparing every pair of registration names feels instant for ten students and crawls for a faculty list, although the code never changed. Time complexity describes how operation count grows as input size grows, so you can predict the crawl. It concerns growth, not one laptop on one afternoon."
      },
      {
        "heading": "Asymptotic growth and Big O",
        "explanation": "Asymptotic means behaviour as input grows large, ignoring small sizes and constant factors. Big O gives an upper bound on growth: O(n squared) means operations grow at most in proportion to n squared for large n, up to a constant multiplier. It is not seconds, and larger Big O can win on tiny inputs.",
        "code": "for n in [5, 10, 100, 1000]:\n    print(n, n * (n - 1) // 2)",
        "output": "5 10\n10 45\n100 4950\n1000 499500"
      },
      {
        "heading": "Counting operations in loops",
        "explanation": "Count how often inner work runs. One pass over n items is O(n). A loop inside a loop is O(n squared). Halving a range, as in binary search, is O(log n). Sequential blocks add, so O(n) then O(n) stays O(n); nested blocks multiply. Keep only the fastest growing term, which dominates for large n.",
        "code": "def pair_count(n):\n    count = 0\n    for i in range(n):\n        for j in range(i + 1, n):\n            count += 1\n    return count\n\nprint(pair_count(5))\nprint(pair_count(10))",
        "output": "10\n45"
      },
      {
        "heading": "Best, worst and average are different claims",
        "explanation": "One algorithm can have several complexities. Linear search is O(1) if the target is first, O(n) if last or absent. Insertion sort is O(n) sorted, O(n squared) reversed. State which case you mean: worst case is a guarantee, best case a hope, average case needs an assumption about input distribution.",
        "checkpoint": "Give the best and worst case for insertion sort with reasons."
      }
    ],
    "workedExamples": [
      {
        "title": "Pricing a pairwise duplicate check",
        "prompt": "A duplicate check compares every pair of names once. How many comparisons for 100 and for 1000 names?",
        "reasoning": [
          "Each pair is compared once, and the number of pairs from n items is n times n minus 1, divided by 2.",
          "For 100 names that is 100 times 99 divided by 2, which is 4950 comparisons.",
          "For 1000 names it is 1000 times 999 divided by 2, which is 499500, about a hundred times more for ten times the input."
        ],
        "solution": "Comparisons grow as n squared over 2, so the algorithm is O(n squared). A set based check would be O(n) on average.",
        "result": "100 names need 4950 comparisons; 1000 names need 499500.",
        "whyItWorks": "The formula shows why quadratic algorithms collapse at scale: multiplying input by ten multiplies work by roughly a hundred, whatever the machine."
      },
      {
        "title": "Spot and fix: Big O read as seconds",
        "prompt": "A student says an O(n) program on 100 items takes 100 seconds, and an O(n squared) one takes 10000 seconds. What is wrong?",
        "reasoning": [
          "Big O hides constant factors, so O(n) might mean 3n operations or n over 2, not n seconds.",
          "Operations are not seconds; a simple comparison and a database query differ enormously in real time.",
          "The notation only promises an upper bound on growth shape for large n, not an exact count for n equals 100."
        ],
        "solution": "Say instead: doubling the input roughly doubles the work for the linear program and roughly quadruples it for the quadratic one. Measure seconds separately on real data.",
        "result": "The corrected claim predicts growth without inventing a stopwatch reading.",
        "whyItWorks": "Confusing growth with time leads to bad choices on small inputs, where a simple quadratic method with tiny constants can beat a complex linear one."
      }
    ],
    "guided": [
      {
        "prompt": "Analyse this pattern in words: one pass over n scores, then a binary search in a sorted list of n numbers. Give the overall Big O and justify dropping a term.",
        "hints": [
          "Cost each block separately first.",
          "Sequential blocks add, nested blocks multiply.",
          "Keep only the fastest growing term."
        ],
        "solution": "The pass costs O(n). Binary search halves the range, costing O(log n). Sequential blocks add: O(n + log n), which simplifies to O(n) because n dominates log n for large n.",
        "explanation": "Dropping log n is not ignoring the search; it is recognising that the linear pass determines growth as n increases."
      }
    ],
    "misconceptions": [
      "O(n) means n seconds or n operations exactly. It bounds growth up to a constant factor.",
      "A better Big O is always faster. On small inputs, constants and simplicity can reverse the ranking.",
      "Average case is the middle of best and worst. It depends on the distribution of real inputs."
    ],
    "transfer": "Take a program you wrote with nested loops and predict its operation count at double the current input size, then verify by counting.",
    "recap": [
      "Time complexity describes growth of operations with input size.",
      "Big O is an upper bound on growth, not clock time.",
      "Nested loops multiply; sequential blocks add.",
      "Next, space complexity applies the same growth thinking to memory instead of operations."
    ]
  },
  "algorithms-8": {
    "prerequisites": [
      "Time complexity and Big O",
      "Recursion and the call stack",
      "Lists, sets and dictionaries"
    ],
    "sections": [
      {
        "heading": "The program that ran out of memory, not time",
        "explanation": "A data bundle app loads a year of usage records and builds several full copies while sorting and filtering. It is not slow; it dies on a phone with little memory. Space complexity describes how memory grows with input size: does doubling records double extra memory, quadruple it, or leave it unchanged?"
      },
      {
        "heading": "Auxiliary space: the extra you ask for",
        "explanation": "Auxiliary space is extra working memory beyond the input and the output the algorithm must produce. Reversing in place uses O(1) auxiliary space, a few variables however long the list. Building a reversed copy uses O(n). Counting only the extra keeps comparisons fair, since every algorithm receives the same input.",
        "code": "def reversed_copy(items):\n    result = []\n    for item in items:\n        result.insert(0, item)\n    return result\n\nnames = ['Ada', 'Bola', 'Chidi']\nprint(reversed_copy(names))\nprint(names)",
        "output": "['Chidi', 'Bola', 'Ada']\n['Ada', 'Bola', 'Chidi']"
      },
      {
        "heading": "Where hidden memory lives",
        "explanation": "Extra memory hides. Each recursive call holds a stack frame, so depth n costs O(n) space with no list created. Slicing copies a list, so slicing at every recursion level copies repeatedly. A duplicate checking set grows with distinct items. Audit frames, copies and helper collections, not just named variables.",
        "code": "def has_duplicate(items):\n    seen = set()\n    for item in items:\n        if item in seen:\n            return True\n        seen.add(item)\n    return False\n\nprint(has_duplicate(['Ada', 'Bola', 'Ada']))\nprint(has_duplicate(['Ada', 'Bola']))",
        "output": "True\nFalse"
      },
      {
        "heading": "Time and space trade against each other",
        "explanation": "Memory often buys speed; saving memory often costs time. A set duplicate check is O(n) average time with O(n) space; pairwise comparison is O(1) auxiliary space but O(n squared) time. Memoised Fibonacci trades a table for avoiding exponential recomputation. State both complexities when presenting an algorithm.",
        "checkpoint": "When would you accept quadratic time to save memory?"
      }
    ],
    "workedExamples": [
      {
        "title": "Reversing a registration list in place",
        "prompt": "Reverse a list using two indexes moving toward the centre. Analyse time and auxiliary space.",
        "reasoning": [
          "Swap the items at the left and right indexes, then move both indexes inward.",
          "Each item moves at most once, so time is O(n).",
          "Only the two indexes and a temporary value are stored, so auxiliary space is O(1), but the original list is changed."
        ],
        "solution": "items = ['Ada', 'Bola', 'Chidi']\nleft, right = 0, len(items) - 1\nwhile left < right:\n    items[left], items[right] = items[right], items[left]\n    left += 1\n    right -= 1\nprint(items)",
        "result": "It prints ['Chidi', 'Bola', 'Ada'], reversed using constant extra memory.",
        "whyItWorks": "In place methods save memory but mutate the input. If the office still needs the original order, the copy you avoided was actually required, so the contract decides."
      },
      {
        "title": "Spot and fix: no list, so constant space",
        "prompt": "A student claims recursive factorial uses O(1) space because it creates no list. Correct the claim.",
        "reasoning": [
          "factorial(5) pauses four calls while the deepest call runs, and each paused call holds a frame.",
          "The number of live frames equals the depth, which grows with n.",
          "Memory held by the stack is real memory, even though no variable names it."
        ],
        "solution": "Recursive factorial uses O(n) auxiliary space for its stack. An iterative loop with one running product uses O(1) auxiliary space and the same O(n) time.",
        "result": "The corrected claim is O(n) space recursively, O(1) iteratively.",
        "whyItWorks": "Space analysis must count every structure that grows, including the call stack. This is also why deep recursion crashes where a loop survives."
      }
    ],
    "guided": [
      {
        "prompt": "Compare two duplicate checks on n names: pairwise comparison and a set based scan. Give time and auxiliary space for each and recommend one for 100000 names.",
        "hints": [
          "Pairwise compares about n squared over 2 pairs.",
          "The set stores each distinct name once.",
          "Compare which resource runs out first at 100000."
        ],
        "solution": "Pairwise: O(n squared) time, O(1) auxiliary space. Set scan: O(n) average time, O(n) space for distinct names. For 100000 names choose the set scan unless memory is extremely tight.",
        "explanation": "Quadratic comparisons at that size are about five billion, while storing 100000 names is modest. The trade favours spending memory."
      }
    ],
    "misconceptions": [
      "Space complexity counts the input list. Auxiliary space excludes input and required output, which is why in place methods score well.",
      "No new list means constant space. Stack frames, slices and helper sets all consume growing memory.",
      "Saving memory is always virtuous. Refusing O(n) space can force O(n squared) time that never finishes."
    ],
    "transfer": "Audit a program of yours for hidden copies: slices, sorted calls and helper collections. Estimate its auxiliary space growth.",
    "recap": [
      "Auxiliary space is extra memory beyond input and output.",
      "Stack frames and copies count toward space growth.",
      "Memory and time often trade against each other.",
      "Next, algorithm comparison combines correctness, time, space and input shape into one decision."
    ]
  },
  "algorithms-9": {
    "prerequisites": [
      "Time and space complexity",
      "Search and sorting methods",
      "Stability and equal keys"
    ],
    "sections": [
      {
        "heading": "The best algorithm depends on the input you actually have",
        "explanation": "A hostel list arrives nearly sorted because most students keep last semester rooms. A transport app searches one route list thousands of times daily. Big O tables alone ignore such facts. Input characteristics, meaning size, order, duplicates and repetition, often matter more than textbook ranking when choosing between algorithms."
      },
      {
        "heading": "Count the whole job, including preparation",
        "explanation": "Binary search is cheap per query, but sorting first is not free. One search among 1000 unsorted numbers costs linear search at most 1000 comparisons, while sorting costs roughly n log n comparisons before searching starts. A hundred searches on the same list reverse the verdict. Price preparation plus repeated use together.",
        "code": "def linear_worst(n, queries):\n    return n * queries\n\nprint('one query', linear_worst(1000, 1))\nprint('hundred queries', linear_worst(1000, 100))",
        "output": "one query 1000\nhundred queries 100000"
      },
      {
        "heading": "Measure honestly, or do not measure at all",
        "explanation": "Timing one run on ten items measures noise and luck. Measure realistic sizes, several shapes such as sorted, reversed and random, repeated runs, same machine. Counting operations, such as inversions predicting insertion sort shifts, often beats a stopwatch. Report the input shape beside any timing, or the number means nothing to the next reader.",
        "code": "def inversions(items):\n    return sum(1 for i in range(len(items))\n               for j in range(i + 1, len(items))\n               if items[i] > items[j])\n\nprint(inversions(list(range(20))))\nprint(inversions(list(range(20, 0, -1))))",
        "output": "0\n190"
      },
      {
        "heading": "Correctness and constraints come before speed",
        "explanation": "Filter by correctness first: sorted input for binary search, stability when ties matter, memory limits on the target device. Then compare speed among survivors. A fast method breaking tie order on a results sheet, or exhausting a cheap phone memory, is no contender. Simplicity you can prove correct also counts.",
        "checkpoint": "Give a case where the fastest method is the wrong choice."
      }
    ],
    "workedExamples": [
      {
        "title": "Sorting once for many searches",
        "prompt": "An unsorted list of 1000 matriculation numbers will be searched 100 times. Compare repeated linear search with sorting once plus binary search.",
        "reasoning": [
          "Repeated linear search costs up to 1000 comparisons per query, so 100 queries cost up to 100000 comparisons.",
          "Sorting 1000 items costs roughly n log n, about 10000 comparisons as an estimate, and each binary search then needs about 10.",
          "Total for sort plus searches is roughly 11000 comparisons, far below 100000."
        ],
        "solution": "Keep the list sorted and use binary search for each query. Insert new numbers at their insertion point to preserve order.",
        "result": "Estimated comparisons drop from about 100000 to about 11000 or fewer.",
        "whyItWorks": "The estimate is rough because sorting comparisons vary, but the gap is large enough that the decision is safe. One single query would reverse the advice."
      },
      {
        "title": "Spot and fix: the rigged benchmark",
        "prompt": "A student times insertion sort once on an already sorted list of 20 scores, sees it beat a general sort, and declares insertion sort fastest. Fix the comparison.",
        "reasoning": [
          "Sorted input is insertion sort best case, with zero shifts, so the test favours it unfairly.",
          "Twenty items is tiny, so timing noise can swamp the real difference.",
          "One run gives no sense of variation between runs."
        ],
        "solution": "Test sorted, reversed and shuffled inputs at realistic sizes, repeat each run, and also count comparisons and shifts. Report the input shape with every result.",
        "result": "On reversed data of 20 items insertion sort makes 190 shifts, which the original benchmark hid.",
        "whyItWorks": "A benchmark answers only the question its inputs ask. Choosing flattering inputs is how wrong algorithm decisions get defended with numbers."
      }
    ],
    "guided": [
      {
        "prompt": "Scores arrive mostly in order each week with a few late entries appended. Choose between insertion sort and selection sort for 200 scores and justify with operation counts.",
        "hints": [
          "Nearly sorted data means few inversions, which is what insertion sort charges for.",
          "Selection sort makes the same comparisons regardless of order: 200 times 199 divided by 2.",
          "Stability also matters if equal scores should keep arrival order."
        ],
        "solution": "def selection_comparisons(n):\n    return n * (n - 1) // 2\n\nprint(selection_comparisons(200))",
        "explanation": "Selection sort always makes 19900 comparisons. Insertion sort on nearly sorted data makes close to 199 comparisons plus a few shifts, and it is stable, so it wins here."
      }
    ],
    "misconceptions": [
      "The smallest Big O always wins. Constants, input shape and preparation cost can reverse the result.",
      "One timing run settles a comparison. Noise and flattering inputs make single runs nearly meaningless.",
      "Speed is the first criterion. Correctness, stability and memory limits filter candidates before speed matters."
    ],
    "transfer": "Pick two methods you know for one task and design a fair comparison: input shapes, sizes, repetitions and what you will count.",
    "recap": [
      "Input size, order and repetition shape the right choice.",
      "Price preparation together with repeated use.",
      "Measure several input shapes, repeatedly, and report them.",
      "Next, problem solving strategies widen the choice from single algorithms to whole approaches."
    ]
  },
  "algorithms-10": {
    "prerequisites": [
      "Recursion and memoisation",
      "Time and space complexity",
      "Algorithm comparison"
    ],
    "sections": [
      {
        "heading": "Four ways to attack a hard problem",
        "explanation": "A student wants the cheapest bundle combination reaching at least 6 gigabytes. Trying every combination works for three bundle types and collapses for thirty. Strategies are reusable shapes of attack: brute force tries everything, divide and conquer splits, greedy commits to the best looking step, dynamic programming reuses overlapping subproblem answers."
      },
      {
        "heading": "Brute force and divide and conquer",
        "explanation": "Brute force enumerates all candidates and keeps the best, guaranteeing correctness if enumeration is complete, at often exponential cost. It suits small inputs and baselines for testing smarter methods. Divide and conquer splits into independent parts, solves each and combines, as merge sort does in about n log n work. It fits when subproblems do not overlap.",
        "code": "def largest(items):\n    if len(items) == 1:\n        return items[0]\n    middle = len(items) // 2\n    return max(largest(items[:middle]),\n               largest(items[middle:]))\n\nprint(largest([64, 25, 12, 22, 11]))",
        "output": "64"
      },
      {
        "heading": "Greedy: commit now, but prove it",
        "explanation": "A greedy algorithm makes the locally best choice each step and never revisits it. Greedy is a claim needing proof that local choices give a global optimum, or a counterexample will appear. Scheduling maximum non overlapping lectures by earliest finishing time works because finishing early never hurts future options. Without such an argument, greedy is hope.",
        "code": "def greedy_coins(amount, coins):\n    used = []\n    for coin in sorted(coins, reverse=True):\n        while amount >= coin:\n            used.append(coin)\n            amount -= coin\n    return used\n\nprint(greedy_coins(6, [1, 3, 4]))",
        "output": "[4, 1, 1]"
      },
      {
        "heading": "Dynamic programming: reuse overlapping answers",
        "explanation": "Dynamic programming fits optimal substructure, where an optimal answer builds from optimal subproblem answers, plus overlapping subproblems that recur. Store each answer once in a table. For coins 1, 3 and 4, minimum coins for amounts 0 to 6 are 0, 1, 2, 1, 1, 2, 2, so 6 needs 2 coins.",
        "code": "def min_coins(amount, coins):\n    table = [0] + [10 ** 9] * amount\n    for value in range(1, amount + 1):\n        for coin in coins:\n            if coin <= value:\n                table[value] = min(table[value], table[value - coin] + 1)\n    return table\n\nprint(min_coins(6, [1, 3, 4]))",
        "output": "[0, 1, 2, 1, 1, 2, 2]",
        "checkpoint": "Read the table: what is the minimum coins for amount 5?"
      }
    ],
    "workedExamples": [
      {
        "title": "Greedy that works: scheduling lectures",
        "prompt": "One hall, lectures with start and finish times. Schedule the maximum number without overlap.",
        "reasoning": [
          "Sort lectures by finishing time and repeatedly take the next lecture that starts after the last chosen one ends.",
          "The earliest finishing lecture leaves the room free soonest, so swapping it into any optimal schedule cannot reduce the count.",
          "That exchange argument is the proof greedy needs; without it the method would be a guess."
        ],
        "solution": "lectures = [(9, 10), (9, 11), (11, 12), (10, 12)]\nchosen = []\nfree_at = 0\nfor start, finish in sorted(lectures, key=lambda x: x[1]):\n    if start >= free_at:\n        chosen.append((start, finish))\n        free_at = finish\nprint(chosen)",
        "result": "It chooses the 9 to 10 and 11 to 12 lectures, two in total, which is optimal here.",
        "whyItWorks": "Earliest finish never blocks more future lectures than any alternative first choice. Greedy succeeds when such an argument exists."
      },
      {
        "title": "Spot and fix: greedy coins that overpay",
        "prompt": "With coins 1, 3 and 4, greedy change for 6 takes 4, then 1, then 1. Show it is wrong and fix it.",
        "reasoning": [
          "Greedy uses three coins: 4 plus 1 plus 1 equals 6.",
          "But 3 plus 3 also equals 6 using only two coins, so greedy is not optimal for these denominations.",
          "Taking the largest coin first looked locally best and blocked the better pairing."
        ],
        "solution": "Use dynamic programming over amounts 0 to 6, storing the minimum coins for each amount and building upward from smaller amounts.",
        "result": "The table 0, 1, 2, 1, 1, 2, 2 shows amount 6 needs 2 coins.",
        "whyItWorks": "One counterexample destroys a greedy claim for that coin system. The table checks every last coin, so it cannot miss 3 plus 3."
      }
    ],
    "guided": [
      {
        "prompt": "Bundles have size and value; capacity is 5. Bundles: size 2 value 3, size 3 value 4, size 4 value 5. Find the best value by dynamic programming.",
        "hints": [
          "Table best value for capacities 0 to 5.",
          "For each bundle, skip it or take it plus best for remaining capacity.",
          "Update capacities downward so a bundle is not reused in its round."
        ],
        "solution": "bundles = [(2, 3), (3, 4), (4, 5)]\ncapacity = 5\nbest = [0] * (capacity + 1)\nfor size, value in bundles:\n    for cap in range(capacity, size - 1, -1):\n        best[cap] = max(best[cap], best[cap - size] + value)\nprint(best)\nprint(best[capacity])",
        "explanation": "Best value at capacity 5 is 7, from sizes 2 and 3. The table checks combinations implicitly; greedy by value density could miss this."
      }
    ],
    "misconceptions": [
      "Greedy means fast and therefore correct. One counterexample can invalidate it.",
      "Dynamic programming is recursion with a dictionary. It needs optimal substructure and overlapping subproblems.",
      "Brute force is always wrong. For small inputs it is correct and a useful testing baseline."
    ],
    "transfer": "Classify a weekly decision, such as transport or bundles, as greedy, brute force, divide and conquer or dynamic programming, with one reason.",
    "recap": [
      "Brute force guarantees small input answers at high cost.",
      "Divide and conquer splits into independent subproblems.",
      "Greedy needs proof; dynamic programming reuses overlapping answers.",
      "Next, Data Structures shows how storage decides which strategies run fast."
    ]
  },
  "data-structures-1": {
    "prerequisites": [
      "Python lists, indexing and loops",
      "Variables, assignment and print output",
      "Big O notation for growth rates"
    ],
    "sections": [
      {
        "heading": "A hostel list that must stay in order",
        "explanation": "A hostel manager keeps room occupants in bed order and often asks who is in bed 4, or inserts a new student near the front when someone leaves. An array stores items in contiguous memory, meaning side by side in one block, each reached by an index. Python lists behave like dynamic arrays for these operations, although they store references to objects rather than the objects themselves.",
        "code": "beds = ['Ada', 'Bola', 'Chidi', 'Dara']\nprint(beds[2])\nprint(len(beds))",
        "output": "Chidi\n4",
        "checkpoint": "Why does beds[2] give the third person, not the second?"
      },
      {
        "heading": "Why indexed access is fast",
        "explanation": "Access by index is constant time, written O(1), because the address is calculated directly: start address plus index multiplied by slot size. The computer does not visit earlier beds. Searching by value is different. Without extra organisation, finding Dara means comparing entries from the start, which is O(n) in the worst case for n items. Fast access must not be confused with fast search.",
        "code": "beds = ['Ada', 'Bola', 'Chidi', 'Dara']\nfor i, name in enumerate(beds):\n    if name == 'Dara':\n        print('found at', i)",
        "output": "found at 3",
        "checkpoint": "Which is O(1) here: beds[3], or finding where Dara sits?"
      },
      {
        "heading": "Insertion shifts neighbours",
        "explanation": "Inserting in the middle preserves order by shifting every later item one slot right. Inserting at position 1 in a four item list moves three items, so middle insertion is O(n). Appending at the end is usually O(1), but occasionally the block is full and Python copies everything into a larger block. Spread over many appends, that copying gives amortised O(1) append, meaning the average cost stays bounded.",
        "code": "beds = ['Ada', 'Bola', 'Chidi', 'Dara']\nbeds.insert(1, 'Efe')\nprint(beds)\nbeds.append('Funmi')\nprint(beds)",
        "output": "['Ada', 'Efe', 'Bola', 'Chidi', 'Dara']\n['Ada', 'Efe', 'Bola', 'Chidi', 'Dara', 'Funmi']"
      },
      {
        "heading": "Deletion and choosing an array",
        "explanation": "Deleting from the middle also shifts later items left to close the gap, so it is O(n), while popping the last item is O(1). Choose an array when order matters, index access is frequent, and most changes happen at the end. Avoid it when insertions near the front dominate a large collection, because repeated shifting becomes the main cost even though each shift is simple."
      }
    ],
    "workedExamples": [
      {
        "title": "Counting shifts for a new occupant",
        "prompt": "A list holds 200 course codes in registration order. A code is inserted at index 5. How many existing items move, and what is the growth rate?",
        "reasoning": [
          "Items at indices 5 to 199 must each move one place right.",
          "That count is 200 minus 5, which equals 195 moves.",
          "As the list grows, moves grow in proportion to n in the worst case."
        ],
        "solution": "195 items shift right. Middle insertion is O(n), even though writing the new code itself is one step.",
        "result": "195 shifts, O(n) insertion.",
        "whyItWorks": "Contiguous storage leaves no spare gap in the middle, so order can only be preserved by moving the tail of the list."
      },
      {
        "title": "Spot the mistake: append is not always one step",
        "prompt": "A student claims append is always O(1) with no copying ever, so a million appends cost exactly a million simple writes. Find the error.",
        "reasoning": [
          "Most appends write into spare capacity at the end.",
          "When capacity runs out, Python allocates a bigger block and copies all existing references.",
          "Those occasional O(n) copies are spread across many cheap appends."
        ],
        "solution": "The claim ignores resizing. Append is amortised O(1), not guaranteed O(1) on every single call.",
        "result": "Correct claim: amortised O(1) append.",
        "whyItWorks": "Amortised analysis averages expensive resizes over the many cheap appends that made them necessary, giving a bounded average cost."
      }
    ],
    "guided": [
      {
        "prompt": "Scores are [70, 55, 82, 61]. Insert 90 at index 2, then remove the last score. State the final list and how many items shifted during insertion.",
        "hints": [
          "Insertion at index 2 moves items currently at indices 2 and 3.",
          "Write the list after insertion before removing anything.",
          "Removing the last item shifts nothing."
        ],
        "solution": "After insertion: [70, 55, 90, 82, 61], with 82 and 61 shifted, so 2 shifts. Removing the last item gives [70, 55, 90, 82].",
        "explanation": "Only items at or after the insertion point move. Deleting the final item needs no shifting because nothing follows it."
      }
    ],
    "misconceptions": [
      "Index access being O(1) does not make searching by value O(1) in an unsorted array.",
      "Inserting at the front of a large list is not cheap just because the code is one line.",
      "Python lists are dynamic arrays of references, not fixed blocks of raw values."
    ],
    "transfer": "A shop records daily sales totals in order and mostly reads day 15 or appends today. Explain why an array suits this, and name one change in usage that would weaken that choice.",
    "recap": [
      "Arrays store items contiguously and reach any index in O(1) time.",
      "Searching an unsorted array by value costs O(n) in the worst case.",
      "Middle insertion and deletion shift items and cost O(n); append is amortised O(1).",
      "Next, linked lists remove shifting by connecting separate nodes with links."
    ]
  },
  "data-structures-2": {
    "prerequisites": [
      "Python classes and object references",
      "Loops and None as an empty marker",
      "Array insertion cost from the previous lesson"
    ],
    "sections": [
      {
        "heading": "A course queue that keeps changing",
        "explanation": "During course registration, students join and leave a waiting list at many positions, and shifting a long array each time is wasteful. A linked list stores each item in a node, an object holding a value and a next reference to the following node. Nodes can sit anywhere in memory. The list is reached through a head reference to the first node, and the last node points to None.",
        "code": "class Node:\n    def __init__(self, value):\n        self.value = value\n        self.next = None\nhead = Node('Ada')\nhead.next = Node('Bola')\nprint(head.value, head.next.value, head.next.next)",
        "output": "Ada Bola None",
        "checkpoint": "What does the last node store in its next field, and why?"
      },
      {
        "heading": "Traversal follows links one by one",
        "explanation": "There is no index calculation, so reaching the fifth node means following four links from the head. Traversal, visiting nodes in order, is O(n), and access by position is also O(n). This is the price paid for flexible linking. A common pattern keeps a current reference, processes it, then moves current to current.next until it becomes None.",
        "code": "class Node:\n    def __init__(self, value, nxt=None):\n        self.value = value\n        self.next = nxt\nhead = Node('Ada', Node('Bola', Node('Chidi')))\ncur = head\nwhile cur:\n    print(cur.value)\n    cur = cur.next",
        "output": "Ada\nBola\nChidi",
        "checkpoint": "How many link steps reach Chidi from the head here?"
      },
      {
        "heading": "Insertion rewires links, after you arrive",
        "explanation": "Inserting after a known node is O(1): point the new node at the old successor, then point the known node at the new node. Order matters, because overwriting the link first would lose the rest of the list. However, finding that known node by value or position still costs O(n) traversal. Insertion cost therefore splits into search cost plus a constant rewiring cost.",
        "code": "class Node:\n    def __init__(self, value, nxt=None):\n        self.value = value\n        self.next = nxt\nhead = Node('Ada', Node('Chidi'))\nnew = Node('Bola')\nnew.next = head.next\nhead.next = new\nprint(head.value, head.next.value, head.next.next.value)",
        "output": "Ada Bola Chidi"
      },
      {
        "heading": "Deletion, doubly linked lists and trade offs",
        "explanation": "Deleting after a known node is also O(1) rewiring: bypass the unwanted node by linking around it. Deleting the head is O(1) too. A doubly linked list adds a previous reference to each node, easing backward movement and deletion when you hold the node itself, at the cost of more memory. Choose linked lists for frequent structural change at known positions, not for indexed access."
      }
    ],
    "workedExamples": [
      {
        "title": "Inserting after a named student",
        "prompt": "A waiting list runs Ada, Chidi, Dara. Insert Bola after Ada. Give the rewiring steps and the total cost if Ada must first be found by name.",
        "reasoning": [
          "Traversal finds Ada at the head after one comparison here, but in general search is O(n).",
          "Set Bola.next to Chidi, preserving the rest of the list.",
          "Set Ada.next to Bola, completing the insertion."
        ],
        "solution": "Order becomes Ada, Bola, Chidi, Dara. Rewiring is O(1); including the search, the whole operation is O(n) worst case.",
        "result": "Ada, Bola, Chidi, Dara; O(n) including search.",
        "whyItWorks": "Only two references change, so no other nodes move, but links must be followed to locate the insertion point."
      },
      {
        "title": "Spot the mistake: losing the tail",
        "prompt": "Code inserts Bola after Ada by first setting Ada.next to Bola, then setting Bola.next to Ada.next. The result loops or loses Chidi. Explain and fix it.",
        "reasoning": [
          "After Ada.next becomes Bola, the reference to Chidi is no longer reachable from Ada.",
          "Bola.next then copies Ada.next, which is Bola itself, creating a self loop.",
          "The successor must be saved into the new node before the old link is overwritten."
        ],
        "solution": "Set Bola.next to Ada.next first, then Ada.next to Bola. That preserves Chidi and the rest of the chain.",
        "result": "Correct order: link new node forward, then link predecessor to it.",
        "whyItWorks": "The only path to the tail runs through Ada.next, so it must be copied before being replaced."
      }
    ],
    "guided": [
      {
        "prompt": "Nodes run 10, 20, 30. Insert 25 after the node holding 20, then delete the head. State the final sequence and which steps were O(1).",
        "hints": [
          "Point the new node at 30 before changing the link from 20.",
          "Deleting the head means moving head to the second node.",
          "Assume you already hold the node holding 20."
        ],
        "solution": "After insertion: 10, 20, 25, 30. After deleting the head: 20, 25, 30. Both rewirings are O(1) because the relevant nodes were already known.",
        "explanation": "No shifting occurs. Cost would rise only if a node first had to be found by traversal."
      }
    ],
    "misconceptions": [
      "Linked list insertion is O(1) only after the position is known; finding it is usually O(n).",
      "Nodes are not stored side by side, so there is no direct index calculation.",
      "A singly linked list cannot step backwards without starting again from the head."
    ],
    "transfer": "A music playlist app lets users insert a song after the currently playing track and delete the next track. Explain why a linked structure fits, and what operation would still be slow.",
    "recap": [
      "Each node holds a value and a next reference; the last points to None.",
      "Traversal and positional access cost O(n) because links are followed in sequence.",
      "Insertion and deletion at a known node rewire references in O(1) time.",
      "Next, stacks restrict access to one end for last in, first out behaviour."
    ]
  },
  "data-structures-3": {
    "prerequisites": [
      "Python lists with append and pop",
      "Function calls and return values",
      "Basic linked list or array ideas"
    ],
    "sections": [
      {
        "heading": "Undo needs the most recent action first",
        "explanation": "In a text editor, undo must reverse the latest edit before earlier ones. A stack is a collection with last in, first out ordering, shortened to LIFO. Items are added and removed at one end called the top. Push adds an item, pop removes and returns the top item, and peek reads the top without removing it. Restricting access is the point: it enforces correct order.",
        "code": "stack = []\nstack.append('typed A')\nstack.append('typed B')\nprint(stack.pop())\nprint(stack)",
        "output": "typed B\n['typed A']",
        "checkpoint": "After pushing A then B, which item must pop return, and why?"
      },
      {
        "heading": "Stack operations and their costs",
        "explanation": "Using a Python list, append acts as push and pop() with no index removes from the end. Both are amortised O(1) and O(1) respectively, because no shifting occurs at the end. Peek is stack[-1], also O(1). Always check for emptiness before popping, since popping an empty list raises IndexError. A linked list with head as top gives the same costs without resizing.",
        "code": "stack = ['home', 'courses', 'CSC201']\nprint(stack[-1])\nprint(len(stack))\nstack.pop()\nprint(stack[-1])",
        "output": "CSC201\n3\ncourses",
        "checkpoint": "Why is pop() from the end cheaper than pop(0) on a list?"
      },
      {
        "heading": "Matching brackets with a stack",
        "explanation": "Compilers check that brackets nest correctly. Scan the text: push each opening bracket, and when a closing bracket arrives it must match the top of the stack, which is then popped. A mismatch, or a closing bracket with an empty stack, means invalid nesting. At the end the stack must be empty, otherwise an opener was never closed. Each character is handled once, so scanning is O(n).",
        "code": "def balanced(text):\n    pairs = {')': '(', ']': '['}\n    stack = []\n    for ch in text:\n        if ch in '([':\n            stack.append(ch)\n        elif ch in pairs:\n            if not stack or stack.pop() != pairs[ch]:\n                return False\n    return not stack\nprint(balanced('([a+b])'))\nprint(balanced('([a+b)]'))",
        "output": "True\nFalse"
      },
      {
        "heading": "Call stacks and depth first thinking",
        "explanation": "When a function calls another, the system pushes a frame holding local variables and the return address, then pops it when the call finishes. Deep recursion therefore grows memory in proportion to call depth, and excessive depth raises RecursionError. The same LIFO idea later drives depth first traversal: push neighbours, then explore the most recently pushed one first. Stacks suit nested or reversible processes."
      }
    ],
    "workedExamples": [
      {
        "title": "Tracing pushes and pops",
        "prompt": "Start empty. Push 4, push 7, pop, push 9, push 1, pop, pop. What values were popped, in order, and what remains?",
        "reasoning": [
          "After pushing 4 and 7, the top is 7, so the first pop returns 7, leaving [4].",
          "Pushing 9 then 1 gives [4, 9, 1], with 1 on top.",
          "Two pops return 1 then 9, leaving [4]."
        ],
        "solution": "Popped values are 7, 1, 9. The remaining stack is [4].",
        "result": "Pops: 7, 1, 9. Remaining: [4].",
        "whyItWorks": "Each pop can only take the most recently pushed item that has not yet been removed."
      },
      {
        "title": "Spot the mistake: counting brackets only",
        "prompt": "A student checks brackets by counting openers and closers and declares '([)]' valid because counts match. Show why this fails and what a stack catches.",
        "reasoning": [
          "Counts match: two openers and two closers.",
          "But the closing round bracket arrives while the top opener is a square bracket.",
          "Correct nesting requires the most recent opener to close first."
        ],
        "solution": "The string is invalid. A stack pops '[' when ')' arrives, sees the mismatch, and rejects it.",
        "result": "'([)]' is invalid despite equal counts.",
        "whyItWorks": "Nesting is an ordering property, not a counting property, and LIFO order captures exactly that constraint."
      }
    ],
    "guided": [
      {
        "prompt": "A browser back stack holds ['home', 'results', 'course']. The user goes back twice, then opens 'timetable'. State the stack and the current page, assuming the top is current.",
        "hints": [
          "Going back pops the top page.",
          "Apply both pops before pushing the new page.",
          "The current page is the final top."
        ],
        "solution": "Two pops remove 'course' and 'results', leaving ['home']. Pushing 'timetable' gives ['home', 'timetable'], so the current page is timetable.",
        "explanation": "Back navigation reverses the most recent visit first, which is precisely stack behaviour."
      }
    ],
    "misconceptions": [
      "A stack is defined by restricted access, not by being a list; using indexes everywhere breaks the discipline.",
      "Peek reads the top without removing it; pop both reads and removes.",
      "Popping an empty stack is an error to guard against, not a value like None by default."
    ],
    "transfer": "A calculator evaluates nested expressions and a warehouse stacks cartons where only the top carton is reachable. Pick one and explain which operations map to push, pop and peek.",
    "recap": [
      "Stacks enforce last in, first out ordering at a single top end.",
      "Push, pop and peek are O(1) at the end of a list, with push amortised.",
      "Bracket matching and function calls both rely on LIFO nesting.",
      "Next, queues reverse the rule to first in, first out ordering."
    ]
  },
  "data-structures-4": {
    "prerequisites": [
      "Stack ordering from the previous lesson",
      "Python lists and their shifting cost",
      "Importing modules with from ... import ..."
    ],
    "sections": [
      {
        "heading": "A transport queue must be fair",
        "explanation": "At a campus shuttle stop, the first student to arrive should board first. A queue enforces first in, first out ordering, shortened to FIFO. Items join at the rear through enqueue and leave from the front through dequeue. Unlike a stack, the two ends have different jobs. This fairness makes queues natural for waiting lines, print jobs and requests waiting for a server.",
        "code": "from collections import deque\nq = deque()\nq.append('Ada')\nq.append('Bola')\nprint(q.popleft())\nprint(list(q))",
        "output": "Ada\n['Bola']",
        "checkpoint": "Ada joined before Bola. Who dequeues first, and which rule decides it?"
      },
      {
        "heading": "Why a plain list is a poor queue",
        "explanation": "Appending to a Python list is cheap, but removing from index 0 shifts every remaining item left, costing O(n) per dequeue. For a long registration queue that repeated shifting dominates. The collections.deque type is built for both ends: append and popleft are each O(1). A linked list with head and tail references achieves the same, since neither operation needs traversal.",
        "code": "from collections import deque\nq = deque(['Ada', 'Bola', 'Chidi'])\nprint(q[0])\nq.append('Dara')\nprint(q.popleft())\nprint(list(q))",
        "output": "Ada\nAda\n['Bola', 'Chidi', 'Dara']",
        "checkpoint": "Which list operation makes list based dequeue O(n)?"
      },
      {
        "heading": "Peeking, emptiness and circular buffers",
        "explanation": "Peek at the front shows who is next without removing them, and checking emptiness before dequeue prevents errors. A circular buffer is a fixed size array queue where front and rear indices wrap around using modulo arithmetic, reusing freed slots instead of shifting. It suits bounded waiting areas, such as a fixed number of pending print jobs, but enqueue must decide what happens when the buffer is full.",
        "code": "from collections import deque\nq = deque(['job1', 'job2'])\nwhile q:\n    print('printing', q.popleft())\nprint('queue empty:', len(q) == 0)",
        "output": "printing job1\nprinting job2\nqueue empty: True"
      },
      {
        "heading": "Queues in systems and traversal",
        "explanation": "Operating systems schedule waiting tasks, networks buffer packets, and breadth first search uses a queue so nearer nodes are explored before farther ones. A priority queue is a different structure: removal follows priority, not arrival time, and is usually built with a heap. Do not assume every waiting line is FIFO. First identify the removal rule the problem demands, then choose the structure that enforces it."
      }
    ],
    "workedExamples": [
      {
        "title": "Tracing a shuttle queue",
        "prompt": "Enqueue Ada, Bola, Chidi. Dequeue once, enqueue Dara, dequeue twice. Who left, in order, and who remains?",
        "reasoning": [
          "Initial queue front to rear is Ada, Bola, Chidi, so the first dequeue removes Ada.",
          "Enqueuing Dara gives Bola, Chidi, Dara.",
          "Two dequeues remove Bola then Chidi, leaving Dara."
        ],
        "solution": "Students who left are Ada, Bola, Chidi, in that order. Dara remains at the front.",
        "result": "Left: Ada, Bola, Chidi. Remaining: Dara.",
        "whyItWorks": "FIFO removal always takes the longest waiting item, regardless of later arrivals."
      },
      {
        "title": "Spot the mistake: pop removes the wrong end",
        "prompt": "Code builds a queue with append but removes with pop() and still calls it first in, first out. Demonstrate the error with three names.",
        "reasoning": [
          "Appending Ada, Bola, Chidi gives a list ending with Chidi.",
          "pop() removes the last item, Chidi, who arrived most recently.",
          "That is stack behaviour, the opposite of the queue rule."
        ],
        "solution": "Use deque with popleft(), or a linked list head removal, so Ada leaves first. pop() gives LIFO, not FIFO.",
        "result": "pop() removed Chidi; correct dequeue removes Ada.",
        "whyItWorks": "The structure is defined by which end removal happens at, not by the variable name chosen."
      }
    ],
    "guided": [
      {
        "prompt": "A print queue holds job1, job2, job3. job1 prints, job4 and job5 join, then two jobs print. State the printing order so far and the remaining queue.",
        "hints": [
          "Printing removes from the front.",
          "New jobs join at the rear in arrival order.",
          "Apply events strictly in the order given."
        ],
        "solution": "job1 prints first, leaving job2, job3, job4, job5. Two more prints remove job2 and job3. Printed order: job1, job2, job3. Remaining: job4, job5.",
        "explanation": "Each dequeue takes the longest waiting job, and enqueues never jump ahead of earlier jobs."
      }
    ],
    "misconceptions": [
      "A Python list can act as a queue, but dequeue from index 0 costs O(n) due to shifting.",
      "Priority queues are not FIFO; highest priority leaves first, not earliest arrival.",
      "Peeking at the front does not remove anyone from the queue."
    ],
    "transfer": "Course registration requests are processed in arrival order, but urgent final year requests jump ahead. Explain which part is a plain queue and which part needs a different rule.",
    "recap": [
      "Queues enforce first in, first out ordering with enqueue at the rear.",
      "deque gives O(1) append and popleft; list pop(0) costs O(n).",
      "Circular buffers reuse fixed slots by wrapping indices with modulo.",
      "Next, trees organise data into parent and child relationships."
    ]
  },
  "data-structures-5": {
    "prerequisites": [
      "Recursion and base cases",
      "Python classes and references",
      "Stacks and queues for traversal order"
    ],
    "sections": [
      {
        "heading": "Folders inside folders need hierarchy",
        "explanation": "A student's files sit in folders, which sit in bigger folders, and a flat list cannot show that nesting. A tree is a hierarchy of nodes connected by edges, with one root node at the top and no cycles. Each node except the root has exactly one parent, and nodes below it are its children. A leaf has no children. Depth counts edges from the root; height counts edges down to the deepest leaf.",
        "code": "tree = {'Campus': ['Courses', 'Hostel'], 'Courses': ['CSC201', 'MTH101'], 'Hostel': []}\nprint(tree['Campus'])\nprint(tree['Courses'])",
        "output": "['Courses', 'Hostel']\n['CSC201', 'MTH101']",
        "checkpoint": "In this tree, which nodes are leaves, and who is the root?"
      },
      {
        "heading": "Binary trees and storing children",
        "explanation": "A binary tree limits each node to at most two children, called left and right. This restriction enables ordered searching and heap layouts later. A general tree allows any number of children, stored as a list. In Python, a small class with value, left and right fields represents a binary node clearly. The same node object must not appear in two places, or the structure stops being a tree.",
        "code": "class Node:\n    def __init__(self, value, left=None, right=None):\n        self.value = value\n        self.left = left\n        self.right = right\nroot = Node('A', Node('B'), Node('C'))\nprint(root.value, root.left.value, root.right.value)",
        "output": "A B C",
        "checkpoint": "How many children may a binary tree node have at most?"
      },
      {
        "heading": "Traversals visit every node once",
        "explanation": "Traversal means visiting all nodes in a defined order. Preorder visits node, then left subtree, then right subtree, useful for copying a tree. Inorder visits left, node, right, which matters for search trees. Postorder visits children before the node, useful for deleting or totalling folders. Each traversal touches every node once, so all three cost O(n) time, plus recursion depth in stack space.",
        "code": "class Node:\n    def __init__(self, v, l=None, r=None):\n        self.value, self.left, self.right = v, l, r\nroot = Node('A', Node('B', Node('D'), Node('E')), Node('C'))\ndef preorder(n):\n    if n:\n        print(n.value)\n        preorder(n.left)\n        preorder(n.right)\npreorder(root)",
        "output": "A\nB\nD\nE\nC"
      },
      {
        "heading": "Size, height and balanced shapes",
        "explanation": "A tree with n nodes has exactly n minus 1 edges, because every node except the root has one parent edge. Height shapes performance: a balanced binary tree of n nodes has height near log2 n, while a degenerate tree where each node has one child behaves like a linked list with height n minus 1. When later lessons promise logarithmic search, they depend on keeping height small, not on the word tree alone."
      }
    ],
    "workedExamples": [
      {
        "title": "Inorder and postorder on one tree",
        "prompt": "Root A has left child B and right child C. B has left D and right E. Give inorder and postorder sequences.",
        "reasoning": [
          "Inorder processes B's subtree as D, B, E, then A, then C.",
          "Postorder processes B's subtree as D, E, B, then C, then A last.",
          "The root appears in the middle for inorder and last for postorder."
        ],
        "solution": "Inorder: D, B, E, A, C. Postorder: D, E, B, C, A.",
        "result": "Inorder D B E A C; postorder D E B C A.",
        "whyItWorks": "Each rule fixes where the node is visited relative to its subtrees, and recursion applies it at every level."
      },
      {
        "title": "Spot the mistake: counting edges as n",
        "prompt": "A student says a tree of 12 nodes has 12 edges because every node connects to something. Correct the count with reasoning.",
        "reasoning": [
          "Every node except the root has exactly one edge to its parent.",
          "The root has no parent edge.",
          "So edges equal 12 minus 1, which is 11."
        ],
        "solution": "A 12 node tree has 11 edges. The student's count double counts the root's missing parent link.",
        "result": "Edges equal nodes minus 1: 11.",
        "whyItWorks": "Parent edges give a one to one match between edges and non root nodes."
      }
    ],
    "guided": [
      {
        "prompt": "A folder tree has root Home with children Docs and Photos. Docs has children CV and Notes. Photos is empty. State the leaves, the depth of CV, and the height of Home in edges.",
        "hints": [
          "Leaves have no children.",
          "Depth counts edges from Home down to CV.",
          "Height counts the longest downward path in edges."
        ],
        "solution": "Leaves are CV, Notes and Photos. CV is at depth 2 through Docs. The longest path from Home has 2 edges, so height is 2.",
        "explanation": "Depth measures distance from the root to a node, while height measures the longest distance downward from a node."
      }
    ],
    "misconceptions": [
      "A tree has no cycles; adding an edge that creates a loop makes it a graph, not a tree.",
      "Height and depth are not interchangeable: depth is measured from the root, height downward.",
      "Not every tree is binary; general trees allow many children per node."
    ],
    "transfer": "A department has units, each unit has teams, and each team has staff. Model this as a tree, name the root and leaves, and say which traversal totals staff per unit.",
    "recap": [
      "Trees model hierarchy with a root, parents, children and leaves, and no cycles.",
      "Binary trees allow at most two children, left and right, per node.",
      "Preorder, inorder and postorder each visit all n nodes in O(n) time.",
      "Next, binary search trees add ordering so searching can skip whole subtrees."
    ]
  },
  "data-structures-6": {
    "prerequisites": [
      "Binary trees and inorder traversal",
      "Comparisons and sorted order",
      "Logarithms as repeated halving"
    ],
    "sections": [
      {
        "heading": "Finding a student record without scanning all",
        "explanation": "A department looks up records by matriculation number constantly. A binary search tree, or BST, is a binary tree with an ordering rule: every key in a node's left subtree is smaller than the node, and every key in its right subtree is larger. Assume keys are unique. Balanced, this lets search discard about half the tree per step.",
        "code": "class Node:\n    def __init__(self, key):\n        self.key, self.left, self.right = key, None, None\nroot = Node(50)\nroot.left, root.right = Node(30), Node(70)\nprint(root.left.key, root.key, root.right.key)",
        "output": "30 50 70",
        "checkpoint": "Where would key 60 belong relative to root 50 and node 70?"
      },
      {
        "heading": "Search follows one path down",
        "explanation": "Compare the target with the current node: equal means found, smaller go left, larger go right, None means absent. Comparisons equal path length, so search costs O(h) for height h. Balanced, h is about log2 n, giving O(log n). Degenerate, h equals n minus 1, giving O(n), no better than a list scan.",
        "code": "class Node:\n    def __init__(self, key, l=None, r=None):\n        self.key, self.left, self.right = key, l, r\nroot = Node(50, Node(30, Node(20), Node(40)), Node(70))\ndef search(node, target):\n    while node:\n        print('visit', node.key)\n        if target == node.key:\n            return True\n        node = node.left if target < node.key else node.right\n    return False\nprint(search(root, 40))",
        "output": "visit 50\nvisit 30\nvisit 40\nTrue",
        "checkpoint": "Which nodes are visited when searching for 65 in this tree?"
      },
      {
        "heading": "Insertion keeps the ordering rule",
        "explanation": "Insertion searches for the key, then attaches a new leaf where the search falls off the tree. Existing nodes never move, so inserting sorted keys builds a degenerate chain going right. Self balancing trees such as AVL trees rotate nodes to keep height logarithmic, with more complex updates. Plain BSTs promise no such thing.",
        "code": "class Node:\n    def __init__(self, key):\n        self.key, self.left, self.right = key, None, None\ndef insert(node, key):\n    if node is None:\n        return Node(key)\n    if key < node.key:\n        node.left = insert(node.left, key)\n    elif key > node.key:\n        node.right = insert(node.right, key)\n    return node\nroot = None\nfor k in [50, 30, 70, 40]:\n    root = insert(root, k)\nprint(root.key, root.left.key, root.left.right.key, root.right.key)",
        "output": "50 30 40 70"
      },
      {
        "heading": "Inorder gives sorted keys, deletion is fiddly",
        "explanation": "Inorder traversal visits BST keys in ascending order, a reliable correctness check. Deletion has three cases: remove a leaf; replace a one child node by that child; replace a two child node by its inorder successor, the smallest key in its right subtree, then delete that successor. Ordering must survive every case."
      }
    ],
    "workedExamples": [
      {
        "title": "Tracing a search and an insertion",
        "prompt": "A BST holds 50 with left subtree 30 (children 20, 40) and right child 70. Search for 20, then insert 60. State both paths.",
        "reasoning": [
          "Searching 20 compares 50, goes left to 30, then left to 20 and finds it.",
          "Inserting 60 compares 50, goes right to 70, then left falls off the tree.",
          "60 becomes the left child of 70, preserving ordering since 50 is below 60 and 70 above it."
        ],
        "solution": "Search path: 50, 30, 20. Insertion path: 50, 70, then 60 attached as left child of 70.",
        "result": "Found 20 in 3 comparisons; 60 inserted under 70.",
        "whyItWorks": "Each comparison eliminates one subtree, so only one root to leaf path is followed."
      },
      {
        "title": "Spot the mistake: sorted insertion stays fast",
        "prompt": "A student inserts 10, 20, 30, 40, 50 into an empty BST and claims search is O(log n) because it is a tree. Show the real shape and cost.",
        "reasoning": [
          "Each new key is larger than all existing keys, so it always goes right.",
          "The result is a chain 10, 20, 30, 40, 50 with height 4.",
          "Searching for 50 visits all five nodes, which is O(n) behaviour."
        ],
        "solution": "Wrong for a plain BST: sorted insertion degenerates into a chain. Balancing is needed for guaranteed O(log n).",
        "result": "Height 4, worst search 5 comparisons, O(n).",
        "whyItWorks": "BST speed depends on height, and insertion order alone decides height when nothing rebalances the tree."
      }
    ],
    "guided": [
      {
        "prompt": "Insert keys 40, 20, 60, 10, 30 into an empty BST in that order. Draw the shape in words and give the inorder sequence.",
        "hints": [
          "40 becomes the root; smaller keys go left, larger go right.",
          "10 and 30 both pass through 20, on opposite sides.",
          "Inorder traversal of a correct BST is sorted."
        ],
        "solution": "Root 40, left child 20 with children 10 and 30, right child 60. Inorder sequence is 10, 20, 30, 40, 60.",
        "explanation": "Each key settles where its search falls off the tree, and inorder confirms the ordering rule holds."
      }
    ],
    "misconceptions": [
      "BST search is O(log n) only when height stays logarithmic; worst case is O(n).",
      "The ordering rule covers whole subtrees, not just immediate children.",
      "Inserting sorted data into a plain BST is the worst pattern, not the best."
    ],
    "transfer": "Phone contacts are searched by name and displayed alphabetically. Explain why a balanced BST fits both needs, and what a hash table would do better or worse.",
    "recap": [
      "In a BST, left subtree keys are smaller and right subtree keys are larger.",
      "Search and insertion follow one path, costing O(h) for height h.",
      "Balanced height gives O(log n); degenerate height gives O(n).",
      "Next, heaps keep only the extreme value ready instead of full order."
    ]
  },
  "data-structures-7": {
    "prerequisites": [
      "Binary trees, height and completeness",
      "Arrays and index arithmetic",
      "Queues versus priority based removal"
    ],
    "sections": [
      {
        "heading": "The next urgent job, not the oldest job",
        "explanation": "A clinic must repeatedly call the most urgent patient, not the earliest arrival. A heap is a complete binary tree, filled level by level from the left, with a heap property: in a min heap every parent is no larger than its children, so the minimum sits at the root. A max heap reverses this. Nothing else stays sorted.",
        "code": "import heapq\nheap = [5, 2, 8, 1]\nheapq.heapify(heap)\nprint(heap)\nprint(heap[0])",
        "output": "[1, 2, 8, 5]\n1",
        "checkpoint": "In a min heap, where is the smallest value guaranteed to be?"
      },
      {
        "heading": "A heap lives neatly inside an array",
        "explanation": "Completeness lets a heap be stored in an array with no gaps and no node objects. With zero based indexing, the children of index i sit at 2i plus 1 and 2i plus 2, and the parent of index i sits at (i minus 1) divided by 2, rounded down. The array order is not sorted order. Only the parent before children guarantee holds, which is exactly enough to keep the extreme at index 0.",
        "code": "heap = [1, 2, 8, 5, 9]\ni = 1\nprint('value', heap[i])\nprint('children', heap[2*i+1], heap[2*i+2])\nprint('parent of index 3:', heap[(3-1)//2])",
        "output": "value 2\nchildren 5 9\nparent of index 3: 2",
        "checkpoint": "Which indices hold the children of index 0?"
      },
      {
        "heading": "Push and pop sift along one path",
        "explanation": "Push appends the new value at the end, then sifts it up, swapping with its parent while it is smaller in a min heap. Pop removes the root, moves the last value to the root, then sifts it down, swapping with the smaller child until the property holds again. Each sift follows one root to leaf path in a complete tree, so both operations cost O(log n). Reading the root alone is O(1).",
        "code": "import heapq\nheap = []\nfor x in [5, 2, 8, 1]:\n    heapq.heappush(heap, x)\n    print(heap)\nprint('popped', heapq.heappop(heap))\nprint(heap)",
        "output": "[5]\n[2, 5]\n[2, 5, 8]\n[1, 2, 8, 5]\npopped 1\n[2, 5, 8]"
      },
      {
        "heading": "Priority queues and heap sort",
        "explanation": "A priority queue is usually implemented with a heap, storing pairs of priority and item so the smallest priority leaves first in Python. Repeatedly popping gives items in sorted order; building the heap then popping all n items is heap sort, costing O(n log n). Searching a heap for an arbitrary value is still O(n), because no ordering guides the search. Choose a heap when only the extreme matters repeatedly."
      }
    ],
    "workedExamples": [
      {
        "title": "Sifting a new minimum up",
        "prompt": "A min heap array is [2, 5, 8, 9]. Push 1 and show each swap until the heap property holds.",
        "reasoning": [
          "Appending gives [2, 5, 8, 9, 1], with 1 at index 4 and parent 5 at index 1.",
          "1 is smaller than 5, so they swap, giving [2, 1, 8, 9, 5].",
          "Now the parent is 2 at index 0, and 1 is smaller, so they swap again."
        ],
        "solution": "Final heap is [1, 2, 8, 9, 5]. Two swaps moved 1 to the root along one path.",
        "result": "[1, 2, 8, 9, 5] after two sift up swaps.",
        "whyItWorks": "Only ancestors of the new leaf can violate the property, so checking that single path repairs the whole heap."
      },
      {
        "title": "Spot the mistake: a heap is not sorted",
        "prompt": "A student reads heap [1, 2, 8, 5] and claims the second smallest is at index 1 and the array is nearly sorted, so binary search applies. Correct both claims.",
        "reasoning": [
          "Index 1 holds 2 here by luck, but in heap [1, 5, 2] the second smallest is at index 2.",
          "The property only compares parents with children, not siblings or cousins.",
          "Without full sorted order, binary search has no valid half to discard."
        ],
        "solution": "Only the root is guaranteed extreme. Finding the second smallest means comparing the root's children, and searching arbitrary values is O(n).",
        "result": "Heap order is partial, not sorted; no binary search.",
        "whyItWorks": "Partial order is cheaper to maintain than full order, and the saving is the point of the structure."
      }
    ],
    "guided": [
      {
        "prompt": "Using heapq, push priorities 3, 1, 4, 2 for tasks A, B, C, D as (priority, name) pairs. State the pop order of all four tasks.",
        "hints": [
          "Python heapq pops the smallest tuple first.",
          "Priorities decide order; names only break ties.",
          "Pop repeatedly until empty."
        ],
        "solution": "Pop order is B (1), D (2), A (3), C (4). Each pop restores the heap property by sifting down.",
        "explanation": "The heap always exposes the smallest remaining priority at the root, so repeated pops yield sorted order."
      }
    ],
    "misconceptions": [
      "A heap array is not sorted, even though the root is the extreme value.",
      "Python heapq is a min heap; max behaviour needs negated keys or careful tuples.",
      "Heap push and pop are O(log n), not O(1); only peeking at the root is O(1)."
    ],
    "transfer": "A shop wants the five best selling items from a long sales list without sorting everything. Explain how a small heap helps and what size it needs.",
    "recap": [
      "A heap is a complete binary tree with parent before children ordering.",
      "Array indices give children at 2i plus 1 and 2i plus 2, with no gaps.",
      "Push sifts up and pop sifts down, each O(log n); peek is O(1).",
      "Next, hash tables trade ordering for near direct lookup by key."
    ]
  },
  "data-structures-8": {
    "prerequisites": [
      "Arrays and index access",
      "Modulo arithmetic for remainders",
      "Python dictionaries as key value stores"
    ],
    "sections": [
      {
        "heading": "Finding a contact without scanning names",
        "explanation": "A phone with thousands of contacts must find one name instantly, not scan alphabetically. A hash table stores key value pairs in an array of buckets. A hash function converts a key, such as a name, into a number, and modulo the table size turns that into a bucket index. Lookup recomputes the same index and goes straight there, instead of comparing against every stored key.",
        "code": "table = [None] * 5\nkey = 'Ada'\nindex = sum(ord(c) for c in key) % 5\ntable[index] = '0803-example'\nprint(key, 'stored at bucket', index)\nprint(table)",
        "output": "Ada stored at bucket 2\n[None, None, '0803-example', None, None]",
        "checkpoint": "Why must lookup use exactly the same hash calculation as insertion?"
      },
      {
        "heading": "Collisions are normal, not failures",
        "explanation": "Different keys can land in the same bucket; that event is a collision, and with more keys than buckets it is unavoidable. Chaining handles it by storing a small list in each bucket and searching that list for the exact key. Open addressing instead probes nearby buckets for a free slot. Either way, equality of the full key decides a match, never the hash value alone.",
        "code": "buckets = [[] for _ in range(5)]\nfor name in ['Ada', 'Bola', 'Chidi', 'Dara']:\n    buckets[sum(ord(c) for c in name) % 5].append(name)\nfor i, bucket in enumerate(buckets):\n    print(i, bucket)",
        "output": "0 []\n1 ['Chidi', 'Dara']\n2 ['Ada', 'Bola']\n3 []\n4 []",
        "checkpoint": "Ada and Bola share bucket 2. How does lookup tell them apart?"
      },
      {
        "heading": "Load factor, resizing and expected cost",
        "explanation": "The load factor is stored items divided by bucket count. As it grows, buckets hold longer chains and lookup slows. Tables therefore resize, typically doubling buckets and rehashing every key into the new size. With a good hash function spreading keys evenly and load kept bounded, insert, lookup and delete are expected O(1). Expected means average over hash outcomes, not a guarantee for every key set.",
        "code": "contacts = {}\ncontacts['Ada'] = '0803-example'\ncontacts['Bola'] = '0805-example'\nprint(contacts.get('Ada'))\nprint(contacts.get('Chidi', 'not found'))\nprint(len(contacts))",
        "output": "0803-example\nnot found\n2"
      },
      {
        "heading": "Worst cases and what hashing cannot do",
        "explanation": "If many keys collide into one bucket, operations degrade toward O(n), and attackers who craft colliding keys can force this, which is why real implementations randomise hashing. Hash tables also give no sorted order and no nearest key queries: finding the smallest key, or all keys in a range, needs a scan or a tree. Keys must be hashable and must not change while stored, or lookup will compute the wrong bucket."
      }
    ],
    "workedExamples": [
      {
        "title": "Placing keys into buckets by hand",
        "prompt": "Table size is 5 and the hash of a name is the sum of its letter codes. Place Ada, Bola and Chidi, showing each index calculation.",
        "reasoning": [
          "Ada sums to 262, and 262 mod 5 is 2, so Ada goes to bucket 2.",
          "Bola sums to 382, and 382 mod 5 is 2, so Bola collides with Ada.",
          "Chidi sums to 481, and 481 mod 5 is 1, so Chidi goes to bucket 1."
        ],
        "solution": "Bucket 2 holds Ada and Bola as a chain, and bucket 1 holds Chidi. Lookup checks the exact name inside the bucket.",
        "result": "Bucket 1: Chidi. Bucket 2: Ada, Bola.",
        "whyItWorks": "The same deterministic calculation sends each key to its bucket for both storage and later lookup."
      },
      {
        "title": "Spot the mistake: hash equality means key equality",
        "prompt": "Code stores one value per bucket and, on lookup, returns the bucket content without comparing keys. Show how this returns wrong data.",
        "reasoning": [
          "Ada and Bola hash to the same bucket in the earlier example.",
          "Storing Bola overwrites Ada, or lookup for Ada returns Bola's value.",
          "The bucket only narrows the search; the full key must still be compared."
        ],
        "solution": "Store key value pairs, chain collisions, and compare the requested key with each stored key before returning a value.",
        "result": "Hash match narrows candidates; key equality confirms the answer.",
        "whyItWorks": "Many keys share few buckets, so collisions are guaranteed by counting, and only key comparison resolves them."
      }
    ],
    "guided": [
      {
        "prompt": "A table has 10 buckets and 8 stored items. State the load factor, and explain what the table should do before it fills much further and why.",
        "hints": [
          "Load factor is items divided by buckets.",
          "Longer chains mean slower lookups.",
          "Resizing means rehashing every key into a larger table."
        ],
        "solution": "Load factor is 8 divided by 10, which is 0.8. The table should resize to more buckets and rehash all keys, keeping chains short so expected O(1) behaviour holds.",
        "explanation": "Expected constant time depends on bounded load and even spreading; resizing restores both as data grows."
      }
    ],
    "misconceptions": [
      "Expected O(1) is not guaranteed O(1); heavy collisions can degrade operations to O(n).",
      "Equal hash values do not mean equal keys; full key comparison is still required.",
      "Hash tables do not keep keys sorted, so range and nearest queries are not supported efficiently."
    ],
    "transfer": "A shop checks stock by product code many times a day but also prints codes in sorted order weekly. Explain which structure serves each job and why one structure may not serve both.",
    "recap": [
      "Hashing converts a key to a bucket index for direct access.",
      "Collisions are unavoidable and handled by chaining or probing.",
      "Bounded load factor plus good spreading gives expected O(1) operations.",
      "Next, graphs model connections where items link to many others."
    ]
  },
  "data-structures-9": {
    "prerequisites": [
      "Dictionaries and lists in Python",
      "Trees as a restricted hierarchy",
      "Sets for membership testing"
    ],
    "sections": [
      {
        "heading": "Roads between towns are not a hierarchy",
        "explanation": "Towns connect to several neighbours, routes form cycles, and no town is the parent of another. A graph models this with vertices, the entities, and edges, the connections between pairs of vertices. Edges may be directed, with a direction like a one way street, or undirected, usable both ways. Edges may also carry weights, such as distance or travel time, when cost matters.",
        "code": "roads = {'Akure': ['Ondo', 'Ikare'], 'Ondo': ['Akure'], 'Ikare': ['Akure']}\nprint(roads['Akure'])\nprint(len(roads))",
        "output": "['Ondo', 'Ikare']\n3",
        "checkpoint": "Why can a tree not model roads with a cycle between three towns?"
      },
      {
        "heading": "Adjacency lists store neighbours per vertex",
        "explanation": "An adjacency list maps each vertex to the list of its neighbours, as in the roads example. It uses memory proportional to vertices plus edges, written O(V + E), and suits sparse graphs where each vertex has few neighbours, which is typical for road and friendship networks. Checking whether one specific edge exists means scanning a neighbour list, unless sets are used for neighbours instead.",
        "code": "graph = {'A': ['B', 'C'], 'B': ['A', 'D'], 'C': ['A'], 'D': ['B']}\nfor vertex in sorted(graph):\n    print(vertex, 'connects to', graph[vertex])",
        "output": "A connects to ['B', 'C']\nB connects to ['A', 'D']\nC connects to ['A']\nD connects to ['B']",
        "checkpoint": "How many edges does this undirected graph have? Count each pair once."
      },
      {
        "heading": "Adjacency matrices trade memory for edge checks",
        "explanation": "An adjacency matrix is a grid where entry row i, column j marks whether an edge exists, or holds its weight. Edge checking becomes O(1), but memory is O(V squared), wasteful when edges are sparse: a million vertices would need a trillion entries. Matrices suit dense graphs or small vertex counts. Choosing between list and matrix is a memory versus edge query trade off.",
        "code": "vertices = ['A', 'B', 'C']\nmatrix = [[0, 1, 1], [1, 0, 0], [1, 0, 0]]\nprint('A-B edge:', matrix[0][1])\nprint('B-C edge:', matrix[1][2])",
        "output": "A-B edge: 1\nB-C edge: 0"
      },
      {
        "heading": "Paths, degrees and connectedness",
        "explanation": "A path is a sequence of vertices joined by edges, and its length is the number of edges, or total weight when weighted. The degree of a vertex counts its incident edges. A graph is connected when every vertex can reach every other by some path, in the undirected sense. Real networks often have disconnected parts, so algorithms must not assume one starting vertex reaches everything."
      }
    ],
    "workedExamples": [
      {
        "title": "Counting edges from adjacency lists",
        "prompt": "An undirected graph has adjacency lists A: B, C; B: A, D; C: A; D: B. Count the edges and give each vertex degree.",
        "reasoning": [
          "Neighbour list lengths are 2, 2, 1 and 1, summing to 6.",
          "Each undirected edge appears in two lists, once at each endpoint.",
          "Edges therefore equal 6 divided by 2, which is 3: A-B, A-C and B-D."
        ],
        "solution": "Degrees are A 2, B 2, C 1, D 1. The graph has 3 edges.",
        "result": "3 edges; degrees 2, 2, 1, 1.",
        "whyItWorks": "Summing degrees counts every undirected edge twice, so halving gives the edge count."
      },
      {
        "title": "Spot the mistake: forgetting the reverse edge",
        "prompt": "Code adds an undirected road by appending Ondo to Akure's list only, then reports Ondo has no roads. Explain and fix it.",
        "reasoning": [
          "Undirected means travel is allowed both ways, so both adjacency lists must record the edge.",
          "Only Akure's list was updated, making the data look directed.",
          "Queries starting from Ondo then wrongly find no neighbours."
        ],
        "solution": "Append each town to the other's list when adding an undirected edge, or use a helper function that always does both updates together.",
        "result": "Both adjacency lists must contain the edge.",
        "whyItWorks": "The representation must match the model: one undirected edge, two adjacency entries."
      }
    ],
    "guided": [
      {
        "prompt": "Model friendships among Ada, Bola and Chidi where Ada knows both others and Bola and Chidi do not know each other. Write the adjacency lists and state whether the graph is connected.",
        "hints": [
          "Friendship here is undirected, so entries come in pairs.",
          "Ada appears in both other lists.",
          "Connected means a path exists between every pair."
        ],
        "solution": "Ada: Bola, Chidi. Bola: Ada. Chidi: Ada. The graph is connected because Bola reaches Chidi through Ada, even without a direct edge.",
        "explanation": "Connectedness is about paths, not direct edges between every pair."
      }
    ],
    "misconceptions": [
      "Graphs may contain cycles and multiple parents; trees are the restricted special case.",
      "An adjacency matrix costs O(V squared) memory even when edges are very few.",
      "Directed edges must not be mirrored automatically; direction carries meaning."
    ],
    "transfer": "Course prerequisites form edges from a course to courses it unlocks. Explain why these edges are directed, what a cycle would mean, and which representation you would store.",
    "recap": [
      "Graphs model entities as vertices and relationships as edges, directed or not.",
      "Adjacency lists use O(V + E) memory and suit sparse graphs.",
      "Adjacency matrices give O(1) edge checks at O(V squared) memory.",
      "Next, traversal algorithms explore graphs and trees systematically."
    ]
  },
  "data-structures-10": {
    "prerequisites": [
      "Graphs and adjacency lists",
      "Queues for FIFO order",
      "Stacks and recursion for LIFO order"
    ],
    "sections": [
      {
        "heading": "Exploring a campus map step by step",
        "explanation": "Given buildings joined by paths, you may need every reachable building, or the fewest paths to a target. Traversal visits reachable vertices without revisiting them. Breadth first search, or BFS, explores level by level using a queue. Depth first search, or DFS, follows one path deeply before backtracking, using a stack or recursion.",
        "code": "graph = {'A': ['B', 'C'], 'B': ['A', 'D'], 'C': ['A', 'D'], 'D': ['B', 'C']}\nprint(graph['A'])",
        "output": "['B', 'C']",
        "checkpoint": "From A, which vertices are one edge away in this graph?"
      },
      {
        "heading": "Breadth first search uses a queue",
        "explanation": "BFS marks the start visited and enqueues it. Repeatedly dequeue a vertex, then enqueue each unvisited neighbour, marking it visited at enqueue time so it is never queued twice. Because the queue is FIFO, vertices are processed in increasing distance from the start. BFS therefore finds shortest paths measured in edges in unweighted graphs. It does not guarantee shortest travel time when edges have different weights.",
        "code": "from collections import deque\ngraph = {'A': ['B', 'C'], 'B': ['A', 'D'], 'C': ['A', 'D'], 'D': ['B', 'C']}\ndef bfs(start):\n    seen = {start}\n    q = deque([start])\n    order = []\n    while q:\n        v = q.popleft()\n        order.append(v)\n        for nb in graph[v]:\n            if nb not in seen:\n                seen.add(nb)\n                q.append(nb)\n    return order\nprint(bfs('A'))",
        "output": "['A', 'B', 'C', 'D']",
        "checkpoint": "Why mark neighbours visited when enqueuing rather than when dequeuing?"
      },
      {
        "heading": "Depth first search uses a stack",
        "explanation": "DFS dives along one neighbour path as far as possible, then backtracks to try alternatives. Recursion implements this naturally, with the call stack remembering where to resume. An explicit stack also works, though neighbour push order affects visit order. DFS suits reachability, cycle detection and exploring all possibilities, such as maze routes. It does not promise shortest paths, because the first route found may wander.",
        "code": "graph = {'A': ['B', 'C'], 'B': ['A', 'D'], 'C': ['A', 'D'], 'D': ['B', 'C']}\ndef dfs(start):\n    seen = set()\n    order = []\n    def visit(v):\n        seen.add(v)\n        order.append(v)\n        for nb in graph[v]:\n            if nb not in seen:\n                visit(nb)\n    visit(start)\n    return order\nprint(dfs('A'))",
        "output": "['A', 'B', 'D', 'C']"
      },
      {
        "heading": "Costs, memory and disconnected graphs",
        "explanation": "Both visit each reachable vertex once and examine each edge from its endpoints: O(V + E) with adjacency lists. BFS memory grows with the widest level; DFS memory grows with path depth, reaching O(V) on a long chain and risking recursion overflow. Restart from each unvisited vertex to cover disconnected components."
      }
    ],
    "workedExamples": [
      {
        "title": "BFS distances from the start",
        "prompt": "Graph: A connects B, C; B connects A, D; C connects A, D; D connects B, C, E; E connects D. Give BFS order from A and distance to E.",
        "reasoning": [
          "Level 0 is A. Its neighbours B and C form level 1 and enter the queue in that order.",
          "Processing B discovers D at level 2; processing C finds D already seen.",
          "Processing D discovers E at level 3, giving order A, B, C, D, E."
        ],
        "solution": "BFS order is A, B, C, D, E. E is 3 edges from A, and BFS guarantees no shorter unweighted path exists.",
        "result": "Order A B C D E; distance to E is 3 edges.",
        "whyItWorks": "FIFO processing expands vertices in distance order, so first discovery is via a shortest edge count path."
      },
      {
        "title": "Spot the mistake: BFS on weighted roads",
        "prompt": "A student uses BFS to find the fastest road route where edges have travel times, claiming first found means fastest. Give a counterexample.",
        "reasoning": [
          "Suppose A to B takes 50 minutes directly, one edge.",
          "Suppose A to C takes 5 minutes and C to B takes 5 minutes, two edges.",
          "BFS prefers the one edge route, totalling 50 minutes, over the 10 minute two edge route."
        ],
        "solution": "BFS minimises edge count only. Weighted shortest paths need an algorithm such as Dijkstra's, which uses a priority queue.",
        "result": "BFS route 50 minutes; true fastest route 10 minutes.",
        "whyItWorks": "Edge count and total weight are different measures, and BFS only tracks the first."
      }
    ],
    "guided": [
      {
        "prompt": "Graph: A connects B, C; B connects A, D; C connects A; D connects B. Give DFS order from A using recursion and neighbours in listed order, and BFS order.",
        "hints": [
          "DFS follows B first, then dives to D before returning to C.",
          "BFS queues B and C before processing D.",
          "Mark vertices visited so cycles do not loop."
        ],
        "solution": "DFS order is A, B, D, C. BFS order is A, B, C, D. Both visit all four vertices exactly once.",
        "explanation": "The queue spreads level by level while recursion commits to one path, producing different orders on the same graph."
      }
    ],
    "misconceptions": [
      "BFS shortest paths hold for unweighted edges, not for travel time or distance weights.",
      "Forgetting the visited set causes infinite loops on graphs with cycles.",
      "DFS order depends on neighbour order; there is no single correct DFS sequence."
    ],
    "transfer": "A social app suggests friends of friends, and a file search explores nested folders. Say which traversal fits each and justify the choice by distance or depth.",
    "recap": [
      "BFS uses a queue and explores vertices level by level from the start.",
      "DFS uses a stack or recursion and dives deep before backtracking.",
      "Both cost O(V + E) with adjacency lists and need a visited set.",
      "Next, data structure selection matches structures to real workloads."
    ]
  },
  "data-structures-11": {
    "prerequisites": [
      "Costs of arrays, lists, trees, heaps and hash tables",
      "Graphs, BFS and DFS basics",
      "Reading a problem for its dominant operations"
    ],
    "sections": [
      {
        "heading": "Start from operations, not favourite structures",
        "explanation": "A hostel app, a shop stock system and a shuttle queue all store collections, yet each needs different behaviour. Selection begins by listing operations and their frequency: lookup by key, insert in order, remove the extreme, traverse relationships, or read by position. The dominant operation, the one done most or on the largest data, should drive the choice. A structure excellent at a rare operation and poor at the frequent one is a bad fit.",
        "code": "operations = {'lookup by code': 900, 'sorted print': 1, 'insert': 50}\nprint(max(operations, key=operations.get))",
        "output": "lookup by code",
        "checkpoint": "Why should the most frequent operation weigh heaviest in selection?"
      },
      {
        "heading": "Matching common workloads to structures",
        "explanation": "Frequent key lookup with no ordering need points to a hash table, expected O(1). Ordered keys with range queries point to a balanced search tree, O(log n) with sorted traversal. Repeated removal of the smallest or largest points to a heap. Fair waiting points to a queue, undo history to a stack, position based access to an array, and many to many relationships to a graph with adjacency lists.",
        "code": "choice = {'by key': 'hash table', 'sorted range': 'balanced BST', 'next urgent': 'heap'}\nfor need, structure in choice.items():\n    print(need, ':', structure)",
        "output": "by key : hash table\nsorted range : balanced BST\nnext urgent : heap",
        "checkpoint": "Which structure fits repeatedly taking the highest priority task?"
      },
      {
        "heading": "Constraints can overrule raw speed",
        "explanation": "Memory limits may rule out adjacency matrices or duplicated indexes. Worst case guarantees may matter more than expected speed, favouring balanced trees over hash tables when hostile inputs are possible. Simplicity matters too: for fifty items, a plain list scan is clear, correct and fast enough, and clever structures add bug risk. Existing libraries, team familiarity and data size growth all belong in the decision, stated explicitly."
      },
      {
        "heading": "Combining structures is normal",
        "explanation": "Real systems often combine structures: a hash table maps product codes to records while a heap tracks soonest expiring stock, or a graph stores routes while a priority queue drives shortest path search. Each structure serves one operation well, kept consistent on updates. The cost is extra memory and update complexity, since every insert may touch several structures. Combine only when distinct operations genuinely demand it."
      }
    ],
    "workedExamples": [
      {
        "title": "Choosing for a shop stock system",
        "prompt": "A shop looks up stock by product code thousands of times daily, adds new products occasionally, and prints a sorted code list weekly. Choose structures and justify.",
        "reasoning": [
          "Lookup by exact code dominates, so a hash table gives expected O(1) access.",
          "Sorted printing is rare, so sorting the codes weekly at O(n log n) is acceptable.",
          "A balanced tree would also work but makes the dominant lookup O(log n) instead."
        ],
        "solution": "Use a dictionary keyed by product code for daily work, and sort its keys for the weekly printout.",
        "result": "Hash table for lookup; occasional sort for ordered output.",
        "whyItWorks": "The frequent operation gets the fastest structure, while the rare operation pays a periodic sorting cost."
      },
      {
        "title": "Spot the mistake: hash table for range queries",
        "prompt": "A student stores exam scores in a hash table keyed by score, then must repeatedly list all students scoring between 60 and 70. Explain the poor fit.",
        "reasoning": [
          "Hash buckets scatter scores with no ordering between buckets.",
          "Finding a range requires scanning every entry and filtering, O(n) per query.",
          "Repeated range queries repeat that full scan every time."
        ],
        "solution": "Use a balanced BST or sorted list keyed by score, so a range query visits only matching keys plus O(log n) search.",
        "result": "Range queries need ordered structure, not hashing.",
        "whyItWorks": "Hashing deliberately destroys order to gain direct access, which is exactly what range queries need preserved."
      }
    ],
    "guided": [
      {
        "prompt": "A clinic system must call the most urgent patient next, register arrivals all day, and occasionally find a patient by card number. Propose structures for the two main needs.",
        "hints": [
          "Most urgent next is an extreme value problem.",
          "Find by card number is exact key lookup.",
          "Arrival order alone does not decide calling order here."
        ],
        "solution": "Use a heap keyed by urgency for calling patients, giving O(log n) insert and removal of the most urgent. Use a hash table keyed by card number for occasional exact lookup, expected O(1).",
        "explanation": "Two different dominant operations justify two structures, each matched to its removal or lookup rule."
      }
    ],
    "misconceptions": [
      "The fastest structure in theory can be wrong when data is tiny or code clarity matters more.",
      "Expected O(1) hashing is not a worst case guarantee; some settings need guaranteed bounds.",
      "One structure need not serve every operation; combinations are common and legitimate."
    ],
    "transfer": "Pick an app you use daily, list its three most frequent collection operations, and defend a structure choice for each against one plausible alternative.",
    "recap": [
      "Selection starts from dominant operations, frequencies and data size.",
      "Hashing suits key lookup, trees suit order, heaps suit extremes, graphs suit relationships.",
      "Memory, worst case needs and simplicity can overrule average speed.",
      "Next, performance analysis measures whether choices actually deliver."
    ]
  },
  "data-structures-12": {
    "prerequisites": [
      "Big O notation and growth rates",
      "Costs of the structures in this course",
      "Python timing with time or timeit basics"
    ],
    "sections": [
      {
        "heading": "A slow registration page needs evidence",
        "explanation": "Students report that course lookup feels slow, but feelings do not locate the cause. Performance analysis combines reasoning about growth, using Big O bounds, with measurement on realistic data. A bound describes how cost scales as input grows; an observation describes what happened on one machine, one dataset and one run. Confusing the two leads to fixing the wrong thing with great confidence.",
        "code": "import time\ncodes = [f'CSC{i}' for i in range(10000)]\nstart = time.perf_counter()\nfound = 'CSC9999' in codes\nelapsed = time.perf_counter() - start\nprint(found)\nprint('seconds under one:', elapsed < 1)",
        "output": "True\nseconds under one: True",
        "checkpoint": "Why is one timing run weak evidence about scaling behaviour?"
      },
      {
        "heading": "Bounds: worst, average and amortised",
        "explanation": "Worst case bounds guarantee cost never exceeds a growth rate, as with balanced tree search at O(log n). Average or expected bounds describe typical behaviour under stated assumptions, as with hash lookup expected O(1). Amortised bounds average over a sequence, as with list append. Constants hide inside Big O: an O(n) scan with tiny constant work can beat an O(log n) method on small inputs, so bounds guide scaling, not every small case.",
        "code": "for n in [10, 100, 1000]:\n    print(n, 'scan steps worst case:', n)",
        "output": "10 scan steps worst case: 10\n100 scan steps worst case: 100\n1000 scan steps worst case: 1000",
        "checkpoint": "Which bound type describes hash table lookup, and what assumption supports it?"
      },
      {
        "heading": "Measuring fairly with growing inputs",
        "explanation": "Measure the same operation at several input sizes, such as doubling n each time, and watch how time multiplies. Linear work roughly doubles, quadratic work roughly quadruples, and logarithmic work grows slowly. Repeat runs, warm up first, use realistic data distributions, and keep other work out of the timed region. Sorted input can flatter or ruin some algorithms, so test the patterns real usage produces, including awkward ones."
      },
      {
        "heading": "Space, trade offs and honest reporting",
        "explanation": "Time is not the only cost. Extra memory for indexes, visited sets or adjacency matrices may be worthwhile or may break limits on small devices. Report results with input size, data pattern, machine context and number of repetitions, and separate measured facts from complexity claims. A claim like fast is incomplete; a claim like lookup stayed near constant from one thousand to one hundred thousand records is checkable."
      }
    ],
    "workedExamples": [
      {
        "title": "Reading growth from doubled inputs",
        "prompt": "An operation takes about 2 ms at n equals 1000, 8 ms at 2000, and 32 ms at 4000. Infer the growth pattern and predict n equals 8000.",
        "reasoning": [
          "Doubling n multiplies time by about four each step, from 2 to 8 to 32.",
          "Quadrupling on doubling matches quadratic growth, O(n squared).",
          "Another doubling predicts about 128 ms at n equals 8000, if conditions stay similar."
        ],
        "solution": "Growth looks quadratic. Predicted time at 8000 is roughly 128 ms, to be confirmed by measurement.",
        "result": "Approximately O(n squared); about 128 ms predicted.",
        "whyItWorks": "Ratios across doublings reveal the exponent: times two for linear, times four for quadratic, near flat for logarithmic."
      },
      {
        "title": "Spot the mistake: one small test proves speed",
        "prompt": "A student times a list scan with 20 items, finds it instant, and declares it faster than hash lookup for a million records. Identify the errors.",
        "reasoning": [
          "At n equals 20, constant overheads dominate and growth differences are invisible.",
          "Scan cost grows linearly, so a million items means up to a million comparisons.",
          "Hash lookup stays expected constant, so the ranking reverses at scale."
        ],
        "solution": "Test across growing sizes with realistic data before ranking methods. Small input timing cannot support a scaling claim.",
        "result": "Instant at 20 items proves nothing about a million.",
        "whyItWorks": "Big O describes scaling, and only measurements across sizes can show scaling behaviour."
      }
    ],
    "guided": [
      {
        "prompt": "Lookup times at n equals 1000, 2000, 4000 are about 3 ms, 3.2 ms and 3.4 ms. What growth does this suggest, which structure might produce it, and what caveat applies?",
        "hints": [
          "Compare time ratios as n doubles.",
          "Near constant time suggests expected O(1) or slow logarithmic growth.",
          "Measurements alone do not prove a bound for all inputs."
        ],
        "solution": "Near constant growth suggests expected O(1) hash lookup, or possibly O(log n) with small constants. The caveat is that three measurements on one dataset do not prove worst case behaviour.",
        "explanation": "Observations support a hypothesis about bounds; they never replace reasoning about worst cases and assumptions."
      }
    ],
    "misconceptions": [
      "Big O hides constants, so the better bound is not always faster on small inputs.",
      "A single timing run is an observation, not a performance guarantee.",
      "Average case claims depend on input assumptions that must be stated and checked."
    ],
    "transfer": "Choose one operation from a system you know, design a fair measurement across four input sizes, and state what result would make you change its data structure.",
    "recap": [
      "Bounds describe scaling; measurements describe specific observed runs.",
      "Worst, expected and amortised bounds answer different questions.",
      "Doubling input sizes and watching time ratios reveals growth patterns.",
      "Next, DBMS study shows how databases index and query stored data at scale."
    ]
  },
  "dbms-1": {
    "prerequisites": [
      "You can store values in variables and lists in a program.",
      "You know a file can hold text between program runs."
    ],
    "sections": [
      {
        "heading": "When a spreadsheet stops being a system",
        "explanation": "Registration opens and 2,000 students rush to pick courses. If each department keeps its own spreadsheet, one student appears twice, another pays but has no courses, and nobody knows which copy is current. A database management system, or DBMS, is software that stores shared data, controls who may change it, and answers questions about it consistently. The database is the stored data itself. Keeping one authoritative copy, rather than scattered files, is the first reason a DBMS exists.",
        "checkpoint": "Name one registration fact that must have exactly one authoritative copy."
      },
      {
        "heading": "Persistence means data outlives the program",
        "explanation": "Persistence means data survives after the program that created it closes, and after the machine restarts. Variables in memory vanish, so enrolments must be written to durable storage. A DBMS also protects that write: if power fails halfway through saving a registration, recovery should leave either the complete old state or the complete new state, never half a student record. Persistence alone is not enough, though. A text file persists too, but it cannot safely coordinate many students registering at the same moment.",
        "code": "students(id, name, department, level)\ncourses(code, title, units)\nenrolments(student_id, course_code, semester)\nresults(student_id, course_code, score)"
      },
      {
        "heading": "A schema is the agreed shape of the data",
        "explanation": "A schema is the formal description of what tables exist, what columns each table has, and what kind of value each column holds. Think of it as the contract every program must obey when touching the data. In our running schema above, a student has an id, name, department and level, while an enrolment links one student to one course in one semester. Changing a schema is a deliberate design act, because existing rows and every query written against the old shape are affected.",
        "output": "id | name          | department           | level\n1  | Adaeze Okafor | Software Engineering | 200\n2  | Bello Musa    | Software Engineering | 200"
      },
      {
        "heading": "Integrity means the data cannot contradict itself",
        "explanation": "Integrity means stored data obeys rules that make it believable: every enrolment refers to a real student, scores stay between 0 and 100, and no two students share one id. A DBMS enforces such rules centrally, so even a buggy program cannot quietly insert nonsense. This matters because decisions follow the data. Hostel allocation, fee clearance and result computation all trust these tables. If integrity is left to each program separately, the weakest program decides the quality of everyone's data.",
        "checkpoint": "Which rule would you enforce first for results, and why?"
      }
    ],
    "workedExamples": [
      {
        "title": "Designing the registration tables",
        "prompt": "Registration needs students, the courses on offer, and who picked what. Sketch tables that avoid repeating a student's name on every course row.",
        "reasoning": [
          "Separate facts that change independently: student facts, course facts, and the link between them.",
          "Give each student and course a stable identifier so links never depend on spelling.",
          "Store the link once per enrolment, with the semester it belongs to."
        ],
        "solution": "students(id, name, department, level); courses(code, title, units); enrolments(student_id, course_code, semester). Adaeze appears once in students and twice in enrolments, for SEN201 and SEN203.",
        "result": "A name correction in one row shows in both enrolments through the shared id.",
        "whyItWorks": "It works because each fact has one home, so updates cannot leave contradictory copies behind."
      },
      {
        "title": "Spot and fix: one wide registration sheet",
        "prompt": "A department stores one row per student with columns course1, course2, course3 and the student's name repeated each semester. Find the faults and fix the design.",
        "reasoning": [
          "A fixed number of course columns fails the student who registers eight courses.",
          "Repeating names invites spelling drift between semesters for the same person.",
          "Asking who takes SEN203 means searching three columns instead of one."
        ],
        "solution": "Move to students, courses and enrolments as in the first example, one enrolment row per course picked, linked by id and code.",
        "result": "Any number of courses fits, SEN203 enrolments are one simple lookup, and each name is stored once.",
        "whyItWorks": "The fix works because the schema now matches the real structure: many enrolments per student, not three slots."
      }
    ],
    "guided": [
      {
        "prompt": "A library lends books to students. Name the tables you would create and one integrity rule for loans.",
        "hints": [
          "Separate the people, the items, and the lending event.",
          "A loan must point at things that exist.",
          "Think about what must never happen to one physical copy."
        ],
        "solution": "students(id, name), books(copy_id, title), loans(student_id, copy_id, borrowed_on, returned_on). Rule: a copy cannot have two loans with returned_on empty at the same time.",
        "explanation": "Students and books change independently, the loan records the event, and the rule stops one copy being lent twice."
      }
    ],
    "misconceptions": [
      "A DBMS is just a faster spreadsheet: it also enforces rules, coordinates concurrent users, and recovers from crashes.",
      "Persistence only means saving to a file: it also means a half-finished write is never left visible after failure.",
      "The schema is the data: the schema is the agreed shape, while rows are the data that must fit that shape."
    ],
    "transfer": "Pick a campus process such as hostel allocation, and list its tables and two integrity rules a DBMS should enforce centrally.",
    "recap": [
      "A DBMS gives one authoritative, shared copy of data instead of scattered files.",
      "Persistence plus recovery means complete records survive restarts and power failures.",
      "A schema is the contract describing tables, columns and value kinds.",
      "Next, the relational model turns this contract into rows, columns, relations and keys."
    ]
  },
  "dbms-2": {
    "prerequisites": [
      "Lesson 1: schemas, persistence and integrity.",
      "You can read a simple table of rows and columns."
    ],
    "sections": [
      {
        "heading": "One matric number, two spellings, no answer",
        "explanation": "A lecturer finds Bello Musa's results under two spellings of his name, with different scores attached. Which rows are his? The relational model gives every fact a precise address. A relation is a table with a defined set of columns, where each row describes one thing or one link, and each column holds one kind of value. Our students, courses, enrolments and results tables are relations, and the model sets rules for how they behave.",
        "checkpoint": "Why is a name a poor way to link Bello's rows together?"
      },
      {
        "heading": "Rows, columns and the rules they obey",
        "explanation": "A row, also called a tuple, is one record: one student, one course, one enrolment. A column, also called an attribute, is one named property, such as level or score. Three rules keep relations predictable. Every cell holds a single value, not a list. No two rows in a relation are completely identical. Row order carries no meaning, so the third row is not special. When you need a particular order, you ask for it explicitly in a query, as later lessons show.",
        "code": "students\nid | name          | department           | level\n1  | Adaeze Okafor | Software Engineering | 200\n2  | Bello Musa    | Software Engineering | 200\n3  | Chiamaka Eze  | Computer Science     | 300"
      },
      {
        "heading": "Keys give every row a stable identity",
        "explanation": "A key is a column, or set of columns, whose values uniquely identify each row. The primary key is the key chosen as the row's main identity, such as students.id or courses.code. A candidate key is any column set that could serve, for example a student email. A foreign key is a column in one relation that refers to a primary key in another, such as enrolments.student_id referring to students.id. Keys are how relations connect without copying names everywhere and inviting spelling drift.",
        "output": "enrolments\nstudent_id | course_code | semester\n1          | SEN201      | 2026/27-1\n1          | SEN203      | 2026/27-1\n2          | SEN203      | 2026/27-1"
      },
      {
        "heading": "Why identity must not be borrowed from facts",
        "explanation": "Names change, phone numbers are recycled, and two students can share both a name and a department. A good primary key is stable, unique and never empty, and it should not encode facts that might change, such as department or level. That is why students.id is a plain number with no meaning beyond identity. If Adaeze moves department, her id stays 1 and every enrolment and result still points at her. Meaningful codes like SEN203 work for courses because the code itself is the official identity.",
        "checkpoint": "Would a matric number make a good primary key? Defend your answer."
      }
    ],
    "workedExamples": [
      {
        "title": "Choosing keys for the running schema",
        "prompt": "Pick primary keys for students, courses, enrolments and results, and say which columns are foreign keys.",
        "reasoning": [
          "Students and courses each need one stable identifier: id and code.",
          "An enrolment is identified by the pair of student and course in a semester.",
          "A result belongs to one student in one course, so the same pair identifies it."
        ],
        "solution": "students: id. courses: code. enrolments: (student_id, course_code, semester). results: (student_id, course_code). The student_id and course_code columns are foreign keys.",
        "result": "Adaeze can enrol in SEN203 in two different semesters as separate rows, but never twice in the same semester.",
        "whyItWorks": "Composite keys work here because identity genuinely comes from the combination, not from either column alone."
      },
      {
        "title": "Spot and fix: using names as keys",
        "prompt": "A results table stores student_name and course_title as its link columns. Two students named Bello Musa now exist. Spot the fault and fix it.",
        "reasoning": [
          "Names are not unique, so rows for two different people merge into one identity.",
          "A corrected spelling breaks every link that used the old spelling.",
          "Course titles change more often than course codes do."
        ],
        "solution": "Replace student_name with student_id referencing students.id, and course_title with course_code referencing courses.code. Keep names and titles only in their home tables.",
        "result": "Each Bello keeps separate results, and renaming a course touches one row.",
        "whyItWorks": "The fix works because links now use stable identity, while display text lives in exactly one place."
      }
    ],
    "guided": [
      {
        "prompt": "A hostel has rooms and students apply for bed spaces. What identifies a room, and what identifies one allocation?",
        "hints": [
          "A room number may repeat across blocks.",
          "An allocation links a student, a room and a session.",
          "Identity can come from a combination."
        ],
        "solution": "Rooms: (block, room_number) or a plain room id. Allocations: (student_id, session) if a student gets at most one bed per session, with room_id as a foreign key.",
        "explanation": "The room key separates identical numbers in different blocks, and the allocation key prevents one student holding two beds in a session."
      }
    ],
    "misconceptions": [
      "Row order in a table means something: relations are unordered, so always request an order explicitly.",
      "Any unique-looking column is a good key: it must also be stable and never empty.",
      "A foreign key copies data wastefully: it stores only identity, which is what prevents contradictory copies."
    ],
    "transfer": "Take a transport booking list and identify its relations, one rejected candidate key, and your chosen primary key.",
    "recap": [
      "A relation is a table where rows are records and columns are single-valued attributes.",
      "Primary keys give stable identity, foreign keys link relations without copying facts.",
      "Good keys are unique, stable and free of facts that may change.",
      "Next, entity-relationship diagrams let you draw these relations and their cardinalities before building them."
    ]
  },
  "dbms-3": {
    "prerequisites": [
      "Lesson 2: relations, primary keys and foreign keys.",
      "You can tell a fact about a thing from a link between things."
    ],
    "sections": [
      {
        "heading": "Drawing hostel allocation before building it",
        "explanation": "Before anyone codes hostel allocation, the team must agree: can a student hold two bed spaces? Must every room have occupants? Can a room sit empty all session? An entity-relationship diagram, or ER diagram, is a drawing of the things a system tracks and how they connect, made before tables exist. An entity is a thing with its own identity, such as a student or a course. A relationship is a meaningful link between entities, such as a student enrolling in a course.",
        "checkpoint": "Which hostel question above is about how many, and which about must?"
      },
      {
        "heading": "Cardinality: how many on each side",
        "explanation": "Cardinality describes how many instances on one side can link to how many on the other. One department has many students, and each student belongs to one department: a one-to-many relationship. Students enrol in many courses and courses take many students: many-to-many. One student has one library card account: one-to-one. Cardinality is a business rule, not a guess. It comes from asking the people who run registration what is allowed, then drawing exactly that, because the tables will enforce whatever you draw.",
        "code": "departments 1 ----< many students\nstudents many >----< many courses   (through enrolments)\nstudents 1 ---- 1 library_accounts"
      },
      {
        "heading": "Optionality: must it exist, or may it",
        "explanation": "Optionality says whether participation is compulsory or optional. A student may exist with no enrolments yet, so enrolment participation is optional for students. Every enrolment must belong to a student, so it is compulsory on that side. In crow's foot notation, a circle means optional and a bar means compulsory, while the crow's foot itself means many. Optionality later becomes a concrete decision: whether a foreign key column may be empty. Getting it wrong either blocks legitimate records or permits orphans nobody can explain.",
        "output": "students  o|----<  enrolments  >----||  courses\nread: a student may have many enrolments;\nevery enrolment belongs to exactly one course."
      },
      {
        "heading": "Turning the drawing into tables",
        "explanation": "Each entity becomes a table with its primary key. A one-to-many relationship puts a foreign key on the many side, so students carries department_id. A many-to-many relationship cannot fit in either table, so it becomes its own table: enrolments, holding both foreign keys plus facts about the link itself, such as semester. Attributes of the relationship, like the date enrolled, belong in that link table, not in students or courses. This translation is mechanical once cardinality and optionality are honestly settled.",
        "checkpoint": "Where would the date a student enrolled be stored, and why there?"
      }
    ],
    "workedExamples": [
      {
        "title": "Modelling library loans",
        "prompt": "Draw, in words, the entities and relationships for library loans, then name the tables.",
        "reasoning": [
          "Students and book copies are entities with their own identity.",
          "A student borrows many copies over time, and a copy is borrowed by many students over time.",
          "The loan itself carries dates, so the link has its own facts."
        ],
        "solution": "students many to many book_copies through loans. Tables: students(id, name), book_copies(copy_id, title), loans(student_id, copy_id, borrowed_on, returned_on).",
        "result": "Loan history is preserved, and a copy currently out is a loan row with returned_on empty.",
        "whyItWorks": "It works because the many-to-many link became a table that can hold the loan's own attributes."
      },
      {
        "title": "Spot and fix: course_code inside students",
        "prompt": "A designer puts one course_code column in students to show what each student studies. Spot why this fails and fix the model.",
        "reasoning": [
          "One column allows exactly one course per student, but students take many.",
          "Adding course2 and course3 repeats the wide-sheet fault from lesson 1.",
          "The relationship is many-to-many, so neither side can hold it alone."
        ],
        "solution": "Remove course_code from students and create enrolments(student_id, course_code, semester) as the link table between students and courses.",
        "result": "Adaeze holds SEN201 and SEN203 as two enrolment rows, and SEN203 lists every enrolled student.",
        "whyItWorks": "The fix works because cardinality was respected: many-to-many links get their own relation."
      }
    ],
    "guided": [
      {
        "prompt": "A shop sells products and customers place orders. State the cardinality between orders and products, and where quantity belongs.",
        "hints": [
          "One order contains several products.",
          "One product appears on many orders.",
          "Quantity describes a product within one order."
        ],
        "solution": "Many-to-many, resolved by order_items(order_id, product_id, quantity). Quantity belongs in order_items, not in products or orders.",
        "explanation": "Quantity is a fact about the link, so it lives with the link, exactly like semester in enrolments."
      }
    ],
    "misconceptions": [
      "Many-to-many can be stored as a list in one column: it must become its own table to stay queryable.",
      "Optionality is decoration: it decides whether foreign keys may be empty and whether records can exist alone.",
      "The diagram is drawn after coding: its value is settling business rules before tables enforce the wrong ones."
    ],
    "transfer": "Sketch an ER diagram in words for transport booking: passengers, trips, seats. State each cardinality and one optionality rule, then name the tables.",
    "recap": [
      "Entities have identity, relationships link them, and both are settled before building.",
      "Cardinality states how many on each side, optionality states whether participation is compulsory.",
      "One-to-many puts a foreign key on the many side, many-to-many becomes a link table.",
      "Next, SQL queries let you read these tables with SELECT, DISTINCT and NULL."
    ]
  },
  "dbms-4": {
    "prerequisites": [
      "Lesson 2: relations and keys.",
      "Lesson 3: how enrolments link students and courses."
    ],
    "sections": [
      {
        "heading": "The noticeboard question",
        "explanation": "Results are out and the department wants a list of every student's name and department for the noticeboard, without printing phone numbers or levels. SQL, Structured Query Language, is the standard language for asking a relational database questions and changing its data. A query describes the result you want, not the steps to fetch it, and the DBMS works out how. SELECT names the columns to show, and FROM names the table to read. Column order in the result follows the order you list.",
        "code": "SELECT name, department FROM students;",
        "output": "name          | department\nAdaeze Okafor | Software Engineering\nBello Musa    | Software Engineering\nChiamaka Eze  | Computer Science\nDamilola Ade  | Software Engineering"
      },
      {
        "heading": "Choosing columns on purpose",
        "explanation": "SELECT * asks for every column, which is handy while exploring but risky in real programs: extra columns waste bandwidth, expose data nobody needed, and break code when the schema gains a column. Naming columns is a small discipline with large payoff. You may rename a result column with AS, for example SELECT name AS student_name, which changes only the heading, not the stored data. The table itself is untouched by SELECT. Reading never modifies rows, however often you run the query.",
        "checkpoint": "Why might SELECT * leak more than a noticeboard should show?"
      },
      {
        "heading": "DISTINCT removes duplicate result rows",
        "explanation": "DISTINCT removes duplicate rows from the result, considering all selected columns together. Asking for distinct departments from our four students returns two rows, because Software Engineering appears three times but counts once. Distinct is about the result, not the table: no stored row is deleted. It also treats NULL, introduced next, as one value for duplicate purposes, so several empty departments collapse into a single empty row. Use DISTINCT when the question is which values occur, not how many times.",
        "code": "SELECT DISTINCT department FROM students;",
        "output": "department\nSoftware Engineering\nComputer Science"
      },
      {
        "heading": "NULL means unknown, not zero and not empty text",
        "explanation": "NULL is a marker meaning the value is unknown or not yet recorded. Bello has no SEN203 score yet, so results holds NULL, which is different from a score of 0, meaning he sat the exam and earned nothing. Arithmetic with NULL gives NULL, because an unknown plus five is still unknown. Comparisons with NULL are neither true nor false but unknown, so score = NULL never matches. SQLite follows this standard behaviour, and lesson 5 shows the IS NULL test built for it.",
        "code": "SELECT student_id, score FROM results WHERE course_code = 'SEN203';",
        "output": "student_id | score\n1          | 78\n2          | NULL"
      }
    ],
    "workedExamples": [
      {
        "title": "Which departments have students?",
        "prompt": "List each department represented in students exactly once, using the four sample rows.",
        "reasoning": [
          "The question asks which values occur, so duplicates must collapse.",
          "Select only department, because adding name would make every row distinct.",
          "Run it and check Software Engineering appears once despite three students."
        ],
        "solution": "SELECT DISTINCT department FROM students;",
        "result": "Two rows: Software Engineering and Computer Science, verified in SQLite.",
        "whyItWorks": "It works because DISTINCT compares whole result rows, and with one column that means one row per department."
      },
      {
        "title": "Spot and fix: hunting missing scores with equals",
        "prompt": "A student writes SELECT student_id FROM results WHERE score = NULL to find unmarked scripts, and gets no rows. Spot the fault and fix it.",
        "reasoning": [
          "NULL means unknown, so equality with it is unknown, never true.",
          "WHERE keeps only rows where the condition is true, so every row is dropped.",
          "SQL provides a dedicated test for the marker itself."
        ],
        "solution": "SELECT student_id FROM results WHERE score IS NULL;",
        "result": "One row, student_id 2: Bello, whose SEN203 script is unmarked. Verified in SQLite.",
        "whyItWorks": "IS NULL works because it tests for the marker directly instead of comparing values."
      }
    ],
    "guided": [
      {
        "prompt": "Write a query listing each course code that has at least one result recorded, once per course.",
        "hints": [
          "You need one column only.",
          "Duplicates across students must collapse.",
          "The table is results."
        ],
        "solution": "SELECT DISTINCT course_code FROM results;",
        "explanation": "It returns CSC301, SEN201 and SEN203 once each, however many students have results in them."
      }
    ],
    "misconceptions": [
      "NULL is the same as zero or empty text: zero is a real score, empty text is a real string, NULL is unknown.",
      "DISTINCT deletes duplicate stored rows: it only shapes the result you see.",
      "SELECT changes the table it reads: it never modifies stored data."
    ],
    "transfer": "In a shop stock table, write queries for the product names on the shelf label and for each category stocked once, and say which column could honestly hold NULL.",
    "recap": [
      "SELECT names the columns, FROM names the table, and reading changes nothing.",
      "DISTINCT collapses duplicate result rows when the question is which values occur.",
      "NULL marks unknown, poisons arithmetic, and needs IS NULL rather than equals.",
      "Next, filtering and sorting with WHERE, IS NULL and ORDER BY tie-breakers."
    ]
  },
  "dbms-5": {
    "prerequisites": [
      "Lesson 4: SELECT, DISTINCT and NULL.",
      "You know comparisons with NULL are unknown, not true."
    ],
    "sections": [
      {
        "heading": "Only 200 level, please",
        "explanation": "The 200 level coordinator wants her students, not the whole department, and she wants them in name order for the attendance sheet. WHERE filters rows before they reach the result: only rows where the condition is true survive. Conditions combine with AND, OR and NOT, and parentheses control grouping, exactly as in programming. Text values use single quotes in SQL. A condition that evaluates to unknown, such as one involving NULL, does not pass, which is the single most common filtering surprise.",
        "code": "SELECT name FROM students WHERE level = 200 ORDER BY name;",
        "output": "name\nAdaeze Okafor\nBello Musa"
      },
      {
        "heading": "Filtering around missing values",
        "explanation": "Suppose results holds scores 78, NULL and 40 for students 1, 2 and 3. Asking WHERE score <> 78 returns only student 3, because for Bello the comparison is unknown, not true. To include unmarked scripts deliberately, write WHERE score >= 50 OR score IS NULL, which returns students 1 and 2. The lesson is to decide what unknown should do in each question, then write that decision explicitly. BETWEEN, IN and LIKE are conveniences: score BETWEEN 40 AND 100, level IN (200, 300), name LIKE 'A%'.",
        "code": "SELECT student_id FROM results WHERE score >= 50 OR score IS NULL;",
        "output": "student_id\n1\n2"
      },
      {
        "heading": "ORDER BY, and why ties need a referee",
        "explanation": "ORDER BY sorts the result, ascending by default, DESC for descending. Sorting by level alone leaves students within one level in no guaranteed order, and that order can change between runs or after an index is added. A tie-breaker is a second sort column that makes the order fully determined, usually a unique column such as name or id. Attendance sheets, paginated lists and printed rankings all need tie-breakers, because a list that reshuffles between page one and page two silently repeats or skips people.",
        "code": "SELECT name, level FROM students ORDER BY level DESC, name ASC;",
        "output": "name          | level\nChiamaka Eze  | 300\nDamilola Ade  | 300\nAdaeze Okafor | 200\nBello Musa    | 200"
      },
      {
        "heading": "Where sorting and filtering happen",
        "explanation": "Conceptually, WHERE filters first, then ORDER BY sorts what survives, which is why you may sort by a column you did not select. Sorting is not free: on a large table without a supporting index, the DBMS must compare rows to order them, so sorting a million enrolments to show ten is wasteful unless the query also limits rows. Lesson 11 returns to that cost. For now, filter as narrowly as the question allows, and sort with a tie-breaker whenever a human will compare two printouts.",
        "checkpoint": "Your query sorts by score only. What goes wrong with tied scores?"
      }
    ],
    "workedExamples": [
      {
        "title": "Senior software engineering students",
        "prompt": "List Software Engineering students at 300 level or above, in name order.",
        "reasoning": [
          "Two conditions must both hold, so combine them with AND.",
          "Text needs single quotes, numbers do not.",
          "Add ORDER BY name even though one row is expected, so the query stays correct as data grows."
        ],
        "solution": "SELECT name FROM students WHERE department = 'Software Engineering' AND level >= 300 ORDER BY name;",
        "result": "One row: Damilola Ade. Verified in SQLite against the sample students.",
        "whyItWorks": "It works because AND keeps only rows satisfying both the department and the level condition."
      },
      {
        "title": "Spot and fix: the vanishing unmarked scripts",
        "prompt": "In that three-row sample, a lecturer lists students who did not score 78 using WHERE score <> 78, and Bello disappears. Spot the fault and fix it.",
        "reasoning": [
          "Bello's score is NULL, so NULL <> 78 is unknown.",
          "WHERE keeps only true rows, so unknown is dropped like false.",
          "Decide explicitly whether unmarked students belong in this list."
        ],
        "solution": "SELECT student_id FROM results WHERE score <> 78 OR score IS NULL;",
        "result": "Students 2 and 3: Bello unmarked, and the student who scored 40. Verified in SQLite.",
        "whyItWorks": "Adding OR score IS NULL works because it states the intended treatment of unknown values."
      }
    ],
    "guided": [
      {
        "prompt": "List 300 level students in name order, then say what changes if two share a name.",
        "hints": [
          "Filter on level first.",
          "Sort by name, then think about ties.",
          "A unique column settles any tie."
        ],
        "solution": "SELECT name, level FROM students WHERE level = 300 ORDER BY name, id;",
        "explanation": "Chiamaka Eze then Damilola Ade. If names tied, id breaks the tie the same way every run."
      }
    ],
    "misconceptions": [
      "Rows failing WHERE include unknown results: unknown rows are dropped, which hides NULL cases unless you ask for them.",
      "ORDER BY one column gives a stable list: ties are unordered until a tie-breaker decides them.",
      "Double quotes mark text in SQL: single quotes mark text, double quotes mark identifiers in standard SQL and SQLite."
    ],
    "transfer": "For a transport booking list, write a filter for tomorrow's passengers whose payment is unconfirmed, including unknown payment states, sorted with a tie-breaker.",
    "recap": [
      "WHERE keeps only rows where the condition is true, unknown is dropped.",
      "IS NULL and OR make the treatment of missing values explicit.",
      "ORDER BY needs a tie-breaker so equal rows never reshuffle between runs.",
      "Next, joins combine tables, and INNER versus LEFT decides who survives."
    ]
  },
  "dbms-6": {
    "prerequisites": [
      "Lesson 5: WHERE, IS NULL and ORDER BY.",
      "Lesson 2: foreign keys link enrolments to students."
    ],
    "sections": [
      {
        "heading": "Names live here, courses live there",
        "explanation": "The exam timetable officer needs each student's name beside the courses they enrolled in, but names sit in students and course picks sit in enrolments. A join combines rows from two tables where a stated condition matches, typically a foreign key equalling a primary key. The ON clause states the matching rule. Table aliases such as s and e shorten column references and remove ambiguity when both tables share a column name. Joining is the relational model's core move: store facts separately, recombine on demand.",
        "code": "SELECT s.name, e.course_code FROM students s JOIN enrolments e ON e.student_id = s.id ORDER BY s.name, e.course_code;",
        "output": "name          | course_code\nAdaeze Okafor | SEN201\nAdaeze Okafor | SEN203\nBello Musa    | SEN203\nChiamaka Eze  | CSC301"
      },
      {
        "heading": "INNER keeps matches, LEFT keeps the left side",
        "explanation": "An INNER JOIN, written JOIN, keeps only pairs that match on both sides. Damilola has no enrolments, so she vanishes from the result above. A LEFT JOIN keeps every row from the left table, filling the right side with NULL where nothing matches. That is the right tool for questions like which students have enrolled in nothing, or listing all students with their courses where they have them. Choosing the join type is choosing who is allowed to disappear, so decide from the question, not habit.",
        "code": "SELECT s.name, e.course_code FROM students s LEFT JOIN enrolments e ON e.student_id = s.id ORDER BY s.name, e.course_code;",
        "output": "name          | course_code\nAdaeze Okafor | SEN201\nAdaeze Okafor | SEN203\nBello Musa    | SEN203\nChiamaka Eze  | CSC301\nDamilola Ade  | NULL"
      },
      {
        "heading": "Row multiplication: joins can inflate counts",
        "explanation": "When one student matches many enrolments, the student row repeats once per match. That repetition is correct for listing, but dangerous for counting: counting joined rows counts enrolments, not students. Joining a second one-to-many table multiplies again. If Adaeze has two enrolments and two phone numbers, joining both produces four rows for her, pairing every course with every phone. The defence is to know each table's grain, meaning what one row represents, and to count distinct ids when the question asks about students.",
        "code": "SELECT COUNT(*) AS joined_rows, COUNT(DISTINCT s.id) AS students FROM students s JOIN enrolments e ON e.student_id = s.id;",
        "output": "joined_rows | students\n4           | 3"
      },
      {
        "heading": "Filtering a LEFT JOIN without breaking it",
        "explanation": "A classic trap: adding WHERE e.course_code = 'SEN203' to a LEFT JOIN quietly turns it back into an INNER JOIN, because Damilola's NULL course fails the test. Conditions on the right table that should not remove left rows belong in the ON clause: ON e.student_id = s.id AND e.course_code = 'SEN203' keeps every student, showing SEN203 only where it exists. Conditions in WHERE filter the finished result, conditions in ON shape the matching. Keeping that distinction straight prevents the most common join bug in production code.",
        "checkpoint": "You must list all students and their SEN203 enrolment if any. WHERE or ON?"
      }
    ],
    "workedExamples": [
      {
        "title": "Who is taking SEN203, with scores?",
        "prompt": "List names and scores for SEN203 results, including Bello whose score is not yet recorded.",
        "reasoning": [
          "Join students to results on the student id.",
          "Filter to one course in WHERE, since only SEN203 rows are wanted.",
          "Bello's row exists in results with NULL score, so an inner join still shows him."
        ],
        "solution": "SELECT s.name, r.score FROM students s JOIN results r ON r.student_id = s.id WHERE r.course_code = 'SEN203' ORDER BY s.name;",
        "result": "Adaeze Okafor 78, Bello Musa NULL. Verified in SQLite.",
        "whyItWorks": "It works because the result row exists even though the score is unknown, so the match succeeds."
      },
      {
        "title": "Spot and fix: counting students after a join",
        "prompt": "A report claims 4 students enrolled, from COUNT(*) over students joined to enrolments. Spot the fault and fix it.",
        "reasoning": [
          "Adaeze matches two enrolments, so she is counted twice.",
          "The joined grain is enrolments, not students.",
          "Count distinct student ids to answer the student question."
        ],
        "solution": "SELECT COUNT(DISTINCT s.id) FROM students s JOIN enrolments e ON e.student_id = s.id;",
        "result": "3 students, not 4 joined rows. Verified in SQLite.",
        "whyItWorks": "COUNT(DISTINCT ...) works because it collapses Adaeze's repeated id before counting."
      }
    ],
    "guided": [
      {
        "prompt": "List every student with how many enrolments they hold, including Damilola with zero.",
        "hints": [
          "Start from all students, so LEFT JOIN.",
          "Count a right-side column, not COUNT(*).",
          "Group by student, a preview of lesson 7."
        ],
        "solution": "SELECT s.name, COUNT(e.course_code) FROM students s LEFT JOIN enrolments e ON e.student_id = s.id GROUP BY s.id, s.name ORDER BY s.name;",
        "explanation": "Adaeze 2, Bello 1, Chiamaka 1, Damilola 0. COUNT of a column ignores her NULL row, giving zero."
      }
    ],
    "misconceptions": [
      "A join duplicates data in the tables: repetition exists only in the result, stored rows stay single.",
      "LEFT JOIN plus any WHERE on the right table is still left: such a WHERE removes the NULL rows it was meant to keep.",
      "COUNT(*) after a join counts people: it counts joined rows, which multiply with matches."
    ],
    "transfer": "For library loans, write a query listing every student and their current loan titles, keeping students with no loans, and state the grain of the result.",
    "recap": [
      "Joins recombine separately stored facts by matching keys in ON.",
      "INNER keeps only matches, LEFT keeps every left row with NULLs where unmatched.",
      "Joined rows multiply, so count distinct ids when the question is about people.",
      "Next, aggregation with COUNT, SUM, AVG, GROUP BY and HAVING."
    ]
  },
  "dbms-7": {
    "prerequisites": [
      "Lesson 6: joins and row multiplication.",
      "Lesson 4: NULL means unknown and is ignored by some functions."
    ],
    "sections": [
      {
        "heading": "How many per department?",
        "explanation": "The faculty office asks how many students sit in each department and what the average SEN203 score is. Aggregation collapses many rows into summary values using functions such as COUNT, SUM, AVG, MIN and MAX. COUNT(*) counts rows, COUNT(score) counts rows where score is not NULL, and SUM and AVG ignore NULLs entirely. That last point matters: an unmarked script must not drag an average down as if it were zero, and in SQL it does not, provided the score is stored as NULL.",
        "code": "SELECT COUNT(*) AS rows_total, COUNT(score) AS marked, SUM(score) AS total, AVG(score) AS average FROM results;",
        "output": "rows_total | marked | total | average\n4          | 3      | 193   | 64.33333333333333"
      },
      {
        "heading": "GROUP BY makes one summary per group",
        "explanation": "GROUP BY partitions rows into groups sharing the grouped values, then aggregates each group separately, producing one result row per group. Grouping students by department gives Computer Science 1 and Software Engineering 3. Every selected column must either be grouped or aggregated, because a group of three students has no single name to show. SQLite is lenient here and may return an arbitrary row's value for an ungrouped column, which standard SQL forbids. Relying on that leniency produces answers that change without warning.",
        "code": "SELECT department, COUNT(*) AS students FROM students GROUP BY department ORDER BY department;",
        "output": "department           | students\nComputer Science     | 1\nSoftware Engineering | 3"
      },
      {
        "heading": "WHERE filters rows, HAVING filters groups",
        "explanation": "WHERE runs before grouping and cannot mention aggregates, because groups do not exist yet. HAVING runs after grouping and filters whole groups using aggregate conditions, such as departments with more than two students. Filtering rows first is also cheaper: WHERE level = 200 shrinks the input before grouping. A useful memory hook: WHERE decides which rows enter the room, HAVING decides which groups may speak. Putting an aggregate in WHERE is an error in SQLite and standard SQL alike.",
        "code": "SELECT department, COUNT(*) AS n FROM students GROUP BY department HAVING COUNT(*) > 2;",
        "output": "department           | n\nSoftware Engineering | 3"
      },
      {
        "heading": "Aggregates after joins need grain discipline",
        "explanation": "Joining enrolments to courses lets you sum units per student: Adaeze carries 6 units, Bello 3, Chiamaka 2. The join is safe because each enrolment matches exactly one course. Joining two one-to-many tables before summing would multiply values, as lesson 6 warned, and SUM would silently double-count. Before any aggregate, state the grain of the joined rows in one sentence. If you cannot, the number is not trustworthy. COUNT(DISTINCT ...) and aggregating in a subquery first are the usual repairs.",
        "code": "SELECT e.student_id, SUM(c.units) AS units FROM enrolments e JOIN courses c ON c.code = e.course_code GROUP BY e.student_id ORDER BY e.student_id;",
        "output": "student_id | units\n1          | 6\n2          | 3\n3          | 2"
      }
    ],
    "workedExamples": [
      {
        "title": "Average marked score per course",
        "prompt": "For each course in results, show how many scripts are marked and their average score.",
        "reasoning": [
          "Group by course_code so each course summarises separately.",
          "COUNT(score) counts marked scripts, skipping NULL.",
          "AVG also skips NULL, so Bello's unmarked SEN203 script is excluded, not zeroed."
        ],
        "solution": "SELECT course_code, COUNT(score) AS marked, AVG(score) AS average FROM results GROUP BY course_code ORDER BY course_code;",
        "result": "CSC301: 1 marked, 51.0. SEN201: 1, 64.0. SEN203: 1, 78.0. Verified in SQLite.",
        "whyItWorks": "It works because both aggregates ignore the NULL score while grouping keeps courses apart."
      },
      {
        "title": "Spot and fix: average dragged down by a fake zero",
        "prompt": "A clerk stored Bello's unmarked SEN203 score as 0, and the course average fell from 78 to 39. Spot the fault and fix it.",
        "reasoning": [
          "Zero claims Bello sat the exam and earned nothing, which is false.",
          "AVG includes zero but ignores NULL, so the storage choice changes the answer.",
          "Unknown must be stored as NULL until marking happens."
        ],
        "solution": "UPDATE results SET score = NULL WHERE student_id = 2 AND course_code = 'SEN203'; then AVG(score) over SEN203 returns 78.0.",
        "result": "The average returns to 78.0 over the one marked script. Verified in SQLite.",
        "whyItWorks": "The fix works because NULL correctly means unknown, and aggregates skip unknown values."
      }
    ],
    "guided": [
      {
        "prompt": "Find students whose average marked score is at least 60, ignoring unmarked scripts.",
        "hints": [
          "Filter unknown scores before grouping, or trust AVG to skip them.",
          "Group by student.",
          "The average condition belongs after grouping."
        ],
        "solution": "SELECT student_id, AVG(score) AS average FROM results GROUP BY student_id HAVING AVG(score) >= 60;",
        "explanation": "Only student 1, Adaeze, average 71.0. Bello has no marked score, so his average is NULL and fails HAVING."
      }
    ],
    "misconceptions": [
      "AVG treats NULL as zero: it ignores NULL, which is why storing fake zeros corrupts averages.",
      "HAVING and WHERE are interchangeable: WHERE filters rows before grouping, HAVING filters groups after.",
      "Selecting any column beside GROUP BY is fine: ungrouped columns have no single value per group, whatever SQLite tolerates."
    ],
    "transfer": "For a shop, write queries for total stock value per category and categories holding more than fifty items, naming which clause filters rows and which filters groups.",
    "recap": [
      "COUNT(*) counts rows, COUNT(column) and AVG skip NULL values.",
      "GROUP BY produces one summary row per group of equal values.",
      "WHERE filters rows before grouping, HAVING filters groups after.",
      "Next, normalisation removes the repetition that makes tables contradict themselves."
    ]
  },
  "dbms-8": {
    "prerequisites": [
      "Lesson 2: keys and foreign keys.",
      "Lesson 1: integrity and one home per fact."
    ],
    "sections": [
      {
        "heading": "The result sheet that contradicts itself",
        "explanation": "A department keeps one wide sheet: student, department, department head, course, course title, lecturer, score, repeated for every result. The head of Software Engineering changes, someone updates most rows, and now the sheet names two heads. Normalisation is the disciplined process of splitting tables so each fact is stored once, removing contradictions. An anomaly is a way a badly split table goes wrong: update anomalies leave copies disagreeing, insertion anomalies block recording a fact, and deletion anomalies destroy facts you meant to keep.",
        "code": "student | department           | dept_head | course | title             | score\nAdaeze  | Software Engineering | Dr Bello  | SEN203 | Database Systems  | 78\nAdaeze  | Software Engineering | Dr Bello  | SEN201 | Data Structures   | 64\nBello   | Software Engineering | Dr Ade    | SEN203 | Database Systems  | NULL"
      },
      {
        "heading": "First normal form: one value per cell",
        "explanation": "A functional dependency, written X -> Y, means knowing X determines Y: knowing a course code determines its title. First normal form, 1NF, requires single values in each cell, no repeating groups such as course1, course2, and a key identifying each row. A cell holding 'SEN201, SEN203' breaks 1NF because you cannot join, filter or count its parts reliably. Splitting that list into separate enrolment rows, one per course, is the 1NF repair you already met in lessons 1 and 3.",
        "checkpoint": "Why does a comma list of courses in one cell break querying?"
      },
      {
        "heading": "Second normal form: depend on the whole key",
        "explanation": "Second normal form, 2NF, applies when the key is composite. Every non-key column must depend on the whole key, not part of it. In results(student_id, course_code, student_name, score), student_name depends only on student_id, half the key, so it repeats on every result row. Moving student_name to students removes that repetition. Score genuinely depends on both student and course, so it stays. The test is always the functional dependency: student_id -> student_name, but (student_id, course_code) -> score.",
        "code": "students(id, name, department_id)\nresults(student_id, course_code, score)  -- name removed"
      },
      {
        "heading": "Third normal form: no facts about other facts",
        "explanation": "Third normal form, 3NF, removes transitive dependencies, where a non-key column determines another non-key column. In students(id, name, department, dept_head), department -> dept_head, so the head's name repeats for every student and can disagree, exactly the opening mess. Splitting out departments(id, name, head) stores the head once. The classic summary: every non-key column depends on the key, the whole key, and nothing but the key. Most operational schemas aim for 3NF, then denormalise deliberately, with evidence, only where reads demand it.",
        "output": "departments(id, name, head)\nstudents(id, name, department_id, level)\ncourses(code, title, units)\nresults(student_id, course_code, score)"
      }
    ],
    "workedExamples": [
      {
        "title": "Decomposing the wide result sheet",
        "prompt": "Take the opening sheet to 3NF, naming the functional dependencies you use.",
        "reasoning": [
          "student_id -> name, department; course_code -> title.",
          "department -> dept_head is transitive through students.",
          "(student_id, course_code) -> score is the only fact needing both."
        ],
        "solution": "departments(id, name, head); students(id, name, department_id); courses(code, title, units); results(student_id, course_code, score).",
        "result": "Changing the head updates one departments row, and every student shows the new head through the join.",
        "whyItWorks": "It works because each dependency now lives in the table whose key determines it."
      },
      {
        "title": "Spot and fix: deleting the last student deletes the course",
        "prompt": "In the wide sheet, removing Chiamaka's only CSC301 row also erases the fact that CSC301 exists. Spot the anomaly and fix it.",
        "reasoning": [
          "Course facts exist only as passengers on result rows.",
          "Deleting the last result for a course deletes the course itself: a deletion anomaly.",
          "Courses deserve their own table, independent of enrolments."
        ],
        "solution": "Store courses(code, title, units) separately, and let results reference course_code. Deleting a result row then touches nothing else.",
        "result": "CSC301 survives with zero results, and a new course can be recorded before anyone enrols, fixing the insertion anomaly too.",
        "whyItWorks": "The fix works because independent facts get independent homes, so lifecycles stop interfering."
      }
    ],
    "guided": [
      {
        "prompt": "A shop sheet repeats supplier name and supplier phone on every product row. Name the dependency and the split.",
        "hints": [
          "Knowing the supplier determines the phone.",
          "The phone does not depend on the product key.",
          "Give suppliers their own table."
        ],
        "solution": "supplier_id -> supplier_name, supplier_phone. Split into suppliers(id, name, phone) and products(id, name, supplier_id, price).",
        "explanation": "Updating a supplier phone touches one row, and products keep pointing at the supplier by id."
      }
    ],
    "misconceptions": [
      "Normalisation is about making tables small: it is about each fact having one home, whatever the table size.",
      "Repeating a value is always wrong: foreign keys repeat identity on purpose, facts must not repeat.",
      "3NF is the finish line for every system: it is the sound default, with measured exceptions for proven read patterns."
    ],
    "transfer": "Take a transport booking sheet with route, driver and driver phone repeated per ticket, name two dependencies, and decompose it to 3NF.",
    "recap": [
      "Anomalies are update, insertion and deletion failures caused by repeated facts.",
      "1NF demands single values, 2NF dependence on the whole key, 3NF no transitive dependencies.",
      "Functional dependencies decide where each column belongs.",
      "Next, keys and constraints make the DBMS enforce these designs."
    ]
  },
  "dbms-9": {
    "prerequisites": [
      "Lesson 8: normalisation to 3NF.",
      "Lesson 2: primary and foreign keys."
    ],
    "sections": [
      {
        "heading": "The enrolment for a student who does not exist",
        "explanation": "During registration a program bug inserts enrolments for student 99, who does not exist, and the timetable officer prints a class list with a ghost. Constraints are rules declared in the schema that the DBMS enforces on every write, whoever the writer is. They are integrity from lesson 1 made concrete. A constraint violation rejects the write with an error instead of storing nonsense quietly. Declaring rules once, in the schema, beats re-checking them in every program that touches the table.",
        "checkpoint": "Why is enforcing rules in the schema stronger than in one program?"
      },
      {
        "heading": "Primary key, unique and not null",
        "explanation": "A PRIMARY KEY uniquely identifies each row and forbids NULL. UNIQUE forbids duplicate values in a column such as email, while NOT NULL forbids missing values in columns that must always be known, such as name. In SQLite, and standard SQL, a UNIQUE column may hold several NULLs, because NULLs are not considered equal to each other. That suits optional emails: many students may lack one, but no two may share the same address. Composite primary keys, like enrolments(student_id, course_code), enforce uniqueness of the combination.",
        "code": "CREATE TABLE students (id INTEGER PRIMARY KEY, name TEXT NOT NULL, email TEXT UNIQUE, level INTEGER CHECK (level IN (100,200,300,400,500)));",
        "output": "INSERT duplicate id  -> UNIQUE constraint failed: students.id\nINSERT NULL name     -> NOT NULL constraint failed: students.name"
      },
      {
        "heading": "Foreign keys keep references honest",
        "explanation": "A FOREIGN KEY requires each referencing value to exist in the referenced table, so enrolments.student_id must match a real students.id. You may also declare what happens when the referenced row is deleted, such as RESTRICT to forbid it or CASCADE to delete children too, a choice with real consequences for result history. Honest SQLite warning: foreign key enforcement is off by default in each connection, and must be switched on with PRAGMA foreign_keys = ON. Without it, orphan rows insert silently, as verified in SQLite.",
        "code": "PRAGMA foreign_keys = ON;\nCREATE TABLE enrolments (student_id INTEGER REFERENCES students(id), course_code TEXT, PRIMARY KEY (student_id, course_code));",
        "output": "INSERT enrolment for student 99 -> FOREIGN KEY constraint failed"
      },
      {
        "heading": "CHECK rules and SQLite type affinity",
        "explanation": "A CHECK constraint tests a condition on each row, such as score BETWEEN 0 AND 100 or level in the allowed set. A CHECK passes when the condition is true or unknown, so a NULL score passes a range check, which is exactly what unmarked scripts need. SQLite also uses type affinity rather than strict types: an INTEGER column will still store the text 'hello' if conversion fails, unlike stricter databases. Constraints, not column types, are your reliable guardrails in SQLite, so declare them deliberately.",
        "code": "CREATE TABLE results (student_id INTEGER, course_code TEXT, score INTEGER CHECK (score BETWEEN 0 AND 100));",
        "output": "INSERT score 101 -> CHECK constraint failed: score BETWEEN 0 AND 100\nINSERT score NULL -> accepted, unmarked script"
      }
    ],
    "workedExamples": [
      {
        "title": "Constraining the running schema",
        "prompt": "Declare constraints so duplicate enrolments, ghost students and impossible levels are all rejected.",
        "reasoning": [
          "Composite primary key on enrolments stops the same course twice.",
          "Foreign keys on student_id and course_code stop ghosts.",
          "CHECK on level and score bounds the values, NOT NULL on name."
        ],
        "solution": "enrolments PRIMARY KEY (student_id, course_code) with both columns as foreign keys; students.level CHECK in (100,200,300,400,500); results.score CHECK between 0 and 100.",
        "result": "Each bad insert fails with a named constraint error, verified in SQLite with foreign_keys on.",
        "whyItWorks": "It works because every rule lives in the schema, so all programs inherit the same protection."
      },
      {
        "title": "Spot and fix: foreign keys declared but not enforced",
        "prompt": "A team declares REFERENCES students(id), yet orphan enrolments still insert in their SQLite app. Spot the fault and fix it.",
        "reasoning": [
          "The declaration exists, so the schema looks correct.",
          "SQLite leaves foreign key enforcement off per connection by default.",
          "Each connection must opt in before writing."
        ],
        "solution": "Run PRAGMA foreign_keys = ON immediately after opening every connection, then test an orphan insert.",
        "result": "Before the pragma the orphan inserts; after it, the same insert fails with FOREIGN KEY constraint failed. Both verified.",
        "whyItWorks": "The fix works because enforcement is a connection setting in SQLite, unlike most server databases."
      }
    ],
    "guided": [
      {
        "prompt": "A library copy must have a unique barcode, a title, and a condition of good, worn or damaged. Declare the constraints.",
        "hints": [
          "Barcode identifies the copy.",
          "Title must always exist.",
          "Condition has a fixed allowed set."
        ],
        "solution": "CREATE TABLE book_copies (barcode TEXT PRIMARY KEY, title TEXT NOT NULL, condition TEXT CHECK (condition IN ('good','worn','damaged')));",
        "explanation": "Duplicate barcodes, missing titles and invented conditions are all rejected by the schema itself."
      }
    ],
    "misconceptions": [
      "Declaring a foreign key in SQLite enforces it: enforcement needs PRAGMA foreign_keys = ON per connection.",
      "CHECK rejects NULL: a check passes on unknown, so NULL scores survive range checks by design.",
      "Column types guarantee stored types in SQLite: type affinity converts when it can and stores text otherwise."
    ],
    "transfer": "For hostel rooms, declare constraints preventing two students in one bed per session and a room capacity below one, and note the SQLite pragma you must set.",
    "recap": [
      "Constraints enforce integrity centrally on every write, whoever writes.",
      "Primary key, UNIQUE and NOT NULL protect identity and required values.",
      "Foreign keys protect references, CHECK bounds values, and SQLite needs its pragma and affinity caveats respected.",
      "Next, transactions group writes so multi-step operations succeed or fail together."
    ]
  },
  "dbms-10": {
    "prerequisites": [
      "Lesson 9: keys and constraints.",
      "Lesson 1: persistence and recovery."
    ],
    "sections": [
      {
        "heading": "Two students, one last seat",
        "explanation": "A shuttle to the motor park has one seat left. Adaeze and Bello both tap book at the same second, both screens say success, and one of them is standing at departure. A transaction is a group of database operations treated as one indivisible unit: either all of them take effect, or none do. Booking involves checking seats, reducing the count and recording the passenger. If those steps interleave carelessly between two bookings, the last seat sells twice. Transactions are how a DBMS prevents exactly that.",
        "checkpoint": "Which three steps must succeed or fail together in a booking?"
      },
      {
        "heading": "ACID, the four promises",
        "explanation": "ACID names four transaction guarantees. Atomicity: all steps happen or none. Consistency: the database moves from one rule-abiding state to another, constraints intact. Isolation: concurrent transactions do not see each other's half-finished work, as if they ran one after another. Durability: once committed, the result survives crashes and power loss. COMMIT makes a transaction's changes permanent and visible. ROLLBACK abandons them, restoring the prior state, which is what should happen when payment fails after a seat was tentatively held.",
        "code": "BEGIN;\nUPDATE trips SET seats_left = seats_left - 1 WHERE id = 1;\nINSERT INTO bookings (trip_id, student_id) VALUES (1, 1);\nCOMMIT;"
      },
      {
        "heading": "The interleaving that oversells",
        "explanation": "Without protection, this interleaving oversells: Adaeze reads seats_left as 1, Bello reads seats_left as 1, Adaeze writes 0 and books, Bello writes 0 and books. Both read before either wrote, so both believed a seat existed. The fault is checking and acting in separate steps on stale information. Fixes make check and claim atomic: a single conditional update, or locking the row inside a transaction so the second booking waits and then re-reads the true value. In SQLite, BEGIN IMMEDIATE takes the write lock early, and a second writer gets database is locked until the first commits, as verified with two connections.",
        "output": "A reads seats_left = 1\nB reads seats_left = 1\nA books, writes 0\nB books, writes 0   -- oversold"
      },
      {
        "heading": "The conditional update pattern",
        "explanation": "The cleanest fix is one statement that claims only if a seat remains: UPDATE trips SET seats_left = seats_left - 1 WHERE id = 1 AND seats_left > 0. Then inspect how many rows changed. One row means the seat is yours, zero rows means sold out, and no separate read can go stale in between. Wrap that update and the booking insert in one transaction, committing only when the claim succeeded. A CHECK that seats_left never goes below zero is a second line of defence, not the main mechanism.",
        "code": "UPDATE trips SET seats_left = seats_left - 1 WHERE id = 1 AND seats_left > 0;",
        "output": "first claim: 1 row changed, seats_left = 0\nsecond claim: 0 rows changed, sold out"
      }
    ],
    "workedExamples": [
      {
        "title": "Booking the last seat safely",
        "prompt": "Write the booking steps for Adaeze claiming the final seat, and say what Bello's attempt returns.",
        "reasoning": [
          "Claim with the conditional update so check and decrement are one step.",
          "Insert the booking only if exactly one row changed.",
          "Commit both together, or roll back if anything fails."
        ],
        "solution": "BEGIN; conditional UPDATE as above; if 1 row changed, INSERT booking and COMMIT; else ROLLBACK and report sold out.",
        "result": "Adaeze books successfully. Bello's identical claim changes 0 rows and he is told the shuttle is full. Verified in SQLite.",
        "whyItWorks": "It works because the seat count itself arbitrates: only one claim can move it from 1 to 0."
      },
      {
        "title": "Spot and fix: read, decide, write",
        "prompt": "Code reads seats_left, checks it is above zero in the program, then decrements and inserts. Under load the shuttle oversells. Spot the fault and fix it.",
        "reasoning": [
          "The read and the write are separate moments, so another booking fits between them.",
          "Both programs pass the check on the same stale value.",
          "Move the condition into the update itself, or lock the row in a transaction."
        ],
        "solution": "Replace the sequence with the conditional UPDATE and a row-count check inside one transaction with the booking insert.",
        "result": "Concurrent claims now produce one success and one clean sold-out, never two bookings for one seat.",
        "whyItWorks": "The fix works because the database evaluates the condition at write time, not on yesterday's read."
      }
    ],
    "guided": [
      {
        "prompt": "A shop must decrement stock and record a sale together. Sketch the transaction and the sold-out test.",
        "hints": [
          "Claim stock conditionally on quantity available.",
          "Check rows changed before recording the sale.",
          "Commit or roll back as one unit."
        ],
        "solution": "BEGIN; UPDATE products SET stock = stock - 1 WHERE id = ? AND stock > 0; if 1 row changed, INSERT the sale and COMMIT, else ROLLBACK.",
        "explanation": "Stock and sales record can never disagree, and the last item cannot be sold twice."
      }
    ],
    "misconceptions": [
      "Transactions are only for banking: any multi-step write, from enrolment to stock, needs all-or-nothing behaviour.",
      "Checking in program code then writing is safe if you check carefully: the gap between check and write is where races live.",
      "Rollback undoes committed work: it abandons uncommitted work, committed changes need a compensating action."
    ],
    "transfer": "For hostel bed allocation, write the claim statement for the last bed in a room and describe what the second applicant's attempt returns.",
    "recap": [
      "A transaction is all-or-nothing, with ACID as its four guarantees.",
      "COMMIT publishes, ROLLBACK abandons, and isolation hides half-finished work.",
      "The last-seat race is fixed by atomic conditional updates or locking, never by careful reading.",
      "Next, indexes make lookups fast, at a price paid on every write."
    ]
  },
  "dbms-11": {
    "prerequisites": [
      "Lesson 6: joins match rows by key.",
      "Lesson 5: filtering with WHERE."
    ],
    "sections": [
      {
        "heading": "Finding one student among forty thousand",
        "explanation": "Registration week, and the portal searches enrolments for one student among hundreds of thousands of rows. Without help, the DBMS reads every row to find the matches: a full table scan. An index is a separate sorted structure, usually a B-tree, mapping column values to the rows holding them, like the index at the back of a textbook. Looking up a value then means walking the tree to the matching entries instead of reading the whole table. Primary keys and unique columns are indexed automatically.",
        "code": "CREATE INDEX idx_enrolments_student ON enrolments(student_id);",
        "output": "EXPLAIN QUERY PLAN ... WHERE student_id = 1\nSEARCH enrolments USING INDEX idx_enrolments_student (student_id=?)"
      },
      {
        "heading": "The trade-off: faster reads, slower writes",
        "explanation": "Every index must be maintained on each insert, update and delete, and it consumes storage. A table with six indexes pays six small updates for every enrolment written during the registration rush. Indexes are therefore bought with write speed and disk, and should serve real, frequent queries: foreign key columns used in joins, columns filtered in WHERE, and columns sorted in ORDER BY. Indexing everything is not caution, it is a tax on every write for lookups nobody runs. Measure the queries you actually have.",
        "checkpoint": "Which columns in enrolments earn an index first, and why?"
      },
      {
        "heading": "Composite indexes and column order",
        "explanation": "A composite index covers several columns in a stated order, like a phone book sorted by surname then first name. An index on students(department, level) serves searches on department alone, and on department plus level, but not level alone, because level values are only sorted within each department. This leftmost-prefix rule means column order is a design decision: put the column used in equality filters first, and the range or sort column after. In SQLite, the plan confirms it: department and level together use the index, level alone scans.",
        "code": "CREATE INDEX idx_students_dept_level ON students(department, level);",
        "output": "SEARCH students USING INDEX idx_students_dept_level (department=? AND level=?)\nSCAN students  -- for level alone"
      },
      {
        "heading": "Selectivity decides whether an index helps",
        "explanation": "Selectivity is how narrowly a value picks out rows. An id matches one row, highly selective. A level of 200 matches a quarter of all students, weakly selective, and the DBMS may judge a scan cheaper than thousands of index lookups. That judgement is healthy: indexes shine for rare values and joins, not for slicing a table into a few fat groups. Honest practice is to check the query plan, lesson 12, rather than assume an index is used. No index rescues a query that genuinely needs most of the table.",
        "checkpoint": "Why might the DBMS ignore an index on level for level = 200?"
      }
    ],
    "workedExamples": [
      {
        "title": "Indexing the enrolment lookups",
        "prompt": "The portal constantly asks for one student's enrolments and one course's class list. Choose indexes.",
        "reasoning": [
          "Both questions filter enrolments by a foreign key.",
          "student_id lookups and course_code lookups are different access paths.",
          "One composite index cannot serve the second column alone, per the leftmost-prefix rule."
        ],
        "solution": "CREATE INDEX idx_enrolments_student ON enrolments(student_id); CREATE INDEX idx_enrolments_course ON enrolments(course_code);",
        "result": "Both lookups become SEARCH USING INDEX in the query plan instead of SCAN, verified in SQLite for student_id.",
        "whyItWorks": "It works because each frequent filter gets a sorted path straight to its matching rows."
      },
      {
        "title": "Spot and fix: indexing every column just in case",
        "prompt": "A developer indexes every column of students, including name, level and department separately, and registration inserts crawl. Spot the fault and fix it.",
        "reasoning": [
          "Each index taxes every insert and update during the busiest week.",
          "Weakly selective columns like level rarely benefit anyway.",
          "No query evidence supports most of these indexes."
        ],
        "solution": "Drop indexes no real query uses. Keep the primary key, a unique index on email, and a composite (department, level) if that filter is genuinely frequent.",
        "result": "Writes speed up, storage shrinks, and the queries that matter keep their fast paths.",
        "whyItWorks": "The fix works because indexes are purchased per query pattern, not sprinkled as insurance."
      }
    ],
    "guided": [
      {
        "prompt": "Library loans are searched by student, and by copy for returns. Which indexes do you create?",
        "hints": [
          "Two different filter columns, two access paths.",
          "Foreign keys used in lookups earn indexes.",
          "Avoid indexing dates nobody filters by."
        ],
        "solution": "Indexes on loans(student_id) and loans(copy_id). Add returned_on only if overdue reports filter on it often, possibly composite (returned_on, borrowed_on).",
        "explanation": "Both desk operations, a student's loans and a copy's history, become direct lookups."
      }
    ],
    "misconceptions": [
      "Indexes speed up everything: they speed selected reads while slowing every write and using storage.",
      "Column order in a composite index is cosmetic: the leftmost-prefix rule makes order decisive.",
      "If an index exists the DBMS must use it: it may choose a scan when selectivity is poor, correctly."
    ],
    "transfer": "For a shop orders table searched by customer and by order date, propose indexes, state the column order reasoning, and name one index you would refuse.",
    "recap": [
      "An index is a sorted map from values to rows, avoiding full scans for selective lookups.",
      "Each index costs write time and storage, so it must serve a real query.",
      "Composite order follows the leftmost-prefix rule, and selectivity decides usefulness.",
      "Next, query performance: reading EXPLAIN plans, killing N+1 queries, and paginating honestly."
    ]
  },
  "dbms-12": {
    "prerequisites": [
      "Lesson 11: indexes, composite order and selectivity.",
      "Lesson 6: joins and row multiplication."
    ],
    "sections": [
      {
        "heading": "The page that loads in nine seconds",
        "explanation": "The class list page takes nine seconds during registration, and everyone blames the network. Query performance work starts by measuring where time actually goes: how many queries ran, how long each took, and what plan each followed. Guessing leads to indexes nobody needs. The usual culprits are few: a missing index forcing scans, far more queries than the page needs, and fetching far more rows than the page shows. This lesson gives you the tools to find which one you have, with evidence.",
        "checkpoint": "What three measurements would you take before changing anything?"
      },
      {
        "heading": "EXPLAIN shows the plan, not a promise",
        "explanation": "EXPLAIN asks the DBMS how it intends to execute a query. In SQLite, EXPLAIN QUERY PLAN prints lines such as SCAN students, meaning every row is read, or SEARCH enrolments USING INDEX idx_enrolments_student (student_id=?), meaning a direct lookup. Those exact lines were produced by SQLite for this lesson. A SCAN on a small table is fine, a SCAN on enrolments filtered by student is a missing index. Plans describe the method, not a guaranteed time, so never quote invented millisecond figures. Measure real timings on realistic data volumes.",
        "code": "EXPLAIN QUERY PLAN SELECT * FROM enrolments WHERE student_id = 1;",
        "output": "SEARCH enrolments USING INDEX idx_enrolments_student (student_id=?)\n-- without the index: SCAN enrolments"
      },
      {
        "heading": "The N+1 problem: one query becomes hundreds",
        "explanation": "N+1 means one query fetches a list, then the program runs one extra query per item: fetch 200 students, then 200 queries for their enrolments. Each query is fast alone, but 201 round trips are not. The fix is usually one join, or one query with IN over all the ids, letting the database do the matching it is built for. ORMs, libraries that map tables to objects, hide this pattern behind innocent-looking loops, so counting queries per page is a habit worth forming early.",
        "code": "-- one query instead of 201:\nSELECT s.name, e.course_code FROM students s JOIN enrolments e ON e.student_id = s.id ORDER BY s.name, e.course_code;"
      },
      {
        "heading": "Pagination without lying to the reader",
        "explanation": "Pagination shows results a page at a time. LIMIT 2 OFFSET 2 returns rows three and four, but the DBMS still walks past the skipped rows, so deep pages get slower, and rows inserted between page views shift everything, repeating or skipping entries. Keyset pagination instead remembers the last id seen and asks for id greater than that, ordered by id, which stays fast with an index and stable under inserts. Either way, pagination needs the deterministic ORDER BY with tie-breaker from lesson 5, or pages cannot be trusted.",
        "code": "SELECT id, name FROM students WHERE id > 2 ORDER BY id LIMIT 2;",
        "output": "id | name\n3  | Chiamaka Eze\n4  | Damilola Ade"
      }
    ],
    "workedExamples": [
      {
        "title": "Diagnosing the slow class list",
        "prompt": "A class list runs 201 queries and scans enrolments each time. Produce a diagnosis and fix, in order.",
        "reasoning": [
          "Count queries first: 201 signals N+1 before anything else.",
          "Check the plan for SCAN on the enrolments filter.",
          "Fix the query shape, then the index, then re-measure."
        ],
        "solution": "Replace the loop with one join of students to enrolments, ensure an index on enrolments(student_id), and confirm SEARCH USING INDEX in the plan.",
        "result": "One query, indexed lookup, and a plan line proving the method changed. No timing claimed without measurement.",
        "whyItWorks": "It works because it removes both multipliers: query count and rows read per query."
      },
      {
        "title": "Spot and fix: OFFSET to page five thousand",
        "prompt": "An admin page uses LIMIT 20 OFFSET 100000 and crawls, while new registrations make rows repeat across pages. Spot the faults and fix them.",
        "reasoning": [
          "OFFSET walks and discards 100000 rows on every request.",
          "Inserts shift positions, so offset pages repeat and skip rows.",
          "Ordering without a tie-breaker makes page boundaries unstable."
        ],
        "solution": "Use keyset pagination: WHERE id > last_seen_id ORDER BY id LIMIT 20, carrying the last id between pages.",
        "result": "Each page is an indexed lookup from a stable marker, unaffected by inserts behind it. Verified pattern in SQLite.",
        "whyItWorks": "The fix works because it seeks by value instead of counting from the start every time."
      }
    ],
    "guided": [
      {
        "prompt": "A results page for one course is slow. List your first three checks and the evidence each gives.",
        "hints": [
          "How many queries ran?",
          "What does the plan say?",
          "How many rows came back versus shown?"
        ],
        "solution": "Count queries for N+1, run EXPLAIN QUERY PLAN looking for SCAN on results, and compare rows fetched with rows displayed for missing pagination.",
        "explanation": "Each check names a culprit with evidence, so the fix targets the real cost instead of a guess."
      }
    ],
    "misconceptions": [
      "Adding an index fixes any slow page: N+1 and over-fetching stay slow with perfect indexes.",
      "EXPLAIN timings from a tiny sample predict production: plans show method, timings need realistic volume.",
      "OFFSET pagination is stable and free: deep offsets cost more and inserts shift the pages."
    ],
    "transfer": "Take any slow list you have built, count its queries, read its plan, and state whether the fix is a join, an index, or keyset pagination, with the evidence.",
    "recap": [
      "Measure first: query count, plan lines, and rows fetched versus shown.",
      "EXPLAIN QUERY PLAN separates SCAN from SEARCH USING INDEX honestly.",
      "N+1 is cured by joins or IN, deep OFFSET by keyset pagination with a tie-breaker.",
      "You have finished the DBMS course: revisit lesson 1 and redesign a campus system end to end."
    ]
  },
  "web-db-1": {
    "prerequisites": [
      "You can open an HTML file in a browser and recognise opening and closing tags.",
      "You know that CSS changes appearance, while HTML should describe meaning."
    ],
    "sections": [
      {
        "heading": "A result page that only looks right",
        "explanation": "A student opens the result checker on a phone, zooms in, and taps what looks like a button, but nothing happens for a classmate using a screen reader, which is software that reads page structure aloud. The page was built from generic div elements styled to look correct. Semantic HTML means choosing elements for what content is, not how it looks, so tools can understand headings, navigation, and actions without guessing from colours.",
        "code": "<!DOCTYPE html>\n<html lang=\"en\">\n<head>\n  <meta charset=\"utf-8\">\n  <meta name=\"viewport\" content=\"width=device-width, initial-scale=1\">\n  <title>Semester results</title>\n</head>\n<body>\n  <main>\n    <h1>Semester results</h1>\n    <p>Select a session to view your grades.</p>\n  </main>\n</body>\n</html>",
        "checkpoint": "Why can a page look correct yet still be hard to use with a keyboard or screen reader?"
      },
      {
        "heading": "Landmarks and heading order",
        "explanation": "Landmarks such as header, nav, main, and footer let users jump around a page. Use one main, nav for navigation links, and header or footer for opening or closing material. Headings form an outline: h1 names the page, h2 names sections, h3 sits under them. Do not skip levels for a smaller font; CSS controls size, heading level shows hierarchy.",
        "code": "<header>\n  <p>Lordic Campus</p>\n  <nav aria-label=\"Primary\">\n    <a href=\"/courses\">Courses</a>\n    <a href=\"/results\">Results</a>\n  </nav>\n</header>\n<main>\n  <h1>Results</h1>\n  <section aria-labelledby=\"current-heading\">\n    <h2 id=\"current-heading\">Current session</h2>\n    <p>Eight courses are available.</p>\n  </section>\n</main>",
        "checkpoint": "If a section title looks too large, should you change h2 to h4 or change its CSS?"
      },
      {
        "heading": "Choose the element that matches the job",
        "explanation": "Use article for a self-contained hostel notice, section for a themed part, lists for list items, and table only for tabular data. A link navigates to another place, while a button performs an action on the current page, such as opening a dialog or submitting a form. This gives keyboard focus and announced roles for free, instead of recreating them on a div.",
        "code": "<article>\n  <h2>Hostel allocation opens Monday</h2>\n  <p>Applications close on Friday at 4 p.m.</p>\n  <a href=\"/hostel/apply\">Apply for a hostel space</a>\n</article>\n<button type=\"button\" id=\"refresh-results\">Refresh results</button>",
        "checkpoint": "Which element fits moving to a payment page, and which fits recalculating a total on this page?"
      },
      {
        "heading": "Text alternatives and descriptive links",
        "explanation": "Images need alt text giving their purpose: a chart needs its key message, decoration can have empty alt text. Link text should describe the destination, so write Download the timetable, not Click here repeated ten times. Set lang, give each page a specific title, and keep source order meaningful if CSS fails.",
        "code": "<img src=\"campus-map.png\" alt=\"Map showing the library beside the main gate\">\n<img src=\"divider.png\" alt=\"\">\n<a href=\"/files/timetable.pdf\">Download the second semester timetable (PDF)</a>",
        "checkpoint": "What alt text would you give a purely decorative border image, and why?"
      }
    ],
    "workedExamples": [
      {
        "title": "Mark up a hostel notice",
        "prompt": "Turn a notice with a title, deadline, eligibility list, and application link into meaningful HTML.",
        "reasoning": [
          "The notice can stand alone, so article fits.",
          "The deadline is a date, so time can carry a machine-readable value.",
          "Eligibility items form a list, not separate paragraphs with typed bullets."
        ],
        "solution": "<article>\n  <h2>Hostel applications</h2>\n  <p>Apply before <time datetime=\"2026-09-18\">18 September 2026</time>.</p>\n  <ul>\n    <li>Returning students may apply.</li>\n    <li>Fees must be cleared before allocation.</li>\n  </ul>\n  <a href=\"/hostel/apply\">Start a hostel application</a>\n</article>",
        "result": "A screen reader can announce the heading, list length, date, and link purpose in order.",
        "whyItWorks": "Each element states its role in the document, so presentation can change without losing meaning."
      },
      {
        "title": "Spot and fix: clickable divs and vague links",
        "prompt": "Fix this mistake: a div acts as a button, an image has no alt attribute, and three links all say Click here.",
        "reasoning": [
          "A div has no native button behaviour or keyboard focus.",
          "Missing alt leaves the image purpose unknown, unlike deliberately empty alt for decoration.",
          "Repeated vague link text gives no destination when links are listed out of context."
        ],
        "solution": "<button type=\"button\">Save application</button>\n<img src=\"library.jpg\" alt=\"Students reading in the university library\">\n<a href=\"/fees\">View school fees</a>\n<a href=\"/hostel\">View hostel charges</a>",
        "result": "Keyboard users can reach and activate Save, and each link announces where it goes.",
        "whyItWorks": "Native elements supply behaviour and meaning that styling alone cannot provide."
      }
    ],
    "guided": [
      {
        "prompt": "Mark up a shop product with a name, price, short description, stock list, and a button that adds it to a cart. Do not use a table.",
        "hints": [
          "Ask whether the product could stand alone in search results or a feed.",
          "Price is data, but it is not tabular unless compared in rows and columns.",
          "Adding to a cart is an action, so choose the action element."
        ],
        "solution": "<article>\n  <h2>Notebook, 200 pages</h2>\n  <p>Price: NGN 1,500</p>\n  <p>Hard cover with ruled pages.</p>\n  <ul><li>In stock at the campus shop</li></ul>\n  <button type=\"button\">Add notebook to cart</button>\n</article>",
        "explanation": "Article groups the product, the list carries stock details, and button matches the cart action."
      }
    ],
    "misconceptions": [
      "Semantic HTML is not about using many different tags; a wrong article or section is still confusing.",
      "A div with a click handler is not equivalent to a button for keyboard and assistive technology users.",
      "Empty alt text is a deliberate choice for decoration, while a missing alt attribute leaves meaning uncertain."
    ],
    "transfer": "Replace layout-only divs on a notice page where a landmark, list, link, or button states the real job, then tab through it.",
    "recap": [
      "Semantic elements describe meaning, while CSS describes presentation.",
      "Landmarks and ordered headings create a navigable document outline.",
      "Links navigate and buttons act, with native keyboard behaviour included.",
      "Next, CSS layout and responsiveness will style this structure for phones and larger screens."
    ]
  },
  "web-db-2": {
    "prerequisites": [
      "You can write semantic HTML with headings, lists, links, and buttons.",
      "You know a CSS rule has a selector, properties, and values."
    ],
    "sections": [
      {
        "heading": "A shop page squeezed onto a phone",
        "explanation": "A campus shop page designed on a laptop forces students to scroll sideways on a phone, wasting time and data while prices hide off-screen. Responsive design means layout adapts to available width instead of assuming one screen. Start with a viewport meta element, fluid widths, and readable text, then enhance for wider screens. A layout working at 360 pixels and growing gracefully beats a shrunk desktop canvas.",
        "code": "<meta name=\"viewport\" content=\"width=device-width, initial-scale=1\">\n<style>\n  img { max-width: 100%; height: auto; }\n  .page { width: min(70rem, 100% - 2rem); margin-inline: auto; }\n</style>",
        "checkpoint": "Why is designing the narrow layout first usually safer for a student portal?"
      },
      {
        "heading": "Cascade, specificity, and inheritance",
        "explanation": "The cascade is the set of rules browsers use when several declarations target one element. Later rules can override earlier rules of equal specificity, which is a measure of selector strength: an id selector beats a class, and a class beats an element name. Some properties, such as color and font-family, inherit from parent to child, while margin and border do not. Prefer classes over ids, keep selectors short, and avoid !important, which makes later fixes unpredictable.",
        "code": ".notice { color: #334155; }\n.notice.urgent { color: #991b1b; }\nmain { font-family: system-ui, sans-serif; }",
        "checkpoint": "Two rules set a paragraph colour. What decides the winner before source order is considered?"
      },
      {
        "heading": "The box model and spacing",
        "explanation": "Every element is a box made of content, padding inside the border, the border itself, and margin outside it. With box-sizing: border-box, a declared width includes padding and border, which makes percentage columns far easier to predict. Use padding inside cards, margin or gap between components, and rem units. Avoid fixed heights that clip enlarged text.",
        "code": "* { box-sizing: border-box; }\n.card {\n  width: 100%;\n  padding: 1rem;\n  border: 1px solid #cbd5e1;\n  border-radius: 0.75rem;\n}",
        "checkpoint": "A card is 300px wide with 20px padding each side. Under border-box, how wide is its content area before borders?"
      },
      {
        "heading": "Flexbox, grid, and breakpoints",
        "explanation": "Flexbox lays items along one direction, such as a navigation row that wraps, while grid controls rows and columns together, such as course cards. Use gap instead of margins on every child, align items deliberately, and let tracks shrink with minmax. A breakpoint is a width where layout changes through a media query. Choose it where content fails, not from a phone brand list. Test long names and large text.",
        "code": ".courses {\n  display: grid;\n  grid-template-columns: repeat(auto-fit, minmax(15rem, 1fr));\n  gap: 1rem;\n}\n.toolbar { display: flex; flex-wrap: wrap; gap: 0.75rem; }\n@media (max-width: 40rem) {\n  .toolbar { flex-direction: column; align-items: stretch; }\n}",
        "checkpoint": "Would you choose flex or grid for a two-dimensional timetable, and why?"
      }
    ],
    "workedExamples": [
      {
        "title": "Responsive course cards",
        "prompt": "Make course cards stack on a phone and form columns when space allows, without fixed card widths.",
        "reasoning": [
          "Grid can create as many columns as fit.",
          "minmax sets a readable minimum and lets tracks share extra space.",
          "auto-fit collapses empty tracks when few cards exist."
        ],
        "solution": ".courses { display: grid; gap: 1rem; grid-template-columns: repeat(auto-fit, minmax(min(16rem, 100%), 1fr)); }\n.course { padding: 1rem; border: 1px solid #cbd5e1; }",
        "result": "One column appears on a narrow phone, then two or more columns appear as width grows.",
        "whyItWorks": "Fluid tracks respond to container space, so no device-specific widths are hard-coded."
      },
      {
        "title": "Spot and fix: fixed width and clipped text",
        "prompt": "Fix a card set to width: 900px, height: 120px, and overflow: hidden that breaks on phones and hides long titles.",
        "reasoning": [
          "A fixed 900px width overflows smaller viewports.",
          "Fixed height plus hidden overflow can clip enlarged or wrapped text.",
          "A maximum width with fluid width keeps large screens tidy without forcing small ones."
        ],
        "solution": ".card { width: 100%; max-width: 56rem; min-height: 7.5rem; padding: 1rem; box-sizing: border-box; }",
        "result": "The card fits the phone, grows to a sensible limit, and expands when text needs more room.",
        "whyItWorks": "Constraints should guide layout, not imprison content that varies by user and device."
      }
    ],
    "guided": [
      {
        "prompt": "Lay out a hostel toolbar with a search field and two buttons so it wraps neatly on a phone.",
        "hints": [
          "Flexbox suits a one-direction toolbar.",
          "Allow wrapping before items squeeze.",
          "Give the search field a flexible basis and a minimum width of zero."
        ],
        "solution": ".toolbar { display: flex; flex-wrap: wrap; gap: 0.75rem; }\n.toolbar input { flex: 1 1 14rem; min-width: 0; }\n.toolbar button { flex: 0 1 auto; }",
        "explanation": "Flex items share one row when space allows and wrap instead of overflowing. min-width: 0 lets the input shrink below its default size."
      }
    ],
    "misconceptions": [
      "Responsive design is not just shrinking a desktop page; order, tap targets, and text size must still work.",
      "Flexbox and grid are partners: flex suits one direction, grid suits rows and columns together.",
      "More specific selectors are not better selectors; they often make maintenance harder."
    ],
    "transfer": "Resize a course portal page slowly from desktop to phone width and note the exact widths where navigation, cards, and tables begin to fail. Fix those points with fluid sizing before adding media queries.",
    "recap": [
      "The cascade resolves competing declarations through origin, specificity, and order.",
      "border-box makes widths include padding and border.",
      "Flexbox handles one direction, grid handles two, and gap separates items cleanly.",
      "Next, JavaScript and DOM events will make this layout respond to user actions."
    ]
  },
  "web-db-3": {
    "prerequisites": [
      "You can write variables, functions, arrays, objects, and conditionals in JavaScript.",
      "You can select HTML elements by id or class in a simple page."
    ],
    "sections": [
      {
        "heading": "A cart total that must react",
        "explanation": "A student taps Add on a shop page and expects the cart count and total to change immediately, without reloading and spending more data. JavaScript runs in the browser and can respond to events, which are signals such as clicks, input, and form submission. The Document Object Model, or DOM, is the browser live object representation of the page. Your script reads state, which is the data that describes the current situation, then updates the DOM to match it.",
        "code": "const prices = [1500, 800, 2500];\nconst total = prices.reduce((sum, price) => sum + price, 0);\nconsole.log(total);",
        "output": "4800",
        "checkpoint": "In the cart example, what is state and what is merely its display?"
      },
      {
        "heading": "Selecting elements safely",
        "explanation": "Use document.querySelector for one element and querySelectorAll for a list. A selector can return null when markup changes or the script runs too early, so guard important elements before adding listeners or reading values. Load scripts with defer or place them after the elements they need, so parsing finishes first. Prefer textContent for plain text because it does not interpret markup. Reserve innerHTML for trusted, carefully built HTML, since inserting user text as HTML can create a cross-site scripting hole.",
        "code": "const button = document.querySelector(\"#add-notebook\");\nconst count = document.querySelector(\"#cart-count\");\nif (button && count) {\n  button.addEventListener(\"click\", () => {\n    count.textContent = String(Number(count.textContent || \"0\") + 1);\n  });\n}",
        "checkpoint": "What error appears if querySelector returns null and you call addEventListener on it?"
      },
      {
        "heading": "Events, delegation, and form input",
        "explanation": "addEventListener registers a handler function for an event. The event object carries details such as target, the element where the event began. Event delegation attaches one listener to a parent and checks which child was clicked, which helps when list items are added later. For inputs, listen to input for immediate feedback and submit on the form for final handling. Call preventDefault only when you truly intend to stop navigation or submission and will handle the work yourself.",
        "code": "const list = document.querySelector(\"#course-list\");\nif (list) {\n  list.addEventListener(\"click\", (event) => {\n    const button = event.target.closest(\"button[data-course]\");\n    if (!button) return;\n    console.log(\"Selected\", button.dataset.course);\n  });\n}",
        "checkpoint": "Why does delegation keep working for buttons added after page load?"
      },
      {
        "heading": "Render from state, not from scattered edits",
        "explanation": "Keep one source of truth, such as an array of cart items, and write a render function that redraws count and total from it. Scattered code that increments a label here and edits a total there soon disagrees with itself, especially after removal or quantity changes. Derive values with functions, format money at display time, and store amounts as integer kobo where possible to avoid floating point surprises. Then test empty, one item, many items, and removal back to zero.",
        "code": "const cart = [{ name: \"Notebook\", kobo: 150000, qty: 2 }, { name: \"Pen\", kobo: 50000, qty: 1 }];\nconst totalKobo = cart.reduce((sum, item) => sum + item.kobo * item.qty, 0);\nconsole.log(totalKobo, (totalKobo / 100).toFixed(2));",
        "output": "350000 3500.00",
        "checkpoint": "Why is storing NGN 1,500 as 150000 kobo safer than storing 1500.00 naira?"
      }
    ],
    "workedExamples": [
      {
        "title": "Filter courses as the student types",
        "prompt": "Given course titles, show only those containing the search text, ignoring case.",
        "reasoning": [
          "Normalise both sides to lower case.",
          "Filter returns a new array and leaves the source unchanged.",
          "Trim spaces so accidental leading spaces do not hide every course."
        ],
        "solution": "const courses = [\"Web Technologies\", \"Databases\", \"Operating Systems\"];\nconst query = \" data \";\nconst matches = courses.filter((title) => title.toLowerCase().includes(query.trim().toLowerCase()));\nconsole.log(matches);",
        "result": "[ \"Databases\" ]",
        "whyItWorks": "Filtering from the full source list each time prevents results from shrinking permanently after one search."
      },
      {
        "title": "Spot and fix: unsafe and fragile DOM update",
        "prompt": "Fix code that sets result.innerHTML from a student name and assumes the element always exists.",
        "reasoning": [
          "User text inserted with innerHTML can be parsed as markup and script-like content.",
          "A missing element would throw and stop later script work.",
          "textContent displays the characters without interpreting them."
        ],
        "solution": "const result = document.querySelector(\"#result\");\nconst studentName = \"<img src=x onerror=alert(1)>\";\nif (result) result.textContent = `Welcome, ${studentName}`;",
        "result": "The literal characters appear as text, and no image element or error handler is created.",
        "whyItWorks": "textContent separates data from markup, and the null guard keeps the rest of the page working."
      }
    ],
    "guided": [
      {
        "prompt": "Write a function that counts selected courses and returns a message such as 3 courses selected, with correct singular wording.",
        "hints": [
          "Derive the count from the array length.",
          "Handle one as a special case.",
          "Return the message instead of touching the DOM, so it is easy to test."
        ],
        "solution": "function selectionMessage(selected) {\n  const n = selected.length;\n  return `${n} course${n === 1 ? \"\" : \"s\"} selected`;\n}\nconsole.log(selectionMessage([\"Web\"]));\nconsole.log(selectionMessage([\"Web\", \"Databases\"]));",
        "explanation": "Pure logic can be tested in Node, then a separate render step writes the returned message with textContent."
      }
    ],
    "misconceptions": [
      "JavaScript in the browser can improve feedback, but it cannot be trusted to enforce prices or permissions.",
      "Updating labels directly in many places is not the same as managing state.",
      "innerHTML is not a harmless shortcut for user-supplied text."
    ],
    "transfer": "Rebuild a small hostel room picker so one array holds selected rooms, one render function updates count and total, and removing every room returns the page to a clean empty state.",
    "recap": [
      "Events signal user actions, and handlers respond to them.",
      "Guard DOM selections because querySelector can return null.",
      "Delegation handles current and future children through a parent listener.",
      "Next, HTTP will explain how the browser asks a server for data and actions."
    ]
  },
  "web-db-4": {
    "prerequisites": [
      "You know the browser loads HTML, CSS, and JavaScript from a server.",
      "You can read a URL and identify its path and query string."
    ],
    "sections": [
      {
        "heading": "Why the result checker waits",
        "explanation": "When a student submits a matriculation number, the browser sends an HTTP request and waits for an HTTP response. HTTP, the HyperText Transfer Protocol, is the request and response contract between client and server. A request has a method, a target path, headers with metadata, and sometimes a body. A response has a status code, headers, and a body. Each request is separate, so the server must identify the user again, usually through a session cookie, rather than remembering the previous request by magic.",
        "code": "GET /api/results?session=2025-2026 HTTP/1.1\nHost: portal.example.edu\nAccept: application/json",
        "checkpoint": "Which parts of that request name the action, the resource, and the desired format?"
      },
      {
        "heading": "Methods carry meaning",
        "explanation": "GET retrieves data and should not change server state, so it is safe to retry and bookmark. POST creates a resource or starts an action such as submitting an application. PUT replaces a resource, PATCH changes part of it, and DELETE removes it. Query strings suit filters such as session or page, while sensitive values belong in headers or bodies over HTTPS, never in a URL that may be logged or shared. Choosing the wrong method confuses caches, clients, and anyone reading server logs.",
        "code": "POST /api/hostel-applications HTTP/1.1\nHost: portal.example.edu\nContent-Type: application/json\n\n{\"roomType\":\"four-bed\",\"session\":\"2026-2027\"}",
        "checkpoint": "Why should viewing results use GET, while submitting a hostel application uses POST?"
      },
      {
        "heading": "Status codes tell the outcome family",
        "explanation": "Status codes are three-digit results. 200 means success, 201 means a resource was created, and 204 means success with no body. Client errors include 400 for malformed or invalid input, 401 when authentication is missing or invalid, 403 when an authenticated user is not allowed, 404 when the resource is not found, and 409 when the request conflicts with current state, such as a room already taken. 500 means the server failed unexpectedly and should not expose internal details.",
        "code": "HTTP/1.1 201 Created\nContent-Type: application/json\nLocation: /api/hostel-applications/1042\n\n{\"id\":1042,\"status\":\"pending\"}",
        "checkpoint": "A logged-in student tries to view another student result. Is 401 or 403 the better fit?"
      },
      {
        "heading": "Headers, bodies, and caching",
        "explanation": "Headers describe the message: Content-Type states the body format, Accept states what the client can handle, Authorization carries credentials where used, and Set-Cookie asks the browser to store a cookie. Bodies carry JSON, form fields, or HTML. Caching headers can save data costs for static files, but private results must not be stored in shared caches. A clear contract documents method, path, required fields, success body, and error body, so frontend and backend developers stop guessing and blaming each other.",
        "code": "HTTP/1.1 200 OK\nContent-Type: application/json\nCache-Control: private, no-store\n\n{\"matricNumber\":\"CSC/2024/001\",\"cgpa\":3.82}",
        "checkpoint": "Why is no-store appropriate for a private result response but wasteful for a logo?"
      }
    ],
    "workedExamples": [
      {
        "title": "Design a course list exchange",
        "prompt": "Show a request for page two of courses and a successful JSON response.",
        "reasoning": [
          "Listing is retrieval, so GET fits.",
          "Pagination belongs in the query string.",
          "The response should state the page and total so the client can render controls."
        ],
        "solution": "GET /api/courses?page=2&limit=20 HTTP/1.1\nHost: portal.example.edu\nAccept: application/json\n\nHTTP/1.1 200 OK\nContent-Type: application/json\n\n{\"page\":2,\"total\":57,\"items\":[{\"code\":\"CSC201\",\"title\":\"Web Technologies\"}]}",
        "result": "The client receives one page plus enough metadata to request the next page correctly.",
        "whyItWorks": "Method, query, status, and body each answer a different question in the contract."
      },
      {
        "title": "Spot and fix: success code for a failure",
        "prompt": "Fix an API that returns 200 with {\"error\":\"Room already taken\"} after a duplicate hostel booking attempt.",
        "reasoning": [
          "The request was understood, but current state prevents it, which is a conflict.",
          "Clients often branch on status before reading the body.",
          "The body should still carry a stable error code and human message."
        ],
        "solution": "HTTP/1.1 409 Conflict\nContent-Type: application/json\n\n{\"error\":{\"code\":\"ROOM_TAKEN\",\"message\":\"That room was just allocated.\"}}",
        "result": "Frontend code can show a choose-another-room message without pretending the booking succeeded.",
        "whyItWorks": "Honest status codes let browsers, monitors, and clients react correctly."
      }
    ],
    "guided": [
      {
        "prompt": "Write the request and response for creating a shop order, including a suitable status and Location header.",
        "hints": [
          "Creation uses POST.",
          "A new resource deserves 201, not plain 200.",
          "Location should point to the created order."
        ],
        "solution": "POST /api/orders HTTP/1.1\nHost: shop.example.edu\nContent-Type: application/json\n\n{\"items\":[{\"productId\":7,\"quantity\":2}]}\n\nHTTP/1.1 201 Created\nContent-Type: application/json\nLocation: /api/orders/881\n\n{\"id\":881,\"status\":\"pending\"}",
        "explanation": "The exchange separates the requested items from the server-created order identity and status."
      }
    ],
    "misconceptions": [
      "HTTP is stateless by itself; sessions and tokens are mechanisms layered on top.",
      "401 means not authenticated, while 403 means authenticated but not permitted.",
      "Returning 200 for every outcome destroys useful error handling."
    ],
    "transfer": "Inspect a portal action in browser developer tools and label its method, path, status, request body, and response body. Then predict what should happen for invalid input and a missing record.",
    "recap": [
      "Requests carry method, target, headers, and sometimes a body.",
      "GET retrieves, POST creates or acts, and other methods state their intent.",
      "Status families separate success, client errors, conflicts, and server failure.",
      "Next, browser and server responsibilities will show where trust must live."
    ]
  },
  "web-db-5": {
    "prerequisites": [
      "You understand HTTP methods, status codes, headers, and JSON bodies.",
      "You can write a basic form and read values with JavaScript."
    ],
    "sections": [
      {
        "heading": "The browser is the student device, not your vault",
        "explanation": "A shop page can hide an admin button, but a curious student can open developer tools, change prices in the page, or send a crafted request directly. Anything running in the browser is under the user control, so client code is for presentation and quick feedback. The server is the trusted boundary: it authenticates who is calling, authorises what they may do, validates every input again, talks to the database, and decides the real price, grade, or room allocation before saving anything.",
        "code": "// Browser: helpful preview only\nconst quantity = 2;\nconst previewTotal = 1500 * quantity;\n// Server must reload the product price and recompute the total.",
        "checkpoint": "If the browser sends total: 1 for a costly item, what should the server do?"
      },
      {
        "heading": "Validation and authorisation on the server",
        "explanation": "Authentication proves identity, usually after login, while authorisation checks permission for a specific action or record. A student may be authenticated yet forbidden from viewing another student result, which should return 403 or sometimes 404 to avoid revealing existence. Validate types, ranges, lengths, and ownership on the server even when the form already checked them. Never trust hidden fields, disabled buttons, or role values sent by the client, because all three can be edited before submission.",
        "code": "HTTP/1.1 403 Forbidden\nContent-Type: application/json\n\n{\"error\":{\"code\":\"NOT_OWNER\",\"message\":\"You cannot view this result.\"}}",
        "checkpoint": "What is the difference between proving who you are and proving you may see a record?"
      },
      {
        "heading": "Database access without injection",
        "explanation": "SQL injection happens when user input is pasted into a query and changes its meaning, for example turning a login check into an always-true condition. The defence is a parameterised query, where SQL structure and values travel separately and the database treats values only as data. Build queries with placeholders supplied by your database library, never by string concatenation or template literals containing user input. Also give the application database account only the permissions it needs, so one bug cannot drop every table.",
        "code": "-- SQL text with placeholders\nSELECT id, name FROM students WHERE matric_number = ? AND session = ?;\n-- Values supplied separately: [\"CSC/2024/001\", \"2026-2027\"]",
        "checkpoint": "Why does a placeholder stop a quote in user input from changing the query structure?"
      },
      {
        "heading": "Output escaping, passwords, and sessions",
        "explanation": "Cross-site scripting, or XSS, happens when attacker text is rendered as HTML or script in another user browser. Escape output for its context, prefer textContent in the DOM, and never insert stored comments with innerHTML. Passwords must be hashed server-side with a dedicated password hashing function and a unique salt, never stored or logged in plain text. After login, use a random session identifier in an httpOnly, Secure, SameSite cookie so page scripts cannot read it and it travels only over HTTPS where appropriate.",
        "code": "Set-Cookie: session=random-value; HttpOnly; Secure; SameSite=Lax; Path=/",
        "checkpoint": "Why does httpOnly reduce damage if some script injection still occurs?"
      }
    ],
    "workedExamples": [
      {
        "title": "Place each check on the right side",
        "prompt": "Decide where to check email format, product price, result ownership, and a friendly quantity warning.",
        "reasoning": [
          "Format feedback can happen in both places, but the server decision is final.",
          "Price and ownership affect money and privacy, so the server must decide.",
          "A warning while typing is user experience, not security."
        ],
        "solution": "Browser: warn early about email shape and quantity.\nServer: revalidate email, load price from database, verify result owner, then save.",
        "result": "Students get fast feedback, while tampered requests still fail at the trusted boundary.",
        "whyItWorks": "Duplicating a check for convenience is fine; trusting the client copy is not."
      },
      {
        "title": "Spot and fix: concatenated login query",
        "prompt": "Fix a query built as \"SELECT * FROM users WHERE email = '\" + email + \"'\" and a page that prints the user name with innerHTML.",
        "reasoning": [
          "Concatenation lets quotes and SQL fragments in email alter the query.",
          "innerHTML lets stored markup run in a victim browser.",
          "Use a placeholder for the value and textContent for display."
        ],
        "solution": "SELECT id, password_hash FROM users WHERE email = ?;\n-- parameter: email\nnameElement.textContent = userName;",
        "result": "Email is treated as data, the password hash is checked server-side, and the name displays as text.",
        "whyItWorks": "Parameterisation protects query structure, while safe output handling protects other browsers."
      }
    ],
    "guided": [
      {
        "prompt": "A form sends userId and role=admin from hidden fields to delete a notice. Describe the safe server flow.",
        "hints": [
          "Ignore role and ownership claims from the client.",
          "Read identity from the session.",
          "Check permission against server records before deleting."
        ],
        "solution": "1. Read the session cookie and identify the user.\n2. Load the notice and the user role from the database.\n3. If the role cannot delete notices, return 403.\n4. Delete, then return 204.",
        "explanation": "The server trusts its session and database records, not editable form fields."
      }
    ],
    "misconceptions": [
      "Hiding a button is interface design, not authorisation.",
      "Client validation improves experience, but only server validation protects data.",
      "Escaping input on arrival is not a substitute for parameterised queries and context-safe output."
    ],
    "transfer": "Take a hostel application flow and draw a line between browser and server. Mark every value crossing it, then write how the server rechecks identity, permission, price or eligibility, and stored text display.",
    "recap": [
      "Browser code is user-controlled and therefore untrusted.",
      "The server authenticates, authorises, validates, and owns database access.",
      "Parameterised queries keep user values from changing SQL structure.",
      "Next, forms and validation will apply this boundary to labels and constraints."
    ]
  },
  "web-db-6": {
    "prerequisites": [
      "You can build semantic HTML and identify the browser and server trust boundary.",
      "You know POST submits data that changes server state."
    ],
    "sections": [
      {
        "heading": "A hostel form students can actually finish",
        "explanation": "A hostel application form with tiny unlabelled boxes causes wrong phone numbers, abandoned applications, and queues at the student affairs office. A form is a contract: each field needs a visible label, a clear purpose, suitable input type, and errors a student can fix without starting again. Good validation helps honest users quickly, while server re-validation stops careless or hostile submissions. Design for phones, intermittent connections, and people who may be completing the form under time pressure.",
        "code": "<form method=\"post\" action=\"/hostel/applications\">\n  <label for=\"phone\">Phone number</label>\n  <input id=\"phone\" name=\"phone\" type=\"tel\" autocomplete=\"tel\" required>\n  <button type=\"submit\">Submit application</button>\n</form>",
        "checkpoint": "Why is placeholder text alone a poor substitute for a label?"
      },
      {
        "heading": "Labels, names, and input types",
        "explanation": "Connect label and control with for and id, or wrap the control inside its label. Clicking the label should focus the field, and screen readers should announce its name. The name attribute is the key sent to the server, so choose stable names such as matric_number rather than field3. Input types such as email, tel, number, date, and password bring suitable keyboards and basic checks. Autocomplete values help browsers fill name, email, and phone correctly, reducing typing errors on small screens.",
        "code": "<label for=\"email\">School email</label>\n<input id=\"email\" name=\"email\" type=\"email\" autocomplete=\"email\" required>\n<label for=\"level\">Level</label>\n<select id=\"level\" name=\"level\" required>\n  <option value=\"\">Choose your level</option>\n  <option value=\"200\">200 level</option>\n</select>",
        "checkpoint": "Which attribute names the submitted key, and which connects the visible label?"
      },
      {
        "heading": "Native constraints and helpful errors",
        "explanation": "Native constraints include required, min, max, minlength, maxlength, pattern, and step. Browsers can block obvious mistakes before a network request, saving data. Use them carefully: pattern should match real Nigerian phone formats you accept, and number inputs are awkward for codes with leading zeros. Error messages should name the field, state the problem, and show the fix, such as Enter an 11-digit phone number. Link errors with aria-describedby and move focus to an error summary after a failed submit.",
        "code": "<label for=\"quantity\">Quantity</label>\n<input id=\"quantity\" name=\"quantity\" type=\"number\" min=\"1\" max=\"5\" value=\"1\" aria-describedby=\"quantity-help\">\n<p id=\"quantity-help\">Choose between 1 and 5 copies.</p>",
        "checkpoint": "Why is a matriculation number usually text, not a number input?"
      },
      {
        "heading": "Server re-validation and safe redisplay",
        "explanation": "The server must repeat every important check because requests can bypass the browser entirely. Validate presence, type, length, allowed values, and business rules such as one active hostel application per student. Return 400 for invalid fields, or 409 when the request conflicts with an existing application. When redisplaying entered values, escape them for HTML so a quote or tag cannot break the page. Never echo passwords back. Preserve safe fields so a weak connection does not punish the student with a blank form.",
        "code": "HTTP/1.1 400 Bad Request\nContent-Type: application/json\n\n{\"error\":{\"code\":\"VALIDATION_FAILED\",\"fields\":{\"phone\":\"Enter an 11-digit phone number.\"}}}",
        "checkpoint": "A browser already checked the phone. Why must the server check it again?"
      }
    ],
    "workedExamples": [
      {
        "title": "Build a result checker form",
        "prompt": "Create fields for matriculation number and session, with labels, constraints, and a submit button.",
        "reasoning": [
          "Matriculation numbers may contain slashes and leading zeros, so text fits.",
          "Session can be a select with allowed values.",
          "Both fields are required before a lookup makes sense."
        ],
        "solution": "<form method=\"get\" action=\"/results\">\n  <label for=\"matric\">Matriculation number</label>\n  <input id=\"matric\" name=\"matric_number\" type=\"text\" required autocomplete=\"username\">\n  <label for=\"session\">Session</label>\n  <select id=\"session\" name=\"session\" required>\n    <option value=\"\">Choose a session</option>\n    <option value=\"2026-2027\">2026/2027</option>\n  </select>\n  <button type=\"submit\">View result</button>\n</form>",
        "result": "The form submits a readable query, and each control has an announced label.",
        "whyItWorks": "GET fits a lookup, while labels and allowed session values prevent avoidable mistakes."
      },
      {
        "title": "Spot and fix: placeholder-only form",
        "prompt": "Fix inputs that rely on placeholders, use type number for a phone, and accept any quantity on the server.",
        "reasoning": [
          "Placeholders disappear while typing and may not be announced as labels.",
          "Phone numbers can start with zero and are not arithmetic quantities.",
          "Server checks must enforce the same quantity limits as the page."
        ],
        "solution": "<label for=\"phone2\">Phone number</label>\n<input id=\"phone2\" name=\"phone\" type=\"tel\" inputmode=\"tel\" required>\n<label for=\"qty\">Quantity</label>\n<input id=\"qty\" name=\"quantity\" type=\"number\" min=\"1\" max=\"5\" required>",
        "result": "Labels remain visible, the phone keyboard appears, and the server still rejects quantity 500.",
        "whyItWorks": "Native constraints guide honest users, while server validation protects the record."
      }
    ],
    "guided": [
      {
        "prompt": "Design validation for a shop checkout quantity and delivery phone, naming browser and server checks.",
        "hints": [
          "State allowed ranges before writing code.",
          "Keep phone as text-like input.",
          "Return field errors the page can place beside inputs."
        ],
        "solution": "Browser: quantity number input min 1 max 5; phone tel input required.\nServer: parse quantity as an integer from 1 to 5; normalise and validate phone; return 400 with field messages if invalid.",
        "explanation": "Both layers use the same rules, but only the server decision is trusted."
      }
    ],
    "misconceptions": [
      "Required in HTML does not stop a crafted request from omitting the field.",
      "A red border alone is not an error message for colour-blind or screen reader users.",
      "Validating format is not the same as checking a business rule such as duplicate applications."
    ],
    "transfer": "Test a course registration form with keyboard only, enlarged text, and deliberately wrong values. Note whether every error says what to fix and whether safe entries survive a failed submission.",
    "recap": [
      "Labels, names, types, and autocomplete make forms understandable and fillable.",
      "Native constraints catch obvious mistakes before a request is sent.",
      "The server repeats validation and returns field-level errors.",
      "Next, APIs will define JSON contracts for data beyond a single form."
    ]
  },
  "web-db-7": {
    "prerequisites": [
      "You understand HTTP methods, status codes, and JSON objects and arrays.",
      "You know the server must authenticate, authorise, and validate requests."
    ],
    "sections": [
      {
        "heading": "One portal, many clients",
        "explanation": "The course portal website, a future mobile app, and a department dashboard all need the same course data. An API, or application programming interface, is a documented contract through which programs request data and actions. A REST-style API organises resources such as courses, orders, and applications under URLs, uses HTTP methods for actions, and returns JSON. REST is an architectural style, not a library, so consistency in naming, errors, and status codes matters more than fashionable URL decoration.",
        "code": "GET /api/courses/CSC201 HTTP/1.1\nHost: portal.example.edu\nAccept: application/json",
        "checkpoint": "Why should the mobile app and website share one course contract?"
      },
      {
        "heading": "Resources, representations, and fields",
        "explanation": "Use plural nouns for collections, such as /api/courses, and an identifier for one item, such as /api/courses/CSC201. Avoid verbs in paths when the method already states the action. Return only fields the client needs, with stable names and types: numbers as numbers, booleans as booleans, and dates in a clear format such as 2026-09-18. Do not expose password hashes, internal notes, or another student private fields merely because they exist in a database row. The representation is a public promise.",
        "code": "HTTP/1.1 200 OK\nContent-Type: application/json\n\n{\"code\":\"CSC201\",\"title\":\"Web Technologies\",\"units\":3,\"semester\":\"first\"}",
        "checkpoint": "Why should an API response be designed instead of dumping a whole database row?"
      },
      {
        "heading": "Errors clients can act on",
        "explanation": "Errors need both a correct status and a predictable body. Use 400 for invalid input with field details, 401 for missing or invalid authentication, 403 for forbidden actions, 404 for a missing resource, 409 for conflicts such as duplicate registration, and 500 for unexpected server failure with a safe generic message. Include a stable machine-readable code, because message wording may change or be translated. Never return stack traces, SQL text, or secrets, since they help attackers and confuse students.",
        "code": "HTTP/1.1 400 Bad Request\nContent-Type: application/json\n\n{\"error\":{\"code\":\"VALIDATION_FAILED\",\"message\":\"Check the highlighted fields.\",\"fields\":{\"units\":\"Units must be between 1 and 6.\"}}}",
        "checkpoint": "Why should frontend code branch on error code rather than exact message text?"
      },
      {
        "heading": "Pagination, filtering, and sorting",
        "explanation": "A course list may grow beyond what a phone should download at once, so paginate collections. Page and limit parameters are simple: page starts at 1, limit has a server maximum, and the response reports total items and page information. Filtering uses query parameters such as semester=first, and sorting should accept only an allow-list such as title or code, never raw SQL fragments. Stable ordering matters, otherwise page two can repeat items from page one when new records arrive between requests.",
        "code": "GET /api/courses?semester=first&page=2&limit=20&sort=code HTTP/1.1\nHost: portal.example.edu\nAccept: application/json\n\nHTTP/1.1 200 OK\nContent-Type: application/json\n\n{\"page\":2,\"limit\":20,\"total\":57,\"items\":[]}",
        "checkpoint": "Why must the server cap limit even if the client asks for 100000?"
      }
    ],
    "workedExamples": [
      {
        "title": "Design course registration creation",
        "prompt": "Show a POST that registers a student for CSC201 and a successful response.",
        "reasoning": [
          "Creating a registration uses POST on the collection.",
          "The server derives student identity from the session, not a trusted client field.",
          "201 with Location identifies the new registration."
        ],
        "solution": "POST /api/registrations HTTP/1.1\nHost: portal.example.edu\nContent-Type: application/json\n\n{\"courseCode\":\"CSC201\",\"session\":\"2026-2027\"}\n\nHTTP/1.1 201 Created\nContent-Type: application/json\nLocation: /api/registrations/501\n\n{\"id\":501,\"courseCode\":\"CSC201\",\"status\":\"registered\"}",
        "result": "The client learns the new registration identity and status without guessing.",
        "whyItWorks": "Method, status, location, and body form one clear creation contract."
      },
      {
        "title": "Spot and fix: leaky and vague API",
        "prompt": "Fix GET /api/getAllUsersAndDelete?id=9 returning every column, including password_hash, with 200 for failures.",
        "reasoning": [
          "GET must not delete, and the path mixes actions confusingly.",
          "Returning password hashes and private columns is a data leak.",
          "Failures need honest status codes and safe error bodies."
        ],
        "solution": "DELETE /api/users/9 HTTP/1.1\nHost: portal.example.edu\n\nHTTP/1.1 204 No Content",
        "result": "An authorised admin request deletes through DELETE, and no sensitive row is returned.",
        "whyItWorks": "Resource URLs, correct methods, and minimal representations protect both clarity and privacy."
      }
    ],
    "guided": [
      {
        "prompt": "Design a paginated hostel applications endpoint with a status filter and a maximum page size.",
        "hints": [
          "Name the collection with a plural noun.",
          "Put filter and page controls in the query string.",
          "State what metadata the response returns."
        ],
        "solution": "GET /api/hostel-applications?status=pending&page=1&limit=20\nResponse: {\"page\":1,\"limit\":20,\"total\":143,\"items\":[{\"id\":1042,\"status\":\"pending\"}]}\nServer rule: limit above 50 is reduced to 50 or rejected with 400.",
        "explanation": "Clients can page predictably, and the server protects itself from huge responses."
      }
    ],
    "misconceptions": [
      "REST-style does not mean every URL must contain a verb such as get or delete.",
      "JSON field names and types are part of the contract, not decoration.",
      "Pagination without stable sorting can repeat or skip records."
    ],
    "transfer": "Write a one-page contract for a shop orders API: collection and item URLs, methods, example bodies, error codes, pagination limits, and fields that must never leave the server.",
    "recap": [
      "APIs expose resources through URLs, methods, and JSON representations.",
      "Stable errors pair correct status codes with machine-readable codes.",
      "Pagination, filtering, and allow-listed sorting keep lists usable and safe.",
      "Next, client-server applications will handle loading, empty, error, and retry states."
    ]
  },
  "web-db-8": {
    "prerequisites": [
      "You can fetch JSON from an API conceptually and update the DOM from state.",
      "You understand HTTP status codes and form submission."
    ],
    "sections": [
      {
        "heading": "The button was tapped, then nothing seemed to happen",
        "explanation": "On a slow connection, a student taps Pay or Submit, sees no change, taps again, and may create two hostel applications or orders. A client-server application must communicate progress and protect against duplicates. Treat every request as a small state machine: idle, loading, success, empty, or error. The interface should say what is happening, what succeeded, what is empty, and what can be retried, without forcing the student to guess whether data was saved.",
        "code": "const state = { status: \"idle\", items: [], error: null };\nconsole.log(state.status);",
        "output": "idle",
        "checkpoint": "Why is silence after a tap dangerous on a slow network?"
      },
      {
        "heading": "Loading, success, empty, and error states",
        "explanation": "Loading should disable the submit button, show a clear progress message, and keep layout stable. Success confirms the saved result, ideally with a reference number. Empty is not an error: a course search with no matches should say so and offer a way to clear filters. Error should distinguish invalid input, permission problems, missing records, conflicts, and network failure, because each needs a different next step. Do not show a spinner forever; requests need timeouts and a recovery path.",
        "code": "function messageFor(result) {\n  if (result.status === \"loading\") return \"Saving your application...\";\n  if (result.status === \"empty\") return \"No courses match that search.\";\n  if (result.status === \"error\") return \"We could not save. Check your connection and retry.\";\n  return \"Saved.\";\n}\nconsole.log(messageFor({ status: \"empty\" }));",
        "output": "No courses match that search.",
        "checkpoint": "How should an empty search differ visually and verbally from a server error?"
      },
      {
        "heading": "Duplicate submits and idempotency",
        "explanation": "Disabling a button helps, but refresh, double taps, browser retries, and network timeouts can still repeat a POST. Idempotency means repeating the same request has the same effect as doing it once. GET, PUT, and DELETE are normally designed to be idempotent, while POST creation needs help: the client can send an Idempotency-Key, a unique value for one intended operation, and the server stores it so a retry returns the original result instead of creating a second order or application.",
        "code": "POST /api/orders HTTP/1.1\nHost: shop.example.edu\nContent-Type: application/json\nIdempotency-Key: 7f3a-order-attempt-1\n\n{\"items\":[{\"productId\":7,\"quantity\":1}]}",
        "checkpoint": "Why is disabling the button necessary but not sufficient?"
      },
      {
        "heading": "Retry with judgement",
        "explanation": "Retry only when it is safe and useful. A network timeout during a GET can be retried, and a POST with an idempotency key can be retried with the same key. Do not automatically retry 400 validation errors, 401 authentication failures, or 409 conflicts, because repeating them will not fix the cause. Use a small number of attempts with increasing delay, respect server guidance where provided, and let the user cancel or act manually. After an uncertain payment or submission, check status before creating a new attempt.",
        "code": "function shouldRetry(status) {\n  return status === 0 || status === 429 || status >= 500;\n}\nconsole.log(shouldRetry(400), shouldRetry(503));",
        "output": "false true",
        "checkpoint": "Which statuses should stop automatic retry and ask the user to change something?"
      }
    ],
    "workedExamples": [
      {
        "title": "Render a course list state",
        "prompt": "Write logic that chooses a message for loading, empty, error, and loaded course lists.",
        "reasoning": [
          "Check loading and error before looking at items.",
          "An empty array after success is a valid result.",
          "Loaded state can report the count."
        ],
        "solution": "function listMessage(state) {\n  if (state.loading) return \"Loading courses...\";\n  if (state.error) return \"Courses could not load. Retry.\";\n  if (state.items.length === 0) return \"No courses found.\";\n  return `${state.items.length} courses loaded.`;\n}\nconsole.log(listMessage({ loading: false, error: null, items: [] }));",
        "result": "No courses found.",
        "whyItWorks": "Explicit state checks prevent empty data from being misreported as failure."
      },
      {
        "title": "Spot and fix: retry creates duplicates",
        "prompt": "Fix code that retries a failed order POST three times with a fresh request each time and no duplicate protection.",
        "reasoning": [
          "A timeout may mean the server saved the order but the response was lost.",
          "Fresh retries can create several orders for one intention.",
          "Reuse one idempotency key and check the original result."
        ],
        "solution": "const key = crypto.randomUUID();\n// Send the same Idempotency-Key on the first attempt and any retry.\n// Server: if the key exists, return the original order instead of creating another.",
        "result": "One intended order produces one server record, even when the network drops a response.",
        "whyItWorks": "Idempotency turns an uncertain retry into a safe repeat of the same operation."
      }
    ],
    "guided": [
      {
        "prompt": "Plan states for a result checker: before search, loading, found, not found, invalid input, and server failure.",
        "hints": [
          "Separate user mistakes from missing records.",
          "Give each state one clear next action.",
          "Avoid clearing safe input after a network failure."
        ],
        "solution": "Idle: prompt for matriculation number.\nLoading: disable search and show progress.\nFound: show results and session.\nNot found: say no result for that session.\nInvalid: place field errors beside inputs.\nFailure: keep input and offer retry.",
        "explanation": "Each state answers what happened and what the student should do next."
      }
    ],
    "misconceptions": [
      "A spinner is not a complete loading design; controls and messages must change too.",
      "Empty results are successful answers, not errors.",
      "Retrying every failure can duplicate records or waste scarce data."
    ],
    "transfer": "Simulate a hostel submission on a throttled connection. Tap twice, disconnect during saving, and reconnect. Record whether the page prevents duplicates and explains the final state honestly.",
    "recap": [
      "Requests move through idle, loading, success, empty, and error states.",
      "Duplicate protection needs server support, not only a disabled button.",
      "Idempotency keys make safe retries return the original result.",
      "Next, data and information will examine types, units, missing values, and honest totals."
    ]
  },
  "web-db-9": {
    "prerequisites": [
      "You can use JavaScript numbers, strings, booleans, arrays, and objects.",
      "You have seen JSON responses with fields and values."
    ],
    "sections": [
      {
        "heading": "Averages that mislead a department",
        "explanation": "A dashboard claims average hostel fees fell, but it mixed naira with kobo, treated missing payments as zero, and included a test account with a huge value. Data are recorded values, while information is data interpreted with type, unit, context, and quality. Before calculating, ask what each field means, what unit it uses, who is included, and what missing means. A precise-looking decimal can still be dishonest when its inputs are inconsistent or its population is quietly changed.",
        "code": "const feesKobo = [1500000, 1500000, 2000000];\nconst averageKobo = feesKobo.reduce((a, b) => a + b, 0) / feesKobo.length;\nconsole.log(averageKobo);",
        "output": "1666666.6666666667",
        "checkpoint": "What must you know before an average fee means anything?"
      },
      {
        "heading": "Types, units, and representations",
        "explanation": "Choose types that match meaning: counts are integers, money is integer minor units such as kobo, dates are dates rather than free text, and identifiers are strings even when they look numeric. Units belong in field names or metadata, such as amount_kobo, duration_minutes, or file_size_bytes. Avoid mixing percentages as 0.82 in one place and 82 in another. Formatting for display, such as NGN 1,500.00, should happen at the edge, while storage and calculation keep one consistent representation.",
        "code": "const amountKobo = 150000;\nconst display = `NGN ${(amountKobo / 100).toFixed(2)}`;\nconsole.log(display);",
        "output": "NGN 1500.00",
        "checkpoint": "Why is amount_kobo a better field name than amount?"
      },
      {
        "heading": "Missing values are not zero",
        "explanation": "Missing can mean not collected, not applicable, refused, or not yet known. Zero means a measured value of none. If three students scored 80, 60, and one was absent, treating absence as zero gives a very different average from averaging recorded scores and reporting one absence. Use null for missing in JSON and databases where appropriate, count missing separately, and state the denominator. Never silently replace missing with zero, empty string, or a default date unless the domain rule truly says so.",
        "code": "const scores = [80, 60, null];\nconst present = scores.filter((score) => score !== null);\nconst average = present.reduce((a, b) => a + b, 0) / present.length;\nconsole.log(average, scores.length - present.length);",
        "output": "70 1",
        "checkpoint": "When would treating a missing score as zero be fair, and when would it distort?"
      },
      {
        "heading": "Honest aggregation and outliers",
        "explanation": "Aggregation summarises many values into counts, sums, averages, medians, minimums, and maximums. The mean is sensitive to outliers, which are values far from the rest, while the median better describes a typical value in skewed data such as income or response times. Report group size, time period, exclusions, and missing count beside any headline figure. Round for readability without hiding uncertainty: a CGPA or fee average should not pretend to more precision than the source supports.",
        "code": "const times = [2, 3, 3, 4, 60];\nconst sorted = [...times].sort((a, b) => a - b);\nconsole.log(sorted[Math.floor(sorted.length / 2)]);",
        "output": "3",
        "checkpoint": "Why can one 60-minute outlier pull the mean far from the typical wait?"
      }
    ],
    "workedExamples": [
      {
        "title": "Summarise recorded scores honestly",
        "prompt": "Given scores with one missing value, report average, recorded count, and missing count.",
        "reasoning": [
          "Filter null before averaging.",
          "Keep the missing count visible.",
          "Round only for display."
        ],
        "solution": "const scores = [72, 84, null, 90];\nconst present = scores.filter((s) => s !== null);\nconst avg = present.reduce((a, b) => a + b, 0) / present.length;\nconsole.log(avg.toFixed(1), present.length, scores.length - present.length);",
        "result": "82.0 3 1",
        "whyItWorks": "The summary states both the result and the evidence behind it."
      },
      {
        "title": "Spot and fix: mixed money units",
        "prompt": "Fix a total that adds 1500 naira, 80000 kobo, and a missing refund treated as zero without note.",
        "reasoning": [
          "Values must share one unit before addition.",
          "80000 kobo is NGN 800, not NGN 80,000.",
          "Missing refund should be reported, not silently assumed zero."
        ],
        "solution": "const itemsKobo = [150000, 80000];\nconst refundKobo = null;\nconst totalKobo = itemsKobo.reduce((a, b) => a + b, 0);\nconsole.log(totalKobo, refundKobo === null ? \"refund unknown\" : refundKobo);",
        "result": "230000 refund unknown",
        "whyItWorks": "Converting to kobo first makes the sum meaningful, and missing stays visible."
      }
    ],
    "guided": [
      {
        "prompt": "A shop reports average delivery time from minutes [20, 25, null, 30]. Produce an honest summary.",
        "hints": [
          "Exclude null from the mean.",
          "Report how many deliveries were timed.",
          "Name the unit in the result."
        ],
        "solution": "const minutes = [20, 25, null, 30];\nconst known = minutes.filter((m) => m !== null);\nconst avg = known.reduce((a, b) => a + b, 0) / known.length;\nconsole.log(`${avg} minutes from ${known.length} deliveries, ${minutes.length - known.length} missing`);",
        "explanation": "The denominator and missing count travel with the average, so readers can judge it."
      }
    ],
    "misconceptions": [
      "Null, zero, and empty string mean different things and should not be swapped casually.",
      "More decimal places do not create more accuracy.",
      "An average without group size, period, and exclusions is incomplete information."
    ],
    "transfer": "Audit a class dashboard figure by tracing its fields, units, missing values, included records, and time period. Rewrite the headline so a reader can see exactly what was averaged.",
    "recap": [
      "Types and units must match the meaning of each value.",
      "Missing values need explicit handling and separate counts.",
      "Honest aggregation reports denominator, period, exclusions, and suitable summary.",
      "Next, relational databases will store structured data with constraints."
    ]
  },
  "web-db-10": {
    "prerequisites": [
      "You understand records, fields, types, units, and missing values.",
      "You know an application server should own database access."
    ],
    "sections": [
      {
        "heading": "One shared record for hostel allocation",
        "explanation": "A department keeps hostel allocations in a spreadsheet, copies it to three laptops, and soon nobody knows which room list is current. A database management system, or DBMS, stores data with rules, concurrent access, recovery, and querying. A relational database organises data into relations, commonly presented as tables. Each row is one instance, such as one student, and each column is an attribute, such as matriculation number, name, or level. Structure is what lets many users trust one shared record.",
        "code": "CREATE TABLE students (\n  id INTEGER PRIMARY KEY,\n  matric_number TEXT NOT NULL UNIQUE,\n  full_name TEXT NOT NULL,\n  level INTEGER NOT NULL CHECK (level IN (100, 200, 300, 400, 500))\n);",
        "checkpoint": "What problem does one shared database solve that copied spreadsheets do not?"
      },
      {
        "heading": "Rows, attributes, and domains",
        "explanation": "A domain is the allowed set of values for an attribute. Level might allow 100 to 500 in steps of 100, units might allow 1 to 6, and status might allow pending, approved, or rejected. Choose column types deliberately: text for identifiers, integer for counts and kobo, date for dates, and boolean where the database supports it. Avoid storing lists inside one text cell, such as course codes separated by commas, because querying, validating, and updating individual items becomes fragile.",
        "code": "INSERT INTO students (id, matric_number, full_name, level) VALUES (1, 'CSC/2024/001', 'Adaeze Okafor', 200);\nSELECT matric_number, level FROM students;",
        "output": "matric_number | level\nCSC/2024/001 | 200",
        "checkpoint": "Why is a comma-separated course list inside one cell a weak design?"
      },
      {
        "heading": "Constraints protect meaning",
        "explanation": "Constraints are rules the database enforces on every write, no matter which application sends it. NOT NULL requires a value, UNIQUE prevents duplicates, CHECK limits allowed values, and DEFAULT supplies a value when none is given. Primary keys, covered soon, identify rows. Constraints are the last line of defence behind form and server validation. They turn silent corruption into a clear rejected write, which is better than discovering duplicate matriculation numbers during result processing.",
        "code": "INSERT INTO students (id, matric_number, full_name, level) VALUES (2, 'CSC/2024/001', 'Duplicate Student', 200);",
        "output": "Error: UNIQUE constraint failed: students.matric_number",
        "checkpoint": "Why enforce uniqueness in the database as well as in application code?"
      },
      {
        "heading": "NULL and careful defaults",
        "explanation": "NULL means a value is missing or unknown, not zero and not empty text. Allow NULL only when missing is genuinely meaningful, such as a phone number not yet supplied. Required identity and status fields usually should be NOT NULL. Defaults must be honest: default status pending can make sense, while default score zero falsely claims a student attempted and failed. When querying, remember comparisons with NULL need IS NULL or IS NOT NULL, because ordinary equality does not match unknown values.",
        "code": "CREATE TABLE applications (\n  id INTEGER PRIMARY KEY,\n  student_id INTEGER NOT NULL,\n  phone TEXT,\n  status TEXT NOT NULL DEFAULT 'pending'\n);",
        "checkpoint": "Which fields in that table may be missing, and which must always exist?"
      }
    ],
    "workedExamples": [
      {
        "title": "Model a simple course table",
        "prompt": "Create a courses table with code, title, and units, then insert and read one course.",
        "reasoning": [
          "Course code identifies the course and should be unique.",
          "Units need a sensible check range.",
          "Title is required for display."
        ],
        "solution": "CREATE TABLE courses (code TEXT PRIMARY KEY, title TEXT NOT NULL, units INTEGER NOT NULL CHECK (units BETWEEN 1 AND 6));\nINSERT INTO courses VALUES ('CSC201', 'Web Technologies', 3);\nSELECT code, units FROM courses;",
        "result": "code | units\nCSC201 | 3",
        "whyItWorks": "Types and constraints state what a valid course row looks like."
      },
      {
        "title": "Spot and fix: everything is text",
        "prompt": "Fix a payments table storing amount as text, paid as yes or maybe, and allowing duplicate references.",
        "reasoning": [
          "Text amounts sort and sum incorrectly and accept nonsense.",
          "Paid needs a constrained status or boolean-like domain.",
          "Payment reference should be unique to prevent double recording."
        ],
        "solution": "CREATE TABLE payments (\n  id INTEGER PRIMARY KEY,\n  reference TEXT NOT NULL UNIQUE,\n  amount_kobo INTEGER NOT NULL CHECK (amount_kobo > 0),\n  status TEXT NOT NULL CHECK (status IN ('pending','paid','failed'))\n);",
        "result": "Invalid amounts, vague statuses, and duplicate references are rejected by the database.",
        "whyItWorks": "Correct types and constraints protect money records from every writer."
      }
    ],
    "guided": [
      {
        "prompt": "Design a rooms table with room number, capacity, and block, including sensible constraints.",
        "hints": [
          "Room identity may combine block and number.",
          "Capacity must be positive and bounded.",
          "Required fields should be NOT NULL."
        ],
        "solution": "CREATE TABLE rooms (\n  id INTEGER PRIMARY KEY,\n  block TEXT NOT NULL,\n  room_number TEXT NOT NULL,\n  capacity INTEGER NOT NULL CHECK (capacity BETWEEN 1 AND 8),\n  UNIQUE (block, room_number)\n);",
        "explanation": "The composite unique rule allows room 12 in different blocks while preventing duplicates within one block."
      }
    ],
    "misconceptions": [
      "A table is not a spreadsheet grid for free-form notes; rows and columns have declared meaning.",
      "NULL is not zero, empty text, or false.",
      "Application validation does not remove the need for database constraints."
    ],
    "transfer": "Convert a messy club attendance sheet into one table definition. Name each attribute, choose its type, decide where NULL is honest, and add constraints for values that must never occur.",
    "recap": [
      "Relations store rows with typed attributes and declared domains.",
      "Constraints enforce required, unique, and allowed values on every write.",
      "NULL represents missing or unknown, so defaults must stay honest.",
      "Next, tables and relationships will connect students, courses, and enrolments."
    ]
  },
  "web-db-11": {
    "prerequisites": [
      "You can define a table with typed columns and basic constraints.",
      "You understand rows, attributes, NULL, and unique values."
    ],
    "sections": [
      {
        "heading": "One student, many registrations",
        "explanation": "A result system cannot store every course inside one student row without repeating names, levels, and phone numbers for each registration. Relationships split facts into tables that each describe one kind of thing, then connect them. Students hold student facts, courses hold course facts, and registrations connect a student to a course for a session. This avoids stale copied values contradicting each other.",
        "code": "CREATE TABLE students (id INTEGER PRIMARY KEY, full_name TEXT NOT NULL);\nCREATE TABLE courses (code TEXT PRIMARY KEY, title TEXT NOT NULL);\nCREATE TABLE registrations (\n  student_id INTEGER NOT NULL REFERENCES students(id),\n  course_code TEXT NOT NULL REFERENCES courses(code),\n  session TEXT NOT NULL,\n  PRIMARY KEY (student_id, course_code, session)\n);",
        "checkpoint": "Why should course title live in courses rather than every registration row?"
      },
      {
        "heading": "One-to-many relationships",
        "explanation": "In a one-to-many relationship, one parent row connects to many child rows, while each child belongs to one parent. One department has many students, and one student submits many hostel applications over different sessions. The foreign key sits on the many side: students.department_id points to departments.id. Ask both ways: if a student can join several clubs, one club_id column is wrong.",
        "code": "CREATE TABLE departments (id INTEGER PRIMARY KEY, name TEXT NOT NULL UNIQUE);\nCREATE TABLE students (\n  id INTEGER PRIMARY KEY,\n  full_name TEXT NOT NULL,\n  department_id INTEGER NOT NULL REFERENCES departments(id)\n);",
        "checkpoint": "In department to students, which table carries the foreign key and why?"
      },
      {
        "heading": "Many-to-many and junction tables",
        "explanation": "Students take many courses and courses contain many students, so neither side can hold one foreign key for the whole relationship. A junction table, also called a linking table, stores one row per pairing, such as one registration. It can carry pairing facts such as session, grade, or status, which belong to neither side alone. A composite primary key or unique constraint prevents the same pairing being inserted twice for the same session.",
        "code": "INSERT INTO students VALUES (1, 'Adaeze Okafor');\nINSERT INTO courses VALUES ('CSC201', 'Web Technologies');\nINSERT INTO registrations VALUES (1, 'CSC201', '2026-2027');\nSELECT student_id, course_code, session FROM registrations;",
        "output": "student_id | course_code | session\n1 | CSC201 | 2026-2027",
        "checkpoint": "Where should a grade live: student, course, or registration row?"
      },
      {
        "heading": "Cardinality, optionality, and naming",
        "explanation": "Cardinality describes how many rows can participate on each side, while optionality describes whether participation is required. A student must belong to a department, so department_id is NOT NULL. A course may have no registrations yet, which needs no special column. Name tables consistently and document rules the schema cannot show. Ask: can this repeat, be absent, or change independently?",
        "code": "-- One order has many items; each item belongs to one order.\nCREATE TABLE orders (id INTEGER PRIMARY KEY, student_id INTEGER NOT NULL);\nCREATE TABLE order_items (\n  order_id INTEGER NOT NULL REFERENCES orders(id),\n  product_id INTEGER NOT NULL,\n  quantity INTEGER NOT NULL CHECK (quantity > 0),\n  PRIMARY KEY (order_id, product_id)\n);",
        "checkpoint": "What business questions reveal whether a relationship is optional?"
      }
    ],
    "workedExamples": [
      {
        "title": "Model shop orders",
        "prompt": "A student places many orders, and each order contains many products. Design the connecting structure.",
        "reasoning": [
          "Student to orders is one-to-many.",
          "Orders to products is many-to-many.",
          "Quantity and price at purchase belong to the order item pairing."
        ],
        "solution": "CREATE TABLE orders (id INTEGER PRIMARY KEY, student_id INTEGER NOT NULL, created_at TEXT NOT NULL);\nCREATE TABLE products (id INTEGER PRIMARY KEY, name TEXT NOT NULL, price_kobo INTEGER NOT NULL);\nCREATE TABLE order_items (\n  order_id INTEGER NOT NULL REFERENCES orders(id),\n  product_id INTEGER NOT NULL REFERENCES products(id),\n  quantity INTEGER NOT NULL CHECK (quantity > 0),\n  unit_price_kobo INTEGER NOT NULL,\n  PRIMARY KEY (order_id, product_id)\n);",
        "result": "Product price can change later without rewriting what a past order charged.",
        "whyItWorks": "The junction row stores pairing facts, while parent tables store their own facts once."
      },
      {
        "title": "Spot and fix: repeated course columns",
        "prompt": "Fix a students table with course1, course2, and course3 columns that cannot hold a fourth course or prevent duplicates.",
        "reasoning": [
          "Fixed columns cap the relationship artificially.",
          "Searching across three columns is awkward and error-prone.",
          "A registrations junction allows any number of pairings with constraints."
        ],
        "solution": "CREATE TABLE registrations (\n  student_id INTEGER NOT NULL REFERENCES students(id),\n  course_code TEXT NOT NULL REFERENCES courses(code),\n  session TEXT NOT NULL,\n  PRIMARY KEY (student_id, course_code, session)\n);",
        "result": "A student can register for two or twelve courses, and duplicate pairings are rejected.",
        "whyItWorks": "Rows scale with relationships better than repeated columns."
      }
    ],
    "guided": [
      {
        "prompt": "Model lecturers and courses where a course may have several lecturers and a lecturer teaches several courses, with role on the pairing.",
        "hints": [
          "Neither side can hold a single foreign key for all pairings.",
          "Create a junction table.",
          "Role describes the pairing, so store it there."
        ],
        "solution": "CREATE TABLE course_lecturers (\n  course_code TEXT NOT NULL REFERENCES courses(code),\n  lecturer_id INTEGER NOT NULL,\n  role TEXT NOT NULL CHECK (role IN ('lead','support')),\n  PRIMARY KEY (course_code, lecturer_id)\n);",
        "explanation": "The junction prevents duplicate assignments and records lead or support responsibility."
      }
    ],
    "misconceptions": [
      "Many-to-many relationships need a junction table, not comma-separated ids.",
      "Facts about a pairing belong on the junction row.",
      "A foreign key belongs on the many side of a one-to-many relationship."
    ],
    "transfer": "Sketch library tables where members borrow many book copies over years. Mark where borrow and return dates belong.",
    "recap": [
      "Relationships connect tables so each fact is stored once.",
      "One-to-many places the foreign key on the many side.",
      "Many-to-many uses a junction row that can carry pairing facts.",
      "Next, primary and foreign keys will enforce identity and referential integrity."
    ]
  },
  "web-db-12": {
    "prerequisites": [
      "You can model one-to-many and many-to-many relationships.",
      "You understand unique and not-null constraints."
    ],
    "sections": [
      {
        "heading": "Two students with the same name",
        "explanation": "A hostel list contains two students named Ibrahim Musa, and an officer allocates a room to the wrong one. Names are labels, not reliable identity. A primary key is a column or set of columns that uniquely identifies each row and cannot be NULL. It lets other tables point to exactly one student, course, order, or application. Good identity prevents ambiguity when names repeat, phone numbers change, or a course title is corrected.",
        "code": "CREATE TABLE students (\n  id INTEGER PRIMARY KEY,\n  matric_number TEXT NOT NULL UNIQUE,\n  full_name TEXT NOT NULL\n);",
        "checkpoint": "Why is full name a poor primary key even when it looks unique today?"
      },
      {
        "heading": "Natural keys and surrogate keys",
        "explanation": "A natural key comes from the domain, such as course code CSC201 or a matriculation number. A surrogate key is generated only for identity, such as an integer id. Natural keys can be readable and useful as unique constraints, but they may change, contain formatting disputes, or be reused badly. Surrogate keys are stable and compact for joins, while the natural identifier remains unique in its own column. Choose deliberately, and never expose sequential ids as proof of permission.",
        "code": "INSERT INTO students VALUES (1, 'CSC/2024/001', 'Ibrahim Musa');\nINSERT INTO students VALUES (2, 'CSC/2024/002', 'Ibrahim Musa');\nSELECT id, matric_number FROM students ORDER BY id;",
        "output": "id | matric_number\n1 | CSC/2024/001\n2 | CSC/2024/002",
        "checkpoint": "Why keep matric_number unique even when id is the primary key?"
      },
      {
        "heading": "Foreign keys and referential integrity",
        "explanation": "A foreign key requires each value to match a primary key in another table, or be NULL where optional. Referential integrity means the database rejects orphan rows, such as a registration for a student who does not exist. This protects against application bugs, partial imports, and manual edits. In SQLite, foreign key enforcement must be switched on for each connection with PRAGMA foreign_keys = ON. Other database systems enforce declared foreign keys by default, but you should still test the behaviour.",
        "code": "PRAGMA foreign_keys = ON;\nCREATE TABLE registrations (\n  student_id INTEGER NOT NULL REFERENCES students(id),\n  course_code TEXT NOT NULL,\n  PRIMARY KEY (student_id, course_code)\n);\nINSERT INTO registrations VALUES (999, 'CSC201');",
        "output": "Error: FOREIGN KEY constraint failed",
        "checkpoint": "What is an orphan row, and which constraint prevents it?"
      },
      {
        "heading": "Delete and update behaviour",
        "explanation": "When a parent row is deleted, the database needs a rule. RESTRICT or NO ACTION blocks deletion while children exist, which suits students with results. CASCADE deletes child rows too, which may suit order items when an order is truly removed, but is dangerous for financial or academic history. SET NULL clears an optional reference, such as removing a mentor. Choose per relationship from business meaning, test it, and prefer archiving or status changes where history must remain auditable.",
        "code": "CREATE TABLE order_items (\n  order_id INTEGER NOT NULL REFERENCES orders(id) ON DELETE CASCADE,\n  product_id INTEGER NOT NULL,\n  PRIMARY KEY (order_id, product_id)\n);",
        "checkpoint": "Why would cascade delete be risky for student results?"
      }
    ],
    "workedExamples": [
      {
        "title": "Choose keys for hostel applications",
        "prompt": "Design identity for applications, students, and rooms, with duplicate active applications prevented where possible.",
        "reasoning": [
          "Application id can be a surrogate primary key.",
          "Student and room references are foreign keys.",
          "A unique rule on student and session can prevent duplicate applications for one session."
        ],
        "solution": "CREATE TABLE hostel_applications (\n  id INTEGER PRIMARY KEY,\n  student_id INTEGER NOT NULL REFERENCES students(id),\n  room_id INTEGER REFERENCES rooms(id),\n  session TEXT NOT NULL,\n  status TEXT NOT NULL DEFAULT 'pending',\n  UNIQUE (student_id, session)\n);",
        "result": "Each application has stable identity, valid references, and one application per student per session.",
        "whyItWorks": "Keys identify rows, foreign keys connect them, and unique rules encode business limits."
      },
      {
        "title": "Spot and fix: deleting history by cascade",
        "prompt": "Fix a schema where deleting a student cascades into results and payments, erasing academic and financial history.",
        "reasoning": [
          "Results and payments are records that must remain auditable.",
          "Cascade is for dependent rows with no independent history value.",
          "Restrict deletion or archive the student instead."
        ],
        "solution": "CREATE TABLE results (\n  student_id INTEGER NOT NULL REFERENCES students(id) ON DELETE RESTRICT,\n  course_code TEXT NOT NULL,\n  grade TEXT NOT NULL,\n  PRIMARY KEY (student_id, course_code)\n);",
        "result": "Attempting to delete a student with results fails until an authorised archival process handles it.",
        "whyItWorks": "Delete behaviour must follow record meaning, not convenience."
      }
    ],
    "guided": [
      {
        "prompt": "A course has many registrations. State the primary key, foreign keys, and delete rule for registrations when a course is removed.",
        "hints": [
          "Registration identity may combine student, course, and session.",
          "Both sides of the pairing are foreign keys.",
          "Academic history argues against silent cascade."
        ],
        "solution": "PRIMARY KEY (student_id, course_code, session)\nFOREIGN KEY (student_id) REFERENCES students(id) ON DELETE RESTRICT\nFOREIGN KEY (course_code) REFERENCES courses(code) ON DELETE RESTRICT",
        "explanation": "Registrations cannot point to missing students or courses, and history blocks careless deletion."
      }
    ],
    "misconceptions": [
      "A unique column is not automatically a good primary key if it changes or can be reused.",
      "Foreign keys protect relationships even when application code has a bug.",
      "Cascade delete is powerful and should never be chosen by habit."
    ],
    "transfer": "Inspect a shop schema and label every primary key, foreign key, unique rule, and delete behaviour. For each cascade, write what history would disappear and whether that is acceptable.",
    "recap": [
      "Primary keys give each row stable, non-null identity.",
      "Surrogate and natural keys solve different problems and can coexist.",
      "Foreign keys enforce referential integrity and prevent orphan rows.",
      "Next, introductory SQL will query these tables with SELECT, WHERE, JOIN, and ORDER BY."
    ]
  },
  "web-db-13": {
    "prerequisites": [
      "You understand tables, rows, primary keys, foreign keys, and NULL.",
      "You can read a simple CREATE TABLE statement."
    ],
    "sections": [
      {
        "heading": "Finding one result among thousands",
        "explanation": "A student needs only her 200-level first semester courses, but the database holds years of registrations for the whole university. SQL, Structured Query Language, lets you declare what data you want while the database decides how to find it. A SELECT query names columns, a source table, filters, joins, grouping, and ordering. Return only needed rows and columns, saving correctness effort and data.",
        "code": "CREATE TABLE courses (code TEXT PRIMARY KEY, title TEXT NOT NULL, units INTEGER NOT NULL, level INTEGER NOT NULL);\nINSERT INTO courses VALUES ('CSC201','Web Technologies',3,200),('CSC203','Databases',3,200),('MTH201','Linear Algebra',2,200);\nSELECT code, title FROM courses WHERE level = 200 ORDER BY code;",
        "output": "code | title\nCSC201 | Web Technologies\nCSC203 | Databases\nMTH201 | Linear Algebra",
        "checkpoint": "Why return only needed columns instead of SELECT star for a public page?"
      },
      {
        "heading": "WHERE, comparisons, and NULL",
        "explanation": "WHERE filters rows before they are returned. Use =, <>, <, >, <=, >=, AND, OR, IN, BETWEEN, and LIKE carefully, with parentheses where logic could be misread. NULL needs IS NULL or IS NOT NULL because unknown compared with anything gives unknown, not true. A missing grade will not match grade <> 'F', which surprises beginners who expect every non-F row to appear.",
        "code": "CREATE TABLE results (student_id INTEGER, course_code TEXT, grade TEXT);\nINSERT INTO results VALUES (1,'CSC201','A'),(1,'CSC203',NULL),(1,'MTH201','C');\nSELECT course_code FROM results WHERE grade IS NULL;",
        "output": "course_code\nCSC203",
        "checkpoint": "Why does grade = NULL fail to find missing grades?"
      },
      {
        "heading": "JOIN connects related tables",
        "explanation": "A JOIN combines rows from tables using a condition, usually a foreign key matching a primary key. INNER JOIN returns only matching pairs, so a registration appears with its student name and course title. LEFT JOIN keeps every row from the left table and fills missing right-side columns with NULL, useful for listing all courses including those with no registrations yet. Alias tables, qualify ambiguous columns, and check row counts; a wrong join condition multiplies rows.",
        "code": "CREATE TABLE students (id INTEGER PRIMARY KEY, matric_number TEXT NOT NULL, full_name TEXT NOT NULL);\nCREATE TABLE registrations (student_id INTEGER NOT NULL, course_code TEXT NOT NULL);\nINSERT INTO students VALUES (1,'CSC/2024/001','Adaeze Okafor'),(2,'CSC/2024/002','Ibrahim Musa');\nINSERT INTO registrations VALUES (1,'CSC201'),(1,'CSC203');\nSELECT s.full_name, r.course_code FROM students s JOIN registrations r ON r.student_id = s.id ORDER BY r.course_code;",
        "output": "full_name | course_code\nAdaeze Okafor | CSC201\nAdaeze Okafor | CSC203",
        "checkpoint": "When would LEFT JOIN be better than INNER JOIN for a course list?"
      },
      {
        "heading": "ORDER BY, LIMIT, and aggregates",
        "explanation": "ORDER BY sorts results, and without it row order is not guaranteed. Sort by a stable tie-breaker such as code or id when values repeat, especially with LIMIT for pagination. Aggregate functions such as COUNT, SUM, AVG, MIN, and MAX summarise rows, and GROUP BY creates one summary per group. COUNT(*) counts rows, while COUNT(column) ignores NULL values in that column. State whether missing grades are excluded or counted separately.",
        "code": "SELECT level, COUNT(*) AS course_count, SUM(units) AS total_units FROM courses GROUP BY level ORDER BY level;",
        "output": "level | course_count | total_units\n200 | 3 | 8",
        "checkpoint": "Why add a tie-breaker to ORDER BY before using LIMIT?"
      }
    ],
    "workedExamples": [
      {
        "title": "List a student courses with titles",
        "prompt": "Join registrations to courses and return course code, title, and units for student 1 in code order.",
        "reasoning": [
          "Registrations hold the pairing, courses hold title and units.",
          "Join on course_code matching code.",
          "Filter by student and order by code."
        ],
        "solution": "INSERT INTO registrations VALUES (2,'CSC201');\nSELECT c.code, c.title, c.units FROM registrations r JOIN courses c ON c.code = r.course_code WHERE r.student_id = 1 ORDER BY c.code;",
        "result": "code | title | units\nCSC201 | Web Technologies | 3\nCSC203 | Databases | 3",
        "whyItWorks": "The join brings descriptive course facts to each registration row without duplicating them in storage."
      },
      {
        "title": "Spot and fix: missing grades and unsafe input",
        "prompt": "Fix a query using grade = NULL and building WHERE matric_number from user text by concatenation.",
        "reasoning": [
          "NULL comparison needs IS NULL.",
          "Concatenated input can change SQL structure and enable injection.",
          "A placeholder keeps the value separate from query text."
        ],
        "solution": "SELECT course_code FROM results WHERE grade IS NULL;\nSELECT id, full_name FROM students WHERE matric_number = ?;\n-- parameter supplied separately by the application",
        "result": "Missing grades are found, and matriculation input is treated only as data.",
        "whyItWorks": "Correct NULL logic and parameterised queries protect both results and the database."
      }
    ],
    "guided": [
      {
        "prompt": "Write a query for 200-level courses worth at least 3 units, ordered by title then code.",
        "hints": [
          "Filter on level and units together.",
          "Use AND for both conditions.",
          "Add code as a stable tie-breaker."
        ],
        "solution": "SELECT code, title, units FROM courses WHERE level = 200 AND units >= 3 ORDER BY title, code;",
        "explanation": "Result: CSC203 Databases 3, then CSC201 Web Technologies 3. The query returns only matching courses in a deterministic order."
      }
    ],
    "misconceptions": [
      "SELECT without ORDER BY does not promise a useful row order.",
      "INNER JOIN can hide parent rows that have no matching children.",
      "COUNT(column) and COUNT(*) differ when NULL values exist."
    ],
    "transfer": "Write queries for a hostel system: pending applications, rooms with capacity at least four, and applications joined to student names. Predict each result before running it.",
    "recap": [
      "SELECT names columns and WHERE filters rows.",
      "NULL is tested with IS NULL, never ordinary equality.",
      "JOIN follows key relationships, and ORDER BY makes output deterministic.",
      "Next, the database modelling capstone will turn requirements into a schema and application contract."
    ]
  },
  "web-db-14": {
    "prerequisites": [
      "You can model relationships, choose keys, and write SELECT queries with joins.",
      "You can design forms, API errors, and client states for a small application."
    ],
    "sections": [
      {
        "heading": "From a messy hostel request to a buildable system",
        "explanation": "The student affairs office says: students apply for hostel spaces, officers approve, rooms fill up, and nobody should get two spaces. A capstone model turns such sentences into entities, relationships, constraints, queries, and an application contract. List nouns and verbs, then ask what repeats, must be unique, can be missing, and must survive as history. A pretty form over a weak schema still allocates one bed twice.",
        "code": "Entities: students, rooms, hostel_applications.\nRules: one application per student per session; a room has limited capacity; approval changes status, not identity.",
        "checkpoint": "Which sentence in the request becomes a unique constraint, and which becomes a status?"
      },
      {
        "heading": "Requirements into schema",
        "explanation": "Students and rooms have primary keys. Applications require student_id, while room_id may be NULL until approval. Constrain status, check capacity, make student plus session unique, and restrict deletion where history matters. Enforce each rule close to the data.",
        "code": "CREATE TABLE rooms (id INTEGER PRIMARY KEY, block TEXT NOT NULL, room_number TEXT NOT NULL, capacity INTEGER NOT NULL CHECK (capacity BETWEEN 1 AND 8), UNIQUE (block, room_number));\nCREATE TABLE hostel_applications (\n  id INTEGER PRIMARY KEY,\n  student_id INTEGER NOT NULL REFERENCES students(id) ON DELETE RESTRICT,\n  room_id INTEGER REFERENCES rooms(id) ON DELETE RESTRICT,\n  session TEXT NOT NULL,\n  status TEXT NOT NULL DEFAULT 'pending' CHECK (status IN ('pending','approved','rejected','cancelled')),\n  UNIQUE (student_id, session)\n);",
        "checkpoint": "Why can room_id be NULL before approval while student_id cannot?"
      },
      {
        "heading": "Application contract around the schema",
        "explanation": "The server authenticates the student, ignores submitted student_id, revalidates, and inserts with parameterised SQL. Return 201, 400, 401, 403, or 409 for duplicate applications. The client shows loading, success, conflict, and retry states, using an idempotency key.",
        "code": "POST /api/hostel-applications HTTP/1.1\nHost: portal.example.edu\nContent-Type: application/json\nIdempotency-Key: hostel-2026-student-attempt-1\n\n{\"session\":\"2026-2027\",\"preferredBlock\":\"A\"}\n\nHTTP/1.1 201 Created\nContent-Type: application/json\nLocation: /api/hostel-applications/1042\n\n{\"id\":1042,\"status\":\"pending\"}",
        "checkpoint": "Why should the server derive student identity from the session instead of the JSON body?"
      },
      {
        "heading": "Queries, capacity, and honest reporting",
        "explanation": "Officers need pending applications, occupancy counts, and free rooms. Check capacity transactionally when approving, because two officers can claim the last bed together. A transaction makes related writes succeed or fail together. Reports must state session, counts, and exclusions. Test duplicates, full rooms, and concurrent approval.",
        "code": "CREATE TABLE students (id INTEGER PRIMARY KEY, full_name TEXT NOT NULL);\nINSERT INTO students VALUES (1,'Adaeze Okafor'),(2,'Ibrahim Musa');\nINSERT INTO rooms VALUES (1,'A','12',2);\nINSERT INTO hostel_applications VALUES (1,1,1,'2026-2027','approved'),(2,2,NULL,'2026-2027','pending');\nSELECT a.id, s.full_name, a.status FROM hostel_applications a JOIN students s ON s.id = a.student_id WHERE a.session = '2026-2027' ORDER BY a.id;",
        "output": "id | full_name | status\n1 | Adaeze Okafor | approved\n2 | Ibrahim Musa | pending",
        "checkpoint": "Why is checking capacity in the browser before approval not enough?"
      }
    ],
    "workedExamples": [
      {
        "title": "Check room occupancy",
        "prompt": "Count approved applications per room and compare with capacity for one session.",
        "reasoning": [
          "Approved status determines occupancy.",
          "Group by room so each room gets one summary row.",
          "Keep capacity beside the count for interpretation."
        ],
        "solution": "SELECT r.block, r.room_number, r.capacity, COUNT(a.id) AS approved_count FROM rooms r LEFT JOIN hostel_applications a ON a.room_id = r.id AND a.status = 'approved' AND a.session = '2026-2027' GROUP BY r.id, r.block, r.room_number, r.capacity ORDER BY r.block, r.room_number;",
        "result": "block | room_number | capacity | approved_count\nA | 12 | 2 | 1",
        "whyItWorks": "LEFT JOIN keeps empty rooms visible, and the count shows one of two spaces used."
      },
      {
        "title": "Spot and fix: screen-first duplicate allocation",
        "prompt": "Fix a design that only disables the apply button, stores room as free text, and lets officers approve without a capacity transaction.",
        "reasoning": [
          "A disabled button does not stop retries or crafted requests.",
          "Free-text room names create spelling variants and weak references.",
          "Approval must recheck capacity and status atomically on the server."
        ],
        "solution": "UNIQUE (student_id, session)\nroom_id INTEGER REFERENCES rooms(id)\n-- Server transaction: lock or recheck room occupancy, verify status is pending,\n-- then set room_id and status = 'approved' together.",
        "result": "Duplicate applications are rejected, rooms are referenced by key, and the last bed cannot be promised twice by concurrent approvals.",
        "whyItWorks": "Constraints, references, and transactions protect rules that interface hints cannot."
      }
    ],
    "guided": [
      {
        "prompt": "Extend the capstone with payments: state table, keys, status values, and one API error case.",
        "hints": [
          "Payment belongs to an application or student and needs its own identity.",
          "Reference must be unique.",
          "Duplicate or failed payment needs a clear status or conflict response."
        ],
        "solution": "CREATE TABLE payments (\n  id INTEGER PRIMARY KEY,\n  application_id INTEGER NOT NULL REFERENCES hostel_applications(id) ON DELETE RESTRICT,\n  reference TEXT NOT NULL UNIQUE,\n  amount_kobo INTEGER NOT NULL CHECK (amount_kobo > 0),\n  status TEXT NOT NULL CHECK (status IN ('pending','paid','failed'))\n);\nAPI: duplicate reference returns 409 with code PAYMENT_REFERENCE_EXISTS.",
        "explanation": "Money is stored in kobo, references cannot repeat, and clients can handle the conflict explicitly."
      }
    ],
    "misconceptions": [
      "A schema is not finished when tables exist; constraints, queries, and failure cases complete it.",
      "Capacity is a concurrency rule, not only a number displayed on a page.",
      "The application contract must state identity, validation, errors, and retry behaviour."
    ],
    "transfer": "For a shop, library, or registration problem, produce schema, queries, form rules, API responses, and client states, then test duplicates and concurrent actions.",
    "recap": [
      "Requirements become entities, relationships, constraints, and queries.",
      "The server owns identity, validation, capacity, and transactions.",
      "Forms, APIs, and client states must match the schema rules.",
      "Next, continue into the DBMS course or build a small project that joins a web interface to a real database."
    ]
  },
  "operating-systems-1": {
    "prerequisites": [
      "Basic computer parts: CPU, RAM, storage and input devices",
      "What a running program does with data and files"
    ],
    "sections": [
      {
        "heading": "One phone, many competing demands",
        "explanation": "Your phone is recording a lecture, downloading slides on a weak data bundle, and playing a voice note at once. The hardware is limited: one or a few CPU cores, fixed RAM, one storage device, and a battery. An operating system (OS) is the system software that manages those resources and gives programs safe, convenient ways to use them. Without it, every app would need its own drivers, its own timing, and its own protection from other apps, and one faulty app could corrupt everything.",
        "checkpoint": "Name two hardware resources two apps on your phone compete for."
      },
      {
        "heading": "Resources versus abstractions",
        "explanation": "A resource is a real, limited thing: CPU time, RAM bytes, disk blocks, network bandwidth. An abstraction is the simpler view the OS presents: a process instead of raw CPU registers, a file instead of disk blocks, a socket instead of network hardware. This distinction matters because programs work with abstractions, while the OS maps them onto resources and decides who gets what, when. When storage is full, the abstraction leaks: saving a file fails because the underlying blocks are gone."
      },
      {
        "heading": "The core responsibilities",
        "explanation": "Four duties cover most OS work. First, resource allocation: scheduling the CPU, dividing memory, and sharing devices fairly or by priority. Second, isolation and protection: one process must not read another process memory or overwrite its files without permission. Third, services through system calls, such as opening files or sending network data. Fourth, bookkeeping: tracking accounts, permissions, usage, and errors so problems can be diagnosed. A core OS responsibility is therefore managing resources safely, not running your application logic for you.",
        "checkpoint": "Which duty stops a faulty hostel Wi-Fi login app from reading your banking app memory?"
      },
      {
        "heading": "Kernel, drivers and user space",
        "explanation": "The kernel is the privileged core of the OS that can control hardware directly. Drivers are components that know how to talk to specific devices, such as a printer or network card. User space is where ordinary apps run with restricted rights, asking the kernel for services. This split is like a clinic: patients make requests at reception, but only staff enter the drug store. Restriction feels slower, yet it prevents accidents and attacks from reaching the whole machine."
      }
    ],
    "workedExamples": [
      {
        "title": "Sorting resources and abstractions",
        "prompt": "Classify each item: CPU core, process, disk blocks, file, RAM bytes, socket.",
        "reasoning": [
          "Ask whether the item is physical and limited, or a named view created by the OS.",
          "CPU core, disk blocks and RAM bytes exist in hardware and can run out.",
          "Process, file and socket are OS-created views that hide hardware detail."
        ],
        "solution": "Resources: CPU core, disk blocks, RAM bytes. Abstractions: process, file, socket.",
        "result": "Programs request abstractions; the OS allocates resources behind them.",
        "whyItWorks": "The test is physical scarcity versus a managed interface, not whether the item feels tangible on screen."
      },
      {
        "title": "Spot and fix: the OS runs my code",
        "prompt": "A student says: the OS executes my Python logic and decides my hostel fees. Find the mistake.",
        "reasoning": [
          "The CPU executes instructions; the OS schedules which process gets the CPU.",
          "Fee rules are application logic written by developers, not OS policy.",
          "The OS supplies files, memory and network services that the app uses."
        ],
        "solution": "Correct claim: the OS allocates CPU time and services; the Python process runs the fee logic.",
        "result": "Responsibility is separated between platform management and application decisions.",
        "whyItWorks": "It preserves the boundary that lets many different apps share one machine safely."
      }
    ],
    "guided": [
      {
        "prompt": "A registration portal slows down when 500 students submit forms together. Identify the likely resources under pressure and one OS action that helps.",
        "hints": [
          "Think beyond CPU: memory, disk writes and network links also saturate.",
          "The OS can schedule fairly, queue requests, or reject excess work.",
          "Separate the portal logic from the platform managing it."
        ],
        "solution": "CPU, RAM, disk and network are contended. The OS schedules processes, queues I/O, and protects each process so one heavy request does not crash the rest.",
        "explanation": "Good answers name scarce resources first, then match an OS mechanism to each pressure point."
      }
    ],
    "misconceptions": [
      "The OS is just the desktop screen and icons: the interface is one client of deeper kernel services.",
      "More RAM removes the need for management: larger resources still need allocation and protection.",
      "Every slow app means a weak CPU: disk, network, memory pressure or waiting for locks may dominate."
    ],
    "transfer": "Inspect your phone during a busy moment and list three running activities, the hardware resource each one pressures most, the abstraction each app sees, and one failure you would expect if the OS stopped isolating them. Explain your reasoning in plain sentences, and note which resource you would upgrade first and why that choice beats the alternatives for your own usage pattern.",
    "recap": [
      "Resources are scarce hardware; abstractions are the managed views programs use.",
      "The OS allocates, isolates, serves requests and keeps records.",
      "Kernel code is privileged; ordinary apps run restricted in user space.",
      "Next, processes show how the OS packages a running program."
    ]
  },
  "operating-systems-2": {
    "prerequisites": [
      "Operating system responsibilities and resource abstractions",
      "Programs, files and memory at an introductory level"
    ],
    "sections": [
      {
        "heading": "Registration day and the queue of jobs",
        "explanation": "During course registration, your browser, a PDF reader and a music app all seem alive together, yet the CPU runs only a few instruction streams at any instant. A process is a running program with its own memory, open files, permissions and execution state. The OS switches between processes so quickly that they appear simultaneous. A saved program on disk is not a process; it becomes one when the OS loads it and starts executing it.",
        "checkpoint": "Why is a downloaded installer file not yet a process?"
      },
      {
        "heading": "What a process contains",
        "explanation": "A process address space is the range of memory addresses it may use, holding code, data, heap and stack. The OS also records its process identifier, owner, priority, open file descriptors and CPU registers when it is not running. Two copies of the same editor are two processes with separate documents in memory. Closing one should not erase the other unsaved work, because their state is separate even though the program code is shared on disk."
      },
      {
        "heading": "States: running, ready and blocked",
        "explanation": "A running process is executing on a CPU. A ready process could run but waits for a CPU. A blocked process waits for an event, such as disk I/O, network data, a timer, or user input, so giving it CPU now would waste time. If a process is waiting for disk I/O, it is blocked. When the disk finishes, the OS moves it to ready, and the scheduler later chooses it. New and terminated states mark creation and exit.",
        "checkpoint": "A video app waits for network packets. Is it ready or blocked, and why?"
      },
      {
        "heading": "Isolation and its cost",
        "explanation": "Process isolation means one process normally cannot read or corrupt another process memory. The OS enforces this with memory protection and permission checks. Isolation makes crashes survivable: a faulty calculator need not take down the registration browser. The cost is communication: processes must use files, pipes, sockets or shared memory set up through the OS, which is usually more work than sharing variables inside one process. Safety and convenience pull in opposite directions, so design chooses deliberately."
      }
    ],
    "workedExamples": [
      {
        "title": "Tracing process states",
        "prompt": "A shop stock app reads a barcode file from disk, then updates totals, then waits for the cashier to type a price. Trace its states.",
        "reasoning": [
          "While the disk read is outstanding, the app cannot proceed, so it is blocked.",
          "When data arrives it becomes ready, then running while it updates totals.",
          "Waiting for typed input blocks it again until the event occurs."
        ],
        "solution": "Blocked on disk, ready, running, blocked on input, ready, running.",
        "result": "State follows what the process is waiting for, not whether its window is visible.",
        "whyItWorks": "The scheduler only needs ready processes; blocked ones cannot use CPU productively yet."
      },
      {
        "title": "Spot and fix: same program, same memory",
        "prompt": "A student opens two copies of a notes app and expects edits in one to appear instantly in the other because it is the same program. Fix the claim.",
        "reasoning": [
          "Each launch normally creates a separate process with separate memory.",
          "They may both save to the same file, but only through explicit file operations.",
          "Instant sharing needs designed communication or shared storage, not identical code."
        ],
        "solution": "The copies are isolated processes; synchronisation must be built through files or messages.",
        "result": "Same program does not mean same process or same variables.",
        "whyItWorks": "Isolation is the default, and sharing is an explicit, controlled exception."
      }
    ],
    "guided": [
      {
        "prompt": "Your transport booking app freezes while waiting for a slow network, but music keeps playing. Explain this using process states and isolation.",
        "hints": [
          "Decide whether the booking process is blocked or merely ready.",
          "Music is a different process, so the scheduler can run it.",
          "A freeze in one window does not prove the whole OS has stopped."
        ],
        "solution": "The booking process is blocked on network I/O, while the music process remains ready or running. Isolation and scheduling let music continue.",
        "explanation": "The explanation works because waiting is per process, and CPU time goes to processes able to progress."
      }
    ],
    "misconceptions": [
      "A process is the same as a program file: one program can create many processes, or none.",
      "Blocked means crashed: blocked processes are healthy but waiting for an event.",
      "Ready means running: ready processes still need the scheduler to grant a CPU."
    ],
    "transfer": "Choose four apps you use in the hostel and describe, for each one, a moment when it is running, ready, or blocked, naming the event it waits for when blocked. Then explain what would go wrong if all four shared one unprotected memory space, and give one benefit isolation gives you during an exam week when a crash would be costly.",
    "recap": [
      "A process is a running program with private state and resources.",
      "Running, ready and blocked describe CPU access and waiting.",
      "Waiting for disk I/O means blocked until the event completes.",
      "Next, threads split execution inside one process."
    ]
  },
  "operating-systems-3": {
    "prerequisites": [
      "Process states, address spaces and isolation",
      "Variables, functions and simple program execution order"
    ],
    "sections": [
      {
        "heading": "One clinic app, several jobs at once",
        "explanation": "A clinic app must keep its screen responsive while it uploads records over a poor network and prints a receipt. Doing these one after another would freeze the interface. A thread is an independent stream of execution inside a process, with its own program counter, registers and stack. Threads in the same process share the address space: code, heap data and open files. That sharing makes cooperation easy, and mistakes dangerous.",
        "checkpoint": "What does each thread keep private, and what do threads share?"
      },
      {
        "heading": "Why threads help, and when they do not",
        "explanation": "Threads help when work can overlap: one waits for network while another handles clicks, or several cores compute parts of an image in parallel. They do not magically speed a single sequential calculation, and on one core they still take turns. Creating threads is usually cheaper than creating processes because less state is duplicated, but exact costs vary by OS and workload. Extra threads also add scheduling, memory for stacks, and coordination bugs, so more is not automatically better."
      },
      {
        "heading": "Race conditions with a shared counter",
        "explanation": "A race condition occurs when correctness depends on the unpredictable timing of concurrent operations. Suppose two threads each add 1 to a shared counter starting at 0, using read, add, write steps. If both read 0 before either writes, both write 1, and one increment is lost. The final value is 1, not 2. Nothing is wrong with addition itself; the problem is that a multi-step update was not protected as one indivisible action.",
        "code": "counter = 0\nThread A reads 0\nThread B reads 0\nThread A writes 0 + 1 = 1\nThread B writes 0 + 1 = 1\nFinal counter = 1 (expected 2)",
        "checkpoint": "Which interleaving gives the correct answer 2?"
      },
      {
        "heading": "Sharing needs discipline",
        "explanation": "Because threads share memory, one thread can corrupt data another thread is using, and a crash in one thread usually kills the whole process. Programmers therefore guard shared data with locks, pass messages through queues, or give each thread its own data and combine results later. Processes give stronger isolation; threads give cheaper sharing. A browser may use both: processes for tabs or sites, threads inside each process for rendering, network and interface work."
      }
    ],
    "workedExamples": [
      {
        "title": "Choosing threads for a download manager",
        "prompt": "A data-bundle app downloads a file, updates a progress bar, and lets the user cancel. Propose a thread design.",
        "reasoning": [
          "Network waiting should not block the interface, so downloading needs its own execution stream.",
          "The interface thread reads shared progress and sets a shared cancel flag.",
          "Shared progress and cancel state need synchronisation or atomic operations."
        ],
        "solution": "One UI thread, one download thread, protected shared progress and cancellation state.",
        "result": "The screen stays responsive while the download waits on the network.",
        "whyItWorks": "Overlap matches the waiting pattern, and shared state is small and explicitly guarded."
      },
      {
        "title": "Spot and fix: threads are isolated like processes",
        "prompt": "A student says a faulty thread cannot harm other threads because each has its own memory. Correct this.",
        "reasoning": [
          "Threads have private stacks and registers, but share heap and global data.",
          "A bad write to shared data can corrupt work for every thread in the process.",
          "A fatal fault usually terminates the process, ending all its threads."
        ],
        "solution": "Threads share an address space, so they are not isolated like separate processes.",
        "result": "Sharing is the benefit and the risk of threads.",
        "whyItWorks": "It names exactly what is private and what is shared, which predicts the failure mode."
      }
    ],
    "guided": [
      {
        "prompt": "Two threads sell the last hostel bed. Each checks seats left, sees 1, then records a sale. What can happen, and what must be protected?",
        "hints": [
          "Treat check and record as separate steps that can interleave.",
          "Both threads may pass the check before either records the sale.",
          "The check-and-book sequence must become one protected critical section."
        ],
        "solution": "Both may sell the same bed, overselling by one. Checking availability and booking must be atomic under a lock.",
        "explanation": "This is the counter race in business clothing: a shared value, multi-step update, bad interleaving."
      }
    ],
    "misconceptions": [
      "Threads each get a full copy of process memory: they share the address space.",
      "Adding threads always speeds programs: coordination and single-core limits can erase gains.",
      "Races are rare enough to ignore: rare timing bugs still corrupt real bookings and balances."
    ],
    "transfer": "Design a small transport app feature that uses two threads, stating what each thread does, what data they share, what stays private, and one race that could occur if sharing is unguarded. Then argue whether separate processes would be safer for that feature, considering crash impact, communication effort, and how much data must move between the parts every second.",
    "recap": [
      "A thread is an execution stream inside a process.",
      "Threads share memory but keep private stacks and registers.",
      "Unprotected multi-step updates can lose work through races.",
      "Next, CPU scheduling decides which ready work runs."
    ]
  },
  "operating-systems-4": {
    "prerequisites": [
      "Process states: running, ready and blocked",
      "Basic averages and reading a timeline"
    ],
    "sections": [
      {
        "heading": "Who gets the CPU next?",
        "explanation": "At a registration desk, one long complaint can block twenty quick stamps, yet constant switching wastes time. CPU scheduling is the OS policy for choosing which ready process runs next, and for how long. A burst is the CPU time a process needs before it blocks or finishes. Preemption means pausing a running process to switch to another. No policy wins on throughput, responsiveness, fairness and overhead at once.",
        "checkpoint": "Why can the fastest average completion still feel unfair to users?"
      },
      {
        "heading": "Metrics you must compute carefully",
        "explanation": "Turnaround time is completion time minus arrival time: how long the job took from entering to finishing. Waiting time is turnaround minus burst: time spent ready but not running. Response time is first run time minus arrival. Averages hide extremes, so also ask whether a process starves, waiting indefinitely while others are chosen. In all traces below, P1 arrives at 0 with burst 6, P2 at 2 with burst 4, and P3 at 4 with burst 2.",
        "code": "Process  Arrival  Burst\nP1       0        6\nP2       2        4\nP3       4        2"
      },
      {
        "heading": "FCFS and SJF traces",
        "explanation": "First come, first served (FCFS) runs jobs in arrival order without preemption. Shortest job first (SJF) here is nonpreemptive: when the CPU frees, it picks the ready job with smallest burst. At time 0 only P1 exists, so both start P1. FCFS then runs P2 before P3, while SJF picks short P3 at time 6. SJF improves both averages here, but future bursts are rarely known exactly, and long jobs can starve.",
        "code": "FCFS: | P1 0-6 | P2 6-10 | P3 10-12 |\nFCFS waiting: P1 0, P2 4, P3 6; average 3.33\nFCFS turnaround: P1 6, P2 8, P3 8; average 7.33\nSJF:  | P1 0-6 | P3 6-8 | P2 8-12 |\nSJF waiting: P1 0, P2 6, P3 2; average 2.67\nSJF turnaround: P1 6, P2 10, P3 4; average 6.67"
      },
      {
        "heading": "Round robin and the quantum trade-off",
        "explanation": "Round robin (RR) gives each ready process a fixed quantum, then preempts it and moves to the next. Below, quantum is 2, and new arrivals join the queue before a preempted process rejoins. RR lets P3 finish at 8 instead of 12 under FCFS, but average waiting rises to 4.00. A very small quantum increases context-switch overhead: saving and restoring state consumes CPU. A huge quantum makes RR behave like FCFS.",
        "code": "RR q=2: |P1 0-2|P2 2-4|P1 4-6|P3 6-8|P2 8-10|P1 10-12|\nRR waiting: P1 6, P2 4, P3 2; average 4.00\nRR turnaround: P1 12, P2 8, P3 4; average 8.00",
        "checkpoint": "What happens to overhead and responsiveness as the quantum shrinks toward zero?"
      }
    ],
    "workedExamples": [
      {
        "title": "Checking one waiting time by hand",
        "prompt": "Under FCFS above, verify P3 waiting and turnaround times from first principles.",
        "reasoning": [
          "P3 arrives at 4 and completes at 12, so turnaround is 12 minus 4, which is 8.",
          "Its burst is 2, so waiting is turnaround 8 minus burst 2, which is 6.",
          "On the trace, P3 waits from 4 to 10 before running, also 6 units."
        ],
        "solution": "P3 turnaround 8, waiting 6 under FCFS.",
        "result": "Two methods agree: formula and timeline.",
        "whyItWorks": "Waiting excludes both time before arrival and time actually running."
      },
      {
        "title": "Spot and fix: smaller quantum is always better",
        "prompt": "A student proposes quantum 0.001 so every app feels instant. Find the flaw.",
        "reasoning": [
          "Each switch costs real CPU time for saving state and disturbing caches.",
          "With a tiny quantum, switches dominate and useful progress per slice shrinks.",
          "Responsiveness improves only until overhead eats the benefit."
        ],
        "solution": "Choose a quantum large enough to amortise switch cost, small enough for responsiveness.",
        "result": "Scheduling is a trade-off, not a race to the smallest slice.",
        "whyItWorks": "It counts the scheduler own cost, which the original claim ignored."
      }
    ],
    "guided": [
      {
        "prompt": "Using the same three processes, which policy would you pick for a hostel kiosk where quick balance checks must feel responsive, and what do you sacrifice?",
        "hints": [
          "Compare P3 completion under FCFS, SJF and RR.",
          "SJF has the best averages here but needs burst knowledge.",
          "RR bounds how long a ready job waits for a first slice."
        ],
        "solution": "RR is defensible for responsiveness: P3 finishes at 8 and no job waits long for a slice, at the cost of higher average waiting, 4.00, and switch overhead.",
        "explanation": "The right policy depends on the metric users feel, not only the smallest average."
      }
    ],
    "misconceptions": [
      "Waiting time includes time before arrival: it counts only ready time after arrival.",
      "SJF is always implementable exactly: future burst lengths are usually estimated, not known.",
      "Round robin always lowers average waiting: here it raised it while improving responsiveness."
    ],
    "transfer": "Invent three jobs with arrival and burst times for a clinic printer queue, draw FCFS and round robin traces, and compute every waiting and turnaround time plus both averages. Recommend a policy for urgent referral letters versus routine reports, explaining fairness and starvation risk.",
    "recap": [
      "Turnaround is completion minus arrival; waiting is turnaround minus burst.",
      "FCFS is simple, SJF favours short jobs, RR favours responsiveness.",
      "In our trace, SJF averaged 2.67 waiting; RR averaged 4.00.",
      "Next, synchronisation protects shared data from races."
    ]
  },
  "operating-systems-5": {
    "prerequisites": [
      "Threads, shared memory and race conditions",
      "Queues and producer-consumer style thinking"
    ],
    "sections": [
      {
        "heading": "The last seat sold twice",
        "explanation": "Two students tap book at the same moment for the last seat on a campus shuttle. Both requests read seats left as 1, both pass the check, and both receive confirmations. Synchronisation is the coordination that prevents concurrent threads from corrupting shared state or violating rules. The fix is not hoping requests arrive politely; it is making check-and-book indivisible. Similar races affect shop stock, wallet balances, and clinic appointment slots, anywhere a decision and an update must agree.",
        "checkpoint": "Which two steps must not be separated by another booking?"
      },
      {
        "heading": "Critical sections and mutexes",
        "explanation": "A critical section is code that accesses shared data and must not run concurrently with other critical sections for that data. A mutex, short for mutual exclusion lock, allows only one holder at a time: a thread locks it, enters, then unlocks. Others wait. A mutex provides mutual exclusion. Keep critical sections short, never wait for slow network inside one if avoidable, and always unlock, including on error paths, or every later thread blocks behind a lock nobody releases.",
        "code": "lock(seat_mutex)\nif seats_left > 0:\n    seats_left = seats_left - 1\n    booked = True\nunlock(seat_mutex)"
      },
      {
        "heading": "Semaphores and bounded queues",
        "explanation": "A semaphore is a counter with wait and signal operations, used to limit how many threads use a resource or to signal that items exist. In a bounded queue, a producer adds orders and a consumer processes them, with fixed capacity. Two semaphores help: empty slots and full slots, plus a mutex for the queue itself. This stops a fast producer overrunning memory and stops consumers reading from an empty queue, common in print spoolers and message pipelines.",
        "code": "Producer: wait(empty); lock(m); enqueue(item); unlock(m); signal(full)\nConsumer: wait(full); lock(m); item = dequeue(); unlock(m); signal(empty)",
        "checkpoint": "Why does the queue still need a mutex when semaphores exist?"
      },
      {
        "heading": "Condition variables and waiting well",
        "explanation": "A condition variable lets a thread sleep until another thread signals that some condition may now hold, such as a seat becoming free. The waiting thread must recheck the condition in a loop after waking, because another thread may take the seat first, and some systems allow spurious wakeups. Busy-waiting, repeatedly checking in a tight loop, wastes CPU and battery, so sleeping waits are preferred for anything beyond very short spins. Correct waiting is part of correctness, not just efficiency."
      }
    ],
    "workedExamples": [
      {
        "title": "Fixing the seat-booking race",
        "prompt": "Rewrite the double-sale booking so exactly one student gets the last seat.",
        "reasoning": [
          "The shared data is seats_left, and the rule is never sell below zero.",
          "Reading, checking and decrementing must happen inside one critical section.",
          "Confirmation messages can be sent after unlocking to keep the section short."
        ],
        "solution": "Lock, check seats_left, decrement if positive, record outcome, unlock, then notify.",
        "result": "The second thread sees seats_left as 0 and is refused or waitlisted.",
        "whyItWorks": "Serialising the decision makes the second check observe the first booking."
      },
      {
        "title": "Spot and fix: lock only the write",
        "prompt": "A student locks only the decrement line, leaving the seats check outside the lock. Why does the race remain?",
        "reasoning": [
          "Both threads can still read seats_left as 1 before either locks.",
          "The lock then serialises two decrements based on stale decisions.",
          "Protection must cover the whole check-and-update sequence, not one line."
        ],
        "solution": "Move the check inside the same critical section as the decrement.",
        "result": "Decisions are made on current data, so overselling stops.",
        "whyItWorks": "Atomicity must cover the invariant, the rule that seats never go negative."
      }
    ],
    "guided": [
      {
        "prompt": "A hostel laundry app allows 3 machines. Design synchronisation so a fourth user waits instead of overbooking.",
        "hints": [
          "A counting semaphore starting at 3 fits a limited pool.",
          "Wait before starting a wash, signal when the machine frees.",
          "Consider fairness: who wakes first when a machine frees?"
        ],
        "solution": "Use a semaphore initialised to 3: wait to claim a machine, signal on completion. A queue adds fairness if order matters.",
        "explanation": "Counting semaphores model pools, while mutexes model single-owner sections."
      }
    ],
    "misconceptions": [
      "A mutex makes code faster: it makes shared access correct, sometimes at a speed cost.",
      "Locking any one line fixes a race: the whole invariant must be inside the section.",
      "Signals guarantee the condition holds: woken threads must recheck before acting."
    ],
    "transfer": "Pick a shared resource in a shop or clinic system, state the invariant that must never break, and write pseudocode using a mutex, semaphore, or condition variable that protects it. Show a two-thread interleaving that breaks the system without your design, then trace the same interleaving with your design and explain where the second thread waits and what it observes on waking.",
    "recap": [
      "Races break invariants when decisions use stale shared data.",
      "A mutex provides mutual exclusion around a critical section.",
      "Semaphores count resources; condition variables wait for state changes.",
      "Next, deadlocks show how locking itself can freeze a system."
    ]
  },
  "operating-systems-6": {
    "prerequisites": [
      "Mutexes, critical sections and shared resources",
      "Directed graphs: nodes, edges and cycles"
    ],
    "sections": [
      {
        "heading": "Two clerks, two keys, no progress",
        "explanation": "One hostel clerk holds the store key and waits for the ledger; another holds the ledger and waits for the store key. Neither can proceed, and neither will release what they hold. A deadlock is a state where a set of processes or threads each wait for a resource held by another in the set, so none can progress. In software this freezes transfers, bookings and database updates, often only under load, which makes it hard to reproduce in quiet testing.",
        "checkpoint": "Why will waiting longer not resolve a true deadlock?"
      },
      {
        "heading": "The four necessary conditions",
        "explanation": "Deadlock needs four conditions together. Mutual exclusion: a resource can be held by only one thread at a time. Hold and wait: a thread holds some resources while requesting more. No preemption: resources cannot be forcibly taken away safely. Circular wait: threads form a cycle of waiting on each other. Remove any one condition and deadlock cannot occur. Prevention strategies each attack a chosen condition, trading convenience or performance for a guarantee.",
        "checkpoint": "Which condition does releasing all locks before retrying attack?"
      },
      {
        "heading": "Wait-for graphs",
        "explanation": "A wait-for graph draws an edge from a waiting thread to the holder of the resource it wants. A cycle in this graph signals deadlock when each resource has a single instance. Suppose transfer A locks account 1 then wants account 2, while transfer B locks account 2 then wants account 1. Edges A to B and B to A form a cycle. Detection systems build such graphs periodically, then abort or roll back a chosen victim to break the cycle.",
        "code": "A holds account1, waits for account2 (held by B)\nB holds account2, waits for account1 (held by A)\nWait-for edges: A -> B, B -> A  (cycle = deadlock)"
      },
      {
        "heading": "Prevention, avoidance and detection",
        "explanation": "Consistent lock ordering prevents circular wait: every thread acquires locks in the same global order, for example lower account number first, so cycles cannot form. Other prevention options include acquiring all locks at once, or timing out and retrying, though retries can livelock if threads repeatedly collide. Avoidance, such as the Banker algorithm, grants requests only if a safe completion order still exists, but needs advance maximum claims. Detection allows deadlock, finds cycles, and recovers by aborting a victim, suitable when deadlock is rare."
      }
    ],
    "workedExamples": [
      {
        "title": "Ordering two account locks",
        "prompt": "Transfers between accounts 7 and 3 deadlock. Apply lock ordering to fix them.",
        "reasoning": [
          "Define one global order: always lock the lower account number first.",
          "Both transfer directions then lock account 3 before account 7.",
          "The second transfer waits holding nothing the first needs, so no cycle forms."
        ],
        "solution": "Sort account ids and lock in ascending order for every transfer.",
        "result": "Circular wait is impossible for these locks.",
        "whyItWorks": "A cycle would require acquiring a lower lock after a higher one somewhere, which the rule forbids."
      },
      {
        "title": "Spot and fix: add a third lock",
        "prompt": "A student fixes a deadlock by adding another mutex around one transfer only. Why is this unreliable?",
        "reasoning": [
          "The other path can still acquire the original locks in the opposite order.",
          "Extra locks add new hold-and-wait combinations and new possible cycles.",
          "A fix must impose one discipline on every path that takes these locks."
        ],
        "solution": "Apply the same global lock ordering everywhere the accounts are locked together.",
        "result": "All paths agree, so circular wait cannot arise.",
        "whyItWorks": "Deadlock freedom is a system-wide property, not a local patch."
      }
    ],
    "guided": [
      {
        "prompt": "A printer service holds the paper-tray lock and waits for the network lock; an update service does the reverse. Name the four conditions and propose a prevention.",
        "hints": [
          "Each lock is exclusive and held while waiting for the other.",
          "Neither service releases its lock, and edges form a cycle.",
          "Ordering both acquisitions the same way breaks circular wait."
        ],
        "solution": "Mutual exclusion, hold and wait, no preemption and circular wait all hold. Require both services to lock network before paper tray, or acquire both atomically.",
        "explanation": "Naming the conditions points directly at which one your prevention removes."
      }
    ],
    "misconceptions": [
      "Deadlock means the program is merely slow: deadlocked threads make no progress at all.",
      "Timeouts prove deadlock freedom: they recover, but repeated collisions can livelock.",
      "One careful function prevents deadlock: every locking path must follow the discipline."
    ],
    "transfer": "Describe a three-thread deadlock in a transport or clinic system, draw its wait-for edges in text, and verify the cycle exists. Then choose prevention, avoidance, or detection for that system and defend the choice using how often contention occurs, whether maximum resource needs are known in advance, and what aborting a victim would cost real users mid-transaction.",
    "recap": [
      "Deadlock is circular waiting with no possible progress.",
      "Four conditions must hold together for deadlock to occur.",
      "Consistent lock ordering prevents circular wait.",
      "Next, memory management protects and divides RAM."
    ]
  },
  "operating-systems-7": {
    "prerequisites": [
      "Process address spaces and isolation",
      "Binary units: bytes, kilobytes and powers of two"
    ],
    "sections": [
      {
        "heading": "Two apps, one address, no clash",
        "explanation": "Your banking app and a game may both use virtual address 10000, yet neither sees the other data. A virtual address is the address a process uses; a physical address is the actual location in RAM. The OS and memory hardware translate between them for every access. This lets each process enjoy a private, tidy address space starting near zero, while the OS places its pieces wherever physical memory is free. Without translation, programs would collide and corrupt each other constantly.",
        "checkpoint": "Why can two processes safely use the same virtual address?"
      },
      {
        "heading": "Pages, frames and translation",
        "explanation": "Memory is divided into fixed-size pages in virtual space and frames in physical space. Page sizes vary by system; 4096 bytes is a common example. A page table maps each virtual page to a frame, with permission bits. To translate, split the virtual address into page number and offset within the page. The offset stays unchanged; only the page number is replaced by the frame number. Hardware caches recent translations in a TLB, a small fast lookup cache, to avoid slowing every access.",
        "code": "Page size 4096 bytes; virtual address 10000\nPage number = 10000 / 4096 = 2 (integer division)\nOffset = 10000 - 2 x 4096 = 1808\nIf page 2 maps to frame 5:\nPhysical address = 5 x 4096 + 1808 = 22288"
      },
      {
        "heading": "Allocation and protection",
        "explanation": "When a process needs more memory, the OS allocates frames and updates its page table; freeing returns frames for reuse. Protection comes from page table entries: pages can be read-only, non-executable, or absent, so a stray write triggers a fault the OS can handle, often by terminating the offending process. Code pages are commonly read and execute but not write, which blocks some attacks that try to modify instructions. The same virtual address in two processes maps to different physical pages, so isolation is enforced by translation itself.",
        "checkpoint": "What should happen when a process writes to a read-only code page?"
      },
      {
        "heading": "Fragmentation: wasted gaps",
        "explanation": "Fragmentation is memory wasted because free space is in unusable pieces or partly filled units. External fragmentation means total free memory is enough, but no single contiguous block fits a request, like hostel rooms scattered across floors when a group needs adjoining rooms. Paging largely removes external fragmentation because any frame can hold any page. Internal fragmentation remains: the last page of a region may be partly unused, wasting on average about half a page per region. Larger pages reduce table size but raise internal waste."
      }
    ],
    "workedExamples": [
      {
        "title": "Translating an address step by step",
        "prompt": "With 4096-byte pages, virtual address 10000 maps page 2 to frame 5. Find the physical address.",
        "reasoning": [
          "Divide 10000 by 4096: page number 2, remainder offset 1808.",
          "Replace page 2 with frame 5, keeping offset 1808 unchanged.",
          "Physical address is 5 times 4096 plus 1808, which equals 22288."
        ],
        "solution": "Physical address 22288.",
        "result": "Only the page part changes; the offset is preserved.",
        "whyItWorks": "Pages and frames are the same size, so position within the unit is identical."
      },
      {
        "title": "Spot and fix: same address, same data",
        "prompt": "A student claims two apps using address 10000 must share that memory. Correct the claim.",
        "reasoning": [
          "Address 10000 is virtual, interpreted through each process own page table.",
          "The tables can map page 2 to different frames for the two processes.",
          "Sharing happens only if the OS deliberately maps the same frame into both."
        ],
        "solution": "Same virtual address normally means different physical pages per process.",
        "result": "Private address spaces coexist without collision.",
        "whyItWorks": "Translation is per process, so identical inputs can resolve differently."
      }
    ],
    "guided": [
      {
        "prompt": "A phone with little RAM runs a browser and a music app. Explain how paging and protection keep them apart, and what happens if the browser writes outside its memory.",
        "hints": [
          "Each process has its own page table mapping to separate frames.",
          "Invalid or read-only entries cause a fault on bad access.",
          "The OS can kill the faulty process while music continues."
        ],
        "solution": "Separate page tables map each app to its own frames. A write outside valid writable pages faults, and the OS typically terminates the browser only.",
        "explanation": "Protection is checked during translation, on every access, by hardware and OS together."
      }
    ],
    "misconceptions": [
      "Virtual memory means fake memory: it is a real addressing layer over physical RAM and storage.",
      "Page tables are consulted slowly for every byte: TLB caching makes translation fast in practice.",
      "Free memory total guarantees allocation: fragmentation can leave no suitable block."
    ],
    "transfer": "Assume 4096-byte pages and a process whose page 0 maps to frame 9, page 1 to frame 3, and page 2 is not present. Translate virtual addresses 100, 5000 and 9000, showing page, offset and physical address or the fault that occurs. Then explain what the OS might do on the fault, and why another process using address 100 is unaffected by this process mappings.",
    "recap": [
      "Virtual addresses are translated per process into physical addresses.",
      "Pages map to frames; the offset within a page is unchanged.",
      "Protection bits in page tables enforce isolation on every access.",
      "Next, virtual memory uses storage when RAM is not enough."
    ]
  },
  "operating-systems-8": {
    "prerequisites": [
      "Pages, frames, page tables and translation",
      "Disk storage is far slower than RAM"
    ],
    "sections": [
      {
        "heading": "More apps than RAM",
        "explanation": "You switch from a lecture PDF to a browser to a chat app, and each returns exactly as you left it, even though phone RAM cannot hold everything at full size. Virtual memory lets the OS keep some pages on storage and load them when needed, so total virtual space can exceed RAM. The trick works because programs use a small portion of their memory at any moment, a pattern called locality. When locality fails, performance collapses, as later sections show.",
        "checkpoint": "What property of program behaviour makes virtual memory practical?"
      },
      {
        "heading": "Page faults and replacement",
        "explanation": "A page fault occurs when a process accesses a page not currently in RAM. The OS loads it from storage, possibly evicting another page to free a frame, then restarts the instruction. Not every fault means disk access: some are resolved by allocating a fresh zero page or fixing permissions. Replacement policy chooses the victim page. FIFO evicts the oldest loaded page; LRU evicts the least recently used page, betting recent use predicts near-future use. Real systems approximate LRU because exact tracking is costly.",
        "checkpoint": "Why might a page fault be cheap sometimes and expensive other times?"
      },
      {
        "heading": "FIFO versus LRU on one trace",
        "explanation": "Take reference string 7, 0, 1, 2, 0, 3, 0, 4, 2, 3, 0, 3, 2 with 3 frames, starting empty. FIFO faults on 7, 0, 1, 2, 3, 0, 4, 2, 3, 0: that is 10 faults, with hits only on the second 0 and final 3 and 2. LRU faults on 7, 0, 1, 2, 3, 4, 2, 3, 0: 9 faults, because keeping recently used 0 avoids one reload. LRU wins here, but no policy wins on every string.",
        "code": "Reference: 7 0 1 2 0 3 0 4 2 3 0 3 2   Frames: 3\nFIFO faults: 10   hits: 3\nLRU  faults: 9    hits: 4\nBelady anomaly check (FIFO): string 1 2 3 4 1 2 5 1 2 3 4 5\n  3 frames: 9 faults    4 frames: 10 faults"
      },
      {
        "heading": "Working set and thrashing",
        "explanation": "The working set is the set of pages a process actively uses over a recent window. If RAM holds the working sets of running processes, faults are occasional. Thrashing is the collapse where processes spend more time paging pages in and out than doing useful work, because combined working sets exceed available frames. The cure is counterintuitive: run fewer processes at once, add RAM, or reduce memory demand. Belady anomaly, verified in the trace above, shows FIFO can fault more with more frames on some strings, so intuition needs checking."
      }
    ],
    "workedExamples": [
      {
        "title": "Counting LRU faults carefully",
        "prompt": "For the reference string above with 3 frames, explain why LRU faults 9 times while FIFO faults 10.",
        "reasoning": [
          "Both fault on the first four distinct pages as frames fill and turn over.",
          "LRU keeps page 0 because it was reused, so its later reference hits.",
          "FIFO evicts by load order regardless of reuse, forcing an extra reload of 0."
        ],
        "solution": "LRU 9 faults, FIFO 10 faults on this string.",
        "result": "Recency information saved one disk load here.",
        "whyItWorks": "Locality means recently used pages are likelier to be needed again soon."
      },
      {
        "title": "Spot and fix: more frames always help",
        "prompt": "A student says adding frames can never increase page faults. Use the verified numbers to correct this.",
        "reasoning": [
          "For FIFO on string 1, 2, 3, 4, 1, 2, 5, 1, 2, 3, 4, 5, 3 frames give 9 faults.",
          "The same string with 4 frames gives 10 faults under FIFO.",
          "This Belady anomaly is specific to FIFO-style policies; LRU does not show it."
        ],
        "solution": "More frames usually help, but FIFO can fault more, as 9 rising to 10 proves.",
        "result": "Policy behaviour must be verified, not assumed.",
        "whyItWorks": "FIFO eviction order changes with capacity in ways that can discard soon-needed pages."
      }
    ],
    "guided": [
      {
        "prompt": "A hostel laptop slows to a crawl when a browser, IDE and video call run together, disk light constantly on. Diagnose and propose two remedies.",
        "hints": [
          "Constant disk activity with many apps suggests paging, not CPU limits.",
          "Combined working sets likely exceed RAM, causing thrashing.",
          "Closing apps or adding RAM both restore headroom."
        ],
        "solution": "Likely thrashing: working sets exceed frames, so pages cycle through storage. Close or suspend some apps, reduce tabs, or add RAM.",
        "explanation": "The symptom pattern, many programs plus constant paging I/O, matches thrashing precisely."
      }
    ],
    "misconceptions": [
      "Every page fault reads from disk: some faults are resolved in memory, such as fresh pages.",
      "Swap space is as good as RAM: storage is far slower, so heavy paging destroys responsiveness.",
      "Thrashing means the CPU is too weak: it is a memory shortage pattern, fixed by demand or capacity."
    ],
    "transfer": "Create a reference string of at least ten page numbers, run FIFO and LRU by hand with 3 frames, and show frame contents after each reference with fault or hit marked. State both fault totals, explain which pages each policy protected or sacrificed, and connect the result to locality in a real app you use, noting one workload where your winning policy might lose.",
    "recap": [
      "Virtual memory loads pages on demand, relying on locality.",
      "FIFO evicts oldest loaded; LRU evicts least recently used.",
      "On our string, FIFO faulted 10 times and LRU 9 times.",
      "Next, file systems organise persistent data on storage."
    ]
  },
  "operating-systems-9": {
    "prerequisites": [
      "Storage devices, blocks and RAM versus disk",
      "Files and folders from everyday computer use"
    ],
    "sections": [
      {
        "heading": "Finding one receipt among thousands",
        "explanation": "A shop keeps years of receipts, stock records and photos on one drive, and expects any file back in seconds, even after power cuts. A file system is the OS component that organises persistent storage into named files and directories, tracks where their data blocks live, and enforces access rules. Raw storage is just numbered blocks; the file system gives those blocks meaning, structure and safety. Without it, every app would manage disk layout itself and collide with others.",
        "checkpoint": "What does a file system add beyond raw storage blocks?"
      },
      {
        "heading": "Names, directories and metadata",
        "explanation": "A directory maps names to file records, forming the familiar folder tree; a path is a route through directories to a file. Metadata is data about a file: size, owner, permissions, timestamps, and pointers to its data blocks. Metadata describes size, timestamps and permissions, among other facts. Renaming a file usually changes a directory entry, not the data. Two names can sometimes point to the same file record through links, so deleting one name may not delete the data while other links remain.",
        "checkpoint": "Why can renaming a huge video be nearly instant?"
      },
      {
        "heading": "Allocation: where blocks live",
        "explanation": "Allocation decides which storage blocks hold a file data. Contiguous allocation places blocks together for fast sequential reads but suffers external fragmentation as files grow. Linked allocation chains blocks, flexible but slow for random access. Indexed allocation keeps a record of block pointers, balancing growth and direct access, as in Unix-style inodes, the per-file metadata records. Modern file systems add extents, runs of contiguous blocks, plus caches that keep hot data in RAM. Free-space tracking ensures blocks are reused without being double-assigned."
      },
      {
        "heading": "Durability and journaling",
        "explanation": "Durability means data acknowledged as saved survives crashes and power loss. Writing is risky mid-update: a crash between updating a directory and writing data can leave corruption. Journaling records intended changes in a log first, so after a crash the file system can replay or discard incomplete operations and return to a consistent state. Journaling protects structure, but an app that needs its own data safe must still flush writes and design for partial records, for example writing a new file then renaming it over the old."
      }
    ],
    "workedExamples": [
      {
        "title": "Reading metadata like an investigator",
        "prompt": "A stock file shows size 2 MB, modified yesterday, owner manager, permissions read-only for staff. What does each fact tell you?",
        "reasoning": [
          "Size tells storage used and expected transfer time, not content quality.",
          "Modification time helps judge whether records are current.",
          "Owner and permissions decide who may change the file, regardless of who can see its name."
        ],
        "solution": "Metadata describes the file and its access rules without opening its contents.",
        "result": "You can audit freshness and access before reading a single record.",
        "whyItWorks": "The file system maintains these facts centrally for every file."
      },
      {
        "title": "Spot and fix: delete erases instantly",
        "prompt": "A student deletes a sensitive file and assumes its data is immediately gone from the drive. Correct this.",
        "reasoning": [
          "Deletion usually removes the directory entry and marks blocks free.",
          "Old bytes may remain until blocks are reused and overwritten.",
          "Sensitive disposal needs secure erase tools or encryption with key destruction."
        ],
        "solution": "Delete removes the name and frees blocks; data may persist until overwritten.",
        "result": "Deleted is not the same as unrecoverable.",
        "whyItWorks": "File systems optimise for speed, not forensic erasure, by default."
      }
    ],
    "guided": [
      {
        "prompt": "Power fails while a clinic app saves a patient record. Explain how journaling helps, and one extra step the app should take.",
        "hints": [
          "The journal lets the file system restore a consistent structure after reboot.",
          "Structure consistency does not guarantee the newest record content survived.",
          "Write to a temporary file, flush, then rename for atomic replacement."
        ],
        "solution": "Journaling replays or discards partial metadata updates. The app should write a new file, flush it to storage, then rename over the old record.",
        "explanation": "Layered safety works: file system protects structure, app protocol protects record meaning."
      }
    ],
    "misconceptions": [
      "Folders physically contain files like boxes: directories are name mappings to records.",
      "A file extension guarantees content type: it is a naming hint, not proof.",
      "Journaling means no data loss ever: recent unflushed writes can still be lost."
    ],
    "transfer": "Choose a folder on your phone or laptop and describe five files by name, size, modified time and likely owner or sharing status, without opening them. Then explain which allocation style would suit a huge video file versus thousands of tiny notes, how journaling would treat a crash during a rename, and what you would do before selling the device to protect deleted personal files.",
    "recap": [
      "File systems turn raw blocks into named, protected files.",
      "Metadata records size, timestamps, permissions and block locations.",
      "Allocation balances growth, speed and fragmentation.",
      "Next, permissions decide who may do what to files."
    ]
  },
  "operating-systems-10": {
    "prerequisites": [
      "Files, directories and metadata",
      "Users, groups and shared computers"
    ],
    "sections": [
      {
        "heading": "The shop computer everyone shares",
        "explanation": "A shop computer holds stock records, staff messages and the owner bank documents, but cashiers only need the sales app. Permissions are rules the OS checks before allowing an account or process to read, write or execute a file or use a device. Least privilege means granting only the access a task truly needs, for only as long as needed. It is the safest default because mistakes and attacks inherit the same limits as the account they run under.",
        "checkpoint": "What access does a cashier need, and what should stay out of reach?"
      },
      {
        "heading": "Unix mode bits and the numeric form",
        "explanation": "Unix-style permissions give three classes: owner, group and others, each with read, write and execute bits. Read is worth 4, write 2, execute 1, and each class digit is their sum. Mode 640 means owner 6, read plus write; group 4, read only; others 0, nothing: written rw-r-----. Mode 755 means owner 7, read write execute; group 5, read execute; others 5: rwxr-xr-x, typical for a program everyone may run but only the owner may change. For directories, execute means permission to access entries inside.",
        "code": "r=4  w=2  x=1\n640 = rw- r-- ---  (owner read/write, group read, others none)\n755 = rwx r-x r-x  (owner all, group read/execute, others read/execute)\n600 = rw- --- ---  (private file, owner only)"
      },
      {
        "heading": "ACLs and finer control",
        "explanation": "Access control lists (ACLs) extend basic mode bits by naming specific users or groups and their allowed actions on a file. A clinic can let doctors read records, nurses add notes, and auditors read logs, without forcing everyone into one group. ACLs add flexibility and audit detail, but also complexity: overlapping rules can surprise administrators. Review who actually has access, not who was intended, especially after staff changes. Inherited permissions from parent folders are a common source of accidental exposure.",
        "checkpoint": "When do mode bits become too coarse for a real team?"
      },
      {
        "heading": "Running as administrator",
        "explanation": "An administrator or root account can bypass most permission checks, install software, and change system files. Running daily work as admin means any malware, buggy script or careless delete runs with those powers too. Safer practice is a normal account for daily work, elevating only for specific tasks, with strong authentication. Least privilege is safest because a compromised low-privilege app can damage only what it could already reach, turning a potential disaster into a contained incident."
      }
    ],
    "workedExamples": [
      {
        "title": "Choosing modes for two files",
        "prompt": "Pick modes for a private exam-marking file shared read-only with a department group, and a public script.",
        "reasoning": [
          "Marking file: owner read/write is 6, group read is 4, others none is 0, giving 640.",
          "Public script: owner all is 7, group and others read/execute is 5 each, giving 755.",
          "Neither file grants write access beyond the owner."
        ],
        "solution": "Marking file 640, public script 755.",
        "result": "Sharing is deliberate, and modification stays with owners.",
        "whyItWorks": "Each digit is computed from 4, 2 and 1 for exactly the rights intended."
      },
      {
        "title": "Spot and fix: make it 777 to end errors",
        "prompt": "A student fixes a permission error by setting a grades file to 777. Explain the danger and a better fix.",
        "reasoning": [
          "777 grants read, write and execute to owner, group and everyone else.",
          "Any account or compromised app could alter grades undetected.",
          "Diagnose the actual need: usually correct owner, group, or one added right."
        ],
        "solution": "Set the narrowest mode that works, such as 640 with the right group.",
        "result": "The error is fixed without opening the file to the world.",
        "whyItWorks": "Least privilege solves the task while minimising blast radius."
      }
    ],
    "guided": [
      {
        "prompt": "A hostel notice script must be runnable by all students but editable only by the warden. The notice data file should be warden-only. Give both modes.",
        "hints": [
          "Runnable by all, writable by owner only matches 755.",
          "Warden-only read/write matches 600.",
          "Check each digit against read 4, write 2, execute 1."
        ],
        "solution": "Script 755, data file 600.",
        "explanation": "Programs often need broad execute rights while their data stays private; separate the two."
      }
    ],
    "misconceptions": [
      "Permissions only stop hackers: they also contain accidents by trusted users and buggy apps.",
      "Execute on a directory means running it: it means accessing entries within it.",
      "Hiding a file protects it: obscurity is not an access check."
    ],
    "transfer": "List five files or folders in a small business system, assign each an owner, a group, and a numeric mode, and justify every digit using least privilege. Include one case where an ACL beats mode bits, one account that should not be administrator, and a review step you would run monthly to catch access that staff changes have made inappropriate or dangerously broad.",
    "recap": [
      "Least privilege grants only the access a task needs.",
      "Mode digits sum read 4, write 2 and execute 1 per class.",
      "640 is rw-r-----; 755 is rwxr-xr-x.",
      "Next, system calls are how apps request OS services."
    ]
  },
  "operating-systems-11": {
    "prerequisites": [
      "Kernel, user space and process isolation",
      "Basic Python file reading with open and read"
    ],
    "sections": [
      {
        "heading": "Why apps cannot touch the disk directly",
        "explanation": "A transport app wants to save a ticket, but letting it write raw disk blocks would let it overwrite another app data or the OS itself. A system call is the controlled interface through which a user-space process requests a kernel service, such as reading a file, allocating memory, or sending network data. Apps use system calls because only the kernel has the privilege and knowledge to perform these operations safely, checking permissions and coordinating shared hardware.",
        "checkpoint": "What could go wrong if apps wrote disk blocks directly?"
      },
      {
        "heading": "User mode, kernel mode and the crossing",
        "explanation": "CPUs provide privilege levels. In user mode, code cannot execute sensitive instructions or access kernel memory. In kernel mode, the OS can control hardware and all memory. A system call is a deliberate, narrow crossing: the process places a call number and arguments in agreed locations and traps into the kernel, which validates everything before acting. The kernel returns a result or an error code, and the process resumes in user mode. The crossing costs more than a normal function call, so libraries buffer data to reduce crossings.",
        "checkpoint": "Why does the kernel distrust arguments from user programs?"
      },
      {
        "heading": "Tracing Python open and read",
        "explanation": "When Python code opens a file, the language runtime and standard library prepare buffers and call library wrappers, which issue system calls such as open, then read, then close, though exact names and counts vary by OS, library version and buffering. Conceptually: the kernel checks the path and permissions, creates a file descriptor, a small integer handle for the open file, copies requested bytes into the process buffer on read, and releases the handle on close. Your Python code sees text or bytes, never disk blocks.",
        "code": "data = open('tickets.txt').read()\n# Conceptually: wrapper -> open syscall -> descriptor\n# read syscall -> bytes copied to process buffer\n# close syscall -> descriptor released\n# Exact calls vary by OS and buffering"
      },
      {
        "heading": "Validation and error handling",
        "explanation": "The kernel validates pointers, lengths, permissions and descriptor ownership on every call, because user programs may be buggy or hostile. A bad pointer must produce an error, not a kernel crash; a process must not read another process descriptor by guessing numbers. Applications must check return values: files may be missing, disks full, networks down. Ignoring errors turns small failures into corrupt records. Well-designed wrappers raise exceptions or return clear errors so the failure is handled where context exists."
      }
    ],
    "workedExamples": [
      {
        "title": "Following a ticket save",
        "prompt": "Trace saving a ticket file from app code to disk at a conceptual level.",
        "reasoning": [
          "The app calls a library write function with data in its own memory.",
          "The wrapper issues a write system call; the kernel checks descriptor and permissions.",
          "The kernel copies data into its buffers and schedules disk writes, returning bytes written or an error."
        ],
        "solution": "App, wrapper, system call, kernel validation, buffered disk write, result returned.",
        "result": "The app never touches hardware, yet its data reaches storage.",
        "whyItWorks": "Each layer adds convenience above and control below the boundary."
      },
      {
        "title": "Spot and fix: system calls are just functions",
        "prompt": "A student says a system call is an ordinary function call into a shared library. Correct this.",
        "reasoning": [
          "Library functions run in user mode inside the process own address space.",
          "A system call traps into kernel mode with higher privilege.",
          "The kernel validates requests and can refuse them; a library cannot enforce that alone."
        ],
        "solution": "Wrappers are functions; the system call itself crosses into the kernel.",
        "result": "The privilege boundary is the defining feature.",
        "whyItWorks": "It explains both the safety and the extra cost of the crossing."
      }
    ],
    "guided": [
      {
        "prompt": "A clinic app tries to read a records file it has no permission for. Trace what happens and what the app should do.",
        "hints": [
          "The open system call reaches the kernel with a path and requested access.",
          "Permission checks fail, so no descriptor is granted and an error returns.",
          "The app should report access denied clearly, not retry blindly or crash."
        ],
        "solution": "The kernel refuses the open with a permission error. The app informs the user and logs the attempt without exposing record contents.",
        "explanation": "Enforcement at the system-call boundary protects files even from buggy apps."
      }
    ],
    "misconceptions": [
      "System calls are slow so avoid them entirely: buffer wisely, but kernel services are unavoidable.",
      "A file descriptor is the file itself: it is a per-process handle the kernel maps to an open file.",
      "Successful write means data is on disk: buffering may delay durability until flush or close."
    ],
    "transfer": "Trace a phone app sending a message over the network at a conceptual level, naming where user mode ends, which requests cross into the kernel, what the kernel must validate, and what errors could return at each step. Then explain how buffering or batching reduces crossings, and why claiming an exact universal number of system calls for that action would be dishonest across operating systems.",
    "recap": [
      "System calls are the controlled door from apps to kernel services.",
      "User mode is restricted; kernel mode controls hardware and memory.",
      "Wrappers and buffering hide call details from application code.",
      "Next, OS security combines these mechanisms into defence."
    ]
  },
  "operating-systems-12": {
    "prerequisites": [
      "Permissions, least privilege and process isolation",
      "Updates, backups and user accounts in daily use"
    ],
    "sections": [
      {
        "heading": "One stolen password, whole business?",
        "explanation": "A small logistics firm runs bookings, payroll and customer records on a few laptops. If one phished password gives full admin access everywhere, a single mistake becomes a company-wide breach. Operating system security is the set of mechanisms and habits that limit who can do what, keep software patched, detect trouble, and recover when prevention fails. No single feature secures a system; layers matter because each layer can fail, and the next should still contain the damage.",
        "checkpoint": "Why is one strong password not a complete security plan?"
      },
      {
        "heading": "Isolation and least privilege in practice",
        "explanation": "Process and account isolation mean a compromised browser tab or low-privilege account cannot automatically read payroll files or install system software. Restricted permissions reduce the impact of a compromise, because stolen credentials and malware inherit only the rights of the account they run under. Practical steps: separate admin accounts, unique passwords with multifactor authentication where available, screen locks, encrypted storage, and removing accounts when staff leave. Convenience shortcuts, such as shared admin logins, erase accountability exactly when you need it most.",
        "checkpoint": "How does a normal daily account limit malware damage?"
      },
      {
        "heading": "Patching and secure configuration",
        "explanation": "Patching applies vendor fixes for known vulnerabilities; unpatched systems are attacked through holes that already have published solutions. Enable automatic updates for the OS and major apps, restart when required, and remove software nobody uses, since every installed program is potential attack surface. Secure configuration means changing defaults: disable unused services and remote access, require strong authentication, enable the firewall, and turn on disk encryption. Test major updates on one machine first in larger setups, but do not let testing become indefinite delay."
      },
      {
        "heading": "Backups, monitoring and recovery testing",
        "explanation": "Backups are copies kept separate enough that ransomware, theft or disk failure cannot destroy both original and copy; follow the spirit of multiple copies, different media, one offline or offsite. Monitoring means watching logs, login alerts and disk health so unusual behaviour is noticed early. Recovery testing means actually restoring files, and occasionally a whole system, to prove backups work before an emergency. An untested backup is a hope, not a plan, and restore time belongs in business decisions."
      }
    ],
    "workedExamples": [
      {
        "title": "Hardening a shop laptop",
        "prompt": "A shop laptop uses one shared admin account, updates postponed for months, and backups on the same drive. Produce a fix list.",
        "reasoning": [
          "Shared admin removes accountability and gives malware full rights, so create named normal accounts plus a separate admin.",
          "Postponed updates leave known holes open, so enable automatic patching and restart.",
          "Same-drive backups die with the drive or ransomware, so add an offline or cloud copy and test a restore."
        ],
        "solution": "Named least-privilege accounts, automatic updates, firewall and encryption on, separate tested backups.",
        "result": "One mistake or infection is contained and recoverable.",
        "whyItWorks": "Each fix removes a different single point of total failure."
      },
      {
        "title": "Spot and fix: antivirus is enough",
        "prompt": "A student says installed antivirus makes permissions and backups unnecessary. Correct this.",
        "reasoning": [
          "Antivirus misses some attacks, especially stolen credentials and unpatched holes.",
          "Permissions limit what a successful attack can reach.",
          "Backups provide recovery when prevention fails entirely, such as ransomware."
        ],
        "solution": "Keep antivirus as one layer alongside least privilege, patching and tested backups.",
        "result": "Defence in depth replaces a single point of failure.",
        "whyItWorks": "Layers fail independently, so combined failure is far less likely."
      }
    ],
    "guided": [
      {
        "prompt": "A clinic laptop is stolen. List protections that should already be in place and the first response steps.",
        "hints": [
          "Disk encryption and screen lock protect data on the device itself.",
          "Account revocation and password changes protect connected services.",
          "Backups determine whether clinic work continues on a replacement machine."
        ],
        "solution": "Encryption, strong login, least-privilege accounts and tested backups beforehand. Then revoke sessions, change passwords, notify affected parties as required, and restore onto clean hardware.",
        "explanation": "Preparation decides whether theft is an inconvenience or a data breach."
      }
    ],
    "misconceptions": [
      "Security is a product you install once: it is ongoing patching, configuration and review.",
      "Backups on the same machine are safe: theft and ransomware take both copies together.",
      "Admin accounts are fine if you are careful: attacks and accidents inherit admin power too."
    ],
    "transfer": "Audit a real or imagined small organisation computer setup across accounts, permissions, patching, configuration, backups, monitoring and recovery testing. For each area, state the current risk, one concrete improvement, and how you would verify it worked. Rank the improvements by impact per cost, and explain which single failure, theft, ransomware or stolen password, your plan now survives best and which still worries you.",
    "recap": [
      "Layered defence limits damage when one control fails.",
      "Restricted permissions reduce the impact of any compromise.",
      "Patching, secure configuration and monitoring shrink attack surface.",
      "This completes the operating systems sequence; revisit scheduling and paging traces for exam practice."
    ]
  },
  "testing-qa-1": {
    "prerequisites": [
      "You can describe what a software requirement says the system should do.",
      "You know the difference between program code, input data, and observed output."
    ],
    "sections": [
      {
        "heading": "When passing tests still disappoint students",
        "explanation": "Course registration opens and every automated check passes, yet students with carryover courses cannot register because nobody tested that rule. Verification asks whether the product was built according to its specification, meaning the written rules and design. Validation asks whether the right product was built for real users and their actual needs. A system can pass verification against an incomplete specification and still fail validation in the registry office.",
        "checkpoint": "Which question is validation: does the code match the rule, or does the rule solve the student problem?"
      },
      {
        "heading": "Testing samples behaviour, it does not exhaust it",
        "explanation": "Exhaustive testing means trying every possible input and state, which is rarely practical. Ten independent yes or no conditions already create 2 to the power 10, which is 1,024 combinations, before dates, amounts, devices, and existing records are considered. Testing therefore samples behaviour chosen for a reason. A passing suite is evidence for the cases actually tested, under the conditions used, not proof that no defect remains anywhere."
      },
      {
        "heading": "Risk decides what deserves attention first",
        "explanation": "Risk combines how likely a failure is with how much harm it causes. A wrong hostel bed allocation or a changed grade causes more harm than a slightly misaligned button, so it deserves earlier and deeper testing. Likelihood rises where rules are complex, code changed recently, many users compete, or past defects clustered. Risk based priority spends limited time where failure would hurt most, instead of spreading effort evenly."
      },
      {
        "heading": "Every test needs an oracle",
        "explanation": "A test oracle is the source used to decide the expected result, such as an approved rule, a worked calculation, or an older trusted version. Without an oracle, a tester can only say the screen changed, not whether it changed correctly. Distinguish a failure, the wrong behaviour observed, from a defect, the fault in code, data, or configuration that caused it. Good reports record both the observation and the rule it violates."
      }
    ],
    "workedExamples": [
      {
        "title": "Prioritising hostel allocation tests",
        "prompt": "A hostel system has one afternoon of testing before allocation. Candidate areas are bed assignment, payment status checks, room photos, and the help page.",
        "reasoning": [
          "Two students receiving one bed is high harm and hard to reverse.",
          "Payment status controls eligibility, so a wrong status blocks or admits wrongly.",
          "Photos and help text matter, but their failure rarely removes a bed."
        ],
        "solution": "Test bed assignment first, including the last available bed and two requests arriving together. Next test paid, unpaid, and partly paid students. Then check photos and help text briefly if time remains.",
        "result": "The highest risk paths receive depth, while low risk pages receive only a quick check.",
        "whyItWorks": "Priority follows likely harm, so limited time buys the most protection for students."
      },
      {
        "title": "Spot and fix: the proof claim",
        "prompt": "A developer says: all 300 tests pass, so the grade system is bug free and needs no further checking before results are released.",
        "reasoning": [
          "The 300 tests cover only the cases somebody chose to write.",
          "Untested carryover, missing score, and boundary cases may still fail.",
          "Grade errors carry high harm, so residual risk must be stated honestly."
        ],
        "solution": "Replace the claim with: the 300 executed tests passed for their stated cases. Before release, add checks for missing scores, grade boundaries, and carryover students, then report any area still untested.",
        "result": "The team gets accurate evidence and a focused plan instead of false certainty.",
        "whyItWorks": "It separates what was demonstrated from what was merely assumed."
      }
    ],
    "guided": [
      {
        "prompt": "A data bundle page charges the correct price in tests, but students say bundles expire before the advertised period. Classify the problem and propose one check.",
        "hints": [
          "Ask whether the code matches the written expiry rule.",
          "Ask whether the advertised period matches student expectation.",
          "Compare purchase time, expiry time, and remaining balance together."
        ],
        "solution": "Check verification by testing the coded expiry rule, then validation by comparing the rule and advert with what students were promised. Test a purchase near midnight and inspect the exact expiry timestamp shown.",
        "explanation": "Correct charging proves one behaviour only. Expiry correctness needs its own oracle: the promised duration measured from purchase."
      }
    ],
    "misconceptions": [
      "Passing tests prove there are no bugs. They only support the tested cases and conditions.",
      "Verification and validation are synonyms. One checks the specification, the other checks real user need.",
      "Equal testing everywhere is fair testing. Risk based testing deliberately gives dangerous areas more attention."
    ],
    "transfer": "Choose a shop stock system used by a campus store. List five behaviours, rank them by likelihood and harm, and justify the top two. For each top behaviour, name the oracle you would use to decide the expected result, then state one important case your tests still would not prove.",
    "recap": [
      "Verification checks the specification; validation checks fitness for real users.",
      "Testing samples behaviour because exhaustive testing is usually impractical.",
      "Risk based priority directs effort towards likely and harmful failures.",
      "Next, test planning turns these principles into scope, data, environments, and exit criteria."
    ]
  },
  "testing-qa-2": {
    "prerequisites": [
      "You understand verification, validation, and risk based priority from the previous lesson.",
      "You can name the main users and critical journeys of a small system."
    ],
    "sections": [
      {
        "heading": "Registration week exposes weak planning",
        "explanation": "On registration morning, the test database contains no carryover students, the payment service is unavailable, and nobody agreed when the system is ready. A test plan prevents this scramble by recording scope, risks, environments, data, responsibilities, and exit criteria before execution begins. Scope states what will and will not be tested. Writing exclusions down stops silent assumptions, because an untested area is then a visible decision, not a surprise.",
        "checkpoint": "Why is an explicit exclusion safer than simply never mentioning an area?"
      },
      {
        "heading": "Environments and data are part of the test",
        "explanation": "An environment is the hardware, software, configuration, and connected services used during testing. A result on a fast laptop with empty tables may not hold on a busy server with thousands of student records. Plan representative data: new and returning students, paid and unpaid fees, full courses, and records near limits. Also plan how data is reset, who may see it, and how production personal data is protected or replaced."
      },
      {
        "heading": "Exit criteria must be checkable",
        "explanation": "Exit criteria are the agreed conditions for ending a test phase or releasing. Actionable criteria can be checked without argument, for example: all planned critical journeys executed, no open severity one defects, and every failed test linked to a defect or an approved waiver. A waiver is a recorded decision to accept a known risk. Phrases such as test until confident cannot be checked and invite pressure near deadlines."
      },
      {
        "heading": "Release gates turn evidence into a decision",
        "explanation": "A release gate is a checkpoint where named people review evidence and decide go or no go. Inputs include executed and failed tests, open defects by severity, untested scope, environment differences, and rollback readiness, meaning the ability to return to the previous version. The gate does not create quality; it exposes whether known risk is acceptable. Record who accepted each residual risk and what will be monitored after release."
      }
    ],
    "workedExamples": [
      {
        "title": "Planning a course registration release",
        "prompt": "Plan testing for a registration update that adds carryover course rules and a maximum of 24 credit units per semester.",
        "reasoning": [
          "Scope centres on carryover eligibility, unit totals, and timetable clashes.",
          "Data needs students below, at, and above the 24 unit limit.",
          "Exit needs evidence on critical journeys and no open severe defects."
        ],
        "solution": "Test in a staging environment, meaning a production like copy, with seeded student records. Execute registration, rejection, and correction journeys. Release only when planned critical tests pass or failures have approved waivers and rollback is rehearsed.",
        "result": "The plan names what, where, with what data, and when to stop.",
        "whyItWorks": "Each risk from the change is matched with data, environment, and a decision rule."
      },
      {
        "title": "Spot and fix: the vague exit rule",
        "prompt": "A plan says testing ends when the team feels confident and there are probably no serious bugs left.",
        "reasoning": [
          "Confidence is not measurable and differs between people.",
          "Probably hides whether severe defects are open or unknown.",
          "Deadline pressure can turn the vague rule into permission to ship."
        ],
        "solution": "Rewrite it: all 86 planned tests executed, results recorded, zero open severity one or two defects, and any not run test listed with an owner and accepted risk. The release manager signs the gate decision.",
        "result": "Anyone can audit the evidence and see exactly why release was allowed.",
        "whyItWorks": "Checkable criteria replace mood with counts, defect states, and named accountability."
      }
    ],
    "guided": [
      {
        "prompt": "Draft the core of a test plan for hostel allocation opening to 2,000 students, covering scope, data, environment, and one exit criterion.",
        "hints": [
          "Include the last bed and simultaneous requests in scope.",
          "Prepare paid, unpaid, and already allocated student records.",
          "Make the exit criterion countable and tied to severe defects."
        ],
        "solution": "Scope: eligibility, bed assignment, duplicate prevention, and allocation confirmation. Data: paid, unpaid, already allocated, and one bed remaining. Environment: staging with production like capacity. Exit: all critical journeys executed and no open severity one defects.",
        "explanation": "The plan connects the busiest risk, competing requests for scarce beds, to data and evidence needed before opening."
      }
    ],
    "misconceptions": [
      "A test plan is paperwork after testing. It guides scope, data, and decisions before time is spent.",
      "Any environment will do if the code is the same. Configuration, data volume, and services change behaviour.",
      "Exit criteria mean every defect is fixed. Known risks may be waived explicitly by an accountable person."
    ],
    "transfer": "Write a one page test plan for a transport fare payment update affecting student shuttle routes. State scope and exclusions, three risks, required data, environment needs, entry conditions for starting, two measurable exit criteria, and who may approve a waiver if a noncritical defect remains open at release.",
    "recap": [
      "A test plan records scope, risks, environments, data, and responsibilities.",
      "Representative data and environments make results meaningful for release.",
      "Exit criteria and release gates must be checkable, with waivers recorded.",
      "Next, unit testing examines the smallest pieces of logic in isolation."
    ]
  },
  "testing-qa-3": {
    "prerequisites": [
      "You can read a small Python function with conditions and return values.",
      "You understand that an expected result must come from an agreed rule."
    ],
    "sections": [
      {
        "heading": "A wrong grade starts in one small function",
        "explanation": "A student with 70 marks receives a B because a grade function uses greater than instead of greater than or equal to. A unit test checks one small piece of logic, such as a function or class, in isolation from databases and networks. Isolation makes failure location clear and execution fast. The rule here is explicit: 70 to 100 is A, 60 to 69 is B, 50 to 59 is C, and below 50 is F.",
        "checkpoint": "Why does isolating the grade function make a failure easier to locate?"
      },
      {
        "heading": "Arrange, act, assert",
        "explanation": "Arrange prepares inputs and any needed objects. Act calls the unit once. Assert compares the actual result with the expected result; an assertion is a check that fails the test when the comparison is false. Its purpose is to turn an expectation into an automatic verdict. Keep one main behaviour per test and name it by scenario, so a failure reads like a broken rule rather than a mystery.",
        "code": "def grade(score):\n    if score < 0 or score > 100:\n        raise ValueError(\"score out of range\")\n    if score >= 70:\n        return \"A\"\n    if score >= 60:\n        return \"B\"\n    if score >= 50:\n        return \"C\"\n    return \"F\"\n\nassert grade(49) == \"F\"\nassert grade(50) == \"C\"\nassert grade(69) == \"B\"\nassert grade(70) == \"A\"\nprint(\"All grade checks passed\")",
        "output": "All grade checks passed"
      },
      {
        "heading": "Boundaries and invalid inputs belong in unit tests",
        "explanation": "Boundary values sit at the edge where behaviour changes, such as 49 and 50 or 69 and 70. Off by one defects hide there because comparison operators are easy to mistype. Also test invalid inputs such as minus 1 and 101, expecting the agreed error rather than a grade. Checking only 85 returning A would miss every edge. Choose values from the rule, not current code behaviour."
      },
      {
        "heading": "Determinism and test doubles",
        "explanation": "A deterministic test gives the same result every run. Avoid dependence on the current date, random choices, test order, or a live network; pass a fixed clock or seed instead. A test double substitutes for a dependency: a stub returns canned answers, a fake is a simple working replacement, and a mock also verifies interactions. Use doubles to isolate logic, not fake it."
      }
    ],
    "workedExamples": [
      {
        "title": "Testing a credit unit limit",
        "prompt": "A function can_register(current_units, course_units) returns True when the total is at most 24. Design unit tests for it.",
        "reasoning": [
          "The behaviour changes when the total crosses 24.",
          "Totals of 23, 24, and 25 expose the comparison operator.",
          "Zero or negative course units should follow the agreed validation rule."
        ],
        "solution": "Assert can_register(20, 3) is True, can_register(21, 3) is True, and can_register(22, 3) is False. Add the agreed invalid case, such as course units of 0 raising ValueError if the specification requires positive units.",
        "result": "Three totals pin down below, at, and above the maximum.",
        "whyItWorks": "The tests target the exact point where a wrong operator changes the answer."
      },
      {
        "title": "Spot and fix: the flaky date test",
        "prompt": "A test for late registration fees reads the real current date and expects a fee of 5,000 naira. It passes in one week and fails in the next without code changes.",
        "reasoning": [
          "The expected fee depends on a moving input, the calendar.",
          "The test is not deterministic, so failure does not prove a defect.",
          "The fee rule should receive the date as an input or fixed clock."
        ],
        "solution": "Pass a fixed registration date into the fee function, or inject a stub clock returning that date. Keep separate cases for the last free day and the first late day, each with its own expected fee.",
        "result": "The same code now produces the same verdict on every run.",
        "whyItWorks": "Controlling time removes an uncontrolled variable while preserving the boundary checks."
      }
    ],
    "guided": [
      {
        "prompt": "Write unit test cases for a shop function that returns True when stock is at least the requested quantity, and rejects nonpositive requests.",
        "hints": [
          "Arrange stock and quantity, act once, then assert.",
          "Try quantity below, equal to, and above stock.",
          "Include zero quantity as an invalid input case."
        ],
        "solution": "With stock 10, assert quantity 9 and 10 return True and quantity 11 returns False. Assert quantity 0 raises the agreed error. Name each test after the rule it protects.",
        "explanation": "Equality with stock is the boundary most likely to break, so it must be tested directly, not assumed."
      }
    ],
    "misconceptions": [
      "A unit test must mock everything. It isolates the unit, but simple real collaborators can be fine.",
      "One happy path test is enough for a function. Boundaries and invalid inputs carry much of the risk.",
      "Assertions are comments about hope. They are executable checks that fail the test when wrong."
    ],
    "transfer": "Pick a fare calculation for student transport with child, student, and adult prices and an age boundary for each category. Write arrange act assert tests for both sides of every boundary, one invalid age, and one exact fare. Explain how you would keep the tests deterministic if prices change by date.",
    "recap": [
      "Unit tests isolate small logic so failures point to a precise rule.",
      "Arrange, act, assert gives each test a clear structure and verdict.",
      "Boundaries, invalid inputs, determinism, and doubles strengthen unit tests.",
      "Next, integration testing checks whether separate parts work together correctly."
    ]
  },
  "testing-qa-4": {
    "prerequisites": [
      "You can write a unit test with arrange, act, and assert.",
      "You know that an API receives requests and returns responses, often with status codes."
    ],
    "sections": [
      {
        "heading": "Each part works, together they fail",
        "explanation": "The enrolment form sends course_code, but the server expects courseCode, so registration fails although both sides passed their own unit tests. Integration testing checks interactions between components, such as an application programming interface, or API, and a database. It verifies the interface contract: field names, types, status codes, error shapes, and stored effects. The question is not only what the response says, but what changed in the system afterwards.",
        "checkpoint": "What stored effect should you verify after a successful enrolment request?"
      },
      {
        "heading": "Ownership isolation is an integration concern",
        "explanation": "A student must see and modify only their own registration, grades, and hostel record. Integration tests should sign in as student A, create a record, then request it as student B and expect refusal, commonly 403 Forbidden or 404 Not Found depending on the design. Also test an administrator role where permitted. Unit tests of a permission helper cannot prove the real route, session, and database query enforce ownership together."
      },
      {
        "heading": "Failure paths and transactions",
        "explanation": "A transaction groups database changes so they all succeed or all roll back, meaning none is kept. If a bed is reserved but payment recording fails, the system must not leave a paid looking allocation with no payment, or the reverse. Integration tests force failures at boundaries: duplicate enrolment, full course, unavailable database, and invalid references. They then inspect the database to confirm no partial or duplicate record remains."
      },
      {
        "heading": "Use real boundaries, controlled surroundings",
        "explanation": "For an API plus database test, use the real API and a real test database, because that interaction is the subject. External services you do not control, such as a payment provider, may be replaced with a stub that returns success, decline, or timeout responses. Seed known data before each test and clean up afterwards so tests do not depend on execution order. Shared leftover records create false passes and mysterious failures."
      }
    ],
    "workedExamples": [
      {
        "title": "Enrolment API with database checks",
        "prompt": "Design integration tests for POST enrolments, which registers a student for a course with limited seats.",
        "reasoning": [
          "A success response alone does not prove a row was stored.",
          "Seat limits require existing enrolments in the database.",
          "Duplicate requests must not create two seats for one student."
        ],
        "solution": "Seed a course with one seat. Enrol student A and assert a success response plus exactly one stored enrolment. Enrol student B and expect a course full error with no new row. Repeat student A request and expect rejection without a duplicate.",
        "result": "Response, stored state, capacity, and duplication are all verified together.",
        "whyItWorks": "The test crosses the real API and database boundary where these defects actually occur."
      },
      {
        "title": "Spot and fix: integration in name only",
        "prompt": "A suite replaces the API, database, and permission checks with mocks, then claims integration coverage because several functions were called in sequence.",
        "reasoning": [
          "Mocks return whatever the test author assumed, including wrong field names.",
          "No real contract, query, or transaction behaviour is exercised.",
          "The suite can pass while the deployed components cannot communicate."
        ],
        "solution": "Keep unit tests for logic, but add true integration tests using the real API routes and a disposable test database. Stub only outside services. Assert both responses and stored records, including another student being refused access.",
        "result": "Contract mismatches and ownership leaks become visible before release.",
        "whyItWorks": "Real boundaries expose disagreements that coordinated mocks politely hide."
      }
    ],
    "guided": [
      {
        "prompt": "A shuttle wallet debit succeeds but ticket creation fails, leaving the student charged with no ticket. Design an integration test for this failure.",
        "hints": [
          "Force ticket creation to fail after the debit step.",
          "Inspect both wallet balance and ticket records afterwards.",
          "Decide whether rollback or a compensating refund is required."
        ],
        "solution": "Seed a wallet, stub ticket creation to fail, attempt purchase, and expect an error response. Assert the balance is unchanged or refunded according to the design, and no usable ticket exists. Repeat with success to confirm one debit and one ticket.",
        "explanation": "The important evidence is consistent stored state after failure, not merely an error message on screen."
      }
    ],
    "misconceptions": [
      "Calling several functions in one test makes it an integration test. Real component boundaries must be exercised.",
      "A 200 response proves success. Stored state, ownership, and side effects also need checking.",
      "Integration tests only need happy paths. Duplicates, refusals, and partial failures are where integration breaks."
    ],
    "transfer": "Design integration tests for a shop stock checkout that reduces inventory and records an order. Cover success, insufficient stock, another cashier viewing the order, and a failure after stock reduction. For each case state the seeded data, request, expected response, and exact database state you will assert afterwards.",
    "recap": [
      "Integration testing verifies contracts between real components such as API and database.",
      "Ownership isolation must be proven through real routes, sessions, and queries.",
      "Transactions and failure paths prevent partial, duplicate, or inconsistent records.",
      "Next, system testing examines the complete product in a representative environment."
    ]
  },
  "testing-qa-5": {
    "prerequisites": [
      "You understand unit and integration testing and what each one isolates or connects.",
      "You can describe a complete user journey from sign in to a final outcome."
    ],
    "sections": [
      {
        "heading": "The whole journey breaks at the seams",
        "explanation": "A student signs in, selects courses, pays, and receives a timetable, but the printed timetable omits a carryover course. System testing evaluates the complete product as users experience it, including interface, server, database, configuration, and connected services. Configuration means settings such as environment variables, feature switches, and limits. Unlike a unit test, it does not isolate one function; it asks whether the assembled system delivers the journey correctly.",
        "checkpoint": "Which parts must be present before a journey counts as system testing?"
      },
      {
        "heading": "Representative environment, representative users",
        "explanation": "Run system tests in an environment resembling production in version, configuration, data volume, and connected services, while keeping it safe for destructive cases. Include the devices and browsers students actually use, including modest Android phones and slow networks. A journey that works on office fibre may time out on campus Wi-Fi at peak hour. Record build version and environment with every result so failures can be reproduced and compared."
      },
      {
        "heading": "Journeys, not isolated screens",
        "explanation": "Design end to end journeys with a goal: register for courses within unit limits, secure a hostel bed, buy a data bundle, or check results. Each journey crosses screens and states, so it catches lost selections, stale totals, and wrong confirmations. Include interruptions: refresh mid payment, back button use, session expiry, and network loss. The expected result covers final state, such as one allocation and one correct charge, not just reaching a success page."
      },
      {
        "heading": "Errors should help recovery",
        "explanation": "System testing also checks behaviour when dependencies fail. If the payment service times out, the student should see a clear message, avoid double charging on retry, and know whether registration is complete. If an uploaded document is too large, the form should keep other entries and explain the limit. Silent failure, endless spinners, and lost work are defects even when the underlying calculation is correct."
      }
    ],
    "workedExamples": [
      {
        "title": "Hostel allocation journey under pressure",
        "prompt": "Design a system test for hostel allocation opening with limited beds and many students signing in at once.",
        "reasoning": [
          "The journey includes eligibility, bed choice, payment status, and confirmation.",
          "Scarcity creates races where two students chase the last bed.",
          "Mobile devices and slow networks reflect real allocation morning."
        ],
        "solution": "Seed eligible and ineligible students and one remaining bed in the target room type. Run competing requests from representative devices, interrupt one connection, then verify exactly one confirmed allocation, clear refusal for others, and no duplicate charges.",
        "result": "The complete allocation outcome is proven under realistic strain, not just screen by screen.",
        "whyItWorks": "It combines journey, concurrency, network behaviour, and final stored state in one verdict."
      },
      {
        "title": "Spot and fix: a unit test in costume",
        "prompt": "A tester opens one page, checks a button label, and reports system testing complete for course registration.",
        "reasoning": [
          "No journey from sign in to confirmed registration was exercised.",
          "Database, payment, configuration, and device behaviour remain unknown.",
          "A correct label cannot prove units, clashes, or timetable output are right."
        ],
        "solution": "Replace the report with planned journeys: successful registration, unit limit rejection, timetable clash, payment interruption, and result viewing on a modest phone. Record build, environment, data, and final state for each journey.",
        "result": "Evidence now matches the claim of system level testing.",
        "whyItWorks": "The scope of the test finally matches the scope of the conclusion drawn from it."
      }
    ],
    "guided": [
      {
        "prompt": "Plan a system test for buying a data bundle when the network drops after payment but before confirmation appears.",
        "hints": [
          "Start from sign in and end with balance and bundle status.",
          "Interrupt the network at the confirmation step, then retry.",
          "Check that retry does not create a second charge."
        ],
        "solution": "Buy a bundle on a representative phone, drop the network after payment submission, reconnect, and refresh status. Expect one charge, one active bundle with correct expiry, and a clear message explaining the recovered state.",
        "explanation": "The risk is uncertainty after payment, so the test must prove safe recovery and a single final outcome."
      }
    ],
    "misconceptions": [
      "System testing is clicking every button once. It follows meaningful journeys to verified final states.",
      "A staging pass guarantees production behaviour. Configuration and data differences can still change results.",
      "Only developers need environment details. Build and configuration records make failures reproducible."
    ],
    "transfer": "Write system test journeys for a campus shop ordering service used by students and staff. Include a successful order, stock running out during checkout, payment interruption, and order collection on a low cost phone. For each journey state the environment, starting data, steps, and final state that proves success.",
    "recap": [
      "System testing evaluates the complete assembled product and its configuration.",
      "Representative environments, devices, networks, and data make results credible.",
      "Journeys verify final outcomes across screens, interruptions, and retries.",
      "Next, acceptance testing asks whether stakeholders agree the system meets their needs."
    ]
  },
  "testing-qa-6": {
    "prerequisites": [
      "You can describe complete user journeys and their final outcomes.",
      "You understand validation as checking fitness for real user needs."
    ],
    "sections": [
      {
        "heading": "Working software can still be refused",
        "explanation": "The hostel system allocates beds correctly, but porters cannot see which students have paid, so management refuses to launch it. Acceptance testing checks whether stakeholders, the people who own or use the outcome, agree the system satisfies their needs and criteria. Acceptance criteria are the conditions that must hold for a feature to be accepted. They are agreed before or during development, not invented after delivery to justify it.",
        "checkpoint": "Who should agree acceptance criteria for hostel allocation, and why?"
      },
      {
        "heading": "Given, when, then makes criteria testable",
        "explanation": "A scenario states context with given, action with when, and observable outcome with then. For example: given a student has paid hostel fees and a bed is free, when they confirm allocation, then the bed is reserved in their name and shown on their dashboard. Each part must be observable. Avoid vague outcomes such as works well; name the record, message, amount, or status that proves acceptance."
      },
      {
        "heading": "Non-happy paths are acceptance evidence too",
        "explanation": "Stakeholders care how the system behaves when requests should be refused. Include unpaid students, full hostels, duplicate allocation, expired sessions, and correction of mistakes. A feature is not acceptable if success works but refusal loses data or gives misleading instructions. Also cover operational needs: reports for porters, audit history for disputes, and accessibility for students using assistive technology. Acceptance includes running the service, not only using the happy screen."
      },
      {
        "heading": "Evidence, sign-off, and remaining risk",
        "explanation": "Strong acceptance evidence links each criterion to executed scenarios, environment, build version, and results, with defects and waivers visible. Sign-off means an authorised stakeholder accepts the evidence and residual risk; it is not a developer declaring completion. If criteria change, update scenarios and rerun affected checks. Keep examples from real roles: student, porter, bursary staff, and administrator may each accept different aspects of the same release."
      }
    ],
    "workedExamples": [
      {
        "title": "Acceptance scenarios for course registration",
        "prompt": "Write acceptance scenarios for registering carryover courses before new courses, with a 24 unit maximum.",
        "reasoning": [
          "The registry owns the rule, students experience its effect.",
          "Scenarios need observable registration and rejection outcomes.",
          "Both permitted and refused selections require evidence."
        ],
        "solution": "Given a student owes a 3 unit carryover course, when they select it plus 21 new units, then registration succeeds at 24 units. Given the same student selects 22 new units instead, when they submit, then registration is refused with the unit limit explained and no partial registration saved.",
        "result": "Stakeholders can see the rule enforced at and beyond the limit.",
        "whyItWorks": "Given when then turns policy into concrete, checkable behaviour with final state."
      },
      {
        "title": "Spot and fix: acceptance by screenshot",
        "prompt": "A team seeks acceptance by showing one screenshot of a successful data bundle purchase and asking for sign-off.",
        "reasoning": [
          "One success image hides expiry, balance, failure, and duplicate charge behaviour.",
          "No criteria, build, environment, or executed scenario evidence is linked.",
          "Stakeholders cannot judge residual risk from a picture."
        ],
        "solution": "Present criteria with executed scenarios for purchase, insufficient balance, network interruption, expiry display, and support lookup. List defects and waivers, identify the build tested, and ask the authorised owner to accept or reject the remaining risk.",
        "result": "Sign-off rests on traceable evidence across success and failure behaviour.",
        "whyItWorks": "Acceptance becomes a decision about demonstrated fitness, not approval of an attractive screen."
      }
    ],
    "guided": [
      {
        "prompt": "Write two acceptance scenarios for a shuttle fare system: one successful student journey and one refused boarding due to insufficient balance.",
        "hints": [
          "State balance and fare in the given part.",
          "Make the then part show charge, ticket, or refusal message.",
          "Include what must not change after refusal."
        ],
        "solution": "Given a student balance of 500 naira and a 200 naira fare, when they tap to board, then 200 naira is deducted and a valid ticket is shown. Given a balance of 100 naira, when they tap, then boarding is refused, the shortfall is explained, and the balance stays 100 naira.",
        "explanation": "Both scenarios expose observable money and ticket outcomes, so transport staff can accept the behaviour confidently."
      }
    ],
    "misconceptions": [
      "Acceptance testing is only user interface checking. Reports, audit, recovery, and operations also matter.",
      "Developers can accept their own feature. Authorised stakeholders accept evidence and residual risk.",
      "Happy path scenarios are sufficient. Refusals and corrections often decide whether a service is usable."
    ],
    "transfer": "Choose a grades release feature and identify three stakeholder roles. Write given when then scenarios for a student viewing approved results, a lecturer correcting an error before release, and a student being refused access to another student result. State the evidence package you would present for sign-off and one residual risk.",
    "recap": [
      "Acceptance testing checks stakeholder criteria and fitness for real use.",
      "Given when then scenarios make expected outcomes observable and testable.",
      "Refusals, corrections, reports, and audit needs belong in acceptance evidence.",
      "Next, test case design turns rules into precise preconditions, inputs, and expected results."
    ]
  },
  "testing-qa-7": {
    "prerequisites": [
      "You can write given when then scenarios with observable outcomes.",
      "You understand boundaries, invalid inputs, and expected results from earlier lessons."
    ],
    "sections": [
      {
        "heading": "A vague test cannot settle an argument",
        "explanation": "A tester writes try hostel allocation and it should work. When it fails, nobody knows the starting data, exact input, or expected outcome. A test case records preconditions, meaning the required starting state, the input or steps, and the expected result. It may also record priority and the rule it traces to. Precision lets another tester repeat the case and lets the team judge pass or fail without opinion.",
        "checkpoint": "Which three parts make a test case repeatable and judgeable?"
      },
      {
        "heading": "Decision tables expose rule combinations",
        "explanation": "A decision table lists conditions and the action for each combination. With three yes or no conditions there are 2 to the power 3, which is 8 combinations. Tables suit rules where several conditions interact, such as fees, bed availability, and existing allocation. Define priority when conditions conflict, for example an existing allocation is shown before payment is reconsidered. Every row becomes at least one test case with its own expected action. If two rows demand different actions for the same visible outcome, the rule itself needs clarification before testing can settle it, because no tester should invent policy during execution."
      },
      {
        "heading": "State transitions catch illegal moves",
        "explanation": "A state is a recognised stage, such as application submitted, under review, approved, or rejected. A transition is an allowed move between states, often triggered by an action. Test valid moves and illegal moves, such as approving an already rejected application without reopening it. Also test repeated actions, like double clicking approve, because real users and network retries repeat requests. Expected results include the final state and audit record."
      },
      {
        "heading": "Negative tests protect the rules",
        "explanation": "A negative test supplies invalid input or an unauthorised action and expects safe refusal. Examples include negative quantities in a shop order, a missing course code, or a student editing another student record. Refusal must be clean: no partial record, no charge, and a message that helps correction. Negative tests are not about breaking the system for fun; they prove guards work when data or behaviour is wrong."
      }
    ],
    "workedExamples": [
      {
        "title": "Decision table for hostel allocation",
        "prompt": "Conditions are fees paid, bed available, and already allocated. Existing allocation takes priority, then payment, then bed availability. Build the full table.",
        "reasoning": [
          "Three yes or no conditions produce eight combinations.",
          "Already allocated always shows the existing bed first.",
          "Without allocation, unpaid is refused before bed availability matters."
        ],
        "solution": "Paid|Bed|Already|Action\nY|Y|Y|Show-existing\nY|Y|N|Allocate\nY|N|Y|Show-existing\nY|N|N|Waitlist\nN|Y|Y|Show-existing\nN|Y|N|Refuse-unpaid\nN|N|Y|Show-existing\nN|N|N|Refuse-unpaid",
        "result": "All eight rows have one deterministic expected action for testing.",
        "whyItWorks": "The table prevents missing combinations and forces priority rules to be stated."
      },
      {
        "title": "Spot and fix: the unjudgeable test case",
        "prompt": "A case says: precondition none, input enter some courses, expected registration works properly.",
        "reasoning": [
          "Some courses does not specify units, clashes, or eligibility.",
          "Works properly gives no observable expected result.",
          "Another tester cannot repeat the case or judge failure fairly."
        ],
        "solution": "Rewrite: precondition, student is eligible with no current registration. Input, select courses totalling 25 units. Expected, submission is refused, the 24 unit limit is explained, and no registration record is saved.",
        "result": "The case now has a definite setup, input, refusal, and stored state.",
        "whyItWorks": "Every element needed for repetition and verdict is explicit."
      }
    ],
    "guided": [
      {
        "prompt": "Design test cases for an application moving from submitted to under review to approved or rejected, including one illegal transition.",
        "hints": [
          "State the starting state as a precondition each time.",
          "Test approve and reject from under review separately.",
          "Try approving directly from rejected and expect refusal."
        ],
        "solution": "From submitted, start review and expect under review. From under review, approve and expect approved with an audit entry; separately reject and expect rejected with a reason. From rejected, attempt approve without reopening and expect refusal with state unchanged.",
        "explanation": "Valid and illegal transitions together prove the workflow rules, not just the buttons on one screen."
      }
    ],
    "misconceptions": [
      "A test case is just steps to click. Without preconditions and expected results it cannot be judged.",
      "Decision tables are only documentation. Each row should become a test with an expected action.",
      "Negative tests waste time on impossible input. Real users, imports, and attackers supply invalid data."
    ],
    "transfer": "Design test cases for a data bundle purchase with balance, bundle availability, and an existing active bundle as conditions. Build the decision table, count its rows, choose one row for a full test case with preconditions and expected stored state, and add one negative case involving an invalid phone number.",
    "recap": [
      "A test case needs preconditions, input or steps, and an expected result.",
      "Decision tables enumerate condition combinations and their actions.",
      "State transition and negative tests catch illegal moves and unsafe acceptance.",
      "Next, boundary value analysis focuses tests where behaviour changes at limits."
    ]
  },
  "testing-qa-8": {
    "prerequisites": [
      "You can write a test case with preconditions, input, and expected result.",
      "You understand inclusive limits include the endpoint, while exclusive limits do not."
    ],
    "sections": [
      {
        "heading": "One mark, one bed, one character too many",
        "explanation": "A course accepts 30 students, but the thirty first student is admitted because the code checks greater than 31 instead of greater than or equal to 30. Boundary value analysis tests values at and beside limits where behaviour changes. Defects cluster there because comparison operators and counting rules are easy to get wrong. Testing only comfortable middle values, such as 10 students in a 30 seat course, leaves the dangerous edge unexamined.",
        "checkpoint": "For a 30 seat course, which counts sit at and beside the limit?"
      },
      {
        "heading": "Inclusive and exclusive limits",
        "explanation": "An inclusive upper boundary includes the endpoint: scores from 0 to 100 inclusive accept both 0 and 100. Test minus 1, 0, 1, 99, 100, and 101 to cover just outside, at, and just inside both ends. An exclusive rule such as quantity greater than 10 for a discount excludes 10, so test 9, 10, and 11. Read the wording carefully; at most, below, from, and up to change the expected result."
      },
      {
        "heading": "Capacity and counting boundaries",
        "explanation": "For a hostel room or course capacity of 30, prepare states with 29, 30, and 31 occupants or applicants. The twenty ninth admission should succeed and leave one place, the thirtieth should fill the last place, and the thirty first should be refused or waitlisted. Check stored counts after each attempt, especially after refusal. Concurrent requests for the last place add a race condition, where timing decides who succeeds, and need separate attention."
      },
      {
        "heading": "String lengths and other quiet limits",
        "explanation": "Text fields have boundaries too. If a shop name must contain 2 to 20 characters, test lengths 1, 2, 3, 19, 20, and 21. Decide how spaces, accented characters, and empty input are counted before judging results. Similar thinking applies to file sizes, dates, money amounts, and page sizes. Always pair each boundary input with an expected result, including whether data is trimmed, rejected, or stored unchanged."
      }
    ],
    "workedExamples": [
      {
        "title": "Boundary set for a score field",
        "prompt": "A score field accepts whole numbers from 0 to 100 inclusive. Choose boundary tests and expected results.",
        "reasoning": [
          "Both endpoints are inclusive, so 0 and 100 must be accepted.",
          "Values one step outside, minus 1 and 101, must be rejected.",
          "Values one step inside, 1 and 99, confirm normal acceptance near edges."
        ],
        "solution": "Test minus 1 rejected, 0 accepted, 1 accepted, 99 accepted, 100 accepted, and 101 rejected. For rejection, expect a clear range message and no saved score. The inclusive upper boundary is exercised by 99, 100, and 101.",
        "result": "Six values pin down both ends of the accepted range.",
        "whyItWorks": "Each comparison operator at the limits is forced to reveal whether it is correct."
      },
      {
        "title": "Spot and fix: middle values only",
        "prompt": "For a 30 seat course, tests enrol 5, 15, and 25 students and all pass, so capacity is declared correct.",
        "reasoning": [
          "None of the tests reaches the capacity limit.",
          "An off by one defect would admit the thirty first student unnoticed.",
          "Refusal behaviour and stored count after refusal are untested."
        ],
        "solution": "Add states with 29 and 30 enrolled students. Admit one more from 29 and expect success at exactly 30. Attempt another at 30, expect refusal or waitlist, and assert the stored enrolment count remains 30.",
        "result": "The last seat and the first refusal are now directly verified.",
        "whyItWorks": "Testing at the change point exposes counting errors that middle values cannot."
      }
    ],
    "guided": [
      {
        "prompt": "A course code title field accepts 2 to 20 characters. Choose boundary lengths and state how you would handle surrounding spaces.",
        "hints": [
          "Test one below, at, and one above each limit.",
          "That gives six lengths across the two ends.",
          "Decide from the specification whether spaces are trimmed before counting."
        ],
        "solution": "Test lengths 1, 2, 3, 19, 20, and 21, expecting rejection at 1 and 21 and acceptance from 2 to 20. Add a spaced input only after confirming whether trimming happens before length validation, then assert the stored value.",
        "explanation": "Length limits fail at their edges, and trimming rules can silently change which length is measured."
      }
    ],
    "misconceptions": [
      "Boundary testing means testing the maximum only. Values just inside and outside reveal operator errors.",
      "Inclusive and exclusive limits behave the same. The endpoint itself changes from accepted to rejected.",
      "A refusal message proves capacity works. Stored counts must also remain correct after refusal."
    ],
    "transfer": "Choose a transport fare rule with a student discount for ages 13 to 25 inclusive and a bus capacity of 40 passengers. Derive boundary ages and passenger counts, state expected results for each, and explain which values test inclusive endpoints. Add one string length boundary for the passenger name field.",
    "recap": [
      "Boundary value analysis tests at and beside limits where behaviour changes.",
      "Inclusive endpoints are accepted; exclusive endpoints are not.",
      "Capacity, score, and string length limits all need inside and outside values.",
      "Next, equivalence partitioning groups inputs that should be treated the same way."
    ]
  },
  "testing-qa-9": {
    "prerequisites": [
      "You can derive boundary values for inclusive and exclusive limits.",
      "You can state an expected result for valid and invalid inputs."
    ],
    "sections": [
      {
        "heading": "Too many scores, too little time",
        "explanation": "A lecturer asks whether every score from 0 to 100 must be tested before grades are released. Equivalence partitioning groups inputs into classes that the system should treat in the same way, then tests a representative from each class. If 85 represents valid A range scores, testing 86 and 87 usually adds little. The saving comes from reasoned grouping, not from testing less carelessly or skipping invalid classes.",
        "checkpoint": "What makes one value a fair representative of its class?"
      },
      {
        "heading": "Valid and invalid partitions",
        "explanation": "For an integer score parser, valid partitions may be 0 to 49, 50 to 59, 60 to 69, and 70 to 100 if grade bands matter. Invalid partitions include below 0, above 100, empty input, letters, and decimals if only whole numbers are allowed. Each invalid class can fail differently: letters may crash parsing, while 101 may be stored wrongly. One representative per class exposes the handling for that kind of input."
      },
      {
        "heading": "Partitions complement boundaries",
        "explanation": "Equivalence partitioning chooses representative values; boundary analysis chooses edges between classes. Together they are stronger than either alone. For grade bands, representatives such as 25, 55, 65, and 85 check each band, while 49, 50, 69, and 70 check transitions. If a class is large and internally varied, such as course codes from different departments, split it further. A partition is useful only when its members genuinely receive the same treatment."
      },
      {
        "heading": "Course codes and other structured input",
        "explanation": "Structured inputs partition by format as well as value. Suppose a course code is three letters followed by three digits, such as CSC401. Valid representatives include a normal code. Invalid classes include missing digits, extra letters, lowercase if case matters, spaces inside the code, and an empty field. State expected results precisely: normalise lowercase, reject with a format message, or trim outer spaces, according to the specification rather than tester preference."
      }
    ],
    "workedExamples": [
      {
        "title": "Partitioning a score parser",
        "prompt": "A parser accepts whole number scores from 0 to 100 and returns grade bands F, C, B, and A. Choose representatives.",
        "reasoning": [
          "Each grade band is treated differently, so each needs a representative.",
          "Below range, above range, empty, text, and decimal inputs fail differently.",
          "Boundary values should be added where bands change."
        ],
        "solution": "Use 25 for F, 55 for C, 65 for B, and 85 for A. Use minus 5, 140, empty input, abc, and 72.5 as invalid representatives, each expecting rejection without saving. Add boundaries 49, 50, 69, and 70 for band transitions.",
        "result": "Nine representatives cover the classes, with boundaries guarding the transitions.",
        "whyItWorks": "Coverage follows distinct treatment, so effort is spent where behaviour actually differs."
      },
      {
        "title": "Spot and fix: fifty similar scores",
        "prompt": "A tester runs scores 71 to 100 as thirty tests, all returning A, and claims thorough score testing.",
        "reasoning": [
          "All thirty values sit in one equivalence class with the same treatment.",
          "Other grade bands and invalid inputs remain completely untested.",
          "Boundary errors at 50, 60, and 70 would stay hidden."
        ],
        "solution": "Replace most duplicates with representatives from F, C, and B bands, invalid classes such as text and 101, and boundary pairs around 50, 60, and 70. Keep one or two A values, including 100.",
        "result": "Fewer tests now cover far more distinct behaviour.",
        "whyItWorks": "Representatives from each class beat repetition inside a single class."
      }
    ],
    "guided": [
      {
        "prompt": "Partition data bundle sizes sold as 1 GB, 2 GB, 5 GB, and 10 GB, where any other size must be rejected.",
        "hints": [
          "Each listed size may have its own price and validity period.",
          "Invalid classes include zero, negative, and unlisted positive sizes.",
          "Text and empty selections are separate invalid kinds."
        ],
        "solution": "Test each listed size once for correct price and expiry. Test 0, minus 1, 3 GB as an unlisted size, empty selection, and text input, expecting refusal with no charge. If sizes share identical handling, representatives may be reduced with justification.",
        "explanation": "Listed sizes are not automatically one class when price or expiry differs, so treatment decides grouping."
      }
    ],
    "misconceptions": [
      "One valid and one invalid test cover partitioning. Different invalid kinds can fail in different ways.",
      "Equivalence partitioning replaces boundary testing. Boundaries guard transitions between partitions.",
      "Any grouping is valid if it reduces tests. Members must genuinely be treated the same way."
    ],
    "transfer": "Partition inputs for a hostel application that accepts levels 100 to 500 in steps of 100, a valid matriculation number format, and paid or unpaid fee status. Name valid and invalid classes, choose representatives with expected results, and mark where boundary values should supplement the representatives you selected.",
    "recap": [
      "Equivalence partitioning groups inputs treated the same and tests representatives.",
      "Valid and invalid classes both need coverage, including distinct invalid kinds.",
      "Boundary values complement representatives at transitions between classes.",
      "Next, regression testing protects behaviour that already worked when code changes."
    ]
  },
  "testing-qa-10": {
    "prerequisites": [
      "You can design test cases using partitions, boundaries, and decision tables.",
      "You understand that a defect fix changes code and can affect nearby behaviour."
    ],
    "sections": [
      {
        "heading": "The fix that broke registration again",
        "explanation": "A developer fixes hostel payment status, but returning students suddenly cannot register because a shared eligibility check changed. Regression testing retests previously working behaviour after a change to confirm it still works. A regression is the return of a defect or loss of correct behaviour. Changes include code fixes, configuration updates, dependency upgrades, and data migrations, so regression scope follows what the change could plausibly affect.",
        "checkpoint": "Why can a correct fix still require regression testing elsewhere?"
      },
      {
        "heading": "Reproducer first, then fix",
        "explanation": "Before fixing a defect, write a reproducer: a test or precise steps that fail because of the defect. It proves the problem is understood and gives an objective signal when the fix works. After the fix, the same test should pass and remain in the suite to guard against return. If a defect cannot be reproduced, record conditions tried and add monitoring or exploratory checks rather than declaring it imaginary."
      },
      {
        "heading": "Choosing and maintaining the suite",
        "explanation": "A regression suite is the selected set of tests rerun after changes. Prioritise critical journeys, recently changed areas, past defect locations, and high risk rules such as grades, money, and allocation. Remove or repair obsolete tests when behaviour intentionally changes, and update expected results through review, not blind acceptance. Slow, flaky, or duplicated tests should be fixed because a suite nobody trusts stops protecting anything. Review the suite after major releases, keep names tied to rules rather than implementation details, and record why any high risk test is removed so protection is not lost silently."
      },
      {
        "heading": "Coverage honesty begins here",
        "explanation": "Coverage measures how much code tests executed, such as lines or branches reached. High coverage can reveal untested areas, but it does not prove assertions were meaningful or results correct. A test can execute the grade function without checking its return value. Report coverage beside pass rates, critical journey results, and known untested risks. Treat coverage as a flashlight for gaps, never as a certificate of correctness."
      }
    ],
    "workedExamples": [
      {
        "title": "Protecting a payment status fix",
        "prompt": "Partly paid students were wrongly marked fully paid for hostel allocation. Plan the reproducer and regression checks.",
        "reasoning": [
          "The reproducer must fail on the old behaviour before the fix.",
          "Nearby statuses share the same eligibility logic.",
          "Allocation and registration both consume payment status."
        ],
        "solution": "Add a test where a partly paid student is refused allocation, confirm it fails, then fix the status rule. Rerun paid, unpaid, and partly paid cases plus registration eligibility and allocation confirmation journeys. Keep the new test in the permanent suite.",
        "result": "The defect is proven fixed and neighbouring payment behaviour is protected.",
        "whyItWorks": "Reproducer first ties the fix to evidence, and regression scope follows shared logic."
      },
      {
        "title": "Spot and fix: deleting the awkward test",
        "prompt": "After a timetable change, a regression test fails. A developer deletes it because the new output looks fine on screen.",
        "reasoning": [
          "The failure may signal a real regression or an intended change.",
          "Looking fine is not an oracle for clash and unit rules.",
          "Deleting removes protection against the defect returning later."
        ],
        "solution": "Investigate against the approved timetable rule. If behaviour changed intentionally, update the expected result with reviewer approval and record why. If not, fix the code. Keep a meaningful assertion on courses, times, and clash handling.",
        "result": "The suite remains a trustworthy record of intended behaviour.",
        "whyItWorks": "Expected results change through decisions, not through inconvenience."
      }
    ],
    "guided": [
      {
        "prompt": "A shop stock fix stops negative quantities. Choose regression tests for checkout, refunds, and stock reports.",
        "hints": [
          "Start with a reproducer using a negative quantity.",
          "Include normal purchase and refund paths sharing stock logic.",
          "Check reports still match stored stock after each action."
        ],
        "solution": "Add a failing test for quantity minus 2 expecting refusal and unchanged stock, then fix. Rerun normal checkout, exact stock purchase, refund restocking, and stock report totals. Keep all cases that guard money or inventory accuracy.",
        "explanation": "The fix touches shared stock arithmetic, so buying, refunding, and reporting all need protection."
      }
    ],
    "misconceptions": [
      "Regression testing means rerunning every test always. Scope should follow change impact and risk.",
      "A fixed defect needs no permanent test. Without one, the same defect can quietly return.",
      "High coverage proves correctness. Executed code still needs meaningful assertions and expected results."
    ],
    "transfer": "A transport fare update changes student discount rules. Write a reproducer for one reported overcharge, select regression tests across fare calculation, wallet debit, ticket validity, and daily revenue reports, and justify any test you would retire. State how coverage figures would and would not support your release decision.",
    "recap": [
      "Regression testing confirms previously working behaviour survives change.",
      "A reproducer proves a defect before fixing and guards it afterwards.",
      "Suite maintenance keeps tests relevant, trusted, and focused on risk.",
      "Next, test automation decides which checks machines should run repeatedly."
    ]
  },
  "testing-qa-11": {
    "prerequisites": [
      "You understand unit, integration, system, and regression testing.",
      "You know a dependency is external code or a service your system relies on."
    ],
    "sections": [
      {
        "heading": "Manual repetition steals testing time",
        "explanation": "Before every release, a tester manually rechecks grade boundaries, unit limits, and hostel eligibility, leaving little time to explore new risks. Test automation uses scripts to run repeatable checks and report verdicts. Automate stable, frequent, rule based checks with clear expected results. Keep human effort for exploration, usability judgement, and changing interfaces. Automation is an investment: tests must be maintained as behaviour evolves, or they become expensive noise.",
        "checkpoint": "Which checks gain most from automation, and which need human judgement?"
      },
      {
        "heading": "The pyramid is a heuristic, not a law",
        "explanation": "The test pyramid suggests many fast unit tests, fewer integration tests, and fewer still full system tests, because higher levels are slower and harder to diagnose. It is a heuristic, meaning a useful rule of thumb, not a universal ratio or law. A payment integration may deserve unusual depth because money risk is high. Judge the mix by feedback speed, failure diagnosis, risk, and maintenance cost in your own system.",
        "code": "name: campus-tests\n\"on\": [push]\njobs:\n  test:\n    runs-on: ubuntu-latest\n    steps:\n      - uses: actions/checkout@v4\n      - run: npm ci\n      - run: npm test",
        "output": "A push triggers checkout, locked dependency install, then the test command."
      },
      {
        "heading": "Continuous integration gives fast verdicts",
        "explanation": "Continuous integration, or CI, automatically builds and tests changes when they are pushed or proposed. A sensible pipeline installs locked dependencies, runs unit tests, then integration tests, then selected system journeys, publishing results and logs. Locked dependencies mean exact versions recorded in a lockfile, so every run installs the same code and results are reproducible. Fail fast on cheap checks before spending time on slow browser journeys."
      },
      {
        "heading": "Flaky tests and secrets need discipline",
        "explanation": "A flaky test passes and fails without relevant code change, often from timing, shared data, or network dependence. Quarantine it visibly, assign an owner, and fix the cause; silently retrying until green hides real intermittent defects. Secrets such as passwords and API keys must come from protected storage and never be printed in logs or test data. A leaked secret in CI output is a security incident, not a debugging convenience."
      }
    ],
    "workedExamples": [
      {
        "title": "A pipeline for registration changes",
        "prompt": "Design CI stages for a course registration service with grade rules, an API, a database, and browser journeys.",
        "reasoning": [
          "Fast unit tests should reject broken rules within minutes.",
          "Integration tests need a disposable database and seeded students.",
          "Browser journeys are valuable but slower, so select critical ones."
        ],
        "solution": "On each proposal, install from the lockfile, run unit tests, then API and database integration tests, then registration and timetable browser journeys. Publish counts, failures, and logs with secrets masked. Block merging when required stages fail.",
        "result": "Developers get quick, layered evidence before code reaches the main branch.",
        "whyItWorks": "Cheap precise checks run first, while expensive journeys confirm assembled behaviour."
      },
      {
        "title": "Spot and fix: green by retry and leakage",
        "prompt": "A pipeline installs latest dependencies, retries a failing hostel test until it passes, and prints the database password for debugging.",
        "reasoning": [
          "Latest versions make failures irreproducible between runs.",
          "Retry until green can hide a real race for the last bed.",
          "Printed secrets remain in logs and may be copied widely."
        ],
        "solution": "Install exact locked versions, quarantine and investigate the flaky allocation test with timing and data evidence, and remove secret printing while rotating the exposed password. Mask secrets in all future logs.",
        "result": "Runs become reproducible, intermittent failure is treated as evidence, and credentials are protected.",
        "whyItWorks": "The pipeline is fixed as a measurement instrument, not bent until it reports comfort."
      }
    ],
    "guided": [
      {
        "prompt": "Decide what to automate for a data bundle service: price calculation, purchase journey, advert wording review, and network interruption recovery.",
        "hints": [
          "Stable calculations with clear expected results suit unit automation.",
          "A critical purchase journey can be automated at system level.",
          "Wording quality and confusing recovery need human exploration too."
        ],
        "solution": "Automate price and expiry unit tests, API purchase integration tests, and one browser purchase journey in CI. Schedule human exploratory sessions for advert clarity, error recovery, and low end phone experience, feeding repeatable findings back into automation.",
        "explanation": "Machines repeat known checks tirelessly, while people judge clarity and discover unanticipated problems."
      }
    ],
    "misconceptions": [
      "Automate everything or automation has failed. Some judgement and exploration remain human work.",
      "The pyramid demands fixed percentages. It is a heuristic balanced against risk and cost.",
      "A flaky test is harmless if reruns pass. Intermittence may reveal races or shared state defects."
    ],
    "transfer": "Design an automation strategy for a campus shop stock system. Assign checks to unit, integration, and system levels, order the CI stages, state how dependencies are locked, how secrets are kept out of logs, and how a flaky checkout test would be quarantined, owned, investigated, and returned to the required suite.",
    "recap": [
      "Automation suits stable, frequent checks with clear expected results.",
      "The pyramid is a heuristic balancing speed, diagnosis, risk, and cost.",
      "CI with locked dependencies gives reproducible, layered verdicts.",
      "Next, defect management turns failures into reproducible, prioritised work."
    ]
  },
  "testing-qa-12": {
    "prerequisites": [
      "You can write test cases and regression reproducers with expected results.",
      "You understand severity as harm and can describe user impact."
    ],
    "sections": [
      {
        "heading": "It is broken is not a defect report",
        "explanation": "During hostel allocation, a porter reports only that allocation is broken and urgent. Developers cannot reproduce it, so hours pass while beds remain disputed. A defect report records title, environment and build, preconditions, exact reproduction steps, expected result, actual result, evidence such as screenshots or logs, frequency, and affected users. Reproducible means another person following the steps can observe the failure. Good reports shorten the path from complaint to fix.",
        "checkpoint": "Which fields let a developer reproduce a failure without guessing?"
      },
      {
        "heading": "Severity is harm, priority is order",
        "explanation": "Severity measures impact on users or the system. Priority measures how soon the team should fix it, considering deadlines, workarounds, and visibility. A crash in a yearly archive report may be high severity but lower priority outside archive season. A misspelled university name on the payment page is lower severity yet high priority because it damages trust during registration. Record both separately so triage discussions stay honest.",
        "checkpoint": "Give one defect where severity and priority point in different directions."
      },
      {
        "heading": "Lifecycle states keep work visible",
        "explanation": "A defect lifecycle tracks states such as new, triaged, assigned, in progress, fixed, ready for verification, verified, and closed. Triage means reviewing, confirming, and prioritising incoming reports. Other outcomes include duplicate, rejected with reason, deferred, or reopened when verification fails. State changes should carry comments and evidence, not silent edits. A board full of fixed items nobody verified is not quality; it is unverified hope."
      },
      {
        "heading": "Verification closes the loop",
        "explanation": "When a fix arrives, rerun the original reproduction steps on the stated build and confirm the expected result. Then run related regression tests, because the fix may disturb neighbouring behaviour. Link the defect to the new automated test where practical, so the case remains protected. If it still fails, reopen with fresh evidence rather than creating a disconnected duplicate. Closure should mean verified in a known environment, not merely coded."
      }
    ],
    "workedExamples": [
      {
        "title": "Reporting duplicate bed allocation",
        "prompt": "Two eligible students confirm the last bed in Room A12 at nearly the same time and both receive success messages.",
        "reasoning": [
          "Impact is high because one student will lose the promised bed.",
          "Timing and starting state are essential to reproduction.",
          "Stored allocations must be inspected, not only success screens."
        ],
        "solution": "Report: build and staging environment, one bed free, two paid students, simultaneous confirmation steps, expected one success and one refusal, actual two successes and two allocation rows. Attach timestamps, student identifiers used in test data, screenshots, and server logs. Mark severity high and priority urgent during allocation.",
        "result": "Developers can reproduce the race and judge its impact immediately.",
        "whyItWorks": "Precise state, timing, expected outcome, and evidence remove guesswork from triage."
      },
      {
        "title": "Spot and fix: the useless urgent report",
        "prompt": "A report says: grades page broken, fix ASAP, everyone is complaining.",
        "reasoning": [
          "No build, user role, steps, expected result, or evidence is given.",
          "Everyone and ASAP assert urgency without measurable impact.",
          "Developers must spend time interviewing instead of reproducing."
        ],
        "solution": "Rewrite: on build 2.4.1 in staging, a lecturer opens CSC401 results, edits a score from 69 to 70, saves, and sees B instead of A. Expected A by the grade rule. Attach screenshot, course, test account role, frequency, and note release is tomorrow, so priority is high.",
        "result": "The defect becomes reproducible, assessable, and ready for assignment.",
        "whyItWorks": "Concrete observation replaces alarm with evidence a team can act on."
      }
    ],
    "guided": [
      {
        "prompt": "Classify severity and priority for a shuttle app that charges correctly but shows the wrong route name on tickets during a transport strike.",
        "hints": [
          "Money and boarding validity decide functional harm.",
          "Confusion during a strike raises urgency and support load.",
          "A workaround announcement may affect priority, not severity."
        ],
        "solution": "Severity is moderate if tickets remain valid and charges correct, because travel still works but confusion is real. Priority is high during the strike because many students may board wrongly or flood support. Record the workaround announcement and verify route names after the fix.",
        "explanation": "Separating harm from urgency lets the team respond fast without exaggerating functional damage."
      }
    ],
    "misconceptions": [
      "Severity and priority mean the same thing. Harm and fixing order often differ.",
      "Fixed means closed. Verification on a known build and regression checks must follow.",
      "Screenshots alone make a report complete. Steps, environment, expected result, and frequency matter."
    ],
    "transfer": "Write a complete defect report for a shop checkout that reduces stock twice when a cashier double clicks pay. Include build, environment, preconditions, steps, expected and actual results, evidence, frequency, severity, priority, and lifecycle next step. Then state the verification and regression tests required before the defect can be closed.",
    "recap": [
      "Actionable defect reports are reproducible, evidenced, and impact aware.",
      "Severity measures harm; priority measures fixing order.",
      "Lifecycle states and verification prevent fixed from meaning merely coded.",
      "Next, quality attributes measure reliability, usability, performance, and security separately."
    ]
  },
  "testing-qa-13": {
    "prerequisites": [
      "You understand defect severity, priority, verification, and regression testing.",
      "You can calculate a mean and read a sorted list of measurements."
    ],
    "sections": [
      {
        "heading": "Fast, reliable, usable, secure are different claims",
        "explanation": "Registration pages load quickly, yet students abandon the form because error messages confuse them, and one student can view another student record. Quality attributes are measurable properties such as reliability, usability, performance, and security. Each needs its own evidence; a good score in one does not cancel failure in another. Combining them into one vague quality percentage hides exactly the weakness decision makers need to see and fund.",
        "checkpoint": "Why should security and usability never be averaged into one score?"
      },
      {
        "heading": "Reliability and usability need user level measures",
        "explanation": "Reliability concerns correct operation over time under stated conditions. Measures may include availability, failure rate, and successful completion of critical journeys. If a service is available 719 of 720 hours, availability is 719 divided by 720, about 99.86 percent, but that says nothing about wrong grades during uptime. Usability measures task success, time, errors, and satisfaction for representative students, including those on modest phones and assistive technology. Observe where students hesitate or recover, because a completed task achieved through confusion still signals design risk worth fixing."
      },
      {
        "heading": "Performance targets need workload and percentiles",
        "explanation": "A performance target must state workload and conditions: how many users, which journey, what data volume, network, and device. Response time percentiles describe distribution; the 90th percentile, or p90, is the value at or below which about 90 percent of observations fall. Averages hide slow tails that real students experience. Report percentile, sample size, error rate, and conditions together, or the number cannot be compared or trusted."
      },
      {
        "heading": "Security and coverage honesty",
        "explanation": "Security testing checks authentication, meaning proving identity, authorisation, meaning permitted actions, input handling, session behaviour, and protection of sensitive data. Passing functional tests does not prove another student record is inaccessible. Likewise, line coverage only shows which lines executed; it does not prove assertions checked correct outcomes. Report coverage with critical journey results, defect evidence, and untested risks, and never present it as proof of correctness or safety."
      }
    ],
    "workedExamples": [
      {
        "title": "Calculating p90 response time",
        "prompt": "Sorted registration response times in milliseconds are 120,150,180,200,240,300,420,600,900,1500. Calculate the mean and p90 by nearest rank.",
        "reasoning": [
          "The sum is 4,610 milliseconds across ten observations.",
          "Nearest rank uses the ceiling of 0.90 multiplied by 10, giving rank 9.",
          "The ninth sorted value is 900 milliseconds."
        ],
        "solution": "Mean equals 4,610 divided by 10, which is 461 milliseconds. P90 by nearest rank is the ninth value, 900 milliseconds. Report both with workload, sample size, device, network, and error rate before judging the target.",
        "result": "The mean looks comfortable while p90 exposes a much slower student experience.",
        "whyItWorks": "Percentiles reveal the tail that averages dilute, and stated conditions make the claim testable."
      },
      {
        "title": "Spot and fix: quality by one number",
        "prompt": "A report claims 95 percent line coverage and 300 millisecond average response, so the grade system is correct, secure, and ready.",
        "reasoning": [
          "Coverage shows execution, not meaningful assertions or correct grades.",
          "An average hides slow responses and states no workload conditions.",
          "Security evidence such as ownership isolation is completely absent."
        ],
        "solution": "Report separately: critical grade journeys and assertions, p90 response under stated concurrent load, authorisation tests between student accounts, reliability during results release, and usability findings. List uncovered lines and residual risks beside each measure.",
        "result": "Decision makers can see each quality claim and its actual evidence.",
        "whyItWorks": "Separate measures prevent one flattering number from impersonating overall quality."
      }
    ],
    "guided": [
      {
        "prompt": "A module has 18 confirmed defects found in 6,000 lines of code. Calculate defect density and state one caution in interpreting it.",
        "hints": [
          "Convert 6,000 lines to 6 thousand lines, or 6 KLOC.",
          "Divide defects by KLOC to get defects per thousand lines.",
          "Consider whether testing effort and code complexity were comparable."
        ],
        "solution": "Defect density equals 18 divided by 6, which is 3 defects per KLOC. Interpret cautiously: heavily tested or complex modules may reveal more defects, and line counting rules differ, so compare only like with like over time.",
        "explanation": "The calculation is simple, but the meaning depends on discovery effort, severity, and consistent size measurement."
      }
    ],
    "misconceptions": [
      "Average response time describes every student. Percentiles expose slow experiences averages hide.",
      "High line coverage proves correctness and security. It only records executed lines.",
      "One overall quality score is enough. Separate attributes can fail independently and need separate action."
    ],
    "transfer": "Design a quality dashboard for hostel allocation covering reliability, usability, performance, and security. For each attribute give one measure, its target with workload or user conditions, sample size, and evidence source. Include a percentile rather than only an average, and explain how coverage would be reported without overstating correctness.",
    "recap": [
      "Reliability, usability, performance, and security require separate evidence.",
      "Performance targets need workload, conditions, percentiles, and error rates.",
      "Coverage shows executed code, never proof of correctness or safety.",
      "Next, the testing report capstone combines evidence into a release decision."
    ]
  },
  "testing-qa-14": {
    "prerequisites": [
      "You understand exit criteria, defect severity, regression, and quality attributes.",
      "You can separate executed, passed, failed, and not run test counts."
    ],
    "sections": [
      {
        "heading": "Release morning needs evidence, not optimism",
        "explanation": "Registration opens tomorrow, the team feels ready, but nobody can say which build was tested or which critical journeys were skipped. A testing report summarises scope, build version, environment, data, executed results, defects, untested areas, and residual risk. Residual risk is the risk remaining after testing and fixes. The report supports a go or no go decision by named stakeholders; it should make uncertainty visible rather than smoothing it away.",
        "checkpoint": "Which report items let a stakeholder judge residual risk?"
      },
      {
        "heading": "Counts must reconcile",
        "explanation": "Separate planned, executed, passed, failed, blocked, and not run tests. Passed plus failed should equal executed when those are the only executed outcomes, and executed plus not run should equal planned. Not run tests are reported as not run, never folded into passed. Give pass rate with its denominator, for example passed divided by executed, and name the critical failures behind the percentage. A high rate can still hide one release blocking defect.",
        "checkpoint": "Why must not run tests never be counted as passed?"
      },
      {
        "heading": "Defects, coverage, and environment context",
        "explanation": "List open defects by severity and priority, with workarounds, owners, and waiver decisions. State coverage honestly as executed code evidence, beside critical journey outcomes and areas never tested. Record environment differences from production, such as smaller data volume or a stubbed payment service, because they limit confidence. Include performance, security, and usability evidence separately where release depends on them, with conditions and sample sizes attached."
      },
      {
        "heading": "Go, no go, or conditional go",
        "explanation": "A recommendation should follow exit criteria agreed in the test plan. Go means criteria are met and residual risk is accepted. No go means a blocking defect, missing critical evidence, or unacceptable risk remains. Conditional go names exact conditions, such as disabling a feature, limiting rollout, adding monitoring, or rehearsing rollback. Record who decided, who accepted each waiver, what will be watched after release, and when the decision will be revisited."
      }
    ],
    "workedExamples": [
      {
        "title": "Mini report with reconciled numbers",
        "prompt": "Build 3.2.0 of course registration was tested in staging with seeded students. Planned tests were 240, executed 228, passed 214, failed 14, and not run 12.",
        "reasoning": [
          "Passed 214 plus failed 14 equals executed 228.",
          "Executed 228 plus not run 12 equals planned 240.",
          "Pass rate uses executed as denominator: 214 divided by 228."
        ],
        "solution": "Report scope as registration, carryover rules, payment status, and timetable. Pass rate is 93.9 percent of executed tests. Fourteen failures include one severity one duplicate enrolment defect, and 12 not run tests cover payment interruption. Recommendation: no go until the severe defect is fixed, verified, and payment interruption tests run.",
        "result": "Numbers reconcile, critical risk is explicit, and the decision follows evidence.",
        "whyItWorks": "Counts, severity, untested scope, and recommendation tell one consistent story."
      },
      {
        "title": "Spot and fix: inflating the pass rate",
        "prompt": "A report claims 226 of 240 tests passed, although 214 passed, 14 failed, and 12 were not run.",
        "reasoning": [
          "The claim quietly adds 12 not run tests to the passed count.",
          "Executed tests were 228, not 240, so the denominator is also misleading.",
          "Stakeholders would underestimate untested payment interruption risk."
        ],
        "solution": "Correct it: planned 240, executed 228, passed 214, failed 14, not run 12. State pass rate as 214 divided by 228, which is 93.9 percent of executed tests, and list why the 12 did not run with owners and residual risk.",
        "result": "The report now shows achievement and missing evidence separately.",
        "whyItWorks": "Honest categories prevent absence of evidence from masquerading as success."
      }
    ],
    "guided": [
      {
        "prompt": "Hostel allocation tests all pass except duplicate bed prevention, which fails intermittently, and porter reporting was not tested. Recommend go, no go, or conditional go.",
        "hints": [
          "Duplicate beds are a critical allocation failure, not a cosmetic issue.",
          "Untested porter reporting affects operations on allocation day.",
          "Conditions must remove or contain the blocking risk, not rename it."
        ],
        "solution": "Recommend no go for full opening until duplicate prevention is fixed and verified under competing requests. Porter reporting must be tested or a staffed manual workaround approved. A limited pilot could be conditional only if bed numbers are controlled and duplicate checks are manually reconciled.",
        "explanation": "The decision follows harm and missing evidence, with any condition reducing real exposure to the defect."
      }
    ],
    "misconceptions": [
      "A high pass rate alone justifies release. One severe failure or untested critical area can block it.",
      "Not run tests can be ignored if time ran out. They are residual risk and must be reported.",
      "The tester alone owns go or no go. Accountable stakeholders accept risk based on evidence."
    ],
    "transfer": "Write a capstone testing report for a data bundle release with build, scope, environment, planned and executed counts that reconcile, failed and not run categories, open defects by severity, quality attribute evidence, residual risks, and a justified go, no go, or conditional go recommendation with named decision owners.",
    "recap": [
      "A testing report links build, scope, environment, results, defects, and risk.",
      "Planned, executed, passed, failed, and not run counts must reconcile.",
      "Recommendations follow exit criteria and named acceptance of residual risk.",
      "Next, apply this capstone report format to your own project release decision."
    ]
  },
  "construction-1": {
    "prerequisites": ["Writing basic Python functions", "Reading code written by someone else"],
    "sections": [
      {"heading": "When small differences hide real bugs", "explanation": "Imagine two students maintaining a hostel allocation script before resumption. One writes totalFee, another writes total_fee, a third uses tf, and indentation changes from file to file. Reviewing a change becomes slow because every line looks different, even when behaviour has not changed. A real bug, such as charging for four beds instead of three, can hide inside that noise. Coding standards are agreed conventions for naming, formatting, structure and interfaces. Their purpose is not decoration. They remove incidental differences, meaning differences that carry no meaning, so readers can spend attention on correctness, security and the problem being solved.", "checkpoint": "Why can inconsistent formatting make a real bug harder to spot during review?"},
      {"heading": "Let tools handle formatting and simple rules", "explanation": "A formatter is a tool that rewrites layout, such as indentation and spacing, into one agreed style. A linter is a tool that checks code against rules and reports problems such as unused variables, unclear comparisons or banned patterns. Use both instead of arguing about spaces in review. The formatter settles layout automatically, while lint rules catch some mistakes early. Neither tool proves the program is correct. In the example below, clear names and consistent layout make the calculation easy to check: three beds at 45000 each should give 135000, and a reviewer can verify that without decoding abbreviations first.", "code": "def total_hostel_fee(beds, price_per_bed):\n    return beds * price_per_bed\n\nprint(total_hostel_fee(3, 45000))", "output": "135000"},
      {"heading": "Names and public interfaces carry meaning", "explanation": "A meaningful name states what a value represents, including its unit or scope when that matters. Names such as price_per_bed, registration_deadline and is_enrolled answer questions before the reader searches elsewhere. Avoid names that only repeat the type, such as data, value or manager, unless the context truly makes them precise. A public interface is the part other code is allowed to call, such as a function name, its inputs and its returned result. Keep that interface explicit and stable: document what inputs are valid, what the result means, and what happens on invalid input."},
      {"heading": "Agree the rules, then enforce them automatically", "explanation": "A useful standard is short enough to follow and specific enough to check. Start with naming, formatting, file organisation, error handling, comments and how public interfaces are documented. Record the rules where every contributor can find them, with examples of accepted and rejected code. Then enforce agreed rules automatically in the editor, before commit, or in continuous integration, which is an automated check run when code is proposed. Automation matters because memory fails under deadline pressure."}
    ],
    "workedExamples": [
      {"title": "Making a fee calculation readable", "prompt": "A shop stock script contains: def calc(a,b,c): return a*b-c. The values are quantity, unit price and discount. Improve it without changing the result.", "reasoning": ["First identify what each input means from the prompt.", "Rename the function and inputs to state the business meaning.", "Check one known case by hand, such as 4 items at 500 with a 200 discount, which must still give 1800."], "solution": "def discounted_total(quantity, unit_price, discount):\n    return quantity * unit_price - discount", "result": "discounted_total(4, 500, 200) returns 1800, the same result with a readable interface.", "whyItWorks": "The behaviour is unchanged, but a reviewer no longer needs the original author nearby to understand what is being calculated."},
      {"title": "Spot and fix: style noise hiding a logic error", "prompt": "Review this code: def Check(x):\n if x==True: return 'paid'\n return 'unpaid'. A caller passes the string 'yes' for a paid student and gets 'unpaid'. Find the deeper problem.", "reasoning": ["The capitalised function name and tight spacing break convention.", "Comparing x to True is fragile because truthy values such as 'yes' are not equal to True in Python.", "Decide the contract first: the function should accept a boolean named is_paid."], "solution": "def payment_status(is_paid):\n    return 'paid' if is_paid else 'unpaid'", "result": "payment_status(True) returns 'paid' and payment_status(False) returns 'unpaid', with one clear input contract.", "whyItWorks": "Standards work best when naming, formatting and the public interface are fixed together, not when layout alone is polished."}
    ],
    "guided": [{"prompt": "Create a short coding-standard checklist for a campus registration project, then refactor this function to follow it: def f(s,m): return s/m*100. Explain what s and m meant in your version.", "hints": ["Decide whether s is marks obtained and m is maximum marks before renaming anything.", "Include at least naming, formatting, one lint rule and how the checklist will be enforced.", "Test with marks 45 out of 60 and confirm the percentage is still 75.0."], "solution": "Checklist: snake_case functions, formatter on save, no unused variables, public functions state valid inputs. Refactor: def percentage_score(marks_obtained, maximum_marks): return marks_obtained / maximum_marks * 100. percentage_score(45, 60) returns 75.0.", "explanation": "The checklist is useful only if it can be checked."}],
    "misconceptions": ["Coding standards are only about pretty code: in fact they reduce review noise and make defects easier to see.", "A formatter guarantees good code: it settles layout only and cannot judge names, logic or security.", "Every personal preference should become a rule: too many rules create resistance, so enforce the few that prevent real confusion."],
    "transfer": "Take one earlier exercise with at least three functions.",
    "recap": ["Standards remove incidental differences so reviewers can focus on behaviour.", "Formatters handle layout, linters check agreed rules, and neither proves correctness.", "Meaningful names and explicit public interfaces reduce the need to ask the author.", "Next, modularity shows how to split code so each part has one clear responsibility."]
  },
  "construction-2": {
    "prerequisites": ["Coding standards", "Functions, inputs and returns"],
    "sections": [
      {"heading": "One tangled function, many reasons to break", "explanation": "A course registration page reads a form, checks whether a student may enrol, calculates a grade, saves to a database and builds the message shown on screen, all inside one long function. When the grade rule changes, you must edit code that also touches the database. When a test fails, you cannot tell whether the rule, the form reading or the display is at fault. Modularity means dividing a system into modules, which are parts with a coherent responsibility, meaning one clear job, and a defined interface for talking to other parts.", "checkpoint": "What risks appear when form reading, grade rules and display live in one function?"},
      {"heading": "Separate policy from input and output", "explanation": "Policy means the business rules, such as how a score becomes a grade. Input and output, often shortened to I/O, means reading forms, files, databases or screens. Separate policy from I/O so the rule can run in isolation, with plain values in and a plain result out. Under this example policy only, 70 and above is A, 60 to 69 is B, 50 to 59 is C, 45 to 49 is D, and below 45 is F.", "code": "def calculate_grade(score):\n    if score >= 70:\n        return 'A'\n    if score >= 60:\n        return 'B'\n    if score >= 50:\n        return 'C'\n    if score >= 45:\n        return 'D'\n    return 'F'\n\nprint(calculate_grade(72))", "output": "A"},
      {"heading": "Depend on stable interfaces, not internals", "explanation": "An interface is the agreed surface between modules: function names, inputs, outputs and error behaviour. A stable interface changes rarely, so callers are not broken every week. Other modules should depend on that interface, not on private details such as the exact variable names or data structure inside. For example, a registration module may call calculate_grade(score) without knowing whether thresholds are stored in a list or written as conditions. If the internal method changes but the interface and results stay the same, callers need no edit."},
      {"heading": "Cohesion inside, loose coupling between", "explanation": "Cohesion describes how closely the contents of one module belong together. High cohesion means everything inside serves the same job, such as grade rules in one place. Coupling describes how strongly modules depend on each other. Loose coupling means a change in one module rarely forces changes elsewhere. Watch for warning signs: a module that needs five unrelated facts from another module, circular calls where A needs B and B needs A, or a utility file that collects every leftover function."}
    ],
    "workedExamples": [
      {"title": "Splitting a transport fare calculation", "prompt": "A campus shuttle page reads distance from a form, applies a fare rule, and prints a receipt in one function. Split it into modules.", "reasoning": ["Identify the policy: fare depends on distance bands and whether the passenger is a student.", "Write calculate_fare(distance_km, is_student) as a pure rule that returns a number and touches no form or screen.", "Keep reading the form and printing the receipt in separate functions that call the rule and display its result."], "solution": "def calculate_fare(distance_km, is_student):\n    fare = 300 if distance_km <= 5 else 500\n    return fare // 2 if is_student else fare", "result": "calculate_fare(3, True) returns 150 and calculate_fare(8, False) returns 500, testable without any page.", "whyItWorks": "The fare policy can change or be tested alone."},
      {"title": "Spot and fix: a module that secretly does everything", "prompt": "A function named get_grade reads a score from input(), calculates the grade, prints it, and also updates a global list of results. What is wrong and how do you fix it?", "reasoning": ["The name promises one job, but the function performs input, policy, output and shared-state changes.", "Hidden global updates make tests order-dependent, because one call changes what the next call sees.", "Keep calculate_grade(score) for policy, and let the caller read input, store the result and print it."], "solution": "score = int(input('Score: '))\ngrade = calculate_grade(score)\nresults.append(grade)\nprint(grade)", "result": "Each step is visible at the call site.", "whyItWorks": "Removing hidden side effects, meaning changes outside the return value, makes behaviour predictable and modules reusable."}
    ],
    "guided": [{"prompt": "Refactor a small Campus Code project, or invent one, into at least three functions: one reads or receives raw values, one applies a rule, and one formats the result. Test the rule separately with three inputs.", "hints": ["Choose a rule with a clear answer, such as hostel eligibility, a discount, or a grade under a stated example policy.", "The rule function should take plain values and return a plain result.", "Write the three expected results before running, including one boundary value."], "solution": "Example: def is_eligible(units, fees_paid): return units <= 24 and fees_paid. Tests: is_eligible(21, True) is True, is_eligible(24, True) is True, is_eligible(25, True) is False. A separate formatter turns the boolean into a student-facing message.", "explanation": "Testing the rule alone proves the policy works."}],
    "misconceptions": ["More files always means better modularity: splitting one job widely can increase coupling.", "A module must be a class: plain functions with a clear interface can form one.", "Clear names make shared global state harmless: hidden changes still hinder tracing and tests."],
    "transfer": "Pick a previous project and draw its modules on paper, listing each responsibility and interface.",
    "recap": ["A module should have one coherent responsibility and a defined interface.", "Separate policy from I/O so business rules can run and be tested in isolation.", "Depend on stable interfaces rather than another module's private details.", "Next, error handling decides what each module should do when inputs or services fail."]
  },
  "construction-3": {
    "prerequisites": ["Modularity, interfaces", "Conditionals and returns"],
    "sections": [
      {"heading": "A crash message is not an error strategy", "explanation": "A student submits a score of 120 through a results form and sees a page saying only that something went wrong, while the lecturer cannot tell whether the score was invalid or the server failed. Error handling is the planned way a program detects, reports and recovers from failures. Without a plan, every module invents its own response, users retry blindly, and support staff guess. Good handling starts by classifying the failure: was the input wrong in a way the user can fix, or did an internal part fail in a way only operators can fix?", "checkpoint": "Why should an invalid score and a failed database connection produce different responses?"},
      {"heading": "Expected failures versus unexpected failures", "explanation": "An expected failure is a normal possibility the design anticipates, such as a score outside 0 to 100, a missing title, or a course that is already full. Handle it with a clear validation error that tells the caller what to correct. An unexpected failure is a defect or infrastructure problem, such as a database connection dropping or a bug in calculation. For those, return a generic service error to the user and preserve technical context in logs for operators.", "code": "def validate_score(score):\n    if not 0 <= score <= 100:\n        return False, 'Score must be between 0 and 100'\n    return True, ''\n\nprint(validate_score(120))", "output": "(False, 'Score must be between 0 and 100')"},
      {"heading": "Defensive programming at the boundaries", "explanation": "Defensive programming means checking assumptions where data enters your module, rather than trusting every caller. Validate type, range, required fields and permission at the boundary, which is the edge where outside data arrives. Inside the module, you can then rely on those checks instead of repeating them everywhere. Be careful not to over-defend: silently replacing invalid values with defaults can hide bugs and corrupt records, such as turning a missing score into zero."},
      {"heading": "Messages for users, context for operators", "explanation": "A user-facing message should say what happened, what to do next, and whether retrying helps, without exposing passwords, database details or stack traces. A stack trace is the list of function calls leading to an error, useful to developers but confusing and sometimes sensitive for users. Operators need the opposite: operation name, time, relevant identifiers and the technical cause, recorded in logs as the next lesson covers. Also decide what state the system is left in."}
    ],
    "workedExamples": [
      {"title": "Designing results for a task creation API", "prompt": "Design success and failure results for an API that creates a study task with a title and due date.", "reasoning": ["List expected failures first: empty title, missing due date, and a due date in the past if the rules forbid it.", "Give each expected failure a specific message and a field name so the client can highlight the problem.", "Reserve a generic service error for unexpected failures."], "solution": "Success: created with task id. Validation: invalid with field and message. Service failure: unavailable with reference code and retry suggestion.", "result": "Clients can fix their own input immediately, while operators still get technical detail in logs.", "whyItWorks": "The result design matches the failure type, so nobody has to guess whether retrying or correcting input will help."},
      {"title": "Spot and fix: swallowing every error", "prompt": "Code wraps enrolment in a broad try block and on any exception returns 'done' so the page never crashes. What is wrong?", "reasoning": ["Returning success after a failure lies to the student.", "Catching every exception the same way hides bugs and removes the context operators need.", "Catch specific expected failures with clear messages, and let unexpected failures produce a generic error plus a log entry."], "solution": "Handle course-full and invalid-input cases explicitly with honest messages. For other exceptions, log the technical context and return a service error with a reference code.", "result": "Students learn the true outcome, and developers can still find and fix the underlying cause.", "whyItWorks": "Error handling protects trust: a visible failure can be acted on."}
    ],
    "guided": [{"prompt": "Write a function create_task(title, due_day) that returns a success result for valid input and specific failure results for an empty title and a due_day outside 1 to 31. Show three calls and their results.", "hints": ["Decide the result shape first, such as a tuple of ok flag, message and task data.", "Check the title before the day, and return immediately on the first problem found.", "Include one valid call so success behaviour is tested."], "solution": "def create_task(title, due_day):\n    if not title.strip(): return False, 'Title is required'\n    if not 1 <= due_day <= 31: return False, 'Due day must be between 1 and 31'\n    return True, 'Task created'. Test empty title, day 40 and a valid task.", "explanation": "Specific validation messages let the caller correct input."}],
    "misconceptions": ["Showing full technical errors helps users: it confuses them and can leak system details.", "Catching all exceptions makes software robust: hiding failures can corrupt data and trust.", "Validation is only a frontend job: servers must validate requests that bypass the page."],
    "transfer": "Take an API or form from an earlier project and write a failure table: each failure, whether it is expected or unexpected, the user message, the operator log detail, and whether retrying helps.",
    "recap": ["Distinguish expected validation failures from unexpected internal failures.", "Return useful, honest messages to callers and keep technical context for operators.", "Validate defensively at boundaries without silently inventing replacement data.", "Next, logging records the context operators need without exposing secrets."]
  },
  "construction-4": {
    "prerequisites": ["Error handling and failure types", "Dictionaries and JSON basics"],
    "sections": [
      {"heading": "The failure nobody can reconstruct", "explanation": "During course registration, several students report that enrolment failed at about 9 in the morning, but the only record is a line saying error occurred. Nobody knows which requests failed, whether payments were taken, or how long the problem lasted. Logging is recording events as a system runs so people can diagnose behaviour later. A useful log answers what operation ran, when it ran, whether it succeeded, and which request it belonged to. Without that record, every incident becomes guesswork, students repeat submissions, and developers cannot tell a one-off mistake from a fault affecting a whole faculty.", "checkpoint": "What questions should a log entry answer after a failed enrolment?"},
      {"heading": "Structured events beat free-form sentences", "explanation": "A structured log entry stores named fields instead of one long sentence, so tools can search and filter reliably. Include time, operation, outcome and a correlation ID, which is a unique identifier attached to one request so all its entries can be linked together. Duration helps spot slow operations before they become failures. In the example, the entry records a failed enrolment with its request identifier and duration, but no password or unnecessary personal data.", "code": "import json\n\nentry = {\n    'time': '2026-01-15T09:02:11',\n    'operation': 'enrol',\n    'outcome': 'failed',\n    'request_id': 'req-1042',\n    'duration_ms': 830,\n}\nprint(json.dumps(entry, sort_keys=True))", "output": "{\"duration_ms\": 830, \"operation\": \"enrol\", \"outcome\": \"failed\", \"request_id\": \"req-1042\", \"time\": \"2026-01-15T09:02:11\"}"},
      {"heading": "Log enough, but never log secrets", "explanation": "Logs are copied, stored and read by more people than the live database, so treat them as sensitive. Never record credentials, tokens, full payment details or unnecessary personal data. A token is a secret value that proves identity or permission, and leaking one into a log can hand access to anyone who reads it. Prefer identifiers that help diagnosis, such as a request ID or a course code, over names and private details. Decide retention, meaning how long logs are kept, and who may read them."},
      {"heading": "Levels, outcomes and honest limits", "explanation": "Log levels label severity, commonly information for normal events, warning for suspicious but handled situations, and error for failures needing attention. Use them consistently, or operators will ignore a stream where everything claims to be an error. Record outcomes for important operations, including success, validation failure and service failure, so rates can be compared over time. Remember that logs support diagnosis, not proof of correctness: a success entry shows the code believed it succeeded, not that the business result was right."}
    ],
    "workedExamples": [
      {"title": "Designing a log schema for enrolment", "prompt": "Design log entries for three API outcomes: enrolment succeeds, input is invalid, and the database is unavailable.", "reasoning": ["Fix shared fields first: time, operation, outcome, request_id and duration_ms appear in every entry.", "Add a reason code for failures, such as invalid_course or database_unavailable, instead of free-form text alone.", "Check each entry for secrets and personal data."], "solution": "Success: outcome success with course code. Validation: outcome rejected with reason invalid_course. Service failure: outcome failed with reason database_unavailable and level error.", "result": "Operators can count and filter each outcome, and students are not exposed through the log.", "whyItWorks": "A consistent schema turns scattered events into evidence that can be searched during an incident."},
      {"title": "Spot and fix: the helpful log that leaks", "prompt": "A login handler logs the username, password and full request body to help debugging. What must change?", "reasoning": ["Passwords in logs can be read later by people who should never know them.", "The full request body may contain tokens or personal data beyond what diagnosis needs.", "Log the operation, outcome, request_id and a reason code such as invalid_credentials, without the secret values."], "solution": "Replace the entry with time, operation login, outcome rejected, reason invalid_credentials and request_id. Rotate any secret that was already logged if it may have been exposed.", "result": "Debugging stays possible, because patterns of failed logins are visible without storing the passwords themselves.", "whyItWorks": "Good logging records that an event happened and why."}
    ],
    "guided": [{"prompt": "Design a log schema for a shop stock API with entries for a successful stock update, a rejected negative quantity, and a failed database write. List fields and one example entry for each outcome.", "hints": ["Reuse the same field names in all three entries so filtering stays simple.", "Use reason codes for the two failures and keep product codes instead of customer details.", "State a retention period and who may read the logs."], "solution": "Fields: time, operation, outcome, request_id, duration_ms, product_code, reason. Success has outcome success and no reason. Negative quantity has outcome rejected and reason invalid_quantity. Database failure has outcome failed, reason database_unavailable and level error. Keep logs 30 days, operators only.", "explanation": "The schema supports diagnosis for each outcome while limiting sensitive data and access."}],
    "misconceptions": ["Logging everything is safest: excess data raises cost, hides signal and increases exposure if logs leak.", "Logs prove the system is correct: they show what the code reported, which tests and data checks must verify.", "Print statements are enough for production: unstructured prints lack consistent fields, levels and correlation IDs."],
    "transfer": "Choose three operations in an earlier project and write structured example entries for success, validation failure and service failure.",
    "recap": ["Record structured events with time, operation, outcome and a correlation ID.", "Never log credentials, tokens or unnecessary personal data.", "Use levels consistently and record important successes as well as failures.", "Next, version control records how the code itself changed over time."]
  },
  "construction-5": {
    "prerequisites": ["Basic command line use", "Files, folders and saving work"],
    "sections": [
      {"heading": "Which copy of the project is the real one?", "explanation": "A group project folder contains project_final, project_final2 and project_really_final, and nobody knows which version fixed the registration bug or whether merging two copies will lose work. Version control is a system that records changes to files over time so a team can inspect history, undo mistakes and combine work safely. Git is a widely used version control tool. Instead of copying folders, each meaningful change becomes a commit, which is a recorded snapshot with a message explaining why it was made.", "checkpoint": "Why is a commit history more reliable than folders named final and final2?"},
      {"heading": "Working tree, staging area and commits", "explanation": "Git separates three states. The working tree contains your current edits on disk. The staging area holds changes you have selected for the next commit. A commit stores the staged snapshot in history. This separation lets you edit three files but commit only the finished fix, leaving an experiment uncommitted. Use git status to identify changed files, git diff to show unstaged changes, and git diff --staged to show selected changes.", "code": "git status --short\ngit diff\ngit diff --staged", "output": "git status --short lists changed files, git diff shows unstaged edits, and git diff --staged shows edits selected for the next commit."},
      {"heading": "Small commits with honest messages", "explanation": "A good commit contains one logical change, such as fixing grade boundaries or adding a hostel fee test, and its message states the purpose in plain words. Small commits are easier to review, easier to undo, and easier to blame correctly when a bug appears. A giant commit mixing formatting, features and fixes forces reviewers to accept or reject everything together. Commit when the work reaches a coherent state, ideally with tests passing, rather than saving everything for the deadline."},
      {"heading": "Branches and combining work", "explanation": "A branch is a movable line of development that lets you work without disturbing the main version. Create a branch for a feature or fix, commit there, then merge it back after review. Merging combines changes from two branches; when both edited the same lines differently, Git reports a conflict that a person must resolve by choosing the intended behaviour. Conflicts are normal in team work, not a failure. They shrink when branches are short-lived and changes are small."}
    ],
    "workedExamples": [
      {"title": "Two commits in a test repository", "prompt": "In a local test repository, create a file, commit it, change one line, and inspect the difference between the two states.", "reasoning": ["Initialise the repository, create the file, stage it with git add, and commit with a message describing the first version.", "Edit one line, then run git diff to see the unstaged change before selecting it.", "Stage and commit the edit, then use git log --oneline to see both commits in history."], "solution": "git init, git add notes.txt, git commit -m 'Add project notes', edit the file, git diff, git add notes.txt, git commit -m 'Update project notes'.", "result": "History contains two snapshots, and the diff between them shows exactly the line that changed.", "whyItWorks": "Each commit captures one coherent state, so earlier versions remain recoverable and comparable."},
      {"title": "Spot and fix: committing everything blindly", "prompt": "A student runs git add . and commits, including a file with a database password and an unfinished experiment. What went wrong?", "reasoning": ["Staging everything skips the inspection step that git status and git diff are meant to provide.", "A committed secret stays in history even if the file is deleted in a later commit.", "The unfinished experiment pollutes the commit, making review and rollback harder for the team."], "solution": "Check git status, stage only intended files by name, review git diff --staged, keep secrets in environment configuration outside the repository, and rotate any password that was committed.", "result": "Commits contain only deliberate changes, and secrets never enter shared history.", "whyItWorks": "The staging area exists precisely so selection is a conscious decision."}
    ],
    "guided": [{"prompt": "In a local test repository, make two commits: first add a small Python function, then fix or improve it. Record the commands you used, the output of git log --oneline, and one diff you inspected.", "hints": ["Run git status before each commit so you know exactly which files changed.", "Use git diff before staging and git diff --staged after staging to compare the two views.", "Write commit messages that state purpose, such as 'Add fare calculation' rather than 'stuff'."], "solution": "Example sequence: git init, create fare.py, git add fare.py, git commit -m 'Add fare calculation', edit the fare rule, git diff, git add fare.py, git commit -m 'Correct student fare'. git log --oneline then lists both commits, newest first.", "explanation": "The exercise proves the working tree, staging and commit cycle, and leaves a history another person can follow."}],
    "misconceptions": ["Git is only a backup tool: it also supports review, branching, history inspection and safe collaboration.", "Deleting a secret file removes it from Git: earlier commits still contain it, so the secret must be rotated.", "Committing often means committing anything: frequent small commits still need coherent content and clear messages."],
    "transfer": "Take an earlier project that is not under version control.",
    "recap": ["Git records snapshots and relationships between commits, replacing copied folders.", "The working tree holds edits, staging selects changes, and commits store snapshots.", "Inspect diffs before committing and never commit secrets.", "Next, code reviews examine proposed changes before they join the main version."]
  },
  "construction-6": {
    "prerequisites": ["Version control, branches and diffs", "Error handling and modularity"],
    "sections": [
      {"heading": "The bug one pair of eyes walked past", "explanation": "A developer adds course enrolment that checks remaining seats, then inserts the student. It works in testing alone, but during registration rush two students can both pass the capacity check before either insert happens, overbooking the course. Code review is the practice of having another person examine a proposed change before it is merged. A fresh reader asks questions the author stopped asking: what happens under concurrency, meaning several requests at once, what invalid input arrives, and what test proves the fix?", "checkpoint": "Why can code that passes solo testing still fail during registration rush?"},
      {"heading": "What a review actually evaluates", "explanation": "A review evaluates correctness, security, tests and maintainability, not personal taste. Correctness asks whether the change does what the requirement says, including edge cases such as full courses and duplicate enrolment. Security asks who may call this, what data is exposed, and whether input is validated. Tests ask what evidence shows the behaviour works and stays working. Maintainability asks whether the next person can understand and change this safely, using the standards and modularity from earlier lessons.", "code": "def seats_available(enrolled, capacity):\n    return enrolled < capacity\n\nprint(seats_available(49, 50))\nprint(seats_available(50, 50))", "output": "True\nFalse"},
      {"heading": "Specific feedback, tied to evidence", "explanation": "Useful feedback points at a line, states the risk, and ties it to a requirement or an observed failure. Saying the code feels messy helps nobody; saying the capacity check and insert are separate steps, so concurrent requests can overbook, gives the author something testable to fix. Suggest a direction when you have one, such as performing both steps inside a transaction, which is a group of database operations that succeed or fail together. Ask questions when intent is unclear instead of assuming."},
      {"heading": "Mandatory changes versus preferences", "explanation": "Distinguish mandatory changes from preferences. Mandatory items block merging: a correctness bug, a security hole, a missing test for risky behaviour, or a broken requirement. Preferences are suggestions about naming or structure where several options are acceptable, and the author may decline with a reason. Labelling this clearly prevents review from becoming a contest of taste and keeps urgent fixes moving. Authors help reviewers by keeping changes small, describing the problem and solution, and listing test evidence and known risks."}
    ],
    "workedExamples": [
      {"title": "Reviewing a registration function", "prompt": "Write a review of a synthetic registration function that checks capacity, inserts the student, sends no confirmation, and logs the student's password. Give at least three actionable findings.", "reasoning": ["First check correctness under concurrency: separate check and insert steps can overbook when requests overlap.", "Then check security and logging: recording a password exposes a secret to anyone who can read logs.", "Finally check evidence and user outcome: no test for the full-course case and no confirmation message for the student."], "solution": "Mandatory: make check and insert atomic inside a transaction. Mandatory: remove the password from logs. Mandatory: add a test where capacity is reached. Preference: rename the function to enrol_student for clarity.", "result": "The author receives three blocking fixes with reasons.", "whyItWorks": "Each finding names a risk and a remedy."},
      {"title": "Spot and fix: approval without examination", "prompt": "A reviewer approves a 900-line change in two minutes with the comment looks fine. The change later breaks grade calculation. What failed?", "reasoning": ["The change was too large to examine carefully in that time.", "No test evidence or risk description was requested.", "The fix is process, not blame: split large changes, require a description with test results, and review risky logic line by line."], "solution": "Ask the author to split the change into reviewable pieces, state the problem and test evidence, and hold approval until grade boundary tests are shown.", "result": "Review becomes a genuine check on correctness instead of a rubber stamp.", "whyItWorks": "Small, described changes make careful reading possible, which is the whole point of review."}
    ],
    "guided": [{"prompt": "Write a review of this idea in code form: a hostel allocation function assigns the first free bed, does not check whether the student already has a bed, and returns success even when no bed is free. Give three findings, labelled mandatory or preference.", "hints": ["Check duplicate allocation: what happens when the same student applies twice?", "Check the failure path: returning success with no bed repeats the dishonest error pattern from lesson 3.", "Consider a test for the last-bed case and a clearer function name as separate categories."], "solution": "Mandatory: reject or return the existing allocation when the student already has a bed. Mandatory: return an honest failure result when no bed is free. Mandatory: add tests for duplicate application and full hostel. Preference: rename assign to allocate_bed.", "explanation": "The findings cover correctness, honest errors and evidence, with taste kept clearly separate from blocking issues."}],
    "misconceptions": ["Review is mainly about formatting: formatters handle layout, review judges correctness and security.", "Senior approval means code is safe: approval without examination is not evidence.", "Criticising code criticises the author: review targets the change, not the person."],
    "transfer": "Ask a classmate to review one of your earlier projects, or review theirs, using four headings: correctness, security, tests and maintainability.",
    "recap": ["Review evaluates correctness, security, tests and maintainability before merging.", "Give specific feedback tied to a requirement or an observed failure.", "Separate mandatory changes from preferences so taste does not block fixes.", "Next, build tools automate the checks that reviewers should not repeat by hand."]
  },
  "construction-7": {
    "prerequisites": ["Version control and commits", "Running commands in a terminal"],
    "sections": [
      {"heading": "It works on my laptop is not a release", "explanation": "A student demo runs perfectly on the developer's laptop, then fails on the department server because a library version differs, a file was never committed, and a setting existed only in a local file. Build tools are programs that transform source code into a deployable artifact, meaning the packaged output that actually runs, while resolving dependencies and running checks. A dependency is external code your project relies on. A repeatable build removes the mystery: the same commands, run in a clean environment, produce the same artifact every time, whether the machine belongs to a teammate or a server.", "checkpoint": "Why can code that runs on one laptop fail on a server?"},
      {"heading": "Install, check, test, build, in that order", "explanation": "A typical pipeline for a JavaScript web app installs exact dependency versions, checks types, runs tests, then builds the artifact. Continuous integration, shortened to CI, is an automated service that runs these steps whenever code is proposed or merged. The commands below are generic examples: npm ci installs from the lockfile, which records exact resolved versions; a typecheck script verifies types; the test script runs the test suite; and the build script produces deployable files.", "code": "npm ci\nnpm run typecheck\nnpm test\nnpm run build", "output": "Dependencies install from the lockfile, types and tests are checked, and the build produces the deployable artifact only if earlier steps pass."},
      {"heading": "Reproducibility and locked versions", "explanation": "Reproducible means the same source and configuration produce the same result on different machines and different days. Locked versions support this: the lockfile pins each dependency to an exact version, so a teammate does not silently receive a newer library with changed behaviour. Commit the lockfile with the code and review its changes like code changes, because a lockfile diff can introduce new external code. Record the runtime version the project expects as well."},
      {"heading": "Configuration belongs to the environment", "explanation": "Environment-specific configuration means values that differ between development, testing and production, such as database addresses and secret keys, are supplied by the environment rather than hard-coded in source. The same artifact can then run in staging and production with different settings, which proves the exact package being deployed was the one tested. Secrets stay out of the repository, as the version control lesson required, and are injected at run time."}
    ],
    "workedExamples": [
      {"title": "A reproducible build plan for a small web app", "prompt": "Write a build plan for a small campus noticeboard web app, with commands and expected artifacts.", "reasoning": ["Start from a clean checkout of the committed code.", "Install with npm ci from the lockfile, then run typecheck and tests as gates before building.", "Name the expected artifact, such as the build output folder, and state that deployment uses only that artifact with environment-supplied settings."], "solution": "Checkout, npm ci, npm run typecheck, npm test, npm run build. Expected artifact: the generated build folder. Configuration such as the database address comes from environment variables, never from committed files.", "result": "Any teammate or CI server following the plan produces the same tested artifact.", "whyItWorks": "Each step is automated and ordered, so success means something specific instead of depending on one laptop."},
      {"title": "Spot and fix: the manual release ritual", "prompt": "Releasing involves copying files by hand, editing a settings file on the server, and hoping tests were run. What should change first?", "reasoning": ["Manual copying can miss files or include local experiments.", "Editing settings on the server means production differs from what was tested.", "Automate install, checks, tests and build in CI, deploy the resulting artifact, and supply settings through the environment."], "solution": "Replace the ritual with a CI pipeline running npm ci, typecheck, tests and build, then deploy the built artifact with environment configuration.", "result": "Releases become repeatable, and a failed check stops a broken artifact before students see it.", "whyItWorks": "Automation removes memory and mood from the release process."}
    ],
    "guided": [{"prompt": "Write a reproducible build plan for a project you know: list the commands in order, the expected artifact, the locked files you would commit, and two settings supplied by the environment.", "hints": ["Begin with a clean checkout and an install step that respects the lockfile.", "Place type checking and tests before the build step.", "Choose settings that genuinely differ between your laptop and a server."], "solution": "Example: checkout, npm ci, npm run typecheck, npm test, npm run build, producing a build folder. Commit the lockfile with package.json. Environment supplies DATABASE_URL and a session secret by name, with values set outside the repository.", "explanation": "The plan separates source, locked dependencies, artifact and configuration, which is what makes the build reproducible."}],
    "misconceptions": ["CI is only for large companies: even a student team benefits when checks run the same way for everyone.", "Deleting the lockfile fixes install problems: it removes version pinning and can make builds differ between machines.", "Building successfully means the app is correct: a build proves packaging worked, while tests and review judge behaviour."],
    "transfer": "Take an earlier project and write its build plan as a checklist a classmate could follow on a clean machine.",
    "recap": ["Build tools turn source into a deployable artifact and run checks on the way.", "Install from locked versions, then typecheck, test and build in order.", "Keep environment-specific configuration and secrets outside the committed code.", "Next, refactoring improves internal structure while keeping behaviour unchanged."]
  },
  "construction-8": {
    "prerequisites": ["Modularity and clear interfaces", "Basic tests or manual test cases"],
    "sections": [
      {"heading": "Afraid to touch the grade code", "explanation": "Every lecturer request about grades takes a week because the threshold logic is copied into four places, and changing one copy while missing another would give students different grades on different pages. Refactoring is changing the internal structure of code while preserving observable behaviour, meaning what users and callers can see stays the same. It is not adding features and not fixing bugs, although it prepares the ground for both. Done well, refactoring turns feared code into code a team can change confidently, which is exactly what the copied grade logic needs before the next policy change arrives.", "checkpoint": "What must stay the same during refactoring, and what is allowed to change?"},
      {"heading": "Tests first, then small steps", "explanation": "Establish tests before refactoring, because they are the evidence that behaviour survived. If no tests exist, write characterisation tests, which record current behaviour for representative inputs, including boundaries. Then make one small change at a time and verify after each step, so a failure points at the last small edit instead of a day of work. Under this example policy only, 70 and above is A, 60 to 69 is B, 50 to 59 is C, 45 to 49 is D, and below 45 is F.", "code": "def grade_for(score):\n    thresholds = [(70, 'A'), (60, 'B'), (50, 'C'), (45, 'D')]\n    for minimum, grade in thresholds:\n        if score >= minimum:\n            return grade\n    return 'F'\n\nprint([grade_for(s) for s in (85, 70, 59, 45, 20)])", "output": "['A', 'A', 'C', 'D', 'F']"},
      {"heading": "Common moves: extract, rename, deduplicate", "explanation": "Extracting a function means moving a coherent block of code into a named function, as with the grade thresholds. Renaming replaces a misleading name with an accurate one, using the standards from lesson 1. Deduplication removes repeated logic so a rule lives in exactly one place, which prevents copies drifting apart. Other moves include splitting a long function by responsibility and replacing a chain of conditions with a lookup table when the mapping is genuinely data."},
      {"heading": "Refactoring is not rewriting", "explanation": "A rewrite discards working code and starts again, losing years of small fixes for edge cases nobody remembers. Refactoring keeps behaviour and improves structure in verified steps, so the system keeps working throughout. Keep refactoring commits separate from feature commits, because reviewers can then check that behaviour truly did not change. If you discover a bug while refactoring, note it and fix it in its own change with its own test, rather than mixing it silently into structural work."}
    ],
    "workedExamples": [
      {"title": "Deduplicating validation before and after", "prompt": "Score validation between 0 and 100 is copied in three forms. Refactor it and show before and after tests.", "reasoning": ["Record current behaviour first: minus 1 invalid, 0 valid, 100 valid, 101 invalid.", "Extract one validate_score function and replace each copy with a call to it.", "Run the same four cases after each replacement and confirm identical results."], "solution": "def validate_score(score):\n    return 0 <= score <= 100. Before and after: validate_score(-1) False, 0 True, 100 True, 101 False.", "result": "One definition of valid score now serves all three forms.", "whyItWorks": "Tests captured behaviour before the move, so deduplication could not quietly change the rule."},
      {"title": "Spot and fix: the heroic weekend rewrite", "prompt": "A student rewrites the whole registration module over a weekend, changing structure and adding features together, with no tests. It now fails in new ways. What went wrong?", "reasoning": ["Structure and behaviour changed at once, so nobody can tell which edit caused each new failure.", "Without tests first, there is no record of the old behaviour to compare against, including edge cases.", "The remedy is to return to the working version and refactor in small verified steps."], "solution": "Restore the last working commit, add characterisation tests for registration cases, then extract and rename step by step, verifying after each step.", "result": "Improvement proceeds with evidence, and the system stays usable throughout.", "whyItWorks": "Small steps localise failure, while a rewrite bets everything on memory and optimism."}
    ],
    "guided": [{"prompt": "Refactor a duplicated validation routine from your own work, or write one duplicated twice and then deduplicate it. Show the before and after code plus at least four test cases with identical results.", "hints": ["Pick boundary values deliberately, such as the smallest and largest valid inputs and one step beyond each.", "Extract the shared rule into one named function and replace copies one at a time.", "Keep the refactor free of new features, even if you spot an improvement you want."], "solution": "Example: two copies checking 1 <= units <= 24 become def valid_units(units): return 1 <= units <= 24. Tests before and after: 0 False, 1 True, 24 True, 25 False.", "explanation": "Identical boundary results prove behaviour survived while the rule now lives in one place."}],
    "misconceptions": ["Refactoring means improving anything, including features: it specifically preserves observable behaviour.", "Tests slow refactoring down: without them, every structural change is a gamble on memory.", "Cleaner-looking code is automatically better: the test is whether the next change becomes safer and clearer."],
    "transfer": "Choose a duplicated or feared piece of code in an earlier project.",
    "recap": ["Refactoring changes internal structure while preserving observable behaviour.", "Establish tests first, make small changes and verify after each step.", "Extract, rename and deduplicate to remove specific pain, not to chase fashion.", "Next, unit testing gives the fast evidence that refactoring and features rely on."]
  },
  "construction-9": {
    "prerequisites": ["Refactoring with behaviour preserved", "Functions and assertions"],
    "sections": [
      {"heading": "The boundary nobody tested", "explanation": "A grade function works for obvious scores like 85 and 20, so it ships. Then a student with exactly 50 receives the wrong grade because a threshold comparison used greater-than instead of greater-than-or-equal. Unit testing means testing a small unit of behaviour, usually one function, with controlled inputs and expected outputs. It catches boundary mistakes cheaply, documents how the code is meant to behave, and gives refactoring its safety net. Manual clicking through pages rarely revisits the exact boundary values where defects love to hide, and it cannot be repeated identically after every change.", "checkpoint": "Why are boundary values such as exactly 50 more revealing than obvious values?"},
      {"heading": "Test public behaviour with controlled inputs", "explanation": "Test through the public interface, meaning the function callers actually use, rather than private internals that may change during refactoring. Give controlled inputs and assert the expected result. An assertion is a statement that fails loudly when reality differs from expectation. Under this example policy only, 70 and above is A, 60 to 69 is B, 50 to 59 is C, 45 to 49 is D, and below 45 is F.", "code": "def grade(score):\n    if score >= 70:\n        return 'A'\n    if score >= 60:\n        return 'B'\n    if score >= 50:\n        return 'C'\n    if score >= 45:\n        return 'D'\n    return 'F'\n\nassert grade(50) == 'C'\nassert grade(49) == 'D'\nassert grade(70) == 'A'\nprint('all grade tests passed')", "output": "all grade tests passed"},
      {"heading": "Boundaries, failures and determinism", "explanation": "Include boundaries and failures, not only happy paths. For each threshold, test the value itself and one step below. For invalid input, test that the agreed error behaviour happens, such as a validation result for a score of 101, following the contract from lesson 3. Keep tests deterministic, meaning they give the same result every run: avoid depending on the current time, random values without a fixed seed, network services or test execution order."},
      {"heading": "Do not mock the thing you are testing", "explanation": "A mock is a fake replacement for a collaborator, such as a payment service, used so a test stays fast and controlled. Mocking collaborators can be legitimate, but do not mock the function under test: replacing grade with a fake that returns C proves only that the fake works. Test the real logic with real inputs. Prefer designing modules so policy is separate from I/O, as in lesson 2, because then most tests need no mocks at all."}
    ],
    "workedExamples": [
      {"title": "Six tests around a grade policy", "prompt": "Write six tests around the example grade policy from this lesson, plus a test for an invalid score handled by validation.", "reasoning": ["Choose one value inside each band and the exact threshold values where comparisons could be wrong.", "Add one step below a threshold to prove the boundary sits in the right place.", "For invalid input, assert the validation contract instead of expecting a grade."], "solution": "assert grade(85) == 'A'; grade(70) == 'A'; grade(60) == 'B'; grade(50) == 'C'; grade(45) == 'D'; grade(44) == 'F'. Validation: validate_score(101) is False.", "result": "Every band and the invalid case are pinned.", "whyItWorks": "The tests encode the stated example policy, turning an argument about grades into a checkable fact."},
      {"title": "Spot and fix: the test that tests nothing", "prompt": "A test replaces calculate_fare with a mock returning 150, then asserts the result is 150. It always passes, even when the real fare rule is broken. Fix it.", "reasoning": ["The mock replaced the function under test, so the real fare logic never ran.", "The assertion only confirms the fake returns what it was told to return.", "Remove the mock, call the real function with known inputs, and assert results calculated by hand from the fare rule."], "solution": "assert calculate_fare(3, True) == 150 and assert calculate_fare(8, False) == 500, using the real function from lesson 2.", "result": "Breaking the fare rule now breaks the test.", "whyItWorks": "Tests must exercise real behaviour; fakes belong around collaborators, not around the subject."}
    ],
    "guided": [{"prompt": "Choose a small rule from your work, state its policy in one sentence, and write at least five unit tests including two boundaries and one invalid input. Run them and record the result.", "hints": ["Calculate expected values by hand from the stated policy before running anything.", "Include the exact threshold and one step below it.", "For invalid input, assert the error behaviour your interface promises, not a guessed grade or price."], "solution": "Example policy: hostel fee is 45000 per bed, maximum 4 beds. Tests assert fee(1) 45000, fee(4) 180000, fee(0) invalid, fee(5) invalid, and fee(2) 90000, all passing against the real function.", "explanation": "Stating the policy first makes expectations independent of the code."}],
    "misconceptions": ["High coverage means the code is correct: coverage shows lines ran, not that expectations were meaningful.", "Tests are only for after coding: writing expectations first clarifies the policy before implementation hardens.", "A failing test is a nuisance to delete: it is evidence that behaviour changed, deliberately or by accident."],
    "transfer": "Add unit tests to an earlier project covering one rule's boundaries and failures.",
    "recap": ["Test public behaviour with controlled inputs and hand-calculated expectations.", "Include boundaries and failures, and keep every test deterministic.", "Never mock the function under test; fake collaborators only when needed.", "Next, dependency management weighs the external code your tests and builds rely on."]
  },
  "construction-10": {
    "prerequisites": ["Build tools and lockfiles", "Unit testing basics"],
    "sections": [
      {"heading": "The tiny package that owned the project", "explanation": "A team installs a small package to format dates. Months later the package is abandoned, a security flaw is announced, and upgrading breaks three pages because the project now depends on its exact behaviour everywhere. Dependency management is choosing, pinning, updating and sometimes removing external code your project relies on. Every dependency brings maintenance and supply-chain risk, meaning risk from code and publishers outside your control. The question is never only does it work today, but who maintains it, how it will be updated, and what happens to your users when it fails or changes.", "checkpoint": "What risks does a dependency bring beyond whether it works today?"},
      {"heading": "Check the platform before adding a package", "explanation": "Before adding a package, check whether the language or platform already provides the capability. Modern JavaScript includes internationalisation APIs, built-in tools for locale-aware formatting of dates, numbers and currency. A date formatting package may be unnecessary when those APIs meet the need, as the example shows by formatting a fixed date without any install. Native features still need testing across the environments you support, and they may lack a specific format you require. The comparison should be honest: record what the native option cannot do, rather than installing from habit or refusing packages from pride.", "code": "const day = new Date(Date.UTC(2026, 0, 15));\nconst text = new Intl.DateTimeFormat('en-GB', {\n  day: '2-digit', month: 'short', year: 'numeric', timeZone: 'UTC'\n}).format(day);\nconsole.log(text);", "output": "15 Jan 2026"},
      {"heading": "Evaluate need, health, licence and risk", "explanation": "Evaluate need first: what problem does this solve, and how much code would you write and maintain without it? Then check supported versions and maintenance health, such as recent releases and responsiveness to issues. Check the licence, which is the legal permission governing use, because some licences impose obligations your project cannot accept. Check known vulnerabilities, which are published security flaws, and how quickly fixes arrive."},
      {"heading": "Pin, review and update deliberately", "explanation": "Pin exact versions through the lockfile from lesson 7, and review lockfile changes in code review, because they can introduce new external code even when your source barely changed. Adopt an update strategy: apply security fixes promptly, take routine updates in small batches, and run tests after each batch so failures are attributable. Avoid updating everything the night before a deadline. Record a version policy stating which ranges are acceptable and who approves major upgrades, since major versions may break interfaces. Removing unused dependencies also cuts risk and install time."}
    ],
    "workedExamples": [
      {"title": "Native API versus a date package", "prompt": "Compare a native date formatting API with installing a package for showing registration deadlines, and record a version policy.", "reasoning": ["List the actual formats needed, such as 15 Jan 2026, and test whether the native API produces them in supported browsers.", "Check the package's maintenance, licence, size and transitive dependencies against the small benefit it adds.", "Decide and write the policy: prefer native formatting."], "solution": "Use Intl.DateTimeFormat for deadline display, covered by tests for the required formats. Version policy: no new dependency without a recorded need, licence check and lockfile review.", "result": "The project avoids an install, an update stream and supply-chain exposure for a solved problem.", "whyItWorks": "The decision rests on tested need rather than habit."},
      {"title": "Spot and fix: updating everything at once", "prompt": "Before a demo, a student updates every dependency to the latest version in one commit. The app breaks and nobody knows which update caused it. Fix the approach.", "reasoning": ["Changing many variables at once destroys attribution, the ability to tell which change caused a failure.", "Major version updates may break interfaces, so they deserve individual review and test runs.", "Roll back to the locked versions, then update in small batches, running tests after each batch."], "solution": "Restore the previous lockfile, confirm tests pass, then apply security fixes first and routine updates in small groups, committing each verified batch separately.", "result": "Each update is proven safe or identified as the breaker.", "whyItWorks": "Small verified steps apply the same discipline as refactoring."}
    ],
    "guided": [{"prompt": "Compare a native API with a package for one task in your project, such as formatting currency, generating IDs or validating email shape. Record trade-offs and a version policy.", "hints": ["State the exact requirement first, including formats or cases that must work.", "Check licence, maintenance, known vulnerabilities and transitive dependencies for the package option.", "Write who may approve a major upgrade and how security fixes will be handled."], "solution": "Example: native Intl.NumberFormat formats naira amounts for receipts, so no currency package is installed. Policy: pin versions in the lockfile, review lockfile diffs, apply security updates within a week, batch routine updates monthly with tests.", "explanation": "A recorded comparison prevents both needless installs and needless reinvention."}],
    "misconceptions": ["Popular packages are automatically safe: popularity does not remove licence, maintenance or vulnerability risk.", "Never use dependencies: well-chosen libraries save time and bring tested solutions to hard problems.", "Updating is always good immediately: untested bulk updates can break a working system before a deadline."],
    "transfer": "Audit the dependencies of an earlier project.",
    "recap": ["Each dependency brings maintenance and supply-chain risk, not just features.", "Check native platform APIs before installing a package for a solved problem.", "Evaluate need, supported versions, licence, vulnerabilities and update strategy.", "Next, maintainability brings these habits together over a system's whole life."]
  },
  "construction-11": {
    "prerequisites": ["Modularity, tests and refactoring", "Logging and error handling"],
    "sections": [
      {"heading": "Software is read and changed more than written", "explanation": "A campus shop stock system built for one semester is still running two years later, but every small change, a new product type, a different receipt, a corrected price rule, takes days because nobody dares touch it. Maintainability is how much effort and risk it takes to understand and change a system. Most software cost arrives after the first release, in fixes, adaptations and new requirements. Code that only its author understands is a liability, because authors graduate, change jobs or simply forget. Building for the next reader is therefore an engineering requirement, not politeness.", "checkpoint": "Why does most software cost arrive after the first release?"},
      {"heading": "Boundaries, tests and examples reduce uncertainty", "explanation": "Clear boundaries mean each module has one responsibility and a stable interface, so a change stays local. Tests state expected behaviour and warn when a change breaks a promise. Documentation explains why decisions were made, which code alone rarely shows, and worked examples show correct usage faster than abstract description. A business-rule module with examples and tests can be updated independently of page layout, as below: the discount rule changes without touching receipts or screens, and its tests prove the new rule. Useful error reporting completes the picture by showing where reality diverged from expectation.", "code": "def discount_rate(total_spent):\n    if total_spent >= 100000:\n        return 0.10\n    if total_spent >= 50000:\n        return 0.05\n    return 0.0\n\nprint(discount_rate(75000))", "output": "0.05"},
      {"heading": "Measure maintainability by change, not opinion", "explanation": "Judge maintainability by attempting representative changes and timing them honestly. How long to add a new grade band under a stated example policy, change a fee, or find where a wrong receipt total came from? Count how many files a typical change touches and how often a fix creates a second bug. These observations beat arguing about elegance. Technical debt is shortcut cost that makes future change slower; record and repay it deliberately.", "checkpoint": "How could you measure maintainability instead of arguing about elegance?"},
      {"heading": "Habits that keep a system changeable", "explanation": "Keep standards enforced, modules cohesive, errors honest, logs structured, dependencies reviewed and reviews genuine, because maintainability is the sum of earlier lessons applied consistently. Delete dead code instead of commenting it out, since readers must still reason about it. Name things after the domain, such as enrolment and hostel bed, so new members map code to reality quickly. Record important decisions briefly where future maintainers will find them, including options rejected and why."}
    ],
    "workedExamples": [
      {"title": "Three changes that cut future cost", "prompt": "Choose a previous project and identify three changes that would reduce future maintenance cost, with reasons.", "reasoning": ["Find where change currently hurts: duplicated rules, missing tests, or unclear boundaries are typical suspects.", "Pick changes that localise future edits, such as extracting a pricing rule into one tested module.", "Estimate benefit by naming a likely future change each improvement makes safer or faster."], "solution": "Extract price rules into one module with boundary tests, replace silent failures with honest error results and structured logs, and document setup plus two key decisions in the project readme.", "result": "A price change, a failure investigation and a new teammate's first day all become measurably easier.", "whyItWorks": "Each change targets a specific future cost rather than pursuing cleanliness in the abstract."},
      {"title": "Spot and fix: the comment that lies", "prompt": "Code carries a comment saying fees are capped at 20000, but the cap was removed last semester and the comment stayed. A new developer re-adds the cap. What failed?", "reasoning": ["The comment described an old decision, and readers trusted it over the code's actual behaviour.", "No test pinned the current rule, so the re-added cap passed unnoticed until students were undercharged.", "Update or delete stale comments during the change that invalidates them."], "solution": "Remove the stale comment, add a test asserting fees above 20000 are charged in full under current policy, and note the decision in the project documentation.", "result": "Future readers see one consistent story across code.", "whyItWorks": "Maintainability depends on trustworthy signals; a lying comment is worse than none at all."}
    ],
    "guided": [{"prompt": "Pick a previous project and perform one maintainability improvement: extract a rule, add boundary tests, fix stale documentation, or delete dead code. Show before and after, and state which future change is now easier.", "hints": ["Choose the improvement tied to a change you genuinely expect.", "Capture current behaviour with tests before restructuring anything.", "Write one sentence in the project documentation explaining the decision you made."], "solution": "Example: receipt code duplicated a 5 percent discount above 50000 in two places. Extracted discount_rate with tests at 49999, 50000 and 100000, both callers updated, results identical. Changing discount bands is now a one-module edit.", "explanation": "The improvement is justified by a named future change and proven safe by tests."}],
    "misconceptions": ["Maintainability means writing clever, compact code: clarity for the next reader beats brevity that needs decoding.", "Documentation can wait until the end: decisions are forgotten quickly, and stale or missing notes mislead maintainers.", "Only large systems need maintainability: small projects grow, change owners and outlive their first semester."],
    "transfer": "Audit an earlier project as if you inherited it from a stranger.",
    "recap": ["Maintainability is the effort and risk of understanding and changing a system.", "Clear boundaries, tests, documentation and honest errors reduce change uncertainty.", "Measure it through representative changes, and repay technical debt deliberately.", "Next, collaborative workflows organise how a team makes these changes together."]
  },
  "construction-12": {
    "prerequisites": ["Version control and branches", "Code reviews and build checks"],
    "sections": [
      {"heading": "Five people, one deadline, no shared plan", "explanation": "A final-year team splits a hostel management system by shouting tasks in a group chat. Two members build the same allocation screen, one overwrites the other's fix, and the night before the demo nobody knows which branch holds the working version. Collaborative workflows are the agreed ways a team scopes work, divides it, reviews it and releases it. Talent does not rescue a missing workflow, because coordination failures waste the talent. Agreeing the workflow early, while stakes are low, is cheaper than inventing it during a deadline emergency with tired people.", "checkpoint": "What coordination failures appear when a team has no agreed workflow?"},
      {"heading": "Issues, branches and ownership", "explanation": "An issue is a tracked unit of work describing a problem or feature, its scope and how completion will be judged. Agree on issue scope before coding, so two people do not solve overlapping halves. Branch ownership means one person or pair is responsible for a branch at a time, named after its issue, and others do not push surprise edits to it. Keep changes small enough to review in one sitting.", "code": "git switch -c fix-hostel-allocation\ngit status --short\ngit diff --staged", "output": "A new branch is created for the issue, changed files are listed, and staged edits are shown for inspection before committing."},
      {"heading": "Pull requests and release gates", "explanation": "A pull request, often shortened to PR, proposes merging a branch and carries the discussion, review and automated checks for that change. A good PR states the problem, the solution, test evidence and known risks, so a reviewer can judge without interviewing the author. Review requirements define who must approve and what checks must pass. Release gates are conditions that must hold before deployment, such as CI passing, review approval and no unresolved mandatory findings."},
      {"heading": "Conflicts, communication and credit", "explanation": "Merge conflicts happen when branches edit the same lines; resolve them based on intended behaviour, not by blindly keeping your side or theirs, and run tests on the combined result. Communicate early when scope grows, a dependency blocks you, or a deadline slips, because surprises are what destroy team plans. Write clear commit messages so history explains itself to future members. Credit contributors accurately in documentation and presentations."}
    ],
    "workedExamples": [
      {"title": "A pull request that reviewers can judge", "prompt": "Prepare a PR description for fixing duplicate hostel bed allocation, with problem, solution, test evidence and known risks.", "reasoning": ["State the problem with impact: a student applying twice received two beds.", "Describe the solution briefly: check existing allocation before assigning.", "Attach evidence and risks: new tests for duplicate application and full hostel pass."], "solution": "Problem: duplicate applications created two allocations. Solution: return the existing allocation when one is present. Tests: duplicate and full-hostel cases added and passing, full suite green. Risk: old duplicate records need a one-time cleanup.", "result": "A reviewer can approve or challenge the change from the description and diff alone.", "whyItWorks": "The PR carries its own justification and evidence."},
      {"title": "Spot and fix: merging by overwriting", "prompt": "Two branches change the fare rule differently. A student resolves the conflict by keeping only their version, without checking the other intent or running tests. The student discount disappears. What went wrong?", "reasoning": ["The conflict signalled two intentions, and discarding one side silently deleted a deliberate feature.", "No tests ran on the combined result, so the missing discount reached users unnoticed.", "Resolve by understanding both intents, combining them deliberately, and verifying with the fare tests."], "solution": "Read both versions, keep the new fare bands and the student discount together, run calculate_fare tests for student and non-student cases, and note the resolution in the PR.", "result": "Both intentions survive, and test evidence proves the merged behaviour.", "whyItWorks": "Conflicts are design questions in disguise; answering them by intended behaviour preserves everyone's work."}
    ],
    "guided": [{"prompt": "Prepare a PR description for an earlier project change, real or invented, covering problem, solution, test evidence and known risks. Then request private peer feedback using the review headings from lesson 6.", "hints": ["Keep the change small enough that the description fits on one screen.", "Name the exact tests you ran and their results.", "Ask your reviewer specifically about correctness, security, tests and maintainability."], "solution": "Example PR: Problem, grade page showed F for exactly 45 under the example policy. Solution, corrected the threshold comparison. Tests, boundary tests at 44, 45 and 50 pass. Risk, previously issued results need checking. Peer feedback requested privately with the four review headings.", "explanation": "The description makes the change judgeable, and structured feedback turns a classmate into a real reviewer."}],
    "misconceptions": ["Workflow slows teams down: agreed scope and gates prevent rework, overwrites and deadline chaos.", "The strongest coder should merge everything alone: concentrated merging creates bottlenecks and unreviewed risk.", "Conflicts mean someone failed: they are a normal signal that two intentions need deliberate combining."],
    "transfer": "Run a mini team workflow on a small project with one or two classmates: write issues, assign branch ownership, open PRs with evidence, review against the four headings, and merge only through your agreed release gates.",
    "recap": ["Agree issue scope, branch ownership, review requirements and release gates early.", "Use small changes, clear commit messages and PRs carrying test evidence and risks.", "Resolve conflicts by intended behaviour and verify the combined result.", "This closes Software Construction: you can now build, review, test and ship code as a team."]
  },
  "cybersecurity-1": {
    "prerequisites": ["Basic web requests and responses", "What a database table stores"],
    "sections": [
      {
        "heading": "Start with what can be harmed",
        "explanation": "A student opens a learning platform and sees another student's private progress, including failed attempts. Nothing was stolen from a bank, yet trust is damaged and the record could affect how lecturers judge that student. Security begins by naming assets, meaning things worth protecting: accounts, progress records, submitted work, passwords, and the service itself. For each asset ask who may see it, who may change it, and what happens if it is unavailable during revision week. Those questions turn vague worry into engineering requirements you can design and test.",
        "checkpoint": "Name three assets in a course portal and one harm if each is exposed."
      },
      {
        "heading": "Confidentiality, integrity, availability",
        "explanation": "Confidentiality means only authorised people can read information. Integrity means data and behaviour change only in authorised, expected ways, so a score cannot quietly become a different score. Availability means authorised users can use the service when needed, despite faults, heavy load, or attack. These three goals can pull against each other. Locking every account after one wrong password protects confidentiality but harms availability for a student on a shared phone. Good design states the balance instead of pretending one goal settles everything.",
        "checkpoint": "For a results page, give one requirement for each of the three goals."
      },
      {
        "heading": "Least privilege and secure defaults",
        "explanation": "Least privilege means each person, account, and program gets only the access needed for its job, for only as long as needed. A reviewer who marks projects does not need to delete accounts. A database account used by the website does not need permission to drop tables. Secure defaults mean the safe setting is the starting setting: new projects are private, sharing is off until chosen, and extra access must be requested deliberately. Defaults matter because busy people rarely change settings, so the default is often the real policy.",
        "code": "const canEdit = user.role === 'reviewer' && project.assignedTo === user.id;",
        "output": "canEdit is true only for the assigned reviewer.",
        "checkpoint": "Which access would you remove from a support account that only reads tickets?"
      },
      {
        "heading": "Defence in depth, honestly stated",
        "explanation": "Defence in depth means several independent controls protect the same asset, so one failure does not expose everything. Private study records can have login checks, ownership checks on the server, validated writes, encrypted transport, backups, and logs that record unusual access. No single control guarantees security. A strong password does not fix a page that returns everyone's records, and backups do not stop a leak. State what each control covers, what it does not cover, and how you would notice failure. That honesty is part of professional security work.",
        "checkpoint": "List two independent controls for submitted coursework and what each one misses."
      }
    ],
    "workedExamples": [
      {
        "title": "Protecting private study records",
        "prompt": "A portal stores progress, notes, and quiz attempts. Identify assets and one control for each security goal.",
        "reasoning": ["Assets are the records, the accounts that own them, and the service during term time.", "Confidentiality needs server-side ownership checks so students read only their own rows.", "Integrity needs validated writes and availability needs recoverable storage with tested backups."],
        "solution": "Require login, check ownership on every read and write, validate score ranges, back up the database, and test restoring a copy.",
        "result": "Each goal has a named control and a way to check it works.",
        "whyItWorks": "The controls match specific harms instead of adding security features at random."
      },
      {
        "title": "Spot and fix: one big lock",
        "prompt": "A team says, we added a login page, so the portal is secure. Find the mistake and fix the plan.",
        "reasoning": ["Login proves who arrived; it says nothing about whose records they may open.", "One control is a single point of failure, against defence in depth.", "Availability and integrity were never considered at all."],
        "solution": "Keep login, then add ownership checks, least-privilege roles, validated writes, backups, and access logging, each tested separately.",
        "result": "A failure in one layer no longer exposes every record.",
        "whyItWorks": "Independent layers cover different harms, so the claim becomes checkable."
      }
    ],
    "guided": [
      {
        "prompt": "For a departmental notice board where staff post and students read, list assets, three goals, and one least-privilege rule.",
        "hints": ["Assets include notices, staff accounts, and the posting service.", "Ask who may read, who may change, and when it must be up.", "Students need read access only; posting belongs to named staff."],
        "solution": "Assets: notices, staff accounts, service. Confidentiality: draft notices stay staff-only. Integrity: only authorised staff publish or edit. Availability: readable during registration week. Least privilege: student accounts cannot post, edit, or delete.",
        "explanation": "Naming the asset first makes each goal concrete, and the privilege rule follows from the actual jobs people do."
      }
    ],
    "misconceptions": [
      "Security means only stopping hackers. Accidental exposure, wrong edits, and downtime also cause real harm.",
      "A login page makes an application secure. It is one control among several that must work together.",
      "More restrictions always mean more security. Excess friction pushes users toward unsafe workarounds."
    ],
    "transfer": "Pick an app you use weekly. List its assets, write one confidentiality, integrity, and availability requirement, then name a privilege you would remove and why.",
    "recap": [
      "Start from assets and harms, not from tools or fear.",
      "Confidentiality, integrity, and availability can trade off; state the balance.",
      "Least privilege and secure defaults make the safe path the normal path.",
      "Next, threat modelling turns these principles into a map of where attacks and mistakes can enter."
    ]
  },
  "cybersecurity-2": {
    "prerequisites": ["Security principles and the three goals", "How a browser talks to an API"],
    "sections": [
      {
        "heading": "Draw before you defend",
        "explanation": "A campus app worked in testing, then a student changed a number in the address bar and viewed a classmate's project. The team had protected the login page but never mapped the other entry points. Threat modelling is a structured way to ask what can go wrong before release. You identify assets, draw how data flows, mark trust boundaries where data moves from less trusted to more trusted control, list plausible threats, choose mitigations, and test them. A simple diagram on paper beats a long argument from memory.",
        "checkpoint": "Why is a diagram better than listing threats from memory alone?"
      },
      {
        "heading": "Assets, flows, and trust boundaries",
        "explanation": "Draw actors such as student, reviewer, and operator, processes such as the web app and API, data stores such as the database, and arrows showing what moves. A trust boundary is crossed when a browser sends a request to your server: everything in that request was chosen by whoever controls the browser, so the server must verify it. The same applies to uploaded files, third-party callbacks, and data read back from storage. Marking boundaries shows exactly where checks belong, instead of scattering checks hopefully through the code.",
        "code": "Browser --(authenticated request)--> API --(ownership check)--> Database",
        "output": "The API sits on the trust boundary and must verify every request.",
        "checkpoint": "Mark the trust boundary when a payment provider sends a callback to your server."
      },
      {
        "heading": "Threats and risk priority",
        "explanation": "For each flow ask how it could be abused or fail: someone reads another person's record, changes data they should not change, floods the service, or impersonates an account. You do not need exotic scenarios; plausible ones tied to your assets matter most. Prioritise by likelihood and impact. A likely flaw exposing every student's record outranks a rare flaw affecting one draft. Write the reasoning down, because priorities change when features, users, or data change, and the model should be revisited at each significant release.",
        "checkpoint": "Rank these: rare total outage, likely leak of one record, likely leak of all records."
      },
      {
        "heading": "Mitigations you can test",
        "explanation": "A mitigation is a control that reduces a named threat, such as checking record ownership on the API, limiting request rates, or expiring sessions. Each mitigation needs a defensive test: a synthetic account tries the forbidden action in your own test environment and must be refused. If you cannot state the test, the mitigation is a hope. Keep the model small enough to maintain: one diagram, a short threat list, owners for each mitigation, and tests that run with the rest of your suite.",
        "checkpoint": "Write a testable mitigation for students viewing each other's submissions."
      }
    ],
    "workedExamples": [
      {
        "title": "Modelling a progress API",
        "prompt": "A browser sends an authenticated request to an API that returns progress rows. Build the core of a threat model.",
        "reasoning": ["Asset: private progress rows and the accounts that own them.", "Boundary: browser to API, so the requested record identifier is untrusted input.", "Threat: a signed-in student requests a row belonging to someone else."],
        "solution": "Derive identity from the verified session, check row ownership on the server, and test with two synthetic accounts that cross-account reads are refused.",
        "result": "The main threat has a mitigation and a repeatable defensive test.",
        "whyItWorks": "The diagram placed the check at the boundary where untrusted data arrives."
      },
      {
        "title": "Spot and fix: hiding the button",
        "prompt": "A team removes the delete button for students and calls the threat handled. Find the mistake.",
        "reasoning": ["The interface is under the user's control; requests can be sent without the button.", "The threat lives at the API boundary, not on the screen.", "No test proves the server refuses a student delete request."],
        "solution": "Enforce the role check on the server for every delete request, keep the hidden button as usability only, and add a refused-request test.",
        "result": "Students cannot delete through any route, not just the visible one.",
        "whyItWorks": "Controls belong where trust changes, and the test proves the control exists."
      }
    ],
    "guided": [
      {
        "prompt": "Draw a data-flow diagram in words for an educational app with login, lessons, and submissions. List three defensive tests.",
        "hints": ["Name actors, the app, the API, and the database, then the arrows between them.", "Mark every arrow crossing from browser or third party into your server.", "Tests should cover cross-account access, expired sessions, and invalid input."],
        "solution": "Student browser to API to database; reviewer browser to API; submissions stored with owner identifiers. Tests: synthetic student B cannot read student A's submission; an expired session is refused; an oversized or wrong-type upload is rejected without storing it.",
        "explanation": "Each test targets a boundary in the diagram, so the model and the test suite stay connected."
      }
    ],
    "misconceptions": [
      "Threat modelling is only for large companies. Small apps leak records through exactly these simple paths.",
      "Threats must be sophisticated to matter. Changing an identifier is plausible and high impact.",
      "A model is finished once drawn. New features and data require revisiting it."
    ],
    "transfer": "Model a hostel booking page: draw flows, mark boundaries, list three threats ranked by likelihood and impact, and write one defensive test per threat.",
    "recap": [
      "Threat modelling maps assets, flows, boundaries, threats, and mitigations.",
      "Data crossing a trust boundary is untrusted until your server verifies it.",
      "Prioritise plausible threats by likelihood and impact, not by novelty.",
      "Next, authentication establishes who is making each request that crosses that boundary."
    ]
  },
  "cybersecurity-3": {
    "prerequisites": ["Threat modelling and trust boundaries", "Cookies and HTTP requests"],
    "sections": [
      {
        "heading": "Who is making this request?",
        "explanation": "Two students share a phone at a cybercafe near campus. One signs in, checks results, and leaves without signing out. The next person opens the browser and is still inside the first account. Authentication is the process of establishing an identity: proving, to a reasonable standard, which account is acting. It answers who, not what they may do. Every later decision, from showing progress to accepting a submission, depends on that answer being right and on the session ending when it should.",
        "checkpoint": "Why does a shared device make session expiry a security feature, not a nuisance?"
      },
      {
        "heading": "Sessions after login",
        "explanation": "Asking for a password on every request would be unusable, so after login the server issues a session token, a long random value that represents the identity for later requests. Prefer opaque tokens, meaning random values with no readable meaning, generated with a secure random source. Store only a hash of the token on the server, so a database leak does not hand out live sessions. Send the token in a cookie marked httpOnly so page scripts cannot read it, Secure so it travels only over HTTPS, and SameSite to limit cross-site sending.",
        "code": "Set-Cookie: session=TOKEN; HttpOnly; Secure; SameSite=Lax; Path=/",
        "output": "The browser stores the cookie and page scripts cannot read it.",
        "checkpoint": "Why store a hash of the session token instead of the token itself?"
      },
      {
        "heading": "Expiry, logout, and attempt limits",
        "explanation": "Sessions should expire after a sensible idle or absolute period, and logout must invalidate the session on the server, not merely clear the cookie, so a copied token stops working. Login attempts need rate limiting, meaning caps on how many tries are allowed in a period, applied carefully so attackers cannot lock a victim out forever. Error messages should not reveal whether the account exists; say the details did not match. These details decide whether authentication survives real use on shared devices and slow networks.",
        "checkpoint": "What must logout do on the server for it to mean anything?"
      },
      {
        "heading": "Recovery without weak back doors",
        "explanation": "Recovery is authentication by another route, so it must be at least as strong as login. If your system sends email, reset links should be single-use, short-lived, and stored hashed. If no email is sent, a sound alternative is a recovery code shown once at registration, which the user saves; store only its hash and replace it after use. Never assume email confirmation happened if your system does not send it. After recovery, invalidate other sessions and tell the user what changed, without revealing secrets.",
        "checkpoint": "Why is a recovery code shown only once, and what does the server store?"
      }
    ],
    "workedExamples": [
      {
        "title": "Designing login for a learning platform",
        "prompt": "Specify login, session, logout, and recovery behaviour for students, some on shared phones.",
        "reasoning": ["Identity comes from verified credentials, then an opaque session token represents it.", "Shared devices require expiry and server-side logout invalidation.", "No email is sent, so recovery uses a one-time code shown once at registration."],
        "solution": "Hash passwords properly, issue random tokens stored hashed, set httpOnly Secure SameSite cookies, expire idle sessions, invalidate on logout, rate-limit attempts, and accept the saved recovery code once before issuing a new one.",
        "result": "Each stage has a defined behaviour that acceptance tests can check.",
        "whyItWorks": "The design treats session handling and recovery as part of authentication, not extras."
      },
      {
        "title": "Spot and fix: token in page storage",
        "prompt": "A team stores the session token where any page script can read it, for convenience. Find the mistake.",
        "reasoning": ["Any script running on the page, including injected content, could copy the token.", "A copied token impersonates the student until expiry.", "Convenience for developers is not a requirement from users."],
        "solution": "Move the token to an httpOnly Secure SameSite cookie, keep the hashed token server-side, and shorten idle expiry for shared-device safety.",
        "result": "Page scripts can no longer read the credential that represents the student.",
        "whyItWorks": "The browser enforces httpOnly, removing a whole class of token theft."
      }
    ],
    "guided": [
      {
        "prompt": "Write acceptance tests for login, expiry, logout, and recovery on a course portal.",
        "hints": ["Cover wrong password, correct password, and repeated failed attempts.", "Test that an expired or logged-out token is refused by the server.", "Test that a recovery code works once and then fails."],
        "solution": "Wrong details give a generic refusal; repeated failures are rate-limited; correct login sets an httpOnly Secure cookie; after expiry or logout the old token is refused; the recovery code resets access once, invalidates other sessions, and cannot be reused.",
        "explanation": "Acceptance tests turn authentication promises into behaviour you can prove before release."
      }
    ],
    "misconceptions": [
      "Authentication decides what a user may access. It only establishes identity; authorisation decides access.",
      "Logout just clears the cookie. The server must invalidate the session too.",
      "Recovery can be weaker than login because it is rare. Attackers choose the weakest route."
    ],
    "transfer": "Audit an app you built: where is the session token stored, when does it expire, what does logout invalidate, and how does recovery prove identity? Write one fix.",
    "recap": [
      "Authentication establishes identity; sessions carry that identity between requests.",
      "Use opaque random tokens, hashed at rest, in httpOnly Secure SameSite cookies.",
      "Expiry, server-side logout, and rate limiting protect shared-device users.",
      "Next, authorisation decides what each authenticated identity may actually do."
    ]
  },
  "cybersecurity-4": {
    "prerequisites": ["Authentication and verified sessions", "Roles in a multi-user application"],
    "sections": [
      {
        "heading": "Signed in is not allowed",
        "explanation": "A student signs in correctly, then opens a link to a lecturer's marking page that a friend shared. The login worked perfectly, yet something is wrong. Authorisation is the decision about whether an authenticated actor may perform a specific operation on a specific resource. Authentication says this is Ada's account. Authorisation says Ada may read her own progress, may not read Bola's, and may not publish marks. Confusing the two is one of the most common causes of real data leaks in student-built systems.",
        "checkpoint": "Give one action that needs authentication and a stricter one that needs authorisation."
      },
      {
        "heading": "Enforce on the server, every time",
        "explanation": "Authorisation must be enforced at the server or database boundary, not only in the interface. Hiding a button improves usability; it stops nobody who sends a request directly. Derive identity from the verified session, never from an identifier the client supplies about itself, then check the rule for that resource: ownership, role, assignment, or enrolment. Apply the check on every route that reads or writes, including downloads, exports, and background jobs. A single forgotten endpoint can expose everything the careful endpoints protected.",
        "code": "const row = await db.progress.findFirst({ where: { id, studentId: session.userId } });",
        "output": "Another student's row is not returned, even if its id is known.",
        "checkpoint": "Why must identity come from the session rather than the request body?"
      },
      {
        "heading": "Roles, ownership, and least privilege",
        "explanation": "Roles group permissions: student, reviewer, operator. Ownership narrows them further: a reviewer marks only assigned projects, a student edits only their own submissions. Combine both, and grant the least privilege each role needs. Operators who fix accounts rarely need to read private notes. When access is denied, respond consistently; for private records, many systems return a not-found response so existence is not confirmed to outsiders. Decide that behaviour deliberately and test it, rather than leaking through error messages.",
        "checkpoint": "A reviewer can mark assigned work. What should they not be able to do?"
      },
      {
        "heading": "Write the matrix, then test denial",
        "explanation": "An authorisation matrix lists roles against operations and resources, marking allow or deny for each cell. Writing it forces decisions before code: can a reviewer delete a submission, can an operator change a score, can a student read a classmate's draft? Then test the deny cells with synthetic accounts, because allowed paths get tested naturally while denied paths are where leaks hide. Review the matrix whenever a role or feature is added, since new endpoints inherit old assumptions silently.",
        "checkpoint": "Why test denied access explicitly instead of only successful flows?"
      }
    ],
    "workedExamples": [
      {
        "title": "Ownership check on a progress row",
        "prompt": "A progress row belongs to one student. Show how the API should return it safely.",
        "reasoning": ["Identity is derived from the verified session, not from client-supplied fields.", "The query filters by both row id and owner id together.", "No matching row means a consistent refusal, revealing nothing extra."],
        "solution": "Look up the row by id and session user id in one query; if absent, return the standard not-found response and log the denied attempt without personal data.",
        "result": "Knowing another student's row id is not enough to read it.",
        "whyItWorks": "Ownership is part of the data access itself, so no route can forget it easily."
      },
      {
        "title": "Spot and fix: trusting a supplied user id",
        "prompt": "An API reads userId from the request and returns that user's records. Find the mistake.",
        "reasoning": ["The client controls the request, so it can supply anyone's identifier.", "Authentication was checked, but authorisation never was.", "Every signed-in user can read every record by changing one value."],
        "solution": "Ignore client-supplied identity, take the user id from the verified session, and check ownership or role for the requested resource before returning anything.",
        "result": "Requests can only reach records the session owner may access.",
        "whyItWorks": "Identity from the session is verified; identity from the request is merely claimed."
      }
    ],
    "guided": [
      {
        "prompt": "Write an authorisation matrix for student, reviewer, and operator over submissions, marks, and account settings.",
        "hints": ["Rows are operations, columns are roles; mark allow or deny in every cell.", "Add ownership limits, such as own submissions or assigned projects only.", "Operators manage accounts but should not quietly change marks."],
        "solution": "Student: create and read own submissions, read own marks, edit own settings. Reviewer: read assigned submissions, write marks for assigned work, no account changes. Operator: manage accounts and roles, read operational logs, no mark editing. All other cells deny, tested with synthetic accounts.",
        "explanation": "The matrix makes least privilege visible, so gaps are found in design rather than after a leak."
      }
    ],
    "misconceptions": [
      "If a user is logged in, showing data is fine. Authorisation is a separate, per-resource decision.",
      "Hiding controls in the interface enforces access. Only server-side checks enforce anything.",
      "Admins should be able to do everything. Broad power increases damage from one compromised account."
    ],
    "transfer": "Take a feature you built and write its matrix. Then, with two synthetic accounts in your own test setup, confirm each deny cell is actually refused.",
    "recap": [
      "Authentication identifies; authorisation permits or denies specific operations.",
      "Enforce checks on the server, deriving identity from the verified session.",
      "Combine roles with ownership and least privilege for narrow access.",
      "Next, password security protects the credential that authentication depends on."
    ]
  },
  "cybersecurity-5": {
    "prerequisites": ["Authentication and sessions", "What a hash function does"],
    "sections": [
      {
        "heading": "The database will be copied someday",
        "explanation": "Imagine a backup of your app's database ends up in the wrong hands, through a misconfigured storage bucket or a stolen laptop. If passwords are stored as plain text, every account is open, and because people reuse passwords, their email and banking accounts may follow. Password security assumes storage can leak and designs so the leak does not reveal usable passwords. That single assumption explains most of the rules in this lesson, and it is why password handling is never a place for home-made shortcuts.",
        "checkpoint": "Why does password reuse make a leak worse than one app?"
      },
      {
        "heading": "Hashing is not encryption",
        "explanation": "Encryption is reversible: with the key, ciphertext becomes the original, which is right for data you must read back. Hashing is one-way: you cannot recover the input from the output, which is right for passwords because you only need to check a guess. For passwords use a slow, salted password hashing algorithm such as bcrypt, scrypt, or argon2. A salt is a unique random value per password, stored with the hash, so identical passwords produce different hashes and precomputed tables fail. Slowness makes mass guessing expensive.",
        "code": "hash = password_hash(password)  # bcrypt, scrypt, or argon2, salted",
        "output": "Only the salted hash is stored; the password itself is discarded.",
        "checkpoint": "When would you encrypt data instead of hashing it? Give an example."
      },
      {
        "heading": "Verification and guessing limits",
        "explanation": "At login, run the same password hashing check against the stored hash; never decrypt anything, because there is nothing to decrypt. Use an established authentication provider or a well-maintained library rather than inventing your own scheme. Online guessing must be rate-limited with delays or temporary caps, and users should be encouraged toward long, unique passwords, ideally with a password manager. Avoid forcing frequent changes or complex symbol rules that push people toward predictable patterns written on sticky notes.",
        "checkpoint": "Why is a long unique passphrase better than a short complex password?"
      },
      {
        "heading": "Recovery and reset protection",
        "explanation": "Reset routes are password-changing routes, so protect them like login. If email is sent, reset links should be single-use, short-lived, and stored hashed, and using one should invalidate existing sessions. If no email is sent, a recovery code shown once at registration, stored hashed, serves the same purpose. Never email or display the current password; a system that can show it stored it wrongly. Staff should never ask users for passwords, and support flows must not become a social-engineering shortcut around authentication.",
        "checkpoint": "What does it prove if a site can email you your current password?"
      }
    ],
    "workedExamples": [
      {
        "title": "Storing passwords for a course portal",
        "prompt": "Design password storage and login verification for a new student portal.",
        "reasoning": ["Assume the database could leak, so stored values must not be usable passwords.", "A slow salted hash from bcrypt, scrypt, or argon2 makes guessing costly.", "Verification compares a fresh derivation against the stored hash."],
        "solution": "Hash each password with a maintained library at registration, store only the salted hash, verify by the library check at login, and rate-limit repeated failures.",
        "result": "A leaked database contains hashes, not recoverable plaintext passwords.",
        "whyItWorks": "One-way, slow, uniquely salted storage matches the actual need: checking guesses."
      },
      {
        "title": "Spot and fix: fast hash, no salt",
        "prompt": "A team stores passwords with a fast general hash and no salt because it looks scrambled. Find the mistake.",
        "reasoning": ["Fast hashes let attackers test enormous numbers of guesses quickly.", "Without salts, identical passwords share hashes and precomputed tables apply.", "Looking scrambled is not the same as resisting guessing."],
        "solution": "Switch to bcrypt, scrypt, or argon2 through a maintained library, rehash on next successful login, and rate-limit attempts meanwhile.",
        "result": "Each password is uniquely salted and expensive to guess at scale.",
        "whyItWorks": "Password hashing is designed for this threat; general fast hashes are not."
      }
    ],
    "guided": [
      {
        "prompt": "Design a password policy and recovery threat model without collecting real passwords.",
        "hints": ["Set a generous minimum length and allow password managers and pasting.", "Model guessing, database leak, and recovery abuse as separate threats.", "Decide what happens to sessions after a successful reset."],
        "solution": "Policy: at least 12 characters, unique per account encouraged, no forced rotation, paste allowed. Threats: online guessing met by rate limits; database leak met by slow salted hashing; recovery abuse met by single-use hashed codes or links and session invalidation after reset.",
        "explanation": "Each rule answers a named threat, so the policy helps users instead of merely frustrating them."
      }
    ],
    "misconceptions": [
      "Encrypted passwords are safe storage. If the key leaks with the data, every password is readable.",
      "Any hash function will do. Passwords need slow, salted, purpose-built algorithms.",
      "Complex symbol rules create strong passwords. Length and uniqueness matter more in practice."
    ],
    "transfer": "Review a project of yours: how are passwords stored, how are guesses limited, and what does recovery require? Write the change you would make first.",
    "recap": [
      "Never store plaintext or reversibly encrypted passwords.",
      "Use slow, uniquely salted hashing: bcrypt, scrypt, or argon2 class.",
      "Rate-limit guessing and encourage long, unique passwords.",
      "Next, secure coding applies the same care to every input and output."
    ]
  },
  "cybersecurity-6": {
    "prerequisites": ["Authorisation checks on the server", "SQL queries and HTML rendering"],
    "sections": [
      {
        "heading": "Every input is a claim",
        "explanation": "A form asks for a score between 0 and 100. Most students type a number, but the server receives whatever was sent, which could be text, a negative value, a huge number, or fields the form never showed. Secure coding treats all untrusted input as a claim to validate, not a fact to use. Validate type, range, length, and allowed values on the server, even if the browser already checked. Browser checks help honest users; server checks protect the system from everyone else, including honest users with broken clients.",
        "checkpoint": "Why is browser validation never a security control by itself?"
      },
      {
        "heading": "Keep data and commands separate",
        "explanation": "Many serious flaws happen when data is mixed into a command and then interpreted as instructions. The defence is separation: parameterised queries send the SQL structure and the values separately, so a value can never change the meaning of the query. The same idea applies to shell commands, file paths, and templates: use the safe API that treats user data as data. Building queries by joining strings with user input is the pattern to remove wherever you find it, in your code and in tutorials you copy.",
        "code": "db.query('SELECT * FROM progress WHERE id = ?', [id])",
        "output": "The id is bound as a value and cannot alter the query structure.",
        "checkpoint": "What does the placeholder guarantee that string joining does not?"
      },
      {
        "heading": "Encode output for its context",
        "explanation": "Data that was safe to store can be dangerous to display. A student name or comment containing markup characters must be shown as text, not interpreted as HTML. Encode output for the context where it appears: HTML text, an attribute, a URL, or a script each have different rules. Frameworks often escape by default; know when yours does, and treat any raw-HTML feature as a deliberate, reviewed exception. Keep privileged secrets server-side too: API keys in browser code are public, whatever the variable is named.",
        "code": "element.textContent = comment;",
        "output": "The comment displays as plain text, markup included.",
        "checkpoint": "Why does the correct encoding depend on where data is displayed?"
      },
      {
        "heading": "Fail safely and review the edges",
        "explanation": "Review failure paths as carefully as success paths. Errors should give users a helpful, generic message while detailed context goes to protected logs without passwords, tokens, or personal records. When a check cannot complete, deny rather than allow: if ownership cannot be verified, do not return the record. Check file uploads by type and size and store them outside executable locations. A short secure-coding review of each endpoint, covering validation, ownership, output, secrets, and errors, catches most preventable flaws before release.",
        "checkpoint": "When a permission check errors, should the request succeed or fail? Why?"
      }
    ],
    "workedExamples": [
      {
        "title": "A safe record lookup",
        "prompt": "An endpoint receives an id and returns a progress record. Write the secure version of the flow.",
        "reasoning": ["Validate the id format before using it anywhere.", "Bind it as a query parameter so it stays data, never syntax.", "Combine it with the session owner so authorisation is enforced too."],
        "solution": "Check the id matches the expected pattern, query with a bound parameter plus the session user id, and return a generic not-found response when nothing matches.",
        "result": "Malformed or foreign identifiers return nothing and reveal nothing.",
        "whyItWorks": "Validation, parameterisation, and ownership each close a different gap."
      },
      {
        "title": "Spot and fix: joined query string",
        "prompt": "Code builds a query by joining user input directly into the SQL text. Find the mistake.",
        "reasoning": ["Input becomes part of the command, so data can change the query's meaning.", "Escaping by hand is fragile and easy to miss in one place.", "The fix is structural, not a longer blocklist of characters."],
        "solution": "Rewrite the query with placeholders and bound parameters, validate the input shape, and add a test with unusual input expecting a safe refusal or empty result.",
        "result": "User input is treated as a value only, whatever it contains.",
        "whyItWorks": "Separation of data and command removes the flaw class, not one example of it."
      }
    ],
    "guided": [
      {
        "prompt": "Review a synthetic API contract for creating a project: title, description, and owner fields. Find validation, ownership, and error gaps.",
        "hints": ["Ask what types, lengths, and values each field may take.", "Ask who decides the owner: the client or the session?", "Ask what error details the response reveals."],
        "solution": "Require a non-empty title within a length limit, cap description size, ignore any client-supplied owner and use the session identity, return generic validation errors, and log details without personal data. Reject unexpected fields rather than storing them.",
        "explanation": "The review follows data from arrival to storage to response, which is where gaps appear."
      }
    ],
    "misconceptions": [
      "Validating in the browser is enough. Requests can bypass the browser entirely.",
      "Blocking a list of bad characters prevents injection. Parameterisation is the reliable defence.",
      "Secrets in front-end code are hidden by minification. Anything sent to the browser is public."
    ],
    "transfer": "Pick one endpoint you wrote. Trace its input validation, query construction, output encoding, and error responses, then fix the weakest point and note the test.",
    "recap": [
      "Validate untrusted input on the server: type, range, length, allowed values.",
      "Parameterised queries keep data separate from commands.",
      "Encode output for its context and keep secrets server-side.",
      "Next, common web vulnerabilities show these principles failing in named patterns."
    ]
  },
  "cybersecurity-7": {
    "prerequisites": ["Secure coding: validation and encoding", "Sessions and cookies"],
    "sections": [
      {
        "heading": "Three patterns worth recognising",
        "explanation": "A comment box, a search field, and a settings page look harmless, yet each maps to a classic web vulnerability class. Injection occurs when data is interpreted as executable syntax, for example inside a database query. Cross-site scripting, often shortened to XSS, arises when untrusted markup or script is executed in another user's browser. Cross-site request forgery, or CSRF, tricks a signed-in browser into making an unintended authenticated action. Naming the pattern matters because each has a known, standard defence you can apply and test.",
        "checkpoint": "Match each feature to a class: search query, comment display, settings change."
      },
      {
        "heading": "Injection: parameterise, always",
        "explanation": "Injection happens wherever user data is stitched into a command language: SQL, shell, or similar. The concept to remember is confusion between data and instructions. The defence is parameterised queries and safe APIs that bind values separately, plus validation of shape and least-privilege database accounts so a flaw elsewhere cannot reach every table. Do not rely on filtering suspicious words; legitimate names and search terms contain apostrophes and keywords. Test with unusual but harmless input in your own environment and confirm it is treated as a plain value.",
        "code": "db.query('SELECT title FROM lessons WHERE topic = ?', [topic])",
        "output": "The topic is searched as a value, never run as query syntax.",
        "checkpoint": "Why is blocking suspicious words weaker than parameterisation?"
      },
      {
        "heading": "XSS: display data as data",
        "explanation": "Stored comments are the classic case: one user saves content, and every later viewer loads it. If the page inserts that content as HTML, markup in the comment can run in viewers' browsers under your site's trust. The defence is contextual output encoding: render user content as text, for example with textContent, or rely on a framework's automatic escaping and avoid raw-HTML options. Sanitising rich text, when truly needed, requires a maintained library and a strict allowlist. Also protect session cookies with httpOnly so script cannot read them.",
        "code": "commentEl.textContent = comment.body;",
        "output": "Markup in the comment is shown literally, not executed.",
        "checkpoint": "Why is stored content riskier than content shown only to its author?"
      },
      {
        "heading": "CSRF: prove the action was intended",
        "explanation": "Browsers attach cookies automatically, so a request triggered from another site can arrive with your session attached. CSRF defences prove the action was intended by your own pages. SameSite cookies limit cross-site sending and are a strong first layer. For cookie-based authentication, also use anti-CSRF tokens: unpredictable values embedded in your forms and checked on the server for state-changing requests. Require re-authentication for sensitive changes such as password or payout details, and never perform changes through simple links that only read data.",
        "checkpoint": "Why do state-changing actions need more than a valid session cookie?"
      }
    ],
    "workedExamples": [
      {
        "title": "Defending a comment form end to end",
        "prompt": "Students post comments under lessons. List the controls for storage, display, and submission.",
        "reasoning": ["Submission is a state change, so it needs CSRF protection with cookie auth.", "Storage uses parameterised queries, keeping comment text as data.", "Display uses text encoding so markup is shown, not run."],
        "solution": "Check session and enrolment on the server, require a CSRF token, store with bound parameters, render with textContent or framework escaping, and keep session cookies httpOnly and SameSite.",
        "result": "Each vulnerability class meets its standard defence at the right layer.",
        "whyItWorks": "The three classes attack different layers, so the controls are placed per layer."
      },
      {
        "title": "Spot and fix: raw HTML rendering",
        "prompt": "A page inserts student comments as raw HTML so formatting looks nice. Find the mistake.",
        "reasoning": ["Comment authors control the markup every viewer will load.", "Script in a comment would run with the viewer's session and trust.", "Nice formatting does not require trusting raw user HTML."],
        "solution": "Render comments as text, or pass genuinely needed rich text through a maintained sanitiser with a strict allowlist, and test that markup displays inertly.",
        "result": "Comments remain readable while their markup cannot execute.",
        "whyItWorks": "Encoding removes the execution path instead of chasing individual bad inputs."
      }
    ],
    "guided": [
      {
        "prompt": "Identify defensive controls for a comment form, a search endpoint, and an account-setting action.",
        "hints": ["Comments: think about how stored content is displayed to others.", "Search: think about how the term reaches the database query.", "Settings: think about proving the signed-in user intended the change."],
        "solution": "Comment form: server authorisation, CSRF token, parameterised storage, text encoding on display. Search: validated term bound as a query parameter with result limits. Settings action: SameSite cookie plus CSRF token, re-authentication for sensitive fields, and authorisation checked on the write.",
        "explanation": "Each feature's main risk differs, so the leading control differs, with session hygiene underneath all three."
      }
    ],
    "misconceptions": [
      "Filtering bad words stops injection and XSS. Encoding and parameterisation are the dependable defences.",
      "XSS only affects the person who typed the content. Stored content reaches every viewer.",
      "SameSite cookies make CSRF impossible everywhere. Tokens remain the standard extra layer for cookie auth."
    ],
    "transfer": "Audit three features of an app you own. For each, name the most relevant class here, the defence present, and a safe test with synthetic data proving it.",
    "recap": [
      "Injection confuses data with commands; parameterised queries prevent it.",
      "XSS executes untrusted markup; contextual encoding and textContent prevent it.",
      "CSRF abuses automatic cookies; SameSite plus tokens prove intent.",
      "Next, data privacy asks whether the data behind these features should exist at all."
    ]
  },
  "cybersecurity-8": {
    "prerequisites": ["Security principles and least privilege", "What personal data your app stores"],
    "sections": [
      {
        "heading": "Data you never collect cannot leak",
        "explanation": "A course portal asks for date of birth, home address, and phone number at registration, although lessons need none of them. Every extra field is extra risk: more to protect, more to lose in a breach, and more harm to students if exposed. Data privacy starts with collecting only what a stated purpose requires. In Nigeria, the Nigeria Data Protection Act 2023 sets general expectations that personal data be handled lawfully, for defined purposes, and with appropriate safeguards. Designing to that spirit is good engineering anywhere.",
        "checkpoint": "Which registration fields could a lesson platform drop without losing function?"
      },
      {
        "heading": "Purpose, access, and retention",
        "explanation": "For each kind of personal data, document why it is collected, who may access it, how long it is kept, and how it is deleted. Retention means a defined lifetime: application drafts deleted after a term, logs rotated after a set period, accounts removable on request with backups expiring on schedule. Restrict access by role and ownership, as with any authorisation. If a purpose ends, the data should end too, rather than lingering because deletion was never designed or because it might be useful someday.",
        "checkpoint": "Write a retention rule for login logs and one for submitted coursework."
      },
      {
        "heading": "Aggregates instead of identities",
        "explanation": "Many questions need counts, not people. A dashboard can report aggregate completion counts per lesson without exposing individual identities, and lecturers can see class trends without browsing every student's private notes. Prefer aggregates, remove direct identifiers from analysis data, and be careful with small groups where a count of one identifies someone. The same care applies inside your team: avoid personal records in logs, screenshots, examples, and test fixtures. Synthetic data, invented for testing, should be the default everywhere outside production.",
        "code": "SELECT lesson_id, COUNT(*) AS completions FROM progress GROUP BY lesson_id;",
        "output": "Counts per lesson, with no student identities in the result.",
        "checkpoint": "When can an aggregate count still identify a person?"
      },
      {
        "heading": "Transparency and user control",
        "explanation": "Tell users, in plain language, what you collect, why, who sees it, and how to correct or delete it. Honour those promises in the product: a delete button that only hides data from the interface while keeping it forever is a broken promise. Plan for requests from users about their data and for mistakes, such as emailing the wrong person, with a calm process. Privacy is therefore both a design property and an operational habit, reviewed whenever a feature adds a new field or a new recipient.",
        "checkpoint": "What should a delete-account action actually remove, and what may expire later?"
      }
    ],
    "workedExamples": [
      {
        "title": "A privacy-respecting dashboard",
        "prompt": "Lecturers want to know which lessons students finish. Design the report without exposing individuals.",
        "reasoning": ["The question is about lessons, so counts per lesson answer it.", "Individual identities add risk without improving the decision.", "Small classes need care so tiny counts do not identify students."],
        "solution": "Aggregate completions by lesson, suppress or merge very small groups, restrict the report to teaching staff, and keep individual progress visible only to its owner and authorised markers.",
        "result": "Lecturers get the trend they need; students keep their privacy.",
        "whyItWorks": "Matching data granularity to the actual question removes unnecessary exposure."
      },
      {
        "title": "Spot and fix: real data in test fixtures",
        "prompt": "A team copies production student records into tests for realism. Find the mistake.",
        "reasoning": ["Test environments usually have weaker access control and more viewers.", "Real records in fixtures spread personal data beyond its purpose.", "Realism can come from shape and volume, not real identities."],
        "solution": "Replace fixtures with synthetic accounts and generated records, scrub logs and screenshots of personal data, and delete the copied records from every test system.",
        "result": "Tests stay realistic while no real student's data is at risk.",
        "whyItWorks": "Synthetic data serves the purpose without carrying the harm."
      }
    ],
    "guided": [
      {
        "prompt": "Write a data inventory and retention proposal for a course portal with accounts, progress, submissions, and logs.",
        "hints": ["List each data type with its purpose and who may access it.", "Give each type a retention period and a deletion method.", "Flag anything collected without a current purpose."],
        "solution": "Accounts: email and hashed password for login, kept while active, deleted on request. Progress: owner and markers, kept for the course plus one term. Submissions: owner and assigned reviewer, archived per department policy then deleted. Logs: operational fields only, rotated after 90 days. No date of birth or home address collected.",
        "explanation": "An inventory turns privacy from a promise into specific, reviewable decisions per data type."
      }
    ],
    "misconceptions": [
      "Privacy is only a legal page. Collection, access, retention, and deletion are engineering decisions.",
      "Deleting means hiding from the interface. Real deletion removes data on a defined schedule, backups included.",
      "Internal data is automatically safe to share. Logs and fixtures are common leak paths."
    ],
    "transfer": "Inventory an app you use or built: for each personal field, state purpose, access, and retention, then identify one field to stop collecting.",
    "recap": [
      "Collect only necessary data for a stated purpose.",
      "Document access, retention, and deletion for every data type.",
      "Prefer aggregates and synthetic data over individual records.",
      "Next, security testing proves these protections hold under deliberate challenge."
    ]
  },
  "cybersecurity-9": {
    "prerequisites": ["Authorisation matrix and denial testing", "Writing automated tests"],
    "sections": [
      {
        "heading": "Test the refusals, not only success",
        "explanation": "A demo goes smoothly: a student signs in and sees their progress. Then a classmate, also signed in, requests that same record and receives it, because nobody tested the refusal. Security testing checks that protections behave as required, especially denied access, invalid input, and session expiry. Only test systems you own or are authorised to assess, using synthetic accounts and data. The goal is evidence that controls work, recorded as repeatable tests, not dramatic attempts against other people's services.",
        "checkpoint": "Why do denied paths need explicit tests when success paths pass?"
      },
      {
        "heading": "Turn requirements into cases",
        "explanation": "Start from your authorisation matrix and threat model. Each deny cell becomes a test: synthetic student B requests student A's workspace and must be refused; a reviewer opens an unassigned submission and must be refused; an expired session must be refused everywhere. Add invalid input cases, such as oversized fields or wrong types, expecting safe rejection without partial writes. State the expected result before running, including status and what must not appear in the response, so a leak cannot hide inside a vague pass.",
        "code": "expect(response.status).toBe(404); // cross-account read refused",
        "output": "The test passes only when the other account's record is withheld.",
        "checkpoint": "What two things should a denial test assert about the response?"
      },
      {
        "heading": "Regression suites and secure SDLC",
        "explanation": "A regression suite is a kept set of tests rerun after changes so fixed flaws stay fixed. Security tests belong in that suite and in the secure software development life cycle: threat-model during design, review code for the patterns in earlier lessons, test denial paths before release, and monitor after release. Keep test data synthetic, reset it between runs, and make failures block release for serious cases. When a real flaw is found, add the test that would have caught it before closing the fix.",
        "checkpoint": "What test do you add immediately after fixing an access flaw?"
      },
      {
        "heading": "Tools support judgement, not replace it",
        "explanation": "Dependency scanners flag known flaws in libraries, linters catch risky patterns, and headers or configuration checks catch deployment mistakes. Use them, keep dependencies updated, and triage findings by reachability and impact rather than chasing every warning equally. But tools rarely understand your ownership rules, so they cannot replace matrix-based tests. Record what was tested, what was not, and known limits honestly. A short, truthful test report is worth more than a badge claiming the system is secure.",
        "checkpoint": "Name one flaw a scanner finds well and one it cannot judge."
      }
    ],
    "workedExamples": [
      {
        "title": "Cross-account denial suite",
        "prompt": "Two test accounts attempt to read each other's private workspaces. Specify the suite.",
        "reasoning": ["Create synthetic accounts A and B, each with a private workspace.", "Each attempts to read, edit, and export the other's workspace.", "Every cross-account request must be rejected with no data leaked."],
        "solution": "Automate read, update, delete, and export attempts in both directions, assert refusal status and absence of the owner's data, and run the suite on every change to access code.",
        "result": "Ownership rules are proven continuously, not assumed after one manual check.",
        "whyItWorks": "The matrix deny cells became executable evidence."
      },
      {
        "title": "Spot and fix: testing only the happy path",
        "prompt": "A team tests login and viewing own records, then declares access control verified. Find the mistake.",
        "reasoning": ["Success paths pass even when authorisation is completely absent.", "The risky behaviour is what other accounts can reach.", "No expired-session or invalid-input case was exercised."],
        "solution": "Add denial tests for cross-account access, wrong roles, expired sessions, and invalid input, each asserting refusal and no leaked fields, before claiming verification.",
        "result": "The claim now rests on evidence about the dangerous cases.",
        "whyItWorks": "Security properties are mostly about what must not happen, so tests must try those paths."
      }
    ],
    "guided": [
      {
        "prompt": "Draft an authorisation regression suite for a private project feature with owner, reviewer, and operator roles.",
        "hints": ["List allow cases briefly, then expand every deny cell from the matrix.", "Include session expiry and a logged-out token case.", "Assert both status and that private fields are absent."],
        "solution": "Owner reads and edits own project; another student is refused read, edit, delete, and export; unassigned reviewer is refused; assigned reviewer reads but cannot delete; operator manages accounts but cannot edit content; expired and logged-out sessions are refused. All use synthetic data and run in CI.",
        "explanation": "Covering roles, ownership, and session state together catches the interactions where leaks hide."
      }
    ],
    "misconceptions": [
      "Passing functional tests proves security. Denied access needs its own deliberate tests.",
      "Security testing means attacking live services. Test your own systems with authorisation and synthetic data.",
      "A clean scanner report means the app is safe. Tools miss your specific ownership rules."
    ],
    "transfer": "Choose a feature you own. Write five denial tests from its matrix, run them against a test build, and record expected versus actual results.",
    "recap": [
      "Security testing proves refusals: denied access, invalid input, expired sessions.",
      "Derive cases from the authorisation matrix and threat model.",
      "Keep denial tests as a regression suite inside a secure SDLC.",
      "Next, incident response prepares for the day a control fails anyway."
    ]
  },
  "cybersecurity-10": {
    "prerequisites": ["Security testing and regression suites", "Backups, logs, and deployment tokens"],
    "sections": [
      {
        "heading": "Prepare before anything goes wrong",
        "explanation": "At 11 pm before a Monday deadline, a deployment token appears in a public repository. Panic is understandable, but the response should already be written. Incident response is the organised handling of a security event: prepare, identify, contain, recover, and review. Preparation means knowing who to contact, where logs live, how backups restore, and how credentials are revoked, before you need them under pressure. A one-page checklist kept with the project beats improvisation, especially for a small team or a solo student developer.",
        "checkpoint": "What four things should be ready before any incident happens?"
      },
      {
        "heading": "Identify and contain first",
        "explanation": "Confirm what happened using logs and records, separating fact from guesswork. Then contain: revoke or rotate the exposed credential, invalidate affected sessions, disable the compromised account or feature, and block the path being abused. Containment may interrupt service briefly, which is usually better than continued exposure. Preserve evidence as you go: save relevant logs with timestamps, note actions taken and when, and avoid wiping systems before you understand scope. Do not speculate publicly about cause or impact while facts are still being established.",
        "checkpoint": "Why revoke a leaked token before investigating who used it?"
      },
      {
        "heading": "Recover safely and verify",
        "explanation": "Recovery means returning to a known-good state: restore from clean backups if data was altered, issue fresh credentials, patch the entry point, and re-run security tests, including denial cases, before restoring full service. Verify with checks that would have caught the problem: the old token must fail, affected accounts must behave normally, and monitoring must show no continued abuse. Communicate with affected users and stakeholders according to your obligations, plainly stating what is known, what was done, and what users should do, without minimising or exaggerating.",
        "checkpoint": "What must be verified before declaring recovery complete?"
      },
      {
        "heading": "Review and improve the system",
        "explanation": "After service is stable, hold a blameless review: how did the exposure happen, why did controls not prevent or detect it sooner, and what changes follow? Actions might include secret scanning in version control, shorter-lived tokens, least-privilege deployment accounts, better log alerts, or a new regression test. Assign owners and dates, and update the checklist with what you learned. The course closes here: principles, threat modelling, authentication, authorisation, and testing all feed this moment, and each incident should leave the system stronger than it was.",
        "checkpoint": "Name two preventive changes a token leak review might produce."
      }
    ],
    "workedExamples": [
      {
        "title": "Exposed deployment token",
        "prompt": "A deployment token was committed to a public repository. Walk through the response.",
        "reasoning": ["The token must be treated as compromised from the moment of exposure.", "Containment is revocation and rotation, before deeper investigation.", "Logs show whether it was used and what it touched."],
        "solution": "Revoke the token immediately, issue a new one through the secret store, check logs for use, remove the secret from history as hygiene, add secret scanning, and verify deployments work with only the new token.",
        "result": "The exposed credential is useless, scope is known, and recurrence is harder.",
        "whyItWorks": "Speed of revocation limits damage while evidence guides the rest."
      },
      {
        "title": "Spot and fix: deleting the commit only",
        "prompt": "A developer deletes the commit containing a token and considers the incident closed. Find the mistake.",
        "reasoning": ["Copies may already exist; deletion does not unexpose a secret.", "The token remains valid until revoked, whoever holds it.", "No log review means scope and misuse stay unknown."],
        "solution": "Revoke and rotate the token first, review logs for affected access, then clean history, add scanning and least-privilege scoping, and record the incident and lessons.",
        "result": "The credential is dead, impact is understood, and prevention is in place.",
        "whyItWorks": "Response targets the live risk, not just the visible artefact."
      }
    ],
    "guided": [
      {
        "prompt": "Write an incident checklist for suspected exposure of a deployment token on a student project.",
        "hints": ["Order steps: contain, investigate, recover, communicate, review.", "Include who to notify and where logs and backups live.", "End with verification that the old token fails."],
        "solution": "1. Revoke the token and issue a replacement via the secret store. 2. Preserve and review logs for use and affected resources. 3. Rotate related secrets and invalidate suspicious sessions. 4. Notify the team and affected users factually. 5. Verify old token refusal and normal service. 6. Add secret scanning, least-privilege scope, and update this checklist.",
        "explanation": "A written order prevents the common failure of investigating while exposure continues."
      }
    ],
    "misconceptions": [
      "Deleting a leaked secret fixes the leak. Only revocation makes it useless.",
      "Incident response starts when something breaks. Preparation is the first phase.",
      "Staying silent is always safest. Affected people need timely, factual communication."
    ],
    "transfer": "Write a one-page incident checklist for a project you maintain: contacts, log locations, revocation steps, backup restore, and communication draft. Test the restore.",
    "recap": [
      "Prepare contacts, logs, backups, and revocation steps in advance.",
      "Identify facts, contain exposure, and preserve evidence before recovery.",
      "Recover to a verified known-good state and communicate plainly.",
      "This closes the course: apply these habits to every system you build from here."
    ]
  },
  "sw-architecture-1": {
    "prerequisites": [
      "Basic client and server ideas",
      "What a database table stores"
    ],
    "sections": [
      {
        "heading": "Start from a real failure",
        "explanation": "Course registration opens at 9 a.m. and the portal slows to a crawl, then shows another student a wrong timetable. Software architecture is the set of important structures, responsibilities, relationships and decisions that shape how a system behaves under load, change and failure. It is not the folder layout or the framework logo.",
        "checkpoint": "Name one failure that architecture, not a single line of code, must prevent."
      },
      {
        "heading": "Boundaries and responsibilities",
        "explanation": "A boundary separates parts with different responsibilities, owners or trust levels. In a small course portal, accounts, courses and progress can be modules inside one application, sharing one relational database. Each module owns its rules: accounts verify identity, courses define offerings, progress records completion. Clear ownership stops every part editing every table.",
        "checkpoint": "Which module should own the rule that a student cannot register twice for one course?"
      },
      {
        "heading": "Constraints before fashion",
        "explanation": "Choose boundaries from requirements and constraints: team size, budget, deadlines, data sensitivity and expected load. Example numbers only: if 5,000 students each make 6 requests in 10 minutes, average load is 30,000 divided by 600 seconds, which is 50 requests per second, with peaks above the average. That estimate, not fashion, sizes the design.",
        "code": "students = 5000\nrequests_each = 6\nseconds = 10 * 60\nprint(students * requests_each / seconds)",
        "output": "50.0 requests per second on average",
        "checkpoint": "Recalculate the average if each student makes 12 requests instead of 6."
      },
      {
        "heading": "Coupling and cohesion",
        "explanation": "Coupling means how much one part depends on another part's internal details. Cohesion means how closely the work inside one part belongs together. Aim for high cohesion inside a module and low coupling between modules, through small explicit interfaces. Then changing how progress is stored does not force changes in account screens.",
        "checkpoint": "Give one example of tight coupling between a timetable screen and a database table."
      }
    ],
    "workedExamples": [
      {
        "title": "Sketching a course portal context",
        "prompt": "Draw the context for a small course portal used by students and lecturers, with email notifications.",
        "reasoning": [
          "List external actors first: student, lecturer, email provider.",
          "Place one portal application and one relational database inside the boundary.",
          "Label each arrow with what crosses it, such as login, results, or email."
        ],
        "solution": "Student and lecturer browsers talk to the portal application. The application reads and writes the database, and sends notification requests to the email provider. No browser touches the database directly.",
        "result": "A context diagram that shows who is outside, what is inside, and which flows cross the boundary.",
        "whyItWorks": "It exposes trust and dependency questions early, before anyone debates internal classes."
      },
      {
        "title": "Spot and fix: microservices for a tiny team",
        "prompt": "A two-person team splits a hostel allocation tool into nine separately deployed services, each with its own database, before any student uses it. Spot the mistake and fix it.",
        "reasoning": [
          "Nine deployments mean nine pipelines, logs, and failure modes for two people.",
          "Cross-service allocation rules now need network calls and partial-failure handling.",
          "Nothing in the requirements yet demands independent scaling or separate teams."
        ],
        "solution": "Build one application with modules for applications, rooms and payments, one database, and clear module interfaces. Split a module out only when load, team ownership or release needs prove it necessary.",
        "result": "The same boundaries, far less operational cost, and allocation stays in one transaction.",
        "whyItWorks": "Boundaries give most of the benefit; distribution is a separate, expensive decision."
      }
    ],
    "guided": [
      {
        "prompt": "Sketch a context diagram for a results-checking portal and explain two boundaries.",
        "hints": [
          "Start with actors: student, exams officer, maybe a payment provider.",
          "Decide what must never be reachable directly from a browser.",
          "For each boundary, state what it protects or separates."
        ],
        "solution": "Students and exams officers use the portal application; only the application reaches the results database, and only it calls the payment provider. Boundary one separates untrusted browsers from stored results. Boundary two separates payment details from academic records, so a portal bug cannot expose card data.",
        "explanation": "Each boundary has a stated purpose, which is what makes it an architecture decision rather than a drawing habit."
      }
    ],
    "misconceptions": [
      "Architecture means choosing a famous pattern or framework before understanding the problem.",
      "More separately deployed parts always means a more professional system.",
      "A diagram with many boxes proves the design is complete, even with unlabelled arrows."
    ],
    "transfer": "Take a system you use weekly. List its likely modules, one rule each module owns, and one boundary you would defend in a design review, with your reason.",
    "recap": [
      "Architecture is the important structures, responsibilities, relationships and decisions in a system.",
      "Boundaries follow requirements and constraints such as load, team size and trust, not fashion.",
      "High cohesion inside modules and low coupling between them keeps change local.",
      "Next, quality attributes turn vague hopes like fast and secure into measurable scenarios."
    ]
  },
  "sw-architecture-2": {
    "prerequisites": [
      "Architecture boundaries from lesson 1",
      "Percentages and simple averages"
    ],
    "sections": [
      {
        "heading": "Fast is not a requirement",
        "explanation": "During hostel allocation, students say the portal is slow, but slow compared with what, for whom, and under what load? A quality attribute describes how well a system behaves: performance, availability, security, modifiability or usability. Without numbers and conditions, two engineers can both claim success while students still queue.",
        "checkpoint": "Rewrite 'the portal must be fast' so a tester could prove it false."
      },
      {
        "heading": "Write measurable scenarios",
        "explanation": "A quality scenario states the stimulus, the conditions, and the measurable response. Example: at 100 concurrent readers in a defined test environment, 95 percent of catalogue requests complete within 500 milliseconds. That is a percentile claim: in 2,000 measured requests, at most 100 may exceed 500 milliseconds, because 5 percent of 2,000 is 100.",
        "code": "requests = 2000\nallowed_over = requests * 0.05\nprint(allowed_over)",
        "output": "100.0 requests may exceed 500 milliseconds",
        "checkpoint": "How many of 4,000 requests may exceed the limit under the same 95 percent rule?"
      },
      {
        "heading": "Availability and security scenarios",
        "explanation": "Availability also needs arithmetic. Example: 99.9 percent availability over a 30-day month allows about 43.2 minutes of downtime, since the month has 43,200 minutes and 0.1 percent of that is 43.2. A security scenario might state that an unauthenticated request for another student's result is always rejected and logged, with zero successes in testing.",
        "checkpoint": "How much downtime does 99.5 percent allow in the same 30-day month?"
      },
      {
        "heading": "Attributes trade against each other",
        "explanation": "Quality attributes compete. Stronger security checks can add latency. Higher availability can cost more servers and testing. Easier modifiability can mean more interfaces to maintain. Architecture work is choosing which attributes matter most for this system, writing scenarios for them, and accepting the cost openly instead of promising everything.",
        "checkpoint": "Which attribute would you protect first for a results portal, and which would you relax?"
      }
    ],
    "workedExamples": [
      {
        "title": "Three scenarios for a student portal",
        "prompt": "Write measurable scenarios for performance, availability and security for course registration.",
        "reasoning": [
          "Performance needs load, percentile and time limit together.",
          "Availability needs a period and an allowed downtime budget.",
          "Security needs an attacker action and an expected rejection."
        ],
        "solution": "Performance: at 100 concurrent readers, 95 percent of catalogue requests finish within 500 milliseconds. Availability: registration stays available 99.9 percent of the registration week, about 10 minutes of allowed downtime. Security: a logged-in student requesting another student's enrolment record always receives a rejection and the attempt is logged.",
        "result": "Each scenario can be tested, monitored, and argued about with evidence.",
        "whyItWorks": "Conditions plus numbers turn opinions into engineering targets."
      },
      {
        "title": "Spot and fix: an untestable promise",
        "prompt": "A proposal promises '99.99 percent uptime, instant responses, and bank-grade security' for a departmental portal with one server and no monitoring. Spot the mistakes and fix them.",
        "reasoning": [
          "No period, load, percentile or test environment is stated for any claim.",
          "One server cannot survive its own failure, whatever the percentage says.",
          "'Bank-grade' names no control that anyone can test."
        ],
        "solution": "Replace slogans with scenarios the team can afford: for example 99.5 percent availability in term time, 95 percent of page requests under 800 milliseconds at stated load, and named controls such as hashed passwords, authorisation checks and audit logs.",
        "result": "Honest targets the design and budget can actually meet.",
        "whyItWorks": "A measurable modest target protects students better than an impressive untestable one."
      }
    ],
    "guided": [
      {
        "prompt": "Write three measurable quality scenarios for a student portal covering performance, modifiability and usability.",
        "hints": [
          "Give each scenario a stimulus, conditions and a measurable response.",
          "For modifiability, name a change and a time or effort limit.",
          "For usability, name a task, a user group and a success rate."
        ],
        "solution": "Performance: at 100 concurrent readers, 95 percent of catalogue requests finish within 500 milliseconds. Modifiability: adding a new course category touches only the courses module and its tests, within one working day. Usability: at least 9 of 10 first-time students complete registration unaided within 5 minutes in a moderated test.",
        "explanation": "Each scenario can fail clearly, which is exactly what makes it useful for design decisions."
      }
    ],
    "misconceptions": [
      "A quality attribute is satisfied because the chosen framework advertises it.",
      "Average response time alone describes user experience, hiding the slowest requests.",
      "Every attribute can be maximised at once if the team works harder."
    ],
    "transfer": "Pick a campus system and write one scenario each for performance, availability and security. Include load, period or attacker action, and show any arithmetic you use.",
    "recap": [
      "Quality attributes describe how well a system behaves, not only what it does.",
      "A scenario needs stimulus, conditions and a measurable response.",
      "Percentiles and downtime budgets make claims testable with simple arithmetic.",
      "Next, requirements and decisions records capture why a design was chosen."
    ]
  },
  "sw-architecture-3": {
    "prerequisites": [
      "Measurable quality scenarios",
      "Relational tables and uniqueness"
    ],
    "sections": [
      {
        "heading": "Decisions evaporate without records",
        "explanation": "Six months after launch, a new developer asks why progress is stored on the server instead of the phone, and nobody remembers. An architecture decision record, or ADR, captures one significant decision: its context, the alternatives considered, the choice, and the consequences. It preserves reasoning, not just the final answer.",
        "checkpoint": "What question would an ADR answer that code comments usually cannot?"
      },
      {
        "heading": "Requirements drive the choice",
        "explanation": "Start from requirements, especially quality scenarios and hard constraints. Example: enrolment must never duplicate, and every enrolment must reference a real student and course. That favours a relational database, where a unique constraint and foreign keys enforce both rules in storage, over a document store where the application must police them alone.",
        "checkpoint": "Which requirement would push you away from a relational database, if any?"
      },
      {
        "heading": "Write the ADR honestly",
        "explanation": "A useful ADR is short: title, status, context, options, decision, consequences, and what would trigger a revisit. Consequences include costs, such as needing migrations when the schema changes. Recording rejected options matters, because a future team may revisit them when assumptions change, for example when offline use becomes essential.",
        "code": "ADR 004: Store progress on the server\nStatus: accepted\nContext: students switch phones; results must agree\nOptions: local-only, server writes, local plus sync\nDecision: server writes with queued retries\nConsequences: needs connectivity; one source of truth\nRevisit if: offline use becomes a requirement",
        "output": "A one-page record a new developer can read in minutes",
        "checkpoint": "Name one assumption in your last project that could change within a year."
      },
      {
        "heading": "Decisions have owners and expiry",
        "explanation": "An ADR is not a law forever. Give it an owner, a date, and review triggers such as load growth, a new regulation, or repeated incidents. When a decision changes, write a new ADR that supersedes the old one instead of silently editing history, so the team can see how thinking evolved.",
        "checkpoint": "Why keep a superseded ADR instead of deleting it?"
      }
    ],
    "workedExamples": [
      {
        "title": "ADR: relational store for enrolments",
        "prompt": "Decide between a relational database and a document store for course enrolment, and record it.",
        "reasoning": [
          "Central rules: no duplicate enrolment, enrolments reference real students and courses.",
          "Relational constraints enforce both rules even if application code has a bug.",
          "Document storage is flexible, but the application must enforce integrity itself."
        ],
        "solution": "Decision: use a relational database with a unique constraint on student plus course, and foreign keys to students and courses. Consequences: schema changes need migrations; reporting queries stay straightforward. Revisit if enrolment data becomes mostly unstructured documents.",
        "result": "Integrity is enforced where the data lives, not only in one code path.",
        "whyItWorks": "The choice follows the hardest requirement, not tool popularity."
      },
      {
        "title": "Spot and fix: deciding by fashion",
        "prompt": "A team chooses a document store for hostel payments because a blog called it modern, then discovers duplicate payments and payments pointing at deleted rooms. Spot the mistake and fix it.",
        "reasoning": [
          "The decision started from fashion, not from payment integrity requirements.",
          "No alternatives or consequences were recorded, so nobody challenged it.",
          "Duplicate and orphaned payments are exactly what constraints prevent."
        ],
        "solution": "Pause, write the requirements, and record an ADR comparing both stores. For payments, choose relational storage with unique payment references and foreign keys, or add equivalent enforced checks and tests if staying with documents.",
        "result": "Integrity rules become explicit and testable instead of hoped for.",
        "whyItWorks": "An ADR forces the hard requirement into the open before data is at risk."
      }
    ],
    "guided": [
      {
        "prompt": "Write an ADR for local-first progress versus immediate server writes in a learning app.",
        "hints": [
          "State the context: connectivity, device switching, and who trusts the record.",
          "Compare both options against consistency, offline use and complexity.",
          "End with consequences and a revisit trigger."
        ],
        "solution": "Context: students lose connectivity and switch phones, but lecturers need trustworthy completion records. Local-first works offline but risks conflicts and lost devices. Server writes give one source of truth but fail offline. Decision: save locally, sync to the server when online, server record wins on conflict. Revisit if sync conflicts exceed a small agreed rate.",
        "explanation": "The decision balances offline reality against record trust, and names when to reopen it."
      }
    ],
    "misconceptions": [
      "An ADR is bureaucracy, so decisions should live only in chat messages.",
      "Recording a decision means it can never be changed later.",
      "The best database is whichever one the team used most recently."
    ],
    "transfer": "Write an ADR for a real choice in a project you know: context, two options, decision, consequences, and one trigger that would make you revisit it.",
    "recap": [
      "An ADR records context, alternatives, choice and consequences for one decision.",
      "Hard requirements such as uniqueness and referential integrity should drive storage choices.",
      "Supersede old ADRs instead of erasing them, and name revisit triggers.",
      "Next, layered architecture separates presentation, policy and persistence."
    ]
  },
  "sw-architecture-4": {
    "prerequisites": [
      "Modules and boundaries",
      "HTTP routes and database queries"
    ],
    "sections": [
      {
        "heading": "One file that does everything",
        "explanation": "A registration route reads the form, checks prerequisites, calculates fees, writes three tables and builds HTML. Any change risks breaking everything, and testing one rule needs the whole stack. Layered architecture separates concerns into layers, commonly presentation, application policy and persistence, so each kind of change has an obvious home.",
        "checkpoint": "Which part of that route is policy, and which part is presentation?"
      },
      {
        "heading": "What each layer owns",
        "explanation": "Presentation handles input format and display. The application layer owns policy: who may register, prerequisite rules, fee calculation. Persistence stores and retrieves records through repositories, which are objects that hide storage details behind methods like findEnrolment. A route validates input shape, calls a registration service, and the service uses a repository.",
        "checkpoint": "Where should the rule 'a student needs the prerequisite grade' live?"
      },
      {
        "heading": "Dependencies point one way",
        "explanation": "Layers only help if dependencies are controlled: presentation may call application services, services may call repositories, but persistence must not call presentation, and screens must not query tables directly. Interfaces between layers are contracts: method names, inputs, outputs and error meanings that other layers can rely on without seeing internals.",
        "code": "route -> registrationService.register(studentId, courseId)\nservice -> enrolmentRepository.save(enrolment)\nrepository -> INSERT INTO enrolments ...",
        "output": "Each layer calls only the layer beneath it",
        "checkpoint": "What breaks if a screen reads database columns directly?"
      },
      {
        "heading": "Layers cost something too",
        "explanation": "Extra layers are useful only when they clarify responsibility. A tiny script with five pass-through layers adds files without adding clarity, and every new field must be copied through each layer. Add a layer when it isolates a real concern, such as storage technology or external payments, not to look enterprise.",
        "checkpoint": "Name a layer you would remove from a small class project, and why."
      }
    ],
    "workedExamples": [
      {
        "title": "Three layers for a task manager",
        "prompt": "Design presentation, application and persistence layers for a personal task manager, with contracts.",
        "reasoning": [
          "Presentation: screens and routes that validate title length and due-date format.",
          "Application: a task service enforcing ownership and completion rules.",
          "Persistence: a repository with create, listByOwner and markDone methods."
        ],
        "solution": "Routes call taskService.createTask(ownerId, title, dueDate), which checks ownership rules and calls taskRepository.create(task). The repository returns a task object, never raw rows, so screens depend on the contract, not column names.",
        "result": "Rules are testable without a browser or a real database.",
        "whyItWorks": "Each layer can change internally while its contract stays stable."
      },
      {
        "title": "Spot and fix: database rows leak to the UI",
        "prompt": "A results screen receives raw database rows, including internal flags and a password hash column added by a join, and formats them directly. Spot the mistake and fix it.",
        "reasoning": [
          "The screen now depends on column names, so schema changes break display code.",
          "Internal and sensitive fields travel further than they should.",
          "Formatting rules and storage details are tangled together."
        ],
        "solution": "Have the service return a small result view object with only course code, title and grade. The repository maps rows to domain objects, and the service maps those to what the screen may see.",
        "result": "The UI depends on a stable, safe contract instead of table shape.",
        "whyItWorks": "Mapping at the boundary stops both breakage and accidental data exposure."
      }
    ],
    "guided": [
      {
        "prompt": "A fee-checking feature must show whether a student may register. Place each responsibility in a layer and define the contracts.",
        "hints": [
          "Separate input validation, eligibility policy and data access.",
          "Name the service method, its inputs and its possible outcomes.",
          "Decide what the screen receives: raw rows or a small view object."
        ],
        "solution": "Presentation validates the student identifier format and displays the outcome. The application service checkEligibility(studentId, term) applies fee and prerequisite policy and returns eligible or a list of reasons. Repositories fetch payments and results. The screen receives only the eligibility result and reasons, never payment rows.",
        "explanation": "Policy sits in one testable place, and sensitive payment data stays behind the service boundary."
      }
    ],
    "misconceptions": [
      "Layered architecture means every feature needs exactly the same number of layers.",
      "A repository is just a place to paste SQL where screens can also reach it.",
      "If code is in separate folders, dependencies are automatically controlled."
    ],
    "transfer": "Take a feature you have built. List its presentation, policy and persistence responsibilities, then find one dependency that points the wrong way and describe the fix.",
    "recap": [
      "Layers separate presentation, application policy and persistence concerns.",
      "Dependencies should point one way, through explicit interface contracts.",
      "Repositories hide storage; screens receive view objects, not raw rows.",
      "Next, modular systems draw boundaries around capabilities, not only technical layers."
    ]
  },
  "sw-architecture-5": {
    "prerequisites": [
      "Layered architecture",
      "Coupling and cohesion"
    ],
    "sections": [
      {
        "heading": "Layers alone do not bound features",
        "explanation": "A portal can have perfect layers and still tangle accounts, courses and payments in every service. Modular systems divide by capability: each module encapsulates a cohesive responsibility, such as accounts or courses, and exposes an explicit interface. Inside a module there may still be layers; the module boundary is about ownership of rules and data.",
        "checkpoint": "Which capability owns the rule for refunding a hostel fee?"
      },
      {
        "heading": "The modular monolith",
        "explanation": "A modular monolith deploys modules together as one application while enforcing boundaries between them. Accounts and courses are separate modules with controlled data access: courses asks accounts 'is this student active?' through an interface instead of reading account tables. You get clear boundaries without network overhead, distributed transactions or nine deployments.",
        "code": "courses module -> accounts.isActive(studentId)\ncourses module -> coursesRepository (own tables only)\naccounts module -> accountsRepository (own tables only)",
        "output": "Modules cooperate through interfaces, not shared tables",
        "checkpoint": "What does courses lose by not reading account tables directly?"
      },
      {
        "heading": "Permitted dependencies, written down",
        "explanation": "Boundaries decay unless permitted dependencies are listed and checked. Write them plainly: registration may depend on accounts and courses; accounts depends on nothing else; payments may depend on accounts but not on courses. Cycles, where two modules depend on each other, signal a boundary drawn in the wrong place or a missing shared concept.",
        "checkpoint": "Why is a dependency cycle between payments and registration a warning sign?"
      },
      {
        "heading": "When services earn their cost",
        "explanation": "Distributed services help when teams must deploy independently, parts scale very differently, or failure isolation is worth paying for. They cost network latency, partial failures, data consistency work and far more operations. For most student and early-stage systems, a modular monolith is the honest default; split later with evidence.",
        "checkpoint": "Name evidence that would justify splitting payments into its own service."
      }
    ],
    "workedExamples": [
      {
        "title": "Module boundaries for a portal",
        "prompt": "Propose modules and permitted dependencies for accounts, courses, registration and notifications.",
        "reasoning": [
          "Each module owns its tables and rules; others use its interface.",
          "Registration needs student status and course capacity, so it depends on accounts and courses.",
          "Notifications should react to events, not be called by everyone directly."
        ],
        "solution": "Modules: accounts, courses, registration, notifications. Registration depends on accounts and courses. Notifications depends on none of them; it consumes registration-confirmed events. Accounts and courses depend on no other module. No module reads another module's tables.",
        "result": "A dependency list a reviewer can check against the code.",
        "whyItWorks": "Acyclic, explicit dependencies keep modules replaceable and testable."
      },
      {
        "title": "Spot and fix: a monolith in name only",
        "prompt": "One application contains accounts, courses and payments folders, but every folder queries every table and imports internal helpers from the others. Spot the mistake and fix it.",
        "reasoning": [
          "Folder names are not boundaries when data access is unrestricted.",
          "Any schema change can break distant features without warning.",
          "Ownership of rules is unclear, so fixes land in random places."
        ],
        "solution": "Give each module ownership of its tables, expose a small public interface, forbid cross-module table access, and add a simple check, such as import rules in review or tooling, that fails when boundaries are crossed.",
        "result": "The same single deployment, but with real, enforceable boundaries.",
        "whyItWorks": "Encapsulation, not deployment count, is what makes a system modular."
      }
    ],
    "guided": [
      {
        "prompt": "Propose module boundaries for a hostel allocation system and list permitted dependencies.",
        "hints": [
          "Group by capability: applications, rooms, payments, notifications.",
          "Decide which module owns room capacity and allocation rules.",
          "Check your dependency list for cycles."
        ],
        "solution": "Applications owns student applications, rooms owns room capacity, allocation owns matching rules and depends on applications and rooms, payments depends on allocation outcomes through an interface, notifications consumes events. No module reads another's tables, and no dependency cycle exists.",
        "explanation": "Allocation policy sits in one owner, while data ownership stays with each capability."
      }
    ],
    "misconceptions": [
      "A monolith is automatically badly structured, and services are automatically modular.",
      "Modules should share tables freely because they deploy together.",
      "Splitting into services removes the need for clear boundaries."
    ],
    "transfer": "Draw modules for a system you know, list permitted dependencies, and mark any cycle. For one cycle, propose how you would break it, naming which module should own the shared rule and which interface would replace the direct dependency between the two modules involved.",
    "recap": [
      "Modules encapsulate cohesive capabilities behind explicit interfaces.",
      "A modular monolith gives boundaries without network and operations overhead.",
      "Permitted dependencies should be written, acyclic and checked.",
      "Next, client-server systems add the network, with its delays and failures."
    ]
  },
  "sw-architecture-6": {
    "prerequisites": [
      "HTTP requests and responses",
      "Timeouts and retries at a basic level"
    ],
    "sections": [
      {
        "heading": "The network is not a function call",
        "explanation": "A student taps Register, the spinner runs, then the connection drops. Did registration happen? In client-server systems, a client requests services and presents results, while servers enforce shared rules and coordinate persistent state. Unlike a local function call, a network request can fail, be delayed, or succeed without the client hearing back.",
        "checkpoint": "Why is 'no response' different from 'the server said no'?"
      },
      {
        "heading": "Design request states explicitly",
        "explanation": "Every request needs designed states: idle, sending, succeeded, failed safely, and unknown. The unknown state matters most for writes: the server may have committed before the reply was lost. The interface should say 'checking your registration' and query status, rather than inviting a second tap that creates a duplicate.",
        "code": "states: idle -> sending -> confirmed\n                       -> rejected (server said no)\n                       -> unknown (no reply; check status)",
        "output": "Unknown is a designed state, not an error message",
        "checkpoint": "What should the button do while a registration request is unknown?"
      },
      {
        "heading": "Timeouts, retries and idempotency",
        "explanation": "Set explicit timeouts so clients do not wait forever. Retrying a safe read, such as a catalogue GET, is fine. Retrying a write needs idempotency, meaning repeating the same request has the same effect as doing it once, usually via a client-generated idempotency key the server records. Without that, each retry can create another enrolment or payment.",
        "checkpoint": "Which is safe to retry blindly: GET catalogue, or POST payment? Why?"
      },
      {
        "heading": "Payloads and pagination protect clients",
        "explanation": "Response size is an architecture concern, especially on slow connections. Example numbers: a catalogue of 200 courses at about 2 kilobytes each is roughly 400 kilobytes, while one page of 20 courses is about 40 kilobytes. Paginating and returning only needed fields makes the portal usable on modest phones and data plans.",
        "checkpoint": "How large is a page of 50 courses at the same example size?"
      }
    ],
    "workedExamples": [
      {
        "title": "Request states for enrolment",
        "prompt": "Define client states and API behaviour for course enrolment on an unreliable connection.",
        "reasoning": [
          "Separate confirmed, rejected and unknown outcomes in the interface.",
          "Give each enrolment attempt an idempotency key generated by the client.",
          "On unknown, query enrolment status before allowing another attempt."
        ],
        "solution": "The client sends POST enrolments with an idempotency key. A confirmed reply shows success; a conflict reply explains the duplicate; a timeout moves to unknown, disables the button, and polls status. The server stores the key so a retried POST returns the original result.",
        "result": "No duplicate enrolments from double taps or lost replies.",
        "whyItWorks": "Idempotency plus an unknown state handles the failure the network guarantees."
      },
      {
        "title": "Spot and fix: retrying a non-idempotent POST",
        "prompt": "An app automatically retries a failed payment POST three times with no idempotency key, and a student is charged twice after a lost reply. Spot the mistake and fix it.",
        "reasoning": [
          "The first POST may have succeeded; only the reply was lost.",
          "Each retry is a brand-new payment as far as the server knows.",
          "Automatic retry turned a network hiccup into a money problem."
        ],
        "solution": "Send an idempotency key with the payment, have the server record key plus outcome, and return the stored outcome on repeats. Retry only with the same key, or check payment status first.",
        "result": "Retries become safe: one payment, however many attempts.",
        "whyItWorks": "Idempotency makes the effect happen once even when delivery happens more than once."
      }
    ],
    "guided": [
      {
        "prompt": "Define request states for a course enrolment screen and its API, including a lost reply.",
        "hints": [
          "List idle, sending, confirmed, rejected and unknown states.",
          "Decide what the server stores to make retries safe.",
          "Say what the student sees in the unknown state."
        ],
        "solution": "Idle: button enabled. Sending: button disabled, spinner shown. Confirmed: success message with course details. Rejected: server reason shown, such as course full. Unknown: message says the result is being checked, the client queries status using the idempotency key, and the server returns the original outcome instead of enrolling again.",
        "explanation": "Every network outcome has a designed response, so uncertainty never becomes duplication."
      }
    ],
    "misconceptions": [
      "If a request times out, the server definitely did not process it.",
      "Retrying any request three times is a safe default.",
      "The client can enforce shared rules alone because its code is hidden in the app."
    ],
    "transfer": "Choose a write operation in an app you use. Describe its unknown state, how retries stay safe, and what the user should see while status is checked.",
    "recap": [
      "Clients present; servers enforce shared rules and own persistent state.",
      "Network requests can fail, delay, or succeed without a reply reaching the client.",
      "Retry reads freely; retry writes only with idempotency or a status check.",
      "Next, event-driven architecture decouples parts that react to facts."
    ]
  },
  "sw-architecture-7": {
    "prerequisites": [
      "Client-server request states",
      "Idempotency keys"
    ],
    "sections": [
      {
        "heading": "When everyone calls everyone",
        "explanation": "Registration succeeds, then the code must update metrics, send email, notify the lecturer and refresh a dashboard. Each new reaction edits the registration path, and a slow email provider slows registration. Event-driven architecture lets a producer publish a fact that occurred, such as enrolment-created, and interested consumers react independently.",
        "checkpoint": "What fact does enrolment-created state, in past tense?"
      },
      {
        "heading": "Events, producers and consumers",
        "explanation": "An event describes something that already happened, with an identifier, a type, a timestamp and the needed data. Producers and consumers are decoupled: registration does not know who listens. That freedom helps change, but debugging now means tracing an event across parts instead of reading one call stack.",
        "code": "{\n  \"eventId\": \"evt_9f31\",\n  \"type\": \"enrolment.created\",\n  \"occurredAt\": \"2026-12-13T09:00:00Z\",\n  \"studentId\": \"stu_1042\",\n  \"courseId\": \"csc301\"\n}",
        "output": "One fact, identified so duplicates can be recognised",
        "checkpoint": "Why should an event say enrolment-created, not create-enrolment?"
      },
      {
        "heading": "Delivery is at-least-once, so deduplicate",
        "explanation": "Many event systems deliver at-least-once: a message may arrive more than once, and order may vary. Consumers must therefore be idempotent. A metrics consumer that counts enrolments should record processed event identifiers and ignore repeats, so a duplicate enrolment-created event never increases the count twice.",
        "checkpoint": "What happens if the metrics consumer counts first and records the identifier later?"
      },
      {
        "heading": "Eventual consistency, stated plainly",
        "explanation": "Eventual consistency means parts may disagree briefly, then converge: registration is confirmed while the dashboard count lags by seconds. That is acceptable for metrics and email, dangerous for seat capacity, where two students must not take the last place. Choose per rule: strong consistency where correctness is immediate, events where delay is tolerable.",
        "checkpoint": "Which portal numbers may lag, and which must never lag?"
      }
    ],
    "workedExamples": [
      {
        "title": "Deduplicating enrolment metrics",
        "prompt": "An enrolment-created event updates aggregate metrics, but delivery may duplicate it. Design the consumer.",
        "reasoning": [
          "Each event carries a unique eventId chosen by the producer.",
          "The consumer stores processed identifiers with the count update in one transaction.",
          "A repeat delivery finds its identifier already stored and does nothing."
        ],
        "solution": "On receiving an event, the consumer checks its processed-events table. If the identifier is absent, it inserts it and increments the course count in the same transaction. If present, it acknowledges and skips. Example: three deliveries of one event still produce a count increase of one.",
        "result": "Metrics stay correct under duplicate delivery.",
        "whyItWorks": "Recording identity with the effect makes processing idempotent."
      },
      {
        "title": "Spot and fix: assuming exactly-once delivery",
        "prompt": "A team builds a payment-receipt consumer that sends a receipt per delivery, assuming each event arrives exactly once. Students receive three receipts. Spot the mistake and fix it.",
        "reasoning": [
          "At-least-once delivery makes duplicates normal, not exceptional.",
          "The consumer kept no record of events already handled.",
          "Side effects like email cannot be unsent after a duplicate."
        ],
        "solution": "Store processed event identifiers before or with the side effect, check them on every delivery, and make the receipt record unique per payment. Test by delivering the same event twice and asserting one receipt.",
        "result": "Duplicate deliveries become harmless no-ops.",
        "whyItWorks": "Designing for duplicates is cheaper than apologising for them."
      }
    ],
    "guided": [
      {
        "prompt": "Design an event payload and deduplication strategy for hostel room allocation.",
        "hints": [
          "Name the event as a past-tense fact with a unique identifier.",
          "Include only data consumers need, not the whole student record.",
          "State how a consumer ignores a second delivery."
        ],
        "solution": "Event room.allocated carries eventId, occurredAt, studentId, roomId and term. The notifications consumer records processed eventIds in a table with a unique constraint; on delivery it inserts the identifier and sends the message only if the insert succeeds, otherwise it skips. Payloads exclude sensitive fields consumers do not need.",
        "explanation": "Identity plus a unique record turns at-least-once delivery into a once-only effect."
      }
    ],
    "misconceptions": [
      "Events are commands telling other parts what to do next.",
      "A good event system guarantees each event arrives exactly once, in order.",
      "Eventual consistency means data may stay wrong forever, rather than converging once delayed events have been processed by every consumer."
    ],
    "transfer": "Pick a workflow with side effects, such as results release. List two events, their consumers, and how each consumer survives a duplicate delivery, and state what a student would wrongly see if deduplication were missing from that consumer.",
    "recap": [
      "Events state facts that occurred; producers and consumers stay decoupled.",
      "At-least-once delivery means consumers must deduplicate and be idempotent.",
      "Eventual consistency suits metrics and email, not last-seat capacity.",
      "Next, API design makes contracts between clients and servers explicit."
    ]
  },
  "sw-architecture-8": {
    "prerequisites": [
      "HTTP methods and status codes",
      "JSON request and response bodies"
    ],
    "sections": [
      {
        "heading": "An API is a promise",
        "explanation": "A mobile app, a web portal and a partner system all depend on your endpoints. API design defines stable contracts: resource identity, methods, status codes, authentication and pagination. Once clients depend on fields, removing or renaming them breaks real users, so prefer compatible, additive changes and version deliberately when you must break.",
        "checkpoint": "Which change is safer: adding a field, or renaming one?"
      },
      {
        "heading": "Resources, methods and pagination",
        "explanation": "Name resources as nouns: GET /courses lists courses, GET /courses/csc301 reads one, POST /enrolments creates an enrolment. Paginate lists: GET /courses?limit=20 returns one page plus a cursor or page information. Example: 237 courses at limit 20 need 12 pages, because 11 full pages hold 220 and the last page holds 17.",
        "code": "GET /courses?limit=20&cursor=abc123\n200 OK\n{ \"items\": [ ... 20 courses ... ], \"nextCursor\": \"def456\" }",
        "output": "A bounded page, with a way to fetch the next one",
        "checkpoint": "How many pages hold 237 courses at limit 50?"
      },
      {
        "heading": "Status codes that mean something",
        "explanation": "Use codes precisely. 200 means success with a body, 201 means a resource was created, 204 means success with no body. 400 means a malformed request, 401 means not authenticated, 403 means authenticated but not allowed, 404 means not found, 409 means a conflict such as duplicate enrolment, 422 means well-formed but invalid data, and 500 means a server fault. Error bodies should carry a stable code and a human message.",
        "checkpoint": "A student enrols twice in one course. Which code fits, and why not 400?"
      },
      {
        "heading": "Safety: auth, validation, idempotency",
        "explanation": "Authenticate who is calling, authorise what they may do, and validate every input on the server, whatever the client checked. For unsafe retries, accept an idempotency key on POST /enrolments so a repeated submission returns the original enrolment instead of a duplicate or a confusing conflict.",
        "checkpoint": "Why is client-side validation never enough for an API?"
      }
    ],
    "workedExamples": [
      {
        "title": "Endpoints for course registration",
        "prompt": "Specify endpoints and error examples for course registration.",
        "reasoning": [
          "List and read courses with pagination; create enrolments with POST.",
          "Duplicate enrolment is a state conflict, so it returns 409.",
          "Unauthenticated and forbidden cases must differ: 401 versus 403."
        ],
        "solution": "GET /courses?limit=20 returns a page. POST /enrolments with a course identifier and idempotency key returns 201 with the enrolment. A duplicate returns 409 with code already_enrolled. Missing login returns 401; enrolling another student returns 403; an unknown course returns 404.",
        "result": "Clients can react differently to each failure because meanings are stable.",
        "whyItWorks": "Precise codes plus stable error codes make the contract programmable."
      },
      {
        "title": "Spot and fix: 200 for every outcome",
        "prompt": "An API returns 200 with {\"ok\": false} for duplicates, missing logins and server crashes, so clients guess what happened. Spot the mistake and fix it.",
        "reasoning": [
          "Clients and monitors cannot distinguish success, user error and server fault.",
          "Retry logic cannot tell a safe retry from a permanent rejection.",
          "Every client invents its own parsing of the ok flag."
        ],
        "solution": "Return 201 for created enrolments, 409 for duplicates, 401 for missing authentication, 422 for invalid fields and 500 only for server faults, each error with a stable code and message. Keep 200 for successful reads.",
        "result": "Failures become machine-readable and retry decisions become safe.",
        "whyItWorks": "Status codes are part of the contract, not decoration."
      }
    ],
    "guided": [
      {
        "prompt": "Specify endpoints and two error examples for hostel application submission.",
        "hints": [
          "Use noun resources and correct methods.",
          "Include pagination if you list anything.",
          "Choose distinct codes for unauthenticated, duplicate and invalid input."
        ],
        "solution": "POST /hostel-applications with an idempotency key returns 201 and the application. GET /hostel-applications?limit=20 lists the student's applications. Errors: 401 when not logged in, 409 with code application_exists for a second application in one term, and 422 when the preferred block value is not an allowed choice.",
        "explanation": "Each outcome has one clear meaning a client can handle without guessing."
      }
    ],
    "misconceptions": [
      "Returning 200 with an error flag is friendlier for clients.",
      "Pagination is optional because returning every record is simpler.",
      "Renaming a response field is a small change clients will absorb."
    ],
    "transfer": "Design three endpoints for a library or results feature. For each, give method, path, success code, and two error codes with example error bodies.",
    "recap": [
      "APIs are stable contracts; prefer additive, compatible changes.",
      "Paginate lists and bound response sizes from the start.",
      "Use 200, 201, 204, 400, 401, 403, 404, 409, 422 and 500 precisely.",
      "Next, architecture diagrams show these structures to different audiences."
    ]
  },
  "sw-architecture-9": {
    "prerequisites": [
      "Modules, clients and servers",
      "Trust boundaries at a basic level"
    ],
    "sections": [
      {
        "heading": "One diagram cannot answer everything",
        "explanation": "A lecturer, a developer and a security reviewer ask different questions of the same portal. Architecture diagrams work when each serves one audience and one question. Context diagrams show external actors and the system boundary. Container diagrams show deployable parts such as web app, API and database. Sequence diagrams show interaction order over time.",
        "checkpoint": "Which diagram answers 'who can reach our system from outside?'"
      },
      {
        "heading": "Context and container views",
        "explanation": "A context diagram keeps the system as one box, with students, lecturers and external providers around it. A container diagram opens the box: browser application, API service, database, background worker and email provider, each labelled with its technology role and the flows between them. Label trust boundaries, where data crosses from less trusted to more trusted zones.",
        "code": "[Student browser] -> [Portal API] -> [Database]\n                         |\n                         v\n                   [Email provider]\nTrust boundary: everything left of the API is untrusted",
        "output": "Deployable parts and flows, with the boundary named",
        "checkpoint": "Where is the trust boundary between a student browser and the API?"
      },
      {
        "heading": "Sequence diagrams show order and failure",
        "explanation": "A sequence diagram lists participants across the top and messages in time order down the page. It shines for flows like password recovery: request reset, store a hashed token with expiry, send email, submit token, set new password, invalidate sessions. Add the failure branch: an expired token is rejected without revealing whether the account exists.",
        "checkpoint": "Why must the reset response not reveal whether an email is registered?"
      },
      {
        "heading": "Diagrams must stay honest",
        "explanation": "Label every arrow with what flows and in which direction. Date the diagram, name its owner, and update it when the system changes, or it becomes confident fiction. Prefer a small accurate diagram over a grand one nobody maintains. ASCII diagrams in a repository are fine when they are accurate and versioned with the code.",
        "checkpoint": "What makes an old diagram worse than no diagram?"
      }
    ],
    "workedExamples": [
      {
        "title": "Context and sequence for password recovery",
        "prompt": "Create context and sequence views for password recovery with fictional components.",
        "reasoning": [
          "Context: student, portal, email provider; the database stays inside.",
          "Sequence: request, token stored hashed, email sent, token submitted, password changed.",
          "Include expiry and a neutral response for unknown emails."
        ],
        "solution": "Context: student browser talks to the portal; the portal talks to its database and the email provider. Sequence: student requests reset; portal stores a hashed, expiring token; email provider delivers the link; student submits a new password with the token; portal verifies, updates, and invalidates old sessions.",
        "result": "Two small views answer boundary and ordering questions separately.",
        "whyItWorks": "Each diagram has one job, so each stays readable and checkable."
      },
      {
        "title": "Spot and fix: the everything diagram",
        "prompt": "One diagram shows every class, table, server, user role and network cable, with unlabelled arrows crossing everywhere. Nobody can review it. Spot the mistake and fix it.",
        "reasoning": [
          "Mixed abstraction levels hide the boundary and flow questions reviewers ask.",
          "Unlabelled arrows cannot be checked for direction or data sensitivity.",
          "Detail at this scale is stale within weeks."
        ],
        "solution": "Split it: a context diagram for actors and boundary, a container diagram for deployable parts and trust boundaries, and one sequence diagram per risky flow such as password recovery. Label arrows and date each view.",
        "result": "Three answerable diagrams replace one impressive poster.",
        "whyItWorks": "Diagrams earn trust by answering specific questions accurately."
      }
    ],
    "guided": [
      {
        "prompt": "Draw context and container views for a results portal, labelling trust boundaries and data flows.",
        "hints": [
          "Context first: students, exams officers, external providers.",
          "Then open the box: web app, API, database, worker.",
          "Label each arrow with the data that crosses it."
        ],
        "solution": "Context: students and exams officers use the results portal; the portal may call a payment provider. Container view: browser application calls the API over HTTPS; the API reads and writes the database and queues notification jobs for a worker. The trust boundary sits at the API: browsers are untrusted, the database accepts connections only from the API and worker.",
        "explanation": "Reviewers can see who reaches what, and where sensitive results data flows."
      }
    ],
    "misconceptions": [
      "A good architecture diagram shows every internal class and table.",
      "Arrows do not need labels if the boxes are well named.",
      "Diagrams are drawn once at project start and never updated."
    ],
    "transfer": "For a system you know, draw one context view and one sequence view for its riskiest flow. Label trust boundaries, flows, and one failure branch.",
    "recap": [
      "Context shows actors, containers show deployable parts, sequences show order.",
      "Label trust boundaries, data flows and arrow directions.",
      "Small, dated, maintained diagrams beat grand stale ones.",
      "Next, design trade-offs compare options under explicit assumptions."
    ]
  },
  "sw-architecture-10": {
    "prerequisites": [
      "Quality attribute scenarios",
      "Caching at a basic level"
    ],
    "sections": [
      {
        "heading": "Every gain has a price",
        "explanation": "Caching the course catalogue makes pages faster, until a lecturer changes a venue and students see the old room. No architecture optimises every quality attribute. Design trade-offs compare options under explicit assumptions, estimate costs and risks, and measure uncertain claims instead of repeating them.",
        "checkpoint": "Name one gain and one price of caching catalogue data."
      },
      {
        "heading": "Make the comparison arithmetic",
        "explanation": "Example numbers only: suppose 1,000 catalogue requests arrive and a cache serves 900 of them. The hit ratio is 90 percent, and only 100 requests reach the origin server. If a cache hit takes 20 milliseconds and an origin request takes 200, the average is 0.9 times 20 plus 0.1 times 200, which is 38 milliseconds.",
        "code": "hits, total = 900, 1000\nprint(hits / total)          # hit ratio\nprint(0.9 * 20 + 0.1 * 200)  # average milliseconds",
        "output": "0.9 hit ratio; 38.0 milliseconds average",
        "checkpoint": "What is the average if the hit ratio falls to 50 percent?"
      },
      {
        "heading": "Freshness is part of the design",
        "explanation": "A cache without a freshness and invalidation policy is a stale-data generator. Decide how long entries live, what event invalidates them, and which data must never be cached, such as another student's results. Public catalogue data tolerates minutes of staleness; seat counts and balances usually do not.",
        "checkpoint": "Which portal data would you cache, and for how long?"
      },
      {
        "heading": "Compare options on the same criteria",
        "explanation": "List criteria from your quality scenarios: offline support, consistency, cost, operational effort and risk. Score each option against the same criteria with stated assumptions, then record the decision in an ADR. If a performance claim decides the choice, measure it with a small test before committing the whole design.",
        "checkpoint": "Which assumption in a trade-off table most deserves a measurement?"
      }
    ],
    "workedExamples": [
      {
        "title": "Local-first versus server-first progress",
        "prompt": "Compare local-first and server-first learning progress on offline support, consistency and cost.",
        "reasoning": [
          "Local-first: works offline, but conflicts and lost devices threaten the record.",
          "Server-first: one source of truth, but unusable without connectivity.",
          "Hybrid: local queue with server confirmation costs sync complexity."
        ],
        "solution": "For students with unreliable connectivity, choose local saving with queued sync and server records as the trusted copy. Offline support is strong, consistency is eventual with a stated conflict rule, and cost is the sync code plus tests. Record assumptions in an ADR.",
        "result": "A decision tied to stated criteria, not preference.",
        "whyItWorks": "Same-criteria comparison exposes what each option sacrifices."
      },
      {
        "title": "Spot and fix: cache without invalidation",
        "prompt": "A team caches course venues forever to cut database load. Venue changes never appear, and students go to wrong halls. Spot the mistake and fix it.",
        "reasoning": [
          "The cache has no expiry and no invalidation on venue updates.",
          "Speed was measured; staleness harm was never considered.",
          "Users now distrust correct data elsewhere in the portal."
        ],
        "solution": "Give catalogue entries a short lifetime, invalidate the entry when a course or venue changes, and show a last-updated time where staleness matters. Measure hit ratio and origin load after the change to confirm the benefit survives.",
        "result": "Fast reads with bounded, visible staleness.",
        "whyItWorks": "A cache is a consistency decision, not only a performance trick."
      }
    ],
    "guided": [
      {
        "prompt": "Compare caching versus direct database reads for a public course catalogue, with numbers.",
        "hints": [
          "State example request counts and label them as examples.",
          "Compute hit ratio, origin requests and average latency.",
          "Add a freshness rule and name data you would not cache."
        ],
        "solution": "Example: 2,000 requests, 1,800 cache hits gives a 90 percent hit ratio and 200 origin requests. At 20 milliseconds per hit and 200 per origin request, average latency is 38 milliseconds. Entries expire after five minutes and invalidate on course edits. Student-specific results are never cached.",
        "explanation": "Arithmetic plus a freshness policy makes the trade-off reviewable."
      }
    ],
    "misconceptions": [
      "A trade-off table proves the winning option has no downsides.",
      "Caching always improves a system, so invalidation can come later.",
      "Performance claims from blogs transfer directly to your workload."
    ],
    "transfer": "Take two options for a feature you know. Compare them on three quality criteria with stated assumptions, and measure or estimate one number honestly, showing your working so another student can repeat the calculation and challenge the assumptions behind it.",
    "recap": [
      "No architecture optimises every quality attribute at once.",
      "Hit ratio arithmetic shows cache benefit and remaining origin load.",
      "Freshness and invalidation are part of any caching design.",
      "Next, architecture reviews test designs against failure and security cases."
    ]
  },
  "sw-architecture-11": {
    "prerequisites": [
      "Quality scenarios and ADRs",
      "Failure states and idempotency"
    ],
    "sections": [
      {
        "heading": "A diagram is not a review",
        "explanation": "A registration design looks clean on slides, then enrolment week reveals duplicate records and a database timeout nobody planned for. Architecture reviews test a design against requirements, failure cases, security boundaries and operations. Approving a diagram alone approves a picture, not a system.",
        "checkpoint": "What question would you ask first about a registration design?"
      },
      {
        "heading": "Review against scenarios and failures",
        "explanation": "Walk each quality scenario through the design: peak load, a student double-tapping, the database timing out after commit, the email provider being down. For each, ask what the user sees, what state remains, and how the system recovers. Unresolved assumptions get owners and dates, not shrugs.",
        "code": "Review checklist:\n[ ] duplicate submission prevented?\n[ ] timeout after commit handled?\n[ ] authorisation checked on server?\n[ ] recovery steps written and owned?",
        "output": "Questions a reviewer can answer yes or no",
        "checkpoint": "What state remains if the database commits but the reply is lost?"
      },
      {
        "heading": "Security and operations belong in review",
        "explanation": "Check trust boundaries: who is authenticated, who is authorised, what data crosses where, and what is logged. Then operations: how is it deployed, monitored, backed up and restored, and who is paged when it fails? A design with no restore test has a backup hope, not a backup plan.",
        "checkpoint": "Why test restoring a backup instead of only taking one?"
      },
      {
        "heading": "Findings need severity and owners",
        "explanation": "Record findings as risks with mitigations, severity and an owner. Example: duplicate enrolment under retries is high severity; mitigation is a unique constraint plus idempotency keys; owner is the registration lead; evidence is a test delivering the same request twice. A review ends with decisions, not comments.",
        "checkpoint": "Turn 'security might be weak' into a reviewable finding."
      }
    ],
    "workedExamples": [
      {
        "title": "Reviewing registration duplicates",
        "prompt": "Review whether a registration design prevents duplicates and handles a database timeout after commit.",
        "reasoning": [
          "Duplicates can come from double taps, retries and concurrent requests.",
          "A unique constraint on student plus course stops duplicates in storage.",
          "Timeout after commit needs a status check or idempotency key, not a blind retry."
        ],
        "solution": "Finding one: the design relies on hiding the button, so retries can duplicate; add a unique constraint and idempotency keys. Finding two: timeout handling retries the POST blindly; change it to query enrolment status first. Both findings get owners and duplicate-delivery tests as evidence.",
        "result": "Two concrete risks with mitigations and proof plans.",
        "whyItWorks": "Failure-case questions found what the happy-path diagram hid."
      },
      {
        "title": "Spot and fix: approving the picture",
        "prompt": "A review meeting admires the architecture diagram, asks no failure questions, and approves a results portal with no backup restore test. Spot the mistake and fix it.",
        "reasoning": [
          "Requirements and quality scenarios were never walked through the design.",
          "Security boundaries and operations were absent from the agenda.",
          "No findings, owners or evidence were recorded."
        ],
        "solution": "Re-run the review against scenarios: peak results traffic, unauthorised result access, database failure and restore. Record risks with severity, mitigation and owner, and require a timed restore test before launch approval.",
        "result": "Approval now rests on evidence about behaviour under stress.",
        "whyItWorks": "A review tests claims; it does not applaud drawings."
      }
    ],
    "guided": [
      {
        "prompt": "Review a fictional learning platform and identify four risks with mitigations.",
        "hints": [
          "Probe duplicates, timeouts, authorisation and operations.",
          "Give each risk a severity and a concrete mitigation.",
          "Name the evidence that would prove each mitigation works."
        ],
        "solution": "Risk one: duplicate progress records from retries; mitigate with idempotency keys and unique constraints, proven by duplicate-delivery tests. Risk two: students reading others' results; mitigate with server authorisation checks, proven by access tests. Risk three: email provider outage blocking registration; mitigate by queueing notifications. Risk four: untested backups; mitigate with scheduled restore drills and timed results.",
        "explanation": "Each risk pairs a failure with a mitigation and a way to verify it."
      }
    ],
    "misconceptions": [
      "A review is complete when senior people like the diagram.",
      "Failure cases are implementation details to sort out after approval.",
      "Findings without owners will still get fixed eventually, simply because the team discussed them once during the review meeting."
    ],
    "transfer": "Review a design you know against four prompts: duplicates, timeout after commit, unauthorised access and restore. Write one risk, mitigation and owner for each.",
    "recap": [
      "Reviews test designs against requirements, failures, security and operations.",
      "Timeout after commit and duplicate delivery are standard review probes.",
      "Findings need severity, mitigation, owner and evidence.",
      "Next, documentation keeps these decisions usable after the review ends."
    ]
  },
  "sw-architecture-12": {
    "prerequisites": [
      "ADRs and architecture diagrams",
      "Runbooks at a basic level"
    ],
    "sections": [
      {
        "heading": "The system nobody can operate",
        "explanation": "At 2 a.m. before registration, the portal fails and the only person who knows the restart order is asleep with a dead phone. Documentation is the memory of the system: context, decisions, interfaces, deployment, operational procedures and known constraints, kept concise and updated when behaviour changes.",
        "checkpoint": "Which fact about your last project exists only in someone's head?"
      },
      {
        "heading": "The small set that earns its keep",
        "explanation": "A README covers setup, running tests and where things live. ADRs explain key choices and their consequences. Interface documentation states API contracts and error meanings. A context and container diagram show boundaries. Together these answer most questions a new developer or operator asks in their first week.",
        "code": "README: setup, tests, layout\nADR folder: decisions and consequences\nAPI doc: endpoints, codes, errors\nRunbook: symptoms, checks, recovery",
        "output": "Four small documents, each with one job",
        "checkpoint": "Which document answers 'why is progress stored this way?'"
      },
      {
        "heading": "Runbooks for the bad day",
        "explanation": "A runbook describes recovery steps for known failures: symptoms, checks, actions, escalation and verification. Example: registration errors rising; check database connections, then queue depth, then recent deploys; restart the worker only after confirming no enrolment writes are in flight; verify with a test enrolment. Steps must be safe for a tired person at night.",
        "checkpoint": "What makes a runbook step dangerous at 2 a.m.?"
      },
      {
        "heading": "Living documents, owned and dated",
        "explanation": "Documentation rots when behaviour changes without it. Update docs in the same change as code, date operational pages, name an owner, and delete or mark superseded material. Short and current beats long and stale: a one-page architecture document that is true helps more than a forty-page one that is not.",
        "checkpoint": "How would you notice a runbook has gone stale?"
      }
    ],
    "workedExamples": [
      {
        "title": "One-page architecture document",
        "prompt": "Produce the outline of a one-page architecture document for a course portal.",
        "reasoning": [
          "Purpose and users first, then context and container views.",
          "Key decisions link to ADRs instead of repeating them.",
          "Known constraints and quality scenarios close the page."
        ],
        "solution": "Sections: purpose and users; context diagram; container diagram with trust boundary; module list with permitted dependencies; quality scenarios; links to ADRs and API contracts; deployment and backup summary; known constraints. One page, dated, with a named owner.",
        "result": "A new developer can orient in minutes and follow links for depth.",
        "whyItWorks": "Concise structure plus links keeps the page maintainable."
      },
      {
        "title": "Spot and fix: documentation as archaeology",
        "prompt": "A project has a forty-page design document from two years ago describing services that no longer exist, and no runbook. Spot the mistake and fix it.",
        "reasoning": [
          "Stale documents mislead more than missing ones, because they sound authoritative.",
          "Operational knowledge lives in one person's memory.",
          "Nobody owns updating the document, so it keeps rotting."
        ],
        "solution": "Replace it with a dated one-page architecture document, current diagrams, ADRs for live decisions and a runbook for the top failures. Mark the old document superseded, assign an owner, and update docs in the same change as behaviour.",
        "result": "Short, true documents people can act on under pressure.",
        "whyItWorks": "Documentation value comes from currency, not volume."
      }
    ],
    "guided": [
      {
        "prompt": "Produce a one-page architecture document outline and a runbook entry for a previous project.",
        "hints": [
          "Cover purpose, context, modules, decisions and constraints.",
          "For the runbook, pick one real failure: symptoms, checks, actions, verification.",
          "Add owner and date to both."
        ],
        "solution": "Document: purpose and users, context and container diagrams, module dependencies, quality scenarios, ADR and API links, deployment summary, known constraints, owner and date. Runbook entry: symptom, registration errors rising; checks, database connections and recent deploys; actions, drain and restart the worker; verification, a test enrolment succeeds and error rate falls; escalation contact named.",
        "explanation": "The pair covers understanding the system and recovering it, which are different jobs."
      }
    ],
    "misconceptions": [
      "Good documentation means writing everything down once, at the end.",
      "A runbook is unnecessary if the code is clean.",
      "Long documents are more professional than short current ones, even when nobody has checked them against the running system recently."
    ],
    "transfer": "Write a one-page architecture document and one runbook entry for a project you built. Date both, name yourself owner, and note one stale fact you corrected.",
    "recap": [
      "Living documentation covers context, decisions, interfaces, deployment and operations.",
      "READMEs, ADRs, diagrams and runbooks each answer a different question.",
      "Update documents with behaviour changes, and mark superseded material.",
      "This closes the course: you can now design, justify, review and document an architecture."
    ]
  }
};
Object.assign(DEEP_LESSONS, ELEMENTARY_MATHS_DEEP, CALCULUS_DEEP, STATISTICS_DEEP, HTML_DEEP, CSS_DEEP, JAVASCRIPT_DEEP, WEBSITE_DEEP, GAMES_DEEP, CYBER_ADVANCED_DEEP, GIT_DEEP, BACKEND_DEEP, REACT_DEEP, AI_DEEP, BEGINNER_PATH_DEEP, PHYSICS_DEEP, COMMUNICATION_GST_DEEP, HTML_EXPERT_DEEP, CSS_EXPERT_DEEP, JAVASCRIPT_EXPERT_DEEP, TYPESCRIPT_DEEP, NODE_EXPERT_DEEP, TAILWIND_DEEP, REACT_EXPERT_DEEP, PROBLEM_EXPERT_DEEP, SAAS_DEEP, MCP_DEEP, DEVOPS_DEEP, DATABASES_DEEP, SYSTEM_DESIGN_DEEP, MOBILE_DEEP, CORE_SUBJECT_DEEP);
