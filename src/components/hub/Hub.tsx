"use client";

import Toolbar from "./toolbar";
import Hero from "./hero";
import Applications from "./applications";
import Dashboard from "./dashboard";
import { ShortcutBar } from "./shortcuts";

export default function Hub() {
  return (
    <>
      <Toolbar />

      <ShortcutBar />

      <Hero />

      <Applications />

      <Dashboard />
    </>
  );
}