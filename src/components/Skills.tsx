import type { CSSProperties } from "react";
import { skills } from "@/data/site";
import { Fingers } from "./Fingers";

const reach = [78, 94, 86, 100, 74, 90, 97, 82, 70, 92, 84, 99, 66, 76, 88, 72];

export function Skills() {
  return (
    <section className="skills" id="skills" data-handy="skills">
      <h2 className="squash">One finger per skill</h2>
      <ul>
        {skills.map((skill, i) => (
          <li key={skill} style={{ "--h": `${reach[i]}%`, "--d": `${(i * 0.53) % 2.4}s` } as CSSProperties}>
            <span>{skill}</span>
          </li>
        ))}
      </ul>
      <Fingers color="var(--mint)" />
    </section>
  );
}
