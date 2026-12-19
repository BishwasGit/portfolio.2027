"use client";
import { ArrowLeft, ArrowRight, Mouse } from "lucide-react";
import { createPortal } from "react-dom";
import { useEffect, useState } from "react";
import dynamic from "next/dynamic";
import { sections } from "@/content/profile";
const Scene = dynamic(() => import("./Scene"), { ssr: false });
export default function Stage({ location }: { location: React.ReactNode }) {
  const [index, set] = useState(0),
    [mount, show] = useState<HTMLElement | null>(null),
    [load, progress] = useState(0);
  useEffect(() => {
    const track = document.querySelector<HTMLElement>(".track")!;
    const media = matchMedia(
      "(min-width: 960px) and (min-height: 660px) and (prefers-reduced-motion: no-preference)",
    );
    const observer = new IntersectionObserver((entries) =>
      entries.forEach((e) => {
        if (
          !e.isIntersecting ||
          matchMedia("(prefers-reduced-motion:reduce)").matches
        )
          return;
        observer.unobserve(e.target);
        const el = e.target as HTMLElement;
        const end = Number(el.dataset.count);
        let v = 0;
        const id = setInterval(() => {
          el.textContent = String(++v);
          if (v >= end) clearInterval(id);
        }, 70);
      }),
    );
    document
      .querySelectorAll("[data-count]")
      .forEach((el) => observer.observe(el));
    const update = () => {
      const i = Math.round(track.scrollLeft / track.clientWidth);
      set(i);
      document.documentElement.dataset.panel = String(i);
    };
    let stop = () => {};
    function setup() {
      stop();
      if (!media.matches) return;
      let alive = true,
        last = 0,
        x = 0,
        start = 0,
        drag = false;
      const go = (delta: number) =>
        track.scrollTo({
          left:
            (Math.round(track.scrollLeft / track.clientWidth) + delta) *
            track.clientWidth,
          behavior: "smooth",
        });
      const wheel = (e: WheelEvent) => {
        if (e.ctrlKey || Math.abs(e.deltaX) > Math.abs(e.deltaY) || !e.deltaY)
          return;
        e.preventDefault();
        const now = performance.now();
        if (now - last > 280 || last === 0) go(Math.sign(e.deltaY));
        last = now;
      };
      const keys = (e: KeyboardEvent) => {
        if (document.querySelector("dialog[open]") || e.altKey) return;
        if (["ArrowLeft", "ArrowRight"].includes(e.key)) {
          e.preventDefault();
          go(e.key === "ArrowRight" ? 1 : -1);
        }
      };
      const down = (e: PointerEvent) => {
        if (
          e.pointerType !== "mouse" ||
          (e.target as Element).closest("a,button")
        )
          return;
        x = e.clientX;
        start = track.scrollLeft;
        drag = true;
        track.setPointerCapture(e.pointerId);
        track.classList.add("drag");
      };
      const move = (e: PointerEvent) => {
        if (drag) track.scrollLeft = start + x - e.clientX;
      };
      const up = () => {
        if (drag) {
          drag = false;
          const delta = track.scrollLeft - start;
          track.classList.remove("drag");
          track.scrollTo({
            left:
              start +
              (Math.abs(delta) > 60 ? Math.sign(delta) * track.clientWidth : 0),
            behavior: "smooth",
          });
        }
      };
      track.addEventListener("wheel", wheel, { passive: false });
      track.addEventListener("pointerdown", down);
      track.addEventListener("pointermove", move);
      track.addEventListener("lostpointercapture", up);
      window.addEventListener("keydown", keys);
      update();
      let kill = () => {};
      const timer = setTimeout(async () => {
        if (
          !(navigator as Navigator & { connection?: { saveData?: boolean } })
            .connection?.saveData &&
          navigator.hardwareConcurrency >= 4 &&
          document.createElement("canvas").getContext("webgl2")
        )
          show(document.getElementById("canvas"));
        const [{ gsap }, { ScrollTrigger }] = await Promise.all([
          import("gsap"),
          import("gsap/ScrollTrigger"),
        ]);
        if (!alive) return;
        gsap.registerPlugin(ScrollTrigger);
        const tween = gsap.to(".visual", {
          xPercent: 23,
          rotation: 13,
          ease: "none",
          scrollTrigger: {
            scroller: track,
            horizontal: true,
            start: 0,
            end: () => track.clientWidth,
            scrub: true,
          },
        });
        kill = () => {
          tween.scrollTrigger?.kill();
          tween.revert();
        };
      }, 1300);
      stop = () => {
        alive = false;
        kill();
        clearTimeout(timer);
        show(null);
        track.removeEventListener("wheel", wheel);
        track.removeEventListener("pointerdown", down);
        track.removeEventListener("pointermove", move);
        track.removeEventListener("lostpointercapture", up);
        window.removeEventListener("keydown", keys);
      };
    }
    let tick = 0;
    if (
      !sessionStorage.getItem("intro") &&
      !/bot|crawl|spider/i.test(navigator.userAgent) &&
      !matchMedia("(prefers-reduced-motion:reduce)").matches
    ) {
      sessionStorage.setItem("intro", "1");
      let n = 0;
      tick = window.setInterval(() => {
        n += 5;
        progress(n);
        if (n >= 105) clearInterval(tick);
      }, 32);
    }
    setup();
    media.addEventListener("change", setup);
    track.addEventListener("scroll", update);
    return () => {
      observer.disconnect();
      stop();
      clearInterval(tick);
      media.removeEventListener("change", setup);
      track.removeEventListener("scroll", update);
      delete document.documentElement.dataset.panel;
    };
  }, []);
  return (
    <>
      {mount && createPortal(<Scene active={!index} />, mount)}
      {load > 0 && load <= 100 && (
        <div className="intro" aria-hidden="true">
          BS. / {load}%
        </div>
      )}
      <div className="rail">
        <div>{location}</div>
        <div className="meter">
          <b>0{index + 1}</b>
          {sections.map((s, i) => (
            <Link
              prefetch={false}
              key={s}
              aria-label={"Jump to " + s}
              aria-current={index === i ? "step" : undefined}
              href={"#" + s.toLowerCase()}
            />
          ))}
          07
        </div>
        <div>
          <Mouse /> Scroll to explore{" "}
          <button
            aria-label="Previous section"
            disabled={!index}
            onClick={() =>
              document
                .getElementById(sections[index - 1].toLowerCase())
                ?.scrollIntoView()
            }
          >
            <ArrowLeft />
          </button>
          <button
            aria-label="Next section"
            disabled={index === 6}
            onClick={() =>
              document
                .getElementById(sections[index + 1].toLowerCase())
                ?.scrollIntoView()
            }
          >
            <ArrowRight />
          </button>
        </div>
      </div>
    </>
  );
}

import Link from "next/link";
