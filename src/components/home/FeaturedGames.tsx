import React, { useState } from "react";
import { SectionTitle, GameTile } from "./Common";
import { FEATURED } from "../../data/casinoData";
import { useLanguage } from "../../context/LanguageContext";

export const FeaturedGames = () => {
  const { t } = useLanguage();
  const [activeTab, setActiveTab] = useState("FC");

  return (
    <section className="max-w-[1200px] mx-auto w-full py-4 px-3 md:px-0">
      <SectionTitle
        title={t("featuredGames")}
        right={
          <div className="flex gap-2 overflow-x-auto no-scrollbar pb-2 md:pb-0">
            {["FC", "JILI", "JDB", "PP", "WorldMatch", "FastSpin"].map((tKey) => (
              <button 
                key={tKey} 
                onClick={() => setActiveTab(tKey)}
                className={`px-4 md:px-6 h-9 rounded text-[11px] md:text-xs font-bold transition-all border shrink-0 ${
                  activeTab === tKey
                    ? "border-casino-gold text-casino-gold bg-[#232a44]"
                    : "border-white/10 text-white/60 hover:text-white bg-[#1e2439]"
                }`}
              >
                {tKey}
              </button>
            ))}
          </div>
        }
      />
      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-3">
        {FEATURED.filter(g => g.p === activeTab).map((g, i) => (
          <GameTile key={i} name={g.name} grad={g.grad} />
        ))}
      </div>
    </section>
  );
};
