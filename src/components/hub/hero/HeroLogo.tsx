"use client";

import Image from "next/image";

import {
    FileText,
    Wallet,
    Car,
    Bot,
    Globe,
    Apple,
} from "lucide-react";
import { GiPineapple } from "react-icons/gi";
import { GiStrawberry } from "react-icons/gi";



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
                h-[300px]
                w-[300px]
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
                    src="/logo-nomad5.svg"
                    alt="NOMAD"
                    width={280}
                    height={80}
                    priority
                />

            </div>

            {/* Carte POM */}

            <FloatingCard
                icon={<Apple size={26}/>}
                title="P.O.M."
                color="#18753C"
                className="-left-0 top-10"
            />

            {/* Carte Fraise */}

            <FloatingCard
                icon={<GiStrawberry size={26}/>}
                title="F.R.A.I.S.E."
                color="#E1000F"
                className="-right-1 top-16"
            />

            {/* Carte VES */}

            <FloatingCard
                icon={<Globe size={26}/>}
                title="Réseaux Sociaux"
                color="#000091"
                className="-right-1 bottom-9"
            />

            {/* Carte G.S. */}

            <FloatingCard
                icon={<GiPineapple size={26}/>}
                title="A.N.A.N.A.S."
                color="#ff9100"
                className="-left- bottom-110"
            />
            
            {/* Carte JACQUE */}

            <FloatingCard
                icon={<Bot size={26}/>}
                title="J.A.C.Q.U.E"
                color="#323ff6"
                className="-left-1 bottom-10"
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