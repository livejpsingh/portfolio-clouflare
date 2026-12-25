export function MessagingMatrix() {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '1.15rem', marginTop: '1.15rem' }}>
      <div className="diagram-card" role="img" aria-label="Kafka Log vs RabbitMQ Broker diagram">
        <div className="diagram-header">
          <span className="diagram-title">Architecture Contrast: Kafka Log vs. RabbitMQ Broker</span>
          <span className="chip">Pull Stream vs. Push Queue</span>
        </div>
        <div className="diagram-scroll">
          <svg viewBox="0 0 880 200" className="diagram-svg" xmlns="http://www.w3.org/2000/svg">
            <defs>
              <marker id="msg-arrow" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
                <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--accent-primary)" />
              </marker>
            </defs>

            {/* Kafka lane */}
            <rect x="16" y="16" width="848" height="76" rx="10" fill="var(--bg-canvas)" stroke="var(--accent-primary)" />
            <text x="34" y="38" fill="var(--accent-primary)" fontSize="11.5" fontWeight="700">Apache Kafka · Append-Only Partitioned Log (Replayable)</text>
            <rect x="34" y="48" width="120" height="32" rx="6" fill="var(--bg-surface-elevated)" stroke="var(--border-subtle)" />
            <text x="94" y="68" textAnchor="middle" fill="var(--text-primary)" fontSize="11" fontWeight="600">Producer</text>
            <line x1="154" y1="64" x2="196" y2="64" stroke="var(--accent-primary)" strokeWidth="2" markerEnd="url(#msg-arrow)" />

            <rect x="202" y="48" width="380" height="32" rx="6" fill="var(--bg-active)" stroke="var(--accent-primary)" />
            <text x="392" y="68" textAnchor="middle" fill="var(--text-primary)" fontSize="11" fontWeight="600">
              Topic Partition: [0] [1] [2] [3] [4] [5] → (retained)
            </text>

            <line x1="582" y1="64" x2="624" y2="64" stroke="var(--accent-primary)" strokeWidth="2" markerEnd="url(#msg-arrow)" />
            <rect x="630" y="48" width="214" height="32" rx="6" fill="var(--bg-surface-elevated)" stroke="var(--accent-success)" />
            <text x="737" y="68" textAnchor="middle" fill="var(--text-primary)" fontSize="11" fontWeight="600">Consumer Groups (own offset)</text>

            {/* RabbitMQ lane */}
            <rect x="16" y="108" width="848" height="76" rx="10" fill="var(--bg-canvas)" stroke="var(--accent-secondary)" />
            <text x="34" y="130" fill="var(--accent-secondary)" fontSize="11.5" fontWeight="700">RabbitMQ · Exchange Routing &amp; Smart Queue (Delete on ACK)</text>
            <rect x="34" y="140" width="120" height="32" rx="6" fill="var(--bg-surface-elevated)" stroke="var(--border-subtle)" />
            <text x="94" y="160" textAnchor="middle" fill="var(--text-primary)" fontSize="11" fontWeight="600">Producer</text>
            <line x1="154" y1="156" x2="196" y2="156" stroke="var(--accent-primary)" strokeWidth="2" markerEnd="url(#msg-arrow)" />

            <rect x="202" y="140" width="150" height="32" rx="6" fill="var(--bg-surface-elevated)" stroke="var(--accent-secondary)" />
            <text x="277" y="160" textAnchor="middle" fill="var(--text-primary)" fontSize="11" fontWeight="600">Exchange (Key)</text>
            <line x1="352" y1="156" x2="394" y2="156" stroke="var(--accent-primary)" strokeWidth="2" markerEnd="url(#msg-arrow)" />

            <rect x="400" y="140" width="182" height="32" rx="6" fill="var(--bg-surface-elevated)" stroke="var(--border-strong)" />
            <text x="491" y="160" textAnchor="middle" fill="var(--text-primary)" fontSize="11" fontWeight="600">Queue + DLQ</text>
            <line x1="582" y1="156" x2="624" y2="156" stroke="var(--accent-primary)" strokeWidth="2" markerEnd="url(#msg-arrow)" />

            <rect x="630" y="140" width="214" height="32" rx="6" fill="var(--bg-surface-elevated)" stroke="var(--accent-success)" />
            <text x="737" y="160" textAnchor="middle" fill="var(--text-primary)" fontSize="11" fontWeight="600">Worker Pool (ACK removes)</text>
          </svg>
        </div>
      </div>

      <div className="interactive-panel" style={{ marginTop: 0 }}>
        <div className="panel-header">
          <div>
            <h4>Broker &amp; Queue Decision Matrix</h4>
            <p>Pick the right messaging system by throughput, ordering, and ops cost</p>
          </div>
        </div>
        <div className="table-scroll">
          <table className="data-table">
            <thead>
              <tr>
                <th>Platform</th>
                <th>Model</th>
                <th>Replay History</th>
                <th>Throughput</th>
                <th>Best Fit</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td><strong>Apache Kafka</strong></td>
                <td>Partitioned Pull Log</td>
                <td>Yes (days/forever)</td>
                <td>Very High (millions/s)</td>
                <td>Event sourcing, telemetry, CDC, multi-service fan-out</td>
              </tr>
              <tr>
                <td><strong>RabbitMQ</strong></td>
                <td>Exchange / Push Queue</td>
                <td>No (deleted on ACK)</td>
                <td>Moderate–High</td>
                <td>Complex routing rules, priority/delayed jobs, RPC tasks</td>
              </tr>
              <tr>
                <td><strong>AWS SQS / FIFO</strong></td>
                <td>Managed Cloud Queue</td>
                <td>DLQ redrive only</td>
                <td>Elastic / Serverless</td>
                <td>AWS Lambda/ECS workers with zero broker ops</td>
              </tr>
              <tr>
                <td><strong>Azure Service Bus</strong></td>
                <td>Managed Broker / Topics</td>
                <td>Dead-letter subqueue</td>
                <td>Enterprise Moderate</td>
                <td>Azure Functions, sessions, banking/ERP workflows</td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
