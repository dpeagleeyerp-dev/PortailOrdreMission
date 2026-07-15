"use client";

import {
  GripVertical,
  MoreHorizontal,
} from "lucide-react";

export default function WidgetMenu() {
  return (
    <div className="flex items-center gap-2">

      <button
        className="
        rounded-xl
        p-2
        text-slate-400
        transition
        hover:bg-slate-100
        "
      >
        <GripVertical size={18}/>
      </button>

      <button
        className="
        rounded-xl
        p-2
        text-slate-400
        transition
        hover:bg-slate-100
        "
      >
        <MoreHorizontal size={18}/>
      </button>

    </div>
  );
}