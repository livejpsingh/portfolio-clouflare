export function L1L2CacheDiagram() {
  return (
    <div className="diagram-card" role="img" aria-label="L1 Caffeine and L2 Redis caching flow diagram">
      <div className="diagram-header">
        <span className="diagram-title">L1 (Caffeine) + L2 (Redis) Caching Read Flow</span>
        <span className="chip">Cache-Aside + Invalidation</span>
      </div>
      <div className="diagram-scroll">
        <svg viewBox="0 0 880 215" className="diagram-svg" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <marker
              id="cache-arrow"
              viewBox="0 0 10 10"
              refX="8"
              refY="5"
              markerWidth="6"
              markerHeight="6"
              orient="auto-start-reverse"
            >
              <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--accent-primary)" />
            </marker>
            <marker
              id="cache-arrow-purple"
              viewBox="0 0 10 10"
              refX="8"
              refY="5"
              markerWidth="6"
              markerHeight="6"
              orient="auto-start-reverse"
            >
              <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--accent-secondary)" />
            </marker>
          </defs>

          {/* Client */}
          <rect x="20" y="54" width="130" height="72" rx="10" fill="var(--bg-surface-elevated)" stroke="var(--border-strong)" />
          <text x="85" y="86" textAnchor="middle" fill="var(--text-primary)" fontSize="13" fontWeight="700">Client / API</text>
          <text x="85" y="106" textAnchor="middle" fill="var(--text-muted)" fontSize="11">GET /products/42</text>

          <line x1="150" y1="90" x2="200" y2="90" stroke="var(--accent-primary)" strokeWidth="2" markerEnd="url(#cache-arrow)" />

          {/* App Pod + L1 */}
          <rect x="206" y="34" width="196" height="112" rx="10" fill="var(--bg-canvas)" stroke="var(--accent-success)" />
          <text x="304" y="56" textAnchor="middle" fill="var(--accent-success)" fontSize="11.5" fontWeight="700">App Pod (L1 · In-Process)</text>
          <rect x="224" y="68" width="160" height="60" rx="7" fill="var(--bg-surface-elevated)" stroke="var(--border-subtle)" />
          <text x="304" y="93" textAnchor="middle" fill="var(--text-primary)" fontSize="12.5" fontWeight="700">Caffeine Cache</text>
          <text x="304" y="112" textAnchor="middle" fill="var(--text-muted)" fontSize="10.5">~0.05 ms · maxSize bounded</text>

          <line x1="402" y1="90" x2="458" y2="90" stroke="var(--accent-primary)" strokeWidth="2" markerEnd="url(#cache-arrow)" />
          <text x="430" y="80" textAnchor="middle" fill="var(--text-muted)" fontSize="10" fontWeight="600">L1 miss</text>

          {/* Redis L2 */}
          <rect x="464" y="34" width="184" height="112" rx="10" fill="var(--bg-canvas)" stroke="var(--accent-primary)" />
          <text x="556" y="56" textAnchor="middle" fill="var(--accent-primary)" fontSize="11.5" fontWeight="700">Shared Cluster (L2)</text>
          <rect x="482" y="68" width="148" height="60" rx="7" fill="var(--bg-surface-elevated)" stroke="var(--border-subtle)" />
          <text x="556" y="93" textAnchor="middle" fill="var(--text-primary)" fontSize="12.5" fontWeight="700">Redis (Lettuce)</text>
          <text x="556" y="112" textAnchor="middle" fill="var(--text-muted)" fontSize="10.5">~1–2 ms · TTL + jitter</text>

          <line x1="648" y1="90" x2="704" y2="90" stroke="var(--accent-primary)" strokeWidth="2" markerEnd="url(#cache-arrow)" />
          <text x="676" y="80" textAnchor="middle" fill="var(--text-muted)" fontSize="10" fontWeight="600">L2 miss</text>

          {/* Primary DB */}
          <rect x="710" y="54" width="150" height="72" rx="10" fill="var(--bg-surface-elevated)" stroke="var(--accent-secondary)" />
          <text x="785" y="86" textAnchor="middle" fill="var(--text-primary)" fontSize="13" fontWeight="700">Primary SQL DB</text>
          <text x="785" y="106" textAnchor="middle" fill="var(--text-muted)" fontSize="10.5">~15–80 ms · Source of Truth</text>

          {/* Pub/Sub invalidation arrow */}
          <path
            d="M 556 146 C 556 188, 304 188, 304 150"
            fill="none"
            stroke="var(--accent-secondary)"
            strokeWidth="2"
            strokeDasharray="6 4"
            markerEnd="url(#cache-arrow-purple)"
          />
          <text x="430" y="196" textAnchor="middle" fill="var(--accent-secondary)" fontSize="10.5" fontWeight="600">
            Redis Pub/Sub invalidates stale L1 entries across all pods on write
          </text>
        </svg>
      </div>
      <div className="diagram-legend">
        <span><strong>Latency ladder:</strong> Caffeine (~0.05 ms) → Redis (~1–2 ms) → SQL DB (~15–80 ms).</span>
        <span><strong>Safety:</strong> Bound L1 size, add TTL jitter, keep DB fallback resilient.</span>
      </div>
    </div>
  );
}
