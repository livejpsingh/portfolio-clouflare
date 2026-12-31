import { useMemo, useState } from 'react';
import {
  attackKillChain,
  cyberChecklistItems,
  cyberProofRepos,
  cyberStandards,
  cyberTier1Domains,
  cyberTier2Domains,
  type CyberTierKey,
} from '../../data/cybersecurityHub';

const CYBER_STORAGE_KEY = 'z2p-cyber-readiness-v1';

function loadChecked(): Record<number, boolean> {
  if (typeof window === 'undefined') return {};
  try {
    const raw = window.localStorage.getItem(CYBER_STORAGE_KEY);
    return raw ? (JSON.parse(raw) as Record<number, boolean>) : {};
  } catch {
    return {};
  }
}

function saveChecked(data: Record<number, boolean>) {
  try {
    window.localStorage.setItem(CYBER_STORAGE_KEY, JSON.stringify(data));
  } catch {
    // Ignore storage errors
  }
}

function ZeroTrustFlowSvg() {
  return (
    <div className="diagram-card" role="img" aria-label="Zero Trust and Identity Defense Architecture">
      <div className="diagram-header">
        <span className="diagram-title">
          Zero Trust &amp; Identity-First Defense Architecture (NIST SP 800-207 Mental Map)
        </span>
        <span className="chip">OIDC · OPA · mTLS · Audit</span>
      </div>
      <div className="diagram-scroll">
        <svg viewBox="0 0 880 155" className="diagram-svg" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <marker id="sec-arrow" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
              <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--accent-primary)" />
            </marker>
          </defs>

          <rect x="14" y="28" width="142" height="62" rx="8" fill="var(--bg-surface-elevated)" stroke="var(--border-strong)" />
          <text x="85" y="54" textAnchor="middle" fill="var(--text-primary)" fontSize="11.5" fontWeight="700">User / Agent</text>
          <text x="85" y="72" textAnchor="middle" fill="var(--text-muted)" fontSize="9.5">FIDO2 MFA · Device</text>
          <line x1="156" y1="59" x2="184" y2="59" stroke="var(--accent-primary)" strokeWidth="2" markerEnd="url(#sec-arrow)" />

          <rect x="190" y="28" width="150" height="62" rx="8" fill="var(--bg-surface-elevated)" stroke="var(--accent-primary)" />
          <text x="265" y="54" textAnchor="middle" fill="var(--text-primary)" fontSize="11.5" fontWeight="700">IdP (Keycloak/SSO)</text>
          <text x="265" y="72" textAnchor="middle" fill="var(--text-muted)" fontSize="9.5">OAuth 2.1 · Short JWT</text>
          <line x1="340" y1="59" x2="368" y2="59" stroke="var(--accent-primary)" strokeWidth="2" markerEnd="url(#sec-arrow)" />

          <rect x="374" y="28" width="154" height="62" rx="8" fill="var(--bg-active)" stroke="var(--accent-primary)" />
          <text x="451" y="54" textAnchor="middle" fill="var(--text-primary)" fontSize="11.5" fontWeight="700">PEP / API Gateway</text>
          <text x="451" y="72" textAnchor="middle" fill="var(--text-muted)" fontSize="9.5">WAF · mTLS · Revoke</text>
          <line x1="528" y1="59" x2="556" y2="59" stroke="var(--accent-primary)" strokeWidth="2" markerEnd="url(#sec-arrow)" />

          <rect x="562" y="28" width="144" height="62" rx="8" fill="var(--bg-surface-elevated)" stroke="var(--accent-secondary)" />
          <text x="634" y="54" textAnchor="middle" fill="var(--text-primary)" fontSize="11.5" fontWeight="700">PDP (OPA / JIT)</text>
          <text x="634" y="72" textAnchor="middle" fill="var(--text-muted)" fontSize="9.5">Policy-as-Code · RBAC</text>
          <line x1="706" y1="59" x2="734" y2="59" stroke="var(--accent-primary)" strokeWidth="2" markerEnd="url(#sec-arrow)" />

          <rect x="740" y="28" width="126" height="62" rx="8" fill="var(--bg-surface-elevated)" stroke="var(--accent-success)" />
          <text x="803" y="54" textAnchor="middle" fill="var(--text-primary)" fontSize="11.5" fontWeight="700">API / AI / Data</text>
          <text x="803" y="72" textAnchor="middle" fill="var(--text-muted)" fontSize="9.5">ACL · Encrypt · DLP</text>

          <rect x="14" y="108" width="852" height="32" rx="6" fill="var(--bg-canvas)" stroke="var(--accent-secondary)" strokeDasharray="5 3" />
          <text x="440" y="128" textAnchor="middle" fill="var(--accent-secondary)" fontSize="10.5" fontWeight="700">
            Continuous Assurance: Tamper-Evident Audit · SIEM / EDR (Splunk/OTel) · Purple Team (MITRE ATT&amp;CK) · PQC Agility
          </text>
        </svg>
      </div>
    </div>
  );
}

