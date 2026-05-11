import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { SLIDES } from "../../data/casinoData";
import { useLanguage } from "../../context/LanguageContext";


export const Hero = () => {
  const { t } = useLanguage();
  const [slide, setSlide] = useState(0);


  useEffect(() => {
    const timer = setInterval(() => {
      setSlide((prev) => (prev + 1) % SLIDES.length);
    }, 6000);
    return () => clearInterval(timer);
  }, []);

  return (
    <section className="relative w-full overflow-hidden bg-[#191E32]">
      <div className="relative h-[320px] max-w-[1200px] mx-auto rounded overflow-hidden shadow-2xl group">
        {/* Image Slide */}
        <div className="absolute inset-0 bg-cover bg-center transition-all duration-700 ease-in-out"
          style={{ backgroundImage: `url('${SLIDES[slide].img}')` }}>
          <div className="absolute inset-0 bg-linear-to-r from-black/60 via-transparent to-transparent" />
        </div>

        {/* Content Overlay */}
        <div className="relative h-full flex items-center justify-end px-12 md:px-24">
          <div className="text-right max-w-xl">
            <span className="inline-block px-3 py-1 bg-casino-gold text-black text-[10px] font-black rounded-sm mb-3 animate-pulse">{t(SLIDES[slide].tag as any)}</span>
            <h1 className="text-4xl md:text-5xl font-black text-white leading-tight drop-shadow-2xl mb-1">{t(SLIDES[slide].title as any)}</h1>
            <p className="text-casino-gold text-lg md:text-xl font-bold tracking-wide mb-6 uppercase italic drop-shadow-lg">{t(SLIDES[slide].sub as any)}</p>
            <button className="bg-casino-gold text-black font-black px-8 py-3 rounded text-sm hover:scale-105 transition-transform shadow-lg shadow-casino-gold/20 uppercase tracking-widest">
              {t("playNow")}
            </button>

          </div>
        </div>

        {/* Arrows */}
        <button onClick={() => setSlide((prev) => (prev - 1 + SLIDES.length) % SLIDES.length)}
          className="absolute left-6 top-1/2 -translate-y-1/2 h-12 w-12 rounded-full bg-black/20 backdrop-blur-md border border-white/10 flex items-center justify-center text-white opacity-0 group-hover:opacity-100 transition-all hover:bg-casino-gold hover:text-black">
          <ChevronLeft className="h-6 w-6" />
        </button>
        <button onClick={() => setSlide((prev) => (prev + 1) % SLIDES.length)}
          className="absolute right-6 top-1/2 -translate-y-1/2 h-12 w-12 rounded-full bg-black/20 backdrop-blur-md border border-white/10 flex items-center justify-center text-white opacity-0 group-hover:opacity-100 transition-all hover:bg-casino-gold hover:text-black">
          <ChevronRight className="h-6 w-6" />
        </button>

        {/* Dots */}
        <div className="absolute bottom-6 left-1/2 -translate-x-1/2 flex gap-2.5">
          {SLIDES.map((_, i) => (
            <button key={i} onClick={() => setSlide(i)}
              className={`h-1.5 transition-all duration-500 rounded-full ${i === slide ? "w-8 bg-casino-gold" : "w-1.5 bg-white/30 hover:bg-white/50"}`} />
          ))}
        </div>
      </div>
    </section>
  );
};
