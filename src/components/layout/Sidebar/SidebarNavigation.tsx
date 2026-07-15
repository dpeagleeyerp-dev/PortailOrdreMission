"use client";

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

  const {
    enabledModules,
  } = useModules();

  return (
    <nav className="mt-6 flex-1">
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