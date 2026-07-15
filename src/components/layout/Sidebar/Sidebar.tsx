"use client";

import { useState } from "react";

import SidebarLogo from "./SidebarLogo";
import SidebarNavigation from "./SidebarNavigation";
import SidebarFooter from "./SidebarFooter";

export default function Sidebar() {

  const [expanded, setExpanded] = useState(false);

  return (

    <aside

      onMouseEnter={() => setExpanded(true)}
      onMouseLeave={() => setExpanded(false)}

      className={`
        sticky
        top-0
        h-screen
        shrink-0
        border-r
        border-slate-200
        bg-gradient-to-b
        from-[#041E61]
        to-[#00164D]
        transition-all
        duration-300
        ${expanded ? "w-72" : "w-20"}
      `}
    >

      <div className="flex h-full flex-col">

        <SidebarLogo expanded={expanded} />

        <SidebarNavigation expanded={expanded} />

        <SidebarFooter expanded={expanded} />

      </div>

    </aside>

  );

}