"use client";
import { useEffect, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { ArrowUpRight, LayoutGrid, Minus, Plus, RotateCcw } from "lucide-react";
import type { Card, Navigation } from "./gallery";

export default function Explore({ projects }: { projects: Card[] }) {
  const router = useRouter();
  const canvas = useRef<HTMLCanvasElement>(null);
  const controls = useRef<Navigation | null>(null);
  const [current, setCurrent] = useState(0);
  const [active, setActive] = useState(false);
  const [manual, start] = useState(false);
  const [failed, fail] = useState(false);
  useEffect(() => {
    const el = canvas.current!;
    let closed = false;
    if (!manual && matchMedia("(prefers-reduced-motion: reduce)").matches)
      return;
    import("./gallery")
      .then(({ createGallery }) => {
        if (closed) return;
        controls.current = createGallery(el, projects, setCurrent, (index) =>
          router.push("/projects/" + projects[index].slug),
        );
        setActive(true);
      })
      .catch(() => {
        if (!closed) fail(true);
      });
    return () => {
      closed = true;
      controls.current?.dispose();
      controls.current = null;
    };
  }, [manual, projects, router]);
  return (
    <div className="gallery">
      <div className="gallery-heading">
        <h1>
          Project explorer<span>.</span>
        </h1>
        <Link href="/projects">
          <LayoutGrid /> All projects
        </Link>
      </div>
      <canvas
        ref={canvas}
        aria-label="3D project gallery. Drag or use arrow keys to move, Enter to open."
        tabIndex={active ? 0 : -1}
      />
      {!active && (
        <div className="gallery-fallback">
          {!failed && !manual && (
            <button className="pill primary" onClick={() => start(true)}>
              Start 3D view
            </button>
          )}
          {failed && (
            <p>
              3D is unavailable in this browser. Browse the project links below.
            </p>
          )}
          {projects.map((p) => (
            <Link key={p.slug} href={"/projects/" + p.slug}>
              {p.name} ↗
            </Link>
          ))}
        </div>
      )}
      {active && (
        <div className="gallery-controls">
          <div className="instructions">
            Drag or scroll to explore
            <br />
            Select a card to open
          </div>
          <Link href={"/projects/" + projects[current].slug}>
            <span aria-live="polite">{projects[current].name}</span>
            <ArrowUpRight />
          </Link>
          <div className="zoom">
            <button
              aria-label="Zoom out"
              onClick={() => controls.current?.zoom(-1)}
            >
              <Minus />
            </button>
            <button
              aria-label="Reset view"
              onClick={() => controls.current?.reset()}
            >
              <RotateCcw />
            </button>
            <button
              aria-label="Zoom in"
              onClick={() => controls.current?.zoom(1)}
            >
              <Plus />
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
