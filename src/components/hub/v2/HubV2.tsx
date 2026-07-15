"use client";

import Hero from "./hero/Hero";
import HubToolbar from "./toolbar/HubToolbar";
import Dashboard from "./dashboard/Dashboard";

export default function HubV2() {
  return (
    <div className="space-y-8">

      <HubToolbar />

      <Hero />

      <Dashboard />

    </div>
  );
}