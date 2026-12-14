# Lordic Campus

A personal interactive university for Software Engineering. Learn, practise, examine, review and build, in one place.

> Lordic Campus is a learning platform, **not an accredited university**. The curriculum map is a proposed framework. Course codes, credit units, semester placements and compulsory/elective status are deliberately left blank until verified against your own institution (see `src/data/courses.ts`).

## Quick start

Requires Node.js 20 or newer (tested on Node 22).

```bash
npm ci            # install exact dependency versions from package-lock.json
npm run build     # production build
npm start         # serves on http://localhost:3000
```

Development: `npm run dev`. Tests: `npm test` (needs `python3` on PATH for the content tests). Type check: `npm run typecheck`.

The catalogue, course syllabuses, sample lesson, about, pricing, privacy, terms and help pages are public. Lordic Campus is currently free to use; studying needs a free account. Copy `.env.example` to `.env.local` for account features. Accounts and cloud backups use the Campus Postgres database directly. The Python runtime is bundled in `public/pyodide`, so coding exercises work offline.

## My semester

Open `/semester` to map your real university courses to Campus subjects: level, semester, optional university, your own course codes, credit units, lecturers and exam dates, plus custom courses Campus does not teach yet. A typical 100 level first semester preset is included as an editable starting point, not an official list for any university. The dashboard shows syllabus coverage, exam practice scores, weak topics, exam countdowns and a study-today recommendation weighted by credit units, coverage and exam proximity. The study planner can generate weekly sessions plus revision blocks and timed mocks before each exam date, keeping existing sessions. Semester data lives in the existing private workspace, so local storage, export/import and cloud backup cover it with no extra migration. It is never shared.

## Engineering Journey

Open `/engineering` from the dashboard or navigation for a supplementary 12-unit path from problem solving and Python through Git, algorithms, web, SQL, APIs, testing, security, architecture, deployment and portfolio work. Each unit includes a concise lesson, worked example, three formative questions with explanations, a hands-on brief and self-review criteria. Progress and practice evidence are included in the existing local workspace export. The path is not a replacement for full university courses; some practical tasks require external development tools, and practice is self-reviewed rather than independently graded.

## JavaScript laboratory

Open `/coding-lab/javascript` for 10 guided labs and 37 test cases covering values, validation, loops, arrays, objects, pure functions, strings, searching, asynchronous functions and checkout logic. The runner uses an opaque-origin sandboxed iframe and a disposable browser worker, a restrictive Content Security Policy, a four-second execution limit and an eight-second parent watchdog. Student code never runs on a server. The browser-scored exercises are practice, not tamper-proof examination results. Drafts and progress are included in workspace exports. Browser compatibility and offline behavior should be checked on real devices before release.

## Guided academic foundation lessons

Six additional academic subjects now have a guided lesson for every mapped module: Introduction to Software Engineering (10), Algorithms (10) Database Management Systems (12), Data Structures (12), Programming II (10), and Operating Systems (12). These 66 lessons include worked examples, independent practice and 108 formative questions with explanations. Students can open them from Courses, Curriculum, Lessons or the dashboard. Progress and written practice are saved locally and included in backups. These are foundations, not complete graded university courses: dedicated classwork, practical assessments and examinations remain to be developed.

## Student accounts and cloud backups

The `/account` page provides email and password accounts owned by Lordic Campus, with immediate sign-in, manual cloud save, restore, deletion and optional automatic synchronization. Guest learning stays available without an account. No email is sent at any point: there is no confirmation step and no reset link. Registration and each password change show a recovery code once; only its hash is stored, and that code is the only way to reset a forgotten password. Lordic does not verify email ownership or institution enrolment. Accounts created under the previous sign-in system do not carry over; students register fresh, and guest progress on the device is unaffected.

