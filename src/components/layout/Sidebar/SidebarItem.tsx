"use client";

import Link from "next/link";
import { LucideIcon } from "lucide-react";

type Props = {
    label: string;
    href: string;
    icon: LucideIcon;
    active?: boolean;
};

export default function SidebarItem({
    label,
    href,
    icon: Icon,
    active = false,
}: Props) {
    return (
        <Link
            href={href}
            className={`group flex items-center gap-4 rounded-2xl px-5 py-4 transition-all duration-300 ${
                active
                    ? "bg-[#2E63F6] text-white shadow-lg"
                    : "text-white/85 hover:bg-white/10 hover:text-white"
            }`}
        >
            <Icon size={22} />

            <span className="font-medium">
                {label}
            </span>
        </Link>
    );
}