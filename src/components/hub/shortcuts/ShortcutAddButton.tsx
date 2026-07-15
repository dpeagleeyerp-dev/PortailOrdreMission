"use client";

import { useState } from "react";

import { Plus } from "lucide-react";

import ShortcutDialog from "./ShortcutDialog";

export default function ShortcutAddButton() {

  const [open, setOpen] = useState(false);

  return (
    <>
      <button
        onClick={() => setOpen(true)}
        className="
        flex
        w-20
        shrink-0
        flex-col
        items-center
        gap-2
        rounded-2xl
        border-2
        border-dashed
        border-slate-200
        p-2
        transition
        hover:border-[#000091]
        hover:bg-slate-50
        "
      >
        <div
          className="
          flex
          h-9
          w-9
          items-center
          justify-center
          rounded-full
          bg-[#000091]
          text-white
          "
        >
          <Plus size={18}/>
        </div>

        <span className="text-xs font-medium">

          Ajouter

        </span>

      </button>

      <ShortcutDialog

        open={open}

        onOpenChange={setOpen}

      />

    </>
  );

}