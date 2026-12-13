const REVIEWS: [string, string][] = [
  ["G2", "https://www.g2.com/products/widgetflow/reviews"],
  ["Capterra", "https://www.capterra.com/p/10309791/Widgetflow/"],
  ["GetApp", "https://www.getapp.com/all-software/a/widgetflow/"],
  ["Software Advice", "https://www.softwareadvice.com/product/817328-Widgetflow/"],
];

const LISTINGS: [string, string][] = [
  ["Indie Hackers", "https://www.indiehackers.com/product/widgetflow"],
  ["F6S", "https://www.f6s.com/widgetflow"],
];

export default function WidgetflowPromo({ compact = false }: { compact?: boolean }) {
  return (
    <section aria-label="Widgetflow, lead capture widgets for websites" className={compact ? "mt-3 rounded-xl bg-ink-950 p-4 text-white" : "rounded-2xl bg-ink-950 p-5 text-white sm:p-6"}>
      <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-gold-400">From the makers of Lordic Campus</p>
      <h2 className={(compact ? "text-base" : "text-lg sm:text-xl") + " mt-2 font-serif font-semibold tracking-tight"}>Building a site for a client or business? Do not miss a lead.</h2>
      <p className="mt-2 max-w-2xl text-sm leading-6 text-ink-100">
        Student Help is powered by{" "}
        <a href="https://widgetflow.co" target="_blank" rel="noopener noreferrer" className="font-semibold text-gold-300 underline">Widgetflow, lead capture widgets for websites</a>{" "}
        at widgetflow.co. Create your free account, add a widget to your site, and enquiries are captured and delivered to you: every lead delivered, or you know instantly. Do not let a ready customer leave with no way to reach you.
      </p>
      <div className="mt-4 flex flex-wrap items-center gap-2">
        <a href="https://widgetflow.co" target="_blank" rel="noopener noreferrer" className="btn btn-gold">Create your free account at widgetflow.co</a>
      </div>
      <p className="mt-4 text-sm leading-6 text-ink-100">
        Already used it? Leave an honest review, good or bad, in your own words. No incentive and no script, just what actually happened, so the next person can decide with real information.
      </p>
      <ul className="mt-2 flex flex-wrap gap-2" aria-label="Leave an honest review">
        {REVIEWS.map(([name, href]) => (
          <li key={name}>
            <a href={href} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-10 items-center rounded-lg border border-ink-700 px-3 py-2 text-sm font-medium text-white underline-offset-2 hover:bg-ink-800 hover:underline">
              Review on {name}
            </a>
          </li>
        ))}
      </ul>
      <p className="mt-4 text-sm leading-6 text-ink-100">
        Follow the build and see Widgetflow, lead capture widgets for websites, listed alongside other startups:
      </p>
      <ul className="mt-2 flex flex-wrap gap-2" aria-label="Also listed on">
        {LISTINGS.map(([name, href]) => (
          <li key={name}>
            <a href={href} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-10 items-center rounded-lg border border-ink-700 px-3 py-2 text-sm font-medium text-white underline-offset-2 hover:bg-ink-800 hover:underline">
              Also listed on {name}
            </a>
          </li>
        ))}
      </ul>
    </section>
  );
}
