"use client";

import {
    Calendar,
    Bell,
    ShieldCheck,
} from "lucide-react";

const infos = [

    {

        icon: Calendar,

        value: "12",

        label: "Missions"

    },

    {

        icon: Bell,

        value: "2",

        label: "Notifications"

    },

    {

        icon: ShieldCheck,

        value: "100%",

        label: "Services"

    }

];

export default function HeroInfos(){

    return(

        <div

            className="
            mt-10
            grid
            grid-cols-3
            gap-5
            "

        >

            {

                infos.map((item)=>{

                    const Icon=item.icon;

                    return(

                        <div

                            key={item.label}

                            className="
                            rounded-3xl
                            bg-white/70
                            p-6
                            shadow-sm
                            backdrop-blur
                            "

                        >

                            <Icon

                                size={24}

                                className="text-[#000091]"

                            />

                            <h3

                                className="
                                mt-4
                                text-4xl
                                font-black
                                text-[#000091]
                                "

                            >

                                {item.value}

                            </h3>

                            <p

                                className="
                                mt-2
                                text-slate-500
                                "

                            >

                                {item.label}

                            </p>

                        </div>

                    );

                })

            }

        </div>

    );

}