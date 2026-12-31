export interface ProfileLink {
  label: string;
  url: string;
}

export interface ExperienceItem {
  period: string;
  role: string;
  company: string;
  summary: string;
  highlights: string[];
}

export interface ProjectItem {
  name: string;
  category:
    | 'AI & Agents'
    | 'Healthcare & Pharma'
    | 'Security'
    | 'Backend & Platforms'
    | 'Data & Lakehouse'
    | 'Mobile & Web';
  description: string;
  tech: string[];
  repoUrl: string;
  featured?: boolean;
}

export interface SkillTileGroup {
  title: string;
  skills: string[];
}

export interface EducationItem {
  period: string;
  degree: string;
  institution: string;
  notes?: string;
}

export interface DeveloperProfile {
  name: string;
  personName: string;
  initials: string;
  title: string;
  rotatingRoles: string[];
  tagline: string;
  bio: string;
  presentFocus: string[];
  futureGoalTitle: string;
  futureFocus: string[];
  location: string;
  availability: string;
  email: string;
  links: ProfileLink[];
  projects: ProjectItem[];
  skillGroups: SkillTileGroup[];
  experience: ExperienceItem[];
  education: EducationItem[];
}

/**
 * Central editable portfolio profile configuration.
 * Update details below (including Experience & Education) anytime.
 */
