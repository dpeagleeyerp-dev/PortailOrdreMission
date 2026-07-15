"use client";


import type { Shortcut } from "@/features/shortcuts";

type Props = {
  shortcut: Shortcut;
};

export default function ShortcutItem({
  shortcut,
}: Props) {
  return (
    <button
      onClick={() => window.open(shortcut.url, "_blank")}
      className="
        group
        flex
        w-20
        shrink-0
        flex-col
        items-center
        gap-2
        rounded-2xl
        p-2
        transition-all
        duration-300
        hover:-translate-y-1
        hover:bg-slate-50
      "
    >
      <img
        src={shortcut.icon}
        alt={shortcut.title}
        className="
          h-9
          w-9
          rounded-xl
          object-contain
        "
      />

      <span
        className="
          w-full
          truncate
          text-center
          text-xs
          font-medium
          text-slate-600
        "
      >
        {shortcut.title}
      </span>
    </button>
  );
}