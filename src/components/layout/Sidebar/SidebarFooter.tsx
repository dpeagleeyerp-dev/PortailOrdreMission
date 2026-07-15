"use client";

import SidebarItem from "./SidebarItem";
import { footer } from "./sidebar.data";

type Props = {
  expanded: boolean;
};

export default function SidebarFooter({
  expanded,
}: Props) {
  return (
    <div className="mb-5 border-t border-white/10 pt-5">

      {footer.map((item) => (

        <SidebarItem
          key={item.href}
          {...item}
          expanded={expanded}
        />

      ))}

    </div>
  );
}