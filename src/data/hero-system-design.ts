import type { AcademicLesson } from "./academic-lessons";
import type { DeepLesson } from "./deep-lessons";

export const SYSTEM_DESIGN_LESSONS: AcademicLesson[] = [
  {
    "id": "system-design-1",
    "courseId": "system-design",
    "module": 1,
    "title": "Requirements and estimation: numbers before boxes",
    "outcome": "Clarify functional and non-functional requirements, then estimate traffic, storage, bandwidth and availability with checked arithmetic.",
    "minutes": 65,
    "lesson": "System design starts with what the system must do, for whom, and how well. Functional requirements name actions such as create, read and pay. Non-functional requirements name qualities: latency, availability, durability, consistency and cost. Estimation turns vague scale into numbers: requests per second, bytes stored per year, bandwidth, and how much downtime a target allows. Good estimates use round numbers, state assumptions, separate average from peak, and identify which number actually forces a design decision.",
    "example": "10,000,000 requests/day / 86,400 seconds/day = about 116 requests/second average.\nPeak at 3 times average = about 347 requests/second.\n1,000,000 records/day x 1 KB = 1 GB/day, so about 365 GB/year before indexes and copies.",
    "task": "For a campus notice app with 20,000 daily users who each load 15 pages, estimate average and peak requests per second, yearly storage if each notice is 2 KB and 500 are posted daily, and yearly downtime allowed at 99.9 percent.",
    "questions": [
      {
        "prompt": "A service gets 8,640,000 requests per day. Average requests per second is about...",
        "options": ["10", "100", "1,000", "86,400"],
        "answer": 1,
        "why": "8,640,000 divided by 86,400 seconds is exactly 100 per second."
      },
      {
        "prompt": "Which is a non-functional requirement?",
        "options": ["Users can post a notice", "95 percent of reads finish within 300 ms at peak", "Admins can delete a notice", "Users can search notices"],
        "answer": 1,
        "why": "It states how well the system must behave, not a feature."
      },
      {
        "prompt": "99.9 percent availability allows about how much downtime per year?",
        "options": ["8.76 minutes", "8.76 hours", "3.65 days", "52.56 hours"],
        "answer": 1,
        "why": "0.1 percent of 8,760 hours in a year is 8.76 hours."
      }
    ],
    "terms": ["Functional requirement", "Non-functional requirement", "Requests per second", "Peak traffic", "Latency percentile", "Availability"]
  },
  {
    "id": "system-design-2",
    "courseId": "system-design",
    "module": 2,
    "title": "APIs and contracts: promises other code can rely on",
    "outcome": "Design clear HTTP APIs with resources, status codes, pagination, errors, versioning and backward-compatible change.",
    "minutes": 60,
    "lesson": "An API is a contract: clients depend on its paths, fields, status codes and error shapes. Design resources as nouns, use HTTP methods for actions, return honest status codes, and paginate every list that can grow. Cursor pagination stays stable while data changes, unlike offset paging which can skip or repeat rows. Contracts evolve safely by adding optional fields, never silently renaming or removing fields clients already use, and versioning when a breaking change is unavoidable.",
    "example": "GET /v1/courses?limit=50&cursor=eyJpZCI6MTAwfQ\n200 OK\n{ \"items\": [ { \"id\": \"csc101\", \"title\": \"Intro to Computing\" } ], \"nextCursor\": \"eyJpZCI6MTUwfQ\" }\nPOST /v1/enrolments -> 201 Created, or 409 Conflict if already enrolled.",
    "task": "Design endpoints to list courses, enrol a student, and cancel an enrolment. For each, write method, path, success status, two error statuses with error bodies, and how list pagination works.",
    "questions": [
      {
        "prompt": "A client sends invalid JSON fields. The best status is usually...",
        "options": ["200 OK", "400 Bad Request or 422 Unprocessable Content", "500 Internal Server Error", "301 Moved Permanently"],
        "answer": 1,
        "why": "The client request is at fault, so a 4xx code with a clear error body fits."
      },
      {
        "prompt": "Why prefer cursor pagination for a changing feed?",
        "options": ["It uses more memory", "It anchors to a position in the data, so inserts do not shift pages", "It removes the need for indexes", "It returns every row at once"],
        "answer": 1,
        "why": "A cursor resumes after a known item instead of counting rows from the start."
      },
      {
        "prompt": "Which API change is normally backward compatible?",
        "options": ["Renaming title to name", "Removing the id field", "Adding a new optional field", "Changing id from string to number"],
        "answer": 2,
        "why": "Old clients can ignore a new optional field; renames and type changes break them."
      }
    ],
    "terms": ["API contract", "Resource", "Status code", "Cursor pagination", "Backward compatible", "Versioning"]
  },
  {
    "id": "system-design-3",
    "courseId": "system-design",
    "module": 3,
    "title": "Data modelling and indexes: shape data for questions",
    "outcome": "Model entities and relationships, choose keys and constraints, and add indexes that match real query patterns.",
    "minutes": 65,
    "lesson": "Data modelling starts from questions the system must answer, not from screens. Entities become tables, relationships become foreign keys or join tables, and constraints such as unique and not null stop bad data at the door. An index is a sorted lookup structure, usually a B-tree, that trades write cost and storage for fast reads. Composite index column order matters: an index on student then course helps queries filtering by student, and by student plus course, but not by course alone.",
    "example": "students(id, matric UNIQUE, name)\ncourses(id, code UNIQUE, title)\nenrolments(student_id, course_id, enrolled_at, PRIMARY KEY(student_id, course_id))\nCREATE INDEX ON enrolments(course_id, enrolled_at); -- class list for one course, newest first",
    "task": "Model students, courses and enrolments. Write the three questions your schema must answer fast, add one index per question, and explain what each index costs on writes.",
    "questions": [
      {
        "prompt": "An index mainly trades...",
        "options": ["Reads for writes only", "Extra storage and slower writes for faster matching reads", "Security for speed", "Tables for files"],
        "answer": 1,
        "why": "Every index must be maintained on insert and update, and it occupies storage."
      },
      {
        "prompt": "Index on (student_id, course_id) best helps which query?",
        "options": ["Filter by course_id only", "Filter by student_id, optionally with course_id", "Filter by enrolled_at only", "No query"],
        "answer": 1,
        "why": "Composite indexes are usable from the leftmost column onward."
      },
      {
        "prompt": "A many-to-many enrolment is normally modelled as...",
        "options": ["A comma list inside students", "A join table with two foreign keys", "Duplicate student rows", "A JSON blob with no keys"],
        "answer": 1,
        "why": "A join table keeps each enrolment one row with enforceable references."
      }
    ],
    "terms": ["Entity", "Foreign key", "Constraint", "B-tree index", "Composite index", "Normalisation"]
  },
  {
    "id": "system-design-4",
    "courseId": "system-design",
    "module": 4,
    "title": "Caching and CDNs: answer near, answer fast, stay honest",
    "outcome": "Use cache-aside, TTLs, invalidation and a CDN, and calculate hit ratio and origin load.",
    "minutes": 60,
    "lesson": "A cache stores copies of answers close to where they are asked, in memory or at a CDN edge near the user. Cache-aside is the common pattern: check the cache, on a miss read the database, store the result with a time to live, then return it. Caching cuts latency and database load, but copies can go stale, so every cached item needs an expiry or invalidation rule matched to how wrong it may be. Public static files suit CDNs; private data needs care.",
    "example": "1,000 requests/second, 90 percent cache hits -> 100 requests/second reach the origin.\nAverage latency if cache is 1 ms and database is 20 ms:\n0.9 x 1 + 0.1 x 20 = 2.9 ms.\nCache-Control: public, max-age=3600, stale-while-revalidate=60",
    "task": "Pick one public page, one private page and one fast-changing counter. For each, state whether to cache, where, for how long, and what happens when the data changes.",
    "questions": [
      {
        "prompt": "At 2,000 requests/second and a 95 percent hit ratio, origin load is...",
        "options": ["100 per second", "1,900 per second", "20 per second", "2,000 per second"],
        "answer": 0,
        "why": "5 percent of 2,000 is 100 misses per second."
      },
      {
        "prompt": "In cache-aside, who loads data into the cache on a miss?",
        "options": ["The database automatically", "The application, after reading the database", "The browser always", "Nobody; misses are errors"],
        "answer": 1,
        "why": "The app reads the source of truth and then populates the cache."
      },
      {
        "prompt": "A TTL is...",
        "options": ["A database table", "How long a cached copy may live before it expires", "A type of server", "A password rule"],
        "answer": 1,
        "why": "Time to live bounds how stale a cached copy can become."
      }
    ],
    "terms": ["Cache-aside", "Hit ratio", "TTL", "Invalidation", "CDN edge", "Origin"]
  },
  {
    "id": "system-design-5",
    "courseId": "system-design",
    "module": 5,
    "title": "Queues and async work: do it later, safely",
    "outcome": "Move slow work to queues with workers, retries, dead-letter queues, backpressure and at-least-once delivery.",
    "minutes": 60,
    "lesson": "A queue holds jobs until a worker is ready, so a request can finish fast while slow work such as email, image resizing or report building happens later. Queues absorb spikes and smooth load, but they add delay and failure modes. Delivery is normally at-least-once, meaning a job may run twice, so handlers must be idempotent. Retries need backoff, poison jobs need a dead-letter queue, and a growing backlog is a signal to add workers or shed load, never to ignore.",
    "example": "Producer: 500 jobs/second. One worker: 100 jobs/second.\nWorkers needed at minimum: 500 / 100 = 5. Run 7 for headroom and failures.\nBacklog 60,000 jobs, net drain 200/second -> 60,000 / 200 = 300 seconds = 5 minutes.",
    "task": "Design email sending for password resets: what goes in the job, how many workers at 300 jobs/second if one worker does 60/second, retry policy, and where failed jobs go.",
    "questions": [
      {
        "prompt": "At-least-once delivery means handlers must handle...",
        "options": ["Jobs running zero times", "The same job possibly running more than once", "Jobs running in alphabetical order", "Jobs with no payload"],
        "answer": 1,
        "why": "Redelivery after a crash can repeat a job, so effects must be safe to repeat."
      },
      {
        "prompt": "A dead-letter queue holds...",
        "options": ["Fast jobs", "Jobs that keep failing after retries, for inspection", "Deleted users", "Cached pages"],
        "answer": 1,
        "why": "Poison jobs are parked there instead of blocking the main queue forever."
      },
      {
        "prompt": "Backlog is 12,000 and net drain is 100/second. It clears in...",
        "options": ["12 seconds", "120 seconds", "1,200 seconds", "Never"],
        "answer": 1,
        "why": "12,000 divided by 100 is 120 seconds, if arrivals stay below capacity."
      }
    ],
    "terms": ["Queue", "Worker", "At-least-once", "Dead-letter queue", "Backpressure", "Backoff"]
  },
  {
    "id": "system-design-6",
    "courseId": "system-design",
    "module": 6,
    "title": "Load balancing, stateless services and scaling out",
    "outcome": "Scale horizontally with load balancers, health checks, stateless app servers and capacity headroom.",
    "minutes": 60,
    "lesson": "Scaling up means a bigger machine; scaling out means more machines. A load balancer spreads requests across healthy app servers using strategies such as round robin or least connections. Scaling out only works cleanly when app servers are stateless: session and file state live in shared stores, so any server can handle any request and a dead server loses nothing unique. Capacity planning keeps utilisation below saturation, because latency explodes as a server approaches full load.",
    "example": "One server tested at 600 requests/second. Run at 60 percent: 360 usable.\nPeak 1,800/second -> 1,800 / 360 = 5 servers. Add 1 so one can die: run 6.\nClient -> Load balancer -> [App A, App B, App C] -> shared database and cache",
    "task": "A stateless API peaks at 2,400 requests/second. Each server safely handles 400. Calculate servers needed, then add failure headroom and state where sessions and uploads live.",
    "questions": [
      {
        "prompt": "Stateless app servers help scaling because...",
        "options": ["They need no database", "Any server can handle any request, so servers are interchangeable", "They store sessions in memory forever", "They never crash"],
        "answer": 1,
        "why": "Shared state lives outside the app tier, so adding or losing servers is safe."
      },
      {
        "prompt": "Peak is 1,800/second and each server safely does 360. Minimum servers, before failure headroom, is...",
        "options": ["3", "5", "8", "18"],
        "answer": 1,
        "why": "1,800 divided by 360 is 5."
      },
      {
        "prompt": "A health check lets the load balancer...",
        "options": ["Encrypt traffic", "Stop sending requests to a broken server", "Cache pages", "Shard the database"],
        "answer": 1,
        "why": "Unhealthy servers are removed from rotation until they recover."
      }
    ],
    "terms": ["Load balancer", "Stateless", "Horizontal scaling", "Health check", "Sticky session", "Headroom"]
  },
  {
    "id": "system-design-7",
    "courseId": "system-design",
    "module": 7,
    "title": "Sharding and replication: split data, copy data",
    "outcome": "Choose shard keys, use consistent hashing, and reason about replicas, failover and quorum reads and writes.",
    "minutes": 65,
    "lesson": "Replication copies the same data to several machines for availability and read capacity. Sharding splits different data across machines for storage and write capacity. The shard key decides where each row lives, and a bad key creates a hot shard that melts while others idle. Consistent hashing limits how much data moves when nodes join or leave. Replicas lag behind the primary, so reads from replicas may be stale; quorum settings trade latency against freshness.",
    "example": "900 GB across 3 shards = 300 GB per shard before copies.\nReplication factor 3 -> total stored = 900 x 3 = 2,700 GB = 2.7 TB.\nQuorum: N=3, write W=2, read R=2. W + R = 4, which is greater than N=3.",
    "task": "Shard a messages table by conversation_id. Explain why that beats sharding by created_at, what a hot shard would look like, and what happens when one shard primary dies.",
    "questions": [
      {
        "prompt": "Sharding mainly increases...",
        "options": ["Only read speed for one row", "Total storage and write capacity by splitting data", "Password strength", "Cache hit ratio"],
        "answer": 1,
        "why": "Different rows live on different machines, so capacity adds up."
      },
      {
        "prompt": "A hot shard is...",
        "options": ["A shard in a warm room", "One shard receiving far more traffic than the others", "A deleted shard", "A backup shard"],
        "answer": 1,
        "why": "Uneven keys or one very popular key overload a single shard."
      },
      {
        "prompt": "With N=3, W=2, R=2, a read quorum and write quorum...",
        "options": ["Never overlap", "Must overlap in at least one node", "Are the same node always", "Ignore replicas"],
        "answer": 1,
        "why": "2 plus 2 is greater than 3, so the sets share at least one node."
      }
    ],
    "terms": ["Shard key", "Replication factor", "Consistent hashing", "Replica lag", "Quorum", "Failover"]
  },
  {
    "id": "system-design-8",
    "courseId": "system-design",
    "module": 8,
    "title": "Consistency, CAP and PACELC without slogans",
    "outcome": "Explain consistency levels honestly, what CAP really claims during a partition, and the PACELC latency trade-off.",
    "minutes": 65,
    "lesson": "Consistency describes what a reader may see after a write. Strong consistency, often linearizability, means reads see the latest completed write. Eventual consistency means replicas converge if writes stop, but stale reads are possible meanwhile. CAP says that during a network partition, a system must choose between consistency and availability; partitions cannot be wished away in distributed systems. PACELC adds the everyday case: even without a partition, lower latency usually means weaker consistency. Choose per feature: balances need strength, like counts do not.",
    "example": "Bank balance after a transfer: must not show money in two places. Choose strong.\nLike count on a post: a few seconds stale harms nobody. Choose eventual.\nCAP during partition: refuse some requests (consistent) or answer possibly stale (available).",
    "task": "For a wallet balance, a follower count, a seat booking and a profile photo, choose a consistency level and defend each in one sentence naming the harm of a stale read.",
    "questions": [
      {
        "prompt": "CAP forces a choice between consistency and availability mainly when...",
        "options": ["The system is idle", "A network partition splits nodes so they cannot all communicate", "A user logs in", "Data is small"],
        "answer": 1,
        "why": "Without a partition, a system can often provide both; partition is the hard case."
      },
      {
        "prompt": "Eventual consistency promises...",
        "options": ["Every read is the latest write", "Replicas converge if writes stop, with possible stale reads before that", "No data loss ever", "Instant global updates"],
        "answer": 1,
        "why": "Convergence is the promise; freshness during propagation is not."
      },
      {
        "prompt": "PACELC adds which everyday trade-off?",
        "options": ["Price versus colour", "Latency versus consistency when there is no partition", "Storage versus fonts", "Users versus admins"],
        "answer": 1,
        "why": "Waiting for distant replicas costs latency even on a healthy network."
      }
    ],
    "terms": ["Linearizability", "Eventual consistency", "Partition", "CAP", "PACELC", "Read-your-writes"]
  },
  {
    "id": "system-design-9",
    "courseId": "system-design",
    "module": 9,
    "title": "Rate limiting and idempotency: say no, retry safely",
    "outcome": "Apply token bucket and sliding window limits, return 429 correctly, and make retries safe with idempotency keys.",
    "minutes": 60,
    "lesson": "Rate limiting protects a system from abuse and overload by capping how many requests a client may make in a window. A token bucket allows short bursts up to its capacity, then refills at a steady rate. Rejected clients get 429 with Retry-After so they back off politely. Idempotency makes retries safe: the client sends a unique key per intended operation, the server records the result, and a repeated key returns the stored result instead of charging or creating twice.",
    "example": "Token bucket: capacity 100, refill 10/second.\nIdle client may burst 100 at once, then steady state is 10/second.\nFixed window flaw: limit 100/minute allows 100 at 0:59 plus 100 at 1:00,\nwhich is 200 requests in about 2 seconds.",
    "task": "Set limits for login attempts and for a public API key. State bucket size, refill, limit key (IP, user or API key), response on rejection, and how a payment retry uses an idempotency key.",
    "questions": [
      {
        "prompt": "A token bucket with capacity 50 and refill 5/second, after a full burst, allows steady traffic of...",
        "options": ["50/second", "5/second", "250/second", "Zero forever"],
        "answer": 1,
        "why": "Once the bucket empties, only the refill rate is available."
      },
      {
        "prompt": "The correct status for rate limit exceeded is...",
        "options": ["404", "429 Too Many Requests", "201", "500"],
        "answer": 1,
        "why": "429 plus Retry-After tells the client to slow down and when to retry."
      },
      {
        "prompt": "An idempotency key protects against...",
        "options": ["Slow networks only", "A retried request creating or charging twice", "Weak passwords", "Cache misses"],
        "answer": 1,
        "why": "The server recognises the repeated key and returns the first result."
      }
    ],
    "terms": ["Token bucket", "Sliding window", "429", "Retry-After", "Idempotency key", "Deduplication"]
  },
  {
    "id": "system-design-10",
    "courseId": "system-design",
    "module": 10,
    "title": "Design a URL shortener end to end",
    "outcome": "Design code generation, redirects, storage and caching for a read-heavy shortener with verified capacity numbers.",
    "minutes": 70,
    "lesson": "A URL shortener maps a short code to a long URL and redirects visitors. It is read-heavy: redirects vastly outnumber creations, so caching hot codes matters more than write speed. Codes can come from a counter encoded in base 62, from hashing with collision handling, or from a pre-generated key service. Choose 302 redirects when click analytics matter, since browsers re-ask the server; 301 is cacheable and loses later clicks. Abuse controls, expiry and custom aliases complete the design.",
    "example": "100,000,000 new links/month / 2,592,000 seconds = about 39 writes/second.\nReads at 100 to 1 = about 3,900 redirects/second.\nBase 62, 7 characters: 62^7 = 3,521,614,606,208 codes, about 3.5 trillion.\n5 years of links: 6,000,000,000 rows x 500 bytes = 3 TB before indexes and copies.",
    "task": "Design the shortener: API, code generation, database schema, cache policy, redirect status, analytics path, and what breaks first at 10 times the traffic.",
    "questions": [
      {
        "prompt": "62^6 is about...",
        "options": ["372", "56.8 billion", "3.5 trillion", "6 million"],
        "answer": 1,
        "why": "62^6 equals 56,800,235,584, about 56.8 billion."
      },
      {
        "prompt": "Why choose 302 over 301 when counting clicks?",
        "options": ["302 is faster", "Browsers re-ask the server, so each click can be counted", "301 breaks links", "302 needs no database"],
        "answer": 1,
        "why": "A permanent 301 may be cached by browsers, hiding later clicks."
      },
      {
        "prompt": "The dominant traffic in a shortener is usually...",
        "options": ["Link creation", "Redirect reads", "Deletions", "Admin logins"],
        "answer": 1,
        "why": "Links are created once and clicked many times."
      }
    ],
    "terms": ["Base 62", "Redirect", "Collision", "Key generation service", "Read-heavy", "Hot key"]
  },
  {
    "id": "system-design-11",
    "courseId": "system-design",
    "module": 11,
    "title": "Design chat and a feed: push, pull and fanout",
    "outcome": "Design messaging with WebSockets and ordering, and a feed with fanout-on-write, fanout-on-read or a hybrid.",
    "minutes": 70,
    "lesson": "Chat needs low-latency delivery, usually over persistent WebSocket connections, with messages stored durably and ordered within each conversation by a sequence number. Offline users get push notifications and catch up on reconnect. A feed must merge posts from accounts a user follows. Fanout-on-write copies each post into followers feeds at post time, making reads cheap and writes expensive for celebrities. Fanout-on-read merges at read time, reversing the cost. Real systems hybridise: normal accounts fan out on write, huge accounts are pulled on read.",
    "example": "1,000,000 daily users x 20 messages = 20,000,000/day = about 231/second average.\nPeak at 5 times = about 1,157/second. Storage: 20,000,000 x 200 bytes = 4 GB/day.\nCelebrity with 10,000,000 followers, fanout at 100,000 writes/second = 100 seconds per post.",
    "task": "Design group chat for classes and a home feed. State connection type, message ordering, offline delivery, fanout choice for small and huge accounts, and feed pagination.",
    "questions": [
      {
        "prompt": "Fanout-on-write makes which operation expensive for a celebrity post?",
        "options": ["Reading the feed", "Writing copies into millions of follower feeds", "Logging in", "Deleting the account"],
        "answer": 1,
        "why": "One post becomes millions of feed writes at post time."
      },
      {
        "prompt": "Ordering chat messages by a per-conversation sequence number beats trusting client clocks because...",
        "options": ["Clocks are always wrong by hours", "Client clocks can be skewed; the server sequence is one agreed order", "Sequence numbers encrypt messages", "Timestamps cannot be stored"],
        "answer": 1,
        "why": "A single server-assigned order avoids disagreement between devices."
      },
      {
        "prompt": "20,000,000 messages/day is an average rate of about...",
        "options": ["23/second", "231/second", "2,310/second", "20,000/second"],
        "answer": 1,
        "why": "20,000,000 divided by 86,400 is about 231 per second."
      }
    ],
    "terms": ["WebSocket", "Fanout-on-write", "Fanout-on-read", "Sequence number", "Presence", "Push notification"]
  },
  {
    "id": "system-design-12",
    "courseId": "system-design",
    "module": 12,
    "title": "Design payments, interview method and tradeoffs capstone",
    "outcome": "Design a safe payment flow with a double-entry ledger, and run a complete system design interview method.",
    "minutes": 75,
    "lesson": "Payments demand correctness over speed. Money moves through a double-entry ledger where every transaction records equal debits and credits, amounts are integers in minor units such as kobo, and balances are derived or carefully maintained with strong consistency. A payment provider handles cards so you never store card numbers. Idempotency keys, signed webhooks, a state machine for payment status, reconciliation against provider records and an audit trail make failures recoverable. The interview method wraps it all: clarify, estimate, define APIs and data, draw the high-level design, then deep-dive bottlenecks and trade-offs.",
    "example": "Charge NGN 150.00 = 15,000 kobo. Fee at 1.5 percent = 225 kobo.\nLedger: debit customer wallet 15,000; credit merchant 14,775; credit fees 225.\nDebits 15,000 = credits 14,775 + 225 = 15,000. Balanced.\nStates: created -> processing -> succeeded | failed | requires_action",
    "task": "Design checkout for a campus shop: API with idempotency key, ledger entries for a sale with fee and refund, webhook handling, reconciliation job, and a 5-minute spoken walkthrough using the interview method.",
    "questions": [
      {
        "prompt": "Why store money as integer minor units?",
        "options": ["Integers are prettier", "Floating point rounding can create or destroy small amounts", "Databases cannot store decimals", "Kobo are worth more"],
        "answer": 1,
        "why": "Binary floating point cannot represent many decimal amounts exactly."
      },
      {
        "prompt": "Double-entry bookkeeping requires that for each transaction...",
        "options": ["Debits equal credits", "Only one account changes", "Fees are zero", "Balances are cached"],
        "answer": 0,
        "why": "Equal debits and credits keep the ledger balanced and auditable."
      },
      {
        "prompt": "A provider webhook should be trusted only after...",
        "options": ["Reading it twice", "Verifying its signature and handling duplicates idempotently", "Forwarding it to users", "Caching it for a day"],
        "answer": 1,
        "why": "Signatures prove origin; duplicates are normal and must not double-apply."
      }
    ],
    "terms": ["Double-entry ledger", "Minor units", "Reconciliation", "Webhook signature", "State machine", "Trade-off"]
  }
];

