import React, { useState } from "react";
import { ChevronDown, Send } from "lucide-react";
import { useLanguage } from "../../context/LanguageContext";

// Custom Social Icons
const Facebook = (props: any) => (
  <svg {...props} viewBox="0 0 24 24" fill="currentColor">
    <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
  </svg>
);

const Instagram = (props: any) => (
  <svg {...props} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
    <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
    <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
  </svg>
);

const Youtube = (props: any) => (
  <svg {...props} viewBox="0 0 24 24" fill="currentColor">
    <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z" />
  </svg>
);

export const Footer = () => {
  const { t } = useLanguage();
  const [isExpanded, setIsExpanded] = useState(false);

  return (
    <footer className="bg-[#0e1220] pt-12 pb-8 border-t border-white/5 text-white/60">
      <div className="max-w-[1200px] mx-auto px-4 md:px-0">
        {/* TOP SEO SECTION */}
        <div className="mb-10">
          <div className="flex items-center gap-3 mb-4">
            <svg viewBox="0 0 32 32" className="h-8 w-8">
              <path d="M16 2 L30 16 L16 30 L2 16 Z M16 8 L24 16 L16 24 L8 16 Z" fill="#C9A33D" />
            </svg>
            <div className="flex flex-col -space-y-1">
              <div className="font-black text-[11px] tracking-wider text-white uppercase">MEGA</div>
              <div className="font-black text-[11px] tracking-wider text-white uppercase">CASINO</div>
              <div className="font-black text-[11px] tracking-wider text-white uppercase">WORLD</div>
            </div>
          </div>
          <h2 className="text-casino-gold text-lg font-bold mb-3 uppercase tracking-wide">
            {t("allRightsReserved").includes("২০২৬") ? "মেগা ক্যাসিনো ওয়ার্ল্ড: বাংলাদেশে ক্রিকেট এক্সচেঞ্জ এবং ক্যাসিনো সাইট" : "Mega Casino World: Cricket Exchange & Casino Sites in Bangladesh"}
          </h2>
          <div className={`text-[13px] leading-relaxed transition-all duration-500 overflow-hidden ${isExpanded ? "max-h-[1000px]" : "max-h-20"}`}>
            <p>
              {t("allRightsReserved").includes("২০২৬") ? 
                "একজন নবীন খেলোয়াড় হিসাবে, বাংলাদেশে সেরা বেটিং সাইটটি বেছে নেওয়া চ্যালেঞ্জিং হতে পারে কারণ এই সাইটগুলির বেশিরভাগই কেবল মানুষকে নিজেদের দিকে আকৃষ্ট করতে চায়। আপনি ক্যাসিনোগুলি সম্পর্কে সতর্ক হওয়া উচিত যা আপনাকে নিবন্ধনের বিনিময়ে এই সমস্ত সরবরাহ করে কারণ তারা যে স্বাগত বোনাস অফার করে তা সেরা ওয়েবসাইট হওয়ার মানদণ্ড নয়।" :
                "As a novice player, it may be challenging to choose the top betting site in Bangladesh because the majority of these sites only seek to draw people to themselves. You should be wary of casinos that provide you all of these in exchange for registering because the welcome bonus they offer is not a criterion for being the finest website."
              }
            </p>
          </div>
          <button 
            onClick={() => setIsExpanded(!isExpanded)}
            className="mt-4 flex items-center gap-2 bg-[#232a44] border border-white/10 px-6 py-2.5 rounded text-[13px] font-bold text-white hover:bg-[#2d3658] transition-all"
          >
            {isExpanded ? t("readLess") : t("readMore")}
            <ChevronDown className={`h-4 w-4 transition-transform ${isExpanded ? "rotate-180" : ""}`} />
          </button>
        </div>

        <div className="h-[1px] bg-white/5 w-full mb-10" />

        {/* PARTNERS GRID */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10 mb-10">
          <div className="space-y-4">
            <p className="text-casino-gold text-[13px] font-bold uppercase tracking-widest">{t("partners")}</p>
            <div className="flex gap-6">
              <div className="flex items-center gap-2">
                <div className="h-10 w-10 bg-red-600 rounded flex items-center justify-center p-1"><div className="h-full w-full bg-white/20 rounded-full" /></div>
                <div>
                  <p className="text-white text-[11px] font-black leading-none">BOLTON</p>
                  <p className="text-[9px] opacity-60">WANDERERS</p>
                </div>
              </div>
              <div className="flex items-center gap-2">
                <div className="h-10 w-10 bg-blue-600 rounded flex items-center justify-center p-1"><div className="h-full w-full bg-white/20 rounded-full" /></div>
                <div>
                  <p className="text-white text-[11px] font-black leading-none">FLORENCE</p>
                  <p className="text-[9px] opacity-60">FALCONS</p>
                </div>
              </div>
            </div>
          </div>

          <div className="space-y-4">
            <p className="text-casino-gold text-[13px] font-bold uppercase tracking-widest">{t("brandAmbassadors")}</p>
            <div className="flex items-center gap-3">
              <div className="h-10 w-10 bg-white/10 rounded-full flex items-center justify-center overflow-hidden">
                <div className="h-full w-full bg-casino-gold/20" />
              </div>
              <div>
                <p className="text-white text-[11px] font-black leading-none uppercase">Sunil Narine</p>
                <p className="text-[9px] opacity-60 tracking-wider">Official Brand Ambassador</p>
              </div>
            </div>
          </div>
        </div>

        {/* LICENSES & SOCIAL GRID */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-10 mb-10">
          <div className="space-y-4">
            <p className="text-casino-gold text-[13px] font-bold uppercase tracking-widest">{t("license")}</p>
            <div className="flex gap-4">
              <div className="h-10 w-16 bg-white/5 border border-white/10 rounded flex items-center justify-center font-black text-[8px]">GC</div>
              <div className="h-10 w-16 bg-white/5 border border-white/10 rounded flex items-center justify-center font-black text-[8px]">ANJOUAN</div>
            </div>
          </div>
          <div className="space-y-4">
            <p className="text-casino-gold text-[13px] font-bold uppercase tracking-widest">{t("officialPartner")}</p>
            <div className="flex items-center gap-2">
              <div className="h-8 w-8 bg-casino-gold rounded-full flex items-center justify-center font-black text-black text-[10px]">NC</div>
              <p className="text-white text-[11px] font-black uppercase italic">New City</p>
            </div>
          </div>
          <div className="space-y-4">
            <p className="text-casino-gold text-[13px] font-bold uppercase tracking-widest">{t("appDownload")}</p>
            <button className="flex items-center gap-2 bg-[#1b2135] border border-white/10 px-4 py-1.5 rounded hover:bg-white/5 transition-all">
              <div className="bg-green-500 h-6 w-6 rounded flex items-center justify-center"><div className="h-4 w-4 bg-white/20 rounded-full" /></div>
              <div className="text-left">
                <p className="text-[8px] leading-none opacity-60 uppercase">Download for</p>
                <p className="text-[11px] font-black text-white uppercase leading-none">Android</p>
              </div>
            </button>
          </div>
          <div className="space-y-4">
            <p className="text-casino-gold text-[13px] font-bold uppercase tracking-widest">{t("community")}</p>
            <div className="flex gap-3">
              {[Facebook, Send, Instagram, Youtube].map((Icon, i) => (
                <a key={i} href="#" className="h-9 w-9 rounded-full bg-white/5 flex items-center justify-center hover:bg-casino-gold hover:text-black transition-all">
                  <Icon className="h-4 w-4" />
                </a>
              ))}
            </div>
          </div>
        </div>

        {/* PAYMENT METHODS */}
        <div className="space-y-4 mb-10">
          <p className="text-casino-gold text-[13px] font-bold uppercase tracking-widest">{t("paymentMethods")}</p>
          <div className="flex flex-wrap gap-6 grayscale opacity-40">
            {["BANK DEPOSIT", "bKash", "NAGAD", "CRYPTOCURRENCY", "OK WALLET", "SureCash", "TAP"].map(p => (
              <span key={p} className="text-[13px] font-black tracking-tighter text-white">{p}</span>
            ))}
          </div>
        </div>

        <div className="flex justify-between items-center pt-8 border-t border-white/5">
          <p className="text-[12px] font-medium tracking-wide">{t("allRightsReserved")}</p>
          <div className="flex items-center gap-6 opacity-30 grayscale">
            <div className="h-8 w-8 bg-white/20 rounded-full flex items-center justify-center font-black text-[10px]">18+</div>
            <div className="h-8 w-8 bg-white/20 rounded-full" />
            <div className="h-8 w-8 bg-white/20 rounded-full" />
          </div>
        </div>
      </div>
    </footer>
  );
};
