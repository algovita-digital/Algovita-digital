"use client";

import { useEffect, useState } from "react";

export default function PageLoader() {
  const [phase, setPhase] = useState<"visible" | "exiting" | "done">("visible");

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    const minDisplayMs = 1050;
    const startTime = performance.now();
    let exitTimer: ReturnType<typeof setTimeout> | undefined;
    let unmountTimer: ReturnType<typeof setTimeout> | undefined;

    const finishLoading = () => {
      if (prefersReducedMotion) {
        exitTimer = setTimeout(() => setPhase("done"), 0);
        return;
      }

      const elapsed = performance.now() - startTime;
      const remaining = Math.max(0, minDisplayMs - elapsed);

      exitTimer = setTimeout(() => {
        setPhase("exiting");
        unmountTimer = setTimeout(() => {
          setPhase("done");
        }, 420);
      }, remaining);
    };

    if (document.readyState === "complete") {
      finishLoading();
    } else {
      window.addEventListener("load", finishLoading, { once: true });
    }

    return () => {
      window.removeEventListener("load", finishLoading);
      if (exitTimer) clearTimeout(exitTimer);
      if (unmountTimer) clearTimeout(unmountTimer);
    };
  }, []);

  if (phase === "done") return null;

  return (
    <div
      role="status"
      aria-label="Loading Algovita Digital"
      aria-hidden={phase === "exiting"}
      className={`fixed inset-0 z-[100] flex flex-col items-center justify-center bg-sky-wash transition-[opacity,transform] duration-[420ms] ease-out ${
        phase === "exiting"
          ? "pointer-events-none scale-[1.02] opacity-0"
          : "opacity-100"
      }`}
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_50%_45%,rgba(77,162,255,0.22),rgba(92,74,222,0.08)_45%,transparent_75%)]"
      />

      <div className="relative flex flex-col items-center gap-5">
        <div className="relative grid size-28 place-items-center sm:size-32">
          <svg
            viewBox="0 0 200 200"
            className="size-full drop-shadow-[0_12px_28px_rgba(17,24,39,0.14)]"
            aria-hidden="true"
          >
            {/* Outer white badge + animated black ring */}
            <circle cx="100" cy="100" r="88" fill="#ffffff" />
            <circle
              cx="100"
              cy="100"
              r="88"
              fill="none"
              stroke="#000000"
              strokeWidth="5"
              strokeDasharray="560"
              strokeDashoffset="560"
              strokeLinecap="round"
              transform="rotate(-90 100 100)"
              style={{
                animation: "loader-ring 650ms cubic-bezier(0.22, 1, 0.36, 1) forwards",
              }}
            />

            {/* Blue rounded 'A' mark */}
            <g
              style={{
                transformOrigin: "100px 108px",
                animation: "loader-pop 520ms cubic-bezier(0.22, 1, 0.36, 1) 120ms both",
              }}
            >
              <path
                d="M 52 152 L 100 46 L 148 152"
                fill="none"
                stroke="#000000"
                strokeWidth="34"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
              <path
                d="M 52 152 L 100 46 L 148 152"
                fill="none"
                stroke="#4da2ff"
                strokeWidth="24"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
              <path
                d="M 85 78 L 63 128"
                fill="none"
                stroke="#ffffff"
                strokeOpacity="0.35"
                strokeWidth="5"
                strokeLinecap="round"
              />
              <path
                d="M 115 78 L 132 116"
                fill="none"
                stroke="#ffffff"
                strokeOpacity="0.28"
                strokeWidth="4.5"
                strokeLinecap="round"
              />
            </g>

            {/* Yellow 4-point sparkle */}
            <path
              d="M 102 90 Q 104 114 128 116 Q 104 120 100 146 Q 98 120 74 116 Q 98 114 102 90 Z"
              fill="#ffd731"
              stroke="#000000"
              strokeWidth="4"
              strokeLinejoin="round"
              style={{
                transformOrigin: "101px 118px",
                animation: "loader-sparkle 520ms cubic-bezier(0.22, 1, 0.36, 1) 280ms both",
              }}
            />
          </svg>
        </div>

        <div className="flex flex-col items-center gap-2.5">
          <span className="font-bowlby-sc text-sm tracking-[0.08em] text-carbon sm:text-base">
            ALGOVITA DIGITAL
          </span>
          <div className="h-1.5 w-36 overflow-hidden rounded-pill border border-carbon bg-paper-white">
            <div
              className="h-full w-full origin-left bg-sunburst"
              style={{
                animation: "loader-progress 950ms cubic-bezier(0.22, 1, 0.36, 1) forwards",
              }}
            />
          </div>
        </div>
      </div>
    </div>
  );
}
