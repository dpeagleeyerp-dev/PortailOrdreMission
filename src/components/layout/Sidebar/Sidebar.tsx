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
        from-[#323ff6]
        to-[#00164D]
        transition-all
        duration-300
        ease-in-out
        ${expanded ? "w-72" : "w-20"}
      `}
    >
      <div className="flex h-full flex-col">
        <div className="flex h-full flex-col">

  <SidebarLogo expanded={expanded} />

  <SidebarNavigation expanded={expanded} />

  {/* Phrase de la sidebar */}
  {expanded && (
    <div
      className="
        mt-auto
        px-6
        pb-6
        text-center
      "
    >
      <p
        className="
          text-xs
          leading-6
          tracking-wide
          text-slate-300/80
        "
      >
        Plateforme & Applications<br />
        Créer par JALLAGUIER Anthony<br />
        Conforme RGPD
      </p>
    </div>
  )}

  <SidebarFooter expanded={expanded} />

</div>
      </div>
    </aside>
  );
}