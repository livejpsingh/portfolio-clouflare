export interface LegalRow {
  col1: string;
  col2: string;
  col3?: string;
}

export interface ChecklistGroup {
  id: string;
  title: string;
  items: string[];
}

export interface ReferenceSource {
  authority: string;
  label: string;
  url: string;
}

export const ipCategories: LegalRow[] = [
  { col1: 'Copyright', col2: 'Source code, object code, documentation, original graphics and other creative expression' },
  { col1: 'Patent', col2: 'Eligible technical inventions and innovations' },
  { col1: 'Trademark', col2: 'Software names, logos and brand identity' },
  { col1: 'Trade secret', col2: 'Confidential algorithms, business logic, proprietary processes and technical information' },
  { col1: 'Industrial design', col2: 'Eligible visual designs and aesthetic features' },
  { col1: 'Database rights', col2: 'Original database structures and, in certain jurisdictions, qualifying database investments' },
  { col1: 'Contractual IP rights', col2: 'Ownership, licensing, usage, distribution and commercialization rights' },
  { col1: 'Domain names', col2: 'Online brand identity, subject to trademark and domain dispute rules' },
];

export const indianLawsMaster: LegalRow[] = [
  { col1: 'Copyright Act, 1957', col2: 'Software ownership, copying, licensing and distribution' },
  { col1: 'Copyright Rules, 2013, as amended', col2: 'Copyright registration and procedures' },
  { col1: 'Patents Act, 1970', col2: 'Patentable technical inventions' },
  { col1: 'Patents Rules, 2003, as amended', col2: 'Patent applications and prosecution' },
  { col1: 'Trade Marks Act, 1999', col2: 'Product names, logos and branding' },
  { col1: 'Trade Marks Rules, 2017', col2: 'Trademark registration and procedures' },
  { col1: 'Designs Act, 2000', col2: 'Eligible visual and industrial designs' },
  { col1: 'Indian Contract Act, 1872', col2: 'Software contracts, NDA, MSA and SLA' },
  { col1: 'Information Technology Act, 2000', col2: 'Electronic transactions, cybersecurity and digital contracts' },
  { col1: 'Digital Personal Data Protection Act, 2023', col2: 'Digital personal data processing' },
  { col1: 'Digital Personal Data Protection Rules, 2025', col2: 'Data protection implementation' },
  { col1: 'IT Rules, 2021, as amended', col2: 'Applicable intermediary and digital platform obligations' },
  { col1: 'CERT-In Directions, 2022', col2: 'Applicable cybersecurity reporting and recordkeeping' },
  { col1: 'Specific Relief Act, 1963', col2: 'Injunctions and contractual remedies' },
  { col1: 'Arbitration and Conciliation Act, 1996', col2: 'Domestic and international dispute resolution' },
  { col1: 'Commercial Courts Act, 2015', col2: 'Commercial and IP litigation' },
  { col1: 'Bharatiya Sakshya Adhiniyam, 2023', col2: 'Electronic records and evidence' },
  { col1: 'Consumer Protection Act, 2019', col2: 'Consumer-facing software and services' },
  { col1: 'Consumer Protection (E-Commerce) Rules, 2020', col2: 'Applicable online commerce platforms' },
  { col1: 'Competition Act, 2002', col2: 'Anti-competitive licensing and business practices' },
  { col1: 'Companies Act, 2013', col2: 'Corporate governance and IP transactions' },
  { col1: 'Foreign Exchange Management Act, 1999', col2: 'International payments and transactions' },
  { col1: 'Foreign Trade (Development and Regulation) Act, 1992', col2: 'Export controls and restricted technology' },
  { col1: 'Income Tax Act and applicable tax rules', col2: 'Software income, royalties and international taxation' },
  { col1: 'CGST and IGST Acts, 2017', col2: 'Software services, licensing and exports' },
  { col1: 'Applicable employment and labour laws', col2: 'Employee obligations and employment relationships' },
  { col1: 'Semiconductor Integrated Circuits Layout-Design Act, 2000', col2: 'Specialized semiconductor and embedded technology' },
];

