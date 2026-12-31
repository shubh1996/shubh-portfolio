import { projects } from "@/data/site";
import { Fingers } from "./Fingers";

export function Work() {
  return (
    <section className="work" id="work" data-handy="work">
      <h2 className="squash">Things he built with the usual number of fingers</h2>
      <ul>
        {projects.map((project) => (
          <li key={project.name}>
            <h3>{project.name}</h3>
            <p>{project.what}</p>
            <p className="links">
              {project.live && (
                <a href={project.live} target="_blank" rel="noreferrer" aria-label={`Open ${project.name}`}>
                  Open it
                </a>
              )}
              {project.code && (
                <a href={project.code} target="_blank" rel="noreferrer" aria-label={`Code for ${project.name}`}>
                  Read the code
                </a>
              )}
            </p>
          </li>
        ))}
      </ul>
      <Fingers color="var(--sky)" />
    </section>
  );
}
