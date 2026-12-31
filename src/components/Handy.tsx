"use client";

import { useEffect, useState } from "react";

const lines: Record<string, string> = {
  career: "I wrote this part. He keeps crossing it out. I think he's shy.",
  skills: "I counted sixteen fingers. A healthy adult hand.",
  work: "I could have built all of these. I didn't, but I could describe it.",
  praise: "My reviews were longer and had more adjectives. I stand by all of them.",
  toys: "These tools are extremely useful and I will not be taking questions.",
  hello: "Shall I write the email for you? It will be nine paragraphs.",
};

/** The assistant nobody asked for. */
export function Handy() {
  const [section, setSection] = useState<string | null>(null);
  const [quiet, setQuiet] = useState<string | null>(null);
  const [state, setState] = useState<"on" | "hurt" | "gone">("on");

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) =>
        entries.forEach((entry) => {
          if (entry.isIntersecting) setSection((entry.target as HTMLElement).dataset.handy ?? null);
        }),
      { rootMargin: "-50% 0px -50% 0px" },
    );
    document.querySelectorAll("[data-handy]").forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  // Says its line, then gets out of the way.
  useEffect(() => {
    if (!section) return;
    const timer = setTimeout(() => setQuiet(section), 5000);
    return () => clearTimeout(timer);
  }, [section]);

  useEffect(() => {
    if (state !== "hurt") return;
    const timer = setTimeout(() => setState("gone"), 2600);
    return () => clearTimeout(timer);
  }, [state]);

  if (!section || state === "gone") return null;

  return (
    <aside className="handy" aria-label="Handy, a joke assistant">
      {(state === "hurt" || quiet !== section) && (
      <div className="bubble" key={state + section}>
        <p>{state === "hurt" ? "Great feedback! I'll be inside the glove." : lines[section]}</p>
        {state === "on" && (
          <button type="button" onClick={() => setState("hurt")}>
            Go away
          </button>
        )}
      </div>
      )}
      <button type="button" className={`handy-finger ${state}`} aria-label="Ask Handy" onClick={() => setQuiet(null)}>
        <i />
        <i />
      </button>
    </aside>
  );
}
