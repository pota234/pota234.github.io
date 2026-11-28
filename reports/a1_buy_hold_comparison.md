# Stage 8B — Initial High-ROIC Buy-and-Hold Experiment

## Research question and methodology

This experiment asks whether holding the initial high-ROIC selection produced a different result from quarterly reselection. It uses saved local data only. Stage 6 construction and Stage 7 quarterly results were not changed. The Stage 6 portfolio engine supplies execution lag, close-adjusted prices, weight drift, missing-data behavior, and transaction costs; Stage 8A contribution accounting is reused.

Signals and the historical top-100 universe were formed after the December 31, 2021 close. Initial positions became effective at the next XNYS close, January 3, 2022. The 1,224 market-return intervals run January 4, 2022 through November 18, 2026. 2026 is partial. The saved point-in-time ROIC eligibility and ranking are used as-is and are not refreshed.

## Portfolio construction and initial holdings

The first A1 formation was incomplete: 17 securities passed the saved eligibility rules. They received equal initial weights of 5.882353%; no securities were added to reach 20. Control-BH holds the same formation-date top 100 at 1.0000% each. Both rosters remain fixed; weights drift naturally.

### Exact A1-BH initial holdings

| ROIC rank | Ticker at formation | permaticker | ROIC raw (display %) | Filing/availability date | Weight |
|---:|---|---:|---:|---|---:|
| 1 | ACN | 193203 | 0.672 (67.2%) | 2021-12-16 | 5.882353% |
| 2 | AMAT | 199948 | 0.462 (46.2%) | 2021-12-17 | 5.882353% |
| 3 | CSCO | 198061 | 0.445 (44.5%) | 2021-11-23 | 5.882353% |
| 4 | HD | 198999 | 0.295 (29.5%) | 2021-11-23 | 5.882353% |
| 5 | NVDA | 196754 | 0.277 (27.7%) | 2021-11-22 | 5.882353% |
| 6 | COST | 197593 | 0.243 (24.3%) | 2021-12-22 | 5.882353% |
| 7 | LOW | 199568 | 0.231 (23.1%) | 2021-11-24 | 5.882353% |
| 8 | AVGO | 193427 | 0.203 (20.3%) | 2021-12-17 | 5.882353% |
| 9 | SBUX | 198229 | 0.158 (15.8%) | 2021-11-19 | 5.882353% |
| 10 | CRM | 196078 | 0.116 (11.6%) | 2021-12-02 | 5.882353% |
| 11 | MDT | 170416 | 0.116 (11.6%) | 2021-12-02 | 5.882353% |
| 12 | ORCL | 194684 | 0.105 (10.5%) | 2021-12-10 | 5.882353% |
| 13 | WMT | 199233 | 0.089 (8.9%) | 2021-12-01 | 5.882353% |
| 14 | TM | 190232 | 0.071 (7.1%) | 2021-11-30 | 5.882353% |
| 15 | DIS | 197197 | 0.038 (3.8%) | 2021-11-24 | 5.882353% |
| 16 | RY | 197204 | 0.014 (1.4%) | 2021-12-01 | 5.882353% |
| 17 | TD | 124682 | 0.010 (1.0%) | 2021-12-02 | 5.882353% |

### Exact Control-BH initial holdings

