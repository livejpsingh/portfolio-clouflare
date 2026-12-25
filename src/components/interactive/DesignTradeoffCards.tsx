import { useState } from 'react';

type CardCategory = 'All' | 'DSA' | 'Patterns' | 'System Design';

interface TradeoffCard {
  category: Exclude<CardCategory, 'All'>;
  name: string;
  useWhen: string;
  avoidWhen: string;
  tradeoff: string;
  complexity: string;
}

const tradeoffCards: TradeoffCard[] = [
  {
    category: 'DSA',
    name: 'HashMap / Hash Set',
    useWhen: 'Fast key lookups, deduplication, frequency counts, caching indexes.',
    avoidWhen: 'You need sorted iteration order or predictable worst-case memory overhead.',
    tradeoff: 'O(1) average speed in exchange for extra memory and unordered keys.',
    complexity: 'O(1) avg · O(n) space',
  },
  {
    category: 'DSA',
    name: 'PriorityQueue (Heap)',
    useWhen: 'Top-K queries, task schedulers, Dijkstra routing, rate/event windows.',
    avoidWhen: 'You frequently search arbitrary elements in the middle.',
    tradeoff: 'Fast min/max peek & pop; slow arbitrary lookup.',
    complexity: 'O(log n) push/pop',
  },
  {
    category: 'DSA',
    name: 'Sliding Window / Two Pointers',
    useWhen: 'Subarrays, rolling metrics, sorted pair search, streaming rate checks.',
    avoidWhen: 'Input constraints involve non-monotonic negative values without preprocessing.',
    tradeoff: 'Turns O(n²) brute force into single-pass O(n) with constant space.',
    complexity: 'O(n) time · O(1) space',
  },
  {
    category: 'Patterns',
    name: 'Strategy Pattern',
    useWhen: 'Multiple interchangeable algorithms (pricing, tax, auth, payment providers).',
    avoidWhen: 'There is only one fixed rule unlikely to change.',
    tradeoff: 'Clean extensibility at the cost of extra small classes/interfaces.',
    complexity: 'Open/Closed Principle',
  },
  {
    category: 'Patterns',
    name: 'Adapter & Facade',
    useWhen: 'Wrapping legacy SOAP/SDKs or simplifying complex multi-step subsystems.',
    avoidWhen: 'Wrapping simple 1-line helpers that add useless indirection.',
    tradeoff: 'Shields core domain from vendor churn; adds a thin mapping layer.',
    complexity: 'Boundary Isolation',
  },
  {
    category: 'Patterns',
    name: 'Observer / Pub-Sub',
    useWhen: 'Decoupling side effects (email, audit log, analytics) from core writes.',
    avoidWhen: 'Order and immediate synchronous confirmation are strictly required.',
    tradeoff: 'Loose coupling & extensibility vs. harder linear debugging/tracing.',
    complexity: 'Async Decoupling',
  },
  {
    category: 'System Design',
    name: 'Sync REST/gRPC vs. Async Queue',
    useWhen: 'Sync for immediate user decisions; Async for slow, retryable background work.',
    avoidWhen: 'Chaining 5+ synchronous calls across microservices (cascading latency).',
    tradeoff: 'Immediate feedback vs. fault isolation and higher throughput.',
    complexity: 'Latency vs. Resilience',
  },
  {
    category: 'System Design',
    name: 'Cache-Aside (Redis)',
    useWhen: 'Read-heavy endpoints with tolerable staleness and expensive DB joins.',
    avoidWhen: 'Write-heavy data or strict real-time balances (ledger/inventory hold).',
    tradeoff: 'Sub-10ms reads in exchange for cache invalidation complexity.',
    complexity: 'Speed vs. Freshness',
  },
  {
    category: 'System Design',
    name: 'Modular Monolith vs. Microservices',
    useWhen: 'Monolith for small teams & fast iteration; Microservices for independent scale/deploys.',
    avoidWhen: 'Splitting services prematurely before domain boundaries are clear.',
    tradeoff: 'Operational simplicity vs. independent team autonomy & scaling.',
    complexity: 'Org & Ops Trade-off',
  },
];

const categories: CardCategory[] = ['All', 'DSA', 'Patterns', 'System Design'];

export function DesignTradeoffCards() {
  const [selected, setSelected] = useState<CardCategory>('All');

  const visible =
    selected === 'All'
      ? tradeoffCards
      : tradeoffCards.filter((card) => card.category === selected);

  return (
    <div className="interactive-panel">
      <div className="panel-header">
        <div>
          <h4>Interactive Trade-Off Cheat Sheet</h4>
          <p>Filter by DSA, Design Patterns, or System Design decisions</p>
        </div>
        <div className="filter-pills" role="group" aria-label="Filter trade-off cards">
          {categories.map((cat) => (
            <button
              key={cat}
              type="button"
              className={`filter-pill ${selected === cat ? 'active' : ''}`}
              onClick={() => setSelected(cat)}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      <div className="tradeoff-grid">
        {visible.map((card) => (
          <div className="tradeoff-card" key={card.name}>
            <div className="tradeoff-card-top">
              <span className="card-phase" style={{ marginBottom: 0 }}>
                {card.category}
              </span>
              <span className="chip">{card.complexity}</span>
            </div>
            <h5>{card.name}</h5>
            <dl className="tradeoff-dl">
              <div>
                <dt>Use when</dt>
                <dd>{card.useWhen}</dd>
              </div>
              <div>
                <dt>Avoid when</dt>
                <dd>{card.avoidWhen}</dd>
              </div>
              <div>
                <dt>Trade-off</dt>
                <dd>{card.tradeoff}</dd>
              </div>
            </dl>
          </div>
        ))}
      </div>
    </div>
  );
}
