export function JvmLifecycleDiagram() {
  return (
    <div className="diagram-card" role="img" aria-label="JVM Architecture and Lifecycle Diagram">
      <div className="diagram-header">
        <span className="diagram-title">JVM Architecture &amp; Execution Lifecycle</span>
        <span className="chip">Java 17+ Mental Model</span>
      </div>
      <div className="diagram-scroll">
        <svg viewBox="0 0 880 280" className="diagram-svg" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <marker
              id="jvm-arrow"
              viewBox="0 0 10 10"
              refX="8"
              refY="5"
              markerWidth="6"
              markerHeight="6"
              orient="auto-start-reverse"
            >
              <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--accent-primary)" />
            </marker>
          </defs>

          {/* Compile Stage */}
          <rect x="16" y="46" width="120" height="58" rx="8" fill="var(--bg-surface-elevated)" stroke="var(--border-strong)" />
          <text x="76" y="72" textAnchor="middle" fill="var(--text-primary)" fontSize="13" fontWeight="700">Source (.java)</text>
          <text x="76" y="90" textAnchor="middle" fill="var(--text-muted)" fontSize="11">OOP, Records, Lambdas</text>

          <line x1="136" y1="75" x2="174" y2="75" stroke="var(--accent-primary)" strokeWidth="2" markerEnd="url(#jvm-arrow)" />
          <text x="155" y="65" textAnchor="middle" fill="var(--accent-primary)" fontSize="10" fontWeight="600">javac</text>

          <rect x="180" y="46" width="122" height="58" rx="8" fill="var(--bg-surface-elevated)" stroke="var(--accent-primary)" />
          <text x="241" y="72" textAnchor="middle" fill="var(--text-primary)" fontSize="13" fontWeight="700">Bytecode (.class)</text>
          <text x="241" y="90" textAnchor="middle" fill="var(--text-muted)" fontSize="11">Platform-independent</text>

          <line x1="241" y1="104" x2="241" y2="142" stroke="var(--accent-primary)" strokeWidth="2" markerEnd="url(#jvm-arrow)" />

          {/* ClassLoader */}
          <rect x="16" y="148" width="286" height="106" rx="10" fill="var(--bg-canvas)" stroke="var(--border-strong)" strokeDasharray="5 3" />
          <text x="159" y="170" textAnchor="middle" fill="var(--accent-secondary)" fontSize="12" fontWeight="700">1. ClassLoader Subsystem</text>
          <rect x="30" y="182" width="80" height="56" rx="6" fill="var(--bg-surface-elevated)" stroke="var(--border-subtle)" />
          <text x="70" y="207" textAnchor="middle" fill="var(--text-primary)" fontSize="11" fontWeight="600">Loading</text>
          <text x="70" y="223" textAnchor="middle" fill="var(--text-muted)" fontSize="9.5">Bootstrap / App</text>
          <rect x="119" y="182" width="80" height="56" rx="6" fill="var(--bg-surface-elevated)" stroke="var(--border-subtle)" />
          <text x="159" y="207" textAnchor="middle" fill="var(--text-primary)" fontSize="11" fontWeight="600">Linking</text>
          <text x="159" y="223" textAnchor="middle" fill="var(--text-muted)" fontSize="9.5">Verify · Prepare</text>
          <rect x="208" y="182" width="80" height="56" rx="6" fill="var(--bg-surface-elevated)" stroke="var(--border-subtle)" />
          <text x="248" y="207" textAnchor="middle" fill="var(--text-primary)" fontSize="11" fontWeight="600">Init</text>
          <text x="248" y="223" textAnchor="middle" fill="var(--text-muted)" fontSize="9.5">Static blocks</text>

          <line x1="302" y1="201" x2="340" y2="201" stroke="var(--accent-primary)" strokeWidth="2" markerEnd="url(#jvm-arrow)" />

          {/* Runtime Data Areas */}
          <rect x="346" y="18" width="290" height="236" rx="10" fill="var(--bg-canvas)" stroke="var(--accent-primary)" />
          <text x="491" y="40" textAnchor="middle" fill="var(--accent-primary)" fontSize="12" fontWeight="700">2. Runtime Data Areas (Memory)</text>

          {/* Heap */}
          <rect x="362" y="52" width="258" height="82" rx="7" fill="var(--bg-surface-elevated)" stroke="var(--border-strong)" />
          <text x="491" y="71" textAnchor="middle" fill="var(--text-primary)" fontSize="11.5" fontWeight="700">Heap (Shared · GC Managed)</text>
          <rect x="374" y="82" width="76" height="40" rx="5" fill="var(--bg-active)" stroke="var(--accent-primary)" />
          <text x="412" y="106" textAnchor="middle" fill="var(--text-primary)" fontSize="10.5" fontWeight="600">Eden</text>
          <rect x="458" y="82" width="72" height="40" rx="5" fill="var(--bg-surface)" stroke="var(--border-subtle)" />
          <text x="494" y="106" textAnchor="middle" fill="var(--text-secondary)" fontSize="10.5">S0 / S1</text>
          <rect x="538" y="82" width="70" height="40" rx="5" fill="var(--bg-surface)" stroke="var(--accent-secondary)" />
          <text x="573" y="106" textAnchor="middle" fill="var(--text-primary)" fontSize="10.5" fontWeight="600">Old Gen</text>

          {/* Metaspace */}
          <rect x="362" y="144" width="124" height="46" rx="6" fill="var(--bg-surface-elevated)" stroke="var(--border-subtle)" />
          <text x="424" y="165" textAnchor="middle" fill="var(--text-primary)" fontSize="11" fontWeight="600">Metaspace</text>
          <text x="424" y="180" textAnchor="middle" fill="var(--text-muted)" fontSize="9.5">Class metadata (native)</text>

          {/* Thread Stacks */}
          <rect x="496" y="144" width="124" height="46" rx="6" fill="var(--bg-surface-elevated)" stroke="var(--border-subtle)" />
          <text x="558" y="165" textAnchor="middle" fill="var(--text-primary)" fontSize="11" fontWeight="600">Thread Stacks</text>
          <text x="558" y="180" textAnchor="middle" fill="var(--text-muted)" fontSize="9.5">Frames &amp; local vars</text>

          <rect x="362" y="198" width="258" height="42" rx="6" fill="var(--bg-surface-elevated)" stroke="var(--border-subtle)" />
          <text x="491" y="217" textAnchor="middle" fill="var(--text-secondary)" fontSize="10.5" fontWeight="600">PC Register · Native Method Stack</text>
          <text x="491" y="232" textAnchor="middle" fill="var(--text-muted)" fontSize="9.5">Per-thread execution state</text>

          <line x1="636" y1="136" x2="674" y2="136" stroke="var(--accent-primary)" strokeWidth="2" markerEnd="url(#jvm-arrow)" />

          {/* Execution Engine */}
          <rect x="680" y="18" width="184" height="236" rx="10" fill="var(--bg-canvas)" stroke="var(--accent-secondary)" />
          <text x="772" y="40" textAnchor="middle" fill="var(--accent-secondary)" fontSize="12" fontWeight="700">3. Execution Engine</text>

          <rect x="696" y="56" width="152" height="52" rx="6" fill="var(--bg-surface-elevated)" stroke="var(--border-subtle)" />
          <text x="772" y="79" textAnchor="middle" fill="var(--text-primary)" fontSize="11" fontWeight="600">Interpreter</text>
          <text x="772" y="96" textAnchor="middle" fill="var(--text-muted)" fontSize="9.5">Fast startup, line-by-line</text>

          <rect x="696" y="120" width="152" height="56" rx="6" fill="var(--bg-surface-elevated)" stroke="var(--accent-primary)" />
          <text x="772" y="144" textAnchor="middle" fill="var(--text-primary)" fontSize="11" fontWeight="600">JIT Compiler (C1 / C2)</text>
          <text x="772" y="161" textAnchor="middle" fill="var(--text-muted)" fontSize="9.5">Compiles hot paths → native</text>

          <rect x="696" y="188" width="152" height="52" rx="6" fill="var(--bg-surface-elevated)" stroke="var(--accent-success)" />
          <text x="772" y="211" textAnchor="middle" fill="var(--text-primary)" fontSize="11" fontWeight="600">Garbage Collector</text>
          <text x="772" y="228" textAnchor="middle" fill="var(--text-muted)" fontSize="9.5">G1GC · ZGC · Shenandoah</text>
        </svg>
      </div>
      <div className="diagram-legend">
        <span><strong>Tip:</strong> Objects allocate fast in <em>Eden</em>; survivors promote to <em>Old Gen</em>.</span>
        <span><strong>GC Rule:</strong> Prefer G1GC for balanced latency; ZGC for sub-ms large heaps.</span>
      </div>
    </div>
  );
}
