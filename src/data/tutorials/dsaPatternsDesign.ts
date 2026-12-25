import type { TutorialModuleData } from '../types';

export const dsaPatternsDesignModule: TutorialModuleData = {
  id: 'uow-1-2-dsa',
  uowId: 'UoW-1.2',
  phase: 'Phase 1 · Programming & CS',
  title: 'DSA, Design Patterns, SOLID & System Design',
  subtitle:
    'Turning textbook algorithms, GoF patterns, and SOLID into pragmatic low-level and high-level architecture decisions.',
  difficulty: 'Zero → Pro',
  tags: ['DSA', 'SOLID', 'Design Patterns', 'LLD', 'HLD', 'System Design'],
  stages: [
    {
      key: 'zero',
      label: 'Zero',
      headline: 'Every Great Design Is a Trade-Off, Not a Trophy',
      summary:
        'Beginners ask "which pattern is best?" Senior engineers ask "which complexity cost am I trading for which business guarantee?"',
      bullets: [
        'DSA optimizes CPU and memory inside a single process (time vs. space complexity).',
        'Design Patterns & SOLID keep codebases changeable when product requirements shift.',
        'System Design scales reliability, throughput, and ownership across multiple services and teams.',
      ],
      callout: {
        tone: 'tip',
        title: 'Rule of Three',
        body: 'Do not introduce an abstract Factory or microservice on day one. Wait until you have three real variations or a proven scaling bottleneck.',
      },
    },
    {
      key: 'core',
      label: 'Core',
      headline: 'SOLID Principles in Everyday Code Reviews',
      summary:
        'SOLID keeps modules loosely coupled so you can swap a payment gateway, email sender, or storage backend without rewriting business logic.',
      bullets: [
        'S — Single Responsibility: One class should have one reason to change (separate tax rules from HTTP parsing).',
        'O — Open/Closed: Add a new PaymentStrategy instead of editing a 200-line if/else block.',
        'L — Liskov Substitution: Subtypes must honor parent contracts (no surprise UnsupportedOperationException).',
        'I — Interface Segregation: Prefer small focused interfaces over one giant "God" interface.',
        'D — Dependency Inversion: Depend on abstractions (OrderRepository) so unit tests stay fast and isolated.',
      ],
      code: {
        title: 'DiscountStrategy.java (Open/Closed + Strategy Pattern)',
        language: 'java',
        code: `public interface DiscountStrategy {
    long apply(long subtotalCents);
}

public record PercentageDiscount(int percent) implements DiscountStrategy {
    public long apply(long subtotalCents) {
        return subtotalCents - (subtotalCents * percent / 100);
    }
}

public long checkoutTotal(long subtotal, DiscountStrategy strategy) {
    return Math.max(0, strategy.apply(subtotal));
}`,
      },
    },
    {
      key: 'applied',
      label: 'Applied',
      headline: 'From Low-Level Design (LLD) to High-Level Design (HLD)',
      summary:
        'A reliable workflow for interviews and real design specs: clarify requirements → model domain & APIs → identify bottlenecks → apply targeted patterns.',
      bullets: [
        'LLD: Class boundaries, interfaces, state transitions, idempotency keys, and database schema.',
        'HLD: Traffic estimates (RPS), read/write ratio, caching layer, async queues, failover, and observability.',
        'Always write down non-goals explicitly so scope does not explode mid-sprint.',
      ],
      code: {
        title: 'HLD Back-of-the-Envelope Check',
        language: 'text',
        code: `Goal: Order Tracking API
- Peak traffic: 2,000 req/sec (90% reads, 10% writes)
- Latency target: p95 < 150ms reads, p95 < 400ms writes
- Read path: CDN/API Gateway -> Redis L2 (TTL 30s) -> Read Replica
- Write path: API -> Primary DB -> Outbox Event -> Kafka -> Notifier`,
      },
    },
    {
      key: 'pro',
      label: 'Pro',
      headline: 'Avoiding Over-Engineering & Accidental Complexity',
      summary:
        'The hardest lesson from Zero to Pro is knowing which patterns to skip.',
      bullets: [
        'Modular monolith first: keep clean package boundaries before paying the distributed-systems tax.',
        'Watch out for "Pattern Soup"—nested AbstractFactoryBuilderProvider classes hurt onboarding more than they help.',
        'Design for failure paths first: timeouts, retries with jitter, dead-letter queues, and graceful degradation.',
      ],
      callout: {
        tone: 'warning',
        title: 'Interview & Real-World Trap',
        body: 'Adding Kafka, Redis, and 12 microservices for a 50 req/sec internal admin tool increases ops cost and bug surface with zero user benefit.',
      },
    },
    {
      key: 'check',
      label: 'Check',
      headline: 'Design Review Checklist',
      summary: 'Run through these five checks before approving any LLD/HLD document.',
      bullets: [
        'Is the chosen data structure optimal for the dominant read/write operation?',
        'Are external dependencies hidden behind interfaces for easy testing and replacement?',
        'Did you explicitly state one consistency/latency trade-off (e.g., eventual vs. strong)?',
        'How does the system behave when one downstream service is slow or down?',
        'Could a new engineer understand the flow in 10 minutes from your diagram?',
      ],
    },
  ],
};
