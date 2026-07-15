"use client";

import Link from "next/link";

type Props = {
  icon: React.ElementType;
  title: string;
  href: string;
  expanded: boolean;
  active?: boolean;
};

export default function SidebarItem({
  icon: Icon,
  title,
  href,
  expanded,
  active = false,
}: Props) {
  return (
    <Link
      href={href}
      className={`
        group
        relative
        mx-3
        mb-2
        flex
        items-center
        overflow-hidden
        rounded-2xl
        transition-all
        duration-300

        ${
          active
            ? "bg-[#3B5BFF] text-white shadow-lg"
            : "text-slate-200 hover:bg-white/10 hover:text-white"
        }
      `}
    >
      {/* Barre active */}
      <span
        className={`
          absolute
          left-0
          top-2
          bottom-2
          w-1
          rounded-r-full
          bg-white
          transition-all
          duration-300
          ${active ? "opacity-100" : "opacity-0"}
        `}
      />

      {/* Icône */}
      <div
        className="
          flex
          h-14
          w-14
          shrink-0
          items-center
          justify-center
        "
      >
        <Icon
          size={22}
          className="
            transition-transform
            duration-300
            group-hover:scale-110
          "
        />
      </div>

      {/* Libellé */}
      <div
        className={`
          overflow-hidden
          whitespace-nowrap
          transition-all
          duration-300
          ${
            expanded
              ? "w-44 opacity-100"
              : "w-0 opacity-0"
          }
        `}
      >
        <span className="font-medium">
          {title}
          
        </span>
      </div>
    </Link>
  );
}