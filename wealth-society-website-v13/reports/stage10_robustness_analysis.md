# Stage 10 — A1-BH Robustness and Leave-One-Out Sensitivity Analysis

## Method

Each scenario starts from the original 17 saved A1-BH securities on December 31, 2021. It removes the stated security or securities, assigns equal initial weights across the remaining names, establishes at the January 3, 2022 close, and holds through November 18, 2026 without rebalancing. Daily close-adjusted returns, drifted weights, date calendar, and one-time initial transaction costs reuse the Stage 8B engine. These portfolios are reconstructed independently; no result is inferred by subtracting a security contribution.

The top-winner exclusions use the original realized attribution ranking. They are explicitly ex-post diagnostic sensitivities, not implementable strategies or an ex-ante rule. Stage 9's existing 1,000 random 17-stock portfolio results are read without being recomputed.

## Validation

- A no-exclusion Stage 10 reconstruction exactly reproduces saved A1-BH performance for each of the three cost scenarios within numerical tolerance.
- All sensitivity portfolios use the same 1,224 market-return dates (January 4, 2022 to November 18, 2026), one establishment row, initial turnover of 100%, no later turnover, and no later cost row.
- All 17 leave-one-out portfolios contain exactly 16 distinct original A1 securities. Top-winner exclusions contain 16, 15, 14, and 12 remaining original holdings.
- File hashes verify that the prior Stage 8B and Stage 9 inputs were unchanged.

## Leave-one-out results

Primary cost is 0.10%. Percentile is against the saved Stage 9 random cumulative-return distribution; it is descriptive.

| Removed ticker | Permanent ID | Return | CAGR | Volatility | Sharpe | Max drawdown | Change vs A1 return | Change vs A1 CAGR | Random percentile |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| AVGO | 193427 | 67.47% | 11.16% | 19.68% | 0.639 | -30.62% | -24.20% | -3.12% | 69.8% |
| NVDA | 196754 | 72.22% | 11.80% | 19.48% | 0.673 | -28.85% | -19.45% | -2.48% | 76.5% |
| WMT | 199233 | 86.16% | 13.60% | 22.76% | 0.677 | -32.20% | -5.51% | -0.68% | 89.6% |
| AMAT | 199948 | 89.33% | 13.99% | 20.65% | 0.740 | -29.46% | -2.33% | -0.29% | 91.2% |
| RY | 197204 | 90.22% | 14.10% | 22.23% | 0.708 | -31.66% | -1.45% | -0.18% | 92.1% |
| COST | 197593 | 90.90% | 14.19% | 22.29% | 0.710 | -31.63% | -0.76% | -0.09% | 92.2% |
| TD | 124682 | 91.99% | 14.32% | 22.09% | 0.719 | -31.49% | 0.33% | 0.04% | 93.0% |
| CSCO | 198061 | 92.63% | 14.40% | 21.80% | 0.729 | -30.48% | 0.96% | 0.12% | 93.3% |
| ORCL | 194684 | 94.99% | 14.69% | 21.14% | 0.757 | -31.08% | 3.32% | 0.40% | 94.6% |
| TM | 190232 | 95.87% | 14.79% | 21.94% | 0.741 | -31.11% | 4.21% | 0.51% | 94.7% |
| MDT | 170416 | 96.74% | 14.90% | 22.18% | 0.740 | -31.30% | 5.07% | 0.61% | 95.3% |
| SBUX | 198229 | 97.06% | 14.93% | 21.74% | 0.752 | -31.20% | 5.39% | 0.65% | 95.3% |
| LOW | 199568 | 97.63% | 15.00% | 21.86% | 0.752 | -31.27% | 5.97% | 0.72% | 95.4% |
| HD | 198999 | 97.81% | 15.02% | 21.86% | 0.753 | -30.84% | 6.15% | 0.74% | 95.4% |
| DIS | 197197 | 98.62% | 15.12% | 21.67% | 0.761 | -30.19% | 6.95% | 0.84% | 95.7% |
| CRM | 196078 | 98.90% | 15.15% | 21.56% | 0.765 | -29.95% | 7.24% | 0.87% | 95.7% |
| ACN | 193203 | 99.79% | 15.26% | 21.72% | 0.765 | -30.36% | 8.12% | 0.98% | 96.0% |

