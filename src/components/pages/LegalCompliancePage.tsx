import { useMemo, useState } from 'react';
import {
  aiIpRisks,
  assignmentRequirements,
  contractReviewClauses,
  copyrightSections,
  countryLaws,
  customerContracts,
  deliveryChecklistGroups,
  employeeContracts,
  globalPrivacyCyberLaws,
  globalTreaties,
  governanceDocuments,
  governancePillars,
  indianLawsMaster,
  indianLegalCases,
  ipCategories,
  liabilityCategories,
  officialSources,
  ossChecklistItems,
  ossLicenses,
  ownershipScenarios,
  patentSections,
  responsibilityMatrix,
  sdlcLegalFramework,
  softwareAssets,
  standardsFrameworks,
  trademarkDesignProvisions,
  type LegalRow,
} from '../../data/legalCompliance';

const OSS_STORAGE_KEY = 'z2p-legal-oss-checklist-v1';
const DELIVERY_STORAGE_KEY = 'z2p-legal-delivery-checklist-v1';

function loadChecked(key: string): Record<string, boolean> {
  if (typeof window === 'undefined') return {};
  try {
    const raw = window.localStorage.getItem(key);
    return raw ? (JSON.parse(raw) as Record<string, boolean>) : {};
  } catch {
    return {};
  }
}

function saveChecked(key: string, data: Record<string, boolean>) {
  try {
    window.localStorage.setItem(key, JSON.stringify(data));
  } catch {
    // Ignore storage errors
  }
}

function filterRows(rows: LegalRow[], query: string): LegalRow[] {
  const q = query.trim().toLowerCase();
  if (!q) return rows;
  return rows.filter(
    (r) =>
      r.col1.toLowerCase().includes(q) ||
      r.col2.toLowerCase().includes(q) ||
      (r.col3?.toLowerCase().includes(q) ?? false),
  );
}

