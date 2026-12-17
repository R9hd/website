import { Fragment } from "react";
import {
  person,
  intro,
  experience,
  projects,
  recognition,
  skills,
  education,
  certifications,
  volunteering,
  glance,
  process,
} from "./data/profile";
import ContactForm from "./components/ContactForm";

const nav = [
  { id: "work", label: "Work" },
  { id: "experience", label: "Experience" },
  { id: "recognition", label: "Recognition" },
  { id: "contact", label: "Contact" },
];

// Turns "[[text]]" into a highlighter mark.
function Marked({ text }) {
  const parts = text.split(/\[\[(.+?)\]\]/g);
  return parts.map((part, i) =>
    i % 2 === 1 ? (
      <mark key={i} className="marker" style={{ "--i": Math.floor(i / 2) }}>
        {part}
      </mark>
    ) : (
      <Fragment key={i}>{part}</Fragment>
    )
  );
}

function External({ href, children, className }) {
  return (
    <a href={href} className={className} target="_blank" rel="noopener noreferrer">
      {children}
    </a>
  );
}

function Section({ id, title, intro, tone, children }) {
  return (
    <section
      id={id}
      className={`band${tone ? ` band-${tone}` : ""}`}
      aria-labelledby={`${id}-title`}
    >
      <div className="wrap section">
        <div className="section-head">
          <h2 id={`${id}-title`} className="section-title">
            {title}
          </h2>
          {intro && <p className="section-intro">{intro}</p>}
        </div>
        <div className="section-body">{children}</div>
      </div>
    </section>
  );
}

function Header() {
  return (
    <header className="site-header">
      <div className="wrap header-inner">
        <a href="#top" className="monogram" aria-label="Raghad Alshihry, back to top">
          <span aria-hidden="true">RA</span>
        </a>
        <nav aria-label="Sections">
          <ul className="nav-list">
            {nav.map((item) => (
              <li key={item.id}>
                <a href={`#${item.id}`}>{item.label}</a>
              </li>
            ))}
          </ul>
        </nav>
        <External href={person.resume} className="header-resume">
          Résumé
        </External>
      </div>
    </header>
  );
}

