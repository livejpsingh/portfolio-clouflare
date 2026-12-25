import type { TutorialModuleData } from '../types';

export const pythonThreeAreasModule: TutorialModuleData = {
  id: 'uow-1-3-python',
  uowId: 'UoW-1.3',
  phase: 'Phase 1 · Programming & CS',
  title: 'Python Across 3 Real-World Areas (Web, Data & DevOps)',
  subtitle:
    'Why one readable language dominates FastAPI/Django APIs, PySpark/AI pipelines, and cloud/DevOps automation.',
  difficulty: 'Zero → Pro',
  tags: ['Python', 'FastAPI', 'Flask', 'Django', 'PySpark', 'DevOps', 'Automation'],
  stages: [
    {
      key: 'zero',
      label: 'Zero',
      headline: 'One Language, Three Distinct Ecosystems',
      summary:
        'Python shines as the "glue language" of modern engineering. Instead of learning three totally different runtimes, teams share Python skills across APIs, data engineering, and operations.',
      bullets: [
        'Web: FastAPI (typed async APIs), Flask (minimal microservices), Django (batteries-included web apps & admin).',
        'Data & AI: pandas/Polars, PySpark (Lakehouse ETL), scikit-learn, LangChain/RAG ingestion scripts.',
        'DevOps: CLI tools, health-check monitors, AWS boto3 scripts, CI/CD release helpers, and log parsers.',
      ],
      callout: {
        tone: 'tip',
        title: 'Choose the Right Tool Inside Python',
        body: 'Use FastAPI for modern OpenAPI services, Django when you need ORM + Auth + Admin out of the box, and PySpark once data outgrows single-node RAM.',
      },
    },
    {
      key: 'core',
      label: 'Core',
      headline: 'Modern Python Habits: Type Hints, Virtual Envs & Validation',
      summary:
        'Pro Python code looks far cleaner than quick throwaway scripts: explicit types, isolated dependencies, and schema validation at boundaries.',
      bullets: [
        'Always isolate dependencies with venv/uv/poetry and pin versions in lockfiles.',
        'Use type hints + Pydantic models to catch malformed payloads before business logic runs.',
        'Prefer context managers (with open(...)) and pathlib.Path for safe cross-OS file handling.',
      ],
      code: {
        title: 'order_schema.py',
        language: 'python',
        code: `from pydantic import BaseModel, Field

class OrderEvent(BaseModel):
    order_id: str = Field(min_length=3)
    region: str
    amount_cents: int = Field(gt=0)

event = OrderEvent(order_id="ORD-1042", region="us-east", amount_cents=4900)`,
      },
    },
    {
      key: 'applied',
      label: 'Applied',
      headline: 'Same Goal Across Web, Data, and DevOps',
      summary:
        'Use the interactive 3-tab switcher directly below this module to see how the exact same order-validation task is implemented in FastAPI (Web), PySpark (Data), and a DevOps CLI health script.',
      bullets: [
        'Web focuses on request latency, HTTP status codes, OpenAPI docs, and async I/O.',
        'Data focuses on distributed partitioning, schema enforcement, idempotent writes, and Parquet/Delta formats.',
        'DevOps focuses on exit codes, retries, structured logs, timeouts, and zero-dependency portability.',
      ],
    },
    {
      key: 'pro',
      label: 'Pro',
      headline: 'Production Pitfalls: GIL, Memory & Silent Script Failures',
      summary:
        'Moving Python from notebook/script to production requires respecting concurrency limits and packaging discipline.',
      bullets: [
        'Understand the GIL: asyncio scales I/O-bound APIs well, while CPU-bound tasks need multiprocessing, C/Rust extensions, or worker queues.',
        'Never swallow exceptions with bare except: pass in automation scripts—return non-zero exit codes so CI/CD fails loudly.',
        'Use multi-stage slim Docker images (python:3.12-slim) and non-root users for secure cloud deployments.',
      ],
      callout: {
        tone: 'warning',
        title: 'DevOps Automation Trap',
        body: 'Calling requests.get(url) without timeout= triggers infinite hangs inside CI/CD runners and Kubernetes CronJobs.',
      },
    },
    {
      key: 'check',
      label: 'Check',
      headline: 'Python Production Readiness Checklist',
      summary: 'Verify these five standards before promoting any Python service, job, or script.',
      bullets: [
        'Are dependencies pinned in a lockfile and isolated in a virtual env or container?',
        'Do public functions and API payloads use type hints / Pydantic validation?',
        'Does every HTTP/DB call specify an explicit timeout and retry strategy?',
        'Are automated tests (pytest) and linters (ruff/mypy) wired into CI?',
        'For Data jobs: is re-running the job for the same date partition idempotent?',
      ],
    },
  ],
};
