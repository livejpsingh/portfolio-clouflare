export type SpecialtyGroup =
  | 'AI & Data'
  | 'Product & Care'
  | 'Industry & Security'
  | 'Regulation';

export interface PharmacyGuide {
  title: string;
  tag: string;
  description: string;
  mdPath: string;
  sourcesUrl?: string;
}

export interface PharmacySpecialty {
  name: string;
  group: SpecialtyGroup;
  description: string;
  mdPath: string;
  sourcesUrl: string;
}

export type DomainTierKey = 'all' | 'tier1' | 'tier2';

export interface DomainSubject {
  num: string;
  subject: string;
  tier: Exclude<DomainTierKey, 'all'>;
  why?: string;
  keyPoints: string;
}

export const tier1Subjects: DomainSubject[] = [
  {
    num: '#25',
    subject: 'Pharmaceutical Informatics & AI',
    tier: 'tier1',
    why: 'Your #1 core domain. Bridges clinical pharmacy with APIs, interoperability, and AI.',
    keyPoints:
      'Standards: HL7 FHIR (MedicationRequest, MedicationDispense, Patient), NCPDP SCRIPT (e-prescribing), NDC, RxNorm, SNOMED CT, ICD-10-CM. AI: BioNLP/RAG for clinical guidelines, automated prior authorization, and drug-interaction LLM guardrails.',
  },
  {
    num: '#17',
    subject: 'Pharmacy Law & FDA Regulatory',
    tier: 'tier1',
    why: 'Defines non-negotiable access controls, encryption, and audit trails.',
    keyPoints:
      'US: HIPAA (PHI encryption, RBAC, audit logging), 21 CFR Part 11 (e-signatures, immutable audit trails), DEA Controlled Substances (Schedule II–V, EPCS 2FA signing), NPI & DEA validation, DSCSA track-and-trace serialization. India/Global: CDSCO, ABDM, GDPR.',
  },
  {
    num: '#18',
    subject: 'Pharmacovigilance (Drug Safety)',
    tier: 'tier1',
    why: 'High-volume workflow software for adverse event (AE) intake and signal detection.',
    keyPoints:
      'Workflows: AE / SAE intake, triage, duplicate detection, follow-up. Standards: MedDRA coding hierarchy, E2B(R3) XML reporting to FDA FAERS / EMA EudraVigilance, signal detection (proportional reporting ratios).',
  },
  {
    num: '#20',
    subject: 'Quality Assurance (GxP / CSV)',
    tier: 'tier1',
    why: 'Determines how you write tests, manage CI/CD, and deploy regulated code.',
    keyPoints:
      'Frameworks: GxP (GMP, GCP, GLP), CSV & CSA (Computer Software Assurance), GAMP 5. SDLC Controls: IQ/OQ/PQ qualification, strict change control, Requirement Traceability Matrices (RTM), and release sign-offs.',
  },
  {
    num: '#22',
    subject: 'Pharmacoeconomics / HEOR',
    tier: 'tier1',
    why: 'Drives PBM billing, insurance claims, formulary tiers, and cross-sell logic.',
    keyPoints:
      'Billing: Prior Authorization (PA), Step Therapy, Quantity Limits, Tiered Formularies (Tier 1–4 copays/coinsurance), deductible tracking, Days Supply. Analytics: RWE, claims adjudication, QALY, cost-effectiveness modeling.',
  },
  {
    num: '#8',
    subject: 'Pharmacology',
    tier: 'tier1',
    why: 'Powers Clinical Decision Support (CDS) and safety-check engines.',
    keyPoints:
      'Rule-Engine Triggers: Mechanism of Action (high level), therapeutic classes, Drug-Drug Interactions (DDI), Drug-Allergy cross-reactivity, contraindications, black box warnings, and duplicate therapy checks.',
  },
  {
    num: '#16',
    subject: 'Pharmacotherapy',
    tier: 'tier1',
    why: 'Maps diagnoses to valid treatment protocols and dosing validation.',
    keyPoints:
      'Product Rules: First-line vs. second-line therapies, chronic care pathways (diabetes, hypertension, oncology), min/max daily dose checks, and adherence tracking (PDC — Proportion of Days Covered).',
  },
];