const tierFilters: { key: CyberTierKey; label: string }[] = [
  { key: 'all', label: 'All Domains (14)' },
  { key: 'tier1', label: 'Tier 1: Must-Master (8)' },
  { key: 'tier2', label: 'Tier 2: Situational (6)' },
];

export function CybersecurityHubPage({ onBack }: { onBack: () => void }) {
  const [tierFilter, setTierFilter] = useState<CyberTierKey>('all');
  const [checked, setChecked] = useState<Record<number, boolean>>(loadChecked);

  const toggleItem = (idx: number) => {
    setChecked((prev) => {
      const next = { ...prev, [idx]: !prev[idx] };
      saveChecked(next);
      return next;
    });
  };

  const completedCount = useMemo(
    () => cyberChecklistItems.filter((_, idx) => checked[idx]).length,
    [checked],
  );
  const pct = Math.round((completedCount / cyberChecklistItems.length) * 100);

  return (
    <div className="pharma-page">
      {/* Executive Hero */}
      <div className="pharma-hero" style={{ gridTemplateColumns: '1fr' }}>
        <div>
          <div className="hero-eyebrow">
            <span className="hero-dot" aria-hidden="true" />
            <span>Forward Deployed Engineer · Global Cybersecurity Domain Mastery</span>
          </div>
          <h1>Cybersecurity Domain Mastery: Identity, Red Teaming &amp; Zero Trust</h1>
          <p>
            Global-standard cybersecurity knowledge for an <strong>FDE &amp; Security Architect</strong>{' '}
            delivering enterprise, fintech, healthcare, and AI systems — covering{' '}
            <strong>Identity Attacks, Red/Purple Teaming, Zero Trust, API &amp; LLM Security, Cloud/K8s, DevSecOps, and Post-Quantum Cryptography</strong>.
          </p>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.6rem' }}>
            <button type="button" className="btn-secondary" onClick={onBack}>
              ← Back to Portfolio
            </button>
            <a href="#cyber-domains" className="btn-primary">
              Domain Matrix (14) ↓
            </a>
            <a href="#cyber-killchain" className="btn-secondary">
              Red Team &amp; Identity Attacks
            </a>
            <a href="#cyber-checklist" className="btn-secondary">
              Readiness ({completedCount}/{cyberChecklistItems.length})
            </a>
          </div>
        </div>
      </div>

      {/* 1. Zero Trust Architecture Blueprint */}
      <section className="legal-section" id="cyber-blueprint">
        <div className="legal-section-head">
          <h2>1. Identity-First &amp; Zero Trust Blueprint</h2>
          <p>Verify explicitly, enforce least privilege, and assume breach at every layer.</p>
        </div>
        <div className="legal-section-body">
          <ZeroTrustFlowSvg />
        </div>
      </section>

      {/* 2. Domain Mastery Matrix */}
      <section className="legal-section" id="cyber-domains">
        <div className="legal-section-head">
          <h2>2. Required Cybersecurity Domains (Global Standards)</h2>
          <p>Prioritized for FDEs, staff engineers, and security-conscious product leads.</p>
        </div>
        <div className="legal-section-body">
          <div className="filter-pills" role="group" aria-label="Filter cybersecurity tiers" style={{ marginBottom: '1rem' }}>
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
                Must-Master — Core FDE &amp; Enterprise Security
              </h3>
              <div className="table-scroll">
                <table className="data-table">
                  <thead>
                    <tr>
                      <th>#</th>
                      <th>Domain &amp; Standards</th>
                      <th>Why It Matters for FDE</th>
                      <th>Core Attacks, Controls &amp; Key Points</th>
                    </tr>
                  </thead>
                  <tbody>
                    {cyberTier1Domains.map((d) => (
                      <tr key={d.num}>
                        <td><strong>{d.num}</strong></td>
                        <td>
                          <strong>{d.domain}</strong>
                          <div className="table-subtag">{d.standards}</div>
                        </td>
                        <td>{d.why}</td>
                        <td>{d.keyPoints}</td>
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
                High-Value Situational — Crypto/PQC, GRC &amp; Resilience
              </h3>
              <div className="table-scroll">
                <table className="data-table">
                  <thead>
                    <tr>
                      <th>#</th>
                      <th>Domain &amp; Standards</th>
                      <th>Key Product &amp; Engineering Points</th>
                    </tr>
                  </thead>
                  <tbody>
                    {cyberTier2Domains.map((d) => (
                      <tr key={d.num}>
                        <td><strong>{d.num}</strong></td>
                        <td>
                          <strong>{d.domain}</strong>
                          <div className="table-subtag">{d.standards}</div>
                        </td>
                        <td>{d.keyPoints}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}
        </div>
      </section>

      {/* 3. Red Team & Identity Attack Kill Chain */}
      <section className="legal-section" id="cyber-killchain">
        <div className="legal-section-head">
          <h2>3. Red Team &amp; Identity Attack Kill Chain (Attack → Signal → Defense)</h2>
          <p>How offensive thinking directly drives detection engineering and architecture hardening.</p>
        </div>
        <div className="legal-section-body">
          <div className="table-scroll">
            <table className="data-table">
              <thead>
                <tr>
                  <th>Stage</th>
                  <th>Common Attack Technique</th>
                  <th>Detection Signal (Blue Team)</th>
                  <th>FDE Defense Control</th>
                </tr>
              </thead>
              <tbody>
                {attackKillChain.map((row) => (
                  <tr key={row.stage}>
                    <td><strong>{row.stage}</strong></td>
                    <td>{row.technique}</td>
                    <td>{row.signal}</td>
                    <td>{row.defense}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <div className="legal-note warn">
            <strong>Purple Team Rule:</strong> Never deploy a new auth flow, API gateway, or AI agent
            without testing both <em>how an attacker breaks it</em> and <em>which alert fires when they try</em>.
          </div>
        </div>
      </section>

      {/* 4. Proof of Work — Real Security Repos */}
      <section className="legal-section" id="cyber-repos">
        <div className="legal-section-head">
          <h2>4. Hands-On Proof of Work (My Security Repositories)</h2>
          <p>Open-source security engineering projects from github.com/livejpsingh.</p>
        </div>
        <div className="legal-section-body">
          <div className="pharma-card-grid">
            {cyberProofRepos.map((repo) => (
              <article className="pharma-card" key={repo.name}>
                <div>
                  <span className="card-phase" style={{ marginBottom: 0 }}>
                    {repo.focus}
                  </span>
                  <h3 className="project-name">{repo.name}</h3>
                  <p>{repo.description}</p>
                </div>
                <div className="pharma-card-actions">
                  <span style={{ color: 'var(--text-muted)' }}>GitHub Repo</span>
                  <a href={repo.url} target="_blank" rel="noreferrer">
                    View Source ↗
                  </a>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 5. Interactive FDE Security Readiness Checklist */}
      <section className="legal-section" id="cyber-checklist">
        <div className="legal-section-head">
          <h2>5. FDE Security Delivery Readiness Checklist</h2>
          <p>Track production-security controls before every enterprise release (saved in localStorage).</p>
        </div>
        <div className="legal-section-body">
          <div className="checklist-summary">
            <div className="checklist-progress-wrap">
              <strong>
                {completedCount} / {cyberChecklistItems.length} ({pct}%)
              </strong>
              <div className="checklist-bar" aria-label="Cybersecurity readiness progress">
                <div className="checklist-bar-fill" style={{ width: `${pct}%` }} />
              </div>
            </div>
            <button
              type="button"
              className="icon-btn"
              onClick={() => {
                setChecked({});
                saveChecked({});
              }}
            >
              Reset progress
            </button>
          </div>
          <div className="checklist-card">
            {cyberChecklistItems.map((item, idx) => {
              const done = !!checked[idx];
              return (
                <label className={`check-item ${done ? 'checked' : ''}`} key={item}>
                  <input type="checkbox" checked={done} onChange={() => toggleItem(idx)} />
                  <span>{item}</span>
                </label>
              );
            })}
          </div>
        </div>
      </section>

      {/* 6. Global Standards & Authorities */}
      <section className="legal-section" id="cyber-standards">
        <div className="legal-section-head">
          <h2>6. Global Cybersecurity Standards &amp; Authorities</h2>
        </div>
        <div className="legal-section-body">
          <div className="table-scroll">
            <table className="data-table">
              <thead>
                <tr>
                  <th>Standard</th>
                  <th>Authority</th>
                  <th>Purpose</th>
                </tr>
              </thead>
              <tbody>
                {cyberStandards.map((s) => (
                  <tr key={s.name}>
                    <td>
                      <a href={s.url} target="_blank" rel="noreferrer">
                        <strong>{s.name} ↗</strong>
                      </a>
                    </td>
                    <td>{s.authority}</td>
                    <td>{s.purpose}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      <div className="legal-note">
        <strong>Authorized Use Only:</strong> Red-teaming and adversary emulation techniques
        referenced here are strictly for defensive engineering, architecture review, and authorized
        security testing.
      </div>
    </div>
  );
}
