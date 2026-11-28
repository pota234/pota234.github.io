# Stage 7.1 Independent Validation

## Test results

The corrected synthetic CAGR expectation uses elapsed calendar days from 2024-01-01 through 2025-12-31 (730 days): CAGR = 0.968^(365.2425 / 730) - 1. The production implementation's convention is mathematically consistent; the test's earlier expected formula was wrong. The test was corrected without changing the production metric function.

The complete unittest suite ran: **74 passed, 0 failed**. The new performance tests manually check total return, elapsed-time CAGR, sample volatility, zero-risk-free Sharpe, drawdown, annual compounding, costs, alignment, missing/invalid inputs, and sensitivities.

## Independent primary metric reconciliation

An independent calculation was performed directly from `daily_portfolio_returns.parquet`. For each strategy and cost rate it separated the one `initial_establishment` row from 1,224 market-return rows, applied the initial fee once to starting wealth, compounded net daily returns, calculated calendar-time CAGR, sample standard deviation times sqrt(252), zero-rate Sharpe, and drawdown from initial wealth 1.0.

| Check | Result |
|---|---|
| Primary metric rows compared | 6 (A1/control × 0%, 0.1%, 0.25%) |
| Total return maximum absolute difference | 0.0 |
| CAGR maximum absolute difference | 0.0 |
| Annualized volatility maximum absolute difference | 0.0 |
| Sharpe maximum absolute difference | 0.0 |
| Maximum drawdown maximum absolute difference | 0.0 |
| Initial establishment cost counted | Once per strategy/cost series; not treated as a market return |
| Market-return observations | 1,224 per portfolio/cost series |

The initial fee row has no gross return. It affects wealth once; it is omitted from daily Sharpe/volatility and calendar daily compounding. Stage 6's daily net returns already contain rebalance costs, so these are not charged a second time.

## Annual-return reconciliation and alignment

Calendar returns were independently recomputed as the product of (1 + daily net returns) within each year. All **35 annual rows** (six portfolio/cost series plus SPY ETF over available years) matched the saved annual Parquet exactly (maximum absolute difference 0.0). The 2026 rows cover 2026-01-02 through 2026-11-18 and all carry `partial_calendar_year = true`.

Each of the six A1/control cost series has 1,224 return dates exactly equal to SPY's 1,224 non-null return dates. The initial effective-close observation (2022-01-03) is null for SPY and is a separate cost-only row for portfolios, so it is not included in comparisons. All three cost scenarios use the same dates.

Cost audit: each series has exactly one initial-establishment record. Initial turnover is 1.0 (purchase from cash); rebalance costs are in daily net returns and transaction-cost fields once. Independently recomputed primary cumulative returns, including the initial fee, matched. No cost row was double-counted.

## Initial incomplete-formation sensitivity

The first formation's holdings earn returns through the 2022-04-01 rebalance close. Therefore, a sensitivity excluding that incomplete cohort must also exclude the 2022-04-01 return (which belongs to the outgoing cohort) and begin market returns on 2022-04-04, after the next formation's effective close. The initial implementation began on April 1 and did not apply a standalone establishment fee to the new comparison period. This was a methodology discrepancy.

The production sensitivity was corrected: it now begins on 2022-04-04, charges the 2022-04-01 complete cohort's initial establishment fee once, and recomputes total return, CAGR, and drawdown from that sensitivity-specific initial wealth. It excludes exactly the first holding period and the transition-day return, without altering primary results or Stage 6 files. The primary series remains unchanged.

## NVS sensitivity audit

The Stage 6 flag is accurately limited to 2023-10-04, the NVS parent event-date return in the top-100 control; there are three rows because the cost scenarios are repeated. NVS is held at 1% in that control cohort. It is not selected by A1 in the event cohort. No SDZNY identifier or proceeds are fabricated.

**Finding: the current NVS sensitivity is not a valid NVS-only exposure sensitivity.** It removes the entire control portfolio's 2023-10-04 daily return, including the other 99 holdings' contributions, while leaving other dates unchanged. This does not isolate NVS. It also creates a one-session gap and cannot be interpreted as a reconstructed shareholder outcome. No reweighting is applied, but the whole-date deletion changes more than NVS exposure. Treat the displayed NVS sensitivity numbers as a coarse event-date omission diagnostic only; they are not evidence of the effect of excluding NVS. A valid holdings-only sensitivity requires security-level returns and a stated reweighting/turnover policy, and remains unresolved in this validation.

## Discrepancies, corrections, and remaining limitations

- **Corrected:** synthetic CAGR expected value; the production formula was correct.
- **Corrected:** initial-formation sensitivity boundary and initial fee treatment; primary Stage 6 source series were not changed.
- **Unresolved / failed check:** NVS date-deletion sensitivity is not exposure-specific. The report labels it as a coarse event-date omission, not as an NVS-only result.
- The underlying five-year sample, 20 formations, 17-name first A1 cohort, partial 2026, retrospective price-vintage caveat, and unresolved SDZNY mapping remain material limitations. No statistical significance or persistent alpha is established.

## Conclusion

The primary Stage 7 metrics and annual-return calculations are independently reconciled, and the complete test suite passes. However, **the Stage 7 package is not fully suitable for interpreting the requested NVS sensitivity**: that sensitivity does not isolate the affected security. Primary A1/control/SPY performance tables may be used as descriptive historical summaries subject to the stated sample and data limitations; do not use the NVS sensitivity as an estimate of NVS contribution or corporate-action proceeds. A security-level exclusion and explicit reweighting analysis is still needed for that question.
