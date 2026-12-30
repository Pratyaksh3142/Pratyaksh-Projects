# OmniSim Physics Simulator

> **Category:** 3D & Engines · **Status:** `SIMULATED` · **Date:** Sep 2 – 25, 2026

Universal physics simulator driven by `.lipi` SI-unit configs (see `examples/rocket_reentry.lipi`): D2Q9/D3Q19 LBM aerodynamics, Mach 15 Euler/Rusanov bow shock (4,991 K), and 3D Ethier-Steinman Navier-Stokes PINN.

## Verified Metrics & Specifications

| Metric | Value |
| :--- | :--- |
| 3D PINN Error | ~1.4% L2 (helical) |
| Starship Shock | Mach 15 · 4,991 K |
| Example Config | examples/rocket_reentry.lipi |

## Visuals

- [omnisim_pinn3d.png](../../../public/assets/omnisim_pinn3d.png)
- [omnisim_airfoil.png](../../../public/assets/omnisim_airfoil.png)

## Standalone `.lipi` Example

- [rocket_reentry.lipi](./examples/rocket_reentry.lipi) — SI-unit hypersonic re-entry physics spec