function SimpleTable({
  headers,
  rows,
  emptyLabel = 'No matching entries for current filter.',
}: {
  headers: string[];
  rows: LegalRow[];
  emptyLabel?: string;
}) {
  if (rows.length === 0) {
    return <p className="switcher-summary" style={{ margin: 0 }}>{emptyLabel}</p>;
  }
  return (
    <div className="table-scroll">
      <table className="data-table">
        <thead>
          <tr>
            {headers.map((h) => (
              <th key={h}>{h}</th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((row, idx) => (
            <tr key={`${row.col1}-${idx}`}>
              <td>
                <strong>{row.col1}</strong>
              </td>
              <td>{row.col2}</td>
              {headers.length === 3 && <td>{row.col3}</td>}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

const tocItems = [
  { id: 'legal-1', label: '1. IP Types' },
  { id: 'legal-2', label: '2. Indian Laws' },
  { id: 'legal-3', label: '3. Copyright Act 1957' },
  { id: 'legal-4', label: '4. Ownership' },
  { id: 'legal-5', label: '5. SDLC Framework' },
  { id: 'legal-6', label: '6. Contracts' },
  { id: 'legal-7', label: '7. Review Clauses' },
  { id: 'legal-8', label: '8. Background vs Foreground' },
  { id: 'legal-9', label: '9. OSS Licensing' },
  { id: 'legal-10', label: '10. Patents' },
  { id: 'legal-11', label: '11. Trademarks & Secrets' },
  { id: 'legal-12', label: '12. Global IP' },
  { id: 'legal-13', label: '13. Data & Cyber Laws' },
  { id: 'legal-14', label: '14. AI-Generated Code' },
  { id: 'legal-15', label: '15. Indian Cases' },
  { id: 'legal-16', label: '16. Liability' },
  { id: 'legal-17', label: '17. Sign-Off Checklist' },
  { id: 'legal-18', label: '18. RACI Matrix' },
  { id: 'legal-19', label: '19. Standards' },
  { id: 'legal-20', label: '20. Governance Docs' },
  { id: 'legal-21', label: '21. Official Sources' },
  { id: 'legal-22', label: '22. Master Framework' },
];

export function LegalCompliancePage({ onBack }: { onBack: () => void }) {
  const [query, setQuery] = useState('');
  const [ossChecked, setOssChecked] = useState<Record<string, boolean>>(() =>
    loadChecked(OSS_STORAGE_KEY),
  );
  const [deliveryChecked, setDeliveryChecked] = useState<Record<string, boolean>>(() =>
    loadChecked(DELIVERY_STORAGE_KEY),
  );
  const [copied, setCopied] = useState(false);

  const toggleOss = (item: string) => {
    setOssChecked((prev) => {
      const next = { ...prev, [item]: !prev[item] };
      saveChecked(OSS_STORAGE_KEY, next);
      return next;
    });
  };

  const toggleDelivery = (key: string) => {
    setDeliveryChecked((prev) => {
      const next = { ...prev, [key]: !prev[key] };
      saveChecked(DELIVERY_STORAGE_KEY, next);
      return next;
    });
  };

  const ossCount = useMemo(
    () => ossChecklistItems.filter((item) => ossChecked[item]).length,
    [ossChecked],
  );

  const totalDeliveryItems = useMemo(
    () => deliveryChecklistGroups.reduce((sum, g) => sum + g.items.length, 0),
    [],
  );

  const deliveryCount = useMemo(
    () =>
      deliveryChecklistGroups.reduce(
        (sum, g) =>
          sum + g.items.filter((_, idx) => deliveryChecked[`${g.id}-${idx}`]).length,
        0,
      ),
    [deliveryChecked],
  );

  const deliveryPct = Math.round((deliveryCount / totalDeliveryItems) * 100);

  const handleCopyChecklist = async () => {
    const lines: string[] = [
      `Software Delivery Legal Sign-Off Checklist (${deliveryCount}/${totalDeliveryItems} · ${deliveryPct}%)`,
      '',
    ];
    for (const g of deliveryChecklistGroups) {
      lines.push(`## ${g.title}`);
      g.items.forEach((item, idx) => {
        const mark = deliveryChecked[`${g.id}-${idx}`] ? '[x]' : '[ ]';
        lines.push(`- ${mark} ${item}`);
      });
      lines.push('');
    }
    try {
      await navigator.clipboard.writeText(lines.join('\n'));
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      setCopied(false);
    }
  };

  return (
    <div className="legal-page">
      <div className="legal-hero">
        <div className="hero-eyebrow">
          <span className="hero-dot" aria-hidden="true" />
          <span>Compliance &amp; Reference Handbook</span>
        </div>
        <h1>Copyright &amp; Intellectual Property Law for Software Development and Delivery</h1>
        <p>
          Indian laws, international laws, developer obligations, company compliance and software
          contracts — from requirements gathering to final delivery, maintenance and exit.
        </p>
        <div className="legal-disclaimer">
          <strong>Educational Reference Only:</strong>
          <span>
            This page is provided for understanding and internal awareness. It is not formal legal
            advice. Consult qualified legal counsel for jurisdiction-specific or regulated projects.
          </span>
        </div>
        <div style={{ marginTop: '1rem', display: 'flex', flexWrap: 'wrap', gap: '0.6rem' }}>
          <button type="button" className="btn-secondary" onClick={onBack}>
            ← Back to Zero → Pro Portfolio
          </button>
          <a href="#legal-17" className="btn-primary">
            Jump to {totalDeliveryItems}-Check Sign-Off Checklist →
          </a>
        </div>
      </div>

      <div className="legal-search-bar">
        <input
          type="search"
          className="legal-search-input"
          placeholder="Filter laws, sections, contracts, licenses, cases (e.g., GPL, 63B, DPDP, MSA)..."
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          aria-label="Filter compliance tables"
        />
        {query && (
          <button type="button" className="icon-btn" onClick={() => setQuery('')}>
            Clear Filter
          </button>
        )}
      </div>

      <nav className="legal-toc" aria-label="Legal compliance sections">
        {tocItems.map((item) => (
          <a key={item.id} href={`#${item.id}`}>
            {item.label}
          </a>
        ))}
      </nav>

      {/* 1. IP Types */}
      <section className="legal-section" id="legal-1">
        <div className="legal-section-head">
          <h2>1. Types of Intellectual Property in Software</h2>
          <p>A single software product may involve several IP protections simultaneously.</p>
        </div>
        <div className="legal-section-body">
          <p className="switcher-summary">
            Applies to Indian software developers/freelancers/consultants, IT service companies,
            startups, MNCs, SaaS/cloud/AI companies, offshore delivery, enterprise customers and
            third-party vendors.
          </p>
          <SimpleTable headers={['IP Category', 'What It Protects in Software']} rows={filterRows(ipCategories, query)} />
        </div>
      </section>

      {/* 2. Indian Laws */}
      <section className="legal-section" id="legal-2">
        <div className="legal-section-head">
          <h2>2. Indian Laws Applicable to Software Development Companies</h2>
          <p>2.1 Master list of Indian laws (applicability depends on product, industry, data and destination).</p>
        </div>
        <div className="legal-section-body">
          <SimpleTable headers={['Act / Legislation', 'Applicability to Software Business']} rows={filterRows(indianLawsMaster, query)} />
          <div className="legal-note">
            India also protects trade secrets through confidentiality agreements, contractual
            obligations, and breach-of-confidence principles.
          </div>
        </div>
      </section>

      {/* 3. Copyright Act, 1957 */}
      <section className="legal-section" id="legal-3">
        <div className="legal-section-head">
          <h2>3. Copyright Act, 1957 — Detailed Software Applicability</h2>
          <p>Primary Indian legislation protecting software code, databases, and creative expression.</p>
        </div>
        <div className="legal-section-body">
          <p className="switcher-summary">
            Reference:{' '}
            <a
              href="https://www.indiacode.nic.in/indiacode/handle/123456789/1367?view_type=browse"
              target="_blank"
              rel="noreferrer"
            >
              Copyright Act, 1957 (India Code) ↗
            </a>
          </p>
          <h3 style={{ margin: '0.75rem 0 0.5rem', fontSize: '0.96rem' }}>3.1 Important Sections</h3>
          <SimpleTable headers={['Section', 'Subject', 'Software Applicability']} rows={filterRows(copyrightSections, query)} />

          <h3 style={{ margin: '1.25rem 0 0.5rem', fontSize: '0.96rem' }}>
            3.2 Software Assets That Require Copyright Protection
          </h3>
          <SimpleTable headers={['Asset Group', 'Examples']} rows={filterRows(softwareAssets, query)} />
          <div className="legal-note">
            Copyright protects original expression rather than abstract ideas, mathematical concepts,
            functionality or algorithms as such. Copyright protection generally arises automatically
            without registration. Note: under <strong>Section 57</strong>, moral rights (authorship
            &amp; integrity) can survive assignment, and corporate/work-made-for-hire duration rules
            differ by country (e.g., US: 95 years from publication or 120 years from creation).
          </div>
        </div>
      </section>

      {/* 4. Ownership */}
      <section className="legal-section" id="legal-4">
        <div className="legal-section-head">
          <h2>4. Software Ownership — Developer vs Company vs Customer</h2>
          <p>Payment for software development does not automatically transfer copyright to the customer.</p>
        </div>
        <div className="legal-section-body">
          <SimpleTable headers={['Development Scenario', 'General Ownership Position in India']} rows={filterRows(ownershipScenarios, query)} />

          <h3 style={{ margin: '1.25rem 0 0.5rem', fontSize: '0.96rem' }}>
            4.1 Copyright Assignment Requirements (Sections 18 &amp; 19)
          </h3>
          <ul className="legal-list">
            {assignmentRequirements.map((req) => (
              <li key={req}>{req}</li>
            ))}
          </ul>
          <div className="legal-note warn">
            <strong>Statutory Default &amp; Lapse Warning (India &amp; US):</strong> Under India&apos;s{' '}
            <strong>Section 19(4)</strong>, if the assignee does not exercise the rights within{' '}
            <strong>1 year</strong>, the assignment may lapse unless expressly excluded. Under{' '}
            <strong>Section 19(5)</strong>, unspecified duration defaults to <strong>5 years</strong>;
            under <strong>Section 19(6)</strong>, unspecified territory defaults to{' '}
            <strong>India</strong>. In the <strong>United States</strong>, custom contractor software
            often does <em>not</em> automatically qualify as &ldquo;work made for hire&rdquo; —
            include an explicit written <em>present assignment</em> clause for worldwide delivery.
          </div>
        </div>
      </section>

      {/* 5. SDLC Legal Framework */}
      <section className="legal-section" id="legal-5">
        <div className="legal-section-head">
          <h2>5. End-to-End Software Delivery Legal Framework (SDLC)</h2>
          <p>10 legal checkpoints from presales discovery to termination and exit.</p>
        </div>
        <div className="legal-section-body">
          <div className="sdlc-grid">
            {sdlcLegalFramework.map((stage) => (
              <div className="sdlc-card" key={stage.step}>
                <span className="sdlc-step">STAGE {stage.step}</span>
                <h3>{stage.title}</h3>
                <p>{stage.detail}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 6. Contract Register */}
      <section className="legal-section" id="legal-6">
        <div className="legal-section-head">
          <h2>6. Complete Software Contract Register</h2>
          <p>Internal developer agreements and external customer/vendor contracts.</p>
        </div>
        <div className="legal-section-body">
          <h3 style={{ margin: '0 0 0.5rem', fontSize: '0.96rem' }}>6.1 Contracts with Employees &amp; Developers</h3>
          <SimpleTable headers={['Agreement', 'Purpose']} rows={filterRows(employeeContracts, query)} />
          <div className="legal-note warn">
            Post-employment non-compete restrictions are generally unenforceable in India under{' '}
            <strong>Section 27 of the Indian Contract Act</strong>, subject to limited exceptions.
            Distinguish confidentiality and legitimate IP protections from non-compete clauses.
          </div>

          <h3 style={{ margin: '1.25rem 0 0.5rem', fontSize: '0.96rem' }}>
            6.2 Contracts Between Software Companies &amp; Customers
          </h3>
          <SimpleTable headers={['Contract', 'Full Form / Purpose']} rows={filterRows(customerContracts, query)} />
        </div>
      </section>

      {/* 7. Mandatory Contract Review Points */}
      <section className="legal-section" id="legal-7">
        <div className="legal-section-head">
          <h2>7. Mandatory Contract Review Points</h2>
          <p>Recommended contract review categories (not every clause is mandatory in every agreement).</p>
        </div>
        <div className="legal-section-body">
          <SimpleTable headers={['Clause', 'What Must Be Reviewed']} rows={filterRows(contractReviewClauses, query)} />
        </div>
      </section>

      {/* 8. Background vs Foreground IP */}
      <section className="legal-section" id="legal-8">
        <div className="legal-section-head">
          <h2>8. Background IP vs Foreground IP</h2>
          <p>Particularly critical for Indian IT service companies and reusable platform builders.</p>
        </div>
        <div className="legal-section-body">
          <div className="ip-compare-grid">
            <div className="ip-box bg">
              <h3>Background IP</h3>
              <ul className="legal-list">
                <li>Technology owned or developed before the project.</li>
                <li>Existing frameworks, reusable libraries, development tools, templates and proprietary platforms.</li>
                <li>Typically retained by the original owner, with necessary customer licensing.</li>
              </ul>
            </div>
            <div className="ip-box fg">
              <h3>Foreground IP</h3>
              <ul className="legal-list">
                <li>Technology created during the project.</li>
                <li>Custom modules, business logic, integrations, project documentation and new features.</li>
                <li>Ownership or licensing is determined by the contract.</li>
              </ul>
            </div>
          </div>
          <div className="legal-note">
            Also define clearly: customer IP, third-party IP, open-source IP, jointly developed IP,
            derivative IP, and independently developed IP.
          </div>
        </div>
      </section>

      {/* 9. Open-Source Compliance */}
      <section className="legal-section" id="legal-9">
        <div className="legal-section-head">
          <h2>9. Open-Source Software Licensing Compliance</h2>
          <p>Open-source software is copyrighted software with license conditions — not copyright-free.</p>
        </div>
        <div className="legal-section-body">
          <SimpleTable
            headers={['License', 'Category', 'Major Compliance Requirement']}
            rows={filterRows(ossLicenses, query)}
          />

          <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', justifyContent: 'space-between', gap: '0.5rem', margin: '1.25rem 0 0.6rem' }}>
            <h3 style={{ margin: 0, fontSize: '0.96rem' }}>
              9.1 Interactive Open-Source Compliance Audit ({ossCount}/{ossChecklistItems.length} completed)
            </h3>
            <button
              type="button"
              className="icon-btn"
              onClick={() => {
                setOssChecked({});
                saveChecked(OSS_STORAGE_KEY, {});
              }}
            >
              Reset OSS
            </button>
          </div>
          <div className="checklist-card">
            {ossChecklistItems.map((item) => {
              const checked = !!ossChecked[item];
              return (
                <label className={`check-item ${checked ? 'checked' : ''}`} key={item}>
                  <input type="checkbox" checked={checked} onChange={() => toggleOss(item)} />
                  <span>{item}</span>
                </label>
              );
            })}
          </div>
        </div>
      </section>

      {/* 10. Patents */}
      <section className="legal-section" id="legal-10">
        <div className="legal-section-head">
          <h2>10. Patent Law and Software (Patents Act, 1970)</h2>
          <p>Section 3(k) excludes mathematical/business methods, algorithms &amp; computer programs per se — technical effect matters.</p>
        </div>
        <div className="legal-section-body">
          <SimpleTable headers={['Section', 'Applicability']} rows={filterRows(patentSections, query)} />
          <div className="legal-note warn">
            Before publicly releasing a potentially patentable innovation, assess patent eligibility
            and filing requirements. Public disclosure can affect novelty.
          </div>
        </div>
      </section>

      {/* 11. Trademarks, Design & Trade Secrets */}
      <section className="legal-section" id="legal-11">
        <div className="legal-section-head">
          <h2>11. Trademark, Design and Trade Secret Protection</h2>
        </div>
        <div className="legal-section-body">
          <SimpleTable headers={['Protection', 'Important Legal Provisions']} rows={filterRows(trademarkDesignProvisions, query)} />
          <div className="legal-note">
            Common trade secrets include proprietary algorithms, pricing models, unpublished source
            code, customer lists, architecture documents, product roadmaps, and confidential AI
            training methods.
          </div>
        </div>
      </section>

      {/* 12. Global IP */}
      <section className="legal-section" id="legal-12">
        <div className="legal-section-head">
          <h2>12. Global Intellectual Property Laws</h2>
          <p>International treaties do not create a single universal enforcement system — national laws remain important.</p>
        </div>
        <div className="legal-section-body">
          <h3 style={{ margin: '0 0 0.5rem', fontSize: '0.96rem' }}>12.1 International Treaties</h3>
          <SimpleTable headers={['Treaty', 'Global Software Impact']} rows={filterRows(globalTreaties, query)} />
          <h3 style={{ margin: '1.25rem 0 0.5rem', fontSize: '0.96rem' }}>12.2 Country-Wise Legal Applicability</h3>
          <SimpleTable headers={['Country / Region', 'Major Software IP Laws']} rows={filterRows(countryLaws, query)} />
        </div>
      </section>

      {/* 13. Global Data Protection & Cybersecurity */}
      <section className="legal-section" id="legal-13">
        <div className="legal-section-head">
          <h2>13. Global Data Protection and Cybersecurity Laws</h2>
          <p>Essential companion regulations for international software delivery.</p>
        </div>
        <div className="legal-section-body">
          <SimpleTable headers={['Regulation', 'Applicability']} rows={filterRows(globalPrivacyCyberLaws, query)} />
          <div className="legal-note warn">
            <strong>Indian DPDP Rules, 2025 update:</strong> Phased commencement dates apply —
            distinguish provisions already effective from those scheduled to take effect later.
          </div>
        </div>
      </section>

      {/* 14. AI-Generated Software */}
      <section className="legal-section" id="legal-14">
        <div className="legal-section-head">
          <h2>14. AI-Generated Software and Intellectual Property</h2>
          <p>Ownership of purely AI-generated material is not uniformly settled across jurisdictions.</p>
        </div>
        <div className="legal-section-body">
          <SimpleTable headers={['Risk Area', 'Required Review']} rows={filterRows(aiIpRisks, query)} />
          <div className="legal-note">
            <strong>Global AI Authorship Note:</strong> Under U.S. Copyright Office guidance and
            similar rulings in several jurisdictions, purely AI-generated output without sufficient
            human authorship is generally not copyrightable; protection applies only to human
            creative selection, arrangement, or modification. An enterprise AI development policy
            should define approved tools, human review, confidential data handling, code scanning,
            indemnification conditions, and provenance logging.
          </div>
        </div>
      </section>

      {/* 15. Indian Cases */}
      <section className="legal-section" id="legal-15">
        <div className="legal-section-head">
          <h2>15. Major Indian Legal Cases Relevant to Software &amp; IP</h2>
          <p>Always read each case in its specific factual and legal context.</p>
        </div>
        <div className="legal-section-body">
          <SimpleTable headers={['Case', 'Major Legal Principle']} rows={filterRows(indianLegalCases, query)} />
        </div>
      </section>

      {/* 16. Liability */}
      <section className="legal-section" id="legal-16">
        <div className="legal-section-head">
          <h2>16. Copyright Infringement and Company Liability</h2>
          <p>Unauthorized copying, exceeding license limits, reusing customer code, removing notices, or violating OSS terms.</p>
        </div>
        <div className="legal-section-body">
          <SimpleTable headers={['Liability Category', 'Potential Consequence']} rows={filterRows(liabilityCategories, query)} />
          <div className="legal-note warn">
            <strong>Section 63B (Knowing use of infringing software):</strong> Statutory penalties
            include imprisonment ranging from 7 days to 3 years and fines from ₹50,000 to ₹2 lakh,
            subject to exceptions. <strong>Section 52</strong> provides specific software exceptions
            (lawful copies, backups, interoperability) — general fair dealing should not be assumed
            to cover computer programs.
          </div>
        </div>
      </section>

      {/* 17. Interactive Delivery Sign-off Checklist */}
      <section className="legal-section" id="legal-17">
        <div className="legal-section-head">
          <h2>17. Software Delivery Legal Sign-Off Checklist</h2>
          <p>Interactive internal legal quality gate before production deployment or customer handover (saved in localStorage).</p>
        </div>
        <div className="legal-section-body">
          <div className="checklist-summary">
            <div className="checklist-progress-wrap">
              <strong>
                {deliveryPct}% ({deliveryCount} of {totalDeliveryItems})
              </strong>
              <div className="checklist-bar" aria-label="Compliance checklist progress">
                <div className="checklist-bar-fill" style={{ width: `${deliveryPct}%` }} />
              </div>
            </div>
            <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap' }}>
              <button type="button" className="btn-primary" onClick={handleCopyChecklist}>
                {copied ? '✓ Copied Audit Checklist!' : 'Copy audit checklist'}
              </button>
              <button
                type="button"
                className="icon-btn"
                onClick={() => {
                  setDeliveryChecked({});
                  saveChecked(DELIVERY_STORAGE_KEY, {});
                }}
              >
                Reset
              </button>
            </div>
          </div>

          <div className="checklist-grid">
            {deliveryChecklistGroups.map((group) => {
              const done = group.items.filter((_, idx) => deliveryChecked[`${group.id}-${idx}`]).length;
              return (
                <div className="checklist-card" key={group.id}>
                  <div className="checklist-card-head">
                    <h3>{group.title}</h3>
                    <span className="chip">
                      {done}/{group.items.length}
                    </span>
                  </div>
                  {group.items.map((item, idx) => {
                    const key = `${group.id}-${idx}`;
                    const checked = !!deliveryChecked[key];
                    return (
                      <label className={`check-item ${checked ? 'checked' : ''}`} key={key}>
                        <input
                          type="checkbox"
                          checked={checked}
                          onChange={() => toggleDelivery(key)}
                        />
                        <span>{item}</span>
                      </label>
                    );
                  })}
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 18. Responsibility Matrix */}
      <section className="legal-section" id="legal-18">
        <div className="legal-section-head">
          <h2>18. Compliance Responsibility Matrix</h2>
        </div>
        <div className="legal-section-body">
          <SimpleTable headers={['Activity', 'Responsible Department']} rows={filterRows(responsibilityMatrix, query)} />
        </div>
      </section>

      {/* 19. Standards & Frameworks */}
      <section className="legal-section" id="legal-19">
        <div className="legal-section-head">
          <h2>19. Recommended Standards and Frameworks</h2>
          <p>Not automatically statutory laws, but often become contractual or regulatory requirements.</p>
        </div>
        <div className="legal-section-body">
          <SimpleTable headers={['Standard', 'Purpose']} rows={filterRows(standardsFrameworks, query)} />
        </div>
      </section>

      {/* 20. Governance Documents */}
      <section className="legal-section" id="legal-20">
        <div className="legal-section-head">
          <h2>20. Recommended Enterprise Legal Governance Documents</h2>
        </div>
        <div className="legal-section-body">
          <SimpleTable headers={['Document / Register', 'Purpose']} rows={filterRows(governanceDocuments, query)} />
        </div>
      </section>

      {/* 21. Official Sources */}
      <section className="legal-section" id="legal-21">
        <div className="legal-section-head">
          <h2>21. Official Legal Reference Sources</h2>
        </div>
        <div className="legal-section-body">
          <div className="table-scroll">
            <table className="data-table">
              <thead>
                <tr>
                  <th>Authority</th>
                  <th>Website</th>
                </tr>
              </thead>
              <tbody>
                {officialSources.map((src) => (
                  <tr key={src.url}>
                    <td>
                      <strong>{src.authority}</strong>
                    </td>
                    <td>
                      <a href={src.url} target="_blank" rel="noreferrer">
                        {src.label} ↗
                      </a>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* 22. Master Legal Compliance Framework */}
      <section className="legal-section" id="legal-22">
        <div className="legal-section-head">
          <h2>22. Recommended Master Legal Compliance Framework</h2>
        </div>
        <div className="legal-section-body">
          <div className="framework-box">
            <h3 style={{ margin: 0, fontSize: '1.08rem' }}>
              Enterprise Software Legal &amp; IP Governance
            </h3>
            <div className="framework-pillars">
              {governancePillars.map((p) => (
                <div className="framework-pillar" key={p}>
                  {p}
                </div>
              ))}
            </div>
            <div className="framework-gates">
              SDLC Legal Compliance Gates: Discovery · Design · Build · Test · Release · Support · Exit
            </div>
            <p className="switcher-summary" style={{ margin: '0.85rem 0 0' }}>
              Legal Audit, Risk Management &amp; Delivery Sign-off
            </p>
          </div>
          <div className="legal-note warn">
            <strong>Scope &amp; Limitations:</strong> This is a broad educational framework covering
            major laws, contracts, and compliance controls. Sector-specific regulations for banking,
            healthcare, insurance, government, defence, and telecommunications require additional
            review by qualified legal counsel.
          </div>
        </div>
      </section>
    </div>
  );
}
