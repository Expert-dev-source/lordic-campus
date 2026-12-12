# Lordic Campus Software Engineering Curriculum Audit and Build Blueprint

**Status:** Phase 0 — inventory and scope design  
**Purpose:** Turn the current mixed-depth course catalogue into a sequenced, evidence-mapped Software Engineering pathway with separate Academic & Exams and Professional Practice tracks. This document is a curriculum plan, not an accreditation claim or a promise that current content is complete.

## Decision

Build Software Engineering depth first; do not market Lordic Campus as a complete Computer Science degree or as training in every CS specialty. Define “zero to hero” as: a learner starting with minimal computing experience can, after completing the defined pathway, independently explain core software-engineering concepts and contribute to building, testing, releasing, operating, and maintaining a scoped software product. It does not mean senior-level mastery, guaranteed employment, a degree, or mastery of every CS branch.

Use three references for different jobs. SE2014’s ten Software Engineering Education Knowledge (SEEK) areas provide an undergraduate SE depth map; IEEE Computer Society SWEBOK V4.0a provides an 18-area coverage check; ACM/IEEE-CS/AAAI CS2023 provides broader CS foundations. For a Nigeria-facing version, map the applicable NUC Computing CCMAS outcomes separately. These are guidance or minimum curriculum references, not evidence that Lordic Campus is accredited or that a student has passed an official examination. Formal accreditation is a separate review against program criteria, such as ABET’s computing criteria. [1] [2] [3] [4] [14]

## What the repository currently contains

The original README inventory was stale and is corrected in this branch. The 39 course entries comprise one full-content course, 13 subjects with guided lessons, and 25 entries without guided teaching. At runtime, the app combines 66 base guided lessons with 40 core-expansion lessons and 46 professional-expansion lessons: 152 guided lessons across 13 subjects. The subjects are Introduction to Computing Sciences (12), Problem Solving (12), Programming II (10), Introduction to Software Engineering (10), Algorithms (10), Data Structures (12), Web Technologies and Databases (14), Database Management Systems (12), Operating Systems (12), Software Construction (12), Cybersecurity Foundations (10), Software Testing and Quality Assurance (14), and Software Architecture and Design (12). These contain 194 formative knowledge-check questions in total. Computer Programming I has 16 lessons across 12 modules. Source data contains 17 Python exercises, eight classwork sets, three assignments, four timed exams with a 39-question final-exam bank, and 20 projects. [5] [6] [24] [25] [26] [30] [31] [32] [33] [34] [35]

The engineering path already touches problem solving, Python, Git, algorithms, web, SQL, APIs, testing, security, architecture, deployment, and portfolio work. Its own page says practical evidence is self-reviewed, not independently verified. It is valuable scaffolding, but it is not yet a complete assessed Professional Practice track. [27] [28]

| Existing component | Current evidence/status | Track fit | Main work before claiming it is complete |
|---|---|---|---|
| Computer Programming I | Full course as described in README; Python; lessons, exercises, classwork, assignments and exams | Academic foundation + shared coding practice | Re-audit sequence and assessments against the entrance and exit outcomes; verify independent performance and accessibility |
| 13 guided subjects | 152 guided lessons with 194 formative questions; examples and tasks are present, but no independent instructor grading is established | Academic & Exams; selected subjects also feed Professional Practice | Add course-level blueprints, deeper practical assessment, reviewed question sets, prerequisites and outcome-to-assessment traceability |
| 25 entries without guided teaching | 15 provisional outlines, four supplementary outlines, and six institution-dependent entries | Academic & Exams only when required; supplementary content stays optional; confirm institution-specific scope first | Sequence and teach the provisional core; verify local requirements before including institution-dependent subjects; do not block the core pathway on optional supplementary topics |
| 12-unit Engineering path | Concise lessons, examples, three questions per unit, hands-on briefs, learner self-review | Professional Practice | See [the unit-level practice audit](software-engineering-professional-practice-audit.csv); replace self-review-only completion with staged artifacts, feedback, rubrics, teamwork evidence and individual defenses |
| Project Workshop | 20 project briefs with milestones/checklists/rubrics as described in README | Both tracks | Audit for cumulative dependencies, authentic stakeholders, tested code, deployability, maintenance and individual attribution |
| Exams and question bank | Four timed exams use a 39-question bank. The Exam Centre labels all items Lordic-authored practice, not official university past questions; item-level author, outcome-map and review records have not been audited here | Academic & Exams | Verify every item’s authoring record and outcome mapping. Preserve the explicit original-practice label; do not re-label any as a real or official past question without external authentication and reuse permission |
| Math/revision/tutor tools | Mathematics tools and offline study/revision support are described in README | Academic support | Add explicit prerequisites and links to course outcomes; do not treat tool availability as proof of comprehensive mathematics instruction |

