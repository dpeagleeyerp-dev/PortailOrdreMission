"use client";

import ProfileInput from "./ProfileInput";

export default function ProfileTravel() {
  return (
    <section
      className="
      rounded-[36px]
      border
      border-slate-200
      bg-white
      p-8
      shadow-sm
      "
    >
      <h2
        className="
        mb-8
        text-2xl
        font-bold
        text-[#000091]
        "
      >
        Déplacements
      </h2>

      <div className="grid gap-6 md:grid-cols-2">

        <ProfileInput
          name="immatriculation"
          label="Immatriculation"
        />

        <ProfileInput
          name="puissanceFiscale"
          label="Puissance fiscale"
        />

      </div>
    </section>
  );
}