export const tier2Subjects: DomainSubject[] = [
  {
    num: '#24',
    subject: 'Pharmaceutical Management',
    tier: 'tier2',
    keyPoints:
      'Inventory & supply chain: FIFO/FEFO (First-Expired, First-Out), lot/batch expiry tracking, cold-chain IoT temperature alerts, reorder thresholds, and fulfillment SLAs.',
  },
  {
    num: '#21',
    subject: 'Biostatistics',
    tier: 'tier2',
    keyPoints:
      'Dashboard & ML metrics: p-values, confidence intervals, odds ratios/relative risk, sensitivity vs. specificity (tuning AI alerts to avoid fatigue), Kaplan-Meier curves, CDISC (SDTM, ADaM).',
  },
  {
    num: '#11',
    subject: 'Pharmacokinetics (PK)',
    tier: 'tier2',
    keyPoints:
      'ADME: half-life (t₁/₂), bioavailability, steady state, and renal/hepatic dosing adjustments (e.g., triggering alerts when eGFR/creatinine clearance drops).',
  },
  {
    num: '#15',
    subject: 'Pharmacogenomics (PGx)',
    tier: 'tier2',
    keyPoints:
      'Precision medicine: mapping genetic biomarkers/variants (e.g., CYP2D6 poor metabolizers) to drug efficacy or toxicity flags inside EHR/CDS systems.',
  },
  {
    num: '#9',
    subject: 'Pharmaceutics',
    tier: 'tier2',
    keyPoints:
      'Product data modeling: dosage forms (tablet, capsule, IV, ER), routes (PO, IV, SC, topical), strengths, and unit conversions (mg, mcg, mL, IU) to prevent 10×/1000× dosing bugs.',
  },
  {
    num: '#19',
    subject: 'Industrial Pharmacy',
    tier: 'tier2',
    keyPoints:
      'Manufacturing IT: MES, eBMR (electronic Batch Manufacturing Records), batch genealogy, deviation/CAPA workflows, and serialization packaging lines.',
  },
  {
    num: '#12',
    subject: 'Toxicology',
    tier: 'tier2',
    keyPoints:
      'Safety alerts: overdose thresholds, max cumulative lifetime doses (e.g., acetaminophen/chemo caps), narrow therapeutic index drugs (warfarin/digoxin), and teratogenicity flags.',
  },
];

export const excludedAcademicSummary = [
  'Organic Chemistry (#5), Medicinal Chemistry (#7), Pharmacognosy (#13) — wet-lab / R&D botany, zero day-to-day ROI for pharmacy portals or enterprise AI delivery.',
  'Anatomy (#1), Physiology (#2), Pathophysiology (#3), Biochemistry (#4), Microbiology (#6), Analysis (#10), Biotech (#14), Research Methodology (#23) — basic terminology/lab-code literacy only when reading JSON payloads or lab panels.',
  'University admissions, tuition comparisons & academic exam posters — removed to keep this page strictly focused on FDE product-to-delivery execution.',
];

export const domainExecutionPath = [
  {
    step: '01',
    title: 'Lock Down Data Standards (#25)',
    detail:
      'Map Patient → Condition (ICD-10) → MedicationRequest (RxNorm/NDC) → Prior Auth / Claim (HEOR) → MedicationDispense (FEFO/DSCSA).',
  },
  {
    step: '02',
    title: 'Master the Guardrails (#17, #18, #20)',
    detail:
      'Build HIPAA, 21 CFR Part 11, and GxP/CSV compliant APIs: immutable audit trails, e-signatures, RBAC, and DEA/NPI validation.',
  },
  {
    step: '03',
    title: 'Deliver Clinical & Business AI (#8, #11, #16, #22)',
    detail:
      'Implement decision tables, DDI severity engines, renal dosing checks, adherence (PDC), and measurable ROI reporting.',
  },
];

/**
 * Curated high-ROI specializations aligned with FDE, AI, Data, Security & Product delivery.
 */
