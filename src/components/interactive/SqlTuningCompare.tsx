import { useState } from 'react';
import { CodeBlock } from '../tutorial/CodeBlock';

interface TuningScenario {
  id: string;
  title: string;
  problem: string;
  beforeMetric: string;
  afterMetric: string;
  beforeSql: string;
  afterSql: string;
  whyItWorks: string;
}

const scenarios: TuningScenario[] = [
  {
    id: 'sargable',
    title: '1. SARGable Date Filter',
    problem: 'Wrapping created_at in DATE() forces a full sequential table scan.',
    beforeMetric: 'Seq Scan · ~420 ms · 88k rows read',
    afterMetric: 'Index Range Scan · ~2.1 ms · 140 rows read',
    beforeSql: `SELECT id, total_cents
FROM orders
WHERE DATE(created_at) = '2026-12-26';`,
    afterSql: `SELECT id, total_cents
FROM orders
WHERE created_at >= '2026-12-26 00:00:00+00'
  AND created_at <  '2026-12-27 00:00:00+00';`,
    whyItWorks:
      'Half-open range comparisons let the B-Tree index seek directly to the day boundary without evaluating a function on every row.',
  },
  {
    id: 'pagination',
    title: '2. Keyset vs. OFFSET Pagination',
    problem: 'Deep OFFSET 50000 still scans and discards 50,000 rows on every page request.',
    beforeMetric: 'Sort + Discard 50k · ~310 ms',
    afterMetric: 'Index Seek · ~1.4 ms (constant time)',
    beforeSql: `SELECT id, created_at, status
FROM orders
WHERE tenant_id = 42
ORDER BY created_at DESC, id DESC
LIMIT 25 OFFSET 50000;`,
    afterSql: `SELECT id, created_at, status
FROM orders
WHERE tenant_id = 42
  AND (created_at, id) < ('2026-12-10 14:22:00+00', 891204)
ORDER BY created_at DESC, id DESC
LIMIT 25;`,
    whyItWorks:
      'Cursor/keyset pagination uses the last seen (created_at, id) tuple to jump straight to the next slice in O(log n) regardless of page depth.',
  },
  {
    id: 'covering',
    title: '3. Avoid SELECT * & Heap Lookups',
    problem: 'Fetching unused BLOB/JSON columns wastes network I/O and prevents index-only scans.',
    beforeMetric: 'Index Scan + Heap Fetch · ~64 ms',
    afterMetric: 'Index-Only Scan · ~3.2 ms',
    beforeSql: `SELECT *
FROM orders
WHERE tenant_id = 42 AND status = 'PENDING';`,
    afterSql: `-- With: CREATE INDEX idx_orders_pending_cov
--   ON orders (tenant_id, status) INCLUDE (id, total_cents);
SELECT id, total_cents
FROM orders
WHERE tenant_id = 42 AND status = 'PENDING';`,
    whyItWorks:
      'Explicit columns + INCLUDE payload columns allow the database to satisfy the query straight from the index pages.',
  },
];

export function SqlTuningCompare() {
  const [activeId, setActiveId] = useState(scenarios[0].id);
  const scenario = scenarios.find((s) => s.id === activeId) ?? scenarios[0];

  return (
    <div className="interactive-panel">
      <div className="panel-header">
        <div>
          <h4>Interactive Before / After Query Tuning Lab</h4>
          <p>Compare slow anti-patterns against index-friendly SQL</p>
        </div>
        <div className="filter-pills" role="tablist" aria-label="SQL tuning scenarios">
          {scenarios.map((s, idx) => (
            <button
              key={s.id}
              type="button"
              role="tab"
              aria-selected={activeId === s.id}
              className={`filter-pill ${activeId === s.id ? 'active' : ''}`}
              onClick={() => setActiveId(s.id)}
            >
              Case {idx + 1}
            </button>
          ))}
        </div>
      </div>

      <div className="switcher-body" role="tabpanel">
        <h5 style={{ margin: '0 0 0.25rem', fontSize: '1rem' }}>{scenario.title}</h5>
        <p className="switcher-summary">{scenario.problem}</p>

        <div className="compare-grid">
          <div>
            <div className="compare-badge bad">Before · {scenario.beforeMetric}</div>
            <CodeBlock
              snippet={{
                title: 'slow_query.sql',
                language: 'sql',
                code: scenario.beforeSql,
              }}
            />
          </div>
          <div>
            <div className="compare-badge good">After · {scenario.afterMetric}</div>
            <CodeBlock
              snippet={{
                title: 'tuned_query.sql',
                language: 'sql',
                code: scenario.afterSql,
              }}
            />
          </div>
        </div>

        <div className="callout tip" style={{ marginBottom: 0 }}>
          <strong>Why It Works</strong>
          <span>{scenario.whyItWorks}</span>
        </div>
      </div>
    </div>
  );
}
