# Stage 9 — Random Portfolio Benchmarking for A1-BH

## Scope and methodology

This analysis evaluates 1,000 reproducible, fixed-roster buy-and-hold portfolios. Each samples 17 distinct securities without replacement from the exact 100-security December 31, 2021 top-market-cap universe. The random seed is 7351. Selection uses only the initial universe and identifiers; no ROIC or later return data enters sampling. A1-BH and Control-BH are the saved Stage 8B portfolios.

All portfolios are established at the January 3, 2022 XNYS close, one session after the December 31, 2021 formation, then held without rebalancing through November 18, 2026. Daily security returns use the existing Stage 6 consecutive-session `closeadj` calculation. Initial establishment costs are charged once at 0%, 0.10%, or 0.25%; no later turnover costs are charged. SPY is the saved ETF return series on the same 1,224 return dates and is shown uncosted.

The portfolio return is reconstructed from equal initial ownership in each security with naturally drifting weights. Each simulation retains all 17 sampled names. If any selected security has a missing or invalid daily return, that simulation is explicitly incomplete; no replacement, forward fill, or silent exclusion is used. The unresolved NVS/SDZNY corporate-action event is only flagged when NVS is sampled; no proceeds are invented.

## Execution and validation

- Simulation outcomes: 3,000 rows (1,000 distinct rosters × 3 cost cases).
- Complete rosters at primary 0.10% cost: 1,000; incomplete: 0.
- Original universe / A1 roster: 100 / 17 securities; overlap: 17.
- Date coverage: 2022-01-04–2026-11-18, 1,224 daily return observations; establishment date 2022-01-03.
- Independent fixed-share gross return reconstruction exactly matches the saved Stage 8B A1-BH and Control-BH daily gross return streams within numerical tolerance.
- Daily costs are absent after establishment in Stage 8B; random portfolios use the same one-time cost convention.
- Source-file SHA-256 checks are run before and after output generation to verify earlier research inputs were not modified.

## Return distributions

Each table reports the distribution across complete simulations. `A1 percentile` is the mid-rank empirical percentile of A1-BH among random portfolios; outperformance fractions use strict comparisons, so ties are separate. Comparisons to Control-BH use the matching cost. SPY has no transaction cost applied.

### 0.00% cost

| Metric | Mean | Median | Std. dev. | 5th | 25th | 75th | 95th | Min | Max | A1-BH | A1 percentile | Random > A1 | Random > control | Random > SPY |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| Total return | 57.59% | 56.51% | 22.01% | 23.24% | 42.05% | 71.22% | 96.42% | 6.23% | 131.69% | 91.86% | 92.8% | 7.20% | 47.60% | 39.00% |
| CAGR | 9.61% | 9.63% | 3.13% | 4.38% | 7.47% | 11.67% | 14.86% | 1.25% | 18.82% | 14.31% | — | — | — | — |
| Annualized volatility | 16.70% | 16.45% | 1.77% | 14.30% | 15.40% | 17.71% | 19.86% | 13.10% | 23.93% | 21.49% | — | — | — | — |
| Sharpe (0% risk-free) | 0.6345 | 0.6392 | 0.1696 | 0.3445 | 0.5209 | 0.7445 | 0.9172 | 0.1577 | 1.2035 | 0.7315 | — | — | — | — |
| Maximum drawdown | -25.03% | -24.98% | 4.33% | -32.41% | -27.83% | -21.97% | -18.21% | -39.49% | -14.21% | -30.72% | — | — | — | — |

### 0.10% cost

