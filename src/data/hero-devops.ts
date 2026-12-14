import type { AcademicLesson } from "./academic-lessons";
import type { DeepLesson } from "./deep-lessons";

export const DEVOPS_LESSONS: AcademicLesson[] = [
  {
    "id": "devops-1",
    "courseId": "company-server-devops",
    "module": 1,
    "title": "Linux basics: users, groups and permissions without fear",
    "outcome": "Create a named deploy user, read permission strings, and grant the least access a company server needs.",
    "minutes": 60,
    "lesson": "A Linux server is shared by named users and groups, and every file says who may read, write or execute it. For a Nigerian company server, this separation stops one careless account from changing the website, the database files and the backups at once. You will use sudo for single administrator commands instead of living as root, the all-powerful account. Least privilege means each person and service gets only the access its job requires, nothing extra for convenience.",
    "example": "id deploy\nls -l /srv/company/app.env\n# -rw-r----- 1 deploy www-data 412 May 4 09:10 app.env",
    "task": "On a practice server or virtual machine, create user deploy, add it to a company group, make /srv/company, set ownership, create a file with mode 640, and prove another ordinary user cannot read it.",
    "questions": [
      {
        "prompt": "In -rw-r-----, who can write the file?",
        "options": [
          "Everyone",
          "Only the owner",
          "Only the group",
          "Nobody"
        ],
        "answer": 1,
        "why": "The first triad rw- is the owner; group has r-- and others have ---."
      },
      {
        "prompt": "What does chmod 640 mean?",
        "options": [
          "Owner read/write, group read, others none",
          "Everyone read/write",
          "Owner execute only",
          "Group write only"
        ],
        "answer": 0,
        "why": "6 is read plus write, 4 is read, 0 is no access."
      },
      {
        "prompt": "Why prefer sudo over logging in as root all day?",
        "options": [
          "It is faster",
          "Commands are attributable and limited to when needed",
          "Root cannot edit files",
          "Sudo removes passwords"
        ],
        "answer": 1,
        "why": "Sudo gives temporary elevation with an audit trail."
      }
    ],
    "terms": [
      "User",
      "Group",
      "Root",
      "Sudo",
      "Permission mode",
      "Ownership"
    ]
  },
  {
    "id": "devops-2",
    "courseId": "company-server-devops",
    "module": 2,
    "title": "SSH keys and hardening: the front door of the server",
    "outcome": "Log in with an Ed25519 key, keep a rescue session open, and disable password and root SSH login safely.",
    "minutes": 60,
    "lesson": "SSH, Secure Shell, is how you administer a remote server over an encrypted connection. A key pair proves identity without sending a password: the private key stays on your laptop, the public key sits on the server. For a Nigerian company whose staff may work from home networks and shared offices, keys plus disabled password login remove the constant guessing attacks every public server receives. Hardening must be sequenced so you never lock yourself out.",
    "example": "ssh-keygen -t ed25519 -a 64 -f ~/.ssh/company_prod\nssh-copy-id -i ~/.ssh/company_prod.pub deploy@203.0.113.10\nssh -i ~/.ssh/company_prod deploy@203.0.113.10",
    "task": "Create a named key, install the public half for deploy, prove a second terminal can log in, then harden sshd, test the config, reload, and prove password login is refused.",
    "questions": [
      {
        "prompt": "Which half of the key pair goes on the server?",
        "options": [
          "Private key",
          "Public key",
          "Both",
          "The passphrase"
        ],
        "answer": 1,
        "why": "Only the public key is installed; the private key never leaves your machine."
      },
      {
        "prompt": "Before disabling password login you must...",
        "options": [
          "Reboot first",
          "Prove key login works in a second terminal and keep one session open",
          "Delete root",
          "Change the port"
        ],
        "answer": 1,
        "why": "A tested second session prevents lockout."
      },
      {
        "prompt": "Which command checks sshd configuration syntax?",
        "options": [
          "sshd -t",
          "ssh --check",
          "systemctl test ssh",
          "nginx -t"
        ],
        "answer": 0,
        "why": "sshd -t validates the server config before reload."
      }
    ],
    "terms": [
      "SSH",
      "Key pair",
      "Public key",
      "Private key",
      "sshd",
      "Passphrase"
    ]
  },
  {
    "id": "devops-3",
    "courseId": "company-server-devops",
    "module": 3,
    "title": "Processes and systemd: keeping the app alive",
    "outcome": "Inspect processes and ports, write a systemd unit, and read logs to prove a service restarts after failure and reboot.",
    "minutes": 65,
    "lesson": "A process is a running program with an identity, memory and open network ports. systemd is the service manager that starts programs at boot, restarts them after crashes and collects their logs. A Nigerian company app cannot depend on someone leaving a terminal open in the office; power cuts and reboots happen. A proper unit file states the user, working directory, start command and restart policy so the service returns by itself and its history is readable.",
    "example": "[Unit]\nDescription=Company API\nAfter=network.target\n[Service]\nUser=deploy\nWorkingDirectory=/srv/company\nExecStart=/usr/bin/node server.js\nRestart=on-failure\n[Install]\nWantedBy=multi-user.target",
    "task": "Run a small server by hand, find its process and port, stop it politely, then install it as a systemd service, enable it, kill its main process, and watch systemd restart it.",
    "questions": [
      {
        "prompt": "What does systemctl enable do?",
        "options": [
          "Starts it now only",
          "Marks it to start at boot",
          "Deletes logs",
          "Opens a port"
        ],
        "answer": 1,
        "why": "Enable creates the boot link; start runs it now."
      },
      {
        "prompt": "Which command follows service logs?",
        "options": [
          "journalctl -u company-api -f",
          "tail /etc/passwd",
          "ps -f",
          "systemctl log"
        ],
        "answer": 0,
        "why": "journalctl reads the systemd journal for that unit."
      },
      {
        "prompt": "Why try SIGTERM before SIGKILL?",
        "options": [
          "TERM is faster",
          "TERM lets the process clean up and finish work",
          "KILL is polite",
          "TERM restarts it"
        ],
        "answer": 1,
        "why": "Graceful shutdown protects in-flight requests and data."
      }
    ],
    "terms": [
      "Process",
      "PID",
      "systemd",
      "Unit file",
      "Journal",
      "Signal"
    ]
  },
  {
    "id": "devops-4",
    "courseId": "company-server-devops",
    "module": 4,
    "title": "Nginx reverse proxy: one public door, app safely behind",
    "outcome": "Configure nginx to receive public traffic and forward it to an app listening only on localhost, with correct headers and logs.",
    "minutes": 60,
    "lesson": "Nginx is a fast web server that can also act as a reverse proxy: it accepts public requests and forwards them to your application running privately on the same machine. Customers in Nigeria see one clean domain on ports 80 and 443, while the app listens on 127.0.0.1:3000 where the internet cannot reach it directly. Nginx also serves static files, limits request sizes and writes access logs that later explain traffic and attacks.",
    "example": "server {\n  listen 80;\n  server_name app.example.ng;\n  location / {\n    proxy_pass http://127.0.0.1:3000;\n    proxy_set_header Host $host;\n    proxy_set_header X-Forwarded-Proto $scheme;\n  }\n}",
    "task": "Run an app on port 3000, write an nginx site for a test domain, test and reload nginx, request the page through nginx, and find your request in the access log.",
    "questions": [
      {
        "prompt": "In proxy_pass http://127.0.0.1:3000, who connects to port 3000?",
        "options": [
          "The customer browser",
          "Nginx on the same server",
          "The database",
          "DNS"
        ],
        "answer": 1,
        "why": "Nginx forwards the request locally; browsers only talk to nginx."
      },
      {
        "prompt": "Which command validates nginx config?",
        "options": [
          "nginx -t",
          "nginx --check-config",
          "systemctl test nginx",
          "curl -t"
        ],
        "answer": 0,
        "why": "nginx -t tests syntax and referenced files."
      },
      {
        "prompt": "Why pass X-Forwarded-Proto?",
        "options": [
          "For speed",
          "So the app knows the original request used http or https",
          "To compress",
          "For DNS"
        ],
        "answer": 1,
        "why": "Apps need the original scheme for redirects and secure cookies."
      }
    ],
    "terms": [
      "Reverse proxy",
      "Server block",
      "Upstream",
      "Header",
      "Access log",
      "Reload"
    ]
  },
  {
    "id": "devops-5",
    "courseId": "company-server-devops",
    "module": 5,
    "title": "HTTPS certificates and renewal: trust you can automate",
    "outcome": "Issue a free certificate with Certbot, redirect HTTP to HTTPS, and prove automatic renewal works before expiry.",
    "minutes": 55,
    "lesson": "HTTPS encrypts traffic between browsers and your server and proves the domain is really yours, so passwords and payment pages are not readable on cafe or office networks. A certificate authority issues the certificate after you prove control of the domain. Let's Encrypt certificates are free and last about ninety days, which forces automation. For a Nigerian business, an expired certificate looks like a hacked site to customers and can stop sales overnight, so renewal must be tested, not assumed.",
    "example": "sudo certbot --nginx -d app.example.ng -d www.app.example.ng\nsudo certbot renew --dry-run\ncurl -I https://app.example.ng",
    "task": "Point a test domain at your server, issue a certificate with Certbot, confirm the HTTP redirect, run a renewal dry run, and record the expiry date and timer.",
    "questions": [
      {
        "prompt": "What must be true before Certbot HTTP validation works?",
        "options": [
          "Domain DNS points to this server and port 80 is reachable",
          "The app uses Docker",
          "Root login is enabled",
          "The database is backed up"
        ],
        "answer": 0,
        "why": "The authority fetches a challenge file over HTTP from your domain."
      },
      {
        "prompt": "What does certbot renew --dry-run prove?",
        "options": [
          "It deletes old certs",
          "Renewal would succeed against the staging service",
          "HTTPS is faster",
          "DNS is correct forever"
        ],
        "answer": 1,
        "why": "A dry run simulates renewal without using rate limits."
      },
      {
        "prompt": "Why automate renewal?",
        "options": [
          "Certificates last about ninety days",
          "Browsers demand daily certs",
          "Nginx expires",
          "Keys rotate hourly"
        ],
        "answer": 0,
        "why": "Short lifetimes make manual renewal unreliable."
      }
    ],
    "terms": [
      "TLS",
      "Certificate",
      "Certificate authority",
      "Certbot",
      "Renewal",
      "HSTS"
    ]
  },
  {
    "id": "devops-6",
    "courseId": "company-server-devops",
    "module": 6,
    "title": "Docker images and Compose: the same app on every machine",
    "outcome": "Build a small image, run it bound to localhost, and describe the stack in Compose with volumes and health checks.",
    "minutes": 70,
    "lesson": "Docker packages an application with its runtime and libraries into an image, so the thing tested on a laptop in Ibadan runs identically on the server. A container is a running instance of that image, isolated but sharing the host kernel. Compose describes several containers, such as app, database and Redis, in one file. Used well, deploys become pulling a known image instead of hand-installing versions under pressure. Used carelessly, volumes and tags cause data loss and mystery versions.",
    "example": "FROM node:22-alpine\nWORKDIR /app\nCOPY package*.json ./\nRUN npm ci --omit=dev\nCOPY . .\nUSER node\nEXPOSE 3000\nCMD [\"node\", \"server.js\"]",
    "task": "Write a Dockerfile for a small app, build and tag it, run it bound to 127.0.0.1, then move app plus database into Compose with a named volume and prove data survives recreation.",
    "questions": [
      {
        "prompt": "An image is best described as...",
        "options": [
          "A running process",
          "An immutable packaged filesystem and config",
          "A virtual machine",
          "A backup"
        ],
        "answer": 1,
        "why": "Containers run from images; images do not change after build."
      },
      {
        "prompt": "What does docker compose down -v also delete?",
        "options": [
          "Only logs",
          "Named volumes, including database data",
          "Images on Docker Hub",
          "The compose file"
        ],
        "answer": 1,
        "why": "The -v flag removes volumes, which can destroy data."
      },
      {
        "prompt": "Why bind a published port as 127.0.0.1:3000:3000?",
        "options": [
          "Faster",
          "Only local nginx can reach it, not the internet",
          "Docker requires it",
          "It disables logs"
        ],
        "answer": 1,
        "why": "Host binding controls who can connect."
      }
    ],
    "terms": [
      "Image",
      "Container",
      "Dockerfile",
      "Compose",
      "Volume",
      "Registry"
    ]
  },
  {
    "id": "devops-7",
    "courseId": "company-server-devops",
    "module": 7,
    "title": "CI/CD pipelines: every change tested before customers see it",
    "outcome": "Build a pipeline that installs, tests, builds an artifact, deploys with a health check, and can roll back.",
    "minutes": 65,
    "lesson": "Continuous integration means every push is automatically built and tested; continuous delivery means a proven artifact can be deployed repeatably, often automatically. For a small Nigerian team, the pipeline is the tireless colleague who never forgets the test step at midnight. It catches broken code before customers in Lagos do, records exactly which commit is live, and makes deployment boring. The pipeline must fail loudly and stop, because a green tick that ignores failures is worse than none.",
    "example": "name: ci\non: [push]\njobs:\n  test:\n    runs-on: ubuntu-latest\n    steps:\n      - uses: actions/checkout@v4\n      - uses: actions/setup-node@v4\n        with: { node-version: 22, cache: npm }\n      - run: npm ci\n      - run: npm test",
    "task": "Add a CI workflow to a practice repository, push a passing change and a deliberately failing test on a branch, and confirm the pipeline blocks the failure.",
    "questions": [
      {
        "prompt": "What should happen when tests fail in CI?",
        "options": [
          "Deploy anyway",
          "Pipeline fails and deployment does not proceed",
          "Tests are deleted",
          "Only email someone"
        ],
        "answer": 1,
        "why": "A red pipeline is a stop sign for release."
      },
      {
        "prompt": "Why use npm ci in pipelines?",
        "options": [
          "It installs exactly from the lockfile",
          "It updates packages",
          "It skips tests",
          "It is a database command"
        ],
        "answer": 0,
        "why": "Reproducible installs match the committed lockfile."
      },
      {
        "prompt": "A good deploy step ends with...",
        "options": [
          "A guess",
          "A health check against the live service",
          "Deleting logs",
          "A reboot"
        ],
        "answer": 1,
        "why": "Proof the new version serves traffic closes the loop."
      }
    ],
    "terms": [
      "CI",
      "CD",
      "Pipeline",
      "Artifact",
      "Rollback",
      "Branch protection"
    ]
  },
  {
    "id": "devops-8",
    "courseId": "company-server-devops",
    "module": 8,
    "title": "Environment variables and secrets: configuration without leakage",
    "outcome": "Separate config from code, store secrets with least access, and rotate a leaked credential correctly.",
    "minutes": 55,
    "lesson": "Configuration changes between laptop, staging and production: database addresses, API keys, feature switches. Environment variables carry that configuration without editing code. Secrets are the sensitive subset, passwords and tokens whose leak lets strangers act as your company. A Nigerian startup may share code with contractors and screenshots with support, so secrets must never live in git, chat or images. The rule is simple: code in the repository, config in the environment, secrets in a protected store with rotation ready.",
    "example": "# .env.example (committed, no real values)\nDATABASE_URL=postgres://user:password@db:5432/app\nPAYMENT_SECRET_KEY=\n# .env (never committed)\n# real values live only on the server",
    "task": "Move hard-coded settings into environment variables, commit a safe .env.example, protect the real .env with mode 600, and practise rotating a dummy secret.",
    "questions": [
      {
        "prompt": "Where do real production secrets belong?",
        "options": [
          "In git history",
          "In a protected secret store or server env file with tight permissions",
          "In screenshots",
          "In the README"
        ],
        "answer": 1,
        "why": "Access controlled storage outside the repository."
      },
      {
        "prompt": "A secret was committed then deleted in the next commit. It is...",
        "options": [
          "Safe now",
          "Still in git history and must be rotated",
          "Encrypted",
          "Only visible to you"
        ],
        "answer": 1,
        "why": "History retains it; rotation is required."
      },
      {
        "prompt": "What should .env.example contain?",
        "options": [
          "Real keys",
          "Variable names with placeholder values",
          "Passwords",
          "Customer data"
        ],
        "answer": 1,
        "why": "It documents shape without leaking values."
      }
    ],
    "terms": [
      "Environment variable",
      "Secret",
      "Rotation",
      "Least privilege",
      ".env file",
      "Secret store"
    ]
  },
  {
    "id": "devops-9",
    "courseId": "company-server-devops",
    "module": 9,
    "title": "Postgres backups and restore drills: proof you can come back",
    "outcome": "Take logical backups, store them off-server encrypted, and restore into a test database on a schedule.",
    "minutes": 70,
    "lesson": "A backup is only real when a restore has been proven. Postgres holds the customers, orders and payments a Nigerian company cannot recreate from memory. Disks fail, commands get mistyped, and ransomware encrypts what it can reach. You need copies away from the server, encrypted, retained for several points in time, with a restore drill that measures how long recovery takes. Recovery point objective is how much data you may lose; recovery time objective is how long you may be down. Both are business decisions before they are commands.",
    "example": "pg_dump -Fc -h localhost -U company -d company_prod -f /srv/backups/company-$(date +%F).dump\npg_restore --list /srv/backups/company-2026-05-04.dump | head",
    "task": "Back up a practice database in custom format, copy it off the machine, restore it into a new test database, run row-count checks, and time the whole drill.",
    "questions": [
      {
        "prompt": "What proves a backup works?",
        "options": [
          "The file exists",
          "A successful restore with data checks",
          "It is large",
          "Cron ran"
        ],
        "answer": 1,
        "why": "Only restoration proves recoverability."
      },
      {
        "prompt": "Why store backups off the server?",
        "options": [
          "Speed",
          "Server loss, theft or ransomware should not take both copies",
          "Postgres requires it",
          "For DNS"
        ],
        "answer": 1,
        "why": "Separate failure domains protect the copy."
      },
      {
        "prompt": "RPO means...",
        "options": [
          "How much data loss is acceptable in time",
          "Server speed",
          "Restore password",
          "Report format"
        ],
        "answer": 0,
        "why": "Recovery point objective bounds data loss."
      }
    ],
    "terms": [
      "pg_dump",
      "pg_restore",
      "RPO",
      "RTO",
      "Retention",
      "Point-in-time recovery"
    ]
  },
  {
    "id": "devops-10",
    "courseId": "company-server-devops",
    "module": 10,
    "title": "Queues, workers and cron: work that should not block customers",
    "outcome": "Move slow jobs to a queue with idempotent workers, retries and a dead-letter path, and schedule cron safely.",
    "minutes": 65,
    "lesson": "Some work should not happen inside a web request: sending receipts, generating reports, calling a slow payment provider. A queue stores jobs; workers process them in the background, so customers get fast responses and spikes smooth out. Cron and systemd timers handle time-based work like nightly reports. For a Nigerian company sending SMS and email over uneven networks, retries are essential, but a retried payment or message must not duplicate. Idempotency, designing an operation so repeating it has the same effect as once, is the core skill.",
    "example": "# crontab: minute hour day month weekday command\n15 2 * * * /usr/local/bin/company-nightly-report >> /var/log/company/report.log 2>&1",
    "task": "Build a small job queue flow or simulate one: enqueue three jobs, process with a worker, force one failure, retry with backoff, and prove a duplicate delivery does not duplicate the effect.",
    "questions": [
      {
        "prompt": "Why queue receipt emails instead of sending in the request?",
        "options": [
          "Emails are illegal inline",
          "Slow providers should not delay or fail checkout",
          "Queues encrypt",
          "Cron requires it"
        ],
        "answer": 1,
        "why": "Background work isolates slow dependencies."
      },
      {
        "prompt": "Idempotent means...",
        "options": [
          "Fast",
          "Repeating the operation has the same effect as doing it once",
          "Never retries",
          "Runs at night"
        ],
        "answer": 1,
        "why": "Safe repetition prevents duplicates."
      },
      {
        "prompt": "A dead-letter queue holds...",
        "options": [
          "Successful jobs",
          "Jobs that exhausted retries for inspection",
          "Cron jobs",
          "Deleted users"
        ],
        "answer": 1,
        "why": "Poison jobs are parked, not retried forever."
      }
    ],
    "terms": [
      "Queue",
      "Worker",
      "Idempotency",
      "Retry",
      "Backoff",
      "Cron"
    ]
  },
  {
    "id": "devops-11",
    "courseId": "company-server-devops",
    "module": 11,
    "title": "Redis caching: speed with an expiry date",
    "outcome": "Add cache-aside reads with sensible TTLs and invalidation, and protect Redis like production data.",
    "minutes": 60,
    "lesson": "Redis is an in-memory store prized for speed: reading from RAM beats querying disk-backed databases for hot data. Caching means keeping a copy of expensive results, such as product listings or exchange rates, for a short time. For Nigerian customers on variable networks, faster responses matter, but a stale price or another customer private data served from cache is a serious bug. Every cached item needs a key design, a time to live and an invalidation story before it needs code.",
    "example": "redis-cli ping\nredis-cli SET product:1042 '{\"price\":45000}' EX 300\nredis-cli TTL product:1042",
    "task": "Cache a slow product lookup with a five-minute TTL, measure before and after, update the product, invalidate the key, and confirm fresh data returns.",
    "questions": [
      {
        "prompt": "Cache-aside means the app...",
        "options": [
          "Reads cache first, loads from database on miss, then stores",
          "Writes only to cache",
          "Deletes the database",
          "Never expires data"
        ],
        "answer": 0,
        "why": "The application manages the cache explicitly."
      },
      {
        "prompt": "TTL is...",
        "options": [
          "Time to live before a key expires",
          "A password",
          "Total traffic limit",
          "A backup"
        ],
        "answer": 0,
        "why": "Expiry bounds staleness."
      },
      {
        "prompt": "FLUSHALL in production is...",
        "options": [
          "Routine",
          "Destructive: it deletes every key in all databases",
          "A health check",
          "Required daily"
        ],
        "answer": 1,
        "why": "WARNING: FLUSHALL wipes the whole Redis instance."
      }
    ],
    "terms": [
      "Cache",
      "TTL",
      "Cache-aside",
      "Invalidation",
      "Eviction",
      "Stampede"
    ]
  },
  {
    "id": "devops-12",
    "courseId": "company-server-devops",
    "module": 12,
    "title": "Observability: logs, metrics, alerts and honest dashboards",
    "outcome": "Instrument a service with structured logs, key metrics and actionable alerts tied to a runbook.",
    "minutes": 65,
    "lesson": "Observability is how you answer what is happening inside a running system without guessing. Logs record events, metrics measure numbers over time, and traces follow one request across services. A Nigerian company cannot wait for customers to report that checkout broke during a salary-week rush. Good alerts fire on user pain, such as error rate or queue age, reach a named human, and link to a runbook. Dashboards nobody trusts or alerts that cry wolf get ignored, which is worse than silence.",
    "example": "{\"level\":\"error\",\"msg\":\"payment_failed\",\"order_id\":1042,\"provider\":\"bank\",\"duration_ms\":2310}",
    "task": "Add structured request logs with status and duration, chart error rate and latency, create one alert on sustained 5xx responses, and test it with a controlled failure.",
    "questions": [
      {
        "prompt": "A good alert is...",
        "options": [
          "Any CPU spike",
          "Actionable user-impacting condition with a runbook link",
          "Daily email of all logs",
          "A dashboard screenshot"
        ],
        "answer": 1,
        "why": "Alerts should demand and guide action."
      },
      {
        "prompt": "Structured logs help because...",
        "options": [
          "They are colourful",
          "Fields can be searched and aggregated reliably",
          "They are shorter",
          "They replace metrics"
        ],
        "answer": 1,
        "why": "JSON fields enable precise queries."
      },
      {
        "prompt": "RED metrics are...",
        "options": [
          "Rate, errors, duration",
          "Red, green, blue",
          "Reads, edits, deletes",
          "RAM, ethernet, disk"
        ],
        "answer": 0,
        "why": "Request rate, error rate and duration describe service health."
      }
    ],
    "terms": [
      "Log",
      "Metric",
      "Trace",
      "Alert",
      "SLO",
      "Runbook"
    ]
  },
  {
    "id": "devops-13",
    "courseId": "company-server-devops",
    "module": 13,
    "title": "Scaling and load balancing: grow without breaking the database",
    "outcome": "Make the app stateless, balance traffic across instances, protect the database with pooling, and load test before a campaign.",
    "minutes": 70,
    "lesson": "Scaling means handling more work without unacceptable slowness or cost. Vertical scaling buys a bigger server; horizontal scaling adds more instances behind a load balancer. A Nigerian company running a radio or influencer campaign can see traffic jump tenfold in an hour. The web tier usually scales easily once it is stateless, meaning no customer session lives only in one server memory. The database, payment provider and your wallet are the real limits, so measure first and scale the bottleneck, not the diagram.",
    "example": "upstream company_app {\n  least_conn;\n  server 127.0.0.1:3000;\n  server 127.0.0.1:3001;\n}\n# location / { proxy_pass http://company_app; }",
    "task": "Run two app instances, balance them with nginx upstream, prove requests spread, then load test a staging copy and identify the first bottleneck.",
    "questions": [
      {
        "prompt": "Stateless app instances matter because...",
        "options": [
          "Any instance can serve any request",
          "They use no database",
          "They are cheaper always",
          "Sessions vanish"
        ],
        "answer": 0,
        "why": "No local session memory means free routing and replacement."
      },
      {
        "prompt": "Adding web servers often stresses next...",
        "options": [
          "DNS",
          "The database connection limit and query load",
          "The logo",
          "TLS"
        ],
        "answer": 1,
        "why": "Shared state becomes the bottleneck."
      },
      {
        "prompt": "least_conn in nginx upstream means...",
        "options": [
          "Random choice",
          "New requests go to the instance with fewest active connections",
          "Slowest server wins",
          "One server only"
        ],
        "answer": 1,
        "why": "It balances by current connection count."
      }
    ],
    "terms": [
      "Load balancer",
      "Upstream",
      "Stateless",
      "Connection pool",
      "CDN",
      "Load test"
    ]
  },
  {
    "id": "devops-14",
    "courseId": "company-server-devops",
    "module": 14,
    "title": "Incident response and cost control capstone: run the company server",
    "outcome": "Run an incident from detection to postmortem and audit server costs, then assemble the full production checklist.",
    "minutes": 75,
    "lesson": "Production skill is proven on the bad day: checkout down during a campaign, a disk full at midnight, a cloud bill doubling without new customers. Incident response gives the chaos roles, communication and a bias to mitigate before root-causing. Cost control keeps a Nigerian company alive between revenue cycles, especially when services bill in dollars and income arrives in naira. This capstone joins the course: users, SSH, systemd, nginx, HTTPS, Docker, pipelines, secrets, backups, queues, cache, observability and scaling into one operable server.",
    "example": "# Incident first five minutes\n# 1 declare severity and owner\n# 2 check health, recent deploys, error rate\n# 3 mitigate: rollback, scale, fail over\n# 4 communicate status and next update time",
    "task": "Run a tabletop incident and a cost audit for a fictional company server: assign roles, mitigate a bad deploy, write customer updates, produce a postmortem, and list savings with owners.",
    "questions": [
      {
        "prompt": "First priority in a live incident is...",
        "options": [
          "Find who to blame",
          "Mitigate customer impact and communicate",
          "Rewrite the system",
          "Delete logs"
        ],
        "answer": 1,
        "why": "Restore service, then investigate deeply."
      },
      {
        "prompt": "A blameless postmortem focuses on...",
        "options": [
          "Punishing the operator",
          "Timeline, contributing factors and preventive actions",
          "Hiding details",
          "Marketing"
        ],
        "answer": 1,
        "why": "Systems and process fixes prevent repeats."
      },
      {
        "prompt": "Cost control starts with...",
        "options": [
          "Deleting backups",
          "Visibility: what runs, what it costs, who owns it",
          "Bigger servers",
          "Annual prepay always"
        ],
        "answer": 1,
        "why": "You cannot control spend you cannot see."
      }
    ],
    "terms": [
      "Incident",
      "Severity",
      "Mitigation",
      "Postmortem",
      "Runbook",
      "Cost audit"
    ]
  }
];

