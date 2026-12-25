import type { TutorialModuleData } from '../types';

export const sqlRelationalModule: TutorialModuleData = {
  id: 'uow-2-1-sql',
  uowId: 'UoW-2.1',
  phase: 'Phase 2 · Data & Storage',
  title: 'SQL, PL/SQL & Relational Design',
  subtitle:
    'Schemas, indexing, partitioning, ACID transactions, safe migrations, and EXPLAIN-driven query tuning across PostgreSQL, MySQL, Oracle 12c, and SQL Server.',
  difficulty: 'Zero → Pro',
  tags: ['SQL', 'PL/SQL', 'PostgreSQL', 'Oracle 12c', 'Indexing', 'Query Tuning'],
  stages: [
    {
      key: 'zero',
      label: 'Zero',
      headline: 'Think in Sets, Not Row-by-Row Loops',
      summary:
        'A relational database is built to process sets of rows efficiently while protecting your business integrity with constraints and ACID transactions.',
      bullets: [
        'Primary keys, foreign keys, UNIQUE, and CHECK constraints enforce truth even when multiple services write concurrently.',
        'Normalize to 3NF to prevent update anomalies; denormalize only when profiling proves a read bottleneck.',
        'Every engine (PostgreSQL, MySQL, Oracle 12c, SQL Server) shares ANSI SQL core ideas with small dialect differences.',
      ],
      callout: {
        tone: 'tip',
        title: 'Golden Rule of Database Performance',
        body: 'The fastest query is the one that reads the fewest pages from disk/memory—measure with EXPLAIN ANALYZE before guessing.',
      },
    },
    {
      key: 'core',
      label: 'Core',
      headline: 'B-Tree Indexes & the Leftmost Prefix Rule',
      summary:
        'An index is a sorted lookup structure (usually a B-Tree) that lets the database jump directly to matching rows instead of scanning the entire table.',
      bullets: [
        'Column order matters in composite indexes: put equality filters first, then range/sort columns (e.g., (tenant_id, status, created_at)).',
        'Wrapping an indexed column in a function (DATE(created_at)) prevents index usage—always rewrite as a half-open range.',
        'Indexes speed up reads but slow down INSERT/UPDATE/DELETE and consume storage—prune unused indexes regularly.',
      ],
      code: {
        title: 'orders_index.sql',
        language: 'sql',
        code: `-- Supports: WHERE tenant_id = ? AND status = ? ORDER BY created_at DESC
CREATE INDEX idx_orders_tenant_status_created
  ON orders (tenant_id, status, created_at DESC);

-- Check the actual plan & buffer hits
EXPLAIN (ANALYZE, BUFFERS)
SELECT id, total_cents
FROM orders
WHERE tenant_id = 42
  AND status = 'SETTLED'
  AND created_at >= TIMESTAMPTZ '2026-12-01 00:00:00Z'
ORDER BY created_at DESC
LIMIT 50;`,
      },
    },
    {
      key: 'applied',
      label: 'Applied',
      headline: 'Transactions, Isolation & Safe Schema Migrations',
      summary:
        'Production bugs happen when concurrent transfers race or a naive ALTER TABLE locks a hot table during peak traffic.',
      bullets: [
        'Keep transactions short—never hold a DB transaction open while calling an external HTTP/payment API.',
        'Use Flyway or Liquibase versioned migrations with expand-and-contract steps for zero-downtime column renames.',
        'Use SELECT ... FOR UPDATE (or optimistic version columns) when updating shared balances.',
      ],
      code: {
        title: 'transfer_tx.sql (Atomic Debit + Credit)',
        language: 'sql',
        code: `BEGIN;

UPDATE accounts
SET balance_cents = balance_cents - 5000
WHERE id = 101 AND balance_cents >= 5000;

-- Verify row count == 1 in application code before crediting target!
UPDATE accounts
SET balance_cents = balance_cents + 5000
WHERE id = 202;

INSERT INTO ledger_entries (from_id, to_id, amount_cents)
VALUES (101, 202, 5000);

COMMIT;`,
      },
    },
    {
      key: 'pro',
      label: 'Pro',
      headline: 'Partitioning, PL/SQL Discipline & Backup Drills',
      summary:
        'At tens or hundreds of millions of rows, table hygiene and recovery drills separate junior teams from senior platform owners.',
      bullets: [
        'Range-partition append-only tables (events, audit logs, orders) by month so old data drops instantly via DETACH/DROP instead of slow DELETEs.',
        'In Oracle/PL-SQL, prefer set-based SQL over cursor loops; use BULK COLLECT/FORALL only when row-by-row logic is unavoidable.',
        'An untested backup is not a backup—automate point-in-time recovery (PITR) restore drills in staging.',
      ],
      callout: {
        tone: 'warning',
        title: 'Zero-Downtime Migration Trap',
        body: 'In PostgreSQL, adding a regular CREATE INDEX blocks writes. Always use CREATE INDEX CONCURRENTLY on large production tables.',
      },
    },
    {
      key: 'check',
      label: 'Check',
      headline: 'SQL & Schema Review Checklist',
      summary: 'Review these five points on every migration PR or slow-query incident.',
      bullets: [
        'Did you run EXPLAIN ANALYZE on realistic data volume?',
        'Are filter predicates SARGable (no functions wrapping indexed columns)?',
        'Is pagination using keyset/cursor instead of large OFFSET scans?',
        'Are schema migrations backward-compatible with currently running app pods?',
        'Are foreign keys, constraints, and retention/partition policies defined?',
      ],
    },
  ],
};
