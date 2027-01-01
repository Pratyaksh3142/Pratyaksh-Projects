# CHAKRA

> **Tier:** `MAIN` · **Category:** Systems & Agents · **Status:** `PROTOTYPE` · **Date:** Jul – Aug 2026

Built with **Sanskar Raj** for the **PSB Cybersecurity, Fraud & AI Hackathon (Bank of India × IIT Hyderabad)**. Detects rare money mule accounts (`81 / 9,082 = 0.89%`) using a dual-mode CatBoost v10 engine after a 103-column leakage purge (`651` selected features), TreeSHAP explanations, a Generative UI workspace, and the 7-agent **Zero-Knowledge `.lipi` blackboard** isolating PII as `[ENT_XXXX]` aliases (~80% fewer tokens vs JSON).

## Verified Metrics (`v10_complete_model_and_feature_audit.md`)

| Metric | Value |
| :--- | :--- |
| Dataset (Real Verified) | `9,082` rows · `81` mules (`0.89%`) |
| Leak Purge / Final Features | `103` purged (`F3895–F3923` + 71 stat leaks) → `651` selected |
| OOF AUROC (10-Fold 5×2 CV) | **`0.9982 ± 0.0022`** |
| OOF AUPRC | **`0.9481 ± 0.0297`** |
| Efficiency Mode (thr `0.3900`) | Precision **`97.22%`** · Recall **`86.42%`** (`70/81`) · **Only 2 FP** · F1 `0.9150` |
| Max-Mule Mode (thr `0.0040`) | Recall **`100.00%`** (`81/81`) · 806 FP |
| Top Real-Time Signal | `F3811` (`TOT_TXNAMT_L7D`, univariate AUROC **`0.8273`**) |

## Visuals

- [chakra_roc.png](../../../public/assets/chakra_roc.png)

> Co-built with Sanskar Raj. Table metrics reflect the real 9,082-row v10 audit (`v10_complete_model_and_feature_audit.md`). Note: `chakra_roc.png` plots the earlier v3 Red-Team experiment (Diffusion AUC `0.998` / DAE AUC `1.000` vs old `0.961`).