export const SYSTEM_DESIGN_DEEP: Record<string, DeepLesson> = {
  "system-design-1": {
    "prerequisites": [
      "You can divide and multiply large numbers and convert between seconds, days and years.",
      "You know what a server, a database and a request are at a basic level."
    ],
    "sections": [
      {
        "heading": "Ask what, for whom, and how well",
        "explanation": "Before drawing boxes, pin down the job. Functional requirements are actions: students post notices, read notices, search by course. Non-functional requirements are qualities with numbers: reads finish fast, the service stays up during registration week, no notice is lost.",
        "code": "Functional: post notice, read notice, search by course code.\nNon-functional: p95 read latency under 300 ms at peak;\n99.9 percent monthly availability; notices durable once accepted.\nOut of scope: payments, direct messages.",
        "output": "Testable requirements, no vague fast.",
        "checkpoint": "Rewrite the requirement the app must be reliable as a number. What downtime does it allow per year?"
      },
      {
        "heading": "Traffic: average lies, peak decides",
        "explanation": "Convert daily totals to requests per second by dividing by 86,400, the seconds in a day. Then multiply by a peak factor, often 2 to 5, because users cluster in mornings, deadlines and registration week.",
        "code": "1,000,000 daily users x 20 requests = 20,000,000 requests/day.\nAverage: 20,000,000 / 86,400 = about 231 requests/second.\nPeak at 3x: about 694 requests/second.\nIf 90 percent are reads: about 625 reads/second, 69 writes/second at peak.",
        "output": "Average 231/second, peak about 694/second, mostly reads.",
        "checkpoint": "Predict: if daily users double but actions per user halve, what happens to average traffic?"
      },
      {
        "heading": "Storage and bandwidth: bytes add up quietly",
        "explanation": "Storage is records per day times bytes per record times days kept. Then add reality: indexes, copies for safety, and backups can multiply the raw figure by 2 to 4.",
        "code": "1,000,000 records/day x 1 KB = 1 GB/day.\nOne year: 365 GB raw. With 3 copies: about 1,095 GB, roughly 1.1 TB.\nBandwidth: 500 requests/second x 20 KB = 10,000 KB/second\n= 10 MB/second = 80 megabits/second.",
        "output": "365 GB/year raw, about 1.1 TB copied; 80 megabits/second.",
        "checkpoint": "A photo is 200 KB and 50,000 are uploaded daily. How many GB per day is that, before copies?"
      },
      {
        "heading": "Latency, percentiles and availability budgets",
        "explanation": "Average latency hides pain: if 95 requests take 100 ms and 5 take 5 seconds, the average looks fine while real users suffer. Percentiles fix this: p95 is the value 95 percent of requests beat.",
        "code": "99.9 percent: 0.1 percent of 8,760 hours = 8.76 hours/year down.\n99.99 percent: 0.01 percent of 525,600 minutes = 52.56 minutes/year.\nLittle's law: concurrency = rate x time in system.\n200 requests/second x 0.25 seconds each = 50 requests in flight.",
        "output": "8.76 hours versus 52.56 minutes; 50 concurrent.",
        "checkpoint": "Why is p99 latency more honest than average latency for a checkout page?"
      }
    ],
    "workedExamples": [
      {
        "title": "Estimate a campus notice board",
        "prompt": "20,000 daily users, each loads 15 pages. Peak is 4 times average. Estimate traffic.",
        "reasoning": [
          "20,000 x 15 = 300,000 requests/day.",
          "300,000 / 86,400 = about 3.5/second.",
          "Peak: 3.5 x 4 = about 14/second."
        ],
        "solution": "About 3.5 requests per second average and about 14 per second at peak.",
        "result": "The numbers say simple architecture wins here.",
        "whyItWorks": "Estimation prevents over-engineering small systems and under-engineering big ones."
      },
      {
        "title": "Storage for five years of messages",
        "prompt": "A chat app stores 20,000,000 messages a day at 200 bytes each. Estimate five years.",
        "reasoning": [
          "20,000,000 x 200 bytes = 4 GB/day.",
          "4 x 365 = about 1.46 TB/year.",
          "Five years: about 7.3 TB raw."
        ],
        "solution": "About 7.3 TB raw over five years; with three copies and indexes, plan for well over 20 TB and a partitioning strategy.",
        "result": "Storage growth, not traffic, drives this design.",
        "whyItWorks": "Multiplying honestly over time reveals which resource runs out first."
      },
      {
        "title": "Spot the mistake: designing for the average",
        "prompt": "A student sizes servers for 231 requests per second average and the site falls over every morning. Why?",
        "reasoning": [
          "Morning peak may be 3 to 5 times average.",
          "Average-sized servers saturate; latency explodes.",
          "Client retries add still more load."
        ],
        "solution": "Size for peak with headroom, or autoscale, and shed or queue excess load gracefully instead of collapsing.",
        "result": "Peak capacity, not average, keeps the service alive.",
        "whyItWorks": "Systems fail at their busiest minute, not their average minute."
      }
    ],
    "guided": [
      {
        "prompt": "Estimate a photo app: 500,000 daily users, each views 40 photos of 150 KB and uploads 2 photos daily. Give read bandwidth at average load and upload storage per year.",
        "hints": [
          "Views: 500,000 x 40, divided by 86,400.",
          "Bandwidth: views/second x 150 KB; bytes to bits.",
          "Uploads: 500,000 x 2 x 150 KB daily, x 365."
        ],
        "solution": "Views 20,000,000/day = about 231/second. Bandwidth 231 x 150 KB = about 34.7 MB/second (277 megabits/second), so use a CDN. Uploads 1,000,000 x 150 KB = 150 GB/day, about 54.75 TB/year raw.",
        "explanation": "Read bandwidth and storage growth both scream CDN plus object storage, found with three multiplications."
      }
    ],
    "misconceptions": [
      "Estimation is arithmetic on stated assumptions, rounded sensibly.",
      "99.99 percent allows only about 52.56 minutes downtime yearly.",
      "Peak traffic with headroom sizes systems, not average."
    ],
    "transfer": "Pick an app you use daily. Estimate its daily requests, peak rate and yearly storage from your own usage, then name the one number that would most change its architecture.",
    "recap": [
      "Functional as actions; non-functional as testable numbers.",
      "Daily total / 86,400, peak factor, split reads/writes.",
      "Records x size x time, plus indexes, copies.",
      "Percentiles for latency; availability as downtime budget."
    ],
    "practice": [
      {
        "prompt": "5,000,000 requests per day is what average rate?",
        "solution": "5,000,000 / 86,400 = about 58/second."
      },
      {
        "prompt": "Each response is 50 KB at 200 requests per second. Bandwidth?",
        "solution": "200 x 50 KB = 10 MB/second = 80 megabits/second."
      },
      {
        "prompt": "How much downtime does 99.95 percent allow per year?",
        "solution": "0.05 percent of 8,760 hours = 4.38 hours."
      },
      {
        "prompt": "300 requests per second, each taking 0.5 seconds. How many in flight?",
        "solution": "300 x 0.5 = 150 concurrent."
      },
      {
        "prompt": "Why separate reads from writes in an estimate?",
        "solution": "Reads cache/replicate; writes need durability, ordering."
      }
    ]
  },
  "system-design-2": {
    "prerequisites": [
      "You have called an HTTP API and seen JSON responses and status codes.",
      "Lesson 1: you can state requirements and estimate list sizes."
    ],
    "sections": [
      {
        "heading": "Resources and methods: nouns plus verbs",
        "explanation": "Model an API around resources, the things in your system: courses, enrolments, students. Paths name the resource, HTTP methods name the action: GET reads, POST creates, PUT or PATCH updates, DELETE removes.",
        "code": "GET    /v1/courses                 list courses\nGET    /v1/courses/csc101          one course\nPOST   /v1/enrolments              enrol (body: courseId)\nDELETE /v1/enrolments/enr_123      cancel enrolment\nGET    /v1/courses?level=100&limit=50",
        "output": "A small, predictable surface clients can guess correctly.",
        "checkpoint": "Design the endpoint to mark an assignment submitted. Is it a PATCH or an action endpoint, and why?"
      },
      {
        "heading": "Status codes and error bodies tell the truth",
        "explanation": "Status codes are part of the contract. Use 200 for successful reads, 201 for creation, 204 for success with no body, 400 or 422 for invalid input, 401 for unauthenticated, 403 for authenticated but not allowed, 404 for missing, 409 for conflicts such as duplicate enrolment, 429 for rate limits and 500 only for server faults.",
        "code": "POST /v1/enrolments  { \"courseId\": \"csc101\" }\n-> 409 Conflict\n{ \"error\": { \"code\": \"already_enrolled\",\n             \"message\": \"You are already enrolled in CSC 101.\" } }",
        "output": "The client can show the message and branch on the code already_enrolled.",
        "checkpoint": "A student tries to enrol in a full course. Which status and error code would you return?"
      },
      {
        "heading": "Pagination: never return the whole table",
        "explanation": "Any list can grow beyond what one response should carry. Offset pagination skips rows by counting, which gets slower deep into the list and shifts when rows are inserted, causing duplicates and gaps.",
        "code": "GET /v1/notices?limit=50\n-> { \"items\": [ ...50 notices... ], \"nextCursor\": \"n_9f31\" }\nGET /v1/notices?limit=50&cursor=n_9f31\n10,000 notices at 50 per page = 200 pages. Nobody should fetch all 200 at once.",
        "output": "Pages of 50 with a cursor; 200 pages exist but clients fetch only what they show.",
        "checkpoint": "Why can offset pagination show the same notice twice when a new notice is posted mid-scroll?"
      },
      {
        "heading": "Versioning and safe change",
        "explanation": "Clients in the wild cannot be force-upgraded, especially mobile apps. Safe changes are additive: new optional fields, new endpoints, new enum values only if clients tolerate unknown values.",
        "code": "Safe:     add \"venue\": \"Hall B\" to course responses.\nBreaking: rename \"title\" to \"name\"; change \"id\" from string to number.\nPlan: ship /v2 with the new shape, keep /v1 until traffic reaches zero.",
        "output": "Old clients keep working while new clients adopt v2.",
        "checkpoint": "Your API returns level as a number and product wants text like 100 level. Safe change or new version?"
      }
    ],
    "workedExamples": [
      {
        "title": "Design enrolment creation",
        "prompt": "Students enrol in courses; duplicates and full courses must be handled cleanly.",
        "reasoning": [
          "POST /v1/enrolments; identity from auth, not body.",
          "Check course exists, eligibility, seats remain.",
          "Unique student-plus-course constraint stops race duplicates."
        ],
        "solution": "Return 201 with the enrolment on success, 404 for unknown course, 409 already_enrolled for duplicates, 409 course_full when no seats remain.",
        "result": "Every outcome has a precise, testable response.",
        "whyItWorks": "Identity from auth plus database constraints stop both cheating and race conditions."
      },
      {
        "title": "Paginate a feed correctly",
        "prompt": "A feed sorted by newest first needs infinite scroll without repeats.",
        "reasoning": [
          "Sort by created_at, id as tiebreaker.",
          "Cursor encodes last created_at and id.",
          "Query rows strictly after cursor, limited."
        ],
        "solution": "Cursor pagination over an index on created_at and id gives stable pages even while new posts arrive at the top.",
        "result": "No duplicates, no skipped posts, fast at any depth.",
        "whyItWorks": "The cursor anchors to data position, not to a shifting row count."
      },
      {
        "title": "Spot the mistake: trusting the client",
        "prompt": "An API accepts studentId and price from the request body when creating an order. What goes wrong?",
        "reasoning": [
          "Client can send another student id.",
          "Client can send price 1.",
          "Server owns identity and pricing truth."
        ],
        "solution": "Take identity from the authenticated token, look up price server-side, and validate every field as hostile until proven otherwise.",
        "result": "Tampered requests cannot impersonate users or invent prices.",
        "whyItWorks": "Contracts define what clients may ask; servers decide what is true."
      }
    ],
    "guided": [
      {
        "prompt": "Design endpoints for a library: search books, borrow a book, return a book, list my loans. Include methods, paths, success and error statuses.",
        "hints": [
          "Books and loans are resources; borrow creates loan.",
          "Search: GET, query parameters, pagination.",
          "Unavailable book is a conflict, not server error."
        ],
        "solution": "GET /v1/books?q=algorithms&limit=20: 200 with cursor. POST /v1/loans {bookId}: 201, or 409 book_unavailable, 403 loan_limit_reached. POST /v1/loans/{id}/return: 200. GET /v1/me/loans: 200, cursor paginated.",
        "explanation": "Resources plus honest statuses make the whole flow predictable for client developers."
      }
    ],
    "misconceptions": [
      "Returning 200 with an error message inside breaks clients, caches and monitoring that rely on status codes.",
      "An API is not just URLs; fields, types, errors and pagination are all part of the contract.",
      "Versioning is not failure; refusing to version and breaking old clients is."
    ],
    "transfer": "Take an API you use and list its resources, three status codes it returns, and how it paginates. Name one change that would break your code and how you would version it.",
    "recap": [
      "Paths name resources, methods name actions, identity comes from auth.",
      "Status codes and stable error codes are part of the contract.",
      "Cursor pagination stays stable and fast while data changes.",
      "Additive changes are safe; breaking changes need a new version."
    ],
    "practice": [
      {
        "prompt": "Which status for a successful creation that returns the new resource?",
        "solution": "201 Created, usually with the created resource in the body."
      },
      {
        "prompt": "401 versus 403: what is the difference?",
        "solution": "401 means not authenticated; 403 means authenticated but not allowed."
      },
      {
        "prompt": "A list has 5,000 items, page size 25. How many pages?",
        "solution": "5,000 divided by 25 equals 200 pages."
      },
      {
        "prompt": "Why cap limit even if the client asks for 10,000?",
        "solution": "Unbounded responses exhaust memory, bandwidth and database time; caps protect everyone."
      },
      {
        "prompt": "Name two additive, backward-compatible API changes.",
        "solution": "Adding an optional response field and adding a new endpoint."
      }
    ]
  },
  "system-design-3": {
    "prerequisites": [
      "You can write basic SQL: select, insert, where, join and group by.",
      "Lesson 2: you know which API questions the data must answer."
    ],
    "sections": [
      {
        "heading": "Start from questions, then tables",
        "explanation": "List the questions first: class list for a course, timetable for a student, seats left in a course. Then model entities, the distinct things you store, each as a table with a primary key that identifies one row forever.",
        "code": "students(id, matric, name)\ncourses(id, code, title, capacity)\nenrolments(student_id, course_id, enrolled_at, grade)\nPRIMARY KEY (student_id, course_id) on enrolments:\none row per student per course, duplicates impossible.",
        "output": "Three tables answer class list, timetable and duplicate checks directly.",
        "checkpoint": "Where does a lecturer who teaches many courses, and a course with many lecturers, get modelled?"
      },
      {
        "heading": "Constraints are free correctness",
        "explanation": "Constraints make invalid data unrepresentable. Unique stops duplicate matric numbers and double enrolments. Not null stops missing names. Foreign keys stop enrolments pointing at deleted courses. Check constraints enforce ranges, such as capacity above zero or grade between 0 and 100.",
        "code": "CREATE TABLE enrolments (\n  student_id bigint REFERENCES students(id),\n  course_id  bigint REFERENCES courses(id),\n  grade int CHECK (grade BETWEEN 0 AND 100),\n  PRIMARY KEY (student_id, course_id)\n);",
        "output": "Duplicate enrolments, orphan rows and impossible grades are rejected by the database itself.",
        "checkpoint": "Two requests enrol the same student at the same instant. Which layer guarantees only one succeeds?"
      },
      {
        "heading": "Indexes: sorted shortcuts with a price",
        "explanation": "Without an index, finding rows means scanning the whole table. A B-tree index keeps keys sorted, so lookup touches about log steps: a million rows need roughly 20 comparisons instead of a million.",
        "code": "CREATE INDEX ON enrolments(course_id, enrolled_at);\n-- Serves: WHERE course_id = ? ORDER BY enrolled_at\n-- Does not serve well: WHERE enrolled_at > ?  (leftmost column missing)\nTable scan of 1,000,000 rows vs about 20 B-tree steps to find a key.",
        "output": "Class list queries jump straight to the course rows in time order.",
        "checkpoint": "Predict: does an index on student then course help a query filtering only by course? Why?"
      },
      {
        "heading": "Normalise first, denormalise on evidence",
        "explanation": "Normalisation stores each fact once: a course title lives in courses, not copied into every enrolment, so renaming a course updates one row. The cost is joins at read time.",
        "code": "Normalised: enrolments holds ids only; title fetched by join.\nDenormalised: posts.like_count maintained on each like.\n1,000,000 likes counted by scan vs reading one integer column.\nRule: copy only with an update path you can state in one sentence.",
        "output": "One source of truth by default, deliberate copies where measurement demands them.",
        "checkpoint": "A feed shows author name on every post. Store the name on the post or join? Name the drift risk."
      }
    ],
    "workedExamples": [
      {
        "title": "Model orders and items",
        "prompt": "A shop needs orders, products and quantities, with prices that may change later.",
        "reasoning": [
          "Orders, products entities; order_items join with quantity.",
          "Copy unit price at purchase; history stays fixed.",
          "Derive total from items, or store consistently."
        ],
        "solution": "orders(id, customer_id, status, created_at), products(id, name, price), order_items(order_id, product_id, quantity, unit_price) with a composite primary key.",
        "result": "Past receipts stay correct even after price changes.",
        "whyItWorks": "The model stores facts as they were when they happened."
      },
      {
        "title": "Kill the N+1 query",
        "prompt": "A page lists 100 courses and runs one extra query per course for its lecturer. Fix it.",
        "reasoning": [
          "Now: 1 course query plus 100 lecturer queries.",
          "Join fetches both in one query.",
          "Or one batched IN query: 2 total."
        ],
        "solution": "Join courses to lecturers, indexed on the foreign key. Query count falls from 101 to 1.",
        "result": "Page latency drops and database load collapses.",
        "whyItWorks": "The database is built for set operations; loops of queries waste round trips."
      },
      {
        "title": "Spot the mistake: comma lists in a column",
        "prompt": "A student stores enrolled course codes as one text column: CSC101,MTH101,PHY101. What breaks?",
        "reasoning": [
          "Text search matches wrong codes unreliably.",
          "No foreign key protects codes in a string.",
          "Counting, joining, indexing per course break."
        ],
        "solution": "Use an enrolments join table with one row per enrolment and foreign keys to students and courses.",
        "result": "Every enrolment becomes queryable, countable and protected.",
        "whyItWorks": "One fact per row is what relational databases are designed to enforce."
      }
    ],
    "guided": [
      {
        "prompt": "Model a hostel system: students, rooms, beds and bookings with check-in and check-out dates. Prevent double-booking the same bed for overlapping dates as far as constraints allow.",
        "hints": [
          "Bed belongs to room; booking links student, bed, dates.",
          "Unique constraints miss overlapping ranges.",
          "Use exclusion constraint or serialised overlap check."
        ],
        "solution": "students(id, matric UNIQUE), rooms(id, block, number), beds(id, room_id), bookings(id, student_id, bed_id, check_in, check_out) with check_out after check_in, indexed on bed_id and check_in. Prevent overlaps with an exclusion constraint or serialised transaction.",
        "explanation": "Entities and keys are easy; date-range overlap is the real integrity problem and needs explicit handling."
      }
    ],
    "misconceptions": [
      "Indexes are not free speed: each one slows writes and consumes storage, so index for real queries only.",
      "Primary keys should be stable and meaningless; matric numbers and emails change or get reused.",
      "NoSQL does not remove modelling; it makes query-driven modelling even more important."
    ],
    "transfer": "Take a spreadsheet you know and turn it into tables: name entities, keys, relationships and two constraints, then write the three questions it must answer and the index for each.",
    "recap": [
      "Model from questions: entities, keys, relationships, join tables for many-to-many.",
      "Constraints enforce correctness atomically, even under races.",
      "B-tree indexes trade write cost and storage for fast filtered, sorted reads.",
      "Normalise by default; denormalise only on measured evidence with an update rule."
    ],
    "practice": [
      {
        "prompt": "Why does a composite index on a then b not help filtering by b alone?",
        "solution": "The index is sorted by a first, so b values are scattered across the whole structure."
      },
      {
        "prompt": "A page runs 1 plus 50 queries. What is this called and one fix?",
        "solution": "The N+1 problem; fix with a join or one batched IN query."
      },
      {
        "prompt": "Which constraint stops two students sharing one matric number?",
        "solution": "A unique constraint on the matric column."
      },
      {
        "prompt": "When is copying a price into order_items correct, not sloppy?",
        "solution": "When it records the historical price at purchase time, which must not change later."
      },
      {
        "prompt": "Roughly how many B-tree steps to find a key among 1,000,000 rows?",
        "solution": "About 20 comparisons, since 2 to the power 20 is about 1,048,576."
      }
    ]
  },
  "system-design-4": {
    "prerequisites": [
      "Lesson 1 estimation: hit ratios and origin load are simple percentages.",
      "You know a database read is slower than reading memory."
    ],
    "sections": [
      {
        "heading": "Cache-aside: the pattern you will actually use",
        "explanation": "In cache-aside, the application checks the cache first. A hit returns immediately. A miss reads the database, writes the value into the cache with a time to live, then returns it.",
        "code": "value = cache.get(key)\nif value is missing:\n    value = database.read(key)\n    cache.set(key, value, ttl=300 seconds)\nreturn value\nOn update: database.write(key); cache.delete(key)",
        "output": "First read loads from database, next reads hit memory for five minutes.",
        "checkpoint": "Why delete the cached copy on update instead of leaving it until expiry?"
      },
      {
        "heading": "Hit ratio maths: small misses, big relief",
        "explanation": "Hit ratio is the fraction of requests served from cache. Origin load is the miss fraction times total traffic, so moving from 90 to 95 percent hits halves database load. Average latency is the weighted mix of hit and miss times.",
        "code": "2,000 requests/second at 95 percent hits:\norigin sees 5 percent x 2,000 = 100 requests/second.\nLatency: 0.95 x 1 ms + 0.05 x 20 ms = 0.95 + 1 = 1.95 ms average.\n1,000,000 keys x 1 KB = 1 GB before overhead.",
        "output": "Origin load 100 per second, average latency about 1.95 ms, about 1 GB of cached data.",
        "checkpoint": "Traffic is 5,000 per second and the database can take 250. What hit ratio do you need?"
      },
      {
        "heading": "Staleness, TTLs and invalidation honesty",
        "explanation": "Every cached copy is a bet that data has not changed. TTLs bound the bet: a 60 second TTL means data can be at most about a minute stale.",
        "code": "Catalogue page:  TTL 3,600 seconds, stale is harmless.\nSeat count:      TTL 5 seconds plus recheck at booking time.\nWallet balance:  read from source of truth, or cache with invalidation\n                 and never decide payments from the cached copy.",
        "output": "Each item carries a staleness budget matched to the harm of being wrong.",
        "checkpoint": "A price changes during a sale. What is the worst harm of a 10 minute cached price?"
      },
      {
        "heading": "CDNs: cache at the edge, near the user",
        "explanation": "A content delivery network places cache servers, called edges, near users worldwide. Static assets such as images, CSS and JavaScript are ideal: public, identical for everyone, and versioned by filename so they can be cached for a year.",
        "code": "Static asset:  Cache-Control: public, max-age=31536000, immutable\n               (filename contains a content hash, e.g. app.9f31.css)\nPublic page:   Cache-Control: public, max-age=60, stale-while-revalidate=30\nPrivate page:  Cache-Control: private, no-store",
        "output": "Assets served from the nearest edge for a year; private pages never shared.",
        "checkpoint": "Why does a hashed filename make a one-year cache safe for JavaScript bundles?"
      }
    ],
    "workedExamples": [
      {
        "title": "Relieve a melting database",
        "prompt": "A product page gets 3,000 reads per second; the database handles 300. The page changes hourly. Design the cache.",
        "reasoning": [
          "Database may see 300 of 3,000: hits at least 90 percent.",
          "Cache product data, 60 second TTL, delete on update.",
          "At 95 percent hits, database sees 150/second."
        ],
        "solution": "Cache-aside with 60 second TTL plus invalidation on update; monitor hit ratio and alert if it drops below 92 percent.",
        "result": "Database load falls from 3,000 to about 150 reads per second.",
        "whyItWorks": "Read-heavy, slow-changing data is exactly what caches exist for."
      },
      {
        "title": "Survive a cache stampede",
        "prompt": "A hot key expires and 1,000 requests miss at once, all querying the database. Prevent it.",
        "reasoning": [
          "Thundering herd can overwhelm the database.",
          "One request rebuilds; others wait or serve stale.",
          "Jitter TTLs so keys expire at different times."
        ],
        "solution": "Use a short lock or request coalescing per key, serve stale-while-revalidate, and jitter TTLs by plus or minus 10 percent.",
        "result": "One database query rebuilds the value instead of 1,000.",
        "whyItWorks": "Coalescing turns a herd into a single controlled refresh."
      },
      {
        "title": "Spot the mistake: caching private pages publicly",
        "prompt": "A team adds public caching to account pages to speed them up. Users start seeing each other names. Why?",
        "reasoning": [
          "Shared edge stored one user account page.",
          "Next user got that stored copy.",
          "Personalised responses must never enter shared caches."
        ],
        "solution": "Mark authenticated responses private or no-store, vary cache keys correctly, and test with two different accounts before shipping cache headers.",
        "result": "Private data stays private; only public assets are shared.",
        "whyItWorks": "Cache headers are a security boundary, not just a speed knob."
      }
    ],
    "guided": [
      {
        "prompt": "Design caching for a news site: homepage, article pages, images, and a live score widget updating every 10 seconds. Give location, TTL and invalidation for each.",
        "hints": [
          "Images: static, public, CDN, hashed names.",
          "Articles: moderate TTL, purge on edit.",
          "Live scores: very short TTL or none."
        ],
        "solution": "Images: CDN, one year, hashed names. Articles: CDN 300 seconds, purge on edit. Homepage: 30 seconds, stale-while-revalidate. Live scores: 5 second edge TTL or in-memory service, never minutes.",
        "explanation": "One site, four staleness budgets, each matched to how fast data changes and the harm of being wrong."
      }
    ],
    "misconceptions": [
      "Caching does not fix a slow query forever; the miss path still runs it, so keep queries indexed too.",
      "A bigger cache is not automatically better; hit ratio on the hot working set is what counts.",
      "Cache invalidation on write does not make data strongly consistent; races and TTLs still allow brief staleness."
    ],
    "transfer": "Inspect response headers on a site you use. Find one long-lived asset, one short-lived page and one private response, and explain each header choice.",
    "recap": [
      "Cache-aside: check cache, load on miss, set TTL, delete on write.",
      "Origin load equals miss fraction times traffic; small hit gains halve load.",
      "Every cached item needs a staleness budget matched to harm.",
      "CDNs serve public assets near users; private responses stay out of shared caches."
    ],
    "practice": [
      {
        "prompt": "4,000 requests per second, 90 percent hits. Origin load?",
        "solution": "10 percent of 4,000 equals 400 requests per second."
      },
      {
        "prompt": "Cache hit 2 ms, miss 50 ms, hit ratio 80 percent. Average latency?",
        "solution": "0.8 times 2 plus 0.2 times 50 equals 1.6 plus 10, which is 11.6 ms."
      },
      {
        "prompt": "What does stale-while-revalidate allow?",
        "solution": "Serving a slightly stale copy while refreshing it in the background."
      },
      {
        "prompt": "Why jitter TTLs?",
        "solution": "So many keys do not expire simultaneously and stampede the database."
      },
      {
        "prompt": "Which header keeps a response out of shared caches?",
        "solution": "Cache-Control: private, or no-store for the strictest case."
      }
    ]
  },
  "system-design-5": {
    "prerequisites": [
      "Lesson 4: you know why slow work should not block a request.",
      "You can estimate rates and divide work among workers."
    ],
    "sections": [
      {
        "heading": "Why queues exist: decouple now from later",
        "explanation": "A queue is a durable waiting line for jobs. The producer adds a job and returns immediately; workers pull jobs at their own pace.",
        "code": "Request -> save order -> enqueue send_receipt(order_id) -> respond 201\nWorker  -> pull job -> send email -> mark done\nUser sees: order confirmed. Receipt arrives seconds later.",
        "output": "Checkout stays fast even if the email provider is slow.",
        "checkpoint": "Which jobs in a school portal belong in a queue, and which must finish inside the request?"
      },
      {
        "heading": "Throughput and backlog arithmetic",
        "explanation": "Workers needed equals arrival rate divided by per-worker rate, rounded up, plus headroom for deploys and failures. Backlog drain time equals backlog divided by net drain rate, where net drain is total worker capacity minus new arrivals.",
        "code": "Arrivals 500 jobs/second, one worker does 100/second.\nMinimum workers: 500 / 100 = 5. Run 7 for headroom.\nBacklog 60,000, capacity 700/second, arrivals 500/second:\nnet drain 200/second, clear in 60,000 / 200 = 300 seconds = 5 minutes.",
        "output": "Seven workers handle the load and clear a 60,000 backlog in about five minutes.",
        "checkpoint": "Arrivals 900 per second, workers total 800 per second. What happens to the backlog over an hour?"
      },
      {
        "heading": "At-least-once delivery and idempotent handlers",
        "explanation": "Queues typically promise at-least-once delivery: a worker may crash after doing the work but before acknowledging, so the job is delivered again. Exactly-once delivery across crashes is not a realistic promise; instead make handlers idempotent so repeats are harmless.",
        "code": "Job: send_receipt(order_id=42)\nHandler: if receipts.sent_for(42) exists, skip.\n         else send email, insert receipts row with UNIQUE(order_id).\nCrash and redelivery: second run sees the row and does nothing.",
        "output": "The customer gets one receipt even if the job runs twice.",
        "checkpoint": "A job adds 100 points to a balance. How do you make redelivery harmless?"
      },
      {
        "heading": "Retries, dead letters, ordering and backpressure",
        "explanation": "Transient failures deserve retries with exponential backoff and jitter, so a struggling dependency is not hammered. Jobs that keep failing move to a dead-letter queue for human inspection instead of blocking the line.",
        "code": "Retry delays: 1s, 2s, 4s, 8s, 16s (plus random jitter), max 5 tries.\nThen: move job to dead-letter queue, alert, inspect payload.\nOrdering key: conversation_id, so one chat stays ordered,\ndifferent chats process in parallel.",
        "output": "Failures retry politely, poison jobs are parked, and per-chat order holds.",
        "checkpoint": "Why is retrying instantly, with no backoff, dangerous during a provider outage?"
      }
    ],
    "workedExamples": [
      {
        "title": "Size an email worker pool",
        "prompt": "Password reset emails arrive at 300 per second at peak; one worker sends 60 per second.",
        "reasoning": [
          "Minimum: 300 / 60 = 5 workers.",
          "Run 7 for failures and provider slowness.",
          "Separate reset mail from marketing queues."
        ],
        "solution": "Seven workers on a priority queue for transactional mail; marketing uses its own queue and pool.",
        "result": "Resets flow at peak with spare capacity.",
        "whyItWorks": "Capacity maths plus priority isolation protects the urgent path."
      },
      {
        "title": "Use the transactional outbox",
        "prompt": "Saving an order and enqueueing its receipt must not half-happen. How?",
        "reasoning": [
          "Commit without enqueue: receipt never sends.",
          "Enqueue without commit: phantom order receipt.",
          "Outbox row in same transaction as order."
        ],
        "solution": "A relay process reads the outbox and publishes to the queue, marking rows sent.",
        "result": "No lost receipts, no phantom receipts.",
        "whyItWorks": "One transaction cannot half-commit, so the intent to send is durable with the order."
      },
      {
        "title": "Spot the mistake: queue as infinite buffer",
        "prompt": "A team makes the queue unlimited so nothing is ever rejected. Backlog reaches two days of jobs. What went wrong?",
        "reasoning": [
          "Capacity below arrivals: backlog grew unbounded.",
          "Two-day-old jobs are often useless.",
          "No backpressure, no early alert."
        ],
        "solution": "Alert on oldest job age, cap queue depth, shed or reject low-priority work, and scale workers to exceed arrival rate.",
        "result": "Overload becomes visible and managed instead of silently rotting.",
        "whyItWorks": "A queue smooths spikes; it cannot create capacity that does not exist."
      }
    ],
    "guided": [
      {
        "prompt": "Design image processing for uploads: thumbnails in three sizes, virus scan, and a notification when ready. Include job payload, workers, retries and failure handling.",
        "hints": [
          "Payload: ids and object keys, not image bytes.",
          "Separate jobs per step; retry independently.",
          "Deterministic thumbnail keys make retries idempotent."
        ],
        "solution": "Store original, enqueue process_image(image_id). Workers scan, write thumbnails to deterministic keys (safe overwrite on retry), mark ready, enqueue notify. Five retries with backoff, then dead-letter and mark failed.",
        "explanation": "Small payloads, deterministic outputs and per-step retries make the pipeline safe to re-run."
      }
    ],
    "misconceptions": [
      "Queues do not make work faster overall; they move work off the request path and smooth spikes.",
      "Exactly-once processing is achieved by idempotent handlers, not by trusting delivery promises.",
      "A growing backlog is a capacity alarm, not a storage feature."
    ],
    "transfer": "Find one slow action in an app you built or use. Redesign it as a queued job: payload, handler, idempotency rule, retry policy and user-visible status.",
    "recap": [
      "Queues decouple requests from slow work and absorb spikes as backlog.",
      "Workers equal arrival rate over per-worker rate, plus headroom; watch oldest job age.",
      "At-least-once delivery demands idempotent handlers.",
      "Backoff, dead-letter queues, per-key ordering and backpressure keep queues healthy."
    ],
    "practice": [
      {
        "prompt": "Arrivals 1,200 per second, one worker 150 per second. Minimum workers?",
        "solution": "1,200 divided by 150 equals 8 workers, before headroom."
      },
      {
        "prompt": "Backlog 30,000, net drain 250 per second. Clear time?",
        "solution": "30,000 divided by 250 equals 120 seconds, two minutes."
      },
      {
        "prompt": "Why put ids in job payloads instead of whole objects?",
        "solution": "Ids stay small and workers read fresh state instead of acting on stale copies."
      },
      {
        "prompt": "What belongs in a dead-letter queue?",
        "solution": "Jobs that exhausted retries, kept for inspection and possible replay."
      },
      {
        "prompt": "How does jitter help retries?",
        "solution": "Randomised delays stop many clients retrying in the same instant."
      }
    ]
  },
  "system-design-6": {
    "prerequisites": [
      "Lesson 1: peak traffic and headroom calculations.",
      "Lesson 4 and 5: shared cache and queues sit outside app servers."
    ],
    "sections": [
      {
        "heading": "Scale up versus scale out",
        "explanation": "Scaling up buys a bigger machine: simple, but it has a ceiling and one machine is one failure. Scaling out adds machines behind a load balancer: capacity grows by adding units, and losing one unit is survivable.",
        "code": "Scale up:  1 server, 4 cores -> 1 server, 32 cores. Ceiling exists.\nScale out: 4 servers x 4 cores behind a load balancer.\nLose 1 of 4: capacity drops 25 percent, service stays up.",
        "output": "Capacity growth and failure tolerance, less simplicity.",
        "checkpoint": "Your app gets 14 requests per second at peak. Cluster or single server? Defend with numbers."
      },
      {
        "heading": "Stateless servers are interchangeable servers",
        "explanation": "A stateless server keeps no unique data in memory or on local disk between requests. Sessions live in a shared store or signed tokens, uploads in object storage, cache in a shared cache.",
        "code": "Request -> Load balancer -> App A / App B / App C (stateless)\n                              |            |           |\n                         shared cache   database   object storage\nAny app server can serve any user, any time.",
        "output": "Disposable servers behind the balancer.",
        "checkpoint": "A server stores uploaded files on its local disk. What breaks when you add a second server?"
      },
      {
        "heading": "Load balancing strategies and health checks",
        "explanation": "Round robin cycles through servers and suits uniform requests. Least connections sends work to the least busy server and suits varied request durations. Weighted variants favour bigger machines. Health checks probe each server and remove failures from rotation, then return recovered servers gradually.",
        "code": "Round robin:       A, B, C, A, B, C ...\nLeast connections: pick server with fewest active requests.\nHealth check: GET /health every 5 seconds;\n3 failures -> out of rotation; success -> back in.",
        "output": "Even spread; dead servers removed in seconds.",
        "checkpoint": "Requests vary from 10 ms to 10 seconds. Round robin or least connections, and why?"
      },
      {
        "heading": "Capacity, utilisation and autoscaling",
        "explanation": "A server tested at 600 requests per second should not run at 600: as utilisation approaches 100 percent, queueing makes latency explode, so plan around 50 to 70 percent. Servers needed equals peak rate divided by usable per-server rate, rounded up, plus at least one spare so a failure or deploy does not overload the rest.",
        "code": "Tested 600/second, run at 60 percent: 360 usable per server.\nPeak 1,800/second: 1,800 / 360 = 5 servers minimum.\nRun 6, so losing one still leaves 5 x 360 = 1,800 capacity.\nTwo independent 99 percent servers: 1 - 0.01 x 0.01 = 99.99 percent\n(if the balancer and database do not fail).",
        "output": "Six servers: peak covered, one spare.",
        "checkpoint": "Peak is 2,400 per second and each server safely does 400. How many servers, including one spare?"
      }
    ],
    "workedExamples": [
      {
        "title": "Scale a stateless API for registration week",
        "prompt": "Peak jumps from 400 to 2,400 requests per second for one week. Each server safely handles 400.",
        "reasoning": [
          "Normal: 400/400 = 1, plus spare = 2.",
          "Registration: 2,400/400 = 6, plus spare = 7.",
          "Stateless servers scale as identical units."
        ],
        "solution": "Scale from 2 to 7 servers for the week, watch database load as the next bottleneck, then scale back down.",
        "result": "Capacity follows the calendar instead of being bought for the worst week all year.",
        "whyItWorks": "Interchangeable servers make capacity a dial, not a rebuild."
      },
      {
        "title": "Remove sticky sessions safely",
        "prompt": "Sessions live in server memory, so users are pinned to one server and deploys log people out.",
        "reasoning": [
          "Sessions to shared store, such as Redis.",
          "Or signed tokens, verified without storage.",
          "Any server serves anyone; deploys keep sessions."
        ],
        "solution": "Externalise sessions, drop stickiness, and let the balancer use least connections across all servers.",
        "result": "Load balances evenly and server loss no longer logs users out.",
        "whyItWorks": "State in shared stores is the precondition for scaling out."
      },
      {
        "title": "Spot the mistake: scaling the app, ignoring the database",
        "prompt": "A team adds ten app servers; the site gets slower because the single database is saturated. Why?",
        "reasoning": [
          "More app servers, more concurrent database queries.",
          "Bottleneck moved; tightest stage sets capacity.",
          "Connection pools alone can exhaust database."
        ],
        "solution": "Cache hot reads, add read replicas, tune queries and indexes, and size app tier and database together.",
        "result": "Scaling the whole path, not one tier, raises real capacity.",
        "whyItWorks": "A chain scales at its weakest link, so measure every stage."
      }
    ],
    "guided": [
      {
        "prompt": "Design the serving tier for a results portal: peak 3,600 requests per second, each server safely 600, sessions must survive deploys, uploads are result PDFs.",
        "hints": [
          "Servers: peak / usable rate, plus spare.",
          "Sessions shared or signed; PDFs object storage, CDN.",
          "Health checks and draining for deploys."
        ],
        "solution": "3,600/600 = 6 servers, run 7 with a spare, stateless behind a load balancer (least connections). Sessions in shared store, PDFs in object storage via CDN, health checks, draining on deploy, brief result caching.",
        "explanation": "Capacity maths, shared state and edge caching together cover the peak."
      }
    ],
    "misconceptions": [
      "Balancer distributes capacity; it creates none.",
      "Stateless means shared state stores, not no state.",
      "Autoscaling lags; keep baseline headroom for spikes."
    ],
    "transfer": "Sketch the serving tier of an app you use: balancer, app servers, where sessions and files live, and what happens when one app server dies mid-request.",
    "recap": [
      "Scale out: stateless servers, load balancer.",
      "Sessions, files, cache in shared stores.",
      "Health checks, draining: routine failure, deploys.",
      "Peak, safe utilisation, plus one spare."
    ],
    "practice": [
      {
        "prompt": "Peak 1,200 per second, usable 300 per server, plus one spare. Fleet size?",
        "solution": "1,200 / 300 = 4, plus spare = 5."
      },
      {
        "prompt": "Why run servers at 60 percent instead of 95 percent of tested capacity?",
        "solution": "Near saturation, queueing explodes latency; spikes collapse."
      },
      {
        "prompt": "What does connection draining do during a deploy?",
        "solution": "No new requests; finish current, then shutdown."
      },
      {
        "prompt": "Two independent components each 99 percent available, both required. Combined?",
        "solution": "0.99 x 0.99 = 0.9801, about 98 percent."
      },
      {
        "prompt": "Name two places session state can live for stateless servers.",
        "solution": "Shared store (Redis/database), or signed tokens."
      }
    ]
  },
  "system-design-7": {
    "prerequisites": [
      "Lesson 3: keys, indexes and query patterns.",
      "Lesson 6: scaling out and why one database becomes the bottleneck."
    ],
    "sections": [
      {
        "heading": "Replication: copies for availability and reads",
        "explanation": "Replication keeps copies of the same data on several machines. In primary-replica setups, writes go to the primary and stream to replicas, which serve reads and stand ready to take over if the primary dies.",
        "code": "Writes -> Primary -> stream changes -> Replica 1, Replica 2\nReads  -> spread across replicas (may be slightly stale)\nPrimary dies -> promote a replica -> new primary takes writes.",
        "output": "Reads scale and one machine loss is survivable; writes still funnel through one primary.",
        "checkpoint": "Your bottleneck is write throughput, not reads. Will adding replicas fix it?"
      },
      {
        "heading": "Sharding: split data to grow storage and writes",
        "explanation": "Sharding partitions rows across machines by a shard key, so each shard holds a slice and total storage and write capacity add up. Queries that include the shard key hit one shard and stay fast.",
        "code": "Shard by user_id hash across 4 shards:\nuser 101 -> shard 1, user 202 -> shard 3 ...\n900 GB over 3 shards = 300 GB each before copies.\nReplication factor 3: total stored 900 x 3 = 2.7 TB.",
        "output": "Each shard holds a slice; three copies of everything total 2.7 TB.",
        "checkpoint": "Why is sharding a one-way door that deserves delay until numbers force it?"
      },
      {
        "heading": "Choosing a shard key without creating a hot shard",
        "explanation": "A good shard key spreads data and traffic evenly and matches query patterns. Hashing a high-cardinality id spreads well but makes range queries scatter. Time-based keys make recent data land on one hot shard while old shards idle.",
        "code": "By created_at: today shard takes all writes. Hot.\nBy user_id hash: writes spread evenly; per-user queries hit one shard.\nBy conversation_id: one chat together, ordered; giant group chat may hotspot.\nConsistent hashing: add 1 node to 4, roughly 1/5 of keys move.",
        "output": "Key choice decides balance, query speed and hotspot risk.",
        "checkpoint": "Messages sharded by conversation_id: name one query that is fast and one that scatters."
      },
      {
        "heading": "Replica lag, quorums and read freshness",
        "explanation": "Replicas apply changes asynchronously, so a replica may lag milliseconds to seconds behind. A user who writes then reads from a lagging replica may not see their own change.",
        "code": "N=3 copies, W=2, R=2: 2 + 2 = 4, greater than 3, sets overlap.\nW=1, R=1: fastest, stalest reads possible.\nW=3, R=1: slow writes, fresh reads; one node down blocks writes.",
        "output": "Quorum numbers make the freshness versus latency trade explicit.",
        "checkpoint": "With N=5, what is the smallest R that overlaps a W of 3?"
      }
    ],
    "workedExamples": [
      {
        "title": "Shard a messages table",
        "prompt": "Messages reach 7.3 TB over five years and writes overwhelm one primary. Choose a key.",
        "reasoning": [
          "History queries fetch one conversation, in order.",
          "Hash conversation_id to spread load evenly.",
          "Global search needs separate search index."
        ],
        "solution": "Shard by hashed conversation_id, replicate each shard three times, and build a search index fed by change events for cross-conversation queries.",
        "result": "History reads hit one shard; storage and writes scale by adding shards.",
        "whyItWorks": "The key matches the dominant query shape, which is the whole game."
      },
      {
        "title": "Fix read-your-own-write complaints",
        "prompt": "Users update their profile and immediately see the old name. Replicas lag about one second.",
        "reasoning": [
          "Write on primary; read hits lagging replica.",
          "Read primary briefly, or pin session there.",
          "Or quorum reads: latency for freshness."
        ],
        "solution": "After a profile write, serve that user profile reads from the primary for five seconds, then return to replicas.",
        "result": "Users always see their own change; replica reads still serve everyone else.",
        "whyItWorks": "Read-your-writes is a session guarantee you can scope narrowly and cheaply."
      },
      {
        "title": "Spot the mistake: sharding too early",
        "prompt": "A startup with 10 GB of data shards across eight databases on day one. What did they buy?",
        "reasoning": [
          "Joins, transactions, reports now cross machines.",
          "Backups, upgrades, failures multiply eightfold.",
          "One server handles 10 GB easily."
        ],
        "solution": "Start on one well-indexed database with replicas for reads, and shard only when storage or write numbers force it.",
        "result": "Simplicity now, with a known path to shard later if growth demands.",
        "whyItWorks": "Sharding solves scale problems; without those problems it only adds distributed pain."
      }
    ],
    "guided": [
      {
        "prompt": "Design storage for 50,000,000 users, each with profile data and posts. Reads dominate, writes are moderate, total data 2 TB. Propose replication and sharding.",
        "hints": [
          "Check write rate before sharding 2 TB.",
          "user_id hash matches profile, post queries.",
          "State replication factor and failover loss."
        ],
        "solution": "One primary, two read replicas, caching; 2 TB fits modern storage. Pre-plan hashed user_id sharding (8 shards, replication factor 3) for when writes or size force it. Read-your-writes from primary after profile updates.",
        "explanation": "Replicate for reads now, shard by user later only when numbers demand it."
      }
    ],
    "misconceptions": [
      "Replication and sharding solve different problems: copies for availability and reads, splits for storage and writes.",
      "More shards is not more speed for a single-key query; it still hits one shard.",
      "Quorum overlap improves freshness but does not magically guarantee linearizability."
    ],
    "transfer": "Take a table you know. Propose a shard key, name the query it makes fast, the query it makes painful, and the hotspot scenario you would monitor.",
    "recap": [
      "Replication copies data for availability and read scaling; writes stay on the primary.",
      "Sharding splits data for storage and write scaling; queries must include the key.",
      "Shard keys must spread load and match query patterns; beware hot shards.",
      "Replica lag and quorums make freshness a tunable trade against latency."
    ],
    "practice": [
      {
        "prompt": "1.2 TB across 4 shards, replication factor 3. Per-shard size and total stored?",
        "solution": "300 GB per shard before copies; total stored 1.2 times 3 equals 3.6 TB."
      },
      {
        "prompt": "N=5, W=3. Smallest R guaranteeing overlap?",
        "solution": "R must exceed 5 minus 3, so R equals 3."
      },
      {
        "prompt": "Why does sharding by date create a hot shard?",
        "solution": "All new writes land in the current date shard while old shards sit idle."
      },
      {
        "prompt": "What does consistent hashing minimise when nodes join?",
        "solution": "The fraction of keys that must move to a different node."
      },
      {
        "prompt": "Name one cost of cross-shard transactions.",
        "solution": "Coordination across machines is slow and failure-prone, so designs avoid needing them."
      }
    ]
  },
  "system-design-8": {
    "prerequisites": [
      "Lesson 7: replicas, lag and quorums.",
      "You can describe what a stale read looks like to a user."
    ],
    "sections": [
      {
        "heading": "Consistency is a menu, not a switch",
        "explanation": "Strong consistency, precisely linearizability, means every read sees the latest completed write, as if one copy existed. Eventual consistency means replicas converge when writes stop, with stale reads possible meanwhile.",
        "code": "Wallet balance:   linearizable. Money must not duplicate.\nProfile name:     read-your-writes is enough.\nLike count:       eventual. Seconds stale harms nobody.\nChat replies:     causal order within a conversation.",
        "output": "Each feature carries the weakest guarantee that still protects users.",
        "checkpoint": "A seat map shows a seat free, but booking fails as taken. Which guarantee was missing, and where must strength live?"
      },
      {
        "heading": "CAP, stated honestly",
        "explanation": "CAP concerns a network partition: nodes split into groups that cannot communicate, yet clients keep asking. The system must then choose: refuse or delay some requests to stay consistent, or answer with possibly stale data to stay available.",
        "code": "Partition: Data centre A cannot reach data centre B.\nConsistent choice: B refuses writes it cannot verify. Some users get errors.\nAvailable choice: B accepts writes locally. Data may diverge and need merging.\nNo partition: both consistency and availability are achievable.",
        "output": "The forced choice appears only while the network is split.",
        "checkpoint": "During a partition, a bank and a social feed choose differently. Explain each choice by harm."
      },
      {
        "heading": "PACELC: the everyday latency trade",
        "explanation": "PACELC extends CAP: if there is a Partition, choose Availability or Consistency; Else, choose Latency or Consistency. Waiting for far-away replicas to confirm a write costs tens or hundreds of milliseconds on a healthy network.",
        "code": "Write confirmed by 3 regions: strong, but cross-region round trips.\nWrite confirmed locally, replicated async: fast, briefly stale elsewhere.\nPACELC question: during partition, A or C? Normally, L or C?",
        "output": "Latency, not just partitions, explains most eventual consistency in practice.",
        "checkpoint": "A global game leaderboard is eventually consistent. Is that a P choice or an L choice?"
      },
      {
        "heading": "Choosing per feature, and living with divergence",
        "explanation": "Decide by harm of a stale or conflicting read. Money, inventory and bookings need strong guarantees at the moment of decision, often via a single primary, transactions or conditional writes. Social signals tolerate staleness.",
        "code": "Inventory decrement: conditional update, only if stock above 0. Strong.\nLike counter: sum of increments from each region. Merges cleanly.\nDocument edits: version vectors or CRDTs, or show conflict to the user.\nLast-write-wins: simple, and silently loses the earlier edit.",
        "output": "Strong where harm is real, eventual with a merge rule where it is not.",
        "checkpoint": "Two regions sell the last concert ticket during a partition. What must the design have chosen beforehand?"
      }
    ],
    "workedExamples": [
      {
        "title": "Consistency for a booking system",
        "prompt": "Seats must never double-sell, but seat maps are read thousands of times per second.",
        "reasoning": [
          "Seat map reads: cached, eventually consistent.",
          "Booking write: conditional update, seat still free.",
          "Race losers get clear taken response."
        ],
        "solution": "Eventual reads for browsing, strong conditional write for booking, with the database constraint as final referee.",
        "result": "Fast browsing, zero double-sold seats.",
        "whyItWorks": "Strength is spent exactly at the decision point, nowhere else."
      },
      {
        "title": "Merge counters across regions",
        "prompt": "Like counts are written in three regions and must converge without a central lock.",
        "reasoning": [
          "Store per-region increments, not shared total.",
          "Total is sum; addition merges cleanly.",
          "Seconds of lag harm nobody."
        ],
        "solution": "Eventual consistency with delta counters; display the summed total, accepting brief staleness.",
        "result": "Fast local writes everywhere, correct total after convergence.",
        "whyItWorks": "Choosing a mergeable data shape makes divergence harmless."
      },
      {
        "title": "Spot the mistake: CAP as an excuse",
        "prompt": "A team says CAP forces their single-database app to show stale balances. What is wrong?",
        "reasoning": [
          "CAP: distributed data, network partitions only.",
          "Single primary can be linearizable.",
          "Staleness here is caching choice, not theorem."
        ],
        "solution": "Read balances from the primary or use transactions; blame design choices honestly, not CAP.",
        "result": "The fix is architectural, not philosophical.",
        "whyItWorks": "Theorems constrain distributed choices; they do not excuse avoidable staleness."
      }
    ],
    "guided": [
      {
        "prompt": "Assign consistency levels to: wallet balance, follower count, username uniqueness, profile photo, exam submission receipt. Defend each by harm.",
        "hints": [
          "Uniqueness and money: strong at write time.",
          "Counts, photos tolerate seconds stale.",
          "Receipt must not vanish after viewing."
        ],
        "solution": "Wallet: linearizable. Username: strong unique constraint. Exam receipt: durable, read-your-writes minimum. Follower count: eventual. Profile photo: eventual plus read-your-writes for the owner.",
        "explanation": "Harm analysis, not habit, assigns each guarantee."
      }
    ],
    "misconceptions": [
      "CAP does not say pick any two of three in normal operation; the choice bites during partitions.",
      "Eventual consistency is not broken consistency; it is a stated guarantee with convergence.",
      "Strong consistency everywhere is not safer overall if latency and unavailability drive users to worse workarounds."
    ],
    "transfer": "Pick three features of an app you use. State the consistency each appears to offer, the evidence for your guess, and the harm if it were one level weaker.",
    "recap": [
      "Name guarantees per feature: linearizable, causal, read-your-writes or eventual.",
      "CAP forces consistency versus availability only during a network partition.",
      "PACELC adds the everyday latency versus consistency trade.",
      "Accepting divergence obliges you to design the merge rule."
    ],
    "practice": [
      {
        "prompt": "What does linearizability promise a reader?",
        "solution": "Reads see the latest completed write, as if there were a single copy."
      },
      {
        "prompt": "During a partition, an available system does what?",
        "solution": "It keeps answering requests, possibly with stale or divergent data."
      },
      {
        "prompt": "In PACELC, what does the E branch trade?",
        "solution": "Else, with no partition: latency versus consistency."
      },
      {
        "prompt": "Why is last-write-wins risky for document edits?",
        "solution": "It silently discards one edit based on timestamps, losing user work."
      },
      {
        "prompt": "Give one feature needing strong consistency and one not.",
        "solution": "Strong: account balance or seat booking. Eventual: like count or follower count."
      }
    ]
  },
  "system-design-9": {
    "prerequisites": [
      "Lesson 2: status codes, including 429 and error bodies.",
      "Lesson 5: retries happen, so repeated requests are normal."
    ],
    "sections": [
      {
        "heading": "Why limit rates: abuse, fairness and survival",
        "explanation": "Rate limiting caps how much one client can demand in a window. It blunts credential stuffing on login, scraping, runaway scripts and one noisy customer starving everyone else.",
        "code": "Login:        10 attempts per 15 minutes per account plus per IP.\nPublic API:   1,000 requests/hour per API key.\nExpensive report endpoint: 5/minute per user.\nCampus NAT warning: strict per-IP limits can block a whole hostel.",
        "output": "Limits matched to abuse risk and legitimate use, keyed by the right identity.",
        "checkpoint": "Why is per-account limiting alone not enough against credential stuffing?"
      },
      {
        "heading": "Token bucket: bursts allowed, average enforced",
        "explanation": "A token bucket holds up to a capacity of tokens and refills at a steady rate. Each request spends one token; empty bucket means reject. Capacity permits short bursts, refill rate sets the long-term average.",
        "code": "Capacity 100, refill 10/second.\nIdle client bursts 100 instantly, then steady 10/second.\nAfter a full burst, 10 seconds of silence refills 100 tokens.\nFixed window flaw: 100 at 0:59 plus 100 at 1:00 = 200 in about 2 seconds.",
        "output": "Burst of 100, sustained 10 per second, full refill in 10 seconds.",
        "checkpoint": "Capacity 20, refill 2 per second. A client sends 20 at once. How long until it can send 10 more?"
      },
      {
        "heading": "Answering 429 like a professional",
        "explanation": "Rejection is part of the contract: return 429 with Retry-After seconds, and rate limit headers showing limit, remaining and reset time. Well-behaved clients back off exponentially with jitter.",
        "code": "HTTP/1.1 429 Too Many Requests\nRetry-After: 12\nX-RateLimit-Limit: 1000\nX-RateLimit-Remaining: 0\nX-RateLimit-Reset: 1735689600\n{ \"error\": { \"code\": \"rate_limited\", \"message\": \"Slow down.\" } }",
        "output": "Clients know exactly when to retry and how much budget remains.",
        "checkpoint": "Ten app servers each enforce 100 per minute locally. What is the real limit per client?"
      },
      {
        "heading": "Idempotency: make retries safe by design",
        "explanation": "Networks fail after servers act, so clients retry and duplicates arrive. For unsafe operations like payments and order creation, the client sends a unique idempotency key per intended operation.",
        "code": "POST /v1/payments\nIdempotency-Key: 7f3a9c1e-unique-per-intended-payment\nFirst call: charge card, store key plus response.\nRetry with same key: return stored response, no second charge.\nSame key, different amount: 422 idempotency_key_reuse.",
        "output": "One intended payment, one charge, however many retries.",
        "checkpoint": "Why must the key be generated per intended operation, not per HTTP attempt?"
      }
    ],
    "workedExamples": [
      {
        "title": "Protect login without locking out a campus",
        "prompt": "Credential stuffing hits login; many students share one campus IP address.",
        "reasoning": [
          "Per account: 10 failures per 15 minutes.",
          "Per IP generous (NAT); delays, CAPTCHA after failures.",
          "Alert on patterns across accounts, networks."
        ],
        "solution": "Per-account limits plus delays and challenges, with loose per-IP caps that respect shared addresses.",
        "result": "Attackers slow to a crawl; honest students on shared IP still log in.",
        "whyItWorks": "Layered limits target attack behaviour, not just volume."
      },
      {
        "title": "Make order creation retry-safe",
        "prompt": "A mobile client times out creating an order and retries; two orders appear.",
        "reasoning": [
          "One key generated when user taps order.",
          "Store key, order, response atomically, unique constraint.",
          "Retry returns original order; cart clears once."
        ],
        "solution": "Idempotency key on POST /orders, stored result returned on repeats for 24 hours.",
        "result": "One tap, one order, regardless of network retries.",
        "whyItWorks": "The server recognises intent, not just identical-looking requests."
      },
      {
        "title": "Spot the mistake: limiting by server",
        "prompt": "Each of 8 servers allows 100 requests per minute per API key. A client sends 800 per minute happily. Why?",
        "reasoning": [
          "Balancer spreads client across 8 servers.",
          "Each counter sees only its slice.",
          "Real limit: 8 x 100 = 800."
        ],
        "solution": "Keep counters in a shared store or gateway so the limit is global per key.",
        "result": "The stated limit is the enforced limit at any fleet size.",
        "whyItWorks": "Shared state is required when the rule is global."
      }
    ],
    "guided": [
      {
        "prompt": "Design limits and idempotency for a ticket booking API: search, hold seat, pay. Include keys, limits, responses and retry behaviour.",
        "hints": [
          "Search cheap, read-only: generous limit.",
          "Hold, pay scarce: tight limits, idempotency keys.",
          "429 with Retry-After; payment retries reuse key."
        ],
        "solution": "Search 300/minute per user. Hold 10/minute with idempotency key and expiry. Pay 5/minute, mandatory key, stored result on retry, 422 on key reuse with different amount. Shared limiter store; 429 with Retry-After.",
        "explanation": "Cheap reads get room; scarce, money-moving writes get tight limits and safe retries."
      }
    ],
    "misconceptions": [
      "Rate limiting is not authentication or authorisation; it complements them, never replaces them.",
      "Idempotent does not mean the request is ignored; it means repeats have the same effect as one.",
      "A 429 without Retry-After invites clients to retry immediately and worsen the overload."
    ],
    "transfer": "Find rate limit headers on an API you use. Record limit, remaining and reset behaviour, then design a client backoff that respects them.",
    "recap": [
      "Limit by the right identity, with headroom for legitimate bursts and shared IPs.",
      "Token buckets allow bursts and enforce averages; fixed windows leak at boundaries.",
      "Return 429 with Retry-After and limit headers; enforce counters globally.",
      "Idempotency keys make POST retries safe: same intent, same result, one effect."
    ],
    "practice": [
      {
        "prompt": "Bucket capacity 60, refill 1 per second, currently empty. Tokens after 45 seconds?",
        "solution": "45 tokens, since refill adds 1 per second up to capacity."
      },
      {
        "prompt": "Why can fixed windows allow double the limit briefly?",
        "solution": "A full allowance at the end of one window plus a full allowance at the start of the next lands within seconds."
      },
      {
        "prompt": "Same idempotency key, different amount. Correct response?",
        "solution": "Reject as key reuse, commonly 422, and do not process a second operation."
      },
      {
        "prompt": "Which HTTP methods are conventionally idempotent?",
        "solution": "GET, PUT and DELETE; POST is not, which is why it needs idempotency keys."
      },
      {
        "prompt": "Limiter store dies. Fail open or closed for a public read API?",
        "solution": "Usually fail open to keep serving, while alerting; sensitive endpoints may fail closed."
      }
    ]
  },
  "system-design-10": {
    "prerequisites": [
      "Lesson 1 estimation, lesson 4 caching, lesson 7 sharding basics.",
      "You know HTTP redirects: 301 permanent, 302 temporary."
    ],
    "sections": [
      {
        "heading": "Requirements and numbers first",
        "explanation": "Clarify: create short links, redirect fast, optional custom aliases, expiry, click analytics, abuse prevention. Assume 100 million new links a month and a 100 to 1 read-to-write ratio.",
        "code": "Writes: 100,000,000 / (30 x 86,400) = about 39/second.\nReads at 100:1: about 3,900/second average.\nStorage: 6,000,000,000 rows x 500 bytes = 3 TB raw,\nbefore indexes, replicas and analytics.",
        "output": "A read-heavy system: about 39 writes and 3,900 reads per second.",
        "checkpoint": "If reads are 10 to 1 instead of 100 to 1, which design choices relax?"
      },
      {
        "heading": "Generating codes: counter, hash or key service",
        "explanation": "Base 62 uses digits, lowercase and uppercase letters. Seven characters give about 3.5 trillion codes, far beyond 6 billion links. A global counter encoded in base 62 guarantees uniqueness but creates a coordination point and predictable codes.",
        "code": "62^6 = 56,800,235,584 (about 56.8 billion)\n62^7 = 3,521,614,606,208 (about 3.5 trillion)\nCounter 1,000,000 in base 62 encodes to a short unique code.\nKey service: app server reserves a block of 10,000 codes, uses locally.",
        "output": "Seven base-62 characters are plenty; uniqueness comes from counter or pre-generated keys.",
        "checkpoint": "Why might predictable sequential codes be a privacy or scraping concern?"
      },
      {
        "heading": "Storage and the redirect path",
        "explanation": "Store code as primary key, long URL, owner, creation time, expiry and status. Lookup by code is a single indexed point query, ideal for caching. Shard by code hash when one database outgrows capacity; every redirect still hits exactly one shard.",
        "code": "links(code PRIMARY KEY, long_url, owner_id, created_at, expires_at, status)\nGET /aB3x9Qz -> cache hit? 302 Location: https://example.com/page\nClick event -> queue -> analytics store (never blocks redirect).",
        "output": "One cache or point lookup per redirect, analytics off the hot path.",
        "checkpoint": "Why record clicks through a queue instead of updating a counter in the request?"
      },
      {
        "heading": "301 versus 302, caching and abuse",
        "explanation": "A 301 permanent redirect may be cached by browsers and intermediaries, reducing load but hiding later clicks and making destination changes unreliable. A 302 temporary redirect brings every click back to your server, enabling analytics, expiry and takedown, at higher traffic cost.",
        "code": "301: browser may never ask again. Fast, blind, hard to revoke.\n302: every click returns. Analytics, expiry and takedown work.\nHot code cache: TTL 60 to 300 seconds, delete on disable.\nCreation: rate limit per user and IP, scan destination URLs.",
        "output": "302 plus cached mappings balances analytics, control and load.",
        "checkpoint": "A viral link gets 50,000 clicks per second. Which layers absorb it, in order?"
      }
    ],
    "workedExamples": [
      {
        "title": "Choose code length for ten years",
        "prompt": "At 100 million links a month, how long must codes be for ten years?",
        "reasoning": [
          "Ten years: 100 million x 120 = 12 billion.",
          "Six characters: about 56.8 billion codes.",
          "Seven: about 3.5 trillion, huge headroom."
        ],
        "solution": "Use 7 characters. Six would fit the arithmetic, seven buys decades of headroom for one extra character.",
        "result": "Code space stops being a constraint for the life of the product.",
        "whyItWorks": "Each added base-62 character multiplies space by 62."
      },
      {
        "title": "Handle a viral hot link",
        "prompt": "One code receives 50,000 redirects per second; the database point query handles 5,000.",
        "reasoning": [
          "Cache mapping in memory and CDN edge.",
          "99 percent hits: database sees 500/second.",
          "Clicks queued and aggregated, never synchronous."
        ],
        "solution": "Edge and in-memory caching for the mapping, asynchronous click pipeline, rate limits only on creation, not redirects.",
        "result": "The viral link redirects fast without melting the database.",
        "whyItWorks": "One hot key is the easiest possible caching problem: a single value everyone wants."
      },
      {
        "title": "Spot the mistake: hashing without collision handling",
        "prompt": "A student takes the first 7 characters of a hash as the code and never checks collisions. What breaks?",
        "reasoning": [
          "Truncated hash prefixes can collide.",
          "Second insert overwrites or fails confusingly.",
          "At billions of links, collisions are guaranteed."
        ],
        "solution": "Check existence on insert and retry with a salt or new code, or use counter and key-service generation with uniqueness by construction.",
        "result": "Every code maps to exactly one destination, always.",
        "whyItWorks": "Uniqueness must be enforced, never assumed from hash length."
      }
    ],
    "guided": [
      {
        "prompt": "Design the API and data flow: create link with optional alias and expiry, redirect, disable link, view click stats. Include statuses and where each step reads or writes.",
        "hints": [
          "Create: 201; alias taken 409.",
          "Redirect: 302; unknown 404; expired 410.",
          "Stats from analytics store, not links table."
        ],
        "solution": "POST /v1/links: 201, 409 alias_taken, 422 invalid_url, 429 limited. GET /{code}: cache then database, 302, 404 unknown, 410 expired or disabled, enqueue click. DELETE disables and invalidates cache. Stats read aggregated analytics.",
        "explanation": "Writes are rare and guarded; reads are one lookup plus an async click event."
      }
    ],
    "misconceptions": [
      "A shortener is not a database stress test; it is a caching and hot-key problem.",
      "301 is not simply faster 302; it surrenders analytics, expiry and takedown control.",
      "Hashing a URL does not guarantee a unique code; collisions must be handled explicitly."
    ],
    "transfer": "Design a shortener variant for a campus: QR codes for classroom resources. State traffic, code length, expiry policy and who may create links.",
    "recap": [
      "Estimate first: about 39 writes and 3,900 reads per second in our scenario.",
      "Seven base-62 characters give about 3.5 trillion codes; enforce uniqueness.",
      "Redirect path is one cached point lookup; analytics happen asynchronously.",
      "Choose 302 for control, cache hot codes, and defend against abusive links."
    ],
    "practice": [
      {
        "prompt": "How many codes do 5 base-62 characters give?",
        "solution": "62 to the power 5 equals 916,132,832, about 916 million."
      },
      {
        "prompt": "200 million links a month is what write rate?",
        "solution": "200,000,000 divided by 2,592,000 seconds is about 77 per second."
      },
      {
        "prompt": "Why shard links by code hash rather than creation date?",
        "solution": "Redirects look up by code, so hash sharding sends each lookup to exactly one shard and spreads load."
      },
      {
        "prompt": "Expired link requested. Which status fits best?",
        "solution": "410 Gone, signalling it existed but is no longer available."
      },
      {
        "prompt": "At 50,000 clicks per second and 99 percent cache hits, database load?",
        "solution": "1 percent of 50,000 equals 500 lookups per second."
      }
    ]
  },
  "system-design-11": {
    "prerequisites": [
      "Lesson 5 queues and lesson 7 sharding by conversation.",
      "Lesson 2 cursor pagination for feeds and history."
    ],
    "sections": [
      {
        "heading": "Chat delivery: persistent connections, durable storage",
        "explanation": "Chat feels instant because clients hold persistent WebSocket connections to gateway servers, which push messages as they arrive instead of waiting for polls. Sending flow: client sends, server validates and stores the message durably with a per-conversation sequence number, acknowledges the sender, then pushes to recipients who are online.",
        "code": "Client A -> gateway: send(conversation=42, text)\nServer: store message seq=108, ack A with seq 108.\nServer -> Client B (online): push message seq 108.\nClient B offline: push notification; on reconnect fetch seq after last seen.",
        "output": "Durable, ordered messages with instant delivery to online users.",
        "checkpoint": "Why acknowledge the sender only after storing, not after receiving?"
      },
      {
        "heading": "Ordering, receipts and presence without lies",
        "explanation": "Order messages by server-assigned sequence within each conversation; client clocks skew and cannot be trusted. Delivery receipts mean the device received the message; read receipts mean the user viewed it, and both are state updates that can lag.",
        "code": "States per message: sent (stored) -> delivered (device ack) -> read.\nPresence: heartbeat every 30 seconds; missing 2 beats means likely offline.\nHistory fetch: GET messages?conversation=42&after_seq=100&limit=50",
        "output": "Ordered history, truthful receipts and presence that admits approximation.",
        "checkpoint": "Two messages sent in the same millisecond from two phones: what decides their order?"
      },
      {
        "heading": "Feed fanout: pay on write or pay on read",
        "explanation": "A feed merges posts from everyone you follow. Fanout-on-write copies each post into every follower feed at post time: reads are one fast list fetch, writes explode for popular accounts.",
        "code": "Normal user, 500 followers: fanout-on-write = 500 feed inserts per post.\nCelebrity, 10,000,000 followers: 10,000,000 inserts per post.\nAt 100,000 inserts/second, one celebrity post takes 100 seconds to fan out.\nHybrid: celebrity posts merged at read time instead.",
        "output": "Write fanout for normal accounts, read merge for celebrities.",
        "checkpoint": "A user follows 5,000 accounts. Which fanout model hurts, and where?"
      },
      {
        "heading": "Scale numbers for chat and feed together",
        "explanation": "Assume 1 million daily users sending 20 messages each: 20 million messages a day, about 231 per second average and about 1,157 per second at a 5 times peak. At 200 bytes a message that is 4 GB a day and about 1.46 TB a year before indexes and copies, so shard by conversation and tier old media to object storage.",
        "code": "Messages: 20,000,000/day = about 231/second, peak about 1,157/second.\nStorage: 20,000,000 x 200 bytes = 4 GB/day, about 1.46 TB/year raw.\nFeed: cursor pagination, cache first page 30 to 60 seconds per user.",
        "output": "Modest message rates, serious storage growth, read-heavy feeds.",
        "checkpoint": "Which grows faster in this design: message storage or feed read traffic? What proves it?"
      }
    ],
    "workedExamples": [
      {
        "title": "Deliver to a group of 500",
        "prompt": "A class group has 500 members; a message must reach online members fast and offline members eventually.",
        "reasoning": [
          "Store once, with next conversation sequence.",
          "Push only to connected members gateways.",
          "Offline: sync by sequence; push notification nudges."
        ],
        "solution": "One stored message, fanout only over live connections, sequence-based catch-up for everyone else.",
        "result": "Fast group delivery without 500 stored copies of the message.",
        "whyItWorks": "Storage is shared; only delivery fans out, and only to online devices."
      },
      {
        "title": "Build a home feed with hybrid fanout",
        "prompt": "Users follow a mix of friends and celebrities; feed must load in under 300 ms.",
        "reasoning": [
          "Friend posts pre-written into feed lists.",
          "Celebrity posts fetched, merged at read.",
          "Cursor pagination; short first-page cache."
        ],
        "solution": "Hybrid fanout with a celebrity threshold, merged and ranked lightly, paginated by cursor.",
        "result": "Fast reads, no celebrity write storms.",
        "whyItWorks": "Each account type pays the cost model that suits its follower count."
      },
      {
        "title": "Spot the mistake: polling every second",
        "prompt": "A chat app polls the server every second per user for new messages. 1 million users are online. What breaks?",
        "reasoning": [
          "Polling: 1,000,000 requests/second, mostly empty.",
          "Servers, bandwidth, batteries burn on nothing.",
          "Latency still up to one second."
        ],
        "solution": "Use persistent WebSocket connections with server push, plus reconnect sync by sequence number.",
        "result": "Instant delivery with traffic only when messages actually exist.",
        "whyItWorks": "Push inverts the flow: the server speaks when there is news."
      }
    ],
    "guided": [
      {
        "prompt": "Design chat for university classes: direct messages, class groups up to 1,000, file sharing, offline sync and moderation reports.",
        "hints": [
          "Shard by conversation; files object storage.",
          "Sequence numbers: ordering and catch-up.",
          "Reports reference message ids for moderators."
        ],
        "solution": "WebSocket gateways; message service checks membership, stores messages sharded by conversation with sequence numbers, acks sender, pushes to online members, push-notifies offline. Files in object storage, key in message. Sync missed ranges by sequence. Reports store message id for moderators.",
        "explanation": "Durable ordered storage plus push delivery covers groups, files and offline use."
      }
    ],
    "misconceptions": [
      "WebSockets do not replace storage; connections deliver, databases remember.",
      "Fanout-on-write is not always wrong; it is wrong for accounts whose follower count makes writes explode.",
      "Presence is an estimate from heartbeats, never a certain fact about a human."
    ],
    "transfer": "Open a chat app and list evidence of sequence ordering, receipts, presence approximation and offline sync. Then state which fanout model its feed likely uses and why.",
    "recap": [
      "Store first with per-conversation sequence, then push over WebSockets.",
      "Receipts and presence are honest approximations, not certainties.",
      "Fanout-on-write suits normal accounts; celebrities need read-time merge.",
      "Message rates are modest; storage growth and feed reads drive the design."
    ],
    "practice": [
      {
        "prompt": "2,000,000 users send 30 messages daily. Average messages per second?",
        "solution": "60,000,000 divided by 86,400 is about 694 per second."
      },
      {
        "prompt": "Celebrity with 5,000,000 followers, fanout at 50,000 writes per second. Time per post?",
        "solution": "5,000,000 divided by 50,000 equals 100 seconds."
      },
      {
        "prompt": "Why shard messages by conversation id?",
        "solution": "History queries fetch one conversation in order, so its messages should live together."
      },
      {
        "prompt": "Delivered versus read receipt: difference?",
        "solution": "Delivered means the device received it; read means the user viewed it."
      },
      {
        "prompt": "How does a reconnecting client catch up exactly?",
        "solution": "It requests messages after the last sequence number it saw, per conversation."
      }
    ]
  },
  "system-design-12": {
    "prerequisites": [
      "Lesson 8 consistency and lesson 9 idempotency are essential here.",
      "Lesson 1 estimation and lesson 5 queues for webhooks and reconciliation."
    ],
    "sections": [
      {
        "heading": "Payments: correctness beats speed, every time",
        "explanation": "A payment system must never create or destroy money, charge twice, or lose track of a charge. Use a payment provider for cards so card numbers never touch your servers, keeping PCI scope small. Your system owns orders, payment state and the ledger.",
        "code": "NGN 150.00 = 15,000 kobo (integer, never 150.00 float).\nCard data: provider-hosted fields or redirect; you store only a token.\nPayment states: created -> processing -> succeeded | failed | requires_action\nRefunds and disputes are new records, never edits to history.",
        "output": "Exact amounts, minimal card risk, and a complete audit trail.",
        "checkpoint": "Why is storing 0.1 plus 0.2 style float money a bug waiting for scale?"
      },
      {
        "heading": "Double-entry ledger: money is never created or lost",
        "explanation": "A ledger records movements between accounts. Every transaction has debits and credits that sum equally, so the books always balance and any imbalance is a detectable bug. Balances are derived from entries or maintained with the entries in one transaction.",
        "code": "Sale NGN 150.00, fee 1.5 percent = 225 kobo.\nDebit  customer wallet        15,000\nCredit merchant payable       14,775\nCredit platform fees             225\nDebits 15,000 = credits 14,775 + 225 = 15,000. Balanced.",
        "output": "Every kobo is accounted for: merchant, platform fee, total.",
        "checkpoint": "Write the ledger entries for a full refund of that sale, fee returned."
      },
      {
        "heading": "Idempotency, webhooks and reconciliation: trust, then verify",
        "explanation": "Payment creation requires an idempotency key so retries cannot double-charge. The provider reports final outcomes by webhook: verify the signature, store the raw event, process idempotently because webhooks repeat and arrive out of order, and never trust a browser redirect as proof of payment.",
        "code": "POST /v1/payments  Idempotency-Key: order-42-attempt-1\nWebhook: verify signature -> store event id (unique) -> apply state change once.\nNightly reconciliation: our succeeded total vs provider settlement;\nmismatch -> alert with payment ids, never auto-fix money silently.",
        "output": "Retries safe, webhooks verified and deduplicated, mismatches surfaced.",
        "checkpoint": "The browser says payment succeeded but no webhook arrived. What do you trust, and what do you do?"
      },
      {
        "heading": "The interview method, and trade-offs out loud",
        "explanation": "Run any design problem the same way. Clarify requirements and scope for a few minutes. Estimate traffic and storage. Define APIs and data model. Draw the high-level components and data flow. Then deep-dive the bottleneck the numbers exposed: hot keys, fanout, consistency, failure modes.",
        "code": "1 Clarify   2 Estimate   3 API and data   4 High-level design\n5 Deep dive on the bottleneck the numbers exposed\n6 Trade-offs, failure modes, what breaks at 10x, next steps\nTimebox: roughly 5, 5, 10, 10, 10, 5 minutes in a 45 minute interview.",
        "output": "A repeatable method that turns any prompt into a structured design.",
        "checkpoint": "Your design is done but the interviewer doubles traffic. Which three numbers do you revisit first?"
      }
    ],
    "workedExamples": [
      {
        "title": "Design campus shop checkout",
        "prompt": "Students pay by card or wallet; merchants receive payouts minus fees; refunds happen.",
        "reasoning": [
          "Order, then payment with idempotency key; provider collects card.",
          "Webhook confirms; ledger credits merchant, fees.",
          "Payouts batch balances; refunds reverse entries."
        ],
        "solution": "Order and payment state machines, double-entry ledger, verified idempotent webhooks, nightly reconciliation against provider settlements.",
        "result": "Money is traceable from student payment to merchant payout, fees included.",
        "whyItWorks": "Provider handles cards, ledger handles truth, reconciliation catches drift."
      },
      {
        "title": "Survive a webhook storm",
        "prompt": "The provider resends thousands of webhooks after an outage, duplicated and out of order.",
        "reasoning": [
          "Verify signature; unique event id deduplicates.",
          "Legal state transitions only; stale events cannot regress.",
          "Queue processing; monitor oldest event age."
        ],
        "solution": "Deduplicate by event id, guard transitions with the state machine, process through a queue with alerts.",
        "result": "Payments settle exactly once despite chaotic delivery.",
        "whyItWorks": "Idempotent consumers turn at-least-once delivery into exactly-once effects."
      },
      {
        "title": "Spot the mistake: balance as a lone column",
        "prompt": "A wallet stores only balance, updated by adding and subtracting. Support cannot explain a wrong balance. Why?",
        "reasoning": [
          "No history: balance origin unknowable.",
          "Double retry or lost update corrupts silently.",
          "Audits become arguments, not lookups."
        ],
        "solution": "Keep an append-only ledger of entries; derive or cache the balance from entries, with idempotency keys per operation.",
        "result": "Every balance explains itself entry by entry.",
        "whyItWorks": "History is the product in money systems; the balance is just its summary."
      }
    ],
    "guided": [
      {
        "prompt": "Run the full interview method on designing a ticket booking system in outline: requirements, estimates, API, data, high-level design, deep dive and trade-offs.",
        "hints": [
          "Events, seats, holds with expiry; resale out.",
          "Browsing reads dwarf booking writes.",
          "Deep dive: double-sold seats, flash sale."
        ],
        "solution": "Clarify scope; estimate cached seat-map reads versus strong booking writes; API for search, seat map, holds and payments with idempotency; data for events, seats, holds, orders, ledger. CDN and cache browsing, stateless tier, conditional seat updates, queues for email and expiry. Deep dive flash-sale contention; trade stale maps for strong booking.",
        "explanation": "The method surfaces the real bottleneck, seat contention, instead of decorating boxes."
      }
    ],
    "misconceptions": [
      "Browser redirect is not payment proof; verified webhooks are.",
      "Never edit ledger rows; post reversing entries.",
      "Interviews grade requirements, numbers, defended trade-offs."
    ],
    "transfer": "Pick a system from this course and present it aloud in 10 minutes using the six-step method, ending with what breaks first at ten times the traffic.",
    "recap": [
      "Money uses integer minor units, a provider for cards, and recorded state changes.",
      "Double-entry ledgers keep debits equal to credits and history intact.",
      "Idempotency keys, verified webhooks and reconciliation make payments recoverable.",
      "Clarify, estimate, API and data, high-level design, deep dive, trade-offs."
    ],
    "practice": [
      {
        "prompt": "NGN 2,500.75 in kobo?",
        "solution": "2,500 x 100 + 75 = 250,075 kobo."
      },
      {
        "prompt": "Fee 2 percent on 50,000 kobo, and merchant receives?",
        "solution": "Fee 1,000 kobo; merchant 49,000 kobo."
      },
      {
        "prompt": "Why must webhook processing be idempotent?",
        "solution": "Providers retry; same event arrives repeatedly."
      },
      {
        "prompt": "What does reconciliation compare?",
        "solution": "Your records versus provider settlement records."
      },
      {
        "prompt": "Name the six interview method steps in order.",
        "solution": "Clarify, estimate, API/data, design, deep dive, trade-offs."
      },
      {
        "prompt": "A late failed webhook arrives after succeeded. What happens?",
        "solution": "Illegal transition rejected; payment stays succeeded."
      }
    ]
  }
};
