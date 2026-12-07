# A1 Security Attribution Validation

## Method

Attribution ran on the existing Stage 6 prices, membership and daily portfolio returns, using `permaticker` and `closeadj` daily returns. The primary attribution uses the 0.1% cost scenario. Security contribution is beginning NAV × actual beginning/drifted weight × daily security return, chain-linked through time. Initial establishment costs are allocated to initial purchases by target weight. At rebalance dates, costs are allocated to traded securities by absolute weight change. The outgoing cohort earns returns through the rebalance close; new targets apply after that close. No residual balancing adjustment is used.

## Execution and reconciliation

The historical calculation ran for A1 and the top-100 control. The A1 Parquet has 24,753 records across 56 permanent identifiers. Control contributions were computed independently for relative comparison. Daily reconciliation covered 1,225 dates per portfolio (including initial-establishment day). Maximum absolute daily wealth-change discrepancy: A1 2.27e-16; control 1.91e-16. Chain-linked total contribution reconciles to Stage 6 total return: A1 21.9541%; control 56.7673%.

No missing held-security returns were encountered. The attribution function raises rather than dropping a holding if a required consecutive price return is absent. Initial 17-holding A1 cohort is retained.

## Largest positive absolute A1 contributors

| permaticker | ticker | contribution | formations |
|---|---|---:|---:|
| 196754 | NVDA | 8.4870% | 13 |
| 189471 | ASML | 6.1079% | 19 |
| 199059 | AAPL | 5.5555% | 19 |
| 199070 | KLAC | 4.7154% | 1 |
| 193427 | AVGO | 4.6012% | 8 |

## Largest negative absolute A1 contributors

| permaticker | ticker | contribution | formations |
|---|---|---:|---:|
| 643888 | SNDK | -5.1298% | 2 |
| 196078 | CRM | -5.0198% | 7 |
| 199216 | WDC | -4.5502% | 2 |
| 634780 | APP | -4.4467% | 4 |
| 198450 | ADBE | -3.6331% | 16 |

These are chain-linked weighted contributions, not ranks by standalone stock return.

## Relative comparison and periods

Relative contribution is A1 minus control contribution for the same permanent identifier over matching dates. Largest relative positives include NVDA (+5.8002%), ASML (+4.9256%), AAPL (+4.4182%), and KLAC (+4.0175%). Largest relative negatives include MU (-6.0352%), AMD (-5.1504%), CRM (-4.3500%), and SNDK (-3.9858%).

A1 chain-linked calendar attribution: 2022 -24.9492%, 2023 +30.8242%, 2024 +19.8581%, 2025 +13.1971%, 2026 through Nov 18 -16.9762%. The first cohort contributed -8.8769%; the 2022-03-31 cohort contributed -18.8175%. These figures show gains and losses concentrated in a small number of names and periods; they do not establish causality.

Mean distinct A1 holdings per formation: 19.85 (range 17–20). Mean formation HHI is available in the membership records; equal-weight holdings have expected HHI 1/n. Top five positive contributors represent a large share of net gains, but negative contributions offset gains, so that ratio is descriptive only. No exclusion portfolio is claimed here.

## Data limitations

Historical sector and industry classifications are unavailable. `security_category` and exchange are not substitutes, so no sector attribution is produced.

The unresolved SDZNY child mapping remains unresolved. The event flag affects the control's 2023-10-04 NVS observation; A1 did not hold NVS in that event cohort. The output preserves the flag. No child identifier or proceeds are invented. Vendor `closeadj` treatment does not independently validate shareholder proceeds.

## Output

- `data/processed/a1_security_attribution.parquet`
- Charts are not yet generated in this execution.
- Random top-20 simulation is deferred to Stage 8B.

The daily security contributions and cost allocations reconcile to Stage 6 to floating-point precision. This is descriptive attribution, not causal factor attribution or a statistical test of alpha.


## Stage 8A visualization validation

Figures below use the persisted chain-linked contribution fields. The Parquet has 24,753 rows, 56 permanent identifiers and dates 2022-01-03 through 2026-11-18. Absolute contributions are summed as `chain_linked_contribution`; relative contributions are deduplicated to one consistent value per date/permaticker because the field is repeated across return and cost component records. Annual sums are grouped by the observation year; cohort sums use the stored `formation_date`. Annual sums are not cumulative portfolio return metrics.

Aggregation reconciliation: source total 0.219541392546; security total 0.219541392546; calendar-year total 0.219541392546; cohort total 0.219541392546. Maximum total difference is 2.78e-17. Relative total uses date/permanent-security deduplication and equals 0.168973788136.

1. Top contributors/detractors rank cumulative weighted, chain-linked A1 contributions—not standalone returns.
2. Control-relative chart shows A1 contribution minus control contribution for matching date/permanent-security pairs.
3. Calendar-year chart uses annual chain-linked attribution; 2026 is partial through November 18 and is not a cumulative return chart.
4. Cohort heatmap uses the stored formation cohort. On rebalance dates, return contribution belongs to the outgoing cohort while rebalance-cost contribution is attached to the incoming cohort as recorded by the source.
5. Concentration chart shows ranked positive contribution as a share of all positive contributions and ranked absolute negative contribution as a share of all negative contributions.

Sector attribution remains unavailable; `security_category` is not treated as a sector. The unresolved SDZNY caveat remains as documented above. No Stage 6/7 data was modified and no random simulation was run.

Saved figures in `reports/figures/`: `stage8a_top_contributors_detractors.png`, `stage8a_control_relative_attribution.png`, `stage8a_calendar_year_attribution.png`, `stage8a_cohort_heatmap.png`, and `stage8a_contribution_concentration.png`.
