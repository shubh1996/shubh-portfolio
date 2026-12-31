import { certifications, contact, education, languages } from "@/data/site";

export function Hello() {
  return (
    <footer className="hello" id="hello" data-handy="hello">
      <h2 className="squash">Shake his hand</h2>
      <p className="lead">He has the normal amount of fingers and answers email with most of them.</p>
      <p className="reach">
        <a href={`mailto:${contact.email}`}>{contact.email}</a>
        <a href={contact.linkedin} target="_blank" rel="noreferrer">
          LinkedIn
        </a>
        <a href={contact.github} target="_blank" rel="noreferrer">
          GitHub
        </a>
      </p>
      <div className="papers">
        <div>
          <p>{education}</p>
          <p>{languages}</p>
        </div>
        <ul>
          {certifications.map((c) => (
            <li key={c}>{c}</li>
          ))}
        </ul>
      </div>
    </footer>
  );
}
