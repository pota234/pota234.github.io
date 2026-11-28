# Portfolio Return Engine Validation

This report validates the A1 high-ROIC portfolio, equal-weighted historical top-100 control, and SPY ETF adjusted-price series. It reports data and calculation behavior only; it does not interpret performance as persistent alpha.

## Inputs and formation timing

- Formation dates: 20 quarterly dates from 2021-12-31 through 2026-09-30.
- Historical crosswalk: 2,000 rows with 100 securities per formation; permanent security identifier is `permaticker`.
- Signal inputs: ART ROIC only, finite values, `availability_date <= formation_date`; duplicate-latest and ambiguous joins are ineligible. Later `lastupdated` values are preserved as diagnostics and do not disqualify a signal.
- Tie break: ROIC descending; equal ROIC uses original top-100 `formation_rank` ascending, then `permaticker` ascending.
- Effective date: first XNYS trading session strictly after the signal formation date. Signals, including filing dates on formation day, do not earn the formation-date close-to-close interval. New weights are implemented at the effective-date close and earn returns starting with the following session.
- Daily return on an execution/rebalance date belongs to the holdings established at the prior close; trades and costs occur after that close. Daily intervals use consecutive XNYS closes. Initial investment cost is booked on the initial effective date with no market return for the pre-investment interval.
- Final data observation: 2026-11-18; the 2026-09-30 formation's portfolio begins at the 2026-10-01 close and has a partial final holding period through the last available session.

## A1 holdings and top-100 control by formation

A1 selects up to 20 rankable securities and gives the selected names equal weights. If fewer than 20 are rankable, the actual selected names are equally weighted and the formation is explicitly marked incomplete; no fillers are added. The control uses every one of the 100 crosswalk securities at 1% each.

| Formation | Effective close | Eligible finite ROIC | A1 selected | A1 status | Control holdings | Control status |
|---|---|---:|---:|---|---:|---|
| 2021-12-31 | 2022-01-03 | 17 | 17 | incomplete | 100 | complete |
| 2022-03-31 | 2022-04-01 | 99 | 20 | complete | 100 | complete |
| 2022-06-30 | 2022-07-01 | 99 | 20 | complete | 100 | complete |
| 2022-09-30 | 2022-10-03 | 100 | 20 | complete | 100 | complete |
| 2022-12-30 | 2023-01-03 | 100 | 20 | complete | 100 | complete |
| 2023-03-31 | 2023-04-03 | 100 | 20 | complete | 100 | complete |
| 2023-06-30 | 2023-07-03 | 100 | 20 | complete | 100 | complete |
| 2023-09-29 | 2023-10-02 | 100 | 20 | complete | 100 | complete |
| 2023-12-29 | 2024-01-02 | 100 | 20 | complete | 100 | complete |
| 2024-03-28 | 2024-04-01 | 99 | 20 | complete | 100 | complete |
| 2024-06-28 | 2024-07-01 | 100 | 20 | complete | 100 | complete |
| 2024-09-30 | 2024-10-01 | 100 | 20 | complete | 100 | complete |
| 2024-12-31 | 2025-01-02 | 100 | 20 | complete | 100 | complete |
| 2025-03-31 | 2025-04-01 | 100 | 20 | complete | 100 | complete |
| 2025-06-30 | 2025-07-01 | 100 | 20 | complete | 100 | complete |
| 2025-09-30 | 2025-10-01 | 100 | 20 | complete | 100 | complete |
| 2025-12-31 | 2026-01-02 | 100 | 20 | complete | 100 | complete |
| 2026-03-31 | 2026-04-01 | 100 | 20 | complete | 100 | complete |
| 2026-06-30 | 2026-07-01 | 99 | 20 | complete | 100 | complete |
| 2026-09-30 | 2026-10-01 | 98 | 20 | complete | 100 | complete |

## Daily return and missing-data policy

- Daily portfolio output rows: 7,350 (two portfolios × 3 cost assumptions × aligned XNYS dates).
- Portfolio return dates: 2022-01-03 through 2026-11-18.
- Valid invested close-to-close gross-return rows: 7,344; initial-establishment rows with no market return: 6; missing/invalid holding-return rows: 0.
- Explicit incomplete-formation rows: 189 across cost scenarios.
- Rows with the final incomplete holding period flag: 204 across cost scenarios.
- SPY aligned rows: 1,225; valid consecutive-session returns: 1,224; non-return initial effective-close row: 1.
- Unresolved SDZNY spinoff event-date return rows flagged: 3 across cost assumptions.
- For each held security, `closeadj[t] / closeadj[t-1] - 1` is calculated only when both observations are positive, unambiguous, and on consecutive XNYS sessions. No forward fill or gap-bridging is performed.
- A missing held return makes the full portfolio return null and records the affected permanent identifiers. The rest of that holding period remains blocked; at the next rebalance the new roster starts after the close, but turnover and cost at that rebalance stay null because pretrade drift is unknown. Securities are never silently removed or weights renormalized.
- When a formation has fewer than 20 valid ROIC names, returns for the actual smaller equal-weight roster are retained with `incomplete_formation_roster` status. These rows are not represented as a complete A1 portfolio.

