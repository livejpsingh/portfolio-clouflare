export function RagPipelineDiagram() {
  return (
    <div className="diagram-card" role="img" aria-label="RAG Indexing and Query Pipeline Diagram">
      <div className="diagram-header">
        <span className="diagram-title">Production RAG Pipeline (Indexing + Grounded Query)</span>
        <span className="chip">pgvector · Pinecone · Weaviate</span>
      </div>
      <div className="diagram-scroll">
        <svg viewBox="0 0 880 210" className="diagram-svg" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <marker id="rag-arrow" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
              <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--accent-primary)" />
            </marker>
          </defs>

          {/* Indexing lane */}
          <rect x="16" y="16" width="848" height="78" rx="10" fill="var(--bg-canvas)" stroke="var(--accent-secondary)" />
          <text x="34" y="38" fill="var(--accent-secondary)" fontSize="11.5" fontWeight="700">1. Offline Ingestion &amp; Indexing Pipeline</text>

          <rect x="34" y="48" width="160" height="34" rx="6" fill="var(--bg-surface-elevated)" stroke="var(--border-subtle)" />
          <text x="114" y="69" textAnchor="middle" fill="var(--text-primary)" fontSize="11" fontWeight="600">Docs / PDFs / Confluence</text>
          <line x1="194" y1="65" x2="232" y2="65" stroke="var(--accent-primary)" strokeWidth="2" markerEnd="url(#rag-arrow)" />

          <rect x="238" y="48" width="174" height="34" rx="6" fill="var(--bg-surface-elevated)" stroke="var(--border-subtle)" />
          <text x="325" y="69" textAnchor="middle" fill="var(--text-primary)" fontSize="11" fontWeight="600">Chunk + PII Redact + ACL</text>
          <line x1="412" y1="65" x2="450" y2="65" stroke="var(--accent-primary)" strokeWidth="2" markerEnd="url(#rag-arrow)" />

          <rect x="456" y="48" width="160" height="34" rx="6" fill="var(--bg-surface-elevated)" stroke="var(--border-subtle)" />
          <text x="536" y="69" textAnchor="middle" fill="var(--text-primary)" fontSize="11" fontWeight="600">Embedding Model</text>
          <line x1="616" y1="65" x2="654" y2="65" stroke="var(--accent-primary)" strokeWidth="2" markerEnd="url(#rag-arrow)" />

          <rect x="660" y="48" width="186" height="34" rx="6" fill="var(--bg-active)" stroke="var(--accent-primary)" />
          <text x="753" y="69" textAnchor="middle" fill="var(--text-primary)" fontSize="11" fontWeight="700">Vector + BM25 Index</text>

          {/* Query lane */}
          <rect x="16" y="112" width="848" height="82" rx="10" fill="var(--bg-canvas)" stroke="var(--accent-primary)" />
          <text x="34" y="134" fill="var(--accent-primary)" fontSize="11.5" fontWeight="700">2. Online Grounded Query Path (Low Latency)</text>

          <rect x="34" y="146" width="132" height="34" rx="6" fill="var(--bg-surface-elevated)" stroke="var(--border-subtle)" />
          <text x="100" y="167" textAnchor="middle" fill="var(--text-primary)" fontSize="11" fontWeight="600">User Question</text>
          <line x1="166" y1="163" x2="202" y2="163" stroke="var(--accent-primary)" strokeWidth="2" markerEnd="url(#rag-arrow)" />

          <rect x="208" y="146" width="168" height="34" rx="6" fill="var(--bg-surface-elevated)" stroke="var(--border-subtle)" />
          <text x="292" y="167" textAnchor="middle" fill="var(--text-primary)" fontSize="11" fontWeight="600">ACL Hybrid Search</text>
          <line x1="376" y1="163" x2="412" y2="163" stroke="var(--accent-primary)" strokeWidth="2" markerEnd="url(#rag-arrow)" />

          <rect x="418" y="146" width="124" height="34" rx="6" fill="var(--bg-surface-elevated)" stroke="var(--border-subtle)" />
          <text x="480" y="167" textAnchor="middle" fill="var(--text-primary)" fontSize="11" fontWeight="600">Rerank Top 5</text>
          <line x1="542" y1="163" x2="578" y2="163" stroke="var(--accent-primary)" strokeWidth="2" markerEnd="url(#rag-arrow)" />

          <rect x="584" y="146" width="118" height="34" rx="6" fill="var(--bg-surface-elevated)" stroke="var(--accent-secondary)" />
          <text x="643" y="167" textAnchor="middle" fill="var(--text-primary)" fontSize="11" fontWeight="600">LLM + MCP</text>
          <line x1="702" y1="163" x2="734" y2="163" stroke="var(--accent-primary)" strokeWidth="2" markerEnd="url(#rag-arrow)" />

          <rect x="740" y="146" width="106" height="34" rx="6" fill="var(--bg-surface-elevated)" stroke="var(--accent-success)" />
          <text x="793" y="167" textAnchor="middle" fill="var(--text-primary)" fontSize="11" fontWeight="600">Cited Answer</text>
        </svg>
      </div>
      <div className="diagram-legend">
        <span><strong>Observability:</strong> Trace retrieval recall, token cost, and latency in Langfuse / OpenTelemetry.</span>
        <span><strong>Safety:</strong> Apply tenant/ACL filters inside retrieval before calling the LLM.</span>
      </div>
    </div>
  );
}
