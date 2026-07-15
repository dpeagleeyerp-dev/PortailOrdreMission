"use client";

type Props = {

    children: React.ReactNode;

};

export default function DashboardGrid({

    children,

}: Props){

    return(

        <section

            className="
            mt-10
            grid
            grid-cols-12
            gap-6
            items-start
            auto-rows-min
            "

        >

            {children}

        </section>

    );

}