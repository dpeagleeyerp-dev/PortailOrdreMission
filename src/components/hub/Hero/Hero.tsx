import Image from "next/image";

import {
  Compass,
  ShieldCheck,
  Users,
  LayoutGrid,
} from "lucide-react";

import HeroCard from "./HeroCard";

export default function Hero() {
  return (
    <section
className="rounded-[28px] p-10 shadow-sm"
style={{
background:
"linear-gradient(90deg,#FFFFFF 0%,#F7F9FD 45%,#EDF4FF 100%)"
}}
>

      <div className="grid items-center gap-10 xl:grid-cols-2">

        <div>

          <p className="text-2xl font-semibold text-[#6A40FF]">

            Bienvenue sur

          </p>

          <h1 className="text-6xl font-black text-[#000091]">

            NOMAD

          </h1>

          <div className="mt-5 h-1 w-24 rounded-full bg-[#000091]" />

          <p className="text-[#6A40FF] text-2xl font-semibold">

            Navigateur des Outils
            Métiers Administratifs
            Dématérialisés

          </p>

        </div>

        <div className="flex justify-center">

          <Image
            src="/logo-nomad2.svg"
            alt="Nomad"
            width={260}
            height={260}
            priority
          />

        </div>

      </div>

      <div className="mt-14 grid gap-6 md:grid-cols-2 xl:grid-cols-4">

        <HeroCard
          title="Centraliser"
          subtitle="Tous vos outils métiers au même endroit."
          icon={LayoutGrid}
          color="#3B82F6"
        />

        <HeroCard
          title="Naviguer"
          subtitle="Accédez rapidement à toutes vos applications."
          icon={Compass}
          color="#7C3AED"
        />

        <HeroCard
          title="Sécuriser"
          subtitle="Vos données sont protégées."
          icon={ShieldCheck}
          color="#2563EB"
        />

        <HeroCard
          title="Collaborer"
          subtitle="Travaillez simplement en équipe."
          icon={Users}
          color="#9333EA"
        />

      </div>

    </section>
  );
}