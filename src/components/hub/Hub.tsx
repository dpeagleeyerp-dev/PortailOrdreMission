"use client";

import Toolbar from "./toolbar";
import Hero from "./hero";
import Applications from "./applications";
import Dashboard from "./dashboard";
import { ShortcutBar } from "./shortcuts";
import CommandPalette from "./command";

export default function Hub() {
  return (
    <>
  
      <CommandPalette />

      <Toolbar />

      <ShortcutBar />

      <Hero />

      <Dashboard />

      <Applications />
    </>
  );
}