import type { AcademicLesson } from "./academic-lessons";
import type { DeepLesson } from "./deep-lessons";

// Expert expansion of Backend APIs with Node and Express (modules 11 to 18).
// Modules 1 to 10 already cover HTTP basics, Node setup, Express routes, REST,
// databases, auth basics, security basics, testing basics and a capstone.
// This file assumes those and goes deeper. It is not wired into any index yet.
export const NODE_EXPERT_LESSONS: AcademicLesson[] = [
  {
    id: "backend-apis-11",
    courseId: "backend-apis",
    module: 11,
    title: "Expert Node: event loop, streams and buffers",
    outcome: "Predict callback order, stream large data without loading it all into memory, and handle raw bytes with Buffer.",
    minutes: 85,
    lesson: `Node runs your JavaScript on one main thread, meaning one piece of JavaScript executes at a time, while the event loop, the scheduler that picks the next ready callback, keeps timers, network replies and file results moving. A stream is data delivered in chunks over time instead of all at once, and a Buffer is Node's container for raw bytes, the actual numbers stored in memory before they become text. Experts care because one slow synchronous loop freezes every user, and one huge file read into memory can crash the process.`,
    example: `A 500 MB log export read with fs.readFile loads all 500 MB into RAM at once. The same export piped from a read stream to the HTTP response holds only small chunks, so memory stays roughly flat no matter how big the file grows.`,
    task: `On your own computer, run the order snippet from the deep lesson and write down the output before running it. Then stream a text file chunk by chunk with fs.createReadStream and count total bytes without ever holding the whole file in one string.`,
    questions: [
      { prompt: "Your API freezes for all users while one request runs a 3 second synchronous loop. Why?", options: ["The database is slow", "HTTP allows only one user", "JavaScript runs on one main thread, so the loop blocks every other callback", "The port is too small"], answer: 2, why: "One main thread executes JavaScript. A long synchronous loop stops the event loop from running anything else." },
      { prompt: "What does Buffer.byteLength('é') return, and why?", options: ["1, because it is one character", "2, because é takes 2 bytes in UTF-8", "4, because all characters take 4 bytes", "0, because it is not ASCII"], answer: 1, why: "String length counts characters; byteLength counts UTF-8 bytes. Verified in Node: 2 versus 1." },
      { prompt: "A slow client downloads a big file from your stream. What protects your memory?", options: ["Backpressure: the source pauses when the destination buffer is full", "Reading the file twice", "A bigger port number", "JSON encoding"], answer: 0, why: "Backpressure is the destination telling the source to slow down. pipeline() and pipe() handle it for you." },
    ],
    terms: ["Event loop", "Call stack", "Microtask", "Stream", "Backpressure", "Buffer", "UTF-8"],
  },
  {
    id: "backend-apis-12",
    courseId: "backend-apis",
    module: 12,
    title: "Expert Node: core modules, process and npm in depth",
    outcome: "Use fs, path, os and process safely, and read package.json, semver ranges, scripts and workspaces like a maintainer.",
    minutes: 85,
    lesson: `Core modules are libraries built into Node itself, imported with the node: prefix, such as node:fs for files and node:path for file paths. The process object describes the running program: its arguments, environment variables and exit code. npm is the package manager, package.json is the project manifest listing dependencies and scripts, and semver, short for semantic versioning, is the MAJOR.MINOR.PATCH numbering rule that tells you whether an upgrade may break your code.`,
    example: `path.join('api', 'v1', '..', 'v2', 'users') produces api/v2/users on a POSIX system, because join normalises the .. segment instead of blindly gluing strings. Building paths with string concatenation and slashes breaks on Windows, where the separator is a backslash.`,
    task: `Write a small CLI: read a folder name from process.argv, list its files with fs.readdir, print each file size from fs.stat, and exit with code 1 and a clear message if the folder does not exist. Then open a real package.json and explain every script and every version range in it.`,
    questions: [
      { prompt: "fs.readFile on a missing file rejects with which error code?", options: ["EADDRINUSE", "404", "ENOENT", "ERR_MODULE_NOT_FOUND"], answer: 2, why: "ENOENT means no such file or directory. Check error.code, not the message text, because messages vary." },
      { prompt: "Your dependency is pinned as ^1.2.3. Which upgrade does npm allow?", options: ["2.0.0", "1.9.0", "0.9.0", "Any version at all"], answer: 1, why: "Caret allows changes that do not modify the leftmost non-zero number, so 1.9.0 is allowed and 2.0.0 is not." },
      { prompt: "What is the difference between dependencies and devDependencies?", options: ["devDependencies are faster", "devDependencies are only needed to build and test, not to run in production", "dependencies are optional", "There is no difference"], answer: 1, why: "Test runners and linters belong in devDependencies so production installs stay smaller." },
    ],
    terms: ["Core module", "process.argv", "Environment variable", "Exit code", "Semver", "Lockfile", "Workspace", "npm script"],
  },
  {
    id: "backend-apis-13",
    courseId: "backend-apis",
    module: 13,
    title: "Expert Node: raw HTTP server and routing by hand",
    outcome: "Build a correct HTTP server with only node:http: routing, body limits, JSON errors, headers and graceful shutdown.",
    minutes: 80,
    lesson: `Express is a layer over Node's built-in node:http module. Building one server by hand teaches what the framework hides: a request is a readable stream, a response must be ended exactly once, and routing is just matching method plus path. You also learn the failure modes frameworks cannot save you from, such as a body that never ends, invalid JSON, or writing headers after the response was already sent.`,
    example: `In the verified snippet in the deep lesson, GET /health returns 200 with {"ok":true}, POST /echo with the broken body {bad returns 400 with {"error":"invalid_json"}, and GET /nope returns 404. Three honest outcomes, no framework.`,
    task: `Build a raw node:http API with GET /courses, GET /courses/:id style matching using a regular expression, and POST /courses with a 10 KB body limit that returns 413 when exceeded. Test all paths with fetch or curl, including invalid JSON and an unknown route.`,
    questions: [
      { prompt: "Two servers try to listen on the same port. What error code appears?", options: ["ENOENT", "EADDRINUSE", "ECONNREFUSED", "ETIMEDOUT"], answer: 1, why: "EADDRINUSE means address already in use. Another process already holds that port." },
      { prompt: "Why must you limit request body size before parsing JSON?", options: ["JSON cannot be large", "Ports reject large bodies", "It makes responses prettier", "An attacker can stream endless data and exhaust memory"], answer: 3, why: "Without a limit, one client can fill server memory. Count bytes as chunks arrive and stop at the limit." },
      { prompt: "You call res.end() twice, or writeHead after end. What happens?", options: ["Node silently fixes it", "You get ERR_HTTP_HEADERS_SENT or a destroyed response", "The client retries automatically", "Nothing, responses merge"], answer: 1, why: "Headers can only be sent once. Guard every branch so exactly one response path runs." },
    ],
    terms: ["node:http", "Routing", "Request stream", "Status code", "Content-Type", "Graceful shutdown", "EADDRINUSE"],
  },
  {
    id: "backend-apis-14",
    courseId: "backend-apis",
    module: 14,
    title: "Expert Express: architecture, middleware and error handling",
    outcome: "Structure an Express app in layers, order middleware deliberately, and centralise errors into one honest handler.",
    minutes: 85,
    lesson: `Middleware is a function that receives the request, the response and a next function; it can inspect, modify, reject or pass the request along. Order is behaviour: logging first, body parsing before routes that read bodies, authentication before protected routes, and the error handler last. A layered architecture separates routes, which map URLs, from services, which hold business rules, and repositories, which talk to the database, so each part can be tested alone.`,
    example: `If express.json() is registered after your POST route, req.body is undefined inside the route even though the client sent perfect JSON. Nothing is broken in the client; the parser simply never ran before the handler. Middleware order bugs look like data bugs.`,
    task: `Refactor a small Express API into routes, services and repositories folders. Add a request-id middleware, an async handler wrapper or Express 5, a 404 handler, and one central error handler that returns a consistent JSON shape. Prove each error path with a request.`,
    questions: [
      { prompt: "In Express 4, an async route handler throws and nobody catches it. What happens?", options: ["Express catches it automatically", "The client gets a clean 500", "The request hangs or the process crashes on an unhandled rejection; you must call next(err) or use a wrapper", "The route retries"], answer: 2, why: "Express 4 does not forward rejected promises. Express 5 does. Know which major version you run." },
      { prompt: "How does Express recognise an error-handling middleware?", options: ["Its name contains error", "It takes four arguments: err, req, res, next", "It is registered first", "It returns a promise"], answer: 1, why: "Four parameters is the signal. A three-parameter function is normal middleware and errors skip it." },
      { prompt: "Where should business rules such as 'a hostel cannot be overbooked' live?", options: ["In the route handler mixed with SQL", "In a service function the route calls", "In the frontend", "In middleware that runs on every request"], answer: 1, why: "Services hold rules and can be unit tested without HTTP. Routes translate HTTP to service calls." },
    ],
    terms: ["Middleware", "next()", "Router", "Service layer", "Repository", "Error handler", "Request id"],
  },
  {
    id: "backend-apis-15",
    courseId: "backend-apis",
    module: 15,
    title: "Expert auth: password hashing, JWT, sessions and refresh rotation",
    outcome: "Hash passwords correctly, explain exactly what a JWT proves, and design sessions and refresh tokens that can be revoked.",
    minutes: 90,
    lesson: `Hashing turns a password into a one-way fingerprint; a good password hash such as scrypt, bcrypt or argon2id is deliberately slow and uses a unique random salt per user, so stolen hashes are expensive to crack. A JWT, JSON Web Token, is a signed statement: anyone can read its contents, but only the holder of the secret can create a valid signature. A session keeps login state on the server, while a refresh token is a long-lived credential used only to obtain new short-lived access tokens.`,
    example: `A JWT payload {"sub":"42","role":"student"} is base64url encoded, not encrypted. Paste it into any decoder and the contents appear. Signing proves it was not tampered with; it never hides data, so passwords and secrets must never go inside a token.`,
    task: `Implement register and login with node:crypto scrypt, a random salt and timingSafeEqual comparison. Issue a 15 minute access token and a rotating refresh token stored hashed in your database, then prove that reusing an old refresh token revokes the whole token family.`,
    questions: [
      { prompt: "Why is a fast hash like SHA-256 wrong for passwords?", options: ["It is too long", "Attackers can try billions of guesses per second; password hashes must be slow and salted", "It cannot handle text", "It needs a database"], answer: 1, why: "Speed helps the attacker. scrypt, bcrypt and argon2id are tuned to be slow, with a unique salt per password." },
      { prompt: "A user logs out, but their JWT access token has 10 minutes left. What is true?", options: ["The token stops working immediately everywhere", "The browser deletes it from the server", "Logout changes the signing secret", "A stateless JWT stays valid until expiry unless you keep a server-side denylist or use short lifetimes"], answer: 3, why: "Stateless means the server keeps no record. Short access lifetimes plus revocable refresh tokens limit the window." },
      { prompt: "Login fails. What should the API reply for a wrong password versus an unknown email?", options: ["Different messages so users know which part failed", "The same generic 401 message, so attackers cannot enumerate accounts", "500 for unknown email", "The correct password hint"], answer: 1, why: "Different answers leak which emails are registered. One generic message, and compare against a dummy hash to keep timing similar." },
    ],
    terms: ["Hash", "Salt", "scrypt", "JWT", "Signature", "Session", "Refresh token", "Rotation", "Revocation"],
  },
  {
    id: "backend-apis-16",
    courseId: "backend-apis",
    module: 16,
    title: "Expert data: Postgres, SQLite, transactions and migrations",
    outcome: "Choose Postgres or SQLite deliberately, write parameterised queries, wrap multi-step writes in transactions, and migrate schema safely.",
    minutes: 90,
    lesson: `Postgres is a separate database server built for many concurrent users; SQLite is a database library that stores everything in one file and suits small apps, tests and embedded use. A transaction groups several writes so they all succeed or all roll back, meaning none of them apply. A migration is a versioned, repeatable script that changes the schema, the structure of tables and columns, so every environment evolves identically. Parameterised queries send values separately from SQL text, which is what stops SQL injection.`,
    example: `Transferring money is two updates: debit one account, credit another. Without a transaction, a crash between them destroys money. In the verified SQLite snippet, debiting 700 from a balance of 500 breaks a CHECK constraint, the transaction rolls back, and the balance stays 500.`,
    task: `Model enrolments with a unique constraint on student plus course. Write the enrol operation in a transaction, force a failure halfway, and prove no partial row survives. Then write a migration that adds a column with a safe default and a second migration that reverses it.`,
    questions: [
      { prompt: "Postgres returns error code 23505 on insert. What happened?", options: ["Unique violation: a duplicate value broke a unique constraint", "Table missing", "Wrong password", "Disk full"], answer: 0, why: "23505 is unique_violation. Catch it and return 409 Conflict instead of a raw 500." },
      { prompt: "Why are parameterised queries ($1, $2) safer than string building?", options: ["They are shorter", "Values travel separately from SQL, so user input can never become SQL commands", "They skip the database", "They encrypt the query"], answer: 1, why: "Injection works when input is glued into SQL text. Parameters make that structurally impossible." },
      { prompt: "Why must a migration that adds a NOT NULL column to a big live table be staged?", options: ["NOT NULL is deprecated", "Existing rows have no value, and a long lock can block all writes; add nullable, backfill, then enforce", "Migrations cannot add columns", "It changes the port"], answer: 1, why: "Expand, backfill, contract. Each step stays compatible with the running old code." },
    ],
    terms: ["Postgres", "SQLite", "Transaction", "Rollback", "Migration", "Constraint", "Index", "Connection pool", "Parameterised query"],
  },
  {
    id: "backend-apis-17",
    courseId: "backend-apis",
    module: 17,
    title: "Expert APIs: validation, file uploads and WebSockets",
    outcome: "Validate every input at the boundary, accept uploads without trusting filenames or types, and run authenticated real-time channels.",
    minutes: 85,
    lesson: `Validation means checking that incoming data has the right shape, types and ranges before your code trusts it; the boundary is the edge of your system where untrusted input arrives. File uploads arrive as multipart form data, a format that carries files and fields together, and must be limited by size, checked by real content type, and stored under generated names. A WebSocket is a long-lived two-way connection, unlike HTTP request and response, used for chat, live scores and notifications.`,
    example: `A user uploads a file named photo.png that is actually a script. Trusting the extension or the browser-supplied MIME type stores a dangerous file. Checking the magic bytes, the first bytes that identify a file format, and serving it with a safe content type and disposition stops the trick.`,
    task: `Add schema validation to a create endpoint returning field-level 422 errors. Add an upload route with a 2 MB limit, generated filenames and magic-byte checks. Then add a WebSocket channel that authenticates on connect, rejects strangers, and broadcasts a message only to members of one room.`,
    questions: [
      { prompt: "Multer rejects an oversized upload with which error code?", options: ["ENOENT", "23505", "LIMIT_FILE_SIZE", "EADDRINUSE"], answer: 2, why: "LIMIT_FILE_SIZE is Multer's code. Catch it and return 413 Payload Too Large, not 500." },
      { prompt: "Why validate on the server when the form already validates in the browser?", options: ["Browsers are slow", "Attackers skip your form and call the API directly with any payload", "HTML validation is illegal", "It duplicates for speed"], answer: 1, why: "Client validation is user experience. Server validation is the actual security boundary." },
      { prompt: "A WebSocket client connects without a valid token. What should the server do?", options: ["Accept and check later", "Reject the upgrade or close immediately, for example with code 1008 policy violation", "Send it all room history", "Downgrade it to HTTP"], answer: 1, why: "Authenticate during the handshake or first message, before joining rooms or receiving data." },
    ],
    terms: ["Validation", "Schema", "Multipart", "MIME type", "Magic bytes", "WebSocket", "Room", "Heartbeat"],
  },
  {
    id: "backend-apis-18",
    courseId: "backend-apis",
    module: 18,
    title: "Expert delivery: testing, deployment, observability and interview cheat sheet",
    outcome: "Test an API at the right levels, configure it by environment, observe it in production, and defend your design in an interview.",
    minutes: 90,
    lesson: `Testing proves behaviour: unit tests check one function, integration tests check parts together such as route plus database, and end-to-end tests check a full user journey. Environment variables configure the same build differently per environment, so secrets never live in code. Observability means you can see inside the running system through logs, metrics and traces, and answer what happened without guessing. Deployment is shipping a version safely, with a health check and a rollback path.`,
    example: `A production bug report says checkout failed at 14:03. With structured JSON logs carrying a request id, you filter one id and see validation passed, the database timed out after 2 seconds, and the client got a clean 503. Without logs you have only opinions.`,
    task: `Take your capstone API: add unit tests for services, integration tests for routes against a throwaway database, a /health endpoint, structured logging with request ids, environment validation that fails fast at startup, and a one-page runbook. Then explain the whole design out loud in five minutes.`,
    questions: [
      { prompt: "A required environment variable is missing in production. Best behaviour?", options: ["Start anyway and fail on first request", "Fail fast at startup with a clear message naming the missing variable", "Use a hardcoded secret as fallback", "Log a warning and continue silently"], answer: 1, why: "Failing at startup is visible and safe. Failing later, per request, is an outage with worse clues." },
      { prompt: "Which test best proves two students cannot enrol in the last seat at once?", options: ["A unit test of a string formatter", "A snapshot of the homepage", "No test, code review is enough", "An integration test firing concurrent enrolments against a real database"], answer: 3, why: "Concurrency bugs live between parts. Only a real database with parallel requests exposes them." },
      { prompt: "What belongs in a log line for a failed request?", options: ["The user's password for debugging", "Request id, route, status, duration and error code, never secrets or tokens", "The full database dump", "Nothing, logs are a security risk"], answer: 1, why: "Structured, secret-free logs make incidents solvable. Passwords and tokens in logs create new incidents." },
    ],
    terms: ["Unit test", "Integration test", "Environment variable", "Health check", "Structured log", "Metric", "Trace", "Rollback"],
  },
];

