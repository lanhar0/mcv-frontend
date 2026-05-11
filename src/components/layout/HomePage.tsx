import { useState } from "react";
import { Header } from "../home/Header";
import { Sidebar } from "../home/Sidebar";
import { Hero } from "../home/Hero";
import { FeaturedGames } from "../home/FeaturedGames";
import { Favourites } from "../home/Favourites";
import { PopularGames } from "../home/PopularGames";
import { GameProviders } from "../home/GameProviders";
import { Footer } from "./Footer";
import { AuthModal } from "./AuthModal";
import { LanguageModal } from "./LanguageModal";

const Casino = () => {
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const [activeSidebarCat, setActiveSidebarCat] = useState<string | null>(null);
  
  // Modals State
  const [isAuthOpen, setIsAuthOpen] = useState(false);
  const [authMode, setAuthMode] = useState<"login" | "signup">("login");
  const [isLangOpen, setIsLangOpen] = useState(false);

  const openAuth = (mode: "login" | "signup") => {
    setAuthMode(mode);
    setIsAuthOpen(true);
  };

  return (
    <div className="min-h-screen bg-casino-bg text-casino-text font-jost overflow-x-hidden">
      <Sidebar
        isOpen={isSidebarOpen}
        onClose={() => { setIsSidebarOpen(false); setActiveSidebarCat(null); }}
        activeCategory={activeSidebarCat}
        setActiveCategory={setActiveSidebarCat}
      />

      <AuthModal 
        isOpen={isAuthOpen} 
        onClose={() => setIsAuthOpen(false)} 
        mode={authMode} 
        setMode={setAuthMode} 
      />

      <LanguageModal 
        isOpen={isLangOpen} 
        onClose={() => setIsLangOpen(false)} 
      />

      <Header 
        onMenuClick={() => setIsSidebarOpen(true)} 
        onLoginClick={() => openAuth("login")}
        onSignupClick={() => openAuth("signup")}
        onLangClick={() => setIsLangOpen(true)}
      />

      <main className="py-4">
        <Hero />
        <FeaturedGames />
        <Favourites />
        <PopularGames />
        <GameProviders />
      </main>

      <Footer />
    </div>
  );
};

export default Casino;
