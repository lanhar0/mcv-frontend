import React from "react";
import { SectionTitle, GameTile } from "./Common";
import { POPULAR } from "../../data/casinoData";
import { useLanguage } from "../../context/LanguageContext";

export const PopularGames = () => {
  const { t } = useLanguage();
  return (
    <section className="max-w-[1200px] mx-auto w-full pb-8 px-3 md:px-0">
      <SectionTitle title={t("popularGames")} />
      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-6 gap-3">
        {POPULAR.map((g, i) => (
          <GameTile key={i} name={g.n} grad={g.g} />
        ))}
      </div>
    </section>
  );
};