The [course audit matrix](software-engineering-curriculum-audit.csv) records every one of the 39 catalogue entries, the source purpose/topic outline, proposed Academic & Exams and Professional Practice dispositions, source prerequisites, current lesson/question evidence, candidate standards crosswalk, and the gap to complete. The separate practice matrix records every unit in the existing 12-unit engineering path. Neither matrix invents course-level learning outcomes where none are stated; measurable outcomes still need to be written and reviewed. Candidate standards tags are not a standards review or proof of coverage. The source files also contain a broad five-level course outline, including HCI, architecture, AI, cybersecurity, compiler construction, software economics, research methods and a final-year project. Listing a subject or module is not the same as teaching it. The app should distinguish **Outline**, **Guided**, **Assessed**, and **Complete** rather than showing one undifferentiated “available” state. [6] [27]

## Curriculum map and gap rule

For every curriculum entry, add a record with: track; audience/entry assumptions; prerequisites; measurable learning outcomes; syllabus/topic scope; lesson IDs; required code or artifacts; assessment IDs; scoring rubric; source/version; status; reviewer; and last-reviewed date. A topic is not covered just because its name appears in a course description. “Complete” requires teaching, practice, assessment, feedback, and a reviewer sign-off for the declared scope.

| Competency cluster | Academic & Exams | Professional Practice | Current position / gap |
|---|---|---|---|
| Programming, computational thinking, algorithms, data structures | Explain, trace, solve, analyze correctness and complexity; individually assessed | Implement, test, debug, review and maintain code in evolving projects | Stronger starting content exists, but verify prerequisites, depth and independent transfer |
| Requirements, modeling, analysis, design, architecture | Concepts, notations, trade-offs, case analysis and exam practice | Stakeholder discovery, requirements, models, architecture decisions and review artifacts | Introductory coverage exists; deepen and make artifacts assessable |
| Construction, version/configuration management, teamwork | Concepts and reasoning about practices | Branches, issues, commits, code review, collaboration, reproducible builds and maintenance | Covered briefly in the 12-unit path; needs real iterative team work and verified individual contribution |
| Testing, verification/validation, quality | Test theory, techniques, coverage limits, scoreable individual tasks | Unit/integration/end-to-end tests, CI, defect triage, quality evidence and release gates | Existing Python/JS exercises provide practice; no basis yet to claim full lifecycle QA proficiency |
| Databases, operating systems, networks and architecture | Formal concepts and problem solving | Integrate storage, APIs, identity, deployments, failure handling and operational constraints | DBMS and OS have guided lessons; network/architecture depth needs review and possibly new courses |
| Security, privacy, accessibility, reliability, ethics | Principles, models, standards literacy and case-based reasoning | Threat/data models, security tests, WCAG evaluation, privacy choices, SLO/operations evidence and incident response | Outline/partial. Embed across lifecycle; keep version and legal scope explicit. Candidate references include NIST SSDF, OWASP ASVS/Top 10, WCAG 2.2, NIST Privacy Framework and SRE/DORA guidance. [16] [17] [18] [19] [20] [21] [22] |
| Delivery, maintenance, operations and economics | Lifecycle, process, quality, estimation and risk concepts | Release, deployment, configuration, observability, runbooks, incident learning, cost and change management | Outline/brief-path coverage; substantial assessed projects still needed |
| Product, users, employers and investors | Study stakeholder, professional and ethical concepts | User research, validated needs, outcomes, portfolio and employer evidence; optional founder/investor module | Professional material should remain distinct from academic exams; investor preparation is optional, not a universal SE requirement |

