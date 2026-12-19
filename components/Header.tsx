"use client";
import Link from "next/link";
import { ThemeProvider, useTheme } from "next-themes";
import { Moon, Sun, ArrowUpRight, Command } from "lucide-react";
import { sections } from "@/content/profile";
function Toggle() {
  const { resolvedTheme, setTheme } = useTheme();
  return (
    <button
      aria-label="Switch color theme"
      onClick={() => {
        const change = () =>
          setTheme(resolvedTheme === "dark" ? "light" : "dark");
        if (
          document.startViewTransition &&
          !matchMedia("(prefers-reduced-motion: reduce)").matches
        )
          document.startViewTransition(change);
        else change();
      }}
    >
      <Moon className="moon" />
      <Sun className="sun" />
    </button>
  );
}
export default function Header() {
  return (
    <ThemeProvider attribute="class">
      <header>
        <Link
          className="logo"
          href="/"
          aria-label="BS. – Bishwas Shrestha home"
        >
          BS<span>.</span>
        </Link>
        <nav>
          {sections.slice(0, -1).map((s, i) => (
            <Link
              prefetch={false}
              key={s}
              href={
                i === 0 ? "/#home" : i === 5 ? "/blog" : "/#" + s.toLowerCase()
              }
            >
              {s}
            </Link>
          ))}
        </nav>
        <div className="tools">
          <button
            aria-label="Search and navigate"
            onClick={() => document.querySelector("dialog")?.showModal()}
          >
            <Command />
          </button>
          <Toggle />
          <Link prefetch={false} className="pill ink" href="/contact">
            Let’s talk <ArrowUpRight />
          </Link>
        </div>
      </header>
    </ThemeProvider>
  );
}
