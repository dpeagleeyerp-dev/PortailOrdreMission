"use client";

import ProfileInput from "./ProfileInput";

export default function ProfileProfessional() {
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
        Informations professionnelles
      </h2>

      <div className="grid gap-6 md:grid-cols-2">

        <ProfileInput
          name="fonction"
          label="Fonction"
        />

        <ProfileInput
          name="service"
          label="Service"
        />

        <ProfileInput
          name="grade"
          label="Grade"
        />

        <ProfileInput
          name="residenceAdministrative"
          label="Résidence administrative"
        />

        <ProfileInput
          name="residenceFamiliale"
          label="Résidence familiale"
        />

      </div>
    </section>
  );
}