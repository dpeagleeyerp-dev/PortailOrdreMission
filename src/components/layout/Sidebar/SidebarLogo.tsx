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
  className="
    flex
    flex-col
    items-center
    justify-center
    gap-3
  "
>
  <Image
    src="/logo-nomad5.svg"
    alt="NOMAD"
    width={108}
    height={108}
    priority
  />

  {expanded && (
    <div className="text-center">
      <h1 className="text-2xl font-black tracking-wider text-white">
        N.O.M.A.D
      </h1>

      <p className="mt-1 text-xs uppercase tracking-[0.25em] text-slate-300">
        GIP FORMAVIE
      </p>
    </div>
  )}
</div>

    </div>

  );

}