| Market-cap rank | Ticker at formation | permaticker | Weight |
|---:|---|---:|---:|
| 1 | AAPL | 199059 | 1.0000% |
| 2 | MSFT | 198508 | 1.0000% |
| 3 | GOOGL | 195146 | 1.0000% |
| 4 | AMZN | 197029 | 1.0000% |
| 5 | TSLA | 194897 | 1.0000% |
| 6 | FB | 194817 | 1.0000% |
| 7 | NVDA | 196754 | 1.0000% |
| 8 | BRK.B | 196523 | 1.0000% |
| 9 | TSM | 165889 | 1.0000% |
| 10 | UNH | 198744 | 1.0000% |
| 11 | JPM | 199853 | 1.0000% |
| 12 | V | 193960 | 1.0000% |
| 13 | JNJ | 199185 | 1.0000% |
| 14 | HD | 198999 | 1.0000% |
| 15 | WMT | 199233 | 1.0000% |
| 16 | PG | 199411 | 1.0000% |
| 17 | BAC | 199495 | 1.0000% |
| 18 | MA | 195805 | 1.0000% |
| 19 | PFE | 199428 | 1.0000% |
| 20 | ASML | 189471 | 1.0000% |
| 21 | BABA | 167247 | 1.0000% |
| 22 | DIS | 197197 | 1.0000% |
| 23 | AVGO | 193427 | 1.0000% |
| 24 | ACN | 193203 | 1.0000% |
| 25 | ADBE | 198450 | 1.0000% |
| 26 | CSCO | 198061 | 1.0000% |
| 27 | NFLX | 196547 | 1.0000% |
| 28 | LLY | 199575 | 1.0000% |
| 29 | NKE | 199060 | 1.0000% |
| 30 | TMO | 199287 | 1.0000% |
| 31 | XOM | 199739 | 1.0000% |
| 32 | NVO | 123180 | 1.0000% |
| 33 | TM | 190232 | 1.0000% |
| 34 | KO | 199839 | 1.0000% |
| 35 | COST | 197593 | 1.0000% |
| 36 | CRM | 196078 | 1.0000% |
| 37 | ABT | 199997 | 1.0000% |
| 38 | PEP | 199433 | 1.0000% |
| 39 | ABBV | 191883 | 1.0000% |
| 40 | DHR | 199122 | 1.0000% |
| 41 | ORCL | 194684 | 1.0000% |
| 42 | CMCSA | 195656 | 1.0000% |
| 43 | CVX | 199327 | 1.0000% |
| 44 | PYPL | 178719 | 1.0000% |
| 45 | VZ | 198739 | 1.0000% |
| 46 | INTC | 199626 | 1.0000% |
| 47 | QCOM | 198399 | 1.0000% |
| 48 | MCD | 199552 | 1.0000% |
| 49 | NVS | 166171 | 1.0000% |
| 50 | MRK | 199137 | 1.0000% |
| 51 | WFC | 199475 | 1.0000% |
| 52 | UPS | 196291 | 1.0000% |
| 53 | NEE | 198642 | 1.0000% |
| 54 | INTU | 197671 | 1.0000% |
| 55 | LIN | 113554 | 1.0000% |
| 56 | MS | 197692 | 1.0000% |
| 57 | T | 198738 | 1.0000% |
| 58 | AZN | 124621 | 1.0000% |
| 59 | LOW | 199568 | 1.0000% |
| 60 | TXN | 199289 | 1.0000% |
| 61 | AMD | 199991 | 1.0000% |
| 62 | SHOP | 167284 | 1.0000% |
| 63 | RDS.A | 166921 | 1.0000% |
| 64 | SAP | 166758 | 1.0000% |
| 65 | UNP | 199262 | 1.0000% |
| 66 | SCHW | 199093 | 1.0000% |
| 67 | SONY | 190337 | 1.0000% |
| 68 | BHP | 124612 | 1.0000% |
| 69 | RY | 197204 | 1.0000% |
| 70 | PM | 193811 | 1.0000% |
| 71 | TMUS | 195192 | 1.0000% |
| 72 | HON | 198566 | 1.0000% |
| 73 | DEO | 124596 | 1.0000% |
| 74 | UL | 124273 | 1.0000% |
| 75 | TD | 124682 | 1.0000% |
| 76 | AMAT | 199948 | 1.0000% |
| 77 | MDT | 170416 | 1.0000% |
| 78 | BLK | 194456 | 1.0000% |
| 79 | BMY | 199891 | 1.0000% |
| 80 | SBUX | 198229 | 1.0000% |
| 81 | CVS | 199546 | 1.0000% |
| 82 | EL | 197192 | 1.0000% |
| 83 | AMT | 196669 | 1.0000% |
| 84 | TTE | 166612 | 1.0000% |
| 85 | NOW | 194342 | 1.0000% |
| 86 | RTX | 199251 | 1.0000% |
| 87 | ISRG | 196885 | 1.0000% |
| 88 | GS | 197790 | 1.0000% |
| 89 | AMGN | 199084 | 1.0000% |
| 90 | AXP | 199971 | 1.0000% |
| 91 | SNY | 166742 | 1.0000% |
| 92 | HSBC | 124594 | 1.0000% |
| 93 | PLD | 196757 | 1.0000% |
| 94 | SE | 120655 | 1.0000% |
| 95 | BUD | 165869 | 1.0000% |
| 96 | IBM | 199623 | 1.0000% |
| 97 | C | 198215 | 1.0000% |
| 98 | HDB | 190755 | 1.0000% |
| 99 | BA | 199900 | 1.0000% |
| 100 | CHTR | 196283 | 1.0000% |

## Five-portfolio performance comparison

