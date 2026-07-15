"use client";

import ProfileInput from "./ProfileInput";

export default function ProfileInformations() {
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
        Informations personnelles
      </h2>

      <div className="grid gap-6 md:grid-cols-2">

        <ProfileInput
          name="firstname"
          label="Prénom"
        />

        <ProfileInput
          name="lastname"
          label="Nom"
        />

        <ProfileInput
          name="email"
          label="Email"
        />

        <ProfileInput
          name="telephone"
          label="Téléphone"
        />

      </div>
    </section>
  );
}