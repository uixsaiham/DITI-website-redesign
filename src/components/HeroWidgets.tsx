"use client";

import { useEffect, useState } from "react";
import { rotatingSubjects } from "@/data/content";

/** Rotating subject word: slides out up, next slides in from below. */
export function Rotator() {
  const [i, setI] = useState(0);
  const [phase, setPhase] = useState<"idle" | "out" | "in-start">("idle");

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let t2: ReturnType<typeof setTimeout>, t3: ReturnType<typeof setTimeout>;
    const id = setInterval(() => {
      setPhase("out");
      t2 = setTimeout(() => {
        setI((n) => (n + 1) % rotatingSubjects.length);
        setPhase("in-start");
        t3 = setTimeout(() => setPhase("idle"), 30);
      }, 450);
    }, 2600);
    return () => {
      clearInterval(id);
      clearTimeout(t2);
      clearTimeout(t3);
    };
  }, []);

  return (
    <span className="rotator" aria-live="polite">
      <span className={`rotator-word ${phase === "idle" ? "" : phase}`}>{rotatingSubjects[i]}</span>
    </span>
  );
}
