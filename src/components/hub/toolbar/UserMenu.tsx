"use client";

import { UserCircle2 } from "lucide-react";
import { useSession } from "next-auth/react";

export default function UserMenu() {

  const { data: session } = useSession();

  const firstname =
    session?.user?.firstname ??
    session?.user?.name?.split(" ")[0] ??
    "";

  const lastname =
    session?.user?.lastname ??
    session?.user?.name?.split(" ").slice(1).join(" ") ??
    "";

  const role =
    session?.user?.role ??
    "Utilisateur";

  return (

    <button
      className="
      flex
      items-center
      gap-4
      rounded-2xl
      border
      border-slate-200
      bg-white
      px-5
      py-3
      shadow-sm
      transition-all
      duration-200
      hover:border-[#000091]
      hover:shadow-md
      "
    >

      <UserCircle2
        size={42}
        className="text-[#000091]"
      />

      <div className="text-left">

        <p
          className="
          font-bold
          text-slate-900
          "
        >
          {firstname} {lastname.toUpperCase()}
        </p>

        <p
          className="
          text-sm
          text-slate-500
          "
        >
          {role}
        </p>

      </div>

    </button>

  );

}