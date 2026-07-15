"use client";

import { UserCircle2 } from "lucide-react";

export default function UserMenu() {
    return (

        <button
            className="
            flex
            items-center
            gap-4
            rounded-2xl
            border
            border-slate-200
            bg-white
            px-5
            py-3
            shadow-sm
            transition
            hover:border-[#000091]
            "
        >

            <UserCircle2
                size={42}
                className="text-[#000091]"
            />

            <div className="text-left">

                <p className="font-bold">

                    Anthony JALLAGUIER

                </p>

                <p className="text-sm text-slate-500">

                    Administrateur

                </p>

            </div>

        </button>

    );
}