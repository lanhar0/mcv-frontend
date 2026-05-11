import React from "react";
import { motion } from "framer-motion";
import { PROVIDERS_ROW } from "../../data/casinoData";
import { useLanguage } from "../../context/LanguageContext";
import { SectionTitle } from "./Common";

export const GameProviders = () => {
  const { t } = useLanguage();
  
  // Duplicate for seamless loop
  const duplicatedProviders = [...PROVIDERS_ROW, ...PROVIDERS_ROW, ...PROVIDERS_ROW, ...PROVIDERS_ROW];

  return (
    <section className="max-w-[1200px] mx-auto w-full py-8 overflow-hidden px-3 md:px-0">
      <SectionTitle title={t("gameProviders")} />
      
      <div className="relative mt-4">
        {/* Fading Edges */}
        <div className="absolute left-0 top-0 bottom-0 w-24 bg-linear-to-r from-casino-bg to-transparent z-10" />
        <div className="absolute right-0 top-0 bottom-0 w-24 bg-linear-to-l from-casino-bg to-transparent z-10" />

        <div className="flex overflow-hidden">
          <motion.div 
            className="flex gap-8 items-center py-4"
            animate={{ x: [0, -1200] }}
            transition={{
              duration: 35,
              repeat: Infinity,
              ease: "linear"
            }}
          >
            {duplicatedProviders.map((p, i) => (
              <div 
                key={i} 
                className="h-16 px-10 bg-[#232a44] border border-white/5 rounded-xl flex items-center justify-center min-w-[160px] shadow-lg hover:border-casino-gold/50 transition-all group"
              >
                <span className="text-white/40 font-black text-sm tracking-tighter group-hover:text-casino-gold transition-colors italic uppercase">{p}</span>
              </div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
};
