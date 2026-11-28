# Stage 8A.2 — Historical Attribution Research Review

## Executive summary

This review summarizes the existing Stage 8A attribution output; it does not rerun attribution. Under the saved chain-linked attribution, A1 returned **21.95 percentage points of initial wealth** over the attribution window, with **22.96 pp gross security contribution** and **−1.00 pp allocated transaction costs**. The top five positive security contributions summed to **29.44 pp**, while the five largest negative contributions summed to **−22.80 pp**. Thus a relatively small set of names mattered materially, but gains and losses both came from multiple securities.

The strongest calendar-year contribution was **2023 (+30.82 pp)** and the weakest was **2022 (−24.95 pp)**. These are annual sums of chain-linked dollar contributions, not standalone calendar-year returns. The top positive saved `relative_contribution` names were NVDA, ASML, and AAPL; the largest negative names were CRM, SNDK, WDC, and APP. However, the security-level relative values **do not reconcile to the overall A1-minus-control gap** in the validation report. They are therefore useful as matched-name diagnostics, not a complete attribution of A1's underperformance.

The saved data does not contain historical sector or industry classifications, and the SDZNY child-security mapping remains unresolved. This is descriptive accounting attribution and does not identify causal drivers or support investment recommendations.

## Scope and definitions

Inputs were limited to `data/processed/a1_security_attribution.parquet` and `reports/a1_security_attribution_validation.md`. The Parquet has 24,753 rows, 56 distinct `permaticker` values, and observations from 2022-01-03 through 2026-11-18. Its stored measures and the validation report define the analysis:

- **Absolute contribution:** sum of `chain_linked_contribution` by permanent identifier. This is beginning-NAV × actual beginning/drifted weight × daily adjusted-price return, chain-linked through time, with portfolio costs allocated to names. Initial establishment costs are allocated once to initial purchases; rebalance costs are allocated by absolute traded weight.
- **Gross contribution / cost contribution:** sums of the saved `gross_contribution` and `cost_contribution` fields, respectively. Their totals reconcile to the net chain-linked contribution.
- **Relative contribution:** `relative_contribution` as saved, deduplicated to one value per date and permanent identifier because the field repeats across rows. The validation report describes it as A1 contribution less control contribution for matching identifiers and dates.
- **Annual attribution:** sum of chain-linked contributions grouped by observation calendar year. It is measured in percentage points of initial wealth and is not a calendar-year portfolio return.
- **Cohort attribution:** sum grouped by saved `formation_date`. Per the implementation, return contributions stay with the active/outgoing cohort through the rebalance close; rebalance-cost allocations are assigned to the incoming cohort. Cohorts have unequal durations.

For the exposure diagnostics below, average weight and mean daily security return use rows with positive `weight_pre_return`; weight is the actual drifted portfolio weight on the return interval. Mean daily security return is descriptive and is not a counterfactual attribution decomposition.

## Key quantitative findings

| Measure | Result |
|---|---:|
| Net A1 chain-linked contribution | +21.9541 pp |
| Gross security contribution | +22.9569 pp |
| Allocated transaction costs | −1.0027 pp |
| Positive security contributions, summed | +70.9301 pp |
| Negative security contributions, summed | −48.9760 pp |
| Distinct permanent identifiers | 56 |
| Securities with positive / negative net contribution | 28 / 28 |
| Mean A1 holdings per formation (validation report) | 19.85 (range 17–20) |

The gross positive and negative sums are larger than the net outcome because losses offset gains. Costs are included in the net security contribution totals; the gross and cost columns are shown separately to make that treatment visible.

## Top contributors and detractors

Values below are percentage points of initial wealth from the saved chain-linked contribution field. Mean weight and mean daily stock return are summaries over days with positive portfolio weight; they help describe exposure but do not isolate a causal “weight effect” from a “return effect.”

### Largest positive contributions

| permaticker | Ticker | Net contribution | Gross | Costs | Active days | Formations | Mean active weight | Mean daily stock return |
|---:|---|---:|---:|---:|---:|---:|---:|---:|
| 196754 | NVDA | +8.49 pp | +8.51 pp | −0.02 pp | 785 | 14 | 5.40% | +0.1765% |
| 189471 | ASML | +6.11 pp | +6.12 pp | −0.01 pp | 1,162 | 19 | 5.10% | +0.1037% |
| 199059 | AAPL | +5.56 pp | +5.57 pp | −0.01 pp | 1,162 | 19 | 5.09% | +0.0769% |
| 199070 | KLAC | +4.71 pp | +4.72 pp | −0.01 pp | 62 | 2 | 5.79% | +1.0064% |
| 193427 | AVGO | +4.61 pp | +4.62 pp | −0.01 pp | 471 | 10 | 5.39% | +0.2087% |

