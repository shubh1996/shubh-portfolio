"use client";

import { useEffect, useSyncExternalStore } from "react";
import { Boring } from "@/components/Boring";
import { Career } from "@/components/Career";
import { Curtain } from "@/components/Fingers";
import { Handy } from "@/components/Handy";
import { Hello } from "@/components/Hello";
import { Hero } from "@/components/Hero";
import { Praise } from "@/components/Praise";
import { Skills } from "@/components/Skills";
import { Toys } from "@/components/Toys";
import { Work } from "@/components/Work";

const watchHash = (notify: () => void) => {
  window.addEventListener("hashchange", notify);
  return () => window.removeEventListener("hashchange", notify);
};

export default function Home() {
  // The normal version lives at /#normal, so it can be linked to directly.
  const boring = useSyncExternalStore(watchHash, () => window.location.hash === "#normal", () => false);

  useEffect(() => {
    if (boring) {
      window.scrollTo(0, 0);
      return;
    }
    // Headings get squashed by how fast you scroll.
    let previous = window.scrollY;
    let squash = 0;
    let frame = 0;
    const settle = () => {
      const now = window.scrollY;
      squash += (Math.max(-60, Math.min(60, now - previous)) - squash) * 0.18;
      previous = now;
      document.documentElement.style.setProperty("--squash", (squash / 60).toFixed(3));
      frame = Math.abs(squash) > 0.2 ? requestAnimationFrame(settle) : 0;
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(settle);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      cancelAnimationFrame(frame);
    };
  }, [boring]);

  if (boring) return <Boring onBack={() => (window.location.hash = "top")} />;

  return (
    <>
      <Curtain />
      <Hero onBoring={() => (window.location.hash = "normal")} />
      <main>
        <Career />
        <Skills />
        <Work />
        <Praise />
        <Toys />
      </main>
      <Hello />
      <Handy />
    </>
  );
}
