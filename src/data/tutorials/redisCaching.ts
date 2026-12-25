import type { TutorialModuleData } from '../types';

export const redisCachingModule: TutorialModuleData = {
  id: 'uow-2-4-redis',
  uowId: 'UoW-2.4',
  phase: 'Phase 2 · Data & Storage',
  title: 'Redis (Lettuce), Caffeine & L1/L2 Distributed Caching',
  subtitle:
    'Sub-millisecond hot reads, cache-aside vs. write-through, TTL/eviction, distributed locks, rate limiting, and stampede protection.',
  difficulty: 'Zero → Pro',
  tags: ['Redis', 'Lettuce', 'Caffeine', 'Caching', 'Rate Limiting', 'Distributed Locks'],
  stages: [
    {
      key: 'zero',
      label: 'Zero',
      headline: 'Why Memory Layers Beat Repeated Database Joins',
      summary:
        'A relational database is built for durable truth. A cache (Caffeine in-process L1 + Redis shared L2) protects that database from paying the same expensive read cost thousands of times per second.',
      bullets: [
        'L1 Cache (Caffeine): Inside your JVM heap—nanoseconds to microseconds, zero network hop, per-pod only.',
        'L2 Cache (Redis): Shared across all pods—~1–2 ms network hop, consistent view for sessions, tokens, and hot catalogs.',
        'Always design every cache so your app degrades cleanly if Redis restarts or a key misses.',
      ],
      callout: {
        tone: 'tip',
        title: 'Best First Caching Strategy',
        body: 'Start with Cache-Aside + sensible TTL + key namespacing (e.g., product:v2:1042) before introducing complex write-behind queues.',
      },
    },
    {
      key: 'core',
      label: 'Core',
      headline: 'Redis Patterns Beyond Simple Key-Value Caching',
      summary:
        'Redis (accessed in Spring via Lettuce) is an in-memory data-structure server supporting strings, hashes, sorted sets, streams, and pub/sub.',
      bullets: [
        'Cache-Aside: Read L1/L2 → on miss, load DB → write to cache with TTL + small random jitter.',
        'Rate Limiting: Atomic INCR + EXPIRE (or sliding window with Sorted Sets ZSET) at the API gateway/service.',
        'Pub/Sub Invalidation: Broadcast evict events so other pods drop stale L1 Caffeine entries immediately.',
      ],
      code: {
        title: 'RedisCacheService.java (Spring Data Redis + Lettuce)',
        language: 'java',
        code: `public ProductView getProduct(String sku) {
    String key = "product:v1:" + sku;
    ProductView cached = redisTemplate.opsForValue().get(key);
    if (cached != null) return cached;

    ProductView fresh = productRepo.findViewBySku(sku)
        .orElseThrow(() -> new NotFoundException(sku));

    // Add random jitter (0-30s) to prevent thundering-herd expiry
    long ttlSeconds = 300 + ThreadLocalRandom.current().nextInt(30);
    redisTemplate.opsForValue().set(key, fresh, Duration.ofSeconds(ttlSeconds));
    return fresh;
}`,
      },
    },
    {
      key: 'applied',
      label: 'Applied',
      headline: 'Idempotency Keys & Short-Lived Distributed Locks',
      summary:
        'Use SET key token NX EX ttl for atomic "create only if absent" guards—never separate GET then SET.',
      bullets: [
        'Always attach a TTL to every lock so a crashed pod cannot deadlock the cluster forever.',
        'Store a unique token per lock holder and delete it via a Lua script only if the token still matches.',
        'For strict financial uniqueness (payments), back Redis checks with a UNIQUE constraint in SQL.',
      ],
      code: {
        title: 'IdempotencyGuard.java',
        language: 'java',
        code: `Boolean acquired = redisTemplate.opsForValue()
    .setIfAbsent("idem:" + idempotencyKey, "IN_PROGRESS", Duration.ofMinutes(10));

if (Boolean.FALSE.equals(acquired)) {
    throw new DuplicateRequestException("Request already processed or in flight");
}`,
      },
    },
    {
      key: 'pro',
      label: 'Pro',
      headline: 'Cache Stampede, Avalanche & Big-Key Pitfalls',
      summary:
        'Redis runs commands on a single main thread—one careless command can stall every microservice sharing the cluster.',
      bullets: [
        'Never run KEYS * in production (blocks Redis). Use SCAN or structured prefixes.',
        'Prevent cache stampedes on viral keys using request coalescing (singleflight / Caffeine get(key, loader)) + TTL jitter.',
        'Watch eviction policy: use allkeys-lru or volatile-lru for caches, and separate persistence/queue workloads onto dedicated Redis instances.',
      ],
      callout: {
        tone: 'warning',
        title: 'Stale-Data Reality Check',
        body: 'In distributed systems, cache invalidation is eventually consistent. Never cache mutable bank balances for long TTLs without versioning or strict DB validation on write.',
      },
    },
    {
      key: 'check',
      label: 'Check',
      headline: 'Redis & Caching Review Checklist',
      summary: 'Confirm these five safeguards before shipping cached endpoints.',
      bullets: [
        'Does every cache key include a version prefix and an explicit TTL with jitter?',
        'Did you avoid blocking commands (KEYS *, huge HGETALL) in Redis?',
        'What happens if Redis is unreachable—graceful DB fallback with circuit breaker?',
        'Are L1 Caffeine caches bounded by maximumSize to prevent JVM OutOfMemoryError?',
        'Do you track hit rate, miss rate, eviction count, and p95 latency in metrics?',
      ],
    },
  ],
};
