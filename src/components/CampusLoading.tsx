export default function CampusLoading() {
  return (
    <div className="mx-auto w-full max-w-6xl px-4 py-14" role="status" aria-label="Loading Lordic Campus">
      <span className="grid h-11 w-11 place-items-center rounded-xl bg-gold-400 font-semibold text-ink-950">L</span>
      <p className="mt-4 text-sm font-medium text-ink-700">Loading Lordic Campus…</p>
      <div className="mt-8 grid gap-3 sm:grid-cols-3" aria-hidden="true">
        {[0, 1, 2].map((i) => (
          <div key={i} className="animate-pulse rounded-2xl border border-ink-100 bg-white p-5">
            <div className="h-4 w-2/3 rounded bg-ink-100" />
            <div className="mt-3 h-3 w-full rounded bg-ink-50" />
            <div className="mt-2 h-3 w-4/5 rounded bg-ink-50" />
          </div>
        ))}
      </div>
    </div>
  );
}