Set the server-only `DATABASE_URL` to the Postgres transaction pooler connection string for the Campus database (in Supabase, Project Settings, Database, Connection string). Supabase is only the database host; its Auth product is not used. Apply every migration in `supabase/migrations` in filename order, including `20261213010000_campus_own_auth.sql`, which creates the account, session and attempt tables, preserves existing cloud rows, and removes the old Auth-dependent functions and policies. Passwords are hashed with scrypt, session tokens and recovery codes are stored only as hashes, sessions live in an httpOnly cookie for 30 days, and sign-out revokes the session on the server. Repeated failed sign-in, registration and recovery attempts are rate limited to stop brute force; normal use is not limited. The backup includes local progress, notes, answers and code drafts; students explicitly confirm save, restore or deletion. Guest and student workspaces are separated by account in browser storage; sign-out returns to guest mode. Local storage is not encrypted, so clear your current student workspace before signing out on shared devices. A revision check prevents accidental overwrite when another device changes the cloud copy. Maximum request size is 1 MiB; export JSON for larger workspaces. Opt-in auto-sync checks every 45 to 60 seconds while the app is visible and on reconnection; concurrent edits or remote deletion pause sync for manual resolution. It does not run when the app is closed. No certified grades are claimed.

For local testing without a database, set `DATABASE_URL=fixture`. That in-memory fixture is refused whenever the app runs on Vercel.

## SQL laboratory

Open `/coding-lab/sql` for 12 read-only SQL challenges with a real SQLite engine, two sample datasets, schema inspection, result tables, hints, reference queries and draft/progress saving. SQLite runs in a dedicated browser worker using the bundled Pyodide runtime. The server and live Campus database never execute student SQL. The SQLite authorizer restricts queries to sample tables and approved functions, and startup/execution, result-size and statement limits protect the UI. Practice is checked against ordered result values on both datasets, not query text; column aliases are flexible. Offline use depends on the runtime being cached. DDL/DML and transaction exercises are not included in this read-only lab.

## Additional engineering studios and peer review

- `/coding-lab/frontend`: seven static HTML/CSS challenges, restricted scriptless previews, three viewport sizes and self-review rubrics. JavaScript logic is practised separately; no live JavaScript DOM preview.
- `/coding-lab/typescript`: eight TypeScript reasoning lessons with formative checks and saved practice. A local strict TypeScript checker uses a deliberately small teaching library and emits JavaScript without executing it.
- `/coding-lab/algorithms`: four interactive searching/sorting traces with comparison and write counts. `/coding-lab/structures`: stack, queue and binary search tree operations.
- `/coding-lab/design`: seven architecture decision scenarios and recorded design proposals.
- `/assessments`: full and targeted formative practice using the 108 guided academic questions; not independent secure exams.
- `/career`: six portfolio and interview preparation tasks. `/peer-review`: authenticated private review requests addressed to a known student ID. No public discovery or chat. The applied `private_project_peer_reviews` migration enables participant-only RLS, column-level permissions and final review constraints. Either participant can remove a request. Blocking, private abuse reports and a database-enforced ten-request daily quota are implemented. A staffed moderation process is still required.
- `/tutor`: expanded offline curriculum retrieval. An optional generative lecturer is implemented but remains disabled without server configuration.

Frontend, TypeScript, system design and career evidence are included in the existing workspace backup. No extra migration is needed for these JSON-backed fields.

## Campus Code IDE, recorded assessments and recovery

- `/ide`: mobile-first web project workspace, three editable files per project, automatic saving, interactive HTML/CSS/JS preview, console, device viewport controls, and self-contained HTML export. Up to eight projects with 20,000 characters per file; the existing 1 MiB cloud backup ceiling still applies. This is a browser IDE, not VS Code itself: no packages, native filesystem, or shell. The opaque-origin sandbox restricts network resources and parent access. DOM JavaScript may navigate its own frame or freeze the tab; execute trusted code only. Full mobile/browser validation is required.
- `/exams/foundation`: private database-scored timed practice, eight questions drawn from a 12-question bank, three starts per UTC day, resumable open attempt, server-enforced expiry and idempotent scoring. Results are not proctored or certified.
- `/account/reset`: password reset with the recovery code shown at registration. No email is sent. A successful reset signs out other sessions and issues a new recovery code.
- `/tutor`: optional AI lecturer using Vercel AI Gateway's compatible chat API. Disabled unless `CAMPUS_AI_ENABLED=true`, a server-only `AI_GATEWAY_API_KEY` and a verified `CAMPUS_AI_MODEL` are configured. Configure a provider spend ceiling before enabling. Database limits: five requests per student and 100 campus-wide per UTC day; failed upstream calls consume a reservation. The offline tutor remains available. Students explicitly submit their question; no private workspace data is sent.


## Offline use

