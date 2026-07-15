"use client";

import { Search } from "lucide-react";

type Props = {
  onClick?: () => void;
};

export default function SearchBar({
  onClick,
}: Props) {
  return (
    <button
      type="button"
      onClick={onClick}
      className="
        group
        flex
        w-full
        items-center
        gap-4
        rounded-2xl
        border
        border-slate-200
        bg-slate-50
        px-5
        py-3
        text-left
        transition-all
        duration-300
        hover:border-[#000091]
        hover:bg-white
        hover:shadow-md
      "
    >
      <Search
        size={20}
        className="
          text-slate-400
          transition-colors
          group-hover:text-[#000091]
        "
      />

      <span
        className="
          flex-1
          text-slate-500
        "
      >
        Rechercher une application, un agent, une mission...
      </span>

      <kbd
        className="
          rounded-lg
          border
          border-slate-200
          bg-white
          px-2
          py-1
          text-xs
          text-slate-500
        "
      >
        Ctrl K
      </kbd>
    </button>
  );
}