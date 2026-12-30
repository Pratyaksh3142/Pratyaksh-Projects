import React from 'react';
import type { EvidenceTier } from '../data/portfolio';

const SIGNAL_TIERS = new Set<EvidenceTier>(['HW VERIFIED', 'RTL VERIFIED', 'PUBLISHED DOI', 'FORMALLY PROVEN']);

/**
 * Monochrome hardware-spec badge following tasteskill 2.5 (90-95% neutral, single Signal Red accent).
 */
export const TierBadge: React.FC<{ tier: EvidenceTier; light?: boolean }> = ({ tier, light }) => {
  const isVerified = SIGNAL_TIERS.has(tier);
  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded border px-2 py-0.5 font-mono-tech text-[10px] font-medium tracking-[0.06em] ${
        light
          ? 'border-[#0a0a0a]/16 bg-[#ffffff] text-[#0a0a0a]'
          : 'border-white/18 bg-[#0a0a0a]/85 text-[#ffffff]'
      }`}
    >
      <span
        className={`h-1.5 w-1.5 rounded-full ${
          isVerified ? 'bg-[#d92b21]' : light ? 'bg-[#0a0a0a]/40' : 'bg-white/45'
        }`}
      />
      {tier}
    </span>
  );
};
