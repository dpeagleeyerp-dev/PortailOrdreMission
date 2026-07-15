"use client";

import { useModules } from "@/features/modules";

import ApplicationCard from "./ApplicationCard";

export default function ApplicationsGrid() {
  const {
    enabledModules,
  } = useModules();

  return (
    <div
      className="
        grid
        gap-6
        md:grid-cols-2
        xl:grid-cols-4
      "
    >
      {[...enabledModules]
        .sort((a, b) => a.order - b.order)
        .map((module) => (
          <ApplicationCard
            key={module.id}
            module={module}
          />
        ))}
    </div>
  );
}