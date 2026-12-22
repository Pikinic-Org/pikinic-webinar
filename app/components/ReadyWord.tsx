"use client";

import { useEffect, useRef, useState } from "react";

const words = ["mind", "money", "mission"];
// Two full passes, then it rests, so nothing keeps moving while people read or type.
const CHANGES = 6;

export default function ReadyWord() {
  const [count, setCount] = useState(0);
  const [width, setWidth] = useState<number>();
  const refs = useRef<(HTMLSpanElement | null)[]>([]);
  const current = count % words.length;

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    if (count >= CHANGES) return;
    const timer = setTimeout(() => setCount((c) => c + 1), 1900);
    return () => clearTimeout(timer);
  }, [count]);

  useEffect(() => {
    const measure = () => setWidth(refs.current[current]?.offsetWidth);
    measure();
    void document.fonts.ready.then(measure);
    window.addEventListener("resize", measure);
    return () => window.removeEventListener("resize", measure);
  }, [current]);

  return (
    <span
      className="relative -mb-[0.09em] inline-block overflow-hidden bg-signal align-bottom text-forest transition-[width] duration-500 ease-out motion-reduce:transition-none"
      style={{ width }}
    >
      {words.map((word, i) => (
        <span
          key={word}
          ref={(el) => {
            refs.current[i] = el;
          }}
          className={`left-0 top-0 inline-block whitespace-nowrap px-[0.12em] pb-[0.09em] duration-500 ease-out motion-reduce:transition-none ${
            i === 0 ? "relative" : "absolute"
          } ${i === current
              ? "translate-y-0 transition-transform"
              : i === (current + words.length - 1) % words.length
                ? "-translate-y-full transition-transform"
                : "translate-y-full transition-none"
          }`}
        >
          {word}
        </span>
      ))}
    </span>
  );
}
