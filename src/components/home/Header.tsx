import React from "react";
import { Menu, ChevronDown } from "lucide-react";
import { NAV } from "../../data/casinoData";
import { useLanguage } from "../../context/LanguageContext";


interface HeaderProps {
  onMenuClick: () => void;
  onLoginClick: () => void;
  onSignupClick: () => void;
  onLangClick: () => void;
}

export const Header = ({ onMenuClick, onLoginClick, onSignupClick, onLangClick }: HeaderProps) => {
  const { t } = useLanguage();

  return (

    <header className="sticky top-0 z-40 bg-casino-bg border-b border-white/5">
      {/* Top Bar */}
      <div className="max-w-[1200px] mx-auto flex items-center justify-between gap-3 px-3 md:px-0 h-[76px]">
        <div className="flex items-center gap-6">
          <button onClick={onMenuClick} className="text-white hover:text-casino-gold transition-colors">
            <Menu className="h-6 w-6" />
          </button>
          <a href="/" className="flex items-center gap-2.5 shrink-0">
            <svg viewBox="0 0 32 32" className="h-8 w-8">
              <path d="M16 2 L30 16 L16 30 L2 16 Z M16 8 L24 16 L16 24 L8 16 Z" fill="#C9A33D" />
            </svg>
            <div className="flex flex-col -space-y-1">
              <div className="font-black text-[11px] md:text-[13px] tracking-wider text-casino-text leading-tight uppercase">MEGA</div>
              <div className="font-black text-[11px] md:text-[13px] tracking-wider text-casino-text leading-tight uppercase">CASINO</div>
              <div className="font-black text-[11px] md:text-[13px] tracking-wider text-casino-text leading-tight uppercase">WORLD</div>
            </div>
          </a>
        </div>

        <div className="flex items-center gap-3">
          <button 
            onClick={onSignupClick}
            className="h-9 px-8 rounded text-white text-[13px] font-bold bg-signup-grad hover:brightness-110 transition-all shadow-inner border border-white/5"
          >
            {t("signUp")}
          </button>
          <button 
            onClick={onLoginClick}
            className="h-9 px-10 rounded text-white text-[13px] font-bold bg-login-grad hover:brightness-110 transition-all shadow-inner border border-white/5"
          >
            {t("login")}
          </button>


          <button
            onClick={onLangClick}
            className="h-8 w-8 rounded-full bg-[#1e2439] relative overflow-hidden border border-white/10 shrink-0 ml-1 group transition-all hover:border-casino-gold"
          >
            <span className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 h-4 w-4 rounded-full bg-red-600 flex items-center justify-center p-0.5">
              <div className="h-full w-full bg-green-500 rounded-full" />
            </span>
          </button>

        </div>
      </div>

      {/* Nav Bar */}
      <nav className="h-[52px] bg-[#232a44] border-b border-white/5 relative z-30">
        <ul className="max-w-[1200px] mx-auto flex items-center h-full px-3 md:px-0 overflow-x-auto no-scrollbar">
          {NAV.map((n) => (
            <li key={n.label} className="h-full flex items-center relative">
              <button className={`flex items-center gap-1.5 px-5 h-full text-[15px] font-bold transition-all whitespace-nowrap relative ${n.active ? "text-casino-gold" : "text-white hover:text-casino-gold"
                }`}>
                {t(n.label.toLowerCase() as any)}
                {n.arrow && <ChevronDown className="h-3.5 w-3.5 opacity-50" />}
              </button>
            </li>

          ))}
        </ul>
      </nav>
    </header>
  );
};
