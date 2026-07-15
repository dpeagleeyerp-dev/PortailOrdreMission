"use client";

import { useState } from "react";

import SearchBar from "./SearchBar";
import Weather from "./Weather";
import CurrentDate from "./CurrentDate";
import CurrentTime from "./CurrentTime";
import ToolbarActions from "./ToolbarActions";
import LogoutButton from "./LogoutButton";
import UserPopover from "./UserPopover"


import CommandPalette from "@/components/hub/command";

export default function Toolbar() {
  const [openCommand, setOpenCommand] = useState(false);

  return (
    <>
      <header
        className="
          flex
          items-center
          gap-6
          rounded-[28px]
          border
          border-slate-200
          bg-white/80
          px-8
          py-5
          shadow-sm
          backdrop-blur-xl
        "
      >
        <div className="flex-1">
          <SearchBar
            onClick={() => setOpenCommand(true)}
          />
        </div>

        <div className="flex items-center gap-2">

          <Weather />

          <div className="h-6 w-px bg-slate-200" />

          <CurrentDate />

          <div className="h-6 w-px bg-slate-200" />

          <CurrentTime />

        </div>

        <div className="flex items-center gap-5">

          <ToolbarActions />

          <UserPopover />

          <LogoutButton />

        </div>
      </header>

      <CommandPalette
        open={openCommand}
        onOpenChange={setOpenCommand}
      />
    </>
  );
}