export interface SkillRow {
  skill: string;
  detail: string;
}

export interface FdePhase {
  id: string;
  number: string;
  month: string;
  title: string;
  duration: string;
  intro: string;
  headers: [string, string];
  rows: SkillRow[];
  understandingTitle: string;
  understandingBody: string;
  project?: string;
}

export const fdeTimeline = [
  { id: 'fde-phase-1', month: 'Month 1', title: 'Advanced Backend & System Design' },
  { id: 'fde-phase-2', month: 'Month 2', title: 'AI & LLM Engineering' },
  { id: 'fde-phase-3', month: 'Month 3', title: 'Data Engineering & Integration' },
  { id: 'fde-phase-4', month: 'Month 4', title: 'Cloud, DevOps & Security' },
  { id: 'fde-phase-5', month: 'Month 5', title: 'Customer & Business Engineering' },
  { id: 'fde-phase-6', month: 'Month 6', title: 'Enterprise Capstone Project' },
];

export const fdePhases: FdePhase[] = [
  {
    id: 'fde-phase-1',
    number: 'Phase 1',
    month: 'Month 1',
    title: 'Advanced Backend and System Design',
    duration: '4 weeks',
    intro:
      'As a full stack developer, you might already know how to create CRUD applications. An FDE needs to understand how software behaves in complex production environments.',
    headers: ['Skill', 'What You Need to Understand'],
    rows: [
      { skill: 'Python', detail: 'OOP, async programming, typing, error handling' },
      { skill: 'FastAPI', detail: 'Production APIs, validation, middleware' },
      { skill: 'PostgreSQL', detail: 'Indexing, transactions, query optimization' },
      { skill: 'Redis', detail: 'Caching, session management' },
      { skill: 'Message queues', detail: 'Background jobs, asynchronous processing' },
      { skill: 'Webhooks', detail: 'Event-driven communication' },
      { skill: 'System design', detail: 'Scalability, reliability, architecture' },
      { skill: 'Testing', detail: 'Unit, integration and end-to-end testing' },
    ],
    understandingTitle: 'Required Understanding',
    understandingBody:
      'Suppose a customer uploads 10,000 documents simultaneously. Your application should not crash, lose documents or process the same document repeatedly. You need to understand load balancing, queues, retries, concurrency, idempotency and fault tolerance.',
    project:
      'Build a scalable document processing backend with FastAPI, PostgreSQL, Redis and background workers.',
  },
  {
    id: 'fde-phase-2',
    number: 'Phase 2',
    month: 'Month 2',
    title: 'AI and LLM Engineering',
    duration: '4 weeks',
    intro: 'This is one of the most important additional skill sets for an AI-focused FDE.',
    headers: ['Skill', 'Required Understanding'],
    rows: [
      { skill: 'LLM fundamentals', detail: 'Tokens, context windows, inference' },
      { skill: 'Prompt engineering', detail: 'Instructions, examples, context' },
      { skill: 'Structured outputs', detail: 'JSON schema and reliable extraction' },
      { skill: 'Embeddings', detail: 'Semantic similarity and retrieval' },
      { skill: 'Vector databases', detail: 'pgvector, Qdrant or similar' },
      { skill: 'RAG', detail: 'Connecting LLMs with private knowledge' },
      { skill: 'Tool calling', detail: 'Connecting AI to external functions' },
      { skill: 'AI agents', detail: 'Multi-step task execution' },
      { skill: 'Evaluations', detail: 'Measuring accuracy and reliability' },
      { skill: 'AI security', detail: 'Prompt injection and data leakage' },
      { skill: 'Optimization', detail: 'Cost, latency and model selection' },
    ],
    understandingTitle: 'Understand RAG Deeply',
    understandingBody:
      "Imagine a company has 50,000 internal documents and wants an AI assistant that answers employee questions. Don't just learn how to use LangChain or an AI SDK — understand why retrieval fails, how to improve accuracy, how to enforce document permissions, and how to measure whether answers are correct.",
    project:
      'Build an enterprise knowledge assistant with citations, role-based access, document ingestion and an evaluation dashboard.',
  },
  {
    id: 'fde-phase-3',
    number: 'Phase 3',
    month: 'Month 3',
    title: 'Data Engineering and Enterprise Integration',
    duration: '4 weeks',
    intro:
      'Real companies already have software, databases and workflows. You rarely get to build everything from scratch.',
    headers: ['Skill', 'Technologies or Concepts'],
    rows: [
      { skill: 'Data processing', detail: 'Python, Pandas' },
      { skill: 'Advanced SQL', detail: 'Joins, CTEs, window functions' },
      { skill: 'ETL pipelines', detail: 'Extract, transform, load' },
      { skill: 'Data validation', detail: 'Schema validation, deduplication' },
      { skill: 'Enterprise APIs', detail: 'REST, SOAP, GraphQL' },
      { skill: 'Authentication', detail: 'OAuth 2.0, SAML, SSO' },
      { skill: 'Integration', detail: 'CRM, ERP, legacy systems' },
      { skill: 'Data synchronization', detail: 'Webhooks, polling, incremental updates' },
    ],
    understandingTitle: 'Real-World Example',
    understandingBody:
      'A manufacturing company uses SAP, Excel spreadsheets, Salesforce and an internal inventory database. They want an AI system that helps managers understand inventory shortages. As an FDE, you must connect these systems, handle inconsistent data, preserve access permissions and produce useful results.',
    project:
      'Build an integration platform that synchronizes data from three different APIs and a database into one unified system.',
  },
  {
    id: 'fde-phase-4',
    number: 'Phase 4',
    month: 'Month 4',
    title: 'Cloud, DevOps and Enterprise Security',
    duration: '4 weeks',
    intro:
      "Building an application on localhost is very different from deploying it inside a customer's infrastructure.",
    headers: ['Technology', 'Priority'],
    rows: [
      { skill: 'Linux and Bash', detail: 'Essential' },
      { skill: 'Docker and Docker Compose', detail: 'Essential' },
      { skill: 'AWS, Azure or GCP', detail: 'Essential — choose one' },
      { skill: 'GitHub Actions and CI/CD', detail: 'Essential' },
      { skill: 'Networking, DNS, HTTPS', detail: 'Essential' },
      { skill: 'Logging and monitoring', detail: 'Essential' },
      { skill: 'IAM and secrets management', detail: 'Essential' },
      { skill: 'Terraform', detail: 'Recommended' },
      { skill: 'Kubernetes', detail: 'Learn fundamentals' },
      { skill: 'VPC and private networking', detail: 'Recommended' },
    ],
    understandingTitle: 'Security Requirements',
    understandingBody:
      'Understand encryption, RBAC, tenant isolation, audit logs, secret management, data retention and PII protection. A bank might require its AI application to run inside a private cloud without exposing confidential customer information to unauthorized services.',
    project:
      'Deploy your RAG application with Docker, CI/CD, authentication, monitoring, encrypted connections and secure secret management.',
  },
  {
    id: 'fde-phase-5',
    number: 'Phase 5',
    month: 'Month 5',
    title: 'Business and Customer Engineering',
    duration: '4 weeks',
    intro:
      'Arguably the biggest non-technical transition: converting an ambiguous business problem ("Our finance department is inefficient. Can AI help?") into a measurable technical solution.',
    headers: ['Skill', 'What to Learn'],
    rows: [
      { skill: 'Requirement discovery', detail: 'Asking the right questions' },
      { skill: 'Workflow mapping', detail: 'Understanding existing processes' },
      { skill: 'Business analysis', detail: 'Identifying bottlenecks' },
      { skill: 'Solution architecture', detail: 'Translating needs into systems' },
      { skill: 'Technical communication', detail: 'Explaining complex concepts simply' },
      { skill: 'Product thinking', detail: 'Prioritizing valuable features' },
      { skill: 'Stakeholder management', detail: 'Managing expectations' },
      { skill: 'ROI calculation', detail: 'Measuring financial and operational value' },
      { skill: 'Technical demonstrations', detail: 'Showing working solutions' },
      { skill: 'Documentation', detail: 'Architecture, requirements and handover' },
    ],
    understandingTitle: 'Understand Business ROI',
    understandingBody:
      'Suppose a company processes 1,000 invoices every month. Manual processing takes 15 minutes per invoice, and your solution reduces it to 3 minutes, including human review. Use the interactive Business Impact Calculator below to model measurable outcomes.',
  },
];

