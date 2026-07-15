"use client";

import Link from "next/link";

type Props = {
  icon: React.ElementType;
  label: string;
  href: string;
  expanded: boolean;
  active?: boolean;
};

export default function SidebarItem({
  icon: Icon,
  label,
  href,
  expanded,
  active = false,
}: Props) {
  return (
    <Link
      href={href}
      className={`
        mx-3
        mb-2
        flex
        items-center
        rounded-2xl
        transition-all
        duration-200

        ${
          active
            ? "bg-[#3B5BFF] text-white shadow-lg"
            : "text-slate-200 hover:bg-white/10 hover:text-white"
        }
      `}
    >
      <div
        className="
          flex
          h-14
          w-14
          items-center
          justify-center
          shrink-0
        "
      >
        <Icon size={22} />
      </div>

      <div
        className={`
          overflow-hidden
          whitespace-nowrap
          transition-all
          duration-300
          ${expanded ? "w-40 opacity-100" : "w-0 opacity-0"}
        `}
      >
        <span className="font-medium">

          {label}

        </span>
      </div>
    </Link>
  );
}