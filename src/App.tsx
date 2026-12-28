import { lazy, Suspense, useEffect, useState } from 'react';
import { JvmLifecycleDiagram } from './components/diagrams/JvmLifecycleDiagram';
import { L1L2CacheDiagram } from './components/diagrams/L1L2CacheDiagram';
import { RagPipelineDiagram } from './components/diagrams/RagPipelineDiagram';
import { CssFlavorLab } from './components/interactive/CssFlavorLab';
import { DesignTradeoffCards } from './components/interactive/DesignTradeoffCards';
import { JdbcVsHibernateCompare } from './components/interactive/JdbcVsHibernateCompare';
import { MessagingMatrix } from './components/interactive/MessagingMatrix';
import { ObservabilityLab } from './components/interactive/ObservabilityLab';
import { PolyglotMatrix } from './components/interactive/PolyglotMatrix';
import { PythonTrackSwitcher } from './components/interactive/PythonTrackSwitcher';
import { SqlTuningCompare } from './components/interactive/SqlTuningCompare';
import { AppShell } from './components/layout/AppShell';
import { ZeroToProModule } from './components/tutorial/ZeroToProModule';
import { developerProfile } from './data/profile';
import { cssMultiFlavorModule } from './data/tutorials/cssMultiFlavor';
import { dsaPatternsDesignModule } from './data/tutorials/dsaPatternsDesign';
import { javaCoreAdvancedModule } from './data/tutorials/javaCoreAdvanced';
import { jdbcHibernateModule } from './data/tutorials/jdbcHibernate';
import { kafkaRabbitmqModule } from './data/tutorials/kafkaRabbitmq';
import { observabilityStackModule } from './data/tutorials/observabilityStack';
import { polyglotEcosystemModule } from './data/tutorials/polyglotEcosystem';
import { pythonThreeAreasModule } from './data/tutorials/pythonThreeAreas';
import { ragLlmAgentsModule } from './data/tutorials/ragLlmAgents';
import { redisCachingModule } from './data/tutorials/redisCaching';
import { sonarQualityGatesModule } from './data/tutorials/sonarQualityGates';
import { sqlRelationalModule } from './data/tutorials/sqlRelational';
import type { NavGroup } from './data/types';
import { useProgress } from './hooks/useProgress';
import { useTheme } from './hooks/useTheme';

const LegalCompliancePage = lazy(() =>
  import('./components/pages/LegalCompliancePage').then((m) => ({
    default: m.LegalCompliancePage,
  })),
);

const FdeRoadmapPage = lazy(() =>
  import('./components/pages/FdeRoadmapPage').then((m) => ({
    default: m.FdeRoadmapPage,
  })),
);

const navGroups: NavGroup[] = [
  {
    title: 'Overview',
    items: [
      { id: 'home', label: 'Home & Profile' },
      { id: 'tracks', label: 'Engineering Tracks' },
      { id: 'experience', label: 'Experience Timeline' },
    ],
  },
  {
    title: 'Phase 1 · Programming',
    items: [
      { id: 'uow-1-1-java', label: 'Core & Advanced Java', badge: 'UoW-1.1' },
      { id: 'uow-1-2-dsa', label: 'DSA & System Design', badge: 'UoW-1.2' },
      { id: 'uow-1-3-python', label: 'Python (3 Areas)', badge: 'UoW-1.3' },
      { id: 'uow-1-4-polyglot', label: 'Polyglot Matrix', badge: 'UoW-1.4' },
    ],
  },
  {
    title: 'Phase 2 · Data & Storage',
    items: [
      { id: 'uow-2-1-sql', label: 'SQL & Query Tuning', badge: 'UoW-2.1' },
      { id: 'uow-2-2-jdbc-jpa', label: 'JDBC & Hibernate/JPA', badge: 'UoW-2.2' },
      { id: 'uow-2-4-redis', label: 'Redis & L1/L2 Cache', badge: 'UoW-2.4' },
    ],
  },
  {
    title: 'Phase 3 · Backend & Messaging',
    items: [{ id: 'uow-3-3-messaging', label: 'Kafka vs. RabbitMQ', badge: 'UoW-3.3' }],
  },
  {
    title: 'Phase 4 · Frontend & CSS',
    items: [{ id: 'uow-4-1-css', label: 'CSS Multi-Flavor Lab', badge: 'UoW-4.1' }],
  },
  {
    title: 'Phase 5 · Observability & QA',
    items: [
      { id: 'uow-5-1-observability', label: 'Logs, Metrics & Traces', badge: 'UoW-5.1' },
      { id: 'uow-5-2-sonarqube', label: 'SonarQube & Quality Gates', badge: 'UoW-5.2' },
    ],
  },
  {
    title: 'Phase 6 · AI & GenAI',
    items: [{ id: 'uow-6-2-rag-llm', label: 'RAG, LLM & Agents', badge: 'UoW-6.2' }],
  },
  {
    title: 'Career & Governance',
    items: [
      { id: 'fde-roadmap', label: 'Full Stack → FDE', badge: '6-Mo' },
      { id: 'legal-compliance', label: 'IP & Legal Compliance', badge: 'Guide' },
    ],
  },
];

