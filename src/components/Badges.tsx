import React from 'react';
import type { EvidenceTier } from '../data/portfolio';

const TIER_STYLES: Record<EvidenceTier, string> = {
  'HW VERIFIED': 'border-[#2DD4BF]/50 bg-[#2DD4BF]/10 text-[#5EEAD4]',
  'RTL VERIFIED': 'border-[#38BDF8]/55 bg-[#38BDF8]/12 text-[#7DD3FC]',
  'FORMALLY PROVEN': 'border-[#2DD4BF]/50 bg-[#2DD4BF]/10 text-[#5EEAD4]',
  'PUBLISHED DOI': 'border-[#818CF8]/55 bg-[#818CF8]/14 text-[#C7D2FE]',
  'LIVE ENGINE': 'border-[#38BDF8]/45 bg-[#38BDF8]/10 text-[#7DD3FC]',
  SIMULATED: 'border-[#60A5FA]/50 bg-[#60A5FA]/10 text-[#BFDBFE]',
  PROTOTYPE: 'border-[#94A3B8]/35 bg-[#94A3B8]/10 text-[#CBD5E1]',
  'ATTRIB. FORK': 'border-[#94A3B8]/25 bg-[#94A3B8]/8 text-[#94A3B8]',
};

export const TierBadge: React.FC<{ tier: EvidenceTier; light?: boolean }> = ({ tier }) => (
  <span
    className={`inline-flex items-center rounded-md border px-2 py-0.5 font-mono-tech text-[10px] font-semibold tracking-[0.08em] ${TIER_STYLES[tier]}`}
  >
    {tier}
  </span>
);
