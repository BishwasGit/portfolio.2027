"use client";
import { LazyMotion, domAnimation, m, useReducedMotion } from "framer-motion";
import { useEffect, useState } from "react";
import Skeleton from "@/components/Skeleton";
export default function Template({ children }: { children: React.ReactNode }) {
  const reduce = useReducedMotion();
  const [pending, set] = useState(false);
  useEffect(() => {
    let timer = 0,
      expiry = 0;
    function handle(e: MouseEvent) {
      const a = (e.target as Element).closest("a");
      if (
        !a ||
        a.origin !== location.origin ||
        a.pathname === location.pathname ||
        e.ctrlKey ||
        e.metaKey ||
        e.shiftKey ||
        a.target
      )
        return;
      clearTimeout(timer);
      timer = window.setTimeout(() => set(true), 250);
      expiry = window.setTimeout(() => set(false), 5000);
    }
    document.addEventListener("click", handle);
    return () => {
      document.removeEventListener("click", handle);
      clearTimeout(timer);
      clearTimeout(expiry);
    };
  }, []);
  return (
    <LazyMotion features={domAnimation}>
      <m.div
        initial={{ y: reduce ? 0 : 4 }}
        animate={{ y: 0 }}
        transition={{ duration: 0.22 }}
      >
        {children}
      </m.div>
      {pending && (
        <div className="pending">
          <Skeleton />
        </div>
      )}
    </LazyMotion>
  );
}
