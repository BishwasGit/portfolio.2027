"use client";
import { useEffect, useState } from "react";
export function Reader({ title }: { title: string }) {
  const [msg, set] = useState("");
  useEffect(() => {
    const update = () =>
      document.documentElement.style.setProperty(
        "--read",
        String(
          scrollY /
            Math.max(1, document.documentElement.scrollHeight - innerHeight),
        ),
      );
    update();
    addEventListener("scroll", update);
    return () => removeEventListener("scroll", update);
  }, []);
  return (
    <>
      <div className="read" />
      <div className="flex gap-4 items-center flex-wrap">
        <button
          onClick={async () => {
            try {
              await navigator.clipboard.writeText(location.href);
              set("Link copied");
            } catch {
              set("Copy the URL from your address bar");
            }
          }}
        >
          Copy link
        </button>
        <button
          onClick={() =>
            navigator.share
              ? navigator.share({ title, url: location.href }).catch(() => {})
              : location.assign(
                  "mailto:?body=" + encodeURIComponent(location.href),
                )
          }
        >
          Share ↗
        </button>
        <span role="status">{msg}</span>
      </div>
    </>
  );
}
export function Search({
  entries,
}: {
  entries: { label: string; url: string }[];
}) {
  const [q, set] = useState("");
  useEffect(() => {
    const id = requestAnimationFrame(() =>
      set(new URLSearchParams(location.search).get("q") || ""),
    );
    return () => cancelAnimationFrame(id);
  }, []);
  const results = entries.filter((e) =>
    e.label.toLowerCase().includes(q.trim().toLowerCase()),
  );
  return (
    <>
      <input
        type="search"
        aria-label="Search posts"
        placeholder="Search posts…"
        value={q}
        onChange={(e) => set(e.target.value)}
      />
      {q && (
        <div role="status">
          {results.length
            ? results.map((e) => (
                <Link
                  prefetch={false}
                  className="card"
                  key={e.url}
                  href={e.url}
                >
                  {e.label}
                </Link>
              ))
            : "No matching posts"}
        </div>
      )}
    </>
  );
}

import Link from "next/link";