const fdeNavGroups: NavGroup[] = [
  {
    title: 'Switch View',
    items: [{ id: 'back-portfolio', label: '← Back to Portfolio' }],
  },
  {
    title: 'FDE Transition Roadmap',
    items: [
      { id: 'fde-architecture', label: '1. Skill Architecture' },
      { id: 'fde-timeline', label: '2. 6-Month Timeline' },
      { id: 'fde-phase-1', label: 'Phase 1 · Backend', badge: 'M1' },
      { id: 'fde-phase-2', label: 'Phase 2 · AI & LLM', badge: 'M2' },
      { id: 'fde-phase-3', label: 'Phase 3 · Data & APIs', badge: 'M3' },
      { id: 'fde-phase-4', label: 'Phase 4 · Cloud & Sec', badge: 'M4' },
      { id: 'fde-phase-5', label: 'Phase 5 · Business & ROI', badge: 'M5' },
      { id: 'fde-phase-6', label: 'Phase 6 · Capstone', badge: 'M6' },
      { id: 'fde-stack', label: '3. Tech Stack' },
      { id: 'fde-depth', label: '4. Knowledge Depth' },
      { id: 'fde-schedule', label: '5. Weekly Schedule' },
      { id: 'fde-checklist', label: '6. Readiness (15)', badge: 'Live' },
      { id: 'fde-interview', label: '7. Interview Prep' },
      { id: 'fde-career', label: '8. Career Path' },
    ],
  },
];

const legalNavGroups: NavGroup[] = [
  {
    title: 'Switch View',
    items: [{ id: 'back-portfolio', label: '← Back to Portfolio' }],
  },
  {
    title: 'Legal & IP Handbook',
    items: [
      { id: 'legal-1', label: '1. IP Types' },
      { id: 'legal-2', label: '2. Indian Laws' },
      { id: 'legal-3', label: '3. Copyright Act 1957' },
      { id: 'legal-4', label: '4. Ownership & Sec 18/19' },
      { id: 'legal-5', label: '5. SDLC Framework' },
      { id: 'legal-6', label: '6. Contract Register' },
      { id: 'legal-7', label: '7. Review Clauses' },
      { id: 'legal-8', label: '8. Background vs Foreground' },
      { id: 'legal-9', label: '9. OSS Licensing' },
      { id: 'legal-10', label: '10. Patents Act' },
      { id: 'legal-11', label: '11. Trademarks & Secrets' },
      { id: 'legal-12', label: '12. Global IP Laws' },
      { id: 'legal-13', label: '13. Data & Cyber Laws' },
      { id: 'legal-14', label: '14. AI-Generated Code' },
      { id: 'legal-15', label: '15. Indian Legal Cases' },
      { id: 'legal-16', label: '16. Liability & Sec 63B' },
      { id: 'legal-17', label: '17. 32-Check Sign-Off', badge: 'Live' },
      { id: 'legal-18', label: '18. RACI Matrix' },
      { id: 'legal-19', label: '19. Standards' },
      { id: 'legal-20', label: '20. Governance Docs' },
      { id: 'legal-21', label: '21. Official Sources' },
      { id: 'legal-22', label: '22. Master Framework' },
    ],
  },
];