export const fdePharmacySpecialties: PharmacySpecialty[] = [
  {
    name: 'AI in Drug Discovery',
    group: 'AI & Data',
    description: 'BioNLP, target identification, and applied AI workflows.',
    mdPath: '/pharmacy/USA Pharmacy Specializations/AI in Drug Discovery/README.md',
    sourcesUrl: '/pharmacy/USA Pharmacy Specializations/AI in Drug Discovery/sources.html',
  },
  {
    name: 'Computational Pharmacology',
    group: 'AI & Data',
    description: 'Data-driven modeling of drug action and clinical signal patterns.',
    mdPath: '/pharmacy/USA Pharmacy Specializations/Computational Pharmacology/README.md',
    sourcesUrl: '/pharmacy/USA Pharmacy Specializations/Computational Pharmacology/sources.html',
  },
  {
    name: 'Pharmacometrics',
    group: 'AI & Data',
    description: 'Quantitative exposure–response models for dosing decision support.',
    mdPath: '/pharmacy/USA Pharmacy Specializations/Pharmacometrics/README.md',
    sourcesUrl: '/pharmacy/USA Pharmacy Specializations/Pharmacometrics/sources.html',
  },
  {
    name: 'Real-World Evidence',
    group: 'AI & Data',
    description: 'Claims & EHR analytics pipelines informing payer and clinical policy.',
    mdPath: '/pharmacy/USA Pharmacy Specializations/Real-World Evidence/README.md',
    sourcesUrl: '/pharmacy/USA Pharmacy Specializations/Real-World Evidence/sources.html',
  },
  {
    name: 'Digital Therapeutics',
    group: 'Product & Care',
    description: 'Regulated software-as-a-medical-device (SaMD) and patient interventions.',
    mdPath: '/pharmacy/USA Pharmacy Specializations/Digital Therapeutics/README.md',
    sourcesUrl: '/pharmacy/USA Pharmacy Specializations/Digital Therapeutics/sources.html',
  },
  {
    name: 'Healthcare Product Management',
    group: 'Product & Care',
    description: 'Translating clinical needs, compliance gates, and ROI into shipped products.',
    mdPath: '/pharmacy/USA Pharmacy Specializations/Healthcare Product Management/README.md',
    sourcesUrl: '/pharmacy/USA Pharmacy Specializations/Healthcare Product Management/sources.html',
  },
  {
    name: 'Pharmaceutical Automation',
    group: 'Industry & Security',
    description: 'Workflow orchestration, fulfillment SLAs, and reliable batch operations.',
    mdPath: '/pharmacy/USA Pharmacy Specializations/Pharmaceutical Automation/README.md',
    sourcesUrl: '/pharmacy/USA Pharmacy Specializations/Pharmaceutical Automation/sources.html',
  },
  {
    name: 'Pharmaceutical Cybersecurity',
    group: 'Industry & Security',
    description: 'Zero-trust PHI protection, audit logging, and supply-chain security.',
    mdPath: '/pharmacy/USA Pharmacy Specializations/Pharmaceutical Cybersecurity/README.md',
    sourcesUrl: '/pharmacy/USA Pharmacy Specializations/Pharmaceutical Cybersecurity/sources.html',
  },
  {
    name: 'Regulatory Intelligence',
    group: 'Regulation',
    description: 'Tracking FDA, CDSCO, and global rules that govern release approvals.',
    mdPath: '/pharmacy/USA Pharmacy Specializations/Regulatory Intelligence/README.md',
    sourcesUrl: '/pharmacy/USA Pharmacy Specializations/Regulatory Intelligence/sources.html',
  },
  {
    name: 'Pharmaceutical IP',
    group: 'Industry & Security',
    description: 'Patent exclusivity, licensing constraints, and commercialization strategy.',
    mdPath: '/pharmacy/USA Pharmacy Specializations/Pharmaceutical IP/README.md',
    sourcesUrl: '/pharmacy/USA Pharmacy Specializations/Pharmaceutical IP/sources.html',
  },
];

export const medicalDeviceGuides: PharmacyGuide[] = [
  {
    tag: 'OVERVIEW',
    title: 'Medical Device Regulation Overview',
    description: 'Introduction to the regulated MedTech delivery reference library.',
    mdPath: '/pharmacy/Medical Device Regulation/README.md',
    sourcesUrl: '/pharmacy/Medical Device Regulation/sources/index.html',
  },
  {
    tag: 'PLAYBOOK',
    title: 'Business & Regulatory Playbook',
    description: 'Commercial and regulatory considerations for regulated delivery.',
    mdPath: '/pharmacy/Medical Device Regulation/01-business-and-regulatory-playbook.md',
  },
  {
    tag: 'CONTROLS',
    title: 'Lifecycle Controls',
    description: 'End-to-end controls from design through post-market surveillance.',
    mdPath: '/pharmacy/Medical Device Regulation/02-lifecycle-controls.md',
  },
  {
    tag: 'PHARMACY',
    title: 'Pharmacy & Care Delivery',
    description: 'Where medical devices intersect with pharmacy workflows and EHRs.',
    mdPath: '/pharmacy/Medical Device Regulation/03-pharmacy-and-care-delivery.md',
  },
  {
    tag: 'QUALITY',
    title: 'Engineering, Quality & Risk',
    description: 'QMS, design controls, traceability, and risk management practices.',
    mdPath: '/pharmacy/Medical Device Regulation/04-engineering-quality-and-risk.md',
  },
  {
    tag: 'US FDA',
    title: 'U.S. Regulatory Framework',
    description: 'Core FDA pathways, classification, and compliance expectations.',
    mdPath: '/pharmacy/Medical Device Regulation/05-us-regulatory-framework.md',
  },
  {
    tag: 'CHECKLISTS',
    title: 'Templates & Checklists',
    description: 'Practical templates and release compliance checklists for teams.',
    mdPath: '/pharmacy/Medical Device Regulation/06-templates-and-checklists.md',
  },
];

export const pharmacyBusinessRoadmap = {
  id: 'career-roadmap',
  title: 'Global Pharma Business & Career Problem Roadmap',
  tag: 'Interactive Business Studio',
  description:
    'Map real pharmaceutical business bottlenecks, industry roles, enterprise workflows, and end-to-end solution opportunities.',
  src: '/pharmacy/career/global-pharma-career-roadmap.html',
};

export const specialtyCategories: ('All areas' | SpecialtyGroup)[] = [
  'All areas',
  'AI & Data',
  'Product & Care',
  'Industry & Security',
  'Regulation',
];
