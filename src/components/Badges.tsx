import React from 'react';
import type { EvidenceTier } from '../data/portfolio';

const TIER_STYLES: Record<EvidenceTier, string> = {
  'HW VERIFIED': 'border-[#38C985]/60 bg-[#38C985]/12 text-[#38C985]',
  'RTL VERIFIED': 'border-[#4DD4E8]/60 bg-[#4DD4E8]/12 text-[#4DD4E8]',
  'FORMALLY PROVEN': 'border-[#38C985]/60 bg-[#38C985]/12 text-[#38C985]',
  'PUBLISHED DOI': 'border-[#D8A85C]/70 bg-[#D8A85C]/12 text-[#D8A85C]',
  'LIVE ENGINE': 'border-[#4DD4E8]/50 bg-[#4DD4E8]/10 text-[#4DD4E8]',
  SIMULATED: 'border-[#6B9BF2]/60 bg-[#6B9BF2]/10 text-[#86B0FF]',
  PROTOTYPE: 'border-white/25 bg-white/8 text-[#CBD1DC]',
  'ATTRIB. FORK': 'border-white/20 bg-white/6 text-[#9AA0AD]',
};

const LIGHT_TIER_STYLES: Record<EvidenceTier, string> = {
  'HW VERIFIED': 'border-[#136B42]/50 bg-[#136B42]/8 text-[#136B42]',
  'RTL VERIFIED': 'border-[#0B6A7A]/50 bg-[#0B6A7A]/8 text-[#0B6A7A]',
  'FORMALLY PROVEN': 'border-[#136B42]/50 bg-[#136B42]/8 text-[#136B42]',
  'PUBLISHED DOI': 'border-[#8A5E14]/50 bg-[#8A5E14]/8 text-[#8A5E14]',
  'LIVE ENGINE': 'border-[#0B6A7A]/50 bg-[#0B6A7A]/8 text-[#0B6A7A]',
  SIMULATED: 'border-[#2751A3]/50 bg-[#2751A3]/8 text-[#2751A3]',
  PROTOTYPE: 'border-[#111318]/25 bg-[#111318]/6 text-[#383E4A]',
  'ATTRIB. FORK': 'border-[#111318]/25 bg-[#111318]/6 text-[#525866]',
};

export const TierBadge: React.FC<{ tier: EvidenceTier; light?: boolean }> = ({ tier, light }) => (
  <span
    className={`inline-flex items-center rounded border px-2 py-0.5 font-mono-tech text-[10px] font-semibold tracking-[0.09em] ${
      light ? LIGHT_TIER_STYLES[tier] : TIER_STYLES[tier]
    }`}
  >
    {tier}
  </span>
);