| Metric | Mean | Median | Std. dev. | 5th | 25th | 75th | 95th | Min | Max | A1-BH | A1 percentile | Random > A1 | Random > control | Random > SPY |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| Total return | 57.43% | 56.35% | 21.99% | 23.12% | 41.91% | 71.05% | 96.23% | 6.12% | 131.46% | 91.67% | 92.8% | 7.20% | 47.60% | 38.70% |
| CAGR | 9.59% | 9.60% | 3.13% | 4.36% | 7.45% | 11.64% | 14.83% | 1.23% | 18.79% | 14.28% | — | — | — | — |
| Annualized volatility | 16.70% | 16.45% | 1.77% | 14.30% | 15.40% | 17.71% | 19.86% | 13.10% | 23.93% | 21.49% | — | — | — | — |
| Sharpe (0% risk-free) | 0.6345 | 0.6392 | 0.1696 | 0.3445 | 0.5209 | 0.7445 | 0.9172 | 0.1577 | 1.2035 | 0.7315 | — | — | — | — |
| Maximum drawdown | -25.06% | -25.04% | 4.34% | -32.48% | -27.89% | -21.97% | -18.23% | -39.55% | -14.21% | -30.79% | — | — | — | — |

### 0.25% cost

| Metric | Mean | Median | Std. dev. | 5th | 25th | 75th | 95th | Min | Max | A1-BH | A1 percentile | Random > A1 | Random > control | Random > SPY |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| Total return | 57.20% | 56.12% | 21.95% | 22.93% | 41.69% | 70.80% | 95.93% | 5.96% | 131.11% | 91.38% | 92.8% | 7.20% | 47.60% | 38.30% |
| CAGR | 9.55% | 9.57% | 3.13% | 4.33% | 7.41% | 11.61% | 14.80% | 1.20% | 18.76% | 14.25% | — | — | — | — |
| Annualized volatility | 16.70% | 16.45% | 1.77% | 14.30% | 15.40% | 17.71% | 19.86% | 13.10% | 23.93% | 21.49% | — | — | — | — |
| Sharpe (0% risk-free) | 0.6345 | 0.6392 | 0.1696 | 0.3445 | 0.5209 | 0.7445 | 0.9172 | 0.1577 | 1.2035 | 0.7315 | — | — | — | — |
| Maximum drawdown | -25.12% | -25.08% | 4.36% | -32.56% | -27.98% | -21.99% | -18.28% | -39.64% | -14.21% | -30.90% | — | — | — | — |

## Comparator cumulative returns

| Cost | A1-BH | Control-BH | SPY ETF (uncosted) | Random median | Random 5th–95th | A1 percentile | Random > A1 | Random > control | Random > SPY |
|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| 0.00% cost | 91.86% | 58.07% | 62.87% | 56.51% | 23.24%–96.42% | 92.8% | 7.20% | 47.60% | 39.00% |
| 0.10% cost | 91.67% | 57.91% | 62.87% | 56.35% | 23.12%–96.23% | 92.8% | 7.20% | 47.60% | 38.70% |
| 0.25% cost | 91.38% | 57.68% | 62.87% | 56.12% | 22.93%–95.93% | 92.8% | 7.20% | 47.60% | 38.30% |

## Concentration, overlap, and frequent top-decile holdings

Contribution concentration is calculated from per-security chain-linked contributions including the initial cost allocation. Negative-contribution magnitude is shown as an absolute value in the plot. These are concentration diagnostics, not alternative strategies.

