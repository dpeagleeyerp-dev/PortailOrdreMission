"use client";

import {
  DndContext,
  DragEndEvent,
  closestCenter,
} from "@dnd-kit/core";

import {
  SortableContext,
  horizontalListSortingStrategy,
  arrayMove,
} from "@dnd-kit/sortable";

import { ShortcutBar as ShortcutData } from "@/features/shortcuts";
import { useShortcuts } from "@/features/shortcuts";

import ShortcutItem from "./ShortcutItem";
import ShortcutAddButton from "./ShortcutAddButton";
import ShortcutSkeleton from "./ShortcutSkeleton";
import ShortcutEmpty from "./ShortcutEmpty";

export default function ShortcutBar() {
  const {
    shortcuts,
    loading,
    setShortcuts,
  } = useShortcuts();

  function handleDragEnd(event: DragEndEvent) {
    const { active, over } = event;

    if (!over || active.id === over.id) {
      return;
    }

    const oldIndex = shortcuts.findIndex(
      (shortcut) => shortcut.id === active.id
    );

    const newIndex = shortcuts.findIndex(
      (shortcut) => shortcut.id === over.id
    );

    setShortcuts((items) =>
      arrayMove(items, oldIndex, newIndex)
    );
  }

  return (
    <section
      className="
        mb-8
        mt-6
        rounded-3xl
        border
        border-slate-200
        bg-white
        px-2
        py-1
        shadow-sm
      "
    >
      <DndContext
        collisionDetection={closestCenter}
        onDragEnd={handleDragEnd}
      >
        <SortableContext
          items={shortcuts.map((s) => s.id)}
          strategy={horizontalListSortingStrategy}
        >
          <div
            className="
              flex
              items-center
              gap-5
              overflow-x-auto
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
        </SortableContext>
      </DndContext>
    </section>
  );
}