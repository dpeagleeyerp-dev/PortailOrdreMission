"use client";

import { useState } from "react";
import { LogOut } from "lucide-react";

import LogoutDialog from "./LogoutDialog";

export default function LogoutButton() {

  const [open, setOpen] = useState(false);

  return (
    <>
      <button
        onClick={() => setOpen(true)}
        title="Déconnexion"
        className="
        flex
        h-14
        w-14
        items-center
        justify-center
        rounded-2xl
        border-[#E1000F]
        border-slate-200
        bg-red-50
        transition-all
        duration-200
        hover:border-[#E1000F]
        hover:bg-red-50
        hover:text-[#E1000F]
        hover:shadow-md
        "
      >
        <LogOut size={22} />
      </button>

      <LogoutDialog
        open={open}
        onOpenChange={setOpen}
      />
    </>
  );
}