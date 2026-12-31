"use client";

import { useEffect, useRef, useState, type CSSProperties } from "react";

const START = "https://www.example.com/a/very/long/link/that/nobody/asked/for?utm_source=desperation";
const STEPS = [1, 0.55, 0.28, 0.12, 0.04, 0.008];
const quips = [
  "A long link. Embarrassing for everyone.",
  "Shorter already.",
  "Hold on, it's going in.",
  "Fits in a pocket.",
  "Fits between two other links.",
  "This is the shortest link on the internet. Please don't sneeze.",
];

export function Squisher() {
  const [url, setUrl] = useState(START);
  const [step, setStep] = useState(0);
  const [widths, setWidths] = useState({ box: 0, text: 0 });
  const [copied, setCopied] = useState("");
  const box = useRef<HTMLDivElement>(null);
  const text = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const observer = new ResizeObserver(() => {
      if (box.current && text.current) setWidths({ box: box.current.clientWidth, text: text.current.offsetWidth });
    });
    if (box.current) observer.observe(box.current);
    if (text.current) observer.observe(text.current);
    return () => observer.disconnect();
  }, []);

  const room = Math.max(0, widths.box - 150);
  const full = widths.text ? Math.min(1, room / widths.text) : 1;
  const scale = full * STEPS[step];
  const before = Math.round(widths.text * full);
  const now = Math.max(1, Math.round(widths.text * scale));
  const shorter = Math.round((1 - STEPS[step]) * 100);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(url);
      setCopied("Copied. It springs back to full size when you paste it.");
    } catch {
      setCopied("Your browser wouldn't let us copy it.");
    }
  };

  return (
    <article className="squisher">
      <h3>URL shortener</h3>
      <p>Makes any link shorter by squeezing it. All the letters stay in.</p>
      <label htmlFor="long-link">Your long link</label>
      <input
        id="long-link"
        value={url}
        maxLength={300}
        spellCheck={false}
        autoComplete="off"
        onChange={(e) => {
          setUrl(e.target.value);
          setStep(0);
          setCopied("");
        }}
      />
      <div
        className="press"
        ref={box}
        aria-hidden="true"
        style={{ "--gap": `${widths.text * scale}px`, "--tall": 1 + step * 0.42 } as CSSProperties}
      >
        <i className="squeeze left" />
        <span className="victim">
          <span ref={text} style={{ transform: `translate(-50%, -50%) scale(${scale}, var(--tall))` }}>
            {url || " "}
          </span>
        </span>
        <i className="squeeze right" />
      </div>
      <div className="controls">
        <button type="button" className="big" disabled={!url} onClick={() => setStep(step === STEPS.length - 1 ? 0 : step + 1)}>
          {step === 0 ? "Shorten" : step === STEPS.length - 1 ? "Let it breathe" : "Shorter"}
        </button>
        <button type="button" onClick={copy} disabled={!url}>
          Copy short link
        </button>
        <p aria-live="polite">
          {copied ||
            (step && url
              ? `${quips[step]} It was ${before} pixels long and now it's ${now}. That's ${shorter}% shorter with the same ${url.length} characters.`
              : quips[0])}
        </p>
      </div>
    </article>
  );
}
