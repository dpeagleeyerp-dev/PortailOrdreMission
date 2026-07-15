"use client";

import MainLayout from "./layout";
import Toolbar from "./toolbar";
import Hero from "./hero";
import Applications from "./applications";
import Dashboard from "./dashboard";

export default function Hub() {
  return (
    <MainLayout>

      <Toolbar />

      <Hero />

      <Applications />

      <Dashboard />

    </MainLayout>
  );
}