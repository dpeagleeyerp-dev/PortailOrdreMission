"use client";

import { useState } from "react";

import {
  useSortable,
} from "@dnd-kit/sortable";

import {
  CSS,
} from "@dnd-kit/utilities";

import type {
  Shortcut,
} from "@/features/shortcuts";

import ShortcutContextMenu from "./ShortcutContextMenu";

type Props = {
  shortcut: Shortcut;
};

export default function ShortcutItem({
  shortcut,
}: Props) {
  const [menu, setMenu] = useState<{
    x: number;
    y: number;
  } | null>(null);

  const {
    attributes,
    listeners,
    setNodeRef,
    transform,
    transition,
  } = useSortable({
    id: shortcut.id,
  });

  const style = {
    transform: CSS.Transform.toString(transform),
    transition,
  };

  return (
    <>
      <button
        ref={setNodeRef}
        style={style}
        {...attributes}
        {...listeners}
        onClick={() =>
          window.open(shortcut.url, "_blank")
        }
        onContextMenu={(e) => {
          e.preventDefault();

          setMenu({
            x: e.clientX,
            y: e.clientY,
          });
        }}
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
            h-10
            w-10
            rounded-xl
            object-contain
          "
          onError={(e) => {
            e.currentTarget.src =
              "/icons/default-shortcut.svg";
          }}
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

      {menu && (
        <ShortcutContextMenu
          shortcut={shortcut}
          x={menu.x}
          y={menu.y}
          close={() => setMenu(null)}
        />
      )}
    </>
  );
}