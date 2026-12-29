"use client";

import { useRef } from "react";
import { early, jobs } from "@/data/site";
import { Fingers } from "./Fingers";
import { useCorrections } from "./useCorrections";

export function Career() {
  const list = useRef<HTMLOListElement>(null);
  useCorrections(list);

  return (
    <section className="career" id="career" data-handy="career">
      <h2 className="squash">The AI wrote his CV. He had some notes.</h2>
      <ol ref={list}>
        {jobs.map((job) => (
          <li key={job.company}>
            <div className="where">
              <h3>{job.company}</h3>
              <p>{job.role}</p>
              <p>{job.dates}</p>
            </div>
            <div>
              <p className="draft">
                <del>{job.draft}</del>
              </p>
              <p className="fact">{job.fact}</p>
              <ul className="more">
                {job.more.map((line) => (
                  <li key={line}>{line}</li>
                ))}
              </ul>
            </div>
          </li>
        ))}
      </ol>
      <div className="early">
        <h3>Before anyone let him manage people</h3>
        <dl>
          {early.map((item) => (
            <div key={item.name}>
              <dt>
                {item.name} <span>{item.dates}</span>
              </dt>
              <dd>{item.what}</dd>
            </div>
          ))}
        </dl>
      </div>
      <Fingers color="var(--orange)" />
    </section>
  );
}
