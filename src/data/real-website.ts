import type { AcademicLesson } from "./academic-lessons";
import type { DeepLesson } from "./deep-lessons";

export const WEBSITE_LESSONS: AcademicLesson[] = [
  {
    "id": "website-building-1",
    "courseId": "website-building",
    "module": 1,
    "title": "Start with the client brief and sitemap",
    "outcome": "Turn a vague client request into a written brief, a page sitemap and checkable acceptance points before designing anything.",
    "minutes": 55,
    "lesson": "A website project starts with decisions, not colours. A good brief names the business goal, the main audience, the one action visitors should take, the pages needed, who supplies text and photos, and what is out of scope. A sitemap then shows every page and how navigation connects them. Writing this down protects both sides when memories differ later.",
    "example": "A tailor in Akure says she needs a website. The brief reveals the real goal: WhatsApp orders for ready made outfits from women aged 25 to 45, with prices shown. That produces five pages, not a large online shop she cannot maintain.",
    "task": "Interview a real or imagined local business. Write a one page brief with goal, audience, main action, pages, content owner and exclusions, then draw its sitemap.",
    "questions": [
      {
        "prompt": "A client says, 'Just make it beautiful.' What is your best next step?",
        "options": [
          "Start coding the homepage",
          "Ask what visitors should do and who they are",
          "Choose a colour palette",
          "Buy a domain immediately"
        ],
        "answer": 1,
        "why": "Beauty without a goal cannot be judged. Audience and action decide content, pages and design."
      },
      {
        "prompt": "What does a sitemap mainly show?",
        "options": [
          "Every colour used",
          "Pages and how they connect",
          "The client's bank details",
          "Server settings"
        ],
        "answer": 1,
        "why": "A sitemap is the page structure and navigation map agreed before building."
      },
      {
        "prompt": "Why list what is out of scope?",
        "options": [
          "To make the document longer",
          "To prevent unpaid extra work being assumed",
          "To avoid talking to the client",
          "To hide the price"
        ],
        "answer": 1,
        "why": "Exclusions stop later requests like online payment being treated as already included."
      }
    ],
    "terms": [
      "Client brief",
      "Sitemap",
      "Audience",
      "Scope",
      "Acceptance criteria",
      "Content owner"
    ]
  },
  {
    "id": "website-building-2",
    "courseId": "website-building",
    "module": 2,
    "title": "Wireframes and real content before decoration",
    "outcome": "Sketch page layout as wireframes and write real headings, text and calls to action before choosing colours or effects.",
    "minutes": 55,
    "lesson": "A wireframe is a plain sketch of layout: where the heading, image, text, buttons and forms sit, without final colours. Wireframing with real content exposes problems early, such as a heading too long for mobile or a page with no clear action. Decoration comes after structure works in grey boxes.",
    "example": "For a bakery homepage, the wireframe shows headline, today's bread photo, price list, order button and location. Writing the real headline reveals it must mention same day pickup, which changes the photo choice.",
    "task": "Wireframe a homepage on paper or in HTML with grey boxes, using real headings and button text. Test it at phone width before adding any colour.",
    "questions": [
      {
        "prompt": "What is a wireframe for?",
        "options": [
          "Final colours",
          "Layout and content order",
          "Hosting setup",
          "Writing server code"
        ],
        "answer": 1,
        "why": "Wireframes decide structure and priority before visual polish hides problems."
      },
      {
        "prompt": "Why use real text instead of placeholder text?",
        "options": [
          "Real text reveals length and meaning problems",
          "Placeholder text loads faster",
          "Clients prefer Latin",
          "It improves search ranking directly"
        ],
        "answer": 0,
        "why": "Real headings and prices show whether the layout survives actual content."
      },
      {
        "prompt": "A button says 'Click here'. What is better?",
        "options": [
          "Submit",
          "Order on WhatsApp",
          "More",
          "Go"
        ],
        "answer": 1,
        "why": "Button text should name the action and destination so visitors can decide quickly."
      }
    ],
    "terms": [
      "Wireframe",
      "Hierarchy",
      "Call to action",
      "Placeholder text",
      "Mobile first",
      "Content"
    ]
  },
  {
    "id": "website-building-3",
    "courseId": "website-building",
    "module": 3,
    "title": "Build a portfolio that proves skill",
    "outcome": "Build a personal portfolio with honest project case studies, working links and an easy contact path.",
    "minutes": 60,
    "lesson": "A portfolio is evidence, not a gallery of claims. Choose a few finished projects, explain the problem, your role, what you built and the result, and link to live work or code. Keep the design fast and readable, show your real location and availability, and make contacting you effortless.",
    "example": "A 200 level student shows three projects: a departmental timetable page, a bakery site for a neighbour, and a currency converter. Each has screenshots, a live link and two sentences on what was learned.",
    "task": "Build your portfolio homepage with an introduction, three project cards with live links, a skills list you can defend, and a contact section. Test every link.",
    "questions": [
      {
        "prompt": "What makes a project entry convincing?",
        "options": [
          "Many buzzwords",
          "Problem, your role, result and a working link",
          "A stock photo",
          "Claiming a famous client"
        ],
        "answer": 1,
        "why": "Evidence and honesty persuade more than adjectives."
      },
      {
        "prompt": "A skill you used once in a tutorial belongs where?",
        "options": [
          "As expert level",
          "Listed honestly as learning, or left out",
          "At the top",
          "Hidden in tiny text"
        ],
        "answer": 1,
        "why": "Claiming expert level invites questions you cannot answer and damages trust."
      },
      {
        "prompt": "Why test portfolio links on your phone?",
        "options": [
          "Phones are faster",
          "Most visitors and employers may open it on mobile",
          "Links only break on phones",
          "It improves grades"
        ],
        "answer": 1,
        "why": "Your portfolio must work where people actually open it, often from WhatsApp."
      }
    ],
    "terms": [
      "Portfolio",
      "Case study",
      "Project card",
      "Live link",
      "Credibility",
      "Contact path"
    ]
  },
  {
    "id": "website-building-4",
    "courseId": "website-building",
    "module": 4,
    "title": "Build a business landing page that converts",
    "outcome": "Build a single purpose landing page with a clear offer, proof, objection handling and one repeated call to action.",
    "minutes": 60,
    "lesson": "A landing page serves one audience and one action, such as booking a repair or registering for a class. It opens with the offer and action, follows with benefits, proof and answers to objections, then repeats the action. Every section either builds desire or removes a reason to hesitate.",
    "example": "A generator repair page for Ibadan leads with same day home visits, lists services with starting prices, shows neighbourhoods covered, answers payment questions, and repeats a call button throughout.",
    "task": "Build a landing page for one local service. Include headline, offer, prices or ranges, proof, three objections answered, and one repeated call to action.",
    "questions": [
      {
        "prompt": "What is the main difference between a landing page and a homepage?",
        "options": [
          "Landing pages are longer",
          "A landing page pursues one audience and one action",
          "Homepages have no buttons",
          "Landing pages need no proof"
        ],
        "answer": 1,
        "why": "Focus is the point: one offer, one conversion."
      },
      {
        "prompt": "Where should the first call to action appear?",
        "options": [
          "Only in the footer",
          "In the first screen, beside the offer",
          "After the history section",
          "Hidden in the menu"
        ],
        "answer": 1,
        "why": "Ready visitors should not scroll to act."
      },
      {
        "prompt": "Which section handles hesitation?",
        "options": [
          "Objections answered with prices, guarantee and process",
          "A long company history",
          "Decorative animation",
          "A list of awards only"
        ],
        "answer": 0,
        "why": "Answering cost, trust and process questions removes reasons to leave."
      }
    ],
    "terms": [
      "Landing page",
      "Offer",
      "Conversion",
      "Objection",
      "Proof",
      "Call to action"
    ]
  },
  {
    "id": "website-building-5",
    "courseId": "website-building",
    "module": 5,
    "title": "Build a restaurant or shop website",
    "outcome": "Build a menu or catalogue site with honest prices, availability, search or filtering and a clear ordering path.",
    "minutes": 65,
    "lesson": "Food and retail sites live or die on current information: menu items, prices, availability, opening hours and location. Structure items as data so filtering, searching and totals are computed, not typed repeatedly. State clearly how ordering works and when prices were last updated.",
    "example": "A suya spot site lists items with prices, filters by category, builds a simple order list with a total, and sends the order through WhatsApp. Sold out items are marked instead of silently disappointing customers.",
    "task": "Build a menu page with at least eight items as JavaScript data, category filtering, an order total, and opening hours and location sections.",
    "questions": [
      {
        "prompt": "Why store menu items as data instead of writing each card by hand?",
        "options": [
          "Data looks technical",
          "Filtering and totals can be computed from one source",
          "Handwritten cards load slower always",
          "Search engines require it"
        ],
        "answer": 1,
        "why": "One data source keeps display, filters and totals consistent."
      },
      {
        "prompt": "An item sells out daily by 8pm. Best practice?",
        "options": [
          "Keep advertising it",
          "Mark availability honestly or note typical sell out time",
          "Remove prices",
          "Hide the menu"
        ],
        "answer": 1,
        "why": "Honest availability prevents wasted trips and angry customers."
      },
      {
        "prompt": "A menu only as a scanned PDF image is a problem because?",
        "options": [
          "PDFs are illegal",
          "It is hard to read, search and update on phones",
          "It uses too little data",
          "Customers dislike menus"
        ],
        "answer": 1,
        "why": "Text menus are readable, searchable, accessible and easy to update."
      }
    ],
    "terms": [
      "Catalogue",
      "Menu data",
      "Filter",
      "Availability",
      "Basket total",
      "Opening hours"
    ]
  },
  {
    "id": "website-building-6",
    "courseId": "website-building",
    "module": 6,
    "title": "Forms and lead capture that actually deliver",
    "outcome": "Build accessible forms with validation, spam awareness, privacy care and tested delivery, including a widget embed option.",
    "minutes": 65,
    "lesson": "A lead is a potential customer who shares contact details. Forms must ask only what the business needs, label every field, explain errors clearly and deliver submissions somewhere the owner actually checks. Test delivery end to end, because a form that silently loses enquiries is worse than no form.",
    "example": "A repair shop form asks name, phone, device and fault. Submissions arrive in the owner's email and WhatsApp workflow, and the visitor sees a confirmation with expected reply time.",
    "task": "Build a quote request form with labels, required checks, inline errors and a success message. Test valid, empty and wrong format submissions.",
    "questions": [
      {
        "prompt": "Why ask only necessary fields?",
        "options": [
          "Shorter forms get more completions and hold less sensitive data",
          "Long forms rank higher",
          "Browsers limit fields",
          "Owners dislike reading"
        ],
        "answer": 0,
        "why": "Every extra field costs completions and increases privacy responsibility."
      },
      {
        "prompt": "A form shows 'Success' but nothing reaches the owner. This is?",
        "options": [
          "Fine, visitors feel good",
          "A silent failure that loses customers",
          "A design choice",
          "Only a spelling issue"
        ],
        "answer": 1,
        "why": "Untested delivery is the worst form failure because nobody knows leads are lost."
      },
      {
        "prompt": "What must every input have?",
        "options": [
          "A placeholder only",
          "A visible label connected to the field",
          "An icon",
          "A red border"
        ],
        "answer": 1,
        "why": "Labels help everyone, including screen reader users, and placeholders disappear while typing."
      }
    ],
    "terms": [
      "Lead capture",
      "Validation",
      "Label",
      "Spam",
      "Privacy",
      "Embed"
    ]
  },
  {
    "id": "website-building-7",
    "courseId": "website-building",
    "module": 7,
    "title": "Build a small API app honestly",
    "outcome": "Fetch live data from a public API, handle loading and failure states, and label sample data truthfully when a sandbox is used.",
    "minutes": 65,
    "lesson": "An API lets your page request data from another service, usually as JSON. A small weather or currency app teaches requests, responses and error handling. Be honest about limits: sample rates are not live rates, free tiers have quotas, and secret keys must never sit in public page code.",
    "example": "A weather card for Akure fetches current temperature from a free public API, shows a loading message, and if the network fails, says so instead of showing yesterday's number as current.",
    "task": "Build a weather or currency page with loading, success and error states. Label any sample data as sample, with the date it was taken.",
    "questions": [
      {
        "prompt": "What does fetch return immediately?",
        "options": [
          "The data",
          "A promise that resolves later",
          "An error always",
          "HTML"
        ],
        "answer": 1,
        "why": "Network requests are asynchronous, so code must wait for the response."
      },
      {
        "prompt": "Your currency app uses a typed in rate. You must?",
        "options": [
          "Call it live",
          "Label it sample data with its date",
          "Hide the rate",
          "Charge users"
        ],
        "answer": 1,
        "why": "Presenting sample data as live misleads people making money decisions."
      },
      {
        "prompt": "Why keep secret API keys out of page JavaScript?",
        "options": [
          "Keys slow the page",
          "Anyone can view source and steal the key",
          "Browsers block keys",
          "Keys expire hourly"
        ],
        "answer": 1,
        "why": "Public code is readable by everyone, so secrets need a server side home."
      }
    ],
    "terms": [
      "API",
      "JSON",
      "Fetch",
      "Promise",
      "Rate limit",
      "Sandbox"
    ]
  },
  {
    "id": "website-building-8",
    "courseId": "website-building",
    "module": 8,
    "title": "Accessibility, performance and SEO basics",
    "outcome": "Make pages usable with keyboards and screen readers, fast on slow networks, and findable with honest search basics.",
    "minutes": 65,
    "lesson": "Accessibility means people with different abilities can use your site: semantic HTML, labels, keyboard focus, contrast and alt text. Performance means small images, little JavaScript and fast first paint on cheap phones. SEO basics are clear titles, headings, descriptions and local details, not tricks.",
    "example": "A bakery site fixes grey text on white, adds alt text to bread photos, compresses a 4MB hero image to 180KB, and titles the page 'Bakery in Akure: fresh bread and cakes' instead of 'Home'.",
    "task": "Audit one of your pages: tab through it with a keyboard, check contrast and alt text, compress images, and rewrite its title and meta description.",
    "questions": [
      {
        "prompt": "What does alt text do?",
        "options": [
          "Decorates the page",
          "Describes images for screen readers and failed loads",
          "Speeds hosting",
          "Replaces headings"
        ],
        "answer": 1,
        "why": "Alt text conveys image meaning when the image cannot be seen."
      },
      {
        "prompt": "The biggest performance win on most small sites is?",
        "options": [
          "More animation",
          "Compressing and resizing images",
          "Adding fonts",
          "Longer pages"
        ],
        "answer": 1,
        "why": "Oversized images dominate page weight on mobile data."
      },
      {
        "prompt": "Which page title helps search and humans most?",
        "options": [
          "Home",
          "Bakery in Akure: fresh bread, cakes and pickup",
          "Best best bakery cheap cheap",
          "Untitled"
        ],
        "answer": 1,
        "why": "Specific titles describe content and place without keyword stuffing."
      }
    ],
    "terms": [
      "Accessibility",
      "Semantic HTML",
      "Contrast",
      "Alt text",
      "Performance budget",
      "Meta description"
    ]
  },
  {
    "id": "website-building-9",
    "courseId": "website-building",
    "module": 9,
    "title": "Git and GitHub workflow for client work",
    "outcome": "Use Git branches, small commits and pull requests to build safely, review changes and recover from mistakes.",
    "minutes": 60,
    "lesson": "Git records versions of your project; GitHub hosts the repository for backup, collaboration and deployment. Work on branches, commit small focused changes with clear messages, review through pull requests, and never commit secrets. This workflow protects client work from lost laptops and bad edits.",
    "example": "A student builds a bakery site on a feature branch, commits menu, prices and contact sections separately, opens a pull request, checks the preview, then merges to main for deployment.",
    "task": "Put a project under Git, make three focused commits on a branch, push to GitHub, and open a pull request describing the change and your checks.",
    "questions": [
      {
        "prompt": "What is a commit?",
        "options": [
          "A saved snapshot of a focused change with a message",
          "A website host",
          "A password",
          "A design file"
        ],
        "answer": 0,
        "why": "Commits record history you can inspect and revert."
      },
      {
        "prompt": "Why work on a branch?",
        "options": [
          "Branches are faster",
          "Changes stay separate until reviewed and merged",
          "Main cannot be edited ever",
          "Branches hide secrets"
        ],
        "answer": 1,
        "why": "Branches isolate work in progress from the trusted main version."
      },
      {
        "prompt": "A .env file with an API key should be?",
        "options": [
          "Committed for backup",
          "Listed in .gitignore and never committed",
          "Renamed and committed",
          "Posted in the pull request"
        ],
        "answer": 1,
        "why": "Committed secrets are exposed to everyone with repository access and history."
      }
    ],
    "terms": [
      "Repository",
      "Commit",
      "Branch",
      "Pull request",
      "Merge conflict",
      "Gitignore"
    ]
  },
  {
    "id": "website-building-10",
    "courseId": "website-building",
    "module": 10,
    "title": "Deploy to GitHub Pages, Vercel or Netlify",
    "outcome": "Publish a static site step by step on three common hosts, verify the live result and know how to roll back.",
    "minutes": 65,
    "lesson": "Deployment puts your files on a public server. GitHub Pages suits simple static sites from a repository. Vercel and Netlify add previews, forms or functions and easy custom domains. Whichever you choose, deploy from Git, verify the live address on a phone, and know how to return to the previous version.",
    "example": "A portfolio on GitHub Pages goes live from the main branch. A bakery site on Netlify gets a preview link for every pull request, so the owner approves changes before they reach customers.",
    "task": "Deploy one project to any of the three hosts. Share the live link, test it on your phone with Wi-Fi off, and note how you would roll back.",
    "questions": [
      {
        "prompt": "What must you verify after deploying?",
        "options": [
          "Only that upload finished",
          "The live address loads, links and forms work on a phone",
          "The repository stars",
          "Your laptop preview"
        ],
        "answer": 1,
        "why": "Deployment success means visitors succeed, not that a progress bar finished."
      },
      {
        "prompt": "A preview deployment is useful because?",
        "options": [
          "It hides the site",
          "Changes can be reviewed before reaching the public site",
          "It is faster than production",
          "It replaces testing"
        ],
        "answer": 1,
        "why": "Previews let clients approve exact changes safely."
      },
      {
        "prompt": "Images work locally but 404 live. A likely cause?",
        "options": [
          "File name case or path differs, such as Logo.png versus logo.png",
          "The internet is slow",
          "CSS is too long",
          "The domain is new"
        ],
        "answer": 0,
        "why": "Servers are often case sensitive even when your laptop is not."
      }
    ],
    "terms": [
      "Deployment",
      "Static site",
      "Preview deployment",
      "Build output",
      "Rollback",
      "Environment variable"
    ]
  },
  {
    "id": "website-building-11",
    "courseId": "website-building",
    "module": 11,
    "title": "Domains, DNS and HTTPS without fear",
    "outcome": "Connect a custom domain, set DNS records without breaking email, and confirm HTTPS works for every visitor.",
    "minutes": 60,
    "lesson": "A domain is your address, DNS is the directory that points it to servers, and HTTPS encrypts traffic and proves identity. Connecting a domain means adding the records your host specifies, waiting for propagation, and verifying the secure address, including the www version.",
    "example": "A bakery buys a domain, points it to Netlify with the records provided, keeps its email records untouched, and within hours customers reach the secure address with a padlock.",
    "task": "For a practice or real domain, list its current DNS records, identify which control web and email, and write the exact changes a host would require.",
    "questions": [
      {
        "prompt": "What does DNS do?",
        "options": [
          "Designs pages",
          "Translates domain names to server addresses and services",
          "Writes HTML",
          "Stores images"
        ],
        "answer": 1,
        "why": "DNS records direct web, email and verification traffic."
      },
      {
        "prompt": "Deleting MX records while connecting a website would?",
        "options": [
          "Speed the site",
          "Break the business email",
          "Improve HTTPS",
          "Do nothing"
        ],
        "answer": 1,
        "why": "MX records route email and must be preserved."
      },
      {
        "prompt": "HTTPS mainly provides?",
        "options": [
          "Faster images",
          "Encryption and identity verification",
          "Free hosting",
          "Search ranking guarantees"
        ],
        "answer": 1,
        "why": "HTTPS protects data in transit and proves the site identity."
      }
    ],
    "terms": [
      "Domain",
      "DNS",
      "A record",
      "CNAME",
      "MX record",
      "HTTPS"
    ]
  },
  {
    "id": "website-building-12",
    "courseId": "website-building",
    "module": 12,
    "title": "Handover, pricing and maintenance",
    "outcome": "Price work from scope and time, hand over accounts and documentation cleanly, and offer maintenance with clear boundaries.",
    "minutes": 60,
    "lesson": "Professional delivery includes pricing that covers your time, a handover pack the client can actually use, and maintenance terms that define updates, backups and support. Clear money and ownership conversations at the start prevent resentment at the end.",
    "example": "A student quotes a bakery site with a deposit, two revision rounds and a monthly care plan covering price updates and backups. The owner receives logins, a short guide and renewal dates at handover.",
    "task": "Write a sample quote and handover checklist for a small business site, including deposit, revisions, exclusions, accounts and maintenance options.",
    "questions": [
      {
        "prompt": "Sound pricing starts from?",
        "options": [
          "What a friend charged",
          "Scope, time, skill and risk",
          "The client's car",
          "Pages alone"
        ],
        "answer": 1,
        "why": "Price must cover the actual work and responsibility involved."
      },
      {
        "prompt": "A handover pack should include?",
        "options": [
          "Only the live link",
          "Accounts, guide, renewal dates and support terms",
          "Your personal passwords",
          "Nothing, clients figure it out"
        ],
        "answer": 1,
        "why": "Clients need ownership and operating knowledge, not dependence."
      },
      {
        "prompt": "Scope creep is handled by?",
        "options": [
          "Working free silently",
          "Pricing additions and updating written scope",
          "Arguing at delivery",
          "Removing features secretly"
        ],
        "answer": 1,
        "why": "New work deserves a clear price and agreement before it is built."
      }
    ],
    "terms": [
      "Quote",
      "Deposit",
      "Scope creep",
      "Handover",
      "Maintenance plan",
      "Backup"
    ]
  }
];