export const fdeTechStack: SkillRow[] = [
  { skill: 'Programming', detail: 'Python + TypeScript' },
  { skill: 'Frontend', detail: 'React / Next.js' },
  { skill: 'Backend', detail: 'FastAPI' },
  { skill: 'Database', detail: 'PostgreSQL' },
  { skill: 'Cache and queues', detail: 'Redis + Celery' },
  { skill: 'AI', detail: 'OpenAI SDK or another LLM SDK' },
  { skill: 'AI orchestration', detail: 'Direct SDKs, then LangGraph if needed' },
  { skill: 'Vector database', detail: 'pgvector' },
  { skill: 'Data engineering', detail: 'Pandas + SQL' },
  { skill: 'Infrastructure', detail: 'Docker + AWS' },
  { skill: 'CI/CD', detail: 'GitHub Actions' },
  { skill: 'Monitoring', detail: 'OpenTelemetry + Grafana' },
  { skill: 'Testing', detail: 'Pytest + Playwright' },
  { skill: 'Version control', detail: 'Git + GitHub' },
];

export const knowledgeDepth = [
  { area: 'Software engineering', level: 'Advanced', pct: 92 },
  { area: 'Backend engineering', level: 'Advanced', pct: 90 },
  { area: 'AI application engineering', level: 'Advanced', pct: 90 },
  { area: 'System design', level: 'Advanced', pct: 88 },
  { area: 'Customer communication', level: 'Advanced', pct: 88 },
  { area: 'Business problem solving', level: 'Advanced', pct: 90 },
  { area: 'Cloud & DevOps', level: 'Intermediate–Advanced', pct: 74 },
  { area: 'Data engineering', level: 'Intermediate–Advanced', pct: 72 },
  { area: 'Frontend development', level: 'Intermediate–Advanced', pct: 72 },
  { area: 'ML model training', level: 'Foundational', pct: 35 },
  { area: 'Advanced mathematics', level: 'Foundational', pct: 32 },
];

