# A1 Performance Analysis

## Executive summary

This report measures the realized daily return series from Stage 6. It is a short historical research sample, not evidence of persistent alpha or an out-of-sample test. SPY is an ETF proxy, not the official S&P 500 index.

Primary A1 is the 0.1% transaction-cost scenario. The first 2021-12-31 formation has 17 rather than 20 holdings and remains included in primary results with its Stage 6 incomplete-roster flag. The final holding period ends at 2026-11-18 and 2026 is partial.

## Methodology and assumptions

- Uses Stage 6 daily portfolio rows and SPY ETF adjusted-price rows without changing portfolio construction. Signal execution remains one XNYS session after formation, implemented at that close. Initial-establishment costs are applied as a wealth haircut before the first market return.
- Cumulative wealth begins at 1.0, applies initial establishment cost, then compounds daily net returns. CAGR uses elapsed calendar days divided by 365.2425 from initial effective date to last return date. Volatility and Sharpe use daily returns and 252 sessions/year; primary Sharpe assumes zero risk-free rate. Maximum drawdown includes the initial cost haircut and initial capital peak.
- Daily metrics require complete daily observations. 2026 is incomplete through November 18. No daily observations were dropped or filled.
- Transaction cost is preserved from Stage 6: 0%, 0.1%, and 0.25%, charged on two-sided turnover at rebalance closes. Turnover includes initial establishment from cash.

## Main performance table

| series | observations | cumulative_total_return | cagr | annualized_volatility | sharpe_rf_zero | maximum_drawdown | best_daily_return | worst_daily_return | positive_day_fraction | total_turnover | cumulative_transaction_cost_fraction |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| A1_high_roic\|cost=0.0000% | 1224 | 0.2307 | 0.0435 | 0.2140 | 0.3067 | -0.3478 | 0.0873 | -0.0788 | 0.5204 | 9.0999 | 0.0000 |
| A1_high_roic\|cost=0.1000% | 1224 | 0.2195 | 0.0416 | 0.2140 | 0.2989 | -0.3500 | 0.0873 | -0.0788 | 0.5204 | 9.0999 | 0.0091 |
| A1_high_roic\|cost=0.2500% | 1224 | 0.2030 | 0.0386 | 0.2141 | 0.2872 | -0.3532 | 0.0873 | -0.0788 | 0.5204 | 9.0999 | 0.0227 |
| top100_equal_weight_control\|cost=0.0000% | 1224 | 0.5755 | 0.0978 | 0.1594 | 0.6668 | -0.2428 | 0.0783 | -0.0630 | 0.5229 | 4.9683 | 0.0000 |
| top100_equal_weight_control\|cost=0.1000% | 1224 | 0.5677 | 0.0966 | 0.1594 | 0.6617 | -0.2440 | 0.0783 | -0.0630 | 0.5229 | 4.9683 | 0.0050 |
| top100_equal_weight_control\|cost=0.2500% | 1224 | 0.5560 | 0.0950 | 0.1594 | 0.6540 | -0.2458 | 0.0783 | -0.0630 | 0.5221 | 4.9683 | 0.0124 |

## Calendar-year returns

2026 is an incomplete calendar year through 2026-11-18.

