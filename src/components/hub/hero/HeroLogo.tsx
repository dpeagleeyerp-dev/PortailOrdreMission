"use client";

import Image from "next/image";

import {
    FileText,
    Wallet,
    Car,
    Bot,
} from "lucide-react";

export default function HeroLogo() {

    return (

        <div className="relative flex items-center justify-center h-full">

            {/* Halo bleu */}

            <div
                className="
                absolute
                h-[420px]
                w-[420px]
                rounded-full
                bg-[#000091]/10
                blur-[120px]
                "
            />

            {/* Cercle principal */}

            <div
                className="
                relative
                flex
                h-[320px]
                w-[320px]
                items-center
                justify-center
                rounded-full
                border
                border-white/60
                bg-white/70
                shadow-2xl
                backdrop-blur-xl
                "
            >

                <Image
                    src="/logo-nomad3.svg"
                    alt="NOMAD"
                    width={320}
                    height={180}
                    priority
                />

            </div>

            {/* Carte POM */}

            <FloatingCard
                icon={<FileText size={26}/>}
                title="P.O.M."
                color="#000091"
                className="-left-6 top-10"
            />

            {/* Carte Fraise */}

            <FloatingCard
                icon={<Wallet size={26}/>}
                title="F.R.A.I.S.E."
                color="#E1000F"
                className="-right-10 top-16"
            />

            {/* Carte VES */}

            <FloatingCard
                icon={<Car size={26}/>}
                title="V.E.S."
                color="#18753C"
                className="-left-12 bottom-10"
            />

            {/* Carte JARVIS */}

            <FloatingCard
                icon={<Bot size={26}/>}
                title="J.A.R.V.I.S."
                color="#6A40FF"
                className="-right-6 bottom-0"
            />

        </div>

    );

}

type FloatingCardProps = {

    icon: React.ReactNode;

    title: string;

    color: string;

    className: string;

};

function FloatingCard({

    icon,

    title,

    color,

    className,

}: FloatingCardProps){

    return(

        <div

            className={`
            absolute
            ${className}
            flex
            items-center
            gap-3
            rounded-2xl
            border
            border-white/70
            bg-white/80
            px-4
            py-3
            shadow-xl
            backdrop-blur-lg
            transition-all
            duration-300
            hover:scale-105
            `}

        >

            <div

                className="
                flex
                h-11
                w-11
                items-center
                justify-center
                rounded-xl
                "

                style={{

                    backgroundColor:`${color}15`,

                    color,

                }}

            >

                {icon}

            </div>

            <span

                className="
                text-sm
                font-bold
                "

            >

                {title}

            </span>

        </div>

    );

}