## Weight drift, rebalance turnover, and cost assumptions

Weights drift after each valid daily return as `w_i × (1 + r_i) / (1 + portfolio gross return)`. At the next effective close, the engine compares these pretrade drifted weights with target weights. Turnover is `sum(abs(target_weight - pretrade_weight))`, so it counts both buys and sells. Initial establishment is 100% buy turnover from cash. Cost is charged on traded notional, not total portfolio value; the net daily return applies the charge after that day's gross return: `(1 + gross_return) × (1 - cost_rate × turnover) - 1`.

| Strategy | Cost rate | Rebalance observations | Total two-sided turnover | Sum of turnover-based cost fractions |
|---|---:|---:|---:|---:|
| A1_high_roic | 0.00% | 20 | 9.0999 | 0.000000 |
| A1_high_roic | 0.10% | 20 | 9.0999 | 0.009100 |
| A1_high_roic | 0.25% | 20 | 9.0999 | 0.022750 |
| top100_equal_weight_control | 0.00% | 20 | 4.9683 | 0.000000 |
| top100_equal_weight_control | 0.10% | 20 | 4.9683 | 0.004968 |
| top100_equal_weight_control | 0.25% | 20 | 4.9683 | 0.012421 |

These cost totals sum event cost fractions for auditability; they are not annualized performance statistics. The daily Parquet retains each rebalance's turnover and cost at each assumed rate.

## SDZNY unresolved mapping

The saved Actions and spinoff reports identify NVS (`permaticker` 166171) as the parent of a 2023-10-04 spinoff, while the SDZNY child mapping remains unresolved. No SDZNY permanent identifier is present in any historical crosswalk row, so the child is not added as a separate top-100, A1, or control holding. NVS is in the top-100/control in all 20 formations and is selected by A1 on 9 formations (2022-03-31, 2022-06-30, 2022-09-30, 2022-12-30, 2024-03-28, 2024-06-28, 2024-09-30, 2024-12-31, 2025-03-31). NVS was held by the control across the event-date interval; it was not selected by A1 at the adjacent 2023-09-29 and 2023-12-29 formations. The unresolved child mapping does not change parent security identity or membership, but limits independent validation of the parent/child economic treatment.

| Formation | NVS in universe | NVS selected A1 | NVS in control | SDZNY in crosswalk | A1 holdings | Control holdings |
|---|---|---|---|---|---:|---:|
| 2021-12-31 | True | False | True | False | 17 | 100 |
| 2022-03-31 | True | True | True | False | 20 | 100 |
| 2022-06-30 | True | True | True | False | 20 | 100 |
| 2022-09-30 | True | True | True | False | 20 | 100 |
| 2022-12-30 | True | True | True | False | 20 | 100 |
| 2023-03-31 | True | False | True | False | 20 | 100 |
| 2023-06-30 | True | False | True | False | 20 | 100 |
| 2023-09-29 | True | False | True | False | 20 | 100 |
| 2023-12-29 | True | False | True | False | 20 | 100 |
| 2024-03-28 | True | True | True | False | 20 | 100 |
| 2024-06-28 | True | True | True | False | 20 | 100 |
| 2024-09-30 | True | True | True | False | 20 | 100 |
| 2024-12-31 | True | True | True | False | 20 | 100 |
| 2025-03-31 | True | True | True | False | 20 | 100 |
| 2025-06-30 | True | False | True | False | 20 | 100 |
| 2025-09-30 | True | False | True | False | 20 | 100 |
| 2025-12-31 | True | False | True | False | 20 | 100 |
| 2026-03-31 | True | False | True | False | 20 | 100 |
| 2026-06-30 | True | False | True | False | 20 | 100 |
| 2026-09-30 | True | False | True | False | 20 | 100 |

## Remaining limitations

- This engine computes daily adjusted-price and portfolio returns; it does not supply validated delisting/acquisition proceeds. Do not infer a terminal payoff from a final close.
- Sharadar's `closeadj` includes split, dividend, and spinoff adjustments per the existing price-readiness findings, but those adjusted fields do not independently validate each holder's full economic proceeds, elections, taxes, or successor-share treatment.
- The SPY series is an ETF benchmark proxy, not official S&P 500 index returns. It is aligned to the same effective-close/next-session intervals.
- Price `lastupdated` values can be later than historical observations. This engine does not establish point-in-time price vintages.
- A1's 2021-12-31 formation has fewer than 20 rankable ROIC names; this partial roster is explicitly flagged. No performance conclusion is drawn.
- The final holding period is incomplete at the 2026-11-18 data boundary.

## Provenance

- Portfolio membership: `data/processed/a1_portfolio_membership.parquet` and `data/processed/top100_control_membership.parquet`.
- Daily returns: `data/processed/daily_portfolio_returns.parquet` and `data/processed/daily_spy_returns.parquet`.
- SPY source JSON: `data\raw\sharadar\spy_daily_validation_20261119T140628Z`. No API requests were made in Stage 6.
