import { certifications, contact, early, education, jobs, languages, praise, projects, skills } from "@/data/site";

export function Boring({ onBack }: { onBack: () => void }) {
  return (
    <main className="boring">
      <button type="button" onClick={onBack}>
        Bring back the fingers
      </button>
      <h1>Shubh Mehta</h1>
      <p>Engineering manager, Bengaluru. PMP certified, with 8+ years across web, mobile and AI products.</p>
      <p>
        <a href={`mailto:${contact.email}`}>{contact.email}</a>, <a href={contact.linkedin}>LinkedIn</a>,{" "}
        <a href={contact.github}>GitHub</a>
      </p>

      <h2>Experience</h2>
      {jobs.map((job) => (
        <article key={job.company}>
          <h3>
            {job.role}, {job.company}
          </h3>
          <p className="dates">{job.dates}</p>
          <p>{job.fact}</p>
          <ul>
            {job.more.map((line) => (
              <li key={line}>{line}</li>
            ))}
          </ul>
        </article>
      ))}

      <h2>Early roles and volunteering</h2>
      <ul>
        {early.map((item) => (
          <li key={item.name}>
            <strong>{item.name}</strong> ({item.dates}): {item.what}
          </li>
        ))}
      </ul>

      <h2>What colleagues say</h2>
      <ul>
        {praise.map((p) => (
          <li key={p.name}>
            &ldquo;{p.quote}&rdquo; {p.name}{p.from}
          </li>
        ))}
      </ul>

      <h2>Projects</h2>
      <ul>
        {projects.map((p) => (
          <li key={p.name}>
            {p.live || p.code ? <a href={p.live ?? p.code}>{p.name}</a> : <strong>{p.name}</strong>}: {p.what}
          </li>
        ))}
      </ul>

      <h2>Skills</h2>
      <p>{skills.join(", ")}</p>

      <h2>Education and certifications</h2>
      <ul>
        <li>{education}</li>
        <li>{languages}</li>
        {certifications.map((c) => (
          <li key={c}>{c}</li>
        ))}
      </ul>
    </main>
  );
}