NVDA's contribution reflects both a positive mean daily return and extended exposure across 14 formations. ASML and AAPL similarly had long exposure periods with weights near 5%. KLAC's large contribution arose over only 62 active days and two formations, alongside a much higher average daily return; duration and average return therefore differ substantially across the leaders. Those averages do not adjust for volatility, changing daily weights, or compounding.

### Largest negative contributions

| permaticker | Ticker | Net contribution | Gross | Costs | Active days | Formations | Mean active weight | Mean daily stock return |
|---:|---|---:|---:|---:|---:|---:|---:|---:|
| 643888 | SNDK | −5.13 pp | −5.12 pp | −0.00 pp | 98 | 2 | 3.95% | −0.7173% |
| 196078 | CRM | −5.02 pp | −5.00 pp | −0.01 pp | 435 | 9 | 4.76% | −0.1695% |
| 199216 | WDC | −4.54 pp | −4.54 pp | −0.00 pp | 98 | 2 | 4.21% | −0.5922% |
| 634780 | APP | −4.44 pp | −4.44 pp | −0.01 pp | 251 | 5 | 4.37% | −0.2504% |
| 198450 | ADBE | −3.63 pp | −3.62 pp | −0.01 pp | 1,002 | 17 | 4.91% | −0.0374% |

For SNDK and WDC, the negative contribution was concentrated in two formations and relatively few days, with mean active weights below 4.3% and strongly negative mean daily returns. CRM and ADBE were exposed over more formations; ADBE's small negative mean daily return accumulated over a much longer holding history. This is consistent with contribution depending on both return path and duration/weight, without claiming a formal decomposition.

## Control-relative findings

The largest positive saved matched-name relative contributions were NVDA (**+6.81 pp**), ASML (**+4.76 pp**), AAPL (**+4.38 pp**), AVGO (**+3.58 pp**), and KLAC (**+3.57 pp**). The largest negative were CRM (**−4.00 pp**), SNDK (**−3.99 pp**), WDC (**−3.54 pp**), APP (**−3.54 pp**), and ADBE (**−2.92 pp**). These overlap substantially with the largest absolute names, indicating that the saved field associates several absolute winners with better same-name contribution in A1 and several detractors with worse same-name contribution.

A security can contribute strongly in absolute terms without driving relative outperformance if it also contributes strongly to the control. Relative contribution is a comparison of the security's A1 and control contributions, not its A1 contribution alone.

**Material reconciliation limitation:** the deduplicated relative contributions in this A1 Parquet sum to **+16.90 pp**. The Stage 8A validation report gives total A1 contribution of **+21.95%** and control contribution of **+56.77%**, implying an overall A1-minus-control gap of approximately **−34.81 pp**. The saved relative field therefore does not reconcile to the overall portfolio gap. The Parquet is an A1-security attribution dataset, and the saved matched-name series does not provide a complete, auditable accounting of control-only securities and all portfolio-level relative effects. Do not interpret these rankings as a complete explanation of why A1 lagged the control. Stage 8B should first resolve this accounting coverage before using relative attribution for broad conclusions.

## Contribution concentration

Concentration is calculated separately over positive net security contributions and absolute negative net security contributions. Shares use the total positive contribution (+70.93 pp) or total loss magnitude (48.98 pp), respectively.

| Largest contributors by count | Positive contribution | Share of all positive | Largest detractors by count | Loss magnitude | Share of all losses |
|---:|---:|---:|---:|---:|---:|
| 1 | +8.48 pp | 11.96% | 1 | 5.13 pp | 10.47% |
| 5 | +29.44 pp | 41.50% | 5 | 22.80 pp | 46.55% |
| 10 | +47.95 pp | 67.60% | 10 | 35.77 pp | 73.04% |
| 20 | +69.21 pp | 97.57% | 20 | 47.26 pp | 96.49% |

The Herfindahl index of shares within positive contributions is **0.0602** (effective count about **16.6** equal contributors); within negative contribution magnitudes it is **0.0651** (effective count about **15.4**). These concentration indices describe the distribution across the 28 positive and 28 negative net contributors, not portfolio weights. The top 5 positive names contributed more than the net result because losses and costs offset a portion of those gains. No “exclude top names” alternative portfolio is implied.

## Calendar-year findings

Annual figures are sums of chain-linked daily security contributions in percentage points of initial wealth. They do not compound to annual returns and must not be compared directly with annual portfolio return statistics.

| Observation year | Chain-linked contribution | Period note |
|---:|---:|---|
| 2022 | −24.95 pp | Full observed calendar year |
| 2023 | +30.82 pp | Full observed calendar year |
| 2024 | +19.86 pp | Full observed calendar year |
| 2025 | +13.20 pp | Full observed calendar year |
| 2026 | −16.98 pp | Partial, through November 18 |