## Ex-post largest-winner exclusions

The excluded set is based on full-period realized contributions: AVGO (193427), NVDA (196754), WMT (199233), AMAT (199948), RY (197204).

| Excluded top contributors | Excluded tickers | Cost | Return | CAGR | Volatility | Sharpe | Max drawdown | Change vs A1 return | Random percentile |
|---:|---|---:|---:|---:|---:|---:|---:|---:|---:|
| 1 | AVGO | 0.00% | 67.64% | 11.18% | 19.68% | 0.639 | -30.55% | -24.22% | 69.8% |
| 1 | AVGO | 0.10% | 67.47% | 11.16% | 19.68% | 0.639 | -30.62% | -24.20% | 69.8% |
| 1 | AVGO | 0.25% | 67.22% | 11.13% | 19.68% | 0.639 | -30.72% | -24.16% | 69.8% |
| 2 | AVGO,NVDA | 0.00% | 45.26% | 7.96% | 17.21% | 0.533 | -28.47% | -46.60% | 30.8% |
| 2 | AVGO,NVDA | 0.10% | 45.11% | 7.94% | 17.21% | 0.533 | -28.54% | -46.55% | 30.8% |
| 2 | AVGO,NVDA | 0.25% | 44.90% | 7.91% | 17.21% | 0.533 | -28.64% | -46.48% | 30.8% |
| 3 | AVGO,NVDA,WMT | 0.00% | 35.63% | 6.45% | 18.18% | 0.436 | -30.00% | -56.23% | 16.6% |
| 3 | AVGO,NVDA,WMT | 0.10% | 35.49% | 6.43% | 18.18% | 0.436 | -30.00% | -56.17% | 16.6% |
| 3 | AVGO,NVDA,WMT | 0.25% | 35.29% | 6.40% | 18.18% | 0.436 | -30.08% | -56.09% | 16.6% |
| 5 | AVGO,NVDA,WMT,AMAT,RY | 0.00% | 21.21% | 4.03% | 17.63% | 0.313 | -29.60% | -70.65% | 3.4% |
| 5 | AVGO,NVDA,WMT,AMAT,RY | 0.10% | 21.09% | 4.00% | 17.63% | 0.313 | -29.60% | -70.58% | 3.4% |
| 5 | AVGO,NVDA,WMT,AMAT,RY | 0.25% | 20.91% | 3.97% | 17.63% | 0.313 | -29.64% | -70.47% | 3.4% |

## Contribution concentration

Measures use the original saved A1-BH 0.10%-cost chain-linked contribution accounting. Random comparisons appear only when Stage 9 saved the same definition; top-three/top-ten positive and top-three negative shares therefore remain unpaired rather than approximated.

| Measure | A1-BH | Random comparison available | Random median | Random 5th–95th | A1 percentile |
|---|---:|---|---:|---:|---:|
| largest positive contribution | 28.17% | yes | 16.35% | 7.59%–28.17% | 91.8% |
| top 1 positive share | 29.01% | no | — | — | — |
| top 3 positive share | 64.30% | no | — | — | — |
| top 5 positive share | 79.07% | yes | 73.22% | 59.47%–89.08% | 73.6% |
| top 10 positive share | 99.03% | no | — | — | — |
| largest negative contribution | -2.25% | yes | -4.10% | -4.62%–-1.44% | 81.7% |
| top 3 negative share | 88.69% | no | — | — | — |
| top 5 negative share | 100.00% | yes | 100.00% | 84.70%–100.00% | 70.2% |

## Figures

![Leave-one-out](figures/stage10_leave_one_out.png)

![Winner exclusions](figures/stage10_winner_exclusion.png)

![Contribution concentration](figures/stage10_contribution_concentration.png)

## Limits

This is one initial cohort over one historical period. It cannot establish general ROIC predictive power. Removing realized winners is useful for diagnosing dependence on a few names, but it is ex-post and cannot be treated as an investable alternative. The saved NVS/SDZNY corporate-action issue remains unresolved; NVS is not in the initial A1-BH roster and therefore does not affect these A1 sensitivities. 2026 ends November 18 and is incomplete.
