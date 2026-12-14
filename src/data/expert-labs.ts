import { REACT_LABS } from "./expert-labs-react";
import { NODE_LABS } from "./expert-labs-node";
import { TYPESCRIPT_LABS } from "./expert-labs-typescript";
import { TAILWIND_LABS } from "./expert-labs-tailwind";
import { SAAS_LABS, MCP_LABS, DEVOPS_LABS } from "./expert-labs-hero";
import type { ExpertLab, ExpertTrack } from "./expert-labs-types";

export type { ExpertLab, ExpertTrack };
export const EXPERT_LABS: ExpertLab[] = [...REACT_LABS, ...NODE_LABS, ...TYPESCRIPT_LABS, ...TAILWIND_LABS, ...SAAS_LABS, ...MCP_LABS, ...DEVOPS_LABS];
export const EXPERT_TRACKS: Record<ExpertTrack, { title: string; heading: string; blurb: string; courseId: string; courseTitle: string; note: string }> = {
  react: {
    title: "React laboratory",
    heading: "Learn React by building components.",
    blurb: "Fifteen graded component challenges. Your JSX is transpiled on your device and rendered with the real React runtime inside an isolated sandbox, then tested by clicking, typing and reading the DOM.",
    courseId: "react",
    courseTitle: "React Expert: 0 to Hero",
    note: "Real React 19 runtime, bundled locally. No CDN, no network, no access to your Campus account or storage. First run downloads the bundled runtime once, then your browser caches it.",
  },
  node: {
    title: "Node.js laboratory",
    heading: "Learn Node APIs by handling requests.",
    blurb: "Fifteen graded API challenges with mock requests, responses and middleware, from routing and validation to REST CRUD, auth and rate limiting.",
    courseId: "backend-apis",
    courseTitle: "Node.js and Express Expert: 0 to Hero",
    note: "Honest simulation: there is no real Node server, filesystem or network in the browser. Handlers run against mock req/res objects that mirror Express shapes, so the logic transfers directly to a real project.",
  },
  typescript: {
    title: "TypeScript laboratory",
    heading: "Learn TypeScript with the real compiler.",
    blurb: "Twelve graded challenges checked by the strict TypeScript compiler in a worker, then run against runtime tests. Types, unions, generics, utility types and narrowing.",
    courseId: "typescript",
    courseTitle: "TypeScript Expert: 0 to Hero",
    note: "Real strict TypeScript compiler, lazy-loaded in a worker with a small built-in teaching library. Imports, DOM and Node APIs are not supported in the lab; use a local project for those.",
  },
  tailwind: {
    title: "Tailwind laboratory",
    heading: "Learn Tailwind by styling real layouts.",
    blurb: "Twelve graded layout challenges. Write HTML with utility classes and get computed-style feedback at phone and desktop widths, including dark mode, hover and focus.",
    courseId: "tailwind",
    courseTitle: "Tailwind CSS Expert: 0 to Hero",
    note: "Bundled utility CSS generator, no CDN. It covers the utilities taught in these labs, including responsive, dark, hover and focus variants. A real project build generates any class you use.",
  },
  saas: {
    title: "SaaS laboratory",
    heading: "Learn SaaS logic by building the rules.",
    blurb: "Eight graded challenges: tenant isolation, roles, plan limits, webhook idempotency, subscription states, proration, invites and metering.",
    courseId: "saas-building",
    courseTitle: "SaaS Building Expert: 0 to Hero",
    note: "Honest simulation: pure logic in a sandbox, no real billing provider, database or network. The rules transfer directly to a real SaaS codebase.",
  },
  mcp: {
    title: "MCP laboratory",
    heading: "Learn MCP server logic safely.",
    blurb: "Eight graded challenges: tool validation, scopes, redaction, JSON-RPC building, result formatting, resource URIs, rate limits and prompt templates.",
    courseId: "mcp-server",
    courseTitle: "MCP Server Expert: 0 to Hero",
    note: "Honest simulation: no real MCP client or network in the browser. You build the exact validation and safety logic a real TypeScript MCP server needs.",
  },
  devops: {
    title: "DevOps laboratory",
    heading: "Learn company server logic by testing it.",
    blurb: "Eight graded challenges: env validation, health checks, retry backoff, log redaction, cache TTL, queue dedupe, version compare and alert thresholds.",
    courseId: "company-server-devops",
    courseTitle: "Company Server and DevOps Expert",
    note: "Honest simulation: no real Linux server in the browser. The logic is the same code that guards a real company server.",
  },
};
export const labsForTrack = (track: ExpertTrack) => EXPERT_LABS.filter((l) => l.track === track);