| Cost | Measure | Random median | Random 5th–95th | A1-BH | A1 empirical percentile |
|---:|---|---:|---:|---:|---:|
| 0.00% cost | Largest positive contribution | 16.37% | 7.60%–28.20% | 28.20% | 91.8% |
| 0.00% cost | Top-five positive share | 73.20% | 59.44%–89.04% | 79.05% | 73.6% |
| 0.00% cost | Largest negative contribution (signed) | -4.10% | -4.62%–-1.44% | -2.25% | 81.7% |
| 0.00% cost | Top-five negative share | 100.00% | 84.75%–100.00% | 100.00% | 70.2% |
| 0.10% cost | Largest positive contribution | 16.35% | 7.59%–28.17% | 28.17% | 91.8% |
| 0.10% cost | Top-five positive share | 73.22% | 59.47%–89.08% | 79.07% | 73.6% |
| 0.10% cost | Largest negative contribution (signed) | -4.10% | -4.62%–-1.44% | -2.25% | 81.7% |
| 0.10% cost | Top-five negative share | 100.00% | 84.70%–100.00% | 100.00% | 70.2% |
| 0.25% cost | Largest positive contribution | 16.32% | 7.57%–28.12% | 28.12% | 91.8% |
| 0.25% cost | Top-five positive share | 73.25% | 59.53%–89.14% | 79.11% | 73.6% |
| 0.25% cost | Largest negative contribution (signed) | -4.11% | -4.62%–-1.45% | -2.26% | 81.7% |
| 0.25% cost | Top-five negative share | 100.00% | 84.61%–100.00% | 100.00% | 72.4% |

### A1-BH initial-roster overlap

| Shared names with A1-BH | Simulations | Fraction |
|---:|---:|---:|
| 0 | 30 | 3.00% |
| 1 | 124 | 12.40% |
| 2 | 242 | 24.20% |
| 3 | 272 | 27.20% |
| 4 | 216 | 21.60% |
| 5 | 84 | 8.40% |
| 6 | 26 | 2.60% |
| 7 | 5 | 0.50% |
| 8 | 1 | 0.10% |

### Securities appearing most often in the top decile

The top decile is the 100 highest-return random portfolios at 0.10% cost. Repeated appearance reflects repeated random selection and realized performance in this one historical window; it is not independent evidence of predictive power.

| Ticker | permaticker | Top-decile appearances (of 100) |
|---|---:|---:|
| AVGO | 193427 | 51.0 |
| LLY | 199575 | 49.0 |
| NVDA | 196754 | 41.0 |
| AMD | 199991 | 35.0 |
| RDS.A | 166921 | 31.0 |
| HSBC | 124594 | 30.0 |
| GS | 197790 | 29.0 |
| ABBV | 191883 | 28.0 |
| XOM | 199739 | 28.0 |
| WMT | 199233 | 27.0 |
| AXP | 199971 | 25.0 |
| JPM | 199853 | 24.0 |
| TSM | 165889 | 23.0 |
| NVS | 166171 | 22.0 |
| TTE | 166612 | 22.0 |

## Figures

![Random total-return distributions](figures/stage9_return_distribution.png)

![Random CAGR distributions](figures/stage9_cagr_distribution.png)

![A1-BH empirical percentile](figures/stage9_a1bh_percentile.png)

![Contribution concentration](figures/stage9_concentration_comparison.png)

## Interpretation limits

These simulations are conditional on one initial top-100 universe, one formation date, and one roughly five-year period. A1-BH's incomplete first formation held 17 names, so the random portfolios are matched at 17 securities but not matched on signal or sector exposures. The random outcomes are not independent validation, a formal significance test, or proof of ROIC predictive power. A small number of exceptional securities can materially affect results.

Only close-adjusted price history and the existing validated corporate-action treatment are available here. If a random draw includes NVS (permaticker 166171), the October 4, 2023 SDZNY-related event is flagged, but child-security mapping and proceeds remain unresolved. No terminal return is invented. This limits interpretation for any affected portfolio.

2026 covers January 2 through November 18 only and is an incomplete calendar year. SPY is an ETF comparison series, not an official S&P 500 index return series. Results are descriptive and should not be generalized beyond this sampled universe and period.

## Outputs

- `data/processed/stage9_random_portfolio_results.parquet`: one outcome per simulation and cost scenario.
- `data/processed/stage9_random_portfolio_holdings.parquet`: exact 17-security rosters and primary-cost top-decile membership.
- `data/processed/stage9_random_portfolio_summary.parquet`: distributions, comparisons, overlap, concentration, and top-decile name frequencies.
- Four figures saved under `reports/figures/`.
