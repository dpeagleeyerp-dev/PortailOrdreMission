"use client";

import { Search } from "lucide-react";

export default function SearchBar() {
  return (
    <div className="relative w-full max-w-xl">

      <Search
        size={20}
        className="
        absolute
        left-5
        top-1/2
        -translate-y-1/2
        text-slate-400
        "
      />

      <input
        placeholder="Rechercher une application, un agent, une mission..."
        className="
        w-full
        rounded-2xl
        border
        border-slate-200
        bg-slate-50
        py-4
        pl-14
        pr-5
        text-sm
        outline-none
        transition
        focus:border-[#000091]
        focus:bg-white
        "
      />

    </div>
  );
}