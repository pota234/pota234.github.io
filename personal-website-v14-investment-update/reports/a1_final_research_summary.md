# Experiment A1 — High-ROIC Research Summary

## A. Executive Summary

**Question.** Did a portfolio selecting high-ROIC securities from the historically reconstructed top 100 by market capitalization outperform an equal-weighted top-100 control?

The quarterly A1 strategy and initial-cohort A1-BH both had positive descriptive results over the observed five-year window. The initial A1-BH portfolio returned 91.67% after 0.10% initial transaction costs, compared with 57.91% for Control-BH and 62.87% for the SPY ETF. In 1,000 seeded random 17-stock portfolios drawn from the same initial top-100 universe, A1-BH ranked at the 92.8th empirical percentile. The results were concentrated: the five largest positive contributors represented 79.07% of A1-BH positive contributions, and excluding AVGO and NVDA materially reduced its return.

These are historical, descriptive observations from one five-year period. They do not establish statistical significance, causation, or general predictive power for ROIC.

## B. Research Methodology

- **Universe:** individual securities ranked by daily market capitalization at each historical quarterly formation date, using permanent security identifiers where reconciled. The top-100 control holds all 100 names at 1% each.
- **Signals:** ART ROIC only. Observations are eligible when their filing/availability date is on or before formation. Duplicate latest-date observations and ambiguous joins are ineligible. `lastupdated` is retained as a diagnostic and does not itself disqualify a record.
- **Selection:** up to 20 highest eligible ROIC securities, equal weighted; ties resolve by original market-cap rank then permanent identifier. No names are added when fewer than 20 qualify.
- **Quarterly trading:** formation-date signal becomes effective at the first XNYS close strictly after formation. The return ending on a rebalance close belongs to the outgoing portfolio. Weights drift daily and are reset on quarterly effective dates.
- **Costs:** Stage 6 charges costs on traded notional; initial establishment is 100% buy turnover. Scenario rates are 0%, 0.10%, and 0.25%. Stage 8B/9 buy-and-hold portfolios charge only initial establishment costs, with no later turnover.
- **Benchmark:** SPY ETF adjusted-price returns aligned to portfolio market-return dates. It is not the official S&P 500 index return series.
- **Observation window:** returns from January 4, 2022 through November 18, 2026 (1,224 market-return observations); 2026 is partial. There are 20 quarterly formations from December 31, 2021 to September 30, 2026. The first A1 formation is incomplete at 17 holdings.

## C. A1 Quarterly Results

The authoritative Stage 7 tables contain the complete metrics and annual returns. Stage 7.1 independently recalculated six A1/control metric rows and 35 annual rows from daily observations; all matched the saved outputs with zero reported difference. Primary portfolio/control/SPY comparisons share the same 1,224 market dates. The initial establishment fee is applied once to wealth and excluded from daily volatility and Sharpe calculations.

The A1 first formation had 17 eligible names rather than the target 20. The Stage 7 sensitivity excluding this incomplete cohort starts market returns on April 4, 2022, after excluding the April 1 transition-date return, and applies the first complete cohort's initial cost once. The Stage 7 report identifies this boundary correction. See [Stage 7 performance analysis](a1_performance_analysis.md) and [Stage 7.1 validation](stage7_independent_validation.md) for the exact quarterly metric and calendar-year tables.

SPY is an ETF proxy; it does not make this an official index comparison. The final holding interval is incomplete at the data boundary.

## D. A1 Buy-and-Hold Results

The initial 17-name A1-BH selection and weights are recorded in the Stage 8B comparison report. Each name starts at 1/17 (5.8824%); no fillers were added. Control-BH holds the same date's 100-stock top-cap universe at 1% each. Both portfolios are established January 3, 2022 and held through November 18, 2026 with weights drifting naturally.

| Initial cost | A1-BH total return | Control-BH total return | SPY ETF |
|---:|---:|---:|---:|
| 0.00% | 91.86% | 58.07% | 62.87% |
| 0.10% | 91.67% | 57.91% | 62.87% |
| 0.25% | 91.38% | 57.68% | 62.87% |

