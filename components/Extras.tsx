"use client";
import Script from "next/script";
import Link from "next/link";
import { useEffect, useState, useRef } from "react";
import { usePathname } from "next/navigation";
import { sections } from "@/content/profile";
import { X, ArrowUp } from "lucide-react";
const ga = process.env.NEXT_PUBLIC_GA_ID;
const publisher = process.env.NEXT_PUBLIC_ADSENSE_ID;
const ads = process.env.NEXT_PUBLIC_ENABLE_ADS === "true" && publisher;
const slots = {
  article: process.env.NEXT_PUBLIC_AD_ARTICLE,
  sidebar: process.env.NEXT_PUBLIC_AD_SIDEBAR,
  footer: process.env.NEXT_PUBLIC_AD_FOOTER,
};
function choice() {
  return localStorage.getItem("tracking");
}
export function Ad({ place }: { place: keyof typeof slots }) {
  const ref = useRef<HTMLModElement>(null);
  useEffect(() => {
    if (
      ads &&
      slots[place] &&
      choice() === "yes" &&
      ref.current &&
      !ref.current.dataset.queued
    ) {
      ref.current.dataset.queued = "true";
      const w = window as Window & { adsbygoogle?: object[] };
      (w.adsbygoogle ??= []).push({});
    }
  }, [place]);
  return ads && slots[place] ? (
    <ins
      className="adsbygoogle block min-h-72"
      ref={ref}
      data-ad-client={publisher}
      data-ad-slot={slots[place]}
      data-ad-format="auto"
    />
  ) : null;
}
export default function Extras({ posts }: { posts: string[][] }) {
  const path = usePathname();
  const [q, query] = useState(""),
    [allowed, set] = useState<string | null>("waiting"),
    [top, back] = useState(false);
  const links = [
    ["Explore in 3D", "/projects/explore"],
    ...sections.map((s, i) => [
      s,
      i === 0
        ? "/"
        : i === 2 || i === 3
          ? "/#" + s.toLowerCase()
          : "/" + s.toLowerCase(),
    ]),
    ...posts,
  ];
  useEffect(() => {
    const dialog = document.querySelector("dialog")!;
    const key = (e: KeyboardEvent) => {
      if (e.key === "Escape" && dialog.open) {
        e.preventDefault();
        dialog.close();
        return;
      }
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        dialog.showModal();
      }
    };
    const scroll = () => back(scrollY > 500);
    const id = requestAnimationFrame(() => set(choice()));
    const mouse = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") return;
      const target = (e.target as Element).closest("a,button");
      const rect = target?.getBoundingClientRect();
      const dot = document.getElementById("cursor")!;
      dot.style.transform =
        "translate(" +
        (rect
          ? e.clientX * 0.75 + (rect.left + rect.width / 2) * 0.25
          : e.clientX) +
        "px," +
        (rect
          ? e.clientY * 0.75 + (rect.top + rect.height / 2) * 0.25
          : e.clientY) +
        "px) scale(" +
        (rect ? 2 : 1) +
        ")";
    };
    addEventListener("keydown", key);
    addEventListener("scroll", scroll);
    addEventListener("pointermove", mouse);
    return () => {
      cancelAnimationFrame(id);
      removeEventListener("keydown", key);
      removeEventListener("scroll", scroll);
      removeEventListener("pointermove", mouse);
    };
  }, []);
  function decide(value: string) {
    localStorage.setItem("tracking", value);
    set(value);
    window.location.reload();
  }
  const results = links.filter(([title]) =>
    title.toLowerCase().includes(q.toLowerCase()),
  );
  return (
    <>
      <div id="cursor" />
      <dialog aria-label="Search and navigate" onClose={() => query("")}>
        <div className="flex items-center gap-2">
          <input
            type="search"
            aria-label="Search pages and posts"
            placeholder="Search pages and posts"
            value={q}
            onChange={(e) => query(e.target.value)}
          />
          <button
            aria-label="Close"
            onClick={(e) => e.currentTarget.closest("dialog")?.close()}
          >
            <X />
          </button>
        </div>
        {results.map(([name, url]) => (
          <Link
            key={url}
            className="block p-2"
            href={url}
            onClick={(e) => e.currentTarget.closest("dialog")?.close()}
          >
            {name}
          </Link>
        ))}
        {!results.length && "No results"}
      </dialog>
      {top && (
        <button
          aria-label="Back to top"
          className="fixed bottom-5 right-5 ink"
          onClick={() => scrollTo(0, 0)}
        >
          <ArrowUp />
        </button>
      )}
      {path !== "/" && (
        <footer>
          <Link href="/">BS.</Link>
          <Link href="/blog">Blog</Link>
          <Link href="/projects">Projects</Link>
          <Link href="/contact">Contact</Link>
          <Link href="/privacy-policy">Privacy policy</Link>
          <Link href="/terms">Terms</Link>
          <Link href="/disclaimer">Disclaimer</Link>
          <a href="/rss.xml">RSS</a>
        </footer>
      )}
      {(ga || ads) && (
        <>
          {allowed === null ? (
            <aside className="consent card">
              Allow optional cookies for analytics and advertising?{" "}
              <Link className="underline" href="/privacy-policy">
                Privacy policy
              </Link>
              <div className="flex gap-4">
                <button onClick={() => decide("no")}>Reject</button>
                <button onClick={() => decide("yes")}>Accept</button>
              </div>
            </aside>
          ) : (
            <button className="fixed bottom-0 left-3" onClick={() => set(null)}>
              Cookie settings
            </button>
          )}
          {allowed === "yes" && (
            <>
              {ga && (
                <>
                  <Script
                    strategy="afterInteractive"
                    src={"https://www.googletagmanager.com/gtag/js?id=" + ga}
                  />
                  <Script id="analytics" strategy="afterInteractive">
                    {'window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments)}gtag("js",new Date());gtag("config",' +
                      JSON.stringify(ga) +
                      ")"}
                  </Script>
                </>
              )}
              {ads && (
                <Script
                  crossOrigin="anonymous"
                  strategy="afterInteractive"
                  src={
                    "https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=" +
                    publisher
                  }
                />
              )}
            </>
          )}
        </>
      )}
    </>
  );
}
