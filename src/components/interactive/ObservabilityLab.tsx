import { useState } from 'react';
import { CodeBlock } from '../tutorial/CodeBlock';

type PillarKey = 'metrics' | 'logs' | 'traces';

interface PillarSpec {
  key: PillarKey;
  label: string;
  tools: string[];
  purpose: string;
  title: string;
  language: string;
  code: string;
}

const pillars: PillarSpec[] = [
  {
    key: 'metrics',
    label: 'Metrics (Prometheus + Grafana)',
    tools: ['Prometheus', 'Grafana', 'Datadog', 'CloudWatch'],
    purpose: 'Measure p95 checkout latency & error rate over a rolling 5-minute window for SLO dashboards and alerts.',
    title: 'checkout_slo.promql',
    language: 'promql',
    code: `# p95 latency across pods (seconds)
histogram_quantile(
  0.95,
  sum by (le) (rate(http_server_requests_seconds_bucket{uri="/api/checkout"}[5m]))
)

# 5xx error ratio
sum(rate(http_server_requests_seconds_count{status=~"5.."}[5m]))
  /
sum(rate(http_server_requests_seconds_count[5m]))`,
  },
  {
    key: 'logs',
    label: 'Logs (Splunk / ELK-Kibana)',
    tools: ['Splunk', 'ELK / Kibana', 'CloudWatch Logs Insights'],
    purpose: 'Pinpoint which error codes caused a spike and correlate straight back to the failing trace_id.',
    title: 'payment_timeouts.spl',
    language: 'spl',
    code: `index=prod service=order-service level=ERROR
| stats count as failures, perc95(duration_ms) as p95_ms by error_code, trace_id
| sort - failures
| head 20`,
  },
  {
    key: 'traces',
    label: 'Traces (OpenTelemetry)',
    tools: ['OpenTelemetry', 'AWS X-Ray', 'New Relic', 'Jaeger'],
    purpose: 'Visualize exact time spent across API Gateway, Redis, SQL, and downstream payment API in one waterfall.',
    title: 'otel-config.yaml (Java Agent / Collector)',
    language: 'yaml',
    code: `OTEL_SERVICE_NAME: order-service
OTEL_TRACES_EXPORTER: otlp
OTEL_EXPORTER_OTLP_ENDPOINT: http://otel-collector:4317
OTEL_TRACES_SAMPLER: parentbased_traceidratio
OTEL_TRACES_SAMPLER_ARG: "0.10" # 10% baseline sampling`,
  },
];

export function ObservabilityLab() {
  const [selected, setSelected] = useState<PillarKey>('metrics');
  const active = pillars.find((p) => p.key === selected) ?? pillars[0];

  return (
    <div className="interactive-panel">
      <div className="panel-header">
        <div>
          <h4>Interactive 3 Pillars of Observability Lab</h4>
          <p>Switch between Prometheus PromQL, Splunk SPL, and OpenTelemetry config</p>
        </div>
        <div className="filter-pills" role="tablist" aria-label="Observability pillar">
          {pillars.map((p) => (
            <button
              key={p.key}
              type="button"
              role="tab"
              aria-selected={selected === p.key}
              className={`filter-pill ${selected === p.key ? 'active' : ''}`}
              onClick={() => setSelected(p.key)}
            >
              {p.key.toUpperCase()}
            </button>
          ))}
        </div>
      </div>

      <div className="switcher-body" role="tabpanel">
        <div className="switcher-meta">
          <h5>{active.label}</h5>
          <div className="chip-row">
            {active.tools.map((t) => (
              <span className="chip" key={t}>
                {t}
              </span>
            ))}
          </div>
        </div>
        <p className="switcher-summary">{active.purpose}</p>
        <CodeBlock
          snippet={{
            title: active.title,
            language: active.language,
            code: active.code,
          }}
        />
      </div>
    </div>
  );
}
