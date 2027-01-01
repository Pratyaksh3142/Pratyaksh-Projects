# Dhun / SonicLink

> **Category:** Audio & Sensing · **Status:** `HW VERIFIED` · **Date:** Sep – Dec 2026

Zero-hardware, air-gapped Dual-Tone 16-MFSK near-ultrasonic acoustic modem transmitting UTF-8 text & URLs between Mac and Phone speakers/mics with Goertzel demodulation and CRC-16-CCITT (0x1021).

## Verified Metrics & Specifications

| Metric | Value |
| :--- | :--- |
| high_speed | 29.3 B/s (PASS) |
| turbo | 36.2 B/s (PASS) |
| robust | 17.3 B/s (PASS) |
| audible | 21.6 B/s (PASS) |
| Passband | 16.8 – 19.45 kHz |

## Visuals

- [dhun_spectrogram.png](../../../public/assets/dhun_spectrogram.png) *(real 16-MFSK Dual-Tone spectrogram & waveform for `"PRATYAKSH 2026"`, generated from `modem-config.js` constants)*

## Honesty & Scope Note

> Pivoted from Arduino HC-SR04 hardware lock-in to pure Web Audio API DSP. Live playable synthesizer runs directly on the portfolio website.