A1 Quarterly and Control Quarterly are copied from saved Stage 7 performance metrics. Buy-and-hold figures are from the saved Stage 8B calculations. SPY is calculated from the existing Stage 7 daily adjusted-price return series because the Stage 7 metrics Parquet does not contain an SPY metric row; the same zero-risk-free, 252-session, elapsed-calendar-time CAGR, and initial-wealth drawdown conventions are used. SPY is an ETF benchmark, not the official index.

| Portfolio | Cost scenario | Total return | CAGR | Ann. volatility | Sharpe (rf=0) | Max drawdown | Initial fee | Total cost fraction | Turnover |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| A1 Quarterly | 0.00% | 23.07% | 4.35% | 21.40% | 0.307 | -34.78% | 0.000% | 0.000% | 9.0999 |
| A1 Quarterly | 0.10% | 21.95% | 4.16% | 21.40% | 0.299 | -35.00% | 0.100% | 0.910% | 9.0999 |
| A1 Quarterly | 0.25% | 20.30% | 3.86% | 21.41% | 0.287 | -35.32% | 0.250% | 2.275% | 9.0999 |
| A1-BH | 0.00% | 91.86% | 14.31% | 21.49% | 0.732 | -30.72% | 0.000% | 0.000% | 1.0000 |
| A1-BH | 0.10% | 91.67% | 14.28% | 21.49% | 0.732 | -30.79% | 0.100% | 0.100% | 1.0000 |
| A1-BH | 0.25% | 91.38% | 14.25% | 21.49% | 0.732 | -30.90% | 0.250% | 0.250% | 1.0000 |
| Control Quarterly | 0.00% | 57.55% | 9.78% | 15.94% | 0.667 | -24.28% | 0.000% | 0.000% | 4.9683 |
| Control Quarterly | 0.10% | 56.77% | 9.66% | 15.94% | 0.662 | -24.40% | 0.100% | 0.497% | 4.9683 |
| Control Quarterly | 0.25% | 55.60% | 9.50% | 15.94% | 0.654 | -24.58% | 0.250% | 1.242% | 4.9683 |
| Control-BH | 0.00% | 58.07% | 9.85% | 15.29% | 0.693 | -24.30% | 0.000% | 0.000% | 1.0000 |
| Control-BH | 0.10% | 57.91% | 9.83% | 15.29% | 0.693 | -24.38% | 0.100% | 0.100% | 1.0000 |
| Control-BH | 0.25% | 57.68% | 9.79% | 15.29% | 0.693 | -24.49% | 0.250% | 0.250% | 1.0000 |
| SPY ETF | 0.00% | 62.87% | 10.53% | 17.36% | 0.665 | -24.47% | 0.000% | 0.000% | 0.0000 |

The 0% rows are gross of trading costs. The 0.10% and 0.25% rows are net of the applicable Stage 6 costs. For buy-and-hold portfolios, costs are charged only on initial establishment; turnover is 1.0 from cash and subsequent turnover is zero. The 2022-01-03 establishment haircut is included once in total return, CAGR, and drawdown. Daily volatility/Sharpe and annual returns use market-return observations from January 4 onward, matching Stage 7.

## Annual performance (0.10% costs)

Annual returns compound the market-period daily returns within each year. Following Stage 7, the initial establishment fee is not assigned to a calendar year. 2026 is incomplete through November 18.

| Portfolio | 2022 | 2023 | 2024 | 2025 | 2026 |
|---|---:|---:|---:|---:|---:|
| A1 Quarterly | -24.87% | 41.07% | 18.76% | 10.50% | -12.22% |
| A1-BH | -23.63% | 37.20% | 44.58% | 24.81% | 1.47% |
| Control Quarterly | -14.23% | 21.87% | 16.87% | 20.48% | 6.63% |
| Control-BH | -13.69% | 18.87% | 19.01% | 20.96% | 7.03% |
| SPY ETF | -18.64% | 26.19% | 24.89% | 17.71% | 7.92% |

## Growth and drawdowns

![Five-portfolio cumulative growth](figures/a1_buy_hold_comparison.png)

![Five-portfolio drawdowns](figures/a1_buy_hold_drawdowns.png)

## Security contribution analysis (0.10% costs)

Contributions use the existing Stage 8A convention: beginning NAV × actual pre-return weight × daily close-adjusted return, chain-linked through time; initial cost is allocated to purchases by target weight. These are weighted portfolio contributions, not standalone stock-return rankings.

### A1-BH

The top five positive contributors generated 79.07% of all positive security contribution. The five largest detractors generated 100.00% of total negative contribution magnitude. Positive contribution sums to 97.10%; negative contribution sums to -5.43%.

