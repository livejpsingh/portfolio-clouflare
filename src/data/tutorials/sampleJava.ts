import type { TutorialModuleData } from '../types';

export const sampleJavaModule: TutorialModuleData = {
  id: 'sample-java-preview',
  uowId: 'UoW-0.4',
  phase: 'Phase 0 Preview',
  title: 'Core Java Streams — Zero to Pro Preview',
  subtitle:
    'Interactive preview of the 5-stage tutorial engine we will use for every track across Phases 1–4.',
  difficulty: 'Zero → Pro',
  tags: ['Java 17+', 'Streams', 'Records', 'Performance'],
  stages: [
    {
      key: 'zero',
      label: 'Zero',
      headline: 'Why Streams Replaced Boilerplate Loops',
      summary:
        'A Java Stream is not a data structure—it is a lazy conveyor belt that describes what transformation you want instead of how to index a loop.',
      bullets: [
        'Intermediate operations (filter, map, sorted) are lazy and do no work until a terminal operation runs.',
        'Separating intent from iteration makes business rules easier to read during code reviews.',
        'Works cleanly with Java 17+ records for immutable data pipelines.',
      ],
      callout: {
        tone: 'tip',
        title: 'Mental Model',
        body: 'Think of a Stream like a factory assembly line: nothing moves until the shipping dock (collect/sum/findFirst) asks for a result.',
      },
    },
    {
      key: 'core',
      label: 'Core',
      headline: 'Classic Loop vs. Declarative Pipeline',
      summary:
        'Compare a traditional imperative filter-and-sum loop against a modern Java 17+ Stream pipeline.',
      bullets: [
        'filter() narrows elements; mapToLong() avoids unnecessary boxing overhead.',
        'Never mutate external variables inside map() or filter() lambdas.',
        'Streams can only be consumed once—reusing a closed stream throws IllegalStateException.',
      ],
      code: {
        title: 'OrderTotals.java',
        language: 'java',
        code: `record Order(String id, String status, long amountCents) {}

long settledTotal = orders.stream()
    .filter(o -> "SETTLED".equals(o.status()))
    .mapToLong(Order::amountCents)
    .sum();`,
      },
    },
    {
      key: 'applied',
      label: 'Applied',
      headline: 'Grouping Transactions by Status in Production',
      summary:
        'Real-world banking and commerce dashboards often aggregate totals in a single pass with Collectors.groupingBy.',
      bullets: [
        'Use Collectors.summingLong downstream to avoid storing intermediate lists.',
        'Guard against null map keys before collecting—Collectors.toMap rejects null values.',
        'Keep predicate helpers named clearly so domain rules remain testable.',
      ],
      code: {
        title: 'LedgerSummary.java',
        language: 'java',
        code: `Map<String, Long> totalsByStatus = orders.stream()
    .collect(Collectors.groupingBy(
        Order::status,
        Collectors.summingLong(Order::amountCents)
    ));`,
      },
    },
    {
      key: 'pro',
      label: 'Pro',
      headline: 'When NOT to Use parallelStream()',
      summary:
        'Senior engineers know Streams are great for clarity, not always for raw latency or I/O-bound workloads.',
      bullets: [
        'parallelStream() shares the global ForkJoinPool.commonPool()—blocking I/O can starve other requests in the JVM.',
        'In hot loops allocating millions of objects, a primitive for-loop often reduces GC pressure.',
        'Always benchmark with JMH before reaching for parallel streams.',
      ],
      callout: {
        tone: 'warning',
        title: 'Production Pitfall',
        body: 'Calling JDBC, Redis, or HTTP inside parallelStream() can silently stall your entire microservice thread pool.',
      },
    },
    {
      key: 'check',
      label: 'Check',
      headline: 'Code Review & Interview Checklist',
      summary: 'Confirm these five points before shipping Stream-heavy code to production.',
      bullets: [
        'Can you explain lazy evaluation vs. eager terminal operations?',
        'Did you use mapToInt/mapToLong/mapToDouble to avoid autoboxing?',
        'Are all lambdas pure and free of shared mutable state?',
        'Did you avoid parallelStream() for blocking I/O calls?',
        'Is a simple for-loop actually clearer for this specific method?',
      ],
    },
  ],
};