export const NODE_EXPERT_DEEP: Record<string, DeepLesson> = {
  "backend-apis-11": {
    prerequisites: ["You can write async functions and use await.", "You have run a basic Express server locally."],
    sections: [
      { heading: "One thread, many waiters", explanation: `Node runs your JavaScript on one main thread. The call stack is the pile of functions currently running; while it is busy, no other JavaScript runs. Waiting is outsourced to the operating system and libuv, Node's internal library for asynchronous I/O, where I/O means disk and network input and output. Finished operations queue callbacks, and the event loop, the scheduler, runs them once the stack empties. So Node handles thousands of mostly-waiting connections well, but one heavy synchronous loop freezes every user. CPU-heavy work belongs in a worker thread, a separate JavaScript thread, or another service.`, checkpoint: "Every request stalls when one user exports a report. What is probably blocking?" },
      { heading: "Microtasks, timers and immediates", explanation: `A microtask is a tiny job run as soon as current synchronous code finishes; promise reactions are microtasks, and process.nextTick runs before other microtasks once you are inside a callback. Timers run after their delay in the timers phase; setImmediate runs in the check phase, so inside an I/O or timer callback it reliably beats a fresh setTimeout of 0. At the top level that order is not guaranteed. A nextTick that queues itself forever starves timers and I/O completely.`, code: `setTimeout(() => {
  console.log('timer-callback');
  process.nextTick(() => console.log('nextTick'));
  Promise.resolve().then(() => console.log('promise'));
  setImmediate(() => console.log('immediate'));
  setTimeout(() => console.log('timer-2'), 0);
}, 0);`, output: `timer-callback
nextTick
promise
immediate
timer-2` },
      { heading: "Buffers: bytes before text", explanation: `A Buffer holds raw bytes. Text becomes bytes through an encoding, usually UTF-8, where ASCII takes 1 byte and many characters take 2 to 4, so string length and byte length differ and slicing mid-character corrupts text. subarray creates a view sharing the same memory, not a copy, so mutating the view mutates the original. Use Buffer.from for copies you own and alloc for zero-filled space; avoid allocUnsafe for data you send out, because it can leak old memory.`, code: `const buf = Buffer.from('Campus', 'utf8');
console.log(buf.length, buf.toString('hex'));
const view = buf.subarray(0, 3);
view[0] = 99;
console.log(buf.toString(), view.toString());
console.log(Buffer.byteLength('é'), 'é'.length);`, output: `6 43616d707573
campus cam
2 1`, checkpoint: "Why did changing view[0] change buf too?" },
      { heading: "Streams, backpressure and failure modes", explanation: `Streams process chunks: readable produces, writable consumes, transform does both, such as gzip. Backpressure is the consumer signalling it is slower than the producer; when write() returns false, wait for drain, or everything buffers in memory and streaming saves nothing. pipeline from node:stream/promises connects streams, applies backpressure, forwards errors and destroys all streams on failure, unlike manual pipe where errors vanish. An unhandled stream error crashes the process, and collecting every chunk into an array defeats streaming, so watch memory under a slow client and abort work when clients disconnect.`, code: `import { Readable, Writable } from 'node:stream';
import { pipeline } from 'node:stream/promises';
let out = '';
await pipeline(Readable.from(['ab', 'cd', 'ef']),
  new Writable({ write(c, e, cb) { out += c; cb(); } }));
console.log(out, out.length);`, output: `abcdef 6` },
    ],
    workedExamples: [
      { title: "Predict the order", prompt: "Inside a timer callback you queue nextTick, a promise, setImmediate and setTimeout 0. State the order.", reasoning: ["Callback code runs first.", "nextTick drains before promise microtasks.", "Check phase runs before the next timers phase."], solution: "Callback, nextTick, promise, immediate, second timer, as verified above.", result: "Order is phase-driven, not delay-driven.", whyItWorks: "Each queue has a defined point in the loop." },
      { title: "Fix the memory crash", prompt: "An export reads 2 GB into an array, stringifies it, and dies with heap out of memory. Fix it.", reasoning: ["Array and string each hold everything.", "Stream rows through a transform writing JSON pieces.", "pipeline slows the source for slow clients."], solution: "Stream row by row to the response and abort the query on client disconnect.", result: "Memory stays flat at any export size.", whyItWorks: "Chunks flow through; nothing accumulates." },
      { title: "Spot the starvation", prompt: "A queue worker uses recursive nextTick to process jobs and HTTP requests stop answering. Why?", reasoning: ["nextTick drains before the loop advances.", "Self-queueing nextTick never lets it advance.", "Timers and socket callbacks never run."], solution: "Yield with setImmediate between batches so I/O phases run.", result: "Jobs and requests share the loop fairly.", whyItWorks: "setImmediate schedules work in a later phase instead of starving it." },
    ],
    guided: [{ prompt: "A handler uses fs.readFileSync on a 50 MB file per request. Explain the symptom and rewrite it.", hints: ["Sync means the main thread waits.", "What do other requests do meanwhile?"], solution: "All concurrent requests stall because the loop is blocked. Use pipeline(createReadStream(path), res) so chunks flow with backpressure.", explanation: "The bug is head-of-line blocking for everyone, not slowness for one user." }],
    misconceptions: ["Your JavaScript is not multi-threaded; libuv threads do some I/O, your code runs on one thread.", "setTimeout 0 means after current phase work, not now.", "Streaming into an array saves no memory."],
    transfer: "Find an endpoint that loads a full file or table into memory. Rewrite it as a stream and state how you would prove memory stayed flat with a slow client.",
    recap: ["One thread runs JavaScript; waiting is outsourced, callbacks queue.", "nextTick and promises run before the loop advances.", "Buffers are bytes; views share memory.", "pipeline gives backpressure and error handling."],
    practice: [
      { prompt: "What blocks the loop: awaiting a query or a 2 second for loop?", solution: "The loop. Awaiting frees the thread." },
      { prompt: "Buffer.from('é').length?", solution: "2, its UTF-8 byte count." },
      { prompt: "write() returns false. Then what?", solution: "Wait for drain; that is backpressure." },
      { prompt: "Why pipeline over pipe?", solution: "It forwards errors and destroys streams on failure." },
      { prompt: "Self-queueing nextTick symptom?", solution: "Timers and I/O never run." },
      { prompt: "Copy a Buffer view how?", solution: "Buffer.from(view); subarray shares memory." },
    ],
  },
  "backend-apis-12": {
    prerequisites: ["You have initialised a project with npm init.", "You can navigate folders in a terminal."],
    sections: [
      { heading: "Core modules and safe paths", explanation: `Core modules ship with Node: node:fs for files, node:path for paths, node:os for machine facts, node:crypto for hashing, node:http for servers. The node: prefix proves you mean the built-in, not a lookalike package. Prefer node:fs/promises with await; synchronous variants block the event loop. Build paths with node:path, never string gluing: join normalises segments, resolve makes absolute paths, basename extracts a filename from untrusted input, and parse splits root, directory, base, extension and name.`, code: `import path from 'node:path';
console.log(path.posix.join('api', 'v1', '..', 'v2', 'users'));
console.log(path.posix.parse('/srv/app/index.js').ext);`, output: `api/v2/users
.js`, checkpoint: "A filename arrives as ../../etc/passwd. Which checks stop you serving it?" },
      { heading: "File errors and atomic writes", explanation: `File failures carry codes: ENOENT missing, EACCES permission denied, EISDIR directory read as file, ENOSPC disk full. Branch on error.code, never message text, which varies by system. Write important files atomically: write a temporary file in the same folder, then rename over the target, because rename is atomic on one filesystem and readers never see half a file. Create folders with mkdir recursive true and clean temporary files in finally so failures do not leak disk.`, code: `import { mkdtemp, writeFile, readFile, stat } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import path from 'node:path';
const dir = await mkdtemp(path.join(tmpdir(), 'campus-'));
const file = path.join(dir, 'note.txt');
await writeFile(file, 'hello', 'utf8');
console.log(await readFile(file, 'utf8'), (await stat(file)).size);
try { await readFile(path.join(dir, 'missing.txt'), 'utf8'); }
catch (e) { console.log(e.code); }`, output: `hello 5
ENOENT` },
      { heading: "process and os", explanation: `process describes the running program. argv holds command line arguments; entries 0 and 1 are the Node binary and script, so real arguments start at index 2. env holds environment variables, always strings, so PORT arrives as '3000' and must be converted and validated; the string 'false' is truthy. exitCode reports success as 0 to the shell; setting it beats process.exit, which can truncate pending writes. SIGTERM, sent by platforms at deploy time, should trigger graceful shutdown. node:os reports platform, CPUs and memory for diagnostics.`, code: `console.log(process.argv.slice(2), process.env.CAMPUS_MODE ?? 'unset');`, output: `[ 'alpha', 'beta' ] expert`, checkpoint: "The command set CAMPUS_MODE=expert and passed alpha beta. Why slice(2)?" },
      { heading: "package.json, semver, lockfiles, workspaces", explanation: `package.json declares scripts, engines (supported Node versions) and dependency ranges. Semver is MAJOR breaking, MINOR compatible features, PATCH fixes. Caret ^1.2.3 allows 1.9.0 not 2.0.0; for 0.x it is stricter, so ^0.2.3 allows 0.2.9 not 0.3.0. Tilde ~1.2.3 allows patches only. Commit package-lock.json, the exact resolved tree, and deploy with npm ci, which installs exactly that and fails on disagreement. Workspaces hold several packages in one repo with one install and symlinked local code. Verify package names before installing; typosquatting publishes lookalike names. type module makes .js files ES modules with import, otherwise CommonJS with require.`, code: `function satisfiesCaret(version, base) {
  const v = version.split('.').map(Number), b = base.split('.').map(Number);
  if (v[0] !== b[0]) return false;
  if (b[0] === 0 && v[1] !== b[1]) return false;
  return v[1] > b[1] || (v[1] === b[1] && v[2] >= b[2]);
}
console.log(satisfiesCaret('1.9.0','1.2.3'), satisfiesCaret('2.0.0','1.2.3'), satisfiesCaret('0.3.0','0.2.3'));`, output: `true false false` },
    ],
    workedExamples: [
      { title: "Read a version range", prompt: "express is ^4.18.2 and a teammate proposes 5.0.0 as routine. Judge it.", reasoning: ["Caret on 4.x allows later 4.x only.", "A new major may break behaviour.", "Express 5 changed error forwarding and routing."], solution: "Treat it as a planned migration with changelog review and tests.", result: "Majors get planned; minors flow.", whyItWorks: "Semver communicates breakage risk." },
      { title: "Spot the path bug", prompt: "Code reads 'uploads/' + req.params.name. Spot the problems.", reasoning: ["../ escapes the uploads folder.", "Absolute paths and Windows separators break assumptions.", "Raw errors leak to clients."], solution: "basename the name, resolve inside uploads, verify the result still starts with that folder, map ENOENT to 404.", result: "Traversal is blocked structurally.", whyItWorks: "You validate the path the filesystem will actually open." },
      { title: "Reproducible installs", prompt: "Production installed different versions than your laptop and broke. Fix it.", reasoning: ["Ranges allow drift over time.", "The lockfile records exact versions.", "One command installs only from it."], solution: "Commit package-lock.json and deploy with npm ci.", result: "Every environment gets the same tree.", whyItWorks: "Exact installs remove version drift." },
    ],
    guided: [{ prompt: "Your CLI must fail cleanly when its folder argument is missing. Design argv, error and exit code handling.", hints: ["Arguments start at argv index 2.", "ENOENT is the code to branch on.", "Non-zero exit means failure to scripts."], solution: "Read argv[2], print usage and set exitCode 1 if absent; catch ENOENT with a clear message and exitCode 1; exit 0 only after success.", explanation: "Scripts and CI read exit codes, not your prose." }],
    misconceptions: ["npm ci is not npm install; ci is exact and wipes node_modules by design.", "Environment variables are strings; parse numbers and booleans explicitly.", "devDependencies still ship if you copy the whole folder; omit them in production installs."],
    transfer: "Open a real package.json. Classify dependencies, explain each range, find engines, and state what npm ci does differently there.",
    recap: ["Use node: core modules and promise fs in handlers.", "Branch on error.code; write atomically with rename.", "argv, env strings, exit codes and signals come from process.", "Ranges plus lockfile plus npm ci make installs reproducible."],
    practice: [
      { prompt: "Permission denied code?", solution: "EACCES." },
      { prompt: "Does ^0.2.3 allow 0.3.0?", solution: "No; caret fixes minor for 0.x." },
      { prompt: "Why argv slice(2)?", solution: "Index 0 is Node, 1 is the script." },
      { prompt: "Atomic replacement recipe?", solution: "Temp file in same folder, then rename." },
      { prompt: "type module changes what?", solution: ".js becomes ES modules using import." },
      { prompt: "Run tests in only the api workspace?", solution: "npm run test --workspace=api." },
    ],
  },
  "backend-apis-13": {
    prerequisites: ["You understand methods, paths, headers and status codes.", "You can test endpoints with fetch or curl."],
    sections: [
      { heading: "What node:http gives you", explanation: `createServer's handler receives req, a readable stream with method, raw url, lowercased headers and body chunks, and res, a writable stream you end exactly once. Nothing is parsed for you: new URL(req.url, base) splits pathname from query, because req.url includes the query string. Set status and headers with writeHead before the first body byte; headers cannot change after sending starts. Every framework feature is code over these primitives, so this layer is where framework mysteries get explained.`, checkpoint: "Why does new URL need a base for req.url?" },
      { heading: "Routing by hand", explanation: `Routing matches method plus pathname. Fixed routes match exactly; parameterised routes need pattern matching, and captured ids are untrusted strings to validate before use. Check specific routes before patterns that swallow them. A known path with the wrong method deserves 405 with an Allow header; unknown paths are 404. Trailing slashes and case are your decisions now. decodeURIComponent throws URIError on malformed input like %E0%A4%A, so guard it and answer 400.`, code: `import { createServer } from 'node:http';
const server = createServer(async (req, res) => {
  const url = new URL(req.url, 'http://localhost');
  const send = (s, o) => { res.writeHead(s, { 'content-type': 'application/json' }); res.end(JSON.stringify(o)); };
  if (req.method === 'GET' && url.pathname === '/health') return send(200, { ok: true });
  if (req.method === 'POST' && url.pathname === '/echo') {
    let raw = ''; for await (const chunk of req) raw += chunk;
    try { return send(201, JSON.parse(raw)); }
    catch { return send(400, { error: 'invalid_json' }); }
  }
  return send(404, { error: 'not_found' });
});`, output: `GET /health -> 200 {"ok":true}
POST /echo body {bad -> 400 {"error":"invalid_json"}
GET /nope -> 404 {"error":"not_found"}` },
      { heading: "Bodies, limits and timeouts", explanation: `Count body bytes while streaming and stop at a limit with 413, or one client exhausts memory with an endless upload. Check Content-Type before parsing; JSON endpoints reject other types with 415. JSON.parse throws SyntaxError; catch it, return 400 with a stable code, never parser details. Slow clients sending a byte a minute hold connections, so set headersTimeout and requestTimeout, and run behind a reverse proxy such as Nginx in production. The snippet above still needs its byte limit; adding it is the guided exercise.`, checkpoint: "Which statuses separate invalid JSON, wrong type and oversized body?" },
      { heading: "Responses, port clashes, shutdown", explanation: `Every path ends the response once: writeHead after sending throws ERR_HTTP_HEADERS_SENT, and forgetting res.end hangs the client until timeout. Wrap handlers in try and catch so surprises become a generic 500 while real errors are logged with a request id. listen fails with EADDRINUSE when the port is taken, so handle the error event; port 0 asks the OS for a free port, ideal for tests. On SIGTERM, server.close stops new connections, in-flight requests finish, pools close, then exit 0, with a forced timeout for stuck sockets.`, code: `import { createServer } from 'node:http';
const server = createServer((req, res) => res.end('ok'));
await new Promise(r => server.listen(0, '127.0.0.1', r));
console.log('listening');
server.close(() => console.log('closed cleanly'));`, output: `listening
closed cleanly` },
    ],
    workedExamples: [
      { title: "Trace three requests", prompt: "Predict GET /health, POST /echo with {bad, and DELETE /health on the snippet.", reasoning: ["Health matches method and path.", "Echo parse throws, catch returns 400.", "DELETE matches nothing; strict routers answer 405."], solution: "200 ok; 400 invalid_json; 404 here, 405 with Allow: GET when stricter.", result: "Method is part of the route.", whyItWorks: "Explicit matching makes outcomes explainable." },
      { title: "Spot the hang", prompt: "A handler logs database errors but sends nothing. Users see spinning loaders. Why?", reasoning: ["Success path ends the response.", "Error path never calls res.end.", "Socket waits until client timeout."], solution: "Send 500 JSON in catch, guard double-send, log the real error with request id.", result: "Failures become fast honest responses.", whyItWorks: "One response per request is the contract." },
      { title: "Port clash diagnosis", prompt: "Startup crashes with EADDRINUSE after a deploy. Diagnose and prevent.", reasoning: ["Another process still holds the port.", "Old instance may not have shut down.", "Unhandled error event crashes the process."], solution: "Handle the listen error with a clear message, ensure graceful shutdown frees the port, and let the platform assign PORT.", result: "Deploys stop fighting over ports.", whyItWorks: "One process per port is an OS rule." },
    ],
    guided: [{ prompt: "Add a 10 KB limit to /echo body collection. Give exact logic.", hints: ["Count bytes per chunk.", "Decide status and whether to keep reading."], solution: "Accumulate byte length; past 10240 respond 413 payload_too_large and destroy the request. Parse JSON only after a complete in-limit body.", explanation: "Limits during streaming protect memory; checking after is too late." }],
    misconceptions: ["req.url includes the query; it is not just the path.", "Wrong method on a known path is 405, not 404.", "Parsing JSON is not validating its shape."],
    transfer: "Take an Express route and list everything Express did per request, from parsing to errors. Mark what you could now write by hand.",
    recap: ["req is a stream; res ends exactly once; headers first.", "Route on method plus pathname; parameters are untrusted.", "Limit bodies while streaming: 400, 413, 415 differ.", "Handle EADDRINUSE; shut down gracefully on SIGTERM."],
    practice: [
      { prompt: "Unparseable JSON status?", solution: "400 with a stable error code." },
      { prompt: "Why port 0 in tests?", solution: "OS assigns a free port; no clashes." },
      { prompt: "ERR_HTTP_HEADERS_SENT means?", solution: "Headers set after response started." },
      { prompt: "Known path, wrong method?", solution: "405 with Allow header." },
      { prompt: "server.close does not do what?", solution: "Force-close stuck sockets." },
      { prompt: "Malformed percent-encoding?", solution: "decodeURIComponent throws; answer 400." },
    ],
  },
  "backend-apis-14": {
    prerequisites: ["You have built Express routes with basic middleware.", "You know your Express major version."],
    sections: [
      { heading: "Middleware order is behaviour", explanation: `Middleware runs in registration order; each function ends the response or calls next(). Sane order: request id and logging, security headers and CORS, body parsers with limits, authentication, routers, 404 handler, error handler last. Order bugs are silent: a route before express.json() sees req.body undefined, and an error handler before routes never sees their errors. Calling next() twice or after responding causes headers-already-sent crashes. Draw the pipeline on paper before debugging it.`, checkpoint: "Draw the chain for a protected POST and mark each failure response." },
      { heading: "Errors: sync, async, central handler", explanation: `Throwing or calling next(err) jumps to error middleware, recognised by four parameters: err, req, res, next. Express 4 does not forward rejected promises from async handlers, so requests hang; wrap handlers or use Express 5, which forwards rejections. Carry status, stable code and safe message on an application error type; the central handler logs surprises fully and returns one JSON shape, never stack traces or SQL. Validation 422, unauthenticated 401, forbidden 403, conflict 409, only true surprises 500.`, code: `// Express 4 wrapper; Express 5 forwards rejections itself
const wrap = (fn) => (req, res, next) => Promise.resolve(fn(req, res, next)).catch(next);
class ApiError extends Error {
  constructor(status, code, message) { super(message); this.status = status; this.code = code; }
}
app.use((err, req, res, next) => {
  const status = err.status ?? 500;
  if (status >= 500) console.error(req.id, err);
  res.status(status).json({ error: err.code ?? 'internal_error',
    message: status >= 500 ? 'Something went wrong' : err.message });
});`, output: `ApiError(409, 'seat_taken', ...) becomes
409 {"error":"seat_taken","message":"That seat was just taken"}` },
      { heading: "Layers that stay testable", explanation: `Routes translate HTTP: read params, call a service, set status. Services hold business rules and transactions, know nothing of req or res, and unit test without HTTP. Repositories own SQL and return plain objects. Build the app in a factory without listening, with a thin server file that listens, so tests import the app and fire in-process requests with supertest. Read and validate configuration once and inject it, instead of every module reading process.env. Circular imports signal wrong boundaries.`, checkpoint: "Why must services never receive req and res?" },
      { heading: "Contracts and hardening", explanation: `Mount routers at versioned prefixes like /api/v1/courses; within a version, additions are safe, renames break clients. One contract: resources on success, one error shape on failure. Cap pagination limits, allowlist sort columns because identifiers cannot be SQL parameters, and use idempotency keys, client-supplied unique keys, on payment-like POSTs so retries are safe. Disable x-powered-by, set security headers, allowlist CORS origins, rate limit auth, and enable trust proxy only behind a known proxy or X-Forwarded-For spoofing defeats IP limits. Check ownership on every record access; that prevents the commonest real API breach.`, checkpoint: "A client requests limit=1000000. What do you return?" },
    ],
    workedExamples: [
      { title: "The undefined body", prompt: "POST /courses gets valid JSON but req.body is undefined. Diagnose.", reasoning: ["Check order before blaming the client.", "Parser after the router never runs for it.", "Wrong Content-Type also skips parsing."], solution: "Move express.json({ limit: '100kb' }) above routers, verify content type, validate instead of crashing.", result: "Parsing is a pipeline position.", whyItWorks: "Middleware affects only later handlers." },
      { title: "Design the error contract", prompt: "Map invalid input, no login, another student's record, duplicate enrolment, database outage.", reasoning: ["Each failure gets its honest status.", "One shape, stable codes.", "Hide 500 internals, log fully."], solution: "422 validation_failed; 401 unauthenticated; 403 or 404 to avoid leaking existence; 409 already_enrolled; 500 internal_error.", result: "Clients program against codes.", whyItWorks: "Codes survive wording changes." },
      { title: "The hanging async handler", prompt: "An async Express 4 handler throws after await and hangs. Two fixes?", reasoning: ["Express 4 ignores rejected promises.", "A wrapper forwards to next(err).", "Express 5 forwards automatically."], solution: "Wrap now for safety; plan the Express 5 upgrade after reviewing its changes.", result: "Known version behaviour, not mystery.", whyItWorks: "Errors must reach the four-argument handler." },
    ],
    guided: [{ prompt: "Refactor a route that mixes SQL, rules and response shaping into layers. Name each piece.", hints: ["HTTP translation, rules, SQL are three jobs.", "Which piece is unit testable alone?"], solution: "Route parses params and sets status; service checks capacity inside a transaction; repository runs parameterised SQL. Test the service without HTTP.", explanation: "One-way dependencies keep each layer replaceable." }],
    misconceptions: ["Middleware is not only auth; logging, parsing, limits and errors are positions too.", "200 with an error field breaks clients and monitoring.", "Services importing Express types couple rules to HTTP."],
    transfer: "Sketch your capstone as routes, services, repositories. Trace one endpoint and name where validation, authorisation and transaction happen.",
    recap: ["Middleware order is behaviour; draw it.", "Four parameters make an error handler; know your Express major.", "Routes translate, services rule, repositories query.", "One error shape, capped pagination, ownership checks."],
    practice: [
      { prompt: "Error middleware recognised how?", solution: "Four parameters: err, req, res, next." },
      { prompt: "401 versus 403?", solution: "Not authenticated versus not allowed." },
      { prompt: "Why cap pagination?", solution: "Stop unbounded rows exhausting database and memory." },
      { prompt: "App factory helps tests how?", solution: "Import app without a port; fire in-process requests." },
      { prompt: "Sort column safety?", solution: "Allowlist; identifiers cannot be parameters." },
      { prompt: "x-powered-by?", solution: "Disable it; it advertises your stack." },
    ],
  },
  "backend-apis-15": {
    prerequisites: ["You understand sessions versus tokens basically.", "You can store rows in a database."],
    sections: [
      { heading: "Password storage that survives a breach", explanation: `Assume the database leaks one day. Store only a slow, salted hash: argon2id first choice, bcrypt widely supported, Node's scrypt respectable with strong parameters. A salt is random data unique per password, stored beside the hash, so identical passwords differ and rainbow tables fail. Never invent a scheme or encrypt passwords reversibly. Rehash with stronger parameters on next login as standards rise, and compare in constant time so timing leaks nothing. Fast hashes like SHA-256 let attackers try billions of guesses per second.`, code: `import { scryptSync, randomBytes, timingSafeEqual } from 'node:crypto';
const salt = randomBytes(16);
const hash = scryptSync('correct horse', salt, 64);
console.log(hash.length, timingSafeEqual(hash, scryptSync('correct horse', salt, 64)));`, output: `64 true`, checkpoint: "Why a unique salt per user, not one app-wide salt?" },
      { heading: "What a JWT really is", explanation: `A JWT is three base64url parts: header, payload, signature. Base64url is encoding, not encryption, so the payload is public; never put secrets in it. The signature, from a secret (HS256) or private key (RS256), proves origin and integrity. Verify signature, pinned algorithm, expiry exp, issuer iss and audience aud; algorithm confusion attacks downgrade the header. With jsonwebtoken, expiry throws TokenExpiredError and bad signatures JsonWebTokenError; both become clean 401s. Access tokens stay short, 5 to 15 minutes, because stateless tokens cannot be individually recalled.`, code: `import { createHmac } from 'node:crypto';
const b64 = (o) => Buffer.from(JSON.stringify(o)).toString('base64url');
const unsigned = b64({ alg: 'HS256', typ: 'JWT' }) + '.' + b64({ sub: '42', exp: 9999999999 });
const sig = createHmac('sha256', 'secret').update(unsigned).digest('base64url');
console.log(unsigned.split('.').length, sig.length);`, output: `2 43`, checkpoint: "Anyone can read sub 42. What does the signature actually prove?" },
      { heading: "Sessions and cookie flags", explanation: `A session keeps login state server-side, in Redis or the database for real apps; the browser holds only a random id cookie. HttpOnly blocks JavaScript access, blunting token theft via XSS. Secure restricts to HTTPS. SameSite limits cross-site sending, defending CSRF, where a malicious site makes the browser send your cookie. Sessions revoke instantly at the cost of a lookup per request. Regenerate the session id after login against session fixation, where an attacker plants a known id first.`, checkpoint: "Which flag stops JavaScript reading the cookie, and which attack does SameSite blunt?" },
      { heading: "Refresh rotation and authorisation", explanation: `Refresh tokens are long-lived credentials exchanged only for access tokens: store only their hash, send in an HttpOnly cookie scoped to the refresh path, rotate on every use. If a rotated-out token reappears, someone replayed it, so revoke the whole token family and force login. Authentication is who; authorisation is what they may touch, checked per record, since guessing ids is the classic breach. Reset tokens are random, single-use, short-lived, hashed; login replies stay generic and rate limited so accounts cannot be enumerated.`, checkpoint: "An old refresh token appears after rotation. What do you revoke?" },
    ],
    workedExamples: [
      { title: "Choose the design", prompt: "Shared lab computers need instant logout; a mobile app needs long login. Design both.", reasoning: ["Shared machines need server revocation.", "Mobile needs rotating refresh in secure storage.", "Both share hashed passwords and ownership checks."], solution: "Web: HttpOnly session cookies, instant revoke. Mobile: 10 minute access tokens plus rotating hashed refresh with reuse detection.", result: "One identity, two strategies by risk.", whyItWorks: "Revocation needs server state somewhere." },
      { title: "Spot the token flaws", prompt: "A JWT holds the password hash and role, never expires, and the server only decodes it. Spot flaws.", reasoning: ["Payload is readable; hash leaks.", "No expiry means theft is permanent.", "Decoding without verifying allows forged admin."], solution: "Remove secrets, verify signature, algorithm and claims, short exp, load permissions server-side for sensitive actions.", result: "A short-lived proof, not a master key.", whyItWorks: "Signing proves origin; expiry limits theft." },
      { title: "Enumeration leaks", prompt: "Login says 'email not found' or 'wrong password', faster for unknown emails. Fix both.", reasoning: ["Messages reveal registered emails.", "Timing reveals them too; hashing is skipped.", "Enumeration feeds credential stuffing."], solution: "One generic 401, dummy hash comparison for unknown emails, rate limits per account and IP.", result: "Attackers learn nothing per attempt.", whyItWorks: "Uniform answers and timing starve probing." },
    ],
    guided: [{ prompt: "Design password reset end to end without leaking account existence.", hints: ["Same reply whether email exists or not.", "Token storage rules mirror refresh tokens."], solution: "Always reply 'if that email exists, a link was sent'. Token is random, hashed at rest, single-use, expires in 30 minutes, and resets revoke existing sessions.", explanation: "Recovery is an authentication path; guard it like login." }],
    misconceptions: ["JWTs are signed, not encrypted; payloads are public.", "Hashing is one-way; no key recovers passwords.", "localStorage tokens fall to any XSS; HttpOnly cookies are the web default."],
    transfer: "Audit an auth flow you built: token storage, expiry, real logout, and what a stolen database row enables.",
    recap: ["Slow salted hashes, unique salts, constant-time compare.", "Verify JWT signature, algorithm and claims; keep access short.", "HttpOnly, Secure, SameSite each stop a named attack.", "Rotate refresh tokens; revoke the family on reuse."],
    practice: [
      { prompt: "TokenExpiredError becomes?", solution: "401; client triggers refresh." },
      { prompt: "Why hash refresh tokens at rest?", solution: "A leak yields unusable hashes." },
      { prompt: "Session fixation defence?", solution: "Regenerate session id after login." },
      { prompt: "Algorithm confusion?", solution: "Attacker swaps alg header; pin expected algorithm." },
      { prompt: "Reset token rules?", solution: "Random, single-use, short-lived, hashed." },
      { prompt: "HttpOnly alone does not stop?", solution: "CSRF; SameSite and tokens address it." },
    ],
  },
  "backend-apis-16": {
    prerequisites: ["You can write SELECT, INSERT, UPDATE, DELETE.", "You understand primary and foreign keys."],
    sections: [
      { heading: "Postgres versus SQLite", explanation: `Postgres is a client-server database for many app instances and heavy concurrent writes, with rich types like JSONB and mature backup tooling. SQLite is a library in your process storing one file: zero administration, fast reads, ideal for tests and modest single-server apps, but writers serialise and can hit database-is-locked errors. Node 22+ ships experimental node:sqlite; better-sqlite3 is the common library. Choose by concurrency: multi-instance APIs need Postgres; one small service may thrive on SQLite with WAL mode.`, checkpoint: "Three instances behind a load balancer: why does a local SQLite file break?" },
      { heading: "Parameters, indexes, N+1", explanation: `Send values as parameters, $1 in Postgres or ? in SQLite, so input never becomes SQL; allowlist identifiers like sort columns, which cannot be parameters. An index is a sorted lookup structure turning scans into seeks, costing write speed and disk; index foreign keys and filtered columns, then verify with EXPLAIN ANALYZE. Select needed columns, cap pagination, prefer keyset pagination continuing from the last id over large OFFSET scans. N+1, one query per row in a list, silently kills performance; join or batch.`, checkpoint: "A page runs 201 queries for 200 students. Name it and fix it." },
      { heading: "Transactions and races", explanation: `A transaction makes writes atomic: all commit or all roll back. With pg, use one pooled client for BEGIN, statements, COMMIT, ROLLBACK on error, released in finally. Default Read Committed still allows races: two transactions check one free seat, both enrol. Defences are unique constraints, SELECT FOR UPDATE row locks, or stricter isolation with retries on serialization 40001 and deadlock 40P01. Constraints are final truth because they hold when application logic races.`, code: `import { DatabaseSync } from 'node:sqlite';
const db = new DatabaseSync(':memory:');
db.exec('CREATE TABLE accounts(id INTEGER PRIMARY KEY, balance INTEGER NOT NULL CHECK(balance>=0))');
db.prepare('INSERT INTO accounts VALUES (?,?)').run(1, 500);
db.exec('BEGIN');
try { db.prepare('UPDATE accounts SET balance=balance-? WHERE id=?').run(700, 1); db.exec('COMMIT'); }
catch (e) { db.exec('ROLLBACK'); console.log(e.code, e.message); }
console.log(db.prepare('SELECT balance FROM accounts WHERE id=1').get().balance);`, output: `ERR_SQLITE_ERROR CHECK constraint failed: balance>=0
500`, checkpoint: "The UPDATE ran, yet balance stayed 500. Why?" },
      { heading: "Constraints, error codes, migrations", explanation: `Enforce invariants in the database: NOT NULL, UNIQUE, CHECK, foreign keys. Translate codes: 23505 unique violation to 409, 23503 foreign key to 400 or 409, 23514 check to 422, 22P02 bad input format to 400. Pre-checking with SELECT races; constraints do not. Money is integer minor units or numeric, never float; timestamps are timestamptz in UTC. Migrations are versioned scripts applied in order everywhere: expand, backfill in batches, then contract, so old code survives rolling deploys. Index big tables with CREATE INDEX CONCURRENTLY to avoid blocking writes.`, checkpoint: "Why add a column nullable first during a live deploy?" },
    ],
    workedExamples: [
      { title: "The last seat race", prompt: "Two students take the final seat simultaneously; both checks pass, course overbooks. Fix it.", reasoning: ["Application checks race.", "Lock the course row inside a transaction.", "Recount after locking, then insert."], solution: "SELECT FOR UPDATE the course, recount, insert if capacity remains, commit. The second waits, recounts, gets 409 course_full.", result: "Exactly one succeeds.", whyItWorks: "Check and insert become atomic together." },
      { title: "Translate the error", prompt: "Duplicate email registration returns raw 500 with Postgres details. Fix it.", reasoning: ["Unique constraint fired: 23505.", "Clients need stable safe responses.", "Details belong in logs."], solution: "Catch 23505 on email, return 409 email_taken, log full error with request id.", result: "Predictable conflict, no leaks.", whyItWorks: "Constraint detects; translation contracts." },
      { title: "Vanishing transfer", prompt: "Debit succeeds, process crashes before credit. Money vanished. Redesign.", reasoning: ["Both writes must be atomic.", "One client, BEGIN to COMMIT.", "Rollback on any error."], solution: "Both updates in one transaction, CHECK balance >= 0, client released in finally.", result: "Both writes or neither.", whyItWorks: "Atomicity survives crashes." },
    ],
    guided: [{ prompt: "Add a NOT NULL department column to a live students table safely.", hints: ["Existing rows have no value yet.", "Old code runs during the deploy."], solution: "Add nullable, deploy code writing it, backfill in batches, then set NOT NULL in a later migration. Keep a rollback or forward-fix plan.", explanation: "Expand, backfill, contract keeps every step compatible." }],
    misconceptions: ["An ORM does not remove SQL, index and transaction knowledge.", "SELECT-then-INSERT does not prevent duplicates; constraints do.", "SQLite is not a toy and Postgres is not mandatory; concurrency decides."],
    transfer: "Pick a multi-write capstone operation. State invariants, enforcing constraints, transaction boundary, and error-code mapping.",
    recap: ["Postgres for concurrent instances; SQLite for single-file simplicity.", "Parameterise values, allowlist identifiers, kill N+1.", "Transactions plus constraints beat checks under races.", "Map error codes honestly; migrate expand, backfill, contract."],
    practice: [
      { prompt: "23503 means?", solution: "Foreign key violation." },
      { prompt: "Why one client per pg transaction?", solution: "Transactions are per-connection." },
      { prompt: "Keyset pagination?", solution: "Continue from last seen id, not OFFSET." },
      { prompt: "Money column type?", solution: "Integer minor units or numeric." },
      { prompt: "CREATE INDEX CONCURRENTLY avoids?", solution: "Blocking writes during indexing." },
      { prompt: "Deadlock code?", solution: "40P01; retry the transaction." },
    ],
  },
  "backend-apis-17": {
    prerequisites: ["You can build validated CRUD endpoints.", "You understand authentication middleware."],
    sections: [
      { heading: "Validation at the boundary", explanation: `Treat body, query, params and headers as hostile until shaped correctly. A schema library such as zod, joi or ajv declares types, ranges, lengths and required fields once, and strips unknown fields, blocking mass assignment where clients set unoffered fields like isAdmin. Validate once at the boundary, pass clean data inward, return 422 with field-level errors forms can display, cap string and array sizes, and check id formats before the database turns a malformed UUID into a 500 instead of a 400.`, code: `function validate(input) {
  const errors = [];
  if (typeof input?.title !== 'string' || !input.title.trim()) errors.push('title_required');
  if (!Number.isInteger(input?.seats) || input.seats < 1 || input.seats > 50) errors.push('seats_1_to_50');
  return errors;
}
console.log(validate({ title: '', seats: 0 }));
console.log(validate({ title: 'Node clinic', seats: 20 }));`, output: `[ 'title_required', 'seats_1_to_50' ]
[]`, checkpoint: "Why strip unknown fields instead of ignoring them?" },
      { heading: "Uploads without trust", explanation: `Uploads arrive as multipart/form-data, parsed by Multer or busboy. Limit file size, count and field sizes; Multer's LIMIT_FILE_SIZE becomes 413. Filename, extension and declared MIME type are attacker-controlled claims. Generate random stored names, verify magic bytes, the opening bytes identifying a format, re-encode images, store outside the web root or in object storage, and serve via authorised signed URLs. Set Content-Disposition and X-Content-Type-Options: nosniff so uploads cannot execute as pages on your origin.`, checkpoint: "avatar.png contains HTML. Which checks and headers stop it running?" },
      { heading: "Streaming, presigned uploads, cleanup", explanation: `Large uploads stream to disk or storage; memory storage suits only tiny files. Delete partials on disconnect and stored files when later steps fail, or orphans accumulate. Presigned URLs keep bytes off your API: you authorise and sign a short-lived storage URL, the client uploads directly, then you verify size and type before marking it usable. Scanning, thumbnails and transcoding run as background jobs with retries, not inside the request.`, checkpoint: "Why is memory storage dangerous for 200 MB videos?" },
      { heading: "WebSockets and scaling real-time", explanation: `A WebSocket starts as an HTTP upgrade, then stays open for two-way messages. ws is the lean library; Socket.IO adds rooms and reconnection. Authenticate at upgrade or first message, closing strangers with 1008, authorise every room join and message type, validate shapes, and rate limit per socket. Ping and pong heartbeats detect dead connections for presence cleanup. Several instances need a pub/sub backplane such as Redis so messages reach sockets on other instances. One-way updates may prefer server-sent events, simpler with automatic reconnection.`, code: `import { WebSocketServer } from 'ws'; // npm install ws
const wss = new WebSocketServer({ noServer: true });
server.on('upgrade', (req, socket, head) => {
  const user = authenticate(req);
  if (!user) { socket.write('HTTP/1.1 401 Unauthorized\\r\\n\\r\\n'); socket.destroy(); return; }
  wss.handleUpgrade(req, socket, head, (ws) => { ws.user = user; wss.emit('connection', ws, req); });
});`, output: `Unauthenticated upgrade: 401, socket destroyed.
Authenticated: connection event with ws.user set.`, checkpoint: "Why authenticate at upgrade, not first chat message?" },
    ],
    workedExamples: [
      { title: "Design the upload contract", prompt: "Assignment PDFs up to 10 MB: limits, checks, storage, errors.", reasoning: ["Parser limits; LIMIT_FILE_SIZE to 413.", "Magic bytes must start %PDF.", "Random key in object storage, signed serving."], solution: "10 MB cap, magic-byte check, metadata only after verification, partial cleanup, 422 wrong type.", result: "Oversized, fake and orphaned files each have a fate.", whyItWorks: "Decisions use verified content, not claims." },
      { title: "Secure the chat room", prompt: "Any socket joins any room by id, including lecturers' private rooms. Fix it.", reasoning: ["Identity is not membership.", "Check membership per join.", "Validate and rate limit messages."], solution: "Verify room membership in the database on join, cap message size and rate, broadcast to verified members only.", result: "Rooms become authorisation boundaries.", whyItWorks: "Long-lived connections need per-action checks." },
      { title: "Mass assignment", prompt: "Profile update passes req.body to the database; a student sets role admin. Fix it.", reasoning: ["Client sent an unoffered field.", "Schemas strip unknown keys.", "Update named columns only."], solution: "Allowlist name and bio in the schema, strip the rest, update those columns explicitly.", result: "Role cannot be set by clients.", whyItWorks: "Allowlists beat blocklists you might forget." },
    ],
    guided: [{ prompt: "Chat works locally; with two production instances messages vanish. Diagnose.", hints: ["Where do sockets live?", "What shared bus fans events out?"], solution: "Each instance only knows its own sockets. Add Redis pub/sub so every instance broadcasts to its local clients, and resync state after reconnect.", explanation: "Real-time state must be shared or messages stay local." }],
    misconceptions: ["Browser validation is user experience, not security.", "Extension and MIME type are claims; magic bytes are evidence.", "Sockets still need auth, authorisation, validation and limits."],
    transfer: "Write contracts for one upload and one real-time feature: limits, checks, errors, storage, room rules, reconnect behaviour.",
    recap: ["Validate and strip at the boundary; 422 with field errors.", "Uploads: limits, magic bytes, random names, safe headers.", "Stream big files or presign direct-to-storage.", "Authenticate upgrades, authorise rooms, heartbeat, pub/sub to scale."],
    practice: [
      { prompt: "LIMIT_FILE_SIZE becomes?", solution: "413 Payload Too Large." },
      { prompt: "Mass assignment in one line?", solution: "Whole body reaches the database, including unoffered fields." },
      { prompt: "Socket policy close code?", solution: "1008." },
      { prompt: "Why presigned URLs?", solution: "Bytes bypass your API; you authorise and verify." },
      { prompt: "Heartbeat purpose?", solution: "Detect dead connections, clean presence." },
      { prompt: "Simpler one-way live updates?", solution: "Server-sent events with auto-reconnect." },
    ],
  },
  "backend-apis-18": {
    prerequisites: ["You have a capstone API or equivalent.", "You can run npm scripts and read env vars."],
    sections: [
      { heading: "Testing at the right levels", explanation: `Unit tests check one function: validation, pricing, permission rules in services. Integration tests check parts together, route plus middleware plus real throwaway database, where constraint, transaction and authorisation bugs live. End-to-end tests drive full journeys and stay few. Node ships node:test with node:assert; vitest, jest and supertest are common. Assert contracts, statuses, error codes and database state, including duplicates, races, expired tokens and oversized bodies. Test databases are disposable, never production.`, code: `import { test } from 'node:test';
import assert from 'node:assert/strict';
test('addition contract', () => { assert.equal(2 + 2, 4); });
test('rejects bad input', async () => {
  await assert.rejects(
    async () => { throw Object.assign(new Error('bad'), { code: 'E_BAD' }); },
    { code: 'E_BAD' });
});`, output: `tests 2
pass 2
fail 0`, checkpoint: "Which level catches the last-seat race, and why not unit tests?" },
      { heading: "Configuration and deployment", explanation: `Environment variables configure one build everywhere: DATABASE_URL, PORT, secrets, origins. Validate at startup and fail fast naming missing variables; a hardcoded fallback secret is worse than crashing. Secrets stay out of git and logs and rotate without code changes. Pipelines install with npm ci, test, migrate, build once, promote the same artifact. Liveness means process up; readiness means able to serve, database included. Rolling deploys run old and new code against one database, so migrations stay backward compatible, shutdown drains on SIGTERM, and rollback redeploys the previous artifact.`, checkpoint: "Why must migrations suit old code during rolling deploys?" },
      { heading: "Observability", explanation: `Structured JSON logs carry level, request id, route, status and duration, never passwords or tokens. Metrics track request and error rates, latency percentiles, pool saturation and event loop delay; alert on user symptoms like error rate and p95 latency, the value 95 percent of requests beat. Traces follow one request across services under a shared id. A request id in every log line and error response turns a complaint into a searchable trail: dashboards say broken, logs say what, traces say where time went.`, checkpoint: "A failed checkout arrives with a request id. Walk your investigation." },
      { heading: "Project API and interview cheat sheet", explanation: `Your portfolio API proves the arc: layered Express, validated inputs, hashed passwords, rotating refresh, Postgres constraints, transactions, migrations, uploads or sockets, unit and integration tests, structured logs, health checks, and a README with architecture and trade-offs. Interview pattern: mechanism, failure prevented, trade-off. Event loop: never block it, stream big data. Auth: slow salted hashes, short access, rotating refresh. Data: constraints and transactions beat checks. Scaling: stateless instances, shared database, pub/sub sockets, caching only with invalidation. Name honest limits; they impress more than buzzwords.`, checkpoint: "Explain your capstone in five minutes: problem, architecture, hardest bug, trade-off, next step." },
    ],
    workedExamples: [
      { title: "The 2 a.m. incident", prompt: "Error rate spikes after deploy. Walk the response.", reasoning: ["Confirm impact via readiness and error rate.", "Filter logs by version and request ids.", "Unclear cause: roll back first."], solution: "Identify the error pattern, roll back the artifact (migration was expand-only), reproduce in staging from captured requests.", result: "Users recover before root cause.", whyItWorks: "Rollback is a designed path." },
      { title: "Scaling question", prompt: "Traffic grows 50 times. What breaks first, what changes?", reasoning: ["Measure bottleneck: CPU, database, connections.", "Stateless instances scale horizontally.", "Shared stores for sessions and sockets."], solution: "Scale instances, pool and index the database, Redis for sessions and pub/sub, cache reads with explicit invalidation.", result: "Sequenced plan tied to evidence.", whyItWorks: "Each step removes a named bottleneck." },
      { title: "Test plan for enrolment", prompt: "List unit, integration and end-to-end cases.", reasoning: ["Rules alone, parts together, full journey.", "Include race, duplicate, expired token."], solution: "Unit: capacity rules. Integration: concurrent last-seat enrolments, duplicate 409, expired token 401. End-to-end: login, enrol, course listed.", result: "Each level proves what only it can.", whyItWorks: "Races live between parts." },
    ],
    guided: [{ prompt: "Write the runbook outline for database-down and error-spike alerts.", hints: ["Impact, checks, mitigation, escalation.", "Rollback and request-id log search belong in it."], solution: "Confirm impact, check readiness and pool metrics, search logs by request id, roll back or fail over, communicate status, then post-incident review.", explanation: "Runbooks turn panic into procedure." }],
    misconceptions: ["Coverage of trivial lines is not confidence; failure cases are.", "Secrets in logs turn observability into a breach.", "Caching costs stale data and invalidation work."],
    transfer: "Write a one-page runbook: deploy, rollback, log search by request id, and responses to database-down and error spikes.",
    recap: ["Unit for rules, integration for parts, few end-to-end.", "Validate config at startup; secrets outside code and logs.", "npm ci, health checks, graceful shutdown, real rollback.", "Logs, symptom alerts and request ids solve incidents."],
    practice: [
      { prompt: "Liveness versus readiness?", solution: "Process up versus able to serve with dependencies." },
      { prompt: "p95 latency?", solution: "95 percent of requests beat this value." },
      { prompt: "Why npm ci in pipelines?", solution: "Exact, reproducible lockfile installs." },
      { prompt: "Bad deploy, unclear cause: first move?", solution: "Roll back, then investigate." },
      { prompt: "Never log what?", solution: "Passwords, tokens, secrets, needless personal data." },
      { prompt: "Interview answer pattern?", solution: "Mechanism, failure prevented, trade-off, honest limit." },
    ],
  },
};
