import { Fragment } from "react";
import ContactForm from "./components/ContactForm";

const navIds = ["work", "projects", "experience", "recognition", "contact"];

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

function Header({ c }) {
  return (
    <header className="site-header">
      <div className="wrap header-inner">
        <a href="#top" className="monogram" aria-label={c.ui.backToTop}>
          <span aria-hidden="true">RA</span>
        </a>
        <nav aria-label={c.ui.sectionsLabel}>
          <ul className="nav-list">
            {navIds.map((id) => (
              <li key={id}>
                <a href={`#${id}`}>{c.ui.nav[id]}</a>
              </li>
            ))}
          </ul>
        </nav>
        <div className="header-end">
          <a
            className="lang-switch"
            href={c.ui.switchHref}
            lang={c.ui.otherLang}
            hrefLang={c.ui.otherLang}
            title={c.ui.switchLabel}
          >
            {c.ui.switchTo}
          </a>
          <External href={c.person.resume} className="header-resume">
            {c.ui.resume}
          </External>
        </div>
      </div>
    </header>
  );
}

function Hero({ c }) {
  const { person, intro, glance, ui } = c;
  return (
    <section id="top" className="hero wrap">
      <p className="hero-name">
        {person.name}
        <span className="hero-role">
          {person.role}
          {ui.sep}
          {person.location.split(/[,،]/)[0]}
        </span>
      </p>
      <h1 className="hero-title">{ui.heroTitle}</h1>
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
          {ui.emailMe}
        </a>
        <External className="button" href={person.resume}>
          {ui.viewResume}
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

function Process({ c }) {
  return (
    <Section id="process" title={c.ui.process.title} intro={c.ui.process.intro}>
      <ol className="process">
        {c.process.map((step, i) => (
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

function Acronym({ acronym }) {
  return (
    <div className="acronym">
      <p className="acronym-label">{acronym.label}</p>
      <ul className="acronym-list">
        {acronym.items.map((item, i) => (
          <li key={i}>
            <span className="acronym-letter" aria-hidden="true">
              {item.letter}
            </span>
            <span className="acronym-term" lang="en" dir="ltr">
              {item.term}
            </span>
            {item.note && <span className="acronym-note">{item.note}</span>}
          </li>
        ))}
      </ul>
    </div>
  );
}

function ProjectItem({ p, c }) {
  const t = c.ui.work;
  return (
    <li className={`project${p.video ? " project-has-video" : ""}`}>
      <div className="project-visual" style={{ "--tint": p.tint }}>
        {p.video ? (
          <video
            className="project-video"
            src={p.video.src}
            poster={p.video.poster}
            aria-label={t.videoLabel(p.name)}
            controls
            muted
            loop
            playsInline
            preload="none"
          />
        ) : p.image ? (
          <img className="project-logo" src={p.image} alt={t.logoAlt(p.name)} loading="lazy" />
        ) : (
          <span className="project-wordmark" aria-hidden="true">
            {p.name}
          </span>
        )}
        <dl className="project-facts">
          <div>
            <dt>{t.when}</dt>
            <dd>{p.period}</dd>
          </div>
          <div>
            <dt>{t.context}</dt>
            <dd>{p.context}</dd>
          </div>
          <div>
            <dt>{t.builtWith}</dt>
            <dd>{p.stack.join(c.ui.sep)}</dd>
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
        {p.acronym && <Acronym acronym={p.acronym} />}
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
  );
}

function Work({ c }) {
  return (
    <Section id="work" title={c.ui.work.title} intro={c.ui.work.intro}>
      <ol className="projects">
        {c.projects
          .filter((p) => p.featured)
          .map((p) => (
            <ProjectItem key={p.name} p={p} c={c} />
          ))}
      </ol>
    </Section>
  );
}

function Projects({ c }) {
  return (
    <Section id="projects" title={c.ui.projects.title} intro={c.ui.projects.intro} tone="white">
      <ol className="projects">
        {c.projects
          .filter((p) => !p.featured)
          .map((p) => (
            <ProjectItem key={p.name} p={p} c={c} />
          ))}
      </ol>
    </Section>
  );
}

function Experience({ c }) {
  return (
    <Section id="experience" title={c.ui.experience.title}>
      <ol className="timeline">
        {c.experience.map((job) => (
          <li key={job.org} className="job">
            <p className="job-period">{job.period}</p>
            <div>
              <h3 className="item-title">
                {job.role}
                {c.ui.sep}
                {job.org}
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

function Recognition({ c }) {
  return (
    <Section id="recognition" title={c.ui.recognition.title} tone="ink">
      <ul className="awards">
        {c.recognition.map((r) => (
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

function Skills({ c }) {
  return (
    <Section id="skills" title={c.ui.skills.title}>
      <div className="skills">
        {c.skills.map((s) => (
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

function Education({ c }) {
  const { education, certifications } = c;
  const t = c.ui.education;
  return (
    <Section
      id="education"
      title={t.title}
      intro={t.intro(certifications.length)}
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
        <caption className="sr-only">{t.certificates}</caption>
        <thead>
          <tr>
            <th scope="col">{t.certificate}</th>
            <th scope="col">{t.issuer}</th>
            <th scope="col">{t.date}</th>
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

function Volunteering({ c }) {
  return (
    <Section id="volunteering" title={c.ui.volunteering.title}>
      <ul className="volunteer">
        {c.volunteering.map((v) => (
          <li key={v.role}>
            <h3 className="item-title">{v.role}</h3>
            <p className="meta">
              {v.org}
              {c.ui.sep}
              {v.period}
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

function Contact({ c }) {
  const { person, ui } = c;
  return (
    <Section id="contact" title={ui.contact.title}>
      <div className="contact">
        <div>
          <p className="contact-lead">{ui.contact.lead}</p>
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
              {ui.resume}
            </External>
          </p>
        </div>
        <ContactForm email={person.email} t={ui.contact} />
      </div>
    </Section>
  );
}

export default function App({ c }) {
  const year = new Date().getFullYear();
  return (
    <>
      <a className="skip-link" href="#main">
        {c.ui.skip}
      </a>
      <Header c={c} />
      <main id="main">
        <Hero c={c} />
        <Process c={c} />
        <Work c={c} />
        <Projects c={c} />
        <Experience c={c} />
        <Recognition c={c} />
        <Skills c={c} />
        <Education c={c} />
        <Volunteering c={c} />
        <Contact c={c} />
      </main>
      <footer className="site-footer wrap">
        <p>
          © {year} {c.person.name}
        </p>
      </footer>
    </>
  );
}