export const copyrightSections: LegalRow[] = [
  { col1: '2(d)', col2: 'Author', col3: 'Identification of the creator' },
  { col1: '2(ffc)', col2: 'Computer programme', col3: 'Legal definition of software' },
  { col1: '2(o)', col2: 'Literary work', col3: 'Includes computer programs and databases' },
  { col1: '13', col2: 'Copyright protection', col3: 'Original software works' },
  { col1: '14', col2: 'Exclusive rights', col3: 'Copying, adaptation, distribution and licensing' },
  { col1: '15', col2: 'Copyright and design overlap', col3: 'Applicable visual designs' },
  { col1: '17', col2: 'First ownership', col3: 'Developer and employer ownership' },
  { col1: '18', col2: 'Assignment', col3: 'Transfer of copyright' },
  { col1: '19', col2: 'Assignment requirements', col3: 'Written IP transfer agreement' },
  { col1: '19A', col2: 'Assignment disputes', col3: 'Disputes regarding transferred rights' },
  { col1: '22', col2: 'Copyright duration', col3: "Generally author's lifetime plus 60 years" },
  { col1: '40', col2: 'International copyright', col3: 'Extension of protection to foreign works' },
  { col1: '44–48', col2: 'Copyright registration', col3: 'Registration and evidentiary provisions' },
  { col1: '51', col2: 'Infringement', col3: 'Unauthorized use and copying' },
  { col1: '52', col2: 'Exceptions', col3: 'Certain permitted software activities' },
  { col1: '55', col2: 'Civil remedies', col3: 'Injunctions, damages and other relief' },
  { col1: '57', col2: 'Moral rights', col3: 'Authorship and integrity rights' },
  { col1: '62', col2: 'Jurisdiction', col3: 'Copyright litigation' },
  { col1: '63', col2: 'Criminal infringement', col3: 'Knowing infringement or abetment' },
  { col1: '63B', col2: 'Infringing software', col3: 'Knowing use of unauthorized software copies' },
  { col1: '65A', col2: 'Technological protection', col3: 'Protection against certain circumvention' },
  { col1: '65B', col2: 'Rights management information', col3: 'Protection of copyright-related information' },
  { col1: '69', col2: 'Company offences', col3: 'Corporate and responsible-person liability' },
];

export const softwareAssets: LegalRow[] = [
  { col1: 'Application code', col2: 'Frontend, backend, mobile and desktop code' },
  { col1: 'Database assets', col2: 'Original schemas, queries and compilations' },
  { col1: 'UI/UX assets', col2: 'Original icons, illustrations and screen designs' },
  { col1: 'Documentation', col2: 'SRS, BRD, HLD, LLD and user manuals' },
  { col1: 'DevOps assets', col2: 'Scripts, infrastructure code and pipelines' },
  { col1: 'Testing assets', col2: 'Test scripts, automation and original test cases' },
  { col1: 'AI assets', col2: 'Eligible model-related code and original materials' },
  { col1: 'Integration assets', col2: 'SDKs, API implementation and connectors' },
];

export const ownershipScenarios: LegalRow[] = [
  { col1: 'Employee develops software within employment duties', col2: 'Employer, unless agreed otherwise' },
  { col1: 'Freelancer develops software', col2: 'Generally freelancer, unless validly assigned' },
  { col1: 'Independent consultant develops software', col2: 'Generally consultant, subject to contract' },
  { col1: 'Customer pays an IT company for development', col2: 'Depends on the IP provisions in the contract' },
  { col1: 'Subcontractor develops a module', col2: 'Requires review of subcontractor ownership and assignment' },
  { col1: 'Developer creates independent personal software', col2: 'Depends on employment terms and circumstances' },
  { col1: 'Multiple developers jointly create software', col2: 'Joint authorship may arise' },
  { col1: 'Company uses open-source software', col2: 'Original rights holders retain their rights' },
  { col1: 'Company licenses commercial software', col2: 'Licensor retains ownership unless expressly transferred' },
  { col1: 'AI-generated software', col2: 'Depends on human contribution, applicable law and tool terms' },
];

export const assignmentRequirements: string[] = [
  'Identification of the software and deliverables.',
  'Specific rights being transferred.',
  'Written agreement signed by the assignor or authorized representative.',
  'Geographic territory.',
  'Duration of assignment.',
  'Consideration and applicable royalty terms.',
  'Modification and commercialization rights.',
  'Future versions and enhancements.',
  'Transfer and sublicensing rights.',
  'Treatment of pre-existing intellectual property.',
  'Effective date and conditions of transfer.',
];