This map uses SE2014’s ten SEEK areas—Computing Essentials; Mathematical and Engineering Fundamentals; Professional Practice; Software Modeling and Analysis; Requirements Analysis and Specification; Software Design; Software Verification and Validation; Software Process; Software Quality; and Security—as an SE baseline. It uses SWEBOK V4.0a’s 18 knowledge areas to check for depth such as architecture, operations, maintenance, economics, configuration management and engineering foundations. Add relevant CS2023 foundations without implying that software engineering equals all of computer science. [1] [2] [3]

## Two connected tracks

**Academic & Exams** teaches the why and the formal foundations. It should include scheduled teaching, worked examples, independent coding, mathematical and algorithmic reasoning, structured practicals, original exam-style exercises, and reviewed course examinations. Each assessment has a blueprint showing outcomes, topics, cognitive demand, marks/time and what the score can reasonably support.

**Professional Practice** teaches how teams produce and sustain software for people. Learners should work through user and stakeholder needs, requirements, architecture and design decisions, versioned code, reviews, tests, secure and accessible implementation, continuous integration, release, deployment, monitoring, maintenance, communication, ethics and team work. Employer-facing portfolios should show attributable contributions and engineering decisions. Founder/investor material—customer discovery, market evidence, costs, business model, traction and a pitch—is a clearly marked optional pathway because employers and investors evaluate different things. [7] [8] [9] [23]

The tracks meet in shared projects and a substantial capstone. A capstone should trace a need through requirements, design, implementation, verification, release/operation and a later change. Team output must not substitute for evidence of each learner’s work: retain contribution records and include an individual explanation or defense. [1] [2] [10]

## Exam questions: provenance and quality gates

Do not call a question “real,” “official,” or a “past question” unless the original issuing institution/exam board and course, year/session, source, authenticity and permitted use are verified. For the reviewed sources, public access alone did not establish permission to reproduce or commercialize an exam paper; applicable rights and policies depend on jurisdiction and the issuing body. A curriculum framework or courseware is not an exam-question archive. NUC CCMAS tells us about minimum curriculum outcomes; it does not supply official exam questions. The NOUN CIT333 courseware is useful official study material but is not an authenticated historic final-exam archive, and the Lead City repository’s past-question landing page alone does not verify Software Engineering holdings or reuse rights. The current Exam Centre already labels its questions as Lordic-authored practice, not official university past questions. [4] [11] [12] [13] [29]

Until rights and authenticity are verified, create original Lordic practice questions, label them **original exam-style practice**, map each to a syllabus outcome, and have a subject expert review them. For each licensed past-paper item, record institution, course code, session, original source, authenticity evidence, permission/license, adaptation history and redaction status. Exclude any item with unclear rights from distribution.

Each exam needs a published blueprint and a defined score use. Items should be technically correct, unambiguous, accessible, outcome-aligned and independently reviewed. Code exams need explicit requirements, environment, permitted tools/resources, testing criteria, time limits, partial-credit rules and a rubric covering relevant outcomes. Check scoring consistency and, when enough learner data exists, review item performance and revise weak items. Follow applicable accommodations law and policy; requirements vary by jurisdiction. These controls align with professional testing standards but do not themselves make the app accredited or the questions officially endorsed. [10] [15]

## Build sequence

