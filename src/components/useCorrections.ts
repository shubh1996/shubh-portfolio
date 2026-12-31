import { useEffect, type RefObject } from "react";

/** Crosses out the AI's draft in each direct child once it scrolls into view. */
export function useCorrections(list: RefObject<HTMLElement | null>) {
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) =>
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          entry.target.classList.add("corrected");
          observer.unobserve(entry.target);
        }),
      { rootMargin: "0px 0px -35% 0px" },
    );
    list.current?.querySelectorAll(":scope > li").forEach((item) => observer.observe(item));
    return () => observer.disconnect();
  }, [list]);
}
