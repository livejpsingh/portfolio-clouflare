# Programmer Points by JP — Zero to Pro Developer Portfolio

An interactive, **Zero-to-Pro** tutorial-style developer experience portfolio built for **Cloudflare Pages** using **Vite + React 18 + TypeScript**.

## Highlights

- **5-Stage Tutorial Engine:** Every deep-dive module follows a consistent **Zero → Core → Applied → Pro → Check** progression with copyable code blocks and `localStorage` progress tracking.
- **Core & Advanced Java (`UoW-1.1`):** Java 7/8/11/17+, Collections, Streams, Records, Sealed Classes, Concurrency, GC tuning, and an inline **JVM Architecture & Lifecycle SVG**.
- **DSA, SOLID & System Design (`UoW-1.2`):** Interactive filterable trade-off cheat-sheet cards.
- **Python Across 3 Areas (`UoW-1.3`):** Interactive **Web (FastAPI) / Data (PySpark) / DevOps (CLI)** switcher solving the same goal.
- **Polyglot Ecosystem (`UoW-1.4`):** Comparative matrix covering Go, TypeScript/Node.js, Kotlin, C#/.NET, PHP/Laravel, SQL, Bash, and legacy systems.
- **SQL & Query Tuning (`UoW-2.1`):** Interactive Before/After SQL tuning lab (SARGable filters, Keyset vs. OFFSET, covering indexes).
- **JDBC to Hibernate/JPA (`UoW-2.2`):** Side-by-side JDBC vs. Spring Data JPA walkthrough including N+1 fixes.
- **Redis & Caffeine Caching (`UoW-2.4`):** L1+L2 distributed caching flow diagram with Pub/Sub invalidation.
- **Kafka vs. RabbitMQ (`UoW-3.3`):** Architecture contrast diagram + SQS/Azure Service Bus decision matrix.
- **CSS3 & Live Multi-Flavor Lab (`UoW-4.1`):** Live interactive card switcher across **Vanilla CSS3, SCSS, Tailwind CSS, Bootstrap 5, and Material UI (MUI)** tokens.
- **Observability Stack (`UoW-5.1`):** 3 Pillars lab (`PromQL`, `Splunk SPL`, `OpenTelemetry`).
- **SonarQube & Quality Gates (`UoW-5.2`):** Testing pyramid, JUnit 5/Mockito, JaCoCo, Trivy, and Snyk CI/CD gates.
- **RAG, LLMs & Agentic AI (`UoW-6.2`):** End-to-end RAG indexing/query diagram, hybrid search, MCP tools, and Responsible AI guardrails.

## Local Development

```bash
npm install
npm run dev
```

Build for production:

```bash
npm run build
npm run preview
```

## Customize Profile

Edit [src/data/profile.ts](src/data/profile.ts) to update your name, role, bio, email, links, and experience timeline.

## Deploy to Cloudflare Pages

This project includes `wrangler.toml`, `public/_redirects`, and `public/_headers` (CSP, HSTS, `X-Content-Type-Options`, `Referrer-Policy`).

### Option 1: Git Integration (Cloudflare Dashboard)
- **Framework preset:** `Vite`
- **Build command:** `npm run build`
- **Build output directory:** `dist`
- **Environment variable:** `NODE_VERSION = 20`

### Option 2: Wrangler CLI
```bash
npm run build
npx wrangler pages deploy dist --project-name=developer-portfolio
```
