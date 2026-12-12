import Link from "next/link";

export type InfoSection = { heading: string; body: React.ReactNode };

export default function InfoPage({ eyebrow, title, intro, sections }: {
  eyebrow: string;
  title: string;
  intro: string;
  sections: InfoSection[];
}) {
  return (
    <article className="mx-auto max-w-3xl space-y-5">
      <header>
        <p className="text-xs font-semibold uppercase tracking-widest text-ink-500">{eyebrow}</p>
        <h1 className="h1 mt-2">{title}</h1>
        <p className="mt-3 leading-7 text-ink-700">{intro}</p>
      </header>
      {sections.map((s) => (
        <section key={s.heading} className="card">
          <h2 className="h2">{s.heading}</h2>
          <div className="mt-3 space-y-3 text-sm leading-7 text-ink-800">{s.body}</div>
        </section>
      ))}
      <section className="card flex flex-wrap items-center justify-between gap-3">
        <div>
          <h2 className="text-lg font-semibold">Start learning</h2>
          <p className="muted mt-1">Browse the catalogue and read a full syllabus before creating an account.</p>
        </div>
        <div className="flex flex-wrap gap-2">
          <Link href="/courses" className="btn btn-primary">Explore courses</Link>
          <Link href="/preview" className="btn">Sample lesson</Link>
        </div>
      </section>
    </article>
  );
}
