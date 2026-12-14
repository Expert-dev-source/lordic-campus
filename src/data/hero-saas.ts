import type { AcademicLesson } from "./academic-lessons";
import type { DeepLesson } from "./deep-lessons";

export const SAAS_LESSONS: AcademicLesson[] = [
  {
    "id": "saas-1",
    "courseId": "saas-building",
    "module": 1,
    "title": "Validate the problem before you build the product",
    "outcome": "Test whether a painful, repeated problem exists for a named group of people before writing SaaS code.",
    "minutes": 55,
    "lesson": "SaaS means software as a service: many customers use one hosted application, usually paying monthly, instead of installing their own copy. The biggest early risk is not bad code, it is building something nobody needs. Validation means collecting evidence that a specific group has a painful, repeated problem and already spends time or money coping with it. Compliments are weak evidence. Prepayment, a signed pilot agreement, or a shop owner handing you their real records to migrate are strong evidence.",
    "example": "const evidence = { interviews: 12, painfulWeekly: 9, usingNotebook: 8, paidPilot: 2 };\nconsole.log(evidence.paidPilot > 0 ? 'Keep testing with real users' : 'Not validated yet');",
    "task": "Pick one group, such as provision shops in Akure. Interview five owners about how they track stock and credit sales today. Record the last time it hurt, what it cost, and what they tried. Do not pitch your solution until the final minute.",
    "questions": [
      {
        "prompt": "Which is the strongest validation evidence?",
        "options": [
          "Friends say the idea is great",
          "Two shop owners prepay for a one month pilot",
          "Your landing page gets likes",
          "You finished the logo"
        ],
        "answer": 1,
        "why": "Money committed before the product exists proves the pain is real, not politeness."
      },
      {
        "prompt": "What should an interview question focus on first?",
        "options": [
          "Would you use an app for this?",
          "What features do you want?",
          "Tell me about the last time this problem cost you money",
          "What colour should the dashboard be?"
        ],
        "answer": 2,
        "why": "Past behaviour and real costs reveal pain; hypothetical questions invite polite lies."
      },
      {
        "prompt": "A problem worth building for is usually...",
        "options": [
          "Rare and painless",
          "Repeated, painful, and already costing time or money",
          "Only interesting to developers",
          "Solved free by everyone already"
        ],
        "answer": 1,
        "why": "Repetition plus pain plus existing spending is what makes people pay monthly."
      }
    ],
    "terms": [
      "SaaS",
      "Validation",
      "Pilot customer",
      "Pain point",
      "Willingness to pay",
      "Landing page"
    ]
  },
  {
    "id": "saas-2",
    "courseId": "saas-building",
    "module": 2,
    "title": "Architecture: draw the whole system on one page",
    "outcome": "Sketch the parts of a SaaS system, how requests flow through them, and where data and secrets live.",
    "minutes": 55,
    "lesson": "Architecture is the map of your system: the browser or phone app, your server code, the database, file storage, and outside services such as payment and email providers. Drawing it before coding exposes hard questions early: who is allowed to do what, where does money state come from, what happens when an outside service is down. Keep the first version boring: one app, one database, a few trusted providers. Boring systems are easier to secure, debug and afford.",
    "example": "// Request flow for saving a sale\n// Browser -> Next.js server route -> check session and tenant -> database\n// Database is the source of truth; the browser is never trusted.",
    "task": "Draw ShopDesk on one page: browser, server, database, file storage, payment provider, email provider. Label every arrow with what travels on it, and mark which arrows must be authenticated.",
    "questions": [
      {
        "prompt": "In a SaaS app, the source of truth for a shop's stock should be...",
        "options": [
          "The browser tab",
          "The database on your server",
          "A screenshot",
          "The payment provider"
        ],
        "answer": 1,
        "why": "Browsers can be closed, edited or faked; the server database is the record you control."
      },
      {
        "prompt": "Why start with one app and one database instead of many small services?",
        "options": [
          "It looks less impressive",
          "Fewer moving parts means fewer failures and lower cost while you learn",
          "Microservices are illegal for startups",
          "Databases cannot scale"
        ],
        "answer": 1,
        "why": "A monolith you understand beats distributed complexity you cannot debug at 2 a.m."
      },
      {
        "prompt": "An outside service such as a payment provider should be treated as...",
        "options": [
          "Always available",
          "Able to fail, retry and send duplicate messages",
          "Part of your database",
          "Trusted without checking"
        ],
        "answer": 1,
        "why": "Networks fail and providers retry; your design must survive both."
      }
    ],
    "terms": [
      "Architecture",
      "Monolith",
      "Source of truth",
      "Tenant",
      "Provider",
      "Request flow"
    ]
  },
  {
    "id": "saas-3",
    "courseId": "saas-building",
    "module": 3,
    "title": "Next.js and React app structure that stays tidy",
    "outcome": "Organise a Next.js SaaS into routes, server code, shared UI and data access with clear boundaries.",
    "minutes": 60,
    "lesson": "Next.js is a React framework that renders pages on the server, handles routing by folders, and lets you write server endpoints in the same project. That convenience becomes a mess without structure. A tidy SaaS separates public marketing pages, the logged-in app, server-only data code, and shared components. Server components fetch data directly and safely; client components handle clicks and typing. Secrets and database code must never reach the browser bundle.",
    "example": "// app/(marketing)/page.tsx      public home page\n// app/(app)/dashboard/page.tsx  logged-in area\n// app/api/webhooks/route.ts     provider callbacks\n// lib/db.ts                     server-only database access",
    "task": "Sketch the folder tree for ShopDesk with marketing, app, auth and API areas. For each folder, write one sentence on who may see it and whether it runs on server or browser.",
    "questions": [
      {
        "prompt": "A server component in Next.js runs...",
        "options": [
          "Only in the browser",
          "On the server, and can safely read the database",
          "Inside the payment provider",
          "Nowhere; it is a comment"
        ],
        "answer": 1,
        "why": "Server components render on the server, so database access and secrets stay off the browser."
      },
      {
        "prompt": "Where should a database password live?",
        "options": [
          "In a client component",
          "In an environment variable read only by server code",
          "In the page title",
          "In a public folder"
        ],
        "answer": 1,
        "why": "Environment variables on the server keep secrets out of code and out of the browser bundle."
      },
      {
        "prompt": "A route group like (app) in the folder name does what?",
        "options": [
          "Adds (app) to the URL",
          "Organises folders without changing the URL",
          "Encrypts the page",
          "Deletes the route"
        ],
        "answer": 1,
        "why": "Parenthesised folders group routes for layout and organisation; they do not appear in URLs."
      }
    ],
    "terms": [
      "Next.js",
      "Server component",
      "Client component",
      "Route group",
      "Environment variable",
      "Bundle"
    ]
  },
  {
    "id": "saas-4",
    "courseId": "saas-building",
    "module": 4,
    "title": "Auth with email and password: sessions done properly",
    "outcome": "Build registration and login with hashed passwords and revocable server-side sessions in secure cookies.",
    "minutes": 65,
    "lesson": "Authentication proves who a user is. With email and password, you store never the password itself but a slow, salted hash of it, using a function such as scrypt, bcrypt or Argon2 designed to make guessing expensive. After login, the server creates a session: a long random token whose hash is stored in your database, sent to the browser in an httpOnly, Secure, SameSite cookie. Because the session lives on your server, you can revoke it instantly when a phone is lost or a staff member leaves.",
    "example": "const token = randomBytes(32).toString('base64url');\nawait db.insertSession({ userId, tokenHash: sha256(token), expiresAt });\n// Cookie: session=<token>; HttpOnly; Secure; SameSite=Lax; Path=/",
    "task": "Write the registration and login steps for ShopDesk on paper, marking where hashing, token generation and cookie setting happen. Then list three ways a session can end.",
    "questions": [
      {
        "prompt": "Why hash passwords with a slow function such as scrypt or bcrypt?",
        "options": [
          "To make login feel premium",
          "So a leaked database still makes guessing each password expensive",
          "To save storage space",
          "So passwords can be emailed back"
        ],
        "answer": 1,
        "why": "Slow salted hashing buys time and limits damage if the database ever leaks."
      },
      {
        "prompt": "An httpOnly cookie cannot be read by...",
        "options": [
          "The server",
          "JavaScript running in the page",
          "The browser itself",
          "Anyone, ever"
        ],
        "answer": 1,
        "why": "httpOnly blocks page scripts from reading the cookie, blunting token theft through injected scripts."
      },
      {
        "prompt": "Storing a hash of the session token, not the token itself, means...",
        "options": [
          "Sessions never expire",
          "A database leak does not hand attackers usable session tokens",
          "Users log in faster",
          "Cookies are unnecessary"
        ],
        "answer": 1,
        "why": "Attackers would need the original token; its hash alone cannot be presented as the cookie."
      }
    ],
    "terms": [
      "Authentication",
      "Password hash",
      "Salt",
      "Session",
      "Cookie",
      "Revocation"
    ]
  },
  {
    "id": "saas-5",
    "courseId": "saas-building",
    "module": 5,
    "title": "OAuth and social login without the traps",
    "outcome": "Add Google sign-in using the authorization code flow correctly, and link accounts without creating duplicates or holes.",
    "minutes": 60,
    "lesson": "OAuth lets a user prove identity through a provider such as Google instead of a password you store. In the authorization code flow, your app redirects the user to the provider, the provider authenticates them and returns a short-lived code, and your server exchanges that code, with your client secret, for tokens and verified profile information. You then create your own session exactly as in lesson 4. The traps are account linking, unverified emails, and trusting data that came through the browser.",
    "example": "// 1. Redirect to provider with state + PKCE challenge\n// 2. Provider returns ?code=...&state=...\n// 3. Server exchanges code for tokens, reads verified email\n// 4. Find or create user, then create YOUR session cookie",
    "task": "Draw the OAuth dance for ShopDesk with Google: four parties (browser, your server, Google, your database) and every message between them. Mark where secrets travel and where they must never travel.",
    "questions": [
      {
        "prompt": "In the authorization code flow, the code is exchanged for tokens by...",
        "options": [
          "The browser, using your client secret",
          "Your server, using your client secret over HTTPS",
          "The user's email app",
          "Nobody; codes are tokens"
        ],
        "answer": 1,
        "why": "The exchange happens server to server, which is why the client secret stays secret."
      },
      {
        "prompt": "The state parameter protects against...",
        "options": [
          "Slow networks",
          "Forged callbacks tricking a browser into logging in as someone else",
          "Weak passwords",
          "Large files"
        ],
        "answer": 1,
        "why": "State ties the callback to the browser that started the flow, blocking login CSRF."
      },
      {
        "prompt": "After OAuth succeeds, your app should...",
        "options": [
          "Use the provider token as its session forever",
          "Create its own revocable session like password login",
          "Store the user's Google password",
          "Skip checking the email"
        ],
        "answer": 1,
        "why": "Your session, your rules: revocation, expiry and roles stay under your control."
      }
    ],
    "terms": [
      "OAuth",
      "Authorization code",
      "PKCE",
      "State parameter",
      "Identity provider",
      "Account linking"
    ]
  },
  {
    "id": "saas-6",
    "courseId": "saas-building",
    "module": 6,
    "title": "Database schema and multi-tenancy: one app, many shops",
    "outcome": "Design tables with tenant isolation in every query, constraint and index, so shops can never see each other's data.",
    "minutes": 65,
    "lesson": "Multi-tenancy means many customers share one application and usually one database, separated logically by a tenant id on every tenant-owned row. For ShopDesk, every product, sale and staff record carries shop_id. Isolation is enforced in layers: queries always filter by shop_id derived from the session, foreign keys and unique constraints include shop_id, and tests prove one shop cannot read or modify another's rows even by guessing ids. A single missing filter is a data breach, so the pattern must be mechanical, not remembered.",
    "example": "create table products (\n  id uuid primary key,\n  shop_id uuid not null references shops(id),\n  name text not null,\n  price_kobo bigint not null check (price_kobo >= 0),\n  unique (shop_id, name)\n);",
    "task": "Sketch ShopDesk tables: shops, users, memberships, products, sales, sale_items. Mark every column that carries shop_id and every unique constraint that must include it.",
    "questions": [
      {
        "prompt": "Every query for tenant-owned data must include...",
        "options": [
          "The shop name",
          "A filter on the tenant id from the session",
          "Order by created_at",
          "A join to users"
        ],
        "answer": 1,
        "why": "The tenant filter, sourced from the session, is the isolation boundary on every single query."
      },
      {
        "prompt": "Why store prices as integer kobo instead of decimal naira?",
        "options": [
          "Integers look technical",
          "Floating point rounding corrupts money; minor units are exact",
          "Kobo are worth more",
          "Databases cannot store decimals"
        ],
        "answer": 1,
        "why": "Money in integer minor units avoids rounding errors that compound across sales."
      },
      {
        "prompt": "A unique constraint on product name alone would...",
        "options": [
          "Speed up queries",
          "Wrongly stop two different shops both selling 'Rice 50kg'",
          "Protect tenants",
          "Do nothing"
        ],
        "answer": 1,
        "why": "Uniqueness is per tenant, so the constraint must be (shop_id, name)."
      }
    ],
    "terms": [
      "Multi-tenancy",
      "Tenant id",
      "Foreign key",
      "Unique constraint",
      "Index",
      "Row-level security"
    ]
  },
  {
    "id": "saas-7",
    "courseId": "saas-building",
    "module": 7,
    "title": "Roles and permissions: who may do what, checked on the server",
    "outcome": "Model owner, admin, staff and viewer roles as named permissions enforced on every server action.",
    "minutes": 55,
    "lesson": "Authentication says who you are; authorisation says what you may do. In ShopDesk, an owner manages billing and staff, an admin manages products and prices, staff record sales, and a viewer only reads reports. Model this as permissions, small named abilities such as product:delete or billing:manage, granted to roles. Every server action checks the permission for the user's role in that specific shop before acting. Hiding buttons helps honest users; server checks stop everyone else.",
    "example": "const PERMISSIONS = {\n  owner: ['product:write', 'product:delete', 'staff:manage', 'billing:manage', 'sale:create'],\n  staff: ['sale:create', 'product:read'],\n  viewer: ['report:read'],\n} as const;",
    "task": "List every action in ShopDesk and assign it to the lowest role that should perform it. Flag actions only an owner should ever do, and say why.",
    "questions": [
      {
        "prompt": "Authorisation differs from authentication because it answers...",
        "options": [
          "Who are you?",
          "What are you allowed to do?",
          "Where are you?",
          "How fast is the network?"
        ],
        "answer": 1,
        "why": "Authentication proves identity; authorisation decides permitted actions."
      },
      {
        "prompt": "A staff member sends a delete request directly, bypassing the hidden button. The server should...",
        "options": [
          "Allow it; the button was hidden by mistake",
          "Refuse it because their role lacks product:delete",
          "Ask the browser",
          "Delete and log later"
        ],
        "answer": 1,
        "why": "Permission checks on the server bind regardless of what the screen showed."
      },
      {
        "prompt": "Roles should be attached to...",
        "options": [
          "The user globally, forever",
          "The user's membership in a specific shop",
          "The browser cookie",
          "The product"
        ],
        "answer": 1,
        "why": "Ada can own her shop and be staff in her brother's; role is per membership."
      }
    ],
    "terms": [
      "Authorisation",
      "Role",
      "Permission",
      "Least privilege",
      "Membership",
      "Audit log"
    ]
  },
  {
    "id": "saas-8",
    "courseId": "saas-building",
    "module": 8,
    "title": "Billing and subscriptions: charge money without losing trust",
    "outcome": "Design plans, checkout and subscription states with a payment provider, keeping entitlements in your database.",
    "minutes": 65,
    "lesson": "Billing turns your SaaS into a business. You define plans, such as Free and Pro, and a payment provider handles cards, transfers and the sensitive payment data you must never touch. Providers differ by country and model: Paystack and Flutterwave serve Nigerian businesses with local methods; Paddle acts as merchant of record handling global tax; Stripe serves many countries but Nigerian businesses generally cannot open standard Stripe accounts directly, so check current eligibility before designing around any provider. Your database stores the subscription state that decides what each shop may use.",
    "example": "type Plan = 'free' | 'pro' | 'business';\ntype SubscriptionStatus = 'trialing' | 'active' | 'past_due' | 'canceled';\n// Entitlement check reads YOUR database, updated by verified webhooks.",
    "task": "Define ShopDesk plans: what Free includes, what Pro unlocks, and one limit each. Then list the subscription states a shop can be in and what the app allows in each.",
    "questions": [
      {
        "prompt": "Card details should be collected by...",
        "options": [
          "Your own form, stored encrypted",
          "The payment provider's hosted checkout or components",
          "Email",
          "A spreadsheet"
        ],
        "answer": 1,
        "why": "Providers are built and certified for card data; your app should never see full card numbers."
      },
      {
        "prompt": "A shop's plan entitlement should be decided by...",
        "options": [
          "The success page the browser landed on",
          "Your database subscription state, updated from verified provider events",
          "A cookie",
          "The user's claim in a support chat"
        ],
        "answer": 1,
        "why": "Browsers lie and tabs close; verified provider events recorded in your database are the truth."
      },
      {
        "prompt": "When a renewal payment fails, a humane and safe default is...",
        "options": [
          "Delete the shop instantly",
          "Mark past_due, notify the owner, allow a grace period, then downgrade",
          "Charge double next time",
          "Ignore it forever"
        ],
        "answer": 1,
        "why": "Cards expire and banks decline; grace plus clear notice retains customers without giving away service."
      }
    ],
    "terms": [
      "Subscription",
      "Checkout",
      "Entitlement",
      "Merchant of record",
      "Grace period",
      "Dunning"
    ]
  },
  {
    "id": "saas-9",
    "courseId": "saas-building",
    "module": 9,
    "title": "Webhooks and idempotency: believe events once, verify them always",
    "outcome": "Receive provider webhooks with signature verification, idempotent processing and reconciliation.",
    "minutes": 65,
    "lesson": "A webhook is a server-to-server message a provider sends when something happens: payment succeeded, subscription renewed, payment failed. Webhooks are how your database learns money truth. Two rules keep you safe. Verify the signature, using the raw request body and your webhook secret, so forged messages are rejected. Process idempotently, meaning the same event delivered twice, which providers do on purpose when unsure you received it, changes state once. Then reconcile periodically against the provider, because even good systems miss events.",
    "example": "// 1. Read RAW body. 2. Verify signature. 3. Record event id (unique).\n// 4. If already recorded, return 200 without reprocessing.\n// 5. Apply state change. 6. Return 200 quickly.",
    "task": "List the webhook events ShopDesk needs for billing. For each, write the database change it causes and what happens if it arrives twice or out of order.",
    "questions": [
      {
        "prompt": "Signature verification must use...",
        "options": [
          "The parsed JSON re-serialised",
          "The exact raw request body bytes",
          "The user's email",
          "The success page URL"
        ],
        "answer": 1,
        "why": "Signatures are computed over the raw bytes; re-serialising JSON can change spacing and break verification."
      },
      {
        "prompt": "Idempotent processing means...",
        "options": [
          "Processing faster",
          "Delivering the same event twice has the same effect as once",
          "Ignoring all webhooks",
          "Retrying forever"
        ],
        "answer": 1,
        "why": "Providers retry until acknowledged, so duplicates are normal and must be harmless."
      },
      {
        "prompt": "Your webhook endpoint should respond...",
        "options": [
          "After doing slow work like sending five emails",
          "Quickly with 200 once the event is safely recorded, doing heavy work after",
          "With 500 to get retries",
          "Only during office hours"
        ],
        "answer": 1,
        "why": "Slow endpoints trigger retries and duplicates; record first, respond, then process."
      }
    ],
    "terms": [
      "Webhook",
      "Signature",
      "Idempotency",
      "Raw body",
      "Event id",
      "Reconciliation"
    ]
  },
  {
    "id": "saas-10",
    "courseId": "saas-building",
    "module": 10,
    "title": "Email that actually arrives: transactional sending done right",
    "outcome": "Send account and billing email through a provider with authenticated domains, queues and bounce handling.",
    "minutes": 55,
    "lesson": "Email carries password resets, invitations, receipts and renewal warnings, so deliverability is a product feature. You send through a transactional email provider rather than your own server, from a domain you authenticate with SPF, DKIM and DMARC records that prove the mail is really from you. Sending happens in background jobs with retries, never blocking a web request. Transactional mail, triggered by user actions, follows different rules from marketing mail, which needs explicit consent and an unsubscribe path.",
    "example": "// Queue, do not block the request:\nawait enqueueEmail({ to: owner.email, template: 'renewal_failed', data: { shopName } });\n// Worker sends via provider, records result, retries with backoff.",
    "task": "List every email ShopDesk sends, classify each as transactional or marketing, and note what happens to the user if each one never arrives.",
    "questions": [
      {
        "prompt": "SPF, DKIM and DMARC exist to...",
        "options": [
          "Make emails prettier",
          "Prove to receiving servers that mail from your domain is authorised and unaltered",
          "Speed up sending",
          "Replace passwords"
        ],
        "answer": 1,
        "why": "Domain authentication is how receivers distinguish your mail from spoofed mail."
      },
      {
        "prompt": "A password reset email should be sent...",
        "options": [
          "Synchronously, blocking the request until delivered",
          "From a background job with retries, while the request returns promptly",
          "Only on weekdays",
          "From a personal Gmail account"
        ],
        "answer": 1,
        "why": "Queues absorb provider slowness and failures without hanging user requests."
      },
      {
        "prompt": "Marketing email differs from transactional because it...",
        "options": [
          "Is always shorter",
          "Requires consent and an unsubscribe mechanism",
          "Needs no authentication",
          "Can ignore bounces"
        ],
        "answer": 1,
        "why": "Promotional mail without consent and opt-out damages deliverability and may break the law."
      }
    ],
    "terms": [
      "Transactional email",
      "SPF",
      "DKIM",
      "DMARC",
      "Bounce",
      "Deliverability"
    ]
  },
  {
    "id": "saas-11",
    "courseId": "saas-building",
    "module": 11,
    "title": "File storage: uploads that cannot hurt you",
    "outcome": "Accept product photos and receipts safely with validation, private storage and short-lived signed URLs.",
    "minutes": 55,
    "lesson": "Files are user-controlled content, which makes uploads a security surface. Store files in object storage, not your database or server disk, under random keys inside the tenant's prefix. Validate type and size on the server by inspecting the actual bytes, not the filename. Keep buckets private and hand out short-lived signed URLs only after permission checks. A receipt or product photo must never be reachable by guessing a public link.",
    "example": "// Key shape: shops/<shopId>/products/<randomId>.jpg\n// Bucket: private. Downloads: signed URL, minutes of validity,\n// issued only after session + membership + permission checks.",
    "task": "List every file type ShopDesk accepts, its size limit, who may upload it, and who may view it. Justify each limit from a real shop need.",
    "questions": [
      {
        "prompt": "Validating an upload by its file extension alone is unsafe because...",
        "options": [
          "Extensions are long",
          "Anyone can rename a harmful file to .jpg",
          "Browsers ignore extensions",
          "Storage rejects them"
        ],
        "answer": 1,
        "why": "Names lie; inspect the actual content type from the bytes on the server."
      },
      {
        "prompt": "A signed URL is...",
        "options": [
          "A permanent public link",
          "A time-limited link granting access to one private file",
          "A signature image",
          "An encrypted file"
        ],
        "answer": 1,
        "why": "Signed URLs expire, so a leaked link dies quickly instead of exposing the file forever."
      },
      {
        "prompt": "Files belong in object storage rather than the database because...",
        "options": [
          "Databases cannot store text",
          "Object storage is built for large files, cheaply and durably, while the database stores references",
          "Files are illegal in databases",
          "It looks modern"
        ],
        "answer": 1,
        "why": "Keep rows small and queries fast; store the file in storage and its key in the database."
      }
    ],
    "terms": [
      "Object storage",
      "Signed URL",
      "MIME type",
      "Upload validation",
      "Private bucket",
      "Content disposition"
    ]
  },
  {
    "id": "saas-12",
    "courseId": "saas-building",
    "module": 12,
    "title": "Admin dashboard: operate the business without endangering it",
    "outcome": "Build an internal admin area with strict access, audit trails and safe support tools.",
    "minutes": 55,
    "lesson": "An admin dashboard is where you operate your SaaS: find a shop, see its plan and usage, help with a billing problem, suspend abuse. It is also the most dangerous surface you own, because it crosses tenant boundaries on purpose. Admin access needs its own strong authentication, least-privilege roles, and an audit log of every action. Support tools should show the minimum needed, mask sensitive data, and make destructive actions deliberate, confirmed and reversible where possible.",
    "example": "// Admin actions always record: who, what, which tenant, why.\nawait adminAudit(adminId, 'subscription.extend_grace', { shopId, days: 7, reason });",
    "task": "List the ten admin capabilities ShopDesk needs in its first year. Mark which are read-only, which change state, and which should require a second confirmation.",
    "questions": [
      {
        "prompt": "Admin access should be...",
        "options": [
          "The same login as any user, with a hidden URL",
          "Separately authorised, strongly authenticated, and fully audit-logged",
          "Shared among the team as one password",
          "Available to Pro customers"
        ],
        "answer": 1,
        "why": "Cross-tenant power demands stronger controls than ordinary accounts, not obscurity."
      },
      {
        "prompt": "When support views a shop's data, the default should be...",
        "options": [
          "Everything, including passwords and card numbers",
          "The minimum needed, with sensitive fields masked",
          "A full database dump",
          "Whatever the customer emails"
        ],
        "answer": 1,
        "why": "Minimum necessary access protects customers and limits damage from a compromised admin account."
      },
      {
        "prompt": "Impersonation, logging in as a customer, is...",
        "options": [
          "A harmless shortcut",
          "High risk: if offered at all, it needs consent or strict policy, time limits and loud audit records",
          "Required by law",
          "The same as a password reset"
        ],
        "answer": 1,
        "why": "Acting as a customer without trace destroys trust and accountability."
      }
    ],
    "terms": [
      "Admin dashboard",
      "Audit log",
      "Least privilege",
      "Masking",
      "Impersonation",
      "Support tooling"
    ]
  },
  {
    "id": "saas-13",
    "courseId": "saas-building",
    "module": 13,
    "title": "Analytics: measure activation and retention, respect privacy",
    "outcome": "Instrument product events to learn whether shops activate, stay and pay, without spying on users.",
    "minutes": 55,
    "lesson": "Analytics tells you whether the product works as a business: how many shops sign up, reach their first sale, return weekly, and upgrade. You record deliberate product events, such as shop_created, product_added and sale_recorded, with tenant and timestamp, and you define activation as the moment a shop first gets real value. Vanity numbers like total signups flatter; retention, the share of shops still active weeks later, tells the truth. Collect the minimum, never sell data, and keep personal details out of event payloads.",
    "example": "await track('sale_recorded', { shopId, items: items.length });\n// No customer names, no amounts in analytics payloads by default.\n// Activation for ShopDesk: first sale recorded within 7 days of signup.",
    "task": "Define activation for ShopDesk in one sentence, then list the five events you need to measure the path from signup to first sale to upgrade.",
    "questions": [
      {
        "prompt": "Activation means...",
        "options": [
          "Creating an account",
          "First reaching the product's core value, such as recording a real sale",
          "Opening the pricing page",
          "Receiving a marketing email"
        ],
        "answer": 1,
        "why": "Activation marks value experienced, not just a form submitted."
      },
      {
        "prompt": "Retention is more truthful than total signups because...",
        "options": [
          "It is a bigger number",
          "It shows whether shops keep getting value over time",
          "Signups are secret",
          "Investors invented it"
        ],
        "answer": 1,
        "why": "A product people leave is leaking no matter how fast signups pour in."
      },
      {
        "prompt": "Event payloads should exclude...",
        "options": [
          "Timestamps",
          "Shop id",
          "Customer names and other personal details not needed for the metric",
          "Event name"
        ],
        "answer": 2,
        "why": "Measure behaviour in aggregate; personal data in analytics is risk without benefit."
      }
    ],
    "terms": [
      "Activation",
      "Retention",
      "Funnel",
      "Cohort",
      "Event tracking",
      "Vanity metric"
    ]
  },
  {
    "id": "saas-14",
    "courseId": "saas-building",
    "module": 14,
    "title": "Rate limits and abuse defence: stay up, stay fair",
    "outcome": "Protect login, signup, invitations and expensive endpoints with rate limits, quotas and abuse controls.",
    "minutes": 60,
    "lesson": "Every public endpoint will be probed: login forms get credential-stuffing attempts, signup forms get spam accounts, invitation and email features get abused to send junk, and expensive reports get hammered. Rate limiting caps how often an identity, address or tenant may perform an action in a window, answering excess with HTTP 429 and a Retry-After hint. Limits must be shared across server instances through a database or Redis, tuned to real usage, and paired with quotas and monitoring so defence does not punish honest shops on shared connections.",
    "example": "// Login attempts: max 10 failures per account per 15 minutes,\n// max 30 per IP per 15 minutes. Excess: 429 + Retry-After.\n// Counters live in shared storage, not process memory.",
    "task": "List ShopDesk endpoints attackers would abuse first. For each, set a limit, a window, and what the honest user sees when they hit it.",
    "questions": [
      {
        "prompt": "HTTP 429 means...",
        "options": [
          "Server error",
          "Too many requests; slow down and retry later",
          "Not found",
          "Payment required"
        ],
        "answer": 1,
        "why": "429 with Retry-After tells honest clients when to come back."
      },
      {
        "prompt": "Rate limit counters kept in one server's memory fail when...",
        "options": [
          "Users are honest",
          "Multiple instances each keep separate counts, multiplying the real limit",
          "The database is fast",
          "It rains"
        ],
        "answer": 1,
        "why": "Shared storage makes the limit one limit, however many instances run."
      },
      {
        "prompt": "Locking an account permanently after failed logins is dangerous because...",
        "options": [
          "It is too secure",
          "Attackers can lock out the real owner at will",
          "Passwords expire",
          "Email stops"
        ],
        "answer": 1,
        "why": "Temporary delays and progressive friction defend without handing attackers a lockout weapon."
      }
    ],
    "terms": [
      "Rate limit",
      "429",
      "Credential stuffing",
      "Quota",
      "CAPTCHA",
      "Abuse"
    ]
  },
  {
    "id": "saas-15",
    "courseId": "saas-building",
    "module": 15,
    "title": "Deployment, domains and environments: ship without drama",
    "outcome": "Deploy to production with separate environments, managed secrets, custom domain, HTTPS and safe migrations.",
    "minutes": 60,
    "lesson": "Deployment is moving code from your laptop to servers customers use. A sane setup has at least two environments: preview or staging for checking, and production for real shops, each with its own database and secrets. Configuration and secrets come from environment variables, never committed code. Your custom domain points through DNS to the host, which provisions HTTPS certificates. Database migrations run as part of release, written to be safe while old and new code briefly coexist, and rollback is a rehearsed action, not a hope.",
    "example": "// Environments: preview (test data) -> production (real shops)\n// Secrets: host environment variables, never in git.\n// Release: build, migrate safely, deploy, smoke test, watch errors.",
    "task": "Write your release checklist for ShopDesk: branch, checks, migration, deploy, smoke tests, and what triggers rollback. Name who can deploy to production.",
    "questions": [
      {
        "prompt": "Production secrets belong...",
        "options": [
          "In the git repository",
          "In the host's environment variable settings, per environment",
          "In a shared chat message",
          "In the frontend bundle"
        ],
        "answer": 1,
        "why": "Environment variables keep secrets out of code and let each environment differ safely."
      },
      {
        "prompt": "A staging environment protects production by...",
        "options": [
          "Being faster",
          "Catching breakage with test data before real shops see it",
          "Replacing backups",
          "Hiding the domain"
        ],
        "answer": 1,
        "why": "Rehearsing releases away from customers turns surprises into routine fixes."
      },
      {
        "prompt": "A safe migration while old code still runs usually...",
        "options": [
          "Renames columns immediately",
          "Adds new structures first, backfills, and removes old ones in a later release",
          "Deletes tables to save space",
          "Runs by hand at midnight"
        ],
        "answer": 1,
        "why": "Expand, migrate, contract keeps both code versions working during rollout."
      }
    ],
    "terms": [
      "Environment",
      "Deployment",
      "DNS",
      "HTTPS certificate",
      "Migration",
      "Rollback"
    ]
  },
  {
    "id": "saas-16",
    "courseId": "saas-building",
    "module": 16,
    "title": "Monitoring and backups: know before customers tell you",
    "outcome": "Add structured logging, error tracking, uptime checks, alerts and tested backups with restore drills.",
    "minutes": 60,
    "lesson": "Production software fails: providers go down, deploys break, disks fill, attackers probe. Monitoring means you learn from your systems before customers learn from broken screens. Structured logs record what happened without secrets; error tracking groups crashes with context; uptime checks probe key pages; alerts wake you only for things needing action. Backups protect against the failures monitoring cannot prevent, and a backup is only real once you have restored it into a test environment and verified the data.",
    "example": "// Log shape: time, level, event, shopId, requestId. Never passwords or tokens.\nlog.info('sale.created', { shopId, requestId });\nlog.error('webhook.failed', { provider, eventId, error: err.message });",
    "task": "List the five failures ShopDesk must detect within minutes. For each, name the signal, the alert threshold, and the first action you would take.",
    "questions": [
      {
        "prompt": "A backup you have never restored is...",
        "options": [
          "A guarantee",
          "A hope; restore drills prove it works",
          "Faster than production",
          "A legal requirement everywhere"
        ],
        "answer": 1,
        "why": "Untested backups fail exactly when needed; drills turn hope into evidence."
      },
      {
        "prompt": "Logs should never contain...",
        "options": [
          "Timestamps",
          "Passwords, session tokens and full payment details",
          "Shop ids",
          "Error messages"
        ],
        "answer": 1,
        "why": "Logs are widely copied and retained; secrets in logs become leaks."
      },
      {
        "prompt": "An alert should fire when...",
        "options": [
          "Any user logs in",
          "A condition needs human action, such as error rate spiking or webhooks failing",
          "The sun rises",
          "A deploy succeeds"
        ],
        "answer": 1,
        "why": "Alerts that cry wolf get ignored; reserve them for actionable conditions."
      }
    ],
    "terms": [
      "Structured logging",
      "Error tracking",
      "Uptime check",
      "Alert",
      "Backup",
      "Restore drill"
    ]
  },
  {
    "id": "saas-17",
    "courseId": "saas-building",
    "module": 17,
    "title": "Pricing, launch and support: sell honestly, help quickly",
    "outcome": "Set prices from costs and value, launch to a narrow audience, and run support that builds trust.",
    "minutes": 55,
    "lesson": "Pricing is where validation, costs and honesty meet. Price below the pain you remove and above your full cost per shop, including hosting, provider fees, email and your support time. Launch narrow: the group you validated, through channels where they already gather, with a clear promise and a real price. Support is part of the product from day one: a reachable channel, honest response times, a status page, and refunds handled by policy rather than argument. Never invent users, revenue or testimonials; early trust is your scarcest asset.",
    "example": "// Price sanity check per shop per month:\n// revenue >= hosting + provider fees + email/storage + support time + margin\n// If the maths only works with imaginary scale, the price is wrong.",
    "task": "Draft ShopDesk pricing: Free, Pro and Business with limits and prices in naira, each justified by a cost or a pain. Then write the launch message you would send to ten validated shop owners.",
    "questions": [
      {
        "prompt": "A sustainable price must cover...",
        "options": [
          "Only hosting",
          "Hosting, provider fees, support time and margin, while staying below the pain's cost",
          "Competitors' feelings",
          "Your logo design"
        ],
        "answer": 1,
        "why": "Full costs plus margin, under the value delivered, is the sustainable band."
      },
      {
        "prompt": "Launching narrow means...",
        "options": [
          "Hiding the product",
          "Selling first to the validated group through channels they trust",
          "Only one user ever",
          "No pricing page"
        ],
        "answer": 1,
        "why": "A narrow launch concentrates learning and support where evidence is strongest."
      },
      {
        "prompt": "A customer reports data loss you caused. The trust-building response is...",
        "options": [
          "Deny and delay",
          "Acknowledge fast, state what happened, restore what you can, explain prevention",
          "Blame their staff",
          "Offer a discount quietly"
        ],
        "answer": 1,
        "why": "Speed, honesty and remedy rebuild trust; evasion destroys it permanently."
      }
    ],
    "terms": [
      "Pricing",
      "Launch",
      "Support",
      "Churn",
      "Refund policy",
      "Status page"
    ]
  },
  {
    "id": "saas-18",
    "courseId": "saas-building",
    "module": 18,
    "title": "Capstone: the launch checklist, end to end",
    "outcome": "Assemble the whole SaaS and verify security, billing, operations and support before real customers depend on it.",
    "minutes": 70,
    "lesson": "The capstone is proof, not new theory. You take ShopDesk, or your own validated idea, through a launch checklist spanning product, security, billing, operations and support, verifying each item by testing rather than assuming. Tenant isolation tests pass, webhooks survive duplicates and forgeries, backups restore, alerts fire, prices cover costs, and support can answer the first ticket. Anything unchecked is written down as a known risk with an owner and a date. Launching is not finishing; it is the start of operating.",
    "example": "// Launch gate: every item tested, or written as accepted risk.\n// [ ] Isolation tests  [ ] Webhook forgery + duplicate tests\n// [ ] Restore drill    [ ] Alerts fire  [ ] Support ready",
    "task": "Run the checklist in this lesson against your project. For each item, record pass, fail, or accepted risk with a date, and fix the most dangerous failure first.",
    "questions": [
      {
        "prompt": "A launch checklist item counts as done when...",
        "options": [
          "The code exists",
          "It has been tested end to end, including failure cases",
          "It is planned",
          "A friend approved it"
        ],
        "answer": 1,
        "why": "Verification, not existence, is what protects customers; untested paths fail in production."
      },
      {
        "prompt": "The most dangerous launch risk in a multi-tenant SaaS is usually...",
        "options": [
          "Logo colour",
          "Cross-tenant data exposure from a missing tenant filter",
          "Font choice",
          "Office location"
        ],
        "answer": 1,
        "why": "One isolation bug exposes every customer's business to strangers."
      },
      {
        "prompt": "After launch, the work becomes...",
        "options": [
          "Nothing; the product is finished",
          "Operating: monitoring, support, fixes and measured improvement",
          "Only marketing",
          "Rebuilding from scratch"
        ],
        "answer": 1,
        "why": "SaaS is a service you run daily; launch starts the operating discipline."
      }
    ],
    "terms": [
      "Launch checklist",
      "Smoke test",
      "Accepted risk",
      "Runbook",
      "Incident",
      "Operating"
    ]
  }
];

