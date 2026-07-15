"use client";

import {
    Bell,
    Plus,
    Settings2,
} from "lucide-react";

export default function ToolbarActions() {

    return (

        <div className="flex items-center gap-3">

            <button
                className="
                flex
                h-12
                w-12
                items-center
                justify-center
                rounded-2xl
                border
                border-slate-200
                bg-white
                transition
                hover:border-[#000091]
                hover:text-[#000091]
                "
            >

                <Plus size={20}/>

            </button>

            <button
                className="
                relative
                flex
                h-12
                w-12
                items-center
                justify-center
                rounded-2xl
                border
                border-slate-200
                bg-white
                transition
                hover:border-[#000091]
                hover:text-[#000091]
                "
            >

                <Bell size={20}/>

                <span
                    className="
                    absolute
                    right-3
                    top-3
                    h-2
                    w-2
                    rounded-full
                    bg-red-500
                    "
                />

            </button>

            <button
                className="
                flex
                h-12
                w-12
                items-center
                justify-center
                rounded-2xl
                border
                border-slate-200
                bg-white
                transition
                hover:border-[#000091]
                hover:text-[#000091]
                "
            >

                <Settings2 size={20}/>

            </button>

        </div>

    );

}