**Phase 0 — Audit and claims (course and pathway inventory complete; item-level assessments and project reviews remain).** Assign every course and Professional Practice unit an accurate status and proposed track. The two CSV matrices record current teaching, prerequisites, checks and gaps. Before calling the whole curriculum audit complete, inventory every exam item and project brief, confirm the source/licence where relevant, and map each assessed outcome to its blueprint. Freeze outward claims that exceed current evidence.

**Phase 1 — Entry and academic foundations.** Re-verify Computer Programming I and complete the 13 guided subjects as actual courses with course outcomes, pre/post checks, worked examples, coding and practical tasks, original reviewed assessments, feedback, accessible delivery and clear completion rules. Add missing computing/mathematical prerequisites where the audit confirms them.

**Phase 2 — Core SE sequence.** Build requirements and modeling; design and architecture; construction and configuration management; verification, validation and quality; security, privacy and accessibility; maintenance and operations; professional practice, project economics and process. Connect lessons to the student’s codebase rather than presenting tool lists as learning outcomes.

**Phase 3 — Professional Practice.** Turn the brief 12-unit path into a paced series of individual and team tasks with instructor-quality exemplars, review, rubric feedback, testing, deployment, operational exercises, user evidence and attributable contributions.

**Phase 4 — Integrative capstone.** Require a meaningful, scoped stakeholder problem, working system, tested repository, design/requirements record, secure/accessibility evidence, release/operations documentation, maintenance change and individual defense. The capstone should assess shared competencies across the two tracks.

**Phase 5 — Assessment operations.** Maintain versioned question provenance and exam blueprints, review and moderate high-stakes items, provide accessible assessments, pilot where feasible, study outcome performance and publish transparent scope and limitations. Only then consider role-specific readiness language backed by performance evidence.

## Definition of done for “complete”

1. Every included unit has a truthful status; no outline is described as taught or complete.
2. Every course states its intended learners, prerequisites, outcomes, scope, sequence, time expectations and exclusions.
3. Every outcome is taught and assessed; every assessment is mapped to outcomes. Learners receive actionable feedback and can retry formative work.
4. Both tracks have distinct completion evidence, with cross-links for shared outcomes.
5. The SE2014 and SWEBOK maps show covered, partial or excluded areas with reasons; NUC mapping is separate and reflects verified current documents.
6. The learner writes and debugs code continuously, builds incrementally, tests changes, collaborates and maintains a nontrivial project.
7. Capstone contribution is attributable per learner and defended individually; teamwork is assessed separately from individual mastery.
8. Exam questions have evidence-backed provenance or are clearly labeled as original practice; licenses/permissions are tracked and unclear items are withheld.
9. Content has accessibility, subject-matter, assessment and technical review; versioned sources and review dates are maintained.
10. Public claims are limited to the tested scope. No accreditation, certification, official endorsement, employment guarantee or “all computer science” claim is made without independent proof.

## Evidence and references

