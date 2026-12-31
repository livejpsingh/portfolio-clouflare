export type CyberTierKey = 'all' | 'tier1' | 'tier2';

export interface CyberDomain {
  num: string;
  domain: string;
  tier: Exclude<CyberTierKey, 'all'>;
  standards: string;
  why?: string;
  keyPoints: string;
}

export interface AttackDefenseRow {
  stage: string;
  technique: string;
  signal: string;
  defense: string;
}

export interface SecurityRepo {
  name: string;
  focus: string;
  description: string;
  url: string;
}

export interface CyberStandard {
  name: string;
  authority: string;
  purpose: string;
  url: string;
}

export const cyberTier1Domains: CyberDomain[] = [
  {
    num: '01',
    domain: 'Identity, IAM & Identity Attacks',
    tier: 'tier1',
    standards: 'OAuth 2.1 · OIDC · SAML · FIDO2/WebAuthn',
    why: 'Identity is the primary perimeter in cloud & SaaS — most modern breaches abuse valid credentials or tokens.',
    keyPoints:
      'Attacks: Credential stuffing, MFA fatigue, phishing-resistant bypass, OAuth redirect/PKCE abuse, JWT alg:none/key-confusion, token theft & replay, Kerberoasting, Pass-the-Hash/Ticket, Golden Ticket, privilege escalation. Defenses: Phishing-resistant MFA (WebAuthn), short-lived tokens + refresh rotation, sender-constrained tokens (DPoP/mTLS), JIT access, Redis revocation.',
  },
  {
    num: '02',
    domain: 'Zero Trust Architecture & Policy-as-Code',
    tier: 'tier1',
    standards: 'NIST SP 800-207 · BeyondCorp · OPA',
    why: 'Eliminates implicit network trust so lateral movement fails even after a single pod or account compromise.',
    keyPoints:
      'Core components: Policy Enforcement Point (PEP), Policy Decision Point (PDP / OPA-Rego), continuous context-aware authorization, mTLS service identity, micro-segmentation, default-deny east-west traffic, tamper-evident audit logs.',
  },
  {
    num: '03',
    domain: 'Red Teaming, Purple Teaming & Adversary Emulation',
    tier: 'tier1',
    standards: 'MITRE ATT&CK · PTES · TIBER-EU',
    why: 'Thinking like an attacker lets an FDE design architectures that survive real-world exploitation, not just checklists.',
    keyPoints:
      'Workflows: External recon → initial access → execution → persistence → privilege escalation → defense evasion → credential access → lateral movement → exfiltration. Purple teaming pairs offensive emulation directly with blue-team detection tuning to close blind spots continuously.',
  },
  {
    num: '04',
    domain: 'Application & API Security',
    tier: 'tier1',
    standards: 'OWASP Top 10 · OWASP API Top 10 (2023)',
    why: 'API flaws (especially BOLA/IDOR and broken auth) are the #1 root cause of enterprise SaaS data leaks.',
    keyPoints:
      'Critical flaws: BOLA/IDOR, BFLA, broken auth, mass assignment, SSRF, SQLi, XSS, CSRF, unsafe deserialization, unrestricted resource consumption. Defenses: Object-level authz on every endpoint, parameterized queries, strict schema validation, CSP/HSTS headers, rate limiting.',
  },
  {
    num: '05',
    domain: 'AI, LLM & Agentic Security',
    tier: 'tier1',
    standards: 'OWASP LLM Top 10 · NIST AI RMF',
    why: 'AI-focused FDEs ship RAG and agentic tools that expand the attack surface beyond classic web apps.',
    keyPoints:
      'Risks: Direct & indirect prompt injection, sensitive PII leakage, excessive agency / unsafe MCP tool execution, RAG ACL bypass (filtering after generation), insecure output handling, model DoS/token exhaustion. Defenses: Retrieval-time ACL filtering, least-privilege tool schemas, PII redaction, human approval gates, evaluation harnesses.',
  },
  {
    num: '06',
    domain: 'Cloud, Container & Kubernetes Security',
    tier: 'tier1',
    standards: 'CIS Benchmarks · AWS/Azure/GCP Well-Architected',
    why: 'Misconfigured IAM roles, public buckets, and privileged pods cause faster breaches than zero-days.',
    keyPoints:
      'Controls: Least-privilege IAM + STS/Workload Identity, IMDSv2 (blocks SSRF metadata theft), VPC/PrivateLink, KMS/Key Vault secrets, non-root distroless containers, K8s RBAC + Pod Security Standards + NetworkPolicies, runtime detection (Falco).',
  },
  {
    num: '07',
    domain: 'DevSecOps, Supply Chain & Secure SDLC',
    tier: 'tier1',
    standards: 'NIST SSDF · SLSA · CycloneDX / SPDX',
    why: 'Prevents compromised packages, leaked secrets, and vulnerable base images from reaching production.',
    keyPoints:
      'Gates: Pre-commit secret scanning, SAST (SonarQube/Semgrep/Apiiro), SCA (Snyk/Dependabot), container scanning (Trivy), DAST, SBOM generation, signed artifacts (Sigstore/Cosign), branch protection & reproducible CI/CD pipelines.',
  },
  {
    num: '08',
    domain: 'Detection Engineering, SIEM & Incident Response',
    tier: 'tier1',
    standards: 'NIST SP 800-61 · CERT-In · Sigma',
    why: 'When prevention fails, speed of detection, containment, and evidence preservation defines breach impact.',
    keyPoints:
      'Signals: Structured security audit logs (Splunk, ELK, Sentinel), identity anomaly alerts (impossible travel, mass token minting), OTel trace correlation, EDR/XDR telemetry. IR lifecycle: Prepare → Detect → Contain → Eradicate → Recover → Post-mortem (with regulatory clocks like CERT-In 6h / GDPR 72h).',
  },
];

