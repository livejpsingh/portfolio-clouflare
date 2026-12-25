import type { TutorialModuleData } from '../types';

export const observabilityStackModule: TutorialModuleData = {
  id: 'uow-5-1-observability',
  uowId: 'UoW-5.1',
  phase: 'Phase 5 · Cloud, DevOps & Observability',
  title: 'Observability: Prometheus, Grafana, Splunk & OpenTelemetry',
  subtitle:
    'Moving from guesswork to production clarity using the 3 Pillars (Metrics, Logs, Traces), PromQL, Splunk SPL, p95/p99 latency, and SLI/SLO alerts.',
  difficulty: 'Zero → Pro',
  tags: ['OpenTelemetry', 'Prometheus', 'Grafana', 'Splunk', 'ELK', 'SLI/SLO'],
  stages: [
    {
      key: 'zero',
      label: 'Zero',
      headline: 'Monitoring Tells You Something Broke — Observability Tells You Why',
      summary:
        'In distributed microservices, one user checkout crosses an API gateway, auth, orders, Redis, Kafka, and SQL. Without correlated telemetry, debugging takes hours.',
      bullets: [
        'Metrics (Prometheus → Grafana): Cheap numeric time-series for dashboards, alerts, and p95/p99 latency.',
        'Logs (Splunk / ELK-Kibana / CloudWatch): Structured JSON event records explaining exact error context.',
        'Traces (OpenTelemetry / X-Ray / Datadog / New Relic): Follow one request across every hop with a single trace_id.',
      ],
      callout: {
        tone: 'tip',
        title: 'The Magic Connector',
        body: 'Inject trace_id and span_id into every structured log line so clicking an alert spike in Grafana jumps straight to the exact Splunk/Kibana logs.',
      },
    },
    {
      key: 'core',
      label: 'Core',
      headline: 'The Four Golden Signals & RED Method',
      summary:
        'Do not drown dashboards in 200 random JVM gauges. Track what users actually feel first.',
      bullets: [
        'Rate: Requests per second hitting each endpoint.',
        'Errors: Percentage of failed requests (HTTP 5xx or domain failures).',
        'Duration: Latency percentiles (p50 median, p95 typical slow, p99 tail pain)—never trust averages alone.',
        'Saturation: CPU, memory, HikariCP pool usage, or Kafka consumer lag.',
      ],
      code: {
        title: 'structured_log.json (Correlated with OpenTelemetry)',
        language: 'json',
        code: `{
  "ts": "2026-12-26T00:42:18.124Z",
  "level": "ERROR",
  "service": "order-service",
  "trace_id": "4bf92f3577b34da6a3ce929d0e0e4736",
  "span_id": "00f067aa0ba902b7",
  "http_status": 504,
  "duration_ms": 1204,
  "error_code": "PAYMENT_TIMEOUT"
}`,
      },
    },
    {
      key: 'applied',
      label: 'Applied',
      headline: 'Hands-On Queries: PromQL & Splunk SPL',
      summary:
        'Use the interactive 3-Pillars lab directly below to switch between real Prometheus PromQL, Splunk SPL, and OpenTelemetry tracing snippets.',
      bullets: [
        'Alert on symptoms (user-facing 5xx burn rate or p95 breach), not causes (brief CPU spike on one pod).',
        'Attach runbook links directly inside every Grafana/Alertmanager alert annotation.',
        'Track SLI (e.g., % of requests < 300ms and non-5xx) against your SLO (e.g., 99.9% over 30 days).',
      ],
    },
    {
      key: 'pro',
      label: 'Pro',
      headline: 'Cardinality Bombs, Sampling & Alert Fatigue',
      summary:
        'Observability platforms can quickly become your #2 cloud bill if teams log recklessly or label metrics poorly.',
      bullets: [
        'Never put high-cardinality values (user_id, order_id, raw URL with IDs) in Prometheus metric labels—they belong in logs/traces.',
        'Use tail-based trace sampling (keep 100% of errors and slow requests, 5–10% of fast healthy traffic) to cut cost without losing visibility.',
        'Never log passwords, JWT tokens, credit card PANs, or PII—redact at the logging filter/OTel collector.',
      ],
      callout: {
        tone: 'warning',
        title: 'Alert Fatigue Kills On-Call',
        body: 'If a Slack channel fires 50 noisy warnings per day, engineers mute it and miss the real outage. Delete or tune every unactionable alert.',
      },
    },
    {
      key: 'check',
      label: 'Check',
      headline: 'Production Observability Checklist',
      summary: 'Verify these five signals before launching any new microservice.',
      bullets: [
        'Are logs emitted as structured JSON with trace_id and zero PII/secrets?',
        'Are Prometheus labels low-cardinality (route template, method, status)?',
        'Is there a Grafana dashboard showing Rate, Errors, Duration (p95/p99), and Saturation?',
        'Are alerts tied to SLI/SLO burn rates with actionable runbook links?',
        'Can you trace one slow request end-to-end across gateway, DB, cache, and Kafka?',
      ],
    },
  ],
};