export const sdlcLegalFramework: { step: string; title: string; detail: string }[] = [
  { step: '01', title: 'Presales & discovery', detail: 'NDA, confidentiality, RFP and proposal ownership' },
  { step: '02', title: 'Contract execution', detail: 'MSA, SOW, IP ownership, DPA and commercial terms' },
  { step: '03', title: 'Requirements & design', detail: 'Customer materials, design ownership and patent assessment' },
  { step: '04', title: 'Development', detail: 'Employee IP, contractor assignment and code licensing' },
  { step: '05', title: 'Integration', detail: 'Third-party APIs, SDKs, cloud and open-source licenses' },
  { step: '06', title: 'Testing & security', detail: 'Test data rights, privacy, vulnerability and license checks' },
  { step: '07', title: 'Release approval', detail: 'IP clearance, SBOM and contractual compliance' },
  { step: '08', title: 'Deployment & delivery', detail: 'Acceptance, licensing, source-code handover and assignment' },
  { step: '09', title: 'Support & maintenance', detail: 'SLA, updates, enhancements and ongoing compliance' },
  { step: '10', title: 'Termination & exit', detail: 'Data return, deletion, access revocation and surviving rights' },
];

export const employeeContracts: LegalRow[] = [
  { col1: 'Employment Agreement', col2: 'Employment terms and responsibilities' },
  { col1: 'Employee IP Assignment Agreement', col2: 'Ownership of work-related inventions and software' },
  { col1: 'NDA', col2: 'Confidential information protection' },
  { col1: 'Proprietary Information and Inventions Agreement (PIIA)', col2: 'IP and invention ownership' },
  { col1: 'Independent Contractor Agreement', col2: 'Freelancer and consultant engagement' },
  { col1: 'Work Product Assignment Agreement', col2: 'Transfer of contractor-created IP' },
  { col1: 'Acceptable Use Agreement', col2: 'Company systems and resources' },
  { col1: 'Remote Working Agreement', col2: 'Remote access and security obligations' },
  { col1: 'Employee Exit Declaration', col2: 'Return of assets and continuing confidentiality' },
  { col1: 'Conflict of Interest Declaration', col2: 'Outside projects and competing interests' },
];

export const customerContracts: LegalRow[] = [
  { col1: 'NDA', col2: 'Non-Disclosure Agreement' },
  { col1: 'MSA', col2: 'Master Services Agreement' },
  { col1: 'SOW', col2: 'Statement of Work' },
  { col1: 'SLA', col2: 'Service Level Agreement' },
  { col1: 'DPA', col2: 'Data Processing Agreement' },
  { col1: 'IPAA', col2: 'Intellectual Property Assignment Agreement' },
  { col1: 'EULA', col2: 'End User License Agreement' },
  { col1: 'Software License Agreement', col2: 'Permitted software usage' },
  { col1: 'SaaS Agreement', col2: 'Subscription-based software services' },
  { col1: 'Software Development Agreement', col2: 'Custom development obligations' },
  { col1: 'Technology Transfer Agreement', col2: 'Transfer of technology and associated rights' },
  { col1: 'Source Code Escrow Agreement', col2: 'Conditional access to source code' },
  { col1: 'AMC', col2: 'Annual Maintenance Contract' },
  { col1: 'Support Agreement', col2: 'Technical support obligations' },
  { col1: 'Change Request Agreement', col2: 'Scope, schedule and cost modifications' },
  { col1: 'UAT Acceptance Agreement', col2: 'Customer acceptance of deliverables' },
  { col1: 'Cloud Services Agreement', col2: 'Hosting and cloud infrastructure' },
  { col1: 'API License Agreement', col2: 'API usage and integration rights' },
  { col1: 'OEM Agreement', col2: 'Software integration into another product' },
  { col1: 'Reseller Agreement', col2: 'Software resale rights' },
  { col1: 'Distribution Agreement', col2: 'Market distribution rights' },
  { col1: 'White Label Agreement', col2: 'Rebranding and resale rights' },
  { col1: 'Subcontracting Agreement', col2: 'Outsourced development responsibilities' },
  { col1: 'Joint Development Agreement', col2: 'Collaborative development and IP ownership' },
  { col1: 'Exit and Transition Agreement', col2: 'Migration, termination and handover' },
];

