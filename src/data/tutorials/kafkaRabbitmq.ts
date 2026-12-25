import type { TutorialModuleData } from '../types';

export const kafkaRabbitmqModule: TutorialModuleData = {
  id: 'uow-3-3-messaging',
  uowId: 'UoW-3.3',
  phase: 'Phase 3 · Backend, APIs & Messaging',
  title: 'Apache Kafka, RabbitMQ, AWS SQS & Azure Service Bus',
  subtitle:
    'Event-driven architecture from Zero to Pro: topics vs. queues, partitions, DLQs, replayability, and idempotent consumers.',
  difficulty: 'Zero → Pro',
  tags: ['Kafka', 'RabbitMQ', 'AWS SQS', 'Azure Service Bus', 'Event-Driven', 'DLQ'],
  stages: [
    {
      key: 'zero',
      label: 'Zero',
      headline: 'Smart Broker vs. Immutable Event Log',
      summary:
        'Async messaging decouples producers from slow or flaky consumers—but Kafka and RabbitMQ solve slightly different problems.',
      bullets: [
        'RabbitMQ (Queue Broker): Pushes messages through exchanges/routing keys and deletes them once acknowledged (ACK).',
        'Apache Kafka (Distributed Log): Appends immutable events to partitioned topics; consumers pull at their own pace and can replay history.',
        'AWS SQS/FIFO & Azure Service Bus: Fully managed cloud queues with zero broker patching and built-in DLQs.',
      ],
      callout: {
        tone: 'tip',
        title: 'Quick Decision Rule',
        body: 'Pick RabbitMQ/SQS for background task routing & RPC jobs. Pick Kafka for high-throughput event streaming, multi-consumer fan-out, and replay.',
      },
    },
    {
      key: 'core',
      label: 'Core',
      headline: 'Partitions, Ordering & Consumer Groups in Kafka',
      summary:
        'Kafka scales horizontally by splitting a topic into partitions. Ordering is guaranteed only INSIDE a single partition—never globally across the whole topic.',
      bullets: [
        'Always pick a meaningful partition key (e.g., orderId or accountId) so events for the same entity stay ordered.',
        'Max active consumers inside one consumer group equals the partition count—extra consumers sit idle.',
        'Commit offsets only AFTER successfully persisting or processing the message to achieve at-least-once delivery.',
      ],
      code: {
        title: 'OrderEventConsumer.java (Spring Kafka)',
        language: 'java',
        code: `@KafkaListener(topics = "orders.v1", groupId = "billing-service")
public void onOrderEvent(OrderEvent event, Acknowledgment ack) {
    // Idempotency check prevents double-charging on retries
    if (processedRepo.existsByEventId(event.eventId())) {
        ack.acknowledge();
        return;
    }
    billingService.process(event);
    processedRepo.save(ProcessedEvent.of(event.eventId()));
    ack.acknowledge();
}`,
      },
    },
    {
      key: 'applied',
      label: 'Applied',
      headline: 'The Transactional Outbox Pattern (No Lost Events)',
      summary:
        'Writing to SQL and calling kafkaTemplate.send() directly creates a dual-write bug: if the pod crashes between them, your DB and Kafka disagree.',
      bullets: [
        'Save the domain entity AND an outbox_events row inside ONE SQL transaction.',
        'A lightweight relay job (or Debezium CDC) publishes unpublished outbox rows to Kafka/RabbitMQ.',
        'Combine with idempotent consumers to achieve rock-solid end-to-end reliability.',
      ],
      code: {
        title: 'OrderService.java (Transactional Outbox)',
        language: 'java',
        code: `@Transactional
public OrderEntity createOrder(CreateOrderCmd cmd) {
    OrderEntity saved = orderRepo.save(OrderEntity.from(cmd));
    outboxRepo.save(OutboxEvent.created("orders.v1", saved.getId(), saved.toPayload()));
    return saved; // Relay publishes safely after COMMIT
}`,
      },
    },
    {
      key: 'pro',
      label: 'Pro',
      headline: 'Poison Messages, Retries & Dead-Letter Queues (DLQ)',
      summary:
        'One malformed JSON payload should never block a partition or spin a consumer in an infinite retry loop.',
      bullets: [
        'Separate transient errors (DB timeout → retry with exponential backoff) from permanent errors (bad schema → send straight to DLQ).',
        'Alert on consumer lag (Kafka) and DLQ depth (RabbitMQ/SQS) before customers notice stale dashboards.',
        'Version event schemas cleanly (Avro/Protobuf/JSON Schema) so old consumers keep working during rolling deploys.',
      ],
      callout: {
        tone: 'warning',
        title: 'Duplicate Deliveries Are Guaranteed',
        body: 'In real distributed systems, "exactly-once" over networks is a myth unless both sides participate. Always build idempotent consumers.',
      },
    },
    {
      key: 'check',
      label: 'Check',
      headline: 'Event-Driven Messaging Checklist',
      summary: 'Verify these five design decisions before shipping any producer or consumer.',
      bullets: [
        'Are consumers idempotent against duplicate event delivery?',
        'Did you choose a partition key that preserves per-entity ordering without hot-partition skew?',
        'Are dual writes eliminated via the Transactional Outbox or CDC?',
        'Is there a Dead-Letter Queue (DLQ) with alerting and a replay runbook?',
        'Do you monitor consumer lag, retry rate, and processing p95 latency?',
      ],
    },
  ],
};
