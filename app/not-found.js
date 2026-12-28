import Link from "next/link";

export default function NotFound() {
  return (
    <main className="not-found-page">
      <p className="stack-label">404</p>
      <h1>That page is not here.</h1>
      <p>It may have moved, or the link may be out of date.</p>
      <Link className="btn solid" href="/">
        Back to ARVYON
      </Link>
    </main>
  );
}