| series | year | annual_return | partial_calendar_year |
| --- | --- | --- | --- |
| A1_high_roic\|cost=0.0000% | 2022 | -0.2470 | False |
| A1_high_roic\|cost=0.0000% | 2023 | 0.4124 | False |
| A1_high_roic\|cost=0.0000% | 2024 | 0.1889 | False |
| A1_high_roic\|cost=0.0000% | 2025 | 0.1067 | False |
| A1_high_roic\|cost=0.0000% | 2026 | -0.1205 | True |
| A1_high_roic\|cost=0.1000% | 2022 | -0.2487 | False |
| A1_high_roic\|cost=0.1000% | 2023 | 0.4107 | False |
| A1_high_roic\|cost=0.1000% | 2024 | 0.1876 | False |
| A1_high_roic\|cost=0.1000% | 2025 | 0.1050 | False |
| A1_high_roic\|cost=0.1000% | 2026 | -0.1222 | True |
| A1_high_roic\|cost=0.2500% | 2022 | -0.2513 | False |
| A1_high_roic\|cost=0.2500% | 2023 | 0.4082 | False |
| A1_high_roic\|cost=0.2500% | 2024 | 0.1855 | False |
| A1_high_roic\|cost=0.2500% | 2025 | 0.1024 | False |
| A1_high_roic\|cost=0.2500% | 2026 | -0.1247 | True |
| top100_equal_weight_control\|cost=0.0000% | 2022 | -0.1418 | False |
| top100_equal_weight_control\|cost=0.0000% | 2023 | 0.2195 | False |
| top100_equal_weight_control\|cost=0.0000% | 2024 | 0.1695 | False |
| top100_equal_weight_control\|cost=0.0000% | 2025 | 0.2059 | False |
| top100_equal_weight_control\|cost=0.0000% | 2026 | 0.0675 | True |
| top100_equal_weight_control\|cost=0.1000% | 2022 | -0.1423 | False |
| top100_equal_weight_control\|cost=0.1000% | 2023 | 0.2187 | False |
| top100_equal_weight_control\|cost=0.1000% | 2024 | 0.1687 | False |
| top100_equal_weight_control\|cost=0.1000% | 2025 | 0.2048 | False |
| top100_equal_weight_control\|cost=0.1000% | 2026 | 0.0663 | True |
| top100_equal_weight_control\|cost=0.2500% | 2022 | -0.1431 | False |
| top100_equal_weight_control\|cost=0.2500% | 2023 | 0.2176 | False |
| top100_equal_weight_control\|cost=0.2500% | 2024 | 0.1674 | False |
| top100_equal_weight_control\|cost=0.2500% | 2025 | 0.2031 | False |
| top100_equal_weight_control\|cost=0.2500% | 2026 | 0.0645 | True |
| SPY ETF | 2022 | -0.1864 | False |
| SPY ETF | 2023 | 0.2619 | False |
| SPY ETF | 2024 | 0.2489 | False |
| SPY ETF | 2025 | 0.1771 | False |
| SPY ETF | 2026 | 0.0792 | True |

## Transaction-cost sensitivity

| series | cumulative_total_return | cagr | total_turnover | cumulative_transaction_cost_fraction |
| --- | --- | --- | --- | --- |
| A1_high_roic\|cost=0.0000% | 0.2307 | 0.0435 | 9.0999 | 0.0000 |
| A1_high_roic\|cost=0.1000% | 0.2195 | 0.0416 | 9.0999 | 0.0091 |
| A1_high_roic\|cost=0.2500% | 0.2030 | 0.0386 | 9.0999 | 0.0227 |

## Initial incomplete-formation sensitivity

The exclusion sensitivity begins with the first complete formation's effective date (2022-04-01); the first quarter is not backfilled.

| series | start_date | end_date | observations | cumulative_total_return | cagr | annualized_volatility | sharpe_rf_zero | maximum_drawdown | best_daily_return | worst_daily_return | positive_day_fraction | elapsed_calendar_years | initial_effective_date | initial_establishment_net_return |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| A1_high_roic\|exclude_first_formation\|cost=0.0000% | 2022-04-04 00:00:00 | 2026-11-18 00:00:00 | 1162 | 0.3492 | 0.0668 | 0.2133 | 0.4112 | -0.2968 | 0.0873 | -0.0788 | 0.5275 | 4.6243 | 2022-04-01 00:00:00 | -0.0000 |
| A1_high_roic\|exclude_first_formation\|cost=0.1000% | 2022-04-04 00:00:00 | 2026-11-18 00:00:00 | 1162 | 0.3393 | 0.0651 | 0.2134 | 0.4047 | -0.2973 | 0.0873 | -0.0788 | 0.5275 | 4.6243 | 2022-04-01 00:00:00 | -0.0010 |
| A1_high_roic\|exclude_first_formation\|cost=0.2500% | 2022-04-04 00:00:00 | 2026-11-18 00:00:00 | 1162 | 0.3245 | 0.0625 | 0.2134 | 0.3949 | -0.2979 | 0.0873 | -0.0788 | 0.5275 | 4.6243 | 2022-04-01 00:00:00 | -0.0025 |
| top100_equal_weight_control\|exclude_first_formation\|cost=0.0000% | 2022-04-04 00:00:00 | 2026-11-18 00:00:00 | 1162 | 0.6660 | 0.1165 | 0.1571 | 0.7833 | -0.2055 | 0.0783 | -0.0630 | 0.5284 | 4.6243 | 2022-04-01 00:00:00 | -0.0000 |
| top100_equal_weight_control\|exclude_first_formation\|cost=0.1000% | 2022-04-04 00:00:00 | 2026-11-18 00:00:00 | 1162 | 0.6581 | 0.1153 | 0.1571 | 0.7782 | -0.2058 | 0.0783 | -0.0630 | 0.5284 | 4.6243 | 2022-04-01 00:00:00 | -0.0010 |
| top100_equal_weight_control\|exclude_first_formation\|cost=0.2500% | 2022-04-04 00:00:00 | 2026-11-18 00:00:00 | 1162 | 0.6464 | 0.1136 | 0.1571 | 0.7705 | -0.2063 | 0.0783 | -0.0630 | 0.5275 | 4.6243 | 2022-04-01 00:00:00 | -0.0025 |