export const cyberTier2Domains: CyberDomain[] = [
  {
    num: '09',
    domain: 'Cryptography, PKI & Post-Quantum (PQC)',
    tier: 'tier2',
    standards: 'TLS 1.3 · NIST FIPS 203 / 204 / 205',
    keyPoints:
      'AES-256-GCM at rest, TLS 1.3 in transit, X.509/mTLS lifecycle, KMS/HSM key rotation, and quantum-resistant migration awareness: ML-KEM (key encapsulation), ML-DSA & SLH-DSA (digital signatures) against "harvest now, decrypt later" threats.',
  },
  {
    num: '10',
    domain: 'Network Security & Edge Defense',
    tier: 'tier2',
    standards: 'RFC/TLS · Zero Trust Edge',
    keyPoints:
      'WAF, DDoS protection, bot mitigation, DNSSEC, egress allow-listing (stops C2 & exfiltration), private endpoints, and TLS termination hygiene.',
  },
  {
    num: '11',
    domain: 'Threat Modeling & Risk Prioritization',
    tier: 'tier2',
    standards: 'STRIDE · PASTA · CVSS v4 · EPSS · KEV',
    keyPoints:
      'Run lightweight threat models before coding new features. Prioritize real risk using CISA KEV (actively exploited) + EPSS probability rather than blindly chasing every theoretical CVSS score.',
  },
  {
    num: '12',
    domain: 'Data Security, Privacy & GRC',
    tier: 'tier2',
    standards: 'ISO 27001 · SOC 2 · DPDP · GDPR · HIPAA · PCI',
    keyPoints:
      'Data classification, field-level encryption/tokenization, DLP, PII masking in non-prod & logs, tenant isolation, retention/deletion workflows, and audit evidence automation.',
  },
  {
    num: '13',
    domain: 'API Gateway & Federation Hardening',
    tier: 'tier2',
    standards: 'OAuth2 Introspection · mTLS · OpenAPI',
    keyPoints:
      'Centralize JWT signature/audience/issuer validation, strict CORS, request-size caps, idempotency, rate/burst limits, and contract enforcement at the gateway.',
  },
  {
    num: '14',
    domain: 'Resilience & Ransomware Recovery',
    tier: 'tier2',
    standards: '3-2-1-1-0 Backup · Chaos Drills',
    keyPoints:
      'Immutable/air-gapped backups, tested PITR restores, blast-radius isolation across accounts/tenants, and periodic tabletop incident drills with engineering & executive leads.',
  },
];

export const attackKillChain: AttackDefenseRow[] = [
  {
    stage: '1. Recon & Initial Access',
    technique: 'Phishing, exposed APIs, leaked keys, vulnerable public dependencies',
    signal: 'Unusual scan bursts, failed auth spikes, newly leaked secret alerts',
    defense: 'WAF + rate limits, secret scanning, external attack-surface reviews, fast KEV patching',
  },
  {
    stage: '2. Identity Compromise',
    technique: 'Credential stuffing, MFA fatigue, OAuth consent abuse, stolen JWT/cookie',
    signal: 'Impossible travel, new device/ASN, abnormal token refresh velocity',
    defense: 'Phishing-resistant MFA (FIDO2), short-lived tokens, DPoP/mTLS, Redis revocation',
  },
  {
    stage: '3. Privilege Escalation',
    technique: 'BFLA/IDOR, overly broad cloud IAM role, misconfigured K8s RBAC',
    signal: '403 bursts followed by 200, IAM policy changes, unexpected AssumeRole',
    defense: 'Object-level authz, OPA policy-as-code, JIT elevation, least-privilege IAM',
  },
  {
    stage: '4. Lateral Movement',
    technique: 'Reusing SSH/service creds, SSRF to IMDS, flat VPC east-west pivoting',
    signal: 'Service calling abnormal internal hosts, metadata endpoint access',
    defense: 'Zero Trust micro-segmentation, mTLS, IMDSv2, NetworkPolicies',
  },
  {
    stage: '5. AI / Prompt Abuse',
    technique: 'Indirect prompt injection in RAG docs, unsafe MCP tool call, PII extraction',
    signal: 'Tool-call anomalies, high token spikes, policy/guardrail denials',
    defense: 'Retrieval-time ACLs, allow-listed tool schemas, PII redaction, human approval',
  },
  {
    stage: '6. Exfiltration & Impact',
    technique: 'Bulk API scraping, unmonitored egress, snapshot deletion / ransomware',
    signal: 'Sudden outbound byte spike, mass DB read/export, backup policy edits',
    defense: 'Egress filtering, DLP, rate/pagination caps, immutable backups & audit trail',
  },
];