In production, the app registers a service worker on HTTPS (and on `localhost` for local testing). After the first online visit, it saves the app entry page, the offline fallback, the manifest and icons, and static app assets. Cache version changes may require revisiting pages online to restore offline availability. It also saves snapshots of pages as you visit them, up to 40 pages, and caches Pyodide assets the first time they are requested. When offline, previously saved pages are served from cache; a page not saved yet shows `offline.html`. The app switches internal links to full-page navigations while the browser reports itself offline so the service worker can serve those saved snapshots.

Progress remains in this browser's `localStorage`. Exam API requests and grading are intentionally not cached or queued, so starting or submitting an exam still requires a connection. Offline storage is best-effort and subject to browser storage limits; open the app online at least once before relying on it offline.

## What is in this release (Phase 1 to 5, plus the foundations of 7)

One full Computer Programming I course, 45 additional guided subjects (46 subjects teach in total), and the 59-entry programme outline with 13 entries still outline-only. Certificates at /certificates and portfolio proof at /portfolio are private by default, verifiable by code, and honestly labelled not accredited and not independently graded; they need migration 20261214010000_campus_proof_records.sql applied. The 0 to Hero Path at /hero-path orders the journey from beginner to websites, games, SaaS, MCP servers, company servers and mobile apps. Guided lesson knowledge checks are formative; they are not independently graded university courses.

| Area | Status |
|---|---|
| Curriculum Explorer: 5 levels, **59 curriculum entries**, every module listed, verification status on each | Done (12 provisional outlines, 4 supplementary outlines, 6 institution-dependent entries, 38 guided subjects, 1 full course) |
| Lessons | **581 guided lessons** across 45 subjects, plus **16 Programming I lessons** covering all 12 modules, each deepened to the same in-depth teaching standard (motivating problem, step-by-step explanation, worked examples including a common-mistake spot-and-fix, misconceptions, guided and independent practice, practice sets with solutions, three check questions). Real-depth tracks add Website Building and Publishing (12), Game Development including Python games (12), Cybersecurity Advanced (10), Git and GitHub Collaboration (10), Node.js and Express Expert (18), React Expert (20), HTML Expert (18), CSS Expert (20), JavaScript Expert (24), TypeScript Expert (18), Tailwind CSS Expert (14), Problem Solving Expert (18), AI and Machine Learning Basics (10), General Physics (12), Communication and General Studies (12), SaaS Building Expert (18), MCP Server Expert (14), Company Server and DevOps Expert (14), Databases Expert (14), System Design Expert (12) and Mobile App Expert (12), completing 100-level teaching and the 0 to hero outcomes, with playable IDE templates for business landing page, snake, reaction, quiz and breakout, graded game/security/website exercises, and verified Programming with Mosh Watch further links where relevant. No guided summaries remain. Guided lessons include explanations, worked examples, tasks and formative knowledge-check questions; this content is not independently graded or institutionally validated. |
| Coding Laboratory | **75 exercises** run in a sandboxed Python (Pyodide in a Web Worker, 10 s limit, never on the server), automated and hidden edge-case tests, 4 progressive hints then solution, attempt history, playground, plus **78 expert coding labs**: React 15 (real React runtime bundled locally, JSX transpiled and DOM-tested in an isolated sandbox), Node.js 15 (mock req/res simulation, labelled honest), TypeScript 12 (strict compiler in a worker plus runtime tests) and Tailwind 12 (bundled utility CSS generator, computed-style checks at real widths, no CDN), SaaS 8, MCP 8 and DevOps 8 (graded logic simulations, labelled honest). All with hidden tests, hints, reference solutions and progress |
| Classwork Centre | 8 sets (~100 marks): multiple choice, tracing, short answer and programming tasks, auto-marked, mistakes collected |
| Assignment Centre | 3 assignments with full briefs and rubrics. Code assignments are auto-marked by tests for the criteria that can be; the other criteria are **self-assessed** and labelled as such |
| Examination Centre | 4 timed Programming I exams from a 39-question bank with server-side marking, plus exam practice with model answers for 46 teaching subjects: 1395 original questions (45 subjects with 30 each, Problem Solving with 45 including expert set), multiple choice, written answers and worked problems with marking points, attempt-first reveal, honest self-marking, topic score breakdown, weak-topic lesson links and a timed mock per subject. Original Lordic Campus questions, not university past questions; self-marked, not independently graded |
| Mathematics Laboratory | Function grapher with derivative, power-rule stepper, algebra practice with steps, statistics, number bases, truth tables and logic gates, formula sheets |
| Revision Centre | Spaced-repetition flashcards, mistake notebook, weak-topic detection, cumulative quiz, saved items |
| Project Workshop | **20 projects** (beginner to capstone), each with requirements, acceptance criteria, architecture tasks, milestones, checklists, rubric, reflection |
| Study Planner, Progress, Grades, Notes, Resources, Settings | Done. Grades show every calculation. Mastery is evidence-based (opening a lesson is never evidence) |
| Academic Tutor | An **offline study helper** (concept search, hints, practice, Socratic questions, error explanations) using only course content. The AI tutor itself is not connected |
| Content administration | Read-only inventory at `/admin` (content is edited in `src/data`) |

