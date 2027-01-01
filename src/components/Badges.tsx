import React from 'react';
import type { EvidenceTier } from '../data/portfolio';

const VERIFIED_TIERS = new Set<EvidenceTier>([
  'HW VERIFIED',
  'RTL VERIFIED',
  'PUBLISHED DOI',
  'FORMALLY PROVEN',
]);

/**
 * Monochrome obsidian hairline badge with ice-blue verified dot / warm amber prototype dot.
 */
export const TierBadge: React.FC<{ tier: EvidenceTier; light?: boolean }> = ({ tier, light }) => {
  const isVerified = VERIFIED_TIERS.has(tier);
  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-0.5 font-mono-tech text-[10px] font-medium tracking-[0.05em] ${
        light
          ? 'border-[#0a0a0a]/18 bg-[#ffffff]/92 text-[#0a0a0a]'
          : 'border-white/15 bg-[#090a0e]/90 text-[#e5e5e5]'
      }`}
    >
      <span
        className={`h-1.5 w-1.5 rounded-full ${
          isVerified
            ? 'bg-[#91c4ff] shadow-[0_0_8px_rgba(145,196,255,0.8)]'
            : tier === 'LIVE ENGINE'
              ? 'bg-[#e8b996]'
              : 'bg-white/40'
        }`}
      />
      {tier}
    </span>
  );
};