export const weeklySchedule = [
  { day: 'Monday', focus: 'Technical concepts', hours: 2 },
  { day: 'Tuesday', focus: 'Implementation', hours: 2 },
  { day: 'Wednesday', focus: 'System design', hours: 2 },
  { day: 'Thursday', focus: 'Project development', hours: 2 },
  { day: 'Friday', focus: 'Debugging and testing', hours: 2 },
  { day: 'Saturday', focus: 'End-to-end project', hours: 4 },
  { day: 'Sunday', focus: 'Documentation and business understanding', hours: 2 },
];

export const fdeChecklistItems: string[] = [
  'Build production-grade full stack applications',
  'Design scalable backend architectures',
  'Build RAG systems with reliable citations',
  'Implement AI tool calling and workflows',
  'Evaluate AI accuracy, latency and cost',
  'Integrate third-party and enterprise APIs',
  'Build data processing pipelines',
  'Deploy applications to cloud infrastructure',
  'Implement authentication and enterprise security',
  'Debug unfamiliar codebases and systems',
  'Conduct customer requirement discovery',
  'Explain architecture to non-technical stakeholders',
  'Calculate business impact and ROI',
  'Present live technical demonstrations',
  'Complete an end-to-end enterprise project',
];

export const interviewPrep: SkillRow[] = [
  { skill: 'Coding', detail: 'DSA, Python, problem solving' },
  { skill: 'System design', detail: 'Scalable enterprise architectures' },
  { skill: 'Practical engineering', detail: 'Build or debug a working application' },
  { skill: 'AI engineering', detail: 'RAG, agents, evaluations, reliability' },
  { skill: 'Customer scenario', detail: 'Solve an ambiguous business problem' },
  { skill: 'Behavioral', detail: 'Ownership, adaptability, communication' },
  { skill: 'Technical presentation', detail: 'Explain and demonstrate your solution' },
];

export const careerPathSteps = [
  'Full Stack Developer',
  'Full Stack AI Engineer',
  'Applied AI / Integration Engineer',
  'Forward Deployed Engineer',
  'Senior FDE / Solutions Architect',
];
