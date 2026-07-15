"use client";

import { useCurrentUser } from "@/core/user";

export default function ProfileTravel() {

  const { user } = useCurrentUser();

  if (!user) return null;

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

        <Field
          label="Immatriculation"
          value={user.immatriculation}
        />

        <Field
          label="Puissance fiscale"
          value={user.puissanceFiscale}
        />

      </div>

    </section>

  );

}

type FieldProps = {

  label: string;

  value?: string | null;

};

function Field({

  label,

  value,

}: FieldProps) {

  return (

    <div>

      <p
        className="
        mb-2
        text-sm
        font-semibold
        text-slate-500
        "
      >

        {label}

      </p>

      <div
        className="
        rounded-xl
        bg-slate-50
        px-4
        py-3
        "
      >

        {value || "-"}

      </div>

    </div>

  );

}