| permaticker | Ticker | Net contribution | Gross | Cost | Active days |
|---:|---|---:|---:|---:|---:|
| 193427 | AVGO | 28.17% | 28.17% | -0.01% | 1225 |
| 196754 | NVDA | 23.69% | 23.70% | -0.01% | 1225 |
| 199233 | WMT | 10.57% | 10.58% | -0.01% | 1225 |
| 199948 | AMAT | 7.59% | 7.60% | -0.01% | 1225 |
| 197204 | RY | 6.76% | 6.76% | -0.01% | 1225 |
| 193203 | ACN | -2.25% | -2.25% | -0.01% | 1225 |
| 196078 | CRM | -1.42% | -1.41% | -0.01% | 1225 |
| 197197 | DIS | -1.15% | -1.15% | -0.01% | 1225 |
| 198999 | HD | -0.39% | -0.39% | -0.01% | 1225 |
| 199568 | LOW | -0.22% | -0.22% | -0.01% | 1225 |
### Control-BH

The top five positive contributors generated 27.39% of all positive security contribution. The five largest detractors generated 38.77% of total negative contribution magnitude. Positive contribution sums to 67.29%; negative contribution sums to -9.38%.

| permaticker | Ticker | Net contribution | Gross | Cost | Active days |
|---:|---|---:|---:|---:|---:|
| 193427 | AVGO | 4.79% | 4.79% | -0.00% | 1225 |
| 199575 | LLY | 4.31% | 4.31% | -0.00% | 1225 |
| 196754 | NVDA | 4.03% | 4.03% | -0.00% | 1225 |
| 124594 | HSBC | 2.78% | 2.78% | -0.00% | 1225 |
| 199991 | AMD | 2.53% | 2.53% | -0.00% | 1225 |
| 196283 | CHTR | -0.79% | -0.78% | -0.00% | 1225 |
| 199060 | NKE | -0.76% | -0.76% | -0.00% | 1225 |
| 178719 | PYPL | -0.70% | -0.70% | -0.00% | 1225 |
| 197192 | EL | -0.70% | -0.70% | -0.00% | 1225 |
| 120655 | SE | -0.69% | -0.69% | -0.00% | 1225 |

![Largest positive and negative security contributions](figures/a1_buy_hold_contributions.png)

The 17-name A1-BH portfolio starts at 5.88% per holding versus 1% in Control-BH. As a result, individual companies can have more influence in A1-BH. This concentration is descriptive; the experiment does not infer causal ROIC predictiveness.

## Selection effects versus rebalancing

A1-BH versus Control-BH compares initial ROIC selection against the same-date top-100 universe under a shared buy-and-hold policy. A1 Quarterly versus Control Quarterly compares selection within the existing quarterly process. A1-BH versus A1 Quarterly also changes signal refresh, universe snapshots, and trade timing, so it is not a pure causal estimate of rebalancing. The incomplete 17-name first A1 formation also differs from the 20-name quarterly target.

This is one initial cohort in a roughly five-year market window, not a statistical test. It cannot establish that ROIC predicts future returns.

## Limitations and validation

- All 17 A1-BH and all 100 Control-BH securities have valid consecutive daily prices through November 18, 2026 under the Stage 6 policy; no missing observations were filled or silently dropped.
- Stage 6 adjusted-price and corporate-action treatment is retained. Control-BH holds NVS (permaticker 166171) through the 2023-10-04 SDZNY spinoff event; the three cost-scenario daily rows are flagged. A1-BH does not hold NVS at the event. The child mapping and shareholder proceeds remain unresolved; returns are not supplemented with invented proceeds.
- SPY is an ETF proxy, not an official S&P 500 index return series.
- All five portfolio return streams use identical 1,224 market dates. Buy-and-hold portfolios have one initial establishment and no later rebalances or transaction costs.
- Initial weights sum to 100% for both portfolios. Daily security contributions reconcile to performance totals for all six buy-and-hold portfolio/cost combinations within floating-point precision.
- The saved Stage 6, Stage 7, and Stage 8A input files were read-only during generation. No API requests or data purchases were made.

## Conclusion

The buy-and-hold versus buy-and-hold comparison isolates the initial ROIC selection more closely than a comparison with SPY. Comparing A1-BH with A1 Quarterly changes both reselection and trading policy, so it cannot isolate rebalancing alone. Results are exploratory historical evidence, not an investment recommendation or proof of predictive power.
