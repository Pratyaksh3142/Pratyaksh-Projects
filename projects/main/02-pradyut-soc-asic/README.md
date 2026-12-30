# PRADYUT-SoC Optical ASIC

> **Category:** Silicon & Optics · **Status:** `RTL VERIFIED` · **Date:** Dec 24, 2026

12 zero-latch, zero-vendor-primitive SystemVerilog modules (2,862 LOC) implementing dual-rail bit-sliced 3×3 optical matmul, 40-bit accumulators, CDS, ABFP zero-bit-plane pruning, and Wishbone/AXI4-Lite RISC-V wrapper.

## Verified Metrics & Specifications

| Metric | Value |
| :--- | :--- |
| Verilator 5.054 Core | PASS 121 / FAIL 0 |
| Icarus Top (SPI/UART) | PASS 20 / FAIL 0 |
| opu_host.py Diff | 12 / 12 bit-exact |
| Yosys 0.72 Cells | 17,474 Full / 13,957 Tiny |
| PHOTON RUN Game | 52,419 cyc (1.05 ms @ 50 MHz) |

## Visuals

- [soc_die_hero.jpg](../../../public/assets/soc_die_hero.jpg)
- [soc_synth_abfp.png](../../../public/assets/soc_synth_abfp.png)
- [soc_rtl_game.jpg](../../../public/assets/soc_rtl_game.jpg)
- [soc_die_top.jpg](../../../public/assets/soc_die_top.jpg)
- [soc_waveform.png](../../../public/assets/soc_waveform.png)

## Interactive 3D Models

- [pradyut_soc_floorplan.glb](../../../public/models/pradyut_soc_floorplan.glb)

## Honesty & Scope Note

> 3D die model is a Yosys-proportional conceptual floorplan — NOT signed-off GDSII. Cloud TinyTapeout SKY130 CI workflow configured.
