import type { ExpertLab } from "./expert-labs-types";

export const SAAS_LABS: ExpertLab[] = [
  {
    "id": "saas-tenant-scope",
    "track": "saas",
    "title": "01 · Tenant scope filter",
    "lesson": "In a multi-tenant SaaS, every query must be scoped to one tenant or one customer can see another customer's rows. Filtering in code is the last line of defence, and returning copies stops callers mutating stored records.",
    "prompt": "Define tenantScope(rows, tenantId). Return a new array containing shallow copies of only the object rows whose tenantId strictly equals tenantId, in original order. Return [] when rows is not an array or tenantId is undefined, null, or an empty string. Non-object rows are skipped. Mutating a returned copy must not change the original row.",
    "starter": "function tenantScope(rows, tenantId) {\n  // Your code here\n}",
    "solution": "function tenantScope(rows, tenantId) {\n  if (!Array.isArray(rows) || tenantId === undefined || tenantId === null || tenantId === \"\") return [];\n  const result = [];\n  for (const row of rows) {\n    if (row && typeof row === \"object\" && row.tenantId === tenantId) {\n      result.push(Object.assign({}, row));\n    }\n  }\n  return result;\n}",
    "hints": [
      "Compare tenantId with strict equality so the number 7 never matches the string '7'.",
      "Push Object.assign({}, row) instead of the row itself so callers get copies."
    ],
    "tests": [
      {
        "name": "keeps only the matching tenant",
        "hidden": false,
        "script": "const rows = [{ id: 1, tenantId: 'a' }, { id: 2, tenantId: 'b' }, { id: 3, tenantId: 'a' }];\ndeepEqual(tenantScope(rows, 'a'), [{ id: 1, tenantId: 'a' }, { id: 3, tenantId: 'a' }]);"
      },
      {
        "name": "empty and invalid inputs give an empty list",
        "hidden": false,
        "script": "deepEqual(tenantScope([], 'a'), []);\ndeepEqual(tenantScope(null, 'a'), []);\ndeepEqual(tenantScope([{ id: 1, tenantId: 'a' }], ''), []);"
      },
      {
        "name": "strict match, junk rows skipped, copies returned",
        "hidden": true,
        "script": "const rows = [{ id: 1, tenantId: 7 }, { id: 2, tenantId: '7' }, null, 'junk', { id: 3 }];\nconst scoped = tenantScope(rows, '7');\ndeepEqual(scoped, [{ id: 2, tenantId: '7' }]);\nscoped[0].id = 99;\nequal(rows[1].id, 2);"
      }
    ]
  },
  {
    "id": "saas-role-permissions",
    "track": "saas",
    "title": "02 · Role permission check",
    "lesson": "Role-based access control maps each role to the actions it may perform. Checking one shared table keeps permission rules consistent across every route instead of scattering if statements.",
    "prompt": "Define canPerform(role, action). Roles and actions are matched after trimming and lowercasing; non-strings return false. Permissions: owner can read, write, delete, billing, and invite; admin can read, write, and invite; member can read and write; viewer can only read. Any unknown role or action returns false.",
    "starter": "function canPerform(role, action) {\n  // Your code here\n}",
    "solution": "function canPerform(role, action) {\n  if (typeof role !== \"string\" || typeof action !== \"string\") return false;\n  const permissions = {\n    owner: [\"read\", \"write\", \"delete\", \"billing\", \"invite\"],\n    admin: [\"read\", \"write\", \"invite\"],\n    member: [\"read\", \"write\"],\n    viewer: [\"read\"],\n  };\n  const allowed = permissions[role.trim().toLowerCase()];\n  if (!allowed) return false;\n  return allowed.indexOf(action.trim().toLowerCase()) !== -1;\n}",
    "hints": [
      "Store the permission table as an object from role name to an array of actions.",
      "Normalise both inputs with trim and toLowerCase before looking anything up."
    ],
    "tests": [
      {
        "name": "owner can do everything, viewer only reads",
        "hidden": false,
        "script": "equal(canPerform('owner', 'billing'), true);\nequal(canPerform('owner', 'delete'), true);\nequal(canPerform('viewer', 'read'), true);\nequal(canPerform('viewer', 'write'), false);"
      },
      {
        "name": "admin and member limits",
        "hidden": false,
        "script": "equal(canPerform('admin', 'invite'), true);\nequal(canPerform('admin', 'billing'), false);\nequal(canPerform('member', 'write'), true);\nequal(canPerform('member', 'invite'), false);"
      },
      {
        "name": "case, spaces, and unknown values",
        "hidden": true,
        "script": "equal(canPerform('  Admin ', ' WRITE '), true);\nequal(canPerform('superuser', 'read'), false);\nequal(canPerform('owner', 'launch'), false);\nequal(canPerform(null, 'read'), false);\nequal(canPerform('owner', 42), false);"
      }
    ]
  },
  {
    "id": "saas-plan-limit",
    "track": "saas",
    "title": "03 · Plan limit check",
    "lesson": "Plan limits gate how much of a resource a workspace may create. The check must happen before creating, and the response should tell the client how much room is left so the UI can explain the limit.",
    "prompt": "Define checkPlanLimit(plan, used, requested). Plan limits: free 3, pro 25, business 200, enterprise Infinity. Plan names are trimmed and lowercased; an unknown plan has limit 0. used is floored when it is a finite number above 0, otherwise 0. requested is floored when it is a finite number of at least 1, otherwise 1. Return { allowed, limit, remaining } where allowed is used + requested <= limit and remaining is max(0, limit - used), measured before adding.",
    "starter": "function checkPlanLimit(plan, used, requested) {\n  // Your code here\n}",
    "solution": "function checkPlanLimit(plan, used, requested) {\n  const limits = { free: 3, pro: 25, business: 200, enterprise: Infinity };\n  const key = typeof plan === \"string\" ? plan.trim().toLowerCase() : \"\";\n  const limit = Object.prototype.hasOwnProperty.call(limits, key) ? limits[key] : 0;\n  const usedCount = typeof used === \"number\" && Number.isFinite(used) && used > 0 ? Math.floor(used) : 0;\n  const ask = typeof requested === \"number\" && Number.isFinite(requested) && requested >= 1 ? Math.floor(requested) : 1;\n  return {\n    allowed: usedCount + ask <= limit,\n    limit: limit,\n    remaining: Math.max(0, limit - usedCount),\n  };\n}",
    "hints": [
      "Look the limit up in a table keyed by the normalised plan name.",
      "remaining is based on used alone, not on used plus requested."
    ],
    "tests": [
      {
        "name": "allows creation under the limit",
        "hidden": false,
        "script": "deepEqual(checkPlanLimit('free', 1, 1), { allowed: true, limit: 3, remaining: 2 });\ndeepEqual(checkPlanLimit('pro', 24, 1), { allowed: true, limit: 25, remaining: 1 });"
      },
      {
        "name": "blocks creation over the limit",
        "hidden": false,
        "script": "deepEqual(checkPlanLimit('free', 3, 1), { allowed: false, limit: 3, remaining: 0 });\ndeepEqual(checkPlanLimit('business', 199, 2), { allowed: false, limit: 200, remaining: 1 });"
      },
      {
        "name": "unknown plan, defaults, and enterprise",
        "hidden": true,
        "script": "deepEqual(checkPlanLimit('gold', 0, 1), { allowed: false, limit: 0, remaining: 0 });\ndeepEqual(checkPlanLimit(' FREE ', -5), { allowed: true, limit: 3, remaining: 3 });\nconst big = checkPlanLimit('enterprise', 100000, 5);\nequal(big.allowed, true);\nequal(big.limit, Infinity);"
      }
    ]
  },
  {
    "id": "saas-webhook-idempotency",
    "track": "saas",
    "title": "04 · Webhook idempotency dedupe",
    "lesson": "Payment providers retry webhooks, so the same event can arrive twice. An idempotency store remembers event ids already claimed; the first claim wins and repeats are ignored, which stops double charges and double emails.",
    "prompt": "Define createIdempotencyStore(limit). limit is floored when it is a finite number of at least 1, otherwise 100. Return { claim, has, size }. claim(id) returns false without storing when id is not a non-empty string; returns false when id was already claimed; otherwise stores id and returns true. When storing would exceed limit, evict the oldest claimed id first. has(id) reports whether id is currently stored. size() returns how many ids are stored.",
    "starter": "function createIdempotencyStore(limit) {\n  // Your code here\n}",
    "solution": "function createIdempotencyStore(limit) {\n  const max = typeof limit === \"number\" && Number.isFinite(limit) && limit >= 1 ? Math.floor(limit) : 100;\n  const order = [];\n  const seen = new Set();\n  return {\n    claim: function (id) {\n      if (typeof id !== \"string\" || id.length === 0) return false;\n      if (seen.has(id)) return false;\n      seen.add(id);\n      order.push(id);\n      while (order.length > max) {\n        seen.delete(order.shift());\n      }\n      return true;\n    },\n    has: function (id) {\n      return seen.has(id);\n    },\n    size: function () {\n      return seen.size;\n    },\n  };\n}",
    "hints": [
      "A Set answers membership; a plain array alongside it remembers claim order for eviction.",
      "Evict with shift() from the order array and delete the same id from the Set."
    ],
    "tests": [
      {
        "name": "first claim wins, repeats are rejected",
        "hidden": false,
        "script": "const store = createIdempotencyStore(10);\nequal(store.claim('evt_1'), true);\nequal(store.claim('evt_1'), false);\nequal(store.claim('evt_2'), true);\nequal(store.has('evt_1'), true);\nequal(store.size(), 2);"
      },
      {
        "name": "invalid ids are never stored",
        "hidden": false,
        "script": "const store = createIdempotencyStore(10);\nequal(store.claim(''), false);\nequal(store.claim(null), false);\nequal(store.claim(42), false);\nequal(store.size(), 0);"
      },
      {
        "name": "oldest id is evicted past the limit",
        "hidden": true,
        "script": "const store = createIdempotencyStore(2);\nstore.claim('a');\nstore.claim('b');\nstore.claim('c');\nequal(store.has('a'), false);\nequal(store.has('b'), true);\nequal(store.size(), 2);\nequal(store.claim('a'), true);"
      }
    ]
  },
  {
    "id": "saas-subscription-state",
    "track": "saas",
    "title": "05 · Subscription state transition",
    "lesson": "A subscription moves through states such as trialing, active, and past_due as payments succeed or fail. Modelling the moves as one transition function prevents impossible jumps, like a canceled subscription quietly becoming past_due.",
    "prompt": "Define nextSubscriptionState(current, event). Valid states: trialing, active, past_due, paused, canceled. Transitions: trialing or past_due with payment_succeeded becomes active; trialing or active with payment_failed becomes past_due; active with pause becomes paused; paused with resume becomes active; trialing, active, past_due, or paused with cancel becomes canceled; canceled with reactivate becomes active. Any other event leaves a valid state unchanged. An invalid current state returns 'unknown'.",
    "starter": "function nextSubscriptionState(current, event) {\n  // Your code here\n}",
    "solution": "function nextSubscriptionState(current, event) {\n  const states = [\"trialing\", \"active\", \"past_due\", \"paused\", \"canceled\"];\n  if (states.indexOf(current) === -1) return \"unknown\";\n  if (event === \"payment_succeeded\" && (current === \"trialing\" || current === \"past_due\")) return \"active\";\n  if (event === \"payment_failed\" && (current === \"trialing\" || current === \"active\")) return \"past_due\";\n  if (event === \"pause\" && current === \"active\") return \"paused\";\n  if (event === \"resume\" && current === \"paused\") return \"active\";\n  if (event === \"cancel\" && current !== \"canceled\") return \"canceled\";\n  if (event === \"reactivate\" && current === \"canceled\") return \"active\";\n  return current;\n}",
    "hints": [
      "Check the current state is valid first, then match event and state pairs.",
      "Fall through to returning current unchanged for events that do not apply."
    ],
    "tests": [
      {
        "name": "payment events move between trial, active, and past due",
        "hidden": false,
        "script": "equal(nextSubscriptionState('trialing', 'payment_succeeded'), 'active');\nequal(nextSubscriptionState('active', 'payment_failed'), 'past_due');\nequal(nextSubscriptionState('past_due', 'payment_succeeded'), 'active');"
      },
      {
        "name": "pause, resume, cancel, reactivate",
        "hidden": false,
        "script": "equal(nextSubscriptionState('active', 'pause'), 'paused');\nequal(nextSubscriptionState('paused', 'resume'), 'active');\nequal(nextSubscriptionState('trialing', 'cancel'), 'canceled');\nequal(nextSubscriptionState('canceled', 'reactivate'), 'active');"
      },
      {
        "name": "impossible moves and invalid states",
        "hidden": true,
        "script": "equal(nextSubscriptionState('canceled', 'payment_failed'), 'canceled');\nequal(nextSubscriptionState('paused', 'payment_succeeded'), 'paused');\nequal(nextSubscriptionState('active', 'explode'), 'active');\nequal(nextSubscriptionState('weird', 'cancel'), 'unknown');"
      }
    ]
  },
  {
    "id": "saas-proration",
    "track": "saas",
    "title": "06 · Proration calculation",
    "lesson": "When a customer changes plan mid-cycle, proration credits the unused part of the old plan and charges for the remaining part of the new plan. Working in integer cents avoids floating point money bugs.",
    "prompt": "Define prorate(oldCents, newCents, daysUsed, daysInCycle). Prices are clamped to at least 0 and non-finite prices count as 0. When daysInCycle is not a finite number above 0, return { creditCents: 0, chargeCents: 0, netCents: 0 }. daysUsed is clamped between 0 and daysInCycle. remainingDays is daysInCycle minus daysUsed. creditCents is Math.round(oldCents * remainingDays / daysInCycle), chargeCents is the same for newCents, and netCents is chargeCents minus creditCents (negative means the customer is owed credit).",
    "starter": "function prorate(oldCents, newCents, daysUsed, daysInCycle) {\n  // Your code here\n}",
    "solution": "function prorate(oldCents, newCents, daysUsed, daysInCycle) {\n  if (typeof daysInCycle !== \"number\" || !Number.isFinite(daysInCycle) || daysInCycle <= 0) {\n    return { creditCents: 0, chargeCents: 0, netCents: 0 };\n  }\n  const oldPrice = typeof oldCents === \"number\" && Number.isFinite(oldCents) ? Math.max(0, oldCents) : 0;\n  const newPrice = typeof newCents === \"number\" && Number.isFinite(newCents) ? Math.max(0, newCents) : 0;\n  const used = typeof daysUsed === \"number\" && Number.isFinite(daysUsed)\n    ? Math.min(daysInCycle, Math.max(0, daysUsed))\n    : 0;\n  const remaining = daysInCycle - used;\n  const creditCents = Math.round((oldPrice * remaining) / daysInCycle);\n  const chargeCents = Math.round((newPrice * remaining) / daysInCycle);\n  return { creditCents: creditCents, chargeCents: chargeCents, netCents: chargeCents - creditCents };\n}",
    "hints": [
      "Both credit and charge use the same remaining-days fraction of the cycle.",
      "Round each side to whole cents before subtracting, so net is exact."
    ],
    "tests": [
      {
        "name": "upgrade halfway through the cycle",
        "hidden": false,
        "script": "deepEqual(prorate(1000, 2000, 15, 30), { creditCents: 500, chargeCents: 1000, netCents: 500 });"
      },
      {
        "name": "downgrade produces a negative net",
        "hidden": false,
        "script": "deepEqual(prorate(2000, 1000, 10, 30), { creditCents: 1333, chargeCents: 667, netCents: -666 });"
      },
      {
        "name": "edges: cycle start, cycle end, invalid cycle",
        "hidden": true,
        "script": "deepEqual(prorate(1000, 2000, 0, 30), { creditCents: 1000, chargeCents: 2000, netCents: 1000 });\ndeepEqual(prorate(1000, 2000, 45, 30), { creditCents: 0, chargeCents: 0, netCents: 0 });\ndeepEqual(prorate(1000, 2000, 5, 0), { creditCents: 0, chargeCents: 0, netCents: 0 });"
      }
    ]
  },
  {
    "id": "saas-invite-expiry",
    "track": "saas",
    "title": "07 · Invite token expiry",
    "lesson": "Team invites carry an expiry time so an old forwarded link cannot be used months later. The status check must give revoked and accepted invites priority over expiry, because those are final answers.",
    "prompt": "Define inviteStatus(invite, nowMs). invite is an object with expiresAt in milliseconds and optional acceptedAt and revokedAt. Return 'invalid' when invite is not an object or expiresAt is not a finite number. Return 'revoked' when revokedAt is a finite number, else 'accepted' when acceptedAt is a finite number, else 'expired' when nowMs is greater than or equal to expiresAt, else 'pending'. A non-finite nowMs counts as 0.",
    "starter": "function inviteStatus(invite, nowMs) {\n  // Your code here\n}",
    "solution": "function inviteStatus(invite, nowMs) {\n  if (!invite || typeof invite !== \"object\") return \"invalid\";\n  if (typeof invite.expiresAt !== \"number\" || !Number.isFinite(invite.expiresAt)) return \"invalid\";\n  if (typeof invite.revokedAt === \"number\" && Number.isFinite(invite.revokedAt)) return \"revoked\";\n  if (typeof invite.acceptedAt === \"number\" && Number.isFinite(invite.acceptedAt)) return \"accepted\";\n  const now = typeof nowMs === \"number\" && Number.isFinite(nowMs) ? nowMs : 0;\n  return now >= invite.expiresAt ? \"expired\" : \"pending\";\n}",
    "hints": [
      "Order matters: check revoked, then accepted, then expiry.",
      "The expiry boundary itself counts as expired, so compare with >=."
    ],
    "tests": [
      {
        "name": "pending before expiry, expired at and after it",
        "hidden": false,
        "script": "equal(inviteStatus({ expiresAt: 1000 }, 999), 'pending');\nequal(inviteStatus({ expiresAt: 1000 }, 1000), 'expired');\nequal(inviteStatus({ expiresAt: 1000 }, 5000), 'expired');"
      },
      {
        "name": "accepted and revoked win over expiry",
        "hidden": false,
        "script": "equal(inviteStatus({ expiresAt: 1000, acceptedAt: 500 }, 5000), 'accepted');\nequal(inviteStatus({ expiresAt: 1000, revokedAt: 500 }, 600), 'revoked');"
      },
      {
        "name": "revoked beats accepted, malformed invites are invalid",
        "hidden": true,
        "script": "equal(inviteStatus({ expiresAt: 1000, acceptedAt: 400, revokedAt: 500 }, 600), 'revoked');\nequal(inviteStatus(null, 0), 'invalid');\nequal(inviteStatus({}, 0), 'invalid');\nequal(inviteStatus({ expiresAt: 'soon' }, 0), 'invalid');"
      }
    ]
  },
  {
    "id": "saas-usage-metering",
    "track": "saas",
    "title": "08 · Usage metering",
    "lesson": "Usage-based billing meters events such as API calls or widgets shown, then compares the total with the plan allowance. The summary powers both the billing page and the over-limit warning.",
    "prompt": "Define meterUsage(events, limit). events is an array of objects with a units field; entries whose units is not a finite number above 0 count as 0, and a non-array events counts as empty. limit is floored when it is a finite number above 0, otherwise 0. Return { total, limit, remaining, overLimit, percentUsed } where total sums units, remaining is max(0, limit - total), overLimit is total > limit, and percentUsed is Math.round(total / limit * 100) capped at 100 when limit is above 0, otherwise 100 when total is above 0 and 0 when total is 0.",
    "starter": "function meterUsage(events, limit) {\n  // Your code here\n}",
    "solution": "function meterUsage(events, limit) {\n  const list = Array.isArray(events) ? events : [];\n  let total = 0;\n  for (const event of list) {\n    if (event && typeof event.units === \"number\" && Number.isFinite(event.units) && event.units > 0) {\n      total += event.units;\n    }\n  }\n  const cap = typeof limit === \"number\" && Number.isFinite(limit) && limit > 0 ? Math.floor(limit) : 0;\n  let percentUsed;\n  if (cap > 0) percentUsed = Math.min(100, Math.round((total / cap) * 100));\n  else percentUsed = total > 0 ? 100 : 0;\n  return {\n    total: total,\n    limit: cap,\n    remaining: Math.max(0, cap - total),\n    overLimit: total > cap,\n    percentUsed: percentUsed,\n  };\n}",
    "hints": [
      "Sum only positive finite units; ignore everything else instead of crashing.",
      "Cap percentUsed at 100 even when usage runs far past the limit."
    ],
    "tests": [
      {
        "name": "sums usage under the limit",
        "hidden": false,
        "script": "deepEqual(meterUsage([{ units: 10 }, { units: 15 }], 100), { total: 25, limit: 100, remaining: 75, overLimit: false, percentUsed: 25 });"
      },
      {
        "name": "over the limit caps percent at 100",
        "hidden": false,
        "script": "deepEqual(meterUsage([{ units: 80 }, { units: 50 }], 100), { total: 130, limit: 100, remaining: 0, overLimit: true, percentUsed: 100 });"
      },
      {
        "name": "junk events and zero limit",
        "hidden": true,
        "script": "deepEqual(meterUsage([{ units: -5 }, { units: '9' }, {}, null, { units: 4 }], 0), { total: 4, limit: 0, remaining: 0, overLimit: true, percentUsed: 100 });\ndeepEqual(meterUsage(null, 50), { total: 0, limit: 50, remaining: 50, overLimit: false, percentUsed: 0 });"
      }
    ]
  }
];

