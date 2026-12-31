"use client";

import { useState } from "react";

const operations = {
  "+": (a: number, b: number) => a + b,
  "-": (a: number, b: number) => a - b,
  "×": (a: number, b: number) => a * b,
};
type Sign = keyof typeof operations;

const tidy = (n: number) => String(Math.round(n * 1e6) / 1e6);

const grovel: ((right: number) => string)[] = [
  (n) => `It's ${tidy(n)}. I am certain.`,
  (n) => `You're absolutely right to question that. It's ${tidy(n + 2)}.`,
  (n) => `Great catch! I forgot to carry the vibes. It's ${tidy(n * 10 + 1)}.`,
  () => "I apologise for the confusion. It's a Tuesday.",
  (n) => `Let me think step by step. Step one: panic. It's ${tidy(n - 7)}.`,
  () => "What would you like it to be? I just want us to be okay.",
  (n) => `Fine. We checked with a normal calculator and it's ${tidy(n)}. It was right the first time.`,
];

export function Calculator() {
  const [a, setA] = useState("2");
  const [b, setB] = useState("2");
  const [sign, setSign] = useState<Sign>("+");
  const [doubt, setDoubt] = useState(-1);

  const answer = operations[sign](Number(a), Number(b));
  const ready = a !== "" && b !== "" && Number.isFinite(answer);
  const change = (set: (value: string) => void) => (value: string) => {
    set(value);
    setDoubt(-1);
  };

  return (
    <article className="calculator">
      <h3>Calculator with AI</h3>
      <p>Ask it once and it&apos;s perfect. Ask it twice and it&apos;s in love with you.</p>
      <form
        onSubmit={(e) => {
          e.preventDefault();
          if (ready) setDoubt(0);
        }}
      >
        <input type="number" step="any" aria-label="First number" value={a} onChange={(e) => change(setA)(e.target.value)} />
        <select aria-label="Operation" value={sign} onChange={(e) => change((v) => setSign(v as Sign))(e.target.value)}>
          {Object.keys(operations).map((s) => (
            <option key={s}>{s}</option>
          ))}
        </select>
        <input type="number" step="any" aria-label="Second number" value={b} onChange={(e) => change(setB)(e.target.value)} />
        <button type="submit" disabled={!ready}>
          Ask
        </button>
      </form>
      <p className="says" aria-live="polite" key={doubt}>
        {doubt < 0 ? "I'm ready. I'm so ready." : grovel[doubt](answer)}
      </p>
      {doubt >= 0 && doubt < grovel.length - 1 && (
        <button type="button" onClick={() => setDoubt(doubt + 1)}>
          Are you sure?
        </button>
      )}
    </article>
  );
}
