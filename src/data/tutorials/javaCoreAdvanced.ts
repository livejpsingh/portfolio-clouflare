import type { TutorialModuleData } from '../types';

export const javaCoreAdvancedModule: TutorialModuleData = {
  id: 'uow-1-1-java',
  uowId: 'UoW-1.1',
  phase: 'Phase 1 · Programming & CS',
  title: 'Core & Advanced Java (Java 7 → 8 → 11 → 17+)',
  subtitle:
    'From OOP, Collections, and Exceptions to JVM internals, Garbage Collection, Streams, and production-safe Concurrency.',
  difficulty: 'Zero → Pro',
  tags: ['Java 7/8/11/17+', 'JVM', 'Collections', 'Streams', 'Concurrency', 'GC'],
  stages: [
    {
      key: 'zero',
      label: 'Zero',
      headline: 'How Java Actually Evolves from Code to Running Service',
      summary:
        'Java wins in enterprise backends because you write strongly typed, readable code once, compile to bytecode, and let the JVM optimize hot paths at runtime with battle-tested garbage collection and threading.',
      bullets: [
        'Java 7: try-with-resources, diamond operator (<>), fork/join basics.',
        'Java 8: Lambdas, Streams API, Optional, java.time (replacing mutable Date/Calendar).',
        'Java 11 (LTS): var (local type inference), standard HttpClient, String helpers.',
        'Java 17+ (LTS): Records, Sealed classes, Pattern Matching for switch, Text Blocks.',
      ],
      callout: {
        tone: 'tip',
        title: 'Why Every Java Engineer Should Learn the JVM',
        body: 'Syntax helps you pass a coding screen. Knowing Heap vs. Stack vs. Metaspace and how GC works helps you debug OutOfMemoryError and latency spikes in production.',
      },
    },
    {
      key: 'core',
      label: 'Core',
      headline: 'OOP, Collections Internals & Exceptions Contract',
      summary:
        'Mastering Java fundamentals means understanding what happens under the hood of HashMap, ArrayList, equals/hashCode, and exception hierarchy.',
      bullets: [
        'If two objects are equal (a.equals(b) == true), their hashCode() MUST match—breaking this loses keys in HashMap/HashSet.',
        'Java 8+ converts crowded HashMap buckets (8+ collisions when capacity >= 64) into balanced Red-Black trees for O(log n) lookup.',
        'Use checked exceptions only for recoverable caller actions; prefer unchecked domain exceptions with clear error codes in REST services.',
      ],
      code: {
        title: 'PaymentKey.java (Immutable Record + Safe Map Key)',
        language: 'java',
        code: `public sealed interface PaymentResult permits PaymentResult.Approved, PaymentResult.Declined {
    record Approved(String authCode, long amountCents) implements PaymentResult {}
    record Declined(String reasonCode, boolean retryable) implements PaymentResult {}
}

public static String toAuditMessage(PaymentResult result) {
    return switch (result) {
        case PaymentResult.Approved a -> "APPROVED:" + a.authCode();
        case PaymentResult.Declined d -> "DECLINED:" + d.reasonCode() + " (retry=" + d.retryable() + ")";
    };
}`,
      },
    },
    {
      key: 'applied',
      label: 'Applied',
      headline: 'Async Fan-Out with ExecutorService & CompletableFuture',
      summary:
        'In real microservices, fetching user profile, risk score, and balance sequentially adds up latencies. Use bounded thread pools with CompletableFuture and explicit timeouts.',
      bullets: [
        'Never use the default commonPool for blocking HTTP/JDBC calls—inject a dedicated bounded ExecutorService.',
        'Always attach orTimeout() / completeOnTimeout() so one slow dependency never hangs your servlet thread.',
        'Use volatile for cross-thread visibility flags and AtomicLong / LongAdder for lock-free counters.',
      ],
      code: {
        title: 'DashboardAggregator.java',
        language: 'java',
        code: `ExecutorService ioPool = Executors.newFixedThreadPool(16);

CompletableFuture<AccountSummary> accountFuture = CompletableFuture
    .supplyAsync(() -> accountClient.fetch(customerId), ioPool)
    .orTimeout(300, TimeUnit.MILLISECONDS);

CompletableFuture<RiskScore> riskFuture = CompletableFuture
    .supplyAsync(() -> riskClient.score(customerId), ioPool)
    .completeOnTimeout(RiskScore.unknown(), 250, TimeUnit.MILLISECONDS);

DashboardView view = accountFuture
    .thenCombine(riskFuture, DashboardView::new)
    .join();`,
      },
    },
    {
      key: 'pro',
      label: 'Pro',
      headline: 'JVM Tuning, Memory Leaks & Concurrency Pitfalls',
      summary:
        'Most JVM production incidents come from unbounded caches, subtle thread-pool starvation, or misconfigured container memory limits.',
      bullets: [
        'In Docker/Kubernetes, use -XX:MaxRAMPercentage=75.0 instead of hardcoding -Xmx so the JVM respects cgroup limits.',
        'Take heap dumps only with exit flags (-XX:+HeapDumpOnOutOfMemoryError) and inspect retained sets in Eclipse MAT.',
        'Avoid ThreadLocal leaks in pooled threads—always call remove() in a finally block.',
        'Prevent deadlocks by acquiring multiple locks in a consistent global order or using tryLock(timeout).',
      ],
      code: {
        title: 'Production Container JVM Flags (Java 17+)',
        language: 'bash',
        code: `java \\
  -XX:+UseG1GC \\
  -XX:MaxGCPauseMillis=200 \\
  -XX:MaxRAMPercentage=75.0 \\
  -XX:+HeapDumpOnOutOfMemoryError \\
  -XX:HeapDumpPath=/var/log/heapdump.hprof \\
  -jar app.jar`,
      },
      callout: {
        tone: 'warning',
        title: 'Classic Memory Leak Trap',
        body: 'Storing request objects in a static Map or forgetting to clear a ThreadLocal keeps GC roots alive forever—turning healthy services into slow death spirals.',
      },
    },
    {
      key: 'check',
      label: 'Check',
      headline: 'Java Developer → Senior/Architect Review Checklist',
      summary: 'Verify these core concepts before any Java production release or system interview.',
      bullets: [
        'Can you trace a request from .java → bytecode → ClassLoader → Heap/Stack → JIT C2?',
        'Did you override both equals() and hashCode() (or use Java record) for Map/Set keys?',
        'Are blocking calls isolated on a bounded ExecutorService with explicit timeouts?',
        'Are resources (streams, JDBC connections, sockets) wrapped in try-with-resources?',
        'Are JVM heap/GC settings container-aware (-XX:MaxRAMPercentage) with OOM diagnostics?',
      ],
    },
  ],
};
