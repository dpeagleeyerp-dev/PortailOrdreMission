"use client";

import {
    FilePlus,
    Car,
    Wallet,
} from "lucide-react";

import Button from "@/components/ui/Button";

export default function HeroActions(){

    return(

        <div

            className="
            mt-10
            flex
            flex-wrap
            gap-4
            "

        >

            <Button>

                <FilePlus size={18}/>

                Nouvel OM

            </Button>

            <Button variant="secondary">

                <Car size={18}/>

                Réserver

            </Button>

            <Button variant="secondary">

                <Wallet size={18}/>

                Déclarer un frais

            </Button>

        </div>

    );

}