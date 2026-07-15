"use client";

import SidebarItem from "./SidebarItem";
import { navigation } from "./sidebar.data";

type Props = {
  expanded: boolean;
};

export default function SidebarNavigation({
  expanded,
}: Props) {
  return (
    <nav className="mt-6 flex-1">

      {navigation.map((item) => (

        <SidebarItem
          key={item.href}
          {...item}
          expanded={expanded}
          active={item.href === "/hub"}
        />

      ))}

    </nav>
  );
}