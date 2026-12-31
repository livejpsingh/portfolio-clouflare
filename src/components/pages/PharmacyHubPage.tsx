import { useEffect, useMemo, useState, type MouseEvent } from 'react';
import DOMPurify from 'dompurify';
import { marked } from 'marked';
import {
  domainExecutionPath,
  excludedAcademicSummary,
  fdePharmacySpecialties,
  medicalDeviceGuides,
  pharmacyBusinessRoadmap,
  specialtyCategories,
  tier1Subjects,
  tier2Subjects,
  type DomainTierKey,
  type SpecialtyGroup,
} from '../../data/pharmacyHub';

interface GuideState {
  title: string;
  mdPath: string;
  status: 'loading' | 'ready' | 'error';
  html: string;
}

const tierFilters: { key: DomainTierKey; label: string }[] = [
  { key: 'all', label: 'All Required (14)' },
  { key: 'tier1', label: 'Tier 1: Must-Master (7)' },
  { key: 'tier2', label: 'Tier 2: Situational (7)' },
];

function PharmacyDataFlowSvg() {
  return (
    <div className="diagram-card" role="img" aria-label="Enterprise Pharmacy Data and Compliance Flow">
      <div className="diagram-header">
        <span className="diagram-title">
          Enterprise Pharmacy Data &amp; Compliance Flow (FDE Solution Blueprint)
        </span>
        <span className="chip">HL7 FHIR · HIPAA · 21 CFR Part 11 · GxP</span>
      </div>
      <div className="diagram-scroll">
        <svg viewBox="0 0 880 150" className="diagram-svg" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <marker id="rx-arrow" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
              <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--accent-success)" />
            </marker>
          </defs>
          <rect x="14" y="28" width="136" height="62" rx="8" fill="var(--bg-surface-elevated)" stroke="var(--border-strong)" />
          <text x="82" y="54" textAnchor="middle" fill="var(--text-primary)" fontSize="11.5" fontWeight="700">Patient</text>
          <text x="82" y="72" textAnchor="middle" fill="var(--text-muted)" fontSize="9.5">PHI · RBAC · Consent</text>
          <line x1="150" y1="59" x2="176" y2="59" stroke="var(--accent-success)" strokeWidth="2" markerEnd="url(#rx-arrow)" />

          <rect x="182" y="28" width="144" height="62" rx="8" fill="var(--bg-surface-elevated)" stroke="var(--accent-primary)" />
          <text x="254" y="54" textAnchor="middle" fill="var(--text-primary)" fontSize="11.5" fontWeight="700">Condition</text>
          <text x="254" y="72" textAnchor="middle" fill="var(--text-muted)" fontSize="9.5">ICD-10 · Labs · PGx</text>
          <line x1="326" y1="59" x2="352" y2="59" stroke="var(--accent-success)" strokeWidth="2" markerEnd="url(#rx-arrow)" />

          <rect x="358" y="28" width="160" height="62" rx="8" fill="var(--bg-active)" stroke="var(--accent-primary)" />
          <text x="438" y="54" textAnchor="middle" fill="var(--text-primary)" fontSize="11.5" fontWeight="700">MedicationRequest</text>
          <text x="438" y="72" textAnchor="middle" fill="var(--text-muted)" fontSize="9.5">RxNorm · NDC · DDI CDS</text>
          <line x1="518" y1="59" x2="544" y2="59" stroke="var(--accent-success)" strokeWidth="2" markerEnd="url(#rx-arrow)" />

          <rect x="550" y="28" width="148" height="62" rx="8" fill="var(--bg-surface-elevated)" stroke="var(--accent-secondary)" />
          <text x="624" y="54" textAnchor="middle" fill="var(--text-primary)" fontSize="11.5" fontWeight="700">PA / Claim (HEOR)</text>
          <text x="624" y="72" textAnchor="middle" fill="var(--text-muted)" fontSize="9.5">Formulary · Tier · Copay</text>
          <line x1="698" y1="59" x2="724" y2="59" stroke="var(--accent-success)" strokeWidth="2" markerEnd="url(#rx-arrow)" />

          <rect x="730" y="28" width="136" height="62" rx="8" fill="var(--bg-surface-elevated)" stroke="var(--accent-success)" />
          <text x="798" y="54" textAnchor="middle" fill="var(--text-primary)" fontSize="11.5" fontWeight="700">Dispense &amp; AE</text>
          <text x="798" y="72" textAnchor="middle" fill="var(--text-muted)" fontSize="9.5">FEFO · DSCSA · FAERS</text>

          <rect x="14" y="106" width="852" height="30" rx="6" fill="var(--bg-canvas)" stroke="var(--accent-success)" strokeDasharray="5 3" />
          <text x="440" y="125" textAnchor="middle" fill="var(--accent-success)" fontSize="10.5" fontWeight="700">
            Compliance Envelope: HIPAA · 21 CFR Part 11 (e-Sig &amp; Immutable Audit) · DEA EPCS · GxP / CSV (IQ/OQ/PQ)
          </text>
        </svg>
      </div>
    </div>
  );
}

