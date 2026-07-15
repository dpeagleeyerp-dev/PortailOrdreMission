"use client";

import { House } from "lucide-react";
import { usePathname } from "next/navigation";

import SidebarItem from "./SidebarItem";

import { useModules } from "@/features/modules";

type Props = {
  expanded: boolean;
};

export default function SidebarNavigation({
  expanded,
}: Props) {
  const pathname = usePathname();

  const { enabledModules } = useModules();

  return (
    <nav className="mt-6 flex-1">

      {/* Navigation */}
      {expanded && (
        <p
          className="
          px-6
          pb-2
          text-xs
          font-semibold
          uppercase
          tracking-[0.25em]
          text-white/40
          "
        >
          Navigation
        </p>
      )}

      <SidebarItem
        title="Hub"
        href="/hub"
        icon={House}
        expanded={expanded}
        active={pathname === "/hub"}
      />

      <div
        className="
        mx-4
        my-4
        border-t
        border-white/10
        "
      />

      {/* Applications */}
      {expanded && (
        <p
          className="
          px-6
          pb-2
          text-xs
          font-semibold
          uppercase
          tracking-[0.25em]
          text-white/40
          "
        >
          Applications
        </p>
      )}

      {enabledModules.map((module) => (
        <SidebarItem
          key={module.id}
          title={module.name}
          href={module.href}
          icon={module.icon}
          expanded={expanded}
          active={pathname === module.href}
        />
      ))}
    </nav>
  );
}