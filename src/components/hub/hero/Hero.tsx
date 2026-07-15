"use client";

import { useSession } from "next-auth/react";

import HeroLogo from "./HeroLogo";
import HeroInfos from "./HeroInfos";
import HeroActions from "./HeroActions";

export default function Hero() {

  const { data: session } = useSession();

  const firstname =
    session?.user?.firstname ??
    session?.user?.name?.split(" ")[0] ??
    "Utilisateur";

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

          <p
            className="
            mt-4
            text-6xl
            font-black
            tracking-tight
            text-[#000091]
            "
          >
            Bonjour {firstname},
          </p>

          <p
            className="
            mt-6
            max-w-2xl
            text-lg
            leading-8
            text-slate-500
            "
          >
            Prêt à commencer votre journée ?
          </p>

          <p
            className="
            mt-6
            max-w-2xl
            text-lg
            leading-8
            text-slate-500
            "
          >
            Centralisez tous vos outils métiers sur une plateforme
            unique, moderne et sécurisée.
          </p>

          <HeroInfos />

          <HeroActions />

        </div>

        <HeroLogo />

      </div>

    </section>
  );
}