At 0.10% cost, A1-BH CAGR was 14.28%, annualized volatility 21.49%, Sharpe (0% risk-free assumption) 0.7315, and maximum drawdown -30.79%. Control-BH at that cost had 9.83% CAGR, 15.29% annualized volatility, 0.6932 Sharpe, and -24.38% maximum drawdown. The comparison uses the saved Stage 8B metrics; annual outcomes and exact holdings are in [Stage 8B report](a1_buy_hold_comparison.md).

SPY is an uncosted ETF benchmark in this comparison; no SPY transaction costs are modeled. A1-BH and Control-BH include their stated initial establishment costs.

The Stage 8B initial-cohort versus quarterly comparison changes both signal refresh and trading policy, so it does not isolate rebalancing alone.

## E. Relative Attribution

Stage 8A absolute contributions use chain-linked beginning NAV, actual drifted weights and security returns, with costs allocated to holdings; summed A1 attribution reconciles to the Stage 6 portfolio return. Its largest absolute A1 contributors across quarterly cohorts included NVDA (+8.4870%), ASML (+6.1079%), AAPL (+5.5555%), KLAC (+4.7154%), and AVGO (+4.6012%).

The initial Stage 8A matched-security relative ranking was not a complete bridge: matched contributions summed to +16.90 percentage points while A1 minus control compounded cumulative return was about -34.81 percentage points. The later reconciliation decomposed the daily arithmetic active returns into matched and unmatched exposures and separated this from the difference in compounded wealth; its verified maximum daily reconciliation residual was 4.15 × 10^-16. These quantities are not interchangeable: daily arithmetic active returns accumulate differently from the difference between two compounded cumulative returns. Consult [relative attribution reconciliation](a1_relative_attribution_reconciliation.md) for the bridge and any remaining residual.

Stage 8A also reports that the control-only set and unmatched exposures matter; matched-security rankings alone cannot explain the full active result. Sector/industry attribution was unavailable because historical classifications were not present. No causal sector conclusion is drawn.

## F. Random Portfolio Benchmark

Stage 9 sampled 1,000 unique 17-stock rosters without replacement from the original 100-stock universe, with seed **7351**. Sampling used only initial universe identifiers, not ROIC or subsequent returns. Each portfolio used the same establishment date, close-adjusted return convention, fixed holdings and one-time cost assumptions. All 1,000 had complete price histories.

At 0.10% cost, random total return averaged 57.43% (standard deviation 21.99%), median 56.35%, 5th–95th percentiles 23.12%–96.23%, and range 6.12%–131.46%. A1-BH's 91.67% was at the 92.8th mid-rank empirical percentile; 7.2% of random portfolios strictly outperformed it. Random portfolios beat Control-BH 47.6% of the time and uncosted SPY 38.7% of the time. The other cost-scenario distributions are in [Stage 9 report](stage9_random_portfolio_analysis.md).

This is a conditional comparison to random portfolios from one starting universe and period, not an independent validation or formal significance test. The Stage 9 concentration comparison supports only measures that use the same saved definition; other concentration statistics are not imputed.

## G. Robustness Analysis

Stage 10 rebuilt every exclusion portfolio with equal weights across the remaining names, then compounded its own security wealth path. Results below use 0.10% initial cost; differences are **percentage-point changes in cumulative total return** versus A1-BH, not relative percentage returns.

| Removed holding | Return | Difference vs A1-BH (pp) |
|---|---:|---:|
| AVGO | 67.47% | -24.20 |
| NVDA | 72.22% | -19.45 |
| WMT | 86.16% | -5.51 |
| AMAT | 89.33% | -2.33 |
| RY | 90.22% | -1.45 |
| COST | 90.90% | -0.76 |
| TD | 91.99% | +0.33 |
| CSCO | 92.63% | +0.96 |
| ORCL | 94.99% | +3.32 |
| TM | 95.87% | +4.21 |
| MDT | 96.74% | +5.07 |
| SBUX | 97.06% | +5.39 |
| LOW | 97.63% | +5.97 |
| HD | 97.81% | +6.15 |
| DIS | 98.62% | +6.95 |
| CRM | 98.90% | +7.24 |
| ACN | 99.79% | +8.12 |

Excluding the top one, two, three, and five realized positive contributors (AVGO; AVGO/NVDA; then WMT; then AMAT and RY) produced 67.47%, 45.11%, 35.49%, and 21.09% returns at 0.10% cost. These are explicitly **ex-post** diagnostics that use later realized contributions and are not investable rules. Full results at all cost levels are in [Stage 10 report](stage10_robustness_analysis.md).

