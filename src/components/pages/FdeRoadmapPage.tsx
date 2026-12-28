import { useMemo, useState } from 'react';
import {
  careerPathSteps,
  fdeChecklistItems,
  fdePhases,
  fdeTechStack,
  fdeTimeline,
  interviewPrep,
  knowledgeDepth,
  weeklySchedule,
} from '../../data/fdeRoadmap';

const FDE_STORAGE_KEY = 'z2p-fde-readiness-v1';

function loadChecklist(): Record<number, boolean> {
  if (typeof window === 'undefined') return {};
  try {
    const raw = window.localStorage.getItem(FDE_STORAGE_KEY);
    return raw ? (JSON.parse(raw) as Record<number, boolean>) : {};
  } catch {
    return {};
  }
}

function saveChecklist(data: Record<number, boolean>) {
  try {
    window.localStorage.setItem(FDE_STORAGE_KEY, JSON.stringify(data));
  } catch {
    // Ignore storage errors
  }
}

function AsyncDocPipelineSvg() {
  return (
    <div className="diagram-card" role="img" aria-label="Asynchronous document processing architecture">
      <div className="diagram-header">
        <span className="diagram-title">Async Document Processing Architecture (10,000+ Uploads)</span>
        <span className="chip">Idempotent · Fault-Tolerant</span>
      </div>
      <div className="diagram-scroll">
        <svg viewBox="0 0 880 140" className="diagram-svg" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <marker id="fde-arrow" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
              <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--accent-primary)" />
            </marker>
          </defs>
          <rect x="14" y="42" width="128" height="54" rx="8" fill="var(--bg-surface-elevated)" stroke="var(--border-strong)" />
          <text x="78" y="66" textAnchor="middle" fill="var(--text-primary)" fontSize="11.5" fontWeight="700">Client Upload</text>
          <text x="78" y="83" textAnchor="middle" fill="var(--text-muted)" fontSize="10">Batch / API</text>
          <line x1="142" y1="69" x2="174" y2="69" stroke="var(--accent-primary)" strokeWidth="2" markerEnd="url(#fde-arrow)" />

          <rect x="180" y="42" width="136" height="54" rx="8" fill="var(--bg-surface-elevated)" stroke="var(--accent-primary)" />
          <text x="248" y="66" textAnchor="middle" fill="var(--text-primary)" fontSize="11.5" fontWeight="700">FastAPI Gateway</text>
          <text x="248" y="83" textAnchor="middle" fill="var(--text-muted)" fontSize="10">Auth · Validate · 202</text>
          <line x1="316" y1="69" x2="348" y2="69" stroke="var(--accent-primary)" strokeWidth="2" markerEnd="url(#fde-arrow)" />

          <rect x="354" y="42" width="136" height="54" rx="8" fill="var(--bg-active)" stroke="var(--accent-primary)" />
          <text x="422" y="66" textAnchor="middle" fill="var(--text-primary)" fontSize="11.5" fontWeight="700">Queue (Redis/SQS)</text>
          <text x="422" y="83" textAnchor="middle" fill="var(--text-muted)" fontSize="10">Retries + DLQ</text>
          <line x1="490" y1="69" x2="522" y2="69" stroke="var(--accent-primary)" strokeWidth="2" markerEnd="url(#fde-arrow)" />

          <rect x="528" y="42" width="144" height="54" rx="8" fill="var(--bg-surface-elevated)" stroke="var(--accent-secondary)" />
          <text x="600" y="66" textAnchor="middle" fill="var(--text-primary)" fontSize="11.5" fontWeight="700">Worker Pool</text>
          <text x="600" y="83" textAnchor="middle" fill="var(--text-muted)" fontSize="10">Idempotent jobs</text>
          <line x1="672" y1="69" x2="704" y2="69" stroke="var(--accent-primary)" strokeWidth="2" markerEnd="url(#fde-arrow)" />

          <rect x="710" y="42" width="154" height="54" rx="8" fill="var(--bg-surface-elevated)" stroke="var(--accent-success)" />
          <text x="787" y="66" textAnchor="middle" fill="var(--text-primary)" fontSize="11.5" fontWeight="700">PostgreSQL + Blob</text>
          <text x="787" y="83" textAnchor="middle" fill="var(--text-muted)" fontSize="10">State + Webhook</text>
        </svg>
      </div>
    </div>
  );
}