const trackCards = [
  {
    href: '#phase-1-section',
    phase: 'Phase 1 · UoW-1.1 → 1.4',
    title: 'Programming & Polyglot Core',
    description: 'Core/Advanced Java (JVM, GC, Concurrency), DSA/Patterns, Python 3-Area Switcher (Web/Data/DevOps), and Polyglot Matrix.',
    tags: ['Java 17+', 'Python', 'Go', 'TypeScript', 'SQL'],
  },
  {
    href: '#phase-2-section',
    phase: 'Phase 2 · UoW-2.1, 2.2, 2.4',
    title: 'Data, JDBC, Hibernate & Redis',
    description: 'SQL query tuning lab, side-by-side JDBC vs. Hibernate/JPA walkthrough, and Redis + Caffeine L1/L2 caching flow.',
    tags: ['SQL', 'JDBC', 'Hibernate', 'Redis', 'Caffeine'],
  },
  {
    href: '#phase-3-section',
    phase: 'Phase 3 · UoW-3.3',
    title: 'Backend, APIs & Messaging',
    description: 'Apache Kafka vs. RabbitMQ vs. AWS SQS & Azure Service Bus architecture diagram and decision matrix.',
    tags: ['Kafka', 'RabbitMQ', 'AWS SQS', 'Outbox'],
  },
  {
    href: '#phase-4-section',
    phase: 'Phase 4 · UoW-4.1',
    title: 'Frontend & CSS Multi-Flavor Lab',
    description: 'Live interactive card switcher comparing Vanilla CSS3, SCSS, Tailwind CSS, Bootstrap 5, and Material UI tokens.',
    tags: ['CSS3', 'SCSS', 'Tailwind', 'Bootstrap', 'MUI'],
  },
  {
    href: '#phase-5-section',
    phase: 'Phase 5 · UoW-5.1 & 5.2',
    title: 'Observability & Quality Gates',
    description: '3 Pillars lab (PromQL, Splunk SPL, OpenTelemetry), SonarQube quality gates, testing pyramid, Trivy & Snyk.',
    tags: ['Prometheus', 'Grafana', 'Splunk', 'SonarQube'],
  },
  {
    href: '#phase-6-section',
    phase: 'Phase 6 · UoW-6.2',
    title: 'AI, RAG, LLMs & Agents',
    description: 'End-to-end RAG indexing and query pipeline, hybrid search, MCP tool surfaces, and Responsible AI guardrails.',
    tags: ['RAG', 'LLM', 'pgvector', 'LangGraph', 'MCP'],
  },
];

type PageView = 'portfolio' | 'fde' | 'legal';

function getInitialPage(): PageView {
  if (typeof window === 'undefined') return 'portfolio';
  if (window.location.hash.startsWith('#legal')) return 'legal';
  if (window.location.hash.startsWith('#fde')) return 'fde';
  return 'portfolio';
}