export const contractReviewClauses: LegalRow[] = [
  { col1: 'Scope of work', col2: 'Deliverables, exclusions and responsibilities' },
  { col1: 'Background IP', col2: 'Ownership of existing tools and frameworks' },
  { col1: 'Foreground IP', col2: 'Ownership of newly developed software' },
  { col1: 'Third-party IP', col2: 'External software and dependencies' },
  { col1: 'IP assignment', col2: 'Scope, territory, duration and transfer conditions' },
  { col1: 'License grant', col2: 'Users, devices, environments and permitted uses' },
  { col1: 'Exclusivity', col2: 'Exclusive or non-exclusive rights' },
  { col1: 'Source code', col2: 'Delivery, ownership and access' },
  { col1: 'Reusable components', col2: 'Vendor rights to reuse generic components' },
  { col1: 'Derivative works', col2: 'Rights to modify and extend software' },
  { col1: 'Improvements', col2: 'Ownership of future enhancements' },
  { col1: 'Open-source software', col2: 'Permitted licenses and disclosure obligations' },
  { col1: 'AI-generated code', col2: 'Permitted tools and provenance requirements' },
  { col1: 'Confidentiality', col2: 'Protection and permitted disclosure' },
  { col1: 'Data ownership', col2: 'Control, access and permitted processing' },
  { col1: 'Data protection', col2: 'Privacy responsibilities and cross-border transfers' },
  { col1: 'Information security', col2: 'Security standards and incident reporting' },
  { col1: 'Subcontracting', col2: 'Approval and flow-down obligations' },
  { col1: 'Acceptance criteria', col2: 'Testing and sign-off procedures' },
  { col1: 'Payment milestones', col2: 'Payment and ownership-transfer relationship' },
  { col1: 'Warranty', col2: 'Performance and IP non-infringement commitments' },
  { col1: 'Indemnification', col2: 'Third-party IP and other claims' },
  { col1: 'Limitation of liability', col2: 'Liability caps and exclusions' },
  { col1: 'Audit rights', col2: 'License and compliance verification' },
  { col1: 'Escrow', col2: 'Source-code release conditions' },
  { col1: 'Business continuity', col2: 'Disaster recovery and service availability' },
  { col1: 'Termination', col2: 'Exit rights and obligations' },
  { col1: 'Data deletion', col2: 'Return and deletion of customer information' },
  { col1: 'Governing law', col2: 'Applicable national or state law' },
  { col1: 'Jurisdiction', col2: 'Courts authorized to hear disputes' },
  { col1: 'Arbitration', col2: 'Seat, rules and dispute resolution' },
  { col1: 'Export controls', col2: 'Restricted countries, parties and technologies' },
  { col1: 'Survival', col2: 'Rights and obligations continuing after termination' },
  { col1: 'Force majeure', col2: 'Treatment of extraordinary events' },
];

export const ossLicenses: LegalRow[] = [
  { col1: 'MIT', col2: 'Permissive', col3: 'Retain required copyright and license notices' },
  { col1: 'BSD 2-Clause', col2: 'Permissive', col3: 'Retain required notices' },
  { col1: 'BSD 3-Clause', col2: 'Permissive', col3: 'Notices and non-endorsement condition' },
  { col1: 'Apache 2.0', col2: 'Permissive', col3: 'Notices, change disclosures, patent grant (compatible with GPL v3, NOT GPL v2-only)' },
  { col1: 'GPL v2', col2: 'Strong copyleft', col3: 'Corresponding source obligations when distributing covered software; incompatible with Apache 2.0' },
  { col1: 'GPL v3', col2: 'Strong copyleft', col3: 'Source obligations, anti-tivoization, and explicit patent provisions' },
  { col1: 'LGPL (v2.1 / v3)', col2: 'Weak copyleft', col3: 'Library source obligations; static linking triggers stricter compliance than dynamic linking' },
  { col1: 'AGPL v3', col2: 'Network copyleft', col3: 'Source-access obligations triggered by network/SaaS interaction, not just binary distribution' },
  { col1: 'MPL 2.0', col2: 'File-level copyleft', col3: 'Source availability for modified covered files when distributed' },
  { col1: 'EPL 2.0', col2: 'Weak copyleft', col3: 'Applicable source and distribution conditions (with optional secondary-license compatibility)' },
  { col1: 'ISC', col2: 'Permissive', col3: 'Copyright and permission notices' },
  { col1: 'Unlicense', col2: 'Public-domain-style', col3: 'Review jurisdiction-specific legal effect (e.g., moral rights in EU/India)' },
  { col1: 'SSPL / BSL / BUSL (Non-OSI)', col2: 'Source-available', col3: 'NOT open source — review commercial SaaS restrictions and conversion dates with legal' },
];

