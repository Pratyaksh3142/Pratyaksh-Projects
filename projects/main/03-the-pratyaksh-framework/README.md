# The Pratyaksh Framework

> **Category:** Math & AI · **Status:** `PUBLISHED DOI` · **Date:** Sep – Oct 2026

Single-header C++20 matrix-free O(N) autonomous curvature-damped explicit ODE solver backed by SymPy CAS derivations, Zenodo preprint (`10.5281/zenodo.23012055`), and 5 machine-checked Lean 4.34.1 theorems.

## Verified Metrics & Specifications

| Metric | Value |
| :--- | :--- |
| 3D PDE (N=15,625) | 2.13 ms (131.5× faster) |
| 49,152-ODE Battery | 8.57 ms (48× faster) |
| Dahlquist Re(z)=-1000 | |R(z)| = 1.0000 |
| CFD Burgers Shock | 0.05 ms (10,265×) |
| Empirical Order | 3.9934 |
| Lean 4.34.1 Proofs | 5 theorems verified |

## Visuals

- [pratyaksh_dahlquist.png](../../../public/assets/pratyaksh_dahlquist.png)
- [pratyaksh_scaling.png](../../../public/assets/pratyaksh_scaling.png)
- [pratyaksh_3d_state.png](../../../public/assets/pratyaksh_3d_state.png)
- [pratyaksh_dendrite.png](../../../public/assets/pratyaksh_dendrite.png)
- [pratyaksh_comet.png](../../../public/assets/pratyaksh_comet.png)

## Public Repository

- https://github.com/Pratyaksh3142/The-Pratyaksh-Framework

## Honesty & Scope Note

> Hairer 1979 RAT and Peirce & Prevost (1986) full PDFs were not read during v1 drafting. Pratyaksh-II is asymptotically bounded (|R(z)|→1.0), not L-stable decay to 0.
