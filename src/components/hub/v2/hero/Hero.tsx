"use client";

import HeroActions from "./HeroActions";
import HeroInfos from "./HeroInfos";
import HeroLogo from "./HeroLogo";

export default function Hero() {
  return (
    <section
      className="
      relative
      overflow-hidden
      rounded-[32px]
      border
      border-slate-200
      bg-gradient-to-r
      from-white
      via-[#F7F9FD]
      to-[#EDF4FF]
      p-12
      shadow-sm
      "
    >

      <div
        className="
        absolute
        -right-24
        -top-24
        h-72
        w-72
        rounded-full
        bg-[#000091]/5
        blur-3xl
        "
      />

      <div className="grid items-center gap-12 lg:grid-cols-2">

        <div>

          <p className="text-lg font-semibold text-[#6A40FF]">

            Bonjour Anthony 👋

          </p>

          <h1 className="mt-4 text-7xl font-black tracking-tight text-[#000091]">

            NOMAD

          </h1>

          <h2 className="mt-3 text-3xl font-semibold leading-tight text-slate-800">

            Navigateur des Outils
            <br />
            Métiers Administratifs

          </h2>

          <p className="mt-8 max-w-2xl text-lg leading-8 text-slate-500">

            Centralisez vos applications,
            simplifiez vos démarches
            et accédez rapidement à tous les
            services métiers de FORMAVIE.

          </p>

          <HeroInfos />

          <HeroActions />

        </div>

        <HeroLogo />

      </div>

    </section>
  );
}