export const ossChecklistItems: string[] = [
  'Prepare a Software Bill of Materials (SBOM).',
  'Identify direct and transitive dependencies.',
  'Identify the exact license and version of every component.',
  'Check compatibility with customer contracts.',
  'Review copyleft and network-use obligations.',
  'Maintain copyright and attribution notices.',
  'Identify modified open-source components.',
  'Review patent and redistribution conditions.',
  'Prepare required source-code disclosures.',
  'Review commercial and source-available dependencies separately.',
  'Obtain approval for restricted licenses.',
  'Retain license scan and approval evidence.',
];

export const patentSections: LegalRow[] = [
  { col1: '2(1)(j)', col2: 'Definition of invention' },
  { col1: '2(1)(ja)', col2: 'Inventive step' },
  { col1: '3(k)', col2: 'Software-related exclusions' },
  { col1: '6', col2: 'Persons entitled to apply' },
  { col1: '10', col2: 'Patent specification' },
  { col1: '39', col2: 'Restrictions on foreign patent filing by Indian residents' },
  { col1: '48', col2: "Patent holder's exclusive rights" },
  { col1: '53', col2: 'Patent term, generally 20 years' },
  { col1: '64', col2: 'Patent revocation' },
  { col1: '68', col2: 'Written patent assignments and licenses' },
  { col1: '104–108', col2: 'Infringement proceedings and remedies' },
];

export const trademarkDesignProvisions: LegalRow[] = [
  { col1: 'Trademark registration', col2: 'Trade Marks Act, Sections 9 and 11' },
  { col1: 'Trademark ownership rights', col2: 'Section 28' },
  { col1: 'Trademark infringement', col2: 'Section 29' },
  { col1: 'Passing off', col2: 'Section 27(2)' },
  { col1: 'Trademark remedies', col2: 'Sections 134 and 135' },
  { col1: 'Industrial design registration', col2: 'Designs Act, Section 4' },
  { col1: 'Registered design protection', col2: 'Section 11' },
  { col1: 'Design piracy', col2: 'Section 22' },
  { col1: 'Confidential information', col2: 'Contract and breach-of-confidence principles' },
  { col1: 'Restrictive agreements', col2: 'Indian Contract Act, Section 27' },
];

export const globalTreaties: LegalRow[] = [
  { col1: 'Berne Convention, 1886', col2: 'International copyright recognition' },
  { col1: 'Paris Convention, 1883', col2: 'Industrial property and priority rights' },
  { col1: 'TRIPS Agreement, 1994', col2: 'International minimum IP protection standards' },
  { col1: 'WIPO Copyright Treaty, 1996', col2: 'Digital copyright and computer programs' },
  { col1: 'Patent Cooperation Treaty (PCT)', col2: 'International patent application process' },
  { col1: 'Madrid Protocol', col2: 'International trademark registration mechanism' },
  { col1: 'Budapest Convention on Cybercrime', col2: 'International cybercrime framework in participating jurisdictions' },
];

export const countryLaws: LegalRow[] = [
  { col1: 'India', col2: 'Copyright Act 1957, Patents Act 1970, Trade Marks Act 1999' },
  { col1: 'United States', col2: 'Copyright Act, 17 USC; Patent Act, 35 USC; Lanham Act; DMCA; Defend Trade Secrets Act' },
  { col1: 'European Union', col2: 'Software Directive 2009/24/EC; Database Directive 96/9/EC; Copyright Directive 2019/790; Trade Secrets Directive 2016/943' },
  { col1: 'United Kingdom', col2: 'Copyright, Designs and Patents Act 1988; Patents Act 1977; Trade Marks Act 1994' },
  { col1: 'Canada', col2: 'Copyright Act; Patent Act; Trademarks Act' },
  { col1: 'Australia', col2: 'Copyright Act 1968; Patents Act 1990; Trade Marks Act 1995' },
  { col1: 'Singapore', col2: 'Copyright Act 2021; Patents Act; Trade Marks Act' },
  { col1: 'China', col2: 'Copyright Law; Patent Law; Trademark Law; Anti-Unfair Competition Law; Cybersecurity & Data Security Laws' },
  { col1: 'Japan', col2: 'Copyright Act; Patent Act; Trademark Act; Unfair Competition Prevention Act' },
  { col1: 'UAE', col2: 'Federal Decree-Law No. 38 of 2021 (Copyright); No. 11 of 2021 (Industrial Property/Patents); No. 36 of 2021 (Trademarks)' },
  { col1: 'Saudi Arabia', col2: 'Copyright Law; Law of Patents, Layout-Designs & Plant Varieties; Trademark Law (GCC)' },
  { col1: 'Brazil', col2: 'Software Law 9,609/1998; Copyright Law 9,610/1998' },
];

