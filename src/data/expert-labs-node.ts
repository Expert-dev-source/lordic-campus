import type { ExpertLab } from "./expert-labs-types";

export const NODE_LABS: ExpertLab[] = [
  {
    "id": "node-mock-handler",
    "track": "node",
    "title": "01 · Mock request and response handler",
    "lesson": "A Node HTTP handler receives a request object and a response object. In this lab both are simulations: req.query holds parsed query values, res.status(code) sets the status, and res.json(value) sends a JSON body. Real Express and Node handlers follow the same shape, but here there is no server and no socket.",
    "prompt": "Define helloHandler(req, res). Read req.query.name. If it is a string with non-whitespace characters, respond with status 200 and JSON { message: 'Hello, NAME!' } using the trimmed name. Otherwise respond with status 200 and JSON { message: 'Hello, Node!' }.",
    "starter": "function helloHandler(req, res) {\n  // Your code here\n}",
    "solution": "function helloHandler(req, res) {\n  const raw = req && req.query ? req.query.name : \"\";\n  const name = typeof raw === \"string\" ? raw.trim() : \"\";\n  res.status(200);\n  res.json({ message: name ? \"Hello, \" + name + \"!\" : \"Hello, Node!\" });\n}",
    "hints": [
      "Trim the name before checking whether it is empty, and check typeof first so non-strings do not crash.",
      "Call res.status(200) and then res.json(...) with an object that has a message property."
    ],
    "tests": [
      {
        "name": "greets Node by default",
        "hidden": false,
        "script": "const r = res();\nhelloHandler(req({ method: \"GET\", url: \"/\" }), r);\nequal(r.statusCode, 200);\ndeepEqual(r.body, { message: \"Hello, Node!\" });"
      },
      {
        "name": "greets a named visitor",
        "hidden": false,
        "script": "const r = res();\nhelloHandler(req({ method: \"GET\", url: \"/?name=Ada\", query: { name: \"Ada\" } }), r);\nequal(r.statusCode, 200);\ndeepEqual(r.body, { message: \"Hello, Ada!\" });"
      },
      {
        "name": "blank and non-string names fall back",
        "hidden": true,
        "script": "const r1 = res();\nhelloHandler(req({ query: { name: \"   \" } }), r1);\ndeepEqual(r1.body, { message: \"Hello, Node!\" });\nconst r2 = res();\nhelloHandler(req({ query: { name: 42 } }), r2);\ndeepEqual(r2.body, { message: \"Hello, Node!\" });\nconst r3 = res();\nhelloHandler(req({ query: { name: \"  Grace  \" } }), r3);\ndeepEqual(r3.body, { message: \"Hello, Grace!\" });"
      }
    ]
  },
  {
    "id": "node-routing",
    "track": "node",
    "title": "02 · Routing by method and path",
    "lesson": "Routing matches the request method and path together, so GET /users and POST /users are different routes. This lab simulates a tiny router with plain conditionals. Matching is exact: a trailing slash makes a different path unless you deliberately normalise it.",
    "prompt": "Define router(req, res). Match exactly: GET /health responds 200 with { status: 'ok' }; GET /users responds 200 with { users: [] }; POST /users responds 201 with { created: true }. Every other method and path combination responds 404 with { error: 'Not found' }.",
    "starter": "function router(req, res) {\n  // Your code here\n}",
    "solution": "function router(req, res) {\n  if (req.method === \"GET\" && req.url === \"/health\") {\n    res.status(200);\n    res.json({ status: \"ok\" });\n    return;\n  }\n  if (req.method === \"GET\" && req.url === \"/users\") {\n    res.status(200);\n    res.json({ users: [] });\n    return;\n  }\n  if (req.method === \"POST\" && req.url === \"/users\") {\n    res.status(201);\n    res.json({ created: true });\n    return;\n  }\n  res.status(404);\n  res.json({ error: \"Not found\" });\n}",
    "hints": [
      "Check req.method and req.url together for each route, and return after responding.",
      "Put the 404 response last so it only runs when no route matched."
    ],
    "tests": [
      {
        "name": "health route responds ok",
        "hidden": false,
        "script": "const r = res();\nrouter(req({ method: \"GET\", url: \"/health\" }), r);\nequal(r.statusCode, 200);\ndeepEqual(r.body, { status: \"ok\" });"
      },
      {
        "name": "users routes differ by method",
        "hidden": false,
        "script": "const r1 = res();\nrouter(req({ method: \"GET\", url: \"/users\" }), r1);\nequal(r1.statusCode, 200);\ndeepEqual(r1.body, { users: [] });\nconst r2 = res();\nrouter(req({ method: \"POST\", url: \"/users\" }), r2);\nequal(r2.statusCode, 201);\ndeepEqual(r2.body, { created: true });"
      },
      {
        "name": "unknown path is 404",
        "hidden": false,
        "script": "const r = res();\nrouter(req({ method: \"GET\", url: \"/nope\" }), r);\nequal(r.statusCode, 404);\ndeepEqual(r.body, { error: \"Not found\" });"
      },
      {
        "name": "wrong method and trailing slash are 404",
        "hidden": true,
        "script": "const r1 = res();\nrouter(req({ method: \"DELETE\", url: \"/users\" }), r1);\nequal(r1.statusCode, 404);\nconst r2 = res();\nrouter(req({ method: \"GET\", url: \"/users/\" }), r2);\nequal(r2.statusCode, 404);\ndeepEqual(r2.body, { error: \"Not found\" });"
      }
    ]
  },
  {
    "id": "node-middleware",
    "track": "node",
    "title": "03 · Middleware: logger and auth guard",
    "lesson": "Middleware is a function (req, res, next) that either passes control on by calling next() or ends the request with a response. A logger records and always continues; an auth guard continues only for a signed-in user. This is a simulation of the Express middleware pattern, with no real server.",
    "prompt": "Define two functions. makeLogger(logs) takes an array and returns middleware that pushes 'METHOD URL' (for example 'GET /users') onto logs, then calls next(). requireAuth(req, res, next) calls next() only when req.user exists and req.user.id is not undefined, null, or an empty string; otherwise it responds 401 with { error: 'Unauthorized' } and does not call next().",
    "starter": "function makeLogger(logs) {\n  // Your code here\n}\n\nfunction requireAuth(req, res, next) {\n  // Your code here\n}",
    "solution": "function makeLogger(logs) {\n  return function logger(req, res, next) {\n    logs.push(req.method + \" \" + req.url);\n    next();\n  };\n}\n\nfunction requireAuth(req, res, next) {\n  const user = req ? req.user : null;\n  if (user && user.id !== undefined && user.id !== null && user.id !== \"\") {\n    next();\n    return;\n  }\n  res.status(401);\n  res.json({ error: \"Unauthorized\" });\n}",
    "hints": [
      "makeLogger returns a new function; the returned function closes over the logs array.",
      "In requireAuth, respond with 401 instead of calling next() when there is no usable user id."
    ],
    "tests": [
      {
        "name": "logger records and continues",
        "hidden": false,
        "script": "const logs = [];\nconst logger = makeLogger(logs);\nconst next = nextSpy();\nlogger(req({ method: \"GET\", url: \"/users\" }), res(), next);\nlogger(req({ method: \"POST\", url: \"/login\" }), res(), next);\ndeepEqual(logs, [\"GET /users\", \"POST /login\"]);\nequal(Array.isArray(next.calls) ? next.calls.length : next.calls, 2);"
      },
      {
        "name": "auth guard lets a signed-in user through",
        "hidden": false,
        "script": "let calls = 0;\nconst r = res();\nrequireAuth(req({ user: { id: 7 } }), r, () => { calls += 1; });\nequal(calls, 1);"
      },
      {
        "name": "auth guard rejects missing or empty users",
        "hidden": true,
        "script": "let calls = 0;\nconst next = () => { calls += 1; };\nconst r1 = res();\nrequireAuth(req({}), r1, next);\nequal(r1.statusCode, 401);\ndeepEqual(r1.body, { error: \"Unauthorized\" });\nconst r2 = res();\nrequireAuth(req({ user: {} }), r2, next);\nequal(r2.statusCode, 401);\nconst r3 = res();\nrequireAuth(req({ user: { id: \"\" } }), r3, next);\nequal(r3.statusCode, 401);\nequal(calls, 0);"
      }
    ]
  },
  {
    "id": "node-validation",
    "track": "node",
    "title": "04 · Request body validation",
    "lesson": "Never trust a request body. Validate each field on the server and collect every problem at once, so the client can fix all of them in one round trip. Returning an errors object keyed by field name makes it easy to show messages next to the right inputs.",
    "prompt": "Define validateSignup(body). Treat a null or non-object body as {}. Return { ok, errors } where errors maps field names to messages. Rules: name must be a string whose trimmed length is at least 2, else errors.name is 'Name is required'. email must be a string matching a simple address shape (something, @, something, a dot, something, no spaces), else errors.email is 'Valid email is required'. password must be a string of at least 8 characters, else errors.password is 'Password must be at least 8 characters'. age is optional, but when present it must be an integer from 13 to 120, else errors.age is 'Age must be between 13 and 120'. ok is true only when errors is empty.",
    "starter": "function validateSignup(body) {\n  // Your code here\n}",
    "solution": "function validateSignup(body) {\n  const input = body && typeof body === \"object\" ? body : {};\n  const errors = {};\n  if (typeof input.name !== \"string\" || input.name.trim().length < 2) {\n    errors.name = \"Name is required\";\n  }\n  const email = typeof input.email === \"string\" ? input.email.trim() : \"\";\n  if (!/^[^\\s@]+@[^\\s@]+\\.[^\\s@]+$/.test(email)) {\n    errors.email = \"Valid email is required\";\n  }\n  if (typeof input.password !== \"string\" || input.password.length < 8) {\n    errors.password = \"Password must be at least 8 characters\";\n  }\n  if (input.age !== undefined) {\n    if (!Number.isInteger(input.age) || input.age < 13 || input.age > 120) {\n      errors.age = \"Age must be between 13 and 120\";\n    }\n  }\n  return { ok: Object.keys(errors).length === 0, errors: errors };\n}",
    "hints": [
      "Start from an empty errors object and add one entry per failed rule instead of returning early.",
      "Guard every field with a typeof check before calling string methods on it."
    ],
    "tests": [
      {
        "name": "valid signup passes",
        "hidden": false,
        "script": "const result = validateSignup({ name: \"Ada\", email: \"ada@example.com\", password: \"correct horse\", age: 30 });\nequal(result.ok, true);\ndeepEqual(result.errors, {});"
      },
      {
        "name": "all field errors are collected",
        "hidden": false,
        "script": "const result = validateSignup({ name: \"A\", email: \"not-an-email\", password: \"short\" });\nequal(result.ok, false);\nequal(result.errors.name, \"Name is required\");\nequal(result.errors.email, \"Valid email is required\");\nequal(result.errors.password, \"Password must be at least 8 characters\");"
      },
      {
        "name": "age is optional but checked when present",
        "hidden": true,
        "script": "equal(validateSignup({ name: \"Ada\", email: \"ada@example.com\", password: \"12345678\" }).ok, true);\nconst young = validateSignup({ name: \"Ada\", email: \"ada@example.com\", password: \"12345678\", age: 12 });\nequal(young.ok, false);\nequal(young.errors.age, \"Age must be between 13 and 120\");\nconst fractional = validateSignup({ name: \"Ada\", email: \"ada@example.com\", password: \"12345678\", age: 30.5 });\nequal(fractional.errors.age, \"Age must be between 13 and 120\");"
      },
      {
        "name": "null body fails safely",
        "hidden": true,
        "script": "const result = validateSignup(null);\nequal(result.ok, false);\nequal(Object.keys(result.errors).length, 3);"
      }
    ]
  },
  {
    "id": "node-crud-store",
    "track": "node",
    "title": "05 · REST CRUD with an in-memory store",
    "lesson": "CRUD means create, read, update, and delete. This lab simulates a database table with an in-memory array, so data vanishes when the process ends; a real app would use a database. Two habits matter even here: ids are never reused, and callers get copies so they cannot mutate your stored records.",
    "prompt": "Define createUserStore() returning an object with list(), get(id), create(data), update(id, patch), and remove(id). create(data) stores { id, name: data.name, email: data.email } with ids starting at 1 and increasing, never reusing an id after removal, and returns a copy of the stored user. list() returns copies of all users in insertion order. get(id) returns a copy or null. update(id, patch) changes only name and email when those keys are present in patch (patch cannot change id), returning a copy of the updated user or null when missing. remove(id) deletes and returns true, or false when missing. Mutating a returned copy must not change the store.",
    "starter": "function createUserStore() {\n  // Your code here\n}",
    "solution": "function createUserStore() {\n  let nextId = 1;\n  const users = [];\n  function copy(user) {\n    return { id: user.id, name: user.name, email: user.email };\n  }\n  function find(id) {\n    for (const user of users) {\n      if (user.id === id) return user;\n    }\n    return null;\n  }\n  return {\n    list: function () {\n      return users.map(copy);\n    },\n    get: function (id) {\n      const user = find(id);\n      return user ? copy(user) : null;\n    },\n    create: function (data) {\n      const user = { id: nextId, name: data.name, email: data.email };\n      nextId += 1;\n      users.push(user);\n      return copy(user);\n    },\n    update: function (id, patch) {\n      const user = find(id);\n      if (!user) return null;\n      if (patch && patch.name !== undefined) user.name = patch.name;\n      if (patch && patch.email !== undefined) user.email = patch.email;\n      return copy(user);\n    },\n    remove: function (id) {\n      for (let i = 0; i < users.length; i += 1) {\n        if (users[i].id === id) {\n          users.splice(i, 1);\n          return true;\n        }\n      }\n      return false;\n    },\n  };\n}",
    "hints": [
      "Keep the users array and a nextId counter inside the closure so each store is independent.",
      "Return a fresh object from every read so outside code cannot mutate stored records."
    ],
    "tests": [
      {
        "name": "create, list, and get",
        "hidden": false,
        "script": "const store = createUserStore();\nconst ada = store.create({ name: \"Ada\", email: \"ada@example.com\" });\nconst grace = store.create({ name: \"Grace\", email: \"grace@example.com\" });\nequal(ada.id, 1);\nequal(grace.id, 2);\ndeepEqual(store.list(), [\n  { id: 1, name: \"Ada\", email: \"ada@example.com\" },\n  { id: 2, name: \"Grace\", email: \"grace@example.com\" },\n]);\ndeepEqual(store.get(2), { id: 2, name: \"Grace\", email: \"grace@example.com\" });"
      },
      {
        "name": "update and remove",
        "hidden": false,
        "script": "const store = createUserStore();\nstore.create({ name: \"Ada\", email: \"ada@example.com\" });\nconst updated = store.update(1, { email: \"ada@new.example.com\", id: 99 });\ndeepEqual(updated, { id: 1, name: \"Ada\", email: \"ada@new.example.com\" });\nequal(store.remove(1), true);\ndeepEqual(store.list(), []);"
      },
      {
        "name": "returned copies cannot mutate the store",
        "hidden": true,
        "script": "const store = createUserStore();\nconst created = store.create({ name: \"Ada\", email: \"ada@example.com\" });\ncreated.name = \"Hacked\";\nstore.list()[0].email = \"hacked@example.com\";\ndeepEqual(store.get(1), { id: 1, name: \"Ada\", email: \"ada@example.com\" });"
      },
      {
        "name": "missing records and id reuse",
        "hidden": true,
        "script": "const store = createUserStore();\nstore.create({ name: \"Ada\", email: \"ada@example.com\" });\nequal(store.get(42), null);\nequal(store.update(42, { name: \"Nobody\" }), null);\nequal(store.remove(42), false);\nstore.remove(1);\nconst next = store.create({ name: \"Grace\", email: \"grace@example.com\" });\nequal(next.id, 2);"
      }
    ]
  },
  {
    "id": "node-async-errors",
    "track": "node",
    "title": "06 · Async error handling",
    "lesson": "An async handler that throws produces a rejected promise, and a plain try/catch around the call will not catch it unless you await. The standard fix is a wrapper that awaits the handler and forwards any error to next(err), where one error-handling middleware turns it into a response. In real APIs, hide internal error details from clients; this simulation keeps messages visible so you can see the flow.",
    "prompt": "Define two functions. asyncHandler(fn) returns an async middleware (req, res, next) that awaits fn(req, res, next) and, if fn throws or rejects, calls next(err) with that error. errorHandler(err, req, res, next) responds with err.statusCode when it is an integer from 400 to 599, otherwise 500, and JSON { error: message } where message is err.message when it is a non-empty string, otherwise 'Internal server error'.",
    "starter": "function asyncHandler(fn) {\n  // Your code here\n}\n\nfunction errorHandler(err, req, res, next) {\n  // Your code here\n}",
    "solution": "function asyncHandler(fn) {\n  return async function wrapped(req, res, next) {\n    try {\n      await fn(req, res, next);\n    } catch (err) {\n      next(err);\n    }\n  };\n}\n\nfunction errorHandler(err, req, res, next) {\n  const status =\n    err && Number.isInteger(err.statusCode) && err.statusCode >= 400 && err.statusCode <= 599\n      ? err.statusCode\n      : 500;\n  const message =\n    err && typeof err.message === \"string\" && err.message.length > 0\n      ? err.message\n      : \"Internal server error\";\n  res.status(status);\n  res.json({ error: message });\n}",
    "hints": [
      "The wrapper must be async and await fn inside try/catch, or rejections slip past.",
      "Validate err.statusCode before trusting it; anything odd becomes a 500."
    ],
    "tests": [
      {
        "name": "successful async handler responds normally",
        "hidden": false,
        "script": "let nextCalls = 0;\nconst handler = asyncHandler(async (req, res) => {\n  await delay(1);\n  res.status(200);\n  res.json({ ok: true });\n});\nconst r = res();\nawait handler(req({}), r, () => { nextCalls += 1; });\nequal(r.statusCode, 200);\ndeepEqual(r.body, { ok: true });\nequal(nextCalls, 0);"
      },
      {
        "name": "rejected handler forwards the error to next",
        "hidden": false,
        "script": "const failure = new Error(\"database is down\");\nconst handler = asyncHandler(async () => {\n  await delay(1);\n  throw failure;\n});\nlet seen = null;\nawait handler(req({}), res(), (err) => { seen = err; });\nequal(seen, failure);"
      },
      {
        "name": "synchronous throw is forwarded too",
        "hidden": true,
        "script": "const handler = asyncHandler(() => {\n  throw new Error(\"sync boom\");\n});\nlet seen = null;\nawait handler(req({}), res(), (err) => { seen = err; });\nassert(seen instanceof Error, \"expected an Error to reach next\");\nequal(seen.message, \"sync boom\");"
      },
      {
        "name": "error handler uses status and message",
        "hidden": false,
        "script": "const err = new Error(\"User not found\");\nerr.statusCode = 404;\nconst r = res();\nerrorHandler(err, req({}), r, () => {});\nequal(r.statusCode, 404);\ndeepEqual(r.body, { error: \"User not found\" });"
      },
      {
        "name": "error handler defaults to 500",
        "hidden": true,
        "script": "const r1 = res();\nerrorHandler(new Error(\"\"), req({}), r1, () => {});\nequal(r1.statusCode, 500);\ndeepEqual(r1.body, { error: \"Internal server error\" });\nconst weird = new Error(\"odd status\");\nweird.statusCode = 200;\nconst r2 = res();\nerrorHandler(weird, req({}), r2, () => {});\nequal(r2.statusCode, 500);\ndeepEqual(r2.body, { error: \"odd status\" });"
      }
    ]
  },
  {
    "id": "node-pagination",
    "track": "node",
    "title": "07 · Pagination",
    "lesson": "List endpoints should never return everything at once. Pagination slices the full list into pages and reports totals so the client can render page controls. Defensive defaults matter: page numbers arrive as untrusted input, so clamp them into a sane range and cap the page size.",
    "prompt": "Define paginate(items, page, perPage). A non-array items counts as an empty list. page must be a finite number, floored, at least 1, otherwise 1. perPage must be a finite number, floored, at least 1, otherwise 10, and is capped at 50. Return { items, page, perPage, total, totalPages } where items is the slice for that page, total is the full length, and totalPages is the ceiling of total divided by perPage (0 when total is 0). When page is beyond the last page and total is above 0, clamp page to totalPages.",
    "starter": "function paginate(items, page, perPage) {\n  // Your code here\n}",
    "solution": "function paginate(items, page, perPage) {\n  const list = Array.isArray(items) ? items : [];\n  let p = typeof page === \"number\" && Number.isFinite(page) ? Math.floor(page) : 1;\n  if (p < 1) p = 1;\n  let pp = typeof perPage === \"number\" && Number.isFinite(perPage) ? Math.floor(perPage) : 10;\n  if (pp < 1) pp = 10;\n  if (pp > 50) pp = 50;\n  const total = list.length;\n  const totalPages = total === 0 ? 0 : Math.ceil(total / pp);\n  if (totalPages > 0 && p > totalPages) p = totalPages;\n  const start = (p - 1) * pp;\n  return {\n    items: list.slice(start, start + pp),\n    page: p,\n    perPage: pp,\n    total: total,\n    totalPages: totalPages,\n  };\n}",
    "hints": [
      "Normalise page and perPage first, then compute totalPages before slicing.",
      "The slice start is (page - 1) * perPage, and the end is start + perPage."
    ],
    "tests": [
      {
        "name": "slices the requested page",
        "hidden": false,
        "script": "const result = paginate([1, 2, 3, 4, 5], 2, 2);\ndeepEqual(result.items, [3, 4]);\nequal(result.page, 2);\nequal(result.perPage, 2);\nequal(result.total, 5);\nequal(result.totalPages, 3);"
      },
      {
        "name": "last partial page and empty list",
        "hidden": false,
        "script": "deepEqual(paginate([1, 2, 3, 4, 5], 3, 2).items, [5]);\nconst empty = paginate([], 1, 10);\ndeepEqual(empty.items, []);\nequal(empty.total, 0);\nequal(empty.totalPages, 0);"
      },
      {
        "name": "page beyond the end is clamped",
        "hidden": true,
        "script": "const result = paginate([1, 2, 3], 99, 2);\nequal(result.page, 2);\ndeepEqual(result.items, [3]);"
      },
      {
        "name": "invalid inputs get safe defaults",
        "hidden": true,
        "script": "const result = paginate([1, 2, 3], \"2\", 0);\nequal(result.page, 1);\nequal(result.perPage, 10);\ndeepEqual(result.items, [1, 2, 3]);\nconst capped = paginate([1, 2, 3], 1, 500);\nequal(capped.perPage, 50);\nconst notArray = paginate(null, 1, 10);\ndeepEqual(notArray.items, []);\nequal(notArray.total, 0);"
      }
    ]
  },
  {
    "id": "node-query-parsing",
    "track": "node",
    "title": "08 · Query string parsing",
    "lesson": "Everything after the ? in a URL is the query string: key=value pairs joined by &. Values are always strings, spaces may arrive as + or %20, and a repeated key means the client sent several values. This lab simulates what a framework does before filling req.query.",
    "prompt": "Define parseQuery(url). Return {} when url is not a string, has no ?, or has nothing after the ?. Ignore any #fragment. Split pairs on &, ignore empty pairs, and split each pair on the first =. A key with no = gets the empty string. Decode keys and values with decodeURIComponent after turning + into a space; if decoding throws, keep the plus-replaced text as is. A repeated key collects its values into an array in order; a key seen once stays a plain string.",
    "starter": "function parseQuery(url) {\n  // Your code here\n}",
    "solution": "function parseQuery(url) {\n  const result = {};\n  if (typeof url !== \"string\") return result;\n  const qIndex = url.indexOf(\"?\");\n  if (qIndex === -1) return result;\n  let query = url.slice(qIndex + 1);\n  const hashIndex = query.indexOf(\"#\");\n  if (hashIndex !== -1) query = query.slice(0, hashIndex);\n  if (!query) return result;\n  function decodePart(part) {\n    const spaced = part.replace(/\\+/g, \" \");\n    try {\n      return decodeURIComponent(spaced);\n    } catch (err) {\n      return spaced;\n    }\n  }\n  function setValue(key, value) {\n    if (key === \"__proto__\") {\n      Object.defineProperty(result, key, {\n        value: value,\n        enumerable: true,\n        writable: true,\n        configurable: true,\n      });\n      return;\n    }\n    result[key] = value;\n  }\n  for (const pair of query.split(\"&\")) {\n    if (!pair) continue;\n    const eqIndex = pair.indexOf(\"=\");\n    const rawKey = eqIndex === -1 ? pair : pair.slice(0, eqIndex);\n    const rawValue = eqIndex === -1 ? \"\" : pair.slice(eqIndex + 1);\n    const key = decodePart(rawKey);\n    const value = decodePart(rawValue);\n    if (Object.prototype.hasOwnProperty.call(result, key)) {\n      const existing = result[key];\n      if (Array.isArray(existing)) existing.push(value);\n      else setValue(key, [existing, value]);\n    } else {\n      setValue(key, value);\n    }\n  }\n  return result;\n}",
    "hints": [
      "Find the first ? and work only on the text after it, cutting off any #fragment.",
      "When a key repeats, turn the stored string into an array and push later values onto it."
    ],
    "tests": [
      {
        "name": "parses simple pairs as strings",
        "hidden": false,
        "script": "deepEqual(parseQuery(\"/users?page=2&sort=name\"), { page: \"2\", sort: \"name\" });"
      },
      {
        "name": "decodes plus and percent escapes",
        "hidden": false,
        "script": "deepEqual(parseQuery(\"/search?q=hello+world&city=New%20York\"), { q: \"hello world\", city: \"New York\" });"
      },
      {
        "name": "no query string gives an empty object",
        "hidden": false,
        "script": "deepEqual(parseQuery(\"/users\"), {});\ndeepEqual(parseQuery(\"/users?\"), {});\ndeepEqual(parseQuery(null), {});"
      },
      {
        "name": "repeated keys, bare keys, fragments, bad escapes",
        "hidden": true,
        "script": "deepEqual(parseQuery(\"/x?tag=a&tag=b&tag=c\"), { tag: [\"a\", \"b\", \"c\"] });\ndeepEqual(parseQuery(\"/x?debug&page=1#top\"), { debug: \"\", page: \"1\" });\ndeepEqual(parseQuery(\"/x?q=100%\"), { q: \"100%\" });\ndeepEqual(parseQuery(\"/x?a=1&&b=2\"), { a: \"1\", b: \"2\" });"
      }
    ]
  },
  {
    "id": "node-cors-headers",
    "track": "node",
    "title": "09 · Headers and CORS",
    "lesson": "CORS headers tell a browser which other origins may read your API responses. The browser first sends a preflight OPTIONS request for anything beyond a simple request, and your server must answer it with the allow headers and no body. This lab simulates that middleware; note that a wildcard origin must never be combined with credentialed requests in a real app.",
    "prompt": "Define corsMiddleware(allowedOrigin) returning middleware (req, res, next). Use allowedOrigin when it is a non-empty string, otherwise '*'. Always set headers: Access-Control-Allow-Origin to that origin, Access-Control-Allow-Methods to 'GET, POST, PUT, DELETE, OPTIONS', Access-Control-Allow-Headers to 'Content-Type, Authorization', and Vary to 'Origin'. For an OPTIONS request, respond 204 with an empty string body and do not call next(). For any other method, call next() without responding.",
    "starter": "function corsMiddleware(allowedOrigin) {\n  // Your code here\n}",
    "solution": "function corsMiddleware(allowedOrigin) {\n  const origin =\n    typeof allowedOrigin === \"string\" && allowedOrigin.length > 0 ? allowedOrigin : \"*\";\n  return function cors(req, res, next) {\n    res.set(\"Access-Control-Allow-Origin\", origin);\n    res.set(\"Access-Control-Allow-Methods\", \"GET, POST, PUT, DELETE, OPTIONS\");\n    res.set(\"Access-Control-Allow-Headers\", \"Content-Type, Authorization\");\n    res.set(\"Vary\", \"Origin\");\n    if (req.method === \"OPTIONS\") {\n      res.status(204);\n      res.send(\"\");\n      return;\n    }\n    next();\n  };\n}",
    "hints": [
      "Set all four headers before deciding whether this is a preflight request.",
      "OPTIONS gets a 204 with an empty body and no next() call; everything else continues."
    ],
    "tests": [
      {
        "name": "normal request gets headers and continues",
        "hidden": false,
        "script": "const header = (r, name) => (r.headers[name] !== undefined ? r.headers[name] : r.headers[name.toLowerCase()]);\nlet calls = 0;\nconst r = res();\ncorsMiddleware(\"https://example.com\")(req({ method: \"GET\", url: \"/users\" }), r, () => { calls += 1; });\nequal(header(r, \"Access-Control-Allow-Origin\"), \"https://example.com\");\nequal(header(r, \"Access-Control-Allow-Methods\"), \"GET, POST, PUT, DELETE, OPTIONS\");\nequal(header(r, \"Access-Control-Allow-Headers\"), \"Content-Type, Authorization\");\nequal(header(r, \"Vary\"), \"Origin\");\nequal(calls, 1);"
      },
      {
        "name": "preflight OPTIONS is answered with 204",
        "hidden": false,
        "script": "let calls = 0;\nconst r = res();\ncorsMiddleware(\"https://example.com\")(req({ method: \"OPTIONS\", url: \"/users\" }), r, () => { calls += 1; });\nequal(r.statusCode, 204);\nequal(r.body, \"\");\nequal(calls, 0);"
      },
      {
        "name": "missing origin falls back to wildcard",
        "hidden": true,
        "script": "const header = (r, name) => (r.headers[name] !== undefined ? r.headers[name] : r.headers[name.toLowerCase()]);\nconst r = res();\ncorsMiddleware()(req({ method: \"POST\", url: \"/users\" }), r, () => {});\nequal(header(r, \"Access-Control-Allow-Origin\"), \"*\");\nconst r2 = res();\ncorsMiddleware(\"\")(req({ method: \"GET\", url: \"/\" }), r2, () => {});\nequal(header(r2, \"Access-Control-Allow-Origin\"), \"*\");"
      }
    ]
  },
  {
    "id": "node-rate-limit",
    "track": "node",
    "title": "10 · Rate limiting",
    "lesson": "Rate limiting protects an API from abuse by capping how many requests one client may make in a time window. This simulation uses a fixed window per client and an injected clock function, which makes time testable without waiting. Real deployments usually key by IP or API key and store counters in a shared store like Redis.",
    "prompt": "Define createRateLimiter(limit, windowMs, now) returning middleware (req, res, next). now is an optional clock function returning milliseconds; default to Date.now. The client key is req.headers['x-client-id'] as a string, or 'unknown' when missing. Each client gets a fixed window starting at its first request; at or after windowMs past the window start, the count resets. Allowed requests set header X-RateLimit-Remaining to the remaining allowance after this request, as a string, then call next(). Requests beyond limit in the window respond 429 with { error: 'Too many requests' }, set Retry-After to the whole seconds until the window resets (rounded up, as a string), and do not call next().",
    "starter": "function createRateLimiter(limit, windowMs, now) {\n  // Your code here\n}",
    "solution": "function createRateLimiter(limit, windowMs, now) {\n  const clock = typeof now === \"function\" ? now : Date.now;\n  const buckets = new Map();\n  return function rateLimit(req, res, next) {\n    const rawKey = req && req.headers ? req.headers[\"x-client-id\"] : undefined;\n    const key = rawKey ? String(rawKey) : \"unknown\";\n    const time = clock();\n    let bucket = buckets.get(key);\n    if (!bucket || time >= bucket.resetAt) {\n      bucket = { count: 0, resetAt: time + windowMs };\n      buckets.set(key, bucket);\n    }\n    bucket.count += 1;\n    if (bucket.count > limit) {\n      res.set(\"Retry-After\", String(Math.ceil((bucket.resetAt - time) / 1000)));\n      res.status(429);\n      res.json({ error: \"Too many requests\" });\n      return;\n    }\n    res.set(\"X-RateLimit-Remaining\", String(limit - bucket.count));\n    next();\n  };\n}",
    "hints": [
      "Store one bucket per client key with a count and a reset time, resetting when the clock passes it.",
      "Increment first, then compare against limit; remaining is limit minus the new count."
    ],
    "tests": [
      {
        "name": "allows up to the limit and reports remaining",
        "hidden": false,
        "script": "const header = (r, name) => (r.headers[name] !== undefined ? r.headers[name] : r.headers[name.toLowerCase()]);\nlet time = 0;\nconst limiter = createRateLimiter(2, 1000, () => time);\nlet calls = 0;\nconst next = () => { calls += 1; };\nconst r1 = res();\nlimiter(req({ headers: { \"x-client-id\": \"a\" } }), r1, next);\nequal(header(r1, \"X-RateLimit-Remaining\"), \"1\");\nconst r2 = res();\nlimiter(req({ headers: { \"x-client-id\": \"a\" } }), r2, next);\nequal(header(r2, \"X-RateLimit-Remaining\"), \"0\");\nequal(calls, 2);"
      },
      {
        "name": "blocks beyond the limit with 429 and Retry-After",
        "hidden": false,
        "script": "const header = (r, name) => (r.headers[name] !== undefined ? r.headers[name] : r.headers[name.toLowerCase()]);\nlet time = 0;\nconst limiter = createRateLimiter(1, 5000, () => time);\nlet calls = 0;\nconst next = () => { calls += 1; };\nlimiter(req({ headers: { \"x-client-id\": \"a\" } }), res(), next);\ntime = 1500;\nconst r = res();\nlimiter(req({ headers: { \"x-client-id\": \"a\" } }), r, next);\nequal(r.statusCode, 429);\ndeepEqual(r.body, { error: \"Too many requests\" });\nequal(header(r, \"Retry-After\"), \"4\");\nequal(calls, 1);"
      },
      {
        "name": "window resets at the boundary",
        "hidden": true,
        "script": "let time = 0;\nconst limiter = createRateLimiter(1, 1000, () => time);\nlet calls = 0;\nconst next = () => { calls += 1; };\nlimiter(req({ headers: { \"x-client-id\": \"a\" } }), res(), next);\ntime = 999;\nconst blocked = res();\nlimiter(req({ headers: { \"x-client-id\": \"a\" } }), blocked, next);\nequal(blocked.statusCode, 429);\ntime = 1000;\nlimiter(req({ headers: { \"x-client-id\": \"a\" } }), res(), next);\nequal(calls, 2);"
      },
      {
        "name": "clients are limited separately",
        "hidden": true,
        "script": "let time = 0;\nconst limiter = createRateLimiter(1, 1000, () => time);\nlet calls = 0;\nconst next = () => { calls += 1; };\nlimiter(req({ headers: { \"x-client-id\": \"a\" } }), res(), next);\nlimiter(req({ headers: { \"x-client-id\": \"b\" } }), res(), next);\nlimiter(req({}), res(), next);\nequal(calls, 3);\nconst blocked = res();\nlimiter(req({}), blocked, next);\nequal(blocked.statusCode, 429);\nequal(calls, 3);"
      }
    ]
  },
  {
    "id": "node-password-hash-simulation",
    "track": "node",
    "title": "11 · Password hashing (simulation only)",
    "lesson": "Simulation only: the mixing function in this lab is NOT secure and must never protect real passwords. It exists so you can practise the shape of the flow: hash with a per-user salt, store the result, and verify by recomputing. Real apps use a slow, salted password hash such as bcrypt, scrypt, or argon2 from a maintained library, with a random salt per user.",
    "prompt": "Define fakeHash(password, salt) and verifyPassword(password, stored). fakeHash throws a TypeError when password or salt is not a non-empty string. Otherwise it mixes the string salt + ':' + password starting from hash 5381, applying hash = ((hash * 31) + charCode) >>> 0 for each character, and returns 'sim$' + salt + '$' + hash in base 36. Salts contain no $ character. verifyPassword returns true only when stored is a well-formed sim value whose salt recomputes to exactly the stored string for the given password; it returns false for a wrong password and for any malformed input instead of throwing.",
    "starter": "function fakeHash(password, salt) {\n  // Your code here\n}\n\nfunction verifyPassword(password, stored) {\n  // Your code here\n}",
    "solution": "function fakeHash(password, salt) {\n  if (typeof password !== \"string\" || password.length === 0) {\n    throw new TypeError(\"password must be a non-empty string\");\n  }\n  if (typeof salt !== \"string\" || salt.length === 0) {\n    throw new TypeError(\"salt must be a non-empty string\");\n  }\n  const input = salt + \":\" + password;\n  let hash = 5381;\n  for (let i = 0; i < input.length; i += 1) {\n    hash = ((hash * 31) + input.charCodeAt(i)) >>> 0;\n  }\n  return \"sim$\" + salt + \"$\" + hash.toString(36);\n}\n\nfunction verifyPassword(password, stored) {\n  if (typeof password !== \"string\" || typeof stored !== \"string\") return false;\n  const parts = stored.split(\"$\");\n  if (parts.length !== 3 || parts[0] !== \"sim\" || !parts[1] || !parts[2]) return false;\n  try {\n    return fakeHash(password, parts[1]) === stored;\n  } catch (err) {\n    return false;\n  }\n}",
    "hints": [
      "The stored string carries the salt, so verification can extract it and recompute the hash.",
      "verifyPassword should catch its own errors and answer false for malformed stored values."
    ],
    "tests": [
      {
        "name": "hash is deterministic and salted",
        "hidden": false,
        "script": "const first = fakeHash(\"correct horse\", \"salt-a\");\nconst second = fakeHash(\"correct horse\", \"salt-a\");\nconst otherSalt = fakeHash(\"correct horse\", \"salt-b\");\nequal(first, second);\nassert(first !== otherSalt, \"different salts should give different hashes\");\nassert(first.indexOf(\"sim$salt-a$\") === 0, \"stored value should start with sim, the salt, and a separator\");"
      },
      {
        "name": "verify accepts the right password only",
        "hidden": false,
        "script": "const stored = fakeHash(\"correct horse\", \"salt-a\");\nequal(verifyPassword(\"correct horse\", stored), true);\nequal(verifyPassword(\"wrong horse\", stored), false);"
      },
      {
        "name": "malformed stored values verify as false",
        "hidden": true,
        "script": "equal(verifyPassword(\"correct horse\", \"not-a-hash\"), false);\nequal(verifyPassword(\"correct horse\", \"sim$$abc\"), false);\nequal(verifyPassword(\"correct horse\", null), false);\nequal(verifyPassword(\"\", fakeHash(\"correct horse\", \"salt-a\")), false);"
      },
      {
        "name": "fakeHash rejects empty inputs",
        "hidden": true,
        "script": "let threw = false;\ntry {\n  fakeHash(\"\", \"salt-a\");\n} catch (err) {\n  threw = err instanceof TypeError;\n}\nassert(threw, \"empty password should throw a TypeError\");\nthrew = false;\ntry {\n  fakeHash(\"correct horse\", \"\");\n} catch (err) {\n  threw = err instanceof TypeError;\n}\nassert(threw, \"empty salt should throw a TypeError\");"
      }
    ]
  },
  {
    "id": "node-fs-path-simulation",
    "track": "node",
    "title": "12 · Files and paths (simulated fs)",
    "lesson": "Real Node code reads files with the fs module and builds paths with the path module. Here both are simulated: an fs object is injected with existsSync, readFileSync, and writeFileSync methods, so tests can use an in-memory fake instead of your disk. Injecting dependencies like this is also how real code stays testable.",
    "prompt": "Define three functions. joinPath(...parts) joins string parts with single slashes: empty or non-string parts are ignored, repeated slashes collapse to one, a trailing slash is removed unless the result is exactly '/', a leading slash from the first part is kept, dot segments are left as they are, and no usable parts returns '.'. fileExtension(path) returns the text after the last dot in the final path segment, preserving case, or '' when there is no such dot, the dot starts the segment (like '.env'), or nothing follows the dot. readTextFile(fs, path) returns null when fs.existsSync(path) is false, otherwise fs.readFileSync(path, 'utf8'). writeTextFile(fs, path, content) calls fs.writeFileSync(path, String(content), 'utf8') and returns true.",
    "starter": "function joinPath() {\n  // Your code here\n}\n\nfunction fileExtension(path) {\n  // Your code here\n}\n\nfunction readTextFile(fs, path) {\n  // Your code here\n}\n\nfunction writeTextFile(fs, path, content) {\n  // Your code here\n}",
    "solution": "function joinPath() {\n  const parts = [];\n  for (let i = 0; i < arguments.length; i += 1) {\n    const part = arguments[i];\n    if (typeof part === \"string\" && part.length > 0) parts.push(part);\n  }\n  if (parts.length === 0) return \".\";\n  let joined = parts.join(\"/\").replace(/\\/+/g, \"/\");\n  if (joined.length > 1 && joined.endsWith(\"/\")) {\n    joined = joined.slice(0, joined.length - 1);\n  }\n  return joined;\n}\n\nfunction fileExtension(path) {\n  if (typeof path !== \"string\") return \"\";\n  const segment = path.slice(path.lastIndexOf(\"/\") + 1);\n  const dotIndex = segment.lastIndexOf(\".\");\n  if (dotIndex <= 0 || dotIndex === segment.length - 1) return \"\";\n  return segment.slice(dotIndex + 1);\n}\n\nfunction readTextFile(fs, path) {\n  if (!fs.existsSync(path)) return null;\n  return fs.readFileSync(path, \"utf8\");\n}\n\nfunction writeTextFile(fs, path, content) {\n  fs.writeFileSync(path, String(content), \"utf8\");\n  return true;\n}",
    "hints": [
      "joinPath can join everything with slashes first, then collapse repeats and trim the trailing slash.",
      "For the extension, look only at the text after the last slash, then at its last dot."
    ],
    "tests": [
      {
        "name": "joinPath builds clean paths",
        "hidden": false,
        "script": "equal(joinPath(\"src\", \"data\", \"users.json\"), \"src/data/users.json\");\nequal(joinPath(\"/var/\", \"/www/\", \"index.html\"), \"/var/www/index.html\");\nequal(joinPath(\"src/\", \"\", \"app.js\"), \"src/app.js\");"
      },
      {
        "name": "read and write through the injected fs",
        "hidden": false,
        "script": "const files = { \"notes.txt\": \"hello\" };\nconst fakeFs = {\n  existsSync: (path) => Object.prototype.hasOwnProperty.call(files, path),\n  readFileSync: (path, encoding) => {\n    equal(encoding, \"utf8\");\n    return files[path];\n  },\n  writeFileSync: (path, content, encoding) => {\n    equal(encoding, \"utf8\");\n    files[path] = content;\n  },\n};\nequal(readTextFile(fakeFs, \"notes.txt\"), \"hello\");\nequal(readTextFile(fakeFs, \"missing.txt\"), null);\nequal(writeTextFile(fakeFs, \"count.txt\", 42), true);\nequal(files[\"count.txt\"], \"42\");"
      },
      {
        "name": "fileExtension reads the final segment",
        "hidden": false,
        "script": "equal(fileExtension(\"archive.tar.gz\"), \"gz\");\nequal(fileExtension(\"src/app.test.js\"), \"js\");\nequal(fileExtension(\"README\"), \"\");"
      },
      {
        "name": "path edge cases",
        "hidden": true,
        "script": "equal(joinPath(), \".\");\nequal(joinPath(\"\", null), \".\");\nequal(joinPath(\"/\"), \"/\");\nequal(joinPath(\"a\", \".\", \"b\"), \"a/./b\");\nequal(fileExtension(\".env\"), \"\");\nequal(fileExtension(\"photo.JPG\"), \"JPG\");\nequal(fileExtension(\"folder.name/file\"), \"\");\nequal(fileExtension(\"file.\"), \"\");"
      }
    ]
  },
  {
    "id": "node-env-config",
    "track": "node",
    "title": "13 · Environment configuration",
    "lesson": "Configuration comes from environment variables so the same build can run anywhere: a port from the host, a database URL per environment, a debug flag you can flip without deploying. This lab simulates process.env with a plain object. Parse and validate once at startup, with safe defaults, instead of reading raw strings all over the codebase.",
    "prompt": "Define loadConfig(env), treating a null or non-object env as {}. Return { port, nodeEnv, databaseUrl, debug }. port: env.PORT as a string of digits (surrounding spaces allowed) or a number, accepted only as an integer from 1 to 65535, otherwise 3000. nodeEnv: env.NODE_ENV trimmed when it is a non-empty string, otherwise 'development'. databaseUrl: env.DATABASE_URL trimmed when it is a string, otherwise ''. debug: true only when env.DEBUG is a string that trims and lowercases to exactly 'true'.",
    "starter": "function loadConfig(env) {\n  // Your code here\n}",
    "solution": "function loadConfig(env) {\n  const source = env && typeof env === \"object\" ? env : {};\n  let port = 3000;\n  const rawPort = source.PORT;\n  let parsedPort = NaN;\n  if (typeof rawPort === \"number\") {\n    parsedPort = rawPort;\n  } else if (typeof rawPort === \"string\" && /^\\d+$/.test(rawPort.trim())) {\n    parsedPort = parseInt(rawPort.trim(), 10);\n  }\n  if (Number.isInteger(parsedPort) && parsedPort >= 1 && parsedPort <= 65535) {\n    port = parsedPort;\n  }\n  const nodeEnv =\n    typeof source.NODE_ENV === \"string\" && source.NODE_ENV.trim().length > 0\n      ? source.NODE_ENV.trim()\n      : \"development\";\n  const databaseUrl =\n    typeof source.DATABASE_URL === \"string\" ? source.DATABASE_URL.trim() : \"\";\n  const debug =\n    typeof source.DEBUG === \"string\" && source.DEBUG.trim().toLowerCase() === \"true\";\n  return { port: port, nodeEnv: nodeEnv, databaseUrl: databaseUrl, debug: debug };\n}",
    "hints": [
      "Environment values are strings, so PORT needs parsing and a range check before you trust it.",
      "Give every setting a safe default so a missing variable never crashes startup."
    ],
    "tests": [
      {
        "name": "defaults when nothing is set",
        "hidden": false,
        "script": "deepEqual(loadConfig({}), {\n  port: 3000,\n  nodeEnv: \"development\",\n  databaseUrl: \"\",\n  debug: false,\n});"
      },
      {
        "name": "reads a full environment",
        "hidden": false,
        "script": "deepEqual(\n  loadConfig({\n    PORT: \"8080\",\n    NODE_ENV: \" production \",\n    DATABASE_URL: \" postgres://db.example.com/app \",\n    DEBUG: \"true\",\n  }),\n  {\n    port: 8080,\n    nodeEnv: \"production\",\n    databaseUrl: \"postgres://db.example.com/app\",\n    debug: true,\n  }\n);"
      },
      {
        "name": "invalid values fall back safely",
        "hidden": true,
        "script": "equal(loadConfig({ PORT: \"not-a-port\" }).port, 3000);\nequal(loadConfig({ PORT: \"70000\" }).port, 3000);\nequal(loadConfig({ PORT: \"0\" }).port, 3000);\nequal(loadConfig({ PORT: 4000 }).port, 4000);\nequal(loadConfig({ DEBUG: \"yes\" }).debug, false);\nequal(loadConfig({ DEBUG: \" TRUE \" }).debug, true);\nequal(loadConfig(null).nodeEnv, \"development\");"
      }
    ]
  },
  {
    "id": "node-json-body-errors",
    "track": "node",
    "title": "14 · JSON body parsing errors",
    "lesson": "Clients send JSON as raw text, and sometimes that text is broken. A body-parsing middleware turns the text into an object before your handler runs, and answers 400 itself when parsing fails, so handlers never see half-parsed input. This lab simulates that step with req.body holding the raw string.",
    "prompt": "Define parseJsonBody(req, res, next). When req.body is undefined, null, or a string that is empty after trimming, set req.body to {} and call next(). When req.body is already an object or array, leave it unchanged and call next(). When req.body is a non-empty string, parse it as JSON: if the result is an object or array (not null or a primitive), assign it to req.body and call next(); otherwise respond 400 with { error: 'Invalid JSON' } and do not call next(). Any other req.body type also gets that 400 response.",
    "starter": "function parseJsonBody(req, res, next) {\n  // Your code here\n}",
    "solution": "function parseJsonBody(req, res, next) {\n  const body = req.body;\n  if (body === undefined || body === null) {\n    req.body = {};\n    next();\n    return;\n  }\n  if (typeof body === \"object\") {\n    next();\n    return;\n  }\n  if (typeof body === \"string\") {\n    if (body.trim().length === 0) {\n      req.body = {};\n      next();\n      return;\n    }\n    let parsed;\n    try {\n      parsed = JSON.parse(body);\n    } catch (err) {\n      res.status(400);\n      res.json({ error: \"Invalid JSON\" });\n      return;\n    }\n    if (parsed === null || typeof parsed !== \"object\") {\n      res.status(400);\n      res.json({ error: \"Invalid JSON\" });\n      return;\n    }\n    req.body = parsed;\n    next();\n    return;\n  }\n  res.status(400);\n  res.json({ error: \"Invalid JSON\" });\n}",
    "hints": [
      "Handle the empty and already-parsed cases before reaching for JSON.parse.",
      "Wrap JSON.parse in try/catch and answer 400 from the catch instead of calling next()."
    ],
    "tests": [
      {
        "name": "parses a valid JSON object body",
        "hidden": false,
        "script": "let calls = 0;\nconst request = req({ method: \"POST\", url: \"/users\", body: '{\"name\":\"Ada\",\"age\":30}' });\nparseJsonBody(request, res(), () => { calls += 1; });\ndeepEqual(request.body, { name: \"Ada\", age: 30 });\nequal(calls, 1);"
      },
      {
        "name": "empty body becomes an empty object",
        "hidden": false,
        "script": "let calls = 0;\nconst next = () => { calls += 1; };\nconst r1 = req({ method: \"POST\", url: \"/users\" });\nparseJsonBody(r1, res(), next);\ndeepEqual(r1.body, {});\nconst r2 = req({ method: \"POST\", url: \"/users\", body: \"   \" });\nparseJsonBody(r2, res(), next);\ndeepEqual(r2.body, {});\nequal(calls, 2);"
      },
      {
        "name": "malformed JSON is a 400 without next",
        "hidden": true,
        "script": "let calls = 0;\nconst request = req({ method: \"POST\", url: \"/users\", body: \"{name: Ada}\" });\nconst r = res();\nparseJsonBody(request, r, () => { calls += 1; });\nequal(r.statusCode, 400);\ndeepEqual(r.body, { error: \"Invalid JSON\" });\nequal(calls, 0);"
      },
      {
        "name": "primitives rejected, arrays and objects pass",
        "hidden": true,
        "script": "let calls = 0;\nconst next = () => { calls += 1; };\nconst primitive = req({ body: \"42\" });\nconst r1 = res();\nparseJsonBody(primitive, r1, next);\nequal(r1.statusCode, 400);\nconst arrayBody = req({ body: \"[1,2,3]\" });\nparseJsonBody(arrayBody, res(), next);\ndeepEqual(arrayBody.body, [1, 2, 3]);\nconst already = req({ body: { name: \"Grace\" } });\nparseJsonBody(already, res(), next);\ndeepEqual(already.body, { name: \"Grace\" });\nequal(calls, 2);"
      }
    ]
  },
  {
    "id": "node-status-codes",
    "track": "node",
    "title": "15 · Status codes and response helpers",
    "lesson": "Status codes are part of your API contract: 201 means created, 204 means success with no body, 400 means the client sent something wrong, 404 means the resource does not exist, and 500 means your server failed. Small helpers keep those choices consistent, and a 500 response should never leak internal error details.",
    "prompt": "Define five helpers. created(res, data) responds 201 with { data: data }. noContent(res) responds 204 with an empty string body. badRequest(res, message) responds 400 with { error: message } when message is a non-empty string after trimming (use the trimmed text), otherwise { error: 'Bad request' }. notFound(res, resource) responds 404 with { error: resource + ' not found' } using the trimmed resource when it is a non-empty string, otherwise { error: 'Not found' }. serverError(res) responds 500 with { error: 'Internal server error' }.",
    "starter": "function created(res, data) {\n  // Your code here\n}\n\nfunction noContent(res) {\n  // Your code here\n}\n\nfunction badRequest(res, message) {\n  // Your code here\n}\n\nfunction notFound(res, resource) {\n  // Your code here\n}\n\nfunction serverError(res) {\n  // Your code here\n}",
    "solution": "function created(res, data) {\n  res.status(201);\n  res.json({ data: data });\n}\n\nfunction noContent(res) {\n  res.status(204);\n  res.send(\"\");\n}\n\nfunction badRequest(res, message) {\n  const text =\n    typeof message === \"string\" && message.trim().length > 0\n      ? message.trim()\n      : \"Bad request\";\n  res.status(400);\n  res.json({ error: text });\n}\n\nfunction notFound(res, resource) {\n  const text =\n    typeof resource === \"string\" && resource.trim().length > 0\n      ? resource.trim() + \" not found\"\n      : \"Not found\";\n  res.status(404);\n  res.json({ error: text });\n}\n\nfunction serverError(res) {\n  res.status(500);\n  res.json({ error: \"Internal server error\" });\n}",
    "hints": [
      "Each helper sets its status first, then sends the body; 204 sends an empty string.",
      "Trim optional text and fall back to a default message when nothing usable was passed."
    ],
    "tests": [
      {
        "name": "created and noContent",
        "hidden": false,
        "script": "const r1 = res();\ncreated(r1, { id: 1, name: \"Ada\" });\nequal(r1.statusCode, 201);\ndeepEqual(r1.body, { data: { id: 1, name: \"Ada\" } });\nconst r2 = res();\nnoContent(r2);\nequal(r2.statusCode, 204);\nequal(r2.body, \"\");"
      },
      {
        "name": "badRequest and notFound with detail",
        "hidden": false,
        "script": "const r1 = res();\nbadRequest(r1, \"Email is required\");\nequal(r1.statusCode, 400);\ndeepEqual(r1.body, { error: \"Email is required\" });\nconst r2 = res();\nnotFound(r2, \"User\");\nequal(r2.statusCode, 404);\ndeepEqual(r2.body, { error: \"User not found\" });"
      },
      {
        "name": "defaults and server error",
        "hidden": true,
        "script": "const r1 = res();\nbadRequest(r1);\nequal(r1.statusCode, 400);\ndeepEqual(r1.body, { error: \"Bad request\" });\nconst r2 = res();\nnotFound(r2, \"   \");\nequal(r2.statusCode, 404);\ndeepEqual(r2.body, { error: \"Not found\" });\nconst r3 = res();\nserverError(r3);\nequal(r3.statusCode, 500);\ndeepEqual(r3.body, { error: \"Internal server error\" });"
      }
    ]
  }
];
