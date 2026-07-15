"use client";

import Toolbar from "./toolbar";
import Hero from "./hero";
import Applications from "./applications";
import Dashboard from "./dashboard";

export default function Hub() {
  return (
    <>
      <Toolbar />

      <Hero />

      <Applications />

      <Dashboard />
    </>
  );
}