export const globalPrivacyCyberLaws: LegalRow[] = [
  { col1: 'India DPDP Act, 2023', col2: 'Digital personal data' },
  { col1: 'India DPDP Rules, 2025', col2: 'Data protection implementation' },
  { col1: 'EU GDPR', col2: 'Personal data within its territorial scope' },
  { col1: 'UK GDPR and Data Protection Act 2018', col2: 'UK personal data' },
  { col1: 'California CCPA/CPRA', col2: 'Qualifying businesses processing California consumer data' },
  { col1: 'US HIPAA', col2: 'Applicable healthcare information' },
  { col1: 'US COPPA', col2: 'Covered online services involving children under 13' },
  { col1: 'Canada PIPEDA', col2: 'Applicable commercial personal data processing' },
  { col1: 'Brazil LGPD', col2: 'Brazilian data protection' },
  { col1: 'Singapore PDPA', col2: 'Personal data protection' },
  { col1: 'Australia Privacy Act 1988', col2: 'Applicable personal information processing' },
  { col1: 'China PIPL', col2: 'Personal information processing' },
  { col1: 'UAE PDPL', col2: 'Applicable UAE personal data' },
  { col1: 'EU NIS2 Directive', col2: 'Cybersecurity for covered entities' },
  { col1: 'EU Cyber Resilience Act', col2: 'Covered products with digital elements' },
  { col1: 'EU Digital Services Act', col2: 'Applicable online intermediary services' },
  { col1: 'EU Digital Operational Resilience Act', col2: 'Financial-sector digital resilience (DORA)' },
  { col1: 'EU AI Act', col2: 'Applicable AI systems and providers (risk-based phased obligations)' },
  { col1: 'EU Accessibility Act / US ADA & Section 508', col2: 'Digital accessibility standards (WCAG 2.1/2.2 AA) for covered software & public services' },
  { col1: 'US EAR and ITAR', col2: 'Controlled technology and software exports' },
  { col1: 'India SCOMET controls', col2: 'Restricted technology and software exports' },
];

export const aiIpRisks: LegalRow[] = [
  { col1: 'AI-generated source code', col2: 'Human contribution and code provenance' },
  { col1: 'Training data', col2: 'Permission and lawful usage' },
  { col1: 'AI coding tools', col2: 'Commercial terms and output rights' },
  { col1: 'Customer code submitted to AI', col2: 'Confidentiality and customer authorization' },
  { col1: 'AI prompts', col2: 'Protection of confidential business information' },
  { col1: 'Generated third-party code', col2: 'Copyright and license scanning' },
  { col1: 'Model weights', col2: 'Model-specific license restrictions' },
  { col1: 'Fine-tuned models', col2: 'Ownership and permitted commercialization' },
  { col1: 'Generated images and UI', col2: 'Copyright and trademark clearance' },
  { col1: 'AI-generated documentation', col2: 'Accuracy and originality' },
  { col1: 'AI output indemnification', col2: 'Provider coverage and exclusions' },
  { col1: 'AI data retention', col2: 'Storage and model-training policies' },
  { col1: 'AI regulation', col2: 'Applicable jurisdiction and risk classification' },
];

