import Link from "next/link";
import { Container } from "@/components/site-chrome";

export default function NotFound() {
  return (
    <Container className="py-24">
      <h1 className="text-4xl font-semibold tracking-tight sm:text-5xl">This page doesn’t exist.</h1>
      <p className="mt-4 text-muted">The link may be old. The projects are all on the home page.</p>
      <Link href="/#work" className="link mt-8 inline-block font-medium">
        See the projects
      </Link>
    </Container>
  );
}
