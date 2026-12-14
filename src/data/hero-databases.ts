import type { AcademicLesson } from "./academic-lessons";
import type { DeepLesson } from "./deep-lessons";

export const DATABASES_LESSONS: AcademicLesson[] = [
  {
    "id": "databases-1", "courseId": "databases-expert", "module": 1,
    "title": "The Postgres mental model: cluster, heap, WAL and planner",
    "outcome": "Picture what Postgres actually does with your SQL, from connection to disk, so later performance and safety topics stop being magic.",
    "minutes": 55,
    "lesson": "Postgres is a server process family, not a file your app opens. A cluster holds databases; a database holds schemas; a schema holds tables. Each table is a heap, meaning rows stored in 8 kB pages with no promised order. Every change is first described in the write-ahead log (WAL), a sequential record that lets Postgres replay committed work after a crash. Updates create new row versions instead of overwriting in place, which is how readers avoid blocking writers. A planner chooses how to run each query, and an executor carries out that plan.",
    "example": "SELECT current_database(), current_schema(), version();\nCREATE TABLE notes (id bigint GENERATED ALWAYS AS IDENTITY PRIMARY KEY, body text NOT NULL);\nINSERT INTO notes (body) VALUES ('first row') RETURNING id;",
    "task": "Connect with psql, list databases with \\l, schemas with \\dn and tables with \\dt. Create the notes table, insert three rows, then run SELECT ctid, id, body FROM notes; and explain what ctid points at.",
    "questions": [
      { "prompt": "What is a heap in Postgres?", "options": ["A sorted index", "The unordered page storage holding a table's row versions", "A backup format", "The connection pool"], "answer": 1, "why": "Tables are heaps: pages of row versions with no guaranteed order." },
      { "prompt": "Why does Postgres write WAL before changing data pages?", "options": ["To make queries faster", "So committed changes can be replayed after a crash", "To compress tables", "To avoid indexes"], "answer": 1, "why": "WAL-first is the crash recovery guarantee behind durability." },
      { "prompt": "An UPDATE in Postgres normally does what to the old row version?", "options": ["Overwrites it in place immediately", "Deletes the whole page", "Leaves it until no transaction can see it and vacuum reclaims it", "Moves it to Redis"], "answer": 2, "why": "MVCC keeps old versions for concurrent readers; vacuum cleans up later." }
    ],
    "terms": ["Cluster", "Schema", "Heap", "WAL", "MVCC", "Planner"]
  },
  {
    "id": "databases-2", "courseId": "databases-expert", "module": 2,
    "title": "Schema design: keys, constraints and honest types",
    "outcome": "Design tables where the database itself rejects impossible data, using keys, foreign keys, checks and the right column types.",
    "minutes": 60,
    "lesson": "A schema is a contract about what data may exist. A primary key identifies each row. A foreign key guarantees a referenced row exists. UNIQUE, CHECK and NOT NULL rules reject duplicates, nonsense values and missing facts at write time, no matter which app or script writes. Types carry meaning too: numeric for money, timestamptz for moments in time, text for names, boolean for true facts. Application validation improves messages; constraints provide the guarantee, because the database is the last line every writer must pass.",
    "example": "CREATE TABLE enrolments (\n  student_id bigint NOT NULL REFERENCES students(id),\n  course_id bigint NOT NULL REFERENCES courses(id),\n  fee numeric(12,2) NOT NULL CHECK (fee >= 0),\n  enrolled_at timestamptz NOT NULL DEFAULT now(),\n  PRIMARY KEY (student_id, course_id)\n);",
    "task": "Design students, courses and enrolments tables. Try inserting a duplicate enrolment, a negative fee and an enrolment for a missing student. Record the exact error each constraint raises.",
    "questions": [
      { "prompt": "Why put a CHECK constraint in the database if the app already validates?", "options": ["It makes the UI prettier", "Every writer, including scripts and future apps, must pass it", "It replaces backups", "It speeds up SELECT"], "answer": 1, "why": "Constraints guard the data itself, not one code path." },
      { "prompt": "Best type for a payment amount in naira and kobo?", "options": ["float8", "text", "numeric(12,2)", "boolean"], "answer": 2, "why": "numeric is exact decimal; floating point rounds money." },
      { "prompt": "A composite primary key (student_id, course_id) prevents what?", "options": ["All duplicate students", "The same student enrolling in the same course twice", "Negative fees", "Slow joins"], "answer": 1, "why": "The pair must be unique, which is exactly the enrolment rule." }
    ],
    "terms": ["Primary key", "Foreign key", "Check constraint", "Surrogate key", "timestamptz", "Normalisation"]
  },
  {
    "id": "databases-3", "courseId": "databases-expert", "module": 3,
    "title": "Joins and aggregation without double counting",
    "outcome": "Combine tables with inner and left joins, group and filter aggregates, and spot fan-out before it corrupts a total.",
    "minutes": 60,
    "lesson": "A join matches rows across tables on a condition. INNER JOIN keeps only matches; LEFT JOIN keeps every left row and fills missing right columns with NULL. Aggregation collapses groups of rows into one summary row per group with count, sum and avg. The classic trap is fan-out: joining one order to many items and many payments multiplies rows, so a sum over the joined result counts each amount several times. Aggregate each many-side separately first, then join the summaries.",
    "example": "SELECT c.name, count(o.id) AS orders, coalesce(sum(o.total), 0) AS spent\nFROM customers c\nLEFT JOIN orders o ON o.customer_id = c.id\nGROUP BY c.id, c.name\nORDER BY spent DESC;",
    "task": "Using customers and orders, list every customer with order count and total spent, including customers with none. Then add an order_items join, watch the total inflate, and fix it by pre-aggregating items in a subquery.",
    "questions": [
      { "prompt": "LEFT JOIN customers to orders returns a customer with no orders how?", "options": ["The customer is dropped", "Once, with NULL order columns", "Once per order in the table", "With an error"], "answer": 1, "why": "Left join preserves left rows and pads missing matches with NULL." },
      { "prompt": "count(o.id) versus count(*) after a LEFT JOIN with no match?", "options": ["Both return 1", "count(o.id) returns 0, count(*) returns 1", "Both return 0", "count(*) errors"], "answer": 1, "why": "count(column) ignores NULLs; count(*) counts the padded row." },
      { "prompt": "WHERE filters rows before grouping. Which clause filters groups after aggregation?", "options": ["ORDER BY", "HAVING", "LIMIT", "DISTINCT"], "answer": 1, "why": "HAVING tests aggregate results, such as HAVING count(*) > 5." }
    ],
    "terms": ["Inner join", "Left join", "Fan-out", "GROUP BY", "HAVING", "Aggregate"]
  },
  {
    "id": "databases-4", "courseId": "databases-expert", "module": 4,
    "title": "Indexing and the B-tree: finding rows without scanning",
    "outcome": "Explain how a B-tree index locates rows, design composite, partial and covering indexes, and count their write cost.",
    "minutes": 60,
    "lesson": "An index is a separate sorted structure mapping key values to row locations. The default B-tree keeps keys sorted in a balanced tree, so Postgres can walk from the root to the matching entries in a few page reads instead of scanning the whole heap. Composite indexes sort by the first column, then the second, so column order decides which queries they serve. Indexes are not free: every insert and indexed-column update must maintain them, and they consume disk and cache. Index for real query patterns, not for every column.",
    "example": "CREATE INDEX orders_customer_created_idx\n  ON orders (customer_id, created_at DESC);\nSELECT id, total FROM orders\nWHERE customer_id = 42 ORDER BY created_at DESC LIMIT 20;",
    "task": "Create a table with 100,000 generated rows using generate_series. Time a lookup with EXPLAIN ANALYZE before and after adding an index, and compare the plan and buffers.",
    "questions": [
      { "prompt": "An index on (customer_id, created_at) best serves which query?", "options": ["WHERE created_at > now() alone, always", "WHERE customer_id = 42 ORDER BY created_at", "Any query on the table", "Only DELETE"], "answer": 1, "why": "Leftmost column first: equality on customer, then sorted dates." },
      { "prompt": "What is the main cost of adding many indexes?", "options": ["SELECT gets slower always", "Writes must maintain each index, and storage grows", "Backups stop working", "Joins become illegal"], "answer": 1, "why": "Each index is updated on insert and relevant updates." },
      { "prompt": "A partial index with WHERE status = 'pending' helps when?", "options": ["Queries only ever ask for pending rows and they are a small slice", "The table is empty", "You need uniqueness on all rows", "Sorting by name"], "answer": 0, "why": "Indexing only the hot slice keeps the index small and fast." }
    ],
    "terms": ["B-tree", "Composite index", "Partial index", "Covering index", "Selectivity", "Index-only scan"]
  },
  {
    "id": "databases-5", "courseId": "databases-expert", "module": 5,
    "title": "EXPLAIN and query plans: reading the planner's mind",
    "outcome": "Read EXPLAIN ANALYZE output, compare estimated and actual rows, and fix the node that actually costs time.",
    "minutes": 60,
    "lesson": "EXPLAIN shows the plan Postgres chose: scan types, join methods, sort steps, estimated rows and cost. Adding ANALYZE actually runs the query and reports real rows and milliseconds per node; BUFFERS adds page reads. The skill is comparing estimate against reality. A node expecting 1 row but producing 100,000 means stale statistics or a bad assumption, and every choice above it may be wrong. Cost numbers are planner units for comparison, not milliseconds. Fix the biggest actual-time node first.",
    "example": "EXPLAIN (ANALYZE, BUFFERS)\nSELECT * FROM orders WHERE customer_id = 42 AND status = 'paid';\n-- Index Scan using orders_customer_idx ... rows=18 loops=1\n-- Buffers: shared hit=24 read=3",
    "task": "Take a slow query from your own practice database. Run EXPLAIN (ANALYZE, BUFFERS), circle estimated versus actual rows on each node, run ANALYZE on the table, and explain any plan change.",
    "questions": [
      { "prompt": "EXPLAIN without ANALYZE does what?", "options": ["Runs the query twice", "Shows the planned steps and estimates without executing", "Deletes statistics", "Creates indexes"], "answer": 1, "why": "Plain EXPLAIN only plans; ANALYZE executes and measures." },
      { "prompt": "Estimated rows=1 but actual rows=90000 on a filter node suggests what?", "options": ["The disk is full", "Statistics or assumptions are badly wrong, so upper choices may be poor", "The query is optimal", "WAL is disabled"], "answer": 1, "why": "Planner decisions rest on row estimates; big misses mislead it." },
      { "prompt": "Why wrap EXPLAIN ANALYZE of an UPDATE in a transaction you roll back?", "options": ["It runs faster", "ANALYZE really executes the write, so rollback undoes it", "It avoids locks entirely", "Plans need transactions"], "answer": 1, "why": "BEGIN; EXPLAIN ANALYZE UPDATE ...; ROLLBACK; measures without keeping the change." }
    ],
    "terms": ["Query plan", "Seq scan", "Bitmap scan", "Cost estimate", "Statistics", "Buffers"]
  },
  {
    "id": "databases-6", "courseId": "databases-expert", "module": 6,
    "title": "Transactions, ACID and isolation levels",
    "outcome": "Group statements into atomic transactions and choose an isolation level knowing which anomalies each one permits.",
    "minutes": 60,
    "lesson": "A transaction bundles statements so they all commit or all roll back: atomicity. Consistency means constraints hold at commit. Isolation controls what concurrent transactions see of each other. Durability means committed work survives a crash, via WAL. Postgres defaults to Read Committed, where each statement sees a fresh snapshot of committed data. Repeatable Read fixes one snapshot for the whole transaction. Serializable additionally guarantees the outcome equals some one-at-a-time order, aborting conflicts you must retry.",
    "example": "BEGIN;\nUPDATE accounts SET balance = balance - 5000 WHERE id = 1;\nUPDATE accounts SET balance = balance + 5000 WHERE id = 2;\nCOMMIT; -- both updates, or neither",
    "task": "Open two psql sessions. In one, BEGIN and update a row without committing. In the other, SELECT and UPDATE the same row. Observe what blocks, what sees old data, then COMMIT and watch the second session proceed.",
    "questions": [
      { "prompt": "Atomicity means what?", "options": ["Queries run fast", "All statements in the transaction commit, or none do", "Rows are never locked", "Backups are automatic"], "answer": 1, "why": "A transfer never debits without crediting." },
      { "prompt": "Postgres default isolation level is which?", "options": ["Serializable", "Read Uncommitted", "Read Committed", "Repeatable Read"], "answer": 2, "why": "Read Committed is the default; each statement sees newly committed data." },
      { "prompt": "A serialization failure (SQLSTATE 40001) requires what from the app?", "options": ["Give up forever", "Retry the whole transaction", "Drop the table", "Disable WAL"], "answer": 1, "why": "Serializable aborts a conflict; retrying usually succeeds." }
    ],
    "terms": ["ACID", "Read Committed", "Repeatable Read", "Serializable", "Snapshot", "Write skew"]
  },
  {
    "id": "databases-7", "courseId": "databases-expert", "module": 7,
    "title": "Locking and concurrency: queues, deadlocks and lost updates",
    "outcome": "Use row locks, SKIP LOCKED job queues and optimistic version checks deliberately, and diagnose deadlocks and lock waits.",
    "minutes": 60,
    "lesson": "When two transactions update the same row, Postgres locks that row so one waits. SELECT ... FOR UPDATE takes the lock early, before you decide based on the row, which prevents lost updates in read-then-write flows. FOR UPDATE SKIP LOCKED lets many workers claim different queue rows without queueing behind each other. Deadlocks happen when transactions grab locks in opposite orders; Postgres detects the cycle and aborts one. Consistent lock ordering and short transactions prevent most of it.",
    "example": "BEGIN;\nSELECT id, payload FROM jobs\nWHERE status = 'pending'\nORDER BY created_at\nFOR UPDATE SKIP LOCKED\nLIMIT 1;\nUPDATE jobs SET status = 'running' WHERE id = $1;\nCOMMIT;",
    "task": "Build a jobs table with 20 pending rows. Run the claim query in two sessions at once and prove they receive different jobs. Then deliberately deadlock two sessions by updating two rows in opposite orders.",
    "questions": [
      { "prompt": "SKIP LOCKED is mainly for what?", "options": ["Faster backups", "Workers claiming queue rows without waiting on locked ones", "Skipping constraints", "Ignoring deadlocks"], "answer": 1, "why": "Each worker takes the next unlocked job instead of blocking." },
      { "prompt": "A deadlock ends how in Postgres?", "options": ["Both transactions hang forever", "One transaction is aborted with an error and should retry", "The table is dropped", "WAL replays both"], "answer": 1, "why": "The deadlock detector aborts one victim, SQLSTATE 40P01." },
      { "prompt": "An optimistic version column prevents lost updates by what?", "options": ["Locking the table", "Updating only WHERE version = the version you read, then incrementing", "Disabling concurrency", "Caching in Redis"], "answer": 1, "why": "If someone else saved first, your update matches zero rows." }
    ],
    "terms": ["Row lock", "FOR UPDATE", "SKIP LOCKED", "Deadlock", "Advisory lock", "Optimistic locking"]
  },
  {
    "id": "databases-8", "courseId": "databases-expert", "module": 8,
    "title": "Migrations with expand and contract: change without downtime",
    "outcome": "Evolve a live schema in safe steps that old and new app versions both survive, avoiding long locks.",
    "minutes": 60,
    "lesson": "Deploys are rolling: for a while, old and new code run against one database. Expand and contract respects that. First expand: add the new column or table in a backward compatible way, such as nullable with no rewrite. Deploy code that writes both shapes, backfill old rows in small batches, then add constraints using NOT VALID plus a later VALIDATE so scanning does not block writes. Finally contract: once nothing reads the old shape, drop it. Renaming a column in one step breaks every old instance instantly.",
    "example": "ALTER TABLE users ADD COLUMN email_normalised text;\n-- backfill in batches, deploy dual-writing code, then:\nALTER TABLE users ADD CONSTRAINT users_email_norm_present\n  CHECK (email_normalised IS NOT NULL) NOT VALID;\nALTER TABLE users VALIDATE CONSTRAINT users_email_norm_present;",
    "task": "Practise splitting a full_name column into first_name and last_name on a copy table: add columns, backfill in batches of 1000 by id range, verify counts, and only then drop full_name. Note which step each app version needs.",
    "questions": [
      { "prompt": "Why add a new column as nullable first?", "options": ["Nullable columns are faster", "Old code that does not write it keeps working during rollout", "NOT NULL is deprecated", "It avoids backups"], "answer": 1, "why": "Backward compatibility lets old and new code share the schema." },
      { "prompt": "CREATE INDEX CONCURRENTLY differs from plain CREATE INDEX how?", "options": ["It skips building the index", "It avoids blocking writes for the whole build, but cannot run in a transaction block", "It only works on empty tables", "It creates two indexes"], "answer": 1, "why": "Concurrent builds trade speed for availability." },
      { "prompt": "The contract step (dropping the old column) is safe when?", "options": ["Immediately after adding the new column", "After no running code reads or writes the old shape", "Before backfilling", "During peak traffic"], "answer": 1, "why": "Dropping early breaks any instance still using it." }
    ],
    "terms": ["Expand and contract", "Backfill", "NOT VALID", "Concurrent index", "Lock timeout", "Backward compatible"]
  },
  {
    "id": "databases-9", "courseId": "databases-expert", "module": 9,
    "title": "Row level security and multi-tenant isolation",
    "outcome": "Enforce per-tenant data isolation inside Postgres with row level security policies, and test them as the app role.",
    "minutes": 60,
    "lesson": "In a multi-tenant app, many customers share tables, separated by a tenant_id column. One forgotten WHERE tenant_id filter leaks another customer's data. Row level security (RLS) moves the rule into the database: a policy states which rows a session may see or write, usually by comparing tenant_id to a session setting your app sets per request. USING controls visible rows; WITH CHECK controls written rows. Table owners and superusers bypass policies unless you FORCE row level security, so the app must connect as a restricted role.",
    "example": "ALTER TABLE invoices ENABLE ROW LEVEL SECURITY;\nALTER TABLE invoices FORCE ROW LEVEL SECURITY;\nCREATE POLICY tenant_isolation ON invoices\n  USING (tenant_id = nullif(current_setting('app.tenant_id', true), '')::bigint)\n  WITH CHECK (tenant_id = nullif(current_setting('app.tenant_id', true), '')::bigint);",
    "task": "Create invoices with two tenants, enable RLS with the policy above, set app.tenant_id for tenant 1 in a session, and prove SELECT, UPDATE and INSERT cannot touch tenant 2 rows. Repeat as the table owner with and without FORCE.",
    "questions": [
      { "prompt": "USING in a policy controls what, and WITH CHECK controls what?", "options": ["Both control SELECT", "USING: rows visible to read, update and delete. WITH CHECK: rows allowed to be written", "USING: indexes. WITH CHECK: backups", "Neither; they are comments"], "answer": 1, "why": "Reads and writes need separate halves of the rule." },
      { "prompt": "Why must the app not connect as superuser or table owner without FORCE?", "options": ["Superusers are slower", "Those roles bypass RLS policies, silently removing isolation", "Policies need a password", "Owners cannot SELECT"], "answer": 1, "why": "Bypass turns your safety net into decoration." },
      { "prompt": "current_setting('app.tenant_id') must be set how, safely?", "options": ["Once at server start for everyone", "Per transaction or session from the authenticated tenant, never from raw user input", "In the table name", "By each row"], "answer": 1, "why": "The setting is the identity the policy trusts; set it from verified auth." }
    ],
    "terms": ["Row level security", "Policy", "Tenant", "USING", "WITH CHECK", "FORCE RLS"]
  },
  {
    "id": "databases-10", "courseId": "databases-expert", "module": 10,
    "title": "Backups, point-in-time recovery and restore drills",
    "outcome": "Choose between logical and physical backups, set recovery objectives, and prove a restore actually works.",
    "minutes": 55,
    "lesson": "A backup you have never restored is a hope, not a backup. Logical backups with pg_dump export SQL or a custom archive you can restore selectively; they suit small databases and migrations. Physical backups copy the data files plus archived WAL, enabling point-in-time recovery: restore the base backup, replay WAL, and stop at the moment before the disaster, such as just before a bad DELETE. Decide your RPO, how much data loss in time you accept, and RTO, how long restore may take, then drill against those numbers.",
    "example": "pg_dump --format=custom --file=app.dump \"$DATABASE_URL\"\npg_restore --list app.dump | head\n-- PITR: restore base backup, then in postgresql.auto.conf:\n-- recovery_target_time = '2026-12-14 10:15:00+01'",
    "task": "Take a pg_dump of a practice database, drop a table, and restore just that table into a scratch database with pg_restore. Time the whole drill and write down what your RPO and RTO would be with nightly dumps only.",
    "questions": [
      { "prompt": "Point-in-time recovery needs which two ingredients?", "options": ["A dump and an index", "A physical base backup and archived WAL to replay", "Redis and a replica", "Two app servers"], "answer": 1, "why": "Base backup plus WAL replay reaches a chosen moment." },
      { "prompt": "RPO of 24 hours means what?", "options": ["Restore takes a day", "You accept losing up to a day of committed data", "Backups run hourly", "The database is 24 GB"], "answer": 1, "why": "Recovery point objective is acceptable data loss in time." },
      { "prompt": "The only proof a backup works is what?", "options": ["The cron job exits 0", "A file exists with a recent timestamp", "A timed restore into a scratch system that you then query", "The backup is large"], "answer": 2, "why": "Restore drills catch corrupt, incomplete and unusable backups." }
    ],
    "terms": ["pg_dump", "Base backup", "WAL archiving", "PITR", "RPO", "RTO"]
  },
  {
    "id": "databases-11", "courseId": "databases-expert", "module": 11,
    "title": "Connection pooling: many clients, few backends",
    "outcome": "Size pools from database capacity, choose PgBouncer modes knowing their session-feature trade-offs, and kill idle-in-transaction leaks.",
    "minutes": 55,
    "lesson": "Each Postgres connection is a backend process with its own memory, so thousands of app connections can exhaust the server long before queries do. A pooler such as PgBouncer sits in front: many clients share a small set of real connections. In transaction mode a server connection is lent per transaction, which pools best but breaks session features such as SET without LOCAL, session advisory locks and some prepared statement patterns. Pool size follows database CPU and query time, not user count: a small pool with a queue beats a huge pool thrashing.",
    "example": "SELECT state, count(*) FROM pg_stat_activity GROUP BY state;\n-- PgBouncer essentials:\n-- pool_mode = transaction\n-- default_pool_size = 20\n-- max_client_conn = 1000",
    "task": "Inspect pg_stat_activity on a practice database. Open several sessions, leave one idle in transaction with BEGIN, and find it in the view. Write down which of your app features would break under transaction pooling.",
    "questions": [
      { "prompt": "Why can 2000 direct connections hurt Postgres?", "options": ["Each is a backend process using memory and scheduling time", "Connections expire data", "Indexes stop working", "WAL grows forever"], "answer": 0, "why": "Backends are processes; too many means overhead and contention." },
      { "prompt": "Transaction pooling breaks which pattern?", "options": ["Plain SELECT in a transaction", "Session-level SET and advisory locks held across transactions", "INSERT with RETURNING", "Joins"], "answer": 1, "why": "The next transaction may land on a different server connection." },
      { "prompt": "A session stuck idle in transaction is dangerous because?", "options": ["It uses no resources", "It holds locks and blocks vacuum from reclaiming old row versions", "It speeds up writes", "It disables pooling"], "answer": 1, "why": "Its snapshot pins dead rows and its locks block others." }
    ],
    "terms": ["Backend process", "PgBouncer", "Transaction pooling", "Idle in transaction", "max_connections", "Queueing"]
  },
  {
    "id": "databases-12", "courseId": "databases-expert", "module": 12,
    "title": "Redis caching patterns and honest invalidation",
    "outcome": "Apply cache-aside with TTLs and jitter, invalidate after commit, and defend against stampedes and stale reads.",
    "minutes": 60,
    "lesson": "A cache trades freshness for speed, so decide per data type how stale is acceptable. Cache-aside is the default pattern: read Redis, on a miss read Postgres and store the result with a TTL. Writes update Postgres first and delete the cache key after commit, so the next read repopulates fresh data. Random jitter on TTLs stops thousands of keys expiring together. A stampede, many requests rebuilding one hot key at once, needs a lock or single-flight rebuild. Redis is a cache here, not the source of truth.",
    "example": "-- read path (app pseudocode over real commands)\nGET product:42            -- miss\nSELECT * FROM products WHERE id = 42;\nSET product:42 '{...}' EX 300\n-- write path\nUPDATE products SET price = 2500 WHERE id = 42; -- then COMMIT\nDEL product:42",
    "task": "Design caching for a product page, a user session and a bank balance. For each, state pattern, TTL, invalidation trigger and worst stale outcome. Justify why one of them should not be cached at all.",
    "questions": [
      { "prompt": "In cache-aside, a cache miss leads to what?", "options": ["An error to the user", "Read the database, store in cache with TTL, return", "Write to Redis only", "Flush all keys"], "answer": 1, "why": "The app, not Redis, loads and fills the cache." },
      { "prompt": "Why delete the cache key after the database commit, not before?", "options": ["Deleting is slow", "A reader between delete and commit could refill the cache with old data", "Redis requires it", "TTL resets"], "answer": 1, "why": "Order matters: commit first, then invalidate." },
      { "prompt": "TTL jitter prevents what?", "options": ["Cache misses entirely", "Many keys expiring at the same instant and stampeding the database", "Stale data", "Eviction"], "answer": 1, "why": "Randomised expiry spreads rebuild load over time." }
    ],
    "terms": ["Cache-aside", "TTL", "Invalidation", "Stampede", "Negative caching", "Eviction"]
  },
  {
    "id": "databases-13", "courseId": "databases-expert", "module": 13,
    "title": "Full-text search inside Postgres",
    "outcome": "Build ranked text search with tsvector, GIN indexes and weighted fields, and add trigram matching for typos.",
    "minutes": 60,
    "lesson": "LIKE '%term%' cannot use a normal index and knows nothing about word forms. Postgres full-text search converts text into a tsvector of normalised lexemes, so running matches run, and queries into a tsquery. A GIN index over the vector makes matching fast. Weight title matches above body matches with setweight, rank with ts_rank_cd, and parse user input safely with websearch_to_tsquery. Store the vector in a generated column so it can never drift from the text. For typo tolerance, pg_trgm similarity complements full-text search.",
    "example": "ALTER TABLE articles ADD COLUMN search_vector tsvector\n  GENERATED ALWAYS AS (\n    setweight(to_tsvector('english', title), 'A') ||\n    setweight(to_tsvector('english', body), 'B')\n  ) STORED;\nCREATE INDEX articles_search_idx ON articles USING gin (search_vector);\nSELECT title, ts_rank_cd(search_vector, q) AS rank\nFROM articles, websearch_to_tsquery('english', 'database indexing') q\nWHERE search_vector @@ q ORDER BY rank DESC;",
    "task": "Create an articles table with five rows. Add the generated search vector and GIN index, then search with websearch_to_tsquery using quoted phrases and a minus term. Compare ranking when the term is in the title versus the body.",
    "questions": [
      { "prompt": "A tsvector stores what?", "options": ["The raw text", "Normalised lexemes with positions, ready for matching", "An image", "SQL queries"], "answer": 1, "why": "Lexemes are stemmed word forms, so variants match." },
      { "prompt": "Which index type serves tsvector @@ tsquery searches?", "options": ["B-tree only", "GIN", "Hash", "BRIN only"], "answer": 1, "why": "GIN indexes each lexeme to the rows containing it." },
      { "prompt": "websearch_to_tsquery is preferred for raw user input because?", "options": ["It is slower", "It parses phrases and exclusions and does not error on odd punctuation", "It skips the index", "It translates languages"], "answer": 1, "why": "to_tsquery throws syntax errors on unescaped user text." }
    ],
    "terms": ["tsvector", "tsquery", "GIN index", "Lexeme", "Ranking", "Trigram"]
  },
  {
    "id": "databases-14", "courseId": "databases-expert", "module": 14,
    "title": "Scaling out: replication, partitioning and the capstone review",
    "outcome": "Scale reads with replicas, prune huge tables with partitioning, know when sharding is truly needed, and review a full design.",
    "minutes": 65,
    "lesson": "Scale in order. First fix queries, indexes and pooling; most slow databases are one bad plan from healthy. Read replicas copy WAL asynchronously and serve read traffic, but lag means a just-written row may be missing, so read-your-writes needs care. Partitioning splits one logical table into physical pieces by range, list or hash, letting queries prune to relevant partitions and old data drop cheaply. Sharding across servers is the last resort: it breaks cross-shard joins, transactions and uniqueness. The capstone reviews a complete design against every earlier lesson.",
    "example": "CREATE TABLE events (\n  id bigint GENERATED ALWAYS AS IDENTITY,\n  created_at timestamptz NOT NULL,\n  payload jsonb NOT NULL,\n  PRIMARY KEY (created_at, id)\n) PARTITION BY RANGE (created_at);\nCREATE TABLE events_2026_12 PARTITION OF events\n  FOR VALUES FROM ('2026-12-01') TO ('2027-01-01');",
    "task": "Capstone: design the database for a multi-tenant invoicing app expecting 50 million invoices. Produce schema with constraints, three indexes justified by queries, an RLS policy, a migration plan, backup and pooling settings, and a scaling path. Defend each choice in one sentence.",
    "questions": [
      { "prompt": "Async read replicas can return what surprising result?", "options": ["Rows from the future", "A missing row that was just committed on the primary, due to replication lag", "Duplicate primary keys", "No rows ever"], "answer": 1, "why": "Replay trails the primary; lag varies with load." },
      { "prompt": "Partition pruning helps when?", "options": ["Queries filter on the partition key, so whole partitions are skipped", "Every query scans all data", "The table is small", "Joins are removed"], "answer": 0, "why": "A created_at range filter reads only matching month partitions." },
      { "prompt": "Why is sharding the last resort?", "options": ["It is illegal in Postgres", "Cross-shard joins, transactions and uniqueness become app problems", "It needs no planning", "It removes backups"], "answer": 1, "why": "Splitting data across servers breaks database guarantees you relied on." }
    ],
    "terms": ["Read replica", "Replication lag", "Partitioning", "Partition pruning", "Sharding", "Capstone"]
  }
];

