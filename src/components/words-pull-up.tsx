"use client";

import { useLayoutEffect, useRef, useState } from "react";
import { cn } from "@/components/ui";

/** Words rise into place when the line enters the screen. */
export function WordsPullUp({ text, className }: { text: string; className?: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const [phase, setPhase] = useState<"ssr" | "wait" | "show">("ssr");

  useLayoutEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const reveal = () => setPhase("show");
    const box = el.getBoundingClientRect();
    const inView = box.top < window.innerHeight * 0.92 && box.bottom > 0;
    if (inView) {
      reveal();
      return;
    }

    setPhase("wait");
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry?.isIntersecting) {
          reveal();
          observer.disconnect();
        }
      },
      { threshold: 0.25 },
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  const words = text.split(" ").filter(Boolean);

  return (
    <span ref={ref} className={cn("inline-flex flex-wrap", className)}>
      {words.map((word, i) => (
        <span
          key={`${word}-${i}`}
          className={cn(
            "inline-block",
            phase === "show" && "word-rise",
            phase === "wait" && "translate-y-5 opacity-0",
          )}
          style={{
            animationDelay: phase === "show" ? `${i * 0.08}s` : undefined,
            marginRight: i === words.length - 1 ? 0 : "0.25em",
          }}
        >
          {word}
        </span>
      ))}
    </span>
  );
}
