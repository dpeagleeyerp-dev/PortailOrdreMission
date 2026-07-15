"use client";

import Image from "next/image";

export default function SidebarLogo(){

return(

<div

className="
border-b
border-white/10
px-8
py-8
"

>

<Image

src="/logo-nomad3.svg"

alt="Nomad"

width={80}

height={80}

/>

<h1

className="
mt-5
text-4xl
font-black
"

>

NOMAD

</h1>

<p

className="
mt-2
text-xs
uppercase
tracking-[0.35em]
text-white/60
"

>

Navigateur des Outils

</p>

</div>

);

}