export function FdeRoadmapPage({ onBack }: { onBack: () => void }) {
  const [checked, setChecked] = useState<Record<number, boolean>>(loadChecklist);
  const [invoices, setInvoices] = useState(1000);
  const [manualMin, setManualMin] = useState(15);
  const [autoMin, setAutoMin] = useState(3);
  const [hourlyRate, setHourlyRate] = useState(300);

  const toggleItem = (idx: number) => {
    setChecked((prev) => {
      const next = { ...prev, [idx]: !prev[idx] };
      saveChecklist(next);
      return next;
    });
  };

  const completedCount = useMemo(
    () => fdeChecklistItems.filter((_, idx) => checked[idx]).length,
    [checked],
  );
  const readinessPct = Math.round((completedCount / fdeChecklistItems.length) * 100);

  const savedMinutesPerInvoice = Math.max(0, manualMin - autoMin);
  const monthlyHoursSaved = Math.round(((invoices * savedMinutesPerInvoice) / 60) * 10) / 10;
  const timeReductionPct =
    manualMin > 0 ? Math.round((savedMinutesPerInvoice / manualMin) * 100) : 0;
  const monthlyValue = Math.round(monthlyHoursSaved * hourlyRate);
  const annualValue = monthlyValue * 12;

  const formatINR = (val: number) => `₹${val.toLocaleString('en-IN')}`;
  const totalHours = weeklySchedule.reduce((sum, s) => sum + s.hours, 0);

  return (
    <div className="fde-page">
      {/* Executive Hero */}
      <div className="fde-hero">
        <div className="hero-eyebrow">
          <span className="hero-dot" aria-hidden="true" />
          <span>6-Month AI Career Transition Plan</span>
        </div>
        <h1>Full Stack Developer → Forward Deployed Engineer (FDE) Roadmap</h1>
        <p>
          Expand your capabilities from <strong>building applications</strong> to{' '}
          <strong>solving end-to-end enterprise problems</strong> — tailored for AI-focused FDE
          roles similar to OpenAI, Palantir, Anthropic and enterprise AI startups.
        </p>
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.6rem' }}>
          <button type="button" className="btn-secondary" onClick={onBack}>
            ← Back to Portfolio
          </button>
          <a href="#fde-roi" className="btn-primary">
            Try Business ROI Calculator →
          </a>
          <a href="#fde-checklist" className="btn-secondary">
            Readiness Checklist ({completedCount}/{fdeChecklistItems.length})
          </a>
        </div>
      </div>

      {/* 1. Complete Skill Architecture */}
      <section className="legal-section" id="fde-architecture">
        <div className="legal-section-head">
          <h2>1. Complete Skill Architecture (T-Shaped FDE Profile)</h2>
          <p>Deep software engineering core combined with broad AI, data, cloud, security &amp; business mastery.</p>
        </div>
        <div className="legal-section-body">
          <div className="tshape-grid">
            <div className="tshape-pillar core">
              <strong>Core Vertical Depth: Software Engineering &amp; System Design</strong>
              <span>Python · TypeScript · APIs · PostgreSQL · Queues · Debugging · Production Reliability</span>
            </div>
            <div className="tshape-pillar">
              <strong>AI &amp; LLM</strong>
              <span>RAG · Agents · Evals · Cost/Latency</span>
            </div>
            <div className="tshape-pillar">
              <strong>Data &amp; Integration</strong>
              <span>SQL · ETL · ERP/CRM · SSO</span>
            </div>
            <div className="tshape-pillar">
              <strong>Cloud &amp; Security</strong>
              <span>Docker · IAM · VPC · CI/CD</span>
            </div>
            <div className="tshape-pillar">
              <strong>Customer &amp; ROI</strong>
              <span>Discovery · Demos · Value Metrics</span>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Six-Month Transition Roadmap */}
      <section className="legal-section" id="fde-timeline">
        <div className="legal-section-head">
          <h2>2. Six-Month Transition Roadmap</h2>
          <p>Estimated timeline assuming 15–20 hours/week on top of React, JS, APIs, databases &amp; Git.</p>
        </div>
        <div className="legal-section-body">
          <div className="fde-timeline-grid">
            {fdeTimeline.map((item) => (
              <a key={item.id} href={`#${item.id}`} className="fde-month-card">
                <span className="fde-month-tag">{item.month}</span>
                <span className="fde-month-title">{item.title}</span>
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* Phases 1–5 */}
      {fdePhases.map((phase) => (
        <section className="legal-section" id={phase.id} key={phase.id}>
          <div className="legal-section-head">
            <h2>
              {phase.number}: {phase.title}
            </h2>
            <p>
              {phase.month} · Duration: {phase.duration}
            </p>
          </div>
          <div className="legal-section-body">
            <p className="switcher-summary">{phase.intro}</p>
            <div className="table-scroll">
              <table className="data-table">
                <thead>
                  <tr>
                    <th>{phase.headers[0]}</th>
                    <th>{phase.headers[1]}</th>
                  </tr>
                </thead>
                <tbody>
                  {phase.rows.map((r) => (
                    <tr key={r.skill}>
                      <td>
                        <strong>{r.skill}</strong>
                      </td>
                      <td>{r.detail}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <div className="legal-note">
              <strong>{phase.understandingTitle}:</strong> {phase.understandingBody}
            </div>

            {phase.id === 'fde-phase-1' && <AsyncDocPipelineSvg />}

            {phase.id === 'fde-phase-5' && (
              <div className="roi-box" id="fde-roi">
                <h3 style={{ margin: '0 0 0.25rem', fontSize: '1.02rem' }}>
                  Interactive Business Impact (ROI) Calculator
                </h3>
                <p className="switcher-summary" style={{ margin: 0 }}>
                  Adjust the assumptions below to see how an FDE quantifies measurable business value.
                </p>
                <div className="roi-inputs">
                  <div className="roi-field">
                    <label htmlFor="roi-invoices">Monthly invoices</label>
                    <input
                      id="roi-invoices"
                      type="number"
                      min={0}
                      value={invoices}
                      onChange={(e) => setInvoices(Math.max(0, Number(e.target.value)))}
                    />
                  </div>
                  <div className="roi-field">
                    <label htmlFor="roi-manual">Manual time (min)</label>
                    <input
                      id="roi-manual"
                      type="number"
                      min={0}
                      value={manualMin}
                      onChange={(e) => setManualMin(Math.max(0, Number(e.target.value)))}
                    />
                  </div>
                  <div className="roi-field">
                    <label htmlFor="roi-auto">Automated time (min)</label>
                    <input
                      id="roi-auto"
                      type="number"
                      min={0}
                      value={autoMin}
                      onChange={(e) => setAutoMin(Math.max(0, Number(e.target.value)))}
                    />
                  </div>
                  <div className="roi-field">
                    <label htmlFor="roi-rate">Labour cost / hour (₹)</label>
                    <input
                      id="roi-rate"
                      type="number"
                      min={0}
                      value={hourlyRate}
                      onChange={(e) => setHourlyRate(Math.max(0, Number(e.target.value)))}
                    />
                  </div>
                </div>
                <div className="roi-metrics">
                  <div className="roi-kpi">
                    <span>Monthly hours saved</span>
                    <strong>{monthlyHoursSaved}</strong>
                  </div>
                  <div className="roi-kpi">
                    <span>Time reduction</span>
                    <strong>{timeReductionPct}%</strong>
                  </div>
                  <div className="roi-kpi">
                    <span>Monthly labour value</span>
                    <strong>{formatINR(monthlyValue)}</strong>
                  </div>
                  <div className="roi-kpi">
                    <span>Annual labour value</span>
                    <strong>{formatINR(annualValue)}</strong>
                  </div>
                </div>
                <p style={{ margin: '0.75rem 0 0', fontSize: '0.78rem', color: 'var(--text-muted)' }}>
                  Illustrative gross labour value, excluding AI usage, infrastructure, implementation
                  and maintenance costs. Time saved does not necessarily equal cash savings.
                </p>
              </div>
            )}

            {phase.project && (
              <div className="fde-project-box">
                <strong>Project:</strong> {phase.project}
              </div>
            )}
          </div>
        </section>
      ))}

      {/* Phase 6: Enterprise Capstone */}
      <section className="legal-section" id="fde-phase-6">
        <div className="legal-section-head">
          <h2>Phase 6: Build an Enterprise-Level Capstone Project</h2>
          <p>Month 6 · Duration: 4 weeks</p>
        </div>
        <div className="legal-section-body">
          <h3 style={{ margin: '0 0 0.45rem', fontSize: '1.05rem' }}>
            Project: AI-Powered Enterprise Operations Platform
          </h3>
          <p className="switcher-summary">
            Automate document processing, answer internal questions and manage operational workflows
            end-to-end using real or synthetic business data, document ingestion, AI search,
            external integrations, human approval for consequential actions, access control,
            evaluations and business impact reporting.
          </p>
          <div className="fde-project-box">
            <strong>Portfolio Case Study Tip:</strong> Present the customer problem, existing
            workflow, proposed architecture, technical trade-offs, implementation, deployment and
            measured results — not just a GitHub repo link.
          </div>
        </div>
      </section>

      {/* 3. Recommended Tech Stack */}
      <section className="legal-section" id="fde-stack">
        <div className="legal-section-head">
          <h2>3. Recommended Technology Stack</h2>
          <p>You don&apos;t need every framework — become proficient in one practical stack.</p>
        </div>
        <div className="legal-section-body">
          <div className="table-scroll">
            <table className="data-table">
              <thead>
                <tr>
                  <th>Layer</th>
                  <th>Recommended Stack</th>
                </tr>
              </thead>
              <tbody>
                {fdeTechStack.map((item) => (
                  <tr key={item.skill}>
                    <td>
                      <strong>{item.skill}</strong>
                    </td>
                    <td>{item.detail}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* 4. Knowledge Depth */}
      <section className="legal-section" id="fde-depth">
        <div className="legal-section-head">
          <h2>4. What Depth of Knowledge Is Required?</h2>
          <p>Suggested depth for an AI application-focused FDE (not universal hiring requirements).</p>
        </div>
        <div className="legal-section-body">
          <div className="depth-list">
            {knowledgeDepth.map((d) => (
              <div className="depth-row" key={d.area}>
                <span className="depth-label">{d.area}</span>
                <div className="depth-track">
                  <div className="depth-fill" style={{ width: `${d.pct}%` }} />
                </div>
                <span className="depth-level">{d.level}</span>
              </div>
            ))}
          </div>
          <div className="legal-note">
            You generally do not need to train LLMs from scratch, become an ML researcher or master
            every cloud provider — though specialized FDE roles may require deeper ML or infra depth.
          </div>
        </div>
      </section>

      {/* 5. Weekly Schedule */}
      <section className="legal-section" id="fde-schedule">
        <div className="legal-section-head">
          <h2>5. Weekly Learning Schedule ({totalHours} Hours / Week)</h2>
        </div>
        <div className="legal-section-body">
          <div className="table-scroll">
            <table className="data-table">
              <thead>
                <tr>
                  <th>Day</th>
                  <th>Focus</th>
                  <th>Hours</th>
                </tr>
              </thead>
              <tbody>
                {weeklySchedule.map((row) => (
                  <tr key={row.day}>
                    <td>
                      <strong>{row.day}</strong>
                    </td>
                    <td>{row.focus}</td>
                    <td>{row.hours}</td>
                  </tr>
                ))}
                <tr>
                  <td>
                    <strong>Total</strong>
                  </td>
                  <td>Balanced theory, build, debug &amp; business value</td>
                  <td>
                    <strong>{totalHours}</strong>
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* 6. Interactive Readiness Checklist */}
      <section className="legal-section" id="fde-checklist">
        <div className="legal-section-head">
          <h2>6. FDE Job-Readiness Checklist</h2>
          <p>Track your progress as you transition (automatically saved in localStorage).</p>
        </div>
        <div className="legal-section-body">
          <div className="checklist-summary">
            <div className="checklist-progress-wrap">
              <strong>
                {completedCount} / {fdeChecklistItems.length} ({readinessPct}%)
              </strong>
              <div className="checklist-bar" aria-label="FDE readiness progress">
                <div className="checklist-bar-fill" style={{ width: `${readinessPct}%` }} />
              </div>
            </div>
            <button
              type="button"
              className="icon-btn"
              onClick={() => {
                setChecked({});
                saveChecklist({});
              }}
            >
              Reset progress
            </button>
          </div>
          <div className="checklist-card">
            {fdeChecklistItems.map((item, idx) => {
              const isDone = !!checked[idx];
              return (
                <label className={`check-item ${isDone ? 'checked' : ''}`} key={item}>
                  <input type="checkbox" checked={isDone} onChange={() => toggleItem(idx)} />
                  <span>{item}</span>
                </label>
              );
            })}
          </div>
        </div>
      </section>

      {/* 7. Interview Prep */}
      <section className="legal-section" id="fde-interview">
        <div className="legal-section-head">
          <h2>7. FDE Interview Preparation</h2>
        </div>
        <div className="legal-section-body">
          <div className="table-scroll">
            <table className="data-table">
              <thead>
                <tr>
                  <th>Interview Area</th>
                  <th>Preparation</th>
                </tr>
              </thead>
              <tbody>
                {interviewPrep.map((item) => (
                  <tr key={item.skill}>
                    <td>
                      <strong>{item.skill}</strong>
                    </td>
                    <td>{item.detail}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <div className="legal-note">
            <strong>Sample Prompt:</strong> &ldquo;A logistics company wants to use AI to reduce
            delivery delays. How would you approach the problem?&rdquo; — Start with root causes,
            available data, existing systems, constraints and success metrics <em>before</em>{' '}
            deciding whether AI is even necessary.
          </div>
        </div>
      </section>

      {/* 8. Career Path & Mindset Shift */}
      <section className="legal-section" id="fde-career">
        <div className="legal-section-head">
          <h2>8. Career Transition Path &amp; Final Mindset Shift</h2>
          <p>One possible progression — intermediate titles are not mandatory.</p>
        </div>
        <div className="legal-section-body">
          <div className="career-flow">
            {careerPathSteps.map((step, idx) => (
              <div key={step} style={{ display: 'inline-flex', alignItems: 'center', gap: '0.55rem' }}>
                <span className={`career-step ${step === 'Forward Deployed Engineer' ? 'highlight' : ''}`}>
                  {step}
                </span>
                {idx < careerPathSteps.length - 1 && (
                  <span className="career-arrow" aria-hidden="true">
                    →
                  </span>
                )}
              </div>
            ))}
          </div>

          <div className="mindset-grid">
            <div className="mindset-card">
              <span>From · Full Stack Mindset</span>
              <p>&ldquo;Give me the requirements, and I will build the software.&rdquo;</p>
            </div>
            <div className="mindset-card to">
              <span>To · Forward Deployed Engineer Mindset</span>
              <p>
                &ldquo;Tell me your business problem. I will understand it, design a solution, build
                it, integrate it, deploy it and measure whether it works.&rdquo;
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
