"use client";

import Link from "next/link";

import {
  ArrowRight,
  Star,
} from "lucide-react";

import { Badge } from "@/components/ui";

import type { ModuleDefinition } from "@/types/module";

type Props = {
  module: ModuleDefinition;
};

export default function ApplicationCard({
  module,
}: Props) {
  const Icon = module.icon;

  return (
    <Link
      href={module.href}
      className="
        group
        relative
        overflow-hidden
        rounded-[30px]
        border
        border-slate-200
        bg-white
        p-8
        shadow-sm
        transition-all
        duration-300
        hover:-translate-y-2
        hover:shadow-xl
      "
    >
      {/* Halo */}
      <div
        className="
          absolute
          right-0
          top-0
          h-44
          w-44
          rounded-full
          opacity-10
          blur-3xl
          transition-transform
          duration-500
          group-hover:scale-150
        "
        style={{
          background: module.color,
        }}
      />

      {/* Favori (prochaine étape) */}
      <button
        className="
          absolute
          right-5
          top-5
          z-20
          rounded-full
          p-2
          text-slate-300
          transition
          hover:bg-slate-100
          hover:text-yellow-500
        "
        onClick={(e) => {
          e.preventDefault();
          console.log("Ajouter aux shortcuts :", module.id);
        }}
      >
        <Star size={18} />
      </button>

      <div className="relative z-10">

        {/* Icône */}
        <div
          className="
            mb-6
            flex
            h-16
            w-16
            items-center
            justify-center
            rounded-3xl
          "
          style={{
            backgroundColor: `${module.color}15`,
          }}
        >
          <Icon
            size={34}
            style={{
              color: module.color,
            }}
          />
        </div>

        {/* Code */}
        <h2
          className="
            text-3xl
            font-black
            tracking-tight
            text-[#000091]
          "
        >
          {module.name}
        </h2>

        {/* Catégorie */}
        <p
          className="
            mt-1
            text-sm
            font-medium
            uppercase
            tracking-wide
            text-slate-400
          "
        >
          {module.category}
        </p>

        {/* Description */}
        <p
          className="
            mt-5
            min-h-[72px]
            leading-7
            text-slate-500
          "
        >
          {module.description}
        </p>

        {/* Footer */}
        <div
          className="
            mt-8
            flex
            items-center
            justify-between
          "
        >
          <Badge
            color={
              module.enabled
                ? "green"
                : "orange"
            }
          >
            {module.enabled
              ? "Disponible"
              : "Bientôt disponible"}
          </Badge>

          <ArrowRight
            size={20}
            className="
              transition-transform
              duration-300
              group-hover:translate-x-2
            "
          />
        </div>
      </div>
    </Link>
  );
}