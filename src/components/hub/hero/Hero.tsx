"use client";

import HeroLogo from "./HeroLogo";
import HeroInfos from "./HeroInfos";
import HeroActions from "./HeroActions";

export default function Hero() {
  return (
    <section
      className="
      overflow-hidden
      rounded-[36px]
      border
      border-slate-200
      bg-gradient-to-r
      from-white
      via-[#F9FAFD]
      to-[#EDF4FF]
      p-10
      shadow-sm
      "
    >

      <div className="grid items-center gap-10 lg:grid-cols-2">

        <div>

          <p className="text-lg font-semibold text-[#6A40FF]">
            Bonjour Anthony 👋
          </p>

          <h1 className="mt-4 text-7xl font-black tracking-tight text-[#000091]">
            NOMAD
          </h1>

          <h2 className="mt-4 text-3xl font-semibold text-slate-800">
            Navigateur des Outils
            <br />
            Métiers Administratifs
          </h2>

          <p className="mt-6 max-w-2xl text-lg leading-8 text-slate-500">
            Centralisez tous vos outils métiers sur une plateforme unique,
            moderne et sécurisée.
          </p>

          <HeroInfos />

          <HeroActions />

        </div>

        <HeroLogo />

      </div>

    </section>
  );
}