"use client";

import { Lock } from "lucide-react";
import ChangePasswordDialog from "./ChangePasswordDialog";

export default function ProfileSecurity() {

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
        Sécurité
      </h2>

      <div
        className="
        flex
        items-center
        justify-between
        rounded-2xl
        border
        border-slate-200
        p-5
        "
      >

        <div className="flex items-center gap-4">

          <Lock
            className="text-[#000091]"
          />

          <div>

            <p className="font-semibold">

              Mot de passe

            </p>

            <p className="text-sm text-slate-500">

              ************

            </p>

          </div>

        </div>

        <ChangePasswordDialog />

      </div>

    </section>

  );

}