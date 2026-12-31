# AI in drug discovery: pharmacy + AI + biology

[U.S. source register](sources.html)

**U.S. scope.** This guide is for teams using AI to prioritize targets, design/optimize molecules, predict ADME/toxicity, select biomarkers, or support nonclinical and clinical development of drugs and biologics. The business problem is inefficient discovery: experiments are costly, data are fragmented, candidate attrition is high, and predictions may fail to translate into human benefit.

## Business solution

Treat AI as a decision-support instrument within a defined scientific workflow. Start from a therapeutic hypothesis and a specific decision (for example, rank compounds for a confirmatory assay), then connect data provenance, biological rationale, model validation, experimental confirmation, and portfolio economics. AI ranks or predicts; it does not establish efficacy, safety, or FDA acceptability by itself.

## Operating lifecycle

1. **Define context of use:** target, disease, molecule type, decision, user, action taken from output, acceptable error, and stage of development.
2. **Establish evidence/data rights:** provenance, assay protocols, consent/permissions, IP, metadata, population and species, batch effects, missingness, and permitted reuse. Separate public, licensed, confidential, and patient-level data.
3. **Build biological priors:** pathway evidence, target engagement, disease mechanism, pharmacology, known liabilities, and translational assumptions. Record disagreement and uncertainty.
4. **Design the model:** baseline comparator, train/validation/test split by meaningful biological or temporal units, leakage checks, calibration, uncertainty, applicability domain, and reproducibility controls.
5. **Validate prospectively:** pre-register metrics and thresholds; run blinded or prospective predictions where practical; test across labs, batches, chemotypes, and relevant populations; confirm with orthogonal experiments.
6. **Make a governed decision:** show evidence, uncertainty and failure modes to chemists, pharmacologists, toxicologists, clinicians and statisticians; document human override and rationale.
7. **Monitor and retire:** track drift, assay changes, data shifts and downstream outcomes; version model/data/code; revalidate changes; retire models whose context or performance no longer holds.

## Pharmacy and biology contribution

Pharmacy and pharmacology teams connect target modulation to dose, exposure, therapeutic window, metabolism, transporters, drug interactions, formulation and patient context. Biology teams assess mechanism, target validity, assay quality, disease relevance and translational limits. ML teams handle leakage, embeddings, uncertainty and reproducibility. Chemistry teams evaluate synthesis feasibility, developability and IP space. Clinical, toxicology and regulatory teams decide what evidence matters downstream.

## Controls and metrics

Maintain a model card, data sheet, assay registry, code/environment lockfile, audit trail, decision log and prospective validation report. Measure hit rate at a fixed experimental budget, enrichment over baseline, false-negative rate for safety liabilities, calibration, prospective replication, assay turnaround, cost per validated candidate and attrition by stage. Do not optimize retrospective AUC alone.

## U.S. regulatory and legal boundary

FDA’s 2026 good-AI-practice principles apply to AI across drug-product development and emphasize context of use, human-centric design, risk-based assessment, governance, documentation and lifecycle management. FDA’s 2025 draft guidance on AI supporting regulatory decision-making is draft guidance: confirm its current status before relying on it. GLP, GCP, CGMP, electronic records, IND/NDA/BLA/ANDA requirements apply according to the activity and evidence use. Protect trade secrets, patents, research data and human-subject information; consult counsel before training on third-party or identifiable data.

## First 90 days

- Select one narrow decision where model output can be experimentally checked.
- Inventory data rights, assay metadata and known leakage risks.
- Establish baseline model and prospective test plan before training.
- Run a small prospective validation with blinded compound selection.
- Review model failures with pharmacology and chemistry teams; define go/no-go limits.
- Create a governed model registry and change-review process.

## Go/no-go checklist

Context and action are explicit; data lineage and rights are known; test set is independent; baseline is meaningful; uncertainty and domain limits are visible; performance replicates prospectively; experimental confirmation supports the prediction; the intended decision-maker is trained; model version is fixed; and downstream regulatory claims are not overstated.