Original A1-BH concentration at 0.10% cost: largest positive contribution 28.17 pp; top-one, top-three, top-five and top-ten shares of positive contributions were 29.01%, 64.30%, 79.07%, and 99.03%. Largest negative contribution was -2.25 pp; top-three and top-five shares of absolute negative contributions were 88.69% and 100%. Stage 9's comparable top-five positive share had median 73.22% (A1-BH 79.07%, 73.6th percentile). Stage 10 reports no random comparison where Stage 9 did not save a matching definition.

## H. Limitations

- A1-BH is a single initial cohort over roughly five years; quarterly A1 has only 20 formations.
- The first A1 formation contained 17 holdings, not 20. It is flagged incomplete; no replacements were added.
- Both strategies and random samples can be concentrated. A1-BH's result depends materially on a few winners, especially AVGO and NVDA.
- Historical sector and industry classifications are unavailable, so sector effects cannot be separated from security selection.
- SDZNY's child-security mapping and shareholder proceeds remain unresolved. `closeadj` treatment does not independently establish each holder's complete economic proceeds. Stage 6 flags the event for control exposure; A1-BH did not hold NVS at the event.
- Historical universe reconstruction, available five-year financial history, identifier continuity, delistings, and survivorship remain constraints. The supplied historical snapshots preserve historical constituents where available, but do not establish perfect coverage of every delisted security or terminal outcome.
- Prices use the saved adjusted series; retrospective `lastupdated` values mean historical price vintage is not independently guaranteed. The SPY series is an ETF proxy.
- Annualized risk and empirical random percentiles describe this sample. Neither is evidence of statistical significance. No finding here establishes that ROIC caused returns or predicts future returns generally.

## I. Final Conclusion

1. **Quarterly A1:** The saved Stage 7 results are independently reconciled and document the historical result under the stated formation, execution, cost and incomplete-roster rules. They establish a descriptive outcome for these 20 formations, not a general ROIC effect.
2. **A1-BH:** The initial 17-name selection outperformed Control-BH and SPY over this observed window, but it was a single cohort and materially concentrated in a few winners.
3. **Random comparison:** A1-BH ranked above most of the 1,000 random portfolios from the same initial top-100, while remaining below the random 95th percentile. This adds a conditional benchmark, not statistical proof.
4. **Robustness:** Leave-one-out results show large sensitivity to AVGO and NVDA. Ex-post winner exclusions reduce returns sharply; these diagnose dependence, not a realizable alternative strategy.
5. **General prediction:** The available evidence cannot establish that ROIC has general predictive power, that ROIC caused the observed returns, or that similar performance will persist.

## J. Future Research

Possible future work includes A2–A4 quality experiments and the planned valuation strategies (P/E, EV/EBIT, P/FCF and FCF yield), subject to point-in-time data and coverage checks. The next planned research project is the **20% drawdown experiment**. These are proposals only; no such experiments are implemented in this summary.

## Sources reviewed

- `reports/portfolio_return_engine_validation.md` (Stage 6)
- `reports/a1_performance_analysis.md` and `reports/stage7_independent_validation.md` (Stage 7)
- `reports/a1_security_attribution_validation.md`, `reports/a1_relative_attribution_reconciliation.md`, and `reports/stage8a_investment_interpretation.md` (Stage 8A)
- `reports/a1_buy_hold_comparison.md` (Stage 8B)
- `reports/stage9_random_portfolio_analysis.md` (Stage 9)
- `reports/stage10_robustness_analysis.md` (Stage 10)
- Saved Stage 6–10 Parquet outputs for memberships, daily returns, metrics, attribution, random outcomes, and robustness results.

### Source convention note

Stage 8A's security-attribution report gives quarterly A1 chain-linked calendar attribution and reports totals that are not the same as A1-BH standalone stock contribution or A1-minus-control compounded cumulative return. Stage 7's daily arithmetic active returns are also distinct from the compounded wealth difference. This summary preserves those distinctions and points to the source tables rather than merging unlike quantities. Stage 7.1 explicitly finds its NVS date-deletion sensitivity is not NVS-only; it is not treated here as an estimate of NVS contribution.