export const indianLegalCases: LegalRow[] = [
  { col1: 'R.G. Anand v. Deluxe Films (1978)', col2: 'Distinction between ideas and protected expression' },
  { col1: 'Eastern Book Company v. D.B. Modak (2008)', col2: 'Originality requirements' },
  { col1: 'Tata Consultancy Services v. State of Andhra Pradesh (2004)', col2: 'Treatment of software as goods in the relevant tax context' },
  { col1: 'Engineering Analysis Centre of Excellence v. CIT (2021)', col2: 'Copyright rights versus software usage rights in applicable royalty taxation' },
  { col1: 'Ferid Allani v. Union of India (2019)', col2: 'Technical effect in computer-related patent assessment' },
  { col1: 'Microsoft Technology Licensing v. Assistant Controller of Patents (2023)', col2: 'Computer-related invention patentability' },
  { col1: 'Satyam Infoway v. Sifynet Solutions (2004)', col2: 'Domain name protection and passing off' },
  { col1: 'John Richard Brady v. Chemical Process Equipments (1987)', col2: 'Confidential technical information' },
  { col1: 'Niranjan Shankar Golikari v. Century Spinning (1967)', col2: 'Employment-period restrictive covenants' },
  { col1: "Percept D'Mark v. Zaheer Khan (2006)", col2: 'Post-contract restraints of trade' },
  { col1: 'Knit Pro International v. State of NCT of Delhi (2022)', col2: 'Classification of offences under Copyright Act Section 63' },
];

export const liabilityCategories: LegalRow[] = [
  { col1: 'Civil liability', col2: 'Damages, injunctions or account of profits' },
  { col1: 'Criminal liability', col2: 'Penalties for qualifying offences' },
  { col1: 'Contractual liability', col2: 'Damages, indemnification and termination' },
  { col1: 'Corporate liability', col2: 'Company and responsible-person liability in applicable circumstances' },
  { col1: 'Commercial liability', col2: 'Customer claims and loss of business' },
  { col1: 'Regulatory liability', col2: 'Applicable privacy and cybersecurity penalties' },
  { col1: 'International liability', col2: 'Proceedings under applicable foreign laws' },
];

export const deliveryChecklistGroups: ChecklistGroup[] = [
  {
    id: 'contract',
    title: 'Contract compliance',
    items: [
      'MSA and SOW executed',
      'Deliverables and acceptance criteria verified',
      'IP assignment and license terms approved',
      'Customer and vendor responsibilities documented',
    ],
  },
  {
    id: 'ip',
    title: 'IP ownership',
    items: [
      'Employee IP ownership verified',
      'Freelancer and subcontractor assignments obtained',
      'Background and foreground IP classified',
      'Third-party IP permissions verified',
      'Patent and trademark risks assessed',
    ],
  },
  {
    id: 'code',
    title: 'Code compliance',
    items: [
      'Source-code provenance verified',
      'SBOM completed',
      'Open-source licenses reviewed',
      'Required notices included',
      'AI-generated code reviewed',
      'Commercial software licenses verified',
    ],
  },
  {
    id: 'security',
    title: 'Security, privacy & accessibility',
    items: [
      'Personal data processing assessed',
      'DPA executed where required',
      'Cross-border transfers reviewed (SCCs / adequacy / localization)',
      'Security testing completed',
      'Incident reporting process established',
      'Digital accessibility reviewed (WCAG 2.1/2.2 AA where applicable)',
      'Applicable export controls reviewed',
    ],
  },
  {
    id: 'delivery',
    title: 'Final delivery',
    items: [
      'Source code or binaries delivered as contracted',
      'Technical documentation delivered',
      'Customer acceptance recorded',
      'IP transfer conditions satisfied',
      'Escrow obligations completed where applicable',
      'Maintenance and SLA obligations confirmed',
    ],
  },
  {
    id: 'exit',
    title: 'Exit management',
    items: [
      'Customer data return and deletion obligations defined',
      'Access revocation process established',
      'Confidentiality survival clauses verified',
      'Legal evidence retention process established',
    ],
  },
];

export const responsibilityMatrix: LegalRow[] = [
  { col1: 'Contract review', col2: 'Legal and commercial' },
  { col1: 'Employee IP agreements', col2: 'HR and legal' },
  { col1: 'Software architecture IP review', col2: 'Architecture team' },
  { col1: 'Code originality', col2: 'Development team' },
  { col1: 'Open-source compliance', col2: 'Engineering and legal' },
  { col1: 'SBOM preparation', col2: 'DevSecOps' },
  { col1: 'Data protection', col2: 'Privacy and compliance team' },
  { col1: 'Security assessment', col2: 'Information security' },
  { col1: 'Third-party licenses', col2: 'Procurement and legal' },
  { col1: 'Patent assessment', col2: 'R&D and IP legal team' },
  { col1: 'Acceptance testing', col2: 'QA and customer' },
  { col1: 'Final delivery approval', col2: 'Project management and authorized stakeholders' },
  { col1: 'Compliance audit', col2: 'Internal audit and risk management' },
];