export default function App() {
  const { theme, toggleTheme } = useTheme();
  const { isStageDone, toggleStageDone, completedStagesCount } = useProgress();
  const [page, setPage] = useState<PageView>(getInitialPage);
  const [activeId, setActiveId] = useState(() => {
    const initial = getInitialPage();
    if (initial === 'legal') return 'legal-1';
    if (initial === 'fde') return 'fde-architecture';
    return 'home';
  });

  useEffect(() => {
    const onHash = () => {
      if (window.location.hash.startsWith('#legal')) setPage('legal');
      else if (window.location.hash.startsWith('#fde')) setPage('fde');
    };
    window.addEventListener('hashchange', onHash);
    return () => window.removeEventListener('hashchange', onHash);
  }, []);

  const switchPage = (next: PageView) => {
    setPage(next);
    window.location.hash =
      next === 'legal' ? '#legal-compliance' : next === 'fde' ? '#fde-roadmap' : '#home';
    setActiveId(
      next === 'legal' ? 'legal-1' : next === 'fde' ? 'fde-architecture' : 'home',
    );
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleSelectNav = (id: string) => {
    if (id === 'legal-compliance') {
      switchPage('legal');
      return;
    }
    if (id === 'fde-roadmap') {
      switchPage('fde');
      return;
    }
    if (id === 'back-portfolio') {
      switchPage('portfolio');
      return;
    }
    setActiveId(id);
  };

  const headerSwitcher = (
    <div className="page-switch-bar" role="tablist" aria-label="View switcher">
      <button
        type="button"
        role="tab"
        aria-selected={page === 'portfolio'}
        className={`page-switch-btn ${page === 'portfolio' ? 'active' : ''}`}
        onClick={() => switchPage('portfolio')}
      >
        Portfolio
      </button>
      <button
        type="button"
        role="tab"
        aria-selected={page === 'fde'}
        className={`page-switch-btn ${page === 'fde' ? 'active' : ''}`}
        onClick={() => switchPage('fde')}
      >
        FDE Roadmap
      </button>
      <button
        type="button"
        role="tab"
        aria-selected={page === 'legal'}
        className={`page-switch-btn ${page === 'legal' ? 'active' : ''}`}
        onClick={() => switchPage('legal')}
      >
        IP &amp; Legal
      </button>
    </div>
  );

  return (
    <AppShell
      navGroups={
        page === 'legal' ? legalNavGroups : page === 'fde' ? fdeNavGroups : navGroups
      }
      activeId={activeId}
      onSelectNav={handleSelectNav}
      theme={theme}
      onToggleTheme={toggleTheme}
      completedCount={completedStagesCount}
      headerCenter={headerSwitcher}
    >
      {page === 'legal' ? (
        <Suspense
          fallback={
            <div className="card" style={{ textAlign: 'center', padding: '2rem' }}>
              Loading IP &amp; Legal Compliance Handbook…
            </div>
          }
        >
          <LegalCompliancePage onBack={() => switchPage('portfolio')} />
        </Suspense>
      ) : page === 'fde' ? (
        <Suspense
          fallback={
            <div className="card" style={{ textAlign: 'center', padding: '2rem' }}>
              Loading Full Stack → FDE Roadmap…
            </div>
          }
        >
          <FdeRoadmapPage onBack={() => switchPage('portfolio')} />
        </Suspense>
      ) : (
        <>
      <section className="hero" id="home">
        <div className="hero-eyebrow">
          <span className="hero-dot" aria-hidden="true" />
          <span>{developerProfile.availability}</span>
        </div>
        <h1>
          Engineering from <span className="gradient-text">Zero to Pro</span>
        </h1>
        <p className="hero-subtitle">
          <strong>{developerProfile.name}</strong> — {developerProfile.title}.{' '}
          {developerProfile.tagline}
        </p>
        <div className="hero-actions">
          <a href="#uow-1-1-java" className="btn-primary">
            Start UoW-1.1: Core &amp; Advanced Java →
          </a>
          <button type="button" className="btn-secondary" onClick={() => switchPage('legal')}>
            IP &amp; Legal Compliance Guide
          </button>
        </div>
        <div className="hero-meta">
          <span>📍 {developerProfile.location}</span>
          <span>✉ {developerProfile.email}</span>
          {developerProfile.links.map((link) => (
            <a key={link.label} href={link.url} target="_blank" rel="noreferrer">
              {link.label} ↗
            </a>
          ))}
        </div>
      </section>

      <section className="section" id="tracks">
        <div className="section-header">
          <h2>Zero → Pro Engineering Tracks</h2>
          <p>Jump directly to any deep-dive module, lab, or architecture diagram</p>
        </div>
        <div className="card-grid">
          {trackCards.map((track) => (
            <a
              className="card"
              key={track.title}
              href={track.href}
              style={{ color: 'inherit', display: 'block' }}
            >
              <span className="card-phase">{track.phase}</span>
              <h3>{track.title}</h3>
              <p>{track.description}</p>
              <div className="chip-row">
                {track.tags.map((tag) => (
                  <span className="chip" key={tag}>
                    {tag}
                  </span>
                ))}
              </div>
            </a>
          ))}
        </div>
      </section>

      <section className="section" id="phase-1-section">
        <div className="section-header">
          <h2>Phase 1 — Programming, CS &amp; Polyglot Core</h2>
          <p>Progress is automatically saved in localStorage</p>
        </div>
        <ZeroToProModule
          module={javaCoreAdvancedModule}
          isStageDone={isStageDone}
          onToggleStageDone={toggleStageDone}
        />
        <JvmLifecycleDiagram />

        <div style={{ height: '2rem' }} />

        <ZeroToProModule
          module={dsaPatternsDesignModule}
          isStageDone={isStageDone}
          onToggleStageDone={toggleStageDone}
        />
        <DesignTradeoffCards />

        <div style={{ height: '2rem' }} />

        <ZeroToProModule
          module={pythonThreeAreasModule}
          isStageDone={isStageDone}
          onToggleStageDone={toggleStageDone}
        />
        <PythonTrackSwitcher />

        <div style={{ height: '2rem' }} />

        <ZeroToProModule
          module={polyglotEcosystemModule}
          isStageDone={isStageDone}
          onToggleStageDone={toggleStageDone}
        />
        <PolyglotMatrix />
      </section>

      <section className="section" id="phase-2-section">
        <div className="section-header">
          <h2>Phase 2 — Data, Storage, JDBC, Hibernate &amp; Redis</h2>
          <p>Progress is automatically saved in localStorage</p>
        </div>
        <ZeroToProModule
          module={sqlRelationalModule}
          isStageDone={isStageDone}
          onToggleStageDone={toggleStageDone}
        />
        <SqlTuningCompare />

        <div style={{ height: '2rem' }} />

        <ZeroToProModule
          module={jdbcHibernateModule}
          isStageDone={isStageDone}
          onToggleStageDone={toggleStageDone}
        />
        <JdbcVsHibernateCompare />

        <div style={{ height: '2rem' }} />

        <ZeroToProModule
          module={redisCachingModule}
          isStageDone={isStageDone}
          onToggleStageDone={toggleStageDone}
        />
        <L1L2CacheDiagram />
      </section>

      <section className="section" id="phase-3-section">
        <div className="section-header">
          <h2>Phase 3 — Backend, APIs &amp; Messaging</h2>
          <p>Progress is automatically saved in localStorage</p>
        </div>
        <ZeroToProModule
          module={kafkaRabbitmqModule}
          isStageDone={isStageDone}
          onToggleStageDone={toggleStageDone}
        />
        <MessagingMatrix />
      </section>

      <section className="section" id="phase-4-section">
        <div className="section-header">
          <h2>Phase 4 — Frontend &amp; CSS Multi-Flavor Lab</h2>
          <p>Progress is automatically saved in localStorage</p>
        </div>
        <ZeroToProModule
          module={cssMultiFlavorModule}
          isStageDone={isStageDone}
          onToggleStageDone={toggleStageDone}
        />
        <CssFlavorLab />
      </section>

      <section className="section" id="phase-5-section">
        <div className="section-header">
          <h2>Phase 5 — Cloud, DevOps, Observability &amp; Quality Gates</h2>
          <p>Progress is automatically saved in localStorage</p>
        </div>
        <ZeroToProModule
          module={observabilityStackModule}
          isStageDone={isStageDone}
          onToggleStageDone={toggleStageDone}
        />
        <ObservabilityLab />

        <div style={{ height: '2rem' }} />

        <ZeroToProModule
          module={sonarQualityGatesModule}
          isStageDone={isStageDone}
          onToggleStageDone={toggleStageDone}
        />
      </section>

      <section className="section" id="phase-6-section">
        <div className="section-header">
          <h2>Phase 6 — AI, RAG, LLMs &amp; Agentic Workflows</h2>
          <p>Progress is automatically saved in localStorage</p>
        </div>
        <ZeroToProModule
          module={ragLlmAgentsModule}
          isStageDone={isStageDone}
          onToggleStageDone={toggleStageDone}
        />
        <RagPipelineDiagram />
      </section>

      <section className="section" id="experience">
        <div className="section-header">
          <h2>Developer Experience Timeline</h2>
          <p>Engineering delivery, architecture leadership, and production ownership</p>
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
        </>
      )}
    </AppShell>
  );
}
