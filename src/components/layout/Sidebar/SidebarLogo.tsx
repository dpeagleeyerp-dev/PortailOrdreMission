"use client";

import Image from "next/image";

type Props = {

  expanded: boolean;

};

export default function SidebarLogo({

  expanded,

}: Props) {

  return (

    <div className="flex justify-center py-8">

      <div
        className={`
          flex
          items-center
          gap-4
          overflow-hidden
          transition-all
        `}
      >

        <Image
          src="/logo-nomad2.svg"
          alt="NOMAD"
          width={108}
          height={48}
        />

        {

          expanded && (

            <div>

              <h1 className="font-black text-white">

                

              </h1>

              <p className="text-xs text-slate-300">

                Navigateur des Outils
                Métiers Administratifs

              </p>

            </div>

          )

        }

      </div>

    </div>

  );

}