function Hero() {
  return (
    <section id="top" className="hero wrap">
      <p className="hero-name">
        {person.name}
        <span className="hero-role">
          {person.role}, {person.location.split(",")[0]}
        </span>
      </p>
      <h1 className="hero-title">I sit between the business and the build.</h1>
      <div className="hero-grid">
        <div>
      <div className="hero-copy">
        {intro.map((p) => (
          <p key={p}>
            <Marked text={p} />
          </p>
        ))}
      </div>
      <div className="hero-actions">
        <a className="button button-primary" href={`mailto:${person.email}`}>
          Email me
        </a>
        <External className="button" href={person.resume}>
          View résumé
        </External>
        {person.links.map((l) => (
          <External key={l.label} className="text-link" href={l.url}>
            {l.label}
          </External>
        ))}
      </div>
      <p className="hero-status">
        <span className="status-dot" aria-hidden="true" />
        {person.availability}
      </p>
        </div>
        <dl className="glance">
          {glance.map((g) => (
            <div key={g.term}>
              <dt>{g.term}</dt>
              <dd>{g.value}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}

function Process() {
  return (
    <Section
      id="process"
      title="How I work"
      intro="From a business need to software that holds up, with numbers from my time at WAJJAD."
    >
      <ol className="process">
        {process.map((step, i) => (
          <li key={step.title} className="step">
            <span className="step-number" aria-hidden="true">
              {i + 1}
            </span>
            <h3 className="item-title">{step.title}</h3>
            <p className="step-text">{step.text}</p>
            <p className="step-proof">
              <Marked text={step.proof} />
            </p>
          </li>
        ))}
      </ol>
    </Section>
  );
}

function Work() {
  return (
    <Section
      id="work"
      title="Selected work"
      intro="Three apps I took from requirements to a working release."
    >
      <ol className="projects">
        {projects.map((p) => (
          <li key={p.name} className="project">
            <div className="project-visual" style={{ "--tint": p.tint }}>
              {p.image ? (
                <img className="project-logo" src={p.image} alt={`${p.name} logo`} loading="lazy" />
              ) : (
                <span className="project-wordmark" aria-hidden="true">
                  {p.name}
                </span>
              )}
              <dl className="project-facts">
                <div>
                  <dt>When</dt>
                  <dd>{p.period}</dd>
                </div>
                <div>
                  <dt>Context</dt>
                  <dd>{p.context}</dd>
                </div>
                <div>
                  <dt>Built with</dt>
                  <dd>{p.stack.join(", ")}</dd>
                </div>
              </dl>
            </div>
            <div className="project-text">
              <h3 className="project-name">{p.name}</h3>
              <p className="project-summary">{p.summary}</p>
              {p.result && (
                <p className="project-result">
                  <mark className="marker">{p.result}</mark>
                </p>
              )}
              <p className="prose">{p.story}</p>
              <ul className="ticks">
                {p.points.map((pt) => (
                  <li key={pt}>{pt}</li>
                ))}
              </ul>
              {p.links.length > 0 && (
                <p className="project-links">
                  {p.links.map((l) => (
                    <External key={l.url} className="text-link" href={l.url}>
                      {l.label}
                    </External>
                  ))}
                </p>
              )}
            </div>
          </li>
        ))}
      </ol>
    </Section>
  );
}

function Experience() {
  return (
    <Section id="experience" title="Experience">
      <ol className="timeline">
        {experience.map((job) => (
          <li key={job.org} className="job">
            <p className="job-period">{job.period}</p>
            <div>
              <h3 className="item-title">
                {job.role}, {job.org}
              </h3>
              <p className="meta">
                {job.type}. {job.place}.
              </p>
              <ul className="ticks">
                {job.points.map((pt) => (
                  <li key={pt}>{pt}</li>
                ))}
              </ul>
            </div>
          </li>
        ))}
      </ol>
    </Section>
  );
}

function Recognition() {
  return (
    <Section id="recognition" title="Recognition" tone="ink">
      <ul className="awards">
        {recognition.map((r) => (
          <li key={r.title} className="award">
            <p className="award-mark">{r.mark}</p>
            <div>
              <h3 className="item-title">{r.title}</h3>
              <p className="prose">{r.detail}</p>
              <p className="meta">{r.date}</p>
            </div>
          </li>
        ))}
      </ul>
    </Section>
  );
}

function Skills() {
  return (
    <Section id="skills" title="Skills">
      <div className="skills">
        {skills.map((s) => (
          <div key={s.group}>
            <h3 className="item-title">{s.group}</h3>
            <ul className="plain">
              {s.items.map((i) => (
                <li key={i}>{i}</li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </Section>
  );
}

function Education() {
  return (
    <Section
      id="education"
      title="Education"
      intro={`A degree in Information Systems, plus ${certifications.length} certificates.`}
      tone="white"
    >
      <div className="degree">
        <h3 className="item-title">{education.school}</h3>
        <p className="prose">
          {education.degree}. {education.grade}.
        </p>
        <p className="meta">{education.period}</p>
        <p className="prose muted">{education.note}</p>
      </div>
      <table className="certs">
        <caption className="sr-only">Certificates</caption>
        <thead>
          <tr>
            <th scope="col">Certificate</th>
            <th scope="col">Issued by</th>
            <th scope="col">Date</th>
          </tr>
        </thead>
        <tbody>
          {certifications.map((c) => (
            <tr key={c.name}>
              <td>
                {c.url ? (
                  <External href={c.url} className="text-link">
                    {c.name}
                  </External>
                ) : (
                  c.name
                )}
              </td>
              <td>{c.issuer}</td>
              <td className="nowrap">{c.date}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </Section>
  );
}

function Volunteering() {
  return (
    <Section id="volunteering" title="Volunteering">
      <ul className="volunteer">
        {volunteering.map((v) => (
          <li key={v.role}>
            <h3 className="item-title">{v.role}</h3>
            <p className="meta">
              {v.org}, {v.period}
            </p>
            <p className="prose">{v.note}</p>
            {v.url && (
              <p className="project-links">
                <External className="text-link" href={v.url}>
                  {v.urlLabel}
                </External>
              </p>
            )}
          </li>
        ))}
      </ul>
    </Section>
  );
}

function Contact() {
  return (
    <Section id="contact" title="Contact">
      <div className="contact">
        <div>
          <p className="contact-lead">
            Hiring for a business or systems analyst role, or need someone to turn a
            messy brief into a clear spec? Write to me.
          </p>
          <a className="contact-email" href={`mailto:${person.email}`}>
            {person.email}
          </a>
          <p className="project-links">
            {person.links.map((l) => (
              <External key={l.label} className="text-link" href={l.url}>
                {l.label}
              </External>
            ))}
            <External className="text-link" href={person.resume}>
              Résumé
            </External>
          </p>
        </div>
        <ContactForm email={person.email} />
      </div>
    </Section>
  );
}

export default function App() {
  const year = new Date().getFullYear();
  return (
    <>
      <a className="skip-link" href="#main">
        Skip to content
      </a>
      <Header />
      <main id="main">
        <Hero />
        <Process />
          <Work />
          <Experience />
          <Recognition />
          <Skills />
          <Education />
          <Volunteering />
          <Contact />
      </main>
      <footer className="site-footer wrap">
        <p>
          © {year} {person.name}
        </p>
      </footer>
    </>
  );
}
