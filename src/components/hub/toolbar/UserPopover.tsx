"use client";

import { UserCircle2 } from "lucide-react";
import { useRouter } from "next/navigation";

import useCurrentUser from "@/hooks/useCurrentUser";

export default function UserMenu() {
  const router = useRouter();

  const { user } = useCurrentUser();

  const firstname = user?.firstname ?? "";
  const lastname = user?.lastname ?? "";
  const role = user?.role ?? "Utilisateur";

  return (
    <button
      type="button"
      onClick={() => router.push("/profil")}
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
      hover:scale-[1.02]
      active:scale-[0.98]
      cursor-pointer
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