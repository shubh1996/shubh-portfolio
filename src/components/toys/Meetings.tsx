"use client";

import { useState } from "react";

type Meeting = { id: number; title: string };

const accepted = [
  "Follow-up to the quick sync",
  "Notes from the quick sync, read aloud",
  "Alignment on the follow-up",
  "Retro of the alignment",
  "Pre-meeting for the retro",
  "Quick sync about syncs",
  "Optional, but we'll notice",
  "Sync to pick a better sync time",
  "Brainstorm: fewer meetings",
];
const declined = [
  "Why did you decline?",
  "Declining, a workshop",
  "Your calendar and your feelings",
  "Decline review board",
];
const FULL = 9;
const first: Meeting[] = [{ id: 0, title: "Quick sync" }];

export function Meetings() {
  const [list, setList] = useState(first);
  const [count, setCount] = useState(1);
  const full = list.length >= FULL;

  const answer = (meeting: Meeting, yes: boolean) => {
    const pool = yes ? accepted : declined;
    const fresh = Array.from({ length: yes ? 2 : 3 }, (_, i) => ({
      id: count + i,
      title: i < 2 || !yes ? pool[(count + i) % pool.length] : accepted[i],
    }));
    setList((all) => all.flatMap((m) => (m.id === meeting.id ? fresh : [m])).slice(0, FULL));
    setCount(count + fresh.length);
  };

  return (
    <article className="meetings">
      <h3>Calendar cleaner</h3>
      <p>You have {list.length === 1 ? "one meeting" : `${list.length} meetings`}. Answer it to clear your day.</p>
      {full ? (
        <div className="done">
          <p className="says">Your day is full. You can start working at 23:40.</p>
          <button
            type="button"
            onClick={() => {
              setList(first);
              setCount(1);
            }}
          >
            Quit and start over
          </button>
        </div>
      ) : (
        <ul>
          {list.map((m) => (
            <li key={m.id}>
              <span>{m.title}</span>
              <button type="button" onClick={() => answer(m, true)} aria-label={`Accept ${m.title}`}>
                Accept
              </button>
              <button type="button" onClick={() => answer(m, false)} aria-label={`Decline ${m.title}`}>
                Decline
              </button>
            </li>
          ))}
        </ul>
      )}
    </article>
  );
}