export const DEVOPS_DEEP: Record<string, DeepLesson> = {
  "devops-1": {
    "prerequisites": [
      "You can open a terminal and run a simple command.",
      "You have a practice Linux machine where mistakes cannot hurt customers."
    ],
    "sections": [
      {
        "heading": "Who are you on this machine",
        "explanation": "Every process runs as some user, and Linux checks that identity before touching files. The id command shows your user, primary group and extra groups. On a Lagos company server, Ada the developer, the web server account www-data and the database account postgres should be different identities. If one is compromised, the damage is fenced in by what that identity may touch.",
        "code": "id\nwhoami\ngroups deploy",
        "output": "uid=1001(deploy) gid=1001(deploy) groups=1001(deploy),27(sudo),1002(company)",
        "checkpoint": "Predict: if deploy is not in company, can group permissions for company help deploy? Check with id first."
      },
      {
        "heading": "Reading the ten characters",
        "explanation": "ls -l prints a type character then three triads: owner, group and others. Each triad can hold r for read, w for write and x for execute; on a directory, x means you may enter and access named files inside. Numbers add up: read is 4, write is 2, execute is 1. So 750 means owner everything, group read and enter, others nothing. Read the string aloud before changing it.",
        "code": "ls -ld /srv/company\nstat -c '%A %a %U:%G %n' /srv/company",
        "output": "drwxr-x--- 750 deploy:company /srv/company",
        "checkpoint": "Predict: with mode 750, can an outsider list files inside? Say which triad decides."
      },
      {
        "heading": "Creating people and granting sudo",
        "explanation": "Create one named account per human so logs answer who did what. adduser creates the account and home directory on Debian and Ubuntu. usermod -aG adds supplementary groups; the -a matters because without it you replace the group list. Add sudo only to people who truly administer the server. WARNING: never share one admin login among staff in Akure, Lagos and remote contractors, because revoking one person then means changing everyone.",
        "code": "sudo adduser deploy\nsudo usermod -aG sudo,company deploy\nid deploy",
        "output": "deploy now lists sudo and company among its groups after a fresh login.",
        "checkpoint": "Predict: why might groups not change in the current shell? Check by opening a new login."
      },
      {
        "heading": "Ownership, modes and safe repair",
        "explanation": "chown changes owner and group; chmod changes mode. Prefer exact modes like 640 for configuration and 750 for application folders over broad grants. WARNING: chmod -R 777 makes secrets readable and writable by every local account and is almost never the fix. WARNING: rm -rf deletes recursively with no recycle bin, so print the path with ls first and never run it on a variable you have not checked. Use namei -l to see every directory permission on a path.",
        "code": "sudo chown deploy:company /srv/company/app.env\nsudo chmod 640 /srv/company/app.env\nnamei -l /srv/company/app.env",
        "output": "The file is owned by deploy:company with mode -rw-r----- and each parent directory is shown.",
        "checkpoint": "Predict: file mode 640 but parent folder mode 700 owned by root. Can deploy read it? Trace with namei -l."
      }
    ],
    "workedExamples": [
      {
        "title": "Give the app its config safely",
        "prompt": "The app runs as www-data and must read app.env; other staff must not.",
        "reasoning": [
          "Owner deploy can edit the file.",
          "Group www-data needs read only.",
          "Others need nothing, so mode ends in 0."
        ],
        "solution": "sudo chown deploy:www-data app.env && sudo chmod 640 app.env",
        "result": "App reads config; unrelated users get Permission denied.",
        "whyItWorks": "640 matches each audience exactly instead of opening the file to all."
      },
      {
        "title": "Spot the mistake: chmod 777 fixed it",
        "prompt": "A deploy failed, someone ran sudo chmod -R 777 /srv/company, and it worked. What is wrong?",
        "reasoning": [
          "The symptom vanished but the cause was never found.",
          "Now any local account can alter code and read secrets.",
          "A compromised low account can become the application."
        ],
        "solution": "Find the denied path with namei -l, then set owner, group and the narrowest mode, often 750 folders and 640 files.",
        "result": "Access works for the app only, and the real ownership bug is fixed.",
        "whyItWorks": "Least privilege repairs the cause without creating a bigger hole."
      },
      {
        "title": "A new staff member joins",
        "prompt": "Funmi joins support and needs logs, not code or sudo.",
        "reasoning": [
          "Create her own named account.",
          "Add only the group that can read logs.",
          "Test both allowed and denied paths."
        ],
        "solution": "sudo adduser funmi; sudo usermod -aG company-logs funmi; then verify id funmi and a denied sudo attempt.",
        "result": "Funmi can help customers and cannot change production code.",
        "whyItWorks": "Named accounts make joining and leaving clean and auditable."
      }
    ],
    "guided": [
      {
        "prompt": "A script /srv/company/backup.sh must run by deploy and be read by company, but not changed by group or seen by others. Choose owner, group and mode, then test.",
        "hints": [
          "Scripts need x for whoever runs them.",
          "Group needs r only; others need 0.",
          "Think owner 7, group 4, others 0."
        ],
        "solution": "sudo chown deploy:company /srv/company/backup.sh and sudo chmod 740 /srv/company/backup.sh. Run it as deploy and try reading it as an unrelated user.",
        "explanation": "740 gives deploy full control, company read access, and outsiders nothing."
      }
    ],
    "misconceptions": [
      "777 is not a harmless convenience; it lets every local account write, which can turn a small compromise into full control.",
      "Deleting a user is not the same as disabling access; check groups, SSH keys, cron jobs and tokens too.",
      "Execute permission on a directory does not mean listing it; x allows access to known names, r allows listing."
    ],
    "transfer": "List every account on a server you know, or invent a small Nigerian logistics firm, and write what each account should and should not touch. Flag any shared login.",
    "recap": [
      "Identity comes first: users, groups and sudo decide what a process may touch.",
      "Read permissions as owner, group, others, with 4, 2 and 1 for r, w and x.",
      "Use named accounts and least privilege, never shared admin logins.",
      "WARNING: 777 and rm -rf are destructive shortcuts; diagnose with ls and namei -l first."
    ],
    "practice": [
      {
        "prompt": "What mode is rwxr-x--- in numbers?",
        "solution": "750: owner 7, group 5, others 0."
      },
      {
        "prompt": "Which command shows your groups?",
        "solution": "id, or groups with a username."
      },
      {
        "prompt": "Why is -a important in usermod -aG?",
        "solution": "It appends groups instead of replacing the supplementary group list."
      },
      {
        "prompt": "A secret file is 644. What is wrong and what mode fits group read?",
        "solution": "Others can read it. Use 640 with the correct group, or 600 for owner only."
      },
      {
        "prompt": "How do you inspect every parent directory permission?",
        "solution": "namei -l /path/to/file."
      }
    ]
  },
  "devops-2": {
    "prerequisites": [
      "Lesson 1: you have a named deploy user with sudo.",
      "You can reach the practice server and know its address."
    ],
    "sections": [
      {
        "heading": "How key login actually works",
        "explanation": "Your laptop holds a private key, a secret file protected by a passphrase. The server stores the matching public key in ~/.ssh/authorized_keys. During login the server challenges your machine to prove it holds the private half, without the secret travelling. Ed25519 is a modern, fast key type. Generate one key per device or purpose, named clearly, so losing a laptop in transit means revoking one line, not rebuilding access for the whole company.",
        "code": "ssh-keygen -t ed25519 -a 64 -f ~/.ssh/company_prod\nls -l ~/.ssh/company_prod*",
        "output": "A private file with mode 600 and a .pub file you may share.",
        "checkpoint": "Predict: if someone copies only the .pub file, can they log in as you? Say why."
      },
      {
        "heading": "Install the public key and test twice",
        "explanation": "ssh-copy-id appends your public key to the server account and fixes permissions. The .ssh directory should be 700 and authorized_keys 600, or sshd may ignore them. Test in a brand new terminal while keeping the first session open. That second success is your evidence. Nigerian power and network drops make this habit valuable: if the connection dies mid-change, an open session or provider console is your way back.",
        "code": "ssh-copy-id -i ~/.ssh/company_prod.pub deploy@203.0.113.10\nssh -i ~/.ssh/company_prod deploy@203.0.113.10 'id; hostname'",
        "output": "The command prints deploy identity and the server hostname, then exits.",
        "checkpoint": "Predict: what error appears if authorized_keys is world writable? Check permissions with ls -l."
      },
      {
        "heading": "Harden sshd in the right order",
        "explanation": "Edit /etc/ssh/sshd_config or a drop-in under sshd_config.d. Set PermitRootLogin no, PasswordAuthentication no and PubkeyAuthentication yes. Optionally restrict AllowUsers deploy. Then run sudo sshd -t; silence means valid. Reload, do not restart blindly, with sudo systemctl reload ssh on Ubuntu or sshd on some distributions. WARNING: closing your only session before testing a fresh login can lock you out until the provider console saves you.",
        "code": "sudo sshd -t && sudo systemctl reload ssh\nsudo sshd -T | grep -Ei 'permitrootlogin|passwordauthentication|pubkeyauthentication'",
        "output": "Effective settings print: permitrootlogin no, passwordauthentication no, pubkeyauthentication yes.",
        "checkpoint": "Predict: which command shows effective settings rather than file contents? Use sshd -T."
      },
      {
        "heading": "Firewall, fail2ban and key hygiene",
        "explanation": "A firewall should expose only needed ports: 22 for SSH, 80 and 443 for web. With ufw, allow OpenSSH before enabling, or you may cut your own access. Changing the SSH port reduces noise but is not real security. Fail2ban can slow repeated failures. Protect private keys with a passphrase and disk encryption, never email them, and remove a departed staff member public key the same day. WARNING: ufw enable without allowing SSH first can lock you out.",
        "code": "sudo ufw allow OpenSSH\nsudo ufw allow 80,443/tcp\nsudo ufw enable\nsudo ufw status verbose",
        "output": "Status active, with SSH and web ports allowed and defaults denying incoming.",
        "checkpoint": "Predict: after password login is off, what still protects a stolen private key file? Name two layers."
      }
    ],
    "workedExamples": [
      {
        "title": "Onboard a developer safely",
        "prompt": "Tunde needs production SSH for a release week.",
        "reasoning": [
          "He generates his own key pair; private key stays with him.",
          "You add only his public key to his named account.",
          "You test his login and sudo rights, then set a removal date."
        ],
        "solution": "Install Tunde public key under tunde, confirm id and sudo -l, and record the expiry in the runbook.",
        "result": "Tunde can work, and access can be revoked without touching others.",
        "whyItWorks": "Per person keys make accountability and revocation simple."
      },
      {
        "title": "Spot the mistake: hardened into a lockout",
        "prompt": "An admin disabled passwords, restarted ssh, then discovered the key was for the wrong user.",
        "reasoning": [
          "No second tested session existed.",
          "Config was never checked with sshd -t.",
          "Recovery needed the cloud console."
        ],
        "solution": "Keep one session open, test a fresh key login, run sshd -t, reload, then test again before closing anything.",
        "result": "Hardening completes with proof at each step.",
        "whyItWorks": "Sequence turns a risky change into a reversible one."
      },
      {
        "title": "A laptop is stolen in Lagos",
        "prompt": "A staff laptop with a production key is stolen.",
        "reasoning": [
          "Assume the private key may be exposed despite passphrase.",
          "Remove that public key from every server immediately.",
          "Issue a fresh key on a clean device and review auth logs."
        ],
        "solution": "Delete the matching authorized_keys line, check journalctl -u ssh for recent logins, and rotate any secrets that laptop could reach.",
        "result": "The stolen key stops working everywhere.",
        "whyItWorks": "Named per device keys limit blast radius."
      }
    ],
    "guided": [
      {
        "prompt": "Write the exact safe sequence to disable root SSH login on a fresh server, including checks.",
        "hints": [
          "First create and test a sudo user.",
          "Keep a session open throughout.",
          "Validate before reload and test after."
        ],
        "solution": "Create deploy with sudo, install key, test fresh login in terminal two, set PermitRootLogin no, run sudo sshd -t, reload ssh, test deploy again and confirm root login is refused.",
        "explanation": "Each step proves the next one is safe before you remove a fallback."
      }
    ],
    "misconceptions": [
      "Moving SSH to port 2222 is not security; keys and disabled passwords are the protection.",
      "A public key is not secret, but the private key must never be copied to the server or shared in chat.",
      "PasswordAuthentication no does not affect sudo passwords or database passwords; it only changes SSH login."
    ],
    "transfer": "Audit access for a small company: list who has SSH, which key each uses, who has sudo, and who should be removed this week.",
    "recap": [
      "Private keys stay on your device; public keys live in authorized_keys.",
      "Test a second session before removing any login method.",
      "Validate with sshd -t, reload, then verify effective settings with sshd -T.",
      "Firewall first allows SSH, then enables, so you do not lock yourself out."
    ],
    "practice": [
      {
        "prompt": "What permissions should ~/.ssh and authorized_keys have?",
        "solution": "700 for the directory and 600 for authorized_keys."
      },
      {
        "prompt": "Which sshd settings disable root and password login?",
        "solution": "PermitRootLogin no and PasswordAuthentication no."
      },
      {
        "prompt": "Why keep the first session open while hardening?",
        "solution": "It is a rescue path if the new login method fails."
      },
      {
        "prompt": "What does ssh-copy-id install?",
        "solution": "Your public key into the remote account authorized_keys."
      },
      {
        "prompt": "A contractor leaves. What exactly do you remove?",
        "solution": "Their account or public key, sudo rights, tokens and any shared secrets they knew."
      }
    ]
  },
  "devops-3": {
    "prerequisites": [
      "Lessons 1 and 2: named user, sudo and SSH access.",
      "A small app or script that can run in a terminal."
    ],
    "sections": [
      {
        "heading": "Seeing what is running",
        "explanation": "ps aux lists processes with owner, CPU, memory and command. ss -tlnp shows listening TCP ports and, with sudo, which process owns each. These two answer the classic incident questions: is it running, and is it listening where nginx expects? Read the owner column too. An app running as root because someone used sudo casually is a security smell, however well it works.",
        "code": "ps aux | grep '[n]ode'\nsudo ss -tlnp | grep ':3000'",
        "output": "A node process owned by deploy, listening on 127.0.0.1:3000.",
        "checkpoint": "Predict: the process runs but ss shows no port 3000. Name two possible causes."
      },
      {
        "heading": "Signals: asking, then forcing",
        "explanation": "kill sends a signal; despite the name it can ask politely. SIGTERM, the default, requests shutdown so the app can finish requests and close database connections. SIGKILL, kill -9, is immediate and uncatchable. WARNING: kill -9 can lose in-flight payments, corrupt files being written and leave locks behind. Use it only when a process ignores TERM and you accept the damage. Prefer systemctl stop, which sends the configured signal and waits.",
        "code": "kill 12345\nsleep 2\nps -p 12345",
        "output": "The process exits cleanly and ps finds nothing.",
        "checkpoint": "Predict: why might a process ignore SIGTERM, and what do you check before SIGKILL?"
      },
      {
        "heading": "Writing a unit file that tells the truth",
        "explanation": "A unit file in /etc/systemd/system/company-api.service declares Description, ordering After network, the User, WorkingDirectory, ExecStart with an absolute path, and Restart policy. EnvironmentFile can load settings from a protected file. After editing, systemctl daemon-reload makes systemd reread units. Enable for boot, start for now, status for truth. Running as deploy, not root, limits damage if the app is compromised.",
        "code": "sudo systemctl daemon-reload\nsudo systemctl enable --now company-api\nsystemctl status company-api --no-pager",
        "output": "Active: active (running), with the main PID and recent log lines.",
        "checkpoint": "Predict: enable without start, then reboot. Is the service up? Explain the difference."
      },
      {
        "heading": "Logs, restarts and resource limits",
        "explanation": "journalctl -u company-api -f follows logs; --since today and -p err filter them. Restart=on-failure with RestartSec avoids a crash loop hammering the CPU. MemoryMax and CPUQuota can fence a runaway service so one bug does not starve the database on a small server bought with naira. Test recovery deliberately: kill the main PID and watch a new PID appear, because an untested restart policy is a hope, not a feature.",
        "code": "journalctl -u company-api --since '10 min ago' --no-pager\nsystemctl show company-api -p MainPID -p NRestarts",
        "output": "Recent logs plus the current PID and restart count.",
        "checkpoint": "Predict: NRestarts climbs every few seconds. What do logs likely show, and what is your first move?"
      }
    ],
    "workedExamples": [
      {
        "title": "App died after reboot",
        "prompt": "After a power cut the server returned but the website did not.",
        "reasoning": [
          "Check systemctl status and is-enabled.",
          "The app had been started by hand in a terminal.",
          "Install a unit and enable it."
        ],
        "solution": "Create company-api.service, daemon-reload, enable --now, then reboot in a maintenance window to prove it.",
        "result": "The app returns with the machine, no human terminal needed.",
        "whyItWorks": "Boot behaviour must be declared, not remembered."
      },
      {
        "title": "Spot the mistake: nohup in production",
        "prompt": "A developer runs nohup node server.js & and calls it deployed.",
        "reasoning": [
          "No restart on crash or reboot.",
          "Logs scatter into nohup.out with no rotation.",
          "Nobody knows the owner or stop procedure."
        ],
        "solution": "Replace it with a systemd unit running as deploy, journal logs and Restart=on-failure.",
        "result": "The service is inspectable, stoppable and self-healing.",
        "whyItWorks": "systemd is the supervisor; shell tricks are not."
      },
      {
        "title": "Port already in use",
        "prompt": "The new service fails with EADDRINUSE on port 3000.",
        "reasoning": [
          "ss -tlnp identifies the listening process.",
          "It is an old copy started by hand.",
          "Stop the old copy politely, then start the unit."
        ],
        "solution": "sudo ss -tlnp | grep :3000, kill the old PID with TERM, then systemctl start company-api.",
        "result": "One managed process owns the port.",
        "whyItWorks": "Name the owner before killing anything."
      }
    ],
    "guided": [
      {
        "prompt": "Your API must start at boot as deploy, restart on crash after 5 seconds, and read settings from /srv/company/app.env. Sketch the unit and commands.",
        "hints": [
          "ExecStart needs an absolute path.",
          "EnvironmentFile loads settings.",
          "Enable and start are separate ideas."
        ],
        "solution": "Unit with User=deploy, WorkingDirectory=/srv/company, EnvironmentFile=/srv/company/app.env, ExecStart=/usr/bin/node server.js, Restart=on-failure, RestartSec=5, WantedBy=multi-user.target. Then daemon-reload and enable --now.",
        "explanation": "The unit states identity, place, settings and recovery in one reviewable file."
      }
    ],
    "misconceptions": [
      "systemctl start does not enable boot start, and enable does not start it now; enable --now does both.",
      "kill -9 is not the normal stop button; it skips cleanup and can lose work.",
      "A process being up does not mean it is healthy; it may be listening but failing every request."
    ],
    "transfer": "Pick a service you rely on and write its runbook line: owner, unit name, port, log command, restart command and health check.",
    "recap": [
      "ps and ss answer what runs and what listens.",
      "SIGTERM first; SIGKILL only when cleanup is impossible.",
      "Unit files declare user, directory, command and restart policy.",
      "Prove boot and crash recovery before customers test it for you."
    ],
    "practice": [
      {
        "prompt": "Which command shows listening ports with owners?",
        "solution": "sudo ss -tlnp."
      },
      {
        "prompt": "What does daemon-reload do?",
        "solution": "Makes systemd reread unit files from disk."
      },
      {
        "prompt": "Why run the app as deploy instead of root?",
        "solution": "A compromise then has limited file and system access."
      },
      {
        "prompt": "How do you see only errors from a unit today?",
        "solution": "journalctl -u company-api --since today -p err."
      },
      {
        "prompt": "What is the difference between enable and start?",
        "solution": "Enable arranges boot start; start runs it immediately."
      }
    ]
  },
  "devops-4": {
    "prerequisites": [
      "Lesson 3: your app runs as a service on a local port.",
      "You can edit files with sudo and reload services."
    ],
    "sections": [
      {
        "heading": "The shape of a server block",
        "explanation": "A server block matches a domain name on a port. listen 80 is plain HTTP; server_name lists domains such as app.example.ng and www. Inside, location / handles paths beginning with slash. On Ubuntu, sites live in /etc/nginx/sites-available and are enabled by a symlink in sites-enabled. Keep one site per file with a clear name, so a future engineer in Abuja can find which file serves which customer domain without guessing.",
        "code": "ls -l /etc/nginx/sites-enabled/\nsudo nginx -T | head -n 40",
        "output": "Enabled sites listed, then the full effective configuration nginx would use.",
        "checkpoint": "Predict: two server blocks claim the same server_name on port 80. What does nginx -t warn?"
      },
      {
        "heading": "Proxying with honest headers",
        "explanation": "proxy_pass sends the request to your app. Without headers, the app thinks every visitor is 127.0.0.1 and every request is http, breaking rate limits, audit logs and secure redirects. Host preserves the domain, X-Real-IP and X-Forwarded-For carry the client address chain, X-Forwarded-Proto carries the scheme. Only trust forwarded headers when your own nginx sets them; an app exposed directly could be lied to by anyone.",
        "code": "proxy_set_header Host $host;\nproxy_set_header X-Real-IP $remote_addr;\nproxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;\nproxy_set_header X-Forwarded-Proto $scheme;",
        "output": "The app logs show real customer addresses and https scheme behind the proxy.",
        "checkpoint": "Predict: login redirects loop to http after HTTPS is added. Which header is probably missing?"
      },
      {
        "heading": "Test, reload, never restart blind",
        "explanation": "nginx -t checks configuration before it goes live. Reload swaps workers gracefully: existing connections finish on old config, new ones use new config, so customers see no drop. Restart is harsher and rarely needed. WARNING: editing the live file and restarting without nginx -t can take every site on the server down for one missing semicolon. Keep the habit: edit, test, reload, then curl the site and read the error log.",
        "code": "sudo nginx -t && sudo systemctl reload nginx\ncurl -I http://app.example.ng",
        "output": "Configuration test successful, then HTTP 200 from the site.",
        "checkpoint": "Predict: nginx -t fails but the site still works. Why, and what must you fix before reload?"
      },
      {
        "heading": "Static files, limits and logs",
        "explanation": "Let nginx serve images, CSS and JavaScript directly from disk; it is faster and frees the app. client_max_body_size caps upload size so a huge file cannot fill the disk, set it to what your product truly accepts, such as 10m for documents. Access logs record who requested what; error logs record upstream failures. A 502 Bad Gateway usually means nginx is fine but the app behind it is down or on the wrong port.",
        "code": "sudo tail -n 20 /var/log/nginx/access.log\nsudo tail -n 20 /var/log/nginx/error.log",
        "output": "Recent requests in access log; upstream connection errors, if any, in error log.",
        "checkpoint": "Predict: customers see 502 but nginx -t passes. Which two commands check the app side?"
      }
    ],
    "workedExamples": [
      {
        "title": "New domain for the company app",
        "prompt": "app.example.ng should reach the Node app on 3000.",
        "reasoning": [
          "Point DNS at the server first.",
          "Write a server block with proxy headers.",
          "Test, reload and curl with the Host header if DNS is still spreading."
        ],
        "solution": "Create sites-available/app.example.ng, symlink into sites-enabled, nginx -t, reload, curl -I http://app.example.ng.",
        "result": "The domain serves the app while port 3000 stays private.",
        "whyItWorks": "Nginx is the public door; the app stays indoors."
      },
      {
        "title": "Spot the mistake: app port open to the world",
        "prompt": "The firewall allows 3000 and customers bookmark the IP and port directly.",
        "reasoning": [
          "They bypass nginx logging, limits and later HTTPS.",
          "The app trusts forwarded headers anyone can forge.",
          "Bookmarks break when the port changes."
        ],
        "solution": "Close 3000 in the firewall, bind the app to 127.0.0.1, and publish only the domain through nginx.",
        "result": "One controlled entry point with logs and policy.",
        "whyItWorks": "A proxy only protects what actually passes through it."
      },
      {
        "title": "Uploads fail with 413",
        "prompt": "Staff uploading scanned documents get 413 Request Entity Too Large.",
        "reasoning": [
          "413 is nginx rejecting body size.",
          "Default limit is 1m, smaller than scans.",
          "Raise only for the upload location if possible."
        ],
        "solution": "Add client_max_body_size 10m in the server or upload location, nginx -t, reload, retest with a real scan.",
        "result": "Documents upload, while absurd payloads still get refused.",
        "whyItWorks": "Limits should match the product, not be removed."
      }
    ],
    "guided": [
      {
        "prompt": "Write a server block for shop.example.ng proxying to 127.0.0.1:8080 with the four headers, then give the test and reload commands.",
        "hints": [
          "listen and server_name first.",
          "location / holds proxy_pass and headers.",
          "Always nginx -t before reload."
        ],
        "solution": "server { listen 80; server_name shop.example.ng; location / { proxy_pass http://127.0.0.1:8080; proxy_set_header Host $host; proxy_set_header X-Real-IP $remote_addr; proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for; proxy_set_header X-Forwarded-Proto $scheme; } } Then sudo nginx -t && sudo systemctl reload nginx.",
        "explanation": "The block names the domain, forwards locally and preserves visitor facts."
      }
    ],
    "misconceptions": [
      "Nginx is not your application; a 502 usually means the app behind nginx failed.",
      "Reload and restart differ: reload is graceful and preferred for config changes.",
      "Binding the app to 0.0.0.0 and opening its port bypasses the proxy protections you just built."
    ],
    "transfer": "Draw the request path for a Nigerian online shop from phone browser to database, marking where nginx, the app and logs sit.",
    "recap": [
      "Nginx receives public traffic and proxies to a private local app port.",
      "Forward Host, real IP, forwarded-for and proto headers honestly.",
      "Edit, nginx -t, reload, curl, read logs, in that order.",
      "502 points behind nginx; 413 points at body size limits."
    ],
    "practice": [
      {
        "prompt": "What does 502 Bad Gateway usually mean here?",
        "solution": "Nginx reached no healthy app upstream, often app down or wrong port."
      },
      {
        "prompt": "Why bind the app to 127.0.0.1?",
        "solution": "Only local processes like nginx can reach it, not the internet."
      },
      {
        "prompt": "Which header carries the original scheme?",
        "solution": "X-Forwarded-Proto."
      },
      {
        "prompt": "How do you print the full effective nginx config?",
        "solution": "sudo nginx -T."
      },
      {
        "prompt": "Where do Ubuntu nginx sites get enabled?",
        "solution": "A symlink in /etc/nginx/sites-enabled pointing to sites-available."
      }
    ]
  },
  "devops-5": {
    "prerequisites": [
      "Lesson 4: nginx serves your domain over HTTP.",
      "You control DNS for the domain being certified."
    ],
    "sections": [
      {
        "heading": "What the certificate actually proves",
        "explanation": "TLS, Transport Layer Security, encrypts the connection and authenticates the server. The certificate binds your domain name to a public key and is signed by a certificate authority browsers trust. Your private key stays on the server with tight permissions; anyone holding it can impersonate the site. HTTPS does not mean the business is honest or the app is bug free. It means the pipe is private and the endpoint proved domain control.",
        "code": "openssl s_client -connect app.example.ng:443 -servername app.example.ng </dev/null 2>/dev/null | openssl x509 -noout -subject -issuer -dates",
        "output": "Subject, issuer and the notBefore and notAfter dates print.",
        "checkpoint": "Predict: the certificate is valid but for another domain. What will browsers say?"
      },
      {
        "heading": "Issuing with Certbot and nginx",
        "explanation": "Certbot proves domain control, commonly by placing a challenge file nginx serves on port 80, then edits nginx to listen on 443 with the new certificate and usually adds an HTTP to HTTPS redirect. DNS must already point here, and the firewall must allow 80 and 443. Include every hostname customers use, such as apex and www, because a certificate for one does not cover the other unless listed. Read the diff Certbot makes; automation still deserves review.",
        "code": "sudo certbot --nginx -d app.example.ng -d www.app.example.ng\nsudo nginx -t && sudo systemctl reload nginx",
        "output": "Certificate saved, nginx updated, and https answers with a valid chain.",
        "checkpoint": "Predict: DNS still points to the old host. Which step fails and what error mentions challenge?"
      },
      {
        "heading": "Renewal is a system, not a date",
        "explanation": "Certbot installs a systemd timer or cron job that renews when expiry is near and reloads nginx through a deploy hook. Prove it: list timers, run certbot renew --dry-run, and check certificates with certbot certificates. Monitor expiry externally too, because a dead server cannot warn you. WARNING: repeated failed issuance can hit Let's Encrypt rate limits, so use --dry-run and staging while debugging instead of hammering production issuance.",
        "code": "systemctl list-timers | grep -i certbot\nsudo certbot certificates\nsudo certbot renew --dry-run",
        "output": "Timer listed, expiry dates shown, and the dry run reports success.",
        "checkpoint": "Predict: renewal works but nginx keeps serving the old cert. Which hook is missing?"
      },
      {
        "heading": "Redirects, HSTS and mixed content",
        "explanation": "Redirect HTTP to HTTPS so old links and typed domains land safely. HSTS tells browsers to always use HTTPS for your domain; powerful, but enable it only when HTTPS is stable everywhere, because browsers will refuse plain HTTP during its lifetime. Mixed content, an HTTPS page loading HTTP images or scripts, gets blocked or warned. Search templates for hard-coded http:// asset URLs, a common leftover when a site moves from a test address to a real Nigerian domain.",
        "code": "curl -I http://app.example.ng\ncurl -I https://app.example.ng",
        "output": "First response redirects to https; second returns 200 over TLS.",
        "checkpoint": "Predict: page loads but images vanish after HTTPS. What console warning do you expect?"
      }
    ],
    "workedExamples": [
      {
        "title": "Launch day HTTPS",
        "prompt": "A new company site must open securely tomorrow.",
        "reasoning": [
          "Confirm DNS and nginx HTTP first.",
          "Issue for apex and www together.",
          "Dry-run renewal and note expiry."
        ],
        "solution": "certbot --nginx for both names, curl both schemes, certbot renew --dry-run, and add an expiry alert.",
        "result": "Customers get a padlock and renewal is already proven.",
        "whyItWorks": "Issuance plus tested renewal is the deliverable, not just a padlock."
      },
      {
        "title": "Spot the mistake: manual renewal reminder",
        "prompt": "A team sets a phone reminder every eighty days to renew by hand.",
        "reasoning": [
          "People travel, phones die, reminders get dismissed.",
          "Ninety day expiry arrives during a holiday.",
          "Customers see a full-page security warning."
        ],
        "solution": "Enable the Certbot timer, dry-run it, and monitor expiry with an external check alerting two people.",
        "result": "Renewal happens without heroics and failure is noticed early.",
        "whyItWorks": "Automation plus monitoring beats memory."
      },
      {
        "title": "Certificate for www only",
        "prompt": "app.example.ng shows a name mismatch but www works.",
        "reasoning": [
          "The certificate lists only www.",
          "Browsers check the exact hostname.",
          "Reissue including both names."
        ],
        "solution": "Run certbot --nginx -d app.example.ng -d www.app.example.ng to expand the certificate, then test both.",
        "result": "Both hostnames present valid certificates.",
        "whyItWorks": "Every public name must be on the certificate."
      }
    ],
    "guided": [
      {
        "prompt": "Your renewal dry run fails because port 80 is blocked. Give the diagnosis steps and fix.",
        "hints": [
          "Validation needs inbound HTTP or DNS challenge.",
          "Check firewall and nginx listening.",
          "Retest with dry run, not real issuance."
        ],
        "solution": "Check sudo ufw status and ss -tlnp for port 80, allow 80/tcp, confirm curl http reaches nginx, then sudo certbot renew --dry-run again. If port 80 must stay closed, use a DNS challenge instead.",
        "explanation": "The authority must reach your proof; open the path or change the proof method."
      }
    ],
    "misconceptions": [
      "HTTPS does not make a vulnerable app safe; it protects data in transit and proves domain control.",
      "A certificate for www does not automatically cover the apex domain.",
      "Deleting old certificates to fix renewal usually creates downtime; diagnose validation and hooks instead."
    ],
    "transfer": "Check three Nigerian business sites you use: certificate issuer, expiry date and whether HTTP redirects. Note which would break first.",
    "recap": [
      "TLS encrypts traffic and authenticates the domain.",
      "DNS, port 80 and nginx must be right before issuance.",
      "Renewal is automated, dry-run tested and externally monitored.",
      "Redirect HTTP, fix mixed content, and add HSTS only when stable."
    ],
    "practice": [
      {
        "prompt": "How long do Let's Encrypt certificates last?",
        "solution": "About ninety days."
      },
      {
        "prompt": "Which command lists certificates and expiry?",
        "solution": "sudo certbot certificates."
      },
      {
        "prompt": "Why include both apex and www with -d flags?",
        "solution": "Each hostname customers use must be named on the certificate."
      },
      {
        "prompt": "What permission should the private key have?",
        "solution": "Readable only by root or the service that needs it, typically 600."
      },
      {
        "prompt": "What is mixed content?",
        "solution": "An HTTPS page loading HTTP subresources, which browsers block or warn about."
      }
    ]
  },
  "devops-6": {
    "prerequisites": [
      "Lesson 4: you understand ports and reverse proxies.",
      "Docker and the Compose plugin are installed on a practice machine."
    ],
    "sections": [
      {
        "heading": "Images, containers and layers",
        "explanation": "A Dockerfile is a recipe; each instruction adds a layer. Copy dependency files and install before copying source, so code changes reuse the cached dependency layer and builds stay fast on slow connections. The image is immutable and tagged, ideally with a version or commit, never only latest, because latest cannot tell you what is running during an incident. A container adds a writable layer that vanishes on removal, so anything precious belongs in a volume or database.",
        "code": "docker build -t company-app:1.4.2 .\ndocker images company-app\ndocker run --rm --name company-test -p 127.0.0.1:3000:3000 company-app:1.4.2",
        "output": "Image built with its tag, then the app answers on localhost port 3000.",
        "checkpoint": "Predict: you edit server.js only. Which layers rebuild and which come from cache?"
      },
      {
        "heading": "A Dockerfile that respects security",
        "explanation": "Start from a maintained slim base, install production dependencies only, copy source, and run as a non-root user such as node. A .dockerignore file keeps .env, node_modules and .git out of the image; secrets baked into layers can be extracted by anyone who pulls the image. EXPOSE documents the port but does not publish it. CMD in exec form lets signals reach the app for graceful shutdown. Pin versions so a rebuild next month is the same software.",
        "code": "cat .dockerignore\ndocker history company-app:1.4.2\ndocker run --rm company-app:1.4.2 id",
        "output": "Ignore rules listed, layers shown, and the container user is not root.",
        "checkpoint": "Predict: .env was copied before .dockerignore existed. Is rebuilding enough, or must secrets rotate?"
      },
      {
        "heading": "Compose describes the whole stack",
        "explanation": "Compose YAML names services, images, environment, ports, volumes and dependencies. The app publishes only to localhost for nginx; the database publishes nothing and is reachable by service name, such as db, on the private Compose network. Named volumes persist database files across container recreation. depends_on orders startup but does not wait for readiness, so health checks and app retries still matter. One file in git means a new engineer can start the stack with one command.",
        "code": "docker compose up -d\ndocker compose ps\ndocker compose logs -f app",
        "output": "Services run, ps shows health and ports, logs stream from the app.",
        "checkpoint": "Predict: app starts before Postgres accepts connections. What should the app do?"
      },
      {
        "heading": "Operating containers without destroying data",
        "explanation": "docker compose ps, logs and exec are daily tools. Restart a service, not the whole stack, when possible. WARNING: docker compose down -v deletes named volumes and can erase the production database in seconds. WARNING: docker system prune -a removes unused images and can delete rollback options; read its prompt. Tag releases, keep the previous image for rollback, and back up volumes with real database backups, because a volume is storage, not a backup.",
        "code": "docker compose restart app\ndocker compose exec db pg_isready -U company\ndocker volume ls",
        "output": "App restarts, Postgres reports accepting connections, volumes are listed.",
        "checkpoint": "Predict: container removed but volume kept. Where is the database data now?"
      }
    ],
    "workedExamples": [
      {
        "title": "From laptop to server identically",
        "prompt": "The app works locally but the server has a different Node version.",
        "reasoning": [
          "Package runtime and dependencies in the image.",
          "Tag with the release version.",
          "Run the same tag on the server behind nginx."
        ],
        "solution": "Build company-app:1.4.2, push to a registry or transfer it, run with Compose bound to localhost, and curl through nginx.",
        "result": "The exact tested artifact serves customers.",
        "whyItWorks": "Images remove environment drift between machines."
      },
      {
        "title": "Spot the mistake: latest everywhere",
        "prompt": "Production runs company-app:latest and nobody knows which build broke checkout.",
        "reasoning": [
          "Latest moved silently at some pull.",
          "Rollback target is unknown.",
          "Incident debate replaces evidence."
        ],
        "solution": "Tag every build with version or commit, record the deployed tag, and keep the previous image ready.",
        "result": "Deploys and rollbacks name exact artifacts.",
        "whyItWorks": "Immutable tags make change visible and reversible."
      },
      {
        "title": "Database vanished after cleanup",
        "prompt": "Someone ran docker compose down -v on a staging box that held the only copy of test data.",
        "reasoning": [
          "The -v flag removed named volumes.",
          "Containers were disposable; data was not.",
          "No backup existed."
        ],
        "solution": "Restore from backup if any, then ban -v outside throwaway environments and schedule real pg_dump backups.",
        "result": "The team learns volumes are data, with a process to match.",
        "whyItWorks": "WARNING: down -v is a data deletion command."
      }
    ],
    "guided": [
      {
        "prompt": "Write Compose services for app and Postgres: app on localhost 3000, database private with a named volume and password from environment.",
        "hints": [
          "Only app gets ports, bound to 127.0.0.1.",
          "Database gets a volume and no ports.",
          "Use ${POSTGRES_PASSWORD} rather than a written secret."
        ],
        "solution": "services: app image company-app:1.4.2, ports 127.0.0.1:3000:3000, environment DATABASE_URL pointing at db, depends_on db. db image postgres:16, environment POSTGRES_PASSWORD ${POSTGRES_PASSWORD}, volume db-data:/var/lib/postgresql/data. volumes: db-data.",
        "explanation": "The public surface is one local port; data persists in a named volume."
      }
    ],
    "misconceptions": [
      "Containers are not virtual machines; they share the host kernel and start in seconds.",
      "A volume is not a backup; deletion, corruption and ransomware still reach it.",
      "EXPOSE does not publish a port; the run or Compose ports setting does."
    ],
    "transfer": "Containerise a small project or sketch the Compose file for a Nigerian school portal: app, database, cache, volumes and which ports stay private.",
    "recap": [
      "Images are immutable recipes; containers are running instances.",
      "Layer order, .dockerignore and non-root users keep builds fast and safer.",
      "Compose names the stack; only the app port faces nginx.",
      "WARNING: down -v and prune can delete data and rollback images."
    ],
    "practice": [
      {
        "prompt": "Why copy package files before source?",
        "solution": "Dependency layer stays cached when only code changes."
      },
      {
        "prompt": "What does --rm do on docker run?",
        "solution": "Removes the container when it exits."
      },
      {
        "prompt": "How does the app reach Postgres in Compose?",
        "solution": "By service name, such as db, on the Compose network."
      },
      {
        "prompt": "Why avoid deploying only the latest tag?",
        "solution": "It does not identify the exact build for audit or rollback."
      },
      {
        "prompt": "Where must database files live to survive recreation?",
        "solution": "In a named volume or external managed database, with separate backups."
      }
    ]
  },
  "devops-7": {
    "prerequisites": [
      "You can use git branches and push to a remote.",
      "Lessons 3 and 6: services and images are familiar."
    ],
    "sections": [
      {
        "heading": "The pipeline stages in order",
        "explanation": "A sane order is checkout, install from lockfile, lint, test, build, package an artifact or image, deploy to staging, smoke test, then production with approval if needed. Each stage gates the next. Cache dependencies to save time and bandwidth, but never cache away correctness. Keep the pipeline definition in the repository, reviewed like code, so a new hire sees exactly how releases happen instead of asking who has the magic laptop.",
        "code": "git push origin feature/login-fix\n# Watch the checks on the pull request before merging",
        "output": "Checks run automatically and report pass or fail on the change.",
        "checkpoint": "Predict: tests pass locally but fail in CI. Name three environment differences to check."
      },
      {
        "heading": "Secrets and permissions in pipelines",
        "explanation": "Pipelines need credentials to push images or reach servers; store them as masked secrets, never in YAML. Give the deploy key the least power possible, ideally one server and one purpose, and prefer short-lived cloud credentials where available. Protect the main branch so merges require green checks and review. WARNING: a pipeline that echoes environment variables for debugging can leak secrets into logs that many people can read.",
        "code": "gh secret list\n# Names only are listed; values stay hidden",
        "output": "Secret names appear without values, confirming what the pipeline may use.",
        "checkpoint": "Predict: a secret was printed in a public log. Is deleting the log enough? What else?"
      },
      {
        "heading": "Deploying as a repeatable step",
        "explanation": "Deployment should pull the tested image tag, run migrations carefully, restart or recreate the service, then health check. Database migrations deserve special care: expand first, deploy code that tolerates both shapes, then contract later, so rollback stays possible. WARNING: a migration that drops a column in the same release as code still reading it can break production with no quick undo. Record commit, image tag, time and actor for every deploy.",
        "code": "docker compose pull app\ndocker compose up -d app\ncurl -fsS https://app.example.ng/health",
        "output": "New container starts and the health endpoint returns success.",
        "checkpoint": "Predict: health check fails after deploy. What are your first two actions?"
      },
      {
        "heading": "Rollback and feature flags",
        "explanation": "Rollback means returning to the previous known good artifact quickly; keep that image available and rehearse the command. Feature flags let code ship dark and turn on for a few users first, useful when a payment change must reach a small group in Nigeria before everyone. Flags need owners and removal dates or they become permanent confusion. The goal is small, reversible change, so a bad afternoon stays a bad hour, not a lost weekend.",
        "code": "docker compose images\n# Redeploy the previous tag, then health check again",
        "output": "Current and previous images are visible for a named rollback.",
        "checkpoint": "Predict: rollback code but not a destructive migration. What breaks and how was it preventable?"
      }
    ],
    "workedExamples": [
      {
        "title": "A pull request that cannot merge red",
        "prompt": "A change breaks checkout tests.",
        "reasoning": [
          "CI runs on the pull request.",
          "Branch protection requires green checks.",
          "Author fixes the test or the code, with evidence."
        ],
        "solution": "Push the fix, watch checks pass, then merge with the pipeline record attached.",
        "result": "Broken code never reached main or customers.",
        "whyItWorks": "Gates work when they are automatic and required."
      },
      {
        "title": "Spot the mistake: deploy from a laptop",
        "prompt": "Releases happen by SSH and git pull on production whenever someone remembers.",
        "reasoning": [
          "Server state drifts from the repository.",
          "Untested commits go live.",
          "Nobody can say which version runs."
        ],
        "solution": "Move build and test into CI, deploy a tagged image, and record the release.",
        "result": "Any engineer can release the same proven artifact.",
        "whyItWorks": "Repeatability is the product of a pipeline."
      },
      {
        "title": "Health check catches a bad release",
        "prompt": "New version starts but returns 500 on /health.",
        "reasoning": [
          "Pipeline marks deploy failed.",
          "Previous image is still available.",
          "Rollback runs and customers keep the old version."
        ],
        "solution": "Redeploy previous tag, curl health, then debug the failed build from logs and commit diff.",
        "result": "A bad release becomes a short incident, not an outage.",
        "whyItWorks": "Verification after deploy is part of deploying."
      }
    ],
    "guided": [
      {
        "prompt": "Design pipeline stages for a company API from push to production, including where approval and rollback live.",
        "hints": [
          "Start with install, lint, test, build.",
          "Staging before production.",
          "Approval before production, health check after."
        ],
        "solution": "Push triggers install with npm ci, lint, unit tests, image build tagged by commit, deploy staging, smoke tests, manual approval, production deploy, health check, automatic or one-command rollback to previous tag on failure.",
        "explanation": "Each stage produces evidence the next stage can trust."
      }
    ],
    "misconceptions": [
      "CI is not just running tests; it is integrating every change into a verified mainline.",
      "A pipeline with continue-on-error on tests is decoration, not protection.",
      "Deploying more often in smaller pieces is safer than rare giant releases, when checks are real."
    ],
    "transfer": "Map your current release process honestly, then mark which steps a pipeline should automate first for the biggest risk reduction.",
    "recap": [
      "Install from lockfile, test, build, package, deploy, health check.",
      "Secrets stay masked and least-privilege; main stays protected.",
      "Migrations must keep rollback possible.",
      "Small reversible releases beat heroic midnight deploys."
    ],
    "practice": [
      {
        "prompt": "What tags should a built image carry?",
        "solution": "Version or commit SHA, so the exact artifact is identifiable."
      },
      {
        "prompt": "Why protect the main branch?",
        "solution": "To require green checks and review before merge."
      },
      {
        "prompt": "What is a smoke test after deploy?",
        "solution": "A quick check that key endpoints respond correctly live."
      },
      {
        "prompt": "When is manual approval wise?",
        "solution": "Before production changes with high risk, such as payments or migrations."
      },
      {
        "prompt": "What records should every deploy leave?",
        "solution": "Commit, artifact tag, time, actor and health result."
      }
    ]
  },
  "devops-8": {
    "prerequisites": [
      "Lesson 1 permissions and Lesson 6 Docker basics.",
      "You know what a git commit history is."
    ],
    "sections": [
      {
        "heading": "Config in the environment, code in git",
        "explanation": "The same build should run in staging and production with different environment values. Read settings at startup and fail fast with a clear message when a required variable is missing, instead of limping to a confusing error later. Validate shapes: a port must be a number, a URL must parse. Defaults are fine for harmless values like log level, never for passwords. This separation lets you promote one tested artifact across environments with confidence.",
        "code": "printenv | grep -E '^(NODE_ENV|PORT)='\n# Never print secret values into shared logs",
        "output": "Only non-secret settings are shown; secrets stay unprinted.",
        "checkpoint": "Predict: app starts with DATABASE_URL missing and fails on first request. What startup check prevents that?"
      },
      {
        "heading": "Storing secrets on a small server",
        "explanation": "For one server, an env file owned by deploy or root with mode 600, loaded by systemd EnvironmentFile or Compose env_file, is a reasonable start. A secret manager adds audit, rotation and per-service access as you grow. Each service gets its own credentials: the app database user is not the backup user, and a read-only reporting key cannot move money. WARNING: chmod 644 on .env lets every local account read your payment keys.",
        "code": "sudo install -m 600 -o deploy -g deploy /dev/null /srv/company/.env\nls -l /srv/company/.env",
        "output": "The env file exists with mode -rw------- owned by deploy.",
        "checkpoint": "Predict: the app runs as www-data but .env is 600 deploy. What fails and what are two fixes?"
      },
      {
        "heading": "Keeping secrets out of every leak path",
        "explanation": "Add .env to .gitignore and .dockerignore before the first commit. Scan repositories for leaked keys with tools your git host provides. Never paste secrets into chat, tickets or screenshots; share variable names and where to fetch values instead. Logs must redact tokens and passwords, including error reports sent to third parties. A Nigerian team sharing a screen on a call should treat visible terminals as public and close secret files first.",
        "code": "grep -n '^\\.env$' .gitignore .dockerignore\ngit status --short",
        "output": "Both ignore files list .env and git does not offer it for commit.",
        "checkpoint": "Predict: .env was committed before .gitignore existed. Does adding the ignore rule untrack it?"
      },
      {
        "heading": "Rotation: the day a secret leaks",
        "explanation": "Rotation means issuing a new credential, deploying it, verifying, then revoking the old one. Order matters so service never stops. If a key leaked publicly, revoke first and accept brief breakage over fraud. Know where each secret is used before the emergency: payment provider, database, email, storage, CI. Practise rotating a low-risk key quarterly. WARNING: deleting a leaked key from git without revoking it leaves a working credential in every clone.",
        "code": "# 1 create new key at provider\n# 2 update secret store and redeploy\n# 3 verify health and payments test\n# 4 revoke old key",
        "output": "New key verified in production before the old key stops working.",
        "checkpoint": "Predict: two services share one API key. What does rotation now risk?"
      }
    ],
    "workedExamples": [
      {
        "title": "New engineer needs local config",
        "prompt": "A developer needs to run the app without production secrets.",
        "reasoning": [
          "Give .env.example with names and placeholders.",
          "Issue sandbox keys for payments and email.",
          "Local database runs in Compose."
        ],
        "solution": "Copy .env.example to .env, fill sandbox values, start Compose, and confirm no production data is reachable.",
        "result": "Development works with zero production exposure.",
        "whyItWorks": "Shape is shared; secrets are not."
      },
      {
        "title": "Spot the mistake: key in the repo",
        "prompt": "A payment secret was committed to a private repository for a week.",
        "reasoning": [
          "Private does not mean safe; clones and forks retain it.",
          "Contractors may have copies.",
          "The key must be treated as leaked."
        ],
        "solution": "Rotate at the provider, deploy the new key, revoke the old, then purge history if needed and add secret scanning.",
        "result": "The leaked value becomes useless.",
        "whyItWorks": "Revocation is the fix; deletion is housekeeping."
      },
      {
        "title": "Staging pointed at production database",
        "prompt": "A copied .env made staging write to production data.",
        "reasoning": [
          "Environment values were cloned without review.",
          "No banner showed which environment was live.",
          "Backups saved the day, barely."
        ],
        "solution": "Use separate credentials per environment, name databases clearly, and show environment in admin UI and logs.",
        "result": "Staging cannot touch production even by mistake.",
        "whyItWorks": "Separation must be structural, not carefulness."
      }
    ],
    "guided": [
      {
        "prompt": "List secrets for a small e-commerce server and assign each an owner, storage place and rotation trigger.",
        "hints": [
          "Think database, payments, email, storage, CI.",
          "One credential per service and environment.",
          "Leak, departure and schedule all trigger rotation."
        ],
        "solution": "DATABASE_URL for app user in server env 600, payment secret in provider plus secret store, email API key per environment, storage keys least-privilege, CI deploy key restricted to one server. Rotate on leak, staff exit and quarterly for high value keys.",
        "explanation": "An inventory turns rotation from panic into procedure."
      }
    ],
    "misconceptions": [
      "Base64 encoding a secret is not encryption; anyone can decode it.",
      "A private repository is not a secret store; history and clones spread values.",
      "Environment variables are not automatically safe; who can read the process environment matters."
    ],
    "transfer": "Inventory secrets for a project you know without writing values: name, where stored, who can read, last rotated, and what breaks if revoked.",
    "recap": [
      "Code in git, config in environment, secrets in protected storage.",
      "Mode 600, per-service credentials and ignore files prevent casual leaks.",
      "Fail fast when required config is missing or malformed.",
      "Leaked means rotate and revoke, not merely delete."
    ],
    "practice": [
      {
        "prompt": "What mode should a server .env file have?",
        "solution": "600, owned by the account that must read it."
      },
      {
        "prompt": "Why commit .env.example?",
        "solution": "It documents required names without real values."
      },
      {
        "prompt": "First step when a payment key leaks publicly?",
        "solution": "Revoke or rotate it at the provider immediately, then deploy the replacement."
      },
      {
        "prompt": "Why separate credentials per environment?",
        "solution": "A staging mistake or leak cannot reach production."
      },
      {
        "prompt": "Name two leak paths besides git.",
        "solution": "Logs, screenshots, chat, Docker images, error reports or backups."
      }
    ]
  },
  "devops-9": {
    "prerequisites": [
      "You can connect to Postgres and run simple queries.",
      "Lesson 8: database credentials are handled as secrets."
    ],
    "sections": [
      {
        "heading": "Logical backups with pg_dump",
        "explanation": "pg_dump produces a consistent logical copy while the database runs. Custom format -Fc compresses and lets pg_restore choose objects. Name files with date and database, write to a directory only backup and admin accounts can read, and check the exit code; a half-written file from a full disk is not a backup. For larger databases, physical base backups plus write-ahead log archiving enable point-in-time recovery, restoring to just before a bad delete.",
        "code": "pg_dump -Fc -h localhost -U company -d company_prod -f /srv/backups/company_prod-2026-05-04.dump\necho exit:$?\nls -lh /srv/backups/",
        "output": "Exit 0 and a sensibly sized dump file with restricted permissions.",
        "checkpoint": "Predict: dump file is 0 bytes but cron reported success. What checks were missing?"
      },
      {
        "heading": "Copies, encryption and retention",
        "explanation": "Follow a 3-2-1 shape: three copies, two kinds of storage, one off-site. Encrypt before upload so a leaked bucket does not leak customer records, and keep keys separate from the backups. Retain daily, weekly and monthly points because corruption may be discovered late. A Nigerian company should consider restore bandwidth too: a huge backup on slow internet may miss the recovery time objective, so test download speed, not just upload.",
        "code": "sha256sum /srv/backups/company_prod-2026-05-04.dump\n# Upload encrypted copy to object storage in another account or region",
        "output": "A checksum is recorded to verify the uploaded copy matches.",
        "checkpoint": "Predict: backups and server share one cloud account and it is compromised. What still protects you?"
      },
      {
        "heading": "Restore into a test database, never over prod",
        "explanation": "Create a fresh database and pg_restore into it, then run checks: table counts, latest order date, a known customer lookup. WARNING: pg_restore with --clean drops objects before recreating them; pointing it at production by mistake destroys live data. Read the target database name aloud before pressing enter. Time the drill and write the runbook with exact commands, credentials location and who approves a production restore.",
        "code": "createdb -h localhost -U company company_restore_test\npg_restore -h localhost -U company -d company_restore_test /srv/backups/company_prod-2026-05-04.dump\npsql -h localhost -U company -d company_restore_test -c 'select count(*) from orders;'",
        "output": "Restore completes and the orders count matches expectation.",
        "checkpoint": "Predict: restore succeeds but counts are from last month. Which backup did you actually use?"
      },
      {
        "heading": "Scheduling and monitoring the boring miracle",
        "explanation": "Automate with a systemd timer or cron, alert on failure and on missing success, and monitor backup age and size trends. A sudden tiny dump often means the job backed up an empty database. Rotate old files only after newer restores are proven. Drill monthly into a test database and quarterly onto a fresh server if the business depends on it. The drill report, duration, data timestamp and checker name, belongs where management can see it.",
        "code": "systemctl list-timers | grep -i backup\njournalctl -u company-backup --since today --no-pager",
        "output": "Timer scheduled and today backup log shows success with size and duration.",
        "checkpoint": "Predict: backups succeed daily but nobody restores for a year. What risks stay hidden?"
      }
    ],
    "workedExamples": [
      {
        "title": "A table was dropped at noon",
        "prompt": "An admin dropped the payments table in production.",
        "reasoning": [
          "Stop writes if possible and note the exact time.",
          "Restore latest backup into a test database.",
          "Copy the table back or restore point-in-time if WAL exists."
        ],
        "solution": "Restore dump to company_restore_test, verify payments counts, then restore only that table into production with approval.",
        "result": "Payments return with a known data gap, communicated honestly.",
        "whyItWorks": "Test-database restore avoids making the incident bigger."
      },
      {
        "title": "Spot the mistake: backups on the same disk",
        "prompt": "Nightly dumps sit in /srv/backups on the only server.",
        "reasoning": [
          "Disk failure takes database and backups together.",
          "Ransomware reaches both.",
          "Retention is whatever disk space allows."
        ],
        "solution": "Encrypt and copy off-server to separate storage, keep dated retention, and drill restores.",
        "result": "One machine loss no longer ends the company.",
        "whyItWorks": "Same-disk copies are convenience, not protection."
      },
      {
        "title": "Restore drill finds a missing extension",
        "prompt": "Restore fails because an extension is absent on the new server.",
        "reasoning": [
          "Drill exposed it before a real disaster.",
          "Runbook gains the install step.",
          "Next drill passes end to end."
        ],
        "solution": "Install the extension package, rerun restore into a fresh test database, record duration and checks.",
        "result": "Recovery procedure becomes complete and timed.",
        "whyItWorks": "Drills exist to find exactly these gaps cheaply."
      }
    ],
    "guided": [
      {
        "prompt": "Design a backup plan for a small logistics company: frequency, copies, retention, encryption, drill and alerts.",
        "hints": [
          "Start from RPO and RTO the business accepts.",
          "Separate account or region for one copy.",
          "Alert on failure and on stale success."
        ],
        "solution": "Hourly WAL or four-hourly dumps if RPO is tight, nightly full dump encrypted to object storage in a separate account, 14 daily plus 8 weekly plus 6 monthly retention, monthly restore drill into test database, alerts if no success in 26 hours.",
        "explanation": "The plan states data loss, downtime, copies and proof."
      }
    ],
    "misconceptions": [
      "A database volume snapshot alone is not a tested backup strategy.",
      "Backups containing customer data must be encrypted and access controlled like production.",
      "Deleting old backups before proving new restores can leave zero good copies."
    ],
    "transfer": "Write the recovery promise for a business you know: maximum data loss, maximum downtime, backup locations and last proven restore date.",
    "recap": [
      "pg_dump in custom format, checked exit code, restricted permissions.",
      "Encrypted off-server copies with dated retention.",
      "Restore into a test database and verify counts; WARNING: --clean can drop live objects.",
      "Schedule, alert and drill, because untested backups are rumours."
    ],
    "practice": [
      {
        "prompt": "Which format flag gives compressed selective restore?",
        "solution": "-Fc, custom format."
      },
      {
        "prompt": "How do you list dump contents without restoring?",
        "solution": "pg_restore --list file.dump."
      },
      {
        "prompt": "What is RTO?",
        "solution": "Recovery time objective: acceptable downtime to restore service."
      },
      {
        "prompt": "Why checksum a backup?",
        "solution": "To prove the stored copy is unchanged and complete."
      },
      {
        "prompt": "Name the safest first restore target.",
        "solution": "A new test database, never production."
      }
    ]
  },
  "devops-10": {
    "prerequisites": [
      "Lesson 3: workers run as systemd services.",
      "You understand HTTP requests and database uniqueness."
    ],
    "sections": [
      {
        "heading": "The queue shape: producer, broker, worker",
        "explanation": "The web app, producer, writes a job describing work, such as send_receipt with an order id, to a broker like Redis, Postgres or a managed queue. Workers pull jobs, do the work and acknowledge success. If a worker dies mid-job, the job becomes visible again for another worker, which is why handlers must tolerate repeats. Keep payloads small and reference database records rather than copying whole customer objects that go stale.",
        "code": "# Job payload example\n{\"type\":\"send_receipt\",\"order_id\":1042,\"idempotency_key\":\"receipt-1042\"}",
        "output": "A small durable job naming the work and its unique key.",
        "checkpoint": "Predict: worker sends email then crashes before acknowledging. What happens next?"
      },
      {
        "heading": "Idempotency and unique keys",
        "explanation": "Give each job an idempotency key and store processed keys with a unique database constraint. Before charging, emailing or crediting, check or insert that key atomically. Payment providers often accept idempotency keys too; use them. WARNING: a retry without idempotency can double-charge a customer or send five debit alerts, turning a network blip into a trust incident. Design the duplicate case first, because queues deliver at least once in practice, not exactly once.",
        "code": "CREATE UNIQUE INDEX receipts_order_unique ON receipts(order_id);\n-- Insert fails on duplicate, so the second run stops safely",
        "output": "The database itself refuses a second receipt for one order.",
        "checkpoint": "Predict: two workers process the same job simultaneously. Which mechanism decides the winner?"
      },
      {
        "heading": "Retries, backoff and dead letters",
        "explanation": "Transient failures, a provider timeout, deserve retries with exponential backoff and jitter: wait 1, 2, 4, 8 minutes with randomness so many jobs do not retry in a thundering herd. Permanent failures, an invalid phone number, should not retry forever. After a set attempts limit, move the job to a dead-letter queue with the error, alert a human, and provide a replay path after fixing the cause. Record attempts and last error on the job.",
        "code": "attempt 1 fail -> retry in 60s\nattempt 2 fail -> retry in 240s\nattempt 5 fail -> dead-letter + alert",
        "output": "Retries space out, then the job parks for inspection instead of looping.",
        "checkpoint": "Predict: provider is down for an hour. How does backoff protect both sides?"
      },
      {
        "heading": "Cron and timers without overlap",
        "explanation": "Cron fields are minute, hour, day of month, month, weekday. Set timezone deliberately; servers often run UTC while the business thinks in Africa/Lagos, so a 2 a.m. report may run at 3 a.m. local. Use absolute paths, capture output to logs, and prevent overlap with flock so a slow job does not stack copies of itself. systemd timers add journal logging and persistent catch-up after downtime. WARNING: a cron job deleting old files needs the same care as any destructive command.",
        "code": "15 2 * * * flock -n /tmp/report.lock /usr/local/bin/company-nightly-report >> /var/log/company/report.log 2>&1\ncrontab -l",
        "output": "The job runs daily at 02:15 server time, once at a time, with logged output.",
        "checkpoint": "Predict: server is UTC and report must run 02:15 Lagos time. What cron hour do you set?"
      }
    ],
    "workedExamples": [
      {
        "title": "Checkout stays fast during SMS outage",
        "prompt": "The SMS provider slows to thirty seconds per message.",
        "reasoning": [
          "Checkout writes order and enqueues notification.",
          "Customer gets confirmation immediately.",
          "Worker retries SMS with backoff."
        ],
        "solution": "Return success after enqueue, process send_sms jobs in workers, and alert if queue age grows.",
        "result": "Sales continue while messages catch up.",
        "whyItWorks": "Queues decouple customer speed from provider health."
      },
      {
        "title": "Spot the mistake: retry charged twice",
        "prompt": "A payment job timed out and retried, charging the customer again.",
        "reasoning": [
          "Timeout did not prove the first charge failed.",
          "No idempotency key was sent.",
          "No unique constraint recorded the attempt."
        ],
        "solution": "Send a stable idempotency key per order, store provider reference uniquely, and reconcile before recharging.",
        "result": "Retries become safe and auditable.",
        "whyItWorks": "At-least-once delivery demands idempotent effects."
      },
      {
        "title": "Nightly report ran three times",
        "prompt": "Cron started the report while the previous run still worked.",
        "reasoning": [
          "No lock prevented overlap.",
          "Three reports emailed management.",
          "Data snapshots disagreed."
        ],
        "solution": "Wrap with flock -n, log start and finish, and make report generation idempotent per date.",
        "result": "One report per night, with evidence.",
        "whyItWorks": "Scheduled work needs overlap protection."
      }
    ],
    "guided": [
      {
        "prompt": "Design jobs for an online shop: receipt email, stock sync and nightly reconciliation, with keys, retries and alerts.",
        "hints": [
          "Name each job type and unique key.",
          "Separate transient from permanent failures.",
          "Alert on queue age and dead letters."
        ],
        "solution": "send_receipt keyed by order_id, stock_sync keyed by product and version, reconciliation keyed by date. Retry transient errors five times with backoff, dead-letter permanent failures, alert when oldest job waits over ten minutes.",
        "explanation": "Each job is repeatable, bounded and observable."
      }
    ],
    "misconceptions": [
      "Exactly-once delivery is not a practical promise; design for at-least-once with idempotency.",
      "Cron is not a queue; it starts work by time and does not manage retries or backlog.",
      "More workers always help is false when the database or provider is the bottleneck."
    ],
    "transfer": "List slow or flaky tasks in a product you know and classify each as request, queue job or scheduled job, with its idempotency key.",
    "recap": [
      "Queues move slow work out of customer requests.",
      "Idempotency keys and unique constraints make retries safe.",
      "Backoff, attempt limits and dead letters bound failure.",
      "Cron needs timezone care, absolute paths, logs and flock."
    ],
    "practice": [
      {
        "prompt": "What timezone does cron use by default?",
        "solution": "The server system timezone, often UTC."
      },
      {
        "prompt": "What does flock -n do in a cron line?",
        "solution": "Runs only if the lock is free, preventing overlap."
      },
      {
        "prompt": "Why add jitter to backoff?",
        "solution": "To spread retries and avoid synchronised bursts."
      },
      {
        "prompt": "Where do exhausted jobs go?",
        "solution": "A dead-letter queue or table for inspection and replay."
      },
      {
        "prompt": "What should a job payload contain?",
        "solution": "Small references such as ids and an idempotency key, not stale copies."
      }
    ]
  },
  "devops-11": {
    "prerequisites": [
      "Lesson 10 queues and Lesson 9 database basics.",
      "You can run redis-cli against a practice instance."
    ],
    "sections": [
      {
        "heading": "Cache-aside, step by step",
        "explanation": "On read, check Redis for a key like product:1042. Hit: return it. Miss: query Postgres, store the result with a TTL, return it. On update, delete or refresh the key so the next read reloads. Choose TTL by how stale data may be: a homepage banner may live an hour, a price minutes, a bank balance never as a casual cache. Measure hit rate and latency, because caching unpopular data only adds complexity and memory cost.",
        "code": "redis-cli GET product:1042\nredis-cli SET product:1042 '{\"id\":1042,\"price\":45000}' EX 300\nredis-cli TTL product:1042",
        "output": "First GET may be nil, then the value exists with about 300 seconds to live.",
        "checkpoint": "Predict: price changes in Postgres but cache TTL has four minutes left. What do customers see?"
      },
      {
        "heading": "Keys, privacy and correctness",
        "explanation": "Key names should namespace by purpose and version, such as shop:v2:product:1042, so a format change does not read old shapes. Never cache per-user private data under a shared key; one customer seeing another orders is a breach, not a bug report. Include locale or currency in the key when values differ. Serialize carefully and validate on read, because cache contents are still data that can be wrong, old or tampered with if Redis is exposed.",
        "code": "redis-cli --scan --pattern 'shop:v2:product:*' | head\nredis-cli TYPE shop:v2:product:1042",
        "output": "Matching keys listed without blocking the server with KEYS in production.",
        "checkpoint": "Predict: why is KEYS * dangerous on a busy production Redis?"
      },
      {
        "heading": "Eviction, memory and stampedes",
        "explanation": "Redis memory is finite. Set maxmemory and an eviction policy such as allkeys-lru for a pure cache, so old entries make room. Monitor used memory, hit rate and evictions with INFO. A stampede happens when a hot key expires and hundreds of requests rebuild it at once, hammering the database. Mitigations include locking the rebuild, serving slightly stale while refreshing, and jittering TTLs so keys do not expire together after a deploy.",
        "code": "redis-cli INFO stats | grep -E 'keyspace_hits|keyspace_misses|evicted_keys'\nredis-cli INFO memory | grep used_memory_human",
        "output": "Hit, miss and eviction counters plus current memory use.",
        "checkpoint": "Predict: hit rate is 20 percent and memory is full. Is this cache earning its keep?"
      },
      {
        "heading": "Securing and persisting Redis",
        "explanation": "Bind Redis to localhost or a private network, require authentication, and never expose port 6379 to the internet; open Redis instances are routinely wiped or hijacked. Persistence options RDB snapshots and AOF logs help restart recovery for queues and sessions, but they are not backups. WARNING: FLUSHALL and FLUSHDB delete data immediately with no undo. Decide whether Redis is a disposable cache or a store of record for jobs, because the protection each needs differs.",
        "code": "redis-cli -h 127.0.0.1 ping\nsudo ss -tlnp | grep 6379",
        "output": "PONG from localhost, and the listener is not bound to the public interface.",
        "checkpoint": "Predict: Redis holds the only copy of queued jobs and restarts without persistence. What is lost?"
      }
    ],
    "workedExamples": [
      {
        "title": "Product pages stop hammering Postgres",
        "prompt": "Every product view queries three tables.",
        "reasoning": [
          "Cache product JSON for five minutes.",
          "Invalidate on product update.",
          "Measure hit rate and database load."
        ],
        "solution": "Cache-aside with shop:v2:product:id keys, EX 300, delete key on update, dashboard hit rate.",
        "result": "Pages speed up and Postgres load falls, prices stay fresh on edit.",
        "whyItWorks": "Hot read data with bounded staleness is the ideal cache case."
      },
      {
        "title": "Spot the mistake: cached account page",
        "prompt": "A dashboard response was cached under dashboard:home for everyone.",
        "reasoning": [
          "First user data was served to later users.",
          "Private data met a shared key.",
          "No TTL review caught it."
        ],
        "solution": "Remove shared caching of private responses, key strictly per user if caching is truly needed, and audit logs for exposure.",
        "result": "Privacy restored and cache rules documented.",
        "whyItWorks": "Correctness and privacy outrank speed."
      },
      {
        "title": "Hot key expiry stampede",
        "prompt": "A campaign page key expired and the database spiked.",
        "reasoning": [
          "Thousands rebuilt the same value at once.",
          "No lock or stale serving existed.",
          "TTL had no jitter."
        ],
        "solution": "Add rebuild lock, serve stale briefly during refresh, and jitter TTLs by a few minutes.",
        "result": "Expiry becomes a non-event.",
        "whyItWorks": "Plan for the moment popular cache entries die."
      }
    ],
    "guided": [
      {
        "prompt": "Choose cache keys, TTLs and invalidation for product list, exchange rate and user session data.",
        "hints": [
          "Separate public from private data.",
          "TTL follows acceptable staleness.",
          "Sessions need security care, not casual caching."
        ],
        "solution": "shop:v2:products:page:1 TTL 120s invalidated on catalogue change; rates:NGN-USD TTL 60s refreshed from provider; sessions stored server-side with secure random ids and expiry, never shared keys, Redis authenticated and private.",
        "explanation": "Each data type gets a staleness and privacy decision."
      }
    ],
    "misconceptions": [
      "Redis is not automatically a database replacement; durability and query needs differ.",
      "Longer TTL is not always better; it trades freshness for speed.",
      "Caching cannot fix a missing database index forever; measure the real bottleneck."
    ],
    "transfer": "Pick three reads in an app you know and decide cache or not, with key, TTL, invalidation and privacy reasoning for each.",
    "recap": [
      "Cache-aside: check, load on miss, store with TTL, invalidate on write.",
      "Keys namespace purpose, version and audience; private data stays private.",
      "Watch hit rate, memory and evictions; prevent stampedes.",
      "Bind and authenticate Redis; WARNING: FLUSHALL destroys everything."
    ],
    "practice": [
      {
        "prompt": "What does EX 300 mean in SET?",
        "solution": "Expire the key after 300 seconds."
      },
      {
        "prompt": "How do you inspect remaining TTL?",
        "solution": "TTL key in redis-cli."
      },
      {
        "prompt": "Why jitter TTLs?",
        "solution": "So many keys do not expire and rebuild simultaneously."
      },
      {
        "prompt": "Which eviction policy suits a pure cache?",
        "solution": "allkeys-lru or a similar least-recently-used policy with maxmemory set."
      },
      {
        "prompt": "Should port 6379 face the internet?",
        "solution": "No. Bind privately and require authentication."
      }
    ]
  },
  "devops-12": {
    "prerequisites": [
      "Lesson 3 journal logs and Lesson 4 nginx logs.",
      "You know HTTP status codes and basic percentiles."
    ],
    "sections": [
      {
        "heading": "Logs that answer questions",
        "explanation": "Log events with timestamp, level, service, request id, route, status and duration in structured JSON. A request id lets you follow one customer journey across nginx, app and worker logs. Never log passwords, tokens, full card data or unnecessary personal details; logs get copied to places with wider access. Rotate and retain logs deliberately, because a full disk from debug logging has taken down many small servers. INFO for normal milestones, WARN for recoverable trouble, ERROR for failed work.",
        "code": "journalctl -u company-api --since '1 hour ago' -o cat | tail -n 5\nsudo tail -n 5 /var/log/nginx/access.log",
        "output": "Recent structured app events and matching nginx requests.",
        "checkpoint": "Predict: a customer reports a failed order at 14:03. Which fields find their request fastest?"
      },
      {
        "heading": "Metrics: RED and USE",
        "explanation": "For services track RED: request rate, error rate and duration, using percentiles like p95 because averages hide slow customers. For resources track USE: utilisation, saturation and errors for CPU, memory, disk and network. Business metrics matter too: orders per hour, payment success rate, queue age. A flat orders graph during a marketing push in Nigeria is an alarm even if servers look calm. Graph trends, not just current values, so slow leaks are visible.",
        "code": "df -h /\nfree -h\nuptime",
        "output": "Disk, memory and load snapshots to compare with graphed trends.",
        "checkpoint": "Predict: average latency is fine but p95 is eight seconds. Who is suffering?"
      },
      {
        "heading": "Alerts with owners and runbooks",
        "explanation": "Alert on symptoms users feel: 5xx rate above threshold for five minutes, health check failing, certificate expiring in fourteen days, disk above eighty percent, oldest queue job too old, no successful backup in twenty-six hours. Each alert names an owner, severity and runbook link with first checks. Test alerts by causing the condition in staging or with a test notification. Route critical alerts to phone-visible channels, because email alone sleeps through incidents.",
        "code": "curl -fsS https://app.example.ng/health\n# Alert if this fails repeatedly from an external checker",
        "output": "Health endpoint success, or an alert path that has been proven to fire.",
        "checkpoint": "Predict: CPU alerts fire nightly during reports and get ignored. How do you fix the alert?"
      },
      {
        "heading": "SLOs, error budgets and review",
        "explanation": "A service level objective states the reliability target, such as 99.9 percent successful requests over thirty days. The error budget is the allowed failure; spending it fast means pausing risky releases to fix reliability. Review incidents and alert quality monthly: which alerts fired, which were noise, which outages had no alert. Observability is a feedback loop for engineering priorities, not a wall of graphs for visitors. Keep dashboards few, current and tied to decisions.",
        "code": "# SLO: 99.9% of checkout requests succeed over 30 days\n# Budget burn alert: fast burn pages, slow burn tickets",
        "output": "A written target that turns reliability into a managed budget.",
        "checkpoint": "Predict: error budget is exhausted before a big feature launch. What should change?"
      }
    ],
    "workedExamples": [
      {
        "title": "Checkout errors found before customers call",
        "prompt": "Payment provider starts timing out at 19:40.",
        "reasoning": [
          "Error rate and p95 duration alerts fire.",
          "Runbook says check provider status and queue age.",
          "Team enables queued retries and posts status."
        ],
        "solution": "Page on-call with dashboard and runbook, fail over to retry queue, communicate delay to customers.",
        "result": "Impact is contained and explained early.",
        "whyItWorks": "Symptom alerts plus runbooks shorten incidents."
      },
      {
        "title": "Spot the mistake: alert on everything",
        "prompt": "The team alerts on CPU, memory, restarts and every error log.",
        "reasoning": [
          "Phones buzz all day with non-actionable noise.",
          "Real outage alert is muted with the rest.",
          "Nobody owns tuning."
        ],
        "solution": "Keep few symptom alerts with thresholds and owners, move the rest to dashboards and weekly review.",
        "result": "Alerts regain meaning and get answered.",
        "whyItWorks": "An ignored alert system is no alert system."
      },
      {
        "title": "Disk filled by logs",
        "prompt": "The server stops accepting orders; disk is 100 percent.",
        "reasoning": [
          "df -h confirms root full.",
          "Log directory grew without rotation.",
          "Database cannot write."
        ],
        "solution": "Rotate and compress logs, set retention, alert at eighty percent, and add disk to the dashboard.",
        "result": "Service recovers and the cause cannot silently return.",
        "whyItWorks": "Capacity signals belong in observability."
      }
    ],
    "guided": [
      {
        "prompt": "Design alerts for a company API: five conditions, thresholds, owner and first runbook step for each.",
        "hints": [
          "Alert on user pain and looming failure.",
          "Include backup and certificate expiry.",
          "Every alert needs an owner and first action."
        ],
        "solution": "5xx over 2 percent for 5 minutes page on-call check deploys and provider; health check failing 3 times page check systemd and nginx; disk over 80 percent ticket clean logs; queue oldest job over 10 minutes check workers; no backup success 26 hours check backup timer; certificate under 14 days check renewal.",
        "explanation": "Each alert is actionable before customers escalate."
      }
    ],
    "misconceptions": [
      "More dashboards do not equal observability; answered questions do.",
      "Average latency hides the slowest customers; percentiles reveal them.",
      "Logs with secrets create a second breach surface while debugging the first."
    ],
    "transfer": "For a service you use, list three user-pain signals, how you would measure each, and who should be alerted at what threshold.",
    "recap": [
      "Structured logs with request ids, no secrets, rotated retention.",
      "RED for services, USE for resources, business metrics for reality.",
      "Few actionable alerts, named owners, tested paths, runbooks.",
      "SLOs and error budgets turn reliability into decisions."
    ],
    "practice": [
      {
        "prompt": "What does p95 latency mean?",
        "solution": "95 percent of requests finished at or below that duration."
      },
      {
        "prompt": "Name three alert conditions beyond CPU.",
        "solution": "Error rate, health check failure, disk, queue age, backup staleness, certificate expiry."
      },
      {
        "prompt": "Why include request ids in logs?",
        "solution": "To trace one request across services and log files."
      },
      {
        "prompt": "What belongs in a runbook first step?",
        "solution": "The safest immediate checks and mitigation for that alert."
      },
      {
        "prompt": "How often should alert quality be reviewed?",
        "solution": "Regularly, such as monthly and after every incident."
      }
    ]
  },
  "devops-13": {
    "prerequisites": [
      "Lessons 4, 6 and 11: nginx, containers and Redis.",
      "You can read latency and error metrics from Lesson 12."
    ],
    "sections": [
      {
        "heading": "Measure the bottleneck before buying servers",
        "explanation": "Profile where time goes: app CPU, database queries, external providers, network. One missing index can make ten servers wait on the same slow query. Load test staging with realistic data and traffic shape, watching error rate, p95 latency, database connections and queue age. Set a target from the business: how many orders per minute during the campaign, at what response time. Scaling without a target is shopping, and with naira budgets, expensive shopping.",
        "code": "curl -s -o /dev/null -w '%{time_total}\\n' https://app.example.ng/\n# Repeat under load test and watch p95, errors and database load",
        "output": "A baseline response time to compare against loaded behaviour.",
        "checkpoint": "Predict: CPU is idle but latency is high. Where is time probably going?"
      },
      {
        "heading": "Stateless apps and shared sessions",
        "explanation": "Store sessions in Redis or the database, uploads in object storage, and configuration in the environment, so any instance can handle any request and a dead instance loses nothing. Sticky sessions, pinning a user to one server, can work short term but unbalance load and break on deploys. Background workers scale separately from web instances. Scheduled jobs must run once, using a lock or a single designated runner, or every instance sends the nightly report.",
        "code": "# Session store: Redis, shared by all app instances\n# Uploads: object storage, not local disk\n# Cron: one runner or a distributed lock",
        "output": "Shared state locations that make instances interchangeable.",
        "checkpoint": "Predict: uploads saved to local disk on instance A, requested from B. What happens?"
      },
      {
        "heading": "Load balancing with nginx",
        "explanation": "An upstream block lists app instances; least_conn sends new work to the least busy. Nginx marks failing instances temporarily out after errors, a passive health check. Terminate TLS at nginx or a cloud load balancer, keep app ports private, and preserve forwarded headers so logs and rate limits see real clients. Deploy by draining or replacing instances one at a time so capacity never drops to zero. Test killing one instance during staging load.",
        "code": "sudo nginx -t && sudo systemctl reload nginx\nfor i in 1 2 3 4; do curl -s https://app.example.ng/health; echo; done",
        "output": "Config valid and repeated health responses succeed across instances.",
        "checkpoint": "Predict: one instance dies. What do customers see and what do logs show?"
      },
      {
        "heading": "Protecting the database and the budget",
        "explanation": "Each app instance opens database connections; ten instances times twenty connections can exceed Postgres limits. Use a pooler such as PgBouncer, tune pool sizes, add indexes, cache hot reads and consider read replicas for reporting. A CDN serves static assets and cacheable pages near customers, cutting origin load. Autoscaling needs ceilings and billing alerts, because a traffic spike or attack can convert directly into a shocking invoice. Scale down after the campaign; idle servers still bill.",
        "code": "psql -c \"select count(*) from pg_stat_activity;\"\n# Compare with max_connections before adding instances",
        "output": "Current connection count to judge pooling headroom.",
        "checkpoint": "Predict: web tier doubles but orders do not. Which shared limits do you inspect?"
      }
    ],
    "workedExamples": [
      {
        "title": "Campaign traffic handled calmly",
        "prompt": "A radio mention triples visits for two hours.",
        "reasoning": [
          "Load test predicted the bottleneck was product queries.",
          "Cache and index fixed it first.",
          "Two stateless instances balanced behind nginx."
        ],
        "solution": "Pre-scale web instances, warm cache, watch p95 and database connections, scale down after.",
        "result": "Customers browse and buy; costs return to normal after.",
        "whyItWorks": "Preparation beats emergency scaling."
      },
      {
        "title": "Spot the mistake: more servers, same outage",
        "prompt": "Team adds four app servers during slowness; site gets worse.",
        "reasoning": [
          "All instances hammer one unindexed query.",
          "Database connections exhaust.",
          "Errors rise with capacity."
        ],
        "solution": "Pool connections, add the index, cache hot reads, then scale web tier to measured need.",
        "result": "Latency falls because the bottleneck was treated.",
        "whyItWorks": "Scaling the wrong tier amplifies the problem."
      },
      {
        "title": "Instance dies during peak",
        "prompt": "One app container crashes under load.",
        "reasoning": [
          "Load balancer stops sending it traffic.",
          "Other instance absorbs requests.",
          "Alert fires and replacement starts."
        ],
        "solution": "Verify error rate stays low, inspect crash logs, fix memory leak, and keep headroom for one instance loss.",
        "result": "Customers notice nothing; team still learns.",
        "whyItWorks": "Design for instance loss, not instance perfection."
      }
    ],
    "guided": [
      {
        "prompt": "Plan scaling for a ticket sale expecting five times normal traffic for one hour, including limits and scale-down.",
        "hints": [
          "Load test to a numeric target.",
          "Stateless web tier, pooled database, cache hot pages.",
          "Set cost ceiling and scale-down time."
        ],
        "solution": "Load test staging to expected orders per minute, fix indexes and cache event pages, run three stateless instances behind nginx least_conn, PgBouncer pool sized to database limit, CDN for assets, billing alert and autoscale ceiling set, scale down one hour after sale.",
        "explanation": "The plan covers traffic, bottleneck, cost and exit."
      }
    ],
    "misconceptions": [
      "A load balancer does not fix a slow database query shared by all instances.",
      "Sticky sessions are a workaround, not a scaling architecture.",
      "Autoscaling without ceilings can turn an attack into a bill."
    ],
    "transfer": "For a growing Nigerian service, identify the first three bottlenecks in order and the cheapest fix for each before adding servers.",
    "recap": [
      "Measure, load test, then scale the bottleneck.",
      "Stateless instances with shared sessions and storage balance freely.",
      "Nginx upstream least_conn spreads work and survives instance loss.",
      "Pool database connections, cache, use CDN, cap autoscaling cost."
    ],
    "practice": [
      {
        "prompt": "What makes an instance stateless?",
        "solution": "No unique session or file state stored only on that instance."
      },
      {
        "prompt": "Why pool database connections?",
        "solution": "Many app instances would otherwise exhaust database connection limits."
      },
      {
        "prompt": "What does a CDN offload?",
        "solution": "Static and cacheable content served near customers."
      },
      {
        "prompt": "Name a safe deploy pattern with two instances.",
        "solution": "Replace or drain one at a time while the other serves."
      },
      {
        "prompt": "Why set autoscaling ceilings?",
        "solution": "To bound cost during spikes, bugs or attacks."
      }
    ]
  },
  "devops-14": {
    "prerequisites": [
      "Lessons 1 to 13, especially backups, observability and rollback.",
      "You can describe your stack from DNS to database."
    ],
    "sections": [
      {
        "heading": "Declaring and running an incident",
        "explanation": "Name severity by customer impact, assign an incident lead who coordinates rather than fixes everything personally, and open a timeline. Check health, error rate, recent deploys and provider status first because change causes many outages. Mitigate with rollback, feature flag off, traffic shift or queue pause before deep diagnosis. Communicate early to staff and customers: what is affected, what you are doing, when the next update comes. Silence makes customers assume the worst and flood support.",
        "code": "curl -fsS https://app.example.ng/health\nsystemctl status company-api nginx --no-pager\njournalctl -u company-api --since '15 min ago' -p err --no-pager",
        "output": "Health result, service states and recent errors for the timeline.",
        "checkpoint": "Predict: a deploy finished ten minutes before errors began. What mitigation do you try first?"
      },
      {
        "heading": "Evidence, safety and recovery choices",
        "explanation": "Preserve logs, metrics and the failed artifact; WARNING: deleting containers, volumes or logs during an incident can destroy evidence and data needed for recovery. Prefer reversible actions and announce risky ones in the incident channel. If data loss is possible, stop writes and involve the business owner before restore decisions, because restoring an old backup trades downtime against lost orders. Nigerian realities belong in the plan: provider support hours, power, network failover and who can physically reach equipment.",
        "code": "df -h && free -h\nsudo ss -tlnp | grep -E ':(80|443|3000) '\ndocker compose ps",
        "output": "Capacity, listening ports and container states captured before changes.",
        "checkpoint": "Predict: disk is full and logs are huge. What do you preserve before deleting anything?"
      },
      {
        "heading": "Postmortem that prevents the sequel",
        "explanation": "Within days, write a blameless postmortem: summary, impact in customers and naira where known, timeline, root and contributing causes, what helped, what hindered, and action items with owners and dates. Track actions to completion in the same system as product work, or they evaporate. Share lessons with the whole team, including support, who heard customer pain first. A repeated incident with the same cause is a management failure, not bad luck.",
        "code": "# Postmortem skeleton\n# Impact / Timeline / Causes / Detection / Mitigation / Actions with owners",
        "output": "A document structure that turns pain into prevention.",
        "checkpoint": "Predict: action item says be more careful. Why will it fail and how do you rewrite it?"
      },
      {
        "heading": "Cost control without cutting safety",
        "explanation": "Inventory every server, database, bucket, domain and subscription with monthly cost, owner and purpose. Rightsize idle instances, delete orphaned volumes and snapshots after confirming backups, use reserved or committed pricing only for stable baselines, and set billing alerts at thresholds in the currency you earn. WARNING: deleting the only backup, the staging environment nobody documented, or reserved capacity mid-contract can cost more than it saves. Review unit cost per order or active user monthly.",
        "code": "# Monthly audit: resource, owner, monthly cost, utilisation, decision\n# Alert at 50, 80 and 100 percent of budget",
        "output": "A cost table with owners and decisions, plus budget alerts.",
        "checkpoint": "Predict: cloud bill doubled but traffic was flat. Name four suspects to inspect."
      }
    ],
    "workedExamples": [
      {
        "title": "Bad deploy during salary-week rush",
        "prompt": "Checkout errors jump after a release.",
        "reasoning": [
          "Incident lead declares severity and timeline.",
          "Rollback to previous image restores checkout.",
          "Customer update posted with next check time."
        ],
        "solution": "Roll back, verify health and payment success, preserve failed build logs, then postmortem with a pipeline health-gate action.",
        "result": "Revenue resumes in minutes and prevention is assigned.",
        "whyItWorks": "Mitigation first, evidence preserved, lessons owned."
      },
      {
        "title": "Spot the mistake: silent heroics",
        "prompt": "One engineer fixes an outage alone at 2 a.m. and tells nobody.",
        "reasoning": [
          "Support kept promising wrong information.",
          "No timeline or postmortem exists.",
          "Same failure returns next month."
        ],
        "solution": "Declare incidents in a shared channel, communicate updates, and require postmortem actions with owners.",
        "result": "The company learns instead of depending on heroes.",
        "whyItWorks": "Visible process scales beyond one person."
      },
      {
        "title": "Bill audit finds idle staging",
        "prompt": "A large staging server runs all month for weekly tests.",
        "reasoning": [
          "Utilisation graphs show near zero.",
          "Snapshots and volumes outlived projects.",
          "Backups and production are untouched."
        ],
        "solution": "Schedule staging to run only on demand, delete confirmed orphaned volumes, set budget alerts, and record owners.",
        "result": "Monthly cost falls with no safety loss.",
        "whyItWorks": "Visibility plus ownership creates savings."
      }
    ],
    "guided": [
      {
        "prompt": "Assemble the production checklist for a Nigerian company server covering access, deploy, data, monitoring, incident and cost.",
        "hints": [
          "Walk the course in order.",
          "Each item needs an owner and a test.",
          "Include restore drill and rollback rehearsal."
        ],
        "solution": "Named users and key-only SSH; systemd or Compose services behind nginx with HTTPS and renewal tested; CI deploys tagged artifacts with health checks and rollback; secrets in protected store; encrypted off-server backups with monthly restore drill; queues idempotent; Redis private; alerts with runbooks; scaling and cost ceilings; incident roles and postmortem process. Owner and test date beside each.",
        "explanation": "A checklist with owners and proof is an operating system for the server."
      }
    ],
    "misconceptions": [
      "Root cause analysis before mitigation prolongs customer pain; stabilise first.",
      "Cheapest infrastructure is not best if downtime loses more revenue than it saves.",
      "A postmortem without owned, dated actions is a story, not prevention."
    ],
    "transfer": "Write your own one-page server runbook: stack diagram, access owners, deploy and rollback commands, backup restore steps, alert list, incident contacts and monthly cost.",
    "recap": [
      "Declare, assign lead, mitigate, communicate, then diagnose.",
      "Preserve evidence; WARNING: destructive cleanup during incidents harms recovery.",
      "Blameless postmortems end in owned, dated actions.",
      "Audit cost monthly with owners, alerts and safety intact."
    ],
    "practice": [
      {
        "prompt": "What are the first three incident actions?",
        "solution": "Declare severity and lead, assess impact and recent changes, mitigate and communicate."
      },
      {
        "prompt": "Why rollback before debugging a bad deploy live?",
        "solution": "It restores customers fastest while preserving the failed artifact for study."
      },
      {
        "prompt": "What makes a postmortem action real?",
        "solution": "A specific change with an owner and a date, tracked to completion."
      },
      {
        "prompt": "Name three safe cost savings.",
        "solution": "Rightsize idle servers, schedule staging, delete confirmed orphaned volumes, use CDN, set alerts."
      },
      {
        "prompt": "What should never be cut to save money blindly?",
        "solution": "Backups, monitoring, security updates and restore testing."
      }
    ]
  }
};
