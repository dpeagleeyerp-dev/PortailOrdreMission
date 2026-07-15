"use client";

import { usePathname } from "next/navigation";

import {
    CircleHelp,
    FileText,
    Car,
    Wallet,
    Boxes,
    Monitor,
    Home,
    Settings,
} from "lucide-react";

import SidebarLogo from "./SidebarLogo";
import SidebarItem from "./SidebarItem";
import SidebarProfile from "./SidebarProfile";

export default function Sidebar() {

    const pathname = usePathname();

    return (

        <aside
            className="fixed left-0 top-0 flex h-screen w-[250px] flex-col px-5 py-8"
            style={{
                background: "linear-gradient(180deg,#041E61,#00164D)",
            }}
        >

            <SidebarLogo />

            <div className="space-y-2">

                <SidebarItem
                    label="Hub"
                    href="/hub"
                    icon={Home}
                    active={pathname === "/hub"}
                />

                <SidebarItem
                    label="P.O.M."
                    href="/modules/pom"
                    icon={FileText}
                />

                <SidebarItem
                    label="V.E.S."
                    href="/modules/ves"
                    icon={Car}
                />

                <SidebarItem
                    label="F.D.M."
                    href="/modules/fdm"
                    icon={Wallet}
                />

                <SidebarItem
                    label="G.S."
                    href="/modules/gs"
                    icon={Boxes}
                />

                <SidebarItem
                    label="S.I.T."
                    href="/modules/sit"
                    icon={Monitor}
                />

            </div>

            <div className="my-10 h-px bg-white/10" />

            <div className="space-y-2">

                <SidebarItem
                    label="Aide"
                    href="/help"
                    icon={CircleHelp}
                />

                <SidebarItem
                    label="Paramètres"
                    href="/settings"
                    icon={Settings}
                />

            </div>

            <div className="mt-auto">

                <SidebarProfile />

            </div>

        </aside>

    );

}