export function PharmacyHubPage({ onBack }: { onBack: () => void }) {
  const [tierFilter, setTierFilter] = useState<DomainTierKey>('all');
  const [category, setCategory] = useState<'All areas' | SpecialtyGroup>('All areas');
  const [query, setQuery] = useState('');
  const [showRoadmap, setShowRoadmap] = useState(false);
  const [guide, setGuide] = useState<GuideState | null>(null);

  const openGuide = (title: string, mdPath: string) => {
    setGuide({ title, mdPath, status: 'loading', html: '' });
    window.setTimeout(() => {
      document.getElementById('pharma-reader-anchor')?.scrollIntoView({
        behavior: 'smooth',
        block: 'start',
      });
    }, 40);
  };

  useEffect(() => {
    const onMessage = (event: MessageEvent) => {
      if (event.origin !== window.location.origin) return;
      const data = event.data as { type?: string; mdPath?: string; title?: string } | null;
      if (
        data?.type === 'pharmacy-open-guide' &&
        typeof data.mdPath === 'string' &&
        data.mdPath.startsWith('/pharmacy/') &&
        data.mdPath.toLowerCase().endsWith('.md')
      ) {
        openGuide(data.title || 'Pharmacy Reference', data.mdPath);
      }
    };
    window.addEventListener('message', onMessage);
    return () => window.removeEventListener('message', onMessage);
  }, []);

  useEffect(() => {
    if (!guide || guide.status !== 'loading') return;
    let cancelled = false;
    fetch(encodeURI(guide.mdPath))
      .then((res) => {
        if (!res.ok) throw new Error('Unable to load guide.');
        return res.text();
      })
      .then((md) => {
        const parsed = marked.parse(md.replace(/^\uFEFF/, ''), { async: false });
        const rawHtml = typeof parsed === 'string' ? parsed : '';
        const template = document.createElement('template');
        template.innerHTML = DOMPurify.sanitize(rawHtml);

        const baseUrl = new URL(guide.mdPath, window.location.origin);
        for (const anchor of template.content.querySelectorAll('a[href]')) {
          const href = anchor.getAttribute('href');
          if (!href || href.startsWith('#')) continue;
          if (/^https?:\/\//i.test(href) || /^mailto:/i.test(href)) {
            anchor.setAttribute('target', '_blank');
            anchor.setAttribute('rel', 'noreferrer');
            continue;
          }
          try {
            const resolved = new URL(href, baseUrl);
            if (resolved.pathname.toLowerCase().endsWith('.md')) {
              anchor.setAttribute(
                'href',
                `#pharmacy-guide:${encodeURIComponent(decodeURIComponent(resolved.pathname))}`,
              );
              anchor.setAttribute('data-md-path', decodeURIComponent(resolved.pathname));
            } else {
              anchor.setAttribute(
                'href',
                encodeURI(decodeURIComponent(resolved.pathname)) + resolved.hash,
              );
              anchor.setAttribute('target', '_blank');
              anchor.setAttribute('rel', 'noreferrer');
            }
          } catch {
            // Keep original href
          }
        }

        const clean = DOMPurify.sanitize(template.innerHTML, {
          ADD_ATTR: ['data-md-path', 'target', 'rel'],
        });
        if (!cancelled) {
          setGuide((prev) => (prev ? { ...prev, status: 'ready', html: clean } : null));
        }
      })
      .catch(() => {
        if (!cancelled) {
          setGuide((prev) => (prev ? { ...prev, status: 'error', html: '' } : null));
        }
      });
    return () => {
      cancelled = true;
    };
  }, [guide?.mdPath, guide?.status]);

  const handleMarkdownClick = (event: MouseEvent<HTMLDivElement>) => {
    const anchor = (event.target as HTMLElement).closest('a[data-md-path]');
    if (!anchor) return;
    event.preventDefault();
    const targetPath = anchor.getAttribute('data-md-path');
    if (!targetPath || !targetPath.startsWith('/pharmacy/')) return;
    const label =
      anchor.textContent?.trim() ||
      targetPath
        .split('/')
        .pop()
        ?.replace(/\.md$/i, '')
        .replace(/[-_]+/g, ' ') ||
      'Guide';
    openGuide(label, targetPath);
  };

  const filteredSpecialties = useMemo(() => {
    const q = query.trim().toLowerCase();
    return fdePharmacySpecialties.filter(
      (s) =>
        (category === 'All areas' || s.group === category) &&
        (!q || `${s.name} ${s.group} ${s.description}`.toLowerCase().includes(q)),
    );
  }, [category, query]);

  return (
    <div className="pharma-page">
      {/* Executive FDE Hero */}
      <div className="pharma-hero" style={{ gridTemplateColumns: '1fr' }}>
        <div>
          <div className="hero-eyebrow">
            <span className="hero-dot" aria-hidden="true" />
            <span>Forward Deployed Engineer · One-Man Army Product-to-Delivery Domain</span>
          </div>
          <h1>Pharmacy Domain Mastery for Enterprise Product Delivery</h1>
          <p>
            Strictly filtered for a <strong>Forward Deployed Engineer / Project Lead</strong>{' '}
            owning regulated pharmacy products end-to-end (PBM portals, UHG-Optum-style platforms,
            EHR integrations, prior-auth automation &amp; clinical AI). Academic student syllabi and
            wet-lab chemistry are intentionally excluded.
          </p>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.6rem' }}>
            <button type="button" className="btn-secondary" onClick={onBack}>
              ← Back to Portfolio
            </button>
            <a href="#pharma-domain-mastery" className="btn-primary">
              Required Knowledge Matrix (14) ↓
            </a>
            <a href="#pharma-execution-path" className="btn-secondary">
              Solution Blueprint
            </a>
            <a href="#pharma-devices" className="btn-secondary">
              MedTech Compliance (7)
            </a>
          </div>
        </div>
      </div>

      {/* Reactive In-App Reader Anchor */}
      <div id="pharma-reader-anchor">
        {guide && (
          <article className="pharma-reader">
            <div className="pharma-reader-top">
              <div>
                <span className="card-phase" style={{ marginBottom: 0 }}>
                  Interactive Reference Reader
                </span>
                <h2 style={{ margin: '0.15rem 0 0', fontSize: '1.1rem' }}>{guide.title}</h2>
              </div>
              <button type="button" className="icon-btn" onClick={() => setGuide(null)}>
                ✕ Close Reader
              </button>
            </div>
            {guide.status === 'loading' && <p className="switcher-summary">Opening reference…</p>}
            {guide.status === 'error' && (
              <p className="switcher-summary">
                Could not load this reference right now. Please select another guide below.
              </p>
            )}
            {guide.status === 'ready' && (
              <div
                className="pharma-markdown"
                onClick={handleMarkdownClick}
                dangerouslySetInnerHTML={{ __html: guide.html }}
              />
            )}
          </article>
        )}
      </div>

      {/* 1. Required Domain Matrix (Tier 1 & Tier 2 Only) */}
      <section className="legal-section" id="pharma-domain-mastery">
        <div className="legal-section-head">
          <h2>1. Required Pharmacy Domain Knowledge (FDE Level)</h2>
          <p>Only the 14 high-ROI subjects that directly drive APIs, schemas, compliance, billing &amp; clinical AI.</p>
        </div>
        <div className="legal-section-body">
          <div className="filter-pills" role="group" aria-label="Filter domain tiers" style={{ marginBottom: '1rem' }}>
            {tierFilters.map((tf) => (
              <button
                key={tf.key}
                type="button"
                className={`filter-pill ${tierFilter === tf.key ? 'active' : ''}`}
                onClick={() => setTierFilter(tf.key)}
              >
                {tf.label}
              </button>
            ))}
          </div>

          {(tierFilter === 'all' || tierFilter === 'tier1') && (
            <div style={{ marginBottom: '1.35rem' }}>
              <h3 style={{ margin: '0 0 0.5rem', fontSize: '1rem' }}>
                <span className="tier-badge tier1" style={{ marginRight: '0.5rem' }}>Tier 1</span>
                Must-Master — Core Product, Architecture &amp; Compliance
              </h3>
              <div className="table-scroll">
                <table className="data-table">
                  <thead>
                    <tr>
                      <th>#</th>
                      <th>Subject</th>
                      <th>Why It Matters for FDE / Product</th>
                      <th>Key Product Rules &amp; Standards</th>
                    </tr>
                  </thead>
                  <tbody>
                    {tier1Subjects.map((s) => (
                      <tr key={s.num}>
                        <td><strong>{s.num}</strong></td>
                        <td><strong>{s.subject}</strong></td>
                        <td>{s.why}</td>
                        <td>{s.keyPoints}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {(tierFilter === 'all' || tierFilter === 'tier2') && (
            <div>
              <h3 style={{ margin: '0 0 0.5rem', fontSize: '1rem' }}>
                <span className="tier-badge tier2" style={{ marginRight: '0.5rem' }}>Tier 2</span>
                High-Value Situational — Operations, Analytics &amp; Safety
              </h3>
              <div className="table-scroll">
                <table className="data-table">
                  <thead>
                    <tr>
                      <th>#</th>
                      <th>Subject</th>
                      <th>Product-Level Key Points</th>
                    </tr>
                  </thead>
                  <tbody>
                    {tier2Subjects.map((s) => (
                      <tr key={s.num}>
                        <td><strong>{s.num}</strong></td>
                        <td><strong>{s.subject}</strong></td>
                        <td>{s.keyPoints}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          <div className="legal-note" style={{ marginTop: '1.25rem' }}>
            <strong>Intentionally Out of Scope for FDE Delivery:</strong>
            <ul className="legal-list" style={{ marginTop: '0.35rem' }}>
              {excludedAcademicSummary.map((line) => (
                <li key={line}>{line}</li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* 2. End-to-End Blueprint & 3-Step Execution Path */}
      <section className="legal-section" id="pharma-execution-path">
        <div className="legal-section-head">
          <h2>2. End-to-End Product Blueprint &amp; Execution Path</h2>
          <p>How an FDE connects patient intake, clinical rules, payer billing, fulfillment &amp; compliance.</p>
        </div>
        <div className="legal-section-body">
          <PharmacyDataFlowSvg />
          <div className="exec-path-grid">
            {domainExecutionPath.map((step) => (
              <div className="exec-step-card" key={step.step}>
                <span className="sdlc-step">STEP {step.step}</span>
                <h4>{step.title}</h4>
                <p>{step.detail}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 3. Business Problem & Industry Roadmap Studio */}
      <section className="legal-section" id="pharma-business-roadmap">
        <div className="legal-section-head">
          <h2>3. Business Problem &amp; Pharma Industry Roadmap</h2>
          <p>{pharmacyBusinessRoadmap.description}</p>
        </div>
        <div className="legal-section-body">
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.6rem' }}>
            <button
              type="button"
              className="btn-primary"
              onClick={() => setShowRoadmap((v) => !v)}
            >
              {showRoadmap ? 'Hide Interactive Roadmap' : 'Preview Interactive Roadmap Inline'}
            </button>
            <a
              href={pharmacyBusinessRoadmap.src}
              target="_blank"
              rel="noreferrer"
              className="btn-secondary"
            >
              Open Full Screen ↗
            </a>
          </div>
          {showRoadmap && (
            <div className="pharma-frame-wrap">
              <div className="pharma-frame-bar">
                <span>{pharmacyBusinessRoadmap.title}</span>
                <button
                  type="button"
                  className="icon-btn"
                  onClick={() => setShowRoadmap(false)}
                >
                  ✕ Close
                </button>
              </div>
              <iframe
                src={pharmacyBusinessRoadmap.src}
                title={pharmacyBusinessRoadmap.title}
                className="pharma-iframe"
              />
            </div>
          )}
        </div>
      </section>

      {/* 4. Curated FDE-Relevant Specializations (10) */}
      <section className="legal-section" id="pharma-specialties">
        <div className="legal-section-head">
          <h2>4. FDE-Relevant Pharmacy Specializations ({filteredSpecialties.length}/10)</h2>
          <p>Filtered strictly to AI, data, product management, automation, security, IP &amp; regulation.</p>
        </div>
        <div className="legal-section-body">
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.75rem', marginBottom: '1rem', alignItems: 'center' }}>
            <input
              type="search"
              className="legal-search-input"
              placeholder="Search FDE specializations (e.g., AI, Cybersecurity, RWE)..."
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              aria-label="Search FDE pharmacy specializations"
            />
            <div className="filter-pills" role="group" aria-label="Filter FDE specializations">
              {specialtyCategories.map((c) => (
                <button
                  key={c}
                  type="button"
                  className={`filter-pill ${category === c ? 'active' : ''}`}
                  onClick={() => setCategory(c)}
                >
                  {c}
                </button>
              ))}
            </div>
          </div>

          <div className="pharma-card-grid">
            {filteredSpecialties.map((s) => (
              <div className="pharma-card" key={s.name}>
                <div>
                  <span className="card-phase" style={{ marginBottom: 0 }}>
                    {s.group}
                  </span>
                  <h3>{s.name}</h3>
                  <p>{s.description}</p>
                </div>
                <div className="pharma-card-actions">
                  <button
                    type="button"
                    className="icon-btn"
                    onClick={() => openGuide(s.name, s.mdPath)}
                  >
                    Read Brief →
                  </button>
                  <a href={encodeURI(s.sourcesUrl)} target="_blank" rel="noreferrer">
                    Sources ↗
                  </a>
                </div>
              </div>
            ))}
          </div>
          {filteredSpecialties.length === 0 && (
            <p className="switcher-summary" style={{ marginTop: '0.75rem' }}>
              No specializations match that filter.
            </p>
          )}
        </div>
      </section>

      {/* 5. Medical Device & Regulated Delivery Library */}
      <section className="legal-section" id="pharma-devices">
        <div className="legal-section-head">
          <h2>5. Medical Device &amp; Regulated Delivery Playbooks (7)</h2>
          <p>FDA frameworks, lifecycle controls, QMS traceability, risk &amp; release checklists.</p>
        </div>
        <div className="legal-section-body">
          <div className="pharma-card-grid">
            {medicalDeviceGuides.map((g) => (
              <div className="pharma-card" key={g.mdPath}>
                <div>
                  <span className="card-phase" style={{ marginBottom: 0 }}>
                    {g.tag}
                  </span>
                  <h3>{g.title}</h3>
                  <p>{g.description}</p>
                </div>
                <div className="pharma-card-actions">
                  <button
                    type="button"
                    className="icon-btn"
                    onClick={() => openGuide(g.title, g.mdPath)}
                  >
                    Open Playbook →
                  </button>
                  {g.sourcesUrl && (
                    <a href={encodeURI(g.sourcesUrl)} target="_blank" rel="noreferrer">
                      Sources ↗
                    </a>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <div className="legal-note warn">
        <strong>Scope Note:</strong> Focused on product-level software engineering, compliance
        architecture, and business delivery in pharmacy &amp; MedTech — not clinical, legal, or
        academic admissions advice.
      </div>
    </div>
  );
}
