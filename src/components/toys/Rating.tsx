"use client";

import { useEffect, useState } from "react";

const thanks = [
  "Five stars! We didn't touch anything.",
  "Five again. You're so consistent.",
  "Our finger slipped. Five.",
  "The people have spoken, and they said five.",
];

export function Rating() {
  const [stars, setStars] = useState(0);
  const [target, setTarget] = useState(0);
  const [tries, setTries] = useState(0);
  const helping = target > 0 && stars < 5;

  useEffect(() => {
    if (!helping) return;
    const timer = setTimeout(() => setStars((n) => n + 1), stars === target ? 700 : 260);
    return () => clearTimeout(timer);
  }, [helping, stars, target]);

  const rate = (n: number) => {
    setStars(n);
    setTarget(n);
    setTries((t) => t + 1);
  };

  return (
    <article className="rating">
      <h3>Honest feedback form</h3>
      <p>Rate this website. Be as harsh as you like.</p>
      <div className="stars" role="group" aria-label="Your rating">
        {[1, 2, 3, 4, 5].map((n) => (
          <button key={n} type="button" className={n <= stars ? "lit" : ""} aria-label={`${n} out of 5`} onClick={() => rate(n)}>
            <svg viewBox="0 0 40 40" aria-hidden="true">
              <path d="M20 3l5 11.5 12.5 1.2-9.4 8.3 2.7 12.2L20 29.8 9.200 36.200l2.700-12.200-9.400-8.300L15 14.500z" />
            </svg>
          </button>
        ))}
        {helping && <i className="helper" style={{ left: `${stars * 20}%` }} aria-hidden="true" />}
      </div>
      <p className="says" aria-live="polite">
        {!tries ? "Your opinion matters to us." : helping ? "Let me help you with that." : thanks[(tries - 1) % thanks.length]}
      </p>
    </article>
  );
}
