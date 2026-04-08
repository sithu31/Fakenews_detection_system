# Software Project Management (SPM) Estimations

## Agile (Scrum) Plan
- **Sprint 1**: Setup repositories, CI/CD, DB Schema, Auth module.
- **Sprint 2**: Develop Python AI module, Model training, expose FastAPI endpoint.
- **Sprint 3**: Backend News endpoints, Reporting system, Integration with AI module.
- **Sprint 4**: Frontend React UI, Dashboard, Analytics, User roles.
- **Sprint 5**: Testing (Unit, Integration, Selenium), Bug fixing, Deployment.

## 1. COCOMO Model Estimation

Using the Intermediate COCOMO model for a "Semi-detached" project:
Assuming estimated Lines of Code (KLOC): ~5 KLOC.
Constants for Semi-detached: a=3.0, b=1.12, c=2.5, d=0.35.

- **Effort (E) = a * (KLOC)^b * EAF** (Assuming EAF = 1)
  E = 3.0 * (5)^1.12 ≈ 18.2 Person-Months
- **Development Time (Tdev) = c * (E)^d**
  Tdev = 2.5 * (18.2)^0.35 ≈ 6.9 Months
- **Average Staffing (S) = E / Tdev**
  S = 18.2 / 6.9 ≈ 2.6 Persons (~3 Developers)

## 2. Function Point Analysis (FPA)

Identifying function types and their complexity:
- **External Inputs (EI)**: Login, Register, Submit News, Submit Report (Low to Average) = 4 * 4 = 16
- **External Outputs (EO)**: Confidence Score, Result Card, Analytics Dashboard (Average) = 3 * 5 = 15
- **External Inquiries (EQ)**: Search History, View Report (Low) = 2 * 3 = 6
- **Internal Logical Files (ILF)**: Users, Reports, News, Sources (Average) = 4 * 10 = 40
- **External Interface Files (EIF)**: Python ML Prediction API (Low) = 1 * 5 = 5

**Unadjusted Function Points (UFP)** = 16 + 15 + 6 + 40 + 5 = 82
**Value Adjustment Factor (VAF)**: Assuming moderate complexity (0.65 + (14 * 3) / 100) = 1.07
**Function Points (FP) = UFP * VAF** = 82 * 1.07 = 87.74 FP

## 3. Risk Analysis
| Risk | Probability | Impact | Mitigation Strategy |
|---|---|---|---|
| Inaccurate ML predictions | High | High | Continuously update dataset with verified news sources. Implement threshold tuning. |
| API downtime (Spring -> Python) | Medium | High | Implement retry logic and graceful degradation on frontend if service is unreachable. |
| MongoDB slow queries | Low | Medium | Add indexes to frequent queries (e.g., source domain lookups). |
| Scope creep in Frontend | Medium | Low | Adhere strictly to the Agile Sprint plan; lock core features. |