export const SAAS_DEEP: Record<string, DeepLesson> = {
  "saas-1": {
    "prerequisites": [
      "You can describe a business you see every week, such as a shop, salon or school.",
      "No coding is required for this lesson; a notebook is enough."
    ],
    "sections": [
      {
        "heading": "What SaaS really means, in plain words",
        "explanation": "In SaaS, you host one application and many customers, called tenants, use it over the internet, usually for a recurring fee. You maintain servers, backups and updates once, for everyone. That is the attraction and the burden: if your app is down on a Saturday, every shop feels it. This course builds ShopDesk, a sales and stock tool for small Nigerian shops.",
        "code": "type Tenant = { id: string; shopName: string; plan: 'free' | 'pro' };\nconst adaShop: Tenant = { id: 'shop_1', shopName: 'Ada Provision Store, Akure', plan: 'free' };",
        "output": "One tenant record: Ada's shop, on the free plan, sharing the same app as every other shop.",
        "checkpoint": "Predict: if ShopDesk has 200 shops, how many copies of the app do you deploy? Say why."
      },
      {
        "heading": "Pain first, features later",
        "explanation": "Beginners list features: barcode scanning, reports, WhatsApp receipts. Customers pay to remove pain: stock that disappears, credit sales forgotten in a notebook, arguments at closing time. Write the pain in the customer's words, with a number attached, such as losing track of roughly NGN 30,000 of credit sales a month. If you cannot attach a cost, you may not have found pain yet, only inconvenience.",
        "code": "const pain = { who: 'Provision shops with staff', problem: 'Forgotten credit sales', cost: 'NGN 20,000+ uncollected monthly', currentFix: 'Notebook and memory' };",
        "output": "A pain statement naming who, what, the cost, and the current workaround.",
        "checkpoint": "Checkpoint: rewrite 'shops need better software' as a pain statement with a cost attached."
      },
      {
        "heading": "Interviews that cannot lie to you",
        "explanation": "Ask about the past, not the future. 'Would you pay for an app?' earns a polite yes that means nothing. 'Tell me about the last time stock went missing; what did you do, and what did it cost?' earns a story with facts. Interview at least five people in the same narrow group. Five provision shops teach you more than one shop, one salon, one school, one farmer and one mechanic.",
        "code": "const questions = ['How did you record sales yesterday?', 'When did that last cost you money?', 'What have you tried, and paid for?'];",
        "output": "Four past-focused questions that surface real behaviour and real spending.",
        "checkpoint": "Predict: which question above would a polite stranger find hardest to fake an answer to?"
      },
      {
        "heading": "The smallest test that can fail",
        "explanation": "A test that cannot fail teaches nothing. Offer a paid pilot: you set up their stock list by hand, they use a simple version for one month, price agreed in writing before you build extras. Or a landing page with a real price and a pay button, shared where shop owners actually gather. Count payments and serious replies, not likes. Decide your pass mark before you start, so hope cannot move the goalposts.",
        "code": "const pilot = { priceNgn: 5000, shopsOffered: 10, passMark: 3 };\nfunction verdict(paid: number): string {\n  return paid >= pilot.passMark ? 'Build the smallest real version' : 'Problem or offer is wrong; change one';\n}",
        "output": "verdict(3) returns the build message; verdict(0) tells you to change the problem or the offer.",
        "checkpoint": "Checkpoint: set a pass mark for your own idea, with a date, before you talk to anyone."
      }
    ],
    "workedExamples": [
      {
        "title": "Score the evidence honestly",
        "prompt": "Three friends praise your idea, one shop owner gives you her notebook to copy into a spreadsheet, and nobody pays. Is ShopDesk validated?",
        "reasoning": [
          "Praise costs nothing, so it proves almost nothing.",
          "Handing over real records shows trust and real pain, stronger than praise.",
          "Payment is still missing, so willingness to pay is unproven."
        ],
        "solution": "Not yet. You have a promising lead, not validation. Convert the notebook owner into a paid pilot with a written price and end date, then repeat with similar shops.",
        "result": "One strong lead to pursue, and no honest claim of validation yet.",
        "whyItWorks": "Evidence ranks by what it costs the customer: words, then time and data, then money."
      },
      {
        "title": "Spot the mistake: building for everyone",
        "prompt": "A student plans one app for shops, schools, churches, clinics and farms, because 'everyone needs management software'. What breaks first?",
        "reasoning": [
          "Each group has different pain, words and workflows.",
          "Interviews become shallow because no group is understood deeply.",
          "The first version tries to please all and delights none."
        ],
        "solution": "Pick one group, such as provision shops with staff, and win them first. Other groups can come later with their own validation.",
        "result": "A narrow first market you can actually interview, price and support.",
        "whyItWorks": "Narrow is not small thinking; it is how you learn fast enough to survive."
      },
      {
        "title": "Turn a feature into a paid outcome",
        "prompt": "Your feature list says 'inventory reports'. Rewrite it as something a shop owner would pay for.",
        "reasoning": [
          "Ask what decision the report changes.",
          "Name the money or time saved by that decision.",
          "State it in the owner's words, not developer words."
        ],
        "solution": "'See which items are about to finish before Saturday rush, so you never turn customers away.' That is an outcome; the report is just the mechanism.",
        "result": "A sentence you can test in an interview and on a landing page.",
        "whyItWorks": "People pay for outcomes; features are how you deliver them."
      }
    ],
    "guided": [
      {
        "prompt": "Write a validation plan for one idea: group, five interview questions about the past, a paid pilot offer, and a pass mark with a date.",
        "hints": [
          "Name the group narrowly enough that you could find five of them this week.",
          "Every question should ask about a past event and its cost.",
          "The pilot needs a price, a duration, and what you deliver by hand."
        ],
        "solution": "Example: provision shops in Akure with staff; questions about yesterday's sales recording and the last stock loss; pilot NGN 5,000 for one month including manual stock setup; pass mark 3 of 10 shops paying within two weeks.",
        "explanation": "A written pass mark protects you from building for months on polite encouragement."
      }
    ],
    "misconceptions": [
      "Validation is not asking friends if your idea is good; it is collecting costly evidence from strangers in one narrow group.",
      "A landing page with no price and no payment button tests curiosity, not willingness to pay.",
      "Building first and validating later is the most expensive order; code is the costly part, interviews are cheap."
    ],
    "transfer": "Take any app on your phone that a business pays for. Name the tenant, the repeated pain, and what the business did before paying. Then say what evidence would have validated it before it was built.",
    "recap": [
      "SaaS is one hosted app serving many tenants who usually pay recurring fees.",
      "Start from repeated, costly pain in one narrow group, not from a feature list.",
      "Ask about past behaviour and costs; hypothetical questions produce polite lies.",
      "Set a pass mark, ideally paid pilots, before building, and honour the result."
    ],
    "practice": [
      {
        "prompt": "Why is a paid pilot stronger evidence than 200 landing page likes?",
        "solution": "Payment costs the customer money and commitment; likes cost nothing and often mean politeness or curiosity."
      },
      {
        "prompt": "Write one past-focused interview question for salon owners about missed appointments.",
        "solution": "Example: 'Tell me about the last day a client did not show up. What did that empty slot cost you, and what did you do?'"
      },
      {
        "prompt": "Your pass mark was 3 paid pilots from 10 offers and you got 1. What are your honest options?",
        "solution": "Change the group, the pain, the offer or the price, then test again; or stop. Building anyway ignores your own evidence."
      },
      {
        "prompt": "What makes a group narrow enough for validation?",
        "solution": "Members share the same workflow, pain and vocabulary, and you can find several of them quickly, such as provision shops with staff in one city."
      },
      {
        "prompt": "Name two costs a shop owner might already pay to cope with forgotten credit sales.",
        "solution": "Uncollected debts written off, and staff time or owner time spent reconciling notebooks and arguing about balances."
      }
    ]
  },
  "saas-2": {
    "prerequisites": [
      "You understand from lesson 1 what a tenant is.",
      "You know roughly what a browser, a server and a database each do."
    ],
    "sections": [
      {
        "heading": "The five boxes almost every SaaS needs",
        "explanation": "Nearly every SaaS has the same skeleton. The client shows screens and collects input. Your server runs the rules: who may do what, what is valid, what gets saved. The database stores records. File storage holds uploads. Providers handle payments and email. If a box is missing from your drawing, ask where that job happens.",
        "code": "// Client: browser screens. Server: Next.js rules.\n// Database: Postgres. Storage: photos, receipts. Providers: payments, email.",
        "output": "Five labelled boxes with one job each; nothing important is unaccounted for.",
        "checkpoint": "Predict: which box decides whether a staff member may delete a product? Say why it cannot be the client."
      },
      {
        "heading": "Follow one request all the way through",
        "explanation": "A staff member taps Save on a sale. The browser sends the items and quantities to your server. The server checks the session, works out which shop this user belongs to, validates prices against the database rather than trusting prices from the browser, then writes the sale and reduces stock in one transaction. A transaction means all writes succeed together or none do, so stock never drops without a sale record.",
        "code": "async function saveSale(userId: string, items: Item[]) {\n  const shopId = await shopIdForUser(userId); // from session\n  return db.transaction(async (tx) => {\n    const sale = await tx.insertSale(shopId, items);\n    await tx.decrementStock(shopId, items);\n    return sale;\n  });\n}",
        "output": "Either the sale and the stock change both exist, or neither does.",
        "checkpoint": "Checkpoint: why must prices be re-read from the database instead of trusted from the browser?"
      },
      {
        "heading": "Trust boundaries: the browser is hostile",
        "explanation": "Anything arriving from a browser can be edited by the person sending it, using developer tools or a script. So the server re-checks identity, permission, tenant and values on every request, no matter what the screen showed. Hiding a Delete button is decoration; refusing the delete on the server is security. Draw a line on your architecture page: everything outside your server is untrusted until checked.",
        "code": "// NEVER do this: const shopId = req.body.shopId; // attacker edits it\n// DO this: derive shopId from the verified session on the server.\nconst session = await requireSession(req);\nconst shopId = session.shopId;",
        "output": "The shop identity comes from the server-side session, so editing the request cannot change it.",
        "checkpoint": "Predict: a staff member edits a request to include another shop's id. What should happen, and where is it stopped?"
      },
      {
        "heading": "Boring first, split later only with evidence",
        "explanation": "Start as a monolith: one app, one database. It is cheaper, easier to test, and one log stream tells the whole story. Split a piece out only with evidence, such as a report job starving web requests, and even then a job queue often solves it. Nobody pays extra because you used twelve services.",
        "code": "// 1. One app, one database. 2. Background jobs.\n// 3. Caching where measured. 4. Split only with proof.",
        "output": "A growth path where each step is justified by a measured problem.",
        "checkpoint": "Checkpoint: name one problem a job queue solves that a second server would not."
      }
    ],
    "workedExamples": [
      {
        "title": "Draw the arrows for a payment",
        "prompt": "A shop owner upgrades to Pro. Trace what travels between browser, server, payment provider and database.",
        "reasoning": [
          "The browser asks your server to start checkout; it never sends card details to you.",
          "Your server creates a checkout with the provider and redirects the owner there.",
          "The provider later notifies your server directly; that notification, verified, updates the database."
        ],
        "solution": "Browser to server: upgrade request. Server to provider: create checkout. Provider to browser: payment page. Provider to server: signed webhook. Server to database: plan becomes Pro. The browser's return page only displays status.",
        "result": "Money state changes from the provider-to-server message, never from the browser's say-so.",
        "whyItWorks": "Each arrow carries only what it must, and the trusted path bypasses the browser."
      },
      {
        "title": "Spot the mistake: rules in the browser only",
        "prompt": "ShopDesk hides the discount field for staff, but the server accepts any discount sent in a request. A staff member sends a 100 percent discount. What went wrong?",
        "reasoning": [
          "The screen enforced a rule the server did not.",
          "Requests can be crafted without the screen at all.",
          "The server is the only place rules actually bind."
        ],
        "solution": "Check role and discount limits on the server for every request, and reject or clamp anything beyond the staff member's permission.",
        "result": "The crafted request is refused even though the screen never offered it.",
        "whyItWorks": "Client-side hiding is user experience; server-side checking is enforcement."
      },
      {
        "title": "Decide where a new feature lives",
        "prompt": "Owners want a nightly summary message of the day's sales. Which boxes are involved, and what must not happen?",
        "reasoning": [
          "A scheduled job on the server reads each shop's sales from the database.",
          "It sends through the email or messaging provider, per shop, with tenant scoping.",
          "It must not run inside a web request or mix one shop's numbers into another's message."
        ],
        "solution": "Server job plus database plus provider, scoped per tenant, with failures logged and retried rather than silently dropped.",
        "result": "Summaries arrive even if no owner opens the app that day.",
        "whyItWorks": "Work that must happen on time belongs in jobs, not in page loads."
      }
    ],
    "guided": [
      {
        "prompt": "Draw ShopDesk's five boxes and label the arrows for 'staff records a sale' and 'owner uploads a product photo'. Mark every arrow that needs authentication.",
        "hints": [
          "Photos go to file storage, not into database rows as giant blobs.",
          "Every arrow from the browser needs a session check on the server.",
          "Label what data travels, not just that an arrow exists."
        ],
        "solution": "Sale: browser to server (items, quantities), server to database (sale plus stock, one transaction). Photo: browser to server (file), server checks type and size, server to storage (file under the shop's folder), server to database (photo reference). Both browser arrows are authenticated.",
        "explanation": "The drawing forces decisions about trust and storage before code makes them accidentally."
      }
    ],
    "misconceptions": [
      "Microservices are not a maturity badge; for a first SaaS they usually multiply cost and failure modes.",
      "The frontend is not a security layer. Anything it hides or validates must be re-checked on the server.",
      "A database is not just storage; transactions and constraints there protect you when application code has bugs."
    ],
    "transfer": "Pick a SaaS you use, such as a school portal. Draw its five boxes, trace one request, and mark the trust boundary. Name one thing the browser must never be trusted with.",
    "recap": [
      "Client, server, database, file storage and providers cover almost every SaaS.",
      "The server enforces rules and identity; the browser is untrusted input.",
      "Derive tenant identity from the session, never from request data.",
      "Start as one boring app and split only with measured evidence."
    ],
    "practice": [
      {
        "prompt": "Why must shopId come from the session rather than the request body?",
        "solution": "Request bodies are editable by the sender; the session is verified by your server, so it cannot be forged by editing a request."
      },
      {
        "prompt": "What does a database transaction guarantee when saving a sale and reducing stock?",
        "solution": "Both writes commit together or both roll back, so stock and sales records never disagree halfway."
      },
      {
        "prompt": "Name the five boxes and one job for each.",
        "solution": "Client shows screens; server enforces rules; database stores records; file storage holds uploads; providers handle payments, email and similar external jobs."
      },
      {
        "prompt": "A report takes 40 seconds and blocks page loads. What is the first architectural fix?",
        "solution": "Move it to a background job that runs outside web requests and notifies the user when ready, before considering new services."
      },
      {
        "prompt": "Why is hiding a button not a security control?",
        "solution": "Attackers and curious users can send requests directly without your screen; only server checks bind."
      }
    ]
  },
  "saas-3": {
    "prerequisites": [
      "You can write basic React components and understand props and state.",
      "You have the architecture drawing from lesson 2."
    ],
    "sections": [
      {
        "heading": "Folders are your routing and your filing system",
        "explanation": "In the Next.js app router, each folder under app becomes a URL segment, and page.tsx is the screen for it. Route groups in parentheses organise without affecting URLs, so marketing pages can share one layout and the logged-in app another. Layouts wrap pages with shared navigation and, importantly, a place to check the session before rendering private screens. Name folders after what users see, not after technology.",
        "code": "app/(marketing)/page.tsx -> /\napp/(auth)/login/page.tsx -> /login\napp/(app)/dashboard/page.tsx -> /dashboard\napp/api/webhooks/payments/route.ts -> POST webhook",
        "output": "Four routes whose URLs the folders predict.",
        "checkpoint": "Predict: what URL does app/(app)/sales/today/page.tsx serve, and which layout wraps it?"
      },
      {
        "heading": "Server components by default, client where needed",
        "explanation": "Start every component as a server component: it reads the database directly, sends less JavaScript to phones on expensive data, and keeps secrets server-side. Add 'use client' only for interactivity such as typing or clicking. A common shape is a server page handing data to a small client component, such as a search box.",
        "code": "// app/(app)/products/page.tsx  (server component)\nimport { listProducts } from '@/lib/products';\nimport { ProductSearch } from './product-search'; // client component\nexport default async function ProductsPage() {\n  const products = await listProducts(); // tenant-scoped inside\n  return <ProductSearch products={products} />;\n}",
        "output": "The page fetches on the server; only the search interaction ships to the browser.",
        "checkpoint": "Checkpoint: which part of a sales screen truly needs the browser, and which part is just display?"
      },
      {
        "heading": "Keep data access in one server-only layer",
        "explanation": "Scattering database queries across pages guarantees inconsistency: one page forgets the tenant filter and leaks another shop's products. Put queries in lib modules, one per domain area, each taking the tenant id explicitly and always filtering by it. Pages and actions call these functions; they never write raw queries inline. Mark server-only modules so an accidental import into a client component fails loudly at build time instead of leaking secrets quietly.",
        "code": "// lib/products.ts\nimport 'server-only';\nimport { db } from './db';\nexport async function listProducts(shopId: string) {\n  return db.query('select id, name, price_kobo from products where shop_id = $1 order by name', [shopId]);\n}",
        "output": "Every product list in the app goes through one tenant-scoped query.",
        "checkpoint": "Predict: what happens if a client component imports lib/products.ts, and why is failing loudly good?"
      },
      {
        "heading": "Mutations: server actions and route handlers",
        "explanation": "Changes to data happen through server actions, functions marked 'use server' that forms and buttons call, or route handlers under app/api for outside callers such as webhooks and mobile apps. Both run on the server, both must check session, permission and tenant before touching data, and both validate input because form fields can be tampered with. After a mutation, revalidate the affected page so users see fresh numbers instead of stale cache.",
        "code": "'use server';\nimport { revalidatePath } from 'next/cache';\nexport async function addProduct(formData: FormData) {\n  const session = await requireSession();\n  const name = String(formData.get('name') ?? '').trim();\n  if (!name) throw new Error('Product name is required');\n  await insertProduct(session.shopId, name);\n  revalidatePath('/products');\n}",
        "output": "A validated, tenant-scoped insert, then the products page refreshes with the new row.",
        "checkpoint": "Checkpoint: list the three checks this action performs before inserting, in order."
      }
    ],
    "workedExamples": [
      {
        "title": "Place a new screen correctly",
        "prompt": "Owners need a page listing today's sales at /sales. Where does it live and what kind of component starts it?",
        "reasoning": [
          "It is private, so it belongs in the (app) group behind the session-checking layout.",
          "It mostly displays data, so a server component fetches tenant-scoped sales.",
          "Only interactive bits, such as a date picker, become client components."
        ],
        "solution": "app/(app)/sales/page.tsx as a server component calling listSales(session.shopId, today), with a small client date picker if needed.",
        "result": "The page is private by structure and light on the phone's data bundle.",
        "whyItWorks": "Folder placement encodes access rules; component choice encodes where code runs."
      },
      {
        "title": "Spot the mistake: secret in the browser",
        "prompt": "A student reads process.env.DATABASE_URL inside a client component to 'fetch faster'. What actually happens?",
        "reasoning": [
          "Next.js does not expose non-public environment variables to the browser, so it is undefined there.",
          "If they rename it NEXT_PUBLIC_, the secret ships to every visitor.",
          "Either way the browser must never hold database credentials."
        ],
        "solution": "Move the query into a server component or server action and pass only the needed data to the client. Treat any NEXT_PUBLIC_ variable as printed on a billboard.",
        "result": "Data still loads, and the credential never leaves the server.",
        "whyItWorks": "The public prefix is a publishing decision, not a convenience switch."
      },
      {
        "title": "Untangle a messy page",
        "prompt": "One page file contains queries, pricing rules, formatting and three forms, at 900 lines. How do you split it without changing behaviour?",
        "reasoning": [
          "Move queries into lib modules with tenant scoping.",
          "Move pricing rules into a pure function you can test alone.",
          "Extract forms into components; keep the page as composition."
        ],
        "solution": "The page shrinks to fetching and arranging; rules and queries become reusable and testable in their own modules.",
        "result": "The same screen, but each piece can now be understood and checked separately.",
        "whyItWorks": "Structure is how a codebase stays changeable after the first exciting month."
      }
    ],
    "guided": [
      {
        "prompt": "Design the folder tree for ShopDesk: marketing, auth, app with dashboard, products, sales, staff and settings, plus payment webhooks. Mark server-only areas.",
        "hints": [
          "Use route groups so each area gets its own layout.",
          "Webhooks are route handlers, not pages.",
          "lib holds data access and rules; components hold shared UI."
        ],
        "solution": "app/(marketing), app/(auth)/login and register, app/(app) with dashboard, products, sales, staff, settings, app/api/webhooks/payments/route.ts, lib for db, auth, products, sales, billing, and components for shared UI. Everything under lib is server-only except pure formatting helpers.",
        "explanation": "A new teammate can predict where any feature lives before opening a file."
      }
    ],
    "misconceptions": [
      "'use client' does not mean the component only renders in the browser; it also means its code and imports ship there, so secrets must stay out.",
      "Putting queries directly in pages feels faster until one page forgets the tenant filter.",
      "Next.js caching is a feature, not a bug: after mutations you must revalidate, or users see stale numbers."
    ],
    "transfer": "Open any Next.js project you have. Classify five components as server or client and justify each. Find one query living in a page and describe how you would move it into a lib module.",
    "recap": [
      "Folders define routes; route groups organise layouts without changing URLs.",
      "Default to server components; add client components only for interactivity.",
      "All data access lives in server-only lib modules, always tenant-scoped.",
      "Mutations run on the server with session, permission and input checks, then revalidate."
    ],
    "practice": [
      {
        "prompt": "Why does the (app) layout check the session instead of each page doing it alone?",
        "solution": "One shared check protects every private page by structure, so a new page cannot accidentally ship unprotected; pages still check permissions for specific actions."
      },
      {
        "prompt": "What is the difference between a server action and a route handler?",
        "solution": "Server actions are called from your own forms and components; route handlers are HTTP endpoints for outside callers such as webhooks or other apps."
      },
      {
        "prompt": "A price shows stale after an edit. What did you probably forget?",
        "solution": "Revalidating the affected path or tag after the mutation, so Next.js serves fresh data instead of its cache."
      },
      {
        "prompt": "Why keep pricing rules in a pure function outside components?",
        "solution": "Pure functions are easy to test with many cases and reuse in pages, actions and reports without duplicating logic."
      },
      {
        "prompt": "What does import 'server-only' protect against?",
        "solution": "Accidentally importing server code, with secrets or database access, into a client component; the build fails loudly instead."
      }
    ]
  },
  "saas-4": {
    "prerequisites": [
      "You know what hashing means: a one-way transformation you cannot reverse.",
      "You can create a database table and insert rows from server code."
    ],
    "sections": [
      {
        "heading": "Passwords: store proof, never the secret",
        "explanation": "When Ada registers, her password travels over HTTPS to your server, which runs it through a slow hashing function with a unique salt. You store the hash, never the password. At login you hash the attempt and compare. Slow is deliberate: a tenth of a second is invisible at login, but an attacker guessing billions of passwords pays it every guess.",
        "code": "// Use a maintained library wrapper:\nconst hash = await hashPassword(password); // store this\nconst ok = await verifyPassword(password, storedHash);",
        "output": "Registration stores one hash string; login verifies without ever recovering the password.",
        "checkpoint": "Predict: why must two users with the same password have different stored hashes?"
      },
      {
        "heading": "Sessions: a random token, hashed at rest",
        "explanation": "After a correct login, generate at least 32 random bytes as the session token. Send the token to the browser in a cookie, but store only its SHA-256 hash in a sessions table with the user id and expiry. Each request hashes the presented token and looks it up. Hashing here can be fast, unlike passwords, because the token itself is long and random, not a guessable human choice. Revoking is deleting the row.",
        "code": "const token = randomBytes(32).toString('base64url');\nawait db.query(\n  'insert into sessions (user_id, token_hash, expires_at) values ($1, $2, now() + interval \\'30 days\\')',\n  [userId, sha256Hex(token)]\n);",
        "output": "The database holds a hash and expiry; the browser holds the only copy of the token.",
        "checkpoint": "Checkpoint: a staff member's phone is stolen. What single action ends that session, and why does it work immediately?"
      },
      {
        "heading": "Cookie flags are not decoration",
        "explanation": "Set HttpOnly so page scripts cannot read the token, Secure so it only travels over HTTPS, SameSite=Lax so other sites cannot easily ride the cookie, and Path=/ so the whole app receives it. Give the cookie an expiry matching the session. Never put the user id, shop id or role in a plain cookie the browser can edit; identity comes from the server-side session lookup, every request, no exceptions for convenience.",
        "code": "cookieStore.set('session', token, { httpOnly: true, secure: true, sameSite: 'lax', path: '/', maxAge: 2592000 });",
        "output": "A cookie the page cannot read, the network cannot sniff, and other sites cannot easily abuse.",
        "checkpoint": "Predict: which flag stops a script injected into your page from stealing the token?"
      },
      {
        "heading": "The flows around login matter as much",
        "explanation": "Registration, login, logout, password change and recovery are one system. Logout deletes the session row. Changing a password revokes other sessions. Reset links and recovery codes are single-use, short-lived and hashed at rest. Rate limit login attempts and give identical errors for unknown email and wrong password, so attackers cannot enumerate accounts.",
        "code": "if (!user || !(await verifyPassword(password, user.passwordHash))) {\n  return { error: 'Email or password is incorrect' }; // same for both\n}",
        "output": "Attackers learn nothing about which emails exist, and guessing gets slower.",
        "checkpoint": "Checkpoint: why is 'that email is not registered' a gift to an attacker?"
      }
    ],
    "workedExamples": [
      {
        "title": "Trace a login request end to end",
        "prompt": "Ada submits her email and password. List what the server checks and creates, in order.",
        "reasoning": [
          "Look up the user by normalised email, then verify the password against the stored hash.",
          "On success, create a random token, store its hash with expiry, set the flagged cookie.",
          "On failure, return the generic message and record the failed attempt."
        ],
        "solution": "Lookup, verify, session row plus cookie on success; generic error plus attempt counting on failure. The password itself is never stored or logged.",
        "result": "Ada reaches her dashboard, and the database contains no usable secret of hers.",
        "whyItWorks": "Each step protects a different failure: guessing, leakage, theft and enumeration."
      },
      {
        "title": "Spot the mistake: the helpful cookie",
        "prompt": "A student stores cookie userId=42 and role=owner, and trusts both on the server. Demonstrate the attack and the fix.",
        "reasoning": [
          "Anyone can edit cookies in browser tools, becoming user 1 or an owner instantly.",
          "The server must derive identity from a token it issued and can revoke.",
          "Roles live in the database, checked per request."
        ],
        "solution": "Replace identity cookies with a random session token, hashed server-side; read user, shop and role from the database on every request.",
        "result": "Editing cookies now achieves nothing; only a real session token works.",
        "whyItWorks": "Data the browser can edit is a suggestion, never proof."
      },
      {
        "title": "Handle a forgotten password without email infrastructure",
        "prompt": "Your first version has no email sending yet. Design recovery that is honest about its limits.",
        "reasoning": [
          "At registration, generate a one-time recovery code and show it once, storing only its hash.",
          "Recovery asks for email plus code, then sets a new password and revokes all sessions.",
          "Warn clearly: lose the code and the account needs manual operator help with identity checks."
        ],
        "solution": "A hashed, single-use recovery code shown once, with all sessions revoked after use, and a documented manual path for lost codes.",
        "result": "Users can recover without email, and the limits are stated before they bite.",
        "whyItWorks": "Recovery is an authentication path; it must be as strong as login itself."
      }
    ],
    "guided": [
      {
        "prompt": "Write the sessions table definition and the requireSession function shape: inputs, lookup, expiry check, and what it returns.",
        "hints": [
          "Columns: id, user_id, token_hash unique, created_at, expires_at.",
          "Hash the presented token before lookup; never query by raw token.",
          "Expired sessions are rejected and can be deleted lazily."
        ],
        "solution": "create table sessions (id uuid primary key, user_id uuid not null references users(id), token_hash text unique not null, created_at timestamptz default now(), expires_at timestamptz not null). requireSession reads the cookie, hashes it, joins to users, checks expiry, returns user and shop, or throws a redirect to login.",
        "explanation": "One function becomes the gate every private page and action passes through."
      }
    ],
    "misconceptions": [
      "Hashing passwords with fast hashes such as plain SHA-256 is nearly as bad as storing them; use a slow password function with per-user salt.",
      "A signed token you cannot revoke is a liability when phones are lost or staff leave; server sessions can be killed instantly.",
      "Login error messages that distinguish unknown email from wrong password help attackers map your users."
    ],
    "transfer": "Check a service you use: can you see and revoke your active sessions? Describe what would happen to a stolen session token there, and which cookie flags you would expect.",
    "recap": [
      "Store slow, salted password hashes, never passwords.",
      "Sessions are long random tokens, hashed at rest, revocable by deleting a row.",
      "Cookies carry HttpOnly, Secure and SameSite flags; identity comes from the server lookup.",
      "Logout, password change, recovery and rate limits are part of auth, not extras."
    ],
    "practice": [
      {
        "prompt": "Why can session tokens use fast SHA-256 while passwords need slow hashing?",
        "solution": "Tokens are long random values with enormous guessing space; passwords are short human choices, so each guess must be made expensive."
      },
      {
        "prompt": "What three flags should a session cookie carry, and what does each stop?",
        "solution": "HttpOnly stops page scripts reading it; Secure restricts it to HTTPS; SameSite limits cross-site riding of the cookie."
      },
      {
        "prompt": "A user changes their password after a scare. What else should happen?",
        "solution": "Revoke all other sessions so any stolen token dies, keeping only the current one if appropriate."
      },
      {
        "prompt": "Why store the token hash instead of the token?",
        "solution": "A leaked sessions table then contains nothing an attacker can present as a cookie."
      },
      {
        "prompt": "Design the login rate limit: what do you count, and what happens at the limit?",
        "solution": "Count failures per account and per IP over a window; add delays or temporary lockouts, while avoiding permanent lockout that attackers can weaponise against the real owner."
      },
      {
        "prompt": "Why normalise email addresses before lookup and storage?",
        "solution": "So Ada@Example.com and ada@example.com are one account, preventing duplicates and confusing recovery."
      }
    ]
  },
  "saas-5": {
    "prerequisites": [
      "You built password sessions in lesson 4 and can create a session cookie.",
      "You understand redirects and that browser-supplied data is untrusted."
    ],
    "sections": [
      {
        "heading": "The authorization code flow, step by step",
        "explanation": "Your login page links to a server route that redirects the browser to Google with your client id, the scopes you need, a random state value stored in a cookie, and a PKCE challenge derived from a secret verifier. The user signs in at Google, never typing their Google password into your site. Google redirects back with a short-lived code and the same state. Your server checks state, exchanges the code plus verifier and client secret for tokens, then reads the profile.",
        "code": "// Start route (server): build the provider URL\nconst state = randomBytes(16).toString('base64url');\n// store state in an httpOnly cookie, then redirect:\n// https://accounts.google.com/o/oauth2/v2/auth?client_id=...&redirect_uri=...&response_type=code&scope=openid%20email%20profile&state=STATE&code_challenge=...&code_challenge_method=S256",
        "output": "The browser leaves for Google carrying state and a PKCE challenge, no secrets.",
        "checkpoint": "Predict: why does the code, not a token, travel back through the browser?"
      },
      {
        "heading": "Verify what the provider tells you",
        "explanation": "The token response and ID token come from Google's servers over HTTPS, but you still validate: signature, issuer, audience equals your client id, expiry, and the nonce if you sent one. Use a maintained library rather than hand-checking signatures. Take the stable subject identifier as the provider account key, because email addresses can change. Only trust the email for linking when the provider marks it verified; an unverified email proves nothing about ownership.",
        "code": "// After code exchange, from the verified ID token:\nconst identity = {\n  provider: 'google',\n  subject: claims.sub,          // stable id for this Google account\n  email: claims.email,\n  emailVerified: claims.email_verified === true,\n};",
        "output": "A verified identity keyed by subject, with email trust stated explicitly.",
        "checkpoint": "Checkpoint: why is subject safer than email as the account key?"
      },
      {
        "heading": "Account linking: where duplicates and holes are born",
        "explanation": "Ada registered with a password last month; today she clicks Continue with Google using the same email. Creating a second account splits her shop in two. Auto-linking on any matching email is dangerous when emails are unverified, because an attacker can register a provider account with a victim's email at a lax provider. Safe rule: link automatically only when the provider email is verified and matches an existing account, and record the link; otherwise ask the user to log in first and link from settings.",
        "code": "async function findOrCreateUser(identity) {\n  const linked = await db.findIdentity(identity.provider, identity.subject);\n  if (linked) return linked.user;\n  if (identity.emailVerified) {\n    const existing = await db.findUserByEmail(identity.email);\n    if (existing) { await db.linkIdentity(existing.id, identity); return existing; }\n  }\n  return db.createUserWithIdentity(identity);\n}",
        "output": "Returning users land in the same account; verified emails link; nothing duplicates silently.",
        "checkpoint": "Predict: what goes wrong if you auto-link on unverified email at a provider anyone can register at?"
      },
      {
        "heading": "Provider differences and honest limits",
        "explanation": "Providers differ. Google supports OpenID Connect with verified email claims; some social providers return no email at all, or emails that are not verified, and phone-based flows differ again. Some users in Nigeria share devices or lack Google accounts, so social login should complement, not replace, email and password. Also plan for provider outages and consent-screen review: Google may require app verification before your login works for the public, which takes time you should schedule, not discover at launch.",
        "code": "// Design for absence:\n// - No email from provider: ask the user for one and verify it yourself.\n// - Provider down: password login still works.\n// - Consent review pending: keep social login behind a flag until approved.",
        "output": "Three failure modes planned for, instead of discovered by users.",
        "checkpoint": "Checkpoint: name one user group for whom Google-only login would be a barrier."
      }
    ],
    "workedExamples": [
      {
        "title": "Handle the returning Google user",
        "prompt": "Ada used Google last week and clicks it again. What should happen, and what must not be created?",
        "reasoning": [
          "Look up the identity by provider and subject first.",
          "Found means log that user in and create your session.",
          "No new user, no new shop, no duplicate anything."
        ],
        "solution": "Identity lookup hits, session is created, Ada lands in her existing shop with her data intact.",
        "result": "One person, one account, however many times she signs in.",
        "whyItWorks": "Subject-keyed identity makes repeat login a lookup, not a creation."
      },
      {
        "title": "Spot the mistake: trusting the browser's profile",
        "prompt": "A student accepts a POST from the browser containing email and name 'from Google' and logs that user in. Why is this a complete break?",
        "reasoning": [
          "Anyone can POST any email with a script; no provider proof exists.",
          "The code exchange and token verification must happen on the server.",
          "Browser-supplied identity is a claim, not evidence."
        ],
        "solution": "Implement the full code flow server-side and derive identity only from verified provider tokens.",
        "result": "Forged posts stop working because they carry no verifiable code.",
        "whyItWorks": "OAuth's security lives in the server-to-server exchange, not the button."
      },
      {
        "title": "Decide scopes like a minimalist",
        "prompt": "Your app requests email, profile, contacts and drive access 'for later'. What do you change?",
        "reasoning": [
          "Request only openid, email and profile for login.",
          "Extra scopes frighten users and trigger stricter provider review.",
          "Ask for more later, at the moment a feature needs it."
        ],
        "solution": "Trim to identity scopes; add others only with a shipped feature and a clear consent explanation.",
        "result": "Higher consent completion and a simpler verification review.",
        "whyItWorks": "Every scope is a promise you must justify to users and the provider."
      }
    ],
    "guided": [
      {
        "prompt": "Write the callback route outline: state check, code exchange, token verification, find-or-link, session creation, redirect. Note the failure behaviour at each step.",
        "hints": [
          "State mismatch means abort with a generic error, no session.",
          "Exchange or verification failure means log details server-side, show a calm retry message.",
          "Success always ends in your own session cookie, then redirect to the app."
        ],
        "solution": "Check state cookie against the query; exchange code with verifier and secret; verify ID token claims; findOrCreateUser with the verified-email linking rule; create session; redirect to /dashboard. Any failure: no session, generic message, detailed server log without secrets.",
        "explanation": "The outline makes the secure path the only path through the callback."
      }
    ],
    "misconceptions": [
      "OAuth is for delegated identity and access; the login flavour is OpenID Connect on top of it, and the distinction matters when reading provider docs.",
      "Matching accounts by email alone, without verified status, is an account-takeover invitation.",
      "Social login does not remove your session, role or revocation duties; it only changes how identity is proven."
    ],
    "transfer": "List the sign-in options of a service you use. For each, say who verifies identity, what happens if that provider is down, and how account recovery would work.",
    "recap": [
      "Authorization code flow with state and PKCE; exchange happens server to server.",
      "Verify tokens properly and key identity by provider subject, not email.",
      "Link accounts only on verified email, or from inside a logged-in session.",
      "Keep password login as a fallback; providers differ and outages happen."
    ],
    "practice": [
      {
        "prompt": "What does PKCE protect against?",
        "solution": "An intercepted authorization code being exchanged by someone else; only the holder of the original verifier can complete the exchange."
      },
      {
        "prompt": "Why must the client secret never reach the browser?",
        "solution": "Anyone could extract it and impersonate your app to the provider; it belongs in server environment variables only."
      },
      {
        "prompt": "A provider returns no email. What is your flow?",
        "solution": "Create the identity, ask the user for an email, verify ownership yourself before using it for recovery or linking."
      },
      {
        "prompt": "When is automatic account linking acceptable?",
        "solution": "When the provider asserts a verified email matching an existing account; otherwise require login first and link from settings."
      },
      {
        "prompt": "After OAuth login, why create your own session instead of reusing provider tokens?",
        "solution": "Your session carries your expiry, revocation and role checks; provider tokens serve provider APIs, not your app's access control."
      }
    ]
  },
  "saas-6": {
    "prerequisites": [
      "You can write basic SQL: create table, select with where, insert.",
      "You know sessions carry identity from lesson 4."
    ],
    "sections": [
      {
        "heading": "The tenant id goes everywhere the data belongs to a tenant",
        "explanation": "Products, sales, customers and stock belong to exactly one shop, so each carries shop_id as a non-null foreign key. Users join shops through memberships, which carry their role per shop. The rule is mechanical: every select, update and delete on tenant tables filters by shop_id, and inserts set it from the session, never from client input.",
        "code": "create table memberships (shop_id uuid references shops(id), user_id uuid references users(id), role text check (role in ('owner','admin','staff','viewer')), primary key (shop_id, user_id));",
        "output": "One row per user per shop, carrying that shop's role for the user.",
        "checkpoint": "Predict: Ada owns her shop and helps at her brother's. How many membership rows does she have, and with what roles?"
      },
      {
        "heading": "Constraints that make cross-tenant corruption impossible",
        "explanation": "Application checks fail eventually; constraints do not forget. Make foreign keys composite: a unique key on products (shop_id, id) and a composite foreign key from sale_items (shop_id, product_id) guarantee the product belongs to the sale's shop. Unique rules include shop_id, so two shops can both sell Rice, while one shop cannot duplicate it.",
        "code": "alter table products add constraint products_shop_id_key unique (shop_id, id);\ncreate table sale_items (\n  shop_id uuid not null,\n  sale_id uuid not null references sales(id),\n  product_id uuid not null,\n  qty int not null check (qty > 0),\n  foreign key (shop_id, product_id) references products (shop_id, id)\n);",
        "output": "A sale item physically cannot point at another shop's product, whatever the app code does.",
        "checkpoint": "Checkpoint: which constraint stops one shop having two products with the same SKU? Write it."
      },
      {
        "heading": "Indexes follow your queries, tenant first",
        "explanation": "An index is a lookup structure that makes filtered queries fast. Tenant queries almost always filter shop_id plus something, so indexes lead with shop_id: (shop_id, created_at) for recent sales, (shop_id, name) for product search. Without them, every query scans every shop's rows, which is slow and, on shared infrastructure, one busy shop slows everyone. Add indexes for the queries you actually run, and check with explain when a page feels slow.",
        "code": "create index sales_shop_created_idx on sales (shop_id, created_at desc);\ncreate index products_shop_name_idx on products (shop_id, name);",
        "output": "Recent sales for one shop read from the index, not by scanning all shops.",
        "checkpoint": "Predict: why does an index on created_at alone help less than (shop_id, created_at)?"
      },
      {
        "heading": "Defence in depth: row-level security and tests",
        "explanation": "Postgres row-level security can enforce tenant filtering inside the database, based on a per-request session setting. It is a strong second layer but must be configured carefully. Either way, write isolation tests: two shops, then cross-boundary reads, updates and deletes by id, all required to fail or return nothing.",
        "code": "const adaProduct = await createProduct(adaShop, 'Rice 50kg');\nassert.equal(await getProduct(bolaShop, adaProduct.id), null);",
        "output": "Cross-tenant access returns nothing, revealing neither data nor existence.",
        "checkpoint": "Checkpoint: why return 'not found' rather than 'belongs to another shop' when ids are guessed?"
      }
    ],
    "workedExamples": [
      {
        "title": "Design the sales tables",
        "prompt": "A sale has many items; prices change over time. Design sales and sale_items so history stays correct.",
        "reasoning": [
          "sales carries shop_id, cashier, total and time.",
          "sale_items carries shop_id, product, quantity and the price charged at that moment.",
          "Copying the charged price freezes history when product prices later change."
        ],
        "solution": "sales(id, shop_id, sold_by, total_kobo, created_at) and sale_items(shop_id, sale_id, product_id, qty, unit_price_kobo), with composite foreign keys keeping everything inside one shop.",
        "result": "Old receipts stay correct after price changes, and tenants cannot mix.",
        "whyItWorks": "Historical records store what was true then, not what is true now."
      },
      {
        "title": "Spot the mistake: the helpful global query",
        "prompt": "A dashboard query counts products with select count(*) from products, no shop filter, 'just for a stat'. What leaks and what is the fix?",
        "reasoning": [
          "Every shop sees the combined count, leaking business scale and confusing owners.",
          "The same omission on a list query would leak actual records.",
          "Tenant filters are not optional on any tenant-owned table."
        ],
        "solution": "Add where shop_id = $1 from the session, and grep the codebase for queries on tenant tables missing the filter.",
        "result": "Each shop sees only its own count, and the audit finds any siblings of the bug.",
        "whyItWorks": "Isolation bugs come in families; fixing one means searching for the rest."
      },
      {
        "title": "Choose ids that do not invite guessing",
        "prompt": "Sequential integer ids let staff try /products/41, /products/42 across shops. What id strategy helps, and what still matters more?",
        "reasoning": [
          "Random UUIDs make guessing impractical.",
          "They do not replace tenant filtering; a leaked id must still fail the shop check.",
          "Unpredictable ids reduce probing, authorisation stops it."
        ],
        "solution": "Use UUID primary keys, keep the shop_id filter on every lookup, and return not found across tenants.",
        "result": "Guessing fails twice: ids are unguessable and checks are absolute.",
        "whyItWorks": "Obscurity is a speed bump; authorisation is the wall."
      }
    ],
    "guided": [
      {
        "prompt": "Write the tenant-scoped queries for listing products, updating a price, and deleting a product, each taking shopId from the session.",
        "hints": [
          "Update and delete need shop_id in the where clause too, not just select.",
          "Check affected row counts so silent no-ops become visible errors.",
          "Use parameters, never string-built SQL with user input."
        ],
        "solution": "select ... where shop_id = $1; update products set price_kobo = $3 where shop_id = $1 and id = $2; delete from products where shop_id = $1 and id = $2. Each with bound parameters, and the caller verifies one row changed.",
        "explanation": "Writes are fenced exactly like reads, which is where isolation is usually lost."
      }
    ],
    "misconceptions": [
      "Multi-tenancy does not require a database per customer; shared tables with disciplined tenant scoping serve most SaaS well.",
      "Filtering in the UI after fetching everything is a breach with extra steps; the filter belongs in the query.",
      "UUIDs do not provide security by themselves; the tenant check does."
    ],
    "transfer": "Take a multi-user app you know. List its tenant-owned tables, guess where tenant id lives, and describe one isolation test you would write for it.",
    "recap": [
      "Every tenant-owned row carries shop_id; every query filters by it from the session.",
      "Composite keys and per-tenant uniques make cross-tenant corruption impossible in the database.",
      "Indexes lead with shop_id to match tenant query shapes.",
      "Isolation tests with two tenants prove the boundary; not found beats forbidden."
    ],
    "practice": [
      {
        "prompt": "Why must update and delete statements include shop_id, not only selects?",
        "solution": "Without it, a guessed or leaked id from another shop could be modified or destroyed even if it can never be read."
      },
      {
        "prompt": "Write the unique constraint for product SKU per shop.",
        "solution": "unique (shop_id, sku), so SKUs repeat across shops but never within one."
      },
      {
        "prompt": "What does a composite foreign key (shop_id, product_id) guarantee?",
        "solution": "The referenced product belongs to the same shop as the referencing row, enforced by the database itself."
      },
      {
        "prompt": "Why store money as integer kobo?",
        "solution": "Integers are exact; floating point decimals accumulate rounding errors across many sales."
      },
      {
        "prompt": "When is a database per tenant worth considering?",
        "solution": "For strict regulatory isolation or very large enterprise tenants, accepting higher cost and operational complexity; shared tables are the sane default."
      },
      {
        "prompt": "What should a cross-tenant lookup by id return?",
        "solution": "Not found, revealing neither the record nor its existence."
      }
    ]
  },
  "saas-7": {
    "prerequisites": [
      "You have memberships with roles from lesson 6.",
      "You know every mutation runs on the server from lesson 3."
    ],
    "sections": [
      {
        "heading": "Permissions are verbs; roles are bundles",
        "explanation": "Name permissions after actions on resources: sale:create, product:delete, staff:manage, billing:manage, report:read. Roles bundle them: owner gets all, admin most, staff the daily selling set, viewer read-only. Code checks permissions, not role names, so reshuffling bundles later does not mean hunting through every action. Keep the permission list small and readable; twenty clear permissions beat two hundred clever ones nobody can audit.",
        "code": "type Permission = 'sale:create' | 'product:write' | 'product:delete'\n  | 'staff:manage' | 'billing:manage' | 'report:read';\nconst ROLE_PERMISSIONS: Record<Role, Permission[]> = {\n  owner: ['sale:create','product:write','product:delete','staff:manage','billing:manage','report:read'],\n  admin: ['sale:create','product:write','report:read'],\n  staff: ['sale:create'],\n  viewer: ['report:read'],\n};",
        "output": "Four roles defined as permission bundles in one auditable place.",
        "checkpoint": "Predict: should admin get staff:manage by default? Argue from least privilege."
      },
      {
        "heading": "Check on the server, every action, every time",
        "explanation": "Each server action starts the same way: require session, resolve membership in the target shop, check the permission, then act with tenant scoping. A helper makes this one line, so forgetting is hard and reviewing is easy. Reads need checks too: reports reveal margins and salaries, so report:read is a real permission, not a default. Return a clear refusal for honest users, and log repeated refusals, which often mean probing.",
        "code": "export async function deleteProduct(productId: string) {\n  const ctx = await requirePermission('product:delete'); // session + membership + role\n  await db.query('delete from products where shop_id = $1 and id = $2', [ctx.shopId, productId]);\n}",
        "output": "No session, wrong shop, or weak role all stop before any data changes.",
        "checkpoint": "Checkpoint: in what order should session, membership and permission be checked, and why?"
      },
      {
        "heading": "Least privilege and the dangerous actions",
        "explanation": "Give each role the minimum it needs for its job, and treat a few actions as dangerous: managing staff, changing billing, exporting all data, deleting records. Dangerous actions deserve extra care: owner-only, confirmation steps, and audit log entries recording who did what, when, in which shop. The audit log is append-only from the app's perspective; even owners cannot edit history, because its whole value is being trustworthy after a dispute.",
        "code": "await audit(ctx, 'staff.role_changed', { targetUserId, from: 'staff', to: 'admin' });\n// audit_log(id, shop_id, actor_id, action, detail jsonb, created_at)\n// App code only inserts; no update or delete path exists.",
        "output": "A permanent record of who granted power, ready for the day it is questioned.",
        "checkpoint": "Predict: a staff member is promoted, then stock vanishes. Which audit entries do you read first?"
      },
      {
        "heading": "Invitations and removing people safely",
        "explanation": "Owners invite staff by email or phone with a single-use, expiring invitation token, hashed at rest like other tokens. Accepting creates the membership with the invited role; the invitee never chooses their own role. Removing a member deletes the membership and revokes their sessions for that shop immediately. Transferring ownership is a deliberate, confirmed flow, because the last owner leaving would orphan the shop's billing and data.",
        "code": "// Invitation rules\n// - Token: random, hashed at rest, expires in 7 days, single use.\n// - Role comes from the invitation, never from the accepting user.\n// - Guard: a shop must always keep at least one owner.",
        "output": "Joining, leaving and ownership transfer all have explicit, safe paths.",
        "checkpoint": "Checkpoint: why must the role come from the invitation rather than a form field at signup?"
      }
    ],
    "workedExamples": [
      {
        "title": "Assign permissions for a new feature",
        "prompt": "Owners want staff to offer up to 5 percent discount, admins up to 20, owners unlimited. Model it.",
        "reasoning": [
          "A boolean permission is too blunt; this is a limit per role.",
          "Check the requested discount against the role's cap on the server.",
          "Log discounts above the staff cap with the approving user."
        ],
        "solution": "Add discount caps per role in one config, enforce server-side on sale creation, reject or require approval above cap, and audit large discounts.",
        "result": "Everyday discounts flow, large ones need power and leave a trail.",
        "whyItWorks": "Permissions answer may-or-may-not; some rules are quantities, enforced the same way."
      },
      {
        "title": "Spot the mistake: role in the request",
        "prompt": "An action reads role from a hidden form field to decide if deletion is allowed. Break it and fix it.",
        "reasoning": [
          "Hidden fields are editable; anyone submits role=owner.",
          "Role must come from the membership row tied to the session.",
          "The fix is the requirePermission helper used everywhere."
        ],
        "solution": "Ignore any role from the client; load membership by session user and shop, check its permissions server-side.",
        "result": "Forged fields stop mattering because the server never reads them.",
        "whyItWorks": "Authority data must originate server-side, like tenant identity."
      },
      {
        "title": "Handle the departing staff member",
        "prompt": "A cashier resigns on Friday with the app logged in on his phone. Walk the offboarding.",
        "reasoning": [
          "Remove the membership so authorisation fails immediately.",
          "Revoke his sessions so the token dies too.",
          "His past sales remain attributed for audit; nothing is deleted."
        ],
        "solution": "Membership removed, sessions revoked, history preserved. He cannot sell, view or export from the moment the owner acts.",
        "result": "Access ends instantly while the record of his work stays intact.",
        "whyItWorks": "Offboarding is revocation plus preservation, not deletion."
      }
    ],
    "guided": [
      {
        "prompt": "Write requirePermission: session, membership lookup for the current shop, permission check, and the context it returns. Include failure behaviour.",
        "hints": [
          "Unauthenticated means redirect to login.",
          "No membership means not found, revealing nothing about the shop.",
          "Missing permission means a clear refusal message."
        ],
        "solution": "requirePermission loads the session, finds membership by user and shop, checks ROLE_PERMISSIONS[role] includes the permission, and returns { userId, shopId, role }. Failures throw typed errors the UI turns into redirect, not found, or refusal respectively.",
        "explanation": "One helper becomes the single gate, so audits check one place deeply."
      }
    ],
    "misconceptions": [
      "Hiding buttons is usability, not security; the server check is the control.",
      "Admin for everything is how small mistakes become breaches; least privilege limits blast radius.",
      "Deleting a departed user's history destroys audit value; revoke access, keep records."
    ],
    "transfer": "For an app you use with other people, list its roles and three permissions each. Find one action you think is granted too widely and argue the tighter bundle.",
    "recap": [
      "Permissions are named abilities; roles bundle them per shop membership.",
      "Every server action checks session, membership and permission before acting.",
      "Dangerous actions are owner-only, confirmed and audit-logged.",
      "Invitations carry the role; removal revokes membership and sessions at once."
    ],
    "practice": [
      {
        "prompt": "Why check permissions instead of role names in actions?",
        "solution": "Bundles can be reshuffled in one place without editing every action, and the check states the actual ability required."
      },
      {
        "prompt": "Ada is owner in her shop and staff in her brother's. Where does that live?",
        "solution": "In two membership rows, one per shop, each with its own role; checks always use the current shop's membership."
      },
      {
        "prompt": "Name three actions that deserve audit log entries.",
        "solution": "Role changes, billing changes, data exports, deletions and large discounts are all good candidates."
      },
      {
        "prompt": "Why must a shop always keep at least one owner?",
        "solution": "Otherwise nobody can manage billing, staff or ownership, orphaning the tenant's data and subscription."
      },
      {
        "prompt": "An invitation link is forwarded to a stranger. What limits the damage?",
        "solution": "Single use, short expiry, hashed storage, and the fixed invited role; the owner can also revoke pending invitations."
      }
    ]
  },
  "saas-8": {
    "prerequisites": [
      "You understand roles, and that billing:manage is owner-only.",
      "You know outside providers can fail and retry, from lesson 2."
    ],
    "sections": [
      {
        "heading": "Plans are promises; entitlements are code",
        "explanation": "A plan is a marketing promise; an entitlement is the code check that enforces it. Decide limits that are cheap to check and fair to explain: number of staff seats, products, or reports, rather than vague 'advanced features'. Enforce at the moment of use on the server: adding a sixth staff member on a five-seat plan is refused with an upgrade prompt. Never enforce only by hiding buttons, for the same reason as permissions.",
        "code": "const PLAN_LIMITS = { free: { staffSeats: 2 }, pro: { staffSeats: 10 } } as const;\nasync function assertCanAddStaff(shopId: string) {\n  const plan = await currentPlan(shopId);\n  if (await countMembers(shopId) >= PLAN_LIMITS[plan].staffSeats) throw new Error('Seat limit reached. Upgrade for more staff.');\n}",
        "output": "The limit check runs server-side at the moment of action, with a clear message.",
        "checkpoint": "Predict: what happens to existing staff when a shop downgrades below its current seat count? Design a fair answer."
      },
      {
        "heading": "Checkout: hand the money moment to the provider",
        "explanation": "When the owner upgrades, your server creates a checkout session or payment link with the provider, attaching your shop id as metadata, and redirects the owner there. Amounts are set server-side from your plan definitions, in minor units such as kobo, never taken from the browser. The owner pays with card, transfer or local methods the provider supports. They return to a success page that says 'confirming', because the real confirmation arrives separately by webhook.",
        "code": "const checkout = await provider.createCheckout({ amountKobo: 1500000, currency: 'NGN', metadata: { shopId, plan: 'pro' }, successUrl: appUrl + '/billing/confirming' });\nredirect(checkout.url);",
        "output": "The owner pays on the provider's page; your app waits for verified confirmation.",
        "checkpoint": "Checkpoint: why must the amount come from server config, not the upgrade form?"
      },
      {
        "heading": "Subscription states and the grace period",
        "explanation": "Model the lifecycle: trialing, active, past_due, canceled, expired. A failed renewal moves the shop to past_due: notify the owner, retry, keep service for a grace period such as seven days, then downgrade to Free without deleting data. Cancellation means access until the paid period ends. Deleting data on non-payment destroys trust; downgrade is the sane default.",
        "code": "type Subscription = {\n  shopId: string;\n  plan: Plan;\n  status: 'trialing' | 'active' | 'past_due' | 'canceled';\n  currentPeriodEnd: Date;\n  providerCustomerId: string;\n  providerSubscriptionId: string;\n};",
        "output": "One row per shop describing plan, status and period end, driven by provider events.",
        "checkpoint": "Predict: an owner cancels on day 3 of a paid month. What should access look like until day 30?"
      },
      {
        "heading": "Provider differences you must state honestly",
        "explanation": "Providers are not interchangeable. Local Nigerian providers support transfers and local cards well but handle recurring billing and tax differently from global ones. A merchant of record such as Paddle becomes the legal seller, handling VAT worldwide for a higher fee. Fees, payouts and eligibility change; verify current terms before promising prices, and never quote revenue you have not earned.",
        "code": "// Ask: Nigerian payouts? Who handles tax?\n// Recurring retries built in? Fees and payout timing?",
        "output": "Four questions that separate providers more honestly than any feature grid.",
        "checkpoint": "Checkpoint: which provider model removes global tax handling from your plate, and what does it cost you?"
      }
    ],
    "workedExamples": [
      {
        "title": "Price a plan from costs, not vibes",
        "prompt": "Pro costs you hosting, provider fees per transaction, support time and email sending per shop. Sketch a price that survives.",
        "reasoning": [
          "Estimate monthly cost per active shop, including payment fees as a percentage.",
          "Add margin for support and failed payments.",
          "Compare with the pain cost from lesson 1; price below the pain, above your costs."
        ],
        "solution": "If a shop costs roughly NGN 2,000 a month all-in and forgotten credit costs owners far more, a Pro price in the NGN 8,000 to 15,000 range can be tested with pilot customers. It is a hypothesis to validate, not a promise of income.",
        "result": "A testable price grounded in costs and customer pain, with no invented revenue.",
        "whyItWorks": "Sustainable pricing covers costs first, then earns the right to grow."
      },
      {
        "title": "Spot the mistake: trusting the success page",
        "prompt": "A student upgrades the plan when the browser returns to /billing/success. Show two ways this fails.",
        "reasoning": [
          "Anyone can visit that URL directly without paying.",
          "A payer who closes the tab never gets upgraded despite real payment.",
          "Entitlement must follow verified provider events, lesson 9."
        ],
        "solution": "The success page only displays status. The verified webhook updates the subscription, and a reconciliation check can repair missed events.",
        "result": "Payers get Pro even if the tab closed; non-payers get nothing by URL guessing.",
        "whyItWorks": "Money truth travels server to server, never through the customer's browser."
      },
      {
        "title": "Handle a downgrade with too much data",
        "prompt": "A Pro shop with 2,000 products downgrades to Free with a 100 product limit. What happens to the data?",
        "reasoning": [
          "Deleting 1,900 products destroys the customer's business records.",
          "Block new additions, keep existing data readable and exportable.",
          "State the behaviour in pricing terms before anyone pays."
        ],
        "solution": "Downgrade freezes growth beyond limits, preserves and exports data, and restores full use on re-upgrade.",
        "result": "The customer keeps their records and their trust in you.",
        "whyItWorks": "Limits govern creation, not confiscation."
      }
    ],
    "guided": [
      {
        "prompt": "Write the entitlement helper: given a shop, return its effective plan considering status and period end, and use it in one limit check.",
        "hints": [
          "past_due inside grace still counts as the paid plan.",
          "Canceled but before period end still counts.",
          "After period end without renewal, effective plan is free."
        ],
        "solution": "effectivePlan reads the subscription row: trialing or active returns the plan; past_due returns the plan until grace ends; canceled returns the plan until currentPeriodEnd; otherwise free. Limit checks call this helper, never the raw plan field.",
        "explanation": "One function encodes the lifecycle, so every limit behaves identically."
      }
    ],
    "misconceptions": [
      "You do not need to build card handling; you must not. Providers exist precisely for that risk.",
      "A free plan is a cost centre with abuse potential; its limits protect your infrastructure, not just your revenue.",
      "Quoting provider fees or eligibility from memory is how launches break; verify current terms."
    ],
    "transfer": "Compare two providers you could actually use from Nigeria. Answer the four provider questions for each from their official pages, and state which you would pick for ShopDesk and why.",
    "recap": [
      "Plans promise; server-side entitlement checks enforce, at the moment of use.",
      "Checkout amounts and metadata are set server-side; the provider collects payment.",
      "Subscription states include past_due with grace, and cancellation to period end.",
      "Providers differ on eligibility, tax, fees and recurring features; verify before choosing."
    ],
    "practice": [
      {
        "prompt": "Why are amounts sent in kobo as integers?",
        "solution": "Minor-unit integers are exact and match provider APIs; decimal naira invites rounding disputes."
      },
      {
        "prompt": "What should the post-payment success page actually say and do?",
        "solution": "Say payment is being confirmed, poll or refresh subscription status from your database, and never grant entitlement itself."
      },
      {
        "prompt": "Design the past_due experience in three steps.",
        "solution": "Notify the owner with a fix-payment link, keep service during a stated grace period with retries, then downgrade to Free preserving data."
      },
      {
        "prompt": "What is a merchant of record, and why might a Nigerian founder choose one?",
        "solution": "The provider becomes the legal seller, handling global tax and compliance for a higher fee, simplifying selling abroad."
      },
      {
        "prompt": "Why attach shopId as checkout metadata?",
        "solution": "So the returning webhook can be matched to the right tenant reliably, instead of guessing from email addresses."
      },
      {
        "prompt": "A user demands a refund after using Pro for a month. What should already exist?",
        "solution": "A written refund policy in your terms, provider refund tooling, and an entitlement change that follows the refund event."
      }
    ]
  },
  "saas-9": {
    "prerequisites": [
      "You designed subscription states in lesson 8.",
      "You can write a route handler that reads a request body."
    ],
    "sections": [
      {
        "heading": "Verify the signature before believing anything",
        "explanation": "Anyone can POST to your webhook URL claiming a payment succeeded. Providers therefore sign each message with a secret only you and they know. The exact scheme differs: Stripe uses its signing library with a timestamped header, Paystack sends an HMAC SHA-512 of the raw body in a header, Paddle signs with its own header format. The constant across providers: verify over the raw body, compare in constant time where you compare manually, and reject failures before touching the database.",
        "code": "// Paystack-style; schemes differ per provider:\nconst expected = createHmac('sha512', webhookSecret).update(rawBody).digest('hex');\nconst given = req.headers.get('x-paystack-signature') ?? '';\nconst ok = given.length === expected.length && timingSafeEqual(Buffer.from(given), Buffer.from(expected));\nif (!ok) return new Response('bad signature', { status: 401 });",
        "output": "Forged messages are rejected; only the provider, holding the secret, can produce valid ones.",
        "checkpoint": "Predict: why does parsing JSON first and re-stringifying it break signature checks?"
      },
      {
        "heading": "Record the event id; duplicates become no-ops",
        "explanation": "Every event carries a unique id. Insert it into a processed_events table with a unique constraint before applying changes. If the insert conflicts, you have seen this event: return 200 and stop. This turns at-least-once delivery, which is what providers guarantee, into effectively-once processing. Keep the raw payload too; when a dispute arises months later, the original event is your evidence of what the provider told you and when.",
        "code": "create table processed_events (\n  provider text not null,\n  event_id text not null,\n  payload jsonb not null,\n  received_at timestamptz default now(),\n  primary key (provider, event_id)\n);",
        "output": "The primary key makes duplicate processing structurally impossible, not just unlikely.",
        "checkpoint": "Checkpoint: the provider retries because your server was briefly down. Walk through what your endpoint does on the second delivery."
      },
      {
        "heading": "Apply state changes defensively",
        "explanation": "Events can arrive out of order: a cancellation might land before a delayed renewal success. Guard transitions with the data itself: only move to active if the period end in the event is newer than what you stored, and never let an old event downgrade a newer state. Match events to tenants by the metadata and provider ids you stored at checkout, not by email. Unknown event types are recorded and acknowledged, not errored, so the provider stops retrying them.",
        "code": "async function applySubscriptionEvent(event) {\n  const sub = await findByProviderId(event.subscriptionId);\n  if (!sub) return; // recorded already; reconciliation will investigate\n  if (event.currentPeriodEnd <= sub.currentPeriodEnd && event.type !== 'canceled') return;\n  await updateSubscription(sub.shopId, event.status, event.currentPeriodEnd);\n}",
        "output": "Stale events cannot rewind a subscription; unknown events do not cause retry storms.",
        "checkpoint": "Predict: a renewal success arrives after cancellation with an older period end. What should the shop's status be?"
      },
      {
        "heading": "Reconciliation: trust, then verify on a schedule",
        "explanation": "Webhooks can be missed during outages, misconfiguration or provider incidents. A daily reconciliation job lists subscriptions from the provider and compares them with your database, repairing drift and alerting you to mismatches. The same job catches the opposite error, shops you think are Pro whom the provider says canceled. Treat webhooks as the fast path and reconciliation as the truth-check; billing systems that rely on only one eventually lie to someone.",
        "code": "// Nightly: compare provider subscriptions with our rows,\n// repair drift, log repairs, alert on many repairs.",
        "output": "Drift is found and fixed within a day, with a paper trail.",
        "checkpoint": "Checkpoint: name two causes of a missed webhook that reconciliation would catch."
      }
    ],
    "workedExamples": [
      {
        "title": "Trace a renewal, twice delivered",
        "prompt": "A renewal succeeds; the provider sends the event, your server processes it but the 200 response is lost, so it sends again. Trace both deliveries.",
        "reasoning": [
          "First delivery: signature ok, event id inserted, subscription extended, response lost.",
          "Provider retries with the same event id.",
          "Second delivery: insert conflicts, you return 200 without extending again."
        ],
        "solution": "The shop gets exactly one extra month, and the provider stops retrying after the second acknowledgement.",
        "result": "One renewal, one extension, despite two deliveries.",
        "whyItWorks": "The unique event id converts duplicate delivery into a harmless no-op."
      },
      {
        "title": "Spot the mistake: granting Pro from an unverified body",
        "prompt": "A student reads plan and shopId from the webhook JSON and upgrades immediately, no signature check. Attack it and fix it.",
        "reasoning": [
          "Anyone who finds the URL POSTs a fake success for their own shop.",
          "Without verification the endpoint is a free-upgrade button.",
          "Verify signature over raw body first; reject failures untouched."
        ],
        "solution": "Add provider-correct signature verification before any parsing or database work, and test with a forged payload expecting 401.",
        "result": "Forged upgrades are refused; genuine events flow unchanged.",
        "whyItWorks": "An unverified webhook endpoint trusts the entire internet."
      },
      {
        "title": "Design for the provider being down",
        "prompt": "Checkouts work but webhooks stop for six hours during a provider incident. What do customers experience, and what saves you?",
        "reasoning": [
          "Payers see 'confirming' longer than usual; support needs a script and a status note.",
          "When webhooks resume, queued events process idempotently.",
          "Reconciliation repairs anyone still mismatched."
        ],
        "solution": "Show honest confirming states, avoid granting or denying on guesswork, process the backlog idempotently, then reconcile and proactively fix affected shops.",
        "result": "A provider incident becomes a delay, not lost money or free upgrades.",
        "whyItWorks": "Systems designed for duplicate and delayed events absorb incidents calmly."
      }
    ],
    "guided": [
      {
        "prompt": "Write the webhook route outline in order: raw body, signature, event record, dispatch by type, response. Note status codes for each failure.",
        "hints": [
          "Bad signature: 401, no database writes.",
          "Duplicate event: 200, no reprocessing.",
          "Unknown type: record, 200. Handler error after recording: 500 so the provider retries, with idempotency making retry safe."
        ],
        "solution": "Read raw body; verify signature or 401; insert processed_events or return 200 on conflict; dispatch to a handler per event type applying guarded transitions; return 200. Heavy follow-ups such as email go to a job queue.",
        "explanation": "Every failure mode has a deliberate status code and a safe retry story."
      }
    ],
    "misconceptions": [
      "Webhooks are at-least-once, possibly out of order; designing for exactly-once in-order delivery is designing for a fantasy.",
      "Returning 200 before recording the event loses it forever if processing then crashes.",
      "Testing webhooks only with the provider's happy-path simulator misses forgery, duplicates and reordering, which are the cases that cost money."
    ],
    "transfer": "Pick a provider you might use and read its webhook documentation. Note its signature scheme, retry schedule and event types, and how each differs from the pattern in this lesson.",
    "recap": [
      "Verify signatures over the raw body with the provider's exact scheme.",
      "Unique event ids make duplicate deliveries harmless no-ops.",
      "Guard state transitions against out-of-order events; match tenants by stored ids.",
      "Reconcile against the provider on a schedule; webhooks are the fast path, not the only path."
    ],
    "practice": [
      {
        "prompt": "Why record the event before applying its changes?",
        "solution": "If processing crashes after recording, the retry is recognised and can resume safely; recording first anchors idempotency."
      },
      {
        "prompt": "What status code for a duplicate event, and why?",
        "solution": "200, so the provider stops retrying an event you have already handled."
      },
      {
        "prompt": "How do you test signature verification?",
        "solution": "Send a forged payload with a wrong or missing signature and require 401 with no state change; send a correctly signed test event and require processing."
      },
      {
        "prompt": "An event references a subscription you do not know. Response and follow-up?",
        "solution": "Record and acknowledge it, then investigate through reconciliation; erroring causes pointless retries."
      },
      {
        "prompt": "Why keep raw event payloads?",
        "solution": "They are evidence for disputes and debugging, showing exactly what the provider sent and when."
      },
      {
        "prompt": "What makes processing idempotent beyond the event table?",
        "solution": "Guarded transitions: applying the same status and period end twice yields the same state, with no double extension or double charge."
      }
    ]
  },
  "saas-10": {
    "prerequisites": [
      "You know background jobs from lesson 2 and webhooks from lesson 9.",
      "You control a domain and can add DNS records, or can describe asking whoever does."
    ],
    "sections": [
      {
        "heading": "Authenticate your domain or land in spam",
        "explanation": "Receiving servers check three DNS records. SPF lists which servers may send for your domain. DKIM adds a cryptographic signature your provider applies to each message, verified against a public key in DNS. DMARC tells receivers what to do when checks fail and where to send reports. Set all three up before sending real mail, send from a subdomain such as mail.yourdomain for product email, and keep your main domain's reputation separate from bulk sending.",
        "code": "// DNS records your provider gives you (values differ per provider):\n// SPF:   TXT  mail  \"v=spf1 include:<provider> -all\"\n// DKIM:  TXT  <selector>._domainkey.mail  \"v=DKIM1; k=rsa; p=<public key>\"\n// DMARC: TXT  _dmarc  \"v=DMARC1; p=none; rua=mailto:dmarc@yourdomain\"",
        "output": "Receivers can verify your mail; start DMARC at p=none to observe, then tighten.",
        "checkpoint": "Predict: what happens to reset emails if DKIM is missing and a spoofer sends fake mail as you?"
      },
      {
        "heading": "Templates, data and the lines you must not cross",
        "explanation": "Each email is a template plus data: subject, plain text and HTML versions, and the values filled in. Escape user-supplied values so a shop name cannot inject markup. Keep secrets out: reset links are single-use and short-lived, and you never email passwords, full card numbers or session tokens. Include who sent it, why, and how to get help; a receipt without the shop name and amount is useless in a dispute. Test rendering on a cheap Android phone, not only your laptop.",
        "code": "const email = {\n  to: owner.email,\n  subject: 'Your ShopDesk Pro renewal needs attention',\n  template: 'renewal_failed',\n  data: { shopName, amountNgn: '15,000', fixUrl }, // fixUrl is a signed, expiring link\n};",
        "output": "A clear subject, escaped data, and a link that expires instead of living forever.",
        "checkpoint": "Checkpoint: why send both plain text and HTML versions of every email?"
      },
      {
        "heading": "Queues, retries and honest failure",
        "explanation": "Enqueue email in the same transaction mindset as other work: the request records intent, a worker sends, retries with backoff on temporary failures, and gives up gracefully after a limit while logging the failure. A reset email that silently never sends locks a customer out; surface delivery status where support can see it. Provider webhooks report bounces and spam complaints back to you, exactly like payment webhooks, and you process them idempotently.",
        "code": "// Worker behaviour\n// attempt send -> success: record provider message id\n// temporary failure: retry after 1m, 5m, 30m with jitter\n// permanent failure (bad address): stop, mark address undeliverable, alert support view",
        "output": "Temporary problems heal themselves; permanent ones become visible, not silent.",
        "checkpoint": "Predict: why add jitter, random variation, to retry delays?"
      },
      {
        "heading": "Bounces, complaints and list hygiene",
        "explanation": "A hard bounce means the address does not exist; stop sending there. A spam complaint means a human marked you as junk; stop marketing to them immediately and investigate why. Repeatedly mailing dead addresses teaches receivers you are careless, and your important mail starts landing in spam for everyone. Keep transactional and marketing streams separate, honour unsubscribes instantly, and never buy address lists, which is both unethical and deliverability suicide.",
        "code": "// On provider webhook events:\n// bounce (hard) -> mark email undeliverable, suppress future sends\n// complaint -> suppress marketing at once, keep only essential transactional\n// unsubscribe -> suppress marketing, confirm on screen, no dark patterns",
        "output": "Your sending reputation is protected by respecting every negative signal quickly.",
        "checkpoint": "Checkpoint: a user unsubscribes from marketing. Which emails must they still receive?"
      }
    ],
    "workedExamples": [
      {
        "title": "Design the renewal-failed email flow",
        "prompt": "A Pro renewal fails at 2 a.m. Design what is sent, when, and what happens on repeated failure.",
        "reasoning": [
          "Webhook marks past_due and enqueues the first email immediately.",
          "Reminders follow during grace, each with a fix-payment link.",
          "Final notice before downgrade states the date and that data is preserved."
        ],
        "solution": "Immediate notice, two spaced reminders, final downgrade notice; all queued, templated, with support contact and no card details. Delivery failures appear in the admin view.",
        "result": "The owner has every fair chance to fix payment before losing Pro.",
        "whyItWorks": "Billing email is part of the product's fairness, not an afterthought."
      },
      {
        "title": "Spot the mistake: sending from the request",
        "prompt": "A student sends the invitation email inline in the server action and the page hangs whenever the provider is slow. Fix the shape.",
        "reasoning": [
          "The request waits on an outside service, so provider slowness becomes your slowness.",
          "If sending throws, the invitation may exist without the email, or vice versa.",
          "Queue the intent, return promptly, let the worker retry."
        ],
        "solution": "Create the invitation and enqueue the email job, respond immediately, and let the worker deliver with retries and logging.",
        "result": "Pages stay fast and invitations survive provider hiccups.",
        "whyItWorks": "Requests should record intent; workers should chase outside services."
      },
      {
        "title": "Write a subject line that earns the open",
        "prompt": "Improve 'Notification' as the subject for a staff invitation.",
        "reasoning": [
          "Say who invited them and to what.",
          "Say what action is needed.",
          "Avoid spam-trigger shouting and fake urgency."
        ],
        "solution": "'Ada invited you to join Ada Provision Store on ShopDesk' tells the recipient everything before opening.",
        "result": "The invitee recognises the sender and acts instead of deleting.",
        "whyItWorks": "Specific subjects are a deliverability and trust feature."
      }
    ],
    "guided": [
      {
        "prompt": "Define your email catalogue: template name, trigger, transactional or marketing, and the data each needs. Cover reset, invitation, receipt, renewal failure and weekly summary.",
        "hints": [
          "Weekly summary is arguably marketing-adjacent; give it an opt-out.",
          "Receipts need amount, date, plan and shop for disputes.",
          "Reset and invitation links expire and are single-use."
        ],
        "solution": "password_reset (transactional, expiring link), staff_invitation (transactional, role and shop), payment_receipt (transactional, amount and period), renewal_failed (transactional, fix link and grace date), weekly_summary (opt-out included, sales totals).",
        "explanation": "A catalogue prevents ad-hoc emails with missing data and wrong consent rules."
      }
    ],
    "misconceptions": [
      "Sending from a fresh domain without authentication is how reset emails vanish into spam.",
      "Email is not instant or guaranteed; design flows that tolerate delay and show status.",
      "A bought mailing list will destroy your domain reputation faster than any competitor."
    ],
    "transfer": "Check the authentication of mail from a service you use: view a message's headers or the provider's verification tools, and note which of SPF, DKIM and DMARC pass.",
    "recap": [
      "Authenticate the sending domain with SPF, DKIM and DMARC before real sending.",
      "Queue email with retries; never block requests on a provider.",
      "Process bounce and complaint webhooks; suppress bad addresses fast.",
      "Transactional and marketing mail follow different consent rules; respect both."
    ],
    "practice": [
      {
        "prompt": "Why send product mail from a subdomain?",
        "solution": "It isolates reputation: problems with bulk or product mail do not poison your main domain's everyday email."
      },
      {
        "prompt": "What belongs in a payment receipt email?",
        "solution": "Shop name, plan, amount, date, period covered, and how to get help or a refund; never full card details."
      },
      {
        "prompt": "A hard bounce arrives for an owner's address. Your next three actions?",
        "solution": "Suppress future sends to it, flag the account for support, and prompt the owner in-app to correct the address."
      },
      {
        "prompt": "Why must reset links be single-use and short-lived?",
        "solution": "Email can be forwarded or leaked; a link that dies quickly and after one use limits takeover risk."
      },
      {
        "prompt": "How do you know your email is landing in spam?",
        "solution": "Provider dashboards, DMARC reports, bounce and complaint rates, and test sends to seed accounts across major mailbox providers."
      }
    ]
  },
  "saas-11": {
    "prerequisites": [
      "You understand tenant scoping and permission checks.",
      "You know browsers can lie about anything they send."
    ],
    "sections": [
      {
        "heading": "The upload path, checked at every step",
        "explanation": "The browser requests permission to upload; your server checks session, membership, permission, declared size and type, then issues a short-lived signed upload URL for one specific key, or accepts the file through your server for small files. After upload, the server verifies the stored object: real size, sniffed content type from magic bytes, and for images, dimensions. Only then does the database row point at it. Files that fail checks are deleted, not left orphaned in the bucket.",
        "code": "// Server issues an upload target after checks:\nconst key = `shops/${ctx.shopId}/products/${randomUUID()}.jpg`;\nconst uploadUrl = await storage.signedPutUrl(key, { expiresInSeconds: 300, maxBytes: 5_000_000 });\n// After upload: verify size and sniffed type before saving the product row.",
        "output": "One tenant-scoped key, five minutes to use it, verified before it becomes visible.",
        "checkpoint": "Predict: why generate the key server-side instead of using the user's filename?"
      },
      {
        "heading": "Type validation by content, not by claim",
        "explanation": "The browser's declared content type and the filename extension are both attacker-controlled. Sniff the file's magic bytes, the signature at the start of real formats, and allow only the types you truly accept, such as JPEG, PNG and WebP for photos and PDF for receipts. Re-encode images where practical, which strips embedded nastiness and normalises size for phones on expensive data. Reject everything else with a clear message, including renamed executables and scripts.",
        "code": "const ALLOWED = new Set(['image/jpeg', 'image/png', 'image/webp']);\nconst sniffed = sniffType(bytes); // from magic bytes, not headers\nif (!ALLOWED.has(sniffed)) throw new Error('Please upload a JPEG, PNG or WebP photo');\nif (bytes.length > 5_000_000) throw new Error('Photo must be under 5 MB');",
        "output": "Only real images under the limit survive; renamed files are refused.",
        "checkpoint": "Checkpoint: a valid JPEG contains embedded location metadata. What should you do before serving it?"
      },
      {
        "heading": "Private by default, signed for access",
        "explanation": "Buckets start private. To show a product photo to the shop's staff, your server checks permission, then issues a signed download URL valid for minutes. Public marketing images can be public deliberately, in a separate prefix or bucket, but tenant files never are. Set content disposition so downloads of receipts save as files rather than rendering as pages, and serve user content from a separate domain where possible, so a crafted file cannot act as your site.",
        "code": "// After permission check:\nconst url = await storage.signedGetUrl(product.photoKey, { expiresInSeconds: 600 });\n// Receipts: contentDisposition: 'attachment; filename=\"receipt.pdf\"'",
        "output": "Staff see the photo for ten minutes via the link; the file itself stays private.",
        "checkpoint": "Predict: a signed URL is pasted into a WhatsApp group. What limits the damage?"
      },
      {
        "heading": "Lifecycle: quotas, cleanup and deletion",
        "explanation": "Storage costs money and accumulates junk. Enforce per-plan quotas, delete replaced photos, and clean abandoned uploads that never got attached to a record. When a shop closes its account, define what happens to files: export window, then deletion, matching your privacy promises. Backups of storage matter as much as database backups; a restored database pointing at vanished photos is a broken product. Track total bytes per tenant so one shop's uploads cannot surprise your bill.",
        "code": "// Nightly cleanup job\n// - delete uploads older than 24h with no database reference\n// - report per-shop storage totals against plan quotas\n// - flag objects referenced by rows but missing in storage (restore problem)",
        "output": "Storage stays lean, quotas are enforceable, and missing files surface early.",
        "checkpoint": "Checkpoint: why must account deletion include storage objects, not just database rows?"
      }
    ],
    "workedExamples": [
      {
        "title": "Accept a product photo end to end",
        "prompt": "A staff member photographs a bag of rice. Trace checks from tap to visible product photo.",
        "reasoning": [
          "Server checks session, membership and product:write permission, issues signed upload URL for a tenant key.",
          "Phone uploads directly to storage, saving your server bandwidth.",
          "Server verifies size and sniffed type, strips metadata, saves the key on the product row."
        ],
        "solution": "The photo appears in the product list via short-lived signed URLs, scoped to that shop, with metadata removed.",
        "result": "A fast upload for the phone, a safe file for the system.",
        "whyItWorks": "Direct-to-storage uploads scale; server verification keeps them honest."
      },
      {
        "title": "Spot the mistake: the public bucket",
        "prompt": "A student makes the bucket public 'so images load faster' and names files by product id. Enumerate the exposure.",
        "reasoning": [
          "Anyone can fetch any shop's receipts and photos by guessing or enumerating ids.",
          "Private business documents become world-readable forever, including search indexing.",
          "Speed never required this; signed URLs and caching solve loading safely."
        ],
        "solution": "Make the bucket private, use random tenant-prefixed keys, and serve through permission-checked signed URLs.",
        "result": "Files load for authorised staff and nobody else.",
        "whyItWorks": "Public by default is a breach waiting for a curious stranger."
      },
      {
        "title": "Set limits a real shop can live with",
        "prompt": "Choose photo size and count limits for Free and Pro, justified by phone cameras and your costs.",
        "reasoning": [
          "Modern phone photos are several megabytes; accept up to 5 MB and re-encode smaller.",
          "Free limits protect costs; Pro raises them as a selling point.",
          "Clear errors tell users how to fix oversized uploads."
        ],
        "solution": "Free: 100 products with one photo each; Pro: 5,000 products, multiple photos; 5 MB per upload, re-encoded to web sizes. Limits are enforced server-side and shown before upload.",
        "result": "Limits users understand, costs you can predict.",
        "whyItWorks": "Quotas are product design, not just engineering defence."
      }
    ],
    "guided": [
      {
        "prompt": "Write the download authorisation flow for a receipt PDF: checks, signed URL parameters, and failure responses.",
        "hints": [
          "Session, membership and permission before any URL is issued.",
          "Receipt must belong to the current shop; otherwise not found.",
          "Short expiry, attachment disposition, audit log for exports."
        ],
        "solution": "requirePermission('report:read'), load receipt where shop_id matches or 404, issue signed GET for 5 minutes with attachment disposition, log the access. No permission means refusal; wrong shop means not found.",
        "explanation": "Receipts are reachable by their shop's authorised people, briefly, and on the record."
      }
    ],
    "misconceptions": [
      "The accept attribute on a file input is a hint for honest browsers, not a validation control.",
      "Storing files on your app server's disk loses them on redeploy and breaks with multiple instances.",
      "A signed URL is a bearer credential until it expires; keep lifetimes short and scope narrow."
    ],
    "transfer": "Inspect file handling in an app you use: are uploaded file links guessable, do they expire, and what types are accepted? Report what you would change.",
    "recap": [
      "Validate uploads by sniffed content and size on the server, never by name.",
      "Private buckets, random tenant-prefixed keys, short-lived signed URLs.",
      "Issue upload and download URLs only after session, membership and permission checks.",
      "Quotas, cleanup and deletion complete the file lifecycle."
    ],
    "practice": [
      {
        "prompt": "Why re-encode uploaded images?",
        "solution": "It strips embedded metadata such as location, neutralises crafted payloads, and produces predictable web-sized files."
      },
      {
        "prompt": "What is magic-byte sniffing?",
        "solution": "Identifying a file's real type from signature bytes at its start, instead of trusting its name or declared type."
      },
      {
        "prompt": "A staff member needs a receipt from another shop for a dispute. Correct behaviour?",
        "solution": "Refuse with not found; cross-tenant access is never granted through the app, whatever the reason given."
      },
      {
        "prompt": "Why separate domains for user content?",
        "solution": "So a crafted file cannot run in your site's origin or steal its cookies if rendered as a page."
      },
      {
        "prompt": "How do you prevent orphaned uploads filling storage?",
        "solution": "Track unattached uploads and delete them after a grace period with a cleanup job, reporting totals per tenant."
      }
    ]
  },
  "saas-12": {
    "prerequisites": [
      "You understand roles, permissions and audit logs from lesson 7.",
      "You know tenant isolation and why admin crosses it deliberately."
    ],
    "sections": [
      {
        "heading": "Who gets in, and how strongly",
        "explanation": "Admin is a separate authorisation realm: an allowlist of named individuals, strong passwords plus two-factor authentication, and roles within admin itself, so support staff can view and help while only founders change billing or suspend tenants. Sessions are shorter than customer sessions. Every admin login and action is logged. A hidden URL is not a control; assume attackers find it and make the door itself strong.",
        "code": "// Admin gate, checked server-side on every admin route and action:\nconst admin = await requireAdmin(); // allowlisted user + 2FA-verified session\nif (!admin.can('billing:adjust')) throw new Error('Not permitted');",
        "output": "Named people, verified strongly, with scoped powers and a paper trail.",
        "checkpoint": "Predict: why is one shared admin password worse than individual accounts, even for a two-person team?"
      },
      {
        "heading": "Support views: minimum necessary, masked by default",
        "explanation": "A shop page in admin shows plan, status, period end, seat and product counts, recent billing events, email delivery status and recent errors: enough to answer most tickets without opening the shop's actual sales records. Emails and phone numbers are partially masked until a deliberate reveal click, which is itself logged. Password hashes, tokens and full payment details never appear, because support never needs them and showing them only creates risk.",
        "code": "// Shop admin summary shape\ntype AdminShopView = {\n  shopName: string; plan: Plan; status: string; periodEnd: string;\n  members: number; products: number; storageBytes: number;\n  ownerEmailMasked: string; // a***@example.com until revealed (logged)\n  recentBillingEvents: string[];\n};",
        "output": "Enough to help, little enough to protect, with reveals on the record.",
        "checkpoint": "Checkpoint: a customer asks why Pro did not activate. Which admin fields answer it without viewing their sales?"
      },
      {
        "heading": "Actions with guardrails: confirm, reason, reverse",
        "explanation": "State-changing admin actions require a typed reason, show exactly what will change, and prefer reversible operations: extend grace, resend invitation, force password reset, suspend with a path back. Hard deletion of a tenant is rare, delayed and double-confirmed, because admin mistakes are as real as user mistakes. Every action writes an audit record with admin, tenant, action, reason and before-and-after values, reviewable later by someone other than the actor.",
        "code": "async function extendGrace(admin, shopId, days, reason) {\n  if (!reason.trim()) throw new Error('A reason is required');\n  const before = await getSubscription(shopId);\n  await applyGrace(shopId, days);\n  await adminAudit(admin.id, 'grace.extended', { shopId, days, reason, before });\n}",
        "output": "Helpful actions are easy, careless ones are hard, and all are attributable.",
        "checkpoint": "Predict: why record before-and-after values, not just the action name?"
      },
      {
        "heading": "Abuse, suspension and the metrics that matter",
        "explanation": "Admin is also where you fight abuse: spam signups, storage hoarding, payment fraud patterns. Suspension stops a tenant's access while preserving data for investigation and appeal, with the reason recorded and the customer notified through a channel that still works. The admin home shows operational truth: signups, active shops, failed payments, email bounces, error rates and storage totals, so problems surface before customers report them.",
        "code": "// Admin home signals, refreshed from real data:\n// signups today, active shops, past_due count, webhook failures,\n// email bounce rate, error rate, top storage tenants, queue depth",
        "output": "A morning glance tells you whether the business is healthy or quietly breaking.",
        "checkpoint": "Checkpoint: which three signals would you check first after a deployment?"
      }
    ],
    "workedExamples": [
      {
        "title": "Resolve a billing ticket with admin tools",
        "prompt": "An owner paid but Pro never activated. Walk the admin investigation without touching the database directly.",
        "reasoning": [
          "Find the shop, check subscription status and recent billing events.",
          "Check processed webhook events for the payment; look for a missed or failed event.",
          "Trigger reconciliation for that shop, or extend grace with a reason while investigating."
        ],
        "solution": "The admin view shows the payment event arrived but processing failed; reprocessing through the idempotent path activates Pro, and the audit log records who fixed it and why.",
        "result": "The customer is unblocked through tools, not hand-edited rows.",
        "whyItWorks": "Good admin tooling turns incidents into procedures."
      },
      {
        "title": "Spot the mistake: the helpful superuser",
        "prompt": "A founder adds a button that logs them in as any shop owner, no log, 'for debugging'. Name the risks and the safer alternative.",
        "reasoning": [
          "Actions taken look like the customer's, destroying accountability in disputes.",
          "A compromised founder account becomes every customer's account.",
          "Customers never consented to silent access to their business data."
        ],
        "solution": "Remove silent impersonation. Prefer read-only support views; if impersonation is ever essential, require recorded consent or policy basis, time-box it, banner it visibly, and audit every action.",
        "result": "Debugging continues through safe views; trust survives scrutiny.",
        "whyItWorks": "Power without trace is indistinguishable from abuse."
      },
      {
        "title": "Design the suspension flow",
        "prompt": "A tenant is sending spam invitations. Design suspension that stops harm and allows appeal.",
        "reasoning": [
          "Suspend sending and logins for the tenant, preserve data.",
          "Record reason and evidence in the audit log; notify the owner by email.",
          "Provide an appeal path and a reinstatement action with its own audit entry."
        ],
        "solution": "Abuse stops immediately, the owner knows why and how to appeal, and reinstatement is one deliberate, logged action.",
        "result": "Other tenants and your sending reputation are protected without destroying evidence.",
        "whyItWorks": "Enforcement with due process protects the platform and its legitimacy."
      }
    ],
    "guided": [
      {
        "prompt": "Specify your admin shop page: fields shown, actions available, which need reasons and confirmations, and what is never shown.",
        "hints": [
          "Group fields: identity, plan and billing, usage, health signals.",
          "Actions split into read-only, reversible, and destructive.",
          "Never shown: passwords, hashes, tokens, full payment details."
        ],
        "solution": "Fields: shop name, owner masked email, plan, status, period end, members, products, storage, recent billing and email events. Actions: resend invitation, extend grace with reason, force reset, suspend with reason and confirmation. Never: credentials, tokens, card data, or unmasked contacts without a logged reveal.",
        "explanation": "A written spec keeps admin power deliberate as the team grows."
      }
    ],
    "misconceptions": [
      "Admin convenience features are attacker features if the account falls; scope and log everything.",
      "Direct database edits to fix tickets bypass audit, validation and idempotency; build the tool instead.",
      "Support access to customer data is a privacy commitment, not just an engineering choice."
    ],
    "transfer": "Imagine you run support for ShopDesk alone. Write the five admin tools you would build first, ordered by tickets they resolve, and the guardrail on each.",
    "recap": [
      "Admin is separately authorised, strongly authenticated and role-scoped.",
      "Support views show the minimum, masked, with reveals logged.",
      "Actions require reasons, prefer reversibility, and audit before-and-after.",
      "Suspension stops abuse while preserving data and an appeal path."
    ],
    "practice": [
      {
        "prompt": "Why log admin data reveals, not only changes?",
        "solution": "Viewing customer data is itself sensitive access; the log deters snooping and answers privacy questions later."
      },
      {
        "prompt": "What makes an admin action reversible, and why prefer it?",
        "solution": "It can be undone cleanly, such as extending grace or suspending; mistakes and appeals then cost little."
      },
      {
        "prompt": "When is hard-deleting a tenant appropriate?",
        "solution": "Rarely: after retention and legal checks, export windows, and double confirmation, with the decision audited."
      },
      {
        "prompt": "Why shorter admin sessions than customer sessions?",
        "solution": "The blast radius of a stolen admin session is every tenant, so exposure time must be smaller."
      },
      {
        "prompt": "Name three admin home signals that warn before customers complain.",
        "solution": "Webhook failures, rising past_due count, email bounce rate, error rate and queue depth are all early warnings."
      }
    ]
  },
  "saas-13": {
    "prerequisites": [
      "You know your core value moment from lesson 1 validation.",
      "You can insert rows and run aggregate queries in SQL."
    ],
    "sections": [
      {
        "heading": "Events worth recording, and only those",
        "explanation": "Record events that answer a decision: shop_created, member_invited, product_added, sale_recorded, report_viewed, upgrade_started, subscription_active. Each carries shop id, actor role, timestamp and small non-personal properties such as item count. Server-side recording is more trustworthy than browser beacons, which ad blockers and closed tabs eat. An events table you own is enough to start; third-party analytics can come later, with privacy review, not by default.",
        "code": "create table product_events (\n  id bigint generated always as identity primary key,\n  shop_id uuid not null,\n  name text not null,\n  properties jsonb not null default '{}',\n  created_at timestamptz default now()\n);\ncreate index product_events_shop_name_idx on product_events (shop_id, name, created_at);",
        "output": "One lean table answering activation, funnel and retention questions.",
        "checkpoint": "Predict: why record sale_recorded on the server rather than trusting the browser to report it?"
      },
      {
        "heading": "Funnels: find where shops fall off",
        "explanation": "A funnel counts shops reaching each step: signed up, added a product, recorded a sale, invited staff, upgraded. The biggest drop is your next product problem, and it is usually onboarding friction, not missing features. If most shops add products but few record sales, your sale flow or its explanation is failing. Fix the largest leak first, measure again, and resist redesigning everything at once, which teaches you nothing about what worked.",
        "code": "-- Shops reaching each step this month\nselect name, count(distinct shop_id) as shops\nfrom product_events\nwhere created_at >= date_trunc('month', now())\n  and name in ('shop_created','product_added','sale_recorded','subscription_active')\ngroup by name;",
        "output": "Distinct shops per step, so one busy shop cannot inflate the funnel.",
        "checkpoint": "Checkpoint: 100 signups, 80 add products, 25 record sales. Where do you dig first, and what do you ask those shops?"
      },
      {
        "heading": "Retention cohorts: the honest scoreboard",
        "explanation": "Group shops by signup week, a cohort, and ask what share recorded sales in each following week. Healthy products flatten out: a core of shops keeps returning. A curve falling to zero means value is not landing, whatever signups do. Compare cohorts after changes; if this month's shops retain better than last month's, your onboarding fix worked. Small numbers swing wildly, so read trends over weeks and talk to the humans behind them.",
        "code": "-- Weekly active shops by signup cohort (shape of the query)\n-- cohort_week = week of shop_created; active_week = week of sale_recorded\n-- retention = active shops in week N / shops in cohort",
        "output": "Each cohort's survival curve, comparable across product changes.",
        "checkpoint": "Predict: signups double but week-four retention halves. Is the business healthier? Argue with numbers."
      },
      {
        "heading": "Privacy and honesty in measurement",
        "explanation": "Tell users what you measure in your privacy policy, collect the minimum, and never put customer names, phone numbers or free text into analytics. Revenue truth comes from your billing database and provider, not analytics events. Report numbers honestly to yourself and others: active shops means shops that did the core action recently, defined in writing, not accounts that exist. Inflated metrics feel good and steer you wrong, which is the most expensive combination.",
        "code": "// Definitions written down, used everywhere:\n// Active shop: recorded at least one sale in the last 7 days.\n// Activated: first sale within 7 days of signup.\n// Paying shop: subscription status active or trialing in billing tables.",
        "output": "Three definitions nobody can quietly stretch when reporting.",
        "checkpoint": "Checkpoint: why must paying shops come from billing tables, not from an upgrade_clicked event?"
      }
    ],
    "workedExamples": [
      {
        "title": "Diagnose a leaky funnel",
        "prompt": "200 signups, 150 add products, 40 record a sale, 6 upgrade. Where is the problem and what do you do?",
        "reasoning": [
          "The sale step loses most shops; that is the leak to investigate.",
          "Talk to shops that added products but never sold; watch one try.",
          "Fix that friction before building upgrade features for the 6."
        ],
        "solution": "Interview and observe stalled shops, simplify first-sale flow, perhaps with sample data and guided setup, then re-measure the same funnel.",
        "result": "Effort goes to the step where value is being lost.",
        "whyItWorks": "Funnels prioritise work by where users actually fall, not by opinion."
      },
      {
        "title": "Spot the mistake: measuring everything about everyone",
        "prompt": "A student logs every click with user names, customer phone numbers and sale amounts to a third-party tool. Name the problems.",
        "reasoning": [
          "Personal data spreads to a vendor without need or consent clarity.",
          "Volume without questions produces noise, not insight.",
          "Amounts and identities in analytics create breach impact."
        ],
        "solution": "Cut to decision-linked events, tenant-level properties, no personal details, and a privacy note explaining measurement.",
        "result": "Leaner data, clearer answers, smaller risk.",
        "whyItWorks": "Measure to decide, not to hoard."
      },
      {
        "title": "Read a cohort table plainly",
        "prompt": "January cohort: 50 shops, 30 active week one, 18 week four. February: 50 shops, 38 week one, 26 week four, after an onboarding change. Interpret.",
        "reasoning": [
          "Week-four retention rose from 36 to 52 percent.",
          "The change likely helped, though small numbers counsel caution.",
          "Keep the change, watch March, and interview retained shops."
        ],
        "solution": "Retention improved meaningfully after the change; continue and confirm with the next cohort before claiming victory.",
        "result": "A grounded claim with its uncertainty stated.",
        "whyItWorks": "Cohorts compare like with like across time."
      }
    ],
    "guided": [
      {
        "prompt": "Write your metric definitions and the queries or event logic for activation rate and week-four retention.",
        "hints": [
          "Definitions first, in words a new teammate cannot misread.",
          "Activation needs first sale time minus signup time per shop.",
          "Retention needs cohorts and distinct active shops per week."
        ],
        "solution": "Activation rate: shops with first sale_recorded within 7 days of shop_created, divided by shops created in the period. Week-four retention: for each signup-week cohort, distinct shops with a sale in week four divided by cohort size. Both from product_events, definitions documented beside the dashboard.",
        "explanation": "Numbers anyone on the team can reproduce and defend."
      }
    ],
    "misconceptions": [
      "Total registered users is a vanity metric; active and paying shops are the business.",
      "More tracking is not more insight; unanswered questions should drive instrumentation.",
      "Analytics events are not billing truth and must never grant or revoke access."
    ],
    "transfer": "For an app you use, guess its activation event and its retention definition. Then say which single funnel step you would investigate first and why.",
    "recap": [
      "Record few, decision-linked events server-side, without personal data.",
      "Activation is first real value; the funnel shows where shops stall.",
      "Retention cohorts are the honest scoreboard of product value.",
      "Define metrics in writing and report them without inflation."
    ],
    "practice": [
      {
        "prompt": "Why count distinct shops in funnel steps?",
        "solution": "One very active shop should not masquerade as many shops progressing; the funnel measures breadth of adoption."
      },
      {
        "prompt": "What is a cohort?",
        "solution": "A group sharing a start period, tracked together over time so changes can be compared fairly."
      },
      {
        "prompt": "Name an event property that is safe and one that is not.",
        "solution": "Safe: item count or plan name. Unsafe: customer phone number or free-text notes."
      },
      {
        "prompt": "Signups rise, activation falls. First hypothesis?",
        "solution": "New traffic is lower intent or onboarding broke for them; segment the funnel by source and inspect the first steps."
      },
      {
        "prompt": "Why keep analytics in your own table initially?",
        "solution": "Control, privacy and cost; you can answer core questions without sending user data to vendors prematurely."
      }
    ]
  },
  "saas-14": {
    "prerequisites": [
      "You know login, signup and invitation flows and their risks.",
      "You understand shared state versus per-process memory."
    ],
    "sections": [
      {
        "heading": "What to limit, and by which key",
        "explanation": "Limit by the identity that matters for each abuse. Login failures: per account and per IP together. Signup: per IP and per email domain patterns. Invitations and password resets: per tenant and per recipient, so your email reputation is not spent by one abuser. Expensive actions such as exports and reports: per tenant, tied to plan. API keys, if you offer them, get per-key limits. One global limit alone either strangles honest users or waves attackers through.",
        "code": "const LIMITS = {\n  loginFailuresPerAccount: { max: 10, windowSeconds: 900 },\n  loginFailuresPerIp: { max: 30, windowSeconds: 900 },\n  invitationsPerShopPerDay: { max: 50, windowSeconds: 86400 },\n  exportsPerShopPerHour: { max: 5, windowSeconds: 3600 },\n};",
        "output": "Four limits keyed to account, IP, tenant and action, each with a window.",
        "checkpoint": "Predict: many honest users share one office or campus IP. Which limit above could hurt them, and how do you soften it?"
      },
      {
        "heading": "How counting works without fooling yourself",
        "explanation": "A fixed-window counter increments a key like login:account:123:window and expires it after the window; simple and good enough for most SaaS. Token buckets allow bursts up to a capacity then refill steadily, suiting APIs. Either way, increment and check atomically in shared storage such as Redis or a database table, or races let bursts slip through. Return 429 with Retry-After, log limit hits, and alert when patterns look like an attack rather than a busy Saturday.",
        "code": "// Fixed window in shared storage (pseudocode with atomic increment):\nconst key = `rl:login:${accountId}:${Math.floor(Date.now() / 900000)}`;\nconst count = await store.incr(key); // atomic\nif (count === 1) await store.expire(key, 900);\nif (count > 10) return tooManyRequests(retryAfterSeconds(key));",
        "output": "Atomic counting in shared storage; the eleventh failure in the window is refused.",
        "checkpoint": "Checkpoint: why must increment-and-check be atomic rather than read-then-write?"
      },
      {
        "heading": "Defence in depth beyond limits",
        "explanation": "Rate limits slow attackers; other layers stop them. Strong password hashing raises guessing cost. Breached-password screening rejects known leaked passwords at signup. CAPTCHA or proof-of-work challenges appear after suspicious behaviour, not for every honest user. Email verification before sending invitations limits spam accounts. Plan quotas cap storage and seats, so a free account cannot consume unbounded resources. Monitoring ties it together: sudden signup spikes or bounce storms page you before reputation burns.",
        "code": "// Layered signup defence\n// 1. Rate limit per IP. 2. Verify email before sending anything.\n// 3. Reject breached or trivial passwords. 4. Challenge only suspicious attempts.\n// 5. Free-plan quotas cap seats, products, storage and invitations.",
        "output": "Five layers, each cheap for honest users and expensive for abuse.",
        "checkpoint": "Predict: which layer most protects your email domain reputation, and why?"
      },
      {
        "heading": "Fairness: limits honest users can survive",
        "explanation": "A shop on a shared connection, a staff member mistyping a password, a month-end export rush: honest behaviour brushes limits. Messages must say what happened and when to retry, in plain language. Progressive delays beat hard lockouts. Allowlist nothing by default, but provide support a way to lift a limit for a verified customer, audited like other admin actions. Review limit-hit logs monthly; a limit honest users hit weekly is tuned wrong, whatever attackers do.",
        "code": "// Honest-user messaging\n// \"Too many login attempts. Wait 10 minutes, or reset your password.\"\n// Never: \"Error 429\" alone. Always: what, how long, what else they can do.",
        "output": "A refused user who understands and can recover, instead of a support ticket.",
        "checkpoint": "Checkpoint: write the message for hitting the invitation limit, with a recovery path."
      }
    ],
    "workedExamples": [
      {
        "title": "Tune login defence",
        "prompt": "Attackers try 5,000 passwords across 500 accounts from many IPs. Which limits bite, and what else helps?",
        "reasoning": [
          "Per-account failure limits bite even when IPs rotate.",
          "Breached-password screening and strong hashing raise attacker cost.",
          "Alerting on aggregate failure spikes triggers CAPTCHA for suspicious flows."
        ],
        "solution": "Per-account limits plus progressive delays slow stuffing to uselessness; screening stops known passwords; monitoring escalates challenges during attacks.",
        "result": "Distributed guessing meets per-account walls.",
        "whyItWorks": "Key limits to the target, not only the source."
      },
      {
        "title": "Spot the mistake: limits in memory",
        "prompt": "A student counts attempts in a JavaScript Map. It works in testing, then production runs three instances and deploys restart them. Explain the failure and fix.",
        "reasoning": [
          "Each instance counts separately, tripling the effective limit.",
          "Restarts wipe counters, resetting attacker budgets.",
          "Shared storage with atomic increments fixes both."
        ],
        "solution": "Move counters to Redis or the database with expiry, keyed by action and identity, checked atomically.",
        "result": "One limit, surviving deploys and scaling.",
        "whyItWorks": "State that must be shared cannot live in one process."
      },
      {
        "title": "Stop invitation spam",
        "prompt": "Free accounts are created to send invitation emails advertising other businesses. Design the response.",
        "reasoning": [
          "Require verified email before sending invitations.",
          "Cap invitations per shop per day, tighter on Free.",
          "Monitor bounce and complaint rates per tenant; suspend offenders."
        ],
        "solution": "Verification plus caps plus monitoring make spam accounts slow, small and visible, with suspension for repeat abuse.",
        "result": "Your email reputation survives other people's marketing.",
        "whyItWorks": "Anything that sends on a user's behalf is an abuse magnet; budget it."
      }
    ],
    "guided": [
      {
        "prompt": "Implement the limit check helper: key, max, window, atomic increment, 429 response with Retry-After, and logging.",
        "hints": [
          "Return remaining allowance so clients can behave.",
          "Log hits with identity and action for tuning and alerts.",
          "Fail open or closed deliberately per endpoint; login fails closed."
        ],
        "solution": "checkLimit(store, key, max, windowSeconds) increments atomically, sets expiry on first hit, and returns allowed or retry-after seconds. Callers return 429 with a plain message; hits are logged, and login checks fail closed if the store is down.",
        "explanation": "One helper, consistent behaviour, evidence for tuning."
      }
    ],
    "misconceptions": [
      "Rate limiting is not authentication or authorisation; it slows abuse, it does not decide rights.",
      "CAPTCHA for every user punishes honest people, especially on slow connections; escalate only on suspicion.",
      "IP-only limits break on shared connections and rotate away under attack; combine keys."
    ],
    "transfer": "Pick a public form you use. Describe how you would abuse it at scale, then design limits and layers that stop you while sparing honest users.",
    "recap": [
      "Limit by account, IP, tenant and action as the abuse demands.",
      "Counters live in shared storage with atomic increments and expiry.",
      "429 responses carry Retry-After and a plain-language recovery path.",
      "Layer verification, quotas, screening and monitoring behind the limits."
    ],
    "practice": [
      {
        "prompt": "Fixed window versus token bucket: when is each fine?",
        "solution": "Fixed windows suit simple abuse caps; token buckets suit APIs needing controlled bursts with steady refill."
      },
      {
        "prompt": "Why fail closed on login limits if the counter store is down?",
        "solution": "Unlimited guessing during an outage is worse than brief login friction; the risk asymmetry favours refusal with a clear message."
      },
      {
        "prompt": "An honest shop hits the export limit at month end. Product response?",
        "solution": "Clear message with retry time, a higher Pro allowance, and support able to lift limits with audit."
      },
      {
        "prompt": "What signals suggest an attack rather than busy users?",
        "solution": "Failure spikes across many accounts, impossible travel patterns, bounce storms, and limit hits concentrated on auth endpoints."
      },
      {
        "prompt": "Why verify email before allowing invitations?",
        "solution": "It proves a reachable owner, raises spam-account cost, and protects sending reputation."
      }
    ]
  },
  "saas-15": {
    "prerequisites": [
      "You use git and can push a branch.",
      "You know environment variables from lesson 3."
    ],
    "sections": [
      {
        "heading": "Environments: same code, separate worlds",
        "explanation": "Preview deployments from branches let you click through changes with test data and test payment keys. Production serves real shops with real keys and real data. The code is identical; configuration differs through environment variables: database URL, provider keys, webhook secrets, app URL. Never point preview at the production database for convenience, and never use live payment keys in testing; one careless click charges a real customer or corrupts real records.",
        "code": "// Per-environment variables (names only; values live in the host):\n// DATABASE_URL, SESSION_SECRET, PAYMENT_SECRET_KEY,\n// PAYMENT_WEBHOOK_SECRET, EMAIL_API_KEY, APP_URL\n// Preview uses test-mode provider keys and a throwaway database.",
        "output": "Six variables whose values differ per environment while code stays one.",
        "checkpoint": "Predict: a preview deploy sends real renewal emails to customers. Which variable mistake caused it?"
      },
      {
        "heading": "Domain, DNS and HTTPS without tears",
        "explanation": "Your domain's DNS records point to your host: typically an A or CNAME record for the app, plus the SPF, DKIM and DMARC records from lesson 10, and verification records providers ask for. The host provisions and renews HTTPS certificates automatically once DNS resolves; forcing HTTPS and HSTS headers then protect every visit. DNS changes propagate over minutes to hours, so schedule domain moves calmly and lower TTL in advance when a change is planned.",
        "code": "// Typical records\n// app.example.com   CNAME  <host target>\n// example.com       A/ALIAS <host target>  (marketing site)\n// mail records      SPF, DKIM, DMARC from lesson 10\n// Verify with dig, then confirm the certificate in the browser.",
        "output": "The app answers on your domain over HTTPS, and mail authentication rides along.",
        "checkpoint": "Checkpoint: why does a brand-new domain sometimes show a certificate warning for the first hour?"
      },
      {
        "heading": "Migrations that respect live traffic",
        "explanation": "Releases often change schema. The safe pattern is expand and contract: first add the new column or table, deploy code that writes both old and new, backfill existing rows, then in a later release remove the old structure. Renaming or dropping in one step breaks the still-running old code mid-deploy. Migrations are versioned files in git, applied automatically in release order, tested against a copy of production-shaped data, and never edited after they have run in production.",
        "code": "-- Expand step: safe while old code runs\n alter table products add column sku text;\n create unique index products_shop_sku_idx on products (shop_id, sku) where sku is not null;\n-- Contract step (later release, after backfill): drop the old column.",
        "output": "New structure appears without breaking the running app; removal waits its turn.",
        "checkpoint": "Predict: what breaks if you rename price to price_kobo in the same deploy that ships code expecting the new name, while old instances still serve traffic?"
      },
      {
        "heading": "Release routine and rollback",
        "explanation": "A boring release beats a heroic one: merge to main, automated tests and type checks pass, preview verified, migrations applied, production deploy, smoke tests on login, sale creation and checkout in test mode, then watch error rates and webhook processing for a while. Rollback means redeploying the previous build; because migrations were expand-first, old code still works on the new schema. Write the routine down; the person deploying at midnight may be tired you.",
        "code": "// Smoke tests after every production deploy\n// 1. Home and login pages load over HTTPS.\n// 2. Test shop logs in, records a sale, sees it in reports.\n// 3. Webhook endpoint answers provider test event.\n// 4. Error dashboard quiet for 15 minutes.",
        "output": "Four checks that catch most bad releases before customers do.",
        "checkpoint": "Checkpoint: which of your features would you add as a fifth smoke test, and why?"
      }
    ],
    "workedExamples": [
      {
        "title": "Plan a risky schema change safely",
        "prompt": "You must split products.name into name and variant. Sequence the releases.",
        "reasoning": [
          "Expand: add variant column, deploy code writing both forms.",
          "Backfill existing rows, verify counts and samples.",
          "Contract: switch reads fully, drop the old combined field later."
        ],
        "solution": "Three calm releases instead of one terrifying one, each reversible, with data verified between steps.",
        "result": "Shops keep selling throughout the change.",
        "whyItWorks": "Expand and contract trades a little time for a lot of safety."
      },
      {
        "title": "Spot the mistake: secrets in git",
        "prompt": "A .env file with production keys is committed and pushed. What do you do, in order?",
        "reasoning": [
          "Assume the secrets are compromised; history remembers even after deletion.",
          "Rotate every exposed secret at the providers and host.",
          "Remove the file, add it to .gitignore, and add secret scanning."
        ],
        "solution": "Rotate first, clean second, prevent third. Deleting the file without rotating leaves working keys in the wild.",
        "result": "Exposed keys become useless; the repo stops leaking new ones.",
        "whyItWorks": "Committed secrets are published secrets."
      },
      {
        "title": "Choose hosting with honest eyes",
        "prompt": "Compare a managed platform versus a raw virtual server for your first year.",
        "reasoning": [
          "Managed platforms handle HTTPS, deploys, scaling basics and much security patching for a fee.",
          "A raw server is cheaper in cash, expensive in your time and risk.",
          "Your scarcest resource is attention for customers and product."
        ],
        "solution": "Start managed, with costs modelled per shop; revisit only when bills or limits, measured, demand it.",
        "result": "Time goes to product and support instead of server babysitting.",
        "whyItWorks": "Infrastructure choices are attention choices."
      }
    ],
    "guided": [
      {
        "prompt": "Write the environment variable inventory for ShopDesk: name, purpose, which environments, and rotation owner. Include webhook and email secrets.",
        "hints": [
          "Every secret has an owner and a rotation path.",
          "Preview and production values always differ.",
          "Public variables are marked as published information."
        ],
        "solution": "DATABASE_URL, SESSION_SECRET, PAYMENT_SECRET_KEY, PAYMENT_WEBHOOK_SECRET, EMAIL_API_KEY, STORAGE keys, APP_URL, plus NEXT_PUBLIC_ values treated as public. Each listed with purpose, environments, and who rotates it when staff change.",
        "explanation": "An inventory turns secret management from memory into procedure."
      }
    ],
    "misconceptions": [
      "Deploying by editing files on the production server is how untracked changes and outages are born.",
      "A migration edited after running in production makes environments diverge silently.",
      "Preview environments with production data are breaches with friendly names."
    ],
    "transfer": "Audit a project you have deployed: environments, secrets location, migration history, rollback path. Write the one-page release routine it should have.",
    "recap": [
      "Separate environments, identical code, configuration by environment variables.",
      "DNS and automatic HTTPS make the custom domain trustworthy.",
      "Expand-and-contract migrations keep old and new code working together.",
      "Releases follow a written routine with smoke tests and rehearsed rollback."
    ],
    "practice": [
      {
        "prompt": "Why test-mode payment keys in preview?",
        "solution": "So testing can never charge real customers or pollute live billing records."
      },
      {
        "prompt": "What does TTL mean for a DNS record?",
        "solution": "How long resolvers may cache it; lower TTL before planned changes so updates propagate faster."
      },
      {
        "prompt": "A deploy breaks login. First moves?",
        "solution": "Roll back to the previous build, confirm login recovers, then debug from logs and preview, not on production."
      },
      {
        "prompt": "Why keep migrations in git as versioned files?",
        "solution": "So every environment applies the same changes in the same order, reviewable like code."
      },
      {
        "prompt": "What belongs in a smoke test suite?",
        "solution": "The critical paths customers pay for: login, core action, checkout or webhook, and error monitoring."
      }
    ]
  },
  "saas-16": {
    "prerequisites": [
      "Your app is deployed or deployable per lesson 15.",
      "You know webhooks, queues and email can fail silently without watching."
    ],
    "sections": [
      {
        "heading": "Logs that answer questions at 2 a.m.",
        "explanation": "Log events as structured records: timestamp, level, event name, tenant id, request id, and relevant ids, never secrets or personal data beyond need. A request id threading through one user action lets you reconstruct its story across functions. Log decisions and failures, not every line of code; a million noise lines hide the ten that matter. Retention balances cost and usefulness, and access to logs is itself controlled, because logs describe customer behaviour.",
        "code": "log.info('checkout.created', { shopId, plan: 'pro', requestId });\nlog.warn('login.rate_limited', { accountId, requestId });\nlog.error('email.send_failed', { template: 'renewal_failed', shopId, error: err.message });",
        "output": "Three searchable events that explain money, abuse and delivery stories.",
        "checkpoint": "Predict: a customer reports a missing receipt. Which log events do you search, in what order?"
      },
      {
        "heading": "Errors, uptime and the health of dependencies",
        "explanation": "Error tracking collects uncaught exceptions with stack traces and context, grouped so one bug is one issue with a count, not ten thousand emails. Uptime checks request your home, login and a health endpoint every minute from outside, catching DNS and certificate failures your own servers cannot see. Watch dependencies too: database connections, queue depth, webhook failure rate, email bounce rate. A health endpoint should report real dependency status without leaking internals to the public.",
        "code": "// Health endpoint shape (public version stays vague):\n// { status: 'ok' } when app and database answer;\n// detailed checks live behind admin auth.",
        "output": "Outside probes plus dependency signals, without handing attackers a map.",
        "checkpoint": "Checkpoint: why must uptime checks run from outside your own infrastructure?"
      },
      {
        "heading": "Alerts humans respect",
        "explanation": "Alert on symptoms users feel: error rate above threshold, checkout failures, webhook processing stalled, queue growing, certificate expiring soon, backups failing. Each alert links to a runbook, a short written procedure: what it means, first checks, escalation. Page sparingly; a solo founder woken nightly by noise will start ignoring the real fire. Review alerts monthly and delete or retune the ones that never led to action.",
        "code": "// Runbook sketch: webhook failures alert\n// 1. Check provider status page. 2. Read recent webhook.failed logs.\n// 3. Verify secret rotation did not break signatures.\n// 4. Reprocess recorded events; reconcile affected shops.",
        "output": "An alert that arrives with its own instructions.",
        "checkpoint": "Predict: which is the better alert, CPU at 80 percent or checkout success rate falling? Why?"
      },
      {
        "heading": "Backups, retention and the restore drill",
        "explanation": "Back up the database automatically with point-in-time recovery where available, keep backups in a separate account or region from production, and encrypt them. File storage needs versioning or replication too. Define recovery objectives in plain terms: how much data loss is tolerable, and how long restoration may take. Then drill: restore last night's backup into a test environment, log in as a test shop, verify sales and files, and time it. Repeat quarterly, because staff and systems change.",
        "code": "// Restore drill checklist\n// 1. Restore backup to isolated test environment.\n// 2. Run migrations to current version. 3. Log in, check recent sales and a photo.\n// 4. Record duration and gaps; fix the procedure, not just the instance.",
        "output": "A timed, verified restoration instead of an assumption.",
        "checkpoint": "Checkpoint: your database restores perfectly but product photos are missing. What did the drill just teach you?"
      }
    ],
    "workedExamples": [
      {
        "title": "Respond to a midnight alert",
        "prompt": "Error rate spikes ten minutes after a deploy. Walk your first fifteen minutes.",
        "reasoning": [
          "Check whether errors correlate with the deploy and which route.",
          "Roll back first if customers are affected; debug after service recovers.",
          "Note timeline and affected shops for honest customer communication."
        ],
        "solution": "Rollback restores service, error tracker shows the offending change, fix lands through preview with a regression test.",
        "result": "Customers recover in minutes; the lesson is captured permanently.",
        "whyItWorks": "Restore service first, assign cause second."
      },
      {
        "title": "Spot the mistake: backups on the same server",
        "prompt": "Nightly database dumps sit on the production server's disk. Enumerate what this does not protect against.",
        "reasoning": [
          "Disk failure, server loss, ransomware and accidental deletion take both copies.",
          "No encryption or separate credentials means one compromise reaches backups too.",
          "Untested restores may be corrupt or incomplete."
        ],
        "solution": "Move backups to separate storage with its own credentials, encryption, retention policy and quarterly restore drills.",
        "result": "Backups survive the failures they exist for.",
        "whyItWorks": "A copy in the same blast radius is not a backup strategy."
      },
      {
        "title": "Define recovery objectives for ShopDesk",
        "prompt": "Choose tolerable data loss and restore time for a shop tool, and justify from customer impact.",
        "reasoning": [
          "Losing a day of sales records is a business crisis for shops.",
          "Point-in-time recovery to minutes is worth its modest cost.",
          "Restore within a few hours, with status communication meanwhile."
        ],
        "solution": "Objective: at most 15 minutes of data loss, service restored within 4 hours, verified by drill. Numbers are promises you then engineer and test against.",
        "result": "Concrete targets that drive backup choices and pricing.",
        "whyItWorks": "Recovery objectives turn backup settings into customer promises."
      }
    ],
    "guided": [
      {
        "prompt": "Write your monitoring starter set: five signals, thresholds, alert channel, and the runbook first step for each.",
        "hints": [
          "Cover errors, uptime, webhooks, queues and backups.",
          "Thresholds reflect user impact, not vanity precision.",
          "Every alert names its first check."
        ],
        "solution": "Error rate over 2 percent for 5 minutes; uptime check failing twice; webhook failures over 5 in 10 minutes; email queue older than 15 minutes; backup job failure. Each alerts your phone with a runbook link and first check.",
        "explanation": "A small set you will actually respect and maintain."
      }
    ],
    "misconceptions": [
      "Monitoring that only you can see on a dashboard nobody opens is decoration; alerts must reach a human.",
      "Logging everything including secrets converts your log store into a breach target.",
      "Backups without restore drills are untested code paths for your worst day."
    ],
    "transfer": "For a service you depend on, find its status page and incident history. Note how they communicate failures, and borrow one practice for ShopDesk.",
    "recap": [
      "Structured logs without secrets, threaded by request id.",
      "Error tracking, external uptime checks and dependency signals catch failures early.",
      "Alerts fire on user-impacting symptoms and carry runbooks.",
      "Backups live separately, encrypted, and are proven by restore drills."
    ],
    "practice": [
      {
        "prompt": "What is point-in-time recovery?",
        "solution": "Restoring the database to a chosen moment, such as just before a bad migration, rather than only to last night's snapshot."
      },
      {
        "prompt": "Why group errors instead of emailing each occurrence?",
        "solution": "One bug with a count is actionable; thousands of identical emails train you to ignore all of them."
      },
      {
        "prompt": "Name two things a health endpoint must not reveal publicly.",
        "solution": "Internal versions, dependency addresses, configuration and error details that help attackers map your system."
      },
      {
        "prompt": "How often should a solo founder drill restores?",
        "solution": "Quarterly at minimum, and after major infrastructure changes, timing the result each time."
      },
      {
        "prompt": "A backup job fails silently for a week. What should have caught it?",
        "solution": "An alert on backup failure itself, plus a freshness check that the newest backup is recent."
      }
    ]
  },
  "saas-17": {
    "prerequisites": [
      "You validated pain and a pilot price in lesson 1.",
      "You know your costs and metrics from lessons 8 and 13."
    ],
    "sections": [
      {
        "heading": "Pricing from costs and pain, not from hope",
        "explanation": "Add your real monthly cost per active shop: hosting share, database, storage, email, payment fees as a percentage of price, and support minutes valued honestly. Then compare with the pain cost owners described, such as uncollected credit or stock losses. Price inside that band, in round naira figures, with annual billing offered only once monthly retention is proven. Revisit prices as costs change, grandfathering early customers fairly and announcing changes well ahead.",
        "code": "// Illustrative maths, replace with your measured costs:\n// cost per shop: hosting 800 + email/storage 300 + support 900 = NGN 2,000\n// payment fees about 1.5 percent of price (verify current provider fees)\n// Pro at NGN 10,000 leaves margin for failures, taxes and growth.",
        "output": "A price with visible working, ready to defend to yourself and customers.",
        "checkpoint": "Predict: which cost do founders most often forget, and what happens when it arrives?"
      },
      {
        "heading": "Free plans, trials and discounts with discipline",
        "explanation": "A free plan is marketing you pay for: cap it so it demonstrates value without serving a whole business forever or inviting abuse. Time-boxed trials of Pro often teach value faster than permanent free tiers. Discounts need a reason and an end date; permanent secret discounts train customers to negotiate and punish honest payers. Whatever you choose, state limits plainly on the pricing page, including what happens on downgrade, so nobody feels tricked.",
        "code": "// Offer design rules\n// Free: real value, tight limits, abuse caps from lesson 14.\n// Trial: full Pro for 14 days, card optional, reminders before charge.\n// Discount: named reason, public terms, expiry date, tracked in billing.",
        "output": "Offers that attract the right shops without leaking margin or trust.",
        "checkpoint": "Checkpoint: when would a trial beat a free plan for ShopDesk, and when the reverse?"
      },
      {
        "heading": "Launch where your customers already are",
        "explanation": "Your first customers come from the validation group: pilot shops, their referrals, market associations, WhatsApp groups you genuinely belong to, and visits in person with a working demo on a phone. A launch post to strangers matters less than ten owners who already described the pain to you. Make onboarding hands-on at first: import their product list with them, record the first sale together, and learn where they stumble. Concierge effort early is research, not inefficiency.",
        "code": "// Launch week plan\n// Day 1-2: pilot shops live, you on call, daily check-in calls.\n// Day 3-5: fix top friction, collect exact words owners use.\n// Day 6-7: ask happy pilots for two introductions each.",
        "output": "A launch measured in activated shops and introductions, not impressions.",
        "checkpoint": "Predict: why do owners' exact words from check-ins beat your marketing copy?"
      },
      {
        "heading": "Support as a product surface",
        "explanation": "Publish how to reach you, realistic response hours, and a status page for incidents. Answer with the customer's problem restated, what you found, and the next step with a time. Keep a help centre of short guides for repeated questions, written from real tickets. Track ticket themes weekly; the top theme is a product bug or a missing explanation, and fixing it beats answering it forever. Refunds follow the written policy promptly; arguing over one month's fee costs more in reputation than it saves.",
        "code": "// Support reply skeleton\n// \"Thanks for reporting this. I can see [specific finding].\n//  I have [action taken]. Next update by [time].\n//  If it happens again, [workaround].\" Signed with a real name.",
        "output": "A reply that proves a human looked, acted and committed to a time.",
        "checkpoint": "Checkpoint: which ticket theme would you turn into a help guide first, and what would it contain?"
      }
    ],
    "workedExamples": [
      {
        "title": "Handle a price objection honestly",
        "prompt": "An owner says Pro at NGN 10,000 is too much; her notebook is free. Respond without inventing claims.",
        "reasoning": [
          "Agree the notebook costs no subscription; ask what forgotten credit cost last month.",
          "Offer the pilot with her real numbers, measured together.",
          "If value does not beat price for her shop, say so and part warmly."
        ],
        "solution": "A conversation about her measured pain versus price, a pilot to prove it, and permission to walk away if the maths fails.",
        "result": "Either a customer convinced by her own numbers or honest information that pricing or segment is wrong.",
        "whyItWorks": "Selling against measured pain respects the customer and your pricing."
      },
      {
        "title": "Spot the mistake: the fake launch",
        "prompt": "A student posts '500 businesses trust us' with invented testimonials before any customer exists. Name the costs.",
        "reasoning": [
          "The first real customer who discovers it leaves and tells others.",
          "Fake numbers corrupt your own decisions about what is working.",
          "Platforms and payment providers treat deceptive claims seriously."
        ],
        "solution": "Launch with true numbers, even small ones: pilot shops, real words with permission, honest limits. Small and true beats large and invented.",
        "result": "Trust that survives a customer's first hard question.",
        "whyItWorks": "Early reputation compounds; so does early dishonesty."
      },
      {
        "title": "Turn churn into information",
        "prompt": "Three shops cancel in a month. Design the exit process that teaches you why.",
        "reasoning": [
          "Ask one question at cancellation with honest options, plus free text.",
          "Offer a short call; listen more than you defend.",
          "Tag reasons and review monthly against activation data."
        ],
        "solution": "Cancellation reasons tied to cohorts reveal whether pricing, onboarding or missing value is leaking, guiding the next fix.",
        "result": "Departures become a roadmap input instead of a mystery.",
        "whyItWorks": "Churn is feedback with a price tag; collect it respectfully."
      }
    ],
    "guided": [
      {
        "prompt": "Write your pricing page copy: plans, limits, prices, downgrade behaviour, refund policy and support promise, in plain language.",
        "hints": [
          "Every limit stated before signup, no asterisks hiding traps.",
          "Refund and downgrade terms a customer can quote back to you.",
          "Support hours you can actually keep."
        ],
        "solution": "Free for trying with two seats and 100 products; Pro NGN 10,000 monthly with ten seats, reports and priority support; Business for multi-branch needs. Downgrade preserves data; refunds within 14 days of a charge on request; support replies within one business day, faster for billing emergencies.",
        "explanation": "A page that sells by clarity, which is the only sustainable trick."
      }
    ],
    "misconceptions": [
      "Pricing copied from a foreign competitor ignores your costs, your market and your currency.",
      "Support is not a cost centre to minimise into silence; it is where retention is defended.",
      "Discounting to win every argument destroys the price signal validation gave you."
    ],
    "transfer": "Study the pricing page of a tool Nigerian businesses use. Note plans, limits, currency, refund terms and support promise, and what you would copy or avoid.",
    "recap": [
      "Price above full cost and below measured pain, with working shown.",
      "Free and trial offers are capped, time-boxed and plainly stated.",
      "Launch narrow to validated customers with hands-on onboarding.",
      "Support answers fast, honestly and by policy, turning tickets into fixes."
    ],
    "practice": [
      {
        "prompt": "Why value your own support time in pricing?",
        "solution": "Unpaid founder time hides true cost; when you hire help, unpriced support turns margin negative."
      },
      {
        "prompt": "What belongs on a status page?",
        "solution": "Current service health, ongoing incidents with updates, and past incident summaries with prevention steps."
      },
      {
        "prompt": "When is a refund the right answer even if policy says no?",
        "solution": "When your failure cost the customer, goodwill and reputation outweigh one fee; document the exception."
      },
      {
        "prompt": "Name two launch channels for provision shops that beat generic ads.",
        "solution": "Pilot referrals, market association introductions, in-person demos and trusted community groups."
      },
      {
        "prompt": "How do you know pricing is too low?",
        "solution": "Customers buy without hesitation, support load outruns margin, and churn cites missing value rather than price."
      }
    ]
  },
  "saas-18": {
    "prerequisites": [
      "You have worked through lessons 1 to 17, or can reference them per checklist item.",
      "You have a project, even a small one, to verify."
    ],
    "sections": [
      {
        "heading": "Product and tenant safety gate",
        "explanation": "Verify the core loop as a stranger would: sign up, create a shop, add products, record a sale, invite staff, see reports, on a mid-range Android phone over mobile data. Then attack your own isolation: two shops, cross-tenant reads, updates and deletes by guessed ids, role escalation attempts, and edited request bodies. Every attempt must fail safely. Performance on real networks is part of the product; a dashboard that loads in twenty seconds in Akure is a feature that does not exist.",
        "code": "// Isolation test matrix, all must fail or return not found:\n// - Shop B reads, updates, deletes Shop A product by id.\n// - Staff calls owner-only actions directly.\n// - Edited shopId or role in request bodies changes nothing.",
        "output": "A matrix of attacks your own system survives before strangers try them.",
        "checkpoint": "Predict: which single test in the matrix would you run first after every future deploy?"
      },
      {
        "heading": "Money gate: billing under hostile conditions",
        "explanation": "Run checkout in provider test mode, then the webhook gauntlet: forged signature rejected, duplicate delivery processed once, out-of-order events guarded, missed event repaired by reconciliation. Confirm past_due grace, cancellation to period end, downgrade preserving data, and receipts arriving. Verify amounts in kobo, metadata matching tenants, and entitlement checks at limits. Money bugs destroy trust faster than any other kind, so this gate has no accepted-risk shortcuts for signature or idempotency failures.",
        "code": "// Billing gauntlet\n// forged webhook -> 401, no change\n// duplicate renewal -> one extension\n// canceled then stale renewal -> stays canceled\n// missed webhook -> reconciliation repairs within a day",
        "output": "Four hostile cases with defined, tested outcomes.",
        "checkpoint": "Checkpoint: why is a signature-verification failure never an acceptable launch risk?"
      },
      {
        "heading": "Operations gate: failure is scheduled, be ready",
        "explanation": "Prove the boring machinery: production and preview separated, secrets in environment variables and rotated if ever exposed, migrations expand-first, rollback rehearsed, structured logs without secrets, error tracking receiving a test error, uptime checks external, alerts reaching your phone with runbooks, and a restore drill completed and timed this quarter. Rate limits guard login, signup and invitations, with counters in shared storage. Each item is demonstrated, not asserted.",
        "code": "// Operations proofs\n// - Test error appears in tracker within a minute.\n// - Uptime alert fires on a deliberately broken health check (staging).\n// - Restore drill timed, data and files verified.\n// - Rollback to previous build completed in staging.",
        "output": "Four demonstrations that failure handling works before it is needed.",
        "checkpoint": "Predict: which proof is most often skipped, and what does skipping it cost later?"
      },
      {
        "heading": "Business gate: honest, supportable, sustainable",
        "explanation": "Pricing covers full costs with margin, limits and downgrade behaviour are published, refund policy is written, and claims on every page are true: no invented users, revenue or testimonials. Support channel, hours and status page are live, help guides cover the top expected questions, and admin tools let you fix billing and access without database surgery. Privacy policy and terms describe data use, retention and deletion plainly. Then launch narrow, watch activation and errors daily, and let real shops teach you what is next.",
        "code": "// Business proofs\n// - Pricing maths written down with measured costs.\n// - Every public claim traceable to evidence.\n// - Support inbox tested; status page live.\n// - Admin fix for failed activation rehearsed end to end.",
        "output": "A business ready to be trusted with other people's livelihoods.",
        "checkpoint": "Checkpoint: read your homepage claims aloud. Which sentence could a customer challenge, and what is your evidence?"
      }
    ],
    "workedExamples": [
      {
        "title": "Run a pre-launch incident rehearsal",
        "prompt": "Simulate: webhooks stop for three hours on launch day. Walk detection, communication and recovery.",
        "reasoning": [
          "Webhook failure alert fires; provider status checked; status page updated honestly.",
          "Payers see confirming states; support uses the prepared script.",
          "Backlog processes idempotently; reconciliation repairs stragglers; post-incident note published."
        ],
        "solution": "Customers experience a explained delay, nobody is charged wrongly or upgraded falsely, and the incident becomes a trust deposit.",
        "result": "Calm procedure under a rehearsed failure.",
        "whyItWorks": "Rehearsals convert panic into procedure."
      },
      {
        "title": "Spot the mistake: launching on vibes",
        "prompt": "A team launches because the demo impressed friends, with no isolation tests, untested backups and pricing copied from a foreign tool. Prioritise the fixes.",
        "reasoning": [
          "Isolation tests first: a breach ends the company.",
          "Restore drill second: data loss without recovery ends it slower.",
          "Pricing maths third: unsustainable prices end it quietly."
        ],
        "solution": "Delay launch by the days these proofs take; the market forgives late, not breached, lost or bankrupt.",
        "result": "A short delay buying survival-grade confidence.",
        "whyItWorks": "Launch readiness is measured in proofs, not enthusiasm."
      },
      {
        "title": "Write the first month operating rhythm",
        "prompt": "Design the weekly cadence after launch for a solo founder.",
        "reasoning": [
          "Daily: errors, webhook health, support inbox, activation numbers.",
          "Weekly: funnel and retention review, ticket themes, one product fix.",
          "Monthly: pricing and cost review, alert tuning, restore drill check, roadmap from evidence."
        ],
        "solution": "A rhythm that keeps the service healthy and improving without heroic effort.",
        "result": "Operations become routine, freeing attention for customers.",
        "whyItWorks": "SaaS success is a cadence, not an event."
      }
    ],
    "guided": [
      {
        "prompt": "Produce your signed launch checklist: every gate item marked pass, fail or accepted risk, with evidence links or test names and dates.",
        "hints": [
          "Evidence means a test name, drill record or screenshot, not a tick from memory.",
          "Accepted risks need an owner and a fix date.",
          "Money and isolation failures block launch outright."
        ],
        "solution": "A document listing product, isolation, billing, operations and business gates with evidence per item, blockers fixed, risks owned and dated, signed by whoever is accountable for launch.",
        "explanation": "The checklist becomes your first operations record and your defence against hopeful memory."
      }
    ],
    "misconceptions": [
      "Launch is not the finish line; it is the start of operating a service people depend on.",
      "A checklist ticked from memory is theatre; evidence is what separates proof from hope.",
      "Small true numbers and kept promises beat grand claims in every market, especially one built on trust."
    ],
    "transfer": "Apply the four gates to any product you are building or studying. Write the three most dangerous unchecked items and the test that would prove each.",
    "recap": [
      "Verify the core loop and tenant isolation by attacking your own system.",
      "Billing must survive forgery, duplicates, reordering and missed events.",
      "Operations proofs include alerts, rollback and a timed restore drill.",
      "Honest pricing, claims and support complete launch readiness."
    ],
    "practice": [
      {
        "prompt": "Which two failure classes block launch without exception?",
        "solution": "Cross-tenant data exposure and unverified or non-idempotent billing webhooks; both destroy trust and money safety."
      },
      {
        "prompt": "What evidence proves a backup works?",
        "solution": "A timed restore into an isolated environment with login, data and file verification recorded."
      },
      {
        "prompt": "Why rehearse rollback in staging?",
        "solution": "So the first real rollback is a practised procedure, not an experiment during an incident."
      },
      {
        "prompt": "Name the daily checks for the first month after launch.",
        "solution": "Error rates, webhook health, support inbox, activation and past_due counts."
      },
      {
        "prompt": "How should accepted risks be recorded?",
        "solution": "In writing with the risk, its impact, an owner, and a fix date, reviewed until closed."
      },
      {
        "prompt": "What makes a launch claim honest?",
        "solution": "Every number and testimonial traces to real evidence you could show a sceptical customer."
      }
    ]
  }
};