export const standardsFrameworks: LegalRow[] = [
  { col1: 'ISO/IEC 27001', col2: 'Information security management' },
  { col1: 'ISO/IEC 27701', col2: 'Privacy information management' },
  { col1: 'ISO/IEC 27034', col2: 'Application security' },
  { col1: 'ISO/IEC 5230', col2: 'Open-source license compliance' },
  { col1: 'ISO/IEC 18974', col2: 'Open-source security assurance' },
  { col1: 'ISO/IEC 42001', col2: 'AI management systems' },
  { col1: 'NIST AI RMF', col2: 'AI risk management framework (governance, mapping, measurement)' },
  { col1: 'ISO/IEC 12207', col2: 'Software life-cycle processes' },
  { col1: 'ISO 9001', col2: 'Quality management' },
  { col1: 'NIST SSDF', col2: 'Secure software development' },
  { col1: 'OWASP SAMM', col2: 'Software security maturity' },
  { col1: 'SLSA', col2: 'Software supply-chain integrity levels & provenance' },
  { col1: 'WCAG 2.1 / 2.2 AA', col2: 'Global web and application accessibility standard' },
  { col1: 'SOC 2', col2: 'Service organization controls assurance' },
  { col1: 'SPDX', col2: 'Software component and license information' },
  { col1: 'CycloneDX', col2: 'Software Bill of Materials (SBOM)' },
];

export const governanceDocuments: LegalRow[] = [
  { col1: 'Corporate IP Policy', col2: 'Overall intellectual property governance' },
  { col1: 'Software Copyright Policy', col2: 'Code ownership and permitted usage' },
  { col1: 'Open-Source Software Policy', col2: 'License approval and compliance' },
  { col1: 'AI Usage Policy', col2: 'AI development governance' },
  { col1: 'Secure SDLC Policy', col2: 'Security throughout development' },
  { col1: 'Data Protection Policy', col2: 'Personal data governance' },
  { col1: 'Trade Secret Policy', col2: 'Confidential information protection' },
  { col1: 'Third-Party Software Policy', col2: 'External dependency governance' },
  { col1: 'IP Asset Register', col2: 'Inventory of intellectual property' },
  { col1: 'Software License Register', col2: 'Commercial and open-source licenses' },
  { col1: 'Contract Obligation Register', col2: 'Customer and vendor commitments' },
  { col1: 'Patent and Trademark Register', col2: 'Registered and pending IP' },
  { col1: 'Legal Risk Register', col2: 'Identified legal exposure' },
  { col1: 'Regulatory Applicability Register', col2: 'Applicable laws by country and product' },
  { col1: 'Software Release Compliance Register', col2: 'Delivery approval evidence' },
  { col1: 'IP Incident Register', col2: 'Infringement and ownership disputes' },
  { col1: 'Legal Evidence Repository', col2: 'Agreements, approvals and audit records' },
];

export const officialSources: ReferenceSource[] = [
  { authority: 'India Code', label: 'indiacode.nic.in', url: 'https://www.indiacode.nic.in/' },
  { authority: 'Indian Copyright Office', label: 'copyright.gov.in', url: 'https://copyright.gov.in/' },
  { authority: 'Indian Intellectual Property Office', label: 'ipindia.gov.in', url: 'https://ipindia.gov.in/' },
  { authority: 'Ministry of Electronics and IT', label: 'meity.gov.in', url: 'https://www.meity.gov.in/' },
  { authority: 'CERT-In', label: 'cert-in.org.in', url: 'https://www.cert-in.org.in/' },
  { authority: 'WIPO', label: 'wipo.int', url: 'https://www.wipo.int/' },
  { authority: 'WTO', label: 'wto.org', url: 'https://www.wto.org/' },
  { authority: 'US Copyright Office', label: 'copyright.gov', url: 'https://www.copyright.gov/' },
  { authority: 'European Union legislation', label: 'eur-lex.europa.eu', url: 'https://eur-lex.europa.eu/' },
  { authority: 'Open Source Initiative', label: 'opensource.org', url: 'https://opensource.org/' },
];

export const governancePillars: string[] = [
  'Indian IP Laws',
  'International IP Laws',
  'Contract Management',
  'Data Protection',
  'Open-Source Compliance',
  'AI Governance',
  'Cybersecurity',
  'Export & Tax Compliance',
];
