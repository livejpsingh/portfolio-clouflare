# Pharmacometrics: pharmacokinetics + statistics

[U.S. source register](sources.html)

**U.S. scope.** Pharmacometrics quantifies drug, disease and trial behavior to improve dose selection, patient selection, study design, benefit-risk assessment and labeling. It solves the business problem of treatment variability: the same nominal dose can produce different exposures and outcomes across patients, settings and time.

## Core toolkit

- Population PK: typical parameters, between-subject variability, residual error and covariate effects.
- Exposure-response / PK-PD: link concentration or dose to efficacy biomarkers, clinical outcomes and toxicity.
- PBPK: mechanistic absorption, distribution, metabolism and excretion, including interactions and special populations.
- Disease/trial models: natural history, placebo response, dropout, adherence and endpoint behavior.
- Simulation: compare candidate doses, titration, sampling plans, trial designs and patient subgroups.

## Working process

1. Define the development decision, population, endpoint, dose range and estimand.
2. Build a data plan that supports the question: sampling times, assay performance, covariates, concomitant medications, adherence and missingness.
3. Lock a model analysis plan and data standards before analysis where feasible.
4. Explore data; specify structural model, variability, residual error and covariates with pharmacologic rationale.
5. Estimate parameters; evaluate numerical stability, identifiability, shrinkage, residuals, bootstrap or other uncertainty and visual predictive checks.
6. Challenge the model with alternative structures and independent/external data.
7. Simulate clinically meaningful regimens and balance target attainment against toxicity.
8. Summarize assumptions, limitations and decision implications for clinical, pharmacy and regulatory reviewers.

## Patient variability to investigate

Age, body size, renal/hepatic function, genotype, disease severity, formulation, food, drug interactions, adherence, route, infusion/device behavior, therapeutic antibodies, immunogenicity, site and assay effects. Covariates should be evaluated for biological plausibility, collinearity, confounding and clinical importance, not selected only because a p-value is small.

## Cross-functional implementation

Pharmacists interpret dose feasibility, preparation, administration, therapeutic monitoring and interactions. Clinicians define endpoints and meaningful outcomes. Biostatisticians support estimands and uncertainty. Bioanalytical teams validate assays and timing. Data engineers preserve lineage and units. Regulatory teams align the analysis with FDA submission questions and labeling.

## Regulatory and operational safeguards

FDA’s population-PK and PBPK guidance describe expectations for analysis design, reporting and application context. Model-informed drug development can support decisions but is fit-for-purpose: document model purpose, data, assumptions, qualification, validation, uncertainty and how results affect a decision. For pivotal or high-consequence decisions, discuss plans with FDA early where useful. Do not interpret model-generated dose recommendations as prescribing authority outside the approved label and clinical governance.

## Measures of value

Dose selection confidence; exposure target attainment by subgroup; safety margin; reduction in unnecessary study arms or sampling; prospective prediction accuracy; model-supported label changes; and time from question to decision. Always pair averages with subgroup distributions and uncertainty.

## Analysis release checklist

Data provenance and units verified; sample timing and assay quality characterized; model plan/version preserved; numerical convergence and diagnostics acceptable; covariate findings clinically interpreted; external predictive checks completed; simulations stay within stated domain or flag extrapolation; uncertainty visible; code is reproducible; and conclusions match evidence strength.

