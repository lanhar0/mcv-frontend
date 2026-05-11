import React from "react";

export const SectionTitle = ({ title, right }: { title: string; right?: React.ReactNode }) => (
  <div className="flex items-end justify-between gap-2 mb-3 flex-wrap">
    <div className="flex items-center gap-2">
      <span className="w-1 h-4 bg-casino-gold rounded-sm" />
      <h2 className="text-base md:text-lg font-bold text-casino-text uppercase">{title}</h2>
    </div>
    {right}
  </div>
);

export const GameTile = ({ name, grad }: { name: string; grad: string }) => (
  <div className="group cursor-pointer">
    <div className={`relative aspect-[1.1/1] rounded-t overflow-hidden border-x border-t border-white/5 bg-gradient-to-br ${grad}`}>
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_20%,rgba(255,255,255,0.2),transparent_60%)]" />
      <span className="absolute top-1.5 left-1.5 bg-blue-600 text-white text-[8px] font-black px-1.5 py-0.5 rounded uppercase">FC</span>
    </div>
    <div className="bg-[#1e2439] px-2 py-1.5 text-[10px] font-bold text-white truncate rounded-b border-x border-b border-white/5 group-hover:text-casino-gold transition-colors">
      {name}
    </div>
  </div>
);
