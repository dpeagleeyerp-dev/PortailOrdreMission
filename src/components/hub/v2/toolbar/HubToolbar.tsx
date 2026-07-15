"use client";

import SearchBar from "./SearchBar";
import ToolbarActions from "./ToolbarActions";
import UserMenu from "./UserMenu";

export default function HubToolbar() {
  return (
    <header
      className="
      flex
      items-center
      justify-between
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
      <SearchBar />

      <div className="flex items-center gap-5">

        <ToolbarActions />

        <UserMenu />

      </div>
    </header>
  );
}