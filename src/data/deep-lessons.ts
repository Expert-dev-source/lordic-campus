export type TeachingSection = { heading: string; explanation: string; code?: string; output?: string; checkpoint?: string };
export type WorkedExample = { title: string; prompt: string; reasoning: string[]; solution: string; result: string; whyItWorks: string };
export type GuidedExercise = { prompt: string; hints: string[]; solution: string; explanation: string };
export type DeepLesson = {
  prerequisites: string[];
  sections: TeachingSection[];
  workedExamples: WorkedExample[];
  guided: GuidedExercise[];
  misconceptions: string[];
  transfer: string;
  recap: string[];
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
};