export const MCP_LABS: ExpertLab[] = [
  {
    "id": "mcp-tool-input-validation",
    "track": "mcp",
    "title": "01 · Tool input validation",
    "lesson": "An MCP server must validate tool arguments before running the tool, because the calling model can send anything. A small schema check with clear error messages lets the model correct itself and retry.",
    "prompt": "Define validateToolInput(schema, input). schema has required (array of field names) and properties (object mapping field names to rules with type and optional minLength, maxLength, minimum, maximum). A non-object input counts as {}. Return { ok, errors } collecting messages in this order: first '<field> is required' for each required field missing or undefined in input, then for each property present in input, in schema order: '<field> must be a <type>' when the type does not match (types: string, number, integer, boolean, array, object where object excludes arrays and null), else '<field> is too short' or '<field> is too long' for string length outside minLength or maxLength, else '<field> is below minimum' or '<field> is above maximum' for numbers outside minimum or maximum. Extra input fields are allowed. ok is true when errors is empty.",
    "starter": "function validateToolInput(schema, input) {\n  // Your code here\n}",
    "solution": "function validateToolInput(schema, input) {\n  const spec = schema && typeof schema === \"object\" ? schema : {};\n  const data = input && typeof input === \"object\" ? input : {};\n  const required = Array.isArray(spec.required) ? spec.required : [];\n  const properties = spec.properties && typeof spec.properties === \"object\" ? spec.properties : {};\n  const errors = [];\n  for (const field of required) {\n    if (data[field] === undefined) errors.push(field + \" is required\");\n  }\n  function typeMatches(type, value) {\n    if (type === \"string\") return typeof value === \"string\";\n    if (type === \"number\") return typeof value === \"number\" && Number.isFinite(value);\n    if (type === \"integer\") return Number.isInteger(value);\n    if (type === \"boolean\") return typeof value === \"boolean\";\n    if (type === \"array\") return Array.isArray(value);\n    if (type === \"object\") return value !== null && typeof value === \"object\" && !Array.isArray(value);\n    return true;\n  }\n  for (const field of Object.keys(properties)) {\n    if (data[field] === undefined) continue;\n    const rule = properties[field] || {};\n    const value = data[field];\n    if (rule.type && !typeMatches(rule.type, value)) {\n      errors.push(field + \" must be a \" + rule.type);\n      continue;\n    }\n    if (typeof value === \"string\") {\n      if (typeof rule.minLength === \"number\" && value.length < rule.minLength) errors.push(field + \" is too short\");\n      else if (typeof rule.maxLength === \"number\" && value.length > rule.maxLength) errors.push(field + \" is too long\");\n    }\n    if (typeof value === \"number\") {\n      if (typeof rule.minimum === \"number\" && value < rule.minimum) errors.push(field + \" is below minimum\");\n      else if (typeof rule.maximum === \"number\" && value > rule.maximum) errors.push(field + \" is above maximum\");\n    }\n  }\n  return { ok: errors.length === 0, errors: errors };\n}",
    "hints": [
      "Check required fields first, then walk the schema properties in order.",
      "Skip the length and range checks when the type already failed, one error per field."
    ],
    "tests": [
      {
        "name": "valid input passes, extra fields allowed",
        "hidden": false,
        "script": "const schema = { required: ['name'], properties: { name: { type: 'string', minLength: 2 }, count: { type: 'integer', minimum: 1 } } };\ndeepEqual(validateToolInput(schema, { name: 'Ada', count: 3, extra: true }), { ok: true, errors: [] });"
      },
      {
        "name": "missing and wrong-typed fields are reported",
        "hidden": false,
        "script": "const schema = { required: ['name'], properties: { name: { type: 'string' }, count: { type: 'integer' } } };\ndeepEqual(validateToolInput(schema, { count: 1.5 }), { ok: false, errors: ['name is required', 'count must be a integer'] });"
      },
      {
        "name": "length and range rules",
        "hidden": true,
        "script": "const schema = { properties: { name: { type: 'string', minLength: 2, maxLength: 4 }, count: { type: 'number', minimum: 1, maximum: 10 } } };\ndeepEqual(validateToolInput(schema, { name: 'A', count: 0 }).errors, ['name is too short', 'count is below minimum']);\ndeepEqual(validateToolInput(schema, { name: 'ABCDE', count: 11 }).errors, ['name is too long', 'count is above maximum']);\ndeepEqual(validateToolInput(schema, null), { ok: true, errors: [] });"
      }
    ]
  },
  {
    "id": "mcp-scope-check",
    "track": "mcp",
    "title": "02 · Scope check",
    "lesson": "MCP tools run with granted scopes, and a tool should only act inside them. Wildcard scopes such as tools:* are convenient for admins, but the matching rule must be exact so tools:* never grants billing:read.",
    "prompt": "Define hasScope(granted, required). granted is an array of scope strings or one space-separated string; anything else grants nothing. required must be a non-empty string after trimming, otherwise return false. Matching is case-sensitive. A granted scope matches when it is '*', when it exactly equals required, or when it ends with ':*' and required starts with the granted scope minus the '*' (so 'tools:*' matches 'tools:read'). Blank granted entries are ignored.",
    "starter": "function hasScope(granted, required) {\n  // Your code here\n}",
    "solution": "function hasScope(granted, required) {\n  if (typeof required !== \"string\" || required.trim().length === 0) return false;\n  const wanted = required.trim();\n  let scopes = [];\n  if (Array.isArray(granted)) scopes = granted;\n  else if (typeof granted === \"string\") scopes = granted.split(/\\s+/);\n  for (const scope of scopes) {\n    if (typeof scope !== \"string\") continue;\n    const entry = scope.trim();\n    if (!entry) continue;\n    if (entry === \"*\" || entry === wanted) return true;\n    if (entry.endsWith(\":*\") && wanted.startsWith(entry.slice(0, -1))) return true;\n  }\n  return false;\n}",
    "hints": [
      "Normalise granted into an array first, whether it arrived as a list or a string.",
      "For a ':*' wildcard, compare required against the prefix including the colon."
    ],
    "tests": [
      {
        "name": "exact scope matches",
        "hidden": false,
        "script": "equal(hasScope(['tools:read', 'tools:write'], 'tools:read'), true);\nequal(hasScope(['tools:read'], 'tools:write'), false);"
      },
      {
        "name": "space-separated grants and wildcards",
        "hidden": false,
        "script": "equal(hasScope('tools:read billing:read', 'billing:read'), true);\nequal(hasScope(['tools:*'], 'tools:delete'), true);\nequal(hasScope(['*'], 'anything:at-all'), true);"
      },
      {
        "name": "wildcards do not leak across prefixes",
        "hidden": true,
        "script": "equal(hasScope(['tools:*'], 'billing:read'), false);\nequal(hasScope(['tools:*'], 'toolsx:read'), false);\nequal(hasScope(['Tools:read'], 'tools:read'), false);\nequal(hasScope(null, 'tools:read'), false);\nequal(hasScope(['tools:read'], ''), false);"
      }
    ]
  },
  {
    "id": "mcp-redact-private",
    "track": "mcp",
    "title": "03 · Redact private fields",
    "lesson": "Tool results and logs must never carry secrets back to the model or into storage. Deep redaction walks nested objects and arrays, replacing private values before anything leaves the server.",
    "prompt": "Define redactPrivate(value, extraKeys). Return a deep copy of value where any object key whose lowercase form is one of password, token, secret, apikey, api_key, authorization, email, or phone has its value replaced with '[redacted]'. extraKeys is an optional array of additional key names, matched case-insensitively. Arrays and nested objects are copied recursively, primitives pass through unchanged, and the original value is never mutated.",
    "starter": "function redactPrivate(value, extraKeys) {\n  // Your code here\n}",
    "solution": "function redactPrivate(value, extraKeys) {\n  const blocked = new Set([\n    \"password\", \"token\", \"secret\", \"apikey\", \"api_key\", \"authorization\", \"email\", \"phone\",\n  ]);\n  if (Array.isArray(extraKeys)) {\n    for (const key of extraKeys) {\n      if (typeof key === \"string\") blocked.add(key.toLowerCase());\n    }\n  }\n  function walk(node) {\n    if (Array.isArray(node)) return node.map(walk);\n    if (node && typeof node === \"object\") {\n      const copy = {};\n      for (const key of Object.keys(node)) {\n        copy[key] = blocked.has(key.toLowerCase()) ? \"[redacted]\" : walk(node[key]);\n      }\n      return copy;\n    }\n    return node;\n  }\n  return walk(value);\n}",
    "hints": [
      "Write a recursive helper: arrays map, objects rebuild key by key, primitives return as is.",
      "Compare keys in lowercase so Password and APIKEY are caught too."
    ],
    "tests": [
      {
        "name": "redacts top-level private fields",
        "hidden": false,
        "script": "deepEqual(redactPrivate({ name: 'Ada', password: 'hunter2', email: 'ada@example.com' }), { name: 'Ada', password: '[redacted]', email: '[redacted]' });"
      },
      {
        "name": "redacts nested objects and arrays",
        "hidden": false,
        "script": "const input = { user: { name: 'Ada', token: 'abc' }, keys: [{ apiKey: 'k1' }, { label: 'safe' }] };\ndeepEqual(redactPrivate(input), { user: { name: 'Ada', token: '[redacted]' }, keys: [{ apiKey: '[redacted]' }, { label: 'safe' }] });"
      },
      {
        "name": "extra keys, case-insensitivity, no mutation",
        "hidden": true,
        "script": "const input = { Password: 'x', leadNote: 'call me', count: 3 };\nconst output = redactPrivate(input, ['leadNote']);\ndeepEqual(output, { Password: '[redacted]', leadNote: '[redacted]', count: 3 });\nequal(input.Password, 'x');\nequal(redactPrivate('plain'), 'plain');\nequal(redactPrivate(null), null);"
      }
    ]
  },
  {
    "id": "mcp-jsonrpc-request",
    "track": "mcp",
    "title": "04 · JSON-RPC request builder",
    "lesson": "MCP messages are JSON-RPC 2.0 objects: a jsonrpc field, a method, optional params, and an id that ties the response back to the request. A message without an id is a notification and gets no reply.",
    "prompt": "Define buildJsonRpcRequest(id, method, params). method must be a string that is non-empty after trimming, otherwise throw a TypeError; the trimmed method is used. id must be a string or a finite number when provided; null or undefined id means a notification and the result has no id property. Any other id type throws a TypeError. params is omitted when undefined; when provided it must be an object or array (not null), otherwise throw a TypeError. Return { jsonrpc: '2.0', id, method, params } with id and params present only as described.",
    "starter": "function buildJsonRpcRequest(id, method, params) {\n  // Your code here\n}",
    "solution": "function buildJsonRpcRequest(id, method, params) {\n  if (typeof method !== \"string\" || method.trim().length === 0) {\n    throw new TypeError(\"method must be a non-empty string\");\n  }\n  const request = { jsonrpc: \"2.0\" };\n  if (id !== null && id !== undefined) {\n    if (typeof id !== \"string\" && !(typeof id === \"number\" && Number.isFinite(id))) {\n      throw new TypeError(\"id must be a string or a finite number\");\n    }\n    request.id = id;\n  }\n  request.method = method.trim();\n  if (params !== undefined) {\n    if (params === null || typeof params !== \"object\") {\n      throw new TypeError(\"params must be an object or array\");\n    }\n    request.params = params;\n  }\n  return request;\n}",
    "hints": [
      "Build the object step by step so id and params can be left out entirely.",
      "Validate method, id, and params separately and throw TypeError for each bad shape."
    ],
    "tests": [
      {
        "name": "builds a full request",
        "hidden": false,
        "script": "deepEqual(buildJsonRpcRequest(1, 'tools/call', { name: 'search' }), { jsonrpc: '2.0', id: 1, method: 'tools/call', params: { name: 'search' } });"
      },
      {
        "name": "notification has no id, params can be omitted",
        "hidden": false,
        "script": "const note = buildJsonRpcRequest(null, 'notifications/initialized');\ndeepEqual(note, { jsonrpc: '2.0', method: 'notifications/initialized' });\nequal('id' in note, false);\nequal('params' in note, false);"
      },
      {
        "name": "invalid method, id, and params throw",
        "hidden": true,
        "script": "let errors = 0;\ntry { buildJsonRpcRequest(1, '  '); } catch (err) { if (err instanceof TypeError) errors += 1; }\ntry { buildJsonRpcRequest({}, 'tools/list'); } catch (err) { if (err instanceof TypeError) errors += 1; }\ntry { buildJsonRpcRequest(1, 'tools/list', 'nope'); } catch (err) { if (err instanceof TypeError) errors += 1; }\nequal(errors, 3);\ndeepEqual(buildJsonRpcRequest('req-9', ' ping '), { jsonrpc: '2.0', id: 'req-9', method: 'ping' });"
      }
    ]
  },
  {
    "id": "mcp-tool-result",
    "track": "mcp",
    "title": "05 · Tool result formatter",
    "lesson": "An MCP tool returns content blocks, usually text, plus an isError flag so the model knows the call failed and can adjust. One formatter keeps every tool result in the same shape.",
    "prompt": "Define formatToolResult(text, isError). Return { content: [{ type: 'text', text }], isError }. text handling: a string is used as is; an array is joined with newline characters after converting each item with String; null or undefined becomes an empty string; any other value is JSON.stringify output, falling back to String(value) if stringify returns undefined. isError is true only when the second argument is exactly true.",
    "starter": "function formatToolResult(text, isError) {\n  // Your code here\n}",
    "solution": "function formatToolResult(text, isError) {\n  let body;\n  if (typeof text === \"string\") body = text;\n  else if (Array.isArray(text)) body = text.map(function (item) { return String(item); }).join(\"\\n\");\n  else if (text === null || text === undefined) body = \"\";\n  else {\n    body = JSON.stringify(text);\n    if (body === undefined) body = String(text);\n  }\n  return {\n    content: [{ type: \"text\", text: body }],\n    isError: isError === true,\n  };\n}",
    "hints": [
      "Branch on the type of text before building the content array.",
      "isError should be a real boolean, so compare against true exactly."
    ],
    "tests": [
      {
        "name": "formats a plain text success",
        "hidden": false,
        "script": "deepEqual(formatToolResult('done'), { content: [{ type: 'text', text: 'done' }], isError: false });"
      },
      {
        "name": "formats an error result",
        "hidden": false,
        "script": "deepEqual(formatToolResult('tool exploded', true), { content: [{ type: 'text', text: 'tool exploded' }], isError: true });"
      },
      {
        "name": "arrays, objects, and empty values",
        "hidden": true,
        "script": "equal(formatToolResult(['line one', 'line two']).content[0].text, 'line one\\nline two');\nequal(formatToolResult({ count: 2 }).content[0].text, '{\"count\":2}');\nequal(formatToolResult(null).content[0].text, '');\nequal(formatToolResult('ok', 'yes').isError, false);"
      }
    ]
  },
  {
    "id": "mcp-resource-uri",
    "track": "mcp",
    "title": "06 · Resource URI parser",
    "lesson": "MCP resources are addressed by URI, such as file:///docs/guide.md or db://users/42. Parsing the scheme, host, and path segments lets a server route the request to the right resource handler.",
    "prompt": "Define parseResourceUri(uri). Return null when uri is not a string or does not match scheme://rest, where scheme starts with a letter and then contains letters, digits, +, -, or .; the scheme is lowercased in the result. Any ?query and #fragment are ignored. The host is the text up to the first slash after :// (it may be empty, as in file:///docs), and path is the remainder starting with that slash, or '/' when there is no slash. segments is path split on '/', with empty parts removed and each part decodeURIComponent-decoded, keeping the raw part when decoding throws. Return { scheme, host, path, segments }.",
    "starter": "function parseResourceUri(uri) {\n  // Your code here\n}",
    "solution": "function parseResourceUri(uri) {\n  if (typeof uri !== \"string\") return null;\n  const match = /^([A-Za-z][A-Za-z0-9+.-]*):\\/\\/(.*)$/.exec(uri);\n  if (!match) return null;\n  const scheme = match[1].toLowerCase();\n  let rest = match[2];\n  const cut = rest.search(/[?#]/);\n  if (cut !== -1) rest = rest.slice(0, cut);\n  const slash = rest.indexOf(\"/\");\n  const host = slash === -1 ? rest : rest.slice(0, slash);\n  const path = slash === -1 ? \"/\" : rest.slice(slash);\n  const segments = [];\n  for (const part of path.split(\"/\")) {\n    if (!part) continue;\n    try {\n      segments.push(decodeURIComponent(part));\n    } catch (err) {\n      segments.push(part);\n    }\n  }\n  return { scheme: scheme, host: host, path: path, segments: segments };\n}",
    "hints": [
      "A regular expression can capture the scheme and everything after :// in one step.",
      "Cut the query and fragment before splitting host and path."
    ],
    "tests": [
      {
        "name": "parses a file resource",
        "hidden": false,
        "script": "deepEqual(parseResourceUri('file:///docs/guide.md'), { scheme: 'file', host: '', path: '/docs/guide.md', segments: ['docs', 'guide.md'] });"
      },
      {
        "name": "parses a hosted resource",
        "hidden": false,
        "script": "deepEqual(parseResourceUri('db://users/42'), { scheme: 'db', host: 'users', path: '/42', segments: ['42'] });"
      },
      {
        "name": "query, encoding, and invalid URIs",
        "hidden": true,
        "script": "deepEqual(parseResourceUri('HTTPS://Example.com/a%20b/c?x=1#top'), { scheme: 'https', host: 'Example.com', path: '/a%20b/c', segments: ['a b', 'c'] });\nequal(parseResourceUri('not a uri'), null);\nequal(parseResourceUri('/relative/path'), null);\nequal(parseResourceUri(null), null);\ndeepEqual(parseResourceUri('db://users').path, '/');"
      }
    ]
  },
  {
    "id": "mcp-tool-rate-limit",
    "track": "mcp",
    "title": "07 · Tool rate limit",
    "lesson": "A model can call tools in a tight loop, so MCP servers rate limit per client. A fixed window counter with an injected clock keeps the rule simple and testable without real waiting.",
    "prompt": "Define createToolRateLimiter(limit, windowMs, now) returning an object with check(key). now is an optional clock function returning milliseconds, defaulting to Date.now. Each key gets a fixed window starting at its first check; at or after windowMs past the window start, the count resets. A non-string or empty key counts as 'unknown'. check returns { allowed, remaining, retryAfterMs }: when the count including this check is at most limit, allowed is true, remaining is limit minus the count, and retryAfterMs is 0; otherwise allowed is false, remaining is 0, and retryAfterMs is the milliseconds until the window resets.",
    "starter": "function createToolRateLimiter(limit, windowMs, now) {\n  // Your code here\n}",
    "solution": "function createToolRateLimiter(limit, windowMs, now) {\n  const clock = typeof now === \"function\" ? now : Date.now;\n  const buckets = new Map();\n  return {\n    check: function (key) {\n      const name = typeof key === \"string\" && key.length > 0 ? key : \"unknown\";\n      const time = clock();\n      let bucket = buckets.get(name);\n      if (!bucket || time >= bucket.resetAt) {\n        bucket = { count: 0, resetAt: time + windowMs };\n        buckets.set(name, bucket);\n      }\n      bucket.count += 1;\n      if (bucket.count > limit) {\n        return { allowed: false, remaining: 0, retryAfterMs: bucket.resetAt - time };\n      }\n      return { allowed: true, remaining: limit - bucket.count, retryAfterMs: 0 };\n    },\n  };\n}",
    "hints": [
      "Keep one bucket per key with a count and a reset time in a Map.",
      "Increment first, then decide allowed from the new count."
    ],
    "tests": [
      {
        "name": "allows up to the limit and reports remaining",
        "hidden": false,
        "script": "let time = 0;\nconst limiter = createToolRateLimiter(2, 1000, () => time);\ndeepEqual(limiter.check('client-a'), { allowed: true, remaining: 1, retryAfterMs: 0 });\ndeepEqual(limiter.check('client-a'), { allowed: true, remaining: 0, retryAfterMs: 0 });"
      },
      {
        "name": "blocks past the limit with a retry delay",
        "hidden": false,
        "script": "let time = 0;\nconst limiter = createToolRateLimiter(1, 5000, () => time);\nlimiter.check('client-a');\ntime = 1500;\ndeepEqual(limiter.check('client-a'), { allowed: false, remaining: 0, retryAfterMs: 3500 });"
      },
      {
        "name": "window reset and separate keys",
        "hidden": true,
        "script": "let time = 0;\nconst limiter = createToolRateLimiter(1, 1000, () => time);\nlimiter.check('a');\nequal(limiter.check('b').allowed, true);\nequal(limiter.check('a').allowed, false);\ntime = 1000;\nequal(limiter.check('a').allowed, true);\nequal(limiter.check('').allowed, true);\nequal(limiter.check(null).allowed, false);"
      }
    ]
  },
  {
    "id": "mcp-prompt-template",
    "track": "mcp",
    "title": "08 · Prompt template fill with escaping",
    "lesson": "MCP prompt templates contain placeholders such as {{name}} that the server fills with user values. Escaping HTML in substituted values stops a value from breaking markup or injecting tags into a rendered prompt.",
    "prompt": "Define fillPromptTemplate(template, values). A non-string template returns ''. Placeholders look like {{name}} with optional spaces inside the braces; names contain letters, digits, and underscores. Each placeholder is replaced with values[name] converted to a string, or an empty string when values is not an object or the value is null or undefined. Substituted text is HTML-escaped: & becomes &amp;, < becomes &lt;, > becomes &gt;, double quote becomes &quot;, and single quote becomes &#39;. Template text outside placeholders is left exactly as is.",
    "starter": "function fillPromptTemplate(template, values) {\n  // Your code here\n}",
    "solution": "function fillPromptTemplate(template, values) {\n  if (typeof template !== \"string\") return \"\";\n  const data = values && typeof values === \"object\" ? values : {};\n  function escapeHtml(text) {\n    return text\n      .replace(/&/g, \"&amp;\")\n      .replace(/</g, \"&lt;\")\n      .replace(/>/g, \"&gt;\")\n      .replace(/\"/g, \"&quot;\")\n      .replace(/'/g, \"&#39;\");\n  }\n  return template.replace(/\\{\\{\\s*([A-Za-z0-9_]+)\\s*\\}\\}/g, function (match, name) {\n    const value = data[name];\n    if (value === null || value === undefined) return \"\";\n    return escapeHtml(String(value));\n  });\n}",
    "hints": [
      "Use replace with a regular expression and a callback that receives the placeholder name.",
      "Escape & first, or the later replacements would be escaped again."
    ],
    "tests": [
      {
        "name": "fills placeholders with values",
        "hidden": false,
        "script": "equal(fillPromptTemplate('Hello {{name}}, you have {{count}} leads.', { name: 'Ada', count: 3 }), 'Hello Ada, you have 3 leads.');"
      },
      {
        "name": "escapes HTML in substituted values only",
        "hidden": false,
        "script": "equal(fillPromptTemplate('<p>{{msg}}</p>', { msg: '<script>alert(1)</script>' }), '<p>&lt;script&gt;alert(1)&lt;/script&gt;</p>');"
      },
      {
        "name": "missing values, spaces, and bad templates",
        "hidden": true,
        "script": "equal(fillPromptTemplate('Hi {{ name }} {{missing}}!', { name: \"O'Brien\" }), 'Hi O&#39;Brien !');\nequal(fillPromptTemplate('{{a}} and {{a}}', { a: 'x & y' }), 'x &amp; y and x &amp; y');\nequal(fillPromptTemplate(null, { a: 1 }), '');\nequal(fillPromptTemplate('{{a}}', null), '');"
      }
    ]
  }
];

