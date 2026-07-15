"use client";

import { useShortcuts } from "@/features/shortcuts";

import ShortcutItem from "./ShortcutItem";
import ShortcutAddButton from "./ShortcutAddButton";
import ShortcutSkeleton from "./ShortcutSkeleton";
import ShortcutEmpty from "./ShortcutEmpty";

export default function ShortcutBar() {
  const {
    shortcuts,
    loading,
  } = useShortcuts();

  return (
    <section
      className="
        mt-6
        mb-8
        rounded-3xl
        border
        border-slate-200
        
        px-6
        py-4
        shadow-sm
      "
    >
      <div
        className="
          flex
          items-center
          gap-5
          overflow-x-auto
          scrollbar-hide
        "
      >
        {loading && <ShortcutSkeleton />}

        {!loading && shortcuts.length === 0 && (
          <ShortcutEmpty />
        )}

        {!loading &&
          shortcuts.map((shortcut) => (
            <ShortcutItem
              key={shortcut.id}
              shortcut={shortcut}
            />
          ))}

        <ShortcutAddButton />
      </div>
    </section>
  );
}