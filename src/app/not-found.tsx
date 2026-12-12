import Link from "next/link";

export default function NotFound() {
  return (
    <section className="card mx-auto max-w-xl">
      <p className="h3">404 · Page not found</p>
      <h1 className="h2 mt-3">This page does not exist.</h1>
      <p className="mt-3 text-sm leading-6">The address may be incorrect, or the page may have moved. Browse the course library, try the sample lesson, or go back to the homepage.</p>
      <div className="mt-5 flex flex-wrap gap-2">
        <Link href="/courses" className="btn btn-primary">Course library</Link>
        <Link href="/preview" className="btn">Sample lesson</Link>
        <Link href="/" className="btn">Homepage</Link>
      </div>
    </section>
  );
}
