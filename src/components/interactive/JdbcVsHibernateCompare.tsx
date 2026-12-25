import { useState } from 'react';
import { CodeBlock } from '../tutorial/CodeBlock';

interface SideBySideCase {
  id: string;
  label: string;
  title: string;
  takeaway: string;
  jdbcCode: string;
  jpaCode: string;
}

const cases: SideBySideCase[] = [
  {
    id: 'find',
    label: 'Fetch by ID',
    title: '1. Single-Row Lookup & Mapping',
    takeaway: 'Spring Data JPA eliminates boilerplate for simple CRUD; JDBC gives exact SQL transparency.',
    jdbcCode: `String sql = "SELECT id, status FROM orders WHERE id = ?";
try (var conn = ds.getConnection();
     var ps = conn.prepareStatement(sql)) {
    ps.setLong(1, id);
    try (var rs = ps.executeQuery()) {
        return rs.next()
            ? Optional.of(new Order(rs.getLong(1), rs.getString(2)))
            : Optional.empty();
    }
}`,
    jpaCode: `public interface OrderRepo extends JpaRepository<OrderEntity, Long> {
    // Generated automatically by Spring Data JPA
}

Optional<OrderEntity> order = orderRepo.findById(id);`,
  },
  {
    id: 'batch',
    label: 'Bulk Insert',
    title: '2. Inserting 10,000 Rows Efficiently',
    takeaway: 'JDBC batchUpdate sends grouped statements cleanly with minimal memory overhead.',
    jdbcCode: `jdbcTemplate.batchUpdate(
    "INSERT INTO orders (id, status, total_cents) VALUES (?, ?, ?)",
    orders,
    500, // batch size
    (ps, o) -> {
        ps.setLong(1, o.id());
        ps.setString(2, o.status());
        ps.setLong(3, o.totalCents());
    }
);`,
    jpaCode: `// Requires SEQUENCE IDs + hibernate.jdbc.batch_size=500
for (int i = 0; i < orders.size(); i++) {
    entityManager.persist(orders.get(i));
    if (i > 0 && i % 500 == 0) {
        entityManager.flush();
        entityManager.clear(); // prevent heap bloat!
    }
}`,
  },
  {
    id: 'nplus1',
    label: 'N+1 Fix',
    title: '3. Loading Orders + Items Without 101 Queries',
    takeaway: 'Explicit JOINs in JDBC and JOIN FETCH / @EntityGraph in JPA keep queries to 1 round-trip.',
    jdbcCode: `SELECT o.id, o.status, i.sku, i.qty
FROM orders o
LEFT JOIN order_items i ON i.order_id = o.id
WHERE o.tenant_id = ?;`,
    jpaCode: `@EntityGraph(attributePaths = "items")
List<OrderEntity> findByTenantId(Long tenantId);

// Executes 1 SQL JOIN instead of 1 + N lazy queries`,
  },
];

export function JdbcVsHibernateCompare() {
  const [activeId, setActiveId] = useState(cases[0].id);
  const current = cases.find((c) => c.id === activeId) ?? cases[0];

  return (
    <div className="interactive-panel">
      <div className="panel-header">
        <div>
          <h4>Side-by-Side: JDBC vs. Hibernate / JPA</h4>
          <p>Compare exact SQL control against ORM productivity</p>
        </div>
        <div className="filter-pills" role="tablist" aria-label="JDBC vs Hibernate cases">
          {cases.map((c) => (
            <button
              key={c.id}
              type="button"
              role="tab"
              aria-selected={activeId === c.id}
              className={`filter-pill ${activeId === c.id ? 'active' : ''}`}
              onClick={() => setActiveId(c.id)}
            >
              {c.label}
            </button>
          ))}
        </div>
      </div>

      <div className="switcher-body" role="tabpanel">
        <h5 style={{ margin: '0 0 0.25rem', fontSize: '1rem' }}>{current.title}</h5>
        <div className="compare-grid">
          <div>
            <div className="compare-badge good">Raw JDBC / JdbcTemplate</div>
            <CodeBlock
              snippet={{
                title: 'JdbcExample.java',
                language: 'java',
                code: current.jdbcCode,
              }}
            />
          </div>
          <div>
            <div className="compare-badge good" style={{ color: 'var(--accent-secondary)', borderColor: 'var(--accent-secondary)' }}>
              Hibernate / Spring Data JPA
            </div>
            <CodeBlock
              snippet={{
                title: 'JpaExample.java',
                language: 'java',
                code: current.jpaCode,
              }}
            />
          </div>
        </div>
        <div className="callout tip" style={{ marginBottom: 0 }}>
          <strong>Key Takeaway</strong>
          <span>{current.takeaway}</span>
        </div>
      </div>
    </div>
  );
}
