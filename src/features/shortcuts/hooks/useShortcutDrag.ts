"use client";

import type { Dispatch, SetStateAction } from "react";

import { DragEndEvent } from "@dnd-kit/core";
import { arrayMove } from "@dnd-kit/sortable";

import type { Shortcut } from "../types";

type Props = {
  shortcuts: Shortcut[];
  setShortcuts: Dispatch<SetStateAction<Shortcut[]>>;
};

export default function useShortcutDrag({
  shortcuts,
  setShortcuts,
}: Props) {
  function handleDragEnd(event: DragEndEvent) {
    const { active, over } = event;

    if (!over) return;

    if (active.id === over.id) return;

    const oldIndex = shortcuts.findIndex(
      (shortcut) => shortcut.id === active.id
    );

    const newIndex = shortcuts.findIndex(
      (shortcut) => shortcut.id === over.id
    );

    if (oldIndex === -1 || newIndex === -1) return;

    setShortcuts((current) =>
      arrayMove(current, oldIndex, newIndex)
    );

    // TODO :
    // sauvegarder automatiquement l'ordre dans PostgreSQL
  }

  return {
    handleDragEnd,
  };
}