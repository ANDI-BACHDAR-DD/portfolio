import Link from "next/link";

export default function NotFound() {
  return (
    <div className="wrap py-28">
      <h1 className="wide text-[clamp(2.3rem,6vw,4.5rem)]">This page doesn’t exist.</h1>
      <p className="mt-5 text-lg text-muted">The link may be old. Every project is on the first page.</p>
      <Link href="/#work" className="button button-main mt-8">See the projects</Link>
    </div>
  );
}
