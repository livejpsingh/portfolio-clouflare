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

export interface DeveloperProfile {
  name: string;
  initials: string;
  title: string;
  tagline: string;
  bio: string;
  location: string;
  availability: string;
  email: string;
  links: ProfileLink[];
  experience: ExperienceItem[];
}

/**
 * Edit this single file to personalize the entire portfolio.
 * Replace the placeholder values below with your own details.
 */
export const developerProfile: DeveloperProfile = {
  name: 'Programmer Points by JP',
  initials: 'JP',
  title: 'Staff / Senior Full-Stack & Platform Engineer',
  tagline: 'Turning real-world production experience into Zero-to-Pro engineering tutorials.',
  bio: 'Full-stack engineer and architect specializing in Java, Spring Boot, SQL/JDBC/Hibernate, Python, React, Angular, distributed messaging (Kafka/RabbitMQ), cloud observability, and practical GenAI/RAG systems.',
  location: 'Global / Remote',
  availability: 'Open to architecture reviews & senior engineering roles',
  email: 'hello@example.com',
  links: [
    { label: 'GitHub', url: 'https://github.com/your-username' },
    { label: 'LinkedIn', url: 'https://linkedin.com/in/your-username' },
    { label: 'Portfolio', url: 'https://your-domain.pages.dev' },
  ],
  experience: [
    {
      period: '2022 — Present',
      role: 'Principal / Lead Software Engineer',
      company: 'Enterprise Platform Team (Placeholder)',
      summary: 'Led architecture modernization across microservices, event-driven messaging, and observability pipelines.',
      highlights: [
        'Designed high-throughput Kafka/RabbitMQ workflows with idempotency and Resilience4j circuit breakers.',
        'Built developer standards covering SonarQube quality gates, OpenTelemetry, Prometheus, and Grafana SLOs.',
      ],
    },
    {
      period: '2018 — 2022',
      role: 'Senior Full-Stack Engineer',
      company: 'Digital Banking & Commerce (Placeholder)',
      summary: 'Delivered mission-critical backend APIs and responsive web portals using Java, Spring, SQL, React, and Angular.',
      highlights: [
        'Tuned Oracle/PostgreSQL queries and eliminated Hibernate N+1 bottlenecks across core transaction APIs.',
        'Standardized reusable UI component libraries and multi-flavor CSS design tokens.',
      ],
    },
    {
      period: '2015 — 2018',
      role: 'Software Developer',
      company: 'Core Systems Engineering (Placeholder)',
      summary: 'Built REST/SOAP integrations, JDBC batch pipelines, and Python automation tooling.',
      highlights: [
        'Automated data ingestion and CI/CD release steps with Python and shell scripts.',
        'Established unit/integration testing habits with JUnit, Mockito, and automated code reviews.',
      ],
    },
  ],
};
