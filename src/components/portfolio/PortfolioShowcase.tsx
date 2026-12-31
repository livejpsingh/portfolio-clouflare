import { useEffect, useState } from 'react';
import { developerProfile, type ProjectItem } from '../../data/profile';

interface PortfolioShowcaseProps {
  onOpenFde: () => void;
  onOpenLegal: () => void;
}

type ProjectFilter = 'All' | ProjectItem['category'];

const projectFilters: ProjectFilter[] = [
  'All',
  'Healthcare & Pharma',
  'AI & Agents',
  'Security',
  'Backend & Platforms',
  'Data & Lakehouse',
  'Mobile & Web',
];

export function PortfolioShowcase({ onOpenFde, onOpenLegal }: PortfolioShowcaseProps) {
  const [roleIndex, setRoleIndex] = useState(0);
  const [filter, setFilter] = useState<ProjectFilter>('All');

  useEffect(() => {
    const timer = window.setInterval(() => {
      setRoleIndex((i) => (i + 1) % developerProfile.rotatingRoles.length);
    }, 3000);
    return () => window.clearInterval(timer);
  }, []);

  const visibleProjects =
    filter === 'All'
      ? developerProfile.projects
      : developerProfile.projects.filter((p) => p.category === filter);

  return (
    <>
      {/* Hero Showcase */}
      <section className="showcase-hero" id="home">
        <div className="showcase-avatar" aria-hidden="true">
          {developerProfile.initials}
        </div>
        <div className="hero-eyebrow" style={{ justifyContent: 'center' }}>
          <span className="hero-dot" aria-hidden="true" />
          <span>{developerProfile.availability}</span>
        </div>
        <h1 className="showcase-name">
          <span className="gradient-text">{developerProfile.name}</span>
        </h1>
        <p className="showcase-person">
          {developerProfile.personName} · {developerProfile.title}
        </p>
        <p className="showcase-role-line" aria-live="polite">
          {developerProfile.rotatingRoles[roleIndex]}
          <span className="typing-cursor" aria-hidden="true">
            |
          </span>
        </p>
        <p className="showcase-tagline">{developerProfile.tagline}</p>

        <div className="showcase-actions">
          <a href="#projects" className="btn-primary">
            Explore Open-Source Projects ↓
          </a>
          <button type="button" className="btn-secondary" onClick={onOpenFde}>
            Future Direction: FDE Roadmap →
          </button>
          <button type="button" className="btn-secondary" onClick={onOpenLegal}>
            IP &amp; Legal Compliance
          </button>
        </div>

        <div className="showcase-social">
          <span>📍 {developerProfile.location}</span>
          <a href={`mailto:${developerProfile.email}`}>✉ {developerProfile.email}</a>
          {developerProfile.links.map((link) => (
            <a key={link.label} href={link.url} target="_blank" rel="noreferrer">
              {link.label} ↗
            </a>
          ))}
        </div>
      </section>

      {/* About: Who I Am Now vs Who I Want to Become */}
      <section className="section" id="about">
        <div className="section-header">
          <h2>About Me — Present &amp; Future Direction</h2>
          <p>{developerProfile.bio}</p>
        </div>
        <div className="about-grid">
          <div className="about-panel">
            <div className="about-panel-bar">
              <span className="window-dot red" />
              <span className="window-dot yellow" />
              <span className="window-dot green" />
              <span style={{ marginLeft: '0.35rem' }}>Where I Am Right Now</span>
            </div>
            <div className="about-panel-body">
              <h3>{developerProfile.title}</h3>
              <ul>
                {developerProfile.presentFocus.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>
          </div>

          <div className="about-panel future">
            <div className="about-panel-bar">
              <span className="window-dot red" />
              <span className="window-dot yellow" />
              <span className="window-dot green" />
              <span style={{ marginLeft: '0.35rem', color: 'var(--accent-primary)' }}>
                Where I Am Headed Next
              </span>
            </div>
            <div className="about-panel-body">
              <h3>{developerProfile.futureGoalTitle}</h3>
              <ul>
                {developerProfile.futureFocus.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
              <button
                type="button"
                className="icon-btn"
                style={{ marginTop: '0.75rem' }}
                onClick={onOpenFde}
              >
                Open Full 6-Month FDE Plan →
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Open-Source Working Portfolio (GitHub livejpsingh) */}
      <section className="section" id="projects">
        <div className="section-header">
          <div>
            <h2>Open-Source Working Portfolio</h2>
            <p>
              Real public repositories from{' '}
              <a
                href="https://github.com/livejpsingh?tab=repositories"
                target="_blank"
                rel="noreferrer"
              >
                github.com/livejpsingh ↗
              </a>
            </p>
          </div>
          <div className="filter-pills" role="group" aria-label="Filter GitHub projects">
            {projectFilters.map((f) => (
              <button
                key={f}
                type="button"
                className={`filter-pill ${filter === f ? 'active' : ''}`}
                onClick={() => setFilter(f)}
              >
                {f}
              </button>
            ))}
          </div>
        </div>

        <div className="project-grid">
          {visibleProjects.map((project) => (
            <article
              key={project.name}
              className={`project-card ${project.featured ? 'featured' : ''}`}
            >
              <div>
                <div className="project-head">
                  <span className="card-phase" style={{ marginBottom: 0 }}>
                    {project.category}
                  </span>
                  {project.featured && <span className="chip">Featured</span>}
                </div>
                <h3 className="project-name">{project.name}</h3>
                <p className="project-desc">{project.description}</p>
              </div>

              <div>
                <div className="chip-row" style={{ marginBottom: '0.7rem' }}>
                  {project.tech.map((t) => (
                    <span className="chip" key={t}>
                      {t}
                    </span>
                  ))}
                </div>
                <div className="project-footer">
                  <span style={{ color: 'var(--text-muted)' }}>GitHub Public Repo</span>
                  <a href={project.repoUrl} target="_blank" rel="noreferrer">
                    View Source ↗
                  </a>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* Skills Snapshot */}
      <section className="section" id="skills">
        <div className="section-header">
          <h2>Core Skills Snapshot</h2>
          <p>Technologies applied across projects and documented in the Zero → Pro tracks below</p>
        </div>
        <div className="skills-group-grid">
          {developerProfile.skillGroups.map((group) => (
            <div className="skill-group-card" key={group.title}>
              <h3>{group.title}</h3>
              <div className="chip-row">
                {group.skills.map((skill) => (
                  <span className="chip" key={skill}>
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Career & Transition Timeline */}
      <section className="section" id="experience">
        <div className="section-header">
          <h2>Experience &amp; Career Transition Timeline</h2>
          <p>From full-stack engineering delivery toward AI-driven Forward Deployed Engineering</p>
        </div>
        <div className="timeline">
          {developerProfile.experience.map((exp) => (
            <div className="timeline-item" key={exp.period}>
              <div className="timeline-top">
                <span className="timeline-role">{exp.role}</span>
                <span className="timeline-period">{exp.period}</span>
              </div>
              <div className="timeline-company">{exp.company}</div>
              <p style={{ margin: 0, color: 'var(--text-secondary)', fontSize: '0.9rem' }}>
                {exp.summary}
              </p>
              <ul>
                {exp.highlights.map((h) => (
                  <li key={h}>{h}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>

      {/* Education & Certifications Slot (ready for user to add details) */}
      <section className="section" id="education">
        <div className="section-header">
          <h2>Education &amp; Certifications</h2>
          <p>Academic background, credentials, and continuous learning</p>
        </div>
        {developerProfile.education.length === 0 ? (
          <div className="edu-empty-card">
            <p>
              <strong>Education details coming soon</strong> — this section is ready for your
              degrees, universities, and certifications whenever you share them.
            </p>
            <span className="chip">Ready to update</span>
          </div>
        ) : (
          <div className="timeline">
            {developerProfile.education.map((edu) => (
              <div className="timeline-item" key={`${edu.period}-${edu.degree}`}>
                <div className="timeline-top">
                  <span className="timeline-role">{edu.degree}</span>
                  <span className="timeline-period">{edu.period}</span>
                </div>
                <div className="timeline-company">{edu.institution}</div>
                {edu.notes && (
                  <p style={{ margin: 0, color: 'var(--text-secondary)', fontSize: '0.88rem' }}>
                    {edu.notes}
                  </p>
                )}
              </div>
            ))}
          </div>
        )}
      </section>
    </>
  );
}