### Not in this release (honest list)

* Teaching content for the 22 remaining outline-only entries (12 provisional, 4 supplementary, 6 institution-dependent). Six institution-dependent entries must first be checked against the learner's university; four supplementary outlines are optional and are not required for the baseline Software Engineering pathway. The 28 guided subjects still need independent grading, reviewed course-level assessments and deeper practical feedback.
* Languages other than Python, JavaScript and SQL; Monaco editor (a plain textarea editor is used to keep the bundle small and dependable).
* Password recovery, persistent sessions across closed tabs, encrypted local storage and automatic field-level conflict merging. Manual and opt-in periodic cloud sync are available.
* A visual admin editor, AI tutor, written-response marking by AI, and the practical coding examination type.

## Architecture

* Next.js 15 (App Router), React 19, TypeScript, Tailwind CSS 3. A modular monolith.
* `src/data`: curriculum, lessons, exercises, classwork, assignments, projects (plain typed data).
* `src/server`: exam answer keys and marking. Imported only by API routes; `server-only` makes the build fail if client code ever imports it.
* `src/lib`: state, mastery, gradebook, planner, safe boolean-expression parser (no `eval`), maths tools, Python runner.
* `public/javascript-sandbox.html`: JavaScript practice worker isolated from the application origin; no network access by design.
* `public/pyodide`: Pyodide (MPL-2.0, unmodified) for in-browser Python. `public/pyodide-worker.mjs` runs it in a worker that is terminated on timeout.

## Security and privacy design

* Exam answers and explanations are **never sent to the browser before submission**; marking happens at `/api/exams/[id]/grade`. A test checks the public question payload.
* Submitted code runs only inside a browser Web Worker, with a hard time limit. It is never executed on the server.
* Lesson content is rendered as text, without `dangerouslySetInnerHTML`. Dynamic JavaScript evaluation is confined to the opaque-origin practice worker; it is not used in the application UI or on the server.
* Data stays in this browser by default. Explicit cloud backups are stored in the Campus database and only returned to the owning account. Local export and deletion are in Settings; cloud deletion is in Student account. No AI service is connected.
* Coding-exercise tests and classwork keys ship to the browser (they are formative practice). Only the examinations are server-protected.

## Known advisory

`npm audit` reports PostCSS advisories that come bundled inside Next.js 15. They concern processing attacker-controlled CSS source maps at build time; this project only processes its own stylesheet, so it is not exploitable here. Clearing it requires a major upgrade to Next 16, which is a deliberate follow-up rather than a surprise change in a verified release.

## Quality checks

`npm test` runs 100+ checks, including: Python reference solutions pass their tests while starter code does not; JavaScript reference solutions are checked against 37 cases including input preservation; Python lesson code samples are executed with real Python and its documented output compared; every code-tracing exam answer is checked against real Python; rubrics total 100; exam public payloads contain no answers; grading, mastery and parser logic.

## Editing content

Edit the files in `src/data`. Add a lesson to `lessons-a.ts`/`lessons-b.ts`, an exercise to `exercises.ts` (with a `solution`), then run `npm test`: the suite will execute your code samples and exercise tests. To make a course "complete", follow the definition in the product concept (real lessons, worked examples, classwork, assessments, tested code, clear completion criteria).

## Reference sources

NUC Computing CCMAS (https://www.nuc.edu.ng/ccmas/), University of Ibadan and FUTA Software Engineering course lists (see `/curriculum` in the app). These are references for alignment, not verification of any individual degree programme.

## Licences

Application code: yours to use. Pyodide is distributed under the Mozilla Public License 2.0 (https://github.com/pyodide/pyodide); the files in `public/pyodide` are unmodified copies from the `pyodide` npm package.
