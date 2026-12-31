# Computational pharmacology: pharmacy + mathematics

[U.S. source register](sources.html)

**U.S. scope.** Computational pharmacology uses quantitative models to explain drug-target, exposure-response, disease and safety behavior. It addresses complex biological prediction where intuition and isolated experiments cannot integrate interacting mechanisms or extrapolate reliably across doses and patients.

## Business solution

Use models to make a named decision more efficiently: choose a target or dose, explain a drug interaction, assess organ impairment, design an experiment, predict a biomarker trajectory, or compare combination therapies. The model should have a biological interpretation, a clear domain of validity, and a path to experimental or clinical confirmation.

## Main model families

- **Mechanistic PK/PD and PBPK:** absorption, distribution, metabolism, elimination, enzyme/transporter effects, organ function and drug-drug interaction scenarios.
- **Quantitative systems pharmacology (QSP):** linked pathways, target engagement, feedback, disease progression, combination effects and biomarker response.
- **Physiological and disease models:** receptor occupancy, signaling, tumor growth, immune-cell dynamics, endocrine feedback and disease natural history.
- **Statistical/ML models:** flexible predictions or feature discovery where assumptions and external validity are handled explicitly.
- **Toxicology and safety models:** exposure margins, off-target effects, QT risk, organ toxicity and mechanistic adverse-event hypotheses.

## Model workflow

1. Translate a clinical or development question into estimands, outputs and a decision threshold.
2. Draw a causal/mechanistic diagram; distinguish observed facts from assumptions.
3. Select equations and parameters with units, source, range and confidence documented.
4. Check identifiability, parameter correlation, structural alternatives and sensitivity.
5. Fit using appropriate data and likelihood; inspect residuals, predictive checks and uncertainty.
6. Validate against independent studies, populations, doses or laboratory measurements.
7. Simulate intended and stress scenarios; report where extrapolation leaves the evidence domain.
8. Translate results into a decision and record assumptions, limitations, code and version.

## Pharmacy contribution

Pharmacists and clinical pharmacologists interpret dosing, formulation, adherence, concomitant therapy, renal/hepatic function, age, pregnancy, therapeutic window and label implications. Mathematicians/statisticians evaluate structural identifiability and uncertainty; biologists challenge mechanistic assumptions; software engineers make computation reproducible; clinicians assess whether a predicted endpoint matters to patients.

## Quality and evidence controls

Use a model analysis plan, data dictionary, source citations, units audit, code review, environment capture, parameter table, model diagram, analysis report and change history. Predefine acceptance criteria. Validate the implementation separately from the scientific model. Avoid silently changing model structure after viewing validation data. For high-impact extrapolation, seek prospective evidence or regulator feedback.

## U.S. regulatory use

FDA uses quantitative pharmacology/model-informed drug development to support dose selection, trial design, efficacy/safety and labeling decisions. The evidentiary weight depends on the question, model credibility, data, verification and validation; no one model class is automatically accepted. If used in an IND/NDA/BLA/ANDA or regulatory decision, align reporting and electronic records with applicable FDA requirements and current guidance. A model result is not a substitute for required safety or effectiveness evidence.

## Useful measures

Predictive error with interval coverage; parameter identifiability; sensitivity to assumptions; external validation; dose or trial decisions improved; number of experiments avoided without increasing risk; and whether prospective observations fall within predicted intervals.

## Ready-to-use review checklist

Question and decision are explicit; model structure fits mechanism; data have traceable units and populations; parameters are identifiable or uncertainty is represented; code and equations are independently checked; validation is independent; extrapolations are flagged; assumptions and failure conditions are reported; and a clinical/pharmacy owner interprets operational meaning.

