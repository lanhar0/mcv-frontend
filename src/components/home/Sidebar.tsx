import React from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Search, ChevronRight, Gift, Trophy } from "lucide-react";
import { SIDEBAR_ITEMS, FAVOURITES } from "../../data/casinoData";

interface SidebarProps {
  isOpen: boolean;
  onClose: () => void;
  activeCategory: string | null;
  setActiveCategory: (cat: string | null) => void;
}

export const Sidebar = ({ isOpen, onClose, activeCategory, setActiveCategory }: SidebarProps) => {
  return (
    <>
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm"
          />
        )}
      </AnimatePresence>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ x: "-100%" }}
            animate={{ x: 0 }}
            exit={{ x: "-100%" }}
            transition={{ type: "spring", damping: 25, stiffness: 200 }}
            className="fixed inset-y-0 left-0 z-60 w-[240px] bg-[#161b2e] border-r border-white/5 flex flex-col shadow-2xl"
          >
            <div className="p-4 border-b border-white/5">
              <div className="bg-[#0e1220] border border-white/10 rounded flex items-center px-3 h-10 gap-3">
                <Search className="h-4 w-4 text-white/40" />
                <input placeholder="Search Games" className="bg-transparent flex-1 text-[13px] outline-none placeholder:text-white/30" />
              </div>
            </div>

            <div className="flex-1 overflow-y-auto py-2 no-scrollbar">
              {SIDEBAR_ITEMS.map((item) => (
                <button
                  key={item.label}
                  onClick={() => setActiveCategory(item.label)}
                  className={`w-full flex items-center justify-between px-4 py-3 transition-colors ${activeCategory === item.label ? "bg-[#232a44] text-casino-gold" : "text-white/80 hover:bg-white/5"
                    }`}
                >
                  <div className="flex items-center gap-3">
                    <item.icon className={`h-5 w-5 ${item.color || ""}`} />
                    <span className="text-[14px] font-bold uppercase tracking-wide">{item.label}</span>
                  </div>
                  <ChevronRight className={`h-4 w-4 opacity-50 transition-transform ${activeCategory === item.label ? "rotate-90" : ""}`} />
                </button>
              ))}
              <div className="mt-4 pt-4 border-t border-white/5">
                <button className="w-full flex items-center gap-3 px-4 py-3 text-white/80 hover:bg-white/5 font-bold text-[14px] uppercase tracking-wide">
                  <Gift className="h-5 w-5 text-casino-gold" />
                  Promotions
                </button>
                <button className="w-full flex items-center gap-3 px-4 py-3 text-white/80 hover:bg-white/5 font-bold text-[14px] uppercase tracking-wide">
                  <Trophy className="h-5 w-5 text-casino-gold" />
                  Winner Board
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <AnimatePresence>
        {isOpen && activeCategory && (
          <motion.div
            initial={{ x: -20, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            exit={{ x: -20, opacity: 0 }}
            transition={{ type: "spring", damping: 30, stiffness: 300 }}
            className="fixed inset-y-0 left-[240px] z-50 w-[240px] bg-[#1e2439] border-r border-white/5 overflow-y-auto no-scrollbar pt-2 shadow-[20px_0_50px_rgba(0,0,0,0.5)]"
          >
            <div className="p-4 grid grid-cols-2 gap-4">
              {FAVOURITES.slice(0, 16).map((game, i) => (
                <div key={i} className="flex flex-col items-center gap-2 group cursor-pointer">
                  <div className={`h-16 w-16 rounded-xl bg-linear-to-br ${game.g} border border-white/10 shadow-lg transition-transform group-hover:scale-105 grid place-items-center`}>
                    <span className="text-white font-black text-[10px] text-center px-1 truncate">{game.n.split(' ')[0]}</span>
                  </div>
                  <p className="text-[10px] font-bold text-white/70 text-center leading-tight group-hover:text-casino-gold">{game.n}</p>
                </div>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};
