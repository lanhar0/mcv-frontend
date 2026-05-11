import React from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X } from "lucide-react";

interface LanguageModalProps {
  isOpen: boolean;
  onClose: () => void;
}

const REGIONS = [
  { flag: "BD", currency: "BDT", symbol: "৳", languages: ["বাংলা", "English"], activeLang: "English" },
  { flag: "VN", currency: "VND", symbol: "₫", languages: ["Tiếng Việt"] },
  { flag: "PH", currency: "PHP", symbol: "₱", languages: ["English"] },
  { flag: "US", currency: "USDT", symbol: "$", languages: ["English"] },
  { flag: "NP", currency: "NPR", symbol: "Rs", languages: ["नेपाली", "English"] },
  { flag: "MY", currency: "MYR", symbol: "RM", languages: ["English", "简体中文", "Bahasa Melayu"] },
];

export const LanguageModal = ({ isOpen, onClose }: LanguageModalProps) => {
  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="fixed inset-0 z-100 bg-black/70 backdrop-blur-sm flex items-center justify-center p-4">
          <motion.div initial={{ scale: 0.9, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} exit={{ scale: 0.9, opacity: 0 }} onClick={(e) => e.stopPropagation()} className="w-full max-w-[500px] bg-[#161b2e] rounded-lg overflow-hidden shadow-2xl border border-white/5 flex flex-col max-h-[90vh]">
            {/* Header */}
            <div className="bg-casino-gold h-14 shrink-0 flex items-center justify-between px-6">
              <div className="w-6" />
              <h2 className="text-white font-bold text-lg uppercase tracking-wide">Currency and Language</h2>
              <button onClick={onClose} className="text-white hover:rotate-90 transition-transform"><X className="h-6 w-6" /></button>
            </div>

            {/* Body */}
            <div className="flex-1 overflow-y-auto no-scrollbar p-5">
              <div className="grid grid-cols-2 gap-4">
                {REGIONS.map((r, i) => (
                  <div key={i} className="bg-[#232a44] rounded-lg p-5 border border-white/5 flex flex-col items-center gap-4">
                    {/* Flag & Currency */}
                    <div className="flex flex-col items-center gap-2">
                      <div className="h-12 w-12 rounded-full overflow-hidden border-2 border-white/10 relative shadow-lg">
                        {/* Simple Flag Placeholders using CSS/Divs to match the "lively" look */}
                        <div className={`h-full w-full flex items-center justify-center ${r.flag === 'BD' ? 'bg-green-700' : r.flag === 'VN' ? 'bg-red-600' : r.flag === 'PH' ? 'bg-blue-600' : r.flag === 'US' ? 'bg-emerald-600' : 'bg-blue-500'}`}>
                          <div className={`h-6 w-6 rounded-full ${r.flag === 'BD' ? 'bg-red-600' : r.flag === 'VN' ? 'bg-yellow-500' : 'bg-white/20'}`} />
                        </div>
                      </div>
                      <p className="text-white font-bold text-[13px]">{r.symbol} {r.currency}</p>
                    </div>

                    {/* Language Buttons */}
                    <div className="w-full space-y-2">
                      <div className="flex flex-wrap gap-2 justify-center">
                        {r.languages.map(lang => (
                          <button key={lang} className={`flex-1 min-w-[70px] py-1.5 rounded border text-[11px] font-bold transition-all ${r.activeLang === lang ? "bg-casino-gold border-casino-gold text-black shadow-lg" : "bg-[#161b2e] border-white/10 text-white/60 hover:border-casino-gold hover:text-white"
                            }`}>
                            {lang}
                          </button>
                        ))}
                      </div>
                      {r.currency === 'MYR' && r.languages.length > 2 && (
                        <button className="w-full py-1.5 rounded border border-white/10 bg-[#161b2e] text-white/60 text-[11px] font-bold hover:border-casino-gold hover:text-white">
                          Bahasa Melayu
                        </button>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