## NVS corporate-action sensitivity

No SDZNY child identifier or proceeds are invented. The primary series is untouched. The sensitivity removes the flagged 2023-10-04 event-date return observations where NVS is held; it is a narrow one-day exclusion, not a reconstruction of the child security. This changes the comparison series by omitting one control date and does not renormalize portfolio holdings.

| series | start_date | end_date | observations | cumulative_total_return | cagr | annualized_volatility | sharpe_rf_zero | maximum_drawdown | best_daily_return | worst_daily_return | positive_day_fraction | elapsed_calendar_years |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| A1_high_roic\|exclude_NVS_event_date\|cost=0.0000% | 2022-01-04 00:00:00 | 2026-11-18 00:00:00 | 1224 | 0.2307 | 0.0435 | 0.2140 | 0.3067 | -0.3472 | 0.0873 | -0.0788 | 0.5204 | 4.8707 |
| A1_high_roic\|exclude_NVS_event_date\|cost=0.1000% | 2022-01-04 00:00:00 | 2026-11-18 00:00:00 | 1224 | 0.2208 | 0.0418 | 0.2140 | 0.2989 | -0.3487 | 0.0873 | -0.0788 | 0.5204 | 4.8707 |
| A1_high_roic\|exclude_NVS_event_date\|cost=0.2500% | 2022-01-04 00:00:00 | 2026-11-18 00:00:00 | 1224 | 0.2060 | 0.0392 | 0.2141 | 0.2872 | -0.3510 | 0.0873 | -0.0788 | 0.5204 | 4.8707 |
| top100_equal_weight_control\|exclude_NVS_event_date\|cost=0.0000% | 2022-01-04 00:00:00 | 2026-11-18 00:00:00 | 1223 | 0.5698 | 0.0970 | 0.1595 | 0.6624 | -0.2423 | 0.0783 | -0.0630 | 0.5225 | 4.8707 |
| top100_equal_weight_control\|exclude_NVS_event_date\|cost=0.1000% | 2022-01-04 00:00:00 | 2026-11-18 00:00:00 | 1223 | 0.5636 | 0.0961 | 0.1595 | 0.6573 | -0.2427 | 0.0783 | -0.0630 | 0.5225 | 4.8707 |
| top100_equal_weight_control\|exclude_NVS_event_date\|cost=0.2500% | 2022-01-04 00:00:00 | 2026-11-18 00:00:00 | 1223 | 0.5543 | 0.0948 | 0.1595 | 0.6496 | -0.2434 | 0.0783 | -0.0630 | 0.5217 | 4.8707 |

## Interpretation and limitations

Only about five years and 20 quarterly formations are represented. Results can depend heavily on market regime, a small number of quarters, and concentration in a limited set of names. Sharpe and CAGR are unstable estimates at this sample length. The first A1 roster is incomplete; the terminal period is partial. `closeadj` and corporate-action coverage have unresolved economic and point-in-time vintage limitations, including the SDZNY mapping. No significance tests were performed, and no parameters were optimized.

Annual consistency should be read from the calendar-year table and chart; a few strong or weak years can dominate this sample. Positive excess return, if observed, is a reason for further investigation, not proof of skill.

## Conclusion and next step

Treat these results as exploratory. The next research step should be to validate the most influential security-period contributions and corporate-action treatment, then extend to independent periods or a broader history if licensed data permits. Do not tune the strategy on this same sample.

## Figures

![Cumulative wealth](figures/stage7_cumulative_wealth.png)
![Drawdown](figures/stage7_drawdown.png)
![Annual returns](figures/stage7_annual_returns.png)
![Cost sensitivity](figures/stage7_cost_sensitivity.png)
