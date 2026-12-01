export type DesignLesson={id:string;title:string;scenario:string;prompt:string;options:string[];answer:number;why:string;task:string};
export const DESIGN_LESSONS:DesignLesson[]=[
  {
    "id": "design-requirements",
    "title": "Requirements and constraints",
    "scenario": "A campus resource portal needs to serve students on unreliable networks, protect private bookmarks and support a searchable public catalogue.",
    "prompt": "Which requirement is measurable?",
    "options": [
      "Make it modern",
      "95% of catalogue requests finish within 2 seconds at a stated load",
      "Use microservices"
    ],
    "answer": 1,
    "why": "A measurable requirement describes a behaviour and conditions under which it can be tested.",
    "task": "Write three functional requirements, two quality targets, one non-goal and two acceptance tests."
  },
  {
    "id": "design-architecture",
    "title": "Choose a system boundary",
    "scenario": "A small team launches a task manager with accounts and private lists. Traffic is modest, and one deployment team maintains it.",
    "prompt": "What is the simplest reasonable starting architecture?",
    "options": [
      "A modular monolith with a relational database",
      "Separate service per table with a message broker",
      "A peer-to-peer network"
    ],
    "answer": 0,
    "why": "A modular monolith gives clear boundaries without unnecessary distributed operations.",
    "task": "Draw browser → API → database, label trust boundaries, and write an ADR explaining the decision."
  },
  {
    "id": "design-authorization",
    "title": "Authorization and data model",
    "scenario": "Students can read only their own study plans; course catalogue entries are public. Each plan row contains a user_id.",
    "prompt": "What must enforce private plan access?",
    "options": [
      "Hidden buttons",
      "A client-side route guard alone",
      "Server/database checks tied to the authenticated user"
    ],
    "answer": 2,
    "why": "Client controls can be bypassed. Ownership checks belong at trusted boundaries.",
    "task": "Specify tables, keys, ownership rules and three unauthorized-access tests."
  },
  {
    "id": "design-capacity",
    "title": "Performance and caching",
    "scenario": "A public catalogue is read frequently; personal grades are private and change over time. A release causes a surge of reads.",
    "prompt": "Which caching strategy is safer?",
    "options": [
      "Use one global cache key for all private grades",
      "Cache public catalogue responses, keep private results scoped or uncached",
      "Cache every authenticated response without distinction"
    ],
    "answer": 1,
    "why": "Public data can be shared safely; private responses must not leak between users.",
    "task": "Describe cache keys, invalidation, stale behaviour and how to measure latency."
  },
  {
    "id": "design-reliability",
    "title": "Failure recovery",
    "scenario": "A write request times out after the server may have committed it. Retrying could create duplicate submissions.",
    "prompt": "What prevents duplicate effects when retrying?",
    "options": [
      "An idempotency key and uniqueness constraint",
      "Disable all timeouts",
      "Ignore failed requests"
    ],
    "answer": 0,
    "why": "Idempotency and database uniqueness can make repeated operations safe.",
    "task": "Design a retry strategy, describe the failure path and specify one recovery test."
  },
  {
    "id": "design-release",
    "title": "Deployment and observability",
    "scenario": "A release changes a database schema and the application. The new application fails a health check after deployment.",
    "prompt": "What should the release plan include?",
    "options": [
      "Delete the database and start again",
      "Assume rollback always works",
      "A compatible migration strategy, health checks and a tested recovery plan"
    ],
    "answer": 2,
    "why": "Application rollback may not reverse schema changes; compatibility and recovery must be planned.",
    "task": "Write a staged migration and rollout plan including metrics, rollback criteria and data recovery."
  },
  {
    "id": "design-portfolio",
    "title": "System design capstone",
    "scenario": "Design a learning platform for a small university, with course catalogue, private progress, and assessment practice. Assume intermittent mobile connectivity.",
    "prompt": "Which is strongest design evidence?",
    "options": [
      "A list of popular technologies",
      "A design explaining requirements, trade-offs, access controls, tests and failure modes",
      "An attractive diagram without decisions"
    ],
    "answer": 1,
    "why": "A professional design explains how the system meets constraints and what remains uncertain.",
    "task": "Produce a one-page architecture proposal, entity model, API contract, threat model and load-test plan."
  }
];
