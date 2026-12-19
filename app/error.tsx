"use client";
import Link from "next/link";
export default function Failure({ reset }: { reset: () => void }) {
  return (
    <article>
      <small>500</small>
      <h1>Something went wrong.</h1>
      <button onClick={reset}>Try again</button>
      <Link href="/blog">Browse posts</Link> · <Link href="/">Home</Link>
    </article>
  );
}
