import { useState } from 'react';

type LangGroup = 'All' | 'Backend' | 'Full Stack' | 'Data & Ops' | 'Legacy';

interface LanguageRow {
  group: Exclude<LangGroup, 'All'>;
  language: string;
  frameworks: string;
  strength: string;
  bestUseCase: string;
}

const rows: LanguageRow[] = [
  {
    group: 'Backend',
    language: 'Java (7/8/11/17+)',
    frameworks: 'Spring Boot, Jakarta, Quarkus',
    strength: 'Mature JVM, GC, ecosystem, concurrency',
    bestUseCase: 'Core banking, fintech, enterprise APIs',
  },
  {
    group: 'Backend',
    language: 'Go / Golang',
    frameworks: 'Gin, Echo, Fiber',
    strength: 'Fast static binaries, low RAM, goroutines',
    bestUseCase: 'API gateways, cloud CLIs, high-concurrency edge',
  },
  {
    group: 'Backend',
    language: 'Kotlin',
    frameworks: 'Ktor, Spring Boot Kotlin',
    strength: 'Null safety, concise JVM interop, coroutines',
    bestUseCase: 'Modern JVM services & Android apps',
  },
  {
    group: 'Backend',
    language: 'C# / .NET',
    frameworks: 'ASP.NET Core, Entity Framework',
    strength: 'Strong typing, LINQ, Azure-native tooling',
    bestUseCase: 'Enterprise SaaS, Azure platforms',
  },
  {
    group: 'Backend',
    language: 'PHP',
    frameworks: 'Laravel, Symfony',
    strength: 'Rapid web CRUD, broad hosting ecosystem',
    bestUseCase: 'CMS, e-commerce, fast business portals',
  },
  {
    group: 'Full Stack',
    language: 'JavaScript ES6+ / TypeScript',
    frameworks: 'Node.js, Express, React, Next.js, Angular',
    strength: 'Single language UI + BFF, huge npm ecosystem',
    bestUseCase: 'Web apps, BFF aggregation, real-time sockets',
  },
  {
    group: 'Data & Ops',
    language: 'Python',
    frameworks: 'FastAPI, Flask, Django, PySpark',
    strength: 'Readable, unmatched AI/ML & data ecosystem',
    bestUseCase: 'Data/Lakehouse, GenAI/RAG, DevOps scripts',
  },
  {
    group: 'Data & Ops',
    language: 'SQL & PL/SQL',
    frameworks: 'PostgreSQL, Oracle, MySQL, SQL Server',
    strength: 'Set-based logic, ACID integrity, stored procs',
    bestUseCase: 'Reporting, migrations, transactional engines',
  },
  {
    group: 'Data & Ops',
    language: 'Bash / CLI',
    frameworks: 'POSIX sh, curl, jq, awk, sed',
    strength: 'Zero-install Linux & CI/CD glue',
    bestUseCase: 'Build scripts, container entrypoints, quick triage',
  },
  {
    group: 'Legacy',
    language: 'RPG / COBOL / Pascal / IBM i',
    frameworks: 'DB2 for i, batch/fixed-width feeds',
    strength: 'Decades-proven high-volume batch reliability',
    bestUseCase: 'Core banking, insurance & logistics modernization',
  },
];

const groups: LangGroup[] = ['All', 'Backend', 'Full Stack', 'Data & Ops', 'Legacy'];

export function PolyglotMatrix() {
  const [selected, setSelected] = useState<LangGroup>('All');
  const visible = selected === 'All' ? rows : rows.filter((r) => r.group === selected);

  return (
    <div className="interactive-panel">
      <div className="panel-header">
        <div>
          <h4>Polyglot Ecosystem Comparative Matrix</h4>
          <p>Filter languages and frameworks covered across Section 1</p>
        </div>
        <div className="filter-pills" role="group" aria-label="Filter languages">
          {groups.map((g) => (
            <button
              key={g}
              type="button"
              className={`filter-pill ${selected === g ? 'active' : ''}`}
              onClick={() => setSelected(g)}
            >
              {g}
            </button>
          ))}
        </div>
      </div>

      <div className="table-scroll">
        <table className="data-table">
          <thead>
            <tr>
              <th>Language / Stack</th>
              <th>Key Frameworks</th>
              <th>Core Strength</th>
              <th>Best Use Case</th>
            </tr>
          </thead>
          <tbody>
            {visible.map((row) => (
              <tr key={row.language}>
                <td>
                  <strong>{row.language}</strong>
                  <div className="table-subtag">{row.group}</div>
                </td>
                <td>{row.frameworks}</td>
                <td>{row.strength}</td>
                <td>{row.bestUseCase}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