export const developerProfile: DeveloperProfile = {
  name: 'Programmer Points by JP',
  personName: 'Jitendra Pratap Singh',
  initials: 'JP',
  title: 'Senior Full-Stack & Platform Engineer',
  rotatingRoles: [
    'Full-Stack & Java/Spring Engineer',
    'Distributed Systems & Messaging Builder',
    'Aspiring AI Forward Deployed Engineer (FDE)',
    'Open-Source & Zero-to-Pro Educator',
  ],
  tagline:
    'Building reliable enterprise software today — transitioning toward end-to-end AI Forward Deployed Engineering.',
  bio: 'Software developer based in Noida, India with hands-on focus across Core & Advanced Java, Spring Boot, SQL/JDBC/Hibernate, RabbitMQ/Kafka, Angular, React, Python, cloud observability, and practical GenAI/RAG systems.',
  presentFocus: [
    'Designing & building scalable Java/Spring Boot backends, REST APIs, and event-driven services (RabbitMQ / Kafka).',
    'Optimizing relational databases (SQL, PL/SQL, JDBC, Hibernate/JPA) and distributed caching (Redis / Caffeine).',
    'Delivering responsive full-stack web interfaces with React, Angular, TypeScript, and multi-flavor CSS standards.',
    'Sharing real-world Zero-to-Pro engineering tutorials, architecture diagrams, and delivery compliance guides.',
  ],
  futureGoalTitle: 'Target Direction: AI Forward Deployed Engineer (FDE)',
  futureFocus: [
    'Solving ambiguous, end-to-end enterprise problems — from customer discovery & workflow mapping to production rollout.',
    'Deepening production AI/LLM engineering: grounded RAG, tool calling, evaluations, guardrails, and cost/latency tuning.',
    'Bridging legacy ERP/CRM/data pipelines with modern cloud infrastructure, security, and SSO/RBAC compliance.',
    'Measuring real business ROI and presenting clear live technical demos to non-technical stakeholders.',
  ],
  location: 'Noida, India',
  availability: 'Open to Senior Full-Stack, Platform & AI/FDE opportunities',
  email: 'livejpsingh@gmail.com',
  links: [
    { label: 'GitHub', url: 'https://github.com/livejpsingh?tab=repositories' },
    { label: 'LinkedIn', url: 'https://www.linkedin.com/in/09jps/' },
  ],
  projects: [
    {
      name: 'clearClaim-ai',
      category: 'Healthcare & Pharma',
      description:
        'ClearClaim — AI-powered medical coding and claim denial prevention MVP for healthcare & pharmacy revenue workflows.',
      tech: ['Java', 'Healthcare AI', 'Claims', 'MVP'],
      repoUrl: 'https://github.com/livejpsingh/clearClaim-ai',
      featured: true,
    },
    {
      name: 'hrms-portal',
      category: 'Backend & Platforms',
      description:
        'Enterprise Human Resource Management System (HRMS) portal built in Java for employee lifecycle and operational workflows.',
      tech: ['Java', 'HRMS', 'Enterprise Portal', 'REST'],
      repoUrl: 'https://github.com/livejpsingh/hrms-portal',
      featured: true,
    },
    {
      name: 'zero-trust',
      category: 'Security',
      description:
        'Java 25 / Spring Zero Trust control plane with Keycloak OIDC, OPA authorization, JIT access governance, Redis revocation, tamper-evident audit, and PQC components (ML-KEM-1024, ML-DSA-87, SLH-DSA).',
      tech: ['Java 25', 'Spring', 'Keycloak OIDC', 'OPA', 'Redis', 'PQC'],
      repoUrl: 'https://github.com/livejpsingh/zero-trust',
      featured: true,
    },
    {
      name: 'ai-session-vault',
      category: 'AI & Agents',
      description:
        'Enterprise conversation memory server, ingestion pipeline, and audit platform for autonomous AI agents (Antigravity, Claude, Gemini) and developer toolchains.',
      tech: ['Java', 'AI Memory', 'Ingestion Pipeline', 'Audit'],
      repoUrl: 'https://github.com/livejpsingh/ai-session-vault',
      featured: true,
    },
    {
      name: 'BiteStream',
      category: 'Backend & Platforms',
      description:
        'Event-driven food delivery backend platform structured, branded, documented, and verified for production readiness.',
      tech: ['Java', 'Event-Driven', 'Microservices', 'Backend'],
      repoUrl: 'https://github.com/livejpsingh/BiteStream',
      featured: true,
    },
    {
      name: 'pharma-lakehouse-medallion',
      category: 'Data & Lakehouse',
      description:
        'Databricks & mini-lakehouse Pharmacy PoC implementing the Medallion data architecture (Bronze / Silver / Gold).',
      tech: ['Python', 'Databricks', 'Lakehouse', 'Pharmacy Data'],
      repoUrl: 'https://github.com/livejpsingh/pharma-lakehouse-medallion',
      featured: true,
    },
    {
      name: 'pharma-management-backend',
      category: 'Healthcare & Pharma',
      description:
        'PharmaTrack — Pharma Management System backend built with Spring Boot, Spring Security, and PostgreSQL.',
      tech: ['Java', 'Spring Boot', 'Spring Security', 'PostgreSQL'],
      repoUrl: 'https://github.com/livejpsingh/pharma-management-backend',
    },
    {
      name: 'vulnMind-Ai',
      category: 'Security',
      description:
        'VulnMind AI — vulnerability intelligence MVP foundation and core security analysis platform.',
      tech: ['Python', 'AI Security', 'Analysis'],
      repoUrl: 'https://github.com/livejpsingh/vulnMind-Ai',
    },
    {
      name: 'AegisLake',
      category: 'Data & Lakehouse',
      description:
        'Financial risk control and user behavior analysis platform built in Python.',
      tech: ['Python', 'Risk Control', 'Analytics', 'Lakehouse'],
      repoUrl: 'https://github.com/livejpsingh/AegisLake',
    },
    {
      name: 'sentinel-gateway',
      category: 'Security',
      description:
        'High-performance gateway service implemented in Go.',
      tech: ['Go', 'Gateway', 'Security'],
      repoUrl: 'https://github.com/livejpsingh/sentinel-gateway',
    },
    {
      name: 'jp-coding-agent',
      category: 'AI & Agents',
      description:
        'Python-based coding agent repository exploring automated developer workflows.',
      tech: ['Python', 'AI Agent', 'Automation'],
      repoUrl: 'https://github.com/livejpsingh/jp-coding-agent',
    },
    {
      name: 'security-agent',
      category: 'AI & Agents',
      description:
        'TypeScript-based security agent exploring automated security checks and review tooling.',
      tech: ['TypeScript', 'Security Agent', 'Automation'],
      repoUrl: 'https://github.com/livejpsingh/security-agent',
    },
    {
      name: 'spring-ai-social-agent',
      category: 'AI & Agents',
      description:
        'Java & Spring AI agent project for intelligent social workflow automation.',
      tech: ['Java', 'Spring AI', 'Agents'],
      repoUrl: 'https://github.com/livejpsingh/spring-ai-social-agent',
    },
    {
      name: 'sso-keycloak',
      category: 'Security',
      description:
        'Single Sign-On (SSO) and identity federation integration using Keycloak with Java.',
      tech: ['Java', 'Keycloak', 'SSO', 'IAM'],
      repoUrl: 'https://github.com/livejpsingh/sso-keycloak',
    },
    {
      name: 'vastra-compose-ecommerce',
      category: 'Mobile & Web',
      description:
        'Modern e-commerce application built with Kotlin and Jetpack Compose.',
      tech: ['Kotlin', 'Compose', 'E-Commerce'],
      repoUrl: 'https://github.com/livejpsingh/vastra-compose-ecommerce',
    },
    {
      name: 'portfolio-clouflare',
      category: 'Mobile & Web',
      description:
        'This interactive Zero-to-Pro developer portfolio, FDE Transition Roadmap, Pharmacy Domain Mastery hub, and Software IP & Legal Compliance handbook on Cloudflare Workers.',
      tech: ['React 18', 'TypeScript', 'Vite', 'Cloudflare Workers'],
      repoUrl: 'https://github.com/livejpsingh/portfolio-clouflare',
    },
  ],
  skillGroups: [
    {
      title: 'Languages & Core CS',
      skills: ['Java 7–17+', 'Python', 'TypeScript', 'JavaScript ES6+', 'SQL / PL-SQL', 'Go', 'Bash'],
    },
    {
      title: 'Backend, APIs & Messaging',
      skills: ['Spring Boot', 'Hibernate / JPA', 'JDBC', 'REST / OpenAPI', 'Kafka', 'RabbitMQ', 'Resilience4j'],
    },
    {
      title: 'Frontend & CSS Flavors',
      skills: ['React.js', 'Angular / RxJS', 'HTML5', 'CSS3 / Tokens', 'SCSS', 'Tailwind', 'Bootstrap', 'MUI'],
    },
    {
      title: 'Data, Cloud & Observability',
      skills: ['PostgreSQL', 'Oracle 12c', 'Redis', 'Docker', 'Prometheus', 'Grafana', 'Splunk', 'SonarQube'],
    },
    {
      title: 'AI / LLM & FDE Track',
      skills: ['RAG Pipelines', 'Prompt Eng.', 'pgvector', 'FastAPI', 'LangGraph', 'MCP', 'ROI Discovery'],
    },
  ],
  experience: [
    {
      period: 'Present Focus',
      role: 'Senior Full-Stack & Platform Engineering',
      company: 'Enterprise Engineering Delivery',
      summary:
        'Building reliable enterprise APIs, distributed messaging workflows, responsive frontends, and observability-first delivery standards.',
      highlights: [
        'Java/Spring Boot microservices with Kafka/RabbitMQ, idempotency, and Resilience4j patterns.',
        'SQL/JDBC/Hibernate tuning, Redis caching, SonarQube quality gates, and Prometheus/Grafana telemetry.',
      ],
    },
    {
      period: 'Next Horizon',
      role: 'AI Forward Deployed Engineer (FDE) Track',
      company: '6-Month Transition Roadmap (Live in FDE Tab)',
      summary:
        'Expanding from application engineering into end-to-end enterprise AI problem solving, customer discovery, integration, and measurable ROI.',
      highlights: [
        'Production RAG with citations, RBAC enforcement, evals, and responsible AI guardrails.',
        'FastAPI + PostgreSQL + pgvector + Docker/CI-CD + stakeholder demos & business value modeling.',
      ],
    },
  ],
  education: [
    // Add your degrees, universities, and certifications here anytime!
  ],
};
