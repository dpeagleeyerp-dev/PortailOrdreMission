"use client";

import Link from "next/link";
import { ArrowRight } from "lucide-react";
import Badge from "../Badge";

type Props = {

    title:string;

    subtitle:string;

    description:string;

    icon:React.ReactNode;

    href:string;

    color:string;

    available?:boolean;

};

export default function ModuleCard({

title,

subtitle,

description,

icon,

href,

color,

available=true,

}:Props){

return(

<Link

href={href}

className="
group
relative
overflow-hidden
rounded-[28px]
border
border-slate-200
bg-white
p-7
shadow-sm
transition-all
duration-300
hover:-translate-y-1
hover:shadow-xl
"

>

<div

className="
absolute
right-0
top-0
h-40
w-40
rounded-full
opacity-10
blur-3xl
transition
duration-500
group-hover:scale-150
"

style={{

background:color,

}}

>

</div>

<div

className="
relative
z-10
"

>

<div

className="
mb-6
flex
h-16
w-16
items-center
justify-center
rounded-3xl
"

style={{

backgroundColor:`${color}15`,

}}

>

<div

style={{

color,

}}

>

{icon}

</div>

</div>

<h2

className="
text-3xl
font-black
text-[#000091]
"

>

{title}

</h2>

<h3

className="
mt-2
font-semibold
text-slate-800
"

>

{subtitle}

</h3>

<p

className="
mt-4
leading-7
text-slate-500
"

>

{description}

</p>

<div

className="
mt-8
flex
items-center
justify-between
"

>

{

available?

<Badge color="green">

Disponible

</Badge>

:

<Badge color="orange">

Bientôt disponible

</Badge>

}

<ArrowRight

size={20}

className="
transition
duration-300
group-hover:translate-x-2
"

/>

</div>

</div>

</Link>

);

}