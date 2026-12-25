import type { TutorialModuleData } from '../types';

export const jdbcHibernateModule: TutorialModuleData = {
  id: 'uow-2-2-jdbc-jpa',
  uowId: 'UoW-2.2',
  phase: 'Phase 2 · Data & Storage',
  title: 'JDBC to Hibernate / JPA & Spring Data JPA',
  subtitle:
    'From raw connections, PreparedStatement, and HikariCP pooling to ORM entity lifecycles, N+1 fixes, and production-grade Spring Data JPA.',
  difficulty: 'Zero → Pro',
  tags: ['JDBC', 'HikariCP', 'Hibernate', 'JPA', 'Spring Data', 'N+1 Problem'],
  stages: [
    {
      key: 'zero',
      label: 'Zero',
      headline: 'Every Java ORM Still Runs on JDBC Underneath',
      summary:
        'Hibernate and Spring Data JPA do not replace JDBC—they generate SQL and map ResultSets into Java objects using JDBC under the hood.',
      bullets: [
        'JDBC gives total control over SQL, zero hidden queries, and predictable memory for bulk jobs.',
        'Hibernate/JPA removes repetitive CRUD mapping boilerplate and tracks entity changes automatically (dirty checking).',
        'Spring Data JPA sits on top of JPA to generate repository queries from clean method names and @Query annotations.',
      ],
      callout: {
        tone: 'tip',
        title: 'Best Practice in Real Apps',
        body: 'Use Spring Data JPA for 80% of domain CRUD, and drop down to JdbcClient / JdbcTemplate / native SQL for heavy reporting and bulk batch jobs.',
      },
    },
    {
      key: 'core',
      label: 'Core',
      headline: 'JDBC Lifecycle, PreparedStatement & HikariCP Pooling',
      summary:
        'Opening a fresh TCP database connection per HTTP request kills throughput. Connection pools like HikariCP keep warm connections ready.',
      bullets: [
        'Always use PreparedStatement with ? placeholders—never concatenate user input into SQL strings (prevents SQL Injection).',
        'Wrap Connection, PreparedStatement, and ResultSet in try-with-resources so connections always return to the pool.',
        'Size HikariCP pools conservatively (often 10–25 per pod) instead of setting 200—too many active DB threads cause context-switch thrashing.',
      ],
      code: {
        title: 'OrderJdbcRepository.java',
        language: 'java',
        code: `String sql = "SELECT id, status, total_cents FROM orders WHERE id = ? AND tenant_id = ?";

try (Connection conn = dataSource.getConnection();
     PreparedStatement ps = conn.prepareStatement(sql)) {
    ps.setLong(1, orderId);
    ps.setLong(2, tenantId);
    try (ResultSet rs = ps.executeQuery()) {
        if (rs.next()) {
            return Optional.of(new OrderRow(
                rs.getLong("id"),
                rs.getString("status"),
                rs.getLong("total_cents")
            ));
        }
        return Optional.empty();
    }
}`,
      },
    },
    {
      key: 'applied',
      label: 'Applied',
      headline: 'Hibernate Entity Lifecycle & Solving the N+1 Problem',
      summary:
        'Understand the 4 JPA states (Transient → Managed → Detached → Removed) and why accidental lazy loading can fire 101 SQL queries for a single API call.',
      bullets: [
        'Default @OneToMany / @ManyToMany to FetchType.LAZY; explicitly fetch children only when needed using JOIN FETCH or @EntityGraph.',
        'Turn off spring.jpa.open-in-view=false in production so DB connections are not held open during JSON serialization.',
        'Use DTO projections (SELECT new OrderSummary(...)) for read endpoints instead of loading full managed entity graphs.',
      ],
      code: {
        title: 'OrderRepository.java (N+1 Fixed with JOIN FETCH)',
        language: 'java',
        code: `public interface OrderRepository extends JpaRepository<OrderEntity, Long> {

    @Query("""
        SELECT DISTINCT o FROM OrderEntity o
        LEFT JOIN FETCH o.items
        WHERE o.tenantId = :tenantId
          AND o.status = 'SETTLED'
    """)
    List<OrderEntity> findSettledWithItems(@Param("tenantId") Long tenantId);
}`,
      },
    },
    {
      key: 'pro',
      label: 'Pro',
      headline: 'Production Traps: Bulk Saves, Caching & Dirty Checking',
      summary:
        'Hibernate shines for transactional aggregates, yet slows down dramatically on unbatched 100,000-row imports.',
      bullets: [
        'GenerationType.IDENTITY disables JDBC insert batching in Hibernate—use SEQUENCE with allocationSize=50 for high-volume inserts.',
        'Use @Transactional(readOnly = true) on read services so Hibernate skips dirty-checking snapshots and saves heap memory.',
        'Enable SQL logging & query counters in integration tests (e.g., assert <= 2 queries per endpoint) to catch N+1 regressions early.',
      ],
      callout: {
        tone: 'warning',
        title: 'Silent Production Killer',
        body: 'Keeping open-in-view=true + EAGER @OneToMany joins turns a single list endpoint into a multi-megabyte Cartesian product and exhausts the HikariCP pool under load.',
      },
    },
    {
      key: 'check',
      label: 'Check',
      headline: 'JDBC & Hibernate Review Checklist',
      summary: 'Check every data-access PR against these five production rules.',
      bullets: [
        'Are all SQL queries parameterized (no string concatenation)?',
        'Is spring.jpa.open-in-view disabled and HikariCP max pool size tuned?',
        'Did you verify actual generated SQL count to confirm zero N+1 queries?',
        'Are read-only endpoints using DTO projections or @Transactional(readOnly = true)?',
        'For large batch inserts (>1,000 rows), are you using JDBC batching or flush/clear?',
      ],
    },
  ],
};