export const DEVOPS_LABS: ExpertLab[] = [
  {
    "id": "devops-env-config-validate",
    "track": "devops",
    "title": "01 · Parse and validate env config",
    "lesson": "Services read configuration from environment variables at startup. Validating once, with every problem reported together, turns a mysterious crash later into a clear startup error naming the bad variable.",
    "prompt": "Define parseServiceConfig(env), treating a null or non-object env as {}. Return { ok, config, errors } where errors is an array of messages and config is { port, nodeEnv, databaseUrl, logLevel }. Rules: PORT defaults to 3000 when missing; when present it must be a string of digits (spaces allowed) or a number, an integer from 1 to 65535, else error 'PORT must be an integer from 1 to 65535' and port falls back to 3000. NODE_ENV defaults to 'development'; when present, trimmed and lowercased, it must be development, test, or production, else error 'NODE_ENV must be development, test, or production' and nodeEnv falls back to 'development'. DATABASE_URL is required: trimmed when it is a string, and a missing or empty value adds error 'DATABASE_URL is required' with databaseUrl ''. LOG_LEVEL defaults to 'info'; when present, trimmed and lowercased, it must be debug, info, warn, or error, else error 'LOG_LEVEL must be debug, info, warn, or error' and logLevel falls back to 'info'. Errors are collected in PORT, NODE_ENV, DATABASE_URL, LOG_LEVEL order. ok is true when errors is empty.",
    "starter": "function parseServiceConfig(env) {\n  // Your code here\n}",
    "solution": "function parseServiceConfig(env) {\n  const source = env && typeof env === \"object\" ? env : {};\n  const errors = [];\n  let port = 3000;\n  if (source.PORT !== undefined) {\n    let parsed = NaN;\n    if (typeof source.PORT === \"number\") parsed = source.PORT;\n    else if (typeof source.PORT === \"string\" && /^\\d+$/.test(source.PORT.trim())) {\n      parsed = parseInt(source.PORT.trim(), 10);\n    }\n    if (Number.isInteger(parsed) && parsed >= 1 && parsed <= 65535) port = parsed;\n    else errors.push(\"PORT must be an integer from 1 to 65535\");\n  }\n  let nodeEnv = \"development\";\n  if (source.NODE_ENV !== undefined) {\n    const value = typeof source.NODE_ENV === \"string\" ? source.NODE_ENV.trim().toLowerCase() : \"\";\n    if ([\"development\", \"test\", \"production\"].indexOf(value) !== -1) nodeEnv = value;\n    else errors.push(\"NODE_ENV must be development, test, or production\");\n  }\n  const databaseUrl = typeof source.DATABASE_URL === \"string\" ? source.DATABASE_URL.trim() : \"\";\n  if (!databaseUrl) errors.push(\"DATABASE_URL is required\");\n  let logLevel = \"info\";\n  if (source.LOG_LEVEL !== undefined) {\n    const value = typeof source.LOG_LEVEL === \"string\" ? source.LOG_LEVEL.trim().toLowerCase() : \"\";\n    if ([\"debug\", \"info\", \"warn\", \"error\"].indexOf(value) !== -1) logLevel = value;\n    else errors.push(\"LOG_LEVEL must be debug, info, warn, or error\");\n  }\n  return {\n    ok: errors.length === 0,\n    config: { port: port, nodeEnv: nodeEnv, databaseUrl: databaseUrl, logLevel: logLevel },\n    errors: errors,\n  };\n}",
    "hints": [
      "Validate each variable in turn, pushing one message per problem instead of stopping.",
      "Keep a safe fallback value in config even when that variable failed validation."
    ],
    "tests": [
      {
        "name": "valid environment parses cleanly",
        "hidden": false,
        "script": "const result = parseServiceConfig({ PORT: '8080', NODE_ENV: 'production', DATABASE_URL: ' postgres://db/app ', LOG_LEVEL: 'warn' });\nequal(result.ok, true);\ndeepEqual(result.config, { port: 8080, nodeEnv: 'production', databaseUrl: 'postgres://db/app', logLevel: 'warn' });\ndeepEqual(result.errors, []);"
      },
      {
        "name": "defaults apply, database URL is required",
        "hidden": false,
        "script": "const result = parseServiceConfig({});\nequal(result.ok, false);\ndeepEqual(result.errors, ['DATABASE_URL is required']);\ndeepEqual(result.config, { port: 3000, nodeEnv: 'development', databaseUrl: '', logLevel: 'info' });"
      },
      {
        "name": "every bad variable is reported in order",
        "hidden": true,
        "script": "const result = parseServiceConfig({ PORT: '99999', NODE_ENV: 'staging', DATABASE_URL: '  ', LOG_LEVEL: 'loud' });\ndeepEqual(result.errors, ['PORT must be an integer from 1 to 65535', 'NODE_ENV must be development, test, or production', 'DATABASE_URL is required', 'LOG_LEVEL must be debug, info, warn, or error']);\nequal(parseServiceConfig({ PORT: 4000, DATABASE_URL: 'postgres://db/app' }).config.port, 4000);"
      }
    ]
  },
  {
    "id": "devops-health-aggregator",
    "track": "devops",
    "title": "02 · Health check aggregator",
    "lesson": "A health endpoint rolls many dependency checks into one status for load balancers and dashboards. One down dependency means down; a degraded one means the service works but needs attention.",
    "prompt": "Define aggregateHealth(checks). checks is an array of objects with name, status ('up', 'degraded', or 'down'), and optional latencyMs. A non-array checks counts as empty, and any status other than 'up' or 'degraded' counts as 'down'. Return { status, up, degraded, down, slowest } where up, degraded, and down count the checks, status is 'unknown' when there are no checks, else 'down' when down is above 0, else 'degraded' when degraded is above 0, else 'up'. slowest is { name, latencyMs } for the check with the largest finite latencyMs (first one wins ties), or null when no check has a finite latencyMs.",
    "starter": "function aggregateHealth(checks) {\n  // Your code here\n}",
    "solution": "function aggregateHealth(checks) {\n  const list = Array.isArray(checks) ? checks : [];\n  let up = 0;\n  let degraded = 0;\n  let down = 0;\n  let slowest = null;\n  for (const check of list) {\n    const entry = check && typeof check === \"object\" ? check : {};\n    if (entry.status === \"up\") up += 1;\n    else if (entry.status === \"degraded\") degraded += 1;\n    else down += 1;\n    if (typeof entry.latencyMs === \"number\" && Number.isFinite(entry.latencyMs)) {\n      if (!slowest || entry.latencyMs > slowest.latencyMs) {\n        slowest = { name: entry.name, latencyMs: entry.latencyMs };\n      }\n    }\n  }\n  let status = \"up\";\n  if (list.length === 0) status = \"unknown\";\n  else if (down > 0) status = \"down\";\n  else if (degraded > 0) status = \"degraded\";\n  return { status: status, up: up, degraded: degraded, down: down, slowest: slowest };\n}",
    "hints": [
      "Count each status in one pass, treating anything unrecognised as down.",
      "Track the slowest check as you go, replacing it only on a strictly larger latency."
    ],
    "tests": [
      {
        "name": "all up means up",
        "hidden": false,
        "script": "deepEqual(aggregateHealth([{ name: 'db', status: 'up', latencyMs: 12 }, { name: 'cache', status: 'up', latencyMs: 3 }]), { status: 'up', up: 2, degraded: 0, down: 0, slowest: { name: 'db', latencyMs: 12 } });"
      },
      {
        "name": "degraded and down roll up correctly",
        "hidden": false,
        "script": "equal(aggregateHealth([{ name: 'db', status: 'up' }, { name: 'queue', status: 'degraded' }]).status, 'degraded');\nconst result = aggregateHealth([{ name: 'db', status: 'down' }, { name: 'queue', status: 'degraded' }]);\nequal(result.status, 'down');\nequal(result.down, 1);\nequal(result.degraded, 1);"
      },
      {
        "name": "empty, unknown statuses, and slowest ties",
        "hidden": true,
        "script": "deepEqual(aggregateHealth([]), { status: 'unknown', up: 0, degraded: 0, down: 0, slowest: null });\nconst result = aggregateHealth([{ name: 'a', status: 'weird', latencyMs: 50 }, { name: 'b', status: 'up', latencyMs: 50 }]);\nequal(result.down, 1);\ndeepEqual(result.slowest, { name: 'a', latencyMs: 50 });"
      }
    ]
  },
  {
    "id": "devops-retry-backoff",
    "track": "devops",
    "title": "03 · Retry backoff schedule",
    "lesson": "Retrying a failed call immediately hammers a struggling service. Exponential backoff waits longer after each failure, and a cap stops the wait growing without bound.",
    "prompt": "Define backoffSchedule(attempts, baseMs, maxMs). attempts is floored when it is a finite number above 0, otherwise 0, and is capped at 10. baseMs defaults to 100 when it is not a finite number above 0. maxMs defaults to 30000 when it is not a finite number above 0. Return an array of attempts delays where delay i (starting at 0) is Math.min(maxMs, baseMs * 2 ** i).",
    "starter": "function backoffSchedule(attempts, baseMs, maxMs) {\n  // Your code here\n}",
    "solution": "function backoffSchedule(attempts, baseMs, maxMs) {\n  let count = typeof attempts === \"number\" && Number.isFinite(attempts) && attempts > 0\n    ? Math.floor(attempts)\n    : 0;\n  if (count > 10) count = 10;\n  const base = typeof baseMs === \"number\" && Number.isFinite(baseMs) && baseMs > 0 ? baseMs : 100;\n  const cap = typeof maxMs === \"number\" && Number.isFinite(maxMs) && maxMs > 0 ? maxMs : 30000;\n  const delays = [];\n  for (let i = 0; i < count; i += 1) {\n    delays.push(Math.min(cap, base * 2 ** i));\n  }\n  return delays;\n}",
    "hints": [
      "Each delay doubles the previous one: base times 2 to the power of the index.",
      "Wrap every delay in Math.min with the cap."
    ],
    "tests": [
      {
        "name": "doubles each attempt",
        "hidden": false,
        "script": "deepEqual(backoffSchedule(4, 100, 10000), [100, 200, 400, 800]);"
      },
      {
        "name": "cap stops the growth",
        "hidden": false,
        "script": "deepEqual(backoffSchedule(5, 100, 500), [100, 200, 400, 500, 500]);"
      },
      {
        "name": "defaults and attempt cap",
        "hidden": true,
        "script": "deepEqual(backoffSchedule(3), [100, 200, 400]);\ndeepEqual(backoffSchedule(0, 100, 500), []);\nequal(backoffSchedule(99, 1, 100000).length, 10);\ndeepEqual(backoffSchedule(2, -5, 0), [100, 200]);"
      }
    ]
  },
  {
    "id": "devops-log-redaction",
    "track": "devops",
    "title": "04 · Log redaction",
    "lesson": "Logs get shipped to third-party tools, so secrets must be masked before a line is written. Redaction patterns cover bearer tokens and key=value pairs, the two shapes secrets usually take in log lines.",
    "prompt": "Define redactLogLine(line). A non-string line returns ''. Replace the token after 'Bearer ' (case-insensitive, token is non-space characters) with '[redacted]', keeping the word Bearer as written. Replace values in key=value and key: value pairs where the key, case-insensitive, is password, passwd, token, secret, api_key, api-key, or apikey: keep the key and separator as written and replace the value (non-space, non-comma characters) with '[redacted]'. Everything else is left unchanged.",
    "starter": "function redactLogLine(line) {\n  // Your code here\n}",
    "solution": "function redactLogLine(line) {\n  if (typeof line !== \"string\") return \"\";\n  let result = line.replace(/(Bearer\\s+)\\S+/gi, \"$1[redacted]\");\n  result = result.replace(\n    /\\b(password|passwd|token|secret|api_key|api-key|apikey)(\\s*[:=]\\s*)[^\\s,]+/gi,\n    \"$1$2[redacted]\"\n  );\n  return result;\n}",
    "hints": [
      "Two replace passes: one for Bearer tokens, one for key value pairs.",
      "Capture the key and separator in groups so they can be kept in the replacement."
    ],
    "tests": [
      {
        "name": "masks bearer tokens",
        "hidden": false,
        "script": "equal(redactLogLine('GET /users Authorization: Bearer abc123xyz 200'), 'GET /users Authorization: Bearer [redacted] 200');"
      },
      {
        "name": "masks key value secrets",
        "hidden": false,
        "script": "equal(redactLogLine('login user=ada password=hunter2 ok'), 'login user=ada password=[redacted] ok');\nequal(redactLogLine('config api_key: sk-live-123 loaded'), 'config api_key: [redacted] loaded');"
      },
      {
        "name": "case-insensitive, commas, and clean lines",
        "hidden": true,
        "script": "equal(redactLogLine('TOKEN=abc, retry=2'), 'TOKEN=[redacted], retry=2');\nequal(redactLogLine('bearer xyz789'), 'bearer [redacted]');\nequal(redactLogLine('request completed in 42ms'), 'request completed in 42ms');\nequal(redactLogLine(null), '');"
      }
    ]
  },
  {
    "id": "devops-cache-ttl",
    "track": "devops",
    "title": "05 · Cache with TTL",
    "lesson": "A time-to-live cache serves a stored value only while it is fresh, then treats it as missing so the caller refetches. An injected clock makes expiry testable without sleeping.",
    "prompt": "Define createTtlCache(ttlMs, now) returning { get, set, has, delete, size }. now is an optional clock function returning milliseconds, defaulting to Date.now. set(key, value) stores value with an expiry of now() + ttlMs and returns value; setting an existing key refreshes its expiry. get(key) returns the value when present and now() is before the expiry, otherwise undefined, removing the entry when expired. has(key) follows the same freshness rule. delete(key) removes the entry and returns whether one was present and fresh. size() counts only fresh entries, pruning expired ones.",
    "starter": "function createTtlCache(ttlMs, now) {\n  // Your code here\n}",
    "solution": "function createTtlCache(ttlMs, now) {\n  const clock = typeof now === \"function\" ? now : Date.now;\n  const entries = new Map();\n  function fresh(key) {\n    const entry = entries.get(key);\n    if (!entry) return null;\n    if (clock() >= entry.expiresAt) {\n      entries.delete(key);\n      return null;\n    }\n    return entry;\n  }\n  return {\n    get: function (key) {\n      const entry = fresh(key);\n      return entry ? entry.value : undefined;\n    },\n    set: function (key, value) {\n      entries.set(key, { value: value, expiresAt: clock() + ttlMs });\n      return value;\n    },\n    has: function (key) {\n      return fresh(key) !== null;\n    },\n    delete: function (key) {\n      if (!fresh(key)) return false;\n      entries.delete(key);\n      return true;\n    },\n    size: function () {\n      for (const key of Array.from(entries.keys())) fresh(key);\n      return entries.size;\n    },\n  };\n}",
    "hints": [
      "Store each entry as { value, expiresAt } in a Map.",
      "Write one freshness helper that deletes and reports expired entries, and reuse it everywhere."
    ],
    "tests": [
      {
        "name": "stores and returns values",
        "hidden": false,
        "script": "let time = 0;\nconst cache = createTtlCache(1000, () => time);\nequal(cache.set('user:1', 'Ada'), 'Ada');\nequal(cache.get('user:1'), 'Ada');\nequal(cache.has('user:1'), true);\nequal(cache.get('missing'), undefined);"
      },
      {
        "name": "entries expire at the TTL boundary",
        "hidden": false,
        "script": "let time = 0;\nconst cache = createTtlCache(1000, () => time);\ncache.set('k', 'v');\ntime = 999;\nequal(cache.get('k'), 'v');\ntime = 1000;\nequal(cache.get('k'), undefined);\nequal(cache.has('k'), false);"
      },
      {
        "name": "refresh, delete, and size prune expired entries",
        "hidden": true,
        "script": "let time = 0;\nconst cache = createTtlCache(1000, () => time);\ncache.set('a', 1);\ncache.set('b', 2);\ntime = 900;\ncache.set('a', 10);\ntime = 1500;\nequal(cache.get('a'), 10);\nequal(cache.size(), 1);\nequal(cache.delete('a'), true);\nequal(cache.delete('a'), false);\nequal(cache.size(), 0);"
      }
    ]
  },
  {
    "id": "devops-queue-dedupe",
    "track": "devops",
    "title": "06 · Queue job dedupe",
    "lesson": "Job queues can receive the same job twice when a producer retries. Deduplicating by idempotency key before enqueue keeps workers from sending the same email or charging the same card twice.",
    "prompt": "Define dedupeJobs(jobs). A non-array jobs returns []. Each job is an object; non-object entries are dropped. A job's dedupe key is job.key when it is a non-empty string, else job.id when it is a non-empty string or a finite number, else the job has no key. Keep the first job for each key and drop later repeats. Jobs with no key are always kept. Return shallow copies in original order, without mutating the input jobs.",
    "starter": "function dedupeJobs(jobs) {\n  // Your code here\n}",
    "solution": "function dedupeJobs(jobs) {\n  if (!Array.isArray(jobs)) return [];\n  const seen = new Set();\n  const result = [];\n  for (const job of jobs) {\n    if (!job || typeof job !== \"object\") continue;\n    let key = null;\n    if (typeof job.key === \"string\" && job.key.length > 0) key = \"key:\" + job.key;\n    else if (typeof job.id === \"string\" && job.id.length > 0) key = \"id:\" + job.id;\n    else if (typeof job.id === \"number\" && Number.isFinite(job.id)) key = \"id:\" + job.id;\n    if (key !== null) {\n      if (seen.has(key)) continue;\n      seen.add(key);\n    }\n    result.push(Object.assign({}, job));\n  }\n  return result;\n}",
    "hints": [
      "Prefix the stored key with its source so key '1' and id 1 stay distinct.",
      "Jobs without a usable key skip the Set check and are always kept."
    ],
    "tests": [
      {
        "name": "keeps the first job per key",
        "hidden": false,
        "script": "const jobs = [{ key: 'email-1', to: 'a' }, { key: 'email-1', to: 'b' }, { key: 'email-2', to: 'c' }];\ndeepEqual(dedupeJobs(jobs), [{ key: 'email-1', to: 'a' }, { key: 'email-2', to: 'c' }]);"
      },
      {
        "name": "falls back to id, keeps keyless jobs",
        "hidden": false,
        "script": "const jobs = [{ id: 1 }, { id: 1 }, { task: 'x' }, { task: 'x' }];\nequal(dedupeJobs(jobs).length, 3);"
      },
      {
        "name": "junk entries, key beats id, copies returned",
        "hidden": true,
        "script": "deepEqual(dedupeJobs(null), []);\nconst jobs = [null, 'junk', { key: 'k', id: 1 }, { key: 'k', id: 2 }, { id: '1' }];\nconst result = dedupeJobs(jobs);\ndeepEqual(result, [{ key: 'k', id: 1 }, { id: '1' }]);\nresult[0].id = 99;\nequal(jobs[2].id, 1);"
      }
    ]
  },
  {
    "id": "devops-version-compare",
    "track": "devops",
    "title": "07 · Deploy version compare",
    "lesson": "Deploy tooling compares versions to decide whether a rollout is an upgrade or a rollback. Numeric comparison matters: version 1.10 is newer than 1.9, even though plain string sorting says the opposite.",
    "prompt": "Define compareVersions(a, b) returning -1 when a is older, 0 when equal, and 1 when a is newer. Each version is a string with an optional leading 'v' or 'V', dot-separated numeric parts, and an optional '-suffix' that is ignored. Missing parts count as 0, so '1.2' equals '1.2.0'. Non-numeric or empty parts count as 0. A non-string version counts as '0'.",
    "starter": "function compareVersions(a, b) {\n  // Your code here\n}",
    "solution": "function compareVersions(a, b) {\n  function parts(version) {\n    if (typeof version !== \"string\") return [0];\n    const core = version.trim().replace(/^[vV]/, \"\").split(\"-\")[0];\n    return core.split(\".\").map(function (part) {\n      const value = parseInt(part, 10);\n      return Number.isFinite(value) && value > 0 ? value : 0;\n    });\n  }\n  const left = parts(a);\n  const right = parts(b);\n  const length = Math.max(left.length, right.length);\n  for (let i = 0; i < length; i += 1) {\n    const x = left[i] || 0;\n    const y = right[i] || 0;\n    if (x < y) return -1;\n    if (x > y) return 1;\n  }\n  return 0;\n}",
    "hints": [
      "Parse each version into an array of numbers, then compare part by part.",
      "Pad the shorter side with zeros by treating missing indexes as 0."
    ],
    "tests": [
      {
        "name": "orders versions numerically",
        "hidden": false,
        "script": "equal(compareVersions('1.10.0', '1.9.9'), 1);\nequal(compareVersions('1.9.9', '1.10.0'), -1);\nequal(compareVersions('2.0.0', '2.0.0'), 0);"
      },
      {
        "name": "leading v and missing parts",
        "hidden": false,
        "script": "equal(compareVersions('v1.2', '1.2.0'), 0);\nequal(compareVersions('v2', '1.9.9'), 1);"
      },
      {
        "name": "suffixes and junk parts",
        "hidden": true,
        "script": "equal(compareVersions('1.2.3-beta', '1.2.3'), 0);\nequal(compareVersions('1.x.1', '1.0.2'), -1);\nequal(compareVersions(null, '0.0.0'), 0);\nequal(compareVersions('1.0.1', null), 1);"
      }
    ]
  },
  {
    "id": "devops-alert-thresholds",
    "track": "devops",
    "title": "08 · Alert threshold evaluator",
    "lesson": "Monitoring rules compare a live metric against a threshold and fire an alert with a severity. Evaluating all rules in one pass produces the list an on-call rotation actually sees.",
    "prompt": "Define evaluateAlerts(metrics, rules). metrics is an object of metric names to numbers; rules is an array of { name, metric, operator, threshold, severity }. operator is one of '>', '>=', '<', '<=', '=='. A rule fires when metrics[metric] is a finite number, threshold is a finite number, the operator is valid, and the comparison holds. Return an array of { name, severity, value, threshold } for firing rules in rule order, where value is the metric value and severity is rule.severity when it is a non-empty string, otherwise 'warning'. Non-array rules returns [], and malformed rules are skipped.",
    "starter": "function evaluateAlerts(metrics, rules) {\n  // Your code here\n}",
    "solution": "function evaluateAlerts(metrics, rules) {\n  if (!Array.isArray(rules)) return [];\n  const data = metrics && typeof metrics === \"object\" ? metrics : {};\n  const firing = [];\n  for (const rule of rules) {\n    if (!rule || typeof rule !== \"object\") continue;\n    const value = data[rule.metric];\n    if (typeof value !== \"number\" || !Number.isFinite(value)) continue;\n    if (typeof rule.threshold !== \"number\" || !Number.isFinite(rule.threshold)) continue;\n    let holds = false;\n    if (rule.operator === \">\") holds = value > rule.threshold;\n    else if (rule.operator === \">=\") holds = value >= rule.threshold;\n    else if (rule.operator === \"<\") holds = value < rule.threshold;\n    else if (rule.operator === \"<=\") holds = value <= rule.threshold;\n    else if (rule.operator === \"==\") holds = value === rule.threshold;\n    else continue;\n    if (!holds) continue;\n    firing.push({\n      name: rule.name,\n      severity: typeof rule.severity === \"string\" && rule.severity.length > 0 ? rule.severity : \"warning\",\n      value: value,\n      threshold: rule.threshold,\n    });\n  }\n  return firing;\n}",
    "hints": [
      "Validate the metric value, threshold, and operator before comparing.",
      "Push a small summary object for each firing rule, preserving rule order."
    ],
    "tests": [
      {
        "name": "fires when a threshold is crossed",
        "hidden": false,
        "script": "const alerts = evaluateAlerts({ cpu: 92, memory: 40 }, [\n  { name: 'High CPU', metric: 'cpu', operator: '>', threshold: 85, severity: 'critical' },\n  { name: 'High memory', metric: 'memory', operator: '>', threshold: 85 },\n]);\ndeepEqual(alerts, [{ name: 'High CPU', severity: 'critical', value: 92, threshold: 85 }]);"
      },
      {
        "name": "boundary operators and default severity",
        "hidden": false,
        "script": "const alerts = evaluateAlerts({ diskFree: 10 }, [\n  { name: 'Low disk', metric: 'diskFree', operator: '<=', threshold: 10 },\n  { name: 'Disk gone', metric: 'diskFree', operator: '==', threshold: 0, severity: 'critical' },\n]);\ndeepEqual(alerts, [{ name: 'Low disk', severity: 'warning', value: 10, threshold: 10 }]);"
      },
      {
        "name": "missing metrics and malformed rules are skipped",
        "hidden": true,
        "script": "deepEqual(evaluateAlerts({ cpu: 50 }, null), []);\nconst alerts = evaluateAlerts({ cpu: 'high' }, [\n  { name: 'A', metric: 'cpu', operator: '>', threshold: 10 },\n  { name: 'B', metric: 'missing', operator: '>', threshold: 10 },\n  { name: 'C', metric: 'cpu', operator: '!=', threshold: 10 },\n  null,\n]);\ndeepEqual(alerts, []);"
      }
    ]
  }
];