export const cyberProofRepos: SecurityRepo[] = [
  {
    name: 'zero-trust',
    focus: 'Zero Trust · IAM · PQC',
    description:
      'Java 25 / Spring Zero Trust control plane with Keycloak OIDC, OPA authorization, JIT access governance, Redis revocation, tamper-evident audit, and PQC components (ML-KEM-1024, ML-DSA-87, SLH-DSA).',
    url: 'https://github.com/livejpsingh/zero-trust',
  },
  {
    name: 'vulnMind-Ai',
    focus: 'AI Security · Analysis',
    description:
      'VulnMind AI — MVP foundation and core vulnerability analysis platform built in Python.',
    url: 'https://github.com/livejpsingh/vulnMind-Ai',
  },
  {
    name: 'sentinel-gateway',
    focus: 'Edge · Gateway Security',
    description: 'High-performance security gateway implementation in Go.',
    url: 'https://github.com/livejpsingh/sentinel-gateway',
  },
  {
    name: 'security-agent',
    focus: 'Automated Security Agent',
    description: 'TypeScript security agent exploring automated review and security tooling.',
    url: 'https://github.com/livejpsingh/security-agent',
  },
  {
    name: 'sso-keycloak',
    focus: 'Identity · SSO / OIDC',
    description: 'Single Sign-On and identity federation integration using Keycloak with Java.',
    url: 'https://github.com/livejpsingh/sso-keycloak',
  },
  {
    name: 'ai-session-vault',
    focus: 'AI Memory · Audit',
    description:
      'Enterprise conversation memory server, ingestion pipeline, and audit platform for autonomous AI agents.',
    url: 'https://github.com/livejpsingh/ai-session-vault',
  },
];

export const cyberChecklistItems: string[] = [
  'Enforce phishing-resistant MFA, short-lived tokens, and centralized revocation (OIDC/OAuth 2.1)',
  'Validate object-level authorization (BOLA/IDOR) on every API endpoint — never trust client IDs',
  'Separate authentication from policy-as-code authorization (OPA / least privilege / JIT)',
  'Run STRIDE threat modeling on every new feature or third-party/AI integration',
  'Enforce DevSecOps CI gates: secret scan, SAST, SCA, SBOM, and container scanning (Trivy)',
  'Protect cloud workloads with Workload Identity, IMDSv2, PrivateLink, and KMS/Key Vault',
  'Apply retrieval-time ACL filtering, PII redaction, and human approval for AI/RAG/MCP tools',
  'Emit structured, tamper-evident security audit logs with zero plaintext secrets or PII',
  'Test red-team/purple-team scenarios mapped to MITRE ATT&CK identity & API tactics',
  'Monitor detections for credential anomalies, bulk exports, and privilege changes',
  'Maintain immutable backups and practice incident containment & RCA tabletop drills',
  'Track cryptographic inventory and plan Post-Quantum (NIST FIPS 203–205) agility',
];

export const cyberStandards: CyberStandard[] = [
  { name: 'MITRE ATT&CK', authority: 'MITRE', purpose: 'Global knowledge base of adversary tactics & techniques', url: 'https://attack.mitre.org/' },
  { name: 'NIST CSF 2.0', authority: 'NIST', purpose: 'Govern, Identify, Protect, Detect, Respond, Recover', url: 'https://www.nist.gov/cyberframework' },
  { name: 'NIST SP 800-207', authority: 'NIST', purpose: 'Zero Trust Architecture standard', url: 'https://csrc.nist.gov/publications/detail/sp/800-207/final' },
  { name: 'OWASP Top 10 / API / LLM', authority: 'OWASP', purpose: 'Web, API, and GenAI application risk benchmarks', url: 'https://owasp.org/' },
  { name: 'SLSA & NIST SSDF', authority: 'OpenSSF / NIST', purpose: 'Software supply-chain integrity & secure SDLC', url: 'https://slsa.dev/' },
  { name: 'CISA KEV Catalog', authority: 'CISA', purpose: 'Known Exploited Vulnerabilities for risk-based patching', url: 'https://www.cisa.gov/known-exploited-vulnerabilities-catalog' },
  { name: 'NIST PQC (FIPS 203–205)', authority: 'NIST', purpose: 'Post-quantum cryptography standards (ML-KEM, ML-DSA, SLH-DSA)', url: 'https://csrc.nist.gov/projects/post-quantum-cryptography' },
  { name: 'CERT-In Directions', authority: 'CERT-In (India)', purpose: 'Cybersecurity incident reporting & log retention rules', url: 'https://www.cert-in.org.in/' },
];