export const DATABASES_DEEP: Record<string, DeepLesson> = {
  "databases-1": {
    "prerequisites": ["You can run commands in a terminal.", "You know what a table, row and column are from basic SQL."],
    "sections": [
      {
        "heading": "Cluster, database, schema, table",
        "explanation": "A Postgres cluster is one server installation with its data directory, holding several databases. You connect to exactly one database per session. Inside it, schemas are namespaces: public is the default, and two schemas can each hold a table named users. Tables live in schemas, rows live in tables. Knowing which layer you are looking at ends most 'table does not exist' confusion.",
        "code": "SELECT current_database(), current_schema();\n\\dn\n\\dt public.*",
        "output": "Your database and schema names print, then schema and table listings from psql meta-commands.",
        "checkpoint": "Predict: you created a table but \\dt shows nothing. Which two layers could you be looking at wrongly?"
      },
      {
        "heading": "The heap and row versions",
        "explanation": "A table is a heap: 8 kB pages holding row versions in no promised order. Each version has a ctid, its physical page and offset, plus xmin and xmax stamps naming the transactions that created and deleted it. An UPDATE writes a new version and marks the old one deleted. Readers pick the version visible to their snapshot, so readers never block writers.",
        "code": "CREATE TABLE notes (id bigint GENERATED ALWAYS AS IDENTITY PRIMARY KEY, body text NOT NULL);\nINSERT INTO notes (body) VALUES ('alpha'), ('beta');\nSELECT ctid, xmin, id, body FROM notes;",
        "output": "Two rows with ctids like (0,1) and (0,2), showing page zero, offsets one and two.",
        "checkpoint": "Predict: after UPDATE notes SET body = 'ALPHA' WHERE id = 1, what happens to that row's ctid?"
      },
      {
        "heading": "WAL, buffers and durability",
        "explanation": "Before a change touches data pages, Postgres appends it to the write-ahead log and flushes at commit. Data pages sit in shared buffers, a memory cache, written later by checkpoints. After a crash, WAL replay from the last checkpoint restores committed transactions. Log first, pages later: that split makes commits fast and durable.",
        "code": "SHOW shared_buffers;\nSELECT pg_current_wal_lsn();\nINSERT INTO notes (body) VALUES ('gamma');\nSELECT pg_current_wal_lsn();",
        "output": "The WAL location advances after the insert, proving the change was logged.",
        "checkpoint": "Predict: the server loses power one second after COMMIT returns. Is your row there after restart? Why?"
      },
      {
        "heading": "Planner, executor and vacuum",
        "explanation": "Your SQL is parsed, then the planner estimates costs from table statistics and picks a plan: scans, join order, sorting. The executor runs it. Autovacuum reclaims dead row versions; ANALYZE refreshes statistics. Slow queries usually mean a bad plan from bad statistics, not a slow disk.",
        "code": "EXPLAIN SELECT * FROM notes WHERE id = 1;\nANALYZE notes;\nSELECT relname, n_dead_tup FROM pg_stat_user_tables WHERE relname = 'notes';",
        "output": "A plan naming an index scan on the primary key, then dead tuple counts for the table.",
        "checkpoint": "Predict: which background process removes the old version after your UPDATE, and when is it allowed to?"
      }
    ],
    "workedExamples": [
      {
        "title": "Find where a row physically lives",
        "prompt": "Show the page and offset of each note and prove an update moves the row version.",
        "reasoning": ["Select ctid before the update.", "Update one row.", "Select ctid again and compare."],
        "solution": "SELECT ctid, id, body FROM notes; UPDATE notes SET body = 'ALPHA' WHERE id = 1; SELECT ctid, id, body FROM notes;",
        "result": "The updated row shows a new ctid; the old version remains until vacuum.",
        "whyItWorks": "MVCC writes a fresh version instead of overwriting, so location changes."
      },
      {
        "title": "Spot the mistake: assuming row order",
        "prompt": "A student reads notes without ORDER BY and reports the first row as the oldest. What is wrong?",
        "reasoning": ["Heaps promise no order.", "Updates relocate versions, and parallel scans reorder too.", "Only ORDER BY defines result order."],
        "solution": "SELECT * FROM notes ORDER BY id; or order by a created_at timestamp column.",
        "result": "Order becomes a guarantee instead of an accident of storage.",
        "whyItWorks": "Relational tables are sets; sequence must be requested explicitly."
      },
      {
        "title": "Trace one insert end to end",
        "prompt": "Narrate what happens between INSERT and the row surviving a crash.",
        "reasoning": ["The backend checks constraints and builds the row version.", "The change is appended to WAL and flushed at commit.", "The page sits in shared buffers until a checkpoint writes it.", "After a crash, WAL replay restores it."],
        "solution": "Commit waits for WAL flush, not for the data page, which is why commits stay fast.",
        "result": "Durability comes from the log, speed from buffering pages.",
        "whyItWorks": "Sequential log writes are cheaper than random page writes."
      }
    ],
    "guided": [
      {
        "prompt": "Create a scratch table, insert 5 rows, update 2, delete 1, then inspect ctid, xmin and xmax. Explain each value you see.",
        "hints": ["xmax is 0 or empty for live rows you can see.", "Deleted rows vanish from your SELECT but versions linger until vacuum.", "Run VACUUM and check pg_stat_user_tables again."],
        "solution": "Live rows show the inserting transaction in xmin and no xmax. Updated rows have new ctids. After VACUUM, n_dead_tup drops toward zero.",
        "explanation": "You are watching MVCC bookkeeping directly instead of imagining it."
      }
    ],
    "misconceptions": [
      "Postgres is not a file your app opens; it is a server, and each connection is a backend process.",
      "UPDATE does not overwrite in place, so tables with heavy updates grow dead versions until vacuum runs.",
      "Rows have no natural order. Without ORDER BY, any order is correct by definition."
    ],
    "transfer": "Draw the path of one INSERT in an app you know: client, backend, WAL, buffers, checkpoint, disk. Mark where a crash loses nothing and where it could.",
    "recap": [
      "Cluster holds databases, databases hold schemas, schemas hold tables.",
      "Tables are heaps of row versions; MVCC lets readers and writers coexist.",
      "WAL-first logging gives durability; shared buffers give speed.",
      "The planner chooses plans from statistics; vacuum reclaims dead versions."
    ],
    "practice": [
      { "prompt": "Which psql command lists schemas?", "solution": "\\dn lists schemas; \\l lists databases and \\dt lists tables." },
      { "prompt": "What does ctid (3,7) mean?", "solution": "The row version sits on page 3 at offset 7 of the heap." },
      { "prompt": "Why does COMMIT not wait for data pages to reach disk?", "solution": "The flushed WAL record is enough to replay the change after a crash." },
      { "prompt": "What two jobs does autovacuum do?", "solution": "Reclaim dead row versions and, via autoanalyze, refresh planner statistics." },
      { "prompt": "A query returns rows in a different order after an update. Bug?", "solution": "No. Without ORDER BY the order is unspecified; heap layout changed." }
    ]
  },
  "databases-2": {
    "prerequisites": ["You can CREATE TABLE and INSERT rows.", "You understand the heap and row version model from databases-1."],
    "sections": [
      {
        "heading": "Keys: identity you can trust",
        "explanation": "Every table needs a primary key uniquely identifying each row, never NULL. Surrogate keys, generated numbers with no business meaning, survive renames; use bigint GENERATED ALWAYS AS IDENTITY. Natural keys like email change and get reused. Composite keys fit join tables, where the pair is the identity.",
        "code": "CREATE TABLE students (\n  id bigint GENERATED ALWAYS AS IDENTITY PRIMARY KEY,\n  matric text NOT NULL UNIQUE,\n  full_name text NOT NULL\n);",
        "output": "A students table where id is generated, matric cannot repeat, and names are required.",
        "checkpoint": "Predict: inserting two students with the same matric raises which error code family, unique violation or foreign key?"
      },
      {
        "heading": "Foreign keys and delete behaviour",
        "explanation": "A foreign key guarantees the referenced row exists. Choose delete behaviour deliberately: RESTRICT refuses deleting a referenced parent, CASCADE deletes children too, SET NULL orphans them. CASCADE suits owned children like order items and endangers shared records like students. NO ACTION, the default, is the safe start.",
        "code": "CREATE TABLE enrolments (\n  student_id bigint NOT NULL REFERENCES students(id) ON DELETE RESTRICT,\n  course_code text NOT NULL,\n  PRIMARY KEY (student_id, course_code)\n);",
        "output": "Enrolments that cannot reference missing students or duplicate a course per student.",
        "checkpoint": "Predict: deleting a student who has enrolments now does what, and is that what a registrar wants?"
      },
      {
        "heading": "Checks, defaults and honest types",
        "explanation": "CHECK constraints encode rules like fee >= 0. Defaults fill created_at with now(). Types carry meaning: numeric(12,2) for money because floats round, timestamptz for instants, text over varchar(n) unless a limit is real, boolean over flag integers. Honest types make bug classes unrepresentable.",
        "code": "CREATE TABLE payments (\n  id bigint GENERATED ALWAYS AS IDENTITY PRIMARY KEY,\n  amount numeric(12,2) NOT NULL CHECK (amount > 0),\n  status text NOT NULL DEFAULT 'pending'\n    CHECK (status IN ('pending','paid','failed')),\n  created_at timestamptz NOT NULL DEFAULT now()\n);",
        "output": "Payments that reject zero amounts and unknown statuses at insert time.",
        "checkpoint": "Predict: which insert fails, amount 0, status 'done', or omitting created_at? Check each."
      },
      {
        "heading": "Normalisation without dogma",
        "explanation": "Normalisation stores each fact once: a student's name lives in students, not copied into every enrolment. Split by entity, reference by key. Denormalise deliberately: copied totals are caches needing a recompute path; snapshots like price charged must be copied because history must not change.",
        "code": "SELECT e.course_code, s.full_name\nFROM enrolments e JOIN students s ON s.id = e.student_id;\n-- name stored once, read through the join",
        "output": "Course codes with current student names, with no duplicated name storage.",
        "checkpoint": "Predict: the student corrects their name spelling. How many rows change in this design versus a copied-name design?"
      }
    ],
    "workedExamples": [
      {
        "title": "Model orders and items",
        "prompt": "Design orders and order_items so totals can be audited and items die with their order.",
        "reasoning": ["Orders get a surrogate key and customer foreign key.", "Items reference orders with ON DELETE CASCADE because items are owned.", "Unit price is copied onto the item as a historical snapshot."],
        "solution": "order_items(order_id bigint REFERENCES orders(id) ON DELETE CASCADE, product_id bigint, quantity int CHECK (quantity > 0), unit_price numeric(12,2), PRIMARY KEY (order_id, product_id))",
        "result": "Deleting an order removes its items; price history survives catalogue changes.",
        "whyItWorks": "Ownership decides cascade; history decides copying."
      },
      {
        "title": "Spot the mistake: float money and text dates",
        "prompt": "A table stores price float8 and paid_at text. Name two failures waiting to happen.",
        "reasoning": ["Floats cannot represent 0.1 exactly, so sums drift by kobo.", "Text dates sort wrongly across formats and accept nonsense like 2026-13-40.", "Both pass casual testing and fail in production reports."],
        "solution": "price numeric(12,2) and paid_at timestamptz, with a migration casting existing values.",
        "result": "Exact arithmetic and real date validation, sorting and arithmetic.",
        "whyItWorks": "The type is the cheapest validation you will ever write."
      },
      {
        "title": "Add a rule the app forgot",
        "prompt": "Discounts above 100 percent reached production. Stop it permanently.",
        "reasoning": ["Find the rule: discount_percent between 0 and 100.", "Check existing rows violate it before adding the constraint.", "Add CHECK so every writer is bound."],
        "solution": "ALTER TABLE orders ADD CONSTRAINT discount_range CHECK (discount_percent BETWEEN 0 AND 100);",
        "result": "Bad inserts now fail loudly at the database, whoever sends them.",
        "whyItWorks": "Constraints guard data, not one code path."
      }
    ],
    "guided": [
      {
        "prompt": "Design a library schema: members, books, loans. Include keys, a due date rule and delete behaviour for each foreign key.",
        "hints": ["A loan references one member and one book copy.", "Due date must be after loan date: CHECK (due_at > loaned_at).", "Deleting a member with loan history should be restricted."],
        "solution": "members(id identity PK, email unique), books(id PK, isbn unique, title), loans(id PK, member_id FK RESTRICT, book_id FK RESTRICT, loaned_at timestamptz default now(), due_at timestamptz, returned_at timestamptz, CHECK (due_at > loaned_at)).",
        "explanation": "Each rule from the domain appears exactly once, in the schema."
      }
    ],
    "misconceptions": [
      "App validation is not enough: scripts, consoles and future services bypass it, constraints do not.",
      "varchar(255) is not faster or safer than text in Postgres; use text unless a limit is a real rule.",
      "ON DELETE CASCADE everywhere is not convenience, it is a data-loss footgun for shared records."
    ],
    "transfer": "Take a table from a project you know. List three rules currently enforced only in app code and write the constraint for each.",
    "recap": [
      "Surrogate identity keys, unique natural identifiers, composite keys for join tables.",
      "Foreign keys guarantee references; choose delete behaviour by ownership.",
      "CHECK, NOT NULL, defaults and honest types reject nonsense at write time.",
      "Store each fact once; copy only snapshots and deliberate caches."
    ],
    "practice": [
      { "prompt": "Why GENERATED ALWAYS AS IDENTITY over serial?", "solution": "Identity is the SQL standard, prevents accidental manual values, and manages the sequence cleanly." },
      { "prompt": "When is a composite primary key right?", "solution": "Join tables where the column pair is the identity, like enrolments." },
      { "prompt": "What does timestamptz store internally?", "solution": "A UTC instant; display converts to the session time zone." },
      { "prompt": "A status column: CHECK with a list, enum type, or lookup table?", "solution": "CHECK list is simplest to evolve; lookup tables suit values needing metadata; enums are rigid to change." },
      { "prompt": "Why copy unit_price onto order_items?", "solution": "It is a historical snapshot; later catalogue price changes must not rewrite past orders." },
      { "prompt": "What error does a duplicate UNIQUE value raise?", "solution": "SQLSTATE 23505, unique_violation, naming the constraint." }
    ]
  },
  "databases-3": {
    "prerequisites": ["You can SELECT with WHERE and ORDER BY.", "You have tables with foreign keys from databases-2."],
    "sections": [
      {
        "heading": "Inner and left joins, precisely",
        "explanation": "A join pairs rows where the ON condition holds. INNER JOIN emits only pairs. LEFT JOIN emits every left row at least once, padding right columns with NULL when nothing matches. The trap: adding WHERE o.status = 'paid' after a left join deletes the padded rows, silently turning it back into an inner join. Put right-table conditions in ON when left rows must survive.",
        "code": "SELECT c.name, o.id, o.total\nFROM customers c\nLEFT JOIN orders o ON o.customer_id = c.id AND o.status = 'paid'\nORDER BY c.name;",
        "output": "Every customer appears; those without paid orders show NULL order columns.",
        "checkpoint": "Predict: move o.status = 'paid' into WHERE. Which customers disappear?"
      },
      {
        "heading": "Grouping and aggregate functions",
        "explanation": "GROUP BY collapses rows sharing the grouped values into one output row. Aggregates compute over each group: count(*) counts rows, count(col) skips NULLs, sum and avg ignore NULLs, and sum over zero rows returns NULL, not zero, so coalesce it. Every selected non-aggregate column must be grouped or functionally dependent on the group key. HAVING filters groups after aggregation; WHERE filters rows before.",
        "code": "SELECT c.id, c.name, count(o.id) AS orders,\n       coalesce(sum(o.total), 0) AS spent\nFROM customers c LEFT JOIN orders o ON o.customer_id = c.id\nGROUP BY c.id, c.name\nORDER BY spent DESC;",
        "output": "One row per customer with order count and total, zero-filled where empty.",
        "checkpoint": "Predict: a customer with no orders shows orders = ? and spent = ? with and without coalesce."
      },
      {
        "heading": "Fan-out: the double-count trap",
        "explanation": "Joining one-to-many twice multiplies rows. An order with 3 items and 2 payments becomes 6 joined rows, so sum(payments.amount) counts each payment 3 times. The fix is to aggregate each many-side separately in a subquery or CTE, producing one row per order, then join those summaries. count(DISTINCT ...) patches counts but cannot rescue sums.",
        "code": "WITH item_totals AS (\n  SELECT order_id, sum(quantity * unit_price) AS items_total\n  FROM order_items GROUP BY order_id\n), pay_totals AS (\n  SELECT order_id, sum(amount) AS paid_total\n  FROM payments GROUP BY order_id\n)\nSELECT o.id, i.items_total, p.paid_total\nFROM orders o\nLEFT JOIN item_totals i ON i.order_id = o.id\nLEFT JOIN pay_totals p ON p.order_id = o.id;",
        "output": "One row per order with correct item and payment totals, no multiplication.",
        "checkpoint": "Predict: order has 4 items and 3 payments. How many rows does the naive double join produce?"
      },
      {
        "heading": "FILTER, DISTINCT and window glimpses",
        "explanation": "Aggregate FILTER counts subsets in one pass: count(*) FILTER (WHERE status = 'paid'), beating self-joins for breakdowns. count(DISTINCT customer_id) answers how-many-different questions. Window functions like row_number() OVER (PARTITION BY customer_id ORDER BY created_at DESC) rank rows without collapsing them, perfect for latest-order-per-customer.",
        "code": "SELECT customer_id,\n  count(*) AS total_orders,\n  count(*) FILTER (WHERE status = 'paid') AS paid_orders,\n  count(DISTINCT date_trunc('month', created_at)) AS active_months\nFROM orders GROUP BY customer_id;",
        "output": "Per-customer totals with paid subset and distinct active months in one scan.",
        "checkpoint": "Predict: rewrite paid_orders without FILTER using sum and CASE. Which reads clearer?"
      }
    ],
    "workedExamples": [
      {
        "title": "Latest order per customer",
        "prompt": "Return each customer's most recent order, one row per customer.",
        "reasoning": ["Rank orders inside each customer by created_at descending.", "Keep rank 1 rows.", "Window functions rank without collapsing detail."],
        "solution": "SELECT * FROM (SELECT o.*, row_number() OVER (PARTITION BY customer_id ORDER BY created_at DESC) AS rn FROM orders o) ranked WHERE rn = 1;",
        "result": "Exactly one latest order per customer who has ordered.",
        "whyItWorks": "PARTITION BY restarts ranking per customer."
      },
      {
        "title": "Spot the mistake: inflated revenue",
        "prompt": "Revenue report joins orders to items and sums orders.total. It reads triple the truth. Why?",
        "reasoning": ["Each order repeats once per item row.", "Summing a parent column over child rows multiplies it.", "Aggregate items first, or sum a child column."],
        "solution": "Sum quantity * unit_price from items, or pre-aggregate per order in a CTE, then sum.",
        "result": "Revenue matches the payments table again.",
        "whyItWorks": "One row per order before summing parent values prevents fan-out."
      },
      {
        "title": "Customers who never ordered",
        "prompt": "List customers with zero orders for a win-back campaign.",
        "reasoning": ["Left join keeps all customers.", "No match means o.id IS NULL.", "NOT EXISTS expresses the same anti-join directly."],
        "solution": "SELECT c.* FROM customers c WHERE NOT EXISTS (SELECT 1 FROM orders o WHERE o.customer_id = c.id);",
        "result": "Only customers with no orders at all.",
        "whyItWorks": "Anti-join patterns test absence without counting."
      }
    ],
    "guided": [
      {
        "prompt": "Per course, show enrolment count, distinct students, and average fee, only for courses with at least 10 enrolments, sorted by revenue.",
        "hints": ["Group by course; count rows and count(DISTINCT student_id).", "HAVING count(*) >= 10 filters groups.", "Revenue is sum(fee); order by it descending."],
        "solution": "SELECT course_code, count(*) AS enrolments, count(DISTINCT student_id) AS students, avg(fee) AS avg_fee, sum(fee) AS revenue FROM enrolments GROUP BY course_code HAVING count(*) >= 10 ORDER BY revenue DESC;",
        "explanation": "WHERE would filter rows before grouping; the threshold is about groups, so HAVING."
      }
    ],
    "misconceptions": [
      "LEFT JOIN plus a WHERE on the right table usually cancels the left join; conditions belong in ON.",
      "sum over no rows is NULL, not zero. Coalesce when zero is the business meaning.",
      "count(DISTINCT) fixes counts under fan-out but never fixes sums."
    ],
    "transfer": "Find a report query you have written. Identify its grain, meaning what one output row represents, and check every join keeps that grain.",
    "recap": [
      "Inner joins keep matches; left joins keep left rows with NULL padding.",
      "GROUP BY collapses, aggregates summarise, HAVING filters groups.",
      "Fan-out multiplies sums; pre-aggregate each many-side separately.",
      "FILTER and window functions answer subset and ranking questions cleanly."
    ],
    "practice": [
      { "prompt": "count(*) versus count(o.id) after LEFT JOIN with no match?", "solution": "count(*) is 1 for the padded row; count(o.id) is 0 because it skips NULL." },
      { "prompt": "Why group by c.id and c.name, not name alone?", "solution": "Two customers can share a name; grouping by name merges them wrongly." },
      { "prompt": "Write paid versus unpaid counts in one query.", "solution": "count(*) FILTER (WHERE status='paid') and count(*) FILTER (WHERE status<>'paid') with GROUP BY as needed." },
      { "prompt": "An order has 5 items and 2 payments. Naive join rows?", "solution": "10 rows, so parent sums inflate fivefold or twofold depending on column." },
      { "prompt": "When does avg ignore a row?", "solution": "When the averaged column is NULL; avg divides by non-null count." }
    ]
  },
  "databases-4": {
    "prerequisites": ["You can read a basic EXPLAIN plan.", "You know tables are heaps of row versions."],
    "sections": [
      {
        "heading": "How a B-tree finds rows",
        "explanation": "A B-tree index is a balanced tree of sorted keys. Internal pages hold separator keys pointing to child pages; leaf pages hold key values with heap locations, called TIDs. Lookup walks root to leaf in a few page reads, then follows TIDs to row versions and checks visibility. Because leaves are linked in order, range scans and ORDER BY on the key read sequentially. Fan-out is huge, so even huge tables need only three or four levels.",
        "code": "CREATE INDEX orders_customer_idx ON orders (customer_id);\nEXPLAIN SELECT * FROM orders WHERE customer_id = 42;",
        "output": "An index scan or bitmap heap scan using orders_customer_idx instead of a sequential scan.",
        "checkpoint": "Predict: why does the planner sometimes choose a sequential scan even when an index exists?"
      },
      {
        "heading": "Composite indexes and column order",
        "explanation": "A composite index sorts by first column, then second within equal first values, like a phone book by surname then first name. Equality on the leftmost column plus range or sort on the next is the sweet spot. An index on (customer_id, created_at) serves customer lookups and customer-plus-date queries, but not date-only queries efficiently. Design from real WHERE and ORDER BY clauses, equality columns first, then range or sort column.",
        "code": "CREATE INDEX orders_customer_created_idx\n  ON orders (customer_id, created_at DESC);\nSELECT id, total FROM orders\nWHERE customer_id = 42 ORDER BY created_at DESC LIMIT 20;",
        "output": "Index scan returning rows already sorted, stopping after 20, no sort step.",
        "checkpoint": "Predict: does this index help WHERE created_at > now() - interval '1 day' with no customer? Why not much?"
      },
      {
        "heading": "Covering, partial and expression indexes",
        "explanation": "INCLUDE adds payload columns to leaves so queries can be answered from the index alone, an index-only scan, if the visibility map says pages are all-visible. Partial indexes index a slice, such as pending jobs, staying tiny. Expression indexes index computed values like lower(email) so case-insensitive lookups use them. Each is a targeted tool; the unique version of lower(email) also enforces case-insensitive uniqueness.",
        "code": "CREATE INDEX jobs_pending_idx ON jobs (created_at)\n  WHERE status = 'pending';\nCREATE UNIQUE INDEX users_email_lower_idx ON users (lower(email));\nCREATE INDEX orders_cover_idx ON orders (customer_id) INCLUDE (total, status);",
        "output": "Three specialised indexes: hot slice, expression uniqueness, and covering payload.",
        "checkpoint": "Predict: query WHERE lower(email) = 'ada@example.com' uses which index, and what breaks it?"
      },
      {
        "heading": "The write cost and index hygiene",
        "explanation": "Every index must be maintained on insert and on updates touching indexed columns, and each consumes disk and cache. Five indexes can halve insert throughput. Audit with pg_stat_user_indexes: idx_scan near zero over weeks marks a candidate for removal, after checking unique constraints depend on some. Foreign key columns deserve indexes because parent deletes and joins probe them; Postgres does not create those automatically.",
        "code": "SELECT indexrelname, idx_scan, pg_size_pretty(pg_relation_size(indexrelid)) AS size\nFROM pg_stat_user_indexes\nWHERE relname = 'orders' ORDER BY idx_scan;",
        "output": "Each index on orders with scan counts and sizes, unused ones first.",
        "checkpoint": "Predict: an index with idx_scan = 0 that backs a UNIQUE constraint: drop it or keep it? Why?"
      }
    ],
    "workedExamples": [
      {
        "title": "Index a slow dashboard query",
        "prompt": "SELECT for one tenant's open invoices ordered by due date scans 2 million rows. Fix it.",
        "reasoning": ["Equality columns: tenant_id and status.", "Sort column: due_at after equalities.", "Partial index on open status shrinks it further."],
        "solution": "CREATE INDEX invoices_open_idx ON invoices (tenant_id, due_at) WHERE status = 'open';",
        "result": "Index scan over one tenant's open slice, pre-sorted by due date.",
        "whyItWorks": "Equality first, sort second, partial slice third."
      },
      {
        "title": "Spot the mistake: indexing everything",
        "prompt": "A table has 14 indexes and inserts crawl. The team wants a fifteenth. Diagnose.",
        "reasoning": ["Each insert updates all 14 indexes.", "Several indexes likely overlap or serve no query.", "Check idx_scan before adding anything."],
        "solution": "Audit pg_stat_user_indexes, drop unused and redundant indexes, keep constraint-backed ones.",
        "result": "Insert throughput recovers; reads keep the indexes they actually use.",
        "whyItWorks": "Indexes are a write tax paid for read speed; pay only where reads benefit."
      },
      {
        "title": "Prove an index-only scan",
        "prompt": "Make a customer totals query avoid the heap entirely.",
        "reasoning": ["Covering index includes total.", "VACUUM sets the visibility map so heap checks can be skipped.", "EXPLAIN should say Index Only Scan with Heap Fetches near zero."],
        "solution": "CREATE INDEX ON orders (customer_id) INCLUDE (total); VACUUM orders; EXPLAIN (ANALYZE) SELECT sum(total) FROM orders WHERE customer_id = 42;",
        "result": "Index only scan with minimal heap fetches.",
        "whyItWorks": "All needed columns live in the index and visibility is proven."
      }
    ],
    "guided": [
      {
        "prompt": "Queries filter messages by conversation_id and created_at range, newest first, page of 50. Design the index and justify column order.",
        "hints": ["Equality on conversation_id first.", "created_at DESC serves both range and ordering.", "LIMIT 50 means the scan stops early."],
        "solution": "CREATE INDEX messages_conv_created_idx ON messages (conversation_id, created_at DESC);",
        "explanation": "One index serves filter, range and sort, so no sort step or full scan appears."
      }
    ],
    "misconceptions": [
      "An index does not make every query fast; low-selectivity filters often read faster by sequential scan.",
      "Postgres does not auto-index foreign keys. The referencing side is your responsibility.",
      "More indexes is not more performance. Writes pay for each one on every change."
    ],
    "transfer": "List the five most frequent queries in an app you know. For each, name the index that should serve it or prove one already does.",
    "recap": [
      "B-trees map sorted keys to heap locations in a few page reads.",
      "Composite order: equality columns first, then range or sort column.",
      "Covering, partial and expression indexes solve specific shapes.",
      "Audit idx_scan; drop unused indexes, keep constraint-backed ones."
    ],
    "practice": [
      { "prompt": "Index (a, b): which queries does it serve well?", "solution": "a = ? and a = ? AND b range or order. b alone is poorly served." },
      { "prompt": "Why might the planner ignore your new index?", "solution": "The filter matches too much of the table, statistics are stale, or the table is tiny." },
      { "prompt": "What extra condition enables index-only scans?", "solution": "Visibility map bits set by vacuum, so heap visibility checks can be skipped." },
      { "prompt": "Unique case-insensitive email: write the index.", "solution": "CREATE UNIQUE INDEX ON users (lower(email)); and query with lower(email) = lower($1)." },
      { "prompt": "Which columns almost always deserve an index?", "solution": "Foreign key columns used in joins and parent deletes, plus hot filter columns." }
    ]
  },
  "databases-5": {
    "prerequisites": ["You know index types from databases-4.", "You can run EXPLAIN on a practice database."],
    "sections": [
      {
        "heading": "Reading a plan tree",
        "explanation": "A plan is a tree; leaves read tables, parents combine. Indentation shows nesting, and each node reports estimated cost, rows and width. Read from the inside out: the deepest node runs first conceptually. Scan nodes fetch rows: Seq Scan reads the heap, Index Scan follows TIDs one by one, Bitmap Heap Scan collects matching locations then reads pages in order, ideal for medium selectivity.",
        "code": "EXPLAIN SELECT o.id, c.name FROM orders o\nJOIN customers c ON c.id = o.customer_id\nWHERE o.status = 'paid';",
        "output": "A join node over two scans, with costs and estimated rows on every line.",
        "checkpoint": "Predict: which node executes first, the join or the scans beneath it?"
      },
      {
        "heading": "EXPLAIN ANALYZE and buffers",
        "explanation": "ANALYZE executes the query and adds actual time, rows and loops per node. Loops matter: a node showing 0.02 ms with loops=50000 costs a full second. BUFFERS reports shared hit versus read, separating cache warmth from disk work. Compare first run against second before judging. For writes, wrap in BEGIN and ROLLBACK so measuring does not keep the change.",
        "code": "BEGIN;\nEXPLAIN (ANALYZE, BUFFERS)\nUPDATE orders SET status = 'archived' WHERE created_at < now() - interval '2 years';\nROLLBACK;",
        "output": "Actual rows and buffers for the update, then rollback discards it.",
        "checkpoint": "Predict: a nested loop inner node shows rows=1 loops=200000. Total inner rows processed?"
      },
      {
        "heading": "Estimates versus reality",
        "explanation": "The planner estimates rows from statistics: histograms, most-common values, distinct counts, refreshed by ANALYZE. When estimated and actual rows differ by orders of magnitude, join methods and scan choices above that node are probably wrong. Causes include stale statistics after bulk loads, correlated columns the planner treats as independent, and expressions it cannot estimate. Fixes: ANALYZE, extended statistics, or rewriting the predicate.",
        "code": "ANALYZE orders;\nSELECT attname, n_distinct, most_common_vals\nFROM pg_stats WHERE tablename = 'orders' AND attname = 'status';",
        "output": "Statistics for the status column: distinct count and common values with frequencies.",
        "checkpoint": "Predict: after importing 1 million rows, plans go bad until you run what?"
      },
      {
        "heading": "Join and sort strategies",
        "explanation": "Nested loop suits small outer sets with indexed inner lookups. Hash join builds a hash table on the smaller side and probes with the larger, great for big unsorted equality joins. Merge join walks two sorted inputs, shining when indexes provide order. Sort nodes spill to disk when work_mem is too small; the plan confesses with external merge and disk kilobytes. Match the strategy to data size, not habit.",
        "code": "EXPLAIN (ANALYZE, BUFFERS)\nSELECT count(*) FROM orders o JOIN customers c ON c.id = o.customer_id\nWHERE c.country = 'NG';\nSHOW work_mem;",
        "output": "A join strategy with actual times; note any Sort node reporting disk usage.",
        "checkpoint": "Predict: joining 10 filtered customers to orders by indexed customer_id: which join wins?"
      }
    ],
    "workedExamples": [
      {
        "title": "Hunt the real bottleneck",
        "prompt": "A report takes 8 seconds. The plan has 12 nodes. Where do you look first?",
        "reasoning": ["Find the node with the largest actual total time including loops.", "Compare its estimated and actual rows.", "Check buffers for disk reads versus cache hits."],
        "solution": "Multiply per-loop time by loops, fix the worst node's estimate or access path, re-measure.",
        "result": "Effort goes to the node that owns the seconds, not the scariest name.",
        "whyItWorks": "Plans are accounting documents; actual time times loops is the bill."
      },
      {
        "title": "Spot the mistake: fearing seq scans",
        "prompt": "A query filtering status = 'paid' on a table where 80 percent are paid uses Seq Scan. A student adds an index. Verdict?",
        "reasoning": ["Reading 80 percent via index means random heap access per row.", "Sequential scan reads pages once, in order, possibly in parallel.", "The planner chose correctly."],
        "solution": "Remove the useless index; if only unpaid rows matter, index that partial slice instead.",
        "result": "Faster query and one less write tax.",
        "whyItWorks": "Selectivity decides: indexes win on small slices, scans on large ones."
      },
      {
        "title": "Fix a misestimate from correlation",
        "prompt": "City and postcode filters together estimate 1 row, actual 40000. Plan is terrible.",
        "reasoning": ["Planner assumes columns are independent and multiplies selectivities.", "City determines postcode, so combined selectivity is far higher.", "Extended statistics teach the correlation."],
        "solution": "CREATE STATISTICS city_postcode_stats (dependencies, mcv) ON city, postcode FROM addresses; ANALYZE addresses;",
        "result": "Estimates approach reality and the planner picks a sane join.",
        "whyItWorks": "Better statistics produce better plans without query changes."
      }
    ],
    "guided": [
      {
        "prompt": "Generate 200000 orders with generate_series, query one customer with EXPLAIN (ANALYZE, BUFFERS) before and after indexing customer_id. Report node types, rows and buffers.",
        "hints": ["Insert with random customer ids between 1 and 5000.", "Run the query twice; compare buffers hit versus read.", "Estimated rows should approach actual after ANALYZE."],
        "solution": "Before: Seq Scan, rows filtered near 200000, many buffers. After: Index or Bitmap scan, about 40 rows, few buffers, milliseconds collapse.",
        "explanation": "Same data, same query: the access path is the whole difference."
      }
    ],
    "misconceptions": [
      "Cost is not milliseconds; it is an arbitrary unit for comparing plans.",
      "Seq Scan is not an error. For large fractions of a table it is the fastest option.",
      "EXPLAIN ANALYZE on a write really writes. Wrap it in a transaction and roll back."
    ],
    "transfer": "Take the slowest query you own. Capture its plan, name the costliest node with numbers, and state one change you expect to help before trying it.",
    "recap": [
      "Plans are trees; read inside out, cost and rows on every node.",
      "ANALYZE adds actuals; multiply time by loops, watch buffers.",
      "Estimate misses poison upper choices; refresh or extend statistics.",
      "Join strategy follows data size: nested loop, hash, or merge."
    ],
    "practice": [
      { "prompt": "Node shows actual time 0.005..0.006 rows=1 loops=100000. Cost?", "solution": "About 600 ms total: per-loop time multiplied by loops." },
      { "prompt": "Bitmap heap scan suits which selectivity?", "solution": "Medium: too many rows for per-row index fetches, too few for a full scan." },
      { "prompt": "Sort node says external merge Disk: 20480kB. Meaning?", "solution": "The sort exceeded work_mem and spilled to disk; consider index order or more work_mem." },
      { "prompt": "First run slow, second fast, same plan. Why?", "solution": "Buffers: first run read pages from disk, second hit shared buffers cache." },
      { "prompt": "What does rows removed by filter tell you?", "solution": "Rows the scan fetched then discarded; high values suggest a better index or predicate." }
    ]
  },
  "databases-6": {
    "prerequisites": ["You can UPDATE and SELECT in psql.", "You understand row versions and snapshots from databases-1."],
    "sections": [
      {
        "heading": "Transactions and the ACID promise",
        "explanation": "BEGIN starts a transaction; COMMIT makes all its changes visible atomically; ROLLBACK discards them. Atomicity: all or nothing. Consistency: constraints hold at commit. Isolation: concurrent transactions do not see half-finished work. Durability: committed work survives crashes via WAL. If any statement errors, the transaction enters an aborted state and only ROLLBACK, or rollback to a savepoint, can proceed.",
        "code": "BEGIN;\nUPDATE accounts SET balance = balance - 5000 WHERE id = 1;\nUPDATE accounts SET balance = balance + 5000 WHERE id = 2;\nCOMMIT;",
        "output": "Both balances change together; other sessions see neither until commit, then both.",
        "checkpoint": "Predict: the second UPDATE violates a CHECK constraint. What is the first account's balance after ROLLBACK?"
      },
      {
        "heading": "Read Committed, the default",
        "explanation": "At Read Committed, each statement takes a fresh snapshot of data committed before it started. You never see uncommitted rows, but two SELECTs in one transaction can return different results if others commit between them: non-repeatable reads. UPDATE rechecks rows changed concurrently and applies to the newest version. This level suits most OLTP work and rarely surprises, provided single statements carry the logic.",
        "code": "BEGIN;\nSELECT balance FROM accounts WHERE id = 1; -- 10000\n-- another session commits a deposit here\nSELECT balance FROM accounts WHERE id = 1; -- now 15000\nCOMMIT;",
        "output": "The same SELECT returns different values inside one Read Committed transaction.",
        "checkpoint": "Predict: does the second SELECT block waiting for the other transaction? Why not?"
      },
      {
        "heading": "Repeatable Read and snapshot stability",
        "explanation": "Repeatable Read fixes one snapshot at the first statement; every read sees the same committed state, and phantom rows cannot appear. The cost: updating a row changed by a concurrent transaction raises a serialization error instead of waiting and applying. Reports and multi-step reads that must agree with each other belong here. Long snapshots also pin dead row versions, delaying vacuum.",
        "code": "BEGIN ISOLATION LEVEL REPEATABLE READ;\nSELECT sum(balance) FROM accounts;\nSELECT count(*) FROM accounts;\nCOMMIT; -- both reads describe the same instant",
        "output": "Sum and count are mutually consistent even while deposits commit elsewhere.",
        "checkpoint": "Predict: you UPDATE a row another transaction just committed changes to. Error or success?"
      },
      {
        "heading": "Serializable and write skew",
        "explanation": "Serializable guarantees the outcome equals some serial order of transactions. Postgres uses Serializable Snapshot Isolation: it tracks read-write dependencies and aborts a transaction when a dangerous cycle forms. Classic case: two doctors both check someone else is on call, both go off call, nobody remains: write skew, legal under Repeatable Read. Serializable aborts one; your app must retry the whole transaction on SQLSTATE 40001.",
        "code": "BEGIN ISOLATION LEVEL SERIALIZABLE;\nSELECT count(*) FROM doctors WHERE on_call;\nUPDATE doctors SET on_call = false WHERE id = 7;\nCOMMIT; -- may raise 40001: retry from BEGIN",
        "output": "One of two conflicting transactions commits; the other gets a serialization failure to retry.",
        "checkpoint": "Predict: why can row locks alone not prevent write skew here?"
      }
    ],
    "workedExamples": [
      {
        "title": "Make a transfer crash-proof",
        "prompt": "Move 5000 between accounts so no crash or error creates or destroys money.",
        "reasoning": ["Wrap both updates in one transaction.", "Check the debit actually matched a row with sufficient balance.", "Commit only when both succeed."],
        "solution": "BEGIN; UPDATE accounts SET balance = balance - 5000 WHERE id = 1 AND balance >= 5000; -- must update 1 row, else roll back UPDATE accounts SET balance = balance + 5000 WHERE id = 2; COMMIT;",
        "result": "Money moves atomically or not at all; overdraft is refused by the predicate.",
        "whyItWorks": "Atomicity plus a guarded update removes the race and the partial state."
      },
      {
        "title": "Spot the mistake: check-then-act",
        "prompt": "App reads stock, sees 1, then decrements. Two buyers both succeed for the last item. Fix it.",
        "reasoning": ["Read and write are separate statements; both reads saw 1.", "Make the check part of the UPDATE predicate.", "Zero rows updated means sold out."],
        "solution": "UPDATE products SET stock = stock - 1 WHERE id = $1 AND stock > 0; -- check row count = 1",
        "result": "Exactly one buyer wins; the other updates zero rows.",
        "whyItWorks": "A single statement is atomic; the predicate is rechecked on the locked row."
      },
      {
        "title": "Retry a serialization failure",
        "prompt": "Your serializable booking flow occasionally errors 40001. Handle it correctly.",
        "reasoning": ["The abort means a conflicting transaction committed first.", "Retrying only the failed statement is wrong; state may differ.", "Replay the whole transaction with fresh reads, bounded attempts."],
        "solution": "Loop up to 3 times: BEGIN SERIALIZABLE, read, decide, write, COMMIT; on 40001 roll back and retry.",
        "result": "Bookings succeed without double-booking the last seat.",
        "whyItWorks": "Serializable trades occasional aborts for provably serial outcomes."
      }
    ],
    "guided": [
      {
        "prompt": "Two sessions, one Repeatable Read transaction reading an account twice while the other deposits and commits between reads. Predict both values, then verify.",
        "hints": ["Snapshot is fixed at the first statement.", "The deposit commits but stays invisible to the snapshot.", "A new transaction sees the new balance."],
        "solution": "Both reads return the original balance; after COMMIT, a fresh SELECT shows the deposit.",
        "explanation": "Snapshot isolation gives one consistent view per transaction."
      }
    ],
    "misconceptions": [
      "Read Uncommitted in Postgres behaves as Read Committed; dirty reads never happen.",
      "Higher isolation is not free: aborts and retries are part of the contract.",
      "A transaction left open idle still holds a snapshot and locks; keep transactions short."
    ],
    "transfer": "Find a multi-statement write in your code. State which isolation level it needs and which anomaly would hurt if it ran lower.",
    "recap": [
      "Transactions commit atomically; errors abort until rollback.",
      "Read Committed: fresh snapshot per statement, the sensible default.",
      "Repeatable Read: one snapshot, update conflicts abort.",
      "Serializable: serial-equivalent outcomes, retry on 40001."
    ],
    "practice": [
      { "prompt": "Which anomaly does Repeatable Read prevent that Read Committed allows?", "solution": "Non-repeatable reads and phantoms within one transaction." },
      { "prompt": "SQLSTATE 40001 means what, and your response?", "solution": "Serialization failure; roll back and retry the whole transaction." },
      { "prompt": "Why guard stock decrement inside the UPDATE?", "solution": "The predicate is evaluated atomically on the locked newest row version." },
      { "prompt": "What does a savepoint give you?", "solution": "Partial rollback inside a transaction without discarding earlier work." },
      { "prompt": "Long Repeatable Read report hurts vacuum how?", "solution": "Its old snapshot pins dead row versions vacuum cannot yet reclaim." }
    ]
  },
  "databases-7": {
    "prerequisites": ["You understand transactions and isolation from databases-6.", "You can run two psql sessions side by side."],
    "sections": [
      {
        "heading": "Row locks and FOR UPDATE",
        "explanation": "Updating a row locks it until transaction end; a second updater waits, then applies to the newest version under Read Committed. SELECT ... FOR UPDATE locks during the read, so decision and write see the same state. FOR NO KEY UPDATE is gentler, not blocking foreign key checks. Lock only rows you will change; keep transactions short.",
        "code": "BEGIN;\nSELECT balance FROM accounts WHERE id = 1 FOR UPDATE;\n-- decide using this balance; no one else can change it now\nUPDATE accounts SET balance = balance - 5000 WHERE id = 1;\nCOMMIT;",
        "output": "The row is locked from the SELECT; a concurrent updater waits until COMMIT.",
        "checkpoint": "Predict: plain SELECT then UPDATE, versus FOR UPDATE: which window lets a lost update in?"
      },
      {
        "heading": "Job queues with SKIP LOCKED",
        "explanation": "A jobs table plus FOR UPDATE SKIP LOCKED makes a solid queue: each worker claims the oldest unlocked pending row, marks it running, commits. Workers never block or double-claim. Add attempts, run_at for backoff, and a partial index on pending rows. Serious throughput, no broker needed yet.",
        "code": "BEGIN;\nUPDATE jobs SET status = 'running', attempts = attempts + 1\nWHERE id = (\n  SELECT id FROM jobs WHERE status = 'pending' AND run_at <= now()\n  ORDER BY run_at FOR UPDATE SKIP LOCKED LIMIT 1\n)\nRETURNING id, payload;\nCOMMIT;",
        "output": "One claimed job per worker, atomically, with no two workers sharing a job.",
        "checkpoint": "Predict: 10 workers claim from 3 pending jobs. What do 7 of them receive?"
      },
      {
        "heading": "Deadlocks and lock ordering",
        "explanation": "A deadlock is a cycle: transaction A holds row 1 and wants row 2, B holds row 2 and wants row 1. Postgres detects it within deadlock_timeout, about a second, and aborts one with 40P01. Prevention beats cure: lock rows in a consistent order, such as ascending id, keep transactions short, and retry deadlocks like serialization failures. Table-level locks from DDL queue behind everything; that is a migration topic.",
        "code": "-- both sessions, same order, no cycle:\nBEGIN;\nSELECT id FROM accounts WHERE id IN (1, 2) ORDER BY id FOR UPDATE;\nUPDATE accounts SET balance = balance - 100 WHERE id = 1;\nUPDATE accounts SET balance = balance + 100 WHERE id = 2;\nCOMMIT;",
        "output": "Transfers serialise on the first lock instead of deadlocking.",
        "checkpoint": "Predict: session A locks 1 then 2; session B locks 2 then 1. What error, and who wins?"
      },
      {
        "heading": "Advisory locks and optimistic checks",
        "explanation": "Advisory locks are named locks for non-row resources: one report generator, one migration runner. pg_try_advisory_xact_lock returns false instead of waiting. Optimistic locking uses a version column: updates require the version you read, zero rows means someone saved first. Optimistic suits low-contention editing; pessimistic suits money.",
        "code": "UPDATE documents SET body = $2, version = version + 1\nWHERE id = $1 AND version = $3;\n-- 0 rows updated means a concurrent save won\nSELECT pg_try_advisory_xact_lock(hashtext('nightly-report'));",
        "output": "Version-guarded update, plus a try-lock that reports true or false immediately.",
        "checkpoint": "Predict: two editors load version 5; both save. What does the second update return?"
      }
    ],
    "workedExamples": [
      {
        "title": "Claim jobs with five workers",
        "prompt": "Prove five concurrent workers never process the same job.",
        "reasoning": ["Each claim locks its chosen row inside the transaction.", "SKIP LOCKED makes others choose different rows.", "Status flips to running before commit releases the lock."],
        "solution": "Run the claim UPDATE in five sessions; compare returned ids: all distinct.",
        "result": "Exactly-once claiming with plain SQL.",
        "whyItWorks": "Row locks plus skip semantics partition work without coordination."
      },
      {
        "title": "Spot the mistake: locking the whole table",
        "prompt": "A developer adds LOCK TABLE orders IN EXCLUSIVE MODE to stop double orders. Cost?",
        "reasoning": ["Table lock blocks all writers, and EXCLUSIVE blocks readers too in some modes.", "Throughput collapses to one transaction at a time.", "A unique constraint or row lock solves the real problem."],
        "solution": "Use a UNIQUE constraint on the natural key, or SELECT ... FOR UPDATE on the specific rows.",
        "result": "Concurrency returns; duplicates still impossible.",
        "whyItWorks": "Lock at the granularity of the conflict, not the whole table."
      },
      {
        "title": "Diagnose a lock wait pile-up",
        "prompt": "Queries suddenly queue behind one session. Find the blocker.",
        "reasoning": ["pg_stat_activity shows wait_event_type = Lock for waiters.", "pg_blocking_pids lists who blocks each pid.", "Check the blocker's state: often idle in transaction."],
        "solution": "SELECT pid, pg_blocking_pids(pid), state, query FROM pg_stat_activity WHERE wait_event_type = 'Lock';",
        "result": "The blocking session and its query are named; fix the leak, then terminate if needed.",
        "whyItWorks": "Postgres exposes the wait graph; guessing is unnecessary."
      }
    ],
    "guided": [
      {
        "prompt": "Build a jobs table, insert 20 pending jobs, and claim them from two sessions alternately until empty. Verify no id repeats.",
        "hints": ["Use the claim UPDATE with SKIP LOCKED and RETURNING.", "Record claimed ids per session.", "A partial index on pending status keeps claims fast."],
        "solution": "Sessions receive disjoint id sets covering all 20 jobs; final claim returns zero rows.",
        "explanation": "The queue pattern works because locking and status change are atomic."
      }
    ],
    "misconceptions": [
      "Locks are not the enemy; long transactions holding locks are.",
      "SKIP LOCKED does not skip correctness: the locked row is still processed by its owner.",
      "Deadlocks are normal under concurrency. Order locks consistently and retry the victim."
    ],
    "transfer": "Find a read-then-write flow in your app. Decide between FOR UPDATE, a guarded UPDATE, and a version column, and justify by contention.",
    "recap": [
      "FOR UPDATE locks rows at read time, closing lost-update windows.",
      "SKIP LOCKED turns a table into a safe multi-worker queue.",
      "Consistent lock order prevents deadlocks; retry victims anyway.",
      "Advisory locks guard non-row resources; version columns suit low contention."
    ],
    "practice": [
      { "prompt": "FOR UPDATE versus FOR SHARE?", "solution": "FOR UPDATE blocks other updaters and lockers; FOR SHARE allows other sharers but blocks updates." },
      { "prompt": "SQLSTATE 40P01 and your response?", "solution": "Deadlock detected; roll back and retry the transaction." },
      { "prompt": "Why ORDER BY id before locking several rows?", "solution": "Consistent global lock order makes deadlock cycles impossible for those rows." },
      { "prompt": "When is optimistic locking the wrong choice?", "solution": "High contention or money movement, where conflicts are frequent or costly; lock instead." },
      { "prompt": "What does pg_try_advisory_xact_lock return if taken?", "solution": "false immediately, without waiting; the lock releases at transaction end." }
    ]
  },
  "databases-8": {
    "prerequisites": ["You know constraints and indexes from databases-2 and databases-4.", "You understand table locks briefly from databases-7."],
    "sections": [
      {
        "heading": "Why migrations lock and block",
        "explanation": "Most DDL takes an ACCESS EXCLUSIVE lock on the table, blocking reads and writes until it commits. Adding a column with a volatile default rewrites the table; adding a plain nullable column is instant metadata. The danger is queueing: your DDL waits behind a long transaction while every new query queues behind your DDL. Set lock_timeout so a migration fails fast instead of freezing the app.",
        "code": "SET lock_timeout = '2s';\nSET statement_timeout = '30s';\nALTER TABLE users ADD COLUMN nickname text;",
        "output": "The column appears instantly, or the statement fails fast if the table is busy.",
        "checkpoint": "Predict: a reporting transaction has run for an hour. Your ALTER queues. What happens to new SELECTs?"
      },
      {
        "heading": "Expand: add without breaking",
        "explanation": "Expand adds new shape compatibly: nullable column, new table, new index built CONCURRENTLY. Deploy code that writes both old and new columns and reads new with fallback to old. Old instances keep working because nothing they use changed. Renames are not expands: rename breaks old code instantly, so add new, copy, and drop old later instead.",
        "code": "ALTER TABLE users ADD COLUMN email_normalised text;\nCREATE INDEX CONCURRENTLY users_email_norm_idx\n  ON users (email_normalised);",
        "output": "New column and index exist; old code neither knows nor cares.",
        "checkpoint": "Predict: why can CREATE INDEX CONCURRENTLY not run inside a transaction block?"
      },
      {
        "heading": "Backfill in batches, validate safely",
        "explanation": "Backfill historical rows in small id-range batches, committing between them, so locks stay brief and replication keeps up. Add CHECK or foreign key constraints as NOT VALID: new writes are checked immediately, existing rows are not scanned under lock. Then VALIDATE CONSTRAINT scans with a gentler lock. Unique indexes build CONCURRENTLY, then attach as constraints.",
        "code": "UPDATE users SET email_normalised = lower(email)\nWHERE id BETWEEN 1 AND 5000 AND email_normalised IS NULL;\n-- repeat per batch, then:\nALTER TABLE users ADD CONSTRAINT email_norm_present\n  CHECK (email_normalised IS NOT NULL) NOT VALID;\nALTER TABLE users VALIDATE CONSTRAINT email_norm_present;",
        "output": "Batches fill the column; the constraint validates without a long exclusive lock.",
        "checkpoint": "Predict: one giant UPDATE for 50 million rows risks which three problems?"
      },
      {
        "heading": "Contract: remove the old shape",
        "explanation": "After backfill, deploy code that reads and writes only the new shape. Wait until no old instances remain, through a full deploy cycle. Then contract: drop the old column, tighten NOT NULL now that data is complete, remove dual-write code. Each step is separately deployable and reversible until the drop, which is why expand and contract beats one heroic migration.",
        "code": "ALTER TABLE users ALTER COLUMN email_normalised SET NOT NULL;\nALTER TABLE users DROP COLUMN email_legacy;",
        "output": "The schema now has one source of truth and enforces it.",
        "checkpoint": "Predict: what breaks if you drop the old column while one old instance still runs?"
      }
    ],
    "workedExamples": [
      {
        "title": "Split full_name safely",
        "prompt": "Move users.full_name to first_name and last_name with zero downtime.",
        "reasoning": ["Add two nullable columns (expand).", "Deploy code writing all three, reading new with fallback.", "Backfill in batches, verify counts, deploy new-only code.", "Drop full_name (contract)."],
        "solution": "Four deploys, each compatible with the schema before and after it.",
        "result": "No downtime, and every step before the drop is reversible.",
        "whyItWorks": "Old and new code always share a schema both understand."
      },
      {
        "title": "Spot the mistake: the heroic rename",
        "prompt": "A migration renames total to total_kobo and converts values, during deploy. What breaks?",
        "reasoning": ["Old instances still query total and error immediately.", "Values change meaning while old code writes naira into kobo.", "Rollback cannot un-convert mixed writes."],
        "solution": "Add total_kobo, dual-write, backfill with conversion, switch reads, drop total later.",
        "result": "Meaning changes only when every writer agrees.",
        "whyItWorks": "Expand and contract separates schema change from meaning change."
      },
      {
        "title": "Add a foreign key to a huge table",
        "prompt": "orders.customer_id needs a foreign key; the table has 80 million rows.",
        "reasoning": ["Plain ADD FOREIGN KEY scans under a strong lock.", "NOT VALID checks new writes immediately without scanning.", "VALIDATE scans with SHARE UPDATE EXCLUSIVE, allowing writes."],
        "solution": "ALTER TABLE orders ADD CONSTRAINT orders_customer_fk FOREIGN KEY (customer_id) REFERENCES customers(id) NOT VALID; ALTER TABLE orders VALIDATE CONSTRAINT orders_customer_fk;",
        "result": "Integrity enforced with no long write block.",
        "whyItWorks": "Validation lock strength is lower than creation-with-scan."
      }
    ],
    "guided": [
      {
        "prompt": "Plan changing orders.status from free text to a constrained set including a new value 'refunded', with live traffic.",
        "hints": ["First deploy code that understands 'refunded' before it exists.", "Clean invalid existing values in batches.", "Add CHECK NOT VALID, then VALIDATE."],
        "solution": "Deploy tolerant code, backfill invalid statuses, add CHECK (status IN (...)) NOT VALID, validate, then enable writing 'refunded'.",
        "explanation": "Readers learn the new value before writers produce it; the constraint lands last."
      }
    ],
    "misconceptions": [
      "Adding a nullable column is not a table rewrite in modern Postgres; volatile defaults are the trap.",
      "A migration inside one big transaction is not automatically safer; it holds locks longer.",
      "Renaming is a breaking change, not a tidy-up, while old code runs."
    ],
    "transfer": "Take your next planned schema change. Write it as expand, backfill, switch and contract steps, naming the code deploy between each.",
    "recap": [
      "DDL locks queue dangerously; set lock_timeout and fail fast.",
      "Expand compatibly, dual-write, backfill in batches.",
      "NOT VALID plus VALIDATE and concurrent indexes avoid long blocks.",
      "Contract only after old code is fully gone."
    ],
    "practice": [
      { "prompt": "Why set lock_timeout on migrations?", "solution": "So DDL fails fast instead of queueing and blocking all new queries behind it." },
      { "prompt": "CREATE INDEX CONCURRENTLY fails inside what?", "solution": "A transaction block; it needs multiple transactions internally." },
      { "prompt": "What does NOT VALID guarantee immediately?", "solution": "New and updated rows are checked; existing rows are checked at VALIDATE time." },
      { "prompt": "Batch backfill by what key?", "solution": "Primary key ranges, committing between batches to bound locks and WAL bursts." },
      { "prompt": "When is DROP COLUMN safe?", "solution": "After a full deploy cycle with no code reading or writing that column." }
    ]
  },
  "databases-9": {
    "prerequisites": ["You can design tenant tables with foreign keys.", "You understand roles at a basic level: users who connect."],
    "sections": [
      {
        "heading": "The tenant column and the forgotten filter",
        "explanation": "Shared-table multi-tenancy stamps every row with tenant_id and every query must filter by it. One missing filter in one endpoint leaks across customers, and code review cannot guarantee none exist. Defence in depth: keep app filters for clarity and indexes, and add row level security so the database enforces isolation even when app code forgets. Composite foreign keys including tenant_id stop cross-tenant references too.",
        "code": "CREATE TABLE invoices (\n  tenant_id bigint NOT NULL,\n  id bigint GENERATED ALWAYS AS IDENTITY,\n  amount numeric(12,2) NOT NULL,\n  PRIMARY KEY (tenant_id, id)\n);",
        "output": "Invoices keyed by tenant first, ready for tenant-scoped indexes and policies.",
        "checkpoint": "Predict: why does PRIMARY KEY (tenant_id, id) help tenant queries more than id alone?"
      },
      {
        "heading": "Policies: USING and WITH CHECK",
        "explanation": "Enable RLS on the table, then create policies. USING is a predicate added to reads, updates and deletes: rows failing it are invisible. WITH CHECK is the predicate new row versions must satisfy on insert and update. With no policy, default is deny all for non-owners. Policies combine permissively by OR unless marked restrictive. One clear tenant policy per table beats clever stacks.",
        "code": "ALTER TABLE invoices ENABLE ROW LEVEL SECURITY;\nCREATE POLICY tenant_isolation ON invoices\n  USING (tenant_id = nullif(current_setting('app.tenant_id', true), '')::bigint)\n  WITH CHECK (tenant_id = nullif(current_setting('app.tenant_id', true), '')::bigint);",
        "output": "Sessions see and write only rows matching their app.tenant_id setting.",
        "checkpoint": "Predict: app.tenant_id unset, so nullif yields NULL. Rows visible?"
      },
      {
        "heading": "Roles, owners and FORCE",
        "explanation": "Superusers and roles with BYPASSRLS ignore policies. Table owners also bypass unless FORCE ROW LEVEL SECURITY is set. So the app connects as a plain role owning nothing, migrations run as owner, and FORCE protects even owner sessions. Test as the app role, never as the owner who created the table, or your test proves nothing. Managed providers often give a privileged default role: check it.",
        "code": "CREATE ROLE app_user LOGIN;\nGRANT SELECT, INSERT, UPDATE, DELETE ON invoices TO app_user;\nALTER TABLE invoices FORCE ROW LEVEL SECURITY;\n-- reconnect as app_user to test; never test as the owner",
        "output": "A restricted app role, forced policies, and a session testing real conditions.",
        "checkpoint": "Predict: tests pass as owner but production leaks. Which setting was missing?"
      },
      {
        "heading": "Setting tenant context safely",
        "explanation": "After authenticating, the app sets the tenant for the transaction with set_config('app.tenant_id', $1, true), where true means transaction-local, so pooled connections cannot leak context to the next request. The value must come from verified identity, never a client-supplied header taken on trust. Missing context must fail closed: nullif turns the empty unset value into NULL, which matches no tenant.",
        "code": "BEGIN;\nSELECT set_config('app.tenant_id', '42', true);\nSELECT * FROM invoices; -- only tenant 42 rows\nCOMMIT; -- setting dies with the transaction",
        "output": "Tenant-scoped reads inside the transaction; context cleared at commit.",
        "checkpoint": "Predict: session-level SET with connection pooling leaks how, exactly?"
      }
    ],
    "workedExamples": [
      {
        "title": "Prove isolation with two tenants",
        "prompt": "Insert invoices for tenants 1 and 2, then attack the policy as tenant 1.",
        "reasoning": ["Set tenant context to 1 as app_user.", "SELECT should show only tenant 1 rows.", "INSERT with tenant_id 2 should violate WITH CHECK.", "UPDATE of a tenant 2 row affects zero rows."],
        "solution": "All four checks pass only when policy, role and FORCE are correct together.",
        "result": "Isolation is demonstrated, not assumed.",
        "whyItWorks": "USING hides, WITH CHECK forbids, role restriction prevents bypass."
      },
      {
        "title": "Spot the mistake: policy without role discipline",
        "prompt": "RLS is enabled and policies exist, yet the API sees all tenants. Find it.",
        "reasoning": ["Check which role the API connects as.", "Owner or BYPASSRLS roles skip policies.", "FORCE was never set."],
        "solution": "Connect as a non-owner app role and ALTER TABLE ... FORCE ROW LEVEL SECURITY.",
        "result": "The same policies suddenly enforce, because bypass ended.",
        "whyItWorks": "Policies only bind roles that cannot bypass them."
      },
      {
        "title": "Stop cross-tenant references",
        "prompt": "A payment for tenant 1 references an invoice of tenant 2. Prevent structurally.",
        "reasoning": ["Invoice primary key is (tenant_id, id).", "Payment carries tenant_id and invoice_id.", "Composite foreign key forces both to match one invoice row."],
        "solution": "FOREIGN KEY (tenant_id, invoice_id) REFERENCES invoices (tenant_id, id)",
        "result": "Cross-tenant references become uninsertable, policy or not.",
        "whyItWorks": "The key structure itself encodes tenancy."
      }
    ],
    "guided": [
      {
        "prompt": "Add RLS to a documents table with tenant_id and owner_id: tenant members read all tenant documents, only owners update theirs.",
        "hints": ["One policy for SELECT with tenant check.", "Separate UPDATE policy: USING tenant and owner, WITH CHECK same.", "Policies are per command; specify FOR SELECT and FOR UPDATE."],
        "solution": "CREATE POLICY doc_read ON documents FOR SELECT USING (tenant_id = nullif(current_setting('app.tenant_id', true), '')::bigint); CREATE POLICY doc_write ON documents FOR UPDATE USING (tenant_id = nullif(current_setting('app.tenant_id', true), '')::bigint AND owner_id = nullif(current_setting('app.user_id', true), '')::bigint) WITH CHECK (tenant_id = nullif(current_setting('app.tenant_id', true), '')::bigint AND owner_id = nullif(current_setting('app.user_id', true), '')::bigint);",
        "explanation": "Command-specific policies express read-wide, write-own rules cleanly."
      }
    ],
    "misconceptions": [
      "RLS does not replace app authorisation; it is the safety net under it.",
      "Testing RLS as table owner proves nothing without FORCE.",
      "A tenant header from the client is not identity; set context from verified auth."
    ],
    "transfer": "Audit a multi-tenant table you know: tenant column, composite keys, policy, app role, context setting. List which layer is missing.",
    "recap": [
      "tenant_id everywhere, composite keys stop cross-tenant references.",
      "USING hides rows; WITH CHECK governs writes; default deny.",
      "Owners and superusers bypass: use an app role plus FORCE.",
      "Set tenant context transaction-locally from verified identity; fail closed."
    ],
    "practice": [
      { "prompt": "No policy exists but RLS is enabled. Non-owner sees?", "solution": "Nothing: default deny until a policy permits rows." },
      { "prompt": "Why nullif(current_setting(..., true), '') in the policy?", "solution": "Unset custom settings return empty text, not an error; nullif converts that to NULL, matching no tenant: fail closed." },
      { "prompt": "Permissive policies combine how?", "solution": "By OR: any permissive policy granting access allows the row." },
      { "prompt": "What index supports tenant queries and policies?", "solution": "Leading tenant_id composite indexes matching query filters, such as (tenant_id, created_at)." },
      { "prompt": "set_config third argument true means?", "solution": "Transaction-local: the setting resets at commit or rollback, safe with pooling." }
    ]
  },
  "databases-10": {
    "prerequisites": ["You know WAL from databases-1.", "You can run shell commands and set environment variables."],
    "sections": [
      {
        "heading": "Logical backups with pg_dump",
        "explanation": "pg_dump exports one database as SQL or a custom archive. Custom format allows parallel restore and selective table recovery with pg_restore. Dumps are consistent snapshots taken without blocking writers, thanks to MVCC. They suit small to medium databases, upgrades and moving data. Restore time grows with size because indexes rebuild; a 500 GB dump is a migration plan, not an incident response.",
        "code": "pg_dump --format=custom --file=app.dump \"$DATABASE_URL\"\npg_restore --list app.dump | head -20\npg_restore --dbname=scratch --table=invoices app.dump",
        "output": "A compressed archive, its contents listing, and one table restored into scratch.",
        "checkpoint": "Predict: does pg_dump lock writers out while it runs? What makes that possible?"
      },
      {
        "heading": "Physical backups and WAL archiving",
        "explanation": "Physical backup copies the data directory, via pg_basebackup or your provider's snapshots, while WAL segments archive continuously to object storage. Together they enable point-in-time recovery: restore the base, replay WAL, stop at a target time, transaction or restore point. Archive lag defines your best RPO; if archiving breaks silently, recovery stops at the gap. Monitor archive success like a production feature.",
        "code": "pg_basebackup --pgdata=/backup/base --format=tar --wal-method=stream\nSHOW archive_mode;\nSELECT archived_count, failed_count, last_archived_time FROM pg_stat_archiver;",
        "output": "A base backup plus archiver health: counts and last success time.",
        "checkpoint": "Predict: archiving failed for 6 hours unnoticed. What is your real RPO now?"
      },
      {
        "heading": "RPO, RTO and retention",
        "explanation": "RPO is acceptable data loss measured in time; RTO is acceptable restore duration. Nightly dumps mean RPO up to 24 hours. Continuous WAL archiving brings RPO to minutes. Retention keeps enough history to recover from slow-discovered corruption or deletions, often 7 to 35 days, with copies offsite and encrypted. Decide numbers from business pain, then engineer and drill to meet them.",
        "code": "-- recovery settings during PITR restore:\n-- restore_command = 'cp /archive/%f %p'\n-- recovery_target_time = '2026-12-14 10:15:00+01'\n-- recovery_target_action = 'promote'",
        "output": "Recovery replays WAL to just before the incident, then promotes the server.",
        "checkpoint": "Predict: a bad DELETE ran at 10:16. Which target time do you choose, and why not later?"
      },
      {
        "heading": "Restore drills, the only proof",
        "explanation": "Schedule drills: restore the latest backup into an isolated environment, run integrity checks and key queries, time every phase, compare against RTO. Test the ugly paths: missing WAL segment, wrong credentials, expired storage keys. Keep runbooks with exact commands and decision points. A backup system whose restore was never timed is a guess wearing a cron job.",
        "code": "createdb scratch_restore\ntime pg_restore --dbname=scratch_restore --jobs=4 app.dump\npsql scratch_restore -c \"SELECT count(*) FROM invoices;\"",
        "output": "Timed restore and a sanity count proving data is queryable.",
        "checkpoint": "Predict: name three failures a drill catches that backup logs never show."
      }
    ],
    "workedExamples": [
      {
        "title": "Recover from a bad DELETE",
        "prompt": "At 10:16 an operator deleted all paid invoices. It is now 11:00. Recover.",
        "reasoning": ["Stop further writes if possible, note the exact time.", "Restore base backup to a new server, replay WAL to 10:15.", "Extract the deleted rows and merge back, or promote the recovered server."],
        "solution": "PITR to just before the DELETE, then copy recovered invoices into production.",
        "result": "Invoices return; legitimate work after 10:16 survives via the merge.",
        "whyItWorks": "WAL replay reaches any moment; selective merge limits blast radius."
      },
      {
        "title": "Spot the mistake: backups on the same disk",
        "prompt": "Nightly dumps sit in /backups on the database server. Disk dies. Verdict?",
        "reasoning": ["Backup and primary share one failure domain.", "Ransomware or accidental deletion takes both.", "No offsite or immutable copy exists."],
        "solution": "Ship backups to separate object storage with versioning or immutability, encrypted, different credentials.",
        "result": "Server loss becomes an inconvenience, not extinction.",
        "whyItWorks": "Backups must survive the failures they protect against."
      },
      {
        "title": "Choose a strategy by size and RPO",
        "prompt": "A 2 GB database tolerates 1 hour data loss; a 2 TB one tolerates 5 minutes.",
        "reasoning": ["Small database: hourly pg_dump restores in minutes.", "Large database: dump restore takes hours, breaking RTO.", "Large needs base backups plus continuous WAL."],
        "solution": "Logical dumps for the small system; physical plus WAL archiving for the large.",
        "result": "Each meets its RPO and RTO without overbuilding.",
        "whyItWorks": "Strategy follows recovery objectives, not fashion."
      }
    ],
    "guided": [
      {
        "prompt": "Write a backup plan for a school fees system: RPO, RTO, method, retention, storage, drill schedule. Justify each number.",
        "hints": ["Fees data is money: data loss tolerance is low.", "Term-time downtime tolerance is hours at most.", "Drills must be calendared, not aspirational."],
        "solution": "RPO 15 minutes via WAL archiving, RTO 2 hours, daily base backup, 35-day retention offsite encrypted, monthly timed restore drill with row-count checks.",
        "explanation": "Numbers first, mechanism second, proof by drill always."
      }
    ],
    "misconceptions": [
      "A replica is not a backup: deletions and corruption replicate faithfully.",
      "Backup success logs prove files were written, not that restores work.",
      "pg_dump of a huge database is not a fast restore plan; indexes rebuild from scratch."
    ],
    "transfer": "For a database you depend on, write its current real RPO and RTO based on evidence, not intention. Name the gap.",
    "recap": [
      "Logical dumps suit small systems and selective restore.",
      "Base backup plus archived WAL enables point-in-time recovery.",
      "RPO is data loss tolerance; RTO is restore time tolerance.",
      "Timed restore drills are the only proof backups work."
    ],
    "practice": [
      { "prompt": "Why is a replica not a backup?", "solution": "It mirrors mistakes instantly and keeps no history to return to." },
      { "prompt": "pg_restore --list does what?", "solution": "Lists archive contents without restoring, for selective recovery planning." },
      { "prompt": "Archive gap in WAL means recovery stops where?", "solution": "At the last contiguous segment before the gap." },
      { "prompt": "Retention of 35 days protects against what?", "solution": "Slowly discovered corruption or deletion needing an older recovery point." },
      { "prompt": "First action after a catastrophic DELETE?", "solution": "Note the time, preserve WAL, and restore to just before it in isolation." }
    ]
  },
  "databases-11": {
    "prerequisites": ["You know each connection is a backend process.", "You understand transactions and idle snapshots."],
    "sections": [
      {
        "heading": "Why connections are expensive",
        "explanation": "Postgres forks a backend process per connection, each with memory for work_mem, caches and state. A few hundred active backends can saturate CPU through context switching while each runs a simple query. Serverless and many-instance apps multiply connections brutally: 50 instances times a pool of 20 is 1000 backends. max_connections is a ceiling to stay far below, not a target.",
        "code": "SHOW max_connections;\nSELECT state, count(*) FROM pg_stat_activity GROUP BY state;\nSELECT count(*) FROM pg_stat_activity WHERE state = 'active';",
        "output": "Connection ceiling, sessions by state, and how many are truly running queries.",
        "checkpoint": "Predict: 800 connections, 12 active. Is the database busy or just crowded?"
      },
      {
        "heading": "Pool sizing from capacity",
        "explanation": "Useful concurrency relates to CPU cores and how much queries wait on disk. A common starting point is roughly cores times two plus a small allowance for disk spindles, then measure. Beyond that, extra backends queue inside Postgres instead of in your pool, slower and less visible. A small pool with an honest queue gives predictable latency; timeouts on queue wait shed load before collapse.",
        "code": "-- PgBouncer configuration essentials\n-- pool_mode = transaction\n-- default_pool_size = 20\n-- max_client_conn = 1000\n-- query_wait_timeout = 10",
        "output": "One thousand clients share twenty server connections, waiting at most ten seconds.",
        "checkpoint": "Predict: doubling pool size from 20 to 40 on 4 cores: throughput doubles, flat, or worse?"
      },
      {
        "heading": "PgBouncer modes and their trade-offs",
        "explanation": "Session mode lends a server connection for the whole client session: fully compatible, weak pooling. Transaction mode lends per transaction: strong pooling, but session features break, including SET without LOCAL, session advisory locks, LISTEN, and prepared statements unless the pooler tracks them. Statement mode forbids multi-statement transactions entirely. Choose transaction mode and audit your code for session assumptions, including ORM behaviour.",
        "code": "BEGIN;\nSELECT set_config('app.tenant_id', '42', true); -- transaction-local: safe\nSELECT * FROM invoices;\nCOMMIT;",
        "output": "Tenant context scoped to the transaction, correct under transaction pooling.",
        "checkpoint": "Predict: which breaks under transaction pooling, SET LOCAL or plain SET? Why?"
      },
      {
        "heading": "Leaks: idle in transaction and friends",
        "explanation": "A session idle in transaction holds locks and a snapshot, blocks vacuum, and in session pooling wastes a server connection. Causes: forgotten COMMIT, app waiting on user input mid-transaction, exceptions skipping rollback. Defences: idle_in_transaction_session_timeout, statement_timeout, and pool-side server lifetime limits. Monitor pg_stat_activity by state and application_name so leaks have owners.",
        "code": "SELECT pid, application_name, state, now() - xact_start AS txn_age, query\nFROM pg_stat_activity\nWHERE state = 'idle in transaction'\nORDER BY txn_age DESC;",
        "output": "Leaked transactions listed oldest first with the app responsible.",
        "checkpoint": "Predict: why does an idle-in-transaction session block vacuum even doing nothing?"
      }
    ],
    "workedExamples": [
      {
        "title": "Fix serverless connection storms",
        "prompt": "A serverless API opens a pool per instance; Postgres hits max_connections at peak.",
        "reasoning": ["Instances scale horizontally, each with its own pool.", "Total backends explode beyond database capacity.", "A central pooler caps server connections regardless of instances."],
        "solution": "Put PgBouncer in transaction mode between functions and Postgres; set small client pools.",
        "result": "Peak traffic queues briefly instead of erroring on connection limits.",
        "whyItWorks": "Pooling decouples client count from backend count."
      },
      {
        "title": "Spot the mistake: pool size equals users",
        "prompt": "A team sets pool size 500 because 500 users are online. What goes wrong?",
        "reasoning": ["Users mostly think; queries run for milliseconds.", "500 backends thrash CPU and memory under load.", "Latency rises for everyone, worst at peak."],
        "solution": "Size from cores and measured query time; let requests queue in the pool.",
        "result": "Fewer backends, lower latency, visible queueing.",
        "whyItWorks": "Databases execute with cores, not with user counts."
      },
      {
        "title": "Hunt the connection leak",
        "prompt": "Connections climb all day and reset only on deploy. Diagnose.",
        "reasoning": ["Group pg_stat_activity by application_name and state.", "Idle sessions growing means clients never release.", "Check error paths that skip pool release or rollback."],
        "solution": "SELECT application_name, state, count(*) FROM pg_stat_activity GROUP BY 1, 2 ORDER BY 3 DESC;",
        "result": "The leaking service and state are identified for a code fix.",
        "whyItWorks": "Leaks are accounting problems; count by owner and state."
      }
    ],
    "guided": [
      {
        "prompt": "Your database has 8 cores, queries average 5 ms, peak demand 4000 queries per second. Estimate needed concurrency and propose pool settings.",
        "hints": ["Concurrency equals throughput times latency: 4000 times 0.005.", "Add headroom, not multiples.", "Queue timeout should shed load, not hang requests."],
        "solution": "About 20 concurrent queries; pool size 25 to 30, max_client_conn in the thousands, query_wait_timeout a few seconds.",
        "explanation": "Little's law sizes pools from measured load, not guesses."
      }
    ],
    "misconceptions": [
      "Raising max_connections does not create capacity; it admits more thrashing.",
      "A pool in every app instance is not pooling at database scale.",
      "Idle connections are not free: memory, snapshots and lock risk ride along."
    ],
    "transfer": "Count worst-case backends for a system you know: instances times pool size. Compare with cores and state the fix.",
    "recap": [
      "Backends are processes; hundreds active already saturate CPU.",
      "Size pools from cores and query latency; queue visibly.",
      "Transaction pooling is strongest but breaks session features.",
      "Idle-in-transaction leaks block vacuum; time them out and monitor."
    ],
    "practice": [
      { "prompt": "50 instances, pool 10 each: worst-case backends?", "solution": "500 direct connections, before admin and replica sessions." },
      { "prompt": "Which PgBouncer mode forbids multi-statement transactions?", "solution": "Statement mode; transaction mode allows them within one transaction." },
      { "prompt": "SET LOCAL versus SET under transaction pooling?", "solution": "SET LOCAL is transaction-scoped and safe; plain SET may land on a shared connection and leak." },
      { "prompt": "What timeout kills idle-in-transaction sessions?", "solution": "idle_in_transaction_session_timeout." },
      { "prompt": "Queue wait timeout protects against what?", "solution": "Unbounded queueing during overload; requests fail fast instead of piling up." }
    ]
  },
  "databases-12": {
    "prerequisites": ["You can query and update Postgres confidently.", "You know Redis basics: GET, SET with expiry, DEL."],
    "sections": [
      {
        "heading": "Cache-aside, the default pattern",
        "explanation": "The application checks Redis first. Hit: return. Miss: read Postgres, store the value with a TTL, return. Writes go to Postgres, then delete the key. Cache-aside keeps Postgres as source of truth and Redis as disposable acceleration; flushing Redis costs performance, not data. Choose keys that name entity and version, like product:v2:42, so format changes roll out by key change.",
        "code": "GET product:v2:42\n-- miss, so:\nSELECT id, name, price FROM products WHERE id = 42;\nSET product:v2:42 '{\"id\":42,\"price\":2500}' EX 300",
        "output": "First read fills the cache for 300 seconds; later reads hit Redis.",
        "checkpoint": "Predict: Redis restarts empty during peak. What hits Postgres, and what saves it?"
      },
      {
        "heading": "Invalidation order and TTL honesty",
        "explanation": "Invalidate after commit: update Postgres, commit, then DEL the key. Deleting before commit lets a concurrent reader refill the cache with pre-update data, which then lives for a full TTL. TTL is your staleness bound when invalidation is missed, so set it from business tolerance: product prices minutes, permissions seconds or never cached. Add random jitter so keys set together do not expire together.",
        "code": "BEGIN;\nUPDATE products SET price = 2500 WHERE id = 42;\nCOMMIT;\nDEL product:v2:42\n-- next read repopulates with the new price",
        "output": "Cache cleared only after the new price is durable and visible.",
        "checkpoint": "Predict: DEL runs, then a reader refills, then COMMIT lands. What price is cached?"
      },
      {
        "heading": "Stampedes, hot keys and negative caching",
        "explanation": "When a hot key expires, hundreds of requests miss simultaneously and hammer Postgres with the same query: a stampede. Defences: a short lock so one request rebuilds while others wait or serve stale, probabilistic early refresh, or single-flight in the app. Negative caching stores not-found answers briefly so repeated lookups for missing ids skip the database. Hot keys also concentrate on one Redis node; replicate or split if measured.",
        "code": "SET lock:product:42 token NX EX 5\n-- only the winner rebuilds; others wait or serve stale\nSET product:missing:9999 'null' EX 30",
        "output": "One rebuild lock held briefly; missing product cached as null for 30 seconds.",
        "checkpoint": "Predict: why must the rebuild lock itself have an expiry?"
      },
      {
        "heading": "What not to cache, and eviction reality",
        "explanation": "Do not cache what must be exact at decision time: balances before debit, seat counts before booking, permission checks after revocation. Cache reads that tolerate bounded staleness. Redis evicts under memory pressure by policy such as allkeys-lru; a cache must survive eviction gracefully, which cache-aside does. If losing Redis loses data, you built a second database without backups: stop and redesign.",
        "code": "SELECT balance FROM accounts WHERE id = 1 FOR UPDATE;\n-- money decisions read Postgres, never a cached balance\nINFO memory\nCONFIG GET maxmemory-policy",
        "output": "Authoritative balance under lock; Redis memory and eviction policy inspected.",
        "checkpoint": "Predict: cached permission says admin for 5 minutes after revocation. Acceptable?"
      }
    ],
    "workedExamples": [
      {
        "title": "Cache a product catalogue",
        "prompt": "Product pages read 100 times per write. Design the cache.",
        "reasoning": ["Cache-aside per product with 5 minute TTL plus jitter.", "Writes update Postgres, commit, delete key.", "Catalogue lists cache separately with shorter TTL."],
        "solution": "GET product:v2:{id}; on miss fill from Postgres; DEL after every committed update.",
        "result": "Read load on Postgres collapses; staleness bounded by invalidation plus TTL.",
        "whyItWorks": "Read-heavy, staleness-tolerant data is caching's home ground."
      },
      {
        "title": "Spot the mistake: write-through to Redis only",
        "prompt": "Sessions and carts live only in Redis with no persistence. Redis restarts. Result?",
        "reasoning": ["Memory-only storage loses everything on restart or eviction.", "Users log out and carts vanish mid-checkout.", "No backup or replay exists."],
        "solution": "Persist carts in Postgres, cache reads in Redis; sessions need persistence or re-login tolerance by design.",
        "result": "Redis loss becomes a slow hour, not data loss.",
        "whyItWorks": "Caches must be disposable; sources of truth must be durable."
      },
      {
        "title": "Survive a flash sale hot key",
        "prompt": "One product key gets 5000 reads per second and expires mid-sale.",
        "reasoning": ["Expiry triggers a stampede onto Postgres.", "Early refresh before expiry avoids the cliff.", "A rebuild lock caps database queries at one."],
        "solution": "Probabilistic early expiration plus SET NX rebuild lock; serve stale while rebuilding.",
        "result": "Postgres sees one rebuild query; shoppers see continuous responses.",
        "whyItWorks": "Coordination turns a thundering herd into a single fetch."
      }
    ],
    "guided": [
      {
        "prompt": "Design caching for user profiles shown on every page, updated rarely, where stale names for a minute are fine but stale roles are not.",
        "hints": ["Split profile display data from authorisation data.", "Cache display fields with TTL and invalidation on update.", "Read roles from Postgres or a very short TTL with explicit invalidation."],
        "solution": "Cache profile:v1:{id} for 300s with jitter, DEL on profile update; roles checked in Postgres per sensitive action.",
        "explanation": "Different staleness tolerances deserve different caching decisions."
      }
    ],
    "misconceptions": [
      "Caching does not fix a slow query for the first reader; it hides it from the rest.",
      "Deleting the key before commit can cache stale data for a full TTL.",
      "Redis persistence options do not make it a transactional source of truth."
    ],
    "transfer": "Pick three reads in your app. For each state staleness tolerance, pattern, TTL and invalidation trigger, or why no cache.",
    "recap": [
      "Cache-aside: miss fills, write commits then deletes the key.",
      "TTL bounds staleness; jitter prevents synchronised expiry.",
      "Locks and early refresh stop stampedes; cache negatives briefly.",
      "Never cache exactness-critical decisions; caches must be disposable."
    ],
    "practice": [
      { "prompt": "Why version cache keys like product:v2:42?", "solution": "Format changes deploy by switching key version; old keys expire naturally." },
      { "prompt": "Negative caching guards against what?", "solution": "Repeated database lookups for ids that do not exist." },
      { "prompt": "allkeys-lru eviction means what for your design?", "solution": "Any key may vanish under memory pressure; misses must always be handled." },
      { "prompt": "Correct invalidation order in one line?", "solution": "Update database, commit, then delete cache key." },
      { "prompt": "When is write-behind caching dangerous?", "solution": "Writes acknowledge before reaching the database; a crash loses accepted data." }
    ]
  },
  "databases-13": {
    "prerequisites": ["You can create indexes, including expression indexes.", "You know generated columns exist in Postgres."],
    "sections": [
      {
        "heading": "Lexemes, stemming and configurations",
        "explanation": "to_tsvector parses text into lexemes: normalised word forms with positions. The english configuration stems running, runs and ran toward run, drops stop words like the, and lowercases. Queries become tsquery values combined with AND, OR, NOT and phrase operators. The @@ operator tests match. Choosing the right language configuration matters: stemming rules and stop words differ per language, and simple configuration skips stemming entirely.",
        "code": "SELECT to_tsvector('english', 'Running databases index quickly');\nSELECT to_tsvector('english', 'Running fast') @@ to_tsquery('english', 'run');",
        "output": "Lexemes like 'databas', 'index', 'quickli', 'run' with positions; the match returns true.",
        "checkpoint": "Predict: does 'database' match a document containing only 'databases'? Why?"
      },
      {
        "heading": "Generated vector column plus GIN",
        "explanation": "Store the vector in a generated column so it updates with the row automatically and can never drift. A GIN index maps each lexeme to rows containing it, making @@ lookups fast on large tables. Weight fields: title weight A, body weight B, so ranking prefers title matches. Building GIN on a huge table should use CREATE INDEX CONCURRENTLY in production.",
        "code": "ALTER TABLE articles ADD COLUMN search_vector tsvector\n  GENERATED ALWAYS AS (\n    setweight(to_tsvector('english', coalesce(title, '')), 'A') ||\n    setweight(to_tsvector('english', coalesce(body, '')), 'B')\n  ) STORED;\nCREATE INDEX articles_search_idx ON articles USING gin (search_vector);",
        "output": "Every article carries a weighted search vector, indexed for instant matching.",
        "checkpoint": "Predict: editing an article title updates the vector how, with no app code?"
      },
      {
        "heading": "Safe queries and ranking",
        "explanation": "Never feed raw user text to to_tsquery; punctuation raises syntax errors and operators surprise. websearch_to_tsquery accepts familiar syntax: quoted phrases, OR, and minus for exclusion, and never errors on odd input. Rank matches with ts_rank_cd, which rewards cover density and field weights. Always LIMIT; ranking a million matches to show ten still costs. Combine rank with recency when freshness matters.",
        "code": "SELECT id, title, ts_rank_cd(search_vector, q) AS rank\nFROM articles, websearch_to_tsquery('english', '\"database indexing\" -mysql') q\nWHERE search_vector @@ q\nORDER BY rank DESC, created_at DESC\nLIMIT 20;",
        "output": "Phrase matches excluding mysql, best first, capped at twenty rows.",
        "checkpoint": "Predict: user types 'rock & roll !!!' into to_tsquery versus websearch_to_tsquery. Outcomes?"
      },
      {
        "heading": "Trigrams for typos and substrings",
        "explanation": "Full-text search matches whole lexemes, not typos or substrings. The pg_trgm extension indexes three-character slices, enabling similarity search and fast LIKE '%term%' through a GIN trigram index. Use similarity() or the % operator with a threshold for did-you-mean behaviour. Combine both: full-text for ranked document search, trigram for names, codes and fuzzy matching. Extensions need CREATE EXTENSION once per database.",
        "code": "CREATE EXTENSION IF NOT EXISTS pg_trgm;\nCREATE INDEX articles_title_trgm_idx ON articles USING gin (title gin_trgm_ops);\nSELECT title, similarity(title, 'databse indexing') AS score\nFROM articles WHERE title % 'databse indexing'\nORDER BY score DESC LIMIT 5;",
        "output": "Near-miss titles ranked by trigram similarity despite the typo.",
        "checkpoint": "Predict: searching 'data' inside 'database': full-text or trigram, and why?"
      }
    ],
    "workedExamples": [
      {
        "title": "Search help articles end to end",
        "prompt": "Users search help docs; title matches must outrank body matches.",
        "reasoning": ["Generated vector weights title A, body B.", "GIN index serves @@ matching.", "websearch_to_tsquery parses input; ts_rank_cd orders."],
        "solution": "The generated column, GIN index and ranked query from the sections above, unchanged.",
        "result": "Fast, ranked, typo-tolerant-enough search with no external service.",
        "whyItWorks": "Weights encode importance; GIN encodes speed; ranking encodes relevance."
      },
      {
        "title": "Spot the mistake: LIKE everywhere",
        "prompt": "Search uses WHERE body ILIKE '%term%' on 5 million rows and times out.",
        "reasoning": ["Leading wildcard defeats B-tree indexes.", "Every query scans and substring-matches all text.", "No stemming, ranking or phrase support exists."],
        "solution": "Add tsvector plus GIN for word search; trigram GIN if substring search is truly required.",
        "result": "Milliseconds instead of timeouts, with relevance ranking.",
        "whyItWorks": "Inverted indexes answer term lookups without reading every document."
      },
      {
        "title": "Highlight matched terms",
        "prompt": "Show search snippets with matched words marked.",
        "reasoning": ["ts_headline takes the original text and the query.", "Options control markers and fragment length.", "Apply it only to the limited result page, not all matches."],
        "solution": "SELECT ts_headline('english', body, q, 'StartSel=<b>, StopSel=</b>, MaxWords=25') FROM articles, websearch_to_tsquery('english', $1) q WHERE search_vector @@ q LIMIT 20;",
        "result": "Snippets with bolded matches for the twenty shown results.",
        "whyItWorks": "Headline generation is per-row work; LIMIT first keeps it cheap."
      }
    ],
    "guided": [
      {
        "prompt": "Build search for course titles and descriptions: weighted vector, GIN index, safe query parsing, ranked top 10.",
        "hints": ["Title weight A, description weight B, coalesce nulls.", "Generated column keeps the vector in sync.", "websearch_to_tsquery plus ts_rank_cd plus LIMIT 10."],
        "solution": "ALTER TABLE courses ADD COLUMN search_vector tsvector GENERATED ALWAYS AS (setweight(to_tsvector('english', coalesce(title,'')), 'A') || setweight(to_tsvector('english', coalesce(description,'')), 'B')) STORED; CREATE INDEX ON courses USING gin (search_vector); then query with websearch_to_tsquery and ts_rank_cd.",
        "explanation": "Same proven shape as articles; only table and field names change."
      }
    ],
    "misconceptions": [
      "Full-text search is not substring search; lexemes match whole normalised words.",
      "to_tsquery on raw user input is a syntax-error generator; use websearch_to_tsquery.",
      "A GIN index makes matching fast, but ranking unlimited matches still costs; LIMIT."
    ],
    "transfer": "Find a LIKE-based search you own. Decide full-text, trigram, or both, and write the index and query.",
    "recap": [
      "tsvector holds stemmed lexemes; tsquery expresses the search; @@ matches.",
      "Generated weighted vector plus GIN index is the standard shape.",
      "websearch_to_tsquery parses safely; ts_rank_cd ranks; always LIMIT.",
      "pg_trgm adds typo and substring matching where lexemes cannot."
    ],
    "practice": [
      { "prompt": "What does setweight 'A' versus 'B' change?", "solution": "Ranking weight: A matches count more than B in ts_rank calculations." },
      { "prompt": "Why coalesce title and body in the vector expression?", "solution": "to_tsvector of NULL is NULL, and NULL concatenated with a vector yields NULL, losing the row." },
      { "prompt": "Phrase search operator in tsquery?", "solution": "The <-> followed-by operator; websearch syntax uses quoted phrases." },
      { "prompt": "Which index opclass enables trigram LIKE acceleration?", "solution": "gin_trgm_ops on a GIN index from the pg_trgm extension." },
      { "prompt": "When is an external search engine justified?", "solution": "Faceting at scale, complex relevance tuning, or search load needing isolation from the primary." }
    ]
  },
  "databases-14": {
    "prerequisites": ["You have covered indexing, pooling, caching and backups.", "You can explain replication lag and partition keys in plain words."],
    "sections": [
      {
        "heading": "Scale in the right order",
        "explanation": "Most scaling emergencies are one bad plan, a missing index, or connection overload, all cheaper than new architecture. Order: fix queries and indexes, pooling, cache hot reads, archive cold data, replicas, partitioning, sharding only with evidence. A bigger machine is legitimate too. Measure what saturates: CPU, IO, locks or connections.",
        "code": "SELECT query, calls, mean_exec_time, rows\nFROM pg_stat_statements\nORDER BY total_exec_time DESC LIMIT 10;",
        "output": "The queries consuming the most total time: your real scaling targets. Needs pg_stat_statements enabled.",
        "checkpoint": "Predict: one query is 60 percent of total time. Replicas or an index first?"
      },
      {
        "heading": "Read replicas and replication lag",
        "explanation": "Streaming replication ships WAL to replicas that replay it, serving reads and standing by for failover. Default is asynchronous: the primary commits without waiting, so replicas lag by milliseconds to minutes under load. Route tolerant reads, reports and search to replicas; keep read-your-writes flows on the primary or wait for a replay position. Synchronous replication trades commit latency for zero-loss failover.",
        "code": "SELECT client_addr, state, sync_state,\n       pg_wal_lsn_diff(pg_current_wal_lsn(), replay_lsn) AS lag_bytes\nFROM pg_stat_replication;",
        "output": "Each replica's state and how far its replay trails the primary.",
        "checkpoint": "Predict: user updates profile, page reloads from a replica, old name shows. Bug or lag?"
      },
      {
        "heading": "Partitioning huge tables",
        "explanation": "Declarative partitioning splits a table by range, list or hash of a key. Queries filtering on the key prune to matching partitions; dropping an old month partition is instant compared with deleting millions of rows. Indexes and constraints must include the partition key, and unique constraints can only span partitions when the key is included. Partition for manageability and pruning, not as a magic speed switch.",
        "code": "CREATE TABLE events (\n  id bigint GENERATED ALWAYS AS IDENTITY,\n  created_at timestamptz NOT NULL,\n  payload jsonb NOT NULL,\n  PRIMARY KEY (created_at, id)\n) PARTITION BY RANGE (created_at);\nCREATE TABLE events_2026_12 PARTITION OF events\n  FOR VALUES FROM ('2026-12-01') TO ('2027-01-01');",
        "output": "A monthly partitioned events table; December queries touch one partition.",
        "checkpoint": "Predict: query without a created_at filter on 36 partitions does what?"
      },
      {
        "heading": "Sharding, and the capstone standard",
        "explanation": "Sharding splits data across servers by a shard key, usually tenant. It multiplies write capacity, but cross-shard joins, transactions and uniqueness become application problems. Choose it only when one primary cannot hold writes or data. The capstone assembles everything: schema, indexes, RLS, migrations, backups, pooling, caching, scaling.",
        "code": "-- capstone checklist query: biggest tables and index usage\nSELECT relname, pg_size_pretty(pg_total_relation_size(relid)) AS total\nFROM pg_stat_user_tables ORDER BY pg_total_relation_size(relid) DESC LIMIT 10;",
        "output": "Largest tables by total size including indexes: where scaling pressure lives.",
        "checkpoint": "Predict: name two guarantees you lose the day you shard by tenant."
      }
    ],
    "workedExamples": [
      {
        "title": "Relieve a read-heavy primary",
        "prompt": "Reports and dashboards saturate the primary; writes are light. Scale reads.",
        "reasoning": ["Confirm with pg_stat_statements which queries dominate.", "Add a replica and route reports there.", "Keep transactional reads on the primary to avoid lag surprises."],
        "solution": "One async replica for analytics, connection strings split by workload, lag monitored with alerts.",
        "result": "Primary CPU drops; dashboards tolerate seconds of lag.",
        "whyItWorks": "Read scaling works when staleness tolerance is explicit per workload."
      },
      {
        "title": "Spot the mistake: sharding at 10 GB",
        "prompt": "A startup shards across 8 servers at 10 GB total and drowns in complexity.",
        "reasoning": ["One modern server handles terabytes and high write rates.", "Cross-shard features now need app-level joins and sagas.", "No measured bottleneck justified the split."],
        "solution": "Consolidate to one primary with pooling, indexes and a replica; revisit sharding with evidence.",
        "result": "Guarantees return; operations simplify; performance improves.",
        "whyItWorks": "Architecture must follow measured limits, not anticipated fame."
      },
      {
        "title": "Archive by partition drop",
        "prompt": "Events older than 13 months must go; DELETE takes hours and bloats the table.",
        "reasoning": ["Monthly range partitions isolate old data physically.", "Detach the old partition, archive it, then drop.", "No row-by-row delete, minimal vacuum debt."],
        "solution": "ALTER TABLE events DETACH PARTITION events_2025_11; then archive and DROP TABLE events_2025_11;",
        "result": "Retention enforced in seconds with no table bloat.",
        "whyItWorks": "Partitioning turns bulk deletion into metadata operations."
      }
    ],
    "guided": [
      {
        "prompt": "Capstone: design multi-tenant invoicing for 50 million invoices. Deliver schema, three justified indexes, RLS policy, migration approach, backup objectives, pooling and scaling path.",
        "hints": ["Tenant-first composite keys and indexes; RLS with app role and FORCE.", "Indexes: tenant plus status plus due date; tenant plus created_at; partial open-invoice index.", "Expand and contract migrations; PITR backups; PgBouncer transaction mode; replica for reports; partition invoices by month only if pruning and retention demand it."],
        "solution": "invoices(tenant_id, id, customer_id, status CHECK, amount numeric, due_at, created_at, PRIMARY KEY (tenant_id, id)); indexes on (tenant_id, status, due_at), (tenant_id, created_at DESC), partial (tenant_id, due_at) WHERE status='open'; RLS tenant policy; RPO 15 minutes, RTO 2 hours; pool 25 transaction mode; read replica for reporting; monthly partitioning deferred until retention pain is measured.",
        "explanation": "Every earlier lesson appears once, justified by a query, risk or objective."
      }
    ],
    "misconceptions": [
      "Replicas scale reads, not writes; the primary still takes every write.",
      "Partitioning does not speed queries that ignore the partition key.",
      "Sharding is an operations and correctness commitment, not a performance toggle."
    ],
    "transfer": "Write the scaling ladder for a system you know, with the measured trigger that would justify each next rung.",
    "recap": [
      "Fix plans, indexes and pooling before new architecture.",
      "Async replicas serve tolerant reads; lag breaks naive read-your-writes.",
      "Partitioning prunes and makes retention cheap; key must be in filters.",
      "Sharding last, with evidence, accepting lost cross-shard guarantees."
    ],
    "practice": [
      { "prompt": "Synchronous replication trades what for what?", "solution": "Commit latency for zero data loss on failover." },
      { "prompt": "Why must unique indexes on partitioned tables include the partition key?", "solution": "Uniqueness is enforced per partition; including the key makes it globally meaningful." },
      { "prompt": "Read-your-writes on a replica: two safe approaches?", "solution": "Read from primary after writes, or wait until replica replay passes the write LSN." },
      { "prompt": "First evidence to gather before scaling anything?", "solution": "pg_stat_statements totals plus resource saturation: CPU, IO, locks, connections." },
      { "prompt": "Partition pruning requires what in the query?", "solution": "A filter on the partition key the planner can evaluate." },
      { "prompt": "Name the capstone layers in order.", "solution": "Schema and constraints, indexes, RLS, migrations, backups, pooling, caching, search, then replication and partitioning." }
    ]
  }
};
