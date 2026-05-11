import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { SectionTitle } from "./Common";
import { Smartphone, QrCode } from "lucide-react";
import { useLanguage } from "../../context/LanguageContext";

export const Favourites = () => {
  const { t } = useLanguage();
  const [index, setIndex] = useState(0);

  const slides = [
    { type: 'app' },
    { type: 'match', league: 'IPL 2026', teams: ['PUNJAB KINGS', 'DELHI CAPITALS'], time: '8:00PM', date: 'MONDAY 11 MAY 2026', color1: 'bg-red-600/30', color2: 'bg-blue-600/30' },
    { type: 'match', league: 'IPL 2026', teams: ['BANGLADESH', 'PAKISTAN'], time: '9:30AM', date: 'TUESDAY 12 MAY 2026', color1: 'bg-green-600/30', color2: 'bg-zinc-400/30', isICC: true }
  ];

  useEffect(() => {
    const timer = setInterval(() => {
      setIndex((prev) => (prev + 1) % slides.length);
    }, 5000);
    return () => clearInterval(timer);
  }, []);

  return (
    <section className="max-w-[1200px] mx-auto w-full pb-8 overflow-hidden px-3 md:px-0">
      <SectionTitle title={t("favourites")} />
      
      <div className="relative w-full overflow-hidden h-[230px]">
        <motion.div 
          className="flex gap-4"
          animate={{ x: `calc(-${index * (1200 / 3)}px)` }}
          transition={{ type: "spring", damping: 25, stiffness: 100 }}
        >
          {/* Card 1: App Ready */}
          <div className="w-[calc(1200px/3-10.7px)] h-[220px] rounded-xl bg-[#161b2e] border border-white/5 relative overflow-hidden p-5 flex-shrink-0">
            <div className="relative z-10 flex flex-col justify-between h-full">
              <div className="flex items-start gap-3">
                <Smartphone className="h-14 w-14 text-blue-400" />
                <div>
                  <h3 className="text-base font-black text-white leading-tight uppercase">{t("appDownload")}</h3>
                  <p className="text-casino-gold text-[9px] font-bold tracking-widest uppercase mt-1">LOGIN VIA BIOMETRICS</p>
                  <button className="mt-3 px-4 py-1.5 border border-casino-gold rounded text-casino-gold text-[10px] font-black hover:bg-casino-gold hover:text-black transition-all">
                    {t("downloadNow")}
                  </button>
                </div>
              </div>
              <div className="flex justify-end">
                <div className="h-12 w-12 bg-white p-1 rounded"><QrCode className="h-full w-full text-black" /></div>
              </div>
            </div>
          </div>

          {/* Match Cards */}
          {slides.slice(1).map((s: any, i) => (
            <div key={i} className="w-[calc(1200px/3-10.7px)] h-[220px] rounded-xl bg-[#1e2439] border border-white/5 relative overflow-hidden flex-shrink-0">
              <div className="absolute inset-0 bg-linear-to-t from-black via-transparent to-transparent opacity-60" />
              <div className="relative z-10 h-full flex flex-col items-center justify-between p-4">
                <div className="w-full flex justify-between items-start">
                  <div className="bg-red-600 text-white text-[9px] font-black px-2 py-1 rotate-[-90deg] origin-left -translate-x-1 translate-y-10 uppercase tracking-widest">CRICKET MATCH</div>
                  {s.isICC ? (
                    <div className="flex items-center gap-1"><div className="h-4 w-4 bg-blue-600 rounded-full" /><span className="text-white font-black text-sm italic">ICC</span></div>
                  ) : (
                    <img src="https://upload.wikimedia.org/wikipedia/en/thumb/8/84/Indian_Premier_League_Official_Logo.svg/200px-Indian_Premier_League_Official_Logo.svg.png" className="h-8 object-contain invert brightness-200" alt="IPL" />
                  )}
                  <div className="w-10" />
                </div>
                <div className="flex items-center gap-10 w-full justify-center -mt-4">
                  <div className="text-center space-y-2">
                    <div className="h-14 w-14 mx-auto grid place-items-center"><div className={`h-10 w-10 ${s.color1} blur-sm rounded-full absolute`} /></div>
                    <p className="text-[11px] font-black text-white uppercase relative z-10">{s.teams[0]}</p>
                  </div>
                  <p className="text-4xl font-black text-white italic drop-shadow-lg">VS</p>
                  <div className="text-center space-y-2">
                    <div className="h-14 w-14 mx-auto grid place-items-center"><div className={`h-10 w-10 ${s.color2} blur-sm rounded-full absolute`} /></div>
                    <p className="text-[11px] font-black text-white uppercase relative z-10">{s.teams[1]}</p>
                  </div>
                </div>
                <div className="text-center">
                  <p className="text-[10px] font-bold text-white/50 tracking-wider uppercase">{s.date}</p>
                  <p className="text-2xl font-black text-white tracking-tighter">{s.time}</p>
                </div>
              </div>
            </div>
          ))}
        </motion.div>
      </div>

      <div className="flex justify-center gap-2 mt-4">
        {slides.map((_, i) => (
          <button key={i} onClick={() => setIndex(i)} className={`h-1.5 rounded-full transition-all duration-300 ${i === index ? "w-8 bg-casino-gold" : "w-1.5 bg-white/20 hover:bg-white/40"}`} />
        ))}
      </div>
    </section>
  );
};
