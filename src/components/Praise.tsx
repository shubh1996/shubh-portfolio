"use client";

import { useRef } from "react";
import { contact, praise } from "@/data/site";
import { Fingers } from "./Fingers";
import { useCorrections } from "./useCorrections";

export function Praise() {
  const list = useRef<HTMLUListElement>(null);
  useCorrections(list);

  return (
    <section className="praise" id="praise" data-handy="praise">
      <h2 className="squash">The AI also wrote his reviews</h2>
      <p className="lead">We crossed those out. These are from people who have met him.</p>
      <ul ref={list}>
        {praise.map((p) => (
          <li key={p.name}>
            <p className="draft">
              <del>{p.draft}</del>
            </p>
            <figure>
              <blockquote>&ldquo;{p.quote}&rdquo;</blockquote>
              <figcaption>{p.name}{p.from}</figcaption>
            </figure>
          </li>
        ))}
      </ul>
      <p className="source">
        Quoted from <a href={contact.linkedin}>his LinkedIn recommendations</a>.
      </p>
      <Fingers color="var(--pink)" />
    </section>
  );
}