[1]: https://www.acm.org/binaries/content/assets/education/se2014.pdf "SE 2014 Curriculum Guidelines for Undergraduate Degree Programs in Software Engineering"
[2]: https://www.computer.org/education/bodies-of-knowledge/software-engineering/topics "SWEBOK Guide V4 Topics"
[3]: https://csed.acm.org/wp-content/uploads/2025/11/CS2023-Report.htm "Computer Science Curricula 2023"
[4]: https://www.nuc.edu.ng/wp-content/uploads/2026/03/Computing-CCMAS-2023-FINAL.pdf "NUC Computing CCMAS 2023"
[5]: https://github.com/Expert-dev-source/lordic-campus/blob/feat/campus-release-quality/README.md "Lordic Campus repository release inventory"
[6]: https://github.com/Expert-dev-source/lordic-campus/blob/feat/campus-release-quality/src/data/courses.ts "Lordic Campus course outlines"
[7]: https://www.gov.uk/service-manual/service-standard "GOV.UK Service Standard"
[8]: https://www.gov.uk/service-manual/user-research/user-research-in-discovery "GOV.UK User Research in Discovery"
[9]: https://sfia-online.org/en/sfia-9/sfia-views/software-engineering-competencies/?path=/glance "SFIA 9 Software Engineering Competencies"
[10]: https://www.testingstandards.net/uploads/7/6/6/4/76643089/standards_2014edition.pdf "Standards for Educational and Psychological Testing"
[11]: https://nou.edu.ng/coursewarecontent/CIT333.pdf "NOUN CIT333 Software Engineering I Courseware"
[12]: https://repository.lcu.edu.ng/communities/25936dbf-ae87-42e2-ba63-7f2e4db6c33d "Lead City University Student Examination Past Question Bank"
[13]: https://www.copyright.gov/fair-use/ "U.S. Copyright Office Fair Use Index"
[14]: https://www.abet.org/accreditation/accreditation-criteria/criteria-for-accrediting-computing-programs-2025-2026/ "ABET Computing Program Criteria 2025–2026"
[15]: https://www.ada.gov/resources/testing-accommodations/ "U.S. ADA Testing Accommodations Guidance"
[16]: https://csrc.nist.gov/pubs/sp/800/218/final "NIST SP 800-218 Secure Software Development Framework"
[17]: https://asvs.owasp.org/ "OWASP Application Security Verification Standard"
[18]: https://owasp.org/www-project-top-ten/ "OWASP Top 10"
[19]: https://www.w3.org/TR/WCAG22/ "Web Content Accessibility Guidelines 2.2"
[20]: https://www.nist.gov/privacy-framework "NIST Privacy Framework"
[21]: https://sre.google/workbook/implementing-slos/ "Google SRE Workbook Implementing SLOs"
[22]: https://dora.dev/devops-capabilities/technical/continuous-delivery "DORA Continuous Delivery"
[23]: https://www.ycombinator.com/library/2u-how-to-build-your-seed-round-pitch-deck "Y Combinator Seed Round Pitch Deck Guidance"
[24]: https://github.com/Expert-dev-source/lordic-campus/blob/feat/campus-release-quality/src/data/academic-lessons.ts "Lordic Campus guided lesson aggregator"
[25]: https://github.com/Expert-dev-source/lordic-campus/blob/feat/campus-release-quality/src/data/core-expansion.ts "Lordic Campus core lesson expansion"
[26]: https://github.com/Expert-dev-source/lordic-campus/blob/feat/campus-release-quality/src/data/professional-expansion.ts "Lordic Campus professional lesson expansion"
[27]: https://github.com/Expert-dev-source/lordic-campus/blob/feat/campus-release-quality/src/data/engineering-path.ts "Lordic Campus 12-unit engineering path content"
[28]: https://github.com/Expert-dev-source/lordic-campus/blob/feat/campus-release-quality/src/app/engineering/page.tsx "Lordic Campus engineering path assessment behaviour"
[29]: https://github.com/Expert-dev-source/lordic-campus/blob/feat/campus-release-quality/src/app/exams/page.tsx "Lordic Campus Examination Centre provenance label"
[30]: https://github.com/Expert-dev-source/lordic-campus/blob/feat/campus-release-quality/src/data/exams-meta.ts "Lordic Campus exam definitions"
[31]: https://github.com/Expert-dev-source/lordic-campus/blob/feat/campus-release-quality/src/server/exam-bank.ts "Lordic Campus server-side exam question bank"
[32]: https://github.com/Expert-dev-source/lordic-campus/blob/feat/campus-release-quality/src/data/exercises.ts "Lordic Campus Python exercise inventory"
[33]: https://github.com/Expert-dev-source/lordic-campus/blob/feat/campus-release-quality/src/data/classwork.ts "Lordic Campus classwork inventory"
[34]: https://github.com/Expert-dev-source/lordic-campus/blob/feat/campus-release-quality/src/data/assignments.ts "Lordic Campus assignment inventory"
[35]: https://github.com/Expert-dev-source/lordic-campus/blob/feat/campus-release-quality/src/data/projects.ts "Lordic Campus project brief inventory"
