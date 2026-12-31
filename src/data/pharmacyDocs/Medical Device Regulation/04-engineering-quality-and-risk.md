# Engineering, quality, and risk management

## Engineering controls

Translate clinical/user needs into testable requirements. Define the system boundary, intended users, use environments, interfaces, accessories, consumables, software/cloud components, and foreseeable misuse. Establish configuration management and traceability from requirement -> risk control -> design output -> test -> release evidence.

## Risk workflow

Use a documented risk process within the U.S. QMSR and applicable device requirements, supported by recognized standards as appropriate. For each hazard sequence, record hazardous situation, harm, initial risk, controls, implementation evidence, residual risk, benefit-risk rationale when needed, and postmarket monitoring signal. Include:

- Clinical and medication workflow: dose, timing, patient matching, alarm, measurement and interpretation errors.
- Mechanical/electrical/thermal/energy: shock, burns, fire, entrapment, leakage, pressure, radiation, moving parts.
- Materials/biological: toxicity, sensitization, irritation, degradation, contamination, extractables/leachables.
- Sterility/reprocessing: sterile barrier, microbial ingress, cleaning residues, cross-contamination, reuse, shelf life.
- Human factors: confusing displays, ambiguous units, mode errors, poor visibility, language, accessibility, cognitive load.
- Software/data/AI: wrong output, data gaps, drift, version mismatch, latency, interoperability, automation bias, model updates.
- Cybersecurity: unauthorized access, unsafe changes, denial of service, vulnerable components, update failure, third-party dependencies.
- Supply/operations: counterfeit or substituted parts, process variation, transport excursions, maintenance error, obsolescence.

Prefer design elimination/reduction, then protective controls, then information for safety. Verify each control independently and test interactions in the complete system. Use realistic users and conditions for validation.

## Software and connected products

Maintain software requirements, architecture, unit/integration/system testing, anomaly handling, release/configuration records, and validated deployment instructions. For qualifying U.S. cyber devices, assess FD&C Act Section 524B documentation and process requirements for premarket submissions, including vulnerability monitoring/response, security processes, and an SBOM. Define secure boot/authentication/authorization, encryption, logging, coordinated disclosure, patch/update policy, end-of-support, backup/recovery, and incident response. Evaluate clinical/safety effects of updates before deployment and make rollback/recovery practical. Monitor real-world performance and cybersecurity signals after release; follow current FDA cybersecurity guidance.

## Human factors and use safety

Observe representative users performing critical tasks in representative environments. Test setup, patient association, medication configuration, alarm response, cleaning, maintenance, and recovery from foreseeable errors. Validate instructions/labels with actual users and languages. If users routinely bypass a safety control, treat it as a design issue and investigate.

## Quality system basics

A U.S. finished-device manufacturer's QMS must meet FDA's QMSR in 21 CFR Part 820, effective February 2, 2026. FDA incorporates ISO 13485:2016 by reference and retains FDA-specific provisions, including record and labeling/packaging controls. Do not treat ISO certification as FDA certification or as a substitute for FDA inspection. Control document/record lifecycle, training, design and change, risk, suppliers, purchasing, production, equipment/calibration, software validation, nonconformities, complaints, MDR, CAPA, internal audit, management review, and regulatory submissions. Outsourced design/manufacture/software/cloud/sterilization needs defined interfaces, acceptance criteria, audit/access rights, change notice, data access, and incident escalation.

## Engineering release review

- Requirements and risk controls are traceable and closed or explicitly justified.
- Verification passed against approved acceptance criteria; deviations resolved.
- Validation supports actual intended users, claims, and environment.
- Critical suppliers and processes are qualified/validated.
- Label, IFU, alarms, service, cleaning, and training are usable and approved.
- Software, hardware, accessories, consumables, and manufacturing configuration match the tested configuration.
- Regulatory and legal checks are complete for U.S. distribution.
- Residual risk is reviewed with clinical/pharmacy input and accepted by authorized management.

