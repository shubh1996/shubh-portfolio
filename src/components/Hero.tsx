"use client";

import dynamic from "next/dynamic";
import { useEffect, useState, type CSSProperties } from "react";
import { Fingers } from "./Fingers";
import { useReducedMotion } from "./useReducedMotion";

const Glove = dynamic(() => import("./Glove"), { ssr: false });

const MOST = 17;
const attempts = [
  ["Shoob", "Mehhta"],
  ["Shubbh", "Metha"],
  ["Shhub", "Mehtta"],
  ["Shubh", "Mehta"],
];

function remark(fingers: number, burst: boolean) {
  if (burst) return "Too many. The AI has been spoken to. Back to six.";
  if (fingers === 6) return "Six fingers. The AI says this is correct.";
  if (fingers < 9) return `${fingers} fingers. The AI calls this an upgrade.`;
  if (fingers < 12) return `${fingers} fingers. Typing speed is now a safety issue.`;
  if (fingers < 15) return `${fingers} fingers. Gloves are no longer sold in this size.`;
  if (fingers < MOST) return `${fingers} fingers. Please think about the glove.`;
  return `${fingers} fingers. One more and it goes.`;
}

function Word({ text, offset }: { text: string; offset: number }) {
  return (
    <span className="word">
      {[...text].map((letter, i) => (
        <span key={i} style={{ "--i": i + offset } as CSSProperties}>
          {letter}
        </span>
      ))}
    </span>
  );
}

export function Hero({ onBoring }: { onBoring: () => void }) {
  const still = useReducedMotion();
  const [fingers, setFingers] = useState(6);
  const [burst, setBurst] = useState(false);
  const [attempt, setAttempt] = useState(0);
  const last = attempts.length - 1;

  useEffect(() => {
    if (attempt >= last) return;
    const timer = setTimeout(() => setAttempt((n) => n + 1), attempt === 0 ? 1500 : 520);
    return () => clearTimeout(timer);
  }, [attempt, last]);

  const poke = () => {
    setBurst(fingers >= MOST);
    setFingers(fingers >= MOST ? 6 : fingers + 1);
  };

  const [first, second] = attempts[still ? last : attempt];

  return (
    <header className="hero" id="top">
      <nav aria-label="Main">
        <a href="#career">Career</a>
        <a href="#work">Work</a>
        <a href="#toys">Toys</a>
        <a href="#hello">Say hello</a>
        <button type="button" onClick={onBoring}>
          Normal version
        </button>
      </nav>

      <h1>
        <span className="sr-only">Shubh Mehta</span>
        <span aria-hidden="true">
          <Word text={first} offset={0} />
          <Word text={second} offset={3} />
        </span>
      </h1>

      <Glove fingers={fingers} onPoke={poke} />

      <div className="intro">
        <p>
          Engineering manager in Bengaluru. He runs three worker-safety teams at Itron. We asked an AI to draw his glove.
        </p>
        <button type="button" className="big" onClick={poke}>
          Add a finger
        </button>
        <p className="remark" aria-live="polite">
          {remark(fingers, burst)}
        </p>
      </div>

      <Fingers color="var(--hivis)" />
    </header>
  );
}
