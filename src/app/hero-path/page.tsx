import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "0 to Hero Path",
  description: "The ordered Lordic Campus path from complete beginner to websites, games, SaaS, MCP servers, company servers and mobile apps, with checkpoints and honest time estimates.",
};

const STAGES = [
  ["Stage 0 · First win", "1 to 2 weeks, 1 hour a day", "Run code with no account, learn phone and file safety, type symbols, read errors, then Python from scratch.", [["/preview", "Runnable sample"], ["/courses/beginner-onramp", "Beginner On-Ramp"], ["/lessons", "Programming I"], ["/coding-lab", "Python exercises"]], "Checkpoint: write a Python program using input, a loop and a function without copying, and explain every line."],
  ["Stage 1 · Think like a programmer", "3 to 5 weeks", "Problem Solving, maths core, data structures and algorithms. Decomposition, patterns, complexity and debugging method.", [["/courses/problem-solving", "Problem Solving Expert"], ["/courses/data-structures", "Data Structures"], ["/courses/algorithms", "Algorithms"], ["/exams", "Exam practice"]], "Checkpoint: solve two-pointer, hash map and sliding window problems timed, and state the complexity out loud."],
  ["Stage 2 · Build websites", "6 to 10 weeks", "HTML, CSS, JavaScript, Tailwind, TypeScript, React and Website Building and Publishing. Ship a portfolio and a client-style site.", [["/courses/html", "HTML Expert"], ["/courses/css", "CSS Expert"], ["/courses/javascript", "JavaScript Expert"], ["/courses/tailwind", "Tailwind Expert"], ["/courses/react", "React Expert"], ["/courses/website-building", "Website Publishing"], ["/ide", "Campus Code IDE"]], "Checkpoint: publish a responsive site with a working form, and pass the React and Tailwind labs."],
  ["Stage 3 · Build games", "3 to 5 weeks", "Canvas, game loop, input, collision, Snake, Breakout, quiz, Python text games and Pygame path.", [["/courses/game-development", "Game Development"], ["/ide", "Game templates"], ["/projects", "Project briefs"]], "Checkpoint: ship one playable game with score, lives, restart and phone controls."],
  ["Stage 4 · Build servers and APIs", "6 to 9 weeks", "Node and Express, Databases Expert, Git and GitHub, cybersecurity. Auth, SQL depth, indexing, transactions and secure APIs.", [["/courses/backend-apis", "Node Expert"], ["/courses/databases-expert", "Databases Expert"], ["/courses/git-github", "Git and GitHub"], ["/courses/cybersecurity-advanced", "Cybersecurity Advanced"], ["/coding-lab/node", "Node labs"]], "Checkpoint: build an authenticated API with a real database, tests, and no tenant or user data leaks."],
  ["Stage 5 · Build a SaaS", "6 to 10 weeks", "Validation, multi-tenancy, roles, billing, webhooks, email, storage, admin, analytics, deployment, pricing and support.", [["/courses/saas-building", "SaaS Building Expert"], ["/coding-lab/saas", "SaaS labs"], ["/exams", "SaaS exam practice"]], "Checkpoint: launch a small SaaS where two workspaces cannot see each other data, billing webhooks are idempotent, and backups restore."],
  ["Stage 6 · Build MCP and company servers", "5 to 8 weeks", "MCP tools, resources and prompts with least-privilege scopes, plus Linux, nginx, Docker, CI/CD, queues, Redis and observability.", [["/courses/mcp-server", "MCP Server Expert"], ["/courses/company-server-devops", "Company Server and DevOps"], ["/coding-lab/mcp", "MCP labs"], ["/coding-lab/devops", "DevOps labs"]], "Checkpoint: connect your MCP server to a client with scoped tools that never expose private data, running on a server you can restore."],
  ["Stage 7 · Scale and design", "4 to 6 weeks", "System design, caching, queues, sharding, consistency, rate limiting and interview designs with tradeoffs.", [["/courses/system-design", "System Design Expert"], ["/courses/sw-architecture", "Software Architecture"], ["/career", "Career workshop"]], "Checkpoint: design a URL shortener, chat feed and payment flow with numbers, failure cases and tradeoffs."],
  ["Stage 8 · Mobile and portfolio", "5 to 8 weeks", "React Native and Expo, offline sync, push, EAS builds and store publishing, then portfolio evidence and job preparation.", [["/courses/mobile-apps", "Mobile App Expert"], ["/projects", "Projects"], ["/career", "Career and portfolio"], ["/peer-review", "Peer review"]], "Checkpoint: build a mobile app that talks to your SaaS API, works offline, and is ready for store review."],
] as const;

export default function HeroPath() {
  return (
    <div className="mx-auto max-w-4xl space-y-5">
      <header>
        <p className="text-xs font-semibold uppercase tracking-widest text-gold-600">Lordic Campus roadmap</p>
        <h1 className="h1 mt-1">0 to Hero Path</h1>
        <p className="muted mt-2">One ordered path from complete beginner to websites, games, SaaS, MCP servers, company servers and mobile apps. Times assume about 1 focused hour a day and building every checkpoint. Skipping checkpoints is how people stay stuck. Total honest range: 9 to 15 months part-time, faster full-time, slower on shared devices and metered data.</p>
      </header>
      {STAGES.map(([title, time, desc, links, checkpoint]) => (
        <article key={title} className="card space-y-3">
          <div className="flex flex-wrap items-baseline justify-between gap-2">
            <h2 className="h2">{title}</h2>
            <span className="text-sm font-medium text-ink-500">{time}</span>
          </div>
          <p className="muted">{desc}</p>
          <div className="flex flex-wrap gap-2">
            {links.map(([href, label]) => <Link key={href + label} href={href} className="btn btn-sm">{label}</Link>)}
          </div>
          <p className="rounded-lg bg-gold-50 px-3 py-2 text-sm"><strong>Checkpoint:</strong> {checkpoint}</p>
        </article>
      ))}
      <section className="card space-y-2">
        <h2 className="h2">Honest limits</h2>
        <p className="muted">Campus teaches and grades logic in the browser. Real SaaS billing, MCP clients, Linux servers and mobile store publishing need local or cloud accounts, and some cost money. Lessons state those limits and costs plainly instead of pretending the sandbox is production. Content is self-reviewed and formative, not an accredited degree or a job guarantee.</p>
        <div className="flex flex-wrap gap-2">
          <Link href="/getting-started" className="btn">Getting started</Link>
          <Link href="/courses" className="btn">Course library</Link>
          <Link href="/semester" className="btn">My semester</Link>
        </div>
      </section>
    </div>
  );
}