export const WEBSITE_DEEP: Record<string, DeepLesson> = {
  "website-building-1": {
    "prerequisites": [
      "Basic HTML pages and links.",
      "You can interview a person and take notes."
    ],
    "sections": [
      {
        "heading": "Ask for the outcome, not the decoration",
        "explanation": "Begin every client conversation with outcomes. Ask what the business sells, who buys it, what visitors should do, and how success will be noticed after launch. 'More calls', 'WhatsApp orders' and 'course registrations' lead to different pages and buttons. Also ask what customers repeatedly ask before buying, because those questions become page content. Record answers in the client's own words, then read them back for correction. If the client cannot name an audience or action, pause and help them decide. Designing before this point only makes an attractive guess that is expensive to change later.",
        "code": "Goal: WhatsApp orders\nAudience: women 25 to 45 in Akure\nMain action: tap Order on WhatsApp\nSuccess sign: weekly order chats",
        "checkpoint": "Write the goal and main action for a barber who wants bookings."
      },
      {
        "heading": "Separate must have, later and not included",
        "explanation": "Scope is the boundary of the work. Sort every request into must have for launch, useful later, and not included in this price. A small bakery may need menu, location and ordering by WhatsApp now, while online payment and customer accounts can wait. This sorting prevents a fixed price quietly growing into a full shop. State who supplies text, prices and photos, and by when, because missing content delays more student projects than coding does. Also record practical limits: budget, deadline, who approves, and whether the client can update pages or needs you for changes.",
        "code": "Must have: menu, prices, location, WhatsApp order\nLater: online payment\nNot included: delivery rider app",
        "checkpoint": "Classify online payment for a bakery launching next week."
      },
      {
        "heading": "Draw the sitemap before the homepage",
        "explanation": "A sitemap lists pages and their parent child relationships. Keep top level navigation short enough for a phone screen, usually five to seven items. Group related pages under clear labels customers use, not internal department names. Every important page should be reachable in a few taps from the homepage, and every page needs a job: inform, prove trust, or convert. If two pages do the same job, merge them. The sitemap also becomes your build checklist and later your testing checklist, so no page is forgotten or built twice under different names.",
        "code": "Home\n  Services\n  Prices\n  Gallery\n  About\n  Contact",
        "checkpoint": "Why is 'Our Departments' weaker navigation than 'Services and Prices'?"
      },
      {
        "heading": "Agree acceptance points while it is cheap",
        "explanation": "Acceptance points are observable conditions that mean the work is done. Examples: the phone number taps to call, prices match the supplied list, the contact form reaches the owner's email, and pages display correctly on a small Android phone. Write them beside the brief, not after delivery when disagreement feels personal. Include content deadlines and the number of revision rounds. When the client later asks for a new feature, you can welcome it as a priced addition instead of arguing about memory. Clear paper at the start is kindness, not distrust.",
        "code": "Done when:\n- Prices match supplied list\n- WhatsApp button opens correct number\n- Form test reaches owner inbox",
        "checkpoint": "Turn 'the site should work well' into two checkable points."
      }
    ],
    "workedExamples": [
      {
        "title": "Brief for a tailor",
        "prompt": "A tailor wants 'a fine website like Instagram'. Find the real brief.",
        "reasoning": [
          "Ask what she sells and how orders arrive now.",
          "She takes measurements in person but sells ready made outfits by WhatsApp.",
          "Prices cause most questions, so prices belong on the site."
        ],
        "solution": "Pages: Home, Styles with prices, Size guide, About, Contact. Excluded: payment, tracking.",
        "result": "Five focused pages.",
        "whyItWorks": "The brief follows how money actually reaches the business."
      },
      {
        "title": "Sitemap for a tutorial centre",
        "prompt": "A centre offers JAMB, WAEC and coding classes and wants registrations.",
        "reasoning": [
          "List visitor jobs: compare classes, check fees, register.",
          "Group class pages under Classes so navigation stays short.",
          "Registration is the conversion page, linked from every class."
        ],
        "solution": "Home, Classes, Fees, Results, Register, Contact.",
        "result": "Parents compare and register easily.",
        "whyItWorks": "Grouping by visitor task keeps navigation shallow and purposeful."
      },
      {
        "title": "Mistake spot and fix: building the homepage first",
        "prompt": "A student spends two weeks on an animated homepage, then learns the client needed online booking.",
        "reasoning": [
          "The mistake is decorating before discovering the main action.",
          "Animation cannot rescue a missing booking flow.",
          "The brief questions would have exposed this in one meeting."
        ],
        "solution": "Write brief and sitemap, rebuild homepage around booking.",
        "result": "Page order and buttons change.",
        "whyItWorks": "Decisions are cheapest before code depends on them."
      }
    ],
    "guided": [
      {
        "prompt": "A suya spot wants menu, delivery app, loyalty and payment on a small budget. Scope the launch.",
        "hints": [
          "Ask which action brings money this month.",
          "Sort requests into must have, later and excluded."
        ],
        "solution": "Must have: menu, prices, location, WhatsApp order. Later: payment, loyalty. Excluded: delivery app.",
        "explanation": "Scope protects budget and still sells."
      }
    ],
    "misconceptions": [
      "A brief is the cheapest place to discover disagreement.",
      "Each page needs a distinct job.",
      "Late content is a schedule risk: name owners and dates."
    ],
    "transfer": "Apply this to a student society event page: goal, audience, one action.",
    "recap": [
      "Start with goal, audience and one main action.",
      "Sort scope into must have, later and excluded.",
      "Keep the sitemap shallow and labelled in customer words.",
      "Write acceptance points before building."
    ],
    "practice": [
      {
        "prompt": "Write a brief for a phone repair shop.",
        "solution": "Goal: walk in repairs. Action: call. Pages: Home, Repairs, Location, Contact."
      },
      {
        "prompt": "A client asks for ten navigation items. Fix it.",
        "solution": "Group under Services, Prices, About, Contact."
      },
      {
        "prompt": "Name three acceptance points for a restaurant site.",
        "solution": "Prices match list, call button dials correctly, hours show."
      },
      {
        "prompt": "Who should supply prices and photos?",
        "solution": "The owner, by an agreed date."
      },
      {
        "prompt": "A new feature appears mid project. Respond how?",
        "solution": "Price it as an addition and update scope first."
      }
    ]
  },
  "website-building-2": {
    "prerequisites": [
      "A sitemap from lesson 1.",
      "Basic HTML headings and paragraphs."
    ],
    "sections": [
      {
        "heading": "Wireframe in grey boxes first",
        "explanation": "A wireframe deliberately removes colour, fonts and photos so attention stays on order and size. Draw boxes for navigation, headline, supporting text, image, proof, prices and the main button. If the page still makes sense in grey, decoration will strengthen it. If it only looks exciting because of a stock photo, the structure is weak. Sketch the phone version first, because most Nigerian visitors arrive on phones with limited data. Desktop can spread the same blocks wider later. Review the wireframe with the client using real labels, and move blocks now while moving costs nothing.",
        "code": "<header>Logo | Menu</header>\n<main>\n  <h1>Fresh bread by 7am</h1>\n  <p>Same day pickup in Akure</p>\n  <a href=\"#order\">Order on WhatsApp</a>\n</main>",
        "checkpoint": "Sketch the first phone screen for a barber booking page."
      },
      {
        "heading": "Hierarchy tells visitors what to read first",
        "explanation": "Visual hierarchy is the order eyes follow: biggest and boldest first, then smaller supporting items. Each page needs one main heading that states the offer plainly, one supporting sentence, and one primary action. Secondary actions should look quieter. When everything is large, red and moving, nothing is important and visitors leave. Use spacing to group related items: a price belongs beside its product, not floating below a banner. Test hierarchy by squinting at the wireframe or showing it for five seconds and asking what the page offers and what to tap next.",
        "code": "<h1>Generator repair in Ibadan</h1>\n<p>Same day home visits. Pay after repair.</p>\n<a class=\"primary\" href=\"tel:+2348000000000\">Call now</a>",
        "checkpoint": "What should a visitor understand within five seconds?"
      },
      {
        "heading": "Write content from customer questions",
        "explanation": "Good page content answers the questions customers ask before paying: what exactly is offered, for whom, at what price, where, how long it takes, and why trust this business. Interview the owner and copy their clearest spoken answers, then edit for brevity. Avoid empty claims like 'best quality services' with no evidence. Replace them with specifics: years operating, areas covered, starting prices, guarantees and real customer words with permission. Write headings that carry meaning alone, because many visitors scan headings only. Every section should end by moving the visitor toward the main action or the next answer.",
        "code": "Instead of: We offer quality services\nWrite: Screen replacement from N15,000,\nfinished in about 40 minutes.",
        "checkpoint": "Rewrite 'We are the best tailors' with one specific proof."
      },
      {
        "heading": "Check the wireframe on a real phone width",
        "explanation": "A layout that works on your laptop may bury the order button below three screens on a phone. Check at about 360 pixels wide: heading readable without zoom, buttons large enough for thumbs, no sideways scrolling, and the main action visible early or repeated after key sections. Keep tap targets separated so visitors do not hit the wrong link. Also plan for slow networks: the wireframe should still communicate if images fail, so headings and prices must be text, not baked into pictures. Fix order and spacing now; responsive code later only implements decisions you make here.",
        "code": "@media (max-width: 600px) {\n  .actions { flex-direction: column; }\n  .actions a { padding: 14px 18px; }\n}",
        "checkpoint": "Why must prices be text rather than part of an image?"
      }
    ],
    "workedExamples": [
      {
        "title": "Bakery homepage wireframe",
        "prompt": "Arrange headline, photo, prices, order button and location for phone visitors.",
        "reasoning": [
          "Visitors decide quickly, so offer and action come first.",
          "Prices answer the next question before ordering.",
          "Location matters last, once interest exists."
        ],
        "solution": "Headline, order button, photo, prices, location, repeated button.",
        "result": "Order matches visitor thinking.",
        "whyItWorks": "Priority order matches the buying decision, not the owner's pride."
      },
      {
        "title": "Rewrite vague copy",
        "prompt": "A cleaning company writes: 'We provide excellent cleaning solutions for all.' Improve it.",
        "reasoning": [
          "Name the customer and place.",
          "Add a specific service and starting price.",
          "End with a clear action."
        ],
        "solution": "'Home cleaning in Lekki from N25,000, supplies included. Book on WhatsApp.'",
        "result": "Fit, price and next step are clear.",
        "whyItWorks": "Specifics replace adjectives and reduce enquiry friction."
      },
      {
        "title": "Mistake spot and fix: placeholder text everywhere",
        "prompt": "A student designs with placeholder paragraphs, then real prices and long service names break every card.",
        "reasoning": [
          "Placeholder text hid real length and meaning.",
          "Cards were sized for fake content, not the business.",
          "The fix is content first, then layout sized to it."
        ],
        "solution": "Insert real text, then adjust cards and allow wrapping.",
        "result": "Design survives delivery.",
        "whyItWorks": "Real content is a design material, not a final filling."
      }
    ],
    "guided": [
      {
        "prompt": "Wireframe a tutoring page where parents must compare subjects, fees and register. List blocks in phone order.",
        "hints": [
          "Start with the offer and who it serves.",
          "Put fees before registration, since cost blocks decisions."
        ],
        "solution": "Headline, subjects, fees, proof, register button, contact.",
        "explanation": "Order: fit, cost, trust, action."
      }
    ],
    "misconceptions": [
      "Wireframes are cheap decision tools.",
      "A beautiful photo cannot replace a missing price or unclear button.",
      "Mobile first solves the hardest layout first."
    ],
    "transfer": "Apply wireframing to a school assignment presentation: headline first, evidence next, action last. Structure before decoration works beyond websites.",
    "recap": [
      "Wireframe layout in grey before colour.",
      "One heading, one supporting line, one primary action.",
      "Write content from real customer questions with specifics.",
      "Check order and tap size at phone width."
    ],
    "practice": [
      {
        "prompt": "Write a headline for a laundry service.",
        "solution": "Laundry returned in 24 hours in Akure, from N500."
      },
      {
        "prompt": "Order these blocks: location, headline, prices, order button.",
        "solution": "Headline, prices, order button, location, with the button repeated after prices."
      },
      {
        "prompt": "Fix the button text 'Submit' on a booking form.",
        "solution": "Book my appointment, naming the outcome of tapping."
      },
      {
        "prompt": "Why show starting prices?",
        "solution": "Visitors judge affordability before messaging."
      },
      {
        "prompt": "A heading is too long for mobile. Two fixes?",
        "solution": "Shorten words, allow wrapping, keep readable size."
      }
    ]
  },
  "website-building-3": {
    "prerequisites": [
      "HTML and CSS layout basics.",
      "At least one small finished project."
    ],
    "sections": [
      {
        "heading": "Proof beats claims every time",
        "explanation": "Employers and clients have seen hundreds of portfolios claiming passion and expertise. What persuades is finished work they can open, tap and inspect. Choose three to five projects that are complete, even if small, over ten abandoned experiments. A working timetable page for your department proves more than a copied shopping app that errors on load. For each project, state the problem, what you personally built, the tools used, and one honest result or lesson. If a project was coursework, label it coursework. Honesty about scope builds the trust that wins first paid work.",
        "code": "<article class=\"project\">\n  <h3>Bakery ordering page</h3>\n  <p>Problem: orders were lost in chats.</p>\n  <a href=\"https://example.com\">View live site</a>\n</article>",
        "checkpoint": "Pick your strongest project. What proof can a visitor check?"
      },
      {
        "heading": "Write each project as a mini case study",
        "explanation": "A case study follows a simple arc: the situation, the challenge, your decisions, and the outcome. Two or three short paragraphs beat a screenshot with a title. Mention a real constraint, such as designing for cheap Android phones or slow network, and how you handled it. That shows engineering judgement, which is what clients pay for. Include one screenshot that shows the actual interface, not a decorative mockup hiding it. End with what you would improve next, because reflection signals growth. Keep claims measurable where possible: load time, pages built, or users helped, only when true.",
        "code": "Situation: Neighbourhood bakery lost orders.\nDecision: One page, prices as text, WhatsApp order.\nOutcome: Owner now receives structured orders.",
        "checkpoint": "What constraint shaped your best project, and how did you respond?"
      },
      {
        "heading": "Layout that survives real phones",
        "explanation": "Portfolio visitors often arrive from WhatsApp on mid range Android phones. Design a single column first: name, role, one line of value, contact button, then projects stacked as cards. Use CSS grid to widen into two or three columns on larger screens. Keep images compressed and sized so the page loads on slow data. Avoid heavy animation libraries for a page whose job is to be read. Test with your browser device toolbar and, better, a real phone. If the contact button needs hunting, the portfolio fails at its main job no matter how stylish it looks.",
        "code": ".projects { display: grid; gap: 16px; }\n@media (min-width: 800px) {\n  .projects { grid-template-columns: 1fr 1fr; }\n}",
        "checkpoint": "Why is the contact button part of the first screen?"
      },
      {
        "heading": "Credibility details and an easy contact path",
        "explanation": "Small details decide whether a visitor trusts you: your real name, city, what work you accept, current availability, and links that open correctly. Show skills grouped by what you can actually deliver, such as HTML, CSS, JavaScript and Git, without percentage bars that mean nothing. Offer one primary contact route, usually email or WhatsApp, and state your typical reply time honestly. Never invent clients, testimonials or years of experience. A student portfolio that is truthful and finished beats a fake agency site, because the first client meeting will test every claim on the page.",
        "code": "<p>Based in Akure. Available for small\nbusiness websites and portfolio pages.</p>\n<a href=\"mailto:you@example.com\">Email me</a>",
        "checkpoint": "Which claim on a typical student portfolio is hardest to defend?"
      }
    ],
    "workedExamples": [
      {
        "title": "Choose three projects",
        "prompt": "You have a copied tutorial app, a departmental timetable, a bakery page and an unfinished game.",
        "reasoning": [
          "Finished and openable beats impressive but broken.",
          "Variety shows range: information page, business site, tool.",
          "Label coursework honestly."
        ],
        "solution": "Show timetable, bakery page and one finished tool.",
        "result": "Three credible projects.",
        "whyItWorks": "Selection itself demonstrates judgement to employers."
      },
      {
        "title": "Write a project card",
        "prompt": "Turn 'Calculator app made with JavaScript' into a case study card.",
        "reasoning": [
          "State who it helps and the problem.",
          "Name a decision, such as keyboard support.",
          "Give a checkable result or lesson."
        ],
        "solution": "'Fee calculator for our department: students enter units and see total fees. I added input checks after classmates entered letters. Live link and code included.'",
        "result": "It shows problem solving.",
        "whyItWorks": "Specifics let a reader imagine hiring you for their problem."
      },
      {
        "title": "Mistake spot and fix: fake expertise",
        "prompt": "A portfolio lists React, Node and AWS as expert, but the owner cannot explain any of them in a call.",
        "reasoning": [
          "Inflated skills collapse under one question.",
          "Trust lost there spreads to honest claims too.",
          "The fix is a shorter, defensible list."
        ],
        "solution": "List HTML, CSS, JavaScript, Git. Label the rest currently learning.",
        "result": "Interviews become holdable conversations.",
        "whyItWorks": "Honest scope is a competitive advantage for beginners."
      }
    ],
    "guided": [
      {
        "prompt": "Your portfolio has no live links because projects sit on your laptop. Fix the evidence problem.",
        "hints": [
          "Deployment is covered later, but plan links now.",
          "Screenshots plus code links are interim proof."
        ],
        "solution": "Publish projects, link live page and code, test on phone.",
        "explanation": "Clickable proof is evidence."
      }
    ],
    "misconceptions": [
      "Skill bars mean nothing. Show work.",
      "A portfolio is never finished, but it must always be presentable.",
      "Copying designs without credit risks embarrassment."
    ],
    "transfer": "Reuse the case study arc in job applications and project reports: situation, challenge, decision, outcome. It is the same storytelling employers reward.",
    "recap": [
      "Finished, openable projects beat long claim lists.",
      "Each project needs problem, role, decision and outcome.",
      "Design phone first with contact visible early.",
      "Keep every claim honest and defensible."
    ],
    "practice": [
      {
        "prompt": "Write your one line introduction.",
        "solution": "Software engineering student in Akure building small business websites."
      },
      {
        "prompt": "A project link returns 404. What do you do before sharing?",
        "solution": "Fix or remove it, retest all links."
      },
      {
        "prompt": "Group these skills honestly: HTML, CSS, one React tutorial.",
        "solution": "Working skills: HTML and CSS. Currently learning: React."
      },
      {
        "prompt": "Why label coursework as coursework?",
        "solution": "Honest expectations, still proves finished work."
      },
      {
        "prompt": "Name two credibility details for your contact section.",
        "solution": "City, work accepted, availability, reply time."
      }
    ]
  },
  "website-building-4": {
    "prerequisites": [
      "Wireframing and content from lesson 2.",
      "A business brief from lesson 1."
    ],
    "sections": [
      {
        "heading": "One audience, one offer, one action",
        "explanation": "A landing page is built for a single campaign or service, unlike a homepage that serves everyone. Decide the audience, the offer and the one action before writing. 'Home cleaning for busy families in Lekki, book a Saturday slot' is testable; 'quality services for all' is not. Every headline, photo and section must support that action. Links that wander to unrelated pages leak visitors, so navigation is often reduced or removed. When a client asks to add three more services, explain that focus is what makes the page convert, and offer separate pages for separate offers.",
        "code": "<h1>Home cleaning in Lekki</h1>\n<p>Trained cleaners, supplies included,\nfrom N25,000 per visit.</p>\n<a href=\"#book\">Book a Saturday slot</a>",
        "checkpoint": "State audience, offer and action for a maths tutor."
      },
      {
        "heading": "Order sections like a sales conversation",
        "explanation": "A reliable order is: offer and action, who it helps, what is included, prices or ranges, proof, process, objections, final action. This mirrors how a good salesperson talks: promise, detail, evidence, reassurance, close. Put starting prices early enough that unqualified visitors leave politely and qualified ones continue with confidence. Show the process in three or four steps so the service feels easy. Repeat the same call to action after major sections rather than inventing new ones. Visitors who decide late should never need to scroll back up to act. Keep wording identical so recognition stays instant.",
        "code": "<section id=\"prices\"><h2>Prices</h2></section>\n<section id=\"proof\"><h2>Customer words</h2></section>\n<a href=\"#book\">Book a Saturday slot</a>",
        "checkpoint": "Why repeat the same action instead of adding new ones?"
      },
      {
        "heading": "Proof and objections do the heavy lifting",
        "explanation": "Visitors hesitate over price, trust, quality and effort. Answer each directly. Proof can be real customer quotes with names and areas, photos of actual work, years operating, or numbers you can defend. Objections deserve plain answers: what if I am not satisfied, how do I pay, how long does it take, which areas do you cover. Never invent testimonials; one discovered fake destroys the page. If the business is new, use honest substitutes: qualifications, a guarantee, a low risk first offer, or photos of the owner at work. Specific honesty converts better than borrowed praise.",
        "code": "<blockquote>They cleaned before my\nmother visited. Booked again.\n<cite>Funmi, Ajah</cite></blockquote>",
        "checkpoint": "Write an honest proof line for a brand new business."
      },
      {
        "heading": "Make acting effortless on a phone",
        "explanation": "Most landing page traffic arrives from WhatsApp, Instagram or search on a phone. The call or WhatsApp button must be large, thumb friendly and present in the first screen. A sticky bottom bar with Call and WhatsApp buttons can help on long pages, provided it never covers content or the form. Use tel links for calls and wa.me links with a prefilled message so the conversation starts with context. Test both on a real phone with the actual number. A brilliant page with a wrong digit in the phone link converts nobody, and the owner will blame the website.",
        "code": "<a href=\"https://wa.me/2348000000000?text=I%20need%20cleaning\">WhatsApp us</a>\n<!-- Replace with the real business number -->",
        "checkpoint": "Why prefill the WhatsApp message text?"
      }
    ],
    "workedExamples": [
      {
        "title": "Generator repair page",
        "prompt": "Build the section order for same day generator repair in Ibadan.",
        "reasoning": [
          "Lead with service, area and speed.",
          "Prices and neighbourhoods qualify visitors.",
          "Process and payment answers remove fear."
        ],
        "solution": "Headline, call button, prices, areas, process, payment answers, final button.",
        "result": "Decide in one scroll.",
        "whyItWorks": "Order follows urgency, cost, then trust."
      },
      {
        "title": "Fix a weak headline",
        "prompt": "'Welcome to our website, we do many things.' Rewrite for a plumber.",
        "reasoning": [
          "Name service and place.",
          "Add speed or guarantee.",
          "Keep it scannable."
        ],
        "solution": "'Plumber in Akure: burst pipes fixed today.'",
        "result": "Fit is instant.",
        "whyItWorks": "Specific promise beats welcome messages."
      },
      {
        "title": "Mistake spot and fix: five competing actions",
        "prompt": "A page pushes call, email, Instagram, newsletter and a shop with equal sized buttons.",
        "reasoning": [
          "Equal buttons force a decision visitors avoid.",
          "The business goal was bookings, not followers.",
          "Secondary routes belong in the footer."
        ],
        "solution": "One repeated Book on WhatsApp button. Social links to footer.",
        "result": "One clear path.",
        "whyItWorks": "Focus reduces hesitation and raises conversions."
      }
    ],
    "guided": [
      {
        "prompt": "A tutor page gets visits but no registrations. Diagnose with section order and objections.",
        "hints": [
          "Check whether price and schedule appear before the form.",
          "Look for unanswered parent fears."
        ],
        "solution": "Move fees and timetable above the form, answer payment questions, repeat register button.",
        "explanation": "Cost, fit and trust first."
      }
    ],
    "misconceptions": [
      "Traffic without conversion usually means unclear offer or hidden action, not ugly colours.",
      "Hiding prices does not create enquiries. It creates exits.",
      "Fake testimonials are fraud, and one screenshot can end a business reputation."
    ],
    "transfer": "Use landing page thinking for a single event or product launch: one audience, one action, proof, objections, repeated action.",
    "recap": [
      "One audience, one offer, one action.",
      "Order sections like a sales conversation.",
      "Proof and objection answers build trust honestly.",
      "Make calling or messaging effortless on phones."
    ],
    "practice": [
      {
        "prompt": "Write a headline for a car wash with pickup service.",
        "solution": "Car wash in Surulere, pickup included, from N4,000."
      },
      {
        "prompt": "Where do starting prices belong?",
        "solution": "Early, so visitors self qualify."
      },
      {
        "prompt": "Name three objections for a home tutor.",
        "solution": "Price, safety, results. Answer each."
      },
      {
        "prompt": "Why reduce navigation on a landing page?",
        "solution": "Extra links leak visitors."
      },
      {
        "prompt": "Test a call button properly. How?",
        "solution": "Tap it on a phone; confirm the number."
      }
    ]
  },
  "website-building-5": {
    "prerequisites": [
      "JavaScript arrays and functions.",
      "Landing page structure from lesson 4."
    ],
    "sections": [
      {
        "heading": "Treat the menu as data, not decoration",
        "explanation": "Write each item once as data: name, category, price and availability. Render cards from that data with JavaScript. When prices change, you edit one place and the page, filters and totals stay consistent. Handwritten cards scattered through HTML invite contradictions, such as two prices for the same jollof rice. Keep prices as numbers, not text with commas, so arithmetic works; format them for display with a currency formatter. This small discipline is the beginning of real application thinking: one source of truth, many views computed from it, and far fewer contradictions to debug later.",
        "code": "const menu = [\n  { name: 'Suya plate', cat: 'Grill', price: 3500, available: true },\n  { name: 'Chapman', cat: 'Drinks', price: 1500, available: false }\n];",
        "checkpoint": "Why store price as 3500 instead of 'N3,500'?"
      },
      {
        "heading": "Filtering and searching help hungry visitors",
        "explanation": "A long menu on a phone needs category filters: Grill, Rice, Drinks, Extras. Filtering is a simple array operation: keep items whose category matches the chosen one, with an All option showing everything. Add search only when the catalogue is large enough to need it. Show the count of results and a friendly empty message when nothing matches, rather than a blank page that looks broken. Keep filter buttons large and clearly show which is active. Test each category, including one with no available items, before delivery, on a small phone screen.",
        "code": "function byCategory(items, cat) {\n  return cat === 'All' ? items : items.filter(i => i.cat === cat);\n}",
        "checkpoint": "What should appear when a filter matches nothing?"
      },
      {
        "heading": "Honest prices, availability and ordering",
        "explanation": "Nothing destroys trust faster than arriving for a price the site promised last year. Show when prices were last updated, mark sold out items, and state delivery areas, minimum order and payment methods plainly. The ordering path must be obvious: add items, see a total, then send the order by WhatsApp or call. Compute totals from data, never type them. If the business cannot update the site, agree who sends price changes and how often. A smaller accurate menu beats a huge stale one, because customers plan money and transport around what you publish.",
        "code": "function total(items) {\n  return items.reduce((sum, i) => sum + i.price * i.qty, 0);\n}",
        "checkpoint": "Who owns price updates after launch, and how often?"
      },
      {
        "heading": "Photos, hours and location that help decisions",
        "explanation": "Use real photos of the actual food or products, compressed so pages load on slow data. Stock photos of foreign dishes mislead customers and invite complaints. Opening hours belong near the top and in the footer, with public holiday changes noted when known. Location should include a recognisable landmark and a map link, because street addresses alone can be hard to follow. Add parking or pickup instructions if they matter. Every detail should answer a question a customer would otherwise phone to ask, freeing the owner during busy service hours.",
        "code": "<p>Open Mon to Sat, 9am to 10pm.\nOpposite the main gate, Akure.</p>\n<a href=\"https://maps.google.com/?q=Akure\">Get directions</a>",
        "checkpoint": "Why is a landmark often better than an address alone?"
      }
    ],
    "workedExamples": [
      {
        "title": "Filter a suya menu",
        "prompt": "From six items across Grill and Drinks, show only Drinks.",
        "reasoning": [
          "Filter keeps items matching the category.",
          "All is a special case returning everything.",
          "Render the filtered list, not the full menu."
        ],
        "solution": "Returns only drinks; render with a count.",
        "result": "Visitors see drinks without scrolling past grills.",
        "whyItWorks": "One data source powers every view consistently."
      },
      {
        "title": "Compute an order total",
        "prompt": "Two suya plates at 3500 and one Chapman at 1500. Compute the total.",
        "reasoning": [
          "Multiply price by quantity per line.",
          "Add line totals: 7000 plus 1500.",
          "Format for display after computing."
        ],
        "solution": "Returns 8500, displayed N8,500.",
        "result": "The customer sees a correct total before ordering.",
        "whyItWorks": "Arithmetic on numbers avoids text parsing errors."
      },
      {
        "title": "Mistake spot and fix: stale prices",
        "prompt": "A shop site still shows last year's prices. Customers arrive angry and the owner blames the developer.",
        "reasoning": [
          "No update owner or schedule was agreed.",
          "Prices lived in many handwritten places.",
          "Trust damage exceeds the cost of updating."
        ],
        "solution": "One data list, updated note, monthly owner changes.",
        "result": "Prices become maintainable and expectations clear.",
        "whyItWorks": "Accuracy is an operational agreement, not only code."
      }
    ],
    "guided": [
      {
        "prompt": "A provisions shop wants 200 products online but updates prices weekly on paper. Advise a sustainable scope.",
        "hints": [
          "Match scope to update capacity.",
          "Start with categories and best sellers."
        ],
        "solution": "Launch with categories, 30 best sellers with prices, WhatsApp ordering and a weekly update routine. Expand only when updates stay current.",
        "explanation": "A maintainable catalogue beats an abandoned mega store."
      }
    ],
    "misconceptions": [
      "A PDF menu is not a website menu. Text is searchable, readable and updatable.",
      "Sold out items should be marked, not hidden silently or advertised falsely.",
      "Totals must be computed from data, never typed by hand."
    ],
    "transfer": "The same data first approach powers course lists, property listings and job boards: one source, filtered views, computed summaries.",
    "recap": [
      "Store items once as structured data.",
      "Filters and totals are computed from that data.",
      "Honest prices and availability protect trust.",
      "Real photos, hours and landmarks answer customer questions."
    ],
    "practice": [
      {
        "prompt": "Write one menu item as data.",
        "solution": "{ name: 'Jollof rice', cat: 'Rice', price: 2000, available: true }"
      },
      {
        "prompt": "Filter items cheaper than 2000.",
        "solution": "items.filter(i => i.price < 2000) returns only affordable items."
      },
      {
        "prompt": "Total for three items at 1200 each?",
        "solution": "3600, computed as price times quantity summed over lines."
      },
      {
        "prompt": "An item is sold out. Show what?",
        "solution": "The item greyed or labelled Sold out, with ordering disabled for it."
      },
      {
        "prompt": "Why compress food photos?",
        "solution": "Smaller files load on slow mobile data, so hungry visitors actually see the menu."
      }
    ]
  },
  "website-building-6": {
    "prerequisites": [
      "HTML forms and basic JavaScript.",
      "A landing page from lesson 4."
    ],
    "sections": [
      {
        "heading": "Ask only what the next step needs",
        "explanation": "Every field is a small tax on completion. A quote form needs name, phone, service and a short description. It does not need date of birth, home address or BVN, and asking for sensitive identifiers is dangerous and destroys trust. Decide what the owner will do with each answer; if no action follows, delete the field. Mark required fields clearly and keep optional ones rare. On phones, use the right input types so the correct keyboard appears: tel for phone, email for email. Short, purposeful forms respect visitors' time and data, and they collect less information to protect.",
        "code": "<label for=\"phone\">Phone number</label>\n<input id=\"phone\" name=\"phone\" type=\"tel\"\n  autocomplete=\"tel\" required>",
        "checkpoint": "Which fields would you cut from a typical quote form?"
      },
      {
        "heading": "Labels, errors and confirmation people understand",
        "explanation": "Connect every label to its input with for and id, so tapping the label focuses the field and screen readers announce it. Validate on submit and beside the field, with messages that say how to fix the problem: 'Enter a phone number with at least 10 digits' beats 'Invalid input'. Never clear the whole form after one error. After success, show a confirmation naming what happens next and when: 'We reply within one working day.' Also handle failure honestly with a phone number fallback. A visitor who cannot submit should still reach the business another way.",
        "code": "function validPhone(value) {\n  const digits = value.replace(/\\D/g, '');\n  return digits.length >= 10 && digits.length <= 15;\n}",
        "checkpoint": "Write an error message that tells the visitor how to fix it."
      },
      {
        "heading": "Delivery, spam and privacy are the real work",
        "explanation": "A form is only finished when a test submission reaches the owner and the owner knows where to look. Decide the destination: email inbox, spreadsheet, CRM or WhatsApp workflow, and test it with real data. Expect spam bots; use the platform's spam protection or a honeypot field rather than making humans solve puzzles. Tell visitors why you collect details and never sell or share leads. Store submissions somewhere access controlled, not in a public sheet. Check the spam folder during testing, because first form emails often land there and owners conclude the site is broken.",
        "code": "Test checklist:\n1. Submit as a visitor\n2. Confirm owner receives it\n3. Reply to the lead\n4. Check spam folder",
        "checkpoint": "Why test delivery with the owner watching?"
      },
      {
        "heading": "Embed a widget when building forms is too much",
        "explanation": "Sometimes a ready made widget is faster than building and maintaining form plumbing. Widgetflow, lead capture widgets for websites, at widgetflow.co, is one option: create a widget there, copy the embed code it gives you, and paste it into your page where the widget should appear. Use the exact code from your own dashboard, never copy an embed from a random tutorial, because it would send leads to someone else. After embedding, submit a test lead and confirm it arrives in the right account. Keep a visible phone or WhatsApp fallback beside any widget.",
        "code": "<!-- Paste the embed code from your own\n     Widgetflow dashboard here -->\n<p>Prefer to talk? <a href=\"tel:+2348000000000\">Call us</a></p>",
        "checkpoint": "Why must embed code come from your own account?"
      }
    ],
    "workedExamples": [
      {
        "title": "Design a quote form",
        "prompt": "A tailor needs enquiries for outfits. Choose fields.",
        "reasoning": [
          "Owner needs contact, style interest and timing.",
          "Measurements come later, in person.",
          "Budget range helps qualify politely."
        ],
        "solution": "Name, phone, outfit type, date needed, optional message.",
        "result": "Useful enquiries, easy follow up.",
        "whyItWorks": "Fields match the next business action."
      },
      {
        "title": "Validate a phone number",
        "prompt": "Check '0803 123 4567' and '123' with the digit rule.",
        "reasoning": [
          "Strip non digits first.",
          "Count digits: 11 passes, 3 fails.",
          "Show a fixable error for the failure."
        ],
        "solution": "True for the first, false for the second, with a fixable message.",
        "result": "Formatting does not block customers.",
        "whyItWorks": "Counting digits is kinder than demanding one format."
      },
      {
        "title": "Mistake spot and fix: the mailto form",
        "prompt": "A form uses a mailto action. On many phones it opens an empty email app and enquiries vanish.",
        "reasoning": [
          "Mailto depends on visitor email setup.",
          "Nothing is stored or confirmed.",
          "The owner sees silence and blames marketing."
        ],
        "solution": "Use a real form service or widget, test delivery, add confirmation.",
        "result": "Enquiries arrive; visitors know it worked.",
        "whyItWorks": "Delivery must be engineered and tested, not assumed."
      }
    ],
    "guided": [
      {
        "prompt": "A school enquiry form asks 18 questions and gets almost no submissions. Redesign it.",
        "hints": [
          "Keep what admissions needs for a first reply.",
          "Move detail to the follow up call."
        ],
        "solution": "Name, phone, class, optional message. Validate and confirm delivery.",
        "explanation": "More completions, enough detail."
      }
    ],
    "misconceptions": [
      "Placeholder text is not a label. It vanishes while typing.",
      "Success messages without tested delivery are fiction.",
      "Never collect BVN, passwords or card details in a general enquiry form."
    ],
    "transfer": "Lead capture thinking applies to event registrations and waitlists: minimal fields, clear errors, tested delivery, honest confirmation.",
    "recap": [
      "Ask only what the next step needs.",
      "Label fields and explain errors fixably.",
      "Test delivery to the owner end to end.",
      "Embed code must come from your own account."
    ],
    "practice": [
      {
        "prompt": "Write a label and tel input for WhatsApp number.",
        "solution": "<label for=\"wa\">WhatsApp number</label> <input id=\"wa\" type=\"tel\" required>"
      },
      {
        "prompt": "Is '08031234567' valid by the digit rule?",
        "solution": "Yes. It has 11 digits, within the 10 to 15 range."
      },
      {
        "prompt": "A form asks for BVN for a quote. Your response?",
        "solution": "Remove it. It is sensitive, unnecessary and destroys trust."
      },
      {
        "prompt": "Name two spam defences that spare humans.",
        "solution": "Platform filtering and a hidden honeypot field."
      },
      {
        "prompt": "Write a success message with next steps.",
        "solution": "Received. We reply on WhatsApp within one working day."
      }
    ]
  },
  "website-building-7": {
    "prerequisites": [
      "JavaScript functions and objects.",
      "Basic understanding of URLs."
    ],
    "sections": [
      {
        "heading": "Requests, responses and JSON",
        "explanation": "When your page needs weather, it sends an HTTP request to an API address and receives a response, usually JSON: structured text with named fields. Your code reads the fields it needs and ignores the rest. Read the API documentation for the exact address, required parameters and response shape before coding, and inspect a real response in the browser. Never guess field names. A free weather service such as Open-Meteo needs no key for basic use, which suits learning. Coordinates for Akure are about latitude 7.25 and longitude 5.19, passed as query parameters in the address.",
        "code": "const url = 'https://api.open-meteo.com/v1/forecast'\n  + '?latitude=7.25&longitude=5.19'\n  + '&current=temperature_2m';",
        "checkpoint": "Why inspect a real response before writing parsing code?"
      },
      {
        "heading": "Async code and the four states",
        "explanation": "Fetch is asynchronous: the request travels while your page stays responsive, and a promise represents the future result. Use async and await to write the flow clearly, wrapped in try and catch. Every API screen has four states: loading, success, empty and error. Show a loading message immediately, replace it with data on success, explain empty results, and on error say what failed and offer retry. Check response.ok before parsing, because a 404 or 500 response still resolves the promise. Skipping states produces the classic beginner bug: a blank page that might be loading forever.",
        "code": "async function loadWeather() {\n  const res = await fetch(url);\n  if (!res.ok) throw new Error('Request failed');\n  const data = await res.json();\n  return data.current.temperature_2m;\n}",
        "checkpoint": "Why does a 500 response still need a manual check?"
      },
      {
        "heading": "Keys, quotas and browser limits",
        "explanation": "Many APIs require a key identifying your account, with quotas such as requests per day. A key placed in page JavaScript is visible to anyone who views source, so paid or secret keys belong on a server that calls the API for you. Browsers also enforce CORS: an API must allow your site's origin, or the browser blocks reading the response. Rate limits mean your app should cache results briefly and avoid refetching on every keystroke. Read the terms: some free tiers forbid commercial use. Designing within limits is part of building honestly, not an afterthought.",
        "code": "// Public demo key: fine in a classroom.\n// Paid secret key: keep on a server,\n// never in page JavaScript.",
        "checkpoint": "What happens when your app exceeds a daily quota?"
      },
      {
        "heading": "Sandbox honesty: sample data is not live data",
        "explanation": "In class you may use sample or sandbox data because live services need accounts or payment. That is fine for learning, provided the page says so plainly: 'Sample rate for practice, checked on 13 December, not for real transactions.' Currency conversion maths is still worth learning: multiply amount by rate, and divide to convert back. What is not acceptable is dressing sample numbers as live market data, especially where people might send money based on them. The same honesty applies to fake users, fake reviews and demo dashboards. Label the sandbox, teach the skill, protect the visitor.",
        "code": "function convert(amount, rate) {\n  return amount * rate;\n}\n// Sample rate only: label it on the page.",
        "checkpoint": "Write a sample data label for a currency converter."
      }
    ],
    "workedExamples": [
      {
        "title": "Read a weather response",
        "prompt": "The response contains current.temperature_2m of 31.4. Display it.",
        "reasoning": [
          "Check the request succeeded first.",
          "Read the nested field by its documented name.",
          "Round sensibly and add the unit."
        ],
        "solution": "Show 'Akure now: 31 degrees' with fetch time.",
        "result": "Current conditions, with context.",
        "whyItWorks": "Documented field names and units prevent nonsense displays."
      },
      {
        "title": "Convert currency with a sample rate",
        "prompt": "Convert 50 dollars at a sample rate of 1550 naira per dollar.",
        "reasoning": [
          "Multiply amount by rate.",
          "50 times 1550 equals 77500.",
          "Label the rate as sample with its date."
        ],
        "solution": "N77,500 at sample rate, marked not live.",
        "result": "The maths is correct and the claim is honest.",
        "whyItWorks": "Labelling separates learning data from market data."
      },
      {
        "title": "Mistake spot and fix: assuming success",
        "prompt": "Code reads data.current.temperature_2m without checking errors. On a bad network the page breaks silently.",
        "reasoning": [
          "Fetch can fail or return an error status.",
          "Unchecked field access throws and stops rendering.",
          "Visitors see a blank card with no explanation."
        ],
        "solution": "Try/catch, check response.ok, show a retry message.",
        "result": "Clear failure message.",
        "whyItWorks": "Error states are part of the feature, not polish."
      }
    ],
    "guided": [
      {
        "prompt": "Your weather app works on campus Wi-Fi but shows nothing on a student's phone data. Debug the states.",
        "hints": [
          "Slow networks expose missing loading states.",
          "Check error handling and message clarity."
        ],
        "solution": "Add loading and retry error states; confirm CORS allows your site.",
        "explanation": "Feedback, not blankness."
      }
    ],
    "misconceptions": [
      "A sandbox or sample rate presented as live data is deception.",
      "Secret keys in public JavaScript are public, whatever the variable is named.",
      "Blank screens usually mean missing loading and error states."
    ],
    "transfer": "API thinking transfers to payment, maps and messaging integrations: documented requests, checked responses, quotas and honest failure messages.",
    "recap": [
      "Inspect real JSON before parsing it.",
      "Handle loading, success, empty and error states.",
      "Respect keys, quotas, CORS and terms.",
      "Label sample data as sample, always."
    ],
    "practice": [
      {
        "prompt": "Convert 20 dollars at sample rate 1500.",
        "solution": "30000 naira at the sample rate, labelled as sample data."
      },
      {
        "prompt": "Convert 31000 naira back at sample rate 1550.",
        "solution": "20 dollars, by dividing 31000 by 1550."
      },
      {
        "prompt": "Write a loading message for weather.",
        "solution": "Loading current weather for Akure, please wait."
      },
      {
        "prompt": "Why check response.ok?",
        "solution": "Error statuses still resolve fetch, so ok separates success from failure."
      },
      {
        "prompt": "Where does a paid API key belong?",
        "solution": "On a server you control, never in public page code."
      }
    ]
  },
  "website-building-8": {
    "prerequisites": [
      "HTML structure and CSS basics.",
      "A page you built earlier to audit."
    ],
    "sections": [
      {
        "heading": "Semantic HTML is accessibility groundwork",
        "explanation": "Use elements for their meaning: header, nav, main, headings in order, lists for lists, and button for actions. A clickable div cannot be reached by keyboard, announces nothing useful to a screen reader, and breaks expectations. Real buttons and links work with keyboards, touch and assistive tools for free. Keep one h1, then h2 sections in order. Visible focus outlines show keyboard users where they are; never remove them without a clear replacement. These choices cost nothing at build time and are painful to retrofit, so semantic structure is a habit, not a final audit task.",
        "code": "<button id=\"menuBtn\" aria-expanded=\"false\">\n  Menu\n</button>\n<nav id=\"mainNav\" hidden>...</nav>",
        "checkpoint": "Why is a div with a click handler a poor button?"
      },
      {
        "heading": "Contrast, labels and touch targets",
        "explanation": "Text must contrast strongly with its background: light grey on white fails many readers, especially outdoors on cheap screens. Aim for a contrast ratio of at least 4.5 to 1 for normal text, and check with a free contrast tool. Label every form field, describe meaningful images with alt text, and leave decorative images with empty alt so screen readers skip them. Make tap targets at least about 44 pixels tall with space between them. Never communicate by colour alone: a sold out item needs the words Sold out, not only red text. These details decide whether real customers can order.",
        "code": "<img src=\"bread.jpg\" width=\"800\" height=\"600\"\n  alt=\"Fresh loaves on the bakery shelf\"\n  loading=\"lazy\">",
        "checkpoint": "Write alt text for a photo of a tailor measuring a client."
      },
      {
        "heading": "Performance on real Nigerian networks",
        "explanation": "Many visitors use mid range Android phones on congested mobile data. Every megabyte costs them time and money. Compress and resize images to the size displayed, prefer modern formats where supported, and lazy load images below the first screen. Limit fonts to one family with few weights, and question every JavaScript library: a menu toggle does not need a framework. Set width and height on images so layout does not jump while loading. Test with browser throttling at slow 4G and aim for readable content within a few seconds. Speed is a feature customers feel immediately.",
        "code": "Budget for a small site:\n- Hero image under 200KB\n- Total page under 1MB\n- One font family, two weights",
        "checkpoint": "Which asset would you shrink first on a 4MB homepage?"
      },
      {
        "heading": "SEO basics without tricks",
        "explanation": "Search engines match pages to questions. Help them with a unique descriptive title, a meta description that invites the click, headings that reflect real content, and text that answers customer questions in their words. For local businesses, name the city and neighbourhood naturally, keep hours and phone consistent, and claim the free business profile on search and maps. Descriptive file names and alt text help images. Avoid keyword stuffing, copied text and fake reviews; they can harm rankings and trust. Measure with free search console tools after launch, then improve pages people actually visit.",
        "code": "<title>Bakery in Akure: Fresh Bread and Cakes</title>\n<meta name=\"description\" content=\"Fresh bread\nand cakes in Akure. Order for pickup today.\">",
        "checkpoint": "Write a title and description for a plumber in Ibadan."
      }
    ],
    "workedExamples": [
      {
        "title": "Fix a fake button",
        "prompt": "A menu opens from a clickable div. Keyboard users cannot reach it.",
        "reasoning": [
          "Replace div with a real button element.",
          "Toggle aria-expanded as state changes.",
          "Keep a visible focus style."
        ],
        "solution": "Real button, aria-expanded updated, nav toggled.",
        "result": "Everyone can open the menu.",
        "whyItWorks": "Native elements carry behaviour and meaning for free."
      },
      {
        "title": "Shrink a heavy hero image",
        "prompt": "A homepage hero photo is 4MB and loads in 12 seconds on mobile data.",
        "reasoning": [
          "Resize to display width, about 1200 pixels.",
          "Compress to roughly 180KB.",
          "Add width, height and lazy loading where suitable."
        ],
        "solution": "Text appears quickly on slow networks.",
        "result": "Visitors see the offer before giving up.",
        "whyItWorks": "Images are usually the largest, easiest performance win."
      },
      {
        "title": "Mistake spot and fix: keyword stuffing",
        "prompt": "A page repeats 'best bakery Akure cheap bakery Akure' in every sentence.",
        "reasoning": [
          "It reads badly for humans.",
          "Search engines may penalise manipulation.",
          "It answers no customer question."
        ],
        "solution": "Rewrite naturally with services, prices, location, hours.",
        "result": "Persuasive and findable.",
        "whyItWorks": "Honest content is the durable SEO strategy."
      }
    ],
    "guided": [
      {
        "prompt": "Audit a page where form labels are missing, text is pale grey and images have no alt text. Prioritise fixes.",
        "hints": [
          "Fix what blocks task completion first.",
          "Labels and contrast affect every visitor."
        ],
        "solution": "Labels first, contrast second, alt text, keyboard retest.",
        "explanation": "Far more customers can use it."
      }
    ],
    "misconceptions": [
      "Accessibility is not a plugin you add at the end. It is structure and habits.",
      "A perfect Lighthouse score does not guarantee real users succeed. Test with people and keyboards.",
      "SEO tricks age badly. Clear, honest, local content endures."
    ],
    "transfer": "These habits transfer to documents and slides: headings in order, readable contrast, described images and descriptive titles.",
    "recap": [
      "Semantic HTML gives keyboard and screen reader support.",
      "Contrast, labels and target size decide usability.",
      "Compress images and budget page weight.",
      "Titles and local details beat SEO tricks."
    ],
    "practice": [
      {
        "prompt": "Write alt text for a generator repair photo.",
        "solution": "Technician testing a repaired generator in Ibadan."
      },
      {
        "prompt": "Fix pale grey text on white.",
        "solution": "Darken the text colour until contrast reaches at least 4.5 to 1."
      },
      {
        "prompt": "Name three performance cuts for a heavy page.",
        "solution": "Compress images, drop unused libraries, and limit font weights."
      },
      {
        "prompt": "Write a meta description for a tutoring centre.",
        "solution": "JAMB and WAEC classes in Akure, small groups, weekly tests."
      },
      {
        "prompt": "Why keep focus outlines visible?",
        "solution": "Keyboard users need to see which element is currently selected."
      }
    ]
  },
  "website-building-9": {
    "prerequisites": [
      "Basic command line use.",
      "A project folder to version."
    ],
    "sections": [
      {
        "heading": "Repositories and focused commits",
        "explanation": "A repository is your project folder plus its recorded history. Initialise Git once, then commit in small focused steps: add menu section, fix phone link, compress hero image. Each message states what changed and why, so future you can understand the history. Small commits make review easy and let you revert one bad change without losing a day of work. Commit when a piece works, not only at midnight before delivery. Check git status before committing so stray files, screenshots and secrets do not sneak in. History is a safety net only if it is clean and frequent.",
        "code": "git init\ngit add index.html styles.css\ngit commit -m \"Add menu section with prices\"\ngit status",
        "checkpoint": "Write a commit message for fixing a wrong phone number."
      },
      {
        "heading": "Branches and pull requests",
        "explanation": "Main should always hold the version you would happily deploy. New work happens on a branch named for its purpose, such as feature/booking-form. When the work is ready, push the branch and open a pull request on GitHub describing what changed, why, and how you tested it. Review your own diff first; you will catch debug code and typos. A teammate or mentor can comment before merging. After merge, delete the branch. This rhythm keeps experiments safe, makes client changes reviewable, and gives every release a clear record.",
        "code": "git switch -c feature/booking-form\n# build, commit, then:\ngit push -u origin feature/booking-form",
        "checkpoint": "What belongs in a pull request description?"
      },
      {
        "heading": "Ignore secrets and junk from day one",
        "explanation": "A .gitignore file lists paths Git must never track: .env files with keys, node_modules, operating system junk and large raw media. Create it before your first commit, because removing a secret from history later is painful and the secret must be treated as exposed. Use example config files with placeholder values to show teammates what variables exist without sharing real ones. Never paste keys into issues, pull requests or chat. If a secret is committed, rotate it immediately: change the key at the provider, then clean history. Prevention is one small file; cure is a security incident.",
        "code": "# .gitignore\n.env\nnode_modules/\n.DS_Store\n*.log",
        "checkpoint": "Why rotate a key even after deleting the commit?"
      },
      {
        "heading": "Conflicts, recovery and releases",
        "explanation": "A merge conflict means two branches changed the same lines. Read both versions, decide the correct combined result, edit, test and commit the resolution. Conflicts are normal teamwork, not failure. For recovery, git log shows history and git revert safely undoes a commit with a new commit, which suits shared branches. Tag releases such as v1.0 when a client site launches, so you can return to exactly what shipped. Before risky changes, ensure work is committed and pushed. The rule that saves careers: never force push to main, and never experiment on the only copy.",
        "code": "git log --oneline\ngit revert HEAD\ngit tag v1.0",
        "checkpoint": "When would you revert instead of rewriting history?"
      }
    ],
    "workedExamples": [
      {
        "title": "Commit a bakery site in steps",
        "prompt": "You built menu, prices and contact in one afternoon. Commit them well.",
        "reasoning": [
          "Group related files per feature.",
          "Write messages stating change and reason.",
          "Check status before each commit."
        ],
        "solution": "Three commits: Add menu section, Add price list from owner, Add contact and hours footer.",
        "result": "History reads like the story of the build.",
        "whyItWorks": "Focused commits ease review and rollback."
      },
      {
        "title": "Resolve a price conflict",
        "prompt": "Two branches change suya plate price to 3500 and 4000. Resolve it.",
        "reasoning": [
          "Ask the owner which price is current.",
          "Edit the file to the agreed value.",
          "Test totals, then commit the resolution."
        ],
        "solution": "Keep 4000 after owner confirmation, remove conflict markers, verify the menu total, commit.",
        "result": "One correct price survives with a clear record.",
        "whyItWorks": "Conflicts need human decisions, not coin flips."
      },
      {
        "title": "Mistake spot and fix: committing secrets",
        "prompt": "A student commits .env with a payment key to a public repository.",
        "reasoning": [
          "The key is exposed to anyone, including scanners.",
          "Deleting the file does not erase history.",
          "The key must be rotated at the provider."
        ],
        "solution": "Rotate the key immediately, add .env to .gitignore, remove it from tracking, and use placeholders in examples.",
        "result": "Damage is contained and future commits stay clean.",
        "whyItWorks": "Secrets safety is prevention plus fast rotation."
      }
    ],
    "guided": [
      {
        "prompt": "A client asks for urgent price changes while you are mid feature on main. Plan a safe workflow.",
        "hints": [
          "Protect main as deployable.",
          "Branch the urgent fix separately."
        ],
        "solution": "Commit or stash feature work, branch fix/prices from main, change and test prices, merge and deploy, then return to the feature branch.",
        "explanation": "Urgent work ships without half finished features."
      }
    ],
    "misconceptions": [
      "Git is not only backup. It is reviewable, reversible history.",
      "Committing everything with message 'update' destroys the value of history.",
      "Public repositories must be treated as public forever, including deleted secrets."
    ],
    "transfer": "The same branch and review rhythm scales from student projects to company teams and open source contributions.",
    "recap": [
      "Commit small, focused, described changes.",
      "Branch, review by pull request, then merge.",
      "Ignore secrets before the first commit.",
      "Resolve conflicts by decision and retest."
    ],
    "practice": [
      {
        "prompt": "Write a branch name for adding online booking.",
        "solution": "feature/online-booking"
      },
      {
        "prompt": "What goes in .gitignore first?",
        "solution": ".env, node_modules and operating system junk files."
      },
      {
        "prompt": "Undo a bad shared commit safely.",
        "solution": "Use git revert to create a new commit that reverses it."
      },
      {
        "prompt": "Write a pull request summary line.",
        "solution": "Adds booking form with phone validation; tested valid and invalid numbers on mobile."
      },
      {
        "prompt": "Why tag v1.0 at launch?",
        "solution": "It marks exactly what shipped, so you can return to it later."
      }
    ]
  },
  "website-building-10": {
    "prerequisites": [
      "Git and GitHub workflow from lesson 9.",
      "A finished static project."
    ],
    "sections": [
      {
        "heading": "Know what you are deploying",
        "explanation": "A static site is HTML, CSS, JavaScript and images served as files. If your project has a build step, the host runs a build command and publishes the output folder, often dist or build. Most deployment failures come from publishing the wrong folder, wrong file paths, or case mismatched names. Keep an index.html at the published root. Use relative paths for local assets so the site works under any domain. Decide settings before clicking: source branch, build command if any, publish directory, and environment variables. Hosts change their dashboards over time, so follow the labels in front of you and current official docs.",
        "code": "Static project:\nindex.html  styles.css  app.js  images/\nPublish directory: project root (.)",
        "checkpoint": "Why do relative asset paths survive domain changes?"
      },
      {
        "heading": "GitHub Pages step by step",
        "explanation": "Push your project to a GitHub repository with index.html at the root or in a docs folder. In the repository, open Settings, then Pages. Choose deploy from a branch, select main and the folder containing index.html, and save. GitHub builds and shows your address, typically username.github.io/repository. Wait for the deployment to finish, then open the live address and test navigation, images and forms on your phone. Remember Pages serves static files only: no server code, no secret keys, and form handling needs an external service or widget. Every push to the chosen branch republishes, so protect main.",
        "code": "git add .\ngit commit -m \"Publish portfolio\"\ngit push origin main\n# Then: Settings > Pages > main branch",
        "checkpoint": "What can GitHub Pages not run for you?"
      },
      {
        "heading": "Vercel step by step",
        "explanation": "Create a Vercel account and import your GitHub repository. Vercel detects common frameworks; for a plain static site, accept the defaults and confirm the output directory is the folder containing index.html. Add any environment variables in project settings, never in code. Deploy, then open the production address and test thoroughly. Each pull request gets a preview address you can send to a client for approval before merging. Merging to main updates production. If a release breaks, use the deployments list to promote a previous good deployment while you fix the code. Keep the production domain and settings documented for handover.",
        "code": "Import repo > confirm framework and output\n> add environment variables > Deploy\n> test production address on a phone",
        "checkpoint": "Why send clients preview links instead of screenshots?"
      },
      {
        "heading": "Netlify step by step and verifying live",
        "explanation": "Sign up to Netlify and add a site by importing your Git repository. Set the build command if your project needs one, and the publish directory to the folder with index.html. Deploy and test the generated address. Netlify also offers drag and drop deploys for quick tests, but Git based deploys give history, previews and rollback, so prefer them for client work. Whichever host you used, finish with live checks: homepage, every nav link, images, form test submission, phone layout and the exact address you will share. Deployment is done when a stranger's phone succeeds, not when your dashboard turns green.",
        "code": "# netlify.toml (only if needed)\n[build]\n  publish = \".\"\n  # command = \"npm run build\"",
        "checkpoint": "List four live checks after any deployment."
      }
    ],
    "workedExamples": [
      {
        "title": "Choose a host",
        "prompt": "A student portfolio, then a bakery site needing client previews. Choose hosts.",
        "reasoning": [
          "Portfolio is static and already on GitHub.",
          "Bakery needs preview approval and easy forms.",
          "Both need rollback and custom domain later."
        ],
        "solution": "Portfolio: Pages. Bakery: Netlify or Vercel previews.",
        "result": "Each site gets the simplest host that fits.",
        "whyItWorks": "Match host features to project needs, not fashion."
      },
      {
        "title": "Fix live 404 images",
        "prompt": "Images show locally but break live. The file is Logo.PNG, code says logo.png.",
        "reasoning": [
          "Servers often treat case as different names.",
          "Local systems may hide the mismatch.",
          "Rename consistently and redeploy."
        ],
        "solution": "Rename to logo.png, update references, redeploy, verify.",
        "result": "Images load for every visitor.",
        "whyItWorks": "Case discipline prevents a classic deployment bug."
      },
      {
        "title": "Mistake spot and fix: localhost links",
        "prompt": "A delivered site links to localhost:5500 for its menu page. Customers get errors.",
        "reasoning": [
          "Localhost means the visitor's own device.",
          "Links were copied from development.",
          "Relative paths would have worked everywhere."
        ],
        "solution": "Use relative paths, redeploy, click every link live.",
        "result": "Navigation works.",
        "whyItWorks": "Always test the deployed site, not your preview."
      }
    ],
    "guided": [
      {
        "prompt": "A deployment succeeds but the homepage shows an old version. Diagnose before changing code.",
        "hints": [
          "Check which branch and folder published.",
          "Consider caching and unfinished builds."
        ],
        "solution": "Check latest commit, publish directory, hard refresh.",
        "explanation": "You fix configuration instead of rewriting working code."
      }
    ],
    "misconceptions": [
      "A green dashboard is not proof. Live phone testing is proof.",
      "Drag and drop deploys skip history and rollback. Prefer Git based deploys for clients.",
      "Free tiers have limits. Read them before promising a client anything."
    ],
    "transfer": "Deployment discipline transfers to apps and APIs: known artifact, preview, verification, rollback plan.",
    "recap": [
      "Publish the folder containing index.html.",
      "Pages for simple static, Vercel or Netlify for previews.",
      "Use relative paths and exact file name case.",
      "Verify live on a phone and know rollback."
    ],
    "practice": [
      {
        "prompt": "Where must index.html sit for a static deploy?",
        "solution": "At the root of the published folder."
      },
      {
        "prompt": "Fix the path images/Logo.PNG referenced as logo.png.",
        "solution": "Rename file and reference to the same lowercase name, then redeploy."
      },
      {
        "prompt": "Why prefer Git based deploys for clients?",
        "solution": "History, previews and rollback come free with every change."
      },
      {
        "prompt": "Name two things Pages cannot do.",
        "solution": "Run server code or keep secret keys; forms need an external service."
      },
      {
        "prompt": "A release breaks production. First move?",
        "solution": "Roll back to the previous good deployment, then fix calmly."
      }
    ]
  },
  "website-building-11": {
    "prerequisites": [
      "A deployed site from lesson 10.",
      "Access to a domain or a practice example."
    ],
    "sections": [
      {
        "heading": "Registrar, DNS host and web host are different jobs",
        "explanation": "The registrar sells and renews the domain. The DNS host stores its records. The web host serves the site. They can be one company or three, and confusing them causes most domain panic. Before changing anything, screenshot or export current records, especially email related ones. Note renewal dates and who owns the account: the domain should belong to the business, in an account the owner controls, not trapped in a developer's personal account. A student who registers client domains under their own name creates a hostage situation, however good their intentions. Ownership clarity is professional ethics in practice.",
        "code": "Registrar: owns the name\nDNS host: stores records\nWeb host: serves files",
        "checkpoint": "Why should the client own the domain account?"
      },
      {
        "heading": "Records that point the web address",
        "explanation": "An A record points a name to an IPv4 address; AAAA does the same for IPv6. A CNAME points a name to another hostname, commonly used for www. Your host tells you exactly which records to add for the root domain and www, so copy values carefully and change nothing else. Lower the TTL, the cache lifetime, a day before a planned move so changes spread faster. Propagation is not instant worldwide: some visitors see the new site before others. Check with a DNS lookup tool and patience, not repeated random edits that reset the clock.",
        "code": "# Example only: use your host's values\n@    A      203.0.113.10\nwww  CNAME  your-site.netlify.app",
        "checkpoint": "Why lower TTL before moving a site?"
      },
      {
        "heading": "Protect email and verification records",
        "explanation": "MX records route incoming email. TXT records often verify ownership for search tools, email authentication such as SPF and DKIM, and other services. When connecting a website, add or change only the web records your host specifies. Deleting unfamiliar records to tidy up can silently break email for days. If the host offers to manage DNS by changing nameservers, understand that all records must exist in the new place first. Export the old zone, recreate email and verification records, then switch. After any change, send and receive a test email and confirm the website separately.",
        "code": "dig MX example.com\ndig TXT example.com\ndig A example.com",
        "checkpoint": "Which records must survive a website move untouched?"
      },
      {
        "heading": "HTTPS, redirects and final verification",
        "explanation": "Modern hosts issue free certificates automatically once DNS points correctly, but issuance can take minutes to hours. Wait for the certificate, then force HTTPS so http visitors redirect to the secure address. Decide one canonical version, root or www, and redirect the other to it. Fix mixed content: pages loaded over HTTPS must not load images or scripts over http. Finally verify like a customer: type the bare domain, the www version and the http version on your phone, confirm the padlock and correct site each time, and test the contact form. Record renewal responsibility so the domain never lapses unnoticed.",
        "code": "curl -I https://example.com\ncurl -I http://example.com\n# Expect a redirect to https",
        "checkpoint": "Why redirect one of root or www to the other?"
      }
    ],
    "workedExamples": [
      {
        "title": "Connect a bakery domain",
        "prompt": "The host asks for an A record at root and CNAME for www. Email exists.",
        "reasoning": [
          "Export current records first.",
          "Add only the two web records specified.",
          "Leave MX and TXT untouched."
        ],
        "solution": "Add host values, wait for propagation and certificate, test site and email separately.",
        "result": "Customers reach the secure site and email keeps working.",
        "whyItWorks": "Surgical DNS changes protect existing services."
      },
      {
        "title": "Check propagation",
        "prompt": "Half your testers see the new site, half see the old one an hour after the change.",
        "reasoning": [
          "DNS caches expire at different times.",
          "TTL controls how long old answers persist.",
          "Repeated edits do not speed caches."
        ],
        "solution": "Verify records with dig, confirm correct values, and wait for caches to expire before judging.",
        "result": "Everyone converges on the new site within the TTL window.",
        "whyItWorks": "Propagation is caching behaviour, not failure."
      },
      {
        "title": "Mistake spot and fix: deleting MX records",
        "prompt": "A student deletes all old records to start clean. The site works, business email dies.",
        "reasoning": [
          "MX records routed incoming mail.",
          "Unfamiliar does not mean unused.",
          "Email failure may go unnoticed for days."
        ],
        "solution": "Restore MX and related TXT records from the export, test sending and receiving, and document the zone.",
        "result": "Email returns and future changes become surgical.",
        "whyItWorks": "Never tidy DNS you do not understand."
      }
    ],
    "guided": [
      {
        "prompt": "A client domain shows a security warning after connecting. Work the checklist.",
        "hints": [
          "Check DNS points to the host.",
          "Check certificate issuance and mixed content."
        ],
        "solution": "Confirm records match host instructions, wait for certificate issuance, enable forced HTTPS, fix any http assets, then retest all address versions.",
        "explanation": "Visitors get a padlock instead of a warning."
      }
    ],
    "misconceptions": [
      "Propagation delay is normal. Random extra edits make diagnosis harder.",
      "The domain must belong to the business, not the developer.",
      "HTTPS is expected for every site, not only shops."
    ],
    "transfer": "DNS literacy helps with email setup, verification records and diagnosing why a service cannot be reached.",
    "recap": [
      "Separate registrar, DNS host and web host.",
      "Copy host records exactly, change nothing else.",
      "Preserve MX and TXT email records.",
      "Verify HTTPS and redirects like a customer."
    ],
    "practice": [
      {
        "prompt": "Which record routes incoming email?",
        "solution": "MX records route incoming email to mail servers."
      },
      {
        "prompt": "What does TTL control?",
        "solution": "How long DNS answers are cached before being refreshed."
      },
      {
        "prompt": "Root works, www fails. Likely cause?",
        "solution": "The www CNAME record is missing or wrong."
      },
      {
        "prompt": "Why force HTTPS redirects?",
        "solution": "So every visitor gets the encrypted, verified version automatically."
      },
      {
        "prompt": "Before DNS changes, always do what?",
        "solution": "Export or screenshot all current records, especially email ones."
      }
    ]
  },
  "website-building-12": {
    "prerequisites": [
      "A deployed site with domain from lessons 10 and 11.",
      "The brief and scope habits from lesson 1."
    ],
    "sections": [
      {
        "heading": "Price from scope, time and risk",
        "explanation": "A quote is not a guess or a copy of another student's price. Estimate hours honestly: discovery, design, build, content chasing, revisions, deployment and training. Multiply by a rate that reflects your skill and costs, then add margin for risk and communication. State exactly what is included, what is excluded, and what triggers extra charges. Illustrative numbers only: if a small site takes 20 hours and your rate is N5,000 per hour, the labour base is N100,000 before domain, hosting or copywriting. Cheap quotes that ignore revisions and support lead to resentment and abandoned clients. Price the whole job, not the coding alone.",
        "code": "Illustrative only:\n20 hours x N5,000 = N100,000\nPlus domain and hosting at cost",
        "checkpoint": "Which hidden hours do beginners forget to price?"
      },
      {
        "heading": "Deposits, milestones and revision limits",
        "explanation": "Protect both sides with staged payments: a deposit before work, a milestone at design approval, and the balance at launch. This keeps client commitment real and your cash flow survivable. Define revision rounds, for example two rounds of consolidated feedback, and what counts as a revision versus new scope. Changing a headline is a revision; adding online payment is new scope. Put timelines, content deadlines and late payment terms in writing, even for friendly clients. A short written agreement, signed or confirmed by message, prevents the most common disputes: price, ownership, deadlines and endless changes.",
        "code": "Example structure:\n40% deposit, 30% design approval,\n30% at launch. Two revision rounds.",
        "checkpoint": "Why is a deposit fair to the client too?"
      },
      {
        "heading": "Handover that creates independence",
        "explanation": "Handover means the client can operate without begging you for passwords. Transfer or create accounts in the client's name: domain, hosting, analytics and form destinations. Provide a short guide covering how to request changes, update simple content if applicable, renewal dates and costs, and who to contact for what. Walk through it together and confirm they can log in. Never send passwords in plain chat if a safer transfer exists, and remove your access when the job ends unless maintenance continues. Document where backups live and test restoring one. Independence builds trust and referrals; lock in builds resentment.",
        "code": "Handover pack:\n- Account list and owners\n- Short user guide\n- Renewal dates and costs\n- Backup location and test date",
        "checkpoint": "What must the client be able to do at handover?"
      },
      {
        "heading": "Maintenance plans with clear boundaries",
        "explanation": "Websites need care: price and content updates, backups, security and dependency updates, uptime checks and small fixes. Offer a monthly plan with defined inclusions, response times and exclusions, such as new pages or redesigns priced separately. Track time so the plan stays profitable and fair. Without a plan, agree an hourly rate for ad hoc work and minimum charge. Review analytics and enquiries with the client periodically so the site keeps improving. The goal is a long term professional relationship where the business grows, your income stabilises, and nobody expects unlimited free work at midnight.",
        "code": "Care plan example:\n- Monthly backup and checks\n- Up to 2 hours of updates\n- New features quoted separately",
        "checkpoint": "Why define exclusions in a care plan?"
      }
    ],
    "workedExamples": [
      {
        "title": "Quote a bakery site",
        "prompt": "Estimate 6 hours design, 10 build, 4 revisions and deployment. Rate N5,000 hourly, illustrative.",
        "reasoning": [
          "Add all hours: 20.",
          "Multiply by rate: N100,000 labour base.",
          "Add domain and hosting at cost, state exclusions."
        ],
        "solution": "Quote N100,000 labour plus domain and hosting, with deposit, two revision rounds and exclusions listed.",
        "result": "The client sees what the price buys.",
        "whyItWorks": "Transparent maths makes negotiation about scope, not trust."
      },
      {
        "title": "Handle scope creep",
        "prompt": "Mid build, the owner asks for online payment and delivery tracking.",
        "reasoning": [
          "These were excluded in the brief.",
          "They add cost, risk and testing.",
          "Price them as a phase two addition."
        ],
        "solution": "Welcome the idea, quote it separately with timeline, and keep launch scope unchanged unless they approve the addition.",
        "result": "Launch stays on schedule and extra work is paid.",
        "whyItWorks": "Written scope turns conflict into a choice."
      },
      {
        "title": "Mistake spot and fix: password in chat",
        "prompt": "A developer sends the hosting password in a group chat and keeps sole control of the domain.",
        "reasoning": [
          "Chat passwords leak and persist.",
          "Client does not own their own asset.",
          "Access should be transferred and rotated."
        ],
        "solution": "Move accounts to the client, use a password manager or secure transfer, rotate shared passwords, and document owners.",
        "result": "The business controls its site and access is safer.",
        "whyItWorks": "Ownership and security are part of delivery."
      }
    ],
    "guided": [
      {
        "prompt": "A client wants unlimited changes forever for one small payment. Respond professionally.",
        "hints": [
          "Separate build price from ongoing care.",
          "Offer defined options."
        ],
        "solution": "Explain the build includes two revision rounds, then offer a monthly care plan with defined update hours or an hourly rate for extra work.",
        "explanation": "Expectations become fair for both sides."
      }
    ],
    "misconceptions": [
      "Cheap is not kind if it leads to abandonment. Price sustainable work.",
      "The client must own domain and hosting accounts.",
      "Maintenance without boundaries becomes unlimited free labour."
    ],
    "transfer": "These professional habits apply to freelance design, tutoring and repairs: scope, staged payment, handover and bounded support.",
    "recap": [
      "Price scope, time, skill and risk.",
      "Stage payments and limit revision rounds.",
      "Hand over accounts, guide and renewals.",
      "Sell maintenance with clear boundaries."
    ],
    "practice": [
      {
        "prompt": "Compute 15 hours at N4,000 hourly, illustrative.",
        "solution": "N60,000 labour base, before domain, hosting or extras."
      },
      {
        "prompt": "Deposit on N100,000 at 40 percent?",
        "solution": "N40,000 before work begins."
      },
      {
        "prompt": "Headline change versus new shop: classify.",
        "solution": "Headline change is a revision. A new shop is new scope, quoted separately."
      },
      {
        "prompt": "Name four handover items.",
        "solution": "Account owners, user guide, renewal dates and costs, backup location."
      },
      {
        "prompt": "Write a care plan exclusion.",
        "solution": "New pages, redesigns and new features are quoted separately."
      }
    ]
  }
};