2022 was the weakest and 2023 the strongest annual contribution period. NVDA was a top-three positive contributor in both 2024 (+7.32 pp for the year) and 2025 (+2.71 pp). AAPL contributed positively in 2023–2026, though its 2022 contribution was negative. ADBE was a top-three positive contributor in 2023 (+2.67 pp), then a negative contributor in 2024, 2025, and 2026. In 2026, SNDK (−5.13 pp), WDC (−4.55 pp), and APP (−4.14 pp) were the largest detractors, while KLAC (+4.70 pp), ANET (+3.96 pp), and LRCX (+3.04 pp) led positive contributions. This indicates meaningful period dependence; the partial 2026 period is not comparable in duration to a full year.

## Cohort findings

| Formation cohort | Contribution | Observation sessions | Security IDs represented |
|---|---:|---:|---:|
| 2026-03-31 | +28.76 pp | 63 | 25 |
| 2023-12-29 | +14.32 pp | 62 | 23 |
| 2025-03-31 | +12.63 pp | 63 | 22 |
| 2023-09-29 | +12.11 pp | 64 | 22 |
| 2023-03-31 | +9.99 pp | 63 | 23 |
| 2021-12-31 (initial, incomplete) | −8.88 pp | 63 | 17 |
| 2025-12-31 | −13.39 pp | 62 | 23 |
| 2022-03-31 | −18.82 pp | 63 | 34 |
| 2026-09-30 (partial) | −26.38 pp | 35 | 23 |

The weakest cohort contribution was the 2026-09-30 cohort, which has only 35 observed sessions through the dataset end, versus 61–65 sessions for most other cohorts. The 2026-03-31 cohort was the strongest at +28.76 pp over 63 sessions. The initial 2021-12-31 cohort is explicitly incomplete and began with 17 holdings. Cohort sums are affected by starting NAV at each date, turnover costs, changing holdings, and differing market intervals; they are not directly comparable standalone quarterly returns. Market-environment or exposure-duration effects are plausible questions for further analysis, but these totals alone do not establish causes.

## Methodological limitations

- **Relative attribution does not reconcile:** the saved security-relative total has the opposite sign from the overall A1-versus-control return gap. A complete control-relative attribution needs matching daily security contributions for the full control universe, including names not held by A1, and a reconciliation back to daily portfolio returns.
- **No historical sectors:** the source contains no historical sector or industry classification. `security_category` and exchange are not substitutes; no sector inference is made.
- **SDZNY remains unresolved:** the validation report records an unresolved child-security mapping around the NVS spinoff. It states A1 did not hold NVS in the event cohort; the event was flagged in the control. This A1 attribution Parquet has no true `unresolved_spinoff_flag` rows and no SDZNY record. The file alone cannot establish terminal proceeds or validate the control's shareholder outcome. No child identifier or proceeds are invented.
- **Contribution is accounting, not causality:** daily contributions combine return, actual changing weights, beginning NAV, costs, and path/compounding. Mean return and mean weight are descriptive diagnostics only.
- **Cohort and annual sums are chain-linked contributions:** they are not independent portfolio returns. 2026 is partial; the last cohort is especially short.
- **Data/coverage:** conclusions inherit the source period, adjusted-price behavior, and corporate-action limitations documented in the Stage 8A validation report. They do not establish statistically significant alpha or predictive efficacy.

## Questions for Stage 8B

1. Rebuild a fully reconciled relative attribution using both A1 and control security-level contribution ledgers, including control-only holdings, and verify that daily relative contributions sum to the daily portfolio-return difference.
2. Measure the return/weight/duration interaction with transparent diagnostics, such as exposure-weighted stock returns and contribution by holding interval, without calling these causal effects.
3. Test whether annual and cohort patterns persist under matched exposure windows and show full-period versus partial-period results separately.
4. Once an appropriate historical classification source exists, evaluate sector effects; until then keep sector attribution unavailable.
5. Resolve SDZNY and related corporate-action treatment with verified identifiers and proceeds before drawing conclusions about affected control periods.
6. Compare concentration and temporal persistence with the planned random top-20 diagnostic, while treating it as descriptive rather than a formal significance test.

## Completion and validation status

The report was calculated from the saved Parquet using permanent-identifier and date aggregations. Checks confirmed: 24,753 source rows; 56 permanent identifiers; 28 positive and 28 negative net security contributors; gross +22.9569 pp plus costs −1.0027 pp equals net +21.9541 pp (rounding); positive and negative contributions net to +21.9541 pp; annual contribution sums and formation-cohort contribution sums each reconcile to the same total within floating-point precision; and the saved relative field has no conflicting duplicate values within date/permaticker groups. No attribution calculation, Stage 6/7 dataset, or API request was run or changed.

The absolute and temporal summaries are suitable as descriptive readings of the saved attribution. **The relative-contribution analysis is not sufficient to explain overall underperformance** until its mismatch is resolved. No investment recommendation is made.
