"use client";

import useCurrentUser from "@/hooks/useCurrentUser";

import HeroLogo from "./HeroLogo";
import HeroInfos from "./HeroInfos";
import HeroActions from "./HeroActions";
import {  UserGreeting,} from "@/core/user";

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

          <UserGreeting />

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