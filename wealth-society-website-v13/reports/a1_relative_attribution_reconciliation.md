# Stage 8A.1 — Relative Attribution Reconciliation

## Conclusion

The previously reported +16.90 pp is the saved net relative contribution of securities appearing in A1, calculated as A1 contributions less control contributions for those same permanent identifiers. It excludes control-only holdings. A1 is a subset of the top-100 universe at every formation: there are 0 A1-only formation/security keys. The control-only contribution is -51.7106 pp; together, matched names and control-only names explain the overall -34.8132 pp A1-minus-control terminal wealth difference.

An independent daily bridge using actual Stage 6 weights, close-adjusted returns, execution timing, separate portfolio wealth paths, and transaction costs also reconciles. No balancing plug was used.

## Common comparison basis

Both strategies use the 0.1% transaction-cost scenario, identical dates (one initial-establishment row plus 1,224 market intervals), initial capital of 1.0, and common market-return dates 2022-01-04 through 2026-11-18. Initial-establishment costs are included once; both portfolios have the same 0.1% initial funding haircut because Stage 6 records turnover of 1.0 for each initial investment.

| Series | Cumulative return at 0% costs | Cumulative return at 0.1% costs | Net terminal wealth |
|---|---:|---:|---:|
| A1 high ROIC | 23.0694% | 21.9541% | 1.21954139 |
| Top-100 equal-weight control | 57.5483% | 56.7673% | 1.56767328 |
| A1 minus control | -34.4789% | -34.8132% | -0.34813189 wealth difference |

Summed daily arithmetic active returns are -19.7518 pp gross and -20.1636 pp net. These sums are not compounded cumulative-return differences. The net cumulative gap is -34.8132 pp, from comparing the two separately compounded terminal wealth paths. The cumulative cost-scenario effect on the terminal gap (net gap minus 0%-cost gap) is -0.3343 pp. It differs from the direct cash-cost bridge below because costs change the NAV invested in later periods.

## The omitted control-only exposure

| Matched-name bridge from saved Stage 8A fields | Contribution |
|---|---:|
| A1 chain-linked contributions across its securities | +21.9541 pp |
| Control chain-linked contributions for those same A1 identifiers | +5.0568 pp |
| Saved matched-security relative contributions | +16.8974 pp |
| Control-only securities omitted by that comparison | -51.7106 pp |
| A1 minus the full control | -34.8132 pp |

The control-only amount is the control total less its contributions for A1 identifiers in the saved attribution file. It is not an arbitrary plug: the separate daily weight/price bridge below independently reproduces the terminal difference. The saved +16.90 pp is a valid matched-name subtotal, but not a full active-return attribution.

## Exact daily wealth-difference bridge

For each security, market wealth difference is NAV_A × weight_A × return minus NAV_C × weight_C × return. The weight/NAV interaction is split symmetrically using the midpoint identity: mean(NAV) × (weight_A − weight_C) × return is the weight/allocation term; mean(weight) × (NAV_A − NAV_C) × return is the NAV/compounding term. Absent holdings have zero weight. Costs and initial funding difference are separate. This is an exact accounting split, not a causal estimate.

| Component (percentage points of initial capital) | Contribution to terminal wealth gap |
|---|---:|
| Matched securities — weight/allocation | +16.9148 pp |
| A1-only securities — weight/allocation | +0.0000 pp |
| Control-only securities — weight/allocation | -51.7484 pp |
| Matched securities — NAV/compounding | +0.7658 pp |
| A1-only securities — NAV/compounding | +0.0000 pp |
| Control-only securities — NAV/compounding | -0.3279 pp |
| Transaction-cost difference, direct daily cash effect | -0.4175 pp |
| Initial-establishment difference | +0.0000 pp |
| Unexplained residual | -0.0000 pp |
| **Total terminal wealth difference** | **-34.8132 pp** |

Grouped weight/allocation terms sum to -34.8336 pp; NAV/compounding terms sum to +0.4379 pp. The direct transaction-cost cash effect is -0.4175 pp. Maximum absolute daily residual is 4.146e-16. Stage 6 turnover-cost fractions excluding initial funding sum to 0.809995% for A1 and 0.396832% for control. The difference between direct cost cash impact and the net-versus-zero-cost terminal-gap change reflects how lower post-cost NAV participates in subsequent returns.

The gross matched market contribution is +17.6807 pp; the A1-only market contribution is +0.0000 pp; and the control-only market contribution is -52.0764 pp. Together with direct costs and the initial difference, they reconcile to the net terminal wealth gap.

## Daily and cumulative return distinction

Daily gross and net A1/control returns were regenerated from constituent closeadj returns and the actual pre-return weights; each matched the Stage 6 daily series. The arithmetic active return is the same-day A1 return minus control return. Cumulative performance is computed by compounding each portfolio independently, then subtracting terminal wealth. The summed arithmetic active return is not equal to this compounded gap.

## Limitations

- The midpoint weight/NAV interaction split is a convention; another valid interaction allocation may relabel components while preserving the total.
- The daily bridge validates the saved Stage 6 price/portfolio inputs, not vendor adjustment or corporate-action proceeds.
- The unresolved SDZNY/NVS issue remains as documented in Stage 8A. No child-security proceeds were invented and source event handling was unchanged.
- No Stage 6 or Stage 7 source dataset was modified. No API request or Stage 8B simulation was made.

## Output and validation

Created C:/Users/Amadeus Darwin/Documents/Investment Research Lab/data/processed/a1_relative_attribution_reconciliation.parquet with 1,225 date rows, and this report. The daily bridge reproduced Stage 7 terminal wealth for both portfolios; dates and A1 subset membership were verified; gross portfolio returns were reproduced from constituent returns and drifted weights; daily and cumulative wealth differences reconciled; maximum residual was 4.146e-16. Offline tests are in tests/test_relative_attribution_reconciliation.py.
